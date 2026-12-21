"use strict";
(() => {
  // src/core/customStages.ts
  var DRAFT_STAGE_KEY = "cronicas-de-juno-editor-draft-v1";
  var CUSTOM_STAGES_KEY = "cronicas-de-juno-custom-stages-v1";
  var SELECTED_STAGE_KEY = "cronicas-de-juno-editor-selected-v1";
  function hasIndependentLayers(stage) {
    return Array.isArray(stage.layers) && stage.layers.length > 0;
  }
  function tileKey(x, y, layerId) {
    return layerId ? `${layerId}:${x},${y}` : `${x},${y}`;
  }
  function parsePropKey(key) {
    const colonIdx = key.lastIndexOf(":");
    const coordPart = colonIdx >= 0 ? key.slice(colonIdx + 1) : key;
    const parts = coordPart.split(",");
    if (parts.length !== 2) return null;
    const x = Number(parts[0]);
    const y = Number(parts[1]);
    if (!Number.isFinite(x) || !Number.isFinite(y)) return null;
    return colonIdx >= 0 ? { layerId: key.slice(0, colonIdx), x, y } : { x, y };
  }
  function getLayerTileElev(layer, tile) {
    return tile.elev ?? layer.elev;
  }
  function getLayerTileOffsetZ(layer, tile) {
    return (layer.offsetZ ?? 0) + (tile.offsetZ ?? 0);
  }
  function getLayerTileScore(elev, offsetZ, dzV, layerIdx) {
    const dzScale = Math.abs(dzV ?? -0.075) || 0.075;
    return elev - offsetZ / dzScale + layerIdx * 1e-4;
  }
  function getStageTilesAt(stage, x, y, elevMapOverride) {
    const size = stage.gridSize;
    if (x < 0 || y < 0 || x >= size || y >= size) return [];
    const k = `${x},${y}`;
    const legacyBlocked = Boolean(stage.blockedTiles?.some((b) => b.x === x && b.y === y));
    if (hasIndependentLayers(stage)) {
      const out = [];
      const dzV = stage.paintedBackdrop?.dzV;
      stage.layers.forEach((layer, layerIdx) => {
        const tile = layer.tiles?.[k];
        if (!tile) return;
        const effElev = Math.max(0, Math.round(getLayerTileElev(layer, tile)));
        const offsetZ = getLayerTileOffsetZ(layer, tile);
        out.push({
          x,
          y,
          layerId: layer.id,
          layerName: layer.name,
          layerIdx,
          elev: effElev,
          offsetZ,
          score: getLayerTileScore(effElev, offsetZ, dzV, layerIdx),
          // Legacy blockedTiles only applies below as a top-tile fallback when undefined
          blocked: tile.blocked === true,
          terrain: tile.terrain,
          bridge: tile.bridge,
          stair: tile.stair
        });
      });
      if (out.length > 1) out.sort((a, b) => a.score - b.score);
      if (out.length > 0 && legacyBlocked) {
        const top = out[out.length - 1];
        const topLayer = stage.layers[top.layerIdx];
        const rawTopTile = topLayer?.tiles?.[k];
        if (rawTopTile && rawTopTile.blocked === void 0) {
          top.blocked = true;
        }
      }
      return out;
    }
    const map = elevMapOverride ?? stage.elevMap;
    const e = map[y]?.[x] ?? -1;
    if (e < 0) return [];
    const cfg = stage.paintedBackdrop;
    const offZ = cfg ? (cfg.elevOffsets?.[e] ?? 0) + (cfg.tileHeightOffsets?.[k] ?? 0) : 0;
    return [
      {
        x,
        y,
        layerId: "",
        layerName: stage.floorNames?.[e]?.trim() || `Andar ${e}`,
        layerIdx: 0,
        elev: e,
        offsetZ: offZ,
        score: getLayerTileScore(e, offZ, cfg?.dzV, 0),
        blocked: legacyBlocked
      }
    ];
  }
  function getAllStageTiles(stage, elevMapOverride) {
    const size = stage.gridSize;
    const out = [];
    if (hasIndependentLayers(stage)) {
      const legacyBlocked = new Set((stage.blockedTiles ?? []).map((b) => `${b.x},${b.y}`));
      const dzV = stage.paintedBackdrop?.dzV;
      const topByXY = /* @__PURE__ */ new Map();
      stage.layers.forEach((layer, layerIdx) => {
        if (!layer.tiles) return;
        for (const tile of Object.values(layer.tiles)) {
          const { x, y } = tile;
          if (x < 0 || y < 0 || x >= size || y >= size) continue;
          const effElev = Math.max(0, Math.round(getLayerTileElev(layer, tile)));
          const offsetZ = getLayerTileOffsetZ(layer, tile);
          const resolved = {
            x,
            y,
            layerId: layer.id,
            layerName: layer.name,
            layerIdx,
            elev: effElev,
            offsetZ,
            score: getLayerTileScore(effElev, offsetZ, dzV, layerIdx),
            blocked: tile.blocked === true,
            terrain: tile.terrain,
            bridge: tile.bridge,
            stair: tile.stair
          };
          out.push(resolved);
          const xy = `${x},${y}`;
          const prevTop = topByXY.get(xy);
          if (!prevTop || resolved.score >= prevTop.score) topByXY.set(xy, resolved);
        }
      });
      if (legacyBlocked.size > 0) {
        for (const xy of legacyBlocked) {
          const top = topByXY.get(xy);
          if (!top) continue;
          const rawTile = stage.layers[top.layerIdx]?.tiles?.[xy];
          if (rawTile && rawTile.blocked === void 0) top.blocked = true;
        }
      }
      return out;
    }
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const tiles = getStageTilesAt(stage, x, y, elevMapOverride);
        if (tiles.length > 0) out.push(tiles[0]);
      }
    }
    return out;
  }
  function resolveStageTile(stage, x, y, layerId, elevMapOverride) {
    const tiles = getStageTilesAt(stage, x, y, elevMapOverride);
    if (tiles.length === 0) return null;
    if (layerId) {
      const exact = tiles.find((t) => t.layerId === layerId);
      if (exact) return exact;
    }
    return tiles[tiles.length - 1];
  }
  function getLayerProp(props, stage, x, y, layerId) {
    if (hasIndependentLayers(stage)) {
      const targetLayerId = layerId || resolveStageTile(stage, x, y)?.layerId;
      if (targetLayerId) {
        const scopedKey = tileKey(x, y, targetLayerId);
        const scopedProp = props[scopedKey];
        if (scopedProp) return { key: scopedKey, prop: scopedProp };
      }
      const legacyKey = `${x},${y}`;
      const legacyProp = props[legacyKey];
      if (!legacyProp) return null;
      if (!targetLayerId) return { key: legacyKey, prop: legacyProp };
      const top = resolveStageTile(stage, x, y);
      if (top && top.layerId === targetLayerId) {
        return { key: legacyKey, prop: legacyProp };
      }
      return null;
    }
    const k = `${x},${y}`;
    const prop = props[k];
    return prop ? { key: k, prop } : null;
  }
  function setLayerProp(stage, x, y, layerId, prop) {
    const legacyKey = `${x},${y}`;
    if (hasIndependentLayers(stage)) {
      if (stage.props[legacyKey]) {
        const top = resolveStageTile(stage, x, y);
        if (top) {
          if (top.layerId !== layerId) {
            const topScoped = tileKey(x, y, top.layerId);
            if (!stage.props[topScoped]) stage.props[topScoped] = stage.props[legacyKey];
          }
          delete stage.props[legacyKey];
        }
      }
      stage.props[tileKey(x, y, layerId)] = prop;
    } else {
      stage.props[legacyKey] = prop;
    }
  }
  function deleteLayerProp(stage, x, y, layerId) {
    const legacyKey = `${x},${y}`;
    if (hasIndependentLayers(stage)) {
      const scopedKey = tileKey(x, y, layerId);
      if (stage.props[scopedKey]) {
        delete stage.props[scopedKey];
        return true;
      }
      if (stage.props[legacyKey]) {
        const top = resolveStageTile(stage, x, y);
        if (top && top.layerId === layerId) {
          delete stage.props[legacyKey];
          return true;
        }
      }
      return false;
    }
    if (stage.props[legacyKey]) {
      delete stage.props[legacyKey];
      return true;
    }
    return false;
  }
  function ensureUniqueLayerMesh(stage) {
    const layers = ensureStageLayers(stage);
    const usedIds = /* @__PURE__ */ new Set();
    const renamed = /* @__PURE__ */ new Map();
    for (let i = 0; i < layers.length; i++) {
      const l = layers[i];
      const orig = l.id && l.id.trim() ? l.id.trim() : `layer-${i}`;
      let next = orig;
      let suffix = 1;
      while (usedIds.has(next)) {
        next = `${orig}-${suffix++}`;
      }
      if (next !== l.id) {
        renamed.set(l.id, next);
        l.id = next;
      }
      usedIds.add(next);
    }
    if (renamed.size > 0) {
      for (const s of stage.spawns) {
        if (s.layerId && renamed.has(s.layerId)) s.layerId = renamed.get(s.layerId);
      }
    }
    const nextProps = {};
    for (const [k, prop] of Object.entries(stage.props ?? {})) {
      const parsed = parsePropKey(k);
      if (!parsed) {
        nextProps[k] = prop;
        continue;
      }
      if (parsed.layerId) {
        const lid = renamed.get(parsed.layerId) ?? parsed.layerId;
        nextProps[tileKey(parsed.x, parsed.y, lid)] = prop;
      } else {
        const top = resolveStageTile(stage, parsed.x, parsed.y);
        if (top?.layerId) {
          const scoped = tileKey(parsed.x, parsed.y, top.layerId);
          if (!nextProps[scoped]) nextProps[scoped] = prop;
        } else {
          nextProps[k] = prop;
        }
      }
    }
    stage.props = nextProps;
    for (const b of stage.blockedTiles ?? []) {
      const top = resolveStageTile(stage, b.x, b.y);
      if (!top?.layerId) continue;
      const rawTile = layers[top.layerIdx]?.tiles?.[`${b.x},${b.y}`];
      if (rawTile && rawTile.blocked === void 0) rawTile.blocked = true;
    }
    const applyTerrain = (list, terr) => {
      for (const c of list ?? []) {
        const top = resolveStageTile(stage, c.x, c.y);
        if (!top?.layerId) continue;
        const rawTile = layers[top.layerIdx]?.tiles?.[`${c.x},${c.y}`];
        if (rawTile && rawTile.terrain === void 0) rawTile.terrain = terr;
      }
    };
    applyTerrain(stage.waterTiles, "water");
    applyTerrain(stage.stoneTiles, "stone");
    applyTerrain(stage.grassTiles, "grass");
    applyTerrain(stage.sandTiles, "sand");
    for (const br of stage.bridges ?? []) {
      const top = resolveStageTile(stage, br.x, br.y);
      if (!top?.layerId) continue;
      const rawTile = layers[top.layerIdx]?.tiles?.[`${br.x},${br.y}`];
      if (rawTile && rawTile.bridge === void 0) rawTile.bridge = { axis: br.axis, style: br.style };
    }
    for (const st of stage.stairs ?? []) {
      const top = resolveStageTile(stage, st.x, st.y);
      if (!top?.layerId) continue;
      const rawTile = layers[top.layerIdx]?.tiles?.[`${st.x},${st.y}`];
      if (rawTile && rawTile.stair === void 0) rawTile.stair = st.dir;
    }
  }
  function ensureStageLayers(stage) {
    if (Array.isArray(stage.layers) && stage.layers.length > 0) {
      for (const l of stage.layers) {
        if (!l.tiles || typeof l.tiles !== "object") l.tiles = {};
        if (l.visible === void 0) l.visible = true;
        if (l.locked === void 0) l.locked = false;
      }
      return stage.layers;
    }
    const size = stage.gridSize;
    const byElev = /* @__PURE__ */ new Map();
    byElev.set(0, {});
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const e = stage.elevMap[y]?.[x] ?? -1;
        if (e < 0) continue;
        if (!byElev.has(e)) byElev.set(e, {});
        const k = `${x},${y}`;
        const tileOff = stage.paintedBackdrop?.tileHeightOffsets?.[k];
        byElev.get(e)[k] = {
          x,
          y,
          ...tileOff ? { offsetZ: tileOff } : {}
        };
      }
    }
    const layers = Array.from(byElev.entries()).sort(([a], [b]) => a - b).map(([elev, tiles]) => {
      const offZ = stage.paintedBackdrop?.elevOffsets?.[elev];
      return {
        id: `layer-${elev}`,
        name: stage.floorNames?.[elev]?.trim() || `Layer ${elev}`,
        elev,
        ...offZ ? { offsetZ: offZ } : {},
        visible: true,
        locked: false,
        tiles
      };
    });
    stage.layers = layers;
    return layers;
  }
  function reindexLayersAsFloors(stage) {
    const layers = ensureStageLayers(stage);
    layers.forEach((layer, idx) => {
      const oldElev = layer.elev;
      const delta = idx - oldElev;
      layer.elev = idx;
      if (delta !== 0) {
        for (const tile of Object.values(layer.tiles)) {
          if (tile.elev !== void 0) {
            const shifted = Math.max(0, tile.elev + delta);
            if (shifted === idx) delete tile.elev;
            else tile.elev = shifted;
          }
        }
      }
    });
    syncElevMapFromLayers(stage);
  }
  function syncElevMapFromLayers(stage) {
    const layers = ensureStageLayers(stage);
    const size = stage.gridSize;
    const nextMap = [];
    const nextTopOffsets = {};
    const nextTopElev = [];
    const nextTopScore = [];
    const nextTopBlocked = [];
    for (let y = 0; y < size; y++) {
      nextMap.push(Array(size).fill(-1));
      nextTopElev.push(Array(size).fill(-1));
      nextTopScore.push(Array(size).fill(-Infinity));
      nextTopBlocked.push(Array(size).fill(void 0));
    }
    const dzV = stage.paintedBackdrop?.dzV;
    layers.forEach((layer, layerIdx) => {
      for (const tile of Object.values(layer.tiles)) {
        const { x, y } = tile;
        if (x < 0 || y < 0 || x >= size || y >= size) continue;
        const effElev = Math.max(0, Math.round(getLayerTileElev(layer, tile)));
        const offZ = getLayerTileOffsetZ(layer, tile);
        const score = getLayerTileScore(effElev, offZ, dzV, layerIdx);
        if (score >= nextTopScore[y][x]) {
          nextTopScore[y][x] = score;
          nextTopElev[y][x] = effElev;
          nextMap[y][x] = effElev;
          nextTopBlocked[y][x] = tile.blocked;
          const k = `${x},${y}`;
          if (Math.abs(offZ) >= 1e-4) nextTopOffsets[k] = offZ;
          else delete nextTopOffsets[k];
        }
      }
    });
    stage.elevMap = nextMap;
    if (stage.paintedBackdrop) {
      stage.paintedBackdrop.elevOffsets = {};
      stage.paintedBackdrop.tileHeightOffsets = nextTopOffsets;
    }
    const legacyBlocked = new Set((stage.blockedTiles ?? []).map((b) => `${b.x},${b.y}`));
    const mergedBlocked = [];
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        if (nextMap[y][x] < 0) continue;
        const k = `${x},${y}`;
        const explicit = nextTopBlocked[y][x];
        if (explicit === true || explicit === void 0 && legacyBlocked.has(k)) {
          mergedBlocked.push({ x, y });
        }
      }
    }
    stage.blockedTiles = mergedBlocked;
  }
  function createLayer(elev, existing, name) {
    let n = elev;
    let id = `layer-${n}`;
    while (existing.some((l) => l.id === id)) {
      n++;
      id = `layer-${n}-${Date.now().toString(36).slice(-3)}`;
    }
    return {
      id,
      name: name ?? `Layer ${elev}`,
      elev,
      offsetZ: 0,
      visible: true,
      locked: false,
      tiles: {}
    };
  }
  function cloneStage(stage) {
    return JSON.parse(JSON.stringify(stage));
  }
  function createBlankStage(gridSize = 10) {
    const size = Math.max(4, Math.min(24, Math.floor(gridSize)));
    const elevMap = [];
    for (let y = 0; y < size; y++) {
      const row = [];
      for (let x = 0; x < size; x++) {
        const edge = x === 0 || y === 0 || x === size - 1 || y === size - 1;
        row.push(edge ? -1 : 0);
      }
      elevMap.push(row);
    }
    return {
      id: `custom-stage-${Date.now().toString(36)}`,
      number: 99,
      name: "Nova Fase",
      subtitle: "Cen\xE1rio Customizado",
      theme: "morning",
      turnLimit: 15,
      gridSize: size,
      skyBackgroundUrl: "./assets/bg/sky-clouds-juno.jpg",
      paintedBackdrop: {
        imageUrl: "",
        imageAspect: 16 / 9,
        originU: 0.5,
        originV: 0.25,
        vxU: 0.042,
        vxV: 0.028,
        vyU: -0.042,
        vyV: 0.028,
        dzV: -0.075,
        fitMode: "contain",
        floorScale: 0.92,
        floorOffsetX: 0,
        floorOffsetY: 0,
        floorOpacity: 1,
        elevOffsets: {},
        tileHeightOffsets: {}
      },
      blockedTiles: [],
      elevMap,
      waterTiles: [],
      stoneTiles: [],
      grassTiles: [],
      sandTiles: [],
      stairs: [],
      bridges: [],
      walls: [],
      vines: [],
      waterfallEdges: [],
      props: {},
      spawns: [
        {
          id: "h1",
          name: "Cavaleiro Sagrado",
          lvl: 1,
          team: "hero",
          role: "Guardi\xE3o \u2022 Luz",
          emblem: "\u{1F6E1}",
          emblemBg: "#0369a1",
          sprite: "knight",
          x: Math.min(size - 2, 2),
          y: Math.min(size - 2, 4),
          facing: "E",
          maxHp: 145,
          maxPa: 3,
          maxPm: 4,
          spd: 13,
          jump: 1,
          flying: false,
          skills: ["estocada", "impacto", "investida_solar", "bastiao"],
          passiveId: "baluarte_juno",
          ultimateId: "egide_aurora"
        },
        {
          id: "h2",
          name: "Arqueiro Real",
          lvl: 1,
          team: "hero",
          role: "Atirador \u2022 Vento",
          emblem: "\u{1F3F9}",
          emblemBg: "#15803d",
          sprite: "archer",
          x: Math.min(size - 2, 2),
          y: Math.min(size - 2, 2),
          facing: "E",
          maxHp: 105,
          maxPa: 3,
          maxPm: 4,
          spd: 16,
          jump: 2,
          flying: false,
          skills: ["flecha_alta", "tiro_repulsor", "chuva_flechas", "salto_acrobatico"],
          passiveId: "olho_altitude",
          ultimateId: "tempestade_plumas"
        },
        {
          id: "h3",
          name: "Sacerdotisa",
          lvl: 1,
          team: "hero",
          role: "Celeste \u2022 Luz",
          emblem: "\u271A",
          emblemBg: "#a16207",
          sprite: "priestess",
          x: Math.min(size - 2, 3),
          y: Math.min(size - 2, 3),
          facing: "E",
          maxHp: 100,
          maxPa: 3,
          maxPm: 4,
          spd: 14,
          jump: 1,
          flying: false,
          skills: ["onda_solar", "luz_curativa", "julgamento_juno", "bencao_celeste"],
          passiveId: "aura_celestial",
          ultimateId: "halito_sol"
        },
        {
          id: "e1",
          name: "Harpia Vento",
          lvl: 1,
          team: "enemy",
          role: "Voador \u2022 Vento",
          emblem: "\u{1FAB6}",
          emblemBg: "#7e22ce",
          sprite: "harpy-wind",
          x: Math.max(1, size - 3),
          y: Math.max(1, 3),
          facing: "W",
          maxHp: 82,
          maxPa: 2,
          maxPm: 3,
          spd: 12,
          jump: 2,
          flying: true,
          skills: ["garras", "rajada_vento"]
        }
      ]
    };
  }
  function validateStage(stage) {
    const errors = [];
    const warnings = [];
    const size = stage.gridSize;
    const waterSet = new Set((stage.waterTiles ?? []).map((w) => `${w.x},${w.y}`));
    const bridgeSet = new Set((stage.bridges ?? []).map((b) => `${b.x},${b.y}`));
    const layered = hasIndependentLayers(stage);
    let walkableTiles = 0;
    let ringoutEdgeTiles = 0;
    const allTiles = getAllStageTiles(stage);
    for (const t of allTiles) {
      if (!t.blocked) {
        walkableTiles++;
        if (getStageTilesAt(stage, t.x + 1, t.y).length === 0 || getStageTilesAt(stage, t.x - 1, t.y).length === 0 || getStageTilesAt(stage, t.x, t.y + 1).length === 0 || getStageTilesAt(stage, t.x, t.y - 1).length === 0) {
          ringoutEdgeTiles++;
        }
      }
    }
    const seenSpawns = /* @__PURE__ */ new Set();
    const heroes = stage.spawns.filter((s) => s.team === "hero");
    const enemies = stage.spawns.filter((s) => s.team === "enemy");
    if (heroes.length === 0) errors.push("Adicione pelo menos 1 her\xF3i.");
    if (enemies.length === 0) errors.push("Adicione pelo menos 1 inimigo.");
    if (walkableTiles === 0) errors.push("Nenhum tile caminh\xE1vel (elev >= 0) definido.");
    for (const s of stage.spawns) {
      const k = `${s.x},${s.y}`;
      const tile = resolveStageTile(stage, s.x, s.y, s.layerId);
      if (s.layerId && layered && tile && tile.layerId !== s.layerId) {
        warnings.push(`${s.name} referencia layer "${s.layerId}" ausente em (${s.x},${s.y}); usando "${tile.layerName}".`);
      }
      const sk = tileKey(s.x, s.y, layered ? tile?.layerId : void 0);
      if (seenSpawns.has(sk)) errors.push(`Spawn duplicado em (${s.x},${s.y}) [${s.name}].`);
      seenSpawns.add(sk);
      if (!tile) errors.push(`${s.name} est\xE1 em abismo (${s.x},${s.y}).`);
      else if (tile.blocked) errors.push(`${s.name} est\xE1 em tile bloqueado (${s.x},${s.y}).`);
      else if ((tile.terrain === "water" || !tile.terrain && waterSet.has(k)) && !tile.bridge && !bridgeSet.has(k) && !s.flying) {
        warnings.push(`${s.name} inicia dentro da \xE1gua (${s.x},${s.y}).`);
      }
      const propMatch = getLayerProp(stage.props, stage, s.x, s.y, tile?.layerId);
      const p = propMatch?.prop;
      if (p && ["pillar", "pillar-broken", "crate", "barrel", "barrel-explosive", "boulder"].includes(p)) {
        errors.push(`${s.name} est\xE1 sobre o prop "${p}" (${s.x},${s.y}).`);
      }
    }
    if (heroes.length > 0 && enemies.length > 0) {
      const startHero = heroes[0];
      const startTile = resolveStageTile(stage, startHero.x, startHero.y, startHero.layerId);
      if (startTile) {
        const startKey = tileKey(startTile.x, startTile.y, startTile.layerId);
        const visited = /* @__PURE__ */ new Set([startKey]);
        const q = [startTile];
        const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
        while (q.length > 0) {
          const cur = q.shift();
          for (const [dx, dy] of dirs) {
            const nx = cur.x + dx;
            const ny = cur.y + dy;
            if (nx < 0 || ny < 0 || nx >= size || ny >= size) continue;
            for (const nt of getStageTilesAt(stage, nx, ny)) {
              if (nt.blocked || Math.abs(nt.elev - cur.elev) > 1) continue;
              const nk = tileKey(nt.x, nt.y, nt.layerId);
              if (visited.has(nk)) continue;
              visited.add(nk);
              q.push(nt);
            }
          }
        }
        const reachableEnemies = enemies.filter((e) => {
          const et = resolveStageTile(stage, e.x, e.y, e.layerId);
          return et ? visited.has(tileKey(et.x, et.y, et.layerId)) : false;
        });
        if (reachableEnemies.length === 0) {
          warnings.push("Nenhum inimigo \xE9 alcan\xE7\xE1vel a p\xE9 (\u0394\u22641) pelo 1\xBA her\xF3i (verifique escadas/desn\xEDveis).");
        }
      }
    }
    const barrelCount = Object.values(stage.props).filter((p) => p === "barrel-explosive").length;
    return {
      walkableTiles,
      ringoutEdgeTiles,
      heroCount: heroes.length,
      enemyCount: enemies.length,
      barrelCount,
      errors,
      warnings
    };
  }
  function parseStageJson(raw) {
    try {
      const data = JSON.parse(raw);
      if (!data || typeof data !== "object") return { error: "JSON inv\xE1lido." };
      if (typeof data.gridSize !== "number" || data.gridSize < 4 || data.gridSize > 24) {
        return { error: 'Campo "gridSize" ausente ou fora do intervalo (4\u201324).' };
      }
      if (!Array.isArray(data.elevMap) || data.elevMap.length !== data.gridSize) {
        return { error: 'Campo "elevMap" precisa ser uma matriz gridSize \xD7 gridSize.' };
      }
      if (!Array.isArray(data.spawns)) {
        return { error: 'Campo "spawns" precisa ser uma lista de unidades.' };
      }
      const stage = {
        id: typeof data.id === "string" && data.id.trim() ? data.id.trim() : `import-${Date.now().toString(36)}`,
        number: typeof data.number === "number" ? data.number : 99,
        name: typeof data.name === "string" && data.name.trim() ? data.name.trim() : "Fase Importada",
        subtitle: typeof data.subtitle === "string" ? data.subtitle : "Importada via JSON",
        theme: data.theme === "breezy" || data.theme === "sunset" ? data.theme : "morning",
        turnLimit: typeof data.turnLimit === "number" ? Math.max(5, Math.floor(data.turnLimit)) : 15,
        gridSize: Math.floor(data.gridSize),
        skyBackgroundUrl: typeof data.skyBackgroundUrl === "string" ? data.skyBackgroundUrl : "./assets/bg/sky-clouds-juno.jpg",
        paintedBackdrop: data.paintedBackdrop ? { ...data.paintedBackdrop } : void 0,
        blockedTiles: Array.isArray(data.blockedTiles) ? data.blockedTiles : [],
        floorNames: data.floorNames && typeof data.floorNames === "object" ? { ...data.floorNames } : {},
        layers: Array.isArray(data.layers) ? data.layers.map((l) => {
          const clonedTiles = {};
          if (l.tiles && typeof l.tiles === "object") {
            for (const [k, t] of Object.entries(l.tiles)) {
              if (t && typeof t === "object") clonedTiles[k] = { ...t };
            }
          }
          return { ...l, tiles: clonedTiles };
        }) : void 0,
        elevMap: data.elevMap.map((r) => Array.isArray(r) ? r.map((v) => typeof v === "number" ? Math.floor(v) : -1) : []),
        waterTiles: Array.isArray(data.waterTiles) ? data.waterTiles : [],
        stoneTiles: Array.isArray(data.stoneTiles) ? data.stoneTiles : [],
        grassTiles: Array.isArray(data.grassTiles) ? data.grassTiles : [],
        sandTiles: Array.isArray(data.sandTiles) ? data.sandTiles : [],
        stairs: Array.isArray(data.stairs) ? data.stairs : [],
        bridges: Array.isArray(data.bridges) ? data.bridges : [],
        walls: Array.isArray(data.walls) ? data.walls : [],
        vines: Array.isArray(data.vines) ? data.vines : [],
        waterfallEdges: Array.isArray(data.waterfallEdges) ? data.waterfallEdges : [],
        props: data.props && typeof data.props === "object" ? { ...data.props } : {},
        spawns: data.spawns.map((s) => ({ ...s })),
        maxDeploy: typeof data.maxDeploy === "number" ? Math.max(1, Math.floor(data.maxDeploy)) : void 0,
        deployTiles: Array.isArray(data.deployTiles) ? data.deployTiles.map((t) => ({ ...t })) : void 0
      };
      return { stage };
    } catch (err) {
      return { error: err instanceof Error ? err.message : "Erro ao interpretar JSON." };
    }
  }
  function serializeStageToTS(stage) {
    const safe = cloneStage(stage);
    if (safe.paintedBackdrop?.imageUrl?.startsWith("data:")) {
      safe.paintedBackdrop.imageUrl = "./assets/bg/SEU_CHAO.png";
    }
    if (safe.skyBackgroundUrl?.startsWith("data:")) {
      safe.skyBackgroundUrl = "./assets/bg/SEU_FUNDO.jpg";
    }
    return `// Cole dentro do array STAGES em src/data/stages.ts
${JSON.stringify(safe, null, 2)},`;
  }
  function downloadStageJson(stage) {
    const blob = new Blob([JSON.stringify(stage, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${stage.id || "fase-juno"}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1e3);
  }
  function saveDraftStage(stage) {
    try {
      if (typeof localStorage === "undefined") return { ok: false, error: "localStorage indispon\xEDvel." };
      localStorage.setItem(DRAFT_STAGE_KEY, JSON.stringify(stage));
      return { ok: true };
    } catch {
      return {
        ok: false,
        error: "Imagem muito grande para o localStorage (~5 MB). Exporte o JSON ou use uma imagem menor."
      };
    }
  }
  function loadDraftStage() {
    try {
      if (typeof localStorage === "undefined") return null;
      const raw = localStorage.getItem(DRAFT_STAGE_KEY);
      if (!raw) return null;
      return parseStageJson(raw).stage ?? null;
    } catch {
      return null;
    }
  }
  function loadCustomStages() {
    try {
      if (typeof localStorage === "undefined") return [];
      const raw = localStorage.getItem(CUSTOM_STAGES_KEY);
      if (!raw) return [];
      const arr = JSON.parse(raw);
      if (!Array.isArray(arr)) return [];
      return arr.map((item) => parseStageJson(JSON.stringify(item)).stage).filter((s) => Boolean(s));
    } catch {
      return [];
    }
  }
  function upsertCustomStage(stage) {
    try {
      if (typeof localStorage === "undefined") return { ok: false, error: "localStorage indispon\xEDvel." };
      const list = loadCustomStages().filter((s) => s.id !== stage.id);
      list.push(stage);
      localStorage.setItem(CUSTOM_STAGES_KEY, JSON.stringify(list));
      return { ok: true };
    } catch {
      return {
        ok: false,
        error: "Limite do localStorage atingido (~5 MB). Exporte o JSON ou reduza a imagem."
      };
    }
  }
  function saveSelectedStageRef(ref) {
    try {
      if (typeof localStorage !== "undefined") localStorage.setItem(SELECTED_STAGE_KEY, ref);
    } catch {
    }
  }
  function loadSelectedStageRef() {
    try {
      if (typeof localStorage === "undefined") return null;
      return localStorage.getItem(SELECTED_STAGE_KEY);
    } catch {
      return null;
    }
  }

  // src/core/stageStorage.ts
  function isHttpContext() {
    return typeof window !== "undefined" && (window.location.protocol === "http:" || window.location.protocol === "https:");
  }
  async function loadProjectStages() {
    if (!isHttpContext()) return { stages: [], diskAvailable: false };
    try {
      const res = await fetch("/api/stages", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data?.stages)) {
          const stages = data.stages.map((item) => parseStageJson(JSON.stringify(item)).stage).filter((s) => Boolean(s));
          return { stages, diskAvailable: true };
        }
      }
    } catch {
    }
    try {
      const mRes = await fetch("./assets/stages/index.json", { cache: "no-store" });
      if (!mRes.ok) return { stages: [], diskAvailable: false };
      const manifest = await mRes.json();
      const files = Array.isArray(manifest?.files) ? manifest.files : [];
      const stages = [];
      for (const f of files) {
        if (!f.fileName || typeof f.fileName !== "string") continue;
        if (f.fileName.includes("/") || f.fileName.includes("\\") || f.fileName.includes("..")) continue;
        try {
          const sRes = await fetch(`./assets/stages/${encodeURIComponent(f.fileName)}`, { cache: "no-store" });
          if (!sRes.ok) continue;
          const parsed = parseStageJson(await sRes.text()).stage;
          if (parsed) stages.push(parsed);
        } catch {
        }
      }
      return { stages, diskAvailable: false };
    } catch {
      return { stages: [], diskAvailable: false };
    }
  }
  async function saveStageToProject(stage) {
    if (isHttpContext()) {
      try {
        const res = await fetch("/api/stages/save", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ stage })
        });
        if (res.ok) {
          const data = await res.json();
          if (data?.ok) {
            upsertCustomStage(stage);
            return { ok: true, savedTo: "disk", fileName: data.fileName };
          }
        }
      } catch {
      }
    }
    const localRes = upsertCustomStage(stage);
    if (localRes.ok) {
      return { ok: true, savedTo: "local" };
    }
    return { ok: false, savedTo: "local", error: localRes.error };
  }
  async function deleteStageFromProject(id) {
    if (isHttpContext()) {
      try {
        const res = await fetch(`/api/stages/${encodeURIComponent(id)}`, { method: "DELETE" });
        if (res.ok) {
          return { ok: true, deletedFrom: "disk" };
        }
      } catch {
      }
    }
    return { ok: true, deletedFrom: "local" };
  }

  // src/data/stages.ts
  function makeHeroes(k, a, p) {
    return [
      {
        id: "h1",
        name: "Cavaleiro Sagrado",
        lvl: 1,
        team: "hero",
        role: "Guardi\xE3o \u2022 Luz",
        emblem: "\u{1F6E1}",
        emblemBg: "#0369a1",
        sprite: "knight",
        x: k[0],
        y: k[1],
        facing: "E",
        maxHp: 145,
        maxPa: 3,
        maxPm: 4,
        spd: 13,
        jump: 1,
        flying: false,
        skills: ["estocada", "impacto", "investida_solar", "bastiao"],
        passiveId: "baluarte_juno",
        ultimateId: "egide_aurora"
      },
      {
        id: "h2",
        name: "Arqueiro Real",
        lvl: 1,
        team: "hero",
        role: "Atirador \u2022 Vento",
        emblem: "\u{1F3F9}",
        emblemBg: "#15803d",
        sprite: "archer",
        x: a[0],
        y: a[1],
        facing: "E",
        maxHp: 105,
        maxPa: 3,
        maxPm: 4,
        spd: 16,
        jump: 2,
        flying: false,
        skills: ["flecha_alta", "tiro_repulsor", "chuva_flechas", "salto_acrobatico"],
        passiveId: "olho_altitude",
        ultimateId: "tempestade_plumas"
      },
      {
        id: "h3",
        name: "Sacerdotisa",
        lvl: 1,
        team: "hero",
        role: "Celeste \u2022 Luz",
        emblem: "\u271A",
        emblemBg: "#a16207",
        sprite: "priestess",
        x: p[0],
        y: p[1],
        facing: "E",
        maxHp: 100,
        maxPa: 3,
        maxPm: 4,
        spd: 14,
        jump: 1,
        flying: false,
        skills: ["onda_solar", "luz_curativa", "julgamento_juno", "bencao_celeste"],
        passiveId: "aura_celestial",
        ultimateId: "halito_sol"
      }
    ];
  }
  var STAGES = [
    // ── FASE 1: PENHASCO DAS HARPIAS (Pintura fiel ao concept art + grid 3D por cima!) ──
    {
      id: "cliff-of-harpies",
      number: 1,
      name: "Penhasco das Harpias",
      subtitle: "Cen\xE1rio Ilustrado \u2022 Eleva\xE7\xE3o 3D",
      theme: "morning",
      turnLimit: 15,
      gridSize: 10,
      skyBackgroundUrl: "./assets/bg/sky-clouds-juno.jpg",
      paintedBackdrop: {
        imageUrl: "./assets/bg/stage1-penhasco-clean.jpg",
        imageAspect: 16 / 9,
        originU: 0.4768,
        originV: 0.3178,
        vxU: 0.0412,
        vxV: 0.0282,
        vyU: -0.0434,
        vyV: 0.0318,
        dzV: -0.095,
        fitMode: "cover",
        floorScale: 1,
        floorOffsetX: 0,
        floorOffsetY: 0,
        floorOpacity: 1,
        elevOffsets: {},
        tileHeightOffsets: {},
        waterfallSpot: { u: 0.49, v: 0.91, widthU: 0.075 }
      },
      blockedTiles: [],
      elevMap: [
        // x=0   1   2   3   4   5   6   7   8   9
        [-1, -1, -1, -1, -1, -1, 0, 0, -1, -1],
        // y=0 (terraço dos pilares)
        [-1, 2, 2, -1, 0, 0, 0, 0, 0, -1],
        // y=1
        [2, 2, 2, -1, 0, 0, 0, 0, 0, -1],
        // y=2 (Arqueiro em 2,2; Sacerdotisa 4,2; Garra 7,2; Rainha 8,2)
        [2, 2, 2, -1, 0, 0, 0, 0, 0, -1],
        // y=3 (8,3 = borda do abismo!)
        [2, 2, 2, 1, 0, 0, 0, 0, -1, -1],
        // y=4 (escadaria central)
        [2, 2, 1, 1, 0, 0, 0, 0, -1, -1],
        // y=5 (Cavaleiro em 2,5)
        [-1, -1, 1, 1, 0, 0, 0, 0, -1, -1],
        // y=6
        [-1, -1, -1, 0, 0, 0, 0, -1, -1, -1],
        // y=7 (caixas/barris laterais)
        [-1, -1, -1, -1, 0, 0, -1, -1, -1, -1],
        // y=8
        [-1, -1, -1, -1, -1, 0, -1, -1, -1, -1]
        // y=9 (ponte de pedra)
      ],
      waterTiles: [],
      bridges: [],
      stairs: [],
      walls: [],
      vines: [],
      waterfallEdges: [],
      props: {
        "3,7": "crate",
        "4,7": "barrel",
        "5,7": "crate",
        "7,4": "barrel-explosive"
      },
      maxDeploy: 3,
      deployTiles: [
        { x: 2, y: 5 },
        { x: 2, y: 2 },
        { x: 4, y: 2 },
        { x: 1, y: 3 },
        { x: 1, y: 4 },
        { x: 3, y: 5 }
      ],
      spawns: [
        ...makeHeroes([2, 5], [2, 2], [4, 2]),
        {
          id: "e1",
          name: "Harpia Vento",
          lvl: 1,
          team: "enemy",
          role: "Voador \u2022 Vento",
          emblem: "\u{1FAB6}",
          emblemBg: "#7e22ce",
          sprite: "harpy-wind",
          x: 6,
          y: 4,
          facing: "W",
          maxHp: 82,
          maxPa: 2,
          maxPm: 3,
          spd: 12,
          jump: 2,
          flying: true,
          skills: ["garras", "rajada_vento"]
        },
        {
          id: "e2",
          name: "Harpia Garra",
          lvl: 2,
          team: "enemy",
          role: "Voador \u2022 Fera",
          emblem: "\u{1FAB6}",
          emblemBg: "#9a3412",
          sprite: "harpy-claw",
          x: 7,
          y: 2,
          facing: "W",
          maxHp: 88,
          maxPa: 2,
          maxPm: 3,
          spd: 15,
          jump: 2,
          flying: true,
          skills: ["garras", "rajada_vento"]
        },
        {
          id: "e3",
          name: "Harpia Rainha",
          lvl: 3,
          team: "enemy",
          role: "Mini-Boss \u2022 Voador",
          emblem: "\u{1F451}",
          emblemBg: "#991b1b",
          sprite: "harpy-queen",
          x: 8,
          y: 1,
          facing: "W",
          maxHp: 138,
          maxPa: 2,
          maxPm: 3,
          spd: 10,
          jump: 2,
          flying: true,
          isBoss: true,
          skills: ["rajada_real", "garras"]
        }
      ]
    },
    // ── FASE 2: PONTE DOS VENTOS (12×12 • Ilustração Pintada + Pontes Gêmeas) ──
    {
      id: "broken-wind-bridge",
      number: 2,
      name: "Ponte dos Ventos",
      subtitle: "Pontes G\xEAmeas \u2022 C\xE9u Nublado",
      theme: "breezy",
      turnLimit: 20,
      gridSize: 12,
      skyBackgroundUrl: "./assets/bg/sky-breezy-juno.jpg",
      paintedBackdrop: {
        imageUrl: "./assets/bg/stage2-ponte-clean.jpg",
        imageAspect: 16 / 9,
        originU: 0.528,
        originV: 0.042,
        vxU: 0.056,
        vxV: 0.043,
        vyU: -0.053,
        vyV: 0.046,
        dzV: -0.046,
        fitMode: "cover",
        floorScale: 1,
        floorOffsetX: 0,
        floorOffsetY: 0,
        floorOpacity: 1,
        elevOffsets: {},
        tileHeightOffsets: {
          "5,5": -0.012,
          "5,6": -0.018,
          "5,7": -0.01,
          "2,2": -0.022
        },
        waterfallSpot: { u: 0.915, v: 0.62, widthU: 0.085 }
      },
      blockedTiles: [],
      elevMap: [
        // x=0   1   2   3   4   5   6   7   8   9  10  11
        [-1, -1, 2, 2, 2, -1, -1, -1, -1, -1, -1, -1],
        // y=0 (dais superior)
        [-1, -1, 2, 2, 2, -1, -1, -1, -1, -1, -1, -1],
        // y=1 (Soberana Tempestade 3,1)
        [-1, -1, 1, 1, 1, 1, -1, -1, -1, -1, -1, -1],
        // y=2 (escada 2,2)
        [-1, -1, 1, 1, 1, 1, 1, -1, -1, -1, -1, -1],
        // y=3 (praça NE)
        [-1, -1, 1, 1, 1, 1, 1, -1, -1, -1, -1, -1],
        // y=4 (cabeceiras das pontes)
        [-1, -1, 0, -1, -1, 0, -1, -1, -1, -1, -1, -1],
        // y=5 (ponte madeira x=2 / pedra x=5)
        [-1, -1, 0, -1, -1, 0, -1, -1, -1, -1, -1, -1],
        // y=6
        [-1, -1, 0, -1, -1, 0, -1, -1, -1, -1, -1, -1],
        // y=7
        [-1, -1, 0, 0, -1, 0, -1, -1, -1, -1, -1, -1],
        // y=8 (abismo em 4,8 entre pontes!)
        [-1, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1, -1],
        // y=9 (platô SW)
        [-1, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1, -1],
        // y=10
        [-1, -1, 0, 0, 0, 0, 0, -1, -1, -1, -1, -1]
        // y=11
      ],
      waterTiles: [],
      bridges: [
        { x: 2, y: 5, axis: "y", style: "wood" },
        { x: 2, y: 6, axis: "y", style: "wood" },
        { x: 2, y: 7, axis: "y", style: "wood" },
        { x: 5, y: 5, axis: "y", style: "stone" },
        { x: 5, y: 6, axis: "y", style: "stone" },
        { x: 5, y: 7, axis: "y", style: "stone" }
      ],
      stairs: [],
      walls: [],
      vines: [],
      waterfallEdges: [],
      props: {
        "2,4": "barrel-explosive",
        "3,4": "barrel-explosive",
        "5,4": "barrel-explosive",
        "6,4": "barrel",
        "3,9": "crate",
        "4,9": "shrine"
      },
      maxDeploy: 3,
      deployTiles: [
        { x: 5, y: 9 },
        { x: 2, y: 10 },
        { x: 4, y: 10 },
        { x: 3, y: 10 },
        { x: 6, y: 10 },
        { x: 2, y: 9 }
      ],
      spawns: [
        ...makeHeroes([5, 9], [2, 10], [4, 10]),
        {
          id: "e1",
          name: "Harpia Vento",
          lvl: 3,
          team: "enemy",
          role: "Voador \u2022 Vento",
          emblem: "\u{1FAB6}",
          emblemBg: "#7e22ce",
          sprite: "harpy-wind",
          x: 2,
          y: 3,
          facing: "S",
          maxHp: 88,
          maxPa: 2,
          maxPm: 4,
          spd: 15,
          jump: 2,
          flying: true,
          skills: ["garras", "rajada_vento"]
        },
        {
          id: "e2",
          name: "Harpia Garra",
          lvl: 3,
          team: "enemy",
          role: "Voador \u2022 Fera",
          emblem: "\u{1FAB6}",
          emblemBg: "#9a3412",
          sprite: "harpy-claw",
          x: 5,
          y: 3,
          facing: "S",
          maxHp: 94,
          maxPa: 2,
          maxPm: 4,
          spd: 14,
          jump: 2,
          flying: true,
          skills: ["garras", "rajada_vento"]
        },
        {
          id: "e3",
          name: "Harpia Garra",
          lvl: 3,
          team: "enemy",
          role: "Voador \u2022 Fera",
          emblem: "\u{1FAB6}",
          emblemBg: "#9a3412",
          sprite: "harpy-claw",
          x: 4,
          y: 3,
          facing: "S",
          maxHp: 94,
          maxPa: 2,
          maxPm: 4,
          spd: 12,
          jump: 2,
          flying: true,
          skills: ["garras", "rajada_vento"]
        },
        {
          id: "e4",
          name: "Harpia Vento",
          lvl: 3,
          team: "enemy",
          role: "Voador \u2022 Vento",
          emblem: "\u{1FAB6}",
          emblemBg: "#7e22ce",
          sprite: "harpy-wind",
          x: 6,
          y: 3,
          facing: "S",
          maxHp: 88,
          maxPa: 2,
          maxPm: 4,
          spd: 11,
          jump: 2,
          flying: true,
          skills: ["garras", "rajada_vento"]
        },
        {
          id: "e5",
          name: "Harpia Tempestade",
          lvl: 4,
          team: "enemy",
          role: "Elite \u2022 Raio",
          emblem: "\u26A1",
          emblemBg: "#1d4ed8",
          sprite: "harpy-storm",
          x: 3,
          y: 2,
          facing: "S",
          maxHp: 116,
          maxPa: 2,
          maxPm: 3,
          spd: 17,
          jump: 2,
          flying: true,
          skills: ["raio_borrasca", "garras"]
        },
        {
          id: "e6",
          name: "Soberana Tempestade",
          lvl: 5,
          team: "enemy",
          role: "Mini-Boss \u2022 Raio",
          emblem: "\u{1F451}",
          emblemBg: "#1e3a8a",
          sprite: "harpy-storm",
          x: 2,
          y: 2,
          facing: "S",
          maxHp: 146,
          maxPa: 2,
          maxPm: 3,
          spd: 9,
          jump: 2,
          flying: true,
          isBoss: true,
          skills: ["raio_borrasca", "rajada_real"]
        }
      ]
    },
    // ── FASE 3: ALTAR DO CÉU PARTIDO (12×12 • Ilustração Pintada Pôr do Sol) ──
    {
      id: "shattered-sky-altar",
      number: 3,
      name: "Altar do C\xE9u Partido",
      subtitle: "Zigurate Celestial \u2022 P\xF4r do Sol",
      theme: "sunset",
      turnLimit: 22,
      gridSize: 12,
      skyBackgroundUrl: "./assets/bg/sky-sunset-juno.jpg",
      paintedBackdrop: {
        imageUrl: "./assets/bg/stage3-altar-clean.jpg",
        imageAspect: 16 / 9,
        originU: 0.595,
        originV: 0.315,
        vxU: 0.048,
        vxV: 0.0305,
        vyU: -0.0415,
        vyV: 0.0335,
        dzV: -0.072,
        fitMode: "cover",
        floorScale: 1,
        floorOffsetX: 0,
        floorOffsetY: 0,
        floorOpacity: 1,
        elevOffsets: {},
        tileHeightOffsets: {
          "2,4": -0.036,
          "3,4": -0.036,
          "4,4": -0.036,
          "2,8": -0.036,
          "3,8": -0.036,
          "4,8": -0.036
        },
        waterfallSpot: { u: 0.855, v: 0.72, widthU: 0.068 }
      },
      blockedTiles: [{ x: 3, y: 1 }],
      elevMap: [
        // x=0   1   2   3   4   5   6   7   8   9  10  11
        [-1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1],
        // y=0 (muralha traseira)
        [-1, 2, 2, 2, 2, 2, -1, -1, -1, -1, -1, -1],
        // y=1 (altar bloqueado em 3,1)
        [-1, 2, 2, 2, 2, 2, -1, -1, -1, -1, -1, -1],
        // y=2 (medalhão sol superior em 3,2!)
        [-1, 2, 2, 2, 2, 2, -1, -1, -1, -1, -1, -1],
        // y=3 (beira do terraço superior)
        [-1, -1, 1, 1, 1, -1, -1, -1, -1, -1, -1, -1],
        // y=4 (escadaria superior)
        [-1, 1, 1, 1, 1, 1, -1, -1, -1, -1, -1, -1],
        // y=5 (terraço médio)
        [-1, 1, 1, 1, 1, 1, -1, -1, -1, -1, -1, -1],
        // y=6 (medalhão central em 3,6!)
        [-1, 1, 1, 1, 1, 1, -1, -1, -1, -1, -1, -1],
        // y=7
        [-1, -1, 0, 0, 0, -1, -1, -1, -1, -1, -1, -1],
        // y=8 (escadaria inferior)
        [-1, 0, 0, 0, 0, 0, -1, -1, -1, -1, -1, -1],
        // y=9 (terraço SW)
        [-1, 0, 0, 0, 0, 0, -1, -1, -1, -1, -1, -1],
        // y=10 (medalhão inferior em 3,10!)
        [-1, 0, 0, 0, 0, 0, -1, -1, -1, -1, -1, -1]
        // y=11
      ],
      waterTiles: [],
      bridges: [],
      stairs: [],
      walls: [],
      vines: [],
      waterfallEdges: [],
      props: {
        "3,5": "barrel-explosive",
        "3,6": "barrel-explosive",
        "1,6": "barrel-explosive",
        "5,6": "barrel-explosive",
        "2,9": "shrine",
        "4,9": "crate",
        "4,2": "barrel"
      },
      maxDeploy: 3,
      deployTiles: [
        { x: 3, y: 9 },
        { x: 1, y: 10 },
        { x: 5, y: 10 },
        { x: 2, y: 10 },
        { x: 4, y: 10 },
        { x: 3, y: 11 }
      ],
      spawns: [
        ...makeHeroes([3, 9], [1, 10], [5, 10]),
        {
          id: "e1",
          name: "Guarda Vento",
          lvl: 4,
          team: "enemy",
          role: "Voador \u2022 Vento",
          emblem: "\u{1FAB6}",
          emblemBg: "#7e22ce",
          sprite: "harpy-wind",
          x: 2,
          y: 6,
          facing: "S",
          maxHp: 96,
          maxPa: 2,
          maxPm: 4,
          spd: 15,
          jump: 2,
          flying: true,
          skills: ["garras", "rajada_vento"]
        },
        {
          id: "e2",
          name: "Guarda Garra",
          lvl: 4,
          team: "enemy",
          role: "Voador \u2022 Fera",
          emblem: "\u{1FAB6}",
          emblemBg: "#9a3412",
          sprite: "harpy-claw",
          x: 4,
          y: 6,
          facing: "S",
          maxHp: 102,
          maxPa: 2,
          maxPm: 4,
          spd: 14,
          jump: 2,
          flying: true,
          skills: ["garras", "rajada_vento"]
        },
        {
          id: "e3",
          name: "Guarda Tempestade",
          lvl: 5,
          team: "enemy",
          role: "Elite \u2022 Raio",
          emblem: "\u26A1",
          emblemBg: "#1d4ed8",
          sprite: "harpy-storm",
          x: 2,
          y: 5,
          facing: "S",
          maxHp: 118,
          maxPa: 2,
          maxPm: 3,
          spd: 17,
          jump: 2,
          flying: true,
          skills: ["raio_borrasca", "garras"]
        },
        {
          id: "e4",
          name: "Guarda Tempestade",
          lvl: 5,
          team: "enemy",
          role: "Elite \u2022 Raio",
          emblem: "\u26A1",
          emblemBg: "#1d4ed8",
          sprite: "harpy-storm",
          x: 4,
          y: 5,
          facing: "S",
          maxHp: 118,
          maxPa: 2,
          maxPm: 3,
          spd: 12,
          jump: 2,
          flying: true,
          skills: ["raio_borrasca", "garras"]
        },
        {
          id: "e5",
          name: "Guarda Vento",
          lvl: 4,
          team: "enemy",
          role: "Voador \u2022 Vento",
          emblem: "\u{1FAB6}",
          emblemBg: "#7e22ce",
          sprite: "harpy-wind",
          x: 1,
          y: 3,
          facing: "S",
          maxHp: 96,
          maxPa: 2,
          maxPm: 4,
          spd: 11,
          jump: 2,
          flying: true,
          skills: ["garras", "rajada_vento"]
        },
        {
          id: "e6",
          name: "Guarda Garra",
          lvl: 4,
          team: "enemy",
          role: "Voador \u2022 Fera",
          emblem: "\u{1FAB6}",
          emblemBg: "#9a3412",
          sprite: "harpy-claw",
          x: 5,
          y: 3,
          facing: "S",
          maxHp: 102,
          maxPa: 2,
          maxPm: 4,
          spd: 10,
          jump: 2,
          flying: true,
          skills: ["garras", "rajada_vento"]
        },
        {
          id: "e7",
          name: "Matriarca Rainha",
          lvl: 6,
          team: "enemy",
          role: "BOSS \u2022 Soberana",
          emblem: "\u{1F451}",
          emblemBg: "#7f1d1d",
          sprite: "harpy-queen",
          x: 3,
          y: 2,
          facing: "S",
          maxHp: 196,
          maxPa: 3,
          maxPm: 4,
          spd: 9,
          jump: 2,
          flying: true,
          isBoss: true,
          skills: ["rajada_real", "raio_borrasca", "garras"]
        }
      ]
    }
  ];

  // src/render/assets.ts
  var TEXTURE_PATHS = {
    stone: "./assets/textures/stone-top.png",
    grass: "./assets/textures/grass-top.png",
    sand: "./assets/textures/sand-top.png",
    water: "./assets/textures/water-top.png",
    cliff: "./assets/textures/cliff-side.png"
  };
  var SPRITE_URLS = {
    knight: "./assets/sprites/knight.png",
    archer: "./assets/sprites/archer.png",
    priestess: "./assets/sprites/priestess.png",
    swordsman: "./assets/sprites/swordsman.png",
    "archer-novice": "./assets/sprites/archer-novice.png",
    acolyte: "./assets/sprites/acolyte.png",
    templar: "./assets/sprites/templar.png",
    monk: "./assets/sprites/monk.png",
    druid: "./assets/sprites/druid.png",
    "druid-wolf": "./assets/sprites/druid-wolf.png",
    "druid-bear": "./assets/sprites/druid-bear.png",
    "harpy-wind": "./assets/sprites/harpy-wind.png",
    "harpy-claw": "./assets/sprites/harpy-claw.png",
    "harpy-storm": "./assets/sprites/harpy-storm.png",
    "harpy-queen": "./assets/sprites/harpy-queen.png"
  };
  var SPRITE_PATHS = SPRITE_URLS;
  var PROP_PATHS = {
    pillar: "./assets/props/pillar.png",
    "pillar-broken": "./assets/props/pillar-broken.png",
    crate: "./assets/props/crate.png",
    barrel: "./assets/props/barrel.png",
    "barrel-explosive": "./assets/props/barrel-explosive.png",
    "grass-tuft": "./assets/props/grass-tuft.png",
    boulder: "./assets/props/boulder.png",
    shrine: "./assets/props/shrine.png"
  };
  var PORTRAIT_URLS = {
    knight: "./assets/portraits/knight.png",
    archer: "./assets/portraits/archer.png",
    priestess: "./assets/portraits/priestess.png",
    swordsman: "./assets/portraits/swordsman.png",
    "archer-novice": "./assets/portraits/archer-novice.png",
    acolyte: "./assets/portraits/acolyte.png",
    templar: "./assets/portraits/templar.png",
    monk: "./assets/portraits/monk.png",
    druid: "./assets/portraits/druid.png",
    "druid-wolf": "./assets/portraits/druid-wolf.png",
    "druid-bear": "./assets/portraits/druid-bear.png",
    "harpy-wind": "./assets/portraits/harpy-wind.png",
    "harpy-claw": "./assets/portraits/harpy-claw.png",
    "harpy-storm": "./assets/portraits/harpy-storm.png",
    "harpy-queen": "./assets/portraits/harpy-queen.png"
  };
  function makeFlashCanvas(img) {
    const c = document.createElement("canvas");
    c.width = img.naturalWidth || 256;
    c.height = img.naturalHeight || 256;
    const g = c.getContext("2d");
    if (!g) return c;
    g.drawImage(img, 0, 0);
    g.globalCompositeOperation = "source-in";
    g.fillStyle = "#fff9eb";
    g.fillRect(0, 0, c.width, c.height);
    g.globalCompositeOperation = "source-over";
    return c;
  }
  function loadImage(src) {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => resolve(img);
      img.src = src;
    });
  }
  async function ensureStageImage(bank, url) {
    if (!url) return null;
    const cached = bank.stageBgs[url];
    if (cached && cached.complete && cached.naturalWidth > 0) return cached;
    const img = await loadImage(url);
    bank.stageBgs[url] = img;
    return img;
  }
  async function loadAssetBank(onProgress) {
    const bank = {
      bg: new Image(),
      stageBgs: {},
      textures: {},
      sprites: {},
      spriteFlashes: {},
      props: {},
      portraits: { ...PORTRAIT_URLS },
      ready: false,
      loadedCount: 0,
      totalCount: 4 + Object.keys(TEXTURE_PATHS).length + Object.keys(SPRITE_PATHS).length + Object.keys(PROP_PATHS).length
    };
    const bump = () => {
      bank.loadedCount++;
      onProgress?.(bank.loadedCount, bank.totalCount);
    };
    const jobs = [];
    jobs.push(
      loadImage("./assets/bg/sky-clouds-juno.jpg").then((img) => {
        bank.bg = img;
        bump();
      })
    );
    jobs.push(
      loadImage("./assets/bg/stage1-penhasco-clean.jpg").then((img) => {
        bank.stageBgs["./assets/bg/stage1-penhasco-clean.jpg"] = img;
        bump();
      })
    );
    jobs.push(
      loadImage("./assets/bg/stage2-ponte-clean.jpg").then((img) => {
        bank.stageBgs["./assets/bg/stage2-ponte-clean.jpg"] = img;
        bump();
      })
    );
    jobs.push(
      loadImage("./assets/bg/stage3-altar-clean.jpg").then((img) => {
        bank.stageBgs["./assets/bg/stage3-altar-clean.jpg"] = img;
        bump();
      })
    );
    Object.keys(TEXTURE_PATHS).forEach((k) => {
      jobs.push(
        loadImage(TEXTURE_PATHS[k]).then((img) => {
          bank.textures[k] = img;
          bump();
        })
      );
    });
    Object.keys(SPRITE_PATHS).forEach((k) => {
      jobs.push(
        loadImage(SPRITE_PATHS[k]).then((img) => {
          bank.sprites[k] = img;
          bank.spriteFlashes[k] = makeFlashCanvas(img);
          bump();
        })
      );
    });
    Object.keys(PROP_PATHS).forEach((k) => {
      jobs.push(
        loadImage(PROP_PATHS[k]).then((img) => {
          bank.props[k] = img;
          bump();
        })
      );
    });
    await Promise.all(jobs);
    bank.ready = true;
    return bank;
  }

  // src/render/iso.ts
  function getEffectiveZ(elev, cfg, x, y) {
    const base = elev * cfg.dzV;
    const lvlOff = cfg.elevOffsets?.[elev] ?? 0;
    const tileOff = x !== void 0 && y !== void 0 ? cfg.tileHeightOffsets?.[`${Math.round(x)},${Math.round(y)}`] ?? 0 : 0;
    return base + lvlOff + tileOff;
  }
  function getPaintedRect(cfg, cam, canvasW, canvasH) {
    const mode = cfg.fitMode ?? "cover";
    const baseH = mode === "contain" ? Math.min(canvasH, canvasW / cfg.imageAspect) : Math.max(canvasW / cfg.imageAspect, canvasH);
    const scale = cfg.floorScale ?? 1;
    const w = baseH * cfg.imageAspect * scale * cam.zoom;
    const h = baseH * scale * cam.zoom;
    const offX = (cfg.floorOffsetX ?? 0) * canvasW;
    const offY = (cfg.floorOffsetY ?? 0) * canvasH;
    return {
      x: (canvasW - w) / 2 + offX + cam.panX,
      y: (canvasH - h) / 2 + offY + cam.panY,
      w,
      h
    };
  }
  function paintedProject(x, y, z, cfg, rect, applyTileOffset = true, extraOffsetZ) {
    const u = cfg.originU + x * cfg.vxU + y * cfg.vyU;
    const zShift = extraOffsetZ !== void 0 ? z * cfg.dzV + extraOffsetZ : applyTileOffset ? getEffectiveZ(z, cfg, x, y) : getEffectiveZ(z, cfg);
    const v = cfg.originV + x * cfg.vxV + y * cfg.vyV + zShift;
    const pxVx = cfg.vxU * rect.w;
    const pyVx = cfg.vxV * rect.h;
    const pxVy = cfg.vyU * rect.w;
    const pyVy = cfg.vyV * rect.h;
    const tw = Math.abs(pxVx - pxVy);
    const th = Math.abs(pyVx + pyVy);
    const eh = Math.abs(cfg.dzV * rect.h);
    return {
      sx: rect.x + u * rect.w,
      sy: rect.y + v * rect.h,
      tw,
      th,
      eh
    };
  }
  function paintedTileCorners(x, y, z, cfg, rect, extraOffsetZ) {
    const zShift = extraOffsetZ !== void 0 ? z * cfg.dzV + extraOffsetZ : getEffectiveZ(z, cfg, x, y);
    const corner = (cx, cy) => {
      const u = cfg.originU + cx * cfg.vxU + cy * cfg.vyU;
      const v = cfg.originV + cx * cfg.vxV + cy * cfg.vyV + zShift;
      return { x: rect.x + u * rect.w, y: rect.y + v * rect.h };
    };
    return [
      corner(x - 0.5, y - 0.5),
      corner(x + 0.5, y - 0.5),
      corner(x + 0.5, y + 0.5),
      corner(x - 0.5, y + 0.5)
    ];
  }
  function pointInQuad(px, py, q) {
    let pos = 0;
    let neg = 0;
    for (let i = 0; i < 4; i++) {
      const a = q[i];
      const b = q[(i + 1) % 4];
      const cross = (b.x - a.x) * (py - a.y) - (b.y - a.y) * (px - a.x);
      if (cross >= 0) pos++;
      if (cross <= 0) neg++;
    }
    return pos === 4 || neg === 4;
  }
  function paintedScreenToTile(mx, my, size, cfg, rect, getElev) {
    for (let sum = (size - 1) * 2; sum >= 0; sum--) {
      for (let x = size - 1; x >= 0; x--) {
        const y = sum - x;
        if (y < 0 || y >= size) continue;
        const elev = getElev(x, y);
        if (elev < 0) continue;
        const quad = paintedTileCorners(x, y, elev, cfg, rect);
        if (pointInQuad(mx, my, quad)) return { x, y };
      }
    }
    return null;
  }

  // src/editor/editor.ts
  var MAX_FLOOR_LIMIT = 15;
  var BASE_FLOOR_COLORS = [
    [248, 206, 76],
    // 0: Gold
    [76, 204, 250],
    // 1: Cyan
    [108, 232, 134],
    // 2: Emerald
    [244, 152, 86],
    // 3: Amber-Orange
    [224, 124, 240],
    // 4: Violet
    [248, 113, 133],
    // 5: Rose
    [129, 140, 248],
    // 6: Indigo
    [45, 212, 191]
    // 7: Teal
  ];
  function hslToRgb(h, s, l) {
    const c = (1 - Math.abs(2 * l - 1)) * s;
    const hp = (h % 360 + 360) % 360 / 60;
    const x = c * (1 - Math.abs(hp % 2 - 1));
    let r = 0, g = 0, b = 0;
    if (hp < 1) {
      r = c;
      g = x;
    } else if (hp < 2) {
      r = x;
      g = c;
    } else if (hp < 3) {
      g = c;
      b = x;
    } else if (hp < 4) {
      g = x;
      b = c;
    } else if (hp < 5) {
      r = x;
      b = c;
    } else {
      r = c;
      b = x;
    }
    const m = l - c / 2;
    return [Math.round((r + m) * 255), Math.round((g + m) * 255), Math.round((b + m) * 255)];
  }
  function getColorForIndex(idx) {
    if (idx >= 0 && idx < BASE_FLOOR_COLORS.length) return BASE_FLOOR_COLORS[idx];
    return hslToRgb(idx * 137.5, 0.78, 0.64);
  }
  function rgbCss(rgb, a = 1) {
    return `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${a})`;
  }
  function pointInQuad2(px, py, q) {
    let pos = 0;
    let neg = 0;
    for (let i = 0; i < 4; i++) {
      const a = q[i];
      const b = q[(i + 1) % 4];
      const cross = (b.x - a.x) * (py - a.y) - (b.y - a.y) * (px - a.x);
      if (cross >= 0) pos++;
      if (cross <= 0) neg++;
    }
    return pos === 4 || neg === 4;
  }
  function traceRoundedQuad(ctx, q, radiusRatio = 0.14) {
    ctx.beginPath();
    for (let i = 0; i < 4; i++) {
      const prev = q[(i + 3) % 4];
      const curr = q[i];
      const next = q[(i + 1) % 4];
      const sx = curr.x + (prev.x - curr.x) * radiusRatio;
      const sy = curr.y + (prev.y - curr.y) * radiusRatio;
      const ex = curr.x + (next.x - curr.x) * radiusRatio;
      const ey = curr.y + (next.y - curr.y) * radiusRatio;
      if (i === 0) ctx.moveTo(sx, sy);
      else ctx.lineTo(sx, sy);
      ctx.quadraticCurveTo(curr.x, curr.y, ex, ey);
    }
    ctx.closePath();
  }
  function escHtml(raw) {
    return String(raw ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function cleanStageForOutput(src) {
    const copy = cloneStage(src);
    if (copy.paintedBackdrop && !copy.paintedBackdrop.imageUrl?.trim()) {
      delete copy.paintedBackdrop;
    }
    return copy;
  }
  function el(id) {
    return document.getElementById(id);
  }
  function syncNumInput(inp, val, digits) {
    if (document.activeElement === inp) return;
    inp.value = String(Number(val.toFixed(digits)));
  }
  function defaultBackdropForStage(stage) {
    if (!stage.paintedBackdrop) {
      stage.paintedBackdrop = {
        imageUrl: "",
        imageAspect: 16 / 9,
        originU: 0.5,
        originV: 0.25,
        vxU: 0.042,
        vxV: 0.028,
        vyU: -0.042,
        vyV: 0.028,
        dzV: -0.075,
        fitMode: "contain",
        floorScale: 0.92,
        floorOffsetX: 0,
        floorOffsetY: 0,
        floorOpacity: 1,
        elevOffsets: {},
        tileHeightOffsets: {}
      };
    } else {
      stage.paintedBackdrop.elevOffsets = stage.paintedBackdrop.elevOffsets ?? {};
      stage.paintedBackdrop.tileHeightOffsets = stage.paintedBackdrop.tileHeightOffsets ?? {};
      stage.paintedBackdrop.fitMode = stage.paintedBackdrop.fitMode ?? "cover";
      stage.paintedBackdrop.floorScale = stage.paintedBackdrop.floorScale ?? 1;
      stage.paintedBackdrop.floorOffsetX = stage.paintedBackdrop.floorOffsetX ?? 0;
      stage.paintedBackdrop.floorOffsetY = stage.paintedBackdrop.floorOffsetY ?? 0;
      stage.paintedBackdrop.floorOpacity = stage.paintedBackdrop.floorOpacity ?? 1;
    }
    if (!stage.skyBackgroundUrl) stage.skyBackgroundUrl = "./assets/bg/sky-clouds-juno.jpg";
    if (!stage.blockedTiles) stage.blockedTiles = [];
    if (!stage.floorNames) stage.floorNames = {};
    ensureStageLayers(stage);
    ensureUniqueLayerMesh(stage);
    syncElevMapFromLayers(stage);
  }
  function readFileAsResizedDataUrl(file, maxDim = 1600, keepAlpha = true) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("Falha ao ler arquivo."));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error("Imagem inv\xE1lida."));
        img.onload = () => {
          const ratio = Math.min(1, maxDim / Math.max(img.naturalWidth, img.naturalHeight));
          const w = Math.max(1, Math.round(img.naturalWidth * ratio));
          const h = Math.max(1, Math.round(img.naturalHeight * ratio));
          const c = document.createElement("canvas");
          c.width = w;
          c.height = h;
          const g = c.getContext("2d");
          if (!g) {
            resolve({ dataUrl: String(reader.result), aspect: img.naturalWidth / img.naturalHeight });
            return;
          }
          g.drawImage(img, 0, 0, w, h);
          const mime = keepAlpha || file.type === "image/png" ? "image/png" : "image/jpeg";
          const dataUrl = mime === "image/png" ? c.toDataURL("image/png") : c.toDataURL("image/jpeg", 0.88);
          resolve({ dataUrl, aspect: w / h });
        };
        img.src = String(reader.result);
      };
      reader.readAsDataURL(file);
    });
  }
  var CAL_SPECS = [
    { key: "originU", label: "Origem U", min: -0.2, max: 1.2, step: 5e-4, digits: 4 },
    { key: "originV", label: "Origem V", min: -0.2, max: 1.2, step: 5e-4, digits: 4 },
    { key: "vxU", label: "Eixo X.u", min: 5e-3, max: 0.16, step: 2e-4, digits: 4 },
    { key: "vxV", label: "Eixo X.v", min: -0.1, max: 0.1, step: 2e-4, digits: 4 },
    { key: "vyU", label: "Eixo Y.u", min: -0.16, max: 0.04, step: 2e-4, digits: 4 },
    { key: "vyV", label: "Eixo Y.v", min: -0.1, max: 0.1, step: 2e-4, digits: 4 },
    { key: "dzV", label: "Altura Z", min: -0.3, max: -5e-3, step: 5e-4, digits: 4 },
    { key: "imageAspect", label: "Aspect", min: 0.4, max: 3.2, step: 1e-3, digits: 3 }
  ];
  var TAB_LABELS = {
    images: "\u{1F5BC} Modo Imagens",
    calibrate: "\u{1F4D0} Modo Calibra\xE7\xE3o 3D",
    tiles: "\u{1F9F1} Modo Layers Independentes",
    terrain: "\u26F0 Modo Terreno",
    entities: "\u2694 Modo Entidades"
  };
  var DEFAULT_TOOL_BY_TAB = {
    calibrate: "tile-select",
    tiles: "tile-add",
    terrain: "terr-stone",
    entities: "prop-crate"
  };
  async function runEditor() {
    const canvas = el("editorCanvas");
    const ctx = canvas.getContext("2d");
    const bank = await loadAssetBank();
    let projectStages = [];
    let diskAvailable = false;
    const projLoad = await loadProjectStages();
    projectStages = projLoad.stages;
    diskAvailable = projLoad.diskAvailable;
    let currentStageRef = "builtin:0";
    let stage = cloneStage(STAGES[0]);
    function updateDiskBadge() {
      const b = el("diskBadge");
      if (diskAvailable) {
        b.className = "disk-pill online";
        b.textContent = "\u25CF Projeto";
        b.title = 'Conectado ao servidor local \u2014 "Salvar" grava diretamente em assets/stages/*.json';
      } else {
        b.className = "disk-pill local";
        b.textContent = "\u25CF Local";
        b.title = 'Modo navegador (localStorage). Rode "npm run dev" para gravar direto em assets/stages/*.json';
      }
    }
    updateDiskBadge();
    function resolveInitialStage() {
      const savedRef = loadSelectedStageRef();
      if (savedRef) {
        if (savedRef.startsWith("project:")) {
          const id = savedRef.slice("project:".length);
          const found = projectStages.find((s) => s.id === id);
          if (found) return { stage: cloneStage(found), ref: savedRef };
        } else if (savedRef.startsWith("custom:")) {
          const id = savedRef.slice("custom:".length);
          const found = loadCustomStages().find((s) => s.id === id);
          if (found) return { stage: cloneStage(found), ref: savedRef };
        } else if (savedRef.startsWith("builtin:")) {
          const idx = Number(savedRef.slice("builtin:".length));
          if (STAGES[idx]) return { stage: cloneStage(STAGES[idx]), ref: savedRef };
        } else if (savedRef === "draft") {
          const d = loadDraftStage();
          if (d) return { stage: cloneStage(d), ref: "draft" };
        }
      }
      const draft = loadDraftStage();
      if (draft) return { stage: cloneStage(draft), ref: "draft" };
      if (projectStages.length > 0) return { stage: cloneStage(projectStages[0]), ref: `project:${projectStages[0].id}` };
      return { stage: cloneStage(STAGES[0]), ref: "builtin:0" };
    }
    const init = resolveInitialStage();
    stage = init.stage;
    currentStageRef = init.ref;
    defaultBackdropForStage(stage);
    let undoStack = [];
    let redoStack = [];
    let activeTab = "images";
    let tool = "tile-add";
    let activeLayerId = stage.layers[stage.layers.length - 1]?.id ?? stage.layers[0].id;
    let brushSize = 1;
    let brushShape = "square";
    let calStep = 1e-3;
    let stairDir = "N";
    let spawnFacing = "W";
    let spawnLvl = 2;
    let spawnJump = 2;
    let spawnBoss = false;
    let entPlacementMode = "exact";
    let selectedTile = null;
    let hoverTile = null;
    let hoverRef = null;
    let dragLayerId = null;
    let lockToastAt = 0;
    let clipboardCal = null;
    let deleteArmedLayerId = null;
    let deleteStageArmed = false;
    const view = {
      wireframe: true,
      elevColors: true,
      skirts3D: true,
      showBg: true,
      showEntities: true,
      showHandles: false,
      ghostGrid: true,
      soloFloor: false,
      dimInactive: true,
      gridOpacity: 0.78,
      axisSpan: 4
    };
    const cam = {
      zoom: 1,
      panX: 0,
      panY: 0,
      rotation: 0,
      tileW: 64,
      tileH: 32,
      elevH: 20
    };
    let dpr = 1;
    let viewW = 900;
    let viewH = 600;
    let toastTimer = null;
    function toast(msg, isErr = false) {
      const t = el("editorToast");
      t.textContent = msg;
      t.classList.toggle("err", isErr);
      t.classList.remove("hidden");
      if (toastTimer !== null) window.clearTimeout(toastTimer);
      toastTimer = window.setTimeout(() => t.classList.add("hidden"), 2800);
    }
    function warnLocked(name) {
      const now = performance.now();
      if (now - lockToastAt < 900) return;
      lockToastAt = now;
      toast(`"${name}" est\xE1 travada \u{1F512}`, true);
    }
    function getLayers() {
      return ensureStageLayers(stage);
    }
    function getActiveLayer() {
      const layers = getLayers();
      let found = layers.find((l) => l.id === activeLayerId);
      if (!found) {
        found = layers[0];
        activeLayerId = found.id;
      }
      return found;
    }
    function getLayerById(id) {
      return getLayers().find((l) => l.id === id);
    }
    function getLayerColor(layer) {
      const idx = Math.max(0, getLayers().indexOf(layer));
      return getColorForIndex(layer.elev >= 0 && idx < BASE_FLOOR_COLORS.length ? layer.elev : idx);
    }
    function getVisualScore(layer, tile, layerIdx) {
      return getLayerTileScore(
        getLayerTileElev(layer, tile),
        getLayerTileOffsetZ(layer, tile),
        stage.paintedBackdrop?.dzV,
        layerIdx
      );
    }
    function resize() {
      const wrap = el("canvasWrap");
      dpr = Math.min(2, window.devicePixelRatio || 1);
      viewW = wrap.clientWidth || 800;
      viewH = wrap.clientHeight || 600;
      canvas.width = Math.floor(viewW * dpr);
      canvas.height = Math.floor(viewH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function pushUndo() {
      undoStack.push(JSON.stringify(stage));
      if (undoStack.length > 50) undoStack.shift();
      redoStack = [];
    }
    function autoSave() {
      syncElevMapFromLayers(stage);
      const res = saveDraftStage(stage);
      el("autosaveStatus").textContent = res.ok ? "Rascunho salvo" : "\u26A0 Exporte ou salve em disco";
    }
    async function refreshStageImages() {
      if (stage.skyBackgroundUrl) await ensureStageImage(bank, stage.skyBackgroundUrl).catch(() => null);
      if (stage.paintedBackdrop?.imageUrl) await ensureStageImage(bank, stage.paintedBackdrop.imageUrl).catch(() => null);
    }
    function populateStagePicker() {
      const sel = el("stagePicker");
      sel.innerHTML = "";
      const makeGroup = (label, items) => {
        if (items.length === 0) return;
        const g = document.createElement("optgroup");
        g.label = label;
        for (const it of items) {
          const o = document.createElement("option");
          o.value = it.value;
          o.textContent = it.text;
          g.appendChild(o);
        }
        sel.appendChild(g);
      };
      makeGroup(
        "Salvas no Projeto (assets/stages/)",
        projectStages.map((s) => ({ value: `project:${s.id}`, text: `\u{1F4BE} ${s.name}` }))
      );
      const projectIds = new Set(projectStages.map((s) => s.id));
      const localOnly = loadCustomStages().filter((s) => !projectIds.has(s.id));
      makeGroup(
        "Salvas no Navegador",
        localOnly.map((s) => ({ value: `custom:${s.id}`, text: `\u2605 ${s.name}` }))
      );
      makeGroup(
        "Fases do Jogo",
        STAGES.map((s, i) => ({ value: `builtin:${i}`, text: `Fase ${s.number}: ${s.name}` }))
      );
      makeGroup("Rascunho", [{ value: "draft", text: "\u{1F4DD} Rascunho Atual" }]);
      if (Array.from(sel.options).some((o) => o.value === currentStageRef)) {
        sel.value = currentStageRef;
      }
      const canDelete = currentStageRef.startsWith("project:") || currentStageRef.startsWith("custom:");
      el("delStageBtn").classList.toggle("hidden", !canDelete);
    }
    function getElev(x, y) {
      if (x < 0 || y < 0 || x >= stage.gridSize || y >= stage.gridSize) return -1;
      return stage.elevMap[y]?.[x] ?? -1;
    }
    function isLayerVisible(layer) {
      if (view.soloFloor) return layer.id === activeLayerId;
      return layer.visible !== false;
    }
    function getBrushCells(cx, cy) {
      const size = stage.gridSize;
      const out = [];
      if (brushSize === 1) {
        if (cx >= 0 && cy >= 0 && cx < size && cy < size) out.push({ x: cx, y: cy });
        return out;
      }
      if (brushSize === 2) {
        for (let dy = 0; dy <= 1; dy++) {
          for (let dx = 0; dx <= 1; dx++) {
            const nx = cx + dx;
            const ny = cy + dy;
            if (nx >= 0 && ny >= 0 && nx < size && ny < size) out.push({ x: nx, y: ny });
          }
        }
        return out;
      }
      const r = Math.floor(brushSize / 2);
      for (let dy = -r; dy <= r; dy++) {
        for (let dx = -r; dx <= r; dx++) {
          if (brushShape === "diamond" && Math.abs(dx) + Math.abs(dy) > r) continue;
          const nx = cx + dx;
          const ny = cy + dy;
          if (nx >= 0 && ny >= 0 && nx < size && ny < size) out.push({ x: nx, y: ny });
        }
      }
      return out;
    }
    function pickRenderedTile(px, py, restrictLayerId) {
      const cfg = stage.paintedBackdrop;
      const rect = getPaintedRect(cfg, cam, viewW, viewH);
      const layers = getLayers();
      const size = stage.gridSize;
      const buckets = /* @__PURE__ */ new Map();
      layers.forEach((layer, layerIdx) => {
        if (restrictLayerId) {
          if (layer.id !== restrictLayerId) return;
        } else if (!isLayerVisible(layer)) {
          return;
        }
        for (const tile of Object.values(layer.tiles)) {
          const s = tile.x + tile.y;
          if (!buckets.has(s)) buckets.set(s, []);
          buckets.get(s).push({ layer, tile, score: getVisualScore(layer, tile, layerIdx) });
        }
      });
      for (let sum = (size - 1) * 2; sum >= 0; sum--) {
        const slice = buckets.get(sum);
        if (!slice) continue;
        slice.sort((a, b) => b.score - a.score);
        for (const item of slice) {
          const effElev = getLayerTileElev(item.layer, item.tile);
          const offZ = getLayerTileOffsetZ(item.layer, item.tile);
          const quad = paintedTileCorners(item.tile.x, item.tile.y, effElev, cfg, rect, offZ);
          if (pointInQuad2(px, py, quad)) {
            return { layerId: item.layer.id, x: item.tile.x, y: item.tile.y };
          }
        }
      }
      return null;
    }
    function pickActiveLayerCoord(px, py) {
      const active = getActiveLayer();
      const hitActive = pickRenderedTile(px, py, active.id);
      if (hitActive) return { x: hitActive.x, y: hitActive.y };
      const cfg = stage.paintedBackdrop;
      const rect = getPaintedRect(cfg, cam, viewW, viewH);
      const planeOff = active.offsetZ ?? 0;
      const size = stage.gridSize;
      for (let sum = (size - 1) * 2; sum >= 0; sum--) {
        for (let x = size - 1; x >= 0; x--) {
          const y = sum - x;
          if (y < 0 || y >= size) continue;
          const q = paintedTileCorners(x, y, active.elev, cfg, rect, planeOff);
          if (pointInQuad2(px, py, q)) return { x, y };
        }
      }
      return null;
    }
    function pickEditorRef(px, py) {
      const isEntityTool = activeTab === "entities" && (tool.startsWith("prop-") || tool.startsWith("spawn-"));
      if (isEntityTool) {
        if (entPlacementMode === "active-layer") {
          const ref3 = pickRenderedTile(px, py, getActiveLayer().id);
          return { coord: ref3 ? { x: ref3.x, y: ref3.y } : null, ref: ref3 };
        }
        const ref2 = pickRenderedTile(px, py);
        return { coord: ref2 ? { x: ref2.x, y: ref2.y } : null, ref: ref2 };
      }
      if (activeTab === "tiles" && tool !== "tile-select") {
        const coord = pickActiveLayerCoord(px, py);
        const active = getActiveLayer();
        const ref2 = coord && active.tiles[`${coord.x},${coord.y}`] ? { layerId: active.id, x: coord.x, y: coord.y } : null;
        return { coord, ref: ref2 };
      }
      const ref = pickRenderedTile(px, py);
      if (ref) return { coord: { x: ref.x, y: ref.y }, ref };
      const cfg = stage.paintedBackdrop;
      const rect = getPaintedRect(cfg, cam, viewW, viewH);
      const fallback = paintedScreenToTile(px, py, stage.gridSize, cfg, rect, getElev);
      return { coord: fallback, ref: null };
    }
    function buildCalControls() {
      const container = el("calControlsContainer");
      container.innerHTML = "";
      for (const spec of CAL_SPECS) {
        const row = document.createElement("div");
        row.className = "cal-row";
        row.innerHTML = `
        <span class="cal-lbl">${spec.label}</span>
        <input id="calR_${spec.key}" type="range" min="${spec.min}" max="${spec.max}" step="${spec.step}" />
        <input id="calN_${spec.key}" type="number" min="${spec.min - 0.5}" max="${spec.max + 0.5}" step="${spec.step}" class="num-inp" />
        <div class="nudge-pair">
          <button type="button" class="nudge-btn" data-dir="-1">\u2212</button>
          <button type="button" class="nudge-btn" data-dir="1">+</button>
        </div>
      `;
        const rangeInp = row.querySelector(`#calR_${spec.key}`);
        const numInp = row.querySelector(`#calN_${spec.key}`);
        const applyVal = (v) => {
          if (!Number.isFinite(v)) return;
          const clamped = spec.key === "imageAspect" ? Math.max(0.2, Math.min(5, v)) : v;
          stage.paintedBackdrop[spec.key] = clamped;
          rangeInp.value = String(Math.max(spec.min, Math.min(spec.max, clamped)));
          syncNumInput(numInp, clamped, spec.digits);
          updateScaleReadout();
          autoSave();
        };
        rangeInp.oninput = () => applyVal(Number(rangeInp.value));
        numInp.oninput = () => {
          const v = Number(numInp.value);
          if (Number.isFinite(v)) applyVal(v);
        };
        row.querySelectorAll(".nudge-btn").forEach((btn) => {
          btn.onclick = () => {
            pushUndo();
            applyVal(stage.paintedBackdrop[spec.key] + Number(btn.dataset.dir) * calStep);
            syncCalControls();
          };
        });
        container.appendChild(row);
      }
    }
    function syncCalControls() {
      const cfg = stage.paintedBackdrop;
      for (const spec of CAL_SPECS) {
        const r = document.getElementById(`calR_${spec.key}`);
        const n = document.getElementById(`calN_${spec.key}`);
        if (r) r.value = String(Math.max(spec.min, Math.min(spec.max, cfg[spec.key])));
        if (n) syncNumInput(n, cfg[spec.key], spec.digits);
      }
      updateScaleReadout();
    }
    function updateScaleReadout() {
      const cfg = stage.paintedBackdrop;
      const rect = getPaintedRect(cfg, cam, viewW, viewH);
      const p = paintedProject(0, 0, 0, cfg, rect, false, 0);
      el("roTileW").textContent = `${p.tw.toFixed(1)}px`;
      el("roTileH").textContent = `${p.th.toFixed(1)}px`;
      el("roElevH").textContent = `${p.eh.toFixed(1)}px`;
      el("roRatio").textContent = p.th > 0.1 ? (p.tw / p.th).toFixed(2) : "\u2014";
    }
    function renderElevOffsetsList() {
      const box = el("elevOffsetsContainer");
      box.innerHTML = "";
      for (const layer of getLayers()) {
        const rgb = getLayerColor(layer);
        const val = layer.offsetZ ?? 0;
        const row = document.createElement("div");
        row.className = "elev-off-row";
        row.innerHTML = `
        <span class="elev-badge" title="${escHtml(layer.name)}"><i class="swatch" style="background:${rgbCss(rgb)}"></i>Z${layer.elev}</span>
        <input type="range" min="-0.3" max="0.3" step="0.001" value="${val}" />
        <input type="number" min="-0.6" max="0.6" step="0.001" value="${Number(val.toFixed(3))}" class="num-inp" />
      `;
        const [rng, num] = Array.from(row.querySelectorAll("input"));
        const setV = (v) => {
          if (!Number.isFinite(v)) return;
          layer.offsetZ = v;
          rng.value = String(Math.max(-0.3, Math.min(0.3, v)));
          syncNumInput(num, v, 3);
          if (layer.id === activeLayerId) syncNumInput(el("activeLayerZNum"), v, 3);
          autoSave();
        };
        rng.oninput = () => setV(Number(rng.value));
        num.oninput = () => setV(Number(num.value));
        box.appendChild(row);
      }
    }
    function renderLayersPanel() {
      const list = el("layersList");
      list.innerHTML = "";
      const layers = getLayers();
      const active = getActiveLayer();
      const coordCount = /* @__PURE__ */ new Map();
      for (const l of layers) {
        for (const k of Object.keys(l.tiles)) coordCount.set(k, (coordCount.get(k) ?? 0) + 1);
      }
      const sorted = [...layers].reverse();
      for (const layer of sorted) {
        const rgb = getLayerColor(layer);
        const count = Object.keys(layer.tiles).length;
        const overlaps = Object.keys(layer.tiles).filter((k) => (coordCount.get(k) ?? 0) > 1).length;
        const isActive = layer.id === active.id;
        const isHidden = layer.visible === false;
        const isLocked = Boolean(layer.locked);
        const item = document.createElement("div");
        item.className = `layer-item ${isActive ? "active" : ""} ${isLocked ? "locked" : ""} ${isHidden ? "hidden-layer" : ""} ${overlaps > 0 ? "overlapping-hint" : ""}`;
        item.draggable = true;
        item.dataset.layerId = layer.id;
        item.innerHTML = `
        <span class="drag-grip" title="Arraste para reordenar andar">\u22EE\u22EE</span>
        <div class="layer-color" style="background:${rgbCss(rgb)}"></div>
        <div class="layer-mid">
          <div class="layer-top">
            <span class="layer-lvl">Z${layer.elev}</span>
            <input type="text" class="layer-name-inp" value="${escHtml(layer.name)}" />
          </div>
          <span class="layer-sub">${count} tile${count === 1 ? "" : "s"}${overlaps > 0 ? ` \u2022 ${overlaps} sobrep.` : ""}${isLocked ? " \u2022 travada" : ""}${isHidden ? " \u2022 oculta" : ""}</span>
        </div>
        <div class="layer-actions">
          <button type="button" class="icon-btn eye-btn ${isHidden ? "off" : "on"}" title="${isHidden ? "Mostrar layer" : "Ocultar layer"}">${isHidden ? "\u{1F6AB}" : "\u{1F441}"}</button>
          <button type="button" class="icon-btn lock-btn ${isLocked ? "on" : ""}" title="${isLocked ? "Destravar layer" : "Travar layer"}">${isLocked ? "\u{1F512}" : "\u{1F513}"}</button>
          <button type="button" class="icon-btn del del-btn" title="Excluir layer">${deleteArmedLayerId === layer.id ? "?" : "\u{1F5D1}"}</button>
        </div>
      `;
        item.addEventListener("dragstart", (e) => {
          dragLayerId = layer.id;
          item.classList.add("dragging");
          if (e.dataTransfer) {
            e.dataTransfer.effectAllowed = "move";
            e.dataTransfer.setData("text/plain", layer.id);
          }
        });
        item.addEventListener("dragend", () => {
          dragLayerId = null;
          list.querySelectorAll(".layer-item").forEach((elItem) => {
            elItem.classList.remove("dragging", "drop-above", "drop-below");
          });
        });
        item.addEventListener("dragover", (e) => {
          e.preventDefault();
          if (!dragLayerId || dragLayerId === layer.id) return;
          const rect = item.getBoundingClientRect();
          const isAbove = e.clientY < rect.top + rect.height / 2;
          item.classList.toggle("drop-above", isAbove);
          item.classList.toggle("drop-below", !isAbove);
        });
        item.addEventListener("dragleave", () => {
          item.classList.remove("drop-above", "drop-below");
        });
        item.addEventListener("drop", (e) => {
          e.preventDefault();
          const sourceId = dragLayerId || e.dataTransfer?.getData("text/plain");
          item.classList.remove("drop-above", "drop-below");
          if (!sourceId || sourceId === layer.id) return;
          const rect = item.getBoundingClientRect();
          const dropAbove = e.clientY < rect.top + rect.height / 2;
          pushUndo();
          const curLayers = getLayers();
          const fromIdx = curLayers.findIndex((l) => l.id === sourceId);
          const targetIdx = curLayers.findIndex((l) => l.id === layer.id);
          if (fromIdx < 0 || targetIdx < 0) return;
          const [moved] = curLayers.splice(fromIdx, 1);
          const adjTarget = curLayers.findIndex((l) => l.id === layer.id);
          const insertIdx = dropAbove ? adjTarget + 1 : adjTarget;
          curLayers.splice(insertIdx, 0, moved);
          reindexLayersAsFloors(stage);
          activeLayerId = moved.id;
          renderLayersPanel();
          renderElevOffsetsList();
          syncSelectedTilePanel();
          syncSpawnsList();
          updateValidationBar();
          autoSave();
          toast(`"${moved.name}" movida para o Andar Z${moved.elev}!`);
        });
        const nameInp = item.querySelector(".layer-name-inp");
        nameInp.onclick = (e) => e.stopPropagation();
        nameInp.oninput = () => {
          layer.name = nameInp.value;
          if (layer.id === activeLayerId) el("activeLayerTitle").textContent = `${layer.name} ativa`;
          autoSave();
        };
        item.querySelector(".eye-btn").onclick = (e) => {
          e.stopPropagation();
          layer.visible = isHidden;
          renderLayersPanel();
          autoSave();
        };
        item.querySelector(".lock-btn").onclick = (e) => {
          e.stopPropagation();
          layer.locked = !isLocked;
          renderLayersPanel();
          autoSave();
        };
        item.querySelector(".del-btn").onclick = (e) => {
          e.stopPropagation();
          if (layers.length <= 1) {
            toast("Mantenha pelo menos 1 layer.", true);
            return;
          }
          if (isLocked) {
            warnLocked(layer.name);
            return;
          }
          if (deleteArmedLayerId !== layer.id) {
            deleteArmedLayerId = layer.id;
            renderLayersPanel();
            toast(`Clique novamente para excluir "${layer.name}".`);
            window.setTimeout(() => {
              if (deleteArmedLayerId === layer.id) {
                deleteArmedLayerId = null;
                renderLayersPanel();
              }
            }, 3e3);
            return;
          }
          deleteArmedLayerId = null;
          pushUndo();
          stage.layers = layers.filter((l) => l.id !== layer.id);
          for (const k of Object.keys(stage.props)) {
            if (parsePropKey(k)?.layerId === layer.id) delete stage.props[k];
          }
          for (const s of stage.spawns) {
            if (s.layerId === layer.id) s.layerId = void 0;
          }
          reindexLayersAsFloors(stage);
          if (selectedTile?.layerId === layer.id) selectedTile = null;
          if (activeLayerId === layer.id) activeLayerId = stage.layers[0].id;
          renderLayersPanel();
          renderElevOffsetsList();
          syncSelectedTilePanel();
          syncSpawnsList();
          updateValidationBar();
          autoSave();
          toast(`Layer "${layer.name}" removida \u2014 andares reindexados.`);
        };
        item.onclick = () => {
          activeLayerId = layer.id;
          renderLayersPanel();
        };
        list.appendChild(item);
      }
      el("activeLayerTitle").textContent = `${active.name} ativa`;
      const entInfo = document.getElementById("entActiveLayerInfo");
      if (entInfo) {
        entInfo.textContent = entPlacementMode === "active-layer" ? `Colocando exclusivamente em "${active.name}" (Z${active.elev}).` : "Colocando no tile exato sob o mouse (qualquer andar vis\xEDvel).";
      }
      syncNumInput(el("activeLayerElevNum"), active.elev, 0);
      syncNumInput(el("activeLayerZNum"), active.offsetZ ?? 0, 3);
      el("valFloors").textContent = `${layers.length} layer${layers.length === 1 ? "" : "s"}`;
    }
    function syncFormsFromStage() {
      defaultBackdropForStage(stage);
      const cfg = stage.paintedBackdrop;
      el("metaName").value = stage.name;
      el("metaSub").value = stage.subtitle;
      el("metaId").value = stage.id;
      el("metaTheme").value = stage.theme;
      el("metaTurnLimit").value = String(stage.turnLimit);
      el("gridSizeInput").value = String(stage.gridSize);
      const bgThumb = el("bgThumb");
      if (stage.skyBackgroundUrl) {
        bgThumb.src = stage.skyBackgroundUrl;
        bgThumb.style.visibility = "visible";
      } else {
        bgThumb.removeAttribute("src");
        bgThumb.style.visibility = "hidden";
      }
      el("bgUrlInp").value = stage.skyBackgroundUrl?.startsWith("data:") ? "(upload local)" : stage.skyBackgroundUrl ?? "";
      const floorThumb = el("floorThumb");
      if (cfg.imageUrl) {
        floorThumb.src = cfg.imageUrl;
        floorThumb.style.visibility = "visible";
      } else {
        floorThumb.removeAttribute("src");
        floorThumb.style.visibility = "hidden";
      }
      el("floorUrlInp").value = cfg.imageUrl?.startsWith("data:") ? "(upload local)" : cfg.imageUrl ?? "";
      el("floorFit").value = cfg.fitMode ?? "cover";
      const scale = cfg.floorScale ?? 1;
      const offX = cfg.floorOffsetX ?? 0;
      const offY = cfg.floorOffsetY ?? 0;
      const op = cfg.floorOpacity ?? 1;
      el("floorScale").value = String(Math.max(0.2, Math.min(2.2, scale)));
      syncNumInput(el("floorScaleNum"), scale * 100, 1);
      el("floorOffX").value = String(Math.max(-0.5, Math.min(0.5, offX)));
      syncNumInput(el("floorOffXNum"), offX, 3);
      el("floorOffY").value = String(Math.max(-0.5, Math.min(0.5, offY)));
      syncNumInput(el("floorOffYNum"), offY, 3);
      el("floorOpacity").value = String(op);
      syncNumInput(el("floorOpacityNum"), op * 100, 0);
      document.querySelectorAll("[data-grid-preset]").forEach((b) => {
        b.classList.toggle("active", Number(b.dataset.gridPreset) === stage.gridSize);
      });
      syncCalControls();
      renderLayersPanel();
      renderElevOffsetsList();
      syncSelectedTilePanel();
      syncSpawnsList();
      updateValidationBar();
      populateStagePicker();
    }
    function syncSelectedTilePanel() {
      const calBox = el("calSelectedTileBox");
      const inspBody = el("tileInspBody");
      const layer = selectedTile ? getLayerById(selectedTile.layerId) : void 0;
      const tile = selectedTile && layer ? layer.tiles[`${selectedTile.x},${selectedTile.y}`] : void 0;
      if (!selectedTile || !layer || !tile) {
        el("calSelTileTitle").textContent = "Nenhum tile selecionado";
        el("calSelTileOff").disabled = true;
        el("calSelTileOffNum").disabled = true;
        el("calSelTileReset").disabled = true;
        calBox.classList.remove("highlight");
        el("tileInspTitle").textContent = 'Clique com "\u2316 Selecionar" no mapa';
        inspBody.classList.add("hidden");
        return;
      }
      const effElev = getLayerTileElev(layer, tile);
      const v = tile.offsetZ ?? 0;
      const label = `(${tile.x}, ${tile.y}) \u2022 Z${effElev}`;
      el("calSelTileTitle").textContent = `${layer.name} \u2014 ${label}`;
      const rng = el("calSelTileOff");
      const num = el("calSelTileOffNum");
      rng.disabled = false;
      num.disabled = false;
      rng.value = String(Math.max(-0.3, Math.min(0.3, v)));
      syncNumInput(num, v, 3);
      el("calSelTileReset").disabled = false;
      calBox.classList.add("highlight");
      el("tileInspTitle").textContent = label;
      el("inspLayerBadge").textContent = `Layer: ${layer.name} (Z${layer.elev})`;
      el("inspActivateLayerBtn").classList.toggle("hidden", layer.id === activeLayerId);
      inspBody.classList.remove("hidden");
      el("inspOffRange").disabled = false;
      el("inspOffNum").disabled = false;
      el("inspOffRange").value = String(Math.max(-0.4, Math.min(0.4, v)));
      syncNumInput(el("inspOffNum"), v, 3);
      el("inspBlocked").checked = Boolean(tile.blocked);
      el("inspBlocked").disabled = false;
    }
    function syncSpawnsList() {
      const box = el("spawnsList");
      box.innerHTML = "";
      for (const s of stage.spawns) {
        const resolved = resolveStageTile(stage, s.x, s.y, s.layerId);
        const effZ = resolved ? resolved.elev : getElev(s.x, s.y);
        const layerTag = resolved?.layerName ? ` \u2022 ${resolved.layerName}` : "";
        const row = document.createElement("div");
        row.className = `spawn-row ${s.team}`;
        row.innerHTML = `
        <img src="./assets/portraits/${s.sprite}.png" alt="${escHtml(s.name)}" />
        <div class="sr-meta">
          <strong>${escHtml(s.name)}${s.isBoss ? " \u{1F451}" : ""}</strong>
          <span>(${s.x}, ${s.y}) \u2022 Z${effZ}${layerTag} \u2022 Salto ${s.jump} \u2022 ${s.facing}</span>
        </div>
        <button type="button" class="sr-del" title="Remover">\u2715</button>
      `;
        row.onclick = () => {
          if (resolved?.layerId) {
            selectedTile = { layerId: resolved.layerId, x: s.x, y: s.y };
          }
          syncSelectedTilePanel();
        };
        row.querySelector(".sr-del").onclick = (e) => {
          e.stopPropagation();
          pushUndo();
          stage.spawns = stage.spawns.filter((u) => u.id !== s.id);
          syncSpawnsList();
          updateValidationBar();
          autoSave();
        };
        box.appendChild(row);
      }
    }
    function updateValidationBar() {
      syncElevMapFromLayers(stage);
      const rep = validateStage(stage);
      el("valTiles").textContent = `${rep.walkableTiles} tiles`;
      el("valFloors").textContent = `${getLayers().length} layer${getLayers().length === 1 ? "" : "s"}`;
      el("valRing").textContent = `${rep.ringoutEdgeTiles} bordas`;
      el("valHeroes").textContent = `${rep.heroCount} her\xF3is`;
      el("valEnemies").textContent = `${rep.enemyCount} inimigos`;
      el("valBarrels").textContent = `${rep.barrelCount} ${rep.barrelCount === 1 ? "barril" : "barris"}`;
      const msgBox = el("valStatus");
      const msgs = [...rep.errors.map((e) => `\u26D4 ${e}`), ...rep.warnings.map((w) => `\u26A0 ${w}`)];
      if (msgs.length === 0) {
        msgBox.className = "val-pill ok";
        msgBox.textContent = "\u2713 Mapa v\xE1lido";
        msgBox.title = "Sem erros ou avisos.";
      } else {
        msgBox.className = rep.errors.length > 0 ? "val-pill err" : "val-pill warn";
        msgBox.textContent = `${rep.errors.length > 0 ? "\u26D4" : "\u26A0"} ${msgs.length} aviso(s)`;
        msgBox.title = msgs.join("\n");
      }
    }
    function getHandlePositions() {
      const cfg = stage.paintedBackdrop;
      const rect = getPaintedRect(cfg, cam, viewW, viewH);
      const span = view.axisSpan;
      const o = paintedProject(0, 0, 0, cfg, rect, false, 0);
      const hx = paintedProject(span, 0, 0, cfg, rect, false, 0);
      const hy = paintedProject(0, span, 0, cfg, rect, false, 0);
      const hz = paintedProject(0, 0, 1, cfg, rect, false, 0);
      return {
        origin: { x: o.sx, y: o.sy },
        x: { x: hx.sx, y: hx.sy },
        y: { x: hy.sx, y: hy.sy },
        z: { x: hz.sx, y: hz.sy }
      };
    }
    function applySingleCell(x, y, targetLayerId) {
      const k = `${x},${y}`;
      const layer = (targetLayerId ? getLayerById(targetLayerId) : void 0) ?? getActiveLayer();
      if (tool === "tile-add") {
        if (layer.locked) {
          warnLocked(layer.name);
          return false;
        }
        if (layer.tiles[k]) return false;
        layer.tiles[k] = { x, y };
        return true;
      }
      if (tool === "tile-erase") {
        if (layer.locked) {
          warnLocked(layer.name);
          return false;
        }
        if (!layer.tiles[k]) return false;
        delete layer.tiles[k];
        deleteLayerProp(stage, x, y, layer.id);
        if (selectedTile?.layerId === layer.id && selectedTile.x === x && selectedTile.y === y) {
          selectedTile = null;
        }
        return true;
      }
      if (tool === "elev-up") {
        if (layer.locked) {
          warnLocked(layer.name);
          return false;
        }
        const existing = layer.tiles[k];
        if (!existing) {
          layer.tiles[k] = { x, y, elev: layer.elev };
          return true;
        }
        const next = Math.min(MAX_FLOOR_LIMIT, getLayerTileElev(layer, existing) + 1);
        if (next === getLayerTileElev(layer, existing)) return false;
        existing.elev = next;
        return true;
      }
      if (tool === "elev-down") {
        if (layer.locked) {
          warnLocked(layer.name);
          return false;
        }
        const existing = layer.tiles[k];
        if (!existing) return false;
        const cur = getLayerTileElev(layer, existing);
        if (cur <= 0) return false;
        existing.elev = cur - 1;
        return true;
      }
      if (tool === "terr-stone" || tool === "terr-grass" || tool === "terr-sand" || tool === "terr-water") {
        if (layer.locked) {
          warnLocked(layer.name);
          return false;
        }
        if (!layer.tiles[k]) layer.tiles[k] = { x, y };
        const t = layer.tiles[k];
        delete t.bridge;
        t.terrain = tool === "terr-water" ? "water" : tool === "terr-stone" ? "stone" : tool === "terr-grass" ? "grass" : "sand";
        return true;
      }
      if (tool === "bridge-wood" || tool === "bridge-stone") {
        if (layer.locked) {
          warnLocked(layer.name);
          return false;
        }
        if (!layer.tiles[k]) layer.tiles[k] = { x, y };
        layer.tiles[k].bridge = { axis: "y", style: tool === "bridge-wood" ? "wood" : "stone" };
        return true;
      }
      if (tool === "stair") {
        if (layer.locked) {
          warnLocked(layer.name);
          return false;
        }
        if (!layer.tiles[k]) layer.tiles[k] = { x, y };
        layer.tiles[k].stair = stairDir;
        return true;
      }
      if (tool === "blocked") {
        if (layer.locked) {
          warnLocked(layer.name);
          return false;
        }
        if (!layer.tiles[k]) layer.tiles[k] = { x, y };
        layer.tiles[k].blocked = true;
        return true;
      }
      if (tool === "clear-meta") {
        if (layer.locked) {
          warnLocked(layer.name);
          return false;
        }
        const t = layer.tiles[k];
        if (!t) return false;
        t.blocked = false;
        delete t.terrain;
        delete t.bridge;
        delete t.stair;
        return true;
      }
      if (tool.startsWith("prop-")) {
        if (layer.locked) {
          warnLocked(layer.name);
          return false;
        }
        if (tool === "prop-erase") {
          return deleteLayerProp(stage, x, y, layer.id);
        }
        if (!layer.tiles[k]) layer.tiles[k] = { x, y };
        setLayerProp(stage, x, y, layer.id, tool.replace("prop-", ""));
        return true;
      }
      if (tool === "spawn-erase") {
        const before = stage.spawns.length;
        stage.spawns = stage.spawns.filter((s) => !spawnOccupiesLayerTile(s, x, y, layer.id));
        syncSpawnsList();
        return stage.spawns.length !== before;
      }
      if (tool.startsWith("spawn-")) {
        if (layer.locked) {
          warnLocked(layer.name);
          return false;
        }
        if (!layer.tiles[k]) layer.tiles[k] = { x, y };
        placeSpawn(tool, x, y, layer.id);
        syncSpawnsList();
        return true;
      }
      return false;
    }
    function applyFloodFill(sx, sy) {
      const layer = getActiveLayer();
      if (layer.locked) {
        warnLocked(layer.name);
        return;
      }
      if (layer.tiles[`${sx},${sy}`]) return;
      const size = stage.gridSize;
      const q = [{ x: sx, y: sy }];
      const seen = /* @__PURE__ */ new Set([`${sx},${sy}`]);
      let changed = 0;
      while (q.length > 0) {
        const cur = q.shift();
        const k = `${cur.x},${cur.y}`;
        if (!layer.tiles[k]) {
          layer.tiles[k] = { x: cur.x, y: cur.y };
          changed++;
        }
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const nx = cur.x + dx;
          const ny = cur.y + dy;
          if (nx < 0 || ny < 0 || nx >= size || ny >= size) continue;
          const nk = `${nx},${ny}`;
          if (seen.has(nk) || layer.tiles[nk]) continue;
          seen.add(nk);
          q.push({ x: nx, y: ny });
        }
      }
      if (changed > 0) toast(`${changed} tile(s) preenchidos em "${layer.name}".`);
    }
    function applyToolAt(cx, cy, px, py) {
      if (tool === "tile-select") {
        const top = px !== void 0 && py !== void 0 ? pickRenderedTile(px, py) : null;
        if (top) selectedTile = top;
        else {
          const active = getActiveLayer();
          selectedTile = active.tiles[`${cx},${cy}`] ? { layerId: active.id, x: cx, y: cy } : null;
        }
        syncSelectedTilePanel();
        return;
      }
      if (tool === "tile-fill") {
        applyFloodFill(cx, cy);
        renderLayersPanel();
        updateValidationBar();
        autoSave();
        return;
      }
      const isEntTool = tool.startsWith("prop-") || tool.startsWith("spawn-");
      let targetLayerId;
      if (isEntTool) {
        if (entPlacementMode === "active-layer") {
          targetLayerId = getActiveLayer().id;
        } else if (px !== void 0 && py !== void 0) {
          const picked = pickEditorRef(px, py);
          targetLayerId = picked.ref?.layerId ?? getActiveLayer().id;
          if (picked.ref) {
            cx = picked.ref.x;
            cy = picked.ref.y;
          }
        }
      }
      const usesBrush = tool === "tile-add" || tool === "tile-erase" || tool === "elev-up" || tool === "elev-down" || tool.startsWith("terr-") || tool.startsWith("bridge-") || tool === "blocked" || tool === "clear-meta";
      const cells = usesBrush ? getBrushCells(cx, cy) : [{ x: cx, y: cy }];
      let changed = false;
      for (const c of cells) {
        if (applySingleCell(c.x, c.y, targetLayerId)) changed = true;
      }
      if (changed) {
        syncElevMapFromLayers(stage);
        renderLayersPanel();
        syncSelectedTilePanel();
        updateValidationBar();
        const targetLayer = targetLayerId ? getLayerById(targetLayerId) : getActiveLayer();
        const lt = targetLayer?.tiles[`${cx},${cy}`];
        const hv = lt && targetLayer ? getLayerTileElev(targetLayer, lt) : getElev(cx, cy);
        el("cursorCoord").textContent = `(${cx}, ${cy}) \u2022 ${hv < 0 ? "Vazio" : `Z${hv}`}`;
        autoSave();
      }
    }
    function spawnOccupiesLayerTile(s, x, y, layerId) {
      if (s.x !== x || s.y !== y) return false;
      if (!layerId) return true;
      const resolved = resolveStageTile(stage, s.x, s.y, s.layerId)?.layerId ?? s.layerId;
      return resolved === layerId;
    }
    function placeSpawn(toolId, x, y, layerId) {
      const heroDefs = {
        "spawn-h1": {
          id: "h1",
          name: "Cavaleiro Sagrado",
          lvl: 1,
          team: "hero",
          role: "Guardi\xE3o \u2022 Luz",
          emblem: "\u{1F6E1}",
          emblemBg: "#0369a1",
          sprite: "knight",
          x,
          y,
          facing: spawnFacing,
          maxHp: 145,
          maxPa: 3,
          maxPm: 4,
          spd: 13,
          jump: Math.max(1, spawnJump),
          flying: false,
          layerId,
          skills: ["estocada", "impacto", "investida_solar", "bastiao"],
          passiveId: "baluarte_juno",
          ultimateId: "egide_aurora"
        },
        "spawn-h2": {
          id: "h2",
          name: "Arqueiro Real",
          lvl: 1,
          team: "hero",
          role: "Atirador \u2022 Vento",
          emblem: "\u{1F3F9}",
          emblemBg: "#15803d",
          sprite: "archer",
          x,
          y,
          facing: spawnFacing,
          maxHp: 105,
          maxPa: 3,
          maxPm: 4,
          spd: 16,
          jump: Math.max(1, spawnJump),
          flying: false,
          layerId,
          skills: ["flecha_alta", "tiro_repulsor", "chuva_flechas", "salto_acrobatico"],
          passiveId: "olho_altitude",
          ultimateId: "tempestade_plumas"
        },
        "spawn-h3": {
          id: "h3",
          name: "Sacerdotisa",
          lvl: 1,
          team: "hero",
          role: "Celeste \u2022 Luz",
          emblem: "\u271A",
          emblemBg: "#a16207",
          sprite: "priestess",
          x,
          y,
          facing: spawnFacing,
          maxHp: 100,
          maxPa: 3,
          maxPm: 4,
          spd: 14,
          jump: Math.max(1, spawnJump),
          flying: false,
          layerId,
          skills: ["onda_solar", "luz_curativa", "julgamento_juno", "bencao_celeste"],
          passiveId: "aura_celestial",
          ultimateId: "halito_sol"
        }
      };
      if (heroDefs[toolId]) {
        stage.spawns = stage.spawns.filter(
          (s) => s.id !== heroDefs[toolId].id && !spawnOccupiesLayerTile(s, x, y, layerId)
        );
        stage.spawns.push(heroDefs[toolId]);
        return;
      }
      const enemyMap = {
        "spawn-harpy-wind": { name: "Harpia Vento", sprite: "harpy-wind", role: "Voador \u2022 Vento", hp: 82, bg: "#7e22ce", spd: 12, skills: ["garras", "rajada_vento"] },
        "spawn-harpy-claw": { name: "Harpia Garra", sprite: "harpy-claw", role: "Voador \u2022 Fera", hp: 88, bg: "#9a3412", spd: 15, skills: ["garras", "rajada_vento"] },
        "spawn-harpy-storm": { name: "Harpia Tempestade", sprite: "harpy-storm", role: "Elite \u2022 Raio", hp: 112, bg: "#1d4ed8", spd: 16, skills: ["raio_borrasca", "garras"] },
        "spawn-harpy-queen": { name: "Harpia Rainha", sprite: "harpy-queen", role: "Mini-Boss \u2022 Voador", hp: 138, bg: "#991b1b", spd: 10, skills: ["rajada_real", "garras"], boss: true }
      };
      const e = enemyMap[toolId];
      if (!e) return;
      stage.spawns = stage.spawns.filter((s) => !spawnOccupiesLayerTile(s, x, y, layerId));
      let n = 1;
      while (stage.spawns.some((s) => s.id === `e${n}`)) n++;
      stage.spawns.push({
        id: `e${n}`,
        name: e.name,
        lvl: spawnLvl,
        team: "enemy",
        role: e.role,
        emblem: spawnBoss || e.boss ? "\u{1F451}" : "\u{1FAB6}",
        emblemBg: e.bg,
        sprite: e.sprite,
        x,
        y,
        facing: spawnFacing,
        maxHp: e.hp,
        maxPa: 2,
        maxPm: 3,
        spd: e.spd,
        jump: Math.max(1, spawnJump),
        flying: true,
        isBoss: spawnBoss || e.boss,
        layerId,
        skills: [...e.skills]
      });
    }
    function resizeGrid(nextSize) {
      const size = Math.max(4, Math.min(24, Math.floor(nextSize)));
      if (size === stage.gridSize) return;
      pushUndo();
      const inBounds = (c) => c.x >= 0 && c.y >= 0 && c.x < size && c.y < size;
      stage.gridSize = size;
      for (const l of getLayers()) {
        const nextTiles = {};
        for (const [k, t] of Object.entries(l.tiles)) {
          if (inBounds(t)) nextTiles[k] = t;
        }
        l.tiles = nextTiles;
      }
      stage.waterTiles = stage.waterTiles.filter(inBounds);
      stage.stoneTiles = (stage.stoneTiles ?? []).filter(inBounds);
      stage.grassTiles = (stage.grassTiles ?? []).filter(inBounds);
      stage.sandTiles = (stage.sandTiles ?? []).filter(inBounds);
      stage.stairs = stage.stairs.filter(inBounds);
      stage.bridges = stage.bridges.filter(inBounds);
      stage.walls = stage.walls.filter(inBounds);
      stage.vines = stage.vines.filter(inBounds);
      stage.waterfallEdges = stage.waterfallEdges.filter(inBounds);
      stage.blockedTiles = (stage.blockedTiles ?? []).filter(inBounds);
      stage.spawns = stage.spawns.filter((s) => inBounds(s));
      const nextProps = {};
      for (const [k, v] of Object.entries(stage.props)) {
        const parsed = parsePropKey(k);
        if (parsed && parsed.x >= 0 && parsed.y >= 0 && parsed.x < size && parsed.y < size) {
          nextProps[k] = v;
        }
      }
      stage.props = nextProps;
      syncElevMapFromLayers(stage);
      syncFormsFromStage();
      autoSave();
      toast(`Malha redimensionada para ${size}\xD7${size}.`);
    }
    async function saveCurrentStage() {
      syncElevMapFromLayers(stage);
      stage.name = stage.name.trim() || "Fase Customizada";
      stage.id = stage.id.toLowerCase().trim().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "") || `fase-${Date.now().toString(36)}`;
      const res = await saveStageToProject(stage);
      if (!res.ok) {
        toast(res.error ?? "Erro ao salvar fase.", true);
        return;
      }
      if (res.savedTo === "disk") {
        diskAvailable = true;
        updateDiskBadge();
        const idx = projectStages.findIndex((s) => s.id === stage.id);
        if (idx >= 0) projectStages[idx] = cloneStage(stage);
        else projectStages.push(cloneStage(stage));
        currentStageRef = `project:${stage.id}`;
        saveSelectedStageRef(currentStageRef);
        populateStagePicker();
        toast(`\u{1F4BE} Salvo em assets/stages/${res.fileName}!`);
      } else {
        currentStageRef = `custom:${stage.id}`;
        saveSelectedStageRef(currentStageRef);
        populateStagePicker();
        toast('\u{1F4BE} Salvo no navegador (rode "npm run dev" para gravar em assets/stages/).');
      }
      autoSave();
    }
    function render() {
      const cfg = stage.paintedBackdrop;
      ctx.clearRect(0, 0, viewW, viewH);
      const sz = 20;
      for (let y = 0; y < viewH; y += sz) {
        for (let x = 0; x < viewW; x += sz) {
          ctx.fillStyle = (x / sz + y / sz) % 2 === 0 ? "#182132" : "#202b40";
          ctx.fillRect(x, y, sz, sz);
        }
      }
      if (view.showBg && stage.skyBackgroundUrl) {
        const bgImg = bank.stageBgs[stage.skyBackgroundUrl] ?? bank.bg;
        if (bgImg && bgImg.complete && bgImg.naturalWidth > 0) {
          const sc = Math.max(viewW / bgImg.naturalWidth, viewH / bgImg.naturalHeight) * 1.06;
          const dw = bgImg.naturalWidth * sc;
          const dh = bgImg.naturalHeight * sc;
          ctx.drawImage(bgImg, (viewW - dw) / 2 + cam.panX * 0.08, (viewH - dh) / 2 + cam.panY * 0.06, dw, dh);
        }
      }
      const rect = getPaintedRect(cfg, cam, viewW, viewH);
      const floorImg = cfg.imageUrl ? bank.stageBgs[cfg.imageUrl] : null;
      if (floorImg && floorImg.complete && floorImg.naturalWidth > 0) {
        ctx.save();
        ctx.globalAlpha = cfg.floorOpacity ?? 1;
        ctx.drawImage(floorImg, rect.x, rect.y, rect.w, rect.h);
        ctx.restore();
      }
      const size = stage.gridSize;
      const layers = getLayers();
      const active = getActiveLayer();
      const brushPreviewSet = /* @__PURE__ */ new Set();
      if (hoverTile && tool !== "pan" && tool !== "tile-select" && tool !== "tile-fill" && !tool.startsWith("prop-") && !tool.startsWith("spawn-")) {
        for (const c of getBrushCells(hoverTile.x, hoverTile.y)) brushPreviewSet.add(`${c.x},${c.y}`);
      }
      if (activeTab === "tiles" && view.ghostGrid) {
        const planeOff = active.offsetZ ?? 0;
        ctx.save();
        for (let y = 0; y < size; y++) {
          for (let x = 0; x < size; x++) {
            const k = `${x},${y}`;
            if (active.tiles[k]) continue;
            const q = paintedTileCorners(x, y, active.elev, cfg, rect, planeOff);
            ctx.beginPath();
            ctx.moveTo(q[0].x, q[0].y);
            ctx.lineTo(q[1].x, q[1].y);
            ctx.lineTo(q[2].x, q[2].y);
            ctx.lineTo(q[3].x, q[3].y);
            ctx.closePath();
            if (brushPreviewSet.has(k)) {
              ctx.fillStyle = rgbCss(getLayerColor(active), 0.28);
              ctx.fill();
              ctx.strokeStyle = active.locked ? "#fca5a5" : "#fef08a";
              ctx.lineWidth = 1.6;
              ctx.stroke();
            } else {
              ctx.strokeStyle = "rgba(220, 232, 248, 0.20)";
              ctx.lineWidth = 0.85;
              ctx.stroke();
            }
          }
        }
        ctx.restore();
      }
      const buckets = /* @__PURE__ */ new Map();
      layers.forEach((layer, layerIdx) => {
        if (!isLayerVisible(layer)) return;
        for (const tile of Object.values(layer.tiles)) {
          const s = tile.x + tile.y;
          if (!buckets.has(s)) buckets.set(s, []);
          buckets.get(s).push({ layer, tile, layerIdx, score: getVisualScore(layer, tile, layerIdx) });
        }
      });
      for (let sum = 0; sum <= (size - 1) * 2; sum++) {
        const slice = buckets.get(sum);
        if (slice) {
          slice.sort((a, b) => a.score - b.score);
          for (const item of slice) {
            const { layer, tile } = item;
            const { x, y } = tile;
            const k = `${x},${y}`;
            const elev = getLayerTileElev(layer, tile);
            const offZ = getLayerTileOffsetZ(layer, tile);
            const q = paintedTileCorners(x, y, elev, cfg, rect, offZ);
            const c = paintedProject(x, y, elev, cfg, rect, false, offZ);
            const rgb = getLayerColor(layer);
            const isLocked = Boolean(layer.locked);
            const isDimmed = activeTab === "tiles" && view.dimInactive && layer.id !== active.id && !view.soloFloor;
            const opMult = isDimmed ? 0.36 : 1;
            const isBlocked = tile.blocked === true;
            const isSelected = selectedTile?.layerId === layer.id && selectedTile.x === x && selectedTile.y === y;
            const tileTerr = tile.terrain;
            const isWater = tileTerr === "water";
            const isBridge = Boolean(tile.bridge);
            const isStair = Boolean(tile.stair);
            if (view.skirts3D && (elev > 0 || Math.abs(offZ) > 0.01)) {
              const sh = Math.min(26, 12 * cam.zoom);
              const drawSk = (a, b, col) => {
                ctx.beginPath();
                ctx.moveTo(a.x, a.y);
                ctx.lineTo(b.x, b.y);
                ctx.lineTo(b.x, b.y + sh);
                ctx.lineTo(a.x, a.y + sh);
                ctx.closePath();
                ctx.fillStyle = col;
                ctx.fill();
              };
              drawSk(q[3], q[2], `rgba(${Math.round(rgb[0] * 0.58)}, ${Math.round(rgb[1] * 0.58)}, ${Math.round(rgb[2] * 0.58)}, ${0.42 * view.gridOpacity * opMult})`);
              drawSk(q[2], q[1], `rgba(${Math.round(rgb[0] * 0.34)}, ${Math.round(rgb[1] * 0.34)}, ${Math.round(rgb[2] * 0.34)}, ${0.5 * view.gridOpacity * opMult})`);
            }
            traceRoundedQuad(ctx, q, 0.14);
            if (view.elevColors) {
              let fillA = 0.32 * view.gridOpacity * opMult;
              let r = rgb[0], g = rgb[1], b = rgb[2];
              if (activeTab === "terrain") {
                if (tileTerr === "stone") {
                  r = 203;
                  g = 213;
                  b = 225;
                  fillA = 0.42 * view.gridOpacity;
                }
                if (tileTerr === "grass") {
                  r = 132;
                  g = 204;
                  b = 22;
                  fillA = 0.42 * view.gridOpacity;
                }
                if (tileTerr === "sand") {
                  r = 234;
                  g = 197;
                  b = 132;
                  fillA = 0.42 * view.gridOpacity;
                }
              }
              if (isWater && !isBridge) {
                r = 56;
                g = 189;
                b = 248;
                fillA = 0.44 * view.gridOpacity * opMult;
              }
              if (isBridge) {
                r = 217;
                g = 152;
                b = 78;
                fillA = 0.44 * view.gridOpacity * opMult;
              }
              if (isBlocked) {
                r = 239;
                g = 68;
                b = 68;
                fillA = 0.48 * view.gridOpacity * opMult;
              }
              ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${fillA})`;
              ctx.fill();
            }
            if (view.wireframe) {
              ctx.save();
              if (isLocked && activeTab === "tiles") ctx.setLineDash([4, 3]);
              ctx.strokeStyle = isSelected ? "#fef08a" : isBlocked ? `rgba(254, 150, 150, ${0.9 * view.gridOpacity * opMult})` : isLocked && activeTab === "tiles" ? `rgba(248, 250, 252, ${0.58 * view.gridOpacity})` : `rgba(255, 250, 224, ${0.8 * view.gridOpacity * opMult})`;
              ctx.lineWidth = isSelected ? 2.9 : 1.15;
              ctx.stroke();
              ctx.restore();
            }
            const isExactHoverRef = hoverRef?.layerId === layer.id && hoverRef.x === x && hoverRef.y === y;
            if (brushPreviewSet.has(k) && layer.id === active.id) {
              ctx.fillStyle = isLocked ? "rgba(239, 68, 68, 0.34)" : "rgba(255, 250, 200, 0.30)";
              ctx.fill();
              ctx.strokeStyle = isLocked ? "#fca5a5" : "#ffffff";
              ctx.lineWidth = 2;
              ctx.stroke();
            } else if (isExactHoverRef || hoverTile?.x === x && hoverTile?.y === y && activeTab === "tiles" && layer.id === active.id) {
              const isEnt = activeTab === "entities";
              ctx.fillStyle = isEnt ? "rgba(52, 211, 153, 0.34)" : "rgba(255, 255, 220, 0.24)";
              ctx.fill();
              ctx.strokeStyle = isEnt ? "#6ee7b7" : "#fef08a";
              ctx.lineWidth = 2.6;
              ctx.stroke();
            }
            if (view.gridOpacity > 0.3 && c.tw > 38) {
              ctx.font = "700 9.5px Inter, sans-serif";
              ctx.textAlign = "center";
              const tag = isLocked && activeTab === "tiles" ? `\u{1F512}${elev}` : isBlocked ? "BLK" : isStair ? `\u2195${elev}` : Math.abs(tile.offsetZ ?? 0) > 5e-4 || tile.elev !== void 0 ? `${elev}*` : `${elev}`;
              ctx.fillStyle = `rgba(10, 14, 24, ${0.76 * opMult})`;
              ctx.fillText(tag, c.sx + 0.7, c.sy + 3.7);
              ctx.fillStyle = isBlocked ? "#fecaca" : `rgba(255, 253, 244, ${opMult})`;
              ctx.fillText(tag, c.sx, c.sy + 3);
            }
          }
        }
        if (view.showEntities) {
          if (slice) {
            for (const item of slice) {
              const { layer, tile } = item;
              const propMatch = getLayerProp(stage.props, stage, tile.x, tile.y, layer.id);
              if (!propMatch || !bank.props[propMatch.prop]) continue;
              const elev = getLayerTileElev(layer, tile);
              const offZ = getLayerTileOffsetZ(layer, tile);
              const pImg = bank.props[propMatch.prop];
              const c = paintedProject(tile.x, tile.y, elev, cfg, rect, false, offZ);
              const s = c.tw * (propMatch.prop === "pillar" ? 1 : propMatch.prop === "pillar-broken" ? 0.9 : 0.72);
              const isDimmed = activeTab === "tiles" && view.dimInactive && layer.id !== active.id && !view.soloFloor;
              ctx.save();
              if (isDimmed) ctx.globalAlpha = 0.42;
              ctx.drawImage(pImg, c.sx - s / 2, c.sy - s * 0.88 + c.th * 0.14, s, s);
              ctx.restore();
            }
          }
          const sliceSpawns = [];
          for (const u of stage.spawns) {
            if (u.x + u.y !== sum) continue;
            const resolved = resolveStageTile(stage, u.x, u.y, u.layerId);
            const uLayer = resolved?.layerId ? getLayerById(resolved.layerId) : void 0;
            if (uLayer && !isLayerVisible(uLayer)) continue;
            const c = resolved ? paintedProject(u.x, u.y, resolved.elev, cfg, rect, false, resolved.offsetZ) : paintedProject(u.x, u.y, Math.max(0, getElev(u.x, u.y)), cfg, rect, true);
            sliceSpawns.push({ u, c, layer: uLayer });
          }
          sliceSpawns.sort((a, b) => a.c.sy - b.c.sy);
          for (const { u, c, layer: uLayer } of sliceSpawns) {
            const spr = bank.sprites[u.sprite];
            if (!spr) continue;
            const s = c.tw * (u.isBoss ? 1.15 : u.flying ? 1.06 : 0.95);
            const isDimmed = uLayer && activeTab === "tiles" && view.dimInactive && uLayer.id !== active.id && !view.soloFloor;
            ctx.save();
            if (isDimmed) ctx.globalAlpha = 0.42;
            ctx.fillStyle = "rgba(16, 22, 36, 0.32)";
            ctx.beginPath();
            ctx.ellipse(c.sx, c.sy + 2, c.tw * 0.25, c.th * 0.2, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.drawImage(spr, c.sx - s / 2, c.sy - s * 0.88 + c.th * 0.12 - (u.flying ? 8 * cam.zoom : 0), s, s);
            ctx.restore();
          }
        }
      }
      if (activeTab === "entities" && hoverRef && (tool.startsWith("prop-") || tool.startsWith("spawn-")) && tool !== "prop-erase" && tool !== "spawn-erase") {
        const hLayer = getLayerById(hoverRef.layerId);
        const hTile = hLayer?.tiles[`${hoverRef.x},${hoverRef.y}`];
        if (hLayer && hTile) {
          const he = getLayerTileElev(hLayer, hTile);
          const ho = getLayerTileOffsetZ(hLayer, hTile);
          const c = paintedProject(hTile.x, hTile.y, he, cfg, rect, false, ho);
          ctx.save();
          ctx.globalAlpha = 0.62;
          if (tool.startsWith("prop-")) {
            const pName = tool.replace("prop-", "");
            const pImg = bank.props[pName];
            if (pImg) {
              const s = c.tw * (pName === "pillar" ? 1 : pName === "pillar-broken" ? 0.9 : 0.72);
              ctx.drawImage(pImg, c.sx - s / 2, c.sy - s * 0.88 + c.th * 0.14, s, s);
            }
          } else {
            const spriteKey = {
              "spawn-h1": "knight",
              "spawn-h2": "archer",
              "spawn-h3": "priestess",
              "spawn-harpy-wind": "harpy-wind",
              "spawn-harpy-claw": "harpy-claw",
              "spawn-harpy-storm": "harpy-storm",
              "spawn-harpy-queen": "harpy-queen"
            };
            const spr = bank.sprites[spriteKey[tool]];
            if (spr) {
              const s = c.tw * 1;
              ctx.drawImage(spr, c.sx - s / 2, c.sy - s * 0.88 + c.th * 0.12, s, s);
            }
          }
          ctx.restore();
        }
      }
      if (view.showHandles) {
        const handles = getHandlePositions();
        const lines = [
          [handles.origin, handles.x, "#f87171"],
          [handles.origin, handles.y, "#60a5fa"],
          [handles.origin, handles.z, "#4ade80"]
        ];
        ctx.save();
        for (const [a, b, col] of lines) {
          ctx.strokeStyle = col;
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
        const defs = [
          ["origin", "#facc15", "O"],
          ["x", "#ef4444", "X"],
          ["y", "#3b82f6", "Y"],
          ["z", "#22c55e", "Z"]
        ];
        for (const [id, col, lbl] of defs) {
          const pt = handles[id];
          ctx.fillStyle = col;
          ctx.strokeStyle = "#0f172a";
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 11.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.font = "800 11px Inter, sans-serif";
          ctx.textAlign = "center";
          ctx.fillStyle = "#0f172a";
          ctx.fillText(lbl, pt.x, pt.y + 4);
        }
        ctx.restore();
      }
      requestAnimationFrame(render);
    }
    function setActiveTool(t) {
      tool = t;
      document.querySelectorAll(".tool-btn").forEach((x) => {
        x.classList.toggle("active", x.dataset.tool === t);
      });
      const defaultJump = {
        "spawn-h1": 1,
        "spawn-h2": 2,
        "spawn-h3": 1,
        "spawn-harpy-wind": 2,
        "spawn-harpy-claw": 2,
        "spawn-harpy-storm": 2,
        "spawn-harpy-queen": 2
      };
      if (defaultJump[t] !== void 0) {
        spawnJump = defaultJump[t];
        const ji = document.getElementById("spawnJump");
        if (ji) ji.value = String(spawnJump);
      }
    }
    function setBrushSize(sz) {
      brushSize = sz;
      document.querySelectorAll("[data-brush-size]").forEach((b) => {
        b.classList.toggle("active", Number(b.dataset.brushSize) === sz);
      });
      const txt = `${sz}\xD7${sz}${sz >= 3 && brushShape === "diamond" ? " \u25C6" : ""}`;
      el("brushBadge").textContent = txt;
      el("terrainBrushBadge").textContent = txt;
    }
    function setTab(t) {
      activeTab = t;
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.toggle("active", b.dataset.tab === t));
      document.querySelectorAll(".tab-panel").forEach((p) => p.classList.toggle("hidden", p.id !== `panel-${t}`));
      view.showHandles = t === "calibrate";
      el("togHandles").checked = view.showHandles;
      el("canvasModeBadge").textContent = TAB_LABELS[t];
      const defaultTool = DEFAULT_TOOL_BY_TAB[t];
      if (defaultTool) setActiveTool(defaultTool);
      if (t === "calibrate") {
        syncCalControls();
        renderElevOffsetsList();
      }
      if (t === "tiles") renderLayersPanel();
    }
    document.querySelectorAll(".tab-btn").forEach((b) => {
      b.onclick = () => setTab(b.dataset.tab);
    });
    document.querySelectorAll(".tool-btn").forEach((b) => {
      b.onclick = () => setActiveTool(b.dataset.tool);
    });
    document.querySelectorAll("[data-brush-size]").forEach((b) => {
      b.onclick = () => setBrushSize(Number(b.dataset.brushSize));
    });
    document.querySelectorAll("[data-brush-shape]").forEach((b) => {
      b.onclick = () => {
        brushShape = b.dataset.brushShape;
        document.querySelectorAll("[data-brush-shape]").forEach((x) => x.classList.toggle("active", x === b));
        setBrushSize(brushSize);
      };
    });
    el("stagePicker").onchange = async (e) => {
      const val = e.target.value;
      pushUndo();
      if (val === "draft") stage = cloneStage(loadDraftStage() ?? STAGES[0]);
      else if (val.startsWith("project:")) {
        const id = val.slice("project:".length);
        const found = projectStages.find((s) => s.id === id);
        if (found) stage = cloneStage(found);
      } else if (val.startsWith("builtin:")) {
        stage = cloneStage(STAGES[Number(val.slice("builtin:".length))]);
      } else if (val.startsWith("custom:")) {
        const id = val.slice("custom:".length);
        const found = loadCustomStages().find((s) => s.id === id);
        if (found) stage = cloneStage(found);
      }
      currentStageRef = val;
      saveSelectedStageRef(val);
      selectedTile = null;
      defaultBackdropForStage(stage);
      activeLayerId = stage.layers[stage.layers.length - 1]?.id ?? stage.layers[0].id;
      await refreshStageImages();
      syncFormsFromStage();
      autoSave();
      toast(`Carregado: ${stage.name}`);
    };
    el("newStageBtn").onclick = async () => {
      pushUndo();
      stage = createBlankStage(10);
      defaultBackdropForStage(stage);
      currentStageRef = "draft";
      saveSelectedStageRef("draft");
      selectedTile = null;
      activeLayerId = stage.layers[0].id;
      await refreshStageImages();
      syncFormsFromStage();
      autoSave();
      toast("Nova fase em branco criada!");
    };
    el("saveStageBtn").onclick = () => {
      void saveCurrentStage();
    };
    el("delStageBtn").onclick = async () => {
      if (!currentStageRef.startsWith("project:") && !currentStageRef.startsWith("custom:")) return;
      const id = currentStageRef.slice(currentStageRef.indexOf(":") + 1);
      if (!deleteStageArmed) {
        deleteStageArmed = true;
        toast(`Clique novamente na lixeira para excluir "${stage.name}".`);
        window.setTimeout(() => {
          deleteStageArmed = false;
        }, 3e3);
        return;
      }
      deleteStageArmed = false;
      await deleteStageFromProject(id);
      projectStages = projectStages.filter((s) => s.id !== id);
      const remaining = loadCustomStages().filter((s) => s.id !== id);
      localStorage.setItem(CUSTOM_STAGES_KEY, JSON.stringify(remaining));
      stage = cloneStage(STAGES[0]);
      defaultBackdropForStage(stage);
      currentStageRef = "builtin:0";
      saveSelectedStageRef(currentStageRef);
      activeLayerId = stage.layers[0].id;
      await refreshStageImages();
      syncFormsFromStage();
      toast("Fase salva removida.");
    };
    const doUndo = () => {
      const prev = undoStack.pop();
      if (!prev) return;
      redoStack.push(JSON.stringify(stage));
      stage = JSON.parse(prev);
      defaultBackdropForStage(stage);
      syncFormsFromStage();
      autoSave();
    };
    const doRedo = () => {
      const next = redoStack.pop();
      if (!next) return;
      undoStack.push(JSON.stringify(stage));
      stage = JSON.parse(next);
      defaultBackdropForStage(stage);
      syncFormsFromStage();
      autoSave();
    };
    el("undoBtn").onclick = doUndo;
    el("redoBtn").onclick = doRedo;
    el("exportJsonBtn").onclick = () => {
      syncElevMapFromLayers(stage);
      downloadStageJson(cleanStageForOutput(stage));
      toast(`JSON exportado: ${stage.id}.json`);
    };
    el("copyTsBtn").onclick = async () => {
      syncElevMapFromLayers(stage);
      try {
        await navigator.clipboard.writeText(serializeStageToTS(cleanStageForOutput(stage)));
        toast("TypeScript copiado!");
      } catch {
        toast("N\xE3o foi poss\xEDvel copiar \u2014 use Exportar.", true);
      }
    };
    el("importJsonBtn").onclick = () => {
      const inp = el("importJsonInput");
      inp.value = "";
      inp.click();
    };
    el("importJsonInput").onchange = async (e) => {
      const inp = e.target;
      const file = inp.files?.[0];
      inp.value = "";
      if (!file) return;
      const res = parseStageJson(await file.text());
      if (!res.stage) {
        toast(res.error ?? "JSON inv\xE1lido.", true);
        return;
      }
      pushUndo();
      stage = res.stage;
      defaultBackdropForStage(stage);
      activeLayerId = stage.layers[0].id;
      currentStageRef = "draft";
      saveSelectedStageRef("draft");
      await refreshStageImages();
      syncFormsFromStage();
      autoSave();
      toast(`Fase importada: ${stage.name}`);
    };
    const launchDraftTest = (withFury) => {
      syncElevMapFromLayers(stage);
      const cleaned = cleanStageForOutput(stage);
      const res = saveDraftStage(cleaned);
      upsertCustomStage(cleaned);
      if (!res.ok) {
        toast(res.error ?? "Erro ao salvar rascunho.", true);
        return;
      }
      window.location.href = withFury ? "./index.html?stage=draft&fury=100" : "./index.html?stage=draft";
    };
    el("saveAndTestBtn").onclick = () => launchDraftTest(false);
    el("saveAndTestFuryBtn").onclick = () => launchDraftTest(true);
    el("bgUploadBtn").onclick = () => el("bgFileInput").click();
    el("bgFileInput").onchange = async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const { dataUrl } = await readFileAsResizedDataUrl(file, 1600, false);
      pushUndo();
      stage.skyBackgroundUrl = dataUrl;
      await refreshStageImages();
      syncFormsFromStage();
      autoSave();
      toast("Fundo em tela inteira carregado!");
    };
    el("bgPresetBtn").onclick = async () => {
      pushUndo();
      const presets = [
        "./assets/bg/sky-clouds-juno.jpg",
        "./assets/bg/sky-breezy-juno.jpg",
        "./assets/bg/sky-sunset-juno.jpg"
      ];
      const curIdx = presets.indexOf(stage.skyBackgroundUrl ?? "");
      const nextUrl = presets[(curIdx + 1) % presets.length];
      stage.skyBackgroundUrl = nextUrl;
      await refreshStageImages();
      syncFormsFromStage();
      autoSave();
      toast(["C\xE9u: Manh\xE3 Solar", "C\xE9u: Ventos Nublados", "C\xE9u: P\xF4r do Sol"][(curIdx + 1) % presets.length]);
    };
    el("bgUrlInp").onchange = async (e) => {
      const v = e.target.value.trim();
      if (v === "(upload local)") return;
      pushUndo();
      stage.skyBackgroundUrl = v;
      await refreshStageImages();
      const bt = el("bgThumb");
      if (v) {
        bt.src = v;
        bt.style.visibility = "visible";
      } else {
        bt.removeAttribute("src");
        bt.style.visibility = "hidden";
      }
      autoSave();
    };
    el("floorUploadBtn").onclick = () => el("floorFileInput").click();
    el("floorFileInput").onchange = async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const { dataUrl, aspect } = await readFileAsResizedDataUrl(file, 1500, true);
      pushUndo();
      stage.paintedBackdrop.imageUrl = dataUrl;
      stage.paintedBackdrop.imageAspect = aspect;
      stage.paintedBackdrop.fitMode = "contain";
      await refreshStageImages();
      syncFormsFromStage();
      autoSave();
      toast("PNG / Imagem do ch\xE3o carregada!");
    };
    el("floorPresetBtn").onclick = async () => {
      pushUndo();
      const floors = [
        { url: "./assets/bg/stage1-penhasco-clean.jpg", label: "Fase 1: Penhasco das Harpias" },
        { url: "./assets/bg/stage2-ponte-clean.jpg", label: "Fase 2: Ponte dos Ventos" },
        { url: "./assets/bg/stage3-altar-clean.jpg", label: "Fase 3: Altar do C\xE9u Partido" }
      ];
      const cur = floors.findIndex((f) => f.url === stage.paintedBackdrop.imageUrl);
      const next = floors[(cur + 1) % floors.length];
      stage.paintedBackdrop.imageUrl = next.url;
      stage.paintedBackdrop.imageAspect = 16 / 9;
      stage.paintedBackdrop.fitMode = "cover";
      await refreshStageImages();
      syncFormsFromStage();
      autoSave();
      toast(next.label);
    };
    el("floorClearBtn").onclick = () => {
      pushUndo();
      stage.paintedBackdrop.imageUrl = "";
      syncFormsFromStage();
      autoSave();
      toast("Imagem do ch\xE3o removida (modo grade pura).");
    };
    el("floorUrlInp").onchange = async (e) => {
      const v = e.target.value.trim();
      if (v === "(upload local)") return;
      pushUndo();
      stage.paintedBackdrop.imageUrl = v;
      await refreshStageImages();
      const loaded = v ? bank.stageBgs[v] : null;
      if (loaded && loaded.naturalWidth > 0 && loaded.naturalHeight > 0) {
        stage.paintedBackdrop.imageAspect = loaded.naturalWidth / loaded.naturalHeight;
      }
      const ft = el("floorThumb");
      if (v) {
        ft.src = v;
        ft.style.visibility = "visible";
      } else {
        ft.removeAttribute("src");
        ft.style.visibility = "hidden";
      }
      updateScaleReadout();
      autoSave();
    };
    el("floorFit").onchange = (e) => {
      stage.paintedBackdrop.fitMode = e.target.value;
      updateScaleReadout();
      autoSave();
    };
    const bindPairedFloor = (rangeId, numId, key, mult, digits) => {
      const r = el(rangeId);
      const n = el(numId);
      const minV = Number(r.min);
      const maxV = Number(r.max);
      r.oninput = () => {
        const v = Number(r.value);
        stage.paintedBackdrop[key] = v;
        syncNumInput(n, v * mult, digits);
        updateScaleReadout();
        autoSave();
      };
      n.oninput = () => {
        const raw = Number(n.value);
        if (!Number.isFinite(raw)) return;
        const clamped = Math.max(minV, Math.min(maxV, raw / mult));
        stage.paintedBackdrop[key] = clamped;
        r.value = String(clamped);
        updateScaleReadout();
        autoSave();
      };
    };
    bindPairedFloor("floorScale", "floorScaleNum", "floorScale", 100, 1);
    bindPairedFloor("floorOffX", "floorOffXNum", "floorOffsetX", 1, 3);
    bindPairedFloor("floorOffY", "floorOffYNum", "floorOffsetY", 1, 3);
    bindPairedFloor("floorOpacity", "floorOpacityNum", "floorOpacity", 100, 0);
    el("metaName").oninput = (e) => {
      stage.name = e.target.value;
      autoSave();
    };
    el("metaSub").oninput = (e) => {
      stage.subtitle = e.target.value;
      autoSave();
    };
    el("metaId").oninput = (e) => {
      stage.id = e.target.value.trim() || "custom-stage";
      autoSave();
    };
    el("metaTheme").onchange = (e) => {
      stage.theme = e.target.value;
      autoSave();
    };
    el("metaTurnLimit").onchange = (e) => {
      stage.turnLimit = Math.max(5, Number(e.target.value) || 15);
      autoSave();
    };
    el("axisSpanSel").onchange = (e) => {
      view.axisSpan = Number(e.target.value) || 4;
    };
    el("calStepSel").onchange = (e) => {
      calStep = Number(e.target.value) || 1e-3;
    };
    el("snapIsoBtn").onclick = () => {
      pushUndo();
      const cfg = stage.paintedBackdrop;
      const mag = Math.max(0.015, Math.abs(cfg.vxU));
      cfg.vxU = mag;
      cfg.vxV = mag * 0.5;
      cfg.vyU = -mag;
      cfg.vyV = mag * 0.5;
      syncCalControls();
      autoSave();
      toast("Eixos alinhados em propor\xE7\xE3o isom\xE9trica 2:1 exata!");
    };
    el("copyCalBtn").onclick = async () => {
      const cfg = stage.paintedBackdrop;
      const payload = JSON.stringify({
        originU: cfg.originU,
        originV: cfg.originV,
        vxU: cfg.vxU,
        vxV: cfg.vxV,
        vyU: cfg.vyU,
        vyV: cfg.vyV,
        dzV: cfg.dzV,
        imageAspect: cfg.imageAspect,
        floorScale: cfg.floorScale,
        floorOffsetX: cfg.floorOffsetX,
        floorOffsetY: cfg.floorOffsetY
      }, null, 2);
      clipboardCal = payload;
      try {
        await navigator.clipboard.writeText(payload);
      } catch {
      }
      toast("Calibra\xE7\xE3o copiada!");
    };
    el("pasteCalBtn").onclick = async () => {
      let raw = clipboardCal;
      try {
        raw = await navigator.clipboard.readText() || raw;
      } catch {
      }
      if (!raw) {
        toast("Nenhuma calibra\xE7\xE3o copiada.", true);
        return;
      }
      try {
        const obj = JSON.parse(raw);
        pushUndo();
        for (const spec of CAL_SPECS) {
          if (typeof obj[spec.key] === "number") stage.paintedBackdrop[spec.key] = obj[spec.key];
        }
        syncFormsFromStage();
        autoSave();
        toast("Calibra\xE7\xE3o colada!");
      } catch {
        toast("Formato inv\xE1lido.", true);
      }
    };
    el("resetCalBtn").onclick = () => {
      pushUndo();
      Object.assign(stage.paintedBackdrop, {
        originU: 0.5,
        originV: 0.25,
        vxU: 0.04,
        vxV: 0.028,
        vyU: -0.04,
        vyV: 0.028,
        dzV: -0.075
      });
      syncFormsFromStage();
      autoSave();
    };
    el("resetAllElevOffBtn").onclick = () => {
      pushUndo();
      for (const l of getLayers()) l.offsetZ = 0;
      renderElevOffsetsList();
      renderLayersPanel();
      autoSave();
    };
    const setSelectedTileOffset = (v) => {
      if (!selectedTile || !Number.isFinite(v)) return;
      const layer = getLayerById(selectedTile.layerId);
      const tile = layer?.tiles[`${selectedTile.x},${selectedTile.y}`];
      if (!layer || !tile) return;
      if (layer.locked) {
        warnLocked(layer.name);
        return;
      }
      if (Math.abs(v) < 4e-4) delete tile.offsetZ;
      else tile.offsetZ = v;
      syncElevMapFromLayers(stage);
      syncSelectedTilePanel();
      autoSave();
    };
    el("calSelTileOff").oninput = (e) => setSelectedTileOffset(Number(e.target.value));
    el("calSelTileOffNum").oninput = (e) => setSelectedTileOffset(Number(e.target.value));
    el("inspOffRange").oninput = (e) => setSelectedTileOffset(Number(e.target.value));
    el("inspOffNum").oninput = (e) => setSelectedTileOffset(Number(e.target.value));
    el("calSelTileReset").onclick = () => setSelectedTileOffset(0);
    el("inspResetOff").onclick = () => setSelectedTileOffset(0);
    el("clearAllTileOffBtn").onclick = () => {
      pushUndo();
      for (const l of getLayers()) {
        for (const t of Object.values(l.tiles)) delete t.offsetZ;
      }
      syncElevMapFromLayers(stage);
      syncSelectedTilePanel();
      autoSave();
      toast("Offsets individuais zerados.");
    };
    el("inspActivateLayerBtn").onclick = () => {
      if (!selectedTile) return;
      activeLayerId = selectedTile.layerId;
      renderLayersPanel();
      syncSelectedTilePanel();
    };
    el("inspElevUp").onclick = () => {
      if (!selectedTile) return;
      const layer = getLayerById(selectedTile.layerId);
      const tile = layer?.tiles[`${selectedTile.x},${selectedTile.y}`];
      if (!layer || !tile) return;
      if (layer.locked) {
        warnLocked(layer.name);
        return;
      }
      pushUndo();
      tile.elev = Math.min(MAX_FLOOR_LIMIT, getLayerTileElev(layer, tile) + 1);
      syncElevMapFromLayers(stage);
      renderLayersPanel();
      syncSelectedTilePanel();
      updateValidationBar();
      autoSave();
    };
    el("inspElevDown").onclick = () => {
      if (!selectedTile) return;
      const layer = getLayerById(selectedTile.layerId);
      const tile = layer?.tiles[`${selectedTile.x},${selectedTile.y}`];
      if (!layer || !tile) return;
      if (layer.locked) {
        warnLocked(layer.name);
        return;
      }
      pushUndo();
      tile.elev = Math.max(0, getLayerTileElev(layer, tile) - 1);
      syncElevMapFromLayers(stage);
      renderLayersPanel();
      syncSelectedTilePanel();
      updateValidationBar();
      autoSave();
    };
    el("inspAbyss").onclick = () => {
      if (!selectedTile) return;
      const layer = getLayerById(selectedTile.layerId);
      if (!layer) return;
      if (layer.locked) {
        warnLocked(layer.name);
        return;
      }
      pushUndo();
      delete layer.tiles[`${selectedTile.x},${selectedTile.y}`];
      deleteLayerProp(stage, selectedTile.x, selectedTile.y, layer.id);
      selectedTile = null;
      syncElevMapFromLayers(stage);
      renderLayersPanel();
      syncSelectedTilePanel();
      updateValidationBar();
      autoSave();
    };
    el("inspBlocked").onchange = (e) => {
      if (!selectedTile) return;
      const layer = getLayerById(selectedTile.layerId);
      const tile = layer?.tiles[`${selectedTile.x},${selectedTile.y}`];
      if (!layer || !tile) return;
      if (layer.locked) {
        warnLocked(layer.name);
        return;
      }
      const chk = e.target.checked;
      pushUndo();
      tile.blocked = chk;
      syncElevMapFromLayers(stage);
      updateValidationBar();
      autoSave();
    };
    el("applyGridSizeBtn").onclick = () => resizeGrid(Number(el("gridSizeInput").value) || 10);
    document.querySelectorAll("[data-grid-preset]").forEach((b) => {
      b.onclick = () => resizeGrid(Number(b.dataset.gridPreset));
    });
    el("makeIslandBtn").onclick = () => {
      const active = getActiveLayer();
      if (active.locked) {
        warnLocked(active.name);
        return;
      }
      pushUndo();
      active.tiles = {};
      const s = stage.gridSize;
      for (let y = 0; y < s; y++) {
        for (let x = 0; x < s; x++) {
          const edge = x === 0 || y === 0 || x === s - 1 || y === s - 1;
          if (!edge) active.tiles[`${x},${y}`] = { x, y };
        }
      }
      syncElevMapFromLayers(stage);
      syncFormsFromStage();
      autoSave();
      toast(`Ilha base gerada em "${active.name}"!`);
    };
    el("clearAllTilesBtn").onclick = () => {
      pushUndo();
      for (const l of getLayers()) {
        if (!l.locked) {
          l.tiles = {};
          for (const k of Object.keys(stage.props)) {
            if (parsePropKey(k)?.layerId === l.id) delete stage.props[k];
          }
        }
      }
      selectedTile = null;
      syncElevMapFromLayers(stage);
      syncFormsFromStage();
      autoSave();
      toast("Tiles das layers destravadas limpos.");
    };
    el("addFloorBtn").onclick = () => {
      const layers = getLayers();
      if (layers.length > MAX_FLOOR_LIMIT) {
        toast(`Limite m\xE1ximo de ${MAX_FLOOR_LIMIT + 1} andares.`, true);
        return;
      }
      pushUndo();
      const nextIdx = layers.length;
      const nl = createLayer(nextIdx, layers, `Andar ${nextIdx}`);
      layers.push(nl);
      reindexLayersAsFloors(stage);
      activeLayerId = nl.id;
      renderLayersPanel();
      renderElevOffsetsList();
      updateValidationBar();
      autoSave();
      toast(`Nova layer "${nl.name}" criada no Andar Z${nl.elev}!`);
    };
    el("showAllFloorsBtn").onclick = () => {
      for (const l of getLayers()) l.visible = true;
      view.soloFloor = false;
      el("togSoloFloor").checked = false;
      renderLayersPanel();
    };
    el("unlockAllFloorsBtn").onclick = () => {
      for (const l of getLayers()) l.locked = false;
      renderLayersPanel();
    };
    el("togSoloFloor").onchange = (e) => {
      view.soloFloor = e.target.checked;
      renderLayersPanel();
    };
    el("togDimInactive").onchange = (e) => {
      view.dimInactive = e.target.checked;
    };
    el("togGhostGrid").onchange = (e) => {
      view.ghostGrid = e.target.checked;
    };
    el("activeLayerElevNum").onchange = (e) => {
      const layers = getLayers();
      const active = getActiveLayer();
      const targetIdx = Math.max(0, Math.min(layers.length - 1, Math.floor(Number(e.target.value) || 0)));
      const curIdx = layers.indexOf(active);
      if (curIdx === targetIdx || curIdx < 0) return;
      pushUndo();
      const [moved] = layers.splice(curIdx, 1);
      layers.splice(targetIdx, 0, moved);
      reindexLayersAsFloors(stage);
      activeLayerId = moved.id;
      renderLayersPanel();
      renderElevOffsetsList();
      syncSpawnsList();
      updateValidationBar();
      autoSave();
      toast(`"${moved.name}" movida para o Andar Z${moved.elev}!`);
    };
    el("activeLayerZNum").oninput = (e) => {
      const v = Number(e.target.value);
      if (!Number.isFinite(v)) return;
      getActiveLayer().offsetZ = v;
      syncElevMapFromLayers(stage);
      renderElevOffsetsList();
      autoSave();
    };
    el("fillActiveFloorBtn").onclick = () => {
      const active = getActiveLayer();
      if (active.locked) {
        warnLocked(active.name);
        return;
      }
      pushUndo();
      for (let y = 0; y < stage.gridSize; y++) {
        for (let x = 0; x < stage.gridSize; x++) active.tiles[`${x},${y}`] = { x, y };
      }
      syncElevMapFromLayers(stage);
      syncFormsFromStage();
      autoSave();
      toast(`Malha preenchida em "${active.name}".`);
    };
    el("clearActiveFloorBtn").onclick = () => {
      const active = getActiveLayer();
      if (active.locked) {
        warnLocked(active.name);
        return;
      }
      pushUndo();
      const count = Object.keys(active.tiles).length;
      active.tiles = {};
      for (const k of Object.keys(stage.props)) {
        if (parsePropKey(k)?.layerId === active.id) delete stage.props[k];
      }
      if (selectedTile?.layerId === active.id) selectedTile = null;
      syncElevMapFromLayers(stage);
      syncFormsFromStage();
      autoSave();
      toast(`${count} tile(s) removidos de "${active.name}".`);
    };
    el("stairDir").onchange = (e) => {
      stairDir = e.target.value;
    };
    el("spawnFacing").onchange = (e) => {
      spawnFacing = e.target.value;
    };
    el("spawnLvl").onchange = (e) => {
      spawnLvl = Math.max(1, Number(e.target.value) || 1);
    };
    el("spawnJump").onchange = (e) => {
      spawnJump = Math.max(1, Math.min(6, Number(e.target.value) || 1));
    };
    el("spawnBoss").onchange = (e) => {
      spawnBoss = e.target.checked;
    };
    el("entPlacementMode").onchange = (e) => {
      entPlacementMode = e.target.value;
      renderLayersPanel();
    };
    el("togWire").onchange = (e) => {
      view.wireframe = e.target.checked;
    };
    el("togColors").onchange = (e) => {
      view.elevColors = e.target.checked;
    };
    el("togSkirts").onchange = (e) => {
      view.skirts3D = e.target.checked;
    };
    el("togBg").onchange = (e) => {
      view.showBg = e.target.checked;
    };
    el("togEnt").onchange = (e) => {
      view.showEntities = e.target.checked;
    };
    el("togHandles").onchange = (e) => {
      view.showHandles = e.target.checked;
    };
    el("gridOpacity").oninput = (e) => {
      view.gridOpacity = Number(e.target.value);
    };
    el("resetCamBtn").onclick = () => {
      cam.zoom = 1;
      cam.panX = 0;
      cam.panY = 0;
      updateScaleReadout();
    };
    let draggingHandle = null;
    let panning = false;
    let painting = false;
    let lastPaintedKey = "";
    let lastX = 0;
    let lastY = 0;
    let spaceHeld = false;
    const getLocal = (e) => {
      const r = canvas.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    canvas.addEventListener("contextmenu", (e) => e.preventDefault());
    canvas.addEventListener("pointerdown", (e) => {
      const pt = getLocal(e);
      lastX = pt.x;
      lastY = pt.y;
      if (e.button === 1 || e.button === 2 || spaceHeld || tool === "pan") {
        panning = true;
        return;
      }
      if (view.showHandles) {
        const handles = getHandlePositions();
        for (const id of ["origin", "x", "y", "z"]) {
          if (Math.hypot(pt.x - handles[id].x, pt.y - handles[id].y) <= 15) {
            pushUndo();
            draggingHandle = id;
            return;
          }
        }
      }
      const picked = pickEditorRef(pt.x, pt.y);
      if (!picked.coord) {
        if (tool === "tile-select") {
          selectedTile = null;
          syncSelectedTilePanel();
        }
        return;
      }
      if (tool !== "tile-select") pushUndo();
      painting = tool !== "tile-fill" && tool !== "tile-select";
      lastPaintedKey = tileKey(picked.coord.x, picked.coord.y, picked.ref?.layerId ?? getActiveLayer().id);
      applyToolAt(picked.coord.x, picked.coord.y, pt.x, pt.y);
    });
    canvas.addEventListener("pointermove", (e) => {
      const pt = getLocal(e);
      const cfg = stage.paintedBackdrop;
      const rect = getPaintedRect(cfg, cam, viewW, viewH);
      if (panning) {
        cam.panX += pt.x - lastX;
        cam.panY += pt.y - lastY;
        lastX = pt.x;
        lastY = pt.y;
        return;
      }
      if (draggingHandle) {
        const u = (pt.x - rect.x) / rect.w;
        const v = (pt.y - rect.y) / rect.h;
        const span = view.axisSpan;
        if (draggingHandle === "origin") {
          cfg.originU = u;
          cfg.originV = v;
        } else if (draggingHandle === "x") {
          cfg.vxU = (u - cfg.originU) / span;
          cfg.vxV = (v - cfg.originV) / span;
        } else if (draggingHandle === "y") {
          cfg.vyU = (u - cfg.originU) / span;
          cfg.vyV = (v - cfg.originV) / span;
        } else if (draggingHandle === "z") {
          cfg.dzV = Math.min(-5e-3, v - cfg.originV);
        }
        syncCalControls();
        autoSave();
        return;
      }
      const picked = pickEditorRef(pt.x, pt.y);
      hoverTile = picked.coord;
      hoverRef = picked.ref;
      if (hoverRef) {
        const hl = getLayerById(hoverRef.layerId);
        const ht = hl?.tiles[`${hoverRef.x},${hoverRef.y}`];
        const hz = hl && ht ? getLayerTileElev(hl, ht) : getElev(hoverRef.x, hoverRef.y);
        el("cursorCoord").textContent = `(${hoverRef.x}, ${hoverRef.y}) \u2022 Z${hz} \u2022 ${hl?.name ?? ""}`;
      } else if (hoverTile) {
        const topZ = getElev(hoverTile.x, hoverTile.y);
        el("cursorCoord").textContent = `(${hoverTile.x}, ${hoverTile.y}) \u2022 ${topZ < 0 ? "Vazio" : `Z${topZ}`}`;
      } else {
        el("cursorCoord").textContent = "\u2014";
      }
      if (painting && hoverTile && !tool.startsWith("spawn-") && tool !== "elev-up" && tool !== "elev-down") {
        const k = tileKey(hoverTile.x, hoverTile.y, hoverRef?.layerId ?? getActiveLayer().id);
        if (k !== lastPaintedKey) {
          lastPaintedKey = k;
          applyToolAt(hoverTile.x, hoverTile.y, pt.x, pt.y);
        }
      }
    });
    window.addEventListener("pointerup", () => {
      panning = false;
      draggingHandle = null;
      painting = false;
      lastPaintedKey = "";
    });
    canvas.addEventListener("wheel", (e) => {
      e.preventDefault();
      cam.zoom = Math.max(0.45, Math.min(2.8, cam.zoom - e.deltaY * 1e-3));
      updateScaleReadout();
    }, { passive: false });
    window.addEventListener("keydown", (e) => {
      const k = e.key.toLowerCase();
      if ((e.ctrlKey || e.metaKey) && k === "s") {
        e.preventDefault();
        void saveCurrentStage();
        return;
      }
      const tag = e.target?.tagName;
      if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA") return;
      if (e.code === "Space") {
        spaceHeld = true;
        return;
      }
      if ((e.ctrlKey || e.metaKey) && k === "z") {
        e.preventDefault();
        doUndo();
      } else if ((e.ctrlKey || e.metaKey) && k === "y") {
        e.preventDefault();
        doRedo();
      } else if (k === "b") {
        if (activeTab !== "tiles") setTab("tiles");
        setActiveTool("tile-add");
      } else if (k === "e") {
        if (activeTab !== "tiles") setTab("tiles");
        setActiveTool("tile-erase");
      } else if (k === "g") {
        if (activeTab !== "tiles") setTab("tiles");
        setActiveTool("tile-fill");
      } else if (k === "s") {
        setActiveTool("tile-select");
      } else if (k === "v") {
        setActiveTool("pan");
      } else if (e.key === "[") {
        const sizes = [1, 2, 3, 5];
        setBrushSize(sizes[Math.max(0, sizes.indexOf(brushSize) - 1)]);
      } else if (e.key === "]") {
        const sizes = [1, 2, 3, 5];
        setBrushSize(sizes[Math.min(sizes.length - 1, sizes.indexOf(brushSize) + 1)]);
      }
    });
    window.addEventListener("keyup", (e) => {
      if (e.code === "Space") spaceHeld = false;
    });
    window.addEventListener("resize", () => {
      resize();
      updateScaleReadout();
    });
    buildCalControls();
    await refreshStageImages();
    resize();
    syncFormsFromStage();
    setTab("images");
    requestAnimationFrame(render);
  }
  window.addEventListener("DOMContentLoaded", () => {
    void runEditor();
  });
})();
