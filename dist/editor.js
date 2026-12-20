"use strict";
(() => {
  // src/core/customStages.ts
  var DRAFT_STAGE_KEY = "cronicas-de-juno-editor-draft-v1";
  var CUSTOM_STAGES_KEY = "cronicas-de-juno-custom-stages-v1";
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
          x: Math.min(size - 2, 2),
          y: Math.min(size - 2, 2),
          facing: "E",
          maxHp: 105,
          maxPa: 3,
          maxPm: 4,
          spd: 16,
          jump: 1,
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
          passiveId: "aura_celestial"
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
    const blockedSet = new Set((stage.blockedTiles ?? []).map((b) => `${b.x},${b.y}`));
    const waterSet = new Set((stage.waterTiles ?? []).map((w) => `${w.x},${w.y}`));
    const bridgeSet = new Set((stage.bridges ?? []).map((b) => `${b.x},${b.y}`));
    let walkableTiles = 0;
    let ringoutEdgeTiles = 0;
    const getE = (x, y) => {
      if (x < 0 || y < 0 || x >= size || y >= size) return -1;
      return stage.elevMap[y]?.[x] ?? -1;
    };
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const e = getE(x, y);
        if (e < 0) continue;
        if (!blockedSet.has(`${x},${y}`)) {
          walkableTiles++;
          if (getE(x + 1, y) < 0 || getE(x - 1, y) < 0 || getE(x, y + 1) < 0 || getE(x, y - 1) < 0) {
            ringoutEdgeTiles++;
          }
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
      if (seenSpawns.has(k)) errors.push(`Spawn duplicado em (${s.x},${s.y}) [${s.name}].`);
      seenSpawns.add(k);
      const e = getE(s.x, s.y);
      if (e < 0) errors.push(`${s.name} est\xE1 em abismo (${s.x},${s.y}).`);
      else if (blockedSet.has(k)) errors.push(`${s.name} est\xE1 em tile bloqueado (${s.x},${s.y}).`);
      else if (waterSet.has(k) && !bridgeSet.has(k) && !s.flying) {
        warnings.push(`${s.name} inicia dentro da \xE1gua (${s.x},${s.y}).`);
      }
      const p = stage.props[k];
      if (p && ["pillar", "pillar-broken", "crate", "barrel", "barrel-explosive", "boulder"].includes(p)) {
        errors.push(`${s.name} est\xE1 sobre o prop "${p}" (${s.x},${s.y}).`);
      }
    }
    if (heroes.length > 0 && enemies.length > 0) {
      const start = heroes[0];
      if (getE(start.x, start.y) >= 0) {
        const visited = /* @__PURE__ */ new Set([`${start.x},${start.y}`]);
        const q = [{ x: start.x, y: start.y }];
        const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
        while (q.length > 0) {
          const cur = q.shift();
          const ce = getE(cur.x, cur.y);
          for (const [dx, dy] of dirs) {
            const nx = cur.x + dx;
            const ny = cur.y + dy;
            const nk = `${nx},${ny}`;
            if (visited.has(nk)) continue;
            const ne = getE(nx, ny);
            if (ne < 0 || blockedSet.has(nk)) continue;
            if (Math.abs(ne - ce) > 1) continue;
            visited.add(nk);
            q.push({ x: nx, y: ny });
          }
        }
        const reachableEnemies = enemies.filter((e) => visited.has(`${e.x},${e.y}`));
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
        jump: 1,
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
  function paintedProject(x, y, z, cfg, rect, applyTileOffset = true) {
    const u = cfg.originU + x * cfg.vxU + y * cfg.vyU;
    const zShift = applyTileOffset ? getEffectiveZ(z, cfg, x, y) : getEffectiveZ(z, cfg);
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
  function paintedTileCorners(x, y, z, cfg, rect) {
    const zShift = getEffectiveZ(z, cfg, x, y);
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
  function getFloorColor(elev) {
    if (elev >= 0 && elev < BASE_FLOOR_COLORS.length) return BASE_FLOOR_COLORS[elev];
    return hslToRgb(elev * 137.5, 0.78, 0.64);
  }
  function rgbCss(rgb, a = 1) {
    return `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${a})`;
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
    tiles: "\u{1F9F1} Modo Tiles & Layers",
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
    let stage = cloneStage(loadDraftStage() ?? STAGES[0]);
    defaultBackdropForStage(stage);
    let undoStack = [];
    let redoStack = [];
    let activeTab = "images";
    let tool = "tile-add";
    let activeFloor = 0;
    let brushSize = 1;
    let brushShape = "square";
    let calStep = 1e-3;
    let stairDir = "N";
    let spawnFacing = "W";
    let spawnLvl = 2;
    let spawnBoss = false;
    let selectedTile = null;
    let hoverTile = null;
    let lockToastAt = 0;
    let clipboardCal = null;
    let deleteArmedFloor = null;
    const extraFloors = /* @__PURE__ */ new Set();
    const hiddenFloors = /* @__PURE__ */ new Set();
    const lockedFloors = /* @__PURE__ */ new Set();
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
      toastTimer = window.setTimeout(() => t.classList.add("hidden"), 2600);
    }
    function warnLocked(floor) {
      const now = performance.now();
      if (now - lockToastAt < 900) return;
      lockToastAt = now;
      toast(`Andar ${floor} est\xE1 travado \u{1F512}`, true);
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
      const res = saveDraftStage(stage);
      el("autosaveStatus").textContent = res.ok ? "Rascunho salvo" : "\u26A0 Exporte JSON (imagem grande)";
    }
    async function refreshStageImages() {
      if (stage.skyBackgroundUrl) await ensureStageImage(bank, stage.skyBackgroundUrl).catch(() => null);
      if (stage.paintedBackdrop?.imageUrl) await ensureStageImage(bank, stage.paintedBackdrop.imageUrl).catch(() => null);
    }
    function populateStagePicker() {
      const sel = el("stagePicker");
      sel.innerHTML = "";
      const addOpt = (value, label) => {
        const o = document.createElement("option");
        o.value = value;
        o.textContent = label;
        sel.appendChild(o);
      };
      addOpt("draft", "\u{1F4DD} Rascunho Atual");
      STAGES.forEach((s, i) => addOpt(`builtin:${i}`, `Fase ${s.number}: ${s.name}`));
      loadCustomStages().forEach((s) => addOpt(`custom:${s.id}`, `\u2605 ${s.name}`));
    }
    function getElev(x, y) {
      if (x < 0 || y < 0 || x >= stage.gridSize || y >= stage.gridSize) return -1;
      return stage.elevMap[y]?.[x] ?? -1;
    }
    function setTileElev(x, y, elev) {
      if (x < 0 || y < 0 || x >= stage.gridSize || y >= stage.gridSize) return;
      stage.elevMap[y][x] = Math.max(-1, Math.min(MAX_FLOOR_LIMIT, elev));
    }
    function getFloorCounts() {
      const map = /* @__PURE__ */ new Map();
      for (let y = 0; y < stage.gridSize; y++) {
        for (let x = 0; x < stage.gridSize; x++) {
          const e = getElev(x, y);
          if (e >= 0) map.set(e, (map.get(e) ?? 0) + 1);
        }
      }
      return map;
    }
    function getFloorList() {
      const set = /* @__PURE__ */ new Set([0]);
      for (let y = 0; y < stage.gridSize; y++) {
        for (let x = 0; x < stage.gridSize; x++) {
          const e = getElev(x, y);
          if (e >= 0) set.add(e);
        }
      }
      extraFloors.forEach((f) => set.add(f));
      Object.keys(stage.paintedBackdrop?.elevOffsets ?? {}).forEach((k) => {
        const n = Number(k);
        if (Number.isInteger(n) && n >= 0 && n <= MAX_FLOOR_LIMIT) set.add(n);
      });
      return Array.from(set).sort((a, b) => a - b);
    }
    function isFloorVisible(elev) {
      if (view.soloFloor) return elev === activeFloor;
      return !hiddenFloors.has(elev);
    }
    function getFloorLabel(elev) {
      return stage.floorNames?.[elev]?.trim() || `Andar ${elev}`;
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
    function pickEditorTile(px, py) {
      const cfg = stage.paintedBackdrop;
      const rect = getPaintedRect(cfg, cam, viewW, viewH);
      const getVisibleElev = (x, y) => {
        const e = getElev(x, y);
        if (e < 0 || !isFloorVisible(e)) return -1;
        return e;
      };
      if (activeTab === "tiles" && view.soloFloor) {
        return paintedScreenToTile(px, py, stage.gridSize, cfg, rect, getVisibleElev) ?? paintedScreenToTile(px, py, stage.gridSize, cfg, rect, () => activeFloor);
      }
      const hitVisible = paintedScreenToTile(px, py, stage.gridSize, cfg, rect, getVisibleElev);
      if (hitVisible) return hitVisible;
      if (activeTab === "tiles" || activeTab === "terrain" || view.ghostGrid) {
        const planeZ = activeTab === "tiles" ? activeFloor : 0;
        return paintedScreenToTile(px, py, stage.gridSize, cfg, rect, () => planeZ);
      }
      return null;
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
            const dir = Number(btn.dataset.dir);
            applyVal(stage.paintedBackdrop[spec.key] + dir * calStep);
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
      const p = paintedProject(0, 0, 0, cfg, rect, false);
      el("roTileW").textContent = `${p.tw.toFixed(1)}px`;
      el("roTileH").textContent = `${p.th.toFixed(1)}px`;
      el("roElevH").textContent = `${p.eh.toFixed(1)}px`;
      el("roRatio").textContent = p.th > 0.1 ? (p.tw / p.th).toFixed(2) : "\u2014";
    }
    function renderElevOffsetsList() {
      const box = el("elevOffsetsContainer");
      box.innerHTML = "";
      const cfg = stage.paintedBackdrop;
      cfg.elevOffsets = cfg.elevOffsets ?? {};
      const floors = getFloorList();
      for (const lv of floors) {
        const rgb = getFloorColor(lv);
        const val = cfg.elevOffsets[lv] ?? 0;
        const row = document.createElement("div");
        row.className = "elev-off-row";
        row.innerHTML = `
        <span class="elev-badge"><i class="swatch" style="background:${rgbCss(rgb)}"></i>Elev ${lv}</span>
        <input type="range" min="-0.25" max="0.25" step="0.001" value="${val}" />
        <input type="number" min="-0.5" max="0.5" step="0.001" value="${Number(val.toFixed(3))}" class="num-inp" />
      `;
        const [rng, num] = Array.from(row.querySelectorAll("input"));
        const setV = (v) => {
          if (!Number.isFinite(v)) return;
          if (Math.abs(v) < 1e-4) delete cfg.elevOffsets[lv];
          else cfg.elevOffsets[lv] = v;
          rng.value = String(Math.max(-0.25, Math.min(0.25, v)));
          syncNumInput(num, v, 3);
          if (lv === activeFloor) syncNumInput(el("activeLayerZNum"), v, 3);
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
      const floors = getFloorList();
      if (!floors.includes(activeFloor)) activeFloor = floors[floors.length - 1] ?? 0;
      const counts = getFloorCounts();
      for (const lv of [...floors].reverse()) {
        const rgb = getFloorColor(lv);
        const count = counts.get(lv) ?? 0;
        const isActive = lv === activeFloor;
        const isHidden = hiddenFloors.has(lv);
        const isLocked = lockedFloors.has(lv);
        const item = document.createElement("div");
        item.className = `layer-item ${isActive ? "active" : ""} ${isLocked ? "locked" : ""} ${isHidden ? "hidden-layer" : ""}`;
        item.innerHTML = `
        <div class="layer-color" style="background:${rgbCss(rgb)}"></div>
        <div class="layer-mid">
          <div class="layer-top">
            <span class="layer-lvl">Z${lv}</span>
            <input type="text" class="layer-name-inp" value="${getFloorLabel(lv).replace(/"/g, "&quot;")}" />
          </div>
          <span class="layer-sub">${count} tile${count === 1 ? "" : "s"}${isLocked ? " \u2022 travado" : ""}${isHidden ? " \u2022 oculto" : ""}</span>
        </div>
        <div class="layer-actions">
          <button type="button" class="icon-btn eye-btn ${isHidden ? "off" : "on"}" title="${isHidden ? "Mostrar andar" : "Ocultar andar"}">${isHidden ? "\u{1F6AB}" : "\u{1F441}"}</button>
          <button type="button" class="icon-btn lock-btn ${isLocked ? "on" : ""}" title="${isLocked ? "Destravar andar" : "Travar andar"}">${isLocked ? "\u{1F512}" : "\u{1F513}"}</button>
          <button type="button" class="icon-btn del del-btn" title="Excluir andar">${deleteArmedFloor === lv ? "?" : "\u{1F5D1}"}</button>
        </div>
      `;
        const nameInp = item.querySelector(".layer-name-inp");
        nameInp.onclick = (e) => e.stopPropagation();
        nameInp.oninput = () => {
          stage.floorNames = stage.floorNames ?? {};
          stage.floorNames[lv] = nameInp.value;
          if (lv === activeFloor) el("activeLayerTitle").textContent = `${getFloorLabel(lv)} (Z${lv}) ativo`;
          autoSave();
        };
        item.querySelector(".eye-btn").onclick = (e) => {
          e.stopPropagation();
          if (hiddenFloors.has(lv)) hiddenFloors.delete(lv);
          else hiddenFloors.add(lv);
          renderLayersPanel();
        };
        item.querySelector(".lock-btn").onclick = (e) => {
          e.stopPropagation();
          if (lockedFloors.has(lv)) lockedFloors.delete(lv);
          else lockedFloors.add(lv);
          renderLayersPanel();
        };
        item.querySelector(".del-btn").onclick = (e) => {
          e.stopPropagation();
          if (floors.length <= 1) {
            toast("Mantenha pelo menos 1 andar.", true);
            return;
          }
          if (lockedFloors.has(lv)) {
            warnLocked(lv);
            return;
          }
          if (deleteArmedFloor !== lv) {
            deleteArmedFloor = lv;
            renderLayersPanel();
            toast(`Clique novamente para excluir Andar ${lv} (tiles viram abismo).`);
            window.setTimeout(() => {
              if (deleteArmedFloor === lv) {
                deleteArmedFloor = null;
                renderLayersPanel();
              }
            }, 3e3);
            return;
          }
          deleteArmedFloor = null;
          pushUndo();
          for (let y = 0; y < stage.gridSize; y++) {
            for (let x = 0; x < stage.gridSize; x++) {
              if (stage.elevMap[y][x] === lv) {
                stage.elevMap[y][x] = -1;
                delete stage.props[`${x},${y}`];
              }
            }
          }
          stage.blockedTiles = (stage.blockedTiles ?? []).filter((b) => getElev(b.x, b.y) >= 0);
          extraFloors.delete(lv);
          hiddenFloors.delete(lv);
          lockedFloors.delete(lv);
          delete stage.paintedBackdrop?.elevOffsets?.[lv];
          delete stage.floorNames?.[lv];
          const remaining = getFloorList();
          activeFloor = remaining.includes(lv - 1) ? lv - 1 : remaining[0] ?? 0;
          renderLayersPanel();
          renderElevOffsetsList();
          updateValidationBar();
          autoSave();
          toast(`Andar ${lv} removido.`);
        };
        item.onclick = () => {
          activeFloor = lv;
          renderLayersPanel();
        };
        list.appendChild(item);
      }
      el("activeLayerTitle").textContent = `${getFloorLabel(activeFloor)} (Z${activeFloor}) ativo`;
      const activeZ = stage.paintedBackdrop?.elevOffsets?.[activeFloor] ?? 0;
      syncNumInput(el("activeLayerZNum"), activeZ, 3);
      el("valFloors").textContent = `${floors.length} andar${floors.length === 1 ? "" : "es"}`;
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
      el("bgThumb").src = stage.skyBackgroundUrl || "";
      el("bgUrlInp").value = stage.skyBackgroundUrl?.startsWith("data:") ? "(upload local)" : stage.skyBackgroundUrl ?? "";
      el("floorThumb").src = cfg.imageUrl || "";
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
    }
    function syncSelectedTilePanel() {
      const cfg = stage.paintedBackdrop;
      const calBox = el("calSelectedTileBox");
      const inspBody = el("tileInspBody");
      if (!selectedTile || selectedTile.x >= stage.gridSize || selectedTile.y >= stage.gridSize) {
        el("calSelTileTitle").textContent = "Nenhum tile selecionado";
        el("calSelTileOff").disabled = true;
        el("calSelTileOffNum").disabled = true;
        el("calSelTileReset").disabled = true;
        calBox.classList.remove("highlight");
        el("tileInspTitle").textContent = 'Clique com "\u2316 Selecionar" no mapa';
        inspBody.classList.add("hidden");
        return;
      }
      const { x, y } = selectedTile;
      const e = getElev(x, y);
      const k = `${x},${y}`;
      const v = cfg.tileHeightOffsets?.[k] ?? 0;
      const label = `Tile (${x}, ${y}) \u2022 ${e < 0 ? "Abismo" : `Andar ${e}`}`;
      el("calSelTileTitle").textContent = label;
      const rng = el("calSelTileOff");
      const num = el("calSelTileOffNum");
      rng.disabled = e < 0;
      num.disabled = e < 0;
      rng.value = String(Math.max(-0.3, Math.min(0.3, v)));
      syncNumInput(num, v, 3);
      el("calSelTileReset").disabled = false;
      calBox.classList.add("highlight");
      el("tileInspTitle").textContent = label;
      inspBody.classList.remove("hidden");
      el("inspOffRange").disabled = e < 0;
      el("inspOffNum").disabled = e < 0;
      el("inspOffRange").value = String(Math.max(-0.3, Math.min(0.3, v)));
      syncNumInput(el("inspOffNum"), v, 3);
      el("inspBlocked").checked = Boolean(stage.blockedTiles?.some((b) => b.x === x && b.y === y));
      el("inspBlocked").disabled = e < 0;
    }
    function syncSpawnsList() {
      const box = el("spawnsList");
      box.innerHTML = "";
      for (const s of stage.spawns) {
        const row = document.createElement("div");
        row.className = `spawn-row ${s.team}`;
        row.innerHTML = `
        <img src="./assets/portraits/${s.sprite}.png" alt="${s.name}" />
        <div class="sr-meta">
          <strong>${s.name}${s.isBoss ? " \u{1F451}" : ""}</strong>
          <span>(${s.x}, ${s.y}) \u2022 Andar ${getElev(s.x, s.y)} \u2022 ${s.facing}</span>
        </div>
        <button type="button" class="sr-del" title="Remover">\u2715</button>
      `;
        row.onclick = () => {
          selectedTile = { x: s.x, y: s.y };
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
      const rep = validateStage(stage);
      el("valTiles").textContent = `${rep.walkableTiles} tiles`;
      el("valFloors").textContent = `${getFloorList().length} andares`;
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
      const o = paintedProject(0, 0, 0, cfg, rect, false);
      const hx = paintedProject(span, 0, 0, cfg, rect, false);
      const hy = paintedProject(0, span, 0, cfg, rect, false);
      const hz = paintedProject(0, 0, 1, cfg, rect, false);
      return {
        origin: { x: o.sx, y: o.sy },
        x: { x: hx.sx, y: hx.sy },
        y: { x: hy.sx, y: hy.sy },
        z: { x: hz.sx, y: hz.sy }
      };
    }
    function applySingleCell(x, y) {
      const k = `${x},${y}`;
      const cur = getElev(x, y);
      if (tool === "tile-add") {
        if (lockedFloors.has(activeFloor)) {
          warnLocked(activeFloor);
          return false;
        }
        if (cur >= 0 && lockedFloors.has(cur)) {
          warnLocked(cur);
          return false;
        }
        if (cur === activeFloor) return false;
        setTileElev(x, y, activeFloor);
        return true;
      }
      if (tool === "tile-erase") {
        if (cur < 0) return false;
        if (lockedFloors.has(cur)) {
          warnLocked(cur);
          return false;
        }
        if (view.soloFloor && cur !== activeFloor) return false;
        setTileElev(x, y, -1);
        delete stage.props[k];
        stage.blockedTiles = (stage.blockedTiles ?? []).filter((b) => b.x !== x || b.y !== y);
        return true;
      }
      if (tool === "elev-up") {
        if (cur >= 0 && lockedFloors.has(cur)) {
          warnLocked(cur);
          return false;
        }
        const next = cur < 0 ? activeFloor : Math.min(MAX_FLOOR_LIMIT, cur + 1);
        if (lockedFloors.has(next)) {
          warnLocked(next);
          return false;
        }
        if (next === cur) return false;
        const existed = getFloorList().includes(next);
        setTileElev(x, y, next);
        if (!existed) {
          extraFloors.add(next);
          toast(`Andar ${next} criado!`);
        }
        return true;
      }
      if (tool === "elev-down") {
        if (cur <= 0) return false;
        if (lockedFloors.has(cur)) {
          warnLocked(cur);
          return false;
        }
        const next = cur - 1;
        if (lockedFloors.has(next)) {
          warnLocked(next);
          return false;
        }
        setTileElev(x, y, next);
        return true;
      }
      if (tool === "terr-stone" || tool === "terr-grass" || tool === "terr-sand" || tool === "terr-water") {
        if (cur >= 0 && lockedFloors.has(cur)) {
          warnLocked(cur);
          return false;
        }
        if (cur < 0) {
          if (lockedFloors.has(activeFloor)) {
            warnLocked(activeFloor);
            return false;
          }
          setTileElev(x, y, activeFloor);
        }
        stage.waterTiles = stage.waterTiles.filter((t) => t.x !== x || t.y !== y);
        stage.stoneTiles = (stage.stoneTiles ?? []).filter((t) => t.x !== x || t.y !== y);
        stage.grassTiles = (stage.grassTiles ?? []).filter((t) => t.x !== x || t.y !== y);
        stage.sandTiles = (stage.sandTiles ?? []).filter((t) => t.x !== x || t.y !== y);
        stage.bridges = stage.bridges.filter((t) => t.x !== x || t.y !== y);
        if (tool === "terr-water") stage.waterTiles.push({ x, y });
        if (tool === "terr-stone") stage.stoneTiles.push({ x, y });
        if (tool === "terr-grass") stage.grassTiles.push({ x, y });
        if (tool === "terr-sand") stage.sandTiles.push({ x, y });
        return true;
      }
      if (tool === "bridge-wood" || tool === "bridge-stone") {
        if (cur >= 0 && lockedFloors.has(cur)) {
          warnLocked(cur);
          return false;
        }
        if (cur < 0) {
          if (lockedFloors.has(activeFloor)) {
            warnLocked(activeFloor);
            return false;
          }
          setTileElev(x, y, activeFloor);
        }
        stage.bridges = stage.bridges.filter((b) => b.x !== x || b.y !== y);
        stage.bridges.push({ x, y, axis: "y", style: tool === "bridge-wood" ? "wood" : "stone" });
        return true;
      }
      if (tool === "stair") {
        if (cur >= 0 && lockedFloors.has(cur)) {
          warnLocked(cur);
          return false;
        }
        if (cur < 0) setTileElev(x, y, activeFloor);
        stage.stairs = stage.stairs.filter((s) => s.x !== x || s.y !== y);
        stage.stairs.push({ x, y, dir: stairDir });
        return true;
      }
      if (tool === "blocked") {
        if (cur >= 0 && lockedFloors.has(cur)) {
          warnLocked(cur);
          return false;
        }
        if (cur < 0) setTileElev(x, y, activeFloor);
        if (!(stage.blockedTiles ?? []).some((b) => b.x === x && b.y === y)) {
          stage.blockedTiles = [...stage.blockedTiles ?? [], { x, y }];
        }
        return true;
      }
      if (tool === "clear-meta") {
        if (cur >= 0 && lockedFloors.has(cur)) {
          warnLocked(cur);
          return false;
        }
        stage.blockedTiles = (stage.blockedTiles ?? []).filter((b) => b.x !== x || b.y !== y);
        stage.stairs = stage.stairs.filter((s) => s.x !== x || s.y !== y);
        stage.bridges = stage.bridges.filter((b) => b.x !== x || b.y !== y);
        stage.waterTiles = stage.waterTiles.filter((w) => w.x !== x || w.y !== y);
        return true;
      }
      if (tool.startsWith("prop-")) {
        if (cur >= 0 && lockedFloors.has(cur)) {
          warnLocked(cur);
          return false;
        }
        if (tool === "prop-erase") delete stage.props[k];
        else {
          if (cur < 0) setTileElev(x, y, activeFloor);
          stage.props[k] = tool.replace("prop-", "");
        }
        return true;
      }
      if (tool === "spawn-erase") {
        stage.spawns = stage.spawns.filter((s) => s.x !== x || s.y !== y);
        syncSpawnsList();
        return true;
      }
      if (tool.startsWith("spawn-")) {
        if (cur < 0) setTileElev(x, y, activeFloor);
        placeSpawn(tool, x, y);
        syncSpawnsList();
        return true;
      }
      return false;
    }
    function applyFloodFill(sx, sy) {
      if (lockedFloors.has(activeFloor)) {
        warnLocked(activeFloor);
        return;
      }
      const target = getElev(sx, sy);
      if (target >= 0 && lockedFloors.has(target)) {
        warnLocked(target);
        return;
      }
      if (target === activeFloor) return;
      const size = stage.gridSize;
      const q = [{ x: sx, y: sy }];
      const seen = /* @__PURE__ */ new Set([`${sx},${sy}`]);
      let changed = 0;
      while (q.length > 0) {
        const cur = q.shift();
        setTileElev(cur.x, cur.y, activeFloor);
        changed++;
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const nx = cur.x + dx;
          const ny = cur.y + dy;
          if (nx < 0 || ny < 0 || nx >= size || ny >= size) continue;
          const nk = `${nx},${ny}`;
          if (seen.has(nk)) continue;
          if (getElev(nx, ny) === target) {
            seen.add(nk);
            q.push({ x: nx, y: ny });
          }
        }
      }
      if (changed > 0) {
        toast(`${changed} tile(s) preenchidos no Andar ${activeFloor}.`);
      }
    }
    function applyToolAt(cx, cy) {
      if (tool === "tile-select") {
        selectedTile = { x: cx, y: cy };
        syncSelectedTilePanel();
        return;
      }
      if (tool === "tile-fill") {
        applyFloodFill(cx, cy);
        renderLayersPanel();
        renderElevOffsetsList();
        updateValidationBar();
        autoSave();
        return;
      }
      const usesBrush = tool === "tile-add" || tool === "tile-erase" || tool === "elev-up" || tool === "elev-down" || tool.startsWith("terr-") || tool.startsWith("bridge-") || tool === "blocked" || tool === "clear-meta";
      const cells = usesBrush ? getBrushCells(cx, cy) : [{ x: cx, y: cy }];
      let changed = false;
      for (const c of cells) {
        if (applySingleCell(c.x, c.y)) changed = true;
      }
      if (changed) {
        renderLayersPanel();
        renderElevOffsetsList();
        syncSelectedTilePanel();
        updateValidationBar();
        const hv = getElev(cx, cy);
        el("cursorCoord").textContent = `(${cx}, ${cy}) \u2022 ${hv < 0 ? "Abismo" : `Z${hv}`}`;
        autoSave();
      }
    }
    function placeSpawn(toolId, x, y) {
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
          jump: 1,
          flying: false,
          skills: ["estocada", "impacto", "investida_solar", "bastiao"],
          passiveId: "baluarte_juno"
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
          jump: 1,
          flying: false,
          skills: ["flecha_alta", "tiro_repulsor", "chuva_flechas", "salto_acrobatico"],
          passiveId: "olho_altitude"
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
          jump: 1,
          flying: false,
          skills: ["onda_solar", "luz_curativa", "julgamento_juno", "bencao_celeste"],
          passiveId: "aura_celestial"
        }
      };
      if (heroDefs[toolId]) {
        stage.spawns = stage.spawns.filter((s) => s.id !== heroDefs[toolId].id && !(s.x === x && s.y === y));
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
      stage.spawns = stage.spawns.filter((s) => !(s.x === x && s.y === y));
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
        jump: 2,
        flying: true,
        isBoss: spawnBoss || e.boss,
        skills: [...e.skills]
      });
    }
    function resizeGrid(nextSize) {
      const size = Math.max(4, Math.min(24, Math.floor(nextSize)));
      if (size === stage.gridSize) return;
      pushUndo();
      const nextMap = [];
      for (let y = 0; y < size; y++) {
        const row = [];
        for (let x = 0; x < size; x++) row.push(stage.elevMap[y]?.[x] ?? -1);
        nextMap.push(row);
      }
      const inBounds = (c) => c.x >= 0 && c.y >= 0 && c.x < size && c.y < size;
      stage.gridSize = size;
      stage.elevMap = nextMap;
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
        const [px, py] = k.split(",").map(Number);
        if (px >= 0 && py >= 0 && px < size && py < size) nextProps[k] = v;
      }
      stage.props = nextProps;
      if (stage.paintedBackdrop?.tileHeightOffsets) {
        const nextOff = {};
        for (const [k, v] of Object.entries(stage.paintedBackdrop.tileHeightOffsets)) {
          const [px, py] = k.split(",").map(Number);
          if (px >= 0 && py >= 0 && px < size && py < size) nextOff[k] = v;
        }
        stage.paintedBackdrop.tileHeightOffsets = nextOff;
      }
      syncFormsFromStage();
      autoSave();
      toast(`Malha redimensionada para ${size}\xD7${size}.`);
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
      const blockedSet = new Set((stage.blockedTiles ?? []).map((b) => `${b.x},${b.y}`));
      const waterSet = new Set(stage.waterTiles.map((w) => `${w.x},${w.y}`));
      const bridgeSet = new Set(stage.bridges.map((b) => `${b.x},${b.y}`));
      const stoneSet = new Set((stage.stoneTiles ?? []).map((t) => `${t.x},${t.y}`));
      const grassSet = new Set((stage.grassTiles ?? []).map((t) => `${t.x},${t.y}`));
      const sandSet = new Set((stage.sandTiles ?? []).map((t) => `${t.x},${t.y}`));
      const showGhost = activeTab === "tiles" && view.ghostGrid;
      const brushPreviewSet = /* @__PURE__ */ new Set();
      if (hoverTile && tool !== "pan" && tool !== "tile-select" && tool !== "tile-fill" && !tool.startsWith("prop-") && !tool.startsWith("spawn-")) {
        for (const c of getBrushCells(hoverTile.x, hoverTile.y)) brushPreviewSet.add(`${c.x},${c.y}`);
      }
      if (showGhost) {
        ctx.save();
        for (let y = 0; y < size; y++) {
          for (let x = 0; x < size; x++) {
            const e = getElev(x, y);
            const k = `${x},${y}`;
            if (e >= 0 && isFloorVisible(e) && !view.soloFloor) continue;
            const q = paintedTileCorners(x, y, activeFloor, cfg, rect);
            ctx.beginPath();
            ctx.moveTo(q[0].x, q[0].y);
            ctx.lineTo(q[1].x, q[1].y);
            ctx.lineTo(q[2].x, q[2].y);
            ctx.lineTo(q[3].x, q[3].y);
            ctx.closePath();
            if (brushPreviewSet.has(k)) {
              ctx.fillStyle = rgbCss(getFloorColor(activeFloor), 0.28);
              ctx.fill();
              ctx.strokeStyle = "#fef08a";
              ctx.lineWidth = 1.6;
              ctx.stroke();
            } else {
              ctx.strokeStyle = "rgba(220, 232, 248, 0.22)";
              ctx.lineWidth = 0.85;
              ctx.stroke();
            }
          }
        }
        ctx.restore();
      }
      for (let sum = 0; sum <= (size - 1) * 2; sum++) {
        for (let x = 0; x < size; x++) {
          const y = sum - x;
          if (y < 0 || y >= size) continue;
          const elev = getElev(x, y);
          if (elev < 0 || !isFloorVisible(elev)) continue;
          const k = `${x},${y}`;
          const q = paintedTileCorners(x, y, elev, cfg, rect);
          const c = paintedProject(x, y, elev, cfg, rect);
          const rgb = getFloorColor(elev);
          const isLocked = lockedFloors.has(elev);
          const isDimmed = activeTab === "tiles" && view.dimInactive && elev !== activeFloor && !view.soloFloor;
          const opMult = isDimmed ? 0.34 : 1;
          if (view.skirts3D && elev > 0) {
            const sh = Math.min(24, 11 * cam.zoom);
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
            drawSk(q[3], q[2], `rgba(${Math.round(rgb[0] * 0.6)}, ${Math.round(rgb[1] * 0.6)}, ${Math.round(rgb[2] * 0.6)}, ${0.38 * view.gridOpacity * opMult})`);
            drawSk(q[2], q[1], `rgba(${Math.round(rgb[0] * 0.35)}, ${Math.round(rgb[1] * 0.35)}, ${Math.round(rgb[2] * 0.35)}, ${0.46 * view.gridOpacity * opMult})`);
          }
          ctx.beginPath();
          ctx.moveTo(q[0].x, q[0].y);
          ctx.lineTo(q[1].x, q[1].y);
          ctx.lineTo(q[2].x, q[2].y);
          ctx.lineTo(q[3].x, q[3].y);
          ctx.closePath();
          if (view.elevColors) {
            let fillA = 0.3 * view.gridOpacity * opMult;
            let r = rgb[0], g = rgb[1], b = rgb[2];
            if (activeTab === "terrain") {
              if (stoneSet.has(k)) {
                r = 203;
                g = 213;
                b = 225;
                fillA = 0.42 * view.gridOpacity;
              }
              if (grassSet.has(k)) {
                r = 132;
                g = 204;
                b = 22;
                fillA = 0.42 * view.gridOpacity;
              }
              if (sandSet.has(k)) {
                r = 234;
                g = 197;
                b = 132;
                fillA = 0.42 * view.gridOpacity;
              }
            }
            if (waterSet.has(k) && !bridgeSet.has(k)) {
              r = 56;
              g = 189;
              b = 248;
              fillA = 0.44 * view.gridOpacity * opMult;
            }
            if (bridgeSet.has(k)) {
              r = 217;
              g = 152;
              b = 78;
              fillA = 0.44 * view.gridOpacity * opMult;
            }
            if (blockedSet.has(k)) {
              r = 239;
              g = 68;
              b = 68;
              fillA = 0.46 * view.gridOpacity * opMult;
            }
            ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${fillA})`;
            ctx.fill();
          }
          if (view.wireframe) {
            ctx.save();
            if (isLocked && activeTab === "tiles") ctx.setLineDash([4, 3]);
            ctx.strokeStyle = selectedTile?.x === x && selectedTile?.y === y ? "#fef08a" : blockedSet.has(k) ? `rgba(254, 150, 150, ${0.88 * view.gridOpacity * opMult})` : isLocked && activeTab === "tiles" ? `rgba(248, 250, 252, ${0.52 * view.gridOpacity})` : `rgba(255, 250, 224, ${0.78 * view.gridOpacity * opMult})`;
            ctx.lineWidth = selectedTile?.x === x && selectedTile?.y === y ? 2.8 : 1.15;
            ctx.stroke();
            ctx.restore();
          }
          if (brushPreviewSet.has(k)) {
            ctx.fillStyle = isLocked ? "rgba(239, 68, 68, 0.34)" : "rgba(255, 250, 200, 0.28)";
            ctx.fill();
            ctx.strokeStyle = isLocked ? "#fca5a5" : "#ffffff";
            ctx.lineWidth = 2;
            ctx.stroke();
          } else if (hoverTile?.x === x && hoverTile?.y === y) {
            ctx.fillStyle = "rgba(255, 255, 220, 0.22)";
            ctx.fill();
            ctx.strokeStyle = "#ffffff";
            ctx.lineWidth = 2.2;
            ctx.stroke();
          }
          if (view.gridOpacity > 0.3 && c.tw > 38) {
            ctx.font = "700 9.5px Inter, sans-serif";
            ctx.textAlign = "center";
            const tag = isLocked && activeTab === "tiles" ? `\u{1F512}${elev}` : blockedSet.has(k) ? "BLK" : stage.stairs.some((st) => st.x === x && st.y === y) ? `\u2195${elev}` : cfg.tileHeightOffsets?.[k] ? `${elev}*` : `${elev}`;
            ctx.fillStyle = `rgba(10, 14, 24, ${0.75 * opMult})`;
            ctx.fillText(tag, c.sx + 0.7, c.sy + 3.7);
            ctx.fillStyle = blockedSet.has(k) ? "#fecaca" : `rgba(255, 253, 244, ${opMult})`;
            ctx.fillText(tag, c.sx, c.sy + 3);
          }
          if (view.showEntities) {
            const prop = stage.props[k];
            if (prop && bank.props[prop]) {
              ctx.save();
              ctx.globalAlpha = isDimmed ? 0.4 : 1;
              const pImg = bank.props[prop];
              const s = c.tw * (prop === "pillar" ? 1 : prop === "pillar-broken" ? 0.9 : 0.72);
              ctx.drawImage(pImg, c.sx - s / 2, c.sy - s * 0.88 + c.th * 0.14, s, s);
              ctx.restore();
            }
          }
        }
        if (view.showEntities) {
          for (const u of stage.spawns) {
            if (u.x + u.y !== sum) continue;
            const e = getElev(u.x, u.y);
            if (e >= 0 && !isFloorVisible(e)) continue;
            const c = paintedProject(u.x, u.y, Math.max(0, e), cfg, rect);
            const spr = bank.sprites[u.sprite];
            if (!spr) continue;
            const isDimmed = activeTab === "tiles" && view.dimInactive && e !== activeFloor && !view.soloFloor;
            ctx.save();
            ctx.globalAlpha = isDimmed ? 0.4 : 1;
            const s = c.tw * (u.isBoss ? 1.15 : u.flying ? 1.06 : 0.95);
            ctx.fillStyle = "rgba(16, 22, 36, 0.32)";
            ctx.beginPath();
            ctx.ellipse(c.sx, c.sy + 2, c.tw * 0.25, c.th * 0.2, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.drawImage(spr, c.sx - s / 2, c.sy - s * 0.88 + c.th * 0.12 - (u.flying ? 8 * cam.zoom : 0), s, s);
            ctx.restore();
          }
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
      if (t === "calibrate") syncCalControls();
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
      else if (val.startsWith("builtin:")) stage = cloneStage(STAGES[Number(val.split(":")[1])]);
      else if (val.startsWith("custom:")) {
        const id = val.replace("custom:", "");
        const found = loadCustomStages().find((s) => s.id === id);
        if (found) stage = cloneStage(found);
      }
      extraFloors.clear();
      hiddenFloors.clear();
      lockedFloors.clear();
      activeFloor = 0;
      selectedTile = null;
      defaultBackdropForStage(stage);
      await refreshStageImages();
      syncFormsFromStage();
      autoSave();
      toast(`Carregado: ${stage.name}`);
    };
    el("newStageBtn").onclick = async () => {
      pushUndo();
      stage = createBlankStage(10);
      extraFloors.clear();
      hiddenFloors.clear();
      lockedFloors.clear();
      activeFloor = 0;
      selectedTile = null;
      await refreshStageImages();
      syncFormsFromStage();
      autoSave();
      toast("Nova fase em branco criada!");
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
      downloadStageJson(stage);
      toast(`JSON exportado: ${stage.id}.json`);
    };
    el("copyTsBtn").onclick = async () => {
      try {
        await navigator.clipboard.writeText(serializeStageToTS(stage));
        toast("TypeScript copiado!");
      } catch {
        toast("N\xE3o foi poss\xEDvel copiar \u2014 use Exportar JSON.", true);
      }
    };
    el("importJsonBtn").onclick = () => el("importJsonInput").click();
    el("importJsonInput").onchange = async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const res = parseStageJson(await file.text());
      if (!res.stage) {
        toast(res.error ?? "JSON inv\xE1lido.", true);
        return;
      }
      pushUndo();
      stage = res.stage;
      extraFloors.clear();
      hiddenFloors.clear();
      lockedFloors.clear();
      defaultBackdropForStage(stage);
      await refreshStageImages();
      syncFormsFromStage();
      autoSave();
      toast(`Fase importada: ${stage.name}`);
    };
    el("saveAndTestBtn").onclick = () => {
      const res = saveDraftStage(stage);
      upsertCustomStage(stage);
      if (!res.ok) {
        toast(res.error ?? "Erro ao salvar rascunho.", true);
        return;
      }
      window.location.href = "./index.html?stage=draft";
    };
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
      stage.skyBackgroundUrl = "./assets/bg/sky-clouds-juno.jpg";
      await refreshStageImages();
      syncFormsFromStage();
      autoSave();
    };
    el("bgUrlInp").onchange = async (e) => {
      const v = e.target.value.trim();
      if (!v || v === "(upload local)") return;
      stage.skyBackgroundUrl = v;
      await refreshStageImages();
      el("bgThumb").src = v;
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
      stage.paintedBackdrop.imageUrl = "./assets/bg/stage1-penhasco-clean.jpg";
      stage.paintedBackdrop.imageAspect = 16 / 9;
      stage.paintedBackdrop.fitMode = "cover";
      await refreshStageImages();
      syncFormsFromStage();
      autoSave();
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
      stage.paintedBackdrop.imageUrl = v;
      await refreshStageImages();
      el("floorThumb").src = v;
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
        const v = raw / mult;
        stage.paintedBackdrop[key] = v;
        r.value = String(v);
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
        toast("Formato de calibra\xE7\xE3o inv\xE1lido.", true);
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
        dzV: -0.075,
        elevOffsets: {},
        tileHeightOffsets: {}
      });
      syncFormsFromStage();
      autoSave();
    };
    el("resetAllElevOffBtn").onclick = () => {
      pushUndo();
      stage.paintedBackdrop.elevOffsets = {};
      renderElevOffsetsList();
      renderLayersPanel();
      autoSave();
    };
    const setSelectedTileOffset = (v) => {
      if (!selectedTile || !Number.isFinite(v)) return;
      const k = `${selectedTile.x},${selectedTile.y}`;
      stage.paintedBackdrop.tileHeightOffsets = stage.paintedBackdrop.tileHeightOffsets ?? {};
      if (Math.abs(v) < 4e-4) delete stage.paintedBackdrop.tileHeightOffsets[k];
      else stage.paintedBackdrop.tileHeightOffsets[k] = v;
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
      stage.paintedBackdrop.tileHeightOffsets = {};
      syncSelectedTilePanel();
      autoSave();
      toast("Offsets individuais zerados.");
    };
    el("inspElevUp").onclick = () => {
      if (!selectedTile) return;
      const { x, y } = selectedTile;
      const cur = getElev(x, y);
      if (cur >= 0 && lockedFloors.has(cur)) {
        warnLocked(cur);
        return;
      }
      pushUndo();
      const next = cur < 0 ? activeFloor : Math.min(MAX_FLOOR_LIMIT, cur + 1);
      setTileElev(x, y, next);
      extraFloors.add(next);
      renderLayersPanel();
      renderElevOffsetsList();
      syncSelectedTilePanel();
      updateValidationBar();
      autoSave();
    };
    el("inspElevDown").onclick = () => {
      if (!selectedTile) return;
      const { x, y } = selectedTile;
      const cur = getElev(x, y);
      if (cur <= 0) return;
      if (lockedFloors.has(cur)) {
        warnLocked(cur);
        return;
      }
      pushUndo();
      setTileElev(x, y, cur - 1);
      renderLayersPanel();
      renderElevOffsetsList();
      syncSelectedTilePanel();
      updateValidationBar();
      autoSave();
    };
    el("inspAbyss").onclick = () => {
      if (!selectedTile) return;
      const { x, y } = selectedTile;
      const cur = getElev(x, y);
      if (cur >= 0 && lockedFloors.has(cur)) {
        warnLocked(cur);
        return;
      }
      pushUndo();
      setTileElev(x, y, -1);
      delete stage.props[`${x},${y}`];
      stage.blockedTiles = (stage.blockedTiles ?? []).filter((b) => b.x !== x || b.y !== y);
      renderLayersPanel();
      syncSelectedTilePanel();
      updateValidationBar();
      autoSave();
    };
    el("inspBlocked").onchange = (e) => {
      if (!selectedTile) return;
      const { x, y } = selectedTile;
      const chk = e.target.checked;
      pushUndo();
      stage.blockedTiles = (stage.blockedTiles ?? []).filter((b) => b.x !== x || b.y !== y);
      if (chk && getElev(x, y) >= 0) stage.blockedTiles.push({ x, y });
      updateValidationBar();
      autoSave();
    };
    el("applyGridSizeBtn").onclick = () => resizeGrid(Number(el("gridSizeInput").value) || 10);
    document.querySelectorAll("[data-grid-preset]").forEach((b) => {
      b.onclick = () => resizeGrid(Number(b.dataset.gridPreset));
    });
    el("makeIslandBtn").onclick = () => {
      if (lockedFloors.size > 0) {
        toast("Destrave os andares para gerar uma ilha base.", true);
        return;
      }
      pushUndo();
      const s = stage.gridSize;
      for (let y = 0; y < s; y++) {
        for (let x = 0; x < s; x++) {
          const edge = x === 0 || y === 0 || x === s - 1 || y === s - 1;
          stage.elevMap[y][x] = edge ? -1 : activeFloor;
        }
      }
      syncFormsFromStage();
      autoSave();
      toast(`Ilha base gerada no Andar ${activeFloor}!`);
    };
    el("clearAllTilesBtn").onclick = () => {
      pushUndo();
      for (let y = 0; y < stage.gridSize; y++) {
        for (let x = 0; x < stage.gridSize; x++) {
          const e = stage.elevMap[y][x];
          if (e >= 0 && !lockedFloors.has(e)) {
            stage.elevMap[y][x] = -1;
            delete stage.props[`${x},${y}`];
          }
        }
      }
      stage.blockedTiles = (stage.blockedTiles ?? []).filter((b) => getElev(b.x, b.y) >= 0);
      syncFormsFromStage();
      autoSave();
      toast("Tiles destravados limpos.");
    };
    el("addFloorBtn").onclick = () => {
      const floors = getFloorList();
      const next = Math.max(...floors) + 1;
      if (next > MAX_FLOOR_LIMIT) {
        toast(`Limite m\xE1ximo de ${MAX_FLOOR_LIMIT + 1} andares.`, true);
        return;
      }
      extraFloors.add(next);
      activeFloor = next;
      hiddenFloors.delete(next);
      renderLayersPanel();
      renderElevOffsetsList();
      toast(`Andar ${next} adicionado e ativado!`);
    };
    el("showAllFloorsBtn").onclick = () => {
      hiddenFloors.clear();
      view.soloFloor = false;
      el("togSoloFloor").checked = false;
      renderLayersPanel();
    };
    el("unlockAllFloorsBtn").onclick = () => {
      lockedFloors.clear();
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
    el("activeLayerZNum").oninput = (e) => {
      const v = Number(e.target.value);
      if (!Number.isFinite(v)) return;
      stage.paintedBackdrop.elevOffsets = stage.paintedBackdrop.elevOffsets ?? {};
      if (Math.abs(v) < 1e-4) delete stage.paintedBackdrop.elevOffsets[activeFloor];
      else stage.paintedBackdrop.elevOffsets[activeFloor] = v;
      renderElevOffsetsList();
      autoSave();
    };
    el("fillActiveFloorBtn").onclick = () => {
      if (lockedFloors.has(activeFloor)) {
        warnLocked(activeFloor);
        return;
      }
      pushUndo();
      for (let y = 0; y < stage.gridSize; y++) {
        for (let x = 0; x < stage.gridSize; x++) {
          const cur = stage.elevMap[y][x];
          if (cur >= 0 && lockedFloors.has(cur)) continue;
          stage.elevMap[y][x] = activeFloor;
        }
      }
      syncFormsFromStage();
      autoSave();
      toast(`Malha preenchida no Andar ${activeFloor}.`);
    };
    el("clearActiveFloorBtn").onclick = () => {
      if (lockedFloors.has(activeFloor)) {
        warnLocked(activeFloor);
        return;
      }
      pushUndo();
      let removed = 0;
      for (let y = 0; y < stage.gridSize; y++) {
        for (let x = 0; x < stage.gridSize; x++) {
          if (stage.elevMap[y][x] === activeFloor) {
            stage.elevMap[y][x] = -1;
            delete stage.props[`${x},${y}`];
            removed++;
          }
        }
      }
      stage.blockedTiles = (stage.blockedTiles ?? []).filter((b) => getElev(b.x, b.y) >= 0);
      syncFormsFromStage();
      autoSave();
      toast(`${removed} tile(s) removidos do Andar ${activeFloor}.`);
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
    el("spawnBoss").onchange = (e) => {
      spawnBoss = e.target.checked;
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
      const tile = pickEditorTile(pt.x, pt.y);
      if (!tile) return;
      if (tool !== "tile-select") pushUndo();
      painting = tool !== "tile-fill" && tool !== "tile-select";
      lastPaintedKey = `${tile.x},${tile.y}`;
      applyToolAt(tile.x, tile.y);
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
      hoverTile = pickEditorTile(pt.x, pt.y);
      if (hoverTile) {
        const hv = getElev(hoverTile.x, hoverTile.y);
        el("cursorCoord").textContent = `(${hoverTile.x}, ${hoverTile.y}) \u2022 ${hv < 0 ? "Abismo" : `Z${hv}`}`;
      } else {
        el("cursorCoord").textContent = "\u2014";
      }
      if (painting && hoverTile && !tool.startsWith("spawn-") && tool !== "elev-up" && tool !== "elev-down") {
        const k = `${hoverTile.x},${hoverTile.y}`;
        if (k !== lastPaintedKey) {
          lastPaintedKey = k;
          applyToolAt(hoverTile.x, hoverTile.y);
        }
      }
    });
    window.addEventListener("pointerup", () => {
      panning = false;
      draggingHandle = null;
      painting = false;
      lastPaintedKey = "";
    });
    canvas.addEventListener(
      "wheel",
      (e) => {
        e.preventDefault();
        cam.zoom = Math.max(0.45, Math.min(2.8, cam.zoom - e.deltaY * 1e-3));
        updateScaleReadout();
      },
      { passive: false }
    );
    window.addEventListener("keydown", (e) => {
      const tag = e.target?.tagName;
      if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA") return;
      if (e.code === "Space") {
        spaceHeld = true;
        return;
      }
      const k = e.key.toLowerCase();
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
        const idx = Math.max(0, sizes.indexOf(brushSize) - 1);
        setBrushSize(sizes[idx]);
      } else if (e.key === "]") {
        const sizes = [1, 2, 3, 5];
        const idx = Math.min(sizes.length - 1, sizes.indexOf(brushSize) + 1);
        setBrushSize(sizes[idx]);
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
    populateStagePicker();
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
