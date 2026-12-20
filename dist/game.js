"use strict";
(() => {
  var __defProp = Object.defineProperty;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);

  // src/data/skills.ts
  var HERO_SKILL_TREES = {
    h1: ["estocada", "impacto", "investida_solar", "bastiao", "baluarte_juno"],
    h2: ["flecha_alta", "tiro_repulsor", "chuva_flechas", "salto_acrobatico", "olho_altitude"],
    h3: ["onda_solar", "luz_curativa", "julgamento_juno", "bencao_celeste", "aura_celestial"]
  };
  var INITIAL_HERO_SKILLS = {
    h1: { estocada: 1, impacto: 1, investida_solar: 0, bastiao: 0, baluarte_juno: 0 },
    h2: { flecha_alta: 1, tiro_repulsor: 1, chuva_flechas: 0, salto_acrobatico: 0, olho_altitude: 0 },
    h3: { onda_solar: 1, luz_curativa: 1, julgamento_juno: 0, bencao_celeste: 0, aura_celestial: 0 }
  };
  var SKILLS = {
    // ── CAVALEIRO SAGRADO (4 ativas + 1 passiva) ─────────────────────────
    estocada: {
      id: "estocada",
      name: "Estocada Real",
      icon: "\u2694",
      kind: "damage",
      element: "physical",
      color: "#bae6fd",
      desc: "Corte preciso de a\xE7o com baixo custo de PA.",
      levels: [
        { pa: 1, minRange: 1, maxRange: 1, dmg: 28, summary: "28 dano \u2022 1 PA" },
        { pa: 1, minRange: 1, maxRange: 1, dmg: 36, summary: "36 dano \u2022 1 PA" },
        { pa: 1, minRange: 1, maxRange: 1, dmg: 45, appliesVulnerable: 1, summary: "45 dano + Vulner\xE1vel (1t)" }
      ]
    },
    impacto: {
      id: "impacto",
      name: "Impacto de Escudo",
      icon: "\u{1F6E1}",
      kind: "damage",
      element: "physical",
      color: "#fb923c",
      desc: "Empurra o inimigo e quebra sua guarda. Ideal na beira do abismo!",
      levels: [
        { pa: 2, minRange: 1, maxRange: 1, dmg: 24, kb: 1, appliesVulnerable: 2, summary: "24 dano \u2022 KB 1 + Vuln (2t)" },
        { pa: 2, minRange: 1, maxRange: 1, dmg: 32, kb: 1, appliesVulnerable: 2, summary: "32 dano \u2022 KB 1 + Vuln (2t)" },
        { pa: 2, minRange: 1, maxRange: 1, dmg: 38, kb: 2, appliesVulnerable: 2, summary: "38 dano \u2022 KB 2! + Vuln (2t)" }
      ]
    },
    investida_solar: {
      id: "investida_solar",
      name: "Investida Solar",
      icon: "\u26A1",
      kind: "dash",
      element: "light",
      requiresLine: true,
      color: "#fde047",
      desc: "Avan\xE7a em linha reta, golpeia (Luz vs Voador) e empurra o alvo.",
      levels: [
        { pa: 2, minRange: 2, maxRange: 3, dmg: 26, kb: 1, bonusVsFlying: 0.25, summary: "26 Luz \u2022 Alc 2\u20133 \u2022 KB 1" },
        { pa: 2, minRange: 2, maxRange: 4, dmg: 34, kb: 1, bonusVsFlying: 0.25, summary: "34 Luz \u2022 Alc 2\u20134 \u2022 KB 1" },
        { pa: 2, minRange: 2, maxRange: 4, dmg: 44, kb: 1, bonusVsFlying: 0.35, appliesVulnerable: 2, summary: "44 Luz (+35% Voador) + Vuln" }
      ]
    },
    bastiao: {
      id: "bastiao",
      name: "Basti\xE3o Sagrado",
      icon: "\u26E8",
      kind: "buff",
      element: "light",
      selfCastOnly: true,
      color: "#7dd3fc",
      desc: "Ergue uma barreira luminosa ao redor do Cavaleiro.",
      levels: [
        { pa: 1, minRange: 0, maxRange: 0, shield: 28, summary: "+28 Escudo (pr\xF3prio)" },
        { pa: 1, minRange: 0, maxRange: 0, shield: 40, grantPm: 1, summary: "+40 Escudo e +1 PM" },
        { pa: 1, minRange: 0, maxRange: 0, shield: 48, grantPm: 1, aoe: "cross", summary: "+48 Escudo em cruz (aliados!)" }
      ]
    },
    baluarte_juno: {
      id: "baluarte_juno",
      name: "Baluarte de Juno",
      icon: "\u25C8",
      kind: "passive",
      element: "light",
      isPassive: true,
      color: "#93c5fd",
      desc: "Passiva: endurece a armadura e refor\xE7a o impacto contra obst\xE1culos.",
      levels: [
        { pa: 0, minRange: 0, maxRange: 0, dmgReductionPct: 12, turnStartShield: 8, summary: "-12% dano \u2022 +8 Esc/turno" },
        { pa: 0, minRange: 0, maxRange: 0, dmgReductionPct: 20, turnStartShield: 14, summary: "-20% dano \u2022 +14 Esc/turno" },
        { pa: 0, minRange: 0, maxRange: 0, dmgReductionPct: 28, turnStartShield: 20, collisionBonusPct: 35, summary: "-28% \u2022 +20 Esc \u2022 +35% Colis\xE3o" }
      ]
    },
    // ── ARQUEIRO REAL (4 ativas + 1 passiva) ─────────────────────────────
    flecha_alta: {
      id: "flecha_alta",
      name: "Flecha Celeste",
      icon: "\u{1F3F9}",
      kind: "damage",
      element: "wind",
      arcShot: true,
      color: "#86efac",
      desc: "Disparo longo em arco. Ganha alcance b\xF4nus em altitude elevada.",
      levels: [
        { pa: 2, minRange: 2, maxRange: 4, dmg: 30, summary: "30 dano \u2022 Alc 2\u20134" },
        { pa: 2, minRange: 2, maxRange: 5, dmg: 38, summary: "38 dano \u2022 Alc 2\u20135" },
        { pa: 2, minRange: 2, maxRange: 5, dmg: 48, appliesVulnerable: 1, summary: "48 dano \u2022 Alc 2\u20135 + Vuln" }
      ]
    },
    tiro_repulsor: {
      id: "tiro_repulsor",
      name: "Tiro Repulsor",
      icon: "\u{1F4A5}",
      kind: "damage",
      element: "wind",
      requiresLoS: true,
      color: "#fdba74",
      desc: "Flecha de impacto (1 PA) que empurra inimigos para longe.",
      levels: [
        { pa: 1, minRange: 1, maxRange: 3, dmg: 18, kb: 1, summary: "18 dano \u2022 Alc 1\u20133 \u2022 KB 1" },
        { pa: 1, minRange: 1, maxRange: 4, dmg: 25, kb: 1, summary: "25 dano \u2022 Alc 1\u20134 \u2022 KB 1" },
        { pa: 1, minRange: 1, maxRange: 4, dmg: 30, kb: 2, summary: "30 dano \u2022 Alc 1\u20134 \u2022 KB 2!" }
      ]
    },
    chuva_flechas: {
      id: "chuva_flechas",
      name: "Chuva de Flechas",
      icon: "\u2604",
      kind: "damage",
      element: "wind",
      arcShot: true,
      color: "#6ee7b7",
      desc: "Saraivada em cruz \u2014 excelente para detonar barris explosivos.",
      levels: [
        { pa: 2, minRange: 2, maxRange: 4, dmg: 22, aoe: "cross", summary: "22 AoE cruz \u2022 Alc 2\u20134" },
        { pa: 2, minRange: 2, maxRange: 5, dmg: 29, aoe: "cross", summary: "29 AoE cruz \u2022 Alc 2\u20135" },
        { pa: 2, minRange: 2, maxRange: 5, dmg: 36, aoe: "cross", appliesVulnerable: 2, summary: "36 AoE cruz + Vuln (2t)" }
      ]
    },
    salto_acrobatico: {
      id: "salto_acrobatico",
      name: "Salto Acrob\xE1tico",
      icon: "\u21B7",
      kind: "leap",
      element: "wind",
      color: "#a7f3d0",
      desc: "Salta por cima do terreno (\u0394\u22642) para escapar ou ganhar altitude.",
      levels: [
        { pa: 1, minRange: 1, maxRange: 2, summary: "Salta at\xE9 2 tiles (1 PA)" },
        { pa: 1, minRange: 1, maxRange: 3, summary: "Salta at\xE9 3 tiles (1 PA)" },
        { pa: 1, minRange: 1, maxRange: 3, shield: 14, grantPm: 1, summary: "Salta 3 + 14 Esc + 1 PM" }
      ]
    },
    olho_altitude: {
      id: "olho_altitude",
      name: "Olho da Altitude",
      icon: "\u25CE",
      kind: "passive",
      element: "wind",
      isPassive: true,
      color: "#86efac",
      desc: "Passiva: multiplica o dom\xEDnio do Arqueiro em plat\xF4s altos.",
      levels: [
        { pa: 0, minRange: 0, maxRange: 0, extraElevPct: 12, summary: "+12% dano de terreno alto" },
        { pa: 0, minRange: 0, maxRange: 0, extraElevPct: 22, extraBackstabPct: 12, summary: "+22% alto \u2022 +12% costas" },
        { pa: 0, minRange: 0, maxRange: 0, extraElevPct: 30, extraBackstabPct: 18, extraRangeHigh: 1, summary: "+30% alto \u2022 +1 Alc arco" }
      ]
    },
    // ── SACERDOTISA DE JUNO (4 ativas + 1 passiva) ───────────────────────
    onda_solar: {
      id: "onda_solar",
      name: "Onda Solar",
      icon: "\u2600",
      kind: "damage",
      element: "light",
      requiresLoS: true,
      color: "#fde047",
      desc: "Feixe de Luz (+25% vs Voadores) que arremessa o inimigo.",
      levels: [
        { pa: 2, minRange: 1, maxRange: 3, dmg: 26, kb: 1, bonusVsFlying: 0.25, summary: "26 Luz \u2022 Alc 1\u20133 \u2022 KB 1" },
        { pa: 2, minRange: 1, maxRange: 4, dmg: 34, kb: 1, bonusVsFlying: 0.25, summary: "34 Luz \u2022 Alc 1\u20134 \u2022 KB 1" },
        { pa: 2, minRange: 1, maxRange: 4, dmg: 42, kb: 2, bonusVsFlying: 0.35, summary: "42 Luz (+35%) \u2022 KB 2!" }
      ]
    },
    luz_curativa: {
      id: "luz_curativa",
      name: "Luz Curativa",
      icon: "\u271A",
      kind: "heal",
      element: "light",
      color: "#6ee7b7",
      desc: "Restaura HP de um aliado ou de si mesma.",
      levels: [
        { pa: 1, minRange: 0, maxRange: 3, heal: 34, summary: "+34 HP \u2022 Alc 0\u20133" },
        { pa: 1, minRange: 0, maxRange: 4, heal: 46, summary: "+46 HP \u2022 Alc 0\u20134" },
        { pa: 1, minRange: 0, maxRange: 4, heal: 58, shield: 12, cleanseBurn: true, summary: "+58 HP + Purificar + 12 Esc" }
      ]
    },
    julgamento_juno: {
      id: "julgamento_juno",
      name: "Julgamento de Juno",
      icon: "\u2727",
      kind: "damage",
      element: "light",
      arcShot: true,
      color: "#fef08a",
      desc: "Luz sagrada em cruz que fragiliza os inimigos atingidos.",
      levels: [
        { pa: 2, minRange: 2, maxRange: 4, dmg: 22, aoe: "cross", appliesVulnerable: 2, bonusVsFlying: 0.25, summary: "22 AoE Luz + Vuln (2t)" },
        { pa: 2, minRange: 2, maxRange: 4, dmg: 30, aoe: "cross", appliesVulnerable: 2, bonusVsFlying: 0.25, summary: "30 AoE Luz + Vuln (2t)" },
        { pa: 2, minRange: 2, maxRange: 5, dmg: 38, aoe: "cross", appliesVulnerable: 2, appliesBurn: 2, bonusVsFlying: 0.3, summary: "38 AoE + Vuln + Queimar" }
      ]
    },
    bencao_celeste: {
      id: "bencao_celeste",
      name: "B\xEAn\xE7\xE3o Celeste",
      icon: "\u2726",
      kind: "buff",
      element: "light",
      color: "#bae6fd",
      desc: "Concede escudo sagrado e mobilidade extra a um aliado.",
      levels: [
        { pa: 1, minRange: 0, maxRange: 3, shield: 20, grantPm: 1, summary: "+20 Esc + 1 PM \u2022 Alc 0\u20133" },
        { pa: 1, minRange: 0, maxRange: 4, shield: 30, grantPm: 1, summary: "+30 Esc + 1 PM \u2022 Alc 0\u20134" },
        { pa: 1, minRange: 0, maxRange: 4, shield: 38, grantPm: 2, summary: "+38 Esc + 2 PM! \u2022 Alc 0\u20134" }
      ]
    },
    aura_celestial: {
      id: "aura_celestial",
      name: "Aura Celestial",
      icon: "\u2740",
      kind: "passive",
      element: "light",
      isPassive: true,
      color: "#fde68a",
      desc: "Passiva: irradia cura aos aliados at\xE9 2 tiles no in\xEDcio do turno dela.",
      levels: [
        { pa: 0, minRange: 0, maxRange: 0, auraHeal: 8, summary: "Cura +8 HP aliados (2 tiles)" },
        { pa: 0, minRange: 0, maxRange: 0, auraHeal: 12, auraShield: 8, summary: "+12 HP e +8 Esc aliados" },
        { pa: 0, minRange: 0, maxRange: 0, auraHeal: 16, auraShield: 12, auraVsFlyingPct: 18, summary: "+16 HP/+12 Esc \u2022 +18% vs Voador" }
      ]
    },
    // ── INIMIGOS (HARPIAS) ───────────────────────────────────────────────
    garras: {
      id: "garras",
      name: "Garras Rasantes",
      icon: "\u{1FAB6}",
      kind: "damage",
      element: "physical",
      color: "#fda4af",
      desc: "Ataque veloz de garras afiadas.",
      levels: [
        { pa: 1, minRange: 1, maxRange: 1, dmg: 20, summary: "20 dano \u2022 1 PA" },
        { pa: 1, minRange: 1, maxRange: 1, dmg: 24, summary: "24 dano \u2022 1 PA" },
        { pa: 1, minRange: 1, maxRange: 1, dmg: 28, summary: "28 dano \u2022 1 PA" }
      ]
    },
    rajada_vento: {
      id: "rajada_vento",
      name: "Rajada de Vento",
      icon: "\u{1F300}",
      kind: "damage",
      element: "wind",
      color: "#d8b4fe",
      desc: "Bater de asas que empurra o alvo 1 tile.",
      levels: [
        { pa: 1, minRange: 1, maxRange: 2, dmg: 14, kb: 1, summary: "14 dano \u2022 KB 1" },
        { pa: 1, minRange: 1, maxRange: 2, dmg: 18, kb: 1, summary: "18 dano \u2022 KB 1" },
        { pa: 1, minRange: 1, maxRange: 2, dmg: 22, kb: 1, summary: "22 dano \u2022 KB 1" }
      ]
    },
    raio_borrasca: {
      id: "raio_borrasca",
      name: "Raio da Borrasca",
      icon: "\u26A1",
      kind: "damage",
      element: "storm",
      arcShot: true,
      color: "#93c5fd",
      desc: "Descarga tempestuosa com empurr\xE3o.",
      levels: [
        { pa: 2, minRange: 1, maxRange: 3, dmg: 22, kb: 1, summary: "22 Raio \u2022 KB 1" },
        { pa: 2, minRange: 1, maxRange: 3, dmg: 26, kb: 1, summary: "26 Raio \u2022 KB 1" },
        { pa: 2, minRange: 1, maxRange: 3, dmg: 30, kb: 1, summary: "30 Raio \u2022 KB 1" }
      ]
    },
    rajada_real: {
      id: "rajada_real",
      name: "Rajada de Juno",
      icon: "\u{1F32A}",
      kind: "damage",
      element: "wind",
      color: "#f472b6",
      desc: "Vendaval real da Harpia Rainha que arremessa alvos pr\xF3ximos!",
      levels: [
        { pa: 2, minRange: 1, maxRange: 2, dmg: 19, kb: 1, aoe: "cross", summary: "19 AoE cruz \u2022 KB 1" },
        { pa: 2, minRange: 1, maxRange: 2, dmg: 24, kb: 1, aoe: "cross", summary: "24 AoE cruz \u2022 KB 1" },
        { pa: 2, minRange: 1, maxRange: 2, dmg: 28, kb: 1, aoe: "cross", summary: "28 AoE cruz \u2022 KB 1" }
      ]
    }
  };
  function resolveSkill(def, level = 1) {
    const clamped = Math.max(1, Math.min(3, Math.floor(level || 1)));
    const spec = def.levels[clamped - 1];
    return {
      id: def.id,
      name: def.name,
      icon: def.icon,
      kind: def.kind,
      element: def.element,
      isPassive: Boolean(def.isPassive),
      level: clamped,
      pa: spec.pa,
      minRange: spec.minRange,
      maxRange: spec.maxRange,
      dmg: spec.dmg,
      heal: spec.heal,
      shield: spec.shield,
      grantPm: spec.grantPm,
      kb: spec.kb,
      aoe: spec.aoe,
      cleanseBurn: spec.cleanseBurn,
      appliesVulnerable: spec.appliesVulnerable,
      appliesBurn: spec.appliesBurn,
      requiresLine: def.requiresLine,
      requiresLoS: def.requiresLoS,
      arcShot: def.arcShot,
      selfCastOnly: def.selfCastOnly,
      bonusVsFlying: spec.bonusVsFlying,
      color: def.color,
      desc: def.desc,
      summary: spec.summary
    };
  }

  // src/core/customStages.ts
  var DRAFT_STAGE_KEY = "cronicas-de-juno-editor-draft-v1";
  var CUSTOM_STAGES_KEY = "cronicas-de-juno-custom-stages-v1";
  function hasIndependentLayers(stage) {
    return Array.isArray(stage.layers) && stage.layers.length > 0;
  }
  function tileKey(x, y, layerId) {
    return layerId ? `${layerId}:${x},${y}` : `${x},${y}`;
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
        spawns: data.spawns.map((s) => ({ ...s }))
      };
      return { stage };
    } catch (err) {
      return { error: err instanceof Error ? err.message : "Erro ao interpretar JSON." };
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
  function clearDraftStage() {
    try {
      if (typeof localStorage !== "undefined") localStorage.removeItem(DRAFT_STAGE_KEY);
    } catch {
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
  function clearCustomStages() {
    try {
      if (typeof localStorage !== "undefined") localStorage.removeItem(CUSTOM_STAGES_KEY);
    } catch {
    }
  }

  // src/core/rules.ts
  var BLOCKING_PROPS = /* @__PURE__ */ new Set([
    "pillar",
    "pillar-broken",
    "crate",
    "barrel",
    "barrel-explosive",
    "boulder"
  ]);
  var TALL_LOS_PROPS = /* @__PURE__ */ new Set(["pillar", "pillar-broken", "boulder"]);
  var DESTRUCTIBLE_PROPS = /* @__PURE__ */ new Set(["crate", "barrel", "barrel-explosive"]);
  function refOf(x, y, layerId) {
    return layerId ? { x, y, layerId } : { x, y };
  }
  function distM(x1, y1, x2, y2) {
    return Math.abs(x1 - x2) + Math.abs(y1 - y2);
  }
  function getTilesAt(state, x, y) {
    return getStageTilesAt(state.stage, x, y, state.elevMap);
  }
  function getTileAt(state, x, y, layerId) {
    return resolveStageTile(state.stage, x, y, layerId, state.elevMap);
  }
  function getUnitTile(state, u) {
    return getTileAt(state, u.x, u.y, u.layerId);
  }
  function getUnitElev(state, u) {
    return getUnitTile(state, u)?.elev ?? -1;
  }
  function getElev(state, x, y, layerId) {
    if (x < 0 || y < 0 || x >= state.gridSize || y >= state.gridSize) return -1;
    if (layerId !== void 0 && hasIndependentLayers(state.stage)) {
      const exact = getTilesAt(state, x, y).find((t) => t.layerId === layerId);
      return exact ? exact.elev : -1;
    }
    return state.elevMap[y][x];
  }
  function pickStepTile(state, x, y, refElev, preferredLayerId) {
    const tiles = getTilesAt(state, x, y);
    if (tiles.length === 0) return null;
    if (tiles.length === 1) return tiles[0];
    let best = tiles[0];
    let bestDiff = Math.abs(best.elev - refElev);
    for (let i = 1; i < tiles.length; i++) {
      const t = tiles[i];
      const diff = Math.abs(t.elev - refElev);
      if (diff < bestDiff) {
        best = t;
        bestDiff = diff;
      } else if (diff === bestDiff) {
        const tPref = preferredLayerId !== void 0 && t.layerId === preferredLayerId;
        const bPref = preferredLayerId !== void 0 && best.layerId === preferredLayerId;
        if (tPref && !bPref) best = t;
        else if (tPref === bPref && t.elev < best.elev) best = t;
        else if (tPref === bPref && t.elev === best.elev && t.score > best.score) best = t;
      }
    }
    return best;
  }
  function getBridgeAt(state, x, y, layerId) {
    if (hasIndependentLayers(state.stage)) {
      const tile = getTileAt(state, x, y, layerId);
      if (tile?.bridge) return { x, y, axis: tile.bridge.axis, style: tile.bridge.style };
    }
    return state.stage.bridges.find((b) => b.x === x && b.y === y) ?? null;
  }
  function getTerrain(state, x, y, layerId) {
    const tile = getTileAt(state, x, y, layerId);
    if (!tile) return "abyss";
    const e = tile.elev;
    if (e < 0) return "abyss";
    if (tile.bridge || getBridgeAt(state, x, y, layerId)) return "bridge";
    if (tile.terrain) return tile.terrain;
    if (state.stage.waterTiles.some((w) => w.x === x && w.y === y)) return "water";
    if (state.stage.stoneTiles?.some((s) => s.x === x && s.y === y)) return "stone";
    if (state.stage.grassTiles?.some((g) => g.x === x && g.y === y)) return "grass";
    if (state.stage.sandTiles?.some((s) => s.x === x && s.y === y)) return "sand";
    if (e >= 3) return "stone";
    if ((x + y) % 3 === 0 || e === 0) return "grass";
    return "sand";
  }
  function getProp(state, x, y, layerId) {
    return getLayerProp(state.props, state.stage, x, y, layerId)?.prop ?? null;
  }
  function isTileBlocked(state, x, y, layerId) {
    const tile = getTileAt(state, x, y, layerId);
    if (tile) return tile.blocked;
    return Boolean(state.stage.blockedTiles?.some((b) => b.x === x && b.y === y));
  }
  function isPropBlocking(state, x, y, layerId) {
    if (isTileBlocked(state, x, y, layerId)) return true;
    const p = getProp(state, x, y, layerId);
    return p !== null && BLOCKING_PROPS.has(p);
  }
  function getUnitAt(state, x, y, layerId) {
    const matches = state.units.filter((u) => u.alive && !u.falling && u.x === x && u.y === y);
    if (matches.length === 0) return null;
    if (layerId !== void 0 && hasIndependentLayers(state.stage)) {
      return matches.find((u) => getUnitTile(state, u)?.layerId === layerId) ?? null;
    }
    if (matches.length === 1) return matches[0];
    let best = matches[0];
    let bestScore = getUnitTile(state, best)?.score ?? -Infinity;
    for (let i = 1; i < matches.length; i++) {
      const sc = getUnitTile(state, matches[i])?.score ?? -Infinity;
      if (sc >= bestScore) {
        best = matches[i];
        bestScore = sc;
      }
    }
    return best;
  }
  function getUnitById(state, id) {
    return state.units.find((u) => u.id === id) ?? null;
  }
  function getActiveUnit(state) {
    const id = state.turnOrder[state.activeIdx];
    return state.units.find((u) => u.id === id) ?? null;
  }
  function getUnitSkill(unit, skillId, skillsMap = SKILLS) {
    const def = skillsMap[skillId];
    if (!def) return null;
    const lvl = unit.skillLevels[skillId] ?? (unit.team === "enemy" ? 1 : 0);
    if (lvl <= 0) return null;
    return resolveSkill(def, lvl);
  }
  function getPassiveSpec(unit, passiveId, skillsMap = SKILLS) {
    const lvl = unit.skillLevels[passiveId] ?? 0;
    if (lvl <= 0) return null;
    const def = skillsMap[passiveId];
    if (!def) return null;
    return def.levels[Math.max(0, Math.min(2, lvl - 1))];
  }
  function vecToDir(dx, dy, fallback = "E") {
    if (dx === 0 && dy === 0) return fallback;
    if (Math.abs(dx) >= Math.abs(dy)) return dx >= 0 ? "E" : "W";
    return dy >= 0 ? "S" : "N";
  }
  function dirToVec(d) {
    switch (d) {
      case "N":
        return { x: 0, y: -1 };
      case "S":
        return { x: 0, y: 1 };
      case "E":
        return { x: 1, y: 0 };
      case "W":
        return { x: -1, y: 0 };
    }
  }
  function kbVec(cx, cy, tx, ty) {
    const dx = tx - cx;
    const dy = ty - cy;
    if (Math.abs(dx) >= Math.abs(dy)) return { x: dx >= 0 ? 1 : -1, y: 0 };
    return { x: 0, y: dy >= 0 ? 1 : -1 };
  }
  function getFacingTag(attacker, defender, defenderFacing) {
    const fv = dirToVec(defenderFacing);
    const ax = attacker.x - defender.x;
    const ay = attacker.y - defender.y;
    const dot = ax * fv.x + ay * fv.y;
    if (dot < 0) {
      const cross = Math.abs(ax * fv.y - ay * fv.x);
      if (cross <= Math.abs(dot)) return { tag: "backstab", bonusPct: 30 };
      return { tag: "flank", bonusPct: 15 };
    }
    if (dot === 0 && (ax !== 0 || ay !== 0)) return { tag: "flank", bonusPct: 15 };
    return { tag: "frontal", bonusPct: 0 };
  }
  function getReachable(state, u) {
    const startTile = getUnitTile(state, u);
    if (!startTile) return [];
    const startLayerId = startTile.layerId || void 0;
    const startKey = tileKey(u.x, u.y, startLayerId);
    const best = /* @__PURE__ */ new Map([[startKey, 0]]);
    const queue = [
      {
        x: u.x,
        y: u.y,
        layerId: startLayerId,
        elev: startTile.elev,
        cost: 0,
        path: [refOf(u.x, u.y, startLayerId)]
      }
    ];
    const out = [];
    const dirs = [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1]
    ];
    while (queue.length > 0) {
      queue.sort((a, b) => a.cost - b.cost);
      const cur = queue.shift();
      if (cur.cost > 0) out.push(cur);
      for (const [dx, dy] of dirs) {
        const nx = cur.x + dx;
        const ny = cur.y + dy;
        const neighborTiles = getTilesAt(state, nx, ny);
        if (neighborTiles.length === 0) continue;
        for (const nt of neighborTiles) {
          const nextLayerId = nt.layerId || void 0;
          if (isPropBlocking(state, nx, ny, nextLayerId)) continue;
          const occ = getUnitAt(state, nx, ny, nextLayerId);
          if (occ && occ.team !== u.team) continue;
          if (Math.abs(nt.elev - cur.elev) > u.jump) continue;
          const terr = getTerrain(state, nx, ny, nextLayerId);
          const stepCost = !u.flying && terr === "water" ? 2 : 1;
          const nextCost = cur.cost + stepCost;
          if (nextCost > u.pm) continue;
          const k = tileKey(nx, ny, nextLayerId);
          const prev = best.get(k);
          if (prev !== void 0 && prev <= nextCost) continue;
          best.set(k, nextCost);
          queue.push({
            x: nx,
            y: ny,
            layerId: nextLayerId,
            elev: nt.elev,
            cost: nextCost,
            path: [...cur.path, refOf(nx, ny, nextLayerId)]
          });
        }
      }
    }
    return out.filter((n) => !getUnitAt(state, n.x, n.y, n.layerId));
  }
  function hasLineOfSight(state, from, to) {
    const steps = Math.max(Math.abs(to.x - from.x), Math.abs(to.y - from.y));
    if (steps <= 1) return true;
    const fromE = getElev(state, from.x, from.y, from.layerId);
    const toE = getElev(state, to.x, to.y, to.layerId);
    for (let i = 1; i < steps; i++) {
      const t = i / steps;
      const x = Math.round(from.x + (to.x - from.x) * t);
      const y = Math.round(from.y + (to.y - from.y) * t);
      if (x === from.x && y === from.y) continue;
      if (x === to.x && y === to.y) continue;
      const tiles = getTilesAt(state, x, y);
      for (const tile of tiles) {
        const lid = tile.layerId || void 0;
        const prop = getProp(state, x, y, lid);
        if ((tile.blocked || prop && TALL_LOS_PROPS.has(prop)) && tile.elev + 1 >= Math.max(fromE, toE)) {
          return false;
        }
      }
    }
    return true;
  }
  function getEffectiveMaxRange(state, caster, sk) {
    if (sk.maxRange <= 1 || sk.kind === "heal" || sk.kind === "buff" || sk.kind === "leap") {
      return sk.maxRange;
    }
    const e = getUnitElev(state, caster);
    let range = sk.maxRange;
    if (sk.arcShot && e >= 3) range += 1;
    const archPass = getPassiveSpec(caster, "olho_altitude");
    if (archPass?.extraRangeHigh && sk.arcShot && e >= 2) {
      range += archPass.extraRangeHigh;
    }
    return range;
  }
  function getSkillTiles(state, caster, sk) {
    const casterTile = getUnitTile(state, caster);
    const casterLayerId = casterTile?.layerId || void 0;
    const casterElev = casterTile?.elev ?? -1;
    if (sk.selfCastOnly || sk.minRange === 0 && sk.maxRange === 0) {
      return [refOf(caster.x, caster.y, casterLayerId)];
    }
    const maxR = getEffectiveMaxRange(state, caster, sk);
    const out = [];
    const allTiles = getAllStageTiles(state.stage, state.elevMap);
    for (const tile of allTiles) {
      const { x, y } = tile;
      const lid = tile.layerId || void 0;
      const d = distM(caster.x, caster.y, x, y);
      if (d < sk.minRange || d > maxR) continue;
      if (sk.requiresLine) {
        if (x !== caster.x && y !== caster.y) continue;
        const step = kbVec(caster.x, caster.y, x, y);
        let blocked = false;
        for (let i = 1; i < d; i++) {
          const mx = caster.x + step.x * i;
          const my = caster.y + step.y * i;
          const midTile = pickStepTile(state, mx, my, casterElev, casterLayerId);
          const midLid = midTile?.layerId || void 0;
          if (!midTile || isPropBlocking(state, mx, my, midLid) || getUnitAt(state, mx, my, midLid)) {
            blocked = true;
            break;
          }
        }
        if (blocked) continue;
      }
      if (sk.kind === "leap") {
        if (getUnitAt(state, x, y, lid) || isPropBlocking(state, x, y, lid)) continue;
        if (Math.abs(tile.elev - casterElev) > 2) continue;
      }
      if (sk.requiresLoS && !hasLineOfSight(
        state,
        refOf(caster.x, caster.y, casterLayerId),
        refOf(x, y, lid)
      )) {
        continue;
      }
      out.push(refOf(x, y, lid));
    }
    return out;
  }
  function getAffectedTiles(state, sk, target) {
    const targetTile = getTileAt(state, target.x, target.y, target.layerId);
    const tRef = refOf(target.x, target.y, (targetTile?.layerId ?? target.layerId) || void 0);
    if (sk.aoe === "cross") {
      const refElev = targetTile?.elev ?? 0;
      const out = targetTile ? [tRef] : [];
      const offsets = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ];
      for (const [dx, dy] of offsets) {
        const nt = pickStepTile(state, target.x + dx, target.y + dy, refElev, tRef.layerId);
        if (nt) out.push(refOf(nt.x, nt.y, nt.layerId || void 0));
      }
      return out;
    }
    return [tRef];
  }
  function getCrossNeighbors(state, c) {
    return [
      { x: c.x + 1, y: c.y },
      { x: c.x - 1, y: c.y },
      { x: c.x, y: c.y + 1 },
      { x: c.x, y: c.y - 1 }
    ].filter((n) => n.x >= 0 && n.y >= 0 && n.x < state.gridSize && n.y < state.gridSize);
  }
  function calcSkillDamage(state, caster, target, sk, fromCoord = { x: caster.x, y: caster.y, layerId: getUnitTile(state, caster)?.layerId || void 0 }) {
    const base = sk.dmg ?? 0;
    const ce = getElev(state, fromCoord.x, fromCoord.y, fromCoord.layerId);
    const te = getUnitElev(state, target);
    const diff = ce - te;
    let elevModPct = diff > 0 ? Math.min(30, diff * 15) : diff < 0 ? -10 : 0;
    const archPass = getPassiveSpec(caster, "olho_altitude");
    if (diff > 0 && archPass?.extraElevPct) {
      elevModPct += archPass.extraElevPct;
    }
    const facing = getFacingTag(fromCoord, { x: target.x, y: target.y }, target.facing);
    let facingModPct = facing.bonusPct;
    if (facing.tag === "backstab" && archPass?.extraBackstabPct) {
      facingModPct += archPass.extraBackstabPct;
    }
    let flyingBonusPct = sk.bonusVsFlying && target.flying ? Math.round(sk.bonusVsFlying * 100) : 0;
    if (target.flying) {
      const auraAlly = state.units.find(
        (a) => a.alive && !a.falling && a.team === caster.team && a.skillLevels.aura_celestial >= 3 && distM(a.x, a.y, caster.x, caster.y) <= 2
      );
      if (auraAlly) {
        const auraSpec = getPassiveSpec(auraAlly, "aura_celestial");
        if (auraSpec?.auraVsFlyingPct) flyingBonusPct += auraSpec.auraVsFlyingPct;
      }
    }
    const vulnPct = target.statuses.vulnerable > 0 ? 25 : 0;
    const mult = 1 + (elevModPct + facingModPct + flyingBonusPct + vulnPct) / 100;
    const targetPass = getPassiveSpec(target, "baluarte_juno");
    const redMult = targetPass?.dmgReductionPct ? 1 - targetPass.dmgReductionPct / 100 : 1;
    const dmg = Math.max(6, Math.round(base * mult * redMult));
    return {
      dmg,
      elevModPct,
      facingTag: facing.tag,
      facingModPct,
      lightBonus: flyingBonusPct > 0
    };
  }
  function predictKnockback(state, origin, target, amount, caster) {
    const dir = kbVec(origin.x, origin.y, target.x, target.y);
    const startTile = getUnitTile(state, target);
    const startLayerId = startTile?.layerId || void 0;
    let curX = target.x;
    let curY = target.y;
    let curLayerId = startLayerId;
    let curElev = startTile?.elev ?? getElev(state, target.x, target.y);
    const startElev = curElev;
    const knightPass = caster ? getPassiveSpec(caster, "baluarte_juno") : null;
    const collBonusMult = knightPass?.collisionBonusPct ? 1 + knightPass.collisionBonusPct / 100 : 1;
    const collDmg = Math.round(14 * collBonusMult);
    for (let step = 1; step <= amount; step++) {
      const nx = curX + dir.x;
      const ny = curY + dir.y;
      const nextTile = pickStepTile(state, nx, ny, curElev, curLayerId);
      if (!nextTile) {
        return {
          targetId: target.id,
          from: { x: target.x, y: target.y, layerId: startLayerId },
          to: { x: nx, y: ny },
          destElev: -1,
          outcome: "ringout",
          collisionDmg: 0,
          fallDmg: 0
        };
      }
      const nextLayerId = nextTile.layerId || void 0;
      const destElev = nextTile.elev;
      const blocker = getUnitAt(state, nx, ny, nextLayerId);
      const prop = getProp(state, nx, ny, nextLayerId);
      if (prop === "barrel-explosive") {
        return {
          targetId: target.id,
          from: { x: target.x, y: target.y, layerId: startLayerId },
          to: { x: nx, y: ny, layerId: nextLayerId },
          destElev,
          outcome: "barrel-boom",
          propType: prop,
          collisionDmg: collDmg,
          fallDmg: 0
        };
      }
      if (blocker && blocker.id !== target.id) {
        return {
          targetId: target.id,
          from: { x: target.x, y: target.y, layerId: startLayerId },
          to: { x: nx, y: ny, layerId: nextLayerId },
          destElev,
          outcome: "collision-unit",
          blockerId: blocker.id,
          collisionDmg: collDmg,
          fallDmg: 0
        };
      }
      if (prop && BLOCKING_PROPS.has(prop) || nextTile.blocked) {
        return {
          targetId: target.id,
          from: { x: target.x, y: target.y, layerId: startLayerId },
          to: { x: nx, y: ny, layerId: nextLayerId },
          destElev,
          outcome: "collision-prop",
          propType: prop ?? void 0,
          collisionDmg: collDmg,
          fallDmg: 0
        };
      }
      curX = nx;
      curY = ny;
      curLayerId = nextLayerId;
      curElev = destElev;
    }
    const endElev = curElev;
    const drop = startElev - endElev;
    if (drop >= 2) {
      return {
        targetId: target.id,
        from: { x: target.x, y: target.y, layerId: startLayerId },
        to: { x: curX, y: curY, layerId: curLayerId },
        destElev: endElev,
        outcome: "fall-drop",
        collisionDmg: 0,
        fallDmg: drop * 10
      };
    }
    return {
      targetId: target.id,
      from: { x: target.x, y: target.y, layerId: startLayerId },
      to: { x: curX, y: curY, layerId: curLayerId },
      destElev: endElev,
      outcome: "slide",
      collisionDmg: 0,
      fallDmg: 0
    };
  }
  function previewSkill(state, caster, sk, targetCoord) {
    const validTiles = getSkillTiles(state, caster, sk);
    const inRange = validTiles.some(
      (t) => t.x === targetCoord.x && t.y === targetCoord.y && (!targetCoord.layerId || t.layerId === targetCoord.layerId)
    );
    const affectedTiles = getAffectedTiles(state, sk, targetCoord);
    if (!inRange) {
      return {
        valid: false,
        reason: "Fora de alcance",
        affectedTiles: [],
        elevModPct: 0,
        facingTag: "frontal",
        facingModPct: 0,
        lightBonus: false,
        knockbacks: [],
        triggersBarrel: false
      };
    }
    if (caster.pa < sk.pa) {
      return {
        valid: false,
        reason: "PA insuficiente",
        affectedTiles,
        elevModPct: 0,
        facingTag: "frontal",
        facingModPct: 0,
        lightBonus: false,
        knockbacks: [],
        triggersBarrel: false
      };
    }
    const casterTile = getUnitTile(state, caster);
    const casterLayerId = casterTile?.layerId || void 0;
    const fromCoord = sk.kind === "dash" ? (() => {
      const lx = targetCoord.x - kbVec(caster.x, caster.y, targetCoord.x, targetCoord.y).x;
      const ly = targetCoord.y - kbVec(caster.x, caster.y, targetCoord.x, targetCoord.y).y;
      const lt = pickStepTile(state, lx, ly, casterTile?.elev ?? 0, casterLayerId);
      return { x: lx, y: ly, layerId: lt?.layerId || void 0 };
    })() : { x: caster.x, y: caster.y, layerId: casterLayerId };
    const primaryUnit = getUnitAt(state, targetCoord.x, targetCoord.y, targetCoord.layerId);
    const triggersBarrel = affectedTiles.some((t) => getProp(state, t.x, t.y, t.layerId) === "barrel-explosive");
    const knockbacks = [];
    if (sk.kb) {
      for (const c of affectedTiles) {
        const u = getUnitAt(state, c.x, c.y, c.layerId);
        if (!u || u.id === caster.id || u.team === caster.team) continue;
        knockbacks.push(predictKnockback(state, fromCoord, u, sk.kb, caster));
      }
    }
    if (sk.kind === "damage" || sk.kind === "dash") {
      if (primaryUnit && primaryUnit.team !== caster.team) {
        const calc = calcSkillDamage(state, caster, primaryUnit, sk, fromCoord);
        return {
          valid: true,
          affectedTiles,
          dmg: calc.dmg,
          elevModPct: calc.elevModPct,
          facingTag: calc.facingTag,
          facingModPct: calc.facingModPct,
          lightBonus: calc.lightBonus,
          knockbacks,
          triggersBarrel
        };
      }
      return {
        valid: triggersBarrel || affectedTiles.some((c) => {
          const u = getUnitAt(state, c.x, c.y, c.layerId);
          return u !== null && u.team !== caster.team;
        }) || affectedTiles.some((c) => {
          const p = getProp(state, c.x, c.y, c.layerId);
          return p === "crate" || p === "barrel";
        }),
        affectedTiles,
        dmg: sk.dmg,
        elevModPct: 0,
        facingTag: "frontal",
        facingModPct: 0,
        lightBonus: false,
        knockbacks,
        triggersBarrel
      };
    }
    if (sk.kind === "heal" || sk.kind === "buff") {
      return {
        valid: sk.selfCastOnly || primaryUnit !== null && primaryUnit.team === caster.team,
        affectedTiles,
        heal: sk.heal,
        shield: sk.shield,
        elevModPct: 0,
        facingTag: "frontal",
        facingModPct: 0,
        lightBonus: false,
        knockbacks: [],
        triggersBarrel: false
      };
    }
    return {
      valid: true,
      affectedTiles: [affectedTiles[0] ?? targetCoord],
      elevModPct: 0,
      facingTag: "frontal",
      facingModPct: 0,
      lightBonus: false,
      knockbacks: [],
      triggersBarrel: false
    };
  }

  // src/core/progression.ts
  var SAVE_KEY = "cronicas-de-juno-save-v1";
  var MAX_SKILL_LEVEL = 3;
  var DEFAULT_HERO_AI_ROLES = {
    h1: "guardian",
    h2: "tactical",
    h3: "support"
  };
  var VALID_AI_ROLES = /* @__PURE__ */ new Set(["aggressive", "tactical", "guardian", "support"]);
  function xpForNextLevel(level) {
    return 100 + Math.max(0, level - 1) * 40;
  }
  function createDefaultSave() {
    const heroes = {};
    for (const heroId of Object.keys(INITIAL_HERO_SKILLS)) {
      heroes[heroId] = {
        level: 1,
        xp: 0,
        skillPoints: 2,
        // 2 core skills at Lv 1 + 2 free points to customize right away!
        skills: { ...INITIAL_HERO_SKILLS[heroId] },
        aiRole: DEFAULT_HERO_AI_ROLES[heroId] ?? "tactical"
      };
    }
    return {
      version: 1,
      completedStages: [],
      heroes
    };
  }
  function loadSave() {
    try {
      if (typeof localStorage === "undefined") return createDefaultSave();
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return createDefaultSave();
      const parsed = JSON.parse(raw);
      if (!parsed || parsed.version !== 1 || !parsed.heroes) return createDefaultSave();
      const base = createDefaultSave();
      for (const heroId of Object.keys(base.heroes)) {
        const saved = parsed.heroes[heroId];
        if (!saved) continue;
        base.heroes[heroId] = {
          level: Math.max(1, Math.floor(saved.level || 1)),
          xp: Math.max(0, Math.floor(saved.xp || 0)),
          skillPoints: Math.max(0, Math.floor(saved.skillPoints || 0)),
          skills: { ...base.heroes[heroId].skills },
          aiRole: saved.aiRole && VALID_AI_ROLES.has(saved.aiRole) ? saved.aiRole : DEFAULT_HERO_AI_ROLES[heroId] ?? "tactical"
        };
        for (const skId of Object.keys(base.heroes[heroId].skills)) {
          const lvl = saved.skills?.[skId];
          if (typeof lvl === "number") {
            base.heroes[heroId].skills[skId] = Math.max(0, Math.min(MAX_SKILL_LEVEL, Math.floor(lvl)));
          }
        }
      }
      base.completedStages = Array.isArray(parsed.completedStages) ? [...parsed.completedStages] : [];
      return base;
    } catch {
      return createDefaultSave();
    }
  }
  function persistSave(save) {
    try {
      if (typeof localStorage === "undefined") return;
      localStorage.setItem(SAVE_KEY, JSON.stringify(save));
    } catch {
    }
  }
  function resetSave() {
    const fresh = createDefaultSave();
    persistSave(fresh);
    return fresh;
  }
  function setHeroAIRole(save, heroId, role) {
    const hp = save.heroes[heroId];
    if (!hp || !VALID_AI_ROLES.has(role)) return false;
    hp.aiRole = role;
    persistSave(save);
    return true;
  }
  function upgradeHeroSkill(save, heroId, skillId) {
    const hp = save.heroes[heroId];
    if (!hp || hp.skillPoints <= 0) return false;
    const cur = hp.skills[skillId];
    if (cur === void 0 || cur >= MAX_SKILL_LEVEL) return false;
    hp.skills[skillId] = cur + 1;
    hp.skillPoints--;
    persistSave(save);
    return true;
  }
  function awardHeroXp(hp, amount) {
    let levelsGained = 0;
    hp.xp += Math.max(0, Math.round(amount));
    while (hp.xp >= xpForNextLevel(hp.level)) {
      hp.xp -= xpForNextLevel(hp.level);
      hp.level++;
      hp.skillPoints++;
      levelsGained++;
    }
    return { levelsGained, newLevel: hp.level };
  }

  // src/core/combat.ts
  function createInitialState(stage, save) {
    if (stage.layers && stage.layers.length > 0) {
      syncElevMapFromLayers(stage);
    }
    const units = stage.spawns.map((s) => {
      const heroProg = s.team === "hero" ? save?.heroes[s.id] : void 0;
      const level = heroProg?.level ?? s.lvl;
      const hpBonus = heroProg ? Math.max(0, level - 1) * 10 : 0;
      const skillLevels = {};
      if (s.team === "hero" && heroProg) {
        for (const [sid, sl] of Object.entries(heroProg.skills)) {
          skillLevels[sid] = sl;
        }
      } else {
        for (const sid of s.skills) skillLevels[sid] = 1;
        if (s.passiveId) skillLevels[s.passiveId] = 1;
      }
      const activeSkills = s.skills.filter((sid) => (skillLevels[sid] ?? 0) >= 1);
      const spawnTile = resolveStageTile(stage, s.x, s.y, s.layerId);
      const resolvedLayerId = spawnTile?.layerId || void 0;
      return {
        id: s.id,
        name: s.name,
        lvl: level,
        xp: heroProg?.xp ?? 0,
        team: s.team,
        role: s.role,
        emblem: s.emblem,
        emblemBg: s.emblemBg,
        sprite: s.sprite,
        x: s.x,
        y: s.y,
        layerId: resolvedLayerId,
        facing: s.facing,
        hp: s.maxHp + hpBonus,
        maxHp: s.maxHp + hpBonus,
        pa: s.maxPa,
        maxPa: s.maxPa,
        pm: s.maxPm,
        maxPm: s.maxPm,
        spd: s.spd,
        jump: s.jump,
        flying: s.flying,
        isBoss: s.isBoss,
        aiRole: s.team === "hero" ? heroProg?.aiRole ?? DEFAULT_HERO_AI_ROLES[s.id] ?? "tactical" : void 0,
        skills: activeSkills,
        passiveId: s.passiveId,
        skillLevels,
        alive: true,
        falling: false,
        statuses: { burn: 0, vulnerable: 0, shield: 0, bonusPm: 0 }
      };
    });
    const turnOrder = units.slice().sort((a, b) => b.spd - a.spd || (a.team === "hero" ? -1 : 1)).map((u) => u.id);
    return {
      stage,
      gridSize: stage.gridSize,
      elevMap: stage.elevMap.map((row) => row.slice()),
      props: { ...stage.props },
      units,
      turnOrder,
      activeIdx: 0,
      turnNumber: 1,
      fallKills: 0,
      collisionDamageTotal: 0,
      barrelExplosions: 0,
      xpEarnedThisBattle: {},
      levelsGainedThisBattle: {},
      undoStack: [],
      ended: false,
      winner: null
    };
  }
  function grantXp(state, unit, amount, events, save) {
    if (!unit || unit.team !== "hero" || amount <= 0) return;
    state.xpEarnedThisBattle[unit.id] = (state.xpEarnedThisBattle[unit.id] ?? 0) + amount;
    if (save?.heroes[unit.id]) {
      const hp = save.heroes[unit.id];
      const res = awardHeroXp(hp, amount);
      unit.lvl = res.newLevel;
      unit.xp = hp.xp;
      if (res.levelsGained > 0) {
        unit.maxHp += res.levelsGained * 10;
        unit.hp = Math.min(unit.maxHp, unit.hp + res.levelsGained * 10);
        state.levelsGainedThisBattle[unit.id] = (state.levelsGainedThisBattle[unit.id] ?? 0) + res.levelsGained;
      }
      persistSave(save);
      events.push({
        type: "xp",
        unitId: unit.id,
        amount,
        newLevel: unit.lvl,
        leveledUp: res.levelsGained > 0,
        at: { x: unit.x, y: unit.y, layerId: unit.layerId }
      });
    } else {
      events.push({
        type: "xp",
        unitId: unit.id,
        amount,
        newLevel: unit.lvl,
        leveledUp: false,
        at: { x: unit.x, y: unit.y, layerId: unit.layerId }
      });
    }
  }
  function applyDamage(state, target, rawAmount, color, events, tag, attacker, save) {
    if (!target.alive || target.falling) return false;
    let dmg = Math.max(0, Math.round(rawAmount));
    let absorbed = 0;
    if (target.statuses.shield > 0) {
      absorbed = Math.min(target.statuses.shield, dmg);
      target.statuses.shield -= absorbed;
      dmg -= absorbed;
    }
    target.hp = Math.max(0, target.hp - dmg);
    events.push({
      type: "damage",
      unitId: target.id,
      amount: dmg,
      absorbed,
      at: { x: target.x, y: target.y, layerId: target.layerId },
      color,
      tag
    });
    if (target.hp <= 0) {
      target.alive = false;
      events.push({ type: "death", unitId: target.id, at: { x: target.x, y: target.y, layerId: target.layerId }, ringout: false });
      if (attacker && attacker.team === "hero" && target.team === "enemy") {
        grantXp(state, attacker, target.isBoss ? 68 : 42, events, save);
      }
      return true;
    }
    return false;
  }
  function checkBattleEnd(state, events, save) {
    if (state.ended) return state.winner;
    const heroesAlive = state.units.some((u) => u.team === "hero" && u.alive && !u.falling);
    const enemiesAlive = state.units.some((u) => u.team === "enemy" && u.alive && !u.falling);
    if (!enemiesAlive) {
      state.ended = true;
      state.winner = "hero";
      if (save && !save.completedStages.includes(state.stage.id)) {
        save.completedStages.push(state.stage.id);
      }
      for (const h of state.units.filter((u) => u.team === "hero")) {
        grantXp(state, h, 90, events, save);
      }
      if (save) persistSave(save);
      events.push({ type: "end", winner: "hero" });
      return "hero";
    }
    if (!heroesAlive) {
      state.ended = true;
      state.winner = "enemy";
      events.push({ type: "end", winner: "enemy" });
      return "enemy";
    }
    return null;
  }
  function startActiveTurn(state, save) {
    const events = [];
    if (checkBattleEnd(state, events, save)) return events;
    for (let i = 0; i < state.turnOrder.length; i++) {
      const candidate = getActiveUnit(state);
      if (candidate && candidate.alive && !candidate.falling) break;
      state.activeIdx = (state.activeIdx + 1) % state.turnOrder.length;
      if (state.activeIdx === 0) state.turnNumber++;
    }
    const u = getActiveUnit(state);
    if (!u || !u.alive) return events;
    u.pa = u.maxPa;
    u.pm = u.maxPm + u.statuses.bonusPm;
    u.statuses.bonusPm = 0;
    u.statuses.shield = 0;
    state.undoStack = [];
    events.push({ type: "turn-start", unitId: u.id, turnNumber: state.turnNumber });
    const knightPass = getPassiveSpec(u, "baluarte_juno");
    if (knightPass?.turnStartShield) {
      u.statuses.shield += knightPass.turnStartShield;
      events.push({ type: "shield", unitId: u.id, amount: knightPass.turnStartShield, at: { x: u.x, y: u.y, layerId: u.layerId } });
    }
    const auraPass = getPassiveSpec(u, "aura_celestial");
    if (auraPass?.auraHeal) {
      for (const ally of state.units) {
        if (!ally.alive || ally.falling || ally.team !== u.team) continue;
        if (distM(u.x, u.y, ally.x, ally.y) <= 2) {
          if (ally.hp < ally.maxHp) {
            const amt = Math.min(auraPass.auraHeal, ally.maxHp - ally.hp);
            ally.hp += amt;
            events.push({ type: "heal", unitId: ally.id, amount: amt, at: { x: ally.x, y: ally.y, layerId: ally.layerId } });
          }
          if (auraPass.auraShield) {
            ally.statuses.shield += auraPass.auraShield;
            events.push({ type: "shield", unitId: ally.id, amount: auraPass.auraShield, at: { x: ally.x, y: ally.y, layerId: ally.layerId } });
          }
        }
      }
    }
    if (u.statuses.burn > 0) {
      u.statuses.burn--;
      applyDamage(state, u, 8, "#fb923c", events, "QUEIMADURA", null, save);
      if (checkBattleEnd(state, events, save)) return events;
    }
    if (u.statuses.vulnerable > 0) {
      u.statuses.vulnerable--;
    }
    const uTile = getUnitTile(state, u);
    const nearShrine = getProp(state, u.x, u.y, u.layerId) === "shrine" || getCrossNeighbors(state, { x: u.x, y: u.y }).some((c) => {
      const nt = pickStepTile(state, c.x, c.y, uTile?.elev ?? 0, u.layerId);
      return nt ? getProp(state, nt.x, nt.y, nt.layerId || void 0) === "shrine" : false;
    });
    if (nearShrine && u.alive && u.hp < u.maxHp) {
      const amt = Math.min(12, u.maxHp - u.hp);
      u.hp += amt;
      events.push({ type: "heal", unitId: u.id, amount: amt, at: { x: u.x, y: u.y, layerId: u.layerId } });
    }
    return events;
  }
  function advanceTurn(state, save) {
    if (state.ended) return [];
    state.undoStack = [];
    state.activeIdx = (state.activeIdx + 1) % state.turnOrder.length;
    if (state.activeIdx === 0) state.turnNumber++;
    return startActiveTurn(state, save);
  }
  function moveActiveUnit(state, target) {
    const events = [];
    const u = getActiveUnit(state);
    if (!u || !u.alive || state.ended) return events;
    const node = getReachable(state, u).find(
      (n) => n.x === target.x && n.y === target.y && (!target.layerId || n.layerId === target.layerId)
    );
    if (!node) return events;
    state.undoStack.push({ x: u.x, y: u.y, layerId: u.layerId, pm: u.pm, facing: u.facing });
    const lastStep = node.path[node.path.length - 2] ?? { x: u.x, y: u.y };
    u.facing = vecToDir(target.x - lastStep.x, target.y - lastStep.y, u.facing);
    u.x = node.x;
    u.y = node.y;
    u.layerId = node.layerId;
    u.pm = Math.max(0, u.pm - node.cost);
    events.push({ type: "move", unitId: u.id, path: node.path, facing: u.facing });
    return events;
  }
  function undoLastMove(state) {
    const events = [];
    const u = getActiveUnit(state);
    if (!u || !u.alive || state.ended) return events;
    const snap = state.undoStack.pop();
    if (!snap) return events;
    u.x = snap.x;
    u.y = snap.y;
    u.layerId = snap.layerId;
    u.pm = snap.pm;
    u.facing = snap.facing;
    events.push({ type: "undo", unitId: u.id, to: { x: u.x, y: u.y, layerId: u.layerId }, facing: u.facing });
    return events;
  }
  function triggerBarrelExplosion(state, origin, events, sourceTeam, visitedBarrels, caster, save) {
    const found = getLayerProp(state.props, state.stage, origin.x, origin.y, origin.layerId);
    if (!found || found.prop !== "barrel-explosive") return;
    if (visitedBarrels.has(found.key)) return;
    visitedBarrels.add(found.key);
    const originTile = getTileAt(state, origin.x, origin.y, origin.layerId);
    const originRef = {
      x: origin.x,
      y: origin.y,
      layerId: (originTile?.layerId ?? origin.layerId) || void 0
    };
    delete state.props[found.key];
    state.barrelExplosions++;
    events.push({ type: "barrel-explode", at: { ...originRef } });
    events.push({ type: "prop-destroy", at: { ...originRef }, prop: "barrel-explosive" });
    if (caster && sourceTeam === "hero") grantXp(state, caster, 18, events, save);
    const blast = [originRef];
    for (const n of getCrossNeighbors(state, originRef)) {
      const nt = pickStepTile(state, n.x, n.y, originTile?.elev ?? 0, originRef.layerId);
      if (nt) blast.push({ x: nt.x, y: nt.y, layerId: nt.layerId || void 0 });
    }
    const pushedTargets = [];
    for (const c of blast) {
      const propMatch = getLayerProp(state.props, state.stage, c.x, c.y, c.layerId);
      if (propMatch?.prop === "barrel-explosive" && !visitedBarrels.has(propMatch.key)) {
        triggerBarrelExplosion(state, c, events, sourceTeam, visitedBarrels, caster, save);
        continue;
      }
      if (propMatch && DESTRUCTIBLE_PROPS.has(propMatch.prop)) {
        delete state.props[propMatch.key];
        events.push({ type: "prop-destroy", at: { ...c }, prop: propMatch.prop });
      }
      const u = getUnitAt(state, c.x, c.y, c.layerId);
      if (u) {
        applyDamage(state, u, 28, "#fb923c", events, "EXPLOS\xC3O", caster, save);
        if (u.alive) {
          u.statuses.burn = Math.max(u.statuses.burn, 2);
          events.push({ type: "status", unitId: u.id, status: "burn", label: "QUEIMANDO", at: { x: u.x, y: u.y, layerId: u.layerId } });
          pushedTargets.push(u);
        }
      }
    }
    for (const u of pushedTargets) {
      if (!u.alive || u.falling) continue;
      if (u.x === originRef.x && u.y === originRef.y && (!originRef.layerId || u.layerId === originRef.layerId)) continue;
      applyKnockback(state, originRef, u, 1, events, sourceTeam, visitedBarrels, caster, save);
    }
  }
  function applyKnockback(state, origin, target, amount, events, sourceTeam, visitedBarrels = /* @__PURE__ */ new Set(), caster, save) {
    if (!target.alive || target.falling) return false;
    const pv = predictKnockback(state, origin, target, amount, caster);
    if (pv.outcome === "ringout") {
      target.x = pv.to.x;
      target.y = pv.to.y;
      target.hp = 0;
      target.falling = true;
      target.alive = false;
      state.fallKills++;
      events.push({ type: "ringout", unitId: target.id, at: { ...pv.to } });
      events.push({ type: "death", unitId: target.id, at: { ...pv.to }, ringout: true });
      if (caster && sourceTeam === "hero" && target.team === "enemy") {
        grantXp(state, caster, target.isBoss ? 90 : 65, events, save);
      }
      return true;
    }
    if (pv.outcome === "barrel-boom") {
      const dir = kbVec(origin.x, origin.y, target.x, target.y);
      const stopX = pv.to.x - dir.x;
      const stopY = pv.to.y - dir.y;
      const stopTile = pickStepTile(state, stopX, stopY, pv.destElev >= 0 ? pv.destElev : 0, target.layerId);
      if ((stopX !== target.x || stopY !== target.y) && stopTile) {
        target.x = stopX;
        target.y = stopY;
        target.layerId = stopTile.layerId || void 0;
      }
      triggerBarrelExplosion(state, pv.to, events, sourceTeam, visitedBarrels, caster, save);
      if (target.alive) {
        applyDamage(state, target, pv.collisionDmg, "#fde047", events, "COLIS\xC3O", caster, save);
        state.collisionDamageTotal += pv.collisionDmg;
      }
      return false;
    }
    if (pv.outcome === "collision-unit") {
      const dir = kbVec(origin.x, origin.y, target.x, target.y);
      const stopX = pv.to.x - dir.x;
      const stopY = pv.to.y - dir.y;
      const stopTile = pickStepTile(state, stopX, stopY, pv.destElev >= 0 ? pv.destElev : 0, target.layerId);
      const stopLayerId = stopTile?.layerId || void 0;
      if ((stopX !== target.x || stopY !== target.y) && stopTile && !getUnitAt(state, stopX, stopY, stopLayerId)) {
        const from2 = { x: target.x, y: target.y, layerId: target.layerId };
        target.x = stopX;
        target.y = stopY;
        target.layerId = stopLayerId;
        events.push({ type: "push", unitId: target.id, from: from2, to: { x: stopX, y: stopY, layerId: stopLayerId }, kind: "slide" });
      }
      const blocker = pv.blockerId ? getUnitById(state, pv.blockerId) : null;
      events.push({ type: "collision", unitId: target.id, blockerId: pv.blockerId, amount: pv.collisionDmg, at: { ...pv.to } });
      applyDamage(state, target, pv.collisionDmg, "#fde047", events, "COLIS\xC3O", caster, save);
      state.collisionDamageTotal += pv.collisionDmg;
      if (blocker && blocker.alive) {
        applyDamage(state, blocker, pv.collisionDmg, "#fde047", events, "COLIS\xC3O", caster, save);
        state.collisionDamageTotal += pv.collisionDmg;
      }
      if (caster && sourceTeam === "hero") grantXp(state, caster, 12, events, save);
      return false;
    }
    if (pv.outcome === "collision-prop") {
      const dir = kbVec(origin.x, origin.y, target.x, target.y);
      const stopX = pv.to.x - dir.x;
      const stopY = pv.to.y - dir.y;
      const stopTile = pickStepTile(state, stopX, stopY, pv.destElev >= 0 ? pv.destElev : 0, target.layerId);
      const stopLayerId = stopTile?.layerId || void 0;
      if ((stopX !== target.x || stopY !== target.y) && stopTile && !getUnitAt(state, stopX, stopY, stopLayerId)) {
        const from2 = { x: target.x, y: target.y, layerId: target.layerId };
        target.x = stopX;
        target.y = stopY;
        target.layerId = stopLayerId;
        events.push({ type: "push", unitId: target.id, from: from2, to: { x: stopX, y: stopY, layerId: stopLayerId }, kind: "slide" });
      }
      events.push({ type: "collision", unitId: target.id, amount: pv.collisionDmg, at: { ...pv.to } });
      applyDamage(state, target, pv.collisionDmg, "#fde047", events, "COLIS\xC3O", caster, save);
      state.collisionDamageTotal += pv.collisionDmg;
      if (pv.propType === "crate" || pv.propType === "barrel") {
        const propMatch = getLayerProp(state.props, state.stage, pv.to.x, pv.to.y, pv.to.layerId);
        if (propMatch) {
          delete state.props[propMatch.key];
          events.push({ type: "prop-destroy", at: { ...pv.to }, prop: pv.propType });
        }
      }
      if (caster && sourceTeam === "hero") grantXp(state, caster, 12, events, save);
      return false;
    }
    const from = { x: target.x, y: target.y, layerId: target.layerId };
    target.x = pv.to.x;
    target.y = pv.to.y;
    target.layerId = pv.to.layerId;
    if (pv.outcome === "fall-drop") {
      events.push({ type: "push", unitId: target.id, from, to: { ...pv.to }, kind: "drop" });
      applyDamage(state, target, pv.fallDmg, "#fb923c", events, "QUEDA", caster, save);
      if (caster && sourceTeam === "hero") grantXp(state, caster, 12, events, save);
      return false;
    }
    events.push({ type: "push", unitId: target.id, from, to: { ...pv.to }, kind: "slide" });
    return false;
  }
  function executeSkill(state, caster, sk, targetCoord, save) {
    const events = [];
    if (state.ended || !caster.alive || caster.falling) return events;
    const validTiles = getSkillTiles(state, caster, sk);
    const matched = validTiles.find(
      (t) => t.x === targetCoord.x && t.y === targetCoord.y && (!targetCoord.layerId || t.layerId === targetCoord.layerId)
    );
    if (!matched) return events;
    if (caster.pa < sk.pa) return events;
    const resolvedTarget = { x: matched.x, y: matched.y, layerId: matched.layerId };
    const casterTile = getUnitTile(state, caster);
    caster.pa -= sk.pa;
    state.undoStack = [];
    caster.facing = vecToDir(resolvedTarget.x - caster.x, resolvedTarget.y - caster.y, caster.facing);
    events.push({
      type: "attack",
      casterId: caster.id,
      skillId: sk.id,
      targetCoord: { ...resolvedTarget },
      color: sk.color
    });
    if (sk.kind === "leap") {
      const path = [{ x: caster.x, y: caster.y, layerId: caster.layerId }, { ...resolvedTarget }];
      caster.x = resolvedTarget.x;
      caster.y = resolvedTarget.y;
      caster.layerId = resolvedTarget.layerId;
      events.push({ type: "move", unitId: caster.id, path, facing: caster.facing });
      if (sk.shield) {
        caster.statuses.shield += sk.shield;
        events.push({ type: "shield", unitId: caster.id, amount: sk.shield, at: { x: caster.x, y: caster.y, layerId: caster.layerId } });
      }
      if (sk.grantPm) {
        caster.pm += sk.grantPm;
        events.push({ type: "status", unitId: caster.id, status: "pm", label: `+${sk.grantPm} PM`, at: { x: caster.x, y: caster.y, layerId: caster.layerId } });
      }
      grantXp(state, caster, 12, events, save);
      return events;
    }
    let attackOrigin = { x: caster.x, y: caster.y, layerId: casterTile?.layerId || void 0 };
    if (sk.kind === "dash") {
      const dir = kbVec(caster.x, caster.y, resolvedTarget.x, resolvedTarget.y);
      const landX = resolvedTarget.x - dir.x;
      const landY = resolvedTarget.y - dir.y;
      if (landX !== caster.x || landY !== caster.y) {
        const landTile = pickStepTile(state, landX, landY, casterTile?.elev ?? 0, caster.layerId);
        const landLayerId = landTile?.layerId || void 0;
        const path = [
          { x: caster.x, y: caster.y, layerId: caster.layerId },
          { x: landX, y: landY, layerId: landLayerId }
        ];
        caster.x = landX;
        caster.y = landY;
        caster.layerId = landLayerId;
        events.push({ type: "move", unitId: caster.id, path, facing: caster.facing });
      }
      attackOrigin = { x: caster.x, y: caster.y, layerId: caster.layerId };
    }
    const affected = getAffectedTiles(state, sk, resolvedTarget);
    if (sk.kind === "heal" || sk.kind === "buff") {
      let acted = false;
      for (const c of affected) {
        const ally = getUnitAt(state, c.x, c.y, c.layerId);
        if (!ally || ally.team !== caster.team) continue;
        acted = true;
        if (sk.heal) {
          const amt = Math.min(sk.heal, ally.maxHp - ally.hp);
          ally.hp = Math.min(ally.maxHp, ally.hp + sk.heal);
          events.push({ type: "heal", unitId: ally.id, amount: amt || sk.heal, at: { x: ally.x, y: ally.y, layerId: ally.layerId } });
        }
        if (sk.cleanseBurn && ally.statuses.burn > 0) {
          ally.statuses.burn = 0;
          events.push({ type: "status", unitId: ally.id, status: "cleanse", label: "PURIFICADO", at: { x: ally.x, y: ally.y, layerId: ally.layerId } });
        }
        if (sk.shield) {
          ally.statuses.shield += sk.shield;
          events.push({ type: "shield", unitId: ally.id, amount: sk.shield, at: { x: ally.x, y: ally.y, layerId: ally.layerId } });
        }
        if (sk.grantPm) {
          ally.pm += sk.grantPm;
          events.push({ type: "status", unitId: ally.id, status: "pm", label: `+${sk.grantPm} PM`, at: { x: ally.x, y: ally.y, layerId: ally.layerId } });
        }
      }
      if (acted) grantXp(state, caster, 18, events, save);
      return events;
    }
    const visitedBarrels = /* @__PURE__ */ new Set();
    const knockTargets = [];
    let hitAny = false;
    for (const c of affected) {
      const target = getUnitAt(state, c.x, c.y, c.layerId);
      if (target && target.id !== caster.id && target.team !== caster.team) {
        hitAny = true;
        const calc = calcSkillDamage(state, caster, target, sk, attackOrigin);
        const tags = [];
        if (calc.elevModPct > 0) tags.push("ALTURA\u2191");
        if (calc.facingTag === "backstab") tags.push("COSTAS!");
        else if (calc.facingTag === "flank") tags.push("FLANCO");
        if (calc.lightBonus) tags.push("LUZ\u2605");
        applyDamage(state, target, calc.dmg, sk.color, events, tags.join(" "), caster, save);
        if (target.alive && sk.appliesVulnerable) {
          target.statuses.vulnerable = Math.max(target.statuses.vulnerable, sk.appliesVulnerable);
          events.push({
            type: "status",
            unitId: target.id,
            status: "vulnerable",
            label: "VULNER\xC1VEL",
            at: { x: target.x, y: target.y, layerId: target.layerId }
          });
        }
        if (target.alive && sk.appliesBurn) {
          target.statuses.burn = Math.max(target.statuses.burn, sk.appliesBurn);
          events.push({
            type: "status",
            unitId: target.id,
            status: "burn",
            label: "QUEIMANDO",
            at: { x: target.x, y: target.y, layerId: target.layerId }
          });
        }
        if (target.alive && sk.kb) {
          knockTargets.push(target);
        }
      }
    }
    if (hitAny) grantXp(state, caster, 18, events, save);
    for (const c of affected) {
      const propMatch = getLayerProp(state.props, state.stage, c.x, c.y, c.layerId);
      if (!propMatch) continue;
      if (propMatch.prop === "barrel-explosive") {
        triggerBarrelExplosion(state, c, events, caster.team, visitedBarrels, caster, save);
      } else if (propMatch.prop === "crate" || propMatch.prop === "barrel") {
        delete state.props[propMatch.key];
        events.push({ type: "prop-destroy", at: { ...c }, prop: propMatch.prop });
      }
    }
    for (const kt of knockTargets) {
      if (!kt.alive || kt.falling) continue;
      applyKnockback(state, attackOrigin, kt, sk.kb, events, caster.team, visitedBarrels, caster, save);
    }
    checkBattleEnd(state, events, save);
    return events;
  }
  function finishFallingUnit(state, unitId) {
    const u = getUnitById(state, unitId);
    if (u) u.falling = false;
  }
  function getBossUnit(state) {
    return state.units.find((u) => u.alive && !u.falling && u.team === "enemy" && u.isBoss) ?? null;
  }
  function getUpcomingTurnOrder(state, count = 6) {
    const out = [];
    if (state.turnOrder.length === 0) return out;
    let idx = state.activeIdx;
    let guard = 0;
    while (out.length < count && guard < state.turnOrder.length * count) {
      guard++;
      const u = getUnitById(state, state.turnOrder[idx]);
      if (u && u.alive && !u.falling) out.push(u);
      idx = (idx + 1) % state.turnOrder.length;
    }
    return out;
  }

  // src/core/ai.ts
  var ROLE_WEIGHTS = {
    aggressive: {
      elevWeight: 2,
      distPull: 3.8,
      allyProximity: 0,
      dmgMult: 1.55,
      killBonus: 78,
      backstabBonus: 20,
      highGroundDmgBonus: 12,
      ringoutBonus: 190,
      barrelBonus: 42,
      healThreshold: 0.35,
      healMult: 0.95,
      healCritBonus: 20,
      buffHpThreshold: 0.4,
      buffScore: 16,
      peelKbBonus: 0
    },
    tactical: {
      elevWeight: 6.5,
      distPull: 2.2,
      preferRangeBand: [2, 4],
      allyProximity: 1,
      dmgMult: 1.2,
      killBonus: 60,
      backstabBonus: 26,
      highGroundDmgBonus: 22,
      ringoutBonus: 185,
      barrelBonus: 44,
      healThreshold: 0.72,
      healMult: 1.5,
      healCritBonus: 35,
      buffHpThreshold: 0.65,
      buffScore: 26,
      peelKbBonus: 8
    },
    guardian: {
      elevWeight: 2.5,
      distPull: 2.8,
      allyProximity: 4.5,
      dmgMult: 1.05,
      killBonus: 50,
      backstabBonus: 12,
      highGroundDmgBonus: 10,
      ringoutBonus: 165,
      barrelBonus: 26,
      healThreshold: 0.7,
      healMult: 1.4,
      healCritBonus: 30,
      buffHpThreshold: 0.98,
      buffScore: 58,
      peelKbBonus: 22
    },
    support: {
      elevWeight: 4.2,
      distPull: 0.4,
      preferRangeBand: [3, 5],
      allyProximity: 3.6,
      dmgMult: 0.85,
      killBonus: 40,
      backstabBonus: 10,
      highGroundDmgBonus: 10,
      ringoutBonus: 145,
      barrelBonus: 22,
      healThreshold: 0.92,
      healMult: 2.35,
      healCritBonus: 72,
      buffHpThreshold: 0.95,
      buffScore: 48,
      peelKbBonus: 14
    }
  };
  function chooseBestAction(state, u, skillsMap) {
    const foes = state.units.filter((f) => f.team !== u.team && f.alive && !f.falling);
    if (foes.length === 0) return {};
    const allies = state.units.filter((a) => a.team === u.team && a.id !== u.id && a.alive && !a.falling);
    const role = u.team === "hero" ? u.aiRole ?? "tactical" : "aggressive";
    const w = ROLE_WEIGHTS[role];
    const moveCandidates = [
      null,
      ...getReachable(state, u).map((n) => ({ x: n.x, y: n.y, layerId: n.layerId }))
    ];
    const skillList = u.skills.map((id) => getUnitSkill(u, id, skillsMap)).filter((s) => s !== null).filter((s) => !s.isPassive && s.pa <= u.pa && s.kind !== "leap");
    const isRangedUnit = skillList.some((s) => s.kind === "damage" && s.maxRange >= 3);
    const woundedAllyNearby = allies.some((a) => a.hp < a.maxHp * 0.65);
    let bestScore = -99999;
    let best = {};
    for (const pos of moveCandidates) {
      const oldX = u.x;
      const oldY = u.y;
      const oldLayerId = u.layerId;
      if (pos) {
        u.x = pos.x;
        u.y = pos.y;
        u.layerId = pos.layerId;
      }
      const myElev = getUnitElev(state, u);
      const nearestFoeDist = Math.min(...foes.map((f) => distM(u.x, u.y, f.x, f.y)));
      let distScore = -nearestFoeDist * w.distPull;
      if (w.preferRangeBand && (isRangedUnit || role === "support")) {
        const [minD, maxD] = w.preferRangeBand;
        if (nearestFoeDist < minD) distScore = -(minD - nearestFoeDist) * 5.2;
        else if (nearestFoeDist > maxD) distScore = -(nearestFoeDist - maxD) * 2.4;
        else distScore = 6;
      }
      let allyScore = 0;
      if (allies.length > 0 && w.allyProximity > 0) {
        const nearestAllyDist = Math.min(...allies.map((a) => distM(u.x, u.y, a.x, a.y)));
        allyScore = nearestAllyDist <= 2 ? w.allyProximity * 2.2 : nearestAllyDist <= 3 ? w.allyProximity : 0;
        if (role === "guardian" && woundedAllyNearby) {
          const wounded = allies.filter((a) => a.hp < a.maxHp * 0.65);
          const wDist = Math.min(...wounded.map((a) => distM(u.x, u.y, a.x, a.y)));
          allyScore += Math.max(0, 4 - wDist) * 3.5;
        }
      }
      const basePosScore = myElev * w.elevWeight + distScore + allyScore;
      if (basePosScore > bestScore) {
        bestScore = basePosScore;
        best = pos ? { moveTo: pos } : {};
      }
      for (const sk of skillList) {
        const tiles = getSkillTiles(state, u, sk);
        for (const tc of tiles) {
          const pv = previewSkill(state, u, sk, tc);
          if (!pv.valid) continue;
          let score = basePosScore;
          if (sk.kind === "heal") {
            const ally = getUnitAt(state, tc.x, tc.y, tc.layerId);
            if (ally && ally.team === u.team && ally.hp < ally.maxHp * w.healThreshold) {
              const missing = ally.maxHp - ally.hp;
              score += Math.min(missing, sk.heal ?? 0) * w.healMult + (ally.hp < ally.maxHp * 0.5 ? w.healCritBonus : 0);
            } else {
              continue;
            }
          } else if (sk.kind === "buff") {
            const hasAllyTarget = pv.affectedTiles.some((t) => {
              const a = getUnitAt(state, t.x, t.y, t.layerId);
              return a && a.team === u.team && a.id !== u.id;
            });
            const wantShield = u.hp < u.maxHp * w.buffHpThreshold || role === "guardian" && u.statuses.shield < 12 || role === "support" && hasAllyTarget;
            if (wantShield && sk.shield) score += w.buffScore + (hasAllyTarget ? 18 : 0);
            else continue;
          } else {
            let hitAnyFoe = false;
            for (const tile of pv.affectedTiles) {
              const occ = getUnitAt(state, tile.x, tile.y, tile.layerId);
              if (!occ) continue;
              if (occ.team !== u.team) {
                hitAnyFoe = true;
                const estDmg = pv.dmg ?? sk.dmg ?? 0;
                score += estDmg * w.dmgMult;
                if (estDmg >= occ.hp) score += w.killBonus;
                if (pv.facingTag === "backstab") score += w.backstabBonus;
                if (pv.elevModPct > 0) score += w.highGroundDmgBonus;
                if (pv.lightBonus) score += 14;
              } else {
                score -= 55;
              }
            }
            if (pv.triggersBarrel) score += w.barrelBonus;
            for (const kb of pv.knockbacks) {
              if (kb.outcome === "ringout") score += w.ringoutBonus;
              else if (kb.outcome === "barrel-boom") score += 78;
              else if (kb.outcome === "collision-unit" || kb.outcome === "collision-prop") score += 26 + w.peelKbBonus;
              else if (kb.outcome === "fall-drop") score += 28 + w.peelKbBonus;
              else if (kb.outcome === "slide" && woundedAllyNearby) score += w.peelKbBonus;
            }
            if (!hitAnyFoe && !pv.triggersBarrel) continue;
          }
          if (score > bestScore) {
            bestScore = score;
            best = {
              moveTo: pos ?? void 0,
              skill: sk,
              targetCoord: tc
            };
          }
        }
      }
      u.x = oldX;
      u.y = oldY;
      u.layerId = oldLayerId;
    }
    return best;
  }

  // src/core/engine.ts
  var TacticalEngine = class {
    constructor(stage, skills, save) {
      __publicField(this, "state");
      __publicField(this, "save");
      __publicField(this, "skills");
      this.skills = skills;
      this.save = save ?? createDefaultSave();
      this.state = createInitialState(stage, this.save);
    }
    loadStage(stage) {
      this.state = createInitialState(stage, this.save);
      return startActiveTurn(this.state, this.save);
    }
    replaceSave(save) {
      this.save = save;
    }
    upgradeSkill(heroId, skillId) {
      return upgradeHeroSkill(this.save, heroId, skillId);
    }
    setAIRole(heroId, role) {
      const ok = setHeroAIRole(this.save, heroId, role);
      if (ok) {
        const unit = this.state.units.find((u) => u.id === heroId);
        if (unit) unit.aiRole = role;
      }
      return ok;
    }
    getActive() {
      return getActiveUnit(this.state);
    }
    getUnitAt(x, y, layerId) {
      return getUnitAt(this.state, x, y, layerId);
    }
    getElev(x, y, layerId) {
      return getElev(this.state, x, y, layerId);
    }
    getTerrain(x, y, layerId) {
      return getTerrain(this.state, x, y, layerId);
    }
    getProp(x, y, layerId) {
      return getProp(this.state, x, y, layerId);
    }
    getSkillDef(id) {
      return this.skills[id] ?? null;
    }
    getActiveSkill(id) {
      const u = this.getActive();
      if (!u) return null;
      return getUnitSkill(u, id, this.skills);
    }
    getReachableForActive() {
      const u = this.getActive();
      if (!u || !u.alive || this.state.ended) return [];
      return getReachable(this.state, u);
    }
    getSkillTilesForActive(skillId) {
      const u = this.getActive();
      if (!u || this.state.ended) return [];
      const sk = getUnitSkill(u, skillId, this.skills);
      if (!sk) return [];
      return getSkillTiles(this.state, u, sk);
    }
    preview(skillId, target) {
      const u = this.getActive();
      if (!u) return null;
      const sk = getUnitSkill(u, skillId, this.skills);
      if (!sk) return null;
      return previewSkill(this.state, u, sk, target);
    }
    canUndoMove() {
      return this.state.undoStack.length > 0 && !this.state.ended;
    }
    moveActive(target) {
      return moveActiveUnit(this.state, target);
    }
    undoMove() {
      return undoLastMove(this.state);
    }
    castSkill(skillId, target) {
      const u = this.getActive();
      if (!u) return [];
      const sk = getUnitSkill(u, skillId, this.skills);
      if (!sk) return [];
      return executeSkill(this.state, u, sk, target, this.save);
    }
    endTurn() {
      return advanceTurn(this.state, this.save);
    }
    decideAI() {
      const u = this.getActive();
      if (!u || !u.alive || this.state.ended) return {};
      return chooseBestAction(this.state, u, this.skills);
    }
    completeFall(unitId) {
      finishFallingUnit(this.state, unitId);
    }
    getBoss() {
      return getBossUnit(this.state);
    }
    getTurnRibbon(count = 6) {
      return getUpcomingTurnOrder(this.state, count);
    }
    getBattleXpSummaries() {
      return this.state.units.filter((u) => u.team === "hero").map((u) => {
        const levelsGained = this.state.levelsGainedThisBattle[u.id] ?? 0;
        return {
          unitId: u.id,
          name: u.name,
          sprite: u.sprite,
          xpGained: this.state.xpEarnedThisBattle[u.id] ?? 0,
          levelsGained,
          newLevel: this.save.heroes[u.id]?.level ?? u.lvl,
          skillPointsEarned: levelsGained
        };
      });
    }
  };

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
        passiveId: "baluarte_juno"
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
        passiveId: "olho_altitude"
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
        passiveId: "aura_celestial"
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
    // ── FASE 2: PONTE DOS VENTOS (14×14 • Vento Azulado / Nublado) ────────
    // Duas grandes ilhas ligadas por 3 pontes sobre o abismo: puro festival de Ring-Out!
    {
      id: "broken-wind-bridge",
      number: 2,
      name: "Ponte dos Ventos",
      subtitle: "Tr\xEAs Passagens \u2022 C\xE9u Nublado",
      theme: "breezy",
      turnLimit: 22,
      gridSize: 14,
      elevMap: [
        [-1, -1, -1, 0, 1, 2, 2, 2, 2, 1, 0, -1, -1, -1],
        [-1, -1, 0, 1, 2, 2, 3, 3, 2, 2, 1, 0, -1, -1],
        [-1, 0, 1, 2, 2, 3, 3, 3, 3, 2, 2, 1, 0, -1],
        [-1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, -1, -1],
        [-1, 0, 1, 2, 2, 1, 1, 1, 1, 2, 1, 0, -1, -1],
        [-1, -1, 1, -1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1],
        [-1, -1, 1, -1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1],
        [-1, -1, 1, -1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1],
        [-1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, -1, -1],
        [-1, 0, 1, 1, 2, 2, 2, 2, 2, 1, 1, 0, -1, -1],
        [-1, -1, 0, 1, 2, 2, 3, 2, 2, 1, 0, -1, -1, -1],
        [-1, -1, 0, 1, 1, 2, 2, 2, 1, 1, 0, -1, -1, -1],
        [-1, -1, -1, 0, 1, 1, 1, 1, 1, 0, -1, -1, -1, -1],
        [-1, -1, -1, -1, -1, 0, 0, 0, -1, -1, -1, -1, -1, -1]
      ],
      waterTiles: [
        { x: 5, y: 1 },
        { x: 6, y: 1 },
        { x: 7, y: 1 },
        { x: 4, y: 2 },
        { x: 5, y: 2 }
      ],
      bridges: [
        { x: 2, y: 5, axis: "y", style: "wood" },
        { x: 2, y: 6, axis: "y", style: "wood" },
        { x: 2, y: 7, axis: "y", style: "wood" },
        { x: 6, y: 5, axis: "y", style: "stone" },
        { x: 7, y: 5, axis: "y", style: "stone" },
        { x: 6, y: 6, axis: "y", style: "stone" },
        { x: 7, y: 6, axis: "y", style: "stone" },
        { x: 6, y: 7, axis: "y", style: "stone" },
        { x: 7, y: 7, axis: "y", style: "stone" },
        { x: 10, y: 5, axis: "y", style: "wood" },
        { x: 10, y: 6, axis: "y", style: "wood" },
        { x: 10, y: 7, axis: "y", style: "wood" }
      ],
      stairs: [
        { x: 5, y: 3, dir: "N" },
        { x: 8, y: 3, dir: "N" },
        { x: 6, y: 11, dir: "N" },
        { x: 4, y: 9, dir: "E" }
      ],
      walls: [
        { x: 3, y: 3, side: "SW" },
        { x: 4, y: 3, side: "SW" },
        { x: 9, y: 3, side: "SE" },
        { x: 4, y: 8, side: "NW" },
        { x: 8, y: 8, side: "NE" },
        { x: 3, y: 10, side: "SW" },
        { x: 9, y: 10, side: "SE" }
      ],
      vines: [
        { x: 1, y: 4 },
        { x: 11, y: 4 },
        { x: 1, y: 9 },
        { x: 11, y: 9 },
        { x: 3, y: 12 },
        { x: 6, y: 13 },
        { x: 9, y: 12 }
      ],
      waterfallEdges: [
        { x: 4, y: 2, side: "left" }
      ],
      stoneTiles: [
        { x: 5, y: 4 },
        { x: 6, y: 4 },
        { x: 7, y: 4 },
        { x: 8, y: 4 },
        { x: 5, y: 8 },
        { x: 6, y: 8 },
        { x: 7, y: 8 },
        { x: 8, y: 8 },
        { x: 6, y: 9 },
        { x: 7, y: 9 },
        { x: 6, y: 10 },
        { x: 7, y: 10 }
      ],
      props: {
        "3,2": "pillar",
        "9,2": "pillar",
        "1,8": "pillar-broken",
        "11,8": "pillar-broken",
        "6,4": "barrel-explosive",
        "10,4": "barrel-explosive",
        "2,4": "barrel-explosive",
        "8,8": "barrel",
        "4,10": "crate",
        "8,10": "crate",
        "6,9": "shrine",
        "1,2": "boulder",
        "11,2": "boulder",
        "3,11": "grass-tuft",
        "9,11": "grass-tuft",
        "1,10": "grass-tuft",
        "10,9": "grass-tuft"
      },
      spawns: [
        ...makeHeroes([6, 8], [4, 9], [7, 9]),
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
          x: 8,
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
          x: 10,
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
          x: 7,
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
          x: 6,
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
    // ── FASE 3: ALTAR DO CÉU PARTIDO (14×14 • Pôr do Sol Épico) ──────────
    // Zigurate celestial escalonado 0 → 4 com 4 escadarias, santuários duplos e cachoeiras gêmeas!
    {
      id: "shattered-sky-altar",
      number: 3,
      name: "Altar do C\xE9u Partido",
      subtitle: "Zigurate Celestial \u2022 P\xF4r do Sol",
      theme: "sunset",
      turnLimit: 24,
      gridSize: 14,
      elevMap: [
        [-1, -1, -1, 0, 1, 1, 2, 2, 1, 1, 0, -1, -1, -1],
        [-1, -1, 0, 1, 2, 2, 3, 3, 2, 2, 1, 0, -1, -1],
        [-1, 0, 1, 2, 3, 3, 4, 4, 3, 3, 2, 1, 0, -1],
        [0, 1, 2, 3, 3, 4, 4, 4, 4, 3, 3, 2, 1, 0],
        [0, 1, 2, 2, 3, 3, 3, 3, 3, 3, 2, 2, 1, 0],
        [-1, 0, 1, 2, 2, 2, 2, 2, 2, 2, 2, 1, 0, -1],
        [-1, 0, 1, 1, 2, 2, 2, 2, 2, 2, 1, 1, 0, -1],
        [-1, -1, 0, 1, 1, 2, 2, 2, 2, 1, 1, 0, -1, -1],
        [-1, -1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, -1, -1],
        [-1, -1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, -1, -1],
        [-1, -1, -1, 0, 1, 1, 1, 1, 1, 1, 0, -1, -1, -1],
        [-1, -1, -1, 0, 1, 1, 1, 1, 1, 1, 0, -1, -1, -1],
        [-1, -1, -1, -1, 0, 1, 1, 1, 1, 0, -1, -1, -1, -1],
        [-1, -1, -1, -1, -1, 0, 0, 0, 0, -1, -1, -1, -1, -1]
      ],
      waterTiles: [
        { x: 0, y: 3 },
        { x: 1, y: 3 },
        { x: 0, y: 4 },
        { x: 1, y: 4 },
        { x: 12, y: 3 },
        { x: 13, y: 3 },
        { x: 12, y: 4 },
        { x: 13, y: 4 }
      ],
      bridges: [
        { x: 1, y: 3, axis: "x", style: "stone" },
        { x: 12, y: 3, axis: "x", style: "stone" }
      ],
      stairs: [
        { x: 6, y: 8, dir: "N" },
        { x: 7, y: 8, dir: "N" },
        { x: 6, y: 5, dir: "N" },
        { x: 7, y: 5, dir: "N" },
        { x: 3, y: 5, dir: "N" },
        { x: 10, y: 5, dir: "N" }
      ],
      walls: [
        { x: 4, y: 1, side: "NW" },
        { x: 9, y: 1, side: "NE" },
        { x: 3, y: 7, side: "SW" },
        { x: 10, y: 7, side: "SE" },
        { x: 4, y: 11, side: "SW" },
        { x: 9, y: 11, side: "SE" }
      ],
      vines: [
        { x: 0, y: 4 },
        { x: 13, y: 4 },
        { x: 2, y: 9 },
        { x: 11, y: 9 },
        { x: 4, y: 12 },
        { x: 6, y: 13 },
        { x: 9, y: 12 }
      ],
      waterfallEdges: [
        { x: 0, y: 4, side: "left" },
        { x: 13, y: 4, side: "right" }
      ],
      stoneTiles: [
        { x: 5, y: 2 },
        { x: 6, y: 2 },
        { x: 7, y: 2 },
        { x: 8, y: 2 },
        { x: 5, y: 3 },
        { x: 6, y: 3 },
        { x: 7, y: 3 },
        { x: 8, y: 3 },
        { x: 5, y: 4 },
        { x: 6, y: 4 },
        { x: 7, y: 4 },
        { x: 8, y: 4 },
        { x: 6, y: 6 },
        { x: 7, y: 6 },
        { x: 6, y: 7 },
        { x: 7, y: 7 },
        { x: 6, y: 9 },
        { x: 7, y: 9 },
        { x: 5, y: 10 },
        { x: 8, y: 10 }
      ],
      props: {
        "4,2": "pillar",
        "9,2": "pillar",
        "3,6": "pillar-broken",
        "10,6": "pillar-broken",
        "5,6": "barrel-explosive",
        "8,6": "barrel-explosive",
        "4,4": "barrel-explosive",
        "9,4": "barrel-explosive",
        "4,8": "shrine",
        "9,8": "shrine",
        "3,10": "crate",
        "10,10": "crate",
        "2,2": "boulder",
        "11,2": "boulder",
        "5,11": "grass-tuft",
        "8,11": "grass-tuft",
        "3,9": "grass-tuft",
        "10,9": "grass-tuft",
        "6,1": "grass-tuft"
      },
      spawns: [
        ...makeHeroes([6, 9], [4, 10], [8, 10]),
        {
          id: "e1",
          name: "Guarda Vento",
          lvl: 4,
          team: "enemy",
          role: "Voador \u2022 Vento",
          emblem: "\u{1FAB6}",
          emblemBg: "#7e22ce",
          sprite: "harpy-wind",
          x: 4,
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
          x: 9,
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
          x: 5,
          y: 4,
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
          x: 8,
          y: 4,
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
          x: 2,
          y: 4,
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
          x: 11,
          y: 4,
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
          x: 6,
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

  // src/audio/sfx.ts
  var SoundEngine = class {
    constructor() {
      __publicField(this, "ctx", null);
      __publicField(this, "muted", false);
    }
    unlock() {
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) this.ctx = new AC();
      }
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {
        });
      }
    }
    tone(f1, f2, dur, type = "triangle", peak = 0.08, delay = 0) {
      if (this.muted || !this.ctx) return;
      const t = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(f1, t);
      if (f1 !== f2) osc.frequency.exponentialRampToValueAtTime(Math.max(24, f2), t + dur);
      g.gain.setValueAtTime(1e-4, t);
      g.gain.linearRampToValueAtTime(peak, t + 0.012);
      g.gain.exponentialRampToValueAtTime(1e-4, t + dur);
      osc.connect(g);
      g.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + dur + 0.025);
    }
    noise(dur = 0.16, peak = 0.08, delay = 0, freqStart = 1200, freqEnd = 260) {
      if (this.muted || !this.ctx) return;
      const t = this.ctx.currentTime + delay;
      const buf = this.ctx.createBuffer(1, Math.max(1, Math.floor(this.ctx.sampleRate * dur)), this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      const f = this.ctx.createBiquadFilter();
      f.type = "bandpass";
      f.frequency.setValueAtTime(freqStart, t);
      f.frequency.exponentialRampToValueAtTime(Math.max(80, freqEnd), t + dur);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(peak, t);
      g.gain.exponentialRampToValueAtTime(1e-3, t + dur);
      src.connect(f);
      f.connect(g);
      g.connect(this.ctx.destination);
      src.start(t);
    }
    click() {
      this.tone(620, 820, 0.05, "triangle", 0.045);
    }
    rotate() {
      this.tone(320, 480, 0.08, "sine", 0.045);
    }
    step() {
      this.noise(0.06, 0.04, 0, 700, 220);
      this.tone(160, 95, 0.05, "triangle", 0.035);
    }
    undo() {
      this.tone(480, 320, 0.08, "sine", 0.045);
    }
    slash() {
      this.noise(0.11, 0.12, 0, 1800, 360);
      this.tone(240, 70, 0.13, "sawtooth", 0.07);
    }
    shieldSlam() {
      this.noise(0.14, 0.14, 0, 900, 160);
      this.tone(150, 52, 0.18, "square", 0.065);
    }
    arrow() {
      this.noise(0.1, 0.08, 0, 2600, 800);
      this.tone(940, 300, 0.12, "triangle", 0.065);
    }
    solar() {
      this.tone(440, 880, 0.22, "sine", 0.07, 0);
      this.tone(660, 1320, 0.24, "triangle", 0.05, 0.04);
      this.noise(0.16, 0.06, 0.02, 2200, 600);
    }
    wind() {
      this.noise(0.28, 0.11, 0, 1100, 280);
      this.tone(380, 150, 0.24, "sine", 0.065);
    }
    heal() {
      this.tone(523, 659, 0.18, "sine", 0.065, 0);
      this.tone(659, 784, 0.22, "sine", 0.065, 0.07);
      this.tone(784, 1046, 0.28, "sine", 0.055, 0.14);
    }
    shield() {
      this.tone(392, 587, 0.18, "triangle", 0.065);
      this.tone(587, 784, 0.16, "sine", 0.05, 0.06);
    }
    collision() {
      this.noise(0.15, 0.13, 0, 600, 120);
      this.tone(110, 46, 0.18, "sawtooth", 0.08);
    }
    explosion() {
      this.noise(0.42, 0.18, 0, 950, 90);
      this.tone(120, 32, 0.42, "sawtooth", 0.11);
      this.tone(240, 56, 0.25, "triangle", 0.07, 0.03);
    }
    fall() {
      this.tone(860, 105, 0.78, "sine", 0.085);
      this.noise(0.26, 0.085, 0.56, 1200, 180);
    }
    ultimate() {
      [392, 523, 659, 784, 1046].forEach((f, i) => this.tone(f, f * 1.02, 0.34, "triangle", 0.07, i * 0.055));
      this.noise(0.32, 0.09, 0.12, 2400, 420);
    }
    turnChime() {
      this.tone(659, 659, 0.09, "sine", 0.04);
      this.tone(880, 880, 0.12, "sine", 0.035, 0.06);
    }
    victory() {
      [523, 659, 784, 1046, 1318].forEach((n, i) => this.tone(n, n * 1.005, 0.28, "triangle", 0.075, i * 0.11));
    }
    defeat() {
      [392, 349, 311, 220].forEach((n, i) => this.tone(n, n * 0.96, 0.32, "sawtooth", 0.055, i * 0.15));
    }
  };

  // src/render/assets.ts
  var TEXTURE_PATHS = {
    stone: "./assets/textures/stone-top.png",
    grass: "./assets/textures/grass-top.png",
    sand: "./assets/textures/sand-top.png",
    water: "./assets/textures/water-top.png",
    cliff: "./assets/textures/cliff-side.png"
  };
  var SPRITE_PATHS = {
    knight: "./assets/sprites/knight.png",
    archer: "./assets/sprites/archer.png",
    priestess: "./assets/sprites/priestess.png",
    "harpy-wind": "./assets/sprites/harpy-wind.png",
    "harpy-claw": "./assets/sprites/harpy-claw.png",
    "harpy-storm": "./assets/sprites/harpy-storm.png",
    "harpy-queen": "./assets/sprites/harpy-queen.png"
  };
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
      totalCount: 2 + Object.keys(TEXTURE_PATHS).length + Object.keys(SPRITE_PATHS).length + Object.keys(PROP_PATHS).length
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
  function paintedScreenToTile(mx, my, size, cfg, rect, getElev3) {
    for (let sum = (size - 1) * 2; sum >= 0; sum--) {
      for (let x = size - 1; x >= 0; x--) {
        const y = sum - x;
        if (y < 0 || y >= size) continue;
        const elev = getElev3(x, y);
        if (elev < 0) continue;
        const quad = paintedTileCorners(x, y, elev, cfg, rect);
        if (pointInQuad(mx, my, quad)) return { x, y };
      }
    }
    return null;
  }
  function paintedScreenToLayerTile(mx, my, size, cfg, rect, tiles) {
    const buckets = /* @__PURE__ */ new Map();
    for (const t of tiles) {
      const s = t.x + t.y;
      let slice = buckets.get(s);
      if (!slice) {
        slice = [];
        buckets.set(s, slice);
      }
      slice.push(t);
    }
    for (let sum = (size - 1) * 2; sum >= 0; sum--) {
      const slice = buckets.get(sum);
      if (!slice) continue;
      slice.sort((a, b) => b.score - a.score);
      for (const t of slice) {
        const quad = paintedTileCorners(t.x, t.y, t.elev, cfg, rect, t.offsetZ);
        if (pointInQuad(mx, my, quad)) {
          return t.layerId ? { x: t.x, y: t.y, layerId: t.layerId } : { x: t.x, y: t.y };
        }
      }
    }
    return null;
  }
  function rotateGrid(x, y, size, rot) {
    const m = size - 1;
    switch (rot) {
      case 0:
        return { x, y };
      case 1:
        return { x: m - y, y: x };
      case 2:
        return { x: m - x, y: m - y };
      case 3:
        return { x: y, y: m - x };
    }
  }
  function unrotateGrid(rx, ry, size, rot) {
    const m = size - 1;
    switch (rot) {
      case 0:
        return { x: rx, y: ry };
      case 1:
        return { x: ry, y: m - rx };
      case 2:
        return { x: m - rx, y: m - ry };
      case 3:
        return { x: m - ry, y: rx };
    }
  }
  function facingIsScreenRight(facing, rot) {
    const dirs = ["N", "E", "S", "W"];
    const idx = (dirs.indexOf(facing) + rot) % 4;
    const screenDir = dirs[idx];
    return screenDir === "E" || screenDir === "N";
  }
  function isoProject(x, y, z, size, cam, canvasW, canvasH) {
    const r = rotateGrid(x, y, size, cam.rotation);
    const tw = cam.tileW * cam.zoom;
    const th = cam.tileH * cam.zoom;
    const eh = cam.elevH * cam.zoom;
    const originX = canvasW / 2 + cam.panX;
    const originY = canvasH / 2 + cam.panY - size * th * 0.36;
    return {
      sx: originX + (r.x - r.y) * (tw / 2),
      sy: originY + (r.x + r.y) * (th / 2) - z * eh,
      tw,
      th,
      eh
    };
  }
  function screenToTile(mx, my, size, cam, canvasW, canvasH, getElev3) {
    for (let sum = (size - 1) * 2; sum >= 0; sum--) {
      for (let rx = 0; rx < size; rx++) {
        const ry = sum - rx;
        if (ry < 0 || ry >= size) continue;
        const w = unrotateGrid(rx, ry, size, cam.rotation);
        const elev = getElev3(w.x, w.y);
        if (elev < 0) continue;
        const p = isoProject(w.x, w.y, elev, size, cam, canvasW, canvasH);
        const manhattan = Math.abs(mx - p.sx) / (p.tw / 2) + Math.abs(my - p.sy) / (p.th / 2);
        if (manhattan <= 1.02) {
          return w;
        }
      }
    }
    return null;
  }
  function facingToScreenOffset(facing, rot) {
    const dirs = ["N", "E", "S", "W"];
    const s = dirs[(dirs.indexOf(facing) + rot) % 4];
    switch (s) {
      case "E":
        return { dx: 0.72, dy: 0.36 };
      case "S":
        return { dx: -0.72, dy: 0.36 };
      case "W":
        return { dx: -0.72, dy: -0.36 };
      case "N":
        return { dx: 0.72, dy: -0.36 };
    }
  }

  // src/render/renderer.ts
  var THEME_PALETTES = {
    morning: {
      skyOverlay: "rgba(255, 240, 206, 0.04)",
      rayStart: "rgba(255, 238, 186, 0.16)",
      rayMid: "rgba(255, 232, 168, 0.05)",
      leftTint: ["rgba(255, 240, 200, 0.16)", "rgba(62, 52, 42, 0.24)"],
      rightTint: ["rgba(44, 54, 78, 0.34)", "rgba(28, 34, 52, 0.56)"],
      warmTop: "rgba(255, 244, 208, 0.04)",
      mistTint: "rgba(248, 246, 238, 0.36)",
      vigColor: "rgba(18, 24, 38, 0.30)",
      dustColor: "#fff0be"
    },
    breezy: {
      skyOverlay: "rgba(84, 128, 178, 0.22)",
      rayStart: "rgba(216, 238, 255, 0.13)",
      rayMid: "rgba(180, 214, 245, 0.04)",
      leftTint: ["rgba(214, 236, 255, 0.12)", "rgba(42, 58, 82, 0.28)"],
      rightTint: ["rgba(28, 46, 74, 0.42)", "rgba(18, 28, 48, 0.62)"],
      warmTop: "rgba(206, 230, 250, 0.03)",
      mistTint: "rgba(224, 238, 248, 0.38)",
      vigColor: "rgba(14, 24, 42, 0.38)",
      dustColor: "#dceeff"
    },
    sunset: {
      skyOverlay: "rgba(226, 114, 78, 0.24)",
      rayStart: "rgba(255, 196, 116, 0.24)",
      rayMid: "rgba(246, 134, 96, 0.08)",
      leftTint: ["rgba(255, 198, 132, 0.22)", "rgba(88, 46, 56, 0.28)"],
      rightTint: ["rgba(68, 42, 76, 0.42)", "rgba(34, 22, 48, 0.64)"],
      warmTop: "rgba(255, 192, 132, 0.06)",
      mistTint: "rgba(255, 220, 196, 0.34)",
      vigColor: "rgba(30, 16, 36, 0.42)",
      dustColor: "#ffd99e"
    }
  };
  var HD2DRenderer = class {
    constructor(canvas, bank) {
      __publicField(this, "canvas");
      __publicField(this, "ctx");
      __publicField(this, "bank");
      __publicField(this, "dpr", 1);
      __publicField(this, "width", 1280);
      __publicField(this, "height", 720);
      __publicField(this, "gridSize", 14);
      __publicField(this, "cam", {
        zoom: 1,
        panX: 0,
        panY: 18,
        rotation: 0,
        tileW: 64,
        tileH: 32,
        elevH: 18
      });
      __publicField(this, "visuals", /* @__PURE__ */ new Map());
      __publicField(this, "particles", []);
      __publicField(this, "floats", []);
      __publicField(this, "slashes", []);
      __publicField(this, "projectiles", []);
      __publicField(this, "clouds", []);
      __publicField(this, "dust", []);
      __publicField(this, "shakeT", 0);
      __publicField(this, "shakeMag", 0);
      __publicField(this, "hitstopT", 0);
      this.canvas = canvas;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas 2D unavailable");
      this.ctx = ctx;
      this.bank = bank;
      for (let i = 0; i < 10; i++) {
        this.clouds.push({
          x: Math.random() * 1900,
          y: 80 + Math.random() * 880,
          w: 220 + Math.random() * 320,
          h: 70 + Math.random() * 80,
          speed: 6 + Math.random() * 11,
          a: 0.08 + Math.random() * 0.12
        });
      }
      for (let i = 0; i < 36; i++) {
        const isFeather = i < 7;
        this.dust.push({
          x: Math.random() * 1800,
          y: Math.random() * 1e3,
          r: isFeather ? 4 + Math.random() * 3 : 1.1 + Math.random() * 2.2,
          vx: isFeather ? 16 + Math.random() * 22 : 8 + Math.random() * 14,
          vy: isFeather ? 10 + Math.random() * 14 : -4 - Math.random() * 8,
          a: isFeather ? 0.56 : 0.22 + Math.random() * 0.44,
          isFeather,
          phase: Math.random() * Math.PI * 2
        });
      }
      this.resize();
    }
    resize() {
      this.dpr = Math.min(2, window.devicePixelRatio || 1);
      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.canvas.width = Math.floor(this.width * this.dpr);
      this.canvas.height = Math.floor(this.height * this.dpr);
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      this.recomputeTileSize();
    }
    recomputeTileSize() {
      const fitW = this.width / (this.gridSize * 1.12);
      const fitH = this.height * 0.92 / (this.gridSize * 0.62);
      this.cam.tileW = Math.max(38, Math.min(82, Math.floor(Math.min(fitW, fitH))));
      this.cam.tileH = Math.floor(this.cam.tileW / 2);
      this.cam.elevH = Math.floor(this.cam.tileH * 0.56);
    }
    resetVisuals(engine) {
      this.gridSize = engine.state.gridSize;
      this.recomputeTileSize();
      this.visuals.clear();
      this.particles = [];
      this.floats = [];
      this.slashes = [];
      this.projectiles = [];
      this.cam.panX = 0;
      this.cam.panY = engine.state.stage.paintedBackdrop ? 0 : -Math.round(this.height * 0.04);
      this.cam.zoom = 1;
      this.cam.rotation = 0;
      engine.state.units.forEach((u, i) => this.ensureVisual(engine, u, i * 0.85));
    }
    ensureVisual(engine, u, seed = 0) {
      let v = this.visuals.get(u.id);
      if (!v) {
        const tile = getUnitTile(engine.state, u);
        v = {
          x: u.x,
          y: u.y,
          z: Math.max(0, tile?.elev ?? engine.getElev(u.x, u.y)),
          offZ: tile?.offsetZ ?? 0,
          pathQueue: [],
          hopT: 0,
          lungeX: 0,
          lungeY: 0,
          flash: 0,
          bobSeed: seed || Math.random() * Math.PI * 2,
          fallT: 0
        };
        this.visuals.set(u.id, v);
      }
      return v;
    }
    pickTile(engine, mx, my) {
      const cfg = engine.state.stage.paintedBackdrop;
      if (cfg) {
        const rect = getPaintedRect(cfg, this.cam, this.width, this.height);
        if (hasIndependentLayers(engine.state.stage)) {
          const tiles = getAllStageTiles(engine.state.stage, engine.state.elevMap);
          return paintedScreenToLayerTile(mx, my, engine.state.gridSize, cfg, rect, tiles);
        }
        return paintedScreenToTile(mx, my, engine.state.gridSize, cfg, rect, (x, y) => engine.getElev(x, y));
      }
      return screenToTile(
        mx,
        my,
        engine.state.gridSize,
        this.cam,
        this.width,
        this.height,
        (x, y) => engine.getElev(x, y)
      );
    }
    project(engine, x, y, z, extraOffsetZ) {
      const cfg = engine.state.stage.paintedBackdrop;
      if (cfg) {
        const rect = getPaintedRect(cfg, this.cam, this.width, this.height);
        return paintedProject(x, y, z, cfg, rect, extraOffsetZ === void 0, extraOffsetZ);
      }
      return isoProject(x, y, z, engine.state.gridSize, this.cam, this.width, this.height);
    }
    projectRef(engine, ref, fallbackElev = 0) {
      const tile = getTileAt(engine.state, ref.x, ref.y, ref.layerId);
      const z = tile ? tile.elev : Math.max(0, fallbackElev);
      const offZ = engine.state.stage.paintedBackdrop ? tile?.offsetZ ?? 0 : void 0;
      return this.project(engine, ref.x, ref.y, z, offZ);
    }
    shake(mag = 6, dur = 0.2) {
      this.shakeMag = Math.max(this.shakeMag, mag);
      this.shakeT = Math.max(this.shakeT, dur);
    }
    pushFloat(x, y, text, color, size, life, sub) {
      let fy = y;
      let fx = x;
      for (const existing of this.floats) {
        if (Math.abs(existing.x - fx) < 110 && Math.abs(existing.y - fy) < 44) {
          fy -= 40;
        }
      }
      this.floats.push({ x: fx, y: fy, text, color, size, life, max: life, sub });
    }
    handleEvents(engine, events, onFallDone) {
      for (const ev of events) {
        switch (ev.type) {
          case "move": {
            const u = engine.state.units.find((x) => x.id === ev.unitId);
            if (!u) break;
            const v = this.ensureVisual(engine, u);
            v.pathQueue = ev.path.slice(1);
            v.hopT = 0;
            const last = ev.path[ev.path.length - 1];
            const p = this.projectRef(engine, last);
            this.spawnSparks(p.sx, p.sy, "#f6e7be", 5, 45);
            break;
          }
          case "undo": {
            const u = engine.state.units.find((x) => x.id === ev.unitId);
            if (!u) break;
            const v = this.ensureVisual(engine, u);
            const tile = getTileAt(engine.state, ev.to.x, ev.to.y, ev.to.layerId);
            v.x = ev.to.x;
            v.y = ev.to.y;
            v.z = Math.max(0, tile?.elev ?? engine.getElev(ev.to.x, ev.to.y));
            v.offZ = tile?.offsetZ ?? 0;
            v.pathQueue = [];
            break;
          }
          case "attack": {
            const caster = engine.state.units.find((x) => x.id === ev.casterId);
            if (!caster) break;
            const cv = this.ensureVisual(engine, caster);
            const cp = this.projectRef(engine, { x: caster.x, y: caster.y, layerId: caster.layerId });
            const tp = this.projectRef(engine, ev.targetCoord);
            const d = Math.hypot(tp.sx - cp.sx, tp.sy - cp.sy) || 1;
            cv.lungeX = (tp.sx - cp.sx) / d * 14 * this.cam.zoom;
            cv.lungeY = (tp.sy - cp.sy) / d * 10 * this.cam.zoom;
            const sk = engine.getSkillDef(ev.skillId);
            if (sk && (sk.id.includes("flecha") || sk.id.includes("tiro") || sk.id.includes("chuva"))) {
              this.projectiles.push({
                x1: cp.sx,
                y1: cp.sy - cp.tw * 0.42,
                x2: tp.sx,
                y2: tp.sy - tp.tw * 0.35,
                arc: sk.arcShot ? 85 * this.cam.zoom : 16 * this.cam.zoom,
                color: sk.color,
                life: 0.24,
                max: 0.24
              });
            } else if (sk && (sk.element === "light" || sk.element === "storm")) {
              this.slashes.push({
                x: tp.sx,
                y: tp.sy - tp.tw * 0.36,
                r: tp.tw * 0.56,
                color: sk.color,
                life: 0.34,
                max: 0.34,
                kind: "beam"
              });
            } else {
              this.slashes.push({
                x: tp.sx,
                y: tp.sy - tp.tw * 0.38,
                r: tp.tw * 0.48,
                color: ev.color,
                life: 0.26,
                max: 0.26,
                kind: "slash"
              });
            }
            break;
          }
          case "damage": {
            const u = engine.state.units.find((x) => x.id === ev.unitId);
            if (u) {
              const v = this.ensureVisual(engine, u);
              v.flash = 0.22;
            }
            const p = this.projectRef(engine, ev.at);
            this.pushFloat(
              p.sx,
              p.sy - p.tw * 0.82,
              ev.amount > 0 ? `-${ev.amount}` : `ESC ${ev.absorbed}`,
              ev.amount > 0 ? ev.tag?.includes("COSTAS") ? "#fde047" : ev.color : "#7dd3fc",
              ev.tag?.includes("COSTAS") || ev.tag?.includes("EXPLOS\xC3O") ? 22 : 19,
              1.15,
              ev.tag || (ev.absorbed > 0 && ev.amount > 0 ? `(-${ev.absorbed} esc)` : void 0)
            );
            if (u?.flying) {
              this.spawnFeathers(
                p.sx,
                p.sy - p.tw * 0.42,
                u.sprite === "harpy-wind" ? "#c49ef0" : u.sprite === "harpy-claw" ? "#dfa26f" : u.sprite === "harpy-storm" ? "#a6cde8" : "#e4c177",
                7
              );
            }
            this.spawnSparks(p.sx, p.sy - p.tw * 0.4, ev.color, 9, 115);
            this.hitstopT = Math.max(this.hitstopT, 0.042);
            this.shake(5, 0.16);
            break;
          }
          case "heal": {
            const p = this.projectRef(engine, ev.at);
            this.pushFloat(p.sx, p.sy - p.tw * 0.82, `+${ev.amount}`, "#6ee7b7", 20, 1.1);
            this.spawnSparks(p.sx, p.sy - p.tw * 0.4, "#a7f3d0", 11, 72);
            this.slashes.push({ x: p.sx, y: p.sy, r: p.tw * 0.5, color: "#6ee7b7", life: 0.38, max: 0.38, kind: "ring" });
            break;
          }
          case "shield": {
            const p = this.projectRef(engine, ev.at);
            this.pushFloat(p.sx, p.sy - p.tw * 0.78, `+${ev.amount} ESC`, "#7dd3fc", 16, 1);
            this.slashes.push({ x: p.sx, y: p.sy - p.tw * 0.2, r: p.tw * 0.48, color: "#7dd3fc", life: 0.34, max: 0.34, kind: "ring" });
            break;
          }
          case "status": {
            const p = this.projectRef(engine, ev.at);
            this.pushFloat(
              p.sx,
              p.sy - p.tw * 0.98,
              ev.label,
              ev.status === "burn" ? "#fb923c" : ev.status === "vulnerable" ? "#f472b6" : ev.status === "cleanse" ? "#a7f3d0" : "#7dd3fc",
              12,
              0.95
            );
            break;
          }
          case "xp": {
            if (ev.leveledUp) {
              const p = this.projectRef(engine, ev.at);
              this.pushFloat(p.sx, p.sy - p.tw * 1.18, `LEVEL UP! Nvl ${ev.newLevel}`, "#fef08a", 17, 1.55, "+1 Ponto de Skill");
              this.spawnSparks(p.sx, p.sy - p.tw * 0.45, "#fef08a", 18, 125);
            }
            break;
          }
          case "push": {
            const u = engine.state.units.find((x) => x.id === ev.unitId);
            if (!u) break;
            const v = this.ensureVisual(engine, u);
            v.pathQueue = [ev.to];
            v.hopT = 0;
            const p = this.projectRef(engine, ev.to);
            this.pushFloat(p.sx, p.sy - p.tw * 0.92, ev.kind === "drop" ? "QUEDA!" : "EMPURRADO!", "#fdba74", 14, 0.9);
            this.spawnSparks(p.sx, p.sy - 8, "#fde68a", 9, 95);
            break;
          }
          case "collision": {
            const p = this.projectRef(engine, ev.at);
            this.spawnSparks(p.sx, p.sy - p.tw * 0.3, "#fde047", 16, 150);
            this.shake(8, 0.24);
            break;
          }
          case "barrel-explode": {
            const p = this.projectRef(engine, ev.at);
            this.slashes.push({ x: p.sx, y: p.sy - 8, r: p.tw * 1.2, color: "#fb923c", life: 0.45, max: 0.45, kind: "ring" });
            this.spawnSparks(p.sx, p.sy - 14, "#fef08a", 18, 185);
            this.spawnSparks(p.sx, p.sy - 14, "#f97316", 22, 150);
            this.spawnSmoke(p.sx, p.sy - 18, 14);
            this.pushFloat(p.sx, p.sy - p.tw * 0.78, "BOOM!", "#fde047", 24, 1.05);
            this.shake(14, 0.42);
            this.hitstopT = 0.065;
            break;
          }
          case "prop-destroy": {
            const p = this.projectRef(engine, ev.at);
            this.spawnSparks(p.sx, p.sy - 14, "#c29258", 11, 105);
            break;
          }
          case "ringout": {
            const u = engine.state.units.find((x) => x.id === ev.unitId);
            if (u) {
              const v = this.ensureVisual(engine, u);
              v.fallT = 1e-3;
              v.pathQueue = [];
            }
            const p = this.projectRef(engine, ev.at, 0);
            this.pushFloat(p.sx, p.sy - 46, "QUEDA NO ABISMO!", "#fb923c", 22, 1.45);
            this.spawnFeathers(p.sx, p.sy - 18, "#f8f2e4", 18);
            this.shake(13, 0.48);
            this.hitstopT = 0.06;
            window.setTimeout(() => onFallDone(ev.unitId), 920);
            break;
          }
        }
      }
    }
    spawnSparks(x, y, color, count, speed) {
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2;
        const sp = speed * (0.4 + Math.random() * 0.75);
        this.particles.push({
          x,
          y,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp - 40,
          size: 2.5 + Math.random() * 4,
          color,
          life: 0.35 + Math.random() * 0.35,
          max: 0.7,
          gravity: 190,
          kind: "spark",
          rot: 0,
          vrot: 0
        });
      }
    }
    spawnFeathers(x, y, color, count) {
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2;
        const sp = 35 + Math.random() * 90;
        this.particles.push({
          x,
          y,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp - 52,
          size: 6 + Math.random() * 6,
          color,
          life: 0.9 + Math.random() * 0.6,
          max: 1.5,
          gravity: 48,
          kind: "feather",
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 6
        });
      }
    }
    spawnSmoke(x, y, count) {
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2;
        const sp = 25 + Math.random() * 65;
        this.particles.push({
          x,
          y,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp - 48,
          size: 11 + Math.random() * 14,
          color: i % 2 === 0 ? "rgba(66,54,48,0.65)" : "rgba(130,96,72,0.48)",
          life: 0.55 + Math.random() * 0.45,
          max: 1,
          gravity: -24,
          kind: "smoke",
          rot: 0,
          vrot: 0
        });
      }
    }
    // Soft billowing atmospheric cloud bed directly under the floating island (zero hard grey triangles!)
    drawIslandUnderbelly(engine, pal) {
      const ctx = this.ctx;
      const size = engine.state.gridSize;
      const center = this.project(engine, (size - 1) / 2, (size - 1) / 2, 0);
      const leftPt = this.project(engine, 0, size - 1, 0);
      const rightPt = this.project(engine, size - 1, 0, 0);
      const botPt = this.project(engine, size - 1, size - 1, 0);
      const spanW = Math.abs(rightPt.sx - leftPt.sx) * 0.54;
      const baseY = botPt.sy + center.eh * 0.9;
      ctx.save();
      const sh = ctx.createRadialGradient(center.sx, baseY - center.eh * 1.6, 12, center.sx, baseY - center.eh * 1.6, spanW * 1.05);
      sh.addColorStop(0, "rgba(32, 38, 56, 0.30)");
      sh.addColorStop(0.58, "rgba(38, 44, 62, 0.10)");
      sh.addColorStop(1, "rgba(38, 44, 62, 0)");
      ctx.save();
      ctx.translate(center.sx, baseY - center.eh * 1.6);
      ctx.scale(1.05, 0.36);
      ctx.fillStyle = sh;
      ctx.beginPath();
      ctx.arc(0, 0, spanW * 1.05, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      const puffs = [
        { ox: -spanW * 0.42, oy: -center.eh * 0.6, r: spanW * 0.44 },
        { ox: spanW * 0.4, oy: -center.eh * 0.8, r: spanW * 0.42 },
        { ox: 0, oy: center.eh * 0.2, r: spanW * 0.52 }
      ];
      for (const p of puffs) {
        const mg = ctx.createRadialGradient(center.sx + p.ox, baseY + p.oy, 4, center.sx + p.ox, baseY + p.oy, p.r);
        mg.addColorStop(0, pal.mistTint.replace(/[\d.]+\)$/, "0.32)"));
        mg.addColorStop(0.6, pal.mistTint.replace(/[\d.]+\)$/, "0.10)"));
        mg.addColorStop(1, "rgba(240, 240, 240, 0)");
        ctx.save();
        ctx.translate(center.sx + p.ox, baseY + p.oy);
        ctx.scale(1.18, 0.32);
        ctx.fillStyle = mg;
        ctx.beginPath();
        ctx.arc(0, 0, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();
    }
    drawTexturedDiamond(sx, sy, tw, th, texKey, seedX, seedY) {
      const ctx = this.ctx;
      const img = this.bank.textures[texKey];
      const hw = tw / 2;
      const hh = th / 2;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(sx, sy - hh);
      ctx.lineTo(sx + hw, sy);
      ctx.lineTo(sx, sy + hh);
      ctx.lineTo(sx - hw, sy);
      ctx.closePath();
      ctx.clip();
      if (img && img.complete && img.naturalWidth > 0) {
        const srcSize = 112;
        const maxOff = Math.max(1, img.naturalWidth - srcSize);
        const ox = ((seedX * 53 + seedY * 29) % maxOff + maxOff) % maxOff;
        const oy = ((seedX * 19 + seedY * 67) % maxOff + maxOff) % maxOff;
        const k = 1 / srcSize;
        ctx.transform(hw * k, hh * k, -hw * k, hh * k, sx, sy - hh);
        ctx.drawImage(img, ox, oy, srcSize, srcSize, 0, 0, srcSize, srcSize);
      } else {
        ctx.fillStyle = texKey === "grass" ? "#92a452" : texKey === "water" ? "#4b9fb5" : texKey === "stone" ? "#dfd6be" : "#d8c59e";
        ctx.fill();
      }
      ctx.restore();
    }
    drawTexturedFace(sx, sy, tw, th, depth, side, seedX, seedY, pal) {
      const ctx = this.ctx;
      const hw = tw / 2;
      const hh = th / 2;
      const img = this.bank.textures.cliff;
      ctx.save();
      ctx.beginPath();
      if (side === "left") {
        ctx.moveTo(sx - hw, sy);
        ctx.lineTo(sx, sy + hh);
        ctx.lineTo(sx, sy + hh + depth);
        ctx.lineTo(sx - hw, sy + depth);
      } else {
        ctx.moveTo(sx + hw, sy);
        ctx.lineTo(sx, sy + hh);
        ctx.lineTo(sx, sy + hh + depth);
        ctx.lineTo(sx + hw, sy + depth);
      }
      ctx.closePath();
      ctx.clip();
      if (img && img.complete && img.naturalWidth > 0) {
        const iw = 128;
        const ih = Math.min(img.naturalHeight, Math.max(64, Math.floor(depth / Math.max(1, hw) * 128)));
        const maxOx = Math.max(1, img.naturalWidth - iw);
        const maxOy = Math.max(1, img.naturalHeight - ih);
        const ox = ((seedX * 41 + seedY * 73) % maxOx + maxOx) % maxOx;
        const oy = ((seedX * 17 + seedY * 37) % maxOy + maxOy) % maxOy;
        if (side === "left") {
          ctx.transform(hw / iw, hh / iw, 0, depth / ih, sx - hw, sy);
        } else {
          ctx.transform(-hw / iw, hh / iw, 0, depth / ih, sx + hw, sy);
        }
        ctx.drawImage(img, ox, oy, iw, ih, 0, 0, iw, ih);
      } else {
        ctx.fillStyle = side === "left" ? "#b5a486" : "#736c63";
        ctx.fill();
      }
      ctx.restore();
      ctx.save();
      ctx.beginPath();
      if (side === "left") {
        ctx.moveTo(sx - hw, sy);
        ctx.lineTo(sx, sy + hh);
        ctx.lineTo(sx, sy + hh + depth);
        ctx.lineTo(sx - hw, sy + depth);
        ctx.closePath();
        const g = ctx.createLinearGradient(sx - hw, sy, sx, sy + depth);
        g.addColorStop(0, pal.leftTint[0]);
        g.addColorStop(1, pal.leftTint[1]);
        ctx.fillStyle = g;
        ctx.fill();
      } else {
        ctx.moveTo(sx + hw, sy);
        ctx.lineTo(sx, sy + hh);
        ctx.lineTo(sx, sy + hh + depth);
        ctx.lineTo(sx + hw, sy + depth);
        ctx.closePath();
        const g = ctx.createLinearGradient(sx, sy, sx + hw, sy + depth);
        g.addColorStop(0, pal.rightTint[0]);
        g.addColorStop(1, pal.rightTint[1]);
        ctx.fillStyle = g;
        ctx.fill();
      }
      ctx.restore();
    }
    drawBridgeDeck(engine, bx, by, sx, sy, tw, th, bridge) {
      const ctx = this.ctx;
      const hw = tw / 2;
      const hh = th / 2;
      const isWood = bridge.style === "wood";
      const deckColor = isWood ? "#9e6b3f" : "#dcd2bb";
      const edgeColor = isWood ? "#5b391e" : "#857b6c";
      const railColor = isWood ? "#6e4524" : "#e8dfc9";
      const visualAxisY = this.cam.rotation % 2 === 0 ? bridge.axis === "y" : bridge.axis === "x";
      ctx.save();
      ctx.fillStyle = isWood ? "rgba(66, 40, 22, 0.78)" : "rgba(98, 92, 84, 0.85)";
      ctx.beginPath();
      ctx.moveTo(sx - hw, sy);
      ctx.lineTo(sx, sy + hh);
      ctx.lineTo(sx, sy + hh + 10 * this.cam.zoom);
      ctx.lineTo(sx - hw, sy + 10 * this.cam.zoom);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(sx + hw, sy);
      ctx.lineTo(sx, sy + hh);
      ctx.lineTo(sx, sy + hh + 10 * this.cam.zoom);
      ctx.lineTo(sx + hw, sy + 10 * this.cam.zoom);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(sx, sy - hh * 0.96);
      ctx.lineTo(sx + hw * 0.96, sy);
      ctx.lineTo(sx, sy + hh * 0.96);
      ctx.lineTo(sx - hw * 0.96, sy);
      ctx.closePath();
      ctx.fillStyle = deckColor;
      ctx.fill();
      ctx.strokeStyle = edgeColor;
      ctx.lineWidth = 1.4 * this.cam.zoom;
      ctx.stroke();
      ctx.strokeStyle = isWood ? "rgba(54, 30, 14, 0.45)" : "rgba(84, 76, 66, 0.28)";
      ctx.lineWidth = 1 * this.cam.zoom;
      for (let i = -2; i <= 2; i++) {
        const f = i * 0.28;
        if (visualAxisY) {
          ctx.beginPath();
          ctx.moveTo(sx - hw * 0.46 + f * hw * 0.46, sy - hh * 0.46 + f * hh * 0.46);
          ctx.lineTo(sx + hw * 0.46 + f * hw * 0.46, sy + hh * 0.46 - f * hh * 0.46);
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.moveTo(sx - hw * 0.46 - f * hw * 0.46, sy + hh * 0.46 + f * hh * 0.46);
          ctx.lineTo(sx + hw * 0.46 - f * hw * 0.46, sy - hh * 0.46 + f * hh * 0.46);
          ctx.stroke();
        }
      }
      const drawEdgeRail = (side) => {
        const sides = ["NW", "NE", "SE", "SW"];
        const s = sides[(sides.indexOf(side) + this.cam.rotation) % 4];
        let x1 = 0, y1 = 0, x2 = 0, y2 = 0;
        if (s === "NW") {
          x1 = sx - hw;
          y1 = sy;
          x2 = sx;
          y2 = sy - hh;
        } else if (s === "NE") {
          x1 = sx;
          y1 = sy - hh;
          x2 = sx + hw;
          y2 = sy;
        } else if (s === "SE") {
          x1 = sx + hw;
          y1 = sy;
          x2 = sx;
          y2 = sy + hh;
        } else {
          x1 = sx - hw;
          y1 = sy;
          x2 = sx;
          y2 = sy + hh;
        }
        ctx.strokeStyle = railColor;
        ctx.lineWidth = (isWood ? 3.2 : 4.2) * this.cam.zoom;
        ctx.beginPath();
        ctx.moveTo(x1, y1 - 3 * this.cam.zoom);
        ctx.lineTo(x2, y2 - 3 * this.cam.zoom);
        ctx.stroke();
        ctx.strokeStyle = edgeColor;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(x1, y1 - 4.5 * this.cam.zoom);
        ctx.lineTo(x2, y2 - 4.5 * this.cam.zoom);
        ctx.stroke();
      };
      if (bridge.axis === "y") {
        if (!getBridgeAt(engine.state, bx - 1, by)) drawEdgeRail("NW");
        if (!getBridgeAt(engine.state, bx + 1, by)) drawEdgeRail("SE");
      } else {
        if (!getBridgeAt(engine.state, bx, by - 1)) drawEdgeRail("NE");
        if (!getBridgeAt(engine.state, bx, by + 1)) drawEdgeRail("SW");
      }
      ctx.restore();
    }
    drawStaircase(sx, sy, tw, th, eh, dir) {
      const ctx = this.ctx;
      const hw = tw / 2;
      const hh = th / 2;
      const dirs = ["N", "E", "S", "W"];
      const sDir = dirs[(dirs.indexOf(dir) + this.cam.rotation) % 4];
      const steps = 4;
      ctx.save();
      for (let i = 0; i < steps; i++) {
        const t = i / steps;
        const lift = (t + 1 / steps) * eh * 0.92;
        const stepW = hw * 0.72;
        const stepH = hh * 0.72;
        let ox = 0;
        let oy = 0;
        const off = t - 0.38;
        switch (sDir) {
          case "N":
            ox = off * hw * 0.65;
            oy = -off * hh * 0.65;
            break;
          case "E":
            ox = off * hw * 0.65;
            oy = off * hh * 0.65;
            break;
          case "S":
            ox = -off * hw * 0.65;
            oy = off * hh * 0.65;
            break;
          case "W":
            ox = -off * hw * 0.65;
            oy = -off * hh * 0.65;
            break;
        }
        const cx = sx + ox;
        const cy = sy + oy - lift * 0.45;
        ctx.beginPath();
        ctx.moveTo(cx, cy - stepH * 0.36);
        ctx.lineTo(cx + stepW * 0.48, cy);
        ctx.lineTo(cx, cy + stepH * 0.36);
        ctx.lineTo(cx - stepW * 0.48, cy);
        ctx.closePath();
        ctx.fillStyle = i % 2 === 0 ? "#e5dbc2" : "#d5c7a8";
        ctx.fill();
        ctx.strokeStyle = "rgba(58, 46, 36, 0.42)";
        ctx.lineWidth = 0.9;
        ctx.stroke();
        ctx.fillStyle = "#8b8070";
        ctx.fillRect(cx - stepW * 0.32, cy + stepH * 0.12, stepW * 0.64, 3.2 * this.cam.zoom);
      }
      ctx.restore();
    }
    drawLowWall(sx, sy, tw, th, wall) {
      const ctx = this.ctx;
      const hw = tw / 2;
      const hh = th / 2;
      const h = 11 * this.cam.zoom;
      const sides = ["NW", "NE", "SE", "SW"];
      const s = sides[(sides.indexOf(wall.side) + this.cam.rotation) % 4];
      let x1 = 0, y1 = 0, x2 = 0, y2 = 0;
      switch (s) {
        case "NW":
          x1 = sx - hw;
          y1 = sy;
          x2 = sx;
          y2 = sy - hh;
          break;
        case "NE":
          x1 = sx;
          y1 = sy - hh;
          x2 = sx + hw;
          y2 = sy;
          break;
        case "SE":
          x1 = sx + hw;
          y1 = sy;
          x2 = sx;
          y2 = sy + hh;
          break;
        case "SW":
          x1 = sx - hw;
          y1 = sy;
          x2 = sx;
          y2 = sy + hh;
          break;
      }
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.lineTo(x2, y2 - h);
      ctx.lineTo(x1, y1 - h);
      ctx.closePath();
      ctx.fillStyle = s === "NW" || s === "SW" ? "#cfc2a6" : "#968c7c";
      ctx.fill();
      ctx.strokeStyle = "rgba(46, 36, 32, 0.55)";
      ctx.lineWidth = 1.1;
      ctx.stroke();
      ctx.strokeStyle = "#efe5ca";
      ctx.lineWidth = 2.6 * this.cam.zoom;
      ctx.beginPath();
      ctx.moveTo(x1, y1 - h);
      ctx.lineTo(x2, y2 - h);
      ctx.stroke();
      ctx.restore();
    }
    drawCliffVines(sx, sy, tw, th, depth, time, seed) {
      const ctx = this.ctx;
      const hw = tw / 2;
      const hh = th / 2;
      ctx.save();
      for (let i = 0; i < 3; i++) {
        const f = 0.2 + i * 0.28;
        const side = i % 2 === 0 ? -1 : 1;
        const vx = sx + side * hw * f;
        const vy = sy + hh * (1 - f);
        const len = Math.min(depth * 0.78, (18 + (seed * 13 + i * 19) % 24) * this.cam.zoom);
        const sway = Math.sin(time * 1.9 + seed + i) * 2.4 * this.cam.zoom;
        ctx.strokeStyle = "#4e6331";
        ctx.lineWidth = 2 * this.cam.zoom;
        ctx.beginPath();
        ctx.moveTo(vx, vy + 1);
        ctx.quadraticCurveTo(vx + sway, vy + len * 0.5, vx + sway * 1.4, vy + len);
        ctx.stroke();
        ctx.fillStyle = i === 1 ? "#8fa14e" : "#6f873c";
        for (let d = 5; d < len; d += 7 * this.cam.zoom) {
          const lx = vx + sway * (d / len) + (d % 2 === 0 ? -2.5 : 2.5) * this.cam.zoom;
          ctx.beginPath();
          ctx.ellipse(lx, vy + d, 3.2 * this.cam.zoom, 2 * this.cam.zoom, 0.3, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
    }
    drawBlock(engine, x, y, elev, time, pal) {
      const ctx = this.ctx;
      const { sx, sy, tw, th, eh } = this.project(engine, x, y, elev);
      const hw = tw / 2;
      const hh = th / 2;
      const terrain = engine.getTerrain(x, y);
      const bridge = getBridgeAt(engine.state, x, y);
      const isOpenBridge = bridge && engine.state.stage.waterTiles.every((w) => w.x !== x || w.y !== y);
      if (isOpenBridge && bridge) {
        this.drawBridgeDeck(engine, x, y, sx, sy, tw, th, bridge);
        return;
      }
      const depth = (elev + 2.6) * eh;
      this.drawTexturedFace(sx, sy, tw, th, depth, "left", x, y, pal);
      this.drawTexturedFace(sx, sy, tw, th, depth, "right", x + 3, y + 7, pal);
      if (terrain === "grass") {
        ctx.fillStyle = "rgba(104, 126, 56, 0.86)";
        ctx.beginPath();
        ctx.moveTo(sx - hw, sy);
        ctx.lineTo(sx, sy + hh);
        ctx.lineTo(sx, sy + hh + 5 * this.cam.zoom);
        ctx.lineTo(sx - hw, sy + 5 * this.cam.zoom);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = "rgba(64, 82, 36, 0.84)";
        ctx.beginPath();
        ctx.moveTo(sx + hw, sy);
        ctx.lineTo(sx, sy + hh);
        ctx.lineTo(sx, sy + hh + 4.5 * this.cam.zoom);
        ctx.lineTo(sx + hw, sy + 4.5 * this.cam.zoom);
        ctx.closePath();
        ctx.fill();
      }
      if (engine.state.stage.vines.some((v) => v.x === x && v.y === y)) {
        this.drawCliffVines(sx, sy, tw, th, depth, time, x * 7 + y * 13);
      }
      const texKey = bridge ? "water" : terrain === "abyss" || terrain === "bridge" ? "stone" : terrain;
      this.drawTexturedDiamond(sx, sy, tw + 0.6, th + 0.6, texKey, x, y);
      if (texKey === "water") {
        const sh = 0.16 + Math.sin(time * 2.8 + x * 1.1 + y * 0.9) * 0.08;
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(sx, sy - hh);
        ctx.lineTo(sx + hw, sy);
        ctx.lineTo(sx, sy + hh);
        ctx.lineTo(sx - hw, sy);
        ctx.closePath();
        ctx.fillStyle = `rgba(176, 240, 248, ${sh})`;
        ctx.fill();
        ctx.restore();
      } else {
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(sx, sy - hh);
        ctx.lineTo(sx + hw, sy);
        ctx.lineTo(sx, sy + hh);
        ctx.lineTo(sx - hw, sy);
        ctx.closePath();
        ctx.fillStyle = pal.warmTop;
        ctx.fill();
        if ((x + y) % 2 === 1) {
          ctx.fillStyle = "rgba(40, 34, 28, 0.05)";
          ctx.fill();
        }
        ctx.restore();
      }
      if (getElev(engine.state, x - 1, y) > elev || getElev(engine.state, x, y - 1) > elev) {
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(sx, sy - hh);
        ctx.lineTo(sx + hw, sy);
        ctx.lineTo(sx, sy + hh);
        ctx.lineTo(sx - hw, sy);
        ctx.closePath();
        const ao = ctx.createLinearGradient(sx - hw * 0.5, sy - hh * 0.5, sx + hw * 0.4, sy + hh * 0.4);
        ao.addColorStop(0, "rgba(22, 28, 46, 0.24)");
        ao.addColorStop(1, "rgba(22, 28, 46, 0.02)");
        ctx.fillStyle = ao;
        ctx.fill();
        ctx.restore();
      }
      ctx.strokeStyle = "rgba(62, 50, 38, 0.24)";
      ctx.lineWidth = 0.95;
      this.traceRoundedPoly(
        [
          { x: sx, y: sy - hh * 0.94 },
          { x: sx + hw * 0.94, y: sy },
          { x: sx, y: sy + hh * 0.94 },
          { x: sx - hw * 0.94, y: sy }
        ],
        0.14
      );
      ctx.stroke();
      if (elev >= 1) {
        ctx.strokeStyle = "rgba(255, 245, 206, 0.34)";
        ctx.lineWidth = 1.2 * this.cam.zoom;
        ctx.beginPath();
        ctx.moveTo(sx - hw + 1, sy);
        ctx.lineTo(sx, sy - hh + 1);
        ctx.stroke();
      }
      if (bridge) {
        this.drawBridgeDeck(engine, x, y, sx, sy - 2 * this.cam.zoom, tw, th, bridge);
      }
      const stair = engine.state.stage.stairs.find((st) => st.x === x && st.y === y);
      if (stair) {
        this.drawStaircase(sx, sy, tw, th, eh, stair.dir);
      }
      const wallsHere = engine.state.stage.walls.filter((w) => w.x === x && w.y === y);
      for (const w of wallsHere) {
        this.drawLowWall(sx, sy, tw, th, w);
      }
      const wf = engine.state.stage.waterfallEdges.find((w) => w.x === x && w.y === y);
      if (wf && texKey === "water" && this.cam.rotation === 0) {
        const next = wf.side === "right" ? { x: x + 1, y } : { x, y: y + 1 };
        if (getElev(engine.state, next.x, next.y) < 0) {
          this.drawWaterfall(sx, sy, tw, th, depth + 150 * this.cam.zoom, wf.side, time, pal);
        }
      }
    }
    drawWaterfall(sx, sy, tw, th, dropLen, side, time, pal) {
      const ctx = this.ctx;
      const hw = tw / 2;
      const hh = th / 2;
      ctx.save();
      ctx.beginPath();
      if (side === "left") {
        ctx.moveTo(sx - hw * 0.92, sy + 1);
        ctx.lineTo(sx - hw * 0.06, sy + hh - 1);
        ctx.lineTo(sx - hw * 0.06, sy + hh + dropLen);
        ctx.lineTo(sx - hw * 0.92, sy + dropLen);
      } else {
        ctx.moveTo(sx + hw * 0.92, sy + 1);
        ctx.lineTo(sx + hw * 0.06, sy + hh - 1);
        ctx.lineTo(sx + hw * 0.06, sy + hh + dropLen);
        ctx.lineTo(sx + hw * 0.92, sy + dropLen);
      }
      ctx.closePath();
      const g = ctx.createLinearGradient(0, sy, 0, sy + hh + dropLen);
      g.addColorStop(0, "rgba(132, 224, 236, 0.92)");
      g.addColorStop(0.28, "rgba(66, 158, 182, 0.78)");
      g.addColorStop(0.58, "rgba(164, 226, 238, 0.36)");
      g.addColorStop(0.84, "rgba(244, 242, 234, 0.08)");
      g.addColorStop(1, "rgba(244, 242, 234, 0)");
      ctx.fillStyle = g;
      ctx.fill();
      ctx.clip();
      ctx.strokeStyle = "rgba(246, 252, 255, 0.56)";
      ctx.lineWidth = 2 * this.cam.zoom;
      const dir = side === "left" ? -1 : 1;
      for (let i = 0; i < 6; i++) {
        const f = (i + 0.5) / 6;
        const ox = sx + dir * hw * f * 0.86;
        const oyBase = sy + hh * (1 - f);
        const scroll = (time * 90 + i * 37) % (dropLen * 0.9);
        ctx.globalAlpha = Math.max(0, 1 - scroll / (dropLen * 0.85));
        ctx.beginPath();
        ctx.moveTo(ox, oyBase + scroll - 22);
        ctx.lineTo(ox, oyBase + scroll + 14);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      ctx.restore();
      const mistX = sx + (side === "left" ? -hw * 0.46 : hw * 0.46);
      const mistY = sy + hh + dropLen * 0.55;
      for (let i = 0; i < 3; i++) {
        const drift = Math.sin(time * 1.4 + i * 2.1) * 9 * this.cam.zoom;
        const r = (32 + i * 15) * this.cam.zoom;
        const mg = ctx.createRadialGradient(
          mistX + drift + (i - 1) * 12 * this.cam.zoom,
          mistY + i * 12 * this.cam.zoom,
          2,
          mistX + drift + (i - 1) * 12 * this.cam.zoom,
          mistY + i * 12 * this.cam.zoom,
          r
        );
        mg.addColorStop(0, pal.mistTint);
        mg.addColorStop(0.55, pal.mistTint.replace(/[\d.]+\)$/, "0.14)"));
        mg.addColorStop(1, "rgba(232, 238, 242, 0)");
        ctx.fillStyle = mg;
        ctx.beginPath();
        ctx.arc(mistX + drift + (i - 1) * 12 * this.cam.zoom, mistY + i * 12 * this.cam.zoom, r, 0, Math.PI * 2);
        ctx.fill();
      }
      const x1 = side === "left" ? sx - hw * 0.9 : sx + hw * 0.9;
      const x2 = side === "left" ? sx - hw * 0.08 : sx + hw * 0.08;
      ctx.strokeStyle = "rgba(245, 253, 255, 0.85)";
      ctx.lineWidth = 3.2 * this.cam.zoom;
      ctx.beginPath();
      ctx.moveTo(x1, sy + 2);
      ctx.lineTo(x2, sy + hh);
      ctx.stroke();
    }
    traceRoundedPoly(pts, radiusRatio = 0.14) {
      const ctx = this.ctx;
      const n = pts.length;
      ctx.beginPath();
      for (let i = 0; i < n; i++) {
        const prev = pts[(i + n - 1) % n];
        const curr = pts[i];
        const next = pts[(i + 1) % n];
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
    drawPaintedTileQuad(engine, x, y, elev, fill, stroke, lw = 1.4, inset = 1, extrude3D = false, extraOffsetZ, skirtColor, hasNeighborAtOrAbove) {
      const cfg = engine.state.stage.paintedBackdrop;
      if (!cfg) return;
      const rect = getPaintedRect(cfg, this.cam, this.width, this.height);
      const raw = paintedTileCorners(x, y, elev, cfg, rect, extraOffsetZ);
      const center = paintedProject(x, y, elev, cfg, rect, extraOffsetZ === void 0, extraOffsetZ);
      const q = inset === 1 ? raw : raw.map((pt) => ({
        x: center.sx + (pt.x - center.sx) * inset,
        y: center.sy + (pt.y - center.sy) * inset
      }));
      const ctx = this.ctx;
      ctx.save();
      if (extrude3D && elev > 0) {
        const skirtH = Math.min(18, 8 * this.cam.zoom);
        const drawSkirt = (a, b, col) => {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.lineTo(b.x, b.y + skirtH);
          ctx.lineTo(a.x, a.y + skirtH);
          ctx.closePath();
          ctx.fillStyle = col;
          ctx.fill();
        };
        const checkNeighbor = hasNeighborAtOrAbove ?? ((nx, ny, e) => engine.getElev(nx, ny) >= e);
        const leftCol = skirtColor ? `rgba(${Math.round(skirtColor[0] * 0.62)}, ${Math.round(skirtColor[1] * 0.62)}, ${Math.round(skirtColor[2] * 0.62)}, 0.28)` : "rgba(220, 195, 130, 0.24)";
        const rightCol = skirtColor ? `rgba(${Math.round(skirtColor[0] * 0.36)}, ${Math.round(skirtColor[1] * 0.36)}, ${Math.round(skirtColor[2] * 0.36)}, 0.34)` : "rgba(54, 62, 82, 0.34)";
        if (!checkNeighbor(x, y + 1, elev)) drawSkirt(q[3], q[2], leftCol);
        if (!checkNeighbor(x + 1, y, elev)) drawSkirt(q[2], q[1], rightCol);
      }
      this.traceRoundedPoly(q, 0.15);
      if (fill) {
        ctx.fillStyle = fill;
        ctx.fill();
      }
      if (stroke) {
        ctx.strokeStyle = stroke;
        ctx.lineWidth = lw;
        ctx.stroke();
      }
      ctx.restore();
    }
    drawTileHighlight(sx, sy, tw, th, fill, stroke, pulse = 0) {
      const ctx = this.ctx;
      const sc = 0.85 + pulse * 0.025;
      const hw = tw / 2 * sc;
      const hh = th / 2 * sc;
      ctx.save();
      this.traceRoundedPoly(
        [
          { x: sx, y: sy - hh },
          { x: sx + hw, y: sy },
          { x: sx, y: sy + hh },
          { x: sx - hw, y: sy }
        ],
        0.16
      );
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 2.1 * this.cam.zoom;
      ctx.stroke();
      ctx.restore();
    }
    drawProp(engine, x, y, elev, prop, time, extraOffsetZ) {
      const ctx = this.ctx;
      const { sx, sy, tw, th } = this.project(engine, x, y, elev, extraOffsetZ);
      const img = this.bank.props[prop];
      if (!img || !img.complete || img.naturalWidth === 0) return;
      ctx.save();
      if (prop === "grass-tuft") {
        const w = tw * 0.72;
        const h = w * 0.66;
        const sway = Math.sin(time * 2.1 + x * 1.3 + y * 0.7) * 0.06;
        ctx.translate(sx, sy + th * 0.14);
        ctx.transform(1, 0, sway, 1, 0, 0);
        ctx.drawImage(img, -w / 2, -h * 0.92, w, h);
        ctx.restore();
        return;
      }
      ctx.fillStyle = "rgba(26, 30, 44, 0.30)";
      ctx.beginPath();
      ctx.ellipse(sx + 5 * this.cam.zoom, sy + 2 * this.cam.zoom, tw * 0.3, th * 0.27, 0.18, 0, Math.PI * 2);
      ctx.fill();
      if (prop === "pillar" || prop === "pillar-broken") {
        const h = tw * (prop === "pillar" ? 1.56 : 1.24);
        const w = h * 0.68;
        ctx.drawImage(img, sx - w / 2, sy - h * 0.92 + th * 0.16, w, h);
      } else if (prop === "shrine") {
        const h = tw * 1.28;
        const w = h * 0.8;
        const pulse = 0.5 + Math.sin(time * 3.1) * 0.5;
        ctx.strokeStyle = `rgba(125, 224, 248, ${0.28 + pulse * 0.24})`;
        ctx.lineWidth = 2 * this.cam.zoom;
        ctx.beginPath();
        ctx.ellipse(sx, sy, tw * 0.54, th * 0.5, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.drawImage(img, sx - w / 2, sy - h * 0.92 + th * 0.16 + Math.sin(time * 2.5) * 2.2, w, h);
      } else if (prop === "barrel-explosive") {
        const pulse = 0.5 + Math.sin(time * 4.5 + x) * 0.5;
        const glow = ctx.createRadialGradient(sx, sy - tw * 0.25, 3, sx, sy - tw * 0.25, tw * 0.54);
        glow.addColorStop(0, `rgba(255, 130, 42, ${0.28 + pulse * 0.18})`);
        glow.addColorStop(1, "rgba(255, 100, 30, 0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(sx, sy - tw * 0.25, tw * 0.54, 0, Math.PI * 2);
        ctx.fill();
        const s = tw * 0.72;
        ctx.drawImage(img, sx - s / 2, sy - s * 0.9 + th * 0.16, s, s);
      } else if (prop === "barrel" || prop === "crate") {
        const s = tw * 0.74;
        ctx.drawImage(img, sx - s / 2, sy - s * 0.9 + th * 0.16, s, s);
      } else if (prop === "boulder") {
        const w = tw * 0.86;
        const h = w * 0.82;
        ctx.drawImage(img, sx - w / 2, sy - h * 0.84 + th * 0.16, w, h);
      }
      ctx.restore();
    }
    drawUnit(engine, u, time, dt) {
      const ctx = this.ctx;
      const v = this.ensureVisual(engine, u);
      if (v.pathQueue.length > 0) {
        const next = v.pathQueue[0];
        const nextTile = getTileAt(engine.state, next.x, next.y, next.layerId);
        const targetZ = Math.max(0, nextTile?.elev ?? engine.getElev(next.x, next.y));
        const targetOffZ = nextTile?.offsetZ ?? 0;
        v.hopT += dt * 6;
        if (v.hopT >= 1) {
          v.x = next.x;
          v.y = next.y;
          v.z = targetZ;
          v.offZ = targetOffZ;
          v.hopT = 0;
          v.pathQueue.shift();
        } else {
          v.x += (next.x - v.x) * Math.min(1, dt * 15);
          v.y += (next.y - v.y) * Math.min(1, dt * 15);
          v.z += (targetZ - v.z) * Math.min(1, dt * 15);
          v.offZ += (targetOffZ - v.offZ) * Math.min(1, dt * 15);
        }
      } else if (!u.falling) {
        const unitTile = getUnitTile(engine.state, u);
        const tz = Math.max(0, unitTile?.elev ?? engine.getElev(u.x, u.y));
        const tOffZ = unitTile?.offsetZ ?? 0;
        v.x += (u.x - v.x) * Math.min(1, dt * 15);
        v.y += (u.y - v.y) * Math.min(1, dt * 15);
        v.z += (tz - v.z) * Math.min(1, dt * 15);
        v.offZ += (tOffZ - v.offZ) * Math.min(1, dt * 15);
      }
      v.lungeX *= Math.pow(0.01, dt);
      v.lungeY *= Math.pow(0.01, dt);
      if (v.flash > 0) v.flash = Math.max(0, v.flash - dt);
      const hopArc = v.pathQueue.length > 0 ? Math.sin(v.hopT * Math.PI) * 14 * this.cam.zoom : 0;
      const p = this.project(
        engine,
        v.x,
        v.y,
        v.z,
        engine.state.stage.paintedBackdrop ? v.offZ : void 0
      );
      const bobSpeed = u.flying ? 5.2 : 3;
      const bobAmp = u.flying ? 5.2 : 1.6;
      const bob = Math.sin(time * bobSpeed + v.bobSeed) * bobAmp * this.cam.zoom;
      const hoverLift = u.flying ? 11 * this.cam.zoom : 0;
      const size = p.tw * (u.isBoss ? 1.24 : u.flying ? 1.12 : 1.02);
      const spr = this.bank.sprites[u.sprite];
      if (!spr || !spr.complete || spr.naturalWidth === 0) return;
      if (u.falling || v.fallT > 0) {
        v.fallT += dt;
        ctx.save();
        const fallY = p.sy + v.fallT * v.fallT * 560 * this.cam.zoom;
        ctx.translate(p.sx, fallY - size * 0.35);
        ctx.rotate(v.fallT * 8.5);
        const sc = Math.max(0.08, 1 - v.fallT * 0.95);
        ctx.scale(sc, sc);
        ctx.globalAlpha = Math.max(0, 1 - v.fallT * 1.05);
        ctx.drawImage(spr, -size / 2, -size / 2, size, size);
        ctx.restore();
        return;
      }
      const sx = p.sx + v.lungeX;
      const sy = p.sy + v.lungeY;
      ctx.save();
      ctx.fillStyle = u.flying ? "rgba(22, 26, 40, 0.24)" : "rgba(22, 26, 40, 0.38)";
      const shScale = u.flying ? 0.25 : 0.31;
      ctx.beginPath();
      ctx.ellipse(p.sx + 4 * this.cam.zoom, p.sy + 3 * this.cam.zoom, p.tw * shScale, p.th * 0.27, 0.16, 0, Math.PI * 2);
      ctx.fill();
      const act = engine.getActive();
      const isActiveUnit = Boolean(act && act.id === u.id);
      if (isActiveUnit) {
        const rp = 0.5 + Math.sin(time * 4.8) * 0.5;
        const isHeroAct = u.team === "hero";
        const glowRgb = isHeroAct ? "254, 224, 102" : "251, 130, 102";
        const spot = ctx.createRadialGradient(p.sx, p.sy, 2, p.sx, p.sy, p.tw * 0.58);
        spot.addColorStop(0, `rgba(${glowRgb}, ${0.38 + rp * 0.16})`);
        spot.addColorStop(1, `rgba(${glowRgb}, 0)`);
        ctx.fillStyle = spot;
        ctx.beginPath();
        ctx.ellipse(p.sx, p.sy + 1, p.tw * 0.56, p.th * 0.5, 0, 0, Math.PI * 2);
        ctx.fill();
        const beam = ctx.createLinearGradient(p.sx, p.sy - size * 1.15, p.sx, p.sy + 6);
        beam.addColorStop(0, `rgba(${glowRgb}, 0)`);
        beam.addColorStop(0.65, `rgba(${glowRgb}, ${0.14 + rp * 0.08})`);
        beam.addColorStop(1, `rgba(${glowRgb}, 0.24)`);
        ctx.fillStyle = beam;
        ctx.fillRect(p.sx - p.tw * 0.3, p.sy - size * 1.15, p.tw * 0.6, size * 1.15 + 6);
        ctx.strokeStyle = `rgba(${glowRgb}, ${0.42 + rp * 0.28})`;
        ctx.lineWidth = 1.6 * this.cam.zoom;
        ctx.beginPath();
        ctx.ellipse(p.sx, p.sy + 1, p.tw * (0.48 + rp * 0.06), p.th * (0.43 + rp * 0.05), 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = `rgba(${glowRgb}, ${0.88 + rp * 0.12})`;
        ctx.lineWidth = 3 * this.cam.zoom;
        ctx.beginPath();
        ctx.ellipse(p.sx, p.sy + 1, p.tw * (0.37 + rp * 0.025), p.th * (0.33 + rp * 0.025), 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      const fOff = facingToScreenOffset(u.facing, this.cam.rotation);
      ctx.fillStyle = u.team === "hero" ? "rgba(254, 240, 138, 0.92)" : "rgba(251, 146, 146, 0.85)";
      ctx.beginPath();
      ctx.arc(p.sx + fOff.dx * p.tw * 0.4, p.sy + fOff.dy * p.tw * 0.4, 2.8 * this.cam.zoom, 0, Math.PI * 2);
      ctx.fill();
      const wantRight = facingIsScreenRight(u.facing, this.cam.rotation);
      const baseFacesRight = u.team === "hero";
      const flipX = wantRight !== baseFacesRight;
      const drawY = sy - size * 0.88 + bob - hopArc - hoverLift + p.th * 0.14;
      ctx.save();
      ctx.translate(sx, drawY + size / 2);
      if (flipX) ctx.scale(-1, 1);
      ctx.drawImage(spr, -size / 2, -size / 2, size, size);
      if (v.flash > 0) {
        const fl = this.bank.spriteFlashes[u.sprite];
        if (fl) {
          ctx.globalAlpha = Math.min(0.88, v.flash / 0.22 * 0.9);
          ctx.drawImage(fl, -size / 2, -size / 2, size, size);
        }
      }
      ctx.restore();
      const bw = p.tw * (u.isBoss ? 0.78 : 0.64);
      const bh = 4.8 * this.cam.zoom;
      const bx = sx - bw / 2;
      const by = drawY - 4 * this.cam.zoom;
      ctx.fillStyle = "rgba(16, 22, 36, 0.92)";
      ctx.fillRect(bx - 1.1, by - 1.1, bw + 2.2, bh + 2.2);
      ctx.strokeStyle = "rgba(224, 198, 130, 0.55)";
      ctx.lineWidth = 0.8;
      ctx.strokeRect(bx - 1.1, by - 1.1, bw + 2.2, bh + 2.2);
      const hpPct = Math.max(0, u.hp / u.maxHp);
      ctx.fillStyle = u.team === "hero" ? "#63c5ea" : u.isBoss ? "#d94848" : "#e0635a";
      ctx.fillRect(bx, by, bw * hpPct, bh);
      if (u.statuses.shield > 0) {
        ctx.fillStyle = "rgba(224, 248, 255, 0.92)";
        ctx.fillRect(bx, by, bw * Math.min(1, u.statuses.shield / u.maxHp), bh * 0.45);
      }
      ctx.save();
      ctx.translate(bx - 5 * this.cam.zoom, by + bh / 2);
      ctx.rotate(Math.PI / 4);
      ctx.fillStyle = u.emblemBg;
      ctx.fillRect(-4.6 * this.cam.zoom, -4.6 * this.cam.zoom, 9.2 * this.cam.zoom, 9.2 * this.cam.zoom);
      ctx.strokeStyle = "#f3d98c";
      ctx.lineWidth = 1;
      ctx.strokeRect(-4.6 * this.cam.zoom, -4.6 * this.cam.zoom, 9.2 * this.cam.zoom, 9.2 * this.cam.zoom);
      ctx.restore();
      let sxBadge = bx;
      if (u.statuses.burn > 0) {
        ctx.font = `bold ${Math.round(10 * this.cam.zoom)}px sans-serif`;
        ctx.fillText("\u{1F525}", sxBadge, by - 3 * this.cam.zoom);
        sxBadge += 13 * this.cam.zoom;
      }
      if (u.statuses.vulnerable > 0) {
        ctx.font = `bold ${Math.round(10 * this.cam.zoom)}px sans-serif`;
        ctx.fillText("\u26A0", sxBadge, by - 3 * this.cam.zoom);
      }
      if (isActiveUnit) {
        const chevBob = Math.sin(time * 5.8) * 3.5 * this.cam.zoom;
        const cy = by - 12 * this.cam.zoom + chevBob;
        const cw = 7.5 * this.cam.zoom;
        const ch = 8.5 * this.cam.zoom;
        ctx.save();
        ctx.shadowColor = u.team === "hero" ? "#facc15" : "#f87171";
        ctx.shadowBlur = 10 * this.cam.zoom;
        ctx.fillStyle = u.team === "hero" ? "#fef08a" : "#fca5a5";
        ctx.strokeStyle = "#1e1b24";
        ctx.lineWidth = 1.6 * this.cam.zoom;
        ctx.beginPath();
        ctx.moveTo(sx, cy + ch);
        ctx.lineTo(sx - cw, cy);
        ctx.lineTo(sx + cw, cy);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
    }
    drawKnockbackAndPreview(engine, act, sk, pv, time) {
      const ctx = this.ctx;
      for (const c of pv.affectedTiles) {
        const tile = getTileAt(engine.state, c.x, c.y, c.layerId);
        if (!tile) continue;
        const e = tile.elev;
        const offZ = engine.state.stage.paintedBackdrop ? tile.offsetZ : void 0;
        const p = this.project(engine, c.x, c.y, e, offZ);
        const isHeal = sk.kind === "heal" || sk.kind === "buff";
        if (engine.state.stage.paintedBackdrop) {
          this.drawPaintedTileQuad(
            engine,
            c.x,
            c.y,
            e,
            isHeal ? "rgba(74, 222, 128, 0.34)" : "rgba(249, 115, 22, 0.36)",
            isHeal ? "rgba(187, 247, 208, 0.96)" : "rgba(254, 215, 170, 0.96)",
            2.2 * this.cam.zoom,
            0.9 + Math.sin(time * 8) * 0.025,
            false,
            offZ
          );
        } else {
          this.drawTileHighlight(
            p.sx,
            p.sy,
            p.tw,
            p.th,
            isHeal ? "rgba(74, 222, 128, 0.34)" : "rgba(249, 115, 22, 0.34)",
            isHeal ? "rgba(187, 247, 208, 0.95)" : "rgba(254, 215, 170, 0.95)",
            Math.sin(time * 8)
          );
        }
        if (getProp(engine.state, c.x, c.y, c.layerId) === "barrel-explosive") {
          ctx.save();
          ctx.font = `800 ${Math.round(11 * this.cam.zoom)}px sans-serif`;
          ctx.textAlign = "center";
          ctx.strokeStyle = "#1c120d";
          ctx.lineWidth = 3;
          ctx.strokeText("BOOM!", p.sx, p.sy - 24 * this.cam.zoom);
          ctx.fillStyle = "#fde047";
          ctx.fillText("BOOM!", p.sx, p.sy - 24 * this.cam.zoom);
          ctx.restore();
        }
      }
      for (const kb of pv.knockbacks) {
        const fromTile = getTileAt(engine.state, kb.from.x, kb.from.y, kb.from.layerId);
        const e1 = Math.max(0, fromTile?.elev ?? engine.getElev(kb.from.x, kb.from.y));
        const p1 = this.project(engine, kb.from.x, kb.from.y, e1, engine.state.stage.paintedBackdrop ? fromTile?.offsetZ ?? 0 : void 0);
        const p2 = kb.destElev < 0 ? this.project(engine, kb.to.x, kb.to.y, Math.max(0, e1 - 1), engine.state.stage.paintedBackdrop ? 0 : void 0) : this.projectRef(engine, kb.to, kb.destElev);
        const mx = (p1.sx + p2.sx) / 2;
        const my = Math.min(p1.sy, p2.sy) - 34 * this.cam.zoom;
        ctx.save();
        ctx.strokeStyle = kb.outcome === "ringout" ? "#ef4444" : kb.outcome === "barrel-boom" ? "#facc15" : "#fb923c";
        ctx.lineWidth = 3.2 * this.cam.zoom;
        ctx.beginPath();
        ctx.moveTo(p1.sx, p1.sy - 12 * this.cam.zoom);
        ctx.quadraticCurveTo(mx, my, p2.sx, p2.sy - 12 * this.cam.zoom);
        ctx.stroke();
        const ang = Math.atan2(p2.sy - 12 * this.cam.zoom - my, p2.sx - mx);
        ctx.fillStyle = ctx.strokeStyle;
        ctx.beginPath();
        ctx.moveTo(p2.sx, p2.sy - 12 * this.cam.zoom);
        ctx.lineTo(p2.sx - Math.cos(ang - 0.5) * 10 * this.cam.zoom, p2.sy - 12 * this.cam.zoom - Math.sin(ang - 0.5) * 10 * this.cam.zoom);
        ctx.lineTo(p2.sx - Math.cos(ang + 0.5) * 10 * this.cam.zoom, p2.sy - 12 * this.cam.zoom - Math.sin(ang + 0.5) * 10 * this.cam.zoom);
        ctx.closePath();
        ctx.fill();
        if (kb.outcome === "ringout") {
          const sc = 1 + Math.sin(time * 11) * 0.14;
          ctx.translate(p2.sx, p2.sy - 24 * this.cam.zoom);
          ctx.scale(sc, sc);
          ctx.fillStyle = "rgba(185, 28, 28, 0.94)";
          ctx.strokeStyle = "#fef08a";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(0, -15 * this.cam.zoom);
          ctx.lineTo(14 * this.cam.zoom, 9 * this.cam.zoom);
          ctx.lineTo(-14 * this.cam.zoom, 9 * this.cam.zoom);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.font = `bold ${Math.round(12 * this.cam.zoom)}px sans-serif`;
          ctx.textAlign = "center";
          ctx.fillStyle = "#fff";
          ctx.fillText("!", 0, 5 * this.cam.zoom);
        } else if (kb.outcome === "collision-unit" || kb.outcome === "collision-prop") {
          ctx.font = `800 ${Math.round(11 * this.cam.zoom)}px sans-serif`;
          ctx.textAlign = "center";
          ctx.strokeStyle = "#18141c";
          ctx.lineWidth = 3;
          ctx.strokeText(`\u{1F4A5} -${kb.collisionDmg}`, p2.sx, p2.sy - 22 * this.cam.zoom);
          ctx.fillStyle = "#fde047";
          ctx.fillText(`\u{1F4A5} -${kb.collisionDmg}`, p2.sx, p2.sy - 22 * this.cam.zoom);
        } else if (kb.outcome === "fall-drop") {
          ctx.font = `800 ${Math.round(11 * this.cam.zoom)}px sans-serif`;
          ctx.textAlign = "center";
          ctx.strokeStyle = "#18141c";
          ctx.lineWidth = 3;
          ctx.strokeText(`\u2193 -${kb.fallDmg}`, p2.sx, p2.sy - 22 * this.cam.zoom);
          ctx.fillStyle = "#fdba74";
          ctx.fillText(`\u2193 -${kb.fallDmg}`, p2.sx, p2.sy - 22 * this.cam.zoom);
        }
        ctx.restore();
      }
      const targetRef = pv.affectedTiles[0];
      const targetUnit = targetRef ? getUnitAt(engine.state, targetRef.x, targetRef.y, targetRef.layerId) : null;
      if (targetUnit && targetUnit.team !== act.team && (pv.facingTag !== "frontal" || pv.elevModPct > 0 || pv.lightBonus)) {
        const tp = this.projectRef(engine, { x: targetUnit.x, y: targetUnit.y, layerId: targetUnit.layerId });
        const parts = [];
        if (pv.facingTag === "backstab") parts.push("COSTAS +30%");
        else if (pv.facingTag === "flank") parts.push("FLANCO +15%");
        if (pv.elevModPct > 0) parts.push(`ALTURA +${pv.elevModPct}%`);
        if (pv.lightBonus) parts.push("VANTAGEM");
        ctx.save();
        ctx.font = `700 ${Math.round(10.5 * this.cam.zoom)}px Inter, sans-serif`;
        ctx.textAlign = "center";
        const label = parts.join(" \u2022 ");
        const lw = ctx.measureText(label).width + 14;
        ctx.fillStyle = "rgba(20, 26, 40, 0.9)";
        ctx.strokeStyle = "rgba(245, 208, 108, 0.85)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(tp.sx - lw / 2, tp.sy - tp.tw * 1.18, lw, 18, 6);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#fef08a";
        ctx.fillText(label, tp.sx, tp.sy - tp.tw * 1.18 + 12.5);
        ctx.restore();
      }
      void kbVec;
    }
    render(engine, input, dt, time) {
      if (this.hitstopT > 0) {
        this.hitstopT -= dt;
        dt = dt * 0.15;
      }
      const ctx = this.ctx;
      const pal = THEME_PALETTES[engine.state.stage.theme] ?? THEME_PALETTES.morning;
      const paintedCfg = engine.state.stage.paintedBackdrop;
      ctx.clearRect(0, 0, this.width, this.height);
      const skyUrl = engine.state.stage.skyBackgroundUrl;
      const skyImg = skyUrl && this.bank.stageBgs[skyUrl] || this.bank.bg;
      if (skyImg && skyImg.complete && skyImg.naturalWidth > 0) {
        const iw = skyImg.naturalWidth;
        const ih = skyImg.naturalHeight;
        const scale = Math.max(this.width / iw, this.height / ih) * 1.08;
        const dw = iw * scale;
        const dh = ih * scale;
        const px = (this.width - dw) / 2 + this.cam.panX * 0.08;
        const py = (this.height - dh) / 2 + this.cam.panY * 0.06;
        ctx.drawImage(skyImg, px, py, dw, dh);
      }
      if (paintedCfg) {
        const stageImg = paintedCfg.imageUrl ? this.bank.stageBgs[paintedCfg.imageUrl] : null;
        const rect = getPaintedRect(paintedCfg, this.cam, this.width, this.height);
        if (stageImg && stageImg.complete && stageImg.naturalWidth > 0) {
          ctx.save();
          ctx.globalAlpha = paintedCfg.floorOpacity ?? 1;
          ctx.drawImage(stageImg, rect.x, rect.y, rect.w, rect.h);
          ctx.restore();
        }
        if (paintedCfg.waterfallSpot) {
          const wx = rect.x + paintedCfg.waterfallSpot.u * rect.w;
          const wy = rect.y + paintedCfg.waterfallSpot.v * rect.h;
          const ww = paintedCfg.waterfallSpot.widthU * rect.w;
          for (let i = 0; i < 4; i++) {
            const drift = Math.sin(time * 1.9 + i * 1.7) * 6;
            const r = ww * (0.45 + i % 2 * 0.25);
            const my = wy + (time * 18 + i * 12) % 34;
            const mg = ctx.createRadialGradient(wx + (i - 1.5) * ww * 0.22 + drift, my, 2, wx + (i - 1.5) * ww * 0.22 + drift, my, r);
            mg.addColorStop(0, "rgba(240, 252, 255, 0.28)");
            mg.addColorStop(1, "rgba(240, 252, 255, 0)");
            ctx.fillStyle = mg;
            ctx.beginPath();
            ctx.arc(wx + (i - 1.5) * ww * 0.22 + drift, my, r, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      } else {
        ctx.fillStyle = pal.skyOverlay;
        ctx.fillRect(0, 0, this.width, this.height);
        for (const c of this.clouds) {
          c.x += c.speed * dt;
          if (c.x - c.w > this.width) c.x = -c.w;
          const cx = c.x + c.w * 0.5;
          const cy = c.y + c.h * 0.5;
          const rx = c.w * 0.5;
          const cg = ctx.createRadialGradient(cx, cy, rx * 0.08, cx, cy, rx);
          cg.addColorStop(0, pal.mistTint.replace(/[\d.]+\)$/, `${c.a * 0.55})`));
          cg.addColorStop(0.55, pal.mistTint.replace(/[\d.]+\)$/, `${c.a * 0.2})`));
          cg.addColorStop(1, "rgba(244, 242, 236, 0)");
          ctx.save();
          ctx.translate(cx, cy);
          ctx.scale(1, 0.34);
          ctx.fillStyle = cg;
          ctx.beginPath();
          ctx.arc(0, 0, rx, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }
      ctx.save();
      if (this.shakeT > 0) {
        this.shakeT -= dt;
        ctx.translate(
          (Math.random() - 0.5) * this.shakeMag * 2,
          (Math.random() - 0.5) * this.shakeMag * 2
        );
      }
      if (!paintedCfg) {
        this.drawIslandUnderbelly(engine, pal);
      }
      const act = engine.getActive();
      const moveSet = /* @__PURE__ */ new Set();
      const atkSet = /* @__PURE__ */ new Set();
      const activeSkill = input.selectedSkillId ? engine.getActiveSkill(input.selectedSkillId) : null;
      if (input.started && !engine.state.ended && act && act.team === "hero" && !input.busy && !input.autoMode) {
        if (input.mode === "move" && act.pm > 0) {
          engine.getReachableForActive().forEach((t) => moveSet.add(tileKey(t.x, t.y, t.layerId)));
        } else if (input.mode === "skill" && activeSkill) {
          engine.getSkillTilesForActive(activeSkill.id).forEach((t) => atkSet.add(tileKey(t.x, t.y, t.layerId)));
        }
      }
      const size = engine.state.gridSize;
      const pulse = Math.sin(time * 4.2);
      if (paintedCfg) {
        const allTiles = getAllStageTiles(engine.state.stage, engine.state.elevMap);
        const buckets = /* @__PURE__ */ new Map();
        for (const t of allTiles) {
          const s = t.x + t.y;
          let slice = buckets.get(s);
          if (!slice) {
            slice = [];
            buckets.set(s, slice);
          }
          slice.push(t);
        }
        for (let sum = 0; sum <= (size - 1) * 2; sum++) {
          const slice = buckets.get(sum);
          if (slice) {
            slice.sort((a, b) => a.score - b.score);
            for (const tile of slice) {
              const { x: wx, y: wy, elev, offsetZ } = tile;
              const lid = tile.layerId || void 0;
              const tk = tileKey(wx, wy, lid);
              if (moveSet.has(tk)) {
                this.drawPaintedTileQuad(
                  engine,
                  wx,
                  wy,
                  elev,
                  "rgba(56, 152, 248, 0.34)",
                  "rgba(186, 230, 253, 0.96)",
                  2.2 * this.cam.zoom,
                  0.88 + pulse * 0.025,
                  false,
                  offsetZ
                );
              }
              if (atkSet.has(tk) && activeSkill) {
                const isHeal = activeSkill.kind === "heal" || activeSkill.kind === "buff";
                const isLeap = activeSkill.kind === "leap";
                this.drawPaintedTileQuad(
                  engine,
                  wx,
                  wy,
                  elev,
                  isHeal ? "rgba(74, 222, 128, 0.32)" : isLeap ? "rgba(56, 189, 248, 0.32)" : "rgba(220, 74, 68, 0.36)",
                  isHeal ? "rgba(187, 247, 208, 0.96)" : isLeap ? "rgba(186, 230, 253, 0.96)" : "rgba(254, 202, 202, 0.96)",
                  2.2 * this.cam.zoom,
                  0.88 + pulse * 0.025,
                  false,
                  offsetZ
                );
              }
              if (input.hoverTile && input.hoverTile.x === wx && input.hoverTile.y === wy && (!input.hoverTile.layerId || input.hoverTile.layerId === lid)) {
                this.drawPaintedTileQuad(
                  engine,
                  wx,
                  wy,
                  elev,
                  "rgba(255, 252, 224, 0.36)",
                  "#ffffff",
                  2.4 * this.cam.zoom,
                  0.92,
                  false,
                  offsetZ
                );
              }
            }
            for (const tile of slice) {
              const lid = tile.layerId || void 0;
              const prop = getProp(engine.state, tile.x, tile.y, lid);
              if (prop) this.drawProp(engine, tile.x, tile.y, tile.elev, prop, time, tile.offsetZ);
            }
          }
          const sliceUnits = [];
          for (const u of engine.state.units) {
            if (!u.alive && !u.falling) continue;
            const v = this.ensureVisual(engine, u);
            if (v.fallT > 0) {
              if (sum === (size - 1) * 2) sliceUnits.push({ u, sy: Infinity });
              continue;
            }
            if (Math.round(v.x) + Math.round(v.y) === sum) {
              const p = this.project(engine, v.x, v.y, v.z, v.offZ);
              sliceUnits.push({ u, sy: p.sy });
            }
          }
          sliceUnits.sort((a, b) => a.sy - b.sy);
          for (const entry of sliceUnits) {
            this.drawUnit(engine, entry.u, time, dt);
          }
        }
      } else {
        for (let sum = 0; sum <= (size - 1) * 2; sum++) {
          for (let rx = 0; rx < size; rx++) {
            const ry = sum - rx;
            if (ry < 0 || ry >= size) continue;
            let wx = rx;
            let wy = ry;
            const m = size - 1;
            switch (this.cam.rotation) {
              case 0:
                wx = rx;
                wy = ry;
                break;
              case 1:
                wx = ry;
                wy = m - rx;
                break;
              case 2:
                wx = m - rx;
                wy = m - ry;
                break;
              case 3:
                wx = m - ry;
                wy = rx;
                break;
            }
            const elev = engine.getElev(wx, wy);
            if (elev < 0) continue;
            const k = `${wx},${wy}`;
            this.drawBlock(engine, wx, wy, elev, time, pal);
            const p = this.project(engine, wx, wy, elev);
            if (moveSet.has(k)) {
              this.drawTileHighlight(p.sx, p.sy, p.tw, p.th, "rgba(56, 152, 248, 0.34)", "rgba(186, 230, 253, 0.96)", pulse);
            }
            if (atkSet.has(k) && activeSkill) {
              const isHeal = activeSkill.kind === "heal" || activeSkill.kind === "buff";
              const isLeap = activeSkill.kind === "leap";
              this.drawTileHighlight(
                p.sx,
                p.sy,
                p.tw,
                p.th,
                isHeal ? "rgba(74, 222, 128, 0.30)" : isLeap ? "rgba(56, 189, 248, 0.30)" : "rgba(220, 74, 68, 0.32)",
                isHeal ? "rgba(187, 247, 208, 0.92)" : isLeap ? "rgba(186, 230, 253, 0.92)" : "rgba(254, 202, 202, 0.94)",
                pulse
              );
            }
            if (input.hoverTile && input.hoverTile.x === wx && input.hoverTile.y === wy) {
              this.drawTileHighlight(p.sx, p.sy, p.tw, p.th, "rgba(255, 250, 214, 0.38)", "#ffffff", 0.4);
            }
            const prop = getProp(engine.state, wx, wy);
            if (prop) this.drawProp(engine, wx, wy, elev, prop, time);
          }
          for (const u of engine.state.units) {
            if (!u.alive && !u.falling) continue;
            const v = this.ensureVisual(engine, u);
            if (v.fallT > 0) {
              if (sum === (size - 1) * 2) this.drawUnit(engine, u, time, dt);
              continue;
            }
            const r = rotateGrid(Math.round(v.x), Math.round(v.y), size, this.cam.rotation);
            if (r.x + r.y === sum) this.drawUnit(engine, u, time, dt);
          }
        }
      }
      if (input.started && !engine.state.ended && act && act.team === "hero" && !input.busy && !input.autoMode && input.mode === "skill" && activeSkill && input.hoverTile) {
        const pv = engine.preview(activeSkill.id, input.hoverTile);
        if (pv) this.drawKnockbackAndPreview(engine, act, activeSkill, pv, time);
      }
      if (input.started && input.hoverTile && engine.getElev(input.hoverTile.x, input.hoverTile.y, input.hoverTile.layerId) >= 0 && !input.busy) {
        const p = this.projectRef(engine, input.hoverTile);
        const cy = p.sy - 12 * this.cam.zoom + Math.sin(time * 6) * 2.5;
        ctx.fillStyle = "#fffdf2";
        ctx.strokeStyle = "#3b2e26";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(p.sx, cy);
        ctx.lineTo(p.sx - 6 * this.cam.zoom, cy - 7.5 * this.cam.zoom);
        ctx.lineTo(p.sx + 6 * this.cam.zoom, cy - 7.5 * this.cam.zoom);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      for (let i = this.projectiles.length - 1; i >= 0; i--) {
        const pr = this.projectiles[i];
        pr.life -= dt;
        if (pr.life <= 0) {
          this.projectiles.splice(i, 1);
          continue;
        }
        const t = 1 - pr.life / pr.max;
        const x = pr.x1 + (pr.x2 - pr.x1) * t;
        const y = pr.y1 + (pr.y2 - pr.y1) * t - Math.sin(t * Math.PI) * pr.arc;
        ctx.save();
        ctx.strokeStyle = pr.color;
        ctx.lineWidth = 3 * this.cam.zoom;
        ctx.beginPath();
        ctx.moveTo(x - (pr.x2 - pr.x1) * 0.08, y - (pr.y2 - pr.y1) * 0.08);
        ctx.lineTo(x, y);
        ctx.stroke();
        ctx.restore();
      }
      for (let i = this.slashes.length - 1; i >= 0; i--) {
        const s = this.slashes[i];
        s.life -= dt;
        if (s.life <= 0) {
          this.slashes.splice(i, 1);
          continue;
        }
        const a = s.life / s.max;
        ctx.save();
        ctx.globalAlpha = a;
        if (s.kind === "slash") {
          ctx.strokeStyle = s.color;
          ctx.lineWidth = 6 * a * this.cam.zoom;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, -Math.PI * 0.85, Math.PI * 0.25);
          ctx.stroke();
        } else if (s.kind === "beam") {
          const bw = 26 * a * this.cam.zoom;
          const g = ctx.createLinearGradient(s.x - bw, s.y - 240, s.x + bw, s.y + 35);
          g.addColorStop(0, "rgba(255,255,240,0)");
          g.addColorStop(0.5, s.color);
          g.addColorStop(1, "rgba(255,255,240,0)");
          ctx.fillStyle = g;
          ctx.fillRect(s.x - bw / 2, s.y - 260, bw, 290);
        } else {
          ctx.strokeStyle = s.color;
          ctx.lineWidth = 4 * a;
          ctx.beginPath();
          ctx.ellipse(s.x, s.y, s.r * (1.2 - a * 0.7), s.r * 0.55 * (1.2 - a * 0.7), 0, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();
      }
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const pt = this.particles[i];
        pt.life -= dt;
        if (pt.life <= 0) {
          this.particles.splice(i, 1);
          continue;
        }
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.vy += pt.gravity * dt;
        pt.rot += pt.vrot * dt;
        ctx.save();
        ctx.globalAlpha = Math.min(1, pt.life / pt.max * 1.4);
        if (pt.kind === "feather") {
          ctx.translate(pt.x, pt.y);
          ctx.rotate(pt.rot);
          ctx.fillStyle = pt.color;
          ctx.strokeStyle = "#3b2e2e";
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.ellipse(0, 0, pt.size, pt.size * 0.34, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        } else if (pt.kind === "smoke") {
          ctx.fillStyle = pt.color;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.size * (1.4 - pt.life / pt.max), 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = pt.color;
          ctx.fillRect(pt.x - pt.size / 2, pt.y - pt.size / 2, pt.size, pt.size);
        }
        ctx.restore();
      }
      for (let i = this.floats.length - 1; i >= 0; i--) {
        const f = this.floats[i];
        f.life -= dt;
        f.y -= 32 * dt;
        if (f.life <= 0) {
          this.floats.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = Math.min(1, f.life / f.max * 1.7);
        ctx.font = `800 ${f.size}px Inter, system-ui, sans-serif`;
        ctx.textAlign = "center";
        ctx.lineWidth = 4.2;
        ctx.strokeStyle = "#141724";
        ctx.strokeText(f.text, f.x, f.y);
        ctx.fillStyle = f.color;
        ctx.fillText(f.text, f.x, f.y);
        if (f.sub) {
          ctx.font = "700 10.5px Inter, system-ui, sans-serif";
          ctx.lineWidth = 3;
          ctx.strokeText(f.sub, f.x, f.y - f.size + 2);
          ctx.fillStyle = "#fef08a";
          ctx.fillText(f.sub, f.x, f.y - f.size + 2);
        }
        ctx.restore();
      }
      ctx.restore();
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      const rays = ctx.createLinearGradient(0, 0, this.width * 0.65, this.height * 0.65);
      rays.addColorStop(0, pal.rayStart);
      rays.addColorStop(0.45, pal.rayMid);
      rays.addColorStop(1, "rgba(255, 232, 168, 0)");
      ctx.fillStyle = rays;
      ctx.fillRect(0, 0, this.width, this.height);
      ctx.restore();
      for (const d of this.dust) {
        d.x += (d.vx + (d.isFeather ? Math.sin(time * 1.8 + d.phase) * 10 : 0)) * dt;
        d.y += d.vy * dt;
        if (d.x > this.width + 20) d.x = -20;
        if (d.y > this.height + 20) d.y = -20;
        if (d.y < -20) d.y = this.height + 20;
        ctx.save();
        ctx.globalAlpha = d.a;
        if (d.isFeather) {
          ctx.translate(d.x, d.y);
          ctx.rotate(Math.sin(time * 1.6 + d.phase) * 0.7 + 0.35);
          ctx.fillStyle = "#f8f2e4";
          ctx.beginPath();
          ctx.ellipse(0, 0, d.r * 1.4, d.r * 0.45, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = pal.dustColor;
          ctx.beginPath();
          ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
      const vig = ctx.createRadialGradient(
        this.width / 2,
        this.height / 2,
        this.width * 0.32,
        this.width / 2,
        this.height / 2,
        this.width * 0.76
      );
      vig.addColorStop(0, "rgba(0,0,0,0)");
      vig.addColorStop(1, pal.vigColor);
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, this.width, this.height);
    }
  };

  // src/ui/hud.ts
  var AI_ROLE_META = [
    { id: "aggressive", icon: "\u2694", label: "Agressivo \u2014 foco total em dano e finaliza\xE7\xF5es" },
    { id: "tactical", icon: "\u{1F3AF}", label: "T\xE1tico \u2014 busca altitude, flanqueamento e abismo" },
    { id: "guardian", icon: "\u{1F6E1}", label: "Guardi\xE3o \u2014 protege aliados e usa escudos" },
    { id: "support", icon: "\u271A", label: "Suporte \u2014 prioriza cura, buffs e dist\xE2ncia segura" }
  ];
  var HERO_META = {
    h1: { name: "Cavaleiro Sagrado", role: "Guardi\xE3o \u2022 Luz", sprite: "knight" },
    h2: { name: "Arqueiro Real", role: "Atirador \u2022 Vento", sprite: "archer" },
    h3: { name: "Sacerdotisa", role: "Celeste \u2022 Luz", sprite: "priestess" }
  };
  var TERRAIN_LABEL = {
    stone: "Calc\xE1rio",
    grass: "Grama Dourada",
    sand: "Lajota Antiga",
    water: "Riacho (2 PM)",
    bridge: "Ponte (1 PM)",
    abyss: "Abismo"
  };
  function el(id) {
    return document.getElementById(id);
  }
  var GameHUD = class {
    constructor(callbacks) {
      __publicField(this, "toastTimer", null);
      __publicField(this, "resetArmed", false);
      __publicField(this, "cb");
      this.cb = callbacks;
      el("startBtn").onclick = () => this.cb.onStartBattle();
      el("openTreeTitleBtn").onclick = () => this.cb.onOpenSkillTree();
      el("openTreeEndBtn").onclick = () => this.cb.onOpenSkillTree();
      el("closeTreeBtn").onclick = () => this.cb.onCloseSkillTree();
      el("resetSaveBtn").onclick = () => {
        if (!this.resetArmed) {
          this.resetArmed = true;
          el("resetSaveBtn").textContent = "Confirmar Reset?";
          window.setTimeout(() => {
            this.resetArmed = false;
            el("resetSaveBtn").textContent = "Resetar Save";
          }, 3200);
          return;
        }
        this.resetArmed = false;
        el("resetSaveBtn").textContent = "Resetar Save";
        this.cb.onResetSave();
      };
      el("restartBtn").onclick = () => this.cb.onResetStage();
      el("nextStageBtn").onclick = () => this.cb.onNextStage();
      el("menuResetBtn").onclick = () => this.cb.onResetStage();
      el("autoBtn").onclick = () => this.cb.onToggleAuto();
      el("autoRolesBtn").onclick = () => this.cb.onToggleRolePanel();
      el("autoRoleCloseBtn").onclick = () => this.cb.onToggleRolePanel();
      el("muteBtn").onclick = () => this.cb.onToggleMute();
      el("rotLeftBtn").onclick = () => this.cb.onRotate(-1);
      el("rotRightBtn").onclick = () => this.cb.onRotate(1);
      el("actionBtn").onclick = () => this.cb.onToggleSkills();
      el("returnBtn").onclick = () => this.cb.onReturnOrPass();
      const adminBtn = el("adminMenuBtn");
      const adminDrop = el("adminDropdown");
      const importInput = el("importStageInput");
      const closeAdmin = () => {
        adminDrop.classList.add("hidden");
        adminBtn.classList.remove("open");
        adminBtn.setAttribute("aria-expanded", "false");
      };
      adminBtn.onclick = (e) => {
        e.stopPropagation();
        const willOpen = adminDrop.classList.contains("hidden");
        adminDrop.classList.toggle("hidden", !willOpen);
        adminBtn.classList.toggle("open", willOpen);
        adminBtn.setAttribute("aria-expanded", String(willOpen));
      };
      el("importStageBtn").onclick = () => {
        closeAdmin();
        importInput.value = "";
        importInput.click();
      };
      importInput.onchange = () => {
        const file = importInput.files?.[0];
        if (file) this.cb.onImportStageJson(file);
      };
      el("clearCustomBtn").onclick = () => {
        closeAdmin();
        this.cb.onClearCustomStages();
      };
      document.addEventListener("click", (e) => {
        if (!adminDrop.classList.contains("hidden")) {
          const target = e.target;
          if (!adminDrop.contains(target) && !adminBtn.contains(target)) closeAdmin();
        }
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !adminDrop.classList.contains("hidden")) closeAdmin();
      });
    }
    renderStageChips(names, completedIds, stageIds, activeIdx, customFlags) {
      const box = el("stageChips");
      box.innerHTML = "";
      names.forEach((n, i) => {
        const b = document.createElement("button");
        const done = completedIds.includes(stageIds[i]);
        const isCustom = Boolean(customFlags?.[i]);
        b.className = `stage-chip ${i === activeIdx ? "active" : ""} ${done ? "done" : ""} ${isCustom ? "custom" : ""}`;
        const prefix = done ? "\u2713 " : isCustom ? "\u2605 " : "";
        b.textContent = isCustom ? `${prefix}${n}` : `${prefix}${i + 1}. ${n}`;
        b.onclick = () => this.cb.onSelectStage(i);
        box.appendChild(b);
      });
    }
    updateTitlePointsBadge(engine) {
      const totalPts = Object.values(engine.save.heroes).reduce((acc, h) => acc + h.skillPoints, 0);
      const badge = el("titlePtsBadge");
      if (totalPts > 0) {
        badge.textContent = `${totalPts} pts`;
        badge.classList.remove("hidden");
      } else {
        badge.classList.add("hidden");
      }
      const endBadge = el("endPtsBadge");
      if (totalPts > 0) {
        endBadge.textContent = `${totalPts} pts`;
        endBadge.classList.remove("hidden");
      } else {
        endBadge.classList.add("hidden");
      }
    }
    showBattleHUD(visible) {
      el("titleOverlay").classList.toggle("hidden", visible);
      el("topLeftHud").classList.toggle("hidden", !visible);
      el("turnRibbon").classList.toggle("hidden", !visible);
      el("bottomLeftHud").classList.toggle("hidden", !visible);
      el("bottomRightHud").classList.toggle("hidden", !visible);
      if (!visible) {
        el("skillMenu").classList.add("hidden");
        el("targetHud").classList.add("hidden");
        el("autoRolePanel").classList.add("hidden");
      }
    }
    renderAutoRolePanel(engine, ui) {
      const panel = el("autoRolePanel");
      if (!ui.started || !ui.showRolePanel) {
        panel.classList.add("hidden");
        return;
      }
      panel.classList.remove("hidden");
      const box = el("autoRoleRows");
      box.innerHTML = "";
      for (const hid of ["h1", "h2", "h3"]) {
        const meta = HERO_META[hid];
        const curRole = engine.save.heroes[hid]?.aiRole ?? DEFAULT_HERO_AI_ROLES[hid] ?? "tactical";
        const row = document.createElement("div");
        row.className = "ar-row";
        const shortName = meta.name.split(" ")[0];
        row.innerHTML = `
        <div class="ar-hero">
          <img src="${PORTRAIT_URLS[meta.sprite]}" alt="${meta.name}" />
          <span>${shortName}</span>
        </div>
        <div class="ar-roles"></div>
      `;
        const rolesBox = row.querySelector(".ar-roles");
        for (const r of AI_ROLE_META) {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = `ar-chip ${curRole === r.id ? "active" : ""}`;
          btn.textContent = r.icon;
          btn.title = r.label;
          btn.onclick = () => this.cb.onSetHeroAIRole(hid, r.id);
          rolesBox.appendChild(btn);
        }
        box.appendChild(row);
      }
    }
    hideEndModal() {
      el("endModal").classList.add("hidden");
    }
    showEndModal(engine, stageIdx, totalStages, isCustom = false) {
      const win = engine.state.winner === "hero";
      el("endIcon").textContent = win ? "\u{1F3C6}" : "\u{1F480}";
      el("endTitle").textContent = win ? "Vit\xF3ria em Juno!" : "Derrota no Penhasco";
      el("endSubtitle").textContent = win ? isCustom ? `Fase customizada "${engine.state.stage.name}" conclu\xEDda!` : stageIdx + 1 < totalStages ? `Fase ${stageIdx + 1} conclu\xEDda! Distribua pontos antes do pr\xF3ximo plat\xF4.` : "Voc\xEA conquistou os c\xE9us de Juno e derrotou a Matriarca!" : "Use altitude, pontes, barris explosivos e o abismo a seu favor.";
      el("statTurns").textContent = String(engine.state.turnNumber);
      el("statFalls").textContent = String(engine.state.fallKills);
      el("statColl").textContent = String(engine.state.collisionDamageTotal);
      el("statBarrels").textContent = String(engine.state.barrelExplosions);
      const xpBox = el("xpSummaryList");
      xpBox.innerHTML = "";
      for (const s of engine.getBattleXpSummaries()) {
        const row = document.createElement("div");
        row.className = "xp-row";
        row.innerHTML = `
        <img src="${PORTRAIT_URLS[s.sprite]}" alt="${s.name}" />
        <div class="xp-row-meta">
          <div class="xp-row-name">${s.name} <span>Nvl ${s.newLevel}</span></div>
          <div class="xp-row-gain">+${s.xpGained} XP ${s.levelsGained > 0 ? `<strong class="lvl-pill">\u2191 +${s.levelsGained} pt</strong>` : ""}</div>
        </div>
      `;
        xpBox.appendChild(row);
      }
      this.updateTitlePointsBadge(engine);
      const nextBtn = el("nextStageBtn");
      nextBtn.classList.toggle("hidden", !(win && !isCustom && stageIdx + 1 < totalStages));
      el("endModal").classList.remove("hidden");
    }
    renderSkillTree(engine, ui) {
      const modal = el("skillTreeModal");
      if (!ui.treeOpen) {
        modal.classList.add("hidden");
        return;
      }
      modal.classList.remove("hidden");
      const tabs = el("treeHeroTabs");
      tabs.innerHTML = "";
      for (const hid2 of ["h1", "h2", "h3"]) {
        const meta2 = HERO_META[hid2];
        const prog2 = engine.save.heroes[hid2];
        const tab = document.createElement("button");
        tab.className = `tree-tab ${ui.selectedTreeHero === hid2 ? "active" : ""}`;
        tab.innerHTML = `
        <img src="${PORTRAIT_URLS[meta2.sprite]}" alt="${meta2.name}" />
        <div class="tree-tab-info">
          <span class="tree-tab-name">${meta2.name}</span>
          <span class="tree-tab-sub">Nvl ${prog2.level}${prog2.skillPoints > 0 ? ` \u2022 <b>${prog2.skillPoints} pt</b>` : ""}</span>
        </div>
      `;
        tab.onclick = () => this.cb.onSelectTreeHero(hid2);
        tabs.appendChild(tab);
      }
      const hid = ui.selectedTreeHero;
      const meta = HERO_META[hid];
      const prog = engine.save.heroes[hid];
      const needXp = xpForNextLevel(prog.level);
      el("treeHeroPortrait").src = PORTRAIT_URLS[meta.sprite];
      el("treeHeroName").textContent = meta.name;
      el("treeHeroRole").textContent = `${meta.role} \u2022 N\xEDvel ${prog.level}`;
      el("treeHeroXpText").textContent = `${prog.xp}/${needXp} XP`;
      el("treeHeroXpBar").style.width = `${Math.min(100, prog.xp / needXp * 100)}%`;
      el("treePointsCount").textContent = String(prog.skillPoints);
      const grid = el("treeSkillsGrid");
      grid.innerHTML = "";
      for (const sid of HERO_SKILL_TREES[hid]) {
        const def = engine.getSkillDef(sid);
        if (!def) continue;
        const lvl = prog.skills[sid] ?? 0;
        const maxed = lvl >= MAX_SKILL_LEVEL;
        const canUp = prog.skillPoints > 0 && !maxed;
        let pips = "";
        for (let i = 0; i < MAX_SKILL_LEVEL; i++) {
          pips += `<span class="sk-pip ${i < lvl ? "on" : ""}"></span>`;
        }
        const curTxt = lvl > 0 ? def.levels[lvl - 1].summary : "Bloqueada \u2014 invista 1 ponto para desbloquear";
        const nextTxt = !maxed ? `${lvl === 2 ? "\u2605 Lv 3" : `Lv ${lvl + 1}`}: ${def.levels[lvl].summary}` : "N\xEDvel M\xE1ximo!";
        const card = document.createElement("div");
        card.className = `tree-skill-card ${lvl > 0 ? "unlocked" : "locked"} ${def.isPassive ? "passive" : ""}`;
        card.innerHTML = `
        <div class="tsc-top">
          <div class="tsc-icon">${def.icon}</div>
          <div class="tsc-title-wrap">
            <div class="tsc-name">${def.name}</div>
            <div class="tsc-kind-row">
              <span class="tsc-tag ${def.isPassive ? "pas" : "act"}">${def.isPassive ? "Passiva" : "Ativa"}</span>
              <span class="sk-pips">${pips}</span>
              <span class="tsc-lvl-txt">Lv ${lvl}/3</span>
            </div>
          </div>
        </div>
        <div class="tsc-desc">${def.desc}</div>
        <div class="tsc-cur">${curTxt}</div>
        <div class="tsc-next ${maxed ? "max" : ""}">${nextTxt}</div>
        <button class="tsc-up-btn" ${canUp ? "" : "disabled"}>${maxed ? "MAX" : "+ Evoluir"}</button>
      `;
        const btn = card.querySelector(".tsc-up-btn");
        btn.onclick = () => this.cb.onUpgradeSkill(hid, sid);
        grid.appendChild(card);
      }
      this.updateTitlePointsBadge(engine);
    }
    toast(msg, ms = 2100) {
      const box = el("combatToast");
      box.textContent = msg;
      box.classList.remove("hidden");
      if (this.toastTimer !== null) window.clearTimeout(this.toastTimer);
      this.toastTimer = window.setTimeout(() => box.classList.add("hidden"), ms);
    }
    update(engine, ui) {
      if (!ui.started) return;
      el("turnNum").textContent = `${String(engine.state.turnNumber).padStart(2, "0")}/${engine.state.stage.turnLimit}`;
      el("stageBadge").textContent = engine.state.stage.number === 99 ? `\u2605 ${engine.state.stage.name}` : `Fase ${ui.stageIndex + 1}`;
      el("autoLabel").textContent = ui.autoMode ? "Auto" : "Manual";
      el("autoBtn").classList.toggle("auto-on", ui.autoMode);
      this.renderAutoRolePanel(engine, ui);
      el("muteBtn").textContent = ui.muted ? "\u{1F507}" : "\u{1F50A}";
      const isPainted = Boolean(engine.state.stage.paintedBackdrop);
      el("rotLeftBtn").disabled = isPainted;
      el("rotRightBtn").disabled = isPainted;
      el("rotLeftBtn").style.opacity = isPainted ? "0.35" : "1";
      el("rotRightBtn").style.opacity = isPainted ? "0.35" : "1";
      this.updateTileInfo(engine, ui);
      const ribbon = el("turnRibbon");
      ribbon.innerHTML = "";
      engine.getTurnRibbon(6).forEach((u, i) => {
        const chip = document.createElement("div");
        chip.className = `ct-chip ${u.team} ${i === 0 ? "active" : ""}`;
        chip.title = `${u.name} (Vel ${u.spd})`;
        chip.innerHTML = `<img src="${PORTRAIT_URLS[u.sprite]}" alt="${u.name}" />`;
        ribbon.appendChild(chip);
      });
      const act = engine.getActive();
      if (!act) return;
      const portrait = el("cardPortrait");
      portrait.src = PORTRAIT_URLS[act.sprite];
      portrait.alt = act.name;
      el("cardEmblem").style.background = act.emblemBg;
      el("cardEmblemIcon").textContent = act.emblem;
      el("cardName").textContent = act.name;
      el("cardLvl").textContent = `Nvl ${act.lvl}`;
      el("cardHpText").textContent = `${act.hp}/${act.maxHp}`;
      el("cardShieldText").textContent = act.statuses.shield > 0 ? `+${act.statuses.shield}` : "";
      el("cardPmText").textContent = `PM ${act.pm} \u2022 Salto ${act.jump}`;
      el("cardHpBar").style.width = `${Math.max(0, act.hp / act.maxHp * 100)}%`;
      el("cardShieldBar").style.width = `${Math.min(100, act.statuses.shield / act.maxHp * 100)}%`;
      const xpWrap = el("cardXpTrack");
      if (act.team === "hero") {
        xpWrap.classList.remove("hidden");
        const need = xpForNextLevel(act.lvl);
        el("cardXpBar").style.width = `${Math.min(100, act.xp / need * 100)}%`;
      } else {
        xpWrap.classList.add("hidden");
      }
      const paBox = el("cardPaDiamonds");
      paBox.innerHTML = "";
      for (let i = 0; i < act.maxPa; i++) {
        const d = document.createElement("span");
        d.className = `pa-gem ${i < act.pa ? "on" : ""}`;
        paBox.appendChild(d);
      }
      const isHero = act.team === "hero" && !ui.busy && !ui.autoMode && !engine.state.ended;
      const canUndo = isHero && engine.canUndoMove() && ui.mode === "move" && !ui.showSkills;
      el("actionBtn").disabled = !isHero;
      el("actionBtn").classList.toggle("active", isHero && (ui.showSkills || ui.mode === "skill"));
      el("returnBtn").disabled = !isHero;
      if (ui.mode === "skill" || ui.showSkills) {
        el("returnLabel").textContent = "Voltar";
        el("returnIcon").textContent = "\u21A9";
      } else if (canUndo) {
        el("returnLabel").textContent = "Desfazer";
        el("returnIcon").textContent = "\u21B6";
      } else {
        el("returnLabel").textContent = "Passar";
        el("returnIcon").textContent = "\u23ED";
      }
      const menu = el("skillMenu");
      menu.innerHTML = "";
      if (isHero && ui.showSkills) {
        menu.classList.remove("hidden");
        act.skills.forEach((sid, idx) => {
          const sk = engine.getActiveSkill(sid);
          if (!sk) return;
          const btn = this.makeSkillButton(sk, act, ui.selectedSkillId === sid, idx + 1);
          menu.appendChild(btn);
        });
        if (act.skills.length === 0) {
          const empty = document.createElement("div");
          empty.className = "soc-glass";
          empty.style.cssText = "padding:8px 14px;border-radius:10px;font-size:12px;";
          empty.textContent = "Nenhuma habilidade ativa desbloqueada.";
          menu.appendChild(empty);
        }
      } else {
        menu.classList.add("hidden");
      }
      this.updateTargetHUD(engine, ui);
    }
    updateTileInfo(engine, ui) {
      const tileBadge = el("tileInfo");
      if (ui.hoverTile) {
        const { x, y, layerId } = ui.hoverTile;
        const elev = engine.getElev(x, y, layerId);
        if (elev >= 0) {
          const isBlocked = isTileBlocked(engine.state, x, y, layerId);
          const terr = TERRAIN_LABEL[engine.getTerrain(x, y, layerId)] ?? "Pedra";
          const prop = engine.getProp(x, y, layerId);
          const propTag = isBlocked ? " \u2022 Bloqueado" : prop === "barrel-explosive" ? " \u2022 Barril Explosivo" : prop === "shrine" ? " \u2022 Santu\xE1rio (+12 HP)" : prop === "crate" ? " \u2022 Caixa Destrut\xEDvel" : "";
          tileBadge.textContent = `${terr} \u2022 Elev ${elev}${propTag}`;
        } else {
          tileBadge.textContent = "Abismo (Ring-Out!)";
        }
      } else {
        tileBadge.textContent = "A: Skills \u2022 Z: Desfazer \u2022 Espa\xE7o: Passar";
      }
    }
    makeSkillButton(sk, act, selected, hotkey) {
      const b = document.createElement("button");
      b.className = `soc-skill-pill ${selected ? "active" : ""}`;
      b.disabled = act.pa < sk.pa;
      const badges = [];
      if (sk.kb) badges.push(`<span class="badge kb">\u21C4 KB${sk.kb}</span>`);
      if (sk.aoe === "cross") badges.push('<span class="badge aoe">AoE</span>');
      if (sk.element === "light") badges.push('<span class="badge light">Luz</span>');
      b.innerHTML = `
      <span class="sk-icon">${sk.icon}</span>
      <span class="sk-meta">
        <span class="sk-name">[${hotkey}] ${sk.name} <em class="sk-lvl-em">Lv${sk.level}</em></span>
        <span class="sk-sub">${sk.pa} PA \u2022 Alc ${sk.minRange}\u2013${sk.maxRange}</span>
      </span>
      <span class="sk-badges">${badges.join("")}</span>
    `;
      b.onclick = () => this.cb.onSelectSkill(sk.id);
      return b;
    }
    updateTargetHUD(engine, ui) {
      const box = el("targetHud");
      let target = null;
      if (ui.hoverTile) {
        const u = engine.getUnitAt(ui.hoverTile.x, ui.hoverTile.y, ui.hoverTile.layerId);
        if (u && u.team === "enemy") target = u;
      }
      if (!target) target = engine.getBoss();
      if (!target) {
        box.classList.add("hidden");
        return;
      }
      el("targetLvl").textContent = `Nvl ${target.lvl}`;
      el("targetName").textContent = target.name;
      el("targetHpText").textContent = `${target.hp}/${target.maxHp} HP`;
      el("targetHpBar").style.width = `${Math.max(0, target.hp / target.maxHp * 100)}%`;
      el("targetType").textContent = `${target.role} \u2022 Salto ${target.jump}`;
      el("targetPortrait").src = PORTRAIT_URLS[target.sprite];
      let prevText = "";
      const act = engine.getActive();
      if (act && act.team === "hero" && ui.mode === "skill" && ui.selectedSkillId && ui.hoverTile) {
        const pv = engine.preview(ui.selectedSkillId, ui.hoverTile);
        if (pv && pv.valid) {
          const ro = pv.knockbacks.find((k) => k.targetId === target.id && k.outcome === "ringout");
          const boom = pv.triggersBarrel;
          if (ro) prevText = "\u{1F480} QUEDA NO ABISMO!";
          else if (boom) prevText = `\u{1F525} EXPLOS\xC3O + ~${pv.dmg ?? 0}`;
          else if (pv.dmg) prevText = `Prev: -${pv.dmg}${pv.facingTag === "backstab" ? " \u2605" : ""}`;
        }
      }
      el("targetPreview").textContent = prevText;
      box.classList.remove("hidden");
    }
  };

  // src/main.ts
  async function bootstrap() {
    const canvas = document.getElementById("gameCanvas");
    const sfx = new SoundEngine();
    const projectLoad = await loadProjectStages();
    const builtInIds = new Set(STAGES.map((s) => s.id));
    const stageList = STAGES.map((s) => s);
    const projectIds = /* @__PURE__ */ new Set();
    for (const st of projectLoad.stages) {
      if (st.layers?.length) syncElevMapFromLayers(st);
      projectIds.add(st.id);
      const existingIdx = stageList.findIndex((s) => s.id === st.id);
      if (existingIdx >= 0) stageList[existingIdx] = st;
      else stageList.push(st);
    }
    for (const st of loadCustomStages()) {
      if (projectIds.has(st.id) || builtInIds.has(st.id)) continue;
      if (stageList.some((s) => s.id === st.id)) continue;
      if (st.layers?.length) syncElevMapFromLayers(st);
      stageList.push(st);
    }
    let stagesRef = stageList;
    let draftStageId = null;
    const params = new URLSearchParams(window.location.search);
    const wantDraft = params.get("stage") === "draft";
    if (wantDraft) {
      const draft = loadDraftStage();
      if (draft) {
        if (draft.layers?.length) syncElevMapFromLayers(draft);
        draftStageId = draft.id;
        stagesRef = [...stagesRef.filter((s) => s.id !== draft.id), draft];
      }
    }
    let stageIdx = wantDraft && draftStageId ? stagesRef.findIndex((s) => s.id === draftStageId) : 0;
    if (stageIdx < 0) stageIdx = 0;
    const save = loadSave();
    const engine = new TacticalEngine(stagesRef[stageIdx], SKILLS, save);
    const bank = await loadAssetBank();
    const renderer = new HD2DRenderer(canvas, bank);
    renderer.resetVisuals(engine);
    const ui = {
      started: false,
      busy: false,
      autoMode: false,
      showRolePanel: false,
      muted: false,
      mode: "move",
      showSkills: false,
      selectedSkillId: null,
      hoverTile: null,
      stageIndex: stageIdx,
      totalStages: stagesRef.length,
      treeOpen: false,
      selectedTreeHero: "h1"
    };
    let aiToken = 0;
    function isCustomIndex(idx) {
      const st = stagesRef[idx];
      return Boolean(st && (!builtInIds.has(st.id) || st.id === draftStageId));
    }
    async function preloadStageLayers(stage) {
      const tasks = [];
      if (stage.skyBackgroundUrl) {
        tasks.push(ensureStageImage(bank, stage.skyBackgroundUrl).catch(() => null));
      }
      if (stage.paintedBackdrop?.imageUrl) {
        tasks.push(ensureStageImage(bank, stage.paintedBackdrop.imageUrl).catch(() => null));
      }
      await Promise.all(tasks);
    }
    function playEventsAudio(events) {
      for (const ev of events) {
        switch (ev.type) {
          case "move":
            sfx.step();
            break;
          case "undo":
            sfx.undo();
            break;
          case "attack": {
            const sk = engine.getSkillDef(ev.skillId);
            if (sk?.id.includes("flecha") || sk?.id.includes("tiro") || sk?.id.includes("chuva")) sfx.arrow();
            else if (sk?.element === "light" && sk.kind === "damage") sfx.solar();
            else if (sk?.id.includes("impacto")) sfx.shieldSlam();
            else if (sk?.element === "wind" || sk?.element === "storm") sfx.wind();
            else if (sk?.kind === "damage" || sk?.kind === "dash") sfx.slash();
            break;
          }
          case "heal":
            sfx.heal();
            break;
          case "shield":
            sfx.shield();
            break;
          case "collision":
            sfx.collision();
            break;
          case "barrel-explode":
            sfx.explosion();
            break;
          case "ringout":
            sfx.fall();
            break;
          case "xp":
            if (ev.leveledUp) sfx.ultimate();
            break;
          case "end":
            ev.winner === "hero" ? sfx.victory() : sfx.defeat();
            break;
        }
      }
    }
    function applyEvents(events) {
      playEventsAudio(events);
      renderer.handleEvents(engine, events, (unitId) => {
        engine.completeFall(unitId);
        hud.update(engine, ui);
      });
      if (events.some((e) => e.type === "end")) {
        ui.busy = true;
        window.setTimeout(() => {
          hud.showEndModal(engine, stageIdx, stagesRef.length, isCustomIndex(stageIdx));
        }, 680);
      }
    }
    function refreshStageChips() {
      ui.totalStages = stagesRef.length;
      hud.renderStageChips(
        stagesRef.map((s) => s.id === draftStageId ? `Rascunho: ${s.name}` : s.name),
        engine.save.completedStages,
        stagesRef.map((s) => s.id),
        stageIdx,
        stagesRef.map((_, i) => isCustomIndex(i))
      );
      hud.updateTitlePointsBadge(engine);
    }
    function beginActiveTurn(fromStartEvents) {
      const events = fromStartEvents ?? [];
      if (events.length > 0) applyEvents(events);
      if (engine.state.ended) {
        hud.update(engine, ui);
        return;
      }
      ui.mode = "move";
      ui.selectedSkillId = null;
      ui.showSkills = false;
      const act = engine.getActive();
      if (!act) {
        ui.busy = false;
        return;
      }
      if (act.team === "enemy" || ui.autoMode) {
        ui.busy = true;
        hud.update(engine, ui);
        hud.toast(`Vez de ${act.name}...`, 1050);
        const token = ++aiToken;
        window.setTimeout(() => runAI(token), 520);
      } else {
        ui.busy = false;
        hud.update(engine, ui);
        sfx.turnChime();
        hud.toast(`${act.name} \u2014 ${act.pa} PA / ${act.pm} PM`);
      }
    }
    function runAI(token) {
      if (token !== aiToken || engine.state.ended || !ui.started) return;
      const act = engine.getActive();
      if (!act || !act.alive || act.falling) {
        beginActiveTurn(engine.endTurn());
        return;
      }
      const decision = engine.decideAI();
      if (decision.moveTo) {
        const mEvents = engine.moveActive(decision.moveTo);
        applyEvents(mEvents);
        hud.update(engine, ui);
      }
      const delay = decision.moveTo ? 520 : 180;
      window.setTimeout(() => {
        if (token !== aiToken || engine.state.ended) return;
        if (decision.skill && decision.targetCoord) {
          const sEvents = engine.castSkill(decision.skill.id, decision.targetCoord);
          applyEvents(sEvents);
          hud.update(engine, ui);
        }
        window.setTimeout(() => {
          if (token !== aiToken || engine.state.ended) return;
          const endEvents = engine.endTurn();
          beginActiveTurn(endEvents);
        }, 580);
      }, delay);
    }
    function startStage(idx, showHud = true) {
      aiToken++;
      sfx.unlock();
      stageIdx = Math.max(0, Math.min(stagesRef.length - 1, idx));
      const stage = stagesRef[stageIdx];
      ui.stageIndex = stageIdx;
      ui.totalStages = stagesRef.length;
      ui.busy = false;
      ui.autoMode = false;
      ui.mode = "move";
      ui.selectedSkillId = null;
      ui.showSkills = false;
      ui.hoverTile = null;
      ui.treeOpen = false;
      hud.renderSkillTree(engine, ui);
      hud.hideEndModal();
      const events = engine.loadStage(stage);
      renderer.resetVisuals(engine);
      refreshStageChips();
      void preloadStageLayers(stage);
      if (showHud) {
        ui.started = true;
        hud.showBattleHUD(true);
        beginActiveTurn(events);
      }
    }
    function toggleHeroSkills() {
      if (!ui.started || ui.busy || ui.autoMode || engine.state.ended) return;
      const act = engine.getActive();
      if (!act || act.team !== "hero") return;
      sfx.unlock();
      sfx.click();
      ui.showSkills = !ui.showSkills;
      if (!ui.showSkills && ui.mode === "skill") {
        ui.mode = "move";
        ui.selectedSkillId = null;
      }
      hud.update(engine, ui);
    }
    function selectSkill(skillId) {
      if (!ui.started || ui.busy || ui.autoMode || engine.state.ended) return;
      sfx.unlock();
      sfx.click();
      const sk = engine.getActiveSkill(skillId);
      if (!sk) return;
      if (sk.selfCastOnly && sk.kind === "buff") {
        const act = engine.getActive();
        if (act && act.pa >= sk.pa) {
          applyEvents(engine.castSkill(skillId, { x: act.x, y: act.y, layerId: act.layerId }));
          ui.mode = "move";
          ui.selectedSkillId = null;
          ui.showSkills = false;
          hud.update(engine, ui);
          return;
        }
      }
      ui.mode = "skill";
      ui.selectedSkillId = skillId;
      hud.toast(`${sk.name} Lv${sk.level}: ${sk.summary}`, 2400);
      hud.update(engine, ui);
    }
    const hud = new GameHUD({
      onSelectStage: (idx) => {
        sfx.unlock();
        sfx.click();
        startStage(idx, false);
      },
      onStartBattle: () => startStage(stageIdx, true),
      onResetStage: () => startStage(stageIdx, true),
      onNextStage: () => startStage(stageIdx + 1, true),
      onOpenSkillTree: () => {
        sfx.unlock();
        sfx.click();
        ui.treeOpen = true;
        hud.renderSkillTree(engine, ui);
      },
      onCloseSkillTree: () => {
        sfx.click();
        ui.treeOpen = false;
        hud.renderSkillTree(engine, ui);
        refreshStageChips();
      },
      onSelectTreeHero: (heroId) => {
        sfx.click();
        ui.selectedTreeHero = heroId;
        hud.renderSkillTree(engine, ui);
      },
      onUpgradeSkill: (heroId, skillId) => {
        sfx.unlock();
        if (engine.upgradeSkill(heroId, skillId)) {
          sfx.heal();
          hud.renderSkillTree(engine, ui);
          refreshStageChips();
        }
      },
      onResetSave: () => {
        sfx.unlock();
        sfx.undo();
        engine.replaceSave(resetSave());
        hud.renderSkillTree(engine, ui);
        refreshStageChips();
        hud.toast("Save resetado \u2014 2 pts livres por her\xF3i!");
      },
      onToggleAuto: () => {
        sfx.unlock();
        sfx.click();
        ui.autoMode = !ui.autoMode;
        if (ui.autoMode) ui.showRolePanel = true;
        const act = engine.getActive();
        if (ui.autoMode && act && act.team === "hero" && !ui.busy && !engine.state.ended) {
          ui.busy = true;
          const token = ++aiToken;
          runAI(token);
        }
        hud.update(engine, ui);
      },
      onToggleRolePanel: () => {
        sfx.unlock();
        sfx.click();
        ui.showRolePanel = !ui.showRolePanel;
        hud.renderAutoRolePanel(engine, ui);
      },
      onSetHeroAIRole: (heroId, role) => {
        sfx.unlock();
        sfx.click();
        engine.setAIRole(heroId, role);
        const labels = {
          aggressive: "Agressivo",
          tactical: "T\xE1tico",
          guardian: "Guardi\xE3o",
          support: "Suporte"
        };
        const heroNames = { h1: "Cavaleiro", h2: "Arqueiro", h3: "Sacerdotisa" };
        hud.toast(`${heroNames[heroId] ?? "Her\xF3i"}: modo ${labels[role] ?? role}`);
        hud.renderAutoRolePanel(engine, ui);
      },
      onToggleMute: () => {
        sfx.unlock();
        sfx.muted = !sfx.muted;
        ui.muted = sfx.muted;
        hud.update(engine, ui);
      },
      onRotate: (dir) => {
        sfx.unlock();
        if (engine.state.stage.paintedBackdrop) {
          hud.toast("\xC2ngulo fixo no cen\xE1rio ilustrado.", 1600);
          return;
        }
        sfx.rotate();
        renderer.cam.rotation = ((renderer.cam.rotation + dir) % 4 + 4) % 4;
      },
      onToggleSkills: toggleHeroSkills,
      onSelectSkill: selectSkill,
      onReturnOrPass: () => {
        if (!ui.started || ui.busy || ui.autoMode || engine.state.ended) return;
        const act = engine.getActive();
        if (!act || act.team !== "hero") return;
        sfx.unlock();
        sfx.click();
        if (ui.mode === "skill" || ui.showSkills) {
          ui.mode = "move";
          ui.selectedSkillId = null;
          ui.showSkills = false;
          hud.update(engine, ui);
        } else if (engine.canUndoMove()) {
          applyEvents(engine.undoMove());
          hud.toast("Movimento desfeito!");
          hud.update(engine, ui);
        } else {
          beginActiveTurn(engine.endTurn());
        }
      },
      onImportStageJson: (file) => {
        sfx.unlock();
        const reader = new FileReader();
        reader.onerror = () => hud.toast("Falha ao ler arquivo JSON.", 2800);
        reader.onload = () => {
          const res = parseStageJson(String(reader.result ?? ""));
          if (!res.stage) {
            hud.toast(`JSON inv\xE1lido: ${res.error ?? "verifique o arquivo."}`, 3400);
            return;
          }
          const st = res.stage;
          if (st.layers?.length) syncElevMapFromLayers(st);
          const report = validateStage(st);
          if (report.errors.length > 0) {
            hud.toast(`Fase com erro: ${report.errors[0]}`, 3800);
            return;
          }
          const saved = upsertCustomStage(st);
          stagesRef = [...stagesRef.filter((s) => s.id !== st.id), st];
          const newIdx = stagesRef.findIndex((s) => s.id === st.id);
          startStage(newIdx, false);
          hud.toast(
            saved.ok ? `Fase "${st.name}" importada e salva!` : `Fase "${st.name}" carregada (localStorage cheio).`,
            3e3
          );
        };
        reader.readAsText(file);
      },
      onClearCustomStages: () => {
        sfx.unlock();
        sfx.undo();
        clearCustomStages();
        clearDraftStage();
        draftStageId = null;
        stagesRef = [...STAGES];
        startStage(0, false);
        hud.toast("Fases customizadas e rascunho removidos.", 2400);
      }
    });
    if (wantDraft && draftStageId) {
      await preloadStageLayers(stagesRef[stageIdx]);
      startStage(stageIdx, true);
      hud.toast(`Testando rascunho: ${stagesRef[stageIdx].name}`, 2600);
    } else {
      refreshStageChips();
      hud.showBattleHUD(false);
      void preloadStageLayers(stagesRef[stageIdx]);
    }
    let dragging = false;
    let dragMoved = false;
    let lastX = 0;
    let lastY = 0;
    canvas.addEventListener("pointerdown", (e) => {
      sfx.unlock();
      dragging = true;
      dragMoved = false;
      lastX = e.clientX;
      lastY = e.clientY;
    });
    canvas.addEventListener("pointermove", (e) => {
      if (dragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        if (Math.hypot(dx, dy) > 4) dragMoved = true;
        if (dragMoved) {
          renderer.cam.panX = Math.max(-540, Math.min(540, renderer.cam.panX + dx));
          renderer.cam.panY = Math.max(-360, Math.min(360, renderer.cam.panY + dy));
        }
        lastX = e.clientX;
        lastY = e.clientY;
      }
      if (ui.started && !engine.state.ended) {
        ui.hoverTile = renderer.pickTile(engine, e.clientX, e.clientY);
        hud.updateTargetHUD(engine, ui);
        hud.updateTileInfo(engine, ui);
      }
    });
    canvas.addEventListener("pointerup", (e) => {
      const wasDrag = dragMoved;
      dragging = false;
      dragMoved = false;
      if (wasDrag || !ui.started || engine.state.ended || ui.busy || ui.autoMode || ui.treeOpen) return;
      const act = engine.getActive();
      if (!act || act.team !== "hero") return;
      const tile = renderer.pickTile(engine, e.clientX, e.clientY);
      if (!tile) return;
      if (ui.mode === "move" && tile.x === act.x && tile.y === act.y && (!tile.layerId || !act.layerId || tile.layerId === act.layerId)) {
        toggleHeroSkills();
        return;
      }
      if (ui.mode === "move") {
        const reach = engine.getReachableForActive();
        if (reach.some(
          (r) => r.x === tile.x && r.y === tile.y && (!tile.layerId || !r.layerId || r.layerId === tile.layerId)
        )) {
          applyEvents(engine.moveActive(tile));
          hud.update(engine, ui);
        }
      } else if (ui.mode === "skill" && ui.selectedSkillId) {
        const valid = engine.getSkillTilesForActive(ui.selectedSkillId);
        if (valid.some(
          (t) => t.x === tile.x && t.y === tile.y && (!tile.layerId || !t.layerId || t.layerId === tile.layerId)
        )) {
          const events = engine.castSkill(ui.selectedSkillId, tile);
          if (events.length > 0) {
            applyEvents(events);
            ui.mode = "move";
            ui.selectedSkillId = null;
            ui.showSkills = false;
            hud.update(engine, ui);
          }
        }
      }
    });
    canvas.addEventListener(
      "wheel",
      (e) => {
        e.preventDefault();
        renderer.cam.zoom = Math.max(0.68, Math.min(1.85, renderer.cam.zoom - e.deltaY * 8e-4));
      },
      { passive: false }
    );
    window.addEventListener("keydown", (e) => {
      if (!ui.started || ui.treeOpen) return;
      if (e.key === "q" || e.key === "Q") {
        if (engine.state.stage.paintedBackdrop) {
          hud.toast("\xC2ngulo fixo no cen\xE1rio ilustrado.", 1500);
        } else {
          sfx.rotate();
          renderer.cam.rotation = ((renderer.cam.rotation - 1) % 4 + 4) % 4;
        }
      } else if (e.key === "e" || e.key === "E") {
        if (engine.state.stage.paintedBackdrop) {
          hud.toast("\xC2ngulo fixo no cen\xE1rio ilustrado.", 1500);
        } else {
          sfx.rotate();
          renderer.cam.rotation = (renderer.cam.rotation + 1) % 4;
        }
      } else if (e.key === "a" || e.key === "A") {
        toggleHeroSkills();
      } else if (["1", "2", "3", "4"].includes(e.key) && !ui.busy && !ui.autoMode) {
        const act = engine.getActive();
        const idx = Number(e.key) - 1;
        if (act && act.team === "hero" && act.skills[idx]) {
          ui.showSkills = true;
          selectSkill(act.skills[idx]);
        }
      } else if (e.key === "Escape" && (ui.mode === "skill" || ui.showSkills)) {
        ui.mode = "move";
        ui.selectedSkillId = null;
        ui.showSkills = false;
        hud.update(engine, ui);
      } else if ((e.key === "z" || e.key === "Z") && !ui.busy && !ui.autoMode && engine.canUndoMove()) {
        applyEvents(engine.undoMove());
        hud.toast("Movimento desfeito!");
        hud.update(engine, ui);
      } else if ((e.key === " " || e.key === "Enter") && !ui.busy && !ui.autoMode && !engine.state.ended) {
        e.preventDefault();
        beginActiveTurn(engine.endTurn());
      }
    });
    window.addEventListener("resize", () => renderer.resize());
    let last = performance.now();
    function frame(now) {
      const dt = Math.min(0.05, (now - last) / 1e3);
      last = now;
      renderer.render(engine, ui, dt, now / 1e3);
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  window.addEventListener("DOMContentLoaded", () => {
    void bootstrap();
  });
})();
