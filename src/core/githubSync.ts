import type { StageDef } from './types.ts';

export const GITHUB_SYNC_KEY = 'cronicas-de-juno-github-sync-v1';

export interface GitHubSyncConfig {
  owner: string;
  repo: string;
  branch: string;
  token: string;
}

export interface GitHubSaveResult {
  ok: boolean;
  fileName?: string;
  commitUrl?: string;
  error?: string;
}

export interface GitHubDeleteResult {
  ok: boolean;
  error?: string;
}

interface ManifestEntry {
  id: string;
  name: string;
  fileName: string;
  updatedAt: string;
}

export const DEFAULT_GITHUB_CONFIG: GitHubSyncConfig = {
  owner: 'oKelvinCosta',
  repo: 'cronicas-de-juno',
  branch: 'main',
  token: '',
};

function sanitizeId(raw: string): string {
  return String(raw || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
}

function utf8ToBase64(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let binary = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

function base64ToUtf8(b64: string): string {
  const clean = b64.replace(/\s+/g, '');
  const binary = atob(clean);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

function apiHeaders(token: string): Record<string, string> {
  return {
    Accept: 'application/vnd.github+json',
    Authorization: `Bearer ${token.trim()}`,
    'X-GitHub-Api-Version': '2022-11-28',
  };
}

function contentsUrl(cfg: GitHubSyncConfig, filePath: string): string {
  const encodedPath = filePath.split('/').map(encodeURIComponent).join('/');
  return `https://api.github.com/repos/${encodeURIComponent(cfg.owner)}/${encodeURIComponent(cfg.repo)}/contents/${encodedPath}`;
}

export function getGitHubSyncConfig(): GitHubSyncConfig {
  try {
    if (typeof localStorage === 'undefined') return { ...DEFAULT_GITHUB_CONFIG };
    const raw = localStorage.getItem(GITHUB_SYNC_KEY);
    if (!raw) return { ...DEFAULT_GITHUB_CONFIG };
    const parsed = JSON.parse(raw) as Partial<GitHubSyncConfig>;
    return {
      owner: typeof parsed.owner === 'string' && parsed.owner.trim() ? parsed.owner.trim() : DEFAULT_GITHUB_CONFIG.owner,
      repo: typeof parsed.repo === 'string' && parsed.repo.trim() ? parsed.repo.trim() : DEFAULT_GITHUB_CONFIG.repo,
      branch: typeof parsed.branch === 'string' && parsed.branch.trim() ? parsed.branch.trim() : DEFAULT_GITHUB_CONFIG.branch,
      token: typeof parsed.token === 'string' ? parsed.token.trim() : '',
    };
  } catch {
    return { ...DEFAULT_GITHUB_CONFIG };
  }
}

export function saveGitHubSyncConfig(cfg: GitHubSyncConfig): void {
  try {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(
      GITHUB_SYNC_KEY,
      JSON.stringify({
        owner: cfg.owner.trim() || DEFAULT_GITHUB_CONFIG.owner,
        repo: cfg.repo.trim() || DEFAULT_GITHUB_CONFIG.repo,
        branch: cfg.branch.trim() || DEFAULT_GITHUB_CONFIG.branch,
        token: cfg.token.trim(),
      })
    );
  } catch {
    // Ignore storage errors
  }
}

export function clearGitHubSyncConfig(): void {
  try {
    if (typeof localStorage === 'undefined') return;
    localStorage.removeItem(GITHUB_SYNC_KEY);
  } catch {
    // Ignore storage errors
  }
}

export function hasGitHubSyncConfigured(): boolean {
  const cfg = getGitHubSyncConfig();
  return Boolean(cfg.owner && cfg.repo && cfg.branch && cfg.token);
}

async function fetchFileMeta(
  cfg: GitHubSyncConfig,
  filePath: string
): Promise<{ exists: boolean; sha?: string; content?: string; error?: string }> {
  const url = `${contentsUrl(cfg, filePath)}?ref=${encodeURIComponent(cfg.branch)}`;
  const res = await fetch(url, {
    method: 'GET',
    headers: apiHeaders(cfg.token),
    cache: 'no-store',
  });
  if (res.status === 404) return { exists: false };
  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    return { exists: false, error: `GitHub ${res.status}: ${errText.slice(0, 140) || res.statusText}` };
  }
  const data = (await res.json()) as { sha?: string; content?: string };
  return {
    exists: true,
    sha: data.sha,
    content: typeof data.content === 'string' ? base64ToUtf8(data.content) : undefined,
  };
}

export async function testGitHubConnection(
  inputCfg?: GitHubSyncConfig
): Promise<{ ok: boolean; error?: string; repoUrl?: string }> {
  const cfg = inputCfg ?? getGitHubSyncConfig();
  if (!cfg.owner.trim() || !cfg.repo.trim() || !cfg.branch.trim() || !cfg.token.trim()) {
    return { ok: false, error: 'Preencha usuário, repositório, branch e token.' };
  }
  try {
    const res = await fetch(
      `https://api.github.com/repos/${encodeURIComponent(cfg.owner.trim())}/${encodeURIComponent(cfg.repo.trim())}`,
      { headers: apiHeaders(cfg.token), cache: 'no-store' }
    );
    if (res.status === 401) {
      return { ok: false, error: 'Token inválido ou expirado (401).' };
    }
    if (res.status === 404) {
      return { ok: false, error: 'Repositório não encontrado ou sem permissão no token (404).' };
    }
    if (!res.ok) {
      return { ok: false, error: `Erro do GitHub (${res.status}).` };
    }
    const repo = (await res.json()) as { html_url?: string; permissions?: { push?: boolean } };
    if (repo.permissions && repo.permissions.push === false) {
      return { ok: false, error: 'O token não tem permissão de escrita (Contents: Read and write).' };
    }
    return { ok: true, repoUrl: repo.html_url };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Falha de conexão com o GitHub.' };
  }
}

export async function saveStageToGitHub(stage: StageDef): Promise<GitHubSaveResult> {
  const cfg = getGitHubSyncConfig();
  if (!cfg.token) {
    return { ok: false, error: 'GitHub não configurado. Clique em "● Local" para conectar.' };
  }

  const id = sanitizeId(stage.id) || `fase-${Date.now().toString(36)}`;
  const fileName = `${id}.json`;
  const stagePath = `assets/stages/${fileName}`;
  const contentJson = JSON.stringify({ ...stage, id }, null, 2) + '\n';

  try {
    // 1. Upload/update stage JSON file
    const existing = await fetchFileMeta(cfg, stagePath);
    if (existing.error) return { ok: false, error: existing.error };

    const putStageRes = await fetch(contentsUrl(cfg, stagePath), {
      method: 'PUT',
      headers: {
        ...apiHeaders(cfg.token),
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message: `editor: atualiza fase ${stage.name} (${fileName})`,
        content: utf8ToBase64(contentJson),
        branch: cfg.branch,
        ...(existing.sha ? { sha: existing.sha } : {}),
      }),
    });

    if (!putStageRes.ok) {
      const errBody = await putStageRes.json().catch(() => ({} as { message?: string }));
      return {
        ok: false,
        error: `Falha ao salvar no GitHub (${putStageRes.status}): ${errBody.message ?? putStageRes.statusText}`,
      };
    }

    const putStageData = (await putStageRes.json()) as { commit?: { html_url?: string } };

    // 2. Keep assets/stages/index.json manifest in sync so static hosts discover new/renamed stages
    const manifestPath = 'assets/stages/index.json';
    const manifestMeta = await fetchFileMeta(cfg, manifestPath);
    let files: ManifestEntry[] = [];
    if (manifestMeta.exists && manifestMeta.content) {
      try {
        const parsed = JSON.parse(manifestMeta.content) as { files?: ManifestEntry[] };
        if (Array.isArray(parsed.files)) files = [...parsed.files];
      } catch {
        files = [];
      }
    }

    const entry: ManifestEntry = {
      id,
      name: stage.name || fileName,
      fileName,
      updatedAt: new Date().toISOString(),
    };
    const existingIdx = files.findIndex((f) => f.id === id || f.fileName === fileName);
    if (existingIdx >= 0) files[existingIdx] = entry;
    else files.push(entry);
    files.sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));

    const putManifestRes = await fetch(contentsUrl(cfg, manifestPath), {
      method: 'PUT',
      headers: {
        ...apiHeaders(cfg.token),
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message: `editor: atualiza index.json (${fileName})`,
        content: utf8ToBase64(JSON.stringify({ files }, null, 2) + '\n'),
        branch: cfg.branch,
        ...(manifestMeta.sha ? { sha: manifestMeta.sha } : {}),
      }),
    });

    if (!putManifestRes.ok) {
      return {
        ok: true,
        fileName,
        commitUrl: putStageData.commit?.html_url,
        error: `Fase salva, mas falha ao atualizar index.json (${putManifestRes.status}).`,
      };
    }

    return {
      ok: true,
      fileName,
      commitUrl: putStageData.commit?.html_url,
    };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Erro de rede ao salvar no GitHub.',
    };
  }
}

export async function deleteStageFromGitHub(stageId: string): Promise<GitHubDeleteResult> {
  const cfg = getGitHubSyncConfig();
  if (!cfg.token) return { ok: false, error: 'GitHub não configurado.' };

  const id = sanitizeId(stageId);
  if (!id) return { ok: false, error: 'ID inválido.' };

  const fileName = `${id}.json`;
  const stagePath = `assets/stages/${fileName}`;

  try {
    const existing = await fetchFileMeta(cfg, stagePath);
    if (existing.error) return { ok: false, error: existing.error };

    if (existing.exists && existing.sha) {
      const delRes = await fetch(contentsUrl(cfg, stagePath), {
        method: 'DELETE',
        headers: {
          ...apiHeaders(cfg.token),
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: `editor: remove fase ${fileName}`,
          sha: existing.sha,
          branch: cfg.branch,
        }),
      });
      if (!delRes.ok) {
        return { ok: false, error: `Falha ao remover ${fileName} (${delRes.status}).` };
      }
    }

    const manifestPath = 'assets/stages/index.json';
    const manifestMeta = await fetchFileMeta(cfg, manifestPath);
    if (manifestMeta.exists && manifestMeta.sha && manifestMeta.content) {
      const parsed = JSON.parse(manifestMeta.content) as { files?: ManifestEntry[] };
      const files = Array.isArray(parsed.files)
        ? parsed.files.filter((f) => f.id !== id && f.fileName !== fileName)
        : [];
      await fetch(contentsUrl(cfg, manifestPath), {
        method: 'PUT',
        headers: {
          ...apiHeaders(cfg.token),
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: `editor: remove ${fileName} do index.json`,
          content: utf8ToBase64(JSON.stringify({ files }, null, 2) + '\n'),
          sha: manifestMeta.sha,
          branch: cfg.branch,
        }),
      });
    }

    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Erro de rede ao remover no GitHub.',
    };
  }
}
