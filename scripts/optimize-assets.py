#!/usr/bin/env python3
"""
Crônicas de Juno — Otimizador sob demanda de imagens para WebP (Desktop + Mobile/4G).

Regras em: docs/assets-webp.md

Uso:
  python3 scripts/optimize-assets.py                 # converte/otimiza e gera assets-mobile/
  python3 scripts/optimize-assets.py --dry-run       # mostra o plano sem gravar arquivos
  python3 scripts/optimize-assets.py --keep-originals # mantém .jpg/.png originais
  python3 scripts/optimize-assets.py --strip-black   # remove fundo preto em sprites .jpg via flood-fill
  python3 scripts/optimize-assets.py --bump-sw       # incrementa CACHE_NAME em sw.js
"""

from __future__ import annotations

import argparse
import os
import re
from collections import deque
from pathlib import Path
from typing import Tuple

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
ASSETS_DIR = ROOT / "assets"
MOBILE_DIR = ROOT / "assets-mobile"
SW_PATH = ROOT / "sw.js"

IMAGE_EXTS = {".png", ".jpg", ".jpeg", ".webp"}

# Categorias processadas (assets/icons permanece PNG para PWA/iOS; assets/concept é fora do runtime)
CATEGORIES = ("bg", "sprites", "portraits", "props", "textures")


def human_kb(num_bytes: int) -> str:
    if num_bytes >= 1024 * 1024:
        return f"{num_bytes / (1024 * 1024):.2f} MB"
    return f"{num_bytes / 1024:.1f} KB"


def remove_black_bg(im: Image.Image, thresh: int = 24, hole_thresh: int = 8, min_hole_area: int = 80) -> Image.Image:
    """Remove fundo preto conectado às bordas via flood-fill, preservando contornos escuros."""
    im = im.convert("RGBA")
    w, h = im.size
    px = im.load()

    def is_bg_glow(r: int, g: int, b: int) -> bool:
        m = max(r, g, b)
        if m <= thresh:
            return True
        if m <= 68 and (r + b) < g * 1.15 and min(r, b) <= 18:
            return True
        if m <= 46 and min(r, g, b) <= 8:
            return True
        return False

    visited = bytearray(w * h)
    q: deque[Tuple[int, int]] = deque()
    for x in range(w):
        for y in (0, h - 1):
            r, g, b, _ = px[x, y]
            if is_bg_glow(r, g, b):
                idx = y * w + x
                if not visited[idx]:
                    visited[idx] = 1
                    q.append((x, y))
    for y in range(h):
        for x in (0, w - 1):
            r, g, b, _ = px[x, y]
            if is_bg_glow(r, g, b):
                idx = y * w + x
                if not visited[idx]:
                    visited[idx] = 1
                    q.append((x, y))

    while q:
        x, y = q.popleft()
        r, g, b, _ = px[x, y]
        m = max(r, g, b)
        if m <= thresh:
            px[x, y] = (0, 0, 0, 0)
        else:
            a = int(min(255, ((m - thresh) / 48.0) * 190))
            if a <= 18:
                px[x, y] = (0, 0, 0, 0)
            else:
                scale = 255.0 / max(m, 1)
                px[x, y] = (
                    min(255, int(r * scale * 0.85)),
                    min(255, int(g * scale * 0.95)),
                    min(255, int(b * scale * 0.85)),
                    a,
                )
        for nx, ny in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)):
            if 0 <= nx < w and 0 <= ny < h:
                ni = ny * w + nx
                if not visited[ni]:
                    nr, ng, nb, _ = px[nx, ny]
                    if is_bg_glow(nr, ng, nb):
                        visited[ni] = 1
                        q.append((nx, ny))

    seen = bytearray(w * h)
    for y0 in range(h):
        row = y0 * w
        for x0 in range(w):
            idx = row + x0
            if visited[idx] or seen[idx]:
                continue
            r, g, b, a = px[x0, y0]
            if a == 0 or max(r, g, b) > hole_thresh:
                continue
            comp = [(x0, y0)]
            seen[idx] = 1
            cq: deque[Tuple[int, int]] = deque([(x0, y0)])
            while cq:
                x, y = cq.popleft()
                for nx, ny in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)):
                    if 0 <= nx < w and 0 <= ny < h:
                        ni = ny * w + nx
                        if not visited[ni] and not seen[ni]:
                            nr, ng, nb, na = px[nx, ny]
                            if na > 0 and max(nr, ng, nb) <= hole_thresh:
                                seen[ni] = 1
                                cq.append((nx, ny))
                                comp.append((nx, ny))
            if len(comp) >= min_hole_area:
                for x, y in comp:
                    px[x, y] = (0, 0, 0, 0)
    return im


def standardize_square(im: Image.Image, target_size: int, fill_ratio: float = 0.90, bottom_ratio: float = 0.95) -> Image.Image:
    """Recorta transparência, mantém proporção em tela 1:1 e ancora os pés em bottom_ratio."""
    im = im.convert("RGBA")
    alpha = im.split()[3]
    mask = alpha.point(lambda p: 255 if p > 24 else 0)
    bbox = mask.getbbox()
    if not bbox:
        return im.resize((target_size, target_size), Image.Resampling.LANCZOS)

    cropped = im.crop(bbox)
    cw, ch = cropped.size
    max_dim = round(target_size * fill_ratio)
    scale = min(max_dim / cw, max_dim / ch)
    nw = max(1, round(cw * scale))
    nh = max(1, round(ch * scale))
    resized = cropped.resize((nw, nh), Image.Resampling.LANCZOS)

    canvas = Image.new("RGBA", (target_size, target_size), (0, 0, 0, 0))
    dx = (target_size - nw) // 2
    dy = round(target_size * bottom_ratio) - nh
    if dy < round(target_size * 0.02):
        dy = (target_size - nh) // 2
    canvas.paste(resized, (dx, dy), resized)
    return canvas


def fit_within(im: Image.Image, max_w: int, max_h: int) -> Image.Image:
    """Redimensiona preservando proporção apenas se ultrapassar (max_w, max_h)."""
    w, h = im.size
    if w <= max_w and h <= max_h:
        return im
    scale = min(max_w / w, max_h / h)
    nw = max(1, round(w * scale))
    nh = max(1, round(h * scale))
    return im.resize((nw, nh), Image.Resampling.LANCZOS)


def get_profile(category: str, filename: str) -> dict:
    stem = Path(filename).stem.lower()
    if category == "bg":
        if stem.startswith("stage"):
            return {"desk": (2688, 1512, 82), "mob": (1280, 720, 74), "square": False, "alpha": False}
        return {"desk": (1920, 1080, 80), "mob": (1280, 720, 72), "square": False, "alpha": False}
    if category == "sprites":
        return {"desk": (1000, 1000, 88), "mob": (512, 512, 80), "square": True, "alpha": True}
    if category == "portraits":
        return {"desk": (512, 512, 82), "mob": (256, 256, 75), "square": False, "alpha": True}
    # props & textures
    return {"desk": (512, 512, 84), "mob": (256, 256, 76), "square": False, "alpha": True}


def save_webp(im: Image.Image, out_path: Path, quality: int, keep_alpha: bool) -> int:
    out_path.parent.mkdir(parents=True, exist_ok=True)
    if keep_alpha:
        im_out = im.convert("RGBA")
        im_out.save(out_path, "WEBP", quality=quality, method=5, alpha_quality=92)
    else:
        im_out = im.convert("RGB")
        im_out.save(out_path, "WEBP", quality=quality, method=5)
    return out_path.stat().st_size


def bump_sw_cache() -> str | None:
    if not SW_PATH.exists():
        return None
    text = SW_PATH.read_text(encoding="utf-8")
    m = re.search(r"(const\s+CACHE_NAME\s*=\s*['\"]juno-v)(\d+)(['\"]\s*;)", text)
    if not m:
        return None
    next_ver = int(m.group(2)) + 1
    updated = text[: m.start()] + f"{m.group(1)}{next_ver}{m.group(3)}" + text[m.end() :]
    SW_PATH.write_text(updated, encoding="utf-8")
    return f"juno-v{next_ver}"


def main() -> int:
    parser = argparse.ArgumentParser(description="Otimiza imagens do jogo para WebP (Desktop + Mobile/4G).")
    parser.add_argument("--dry-run", action="store_true", help="Apenas mostra o que seria processado.")
    parser.add_argument("--keep-originals", action="store_true", help="Não apaga .png/.jpg após converter.")
    parser.add_argument("--strip-black", action="store_true", help="Remove fundo preto em sprites .jpg via flood-fill.")
    parser.add_argument("--bump-sw", action="store_true", help="Incrementa CACHE_NAME em sw.js ao final.")
    args = parser.parse_args()

    total_before = 0
    total_desk = 0
    total_mob = 0
    warnings: list[str] = []

    for cat in CATEGORIES:
        cat_dir = ASSETS_DIR / cat
        if not cat_dir.is_dir():
            continue

        # Evita processar duas vezes se houver foo.png e foo.webp no mesmo diretório
        by_stem: dict[str, list[Path]] = {}
        for p in sorted(cat_dir.iterdir()):
            if p.is_file() and p.suffix.lower() in IMAGE_EXTS:
                by_stem.setdefault(p.stem, []).append(p)

        cat_before = 0
        cat_desk = 0
        cat_mob = 0
        count = 0

        for stem, paths in sorted(by_stem.items()):
            # Prefere PNG/JPG se existir (como fonte nova), senão WebP
            src = sorted(paths, key=lambda p: (p.suffix.lower() == ".webp", p.name))[0]
            prof = get_profile(cat, src.name)
            desk_out = cat_dir / f"{stem}.webp"
            mob_out = MOBILE_DIR / cat / f"{stem}.webp"
            src_size = src.stat().st_size
            cat_before += src_size
            count += 1

            if args.dry_run:
                print(
                    f"[dry-run] {src.relative_to(ROOT)} ({human_kb(src_size)}) -> "
                    f"{desk_out.relative_to(ROOT)} {prof['desk'][0]}x{prof['desk'][1]} q{prof['desk'][2]} + "
                    f"{mob_out.relative_to(ROOT)} {prof['mob'][0]}x{prof['mob'][1]} q{prof['mob'][2]}"
                )
                continue

            if cat == "sprites" and src.suffix.lower() in {".jpg", ".jpeg"} and not args.strip_black:
                warnings.append(
                    f"Sprite em JPG sem transparência: {src.relative_to(ROOT)} (use --strip-black se tiver fundo preto)."
                )

            with Image.open(src) as raw:
                im = raw.copy()

            if cat == "sprites" and src.suffix.lower() in {".jpg", ".jpeg"} and args.strip_black:
                im = remove_black_bg(im)

            dw, dh, dq = prof["desk"]
            mw, mh, mq = prof["mob"]

            if prof["square"]:
                desk_im = standardize_square(im, dw)
                mob_im = desk_im.resize((mw, mh), Image.Resampling.LANCZOS)
            else:
                desk_im = fit_within(im, dw, dh)
                mob_im = fit_within(desk_im, mw, mh)

            d_bytes = save_webp(desk_im, desk_out, dq, prof["alpha"])
            m_bytes = save_webp(mob_im, mob_out, mq, prof["alpha"])
            cat_desk += d_bytes
            cat_mob += m_bytes

            if not args.keep_originals:
                for p in paths:
                    if p.resolve() != desk_out.resolve() and p.exists():
                        p.unlink()

        if count:
            total_before += cat_before
            total_desk += cat_desk
            total_mob += cat_mob
            if not args.dry_run:
                print(
                    f"[{cat:9s}] {count:2d} imgs | antes: {human_kb(cat_before):>8s} | "
                    f"desktop: {human_kb(cat_desk):>8s} | 4G: {human_kb(cat_mob):>8s}"
                )

    if not args.dry_run:
        saved_d = (1 - total_desk / total_before) * 100 if total_before else 0
        saved_m = (1 - total_mob / total_before) * 100 if total_before else 0
        print("-" * 72)
        print(
            f"[TOTAL    ] antes: {human_kb(total_before)} | "
            f"desktop: {human_kb(total_desk)} (-{saved_d:.1f}%) | "
            f"4G: {human_kb(total_mob)} (-{saved_m:.1f}%)"
        )
        if args.bump_sw:
            next_sw = bump_sw_cache()
            if next_sw:
                print(f"[sw.js    ] CACHE_NAME atualizado para '{next_sw}'")
        else:
            print("[sw.js    ] Lembre-se de atualizar CACHE_NAME (ou rode com --bump-sw).")
        for w in warnings:
            print(f"[AVISO    ] {w}")

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
