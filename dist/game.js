"use strict";
(() => {
  var __defProp = Object.defineProperty;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);

  // src/data/classes.ts
  var RECOMMENDED_EVOLUTION_LEVEL = 10;
  var DEMO_EVOLUTION_LEVEL = 6;
  var HERO_BASE_CLASS = {
    h1: "swordsman",
    h2: "archer_novice",
    h3: "acolyte"
  };
  var HERO_CLASSES = {
    // ── H1: LINHA MARCIAL (ESPADACHIM → CAVALEIRO / TEMPLÁRIO) ──────────────
    swordsman: {
      id: "swordsman",
      heroId: "h1",
      tier: 1,
      name: "Espadachim",
      shortName: "Espadachim",
      role: "Recruta \u2022 A\xE7o",
      emblem: "\u2694",
      emblemBg: "#1e40af",
      sprite: "swordsman",
      portrait: "swordsman",
      tagline: "Vers\xE1til e corajoso. Espada curta, broquel e golpes de empurr\xE3o.",
      bonusHp: 0,
      bonusPm: 0,
      bonusSpd: 0,
      bonusJump: 0,
      skills: ["estocada", "impacto", "investida_solar", "bastiao"],
      passiveId: "baluarte_juno",
      ultimateId: "egide_aurora",
      evolvesTo: ["knight", "templar"],
      accent: "#60a5fa"
    },
    knight: {
      id: "knight",
      heroId: "h1",
      tier: 2,
      name: "Cavaleiro Sagrado",
      shortName: "Cavaleiro",
      role: "Guardi\xE3o \u2022 Lan\xE7a & Luz",
      emblem: "\u{1F6E1}",
      emblemBg: "#0369a1",
      sprite: "knight",
      portrait: "knight",
      tagline: "Vanguarda m\xF3vel de armadura alada. Alcance, investidas e Ring-Outs precisos.",
      bonusHp: 28,
      bonusPm: 1,
      bonusSpd: 1,
      bonusJump: 0,
      skills: ["lanca_celeste", "impacto", "investida_solar", "bastiao"],
      passiveId: "baluarte_juno",
      ultimateId: "egide_aurora",
      parentClassId: "swordsman",
      accent: "#38bdf8"
    },
    templar: {
      id: "templar",
      heroId: "h1",
      tier: 2,
      name: "Templ\xE1rio",
      shortName: "Templ\xE1rio",
      role: "Paladino \u2022 \xC9gide Solar",
      emblem: "\u26E8",
      emblemBg: "#991b1b",
      sprite: "templar",
      portrait: "templar",
      tagline: "Basti\xE3o dourado com escudo-torre. Protege o esquadr\xE3o e consagra o terreno.",
      bonusHp: 46,
      bonusPm: 0,
      bonusSpd: 0,
      bonusJump: 0,
      skills: ["escudo_juizo", "consagracao", "protecao_real", "bastiao"],
      passiveId: "egide_divina",
      ultimateId: "juizo_egide",
      parentClassId: "swordsman",
      accent: "#f59e0b"
    },
    // ── H2: LINHA DA FLORESTA (ARQUEIRO → CAÇADOR / DRUIDA) ────────────────
    archer_novice: {
      id: "archer_novice",
      heroId: "h2",
      tier: 1,
      name: "Arqueiro",
      shortName: "Arqueiro",
      role: "Recruta \u2022 Arco",
      emblem: "\u{1F3F9}",
      emblemBg: "#166534",
      sprite: "archer-novice",
      portrait: "archer-novice",
      tagline: "Atirador \xE1gil com arco de ca\xE7a simples e bom controle de dist\xE2ncia.",
      bonusHp: 0,
      bonusPm: 0,
      bonusSpd: 0,
      bonusJump: 0,
      skills: ["flecha_alta", "tiro_repulsor", "chuva_flechas", "salto_acrobatico"],
      passiveId: "olho_altitude",
      ultimateId: "tempestade_plumas",
      evolvesTo: ["hunter", "druid"],
      accent: "#4ade80"
    },
    hunter: {
      id: "hunter",
      heroId: "h2",
      tier: 2,
      name: "Ca\xE7ador Real",
      shortName: "Ca\xE7ador",
      role: "Atirador \u2022 Vento",
      emblem: "\u{1F3F9}",
      emblemBg: "#15803d",
      sprite: "archer",
      portrait: "archer",
      tagline: "Mestre da altitude e de disparos perfurantes com grande mobilidade vertical.",
      bonusHp: 18,
      bonusPm: 0,
      bonusSpd: 2,
      bonusJump: 1,
      skills: ["flecha_alta", "tiro_repulsor", "chuva_flechas", "salto_acrobatico"],
      passiveId: "olho_altitude",
      ultimateId: "tempestade_plumas",
      parentClassId: "archer_novice",
      accent: "#86efac"
    },
    druid: {
      id: "druid",
      heroId: "h2",
      tier: 2,
      name: "Druida",
      shortName: "Druida",
      role: "Xam\xE3 \u2022 Metamorfose",
      emblem: "\u{1F43A}",
      emblemBg: "#065f46",
      sprite: "druid",
      portrait: "druid",
      tagline: "Alterna livremente entre Forma Humana, Lobo Espiritual e Urso Guardi\xE3o!",
      bonusHp: 32,
      bonusPm: 0,
      bonusSpd: 1,
      bonusJump: 1,
      skills: ["forma_lobo", "forma_urso", "espinhos_juno", "vigor_selvagem"],
      passiveId: "instinto_selvagem",
      ultimateId: "furia_fauna",
      parentClassId: "archer_novice",
      accent: "#34d399"
    },
    // ── H3: LINHA DEVOTA (NOVIÇA → SACERDOTISA / MONGE) ────────────────────
    acolyte: {
      id: "acolyte",
      heroId: "h3",
      tier: 1,
      name: "Novi\xE7a",
      shortName: "Novi\xE7a",
      role: "Recruta \u2022 F\xE9",
      emblem: "\u271A",
      emblemBg: "#0284c7",
      sprite: "acolyte",
      portrait: "acolyte",
      tagline: "Devota de luz simples que sustenta a equipe com curas e ondas sagradas.",
      bonusHp: 0,
      bonusPm: 0,
      bonusSpd: 0,
      bonusJump: 0,
      skills: ["onda_solar", "luz_curativa", "julgamento_juno", "bencao_celeste"],
      passiveId: "aura_celestial",
      ultimateId: "halito_sol",
      evolvesTo: ["priestess", "monk"],
      accent: "#7dd3fc"
    },
    priestess: {
      id: "priestess",
      heroId: "h3",
      tier: 2,
      name: "Sacerdotisa",
      shortName: "Sacerdotisa",
      role: "Celeste \u2022 Luz",
      emblem: "\u2726",
      emblemBg: "#a16207",
      sprite: "priestess",
      portrait: "priestess",
      tagline: "Or\xE1culo de Juno. Cura global, purifica\xE7\xE3o e feixes sagrados contra Harpias.",
      bonusHp: 20,
      bonusPm: 0,
      bonusSpd: 1,
      bonusJump: 0,
      skills: ["onda_solar", "luz_curativa", "julgamento_juno", "bencao_celeste"],
      passiveId: "aura_celestial",
      ultimateId: "halito_sol",
      parentClassId: "acolyte",
      accent: "#fde047"
    },
    monk: {
      id: "monk",
      heroId: "h3",
      tier: 2,
      name: "Monge Sagrado",
      shortName: "Monge",
      role: "Punho Sagrado \u2022 Combo",
      emblem: "\u270A",
      emblemBg: "#b45309",
      sprite: "monk",
      portrait: "monk",
      tagline: "Artista marcial veloz que atravessa o mapa e arremessa inimigos com palmas de luz.",
      bonusHp: 38,
      bonusPm: 1,
      bonusSpd: 3,
      bonusJump: 1,
      skills: ["punho_vendaval", "palma_espiritual", "passo_relampago", "meditacao_solar"],
      passiveId: "punho_zen",
      ultimateId: "cem_sois",
      parentClassId: "acolyte",
      accent: "#fb923c"
    }
  };
  function getHeroClassDef(heroId, classId) {
    if (classId && HERO_CLASSES[classId] && HERO_CLASSES[classId].heroId === heroId) {
      return HERO_CLASSES[classId];
    }
    const baseId = HERO_BASE_CLASS[heroId] ?? "swordsman";
    return HERO_CLASSES[baseId];
  }
  function getClassChoicesForHero(heroId) {
    const base = HERO_CLASSES[HERO_BASE_CLASS[heroId] ?? "swordsman"];
    const [c1, c2] = base.evolvesTo;
    return [HERO_CLASSES[c1], HERO_CLASSES[c2]];
  }

  // src/data/skills.ts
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
    },
    // ── ARTES SUPREMAS (100% FÚRIA DE JUNO • 0 PA!) ──────────────────────
    egide_aurora: {
      id: "egide_aurora",
      name: "\xC9gide da Aurora",
      icon: "\u2600",
      kind: "damage",
      element: "light",
      isUltimate: true,
      selfCastOnly: true,
      color: "#fde047",
      desc: "Arte Suprema: Explos\xE3o solar em grande cruz que repele inimigos e protege aliados!",
      levels: [
        { pa: 0, minRange: 0, maxRange: 0, dmg: 38, kb: 1, aoe: "cross2", shield: 28, bonusVsFlying: 0.35, summary: "38 Luz AoE++ \u2022 KB 1 \u2022 +28 Esc aliados" },
        { pa: 0, minRange: 0, maxRange: 0, dmg: 46, kb: 2, aoe: "cross2", shield: 36, bonusVsFlying: 0.35, summary: "46 Luz AoE++ \u2022 KB 2 \u2022 +36 Esc aliados" },
        { pa: 0, minRange: 0, maxRange: 0, dmg: 56, kb: 2, aoe: "cross2", shield: 45, bonusVsFlying: 0.4, summary: "56 Luz AoE++ \u2022 KB 2 \u2022 +45 Esc aliados" }
      ]
    },
    tempestade_plumas: {
      id: "tempestade_plumas",
      name: "Tempestade de Plumas",
      icon: "\u2726",
      kind: "damage",
      element: "wind",
      isUltimate: true,
      arcShot: true,
      color: "#6ee7b7",
      desc: "Arte Suprema: Saraivada celeste perfurante de longo alcance com repuls\xE3o dupla!",
      levels: [
        { pa: 0, minRange: 1, maxRange: 6, dmg: 52, kb: 2, aoe: "cross", appliesVulnerable: 2, summary: "52 AoE \u2022 Alc 1\u20136 \u2022 KB 2! + Vuln" },
        { pa: 0, minRange: 1, maxRange: 6, dmg: 62, kb: 2, aoe: "cross", appliesVulnerable: 2, summary: "62 AoE \u2022 Alc 1\u20136 \u2022 KB 2! + Vuln" },
        { pa: 0, minRange: 1, maxRange: 7, dmg: 74, kb: 2, aoe: "cross", appliesVulnerable: 2, summary: "74 AoE \u2022 Alc 1\u20137 \u2022 KB 2! + Vuln" }
      ]
    },
    halito_sol: {
      id: "halito_sol",
      name: "H\xE1lito do Sol",
      icon: "\u2727",
      kind: "heal",
      element: "light",
      isUltimate: true,
      selfCastOnly: true,
      color: "#fef08a",
      desc: "Arte Suprema: Restaura todos os aliados, purifica queimaduras e repele inimigos pr\xF3ximos!",
      levels: [
        { pa: 0, minRange: 0, maxRange: 0, heal: 50, shield: 22, kb: 1, aoe: "global", cleanseBurn: true, summary: "+50 HP + 22 Esc Global + Purifica + KB" },
        { pa: 0, minRange: 0, maxRange: 0, heal: 64, shield: 30, kb: 1, aoe: "global", cleanseBurn: true, summary: "+64 HP + 30 Esc Global + Purifica + KB" },
        { pa: 0, minRange: 0, maxRange: 0, heal: 80, shield: 40, kb: 2, aoe: "global", cleanseBurn: true, summary: "+80 HP + 40 Esc Global + KB 2" }
      ]
    },
    // ── NOVAS ARTES: CAVALEIRO / TEMPLÁRIO / DRUIDA / MONGE ────────────────
    lanca_celeste: {
      id: "lanca_celeste",
      name: "Lan\xE7a Celeste",
      icon: "\u{1F531}",
      kind: "damage",
      element: "light",
      requiresLine: true,
      color: "#7dd3fc",
      desc: "Estocada de longo alcance em linha reta que perfura e empurra o alvo.",
      levels: [
        { pa: 2, minRange: 1, maxRange: 2, dmg: 32, kb: 1, bonusVsFlying: 0.2, summary: "32 Luz \u2022 Alc 1\u20132 \u2022 KB 1" },
        { pa: 2, minRange: 1, maxRange: 2, dmg: 40, kb: 1, bonusVsFlying: 0.25, summary: "40 Luz \u2022 Alc 1\u20132 \u2022 KB 1" },
        { pa: 2, minRange: 1, maxRange: 3, dmg: 48, kb: 2, bonusVsFlying: 0.3, summary: "48 Luz \u2022 Alc 1\u20133 \u2022 KB 2!" }
      ]
    },
    escudo_juizo: {
      id: "escudo_juizo",
      name: "Escudo do Ju\xEDzo",
      icon: "\u26E8",
      kind: "damage",
      element: "light",
      color: "#fbbf24",
      desc: "Golpe esmagador de escudo-torre que empurra e aplica Vulner\xE1vel.",
      levels: [
        { pa: 2, minRange: 1, maxRange: 1, dmg: 28, kb: 1, appliesVulnerable: 2, shield: 14, summary: "28 Luz \u2022 KB 1 + Vuln + 14 Esc" },
        { pa: 2, minRange: 1, maxRange: 1, dmg: 36, kb: 1, appliesVulnerable: 2, shield: 20, summary: "36 Luz \u2022 KB 1 + Vuln + 20 Esc" },
        { pa: 2, minRange: 1, maxRange: 1, dmg: 44, kb: 2, appliesVulnerable: 2, shield: 28, summary: "44 Luz \u2022 KB 2! + 28 Esc" }
      ]
    },
    consagracao: {
      id: "consagracao",
      name: "Consagra\xE7\xE3o Solar",
      icon: "\u271D",
      kind: "damage",
      element: "light",
      color: "#fef08a",
      desc: "Ondas sagradas em cruz que punem inimigos voadores.",
      levels: [
        { pa: 2, minRange: 1, maxRange: 2, dmg: 24, aoe: "cross", bonusVsFlying: 0.3, summary: "24 AoE Luz (+30% Voador)" },
        { pa: 2, minRange: 1, maxRange: 3, dmg: 32, aoe: "cross", bonusVsFlying: 0.3, appliesVulnerable: 1, summary: "32 AoE Luz + Vuln (1t)" },
        { pa: 2, minRange: 1, maxRange: 3, dmg: 40, aoe: "cross", bonusVsFlying: 0.35, appliesVulnerable: 2, summary: "40 AoE Luz + Vuln (2t)" }
      ]
    },
    protecao_real: {
      id: "protecao_real",
      name: "Prote\xE7\xE3o Real",
      icon: "\u269C",
      kind: "buff",
      element: "light",
      selfCastOnly: true,
      color: "#fde68a",
      desc: "Ergue uma muralha sagrada em cruz, dando Escudo e purificando queimaduras.",
      levels: [
        { pa: 1, minRange: 0, maxRange: 0, shield: 30, aoe: "cross", cleanseBurn: true, summary: "+30 Esc em cruz + Purifica" },
        { pa: 1, minRange: 0, maxRange: 0, shield: 42, aoe: "cross", cleanseBurn: true, summary: "+42 Esc em cruz + Purifica" },
        { pa: 1, minRange: 0, maxRange: 0, shield: 52, aoe: "cross", cleanseBurn: true, grantPm: 1, summary: "+52 Esc em cruz + 1 PM" }
      ]
    },
    egide_divina: {
      id: "egide_divina",
      name: "\xC9gide Divina",
      icon: "\u25C8",
      kind: "passive",
      element: "light",
      isPassive: true,
      color: "#fbbf24",
      desc: "Passiva do Templ\xE1rio: barreira sagrada cont\xEDnua e redu\xE7\xE3o de dano elevada.",
      levels: [
        { pa: 0, minRange: 0, maxRange: 0, dmgReductionPct: 18, turnStartShield: 14, summary: "-18% dano \u2022 +14 Esc/turno" },
        { pa: 0, minRange: 0, maxRange: 0, dmgReductionPct: 24, turnStartShield: 20, summary: "-24% dano \u2022 +20 Esc/turno" },
        { pa: 0, minRange: 0, maxRange: 0, dmgReductionPct: 30, turnStartShield: 26, collisionBonusPct: 40, summary: "-30% \u2022 +26 Esc \u2022 +40% Colis\xE3o" }
      ]
    },
    juizo_egide: {
      id: "juizo_egide",
      name: "Ju\xEDzo da \xC9gide",
      icon: "\u26E8",
      kind: "damage",
      element: "light",
      isUltimate: true,
      selfCastOnly: true,
      color: "#f59e0b",
      desc: "Arte Suprema do Templ\xE1rio: explos\xE3o sagrada em grande cruz + escudo aos aliados!",
      levels: [
        { pa: 0, minRange: 0, maxRange: 0, dmg: 42, kb: 1, aoe: "cross2", shield: 45, bonusVsFlying: 0.35, summary: "42 Luz AoE++ \u2022 KB 1 \u2022 +45 Esc aliados" },
        { pa: 0, minRange: 0, maxRange: 0, dmg: 52, kb: 2, aoe: "cross2", shield: 55, bonusVsFlying: 0.4, summary: "52 Luz AoE++ \u2022 KB 2 \u2022 +55 Esc aliados" },
        { pa: 0, minRange: 0, maxRange: 0, dmg: 64, kb: 2, aoe: "cross2", shield: 65, bonusVsFlying: 0.45, summary: "64 Luz AoE++ \u2022 KB 2 \u2022 +65 Esc aliados" }
      ]
    },
    forma_lobo: {
      id: "forma_lobo",
      name: "Forma de Lobo",
      icon: "\u{1F43A}",
      kind: "transform",
      element: "wind",
      selfCastOnly: true,
      color: "#34d399",
      desc: "Transforma-se em Lobo Espiritual (+2 PM, salto \xE1gil e golpes vorazes)!",
      levels: [
        { pa: 1, minRange: 0, maxRange: 0, transformsTo: "wolf", grantPm: 2, summary: "Vira Lobo \u2022 +2 PM + Mordida/Bote" },
        { pa: 1, minRange: 0, maxRange: 0, transformsTo: "wolf", grantPm: 2, shield: 12, summary: "Vira Lobo \u2022 +2 PM + 12 Esc" },
        { pa: 0, minRange: 0, maxRange: 0, transformsTo: "wolf", grantPm: 3, shield: 18, summary: "0 PA! Vira Lobo \u2022 +3 PM + 18 Esc" }
      ]
    },
    forma_urso: {
      id: "forma_urso",
      name: "Forma de Urso",
      icon: "\u{1F43B}",
      kind: "transform",
      element: "physical",
      selfCastOnly: true,
      color: "#d97706",
      desc: "Transforma-se em Urso Guardi\xE3o (+35 Escudo e Patada KB 2 devastadora)!",
      levels: [
        { pa: 1, minRange: 0, maxRange: 0, transformsTo: "bear", shield: 35, summary: "Vira Urso \u2022 +35 Esc + Patada KB 2" },
        { pa: 1, minRange: 0, maxRange: 0, transformsTo: "bear", shield: 48, summary: "Vira Urso \u2022 +48 Esc + Patada KB 2" },
        { pa: 0, minRange: 0, maxRange: 0, transformsTo: "bear", shield: 60, summary: "0 PA! Vira Urso \u2022 +60 Esc + Patada" }
      ]
    },
    forma_humana: {
      id: "forma_humana",
      name: "Forma Humana",
      icon: "\u{1F33F}",
      kind: "transform",
      element: "light",
      selfCastOnly: true,
      color: "#a7f3d0",
      desc: "Retorna \xE0 forma original restaurando HP e liberando magias da natureza.",
      levels: [
        { pa: 0, minRange: 0, maxRange: 0, transformsTo: "human", heal: 18, summary: "0 PA \u2022 Volta + Cura +18 HP" },
        { pa: 0, minRange: 0, maxRange: 0, transformsTo: "human", heal: 28, summary: "0 PA \u2022 Volta + Cura +28 HP" },
        { pa: 0, minRange: 0, maxRange: 0, transformsTo: "human", heal: 38, cleanseBurn: true, summary: "0 PA \u2022 Volta +38 HP + Purifica" }
      ]
    },
    mordida_voraz: {
      id: "mordida_voraz",
      name: "Mordida Voraz",
      icon: "\u{1F9B7}",
      kind: "damage",
      element: "physical",
      color: "#6ee7b7",
      desc: "Forma de Lobo: ataque r\xE1pido e feroz que rasga a defesa do alvo.",
      levels: [
        { pa: 1, minRange: 1, maxRange: 1, dmg: 30, appliesVulnerable: 1, summary: "30 dano \u2022 1 PA + Vuln (1t)" },
        { pa: 1, minRange: 1, maxRange: 1, dmg: 38, appliesVulnerable: 2, summary: "38 dano \u2022 1 PA + Vuln (2t)" },
        { pa: 1, minRange: 1, maxRange: 1, dmg: 46, kb: 1, appliesVulnerable: 2, summary: "46 dano \u2022 KB 1 + Vuln" }
      ]
    },
    bote_lobo: {
      id: "bote_lobo",
      name: "Bote do Lobo",
      icon: "\u{1F43E}",
      kind: "dash",
      element: "wind",
      requiresLine: true,
      color: "#34d399",
      desc: "Forma de Lobo: avan\xE7a em linha reta como um raio e arremessa a presa!",
      levels: [
        { pa: 2, minRange: 2, maxRange: 4, dmg: 34, kb: 1, summary: "34 dano \u2022 Dash 2\u20134 \u2022 KB 1" },
        { pa: 2, minRange: 2, maxRange: 4, dmg: 42, kb: 2, summary: "42 dano \u2022 Dash 2\u20134 \u2022 KB 2!" },
        { pa: 2, minRange: 2, maxRange: 5, dmg: 50, kb: 2, appliesVulnerable: 2, summary: "50 dano \u2022 Dash 2\u20135 \u2022 KB 2!" }
      ]
    },
    patada_sismica: {
      id: "patada_sismica",
      name: "Patada S\xEDsmica",
      icon: "\u{1F43E}",
      kind: "damage",
      element: "physical",
      color: "#f59e0b",
      desc: "Forma de Urso: golpe brutal com impacto duplo \u2014 ideal para Ring-Outs!",
      levels: [
        { pa: 2, minRange: 1, maxRange: 1, dmg: 34, kb: 2, appliesVulnerable: 2, summary: "34 dano \u2022 KB 2! + Vuln (2t)" },
        { pa: 2, minRange: 1, maxRange: 1, dmg: 44, kb: 2, appliesVulnerable: 2, summary: "44 dano \u2022 KB 2! + Vuln (2t)" },
        { pa: 2, minRange: 1, maxRange: 2, dmg: 52, kb: 2, aoe: "cross", summary: "52 AoE cruz \u2022 KB 2!" }
      ]
    },
    rugido_protetor: {
      id: "rugido_protetor",
      name: "Rugido Protetor",
      icon: "\u{1F50A}",
      kind: "buff",
      element: "physical",
      selfCastOnly: true,
      color: "#fbbf24",
      desc: "Forma de Urso: ruge em cruz protegendo aliados e fortalecendo a pele.",
      levels: [
        { pa: 1, minRange: 0, maxRange: 0, shield: 32, aoe: "cross", summary: "+32 Esc em cruz (aliados)" },
        { pa: 1, minRange: 0, maxRange: 0, shield: 44, aoe: "cross", grantPm: 1, summary: "+44 Esc + 1 PM em cruz" },
        { pa: 1, minRange: 0, maxRange: 0, shield: 56, aoe: "cross2", grantPm: 1, summary: "+56 Esc AoE++ + 1 PM" }
      ]
    },
    espinhos_juno: {
      id: "espinhos_juno",
      name: "Espinhos da Aurora",
      icon: "\u{1F335}",
      kind: "damage",
      element: "wind",
      arcShot: true,
      color: "#86efac",
      desc: "Forma Humana: ra\xEDzes e espinhos em cruz que prendem e fragilizam inimigos.",
      levels: [
        { pa: 2, minRange: 2, maxRange: 4, dmg: 24, aoe: "cross", appliesVulnerable: 2, summary: "24 AoE cruz + Vuln (2t)" },
        { pa: 2, minRange: 2, maxRange: 5, dmg: 32, aoe: "cross", appliesVulnerable: 2, summary: "32 AoE cruz + Vuln (2t)" },
        { pa: 2, minRange: 2, maxRange: 5, dmg: 40, aoe: "cross", appliesVulnerable: 2, kb: 1, summary: "40 AoE + Vuln + KB 1!" }
      ]
    },
    vigor_selvagem: {
      id: "vigor_selvagem",
      name: "Vigor Selvagem",
      icon: "\u{1F340}",
      kind: "heal",
      element: "light",
      color: "#4ade80",
      desc: "Cura natural que purifica queimadura e revigora o aliado.",
      levels: [
        { pa: 1, minRange: 0, maxRange: 3, heal: 34, cleanseBurn: true, summary: "+34 HP + Purifica \u2022 Alc 0\u20133" },
        { pa: 1, minRange: 0, maxRange: 4, heal: 46, cleanseBurn: true, shield: 12, summary: "+46 HP + Purifica + 12 Esc" },
        { pa: 1, minRange: 0, maxRange: 4, heal: 58, cleanseBurn: true, grantPm: 1, summary: "+58 HP + Purifica + 1 PM" }
      ]
    },
    instinto_selvagem: {
      id: "instinto_selvagem",
      name: "Instinto Selvagem",
      icon: "\u25C8",
      kind: "passive",
      element: "wind",
      isPassive: true,
      color: "#34d399",
      desc: "Passiva do Druida: regenera HP todo turno e amplia o poder das formas animais.",
      levels: [
        { pa: 0, minRange: 0, maxRange: 0, auraHeal: 8, beastBonusDmgPct: 15, summary: "+8 HP/t \u2022 +15% dano Bestial" },
        { pa: 0, minRange: 0, maxRange: 0, auraHeal: 12, beastBonusDmgPct: 25, summary: "+12 HP/t \u2022 +25% dano Bestial" },
        { pa: 0, minRange: 0, maxRange: 0, auraHeal: 16, beastBonusDmgPct: 35, turnStartShield: 10, summary: "+16 HP/+10 Esc \u2022 +35% Bestial" }
      ]
    },
    furia_fauna: {
      id: "furia_fauna",
      name: "F\xFAria da Fauna",
      icon: "\u{1F43A}",
      kind: "damage",
      element: "wind",
      isUltimate: true,
      selfCastOnly: true,
      color: "#34d399",
      desc: "Arte Suprema do Druida: esp\xEDritos ancestrais em grande cruz com KB 2 e escudo!",
      levels: [
        { pa: 0, minRange: 0, maxRange: 0, dmg: 46, kb: 2, aoe: "cross2", shield: 35, grantPm: 2, summary: "46 AoE++ \u2022 KB 2! \u2022 +35 Esc + 2 PM" },
        { pa: 0, minRange: 0, maxRange: 0, dmg: 56, kb: 2, aoe: "cross2", shield: 45, grantPm: 2, summary: "56 AoE++ \u2022 KB 2! \u2022 +45 Esc + 2 PM" },
        { pa: 0, minRange: 0, maxRange: 0, dmg: 68, kb: 2, aoe: "cross2", shield: 55, grantPm: 3, summary: "68 AoE++ \u2022 KB 2! \u2022 +55 Esc + 3 PM" }
      ]
    },
    punho_vendaval: {
      id: "punho_vendaval",
      name: "Punho do Vendaval",
      icon: "\u270A",
      kind: "damage",
      element: "physical",
      color: "#fb923c",
      desc: "Golpe marcial veloz (1 PA) que empurra o inimigo.",
      levels: [
        { pa: 1, minRange: 1, maxRange: 1, dmg: 26, kb: 1, summary: "26 dano \u2022 1 PA \u2022 KB 1" },
        { pa: 1, minRange: 1, maxRange: 1, dmg: 34, kb: 1, summary: "34 dano \u2022 1 PA \u2022 KB 1" },
        { pa: 1, minRange: 1, maxRange: 1, dmg: 42, kb: 2, summary: "42 dano \u2022 1 PA \u2022 KB 2!" }
      ]
    },
    palma_espiritual: {
      id: "palma_espiritual",
      name: "Palma Espiritual",
      icon: "\u{1F4A5}",
      kind: "damage",
      element: "light",
      requiresLine: true,
      color: "#fde047",
      desc: "Onda de ki sagrado em linha reta com b\xF4nus contra Voadores e empurr\xE3o duplo!",
      levels: [
        { pa: 2, minRange: 1, maxRange: 2, dmg: 32, kb: 2, bonusVsFlying: 0.25, appliesVulnerable: 2, summary: "32 Luz \u2022 KB 2! + Vuln" },
        { pa: 2, minRange: 1, maxRange: 3, dmg: 40, kb: 2, bonusVsFlying: 0.3, appliesVulnerable: 2, summary: "40 Luz \u2022 Alc 1\u20133 \u2022 KB 2!" },
        { pa: 2, minRange: 1, maxRange: 3, dmg: 50, kb: 2, bonusVsFlying: 0.35, appliesVulnerable: 2, summary: "50 Luz (+35%) \u2022 KB 2!" }
      ]
    },
    passo_relampago: {
      id: "passo_relampago",
      name: "Passo Rel\xE2mpago",
      icon: "\u21B7",
      kind: "leap",
      element: "light",
      color: "#fef08a",
      desc: "Salta instantaneamente at\xE9 3 tiles para flanquear pelas costas!",
      levels: [
        { pa: 1, minRange: 1, maxRange: 3, summary: "Salta at\xE9 3 tiles (1 PA)" },
        { pa: 1, minRange: 1, maxRange: 3, grantPm: 1, summary: "Salta 3 + 1 PM" },
        { pa: 1, minRange: 1, maxRange: 4, shield: 18, grantPm: 1, summary: "Salta 4 + 18 Esc + 1 PM" }
      ]
    },
    meditacao_solar: {
      id: "meditacao_solar",
      name: "Medita\xE7\xE3o Solar",
      icon: "\u{1F9D8}",
      kind: "buff",
      element: "light",
      selfCastOnly: true,
      color: "#fde68a",
      desc: "Concentra o ki recuperando HP, Escudo e movimento extra.",
      levels: [
        { pa: 1, minRange: 0, maxRange: 0, heal: 22, shield: 20, grantPm: 1, summary: "+22 HP + 20 Esc + 1 PM" },
        { pa: 1, minRange: 0, maxRange: 0, heal: 32, shield: 28, grantPm: 1, cleanseBurn: true, summary: "+32 HP + 28 Esc + Purifica" },
        { pa: 1, minRange: 0, maxRange: 0, heal: 42, shield: 36, grantPm: 2, cleanseBurn: true, summary: "+42 HP + 36 Esc + 2 PM" }
      ]
    },
    punho_zen: {
      id: "punho_zen",
      name: "Punho Zen",
      icon: "\u25C8",
      kind: "passive",
      element: "light",
      isPassive: true,
      color: "#fb923c",
      desc: "Passiva do Monge: potencializa golpes de flanco/costas e regenera ki.",
      levels: [
        { pa: 0, minRange: 0, maxRange: 0, extraBackstabPct: 20, turnStartShield: 10, summary: "+20% Costas \u2022 +10 Esc/turno" },
        { pa: 0, minRange: 0, maxRange: 0, extraBackstabPct: 30, turnStartShield: 16, summary: "+30% Costas \u2022 +16 Esc/turno" },
        { pa: 0, minRange: 0, maxRange: 0, extraBackstabPct: 40, turnStartShield: 22, collisionBonusPct: 45, summary: "+40% Costas \u2022 +45% Colis\xE3o" }
      ]
    },
    cem_sois: {
      id: "cem_sois",
      name: "F\xFAria dos Cem S\xF3is",
      icon: "\u2600",
      kind: "damage",
      element: "light",
      isUltimate: true,
      selfCastOnly: true,
      color: "#fb923c",
      desc: "Arte Suprema do Monge: rajada sagrada em grande cruz com KB 2 explosivo!",
      levels: [
        { pa: 0, minRange: 0, maxRange: 0, dmg: 54, kb: 2, aoe: "cross2", bonusVsFlying: 0.3, summary: "54 Luz AoE++ \u2022 KB 2!" },
        { pa: 0, minRange: 0, maxRange: 0, dmg: 64, kb: 2, aoe: "cross2", bonusVsFlying: 0.35, summary: "64 Luz AoE++ \u2022 KB 2!" },
        { pa: 0, minRange: 0, maxRange: 0, dmg: 76, kb: 2, aoe: "cross2", bonusVsFlying: 0.4, summary: "76 Luz AoE++ \u2022 KB 2!" }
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
      isUltimate: Boolean(def.isUltimate),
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
      transformsTo: spec.transformsTo,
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
    const lvl = unit.skillLevels[skillId] ?? (def.isUltimate || unit.team === "enemy" ? 1 : 0);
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
    if (sk.aoe === "global") {
      return getAllStageTiles(state.stage, state.elevMap).map(
        (t) => refOf(t.x, t.y, t.layerId || void 0)
      );
    }
    if (sk.aoe === "cross2") {
      const out = [];
      const seen = /* @__PURE__ */ new Set();
      const all = getAllStageTiles(state.stage, state.elevMap);
      for (const t of all) {
        if (distM(target.x, target.y, t.x, t.y) <= 2) {
          const lid = t.layerId || void 0;
          const k = tileKey(t.x, t.y, lid);
          if (!seen.has(k)) {
            seen.add(k);
            out.push(refOf(t.x, t.y, lid));
          }
        }
      }
      return out;
    }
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
    const monkPass = getPassiveSpec(caster, "punho_zen");
    if (facing.tag === "backstab" && monkPass?.extraBackstabPct) {
      facingModPct += monkPass.extraBackstabPct;
    }
    const druidPass = getPassiveSpec(caster, "instinto_selvagem");
    const beastBonusPct = (caster.druidForm === "wolf" || caster.druidForm === "bear") && druidPass?.beastBonusDmgPct ? druidPass.beastBonusDmgPct : 0;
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
    const mult = 1 + (elevModPct + facingModPct + flyingBonusPct + vulnPct + beastBonusPct) / 100;
    const targetKnightPass = getPassiveSpec(target, "baluarte_juno");
    const targetTemplarPass = getPassiveSpec(target, "egide_divina");
    const bestDmgRed = Math.max(targetKnightPass?.dmgReductionPct ?? 0, targetTemplarPass?.dmgReductionPct ?? 0);
    const redMult = bestDmgRed > 0 ? 1 - bestDmgRed / 100 : 1;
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
    const templarPass = caster ? getPassiveSpec(caster, "egide_divina") : null;
    const monkPass = caster ? getPassiveSpec(caster, "punho_zen") : null;
    const bestCollPct = Math.max(
      knightPass?.collisionBonusPct ?? 0,
      templarPass?.collisionBonusPct ?? 0,
      monkPass?.collisionBonusPct ?? 0
    );
    const collBonusMult = bestCollPct > 0 ? 1 + bestCollPct / 100 : 1;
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
  function computeChainBarrelPreview(state, initialBarrels) {
    const visitedBarrels = /* @__PURE__ */ new Set();
    const chainBarrelTiles = [];
    const blastSeen = /* @__PURE__ */ new Set();
    const chainBlastTiles = [];
    const dmgByUnit = /* @__PURE__ */ new Map();
    const queue = [...initialBarrels];
    while (queue.length > 0) {
      const cur = queue.shift();
      const tile = getTileAt(state, cur.x, cur.y, cur.layerId);
      const ref = {
        x: cur.x,
        y: cur.y,
        layerId: (tile?.layerId ?? cur.layerId) || void 0
      };
      const bKey = tileKey(ref.x, ref.y, ref.layerId);
      if (visitedBarrels.has(bKey)) continue;
      if (getProp(state, ref.x, ref.y, ref.layerId) !== "barrel-explosive") continue;
      visitedBarrels.add(bKey);
      chainBarrelTiles.push(ref);
      const blast = [ref];
      for (const n of getCrossNeighbors(state, ref)) {
        const nt = pickStepTile(state, n.x, n.y, tile?.elev ?? 0, ref.layerId);
        if (nt) blast.push({ x: nt.x, y: nt.y, layerId: nt.layerId || void 0 });
      }
      for (const bt of blast) {
        const btKey = tileKey(bt.x, bt.y, bt.layerId);
        if (!blastSeen.has(btKey)) {
          blastSeen.add(btKey);
          chainBlastTiles.push(bt);
        }
        const bProp = getProp(state, bt.x, bt.y, bt.layerId);
        if (bProp === "barrel-explosive" && !visitedBarrels.has(btKey)) {
          queue.push(bt);
        }
        const hitUnit = getUnitAt(state, bt.x, bt.y, bt.layerId);
        if (hitUnit) {
          const prev = dmgByUnit.get(hitUnit.id);
          if (prev) {
            prev.dmg += 28;
          } else {
            dmgByUnit.set(hitUnit.id, {
              unitId: hitUnit.id,
              dmg: 28,
              at: { x: hitUnit.x, y: hitUnit.y, layerId: hitUnit.layerId }
            });
          }
        }
      }
    }
    return {
      chainBarrelTiles,
      chainBlastTiles,
      chainHitTargets: Array.from(dmgByUnit.values())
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
    if (caster.pa < sk.pa && !sk.isUltimate) {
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
    if (sk.isUltimate && state.fury < 100) {
      return {
        valid: false,
        reason: "F\xFAria insuficiente",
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
    const directBarrels = affectedTiles.filter((t) => getProp(state, t.x, t.y, t.layerId) === "barrel-explosive");
    const knockbacks = [];
    if (sk.kb) {
      for (const c of affectedTiles) {
        const u = getUnitAt(state, c.x, c.y, c.layerId);
        if (!u || u.id === caster.id || u.team === caster.team) continue;
        knockbacks.push(predictKnockback(state, fromCoord, u, sk.kb, caster));
      }
    }
    const kbBarrels = knockbacks.filter((k) => k.outcome === "barrel-boom").map((k) => k.to);
    const allStartBarrels = [...directBarrels, ...kbBarrels];
    const chainPreview = allStartBarrels.length > 0 ? computeChainBarrelPreview(state, allStartBarrels) : null;
    const triggersBarrel = directBarrels.length > 0 || kbBarrels.length > 0;
    const chainExtras = chainPreview ? {
      chainBarrelTiles: chainPreview.chainBarrelTiles,
      chainBlastTiles: chainPreview.chainBlastTiles,
      chainHitTargets: chainPreview.chainHitTargets
    } : {};
    if (sk.kind === "damage" || sk.kind === "dash") {
      if (sk.isUltimate && sk.selfCastOnly) {
        return {
          valid: true,
          affectedTiles,
          dmg: sk.dmg,
          shield: sk.shield,
          elevModPct: 0,
          facingTag: "frontal",
          facingModPct: 0,
          lightBonus: Boolean(sk.bonusVsFlying),
          knockbacks,
          triggersBarrel,
          ...chainExtras
        };
      }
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
          triggersBarrel,
          ...chainExtras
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
        triggersBarrel,
        ...chainExtras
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
    if (sk.kind === "transform") {
      return {
        valid: true,
        affectedTiles: [affectedTiles[0] ?? targetCoord],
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
        aiRole: DEFAULT_HERO_AI_ROLES[heroId] ?? "tactical",
        classId: HERO_BASE_CLASS[heroId]
      };
    }
    return {
      version: 1,
      completedStages: [],
      bestRanks: {},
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
          aiRole: saved.aiRole && VALID_AI_ROLES.has(saved.aiRole) ? saved.aiRole : DEFAULT_HERO_AI_ROLES[heroId] ?? "tactical",
          classId: saved.classId && HERO_CLASSES[saved.classId]?.heroId === heroId ? saved.classId : HERO_BASE_CLASS[heroId]
        };
        if (saved.skills && typeof saved.skills === "object") {
          for (const [skId, lvl] of Object.entries(saved.skills)) {
            if (typeof lvl === "number") {
              base.heroes[heroId].skills[skId] = Math.max(0, Math.min(MAX_SKILL_LEVEL, Math.floor(lvl)));
            }
          }
        }
      }
      base.completedStages = Array.isArray(parsed.completedStages) ? [...parsed.completedStages] : [];
      base.bestRanks = parsed.bestRanks && typeof parsed.bestRanks === "object" ? { ...parsed.bestRanks } : {};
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
    const cur = hp.skills[skillId] ?? 0;
    if (cur >= MAX_SKILL_LEVEL) return false;
    hp.skills[skillId] = cur + 1;
    hp.skillPoints--;
    persistSave(save);
    return true;
  }
  function canHeroEvolve(save, heroId) {
    const hp = save.heroes[heroId];
    if (!hp) return false;
    const curClass = HERO_CLASSES[hp.classId ?? HERO_BASE_CLASS[heroId]];
    if (!curClass || curClass.tier >= 2) return false;
    return hp.level >= DEMO_EVOLUTION_LEVEL;
  }
  function evolveHeroClass(save, heroId, nextClassId) {
    const hp = save.heroes[heroId];
    const nextDef = HERO_CLASSES[nextClassId];
    if (!hp || !nextDef || nextDef.heroId !== heroId || nextDef.tier !== 2) return false;
    if (hp.level < DEMO_EVOLUTION_LEVEL) return false;
    hp.classId = nextClassId;
    const wasTier1 = HERO_CLASSES[HERO_BASE_CLASS[heroId]]?.id === nextDef.parentClassId && !nextDef.skills.some((sid) => (hp.skills[sid] ?? 0) >= 1 && !INITIAL_HERO_SKILLS[heroId]?.[sid]);
    nextDef.skills.forEach((sid, idx) => {
      if ((hp.skills[sid] ?? 0) === 0 && idx < 2) hp.skills[sid] = 1;
    });
    if ((hp.skills[nextDef.passiveId] ?? 0) === 0) hp.skills[nextDef.passiveId] = 1;
    if (wasTier1 && nextClassId !== "knight" && nextClassId !== "hunter" && nextClassId !== "priestess") {
      hp.skillPoints += 1;
    }
    persistSave(save);
    return true;
  }
  var RANK_ORDER = { B: 1, A: 2, S: 3 };
  function recordStageRank(save, stageId, rank) {
    if (!save.bestRanks) save.bestRanks = {};
    const prev = save.bestRanks[stageId];
    if (!prev || RANK_ORDER[rank] > RANK_ORDER[prev]) {
      save.bestRanks[stageId] = rank;
      persistSave(save);
    }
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

  // src/core/ranks.ts
  function computeBattleRank(state) {
    const heroes = state.units.filter((u) => u.team === "hero");
    const totalHeroes = Math.max(1, heroes.length);
    const survivingHeroes = heroes.filter((u) => u.alive && !u.falling).length;
    const fallenHeroes = totalHeroes - survivingHeroes;
    const turnLimit = Math.max(1, state.stage.turnLimit);
    const turnsSaved = turnLimit - state.turnNumber;
    let rawScore = 100;
    if (turnsSaved >= 0) {
      rawScore += Math.min(36, turnsSaved * 6);
    } else {
      rawScore += Math.max(-70, turnsSaved * 14);
    }
    if (fallenHeroes === 0) {
      rawScore += 25;
    } else {
      rawScore -= fallenHeroes * 18;
    }
    rawScore += state.fallKills * 22;
    rawScore += state.barrelExplosions * 14;
    rawScore += state.backstabsCount * 10;
    rawScore += state.ultimatesUsed * 16;
    rawScore += Math.min(28, Math.floor(state.collisionDamageTotal / 14) * 7);
    if (state.winner === "enemy") {
      const score2 = Math.max(0, Math.round(rawScore - 60));
      const defeatBadges = pickHighlights(state, survivingHeroes, totalHeroes, fallenHeroes, turnLimit, true);
      return {
        rank: "B",
        score: score2,
        label: "Reagrupar e Avan\xE7ar",
        highlights: defeatBadges
      };
    }
    const score = Math.max(0, Math.round(rawScore));
    let rank;
    let label;
    if (score >= 165) {
      rank = "S";
      label = score >= 200 ? "Lenda de Juno" : "Mestre de Juno";
    } else if (score >= 110) {
      rank = "A";
      label = "Estrategista Celeste";
    } else {
      rank = "B";
      label = score >= 70 ? "Vit\xF3ria Honrosa" : "Triunfo Resiliente";
    }
    const highlights = pickHighlights(state, survivingHeroes, totalHeroes, fallenHeroes, turnLimit, false);
    return { rank, score, label, highlights };
  }
  function pickHighlights(state, survivingHeroes, totalHeroes, fallenHeroes, turnLimit, isDefeat) {
    const candidates = [];
    if (state.fallKills > 0) {
      candidates.push({
        text: state.fallKills > 1 ? `Ring-Out x${state.fallKills}` : "Ring-Out",
        priority: 100 + state.fallKills * 5
      });
    }
    if (!isDefeat && fallenHeroes === 0 && survivingHeroes > 0) {
      candidates.push({ text: "Sem Baixas", priority: 95 });
    }
    if (state.ultimatesUsed > 0) {
      candidates.push({
        text: state.ultimatesUsed > 1 ? `F\xFAria de Juno x${state.ultimatesUsed}` : "F\xFAria de Juno",
        priority: 90 + state.ultimatesUsed * 3
      });
    }
    if (state.barrelExplosions > 0) {
      candidates.push({
        text: state.barrelExplosions > 1 ? `Mestre dos Barris x${state.barrelExplosions}` : "Mestre dos Barris",
        priority: 85 + state.barrelExplosions * 2
      });
    }
    if (state.backstabsCount > 0) {
      candidates.push({
        text: state.backstabsCount > 1 ? `Emboscada x${state.backstabsCount}` : "Ataque pelas Costas",
        priority: 80 + state.backstabsCount * 2
      });
    }
    if (state.collisionDamageTotal >= 14) {
      candidates.push({
        text: `Impacto Bruto (${state.collisionDamageTotal})`,
        priority: 75
      });
    }
    if (!isDefeat && state.turnNumber <= Math.ceil(turnLimit * 0.6)) {
      candidates.push({ text: "Ritmo Rel\xE2mpago", priority: 72 });
    } else if (!isDefeat && state.turnNumber <= turnLimit) {
      candidates.push({ text: "No Limite Certo", priority: 45 });
    }
    candidates.sort((a, b) => b.priority - a.priority);
    const picked = candidates.slice(0, 3).map((c) => c.text);
    if (picked.length < 2) {
      if (!picked.includes(`Turnos: ${state.turnNumber}/${turnLimit}`)) {
        picked.push(`Turnos: ${state.turnNumber}/${turnLimit}`);
      }
    }
    if (picked.length < 2) {
      picked.push(
        isDefeat ? "Esp\xEDrito Indom\xE1vel" : `${survivingHeroes}/${totalHeroes} Her\xF3is de P\xE9`
      );
    }
    return picked;
  }

  // src/core/combat.ts
  function createInitialState(stage, save) {
    if (stage.layers && stage.layers.length > 0) {
      syncElevMapFromLayers(stage);
    }
    const units = stage.spawns.map((s) => {
      const heroProg = s.team === "hero" ? save?.heroes[s.id] : void 0;
      const classDef = s.team === "hero" && HERO_BASE_CLASS[s.id] ? getHeroClassDef(s.id, heroProg?.classId) : null;
      const level = heroProg?.level ?? s.lvl;
      const hpBonus = heroProg ? Math.max(0, level - 1) * 10 : 0;
      const skillLevels = {};
      if (s.team === "hero" && heroProg) {
        for (const [sid, sl] of Object.entries(heroProg.skills)) {
          skillLevels[sid] = sl;
        }
        if (classDef) {
          const unlockedInClass = classDef.skills.filter((sid) => (skillLevels[sid] ?? 0) >= 1);
          if (unlockedInClass.length === 0) {
            classDef.skills.slice(0, 2).forEach((sid) => {
              skillLevels[sid] = 1;
            });
          }
          if (classDef.passiveId && skillLevels[classDef.passiveId] === void 0) {
            skillLevels[classDef.passiveId] = 0;
          }
        }
      } else {
        for (const sid of s.skills) skillLevels[sid] = 1;
        if (s.passiveId) skillLevels[s.passiveId] = 1;
      }
      const baseSkillsPool = classDef ? classDef.skills : s.skills;
      const activeSkills = baseSkillsPool.filter((sid) => (skillLevels[sid] ?? 0) >= 1);
      const passiveId = classDef ? classDef.passiveId : s.passiveId;
      const defaultUltMap = {
        h1: "egide_aurora",
        h2: "tempestade_plumas",
        h3: "halito_sol"
      };
      const ultimateId = classDef?.ultimateId ?? s.ultimateId ?? (s.team === "hero" ? defaultUltMap[s.id] : void 0);
      if (ultimateId && !skillLevels[ultimateId]) skillLevels[ultimateId] = 1;
      const spawnTile = resolveStageTile(stage, s.x, s.y, s.layerId);
      const resolvedLayerId = spawnTile?.layerId || void 0;
      const maxHp = s.maxHp + hpBonus + (classDef?.bonusHp ?? 0);
      const maxPm = s.maxPm + (classDef?.bonusPm ?? 0);
      const spd = s.spd + (classDef?.bonusSpd ?? 0);
      const jump = s.jump + (classDef?.bonusJump ?? 0);
      return {
        id: s.id,
        name: classDef ? classDef.name : s.name,
        lvl: level,
        xp: heroProg?.xp ?? 0,
        team: s.team,
        role: classDef ? classDef.role : s.role,
        emblem: classDef ? classDef.emblem : s.emblem,
        emblemBg: classDef ? classDef.emblemBg : s.emblemBg,
        sprite: classDef ? classDef.sprite : s.sprite,
        x: s.x,
        y: s.y,
        layerId: resolvedLayerId,
        facing: s.facing,
        hp: maxHp,
        maxHp,
        pa: s.maxPa,
        maxPa: s.maxPa,
        pm: maxPm,
        maxPm,
        spd,
        jump,
        flying: s.flying,
        isBoss: s.isBoss,
        aiRole: s.team === "hero" ? heroProg?.aiRole ?? DEFAULT_HERO_AI_ROLES[s.id] ?? "tactical" : void 0,
        skills: activeSkills,
        passiveId,
        ultimateId,
        classId: classDef?.id,
        druidForm: classDef?.id === "druid" ? "human" : void 0,
        baseSkills: classDef?.id === "druid" ? [...activeSkills] : void 0,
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
      fury: 35,
      // Start demo at 35% so 2-3 bold tactical plays unlock the first Ultimate!
      ultimatesUsed: 0,
      backstabsCount: 0,
      xpEarnedThisBattle: {},
      levelsGainedThisBattle: {},
      undoStack: [],
      ended: false,
      winner: null
    };
  }
  function addFury(state, amount, events, reason) {
    if (amount <= 0 || state.ended) return;
    const prev = state.fury;
    state.fury = Math.min(100, prev + Math.round(amount));
    const delta = state.fury - prev;
    if (delta > 0) {
      events.push({
        type: "fury",
        amount: delta,
        total: state.fury,
        ready: prev < 100 && state.fury >= 100,
        reason
      });
    }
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
    if (dmg > 0 && target.team === "hero") {
      addFury(state, 7, events, "dano");
    }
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
      if (save) {
        if (!save.completedStages.includes(state.stage.id)) {
          save.completedStages.push(state.stage.id);
        }
        const rankRes = computeBattleRank(state);
        recordStageRank(save, state.stage.id, rankRes.rank);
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
      events.push({ type: "passive-trigger", unitId: u.id, name: "Baluarte de Juno", label: `+${knightPass.turnStartShield} Esc`, at: { x: u.x, y: u.y, layerId: u.layerId } });
    }
    const templarPass = getPassiveSpec(u, "egide_divina");
    if (templarPass?.turnStartShield) {
      u.statuses.shield += templarPass.turnStartShield;
      events.push({ type: "shield", unitId: u.id, amount: templarPass.turnStartShield, at: { x: u.x, y: u.y, layerId: u.layerId } });
      events.push({ type: "passive-trigger", unitId: u.id, name: "\xC9gide Divina", label: `+${templarPass.turnStartShield} Esc`, at: { x: u.x, y: u.y, layerId: u.layerId } });
    }
    const monkPass = getPassiveSpec(u, "punho_zen");
    if (monkPass?.turnStartShield) {
      u.statuses.shield += monkPass.turnStartShield;
      events.push({ type: "shield", unitId: u.id, amount: monkPass.turnStartShield, at: { x: u.x, y: u.y, layerId: u.layerId } });
      events.push({ type: "passive-trigger", unitId: u.id, name: "Punho Zen", label: `+${monkPass.turnStartShield} Esc`, at: { x: u.x, y: u.y, layerId: u.layerId } });
    }
    const druidPass = getPassiveSpec(u, "instinto_selvagem");
    if (druidPass?.auraHeal || druidPass?.turnStartShield) {
      let triggered = false;
      if (druidPass.auraHeal && u.hp < u.maxHp) {
        const amt = Math.min(druidPass.auraHeal, u.maxHp - u.hp);
        u.hp += amt;
        events.push({ type: "heal", unitId: u.id, amount: amt, at: { x: u.x, y: u.y, layerId: u.layerId } });
        triggered = true;
      }
      if (druidPass.turnStartShield) {
        u.statuses.shield += druidPass.turnStartShield;
        events.push({ type: "shield", unitId: u.id, amount: druidPass.turnStartShield, at: { x: u.x, y: u.y, layerId: u.layerId } });
        triggered = true;
      }
      if (triggered) {
        events.push({ type: "passive-trigger", unitId: u.id, name: "Instinto Selvagem", label: "Regenera\xE7\xE3o", at: { x: u.x, y: u.y, layerId: u.layerId } });
      }
    }
    const auraPass = getPassiveSpec(u, "aura_celestial");
    if (auraPass?.auraHeal) {
      let radiated = false;
      for (const ally of state.units) {
        if (!ally.alive || ally.falling || ally.team !== u.team) continue;
        if (distM(u.x, u.y, ally.x, ally.y) <= 2) {
          if (ally.hp < ally.maxHp) {
            const amt = Math.min(auraPass.auraHeal, ally.maxHp - ally.hp);
            ally.hp += amt;
            events.push({ type: "heal", unitId: ally.id, amount: amt, at: { x: ally.x, y: ally.y, layerId: ally.layerId } });
            radiated = true;
          }
          if (auraPass.auraShield) {
            ally.statuses.shield += auraPass.auraShield;
            events.push({ type: "shield", unitId: ally.id, amount: auraPass.auraShield, at: { x: ally.x, y: ally.y, layerId: ally.layerId } });
            radiated = true;
          }
        }
      }
      if (radiated) {
        events.push({ type: "passive-trigger", unitId: u.id, name: "Aura Celestial", label: "B\xEAn\xE7\xE3o", at: { x: u.x, y: u.y, layerId: u.layerId } });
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
    if (sourceTeam === "hero") addFury(state, 15, events, "barril");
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
      if (sourceTeam === "hero" && target.team === "enemy") {
        addFury(state, 28, events, "ringout");
      }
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
      if (caster && sourceTeam === "hero") {
        addFury(state, 12, events, "colisao");
        grantXp(state, caster, 12, events, save);
      }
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
      if (caster && sourceTeam === "hero") {
        addFury(state, 12, events, "colisao");
        grantXp(state, caster, 12, events, save);
      }
      return false;
    }
    const from = { x: target.x, y: target.y, layerId: target.layerId };
    target.x = pv.to.x;
    target.y = pv.to.y;
    target.layerId = pv.to.layerId;
    if (pv.outcome === "fall-drop") {
      events.push({ type: "push", unitId: target.id, from, to: { ...pv.to }, kind: "drop" });
      applyDamage(state, target, pv.fallDmg, "#fb923c", events, "QUEDA", caster, save);
      if (caster && sourceTeam === "hero") {
        addFury(state, 12, events, "queda");
        grantXp(state, caster, 12, events, save);
      }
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
    const isUlt = Boolean(sk.isUltimate);
    if (isUlt) {
      if (state.fury < 100) return events;
      state.fury = 0;
      state.ultimatesUsed++;
      events.push({ type: "fury", amount: -100, total: 0, ready: false, reason: "ultimate" });
      events.push({ type: "ultimate", casterId: caster.id, skillId: sk.id, name: sk.name, color: sk.color });
    } else {
      if (caster.pa < sk.pa) return events;
      caster.pa -= sk.pa;
    }
    const resolvedTarget = { x: matched.x, y: matched.y, layerId: matched.layerId };
    const casterTile = getUnitTile(state, caster);
    state.undoStack = [];
    if (!sk.selfCastOnly) {
      caster.facing = vecToDir(resolvedTarget.x - caster.x, resolvedTarget.y - caster.y, caster.facing);
    }
    events.push({
      type: "attack",
      casterId: caster.id,
      skillId: sk.id,
      targetCoord: { ...resolvedTarget },
      color: sk.color
    });
    if (sk.kind === "transform" && sk.transformsTo) {
      const nextForm = sk.transformsTo;
      if (!caster.baseSkills) caster.baseSkills = [...caster.skills];
      const formLevel = Math.max(1, sk.level || 1);
      caster.druidForm = nextForm;
      if (nextForm === "wolf") {
        caster.sprite = "druid-wolf";
        caster.skills = ["mordida_voraz", "bote_lobo", "forma_urso", "forma_humana"];
        caster.skillLevels.mordida_voraz = Math.max(caster.skillLevels.mordida_voraz ?? 0, formLevel);
        caster.skillLevels.bote_lobo = Math.max(caster.skillLevels.bote_lobo ?? 0, formLevel);
        caster.skillLevels.forma_humana = Math.max(caster.skillLevels.forma_humana ?? 0, formLevel);
        if ((caster.skillLevels.forma_urso ?? 0) === 0) caster.skillLevels.forma_urso = 1;
      } else if (nextForm === "bear") {
        caster.sprite = "druid-bear";
        caster.skills = ["patada_sismica", "rugido_protetor", "forma_lobo", "forma_humana"];
        caster.skillLevels.patada_sismica = Math.max(caster.skillLevels.patada_sismica ?? 0, formLevel);
        caster.skillLevels.rugido_protetor = Math.max(caster.skillLevels.rugido_protetor ?? 0, formLevel);
        caster.skillLevels.forma_humana = Math.max(caster.skillLevels.forma_humana ?? 0, formLevel);
        if ((caster.skillLevels.forma_lobo ?? 0) === 0) caster.skillLevels.forma_lobo = 1;
      } else {
        caster.sprite = "druid";
        caster.skills = caster.baseSkills.length > 0 ? [...caster.baseSkills] : ["forma_lobo", "forma_urso", "espinhos_juno", "vigor_selvagem"];
      }
      events.push({
        type: "transform",
        unitId: caster.id,
        form: nextForm,
        sprite: caster.sprite,
        at: { x: caster.x, y: caster.y, layerId: caster.layerId }
      });
      if (sk.heal) {
        const amt = Math.min(sk.heal, caster.maxHp - caster.hp);
        caster.hp = Math.min(caster.maxHp, caster.hp + sk.heal);
        events.push({ type: "heal", unitId: caster.id, amount: amt || sk.heal, at: { x: caster.x, y: caster.y, layerId: caster.layerId } });
      }
      if (sk.cleanseBurn && caster.statuses.burn > 0) {
        caster.statuses.burn = 0;
        events.push({ type: "status", unitId: caster.id, status: "cleanse", label: "PURIFICADO", at: { x: caster.x, y: caster.y, layerId: caster.layerId } });
      }
      if (sk.shield) {
        caster.statuses.shield += sk.shield;
        events.push({ type: "shield", unitId: caster.id, amount: sk.shield, at: { x: caster.x, y: caster.y, layerId: caster.layerId } });
      }
      if (sk.grantPm) {
        caster.pm += sk.grantPm;
        events.push({ type: "status", unitId: caster.id, status: "pm", label: `+${sk.grantPm} PM`, at: { x: caster.x, y: caster.y, layerId: caster.layerId } });
      }
      if (caster.team === "hero") addFury(state, 5, events, "metamorfose");
      grantXp(state, caster, 12, events, save);
      return events;
    }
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
      if (acted) {
        if (!isUlt && caster.team === "hero") addFury(state, 6, events, "suporte");
        grantXp(state, caster, isUlt ? 28 : 18, events, save);
      }
      if (sk.kb && sk.aoe === "global") {
        const originRef = { x: caster.x, y: caster.y, layerId: caster.layerId };
        const adjEnemies = state.units.filter(
          (u) => u.alive && !u.falling && u.team !== caster.team && distM(caster.x, caster.y, u.x, u.y) <= 2
        );
        for (const foe of adjEnemies) {
          if (!foe.alive || foe.falling) continue;
          applyKnockback(state, originRef, foe, sk.kb, events, caster.team, /* @__PURE__ */ new Set(), caster, save);
        }
        checkBattleEnd(state, events, save);
      }
      return events;
    }
    const visitedBarrels = /* @__PURE__ */ new Set();
    const knockTargets = [];
    let hitAny = false;
    let bonusFury = 0;
    if ((sk.shield || sk.grantPm) && isUlt) {
      for (const c of affected) {
        const ally = getUnitAt(state, c.x, c.y, c.layerId);
        if (ally && ally.team === caster.team) {
          if (sk.shield) {
            ally.statuses.shield += sk.shield;
            events.push({ type: "shield", unitId: ally.id, amount: sk.shield, at: { x: ally.x, y: ally.y, layerId: ally.layerId } });
          }
          if (sk.grantPm && ally.id === caster.id) {
            ally.pm += sk.grantPm;
            events.push({ type: "status", unitId: ally.id, status: "pm", label: `+${sk.grantPm} PM`, at: { x: ally.x, y: ally.y, layerId: ally.layerId } });
          }
        }
      }
    }
    let triggeredArchPass = false;
    let triggeredMonkPass = false;
    let triggeredDruidPass = false;
    let backstabsInAction = 0;
    for (const c of affected) {
      const target = getUnitAt(state, c.x, c.y, c.layerId);
      if (target && target.id !== caster.id && target.team !== caster.team) {
        hitAny = true;
        const calc = calcSkillDamage(state, caster, target, sk, attackOrigin);
        const tags = [];
        if (calc.elevModPct > 0) {
          tags.push("ALTURA\u2191");
          bonusFury += 5;
          if (getPassiveSpec(caster, "olho_altitude")?.extraElevPct) triggeredArchPass = true;
        }
        if (calc.facingTag === "backstab") {
          tags.push("COSTAS!");
          bonusFury += 10;
          state.backstabsCount++;
          backstabsInAction++;
          if (getPassiveSpec(caster, "punho_zen")?.extraBackstabPct) triggeredMonkPass = true;
          if (getPassiveSpec(caster, "olho_altitude")?.extraBackstabPct) triggeredArchPass = true;
        } else if (calc.facingTag === "flank") {
          tags.push("FLANCO");
          bonusFury += 4;
        }
        if (calc.lightBonus) tags.push("LUZ\u2605");
        if ((caster.druidForm === "wolf" || caster.druidForm === "bear") && getPassiveSpec(caster, "instinto_selvagem")?.beastBonusDmgPct) {
          triggeredDruidPass = true;
        }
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
    if (hitAny) {
      if (!isUlt && caster.team === "hero") addFury(state, 9 + Math.min(18, bonusFury), events, "golpe");
      grantXp(state, caster, isUlt ? 32 : 18, events, save);
    }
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
    if (triggeredArchPass) {
      events.push({ type: "passive-trigger", unitId: caster.id, name: "Olho da Altitude", label: "Vantagem!", at: { x: caster.x, y: caster.y, layerId: caster.layerId } });
    }
    if (triggeredMonkPass) {
      events.push({ type: "passive-trigger", unitId: caster.id, name: "Punho Zen", label: "Golpe Letal!", at: { x: caster.x, y: caster.y, layerId: caster.layerId } });
    }
    if (triggeredDruidPass) {
      events.push({ type: "passive-trigger", unitId: caster.id, name: "Instinto Selvagem", label: "F\xFAria Bestial!", at: { x: caster.x, y: caster.y, layerId: caster.layerId } });
    }
    for (const kt of knockTargets) {
      if (!kt.alive || kt.falling) continue;
      applyKnockback(state, attackOrigin, kt, sk.kb, events, caster.team, visitedBarrels, caster, save);
    }
    const ringoutsInAction = events.filter((e) => e.type === "ringout").length;
    const barrelsInAction = events.filter((e) => e.type === "barrel-explode").length;
    const collisionsInAction = events.filter((e) => e.type === "collision").length;
    const comboAt = { x: resolvedTarget.x, y: resolvedTarget.y, layerId: resolvedTarget.layerId };
    if (ringoutsInAction >= 2) {
      events.push({ type: "combo", label: "RING-OUT DUPLO!", sub: `${ringoutsInAction} inimigos arremessados`, color: "#fb7185", at: comboAt });
    } else if (barrelsInAction >= 2) {
      events.push({ type: "combo", label: "REA\xC7\xC3O EM CADEIA!", sub: `${barrelsInAction} barris detonados`, color: "#fb923c", at: comboAt });
    } else if (collisionsInAction >= 2) {
      events.push({ type: "combo", label: "COMBO DE COLIS\xC3O!", sub: `${collisionsInAction} impactos seguidos`, color: "#fde047", at: comboAt });
    } else if (backstabsInAction >= 1 && (ringoutsInAction >= 1 || collisionsInAction >= 1 || barrelsInAction >= 1)) {
      events.push({ type: "combo", label: "EMBOSCADA PERFEITA!", sub: "Costas + Rea\xE7\xE3o T\xE1tica", color: "#a78bfa", at: comboAt });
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
  function isNearShrine(state, u) {
    const uTile = getUnitTile(state, u);
    if (getProp(state, u.x, u.y, u.layerId) === "shrine") return true;
    return getCrossNeighbors(state, { x: u.x, y: u.y }).some((c) => {
      const nt = pickStepTile(state, c.x, c.y, uTile?.elev ?? 0, u.layerId);
      return nt ? getProp(state, nt.x, nt.y, nt.layerId || void 0) === "shrine" : false;
    });
  }
  function countAlliesInBarrelBlasts(state, origins, team) {
    if (origins.length === 0) return { count: 0, lethalCount: 0 };
    const visitedBarrels = /* @__PURE__ */ new Set();
    const blastKeys = /* @__PURE__ */ new Set();
    const blastTiles = [];
    const queue = [...origins];
    while (queue.length > 0) {
      const cur = queue.shift();
      const found = getLayerProp(state.props, state.stage, cur.x, cur.y, cur.layerId);
      if (!found || found.prop !== "barrel-explosive") continue;
      if (visitedBarrels.has(found.key)) continue;
      visitedBarrels.add(found.key);
      const originTile = getTileAt(state, cur.x, cur.y, cur.layerId);
      const originRef = {
        x: cur.x,
        y: cur.y,
        layerId: (originTile?.layerId ?? cur.layerId) || void 0
      };
      const candidates = [originRef];
      for (const n of getCrossNeighbors(state, originRef)) {
        const nt = pickStepTile(state, n.x, n.y, originTile?.elev ?? 0, originRef.layerId);
        if (nt) candidates.push({ x: nt.x, y: nt.y, layerId: nt.layerId || void 0 });
      }
      for (const tile of candidates) {
        const k = tileKey(tile.x, tile.y, tile.layerId);
        if (!blastKeys.has(k)) {
          blastKeys.add(k);
          blastTiles.push(tile);
        }
        const nextProp = getLayerProp(state.props, state.stage, tile.x, tile.y, tile.layerId);
        if (nextProp?.prop === "barrel-explosive" && !visitedBarrels.has(nextProp.key)) {
          queue.push(tile);
        }
      }
    }
    let count = 0;
    let lethalCount = 0;
    for (const tile of blastTiles) {
      const occ = getUnitAt(state, tile.x, tile.y, tile.layerId);
      if (occ && occ.team === team) {
        count++;
        if (occ.hp - occ.statuses.shield <= 28) lethalCount++;
      }
    }
    return { count, lethalCount };
  }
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
    if (u.team === "hero" && state.fury >= 100 && u.ultimateId) {
      const ult = getUnitSkill(u, u.ultimateId, skillsMap);
      if (ult && !ult.isPassive && !skillList.some((s) => s.id === ult.id)) {
        skillList.push(ult);
      }
    }
    const isRangedUnit = skillList.some((s) => s.kind === "damage" && !s.isUltimate && s.maxRange >= 3);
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
      const shrineScore = u.hp < u.maxHp * 0.85 && isNearShrine(state, u) ? 8 + (1 - u.hp / u.maxHp) * 14 : 0;
      const basePosScore = myElev * w.elevWeight + distScore + allyScore + shrineScore;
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
          if (sk.isUltimate && sk.kind === "heal" && sk.aoe === "global") {
            const teamUnits = [u, ...allies];
            let woundedCount = 0;
            let criticalCount = 0;
            let burningCount = 0;
            let totalHealValue = 0;
            for (const a of teamUnits) {
              const missing = a.maxHp - a.hp;
              if (a.hp < a.maxHp * 0.85) woundedCount++;
              if (a.hp < a.maxHp * 0.55) criticalCount++;
              if (sk.cleanseBurn && a.statuses.burn > 0) burningCount++;
              totalHealValue += Math.min(missing, sk.heal ?? 0);
            }
            let ultRingouts = 0;
            let ultRepelScore = 0;
            const barrelOrigins = [];
            const adjFoes = sk.kb ? foes.filter((f) => distM(u.x, u.y, f.x, f.y) <= 2) : [];
            if (sk.kb && adjFoes.length > 0) {
              const originRef = { x: u.x, y: u.y, layerId: u.layerId };
              for (const f of adjFoes) {
                const kb = predictKnockback(state, originRef, f, sk.kb, u);
                if (kb.outcome === "ringout") {
                  ultRingouts++;
                  ultRepelScore += w.ringoutBonus;
                } else if (kb.outcome === "barrel-boom") {
                  barrelOrigins.push(kb.to);
                } else if (kb.outcome === "collision-unit" || kb.outcome === "collision-prop") {
                  ultRepelScore += 26 + w.peelKbBonus;
                } else if (kb.outcome === "fall-drop") {
                  ultRepelScore += 28 + w.peelKbBonus;
                } else if (kb.outcome === "slide" && woundedCount > 0) {
                  ultRepelScore += 10 + w.peelKbBonus;
                }
              }
            }
            const barrelAllies = countAlliesInBarrelBlasts(state, barrelOrigins, u.team);
            if (barrelAllies.count > 0) {
              ultRepelScore -= barrelAllies.count * 125 + barrelAllies.lethalCount * 55;
            } else if (barrelOrigins.length > 0) {
              ultRepelScore += 78 * barrelOrigins.length;
            }
            const highValueHeal = criticalCount >= 1 || woundedCount >= 2 || burningCount >= 1 || totalHealValue >= 55;
            const highValueRepel = ultRingouts >= 1 || adjFoes.length >= 2 && woundedCount >= 1;
            if (!highValueHeal && !highValueRepel) continue;
            score += totalHealValue * 1.45 + criticalCount * 65 + burningCount * 35 + allies.length * 10 + ultRepelScore + 45;
          } else if (sk.kind === "heal") {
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
            let enemiesHit = 0;
            let kills = 0;
            let hitBoss = false;
            let shieldedTeammates = 0;
            let hasWoundedShieldedAlly = false;
            let ringouts = 0;
            for (const tile of pv.affectedTiles) {
              const occ = getUnitAt(state, tile.x, tile.y, tile.layerId);
              if (!occ) continue;
              if (occ.team !== u.team) {
                hitAnyFoe = true;
                enemiesHit++;
                if (occ.isBoss) hitBoss = true;
                const estDmg = sk.isUltimate ? calcSkillDamage(state, u, occ, sk).dmg : pv.dmg ?? sk.dmg ?? 0;
                score += estDmg * w.dmgMult;
                if (estDmg >= occ.hp) {
                  kills++;
                  score += w.killBonus;
                }
                if (pv.facingTag === "backstab") score += w.backstabBonus;
                if (pv.elevModPct > 0) score += w.highGroundDmgBonus;
                if (pv.lightBonus || sk.isUltimate && sk.bonusVsFlying && occ.flying) score += 14;
              } else if (sk.isUltimate && sk.shield) {
                const isWounded = occ.hp < occ.maxHp * 0.85;
                if (occ.id === u.id) {
                  score += isWounded ? 18 : 6;
                  if (isWounded) hasWoundedShieldedAlly = true;
                } else {
                  shieldedTeammates++;
                  score += isWounded ? 30 : 16;
                  if (isWounded) hasWoundedShieldedAlly = true;
                }
              } else if (!sk.isUltimate) {
                score -= 55;
              }
            }
            const barrelOrigins = [];
            if (pv.triggersBarrel) {
              for (const tile of pv.affectedTiles) {
                if (getProp(state, tile.x, tile.y, tile.layerId) === "barrel-explosive") {
                  barrelOrigins.push(tile);
                }
              }
            }
            for (const kb of pv.knockbacks) {
              if (kb.outcome === "ringout") {
                ringouts++;
                score += w.ringoutBonus;
              } else if (kb.outcome === "barrel-boom") {
                barrelOrigins.push(kb.to);
              } else if (kb.outcome === "collision-unit" || kb.outcome === "collision-prop") {
                score += 26 + w.peelKbBonus;
              } else if (kb.outcome === "fall-drop") {
                score += 28 + w.peelKbBonus;
              } else if (kb.outcome === "slide" && woundedAllyNearby) {
                score += w.peelKbBonus;
              }
            }
            const barrelAllies = countAlliesInBarrelBlasts(state, barrelOrigins, u.team);
            if (barrelAllies.count > 0) {
              score -= barrelAllies.count * 125 + barrelAllies.lethalCount * 55;
            } else {
              if (pv.triggersBarrel) score += w.barrelBonus;
              for (const kb of pv.knockbacks) {
                if (kb.outcome === "barrel-boom") score += 78;
              }
            }
            if (!hitAnyFoe && !pv.triggersBarrel) continue;
            if (sk.isUltimate) {
              const safeBarrel = pv.triggersBarrel && barrelAllies.count === 0;
              const highValueUlt = enemiesHit >= 2 || ringouts >= 1 || safeBarrel || enemiesHit >= 1 && (kills >= 1 || hitBoss || foes.length === 1 || shieldedTeammates >= 2 || shieldedTeammates >= 1 && hasWoundedShieldedAlly);
              if (!highValueUlt) continue;
              score += 55 + Math.max(0, enemiesHit - 1) * 20;
            }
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
    canEvolve(heroId) {
      return canHeroEvolve(this.save, heroId);
    }
    getHeroClass(heroId) {
      return getHeroClassDef(heroId, this.save.heroes[heroId]?.classId);
    }
    evolveClass(heroId, nextClassId) {
      const ok = evolveHeroClass(this.save, heroId, nextClassId);
      if (ok) {
        const unit = this.state.units.find((u) => u.id === heroId);
        const classDef = getHeroClassDef(heroId, nextClassId);
        const prog = this.save.heroes[heroId];
        if (unit && prog) {
          const prevMax = unit.maxHp;
          const hpBonus = Math.max(0, prog.level - 1) * 10;
          const spawn = this.state.stage.spawns.find((s) => s.id === heroId);
          unit.classId = classDef.id;
          unit.name = classDef.name;
          unit.role = classDef.role;
          unit.emblem = classDef.emblem;
          unit.emblemBg = classDef.emblemBg;
          unit.sprite = classDef.sprite;
          unit.passiveId = classDef.passiveId;
          unit.ultimateId = classDef.ultimateId;
          unit.druidForm = classDef.id === "druid" ? "human" : void 0;
          unit.baseSkills = classDef.id === "druid" ? [...classDef.skills] : void 0;
          unit.skillLevels = { ...prog.skills, [classDef.ultimateId]: 1 };
          unit.skills = classDef.skills.filter((sid) => (unit.skillLevels[sid] ?? 0) >= 1);
          if (spawn) {
            unit.maxHp = spawn.maxHp + hpBonus + classDef.bonusHp;
            unit.hp = Math.min(unit.maxHp, unit.hp + Math.max(0, unit.maxHp - prevMax));
            unit.maxPm = spawn.maxPm + classDef.bonusPm;
            unit.pm = Math.max(unit.pm, unit.maxPm);
            unit.spd = spawn.spd + classDef.bonusSpd;
            unit.jump = spawn.jump + classDef.bonusJump;
          }
        }
      }
      return ok;
    }
    setFury(amount) {
      this.state.fury = Math.max(0, Math.min(100, Math.round(amount)));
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
    getActiveUltimate() {
      const u = this.getActive();
      if (!u || !u.ultimateId) return null;
      return getUnitSkill(u, u.ultimateId, this.skills);
    }
    getFury() {
      return this.state.fury;
    }
    canCastUltimate() {
      const u = this.getActive();
      return Boolean(u && u.team === "hero" && u.ultimateId && this.state.fury >= 100 && !this.state.ended);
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

  // src/data/dialogue.ts
  var STAGE_NARRATIVES = {
    "cliff-of-harpies": {
      chapter: "Cap\xEDtulo I",
      title: "Penhasco das Harpias",
      objective: "Derrote a Harpia Rainha e sua revoada",
      lines: [
        {
          speaker: "Espadachim",
          role: "Recruta \u2022 A\xE7o",
          sprite: "swordsman",
          side: "left",
          text: "O vento do abismo corta fundo... Mantenham o broquel firme e empurrem as harpias para a borda!"
        },
        {
          speaker: "Arqueiro",
          role: "Recruta \u2022 Arco",
          sprite: "archer-novice",
          side: "left",
          text: "J\xE1 tomei o plat\xF4 elevado. De l\xE1 de cima, nenhuma asa escapa da minha mira."
        },
        {
          speaker: "Novi\xE7a",
          role: "Recruta \u2022 F\xE9",
          sprite: "acolyte",
          side: "left",
          text: "A luz de Juno brilha sobre o penhasco. Aqueles barris no flanco podem decidir o combate."
        },
        {
          speaker: "Harpia Rainha",
          role: "Mini-Boss \u2022 Voador",
          sprite: "harpy-queen",
          side: "right",
          text: "Invasores tolos! O c\xE9u pertence \xE0 minha coroa \u2014 hoje seus passos acabam no abismo!"
        }
      ]
    },
    "broken-wind-bridge": {
      chapter: "Cap\xEDtulo II",
      title: "Ponte dos Ventos",
      objective: "Atravesse as pontes e ven\xE7a a Soberana Tempestade",
      lines: [
        {
          speaker: "Arqueiro Real",
          role: "Atirador \u2022 Vento",
          sprite: "archer",
          side: "left",
          text: "Tr\xEAs pontes estreitas sobre o vazio... Um tiro bem dado e elas despencam antes de reagir."
        },
        {
          speaker: "Cavaleiro Sagrado",
          role: "Guardi\xE3o \u2022 Luz",
          sprite: "knight",
          side: "left",
          text: "Aten\xE7\xE3o aos barris nas cabeceiras! O estrondo pode varrer toda a vanguarda inimiga."
        },
        {
          speaker: "Sacerdotisa",
          role: "Celeste \u2022 Luz",
          sprite: "priestess",
          side: "left",
          text: "Ou\xE7o trov\xF5es entre as nuvens. A Soberana Tempestade vigia cada passo do outro lado."
        },
        {
          speaker: "Soberana Tempestade",
          role: "Mini-Boss \u2022 Raio",
          sprite: "harpy-storm",
          side: "right",
          text: "Atravessam meus c\xE9us de p\xE9s presos \xE0 terra? Venham \u2014 o raio e o abismo os aguardam!"
        }
      ]
    },
    "shattered-sky-altar": {
      chapter: "Cap\xEDtulo III",
      title: "Altar do C\xE9u Partido",
      objective: "Conquiste o zigurate e derrote a Matriarca Rainha",
      lines: [
        {
          speaker: "Sacerdotisa",
          role: "Celeste \u2022 Luz",
          sprite: "priestess",
          side: "left",
          text: "O crep\xFAsculo arde sobre o Altar de Juno... \xC9 aqui que a tirania das asas termina."
        },
        {
          speaker: "Cavaleiro Sagrado",
          role: "Guardi\xE3o \u2022 Luz",
          sprite: "knight",
          side: "left",
          text: "Tomemos as escadarias degrau por degrau. Nenhuma rajada vai quebrar a nossa forma\xE7\xE3o."
        },
        {
          speaker: "Arqueiro Real",
          role: "Atirador \u2022 Vento",
          sprite: "archer",
          side: "left",
          text: "Barris nas encostas e quedas nos flancos. Um disparo preciso no topo muda o destino de Juno."
        },
        {
          speaker: "Matriarca Rainha",
          role: "BOSS \u2022 Soberana",
          sprite: "harpy-queen",
          side: "right",
          text: "Ousaram escalar o trono do c\xE9u partido? Curvem-se \xE0 borrasca final \u2014 ou despenquem para sempre!"
        }
      ]
    }
  };
  var ULTIMATE_QUOTES = {
    egide_aurora: {
      title: "\xC9gide da Aurora",
      quote: "Pela luz de Juno, nenhum mal cruzar\xE1 meu escudo!",
      accent: "#fde047"
    },
    tempestade_plumas: {
      title: "Tempestade de Plumas",
      quote: "O c\xE9u responde ao arco \u2014 caiam com o vendaval!",
      accent: "#6ee7b7"
    },
    halito_sol: {
      title: "H\xE1lito do Sol",
      quote: "Que a alvorada cure as feridas e varra as sombras!",
      accent: "#fef08a"
    },
    juizo_egide: {
      title: "Ju\xEDzo da \xC9gide",
      quote: "Muralha sagrada de Juno \u2014 que a luz proteja cada aliado!",
      accent: "#f59e0b"
    },
    furia_fauna: {
      title: "F\xFAria da Fauna",
      quote: "Esp\xEDritos da mata, atendam ao chamado da floresta!",
      accent: "#34d399"
    },
    cem_sois: {
      title: "F\xFAria dos Cem S\xF3is",
      quote: "Um cent\xE9simo golpe pela alvorada \u2014 sintam a palma celeste!",
      accent: "#fb923c"
    }
  };

  // src/audio/sfx.ts
  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }
  var SoundEngine = class {
    constructor() {
      __publicField(this, "ctx", null);
      __publicField(this, "dryBus", null);
      __publicField(this, "echoSend", null);
      __publicField(this, "masterGain", null);
      __publicField(this, "noiseBuffer", null);
      __publicField(this, "canPan", false);
      __publicField(this, "muted", false);
    }
    unlock() {
      try {
        if (!this.ctx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (!AC) return;
          this.ctx = new AC();
          this.buildBusGraph(this.ctx);
        }
        if (this.ctx.state === "suspended") {
          this.ctx.resume().catch(() => {
          });
        }
      } catch {
      }
    }
    buildBusGraph(ctx) {
      this.canPan = typeof ctx.createStereoPanner === "function";
      const now = ctx.currentTime;
      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-12, now);
      compressor.knee.setValueAtTime(18, now);
      compressor.ratio.setValueAtTime(5, now);
      compressor.attack.setValueAtTime(5e-3, now);
      compressor.release.setValueAtTime(0.18, now);
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(1, now);
      const dryBus = ctx.createGain();
      dryBus.gain.setValueAtTime(1, now);
      const echoSend = ctx.createGain();
      echoSend.gain.setValueAtTime(0.65, now);
      const delayL = ctx.createDelay(0.5);
      delayL.delayTime.setValueAtTime(0.085, now);
      const delayR = ctx.createDelay(0.5);
      delayR.delayTime.setValueAtTime(0.132, now);
      const dampL = ctx.createBiquadFilter();
      dampL.type = "lowpass";
      dampL.frequency.setValueAtTime(2400, now);
      const dampR = ctx.createBiquadFilter();
      dampR.type = "lowpass";
      dampR.frequency.setValueAtTime(2150, now);
      const fbL = ctx.createGain();
      fbL.gain.setValueAtTime(0.24, now);
      const fbR = ctx.createGain();
      fbR.gain.setValueAtTime(0.22, now);
      const wetL = ctx.createGain();
      wetL.gain.setValueAtTime(0.26, now);
      const wetR = ctx.createGain();
      wetR.gain.setValueAtTime(0.24, now);
      echoSend.connect(delayL);
      echoSend.connect(delayR);
      delayL.connect(dampL);
      delayR.connect(dampR);
      dampL.connect(fbL);
      fbL.connect(delayR);
      dampR.connect(fbR);
      fbR.connect(delayL);
      if (this.canPan) {
        const panL = ctx.createStereoPanner();
        panL.pan.setValueAtTime(-0.55, now);
        const panR = ctx.createStereoPanner();
        panR.pan.setValueAtTime(0.55, now);
        dampL.connect(wetL);
        wetL.connect(panL);
        panL.connect(masterGain);
        dampR.connect(wetR);
        wetR.connect(panR);
        panR.connect(masterGain);
      } else {
        dampL.connect(wetL);
        wetL.connect(masterGain);
        dampR.connect(wetR);
        wetR.connect(masterGain);
      }
      dryBus.connect(masterGain);
      masterGain.connect(compressor);
      compressor.connect(ctx.destination);
      this.dryBus = dryBus;
      this.echoSend = echoSend;
      this.masterGain = masterGain;
      this.noiseBuffer = this.createNoiseBuffer(ctx, 1.5);
    }
    createNoiseBuffer(ctx, seconds) {
      const length = Math.max(1, Math.floor(ctx.sampleRate * seconds));
      const buf = ctx.createBuffer(1, length, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < length; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      return buf;
    }
    isReady() {
      return !this.muted && !!this.ctx && !!this.dryBus && !!this.echoSend && this.ctx.state !== "closed";
    }
    // Random pitch multiplier within ±6% by default so repeated SFX feel alive.
    pitchRand(pct = 0.06) {
      if (pct <= 0) return 1;
      return 1 + (Math.random() * 2 - 1) * pct;
    }
    route(node, pan = 0, send = 0.16) {
      if (!this.ctx || !this.dryBus || !this.echoSend) return;
      let out = node;
      if (this.canPan && pan !== 0) {
        const panner = this.ctx.createStereoPanner();
        panner.pan.setValueAtTime(clamp(pan, -1, 1), this.ctx.currentTime);
        node.connect(panner);
        out = panner;
      }
      out.connect(this.dryBus);
      if (send > 1e-3) {
        const sendGain = this.ctx.createGain();
        sendGain.gain.setValueAtTime(clamp(send, 0, 1), this.ctx.currentTime);
        out.connect(sendGain);
        sendGain.connect(this.echoSend);
      }
    }
    tone(f1, f2, dur, type = "triangle", peak = 0.08, delay = 0, opts = {}) {
      if (!this.isReady() || !this.ctx) return;
      const ctx = this.ctx;
      const safeDur = Math.max(0.015, dur);
      const t = ctx.currentTime + Math.max(0, delay);
      const mult = this.pitchRand(opts.jitter ?? 0.06);
      const startFreq = Math.max(20, f1 * mult);
      const endFreq = Math.max(20, f2 * mult);
      const osc = ctx.createOscillator();
      osc.type = opts.type ?? type;
      osc.frequency.setValueAtTime(startFreq, t);
      if (Math.abs(endFreq - startFreq) > 0.5) {
        osc.frequency.exponentialRampToValueAtTime(endFreq, t + safeDur);
      }
      let head = osc;
      if (opts.filterFreq) {
        const lp = ctx.createBiquadFilter();
        lp.type = "lowpass";
        lp.frequency.setValueAtTime(Math.max(80, opts.filterFreq), t);
        osc.connect(lp);
        head = lp;
      }
      const g = ctx.createGain();
      const atk = Math.min(opts.attack ?? 0.01, safeDur * 0.45);
      g.gain.setValueAtTime(1e-4, t);
      g.gain.linearRampToValueAtTime(Math.max(2e-4, opts.peak ?? peak), t + atk);
      g.gain.exponentialRampToValueAtTime(1e-4, t + safeDur);
      head.connect(g);
      this.route(g, opts.pan ?? 0, opts.send ?? 0.16);
      osc.start(t);
      osc.stop(t + safeDur + 0.03);
    }
    noise(dur = 0.16, peak = 0.08, delay = 0, freqStart = 1200, freqEnd = 260, opts = {}) {
      if (!this.isReady() || !this.ctx || !this.noiseBuffer) return;
      const ctx = this.ctx;
      const safeDur = Math.max(0.02, dur);
      const t = ctx.currentTime + Math.max(0, delay);
      const mult = this.pitchRand(opts.jitter ?? 0.06);
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      src.loop = safeDur > 1.2;
      const filter = ctx.createBiquadFilter();
      filter.type = opts.filterType ?? "bandpass";
      filter.Q.setValueAtTime(opts.q ?? 1.1, t);
      filter.frequency.setValueAtTime(Math.max(40, freqStart * mult), t);
      filter.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd * mult), t + safeDur);
      const g = ctx.createGain();
      const atk = opts.attack ?? 6e-3;
      if (atk > 8e-3) {
        g.gain.setValueAtTime(1e-4, t);
        g.gain.linearRampToValueAtTime(Math.max(2e-4, opts.peak ?? peak), t + Math.min(atk, safeDur * 0.5));
        g.gain.exponentialRampToValueAtTime(1e-4, t + safeDur);
      } else {
        g.gain.setValueAtTime(Math.max(2e-4, opts.peak ?? peak), t);
        g.gain.exponentialRampToValueAtTime(1e-4, t + safeDur);
      }
      src.connect(filter);
      filter.connect(g);
      this.route(g, opts.pan ?? 0, opts.send ?? 0.18);
      const maxOffset = Math.max(0, this.noiseBuffer.duration - Math.min(safeDur, this.noiseBuffer.duration - 0.05));
      src.start(t, Math.random() * maxOffset);
      src.stop(t + safeDur + 0.03);
    }
    // --- Existing Backwards-Compatible SFX (upgraded with stereo room + ±6% variation) ---
    click() {
      this.tone(620, 820, 0.055, "triangle", 0.05, 0, { send: 0.1, jitter: 0.05 });
      this.tone(1240, 980, 0.03, "sine", 0.018, 4e-3, { send: 0.08, jitter: 0.05 });
    }
    rotate() {
      this.tone(320, 480, 0.085, "sine", 0.048, 0, { send: 0.14, pan: (Math.random() - 0.5) * 0.25 });
      this.noise(0.06, 0.018, 0, 1400, 2200, { q: 2, send: 0.1 });
    }
    step() {
      const pan = (Math.random() - 0.5) * 0.22;
      this.noise(0.065, 0.045, 0, 720, 210, { q: 1, pan, send: 0.12 });
      this.tone(160, 92, 0.055, "triangle", 0.038, 0, { pan, send: 0.08 });
    }
    undo() {
      this.tone(480, 320, 0.085, "sine", 0.048, 0, { send: 0.14 });
      this.tone(360, 240, 0.075, "triangle", 0.025, 0.02, { send: 0.14 });
    }
    slash() {
      const pan = (Math.random() - 0.5) * 0.35;
      this.noise(0.12, 0.13, 0, 2400, 320, { q: 0.9, pan, send: 0.22 });
      this.tone(260, 68, 0.14, "sawtooth", 0.072, 0, { filterFreq: 1350, pan, send: 0.2 });
      this.tone(1180, 420, 0.07, "triangle", 0.032, 0.01, { pan, send: 0.24 });
    }
    shieldSlam() {
      this.noise(0.15, 0.15, 0, 960, 150, { q: 0.8, send: 0.28 });
      this.tone(155, 48, 0.2, "square", 0.068, 0, { filterFreq: 680, send: 0.22 });
      this.tone(420, 180, 0.11, "triangle", 0.042, 0.01, { send: 0.25 });
    }
    arrow() {
      const pan = (Math.random() - 0.5) * 0.4;
      this.noise(0.11, 0.09, 0, 2800, 820, { q: 1.5, pan, send: 0.2 });
      this.tone(960, 290, 0.13, "triangle", 0.068, 0, { pan, send: 0.18 });
    }
    solar() {
      this.tone(440, 880, 0.24, "sine", 0.072, 0, { send: 0.38, jitter: 0.03 });
      this.tone(660, 1320, 0.26, "triangle", 0.052, 0.04, { send: 0.42, pan: 0.2, jitter: 0.03 });
      this.noise(0.18, 0.065, 0.02, 2400, 620, { send: 0.36 });
    }
    wind() {
      this.noise(0.3, 0.115, 0, 1200, 260, { q: 1.4, send: 0.34, attack: 0.03 });
      this.tone(390, 145, 0.26, "sine", 0.062, 0, { send: 0.32 });
    }
    heal() {
      const shift = this.pitchRand(0.015);
      this.tone(523 * shift, 659 * shift, 0.2, "sine", 0.068, 0, { send: 0.38, pan: -0.15, jitter: 0 });
      this.tone(659 * shift, 784 * shift, 0.24, "sine", 0.066, 0.07, { send: 0.42, pan: 0.05, jitter: 0 });
      this.tone(784 * shift, 1046 * shift, 0.32, "sine", 0.058, 0.14, { send: 0.48, pan: 0.2, jitter: 0 });
    }
    shield() {
      const shift = this.pitchRand(0.015);
      this.tone(392 * shift, 587 * shift, 0.2, "triangle", 0.066, 0, { send: 0.32, jitter: 0 });
      this.tone(587 * shift, 784 * shift, 0.18, "sine", 0.054, 0.055, { send: 0.36, jitter: 0 });
    }
    collision() {
      this.noise(0.16, 0.14, 0, 620, 110, { q: 0.9, send: 0.26 });
      this.tone(114, 44, 0.2, "sawtooth", 0.082, 0, { filterFreq: 520, send: 0.22 });
    }
    explosion() {
      this.noise(0.46, 0.19, 0, 1020, 82, { filterType: "lowpass", send: 0.42 });
      this.tone(124, 30, 0.46, "sawtooth", 0.115, 0, { filterFreq: 380, send: 0.36 });
      this.tone(240, 52, 0.28, "triangle", 0.078, 0.025, { send: 0.3 });
      this.noise(0.24, 0.1, 0.05, 2200, 320, { pan: 0.25, send: 0.38 });
    }
    fall() {
      this.tone(860, 100, 0.8, "sine", 0.085, 0, { send: 0.32, jitter: 0.04 });
      this.noise(0.28, 0.09, 0.56, 1280, 160, { send: 0.35 });
    }
    ultimate() {
      const shift = this.pitchRand(0.01);
      [392, 523, 659, 784, 1046].forEach((f, i) => {
        this.tone(f * shift, f * 1.015 * shift, 0.36, "triangle", 0.072, i * 0.055, {
          pan: (i - 2) * 0.22,
          send: 0.44,
          jitter: 0
        });
      });
      this.noise(0.34, 0.095, 0.12, 2400, 420, { send: 0.42 });
    }
    turnChime() {
      const shift = this.pitchRand(0.01);
      this.tone(659 * shift, 659 * shift, 0.12, "sine", 0.044, 0, { send: 0.26, pan: -0.1, jitter: 0 });
      this.tone(880 * shift, 880 * shift, 0.16, "sine", 0.04, 0.06, { send: 0.32, pan: 0.1, jitter: 0 });
    }
    victory() {
      const shift = this.pitchRand(0.01);
      [523, 659, 784, 1046, 1318].forEach((n, i) => {
        this.tone(n * shift, n * 1.004 * shift, 0.34, "triangle", 0.075, i * 0.105, {
          pan: (i - 2) * 0.18,
          send: 0.42,
          jitter: 0
        });
      });
    }
    defeat() {
      const shift = this.pitchRand(0.01);
      [392, 349, 311, 220].forEach((n, i) => {
        this.tone(n * shift, n * 0.96 * shift, 0.38, "sawtooth", 0.058, i * 0.155, {
          filterFreq: 860,
          send: 0.4,
          jitter: 0
        });
      });
    }
    // --- New Expressive HD-2D Tactical RPG SFX ---
    hoverTick() {
      const pan = (Math.random() - 0.5) * 0.2;
      this.tone(1180, 1420, 0.028, "sine", 0.024, 0, { send: 0.05, pan, jitter: 0.06 });
    }
    skillOpen() {
      this.tone(440, 660, 0.085, "triangle", 0.042, 0, { send: 0.22, pan: -0.14, jitter: 0.03 });
      this.tone(660, 990, 0.11, "sine", 0.036, 0.038, { send: 0.28, pan: 0.16, jitter: 0.03 });
      this.noise(0.07, 0.024, 0.01, 2600, 1400, { q: 1.8, send: 0.18 });
    }
    critical() {
      this.tone(160, 38, 0.28, "sawtooth", 0.11, 0, { filterFreq: 480, send: 0.28, jitter: 0.03 });
      this.noise(0.18, 0.16, 0, 3600, 420, { q: 0.9, send: 0.42 });
      this.tone(1480, 1120, 0.22, "triangle", 0.068, 0.012, { send: 0.48, pan: -0.25, jitter: 0.02 });
      this.tone(1975, 1680, 0.34, "sine", 0.055, 0.022, { send: 0.56, pan: 0.28, jitter: 0.02 });
    }
    thunder() {
      this.noise(0.14, 0.19, 0, 4200, 680, { q: 0.7, pan: -0.25, send: 0.45 });
      this.noise(1.15, 0.17, 0.04, 420, 65, { filterType: "lowpass", pan: 0.1, send: 0.55, attack: 0.04 });
      this.noise(0.75, 0.11, 0.38, 290, 58, { filterType: "lowpass", pan: -0.35, send: 0.5, attack: 0.08 });
      this.tone(92, 30, 0.72, "sawtooth", 0.095, 0.02, { filterFreq: 190, send: 0.44 });
    }
    windGust() {
      this.noise(0.72, 0.13, 0, 320, 1480, { q: 2.2, pan: -0.45, send: 0.46, attack: 0.16 });
      this.noise(0.68, 0.1, 0.22, 1380, 280, { q: 2.4, pan: 0.45, send: 0.48, attack: 0.12 });
      this.tone(280, 520, 0.45, "sine", 0.028, 0.06, { pan: -0.2, send: 0.42 });
    }
    shrineHeal() {
      const shift = this.pitchRand(0.01);
      const chord = [523, 659, 784, 988, 1175, 1568];
      chord.forEach((f, i) => {
        this.tone(f * shift, f * 1.003 * shift, 0.62 - i * 0.03, "sine", 0.046, i * 0.065, {
          pan: (i / (chord.length - 1) - 0.5) * 0.7,
          send: 0.6,
          attack: 0.04,
          jitter: 0
        });
      });
      this.tone(262 * shift, 523 * shift, 0.72, "triangle", 0.036, 0, { send: 0.52, attack: 0.12, jitter: 0 });
    }
    crateBreak() {
      this.tone(185, 72, 0.12, "triangle", 0.088, 0, { send: 0.18 });
      this.noise(0.11, 0.13, 0, 1500, 340, { q: 1.4, pan: -0.15, send: 0.22 });
      this.noise(0.09, 0.11, 0.045, 2200, 620, { q: 2, pan: 0.25, send: 0.24 });
      this.noise(0.08, 0.085, 0.095, 1850, 480, { q: 2.2, pan: -0.22, send: 0.24 });
      this.tone(420, 210, 0.07, "square", 0.032, 0.035, { filterFreq: 950, pan: 0.2, send: 0.16 });
    }
    furyGain(pct) {
      const norm = clamp(pct > 1 ? pct / 100 : pct, 0, 1);
      const base = 280 + norm * 360;
      this.tone(base, base * 1.48, 0.22, "triangle", 0.042 + norm * 0.032, 0, {
        send: 0.34,
        jitter: 0.02
      });
      this.tone(base * 1.5, base * 2, 0.18, "sine", 0.028 + norm * 0.026, 0.04, {
        send: 0.4,
        jitter: 0.02
      });
    }
    furyReady() {
      const shift = this.pitchRand(8e-3);
      this.tone(147 * shift, 220 * shift, 0.34, "sawtooth", 0.055, 0, { filterFreq: 720, send: 0.34, jitter: 0 });
      [440, 554, 659, 880, 1318].forEach((f, i) => {
        this.tone(f * shift, f * 1.008 * shift, 0.48, i < 2 ? "triangle" : "sine", 0.054, i * 0.042, {
          pan: (i - 2) * 0.22,
          send: 0.52,
          jitter: 0
        });
      });
      this.noise(0.28, 0.075, 0.06, 2600, 900, { q: 1.4, send: 0.44 });
    }
    ultimateCutIn() {
      this.noise(0.24, 0.15, 0, 4600, 380, { q: 1.2, pan: -0.5, send: 0.48 });
      this.tone(135, 34, 0.56, "sawtooth", 0.12, 0.03, { filterFreq: 320, send: 0.4 });
      this.tone(220, 880, 0.28, "triangle", 0.058, 0, { send: 0.46, jitter: 0.01 });
      [523, 659, 784, 1046, 1568].forEach((f, i) => {
        this.tone(f, f * 1.005, 0.68, i % 2 === 0 ? "triangle" : "sine", 0.056, 0.12 + i * 0.025, {
          pan: (i - 2) * 0.26,
          send: 0.62,
          attack: 0.018,
          jitter: 0
        });
      });
    }
    levelUp() {
      const arp = [523, 659, 784, 988, 1046, 1175, 1318, 1568];
      arp.forEach((f, i) => {
        const t = i * 0.068;
        this.tone(f, f * 1.002, i === arp.length - 1 ? 0.85 : 0.36, "triangle", i === arp.length - 1 ? 0.07 : 0.055, t, {
          pan: (i / (arp.length - 1) - 0.5) * 0.72,
          send: 0.5,
          jitter: 0
        });
      });
      [523, 659, 784, 1175].forEach((f) => {
        this.tone(f, f, 0.95, "sine", 0.036, 0.48, { send: 0.58, attack: 0.06, jitter: 0 });
      });
    }
    bossRoar() {
      this.tone(108, 42, 0.92, "sawtooth", 0.105, 0, { filterFreq: 360, send: 0.48, jitter: 0.04 });
      this.tone(116, 46, 0.9, "sawtooth", 0.088, 0.02, { filterFreq: 420, pan: -0.25, send: 0.52, jitter: 0.04 });
      this.tone(72, 28, 1.05, "triangle", 0.11, 0.04, { send: 0.42, jitter: 0.03 });
      this.noise(0.95, 0.16, 0.03, 920, 160, { q: 1.9, pan: 0.12, send: 0.56, attack: 0.09 });
      this.noise(0.75, 0.11, 0.18, 420, 95, { filterType: "lowpass", pan: -0.18, send: 0.55, attack: 0.12 });
    }
    victoryFanfare() {
      const hits = [
        { t: 0, notes: [523, 659, 784], dur: 0.18, peak: 0.056, kick: true },
        { t: 0.15, notes: [587, 740, 880], dur: 0.18, peak: 0.056 },
        { t: 0.3, notes: [659, 784, 988], dur: 0.22, peak: 0.06 },
        { t: 0.5, notes: [784, 988, 1175], dur: 0.38, peak: 0.064, kick: true },
        { t: 0.86, notes: [698, 880, 1046], dur: 0.34, peak: 0.06 },
        { t: 1.18, notes: [784, 1046, 1318, 1568], dur: 1.15, peak: 0.066, kick: true }
      ];
      for (const h of hits) {
        if (h.kick) {
          this.tone(118, 42, 0.24, "sine", 0.095, h.t, { send: 0.3, jitter: 0 });
        }
        h.notes.forEach((f, i) => {
          this.tone(f, f * 1.003, h.dur, i === 0 ? "sawtooth" : "triangle", h.peak * 0.8, h.t, {
            filterFreq: i === 0 ? 1550 : void 0,
            pan: (i - (h.notes.length - 1) / 2) * 0.22,
            send: 0.48,
            jitter: 0
          });
        });
      }
      this.noise(0.32, 0.055, 1.18, 3600, 1200, { q: 1.2, send: 0.56 });
    }
    dialogueBlip() {
      const pan = (Math.random() - 0.5) * 0.12;
      const base = 360 + Math.random() * 60;
      this.tone(base, base * 0.94, 0.038, "triangle", 0.028, 0, {
        send: 0.06,
        pan,
        filterFreq: 1400,
        jitter: 0.06
      });
    }
  };

  // src/audio/music.ts
  function midiToFreq(midi) {
    return 440 * Math.pow(2, (midi - 69) / 12);
  }
  function clamp2(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }
  var TITLE_CHORDS = [
    { root: 41, notes: [53, 60, 64, 67, 69] },
    // Fmaj9
    { root: 41, notes: [53, 62, 67, 71, 76] },
    // G6/F (Lydian lift)
    { root: 40, notes: [52, 59, 62, 67, 71] },
    // Em7
    { root: 45, notes: [57, 60, 64, 67, 71] },
    // Am9
    { root: 38, notes: [50, 57, 60, 64, 65] },
    // Dm9
    { root: 47, notes: [59, 62, 67, 69, 74] },
    // Gadd9/B
    { root: 48, notes: [55, 60, 64, 67, 71] },
    // Cmaj7
    { root: 41, notes: [53, 60, 64, 69, 71] }
    // Fmaj7#11
  ];
  var TITLE_BELLS = [
    { step: 2, midi: 81, durSteps: 6, gain: 0.032 },
    { step: 11, midi: 83, durSteps: 5, gain: 0.03 },
    { step: 20, midi: 79, durSteps: 6, gain: 0.028 },
    { step: 28, midi: 76, durSteps: 4, gain: 0.026 },
    { step: 34, midi: 81, durSteps: 6, gain: 0.032 },
    { step: 42, midi: 86, durSteps: 6, gain: 0.028 },
    { step: 50, midi: 84, durSteps: 6, gain: 0.03 },
    { step: 58, midi: 83, durSteps: 6, gain: 0.034 }
  ];
  var MORNING_CHORDS = [
    { root: 43, notes: [55, 62, 66, 69, 71] },
    // Gmaj9
    { root: 42, notes: [54, 62, 66, 69, 74] },
    // D/F#
    { root: 40, notes: [52, 59, 62, 67, 71] },
    // Em7
    { root: 48, notes: [55, 60, 64, 67, 71] },
    // Cmaj9
    { root: 47, notes: [55, 59, 62, 67, 74] },
    // G/B
    { root: 45, notes: [57, 60, 64, 67, 71] },
    // Am9
    { root: 48, notes: [55, 60, 64, 67, 74] },
    // Cmaj9
    { root: 38, notes: [50, 57, 62, 66, 69] }
    // D
  ];
  var MORNING_FLUTE = [
    { step: 0, midi: 74, durSteps: 3, gain: 0.072 },
    { step: 3, midi: 78, durSteps: 1, gain: 0.056 },
    { step: 4, midi: 79, durSteps: 4, gain: 0.075 },
    { step: 8, midi: 78, durSteps: 2, gain: 0.068 },
    { step: 10, midi: 74, durSteps: 2, gain: 0.064 },
    { step: 12, midi: 71, durSteps: 4, gain: 0.068 },
    { step: 16, midi: 72, durSteps: 2, gain: 0.068 },
    { step: 18, midi: 74, durSteps: 2, gain: 0.07 },
    { step: 20, midi: 76, durSteps: 4, gain: 0.074 },
    { step: 26, midi: 74, durSteps: 2, gain: 0.062 },
    { step: 28, midi: 71, durSteps: 4, gain: 0.065 },
    { step: 32, midi: 74, durSteps: 3, gain: 0.074 },
    { step: 35, midi: 79, durSteps: 1, gain: 0.06 },
    { step: 36, midi: 81, durSteps: 4, gain: 0.078 },
    { step: 40, midi: 79, durSteps: 2, gain: 0.07 },
    { step: 42, midi: 76, durSteps: 2, gain: 0.065 },
    { step: 44, midi: 72, durSteps: 4, gain: 0.066 },
    { step: 48, midi: 74, durSteps: 2, gain: 0.066 },
    { step: 50, midi: 76, durSteps: 2, gain: 0.07 },
    { step: 52, midi: 79, durSteps: 3, gain: 0.074 },
    { step: 56, midi: 78, durSteps: 4, gain: 0.07 },
    { step: 60, midi: 74, durSteps: 4, gain: 0.06 }
  ];
  var BREEZY_CHORDS = [
    { root: 38, notes: [50, 57, 60, 64, 65] },
    // Dm9
    { root: 38, notes: [50, 55, 59, 62, 67] },
    // G/D
    { root: 40, notes: [52, 55, 59, 62, 67] },
    // Em7
    { root: 41, notes: [53, 57, 60, 64, 69] },
    // Fmaj7
    { root: 38, notes: [50, 57, 60, 62, 65] },
    // Dm7
    { root: 45, notes: [57, 60, 64, 67, 69] },
    // Am7
    { root: 43, notes: [55, 59, 62, 64, 67] },
    // G6
    { root: 45, notes: [57, 62, 64, 67, 69] }
    // Asus4/Am7
  ];
  var BREEZY_MOTIF = [
    { step: 0, midi: 69, durSteps: 2, gain: 0.062 },
    { step: 2, midi: 72, durSteps: 1, gain: 0.05 },
    { step: 3, midi: 74, durSteps: 2, gain: 0.064 },
    { step: 6, midi: 71, durSteps: 2, gain: 0.052 },
    { step: 8, midi: 69, durSteps: 3, gain: 0.058 },
    { step: 11, midi: 67, durSteps: 2, gain: 0.048 },
    { step: 14, midi: 64, durSteps: 2, gain: 0.05 },
    { step: 16, midi: 67, durSteps: 2, gain: 0.058 },
    { step: 19, midi: 71, durSteps: 2, gain: 0.056 },
    { step: 22, midi: 69, durSteps: 2, gain: 0.052 },
    { step: 24, midi: 65, durSteps: 3, gain: 0.06 },
    { step: 27, midi: 69, durSteps: 2, gain: 0.052 },
    { step: 30, midi: 72, durSteps: 2, gain: 0.054 },
    { step: 32, midi: 74, durSteps: 2, gain: 0.064 },
    { step: 34, midi: 72, durSteps: 1, gain: 0.048 },
    { step: 35, midi: 71, durSteps: 2, gain: 0.056 },
    { step: 38, midi: 67, durSteps: 2, gain: 0.052 },
    { step: 40, midi: 69, durSteps: 3, gain: 0.06 },
    { step: 43, midi: 64, durSteps: 2, gain: 0.048 },
    { step: 46, midi: 62, durSteps: 2, gain: 0.05 },
    { step: 48, midi: 67, durSteps: 2, gain: 0.056 },
    { step: 51, midi: 69, durSteps: 2, gain: 0.056 },
    { step: 54, midi: 71, durSteps: 2, gain: 0.058 },
    { step: 56, midi: 69, durSteps: 3, gain: 0.058 },
    { step: 60, midi: 64, durSteps: 4, gain: 0.048 }
  ];
  var BREEZY_FLUTE_ECHO = [
    { step: 12, midi: 76, durSteps: 5, gain: 0.038 },
    { step: 28, midi: 74, durSteps: 5, gain: 0.035 },
    { step: 44, midi: 79, durSteps: 5, gain: 0.036 },
    { step: 58, midi: 76, durSteps: 6, gain: 0.034 }
  ];
  var SUNSET_CHORDS = [
    { root: 33, notes: [57, 60, 64, 69] },
    // Am
    { root: 29, notes: [53, 57, 60, 64] },
    // Fmaj7
    { root: 38, notes: [50, 53, 57, 60] },
    // Dm7
    { root: 40, notes: [52, 56, 59, 62] },
    // E7 (harmonic minor pull)
    { root: 33, notes: [57, 60, 64, 72] },
    // Am
    { root: 31, notes: [55, 59, 62, 67] },
    // G
    { root: 29, notes: [53, 57, 60, 64] },
    // Fmaj7
    { root: 40, notes: [52, 56, 59, 64] }
    // E7
  ];
  var SUNSET_LEAD = [
    { step: 0, midi: 69, durSteps: 6, gain: 0.068 },
    { step: 6, midi: 72, durSteps: 2, gain: 0.062 },
    { step: 8, midi: 71, durSteps: 4, gain: 0.064 },
    { step: 12, midi: 69, durSteps: 4, gain: 0.06 },
    { step: 16, midi: 72, durSteps: 6, gain: 0.072 },
    { step: 22, midi: 74, durSteps: 2, gain: 0.066 },
    { step: 24, midi: 76, durSteps: 4, gain: 0.076 },
    { step: 28, midi: 71, durSteps: 4, gain: 0.068 },
    // raised tension over E7
    { step: 32, midi: 76, durSteps: 6, gain: 0.074 },
    { step: 38, midi: 74, durSteps: 2, gain: 0.066 },
    { step: 40, midi: 72, durSteps: 4, gain: 0.066 },
    { step: 44, midi: 71, durSteps: 4, gain: 0.064 },
    { step: 48, midi: 69, durSteps: 4, gain: 0.066 },
    { step: 52, midi: 72, durSteps: 4, gain: 0.068 },
    { step: 56, midi: 76, durSteps: 4, gain: 0.078 },
    { step: 60, midi: 75, durSteps: 2, gain: 0.064 },
    // dramatic chromatic approach
    { step: 62, midi: 76, durSteps: 2, gain: 0.072 }
  ];
  var MusicEngine = class {
    constructor() {
      __publicField(this, "ctx", null);
      __publicField(this, "masterGain", null);
      __publicField(this, "duckGain", null);
      __publicField(this, "muteGain", null);
      __publicField(this, "dryBus", null);
      __publicField(this, "reverbSend", null);
      __publicField(this, "noiseBuffer", null);
      __publicField(this, "canPan", false);
      __publicField(this, "muted", false);
      __publicField(this, "volume", 0.55);
      __publicField(this, "currentTrack", null);
      __publicField(this, "activeSession", null);
      __publicField(this, "sessionSeq", 0);
    }
    unlock() {
      try {
        if (!this.ctx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (!AC) return;
          this.ctx = new AC();
          this.buildMasterGraph(this.ctx);
        }
        if (this.ctx.state === "suspended") {
          this.ctx.resume().then(() => {
            if (this.currentTrack && !this.activeSession) {
              this.startTrack(this.currentTrack);
            }
          }).catch(() => {
          });
        } else if (this.currentTrack && !this.activeSession) {
          this.startTrack(this.currentTrack);
        }
      } catch {
      }
    }
    buildMasterGraph(ctx) {
      this.canPan = typeof ctx.createStereoPanner === "function";
      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-16, ctx.currentTime);
      compressor.knee.setValueAtTime(22, ctx.currentTime);
      compressor.ratio.setValueAtTime(4, ctx.currentTime);
      compressor.attack.setValueAtTime(0.015, ctx.currentTime);
      compressor.release.setValueAtTime(0.25, ctx.currentTime);
      const muteGain = ctx.createGain();
      muteGain.gain.setValueAtTime(this.muted ? 1e-4 : 1, ctx.currentTime);
      const duckGain = ctx.createGain();
      duckGain.gain.setValueAtTime(1, ctx.currentTime);
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(this.volume, ctx.currentTime);
      const dryBus = ctx.createGain();
      dryBus.gain.setValueAtTime(1, ctx.currentTime);
      const reverbSend = ctx.createGain();
      reverbSend.gain.setValueAtTime(0.85, ctx.currentTime);
      const preHP = ctx.createBiquadFilter();
      preHP.type = "highpass";
      preHP.frequency.setValueAtTime(150, ctx.currentTime);
      const preLP = ctx.createBiquadFilter();
      preLP.type = "lowpass";
      preLP.frequency.setValueAtTime(2900, ctx.currentTime);
      const delayL = ctx.createDelay(1);
      delayL.delayTime.setValueAtTime(0.29, ctx.currentTime);
      const delayR = ctx.createDelay(1);
      delayR.delayTime.setValueAtTime(0.43, ctx.currentTime);
      const delayC = ctx.createDelay(1);
      delayC.delayTime.setValueAtTime(0.17, ctx.currentTime);
      const dampL = ctx.createBiquadFilter();
      dampL.type = "lowpass";
      dampL.frequency.setValueAtTime(2100, ctx.currentTime);
      const dampR = ctx.createBiquadFilter();
      dampR.type = "lowpass";
      dampR.frequency.setValueAtTime(1950, ctx.currentTime);
      const fbLtoR = ctx.createGain();
      fbLtoR.gain.setValueAtTime(0.4, ctx.currentTime);
      const fbRtoL = ctx.createGain();
      fbRtoL.gain.setValueAtTime(0.36, ctx.currentTime);
      const fbC = ctx.createGain();
      fbC.gain.setValueAtTime(0.22, ctx.currentTime);
      const wetL = ctx.createGain();
      wetL.gain.setValueAtTime(0.44, ctx.currentTime);
      const wetR = ctx.createGain();
      wetR.gain.setValueAtTime(0.44, ctx.currentTime);
      const wetC = ctx.createGain();
      wetC.gain.setValueAtTime(0.24, ctx.currentTime);
      reverbSend.connect(preHP);
      preHP.connect(preLP);
      preLP.connect(delayL);
      preLP.connect(delayR);
      preLP.connect(delayC);
      delayL.connect(dampL);
      delayR.connect(dampR);
      dampL.connect(fbLtoR);
      fbLtoR.connect(delayR);
      dampR.connect(fbRtoL);
      fbRtoL.connect(delayL);
      delayC.connect(fbC);
      fbC.connect(delayC);
      if (this.canPan) {
        const panL = ctx.createStereoPanner();
        panL.pan.setValueAtTime(-0.68, ctx.currentTime);
        const panR = ctx.createStereoPanner();
        panR.pan.setValueAtTime(0.68, ctx.currentTime);
        dampL.connect(wetL);
        wetL.connect(panL);
        panL.connect(masterGain);
        dampR.connect(wetR);
        wetR.connect(panR);
        panR.connect(masterGain);
      } else {
        dampL.connect(wetL);
        wetL.connect(masterGain);
        dampR.connect(wetR);
        wetR.connect(masterGain);
      }
      delayC.connect(wetC);
      wetC.connect(masterGain);
      dryBus.connect(masterGain);
      masterGain.connect(duckGain);
      duckGain.connect(muteGain);
      muteGain.connect(compressor);
      compressor.connect(ctx.destination);
      this.dryBus = dryBus;
      this.reverbSend = reverbSend;
      this.masterGain = masterGain;
      this.duckGain = duckGain;
      this.muteGain = muteGain;
      this.noiseBuffer = this.createNoiseBuffer(ctx, 4);
    }
    createNoiseBuffer(ctx, seconds) {
      const length = Math.max(1, Math.floor(ctx.sampleRate * seconds));
      const buf = ctx.createBuffer(1, length, ctx.sampleRate);
      const data = buf.getChannelData(0);
      let b0 = 0;
      let b1 = 0;
      let b2 = 0;
      for (let i = 0; i < length; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + white * 0.029;
        b1 = 0.985 * b1 + white * 0.032;
        b2 = 0.95 * b2 + white * 0.048;
        data[i] = clamp2((b0 + b1 + b2 + white * 0.18) * 1.4, -1, 1);
      }
      const fadeSamples = Math.min(2048, Math.floor(length / 8));
      for (let i = 0; i < fadeSamples; i++) {
        const t = i / fadeSamples;
        const tail = data[length - fadeSamples + i];
        data[i] = data[i] * t + tail * (1 - t);
      }
      return buf;
    }
    play(track) {
      this.currentTrack = track;
      if (!this.ctx) {
        this.unlock();
        if (!this.ctx) return;
      }
      if (this.ctx.state === "closed") return;
      if (this.ctx.state === "suspended") {
        this.ctx.resume().then(() => {
          if (this.currentTrack === track && (!this.activeSession || this.activeSession.track !== track)) {
            this.startTrack(track);
          }
        }).catch(() => {
        });
        return;
      }
      if (this.activeSession && !this.activeSession.stopped && this.activeSession.track === track) {
        return;
      }
      this.startTrack(track);
    }
    stop() {
      this.currentTrack = null;
      this.fadeOutSession(this.activeSession, 0.24);
      this.activeSession = null;
    }
    setMuted(m) {
      this.muted = m;
      if (!this.ctx || !this.muteGain || this.ctx.state === "closed") return;
      const now = this.ctx.currentTime;
      this.muteGain.gain.cancelScheduledValues(now);
      this.muteGain.gain.setValueAtTime(Math.max(1e-4, this.muteGain.gain.value), now);
      this.muteGain.gain.exponentialRampToValueAtTime(m ? 1e-4 : 1, now + 0.06);
    }
    setVolume(v) {
      this.volume = clamp2(v, 0, 1);
      if (!this.ctx || !this.masterGain || this.ctx.state === "closed") return;
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(1e-4, this.masterGain.gain.value), now);
      this.masterGain.gain.linearRampToValueAtTime(this.volume, now + 0.08);
    }
    duckFor(seconds, factor = 0.25) {
      if (!this.ctx || !this.duckGain || this.ctx.state === "closed") return;
      const dur = Math.max(0.15, seconds);
      const target = clamp2(factor, 0.02, 1);
      const now = this.ctx.currentTime;
      const param = this.duckGain.gain;
      param.cancelScheduledValues(now);
      param.setValueAtTime(Math.max(1e-4, param.value), now);
      param.exponentialRampToValueAtTime(target, now + 0.08);
      param.setValueAtTime(target, now + dur);
      param.exponentialRampToValueAtTime(1, now + dur + 0.45);
    }
    getCurrentTrack() {
      return this.currentTrack;
    }
    startTrack(track) {
      if (!this.ctx || !this.dryBus || !this.reverbSend || this.ctx.state === "closed") return;
      if (this.activeSession) {
        this.fadeOutSession(this.activeSession, 0.35);
        this.activeSession = null;
      }
      const ctx = this.ctx;
      const now = ctx.currentTime;
      const bus = ctx.createGain();
      bus.gain.setValueAtTime(1e-4, now);
      bus.gain.linearRampToValueAtTime(1, now + (track === "victory" ? 0.08 : 0.45));
      const send = ctx.createGain();
      send.gain.setValueAtTime(track === "sunset" ? 0.34 : 0.52, now);
      bus.connect(this.dryBus);
      bus.connect(send);
      send.connect(this.reverbSend);
      const session = {
        id: ++this.sessionSeq,
        track,
        bus,
        sources: /* @__PURE__ */ new Set(),
        schedulerTimer: null,
        ambientTimers: [],
        cleanupTimer: null,
        stopped: false
      };
      this.activeSession = session;
      switch (track) {
        case "title":
          this.runTitle(session);
          break;
        case "morning":
          this.runMorning(session);
          break;
        case "breezy":
          this.runBreezy(session);
          break;
        case "sunset":
          this.runSunset(session);
          break;
        case "victory":
          this.runVictory(session);
          break;
        case "defeat":
          this.runDefeat(session);
          break;
      }
    }
    fadeOutSession(session, fadeSec) {
      if (!session || session.stopped) return;
      session.stopped = true;
      if (session.schedulerTimer !== null) {
        window.clearInterval(session.schedulerTimer);
        session.schedulerTimer = null;
      }
      for (const timer of session.ambientTimers) {
        window.clearTimeout(timer);
      }
      session.ambientTimers.length = 0;
      if (!this.ctx || this.ctx.state === "closed") {
        session.sources.clear();
        return;
      }
      const now = this.ctx.currentTime;
      try {
        session.bus.gain.cancelScheduledValues(now);
        session.bus.gain.setValueAtTime(Math.max(1e-4, session.bus.gain.value), now);
        session.bus.gain.linearRampToValueAtTime(1e-4, now + fadeSec);
      } catch {
      }
      session.cleanupTimer = window.setTimeout(() => {
        for (const src of session.sources) {
          try {
            src.stop();
          } catch {
          }
          try {
            src.disconnect();
          } catch {
          }
        }
        session.sources.clear();
        try {
          session.bus.disconnect();
        } catch {
        }
        session.cleanupTimer = null;
      }, Math.ceil((fadeSec + 0.08) * 1e3));
    }
    isSessionActive(session) {
      return !session.stopped && this.activeSession === session && !!this.ctx && this.ctx.state === "running";
    }
    trackSource(session, src) {
      session.sources.add(src);
      src.onended = () => {
        session.sources.delete(src);
        try {
          src.disconnect();
        } catch {
        }
      };
    }
    connectWithPan(session, node, pan = 0) {
      if (!this.ctx || !this.canPan || pan === 0) {
        node.connect(session.bus);
        return node;
      }
      const panner = this.ctx.createStereoPanner();
      panner.pan.setValueAtTime(clamp2(pan, -1, 1), this.ctx.currentTime);
      node.connect(panner);
      panner.connect(session.bus);
      return panner;
    }
    startLookahead(session, stepDur, totalSteps, onStep) {
      if (!this.ctx) return;
      let step = 0;
      let nextTime = this.ctx.currentTime + 0.06;
      const lookahead = 0.28;
      const tick = () => {
        if (!this.isSessionActive(session) || !this.ctx) return;
        const now = this.ctx.currentTime;
        if (nextTime < now - 0.15) {
          nextTime = now + 0.05;
        }
        while (nextTime < now + lookahead) {
          onStep(step, nextTime);
          step = (step + 1) % totalSteps;
          nextTime += stepDur;
        }
      };
      tick();
      session.schedulerTimer = window.setInterval(tick, 90);
    }
    // --- Instruments ---
    playHarp(session, midi, time, dur, peak = 0.065, pan = 0) {
      if (!this.ctx || session.stopped) return;
      const ctx = this.ctx;
      const freq = midiToFreq(midi);
      const osc = ctx.createOscillator();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, time);
      const harm = ctx.createOscillator();
      harm.type = "sine";
      harm.frequency.setValueAtTime(freq * 2, time);
      const harmGain = ctx.createGain();
      harmGain.gain.setValueAtTime(0.24, time);
      harmGain.gain.exponentialRampToValueAtTime(0.01, time + Math.min(dur * 0.45, 0.55));
      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.setValueAtTime(Math.min(5200, freq * 6.5), time);
      lp.frequency.exponentialRampToValueAtTime(Math.max(480, freq * 1.6), time + dur * 0.85);
      const env = ctx.createGain();
      env.gain.setValueAtTime(1e-4, time);
      env.gain.linearRampToValueAtTime(peak, time + 0.012);
      env.gain.exponentialRampToValueAtTime(peak * 0.32, time + Math.min(0.28, dur * 0.4));
      env.gain.exponentialRampToValueAtTime(1e-4, time + dur);
      osc.connect(lp);
      harm.connect(harmGain);
      harmGain.connect(lp);
      lp.connect(env);
      this.connectWithPan(session, env, pan);
      this.trackSource(session, osc);
      this.trackSource(session, harm);
      osc.start(time);
      harm.start(time);
      osc.stop(time + dur + 0.06);
      harm.stop(time + dur + 0.06);
    }
    playPadChord(session, notes, time, dur, peak = 0.032, bright = 720, attack = 0.55, choir = false) {
      if (!this.ctx || session.stopped) return;
      const ctx = this.ctx;
      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.Q.setValueAtTime(choir ? 1.8 : 0.7, time);
      lp.frequency.setValueAtTime(Math.max(240, bright * 0.65), time);
      lp.frequency.linearRampToValueAtTime(bright, time + Math.min(dur * 0.45, 1.4));
      lp.frequency.linearRampToValueAtTime(Math.max(240, bright * 0.72), time + dur);
      const env = ctx.createGain();
      env.gain.setValueAtTime(1e-4, time);
      env.gain.linearRampToValueAtTime(peak, time + Math.min(attack, dur * 0.4));
      env.gain.setValueAtTime(peak * 0.9, time + Math.max(attack, dur * 0.65));
      env.gain.exponentialRampToValueAtTime(1e-4, time + dur + 0.25);
      lp.connect(env);
      env.connect(session.bus);
      notes.forEach((midi, idx) => {
        const freq = midiToFreq(midi);
        const detunes = choir ? [-8, 8] : [-4, 4];
        for (const detune of detunes) {
          const osc = ctx.createOscillator();
          osc.type = choir ? "sawtooth" : idx === 0 ? "sine" : "triangle";
          osc.frequency.setValueAtTime(freq, time);
          osc.detune.setValueAtTime(detune, time);
          const voiceGain = ctx.createGain();
          voiceGain.gain.setValueAtTime(1 / (notes.length * 1.6), time);
          osc.connect(voiceGain);
          voiceGain.connect(lp);
          this.trackSource(session, osc);
          osc.start(time);
          osc.stop(time + dur + 0.35);
        }
      });
    }
    playFlute(session, midi, time, dur, peak = 0.068, pan = 0.08) {
      if (!this.ctx || session.stopped) return;
      const ctx = this.ctx;
      const freq = midiToFreq(midi);
      const osc = ctx.createOscillator();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq * 0.992, time);
      osc.frequency.exponentialRampToValueAtTime(freq, time + 0.045);
      const air = ctx.createOscillator();
      air.type = "sine";
      air.frequency.setValueAtTime(freq, time);
      const airGain = ctx.createGain();
      airGain.gain.setValueAtTime(0.42, time);
      const lfo = ctx.createOscillator();
      lfo.type = "sine";
      lfo.frequency.setValueAtTime(5.1, time);
      const lfoGain = ctx.createGain();
      lfoGain.gain.setValueAtTime(1e-4, time);
      lfoGain.gain.linearRampToValueAtTime(Math.min(7, freq * 8e-3), time + Math.min(0.28, dur * 0.5));
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);
      lfoGain.connect(air.frequency);
      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.setValueAtTime(Math.min(2600, freq * 3.1), time);
      const env = ctx.createGain();
      env.gain.setValueAtTime(1e-4, time);
      env.gain.linearRampToValueAtTime(peak, time + 0.065);
      env.gain.setValueAtTime(peak * 0.85, time + Math.max(0.08, dur * 0.72));
      env.gain.exponentialRampToValueAtTime(1e-4, time + dur + 0.08);
      osc.connect(lp);
      air.connect(airGain);
      airGain.connect(lp);
      lp.connect(env);
      this.connectWithPan(session, env, pan);
      if (this.noiseBuffer) {
        const puff = ctx.createBufferSource();
        puff.buffer = this.noiseBuffer;
        const bp = ctx.createBiquadFilter();
        bp.type = "bandpass";
        bp.frequency.setValueAtTime(Math.min(3200, freq * 2.2), time);
        bp.Q.setValueAtTime(3.2, time);
        const pg = ctx.createGain();
        pg.gain.setValueAtTime(1e-4, time);
        pg.gain.linearRampToValueAtTime(peak * 0.22, time + 0.02);
        pg.gain.exponentialRampToValueAtTime(1e-4, time + 0.09);
        puff.connect(bp);
        bp.connect(pg);
        this.connectWithPan(session, pg, pan);
        this.trackSource(session, puff);
        puff.start(time, Math.random() * 2, 0.11);
      }
      this.trackSource(session, osc);
      this.trackSource(session, air);
      this.trackSource(session, lfo);
      osc.start(time);
      air.start(time);
      lfo.start(time);
      osc.stop(time + dur + 0.14);
      air.stop(time + dur + 0.14);
      lfo.stop(time + dur + 0.14);
    }
    playBell(session, midi, time, dur, peak = 0.036, pan = 0) {
      if (!this.ctx || session.stopped) return;
      const ctx = this.ctx;
      const freq = midiToFreq(midi);
      const f1 = ctx.createOscillator();
      f1.type = "sine";
      f1.frequency.setValueAtTime(freq, time);
      const f2 = ctx.createOscillator();
      f2.type = "sine";
      f2.frequency.setValueAtTime(freq * 2, time);
      const g1 = ctx.createGain();
      g1.gain.setValueAtTime(1e-4, time);
      g1.gain.linearRampToValueAtTime(peak, time + 8e-3);
      g1.gain.exponentialRampToValueAtTime(1e-4, time + dur);
      const g2 = ctx.createGain();
      g2.gain.setValueAtTime(1e-4, time);
      g2.gain.linearRampToValueAtTime(peak * 0.28, time + 6e-3);
      g2.gain.exponentialRampToValueAtTime(1e-4, time + dur * 0.45);
      f1.connect(g1);
      f2.connect(g2);
      this.connectWithPan(session, g1, pan);
      this.connectWithPan(session, g2, pan);
      this.trackSource(session, f1);
      this.trackSource(session, f2);
      f1.start(time);
      f2.start(time);
      f1.stop(time + dur + 0.06);
      f2.stop(time + dur + 0.06);
    }
    playPluck(session, midi, time, dur, peak = 0.056, pan = 0, bright = 2400) {
      if (!this.ctx || session.stopped) return;
      const ctx = this.ctx;
      const freq = midiToFreq(midi);
      const osc = ctx.createOscillator();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(freq, time);
      const sub = ctx.createOscillator();
      sub.type = "triangle";
      sub.frequency.setValueAtTime(freq, time);
      const subG = ctx.createGain();
      subG.gain.setValueAtTime(0.6, time);
      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.Q.setValueAtTime(1.4, time);
      lp.frequency.setValueAtTime(Math.min(4800, bright), time);
      lp.frequency.exponentialRampToValueAtTime(Math.max(240, freq * 1.25), time + dur * 0.72);
      const env = ctx.createGain();
      env.gain.setValueAtTime(1e-4, time);
      env.gain.linearRampToValueAtTime(peak, time + 7e-3);
      env.gain.exponentialRampToValueAtTime(1e-4, time + dur);
      osc.connect(lp);
      sub.connect(subG);
      subG.connect(lp);
      lp.connect(env);
      this.connectWithPan(session, env, pan);
      this.trackSource(session, osc);
      this.trackSource(session, sub);
      osc.start(time);
      sub.start(time);
      osc.stop(time + dur + 0.05);
      sub.stop(time + dur + 0.05);
    }
    playBass(session, midi, time, dur, peak = 0.075, punch = false) {
      if (!this.ctx || session.stopped) return;
      const ctx = this.ctx;
      const freq = midiToFreq(midi);
      const osc = ctx.createOscillator();
      osc.type = punch ? "sawtooth" : "triangle";
      osc.frequency.setValueAtTime(freq, time);
      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.setValueAtTime(punch ? 620 : 280, time);
      if (punch) {
        lp.frequency.exponentialRampToValueAtTime(190, time + dur * 0.85);
      }
      const env = ctx.createGain();
      env.gain.setValueAtTime(1e-4, time);
      env.gain.linearRampToValueAtTime(peak, time + 0.015);
      env.gain.exponentialRampToValueAtTime(1e-4, time + dur);
      osc.connect(lp);
      lp.connect(env);
      env.connect(session.bus);
      this.trackSource(session, osc);
      osc.start(time);
      osc.stop(time + dur + 0.06);
    }
    playBrassLead(session, midi, time, dur, peak = 0.068, pan = 0) {
      if (!this.ctx || session.stopped) return;
      const ctx = this.ctx;
      const freq = midiToFreq(midi);
      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.Q.setValueAtTime(1.5, time);
      lp.frequency.setValueAtTime(Math.max(520, freq * 1.4), time);
      lp.frequency.linearRampToValueAtTime(Math.min(3400, freq * 4.2), time + 0.09);
      lp.frequency.exponentialRampToValueAtTime(Math.max(460, freq * 1.9), time + dur);
      const env = ctx.createGain();
      env.gain.setValueAtTime(1e-4, time);
      env.gain.linearRampToValueAtTime(peak, time + 0.055);
      env.gain.setValueAtTime(peak * 0.84, time + Math.max(0.08, dur * 0.72));
      env.gain.exponentialRampToValueAtTime(1e-4, time + dur + 0.09);
      lp.connect(env);
      this.connectWithPan(session, env, pan);
      for (const detune of [-6, 6]) {
        const osc = ctx.createOscillator();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(freq, time);
        osc.detune.setValueAtTime(detune, time);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.45, time);
        osc.connect(g);
        g.connect(lp);
        this.trackSource(session, osc);
        osc.start(time);
        osc.stop(time + dur + 0.14);
      }
    }
    playDrum(session, time, kind, peak = 0.08) {
      if (!this.ctx || session.stopped) return;
      const ctx = this.ctx;
      if (kind === "kick") {
        const osc = ctx.createOscillator();
        osc.type = "sine";
        osc.frequency.setValueAtTime(118, time);
        osc.frequency.exponentialRampToValueAtTime(42, time + 0.19);
        const g = ctx.createGain();
        g.gain.setValueAtTime(1e-4, time);
        g.gain.linearRampToValueAtTime(peak, time + 8e-3);
        g.gain.exponentialRampToValueAtTime(1e-4, time + 0.24);
        osc.connect(g);
        g.connect(session.bus);
        this.trackSource(session, osc);
        osc.start(time);
        osc.stop(time + 0.26);
      } else if (this.noiseBuffer) {
        const src = ctx.createBufferSource();
        src.buffer = this.noiseBuffer;
        const bp = ctx.createBiquadFilter();
        bp.type = "bandpass";
        bp.frequency.setValueAtTime(1600, time);
        bp.Q.setValueAtTime(1.1, time);
        const g = ctx.createGain();
        g.gain.setValueAtTime(1e-4, time);
        g.gain.linearRampToValueAtTime(peak, time + 6e-3);
        g.gain.exponentialRampToValueAtTime(1e-4, time + 0.11);
        src.connect(bp);
        bp.connect(g);
        g.connect(session.bus);
        this.trackSource(session, src);
        src.start(time, Math.random() * 2.5, 0.13);
      }
    }
    startWindBed(session, baseGain, freqLow, freqHigh, pan = 0) {
      if (!this.ctx || !this.noiseBuffer || session.stopped) return;
      const ctx = this.ctx;
      const now = ctx.currentTime;
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      src.loop = true;
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.setValueAtTime((freqLow + freqHigh) * 0.5, now);
      bp.Q.setValueAtTime(1.8, now);
      const sway = ctx.createOscillator();
      sway.type = "sine";
      sway.frequency.setValueAtTime(0.11 + Math.random() * 0.06, now);
      const swayAmt = ctx.createGain();
      swayAmt.gain.setValueAtTime((freqHigh - freqLow) * 0.5, now);
      sway.connect(swayAmt);
      swayAmt.connect(bp.frequency);
      const env = ctx.createGain();
      env.gain.setValueAtTime(1e-4, now);
      env.gain.linearRampToValueAtTime(baseGain, now + 1.8);
      const breath = ctx.createOscillator();
      breath.type = "sine";
      breath.frequency.setValueAtTime(0.075 + Math.random() * 0.04, now);
      const breathAmt = ctx.createGain();
      breathAmt.gain.setValueAtTime(baseGain * 0.42, now);
      breath.connect(breathAmt);
      breathAmt.connect(env.gain);
      src.connect(bp);
      bp.connect(env);
      this.connectWithPan(session, env, pan);
      this.trackSource(session, src);
      this.trackSource(session, sway);
      this.trackSource(session, breath);
      src.start(now, Math.random() * 2.5);
      sway.start(now);
      breath.start(now);
    }
    scheduleDistantThunder(session) {
      const scheduleNext = () => {
        const waitMs = 13500 + Math.random() * 11e3;
        const timer = window.setTimeout(() => {
          if (!this.isSessionActive(session) || !this.ctx || !this.noiseBuffer) return;
          const ctx = this.ctx;
          const now = ctx.currentTime;
          const dur = 3.8 + Math.random() * 1.6;
          const pan = (Math.random() - 0.5) * 0.9;
          const src = ctx.createBufferSource();
          src.buffer = this.noiseBuffer;
          const lp = ctx.createBiquadFilter();
          lp.type = "lowpass";
          lp.frequency.setValueAtTime(210, now);
          lp.frequency.exponentialRampToValueAtTime(72, now + dur);
          const sub = ctx.createOscillator();
          sub.type = "sine";
          sub.frequency.setValueAtTime(54 + Math.random() * 10, now);
          sub.frequency.exponentialRampToValueAtTime(34, now + dur * 0.9);
          const subG = ctx.createGain();
          subG.gain.setValueAtTime(1e-4, now);
          subG.gain.linearRampToValueAtTime(0.036, now + 0.55);
          subG.gain.exponentialRampToValueAtTime(1e-4, now + dur);
          const g = ctx.createGain();
          g.gain.setValueAtTime(1e-4, now);
          g.gain.linearRampToValueAtTime(0.075, now + 0.48);
          g.gain.linearRampToValueAtTime(0.032, now + 1.35);
          g.gain.linearRampToValueAtTime(0.052, now + 1.9);
          g.gain.exponentialRampToValueAtTime(1e-4, now + dur);
          src.connect(lp);
          lp.connect(g);
          sub.connect(subG);
          this.connectWithPan(session, g, pan);
          this.connectWithPan(session, subG, pan);
          this.trackSource(session, src);
          this.trackSource(session, sub);
          src.start(now, Math.random() * 1.5, dur + 0.1);
          sub.start(now);
          sub.stop(now + dur + 0.1);
          scheduleNext();
        }, waitMs);
        session.ambientTimers.push(timer);
      };
      scheduleNext();
    }
    // --- Track Composers ---
    runTitle(session) {
      const stepDur = 60 / 76 / 2;
      const barDur = stepDur * 8;
      const arpPattern = [0, 2, 1, 3, 4, 2, 3, 1];
      this.startWindBed(session, 0.012, 320, 680, 0);
      this.startLookahead(session, stepDur, 64, (step, time) => {
        const bar = Math.floor(step / 8);
        const beat = step % 8;
        const chord = TITLE_CHORDS[bar];
        if (beat === 0) {
          this.playPadChord(session, chord.notes.slice(0, 4), time, barDur * 1.08, 0.052, 680, 0.72, false);
          this.playBass(session, chord.root, time, barDur * 0.92, 0.058, false);
        }
        const noteIdx = arpPattern[beat] % chord.notes.length;
        const midi = chord.notes[noteIdx] + (beat === 4 ? 12 : 0);
        const pan = (noteIdx - 2) * 0.24;
        const vel = beat === 0 ? 0.068 : beat === 4 ? 0.062 : 0.046;
        this.playHarp(session, midi, time, stepDur * 3.8, vel, pan);
        const bell = TITLE_BELLS.find((n) => n.step === step);
        if (bell) {
          this.playBell(session, bell.midi, time, bell.durSteps * stepDur * 1.2, bell.gain ?? 0.03, bar % 2 ? 0.35 : -0.35);
        }
      });
    }
    runMorning(session) {
      const stepDur = 60 / 96 / 2;
      const barDur = stepDur * 8;
      const arpPattern = [0, 1, 2, 4, 3, 2, 1, 2];
      this.startWindBed(session, 0.022, 380, 920, -0.2);
      this.startLookahead(session, stepDur, 64, (step, time) => {
        const bar = Math.floor(step / 8);
        const beat = step % 8;
        const chord = MORNING_CHORDS[bar];
        if (beat === 0) {
          this.playPadChord(session, chord.notes.slice(0, 4), time, barDur * 1.04, 0.034, 860, 0.48, false);
          this.playBass(session, chord.root, time, stepDur * 3.6, 0.065, false);
        } else if (beat === 4) {
          this.playBass(session, chord.root + 7, time, stepDur * 3.2, 0.044, false);
        }
        const idx = arpPattern[beat] % chord.notes.length;
        const midi = chord.notes[idx] + (beat === 3 || beat === 7 ? 12 : 0);
        const pan = -0.32 + idx * 0.16;
        const vel = beat === 0 ? 0.06 : beat === 4 ? 0.052 : 0.04;
        this.playHarp(session, midi, time, stepDur * 3.1, vel, pan);
        const lead = MORNING_FLUTE.find((n) => n.step === step);
        if (lead) {
          this.playFlute(session, lead.midi, time, lead.durSteps * stepDur * 0.96, lead.gain ?? 0.07, 0.1);
        }
      });
    }
    runBreezy(session) {
      const stepDur = 60 / 88 / 2;
      const barDur = stepDur * 8;
      this.startWindBed(session, 0.042, 240, 780, -0.35);
      this.startWindBed(session, 0.024, 620, 1420, 0.35);
      this.scheduleDistantThunder(session);
      this.startLookahead(session, stepDur, 64, (step, time) => {
        const bar = Math.floor(step / 8);
        const beat = step % 8;
        const chord = BREEZY_CHORDS[bar];
        if (beat === 0) {
          this.playPadChord(session, chord.notes.slice(0, 4), time, barDur * 1.12, 0.04, 610, 0.68, false);
          this.playBass(session, chord.root, time, barDur * 0.88, 0.062, false);
        }
        const motif = BREEZY_MOTIF.find((n) => n.step === step);
        if (motif) {
          this.playPluck(
            session,
            motif.midi,
            time,
            motif.durSteps * stepDur * 1.45,
            motif.gain ?? 0.056,
            (step % 4 - 1.5) * 0.22,
            2300
          );
        } else if (beat === 4) {
          const tone = chord.notes[1] + 12;
          this.playHarp(session, tone, time, stepDur * 4, 0.028, 0.26);
        }
        const echo = BREEZY_FLUTE_ECHO.find((n) => n.step === step);
        if (echo) {
          this.playFlute(session, echo.midi, time, echo.durSteps * stepDur * 1.05, echo.gain ?? 0.036, -0.22);
        }
      });
    }
    runSunset(session) {
      const stepDur = 60 / 118 / 2;
      const barDur = stepDur * 8;
      const arpPattern = [0, 2, 1, 3, 2, 0, 3, 2];
      this.startWindBed(session, 0.015, 220, 560, 0);
      this.startLookahead(session, stepDur, 64, (step, time) => {
        const bar = Math.floor(step / 8);
        const beat = step % 8;
        const chord = SUNSET_CHORDS[bar];
        if (beat === 0) {
          this.playPadChord(
            session,
            chord.notes,
            time,
            barDur * 1.02,
            bar === 3 || bar === 7 ? 0.062 : 0.05,
            bar === 3 || bar === 7 ? 1280 : 960,
            0.32,
            true
          );
        }
        const bassOct = beat % 2 === 1 ? 12 : 0;
        const bassGain = beat === 0 || beat === 4 ? 0.095 : 0.062;
        this.playBass(session, chord.root + bassOct, time, stepDur * 0.88, bassGain, true);
        const arpIdx = arpPattern[beat] % chord.notes.length;
        const arpMidi = chord.notes[arpIdx] + (beat === 3 || beat === 6 ? 12 : 0);
        const arpAccent = beat === 0 || beat === 3 || beat === 6 ? 0.054 : 0.036;
        this.playPluck(session, arpMidi, time, stepDur * 1.65, arpAccent, (arpIdx - 1.5) * 0.28, 3100);
        if (beat === 0 || beat === 4 || bar % 2 === 1 && beat === 6) {
          this.playDrum(session, time, "kick", beat === 0 ? 0.095 : 0.062);
        }
        if (beat === 2 || beat === 6) {
          this.playDrum(session, time, "brush", 0.034);
        }
        const lead = SUNSET_LEAD.find((n) => n.step === step);
        if (lead) {
          this.playBrassLead(session, lead.midi, time, lead.durSteps * stepDur * 0.94, lead.gain ?? 0.068, 0.04);
        }
      });
    }
    runVictory(session) {
      if (!this.ctx) return;
      const now = this.ctx.currentTime + 0.04;
      const fanfareEvents = [
        { t: 0, notes: [60, 65, 69], dur: 0.22, peak: 0.062 },
        { t: 0.16, notes: [65, 69, 72], dur: 0.24, peak: 0.068 },
        { t: 0.34, notes: [69, 72, 77], dur: 0.52, peak: 0.074 },
        // F
        { t: 0.88, notes: [62, 65, 70, 74], dur: 0.42, peak: 0.066 },
        // Bb
        { t: 1.28, notes: [64, 67, 72, 76], dur: 0.48, peak: 0.07 },
        // C
        { t: 1.78, notes: [62, 65, 69, 74], dur: 0.46, peak: 0.068 },
        // Dm7
        { t: 2.24, notes: [62, 67, 70, 74], dur: 0.44, peak: 0.068 },
        // Gm7/Bb feel
        { t: 2.68, notes: [64, 67, 72, 79], dur: 0.56, peak: 0.072 },
        // Csus/C
        { t: 3.24, notes: [53, 60, 65, 69, 76, 77], dur: 4.8, peak: 0.078 }
        // Radiant Fmaj9 bloom
      ];
      for (const ev of fanfareEvents) {
        this.playPadChord(session, ev.notes, now + ev.t, ev.dur, ev.peak, 1650, 0.06, ev.t < 3.2);
        if (ev.t === 0.34 || ev.t === 3.24) {
          this.playDrum(session, now + ev.t, "kick", 0.085);
        }
        if (ev.t >= 0.34) {
          const top = ev.notes[ev.notes.length - 1];
          this.playBrassLead(session, top, now + ev.t, Math.min(ev.dur, 1.4), 0.058, 0.06);
        }
      }
      const gliss = [53, 60, 64, 65, 69, 72, 76, 77, 81, 84];
      gliss.forEach((midi, i) => {
        this.playHarp(session, midi, now + 3.26 + i * 0.075, 2.2, 0.052, (i / gliss.length - 0.5) * 0.8);
      });
      const settleTimer = window.setTimeout(() => {
        if (!this.isSessionActive(session) || !this.ctx) return;
        const chords = [
          { root: 41, notes: [53, 60, 64, 69, 72] },
          // Fmaj9
          { root: 41, notes: [53, 62, 67, 71, 76] },
          // G6/F
          { root: 48, notes: [55, 60, 64, 67, 71] },
          // Cmaj7
          { root: 41, notes: [53, 60, 64, 69, 71] }
          // Fmaj7#11
        ];
        this.startLookahead(session, 1.25, 16, (step, time) => {
          const bar = Math.floor(step / 4);
          const beat = step % 4;
          const chord = chords[bar];
          if (beat === 0) {
            this.playPadChord(session, chord.notes.slice(0, 4), time, 5.4, 0.044, 760, 0.9, false);
            this.playBass(session, chord.root, time, 4.6, 0.045, false);
          }
          const tone = chord.notes[(beat + bar) % chord.notes.length] + 12;
          this.playBell(session, tone, time + 0.12, 2.4, 0.024, beat % 2 === 0 ? -0.35 : 0.35);
        });
      }, 5200);
      session.ambientTimers.push(settleTimer);
    }
    runDefeat(session) {
      if (!this.ctx) return;
      const now = this.ctx.currentTime + 0.06;
      this.startWindBed(session, 0.02, 180, 460, 0);
      const progression = [
        { t: 0, notes: [50, 53, 57, 62], bass: 38, top: 74, dur: 2.3 },
        // Dm
        { t: 2.1, notes: [48, 53, 57, 60], bass: 36, top: 72, dur: 2.3 },
        // Dm/C
        { t: 4.2, notes: [46, 53, 57, 62], bass: 34, top: 70, dur: 2.3 },
        // Bbmaj7
        { t: 6.3, notes: [45, 52, 57, 62], bass: 33, top: 69, dur: 2.1 },
        // A7sus4
        { t: 8.2, notes: [45, 52, 55, 61], bass: 33, top: 67, dur: 2.1 },
        // A7
        { t: 10.1, notes: [43, 50, 53, 58], bass: 31, top: 65, dur: 2.3 },
        // Gm7
        { t: 12.2, notes: [40, 50, 55, 58], bass: 28, top: 64, dur: 2.2 },
        // Em7b5
        { t: 14.2, notes: [50, 53, 57, 64], bass: 38, top: 62, dur: 5.5 }
        // Dm9
      ];
      progression.forEach((ev, idx) => {
        this.playPadChord(session, ev.notes, now + ev.t, ev.dur, 0.048, 490, 0.52, false);
        this.playBass(session, ev.bass, now + ev.t, ev.dur * 0.92, 0.06, false);
        this.playFlute(session, ev.top, now + ev.t + 0.14, ev.dur * 0.85, 0.052, idx % 2 === 0 ? -0.15 : 0.15);
        this.playHarp(session, ev.notes[2] + 12, now + ev.t + 0.55, 2.4, 0.032, 0.25);
      });
      const settleTimer = window.setTimeout(() => {
        if (!this.isSessionActive(session)) return;
        this.startLookahead(session, 2.6, 8, (step, time) => {
          if (step === 0 || step === 4) {
            this.playPadChord(session, [50, 57, 62], time, 10.8, 0.03, 380, 1.4, false);
            this.playBass(session, 38, time, 9.6, 0.042, false);
          }
          const drops = [69, 65, 64, 62];
          if (step % 2 === 0) {
            this.playHarp(session, drops[step / 2 % drops.length], time + 0.4, 3, 0.024, step % 4 === 0 ? -0.25 : 0.25);
          }
        });
      }, 18200);
      session.ambientTimers.push(settleTimer);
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

  // src/render/atmosphere.ts
  var THEME_SPECS = {
    morning: {
      skyWashTop: "rgba(255, 246, 214, 0.08)",
      skyWashMid: "rgba(214, 234, 255, 0.02)",
      skyWashBot: "rgba(186, 214, 242, 0.07)",
      horizonGlow: "rgba(255, 241, 192, 0.24)",
      horizonY: 0.56,
      horizonSpan: 0.34,
      rimGlowColor: "rgba(255, 238, 178, 0.16)",
      cloudFarRGB: [255, 250, 238],
      cloudMidTopRGB: [255, 248, 226],
      cloudMidBotRGB: [176, 194, 220],
      fogRGB: [248, 246, 236],
      rayColorStart: "rgba(255, 240, 186, 0.42)",
      rayColorMid: "rgba(255, 228, 152, 0.14)",
      rayColorEnd: "rgba(255, 224, 148, 0)",
      sunBloomInner: "rgba(255, 246, 206, 0.30)",
      sunBloomMid: "rgba(255, 228, 156, 0.09)",
      moteRGB: [255, 248, 214],
      moteAltRGB: [255, 222, 134],
      featherPrimary: "#fcf7ea",
      featherSecondary: "#f7dfa0",
      featherQuill: "rgba(168, 144, 102, 0.48)",
      petalColors: ["#fff6d6", "#fae0a2", "#f7f2e6"],
      filmicTopLeft: "rgba(255, 236, 176, 0.055)",
      filmicBotRight: "rgba(34, 58, 92, 0.065)",
      vignetteColor: "rgba(16, 26, 44, 0.28)",
      vignetteInner: 0.34,
      vignetteOuter: 0.78,
      birdColor: "rgba(54, 70, 96, 0.62)",
      waterCausticColor: "rgba(202, 250, 255, 0.42)",
      waterHighlightColor: "rgba(255, 252, 230, 0.66)",
      sprayTintRGB: [244, 252, 255]
    },
    breezy: {
      skyWashTop: "rgba(72, 114, 162, 0.18)",
      skyWashMid: "rgba(116, 160, 204, 0.08)",
      skyWashBot: "rgba(64, 98, 140, 0.16)",
      horizonGlow: "rgba(168, 216, 244, 0.20)",
      horizonY: 0.58,
      horizonSpan: 0.32,
      rimGlowColor: "rgba(176, 226, 252, 0.12)",
      cloudFarRGB: [204, 226, 246],
      cloudMidTopRGB: [226, 242, 255],
      cloudMidBotRGB: [92, 122, 160],
      fogRGB: [212, 230, 244],
      rayColorStart: "rgba(206, 240, 255, 0.38)",
      rayColorMid: "rgba(144, 210, 244, 0.12)",
      rayColorEnd: "rgba(128, 198, 236, 0)",
      sunBloomInner: "rgba(206, 242, 255, 0.22)",
      sunBloomMid: "rgba(142, 202, 238, 0.07)",
      moteRGB: [222, 244, 255],
      moteAltRGB: [152, 214, 246],
      featherPrimary: "#e6f3fc",
      featherSecondary: "#b9daf0",
      featherQuill: "rgba(76, 108, 138, 0.45)",
      petalColors: ["#e0f2fe", "#bae6fd", "#cbd5e1"],
      filmicTopLeft: "rgba(182, 226, 252, 0.045)",
      filmicBotRight: "rgba(18, 36, 68, 0.11)",
      vignetteColor: "rgba(12, 22, 42, 0.38)",
      vignetteInner: 0.31,
      vignetteOuter: 0.76,
      birdColor: "rgba(42, 62, 88, 0.52)",
      waterCausticColor: "rgba(196, 244, 255, 0.46)",
      waterHighlightColor: "rgba(232, 250, 255, 0.68)",
      sprayTintRGB: [224, 244, 255]
    },
    sunset: {
      skyWashTop: "rgba(98, 46, 92, 0.16)",
      skyWashMid: "rgba(228, 118, 76, 0.11)",
      skyWashBot: "rgba(74, 34, 72, 0.18)",
      horizonGlow: "rgba(255, 168, 92, 0.32)",
      horizonY: 0.54,
      horizonSpan: 0.38,
      rimGlowColor: "rgba(255, 164, 96, 0.24)",
      cloudFarRGB: [255, 198, 164],
      cloudMidTopRGB: [255, 206, 128],
      cloudMidBotRGB: [122, 58, 104],
      fogRGB: [255, 208, 180],
      rayColorStart: "rgba(255, 192, 104, 0.50)",
      rayColorMid: "rgba(248, 116, 86, 0.18)",
      rayColorEnd: "rgba(194, 72, 92, 0)",
      sunBloomInner: "rgba(255, 194, 102, 0.36)",
      sunBloomMid: "rgba(244, 112, 76, 0.13)",
      moteRGB: [255, 226, 138],
      moteAltRGB: [255, 146, 82],
      featherPrimary: "#ffe3bc",
      featherSecondary: "#fca88a",
      featherQuill: "rgba(128, 62, 58, 0.45)",
      petalColors: ["#ffda85", "#ff9f72", "#ffb89e"],
      filmicTopLeft: "rgba(255, 182, 98, 0.085)",
      filmicBotRight: "rgba(42, 16, 56, 0.13)",
      vignetteColor: "rgba(28, 12, 34, 0.42)",
      vignetteInner: 0.3,
      vignetteOuter: 0.75,
      birdColor: "rgba(72, 32, 58, 0.58)",
      waterCausticColor: "rgba(255, 222, 178, 0.42)",
      waterHighlightColor: "rgba(255, 240, 192, 0.70)",
      sprayTintRGB: [255, 232, 214]
    }
  };
  var TWO_PI = Math.PI * 2;
  var SPARKLE_STAMP_SIZE = 32;
  var SPRAY_STAMP_SIZE = 96;
  function clamp3(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }
  function seeded01(seed) {
    let n = Math.imul(seed ^ 2654435769, 2246822507);
    n = Math.imul(n ^ n >>> 13, 3266489909);
    return ((n ^ n >>> 16) >>> 0) / 4294967296;
  }
  function hashCoord(x, y, salt) {
    let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) + Math.imul(salt | 0, 1442695041);
    h = Math.imul(h ^ h >>> 13, 1274126177);
    return ((h ^ h >>> 16) >>> 0) / 4294967296;
  }
  function makeSoftCircleCanvas(size, rgb, coreAlpha, midStop, midAlpha) {
    const c = document.createElement("canvas");
    c.width = size;
    c.height = size;
    const gctx = c.getContext("2d");
    if (gctx) {
      const r = size * 0.5;
      const g = gctx.createRadialGradient(r, r, size * 0.02, r, r, r);
      g.addColorStop(0, `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${coreAlpha})`);
      g.addColorStop(midStop, `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${midAlpha})`);
      g.addColorStop(1, `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, 0)`);
      gctx.fillStyle = g;
      gctx.fillRect(0, 0, size, size);
    }
    return c;
  }
  function makeSparkleCanvas(size) {
    const c = document.createElement("canvas");
    c.width = size;
    c.height = size;
    const gctx = c.getContext("2d");
    if (gctx) {
      const mid = size * 0.5;
      const halo = gctx.createRadialGradient(mid, mid, 0, mid, mid, mid * 0.8);
      halo.addColorStop(0, "rgba(255, 255, 255, 0.95)");
      halo.addColorStop(0.28, "rgba(255, 255, 255, 0.42)");
      halo.addColorStop(1, "rgba(255, 255, 255, 0)");
      gctx.fillStyle = halo;
      gctx.fillRect(0, 0, size, size);
      gctx.fillStyle = "rgba(255, 255, 255, 0.95)";
      gctx.beginPath();
      const outer = mid * 0.92;
      const inner = mid * 0.14;
      for (let i = 0; i < 8; i++) {
        const ang = i * Math.PI / 4;
        const rad = i % 2 === 0 ? outer : inner;
        const px = mid + Math.cos(ang) * rad;
        const py = mid + Math.sin(ang) * rad;
        if (i === 0) gctx.moveTo(px, py);
        else gctx.lineTo(px, py);
      }
      gctx.closePath();
      gctx.fill();
    }
    return c;
  }
  function makeGodRayCanvas(w, h, colorStart, colorMid, colorEnd) {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const gctx = c.getContext("2d");
    if (!gctx) return c;
    const grad = gctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, colorStart);
    grad.addColorStop(0.45, colorMid);
    grad.addColorStop(1, colorEnd);
    gctx.fillStyle = grad;
    const layers = 12;
    const cx = w * 0.5;
    for (let i = 0; i < layers; i++) {
      const f = 1 - i / layers;
      const topHalf = w * (0.04 + 0.17 * f);
      const botHalf = w * (0.08 + 0.42 * f);
      gctx.globalAlpha = 0.16 * (0.55 + 0.45 * (1 - f));
      gctx.beginPath();
      gctx.moveTo(cx - topHalf, 0);
      gctx.lineTo(cx + topHalf, 0);
      gctx.lineTo(cx + botHalf, h);
      gctx.lineTo(cx - botHalf, h);
      gctx.closePath();
      gctx.fill();
    }
    gctx.globalAlpha = 1;
    return c;
  }
  function buildCloudLobes(seed, isMid) {
    const lobes = [];
    if (isMid) {
      lobes.push({ ox: 0.03, oy: 0.16, rx: 0.42, ry: 0.28, isHighlight: false });
      lobes.push({ ox: -0.22 + (seeded01(seed + 1) - 0.5) * 0.06, oy: 0.14, rx: 0.28, ry: 0.23, isHighlight: false });
      lobes.push({ ox: 0.24 + (seeded01(seed + 2) - 0.5) * 0.06, oy: 0.17, rx: 0.26, ry: 0.21, isHighlight: false });
      lobes.push({ ox: -0.1 + (seeded01(seed + 3) - 0.5) * 0.08, oy: -0.09, rx: 0.3, ry: 0.26, isHighlight: true });
      lobes.push({ ox: 0.14 + (seeded01(seed + 4) - 0.5) * 0.08, oy: -0.03, rx: 0.26, ry: 0.22, isHighlight: true });
    } else {
      lobes.push({ ox: 0, oy: 0, rx: 0.48, ry: 0.26, isHighlight: true });
      lobes.push({ ox: -0.28, oy: 0.04, rx: 0.28, ry: 0.18, isHighlight: true });
      lobes.push({ ox: 0.28, oy: -0.03, rx: 0.3, ry: 0.19, isHighlight: true });
    }
    return lobes;
  }
  var AtmosphereEngine = class {
    constructor() {
      __publicField(this, "width", 1280);
      __publicField(this, "height", 720);
      __publicField(this, "lastTheme", "morning");
      __publicField(this, "hasDOM", typeof document !== "undefined");
      __publicField(this, "farClouds", []);
      __publicField(this, "midClouds", []);
      __publicField(this, "fogBands", []);
      __publicField(this, "godRays", []);
      __publicField(this, "birds", []);
      __publicField(this, "windStreaks", []);
      __publicField(this, "bgParticles", []);
      __publicField(this, "fgParticles", []);
      __publicField(this, "wfPuffs", []);
      __publicField(this, "wfDrops", []);
      // Distant breezy sheet-lightning state
      __publicField(this, "lightningCooldown", 4.6);
      __publicField(this, "lightningT", -1);
      // < 0 means idle
      __publicField(this, "lightningDur", 0.72);
      __publicField(this, "lightningX", 0.35);
      __publicField(this, "lightningY", 0.22);
      __publicField(this, "lightningIntensity", 0);
      // Reusable zero-GC offscreen stamps & screen-space gradients
      __publicField(this, "themeStamps", /* @__PURE__ */ new Map());
      __publicField(this, "sparkleStamp", null);
      __publicField(this, "whiteSprayStamp", null);
      __publicField(this, "cachedGrads", null);
      __publicField(this, "lightningGradCache", null);
      this.initPools();
    }
    initPools() {
      for (let i = 0; i < 8; i++) {
        this.farClouds.push({
          x: -0.25 + i / 8 * 1.48 + (seeded01(i * 11 + 3) - 0.5) * 0.12,
          y: 0.06 + seeded01(i * 17 + 5) * 0.52,
          w: 0.32 + seeded01(i * 23 + 7) * 0.26,
          h: 0.09 + seeded01(i * 29 + 11) * 0.07,
          speed: 45e-4 + seeded01(i * 31 + 13) * 55e-4,
          alpha: 0.14 + seeded01(i * 37 + 17) * 0.12,
          phase: seeded01(i * 41 + 19) * TWO_PI,
          lobes: buildCloudLobes(100 + i * 13, false)
        });
      }
      for (let i = 0; i < 10; i++) {
        const lower = i >= 5;
        this.midClouds.push({
          x: -0.28 + i % 5 / 5 * 1.45 + (seeded01(i * 19 + 43) - 0.5) * 0.14,
          y: lower ? 0.62 + seeded01(i * 23 + 47) * 0.28 : 0.14 + seeded01(i * 29 + 53) * 0.34,
          w: lower ? 0.3 + seeded01(i * 31 + 59) * 0.22 : 0.22 + seeded01(i * 37 + 61) * 0.18,
          h: lower ? 0.16 + seeded01(i * 41 + 67) * 0.1 : 0.11 + seeded01(i * 43 + 71) * 0.08,
          speed: 9e-3 + seeded01(i * 47 + 73) * 0.011,
          alpha: lower ? 0.26 + seeded01(i * 53 + 79) * 0.14 : 0.2 + seeded01(i * 59 + 83) * 0.12,
          phase: seeded01(i * 61 + 89) * TWO_PI,
          lobes: buildCloudLobes(300 + i * 17, true)
        });
      }
      for (let i = 0; i < 9; i++) {
        this.fogBands.push({
          x: -0.2 + i / 9 * 1.35 + (seeded01(i * 13 + 97) - 0.5) * 0.12,
          y: 0.78 + seeded01(i * 19 + 101) * 0.24,
          w: 0.36 + seeded01(i * 23 + 103) * 0.26,
          h: 0.14 + seeded01(i * 29 + 107) * 0.1,
          speed: 0.011 + seeded01(i * 31 + 109) * 0.012,
          alpha: 0.18 + seeded01(i * 37 + 113) * 0.14,
          bobAmp: 6e-3 + seeded01(i * 41 + 127) * 8e-3,
          phase: seeded01(i * 43 + 131) * TWO_PI
        });
      }
      const rayDefs = [
        [-0.08, 0.16, 0.56, 0.16, 0],
        [0.08, 0.11, 0.58, 0.22, 1.3],
        [0.24, 0.2, 0.54, 0.15, 2.7],
        [0.42, 0.09, 0.6, 0.18, 4],
        [0.57, 0.13, 0.57, 0.11, 5.2]
      ];
      for (let i = 0; i < rayDefs.length; i++) {
        const [xFrac, widthFrac, angle, baseAlpha, phase] = rayDefs[i];
        this.godRays.push({
          xFrac,
          widthFrac,
          angle,
          baseAlpha,
          driftSpeed: 0.14 + i * 0.035,
          driftAmp: 0.016 + i % 3 * 8e-3,
          pulseSpeed: 0.38 + i * 0.09,
          phase
        });
      }
      for (let i = 0; i < 7; i++) {
        const clusterOffset = i < 4 ? 0 : 0.42;
        this.birds.push({
          x: (0.18 + clusterOffset + i % 4 * 0.042) % 1.05,
          y: (i < 4 ? 0.16 : 0.27) + (seeded01(i * 17 + 211) - 0.5) * 0.08,
          scale: 0.65 + seeded01(i * 23 + 223) * 0.55,
          speed: 0.016 + seeded01(i * 29 + 227) * 0.011,
          flapSpeed: 3.1 + seeded01(i * 31 + 229) * 1.1,
          glideFreq: 0.35 + seeded01(i * 37 + 233) * 0.22,
          phase: seeded01(i * 41 + 239) * TWO_PI,
          depthAlpha: 0.42 + seeded01(i * 43 + 241) * 0.35,
          bobAmp: 4e-3 + seeded01(i * 47 + 251) * 4e-3
        });
      }
      for (let i = 0; i < 16; i++) {
        const maxLife = 2.4 + seeded01(i * 19 + 307) * 2.2;
        this.windStreaks.push({
          x: seeded01(i * 23 + 311) * 1.3 - 0.2,
          y: 0.06 + seeded01(i * 29 + 313) * 0.86,
          len: 0.11 + seeded01(i * 31 + 317) * 0.14,
          speed: 0.16 + seeded01(i * 37 + 331) * 0.18,
          curveAmp: 8e-3 + seeded01(i * 41 + 337) * 0.018,
          curveFreq: 1.4 + seeded01(i * 43 + 347) * 1.4,
          thickness: 0.9 + seeded01(i * 47 + 349) * 1.3,
          life: seeded01(i * 53 + 353) * maxLife,
          maxLife,
          phase: seeded01(i * 59 + 359) * TWO_PI
        });
      }
      for (let i = 0; i < 42; i++) {
        const isTinyEmber = i % 5 === 0;
        this.bgParticles.push({
          x: seeded01(i * 11 + 401),
          y: seeded01(i * 13 + 409),
          size: isTinyEmber ? 2.4 + seeded01(i * 17 + 419) * 1.8 : 1 + seeded01(i * 19 + 421) * 1.8,
          vx: 4e-3 + seeded01(i * 23 + 431) * 0.012,
          vy: -5e-3 - seeded01(i * 29 + 433) * 0.012,
          alpha: 0.22 + seeded01(i * 31 + 439) * 0.44,
          phase: seeded01(i * 37 + 443) * TWO_PI,
          spinSpeed: 0.6 + seeded01(i * 41 + 449) * 1.1,
          kind: isTinyEmber ? "ember" : "mote",
          tintVariant: i % 3
        });
      }
      for (let i = 0; i < 16; i++) {
        const kind = i < 7 ? "feather" : i < 12 ? "petal" : "bokeh";
        this.fgParticles.push({
          x: seeded01(i * 17 + 503),
          y: seeded01(i * 19 + 509),
          size: kind === "bokeh" ? 14 + seeded01(i * 23 + 521) * 16 : kind === "feather" ? 9 + seeded01(i * 29 + 523) * 7 : 6 + seeded01(i * 31 + 541) * 5,
          vx: kind === "bokeh" ? 0.016 + seeded01(i * 37 + 547) * 0.018 : 0.018 + seeded01(i * 37 + 547) * 0.024,
          vy: kind === "feather" ? 0.014 + seeded01(i * 41 + 557) * 0.014 : -9e-3 - seeded01(i * 41 + 557) * 0.016,
          alpha: kind === "bokeh" ? 0.14 + seeded01(i * 43 + 563) * 0.12 : 0.42 + seeded01(i * 43 + 563) * 0.3,
          phase: seeded01(i * 47 + 569) * TWO_PI,
          spinSpeed: 0.9 + seeded01(i * 53 + 571) * 1.2,
          kind,
          tintVariant: i % 3
        });
      }
      for (let i = 0; i < 10; i++) {
        this.wfPuffs.push({
          ox: (seeded01(i * 13 + 601) - 0.5) * 0.92,
          speed: 0.42 + seeded01(i * 17 + 607) * 0.34,
          phase: i / 10 + seeded01(i * 19 + 613) * 0.08,
          sizeMin: 0.24 + seeded01(i * 23 + 617) * 0.16,
          sizeMax: 0.58 + seeded01(i * 29 + 619) * 0.28,
          riseFrac: 0.18 + seeded01(i * 31 + 631) * 0.32,
          driftAmp: 0.08 + seeded01(i * 37 + 641) * 0.12,
          alpha: 0.28 + seeded01(i * 41 + 643) * 0.22
        });
      }
      for (let i = 0; i < 18; i++) {
        this.wfDrops.push({
          ox: (seeded01(i * 11 + 701) - 0.5) * 0.88,
          speed: 0.85 + seeded01(i * 13 + 709) * 0.72,
          phase: seeded01(i * 17 + 719),
          vx: (seeded01(i * 19 + 727) - 0.5) * 0.34,
          dropLen: 0.55 + seeded01(i * 23 + 733) * 0.78,
          size: 1.4 + seeded01(i * 29 + 739) * 2.2,
          glint: i % 4 === 0
        });
      }
    }
    ensureStamps(theme) {
      if (!this.hasDOM) return null;
      if (!this.sparkleStamp) {
        this.sparkleStamp = makeSparkleCanvas(SPARKLE_STAMP_SIZE);
      }
      if (!this.whiteSprayStamp) {
        this.whiteSprayStamp = makeSoftCircleCanvas(SPRAY_STAMP_SIZE, [246, 252, 255], 0.78, 0.45, 0.26);
      }
      let st = this.themeStamps.get(theme);
      if (!st) {
        const spec = THEME_SPECS[theme];
        st = {
          cloudFar: makeSoftCircleCanvas(128, spec.cloudFarRGB, 0.58, 0.46, 0.24),
          cloudMidTop: makeSoftCircleCanvas(128, spec.cloudMidTopRGB, 0.72, 0.5, 0.28),
          cloudMidBot: makeSoftCircleCanvas(128, spec.cloudMidBotRGB, 0.54, 0.52, 0.2),
          fog: makeSoftCircleCanvas(128, spec.fogRGB, 0.56, 0.54, 0.2),
          mote: makeSoftCircleCanvas(48, spec.moteRGB, 0.96, 0.34, 0.36),
          moteAlt: makeSoftCircleCanvas(48, spec.moteAltRGB, 0.92, 0.36, 0.32),
          bokeh: makeSoftCircleCanvas(64, spec.moteRGB, 0.48, 0.68, 0.26),
          spray: makeSoftCircleCanvas(SPRAY_STAMP_SIZE, spec.sprayTintRGB, 0.78, 0.48, 0.26),
          godRay: makeGodRayCanvas(160, 256, spec.rayColorStart, spec.rayColorMid, spec.rayColorEnd)
        };
        this.themeStamps.set(theme, st);
      }
      return st;
    }
    ensureGradients(ctx, w, h, theme) {
      if (this.cachedGrads && this.cachedGrads.w === w && this.cachedGrads.h === h && this.cachedGrads.theme === theme) {
        return this.cachedGrads;
      }
      const spec = THEME_SPECS[theme];
      const skyWash = ctx.createLinearGradient(0, 0, 0, h);
      skyWash.addColorStop(0, spec.skyWashTop);
      skyWash.addColorStop(0.5, spec.skyWashMid);
      skyWash.addColorStop(1, spec.skyWashBot);
      const skyWashPainted = ctx.createLinearGradient(0, 0, w, h);
      skyWashPainted.addColorStop(0, spec.rimGlowColor.replace(/[\d.]+\)$/, "0.07)"));
      skyWashPainted.addColorStop(0.55, "rgba(0,0,0,0)");
      skyWashPainted.addColorStop(1, spec.skyWashBot.replace(/[\d.]+\)$/, "0.05)"));
      const hy = h * spec.horizonY;
      const hSpan = h * spec.horizonSpan;
      const horizon = ctx.createLinearGradient(0, hy - hSpan, 0, hy + hSpan);
      horizon.addColorStop(0, "rgba(0,0,0,0)");
      horizon.addColorStop(0.5, spec.horizonGlow);
      horizon.addColorStop(1, "rgba(0,0,0,0)");
      const rimGlow = ctx.createRadialGradient(-w * 0.04, h * 0.42, w * 0.02, -w * 0.04, h * 0.42, w * 0.56);
      rimGlow.addColorStop(0, spec.rimGlowColor);
      rimGlow.addColorStop(0.55, spec.rimGlowColor.replace(/[\d.]+\)$/, "0.05)"));
      rimGlow.addColorStop(1, "rgba(0,0,0,0)");
      const sunBloom = ctx.createRadialGradient(w * 0.04, h * 0.02, 8, w * 0.04, h * 0.02, Math.max(w, h) * 0.62);
      sunBloom.addColorStop(0, spec.sunBloomInner);
      sunBloom.addColorStop(0.38, spec.sunBloomMid);
      sunBloom.addColorStop(1, "rgba(0,0,0,0)");
      const filmic = ctx.createLinearGradient(0, 0, w, h);
      filmic.addColorStop(0, spec.filmicTopLeft);
      filmic.addColorStop(0.48, "rgba(0,0,0,0)");
      filmic.addColorStop(1, spec.filmicBotRight);
      const vignette = ctx.createRadialGradient(
        w * 0.5,
        h * 0.47,
        Math.max(w, h) * spec.vignetteInner,
        w * 0.5,
        h * 0.5,
        Math.max(w, h) * spec.vignetteOuter
      );
      vignette.addColorStop(0, "rgba(0,0,0,0)");
      vignette.addColorStop(1, spec.vignetteColor);
      this.cachedGrads = {
        w,
        h,
        theme,
        skyWash,
        skyWashPainted,
        horizon,
        rimGlow,
        sunBloom,
        filmic,
        vignette
      };
      return this.cachedGrads;
    }
    resize(w, h) {
      const nw = Math.max(1, w);
      const nh = Math.max(1, h);
      if (nw !== this.width || nh !== this.height) {
        this.width = nw;
        this.height = nh;
        this.cachedGrads = null;
        this.lightningGradCache = null;
      }
    }
    update(dt, _time, theme) {
      const safeDt = clamp3(dt, 0, 0.1);
      if (theme !== this.lastTheme) {
        this.lastTheme = theme;
        this.lightningT = -1;
        this.lightningIntensity = 0;
        this.lightningCooldown = 4.6;
      }
      const windMul = theme === "breezy" ? 2.1 : theme === "sunset" ? 0.92 : 1;
      for (let i = 0; i < this.farClouds.length; i++) {
        const c = this.farClouds[i];
        c.x += c.speed * windMul * safeDt;
        if (c.x - c.w * 0.6 > 1.25) {
          c.x = -0.25 - c.w * 0.6;
        }
      }
      for (let i = 0; i < this.midClouds.length; i++) {
        const c = this.midClouds[i];
        c.x += c.speed * windMul * safeDt;
        if (c.x - c.w * 0.6 > 1.25) {
          c.x = -0.25 - c.w * 0.6;
        }
      }
      for (let i = 0; i < this.fogBands.length; i++) {
        const f = this.fogBands[i];
        f.x += f.speed * windMul * safeDt;
        if (f.x - f.w * 0.6 > 1.22) {
          f.x = -0.22 - f.w * 0.6;
        }
      }
      if (theme === "morning") {
        for (let i = 0; i < this.birds.length; i++) {
          const b = this.birds[i];
          b.x += b.speed * safeDt;
          if (b.x > 1.12) {
            b.x = -0.1 - i % 3 * 0.035;
          }
        }
      }
      if (theme === "breezy") {
        for (let i = 0; i < this.windStreaks.length; i++) {
          const ws = this.windStreaks[i];
          ws.x += ws.speed * safeDt;
          ws.life += safeDt;
          if (ws.life >= ws.maxLife || ws.x - ws.len > 1.2) {
            ws.life = 0;
            ws.x = -ws.len - 0.08;
            ws.y = 0.06 + seeded01(i * 37 + Math.floor(_time * 10) | 0) * 0.86;
          }
        }
        if (this.lightningT >= 0) {
          this.lightningT += safeDt;
          if (this.lightningT >= this.lightningDur) {
            this.lightningT = -1;
            this.lightningIntensity = 0;
            this.lightningCooldown = 7.5 + Math.random() * 6;
          } else {
            const p = this.lightningT / this.lightningDur;
            const pulse1 = Math.exp(-Math.pow((p - 0.14) / 0.1, 2));
            const pulse2 = 0.56 * Math.exp(-Math.pow((p - 0.42) / 0.14, 2));
            this.lightningIntensity = Math.min(1, pulse1 + pulse2);
          }
        } else {
          this.lightningCooldown -= safeDt;
          if (this.lightningCooldown <= 0) {
            this.lightningT = 0;
            this.lightningX = 0.18 + Math.random() * 0.64;
            this.lightningY = 0.08 + Math.random() * 0.28;
          }
        }
      } else {
        this.lightningIntensity = 0;
      }
      for (let i = 0; i < this.bgParticles.length; i++) {
        const p = this.bgParticles[i];
        if (theme === "sunset") {
          p.x += (p.vx * 0.55 + Math.sin(_time * 0.9 + p.phase) * 8e-3) * safeDt;
          p.y += (p.vy * 1.45 - 8e-3) * safeDt;
        } else if (theme === "breezy") {
          p.x += p.vx * 3.1 * safeDt;
          p.y += (p.vy * 0.35 + Math.sin(_time * 2.2 + p.phase) * 8e-3) * safeDt;
        } else {
          p.x += (p.vx * 0.8 + Math.sin(_time * 0.7 + p.phase) * 5e-3) * safeDt;
          p.y += p.vy * 0.65 * safeDt;
        }
        if (p.x > 1.05) p.x = -0.05;
        else if (p.x < -0.05) p.x = 1.05;
        if (p.y > 1.05) p.y = -0.05;
        else if (p.y < -0.05) p.y = 1.05;
      }
      for (let i = 0; i < this.fgParticles.length; i++) {
        const p = this.fgParticles[i];
        if (theme === "sunset") {
          p.x += (p.vx * 0.55 + Math.sin(_time * 1.15 + p.phase) * 0.012) * safeDt;
          p.y += (p.kind === "feather" ? -0.018 : -0.022) * safeDt;
        } else if (theme === "breezy") {
          p.x += p.vx * 2.8 * safeDt;
          p.y += (Math.sin(_time * 2.3 + p.phase) * 0.018 + 8e-3) * safeDt;
        } else {
          p.x += (p.vx * 0.85 + Math.sin(_time * 1.45 + p.phase) * 0.014) * safeDt;
          p.y += (p.kind === "bokeh" ? -8e-3 : 0.016) * safeDt;
        }
        if (p.x > 1.08) p.x = -0.08;
        else if (p.x < -0.08) p.x = 1.08;
        if (p.y > 1.08) p.y = -0.08;
        else if (p.y < -0.08) p.y = 1.08;
      }
    }
    drawBehindBoard(ctx, w, h, time, theme, panX, panY, isPainted) {
      this.resize(w, h);
      this.lastTheme = theme;
      const spec = THEME_SPECS[theme];
      const grads = this.ensureGradients(ctx, w, h, theme);
      const stamps = this.ensureStamps(theme);
      const paintedDim = isPainted ? 0.36 : 1;
      ctx.save();
      ctx.fillStyle = isPainted ? grads.skyWashPainted : grads.skyWash;
      ctx.fillRect(0, 0, w, h);
      if (theme === "sunset" || !isPainted) {
        ctx.globalAlpha = isPainted ? 0.42 : 1;
        ctx.fillStyle = grads.horizon;
        ctx.fillRect(0, 0, w, h);
        ctx.globalAlpha = 1;
      }
      if (theme === "breezy" && this.lightningIntensity > 5e-3) {
        const lx = this.lightningX * w + panX * 0.05;
        const ly = this.lightningY * h + panY * 0.04;
        const lr = Math.max(w, h) * 0.42;
        if (!this.lightningGradCache || this.lightningGradCache.w !== w || this.lightningGradCache.h !== h) {
          const lg = ctx.createRadialGradient(0, 0, lr * 0.04, 0, 0, lr);
          lg.addColorStop(0, "rgba(220, 242, 255, 0.92)");
          lg.addColorStop(0.36, "rgba(154, 206, 248, 0.42)");
          lg.addColorStop(1, "rgba(110, 168, 224, 0)");
          this.lightningGradCache = { w, h, grad: lg };
        }
        ctx.save();
        ctx.globalCompositeOperation = "screen";
        ctx.globalAlpha = this.lightningIntensity * (isPainted ? 0.16 : 0.25);
        ctx.translate(lx, ly);
        ctx.scale(1.35, 0.85);
        ctx.fillStyle = this.lightningGradCache.grad;
        ctx.beginPath();
        ctx.arc(0, 0, lr, 0, TWO_PI);
        ctx.fill();
        ctx.restore();
      }
      if (stamps) {
        const farPx = panX * 0.05;
        const farPy = panY * 0.04;
        for (let i = 0; i < this.farClouds.length; i++) {
          const c = this.farClouds[i];
          const cx = c.x * w + farPx;
          const cy = c.y * h + farPy + Math.sin(time * 0.25 + c.phase) * h * 6e-3;
          const cw = c.w * w;
          const ch = c.h * h;
          ctx.globalAlpha = c.alpha * (isPainted ? 0.42 : 1);
          for (let j = 0; j < c.lobes.length; j++) {
            const l = c.lobes[j];
            const dw = l.rx * 2 * cw;
            const dh = l.ry * 2 * ch;
            ctx.drawImage(stamps.cloudFar, cx + l.ox * cw - dw * 0.5, cy + l.oy * ch - dh * 0.5, dw, dh);
          }
        }
      }
      if (theme === "morning") {
        const birdPx = panX * 0.07;
        const birdPy = panY * 0.05;
        ctx.save();
        ctx.strokeStyle = spec.birdColor;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        for (let i = 0; i < this.birds.length; i++) {
          const b = this.birds[i];
          const glideCycle = Math.sin(time * b.glideFreq + b.phase);
          const flapAmp = glideCycle > 0.15 ? 0.18 : 1;
          const flap = Math.sin(time * b.flapSpeed + b.phase) * flapAmp;
          const bx = b.x * w + birdPx;
          const by = b.y * h + birdPy + Math.sin(time * 0.7 + b.phase) * h * b.bobAmp;
          const sz = (5.8 + b.scale * 4.5) * (Math.min(w, h) / 720);
          ctx.globalAlpha = b.depthAlpha * (isPainted ? 0.78 : 0.92);
          ctx.lineWidth = Math.max(1, sz * 0.16);
          this.traceBirdWings(ctx, bx, by, sz, flap);
          ctx.stroke();
        }
        ctx.restore();
      }
      if (stamps) {
        const midPx = panX * 0.13;
        const midPy = panY * 0.1;
        const flashBoost = theme === "breezy" ? this.lightningIntensity * 0.14 : 0;
        for (let i = 0; i < this.midClouds.length; i++) {
          const c = this.midClouds[i];
          const cx = c.x * w + midPx;
          const cy = c.y * h + midPy + Math.sin(time * 0.34 + c.phase) * h * 8e-3;
          const cw = c.w * w;
          const ch = c.h * h;
          const baseA = clamp3(c.alpha * paintedDim + flashBoost * (1 - c.y), 0, 0.8);
          for (let j = 0; j < c.lobes.length; j++) {
            const l = c.lobes[j];
            const dw = l.rx * 2 * cw;
            const dh = l.ry * 2 * ch;
            ctx.globalAlpha = l.isHighlight ? baseA : baseA * 0.78;
            ctx.drawImage(
              l.isHighlight ? stamps.cloudMidTop : stamps.cloudMidBot,
              cx + l.ox * cw - dw * 0.5,
              cy + l.oy * ch - dh * 0.5,
              dw,
              dh
            );
          }
        }
      }
      if (stamps) {
        const fogPx = panX * 0.18;
        const fogPy = panY * 0.14;
        for (let i = 0; i < this.fogBands.length; i++) {
          const f = this.fogBands[i];
          const fx = f.x * w + fogPx;
          const fy = f.y * h + fogPy + Math.sin(time * 0.42 + f.phase) * h * f.bobAmp;
          const fw = f.w * w;
          const fh = f.h * h;
          ctx.globalAlpha = f.alpha * (isPainted ? 0.52 : 1);
          ctx.drawImage(stamps.fog, fx - fw * 0.5, fy - fh * 0.5, fw, fh);
        }
      }
      if (stamps) {
        const bgPx = panX * 0.1;
        const bgPy = panY * 0.08;
        ctx.globalCompositeOperation = theme === "sunset" ? "screen" : "source-over";
        for (let i = 0; i < this.bgParticles.length; i++) {
          const p = this.bgParticles[i];
          const px = p.x * w + bgPx;
          const py = p.y * h + bgPy;
          const twinkle = 0.62 + 0.38 * Math.sin(time * (theme === "sunset" ? 2.6 : 1.9) + p.phase);
          const alpha = p.alpha * twinkle * (theme === "breezy" ? 0.72 : 1);
          const d = theme === "sunset" && p.kind === "ember" ? p.size * 5.2 : p.size * 4;
          ctx.globalAlpha = alpha;
          const img = p.tintVariant === 0 ? stamps.moteAlt : stamps.mote;
          ctx.drawImage(img, px - d * 0.5, py - d * 0.5, d, d);
        }
      }
      if (theme === "sunset") {
        ctx.globalCompositeOperation = "screen";
        ctx.globalAlpha = isPainted ? 0.55 : 0.85;
        ctx.fillStyle = grads.rimGlow;
        ctx.fillRect(0, 0, w, h);
      }
      ctx.restore();
    }
    drawInFrontOfBoard(ctx, w, h, time, theme) {
      this.resize(w, h);
      this.lastTheme = theme;
      const spec = THEME_SPECS[theme];
      const grads = this.ensureGradients(ctx, w, h, theme);
      const stamps = this.ensureStamps(theme);
      ctx.save();
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      const bloomPulse = 0.9 + Math.sin(time * 0.55) * 0.1;
      ctx.globalAlpha = bloomPulse;
      ctx.fillStyle = grads.sunBloom;
      ctx.fillRect(0, 0, w, h);
      if (stamps) {
        const rayLen = Math.hypot(w, h) * 1.18;
        const themeRayGain = theme === "sunset" ? 1.55 : theme === "breezy" ? 1.15 : 1.32;
        const breezyFlashBoost = theme === "breezy" ? this.lightningIntensity * 0.34 : 0;
        for (let i = 0; i < this.godRays.length; i++) {
          const r = this.godRays[i];
          const sway = Math.sin(time * r.driftSpeed + r.phase) * r.driftAmp;
          const pulse = 0.65 + 0.35 * Math.sin(time * r.pulseSpeed + r.phase);
          const ax = (r.xFrac + sway) * w;
          const ay = -h * 0.14;
          const coneW = r.widthFrac * w * 2.55;
          ctx.save();
          ctx.translate(ax, ay);
          ctx.rotate(-r.angle + sway * 0.15);
          ctx.globalAlpha = clamp3(r.baseAlpha * pulse * themeRayGain + breezyFlashBoost, 0, 0.58);
          ctx.drawImage(stamps.godRay, -coneW * 0.5, 0, coneW, rayLen);
          ctx.restore();
        }
      }
      ctx.restore();
      if (theme === "breezy") {
        ctx.save();
        ctx.lineCap = "round";
        for (let i = 0; i < this.windStreaks.length; i++) {
          const ws = this.windStreaks[i];
          const lifeT = ws.life / ws.maxLife;
          const env = Math.sin(clamp3(lifeT, 0, 1) * Math.PI);
          if (env <= 0.02) continue;
          const x0 = ws.x * w;
          const x1 = x0 + ws.len * w;
          const ym = ws.y * h + Math.sin(time * 1.2 + ws.phase) * h * 0.014;
          const amp = ws.curveAmp * h;
          const s0 = Math.sin(time * ws.curveFreq + ws.phase) * amp;
          const s1 = Math.cos(time * ws.curveFreq * 0.8 + ws.phase) * amp;
          const slant = -ws.len * h * 0.08;
          ctx.strokeStyle = i % 3 === 0 ? "rgba(226, 246, 255, 0.9)" : "rgba(182, 224, 248, 0.82)";
          ctx.lineWidth = ws.thickness;
          ctx.globalAlpha = env * (i % 4 === 0 ? 0.24 : 0.14);
          ctx.beginPath();
          ctx.moveTo(x0, ym);
          ctx.bezierCurveTo(
            x0 + (x1 - x0) * 0.34,
            ym + s0 + slant * 0.3,
            x0 + (x1 - x0) * 0.68,
            ym - s1 + slant * 0.7,
            x1,
            ym + slant
          );
          ctx.stroke();
        }
        ctx.restore();
      } else if (theme === "sunset") {
        ctx.save();
        ctx.globalCompositeOperation = "screen";
        ctx.globalAlpha = 0.28 + Math.sin(time * 0.6) * 0.05;
        ctx.fillStyle = grads.rimGlow;
        ctx.fillRect(0, 0, w, h);
        ctx.restore();
      }
      for (let i = 0; i < this.fgParticles.length; i++) {
        const p = this.fgParticles[i];
        const px = p.x * w;
        const py = p.y * h;
        const pulse = 0.78 + 0.22 * Math.sin(time * 1.8 + p.phase);
        if (p.kind === "bokeh") {
          if (stamps) {
            ctx.save();
            ctx.globalCompositeOperation = "screen";
            ctx.globalAlpha = p.alpha * pulse * (theme === "sunset" ? 1.25 : 0.95);
            const d = p.size * (theme === "sunset" ? 2.5 : 2.1);
            ctx.drawImage(stamps.bokeh, px - d * 0.5, py - d * 0.5, d, d);
            ctx.restore();
          }
        } else if (p.kind === "feather") {
          if (theme === "sunset") {
            this.drawSunPetal(ctx, px, py, p.size * 0.85, time * p.spinSpeed + p.phase, spec.petalColors[p.tintVariant], p.alpha * pulse, stamps);
          } else {
            const rot = Math.sin(time * p.spinSpeed + p.phase) * 0.68 + (theme === "breezy" ? -0.18 : 0.34);
            const fCol = p.tintVariant === 1 ? spec.featherSecondary : spec.featherPrimary;
            ctx.save();
            ctx.globalAlpha = p.alpha * pulse * (theme === "breezy" ? 0.78 : 1);
            ctx.translate(px, py);
            ctx.rotate(rot);
            this.traceFeather(ctx, p.size, fCol, spec.featherQuill);
            ctx.restore();
          }
        } else {
          if (theme === "sunset") {
            this.drawSunPetal(ctx, px, py, p.size, time * p.spinSpeed * 1.2 + p.phase, spec.petalColors[p.tintVariant], p.alpha * pulse, stamps);
          } else if (theme === "morning" && stamps) {
            ctx.save();
            ctx.globalCompositeOperation = "screen";
            ctx.globalAlpha = p.alpha * pulse * 0.85;
            const d = p.size * 2.2;
            ctx.drawImage(p.tintVariant === 0 ? stamps.moteAlt : stamps.mote, px - d * 0.5, py - d * 0.5, d, d);
            ctx.restore();
          } else if (theme === "breezy" && stamps) {
            ctx.save();
            ctx.globalCompositeOperation = "screen";
            ctx.globalAlpha = p.alpha * pulse * 0.55;
            const d = p.size * 2;
            ctx.drawImage(stamps.bokeh, px - d * 0.5, py - d * 0.5, d, d);
            ctx.restore();
          }
        }
      }
      ctx.fillStyle = grads.filmic;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = grads.vignette;
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
    }
    drawWaterShimmer(ctx, sx, sy, tw, th, time, x, y) {
      const hw = tw * 0.5;
      const hh = th * 0.5;
      const spec = THEME_SPECS[this.lastTheme];
      this.ensureStamps(this.lastTheme);
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(sx, sy - hh);
      ctx.lineTo(sx + hw, sy);
      ctx.lineTo(sx, sy + hh);
      ctx.lineTo(sx - hw, sy);
      ctx.closePath();
      ctx.clip();
      const sheen = 0.12 + Math.sin(time * 2.3 + x * 1.15 + y * 0.92) * 0.06;
      ctx.fillStyle = this.lastTheme === "sunset" ? `rgba(255, 224, 184, ${sheen * 0.85})` : `rgba(176, 240, 250, ${sheen})`;
      ctx.fill();
      ctx.strokeStyle = spec.waterCausticColor;
      ctx.lineCap = "round";
      for (let i = 0; i < 3; i++) {
        const flow = (time * (0.28 + i * 0.07) + x * 0.31 + y * 0.19 + i * 0.34) % 1;
        const offsetY = (flow - 0.5) * th * 1.05;
        const wave = Math.sin(time * 2.6 + x * 1.7 + y * 1.3 + i * 2.1) * hh * 0.18;
        const ribbonAlpha = Math.sin(flow * Math.PI) * 0.72;
        ctx.globalAlpha = ribbonAlpha;
        ctx.lineWidth = Math.max(1, th * (0.048 + (i === 1 ? 0.022 : 0)));
        ctx.beginPath();
        ctx.moveTo(sx - hw * 0.85, sy + offsetY + wave);
        ctx.quadraticCurveTo(
          sx,
          sy + offsetY - wave * 1.35,
          sx + hw * 0.85,
          sy + offsetY + wave * 0.45
        );
        ctx.stroke();
      }
      ctx.globalAlpha = 0.45;
      ctx.strokeStyle = spec.waterHighlightColor;
      ctx.lineWidth = Math.max(1, th * 0.04);
      ctx.beginPath();
      ctx.moveTo(sx - hw * 0.86, sy - hh * 0.06);
      ctx.lineTo(sx, sy - hh * 0.9);
      ctx.stroke();
      if (this.sparkleStamp) {
        for (let i = 0; i < 3; i++) {
          const rx = (hashCoord(x, y, i * 11 + 3) - 0.5) * tw * 0.58;
          const ry = (hashCoord(x, y, i * 17 + 7) - 0.5) * th * 0.52;
          const freq = 2.1 + hashCoord(x, y, i * 23 + 13) * 2.2;
          const ph = hashCoord(x, y, i * 29 + 19) * TWO_PI;
          const sVal = Math.sin(time * freq + ph);
          if (sVal > 0.35) {
            const t = (sVal - 0.35) / 0.65;
            const glint = t * t * t;
            const sz = Math.max(5, th * (0.28 + glint * 0.24));
            ctx.globalAlpha = glint * 0.92;
            ctx.drawImage(this.sparkleStamp, sx + rx - sz * 0.5, sy + ry - sz * 0.5, sz, sz);
          }
        }
      }
      ctx.restore();
    }
    drawPaintedWaterfallFX(ctx, wx, wy, ww, time) {
      const stamps = this.ensureStamps(this.lastTheme);
      const sprayStamp = stamps ? stamps.spray : this.whiteSprayStamp;
      const curtainH = ww * 1.42;
      ctx.save();
      const ribbonCount = 5;
      for (let i = 0; i < ribbonCount; i++) {
        const f = i / (ribbonCount - 1) - 0.5;
        const rx = wx + f * ww * 0.78 + Math.sin(time * 1.6 + i * 1.4) * ww * 0.04;
        const scroll = (time * ww * 1.45 + i * curtainH * 0.27) % curtainH;
        const segTop = wy - ww * 0.06 + scroll * 0.85;
        const segLen = ww * (0.42 + i % 2 * 0.18);
        const fade = Math.sin(clamp3(scroll / curtainH, 0, 1) * Math.PI);
        const endY = Math.min(wy + curtainH, segTop + segLen);
        const bottomAtten = clamp3(1 - (endY - wy) / (curtainH * 1.12), 0.12, 1);
        ctx.strokeStyle = i % 2 === 0 ? "rgba(244, 252, 255, 0.55)" : "rgba(182, 232, 246, 0.42)";
        ctx.lineWidth = Math.max(1.2, ww * (0.045 + (i === 2 ? 0.025 : 0)));
        ctx.lineCap = "round";
        ctx.globalAlpha = fade * bottomAtten * 0.85;
        ctx.beginPath();
        ctx.moveTo(rx, segTop);
        ctx.lineTo(rx + Math.sin(time * 2.1 + i) * ww * 0.025, endY);
        ctx.stroke();
      }
      if (sprayStamp) {
        ctx.globalAlpha = 0.22 + Math.sin(time * 1.4) * 0.04;
        const veilW = ww * 1.38;
        const veilH = ww * 1.35;
        ctx.drawImage(sprayStamp, wx - veilW * 0.5, wy - ww * 0.14, veilW, veilH);
      }
      ctx.globalAlpha = 0.58 + Math.sin(time * 4.5) * 0.14;
      ctx.strokeStyle = "rgba(246, 254, 255, 0.92)";
      ctx.lineWidth = Math.max(1.5, ww * 0.075);
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(wx - ww * 0.46, wy + Math.sin(time * 3.8) * ww * 0.02);
      ctx.quadraticCurveTo(wx, wy - ww * 0.05 + Math.cos(time * 4.2) * ww * 0.025, wx + ww * 0.46, wy + Math.sin(time * 3.4 + 1.2) * ww * 0.02);
      ctx.stroke();
      if (sprayStamp) {
        for (let i = 0; i < this.wfPuffs.length; i++) {
          const pf = this.wfPuffs[i];
          const life = (time * pf.speed + pf.phase) % 1;
          const env = Math.sin(life * Math.PI);
          const radius = ww * (pf.sizeMin + (pf.sizeMax - pf.sizeMin) * life);
          const px = wx + pf.ox * ww + Math.sin(time * 1.3 + pf.phase * TWO_PI) * ww * pf.driftAmp;
          const py = wy - Math.sin(life * Math.PI) * pf.riseFrac * ww * 0.42 + life * ww * 0.56;
          ctx.globalAlpha = pf.alpha * env;
          ctx.drawImage(sprayStamp, px - radius, py - radius, radius * 2, radius * 2);
        }
      }
      for (let i = 0; i < this.wfDrops.length; i++) {
        const dr = this.wfDrops[i];
        const life = (time * dr.speed + dr.phase) % 1;
        const env = Math.sin(life * Math.PI);
        const dx = wx + dr.ox * ww + dr.vx * ww * life;
        const dy = wy - ww * 0.08 * Math.sin(life * Math.PI) + life * life * ww * dr.dropLen;
        if (dr.glint && this.sparkleStamp && life < 0.78) {
          const gSize = Math.max(5, ww * 0.16 * env);
          ctx.globalAlpha = env * 0.85;
          ctx.drawImage(this.sparkleStamp, dx - gSize * 0.5, dy - gSize * 0.5, gSize, gSize);
        } else {
          const sz = Math.max(1.2, dr.size * (ww / 88));
          ctx.globalAlpha = env * 0.72;
          ctx.fillStyle = "#f2fcff";
          ctx.beginPath();
          ctx.arc(dx, dy, sz, 0, TWO_PI);
          ctx.fill();
        }
      }
      ctx.restore();
    }
    traceBirdWings(ctx, x, y, sz, flap) {
      const wingY = -sz * 0.58 * flap;
      const tipY = wingY + sz * 0.18 * (flap >= 0 ? -0.4 : 0.9);
      ctx.beginPath();
      ctx.moveTo(x - sz * 1.15, y + tipY);
      ctx.quadraticCurveTo(x - sz * 0.52, y + wingY - sz * 0.24, x, y);
      ctx.quadraticCurveTo(x + sz * 0.52, y + wingY - sz * 0.24, x + sz * 1.15, y + tipY);
    }
    traceFeather(ctx, len, fill, quill) {
      const hw = len * 0.26;
      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.moveTo(-len * 0.9, 0);
      ctx.quadraticCurveTo(-len * 0.15, -hw * 1.45, len * 0.88, -hw * 0.1);
      ctx.quadraticCurveTo(-len * 0.08, hw * 1.15, -len * 0.9, 0);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = quill;
      ctx.lineWidth = Math.max(0.65, len * 0.065);
      ctx.beginPath();
      ctx.moveTo(-len * 1.12, hw * 0.08);
      ctx.quadraticCurveTo(0, -hw * 0.18, len * 0.78, -hw * 0.08);
      ctx.stroke();
    }
    drawSunPetal(ctx, x, y, size, rot, color, alpha, stamps) {
      ctx.save();
      if (stamps) {
        ctx.globalCompositeOperation = "screen";
        ctx.globalAlpha = alpha * 0.58;
        const halo = size * 3.8;
        ctx.drawImage(stamps.moteAlt, x - halo * 0.5, y - halo * 0.5, halo, halo);
      }
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = alpha;
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(-size * 0.9, 0);
      ctx.quadraticCurveTo(0, -size * 0.72, size * 0.92, -size * 0.08);
      ctx.quadraticCurveTo(size * 0.12, size * 0.62, -size * 0.9, 0);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  };

  // src/render/unitAnimator.ts
  var MAX_AFTERIMAGES = 8;
  var DEATH_DURATION = 0.68;
  var RINGOUT_GRAVITY = 820;
  var FALL_TILT_SPEED = 9.2;
  var SPRING_K = 240;
  var SPRING_DAMP = 19;
  var TILT_SPRING_K = 210;
  var TILT_SPRING_DAMP = 17;
  function clamp4(v, min, max) {
    return v < min ? min : v > max ? max : v;
  }
  function easeOutCubic(t) {
    const inv = 1 - t;
    return 1 - inv * inv * inv;
  }
  function easeInOutQuad(t) {
    return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  }
  function quadPoint(p0x, p0y, cx, cy, p1x, p1y, t) {
    const mt = 1 - t;
    return {
      x: mt * mt * p0x + 2 * mt * t * cx + t * t * p1x,
      y: mt * mt * p0y + 2 * mt * t * cy + t * t * p1y,
      dx: 2 * mt * (cx - p0x) + 2 * t * (p1x - cx),
      dy: 2 * mt * (cy - p0y) + 2 * t * (p1y - cy)
    };
  }
  function createInternal() {
    return {
      hopStartX: 0,
      hopStartY: 0,
      hopStartZ: 0,
      hopStartOffZ: 0,
      hopEndZ: 0,
      hopEndOffZ: 0,
      hopInitialized: false,
      hopSpeed: 5.8,
      scaleVx: 0,
      scaleVy: 0,
      tiltV: 0,
      windupT: 0,
      windupMax: 0,
      lungeDirX: 0,
      lungeDirY: 0,
      lungeMag: 0,
      lungeHeavy: false,
      lungePending: false,
      castMax: 0.58,
      castColor: "#fde68a",
      pushKind: null,
      victoryHopT: 0,
      victoryCooldown: 0.15
    };
  }
  var UnitAnimator = class {
    constructor() {
      __publicField(this, "states", /* @__PURE__ */ new Map());
      __publicField(this, "motion", /* @__PURE__ */ new Map());
      __publicField(this, "tintCanvas", null);
      __publicField(this, "tintCtx", null);
    }
    clear() {
      this.states.clear();
      this.motion.clear();
    }
    get(id) {
      return this.states.get(id);
    }
    ensure(id, x, y, z, offZ = 0, seed) {
      let st = this.states.get(id);
      if (!st) {
        st = {
          x,
          y,
          z,
          offZ,
          pathQueue: [],
          hopT: 0,
          hopHeight: 15,
          isLeaping: false,
          isPushed: false,
          lungeX: 0,
          lungeY: 0,
          recoilX: 0,
          recoilY: 0,
          tilt: 0,
          scaleX: 1,
          scaleY: 1,
          flash: 0,
          flashColor: "#fff9eb",
          bobSeed: seed !== void 0 ? seed : Math.random() * Math.PI * 2,
          fallT: 0,
          fallVx: 0,
          fallVy: 0,
          deathT: 0,
          castT: 0,
          victorious: false,
          afterimages: []
        };
        this.states.set(id, st);
        this.motion.set(id, createInternal());
      }
      return st;
    }
    ensureMotion(id) {
      let m = this.motion.get(id);
      if (!m) {
        m = createInternal();
        this.motion.set(id, m);
      }
      return m;
    }
    queueMove(id, path, isLeap = false) {
      if (path.length === 0) return;
      let st = this.states.get(id);
      if (!st) {
        st = this.ensure(id, path[0].x, path[0].y, 0, 0);
      }
      const m = this.ensureMotion(id);
      const queue = path.length > 1 && Math.round(st.x) === path[0].x && Math.round(st.y) === path[0].y ? path.slice(1) : path.slice();
      if (queue.length === 0) return;
      st.pathQueue = queue;
      st.hopT = 0;
      st.isLeaping = isLeap;
      st.isPushed = false;
      m.pushKind = null;
      m.hopInitialized = false;
      if (isLeap) {
        st.hopHeight = 52;
        m.hopSpeed = 2.55;
        st.scaleX = 1.18;
        st.scaleY = 0.8;
        m.scaleVx = -1.6;
        m.scaleVy = 2.8;
      } else {
        st.hopHeight = 15;
        m.hopSpeed = queue.length > 3 ? 6.8 : 5.6;
      }
    }
    queuePush(id, to, kind) {
      let st = this.states.get(id);
      if (!st) {
        st = this.ensure(id, to.x, to.y, 0, 0);
      }
      const m = this.ensureMotion(id);
      const dx = to.x - st.x;
      const dy = to.y - st.y;
      const sign = dx - dy >= 0 ? 1 : -1;
      st.pathQueue = [to];
      st.hopT = 0;
      st.isLeaping = false;
      st.isPushed = true;
      st.hopHeight = kind === "drop" ? 24 : 5;
      m.pushKind = kind;
      m.hopInitialized = false;
      m.hopSpeed = kind === "drop" ? 4.2 : 6.4;
      st.scaleX = 1.2;
      st.scaleY = 0.82;
      st.tilt = -sign * (kind === "drop" ? 0.24 : 0.16);
      m.tiltV = sign * 0.4;
    }
    snap(id, x, y, z, offZ = 0) {
      const st = this.ensure(id, x, y, z, offZ);
      const m = this.ensureMotion(id);
      st.x = x;
      st.y = y;
      st.z = z;
      st.offZ = offZ;
      st.pathQueue = [];
      st.hopT = 0;
      st.hopHeight = 15;
      st.isLeaping = false;
      st.isPushed = false;
      st.lungeX = 0;
      st.lungeY = 0;
      st.recoilX = 0;
      st.recoilY = 0;
      st.tilt = 0;
      st.scaleX = 1;
      st.scaleY = 1;
      st.flash = 0;
      st.fallT = 0;
      st.fallVx = 0;
      st.fallVy = 0;
      st.deathT = 0;
      st.castT = 0;
      st.afterimages = [];
      m.hopInitialized = false;
      m.scaleVx = 0;
      m.scaleVy = 0;
      m.tiltV = 0;
      m.windupT = 0;
      m.windupMax = 0;
      m.lungePending = false;
      m.pushKind = null;
    }
    triggerAttack(id, dx, dy, heavy = false) {
      const st = this.states.get(id);
      if (!st) return;
      const m = this.ensureMotion(id);
      const len = Math.hypot(dx, dy);
      const nx = len > 1e-3 ? dx / len : 1;
      const ny = len > 1e-3 ? dy / len : 0;
      m.lungeDirX = nx;
      m.lungeDirY = ny;
      m.lungeMag = heavy ? 26 : 16;
      m.lungeHeavy = heavy;
      m.windupMax = heavy ? 0.085 : 0.055;
      m.windupT = m.windupMax;
      m.lungePending = true;
      st.scaleX = heavy ? 1.24 : 1.16;
      st.scaleY = heavy ? 0.76 : 0.84;
      m.scaleVx = -0.5;
      m.scaleVy = 0.6;
      st.tilt = -nx * (heavy ? 0.17 : 0.11);
      m.tiltV = -nx * 0.4;
      if (heavy) {
        st.flash = Math.max(st.flash, 0.09);
        st.flashColor = "#fef08a";
      }
    }
    triggerHurt(id, dx, dy, heavy = false) {
      const st = this.states.get(id);
      if (!st) return;
      const m = this.ensureMotion(id);
      const len = Math.hypot(dx, dy);
      const nx = len > 1e-3 ? dx / len : 0.85;
      const ny = len > 1e-3 ? dy / len : -0.45;
      const mag = heavy ? 19 : 11;
      st.recoilX += nx * mag;
      st.recoilY += ny * mag * 0.72;
      st.tilt += nx * (heavy ? 0.28 : 0.17);
      m.tiltV += nx * (heavy ? 1.2 : 0.6);
      st.scaleX = heavy ? 1.32 : 1.22;
      st.scaleY = heavy ? 0.7 : 0.79;
      m.scaleVx = -1.2;
      m.scaleVy = 1.6;
      st.flash = heavy ? 0.28 : 0.21;
      st.flashColor = heavy ? "#ffedd5" : "#fff9eb";
    }
    triggerCast(id, color = "#fde68a") {
      const st = this.states.get(id);
      if (!st) return;
      const m = this.ensureMotion(id);
      m.castMax = 0.58;
      m.castColor = color;
      st.castT = m.castMax;
      st.scaleX = 0.89;
      st.scaleY = 1.15;
      m.scaleVx = 0.6;
      m.scaleVy = -0.7;
      st.flash = Math.max(st.flash, 0.14);
      st.flashColor = color;
    }
    triggerRingOut(id, pushDx, pushDy) {
      const st = this.states.get(id);
      if (!st) return;
      const m = this.ensureMotion(id);
      const len = Math.hypot(pushDx, pushDy);
      const nx = len > 1e-3 ? pushDx / len : 0.8;
      const ny = len > 1e-3 ? pushDy / len : 0.3;
      st.pathQueue = [];
      st.isLeaping = false;
      st.isPushed = false;
      st.fallT = 1e-3;
      st.fallVx = nx * 138;
      st.fallVy = ny * 48 - 195;
      st.flash = Math.max(st.flash, 0.18);
      st.flashColor = "#fed7aa";
      st.scaleX = 1.16;
      st.scaleY = 0.84;
      m.lungePending = false;
      m.windupT = 0;
    }
    triggerDeath(id) {
      const st = this.states.get(id);
      if (!st || st.fallT > 0) return;
      const m = this.ensureMotion(id);
      st.pathQueue = [];
      st.deathT = 1e-3;
      st.flash = 0.24;
      st.flashColor = "#f8fafc";
      st.scaleX = 1.2;
      st.scaleY = 0.82;
      st.tilt = 0.16;
      m.lungePending = false;
      m.windupT = 0;
    }
    setVictory(ids) {
      const set = new Set(ids);
      let idx = 0;
      for (const [id, st] of this.states) {
        const m = this.ensureMotion(id);
        if (set.has(id)) {
          if (!st.victorious) {
            st.victorious = true;
            m.victoryHopT = 0;
            m.victoryCooldown = 0.06 + idx * 0.14;
          }
          idx++;
        } else {
          st.victorious = false;
        }
      }
    }
    pushAfterimage(id, sx, sy, size, flipX, color) {
      const st = this.states.get(id);
      if (!st) return;
      st.afterimages.push({
        sx,
        sy,
        size,
        flipX,
        alpha: 0.48,
        color,
        life: 0.24,
        max: 0.24
      });
      if (st.afterimages.length > MAX_AFTERIMAGES) {
        st.afterimages.splice(0, st.afterimages.length - MAX_AFTERIMAGES);
      }
    }
    step(id, targetX, targetY, targetZ, targetOffZ, dt, time, isFlying, isMovingCb) {
      const st = this.ensure(id, targetX, targetY, targetZ, targetOffZ);
      const m = this.ensureMotion(id);
      const safeDt = clamp4(dt, 0, 0.05);
      let hopArc = 0;
      let landingImpact = false;
      let offsetX = 0;
      let offsetY = 0;
      let alpha = 1;
      if (st.fallT === 0 && st.deathT === 0) {
        if (st.pathQueue.length > 0) {
          const next = st.pathQueue[0];
          if (!m.hopInitialized) {
            const remaining2 = st.pathQueue.length;
            m.hopStartX = st.x;
            m.hopStartY = st.y;
            m.hopStartZ = st.z;
            m.hopStartOffZ = st.offZ;
            m.hopEndZ = remaining2 === 1 ? targetZ : st.z + (targetZ - st.z) / remaining2;
            m.hopEndOffZ = remaining2 === 1 ? targetOffZ : st.offZ + (targetOffZ - st.offZ) / remaining2;
            m.hopInitialized = true;
          }
          const remaining = st.pathQueue.length;
          const stepGoalZ = remaining === 1 ? targetZ : m.hopEndZ;
          const stepGoalOffZ = remaining === 1 ? targetOffZ : m.hopEndOffZ;
          st.hopT += safeDt * m.hopSpeed;
          const rawT = clamp4(st.hopT, 0, 1);
          const eased = st.isPushed ? easeOutCubic(rawT) : easeInOutQuad(rawT);
          st.x = m.hopStartX + (next.x - m.hopStartX) * eased;
          st.y = m.hopStartY + (next.y - m.hopStartY) * eased;
          st.z = m.hopStartZ + (stepGoalZ - m.hopStartZ) * eased;
          st.offZ = m.hopStartOffZ + (stepGoalOffZ - m.hopStartOffZ) * eased;
          if (isMovingCb) {
            isMovingCb(st.x, st.y, st.z, st.offZ, st.isLeaping, st.isPushed);
          }
          const arcAmp = isFlying && !st.isLeaping && !st.isPushed ? st.hopHeight * 0.42 : st.hopHeight;
          hopArc = Math.sin(rawT * Math.PI) * arcAmp;
          if (!st.isPushed) {
            const moveDir = next.x - next.y >= m.hopStartX - m.hopStartY ? 1 : -1;
            const bank = Math.sin(rawT * Math.PI) * (st.isLeaping ? 0.14 : 0.06) * moveDir;
            st.tilt += (bank - st.tilt) * Math.min(1, safeDt * 12);
          }
          if (st.hopT >= 1) {
            const wasLeaping = st.isLeaping;
            const wasPushed = st.isPushed;
            const wasDrop = m.pushKind === "drop";
            st.x = next.x;
            st.y = next.y;
            if (remaining === 1) {
              st.z = targetZ;
              st.offZ = targetOffZ;
            } else {
              st.z = stepGoalZ;
              st.offZ = stepGoalOffZ;
            }
            st.hopT = 0;
            st.pathQueue.shift();
            m.hopInitialized = false;
            if (st.pathQueue.length === 0) {
              st.isLeaping = false;
              st.isPushed = false;
              m.pushKind = null;
            }
            if (wasLeaping) {
              st.scaleX = 1.32;
              st.scaleY = 0.72;
              m.scaleVx = -1.4;
              m.scaleVy = 1.8;
              landingImpact = true;
            } else if (wasPushed) {
              st.scaleX = wasDrop ? 1.26 : 1.16;
              st.scaleY = wasDrop ? 0.76 : 0.86;
              landingImpact = wasDrop;
            } else if (!isFlying) {
              st.scaleX = 1.14;
              st.scaleY = 0.88;
              landingImpact = true;
            } else {
              st.scaleX = 1.06;
              st.scaleY = 0.95;
            }
          }
        } else {
          const settle = Math.min(1, safeDt * 15);
          st.x += (targetX - st.x) * settle;
          st.y += (targetY - st.y) * settle;
          st.z += (targetZ - st.z) * settle;
          st.offZ += (targetOffZ - st.offZ) * settle;
        }
      }
      if (m.windupT > 0) {
        m.windupT -= safeDt;
        const wp = 1 - clamp4(m.windupT / Math.max(1e-3, m.windupMax), 0, 1);
        const back = Math.sin(wp * Math.PI * 0.5) * (m.lungeHeavy ? 8.5 : 5);
        st.lungeX = -m.lungeDirX * back;
        st.lungeY = -m.lungeDirY * back * 0.72;
        if (m.windupT <= 0 && m.lungePending) {
          m.lungePending = false;
          st.lungeX = m.lungeDirX * m.lungeMag;
          st.lungeY = m.lungeDirY * m.lungeMag * 0.72;
          st.tilt = m.lungeDirX * (m.lungeHeavy ? 0.25 : 0.17);
          m.tiltV = m.lungeDirX * 0.8;
          st.scaleX = m.lungeHeavy ? 1.28 : 1.18;
          st.scaleY = m.lungeHeavy ? 0.78 : 0.86;
          m.scaleVx = -1.6;
          m.scaleVy = 1.4;
        }
      } else {
        const lungeDecay = Math.pow(15e-4, safeDt);
        st.lungeX *= lungeDecay;
        st.lungeY *= lungeDecay;
      }
      const recoilDecay = Math.pow(25e-4, safeDt);
      st.recoilX *= recoilDecay;
      st.recoilY *= recoilDecay;
      if (st.fallT === 0) {
        const ax = (1 - st.scaleX) * SPRING_K - m.scaleVx * SPRING_DAMP;
        const ay = (1 - st.scaleY) * SPRING_K - m.scaleVy * SPRING_DAMP;
        m.scaleVx += ax * safeDt;
        m.scaleVy += ay * safeDt;
        st.scaleX = clamp4(st.scaleX + m.scaleVx * safeDt, 0.55, 1.55);
        st.scaleY = clamp4(st.scaleY + m.scaleVy * safeDt, 0.55, 1.55);
        const at = (0 - st.tilt) * TILT_SPRING_K - m.tiltV * TILT_SPRING_DAMP;
        m.tiltV += at * safeDt;
        st.tilt = clamp4(st.tilt + m.tiltV * safeDt, -0.55, 0.55);
      }
      if (st.flash > 0) {
        st.flash = Math.max(0, st.flash - safeDt);
      }
      let castGlow = 0;
      if (st.castT > 0) {
        st.castT = Math.max(0, st.castT - safeDt);
        const cp = 1 - st.castT / Math.max(1e-3, m.castMax);
        const bell = Math.sin(cp * Math.PI);
        castGlow = bell;
        hopArc += bell * (isFlying ? 9 : 7);
      }
      if (st.victorious && st.pathQueue.length === 0 && st.fallT === 0 && st.deathT === 0) {
        if (m.victoryCooldown > 0) {
          m.victoryCooldown -= safeDt;
        } else {
          m.victoryHopT += safeDt * 3.1;
          if (m.victoryHopT >= 1) {
            m.victoryHopT = 0;
            m.victoryCooldown = 0.28 + Math.random() * 0.22;
            st.scaleX = 1.19;
            st.scaleY = 0.83;
            landingImpact = true;
          } else {
            const vp = m.victoryHopT;
            hopArc += Math.sin(vp * Math.PI) * 14;
            st.tilt += Math.sin(vp * Math.PI * 2) * 0.04;
          }
        }
      }
      if (st.fallT > 0) {
        st.fallT += safeDt;
        const t = st.fallT;
        offsetX = st.fallVx * t;
        offsetY = st.fallVy * t + 0.5 * RINGOUT_GRAVITY * t * t;
        st.tilt = t * (st.fallVx >= 0 ? FALL_TILT_SPEED : -FALL_TILT_SPEED);
        const shrink = Math.max(0.06, 1 - Math.pow(Math.max(0, t - 0.08), 1.12) * 1.05);
        st.scaleX = shrink;
        st.scaleY = shrink;
        alpha = clamp4(1 - Math.max(0, t - 0.22) * 1.45, 0, 1);
        hopArc = 0;
      } else if (st.deathT > 0) {
        st.deathT += safeDt;
        const p = clamp4(st.deathT / DEATH_DURATION, 0, 1);
        const ease = easeOutCubic(p);
        offsetY = -ease * 24;
        st.tilt = ease * 0.14 * (Math.sin(p * 18) * (1 - p) + 0.5);
        st.scaleX = 1 + ease * 0.14;
        st.scaleY = Math.max(0.28, 1 - ease * 0.62);
        alpha = Math.pow(1 - p, 1.45);
        hopArc = 0;
      } else {
        offsetX = st.lungeX + st.recoilX;
        offsetY = st.lungeY + st.recoilY;
      }
      const idleAlive = st.fallT === 0 && st.deathT === 0 && st.pathQueue.length === 0;
      const breathWave = idleAlive ? Math.sin(time * (isFlying ? 4.4 : 2.9) + st.bobSeed) : 0;
      const breathAmp = isFlying ? 0.022 : 0.018;
      return {
        x: st.x,
        y: st.y,
        z: st.z,
        offZ: st.offZ,
        offsetX,
        offsetY,
        tilt: st.tilt,
        scaleX: st.scaleX * (1 - breathWave * breathAmp * 0.8),
        scaleY: st.scaleY * (1 + breathWave * breathAmp),
        alpha,
        flash: st.flash,
        flashColor: st.flashColor,
        hopArc,
        landingImpact,
        castGlow,
        castColor: m.castColor
      };
    }
    drawStatusAuras(ctx, u, sx, sy, tw, th, size, time, zoom) {
      if (!u.alive || u.falling) return;
      const z = Math.max(0.35, zoom);
      const isoSquash = Math.max(0.32, Math.min(0.75, th / Math.max(1, tw)));
      if (u.isBoss) {
        const pulse = 0.5 + Math.sin(time * 3.4) * 0.5;
        ctx.save();
        ctx.translate(sx, sy + 2 * z);
        ctx.scale(1, isoSquash);
        const poolR = tw * (0.56 + pulse * 0.05);
        const rg = ctx.createRadialGradient(0, 0, tw * 0.08, 0, 0, poolR);
        rg.addColorStop(0, "rgba(62, 10, 24, 0.52)");
        rg.addColorStop(0.55, `rgba(185, 28, 48, ${0.26 + pulse * 0.1})`);
        rg.addColorStop(0.84, `rgba(245, 190, 72, ${0.2 + pulse * 0.1})`);
        rg.addColorStop(1, "rgba(185, 28, 48, 0)");
        ctx.fillStyle = rg;
        ctx.beginPath();
        ctx.arc(0, 0, poolR, 0, Math.PI * 2);
        ctx.fill();
        ctx.rotate(time * 0.35);
        ctx.strokeStyle = `rgba(250, 204, 102, ${0.42 + pulse * 0.22})`;
        ctx.lineWidth = 1.6 * z;
        ctx.setLineDash([7 * z, 5 * z]);
        ctx.beginPath();
        ctx.arc(0, 0, tw * 0.44, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
        ctx.save();
        for (let i = 0; i < 6; i++) {
          const phase = (time * 0.65 + i / 6) % 1;
          const angle = i * 1.15 + time * 0.9;
          const ex = sx + Math.cos(angle) * tw * 0.36;
          const ey = sy - phase * size * 0.55 + Math.sin(angle) * th * 0.22;
          const r = (1.6 + (1 - phase) * 2.1) * z;
          ctx.globalAlpha = Math.sin(phase * Math.PI) * 0.72;
          ctx.fillStyle = i % 2 === 0 ? "#fbbf24" : "#f43f5e";
          ctx.beginPath();
          ctx.arc(ex, ey, r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
      if (u.passiveId === "aura_celestial" && (u.skillLevels.aura_celestial ?? 0) > 0) {
        const pulse = 0.5 + Math.sin(time * 2.8) * 0.5;
        ctx.save();
        ctx.translate(sx, sy + 1 * z);
        ctx.scale(1, isoSquash);
        const outerR = tw * 0.5;
        const innerR = tw * 0.34;
        const mg = ctx.createRadialGradient(0, 0, innerR * 0.2, 0, 0, outerR * 1.15);
        mg.addColorStop(0, `rgba(254, 240, 138, ${0.14 + pulse * 0.08})`);
        mg.addColorStop(0.7, `rgba(250, 204, 21, ${0.09 + pulse * 0.05})`);
        mg.addColorStop(1, "rgba(250, 204, 21, 0)");
        ctx.fillStyle = mg;
        ctx.beginPath();
        ctx.arc(0, 0, outerR * 1.15, 0, Math.PI * 2);
        ctx.fill();
        ctx.rotate(time * 0.55);
        ctx.strokeStyle = `rgba(253, 224, 102, ${0.5 + pulse * 0.2})`;
        ctx.lineWidth = 1.4 * z;
        ctx.beginPath();
        ctx.arc(0, 0, outerR, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = `rgba(255, 250, 210, ${0.38 + pulse * 0.16})`;
        ctx.lineWidth = 1 * z;
        ctx.beginPath();
        ctx.arc(0, 0, innerR, 0, Math.PI * 2);
        ctx.stroke();
        const spokes = 8;
        ctx.strokeStyle = `rgba(253, 224, 102, ${0.36 + pulse * 0.18})`;
        ctx.lineWidth = 1.05 * z;
        for (let i = 0; i < spokes; i++) {
          const a = i / spokes * Math.PI * 2;
          const nextA = (i + 1) / spokes * Math.PI * 2;
          const midA = (a + nextA) * 0.5;
          ctx.beginPath();
          ctx.moveTo(Math.cos(a) * innerR, Math.sin(a) * innerR);
          ctx.lineTo(Math.cos(midA) * outerR, Math.sin(midA) * outerR);
          ctx.lineTo(Math.cos(nextA) * innerR, Math.sin(nextA) * innerR);
          ctx.stroke();
          ctx.fillStyle = `rgba(254, 249, 195, ${0.65 + pulse * 0.25})`;
          ctx.beginPath();
          ctx.arc(Math.cos(a) * outerR, Math.sin(a) * outerR, 1.9 * z, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
      if (u.statuses.vulnerable > 0) {
        const pulse = 0.5 + Math.sin(time * 7.2) * 0.5;
        const dScale = 1 + pulse * 0.08;
        const rx = tw * 0.44 * dScale;
        const ry = th * 0.42 * dScale;
        ctx.save();
        ctx.translate(sx, sy + 1 * z);
        ctx.fillStyle = `rgba(236, 72, 153, ${0.12 + pulse * 0.1})`;
        ctx.beginPath();
        ctx.moveTo(0, -ry);
        ctx.lineTo(rx, 0);
        ctx.lineTo(0, ry);
        ctx.lineTo(-rx, 0);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = `rgba(244, 114, 182, ${0.78 + pulse * 0.2})`;
        ctx.lineWidth = 2 * z;
        ctx.setLineDash([9 * z, 4 * z, 5 * z, 3 * z]);
        ctx.beginPath();
        ctx.moveTo(0, -ry);
        ctx.lineTo(rx, 0);
        ctx.lineTo(0, ry);
        ctx.lineTo(-rx, 0);
        ctx.closePath();
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.strokeStyle = "#fbcfe8";
        ctx.lineWidth = 1.4 * z;
        const notch = 4.5 * z;
        ctx.beginPath();
        ctx.moveTo(-notch * 0.5, -ry - notch * 0.6);
        ctx.lineTo(0, -ry + notch * 0.35);
        ctx.lineTo(notch * 0.45, -ry - notch * 0.55);
        ctx.moveTo(rx - notch * 0.35, -notch * 0.45);
        ctx.lineTo(rx + notch * 0.55, 0);
        ctx.lineTo(rx - notch * 0.3, notch * 0.45);
        ctx.moveTo(-notch * 0.45, ry + notch * 0.6);
        ctx.lineTo(0, ry - notch * 0.35);
        ctx.lineTo(notch * 0.5, ry + notch * 0.55);
        ctx.moveTo(-rx + notch * 0.35, -notch * 0.45);
        ctx.lineTo(-rx - notch * 0.55, 0);
        ctx.lineTo(-rx + notch * 0.3, notch * 0.45);
        ctx.stroke();
        ctx.restore();
      }
      if (u.statuses.burn > 0) {
        ctx.save();
        const baseShoulderY = sy - size * (u.flying ? 0.58 : 0.44);
        const count = 5;
        for (let i = 0; i < count; i++) {
          const side = i % 2 === 0 ? -1 : 1;
          const life = (time * 1.45 + i * 0.37) % 1;
          const spread = (i === 2 ? 0 : side) * tw * (0.2 + Math.sin(life * 5 + i) * 0.05);
          const fx = sx + spread + Math.sin(time * 9 + i * 2.3) * 2.8 * z;
          const fy = baseShoulderY - life * size * 0.34;
          const w = (4.2 + (1 - life) * 2.8) * z;
          const h = (8.5 + (1 - life) * 5.2) * z;
          const a = Math.sin(life * Math.PI) * 0.88;
          ctx.globalAlpha = a;
          ctx.fillStyle = i % 2 === 0 ? "#f97316" : "#ef4444";
          ctx.beginPath();
          ctx.moveTo(fx, fy - h);
          ctx.quadraticCurveTo(fx + w, fy - h * 0.15, fx, fy + h * 0.25);
          ctx.quadraticCurveTo(fx - w, fy - h * 0.15, fx, fy - h);
          ctx.fill();
          ctx.fillStyle = "#fef08a";
          ctx.beginPath();
          ctx.moveTo(fx, fy - h * 0.62);
          ctx.quadraticCurveTo(fx + w * 0.48, fy - h * 0.08, fx, fy + h * 0.12);
          ctx.quadraticCurveTo(fx - w * 0.48, fy - h * 0.08, fx, fy - h * 0.62);
          ctx.fill();
        }
        ctx.restore();
      }
      if (u.statuses.shield > 0) {
        const cy = sy - size * (u.flying ? 0.56 : 0.44);
        const rx = tw * 0.41;
        const ry = size * 0.49;
        const shimmer = 0.5 + Math.sin(time * 4.1) * 0.5;
        ctx.save();
        ctx.translate(sx, cy);
        const bg = ctx.createRadialGradient(-rx * 0.25, -ry * 0.28, ry * 0.08, 0, 0, Math.max(rx, ry));
        bg.addColorStop(0, `rgba(224, 252, 255, ${0.22 + shimmer * 0.1})`);
        bg.addColorStop(0.62, `rgba(125, 211, 252, ${0.14 + shimmer * 0.06})`);
        bg.addColorStop(0.92, `rgba(253, 224, 128, ${0.22 + shimmer * 0.1})`);
        bg.addColorStop(1, "rgba(125, 211, 252, 0.04)");
        const traceCrystalHex = (scaleX, scaleY) => {
          ctx.beginPath();
          for (let i = 0; i < 6; i++) {
            const a = i / 6 * Math.PI * 2 - Math.PI / 2;
            const px = Math.cos(a) * rx * scaleX;
            const py = Math.sin(a) * ry * scaleY;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
        };
        traceCrystalHex(1, 1);
        ctx.fillStyle = bg;
        ctx.fill();
        const rim = ctx.createLinearGradient(-rx, -ry, rx, ry);
        rim.addColorStop(0, `rgba(224, 252, 255, ${0.72 + shimmer * 0.22})`);
        rim.addColorStop(0.5, `rgba(125, 211, 252, ${0.58 + shimmer * 0.18})`);
        rim.addColorStop(1, `rgba(253, 224, 118, ${0.76 + shimmer * 0.2})`);
        ctx.strokeStyle = rim;
        ctx.lineWidth = 1.9 * z;
        ctx.stroke();
        ctx.strokeStyle = `rgba(186, 230, 253, ${0.24 + shimmer * 0.12})`;
        ctx.lineWidth = 0.9 * z;
        traceCrystalHex(0.76, 0.78);
        ctx.stroke();
        ctx.save();
        ctx.beginPath();
        ctx.ellipse(0, 0, rx * 0.92, ry * 0.95, 0, 0, Math.PI * 2);
        ctx.clip();
        const glintPos = (time * 0.65 % 2.4 - 1.2) * (rx + ry * 0.6);
        const gg = ctx.createLinearGradient(glintPos - 14 * z, -ry, glintPos + 14 * z, ry);
        gg.addColorStop(0, "rgba(255,255,255,0)");
        gg.addColorStop(0.5, "rgba(255,252,228,0.28)");
        gg.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = gg;
        ctx.fillRect(-rx, -ry, rx * 2, ry * 2);
        ctx.restore();
        for (let i = 0; i < 2; i++) {
          const a = time * 2.1 + i * Math.PI;
          const mx = Math.cos(a) * rx * 1.02;
          const my = Math.sin(a) * ry * 0.28;
          ctx.fillStyle = i === 0 ? "#e0f2fe" : "#fef08a";
          ctx.beginPath();
          ctx.arc(mx, my, 2.2 * z, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    }
    getTintedSprite(img, color) {
      const w = Math.min(256, Math.max(16, img.naturalWidth || 128));
      const h = Math.min(256, Math.max(16, img.naturalHeight || 128));
      if (!this.tintCanvas) {
        this.tintCanvas = document.createElement("canvas");
        this.tintCtx = this.tintCanvas.getContext("2d");
      }
      const c = this.tintCanvas;
      const g = this.tintCtx;
      if (!g) return null;
      if (c.width !== w || c.height !== h) {
        c.width = w;
        c.height = h;
      } else {
        g.clearRect(0, 0, w, h);
      }
      g.globalCompositeOperation = "source-over";
      g.drawImage(img, 0, 0, w, h);
      g.globalCompositeOperation = "source-in";
      g.fillStyle = color;
      g.fillRect(0, 0, w, h);
      g.globalCompositeOperation = "source-over";
      return c;
    }
    drawAfterimages(ctx, id, img, flashCanvas, dt) {
      const st = this.states.get(id);
      if (!st || st.afterimages.length === 0) return;
      if (!img.complete || img.naturalWidth === 0) return;
      const safeDt = clamp4(dt, 0, 0.05);
      for (let i = st.afterimages.length - 1; i >= 0; i--) {
        const ai = st.afterimages[i];
        ai.life -= safeDt;
        if (ai.life <= 0) {
          st.afterimages.splice(i, 1);
          continue;
        }
        const ratio = ai.life / Math.max(1e-3, ai.max);
        const tinted = this.getTintedSprite(img, ai.color);
        const drawSource = tinted ?? flashCanvas ?? img;
        ctx.save();
        ctx.globalAlpha = ai.alpha * ratio * ratio;
        ctx.translate(ai.sx, ai.sy);
        if (ai.flipX) ctx.scale(-1, 1);
        const s = ai.size * (0.94 + ratio * 0.06);
        ctx.drawImage(drawSource, -s / 2, -s / 2, s, s);
        ctx.restore();
      }
    }
  };
  function drawMoveBreadcrumbs(ctx, points, time, zoom) {
    if (points.length === 0) return;
    const z = Math.max(0.4, zoom);
    const pulse = 0.5 + Math.sin(time * 5.2) * 0.5;
    const dest = points[points.length - 1];
    ctx.save();
    if (points.length >= 2) {
      const traceCurve = () => {
        ctx.beginPath();
        ctx.moveTo(points[0].sx, points[0].sy);
        if (points.length === 2) {
          ctx.lineTo(points[1].sx, points[1].sy);
        } else {
          for (let i = 1; i < points.length - 1; i++) {
            const midX = (points[i].sx + points[i + 1].sx) * 0.5;
            const midY = (points[i].sy + points[i + 1].sy) * 0.5;
            ctx.quadraticCurveTo(points[i].sx, points[i].sy, midX, midY);
          }
          ctx.lineTo(dest.sx, dest.sy);
        }
      };
      traceCurve();
      ctx.strokeStyle = "rgba(12, 24, 38, 0.42)";
      ctx.lineWidth = 6.2 * z;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.stroke();
      const grad = ctx.createLinearGradient(points[0].sx, points[0].sy, dest.sx, dest.sy);
      grad.addColorStop(0, "rgba(125, 211, 252, 0.88)");
      grad.addColorStop(0.55, "rgba(186, 230, 253, 0.94)");
      grad.addColorStop(1, "rgba(254, 240, 138, 0.98)");
      traceCurve();
      ctx.strokeStyle = "rgba(125, 211, 252, 0.28)";
      ctx.lineWidth = 8.5 * z;
      ctx.stroke();
      traceCurve();
      ctx.strokeStyle = grad;
      ctx.lineWidth = 3 * z;
      ctx.setLineDash([8 * z, 7 * z]);
      ctx.lineDashOffset = -time * 38 * z;
      ctx.stroke();
      ctx.setLineDash([]);
      for (let i = 0; i < points.length - 1; i++) {
        const a = points[i];
        const b = points[i + 1];
        const segDx = b.sx - a.sx;
        const segDy = b.sy - a.sy;
        const segLen = Math.hypot(segDx, segDy);
        if (segLen < 2) continue;
        const ang = Math.atan2(segDy, segDx);
        const tFlow = (time * 1.35 + i * 0.35) % 1;
        const px = a.sx + segDx * tFlow;
        const py = a.sy + segDy * tFlow;
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(ang);
        ctx.fillStyle = i === points.length - 2 ? "#fef08a" : "#e0f2fe";
        ctx.strokeStyle = "rgba(15, 23, 42, 0.65)";
        ctx.lineWidth = 1 * z;
        ctx.beginPath();
        ctx.moveTo(5.2 * z, 0);
        ctx.lineTo(-3.2 * z, -3.6 * z);
        ctx.lineTo(-1.4 * z, 0);
        ctx.lineTo(-3.2 * z, 3.6 * z);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
        if (i > 0) {
          ctx.fillStyle = "rgba(224, 242, 254, 0.85)";
          ctx.beginPath();
          ctx.arc(a.sx, a.sy, 2.3 * z, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
    const rx = (15 + pulse * 4.5) * z;
    const ry = (8 + pulse * 2.3) * z;
    ctx.strokeStyle = `rgba(254, 240, 138, ${0.42 + pulse * 0.36})`;
    ctx.lineWidth = 2 * z;
    ctx.beginPath();
    ctx.ellipse(dest.sx, dest.sy, rx, ry, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = `rgba(125, 211, 252, ${0.22 + pulse * 0.14})`;
    ctx.beginPath();
    ctx.ellipse(dest.sx, dest.sy, 11.5 * z, 6.2 * z, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#fef08a";
    ctx.lineWidth = 1.8 * z;
    ctx.beginPath();
    ctx.ellipse(dest.sx, dest.sy, 10.5 * z, 5.6 * z, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = "#fffdf2";
    ctx.beginPath();
    ctx.moveTo(dest.sx, dest.sy - 3.6 * z);
    ctx.lineTo(dest.sx + 4.2 * z, dest.sy);
    ctx.lineTo(dest.sx, dest.sy + 3.6 * z);
    ctx.lineTo(dest.sx - 4.2 * z, dest.sy);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  function drawBadgePill(ctx, x, y, text, textColor, borderColor, zoom) {
    const z = Math.max(0.45, zoom);
    ctx.font = `800 ${Math.round(10.5 * z)}px Inter, system-ui, sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const padX = 7 * z;
    const h = 16.5 * z;
    const w = ctx.measureText(text).width + padX * 2;
    const r = 5.5 * z;
    ctx.fillStyle = "rgba(18, 16, 26, 0.9)";
    ctx.strokeStyle = borderColor;
    ctx.lineWidth = 1.4 * z;
    ctx.beginPath();
    ctx.roundRect(x - w / 2, y - h / 2, w, h, r);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = textColor;
    ctx.fillText(text, x, y + 0.5 * z);
  }
  function drawRingOutSkullBadge(ctx, x, y, time, zoom) {
    const z = Math.max(0.45, zoom);
    const pulse = Math.sin(time * 10.5);
    const sc = 1 + pulse * 0.12;
    ctx.save();
    ctx.translate(x, y);
    const haloR = (16 + time * 26 % 14) * z;
    ctx.strokeStyle = `rgba(248, 113, 113, ${Math.max(0, 0.65 - (haloR / z - 16) / 14 * 0.65)})`;
    ctx.lineWidth = 1.8 * z;
    ctx.beginPath();
    ctx.arc(0, 0, haloR, 0, Math.PI * 2);
    ctx.stroke();
    ctx.scale(sc, sc);
    ctx.shadowColor = "#ef4444";
    ctx.shadowBlur = 10 * z;
    ctx.fillStyle = "rgba(153, 27, 27, 0.96)";
    ctx.strokeStyle = "#fef08a";
    ctx.lineWidth = 2 * z;
    ctx.beginPath();
    ctx.arc(0, 0, 12.5 * z, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.fillStyle = "#fff7ed";
    ctx.beginPath();
    ctx.arc(0, -1.6 * z, 6.2 * z, Math.PI * 0.85, Math.PI * 0.15, false);
    ctx.lineTo(4 * z, 4.6 * z);
    ctx.lineTo(2 * z, 4.6 * z);
    ctx.lineTo(2 * z, 6.8 * z);
    ctx.lineTo(-2 * z, 6.8 * z);
    ctx.lineTo(-2 * z, 4.6 * z);
    ctx.lineTo(-4 * z, 4.6 * z);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#7f1d1d";
    ctx.beginPath();
    ctx.arc(-2.4 * z, -1.4 * z, 1.55 * z, 0, Math.PI * 2);
    ctx.arc(2.4 * z, -1.4 * z, 1.55 * z, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(0, 0.3 * z);
    ctx.lineTo(1.2 * z, 2.3 * z);
    ctx.lineTo(-1.2 * z, 2.3 * z);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  function drawMarchingKnockback(ctx, p1, p2, outcome, dmgLabel, time, zoom) {
    const z = Math.max(0.45, zoom);
    const pulse = 0.5 + Math.sin(time * 9) * 0.5;
    const isRingOut = outcome === "ringout";
    const isBarrel = outcome === "barrel-boom";
    const isCollision = outcome === "collision-unit" || outcome === "collision-prop";
    const isDrop = outcome === "fall-drop";
    const mainColor = isRingOut ? "#ef4444" : isBarrel ? "#facc15" : isCollision ? "#fb923c" : isDrop ? "#f59e0b" : "#fbbf24";
    const glowColor = isRingOut ? "rgba(239, 68, 68, 0.38)" : isBarrel ? "rgba(250, 204, 21, 0.38)" : "rgba(251, 146, 60, 0.34)";
    const accentColor = isRingOut ? "#fef08a" : isBarrel ? "#fff7ed" : "#fde68a";
    const lift = 12 * z;
    const x1 = p1.sx;
    const y1 = p1.sy - lift;
    const x2 = p2.sx;
    const y2 = p2.sy - lift;
    const dist = Math.hypot(x2 - x1, y2 - y1);
    const arcH = Math.max(24 * z, Math.min(54 * z, dist * 0.34));
    const cx = (x1 + x2) * 0.5;
    const cy = Math.min(y1, y2) - arcH;
    ctx.save();
    ctx.strokeStyle = mainColor;
    ctx.lineWidth = 1.8 * z;
    ctx.globalAlpha = 0.65 + pulse * 0.3;
    ctx.beginPath();
    ctx.ellipse(p2.sx, p2.sy, (11 + pulse * 4) * z, (6 + pulse * 2.2) * z, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo(cx, cy, x2, y2);
    ctx.strokeStyle = "rgba(18, 12, 20, 0.62)";
    ctx.lineWidth = 6.4 * z;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo(cx, cy, x2, y2);
    ctx.strokeStyle = glowColor;
    ctx.lineWidth = 9 * z;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo(cx, cy, x2, y2);
    ctx.strokeStyle = mainColor;
    ctx.lineWidth = 3.2 * z;
    ctx.setLineDash([7 * z, 5 * z]);
    ctx.lineDashOffset = -time * 48 * z;
    ctx.stroke();
    ctx.setLineDash([]);
    const tracerT = time * 1.65 % 1;
    const tr = quadPoint(x1, y1, cx, cy, x2, y2, tracerT);
    ctx.fillStyle = accentColor;
    ctx.beginPath();
    ctx.arc(tr.x, tr.y, 3.2 * z, 0, Math.PI * 2);
    ctx.fill();
    const endTang = quadPoint(x1, y1, cx, cy, x2, y2, 0.99);
    const ang = Math.atan2(endTang.dy, endTang.dx);
    const headLen = 11.5 * z;
    ctx.fillStyle = mainColor;
    ctx.strokeStyle = "#1f161b";
    ctx.lineWidth = 1.4 * z;
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - Math.cos(ang - 0.52) * headLen, y2 - Math.sin(ang - 0.52) * headLen);
    ctx.lineTo(x2 - Math.cos(ang) * headLen * 0.58, y2 - Math.sin(ang) * headLen * 0.58);
    ctx.lineTo(x2 - Math.cos(ang + 0.52) * headLen, y2 - Math.sin(ang + 0.52) * headLen);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    if (isRingOut) {
      drawRingOutSkullBadge(ctx, p2.sx, p2.sy - 29 * z, time, z);
      if (dmgLabel) {
        drawBadgePill(ctx, p2.sx, p2.sy - 51 * z, dmgLabel, "#fef08a", "#ef4444", z);
      }
    } else if (isBarrel) {
      ctx.save();
      ctx.translate(p2.sx, p2.sy - 27 * z);
      ctx.rotate(time * 1.4);
      const sc = 1 + pulse * 0.14;
      ctx.scale(sc, sc);
      ctx.fillStyle = "rgba(249, 115, 22, 0.92)";
      ctx.strokeStyle = "#fef08a";
      ctx.lineWidth = 1.4 * z;
      ctx.beginPath();
      for (let i = 0; i < 16; i++) {
        const a = i / 16 * Math.PI * 2;
        const r = (i % 2 === 0 ? 15 : 8.5) * z;
        if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
      drawBadgePill(ctx, p2.sx, p2.sy - 27 * z, dmgLabel || "BOOM!", "#fef08a", "#f97316", z);
    } else if (isCollision) {
      ctx.save();
      ctx.translate(p2.sx, p2.sy - 24 * z);
      const sc = 1 + pulse * 0.1;
      ctx.scale(sc, sc);
      ctx.fillStyle = "rgba(251, 146, 60, 0.85)";
      ctx.beginPath();
      ctx.moveTo(0, -13 * z);
      ctx.lineTo(4 * z, -4 * z);
      ctx.lineTo(13 * z, 0);
      ctx.lineTo(4 * z, 4 * z);
      ctx.lineTo(0, 13 * z);
      ctx.lineTo(-4 * z, 4 * z);
      ctx.lineTo(-13 * z, 0);
      ctx.lineTo(-4 * z, -4 * z);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
      if (dmgLabel) {
        drawBadgePill(ctx, p2.sx, p2.sy - 26 * z, dmgLabel, "#fef08a", "#fb923c", z);
      }
    } else if (isDrop) {
      const bob = Math.sin(time * 7.5) * 2.5 * z;
      ctx.save();
      ctx.strokeStyle = "#fdba74";
      ctx.lineWidth = 2.4 * z;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(p2.sx - 6 * z, p2.sy - 38 * z + bob);
      ctx.lineTo(p2.sx, p2.sy - 31 * z + bob);
      ctx.lineTo(p2.sx + 6 * z, p2.sy - 38 * z + bob);
      ctx.stroke();
      ctx.restore();
      if (dmgLabel) {
        drawBadgePill(ctx, p2.sx, p2.sy - 22 * z, dmgLabel, "#fed7aa", "#f59e0b", z);
      }
    } else if (dmgLabel) {
      drawBadgePill(ctx, p2.sx, p2.sy - 23 * z, dmgLabel, "#fef08a", "#fbbf24", z);
    }
    ctx.restore();
  }

  // src/render/vfx.ts
  var MAX_PARTICLES = 450;
  var MAX_SHOCKWAVES = 40;
  var MAX_DECALS = 24;
  var MAX_RUNES = 18;
  var MAX_SLASHES = 28;
  var MAX_CONES = 14;
  var MAX_DASHES = 12;
  var MAX_DOMES = 10;
  var MAX_ARROWS = 56;
  var MAX_BEAMS = 12;
  var MAX_PILLARS = 18;
  var MAX_HEAL_HELIXES = 12;
  var MAX_VORTEXES = 18;
  var MAX_BOLTS = 14;
  var MAX_FIREBALLS = 36;
  var MAX_STARBURSTS = 22;
  var MAX_AURORAS = 12;
  var MAX_SUNRAYS = 6;
  var MAX_FLASHES = 8;
  var MAX_SPEEDLINES = 4;
  var MAX_FLOATS = 48;
  var MAX_CACHED_COLORS = 56;
  var TWO_PI2 = Math.PI * 2;
  var HALF_PI = Math.PI * 0.5;
  var DEFAULT_RGB = [255, 232, 168];
  var NAMED_COLORS = {
    white: [255, 255, 255],
    gold: [253, 224, 71],
    orange: [251, 146, 60],
    red: [248, 113, 113],
    crimson: [220, 38, 38],
    cyan: [103, 232, 249],
    emerald: [110, 231, 183],
    violet: [192, 132, 252],
    yellow: [254, 240, 138]
  };
  function clamp5(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }
  function lerp(a, b, t) {
    return a + (b - a) * t;
  }
  function easeOutCubic2(t) {
    const k = 1 - t;
    return 1 - k * k * k;
  }
  function easeOutQuart(t) {
    const k = 1 - t;
    return 1 - k * k * k * k;
  }
  function easeOutExpo(t) {
    return t >= 1 ? 1 : 1 - Math.pow(2, -10 * t);
  }
  function easeInQuad(t) {
    return t * t;
  }
  function easeOutBack(t) {
    const c1 = 1.70158;
    const c3 = c1 + 1;
    const k = t - 1;
    return 1 + c3 * k * k * k + c1 * k * k;
  }
  function rgba(rgb, alpha) {
    const a = alpha < 0 ? 0 : alpha > 1 ? 1 : alpha;
    return `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${a.toFixed(3)})`;
  }
  function mixRgb(a, b, t) {
    return [
      Math.round(lerp(a[0], b[0], t)),
      Math.round(lerp(a[1], b[1], t)),
      Math.round(lerp(a[2], b[2], t))
    ];
  }
  function drawRoundedRect(ctx, x, y, w, h, r) {
    const rr = Math.min(r, w * 0.5, h * 0.5);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  }
  function pushCapped(arr, item, cap) {
    if (arr.length >= cap) arr.shift();
    arr.push(item);
  }
  var SpriteCache = class {
    constructor() {
      __publicField(this, "colorCache", /* @__PURE__ */ new Map());
      __publicField(this, "softGlows", /* @__PURE__ */ new Map());
      __publicField(this, "hotGlows", /* @__PURE__ */ new Map());
      __publicField(this, "starFlares", /* @__PURE__ */ new Map());
      __publicField(this, "smokeDark");
      __publicField(this, "smokeWarm");
      __publicField(this, "smokeDust");
      this.smokeDark = this.createSmokeSprite([38, 32, 34], [20, 18, 22]);
      this.smokeWarm = this.createSmokeSprite([86, 58, 42], [44, 30, 26]);
      this.smokeDust = this.createSmokeSprite([198, 174, 134], [134, 112, 84]);
      const warmList = [
        "#ffffff",
        "#fef08a",
        "#fde047",
        "#fbbf24",
        "#fb923c",
        "#f97316",
        "#ef4444",
        "#dc2626",
        "#6ee7b7",
        "#a7f3d0",
        "#7dd3fc",
        "#38bdf8",
        "#818cf8",
        "#c084fc",
        "#e9d5ff",
        "#f472b6"
      ];
      for (const c of warmList) {
        this.getSoftGlow(c);
        this.getHotGlow(c);
      }
      this.getStarFlare("#ffffff");
      this.getStarFlare("#fef08a");
      this.getStarFlare("#7dd3fc");
      this.getStarFlare("#6ee7b7");
      this.getStarFlare("#c084fc");
      this.getStarFlare("#fb923c");
    }
    parseRgb(color) {
      const cached = this.colorCache.get(color);
      if (cached) return cached;
      let rgb = DEFAULT_RGB;
      const raw = color.trim().toLowerCase();
      if (raw in NAMED_COLORS) {
        rgb = NAMED_COLORS[raw];
      } else if (raw.startsWith("#")) {
        const hex = raw.slice(1);
        if (hex.length === 3) {
          const r = parseInt(hex[0] + hex[0], 16);
          const g = parseInt(hex[1] + hex[1], 16);
          const b = parseInt(hex[2] + hex[2], 16);
          if (!Number.isNaN(r) && !Number.isNaN(g) && !Number.isNaN(b)) {
            rgb = [r, g, b];
          }
        } else if (hex.length >= 6) {
          const r = parseInt(hex.slice(0, 2), 16);
          const g = parseInt(hex.slice(2, 4), 16);
          const b = parseInt(hex.slice(4, 6), 16);
          if (!Number.isNaN(r) && !Number.isNaN(g) && !Number.isNaN(b)) {
            rgb = [r, g, b];
          }
        }
      } else if (raw.startsWith("rgb")) {
        const parts = raw.match(/[\d.]+/g);
        if (parts && parts.length >= 3) {
          rgb = [
            clamp5(Math.round(Number(parts[0])), 0, 255),
            clamp5(Math.round(Number(parts[1])), 0, 255),
            clamp5(Math.round(Number(parts[2])), 0, 255)
          ];
        }
      }
      if (this.colorCache.size < 256) {
        this.colorCache.set(color, rgb);
      }
      return rgb;
    }
    evictIfFull(map) {
      if (map.size >= MAX_CACHED_COLORS) {
        const firstKey = map.keys().next().value;
        if (firstKey !== void 0) map.delete(firstKey);
      }
    }
    getSoftGlow(color) {
      const rgb = this.parseRgb(color);
      const key = `${rgb[0]},${rgb[1]},${rgb[2]}`;
      const hit = this.softGlows.get(key);
      if (hit) return hit;
      this.evictIfFull(this.softGlows);
      const size = 96;
      const half = size * 0.5;
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const g = canvas.getContext("2d");
      if (g) {
        const grad = g.createRadialGradient(half, half, 0, half, half, half);
        grad.addColorStop(0, rgba(rgb, 1));
        grad.addColorStop(0.22, rgba(rgb, 0.72));
        grad.addColorStop(0.5, rgba(rgb, 0.24));
        grad.addColorStop(0.8, rgba(rgb, 0.05));
        grad.addColorStop(1, rgba(rgb, 0));
        g.fillStyle = grad;
        g.fillRect(0, 0, size, size);
      }
      this.softGlows.set(key, canvas);
      return canvas;
    }
    getHotGlow(color) {
      const rgb = this.parseRgb(color);
      const key = `${rgb[0]},${rgb[1]},${rgb[2]}`;
      const hit = this.hotGlows.get(key);
      if (hit) return hit;
      this.evictIfFull(this.hotGlows);
      const size = 96;
      const half = size * 0.5;
      const core = mixRgb(rgb, [255, 255, 255], 0.88);
      const mid = mixRgb(rgb, [255, 255, 255], 0.35);
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const g = canvas.getContext("2d");
      if (g) {
        const grad = g.createRadialGradient(half, half, 0, half, half, half);
        grad.addColorStop(0, rgba(core, 1));
        grad.addColorStop(0.16, rgba(mid, 0.92));
        grad.addColorStop(0.38, rgba(rgb, 0.5));
        grad.addColorStop(0.7, rgba(rgb, 0.12));
        grad.addColorStop(1, rgba(rgb, 0));
        g.fillStyle = grad;
        g.fillRect(0, 0, size, size);
      }
      this.hotGlows.set(key, canvas);
      return canvas;
    }
    getStarFlare(color) {
      const rgb = this.parseRgb(color);
      const key = `${rgb[0]},${rgb[1]},${rgb[2]}`;
      const hit = this.starFlares.get(key);
      if (hit) return hit;
      this.evictIfFull(this.starFlares);
      const size = 128;
      const half = size * 0.5;
      const core = mixRgb(rgb, [255, 255, 255], 0.85);
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const g = canvas.getContext("2d");
      if (g) {
        const halo = g.createRadialGradient(half, half, 0, half, half, half * 0.72);
        halo.addColorStop(0, rgba(core, 1));
        halo.addColorStop(0.22, rgba(rgb, 0.55));
        halo.addColorStop(0.6, rgba(rgb, 0.1));
        halo.addColorStop(1, rgba(rgb, 0));
        g.fillStyle = halo;
        g.fillRect(0, 0, size, size);
        g.save();
        g.translate(half, half);
        g.globalCompositeOperation = "lighter";
        for (let i = 0; i < 4; i++) {
          const longR = i % 2 === 0 ? half * 0.96 : half * 0.76;
          const thick = i % 2 === 0 ? 5.2 : 3.6;
          const grad = g.createLinearGradient(-longR, 0, longR, 0);
          grad.addColorStop(0, rgba(rgb, 0));
          grad.addColorStop(0.35, rgba(rgb, 0.45));
          grad.addColorStop(0.5, rgba(core, 1));
          grad.addColorStop(0.65, rgba(rgb, 0.45));
          grad.addColorStop(1, rgba(rgb, 0));
          g.fillStyle = grad;
          g.beginPath();
          g.moveTo(-longR, 0);
          g.quadraticCurveTo(0, -thick, longR, 0);
          g.quadraticCurveTo(0, thick, -longR, 0);
          g.closePath();
          g.fill();
          g.rotate(Math.PI * 0.5);
        }
        g.rotate(Math.PI * 0.25);
        for (let i = 0; i < 2; i++) {
          const r = half * 0.46;
          const grad = g.createLinearGradient(-r, 0, r, 0);
          grad.addColorStop(0, rgba(rgb, 0));
          grad.addColorStop(0.5, rgba(core, 0.72));
          grad.addColorStop(1, rgba(rgb, 0));
          g.fillStyle = grad;
          g.beginPath();
          g.moveTo(-r, 0);
          g.quadraticCurveTo(0, -2.2, r, 0);
          g.quadraticCurveTo(0, 2.2, -r, 0);
          g.closePath();
          g.fill();
          g.rotate(Math.PI * 0.5);
        }
        g.restore();
      }
      this.starFlares.set(key, canvas);
      return canvas;
    }
    getSmokeSprite(variant) {
      if (variant === "dust") return this.smokeDust;
      if (variant === "warm") return this.smokeWarm;
      return this.smokeDark;
    }
    createSmokeSprite(inner, outer) {
      const size = 96;
      const half = size * 0.5;
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const g = canvas.getContext("2d");
      if (g) {
        const lobes = [
          { x: 0, y: 0, r: 0.76 },
          { x: -0.22, y: -0.1, r: 0.52 },
          { x: 0.22, y: -0.06, r: 0.5 },
          { x: -0.1, y: 0.2, r: 0.48 },
          { x: 0.16, y: 0.18, r: 0.46 }
        ];
        for (const l of lobes) {
          const lx = half + l.x * half;
          const ly = half + l.y * half;
          const lr = l.r * half;
          const grad = g.createRadialGradient(lx, ly, lr * 0.08, lx, ly, lr);
          grad.addColorStop(0, rgba(inner, 0.56));
          grad.addColorStop(0.5, rgba(outer, 0.34));
          grad.addColorStop(1, rgba(outer, 0));
          g.fillStyle = grad;
          g.beginPath();
          g.arc(lx, ly, lr, 0, TWO_PI2);
          g.fill();
        }
      }
      return canvas;
    }
  };
  var VFXEngine = class {
    constructor() {
      __publicField(this, "sprites");
      __publicField(this, "time", 0);
      __publicField(this, "particles", []);
      __publicField(this, "particleCursor", 0);
      __publicField(this, "shockwaves", []);
      __publicField(this, "decals", []);
      __publicField(this, "runes", []);
      __publicField(this, "slashes", []);
      __publicField(this, "cones", []);
      __publicField(this, "dashes", []);
      __publicField(this, "domes", []);
      __publicField(this, "arrows", []);
      __publicField(this, "beams", []);
      __publicField(this, "pillars", []);
      __publicField(this, "helixes", []);
      __publicField(this, "vortexes", []);
      __publicField(this, "bolts", []);
      __publicField(this, "fireballs", []);
      __publicField(this, "starbursts", []);
      __publicField(this, "auroras", []);
      __publicField(this, "sunrays", []);
      __publicField(this, "flashes", []);
      __publicField(this, "speedlines", []);
      __publicField(this, "floats", []);
      this.sprites = new SpriteCache();
      for (let i = 0; i < MAX_PARTICLES; i++) {
        this.particles.push({
          active: false,
          x: 0,
          y: 0,
          vx: 0,
          vy: 0,
          size: 1,
          scaleEnd: 0,
          color: "#ffffff",
          rgb: [255, 255, 255],
          life: 0,
          max: 1,
          delay: 0,
          gravity: 0,
          drag: 1,
          kind: "spark",
          rot: 0,
          vrot: 0,
          additive: true,
          glowScale: 2,
          swayAmp: 0,
          swayFreq: 0,
          phase: 0,
          floorY: Number.POSITIVE_INFINITY,
          bounced: false
        });
      }
    }
    // -------------------------------------------------------------------------
    // Low-level Helpers
    // -------------------------------------------------------------------------
    allocParticle() {
      const n = this.particles.length;
      const scan = Math.min(48, n);
      for (let i = 0; i < scan; i++) {
        const idx = (this.particleCursor + i) % n;
        const p = this.particles[idx];
        if (!p.active) {
          this.particleCursor = (idx + 1) % n;
          return p;
        }
      }
      let bestIdx = this.particleCursor;
      let bestRatio = 2;
      for (let i = 0; i < 24; i++) {
        const idx = (this.particleCursor + i) % n;
        const p = this.particles[idx];
        const ratio = p.max > 0 ? p.life / p.max : 0;
        if (ratio < bestRatio) {
          bestRatio = ratio;
          bestIdx = idx;
        }
      }
      this.particleCursor = (bestIdx + 1) % n;
      return this.particles[bestIdx];
    }
    emitParticle(opts) {
      const p = this.allocParticle();
      p.active = true;
      p.x = opts.x;
      p.y = opts.y;
      p.vx = opts.vx;
      p.vy = opts.vy;
      p.size = opts.size;
      p.scaleEnd = opts.scaleEnd ?? (opts.kind === "smoke" ? 2.1 : 0.15);
      p.color = opts.color;
      p.rgb = this.sprites.parseRgb(opts.color);
      p.life = opts.life;
      p.max = Math.max(0.01, opts.life);
      p.delay = opts.delay ?? 0;
      p.gravity = opts.gravity ?? 0;
      p.drag = opts.drag ?? 0.96;
      p.kind = opts.kind;
      p.rot = opts.rot ?? Math.random() * TWO_PI2;
      p.vrot = opts.vrot ?? 0;
      p.additive = opts.additive ?? (opts.kind !== "smoke" && opts.kind !== "wood_splinter");
      p.glowScale = opts.glowScale ?? 2.6;
      p.swayAmp = opts.swayAmp ?? 0;
      p.swayFreq = opts.swayFreq ?? 0;
      p.phase = opts.phase ?? Math.random() * TWO_PI2;
      p.floorY = opts.floorY ?? Number.POSITIVE_INFINITY;
      p.bounced = false;
    }
    addShockwave(opts) {
      pushCapped(
        this.shockwaves,
        {
          x: opts.x,
          y: opts.y,
          rx0: opts.rx0,
          rx1: opts.rx1,
          ratio: opts.ratio ?? 0.5,
          color: opts.color,
          rgb: this.sprites.parseRgb(opts.color),
          width: opts.width,
          life: opts.life,
          max: Math.max(0.01, opts.life),
          delay: opts.delay ?? 0,
          innerGlow: opts.innerGlow ?? 0.45,
          angle: opts.angle ?? 0,
          frontOnly: opts.frontOnly ?? false
        },
        MAX_SHOCKWAVES
      );
    }
    addFireball(opts) {
      pushCapped(
        this.fireballs,
        {
          x: opts.x,
          y: opts.y,
          r0: opts.r0,
          r1: opts.r1,
          color: opts.color,
          rgb: this.sprites.parseRgb(opts.color),
          life: opts.life,
          max: Math.max(0.01, opts.life),
          delay: opts.delay ?? 0,
          hotCore: opts.hotCore ?? true,
          driftY: opts.driftY ?? -14
        },
        MAX_FIREBALLS
      );
    }
    addStarBurst(opts) {
      pushCapped(
        this.starbursts,
        {
          x: opts.x,
          y: opts.y,
          r0: opts.r0,
          r1: opts.r1,
          points: opts.points,
          rot: Math.random() * TWO_PI2,
          spin: opts.spin ?? 0,
          color: opts.color,
          rgb: this.sprites.parseRgb(opts.color),
          life: opts.life,
          max: Math.max(0.01, opts.life),
          delay: opts.delay ?? 0,
          jagged: opts.jagged ?? true
        },
        MAX_STARBURSTS
      );
    }
    drawGlow(ctx, x, y, radius, color, alpha, hot = false) {
      if (alpha <= 5e-3 || radius <= 0.5) return;
      const sprite = hot ? this.sprites.getHotGlow(color) : this.sprites.getSoftGlow(color);
      const prevAlpha = ctx.globalAlpha;
      ctx.globalAlpha = prevAlpha * Math.min(1, alpha);
      ctx.drawImage(sprite, x - radius, y - radius, radius * 2, radius * 2);
      ctx.globalAlpha = prevAlpha;
    }
    drawStarFlare(ctx, x, y, radius, color, alpha, rot = 0) {
      if (alpha <= 5e-3 || radius <= 1) return;
      const sprite = this.sprites.getStarFlare(color);
      ctx.save();
      ctx.translate(x, y);
      if (rot !== 0) ctx.rotate(rot);
      ctx.globalAlpha *= Math.min(1, alpha);
      ctx.drawImage(sprite, -radius, -radius, radius * 2, radius * 2);
      ctx.restore();
    }
    spawnSparkBurst(x, y, color, count, speed, zoom, options) {
      const center = options?.angleCenter ?? 0;
      const spread = options?.spread ?? TWO_PI2;
      const kind = options?.kind ?? "spark";
      for (let i = 0; i < count; i++) {
        const a = center + (Math.random() - 0.5) * spread;
        const spd = speed * (0.4 + Math.random() * 0.8) * zoom;
        const life = lerp(options?.lifeMin ?? 0.24, options?.lifeMax ?? 0.52, Math.random());
        const size = lerp(options?.sizeMin ?? 2.2, options?.sizeMax ?? 4.8, Math.random()) * zoom;
        this.emitParticle({
          x: x + (Math.random() - 0.5) * 6 * zoom,
          y: y + (Math.random() - 0.5) * 6 * zoom,
          vx: Math.cos(a) * spd,
          vy: Math.sin(a) * spd,
          size,
          color: i % 4 === 0 && kind === "spark" ? "#ffffff" : color,
          life,
          delay: options?.delayMax ? Math.random() * options.delayMax : 0,
          gravity: (options?.gravity ?? 120) * zoom,
          drag: kind === "spark" ? 0.92 : 0.95,
          kind,
          rot: a,
          vrot: kind === "spark" ? 0 : (Math.random() - 0.5) * 8,
          glowScale: kind === "spark" ? 2.4 : 2.8
        });
      }
    }
    spawnFeatherBurst(x, y, colors, count, speed, zoom, upwardBias = -70) {
      for (let i = 0; i < count; i++) {
        const a = Math.random() * TWO_PI2;
        const spd = speed * (0.35 + Math.random() * 0.95) * zoom;
        const color = colors[i % colors.length];
        this.emitParticle({
          x: x + (Math.random() - 0.5) * 14 * zoom,
          y: y + (Math.random() - 0.5) * 10 * zoom,
          vx: Math.cos(a) * spd,
          vy: Math.sin(a) * spd * 0.72 + upwardBias * zoom,
          size: (5.2 + Math.random() * 5.2) * zoom,
          scaleEnd: 0.75,
          color,
          life: 0.85 + Math.random() * 0.85,
          gravity: 56 * zoom,
          drag: 0.94,
          kind: "feather",
          rot: Math.random() * TWO_PI2,
          vrot: (Math.random() - 0.5) * 5.5,
          additive: false,
          glowScale: 1.5,
          swayAmp: (24 + Math.random() * 28) * zoom,
          swayFreq: 3.4 + Math.random() * 2.8
        });
      }
    }
    spawnSmokePuffs(x, y, count, speed, zoom, variant, sizeMin = 14, sizeMax = 28, delayMax = 0.14) {
      const color = variant === "dust" ? "#d4be96" : variant === "warm" ? "#6b4736" : "#2c2528";
      for (let i = 0; i < count; i++) {
        const a = Math.random() * TWO_PI2;
        const spd = speed * (0.25 + Math.random() * 0.85) * zoom;
        this.emitParticle({
          x: x + (Math.random() - 0.5) * 14 * zoom,
          y: y + (Math.random() - 0.5) * 8 * zoom,
          vx: Math.cos(a) * spd,
          vy: Math.sin(a) * spd * 0.48 - (18 + Math.random() * 34) * zoom,
          size: lerp(sizeMin, sizeMax, Math.random()) * zoom,
          scaleEnd: variant === "dust" ? 1.85 : 2.35,
          color,
          life: 0.65 + Math.random() * 0.75,
          delay: Math.random() * delayMax,
          gravity: -24 * zoom,
          drag: 0.93,
          kind: "smoke",
          rot: Math.random() * TWO_PI2,
          vrot: (Math.random() - 0.5) * 0.85,
          additive: false
        });
      }
    }
    spawnWoodSplinters(x, y, count, speed, zoom, floorY) {
      const palette = ["#b8834a", "#9c6838", "#cfa064", "#6f4824"];
      for (let i = 0; i < count; i++) {
        const a = -Math.PI * 0.15 - Math.random() * Math.PI * 0.7;
        const spreadSide = Math.random() < 0.5 ? -1 : 1;
        const spd = speed * (0.45 + Math.random() * 0.85) * zoom;
        this.emitParticle({
          x: x + (Math.random() - 0.5) * 12 * zoom,
          y: y + (Math.random() - 0.5) * 10 * zoom,
          vx: Math.cos(a) * spd * 0.85 + spreadSide * (24 + Math.random() * 48) * zoom,
          vy: Math.sin(a) * spd - (38 + Math.random() * 55) * zoom,
          size: (5 + Math.random() * 7) * zoom,
          scaleEnd: 0.85,
          color: palette[i % palette.length],
          life: 0.62 + Math.random() * 0.52,
          gravity: 430 * zoom,
          drag: 0.98,
          kind: "wood_splinter",
          rot: Math.random() * TWO_PI2,
          vrot: (Math.random() - 0.5) * 18,
          additive: false,
          floorY
        });
      }
    }
    // -------------------------------------------------------------------------
    // Public Decals / Runes / Screen Overlays
    // -------------------------------------------------------------------------
    addScorchDecal(x, y, rx, ry) {
      const seed = Math.random() * 1e3;
      const tendrils = [];
      const tendrilCount = 9;
      for (let i = 0; i < tendrilCount; i++) {
        tendrils.push({
          angle: i / tendrilCount * TWO_PI2 + (Math.random() - 0.5) * 0.42,
          len: 0.72 + Math.random() * 0.62,
          w: 0.14 + Math.random() * 0.16
        });
      }
      const cracks = [];
      const crackCount = 6;
      for (let c = 0; c < crackCount; c++) {
        const a = c / crackCount * TWO_PI2 + (Math.random() - 0.5) * 0.5;
        const segs = [{ x: 0, y: 0 }];
        let rFrac = 0;
        for (let s = 0; s < 3; s++) {
          rFrac += 0.22 + Math.random() * 0.16;
          const ja = a + (Math.random() - 0.5) * 0.48;
          segs.push({
            x: Math.cos(ja) * rx * rFrac,
            y: Math.sin(ja) * ry * rFrac
          });
        }
        cracks.push(segs);
      }
      pushCapped(
        this.decals,
        {
          x,
          y,
          rx,
          ry,
          rot: (Math.random() - 0.5) * 0.28,
          seed,
          tendrils,
          cracks,
          emberLife: 5.5,
          emberMax: 5.5,
          alpha: 0.92
        },
        MAX_DECALS
      );
    }
    addGroundRune(x, y, r, color, life) {
      pushCapped(
        this.runes,
        {
          x,
          y,
          r,
          color,
          rgb: this.sprites.parseRgb(color),
          life,
          max: Math.max(0.1, life),
          delay: 0,
          rot: Math.random() * TWO_PI2,
          spin: 0.75 + Math.random() * 0.45,
          sides: 6,
          ratio: 0.5
        },
        MAX_RUNES
      );
    }
    triggerFlash(color, alpha, dur) {
      const safeDur = Math.max(0.05, dur);
      pushCapped(
        this.flashes,
        {
          color,
          rgb: this.sprites.parseRgb(color),
          alpha: clamp5(alpha, 0, 1),
          life: safeDur,
          max: safeDur,
          additive: true,
          vignette: alpha >= 0.22
        },
        MAX_FLASHES
      );
    }
    triggerSpeedlines(color, dur, intensity) {
      const safeDur = Math.max(0.06, dur);
      pushCapped(
        this.speedlines,
        {
          color,
          rgb: this.sprites.parseRgb(color),
          intensity: clamp5(intensity, 0.1, 1.5),
          life: safeDur,
          max: safeDur,
          seed: Math.random() * 1e3,
          chromatic: intensity >= 0.55
        },
        MAX_SPEEDLINES
      );
    }
    // -------------------------------------------------------------------------
    // Floating Combat Texts
    // -------------------------------------------------------------------------
    pushFloat(x, y, text, color, size, life, sub) {
      let fx = x;
      let fy = y;
      for (let pass = 0; pass < 3; pass++) {
        let moved = false;
        for (const existing of this.floats) {
          if (Math.abs(existing.x - fx) < 108 && Math.abs(existing.y - fy) < 42) {
            fy -= 38;
            moved = true;
          }
        }
        if (!moved) break;
      }
      const upperSub = sub ? sub.toUpperCase() : "";
      const upperTxt = text.toUpperCase();
      const glow = size >= 20 || upperSub.includes("COSTAS") || upperSub.includes("CR\xCDT") || upperSub.includes("CRIT") || upperSub.includes("EXPLOS") || upperSub.includes("ALTURA") || upperSub.includes("RING") || upperTxt.includes("BOOM") || upperTxt.includes("LEVEL") || upperTxt.includes("ABISMO");
      pushCapped(
        this.floats,
        {
          x: fx,
          y: fy,
          text,
          color,
          rgb: this.sprites.parseRgb(color),
          size,
          life,
          max: Math.max(0.1, life),
          sub,
          glow
        },
        MAX_FLOATS
      );
    }
    // -------------------------------------------------------------------------
    // Rich Skill FX Methods
    // -------------------------------------------------------------------------
    playSlash(x, y, color, zoom, heavy = false) {
      const baseAngle = (Math.random() - 0.5) * 0.8 - 0.45;
      const r = (heavy ? 54 : 40) * zoom;
      pushCapped(
        this.slashes,
        {
          x,
          y,
          r,
          angle: baseAngle,
          sweep: heavy ? 2.55 : 2.15,
          width: (heavy ? 18 : 12) * zoom,
          color,
          rgb: this.sprites.parseRgb(color),
          life: heavy ? 0.34 : 0.25,
          max: heavy ? 0.34 : 0.25,
          delay: 0,
          double: true,
          claw: false,
          curve: 0.72
        },
        MAX_SLASHES
      );
      if (heavy) {
        pushCapped(
          this.slashes,
          {
            x,
            y,
            r: r * 1.12,
            angle: baseAngle + Math.PI * 0.58,
            sweep: 2.35,
            width: 14 * zoom,
            color: "#fef08a",
            rgb: this.sprites.parseRgb("#fef08a"),
            life: 0.32,
            max: 0.32,
            delay: 0.055,
            double: true,
            claw: false,
            curve: 0.68
          },
          MAX_SLASHES
        );
        this.addShockwave({
          x,
          y: y + 18 * zoom,
          rx0: 10 * zoom,
          rx1: 58 * zoom,
          color,
          width: 4.5 * zoom,
          life: 0.34,
          innerGlow: 0.35
        });
        this.addStarBurst({
          x,
          y,
          r0: 8 * zoom,
          r1: 42 * zoom,
          points: 4,
          color: "#ffffff",
          life: 0.18,
          spin: 2.2,
          jagged: false
        });
        this.triggerFlash(color, 0.12, 0.12);
      }
      this.spawnSparkBurst(x, y, color, heavy ? 20 : 12, heavy ? 235 : 175, zoom, {
        angleCenter: baseAngle + 0.6,
        spread: 1.5,
        gravity: 140,
        sizeMin: 2.4,
        sizeMax: heavy ? 5.2 : 4,
        lifeMin: 0.18,
        lifeMax: 0.42
      });
    }
    playShieldSlam(x, y, dirX, dirY, zoom) {
      const len = Math.hypot(dirX, dirY);
      const nx = len > 1e-3 ? dirX / len : 1;
      const ny = len > 1e-3 ? dirY / len : 0;
      for (let i = 0; i < 3; i++) {
        pushCapped(
          this.cones,
          {
            x: x + nx * (i * 12) * zoom,
            y: y + ny * (i * 8) * zoom,
            dirX: nx,
            dirY: ny,
            r0: (14 + i * 6) * zoom,
            r1: (62 + i * 24) * zoom,
            spread: 1.32 - i * 0.12,
            color: i === 0 ? "#fef08a" : "#7dd3fc",
            rgb: this.sprites.parseRgb(i === 0 ? "#fef08a" : "#7dd3fc"),
            life: 0.34,
            max: 0.34,
            delay: i * 0.045
          },
          MAX_CONES
        );
      }
      this.addShockwave({
        x: x + nx * 12 * zoom,
        y: y + 18 * zoom + ny * 6 * zoom,
        rx0: 10 * zoom,
        rx1: 68 * zoom,
        color: "#f6e7be",
        width: 5.5 * zoom,
        life: 0.38,
        innerGlow: 0.42
      });
      this.addStarBurst({
        x: x + nx * 8 * zoom,
        y,
        r0: 10 * zoom,
        r1: 48 * zoom,
        points: 8,
        color: "#fef08a",
        life: 0.22,
        spin: 1.6,
        jagged: true
      });
      this.spawnSmokePuffs(
        x + nx * 14 * zoom,
        y + 18 * zoom,
        7,
        75,
        zoom,
        "dust",
        11,
        20,
        0.06
      );
      this.spawnSparkBurst(x, y, "#fef08a", 16, 220, zoom, {
        angleCenter: Math.atan2(ny, nx),
        spread: 1.35,
        gravity: 160,
        sizeMin: 2.6,
        sizeMax: 5,
        lifeMin: 0.22,
        lifeMax: 0.46
      });
    }
    playSolarDash(x1, y1, x2, y2, zoom) {
      const orbs = [];
      for (let i = 0; i < 8; i++) {
        orbs.push({
          t: (i + 0.5) / 8,
          off: (Math.random() - 0.5) * 18 * zoom,
          r: (5 + Math.random() * 6) * zoom,
          phase: Math.random() * TWO_PI2
        });
      }
      pushCapped(
        this.dashes,
        {
          x1,
          y1,
          x2,
          y2,
          color: "#fde047",
          rgb: this.sprites.parseRgb("#fde047"),
          zoom,
          life: 0.48,
          max: 0.48,
          orbs
        },
        MAX_DASHES
      );
      const dx = x2 - x1;
      const dy = y2 - y1;
      const angle = Math.atan2(dy, dx);
      for (let i = 0; i < 16; i++) {
        const t = i / 15;
        const px = lerp(x1, x2, t);
        const py = lerp(y1, y2, t);
        this.emitParticle({
          x: px + (Math.random() - 0.5) * 10 * zoom,
          y: py + (Math.random() - 0.5) * 10 * zoom,
          vx: -Math.cos(angle) * (40 + Math.random() * 90) * zoom,
          vy: -Math.sin(angle) * (40 + Math.random() * 90) * zoom - 15 * zoom,
          size: (3 + Math.random() * 3.5) * zoom,
          color: i % 3 === 0 ? "#ffffff" : "#fde047",
          life: 0.34 + Math.random() * 0.28,
          delay: t * 0.08,
          gravity: -25 * zoom,
          drag: 0.92,
          kind: "ember",
          glowScale: 3
        });
      }
      this.addStarBurst({
        x: x2,
        y: y2,
        r0: 10 * zoom,
        r1: 52 * zoom,
        points: 6,
        color: "#fef08a",
        life: 0.26,
        delay: 0.05,
        spin: 2,
        jagged: false
      });
      this.addShockwave({
        x: x2,
        y: y2 + 16 * zoom,
        rx0: 10 * zoom,
        rx1: 52 * zoom,
        color: "#fde047",
        width: 4 * zoom,
        life: 0.36,
        delay: 0.04,
        innerGlow: 0.4
      });
    }
    playBastion(x, y, zoom) {
      pushCapped(
        this.domes,
        {
          x,
          y,
          r: 42 * zoom,
          h: 64 * zoom,
          zoom,
          life: 0.92,
          max: 0.92,
          rot: 0
        },
        MAX_DOMES
      );
      this.addGroundRune(x, y + 6 * zoom, 44 * zoom, "#7dd3fc", 0.95);
      this.addShockwave({
        x,
        y: y + 6 * zoom,
        rx0: 12 * zoom,
        rx1: 58 * zoom,
        color: "#fde047",
        width: 4 * zoom,
        life: 0.45,
        innerGlow: 0.38
      });
      for (let i = 0; i < 16; i++) {
        const a = i / 16 * TWO_PI2;
        this.emitParticle({
          x: x + Math.cos(a) * 32 * zoom,
          y: y + 6 * zoom + Math.sin(a) * 14 * zoom,
          vx: Math.cos(a) * 12 * zoom,
          vy: -(52 + Math.random() * 68) * zoom,
          size: (3 + Math.random() * 2.5) * zoom,
          color: i % 2 === 0 ? "#7dd3fc" : "#fef08a",
          life: 0.55 + Math.random() * 0.35,
          delay: Math.random() * 0.16,
          gravity: -18 * zoom,
          drag: 0.95,
          kind: i % 4 === 0 ? "ring_spark" : "spark",
          glowScale: 2.8
        });
      }
    }
    playArrow(x1, y1, x2, y2, arc, color, zoom, heavy = false) {
      const dist = Math.hypot(x2 - x1, y2 - y1);
      const dur = clamp5(0.18 + dist / (1600 * Math.max(0.5, zoom)), 0.18, 0.42);
      pushCapped(
        this.arrows,
        {
          x1,
          y1,
          x2,
          y2,
          arc,
          color,
          rgb: this.sprites.parseRgb(color),
          zoom,
          heavy,
          rain: false,
          life: dur,
          max: dur,
          delay: 0,
          impacted: false
        },
        MAX_ARROWS
      );
    }
    playArrowRain(centerX, centerY, offsets, color, zoom) {
      const pts = offsets.length > 0 ? offsets : [{ x: 0, y: 0 }];
      const count = 14;
      for (let i = 0; i < count; i++) {
        const off = pts[i % pts.length];
        const scatterX = (Math.random() - 0.5) * 24 * zoom;
        const scatterY = (Math.random() - 0.5) * 12 * zoom;
        const tx = centerX + off.x + scatterX;
        const ty = centerY + off.y + scatterY;
        const driftX = (110 + (Math.random() - 0.5) * 34) * zoom;
        const dropH = (430 + Math.random() * 90) * zoom;
        const delay = i * 0.038 + Math.random() * 0.025;
        pushCapped(
          this.arrows,
          {
            x1: tx - driftX,
            y1: ty - dropH,
            x2: tx,
            y2: ty,
            arc: 22 * zoom,
            color,
            rgb: this.sprites.parseRgb(color),
            zoom,
            heavy: i % 5 === 0,
            rain: true,
            life: 0.24,
            max: 0.24,
            delay,
            impacted: false
          },
          MAX_ARROWS
        );
      }
      this.addGroundRune(centerX, centerY + 4 * zoom, 62 * zoom, color, 0.85);
      this.addShockwave({
        x: centerX,
        y: centerY + 4 * zoom,
        rx0: 18 * zoom,
        rx1: 86 * zoom,
        color,
        width: 3.5 * zoom,
        life: 0.52,
        delay: 0.2,
        innerGlow: 0.3
      });
    }
    playSolarBeam(x1, y1, x2, y2, zoom) {
      pushCapped(
        this.beams,
        {
          x1,
          y1,
          x2,
          y2,
          color: "#fde047",
          rgb: this.sprites.parseRgb("#fde047"),
          zoom,
          width: 18 * zoom,
          life: 0.52,
          max: 0.52,
          phase: Math.random() * TWO_PI2
        },
        MAX_BEAMS
      );
      this.addShockwave({
        x: x2,
        y: y2 + 16 * zoom,
        rx0: 10 * zoom,
        rx1: 64 * zoom,
        color: "#fef08a",
        width: 5 * zoom,
        life: 0.42,
        innerGlow: 0.5
      });
      this.addStarBurst({
        x: x2,
        y: y2,
        r0: 12 * zoom,
        r1: 54 * zoom,
        points: 6,
        color: "#fef08a",
        life: 0.34,
        spin: 1.8,
        jagged: false
      });
      this.triggerFlash("#fef08a", 0.14, 0.16);
      for (let i = 0; i < 18; i++) {
        const t = Math.random();
        const bx = lerp(x1, x2, t);
        const by = lerp(y1, y2, t);
        this.emitParticle({
          x: bx,
          y: by,
          vx: (Math.random() - 0.5) * 90 * zoom,
          vy: (Math.random() - 0.5) * 90 * zoom - 25 * zoom,
          size: (2.6 + Math.random() * 3.4) * zoom,
          color: i % 3 === 0 ? "#ffffff" : i % 2 === 0 ? "#fde047" : "#fb923c",
          life: 0.28 + Math.random() * 0.34,
          gravity: -20 * zoom,
          drag: 0.94,
          kind: i % 2 === 0 ? "ember" : "spark",
          glowScale: 2.8
        });
      }
    }
    playLightPillar(x, y, color, zoom, big = false) {
      const w = (big ? 86 : 48) * zoom;
      const h = (big ? 580 : 440) * zoom;
      pushCapped(
        this.pillars,
        {
          x,
          y,
          w,
          h,
          color,
          rgb: this.sprites.parseRgb(color),
          life: big ? 0.85 : 0.62,
          max: big ? 0.85 : 0.62,
          delay: 0,
          big,
          soft: false,
          rise: false
        },
        MAX_PILLARS
      );
      this.addGroundRune(x, y + 6 * zoom, (big ? 74 : 44) * zoom, color, big ? 1.15 : 0.82);
      this.addShockwave({
        x,
        y: y + 6 * zoom,
        rx0: 10 * zoom,
        rx1: (big ? 112 : 66) * zoom,
        color,
        width: (big ? 7 : 4.5) * zoom,
        life: big ? 0.58 : 0.42,
        innerGlow: 0.55
      });
      if (big) {
        this.addShockwave({
          x,
          y: y + 6 * zoom,
          rx0: 18 * zoom,
          rx1: 148 * zoom,
          color: "#fef08a",
          width: 3.5 * zoom,
          life: 0.66,
          delay: 0.09,
          innerGlow: 0.28
        });
        this.triggerFlash(color, 0.2, 0.22);
      }
      const moteCount = big ? 28 : 16;
      for (let i = 0; i < moteCount; i++) {
        const a = Math.random() * TWO_PI2;
        const rr = Math.random() * (big ? 48 : 26) * zoom;
        this.emitParticle({
          x: x + Math.cos(a) * rr,
          y: y + Math.sin(a) * rr * 0.42,
          vx: (Math.random() - 0.5) * 28 * zoom,
          vy: -(85 + Math.random() * (big ? 150 : 95)) * zoom,
          size: (2.8 + Math.random() * 3.8) * zoom,
          color: i % 3 === 0 ? "#ffffff" : color,
          life: 0.55 + Math.random() * 0.55,
          delay: Math.random() * 0.16,
          gravity: -35 * zoom,
          drag: 0.96,
          kind: i % 4 === 0 ? "ring_spark" : "ember",
          glowScale: 3,
          swayAmp: 12 * zoom,
          swayFreq: 4 + Math.random() * 2
        });
      }
    }
    playHealSpiral(x, y, zoom) {
      pushCapped(
        this.pillars,
        {
          x,
          y,
          w: 44 * zoom,
          h: 195 * zoom,
          color: "#6ee7b7",
          rgb: this.sprites.parseRgb("#6ee7b7"),
          life: 0.78,
          max: 0.78,
          delay: 0,
          big: false,
          soft: true,
          rise: true
        },
        MAX_PILLARS
      );
      pushCapped(
        this.helixes,
        {
          x,
          y,
          r: 30 * zoom,
          h: 88 * zoom,
          color: "#6ee7b7",
          rgb: this.sprites.parseRgb("#6ee7b7"),
          life: 0.88,
          max: 0.88,
          zoom,
          phase: Math.random() * TWO_PI2
        },
        MAX_HEAL_HELIXES
      );
      this.addGroundRune(x, y + 6 * zoom, 38 * zoom, "#6ee7b7", 1.05);
      this.addShockwave({
        x,
        y: y + 6 * zoom,
        rx0: 10 * zoom,
        rx1: 54 * zoom,
        color: "#a7f3d0",
        width: 3.5 * zoom,
        life: 0.52,
        innerGlow: 0.35
      });
      for (let i = 0; i < 14; i++) {
        const a = i / 14 * TWO_PI2;
        const rr = (12 + Math.random() * 22) * zoom;
        this.emitParticle({
          x: x + Math.cos(a) * rr,
          y: y + Math.sin(a) * rr * 0.45 - Math.random() * 14 * zoom,
          vx: Math.cos(a) * 14 * zoom,
          vy: -(52 + Math.random() * 58) * zoom,
          size: (4.6 + Math.random() * 3.8) * zoom,
          scaleEnd: 0.35,
          color: i % 3 === 0 ? "#fef08a" : "#a7f3d0",
          life: 0.7 + Math.random() * 0.48,
          delay: Math.random() * 0.24,
          gravity: -16 * zoom,
          drag: 0.96,
          kind: i % 3 === 2 ? "petal" : "cross_plus",
          glowScale: 2.4,
          swayAmp: 12 * zoom,
          swayFreq: 3.5 + Math.random() * 2
        });
      }
    }
    playClawSlash(x, y, zoom) {
      const clawAngle = -0.68;
      const spacing = 11.5 * zoom;
      const nx = -Math.sin(clawAngle);
      const ny = Math.cos(clawAngle);
      for (let i = -1; i <= 1; i++) {
        pushCapped(
          this.slashes,
          {
            x: x + nx * i * spacing,
            y: y + ny * i * spacing,
            r: (42 - Math.abs(i) * 4) * zoom,
            angle: clawAngle + i * 0.04,
            sweep: 1.72,
            width: (8.5 - Math.abs(i) * 1.1) * zoom,
            color: "#dc2626",
            rgb: this.sprites.parseRgb("#dc2626"),
            life: 0.29,
            max: 0.29,
            delay: (i + 1) * 0.042,
            double: false,
            claw: true,
            curve: 0.42
          },
          MAX_SLASHES
        );
      }
      this.spawnFeatherBurst(x, y, ["#dc2626", "#7f1d1d", "#fca5a5", "#f5e6d3"], 10, 125, zoom, -48);
      this.spawnSparkBurst(x, y, "#f87171", 12, 195, zoom, {
        angleCenter: clawAngle + Math.PI * 0.45,
        spread: 1.25,
        gravity: 160,
        sizeMin: 2.2,
        sizeMax: 4.2
      });
    }
    playWindVortex(x, y, zoom, scale = 1) {
      pushCapped(
        this.vortexes,
        {
          x,
          y,
          rBottom: 22 * zoom * scale,
          rTop: 62 * zoom * scale,
          h: 96 * zoom * scale,
          color: "#c4b5fd",
          rgb: this.sprites.parseRgb("#c4b5fd"),
          life: 0.72,
          max: 0.72,
          delay: 0,
          rot: Math.random() * TWO_PI2,
          spin: 9.2,
          ribbons: 4,
          zoom: zoom * scale
        },
        MAX_VORTEXES
      );
      this.addShockwave({
        x,
        y: y + 8 * zoom,
        rx0: 14 * zoom * scale,
        rx1: 76 * zoom * scale,
        color: "#e0f2fe",
        width: 3.6 * zoom,
        life: 0.48,
        innerGlow: 0.28
      });
      this.spawnFeatherBurst(
        x,
        y - 12 * zoom,
        ["#f8fafc", "#e9d5ff", "#bae6fd", "#fde68a"],
        Math.round(14 * clamp5(scale, 0.7, 1.8)),
        155 * scale,
        zoom,
        -88 * scale
      );
      this.spawnSparkBurst(x, y - 10 * zoom, "#bae6fd", 12, 150 * scale, zoom, {
        gravity: -40,
        sizeMin: 2,
        sizeMax: 3.8,
        lifeMin: 0.3,
        lifeMax: 0.58
      });
    }
    playLightningBolt(x, y, zoom) {
      const startX = x + (Math.random() - 0.5) * 90 * zoom;
      const startY = y - 470 * zoom;
      const mainPts = this.buildFractalBolt(startX, startY, x, y, 5, 48 * zoom);
      const branches = [{ pts: mainPts, width: 1, alpha: 1 }];
      const forkCount = 5;
      for (let f = 0; f < forkCount; f++) {
        const idx = clamp5(
          Math.floor(mainPts.length * (0.14 + f / forkCount * 0.62)),
          1,
          mainPts.length - 2
        );
        const origin = mainPts[idx];
        const side = f % 2 === 0 ? -1 : 1;
        const bx = origin.x + side * (36 + Math.random() * 88) * zoom;
        const by = origin.y + (55 + Math.random() * 115) * zoom;
        const forkPts = this.buildFractalBolt(origin.x, origin.y, bx, by, 3, 22 * zoom);
        branches.push({
          pts: forkPts,
          width: 0.42 + Math.random() * 0.25,
          alpha: 0.78
        });
      }
      pushCapped(
        this.bolts,
        {
          x,
          y,
          zoom,
          color: "#818cf8",
          rgb: this.sprites.parseRgb("#818cf8"),
          coreRgb: [224, 242, 254],
          life: 0.44,
          max: 0.44,
          delay: 0,
          branches,
          flickerSeed: Math.random() * 100
        },
        MAX_BOLTS
      );
      this.addFireball({
        x,
        y: y - 4 * zoom,
        r0: 14 * zoom,
        r1: 72 * zoom,
        color: "#93c5fd",
        life: 0.24,
        hotCore: true,
        driftY: -4
      });
      this.addShockwave({
        x,
        y: y + 4 * zoom,
        rx0: 10 * zoom,
        rx1: 82 * zoom,
        color: "#bae6fd",
        width: 5 * zoom,
        life: 0.42,
        innerGlow: 0.55
      });
      this.addGroundRune(x, y + 4 * zoom, 42 * zoom, "#a5b4fc", 0.65);
      this.triggerFlash("#e0e7ff", 0.22, 0.16);
      this.spawnSparkBurst(x, y - 6 * zoom, "#bae6fd", 22, 245, zoom, {
        gravity: 110,
        sizeMin: 2.5,
        sizeMax: 5.5,
        lifeMin: 0.22,
        lifeMax: 0.52,
        kind: "lightning_mote"
      });
    }
    buildFractalBolt(x1, y1, x2, y2, depth, jitter) {
      let pts = [
        { x: x1, y: y1 },
        { x: x2, y: y2 }
      ];
      let curJitter = jitter;
      for (let d = 0; d < depth; d++) {
        const next = [pts[0]];
        for (let i = 0; i < pts.length - 1; i++) {
          const a = pts[i];
          const b = pts[i + 1];
          const mx = (a.x + b.x) * 0.5;
          const my = (a.y + b.y) * 0.5;
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const len = Math.hypot(dx, dy) || 1;
          const nx = -dy / len;
          const ny = dx / len;
          const off = (Math.random() - 0.5) * 2 * curJitter;
          next.push({ x: mx + nx * off, y: my + ny * off });
          next.push(b);
        }
        pts = next;
        curJitter *= 0.54;
      }
      return pts;
    }
    playBarrelExplosion(x, y, zoom) {
      this.addScorchDecal(x, y + 6 * zoom, 52 * zoom, 26 * zoom);
      this.addFireball({
        x,
        y: y - 10 * zoom,
        r0: 18 * zoom,
        r1: 96 * zoom,
        color: "#fef08a",
        life: 0.28,
        hotCore: true,
        driftY: -10 * zoom
      });
      const layers = [
        { ox: -18, oy: -6, r0: 14, r1: 68, c: "#fb923c", delay: 0.03, life: 0.42 },
        { ox: 20, oy: -8, r0: 14, r1: 66, c: "#f97316", delay: 0.04, life: 0.44 },
        { ox: 0, oy: -26, r0: 16, r1: 76, c: "#fbbf24", delay: 0.05, life: 0.46 },
        { ox: -10, oy: -34, r0: 14, r1: 64, c: "#ef4444", delay: 0.09, life: 0.5 },
        { ox: 14, oy: -22, r0: 12, r1: 58, c: "#ea580c", delay: 0.11, life: 0.48 }
      ];
      for (const l of layers) {
        this.addFireball({
          x: x + l.ox * zoom,
          y: y + l.oy * zoom,
          r0: l.r0 * zoom,
          r1: l.r1 * zoom,
          color: l.c,
          life: l.life,
          delay: l.delay,
          hotCore: l.delay < 0.06,
          driftY: -28 * zoom
        });
      }
      this.addShockwave({
        x,
        y: y + 6 * zoom,
        rx0: 12 * zoom,
        rx1: 124 * zoom,
        color: "#fef08a",
        width: 9 * zoom,
        life: 0.42,
        innerGlow: 0.65
      });
      this.addShockwave({
        x,
        y: y + 6 * zoom,
        rx0: 20 * zoom,
        rx1: 158 * zoom,
        color: "#fb923c",
        width: 5 * zoom,
        life: 0.58,
        delay: 0.08,
        innerGlow: 0.34
      });
      this.triggerFlash("#ffedd5", 0.34, 0.24);
      this.triggerSpeedlines("#fbbf24", 0.28, 0.62);
      this.spawnSparkBurst(x, y - 10 * zoom, "#fef08a", 26, 290, zoom, {
        gravity: 190,
        sizeMin: 2.6,
        sizeMax: 5.8,
        lifeMin: 0.28,
        lifeMax: 0.58
      });
      for (let i = 0; i < 24; i++) {
        const a = -Math.PI * (0.12 + Math.random() * 0.76);
        const spd = (45 + Math.random() * 145) * zoom;
        this.emitParticle({
          x: x + (Math.random() - 0.5) * 44 * zoom,
          y: y + (Math.random() - 0.5) * 18 * zoom,
          vx: Math.cos(a) * spd,
          vy: Math.sin(a) * spd - 30 * zoom,
          size: (2.4 + Math.random() * 3.4) * zoom,
          color: i % 3 === 0 ? "#fde047" : i % 2 === 0 ? "#fb923c" : "#ef4444",
          life: 0.85 + Math.random() * 0.85,
          delay: 0.06 + Math.random() * 0.24,
          gravity: -42 * zoom,
          drag: 0.96,
          kind: "ember",
          glowScale: 3.2,
          swayAmp: 18 * zoom,
          swayFreq: 3.2 + Math.random() * 2.5
        });
      }
      this.spawnSmokePuffs(x, y - 12 * zoom, 11, 95, zoom, "dark", 18, 36, 0.2);
      this.spawnSmokePuffs(x, y - 6 * zoom, 7, 75, zoom, "warm", 16, 28, 0.14);
      this.spawnWoodSplinters(x, y - 8 * zoom, 14, 240, zoom, y + 10 * zoom);
    }
    playCrateBreak(x, y, zoom) {
      this.spawnWoodSplinters(x, y - 8 * zoom, 16, 175, zoom, y + 8 * zoom);
      this.spawnSmokePuffs(x, y - 4 * zoom, 9, 68, zoom, "dust", 12, 22, 0.06);
      this.addStarBurst({
        x,
        y: y - 8 * zoom,
        r0: 8 * zoom,
        r1: 34 * zoom,
        points: 6,
        color: "#fde68a",
        life: 0.18,
        spin: 1.5,
        jagged: true
      });
      this.spawnSparkBurst(x, y - 6 * zoom, "#fde68a", 8, 130, zoom, {
        gravity: 210,
        sizeMin: 2,
        sizeMax: 3.4,
        lifeMin: 0.2,
        lifeMax: 0.36
      });
    }
    playCollisionImpact(x, y, zoom) {
      this.addStarBurst({
        x,
        y,
        r0: 14 * zoom,
        r1: 68 * zoom,
        points: 10,
        color: "#fef08a",
        life: 0.26,
        spin: 0.8,
        jagged: true
      });
      this.addStarBurst({
        x,
        y,
        r0: 8 * zoom,
        r1: 42 * zoom,
        points: 6,
        color: "#fb923c",
        life: 0.22,
        delay: 0.03,
        spin: -1.6,
        jagged: true
      });
      this.addShockwave({
        x,
        y: y + 10 * zoom,
        rx0: 10 * zoom,
        rx1: 62 * zoom,
        color: "#fde047",
        width: 5 * zoom,
        life: 0.34,
        innerGlow: 0.45
      });
      this.spawnSparkBurst(x, y, "#fde047", 18, 250, zoom, {
        gravity: 190,
        sizeMin: 2.4,
        sizeMax: 5
      });
      this.spawnWoodSplinters(x, y, 6, 155, zoom, y + 20 * zoom);
      this.spawnSmokePuffs(x, y + 6 * zoom, 5, 65, zoom, "dust", 10, 18, 0.04);
      this.triggerFlash("#fef3c7", 0.14, 0.12);
    }
    playRingOutBurst(x, y, zoom) {
      this.addFireball({
        x,
        y,
        r0: 16 * zoom,
        r1: 86 * zoom,
        color: "#fb923c",
        life: 0.36,
        hotCore: true,
        driftY: -22 * zoom
      });
      this.addShockwave({
        x,
        y: y + 6 * zoom,
        rx0: 12 * zoom,
        rx1: 112 * zoom,
        color: "#ef4444",
        width: 6.5 * zoom,
        life: 0.54,
        innerGlow: 0.5
      });
      this.addShockwave({
        x,
        y: y + 6 * zoom,
        rx0: 8 * zoom,
        rx1: 82 * zoom,
        color: "#fde047",
        width: 4 * zoom,
        life: 0.42,
        delay: 0.06,
        innerGlow: 0.38
      });
      this.playWindVortex(x, y, zoom * 0.9, 1);
      this.spawnFeatherBurst(x, y, ["#ffffff", "#fef08a", "#fca5a5", "#fdba74"], 24, 195, zoom, -130);
      this.spawnSparkBurst(x, y, "#fb923c", 18, 220, zoom, {
        angleCenter: -HALF_PI,
        spread: 1.65,
        gravity: 95,
        sizeMin: 2.5,
        sizeMax: 5
      });
      this.triggerFlash("#ef4444", 0.22, 0.24);
      this.triggerSpeedlines("#fdba74", 0.34, 0.65);
    }
    playLevelUp(x, y, zoom) {
      pushCapped(
        this.pillars,
        {
          x,
          y,
          w: 62 * zoom,
          h: 480 * zoom,
          color: "#fef08a",
          rgb: this.sprites.parseRgb("#fef08a"),
          life: 1.15,
          max: 1.15,
          delay: 0,
          big: true,
          soft: false,
          rise: true
        },
        MAX_PILLARS
      );
      this.addGroundRune(x, y + 6 * zoom, 56 * zoom, "#fde047", 1.45);
      this.addGroundRune(x, y + 6 * zoom, 36 * zoom, "#ffffff", 1.25);
      for (let i = 0; i < 3; i++) {
        this.addShockwave({
          x,
          y: y + 6 * zoom - i * 16 * zoom,
          rx0: 12 * zoom,
          rx1: (76 + i * 24) * zoom,
          color: i === 0 ? "#ffffff" : "#fde047",
          width: (5 - i) * zoom,
          life: 0.65,
          delay: i * 0.12,
          innerGlow: 0.45
        });
      }
      this.addStarBurst({
        x,
        y: y - 24 * zoom,
        r0: 14 * zoom,
        r1: 88 * zoom,
        points: 8,
        color: "#fef08a",
        life: 0.56,
        spin: 1.4,
        jagged: false
      });
      for (let i = 0; i < 30; i++) {
        const a = Math.random() * TWO_PI2;
        const rr = Math.random() * 34 * zoom;
        this.emitParticle({
          x: x + Math.cos(a) * rr,
          y: y + Math.sin(a) * rr * 0.4,
          vx: Math.cos(a) * 32 * zoom,
          vy: -(80 + Math.random() * 145) * zoom,
          size: (3.4 + Math.random() * 4.2) * zoom,
          scaleEnd: 0.25,
          color: i % 3 === 0 ? "#ffffff" : i % 2 === 0 ? "#fef08a" : "#fbbf24",
          life: 0.78 + Math.random() * 0.72,
          delay: Math.random() * 0.28,
          gravity: -28 * zoom,
          drag: 0.96,
          kind: i % 5 === 0 ? "cross_plus" : i % 3 === 0 ? "ring_spark" : "ember",
          glowScale: 3,
          swayAmp: 14 * zoom,
          swayFreq: 3.4 + Math.random() * 2
        });
      }
      this.triggerFlash("#fef08a", 0.24, 0.28);
    }
    playUltimateEffect(kind, cx, cy, w, h, zoom) {
      const safeZoom = Math.max(0.6, zoom);
      if (kind === "aurora") {
        const bands = [
          [[110, 231, 183], [125, 211, 252], -h * 0.24, 0],
          [[125, 211, 252], [192, 132, 252], -h * 0.14, 0.12],
          [[254, 240, 138], [110, 231, 183], -h * 0.05, 0.22],
          [[167, 243, 208], [244, 114, 182], h * 0.06, 0.3]
        ];
        for (const [a, b, yOff, delay] of bands) {
          pushCapped(
            this.auroras,
            {
              cx,
              cy,
              w: w * 1.18,
              h: Math.max(120, h * 0.24),
              yOffset: yOff,
              rgbA: a,
              rgbB: b,
              phase: Math.random() * TWO_PI2,
              speed: 2.2 + Math.random() * 1.1,
              life: 1.55,
              max: 1.55,
              delay
            },
            MAX_AURORAS
          );
        }
        pushCapped(
          this.pillars,
          {
            x: cx,
            y: cy,
            w: 112 * safeZoom,
            h: Math.max(h * 0.95, 580 * safeZoom),
            color: "#6ee7b7",
            rgb: this.sprites.parseRgb("#6ee7b7"),
            life: 1.3,
            max: 1.3,
            delay: 0,
            big: true,
            soft: true,
            rise: true
          },
          MAX_PILLARS
        );
        this.addGroundRune(cx, cy + 12 * safeZoom, 128 * safeZoom, "#6ee7b7", 1.65);
        this.addGroundRune(cx, cy + 12 * safeZoom, 86 * safeZoom, "#fef08a", 1.45);
        this.addShockwave({
          x: cx,
          y: cy + 12 * safeZoom,
          rx0: 24 * safeZoom,
          rx1: Math.min(w * 0.45, 290 * safeZoom),
          color: "#a7f3d0",
          width: 7 * safeZoom,
          life: 0.95,
          innerGlow: 0.5
        });
        this.addShockwave({
          x: cx,
          y: cy + 12 * safeZoom,
          rx0: 18 * safeZoom,
          rx1: Math.min(w * 0.36, 220 * safeZoom),
          color: "#fef08a",
          width: 5 * safeZoom,
          life: 0.85,
          delay: 0.14,
          innerGlow: 0.38
        });
        const auroraColors = ["#6ee7b7", "#7dd3fc", "#fef08a", "#e9d5ff", "#f9a8d4"];
        for (let i = 0; i < 64; i++) {
          const px = Math.random() * w;
          const py = Math.random() * h * 0.85;
          this.emitParticle({
            x: px,
            y: py,
            vx: (Math.random() - 0.5) * 48,
            vy: -(35 + Math.random() * 88),
            size: (4.4 + Math.random() * 5.2) * Math.min(1.3, safeZoom),
            scaleEnd: 0.3,
            color: auroraColors[i % auroraColors.length],
            life: 0.95 + Math.random() * 0.9,
            delay: Math.random() * 0.55,
            gravity: -18,
            drag: 0.96,
            kind: i % 3 === 0 ? "cross_plus" : i % 3 === 1 ? "petal" : "ember",
            glowScale: 2.8,
            swayAmp: 26,
            swayFreq: 2.8 + Math.random() * 2.2
          });
        }
        this.triggerFlash("#a7f3d0", 0.34, 0.42);
        this.triggerSpeedlines("#7dd3fc", 0.52, 0.55);
        return;
      }
      if (kind === "feathers") {
        this.playWindVortex(cx, cy, safeZoom, 1.85);
        pushCapped(
          this.vortexes,
          {
            x: cx,
            y: cy,
            rBottom: 56 * safeZoom,
            rTop: 158 * safeZoom,
            h: 210 * safeZoom,
            color: "#fde047",
            rgb: this.sprites.parseRgb("#fde047"),
            life: 1.05,
            max: 1.05,
            delay: 0.12,
            rot: 1.4,
            spin: -11.5,
            ribbons: 5,
            zoom: safeZoom * 1.4
          },
          MAX_VORTEXES
        );
        this.addGroundRune(cx, cy + 12 * safeZoom, 120 * safeZoom, "#c084fc", 1.35);
        for (let i = 0; i < 3; i++) {
          this.addShockwave({
            x: cx,
            y: cy + 10 * safeZoom,
            rx0: 22 * safeZoom,
            rx1: Math.min(w * 0.46, (210 + i * 75) * safeZoom),
            color: i === 1 ? "#fde047" : "#c084fc",
            width: (8 - i * 1.6) * safeZoom,
            life: 0.68,
            delay: i * 0.1,
            innerGlow: 0.42
          });
        }
        this.spawnFeatherBurst(
          cx,
          cy,
          ["#ffffff", "#e9d5ff", "#c084fc", "#fde68a", "#bae6fd"],
          82,
          360,
          safeZoom,
          -120
        );
        this.spawnSparkBurst(cx, cy, "#fde047", 28, 340, safeZoom, {
          gravity: 65,
          sizeMin: 2.6,
          sizeMax: 5.5,
          lifeMin: 0.36,
          lifeMax: 0.72
        });
        this.triggerFlash("#e9d5ff", 0.38, 0.36);
        this.triggerSpeedlines("#c084fc", 0.72, 1.05);
        return;
      }
      pushCapped(
        this.sunrays,
        {
          cx,
          cy,
          r: Math.hypot(w, h) * 0.78,
          rays: 16,
          rot: Math.random() * TWO_PI2,
          spin: 0.42,
          rgb: [254, 240, 138],
          life: 1.55,
          max: 1.55
        },
        MAX_SUNRAYS
      );
      this.playLightPillar(cx, cy, "#fef08a", safeZoom * 1.45, true);
      this.addFireball({
        x: cx,
        y: cy - 14 * safeZoom,
        r0: 28 * safeZoom,
        r1: Math.min(w * 0.34, 240 * safeZoom),
        color: "#fde047",
        life: 0.65,
        hotCore: true,
        driftY: -12 * safeZoom
      });
      this.addGroundRune(cx, cy + 12 * safeZoom, 146 * safeZoom, "#fb923c", 1.6);
      this.addGroundRune(cx, cy + 12 * safeZoom, 96 * safeZoom, "#fef08a", 1.4);
      for (let i = 0; i < 3; i++) {
        this.addShockwave({
          x: cx,
          y: cy + 12 * safeZoom,
          rx0: 20 * safeZoom,
          rx1: Math.min(w * 0.5, (220 + i * 95) * safeZoom),
          color: i === 0 ? "#ffffff" : i === 1 ? "#fde047" : "#fb923c",
          width: (10 - i * 2) * safeZoom,
          life: 0.85,
          delay: i * 0.12,
          innerGlow: 0.58
        });
      }
      for (let i = 0; i < 72; i++) {
        const a = Math.random() * TWO_PI2;
        const rr = Math.random() * Math.min(w * 0.38, 280);
        const spd = 80 + Math.random() * 280;
        this.emitParticle({
          x: cx + Math.cos(a) * rr * 0.32,
          y: cy + Math.sin(a) * rr * 0.22,
          vx: Math.cos(a) * spd,
          vy: Math.sin(a) * spd * 0.62 - 65,
          size: (3.2 + Math.random() * 5) * Math.min(1.25, safeZoom),
          color: i % 3 === 0 ? "#ffffff" : i % 2 === 0 ? "#fef08a" : "#fb923c",
          life: 0.68 + Math.random() * 0.82,
          delay: Math.random() * 0.32,
          gravity: -32,
          drag: 0.95,
          kind: i % 3 === 0 ? "spark" : "ember",
          glowScale: 3.1,
          swayAmp: 16,
          swayFreq: 3.6 + Math.random() * 2
        });
      }
      this.triggerFlash("#fff7ed", 0.48, 0.44);
      this.triggerSpeedlines("#fde047", 0.72, 1.15);
    }
    playAmbientBarrelSpark(x, y, zoom) {
      this.emitParticle({
        x: x + (Math.random() - 0.5) * 6 * zoom,
        y: y + (Math.random() - 0.5) * 4 * zoom,
        vx: (Math.random() - 0.5) * 28 * zoom,
        vy: -(28 + Math.random() * 38) * zoom,
        size: (1.9 + Math.random() * 2) * zoom,
        color: Math.random() < 0.4 ? "#fef08a" : "#fb923c",
        life: 0.34 + Math.random() * 0.26,
        gravity: 40 * zoom,
        drag: 0.95,
        kind: "ember",
        glowScale: 2.8,
        swayAmp: 6 * zoom,
        swayFreq: 5
      });
      if (Math.random() < 0.35) {
        this.emitParticle({
          x,
          y: y - 2 * zoom,
          vx: (Math.random() - 0.5) * 10 * zoom,
          vy: -(16 + Math.random() * 14) * zoom,
          size: (5 + Math.random() * 4) * zoom,
          scaleEnd: 2,
          color: "#3c3234",
          life: 0.65,
          gravity: -8 * zoom,
          drag: 0.96,
          kind: "smoke",
          additive: false
        });
      }
    }
    playShrineSpark(x, y, zoom) {
      const isPlus = Math.random() < 0.35;
      this.emitParticle({
        x: x + (Math.random() - 0.5) * 26 * zoom,
        y: y + (Math.random() - 0.5) * 10 * zoom,
        vx: (Math.random() - 0.5) * 12 * zoom,
        vy: -(22 + Math.random() * 28) * zoom,
        size: (isPlus ? 4 + Math.random() * 2.2 : 2.2 + Math.random() * 2.2) * zoom,
        scaleEnd: 0.25,
        color: Math.random() < 0.5 ? "#6ee7b7" : "#fef08a",
        life: 0.9 + Math.random() * 0.75,
        gravity: -8 * zoom,
        drag: 0.98,
        kind: isPlus ? "cross_plus" : "ember",
        glowScale: 2.7,
        swayAmp: 10 * zoom,
        swayFreq: 2.4 + Math.random() * 1.4
      });
    }
    // -------------------------------------------------------------------------
    // Update & Clear
    // -------------------------------------------------------------------------
    clear() {
      for (let i = 0; i < this.particles.length; i++) {
        this.particles[i].active = false;
      }
      this.particleCursor = 0;
      this.shockwaves.length = 0;
      this.decals.length = 0;
      this.runes.length = 0;
      this.slashes.length = 0;
      this.cones.length = 0;
      this.dashes.length = 0;
      this.domes.length = 0;
      this.arrows.length = 0;
      this.beams.length = 0;
      this.pillars.length = 0;
      this.helixes.length = 0;
      this.vortexes.length = 0;
      this.bolts.length = 0;
      this.fireballs.length = 0;
      this.starbursts.length = 0;
      this.auroras.length = 0;
      this.sunrays.length = 0;
      this.flashes.length = 0;
      this.speedlines.length = 0;
      this.floats.length = 0;
    }
    update(rawDt) {
      const dt = clamp5(rawDt, 0, 0.05);
      this.time += dt;
      const dragPow = dt * 60;
      for (let i = 0; i < this.particles.length; i++) {
        const p = this.particles[i];
        if (!p.active) continue;
        if (p.delay > 0) {
          p.delay -= dt;
          continue;
        }
        p.life -= dt;
        if (p.life <= 0) {
          p.active = false;
          continue;
        }
        const d = Math.pow(p.drag, dragPow);
        p.vx *= d;
        p.vy *= d;
        p.vy += p.gravity * dt;
        if (p.swayAmp > 0) {
          p.x += Math.sin(this.time * p.swayFreq + p.phase) * p.swayAmp * dt;
        }
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rot += p.vrot * dt;
        if (p.kind === "spark") {
          p.rot = Math.atan2(p.vy, p.vx);
        } else if (p.y > p.floorY && p.vy > 0 && !p.bounced) {
          p.y = p.floorY;
          p.vy = -p.vy * 0.36;
          p.vx *= 0.62;
          p.vrot *= 0.55;
          p.bounced = true;
        }
      }
      this.stepTimed(this.shockwaves, dt);
      this.stepTimed(this.slashes, dt);
      this.stepTimed(this.cones, dt);
      this.stepTimed(this.fireballs, dt);
      this.stepTimed(this.starbursts, dt);
      this.stepTimed(this.pillars, dt);
      this.stepTimed(this.bolts, dt);
      this.stepTimed(this.auroras, dt);
      for (let i = this.decals.length - 1; i >= 0; i--) {
        if (this.decals[i].emberLife > 0) {
          this.decals[i].emberLife = Math.max(0, this.decals[i].emberLife - dt);
        }
      }
      for (let i = this.runes.length - 1; i >= 0; i--) {
        const r = this.runes[i];
        if (r.delay > 0) {
          r.delay -= dt;
          continue;
        }
        r.life -= dt;
        r.rot += r.spin * dt;
        if (r.life <= 0) this.runes.splice(i, 1);
      }
      for (let i = this.dashes.length - 1; i >= 0; i--) {
        this.dashes[i].life -= dt;
        if (this.dashes[i].life <= 0) this.dashes.splice(i, 1);
      }
      for (let i = this.domes.length - 1; i >= 0; i--) {
        const d = this.domes[i];
        d.life -= dt;
        d.rot += 1.45 * dt;
        if (d.life <= 0) this.domes.splice(i, 1);
      }
      for (let i = this.beams.length - 1; i >= 0; i--) {
        const b = this.beams[i];
        b.life -= dt;
        b.phase += 14 * dt;
        if (b.life <= 0) this.beams.splice(i, 1);
      }
      for (let i = this.helixes.length - 1; i >= 0; i--) {
        const hx = this.helixes[i];
        hx.life -= dt;
        hx.phase += 7.2 * dt;
        if (hx.life <= 0) this.helixes.splice(i, 1);
      }
      for (let i = this.vortexes.length - 1; i >= 0; i--) {
        const v = this.vortexes[i];
        if (v.delay > 0) {
          v.delay -= dt;
          continue;
        }
        v.life -= dt;
        v.rot += v.spin * dt;
        if (v.life <= 0) this.vortexes.splice(i, 1);
      }
      for (let i = this.sunrays.length - 1; i >= 0; i--) {
        const s = this.sunrays[i];
        s.life -= dt;
        s.rot += s.spin * dt;
        if (s.life <= 0) this.sunrays.splice(i, 1);
      }
      for (let i = this.flashes.length - 1; i >= 0; i--) {
        this.flashes[i].life -= dt;
        if (this.flashes[i].life <= 0) this.flashes.splice(i, 1);
      }
      for (let i = this.speedlines.length - 1; i >= 0; i--) {
        this.speedlines[i].life -= dt;
        if (this.speedlines[i].life <= 0) this.speedlines.splice(i, 1);
      }
      for (let i = this.arrows.length - 1; i >= 0; i--) {
        const ar = this.arrows[i];
        if (ar.delay > 0) {
          ar.delay -= dt;
          continue;
        }
        ar.life -= dt;
        if (ar.life <= 0) {
          if (!ar.impacted) {
            ar.impacted = true;
            this.onArrowImpact(ar);
          }
          this.arrows.splice(i, 1);
        }
      }
      for (let i = this.floats.length - 1; i >= 0; i--) {
        const f = this.floats[i];
        f.life -= dt;
        const p = clamp5(1 - f.life / f.max, 0, 1);
        const vy = (1 - easeOutCubic2(p)) * 48 + 8;
        f.y -= vy * dt;
        if (f.life <= 0) this.floats.splice(i, 1);
      }
    }
    stepTimed(arr, dt) {
      for (let i = arr.length - 1; i >= 0; i--) {
        const item = arr[i];
        if (item.delay > 0) {
          item.delay -= dt;
          continue;
        }
        item.life -= dt;
        if (item.life <= 0) arr.splice(i, 1);
      }
    }
    onArrowImpact(ar) {
      const z = ar.zoom;
      const tx = ar.x2;
      const ty = ar.y2;
      if (ar.rain) {
        this.addShockwave({
          x: tx,
          y: ty + 3 * z,
          rx0: 4 * z,
          rx1: (ar.heavy ? 36 : 24) * z,
          color: ar.color,
          width: (ar.heavy ? 3.4 : 2.2) * z,
          life: 0.28,
          innerGlow: 0.35
        });
        this.spawnSparkBurst(tx, ty, ar.color, ar.heavy ? 7 : 4, 110, z, {
          angleCenter: -HALF_PI,
          spread: 1.5,
          gravity: 220,
          sizeMin: 1.8,
          sizeMax: 3.2,
          lifeMin: 0.16,
          lifeMax: 0.3
        });
        if (Math.random() < 0.65) {
          this.spawnSmokePuffs(tx, ty + 2 * z, 1, 24, z, "dust", 7, 12, 0.02);
        }
        return;
      }
      this.addStarBurst({
        x: tx,
        y: ty,
        r0: 5 * z,
        r1: (ar.heavy ? 38 : 24) * z,
        points: 6,
        color: ar.heavy ? "#fef08a" : ar.color,
        life: 0.16,
        spin: 2,
        jagged: false
      });
      this.spawnSmokePuffs(tx, ty + 2 * z, ar.heavy ? 4 : 2, 42, z, "dust", 8, 15, 0.03);
      this.spawnSparkBurst(tx, ty, ar.color, ar.heavy ? 12 : 7, ar.heavy ? 185 : 135, z, {
        gravity: 160,
        sizeMin: 2,
        sizeMax: ar.heavy ? 4.4 : 3.2,
        lifeMin: 0.16,
        lifeMax: 0.36
      });
    }
    // -------------------------------------------------------------------------
    // Layered Draw Passes
    // -------------------------------------------------------------------------
    /** Draw ground scorch decals and spinning runes beneath units. */
    drawDecals(ctx) {
      if (this.decals.length === 0 && this.runes.length === 0) return;
      for (const d of this.decals) {
        ctx.save();
        ctx.translate(d.x, d.y);
        ctx.rotate(d.rot);
        ctx.scale(1, d.ry / Math.max(1, d.rx));
        const outer = ctx.createRadialGradient(0, 0, d.rx * 0.08, 0, 0, d.rx * 1.32);
        outer.addColorStop(0, `rgba(12, 9, 10, ${(0.78 * d.alpha).toFixed(3)})`);
        outer.addColorStop(0.45, `rgba(24, 18, 16, ${(0.62 * d.alpha).toFixed(3)})`);
        outer.addColorStop(0.76, `rgba(38, 28, 22, ${(0.28 * d.alpha).toFixed(3)})`);
        outer.addColorStop(1, "rgba(20, 14, 12, 0)");
        ctx.fillStyle = outer;
        ctx.beginPath();
        ctx.arc(0, 0, d.rx * 1.32, 0, TWO_PI2);
        ctx.fill();
        ctx.fillStyle = `rgba(16, 12, 12, ${(0.52 * d.alpha).toFixed(3)})`;
        for (const td of d.tendrils) {
          ctx.save();
          ctx.rotate(td.angle);
          ctx.beginPath();
          ctx.moveTo(0, -d.rx * td.w * 0.5);
          ctx.quadraticCurveTo(d.rx * td.len * 0.6, -d.rx * td.w * 0.35, d.rx * td.len, 0);
          ctx.quadraticCurveTo(d.rx * td.len * 0.6, d.rx * td.w * 0.35, 0, d.rx * td.w * 0.5);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }
        ctx.restore();
        if (d.emberLife > 0) {
          const cool = easeOutCubic2(d.emberLife / d.emberMax);
          const pulse = 0.8 + 0.2 * Math.sin(this.time * 7 + d.seed);
          ctx.save();
          ctx.translate(d.x, d.y);
          ctx.rotate(d.rot);
          ctx.globalCompositeOperation = "lighter";
          ctx.lineCap = "round";
          ctx.lineJoin = "round";
          for (const segs of d.cracks) {
            ctx.beginPath();
            for (let i = 0; i < segs.length; i++) {
              if (i === 0) ctx.moveTo(segs[i].x, segs[i].y);
              else ctx.lineTo(segs[i].x, segs[i].y);
            }
            ctx.strokeStyle = rgba([251, 146, 60], cool * 0.55 * pulse);
            ctx.lineWidth = 3.2;
            ctx.stroke();
            ctx.strokeStyle = rgba([254, 240, 138], cool * 0.42 * pulse);
            ctx.lineWidth = 1.2;
            ctx.stroke();
          }
          ctx.scale(1, d.ry / Math.max(1, d.rx));
          this.drawGlow(ctx, 0, 0, d.rx * 0.72, "#fb923c", cool * 0.3 * pulse, false);
          ctx.restore();
        }
      }
      for (const r of this.runes) {
        if (r.delay > 0) continue;
        const p = clamp5(1 - r.life / r.max, 0, 1);
        const fadeIn = clamp5(p / 0.16, 0, 1);
        const fadeOut = clamp5((1 - p) / 0.28, 0, 1);
        const a = fadeIn * fadeOut;
        if (a <= 0.01) continue;
        const rad = r.r * (0.72 + 0.28 * easeOutCubic2(fadeIn)) * (1 + (1 - fadeOut) * 0.08);
        ctx.save();
        ctx.translate(r.x, r.y);
        ctx.globalCompositeOperation = "lighter";
        ctx.scale(1, r.ratio);
        this.drawGlow(ctx, 0, 0, rad * 1.38, r.color, a * 0.34, false);
        ctx.save();
        ctx.rotate(r.rot);
        ctx.strokeStyle = rgba(r.rgb, a * 0.85);
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(0, 0, rad, 0, TWO_PI2);
        ctx.stroke();
        ctx.strokeStyle = rgba([255, 255, 255], a * 0.65);
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.arc(0, 0, rad * 0.88, 0, TWO_PI2);
        ctx.stroke();
        ctx.strokeStyle = rgba(r.rgb, a * 0.72);
        ctx.lineWidth = 2;
        for (let i = 0; i < 12; i++) {
          const ang = i / 12 * TWO_PI2;
          const rIn = i % 2 === 0 ? rad * 0.79 : rad * 0.86;
          ctx.beginPath();
          ctx.moveTo(Math.cos(ang) * rIn, Math.sin(ang) * rIn);
          ctx.lineTo(Math.cos(ang) * rad * 0.99, Math.sin(ang) * rad * 0.99);
          ctx.stroke();
        }
        ctx.restore();
        ctx.save();
        ctx.rotate(-r.rot * 1.35);
        const starPts = r.sides;
        ctx.strokeStyle = rgba(r.rgb, a * 0.78);
        ctx.lineWidth = 1.8;
        for (let pass = 0; pass < 2; pass++) {
          ctx.beginPath();
          for (let i = 0; i <= 3; i++) {
            const ang = pass * (Math.PI / 3) + i / 3 * TWO_PI2;
            const px = Math.cos(ang) * rad * 0.76;
            const py = Math.sin(ang) * rad * 0.76;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.stroke();
        }
        ctx.fillStyle = rgba([255, 255, 255], a * 0.85);
        for (let i = 0; i < starPts; i++) {
          const ang = i / starPts * TWO_PI2;
          ctx.beginPath();
          ctx.arc(Math.cos(ang) * rad * 0.76, Math.sin(ang) * rad * 0.76, 2.4, 0, TWO_PI2);
          ctx.fill();
        }
        ctx.restore();
        ctx.restore();
      }
    }
    /** Draw rear VFX layers (ground shockwaves, aurora curtains, back halves of domes/helixes/vortexes, soft columns). */
    drawBack(ctx) {
      this.drawSunRays(ctx);
      this.drawAuroras(ctx);
      this.drawShockwaves(ctx, false);
      this.drawPillars(ctx, true);
      this.drawDomes(ctx, false);
      this.drawHelixes(ctx, false);
      this.drawVortexes(ctx, false);
    }
    /** Draw foreground VFX layers (pillars core, front domes/helixes/vortexes, beams, slashes, arrows, bolts, blooms, particles, combat text). */
    drawFront(ctx) {
      this.drawShockwaves(ctx, true);
      this.drawPillars(ctx, false);
      this.drawDomes(ctx, true);
      this.drawHelixes(ctx, true);
      this.drawVortexes(ctx, true);
      this.drawDashes(ctx);
      this.drawCones(ctx);
      this.drawBeams(ctx);
      this.drawSlashes(ctx);
      this.drawArrows(ctx);
      this.drawBolts(ctx);
      this.drawFireballs(ctx);
      this.drawStarBursts(ctx);
      this.drawParticles(ctx);
      this.drawFloats(ctx);
    }
    /** Draw full-screen flashes and chromatic radial speedlines in screen space. */
    drawScreenOverlay(ctx, w, h) {
      for (const f of this.flashes) {
        const p = clamp5(1 - f.life / f.max, 0, 1);
        const a = f.alpha * (1 - easeOutQuart(p));
        if (a <= 4e-3) continue;
        ctx.save();
        if (f.additive) ctx.globalCompositeOperation = "lighter";
        if (f.vignette) {
          const cx = w * 0.5;
          const cy = h * 0.5;
          const rad = Math.hypot(w, h) * 0.62;
          const grad = ctx.createRadialGradient(cx, cy, rad * 0.14, cx, cy, rad);
          grad.addColorStop(0, rgba(f.rgb, a * 0.42));
          grad.addColorStop(0.6, rgba(f.rgb, a * 0.72));
          grad.addColorStop(1, rgba(f.rgb, a));
          ctx.fillStyle = grad;
        } else {
          ctx.fillStyle = rgba(f.rgb, a);
        }
        ctx.fillRect(0, 0, w, h);
        ctx.restore();
      }
      for (const sl of this.speedlines) {
        const p = clamp5(1 - sl.life / sl.max, 0, 1);
        const fade = (p < 0.12 ? p / 0.12 : 1) * (1 - easeInQuad(p));
        const a = fade * clamp5(sl.intensity, 0.1, 1.4);
        if (a <= 0.01) continue;
        const cx = w * 0.5;
        const cy = h * 0.5;
        const maxR = Math.hypot(cx, cy) * 1.15;
        const count = Math.round(42 + sl.intensity * 26);
        const tick = Math.floor(this.time * 24);
        ctx.save();
        ctx.translate(cx, cy);
        ctx.globalCompositeOperation = "lighter";
        for (let i = 0; i < count; i++) {
          const hash = Math.sin(i * 127.1 + sl.seed + tick * 19.7) * 43758.5453;
          const frac = hash - Math.floor(hash);
          const hash2 = Math.sin(i * 269.5 + sl.seed * 0.7 + tick * 7.3) * 19191.234;
          const frac2 = hash2 - Math.floor(hash2);
          const ang = i / count * TWO_PI2 + (frac - 0.5) * 0.14;
          const innerR = maxR * (0.28 + frac2 * 0.24);
          const outerR = maxR;
          const halfW = (1.6 + frac * 4.8) * (0.75 + sl.intensity * 0.35);
          ctx.save();
          ctx.rotate(ang);
          const lineA = a * (0.18 + frac * 0.34);
          if (sl.chromatic && i % 4 === 0) {
            ctx.fillStyle = rgba([103, 232, 249], lineA * 0.65);
            ctx.beginPath();
            ctx.moveTo(innerR, -halfW * 0.6);
            ctx.lineTo(outerR, -halfW * 1.85);
            ctx.lineTo(outerR, halfW * 0.3);
            ctx.closePath();
            ctx.fill();
            ctx.fillStyle = rgba([244, 114, 182], lineA * 0.5);
            ctx.beginPath();
            ctx.moveTo(innerR, halfW * 0.6);
            ctx.lineTo(outerR, -halfW * 0.3);
            ctx.lineTo(outerR, halfW * 1.85);
            ctx.closePath();
            ctx.fill();
          }
          const grad = ctx.createLinearGradient(innerR, 0, outerR, 0);
          grad.addColorStop(0, rgba(sl.rgb, 0));
          grad.addColorStop(0.28, rgba(sl.rgb, lineA * 0.55));
          grad.addColorStop(1, rgba([255, 255, 255], lineA));
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.moveTo(innerR, 0);
          ctx.lineTo(outerR, -halfW);
          ctx.lineTo(outerR, halfW);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }
        ctx.restore();
      }
    }
    // -------------------------------------------------------------------------
    // Internal Sub-Pass Renderers
    // -------------------------------------------------------------------------
    drawShockwaves(ctx, frontPass) {
      for (const sw of this.shockwaves) {
        if (sw.delay > 0 || sw.frontOnly !== frontPass) continue;
        const p = clamp5(1 - sw.life / sw.max, 0, 1);
        const e = easeOutCubic2(p);
        const rx = lerp(sw.rx0, sw.rx1, e);
        const ry = rx * sw.ratio;
        const a = 1 - easeInQuad(p);
        const lw = Math.max(0.8, sw.width * (1 - p * 0.72));
        ctx.save();
        ctx.translate(sw.x, sw.y);
        if (sw.angle !== 0) ctx.rotate(sw.angle);
        ctx.globalCompositeOperation = "lighter";
        ctx.scale(1, sw.ratio);
        if (sw.innerGlow > 0.01) {
          const innerR = Math.max(0.5, rx - lw * 3.8);
          const grad = ctx.createRadialGradient(0, 0, innerR, 0, 0, rx + lw * 1.4);
          grad.addColorStop(0, rgba(sw.rgb, 0));
          grad.addColorStop(0.68, rgba(sw.rgb, a * sw.innerGlow * 0.42));
          grad.addColorStop(0.92, rgba([255, 255, 255], a * sw.innerGlow * 0.55));
          grad.addColorStop(1, rgba(sw.rgb, 0));
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(0, 0, rx + lw * 1.4, 0, TWO_PI2);
          ctx.fill();
        }
        ctx.strokeStyle = rgba(sw.rgb, a * 0.9);
        ctx.lineWidth = lw;
        ctx.beginPath();
        ctx.arc(0, 0, rx, 0, TWO_PI2);
        ctx.stroke();
        ctx.strokeStyle = rgba([255, 255, 255], a * 0.75);
        ctx.lineWidth = Math.max(0.8, lw * 0.36);
        ctx.beginPath();
        ctx.arc(0, 0, Math.max(1, rx - lw * 0.12), 0, TWO_PI2);
        ctx.stroke();
        ctx.restore();
      }
    }
    drawSunRays(ctx) {
      for (const s of this.sunrays) {
        const p = clamp5(1 - s.life / s.max, 0, 1);
        const fade = (p < 0.1 ? p / 0.1 : 1) * (1 - easeInQuad(p));
        if (fade <= 0.01) continue;
        ctx.save();
        ctx.translate(s.cx, s.cy);
        ctx.rotate(s.rot);
        ctx.globalCompositeOperation = "lighter";
        for (let i = 0; i < s.rays; i++) {
          const ang = i / s.rays * TWO_PI2;
          const spread = i % 2 === 0 ? 0.095 : 0.048;
          const rayA = fade * (i % 2 === 0 ? 0.24 : 0.14);
          ctx.save();
          ctx.rotate(ang);
          const grad = ctx.createLinearGradient(0, 0, s.r, 0);
          grad.addColorStop(0, rgba([255, 255, 255], rayA * 1.4));
          grad.addColorStop(0.28, rgba(s.rgb, rayA));
          grad.addColorStop(0.8, rgba([251, 146, 60], rayA * 0.28));
          grad.addColorStop(1, rgba(s.rgb, 0));
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(s.r, -Math.sin(spread) * s.r);
          ctx.lineTo(s.r, Math.sin(spread) * s.r);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }
        this.drawGlow(ctx, 0, 0, Math.min(280, s.r * 0.28), "#fef08a", fade * 0.52, true);
        ctx.restore();
      }
    }
    drawAuroras(ctx) {
      for (const au of this.auroras) {
        if (au.delay > 0) continue;
        const p = clamp5(1 - au.life / au.max, 0, 1);
        const fade = clamp5(p / 0.16, 0, 1) * clamp5((1 - p) / 0.34, 0, 1);
        if (fade <= 0.01) continue;
        const x0 = au.cx - au.w * 0.5;
        const yBase = au.cy + au.yOffset;
        const steps = 18;
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        ctx.beginPath();
        for (let i = 0; i <= steps; i++) {
          const u = i / steps;
          const px = x0 + u * au.w;
          const wave = Math.sin(u * 5.2 + this.time * au.speed + au.phase) * 24;
          const py = yBase + wave - au.h * 0.45;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        for (let i = steps; i >= 0; i--) {
          const u = i / steps;
          const px = x0 + u * au.w;
          const wave = Math.sin(u * 5.2 + this.time * au.speed + au.phase + 0.6) * 20;
          const py = yBase + wave + au.h * 0.55;
          ctx.lineTo(px, py);
        }
        ctx.closePath();
        const grad = ctx.createLinearGradient(x0, yBase - au.h * 0.5, x0 + au.w, yBase + au.h * 0.5);
        grad.addColorStop(0, rgba(au.rgbA, 0));
        grad.addColorStop(0.22, rgba(au.rgbA, fade * 0.24));
        grad.addColorStop(0.5, rgba(au.rgbB, fade * 0.32));
        grad.addColorStop(0.78, rgba(au.rgbA, fade * 0.22));
        grad.addColorStop(1, rgba(au.rgbB, 0));
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.beginPath();
        for (let i = 0; i <= steps; i++) {
          const u = i / steps;
          const px = x0 + u * au.w;
          const wave = Math.sin(u * 5.2 + this.time * au.speed + au.phase + 0.6) * 20;
          const py = yBase + wave + au.h * 0.36;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        const lineGrad = ctx.createLinearGradient(x0, 0, x0 + au.w, 0);
        lineGrad.addColorStop(0, rgba(au.rgbA, 0));
        lineGrad.addColorStop(0.5, rgba([255, 255, 255], fade * 0.36));
        lineGrad.addColorStop(1, rgba(au.rgbB, 0));
        ctx.strokeStyle = lineGrad;
        ctx.lineWidth = 3.2;
        ctx.stroke();
        ctx.restore();
      }
    }
    drawPillars(ctx, softOnly) {
      for (const pl of this.pillars) {
        if (pl.delay > 0 || pl.soft !== softOnly) continue;
        const p = clamp5(1 - pl.life / pl.max, 0, 1);
        const fadeIn = clamp5(p / 0.12, 0, 1);
        const fadeOut = clamp5((1 - p) / 0.42, 0, 1);
        const a = fadeIn * fadeOut;
        if (a <= 0.01) continue;
        const curW = pl.w * (0.45 + 0.55 * easeOutCubic2(fadeIn)) * (0.55 + 0.45 * fadeOut);
        const topY = pl.y - pl.h * (pl.rise ? easeOutCubic2(Math.min(1, p * 2.2)) : 1);
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        if (pl.soft) {
          const layers = [
            { wMul: 1.5, rgb: pl.rgb, alpha: 0.16 },
            { wMul: 0.95, rgb: pl.rgb, alpha: 0.28 },
            { wMul: 0.44, rgb: [255, 255, 255], alpha: 0.34 }
          ];
          for (const l of layers) {
            const halfW = curW * l.wMul * 0.5;
            const vGrad = ctx.createLinearGradient(0, topY, 0, pl.y + 8);
            vGrad.addColorStop(0, rgba(l.rgb, 0));
            vGrad.addColorStop(0.35, rgba(l.rgb, a * l.alpha * 0.62));
            vGrad.addColorStop(0.84, rgba(l.rgb, a * l.alpha));
            vGrad.addColorStop(1, rgba(l.rgb, 0));
            ctx.fillStyle = vGrad;
            ctx.fillRect(pl.x - halfW, topY, halfW * 2, pl.y + 8 - topY);
          }
        } else {
          const outer = ctx.createLinearGradient(pl.x - curW * 0.9, 0, pl.x + curW * 0.9, 0);
          outer.addColorStop(0, rgba(pl.rgb, 0));
          outer.addColorStop(0.28, rgba(pl.rgb, a * 0.34));
          outer.addColorStop(0.5, rgba([255, 255, 255], a * 0.72));
          outer.addColorStop(0.72, rgba(pl.rgb, a * 0.34));
          outer.addColorStop(1, rgba(pl.rgb, 0));
          ctx.fillStyle = outer;
          ctx.fillRect(pl.x - curW * 0.9, topY, curW * 1.8, pl.y + 8 - topY);
          for (let b = 0; b < 3; b++) {
            const bp = (p * 1.8 + b * 0.33) % 1;
            const by = lerp(pl.y, topY + pl.h * 0.1, bp);
            ctx.fillStyle = rgba([255, 255, 255], a * (1 - bp) * 0.42);
            ctx.fillRect(pl.x - curW * 0.42, by, curW * 0.84, 8);
          }
          const coreW = curW * (pl.big ? 0.36 : 0.26);
          const vGrad = ctx.createLinearGradient(0, topY, 0, pl.y + 10);
          vGrad.addColorStop(0, rgba([255, 255, 255], 0));
          vGrad.addColorStop(0.18, rgba([255, 255, 255], a * 0.85));
          vGrad.addColorStop(0.9, rgba([255, 255, 255], a * 0.9));
          vGrad.addColorStop(1, rgba(pl.rgb, 0));
          ctx.fillStyle = vGrad;
          ctx.fillRect(pl.x - coreW * 0.5, topY, coreW, pl.y + 10 - topY);
        }
        this.drawGlow(ctx, pl.x, pl.y + 4, curW * 1.35, pl.color, a * (pl.soft ? 0.46 : 0.88), !pl.soft);
        if (!pl.soft) {
          this.drawStarFlare(ctx, pl.x, pl.y + 2, curW * 1.15, pl.color, a * 0.82, p * 0.8);
        }
        ctx.restore();
      }
    }
    drawDomes(ctx, frontPass) {
      for (const d of this.domes) {
        const p = clamp5(1 - d.life / d.max, 0, 1);
        const rise = easeOutBack(clamp5(p / 0.26, 0, 1));
        const fade = clamp5((1 - p) / 0.3, 0, 1);
        const a = fade * clamp5(p / 0.08, 0, 1);
        if (a <= 0.01) continue;
        const curH = d.h * Math.max(0.15, rise);
        const scanT = clamp5(p * 1.7 % 1, 0, 1);
        const scanY = d.y + 4 * d.zoom - scanT * curH;
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        if (!frontPass) {
          const wash = ctx.createRadialGradient(
            d.x,
            d.y - curH * 0.35,
            d.r * 0.1,
            d.x,
            d.y - curH * 0.35,
            d.r * 1.15
          );
          wash.addColorStop(0, rgba([125, 211, 252], a * 0.18));
          wash.addColorStop(0.65, rgba([253, 224, 71], a * 0.12));
          wash.addColorStop(1, rgba([125, 211, 252], 0));
          ctx.fillStyle = wash;
          ctx.beginPath();
          ctx.ellipse(d.x, d.y + 4 * d.zoom, d.r, curH, 0, Math.PI, TWO_PI2);
          ctx.closePath();
          ctx.fill();
        }
        const startAngle = frontPass ? 0 : Math.PI;
        const endAngle = frontPass ? Math.PI : TWO_PI2;
        const sides = 6;
        for (let tier = 0; tier < 3; tier++) {
          const tf = tier / 2;
          const ty = d.y + 4 * d.zoom - tf * curH * 0.88;
          const tr = d.r * (1 - tf * 0.28);
          const ry = tr * 0.42;
          const isGold = tier === 1;
          ctx.strokeStyle = rgba(isGold ? [254, 240, 138] : [125, 211, 252], a * (frontPass ? 0.88 : 0.45));
          ctx.lineWidth = (frontPass ? 2.4 : 1.5) * d.zoom;
          ctx.beginPath();
          for (let s = 0; s <= sides; s++) {
            const ang = d.rot + s / sides * TWO_PI2;
            const sinA = Math.sin(ang);
            const inPass = frontPass ? sinA >= -0.08 : sinA <= 0.08;
            const px = d.x + Math.cos(ang) * tr;
            const py = ty + sinA * ry;
            if (s === 0) ctx.moveTo(px, py);
            else if (inPass) ctx.lineTo(px, py);
            else ctx.moveTo(px, py);
          }
          ctx.stroke();
          if (tier < 2) {
            const tfNext = (tier + 1) / 2;
            const tyNext = d.y + 4 * d.zoom - tfNext * curH * 0.88;
            const trNext = d.r * (1 - tfNext * 0.28);
            const ryNext = trNext * 0.42;
            ctx.strokeStyle = rgba([125, 211, 252], a * (frontPass ? 0.56 : 0.24));
            ctx.lineWidth = 1.4 * d.zoom;
            for (let s = 0; s < sides; s++) {
              const ang1 = d.rot + s / sides * TWO_PI2;
              const ang2 = d.rot + (s + 0.5) / sides * TWO_PI2;
              const front = Math.sin(ang1) >= 0;
              if (front !== frontPass) continue;
              ctx.beginPath();
              ctx.moveTo(d.x + Math.cos(ang1) * tr, ty + Math.sin(ang1) * ry);
              ctx.lineTo(d.x + Math.cos(ang2) * trNext, tyNext + Math.sin(ang2) * ryNext);
              ctx.stroke();
            }
          }
        }
        const scanR = d.r * (1 - scanT * 0.28);
        ctx.strokeStyle = rgba([254, 240, 138], a * (1 - scanT) * (frontPass ? 0.92 : 0.45));
        ctx.lineWidth = (frontPass ? 3.2 : 1.8) * d.zoom;
        ctx.beginPath();
        ctx.ellipse(d.x, scanY, scanR, scanR * 0.42, 0, startAngle, endAngle);
        ctx.stroke();
        if (frontPass) {
          this.drawStarFlare(ctx, d.x, d.y - curH * 0.86, 22 * d.zoom, "#fef08a", a * 0.72, d.rot);
        }
        ctx.restore();
      }
    }
    drawHelixes(ctx, frontPass) {
      for (const hx of this.helixes) {
        const p = clamp5(1 - hx.life / hx.max, 0, 1);
        const fade = clamp5(p / 0.14, 0, 1) * clamp5((1 - p) / 0.3, 0, 1);
        if (fade <= 0.01) continue;
        const steps = 28;
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        ctx.lineCap = "round";
        for (let strand = 0; strand < 2; strand++) {
          const sOff = strand * Math.PI;
          const rgb = strand === 0 ? hx.rgb : [254, 240, 138];
          for (let i = 0; i < steps; i++) {
            const t0 = i / steps;
            const t1 = (i + 1) / steps;
            const ang0 = hx.phase + sOff + t0 * TWO_PI2 * 2.1;
            const ang1 = hx.phase + sOff + t1 * TWO_PI2 * 2.1;
            const isFront = Math.sin((ang0 + ang1) * 0.5) >= 0;
            if (isFront !== frontPass) continue;
            const head = clamp5(p * 1.45, 0, 1);
            if (t0 > head) continue;
            const uMid = clamp5((t0 + t1) * 0.5 / Math.max(0.01, head), 0, 1);
            const taper = Math.sin(uMid * Math.PI);
            if (taper <= 0.02) continue;
            const x0 = hx.x + Math.cos(ang0) * hx.r * (1 - t0 * 0.2);
            const y0 = hx.y + 4 * hx.zoom + Math.sin(ang0) * hx.r * 0.36 - t0 * hx.h;
            const x1 = hx.x + Math.cos(ang1) * hx.r * (1 - t1 * 0.2);
            const y1 = hx.y + 4 * hx.zoom + Math.sin(ang1) * hx.r * 0.36 - t1 * hx.h;
            ctx.strokeStyle = rgba(rgb, fade * taper * (frontPass ? 0.85 : 0.4));
            ctx.lineWidth = Math.max(0.8, (frontPass ? 4.8 : 3.2) * taper * hx.zoom);
            ctx.beginPath();
            ctx.moveTo(x0, y0);
            ctx.lineTo(x1, y1);
            ctx.stroke();
            if (frontPass) {
              ctx.strokeStyle = rgba([255, 255, 255], fade * taper * 0.72);
              ctx.lineWidth = Math.max(0.8, 1.8 * taper * hx.zoom);
              ctx.stroke();
            }
          }
        }
        ctx.restore();
      }
    }
    drawVortexes(ctx, frontPass) {
      for (const v of this.vortexes) {
        if (v.delay > 0) continue;
        const p = clamp5(1 - v.life / v.max, 0, 1);
        const fade = clamp5(p / 0.14, 0, 1) * clamp5((1 - p) / 0.34, 0, 1);
        if (fade <= 0.01) continue;
        const spread = 0.7 + 0.55 * easeOutCubic2(p);
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        ctx.lineCap = "round";
        const bands = v.ribbons;
        for (let b = 0; b < bands; b++) {
          const bf = b / Math.max(1, bands - 1);
          const by = v.y + 4 * v.zoom - bf * v.h * (0.75 + p * 0.35);
          const rx = lerp(v.rBottom, v.rTop, bf) * spread;
          const ry = rx * 0.4;
          const aBase = v.rot + b * 1.45;
          const sweep = 1.9 + bf * 0.85;
          const segs = 14;
          for (let s = 0; s < segs; s++) {
            const u0 = s / segs;
            const u1 = (s + 1) / segs;
            const ang0 = aBase + u0 * sweep;
            const ang1 = aBase + u1 * sweep;
            const isFront = Math.sin((ang0 + ang1) * 0.5) >= 0;
            if (isFront !== frontPass) continue;
            const env = Math.sin((u0 + u1) * 0.5 * Math.PI);
            if (env <= 0.02) continue;
            const x0 = v.x + Math.cos(ang0) * rx;
            const y0 = by + Math.sin(ang0) * ry;
            const x1 = v.x + Math.cos(ang1) * rx;
            const y1 = by + Math.sin(ang1) * ry;
            ctx.strokeStyle = rgba(v.rgb, fade * env * (frontPass ? 0.72 : 0.34));
            ctx.lineWidth = Math.max(0.8, (frontPass ? 6.5 : 4.2) * env * v.zoom);
            ctx.beginPath();
            ctx.moveTo(x0, y0);
            ctx.lineTo(x1, y1);
            ctx.stroke();
            ctx.strokeStyle = rgba([255, 255, 255], fade * env * (frontPass ? 0.78 : 0.35));
            ctx.lineWidth = Math.max(0.8, (frontPass ? 2.2 : 1.4) * env * v.zoom);
            ctx.stroke();
          }
        }
        ctx.restore();
      }
    }
    drawDashes(ctx) {
      for (const ds of this.dashes) {
        const p = clamp5(1 - ds.life / ds.max, 0, 1);
        const fade = 1 - easeOutCubic2(p);
        if (fade <= 0.01) continue;
        const dx = ds.x2 - ds.x1;
        const dy = ds.y2 - ds.y1;
        const len = Math.hypot(dx, dy) || 1;
        const nx = -dy / len;
        const ny = dx / len;
        const tailW = 24 * ds.zoom * (0.4 + 0.6 * fade);
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        const grad = ctx.createLinearGradient(ds.x1, ds.y1, ds.x2, ds.y2);
        grad.addColorStop(0, rgba(ds.rgb, 0));
        grad.addColorStop(0.55, rgba(ds.rgb, fade * 0.56));
        grad.addColorStop(1, rgba([255, 255, 255], fade * 0.92));
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(ds.x1, ds.y1);
        ctx.lineTo(ds.x2 + nx * tailW * 0.5, ds.y2 + ny * tailW * 0.5);
        ctx.lineTo(ds.x2 - nx * tailW * 0.5, ds.y2 - ny * tailW * 0.5);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = rgba([255, 255, 255], fade * 0.85);
        ctx.lineWidth = Math.max(1, 3.8 * ds.zoom * fade);
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(lerp(ds.x1, ds.x2, 0.25), lerp(ds.y1, ds.y2, 0.25));
        ctx.lineTo(ds.x2, ds.y2);
        ctx.stroke();
        for (const orb of ds.orbs) {
          const ox = lerp(ds.x1, ds.x2, orb.t) + nx * orb.off * (0.6 + p * 0.8);
          const oy = lerp(ds.y1, ds.y2, orb.t) + ny * orb.off * (0.6 + p * 0.8) - p * 18 * ds.zoom;
          const pulse = 0.75 + 0.25 * Math.sin(this.time * 16 + orb.phase);
          this.drawGlow(ctx, ox, oy, orb.r * 2.4 * fade * pulse, "#fde047", fade * 0.88, true);
        }
        ctx.restore();
      }
    }
    drawCones(ctx) {
      for (const c of this.cones) {
        if (c.delay > 0) continue;
        const p = clamp5(1 - c.life / c.max, 0, 1);
        const e = easeOutCubic2(p);
        const r = lerp(c.r0, c.r1, e);
        const a = 1 - easeInQuad(p);
        const ang = Math.atan2(c.dirY, c.dirX);
        const half = c.spread * 0.5;
        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.globalCompositeOperation = "lighter";
        ctx.lineCap = "round";
        ctx.strokeStyle = rgba(c.rgb, a * 0.88);
        ctx.lineWidth = Math.max(1.2, 9 * (1 - p * 0.65));
        ctx.beginPath();
        ctx.arc(0, 0, r, ang - half, ang + half);
        ctx.stroke();
        ctx.strokeStyle = rgba([255, 255, 255], a * 0.9);
        ctx.lineWidth = Math.max(0.8, 3.2 * (1 - p * 0.65));
        ctx.beginPath();
        ctx.arc(0, 0, r, ang - half * 0.85, ang + half * 0.85);
        ctx.stroke();
        ctx.restore();
      }
    }
    drawBeams(ctx) {
      for (const b of this.beams) {
        const p = clamp5(1 - b.life / b.max, 0, 1);
        const fadeIn = clamp5(p / 0.1, 0, 1);
        const fadeOut = clamp5((1 - p) / 0.45, 0, 1);
        const a = fadeIn * fadeOut;
        if (a <= 0.01) continue;
        const dx = b.x2 - b.x1;
        const dy = b.y2 - b.y1;
        const len = Math.hypot(dx, dy) || 1;
        const nx = -dy / len;
        const ny = dx / len;
        const pulse = 0.86 + 0.14 * Math.sin(b.phase * 2.2);
        const w = b.width * (0.4 + 0.6 * fadeOut) * pulse;
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        ctx.lineCap = "round";
        ctx.strokeStyle = rgba([251, 146, 60], a * 0.36);
        ctx.lineWidth = w * 2.4;
        ctx.beginPath();
        ctx.moveTo(b.x1, b.y1);
        ctx.lineTo(b.x2, b.y2);
        ctx.stroke();
        ctx.strokeStyle = rgba(b.rgb, a * 0.82);
        ctx.lineWidth = w;
        ctx.stroke();
        ctx.strokeStyle = rgba([255, 255, 255], a * 0.96);
        ctx.lineWidth = Math.max(1.5, w * 0.38);
        ctx.stroke();
        const segs = 24;
        for (let strand = 0; strand < 2; strand++) {
          ctx.beginPath();
          for (let i = 0; i <= segs; i++) {
            const t = i / segs;
            const env = Math.sin(t * Math.PI);
            const wave = Math.sin(t * 14 - b.phase + strand * Math.PI) * w * 0.95 * (0.35 + 0.65 * env);
            const px = lerp(b.x1, b.x2, t) + nx * wave;
            const py = lerp(b.y1, b.y2, t) + ny * wave;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.strokeStyle = rgba(strand === 0 ? [254, 240, 138] : [255, 255, 255], a * 0.72);
          ctx.lineWidth = Math.max(1, 2.4 * b.zoom * fadeOut);
          ctx.stroke();
        }
        this.drawStarFlare(ctx, b.x1, b.y1, 34 * b.zoom * (0.6 + 0.4 * fadeOut), "#fef08a", a * 0.92, b.phase * 0.14);
        this.drawGlow(ctx, b.x2, b.y2, 56 * b.zoom * pulse, "#fde047", a * 0.88, true);
        this.drawStarFlare(ctx, b.x2, b.y2, 62 * b.zoom * pulse, "#fef08a", a, -b.phase * 0.18);
        ctx.restore();
      }
    }
    drawSlashes(ctx) {
      for (const sl of this.slashes) {
        if (sl.delay > 0) continue;
        const p = clamp5(1 - sl.life / sl.max, 0, 1);
        const a = 1 - easeOutCubic2(p);
        if (a <= 0.01) continue;
        const drawCrescent = (radius, width, rgb, alpha) => {
          const segs = 16;
          const baseA = sl.claw ? -HALF_PI : sl.angle;
          const start = baseA - sl.sweep * 0.5;
          const end = baseA + sl.sweep * (0.28 + 0.22 * easeOutExpo(Math.min(1, p * 2.2)));
          const outerPts = [];
          const innerPts = [];
          const clawCenterY = sl.claw ? radius * sl.curve * 0.78 : 0;
          for (let i = 0; i <= segs; i++) {
            const u = i / segs;
            const ang = lerp(start, end, u);
            const env = Math.pow(Math.sin(u * Math.PI), sl.claw ? 0.55 : 0.72);
            const w = width * env * (1 - p * 0.45);
            const rx = radius;
            const ry = radius * sl.curve;
            const lx = Math.cos(ang) * rx;
            const ly = Math.sin(ang) * ry + clawCenterY;
            const nx = Math.cos(ang);
            const ny = Math.sin(ang) * (1 / Math.max(0.2, sl.curve));
            const nLen = Math.hypot(nx, ny) || 1;
            outerPts.push({ x: lx + nx / nLen * w * 0.65, y: ly + ny / nLen * w * 0.65 });
            innerPts.push({ x: lx - nx / nLen * w * 0.35, y: ly - ny / nLen * w * 0.35 });
          }
          ctx.beginPath();
          for (let i = 0; i < outerPts.length; i++) {
            if (i === 0) ctx.moveTo(outerPts[i].x, outerPts[i].y);
            else ctx.lineTo(outerPts[i].x, outerPts[i].y);
          }
          for (let i = innerPts.length - 1; i >= 0; i--) {
            ctx.lineTo(innerPts[i].x, innerPts[i].y);
          }
          ctx.closePath();
          ctx.fillStyle = rgba(rgb, alpha);
          ctx.fill();
        };
        ctx.save();
        ctx.translate(sl.x, sl.y);
        if (sl.claw) ctx.rotate(sl.angle);
        ctx.globalCompositeOperation = "lighter";
        drawCrescent(sl.r, sl.width * 1.15, sl.rgb, a * 0.85);
        drawCrescent(sl.r * 1.02, sl.width * 0.42, [255, 255, 255], a * 0.96);
        if (sl.double) {
          drawCrescent(sl.r * 0.78, sl.width * 0.64, mixRgb(sl.rgb, [255, 255, 255], 0.4), a * 0.66);
        }
        if (sl.claw) {
          const tipA = -HALF_PI + sl.sweep * 0.42;
          this.drawGlow(
            ctx,
            Math.cos(tipA) * sl.r,
            Math.sin(tipA) * sl.r * sl.curve + sl.r * sl.curve * 0.78,
            sl.width * 2.1,
            "#fb923c",
            a * 0.56,
            true
          );
        }
        ctx.restore();
      }
    }
    drawArrows(ctx) {
      const evalPos = (ar, t) => {
        const mx = (ar.x1 + ar.x2) * 0.5;
        const my = (ar.y1 + ar.y2) * 0.5 - ar.arc;
        const inv = 1 - t;
        return {
          x: inv * inv * ar.x1 + 2 * inv * t * mx + t * t * ar.x2,
          y: inv * inv * ar.y1 + 2 * inv * t * my + t * t * ar.y2
        };
      };
      for (const ar of this.arrows) {
        if (ar.delay > 0) continue;
        const t = clamp5(1 - ar.life / ar.max, 0, 1);
        const pos = evalPos(ar, t);
        const prev = evalPos(ar, Math.max(0, t - 0.04));
        const ang = Math.atan2(pos.y - prev.y, pos.x - prev.x);
        const z = ar.zoom;
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        ctx.lineCap = "round";
        const trailStart = Math.max(0, t - (ar.rain ? 0.48 : 0.34));
        const segs = 10;
        for (let i = 0; i < segs; i++) {
          const u0 = i / segs;
          const u1 = (i + 1) / segs;
          const p0 = evalPos(ar, lerp(trailStart, t, u0));
          const p1 = evalPos(ar, lerp(trailStart, t, u1));
          const alpha = u1 * (ar.heavy ? 0.85 : 0.68);
          ctx.strokeStyle = rgba(ar.rgb, alpha);
          ctx.lineWidth = Math.max(0.8, (ar.heavy ? 7.5 : 4.2) * u1 * z);
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.stroke();
          ctx.strokeStyle = rgba([255, 255, 255], alpha * 0.8);
          ctx.lineWidth = Math.max(0.6, (ar.heavy ? 2.6 : 1.5) * u1 * z);
          ctx.stroke();
        }
        ctx.translate(pos.x, pos.y);
        ctx.rotate(ang);
        ctx.globalCompositeOperation = "source-over";
        const len = (ar.heavy ? 32 : 24) * z;
        const shaftW = (ar.heavy ? 2.8 : 1.9) * z;
        ctx.strokeStyle = "#1c1512";
        ctx.lineWidth = shaftW + 1.4;
        ctx.beginPath();
        ctx.moveTo(-len * 0.62, 0);
        ctx.lineTo(len * 0.38, 0);
        ctx.stroke();
        ctx.strokeStyle = ar.heavy ? "#fde68a" : "#d6b286";
        ctx.lineWidth = shaftW;
        ctx.beginPath();
        ctx.moveTo(-len * 0.62, 0);
        ctx.lineTo(len * 0.38, 0);
        ctx.stroke();
        const fLen = 8.5 * z;
        const fSpan = (ar.heavy ? 5.6 : 4.2) * z;
        ctx.fillStyle = ar.heavy ? "#fef08a" : "#f8f4ea";
        ctx.beginPath();
        ctx.moveTo(-len * 0.64, 0);
        ctx.lineTo(-len * 0.64 - fLen * 0.4, -fSpan);
        ctx.lineTo(-len * 0.64 + fLen * 0.6, -fSpan * 0.25);
        ctx.lineTo(-len * 0.64 + fLen * 0.45, 0);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(-len * 0.64, 0);
        ctx.lineTo(-len * 0.64 - fLen * 0.4, fSpan);
        ctx.lineTo(-len * 0.64 + fLen * 0.6, fSpan * 0.25);
        ctx.lineTo(-len * 0.64 + fLen * 0.45, 0);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = "#f8fafc";
        ctx.beginPath();
        ctx.moveTo(len * 0.56, 0);
        ctx.lineTo(len * 0.22, -4.4 * z);
        ctx.lineTo(len * 0.28, 0);
        ctx.lineTo(len * 0.22, 4.4 * z);
        ctx.closePath();
        ctx.fill();
        ctx.globalCompositeOperation = "lighter";
        this.drawGlow(ctx, len * 0.46, 0, (ar.heavy ? 18 : 11) * z, ar.color, 0.9, true);
        ctx.restore();
      }
    }
    drawBolts(ctx) {
      for (const bolt of this.bolts) {
        if (bolt.delay > 0) continue;
        const p = clamp5(1 - bolt.life / bolt.max, 0, 1);
        const flicker = p < 0.16 ? 1 : p < 0.28 ? 0.42 : p < 0.42 ? 0.92 : Math.pow(1 - (p - 0.42) / 0.58, 1.5);
        if (flicker <= 0.02) continue;
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        const passes = [
          { scale: 18 * bolt.zoom, rgb: [99, 102, 241], alpha: 0.34 * flicker },
          { scale: 8.5 * bolt.zoom, rgb: bolt.rgb, alpha: 0.72 * flicker },
          { scale: 3.1 * bolt.zoom, rgb: [255, 255, 255], alpha: 0.98 * flicker }
        ];
        for (const pass of passes) {
          for (const br of bolt.branches) {
            if (br.pts.length < 2) continue;
            ctx.strokeStyle = rgba(pass.rgb, pass.alpha * br.alpha);
            ctx.lineWidth = Math.max(0.8, pass.scale * br.width);
            ctx.beginPath();
            for (let i = 0; i < br.pts.length; i++) {
              const pt = br.pts[i];
              if (i === 0) ctx.moveTo(pt.x, pt.y);
              else ctx.lineTo(pt.x, pt.y);
            }
            ctx.stroke();
          }
        }
        this.drawGlow(ctx, bolt.x, bolt.y, 76 * bolt.zoom * (0.7 + 0.3 * flicker), "#93c5fd", flicker * 0.92, true);
        this.drawStarFlare(ctx, bolt.x, bolt.y - 2 * bolt.zoom, 68 * bolt.zoom * flicker, "#c7d2fe", flicker, p * 0.5);
        ctx.restore();
      }
    }
    drawFireballs(ctx) {
      for (const fb of this.fireballs) {
        if (fb.delay > 0) continue;
        const p = clamp5(1 - fb.life / fb.max, 0, 1);
        const r = lerp(fb.r0, fb.r1, easeOutCubic2(p));
        const a = 1 - easeInQuad(p);
        if (a <= 0.01) continue;
        const cy = fb.y + fb.driftY * p;
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        this.drawGlow(ctx, fb.x, cy, r, fb.color, a * 0.92, fb.hotCore);
        if (fb.hotCore && p < 0.45) {
          this.drawGlow(ctx, fb.x, cy, r * 0.52, "#ffffff", (1 - p / 0.45) * 0.78, true);
        }
        ctx.restore();
      }
    }
    drawStarBursts(ctx) {
      for (const sb of this.starbursts) {
        if (sb.delay > 0) continue;
        const p = clamp5(1 - sb.life / sb.max, 0, 1);
        const outerR = lerp(sb.r0, sb.r1, easeOutCubic2(p));
        const innerR = outerR * (sb.jagged ? 0.36 : 0.24);
        const a = 1 - easeOutCubic2(p);
        if (a <= 0.01) continue;
        ctx.save();
        ctx.translate(sb.x, sb.y);
        ctx.rotate(sb.rot + sb.spin * p);
        ctx.globalCompositeOperation = "lighter";
        this.drawGlow(ctx, 0, 0, outerR * 0.92, sb.color, a * 0.65, true);
        const verts = sb.points * 2;
        ctx.beginPath();
        for (let i = 0; i < verts; i++) {
          const ang = i / verts * TWO_PI2;
          const jitter = sb.jagged && i % 2 === 0 ? 0.8 + 0.32 * Math.sin(i * 4.3 + sb.rot) : 1;
          const rr = (i % 2 === 0 ? outerR : innerR) * jitter;
          const px = Math.cos(ang) * rr;
          const py = Math.sin(ang) * rr;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fillStyle = rgba(sb.rgb, a * 0.86);
        ctx.fill();
        ctx.strokeStyle = rgba([255, 255, 255], a * 0.95);
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.restore();
      }
    }
    drawParticles(ctx) {
      for (let i = 0; i < this.particles.length; i++) {
        const p = this.particles[i];
        if (!p.active || p.delay > 0 || p.additive) continue;
        this.drawSingleParticle(ctx, p);
      }
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < this.particles.length; i++) {
        const p = this.particles[i];
        if (!p.active || p.delay > 0 || !p.additive) continue;
        this.drawSingleParticle(ctx, p);
      }
      ctx.restore();
    }
    drawSingleParticle(ctx, p) {
      const progress = clamp5(1 - p.life / p.max, 0, 1);
      const fade = p.kind === "smoke" ? clamp5(progress / 0.16, 0, 1) * (1 - easeInQuad(progress)) : 1 - easeInQuad(progress);
      if (fade <= 0.01) return;
      const sz = p.size * lerp(1, p.scaleEnd, progress);
      switch (p.kind) {
        case "spark": {
          const spd = Math.hypot(p.vx, p.vy);
          const len = clamp5(spd * 0.048, sz * 1.4, sz * 5.8);
          this.drawGlow(ctx, p.x, p.y, sz * p.glowScale, p.color, fade * 0.64, true);
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.strokeStyle = rgba(p.rgb, fade * 0.92);
          ctx.lineWidth = Math.max(1, sz * 0.7);
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(-len * 0.75, 0);
          ctx.lineTo(len * 0.45, 0);
          ctx.stroke();
          ctx.strokeStyle = rgba([255, 255, 255], fade);
          ctx.lineWidth = Math.max(0.7, sz * 0.32);
          ctx.stroke();
          ctx.restore();
          break;
        }
        case "ember": {
          const flick = 0.72 + 0.28 * Math.sin(this.time * 22 + p.phase);
          this.drawGlow(ctx, p.x, p.y, sz * p.glowScale, p.color, fade * flick * 0.88, true);
          break;
        }
        case "smoke": {
          const variant = p.rgb[0] > 140 ? "dust" : p.rgb[0] > 70 ? "warm" : "dark";
          const sprite = this.sprites.getSmokeSprite(variant);
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.globalAlpha = fade * (variant === "dust" ? 0.56 : 0.68);
          ctx.drawImage(sprite, -sz, -sz, sz * 2, sz * 2);
          ctx.restore();
          break;
        }
        case "feather": {
          const tumble = Math.cos(p.rot * 1.5 + p.phase);
          const wScale = 0.28 + Math.abs(tumble) * 0.72;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.scale(1, wScale);
          ctx.globalAlpha = fade * 0.94;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.moveTo(-sz * 1.25, 0);
          ctx.quadraticCurveTo(-sz * 0.2, -sz * 0.62, sz * 1.15, -sz * 0.14);
          ctx.quadraticCurveTo(sz * 0.35, sz * 0.52, -sz * 1.25, 0);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = "rgba(255,255,255,0.68)";
          ctx.lineWidth = Math.max(0.6, sz * 0.12);
          ctx.beginPath();
          ctx.moveTo(-sz * 1.35, 0.05 * sz);
          ctx.lineTo(sz * 0.98, -sz * 0.08);
          ctx.stroke();
          ctx.restore();
          break;
        }
        case "petal": {
          const flutter = 0.32 + Math.abs(Math.sin(p.rot * 1.4 + p.phase)) * 0.68;
          this.drawGlow(ctx, p.x, p.y, sz * 1.9, p.color, fade * 0.35, false);
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.scale(1, flutter);
          ctx.fillStyle = rgba(p.rgb, fade * 0.85);
          ctx.beginPath();
          ctx.moveTo(-sz * 0.8, 0);
          ctx.quadraticCurveTo(0, -sz * 0.92, sz * 0.9, 0);
          ctx.quadraticCurveTo(0, sz * 0.72, -sz * 0.8, 0);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
          break;
        }
        case "ring_spark": {
          this.drawGlow(ctx, p.x, p.y, sz * 2.5, p.color, fade * 0.7, true);
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = rgba([255, 255, 255], fade * 0.94);
          ctx.beginPath();
          ctx.moveTo(0, -sz * 1.2);
          ctx.lineTo(sz * 0.62, 0);
          ctx.lineTo(0, sz * 1.2);
          ctx.lineTo(-sz * 0.62, 0);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
          break;
        }
        case "wood_splinter": {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.globalAlpha = fade;
          ctx.fillStyle = p.color;
          ctx.strokeStyle = "#3b2412";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(-sz * 1.1, -sz * 0.28);
          ctx.lineTo(sz * 1.05, -sz * 0.12);
          ctx.lineTo(sz * 0.72, sz * 0.3);
          ctx.lineTo(-sz * 0.95, sz * 0.24);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.restore();
          break;
        }
        case "lightning_mote": {
          const flick = 0.55 + 0.45 * Math.sin(this.time * 40 + p.phase);
          this.drawGlow(ctx, p.x, p.y, sz * 2.6, p.color, fade * flick * 0.85, true);
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot + Math.floor(this.time * 24) * 0.8);
          ctx.strokeStyle = rgba([255, 255, 255], fade * flick);
          ctx.lineWidth = Math.max(1, sz * 0.34);
          ctx.beginPath();
          ctx.moveTo(-sz * 1.3, -sz * 0.3);
          ctx.lineTo(-sz * 0.2, sz * 0.4);
          ctx.lineTo(sz * 0.35, -sz * 0.35);
          ctx.lineTo(sz * 1.25, sz * 0.25);
          ctx.stroke();
          ctx.restore();
          break;
        }
        case "cross_plus": {
          this.drawGlow(ctx, p.x, p.y, sz * 2.5, p.color, fade * 0.65, true);
          ctx.save();
          ctx.translate(p.x, p.y);
          const arm = sz * 0.92;
          const thick = Math.max(1.2, sz * 0.34);
          ctx.fillStyle = rgba(p.rgb, fade * 0.92);
          ctx.fillRect(-thick * 0.5, -arm, thick, arm * 2);
          ctx.fillRect(-arm, -thick * 0.5, arm * 2, thick);
          ctx.fillStyle = rgba([255, 255, 255], fade * 0.92);
          ctx.fillRect(-thick * 0.26, -arm * 0.8, thick * 0.52, arm * 1.6);
          ctx.fillRect(-arm * 0.8, -thick * 0.26, arm * 1.6, thick * 0.52);
          ctx.restore();
          break;
        }
      }
    }
    drawFloats(ctx) {
      if (this.floats.length === 0) return;
      ctx.save();
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (const f of this.floats) {
        const p = clamp5(1 - f.life / f.max, 0, 1);
        const pop = p < 0.16 ? lerp(0.35, 1.24, easeOutBack(p / 0.16)) : p < 0.28 ? lerp(1.24, 1, (p - 0.16) / 0.12) : 1;
        const alpha = p > 0.68 ? 1 - (p - 0.68) / 0.32 : 1;
        if (alpha <= 0.01) continue;
        ctx.save();
        ctx.translate(f.x, f.y);
        ctx.scale(pop, pop);
        ctx.globalAlpha = alpha;
        if (f.glow) {
          ctx.save();
          ctx.globalCompositeOperation = "lighter";
          const gw = Math.max(46, f.text.length * f.size * 0.52);
          this.drawGlow(ctx, 0, 0, gw, f.color, 0.42 * alpha, false);
          ctx.restore();
        }
        ctx.font = `900 ${Math.round(f.size)}px Inter, system-ui, sans-serif`;
        ctx.lineJoin = "round";
        ctx.miterLimit = 2;
        ctx.fillStyle = "rgba(8, 6, 14, 0.72)";
        ctx.fillText(f.text, 0, 2.5);
        ctx.strokeStyle = "#0c0a14";
        ctx.lineWidth = Math.max(4.5, f.size * 0.24);
        ctx.strokeText(f.text, 0, 0);
        ctx.fillStyle = f.color;
        ctx.fillText(f.text, 0, 0);
        if (f.sub) {
          ctx.font = "800 10.5px Inter, system-ui, sans-serif";
          const padX = 7;
          const badgeH = 16;
          const tw = ctx.measureText(f.sub).width;
          const bw = tw + padX * 2;
          const by = f.size * 0.58;
          drawRoundedRect(ctx, -bw * 0.5, by - badgeH * 0.5, bw, badgeH, 5);
          ctx.fillStyle = "rgba(12, 10, 20, 0.88)";
          ctx.fill();
          ctx.strokeStyle = rgba(f.rgb, 0.82);
          ctx.lineWidth = 1.25;
          ctx.stroke();
          ctx.fillStyle = "#fef9c3";
          ctx.fillText(f.sub, 0, by + 0.5);
        }
        ctx.restore();
      }
      ctx.restore();
    }
  };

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
      __publicField(this, "vfx", new VFXEngine());
      __publicField(this, "animator", new UnitAnimator());
      __publicField(this, "atmosphere", new AtmosphereEngine());
      __publicField(this, "ambientSparkAcc", 0);
      __publicField(this, "lastCasterId", null);
      __publicField(this, "lastCasterSkillId", null);
      __publicField(this, "camFxZoom", 0);
      __publicField(this, "camFxX", 0);
      __publicField(this, "camFxY", 0);
      __publicField(this, "speedScale", 1);
      __publicField(this, "shakeT", 0);
      __publicField(this, "shakeMag", 0);
      __publicField(this, "hitstopT", 0);
      this.canvas = canvas;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas 2D unavailable");
      this.ctx = ctx;
      this.bank = bank;
      this.resize();
    }
    setSpeedScale(scale) {
      this.speedScale = Math.max(0.5, Math.min(3, scale));
    }
    triggerCameraPulse(sx, sy, zoomBump) {
      this.camFxZoom = Math.max(this.camFxZoom, zoomBump);
      const maxShiftX = Math.min(48, this.camFxZoom * this.width * 0.4);
      const maxShiftY = Math.min(34, this.camFxZoom * this.height * 0.36);
      const dx = sx - this.width / 2;
      const dy = sy - this.height / 2;
      this.camFxX = Math.max(-maxShiftX, Math.min(maxShiftX, -dx * 0.14));
      this.camFxY = Math.max(-maxShiftY, Math.min(maxShiftY, -dy * 0.12));
    }
    playUltimateVFX(engine, casterId, skillId) {
      const caster = engine.state.units.find((u) => u.id === casterId);
      const p = caster ? this.projectRef(engine, { x: caster.x, y: caster.y, layerId: caster.layerId }) : { sx: this.width / 2, sy: this.height / 2, tw: 64, th: 32, eh: 18 };
      const kind = skillId === "tempestade_plumas" || skillId === "furia_fauna" ? "feathers" : skillId === "halito_sol" ? "sunbreath" : "aurora";
      this.vfx.playUltimateEffect(kind, p.sx, p.sy, this.width, this.height, this.cam.zoom);
      this.triggerCameraPulse(p.sx, p.sy, 0.055);
      this.shake(11, 0.42);
      this.hitstopT = Math.max(this.hitstopT, 0.07);
      if (caster) {
        this.animator.triggerCast(
          caster.id,
          skillId === "furia_fauna" || skillId === "tempestade_plumas" ? "#6ee7b7" : skillId === "cem_sois" ? "#fb923c" : "#fde047"
        );
      }
    }
    resize() {
      this.dpr = Math.min(2, window.devicePixelRatio || 1);
      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.canvas.width = Math.floor(this.width * this.dpr);
      this.canvas.height = Math.floor(this.height * this.dpr);
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      this.atmosphere.resize(this.width, this.height);
      this.recomputeTileSize();
    }
    recomputeTileSize() {
      const fitW = this.width / (this.gridSize * 1.12);
      const fitH = this.height * 0.92 / (this.gridSize * 0.62);
      this.cam.tileW = Math.max(38, Math.min(82, Math.floor(Math.min(fitW, fitH))));
      this.cam.tileH = Math.floor(this.cam.tileW / 2);
      this.cam.elevH = Math.floor(this.cam.tileH * 0.56);
    }
    getDefaultPanX(isPainted) {
      if (!isPainted) return 0;
      const aspect = this.width / Math.max(1, this.height);
      return aspect < 1.52 ? -Math.round((1.52 - aspect) * this.width * 0.24) : 0;
    }
    getDefaultPanY(isPainted) {
      return isPainted ? 0 : -Math.round(this.height * 0.04);
    }
    resetVisuals(engine) {
      this.gridSize = engine.state.gridSize;
      this.recomputeTileSize();
      this.visuals.clear();
      this.animator.clear();
      this.vfx.clear();
      this.camFxZoom = 0;
      this.camFxX = 0;
      this.camFxY = 0;
      this.shakeT = 0;
      this.hitstopT = 0;
      this.lastCasterId = null;
      this.lastCasterSkillId = null;
      const isPainted = Boolean(engine.state.stage.paintedBackdrop);
      this.cam.panX = this.getDefaultPanX(isPainted);
      this.cam.panY = this.getDefaultPanY(isPainted);
      this.cam.zoom = 1;
      this.cam.rotation = 0;
      engine.state.units.forEach((u, i) => {
        this.ensureVisual(engine, u, i * 0.85);
      });
    }
    ensureVisual(engine, u, seed = 0) {
      const tile = getUnitTile(engine.state, u);
      const tz = Math.max(0, tile?.elev ?? engine.getElev(u.x, u.y));
      const toff = tile?.offsetZ ?? 0;
      this.animator.ensure(u.id, u.x, u.y, tz, toff, seed || void 0);
      let v = this.visuals.get(u.id);
      if (!v) {
        v = {
          x: u.x,
          y: u.y,
          z: tz,
          offZ: toff,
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
      this.vfx.pushFloat(x, y, text, color, size, life, sub);
    }
    handleEvents(engine, events, onFallDone) {
      const z = this.cam.zoom;
      for (const ev of events) {
        switch (ev.type) {
          case "ultimate": {
            this.playUltimateVFX(engine, ev.casterId, ev.skillId);
            break;
          }
          case "move": {
            const u = engine.state.units.find((x) => x.id === ev.unitId);
            if (!u) break;
            this.ensureVisual(engine, u);
            const isLeap = this.lastCasterId === u.id && (this.lastCasterSkillId === "salto_acrobatico" || this.lastCasterSkillId === "investida_solar" || this.lastCasterSkillId === "passo_relampago" || this.lastCasterSkillId === "bote_lobo");
            this.animator.queueMove(u.id, ev.path, isLeap);
            const first = ev.path[0];
            const last = ev.path[ev.path.length - 1];
            const pf = this.projectRef(engine, first);
            const pl = this.projectRef(engine, last);
            if (this.lastCasterId === u.id && (this.lastCasterSkillId === "investida_solar" || this.lastCasterSkillId === "bote_lobo")) {
              this.vfx.playSolarDash(pf.sx, pf.sy - pf.tw * 0.28, pl.sx, pl.sy - pl.tw * 0.28, z);
            } else if (this.lastCasterId === u.id && (this.lastCasterSkillId === "salto_acrobatico" || this.lastCasterSkillId === "passo_relampago")) {
              this.vfx.playWindVortex(pf.sx, pf.sy, z, 0.58);
            } else {
              this.spawnSparks(pl.sx, pl.sy, "#f6e7be", 5, 45);
            }
            break;
          }
          case "undo": {
            const u = engine.state.units.find((x) => x.id === ev.unitId);
            if (!u) break;
            const v = this.ensureVisual(engine, u);
            const tile = getTileAt(engine.state, ev.to.x, ev.to.y, ev.to.layerId);
            const tz = Math.max(0, tile?.elev ?? engine.getElev(ev.to.x, ev.to.y));
            const toff = tile?.offsetZ ?? 0;
            v.x = ev.to.x;
            v.y = ev.to.y;
            v.z = tz;
            v.offZ = toff;
            v.pathQueue = [];
            this.animator.snap(u.id, ev.to.x, ev.to.y, tz, toff);
            this.vfx.playWindVortex(this.projectRef(engine, ev.to).sx, this.projectRef(engine, ev.to).sy, z, 0.48);
            break;
          }
          case "attack": {
            const caster = engine.state.units.find((x) => x.id === ev.casterId);
            if (!caster) break;
            this.lastCasterId = ev.casterId;
            this.lastCasterSkillId = ev.skillId;
            this.ensureVisual(engine, caster);
            const cp = this.projectRef(engine, { x: caster.x, y: caster.y, layerId: caster.layerId });
            const tp = this.projectRef(engine, ev.targetCoord);
            const dx = tp.sx - cp.sx;
            const dy = tp.sy - cp.sy;
            const d = Math.hypot(dx, dy) || 1;
            const nx = dx / d;
            const ny = dy / d;
            const sk = engine.getSkillDef(ev.skillId);
            const isHeavy = Boolean(sk && (sk.isUltimate || sk.id === "impacto" || sk.id === "rajada_real" || sk.id === "julgamento_juno"));
            if (sk?.kind === "heal" || sk?.kind === "buff") {
              this.animator.triggerCast(caster.id, sk.color);
            } else {
              this.animator.triggerAttack(caster.id, nx, ny, isHeavy);
            }
            if (!sk) {
              this.vfx.playSlash(tp.sx, tp.sy - tp.tw * 0.36, ev.color, z, false);
              break;
            }
            switch (sk.id) {
              case "estocada":
                this.vfx.playSlash(tp.sx, tp.sy - tp.tw * 0.38, "#e0f2fe", z, false);
                break;
              case "impacto":
                this.vfx.playShieldSlam(tp.sx, tp.sy - tp.tw * 0.25, nx, ny, z);
                this.triggerCameraPulse(tp.sx, tp.sy, 0.025);
                break;
              case "investida_solar":
                this.vfx.playSolarDash(cp.sx, cp.sy - cp.tw * 0.28, tp.sx, tp.sy - tp.tw * 0.28, z);
                this.vfx.playLightPillar(tp.sx, tp.sy, "#fde047", z, false);
                break;
              case "bastiao":
                this.vfx.playBastion(cp.sx, cp.sy, z);
                break;
              case "flecha_alta":
              case "tiro_repulsor":
                this.vfx.playArrow(
                  cp.sx,
                  cp.sy - cp.tw * 0.42,
                  tp.sx,
                  tp.sy - tp.tw * 0.34,
                  sk.arcShot ? 88 * z : 18 * z,
                  sk.color,
                  z,
                  sk.id === "tiro_repulsor"
                );
                break;
              case "chuva_flechas": {
                const offsets = [
                  { x: 0, y: 0 },
                  { x: tp.tw * 0.5, y: -tp.th * 0.5 },
                  { x: -tp.tw * 0.5, y: tp.th * 0.5 },
                  { x: tp.tw * 0.5, y: tp.th * 0.5 },
                  { x: -tp.tw * 0.5, y: -tp.th * 0.5 }
                ];
                this.vfx.playArrowRain(tp.sx, tp.sy, offsets, sk.color, z);
                break;
              }
              case "salto_acrobatico":
                this.vfx.playWindVortex(cp.sx, cp.sy, z, 0.55);
                break;
              case "onda_solar":
                this.vfx.playSolarBeam(cp.sx, cp.sy - cp.tw * 0.52, tp.sx, tp.sy - tp.tw * 0.34, z);
                break;
              case "julgamento_juno":
                this.vfx.playLightPillar(tp.sx, tp.sy, "#fef08a", z, true);
                this.vfx.addGroundRune(tp.sx, tp.sy, tp.tw * 0.92, "#fde047", 1.1);
                this.triggerCameraPulse(tp.sx, tp.sy, 0.03);
                break;
              case "luz_curativa":
                this.vfx.playHealSpiral(tp.sx, tp.sy, z);
                break;
              case "bencao_celeste":
                this.vfx.playBastion(tp.sx, tp.sy, z);
                this.vfx.addGroundRune(tp.sx, tp.sy, tp.tw * 0.58, "#bae6fd", 0.9);
                break;
              case "garras":
                this.vfx.playClawSlash(tp.sx, tp.sy - tp.tw * 0.34, z);
                break;
              case "rajada_vento":
                this.vfx.playWindVortex(tp.sx, tp.sy, z, 0.95);
                break;
              case "rajada_real":
                this.vfx.playWindVortex(tp.sx, tp.sy, z, 1.45);
                this.triggerCameraPulse(tp.sx, tp.sy, 0.032);
                break;
              case "raio_borrasca":
                this.vfx.playLightningBolt(tp.sx, tp.sy, z);
                this.shake(8, 0.25);
                break;
              case "tempestade_plumas": {
                const offsets = [
                  { x: 0, y: 0 },
                  { x: tp.tw * 0.52, y: -tp.th * 0.52 },
                  { x: -tp.tw * 0.52, y: tp.th * 0.52 },
                  { x: tp.tw * 0.52, y: tp.th * 0.52 },
                  { x: -tp.tw * 0.52, y: -tp.th * 0.52 }
                ];
                this.vfx.playArrowRain(tp.sx, tp.sy, offsets, "#fde68a", z * 1.15);
                this.vfx.playWindVortex(tp.sx, tp.sy, z, 1.5);
                break;
              }
              case "egide_aurora":
                this.vfx.playLightPillar(cp.sx, cp.sy, "#fde047", z * 1.2, true);
                this.vfx.addGroundRune(cp.sx, cp.sy, cp.tw * 1.45, "#fef08a", 1.5);
                break;
              case "halito_sol":
                this.vfx.playHealSpiral(cp.sx, cp.sy, z * 1.2);
                this.vfx.addGroundRune(cp.sx, cp.sy, cp.tw * 1.6, "#fde68a", 1.6);
                break;
              case "lanca_celeste":
                this.vfx.playSolarBeam(cp.sx, cp.sy - cp.tw * 0.38, tp.sx, tp.sy - tp.tw * 0.32, z);
                break;
              case "escudo_juizo":
                this.vfx.playShieldSlam(tp.sx, tp.sy - tp.tw * 0.26, nx, ny, z * 1.15);
                this.vfx.playBastion(cp.sx, cp.sy, z * 0.72);
                this.triggerCameraPulse(tp.sx, tp.sy, 0.028);
                break;
              case "consagracao":
                this.vfx.playLightPillar(tp.sx, tp.sy, "#fef08a", z * 1.05, true);
                this.vfx.addGroundRune(tp.sx, tp.sy, tp.tw * 0.9, "#fbbf24", 1.1);
                break;
              case "protecao_real":
              case "rugido_protetor":
                this.vfx.playBastion(cp.sx, cp.sy, z * 1.18);
                this.vfx.addGroundRune(cp.sx, cp.sy, cp.tw * 1.05, ev.color, 1);
                break;
              case "juizo_egide":
                this.vfx.playLightPillar(cp.sx, cp.sy, "#f59e0b", z * 1.25, true);
                this.vfx.addGroundRune(cp.sx, cp.sy, cp.tw * 1.55, "#fbbf24", 1.5);
                break;
              case "mordida_voraz":
                this.vfx.playClawSlash(tp.sx, tp.sy - tp.tw * 0.34, z * 1.05);
                break;
              case "bote_lobo":
                this.vfx.playSolarDash(cp.sx, cp.sy - cp.tw * 0.26, tp.sx, tp.sy - tp.tw * 0.26, z);
                this.vfx.playClawSlash(tp.sx, tp.sy - tp.tw * 0.32, z * 1.15);
                break;
              case "patada_sismica":
                this.vfx.playShieldSlam(tp.sx, tp.sy - tp.tw * 0.2, nx, ny, z * 1.28);
                this.vfx.addGroundRune(tp.sx, tp.sy, tp.tw * 0.85, "#f59e0b", 0.9);
                this.triggerCameraPulse(tp.sx, tp.sy, 0.036);
                break;
              case "espinhos_juno":
                this.vfx.playWindVortex(tp.sx, tp.sy, z * 1.15, 1.1);
                this.vfx.addGroundRune(tp.sx, tp.sy, tp.tw * 0.88, "#4ade80", 1);
                break;
              case "vigor_selvagem":
              case "meditacao_solar":
                this.vfx.playHealSpiral(tp.sx, tp.sy, z * 0.95);
                this.vfx.playBastion(tp.sx, tp.sy, z * 0.72);
                break;
              case "furia_fauna":
                this.vfx.playWindVortex(cp.sx, cp.sy, z * 1.3, 1.65);
                this.vfx.addGroundRune(cp.sx, cp.sy, cp.tw * 1.5, "#34d399", 1.45);
                break;
              case "punho_vendaval":
                this.vfx.playShieldSlam(tp.sx, tp.sy - tp.tw * 0.3, nx, ny, z * 0.95);
                break;
              case "palma_espiritual":
                this.vfx.playSolarBeam(cp.sx, cp.sy - cp.tw * 0.34, tp.sx, tp.sy - tp.tw * 0.34, z * 1.1);
                this.vfx.playShieldSlam(tp.sx, tp.sy - tp.tw * 0.25, nx, ny, z * 1.08);
                break;
              case "passo_relampago":
                this.vfx.playWindVortex(cp.sx, cp.sy, z, 0.7);
                break;
              case "cem_sois":
                this.vfx.playLightPillar(cp.sx, cp.sy, "#fb923c", z * 1.3, true);
                this.vfx.addGroundRune(cp.sx, cp.sy, cp.tw * 1.6, "#fde047", 1.6);
                break;
              default:
                this.vfx.playSlash(tp.sx, tp.sy - tp.tw * 0.36, ev.color, z, isHeavy);
                break;
            }
            break;
          }
          case "damage": {
            const u = engine.state.units.find((x) => x.id === ev.unitId);
            const p = this.projectRef(engine, ev.at);
            const isBig = Boolean(ev.tag?.includes("COSTAS") || ev.tag?.includes("EXPLOS\xC3O") || ev.tag?.includes("QUEDA"));
            if (u) {
              const v = this.ensureVisual(engine, u);
              v.flash = 0.22;
              const caster = this.lastCasterId ? engine.state.units.find((c) => c.id === this.lastCasterId) : null;
              const cp = caster ? this.projectRef(engine, { x: caster.x, y: caster.y, layerId: caster.layerId }) : p;
              const d = Math.hypot(p.sx - cp.sx, p.sy - cp.sy) || 1;
              const rx = caster ? (p.sx - cp.sx) / d : u.team === "enemy" ? 1 : -1;
              const ry = caster ? (p.sy - cp.sy) / d : 0;
              this.animator.triggerHurt(u.id, rx, ry, isBig || ev.amount >= 32);
            }
            this.pushFloat(
              p.sx,
              p.sy - p.tw * 0.84,
              ev.amount > 0 ? `-${ev.amount}` : `ESC ${ev.absorbed}`,
              ev.amount > 0 ? ev.tag?.includes("COSTAS") ? "#fde047" : ev.color : "#7dd3fc",
              isBig ? 23 : 19,
              1.18,
              ev.tag || (ev.absorbed > 0 && ev.amount > 0 ? `(-${ev.absorbed} esc)` : void 0)
            );
            if (u?.flying) {
              this.spawnFeathers(
                p.sx,
                p.sy - p.tw * 0.42,
                u.sprite === "harpy-wind" ? "#c49ef0" : u.sprite === "harpy-claw" ? "#dfa26f" : u.sprite === "harpy-storm" ? "#a6cde8" : "#e4c177",
                9
              );
            }
            this.spawnSparks(p.sx, p.sy - p.tw * 0.4, ev.color, isBig ? 14 : 9, isBig ? 145 : 115);
            this.hitstopT = Math.max(this.hitstopT, isBig ? 0.058 : 0.04);
            this.shake(isBig ? 8 : 5, isBig ? 0.22 : 0.16);
            if (isBig) this.triggerCameraPulse(p.sx, p.sy, 0.025);
            break;
          }
          case "heal": {
            const p = this.projectRef(engine, ev.at);
            this.pushFloat(p.sx, p.sy - p.tw * 0.82, `+${ev.amount}`, "#6ee7b7", 20, 1.12);
            this.vfx.playHealSpiral(p.sx, p.sy, z * 0.85);
            break;
          }
          case "shield": {
            const p = this.projectRef(engine, ev.at);
            this.pushFloat(p.sx, p.sy - p.tw * 0.78, `+${ev.amount} ESC`, "#7dd3fc", 16, 1);
            this.vfx.playBastion(p.sx, p.sy, z * 0.82);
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
              this.pushFloat(p.sx, p.sy - p.tw * 1.18, `LEVEL UP! Nvl ${ev.newLevel}`, "#fef08a", 18, 1.65, "+1 Ponto de Skill");
              this.vfx.playLevelUp(p.sx, p.sy, z);
            }
            break;
          }
          case "push": {
            const u = engine.state.units.find((x) => x.id === ev.unitId);
            if (!u) break;
            this.ensureVisual(engine, u);
            this.animator.queuePush(u.id, ev.to, ev.kind);
            const p = this.projectRef(engine, ev.to);
            this.pushFloat(p.sx, p.sy - p.tw * 0.92, ev.kind === "drop" ? "QUEDA!" : "EMPURRADO!", "#fdba74", 14, 0.9);
            this.spawnSparks(p.sx, p.sy - 8, "#fde68a", 9, 95);
            break;
          }
          case "collision": {
            const p = this.projectRef(engine, ev.at);
            this.vfx.playCollisionImpact(p.sx, p.sy - p.tw * 0.25, z);
            this.shake(9, 0.24);
            this.triggerCameraPulse(p.sx, p.sy, 0.024);
            break;
          }
          case "barrel-explode": {
            const p = this.projectRef(engine, ev.at);
            this.vfx.playBarrelExplosion(p.sx, p.sy - 6, z);
            this.pushFloat(p.sx, p.sy - p.tw * 0.82, "BOOM!", "#fde047", 26, 1.1, "EXPLOS\xC3O");
            this.shake(15, 0.45);
            this.hitstopT = Math.max(this.hitstopT, 0.072);
            this.triggerCameraPulse(p.sx, p.sy, 0.05);
            break;
          }
          case "prop-destroy": {
            if (ev.prop !== "barrel-explosive") {
              const p = this.projectRef(engine, ev.at);
              this.vfx.playCrateBreak(p.sx, p.sy - 10, z);
            }
            break;
          }
          case "death": {
            if (!ev.ringout) {
              const u = engine.state.units.find((x) => x.id === ev.unitId);
              const p = this.projectRef(engine, ev.at);
              this.animator.triggerDeath(ev.unitId);
              if (u?.flying) this.spawnFeathers(p.sx, p.sy - p.tw * 0.4, "#f8e9cb", 18);
              this.spawnSparks(p.sx, p.sy - p.tw * 0.35, "#fef08a", 14, 120);
            }
            break;
          }
          case "ringout": {
            const u = engine.state.units.find((x) => x.id === ev.unitId);
            const p = this.projectRef(engine, ev.at, 0);
            if (u) {
              const v = this.ensureVisual(engine, u);
              v.fallT = 1e-3;
              v.pathQueue = [];
              const caster = this.lastCasterId ? engine.state.units.find((c) => c.id === this.lastCasterId) : null;
              const cp = caster ? this.projectRef(engine, { x: caster.x, y: caster.y, layerId: caster.layerId }) : { sx: p.sx - 1, sy: p.sy };
              const d = Math.hypot(p.sx - cp.sx, p.sy - cp.sy) || 1;
              this.animator.triggerRingOut(u.id, (p.sx - cp.sx) / d, (p.sy - cp.sy) / d);
            }
            this.pushFloat(p.sx, p.sy - 48, "QUEDA NO ABISMO!", "#fb923c", 23, 1.55, "RING-OUT!");
            this.vfx.playRingOutBurst(p.sx, p.sy - 16, z);
            this.shake(14, 0.5);
            this.hitstopT = Math.max(this.hitstopT, 0.075);
            this.triggerCameraPulse(p.sx, p.sy, 0.055);
            window.setTimeout(() => onFallDone(ev.unitId), 920);
            break;
          }
          case "end": {
            if (ev.winner === "hero") {
              const heroIds = engine.state.units.filter((u) => u.team === "hero" && u.alive).map((u) => u.id);
              this.animator.setVictory(heroIds);
              this.vfx.triggerFlash("#fef3c7", 0.34, 0.55);
            }
            break;
          }
          case "transform": {
            const p = this.projectRef(engine, ev.at);
            const col = ev.form === "wolf" ? "#34d399" : ev.form === "bear" ? "#f59e0b" : "#a7f3d0";
            const lbl = ev.form === "wolf" ? "FORMA DE LOBO!" : ev.form === "bear" ? "FORMA DE URSO!" : "FORMA HUMANA";
            this.animator.triggerCast(ev.unitId, col);
            this.vfx.playWindVortex(p.sx, p.sy, z * 1.25, 1.3);
            this.vfx.addGroundRune(p.sx, p.sy, p.tw * 1.05, col, 1.15);
            this.vfx.triggerFlash(col, 0.22, 0.28);
            this.triggerCameraPulse(p.sx, p.sy, 0.04);
            this.shake(6, 0.22);
            this.pushFloat(p.sx, p.sy - p.tw * 1.08, lbl, col, 18, 1.4, "Metamorfose");
            break;
          }
          case "passive-trigger": {
            const p = this.projectRef(engine, ev.at);
            this.pushFloat(p.sx, p.sy - p.tw * 1.14, `\u2726 ${ev.label}`, "#fef3c7", 12, 1.05, ev.name);
            break;
          }
          case "combo": {
            const p = this.projectRef(engine, ev.at);
            this.pushFloat(p.sx, p.sy - p.tw * 1.28, ev.label, ev.color, 25, 1.75, ev.sub);
            this.triggerCameraPulse(p.sx, p.sy, 0.058);
            this.shake(12, 0.38);
            this.hitstopT = Math.max(this.hitstopT, 0.11);
            this.vfx.triggerFlash(ev.color, 0.2, 0.26);
            break;
          }
        }
      }
    }
    spawnSparks(x, y, color, count, speed) {
      if (count <= 6 && color === "#f6e7be") {
        this.vfx.playCrateBreak(x, y, 0.38);
        return;
      }
      this.vfx.playSlash(x, y, color, Math.max(0.55, speed / 150), false);
    }
    spawnFeathers(x, y, _color, count) {
      if (count >= 12) this.vfx.playRingOutBurst(x, y, 0.72);
      else this.vfx.playWindVortex(x, y, 0.52, 0.65);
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
        this.atmosphere.drawWaterShimmer(ctx, sx, sy, tw, th, time, x, y);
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
        const h = tw * 1.24;
        const w = h;
        const pulse = 0.5 + Math.sin(time * 3.1 + x) * 0.5;
        const sg = ctx.createRadialGradient(sx, sy - tw * 0.42, 4, sx, sy - tw * 0.42, tw * 0.72);
        sg.addColorStop(0, `rgba(140, 232, 255, ${0.3 + pulse * 0.18})`);
        sg.addColorStop(0.55, `rgba(250, 224, 130, ${0.14 + pulse * 0.1})`);
        sg.addColorStop(1, "rgba(140, 232, 255, 0)");
        ctx.fillStyle = sg;
        ctx.beginPath();
        ctx.arc(sx, sy - tw * 0.42, tw * 0.72, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = `rgba(125, 224, 248, ${0.34 + pulse * 0.28})`;
        ctx.lineWidth = 2 * this.cam.zoom;
        ctx.beginPath();
        ctx.ellipse(sx, sy, tw * (0.5 + pulse * 0.05), th * (0.46 + pulse * 0.04), 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.drawImage(img, sx - w / 2, sy - h * 0.9 + th * 0.18 + Math.sin(time * 2.4 + x) * 1.8 * this.cam.zoom, w, h);
      } else if (prop === "barrel-explosive") {
        const pulse = 0.5 + Math.sin(time * 4.5 + x) * 0.5;
        const glow = ctx.createRadialGradient(sx, sy - tw * 0.28, 3, sx, sy - tw * 0.28, tw * 0.58);
        glow.addColorStop(0, `rgba(255, 148, 48, ${0.3 + pulse * 0.2})`);
        glow.addColorStop(1, "rgba(255, 100, 30, 0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(sx, sy - tw * 0.28, tw * 0.58, 0, Math.PI * 2);
        ctx.fill();
        const s = tw * 0.82;
        ctx.drawImage(img, sx - s / 2, sy - s * 0.88 + th * 0.18, s, s);
      } else if (prop === "barrel" || prop === "crate") {
        const s = tw * 0.76;
        ctx.drawImage(img, sx - s / 2, sy - s * 0.9 + th * 0.16, s, s);
      } else if (prop === "boulder") {
        const w = tw * 0.94;
        const h = w * 0.92;
        ctx.drawImage(img, sx - w / 2, sy - h * 0.84 + th * 0.2, w, h);
      }
      ctx.restore();
    }
    drawUnit(engine, u, time, dt, showOverlays = true) {
      const ctx = this.ctx;
      const v = this.ensureVisual(engine, u);
      const unitTile = getUnitTile(engine.state, u);
      const tz = Math.max(0, unitTile?.elev ?? engine.getElev(u.x, u.y));
      const tOffZ = unitTile?.offsetZ ?? 0;
      const wantRight = facingIsScreenRight(u.facing, this.cam.rotation);
      const baseFacesRight = u.team === "hero";
      const flipX = wantRight !== baseFacesRight;
      const res = this.animator.step(
        u.id,
        u.x,
        u.y,
        tz,
        tOffZ,
        dt,
        time,
        u.flying,
        (mx, my, mz, moff, isLeaping, isPushed) => {
          if ((isLeaping || isPushed) && Math.random() < dt * 24) {
            const mp = this.project(engine, mx, my, mz, engine.state.stage.paintedBackdrop ? moff : void 0);
            const mSize = mp.tw * (u.isBoss ? 1.24 : u.flying ? 1.12 : 1.02);
            this.animator.pushAfterimage(
              u.id,
              mp.sx,
              mp.sy - mSize * 0.38,
              mSize,
              flipX,
              isPushed ? "#fb923c" : "#fde68a"
            );
          }
        }
      );
      v.x = res.x;
      v.y = res.y;
      v.z = res.z;
      v.offZ = res.offZ;
      const p = this.project(
        engine,
        res.x,
        res.y,
        res.z,
        engine.state.stage.paintedBackdrop ? res.offZ : void 0
      );
      if (res.landingImpact) {
        this.spawnSparks(p.sx, p.sy, "#f6e7be", 5, 42);
      }
      const bobSpeed = u.flying ? 5.4 : 3;
      const bobAmp = u.flying ? 5.6 : 1.5;
      const bob = Math.sin(time * bobSpeed + v.bobSeed) * bobAmp * this.cam.zoom;
      const hoverLift = u.flying ? 12 * this.cam.zoom : 0;
      const size = p.tw * (u.isBoss ? 1.28 : u.flying ? 1.14 : 1.06);
      const spr = this.bank.sprites[u.sprite];
      if (!spr || !spr.complete || spr.naturalWidth === 0) return;
      const flCanvas = this.bank.spriteFlashes[u.sprite];
      this.animator.drawAfterimages(ctx, u.id, spr, flCanvas, dt);
      if (res.alpha <= 0.01) return;
      const animState = this.animator.get(u.id);
      const isFallingOut = u.falling || Boolean(animState && animState.fallT > 0);
      const sx = p.sx + res.offsetX * this.cam.zoom;
      const sy = p.sy + res.offsetY * this.cam.zoom;
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, res.alpha));
      if (!isFallingOut) {
        const shScale = u.flying ? 0.24 : 0.32;
        const shShrink = Math.max(0.45, 1 - res.hopArc / 90);
        ctx.fillStyle = u.flying ? "rgba(22, 26, 40, 0.24)" : "rgba(22, 26, 40, 0.40)";
        ctx.beginPath();
        ctx.ellipse(p.sx + 4 * this.cam.zoom, p.sy + 3 * this.cam.zoom, p.tw * shScale * shShrink, p.th * 0.27 * shShrink, 0.16, 0, Math.PI * 2);
        ctx.fill();
      }
      const act = engine.getActive();
      const isActiveUnit = Boolean(showOverlays && act && act.id === u.id && u.alive && !u.falling);
      if (isActiveUnit && !isFallingOut) {
        const rp = 0.5 + Math.sin(time * 4.8) * 0.5;
        const isHeroAct = u.team === "hero";
        const glowRgb = isHeroAct ? "254, 224, 102" : "251, 130, 102";
        const spot = ctx.createRadialGradient(p.sx, p.sy, 2, p.sx, p.sy, p.tw * 0.62);
        spot.addColorStop(0, `rgba(${glowRgb}, ${0.4 + rp * 0.16})`);
        spot.addColorStop(1, `rgba(${glowRgb}, 0)`);
        ctx.fillStyle = spot;
        ctx.beginPath();
        ctx.ellipse(p.sx, p.sy + 1, p.tw * 0.58, p.th * 0.52, 0, 0, Math.PI * 2);
        ctx.fill();
        const beam = ctx.createLinearGradient(p.sx, p.sy - size * 1.18, p.sx, p.sy + 6);
        beam.addColorStop(0, `rgba(${glowRgb}, 0)`);
        beam.addColorStop(0.65, `rgba(${glowRgb}, ${0.15 + rp * 0.08})`);
        beam.addColorStop(1, `rgba(${glowRgb}, 0.26)`);
        ctx.fillStyle = beam;
        ctx.fillRect(p.sx - p.tw * 0.3, p.sy - size * 1.18, p.tw * 0.6, size * 1.18 + 6);
        ctx.strokeStyle = `rgba(${glowRgb}, ${0.42 + rp * 0.3})`;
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
      if (!isFallingOut && showOverlays) {
        const fOff = facingToScreenOffset(u.facing, this.cam.rotation);
        ctx.fillStyle = u.team === "hero" ? "rgba(254, 240, 138, 0.92)" : "rgba(251, 146, 146, 0.85)";
        ctx.beginPath();
        ctx.arc(p.sx + fOff.dx * p.tw * 0.42, p.sy + fOff.dy * p.tw * 0.42, 2.8 * this.cam.zoom, 0, Math.PI * 2);
        ctx.fill();
      }
      if (!isFallingOut) {
        this.animator.drawStatusAuras(ctx, u, sx, sy, p.tw, p.th, size, time, this.cam.zoom);
      }
      const drawY = sy - size * 0.88 + bob - res.hopArc * this.cam.zoom - hoverLift + p.th * 0.14;
      const pivotY = drawY + size * 0.88;
      const wingTilt = u.flying && !isFallingOut ? Math.sin(time * 5.4 + v.bobSeed) * 0.045 : 0;
      ctx.save();
      ctx.translate(sx, pivotY);
      ctx.rotate(res.tilt + wingTilt);
      ctx.scale((flipX ? -1 : 1) * res.scaleX, res.scaleY);
      ctx.drawImage(spr, -size / 2, -size * 0.88, size, size);
      if (res.flash > 0 && flCanvas) {
        ctx.globalAlpha = Math.min(0.92, res.flash * 4.2) * res.alpha;
        ctx.drawImage(flCanvas, -size / 2, -size * 0.88, size, size);
      }
      ctx.restore();
      if (isFallingOut || !u.alive || !showOverlays) {
        ctx.restore();
        return;
      }
      const bw = p.tw * (u.isBoss ? 0.8 : 0.66);
      const bh = 4.8 * this.cam.zoom;
      const bx = sx - bw / 2;
      const by = drawY - 4 * this.cam.zoom;
      ctx.fillStyle = "rgba(16, 22, 36, 0.92)";
      ctx.fillRect(bx - 1.1, by - 1.1, bw + 2.2, bh + 2.2);
      ctx.strokeStyle = "rgba(224, 198, 130, 0.60)";
      ctx.lineWidth = 0.8;
      ctx.strokeRect(bx - 1.1, by - 1.1, bw + 2.2, bh + 2.2);
      const hpPct = Math.max(0, u.hp / u.maxHp);
      ctx.fillStyle = u.team === "hero" ? "#63c5ea" : u.isBoss ? "#d94848" : "#e0635a";
      ctx.fillRect(bx, by, bw * hpPct, bh);
      if (u.statuses.shield > 0) {
        ctx.fillStyle = "rgba(224, 248, 255, 0.94)";
        ctx.fillRect(bx, by, bw * Math.min(1, u.statuses.shield / u.maxHp), bh * 0.48);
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
        const isHeal = sk.kind === "heal" || sk.kind === "buff" || sk.kind === "transform";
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
      if (pv.chainBlastTiles && pv.chainBlastTiles.length > 0) {
        const affectedKeys = new Set(pv.affectedTiles.map((t) => tileKey(t.x, t.y, t.layerId)));
        const barrelKeys = new Set((pv.chainBarrelTiles ?? []).map((t) => tileKey(t.x, t.y, t.layerId)));
        for (const ct of pv.chainBlastTiles) {
          const ck = tileKey(ct.x, ct.y, ct.layerId);
          if (affectedKeys.has(ck) && !barrelKeys.has(ck)) continue;
          const tile = getTileAt(engine.state, ct.x, ct.y, ct.layerId);
          if (!tile) continue;
          const offZ = engine.state.stage.paintedBackdrop ? tile.offsetZ : void 0;
          const cp = this.project(engine, ct.x, ct.y, tile.elev, offZ);
          if (engine.state.stage.paintedBackdrop) {
            this.drawPaintedTileQuad(
              engine,
              ct.x,
              ct.y,
              tile.elev,
              "rgba(251, 146, 60, 0.24)",
              "rgba(254, 240, 138, 0.92)",
              1.8 * this.cam.zoom,
              0.84 + Math.sin(time * 10) * 0.04,
              false,
              offZ
            );
          } else {
            this.drawTileHighlight(
              cp.sx,
              cp.sy,
              cp.tw,
              cp.th,
              "rgba(251, 146, 60, 0.24)",
              "rgba(254, 240, 138, 0.92)",
              Math.sin(time * 10)
            );
          }
          if (barrelKeys.has(ck) && !affectedKeys.has(ck)) {
            ctx.save();
            ctx.font = `800 ${Math.round(10 * this.cam.zoom)}px sans-serif`;
            ctx.textAlign = "center";
            ctx.strokeStyle = "#1c120d";
            ctx.lineWidth = 3;
            ctx.strokeText("CADEIA!", cp.sx, cp.sy - 26 * this.cam.zoom);
            ctx.fillStyle = "#fb923c";
            ctx.fillText("CADEIA!", cp.sx, cp.sy - 26 * this.cam.zoom);
            ctx.restore();
          }
        }
        if (pv.chainHitTargets && pv.chainHitTargets.length > 0) {
          for (const ht of pv.chainHitTargets) {
            const hp = this.projectRef(engine, ht.at);
            ctx.save();
            ctx.font = `800 ${Math.round(11 * this.cam.zoom)}px Inter, sans-serif`;
            ctx.textAlign = "center";
            const lbl = `\u{1F525} ~${ht.dmg}`;
            const tw = ctx.measureText(lbl).width + 10;
            ctx.fillStyle = "rgba(28, 14, 10, 0.88)";
            ctx.strokeStyle = "rgba(251, 146, 60, 0.92)";
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.roundRect(hp.sx - tw / 2, hp.sy - hp.tw * 1.44, tw, 16, 5);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = "#fed7aa";
            ctx.fillText(lbl, hp.sx, hp.sy - hp.tw * 1.44 + 11.5);
            ctx.restore();
          }
        }
      }
      for (const kb of pv.knockbacks) {
        const fromTile = getTileAt(engine.state, kb.from.x, kb.from.y, kb.from.layerId);
        const e1 = Math.max(0, fromTile?.elev ?? engine.getElev(kb.from.x, kb.from.y));
        const p1 = this.project(engine, kb.from.x, kb.from.y, e1, engine.state.stage.paintedBackdrop ? fromTile?.offsetZ ?? 0 : void 0);
        const p2 = kb.destElev < 0 ? this.project(engine, kb.to.x, kb.to.y, Math.max(0, e1 - 1), engine.state.stage.paintedBackdrop ? 0 : void 0) : this.projectRef(engine, kb.to, kb.destElev);
        const label = kb.outcome === "ringout" ? "QUEDA!" : kb.outcome === "barrel-boom" ? "BOOM!" : kb.outcome === "collision-unit" || kb.outcome === "collision-prop" ? `-${kb.collisionDmg}` : kb.outcome === "fall-drop" ? `\u2193 -${kb.fallDmg}` : null;
        drawMarchingKnockback(
          ctx,
          { sx: p1.sx, sy: p1.sy - 10 * this.cam.zoom },
          { sx: p2.sx, sy: p2.sy - 10 * this.cam.zoom },
          kb.outcome,
          label,
          time,
          this.cam.zoom
        );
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
    render(engine, input, rawDt, time) {
      const dtScaled = rawDt * this.speedScale;
      let dt = dtScaled;
      if (this.hitstopT > 0) {
        this.hitstopT -= dtScaled;
        dt = dtScaled * 0.14;
      }
      const theme = engine.state.stage.theme;
      const ctx = this.ctx;
      const pal = THEME_PALETTES[theme] ?? THEME_PALETTES.morning;
      const paintedCfg = engine.state.stage.paintedBackdrop;
      ctx.clearRect(0, 0, this.width, this.height);
      this.atmosphere.update(dtScaled, time, theme);
      this.vfx.update(dt);
      this.camFxZoom *= Math.pow(0.03, dtScaled);
      this.camFxX *= Math.pow(0.04, dtScaled);
      this.camFxY *= Math.pow(0.04, dtScaled);
      if (this.camFxZoom < 5e-4) this.camFxZoom = 0;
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
      this.atmosphere.drawBehindBoard(
        ctx,
        this.width,
        this.height,
        time,
        theme,
        this.cam.panX,
        this.cam.panY,
        Boolean(paintedCfg)
      );
      ctx.save();
      if (this.camFxZoom > 5e-4) {
        ctx.translate(this.width / 2 + this.camFxX, this.height / 2 + this.camFxY);
        ctx.scale(1 + this.camFxZoom, 1 + this.camFxZoom);
        ctx.translate(-this.width / 2, -this.height / 2);
      }
      if (this.shakeT > 0) {
        this.shakeT -= dtScaled;
        ctx.translate(
          (Math.random() - 0.5) * this.shakeMag * 2,
          (Math.random() - 0.5) * this.shakeMag * 2
        );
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
          this.atmosphere.drawPaintedWaterfallFX(ctx, wx, wy, ww, time);
        }
      }
      this.ambientSparkAcc += dtScaled;
      if (this.ambientSparkAcc >= 0.22) {
        this.ambientSparkAcc = 0;
        const allT = getAllStageTiles(engine.state.stage, engine.state.elevMap);
        for (const tile of allT) {
          const prop = getProp(engine.state, tile.x, tile.y, tile.layerId || void 0);
          if (prop === "barrel-explosive" && Math.random() < 0.45) {
            const pp = this.project(engine, tile.x, tile.y, tile.elev, paintedCfg ? tile.offsetZ : void 0);
            this.vfx.playAmbientBarrelSpark(pp.sx + pp.tw * 0.14, pp.sy - pp.tw * 0.56, this.cam.zoom);
          } else if (prop === "shrine" && Math.random() < 0.55) {
            const pp = this.project(engine, tile.x, tile.y, tile.elev, paintedCfg ? tile.offsetZ : void 0);
            this.vfx.playShrineSpark(pp.sx, pp.sy - pp.tw * 0.52, this.cam.zoom);
          }
        }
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
        this.vfx.drawDecals(ctx);
        this.vfx.drawBack(ctx);
      }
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
                const isHeal = activeSkill.kind === "heal" || activeSkill.kind === "buff" || activeSkill.kind === "transform";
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
                if (act && (activeSkill.kind === "damage" || activeSkill.kind === "dash")) {
                  const foe = getUnitAt(engine.state, wx, wy, lid);
                  if (foe && foe.team !== act.team) {
                    const fac = getFacingTag({ x: act.x, y: act.y }, { x: foe.x, y: foe.y }, foe.facing);
                    const high = getUnitElev(engine.state, act) > getUnitElev(engine.state, foe);
                    if (fac.tag === "backstab" || high) {
                      const bp = this.project(engine, wx, wy, elev, offsetZ);
                      const badge = fac.tag === "backstab" ? "\u2605 COSTAS" : "\u2191 ALT+";
                      ctx.save();
                      ctx.font = `800 ${Math.round(9.5 * this.cam.zoom)}px Inter, sans-serif`;
                      ctx.textAlign = "center";
                      ctx.strokeStyle = "rgba(16, 20, 32, 0.92)";
                      ctx.lineWidth = 3;
                      ctx.strokeText(badge, bp.sx, bp.sy + bp.th * 0.34);
                      ctx.fillStyle = fac.tag === "backstab" ? "#fde047" : "#86efac";
                      ctx.fillText(badge, bp.sx, bp.sy + bp.th * 0.34);
                      ctx.restore();
                    }
                  }
                }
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
            this.drawUnit(engine, entry.u, time, dt, input.started);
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
          }
        }
        this.vfx.drawDecals(ctx);
        this.vfx.drawBack(ctx);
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
            const prop = getProp(engine.state, wx, wy);
            if (prop) this.drawProp(engine, wx, wy, elev, prop, time);
          }
          for (const u of engine.state.units) {
            if (!u.alive && !u.falling) continue;
            const v = this.ensureVisual(engine, u);
            if (v.fallT > 0) {
              if (sum === (size - 1) * 2) this.drawUnit(engine, u, time, dt, input.started);
              continue;
            }
            const r = rotateGrid(Math.round(v.x), Math.round(v.y), size, this.cam.rotation);
            if (r.x + r.y === sum) this.drawUnit(engine, u, time, dt, input.started);
          }
        }
      }
      if (input.started && !engine.state.ended && act && act.team === "hero" && !input.busy && !input.autoMode && input.mode === "move" && input.hoverTile) {
        const node = engine.getReachableForActive().find(
          (n) => n.x === input.hoverTile.x && n.y === input.hoverTile.y && (!input.hoverTile.layerId || n.layerId === input.hoverTile.layerId)
        );
        if (node && node.path.length > 1) {
          const pts = node.path.map((step) => {
            const sp = this.projectRef(engine, step);
            return { sx: sp.sx, sy: sp.sy };
          });
          drawMoveBreadcrumbs(ctx, pts, time, this.cam.zoom);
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
      this.vfx.drawFront(ctx);
      ctx.restore();
      this.atmosphere.drawInFrontOfBoard(ctx, this.width, this.height, time, theme);
      this.vfx.drawScreenOverlay(ctx, this.width, this.height);
    }
  };

  // src/ui/hud.ts
  var AI_ROLE_META = [
    { id: "aggressive", icon: "\u2694", label: "Agressivo \u2014 foco total em dano e finaliza\xE7\xF5es" },
    { id: "tactical", icon: "\u{1F3AF}", label: "T\xE1tico \u2014 busca altitude, flanqueamento e abismo" },
    { id: "guardian", icon: "\u{1F6E1}", label: "Guardi\xE3o \u2014 protege aliados e usa escudos" },
    { id: "support", icon: "\u271A", label: "Suporte \u2014 prioriza cura, buffs e dist\xE2ncia segura" }
  ];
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
      __publicField(this, "lastCardUnitId", null);
      __publicField(this, "lastCardHp", -1);
      __publicField(this, "lastTargetUnitId", null);
      __publicField(this, "lastTargetHp", -1);
      __publicField(this, "cb");
      this.cb = callbacks;
      el("openTreeEndBtn").onclick = () => this.cb.onOpenSkillTree();
      el("openMapEndBtn").onclick = () => this.cb.onOpenWorldMap();
      el("closeTreeBtn").onclick = () => this.cb.onCloseSkillTree();
      el("resetSaveBtn").onclick = () => {
        if (!this.resetArmed) {
          this.resetArmed = true;
          el("resetSaveBtn").textContent = "Confirmar Reset?";
          window.setTimeout(() => {
            this.resetArmed = false;
            el("resetSaveBtn").textContent = "Resetar Save";
          }, 6500);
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
      el("musicBtn").onclick = () => this.cb.onToggleMusic();
      el("speedBtn").onclick = () => this.cb.onToggleSpeed();
      el("helpBtn").onclick = () => this.cb.onToggleHelp();
      el("rotLeftBtn").onclick = () => this.cb.onRotate(-1);
      el("rotRightBtn").onclick = () => this.cb.onRotate(1);
      el("actionBtn").onclick = () => this.cb.onToggleSkills();
      el("ultBtn").onclick = () => this.cb.onTriggerUltimate();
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
    renderStageChips(_names, _completedIds, _stageIds, _activeIdx, _customFlags) {
    }
    updateTitlePointsBadge(engine) {
      const totalPts = Object.values(engine.save.heroes).reduce((acc, h) => acc + h.skillPoints, 0);
      const endBadge = el("endPtsBadge");
      if (totalPts > 0) {
        endBadge.textContent = `${totalPts} pts`;
        endBadge.classList.remove("hidden");
      } else {
        endBadge.classList.add("hidden");
      }
    }
    setDialogueHidden(hidden) {
      document.body.classList.toggle("dialogue-active", hidden);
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
        const cls = engine.getHeroClass(hid);
        const curRole = engine.save.heroes[hid]?.aiRole ?? DEFAULT_HERO_AI_ROLES[hid] ?? "tactical";
        const row = document.createElement("div");
        row.className = "ar-row";
        row.innerHTML = `
        <div class="ar-hero">
          <img src="${PORTRAIT_URLS[cls.portrait]}" alt="${cls.name}" />
          <span>${cls.shortName}</span>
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
      const rankRes = computeBattleRank(engine.state);
      const rankWrap = el("endRankWrap");
      if (win) {
        rankWrap.classList.remove("hidden");
        const medal = el("endRankMedal");
        medal.textContent = rankRes.rank;
        medal.className = `rank-medal ${rankRes.rank}`;
        el("endRankLabel").textContent = rankRes.label;
        const bBox = el("endRankBadges");
        bBox.innerHTML = "";
        for (const h of rankRes.highlights) {
          const sp = document.createElement("span");
          sp.className = "rank-badge";
          sp.textContent = h;
          bBox.appendChild(sp);
        }
      } else {
        rankWrap.classList.add("hidden");
      }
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
        const cls2 = engine.getHeroClass(hid2);
        const prog2 = engine.save.heroes[hid2];
        const canEv = engine.canEvolve(hid2);
        const tab = document.createElement("button");
        tab.className = `tree-tab ${ui.selectedTreeHero === hid2 ? "active" : ""}`;
        tab.innerHTML = `
        <img src="${PORTRAIT_URLS[cls2.portrait]}" alt="${cls2.name}" />
        <div class="tree-tab-info">
          <span class="tree-tab-name">${cls2.name}${canEv ? ' <b style="color:#34d399">\u2605</b>' : ""}</span>
          <span class="tree-tab-sub">Nvl ${prog2.level}${prog2.skillPoints > 0 ? ` \u2022 <b>${prog2.skillPoints} pt</b>` : ""}</span>
        </div>
      `;
        tab.onclick = () => this.cb.onSelectTreeHero(hid2);
        tabs.appendChild(tab);
      }
      const hid = ui.selectedTreeHero;
      const cls = engine.getHeroClass(hid);
      const prog = engine.save.heroes[hid];
      const needXp = xpForNextLevel(prog.level);
      el("treeHeroPortrait").src = PORTRAIT_URLS[cls.portrait];
      el("treeHeroName").textContent = `${cls.emblem} ${cls.name}`;
      el("treeHeroRole").textContent = `${cls.role} \u2022 Tier ${cls.tier} \u2022 N\xEDvel ${prog.level}`;
      el("treeHeroXpText").textContent = `${prog.xp}/${needXp} XP`;
      el("treeHeroXpBar").style.width = `${Math.min(100, prog.xp / needXp * 100)}%`;
      el("treePointsCount").textContent = String(prog.skillPoints);
      const evoBox = el("treeEvoPanel");
      const choices = getClassChoicesForHero(hid);
      const unlockedLvl = prog.level >= DEMO_EVOLUTION_LEVEL;
      evoBox.innerHTML = `
      <div class="evo-head">
        <span>\u26A1 Evolu\xE7\xE3o de Classe ${cls.tier === 1 ? "(Escolha um Ramo)" : "(Ramo Ativo \u2022 Pode alternar)"}</span>
        <span class="evo-hint">Demo: Nvl ${DEMO_EVOLUTION_LEVEL} \u2022 Recomendado campanha: Nvl ${RECOMMENDED_EVOLUTION_LEVEL}</span>
      </div>
      <div class="evo-cards">
        ${choices.map((ch) => {
        const isCurrent = cls.id === ch.id;
        const bonusParts = [];
        if (ch.bonusHp) bonusParts.push(`+${ch.bonusHp} HP`);
        if (ch.bonusPm) bonusParts.push(`+${ch.bonusPm} PM`);
        if (ch.bonusSpd) bonusParts.push(`+${ch.bonusSpd} Vel`);
        if (ch.bonusJump) bonusParts.push(`+${ch.bonusJump} Salto`);
        const formBadge = ch.id === "druid" ? '<span class="evo-special">\u{1F43A} Lobo / \u{1F43B} Urso</span>' : "";
        return `
              <div class="evo-card ${isCurrent ? "current" : ""} ${unlockedLvl && !isCurrent ? "ready" : ""}" style="--cls-accent:${ch.accent}">
                <img src="${PORTRAIT_URLS[ch.portrait]}" alt="${ch.name}" />
                <div class="evo-card-body">
                  <div class="evo-card-name">${ch.emblem} ${ch.name} ${formBadge}</div>
                  <div class="evo-card-role">${ch.role}</div>
                  <div class="evo-card-tag">${ch.tagline}</div>
                  <div class="evo-card-bonus">${bonusParts.join(" \u2022 ")}</div>
                </div>
                <button type="button" class="evo-btn" data-evo-id="${ch.id}" ${!unlockedLvl || isCurrent ? "disabled" : ""}>
                  ${isCurrent ? "ATIVA" : unlockedLvl ? cls.tier === 1 ? "EVOLUIR!" : "TROCAR" : `Nvl ${DEMO_EVOLUTION_LEVEL}`}
                </button>
              </div>
            `;
      }).join("")}
      </div>
    `;
      evoBox.querySelectorAll(".evo-btn").forEach((btn) => {
        const targetId = btn.dataset.evoId;
        btn.onclick = () => {
          if (targetId) this.cb.onEvolveClass(hid, targetId);
        };
      });
      const grid = el("treeSkillsGrid");
      grid.innerHTML = "";
      const skillIds = [...cls.skills, cls.passiveId];
      for (const sid of skillIds) {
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
      el("musicBtn").textContent = ui.musicMuted ? "\u{1F507}" : "\u266B";
      el("musicBtn").style.opacity = ui.musicMuted ? "0.52" : "1";
      el("speedBtn").textContent = ui.fastMode ? "2\xD7" : "1\xD7";
      el("speedBtn").classList.toggle("speed-on", ui.fastMode);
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
      const formTag = act.classId === "druid" ? act.druidForm === "wolf" ? " \u2022 \u{1F43A} Lobo" : act.druidForm === "bear" ? " \u2022 \u{1F43B} Urso" : " \u2022 \u{1F33F}" : "";
      el("cardName").textContent = `${act.name}${formTag}`;
      el("cardLvl").textContent = `Nvl ${act.lvl}`;
      el("cardHpText").textContent = `${act.hp}/${act.maxHp}`;
      el("cardShieldText").textContent = act.statuses.shield > 0 ? `+${act.statuses.shield}` : "";
      el("cardPmText").textContent = `PM ${act.pm} \u2022 Salto ${act.jump}`;
      const hpPct = Math.max(0, act.hp / act.maxHp * 100);
      el("cardHpBar").style.width = `${hpPct}%`;
      const ghostBar = el("cardHpGhost");
      if (this.lastCardUnitId !== act.id) {
        ghostBar.style.transition = "none";
        ghostBar.style.width = `${hpPct}%`;
        void ghostBar.offsetWidth;
        ghostBar.style.transition = "";
      } else {
        ghostBar.style.width = `${hpPct}%`;
        if (act.hp < this.lastCardHp) {
          const card = document.querySelector(".unit-card");
          if (card) {
            card.classList.remove("hud-shake");
            void card.offsetWidth;
            card.classList.add("hud-shake");
          }
        }
      }
      this.lastCardUnitId = act.id;
      this.lastCardHp = act.hp;
      el("cardShieldBar").style.width = `${Math.min(100, act.statuses.shield / act.maxHp * 100)}%`;
      this.renderStatusRow(el("cardStatusRow"), act);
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
      const fury = Math.max(0, Math.min(100, Math.round(engine.getFury())));
      const ultBtn = el("ultBtn");
      const ultSkill = engine.getActiveUltimate();
      const ultReady = isHero && Boolean(ultSkill) && fury >= 100;
      ultBtn.style.setProperty("--fury", `${fury}%`);
      ultBtn.classList.toggle("ready", ultReady);
      ultBtn.classList.toggle("enemy-wait", !isHero && !ultReady);
      ultBtn.disabled = !ultReady;
      el("ultPct").textContent = ultReady ? "PRONTA!" : `${fury}%`;
      ultBtn.title = ultSkill ? `${ultSkill.name} (${fury}/100% F\xFAria \u2022 U) \u2014 ${ultSkill.summary}` : "Arte Suprema (F\xFAria 100%)";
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
        tileBadge.textContent = "A: Skills \u2022 U: Suprema \u2022 Z: Desfazer \u2022 H: Guia";
      }
    }
    renderStatusRow(box, u) {
      const pills = [];
      if (u.statuses.shield > 0) pills.push(`<span class="st-pill shd">\u{1F6E1} ${u.statuses.shield}</span>`);
      if (u.statuses.burn > 0) pills.push(`<span class="st-pill burn">\u{1F525} Queima ${u.statuses.burn}t</span>`);
      if (u.statuses.vulnerable > 0) pills.push(`<span class="st-pill vuln">\u26A0 Vuln ${u.statuses.vulnerable}t</span>`);
      if (u.flying) pills.push('<span class="st-pill fly">\u2726 Voador</span>');
      box.innerHTML = pills.join("");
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
      const tPct = Math.max(0, target.hp / target.maxHp * 100);
      el("targetHpBar").style.width = `${tPct}%`;
      const tGhost = el("targetHpGhost");
      if (this.lastTargetUnitId !== target.id) {
        tGhost.style.transition = "none";
        tGhost.style.width = `${tPct}%`;
        void tGhost.offsetWidth;
        tGhost.style.transition = "";
      } else {
        tGhost.style.width = `${tPct}%`;
        if (target.hp < this.lastTargetHp) {
          const inner = box.querySelector(".target-inner");
          if (inner) {
            inner.classList.remove("hud-shake");
            void inner.offsetWidth;
            inner.classList.add("hud-shake");
          }
        }
      }
      this.lastTargetUnitId = target.id;
      this.lastTargetHp = target.hp;
      this.renderStatusRow(el("targetStatusRow"), target);
      el("targetType").textContent = `${target.role} \u2022 Salto ${target.jump}`;
      el("targetPortrait").src = PORTRAIT_URLS[target.sprite];
      let prevText = "";
      const act = engine.getActive();
      if (act && act.team === "hero" && ui.mode === "skill" && ui.selectedSkillId && ui.hoverTile) {
        const pv = engine.preview(ui.selectedSkillId, ui.hoverTile);
        if (pv && pv.valid) {
          const ro = pv.knockbacks.find((k) => k.targetId === target.id && k.outcome === "ringout");
          const boom = pv.triggersBarrel;
          const chainCount = pv.chainBarrelTiles?.length ?? 0;
          if (ro) prevText = "\u{1F480} QUEDA NO ABISMO!";
          else if (boom) prevText = chainCount > 1 ? `\u{1F525} CADEIA x${chainCount} + ~${pv.dmg ?? 0}` : `\u{1F525} EXPLOS\xC3O + ~${pv.dmg ?? 0}`;
          else if (pv.dmg) {
            const tags = [];
            if (pv.facingTag === "backstab") tags.push("COSTAS!");
            else if (pv.facingTag === "flank") tags.push("FLANCO");
            if (pv.elevModPct > 0) tags.push(`ALT+${pv.elevModPct}%`);
            if (pv.lightBonus) tags.push("LUZ\u2605");
            prevText = `Prev: -${pv.dmg}${tags.length ? " \u2022 " + tags.join(" ") : ""}`;
          }
        }
      }
      el("targetPreview").textContent = prevText;
      box.classList.remove("hidden");
    }
  };

  // src/ui/worldMap.ts
  var NODE_POS = [
    { x: 20, y: 50, thumb: "./assets/bg/stage1-penhasco-clean.jpg", region: "Borda Sul \u2022 Manh\xE3" },
    { x: 50, y: 31, thumb: "./assets/bg/stage2-ponte-clean.jpg", region: "Desfiladeiro \u2022 Vento" },
    { x: 80, y: 46, thumb: "./assets/bg/stage3-altar-clean.jpg", region: "Cume Solar \u2022 Ocaso" }
  ];
  var WorldMapUI = class {
    constructor(callbacks) {
      __publicField(this, "root");
      __publicField(this, "cb");
      __publicField(this, "selectedIdx", 0);
      this.cb = callbacks;
      this.root = document.getElementById("worldMapLayer");
    }
    render(stages, activeIdx, engine, customFlags) {
      this.selectedIdx = Math.max(0, Math.min(stages.length - 1, activeIdx));
      const save = engine.save;
      const activeStage = stages[this.selectedIdx];
      if (!activeStage) return;
      const totalPts = Object.values(save.heroes).reduce((acc, h) => acc + h.skillPoints, 0);
      const anyEvolve = ["h1", "h2", "h3"].some((hid) => engine.canEvolve(hid));
      const nodes = stages.map((st, idx) => {
        if (idx < NODE_POS.length && !customFlags[idx]) {
          return {
            idx,
            st,
            x: NODE_POS[idx].x,
            y: NODE_POS[idx].y,
            thumb: st.paintedBackdrop?.imageUrl || NODE_POS[idx].thumb,
            region: NODE_POS[idx].region,
            isCustom: false
          };
        }
        const cIdx = Math.max(0, idx - NODE_POS.length);
        return {
          idx,
          st,
          x: Math.min(84, 50 + (cIdx === 0 ? 0 : (cIdx % 2 === 1 ? -1 : 1) * Math.ceil(cIdx / 2) * 16)),
          y: 64,
          thumb: st.paintedBackdrop?.imageUrl || "./assets/bg/sky-breezy-juno.jpg",
          region: "Fase Customizada",
          isCustom: true
        };
      });
      const routePts = nodes.filter((n) => !n.isCustom);
      let pathSvg = "";
      for (let i = 0; i < routePts.length - 1; i++) {
        const a = routePts[i];
        const b = routePts[i + 1];
        const mx = (a.x + b.x) / 2;
        const my = Math.min(a.y, b.y) - 10;
        const done = save.completedStages.includes(a.st.id);
        pathSvg += `
        <path d="M ${a.x} ${a.y} Q ${mx} ${my} ${b.x} ${b.y}"
              class="wm-route-bg" />
        <path d="M ${a.x} ${a.y} Q ${mx} ${my} ${b.x} ${b.y}"
              class="wm-route-dash ${done ? "done" : ""}" />
      `;
      }
      const activeNode = nodes[this.selectedIdx];
      const bossSpawn = activeStage.spawns.find((s) => s.isBoss) ?? activeStage.spawns.find((s) => s.team === "enemy");
      const enemyCount = activeStage.spawns.filter((s) => s.team === "enemy").length;
      const isDone = save.completedStages.includes(activeStage.id);
      const bestRank = save.bestRanks?.[activeStage.id];
      const rosterHtml = ["h1", "h2", "h3"].map((hid) => {
        const cls = engine.getHeroClass(hid);
        const prog = save.heroes[hid];
        const canEv = engine.canEvolve(hid);
        return `
          <div class="wm-hero-chip ${canEv ? "evo-ready" : ""}" title="${cls.name} \u2022 Nvl ${prog?.level ?? 1}">
            <img src="${PORTRAIT_URLS[cls.portrait]}" alt="${cls.name}" />
            <div class="wm-hero-meta">
              <strong style="color:${cls.accent}">${cls.shortName}</strong>
              <span>Nvl ${prog?.level ?? 1}${canEv ? " \u2022 \u2605!" : ""}</span>
            </div>
          </div>
        `;
      }).join("");
      this.root.innerHTML = `
      <div class="wm-backdrop">
        <div class="wm-sky-glow"></div>
        <svg class="wm-routes" viewBox="0 0 100 100" preserveAspectRatio="none">
          ${pathSvg}
        </svg>

        <div class="wm-nodes-layer">
          ${nodes.map((n) => {
        const done = save.completedStages.includes(n.st.id);
        const rank = save.bestRanks?.[n.st.id];
        const isAct = n.idx === this.selectedIdx;
        return `
                <button type="button"
                  class="wm-node ${isAct ? "active" : ""} ${done ? "done" : ""} ${n.isCustom ? "custom" : ""}"
                  style="left:${n.x}%;top:${n.y}%"
                  data-stage-idx="${n.idx}">
                  <div class="wm-island-ring">
                    <img src="${n.thumb}" alt="${n.st.name}" />
                    ${rank ? `<span class="wm-rank-pin ${rank}">${rank}</span>` : ""}
                    ${done && !rank ? `<span class="wm-done-pin">\u2713</span>` : ""}
                  </div>
                  <div class="wm-node-label">
                    <span class="wm-node-num">${n.isCustom ? "\u2605" : `I`.repeat(n.idx + 1)}</span>
                    <span>${n.st.name}</span>
                  </div>
                  ${isAct ? `<div class="wm-squad-marker" title="Esquadr\xE3o selecionado">\u2694</div>` : ""}
                </button>
              `;
      }).join("")}
        </div>
      </div>

      <div class="soc-card wm-drawer">
        <div class="wm-drawer-left">
          <div class="wm-preview-thumb">
            <img src="${activeNode.thumb}" alt="${activeStage.name}" />
            ${bestRank ? `<span class="wm-drawer-rank ${bestRank}">Rank ${bestRank}</span>` : ""}
          </div>
          <div class="wm-drawer-info">
            <div class="wm-drawer-kicker">
              ${activeNode.isCustom ? "Fase Customizada" : `Cap\xEDtulo ${activeStage.number}`} \u2022 ${activeNode.region}
              ${isDone ? ' \u2022 <b style="color:#6ee7b7">Conclu\xEDda \u2713</b>' : ""}
            </div>
            <h2 class="font-title wm-drawer-title">${activeStage.name}</h2>
            <div class="wm-drawer-sub">${activeStage.subtitle} \u2022 ${enemyCount} inimigos \u2022 Limite ${activeStage.turnLimit}t</div>
            ${bossSpawn ? `
              <div class="wm-boss-row">
                <img src="${PORTRAIT_URLS[bossSpawn.sprite]}" alt="${bossSpawn.name}" />
                <span>Alvo Principal: <strong>${bossSpawn.name}</strong> (Nvl ${bossSpawn.lvl})</span>
              </div>
            ` : ""}
          </div>
        </div>

        <div class="wm-drawer-right">
          <div class="wm-roster-row">
            ${rosterHtml}
          </div>
          <div class="wm-actions">
            <button id="wmClassesBtn" type="button" class="btn-secondary wm-cls-btn ${anyEvolve ? "evo-pulse" : ""}">
              <span>\u2726 Classes &amp; Skills</span>
              ${anyEvolve ? `<span class="wm-evo-pill">EVOLUIR!</span>` : totalPts > 0 ? `<span class="pts-badge">${totalPts} pts</span>` : ""}
            </button>
            <button id="wmStartBtn" type="button" class="font-title btn-primary wm-start-btn">INICIAR BATALHA</button>
          </div>
          <div class="wm-evo-note">
            Evolu\xE7\xE3o de classe: <strong>Nvl ${DEMO_EVOLUTION_LEVEL}</strong> nesta demo (recomendado em campanha completa: <strong>Nvl ${RECOMMENDED_EVOLUTION_LEVEL}</strong>)
          </div>
        </div>
      </div>
    `;
      this.root.querySelectorAll(".wm-node").forEach((btn) => {
        btn.onclick = () => {
          const idx = Number(btn.dataset.stageIdx);
          if (Number.isFinite(idx)) {
            this.cb.onSelectStage(idx);
          }
        };
        btn.ondblclick = () => {
          const idx = Number(btn.dataset.stageIdx);
          if (Number.isFinite(idx)) {
            this.cb.onStartStage(idx);
          }
        };
      });
      const clsBtn = this.root.querySelector("#wmClassesBtn");
      if (clsBtn) clsBtn.onclick = () => this.cb.onOpenClasses();
      const startBtn = this.root.querySelector("#wmStartBtn");
      if (startBtn) startBtn.onclick = () => this.cb.onStartStage(this.selectedIdx);
    }
  };

  // src/ui/cutin.ts
  var STYLE_ID = "juno-cinematic-css";
  var TYPE_INTERVAL_MS = 26;
  var CHAPTER_DURATION_MS = 2600;
  var TURN_DURATION_MS = 1e3;
  var CUTIN_DURATION_MS = 1250;
  var BOSS_KILL_DURATION_MS = 1700;
  function portraitUrl(sprite) {
    return `./assets/portraits/${sprite}.png`;
  }
  function sanitizeColor(color, fallback = "#fde047") {
    const trimmed = color.trim();
    if (/^#[0-9a-fA-F]{3,8}$/.test(trimmed)) return trimmed;
    if (/^(rgba?|hsla?)\(\s*[\d.,\s/%+-]+\)$/.test(trimmed)) return trimmed;
    return fallback;
  }
  var CINEMATIC_CSS = `
/* \u2500\u2500 Cr\xF4nicas de Juno: Cinematic Overlays \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.jc-chapter-wrap {
  position: fixed;
  inset: 0;
  z-index: 72;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding-top: min(36vh, 300px);
  pointer-events: auto;
  cursor: pointer;
  animation: jc-chapter-life ${CHAPTER_DURATION_MS}ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

.jc-chapter-band {
  position: relative;
  width: 100%;
  max-width: 100vw;
  padding: 20px 24px 18px;
  text-align: center;
  background: linear-gradient(
    90deg,
    rgba(10, 16, 30, 0) 0%,
    rgba(14, 22, 40, 0.78) 18%,
    rgba(20, 31, 54, 0.94) 50%,
    rgba(14, 22, 40, 0.78) 82%,
    rgba(10, 16, 30, 0) 100%
  );
  overflow: hidden;
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
}

.jc-chapter-band::before,
.jc-chapter-band::after {
  content: '';
  position: absolute;
  left: 10%;
  right: 10%;
  height: 1.5px;
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(223, 195, 125, 0.55) 18%,
    #fae3a2 50%,
    rgba(223, 195, 125, 0.55) 82%,
    transparent 100%
  );
  box-shadow: 0 0 12px rgba(250, 227, 162, 0.48);
  transform-origin: center;
  animation: jc-rail-expand 520ms cubic-bezier(0.16, 1, 0.3, 1) both;
}

.jc-chapter-band::before { top: 0; }
.jc-chapter-band::after { bottom: 0; }

.jc-chapter-sheen {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    112deg,
    transparent 20%,
    rgba(255, 244, 200, 0.08) 44%,
    rgba(255, 244, 200, 0.24) 50%,
    rgba(255, 244, 200, 0.08) 56%,
    transparent 80%
  );
  transform: translateX(-110%);
  animation: jc-sheen-sweep 1150ms 240ms cubic-bezier(0.25, 0.9, 0.35, 1) forwards;
  pointer-events: none;
}

.jc-chapter-eyebrow {
  font-family: "Segoe UI", "Inter", system-ui, sans-serif;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.34em;
  text-transform: uppercase;
  color: #f6dc8d;
  text-shadow: 0 1px 10px rgba(250, 204, 21, 0.45);
  margin-bottom: 5px;
}

.jc-chapter-title {
  font-family: Georgia, "Cinzel", "Times New Roman", serif;
  font-size: clamp(24px, 3.8vw, 40px);
  font-weight: 700;
  letter-spacing: 0.06em;
  color: #fff8e6;
  text-shadow:
    0 2px 14px rgba(0, 0, 0, 0.72),
    0 0 26px rgba(250, 224, 130, 0.32);
  margin: 0;
  line-height: 1.15;
}

.jc-chapter-ornament {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin: 8px auto 7px;
  width: min(320px, 68vw);
}

.jc-chapter-ornament span {
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(223, 195, 125, 0.75));
}

.jc-chapter-ornament span:last-child {
  background: linear-gradient(90deg, rgba(223, 195, 125, 0.75), transparent);
}

.jc-chapter-ornament i {
  width: 7px;
  height: 7px;
  background: #fde68a;
  transform: rotate(45deg);
  box-shadow: 0 0 10px rgba(253, 230, 138, 0.85);
  display: block;
}

.jc-chapter-obj {
  font-size: 12.5px;
  font-weight: 600;
  letter-spacing: 0.04em;
  color: #dce6f5;
  text-shadow: 0 1px 6px rgba(0, 0, 0, 0.65);
}

@keyframes jc-chapter-life {
  0% { opacity: 0; transform: translateY(12px) scaleY(0.92); }
  14% { opacity: 1; transform: translateY(0) scaleY(1); }
  82% { opacity: 1; transform: translateY(0) scaleY(1); }
  100% { opacity: 0; transform: translateY(-6px) scaleY(0.96); }
}

@keyframes jc-rail-expand {
  0% { transform: scaleX(0); opacity: 0; }
  100% { transform: scaleX(1); opacity: 1; }
}

@keyframes jc-sheen-sweep {
  0% { transform: translateX(-110%); }
  100% { transform: translateX(110%); }
}

/* \u2500\u2500 Turn Ribbon \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.jc-turn-wrap {
  position: fixed;
  top: clamp(220px, 42vh, 420px);
  left: 0;
  right: 0;
  z-index: 68;
  display: flex;
  justify-content: center;
  pointer-events: none;
}

.jc-turn-ribbon {
  display: inline-flex;
  align-items: center;
  gap: 14px;
  padding: 7px 34px;
  border-radius: 999px;
  font-family: Georgia, "Cinzel", "Times New Roman", serif;
  font-size: 14.5px;
  font-weight: 700;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: #fff8e6;
  background: linear-gradient(
    90deg,
    rgba(16, 26, 46, 0.1) 0%,
    rgba(24, 40, 72, 0.92) 22%,
    rgba(24, 40, 72, 0.94) 78%,
    rgba(16, 26, 46, 0.1) 100%
  );
  border-top: 1px solid rgba(250, 227, 162, 0.85);
  border-bottom: 1px solid rgba(250, 227, 162, 0.85);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.44), 0 0 18px rgba(250, 204, 21, 0.24);
  text-shadow: 0 1px 8px rgba(0, 0, 0, 0.65);
  animation: jc-turn-glide ${TURN_DURATION_MS}ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

.jc-turn-ribbon.enemy {
  color: #ffe4e6;
  background: linear-gradient(
    90deg,
    rgba(36, 10, 18, 0.1) 0%,
    rgba(74, 18, 28, 0.92) 22%,
    rgba(74, 18, 28, 0.94) 78%,
    rgba(36, 10, 18, 0.1) 100%
  );
  border-top-color: rgba(251, 146, 155, 0.88);
  border-bottom-color: rgba(251, 146, 155, 0.88);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.48), 0 0 18px rgba(239, 68, 68, 0.3);
}

.jc-turn-gem {
  width: 6px;
  height: 6px;
  transform: rotate(45deg);
  background: #fde68a;
  box-shadow: 0 0 8px #fde68a;
  flex-shrink: 0;
}

.jc-turn-ribbon.enemy .jc-turn-gem {
  background: #fda4af;
  box-shadow: 0 0 8px #fb7185;
}

@keyframes jc-turn-glide {
  0% { opacity: 0; transform: translateX(-34px) scale(0.95); }
  20% { opacity: 1; transform: translateX(0) scale(1); }
  74% { opacity: 1; transform: translateX(0) scale(1); }
  100% { opacity: 0; transform: translateX(34px) scale(0.97); }
}

/* \u2500\u2500 Bottom JRPG Dialogue Bar \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.jc-dialogue-scrim {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 80;
  padding: 58px 16px 18px;
  background: linear-gradient(180deg, rgba(8, 12, 22, 0) 0%, rgba(8, 12, 22, 0.56) 100%);
  display: flex;
  justify-content: center;
  align-items: flex-end;
  pointer-events: auto;
}

.jc-dialogue-box {
  position: relative;
  width: min(860px, 100%);
  min-height: 112px;
  display: flex;
  align-items: flex-end;
  gap: 18px;
  padding: 16px 22px 15px;
  border-radius: 14px;
  background: linear-gradient(155deg, rgba(26, 38, 60, 0.96), rgba(13, 19, 34, 0.97));
  border: 1.5px solid rgba(223, 195, 125, 0.82);
  box-shadow:
    0 14px 36px rgba(0, 0, 0, 0.62),
    inset 0 1px 0 rgba(255, 245, 214, 0.24),
    inset 0 0 0 1px rgba(255, 255, 255, 0.04);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  cursor: pointer;
  animation: jc-dialogue-in 260ms cubic-bezier(0.16, 1, 0.3, 1) both;
}

.jc-dialogue-box.side-right {
  flex-direction: row-reverse;
  border-color: rgba(244, 134, 146, 0.82);
  box-shadow:
    0 14px 36px rgba(0, 0, 0, 0.62),
    0 0 28px rgba(190, 40, 62, 0.18),
    inset 0 1px 0 rgba(255, 218, 224, 0.22);
}

@keyframes jc-dialogue-in {
  0% { opacity: 0; transform: translateY(18px); }
  100% { opacity: 1; transform: translateY(0); }
}

.jc-dialogue-portrait {
  position: relative;
  width: 132px;
  height: 132px;
  margin-top: -46px;
  margin-bottom: -2px;
  flex-shrink: 0;
  border-radius: 12px;
  overflow: hidden;
  border: 2px solid #ecd28e;
  background: #141d2e;
  box-shadow:
    0 10px 26px rgba(0, 0, 0, 0.65),
    0 0 20px rgba(250, 214, 118, 0.28),
    inset 0 0 0 1px rgba(255, 255, 255, 0.18);
  animation: jc-portrait-pop-left 280ms cubic-bezier(0.16, 1, 0.3, 1) both;
}

.jc-dialogue-box.side-right .jc-dialogue-portrait {
  border-color: #f4a4b0;
  box-shadow:
    0 10px 26px rgba(0, 0, 0, 0.65),
    0 0 22px rgba(244, 63, 94, 0.34),
    inset 0 0 0 1px rgba(255, 232, 236, 0.18);
  animation-name: jc-portrait-pop-right;
}

.jc-dialogue-portrait img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 20%;
  display: block;
}

.jc-dialogue-portrait::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 10px;
  background: linear-gradient(180deg, rgba(255, 248, 224, 0.14) 0%, transparent 32%, rgba(8, 12, 22, 0.32) 100%);
  pointer-events: none;
}

@keyframes jc-portrait-pop-left {
  0% { opacity: 0; transform: translateX(-16px) scale(0.95); }
  100% { opacity: 1; transform: translateX(0) scale(1); }
}

@keyframes jc-portrait-pop-right {
  0% { opacity: 0; transform: translateX(16px) scale(0.95); }
  100% { opacity: 1; transform: translateX(0) scale(1); }
}

.jc-dialogue-body {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-bottom: 2px;
}

.jc-dialogue-head {
  display: flex;
  align-items: center;
  gap: 9px;
  flex-wrap: wrap;
}

.jc-dialogue-box.side-right .jc-dialogue-head {
  flex-direction: row-reverse;
}

.jc-dialogue-speaker {
  font-family: Georgia, "Cinzel", "Times New Roman", serif;
  font-size: 17px;
  font-weight: 700;
  letter-spacing: 0.03em;
  color: #fae3a2;
  text-shadow: 0 1px 8px rgba(0, 0, 0, 0.6);
}

.jc-dialogue-box.side-right .jc-dialogue-speaker {
  color: #fecdd3;
}

.jc-dialogue-role {
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  padding: 2px 8px;
  border-radius: 999px;
  color: #dce7f7;
  background: rgba(148, 163, 184, 0.16);
  border: 1px solid rgba(223, 195, 125, 0.34);
}

.jc-dialogue-box.side-right .jc-dialogue-role {
  border-color: rgba(244, 134, 146, 0.4);
  color: #ffe4e6;
  background: rgba(159, 18, 57, 0.28);
}

.jc-dialogue-text {
  margin: 0;
  font-size: 15px;
  line-height: 1.5;
  color: #f8f5ec;
  min-height: 45px;
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.55);
}

.jc-dialogue-box.side-right .jc-dialogue-text {
  text-align: right;
}

.jc-dialogue-foot {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  color: rgba(235, 222, 182, 0.8);
}

.jc-dialogue-box.side-right .jc-dialogue-foot {
  justify-content: flex-start;
}

.jc-dialogue-next {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  opacity: 0;
  transition: opacity 0.18s;
}

.jc-dialogue-next.ready {
  opacity: 1;
}

.jc-dialogue-next-gem {
  width: 8px;
  height: 8px;
  background: #fde047;
  transform: rotate(45deg);
  box-shadow: 0 0 10px rgba(253, 224, 71, 0.85);
  animation: jc-gem-pulse 900ms ease-in-out infinite;
}

@keyframes jc-gem-pulse {
  0%, 100% { transform: rotate(45deg) scale(0.86); opacity: 0.72; }
  50% { transform: rotate(45deg) scale(1.18); opacity: 1; }
}

.jc-dialogue-skip {
  position: absolute;
  top: -14px;
  right: 16px;
  height: 26px;
  padding: 0 12px;
  border-radius: 999px;
  border: 1px solid rgba(223, 195, 125, 0.72);
  background: rgba(16, 24, 40, 0.96);
  color: #f6e4ad;
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  cursor: pointer;
  transition: filter 0.12s, border-color 0.12s, transform 0.12s;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.45);
}

.jc-dialogue-box.side-right .jc-dialogue-skip {
  right: auto;
  left: 16px;
}

.jc-dialogue-skip:hover {
  filter: brightness(1.2);
  border-color: #fef08a;
  transform: translateY(-1px);
}

/* \u2500\u2500 Ultimate Anime-JRPG Cut-In \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.jc-cutin-root {
  --jc-accent: #fde047;
  position: fixed;
  inset: 0;
  z-index: 90;
  pointer-events: none;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.jc-cutin-backdrop {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 38% 50%, rgba(255, 255, 255, 0.14), rgba(6, 10, 20, 0.72) 70%);
  animation: jc-cutin-bg ${CUTIN_DURATION_MS}ms ease-out forwards;
}

.jc-cutin-flash {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 36% 50%, #ffffff 0%, var(--jc-accent) 28%, transparent 66%);
  mix-blend-mode: screen;
  animation: jc-cutin-flash 420ms ease-out forwards;
}

.jc-cutin-band {
  position: relative;
  width: 128vw;
  height: clamp(185px, 30vh, 265px);
  transform: rotate(-6.5deg);
  display: flex;
  align-items: center;
  justify-content: center;
  background:
    linear-gradient(
      90deg,
      rgba(8, 12, 24, 0.96) 0%,
      rgba(16, 24, 44, 0.97) 36%,
      rgba(22, 30, 52, 0.96) 66%,
      rgba(8, 12, 24, 0.92) 100%
    );
  border-top: 3px solid var(--jc-accent);
  border-bottom: 3px solid var(--jc-accent);
  box-shadow:
    0 0 42px var(--jc-accent),
    0 0 90px rgba(0, 0, 0, 0.78),
    inset 0 0 34px rgba(255, 255, 255, 0.08);
  overflow: hidden;
  animation: jc-cutin-band-life ${CUTIN_DURATION_MS}ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

.jc-cutin-tint {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse at 32% 50%, var(--jc-accent) 0%, transparent 52%),
    linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.09) 48%, transparent 100%);
  opacity: 0.34;
}

.jc-cutin-speedlines {
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(
    90deg,
    transparent 0px,
    transparent 28px,
    rgba(255, 255, 255, 0.14) 28px,
    rgba(255, 255, 255, 0.14) 30px,
    transparent 30px,
    transparent 74px,
    rgba(255, 255, 255, 0.09) 74px,
    rgba(255, 255, 255, 0.09) 79px
  );
  animation: jc-speed-scroll 340ms linear infinite;
  opacity: 0.7;
}

.jc-cutin-burst {
  position: absolute;
  left: 24%;
  top: 50%;
  width: 440px;
  height: 440px;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  background: repeating-conic-gradient(
    from 0deg,
    rgba(255, 255, 255, 0.24) 0deg 6deg,
    transparent 6deg 20deg
  );
  mask-image: radial-gradient(circle, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.35) 42%, transparent 70%);
  -webkit-mask-image: radial-gradient(circle, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.35) 42%, transparent 70%);
  animation: jc-burst-spin ${CUTIN_DURATION_MS}ms linear forwards;
  mix-blend-mode: screen;
}

.jc-cutin-content {
  position: relative;
  z-index: 2;
  width: min(980px, 84vw);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: clamp(18px, 3.5vw, 44px);
  transform: rotate(6.5deg);
  padding: 0 18px;
}

.jc-cutin-portrait-shell {
  position: relative;
  width: clamp(168px, 27vh, 248px);
  height: clamp(168px, 27vh, 248px);
  flex-shrink: 0;
  padding: 4px;
  background: linear-gradient(135deg, #ffffff 0%, var(--jc-accent) 46%, #fff4c2 100%);
  clip-path: polygon(12% 0%, 100% 0%, 88% 100%, 0% 100%);
  filter: drop-shadow(0 0 22px var(--jc-accent)) drop-shadow(0 12px 26px rgba(0, 0, 0, 0.72));
  animation: jc-cutin-portrait-in ${CUTIN_DURATION_MS}ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

.jc-cutin-portrait-inner {
  width: 100%;
  height: 100%;
  overflow: hidden;
  background: #0d1526;
  clip-path: polygon(12% 0%, 100% 0%, 88% 100%, 0% 100%);
}

.jc-cutin-portrait-inner img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 20%;
  display: block;
  transform: scale(1.06);
  animation: jc-cutin-img-zoom ${CUTIN_DURATION_MS}ms ease-out forwards;
}

.jc-cutin-text {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  max-width: 540px;
  animation: jc-cutin-text-in ${CUTIN_DURATION_MS}ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

.jc-cutin-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 3px 12px;
  border-radius: 999px;
  background: rgba(10, 16, 30, 0.85);
  border: 1px solid var(--jc-accent);
  box-shadow: 0 0 14px rgba(0, 0, 0, 0.55);
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--jc-accent);
}

.jc-cutin-skill {
  margin: 0;
  font-family: Georgia, "Cinzel", "Times New Roman", serif;
  font-style: italic;
  font-size: clamp(28px, 4.6vw, 52px);
  font-weight: 800;
  line-height: 1.05;
  letter-spacing: 0.03em;
  color: #fffdf5;
  text-shadow:
    0 3px 0 rgba(12, 18, 32, 0.92),
    0 0 22px var(--jc-accent),
    0 10px 30px rgba(0, 0, 0, 0.82);
}

.jc-cutin-quote {
  margin: 0;
  padding: 5px 0 5px 14px;
  border-left: 3px solid var(--jc-accent);
  font-family: Georgia, "Times New Roman", serif;
  font-style: italic;
  font-size: clamp(14px, 1.8vw, 18px);
  line-height: 1.35;
  color: #f8f5ec;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.85);
}

.jc-cutin-sweep {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    115deg,
    transparent 24%,
    rgba(255, 255, 255, 0.16) 47%,
    rgba(255, 255, 255, 0.52) 50%,
    rgba(255, 255, 255, 0.16) 53%,
    transparent 76%
  );
  transform: translateX(-115%);
  animation: jc-sheen-sweep 680ms 160ms ease-out forwards;
  mix-blend-mode: screen;
}

@keyframes jc-cutin-bg {
  0% { opacity: 0; }
  12% { opacity: 1; }
  78% { opacity: 1; }
  100% { opacity: 0; }
}

@keyframes jc-cutin-flash {
  0% { opacity: 0.92; transform: scale(0.9); }
  100% { opacity: 0; transform: scale(1.28); }
}

@keyframes jc-cutin-band-life {
  0% { opacity: 0; transform: rotate(-6.5deg) scaleY(0.18); }
  13% { opacity: 1; transform: rotate(-6.5deg) scaleY(1.04); }
  20% { transform: rotate(-6.5deg) scaleY(1); }
  80% { opacity: 1; transform: rotate(-6.5deg) scaleY(1); }
  100% { opacity: 0; transform: rotate(-6.5deg) scaleY(0.12); }
}

@keyframes jc-cutin-portrait-in {
  0% { opacity: 0; transform: translateX(-160px) scale(0.94); }
  18% { opacity: 1; transform: translateX(6px) scale(1.02); }
  80% { opacity: 1; transform: translateX(18px) scale(1.02); }
  100% { opacity: 0; transform: translateX(-90px) scale(0.96); }
}

@keyframes jc-cutin-img-zoom {
  0% { transform: scale(1.16); }
  100% { transform: scale(1.03); }
}

@keyframes jc-cutin-text-in {
  0% { opacity: 0; transform: translateX(140px); }
  20% { opacity: 1; transform: translateX(0); }
  80% { opacity: 1; transform: translateX(-10px); }
  100% { opacity: 0; transform: translateX(90px); }
}

@keyframes jc-speed-scroll {
  0% { background-position: 0 0; }
  100% { background-position: -148px 0; }
}

@keyframes jc-burst-spin {
  0% { transform: translate(-50%, -50%) rotate(0deg) scale(0.8); opacity: 0.9; }
  100% { transform: translate(-50%, -50%) rotate(32deg) scale(1.22); opacity: 0.35; }
}

/* \u2500\u2500 Boss Kill Banner \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.jc-boss-wrap {
  position: fixed;
  inset: 0;
  z-index: 76;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding-top: min(29vh, 240px);
  pointer-events: none;
}

.jc-boss-banner {
  position: relative;
  min-width: min(560px, 92vw);
  padding: 18px 44px;
  text-align: center;
  background: linear-gradient(
    90deg,
    rgba(28, 8, 14, 0) 0%,
    rgba(96, 18, 28, 0.92) 20%,
    rgba(130, 26, 30, 0.96) 50%,
    rgba(96, 18, 28, 0.92) 80%,
    rgba(28, 8, 14, 0) 100%
  );
  border-top: 2px solid #fde047;
  border-bottom: 2px solid #fde047;
  box-shadow:
    0 0 36px rgba(250, 204, 21, 0.42),
    0 12px 32px rgba(0, 0, 0, 0.58);
  animation: jc-boss-life ${BOSS_KILL_DURATION_MS}ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

.jc-boss-banner.ringout {
  background: linear-gradient(
    90deg,
    rgba(20, 12, 34, 0) 0%,
    rgba(120, 53, 15, 0.94) 18%,
    rgba(153, 27, 27, 0.96) 50%,
    rgba(120, 53, 15, 0.94) 82%,
    rgba(20, 12, 34, 0) 100%
  );
  border-top-color: #fef08a;
  border-bottom-color: #fef08a;
  box-shadow:
    0 0 46px rgba(253, 224, 71, 0.58),
    0 12px 36px rgba(0, 0, 0, 0.65);
}

.jc-boss-kicker {
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: #fef08a;
  margin-bottom: 4px;
}

.jc-boss-title {
  margin: 0;
  font-family: Georgia, "Cinzel", "Times New Roman", serif;
  font-size: clamp(24px, 4vw, 38px);
  font-weight: 800;
  letter-spacing: 0.08em;
  color: #fffaf0;
  text-shadow: 0 2px 0 rgba(56, 8, 12, 0.9), 0 0 22px rgba(253, 224, 71, 0.65);
}

.jc-boss-name {
  margin-top: 5px;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: #fde68a;
  text-transform: uppercase;
}

@keyframes jc-boss-life {
  0% { opacity: 0; transform: scale(1.22); }
  14% { opacity: 1; transform: scale(0.98); }
  22% { transform: scale(1); }
  80% { opacity: 1; transform: scale(1); }
  100% { opacity: 0; transform: translateY(-10px) scale(0.96); }
}

/* \u2500\u2500 Tactical Guide (?) Modal \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.jc-help-backdrop {
  position: fixed;
  inset: 0;
  z-index: 95;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 18px;
  background: rgba(8, 12, 22, 0.62);
  backdrop-filter: blur(7px);
  -webkit-backdrop-filter: blur(7px);
  animation: jc-fade-in 180ms ease-out both;
}

@keyframes jc-fade-in {
  from { opacity: 0; }
  to { opacity: 1; }
}

.jc-help-card {
  width: min(640px, 100%);
  max-height: calc(100vh - 36px);
  overflow-y: auto;
  border-radius: 16px;
  padding: 20px 22px 18px;
  background: linear-gradient(155deg, rgba(28, 41, 64, 0.96), rgba(14, 21, 36, 0.98));
  border: 1.5px solid rgba(229, 201, 132, 0.8);
  box-shadow:
    0 20px 54px rgba(0, 0, 0, 0.68),
    inset 0 1px 0 rgba(255, 245, 210, 0.22);
  color: #f8f5ec;
  animation: jc-dialogue-in 220ms cubic-bezier(0.16, 1, 0.3, 1) both;
}

.jc-help-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 12px;
  margin-bottom: 14px;
  border-bottom: 1px solid rgba(223, 195, 125, 0.3);
}

.jc-help-title {
  margin: 0;
  font-family: Georgia, "Cinzel", "Times New Roman", serif;
  font-size: 20px;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: #fae3a2;
}

.jc-help-close {
  width: 30px;
  height: 30px;
  border-radius: 999px;
  border: 1px solid rgba(223, 195, 125, 0.55);
  background: rgba(15, 23, 38, 0.88);
  color: #f8f5ec;
  font-size: 16px;
  line-height: 1;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: border-color 0.12s, filter 0.12s;
}

.jc-help-close:hover {
  border-color: #fef08a;
  filter: brightness(1.2);
}

.jc-help-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  margin-bottom: 14px;
}

.jc-help-item {
  padding: 10px 12px;
  border-radius: 10px;
  background: rgba(12, 18, 32, 0.68);
  border: 1px solid rgba(223, 195, 125, 0.25);
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.jc-help-item-head {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 12.5px;
  font-weight: 800;
  color: #fde68a;
}

.jc-help-item p {
  margin: 0;
  font-size: 12px;
  line-height: 1.42;
  color: #d8e2f1;
}

.jc-help-keys-wrap {
  padding: 10px 12px;
  border-radius: 10px;
  background: rgba(10, 15, 26, 0.72);
  border: 1px solid rgba(148, 163, 184, 0.24);
  margin-bottom: 14px;
}

.jc-help-keys-title {
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #cbd5e1;
  margin-bottom: 8px;
}

.jc-help-keys {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 14px;
  font-size: 11.5px;
  color: #e2e8f0;
}

.jc-help-key {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.jc-help-key kbd {
  font-family: ui-monospace, "Cascadia Mono", Consolas, monospace;
  font-size: 10.5px;
  font-weight: 700;
  padding: 2px 6px;
  border-radius: 5px;
  color: #fef08a;
  background: rgba(34, 48, 72, 0.95);
  border: 1px solid rgba(223, 195, 125, 0.52);
  box-shadow: 0 2px 0 rgba(0, 0, 0, 0.45);
}

.jc-help-foot {
  display: flex;
  justify-content: flex-end;
}

.jc-help-ok {
  height: 34px;
  padding: 0 20px;
  border-radius: 999px;
  border: 1px solid #fef08a;
  background: linear-gradient(135deg, #d4a13d, #9d6d19);
  color: #161107;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(212, 161, 61, 0.35);
  transition: filter 0.12s, transform 0.12s;
}

.jc-help-ok:hover {
  filter: brightness(1.12);
  transform: translateY(-1px);
}

@media (max-width: 640px) {
  .jc-dialogue-box {
    padding: 13px 14px 12px;
    gap: 12px;
  }
  .jc-dialogue-portrait {
    width: 92px;
    height: 92px;
    margin-top: -30px;
  }
  .jc-dialogue-text {
    font-size: 13.5px;
    min-height: 40px;
  }
  .jc-help-grid {
    grid-template-columns: 1fr;
  }
  .jc-cutin-content {
    flex-direction: column;
    text-align: center;
    gap: 14px;
  }
  .jc-cutin-text {
    align-items: center;
  }
  .jc-cutin-quote {
    border-left: none;
    border-top: 2px solid var(--jc-accent);
    padding: 6px 8px 0;
  }
}
`;
  var HELP_ENTRIES = [
    {
      icon: "\u26F0",
      title: "Eleva\xE7\xE3o",
      desc: "Atacar do alto concede +15% de dano por n\xEDvel (at\xE9 +30%). De baixo, o dano cai 10%."
    },
    {
      icon: "\u2694",
      title: "Costas e Flanco",
      desc: "Golpear pelas costas d\xE1 +30% de dano e mais F\xFAria; pelo flanco, +15% b\xF4nus."
    },
    {
      icon: "\u{1F4A5}",
      title: "Barril Explosivo",
      desc: "Detona em cruz causando 28 de dano, Queimadura (2 turnos), empurr\xE3o e rea\xE7\xE3o em cadeia."
    },
    {
      icon: "\u{1F300}",
      title: "Ring-Out no Abismo",
      desc: "Empurrar qualquer inimigo para fora da borda causa abate imediato \u2014 inclusive Bosses!"
    },
    {
      icon: "\u{1F525}",
      title: "F\xFAria & Arte Suprema",
      desc: "Combates e jogadas t\xE1ticas enchem a F\xFAria. Em 100%, libere a Suprema sem gastar PA."
    },
    {
      icon: "\u2726",
      title: "Luz vs Voadores",
      desc: "Habilidades de Luz causam dano b\xF4nus contra Harpias e quebram a resist\xEAncia a\xE9rea."
    }
  ];
  var HOTKEYS = [
    { key: "A", label: "A\xE7\xF5es" },
    { key: "1\u20134", label: "Skills" },
    { key: "U", label: "Suprema (100%)" },
    { key: "Z", label: "Desfazer" },
    { key: "Q / E", label: "Girar c\xE2mera" },
    { key: "R", label: "Centralizar" },
    { key: "Espa\xE7o", label: "Passar turno / Avan\xE7ar" },
    { key: "H / ?", label: "Guia T\xE1tico" },
    { key: "Esc", label: "Voltar / Fechar" }
  ];
  var CinematicUI = class {
    constructor() {
      __publicField(this, "chapterEl", null);
      __publicField(this, "chapterTimer", null);
      __publicField(this, "turnEl", null);
      __publicField(this, "turnTimer", null);
      __publicField(this, "bossEl", null);
      __publicField(this, "bossTimer", null);
      __publicField(this, "cutinEl", null);
      __publicField(this, "cutinTimer", null);
      __publicField(this, "cutinResolve", null);
      __publicField(this, "dialogueEl", null);
      __publicField(this, "typeTimer", null);
      __publicField(this, "dialogueLines", []);
      __publicField(this, "dialogueIdx", 0);
      __publicField(this, "dialogueChars", 0);
      __publicField(this, "dialogueDoneCb", null);
      __publicField(this, "dialogueBlipCb");
      __publicField(this, "dialogueTextEl", null);
      __publicField(this, "dialogueNextEl", null);
      __publicField(this, "dialogueFullText", "");
      __publicField(this, "helpEl", null);
      __publicField(this, "keyListenerAttached", false);
      __publicField(this, "onKeyDown", (e) => {
        if (this.helpEl) {
          if (e.key === "Escape") {
            e.preventDefault();
            e.stopPropagation();
            this.toggleHelpModal(false);
          }
          return;
        }
        if (this.dialogueEl) {
          if (e.key === " " || e.key === "Enter") {
            e.preventDefault();
            e.stopPropagation();
            this.advanceDialogue();
          } else if (e.key === "Escape") {
            e.preventDefault();
            e.stopPropagation();
            this.finishDialogue();
          }
        }
      });
      this.ensureStyles();
    }
    ensureStyles() {
      if (document.getElementById(STYLE_ID)) return;
      const style = document.createElement("style");
      style.id = STYLE_ID;
      style.textContent = CINEMATIC_CSS;
      document.head.appendChild(style);
    }
    syncKeyListener() {
      const need = Boolean(this.dialogueEl || this.helpEl);
      if (need && !this.keyListenerAttached) {
        window.addEventListener("keydown", this.onKeyDown, true);
        this.keyListenerAttached = true;
      } else if (!need && this.keyListenerAttached) {
        window.removeEventListener("keydown", this.onKeyDown, true);
        this.keyListenerAttached = false;
      }
    }
    showChapterBanner(chapter, title, objective) {
      this.ensureStyles();
      this.clearChapterBanner();
      const wrap = document.createElement("div");
      wrap.className = "jc-chapter-wrap";
      wrap.setAttribute("role", "status");
      const band = document.createElement("div");
      band.className = "jc-chapter-band";
      const sheen = document.createElement("div");
      sheen.className = "jc-chapter-sheen";
      band.appendChild(sheen);
      const eyebrow = document.createElement("div");
      eyebrow.className = "jc-chapter-eyebrow";
      eyebrow.textContent = chapter;
      band.appendChild(eyebrow);
      const h = document.createElement("h2");
      h.className = "jc-chapter-title";
      h.textContent = title;
      band.appendChild(h);
      const ornament = document.createElement("div");
      ornament.className = "jc-chapter-ornament";
      ornament.append(
        document.createElement("span"),
        document.createElement("i"),
        document.createElement("span")
      );
      band.appendChild(ornament);
      const obj = document.createElement("div");
      obj.className = "jc-chapter-obj";
      obj.textContent = objective;
      band.appendChild(obj);
      wrap.appendChild(band);
      wrap.addEventListener("click", () => this.clearChapterBanner());
      document.body.appendChild(wrap);
      this.chapterEl = wrap;
      this.chapterTimer = window.setTimeout(() => this.clearChapterBanner(), CHAPTER_DURATION_MS);
    }
    showTurnBanner(label, isEnemy) {
      this.ensureStyles();
      this.clearTurnBanner();
      const wrap = document.createElement("div");
      wrap.className = "jc-turn-wrap";
      wrap.setAttribute("aria-live", "polite");
      const ribbon = document.createElement("div");
      ribbon.className = isEnemy ? "jc-turn-ribbon enemy" : "jc-turn-ribbon";
      const gemL = document.createElement("span");
      gemL.className = "jc-turn-gem";
      const text = document.createElement("span");
      text.textContent = label;
      const gemR = document.createElement("span");
      gemR.className = "jc-turn-gem";
      ribbon.append(gemL, text, gemR);
      wrap.appendChild(ribbon);
      document.body.appendChild(wrap);
      this.turnEl = wrap;
      this.turnTimer = window.setTimeout(() => this.clearTurnBanner(), TURN_DURATION_MS);
    }
    showDialogue(lines, onDone, onBlip) {
      this.ensureStyles();
      this.clearDialogueOnly();
      if (lines.length === 0) {
        onDone();
        return;
      }
      this.dialogueLines = lines;
      this.dialogueIdx = 0;
      this.dialogueDoneCb = onDone;
      this.dialogueBlipCb = onBlip;
      const scrim = document.createElement("div");
      scrim.className = "jc-dialogue-scrim";
      document.body.appendChild(scrim);
      this.dialogueEl = scrim;
      this.syncKeyListener();
      this.renderDialogueLine();
    }
    renderDialogueLine() {
      if (!this.dialogueEl) return;
      this.clearTypeTimer();
      const line = this.dialogueLines[this.dialogueIdx];
      if (!line) {
        this.finishDialogue();
        return;
      }
      this.dialogueEl.textContent = "";
      const box = document.createElement("div");
      box.className = `jc-dialogue-box ${line.side === "right" ? "side-right" : "side-left"}`;
      box.setAttribute("role", "dialog");
      box.setAttribute("aria-label", line.speaker);
      const skipBtn = document.createElement("button");
      skipBtn.type = "button";
      skipBtn.className = "jc-dialogue-skip";
      skipBtn.textContent = "Pular";
      skipBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        this.finishDialogue();
      });
      box.appendChild(skipBtn);
      const portrait = document.createElement("div");
      portrait.className = "jc-dialogue-portrait";
      const img = document.createElement("img");
      img.src = portraitUrl(line.sprite);
      img.alt = line.speaker;
      img.draggable = false;
      portrait.appendChild(img);
      box.appendChild(portrait);
      const body = document.createElement("div");
      body.className = "jc-dialogue-body";
      const head = document.createElement("div");
      head.className = "jc-dialogue-head";
      const speaker = document.createElement("span");
      speaker.className = "jc-dialogue-speaker";
      speaker.textContent = line.speaker;
      const role = document.createElement("span");
      role.className = "jc-dialogue-role";
      role.textContent = line.role;
      head.append(speaker, role);
      const textEl = document.createElement("p");
      textEl.className = "jc-dialogue-text";
      textEl.textContent = "";
      const foot = document.createElement("div");
      foot.className = "jc-dialogue-foot";
      const next = document.createElement("span");
      next.className = "jc-dialogue-next";
      const hint = document.createElement("span");
      hint.textContent = this.dialogueIdx < this.dialogueLines.length - 1 ? "Avan\xE7ar" : "Iniciar";
      const gem = document.createElement("span");
      gem.className = "jc-dialogue-next-gem";
      next.append(hint, gem);
      foot.appendChild(next);
      body.append(head, textEl, foot);
      box.appendChild(body);
      box.addEventListener("click", () => this.advanceDialogue());
      this.dialogueEl.appendChild(box);
      this.dialogueTextEl = textEl;
      this.dialogueNextEl = next;
      this.dialogueFullText = line.text;
      this.dialogueChars = 0;
      this.typeTimer = window.setInterval(() => {
        if (!this.dialogueTextEl) {
          this.clearTypeTimer();
          return;
        }
        this.dialogueChars++;
        const ch = this.dialogueFullText[this.dialogueChars - 1];
        this.dialogueTextEl.textContent = this.dialogueFullText.slice(0, this.dialogueChars);
        if (ch && ch.trim().length > 0 && this.dialogueChars % 3 === 1) {
          this.dialogueBlipCb?.();
        }
        if (this.dialogueChars >= this.dialogueFullText.length) {
          this.completeCurrentLine();
        }
      }, TYPE_INTERVAL_MS);
    }
    completeCurrentLine() {
      this.clearTypeTimer();
      this.dialogueChars = this.dialogueFullText.length;
      if (this.dialogueTextEl) {
        this.dialogueTextEl.textContent = this.dialogueFullText;
      }
      this.dialogueNextEl?.classList.add("ready");
    }
    advanceDialogue() {
      if (!this.dialogueEl) return;
      if (this.dialogueChars < this.dialogueFullText.length) {
        this.completeCurrentLine();
        return;
      }
      this.dialogueIdx++;
      if (this.dialogueIdx >= this.dialogueLines.length) {
        this.finishDialogue();
      } else {
        this.renderDialogueLine();
      }
    }
    finishDialogue() {
      const cb = this.dialogueDoneCb;
      this.clearDialogueOnly();
      cb?.();
    }
    playUltimateCutIn(sprite, heroName, skillName, quote, accentColor) {
      this.ensureStyles();
      this.clearCutIn();
      const safeAccent = sanitizeColor(accentColor);
      const root = document.createElement("div");
      root.className = "jc-cutin-root";
      root.style.setProperty("--jc-accent", safeAccent);
      root.setAttribute("aria-live", "assertive");
      const backdrop = document.createElement("div");
      backdrop.className = "jc-cutin-backdrop";
      root.appendChild(backdrop);
      const flash = document.createElement("div");
      flash.className = "jc-cutin-flash";
      root.appendChild(flash);
      const band = document.createElement("div");
      band.className = "jc-cutin-band";
      const tint = document.createElement("div");
      tint.className = "jc-cutin-tint";
      const lines = document.createElement("div");
      lines.className = "jc-cutin-speedlines";
      const burst = document.createElement("div");
      burst.className = "jc-cutin-burst";
      const sweep = document.createElement("div");
      sweep.className = "jc-cutin-sweep";
      const content = document.createElement("div");
      content.className = "jc-cutin-content";
      const shell = document.createElement("div");
      shell.className = "jc-cutin-portrait-shell";
      const inner = document.createElement("div");
      inner.className = "jc-cutin-portrait-inner";
      const img = document.createElement("img");
      img.src = portraitUrl(sprite);
      img.alt = heroName;
      img.draggable = false;
      inner.appendChild(img);
      shell.appendChild(inner);
      const textWrap = document.createElement("div");
      textWrap.className = "jc-cutin-text";
      const eyebrow = document.createElement("div");
      eyebrow.className = "jc-cutin-eyebrow";
      eyebrow.textContent = `Arte Suprema \u2022 ${heroName}`;
      const skillEl = document.createElement("h2");
      skillEl.className = "jc-cutin-skill";
      skillEl.textContent = skillName;
      const quoteEl = document.createElement("p");
      quoteEl.className = "jc-cutin-quote";
      quoteEl.textContent = `\u201C${quote}\u201D`;
      textWrap.append(eyebrow, skillEl, quoteEl);
      content.append(shell, textWrap);
      band.append(tint, lines, burst, content, sweep);
      root.appendChild(band);
      document.body.appendChild(root);
      this.cutinEl = root;
      return new Promise((resolve) => {
        this.cutinResolve = resolve;
        this.cutinTimer = window.setTimeout(() => {
          this.clearCutIn();
        }, CUTIN_DURATION_MS);
      });
    }
    showBossKillBanner(bossName, ringout) {
      this.ensureStyles();
      this.clearBossKillBanner();
      const wrap = document.createElement("div");
      wrap.className = "jc-boss-wrap";
      wrap.setAttribute("aria-live", "assertive");
      const banner = document.createElement("div");
      banner.className = ringout ? "jc-boss-banner ringout" : "jc-boss-banner";
      const kicker = document.createElement("div");
      kicker.className = "jc-boss-kicker";
      kicker.textContent = ringout ? "\u2726 Golpe de Mestre \u2726" : "\u2726 Vit\xF3ria Decisiva \u2726";
      const title = document.createElement("h2");
      title.className = "jc-boss-title";
      title.textContent = ringout ? "QUEDA REAL NO ABISMO!" : "BOSS ABATIDO!";
      const sub = document.createElement("div");
      sub.className = "jc-boss-name";
      sub.textContent = bossName;
      banner.append(kicker, title, sub);
      wrap.appendChild(banner);
      document.body.appendChild(wrap);
      this.bossEl = wrap;
      this.bossTimer = window.setTimeout(() => this.clearBossKillBanner(), BOSS_KILL_DURATION_MS);
    }
    toggleHelpModal(show) {
      this.ensureStyles();
      const shouldOpen = show ?? !this.helpEl;
      if (!shouldOpen) {
        this.clearHelpModal();
        return;
      }
      if (this.helpEl) return;
      const backdrop = document.createElement("div");
      backdrop.className = "jc-help-backdrop";
      backdrop.setAttribute("role", "dialog");
      backdrop.setAttribute("aria-modal", "true");
      backdrop.setAttribute("aria-label", "Guia T\xE1tico");
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) this.toggleHelpModal(false);
      });
      const card = document.createElement("div");
      card.className = "jc-help-card";
      const head = document.createElement("div");
      head.className = "jc-help-head";
      const title = document.createElement("h3");
      title.className = "jc-help-title";
      title.textContent = "Guia T\xE1tico \u2014 Cr\xF4nicas de Juno";
      const closeBtn = document.createElement("button");
      closeBtn.type = "button";
      closeBtn.className = "jc-help-close";
      closeBtn.setAttribute("aria-label", "Fechar guia");
      closeBtn.textContent = "\xD7";
      closeBtn.addEventListener("click", () => this.toggleHelpModal(false));
      head.append(title, closeBtn);
      const grid = document.createElement("div");
      grid.className = "jc-help-grid";
      for (const entry of HELP_ENTRIES) {
        const item = document.createElement("div");
        item.className = "jc-help-item";
        const iHead = document.createElement("div");
        iHead.className = "jc-help-item-head";
        const icon = document.createElement("span");
        icon.textContent = entry.icon;
        const label = document.createElement("span");
        label.textContent = entry.title;
        iHead.append(icon, label);
        const p = document.createElement("p");
        p.textContent = entry.desc;
        item.append(iHead, p);
        grid.appendChild(item);
      }
      const keysWrap = document.createElement("div");
      keysWrap.className = "jc-help-keys-wrap";
      const keysTitle = document.createElement("div");
      keysTitle.className = "jc-help-keys-title";
      keysTitle.textContent = "Atalhos de Batalha";
      const keysList = document.createElement("div");
      keysList.className = "jc-help-keys";
      for (const hk of HOTKEYS) {
        const wrapKey = document.createElement("span");
        wrapKey.className = "jc-help-key";
        const kbd = document.createElement("kbd");
        kbd.textContent = hk.key;
        const label = document.createElement("span");
        label.textContent = hk.label;
        wrapKey.append(kbd, label);
        keysList.appendChild(wrapKey);
      }
      keysWrap.append(keysTitle, keysList);
      const foot = document.createElement("div");
      foot.className = "jc-help-foot";
      const okBtn = document.createElement("button");
      okBtn.type = "button";
      okBtn.className = "jc-help-ok";
      okBtn.textContent = "Entendi";
      okBtn.addEventListener("click", () => this.toggleHelpModal(false));
      foot.appendChild(okBtn);
      card.append(head, grid, keysWrap, foot);
      backdrop.appendChild(card);
      document.body.appendChild(backdrop);
      this.helpEl = backdrop;
      this.syncKeyListener();
    }
    isBlocking() {
      return Boolean(this.dialogueEl || this.helpEl);
    }
    dismissAll() {
      this.clearChapterBanner();
      this.clearTurnBanner();
      this.clearBossKillBanner();
      this.clearCutIn();
      this.clearDialogueOnly();
      this.clearHelpModal();
    }
    clearTypeTimer() {
      if (this.typeTimer !== null) {
        window.clearInterval(this.typeTimer);
        this.typeTimer = null;
      }
    }
    clearChapterBanner() {
      if (this.chapterTimer !== null) {
        window.clearTimeout(this.chapterTimer);
        this.chapterTimer = null;
      }
      this.chapterEl?.remove();
      this.chapterEl = null;
    }
    clearTurnBanner() {
      if (this.turnTimer !== null) {
        window.clearTimeout(this.turnTimer);
        this.turnTimer = null;
      }
      this.turnEl?.remove();
      this.turnEl = null;
    }
    clearBossKillBanner() {
      if (this.bossTimer !== null) {
        window.clearTimeout(this.bossTimer);
        this.bossTimer = null;
      }
      this.bossEl?.remove();
      this.bossEl = null;
    }
    clearCutIn() {
      if (this.cutinTimer !== null) {
        window.clearTimeout(this.cutinTimer);
        this.cutinTimer = null;
      }
      this.cutinEl?.remove();
      this.cutinEl = null;
      if (this.cutinResolve) {
        const done = this.cutinResolve;
        this.cutinResolve = null;
        done();
      }
    }
    clearDialogueOnly() {
      this.clearTypeTimer();
      this.dialogueEl?.remove();
      this.dialogueEl = null;
      this.dialogueLines = [];
      this.dialogueIdx = 0;
      this.dialogueChars = 0;
      this.dialogueDoneCb = null;
      this.dialogueBlipCb = void 0;
      this.dialogueTextEl = null;
      this.dialogueNextEl = null;
      this.dialogueFullText = "";
      this.syncKeyListener();
    }
    clearHelpModal() {
      this.helpEl?.remove();
      this.helpEl = null;
      this.syncKeyListener();
    }
  };

  // src/main.ts
  async function bootstrap() {
    const canvas = document.getElementById("gameCanvas");
    const sfx = new SoundEngine();
    const music = new MusicEngine();
    const cinematic = new CinematicUI();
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
    const rawFury = Number(params.get("fury"));
    const startFuryOverride = Number.isFinite(rawFury) && params.get("fury") !== null ? rawFury : null;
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
      musicMuted: false,
      fastMode: false,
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
    let lastTurnTeam = null;
    let lastHoverKey = "";
    const shownIntros = /* @__PURE__ */ new Set();
    function speedMs(base) {
      return ui.fastMode ? Math.max(120, Math.round(base * 0.48)) : base;
    }
    function unlockAudioAndPlay(track) {
      sfx.unlock();
      music.unlock();
      music.play(track);
    }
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
            else if (sk?.id === "raio_borrasca") sfx.thunder();
            else if (sk?.id === "rajada_real") {
              sfx.windGust();
              sfx.bossRoar();
            } else if (sk?.element === "light" && sk.kind === "damage") sfx.solar();
            else if (sk?.id.includes("impacto")) sfx.shieldSlam();
            else if (sk?.element === "wind" || sk?.element === "storm") sfx.windGust();
            else if (sk?.kind === "damage" || sk?.kind === "dash") sfx.slash();
            break;
          }
          case "damage":
            if (ev.tag?.includes("COSTAS")) sfx.critical();
            break;
          case "heal":
            sfx.heal();
            break;
          case "shield":
            sfx.shield();
            break;
          case "collision":
            sfx.collision();
            break;
          case "prop-destroy":
            if (ev.prop !== "barrel-explosive") sfx.crateBreak();
            break;
          case "barrel-explode":
            sfx.explosion();
            break;
          case "ringout":
            sfx.fall();
            music.duckFor(1.1, 0.35);
            break;
          case "fury":
            if (ev.ready) {
              sfx.furyReady();
              hud.toast("\u2600 F\xDARIA DE JUNO 100%! Aperte U para Suprema!", 2800);
            } else if (ev.amount > 0) {
              sfx.furyGain(ev.total);
            }
            break;
          case "ultimate":
            sfx.ultimate();
            break;
          case "xp":
            if (ev.leveledUp) sfx.levelUp();
            break;
          case "transform":
            sfx.heal();
            hud.toast(
              ev.form === "wolf" ? "\u{1F43A} Forma de Lobo ativada!" : ev.form === "bear" ? "\u{1F43B} Forma de Urso ativada!" : "\u{1F33F} Forma Humana restaurada!",
              1800
            );
            break;
          case "combo":
            sfx.critical();
            hud.toast(`\u26A1 ${ev.label}${ev.sub ? " \u2014 " + ev.sub : ""}`, 2400);
            break;
          case "passive-trigger":
            break;
          case "death": {
            const dead = engine.state.units.find((u) => u.id === ev.unitId);
            if (dead?.isBoss) {
              cinematic.showBossKillBanner(dead.name, ev.ringout);
              music.duckFor(1.8, 0.25);
            }
            break;
          }
          case "end":
            if (ev.winner === "hero") {
              sfx.victoryFanfare();
              music.play("victory");
            } else {
              sfx.defeat();
              music.play("defeat");
            }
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
        const killedBoss = events.some((e) => {
          if (e.type !== "death") return false;
          return Boolean(engine.state.units.find((u) => u.id === e.unitId)?.isBoss);
        });
        window.setTimeout(() => {
          cinematic.dismissAll();
          hud.setDialogueHidden(false);
          hud.showEndModal(engine, stageIdx, stagesRef.length, isCustomIndex(stageIdx));
        }, killedBoss ? 1550 : 920);
      }
    }
    async function castSkillWithCutIn(casterId, skillId, target) {
      const sk = engine.getSkillDef(skillId);
      const caster = engine.state.units.find((u) => u.id === casterId);
      if (sk?.isUltimate && caster) {
        const q = ULTIMATE_QUOTES[skillId] ?? { title: sk.name, quote: "Pela luz de Juno!", accent: sk.color };
        const prevBusy = ui.busy;
        ui.busy = true;
        hud.update(engine, ui);
        sfx.ultimateCutIn();
        music.duckFor(1.8, 0.2);
        await cinematic.playUltimateCutIn(caster.sprite, caster.name, q.title, q.quote, q.accent);
        ui.busy = prevBusy;
      }
      const events = engine.castSkill(skillId, target);
      if (events.length > 0) {
        applyEvents(events);
        ui.mode = "move";
        ui.selectedSkillId = null;
        ui.showSkills = false;
        hud.update(engine, ui);
      }
    }
    function refreshWorldMap() {
      ui.totalStages = stagesRef.length;
      worldMap.render(
        stagesRef,
        stageIdx,
        engine,
        stagesRef.map((_, i) => isCustomIndex(i))
      );
      hud.updateTitlePointsBadge(engine);
    }
    function refreshStageChips() {
      refreshWorldMap();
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
      if (lastTurnTeam !== act.team) {
        lastTurnTeam = act.team;
        if (ui.started && !cinematic.isBlocking()) {
          cinematic.showTurnBanner(act.team === "enemy" ? "TURNO DAS HARPIAS" : "SUA VEZ", act.team === "enemy");
        }
      }
      if (act.team === "enemy" || ui.autoMode) {
        ui.busy = true;
        hud.update(engine, ui);
        hud.toast(`Vez de ${act.name}...`, speedMs(1050));
        const token = ++aiToken;
        window.setTimeout(() => runAI(token), speedMs(520));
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
      const delay = decision.moveTo ? speedMs(520) : speedMs(180);
      window.setTimeout(() => {
        void (async () => {
          if (token !== aiToken || engine.state.ended) return;
          if (decision.skill && decision.targetCoord) {
            await castSkillWithCutIn(act.id, decision.skill.id, decision.targetCoord);
          }
          window.setTimeout(() => {
            if (token !== aiToken || engine.state.ended) return;
            const endEvents = engine.endTurn();
            beginActiveTurn(endEvents);
          }, speedMs(decision.skill?.isUltimate ? 880 : 580));
        })();
      }, delay);
    }
    function startStage(idx, showHud = true) {
      aiToken++;
      cinematic.dismissAll();
      hud.setDialogueHidden(false);
      lastTurnTeam = null;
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
      if (startFuryOverride !== null) {
        engine.setFury(startFuryOverride);
      }
      renderer.resetVisuals(engine);
      refreshStageChips();
      void preloadStageLayers(stage);
      if (showHud) {
        unlockAudioAndPlay(stage.theme);
        ui.started = true;
        hud.showBattleHUD(true);
        const narrative = STAGE_NARRATIVES[stage.id];
        const adaptedLines = narrative ? narrative.lines.map((line) => {
          if (line.side !== "left") return line;
          const hid = line.sprite === "knight" || line.sprite === "swordsman" || line.sprite === "templar" ? "h1" : line.sprite === "archer" || line.sprite === "archer-novice" || line.sprite === "druid" ? "h2" : "h3";
          const cls = engine.getHeroClass(hid);
          return { ...line, speaker: cls.name, role: cls.role, sprite: cls.portrait };
        }) : [];
        if (narrative && !shownIntros.has(stage.id)) {
          shownIntros.add(stage.id);
          ui.busy = true;
          hud.setDialogueHidden(true);
          hud.update(engine, ui);
          cinematic.showChapterBanner(narrative.chapter, narrative.title, narrative.objective);
          window.setTimeout(() => {
            if (!ui.started || engine.state.ended) return;
            cinematic.showDialogue(
              adaptedLines,
              () => {
                hud.setDialogueHidden(false);
                beginActiveTurn(events);
              },
              () => sfx.dialogueBlip()
            );
          }, 1250);
        } else {
          if (narrative) {
            cinematic.showChapterBanner(narrative.chapter, narrative.title, narrative.objective);
          }
          beginActiveTurn(events);
        }
      } else {
        ui.started = false;
        hud.showBattleHUD(false);
        music.play("title");
      }
    }
    function toggleHeroSkills() {
      if (!ui.started || ui.busy || ui.autoMode || engine.state.ended || cinematic.isBlocking()) return;
      const act = engine.getActive();
      if (!act || act.team !== "hero") return;
      sfx.unlock();
      sfx.skillOpen();
      ui.showSkills = !ui.showSkills;
      if (!ui.showSkills && ui.mode === "skill") {
        ui.mode = "move";
        ui.selectedSkillId = null;
      }
      hud.update(engine, ui);
    }
    function selectSkill(skillId) {
      if (!ui.started || ui.busy || ui.autoMode || engine.state.ended || cinematic.isBlocking()) return;
      sfx.unlock();
      sfx.click();
      const sk = engine.getActiveSkill(skillId);
      if (!sk) return;
      const act = engine.getActive();
      if (sk.selfCastOnly && act && (sk.isUltimate ? engine.getFury() >= 100 : act.pa >= sk.pa)) {
        void castSkillWithCutIn(act.id, skillId, { x: act.x, y: act.y, layerId: act.layerId });
        return;
      }
      ui.mode = "skill";
      ui.selectedSkillId = skillId;
      hud.toast(`${sk.name} Lv${sk.level}: ${sk.summary}`, 2400);
      hud.update(engine, ui);
    }
    function triggerUltimate() {
      if (!ui.started || ui.busy || ui.autoMode || engine.state.ended || cinematic.isBlocking()) return;
      const act = engine.getActive();
      const ult = engine.getActiveUltimate();
      if (!act || !ult || act.team !== "hero") return;
      if (engine.getFury() < 100) {
        hud.toast(`F\xFAria em ${Math.round(engine.getFury())}% \u2014 use combos, barris e Ring-Outs!`, 2e3);
        return;
      }
      selectSkill(ult.id);
    }
    const worldMap = new WorldMapUI({
      onSelectStage: (idx) => {
        sfx.unlock();
        sfx.click();
        startStage(idx, false);
      },
      onStartStage: (idx) => {
        sfx.unlock();
        startStage(idx, true);
      },
      onOpenClasses: () => {
        sfx.unlock();
        sfx.click();
        ui.treeOpen = true;
        hud.renderSkillTree(engine, ui);
      }
    });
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
      onEvolveClass: (heroId, nextClassId) => {
        sfx.unlock();
        if (engine.evolveClass(heroId, nextClassId)) {
          const cls = engine.getHeroClass(heroId);
          sfx.levelUp();
          hud.toast(`\u2726 Evoluiu para ${cls.name}!`, 2600);
          hud.renderSkillTree(engine, ui);
          refreshStageChips();
        }
      },
      onOpenWorldMap: () => {
        sfx.unlock();
        sfx.click();
        startStage(stageIdx, false);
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
        const cls = engine.getHeroClass(heroId);
        hud.toast(`${cls.shortName}: modo ${labels[role] ?? role}`);
        hud.renderAutoRolePanel(engine, ui);
      },
      onToggleMute: () => {
        sfx.unlock();
        sfx.muted = !sfx.muted;
        ui.muted = sfx.muted;
        hud.update(engine, ui);
      },
      onToggleMusic: () => {
        music.unlock();
        music.setMuted(!music.muted);
        ui.musicMuted = music.muted;
        if (!music.muted && ui.started) music.play(engine.state.ended ? engine.state.winner === "hero" ? "victory" : "defeat" : engine.state.stage.theme);
        hud.update(engine, ui);
      },
      onToggleSpeed: () => {
        sfx.unlock();
        sfx.click();
        ui.fastMode = !ui.fastMode;
        renderer.setSpeedScale(ui.fastMode ? 2 : 1);
        hud.toast(ui.fastMode ? "Velocidade 2\xD7 ativada!" : "Velocidade normal (1\xD7)", 1200);
        hud.update(engine, ui);
      },
      onToggleHelp: () => {
        sfx.unlock();
        sfx.click();
        cinematic.toggleHelpModal();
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
      onTriggerUltimate: triggerUltimate,
      onReturnOrPass: () => {
        if (!ui.started || ui.busy || ui.autoMode || engine.state.ended || cinematic.isBlocking()) return;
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
    canvas.addEventListener("pointerdown", () => {
      sfx.unlock();
    });
    canvas.addEventListener("pointermove", (e) => {
      if (ui.started && !engine.state.ended) {
        ui.hoverTile = renderer.pickTile(engine, e.clientX, e.clientY);
        const hk = ui.hoverTile ? `${ui.hoverTile.x},${ui.hoverTile.y},${ui.hoverTile.layerId ?? ""}` : "";
        if (hk && hk !== lastHoverKey) {
          lastHoverKey = hk;
          sfx.hoverTick();
        } else if (!hk) {
          lastHoverKey = "";
        }
        hud.updateTargetHUD(engine, ui);
        hud.updateTileInfo(engine, ui);
      }
    });
    canvas.addEventListener("pointerup", (e) => {
      if (!ui.started || engine.state.ended || ui.busy || ui.autoMode || ui.treeOpen || cinematic.isBlocking()) return;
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
          void castSkillWithCutIn(act.id, ui.selectedSkillId, tile);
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
      if (!ui.started || ui.treeOpen || cinematic.isBlocking()) return;
      if (e.key === "h" || e.key === "H" || e.key === "?") {
        cinematic.toggleHelpModal();
        return;
      }
      if (e.key === "u" || e.key === "U") {
        triggerUltimate();
        return;
      }
      if (e.key === "r" || e.key === "R") {
        const isPainted = Boolean(engine.state.stage.paintedBackdrop);
        renderer.cam.panX = renderer.getDefaultPanX(isPainted);
        renderer.cam.panY = renderer.getDefaultPanY(isPainted);
        renderer.cam.zoom = 1;
        hud.toast("C\xE2mera centralizada.", 1100);
        return;
      }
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
