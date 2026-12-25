"use strict";(()=>{var Kd=Object.defineProperty;var Zd=(s,e,t)=>e in s?Kd(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var S=(s,e,t)=>Zd(s,typeof e!="symbol"?e+"":e,t);var Ri={h1:{estocada:1,impacto:1},h2:{flecha_alta:1,olho_altitude:1},h3:{luz_curativa:1,onda_solar:1},h4:{golpe_sombra:1,instinto_ladino:1},h5:{seta_ignea:1,escudo_runico:1}},Ce={estocada:{id:"estocada",name:"Estocada Real",icon:"\u2694",kind:"damage",element:"physical",statType:"atk",color:"#bae6fd",desc:"Corte preciso de a\xE7o com baixo custo de PA.",levels:[{pa:1,minRange:1,maxRange:1,dmg:18,summary:"18 dano \u2022 1 PA"},{pa:1,minRange:1,maxRange:1,dmg:23,summary:"23 dano \u2022 1 PA"},{pa:1,minRange:1,maxRange:1,dmg:28,appliesVulnerable:1,summary:"28 dano + Vulner\xE1vel (1t)"}]},impacto:{id:"impacto",name:"Impacto de Escudo",icon:"\u{1F6E1}",kind:"damage",element:"physical",statType:"atk",color:"#fb923c",desc:"Empurra o inimigo e quebra sua guarda. Ideal na beira do abismo!",levels:[{pa:2,minRange:1,maxRange:1,dmg:18,kb:1,appliesVulnerable:1,summary:"18 dano \u2022 KB 1 + Vuln (1t)"},{pa:2,minRange:1,maxRange:1,dmg:23,kb:1,appliesVulnerable:2,summary:"23 dano \u2022 KB 1 + Vuln (2t)"},{pa:2,minRange:1,maxRange:1,dmg:28,kb:1,appliesVulnerable:2,summary:"28 dano \u2022 KB 1 + Vuln (2t)"}]},investida_solar:{id:"investida_solar",name:"Investida Solar",icon:"\u26A1",kind:"dash",element:"light",statType:"hybrid",requiresLine:!0,color:"#fde047",desc:"Avan\xE7a em linha reta e golpeia com Luz (b\xF4nus contra Voadores).",levels:[{pa:2,minRange:2,maxRange:3,dmg:24,bonusVsFlying:.2,summary:"24 Luz \u2022 Alc 2\u20133"},{pa:2,minRange:2,maxRange:3,dmg:30,bonusVsFlying:.25,summary:"30 Luz \u2022 Alc 2\u20133 (+25% Voador)"},{pa:2,minRange:2,maxRange:4,dmg:36,bonusVsFlying:.3,appliesVulnerable:1,summary:"36 Luz \u2022 Alc 2\u20134 + Vuln"}]},bastiao:{id:"bastiao",name:"Basti\xE3o Sagrado",icon:"\u26E8",kind:"buff",element:"light",selfCastOnly:!0,color:"#7dd3fc",desc:"Ergue uma barreira luminosa ao redor do Cavaleiro.",levels:[{pa:1,minRange:0,maxRange:0,shield:28,summary:"+28 Escudo (pr\xF3prio)"},{pa:1,minRange:0,maxRange:0,shield:40,grantPm:1,summary:"+40 Escudo e +1 PM"},{pa:1,minRange:0,maxRange:0,shield:48,grantPm:1,aoe:"cross",summary:"+48 Escudo em cruz (aliados!)"}]},baluarte_juno:{id:"baluarte_juno",name:"Baluarte de Juno",icon:"\u25C8",kind:"passive",element:"light",isPassive:!0,color:"#93c5fd",desc:"Passiva: endurece a armadura e refor\xE7a o impacto contra obst\xE1culos.",levels:[{pa:0,minRange:0,maxRange:0,dmgReductionPct:12,turnStartShield:8,summary:"-12% dano \u2022 +8 Esc/turno"},{pa:0,minRange:0,maxRange:0,dmgReductionPct:20,turnStartShield:14,summary:"-20% dano \u2022 +14 Esc/turno"},{pa:0,minRange:0,maxRange:0,dmgReductionPct:28,turnStartShield:20,collisionBonusPct:35,summary:"-28% \u2022 +20 Esc \u2022 +35% Colis\xE3o"}]},flecha_alta:{id:"flecha_alta",name:"Flecha Celeste",icon:"\u{1F3F9}",kind:"damage",element:"wind",statType:"rangedAtk",arcShot:!0,color:"#86efac",desc:"Disparo longo em arco. Ganha alcance b\xF4nus em altitude elevada.",levels:[{pa:2,minRange:2,maxRange:3,dmg:22,summary:"22 dano \u2022 Alc 2\u20133"},{pa:2,minRange:2,maxRange:4,dmg:28,summary:"28 dano \u2022 Alc 2\u20134"},{pa:2,minRange:2,maxRange:4,dmg:34,appliesVulnerable:1,summary:"34 dano \u2022 Alc 2\u20134 + Vuln"}]},tiro_repulsor:{id:"tiro_repulsor",name:"Tiro Repulsor",icon:"\u{1F4A5}",kind:"damage",element:"wind",statType:"rangedAtk",requiresLoS:!0,color:"#fdba74",desc:"Flecha de impacto (2 PA) que empurra inimigos pr\xF3ximos.",levels:[{pa:2,minRange:2,maxRange:3,dmg:16,kb:1,summary:"16 dano \u2022 Alc 2\u20133 \u2022 KB 1"},{pa:2,minRange:2,maxRange:3,dmg:21,kb:1,summary:"21 dano \u2022 Alc 2\u20133 \u2022 KB 1"},{pa:2,minRange:2,maxRange:4,dmg:26,kb:1,summary:"26 dano \u2022 Alc 2\u20134 \u2022 KB 1"}]},chuva_flechas:{id:"chuva_flechas",name:"Chuva de Flechas",icon:"\u2604",kind:"damage",element:"wind",statType:"rangedAtk",arcShot:!0,color:"#6ee7b7",desc:"Saraivada em cruz \u2014 excelente para detonar barris explosivos.",levels:[{pa:2,minRange:2,maxRange:3,dmg:20,aoe:"cross",summary:"20 AoE cruz \u2022 Alc 2\u20133"},{pa:2,minRange:2,maxRange:4,dmg:26,aoe:"cross",summary:"26 AoE cruz \u2022 Alc 2\u20134"},{pa:2,minRange:2,maxRange:4,dmg:32,aoe:"cross",appliesVulnerable:2,summary:"32 AoE cruz + Vuln (2t)"}]},salto_acrobatico:{id:"salto_acrobatico",name:"Salto Acrob\xE1tico",icon:"\u21B7",kind:"leap",element:"wind",color:"#a7f3d0",desc:"Salta por cima do terreno (\u0394\u22642) para escapar ou ganhar altitude.",levels:[{pa:1,minRange:1,maxRange:2,summary:"Salta at\xE9 2 tiles (1 PA)"},{pa:1,minRange:1,maxRange:3,summary:"Salta at\xE9 3 tiles (1 PA)"},{pa:1,minRange:1,maxRange:3,shield:14,grantPm:1,summary:"Salta 3 + 14 Esc + 1 PM"}]},olho_altitude:{id:"olho_altitude",name:"Olho da Altitude",icon:"\u25CE",kind:"passive",element:"wind",isPassive:!0,color:"#86efac",desc:"Passiva: multiplica o dom\xEDnio do Arqueiro em plat\xF4s altos.",levels:[{pa:0,minRange:0,maxRange:0,extraElevPct:10,summary:"+10% dano de terreno alto"},{pa:0,minRange:0,maxRange:0,extraElevPct:16,extraBackstabPct:8,summary:"+16% alto \u2022 +8% costas"},{pa:0,minRange:0,maxRange:0,extraElevPct:22,extraBackstabPct:12,extraRangeHigh:1,summary:"+22% alto \u2022 +1 Alc arco"}]},onda_solar:{id:"onda_solar",name:"Onda Solar",icon:"\u2600",kind:"damage",element:"light",statType:"matk",requiresLoS:!0,color:"#fde047",desc:"Feixe de Luz focalizado com b\xF4nus contra inimigos voadores.",levels:[{pa:2,minRange:1,maxRange:3,dmg:20,bonusVsFlying:.2,summary:"20 Luz \u2022 Alc 1\u20133 (+20% Voador)"},{pa:2,minRange:1,maxRange:3,dmg:26,bonusVsFlying:.25,summary:"26 Luz \u2022 Alc 1\u20133 (+25% Voador)"},{pa:2,minRange:1,maxRange:4,dmg:32,bonusVsFlying:.3,summary:"32 Luz \u2022 Alc 1\u20134 (+30% Voador)"}]},luz_curativa:{id:"luz_curativa",name:"Luz Curativa",icon:"\u271A",kind:"heal",element:"light",statType:"matk",color:"#6ee7b7",desc:"Restaura HP de um aliado ou de si mesma.",levels:[{pa:1,minRange:0,maxRange:2,heal:24,summary:"+24 HP \u2022 Alc 0\u20132"},{pa:1,minRange:0,maxRange:3,heal:32,summary:"+32 HP \u2022 Alc 0\u20133"},{pa:1,minRange:0,maxRange:3,heal:40,shield:10,cleanseBurn:!0,summary:"+40 HP + Purificar + 10 Esc"}]},julgamento_juno:{id:"julgamento_juno",name:"Julgamento de Juno",icon:"\u2727",kind:"damage",element:"light",statType:"matk",arcShot:!0,color:"#fef08a",desc:"Luz sagrada em cruz que fragiliza os inimigos atingidos.",levels:[{pa:2,minRange:2,maxRange:3,dmg:20,aoe:"cross",appliesVulnerable:1,bonusVsFlying:.2,summary:"20 AoE Luz + Vuln (1t)"},{pa:2,minRange:2,maxRange:4,dmg:26,aoe:"cross",appliesVulnerable:2,bonusVsFlying:.25,summary:"26 AoE Luz + Vuln (2t)"},{pa:2,minRange:2,maxRange:4,dmg:32,aoe:"cross",appliesVulnerable:2,appliesBurn:2,bonusVsFlying:.3,summary:"32 AoE + Vuln + Queimar"}]},bencao_celeste:{id:"bencao_celeste",name:"B\xEAn\xE7\xE3o Celeste",icon:"\u2726",kind:"buff",element:"light",color:"#bae6fd",desc:"Concede escudo sagrado e mobilidade extra a um aliado.",levels:[{pa:1,minRange:0,maxRange:3,shield:20,grantPm:1,summary:"+20 Esc + 1 PM \u2022 Alc 0\u20133"},{pa:1,minRange:0,maxRange:4,shield:30,grantPm:1,summary:"+30 Esc + 1 PM \u2022 Alc 0\u20134"},{pa:1,minRange:0,maxRange:4,shield:38,grantPm:2,summary:"+38 Esc + 2 PM! \u2022 Alc 0\u20134"}]},aura_celestial:{id:"aura_celestial",name:"Aura Celestial",icon:"\u2740",kind:"passive",element:"light",isPassive:!0,color:"#fde68a",desc:"Passiva: irradia cura aos aliados at\xE9 2 tiles no in\xEDcio do turno dela.",levels:[{pa:0,minRange:0,maxRange:0,auraHeal:8,summary:"Cura +8 HP aliados (2 tiles)"},{pa:0,minRange:0,maxRange:0,auraHeal:12,auraShield:8,summary:"+12 HP e +8 Esc aliados"},{pa:0,minRange:0,maxRange:0,auraHeal:16,auraShield:12,auraVsFlyingPct:18,summary:"+16 HP/+12 Esc \u2022 +18% vs Voador"}]},garras:{id:"garras",name:"Garras Rasantes",icon:"\u{1FAB6}",kind:"damage",element:"physical",statType:"atk",color:"#fda4af",desc:"Ataque veloz de garras afiadas.",levels:[{pa:1,minRange:1,maxRange:1,dmg:20,summary:"20 dano \u2022 1 PA"},{pa:1,minRange:1,maxRange:1,dmg:24,summary:"24 dano \u2022 1 PA"},{pa:1,minRange:1,maxRange:1,dmg:28,summary:"28 dano \u2022 1 PA"}]},rajada_vento:{id:"rajada_vento",name:"Rajada de Vento",icon:"\u{1F300}",kind:"damage",element:"wind",statType:"matk",color:"#d8b4fe",desc:"Bater de asas que empurra o alvo 1 tile.",levels:[{pa:1,minRange:1,maxRange:2,dmg:14,kb:1,summary:"14 dano \u2022 KB 1"},{pa:1,minRange:1,maxRange:2,dmg:18,kb:1,summary:"18 dano \u2022 KB 1"},{pa:1,minRange:1,maxRange:2,dmg:22,kb:1,summary:"22 dano \u2022 KB 1"}]},raio_borrasca:{id:"raio_borrasca",name:"Raio da Borrasca",icon:"\u26A1",kind:"damage",element:"storm",statType:"matk",arcShot:!0,color:"#93c5fd",desc:"Descarga tempestuosa com empurr\xE3o.",levels:[{pa:2,minRange:1,maxRange:3,dmg:22,kb:1,summary:"22 Raio \u2022 KB 1"},{pa:2,minRange:1,maxRange:3,dmg:26,kb:1,summary:"26 Raio \u2022 KB 1"},{pa:2,minRange:1,maxRange:3,dmg:30,kb:1,summary:"30 Raio \u2022 KB 1"}]},rajada_real:{id:"rajada_real",name:"Rajada de Juno",icon:"\u{1F32A}",kind:"damage",element:"wind",statType:"matk",color:"#f472b6",desc:"Vendaval real da Harpia Rainha que arremessa alvos pr\xF3ximos!",levels:[{pa:2,minRange:1,maxRange:2,dmg:19,kb:1,aoe:"cross",summary:"19 AoE cruz \u2022 KB 1"},{pa:2,minRange:1,maxRange:2,dmg:24,kb:1,aoe:"cross",summary:"24 AoE cruz \u2022 KB 1"},{pa:2,minRange:1,maxRange:2,dmg:28,kb:1,aoe:"cross",summary:"28 AoE cruz \u2022 KB 1"}]},egide_aurora:{id:"egide_aurora",name:"\xC9gide da Aurora",icon:"\u2600",kind:"damage",element:"light",statType:"hybrid",isUltimate:!0,selfCastOnly:!0,color:"#fde047",desc:"Arte Suprema: Explos\xE3o solar em grande cruz que repele inimigos e protege aliados!",levels:[{pa:0,minRange:0,maxRange:0,dmg:34,kb:1,aoe:"cross2",shield:20,bonusVsFlying:.25,summary:"34 Luz AoE++ \u2022 KB 1 \u2022 +20 Esc aliados"},{pa:0,minRange:0,maxRange:0,dmg:40,kb:1,aoe:"cross2",shield:26,bonusVsFlying:.3,summary:"40 Luz AoE++ \u2022 KB 1 \u2022 +26 Esc aliados"},{pa:0,minRange:0,maxRange:0,dmg:48,kb:2,aoe:"cross2",shield:32,bonusVsFlying:.35,summary:"48 Luz AoE++ \u2022 KB 2 \u2022 +32 Esc aliados"}]},tempestade_plumas:{id:"tempestade_plumas",name:"Tempestade de Plumas",icon:"\u2726",kind:"damage",element:"wind",statType:"rangedAtk",isUltimate:!0,arcShot:!0,color:"#6ee7b7",desc:"Arte Suprema: Saraivada celeste perfurante de longo alcance com repuls\xE3o!",levels:[{pa:0,minRange:1,maxRange:4,dmg:42,kb:1,aoe:"cross",appliesVulnerable:2,summary:"42 AoE \u2022 Alc 1\u20134 \u2022 KB 1 + Vuln"},{pa:0,minRange:1,maxRange:5,dmg:50,kb:1,aoe:"cross",appliesVulnerable:2,summary:"50 AoE \u2022 Alc 1\u20135 \u2022 KB 1 + Vuln"},{pa:0,minRange:1,maxRange:5,dmg:58,kb:2,aoe:"cross",appliesVulnerable:2,summary:"58 AoE \u2022 Alc 1\u20135 \u2022 KB 2! + Vuln"}]},halito_sol:{id:"halito_sol",name:"H\xE1lito do Sol",icon:"\u2727",kind:"heal",element:"light",statType:"matk",isUltimate:!0,selfCastOnly:!0,color:"#fef08a",desc:"Arte Suprema: Restaura todos os aliados e purifica queimaduras!",levels:[{pa:0,minRange:0,maxRange:0,heal:38,shield:16,aoe:"global",cleanseBurn:!0,summary:"+38 HP + 16 Esc Global + Purifica"},{pa:0,minRange:0,maxRange:0,heal:48,shield:22,aoe:"global",cleanseBurn:!0,summary:"+48 HP + 22 Esc Global + Purifica"},{pa:0,minRange:0,maxRange:0,heal:60,shield:28,aoe:"global",cleanseBurn:!0,summary:"+60 HP + 28 Esc Global + Purifica"}]},lanca_celeste:{id:"lanca_celeste",name:"Lan\xE7a Celeste",icon:"\u{1F531}",kind:"damage",element:"light",statType:"hybrid",requiresLine:!0,color:"#7dd3fc",desc:"Estocada de longo alcance em linha reta que perfura e empurra o alvo.",levels:[{pa:2,minRange:1,maxRange:2,dmg:26,kb:1,bonusVsFlying:.2,summary:"26 Luz \u2022 Alc 1\u20132 \u2022 KB 1"},{pa:2,minRange:1,maxRange:2,dmg:32,kb:1,bonusVsFlying:.25,summary:"32 Luz \u2022 Alc 1\u20132 \u2022 KB 1"},{pa:2,minRange:1,maxRange:3,dmg:38,kb:1,bonusVsFlying:.3,summary:"38 Luz \u2022 Alc 1\u20133 \u2022 KB 1"}]},escudo_juizo:{id:"escudo_juizo",name:"Escudo do Ju\xEDzo",icon:"\u26E8",kind:"damage",element:"light",statType:"hybrid",color:"#fbbf24",desc:"Golpe esmagador de escudo-torre que empurra e aplica Vulner\xE1vel.",levels:[{pa:2,minRange:1,maxRange:1,dmg:24,kb:1,appliesVulnerable:2,shield:12,summary:"24 Luz \u2022 KB 1 + Vuln + 12 Esc"},{pa:2,minRange:1,maxRange:1,dmg:30,kb:1,appliesVulnerable:2,shield:18,summary:"30 Luz \u2022 KB 1 + Vuln + 18 Esc"},{pa:2,minRange:1,maxRange:1,dmg:36,kb:2,appliesVulnerable:2,shield:24,summary:"36 Luz \u2022 KB 2! + 24 Esc"}]},consagracao:{id:"consagracao",name:"Consagra\xE7\xE3o Solar",icon:"\u271D",kind:"damage",element:"light",statType:"matk",color:"#fef08a",desc:"Ondas sagradas em cruz que punem inimigos voadores.",levels:[{pa:2,minRange:1,maxRange:2,dmg:24,aoe:"cross",bonusVsFlying:.3,summary:"24 AoE Luz (+30% Voador)"},{pa:2,minRange:1,maxRange:3,dmg:32,aoe:"cross",bonusVsFlying:.3,appliesVulnerable:1,summary:"32 AoE Luz + Vuln (1t)"},{pa:2,minRange:1,maxRange:3,dmg:40,aoe:"cross",bonusVsFlying:.35,appliesVulnerable:2,summary:"40 AoE Luz + Vuln (2t)"}]},protecao_real:{id:"protecao_real",name:"Prote\xE7\xE3o Real",icon:"\u269C",kind:"buff",element:"light",selfCastOnly:!0,color:"#fde68a",desc:"Ergue uma muralha sagrada em cruz, dando Escudo e purificando queimaduras.",levels:[{pa:1,minRange:0,maxRange:0,shield:30,aoe:"cross",cleanseBurn:!0,summary:"+30 Esc em cruz + Purifica"},{pa:1,minRange:0,maxRange:0,shield:42,aoe:"cross",cleanseBurn:!0,summary:"+42 Esc em cruz + Purifica"},{pa:1,minRange:0,maxRange:0,shield:52,aoe:"cross",cleanseBurn:!0,grantPm:1,summary:"+52 Esc em cruz + 1 PM"}]},egide_divina:{id:"egide_divina",name:"\xC9gide Divina",icon:"\u25C8",kind:"passive",element:"light",isPassive:!0,color:"#fbbf24",desc:"Passiva do Templ\xE1rio: barreira sagrada cont\xEDnua e redu\xE7\xE3o de dano elevada.",levels:[{pa:0,minRange:0,maxRange:0,dmgReductionPct:18,turnStartShield:14,summary:"-18% dano \u2022 +14 Esc/turno"},{pa:0,minRange:0,maxRange:0,dmgReductionPct:24,turnStartShield:20,summary:"-24% dano \u2022 +20 Esc/turno"},{pa:0,minRange:0,maxRange:0,dmgReductionPct:30,turnStartShield:26,collisionBonusPct:40,summary:"-30% \u2022 +26 Esc \u2022 +40% Colis\xE3o"}]},juizo_egide:{id:"juizo_egide",name:"Ju\xEDzo da \xC9gide",icon:"\u26E8",kind:"damage",element:"light",statType:"hybrid",isUltimate:!0,selfCastOnly:!0,color:"#f59e0b",desc:"Arte Suprema do Templ\xE1rio: explos\xE3o sagrada em grande cruz + escudo aos aliados!",levels:[{pa:0,minRange:0,maxRange:0,dmg:42,kb:1,aoe:"cross2",shield:45,bonusVsFlying:.35,summary:"42 Luz AoE++ \u2022 KB 1 \u2022 +45 Esc aliados"},{pa:0,minRange:0,maxRange:0,dmg:52,kb:2,aoe:"cross2",shield:55,bonusVsFlying:.4,summary:"52 Luz AoE++ \u2022 KB 2 \u2022 +55 Esc aliados"},{pa:0,minRange:0,maxRange:0,dmg:64,kb:2,aoe:"cross2",shield:65,bonusVsFlying:.45,summary:"64 Luz AoE++ \u2022 KB 2 \u2022 +65 Esc aliados"}]},forma_lobo:{id:"forma_lobo",name:"Forma de Lobo",icon:"\u{1F43A}",kind:"transform",element:"wind",selfCastOnly:!0,color:"#34d399",desc:"Transforma-se em Lobo Espiritual (+2 PM, salto \xE1gil e golpes vorazes)!",levels:[{pa:1,minRange:0,maxRange:0,transformsTo:"wolf",grantPm:2,summary:"Vira Lobo \u2022 +2 PM + Mordida/Bote"},{pa:1,minRange:0,maxRange:0,transformsTo:"wolf",grantPm:2,shield:12,summary:"Vira Lobo \u2022 +2 PM + 12 Esc"},{pa:0,minRange:0,maxRange:0,transformsTo:"wolf",grantPm:3,shield:18,summary:"0 PA! Vira Lobo \u2022 +3 PM + 18 Esc"}]},forma_urso:{id:"forma_urso",name:"Forma de Urso",icon:"\u{1F43B}",kind:"transform",element:"physical",selfCastOnly:!0,color:"#d97706",desc:"Transforma-se em Urso Guardi\xE3o (+35 Escudo e Patada KB 2 devastadora)!",levels:[{pa:1,minRange:0,maxRange:0,transformsTo:"bear",shield:35,summary:"Vira Urso \u2022 +35 Esc + Patada KB 2"},{pa:1,minRange:0,maxRange:0,transformsTo:"bear",shield:48,summary:"Vira Urso \u2022 +48 Esc + Patada KB 2"},{pa:0,minRange:0,maxRange:0,transformsTo:"bear",shield:60,summary:"0 PA! Vira Urso \u2022 +60 Esc + Patada"}]},forma_humana:{id:"forma_humana",name:"Forma Humana",icon:"\u{1F33F}",kind:"transform",element:"light",selfCastOnly:!0,color:"#a7f3d0",desc:"Retorna \xE0 forma original restaurando HP e liberando magias da natureza.",levels:[{pa:0,minRange:0,maxRange:0,transformsTo:"human",heal:18,summary:"0 PA \u2022 Volta + Cura +18 HP"},{pa:0,minRange:0,maxRange:0,transformsTo:"human",heal:28,summary:"0 PA \u2022 Volta + Cura +28 HP"},{pa:0,minRange:0,maxRange:0,transformsTo:"human",heal:38,cleanseBurn:!0,summary:"0 PA \u2022 Volta +38 HP + Purifica"}]},mordida_voraz:{id:"mordida_voraz",name:"Mordida Voraz",icon:"\u{1F9B7}",kind:"damage",element:"physical",statType:"adaptive",color:"#6ee7b7",desc:"Forma de Lobo: ataque r\xE1pido e feroz que rasga a defesa do alvo.",levels:[{pa:1,minRange:1,maxRange:1,dmg:22,appliesVulnerable:1,summary:"22 dano \u2022 1 PA + Vuln (1t)"},{pa:1,minRange:1,maxRange:1,dmg:28,appliesVulnerable:2,summary:"28 dano \u2022 1 PA + Vuln (2t)"},{pa:1,minRange:1,maxRange:1,dmg:34,appliesVulnerable:2,summary:"34 dano \u2022 1 PA + Vuln (2t)"}]},bote_lobo:{id:"bote_lobo",name:"Bote do Lobo",icon:"\u{1F43E}",kind:"dash",element:"wind",statType:"adaptive",requiresLine:!0,color:"#34d399",desc:"Forma de Lobo: avan\xE7a em linha reta como um raio e arremessa a presa!",levels:[{pa:2,minRange:2,maxRange:4,dmg:34,kb:1,summary:"34 dano \u2022 Dash 2\u20134 \u2022 KB 1"},{pa:2,minRange:2,maxRange:4,dmg:42,kb:2,summary:"42 dano \u2022 Dash 2\u20134 \u2022 KB 2!"},{pa:2,minRange:2,maxRange:5,dmg:50,kb:2,appliesVulnerable:2,summary:"50 dano \u2022 Dash 2\u20135 \u2022 KB 2!"}]},patada_sismica:{id:"patada_sismica",name:"Patada S\xEDsmica",icon:"\u{1F43E}",kind:"damage",element:"physical",statType:"adaptive",color:"#f59e0b",desc:"Forma de Urso: golpe brutal com impacto duplo \u2014 ideal para Ring-Outs!",levels:[{pa:2,minRange:1,maxRange:1,dmg:34,kb:2,appliesVulnerable:2,summary:"34 dano \u2022 KB 2! + Vuln (2t)"},{pa:2,minRange:1,maxRange:1,dmg:44,kb:2,appliesVulnerable:2,summary:"44 dano \u2022 KB 2! + Vuln (2t)"},{pa:2,minRange:1,maxRange:2,dmg:52,kb:2,aoe:"cross",summary:"52 AoE cruz \u2022 KB 2!"}]},rugido_protetor:{id:"rugido_protetor",name:"Rugido Protetor",icon:"\u{1F50A}",kind:"buff",element:"physical",selfCastOnly:!0,color:"#fbbf24",desc:"Forma de Urso: ruge em cruz protegendo aliados e fortalecendo a pele.",levels:[{pa:1,minRange:0,maxRange:0,shield:32,aoe:"cross",summary:"+32 Esc em cruz (aliados)"},{pa:1,minRange:0,maxRange:0,shield:44,aoe:"cross",grantPm:1,summary:"+44 Esc + 1 PM em cruz"},{pa:1,minRange:0,maxRange:0,shield:56,aoe:"cross2",grantPm:1,summary:"+56 Esc AoE++ + 1 PM"}]},espinhos_juno:{id:"espinhos_juno",name:"Espinhos da Aurora",icon:"\u{1F335}",kind:"damage",element:"wind",statType:"matk",arcShot:!0,color:"#86efac",desc:"Forma Humana: ra\xEDzes e espinhos em cruz que prendem e fragilizam inimigos.",levels:[{pa:2,minRange:2,maxRange:3,dmg:20,aoe:"cross",appliesVulnerable:2,summary:"20 AoE cruz + Vuln (2t)"},{pa:2,minRange:2,maxRange:4,dmg:26,aoe:"cross",appliesVulnerable:2,summary:"26 AoE cruz + Vuln (2t)"},{pa:2,minRange:2,maxRange:4,dmg:32,aoe:"cross",appliesVulnerable:2,summary:"32 AoE cruz + Vuln (2t)"}]},vigor_selvagem:{id:"vigor_selvagem",name:"Vigor Selvagem",icon:"\u{1F340}",kind:"heal",element:"light",statType:"matk",color:"#4ade80",desc:"Cura natural que purifica queimadura e revigora o aliado.",levels:[{pa:1,minRange:0,maxRange:3,heal:26,cleanseBurn:!0,summary:"+26 HP + Purifica \u2022 Alc 0\u20133"},{pa:1,minRange:0,maxRange:3,heal:34,cleanseBurn:!0,shield:12,summary:"+34 HP + Purifica + 12 Esc"},{pa:1,minRange:0,maxRange:4,heal:42,cleanseBurn:!0,shield:12,grantPm:1,summary:"+42 HP + 12 Esc + 1 PM"}]},instinto_selvagem:{id:"instinto_selvagem",name:"Instinto Selvagem",icon:"\u25C8",kind:"passive",element:"wind",isPassive:!0,selfCastOnly:!0,color:"#34d399",desc:"Passiva do Druida: regenera HP todo turno e amplia o poder das formas animais.",levels:[{pa:0,minRange:0,maxRange:0,auraHeal:8,beastBonusDmgPct:15,summary:"+8 HP/t \u2022 +15% dano Bestial"},{pa:0,minRange:0,maxRange:0,auraHeal:12,beastBonusDmgPct:25,summary:"+12 HP/t \u2022 +25% dano Bestial"},{pa:0,minRange:0,maxRange:0,auraHeal:16,beastBonusDmgPct:35,turnStartShield:10,summary:"+16 HP/+10 Esc \u2022 +35% Bestial"}]},furia_fauna:{id:"furia_fauna",name:"F\xFAria da Fauna",icon:"\u{1F43A}",kind:"damage",element:"wind",statType:"matk",isUltimate:!0,selfCastOnly:!0,color:"#34d399",desc:"Arte Suprema do Druida: esp\xEDritos ancestrais em grande cruz com empurr\xE3o e escudo!",levels:[{pa:0,minRange:0,maxRange:0,dmg:38,kb:1,aoe:"cross2",shield:24,grantPm:1,summary:"38 AoE++ \u2022 KB 1 \u2022 +24 Esc + 1 PM"},{pa:0,minRange:0,maxRange:0,dmg:46,kb:2,aoe:"cross2",shield:32,grantPm:1,summary:"46 AoE++ \u2022 KB 2 \u2022 +32 Esc + 1 PM"},{pa:0,minRange:0,maxRange:0,dmg:54,kb:2,aoe:"cross2",shield:40,grantPm:2,summary:"54 AoE++ \u2022 KB 2 \u2022 +40 Esc + 2 PM"}]},punho_vendaval:{id:"punho_vendaval",name:"Punho do Vendaval",icon:"\u270A",kind:"damage",element:"physical",statType:"adaptive",color:"#fb923c",desc:"Golpe marcial veloz de 1 PA focado em combo e precis\xE3o.",levels:[{pa:1,minRange:1,maxRange:1,dmg:22,summary:"22 dano \u2022 1 PA"},{pa:1,minRange:1,maxRange:1,dmg:28,summary:"28 dano \u2022 1 PA"},{pa:1,minRange:1,maxRange:1,dmg:34,appliesVulnerable:1,summary:"34 dano \u2022 1 PA + Vuln (1t)"}]},palma_espiritual:{id:"palma_espiritual",name:"Palma Espiritual",icon:"\u{1F4A5}",kind:"damage",element:"light",statType:"hybrid",requiresLine:!0,color:"#fde047",desc:"Onda de ki sagrado em linha reta com b\xF4nus contra Voadores e empurr\xE3o duplo!",levels:[{pa:2,minRange:1,maxRange:2,dmg:32,kb:2,bonusVsFlying:.25,appliesVulnerable:2,summary:"32 Luz \u2022 KB 2! + Vuln"},{pa:2,minRange:1,maxRange:3,dmg:40,kb:2,bonusVsFlying:.3,appliesVulnerable:2,summary:"40 Luz \u2022 Alc 1\u20133 \u2022 KB 2!"},{pa:2,minRange:1,maxRange:3,dmg:50,kb:2,bonusVsFlying:.35,appliesVulnerable:2,summary:"50 Luz (+35%) \u2022 KB 2!"}]},passo_relampago:{id:"passo_relampago",name:"Passo Rel\xE2mpago",icon:"\u21B7",kind:"leap",element:"light",color:"#fef08a",desc:"Salta instantaneamente at\xE9 3 tiles para flanquear pelas costas!",levels:[{pa:1,minRange:1,maxRange:3,summary:"Salta at\xE9 3 tiles (1 PA)"},{pa:1,minRange:1,maxRange:3,grantPm:1,summary:"Salta 3 + 1 PM"},{pa:1,minRange:1,maxRange:4,shield:18,grantPm:1,summary:"Salta 4 + 18 Esc + 1 PM"}]},meditacao_solar:{id:"meditacao_solar",name:"Medita\xE7\xE3o Solar",icon:"\u{1F9D8}",kind:"buff",element:"light",selfCastOnly:!0,color:"#fde68a",desc:"Concentra o ki recuperando HP, Escudo e movimento extra.",levels:[{pa:1,minRange:0,maxRange:0,heal:22,shield:20,grantPm:1,summary:"+22 HP + 20 Esc + 1 PM"},{pa:1,minRange:0,maxRange:0,heal:32,shield:28,grantPm:1,cleanseBurn:!0,summary:"+32 HP + 28 Esc + Purifica"},{pa:1,minRange:0,maxRange:0,heal:42,shield:36,grantPm:2,cleanseBurn:!0,summary:"+42 HP + 36 Esc + 2 PM"}]},punho_zen:{id:"punho_zen",name:"Punho Zen",icon:"\u25C8",kind:"passive",element:"light",isPassive:!0,color:"#fb923c",desc:"Passiva do Monge: potencializa golpes de flanco/costas e regenera ki.",levels:[{pa:0,minRange:0,maxRange:0,extraBackstabPct:20,turnStartShield:10,summary:"+20% Costas \u2022 +10 Esc/turno"},{pa:0,minRange:0,maxRange:0,extraBackstabPct:30,turnStartShield:16,summary:"+30% Costas \u2022 +16 Esc/turno"},{pa:0,minRange:0,maxRange:0,extraBackstabPct:40,turnStartShield:22,collisionBonusPct:45,summary:"+40% Costas \u2022 +45% Colis\xE3o"}]},cem_sois:{id:"cem_sois",name:"F\xFAria dos Cem S\xF3is",icon:"\u2600",kind:"damage",element:"light",statType:"hybrid",isUltimate:!0,selfCastOnly:!0,color:"#fb923c",desc:"Arte Suprema do Monge: rajada sagrada em grande cruz com KB 2 explosivo!",levels:[{pa:0,minRange:0,maxRange:0,dmg:54,kb:2,aoe:"cross2",bonusVsFlying:.3,summary:"54 Luz AoE++ \u2022 KB 2!"},{pa:0,minRange:0,maxRange:0,dmg:64,kb:2,aoe:"cross2",bonusVsFlying:.35,summary:"64 Luz AoE++ \u2022 KB 2!"},{pa:0,minRange:0,maxRange:0,dmg:76,kb:2,aoe:"cross2",bonusVsFlying:.4,summary:"76 Luz AoE++ \u2022 KB 2!"}]},golpe_alado:{id:"golpe_alado",name:"Golpe Alado",icon:"\u2694",kind:"damage",element:"light",statType:"hybrid",color:"#38bdf8",desc:"Corte solar em cruz pr\xF3ximo ao Cavaleiro com repuls\xE3o contra voadores.",levels:[{pa:2,minRange:1,maxRange:1,dmg:30,kb:1,aoe:"cross",bonusVsFlying:.25,summary:"30 Luz AoE cruz \u2022 KB 1"},{pa:2,minRange:1,maxRange:1,dmg:38,kb:1,aoe:"cross",bonusVsFlying:.3,summary:"38 Luz AoE cruz \u2022 KB 1"},{pa:2,minRange:1,maxRange:2,dmg:46,kb:2,aoe:"cross",bonusVsFlying:.35,summary:"46 Luz AoE \u2022 Alc 1\u20132 \u2022 KB 2!"}]},voto_cavaleiro:{id:"voto_cavaleiro",name:"Voto do Cavaleiro",icon:"\u{1F6E1}",kind:"passive",element:"light",isPassive:!0,color:"#38bdf8",desc:"Passiva do Cavaleiro: amplia dano de colis\xE3o, concede escudo inicial por turno e firmeza.",levels:[{pa:0,minRange:0,maxRange:0,dmgReductionPct:10,turnStartShield:10,collisionBonusPct:20,summary:"-10% dano \u2022 +10 Esc \u2022 +20% Colis\xE3o"},{pa:0,minRange:0,maxRange:0,dmgReductionPct:16,turnStartShield:16,collisionBonusPct:35,summary:"-16% dano \u2022 +16 Esc \u2022 +35% Colis\xE3o"},{pa:0,minRange:0,maxRange:0,dmgReductionPct:22,turnStartShield:22,collisionBonusPct:50,summary:"-22% dano \u2022 +22 Esc \u2022 +50% Colis\xE3o"}]},tiro_perfurante:{id:"tiro_perfurante",name:"Tiro Perfurante",icon:"\u{1F3AF}",kind:"damage",element:"wind",statType:"rangedAtk",requiresLine:!0,color:"#86efac",desc:"Disparo veloz em linha reta que perfura inimigos alados.",levels:[{pa:2,minRange:2,maxRange:3,dmg:28,kb:1,bonusVsFlying:.2,summary:"28 dano \u2022 Linha 2\u20133 \u2022 KB 1"},{pa:2,minRange:2,maxRange:4,dmg:34,kb:1,bonusVsFlying:.25,summary:"34 dano \u2022 Linha 2\u20134 \u2022 KB 1"},{pa:2,minRange:2,maxRange:4,dmg:40,kb:1,bonusVsFlying:.3,appliesVulnerable:2,summary:"40 dano \u2022 Alc 2\u20134 \u2022 KB 1 + Vuln"}]},marca_cacador:{id:"marca_cacador",name:"Flecha Marcadora",icon:"\u{1F985}",kind:"damage",element:"wind",statType:"rangedAtk",requiresLoS:!0,color:"#4ade80",desc:"Disparo t\xE1tico de 1 PA que exp\xF5e a guarda do alvo (+Vulner\xE1vel) e d\xE1 impulso.",levels:[{pa:1,minRange:2,maxRange:3,dmg:16,appliesVulnerable:2,summary:"16 dano \u2022 1 PA + Vuln (2t)"},{pa:1,minRange:2,maxRange:4,dmg:21,appliesVulnerable:2,grantPm:1,summary:"21 dano + Vuln (2t) + 1 PM"},{pa:1,minRange:2,maxRange:4,dmg:26,appliesVulnerable:2,grantPm:1,bonusVsFlying:.25,summary:"26 dano (+25% Voador) + Vuln 2t"}]},mira_vento:{id:"mira_vento",name:"Mira dos Ventos",icon:"\u{1F3AF}",kind:"passive",element:"wind",isPassive:!0,color:"#4ade80",desc:"Passiva do Ca\xE7ador: dom\xEDnio absoluto de altitude, costas e alcance estendido.",levels:[{pa:0,minRange:0,maxRange:0,extraElevPct:12,extraBackstabPct:10,summary:"+12% alto \u2022 +10% costas"},{pa:0,minRange:0,maxRange:0,extraElevPct:20,extraBackstabPct:18,extraRangeHigh:1,summary:"+20% alto \u2022 +18% costas \u2022 +1 Alc"},{pa:0,minRange:0,maxRange:0,extraElevPct:28,extraBackstabPct:26,extraRangeHigh:1,summary:"+28% alto \u2022 +26% costas \u2022 +1 Alc"}]},prece_aurora:{id:"prece_aurora",name:"Prece da Aurora",icon:"\u{1F324}",kind:"heal",element:"light",statType:"matk",color:"#fef08a",desc:"Cura em cruz sagrada que purifica queimaduras e envolve aliados em escudo.",levels:[{pa:2,minRange:0,maxRange:3,heal:28,shield:14,aoe:"cross",cleanseBurn:!0,summary:"+28 HP + 14 Esc em cruz"},{pa:2,minRange:0,maxRange:4,heal:36,shield:20,aoe:"cross",cleanseBurn:!0,summary:"+36 HP + 20 Esc em cruz"},{pa:2,minRange:0,maxRange:4,heal:46,shield:28,aoe:"cross",cleanseBurn:!0,summary:"+46 HP + 28 Esc + Purifica"}]},chama_sacra:{id:"chama_sacra",name:"Chama Sacra",icon:"\u{1F525}",kind:"damage",element:"light",statType:"matk",requiresLoS:!0,color:"#fbbf24",desc:"Centelha de luz de 1 PA que incendeia inimigos voadores.",levels:[{pa:1,minRange:1,maxRange:3,dmg:22,appliesBurn:2,bonusVsFlying:.3,summary:"22 Luz (+30% Voador) + Queima"},{pa:1,minRange:1,maxRange:4,dmg:28,appliesBurn:2,bonusVsFlying:.35,summary:"28 Luz (+35% Voador) + Queima"},{pa:1,minRange:1,maxRange:4,dmg:35,appliesBurn:2,appliesVulnerable:1,bonusVsFlying:.4,summary:"35 Luz (+40%) + Queima + Vuln"}]},graca_juno:{id:"graca_juno",name:"Gra\xE7a de Juno",icon:"\u2727",kind:"passive",element:"light",isPassive:!0,color:"#fde047",desc:"Passiva da Sacerdotisa: aura sagrada cont\xEDnua de cura, escudo e luz contra voadores.",levels:[{pa:0,minRange:0,maxRange:0,auraHeal:10,auraShield:8,summary:"+10 HP/+8 Esc aliados (2 tiles)"},{pa:0,minRange:0,maxRange:0,auraHeal:15,auraShield:14,auraVsFlyingPct:15,summary:"+15 HP/+14 Esc \u2022 +15% Voador"},{pa:0,minRange:0,maxRange:0,auraHeal:22,auraShield:20,auraVsFlyingPct:25,summary:"+22 HP/+20 Esc \u2022 +25% Voador"}]},golpe_sombra:{id:"golpe_sombra",name:"Corte Furtivo",icon:"\u{1F5E1}",kind:"damage",element:"physical",statType:"adaptive",color:"#2dd4bf",desc:"Golpe r\xE1pido de 1 PA ideal em flancos/costas. Escalamento Adaptativo (FOR/DES).",levels:[{pa:1,minRange:1,maxRange:1,dmg:18,appliesVulnerable:1,summary:"18 dano \u2022 1 PA + Vuln (1t)"},{pa:1,minRange:1,maxRange:1,dmg:24,appliesVulnerable:2,summary:"24 dano \u2022 1 PA + Vuln (2t)"},{pa:1,minRange:1,maxRange:1,dmg:30,grantPm:1,appliesVulnerable:2,summary:"30 dano + Vuln + 1 PM"}]},lanca_adaga:{id:"lanca_adaga",name:"Adaga T\xF3xica",icon:"\u{1F9EA}",kind:"damage",element:"physical",statType:"adaptive",requiresLoS:!0,color:"#34d399",desc:"Arremessa uma adaga envenenada que drena o alvo por 2 turnos.",levels:[{pa:1,minRange:1,maxRange:3,dmg:20,appliesBurn:2,summary:"20 dano \u2022 Alc 1\u20133 + Veneno (2t)"},{pa:1,minRange:1,maxRange:4,dmg:26,appliesBurn:2,summary:"26 dano \u2022 Alc 1\u20134 + Veneno (2t)"},{pa:1,minRange:1,maxRange:4,dmg:34,appliesBurn:2,appliesVulnerable:1,summary:"34 dano + Veneno + Vuln"}]},passo_fantasma:{id:"passo_fantasma",name:"Passo Fantasma",icon:"\u{1F32B}",kind:"leap",element:"wind",color:"#5eead4",desc:"Salta silenciosamente por cima do terreno at\xE9 as costas do inimigo.",levels:[{pa:1,minRange:1,maxRange:3,summary:"Salta at\xE9 3 tiles (1 PA)"},{pa:1,minRange:1,maxRange:3,grantPm:1,summary:"Salta 3 + 1 PM"},{pa:1,minRange:1,maxRange:4,shield:16,grantPm:1,summary:"Salta 4 + 16 Esc + 1 PM"}]},instinto_ladino:{id:"instinto_ladino",name:"Instinto Ladino",icon:"\u25C8",kind:"passive",element:"physical",isPassive:!0,color:"#2dd4bf",desc:"Passiva do Gatuno: amplia dano pelas costas e concede manto sombrio inicial.",levels:[{pa:0,minRange:0,maxRange:0,extraBackstabPct:20,turnStartShield:6,summary:"+20% Costas \u2022 +6 Esc/t"},{pa:0,minRange:0,maxRange:0,extraBackstabPct:30,turnStartShield:10,summary:"+30% Costas \u2022 +10 Esc/t"},{pa:0,minRange:0,maxRange:0,extraBackstabPct:40,turnStartShield:14,summary:"+40% Costas \u2022 +14 Esc/t"}]},ataque_duplo:{id:"ataque_duplo",name:"Corte G\xEAmeo",icon:"\u2694",kind:"damage",element:"physical",statType:"adaptive",color:"#c084fc",desc:"Dois golpes simult\xE2neos com l\xE2minas duplas que destro\xE7am a guarda.",levels:[{pa:2,minRange:1,maxRange:1,dmg:30,appliesVulnerable:2,summary:"30 dano \u2022 +Vuln (2t)"},{pa:2,minRange:1,maxRange:1,dmg:38,appliesVulnerable:2,grantPm:1,summary:"38 dano \u2022 +Vuln + 1 PM"},{pa:2,minRange:1,maxRange:1,dmg:46,appliesVulnerable:2,grantPm:1,summary:"46 dano \u2022 +Vuln + 1 PM"}]},laminas_venenosas:{id:"laminas_venenosas",name:"L\xE2minas T\xF3xicas",icon:"\u{1F7E3}",kind:"damage",element:"fire",statType:"adaptive",color:"#d8b4fe",desc:"Cortes curtos infundidos com toxina corrosiva e fragilidade.",levels:[{pa:1,minRange:1,maxRange:2,dmg:18,appliesBurn:2,appliesVulnerable:2,summary:"18 dano \u2022 Toxina + Vuln"},{pa:1,minRange:1,maxRange:2,dmg:24,appliesBurn:3,appliesVulnerable:2,summary:"24 dano \u2022 Toxina 3t + Vuln"},{pa:1,minRange:1,maxRange:2,dmg:30,aoe:"cross",appliesBurn:2,appliesVulnerable:2,summary:"30 AoE cruz + Toxina + Vuln"}]},bomba_fumaca:{id:"bomba_fumaca",name:"V\xF3rtice de Fuma\xE7a",icon:"\u{1F4A8}",kind:"buff",element:"wind",selfCastOnly:!0,color:"#a855f7",desc:"Cobre o grupo em n\xE9voa protetora (+Escudo, +1 PM e purifica queimaduras).",levels:[{pa:1,minRange:0,maxRange:0,shield:26,aoe:"cross",cleanseBurn:!0,grantPm:1,summary:"+26 Esc cruz + 1 PM"},{pa:1,minRange:0,maxRange:0,shield:36,aoe:"cross",cleanseBurn:!0,grantPm:1,summary:"+36 Esc cruz + Purifica + 1 PM"},{pa:1,minRange:0,maxRange:0,shield:48,aoe:"cross2",cleanseBurn:!0,grantPm:2,summary:"+48 Esc AoE++ + 2 PM"}]},olho_letal:{id:"olho_letal",name:"Olho Letal",icon:"\u25C8",kind:"passive",element:"physical",isPassive:!0,color:"#c084fc",desc:"Passiva do Assassino: multiplicador brutal pelas costas e escudo sombrio.",levels:[{pa:0,minRange:0,maxRange:0,extraBackstabPct:28,turnStartShield:10,summary:"+28% Costas \u2022 +10 Esc/t"},{pa:0,minRange:0,maxRange:0,extraBackstabPct:38,turnStartShield:16,summary:"+38% Costas \u2022 +16 Esc/t"},{pa:0,minRange:0,maxRange:0,extraBackstabPct:50,turnStartShield:22,collisionBonusPct:30,summary:"+50% Costas \u2022 +22 Esc/t"}]},execucao_sombria:{id:"execucao_sombria",name:"Dan\xE7a das Sombras",icon:"\u{1F311}",kind:"dash",element:"physical",statType:"adaptive",requiresLine:!0,isUltimate:!0,color:"#c084fc",desc:"Arte Suprema do Assassino: avan\xE7a como um rel\xE2mpago sombrio e executa em cruz!",levels:[{pa:0,minRange:1,maxRange:4,dmg:46,aoe:"cross",appliesVulnerable:2,grantPm:1,summary:"46 AoE cruz + Vuln + 1 PM"},{pa:0,minRange:1,maxRange:4,dmg:54,aoe:"cross",appliesVulnerable:3,grantPm:1,summary:"54 AoE cruz + Vuln + 1 PM"},{pa:0,minRange:1,maxRange:5,dmg:64,aoe:"cross",appliesVulnerable:3,grantPm:2,summary:"64 AoE cruz + Vuln + 2 PM"}]},arpao_tatico:{id:"arpao_tatico",name:"Arp\xE3o dos C\xE9us",icon:"\u{1FA9D}",kind:"damage",element:"physical",statType:"adaptive",requiresLine:!0,color:"#38bdf8",desc:"Dispara um arp\xE3o em linha reta que PUXA o inimigo at\xE9 2 tiles na sua dire\xE7\xE3o!",levels:[{pa:2,minRange:2,maxRange:4,dmg:18,pull:2,bonusVsFlying:.2,summary:"18 dano \u2022 Alc 2\u20134 \u2022 Puxa 2!"},{pa:2,minRange:2,maxRange:4,dmg:24,pull:2,bonusVsFlying:.25,appliesVulnerable:1,summary:"24 dano \u2022 Puxa 2 + Vuln"},{pa:2,minRange:2,maxRange:5,dmg:30,pull:2,bonusVsFlying:.3,appliesVulnerable:2,summary:"30 dano \u2022 Alc 2\u20135 \u2022 Puxa 2!"}]},tiro_pistol:{id:"tiro_pistol",name:"Disparo de P\xF3lvora",icon:"\u{1F52B}",kind:"damage",element:"fire",statType:"adaptive",requiresLoS:!0,color:"#fb923c",desc:"Tiro \xE0 queima-roupa de pederneira que incendeia alvos ou detona barris.",levels:[{pa:2,minRange:1,maxRange:3,dmg:26,appliesBurn:2,summary:"26 Fogo \u2022 Alc 1\u20133 + Queima"},{pa:2,minRange:1,maxRange:3,dmg:32,appliesBurn:2,summary:"32 Fogo \u2022 Alc 1\u20133 + Queima"},{pa:2,minRange:1,maxRange:4,dmg:38,appliesBurn:3,summary:"38 Fogo \u2022 Alc 1\u20134 + Queima 3t"}]},abordagem_audaz:{id:"abordagem_audaz",name:"Abordagem Audaz",icon:"\u2693",kind:"dash",element:"physical",statType:"adaptive",requiresLine:!0,color:"#60a5fa",desc:"Avan\xE7a direto no alvo, colide com o sabre e abre guarda.",levels:[{pa:2,minRange:2,maxRange:4,dmg:34,kb:1,appliesVulnerable:2,summary:"34 dano \u2022 Dash \u2022 KB 1"},{pa:2,minRange:2,maxRange:4,dmg:42,kb:2,appliesVulnerable:2,summary:"42 dano \u2022 Dash \u2022 KB 2!"},{pa:2,minRange:2,maxRange:5,dmg:52,kb:2,appliesVulnerable:2,grantPm:1,summary:"52 dano \u2022 KB 2! + 1 PM"}]},lei_corsario:{id:"lei_corsario",name:"Lei do Cors\xE1rio",icon:"\u25C8",kind:"passive",element:"physical",isPassive:!0,color:"#38bdf8",desc:"Passiva do Cors\xE1rio: amplia dano de colis\xE3o/barris e golpes de flanco.",levels:[{pa:0,minRange:0,maxRange:0,collisionBonusPct:25,turnStartShield:10,summary:"+25% Colis\xE3o \u2022 +10 Esc/t"},{pa:0,minRange:0,maxRange:0,collisionBonusPct:40,turnStartShield:16,extraBackstabPct:12,summary:"+40% Colis\xE3o \u2022 +12% Costas"},{pa:0,minRange:0,maxRange:0,collisionBonusPct:55,turnStartShield:22,extraBackstabPct:20,summary:"+55% Colis\xE3o \u2022 +20% Costas"}]},salva_canhao:{id:"salva_canhao",name:"Rajada de Canh\xF5es",icon:"\u{1F4A3}",kind:"damage",element:"fire",statType:"adaptive",arcShot:!0,isUltimate:!0,color:"#fb923c",desc:"Arte Suprema do Cors\xE1rio: bombardeio naval em grande cruz com KB 2 explosivo!",levels:[{pa:0,minRange:1,maxRange:5,dmg:52,kb:2,aoe:"cross2",appliesBurn:2,summary:"52 Fogo AoE++ \u2022 KB 2! + Queima"},{pa:0,minRange:1,maxRange:5,dmg:64,kb:2,aoe:"cross2",appliesBurn:3,summary:"64 Fogo AoE++ \u2022 KB 2! + Queima"},{pa:0,minRange:1,maxRange:6,dmg:76,kb:2,aoe:"cross2",appliesBurn:3,summary:"76 Fogo AoE++ \u2022 KB 2! + Queima"}]},seta_ignea:{id:"seta_ignea",name:"Seta \xCDgnea",icon:"\u{1F525}",kind:"damage",element:"fire",statType:"matk",arcShot:!0,color:"#fb923c",desc:"Proj\xE9til r\xE1pido de 1 PA que incendeia inimigos e detona barris \xE0 dist\xE2ncia.",levels:[{pa:1,minRange:2,maxRange:3,dmg:16,appliesBurn:2,summary:"16 Fogo \u2022 1 PA \u2022 Alc 2\u20133"},{pa:1,minRange:2,maxRange:3,dmg:21,appliesBurn:2,summary:"21 Fogo \u2022 Alc 2\u20133 + Queima"},{pa:1,minRange:2,maxRange:4,dmg:26,appliesBurn:3,summary:"26 Fogo \u2022 Alc 2\u20134 + Queima 3t"}]},rajada_arcana:{id:"rajada_arcana",name:"Lufada Arcana",icon:"\u{1F300}",kind:"damage",element:"wind",statType:"matk",arcShot:!0,color:"#818cf8",desc:"Onda m\xE1gica em cruz que atinge inimigos agrupados com for\xE7a arcana.",levels:[{pa:2,minRange:2,maxRange:3,dmg:20,aoe:"cross",summary:"20 AoE cruz \u2022 Alc 2\u20133"},{pa:2,minRange:2,maxRange:4,dmg:26,aoe:"cross",summary:"26 AoE cruz \u2022 Alc 2\u20134"},{pa:2,minRange:2,maxRange:4,dmg:32,aoe:"cross",summary:"32 AoE cruz \u2022 Alc 2\u20134"}]},escudo_runico:{id:"escudo_runico",name:"\xC9gide R\xFAnica",icon:"\u{1F537}",kind:"buff",element:"storm",color:"#93c5fd",desc:"Conjura uma barreira m\xE1gica sobre qualquer aliado at\xE9 3 tiles.",levels:[{pa:1,minRange:0,maxRange:2,shield:22,cleanseBurn:!0,summary:"+22 Esc + Purifica \u2022 Alc 0\u20132"},{pa:1,minRange:0,maxRange:3,shield:30,cleanseBurn:!0,summary:"+30 Esc + Purifica \u2022 Alc 0\u20133"},{pa:1,minRange:0,maxRange:3,shield:38,cleanseBurn:!0,grantPm:1,summary:"+38 Esc + Purifica + 1 PM"}]},manto_arcano:{id:"manto_arcano",name:"Manto Arcano",icon:"\u25C8",kind:"passive",element:"storm",isPassive:!0,color:"#818cf8",desc:"Passiva do Mago: barreira r\xFAnica inicial e redu\xE7\xE3o de dano.",levels:[{pa:0,minRange:0,maxRange:0,turnStartShield:10,dmgReductionPct:8,summary:"+10 Esc/t \u2022 -8% dano"},{pa:0,minRange:0,maxRange:0,turnStartShield:16,dmgReductionPct:14,summary:"+16 Esc/t \u2022 -14% dano"},{pa:0,minRange:0,maxRange:0,turnStartShield:22,dmgReductionPct:20,auraHeal:6,summary:"+22 Esc \u2022 -20% \u2022 +6 HP/t"}]},relampago_cadeia:{id:"relampago_cadeia",name:"Trov\xE3o Celestial",icon:"\u26A1",kind:"damage",element:"storm",statType:"matk",arcShot:!0,color:"#93c5fd",desc:"Descarga el\xE9trica em cruz que perfura voadores e aplica Vulner\xE1vel.",levels:[{pa:2,minRange:2,maxRange:3,dmg:26,aoe:"cross",bonusVsFlying:.25,appliesVulnerable:1,summary:"26 Raio AoE (+25% Voador) + Vuln"},{pa:2,minRange:2,maxRange:4,dmg:32,aoe:"cross",bonusVsFlying:.3,appliesVulnerable:2,summary:"32 Raio AoE (+30% Voador) + Vuln"},{pa:2,minRange:2,maxRange:4,dmg:38,aoe:"cross",bonusVsFlying:.35,appliesVulnerable:2,summary:"38 Raio AoE (+35% Voador) + Vuln"}]},meteoro_cinza:{id:"meteoro_cinza",name:"Chuva \xCDgnea",icon:"\u2604",kind:"damage",element:"fire",statType:"matk",arcShot:!0,color:"#fb923c",desc:"Meteoros em cruz que queimam todos os inimigos no centro do impacto.",levels:[{pa:2,minRange:2,maxRange:3,dmg:24,aoe:"cross",appliesBurn:2,summary:"24 Fogo AoE + Queima (2t)"},{pa:2,minRange:2,maxRange:4,dmg:31,aoe:"cross",appliesBurn:2,summary:"31 Fogo AoE + Queima (2t)"},{pa:2,minRange:2,maxRange:4,dmg:38,aoe:"cross",appliesBurn:3,summary:"38 Fogo AoE + Queima (3t)"}]},teleporte_arcano:{id:"teleporte_arcano",name:"Salto Dimensional",icon:"\u2728",kind:"leap",element:"storm",color:"#a78bfa",desc:"Teleporta-se pelo espa\xE7o at\xE9 4 tiles para ganhar altura ou fugir do cerco.",levels:[{pa:1,minRange:1,maxRange:3,shield:12,summary:"Teleporta at\xE9 3 tiles + 12 Esc"},{pa:1,minRange:1,maxRange:4,shield:18,summary:"Teleporta at\xE9 4 tiles + 18 Esc"},{pa:1,minRange:1,maxRange:4,shield:24,grantPm:1,summary:"Teleporta 4 + 24 Esc + 1 PM"}]},coracao_arcano:{id:"coracao_arcano",name:"Cora\xE7\xE3o Arcano",icon:"\u25C8",kind:"passive",element:"storm",isPassive:!0,color:"#a78bfa",desc:"Passiva do Arcanista: aura anti-a\xE9rea para aliados pr\xF3ximos e escudo cont\xEDnuo.",levels:[{pa:0,minRange:0,maxRange:0,turnStartShield:14,auraVsFlyingPct:15,summary:"+14 Esc/t \u2022 +15% vs Voador"},{pa:0,minRange:0,maxRange:0,turnStartShield:20,auraVsFlyingPct:22,auraHeal:8,summary:"+20 Esc \u2022 +22% Voador \u2022 +8 HP"},{pa:0,minRange:0,maxRange:0,turnStartShield:28,auraVsFlyingPct:30,auraHeal:12,summary:"+28 Esc \u2022 +30% Voador \u2022 +12 HP"}]},cataclismo_juno:{id:"cataclismo_juno",name:"Ju\xEDzo dos C\xE9us",icon:"\u{1F329}",kind:"damage",element:"storm",statType:"matk",arcShot:!0,isUltimate:!0,color:"#a78bfa",desc:"Arte Suprema do Arcanista: tempestade massiva em grande cruz que vulnerabiliza inimigos!",levels:[{pa:0,minRange:1,maxRange:4,dmg:44,aoe:"cross2",bonusVsFlying:.3,appliesVulnerable:2,summary:"44 Raio AoE++ (+30% Voador) + Vuln"},{pa:0,minRange:1,maxRange:4,dmg:52,aoe:"cross2",bonusVsFlying:.35,appliesVulnerable:2,summary:"52 Raio AoE++ (+35% Voador) + Vuln"},{pa:0,minRange:1,maxRange:5,dmg:60,aoe:"cross2",bonusVsFlying:.4,appliesVulnerable:3,summary:"60 Raio AoE++ (+40% Voador) + Vuln"}]},barril_alquimico:{id:"barril_alquimico",name:"Plantar Barril",icon:"\u{1F6E2}",kind:"summon",element:"fire",arcShot:!0,color:"#10b981",desc:"Cria um Barril Explosivo em qualquer tile livre at\xE9 3 de alcance para armar combos!",levels:[{pa:1,minRange:1,maxRange:3,summonProp:"barrel-explosive",summary:"1 PA \u2022 Cria Barril (Alc 1\u20133)"},{pa:1,minRange:1,maxRange:4,summonProp:"barrel-explosive",summary:"1 PA \u2022 Cria Barril (Alc 1\u20134)"},{pa:1,minRange:1,maxRange:5,summonProp:"barrel-explosive",summary:"1 PA \u2022 Cria Barril (Alc 1\u20135)"}]},frasco_corrosivo:{id:"frasco_corrosivo",name:"Frasco Vol\xE1til",icon:"\u2697",kind:"damage",element:"fire",statType:"matk",arcShot:!0,color:"#34d399",desc:"Frasco explosivo de 1 PA que fragmenta em cruz, vulnerabiliza e detona barris!",levels:[{pa:1,minRange:2,maxRange:3,dmg:16,aoe:"cross",appliesVulnerable:2,appliesBurn:1,summary:"16 AoE cruz \u2022 Vuln + Queima"},{pa:1,minRange:2,maxRange:3,dmg:22,aoe:"cross",appliesVulnerable:2,appliesBurn:2,summary:"22 AoE cruz \u2022 Vuln + Queima"},{pa:1,minRange:2,maxRange:4,dmg:28,aoe:"cross",appliesVulnerable:2,appliesBurn:2,summary:"28 AoE cruz \u2022 Vuln + Queima"}]},elixir_vital:{id:"elixir_vital",name:"Elixir em Cruz",icon:"\u{1F9EA}",kind:"heal",element:"light",statType:"matk",color:"#6ee7b7",desc:"Po\xE7\xE3o vaporizada que cura em cruz, purifica queimaduras e d\xE1 +1 PM!",levels:[{pa:2,minRange:0,maxRange:3,heal:28,aoe:"cross",cleanseBurn:!0,grantPm:1,summary:"+28 HP cruz + Purifica + 1 PM"},{pa:2,minRange:0,maxRange:4,heal:38,aoe:"cross",cleanseBurn:!0,grantPm:1,summary:"+38 HP cruz + Purifica + 1 PM"},{pa:2,minRange:0,maxRange:4,heal:48,shield:18,aoe:"cross",cleanseBurn:!0,grantPm:1,summary:"+48 HP + 18 Esc cruz + 1 PM"}]},alquimia_viva:{id:"alquimia_viva",name:"Alquimia Viva",icon:"\u25C8",kind:"passive",element:"fire",isPassive:!0,color:"#10b981",desc:"Passiva do Alquimista: regenera\xE7\xE3o por aura, escudo inicial e colis\xF5es potentes.",levels:[{pa:0,minRange:0,maxRange:0,auraHeal:8,turnStartShield:12,collisionBonusPct:30,summary:"+8 HP/t \u2022 +12 Esc \u2022 +30% Colis\xE3o"},{pa:0,minRange:0,maxRange:0,auraHeal:12,turnStartShield:18,collisionBonusPct:40,summary:"+12 HP/t \u2022 +18 Esc \u2022 +40% Colis\xE3o"},{pa:0,minRange:0,maxRange:0,auraHeal:16,turnStartShield:24,collisionBonusPct:50,summary:"+16 HP/t \u2022 +24 Esc \u2022 +50% Colis\xE3o"}]},grande_transmutacao:{id:"grande_transmutacao",name:"Grande Transmuta\xE7\xE3o",icon:"\u2697",kind:"damage",element:"fire",statType:"matk",arcShot:!0,isUltimate:!0,color:"#10b981",desc:"Arte Suprema do Alquimista: explos\xE3o dourada em grande cruz que escuda aliados e queima inimigos!",levels:[{pa:0,minRange:1,maxRange:4,dmg:42,aoe:"cross2",shield:24,appliesBurn:2,summary:"42 Fogo AoE++ \u2022 +24 Esc + Queima"},{pa:0,minRange:1,maxRange:4,dmg:50,aoe:"cross2",shield:32,appliesBurn:3,summary:"50 Fogo AoE++ \u2022 +32 Esc + Queima"},{pa:0,minRange:1,maxRange:5,dmg:58,aoe:"cross2",shield:40,appliesBurn:3,summary:"58 Fogo AoE++ \u2022 +40 Esc + Queima"}]},esmagamento_sismico:{id:"esmagamento_sismico",name:"Golpe S\xEDsmico",icon:"\u{1FAA8}",kind:"damage",element:"physical",statType:"atk",color:"#cbd5e1",desc:"Pancada pesada do Golem de Pedra com alto impacto f\xEDsico.",levels:[{pa:2,minRange:1,maxRange:1,dmg:26,kb:1,appliesVulnerable:1,summary:"26 dano \u2022 KB 1"},{pa:2,minRange:1,maxRange:1,dmg:32,kb:1,appliesVulnerable:2,summary:"32 dano \u2022 KB 1"},{pa:2,minRange:1,maxRange:1,dmg:38,kb:2,appliesVulnerable:2,summary:"38 dano \u2022 KB 2!"}]},relampago_nuvem:{id:"relampago_nuvem",name:"Raio das Nuvens",icon:"\u{1F329}",kind:"damage",element:"storm",statType:"matk",arcShot:!0,color:"#60a5fa",desc:"Disparo m\xE1gico em arco que atinge em cruz \xE0 dist\xE2ncia.",levels:[{pa:2,minRange:2,maxRange:4,dmg:20,aoe:"cross",appliesVulnerable:1,summary:"20 Raio AoE cruz \u2022 Alc 2\u20134"},{pa:2,minRange:2,maxRange:5,dmg:25,aoe:"cross",appliesVulnerable:1,summary:"25 Raio AoE cruz \u2022 Alc 2\u20135"},{pa:2,minRange:2,maxRange:5,dmg:30,aoe:"cross",appliesVulnerable:2,summary:"30 Raio AoE cruz \u2022 Alc 2\u20135"}]},investida_escudo:{id:"investida_escudo",name:"Ariete Blindado",icon:"\u{1F6E1}",kind:"damage",element:"physical",statType:"atk",color:"#f87171",desc:"Avan\xE7o pesado de escudo do Sentinela Blindado.",levels:[{pa:1,minRange:1,maxRange:1,dmg:18,summary:"18 dano \u2022 1 PA"},{pa:1,minRange:1,maxRange:1,dmg:23,summary:"23 dano \u2022 1 PA"},{pa:1,minRange:1,maxRange:1,dmg:28,summary:"28 dano \u2022 1 PA"}]}};function Ai(s,e=1){let t=Math.max(1,Math.min(3,Math.floor(e||1))),a=s.levels[t-1];return{id:s.id,name:s.name,icon:s.icon,kind:s.kind,element:s.element,statType:s.statType,isPassive:!!s.isPassive,isUltimate:!!s.isUltimate,level:t,pa:a.pa,minRange:a.minRange,maxRange:a.maxRange,dmg:a.dmg,heal:a.heal,shield:a.shield,grantPm:a.grantPm,kb:a.kb,pull:a.pull,aoe:a.aoe,cleanseBurn:a.cleanseBurn,appliesVulnerable:a.appliesVulnerable,appliesBurn:a.appliesBurn,summonProp:a.summonProp,requiresLine:s.requiresLine,requiresLoS:s.requiresLoS,arcShot:s.arcShot,selfCastOnly:s.selfCastOnly,bonusVsFlying:a.bonusVsFlying,transformsTo:a.transformsTo,color:s.color,desc:s.desc,summary:a.summary}}var Uo="cronicas-de-juno-editor-draft-v1",ti="cronicas-de-juno-custom-stages-v1",tr="cronicas-de-juno-editor-selected-v1";function Wt(s){return Array.isArray(s.layers)&&s.layers.length>0}function Ie(s,e,t){return t?`${t}:${s},${e}`:`${s},${e}`}function Bn(s){let e=s.lastIndexOf(":"),a=(e>=0?s.slice(e+1):s).split(",");if(a.length!==2)return null;let n=Number(a[0]),i=Number(a[1]);return!Number.isFinite(n)||!Number.isFinite(i)?null:e>=0?{layerId:s.slice(0,e),x:n,y:i}:{x:n,y:i}}function ft(s,e){return e.elev??s.elev}function va(s,e){return(s.offsetZ??0)+(e.offsetZ??0)}function An(s,e,t,a){let n=Math.abs(t??-.075)||.075;return s-e/n+a*1e-4}function ya(s,e,t,a){let n=s.gridSize;if(e<0||t<0||e>=n||t>=n)return[];let i=`${e},${t}`,r=!!s.blockedTiles?.some(p=>p.x===e&&p.y===t);if(Wt(s)){let p=[],m=s.paintedBackdrop?.dzV;if(s.layers.forEach((u,h)=>{let b=u.tiles?.[i];if(!b)return;let f=Math.max(0,Math.round(ft(u,b))),g=va(u,b);p.push({x:e,y:t,layerId:u.id,layerName:u.name,layerIdx:h,elev:f,offsetZ:g,score:An(f,g,m,h),blocked:b.blocked===!0,terrain:b.terrain,bridge:b.bridge,stair:b.stair})}),p.length>1&&p.sort((u,h)=>u.score-h.score),p.length>0&&r){let u=p[p.length-1],b=s.layers[u.layerIdx]?.tiles?.[i];b&&b.blocked===void 0&&(u.blocked=!0)}return p}let l=(a??s.elevMap)[t]?.[e]??-1;if(l<0)return[];let d=s.paintedBackdrop,c=d?(d.elevOffsets?.[l]??0)+(d.tileHeightOffsets?.[i]??0):0;return[{x:e,y:t,layerId:"",layerName:s.floorNames?.[l]?.trim()||`Andar ${l}`,layerIdx:0,elev:l,offsetZ:c,score:An(l,c,d?.dzV,0),blocked:r}]}function Ja(s,e){let t=s.gridSize,a=[];if(Wt(s)){let n=new Set((s.blockedTiles??[]).map(o=>`${o.x},${o.y}`)),i=s.paintedBackdrop?.dzV,r=new Map;if(s.layers.forEach((o,l)=>{if(o.tiles)for(let d of Object.values(o.tiles)){let{x:c,y:p}=d;if(c<0||p<0||c>=t||p>=t)continue;let m=Math.max(0,Math.round(ft(o,d))),u=va(o,d),h={x:c,y:p,layerId:o.id,layerName:o.name,layerIdx:l,elev:m,offsetZ:u,score:An(m,u,i,l),blocked:d.blocked===!0,terrain:d.terrain,bridge:d.bridge,stair:d.stair};a.push(h);let b=`${c},${p}`,f=r.get(b);(!f||h.score>=f.score)&&r.set(b,h)}}),n.size>0)for(let o of n){let l=r.get(o);if(!l)continue;let d=s.layers[l.layerIdx]?.tiles?.[o];d&&d.blocked===void 0&&(l.blocked=!0)}return a}for(let n=0;n<t;n++)for(let i=0;i<t;i++){let r=ya(s,i,n,e);r.length>0&&a.push(r[0])}return a}function it(s,e,t,a,n){let i=ya(s,e,t,n);if(i.length===0)return null;if(a){let r=i.find(o=>o.layerId===a);if(r)return r}return i[i.length-1]}function qt(s,e,t,a,n){if(Wt(e)){let o=n||it(e,t,a)?.layerId;if(o){let p=Ie(t,a,o),m=s[p];if(m)return{key:p,prop:m}}let l=`${t},${a}`,d=s[l];if(!d)return null;if(!o)return{key:l,prop:d};let c=it(e,t,a);return c&&c.layerId===o?{key:l,prop:d}:null}let i=`${t},${a}`,r=s[i];return r?{key:i,prop:r}:null}function ar(s,e,t,a,n){let i=`${e},${t}`;if(Wt(s)){if(s.props[i]){let r=it(s,e,t);if(r){if(r.layerId!==a){let o=Ie(e,t,r.layerId);s.props[o]||(s.props[o]=s.props[i])}delete s.props[i]}}s.props[Ie(e,t,a)]=n}else s.props[i]=n}function Bi(s,e,t,a){let n=`${e},${t}`;if(Wt(s)){let i=Ie(e,t,a);if(s.props[i])return delete s.props[i],!0;if(s.props[n]){let r=it(s,e,t);if(r&&r.layerId===a)return delete s.props[n],!0}return!1}return s.props[n]?(delete s.props[n],!0):!1}function nr(s){let e=jn(s),t=new Set,a=new Map;for(let r=0;r<e.length;r++){let o=e[r],l=o.id&&o.id.trim()?o.id.trim():`layer-${r}`,d=l,c=1;for(;t.has(d);)d=`${l}-${c++}`;d!==o.id&&(a.set(o.id,d),o.id=d),t.add(d)}if(a.size>0)for(let r of s.spawns)r.layerId&&a.has(r.layerId)&&(r.layerId=a.get(r.layerId));let n={};for(let[r,o]of Object.entries(s.props??{})){let l=Bn(r);if(!l){n[r]=o;continue}if(l.layerId){let d=a.get(l.layerId)??l.layerId;n[Ie(l.x,l.y,d)]=o}else{let d=it(s,l.x,l.y);if(d?.layerId){let c=Ie(l.x,l.y,d.layerId);n[c]||(n[c]=o)}else n[r]=o}}s.props=n;for(let r of s.blockedTiles??[]){let o=it(s,r.x,r.y);if(!o?.layerId)continue;let l=e[o.layerIdx]?.tiles?.[`${r.x},${r.y}`];l&&l.blocked===void 0&&(l.blocked=!0)}let i=(r,o)=>{for(let l of r??[]){let d=it(s,l.x,l.y);if(!d?.layerId)continue;let c=e[d.layerIdx]?.tiles?.[`${l.x},${l.y}`];c&&c.terrain===void 0&&(c.terrain=o)}};i(s.waterTiles,"water"),i(s.stoneTiles,"stone"),i(s.grassTiles,"grass"),i(s.sandTiles,"sand");for(let r of s.bridges??[]){let o=it(s,r.x,r.y);if(!o?.layerId)continue;let l=e[o.layerIdx]?.tiles?.[`${r.x},${r.y}`];l&&l.bridge===void 0&&(l.bridge={axis:r.axis,style:r.style})}for(let r of s.stairs??[]){let o=it(s,r.x,r.y);if(!o?.layerId)continue;let l=e[o.layerIdx]?.tiles?.[`${r.x},${r.y}`];l&&l.stair===void 0&&(l.stair=r.dir)}}function jn(s){if(Array.isArray(s.layers)&&s.layers.length>0){for(let n of s.layers)(!n.tiles||typeof n.tiles!="object")&&(n.tiles={}),n.visible===void 0&&(n.visible=!0),n.locked===void 0&&(n.locked=!1);return s.layers}let e=s.gridSize,t=new Map;t.set(0,{});for(let n=0;n<e;n++)for(let i=0;i<e;i++){let r=s.elevMap[n]?.[i]??-1;if(r<0)continue;t.has(r)||t.set(r,{});let o=`${i},${n}`,l=s.paintedBackdrop?.tileHeightOffsets?.[o];t.get(r)[o]={x:i,y:n,...l?{offsetZ:l}:{}}}let a=Array.from(t.entries()).sort(([n],[i])=>n-i).map(([n,i])=>{let r=s.paintedBackdrop?.elevOffsets?.[n];return{id:`layer-${n}`,name:s.floorNames?.[n]?.trim()||`Layer ${n}`,elev:n,...r?{offsetZ:r}:{},visible:!0,locked:!1,tiles:i}});return s.layers=a,a}function Ln(s){jn(s).forEach((t,a)=>{let n=t.elev,i=a-n;if(t.elev=a,i!==0){for(let r of Object.values(t.tiles))if(r.elev!==void 0){let o=Math.max(0,r.elev+i);o===a?delete r.elev:r.elev=o}}}),De(s)}function De(s){let e=jn(s),t=s.gridSize,a=[],n={},i=[],r=[],o=[];for(let p=0;p<t;p++)a.push(Array(t).fill(-1)),i.push(Array(t).fill(-1)),r.push(Array(t).fill(-1/0)),o.push(Array(t).fill(void 0));let l=s.paintedBackdrop?.dzV;e.forEach((p,m)=>{for(let u of Object.values(p.tiles)){let{x:h,y:b}=u;if(h<0||b<0||h>=t||b>=t)continue;let f=Math.max(0,Math.round(ft(p,u))),g=va(p,u),v=An(f,g,l,m);if(v>=r[b][h]){r[b][h]=v,i[b][h]=f,a[b][h]=f,o[b][h]=u.blocked;let k=`${h},${b}`;Math.abs(g)>=1e-4?n[k]=g:delete n[k]}}}),s.elevMap=a,s.paintedBackdrop&&(s.paintedBackdrop.elevOffsets={},s.paintedBackdrop.tileHeightOffsets=n);let d=new Set((s.blockedTiles??[]).map(p=>`${p.x},${p.y}`)),c=[];for(let p=0;p<t;p++)for(let m=0;m<t;m++){if(a[p][m]<0)continue;let u=`${m},${p}`,h=o[p][m];(h===!0||h===void 0&&d.has(u))&&c.push({x:m,y:p})}s.blockedTiles=c}function ir(s,e,t){let a=s,n=`layer-${a}`;for(;e.some(i=>i.id===n);)a++,n=`layer-${a}-${Date.now().toString(36).slice(-3)}`;return{id:n,name:t??`Layer ${s}`,elev:s,offsetZ:0,visible:!0,locked:!1,tiles:{}}}function Qe(s){return JSON.parse(JSON.stringify(s))}function ji(s=10){let e=Math.max(4,Math.min(24,Math.floor(s))),t=[];for(let a=0;a<e;a++){let n=[];for(let i=0;i<e;i++){let r=i===0||a===0||i===e-1||a===e-1;n.push(r?-1:0)}t.push(n)}return{id:`custom-stage-${Date.now().toString(36)}`,number:99,name:"Nova Fase",subtitle:"Cen\xE1rio Customizado",theme:"morning",turnLimit:15,gridSize:e,skyBackgroundUrl:"./assets/bg/sky-clouds-juno.webp",paintedBackdrop:{imageUrl:"",imageAspect:16/9,originU:.5,originV:.25,vxU:.042,vxV:.028,vyU:-.042,vyV:.028,dzV:-.075,fitMode:"contain",floorScale:.92,floorOffsetX:0,floorOffsetY:0,floorOpacity:1,elevOffsets:{},tileHeightOffsets:{}},blockedTiles:[],elevMap:t,waterTiles:[],stoneTiles:[],grassTiles:[],sandTiles:[],stairs:[],bridges:[],walls:[],vines:[],waterfallEdges:[],props:{},spawns:[{id:"h1",name:"Cavaleiro Sagrado",lvl:1,team:"hero",role:"Guardi\xE3o \u2022 Luz",emblem:"\u{1F6E1}",emblemBg:"#0369a1",sprite:"knight",x:Math.min(e-2,2),y:Math.min(e-2,4),facing:"E",maxHp:145,maxPa:3,maxPm:4,spd:13,jump:1,flying:!1,skills:["estocada","impacto","investida_solar","bastiao"],passiveId:"baluarte_juno",ultimateId:"egide_aurora"},{id:"h2",name:"Arqueiro Real",lvl:1,team:"hero",role:"Atirador \u2022 Vento",emblem:"\u{1F3F9}",emblemBg:"#15803d",sprite:"archer",x:Math.min(e-2,2),y:Math.min(e-2,2),facing:"E",maxHp:105,maxPa:3,maxPm:4,spd:16,jump:2,flying:!1,skills:["flecha_alta","tiro_repulsor","chuva_flechas","salto_acrobatico"],passiveId:"olho_altitude",ultimateId:"tempestade_plumas"},{id:"h3",name:"Sacerdotisa",lvl:1,team:"hero",role:"Celeste \u2022 Luz",emblem:"\u271A",emblemBg:"#a16207",sprite:"priestess",x:Math.min(e-2,3),y:Math.min(e-2,3),facing:"E",maxHp:100,maxPa:3,maxPm:4,spd:14,jump:1,flying:!1,skills:["onda_solar","luz_curativa","julgamento_juno","bencao_celeste"],passiveId:"aura_celestial",ultimateId:"halito_sol"},{id:"e1",name:"Harpia Vento",lvl:1,team:"enemy",role:"Voador \u2022 Vento",emblem:"\u{1FAB6}",emblemBg:"#7e22ce",sprite:"harpy-wind",x:Math.max(1,e-3),y:Math.max(1,3),facing:"W",maxHp:82,maxPa:2,maxPm:3,spd:12,jump:2,flying:!0,skills:["garras","rajada_vento"]}]}}function Li(s){let e=[],t=[],a=s.gridSize,n=new Set((s.waterTiles??[]).map(h=>`${h.x},${h.y}`)),i=new Set((s.bridges??[]).map(h=>`${h.x},${h.y}`)),r=Wt(s),o=0,l=0,d=Ja(s);for(let h of d)h.blocked||(o++,(ya(s,h.x+1,h.y).length===0||ya(s,h.x-1,h.y).length===0||ya(s,h.x,h.y+1).length===0||ya(s,h.x,h.y-1).length===0)&&l++);let c=new Set,p=s.spawns.filter(h=>h.team==="hero"),m=s.spawns.filter(h=>h.team==="enemy");p.length===0&&e.push("Adicione pelo menos 1 her\xF3i."),m.length===0&&e.push("Adicione pelo menos 1 inimigo."),o===0&&e.push("Nenhum tile caminh\xE1vel (elev >= 0) definido.");for(let h of s.spawns){let b=`${h.x},${h.y}`,f=it(s,h.x,h.y,h.layerId);h.layerId&&r&&f&&f.layerId!==h.layerId&&t.push(`${h.name} referencia layer "${h.layerId}" ausente em (${h.x},${h.y}); usando "${f.layerName}".`);let g=Ie(h.x,h.y,r?f?.layerId:void 0);c.has(g)&&e.push(`Spawn duplicado em (${h.x},${h.y}) [${h.name}].`),c.add(g),f?f.blocked?e.push(`${h.name} est\xE1 em tile bloqueado (${h.x},${h.y}).`):(f.terrain==="water"||!f.terrain&&n.has(b))&&!f.bridge&&!i.has(b)&&!h.flying&&t.push(`${h.name} inicia dentro da \xE1gua (${h.x},${h.y}).`):e.push(`${h.name} est\xE1 em abismo (${h.x},${h.y}).`);let k=qt(s.props,s,h.x,h.y,f?.layerId)?.prop;k&&["pillar","pillar-broken","crate","barrel","barrel-explosive","boulder"].includes(k)&&e.push(`${h.name} est\xE1 sobre o prop "${k}" (${h.x},${h.y}).`)}if(p.length>0&&m.length>0){let h=p[0],b=it(s,h.x,h.y,h.layerId);if(b){let f=Ie(b.x,b.y,b.layerId),g=new Set([f]),v=[b],k=[[1,0],[-1,0],[0,1],[0,-1]];for(;v.length>0;){let I=v.shift();for(let[H,C]of k){let y=I.x+H,$=I.y+C;if(!(y<0||$<0||y>=a||$>=a))for(let D of ya(s,y,$)){if(D.blocked||Math.abs(D.elev-I.elev)>1)continue;let j=Ie(D.x,D.y,D.layerId);g.has(j)||(g.add(j),v.push(D))}}}m.filter(I=>{let H=it(s,I.x,I.y,I.layerId);return H?g.has(Ie(H.x,H.y,H.layerId)):!1}).length===0&&t.push("Nenhum inimigo \xE9 alcan\xE7\xE1vel a p\xE9 (\u0394\u22641) pelo 1\xBA her\xF3i (verifique escadas/desn\xEDveis).")}}let u=Object.values(s.props).filter(h=>h==="barrel-explosive").length;return{walkableTiles:o,ringoutEdgeTiles:l,heroCount:p.length,enemyCount:m.length,barrelCount:u,errors:e,warnings:t}}function wa(s){try{let e=JSON.parse(s);return!e||typeof e!="object"?{error:"JSON inv\xE1lido."}:typeof e.gridSize!="number"||e.gridSize<4||e.gridSize>24?{error:'Campo "gridSize" ausente ou fora do intervalo (4\u201324).'}:!Array.isArray(e.elevMap)||e.elevMap.length!==e.gridSize?{error:'Campo "elevMap" precisa ser uma matriz gridSize \xD7 gridSize.'}:Array.isArray(e.spawns)?{stage:{id:typeof e.id=="string"&&e.id.trim()?e.id.trim():`import-${Date.now().toString(36)}`,number:typeof e.number=="number"?e.number:99,name:typeof e.name=="string"&&e.name.trim()?e.name.trim():"Fase Importada",subtitle:typeof e.subtitle=="string"?e.subtitle:"Importada via JSON",theme:e.theme==="breezy"||e.theme==="sunset"?e.theme:"morning",turnLimit:typeof e.turnLimit=="number"?Math.max(5,Math.floor(e.turnLimit)):15,gridSize:Math.floor(e.gridSize),skyBackgroundUrl:typeof e.skyBackgroundUrl=="string"?e.skyBackgroundUrl:"./assets/bg/sky-clouds-juno.webp",paintedBackdrop:e.paintedBackdrop?{...e.paintedBackdrop}:void 0,blockedTiles:Array.isArray(e.blockedTiles)?e.blockedTiles:[],floorNames:e.floorNames&&typeof e.floorNames=="object"?{...e.floorNames}:{},layers:Array.isArray(e.layers)?e.layers.map(a=>{let n={};if(a.tiles&&typeof a.tiles=="object")for(let[i,r]of Object.entries(a.tiles))r&&typeof r=="object"&&(n[i]={...r});return{...a,tiles:n}}):void 0,elevMap:e.elevMap.map(a=>Array.isArray(a)?a.map(n=>typeof n=="number"?Math.floor(n):-1):[]),waterTiles:Array.isArray(e.waterTiles)?e.waterTiles:[],stoneTiles:Array.isArray(e.stoneTiles)?e.stoneTiles:[],grassTiles:Array.isArray(e.grassTiles)?e.grassTiles:[],sandTiles:Array.isArray(e.sandTiles)?e.sandTiles:[],stairs:Array.isArray(e.stairs)?e.stairs:[],bridges:Array.isArray(e.bridges)?e.bridges:[],walls:Array.isArray(e.walls)?e.walls:[],vines:Array.isArray(e.vines)?e.vines:[],waterfallEdges:Array.isArray(e.waterfallEdges)?e.waterfallEdges:[],props:e.props&&typeof e.props=="object"?{...e.props}:{},spawns:e.spawns.map(a=>({...a})),maxDeploy:typeof e.maxDeploy=="number"?Math.max(1,Math.floor(e.maxDeploy)):void 0,deployTiles:Array.isArray(e.deployTiles)?e.deployTiles.map(a=>({...a})):void 0}}:{error:'Campo "spawns" precisa ser uma lista de unidades.'}}catch(e){return{error:e instanceof Error?e.message:"Erro ao interpretar JSON."}}}function or(s){let e=Qe(s);return e.paintedBackdrop?.imageUrl?.startsWith("data:")&&(e.paintedBackdrop.imageUrl="./assets/bg/SEU_CHAO.png"),e.skyBackgroundUrl?.startsWith("data:")&&(e.skyBackgroundUrl="./assets/bg/SEU_FUNDO.jpg"),`// Cole dentro do array STAGES em src/data/stages.ts
${JSON.stringify(e,null,2)},`}function sr(s){let e=new Blob([JSON.stringify(s,null,2)],{type:"application/json"}),t=URL.createObjectURL(e),a=document.createElement("a");a.href=t,a.download=`${s.id||"fase-juno"}.json`,document.body.appendChild(a),a.click(),a.remove(),window.setTimeout(()=>URL.revokeObjectURL(t),1e3)}function Wo(s){try{return typeof localStorage>"u"?{ok:!1,error:"localStorage indispon\xEDvel."}:(localStorage.setItem(Uo,JSON.stringify(s)),{ok:!0})}catch{return{ok:!1,error:"Imagem muito grande para o localStorage (~5 MB). Exporte o JSON ou use uma imagem menor."}}}function Hn(){try{if(typeof localStorage>"u")return null;let s=localStorage.getItem(Uo);return s?wa(s).stage??null:null}catch{return null}}function rr(){try{typeof localStorage<"u"&&localStorage.removeItem(Uo)}catch{}}function Sa(){try{if(typeof localStorage>"u")return[];let s=localStorage.getItem(ti);if(!s)return[];let e=JSON.parse(s);return Array.isArray(e)?e.map(t=>wa(JSON.stringify(t)).stage).filter(t=>!!t):[]}catch{return[]}}function en(s){try{if(typeof localStorage>"u")return{ok:!1,error:"localStorage indispon\xEDvel."};let e=Sa().filter(t=>t.id!==s.id);return e.push(s),localStorage.setItem(ti,JSON.stringify(e)),{ok:!0}}catch{return{ok:!1,error:"Limite do localStorage atingido (~5 MB). Exporte o JSON ou reduza a imagem."}}}function lr(){try{typeof localStorage<"u"&&localStorage.removeItem(ti)}catch{}}function ka(s){try{typeof localStorage<"u"&&localStorage.setItem(tr,s)}catch{}}function dr(){try{return typeof localStorage>"u"?null:localStorage.getItem(tr)}catch{return null}}var cr=new Set(["pillar","pillar-broken","crate","barrel","barrel-explosive","boulder"]),Qd=new Set(["pillar","pillar-broken","boulder"]),pr=new Set(["crate","barrel","barrel-explosive"]);function da(s,e,t){return t?{x:s,y:e,layerId:t}:{x:s,y:e}}function st(s,e,t,a){return Math.abs(s-t)+Math.abs(e-a)}function Hi(s,e,t){return ya(s.stage,e,t,s.elevMap)}function gt(s,e,t,a){return it(s.stage,e,t,a,s.elevMap)}function vt(s,e){return gt(s,e.x,e.y,e.layerId)}function tn(s,e){return vt(s,e)?.elev??-1}function ca(s,e,t,a){if(e<0||t<0||e>=s.gridSize||t>=s.gridSize)return-1;if(a!==void 0&&Wt(s.stage)){let n=Hi(s,e,t).find(i=>i.layerId===a);return n?n.elev:-1}return s.elevMap[t][e]}function Rt(s,e,t,a,n){let i=Hi(s,e,t);if(i.length===0)return null;if(i.length===1)return i[0];let r=i[0],o=Math.abs(r.elev-a);for(let l=1;l<i.length;l++){let d=i[l],c=Math.abs(d.elev-a);if(c<o)r=d,o=c;else if(c===o){let p=n!==void 0&&d.layerId===n,m=n!==void 0&&r.layerId===n;(p&&!m||p===m&&d.elev<r.elev||p===m&&d.elev===r.elev&&d.score>r.score)&&(r=d)}}return r}function an(s,e,t,a){if(Wt(s.stage)){let n=gt(s,e,t,a);if(n?.bridge)return{x:e,y:t,axis:n.bridge.axis,style:n.bridge.style}}return s.stage.bridges.find(n=>n.x===e&&n.y===t)??null}function $i(s,e,t,a){let n=gt(s,e,t,a);if(!n)return"abyss";let i=n.elev;return i<0?"abyss":n.bridge||an(s,e,t,a)?"bridge":n.terrain?n.terrain:s.stage.waterTiles.some(r=>r.x===e&&r.y===t)?"water":s.stage.stoneTiles?.some(r=>r.x===e&&r.y===t)?"stone":s.stage.grassTiles?.some(r=>r.x===e&&r.y===t)?"grass":s.stage.sandTiles?.some(r=>r.x===e&&r.y===t)?"sand":i>=3?"stone":(e+t)%3===0||i===0?"grass":"sand"}function tt(s,e,t,a){return qt(s.props,s.stage,e,t,a)?.prop??null}function Yo(s,e,t,a){let n=gt(s,e,t,a);return n?n.blocked:!!s.stage.blockedTiles?.some(i=>i.x===e&&i.y===t)}function Xo(s,e,t,a){if(Yo(s,e,t,a))return!0;let n=tt(s,e,t,a);return n!==null&&cr.has(n)}function qe(s,e,t,a){let n=s.units.filter(o=>o.alive&&!o.falling&&o.x===e&&o.y===t);if(n.length===0)return null;if(a!==void 0&&Wt(s.stage))return n.find(o=>vt(s,o)?.layerId===a)??null;if(n.length===1)return n[0];let i=n[0],r=vt(s,i)?.score??-1/0;for(let o=1;o<n.length;o++){let l=vt(s,n[o])?.score??-1/0;l>=r&&(i=n[o],r=l)}return i}function Di(s,e){return s.units.find(t=>t.id===e)??null}function nn(s){let e=s.turnOrder[s.activeIdx];return s.units.find(t=>t.id===e)??null}function Ta(s,e,t=Ce){let a=t[e];if(!a)return null;let n=s.skillLevels[e]??(a.isUltimate||s.team==="enemy"?1:0);return n<=0?null:Ai(a,n)}function _a(s,e=Ce){let t=Array.isArray(s.equippedPassives)?s.equippedPassives:s.passiveId?[s.passiveId]:[],a=[],n=new Set;for(let i of t){if(!i||n.has(i))continue;n.add(i);let r=s.skillLevels[i]??0;if(r<=0)continue;let o=e[i];if(!o)continue;let l=o.levels[Math.max(0,Math.min(2,r-1))];a.push({id:i,def:o,spec:l})}return a}function Ma(s,e){if(!e.kb||e.kb<=0)return 0;let t=e.maxRange<=1||e.kind==="dash";return e.kb+(t?s.kbBonus??0:0)}function qi(s,e){if(e<=0)return 0;let t=Math.floor((s.matk??0)*.2),a=1+(s.healBonusPct??0)/100;return Math.max(1,Math.round((e+t)*a))}function Ko(s,e,t="E"){return s===0&&e===0?t:Math.abs(s)>=Math.abs(e)?s>=0?"E":"W":e>=0?"S":"N"}function Jd(s){switch(s){case"N":return{x:0,y:-1};case"S":return{x:0,y:1};case"E":return{x:1,y:0};case"W":return{x:-1,y:0}}}function Xt(s,e,t,a){let n=t-s,i=a-e;return Math.abs(n)>=Math.abs(i)?{x:n>=0?1:-1,y:0}:{x:0,y:i>=0?1:-1}}function Zo(s,e,t){let a=Jd(t),n=s.x-e.x,i=s.y-e.y,r=n*a.x+i*a.y;return r<0?Math.abs(n*a.y-i*a.x)<=Math.abs(r)?{tag:"backstab",bonusPct:30}:{tag:"flank",bonusPct:15}:r===0&&(n!==0||i!==0)?{tag:"flank",bonusPct:15}:{tag:"frontal",bonusPct:0}}function $n(s,e){let t=vt(s,e);if(!t)return[];let a=t.layerId||void 0,n=Ie(e.x,e.y,a),i=new Map([[n,0]]),r=[{x:e.x,y:e.y,layerId:a,elev:t.elev,cost:0,path:[da(e.x,e.y,a)]}],o=[],l=[[1,0],[-1,0],[0,1],[0,-1]];for(;r.length>0;){r.sort((c,p)=>c.cost-p.cost);let d=r.shift();d.cost>0&&o.push(d);for(let[c,p]of l){let m=d.x+c,u=d.y+p,h=Hi(s,m,u);if(h.length!==0)for(let b of h){let f=b.layerId||void 0;if(Xo(s,m,u,f))continue;let g=qe(s,m,u,f);if(g&&g.team!==e.team||Math.abs(b.elev-d.elev)>e.jump)continue;let v=$i(s,m,u,f),k=!e.flying&&v==="water"?2:1,T=d.cost+k;if(T>e.pm)continue;let I=Ie(m,u,f),H=i.get(I);H!==void 0&&H<=T||(i.set(I,T),r.push({x:m,y:u,layerId:f,elev:b.elev,cost:T,path:[...d.path,da(m,u,f)]}))}}}return o.filter(d=>!qe(s,d.x,d.y,d.layerId))}function Qo(s,e,t){let a=Math.max(Math.abs(t.x-e.x),Math.abs(t.y-e.y));if(a<=1)return!0;let n=ca(s,e.x,e.y,e.layerId),i=ca(s,t.x,t.y,t.layerId);for(let r=1;r<a;r++){let o=r/a,l=Math.round(e.x+(t.x-e.x)*o),d=Math.round(e.y+(t.y-e.y)*o);if(l===e.x&&d===e.y||l===t.x&&d===t.y)continue;let c=Hi(s,l,d);for(let p of c){let m=p.layerId||void 0,u=tt(s,l,d,m);if((p.blocked||u&&Qd.has(u))&&p.elev+1>=Math.max(n,i))return!1}}return!0}function ec(s,e,t){if(t.maxRange<=1||t.kind==="heal"||t.kind==="buff"||t.kind==="leap")return t.maxRange;let a=tn(s,e),n=0;if(t.arcShot&&a>=3&&(n+=1),t.arcShot&&a>=2)for(let{spec:i}of _a(e))i.extraRangeHigh&&(n+=i.extraRangeHigh);return t.maxRange+Math.min(1,n)}function Ea(s,e,t){let a=vt(s,e),n=a?.layerId||void 0,i=a?.elev??-1;if(t.selfCastOnly||t.minRange===0&&t.maxRange===0)return[da(e.x,e.y,n)];let r=ec(s,e,t),o=[],l=Ja(s.stage,s.elevMap);for(let d of l){let{x:c,y:p}=d,m=d.layerId||void 0,u=st(e.x,e.y,c,p);if(!(u<t.minRange||u>r)){if(t.requiresLine){if(c!==e.x&&p!==e.y)continue;let h=Xt(e.x,e.y,c,p),b=!1;for(let f=1;f<u;f++){let g=e.x+h.x*f,v=e.y+h.y*f,k=Rt(s,g,v,i,n),T=k?.layerId||void 0;if(!k||Xo(s,g,v,T)||qe(s,g,v,T)){b=!0;break}}if(b)continue}(t.kind==="leap"||t.kind==="summon")&&(qe(s,c,p,m)||Xo(s,c,p,m)||t.kind==="summon"&&tt(s,c,p,m)||t.kind==="leap"&&Math.abs(d.elev-i)>2)||t.requiresLoS&&!Qo(s,da(e.x,e.y,n),da(c,p,m))||o.push(da(c,p,m))}}return o}function ai(s,e,t){let a=gt(s,t.x,t.y,t.layerId),n=da(t.x,t.y,(a?.layerId??t.layerId)||void 0);if(e.aoe==="global")return Ja(s.stage,s.elevMap).map(i=>da(i.x,i.y,i.layerId||void 0));if(e.aoe==="cross2"){let i=[],r=new Set,o=Ja(s.stage,s.elevMap);for(let l of o)if(st(t.x,t.y,l.x,l.y)<=2){let d=l.layerId||void 0,c=Ie(l.x,l.y,d);r.has(c)||(r.add(c),i.push(da(l.x,l.y,d)))}return i}if(e.aoe==="cross"){let i=a?.elev??0,r=a?[n]:[],o=[[1,0],[-1,0],[0,1],[0,-1]];for(let[l,d]of o){let c=Rt(s,t.x+l,t.y+d,i,n.layerId);c&&r.push(da(c.x,c.y,c.layerId||void 0))}return r}return[n]}function on(s,e){return[{x:e.x+1,y:e.y},{x:e.x-1,y:e.y},{x:e.x,y:e.y+1},{x:e.x,y:e.y-1}].filter(t=>t.x>=0&&t.y>=0&&t.x<s.gridSize&&t.y<s.gridSize)}function ur(s){return s.statType?s.statType:s.arcShot&&s.element==="wind"?"rangedAtk":s.element==="physical"?"atk":"matk"}function tc(s,e){let t=ur(e);if(t==="atk")return s.atk??0;if(t==="rangedAtk")return s.rangedAtk??0;if(t==="adaptive")return Math.max(s.atk??0,s.matk??0,s.rangedAtk??0);if(t==="hybrid"){let a=s.atk??0,n=s.matk??0;return Math.round(Math.max(a,n)*.7+Math.min(a,n)*.3)}return s.matk??0}function ac(s,e){let t=ur(e);return t==="matk"?s.mdef??0:t==="hybrid"||t==="adaptive"&&e.element!=="physical"?Math.round(((s.def??0)+(s.mdef??0))/2):s.def??0}function nc(s,e){return!e||s==="physical"||e==="physical"?0:s==="light"&&e==="dark"||s==="dark"&&e==="light"||s==="water"&&e==="fire"||s==="fire"&&e==="nature"||s==="nature"&&e==="water"?25:s==="fire"&&e==="water"||s==="nature"&&e==="fire"||s==="water"&&e==="nature"?-15:0}function sn(s,e,t,a,n={x:e.x,y:e.y,layerId:vt(s,e)?.layerId||void 0}){let i=a.dmg??0,r=tc(e,a),o=ac(t,a),l=Math.round(r*.4)-Math.round(o*.35),d=Math.max(8,i+l),c=ca(s,n.x,n.y,n.layerId),p=tn(s,t),m=c-p,u=m>0?Math.min(30,m*15):m<0?-10:0,h=_a(e);if(m>0){for(let{spec:B}of h)B.extraElevPct&&(u+=B.extraElevPct);e.highGroundBonusPct&&(u+=e.highGroundBonusPct)}let b=Zo(n,{x:t.x,y:t.y},t.facing),f=b.bonusPct;if(b.tag==="backstab"){for(let{spec:B}of h)B.extraBackstabPct&&(f+=B.extraBackstabPct);e.backstabBonusPct&&(f+=e.backstabBonusPct)}let g=0;if(e.druidForm==="wolf"||e.druidForm==="bear")for(let{spec:B}of h)B.beastBonusDmgPct&&(g+=B.beastBonusDmgPct);let v=a.element==="light",k=!v&&a.bonusVsFlying&&t.flying?Math.round(a.bonusVsFlying*100):0;if(t.flying&&!v){e.vsFlyingBonusPct&&(k+=e.vsFlyingBonusPct);let B=0;for(let P of s.units)if(!(!P.alive||P.falling||P.team!==e.team)&&!(st(P.x,P.y,e.x,e.y)>2))for(let{spec:L}of _a(P))L.auraVsFlyingPct&&L.auraVsFlyingPct>B&&(B=L.auraVsFlyingPct);k+=B}let T=nc(a.element,t.element),I=(a.element!=="physical"?e.elemDmgPct??0:0)+T,H=t.statuses.vulnerable>0?25:0,C=1+(u+f+k+H+g+I)/100,y=0;for(let{spec:B}of _a(t))B.dmgReductionPct&&(y+=B.dmgReductionPct);let $=Math.min(60,y),D=$>0?1-$/100:1;return{dmg:Math.max(6,Math.round(d*C*D)),elevModPct:u,facingTag:b.tag,facingModPct:f,lightBonus:T>0||k>0}}function Yt(s,e,t,a,n,i=!1){let r=Xt(e.x,e.y,t.x,t.y),o=i?{x:-r.x,y:-r.y}:r,l=vt(s,t),d=l?.layerId||void 0,c=t.x,p=t.y,m=d,u=l?.elev??ca(s,t.x,t.y),h=u,b=Math.max(0,a-(t.kbResist??0)),f=n?.collisionBonusPct??0;if(n)for(let{spec:H}of _a(n))H.collisionBonusPct&&(f+=H.collisionBonusPct);let g=f>0?1+f/100:1,v=Math.min(80,Math.max(0,t.collisionDmgRedPct??0)),k=Math.max(4,Math.round(14*g*(1-v/100)));for(let H=1;H<=b;H++){let C=c+o.x,y=p+o.y;if(i&&C===e.x&&y===e.y)break;let $=Rt(s,C,y,u,m);if(!$)return{targetId:t.id,from:{x:t.x,y:t.y,layerId:d},to:{x:C,y},destElev:-1,outcome:"ringout",collisionDmg:0,fallDmg:0};let D=$.layerId||void 0,j=$.elev,B=qe(s,C,y,D),P=tt(s,C,y,D);if(P==="barrel-explosive")return{targetId:t.id,from:{x:t.x,y:t.y,layerId:d},to:{x:C,y,layerId:D},destElev:j,outcome:"barrel-boom",propType:P,collisionDmg:k,fallDmg:0};if(B&&B.id!==t.id)return{targetId:t.id,from:{x:t.x,y:t.y,layerId:d},to:{x:C,y,layerId:D},destElev:j,outcome:"collision-unit",blockerId:B.id,collisionDmg:k,fallDmg:0};if(P&&cr.has(P)||$.blocked)return{targetId:t.id,from:{x:t.x,y:t.y,layerId:d},to:{x:C,y,layerId:D},destElev:j,outcome:"collision-prop",propType:P??void 0,collisionDmg:k,fallDmg:0};c=C,p=y,m=D,u=j}let T=u,I=h-T;return I>=2?{targetId:t.id,from:{x:t.x,y:t.y,layerId:d},to:{x:c,y:p,layerId:m},destElev:T,outcome:"fall-drop",collisionDmg:0,fallDmg:I*10}:{targetId:t.id,from:{x:t.x,y:t.y,layerId:d},to:{x:c,y:p,layerId:m},destElev:T,outcome:"slide",collisionDmg:0,fallDmg:0}}function ic(s,e){let t=new Set,a=[],n=new Set,i=[],r=new Map,o=[...e];for(;o.length>0;){let l=o.shift(),d=gt(s,l.x,l.y,l.layerId),c={x:l.x,y:l.y,layerId:(d?.layerId??l.layerId)||void 0},p=Ie(c.x,c.y,c.layerId);if(t.has(p)||tt(s,c.x,c.y,c.layerId)!=="barrel-explosive")continue;t.add(p),a.push(c);let m=[c];for(let u of on(s,c)){let h=Rt(s,u.x,u.y,d?.elev??0,c.layerId);h&&m.push({x:h.x,y:h.y,layerId:h.layerId||void 0})}for(let u of m){let h=Ie(u.x,u.y,u.layerId);n.has(h)||(n.add(h),i.push(u)),tt(s,u.x,u.y,u.layerId)==="barrel-explosive"&&!t.has(h)&&o.push(u);let f=qe(s,u.x,u.y,u.layerId);if(f){let g=r.get(f.id);g?g.dmg+=28:r.set(f.id,{unitId:f.id,dmg:28,at:{x:f.x,y:f.y,layerId:f.layerId}})}}}return{chainBarrelTiles:a,chainBlastTiles:i,chainHitTargets:Array.from(r.values())}}function Oi(s,e,t,a){let i=Ea(s,e,t).some(k=>k.x===a.x&&k.y===a.y&&(!a.layerId||k.layerId===a.layerId)),r=ai(s,t,a);if(!i)return{valid:!1,reason:"Fora de alcance",affectedTiles:[],elevModPct:0,facingTag:"frontal",facingModPct:0,lightBonus:!1,knockbacks:[],triggersBarrel:!1};if(e.pa<t.pa&&!t.isUltimate)return{valid:!1,reason:"PA insuficiente",affectedTiles:r,elevModPct:0,facingTag:"frontal",facingModPct:0,lightBonus:!1,knockbacks:[],triggersBarrel:!1};if(t.isUltimate&&s.fury<100)return{valid:!1,reason:"F\xFAria insuficiente",affectedTiles:r,elevModPct:0,facingTag:"frontal",facingModPct:0,lightBonus:!1,knockbacks:[],triggersBarrel:!1};let o=vt(s,e),l=o?.layerId||void 0,d=t.kind==="dash"?(()=>{let k=a.x-Xt(e.x,e.y,a.x,a.y).x,T=a.y-Xt(e.x,e.y,a.x,a.y).y,I=Rt(s,k,T,o?.elev??0,l);return{x:k,y:T,layerId:I?.layerId||void 0}})():{x:e.x,y:e.y,layerId:l},c=qe(s,a.x,a.y,a.layerId),p=r.filter(k=>tt(s,k.x,k.y,k.layerId)==="barrel-explosive"),m=[],u=Ma(e,t);if(u>0||t.pull&&t.pull>0)for(let k of r){let T=qe(s,k.x,k.y,k.layerId);!T||T.id===e.id||T.team===e.team||(u>0?m.push(Yt(s,d,T,u,e,!1)):t.pull&&t.pull>0&&m.push(Yt(s,d,T,t.pull,e,!0)))}let h=m.filter(k=>k.outcome==="barrel-boom").map(k=>k.to),b=[...p,...h],f=b.length>0?ic(s,b):null,g=p.length>0||h.length>0,v=f?{chainBarrelTiles:f.chainBarrelTiles,chainBlastTiles:f.chainBlastTiles,chainHitTargets:f.chainHitTargets}:{};if(t.kind==="damage"||t.kind==="dash"){if(t.isUltimate&&t.selfCastOnly)return{valid:!0,affectedTiles:r,dmg:t.dmg,shield:t.shield,elevModPct:0,facingTag:"frontal",facingModPct:0,lightBonus:!!t.bonusVsFlying,knockbacks:m,triggersBarrel:g,...v};if(c&&c.team!==e.team){let k=sn(s,e,c,t,d);return{valid:!0,affectedTiles:r,dmg:k.dmg,elevModPct:k.elevModPct,facingTag:k.facingTag,facingModPct:k.facingModPct,lightBonus:k.lightBonus,knockbacks:m,triggersBarrel:g,...v}}return{valid:g||r.some(k=>{let T=qe(s,k.x,k.y,k.layerId);return T!==null&&T.team!==e.team})||r.some(k=>{let T=tt(s,k.x,k.y,k.layerId);return T==="crate"||T==="barrel"}),affectedTiles:r,dmg:t.dmg,elevModPct:0,facingTag:"frontal",facingModPct:0,lightBonus:!1,knockbacks:m,triggersBarrel:g,...v}}if(t.kind==="heal"||t.kind==="buff")return{valid:t.selfCastOnly||c!==null&&c.team===e.team,affectedTiles:r,heal:t.heal?qi(e,t.heal):void 0,shield:t.shield,elevModPct:0,facingTag:"frontal",facingModPct:0,lightBonus:!1,knockbacks:[],triggersBarrel:!1};if(t.kind==="transform")return e.transformedThisTurn?{valid:!1,reason:"J\xE1 se transformou neste turno",affectedTiles:[],elevModPct:0,facingTag:"frontal",facingModPct:0,lightBonus:!1,knockbacks:[],triggersBarrel:!1}:{valid:!0,affectedTiles:[r[0]??a],heal:t.heal,shield:t.shield,elevModPct:0,facingTag:"frontal",facingModPct:0,lightBonus:!1,knockbacks:[],triggersBarrel:!1};if(t.kind==="summon"){let k=qe(s,a.x,a.y,a.layerId),T=tt(s,a.x,a.y,a.layerId);return{valid:!k&&!T,reason:k||T?"Tile ocupado":void 0,affectedTiles:[a],elevModPct:0,facingTag:"frontal",facingModPct:0,lightBonus:!1,knockbacks:[],triggersBarrel:!1}}return{valid:!0,affectedTiles:[r[0]??a],elevModPct:0,facingTag:"frontal",facingModPct:0,lightBonus:!1,knockbacks:[],triggersBarrel:!1}}var bt={h1:"swordsman",h2:"archer_novice",h3:"acolyte",h4:"thief",h5:"mage"},Ze={swordsman:{id:"swordsman",heroId:"h1",tier:1,name:"Espadachim",shortName:"Espadachim",role:"Recruta \u2022 A\xE7o",emblem:"\u2694",emblemBg:"#1e40af",sprite:"swordsman",portrait:"swordsman",tagline:"Vers\xE1til e corajoso. Espada curta, broquel e golpes de empurr\xE3o.",bonusHp:0,bonusPm:0,bonusSpd:0,bonusJump:0,skills:["estocada","impacto"],passiveId:void 0,ultimateId:void 0,evolvesTo:["knight","templar"],recommendedStats:["str","vit"],statSynergyNote:"FOR eleva ATK/Colis\xE3o; VIT refor\xE7a HP e defesa de linha de frente.",accent:"#60a5fa"},knight:{id:"knight",heroId:"h1",tier:2,name:"Cavaleiro Sagrado",shortName:"Cavaleiro",role:"Guardi\xE3o \u2022 Lan\xE7a & Luz",emblem:"\u{1F6E1}",emblemBg:"#0369a1",sprite:"knight",portrait:"knight",tagline:"Vanguarda m\xF3vel de armadura alada. Alcance, investidas e Ring-Outs precisos.",bonusHp:28,bonusPm:1,bonusSpd:1,bonusJump:0,skills:["lanca_celeste","investida_solar","golpe_alado"],passiveId:"voto_cavaleiro",ultimateId:"egide_aurora",parentClassId:"swordsman",recommendedStats:["str","vit","int"],statSynergyNote:"Golpes h\xEDbridos de Luz usam 70% do maior ATK/MATK.",accent:"#38bdf8"},templar:{id:"templar",heroId:"h1",tier:2,name:"Templ\xE1rio",shortName:"Templ\xE1rio",role:"Paladino \u2022 \xC9gide Solar",emblem:"\u26E8",emblemBg:"#991b1b",sprite:"templar",portrait:"templar",tagline:"Basti\xE3o dourado com escudo-torre. Protege o esquadr\xE3o e consagra o terreno.",bonusHp:46,bonusPm:0,bonusSpd:0,bonusJump:0,skills:["escudo_juizo","consagracao","protecao_real"],passiveId:"egide_divina",ultimateId:"juizo_egide",parentClassId:"swordsman",recommendedStats:["vit","str","int"],statSynergyNote:"VIT maximiza HP/DEF; skills solares usam 70% do maior ATK/MATK.",accent:"#f59e0b"},archer_novice:{id:"archer_novice",heroId:"h2",tier:1,name:"Arqueiro",shortName:"Arqueiro",role:"Recruta \u2022 Arco",emblem:"\u{1F3F9}",emblemBg:"#166534",sprite:"archer-novice",portrait:"archer-novice",tagline:"Atirador \xE1gil com arco de ca\xE7a simples e bom controle de dist\xE2ncia.",bonusHp:0,bonusPm:0,bonusSpd:0,bonusJump:0,skills:["flecha_alta"],passiveId:"olho_altitude",ultimateId:void 0,evolvesTo:["hunter","druid"],recommendedStats:["dex","agi","luk"],statSynergyNote:"DES escala DIST e Cr\xEDtico; se evoluir para Druida, 75% de DIST vira ATK e MATK.",accent:"#4ade80"},hunter:{id:"hunter",heroId:"h2",tier:2,name:"Ca\xE7ador Real",shortName:"Ca\xE7ador",role:"Atirador \u2022 Vento",emblem:"\u{1F3F9}",emblemBg:"#15803d",sprite:"archer",portrait:"archer",tagline:"Mestre da altitude e de disparos perfurantes com grande mobilidade vertical.",bonusHp:18,bonusPm:0,bonusSpd:2,bonusJump:0,skills:["chuva_flechas","tiro_perfurante","marca_cacador"],passiveId:"mira_vento",ultimateId:"tempestade_plumas",parentClassId:"archer_novice",recommendedStats:["dex","agi","luk"],statSynergyNote:"Disparos escalam 100% com DIST (DES) e b\xF4nus de terreno alto.",accent:"#86efac"},druid:{id:"druid",heroId:"h2",tier:2,name:"Druida",shortName:"Druida",role:"Xam\xE3 \u2022 Metamorfose",emblem:"\u{1F43A}",emblemBg:"#065f46",sprite:"druid",portrait:"druid",tagline:"Alterna livremente entre Forma Humana, Lobo Espiritual e Urso Guardi\xE3o!",bonusHp:32,bonusPm:0,bonusSpd:1,bonusJump:0,skills:["forma_lobo","forma_urso","espinhos_juno"],passiveId:"instinto_selvagem",ultimateId:"furia_fauna",parentClassId:"archer_novice",recommendedStats:["dex","int","str"],statSynergyNote:"Sintonia Selvagem: converte 75% de DIST (DES/Arco) em ATK e MATK; Feras usam o maior stat!",accent:"#34d399"},acolyte:{id:"acolyte",heroId:"h3",tier:1,name:"Novi\xE7a",shortName:"Novi\xE7a",role:"Recruta \u2022 F\xE9",emblem:"\u271A",emblemBg:"#0284c7",sprite:"acolyte",portrait:"acolyte",tagline:"Devota de luz simples que sustenta a equipe com curas e ondas sagradas.",bonusHp:0,bonusPm:0,bonusSpd:0,bonusJump:0,skills:["luz_curativa","onda_solar"],passiveId:void 0,ultimateId:void 0,evolvesTo:["priestess","monk"],recommendedStats:["int","vit"],statSynergyNote:"INT amplia curas e Luz; se evoluir para Monge, 75% de MATK converte em ATK.",accent:"#7dd3fc"},priestess:{id:"priestess",heroId:"h3",tier:2,name:"Sacerdotisa",shortName:"Sacerdotisa",role:"Celeste \u2022 Luz",emblem:"\u2726",emblemBg:"#a16207",sprite:"priestess",portrait:"priestess",tagline:"Or\xE1culo de Juno. Cura global, purifica\xE7\xE3o e feixes sagrados contra Harpias.",bonusHp:20,bonusPm:0,bonusSpd:1,bonusJump:0,skills:["julgamento_juno","prece_aurora","chama_sacra"],passiveId:"graca_juno",ultimateId:"halito_sol",parentClassId:"acolyte",recommendedStats:["int","vit","luk"],statSynergyNote:"INT potencializa todas as curas, feixes sagrados e dano elemental.",accent:"#fde047"},monk:{id:"monk",heroId:"h3",tier:2,name:"Monge Sagrado",shortName:"Monge",role:"Punho Sagrado \u2022 Combo",emblem:"\u270A",emblemBg:"#b45309",sprite:"monk",portrait:"monk",tagline:"Artista marcial veloz que atravessa o mapa e arremessa inimigos com palmas de luz.",bonusHp:38,bonusPm:1,bonusSpd:3,bonusJump:0,skills:["punho_vendaval","palma_espiritual","passo_relampago"],passiveId:"punho_zen",ultimateId:"cem_sois",parentClassId:"acolyte",recommendedStats:["str","int","agi"],statSynergyNote:"Ki Devoto: converte 75% de MATK (INT) em ATK; Punhos e Palmas escalam pelo maior stat!",accent:"#fb923c"},thief:{id:"thief",heroId:"h4",tier:1,name:"Gatuno",shortName:"Gatuno",role:"Recruta \u2022 Emboscada",emblem:"\u{1F5E1}",emblemBg:"#0f766e",sprite:"thief",portrait:"thief",tagline:"Batedor \xE1gil com salto alto, esquiva natural e adagas duplas fatais pelas costas.",bonusHp:0,bonusPm:0,bonusSpd:0,bonusJump:0,skills:["golpe_sombra"],passiveId:"instinto_ladino",ultimateId:void 0,evolvesTo:["assassin","corsair"],recommendedStats:["agi","dex","str"],statSynergyNote:"Dual Wield liberado; golpes usam o maior entre ATK/DIST (50% de DIST soma em ATK).",accent:"#2dd4bf"},assassin:{id:"assassin",heroId:"h4",tier:2,name:"Assassino",shortName:"Assassino",role:"Sombra \u2022 Cr\xEDtico & Veneno",emblem:"\u{1F977}",emblemBg:"#581c87",sprite:"assassin",portrait:"assassin",tagline:"Executa alvos isolados com l\xE2minas t\xF3xicas, fuma\xE7a t\xE1tica e b\xF4nus extremo nas costas.",bonusHp:16,bonusPm:1,bonusSpd:2,bonusJump:0,skills:["ataque_duplo","laminas_venenosas","bomba_fumaca"],passiveId:"olho_letal",ultimateId:"execucao_sombria",parentClassId:"thief",recommendedStats:["agi","str","luk"],statSynergyNote:"Skills Adaptativas aproveitam tanto FOR quanto DES + acertos cr\xEDticos pelas costas.",accent:"#c084fc"},corsair:{id:"corsair",heroId:"h4",tier:2,name:"Cors\xE1rio",shortName:"Cors\xE1rio",role:"Duelista \u2022 Arp\xE3o & P\xF3lvora",emblem:"\u2693",emblemBg:"#1e3a8a",sprite:"corsair",portrait:"corsair",tagline:"Usa Arp\xE3o dos C\xE9us para puxar Harpias da borda direto para barris explosivos e abismos!",bonusHp:28,bonusPm:0,bonusSpd:1,bonusJump:0,skills:["arpao_tatico","tiro_pistol","abordagem_audaz"],passiveId:"lei_corsario",ultimateId:"salva_canhao",parentClassId:"thief",recommendedStats:["str","dex","agi"],statSynergyNote:"Combina Pux\xE3o (Arp\xE3o) e Empurr\xE3o com escalamento Adaptativo de ATK/DIST.",accent:"#38bdf8"},mage:{id:"mage",heroId:"h5",tier:1,name:"Mago",shortName:"Mago",role:"Recruta \u2022 Arcano",emblem:"\u{1F52E}",emblemBg:"#3730a3",sprite:"mage",portrait:"mage",tagline:"Conjurador elemental de longo alcance com chamas cont\xEDnuas e rajadas que empurram.",bonusHp:0,bonusPm:0,bonusSpd:0,bonusJump:0,skills:["seta_ignea","escudo_runico"],passiveId:void 0,ultimateId:void 0,evolvesTo:["wizard","alchemist"],recommendedStats:["int","vit","luk"],statSynergyNote:"Todo arsenal escala 100% com INT (MATK) e Dano Elemental.",accent:"#818cf8"},wizard:{id:"wizard",heroId:"h5",tier:2,name:"Arcanista",shortName:"Arcanista",role:"Gr\xE3o-Mago \u2022 Trov\xE3o & Fogo",emblem:"\u26A1",emblemBg:"#4c1d95",sprite:"wizard",portrait:"wizard",tagline:"Devasta forma\xE7\xF5es inteiras com raios anti-a\xE9reos, meteoros e teleporte arcano.",bonusHp:16,bonusPm:0,bonusSpd:2,bonusJump:0,skills:["relampago_cadeia","meteoro_cinza","teleporte_arcano"],passiveId:"coracao_arcano",ultimateId:"cataclismo_juno",parentClassId:"mage",recommendedStats:["int","luk","vit"],statSynergyNote:"INT potencializa dano em \xE1rea, Cr\xEDtico m\xE1gico com SOR e b\xF4nus elemental.",accent:"#a78bfa"},alchemist:{id:"alchemist",heroId:"h5",tier:2,name:"Alquimista",shortName:"Alquimista",role:"Engenheiro \u2022 Barris & Elixires",emblem:"\u2697",emblemBg:"#065f46",sprite:"alchemist",portrait:"alchemist",tagline:"Planta Barris Explosivos no meio da arena para combos letais com toda a equipe!",bonusHp:26,bonusPm:0,bonusSpd:1,bonusJump:0,skills:["barril_alquimico","frasco_corrosivo","elixir_vital"],passiveId:"alquimia_viva",ultimateId:"grande_transmutacao",parentClassId:"mage",recommendedStats:["int","vit","dex"],statSynergyNote:"Frascos e Elixires escalam com MATK (INT); cria barris em qualquer tile vazio.",accent:"#10b981"}};function rn(s,e){if(e&&Ze[e]&&Ze[e].heroId===s)return Ze[e];let t=bt[s]??"swordsman";return Ze[t]}function Jo(s){let e=Ze[bt[s]??"swordsman"],[t,a]=e.evolvesTo;return[Ze[t],Ze[a]]}var oc={common:1,uncommon:1.15,rare:1.3,epic:1.5},sc={common:0,uncommon:1,rare:1,epic:2},pa={common:"Comum",uncommon:"Incomum",rare:"Raro",epic:"\xC9pico"},At={common:"#cbd5e1",uncommon:"#4ade80",rare:"#60a5fa",epic:"#c084fc"},rc=new Set(["swordsman","knight","hunter","monk","thief","assassin","corsair"]);function _i(s){return rc.has(s)}var Ot={espada_curta:{id:"espada_curta",name:"Espada Curta de Ferro",icon:"\u2694",kind:"weapon1h",slot:"mainHand",allowedClasses:["swordsman","knight","templar"],desc:"L\xE2mina equilibrada padr\xE3o da guarda de Juno.",price:70,baseStats:{atk:3,def:1}},sabre_vento:{id:"sabre_vento",name:"Sabre dos Ventos",icon:"\u{1F5E1}",kind:"weapon1h",slot:"mainHand",allowedClasses:["swordsman","knight","hunter","monk","thief","corsair"],desc:"Sabre leve e balanceado para combate \xE1gil.",price:115,baseStats:{atk:3,spd:1},specialStats:{evasionPct:2}},adaga_falcao:{id:"adaga_falcao",name:"Adaga do Falc\xE3o",icon:"\u{1F52A}",kind:"weapon1h",slot:"mainHand",allowedClasses:["swordsman","knight","hunter","monk","thief","assassin","corsair"],desc:"L\xE2mina leve para m\xE3o secund\xE1ria e ataques precisos.",price:120,baseStats:{atk:2,rangedAtk:2},specialStats:{critPct:3}},adaga_sombra:{id:"adaga_sombra",name:"Adaga das Sombras",icon:"\u{1F5E1}",kind:"weapon1h",slot:"mainHand",allowedClasses:["thief","assassin","corsair"],desc:"L\xE2mina escura de batedor (+3 ATK, +2 DIST e +2% Cr\xEDtico).",price:90,baseStats:{atk:3,rangedAtk:2},specialStats:{critPct:2}},katar_carmesim:{id:"katar_carmesim",name:"Katar Carmesim",icon:"\u{1F977}",kind:"weapon1h",slot:"mainHand",allowedClasses:["thief","assassin"],desc:"Katar fina de assassinato (+4 ATK, +1 Vel e +3% Cr\xEDtico).",price:165,baseStats:{atk:4,spd:1},specialStats:{critPct:3,backstabBonusPct:5}},orbe_alquimico:{id:"orbe_alquimico",name:"Orbe Arcano",icon:"\u{1F52E}",kind:"weapon1h",slot:"mainHand",allowedClasses:["mage","wizard","alchemist","acolyte","priestess"],desc:"Foco de cristal port\xE1til para empunhar com grim\xF3rio ou escudo.",price:85,baseStats:{matk:3},specialStats:{elemDmgPct:3}},clava_sol:{id:"clava_sol",name:"Ma\xE7a Solar",icon:"\u{1F528}",kind:"weapon1h",slot:"mainHand",allowedClasses:["swordsman","knight","templar","acolyte","priestess","monk"],desc:"Ma\xE7a consagrada (+3 ATK e +3 MATK).",price:140,baseStats:{atk:3,matk:3}},cetro_juno:{id:"cetro_juno",name:"Cetro da Alvorada",icon:"\u{1FA84}",kind:"weapon1h",slot:"mainHand",allowedClasses:["acolyte","priestess","druid","mage","wizard","alchemist"],desc:"Cetro devoto simples (+3 MATK e +3% Cura).",price:85,baseStats:{matk:3},specialStats:{healBonusPct:3}},punho_bronze:{id:"punho_bronze",name:"Manopla do Vendaval",icon:"\u{1F94A}",kind:"weapon1h",slot:"mainHand",allowedClasses:["monk","swordsman","knight"],desc:"Manopla marcial refor\xE7ada (+3 ATK e +5% Colis\xE3o).",price:135,baseStats:{atk:3},specialStats:{collisionBonusPct:5}},arco_caca:{id:"arco_caca",name:"Arco de Ca\xE7a",icon:"\u{1F3F9}",kind:"weapon2h",slot:"mainHand",allowedClasses:["archer_novice","hunter","druid"],desc:"Arco leve de madeira nobre para disparos precisos.",price:80,baseStats:{rangedAtk:3},specialStats:{critPct:2}},arco_vento:{id:"arco_vento",name:"Arco Recurvo dos Penhascos",icon:"\u{1F3F9}",kind:"weapon2h",slot:"mainHand",allowedClasses:["archer_novice","hunter"],desc:"Arco longo de precis\xE3o a\xE9rea (+4 DIST e +5% vs Voador).",price:155,baseStats:{rangedAtk:4},specialStats:{critPct:3,vsFlyingBonusPct:5}},lanca_aurora:{id:"lanca_aurora",name:"Lan\xE7a da Aurora",icon:"\u{1F531}",kind:"weapon2h",slot:"mainHand",allowedClasses:["swordsman","knight","templar"],desc:"Lan\xE7a pesada sagrada (+4 ATK, +2 MATK e +5% vs Voador).",price:165,baseStats:{atk:4,matk:2},specialStats:{vsFlyingBonusPct:5}},montante_calcario:{id:"montante_calcario",name:"Montante de Calc\xE1rio",icon:"\u2694",kind:"weapon2h",slot:"mainHand",allowedClasses:["swordsman","knight","templar"],desc:"Espada pesada de duas m\xE3os (+4 ATK, +4 HP e +5% Colis\xE3o).",price:160,baseStats:{atk:4,maxHp:4},specialStats:{collisionBonusPct:5}},cajado_ancestral:{id:"cajado_ancestral",name:"Cajado Ancestral de Juno",icon:"\u2728",kind:"weapon2h",slot:"mainHand",allowedClasses:["acolyte","priestess","druid","mage","wizard","alchemist"],desc:"Cajado sagrado de duas m\xE3os (+4 MATK, +4% Elemental/Cura).",price:170,baseStats:{matk:4},specialStats:{elemDmgPct:4,healBonusPct:4}},cajado_brasas:{id:"cajado_brasas",name:"Cajado das Brasas",icon:"\u{1F525}",kind:"weapon2h",slot:"mainHand",allowedClasses:["mage","wizard","alchemist"],desc:"Cajado de duas m\xE3os infundido com rubi (+4 MATK e +4% Elemental).",price:110,baseStats:{matk:4},specialStats:{elemDmgPct:4}},broquel_recruta:{id:"broquel_recruta",name:"Broquel de Recruta",icon:"\u{1F6E1}",kind:"shield",slot:"offHand",allowedClasses:["swordsman","knight","templar","acolyte","priestess","mage","alchemist","corsair"],desc:"Escudo leve de recruta (+2 DEF).",price:65,baseStats:{def:2}},escudo_calcario:{id:"escudo_calcario",name:"Escudo de Calc\xE1rio",icon:"\u{1F6E1}",kind:"shield",slot:"offHand",allowedClasses:["swordsman","knight","templar","acolyte","priestess","mage","alchemist","corsair"],desc:"Escudo esculpido de calc\xE1rio (+3 DEF e +2 DEFM).",price:110,baseStats:{def:3,mdef:2},specialStats:{collisionDmgRedPct:5}},egide_solar:{id:"egide_solar",name:"\xC9gide Solar",icon:"\u26E8",kind:"shield",slot:"offHand",allowedClasses:["knight","templar"],desc:"Escudo-torre dourado (+3 DEF, +2 DEFM e +4 HP).",price:160,baseStats:{def:3,mdef:2,maxHp:4},specialStats:{collisionBonusPct:5}},brigantina_ferro:{id:"brigantina_ferro",name:"Brigantina de Ferro",icon:"\u{1F9BA}",kind:"armor",slot:"armor",allowedClasses:["swordsman","knight","templar"],desc:"Armadura refor\xE7ada padr\xE3o da infantaria de Juno.",price:75,baseStats:{maxHp:4,def:2}},cota_alvorada:{id:"cota_alvorada",name:"Coura\xE7a da Alvorada",icon:"\u{1F9BA}",kind:"armor",slot:"armor",allowedClasses:["swordsman","knight","templar"],desc:"Placas solares consagradas (+4 HP, +3 DEF e +2 DEFM).",price:145,baseStats:{maxHp:4,def:3,mdef:2}},gibao_explorador:{id:"gibao_explorador",name:"Gib\xE3o do Explorador",icon:"\u{1F9E5}",kind:"armor",slot:"armor",allowedClasses:["archer_novice","hunter","druid","monk","thief","assassin","corsair"],desc:"Couro flex\xEDvel que favorece mobilidade e esquiva.",price:75,baseStats:{maxHp:3,def:1,spd:1},specialStats:{evasionPct:2}},manto_penhasco:{id:"manto_penhasco",name:"Manto dos Ventos",icon:"\u{1F9E3}",kind:"armor",slot:"armor",allowedClasses:["archer_novice","hunter","monk","thief","assassin","corsair"],desc:"Capa leve de batedor (+4 HP, +2 DEF e +5% Terreno Alto).",price:145,baseStats:{maxHp:4,def:2},specialStats:{highGroundBonusPct:5}},tunica_novica:{id:"tunica_novica",name:"T\xFAnica Devota",icon:"\u{1F458}",kind:"armor",slot:"armor",allowedClasses:["acolyte","priestess","druid","monk","mage","wizard","alchemist"],desc:"Veste simples dos templos celestes.",price:75,baseStats:{maxHp:3,mdef:2},specialStats:{healBonusPct:3}},veste_oraculo:{id:"veste_oraculo",name:"Veste do Or\xE1culo Solar",icon:"\u{1F458}",kind:"armor",slot:"armor",allowedClasses:["acolyte","priestess","druid","mage","wizard","alchemist"],desc:"Manto cerimonial (+4 HP, +3 DEFM, +2 MATK e +5% F\xFAria).",price:150,baseStats:{maxHp:4,mdef:3,matk:2},specialStats:{furyGainPct:5}}},mr=new Set(["jump","maxPm","kbBonus","turn1BonusPm","spd"]);function Ca(s,e="common"){let t=Ot[s];if(!t)return{};let a=oc[e]??1,n=sc[e]??0,i={};for(let[r,o]of Object.entries(t.baseStats))typeof o!="number"||o===0||(i[r]=mr.has(r)?o:Math.round(o*a));if(t.specialStats)for(let[r,o]of Object.entries(t.specialStats))typeof o!="number"||o===0||(mr.has(r)?i[r]=(i[r]??0)+o:i[r]=(i[r]??0)+o+n);return i}function wt(s,e){if(!s)return null;let t;if(e&&(Array.isArray(e)?t=e.find(n=>n.instanceId===s):"ownedEquipment"in e&&Array.isArray(e.ownedEquipment)?t=e.ownedEquipment.find(n=>n.instanceId===s):t=e[s]),t){let n=Ot[t.defId];return n?{def:n,rarity:t.rarity,owned:t}:null}if(Ot[s])return{def:Ot[s],rarity:"common"};let a=s.split("__");if(a.length>=2&&Ot[a[0]]){let n=a[1],i=n==="uncommon"||n==="rare"||n==="epic"||n==="common"?n:"common";return{def:Ot[a[0]],rarity:i}}return null}function Dn(s,e,t){if(!e.allowedClasses.includes(s))return{ok:!1,reason:"Classe incompat\xEDvel com este equipamento."};if(e.kind==="armor")return t&&t!=="armor"?{ok:!1,reason:"Armadura s\xF3 pode ser equipada no slot de Armadura."}:{ok:!0};if(e.kind==="shield")return t&&t!=="offHand"?{ok:!1,reason:"Escudo s\xF3 pode ser equipado na M\xE3o Secund\xE1ria."}:{ok:!0};if(e.kind==="weapon2h")return t&&t!=="mainHand"?{ok:!1,reason:"Arma de duas m\xE3os s\xF3 pode ser equipada na M\xE3o Principal."}:{ok:!0};let a=t??"mainHand";return a==="armor"?{ok:!1,reason:"Arma n\xE3o pode ser equipada no slot de Armadura."}:a==="offHand"&&!_i(s)?{ok:!1,reason:"Esta classe n\xE3o pode empunhar duas armas (Dual Wield)."}:{ok:!0}}var hr=["card_harpy_wind","card_harpy_claw","card_harpy_storm","card_stone_sentinel","card_harpy_queen"],rt={card_harpy_wind:{id:"card_harpy_wind",name:"Carta Harpia Vento",subtitle:"Asas da Brisa",icon:"\u{1FAB6}",rarity:"uncommon",accent:"#a78bfa",desc:"Infunde leve agilidade a\xE9rea: +1 Vel e +3% Esquiva.",effects:{spd:1,evasionPct:3}},card_harpy_claw:{id:"card_harpy_claw",name:"Carta Harpia Garra",subtitle:"Corte Rasante",icon:"\u{1FA78}",rarity:"uncommon",accent:"#fb923c",desc:"Afia golpes oportunistas: +3 ATK e +2% Cr\xEDtico.",effects:{atk:3,critPct:2}},card_harpy_storm:{id:"card_harpy_storm",name:"Carta Harpia Tempestade",subtitle:"Centelha Celeste",icon:"\u26A1",rarity:"rare",accent:"#38bdf8",desc:"Amplifica artes sagradas e elementais: +3 MATK e +4% Dano Elemental.",effects:{matk:3,elemDmgPct:4}},card_stone_sentinel:{id:"card_stone_sentinel",name:"Carta Sentinela de Calc\xE1rio",subtitle:"Basti\xE3o Antigo",icon:"\u{1FAA8}",rarity:"common",accent:"#94a3b8",desc:"Estabiliza a postura em penhascos: +4 HP e +2 DEF.",effects:{maxHp:4,def:2}},card_harpy_queen:{id:"card_harpy_queen",name:"Carta Harpia Rainha",subtitle:"Coroa do Abismo",icon:"\u{1F451}",rarity:"epic",accent:"#f43f5e",desc:"Rel\xEDquia real (m\xE1x. 1 por her\xF3i): +3 ATK, +3 MATK e +5% dano vs Voador.",effects:{atk:3,matk:3,vsFlyingBonusPct:5}}};function es(s,e,t){return[{id:"h1",name:"Cavaleiro Sagrado",lvl:1,team:"hero",role:"Guardi\xE3o \u2022 Luz",emblem:"\u{1F6E1}",emblemBg:"#0369a1",sprite:"knight",x:s[0],y:s[1],facing:"E",maxHp:135,maxPa:2,maxPm:3,spd:13,jump:1,flying:!1,skills:["estocada","impacto"],passiveId:void 0,ultimateId:void 0},{id:"h2",name:"Arqueiro Real",lvl:1,team:"hero",role:"Atirador \u2022 Vento",emblem:"\u{1F3F9}",emblemBg:"#15803d",sprite:"archer",x:e[0],y:e[1],facing:"E",maxHp:98,maxPa:2,maxPm:3,spd:16,jump:2,flying:!1,skills:["flecha_alta"],passiveId:"olho_altitude",ultimateId:void 0},{id:"h3",name:"Sacerdotisa",lvl:1,team:"hero",role:"Celeste \u2022 Luz",emblem:"\u271A",emblemBg:"#a16207",sprite:"priestess",x:t[0],y:t[1],facing:"E",maxHp:95,maxPa:2,maxPm:3,spd:14,jump:1,flying:!1,skills:["luz_curativa","onda_solar"],passiveId:void 0,ultimateId:void 0}]}var Ge=[{id:"cliff-of-harpies",number:1,name:"Penhasco das Harpias",subtitle:"Cen\xE1rio Ilustrado \u2022 Eleva\xE7\xE3o 3D",theme:"morning",turnLimit:15,gridSize:10,skyBackgroundUrl:"./assets/bg/sky-clouds-juno.webp",paintedBackdrop:{imageUrl:"./assets/bg/stage1-penhasco-clean.webp",imageAspect:16/9,originU:.4768,originV:.3178,vxU:.0412,vxV:.0282,vyU:-.0434,vyV:.0318,dzV:-.095,fitMode:"cover",floorScale:1,floorOffsetX:0,floorOffsetY:0,floorOpacity:1,elevOffsets:{},tileHeightOffsets:{},waterfallSpot:{u:.49,v:.91,widthU:.075}},blockedTiles:[],elevMap:[[-1,-1,-1,-1,-1,-1,0,0,-1,-1],[-1,2,2,-1,0,0,0,0,0,-1],[2,2,2,-1,0,0,0,0,0,-1],[2,2,2,-1,0,0,0,0,0,-1],[2,2,2,1,0,0,0,0,-1,-1],[2,2,1,1,0,0,0,0,-1,-1],[-1,-1,1,1,0,0,0,0,-1,-1],[-1,-1,-1,0,0,0,0,-1,-1,-1],[-1,-1,-1,-1,0,0,-1,-1,-1,-1],[-1,-1,-1,-1,-1,0,-1,-1,-1,-1]],waterTiles:[],bridges:[],stairs:[],walls:[],vines:[],waterfallEdges:[],props:{"3,7":"crate","4,7":"barrel","5,7":"crate","7,4":"barrel-explosive"},maxDeploy:3,deployTiles:[{x:2,y:5},{x:2,y:2},{x:4,y:2},{x:1,y:3},{x:1,y:4},{x:3,y:5}],spawns:[...es([2,5],[2,2],[4,2]),{id:"e1",name:"Harpia Vento",lvl:1,team:"enemy",role:"Voador \u2022 Vento",emblem:"\u{1FAB6}",emblemBg:"#7e22ce",sprite:"harpy-wind",x:6,y:4,facing:"W",maxHp:82,maxPa:2,maxPm:3,spd:12,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e2",name:"Harpia Garra",lvl:2,team:"enemy",role:"Voador \u2022 Fera",emblem:"\u{1FAB6}",emblemBg:"#9a3412",sprite:"harpy-claw",x:7,y:2,facing:"W",maxHp:88,maxPa:2,maxPm:3,spd:15,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e3",name:"Harpia Rainha",lvl:3,team:"enemy",role:"Mini-Boss \u2022 Voador",emblem:"\u{1F451}",emblemBg:"#991b1b",sprite:"harpy-queen",x:8,y:1,facing:"W",maxHp:138,maxPa:2,maxPm:3,spd:10,jump:2,flying:!0,isBoss:!0,skills:["rajada_real","garras"]}]},{id:"broken-wind-bridge",number:2,name:"Ponte dos Ventos",subtitle:"Pontes G\xEAmeas \u2022 C\xE9u Nublado",theme:"breezy",turnLimit:20,gridSize:12,skyBackgroundUrl:"./assets/bg/sky-breezy-juno.webp",paintedBackdrop:{imageUrl:"./assets/bg/stage2-ponte-clean.webp",imageAspect:16/9,originU:.528,originV:.042,vxU:.056,vxV:.043,vyU:-.053,vyV:.046,dzV:-.046,fitMode:"cover",floorScale:1,floorOffsetX:0,floorOffsetY:0,floorOpacity:1,elevOffsets:{},tileHeightOffsets:{"5,5":-.012,"5,6":-.018,"5,7":-.01,"2,2":-.022},waterfallSpot:{u:.915,v:.62,widthU:.085}},blockedTiles:[],elevMap:[[-1,-1,2,2,2,-1,-1,-1,-1,-1,-1,-1],[-1,-1,2,2,2,-1,-1,-1,-1,-1,-1,-1],[-1,-1,1,1,1,1,-1,-1,-1,-1,-1,-1],[-1,-1,1,1,1,1,1,-1,-1,-1,-1,-1],[-1,-1,1,1,1,1,1,-1,-1,-1,-1,-1],[-1,-1,0,-1,-1,0,-1,-1,-1,-1,-1,-1],[-1,-1,0,-1,-1,0,-1,-1,-1,-1,-1,-1],[-1,-1,0,-1,-1,0,-1,-1,-1,-1,-1,-1],[-1,-1,0,0,-1,0,-1,-1,-1,-1,-1,-1],[-1,0,0,0,0,0,0,-1,-1,-1,-1,-1],[-1,0,0,0,0,0,0,-1,-1,-1,-1,-1],[-1,-1,0,0,0,0,0,-1,-1,-1,-1,-1]],waterTiles:[],bridges:[{x:2,y:5,axis:"y",style:"wood"},{x:2,y:6,axis:"y",style:"wood"},{x:2,y:7,axis:"y",style:"wood"},{x:5,y:5,axis:"y",style:"stone"},{x:5,y:6,axis:"y",style:"stone"},{x:5,y:7,axis:"y",style:"stone"}],stairs:[],walls:[],vines:[],waterfallEdges:[],props:{"2,4":"barrel-explosive","3,4":"barrel-explosive","5,4":"barrel-explosive","6,4":"barrel","3,9":"crate","4,9":"shrine"},maxDeploy:3,deployTiles:[{x:5,y:9},{x:2,y:10},{x:4,y:10},{x:3,y:10},{x:6,y:10},{x:2,y:9}],spawns:[...es([5,9],[2,10],[4,10]),{id:"e1",name:"Harpia Vento",lvl:3,team:"enemy",role:"Voador \u2022 Vento",emblem:"\u{1FAB6}",emblemBg:"#7e22ce",sprite:"harpy-wind",x:2,y:3,facing:"S",maxHp:88,maxPa:2,maxPm:4,spd:15,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e2",name:"Harpia Garra",lvl:3,team:"enemy",role:"Voador \u2022 Fera",emblem:"\u{1FAB6}",emblemBg:"#9a3412",sprite:"harpy-claw",x:5,y:3,facing:"S",maxHp:94,maxPa:2,maxPm:4,spd:14,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e3",name:"Harpia Garra",lvl:3,team:"enemy",role:"Voador \u2022 Fera",emblem:"\u{1FAB6}",emblemBg:"#9a3412",sprite:"harpy-claw",x:4,y:3,facing:"S",maxHp:94,maxPa:2,maxPm:4,spd:12,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e4",name:"Harpia Vento",lvl:3,team:"enemy",role:"Voador \u2022 Vento",emblem:"\u{1FAB6}",emblemBg:"#7e22ce",sprite:"harpy-wind",x:6,y:3,facing:"S",maxHp:88,maxPa:2,maxPm:4,spd:11,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e5",name:"Harpia Tempestade",lvl:4,team:"enemy",role:"Elite \u2022 Raio",emblem:"\u26A1",emblemBg:"#1d4ed8",sprite:"harpy-storm",x:3,y:2,facing:"S",maxHp:116,maxPa:2,maxPm:3,spd:17,jump:2,flying:!0,skills:["raio_borrasca","garras"]},{id:"e6",name:"Soberana Tempestade",lvl:5,team:"enemy",role:"Mini-Boss \u2022 Raio",emblem:"\u{1F451}",emblemBg:"#1e3a8a",sprite:"harpy-storm",x:2,y:2,facing:"S",maxHp:146,maxPa:2,maxPm:3,spd:9,jump:2,flying:!0,isBoss:!0,skills:["raio_borrasca","rajada_real"]}]},{id:"shattered-sky-altar",number:3,name:"Altar do C\xE9u Partido",subtitle:"Zigurate Celestial \u2022 P\xF4r do Sol",theme:"sunset",turnLimit:22,gridSize:12,skyBackgroundUrl:"./assets/bg/sky-sunset-juno.webp",paintedBackdrop:{imageUrl:"./assets/bg/stage3-altar-clean.webp",imageAspect:16/9,originU:.595,originV:.315,vxU:.048,vxV:.0305,vyU:-.0415,vyV:.0335,dzV:-.072,fitMode:"cover",floorScale:1,floorOffsetX:0,floorOffsetY:0,floorOpacity:1,elevOffsets:{},tileHeightOffsets:{"2,4":-.036,"3,4":-.036,"4,4":-.036,"2,8":-.036,"3,8":-.036,"4,8":-.036},waterfallSpot:{u:.855,v:.72,widthU:.068}},blockedTiles:[{x:3,y:1}],elevMap:[[-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1],[-1,2,2,2,2,2,-1,-1,-1,-1,-1,-1],[-1,2,2,2,2,2,-1,-1,-1,-1,-1,-1],[-1,2,2,2,2,2,-1,-1,-1,-1,-1,-1],[-1,-1,1,1,1,-1,-1,-1,-1,-1,-1,-1],[-1,1,1,1,1,1,-1,-1,-1,-1,-1,-1],[-1,1,1,1,1,1,-1,-1,-1,-1,-1,-1],[-1,1,1,1,1,1,-1,-1,-1,-1,-1,-1],[-1,-1,0,0,0,-1,-1,-1,-1,-1,-1,-1],[-1,0,0,0,0,0,-1,-1,-1,-1,-1,-1],[-1,0,0,0,0,0,-1,-1,-1,-1,-1,-1],[-1,0,0,0,0,0,-1,-1,-1,-1,-1,-1]],waterTiles:[],bridges:[],stairs:[],walls:[],vines:[],waterfallEdges:[],props:{"3,5":"barrel-explosive","3,6":"barrel-explosive","1,6":"barrel-explosive","5,6":"barrel-explosive","2,9":"shrine","4,9":"crate","4,2":"barrel"},maxDeploy:3,deployTiles:[{x:3,y:9},{x:1,y:10},{x:5,y:10},{x:2,y:10},{x:4,y:10},{x:3,y:11}],spawns:[...es([3,9],[1,10],[5,10]),{id:"e1",name:"Guarda Vento",lvl:4,team:"enemy",role:"Voador \u2022 Vento",emblem:"\u{1FAB6}",emblemBg:"#7e22ce",sprite:"harpy-wind",x:2,y:6,facing:"S",maxHp:96,maxPa:2,maxPm:4,spd:15,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e2",name:"Guarda Garra",lvl:4,team:"enemy",role:"Voador \u2022 Fera",emblem:"\u{1FAB6}",emblemBg:"#9a3412",sprite:"harpy-claw",x:4,y:6,facing:"S",maxHp:102,maxPa:2,maxPm:4,spd:14,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e3",name:"Guarda Tempestade",lvl:5,team:"enemy",role:"Elite \u2022 Raio",emblem:"\u26A1",emblemBg:"#1d4ed8",sprite:"harpy-storm",x:2,y:5,facing:"S",maxHp:118,maxPa:2,maxPm:3,spd:17,jump:2,flying:!0,skills:["raio_borrasca","garras"]},{id:"e4",name:"Guarda Tempestade",lvl:5,team:"enemy",role:"Elite \u2022 Raio",emblem:"\u26A1",emblemBg:"#1d4ed8",sprite:"harpy-storm",x:4,y:5,facing:"S",maxHp:118,maxPa:2,maxPm:3,spd:12,jump:2,flying:!0,skills:["raio_borrasca","garras"]},{id:"e5",name:"Guarda Vento",lvl:4,team:"enemy",role:"Voador \u2022 Vento",emblem:"\u{1FAB6}",emblemBg:"#7e22ce",sprite:"harpy-wind",x:1,y:3,facing:"S",maxHp:96,maxPa:2,maxPm:4,spd:11,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e6",name:"Guarda Garra",lvl:4,team:"enemy",role:"Voador \u2022 Fera",emblem:"\u{1FAB6}",emblemBg:"#9a3412",sprite:"harpy-claw",x:5,y:3,facing:"S",maxHp:102,maxPa:2,maxPm:4,spd:10,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e7",name:"Matriarca Rainha",lvl:6,team:"enemy",role:"BOSS \u2022 Soberana",emblem:"\u{1F451}",emblemBg:"#7f1d1d",sprite:"harpy-queen",x:3,y:2,facing:"S",maxHp:196,maxPa:3,maxPm:4,spd:9,jump:2,flying:!0,isBoss:!0,skills:["rajada_real","raio_borrasca","garras"]}]}];var Ia=["str","agi","vit","int","dex","luk"],fr={str:{key:"str",label:"For\xE7a",short:"FOR",desc:"+2 ATK Melee, +1 HP, +1% Colis\xE3o por ponto"},agi:{key:"agi",label:"Agilidade",short:"AGI",desc:"+1.5% Esquiva por ponto, +1 Vel a cada 3 pts"},vit:{key:"vit",label:"Vitalidade",short:"VIT",desc:"+3 HP, +1 DEF por ponto, +1 DEFM a cada 2 pts"},int:{key:"int",label:"Intelig\xEAncia",short:"INT",desc:"+2 MATK, +1 DEFM, +1% Elem e +1% Cura por ponto"},dex:{key:"dex",label:"Destreza",short:"DES",desc:"+2 ATK Dist\xE2ncia, +0.5 ATK/Cr\xEDtico, +Vel a cada 4 pts"},luk:{key:"luk",label:"Sorte",short:"SOR",desc:"+1% Cr\xEDtico, +1% F\xFAria, +0.5% Esquiva, +1 ATK/MATK/Dist a cada 3 pts"}},lc={h1:{str:9,agi:4,vit:8,int:2,dex:3,luk:2},h2:{str:3,agi:8,vit:3,int:3,dex:9,luk:2},h3:{str:2,agi:4,vit:6,int:9,dex:4,luk:3},h4:{str:6,agi:9,vit:3,int:2,dex:6,luk:6},h5:{str:2,agi:4,vit:4,int:10,dex:4,luk:4}},ln={h1:{maxHp:135,maxPa:2,maxPm:3,spd:13,jump:1},h2:{maxHp:98,maxPa:2,maxPm:3,spd:16,jump:2},h3:{maxHp:95,maxPa:2,maxPm:3,spd:14,jump:1},h4:{maxHp:92,maxPa:2,maxPm:4,spd:17,jump:2},h5:{maxHp:88,maxPa:2,maxPm:3,spd:13,jump:1}};function Bt(s){let e=lc[s];return e?{...e}:{str:5,agi:5,vit:5,int:5,dex:5,luk:5}}function dc(s){let e=Math.max(0,Math.floor(s.str||0)),t=Math.max(0,Math.floor(s.agi||0)),a=Math.max(0,Math.floor(s.vit||0)),n=Math.max(0,Math.floor(s.int||0)),i=Math.max(0,Math.floor(s.dex||0)),r=Math.max(0,Math.floor(s.luk||0));return{maxHp:a*3+e,atk:e*2+Math.floor(i/2)+Math.floor(r/3),matk:n*2+Math.floor(r/3),rangedAtk:i*2+Math.floor(r/3),def:a,mdef:n+Math.floor(a/2),spd:Math.floor(t/3)+Math.floor(i/4),critPct:r+Math.floor(i/2),evasionPct:Math.floor(t*1.5)+Math.floor(r/2),collisionBonusPct:e,elemDmgPct:n,healBonusPct:n,furyGainPct:r}}function ni(s,e,t=1){let a=n=>t===1?n??0:Math.round((n??0)*t);s.maxHp+=a(e.maxHp),s.atk+=a(e.atk),s.matk+=a(e.matk),s.rangedAtk+=a(e.rangedAtk),s.def+=a(e.def),s.mdef+=a(e.mdef),s.spd+=a(e.spd),s.jump+=a(e.jump),s.maxPm+=a(e.maxPm),s.critPct+=a(e.critPct),s.evasionPct+=a(e.evasionPct),s.collisionBonusPct+=a(e.collisionBonusPct),s.vsFlyingBonusPct+=a(e.vsFlyingBonusPct),s.elemDmgPct+=a(e.elemDmgPct),s.healBonusPct+=a(e.healBonusPct),s.furyGainPct+=a(e.furyGainPct),s.startShield+=a(e.startShield),s.regenPerTurn+=a(e.regenPerTurn),s.kbBonus+=a(e.kbBonus),s.backstabBonusPct+=a(e.backstabBonusPct),s.highGroundBonusPct+=a(e.highGroundBonusPct),s.collisionDmgRedPct+=a(e.collisionDmgRedPct),s.turn1BonusPm+=a(e.turn1BonusPm)}function _t(s,e,t,a){let n=ln[s]??{maxHp:110,maxPa:3,maxPm:4,spd:13,jump:1},i=rn(s,e.classId),r=Math.max(0,(e.level??1)-1)*10,o={maxHp:(t?.maxHp??n.maxHp)+r+(i?.bonusHp??0),atk:0,matk:0,rangedAtk:0,def:0,mdef:0,spd:(t?.spd??n.spd)+(i?.bonusSpd??0),jump:(t?.jump??n.jump)+(i?.bonusJump??0),maxPm:(t?.maxPm??n.maxPm)+(i?.bonusPm??0),critPct:0,evasionPct:0,collisionBonusPct:0,vsFlyingBonusPct:0,elemDmgPct:0,healBonusPct:0,furyGainPct:0,startShield:0,regenPerTurn:0,kbBonus:0,backstabBonusPct:0,highGroundBonusPct:0,collisionDmgRedPct:0,turn1BonusPm:0},l=e.roStats??Bt(s);ni(o,dc(l));let d=wt(e.equipped?.mainHand,a),c=wt(e.equipped?.offHand,a),p=wt(e.equipped?.armor,a),m=d?.def.kind==="weapon1h"&&c?.def.kind==="weapon1h";d&&ni(o,Ca(d.def.id,d.rarity),1),c&&ni(o,Ca(c.def.id,c.rarity),m?.5:1),p&&ni(o,Ca(p.def.id,p.rarity),1);let u=(e.equippedCards??[]).slice(0,3);for(let h of u){if(!h)continue;let b=rt[h];b&&ni(o,b.effects,1)}if(i.id==="druid"){let h=Math.round(o.rangedAtk*.75);o.atk+=h,o.matk+=h}else if(i.id==="monk"){let h=Math.round(o.matk*.75);o.atk+=h}else if(i.id==="thief"||i.id==="assassin"||i.id==="corsair"){let h=Math.round(o.rangedAtk*.5);o.atk+=h}return o.maxHp=Math.max(1,o.maxHp),o.maxPm=Math.max(1,o.maxPm),o.spd=Math.max(1,o.spd),o.jump=Math.max(1,o.jump),o.critPct=Math.min(70,Math.max(0,o.critPct)),o.evasionPct=Math.min(45,Math.max(0,o.evasionPct)),o.collisionDmgRedPct=Math.min(80,Math.max(0,o.collisionDmgRedPct)),o}function gr(s,e,t,a,n){let i=Bt(s),r=e.roStats??i,o=_t(s,e,a,n),l=_t(s,{...e,roStats:t},a,n),d={};for(let u of Object.keys(o))d[u]=l[u]-o[u];let c=0,p=!0;for(let u of Ia){let h=t[u];(!Number.isFinite(h)||Math.floor(h)!==h||h<i[u])&&(p=!1),c+=(h||0)-(r[u]||0)}let m=(e.statPoints??0)-c;return m<0&&(p=!1),{current:o,next:l,deltas:d,pointsCost:c,remainingPoints:m,valid:p}}var as="cronicas-de-juno-save-v1",dn=3,xt=5,zt=1,ns=1,xr=5,yr=3,cc=150,qn="cliff-of-harpies",Pa={h1:"guardian",h2:"tactical",h3:"support",h4:"aggressive",h5:"tactical"},vr=new Set(["aggressive","tactical","guardian","support"]),pc={h1:{mainHand:"espada_curta__common__h1",offHand:"broquel_recruta__common__h1",armor:"brigantina_ferro__common__h1"},h2:{mainHand:"arco_caca__common__h2",offHand:null,armor:"gibao_explorador__common__h2"},h3:{mainHand:"cetro_juno__common__h3",offHand:null,armor:"tunica_novica__common__h3"},h4:{mainHand:"adaga_sombra__common__h4",offHand:"adaga_falcao__common__h4_off",armor:"gibao_explorador__common__h4"},h5:{mainHand:"cajado_brasas__common__h5",offHand:null,armor:"tunica_novica__common__h5"}};function wr(){return[{instanceId:"espada_curta__common__h1",defId:"espada_curta",rarity:"common"},{instanceId:"broquel_recruta__common__h1",defId:"broquel_recruta",rarity:"common"},{instanceId:"brigantina_ferro__common__h1",defId:"brigantina_ferro",rarity:"common"},{instanceId:"arco_caca__common__h2",defId:"arco_caca",rarity:"common"},{instanceId:"gibao_explorador__common__h2",defId:"gibao_explorador",rarity:"common"},{instanceId:"cetro_juno__common__h3",defId:"cetro_juno",rarity:"common"},{instanceId:"tunica_novica__common__h3",defId:"tunica_novica",rarity:"common"},{instanceId:"adaga_sombra__common__h4",defId:"adaga_sombra",rarity:"common"},{instanceId:"adaga_falcao__common__h4_off",defId:"adaga_falcao",rarity:"common"},{instanceId:"gibao_explorador__common__h4",defId:"gibao_explorador",rarity:"common"},{instanceId:"cajado_brasas__common__h5",defId:"cajado_brasas",rarity:"common"},{instanceId:"tunica_novica__common__h5",defId:"tunica_novica",rarity:"common"},{instanceId:"sabre_vento__uncommon__chest1",defId:"sabre_vento",rarity:"uncommon"},{instanceId:"escudo_calcario__common__chest2",defId:"escudo_calcario",rarity:"common"},{instanceId:"manto_penhasco__uncommon__chest3",defId:"manto_penhasco",rarity:"uncommon"}]}function On(s){return 100+Math.max(0,s-1)*40}function uc(s){let e=Ri[s]??{},t=[],a=0;for(let[n,i]of Object.entries(e))if(!(i<1||!Ce[n])){if(Ce[n].isPassive){if(a>=zt)continue;a++}if(t.push(n),t.length>=xt)break}return t}function za(){let s={};for(let e of Object.keys(Ri)){let t=pc[e]??{mainHand:null,offHand:null,armor:null};s[e]={level:1,xp:0,statPoints:xr,roStats:Bt(e),skillPoints:2,skills:{...Ri[e]},equippedSkills:uc(e),equipped:{...t},equippedCards:[null,null,null],aiRole:Pa[e]??"tactical",classId:bt[e]}}return{version:1,gold:cc,unlockedStages:[qn],completedStages:[],bestRanks:{},ownedEquipment:wr(),ownedCards:{card_stone_sentinel:1,card_harpy_wind:1},heroes:s}}function Sr(s,e){let t=s.heroes[e];if(!t)return;let a=t.classId??bt[e];t.equipped||(t.equipped={mainHand:null,offHand:null,armor:null});let n=["mainHand","offHand","armor"];for(let r of n){let o=t.equipped[r];if(!o)continue;let l=wt(o,s.ownedEquipment);(!l||!Dn(a,l.def,r).ok)&&(t.equipped[r]=null)}wt(t.equipped.mainHand,s.ownedEquipment)?.def.kind==="weapon2h"&&(t.equipped.offHand=null)}function kr(){try{if(typeof localStorage>"u")return za();let s=localStorage.getItem(as);if(!s)return za();let e=JSON.parse(s);if(!e||e.version!==1||!e.heroes)return za();let t=za();if(typeof e.gold=="number"&&Number.isFinite(e.gold)&&(t.gold=Math.max(0,Math.floor(e.gold))),Array.isArray(e.ownedEquipment)){let n=e.ownedEquipment.filter(i=>!!(i&&typeof i.instanceId=="string"&&typeof i.defId=="string"&&Ot[i.defId]&&(i.rarity==="common"||i.rarity==="uncommon"||i.rarity==="rare"||i.rarity==="epic")));n.length>0&&(t.ownedEquipment=n.map(i=>({...i})));for(let i of wr())(i.instanceId.endsWith("__h4")||i.instanceId.endsWith("__h4_off")||i.instanceId.endsWith("__h5"))&&!t.ownedEquipment.some(r=>r.instanceId===i.instanceId)&&t.ownedEquipment.push(i)}if(e.ownedCards&&typeof e.ownedCards=="object"){t.ownedCards={};for(let[n,i]of Object.entries(e.ownedCards))rt[n]&&typeof i=="number"&&i>0&&(t.ownedCards[n]=Math.floor(i))}for(let n of Object.keys(t.heroes)){let i=e.heroes[n];if(!i)continue;let r=Bt(n),o={...r};if(i.roStats&&typeof i.roStats=="object")for(let f of Ia){let g=i.roStats[f];typeof g=="number"&&Number.isFinite(g)&&(o[f]=Math.max(r[f],Math.floor(g)))}let l={...t.heroes[n].skills};if(i.skills&&typeof i.skills=="object")for(let[f,g]of Object.entries(i.skills))typeof g=="number"&&(l[f]=Math.max(0,Math.min(dn,Math.floor(g))));let d=[],c=0;for(let[f,g]of Object.entries(l))if(!(g<1||!Ce[f]||Ce[f].isUltimate)){if(Ce[f].isPassive){if(c>=zt)continue;c++}if(d.push(f),d.length>=xt)break}let p=Array.isArray(i.equippedSkills)?Array.from(new Set(i.equippedSkills.filter(f=>typeof f=="string"&&!!Ce[f]&&!Ce[f].isUltimate&&(l[f]??0)>=1))):d,m=[],u=0;for(let f of p){if(Ce[f]?.isPassive){if(u>=zt)continue;u++}if(m.push(f),m.length>=xt)break}let h=i.equipped?{mainHand:typeof i.equipped.mainHand=="string"?i.equipped.mainHand:null,offHand:typeof i.equipped.offHand=="string"?i.equipped.offHand:null,armor:typeof i.equipped.armor=="string"?i.equipped.armor:null}:{...t.heroes[n].equipped},b=Array.isArray(i.equippedCards)?[typeof i.equippedCards[0]=="string"&&rt[i.equippedCards[0]]?i.equippedCards[0]:null,typeof i.equippedCards[1]=="string"&&rt[i.equippedCards[1]]?i.equippedCards[1]:null,typeof i.equippedCards[2]=="string"&&rt[i.equippedCards[2]]?i.equippedCards[2]:null]:[null,null,null];t.heroes[n]={level:Math.max(1,Math.floor(i.level||1)),xp:Math.max(0,Math.floor(i.xp||0)),statPoints:typeof i.statPoints=="number"&&Number.isFinite(i.statPoints)?Math.max(0,Math.floor(i.statPoints)):xr+Math.max(0,Math.floor(i.level||1)-1)*yr,roStats:o,skillPoints:Math.max(0,Math.floor(i.skillPoints||0)),skills:l,equippedSkills:m,equipped:h,equippedCards:b,aiRole:i.aiRole&&vr.has(i.aiRole)?i.aiRole:Pa[n]??"tactical",classId:i.classId&&Ze[i.classId]?.heroId===n?i.classId:bt[n]},Sr(t,n)}t.completedStages=Array.isArray(e.completedStages)?[...e.completedStages]:[],t.bestRanks=e.bestRanks&&typeof e.bestRanks=="object"?{...e.bestRanks}:{};let a=new Set([qn]);if(Array.isArray(e.unlockedStages))for(let n of e.unlockedStages)typeof n=="string"&&n.trim()&&a.add(n);for(let n of t.completedStages){a.add(n);let i=Ge.findIndex(r=>r.id===n);i>=0&&i+1<Ge.length&&a.add(Ge[i+1].id)}if(t.unlockedStages=Array.from(a),Array.isArray(e.lastDeployment)){let n=e.lastDeployment.filter(i=>!!(i&&typeof i.heroId=="string"&&t.heroes[i.heroId]&&typeof i.x=="number"&&Number.isFinite(i.x)&&typeof i.y=="number"&&Number.isFinite(i.y)));n.length>0&&(t.lastDeployment=n.map(i=>({heroId:i.heroId,x:Math.floor(i.x),y:Math.floor(i.y),...typeof i.layerId=="string"&&i.layerId?{layerId:i.layerId}:{}})))}return t}catch{return za()}}function lt(s){try{if(typeof localStorage>"u")return;localStorage.setItem(as,JSON.stringify(s))}catch{}}function Tr(){try{return typeof localStorage>"u"?!1:!!localStorage.getItem(as)}catch{return!1}}function Mr(s,e){s.lastDeployment=e.map(t=>({heroId:t.heroId,x:t.x,y:t.y,...t.layerId?{layerId:t.layerId}:{}})),lt(s)}function Er(){let s=za();return lt(s),s}function Cr(s,e,t){let a=s.heroes[e];return!a||!vr.has(t)?!1:(a.aiRole=t,lt(s),!0)}function Ir(s,e,t){let a=s.heroes[e];if(!a)return{ok:!1,reason:"Her\xF3i n\xE3o encontrado."};let n=Bt(e),i=a.roStats??n,r=0;for(let o of Ia){let l=t[o];if(!Number.isFinite(l)||Math.floor(l)!==l)return{ok:!1,reason:"Valor de atributo inv\xE1lido."};if(l<n[o])return{ok:!1,reason:`Atributo ${o.toUpperCase()} n\xE3o pode ficar abaixo do valor base (${n[o]}).`};r+=l-i[o]}return r>a.statPoints?{ok:!1,reason:"Pontos de atributo insuficientes."}:(a.roStats={...t},a.statPoints-=r,lt(s),{ok:!0})}function Pr(s,e){let t=s.heroes[e];if(!t)return!1;let a=Bt(e),n=t.roStats??a,i=0;for(let r of Ia)i+=Math.max(0,(n[r]??a[r])-a[r]);return t.roStats={...a},t.statPoints=(t.statPoints??0)+i,lt(s),!0}function ii(s,e){for(let[t,a]of Object.entries(s.heroes))if(a.equipped){for(let n of["mainHand","offHand","armor"])if(a.equipped[n]===e)return{heroId:t,slot:n}}return null}function Rr(s,e,t,a){let n=s.heroes[e];if(!n)return{ok:!1,reason:"Her\xF3i n\xE3o encontrado."};let i=s.ownedEquipment?.find(p=>p.instanceId===t);if(!i)return{ok:!1,reason:"Equipamento n\xE3o encontrado no invent\xE1rio."};let r=Ot[i.defId];if(!r)return{ok:!1,reason:"Defini\xE7\xE3o de equipamento inv\xE1lida."};let o=n.classId??bt[e],l=r.kind==="armor"?"armor":r.kind==="shield"?"offHand":r.kind==="weapon2h"?"mainHand":a??"mainHand",d=Dn(o,r,a??l);if(!d.ok)return d;n.equipped||(n.equipped={mainHand:null,offHand:null,armor:null});let c=ii(s,t);return c&&(s.heroes[c.heroId].equipped[c.slot]=null),r.kind==="weapon2h"?(n.equipped.mainHand=t,n.equipped.offHand=null):l==="offHand"?(wt(n.equipped.mainHand,s.ownedEquipment)?.def.kind==="weapon2h"&&(n.equipped.mainHand=null),n.equipped.offHand=t):n.equipped[l]=t,lt(s),{ok:!0}}function Ar(s,e,t){let a=s.heroes[e];return a?(a.equipped||(a.equipped={mainHand:null,offHand:null,armor:null}),a.equipped[t]=null,lt(s),!0):!1}function oi(s,e,t){let a=0;for(let[n,i]of Object.entries(s.heroes)){let r=i.equippedCards??[];for(let o=0;o<3;o++)t&&t.heroId===n&&t.slotIndex===o||r[o]===e&&a++}return a}function Br(s,e,t,a,n){let i=s.heroes[e];if(!i)return{ok:!1,reason:"Her\xF3i n\xE3o encontrado."};if(t!==0&&t!==1&&t!==2)return{ok:!1,reason:"Slot de carta inv\xE1lido."};if(!rt[a])return{ok:!1,reason:"Carta desconhecida."};i.equippedCards||(i.equippedCards=[null,null,null]);let r=s.ownedCards?.[a]??0;if(r<=0)return{ok:!1,reason:"Carta n\xE3o dispon\xEDvel no invent\xE1rio."};if(rt[a].rarity==="epic"&&i.equippedCards.filter((c,p)=>p!==t&&c&&rt[c]?.rarity==="epic").length>=ns)return{ok:!1,reason:"Limite de 1 Carta de Boss (\xC9pica) por her\xF3i atingido."};let l=oi(s,a,{heroId:e,slotIndex:t});if(r>=l+1)return i.equippedCards[t]=a,lt(s),{ok:!0};if(n?.allowTransfer)for(let[d,c]of Object.entries(s.heroes)){if(d===e||!c.equippedCards)continue;let p=c.equippedCards.indexOf(a);if(p!==-1)return c.equippedCards[p]=null,i.equippedCards[t]=a,lt(s),{ok:!0}}return{ok:!1,reason:"Todas as c\xF3pias desta carta j\xE1 est\xE3o equipadas."}}function jr(s,e,t){let a=s.heroes[e];return!a||t!==0&&t!==1&&t!==2?!1:(a.equippedCards||(a.equippedCards=[null,null,null]),a.equippedCards[t]=null,lt(s),!0)}function Lr(s,e){let t=s.heroes[e];if(!t)return[];let a=bt[e]??"swordsman",n=t.classId??a,i=[],r=c=>{c&&Ce[c]&&!Ce[c].isUltimate&&!i.includes(c)&&i.push(c)},o=[],l=n,d=new Set;for(;l&&Ze[l]&&!d.has(l);)d.add(l),o.unshift(l),l=Ze[l].parentClassId;o.includes(a)||o.unshift(a);for(let c of o){let p=Ze[c];p&&(p.skills.forEach(r),r(p.passiveId))}for(let[c,p]of Object.entries(t.skills??{}))p>=1&&r(c);return i}function Hr(s,e,t){let a=s.heroes[e];if(!a)return{ok:!1,reason:"Her\xF3i n\xE3o encontrado."};let n=Ce[t];return!n||n.isUltimate?{ok:!1,reason:"Habilidade inv\xE1lida para loadout."}:(a.skills[t]??0)<1?{ok:!1,reason:"Habilidade ainda n\xE3o aprendida."}:(a.equippedSkills||(a.equippedSkills=[]),a.equippedSkills.includes(t)?{ok:!0}:n.isPassive&&a.equippedSkills.filter(r=>Ce[r]?.isPassive).length>=zt?{ok:!1,reason:`Limite m\xE1ximo de ${zt} habilidade passiva equipada.`}:a.equippedSkills.length>=xt?{ok:!1,reason:`Limite m\xE1ximo de ${xt} habilidades equipadas atingido.`}:(a.equippedSkills.push(t),lt(s),{ok:!0}))}function $r(s,e,t){let a=s.heroes[e];if(!a||!a.equippedSkills)return!1;let n=a.equippedSkills.indexOf(t);return n===-1?!1:(a.equippedSkills.splice(n,1),lt(s),!0)}function Dr(s,e,t){let a=s.heroes[e];if(!a)return{ok:!1,reason:"Her\xF3i n\xE3o encontrado."};let n=Array.from(new Set(t));if(n.length>xt)return{ok:!1,reason:`M\xE1ximo de ${xt} habilidades permitidas.`};let i=0;for(let r of n){let o=Ce[r];if(!o||o.isUltimate)return{ok:!1,reason:`Habilidade inv\xE1lida: ${r}`};if((a.skills[r]??0)<1)return{ok:!1,reason:`Habilidade n\xE3o desbloqueada: ${o.name}`};if(o.isPassive&&(i++,i>zt))return{ok:!1,reason:`M\xE1ximo de ${zt} habilidade passiva equipada.`}}return a.equippedSkills=n,lt(s),{ok:!0}}function qr(s,e,t){let a=s.heroes[e];if(!a||a.skillPoints<=0)return!1;let n=a.skills[t]??0;if(n>=dn)return!1;a.skills[t]=n+1,a.skillPoints--,a.equippedSkills||(a.equippedSkills=[]);let i=Ce[t],r=a.equippedSkills.filter(l=>Ce[l]?.isPassive).length,o=!i?.isPassive||r<zt;return n===0&&i&&!i.isUltimate&&o&&!a.equippedSkills.includes(t)&&a.equippedSkills.length<xt&&a.equippedSkills.push(t),lt(s),!0}function Or(s,e){let t=s.heroes[e];if(!t)return!1;let a=Ze[t.classId??bt[e]];return!a||a.tier>=2?!1:t.level>=6}function _r(s,e,t){let a=s.heroes[e],n=Ze[t];if(!a||!n||n.heroId!==e||n.tier!==2||a.level<6)return!1;let r=Ze[a.classId??bt[e]]?.tier===1,o=!n.skills.some(d=>(a.skills[d]??0)>=1)&&(!n.passiveId||(a.skills[n.passiveId]??0)===0);a.classId=t;let l=[];n.skills.forEach((d,c)=>{(a.skills[d]??0)===0&&c<2&&(a.skills[d]=1,l.push(d))}),n.passiveId&&(a.skills[n.passiveId]??0)===0&&(a.skills[n.passiveId]=1,l.unshift(n.passiveId)),r&&o&&(a.skillPoints+=1),a.equippedSkills||(a.equippedSkills=[]);for(let d of l){if(a.equippedSkills.length>=xt)break;Ce[d]?.isPassive&&a.equippedSkills.filter(p=>Ce[p]?.isPassive).length>=zt||a.equippedSkills.includes(d)||a.equippedSkills.push(d)}return Sr(s,e),lt(s),!0}function zr(s,e,t){if(t&&t.nodes.length>0){let a=t.nodes.find(n=>n.stageId===e);if(a)return!!(a.isStart||s.completedStages.includes(e)||Array.isArray(s.unlockedStages)&&s.unlockedStages.includes(e)||t.nodes.some(i=>i.nextIds.includes(e)&&s.completedStages.includes(i.stageId)))}return!!(e===qn||Array.isArray(s.unlockedStages)&&s.unlockedStages.includes(e)||s.completedStages.includes(e))}function Nr(s,e,t=Ge,a){if(Array.isArray(s.unlockedStages)||(s.unlockedStages=[qn]),s.unlockedStages.includes(qn)||s.unlockedStages.push(qn),s.completedStages.includes(e)||s.completedStages.push(e),s.unlockedStages.includes(e)||s.unlockedStages.push(e),a&&a.nodes.length>0){let i=a.nodes.find(r=>r.stageId===e);if(i){let r=null;for(let o of i.nextIds)r||(r=o),s.unlockedStages.includes(o)||s.unlockedStages.push(o);return r}}let n=t.findIndex(i=>i.id===e);if(n>=0&&n+1<t.length){let i=t[n+1].id;return s.unlockedStages.includes(i)||s.unlockedStages.push(i),i}return null}var br={B:1,A:2,S:3};function Fr(s,e,t){s.bestRanks||(s.bestRanks={});let a=s.bestRanks[e];(!a||br[t]>br[a])&&(s.bestRanks[e]=t,lt(s))}function Vr(s,e){let t=0;for(s.xp+=Math.max(0,Math.round(e));s.xp>=On(s.level);)s.xp-=On(s.level),s.level++,s.skillPoints++,s.statPoints=(s.statPoints??0)+yr,t++;return{levelsGained:t,newLevel:s.level}}function zi(s){let e=s.units.filter(m=>m.team==="hero"),t=Math.max(1,e.length),a=e.filter(m=>m.alive&&!m.falling).length,n=t-a,i=Math.max(1,s.stage.turnLimit),r=i-s.turnNumber,o=100;if(r>=0?o+=Math.min(36,r*6):o+=Math.max(-70,r*14),n===0?o+=25:o-=n*18,o+=s.fallKills*22,o+=s.barrelExplosions*14,o+=s.backstabsCount*10,o+=s.ultimatesUsed*16,o+=Math.min(28,Math.floor(s.collisionDamageTotal/14)*7),s.winner==="enemy"){let m=Math.max(0,Math.round(o-60)),u=Gr(s,a,t,n,i,!0);return{rank:"B",score:m,label:"Reagrupar e Avan\xE7ar",highlights:u}}let l=Math.max(0,Math.round(o)),d,c;l>=165?(d="S",c=l>=200?"Lenda de Juno":"Mestre de Juno"):l>=110?(d="A",c="Estrategista Celeste"):(d="B",c=l>=70?"Vit\xF3ria Honrosa":"Triunfo Resiliente");let p=Gr(s,a,t,n,i,!1);return{rank:d,score:l,label:c,highlights:p}}function Gr(s,e,t,a,n,i){let r=[];s.fallKills>0&&r.push({text:s.fallKills>1?`Ring-Out x${s.fallKills}`:"Ring-Out",priority:100+s.fallKills*5}),!i&&a===0&&e>0&&r.push({text:"Sem Baixas",priority:95}),s.ultimatesUsed>0&&r.push({text:s.ultimatesUsed>1?`F\xFAria de Juno x${s.ultimatesUsed}`:"F\xFAria de Juno",priority:90+s.ultimatesUsed*3}),s.barrelExplosions>0&&r.push({text:s.barrelExplosions>1?`Mestre dos Barris x${s.barrelExplosions}`:"Mestre dos Barris",priority:85+s.barrelExplosions*2}),s.backstabsCount>0&&r.push({text:s.backstabsCount>1?`Emboscada x${s.backstabsCount}`:"Ataque pelas Costas",priority:80+s.backstabsCount*2}),s.collisionDamageTotal>=14&&r.push({text:`Impacto Bruto (${s.collisionDamageTotal})`,priority:75}),!i&&s.turnNumber<=Math.ceil(n*.6)?r.push({text:"Ritmo Rel\xE2mpago",priority:72}):!i&&s.turnNumber<=n&&r.push({text:"No Limite Certo",priority:45}),r.sort((l,d)=>d.priority-l.priority);let o=r.slice(0,3).map(l=>l.text);return o.length<2&&(o.includes(`Turnos: ${s.turnNumber}/${n}`)||o.push(`Turnos: ${s.turnNumber}/${n}`)),o.length<2&&o.push(i?"Esp\xEDrito Indom\xE1vel":`${e}/${t} Her\xF3is de P\xE9`),o}var Ur={"harpy-wind":{goldMin:14,goldMax:22,equipChance:.3,equipPool:[{defId:"sabre_vento",rarityWeights:[{rarity:"common",weight:65},{rarity:"uncommon",weight:35}]},{defId:"gibao_explorador",rarityWeights:[{rarity:"common",weight:65},{rarity:"uncommon",weight:35}]},{defId:"manto_penhasco",rarityWeights:[{rarity:"common",weight:70},{rarity:"uncommon",weight:30}]}],cardId:"card_harpy_wind",cardChance:.25},"harpy-claw":{goldMin:16,goldMax:26,equipChance:.32,equipPool:[{defId:"adaga_falcao",rarityWeights:[{rarity:"common",weight:60},{rarity:"uncommon",weight:35},{rarity:"rare",weight:5}]},{defId:"punho_bronze",rarityWeights:[{rarity:"common",weight:65},{rarity:"uncommon",weight:35}]},{defId:"escudo_calcario",rarityWeights:[{rarity:"common",weight:65},{rarity:"uncommon",weight:35}]}],cardId:"card_harpy_claw",cardChance:.25},"harpy-storm":{goldMin:24,goldMax:38,equipChance:.45,equipPool:[{defId:"arco_vento",rarityWeights:[{rarity:"uncommon",weight:65},{rarity:"rare",weight:35}]},{defId:"veste_oraculo",rarityWeights:[{rarity:"uncommon",weight:65},{rarity:"rare",weight:35}]},{defId:"clava_sol",rarityWeights:[{rarity:"uncommon",weight:65},{rarity:"rare",weight:35}]}],cardId:"card_harpy_storm",cardChance:.3},"harpy-queen":{goldMin:50,goldMax:75,equipChance:.85,equipPool:[{defId:"lanca_aurora",rarityWeights:[{rarity:"uncommon",weight:40},{rarity:"rare",weight:45},{rarity:"epic",weight:15}]},{defId:"cajado_ancestral",rarityWeights:[{rarity:"uncommon",weight:40},{rarity:"rare",weight:45},{rarity:"epic",weight:15}]},{defId:"egide_solar",rarityWeights:[{rarity:"uncommon",weight:40},{rarity:"rare",weight:45},{rarity:"epic",weight:15}]},{defId:"montante_calcario",rarityWeights:[{rarity:"uncommon",weight:45},{rarity:"rare",weight:40},{rarity:"epic",weight:15}]}],cardId:"card_harpy_queen",cardChance:.45},"stone-golem":{goldMin:28,goldMax:44,equipChance:.55,equipPool:[{defId:"montante_calcario",rarityWeights:[{rarity:"uncommon",weight:60},{rarity:"rare",weight:40}]},{defId:"escudo_calcario",rarityWeights:[{rarity:"uncommon",weight:55},{rarity:"rare",weight:45}]},{defId:"brigantina_ferro",rarityWeights:[{rarity:"uncommon",weight:65},{rarity:"rare",weight:35}]}],cardId:"card_stone_sentinel",cardChance:.35},"cloud-mage":{goldMin:26,goldMax:40,equipChance:.5,equipPool:[{defId:"orbe_alquimico",rarityWeights:[{rarity:"uncommon",weight:60},{rarity:"rare",weight:40}]},{defId:"cajado_brasas",rarityWeights:[{rarity:"uncommon",weight:55},{rarity:"rare",weight:45}]},{defId:"veste_oraculo",rarityWeights:[{rarity:"uncommon",weight:60},{rarity:"rare",weight:40}]}],cardId:"card_harpy_storm",cardChance:.3},"shield-warden":{goldMin:24,goldMax:38,equipChance:.48,equipPool:[{defId:"adaga_sombra",rarityWeights:[{rarity:"uncommon",weight:60},{rarity:"rare",weight:40}]},{defId:"katar_carmesim",rarityWeights:[{rarity:"uncommon",weight:55},{rarity:"rare",weight:45}]},{defId:"cota_alvorada",rarityWeights:[{rarity:"uncommon",weight:65},{rarity:"rare",weight:35}]}],cardId:"card_stone_sentinel",cardChance:.3}},Wr={"cliff-of-harpies":{baseGold:60,rankGold:{S:45,A:25,B:10},sentinelCardChance:{S:.65,A:.35,B:0}},"broken-wind-bridge":{baseGold:95,rankGold:{S:60,A:35,B:15},sentinelCardChance:{S:.75,A:.4,B:0}},"shattered-sky-altar":{baseGold:140,rankGold:{S:85,A:45,B:20},sentinelCardChance:{S:.85,A:.5,B:0}},"stage4-cidadela":{baseGold:165,rankGold:{S:100,A:55,B:25},sentinelCardChance:{S:.9,A:.55,B:0}},"stage5-santuario":{baseGold:220,rankGold:{S:130,A:70,B:30},sentinelCardChance:{S:1,A:.65,B:0}}},Xr={baseGold:70,rankGold:{S:45,A:25,B:10},sentinelCardChance:{S:.65,A:.35,B:0}};var Yr=1;function _n(){return{gold:0,equipment:[],cards:[]}}function Ni(s){return{gold:s.gold,equipment:s.equipment.map(e=>({...e})),cards:[...s.cards]}}function Kr(s,e,t){let a=new Set((t??[]).map(i=>i.instanceId)),n=`${s}__${e}__${Yr++}`;for(;a.has(n);)n=`${s}__${e}__${Yr++}`;return{instanceId:n,defId:s,rarity:e}}function mc(s,e){let t=s.reduce((n,i)=>n+Math.max(0,i.weight),0);if(t<=0)return"common";let a=e()*t;for(let n of s)if(a-=Math.max(0,n.weight),a<=0)return n.rarity;return s[s.length-1].rarity}function Zr(s,e,t=Math.random,a=[]){let n=Ur[s];if(!n)return _n();let i=Math.max(0,n.goldMax-n.goldMin),r=n.goldMin+Math.floor(t()*(i+1)),o=[];if(n.equipPool.length>0&&t()<n.equipChance){let d=Math.min(n.equipPool.length-1,Math.floor(t()*n.equipPool.length)),c=n.equipPool[d],p=mc(c.rarityWeights,t),m=[...e?.ownedEquipment??[],...a];o.push(Kr(c.defId,p,m))}let l=[];return n.cardId&&t()<n.cardChance&&l.push(n.cardId),{gold:r,equipment:o,cards:l}}function Qr(s,e,t=Math.random){let a=Wr[s]??Xr,n=a.baseGold+(a.rankGold[e]??0),i=[],r=a.sentinelCardChance[e]??0;return r>0&&t()<r&&i.push("card_stone_sentinel"),{gold:n,equipment:[],cards:i}}function is(s,e){s.gold+=Math.max(0,e.gold||0);for(let t of e.equipment)s.equipment.push({...t});for(let t of e.cards)s.cards.push(t);return s}function Jr(s,e){s.gold=(s.gold??0)+Math.max(0,Math.round(e.gold||0)),Array.isArray(s.ownedEquipment)||(s.ownedEquipment=[]),(!s.ownedCards||typeof s.ownedCards!="object")&&(s.ownedCards={});for(let t of e.equipment)s.ownedEquipment.some(a=>a.instanceId===t.instanceId)?s.ownedEquipment.push(Kr(t.defId,t.rarity,s.ownedEquipment)):s.ownedEquipment.push({...t});for(let t of e.cards)s.ownedCards[t]=(s.ownedCards[t]??0)+1}function hc(s,e,t,a){let n=ln[s]??{maxHp:110,maxPa:2,maxPm:4,spd:13,jump:1},i=Ze[bt[s]??"swordsman"];return{id:s,name:i.name,lvl:1,team:"hero",role:i.role,emblem:i.emblem,emblemBg:i.emblemBg,sprite:i.sprite,x:e,y:t,layerId:a,facing:"E",maxHp:n.maxHp,maxPa:n.maxPa,maxPm:n.maxPm,spd:n.spd,jump:n.jump,flying:!1,skills:[...i.skills],passiveId:i.passiveId,ultimateId:i.ultimateId}}function zn(s,e,t,a){s.layers&&s.layers.length>0&&De(s);let n=s.spawns;if(Array.isArray(t)&&t.length>0){let o=s.spawns.filter(d=>d.team==="enemy");n=[...t.map(d=>{let c=s.spawns.find(p=>p.id===d.heroId&&p.team==="hero");return c?{...c,x:d.x,y:d.y,layerId:d.layerId}:hc(d.heroId,d.x,d.y,d.layerId)}),...o]}let i=n.map(o=>{let l=o.team==="hero"?e?.heroes[o.id]:void 0,d=o.team==="hero"&&bt[o.id]?rn(o.id,l?.classId):null,c=l?.level??o.lvl,p={},m,u,h,b;if(o.team==="hero"&&l){for(let[L,F]of Object.entries(l.skills))p[L]=F;let P=(Array.isArray(l.equippedSkills)?l.equippedSkills:[]).filter(L=>!!Ce[L]&&!Ce[L].isUltimate&&(p[L]??0)>=1).slice(0,xt);if(P.length>0)m=P.filter(L=>!Ce[L].isPassive),u=P.filter(L=>Ce[L].isPassive).slice(0,zt);else{let L=d?d.skills:o.skills,F=L.filter(z=>(p[z]??0)>=1);F.length===0&&L.length>0?(L.slice(0,2).forEach(z=>{p[z]=1}),m=L.slice(0,2)):m=F,u=d?.passiveId&&(p[d.passiveId]??0)>=1?[d.passiveId]:[]}h=u[0],b=d?.ultimateId,b&&!p[b]&&(p[b]=1)}else{for(let P of o.skills)p[P]=1;o.passiveId&&(p[o.passiveId]=1),m=(d?d.skills:o.skills).filter(P=>(p[P]??0)>=1),h=d?d.passiveId:o.passiveId,u=h?[h]:[],b=d?d.ultimateId:o.ultimateId,b&&!p[b]&&(p[b]=1)}let g=it(s,o.x,o.y,o.layerId)?.layerId||void 0,v=o.team==="hero"&&l?_t(o.id,l,o,e?.ownedEquipment):null,k=v?v.maxHp:o.maxHp+(d?.bonusHp??0),T=o.team==="hero"?Math.max(1,o.maxPa+(d&&d.tier>=2?1:0)):o.maxPa,I=v?v.maxPm:o.maxPm+(d?.bonusPm??0),H=v?v.spd:o.spd+(d?.bonusSpd??0),C=v?v.jump:o.jump+(d?.bonusJump??0),y=o.team==="enemy"?o.isBoss?8+c*2:5+c*2:0,$=o.team==="enemy"?o.isBoss?8+c*2:4+c*2:0,D=o.team==="enemy"?o.isBoss?5+c:2+c:0,j=o.team==="enemy"?o.isBoss?4+c:2+c:0;return{id:o.id,name:d?d.name:o.name,lvl:c,xp:l?.xp??0,team:o.team,role:d?d.role:o.role,emblem:d?d.emblem:o.emblem,emblemBg:d?d.emblemBg:o.emblemBg,sprite:d?d.sprite:o.sprite,x:o.x,y:o.y,layerId:g,facing:o.facing,hp:k,maxHp:k,pa:T,maxPa:T,pm:I,maxPm:I,spd:H,jump:C,flying:o.flying,element:o.element,isBoss:o.isBoss,aiRole:o.team==="hero"?l?.aiRole??Pa[o.id]??"tactical":void 0,skills:m,equippedPassives:u,passiveId:h,ultimateId:b,classId:d?.id,druidForm:d?.id==="druid"?"human":void 0,baseSkills:d?.id==="druid"?[...m]:void 0,skillLevels:p,atk:v?.atk??o.atk??y,matk:v?.matk??o.matk??$,rangedAtk:v?.rangedAtk??o.rangedAtk??y,def:v?.def??o.def??D,mdef:v?.mdef??o.mdef??j,critPct:v?.critPct??0,evasionPct:v?.evasionPct??0,collisionBonusPct:v?.collisionBonusPct??0,vsFlyingBonusPct:v?.vsFlyingBonusPct??0,elemDmgPct:v?.elemDmgPct??0,healBonusPct:v?.healBonusPct??0,furyGainPct:v?.furyGainPct??0,startShield:v?.startShield??0,regenPerTurn:v?.regenPerTurn??0,kbBonus:v?.kbBonus??0,kbResist:o.kbResist??0,backstabBonusPct:v?.backstabBonusPct??0,highGroundBonusPct:v?.highGroundBonusPct??0,collisionDmgRedPct:v?.collisionDmgRedPct??0,turn1BonusPm:v?.turn1BonusPm??0,alive:!0,falling:!1,statuses:{burn:0,vulnerable:0,shield:0,bonusPm:0}}}),r=i.slice().sort((o,l)=>l.spd-o.spd||(o.team==="hero"?-1:1)).map(o=>o.id);return{stage:s,gridSize:s.gridSize,elevMap:s.elevMap.map(o=>o.slice()),props:{...s.props},units:i,turnOrder:r,activeIdx:0,turnNumber:1,fallKills:0,collisionDamageTotal:0,barrelExplosions:0,fury:15,ultimatesUsed:0,backstabsCount:0,xpEarnedThisBattle:{},levelsGainedThisBattle:{},undoStack:[],pendingLoot:_n(),lastBattleLoot:void 0,lootApplied:!1,campaignGraph:a,ended:!1,winner:null}}function ma(s,e,t,a,n){if(e<=0||s.ended)return;let i=n?.furyGainPct??0,r=i>0?Math.round(e*(1+i/100)):Math.round(e),o=s.fury;s.fury=Math.min(100,o+r);let l=s.fury-o;l>0&&t.push({type:"fury",amount:l,total:s.fury,ready:o<100&&s.fury>=100,reason:a})}function aa(s,e,t,a,n){if(!(!e||e.team!=="hero"||t<=0))if(s.xpEarnedThisBattle[e.id]=(s.xpEarnedThisBattle[e.id]??0)+t,n?.heroes[e.id]){let i=n.heroes[e.id],r=Vr(i,t);e.lvl=r.newLevel,e.xp=i.xp,r.levelsGained>0&&(e.maxHp+=r.levelsGained*10,e.hp=Math.min(e.maxHp,e.hp+r.levelsGained*10),s.levelsGainedThisBattle[e.id]=(s.levelsGainedThisBattle[e.id]??0)+r.levelsGained),lt(n),a.push({type:"xp",unitId:e.id,amount:t,newLevel:e.lvl,leveledUp:r.levelsGained>0,at:{x:e.x,y:e.y,layerId:e.layerId}})}else a.push({type:"xp",unitId:e.id,amount:t,newLevel:e.lvl,leveledUp:!1,at:{x:e.x,y:e.y,layerId:e.layerId}})}function el(s,e,t,a,n,i){if(e.team!=="enemy")return;let r=Zr(e.sprite,n,Math.random,s.pendingLoot.equipment);is(s.pendingLoot,r),t&&t.team==="hero"&&aa(s,t,i,a,n)}function Na(s,e,t,a,n,i,r,o){if(!e.alive||e.falling)return!1;let l=Math.max(0,Math.round(t)),d=0;return e.statuses.shield>0&&(d=Math.min(e.statuses.shield,l),e.statuses.shield-=d,l-=d),e.hp=Math.max(0,e.hp-l),n.push({type:"damage",unitId:e.id,amount:l,absorbed:d,at:{x:e.x,y:e.y,layerId:e.layerId},color:a,tag:i}),l>0&&e.team==="hero"&&ma(s,4,n,"dano",e),e.hp<=0?(e.alive=!1,n.push({type:"death",unitId:e.id,at:{x:e.x,y:e.y,layerId:e.layerId},ringout:!1}),el(s,e,r,n,o,e.isBoss?68:42),!0):!1}function Vi(s,e,t){if(s.ended)return s.winner;let a=s.units.some(i=>i.team==="hero"&&i.alive&&!i.falling);if(!s.units.some(i=>i.team==="enemy"&&i.alive&&!i.falling)){s.ended=!0,s.winner="hero";let i=zi(s),r=Qr(s.stage.id,i.rank);is(s.pendingLoot,r),s.lastBattleLoot=Ni(s.pendingLoot),t&&(Nr(t,s.stage.id,void 0,s.campaignGraph),Fr(t,s.stage.id,i.rank),Jr(t,s.pendingLoot),s.lootApplied=!0);for(let o of s.units.filter(l=>l.team==="hero"))aa(s,o,90,e,t);return t&&lt(t),e.push({type:"end",winner:"hero"}),"hero"}return a?null:(s.ended=!0,s.winner="enemy",s.lastBattleLoot=_n(),s.lootApplied=!1,e.push({type:"end",winner:"enemy"}),"enemy")}function os(s,e){let t=[];if(Vi(s,t,e))return t;for(let r=0;r<s.turnOrder.length;r++){let o=nn(s);if(o&&o.alive&&!o.falling)break;s.activeIdx=(s.activeIdx+1)%s.turnOrder.length,s.activeIdx===0&&s.turnNumber++}let a=nn(s);if(!a||!a.alive)return t;if(a.pa=a.maxPa,a.pm=a.maxPm+a.statuses.bonusPm,a.statuses.bonusPm=0,a.statuses.shield=0,a.transformedThisTurn=!1,s.undoStack=[],t.push({type:"turn-start",unitId:a.id,turnNumber:s.turnNumber}),s.turnNumber===1&&((a.startShield??0)>0&&(a.statuses.shield+=a.startShield,t.push({type:"shield",unitId:a.id,amount:a.startShield,at:{x:a.x,y:a.y,layerId:a.layerId}})),(a.turn1BonusPm??0)>0&&(a.pm+=a.turn1BonusPm,t.push({type:"status",unitId:a.id,status:"pm",label:`+${a.turn1BonusPm} PM`,at:{x:a.x,y:a.y,layerId:a.layerId}}))),(a.regenPerTurn??0)>0&&a.hp<a.maxHp){let r=Math.min(a.regenPerTurn,a.maxHp-a.hp);a.hp+=r,t.push({type:"heal",unitId:a.id,amount:r,at:{x:a.x,y:a.y,layerId:a.layerId}})}for(let{def:r,spec:o}of _a(a)){let l=!1,d="";if(o.turnStartShield&&(a.statuses.shield+=o.turnStartShield,t.push({type:"shield",unitId:a.id,amount:o.turnStartShield,at:{x:a.x,y:a.y,layerId:a.layerId}}),l=!0,d=`+${o.turnStartShield} Esc`),r.selfCastOnly){if(o.auraHeal&&a.hp<a.maxHp){let c=Math.min(o.auraHeal,a.maxHp-a.hp);a.hp+=c,t.push({type:"heal",unitId:a.id,amount:c,at:{x:a.x,y:a.y,layerId:a.layerId}}),l=!0,d=d||"Regenera\xE7\xE3o"}l&&t.push({type:"passive-trigger",unitId:a.id,name:r.name,label:d||"Regenera\xE7\xE3o",at:{x:a.x,y:a.y,layerId:a.layerId}});continue}if(o.auraHeal||o.auraShield){let c=!1;for(let p of s.units)if(!(!p.alive||p.falling||p.team!==a.team)&&st(a.x,a.y,p.x,p.y)<=2){if(o.auraHeal&&p.hp<p.maxHp){let m=Math.min(o.auraHeal,p.maxHp-p.hp);p.hp+=m,t.push({type:"heal",unitId:p.id,amount:m,at:{x:p.x,y:p.y,layerId:p.layerId}}),c=!0}o.auraShield&&(p.statuses.shield+=o.auraShield,t.push({type:"shield",unitId:p.id,amount:o.auraShield,at:{x:p.x,y:p.y,layerId:p.layerId}}),c=!0)}c&&(l=!0,d=d||"B\xEAn\xE7\xE3o")}l&&t.push({type:"passive-trigger",unitId:a.id,name:r.name,label:d,at:{x:a.x,y:a.y,layerId:a.layerId}})}if(a.statuses.burn>0&&(a.statuses.burn--,Na(s,a,8,"#fb923c",t,"QUEIMADURA",null,e),Vi(s,t,e)))return t;a.statuses.vulnerable>0&&a.statuses.vulnerable--;let n=vt(s,a);if((tt(s,a.x,a.y,a.layerId)==="shrine"||on(s,{x:a.x,y:a.y}).some(r=>{let o=Rt(s,r.x,r.y,n?.elev??0,a.layerId);return o?tt(s,o.x,o.y,o.layerId||void 0)==="shrine":!1}))&&a.alive&&a.hp<a.maxHp){let r=Math.min(12,a.maxHp-a.hp);a.hp+=r,t.push({type:"heal",unitId:a.id,amount:r,at:{x:a.x,y:a.y,layerId:a.layerId}})}return t}function tl(s,e){return s.ended?[]:(s.undoStack=[],s.activeIdx=(s.activeIdx+1)%s.turnOrder.length,s.activeIdx===0&&s.turnNumber++,os(s,e))}function al(s,e){let t=[],a=nn(s);if(!a||!a.alive||s.ended)return t;let n=$n(s,a).find(r=>r.x===e.x&&r.y===e.y&&(!e.layerId||r.layerId===e.layerId));if(!n)return t;s.undoStack.push({x:a.x,y:a.y,layerId:a.layerId,pm:a.pm,facing:a.facing});let i=n.path[n.path.length-2]??{x:a.x,y:a.y};return a.facing=Ko(e.x-i.x,e.y-i.y,a.facing),a.x=n.x,a.y=n.y,a.layerId=n.layerId,a.pm=Math.max(0,a.pm-n.cost),t.push({type:"move",unitId:a.id,path:n.path,facing:a.facing}),t}function nl(s){let e=[],t=nn(s);if(!t||!t.alive||s.ended)return e;let a=s.undoStack.pop();return a&&(t.x=a.x,t.y=a.y,t.layerId=a.layerId,t.pm=a.pm,t.facing=a.facing,e.push({type:"undo",unitId:t.id,to:{x:t.x,y:t.y,layerId:t.layerId},facing:t.facing})),e}function ss(s,e,t,a,n,i,r){let o=qt(s.props,s.stage,e.x,e.y,e.layerId);if(!o||o.prop!=="barrel-explosive"||n.has(o.key))return;n.add(o.key);let l=gt(s,e.x,e.y,e.layerId),d={x:e.x,y:e.y,layerId:(l?.layerId??e.layerId)||void 0};delete s.props[o.key],s.barrelExplosions++,t.push({type:"barrel-explode",at:{...d}}),t.push({type:"prop-destroy",at:{...d},prop:"barrel-explosive"}),a==="hero"&&ma(s,10,t,"barril",i),i&&a==="hero"&&aa(s,i,18,t,r);let c=[d];for(let m of on(s,d)){let u=Rt(s,m.x,m.y,l?.elev??0,d.layerId);u&&c.push({x:u.x,y:u.y,layerId:u.layerId||void 0})}let p=[];for(let m of c){let u=qt(s.props,s.stage,m.x,m.y,m.layerId);if(u?.prop==="barrel-explosive"&&!n.has(u.key)){ss(s,m,t,a,n,i,r);continue}u&&pr.has(u.prop)&&(delete s.props[u.key],t.push({type:"prop-destroy",at:{...m},prop:u.prop}));let h=qe(s,m.x,m.y,m.layerId);h&&(Na(s,h,28,"#fb923c",t,"EXPLOS\xC3O",i,r),h.alive&&(h.statuses.burn=Math.max(h.statuses.burn,2),t.push({type:"status",unitId:h.id,status:"burn",label:"QUEIMANDO",at:{x:h.x,y:h.y,layerId:h.layerId}}),p.push(h)))}for(let m of p)!m.alive||m.falling||m.x===d.x&&m.y===d.y&&(!d.layerId||m.layerId===d.layerId)||Fi(s,d,m,1,t,a,n,i,r)}function Fi(s,e,t,a,n,i,r=new Set,o,l,d=!1){if(!t.alive||t.falling)return!1;let c=Yt(s,e,t,a,o,d),p=Xt(e.x,e.y,t.x,t.y),m=d?{x:-p.x,y:-p.y}:p;if(c.outcome==="ringout")return t.x=c.to.x,t.y=c.to.y,t.hp=0,t.falling=!0,t.alive=!1,s.fallKills++,n.push({type:"ringout",unitId:t.id,at:{...c.to}}),n.push({type:"death",unitId:t.id,at:{...c.to},ringout:!0}),i==="hero"&&t.team==="enemy"&&ma(s,18,n,"ringout",o),el(s,t,o,n,l,t.isBoss?90:65),!0;if(c.outcome==="barrel-boom"){let h=m,b=c.to.x-h.x,f=c.to.y-h.y,g=Rt(s,b,f,c.destElev>=0?c.destElev:0,t.layerId);return(b!==t.x||f!==t.y)&&g&&(t.x=b,t.y=f,t.layerId=g.layerId||void 0),ss(s,c.to,n,i,r,o,l),t.alive&&(Na(s,t,c.collisionDmg,"#fde047",n,"COLIS\xC3O",o,l),s.collisionDamageTotal+=c.collisionDmg),!1}if(c.outcome==="collision-unit"){let h=m,b=c.to.x-h.x,f=c.to.y-h.y,g=Rt(s,b,f,c.destElev>=0?c.destElev:0,t.layerId),v=g?.layerId||void 0;if((b!==t.x||f!==t.y)&&g&&!qe(s,b,f,v)){let T={x:t.x,y:t.y,layerId:t.layerId};t.x=b,t.y=f,t.layerId=v,n.push({type:"push",unitId:t.id,from:T,to:{x:b,y:f,layerId:v},kind:"slide"})}let k=c.blockerId?Di(s,c.blockerId):null;return n.push({type:"collision",unitId:t.id,blockerId:c.blockerId,amount:c.collisionDmg,at:{...c.to}}),Na(s,t,c.collisionDmg,"#fde047",n,"COLIS\xC3O",o,l),s.collisionDamageTotal+=c.collisionDmg,k&&k.alive&&(Na(s,k,c.collisionDmg,"#fde047",n,"COLIS\xC3O",o,l),s.collisionDamageTotal+=c.collisionDmg),o&&i==="hero"&&(ma(s,7,n,"colisao",o),aa(s,o,12,n,l)),!1}if(c.outcome==="collision-prop"){let h=m,b=c.to.x-h.x,f=c.to.y-h.y,g=Rt(s,b,f,c.destElev>=0?c.destElev:0,t.layerId),v=g?.layerId||void 0;if((b!==t.x||f!==t.y)&&g&&!qe(s,b,f,v)){let k={x:t.x,y:t.y,layerId:t.layerId};t.x=b,t.y=f,t.layerId=v,n.push({type:"push",unitId:t.id,from:k,to:{x:b,y:f,layerId:v},kind:"slide"})}if(n.push({type:"collision",unitId:t.id,amount:c.collisionDmg,at:{...c.to}}),Na(s,t,c.collisionDmg,"#fde047",n,"COLIS\xC3O",o,l),s.collisionDamageTotal+=c.collisionDmg,c.propType==="crate"||c.propType==="barrel"){let k=qt(s.props,s.stage,c.to.x,c.to.y,c.to.layerId);k&&(delete s.props[k.key],n.push({type:"prop-destroy",at:{...c.to},prop:c.propType}))}return o&&i==="hero"&&(ma(s,7,n,"colisao",o),aa(s,o,12,n,l)),!1}let u={x:t.x,y:t.y,layerId:t.layerId};return t.x=c.to.x,t.y=c.to.y,t.layerId=c.to.layerId,c.outcome==="fall-drop"?(n.push({type:"push",unitId:t.id,from:u,to:{...c.to},kind:"drop"}),Na(s,t,c.fallDmg,"#fb923c",n,"QUEDA",o,l),o&&i==="hero"&&(ma(s,7,n,"queda",o),aa(s,o,12,n,l)),!1):(n.push({type:"push",unitId:t.id,from:u,to:{...c.to},kind:"slide"}),!1)}function il(s,e,t,a,n,i){let r=i?.rng??Math.random,o=[];if(s.ended||!e.alive||e.falling)return o;let d=Ea(s,e,t).find(B=>B.x===a.x&&B.y===a.y&&(!a.layerId||B.layerId===a.layerId));if(!d)return o;let c=!!t.isUltimate;if(t.kind==="transform"&&e.transformedThisTurn)return o;if(c){if(s.fury<100)return o;s.fury=0,s.ultimatesUsed++,o.push({type:"fury",amount:-100,total:0,ready:!1,reason:"ultimate"}),o.push({type:"ultimate",casterId:e.id,skillId:t.id,name:t.name,color:t.color})}else{if(e.pa<t.pa)return o;e.pa-=t.pa}let p={x:d.x,y:d.y,layerId:d.layerId},m=vt(s,e);if(s.undoStack=[],t.selfCastOnly||(e.facing=Ko(p.x-e.x,p.y-e.y,e.facing)),o.push({type:"attack",casterId:e.id,skillId:t.id,targetCoord:{...p},color:t.color}),t.kind==="transform"&&t.transformsTo){if(e.transformedThisTurn)return e.pa+=c?0:t.pa,o;e.transformedThisTurn=!0;let B=t.transformsTo;e.baseSkills||(e.baseSkills=[...e.skills]);let P=Math.max(1,t.level||1);if(e.druidForm=B,B==="wolf"?(e.sprite="druid-wolf",e.skills=["mordida_voraz","bote_lobo","forma_urso","forma_humana"],e.skillLevels.mordida_voraz=Math.max(e.skillLevels.mordida_voraz??0,P),e.skillLevels.bote_lobo=Math.max(e.skillLevels.bote_lobo??0,P),e.skillLevels.forma_humana=Math.max(e.skillLevels.forma_humana??0,P),(e.skillLevels.forma_urso??0)===0&&(e.skillLevels.forma_urso=1)):B==="bear"?(e.sprite="druid-bear",e.skills=["patada_sismica","rugido_protetor","forma_lobo","forma_humana"],e.skillLevels.patada_sismica=Math.max(e.skillLevels.patada_sismica??0,P),e.skillLevels.rugido_protetor=Math.max(e.skillLevels.rugido_protetor??0,P),e.skillLevels.forma_humana=Math.max(e.skillLevels.forma_humana??0,P),(e.skillLevels.forma_lobo??0)===0&&(e.skillLevels.forma_lobo=1)):(e.sprite="druid",e.skills=e.baseSkills.length>0?[...e.baseSkills]:["forma_lobo","forma_urso","espinhos_juno","vigor_selvagem"]),o.push({type:"transform",unitId:e.id,form:B,sprite:e.sprite,at:{x:e.x,y:e.y,layerId:e.layerId}}),t.heal){let L=qi(e,t.heal),F=Math.min(L,e.maxHp-e.hp);e.hp=Math.min(e.maxHp,e.hp+L),o.push({type:"heal",unitId:e.id,amount:F||L,at:{x:e.x,y:e.y,layerId:e.layerId}})}return t.cleanseBurn&&e.statuses.burn>0&&(e.statuses.burn=0,o.push({type:"status",unitId:e.id,status:"cleanse",label:"PURIFICADO",at:{x:e.x,y:e.y,layerId:e.layerId}})),t.shield&&(e.statuses.shield+=t.shield,o.push({type:"shield",unitId:e.id,amount:t.shield,at:{x:e.x,y:e.y,layerId:e.layerId}})),t.grantPm&&(e.pm+=t.grantPm,o.push({type:"status",unitId:e.id,status:"pm",label:`+${t.grantPm} PM`,at:{x:e.x,y:e.y,layerId:e.layerId}})),e.team==="hero"&&ma(s,3,o,"metamorfose",e),aa(s,e,12,o,n),o}if(t.kind==="summon"&&t.summonProp){let B=Ie(p.x,p.y,p.layerId);return s.props[B]=t.summonProp,o.push({type:"status",unitId:e.id,status:"pm",label:t.summonProp==="barrel-explosive"?"BARRIL!":"ROCHA!",at:{...p}}),e.team==="hero"&&ma(s,3,o,"alquimia",e),aa(s,e,14,o,n),o}if(t.kind==="leap"){let B=[{x:e.x,y:e.y,layerId:e.layerId},{...p}];return e.x=p.x,e.y=p.y,e.layerId=p.layerId,o.push({type:"move",unitId:e.id,path:B,facing:e.facing}),t.shield&&(e.statuses.shield+=t.shield,o.push({type:"shield",unitId:e.id,amount:t.shield,at:{x:e.x,y:e.y,layerId:e.layerId}})),t.grantPm&&(e.pm+=t.grantPm,o.push({type:"status",unitId:e.id,status:"pm",label:`+${t.grantPm} PM`,at:{x:e.x,y:e.y,layerId:e.layerId}})),aa(s,e,12,o,n),o}let u={x:e.x,y:e.y,layerId:m?.layerId||void 0};if(t.kind==="dash"){let B=Xt(e.x,e.y,p.x,p.y),P=p.x-B.x,L=p.y-B.y;if(P!==e.x||L!==e.y){let z=Rt(s,P,L,m?.elev??0,e.layerId)?.layerId||void 0,Y=[{x:e.x,y:e.y,layerId:e.layerId},{x:P,y:L,layerId:z}];e.x=P,e.y=L,e.layerId=z,o.push({type:"move",unitId:e.id,path:Y,facing:e.facing})}u={x:e.x,y:e.y,layerId:e.layerId}}let h=ai(s,t,p);if(t.kind==="heal"||t.kind==="buff"){let B=!1,P=t.heal?qi(e,t.heal):0;for(let F of h){let z=qe(s,F.x,F.y,F.layerId);if(!(!z||z.team!==e.team)){if(B=!0,P>0){let Y=Math.min(P,z.maxHp-z.hp);z.hp=Math.min(z.maxHp,z.hp+P),o.push({type:"heal",unitId:z.id,amount:Y||P,at:{x:z.x,y:z.y,layerId:z.layerId}})}t.cleanseBurn&&z.statuses.burn>0&&(z.statuses.burn=0,o.push({type:"status",unitId:z.id,status:"cleanse",label:"PURIFICADO",at:{x:z.x,y:z.y,layerId:z.layerId}})),t.shield&&(z.statuses.shield+=t.shield,o.push({type:"shield",unitId:z.id,amount:t.shield,at:{x:z.x,y:z.y,layerId:z.layerId}})),t.grantPm&&(z.pm+=t.grantPm,o.push({type:"status",unitId:z.id,status:"pm",label:`+${t.grantPm} PM`,at:{x:z.x,y:z.y,layerId:z.layerId}}))}}B&&(!c&&e.team==="hero"&&ma(s,3,o,"suporte",e),aa(s,e,c?28:18,o,n));let L=Ma(e,t);if(L>0&&t.aoe==="global"){let F={x:e.x,y:e.y,layerId:e.layerId},z=s.units.filter(Y=>Y.alive&&!Y.falling&&Y.team!==e.team&&st(e.x,e.y,Y.x,Y.y)<=2);for(let Y of z)!Y.alive||Y.falling||Fi(s,F,Y,L,o,e.team,new Set,e,n);Vi(s,o,n)}return o}let b=new Set,f=[],g=!1,v=0,k=!1;if(t.shield&&!c&&(e.statuses.shield+=t.shield,o.push({type:"shield",unitId:e.id,amount:t.shield,at:{x:e.x,y:e.y,layerId:e.layerId}})),(t.shield||t.grantPm)&&c)for(let B of h){let P=qe(s,B.x,B.y,B.layerId);P&&P.team===e.team&&(t.shield&&(P.statuses.shield+=t.shield,o.push({type:"shield",unitId:P.id,amount:t.shield,at:{x:P.x,y:P.y,layerId:P.layerId}})),t.grantPm&&P.id===e.id&&(P.pm+=t.grantPm,k=!0,o.push({type:"status",unitId:P.id,status:"pm",label:`+${t.grantPm} PM`,at:{x:P.x,y:P.y,layerId:P.layerId}})))}let T=new Map,I=_a(e),H=0,C=Ma(e,t);for(let B of h){let P=qe(s,B.x,B.y,B.layerId);if(P&&P.id!==e.id&&P.team!==e.team){let L=!!(t.aoe&&t.aoe!=="single"&&t.element!=="physical");if(!c&&!L&&(P.evasionPct??0)>0&&r()*100<P.evasionPct){o.push({type:"damage",unitId:P.id,amount:0,absorbed:0,at:{x:P.x,y:P.y,layerId:P.layerId},color:"#38bdf8",tag:"ESQUIVA!"});continue}g=!0;let z=sn(s,e,P,t,u),Y=[],te=z.dmg;if((e.critPct??0)>0&&r()*100<e.critPct&&(te=Math.round(te*1.5),Y.push("CR\xCDTICO!")),z.elevModPct>0){Y.push("ALTURA\u2191"),v+=5;for(let{id:V,def:le,spec:ae}of I)ae.extraElevPct&&T.set(V,{name:le.name,label:"Vantagem!"})}if(z.facingTag==="backstab"){Y.push("COSTAS!"),v+=10,s.backstabsCount++,H++;for(let{id:V,def:le,spec:ae}of I)ae.extraBackstabPct&&T.set(V,{name:le.name,label:"Golpe Letal!"})}else z.facingTag==="flank"&&(Y.push("FLANCO"),v+=4);if(z.lightBonus&&Y.push("LUZ\u2605"),e.druidForm==="wolf"||e.druidForm==="bear")for(let{id:V,def:le,spec:ae}of I)ae.beastBonusDmgPct&&T.set(V,{name:le.name,label:"F\xFAria Bestial!"});Na(s,P,te,t.color,o,Y.join(" "),e,n),P.alive&&t.appliesVulnerable&&(P.statuses.vulnerable=Math.max(P.statuses.vulnerable,t.appliesVulnerable),o.push({type:"status",unitId:P.id,status:"vulnerable",label:"VULNER\xC1VEL",at:{x:P.x,y:P.y,layerId:P.layerId}})),P.alive&&t.appliesBurn&&(P.statuses.burn=Math.max(P.statuses.burn,t.appliesBurn),o.push({type:"status",unitId:P.id,status:"burn",label:"QUEIMANDO",at:{x:P.x,y:P.y,layerId:P.layerId}})),P.alive&&(C>0||t.pull&&t.pull>0)&&f.push(P)}}g&&(t.grantPm&&!k&&(e.pm+=t.grantPm,o.push({type:"status",unitId:e.id,status:"pm",label:`+${t.grantPm} PM`,at:{x:e.x,y:e.y,layerId:e.layerId}})),!c&&e.team==="hero"&&ma(s,5+Math.min(10,Math.round(v*.5)),o,"golpe",e),aa(s,e,c?32:18,o,n));for(let B of h){let P=qt(s.props,s.stage,B.x,B.y,B.layerId);P&&(P.prop==="barrel-explosive"?ss(s,B,o,e.team,b,e,n):(P.prop==="crate"||P.prop==="barrel")&&(delete s.props[P.key],o.push({type:"prop-destroy",at:{...B},prop:P.prop})))}for(let{name:B,label:P}of T.values())o.push({type:"passive-trigger",unitId:e.id,name:B,label:P,at:{x:e.x,y:e.y,layerId:e.layerId}});for(let B of f)!B.alive||B.falling||(C>0?Fi(s,u,B,C,o,e.team,b,e,n,!1):t.pull&&t.pull>0&&Fi(s,u,B,t.pull,o,e.team,b,e,n,!0));let y=o.filter(B=>B.type==="ringout").length,$=o.filter(B=>B.type==="barrel-explode").length,D=o.filter(B=>B.type==="collision").length,j={x:p.x,y:p.y,layerId:p.layerId};return y>=2?o.push({type:"combo",label:"RING-OUT DUPLO!",sub:`${y} inimigos arremessados`,color:"#fb7185",at:j}):$>=2?o.push({type:"combo",label:"REA\xC7\xC3O EM CADEIA!",sub:`${$} barris detonados`,color:"#fb923c",at:j}):D>=2?o.push({type:"combo",label:"COMBO DE COLIS\xC3O!",sub:`${D} impactos seguidos`,color:"#fde047",at:j}):H>=1&&(y>=1||D>=1||$>=1)&&o.push({type:"combo",label:"EMBOSCADA PERFEITA!",sub:"Costas + Rea\xE7\xE3o T\xE1tica",color:"#a78bfa",at:j}),Vi(s,o,n),o}function ol(s,e){let t=Di(s,e);t&&(t.falling=!1)}function sl(s){return s.units.find(e=>e.alive&&!e.falling&&e.team==="enemy"&&e.isBoss)??null}function rl(s,e=6){let t=[];if(s.turnOrder.length===0)return t;let a=s.activeIdx,n=0;for(;t.length<e&&n<s.turnOrder.length*e;){n++;let i=Di(s,s.turnOrder[a]);i&&i.alive&&!i.falling&&t.push(i),a=(a+1)%s.turnOrder.length}return t}var fc={aggressive:{elevWeight:2,distPull:3.8,allyProximity:0,dmgMult:1.55,killBonus:78,backstabBonus:20,highGroundDmgBonus:12,ringoutBonus:190,barrelBonus:42,healThreshold:.35,healMult:.95,healCritBonus:20,buffHpThreshold:.4,buffScore:16,peelKbBonus:0},tactical:{elevWeight:6.5,distPull:2.2,preferRangeBand:[2,4],allyProximity:1,dmgMult:1.2,killBonus:60,backstabBonus:26,highGroundDmgBonus:22,ringoutBonus:185,barrelBonus:44,healThreshold:.72,healMult:1.5,healCritBonus:35,buffHpThreshold:.65,buffScore:26,peelKbBonus:8},guardian:{elevWeight:2.5,distPull:2.8,allyProximity:4.5,dmgMult:1.05,killBonus:50,backstabBonus:12,highGroundDmgBonus:10,ringoutBonus:165,barrelBonus:26,healThreshold:.7,healMult:1.4,healCritBonus:30,buffHpThreshold:.98,buffScore:58,peelKbBonus:22},support:{elevWeight:4.2,distPull:.4,preferRangeBand:[3,5],allyProximity:3.6,dmgMult:.85,killBonus:40,backstabBonus:10,highGroundDmgBonus:10,ringoutBonus:145,barrelBonus:22,healThreshold:.92,healMult:2.35,healCritBonus:72,buffHpThreshold:.95,buffScore:48,peelKbBonus:14}};function gc(s,e){let t=vt(s,e);return tt(s,e.x,e.y,e.layerId)==="shrine"?!0:on(s,{x:e.x,y:e.y}).some(a=>{let n=Rt(s,a.x,a.y,t?.elev??0,e.layerId);return n?tt(s,n.x,n.y,n.layerId||void 0)==="shrine":!1})}function ll(s,e,t){if(e.length===0)return{count:0,lethalCount:0};let a=new Set,n=new Set,i=[],r=[...e];for(;r.length>0;){let d=r.shift(),c=qt(s.props,s.stage,d.x,d.y,d.layerId);if(!c||c.prop!=="barrel-explosive"||a.has(c.key))continue;a.add(c.key);let p=gt(s,d.x,d.y,d.layerId),m={x:d.x,y:d.y,layerId:(p?.layerId??d.layerId)||void 0},u=[m];for(let h of on(s,m)){let b=Rt(s,h.x,h.y,p?.elev??0,m.layerId);b&&u.push({x:b.x,y:b.y,layerId:b.layerId||void 0})}for(let h of u){let b=Ie(h.x,h.y,h.layerId);n.has(b)||(n.add(b),i.push(h));let f=qt(s.props,s.stage,h.x,h.y,h.layerId);f?.prop==="barrel-explosive"&&!a.has(f.key)&&r.push(h)}}let o=0,l=0;for(let d of i){let c=qe(s,d.x,d.y,d.layerId);c&&c.team===t&&(o++,c.hp-c.statuses.shield<=28&&l++)}return{count:o,lethalCount:l}}function dl(s,e,t){let a=s.units.filter(u=>u.team!==e.team&&u.alive&&!u.falling);if(a.length===0)return{};let n=s.units.filter(u=>u.team===e.team&&u.id!==e.id&&u.alive&&!u.falling),i=e.team==="hero"?e.aiRole??"tactical":"aggressive",r=fc[i],o=[null,...$n(s,e).filter(u=>{let h=qe(s,u.x,u.y,u.layerId);return!h||h.id===e.id}).map(u=>({x:u.x,y:u.y,layerId:u.layerId}))],l=e.skills.map(u=>Ta(e,u,t)).filter(u=>u!==null).filter(u=>!u.isPassive&&u.pa<=e.pa&&u.kind!=="leap");if(e.team==="hero"&&s.fury>=100&&e.ultimateId){let u=Ta(e,e.ultimateId,t);u&&!u.isPassive&&!l.some(h=>h.id===u.id)&&l.push(u)}let d=l.some(u=>u.kind==="damage"&&!u.isUltimate&&u.maxRange>=3),c=n.some(u=>u.hp<u.maxHp*.65),p=-99999,m={};for(let u of o){let h=e.x,b=e.y,f=e.layerId;u&&(e.x=u.x,e.y=u.y,e.layerId=u.layerId);let g=tn(s,e),v=Math.min(...a.map(C=>st(e.x,e.y,C.x,C.y))),k=-v*r.distPull;if(r.preferRangeBand&&(d||i==="support")){let[C,y]=r.preferRangeBand;v<C?k=-(C-v)*5.2:v>y?k=-(v-y)*2.4:k=6}let T=0;if(n.length>0&&r.allyProximity>0){let C=Math.min(...n.map(y=>st(e.x,e.y,y.x,y.y)));if(T=C<=2?r.allyProximity*2.2:C<=3?r.allyProximity:0,i==="guardian"&&c){let y=n.filter(D=>D.hp<D.maxHp*.65),$=Math.min(...y.map(D=>st(e.x,e.y,D.x,D.y)));T+=Math.max(0,4-$)*3.5}}let I=e.hp<e.maxHp*.85&&gc(s,e)?8+(1-e.hp/e.maxHp)*14:0,H=g*r.elevWeight+k+T+I;H>p&&(p=H,m=u?{moveTo:u}:{});for(let C of l){let y=Ea(s,e,C);for(let $ of y){let D=Oi(s,e,C,$);if(!D.valid)continue;let j=H;if(C.isUltimate&&C.kind==="heal"&&C.aoe==="global"){let B=[e,...n],P=0,L=0,F=0,z=0;for(let re of B){let fe=re.maxHp-re.hp;re.hp<re.maxHp*.85&&P++,re.hp<re.maxHp*.55&&L++,C.cleanseBurn&&re.statuses.burn>0&&F++,z+=Math.min(fe,C.heal??0)}let Y=0,te=0,V=[],le=C.kb?a.filter(re=>st(e.x,e.y,re.x,re.y)<=2):[];if(C.kb&&le.length>0){let re={x:e.x,y:e.y,layerId:e.layerId};for(let fe of le){let _=Yt(s,re,fe,C.kb,e);_.outcome==="ringout"?(Y++,te+=r.ringoutBonus):_.outcome==="barrel-boom"?V.push(_.to):_.outcome==="collision-unit"||_.outcome==="collision-prop"?te+=26+r.peelKbBonus:_.outcome==="fall-drop"?te+=28+r.peelKbBonus:_.outcome==="slide"&&P>0&&(te+=10+r.peelKbBonus)}}let ae=ll(s,V,e.team);ae.count>0?te-=ae.count*125+ae.lethalCount*55:V.length>0&&(te+=78*V.length);let he=L>=1||P>=2||F>=1||z>=55,Q=Y>=1||le.length>=2&&P>=1;if(!he&&!Q)continue;j+=z*1.45+L*65+F*35+n.length*10+te+45}else if(C.kind==="heal"){let B=qe(s,$.x,$.y,$.layerId);if(B&&B.team===e.team&&B.hp<B.maxHp*r.healThreshold){let P=B.maxHp-B.hp;j+=Math.min(P,C.heal??0)*r.healMult+(B.hp<B.maxHp*.5?r.healCritBonus:0)}else continue}else if(C.kind==="buff"){let B=D.affectedTiles.some(L=>{let F=qe(s,L.x,L.y,L.layerId);return F&&F.team===e.team&&F.id!==e.id});if((e.hp<e.maxHp*r.buffHpThreshold||i==="guardian"&&e.statuses.shield<12||i==="support"&&B)&&C.shield)j+=r.buffScore+(B?18:0);else continue}else if(C.kind==="summon")if(C.summonProp==="barrel-explosive"){let B=0,P=0;for(let L of a)st($.x,$.y,L.x,L.y)<=1&&B++;for(let L of[e,...n])st($.x,$.y,L.x,L.y)<=1&&P++;if(B>0&&P===0)j+=36+B*24;else continue}else continue;else{let B=!1,P=0,L=0,F=!1,z=0,Y=!1,te=0;for(let ae of D.affectedTiles){let he=qe(s,ae.x,ae.y,ae.layerId);if(he)if(he.team!==e.team){B=!0,P++,he.isBoss&&(F=!0);let Q=C.isUltimate?sn(s,e,he,C).dmg:D.dmg??C.dmg??0;j+=Q*r.dmgMult,Q>=he.hp&&(L++,j+=r.killBonus),D.facingTag==="backstab"&&(j+=r.backstabBonus),D.elevModPct>0&&(j+=r.highGroundDmgBonus),(D.lightBonus||C.isUltimate&&C.bonusVsFlying&&he.flying)&&(j+=14)}else if(C.isUltimate&&C.shield){let Q=he.hp<he.maxHp*.85;he.id===e.id?(j+=Q?18:6,Q&&(Y=!0)):(z++,j+=Q?30:16,Q&&(Y=!0))}else C.isUltimate||(j-=55)}let V=[];if(D.triggersBarrel)for(let ae of D.affectedTiles)tt(s,ae.x,ae.y,ae.layerId)==="barrel-explosive"&&V.push(ae);for(let ae of D.knockbacks)ae.outcome==="ringout"?(te++,j+=r.ringoutBonus):ae.outcome==="barrel-boom"?V.push(ae.to):ae.outcome==="collision-unit"||ae.outcome==="collision-prop"?j+=26+r.peelKbBonus:ae.outcome==="fall-drop"?j+=28+r.peelKbBonus:ae.outcome==="slide"&&c&&(j+=r.peelKbBonus);let le=ll(s,V,e.team);if(le.count>0)j-=le.count*125+le.lethalCount*55;else{D.triggersBarrel&&(j+=r.barrelBonus);for(let ae of D.knockbacks)ae.outcome==="barrel-boom"&&(j+=78)}if(!B&&(e.team==="enemy"||!D.triggersBarrel))continue;if(C.isUltimate){let ae=D.triggersBarrel&&le.count===0;if(!(P>=2||te>=1||ae||P>=1&&(L>=1||F||a.length===1||z>=2||z>=1&&Y)))continue;j+=55+Math.max(0,P-1)*20}}j>p&&(p=j,m={moveTo:u??void 0,skill:C,targetCoord:$})}}e.x=h,e.y=b,e.layerId=f}return m}var Gi=class{constructor(e,t,a,n,i){S(this,"state");S(this,"save");S(this,"campaignGraph");S(this,"skills");this.skills=t,this.save=a??za(),this.campaignGraph=i,this.state=zn(e,this.save,n,i)}setCampaignGraph(e){this.campaignGraph=e,this.state.campaignGraph=e}loadStage(e,t){return this.state=zn(e,this.save,t,this.campaignGraph),os(this.state,this.save)}getLastBattleLoot(){return this.state.ended&&this.state.winner==="hero"&&this.state.lastBattleLoot?Ni(this.state.lastBattleLoot):_n()}replaceSave(e){this.save=e}getHeroDerivedStats(e){let t=this.save.heroes[e];if(!t)return null;let a=this.state.stage.spawns.find(n=>n.id===e);return _t(e,t,a,this.save.ownedEquipment)}previewHeroRoStats(e,t){let a=this.save.heroes[e];if(!a)return null;let n=this.state.stage.spawns.find(i=>i.id===e);return gr(e,a,t,n,this.save.ownedEquipment)}applyHeroRoStats(e,t){return Ir(this.save,e,t)}resetHeroRoStats(e){return Pr(this.save,e)}equipHeroItem(e,t,a){return Rr(this.save,e,t,a)}unequipHeroSlot(e,t){return Ar(this.save,e,t)}equipHeroCard(e,t,a,n=!1){return Br(this.save,e,t,a,{allowTransfer:n})}unequipHeroCard(e,t){return jr(this.save,e,t)}equipHeroSkill(e,t){return Hr(this.save,e,t)}unequipHeroSkill(e,t){return $r(this.save,e,t)}setHeroEquippedSkills(e,t){return Dr(this.save,e,t)}getHeroSkillPool(e){return Lr(this.save,e)}isStageUnlocked(e){return zr(this.save,e,this.campaignGraph)}upgradeSkill(e,t){return qr(this.save,e,t)}canEvolve(e){return Or(this.save,e)}getHeroClass(e){return rn(e,this.save.heroes[e]?.classId)}evolveClass(e,t){let a=_r(this.save,e,t);if(a){let n=this.state.units.find(o=>o.id===e),i=rn(e,t),r=this.save.heroes[e];if(n&&r){let o=n.maxHp,l=this.state.stage.spawns.find(u=>u.id===e),d=_t(e,r,l,this.save.ownedEquipment),c=(r.equippedSkills??[]).filter(u=>!!Ce[u]&&!Ce[u].isUltimate&&(r.skills[u]??0)>=1).slice(0,xt),p=c.filter(u=>!Ce[u].isPassive),m=c.filter(u=>Ce[u].isPassive);n.classId=i.id,n.name=i.name,n.role=i.role,n.emblem=i.emblem,n.emblemBg=i.emblemBg,n.sprite=i.sprite,n.equippedPassives=m,n.passiveId=m[0],n.ultimateId=i.ultimateId,n.druidForm=i.id==="druid"?"human":void 0,n.baseSkills=i.id==="druid"?[...p]:void 0,n.skillLevels={...r.skills,...i.ultimateId?{[i.ultimateId]:1}:{}},n.skills=p,n.maxHp=d.maxHp,n.hp=Math.min(n.maxHp,n.hp+Math.max(0,n.maxHp-o)),n.maxPm=d.maxPm,n.pm=Math.max(n.pm,n.maxPm),n.spd=d.spd,n.jump=d.jump,n.atk=d.atk,n.matk=d.matk,n.rangedAtk=d.rangedAtk,n.def=d.def,n.mdef=d.mdef,n.critPct=d.critPct,n.evasionPct=d.evasionPct,n.collisionBonusPct=d.collisionBonusPct,n.vsFlyingBonusPct=d.vsFlyingBonusPct,n.elemDmgPct=d.elemDmgPct,n.healBonusPct=d.healBonusPct,n.furyGainPct=d.furyGainPct,n.startShield=d.startShield,n.regenPerTurn=d.regenPerTurn,n.kbBonus=d.kbBonus,n.backstabBonusPct=d.backstabBonusPct,n.highGroundBonusPct=d.highGroundBonusPct,n.collisionDmgRedPct=d.collisionDmgRedPct,n.turn1BonusPm=d.turn1BonusPm}}return a}setFury(e){this.state.fury=Math.max(0,Math.min(100,Math.round(e)))}setAIRole(e,t){let a=Cr(this.save,e,t);if(a){let n=this.state.units.find(i=>i.id===e);n&&(n.aiRole=t)}return a}getActive(){return nn(this.state)}getUnitAt(e,t,a){return qe(this.state,e,t,a)}getElev(e,t,a){return ca(this.state,e,t,a)}getTerrain(e,t,a){return $i(this.state,e,t,a)}getProp(e,t,a){return tt(this.state,e,t,a)}getSkillDef(e){return this.skills[e]??null}getActiveSkill(e){let t=this.getActive();return t?Ta(t,e,this.skills):null}getActiveUltimate(){let e=this.getActive();return!e||!e.ultimateId?null:Ta(e,e.ultimateId,this.skills)}getFury(){return this.state.fury}canCastUltimate(){let e=this.getActive();return!!(e&&e.team==="hero"&&e.ultimateId&&this.state.fury>=100&&!this.state.ended)}getReachableForActive(){let e=this.getActive();return!e||!e.alive||this.state.ended?[]:$n(this.state,e)}getSkillTilesForActive(e){let t=this.getActive();if(!t||this.state.ended)return[];let a=Ta(t,e,this.skills);return a?Ea(this.state,t,a):[]}preview(e,t){let a=this.getActive();if(!a)return null;let n=Ta(a,e,this.skills);return n?Oi(this.state,a,n,t):null}canUndoMove(){return this.state.undoStack.length>0&&!this.state.ended}moveActive(e){return al(this.state,e)}undoMove(){return nl(this.state)}castSkill(e,t){let a=this.getActive();if(!a)return[];let n=Ta(a,e,this.skills);return n?il(this.state,a,n,t,this.save):[]}endTurn(){return tl(this.state,this.save)}decideAI(){let e=this.getActive();return!e||!e.alive||this.state.ended?{}:dl(this.state,e,this.skills)}completeFall(e){ol(this.state,e)}getBoss(){return sl(this.state)}getTurnRibbon(e=6){return rl(this.state,e)}getBattleXpSummaries(){return this.state.units.filter(e=>e.team==="hero").map(e=>{let t=this.state.levelsGainedThisBattle[e.id]??0;return{unitId:e.id,name:e.name,sprite:e.sprite,xpGained:this.state.xpEarnedThisBattle[e.id]??0,levelsGained:t,newLevel:this.save.heroes[e.id]?.level??e.lvl,skillPointsEarned:t}})}};function rs(){return typeof window<"u"&&(window.location.protocol==="http:"||window.location.protocol==="https:")}async function si(){if(!rs())return{stages:[],diskAvailable:!1};try{let s=await fetch("/api/stages",{cache:"no-store"});if(s.ok){let e=await s.json();if(Array.isArray(e?.stages))return{stages:e.stages.map(a=>wa(JSON.stringify(a)).stage).filter(a=>!!a),diskAvailable:!0}}}catch{}try{let s=await fetch("./assets/stages/index.json",{cache:"no-store"});if(!s.ok)return{stages:[],diskAvailable:!1};let e=await s.json(),t=Array.isArray(e?.files)?e.files:[],a=[];for(let n of t)if(!(!n.fileName||typeof n.fileName!="string")&&!(n.fileName.includes("/")||n.fileName.includes("\\")||n.fileName.includes("..")))try{let i=await fetch(`./assets/stages/${encodeURIComponent(n.fileName)}`,{cache:"no-store"});if(!i.ok)continue;let r=wa(await i.text()).stage;r&&a.push(r)}catch{}return{stages:a,diskAvailable:!1}}catch{return{stages:[],diskAvailable:!1}}}async function cl(s){if(rs())try{let t=await fetch("/api/stages/save",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({stage:s})});if(t.ok){let a=await t.json();if(a?.ok)return en(s),{ok:!0,savedTo:"disk",fileName:a.fileName}}}catch{}let e=en(s);return e.ok?{ok:!0,savedTo:"local"}:{ok:!1,savedTo:"local",error:e.error}}async function pl(s){if(rs())try{if((await fetch(`/api/stages/${encodeURIComponent(s)}`,{method:"DELETE"})).ok)return{ok:!0,deletedFrom:"disk"}}catch{}return{ok:!0,deletedFrom:"local"}}var fa={"cliff-of-harpies":{mapX:20,mapY:62,flowX:70,flowY:165,region:"Borda Sul \u2022 Manh\xE3",nextIds:["broken-wind-bridge"],isStart:!0},"broken-wind-bridge":{mapX:50,mapY:31,flowX:370,flowY:165,region:"Desfiladeiro \u2022 Vento",nextIds:["shattered-sky-altar"]},"shattered-sky-altar":{mapX:78,mapY:40,flowX:670,flowY:165,region:"Cume Solar \u2022 Ocaso",nextIds:[]}};function Ui(s){let e=Math.max(1,Math.floor(s)),t=[[100,"C"],[90,"XC"],[50,"L"],[40,"XL"],[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]],a=e,n="";for(let[i,r]of t)for(;a>=i;)n+=r,a-=i;return n}function ha(s,e,t){return Math.max(e,Math.min(t,s))}function Nt(s){return{version:1,nodes:s.nodes.map(e=>({...e,nextIds:[...e.nextIds]}))}}function Kt(s=Ge){let e=s.filter(n=>n.number!==99||!!fa[n.id]),t=e.length>0?e:Ge;return{version:1,nodes:t.map((n,i)=>{let r=fa[n.id],o=i+1<t.length?t[i+1].id:null;return{stageId:n.id,flowX:r?.flowX??70+i*300,flowY:r?.flowY??165,mapX:r?.mapX??ha(18+i*24,8,92),mapY:r?.mapY??ha(58-i%2*22,12,86),nextIds:r?r.nextIds.filter(l=>t.some(d=>d.id===l)):o?[o]:[],...i===0||r?.isStart?{isStart:!0}:{},...r?.region?{region:r.region}:{}}})}}function ri(s,e){if(!s||typeof s!="object")return Kt(e??Ge);let t=s;if(!Array.isArray(t.nodes))return Kt(e??Ge);let a=e?new Set(e.map(o=>o.id)):null,n=new Set,i=[];for(let o=0;o<t.nodes.length;o++){let l=t.nodes[o];if(!l||typeof l!="object")continue;let d=l,c=typeof d.stageId=="string"?d.stageId.trim():"";if(!c||n.has(c)||a&&!a.has(c))continue;n.add(c);let p=fa[c],m=typeof d.flowX=="number"&&Number.isFinite(d.flowX)?ha(Math.round(d.flowX),16,4e3):p?.flowX??70+i.length*300,u=typeof d.flowY=="number"&&Number.isFinite(d.flowY)?ha(Math.round(d.flowY),16,2400):p?.flowY??165,h=typeof d.mapX=="number"&&Number.isFinite(d.mapX)?ha(Math.round(d.mapX*10)/10,4,96):p?.mapX??50,b=typeof d.mapY=="number"&&Number.isFinite(d.mapY)?ha(Math.round(d.mapY*10)/10,8,90):p?.mapY??50,f=Array.isArray(d.nextIds)?d.nextIds:[],g=[];for(let k of f){if(typeof k!="string")continue;let T=k.trim();!T||T===c||g.includes(T)||g.push(T)}let v=typeof d.region=="string"&&d.region.trim()?d.region.trim():p?.region;i.push({stageId:c,flowX:m,flowY:u,mapX:h,mapY:b,nextIds:g,...d.isStart===!0?{isStart:!0}:{},...v?{region:v}:{}})}let r=new Set(i.map(o=>o.stageId));for(let o of i)o.nextIds=o.nextIds.filter(l=>r.has(l));if(i.length>0&&!i.some(o=>o.isStart)){let o=new Map;for(let d of i)o.set(d.stageId,0);for(let d of i)for(let c of d.nextIds)o.set(c,(o.get(c)??0)+1);let l=i.find(d=>(o.get(d.stageId)??0)===0)??i[0];l.isStart=!0}return{version:1,nodes:i}}function ul(s,e){return s.nodes.filter(t=>t.nextIds.includes(e)).map(t=>t.stageId)}function ml(s,e){let t=s.nodes.find(a=>a.stageId===e);return t?[...t.nextIds]:[]}function Ra(s){if(s.nodes.length===0)return[];let e=new Map,t=new Map;for(let o of s.nodes)e.set(o.stageId,o),t.set(o.stageId,0);for(let o of s.nodes)for(let l of o.nextIds)e.has(l)&&t.set(l,(t.get(l)??0)+1);let a=o=>{o.sort((l,d)=>{let c=l.isStart?0:1,p=d.isStart?0:1;return c!==p?c-p:Math.abs(l.flowX-d.flowX)>24?l.flowX-d.flowX:l.flowY-d.flowY})},n=s.nodes.filter(o=>(t.get(o.stageId)??0)===0);a(n);let i=[],r=new Set;for(;n.length>0;){let o=n.shift();if(!r.has(o.stageId)){r.add(o.stageId),i.push(o);for(let l of o.nextIds){let d=e.get(l);if(!d||r.has(l))continue;let c=(t.get(l)??1)-1;t.set(l,c),c<=0&&(n.push(d),a(n))}}}if(i.length<s.nodes.length){let o=s.nodes.filter(l=>!r.has(l.stageId));a(o),i.push(...o)}return i}function hl(s,e){let t=new Map;for(let i of e)t.set(i.id,i);let a=Ra(s),n=[];for(let i of a){let r=t.get(i.stageId);if(!r)continue;let o=n.length;n.push({stage:r,node:i,order:o,roman:Ui(o+1)})}return n}function li(s,e,t){if(e===t)return!0;let a=new Map(s.nodes.map(r=>[r.stageId,r])),n=[t],i=new Set;for(;n.length>0;){let r=n.pop();if(r===e)return!0;if(i.has(r))continue;i.add(r);let o=a.get(r);if(o)for(let l of o.nextIds)i.has(l)||n.push(l)}return!1}function Wi(s,e,t){let a=Nt(s),n=a.nodes.find(r=>r.stageId===e),i=a.nodes.find(r=>r.stageId===t);return!n||!i?{graph:a,ok:!1,reason:"N\xF3 n\xE3o encontrado no fluxograma."}:e===t?{graph:a,ok:!1,reason:"Uma fase n\xE3o pode apontar para si mesma."}:n.nextIds.includes(t)?{graph:a,ok:!0}:li(a,e,t)?{graph:a,ok:!1,reason:"Liga\xE7\xE3o recusada: formaria um ciclo no fluxograma da campanha."}:(n.nextIds.push(t),{graph:a,ok:!0})}function ls(s,e,t){let a=Nt(s),n=a.nodes.find(i=>i.stageId===e);return n&&(n.nextIds=n.nextIds.filter(i=>i!==t)),a}function Xi(s,e,t){let a=Nt(s);if(a.nodes.some(b=>b.stageId===e.id))return a;let n=Ra(a),i=fa[e.id],r;t?.afterStageId?r=a.nodes.find(b=>b.stageId===t.afterStageId):n.length>0&&(r=[...n].reverse().find(f=>f.nextIds.length===0)??n[n.length-1]);let o=a.nodes.length,l=r?r.nextIds.length*165:0,d=i?.flowX??(r?r.flowX+300:70+o*280),c=i?.flowY??(r?ha(r.flowY+l,60,700):165),p=t?.mapX??i?.mapX??ha(r?r.mapX+16:22+o*18,8,92),m=t?.mapY??i?.mapY??(r?ha(r.mapY+(o%2===0?12:-12),12,86):50),u=t?.asStart??(a.nodes.length===0||!!i?.isStart),h={stageId:e.id,flowX:d,flowY:c,mapX:p,mapY:m,nextIds:[],...u?{isStart:!0}:{},...i?.region?{region:i.region}:{}};return a.nodes.push(h),r&&!t?.asStart&&!li(a,r.stageId,h.stageId)&&r.nextIds.push(h.stageId),a}function Yi(s,e){let t=Nt(s);return t.nodes=t.nodes.filter(a=>a.stageId!==e).map(a=>({...a,nextIds:a.nextIds.filter(n=>n!==e)})),t.nodes.length>0&&!t.nodes.some(a=>a.isStart)&&(t.nodes[0].isStart=!0),t}function fl(s){let e=Nt(s);if(e.nodes.length===0)return e;let t=Ra(e),a=new Map,n=new Map(e.nodes.map(r=>[r.stageId,r]));for(let r of t){a.has(r.stageId)||a.set(r.stageId,0);let o=a.get(r.stageId)??0;for(let l of r.nextIds){let d=a.get(l)??0;o+1>d&&a.set(l,o+1)}}let i=new Map;for(let r of t){let o=a.get(r.stageId)??0,l=i.get(o)??[];l.push(n.get(r.stageId)),i.set(o,l)}for(let[r,o]of i.entries()){let l=(o.length-1)*168,d=Math.max(70,Math.round(230-l/2));o.forEach((c,p)=>{c.flowX=70+r*290,c.flowY=d+p*168})}return e}var ds="cronicas_juno_campaign_graph_v1";function gl(){try{let s=window.localStorage.getItem(ds);if(!s)return null;let e=JSON.parse(s);return!e||!Array.isArray(e.nodes)?null:e}catch{return null}}function bl(s){try{return window.localStorage.setItem(ds,JSON.stringify(s)),!0}catch{return!1}}function xl(){try{window.localStorage.removeItem(ds)}catch{}}async function yl(s){try{if((await fetch("/api/health",{cache:"no-store"})).ok){let a=await fetch("/api/campaign",{cache:"no-store"});if(a.ok){let i=await a.json();if(i.ok&&i.graph){let r=ri(i.graph,s);return bl(r),{graph:r,source:"disk",diskWritable:!0}}}let n=gl();return n?{graph:ri(n,s),source:"local",diskWritable:!0}:{graph:Kt(s),source:"default",diskWritable:!0}}}catch{}if(typeof window<"u"&&window.location.protocol!=="file:")try{let t=await fetch("./assets/stages/campaign.json",{cache:"no-store"});if(t.ok){let a=await t.json();if(a&&Array.isArray(a.nodes))return{graph:ri(a,s),source:"disk",diskWritable:!1}}}catch{}let e=gl();return e?{graph:ri(e,s),source:"local",diskWritable:!1}:{graph:Kt(s),source:"default",diskWritable:!1}}async function vl(s){let e=bl(s);try{let t=await fetch("/api/campaign/save",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({graph:s})}),a=await t.json();return t.ok&&a.ok?{ok:!0,savedToDisk:!0,savedToLocal:e,path:a.path??"assets/stages/campaign.json"}:{ok:e,savedToDisk:!1,savedToLocal:e,error:a.error??`HTTP ${t.status}`}}catch{return{ok:e,savedToDisk:!1,savedToLocal:e,error:"Servidor local n\xE3o ativo (npm run dev). Fluxo salvo no navegador."}}}var wl={"cliff-of-harpies":{chapter:"Cap\xEDtulo I",title:"Penhasco das Harpias",objective:"Derrote a Harpia Rainha e sua revoada",lines:[{speaker:"Espadachim",role:"Recruta \u2022 A\xE7o",sprite:"swordsman",side:"left",text:"O vento do abismo corta fundo... Mantenham o broquel firme e empurrem as harpias para a borda!"},{speaker:"Arqueiro",role:"Recruta \u2022 Arco",sprite:"archer-novice",side:"left",text:"J\xE1 tomei o plat\xF4 elevado. De l\xE1 de cima, nenhuma asa escapa da minha mira."},{speaker:"Novi\xE7a",role:"Recruta \u2022 F\xE9",sprite:"acolyte",side:"left",text:"A luz de Juno brilha sobre o penhasco. Aqueles barris no flanco podem decidir o combate."},{speaker:"Harpia Rainha",role:"Mini-Boss \u2022 Voador",sprite:"harpy-queen",side:"right",text:"Invasores tolos! O c\xE9u pertence \xE0 minha coroa \u2014 hoje seus passos acabam no abismo!"}]},"broken-wind-bridge":{chapter:"Cap\xEDtulo II",title:"Ponte dos Ventos",objective:"Atravesse as pontes e ven\xE7a a Soberana Tempestade",lines:[{speaker:"Arqueiro Real",role:"Atirador \u2022 Vento",sprite:"archer",side:"left",text:"Tr\xEAs pontes estreitas sobre o vazio... Um tiro bem dado e elas despencam antes de reagir."},{speaker:"Cavaleiro Sagrado",role:"Guardi\xE3o \u2022 Luz",sprite:"knight",side:"left",text:"Aten\xE7\xE3o aos barris nas cabeceiras! O estrondo pode varrer toda a vanguarda inimiga."},{speaker:"Sacerdotisa",role:"Celeste \u2022 Luz",sprite:"priestess",side:"left",text:"Ou\xE7o trov\xF5es entre as nuvens. A Soberana Tempestade vigia cada passo do outro lado."},{speaker:"Soberana Tempestade",role:"Mini-Boss \u2022 Raio",sprite:"harpy-storm",side:"right",text:"Atravessam meus c\xE9us de p\xE9s presos \xE0 terra? Venham \u2014 o raio e o abismo os aguardam!"}]},"shattered-sky-altar":{chapter:"Cap\xEDtulo III",title:"Altar do C\xE9u Partido",objective:"Conquiste o zigurate e derrote a Matriarca Rainha",lines:[{speaker:"Sacerdotisa",role:"Celeste \u2022 Luz",sprite:"priestess",side:"left",text:"O crep\xFAsculo arde sobre o Altar de Juno... \xC9 aqui que a tirania das asas termina."},{speaker:"Cavaleiro Sagrado",role:"Guardi\xE3o \u2022 Luz",sprite:"knight",side:"left",text:"Tomemos as escadarias degrau por degrau. Nenhuma rajada vai quebrar a nossa forma\xE7\xE3o."},{speaker:"Arqueiro Real",role:"Atirador \u2022 Vento",sprite:"archer",side:"left",text:"Barris nas encostas e quedas nos flancos. Um disparo preciso no topo muda o destino de Juno."},{speaker:"Matriarca Rainha",role:"BOSS \u2022 Soberana",sprite:"harpy-queen",side:"right",text:"Ousaram escalar o trono do c\xE9u partido? Curvem-se \xE0 borrasca final \u2014 ou despenquem para sempre!"}]},"stage4-cidadela":{chapter:"Cap\xEDtulo IV",title:"Cidadela das Nuvens",objective:"Rompa a muralha de pedra e derrote o Arquimago das Nuvens",lines:[{speaker:"Cavaleiro Sagrado",role:"Guardi\xE3o \u2022 Luz",sprite:"knight",side:"left",text:"Os antigos guardi\xF5es de calc\xE1rio acordaram! Golens e Sentinelas bloqueiam a escadaria principal."},{speaker:"Arqueiro Real",role:"Atirador \u2022 Vento",sprite:"archer",side:"left",text:"Cuidado com os raios vindos do terra\xE7o superior \u2014 aquele Arquimago domina todo o p\xE1tio."},{speaker:"Guardi\xE3o de Pedra",role:"Vanguarda \u2022 Rocha",sprite:"stone-golem",side:"right",text:"NENHUM PASSO AL\xC9M DO P\xD3RTICO. A CIDADELA PERMANECE SELADA."}]},"stage5-santuario":{chapter:"Cap\xEDtulo V",title:"Santu\xE1rio do Crep\xFAsculo",objective:"Alcance o disco solar e derrote o Senhor da Alvorada Eterna",lines:[{speaker:"Sacerdotisa",role:"Celeste \u2022 Luz",sprite:"priestess",side:"left",text:"O cora\xE7\xE3o dourado de Juno pulsa sobre o precip\xEDcio... Tudo o que lutamos nos trouxe at\xE9 aqui."},{speaker:"Cavaleiro Sagrado",role:"Guardi\xE3o \u2022 Luz",sprite:"knight",side:"left",text:"Forma\xE7\xE3o fechada! Usem as cascatas e o disco solar para quebrar a guarda inimiga!"},{speaker:"Soberano do Crep\xFAsculo",role:"BOSS \u2022 \xDAltimo Guardi\xE3o",sprite:"cloud-mage",side:"right",text:"Voc\xEAs atravessaram tempestades e muralhas. Provem agora que s\xE3o dignos da coroa celeste!"}]}},Sl={egide_aurora:{title:"\xC9gide da Aurora",quote:"Pela luz de Juno, nenhum mal cruzar\xE1 meu escudo!",accent:"#fde047"},tempestade_plumas:{title:"Tempestade de Plumas",quote:"O c\xE9u responde ao arco \u2014 caiam com o vendaval!",accent:"#6ee7b7"},halito_sol:{title:"H\xE1lito do Sol",quote:"Que a alvorada cure as feridas e varra as sombras!",accent:"#fef08a"},juizo_egide:{title:"Ju\xEDzo da \xC9gide",quote:"Muralha sagrada de Juno \u2014 que a luz proteja cada aliado!",accent:"#f59e0b"},furia_fauna:{title:"F\xFAria da Fauna",quote:"Esp\xEDritos da mata, atendam ao chamado da floresta!",accent:"#34d399"},cem_sois:{title:"F\xFAria dos Cem S\xF3is",quote:"Um cent\xE9simo golpe pela alvorada \u2014 sintam a palma celeste!",accent:"#fb923c"},execucao_sombria:{title:"Dan\xE7a das Sombras",quote:"Um piscar de olhos \u2014 e a l\xE2mina j\xE1 selou o destino!",accent:"#c084fc"},salva_canhao:{title:"Rajada de Canh\xF5es",quote:"Fogo nos pavios! Que a tempestade de p\xF3lvora varra os c\xE9us!",accent:"#fb923c"},cataclismo_juno:{title:"Ju\xEDzo dos C\xE9us",quote:"Trov\xE3o e brasa obedecem \xE0 minha vontade \u2014 caiam perante Juno!",accent:"#a78bfa"},grande_transmutacao:{title:"Grande Transmuta\xE7\xE3o",quote:"Rea\xE7\xE3o completa! O ouro da alquimia ilumina o campo de batalha!",accent:"#10b981"}};function Ki(s,e,t){return Math.max(e,Math.min(t,s))}var Zi=class{constructor(){S(this,"ctx",null);S(this,"dryBus",null);S(this,"echoSend",null);S(this,"masterGain",null);S(this,"noiseBuffer",null);S(this,"canPan",!1);S(this,"muted",!1);S(this,"volume",.85)}setVolume(e){if(this.volume=Ki(e,0,1),!this.ctx||!this.masterGain||this.ctx.state==="closed")return;let t=this.ctx.currentTime;this.masterGain.gain.cancelScheduledValues(t),this.masterGain.gain.setValueAtTime(Math.max(1e-4,this.masterGain.gain.value),t),this.masterGain.gain.linearRampToValueAtTime(this.volume,t+.05)}getVolume(){return this.volume}unlock(){try{if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.buildBusGraph(this.ctx)}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}catch{}}buildBusGraph(e){this.canPan=typeof e.createStereoPanner=="function";let t=e.currentTime,a=e.createDynamicsCompressor();a.threshold.setValueAtTime(-12,t),a.knee.setValueAtTime(18,t),a.ratio.setValueAtTime(5,t),a.attack.setValueAtTime(.005,t),a.release.setValueAtTime(.18,t);let n=e.createGain();n.gain.setValueAtTime(this.volume,t);let i=e.createGain();i.gain.setValueAtTime(1,t);let r=e.createGain();r.gain.setValueAtTime(.65,t);let o=e.createDelay(.5);o.delayTime.setValueAtTime(.085,t);let l=e.createDelay(.5);l.delayTime.setValueAtTime(.132,t);let d=e.createBiquadFilter();d.type="lowpass",d.frequency.setValueAtTime(2400,t);let c=e.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(2150,t);let p=e.createGain();p.gain.setValueAtTime(.24,t);let m=e.createGain();m.gain.setValueAtTime(.22,t);let u=e.createGain();u.gain.setValueAtTime(.26,t);let h=e.createGain();if(h.gain.setValueAtTime(.24,t),r.connect(o),r.connect(l),o.connect(d),l.connect(c),d.connect(p),p.connect(l),c.connect(m),m.connect(o),this.canPan){let b=e.createStereoPanner();b.pan.setValueAtTime(-.55,t);let f=e.createStereoPanner();f.pan.setValueAtTime(.55,t),d.connect(u),u.connect(b),b.connect(n),c.connect(h),h.connect(f),f.connect(n)}else d.connect(u),u.connect(n),c.connect(h),h.connect(n);i.connect(n),n.connect(a),a.connect(e.destination),this.dryBus=i,this.echoSend=r,this.masterGain=n,this.noiseBuffer=this.createNoiseBuffer(e,1.5)}createNoiseBuffer(e,t){let a=Math.max(1,Math.floor(e.sampleRate*t)),n=e.createBuffer(1,a,e.sampleRate),i=n.getChannelData(0);for(let r=0;r<a;r++)i[r]=Math.random()*2-1;return n}isReady(){return!this.muted&&!!this.ctx&&!!this.dryBus&&!!this.echoSend&&this.ctx.state!=="closed"}pitchRand(e=.06){return e<=0?1:1+(Math.random()*2-1)*e}route(e,t=0,a=.16){if(!this.ctx||!this.dryBus||!this.echoSend)return;let n=e;if(this.canPan&&t!==0){let i=this.ctx.createStereoPanner();i.pan.setValueAtTime(Ki(t,-1,1),this.ctx.currentTime),e.connect(i),n=i}if(n.connect(this.dryBus),a>.001){let i=this.ctx.createGain();i.gain.setValueAtTime(Ki(a,0,1),this.ctx.currentTime),n.connect(i),i.connect(this.echoSend)}}tone(e,t,a,n="triangle",i=.08,r=0,o={}){if(!this.isReady()||!this.ctx)return;let l=this.ctx,d=Math.max(.015,a),c=l.currentTime+Math.max(0,r),p=this.pitchRand(o.jitter??.06),m=Math.max(20,e*p),u=Math.max(20,t*p),h=l.createOscillator();h.type=o.type??n,h.frequency.setValueAtTime(m,c),Math.abs(u-m)>.5&&h.frequency.exponentialRampToValueAtTime(u,c+d);let b=h;if(o.filterFreq){let v=l.createBiquadFilter();v.type="lowpass",v.frequency.setValueAtTime(Math.max(80,o.filterFreq),c),h.connect(v),b=v}let f=l.createGain(),g=Math.min(o.attack??.01,d*.45);f.gain.setValueAtTime(1e-4,c),f.gain.linearRampToValueAtTime(Math.max(2e-4,o.peak??i),c+g),f.gain.exponentialRampToValueAtTime(1e-4,c+d),b.connect(f),this.route(f,o.pan??0,o.send??.16),h.start(c),h.stop(c+d+.03)}noise(e=.16,t=.08,a=0,n=1200,i=260,r={}){if(!this.isReady()||!this.ctx||!this.noiseBuffer)return;let o=this.ctx,l=Math.max(.02,e),d=o.currentTime+Math.max(0,a),c=this.pitchRand(r.jitter??.06),p=o.createBufferSource();p.buffer=this.noiseBuffer,p.loop=l>1.2;let m=o.createBiquadFilter();m.type=r.filterType??"bandpass",m.Q.setValueAtTime(r.q??1.1,d),m.frequency.setValueAtTime(Math.max(40,n*c),d),m.frequency.exponentialRampToValueAtTime(Math.max(40,i*c),d+l);let u=o.createGain(),h=r.attack??.006;h>.008?(u.gain.setValueAtTime(1e-4,d),u.gain.linearRampToValueAtTime(Math.max(2e-4,r.peak??t),d+Math.min(h,l*.5)),u.gain.exponentialRampToValueAtTime(1e-4,d+l)):(u.gain.setValueAtTime(Math.max(2e-4,r.peak??t),d),u.gain.exponentialRampToValueAtTime(1e-4,d+l)),p.connect(m),m.connect(u),this.route(u,r.pan??0,r.send??.18);let b=Math.max(0,this.noiseBuffer.duration-Math.min(l,this.noiseBuffer.duration-.05));p.start(d,Math.random()*b),p.stop(d+l+.03)}click(){this.tone(620,820,.055,"triangle",.05,0,{send:.1,jitter:.05}),this.tone(1240,980,.03,"sine",.018,.004,{send:.08,jitter:.05})}rotate(){this.tone(320,480,.085,"sine",.048,0,{send:.14,pan:(Math.random()-.5)*.25}),this.noise(.06,.018,0,1400,2200,{q:2,send:.1})}step(){let e=(Math.random()-.5)*.22;this.noise(.065,.045,0,720,210,{q:1,pan:e,send:.12}),this.tone(160,92,.055,"triangle",.038,0,{pan:e,send:.08})}undo(){this.tone(480,320,.085,"sine",.048,0,{send:.14}),this.tone(360,240,.075,"triangle",.025,.02,{send:.14})}slash(){let e=(Math.random()-.5)*.35;this.noise(.12,.13,0,2400,320,{q:.9,pan:e,send:.22}),this.tone(260,68,.14,"sawtooth",.072,0,{filterFreq:1350,pan:e,send:.2}),this.tone(1180,420,.07,"triangle",.032,.01,{pan:e,send:.24})}shieldSlam(){this.noise(.15,.15,0,960,150,{q:.8,send:.28}),this.tone(155,48,.2,"square",.068,0,{filterFreq:680,send:.22}),this.tone(420,180,.11,"triangle",.042,.01,{send:.25})}arrow(){let e=(Math.random()-.5)*.4;this.noise(.11,.09,0,2800,820,{q:1.5,pan:e,send:.2}),this.tone(960,290,.13,"triangle",.068,0,{pan:e,send:.18})}solar(){this.tone(440,880,.24,"sine",.072,0,{send:.38,jitter:.03}),this.tone(660,1320,.26,"triangle",.052,.04,{send:.42,pan:.2,jitter:.03}),this.noise(.18,.065,.02,2400,620,{send:.36})}wind(){this.noise(.3,.115,0,1200,260,{q:1.4,send:.34,attack:.03}),this.tone(390,145,.26,"sine",.062,0,{send:.32})}heal(){let e=this.pitchRand(.015);this.tone(523*e,659*e,.2,"sine",.068,0,{send:.38,pan:-.15,jitter:0}),this.tone(659*e,784*e,.24,"sine",.066,.07,{send:.42,pan:.05,jitter:0}),this.tone(784*e,1046*e,.32,"sine",.058,.14,{send:.48,pan:.2,jitter:0})}shield(){let e=this.pitchRand(.015);this.tone(392*e,587*e,.2,"triangle",.066,0,{send:.32,jitter:0}),this.tone(587*e,784*e,.18,"sine",.054,.055,{send:.36,jitter:0})}collision(){this.noise(.16,.14,0,620,110,{q:.9,send:.26}),this.tone(114,44,.2,"sawtooth",.082,0,{filterFreq:520,send:.22})}explosion(){this.noise(.46,.19,0,1020,82,{filterType:"lowpass",send:.42}),this.tone(124,30,.46,"sawtooth",.115,0,{filterFreq:380,send:.36}),this.tone(240,52,.28,"triangle",.078,.025,{send:.3}),this.noise(.24,.1,.05,2200,320,{pan:.25,send:.38})}fall(){this.tone(860,100,.8,"sine",.085,0,{send:.32,jitter:.04}),this.noise(.28,.09,.56,1280,160,{send:.35})}ultimate(){let e=this.pitchRand(.01);[392,523,659,784,1046].forEach((t,a)=>{this.tone(t*e,t*1.015*e,.36,"triangle",.072,a*.055,{pan:(a-2)*.22,send:.44,jitter:0})}),this.noise(.34,.095,.12,2400,420,{send:.42})}turnChime(){let e=this.pitchRand(.01);this.tone(659*e,659*e,.12,"sine",.044,0,{send:.26,pan:-.1,jitter:0}),this.tone(880*e,880*e,.16,"sine",.04,.06,{send:.32,pan:.1,jitter:0})}victory(){let e=this.pitchRand(.01);[523,659,784,1046,1318].forEach((t,a)=>{this.tone(t*e,t*1.004*e,.34,"triangle",.075,a*.105,{pan:(a-2)*.18,send:.42,jitter:0})})}defeat(){let e=this.pitchRand(.01);[392,349,311,220].forEach((t,a)=>{this.tone(t*e,t*.96*e,.38,"sawtooth",.058,a*.155,{filterFreq:860,send:.4,jitter:0})})}hoverTick(){let e=(Math.random()-.5)*.2;this.tone(1180,1420,.028,"sine",.024,0,{send:.05,pan:e,jitter:.06})}skillOpen(){this.tone(440,660,.085,"triangle",.042,0,{send:.22,pan:-.14,jitter:.03}),this.tone(660,990,.11,"sine",.036,.038,{send:.28,pan:.16,jitter:.03}),this.noise(.07,.024,.01,2600,1400,{q:1.8,send:.18})}critical(){this.tone(160,38,.28,"sawtooth",.11,0,{filterFreq:480,send:.28,jitter:.03}),this.noise(.18,.16,0,3600,420,{q:.9,send:.42}),this.tone(1480,1120,.22,"triangle",.068,.012,{send:.48,pan:-.25,jitter:.02}),this.tone(1975,1680,.34,"sine",.055,.022,{send:.56,pan:.28,jitter:.02})}thunder(){this.noise(.14,.19,0,4200,680,{q:.7,pan:-.25,send:.45}),this.noise(1.15,.17,.04,420,65,{filterType:"lowpass",pan:.1,send:.55,attack:.04}),this.noise(.75,.11,.38,290,58,{filterType:"lowpass",pan:-.35,send:.5,attack:.08}),this.tone(92,30,.72,"sawtooth",.095,.02,{filterFreq:190,send:.44})}windGust(){this.noise(.72,.13,0,320,1480,{q:2.2,pan:-.45,send:.46,attack:.16}),this.noise(.68,.1,.22,1380,280,{q:2.4,pan:.45,send:.48,attack:.12}),this.tone(280,520,.45,"sine",.028,.06,{pan:-.2,send:.42})}shrineHeal(){let e=this.pitchRand(.01),t=[523,659,784,988,1175,1568];t.forEach((a,n)=>{this.tone(a*e,a*1.003*e,.62-n*.03,"sine",.046,n*.065,{pan:(n/(t.length-1)-.5)*.7,send:.6,attack:.04,jitter:0})}),this.tone(262*e,523*e,.72,"triangle",.036,0,{send:.52,attack:.12,jitter:0})}crateBreak(){this.tone(185,72,.12,"triangle",.088,0,{send:.18}),this.noise(.11,.13,0,1500,340,{q:1.4,pan:-.15,send:.22}),this.noise(.09,.11,.045,2200,620,{q:2,pan:.25,send:.24}),this.noise(.08,.085,.095,1850,480,{q:2.2,pan:-.22,send:.24}),this.tone(420,210,.07,"square",.032,.035,{filterFreq:950,pan:.2,send:.16})}furyGain(e){let t=Ki(e>1?e/100:e,0,1),a=280+t*360;this.tone(a,a*1.48,.22,"triangle",.042+t*.032,0,{send:.34,jitter:.02}),this.tone(a*1.5,a*2,.18,"sine",.028+t*.026,.04,{send:.4,jitter:.02})}furyReady(){let e=this.pitchRand(.008);this.tone(147*e,220*e,.34,"sawtooth",.055,0,{filterFreq:720,send:.34,jitter:0}),[440,554,659,880,1318].forEach((t,a)=>{this.tone(t*e,t*1.008*e,.48,a<2?"triangle":"sine",.054,a*.042,{pan:(a-2)*.22,send:.52,jitter:0})}),this.noise(.28,.075,.06,2600,900,{q:1.4,send:.44})}ultimateCutIn(){this.noise(.24,.15,0,4600,380,{q:1.2,pan:-.5,send:.48}),this.tone(135,34,.56,"sawtooth",.12,.03,{filterFreq:320,send:.4}),this.tone(220,880,.28,"triangle",.058,0,{send:.46,jitter:.01}),[523,659,784,1046,1568].forEach((e,t)=>{this.tone(e,e*1.005,.68,t%2===0?"triangle":"sine",.056,.12+t*.025,{pan:(t-2)*.26,send:.62,attack:.018,jitter:0})})}levelUp(){let e=[523,659,784,988,1046,1175,1318,1568];e.forEach((t,a)=>{let n=a*.068;this.tone(t,t*1.002,a===e.length-1?.85:.36,"triangle",a===e.length-1?.07:.055,n,{pan:(a/(e.length-1)-.5)*.72,send:.5,jitter:0})}),[523,659,784,1175].forEach(t=>{this.tone(t,t,.95,"sine",.036,.48,{send:.58,attack:.06,jitter:0})})}bossRoar(){this.tone(108,42,.92,"sawtooth",.105,0,{filterFreq:360,send:.48,jitter:.04}),this.tone(116,46,.9,"sawtooth",.088,.02,{filterFreq:420,pan:-.25,send:.52,jitter:.04}),this.tone(72,28,1.05,"triangle",.11,.04,{send:.42,jitter:.03}),this.noise(.95,.16,.03,920,160,{q:1.9,pan:.12,send:.56,attack:.09}),this.noise(.75,.11,.18,420,95,{filterType:"lowpass",pan:-.18,send:.55,attack:.12})}victoryFanfare(){let e=[{t:0,notes:[523,659,784],dur:.18,peak:.056,kick:!0},{t:.15,notes:[587,740,880],dur:.18,peak:.056},{t:.3,notes:[659,784,988],dur:.22,peak:.06},{t:.5,notes:[784,988,1175],dur:.38,peak:.064,kick:!0},{t:.86,notes:[698,880,1046],dur:.34,peak:.06},{t:1.18,notes:[784,1046,1318,1568],dur:1.15,peak:.066,kick:!0}];for(let t of e)t.kick&&this.tone(118,42,.24,"sine",.095,t.t,{send:.3,jitter:0}),t.notes.forEach((a,n)=>{this.tone(a,a*1.003,t.dur,n===0?"sawtooth":"triangle",t.peak*.8,t.t,{filterFreq:n===0?1550:void 0,pan:(n-(t.notes.length-1)/2)*.22,send:.48,jitter:0})});this.noise(.32,.055,1.18,3600,1200,{q:1.2,send:.56})}dialogueBlip(){let e=(Math.random()-.5)*.12,t=360+Math.random()*60;this.tone(t,t*.94,.038,"triangle",.028,0,{send:.06,pan:e,filterFreq:1400,jitter:.06})}dodge(){let e=(Math.random()-.5)*.45;this.noise(.14,.09,0,1800,420,{q:1.9,pan:e,send:.18}),this.tone(620,1180,.1,"sine",.045,.01,{pan:e,send:.22})}fireCast(){this.noise(.28,.13,0,1600,260,{q:1,send:.3,attack:.02}),this.tone(240,92,.24,"sawtooth",.062,0,{filterFreq:980,send:.24}),this.tone(520,210,.18,"triangle",.04,.04,{send:.28})}pistolShot(){this.noise(.11,.18,0,3200,240,{q:.7,send:.28}),this.tone(190,46,.14,"square",.095,0,{filterFreq:680,send:.2}),this.noise(.22,.08,.03,900,180,{filterType:"lowpass",send:.34})}vialSplash(){this.noise(.12,.11,0,4200,1200,{q:1.6,send:.3}),this.tone(1680,920,.08,"triangle",.042,0,{send:.26}),this.noise(.22,.07,.05,1800,520,{q:2.2,send:.28})}};function Ml(s){return s==="breezy"?"battle_bridge":s==="sunset"?"battle_altar":"battle_cliff"}function cn(s){return 440*Math.pow(2,(s-69)/12)}function Qi(s,e,t){return Math.max(e,Math.min(t,s))}var bc=[{root:41,notes:[53,60,64,67,69]},{root:41,notes:[53,62,67,71,76]},{root:40,notes:[52,59,62,67,71]},{root:45,notes:[57,60,64,67,71]},{root:38,notes:[50,57,60,64,65]},{root:47,notes:[59,62,67,69,74]},{root:48,notes:[55,60,64,67,71]},{root:41,notes:[53,60,64,69,71]}],xc=[{step:2,midi:81,durSteps:6,gain:.032},{step:11,midi:83,durSteps:5,gain:.03},{step:20,midi:79,durSteps:6,gain:.028},{step:28,midi:76,durSteps:4,gain:.026},{step:34,midi:81,durSteps:6,gain:.032},{step:42,midi:86,durSteps:6,gain:.028},{step:50,midi:84,durSteps:6,gain:.03},{step:58,midi:83,durSteps:6,gain:.034}],yc=[{root:43,notes:[55,62,66,69,71]},{root:42,notes:[54,62,66,69,74]},{root:40,notes:[52,59,62,67,71]},{root:48,notes:[55,60,64,67,71]},{root:47,notes:[55,59,62,67,74]},{root:45,notes:[57,60,64,67,71]},{root:48,notes:[55,60,64,67,74]},{root:38,notes:[50,57,62,66,69]}],vc=[{step:0,midi:74,durSteps:3,gain:.072},{step:3,midi:78,durSteps:1,gain:.056},{step:4,midi:79,durSteps:4,gain:.075},{step:8,midi:78,durSteps:2,gain:.068},{step:10,midi:74,durSteps:2,gain:.064},{step:12,midi:71,durSteps:4,gain:.068},{step:16,midi:72,durSteps:2,gain:.068},{step:18,midi:74,durSteps:2,gain:.07},{step:20,midi:76,durSteps:4,gain:.074},{step:26,midi:74,durSteps:2,gain:.062},{step:28,midi:71,durSteps:4,gain:.065},{step:32,midi:74,durSteps:3,gain:.074},{step:35,midi:79,durSteps:1,gain:.06},{step:36,midi:81,durSteps:4,gain:.078},{step:40,midi:79,durSteps:2,gain:.07},{step:42,midi:76,durSteps:2,gain:.065},{step:44,midi:72,durSteps:4,gain:.066},{step:48,midi:74,durSteps:2,gain:.066},{step:50,midi:76,durSteps:2,gain:.07},{step:52,midi:79,durSteps:3,gain:.074},{step:56,midi:78,durSteps:4,gain:.07},{step:60,midi:74,durSteps:4,gain:.06}],wc=[{root:38,notes:[50,57,60,64,65]},{root:38,notes:[50,55,59,62,67]},{root:40,notes:[52,55,59,62,67]},{root:41,notes:[53,57,60,64,69]},{root:38,notes:[50,57,60,62,65]},{root:45,notes:[57,60,64,67,69]},{root:43,notes:[55,59,62,64,67]},{root:45,notes:[57,62,64,67,69]}],Sc=[{step:0,midi:69,durSteps:2,gain:.062},{step:2,midi:72,durSteps:1,gain:.05},{step:3,midi:74,durSteps:2,gain:.064},{step:6,midi:71,durSteps:2,gain:.052},{step:8,midi:69,durSteps:3,gain:.058},{step:11,midi:67,durSteps:2,gain:.048},{step:14,midi:64,durSteps:2,gain:.05},{step:16,midi:67,durSteps:2,gain:.058},{step:19,midi:71,durSteps:2,gain:.056},{step:22,midi:69,durSteps:2,gain:.052},{step:24,midi:65,durSteps:3,gain:.06},{step:27,midi:69,durSteps:2,gain:.052},{step:30,midi:72,durSteps:2,gain:.054},{step:32,midi:74,durSteps:2,gain:.064},{step:34,midi:72,durSteps:1,gain:.048},{step:35,midi:71,durSteps:2,gain:.056},{step:38,midi:67,durSteps:2,gain:.052},{step:40,midi:69,durSteps:3,gain:.06},{step:43,midi:64,durSteps:2,gain:.048},{step:46,midi:62,durSteps:2,gain:.05},{step:48,midi:67,durSteps:2,gain:.056},{step:51,midi:69,durSteps:2,gain:.056},{step:54,midi:71,durSteps:2,gain:.058},{step:56,midi:69,durSteps:3,gain:.058},{step:60,midi:64,durSteps:4,gain:.048}],kc=[{step:12,midi:76,durSteps:5,gain:.038},{step:28,midi:74,durSteps:5,gain:.035},{step:44,midi:79,durSteps:5,gain:.036},{step:58,midi:76,durSteps:6,gain:.034}],kl=[{root:33,notes:[57,60,64,69]},{root:29,notes:[53,57,60,64]},{root:38,notes:[50,53,57,60]},{root:40,notes:[52,56,59,62]},{root:33,notes:[57,60,64,72]},{root:31,notes:[55,59,62,67]},{root:29,notes:[53,57,60,64]},{root:40,notes:[52,56,59,64]}],Tl=[{step:0,midi:69,durSteps:6,gain:.068},{step:6,midi:72,durSteps:2,gain:.062},{step:8,midi:71,durSteps:4,gain:.064},{step:12,midi:69,durSteps:4,gain:.06},{step:16,midi:72,durSteps:6,gain:.072},{step:22,midi:74,durSteps:2,gain:.066},{step:24,midi:76,durSteps:4,gain:.076},{step:28,midi:71,durSteps:4,gain:.068},{step:32,midi:76,durSteps:6,gain:.074},{step:38,midi:74,durSteps:2,gain:.066},{step:40,midi:72,durSteps:4,gain:.066},{step:44,midi:71,durSteps:4,gain:.064},{step:48,midi:69,durSteps:4,gain:.066},{step:52,midi:72,durSteps:4,gain:.068},{step:56,midi:76,durSteps:4,gain:.078},{step:60,midi:75,durSteps:2,gain:.064},{step:62,midi:76,durSteps:2,gain:.072}],Ji=class{constructor(){S(this,"ctx",null);S(this,"masterGain",null);S(this,"duckGain",null);S(this,"muteGain",null);S(this,"dryBus",null);S(this,"reverbSend",null);S(this,"noiseBuffer",null);S(this,"canPan",!1);S(this,"muted",!1);S(this,"volume",.78);S(this,"currentTrack",null);S(this,"activeSession",null);S(this,"sessionSeq",0)}getVolume(){return this.volume}unlock(){try{if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.buildMasterGraph(this.ctx)}this.ctx.state==="suspended"?this.ctx.resume().then(()=>{this.currentTrack&&!this.activeSession&&this.startTrack(this.currentTrack)}).catch(()=>{}):this.currentTrack&&!this.activeSession&&this.startTrack(this.currentTrack)}catch{}}buildMasterGraph(e){this.canPan=typeof e.createStereoPanner=="function";let t=e.createDynamicsCompressor();t.threshold.setValueAtTime(-16,e.currentTime),t.knee.setValueAtTime(22,e.currentTime),t.ratio.setValueAtTime(4,e.currentTime),t.attack.setValueAtTime(.015,e.currentTime),t.release.setValueAtTime(.25,e.currentTime);let a=e.createGain();a.gain.setValueAtTime(this.muted?1e-4:1,e.currentTime);let n=e.createGain();n.gain.setValueAtTime(1,e.currentTime);let i=e.createGain();i.gain.setValueAtTime(this.volume,e.currentTime);let r=e.createGain();r.gain.setValueAtTime(1,e.currentTime);let o=e.createGain();o.gain.setValueAtTime(.28,e.currentTime);let l=e.createBiquadFilter();l.type="highpass",l.frequency.setValueAtTime(150,e.currentTime);let d=e.createBiquadFilter();d.type="lowpass",d.frequency.setValueAtTime(2900,e.currentTime);let c=e.createDelay(1);c.delayTime.setValueAtTime(.29,e.currentTime);let p=e.createDelay(1);p.delayTime.setValueAtTime(.43,e.currentTime);let m=e.createDelay(1);m.delayTime.setValueAtTime(.17,e.currentTime);let u=e.createBiquadFilter();u.type="lowpass",u.frequency.setValueAtTime(2100,e.currentTime);let h=e.createBiquadFilter();h.type="lowpass",h.frequency.setValueAtTime(1950,e.currentTime);let b=e.createGain();b.gain.setValueAtTime(.4,e.currentTime);let f=e.createGain();f.gain.setValueAtTime(.36,e.currentTime);let g=e.createGain();g.gain.setValueAtTime(.22,e.currentTime);let v=e.createGain();v.gain.setValueAtTime(.44,e.currentTime);let k=e.createGain();k.gain.setValueAtTime(.44,e.currentTime);let T=e.createGain();if(T.gain.setValueAtTime(.24,e.currentTime),o.connect(l),l.connect(d),d.connect(c),d.connect(p),d.connect(m),c.connect(u),p.connect(h),u.connect(b),b.connect(p),h.connect(f),f.connect(c),m.connect(g),g.connect(m),this.canPan){let I=e.createStereoPanner();I.pan.setValueAtTime(-.68,e.currentTime);let H=e.createStereoPanner();H.pan.setValueAtTime(.68,e.currentTime),u.connect(v),v.connect(I),I.connect(i),h.connect(k),k.connect(H),H.connect(i)}else u.connect(v),v.connect(i),h.connect(k),k.connect(i);m.connect(T),T.connect(i),r.connect(i),i.connect(n),n.connect(a),a.connect(t),t.connect(e.destination),this.dryBus=r,this.reverbSend=o,this.masterGain=i,this.duckGain=n,this.muteGain=a,this.noiseBuffer=this.createNoiseBuffer(e,4)}createNoiseBuffer(e,t){let a=Math.max(1,Math.floor(e.sampleRate*t)),n=e.createBuffer(1,a,e.sampleRate),i=n.getChannelData(0),r=0,o=0,l=0;for(let c=0;c<a;c++){let p=Math.random()*2-1;r=.997*r+p*.029,o=.985*o+p*.032,l=.95*l+p*.048,i[c]=Qi((r+o+l+p*.18)*1.4,-1,1)}let d=Math.min(2048,Math.floor(a/8));for(let c=0;c<d;c++){let p=c/d,m=i[a-d+c];i[c]=i[c]*p+m*(1-p)}return n}play(e){if(this.currentTrack=e,!(!this.ctx&&(this.unlock(),!this.ctx))&&this.ctx.state!=="closed"){if(this.ctx.state==="suspended"){this.ctx.resume().then(()=>{this.currentTrack===e&&(!this.activeSession||this.activeSession.track!==e)&&this.startTrack(e)}).catch(()=>{});return}this.activeSession&&!this.activeSession.stopped&&this.activeSession.track===e||this.startTrack(e)}}stop(){this.currentTrack=null,this.fadeOutSession(this.activeSession,.24),this.activeSession=null}setMuted(e){if(this.muted=e,!this.ctx||!this.muteGain||this.ctx.state==="closed")return;let t=this.ctx.currentTime;this.muteGain.gain.cancelScheduledValues(t),this.muteGain.gain.setValueAtTime(Math.max(1e-4,this.muteGain.gain.value),t),this.muteGain.gain.exponentialRampToValueAtTime(e?1e-4:1,t+.06)}setVolume(e){if(this.volume=Qi(e,0,1),!this.ctx||!this.masterGain||this.ctx.state==="closed")return;let t=this.ctx.currentTime;this.masterGain.gain.cancelScheduledValues(t),this.masterGain.gain.setValueAtTime(Math.max(1e-4,this.masterGain.gain.value),t),this.masterGain.gain.linearRampToValueAtTime(this.volume,t+.08)}duckFor(e,t=.25){if(!this.ctx||!this.duckGain||this.ctx.state==="closed")return;let a=Math.max(.15,e),n=Qi(t,.02,1),i=this.ctx.currentTime,r=this.duckGain.gain;r.cancelScheduledValues(i),r.setValueAtTime(Math.max(1e-4,r.value),i),r.exponentialRampToValueAtTime(n,i+.08),r.setValueAtTime(n,i+a),r.exponentialRampToValueAtTime(1,i+a+.45)}getCurrentTrack(){return this.currentTrack}startTrack(e){if(!this.ctx||!this.dryBus||!this.reverbSend||this.ctx.state==="closed")return;this.activeSession&&(this.fadeOutSession(this.activeSession,.35),this.activeSession=null);let t=this.ctx,a=t.currentTime,n=t.createGain();n.gain.setValueAtTime(1e-4,a),n.gain.linearRampToValueAtTime(1,a+(e==="victory"?.08:.45));let i=t.createGain();i.gain.setValueAtTime(e==="sunset"?.34:.52,a),n.connect(this.dryBus),n.connect(i),i.connect(this.reverbSend);let r={id:++this.sessionSeq,track:e,bus:n,sources:new Set,schedulerTimer:null,ambientTimers:[],cleanupTimer:null,stopped:!1};switch(this.activeSession=r,e){case"title":this.runTitle(r);break;case"worldmap":this.runWorldMap(r);break;case"morning":this.runMorning(r);break;case"breezy":this.runBreezy(r);break;case"sunset":this.runSunset(r);break;case"battle_cliff":this.runBattleCliff(r);break;case"battle_bridge":this.runBattleBridge(r);break;case"battle_altar":this.runBattleAltar(r);break;case"battle_boss":this.runBattleBoss(r);break;case"victory":this.runVictory(r);break;case"defeat":this.runDefeat(r);break}}fadeOutSession(e,t){if(!e||e.stopped)return;e.stopped=!0,e.schedulerTimer!==null&&(window.clearInterval(e.schedulerTimer),e.schedulerTimer=null);for(let n of e.ambientTimers)window.clearTimeout(n);if(e.ambientTimers.length=0,!this.ctx||this.ctx.state==="closed"){e.sources.clear();return}let a=this.ctx.currentTime;try{e.bus.gain.cancelScheduledValues(a),e.bus.gain.setValueAtTime(Math.max(1e-4,e.bus.gain.value),a),e.bus.gain.linearRampToValueAtTime(1e-4,a+t)}catch{}e.cleanupTimer=window.setTimeout(()=>{for(let n of e.sources){try{n.stop()}catch{}try{n.disconnect()}catch{}}e.sources.clear();try{e.bus.disconnect()}catch{}e.cleanupTimer=null},Math.ceil((t+.08)*1e3))}isSessionActive(e){return!e.stopped&&this.activeSession===e&&!!this.ctx&&this.ctx.state==="running"}trackSource(e,t){e.sources.add(t),t.onended=()=>{e.sources.delete(t);try{t.disconnect()}catch{}}}connectWithPan(e,t,a=0){if(!this.ctx||!this.canPan||a===0)return t.connect(e.bus),t;let n=this.ctx.createStereoPanner();return n.pan.setValueAtTime(Qi(a,-1,1),this.ctx.currentTime),t.connect(n),n.connect(e.bus),n}startLookahead(e,t,a,n){if(!this.ctx)return;let i=0,r=this.ctx.currentTime+.06,o=.28,l=()=>{if(!this.isSessionActive(e)||!this.ctx)return;let d=this.ctx.currentTime;for(r<d-.15&&(r=d+.05);r<d+o;)n(i,r),i=(i+1)%a,r+=t};l(),e.schedulerTimer=window.setInterval(l,90)}playHarp(e,t,a,n,i=.065,r=0){if(!this.ctx||e.stopped)return;let o=this.ctx,l=cn(t),d=o.createOscillator();d.type="triangle",d.frequency.setValueAtTime(l,a);let c=o.createOscillator();c.type="sine",c.frequency.setValueAtTime(l*2,a);let p=o.createGain();p.gain.setValueAtTime(.24,a),p.gain.exponentialRampToValueAtTime(.01,a+Math.min(n*.45,.55));let m=o.createBiquadFilter();m.type="lowpass",m.frequency.setValueAtTime(Math.min(5200,l*6.5),a),m.frequency.exponentialRampToValueAtTime(Math.max(480,l*1.6),a+n*.85);let u=o.createGain();u.gain.setValueAtTime(1e-4,a),u.gain.linearRampToValueAtTime(i,a+.012),u.gain.exponentialRampToValueAtTime(i*.32,a+Math.min(.28,n*.4)),u.gain.exponentialRampToValueAtTime(1e-4,a+n),d.connect(m),c.connect(p),p.connect(m),m.connect(u),this.connectWithPan(e,u,r),this.trackSource(e,d),this.trackSource(e,c),d.start(a),c.start(a),d.stop(a+n+.06),c.stop(a+n+.06)}playPadChord(e,t,a,n,i=.032,r=720,o=.55,l=!1){if(!this.ctx||e.stopped)return;let d=this.ctx,c=d.createBiquadFilter();c.type="lowpass",c.Q.setValueAtTime(l?1.8:.7,a),c.frequency.setValueAtTime(Math.max(240,r*.65),a),c.frequency.linearRampToValueAtTime(r,a+Math.min(n*.45,1.4)),c.frequency.linearRampToValueAtTime(Math.max(240,r*.72),a+n);let p=d.createGain();p.gain.setValueAtTime(1e-4,a),p.gain.linearRampToValueAtTime(i,a+Math.min(o,n*.4)),p.gain.setValueAtTime(i*.9,a+Math.max(o,n*.65)),p.gain.exponentialRampToValueAtTime(1e-4,a+n+.25),c.connect(p),p.connect(e.bus),t.forEach((m,u)=>{let h=cn(m),b=l?[-8,8]:[-4,4];for(let f of b){let g=d.createOscillator();g.type=l?"sawtooth":u===0?"sine":"triangle",g.frequency.setValueAtTime(h,a),g.detune.setValueAtTime(f,a);let v=d.createGain();v.gain.setValueAtTime(1/(t.length*1.6),a),g.connect(v),v.connect(c),this.trackSource(e,g),g.start(a),g.stop(a+n+.35)}})}playFlute(e,t,a,n,i=.068,r=.08){if(!this.ctx||e.stopped)return;let o=this.ctx,l=cn(t),d=o.createOscillator();d.type="triangle",d.frequency.setValueAtTime(l*.992,a),d.frequency.exponentialRampToValueAtTime(l,a+.045);let c=o.createOscillator();c.type="sine",c.frequency.setValueAtTime(l,a);let p=o.createGain();p.gain.setValueAtTime(.42,a);let m=o.createOscillator();m.type="sine",m.frequency.setValueAtTime(5.1,a);let u=o.createGain();u.gain.setValueAtTime(1e-4,a),u.gain.linearRampToValueAtTime(Math.min(7,l*.008),a+Math.min(.28,n*.5)),m.connect(u),u.connect(d.frequency),u.connect(c.frequency);let h=o.createBiquadFilter();h.type="lowpass",h.frequency.setValueAtTime(Math.min(2600,l*3.1),a);let b=o.createGain();if(b.gain.setValueAtTime(1e-4,a),b.gain.linearRampToValueAtTime(i,a+.065),b.gain.setValueAtTime(i*.85,a+Math.max(.08,n*.72)),b.gain.exponentialRampToValueAtTime(1e-4,a+n+.08),d.connect(h),c.connect(p),p.connect(h),h.connect(b),this.connectWithPan(e,b,r),this.noiseBuffer){let f=o.createBufferSource();f.buffer=this.noiseBuffer;let g=o.createBiquadFilter();g.type="bandpass",g.frequency.setValueAtTime(Math.min(3200,l*2.2),a),g.Q.setValueAtTime(3.2,a);let v=o.createGain();v.gain.setValueAtTime(1e-4,a),v.gain.linearRampToValueAtTime(i*.22,a+.02),v.gain.exponentialRampToValueAtTime(1e-4,a+.09),f.connect(g),g.connect(v),this.connectWithPan(e,v,r),this.trackSource(e,f),f.start(a,Math.random()*2,.11)}this.trackSource(e,d),this.trackSource(e,c),this.trackSource(e,m),d.start(a),c.start(a),m.start(a),d.stop(a+n+.14),c.stop(a+n+.14),m.stop(a+n+.14)}playBell(e,t,a,n,i=.036,r=0){if(!this.ctx||e.stopped)return;let o=this.ctx,l=cn(t),d=o.createOscillator();d.type="sine",d.frequency.setValueAtTime(l,a);let c=o.createOscillator();c.type="sine",c.frequency.setValueAtTime(l*2,a);let p=o.createGain();p.gain.setValueAtTime(1e-4,a),p.gain.linearRampToValueAtTime(i,a+.008),p.gain.exponentialRampToValueAtTime(1e-4,a+n);let m=o.createGain();m.gain.setValueAtTime(1e-4,a),m.gain.linearRampToValueAtTime(i*.28,a+.006),m.gain.exponentialRampToValueAtTime(1e-4,a+n*.45),d.connect(p),c.connect(m),this.connectWithPan(e,p,r),this.connectWithPan(e,m,r),this.trackSource(e,d),this.trackSource(e,c),d.start(a),c.start(a),d.stop(a+n+.06),c.stop(a+n+.06)}playPluck(e,t,a,n,i=.056,r=0,o=2400){if(!this.ctx||e.stopped)return;let l=this.ctx,d=cn(t),c=l.createOscillator();c.type="sawtooth",c.frequency.setValueAtTime(d,a);let p=l.createOscillator();p.type="triangle",p.frequency.setValueAtTime(d,a);let m=l.createGain();m.gain.setValueAtTime(.6,a);let u=l.createBiquadFilter();u.type="lowpass",u.Q.setValueAtTime(1.4,a),u.frequency.setValueAtTime(Math.min(4800,o),a),u.frequency.exponentialRampToValueAtTime(Math.max(240,d*1.25),a+n*.72);let h=l.createGain();h.gain.setValueAtTime(1e-4,a),h.gain.linearRampToValueAtTime(i,a+.007),h.gain.exponentialRampToValueAtTime(1e-4,a+n),c.connect(u),p.connect(m),m.connect(u),u.connect(h),this.connectWithPan(e,h,r),this.trackSource(e,c),this.trackSource(e,p),c.start(a),p.start(a),c.stop(a+n+.05),p.stop(a+n+.05)}playBass(e,t,a,n,i=.075,r=!1){if(!this.ctx||e.stopped)return;let o=this.ctx,l=cn(t),d=o.createOscillator();d.type=r?"sawtooth":"triangle",d.frequency.setValueAtTime(l,a);let c=o.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(r?620:280,a),r&&c.frequency.exponentialRampToValueAtTime(190,a+n*.85);let p=o.createGain();p.gain.setValueAtTime(1e-4,a),p.gain.linearRampToValueAtTime(i,a+.015),p.gain.exponentialRampToValueAtTime(1e-4,a+n),d.connect(c),c.connect(p),p.connect(e.bus),this.trackSource(e,d),d.start(a),d.stop(a+n+.06)}playBrassLead(e,t,a,n,i=.068,r=0){if(!this.ctx||e.stopped)return;let o=this.ctx,l=cn(t),d=o.createBiquadFilter();d.type="lowpass",d.Q.setValueAtTime(1.5,a),d.frequency.setValueAtTime(Math.max(520,l*1.4),a),d.frequency.linearRampToValueAtTime(Math.min(3400,l*4.2),a+.09),d.frequency.exponentialRampToValueAtTime(Math.max(460,l*1.9),a+n);let c=o.createGain();c.gain.setValueAtTime(1e-4,a),c.gain.linearRampToValueAtTime(i,a+.055),c.gain.setValueAtTime(i*.84,a+Math.max(.08,n*.72)),c.gain.exponentialRampToValueAtTime(1e-4,a+n+.09),d.connect(c),this.connectWithPan(e,c,r);for(let p of[-6,6]){let m=o.createOscillator();m.type="sawtooth",m.frequency.setValueAtTime(l,a),m.detune.setValueAtTime(p,a);let u=o.createGain();u.gain.setValueAtTime(.45,a),m.connect(u),u.connect(d),this.trackSource(e,m),m.start(a),m.stop(a+n+.14)}}playDrum(e,t,a,n=.08){if(!this.ctx||e.stopped)return;let i=this.ctx;if(a==="kick"){let r=i.createOscillator();r.type="sine",r.frequency.setValueAtTime(132,t),r.frequency.exponentialRampToValueAtTime(42,t+.16);let o=i.createGain();o.gain.setValueAtTime(1e-4,t),o.gain.linearRampToValueAtTime(n,t+.006),o.gain.exponentialRampToValueAtTime(1e-4,t+.22),r.connect(o),o.connect(e.bus),this.trackSource(e,r),r.start(t),r.stop(t+.24)}else if(a==="tom"){let r=i.createOscillator();r.type="triangle",r.frequency.setValueAtTime(185,t),r.frequency.exponentialRampToValueAtTime(76,t+.15);let o=i.createGain();o.gain.setValueAtTime(1e-4,t),o.gain.linearRampToValueAtTime(n,t+.005),o.gain.exponentialRampToValueAtTime(1e-4,t+.19),r.connect(o),o.connect(e.bus),this.trackSource(e,r),r.start(t),r.stop(t+.22)}else if(a==="snare"&&this.noiseBuffer){let r=i.createBufferSource();r.buffer=this.noiseBuffer;let o=i.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(2200,t),o.Q.setValueAtTime(.85,t);let l=i.createGain();l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime(n,t+.004),l.gain.exponentialRampToValueAtTime(1e-4,t+.13),r.connect(o),o.connect(l),l.connect(e.bus),this.trackSource(e,r),r.start(t,Math.random()*2,.15)}else if(a==="hat"&&this.noiseBuffer){let r=i.createBufferSource();r.buffer=this.noiseBuffer;let o=i.createBiquadFilter();o.type="highpass",o.frequency.setValueAtTime(5200,t);let l=i.createGain();l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime(n,t+.002),l.gain.exponentialRampToValueAtTime(1e-4,t+.048),r.connect(o),o.connect(l),l.connect(e.bus),this.trackSource(e,r),r.start(t,Math.random()*2.5,.06)}else if(this.noiseBuffer){let r=i.createBufferSource();r.buffer=this.noiseBuffer;let o=i.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(1600,t),o.Q.setValueAtTime(1.1,t);let l=i.createGain();l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime(n,t+.006),l.gain.exponentialRampToValueAtTime(1e-4,t+.11),r.connect(o),o.connect(l),l.connect(e.bus),this.trackSource(e,r),r.start(t,Math.random()*2.5,.13)}}startWindBed(e,t,a,n,i=0){if(!this.ctx||!this.noiseBuffer||e.stopped)return;let r=this.ctx,o=r.currentTime,l=r.createBufferSource();l.buffer=this.noiseBuffer,l.loop=!0;let d=r.createBiquadFilter();d.type="bandpass",d.frequency.setValueAtTime((a+n)*.5,o),d.Q.setValueAtTime(1.8,o);let c=r.createOscillator();c.type="sine",c.frequency.setValueAtTime(.11+Math.random()*.06,o);let p=r.createGain();p.gain.setValueAtTime((n-a)*.5,o),c.connect(p),p.connect(d.frequency);let m=r.createGain();m.gain.setValueAtTime(1e-4,o),m.gain.linearRampToValueAtTime(t,o+1.8);let u=r.createOscillator();u.type="sine",u.frequency.setValueAtTime(.075+Math.random()*.04,o);let h=r.createGain();h.gain.setValueAtTime(t*.42,o),u.connect(h),h.connect(m.gain),l.connect(d),d.connect(m),this.connectWithPan(e,m,i),this.trackSource(e,l),this.trackSource(e,c),this.trackSource(e,u),l.start(o,Math.random()*2.5),c.start(o),u.start(o)}scheduleDistantThunder(e){let t=()=>{let a=13500+Math.random()*11e3,n=window.setTimeout(()=>{if(!this.isSessionActive(e)||!this.ctx||!this.noiseBuffer)return;let i=this.ctx,r=i.currentTime,o=3.8+Math.random()*1.6,l=(Math.random()-.5)*.9,d=i.createBufferSource();d.buffer=this.noiseBuffer;let c=i.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(210,r),c.frequency.exponentialRampToValueAtTime(72,r+o);let p=i.createOscillator();p.type="sine",p.frequency.setValueAtTime(54+Math.random()*10,r),p.frequency.exponentialRampToValueAtTime(34,r+o*.9);let m=i.createGain();m.gain.setValueAtTime(1e-4,r),m.gain.linearRampToValueAtTime(.036,r+.55),m.gain.exponentialRampToValueAtTime(1e-4,r+o);let u=i.createGain();u.gain.setValueAtTime(1e-4,r),u.gain.linearRampToValueAtTime(.075,r+.48),u.gain.linearRampToValueAtTime(.032,r+1.35),u.gain.linearRampToValueAtTime(.052,r+1.9),u.gain.exponentialRampToValueAtTime(1e-4,r+o),d.connect(c),c.connect(u),p.connect(m),this.connectWithPan(e,u,l),this.connectWithPan(e,m,l),this.trackSource(e,d),this.trackSource(e,p),d.start(r,Math.random()*1.5,o+.1),p.start(r),p.stop(r+o+.1),t()},a);e.ambientTimers.push(n)};t()}runTitle(e){let t=.39473684210526316,a=t*8,n=[0,2,1,3,4,2,3,1];this.startWindBed(e,.012,320,680,0),this.startLookahead(e,t,64,(i,r)=>{let o=Math.floor(i/8),l=i%8,d=bc[o];l===0&&(this.playPadChord(e,d.notes.slice(0,4),r,a*1.08,.052,680,.72,!1),this.playBass(e,d.root,r,a*.92,.058,!1));let c=n[l]%d.notes.length,p=d.notes[c]+(l===4?12:0),m=(c-2)*.24,u=l===0?.068:l===4?.062:.046;this.playHarp(e,p,r,t*3.8,u,m);let h=xc.find(b=>b.step===i);h&&this.playBell(e,h.midi,r,h.durSteps*t*1.2,h.gain??.03,o%2?.35:-.35)})}runWorldMap(e){let t=.29411764705882354,a=t*8,n=[{root:41,notes:[53,60,65,69]},{root:48,notes:[55,60,64,67]},{root:38,notes:[50,57,62,65]},{root:46,notes:[53,58,62,65]}],i=[{step:0,midi:72,durSteps:3,gain:.09},{step:3,midi:74,durSteps:1,gain:.07},{step:4,midi:77,durSteps:4,gain:.095},{step:8,midi:76,durSteps:3,gain:.088},{step:11,midi:72,durSteps:1,gain:.07},{step:12,midi:69,durSteps:4,gain:.085},{step:16,midi:74,durSteps:3,gain:.09},{step:19,midi:72,durSteps:1,gain:.072},{step:20,midi:69,durSteps:4,gain:.088},{step:24,midi:70,durSteps:2,gain:.085},{step:26,midi:74,durSteps:2,gain:.09},{step:28,midi:72,durSteps:4,gain:.092}];this.startLookahead(e,t,32,(r,o)=>{let l=Math.floor(r/8),d=r%8,c=n[l];d===0?(this.playPadChord(e,c.notes,o,a*1.05,.055,920,.25,!1),this.playDrum(e,o,"kick",.11)):d===4&&this.playDrum(e,o,"tom",.07),d%2===0&&this.playBass(e,c.root,o,t*1.4,.095,!1);let p=c.notes[d%c.notes.length]+(d>=4?12:0);this.playHarp(e,p,o,t*2.3,.068,(d%4-1.5)*.22);let m=i.find(u=>u.step===r);m&&this.playFlute(e,m.midi,o,m.durSteps*t,m.gain??.088,.08)})}runBattleCliff(e){let n=[{root:38,notes:[50,57,62,65]},{root:34,notes:[53,58,62,65]},{root:36,notes:[55,60,64,67]},{root:33,notes:[52,57,61,64]},{root:38,notes:[50,57,62,65]},{root:41,notes:[53,57,60,65]},{root:43,notes:[55,58,62,67]},{root:33,notes:[52,57,61,67]}],i=[{step:0,midi:69,durSteps:2,gain:.12},{step:2,midi:74,durSteps:2,gain:.125},{step:4,midi:72,durSteps:2,gain:.115},{step:6,midi:69,durSteps:2,gain:.11},{step:8,midi:70,durSteps:3,gain:.12},{step:11,midi:74,durSteps:1,gain:.105},{step:12,midi:77,durSteps:4,gain:.13},{step:16,midi:76,durSteps:2,gain:.125},{step:18,midi:72,durSteps:2,gain:.11},{step:20,midi:74,durSteps:4,gain:.12},{step:24,midi:73,durSteps:3,gain:.118},{step:27,midi:69,durSteps:1,gain:.1},{step:28,midi:76,durSteps:4,gain:.125},{step:32,midi:74,durSteps:2,gain:.125},{step:34,midi:77,durSteps:2,gain:.13},{step:36,midi:76,durSteps:2,gain:.12},{step:38,midi:74,durSteps:2,gain:.115},{step:40,midi:77,durSteps:3,gain:.13},{step:43,midi:81,durSteps:1,gain:.12},{step:44,midi:79,durSteps:4,gain:.135},{step:48,midi:77,durSteps:2,gain:.12},{step:50,midi:74,durSteps:2,gain:.115},{step:52,midi:79,durSteps:4,gain:.128},{step:56,midi:81,durSteps:2,gain:.135},{step:58,midi:79,durSteps:2,gain:.12},{step:60,midi:76,durSteps:4,gain:.13}];this.startLookahead(e,.234375,64,(r,o)=>{let l=Math.floor(r/8),d=r%8,c=n[l];d===0&&this.playPadChord(e,c.notes,o,1.875*1.02,.072,1380,.14,!0),this.playBass(e,c.root+(d%2===1?12:0),o,.234375*.85,d===0||d===4?.14:.095,!0);let p=c.notes[[0,2,1,3,2,3,1,2][d]%c.notes.length]+(d===3||d===7?12:0);this.playPluck(e,p,o,.234375*1.35,d%2===0?.078:.056,(d%4-1.5)*.25,3400),(d===0||d===3||d===4)&&this.playDrum(e,o,"kick",d===0?.19:.14),(d===2||d===6)&&this.playDrum(e,o,"snare",.115),this.playDrum(e,o,"hat",d%2===0?.048:.03);let m=i.find(u=>u.step===r);m&&this.playBrassLead(e,m.midi,o,m.durSteps*.234375*.94,m.gain??.12,.05)})}runBattleBridge(e){let t=.22388059701492538,a=t*8,n=[{root:40,notes:[52,59,64,67]},{root:36,notes:[55,60,64,67]},{root:38,notes:[54,57,62,66]},{root:35,notes:[54,59,63,66]},{root:40,notes:[52,59,64,67]},{root:33,notes:[52,57,60,64]},{root:36,notes:[55,60,64,67]},{root:35,notes:[54,59,63,69]}],i=[{step:0,midi:76,durSteps:2,gain:.125},{step:2,midi:74,durSteps:1,gain:.105},{step:3,midi:71,durSteps:3,gain:.12},{step:6,midi:74,durSteps:2,gain:.115},{step:8,midi:79,durSteps:3,gain:.13},{step:11,midi:76,durSteps:1,gain:.11},{step:12,midi:72,durSteps:4,gain:.122},{step:16,midi:78,durSteps:2,gain:.125},{step:18,midi:74,durSteps:2,gain:.115},{step:20,midi:78,durSteps:2,gain:.125},{step:22,midi:81,durSteps:2,gain:.135},{step:24,midi:79,durSteps:2,gain:.13},{step:26,midi:75,durSteps:2,gain:.12},{step:28,midi:76,durSteps:4,gain:.13}];this.startWindBed(e,.024,340,900,-.25),this.startLookahead(e,t,64,(r,o)=>{let l=Math.floor(r/8),d=r%8,c=n[l];d===0&&this.playPadChord(e,c.notes,o,a*1.02,.072,1460,.12,!0),this.playBass(e,c.root+(d%4===2?7:d%2===1?12:0),o,t*.8,.125,!0);let p=c.notes[(d*2+l)%c.notes.length]+(d>=4?12:0);this.playPluck(e,p,o,t*1.15,.075,d%2===0?-.32:.32,3800),(d===0||d===4||l%2===1&&d===7)&&this.playDrum(e,o,"kick",.185),(d===2||d===6)&&this.playDrum(e,o,"snare",.12),d===5&&l%2===0&&this.playDrum(e,o,"tom",.11),this.playDrum(e,o,"hat",d%2===1?.055:.032);let m=i.find(u=>u.step===r%32);m&&this.playBrassLead(e,m.midi+(r>=32?12:0)*(l===6?1:0),o,m.durSteps*t*.92,m.gain??.12,.04)})}runBattleAltar(e){let t=.21739130434782608,a=t*8,n=kl,i=[{root:38,notes:[53,57,62,65]},{root:43,notes:[55,59,62,67]},{root:48,notes:[55,60,64,67]},{root:45,notes:[57,60,64,69]},{root:41,notes:[53,57,60,64]},{root:38,notes:[53,57,62,65]},{root:40,notes:[52,56,59,64]},{root:40,notes:[56,59,64,68]}];this.startLookahead(e,t,128,(r,o)=>{let l=r>=64,d=r%64,c=Math.floor(d/8),p=d%8,m=(l?i:n)[c];p===0&&this.playPadChord(e,m.notes,o,a*1.02,.082,l?1680:1380,.1,!0),this.playBass(e,m.root+(p%2===1?12:0),o,t*.82,p===0||p===4?.15:.105,!0);let u=m.notes[[0,2,1,3,2,0,3,2][p]%m.notes.length]+(l||p===3||p===6?12:0);this.playPluck(e,u,o,t*1.25,.078,(p%4-1.5)*.28,3900),(p===0||p===4||l&&p===3)&&this.playDrum(e,o,"kick",.2),(p===2||p===6)&&this.playDrum(e,o,"snare",.13),p===7&&c%4===3&&this.playDrum(e,o,"tom",.125),this.playDrum(e,o,"hat",p%2===0?.05:.036);let h=Tl.find(b=>b.step===d);h&&(this.playBrassLead(e,h.midi+(l?5:0),o,h.durSteps*t*.94,.13,.05),l&&this.playHarp(e,h.midi+12,o,h.durSteps*t*1.1,.055,-.28))})}runBattleBoss(e){let t=.20833333333333334,a=t*8,n=[{root:37,notes:[49,56,61,64]},{root:33,notes:[52,57,61,64]},{root:35,notes:[54,59,63,66]},{root:32,notes:[51,56,60,63]}],i=[73,76,75,73,71,73,76,80];this.startLookahead(e,t,32,(r,o)=>{let l=Math.floor(r/8),d=r%8,c=n[l];d===0&&this.playPadChord(e,c.notes,o,a*1.02,.088,1780,.08,!0),this.playBass(e,c.root+(d%2===1?12:0),o,t*.78,.15,!0),(d===0||d===2||d===3||d===4||d===6)&&this.playDrum(e,o,"kick",.21),(d===2||d===6)&&this.playDrum(e,o,"snare",.135),this.playDrum(e,o,"hat",.048),(d%2===0||d===7)&&this.playBrassLead(e,i[d]+(l===3?-1:0),o,t*1.6,.125,.04),this.playPluck(e,c.notes[d%4]+12,o,t*1.05,.072,d%2?.35:-.35,4200)})}runMorning(e){let n=[0,1,2,4,3,2,1,2];this.startWindBed(e,.022,380,920,-.2),this.startLookahead(e,.3125,64,(i,r)=>{let o=Math.floor(i/8),l=i%8,d=yc[o];l===0?(this.playPadChord(e,d.notes.slice(0,4),r,2.5*1.04,.034,860,.48,!1),this.playBass(e,d.root,r,.3125*3.6,.065,!1)):l===4&&this.playBass(e,d.root+7,r,.3125*3.2,.044,!1);let c=n[l]%d.notes.length,p=d.notes[c]+(l===3||l===7?12:0),m=-.32+c*.16,u=l===0?.06:l===4?.052:.04;this.playHarp(e,p,r,.3125*3.1,u,m);let h=vc.find(b=>b.step===i);h&&this.playFlute(e,h.midi,r,h.durSteps*.3125*.96,h.gain??.07,.1)})}runBreezy(e){let t=.3409090909090909,a=t*8;this.startWindBed(e,.042,240,780,-.35),this.startWindBed(e,.024,620,1420,.35),this.scheduleDistantThunder(e),this.startLookahead(e,t,64,(n,i)=>{let r=Math.floor(n/8),o=n%8,l=wc[r];o===0&&(this.playPadChord(e,l.notes.slice(0,4),i,a*1.12,.04,610,.68,!1),this.playBass(e,l.root,i,a*.88,.062,!1));let d=Sc.find(p=>p.step===n);if(d)this.playPluck(e,d.midi,i,d.durSteps*t*1.45,d.gain??.056,(n%4-1.5)*.22,2300);else if(o===4){let p=l.notes[1]+12;this.playHarp(e,p,i,t*4,.028,.26)}let c=kc.find(p=>p.step===n);c&&this.playFlute(e,c.midi,i,c.durSteps*t*1.05,c.gain??.036,-.22)})}runSunset(e){let t=.2542372881355932,a=t*8,n=[0,2,1,3,2,0,3,2];this.startWindBed(e,.015,220,560,0),this.startLookahead(e,t,64,(i,r)=>{let o=Math.floor(i/8),l=i%8,d=kl[o];l===0&&this.playPadChord(e,d.notes,r,a*1.02,o===3||o===7?.062:.05,o===3||o===7?1280:960,.32,!0);let c=l%2===1?12:0,p=l===0||l===4?.095:.062;this.playBass(e,d.root+c,r,t*.88,p,!0);let m=n[l]%d.notes.length,u=d.notes[m]+(l===3||l===6?12:0),h=l===0||l===3||l===6?.054:.036;this.playPluck(e,u,r,t*1.65,h,(m-1.5)*.28,3100),(l===0||l===4||o%2===1&&l===6)&&this.playDrum(e,r,"kick",l===0?.095:.062),(l===2||l===6)&&this.playDrum(e,r,"brush",.034);let b=Tl.find(f=>f.step===i);b&&this.playBrassLead(e,b.midi,r,b.durSteps*t*.94,b.gain??.068,.04)})}runVictory(e){if(!this.ctx)return;let t=this.ctx.currentTime+.04,a=[{t:0,notes:[60,65,69],dur:.22,peak:.062},{t:.16,notes:[65,69,72],dur:.24,peak:.068},{t:.34,notes:[69,72,77],dur:.52,peak:.074},{t:.88,notes:[62,65,70,74],dur:.42,peak:.066},{t:1.28,notes:[64,67,72,76],dur:.48,peak:.07},{t:1.78,notes:[62,65,69,74],dur:.46,peak:.068},{t:2.24,notes:[62,67,70,74],dur:.44,peak:.068},{t:2.68,notes:[64,67,72,79],dur:.56,peak:.072},{t:3.24,notes:[53,60,65,69,76,77],dur:4.8,peak:.078}];for(let r of a)if(this.playPadChord(e,r.notes,t+r.t,r.dur,r.peak,1650,.06,r.t<3.2),(r.t===.34||r.t===3.24)&&this.playDrum(e,t+r.t,"kick",.085),r.t>=.34){let o=r.notes[r.notes.length-1];this.playBrassLead(e,o,t+r.t,Math.min(r.dur,1.4),.058,.06)}let n=[53,60,64,65,69,72,76,77,81,84];n.forEach((r,o)=>{this.playHarp(e,r,t+3.26+o*.075,2.2,.052,(o/n.length-.5)*.8)});let i=window.setTimeout(()=>{if(!this.isSessionActive(e)||!this.ctx)return;let r=[{root:41,notes:[53,60,64,69,72]},{root:41,notes:[53,62,67,71,76]},{root:48,notes:[55,60,64,67,71]},{root:41,notes:[53,60,64,69,71]}];this.startLookahead(e,1.25,16,(o,l)=>{let d=Math.floor(o/4),c=o%4,p=r[d];c===0&&(this.playPadChord(e,p.notes.slice(0,4),l,5.4,.044,760,.9,!1),this.playBass(e,p.root,l,4.6,.045,!1));let m=p.notes[(c+d)%p.notes.length]+12;this.playBell(e,m,l+.12,2.4,.024,c%2===0?-.35:.35)})},5200);e.ambientTimers.push(i)}runDefeat(e){if(!this.ctx)return;let t=this.ctx.currentTime+.06;this.startWindBed(e,.02,180,460,0),[{t:0,notes:[50,53,57,62],bass:38,top:74,dur:2.3},{t:2.1,notes:[48,53,57,60],bass:36,top:72,dur:2.3},{t:4.2,notes:[46,53,57,62],bass:34,top:70,dur:2.3},{t:6.3,notes:[45,52,57,62],bass:33,top:69,dur:2.1},{t:8.2,notes:[45,52,55,61],bass:33,top:67,dur:2.1},{t:10.1,notes:[43,50,53,58],bass:31,top:65,dur:2.3},{t:12.2,notes:[40,50,55,58],bass:28,top:64,dur:2.2},{t:14.2,notes:[50,53,57,64],bass:38,top:62,dur:5.5}].forEach((i,r)=>{this.playPadChord(e,i.notes,t+i.t,i.dur,.048,490,.52,!1),this.playBass(e,i.bass,t+i.t,i.dur*.92,.06,!1),this.playFlute(e,i.top,t+i.t+.14,i.dur*.85,.052,r%2===0?-.15:.15),this.playHarp(e,i.notes[2]+12,t+i.t+.55,2.4,.032,.25)});let n=window.setTimeout(()=>{this.isSessionActive(e)&&this.startLookahead(e,2.6,8,(i,r)=>{(i===0||i===4)&&(this.playPadChord(e,[50,57,62],r,10.8,.03,380,1.4,!1),this.playBass(e,38,r,9.6,.042,!1));let o=[69,65,64,62];i%2===0&&this.playHarp(e,o[i/2%o.length],r+.4,3,.024,i%4===0?-.25:.25)})},18200);e.ambientTimers.push(n)}};var us="v1.2.0-mobile";var El=!1,Fa=!1;function Tc(){return typeof matchMedia=="function"?matchMedia("(pointer: coarse)"):null}function ot(){return Fa}function ms(){let s=window.innerWidth,e=window.innerHeight;return{width:s,height:e,portrait:e>s,short:e<=500,narrow:s<=600,touch:Fa}}function Cl(){let s=ms();return s.touch&&(s.short||s.narrow)}function Mc(){return typeof matchMedia=="function"&&matchMedia("(display-mode: standalone), (display-mode: fullscreen)").matches||navigator.standalone===!0}function cs(s){Fa!==s&&(Fa=s,document.documentElement.classList.toggle("is-touch",s),window.dispatchEvent(new CustomEvent("juno:viewport",{detail:ms()})))}function ps(){let s=ms(),e=document.documentElement;e.classList.toggle("is-short",s.short),e.classList.toggle("is-narrow",s.narrow),e.classList.toggle("is-portrait",s.portrait),e.classList.toggle("is-landscape",!s.portrait),e.classList.toggle("is-standalone",Mc()),e.style.setProperty("--app-h",`${s.height}px`),e.style.setProperty("--app-w",`${s.width}px`),window.dispatchEvent(new CustomEvent("juno:viewport",{detail:s}))}function di(){if(El)return;El=!0;let s=Tc();Fa=!!s?.matches,document.documentElement.classList.toggle("is-touch",Fa),s?.addEventListener?.("change",a=>cs(a.matches)),window.addEventListener("pointerdown",a=>{a.pointerType==="touch"?cs(!0):a.pointerType==="mouse"&&!s?.matches&&cs(!1)},{capture:!0,passive:!0});let e=0,t=()=>{cancelAnimationFrame(e),e=requestAnimationFrame(ps)};window.addEventListener("resize",t),window.addEventListener("orientationchange",()=>setTimeout(ps,120)),window.visualViewport?.addEventListener("resize",t),document.addEventListener("gesturestart",a=>a.preventDefault(),{passive:!1}),document.addEventListener("dblclick",a=>{Fa&&a.preventDefault()}),ps()}async function Nn(){let s=document.documentElement;try{document.fullscreenElement||(s.requestFullscreen?await s.requestFullscreen({navigationUI:"hide"}):s.webkitRequestFullscreen&&await s.webkitRequestFullscreen())}catch{}try{let e=screen.orientation;e?.lock&&await e.lock("landscape")}catch{}return!!document.fullscreenElement}async function eo(){try{document.fullscreenElement&&await document.exitFullscreen()}catch{}}function mt(s=8){if(Fa)try{navigator.vibrate?.(s)}catch{}}var Il="juno.quality",Fn=Ec(),hs=new Set;function Ec(){try{let s=localStorage.getItem(Il);if(s==="high"||s==="low"||s==="auto")return s}catch{}return"auto"}function Cc(){return navigator.connection??null}function pn(){if(Fn==="low")return!0;if(Fn==="high")return!1;let s=Cc();if(s?.saveData||s?.effectiveType==="slow-2g"||s?.effectiveType==="2g"||s?.effectiveType==="3g")return!0;let t=navigator.deviceMemory,a=navigator.hardwareConcurrency;return typeof t=="number"&&t>0&&t<=4||typeof a=="number"&&a>0&&a<=4&&ot()?!0:typeof t=="number"&&t>4||typeof a=="number"&&a>4?!1:Cl()}function Pl(){typeof document>"u"||document.documentElement.classList.toggle("quality-4g",pn())}function fs(){return Fn}function Rl(s=Fn){switch(s){case"high":return"Alta";case"low":return"4G";default:return pn()?"Auto (4G)":"Auto (Alta)"}}function un(){return pn()}function Al(){return pn()?2:3}function Bl(s){return!s||!pn()?s:s.startsWith("./assets/")&&!s.startsWith("./assets/icons/")?s.replace("./assets/","./assets-mobile/"):s.startsWith("assets/")&&!s.startsWith("assets/icons/")?s.replace("assets/","assets-mobile/"):s}function jl(s){Fn=s;try{localStorage.setItem(Il,s)}catch{}Pl();let e=pn();for(let t of hs)t(e)}function Ll(){let s=["auto","high","low"],e=s.indexOf(Fn),t=s[(e+1)%s.length];return jl(t),t}function Hl(){let s=pn()?"high":"low";return jl(s),s==="low"}function to(s){return hs.add(s),()=>hs.delete(s)}Pl();var ao="./assets/bg/sky-clouds-juno.webp",$l=["./assets/bg/title-mural-juno.webp","./assets/bg/world-map-juno.webp"],gs=["./assets/bg/stage1-penhasco-clean.webp","./assets/bg/stage2-ponte-clean.webp","./assets/bg/stage3-altar-clean.webp","./assets/bg/stage4-cidadela-clean.webp","./assets/bg/stage5-santuario-clean.webp"],xs={stone:"./assets/textures/stone-top.webp",grass:"./assets/textures/grass-top.webp",sand:"./assets/textures/sand-top.webp",water:"./assets/textures/water-top.webp",cliff:"./assets/textures/cliff-side.webp"},Dl=["stone","grass","cliff"],hn={knight:"./assets/sprites/knight.webp",archer:"./assets/sprites/archer.webp",priestess:"./assets/sprites/priestess.webp",swordsman:"./assets/sprites/swordsman.webp","archer-novice":"./assets/sprites/archer-novice.webp",acolyte:"./assets/sprites/acolyte.webp",templar:"./assets/sprites/templar.webp",monk:"./assets/sprites/monk.webp",druid:"./assets/sprites/druid.webp","druid-wolf":"./assets/sprites/druid-wolf.webp","druid-bear":"./assets/sprites/druid-bear.webp",thief:"./assets/sprites/thief.webp",assassin:"./assets/sprites/assassin.webp",corsair:"./assets/sprites/corsair.webp",mage:"./assets/sprites/mage.webp",wizard:"./assets/sprites/wizard.webp",alchemist:"./assets/sprites/alchemist.webp","harpy-wind":"./assets/sprites/harpy-wind.webp","harpy-claw":"./assets/sprites/harpy-claw.webp","harpy-storm":"./assets/sprites/harpy-storm.webp","harpy-queen":"./assets/sprites/harpy-queen.webp","stone-golem":"./assets/sprites/stone-golem.webp","cloud-mage":"./assets/sprites/cloud-mage.webp","shield-warden":"./assets/sprites/shield-warden.webp"},ys=hn,ql=["swordsman","archer-novice","acolyte","thief","mage"],vs={pillar:"./assets/props/pillar.webp","pillar-broken":"./assets/props/pillar-broken.webp",crate:"./assets/props/crate.webp",barrel:"./assets/props/barrel.webp","barrel-explosive":"./assets/props/barrel-explosive.webp","grass-tuft":"./assets/props/grass-tuft.webp",boulder:"./assets/props/boulder.webp",shrine:"./assets/props/shrine.webp"},Ol=["crate","barrel","barrel-explosive","shrine"],Lt={knight:"./assets/portraits/knight.webp",archer:"./assets/portraits/archer.webp",priestess:"./assets/portraits/priestess.webp",swordsman:"./assets/portraits/swordsman.webp","archer-novice":"./assets/portraits/archer-novice.webp",acolyte:"./assets/portraits/acolyte.webp",templar:"./assets/portraits/templar.webp",monk:"./assets/portraits/monk.webp",druid:"./assets/portraits/druid.webp","druid-wolf":"./assets/portraits/druid-wolf.webp","druid-bear":"./assets/portraits/druid-bear.webp",thief:"./assets/portraits/thief.webp",assassin:"./assets/portraits/assassin.webp",corsair:"./assets/portraits/corsair.webp",mage:"./assets/portraits/mage.webp",wizard:"./assets/portraits/wizard.webp",alchemist:"./assets/portraits/alchemist.webp","harpy-wind":"./assets/portraits/harpy-wind.webp","harpy-claw":"./assets/portraits/harpy-claw.webp","harpy-storm":"./assets/portraits/harpy-storm.webp","harpy-queen":"./assets/portraits/harpy-queen.webp","stone-golem":"./assets/portraits/stone-golem.webp","cloud-mage":"./assets/portraits/cloud-mage.webp","shield-warden":"./assets/portraits/shield-warden.webp"},_l=new WeakMap;function fn(s){let e=_l.get(s);return e||(e={stageInFlight:new Map,spriteInFlight:new Map,textureInFlight:new Map,propInFlight:new Map,essentialInFlight:null,remainingInFlight:null,attemptedStages:new Set,attemptedSprites:new Set,attemptedTextures:new Set,attemptedProps:new Set,countedKeys:new Set},_l.set(s,e)),e}function mn(s){return!!(s&&s.complete&&s.naturalWidth>0)}function bs(s){let e=document.createElement("canvas");e.width=s.naturalWidth||256,e.height=s.naturalHeight||256;let t=e.getContext("2d");return!t||s.naturalWidth===0||s.naturalHeight===0||(t.drawImage(s,0,0),t.globalCompositeOperation="source-in",t.fillStyle="#fff9eb",t.fillRect(0,0,e.width,e.height),t.globalCompositeOperation="source-over"),e}function Ic(s){let e=Bl(s);return new Promise(t=>{let a=new Image;a.onload=()=>t(a),a.onerror=()=>{e!==s?(a.onerror=()=>t(a),a.src=s):t(a)},a.src=e})}function jt(s,e,t,a){e.countedKeys.has(t)||(e.countedKeys.add(t),s.loadedCount++,s.totalCount<s.loadedCount&&(s.totalCount=s.loadedCount),a?.(s.loadedCount,s.totalCount))}function no(s,e,t,a,n,i){let r=s[a];if(mn(r))return i?.(r,!0),Promise.resolve(r);let o=e.get(a);if(o)return o;let l=Ic(n).then(d=>(s[a]=d,i?.(d,!1),t.add(a),d)).finally(()=>{e.delete(a)});return e.set(a,l),l}function ws(s,e){let t=fn(s);return no(s.textures,t.textureInFlight,t.attemptedTextures,e,xs[e])}function Ss(s,e){let t=fn(s);return no(s.props,t.propInFlight,t.attemptedProps,e,vs[e])}async function zl(s){if(mn(s.bg))return s.bg;let e=await ga(s,ao);return e&&(s.bg=e),s.bg}function Nl(){return{bg:new Image,stageBgs:{},textures:{},sprites:{},spriteFlashes:{},props:{},portraits:{...Lt},ready:!1,loadedCount:0,totalCount:0}}async function ci(s,e){let t=ys[e];if(!t){let n=new Image;return s.sprites[e]=n,s.spriteFlashes[e]=bs(n),n}let a=fn(s);return no(s.sprites,a.spriteInFlight,a.attemptedSprites,e,t,(n,i)=>{(!i||!s.spriteFlashes[e])&&(s.spriteFlashes[e]=bs(n))})}async function ga(s,e){if(!e)return null;let t=fn(s);return no(s.stageBgs,t.stageInFlight,t.attemptedStages,e,e)}async function Fl(s,e){let t=s??Nl(),a=fn(t);if(a.essentialInFlight)return a.essentialInFlight;let n=$l.length+ql.length+Dl.length+Ol.length;t.totalCount=Math.max(t.totalCount,n);let i=(async()=>{let r=[];for(let o of $l)r.push(ga(t,o).then(()=>{jt(t,a,`stage:${o}`,e)}));for(let o of ql)r.push(ci(t,o).then(()=>{jt(t,a,`sprite:${o}`,e)}));for(let o of Dl)r.push(ws(t,o).then(()=>{jt(t,a,`tex:${o}`,e)}));for(let o of Ol)r.push(Ss(t,o).then(()=>{jt(t,a,`prop:${o}`,e)}));return await Promise.all(r),t.ready=!0,t})().finally(()=>{a.essentialInFlight=null});return a.essentialInFlight=i,i}async function ks(s,e){let t=fn(s);if(t.remainingInFlight)return t.remainingInFlight;let a=(async()=>{let n=Object.keys(xs),i=Object.keys(vs),r=Object.keys(ys),o=n.filter(h=>!mn(s.textures[h])&&!t.attemptedTextures.has(h)),l=i.filter(h=>!mn(s.props[h])&&!t.attemptedProps.has(h)),d=r.filter(h=>{let b=mn(s.sprites[h]);return b&&!s.spriteFlashes[h]&&(s.spriteFlashes[h]=bs(s.sprites[h])),!b&&!t.attemptedSprites.has(h)}),c=!mn(s.bg)&&!t.attemptedStages.has(ao),p=gs.filter(h=>!mn(s.stageBgs[h])&&!t.attemptedStages.has(h)),m=o.length+l.length+d.length+(c?1:0)+p.length;if(m===0){s.ready=!0;return}s.totalCount=Math.max(s.totalCount,t.countedKeys.size+m);let u=[];for(let h of d)u.push(ci(s,h).then(()=>{jt(s,t,`sprite:${h}`,e)}));for(let h of o)u.push(ws(s,h).then(()=>{jt(s,t,`tex:${h}`,e)}));for(let h of l)u.push(Ss(s,h).then(()=>{jt(s,t,`prop:${h}`,e)}));c&&u.push(zl(s).then(()=>{jt(s,t,`bg:${ao}`,e)})),await Promise.all(u),p.length>0&&await Promise.all(p.map(h=>ga(s,h).then(()=>{jt(s,t,`stage:${h}`,e)}))),s.ready=!0})().finally(()=>{t.remainingInFlight=null});return t.remainingInFlight=a,a}async function Vl(s){let e=Nl(),t=Object.keys(xs),a=Object.keys(ys),n=Object.keys(vs);e.totalCount=1+gs.length+t.length+a.length+n.length;let i=fn(e),r=[];r.push(zl(e).then(()=>{jt(e,i,`bg:${ao}`,s)}));for(let o of gs)r.push(ga(e,o).then(()=>{jt(e,i,`stage:${o}`,s)}));for(let o of t)r.push(ws(e,o).then(()=>{jt(e,i,`tex:${o}`,s)}));for(let o of a)r.push(ci(e,o).then(()=>{jt(e,i,`sprite:${o}`,s)}));for(let o of n)r.push(Ss(e,o).then(()=>{jt(e,i,`prop:${o}`,s)}));return await Promise.all(r),e.ready=!0,e}var pi={morning:{skyWashTop:"rgba(255, 246, 214, 0.08)",skyWashMid:"rgba(214, 234, 255, 0.02)",skyWashBot:"rgba(186, 214, 242, 0.07)",horizonGlow:"rgba(255, 241, 192, 0.24)",horizonY:.56,horizonSpan:.34,rimGlowColor:"rgba(255, 238, 178, 0.16)",cloudFarRGB:[255,250,238],cloudMidTopRGB:[255,248,226],cloudMidBotRGB:[176,194,220],fogRGB:[248,246,236],rayColorStart:"rgba(255, 240, 186, 0.42)",rayColorMid:"rgba(255, 228, 152, 0.14)",rayColorEnd:"rgba(255, 224, 148, 0)",sunBloomInner:"rgba(255, 246, 206, 0.30)",sunBloomMid:"rgba(255, 228, 156, 0.09)",moteRGB:[255,248,214],moteAltRGB:[255,222,134],featherPrimary:"#fcf7ea",featherSecondary:"#f7dfa0",featherQuill:"rgba(168, 144, 102, 0.48)",petalColors:["#fff6d6","#fae0a2","#f7f2e6"],filmicTopLeft:"rgba(255, 236, 176, 0.055)",filmicBotRight:"rgba(34, 58, 92, 0.065)",vignetteColor:"rgba(16, 26, 44, 0.28)",vignetteInner:.34,vignetteOuter:.78,birdColor:"rgba(54, 70, 96, 0.62)",waterCausticColor:"rgba(202, 250, 255, 0.42)",waterHighlightColor:"rgba(255, 252, 230, 0.66)",sprayTintRGB:[244,252,255]},breezy:{skyWashTop:"rgba(72, 114, 162, 0.18)",skyWashMid:"rgba(116, 160, 204, 0.08)",skyWashBot:"rgba(64, 98, 140, 0.16)",horizonGlow:"rgba(168, 216, 244, 0.20)",horizonY:.58,horizonSpan:.32,rimGlowColor:"rgba(176, 226, 252, 0.12)",cloudFarRGB:[204,226,246],cloudMidTopRGB:[226,242,255],cloudMidBotRGB:[92,122,160],fogRGB:[212,230,244],rayColorStart:"rgba(206, 240, 255, 0.38)",rayColorMid:"rgba(144, 210, 244, 0.12)",rayColorEnd:"rgba(128, 198, 236, 0)",sunBloomInner:"rgba(206, 242, 255, 0.22)",sunBloomMid:"rgba(142, 202, 238, 0.07)",moteRGB:[222,244,255],moteAltRGB:[152,214,246],featherPrimary:"#e6f3fc",featherSecondary:"#b9daf0",featherQuill:"rgba(76, 108, 138, 0.45)",petalColors:["#e0f2fe","#bae6fd","#cbd5e1"],filmicTopLeft:"rgba(182, 226, 252, 0.045)",filmicBotRight:"rgba(18, 36, 68, 0.11)",vignetteColor:"rgba(12, 22, 42, 0.38)",vignetteInner:.31,vignetteOuter:.76,birdColor:"rgba(42, 62, 88, 0.52)",waterCausticColor:"rgba(196, 244, 255, 0.46)",waterHighlightColor:"rgba(232, 250, 255, 0.68)",sprayTintRGB:[224,244,255]},sunset:{skyWashTop:"rgba(98, 46, 92, 0.16)",skyWashMid:"rgba(228, 118, 76, 0.11)",skyWashBot:"rgba(74, 34, 72, 0.18)",horizonGlow:"rgba(255, 168, 92, 0.32)",horizonY:.54,horizonSpan:.38,rimGlowColor:"rgba(255, 164, 96, 0.24)",cloudFarRGB:[255,198,164],cloudMidTopRGB:[255,206,128],cloudMidBotRGB:[122,58,104],fogRGB:[255,208,180],rayColorStart:"rgba(255, 192, 104, 0.50)",rayColorMid:"rgba(248, 116, 86, 0.18)",rayColorEnd:"rgba(194, 72, 92, 0)",sunBloomInner:"rgba(255, 194, 102, 0.36)",sunBloomMid:"rgba(244, 112, 76, 0.13)",moteRGB:[255,226,138],moteAltRGB:[255,146,82],featherPrimary:"#ffe3bc",featherSecondary:"#fca88a",featherQuill:"rgba(128, 62, 58, 0.45)",petalColors:["#ffda85","#ff9f72","#ffb89e"],filmicTopLeft:"rgba(255, 182, 98, 0.085)",filmicBotRight:"rgba(42, 16, 56, 0.13)",vignetteColor:"rgba(28, 12, 34, 0.42)",vignetteInner:.3,vignetteOuter:.75,birdColor:"rgba(72, 32, 58, 0.58)",waterCausticColor:"rgba(255, 222, 178, 0.42)",waterHighlightColor:"rgba(255, 240, 192, 0.70)",sprayTintRGB:[255,232,214]}},na=Math.PI*2,Pc=32,Gl=96;function Vn(s,e,t){return s<e?e:s>t?t:s}function ne(s){let e=Math.imul(s^2654435769,2246822507);return e=Math.imul(e^e>>>13,3266489909),((e^e>>>16)>>>0)/4294967296}function io(s,e,t){let a=Math.imul(s|0,374761393)+Math.imul(e|0,668265263)+Math.imul(t|0,1442695041);return a=Math.imul(a^a>>>13,1274126177),((a^a>>>16)>>>0)/4294967296}function Aa(s,e,t,a,n){let i=document.createElement("canvas");i.width=s,i.height=s;let r=i.getContext("2d");if(r){let o=s*.5,l=r.createRadialGradient(o,o,s*.02,o,o,o);l.addColorStop(0,`rgba(${e[0]}, ${e[1]}, ${e[2]}, ${t})`),l.addColorStop(a,`rgba(${e[0]}, ${e[1]}, ${e[2]}, ${n})`),l.addColorStop(1,`rgba(${e[0]}, ${e[1]}, ${e[2]}, 0)`),r.fillStyle=l,r.fillRect(0,0,s,s)}return i}function Rc(s){let e=document.createElement("canvas");e.width=s,e.height=s;let t=e.getContext("2d");if(t){let a=s*.5,n=t.createRadialGradient(a,a,0,a,a,a*.8);n.addColorStop(0,"rgba(255, 255, 255, 0.95)"),n.addColorStop(.28,"rgba(255, 255, 255, 0.42)"),n.addColorStop(1,"rgba(255, 255, 255, 0)"),t.fillStyle=n,t.fillRect(0,0,s,s),t.fillStyle="rgba(255, 255, 255, 0.95)",t.beginPath();let i=a*.92,r=a*.14;for(let o=0;o<8;o++){let l=o*Math.PI/4,d=o%2===0?i:r,c=a+Math.cos(l)*d,p=a+Math.sin(l)*d;o===0?t.moveTo(c,p):t.lineTo(c,p)}t.closePath(),t.fill()}return e}function Ac(s,e,t,a,n){let i=document.createElement("canvas");i.width=s,i.height=e;let r=i.getContext("2d");if(!r)return i;let o=r.createLinearGradient(0,0,0,e);o.addColorStop(0,t),o.addColorStop(.45,a),o.addColorStop(1,n),r.fillStyle=o;let l=12,d=s*.5;for(let c=0;c<l;c++){let p=1-c/l,m=s*(.04+.17*p),u=s*(.08+.42*p);r.globalAlpha=.16*(.55+.45*(1-p)),r.beginPath(),r.moveTo(d-m,0),r.lineTo(d+m,0),r.lineTo(d+u,e),r.lineTo(d-u,e),r.closePath(),r.fill()}return r.globalAlpha=1,i}function Ul(s,e){let t=[];return e?(t.push({ox:.03,oy:.16,rx:.42,ry:.28,isHighlight:!1}),t.push({ox:-.22+(ne(s+1)-.5)*.06,oy:.14,rx:.28,ry:.23,isHighlight:!1}),t.push({ox:.24+(ne(s+2)-.5)*.06,oy:.17,rx:.26,ry:.21,isHighlight:!1}),t.push({ox:-.1+(ne(s+3)-.5)*.08,oy:-.09,rx:.3,ry:.26,isHighlight:!0}),t.push({ox:.14+(ne(s+4)-.5)*.08,oy:-.03,rx:.26,ry:.22,isHighlight:!0})):(t.push({ox:0,oy:0,rx:.48,ry:.26,isHighlight:!0}),t.push({ox:-.28,oy:.04,rx:.28,ry:.18,isHighlight:!0}),t.push({ox:.28,oy:-.03,rx:.3,ry:.19,isHighlight:!0})),t}var oo=class{constructor(){S(this,"width",1280);S(this,"height",720);S(this,"lastTheme","morning");S(this,"hasDOM",typeof document<"u");S(this,"farClouds",[]);S(this,"midClouds",[]);S(this,"fogBands",[]);S(this,"godRays",[]);S(this,"birds",[]);S(this,"windStreaks",[]);S(this,"bgParticles",[]);S(this,"fgParticles",[]);S(this,"wfPuffs",[]);S(this,"wfDrops",[]);S(this,"lightningCooldown",4.6);S(this,"lightningT",-1);S(this,"lightningDur",.72);S(this,"lightningX",.35);S(this,"lightningY",.22);S(this,"lightningIntensity",0);S(this,"themeStamps",new Map);S(this,"sparkleStamp",null);S(this,"whiteSprayStamp",null);S(this,"cachedGrads",null);S(this,"lightningGradCache",null);this.initPools()}initPools(){for(let t=0;t<8;t++)this.farClouds.push({x:-.25+t/8*1.48+(ne(t*11+3)-.5)*.12,y:.06+ne(t*17+5)*.52,w:.32+ne(t*23+7)*.26,h:.09+ne(t*29+11)*.07,speed:.0045+ne(t*31+13)*.0055,alpha:.14+ne(t*37+17)*.12,phase:ne(t*41+19)*na,lobes:Ul(100+t*13,!1)});for(let t=0;t<10;t++){let a=t>=5;this.midClouds.push({x:-.28+t%5/5*1.45+(ne(t*19+43)-.5)*.14,y:a?.62+ne(t*23+47)*.28:.14+ne(t*29+53)*.34,w:a?.3+ne(t*31+59)*.22:.22+ne(t*37+61)*.18,h:a?.16+ne(t*41+67)*.1:.11+ne(t*43+71)*.08,speed:.009+ne(t*47+73)*.011,alpha:a?.26+ne(t*53+79)*.14:.2+ne(t*59+83)*.12,phase:ne(t*61+89)*na,lobes:Ul(300+t*17,!0)})}for(let t=0;t<9;t++)this.fogBands.push({x:-.2+t/9*1.35+(ne(t*13+97)-.5)*.12,y:.78+ne(t*19+101)*.24,w:.36+ne(t*23+103)*.26,h:.14+ne(t*29+107)*.1,speed:.011+ne(t*31+109)*.012,alpha:.18+ne(t*37+113)*.14,bobAmp:.006+ne(t*41+127)*.008,phase:ne(t*43+131)*na});let e=[[-.08,.16,.56,.16,0],[.08,.11,.58,.22,1.3],[.24,.2,.54,.15,2.7],[.42,.09,.6,.18,4],[.57,.13,.57,.11,5.2]];for(let t=0;t<e.length;t++){let[a,n,i,r,o]=e[t];this.godRays.push({xFrac:a,widthFrac:n,angle:i,baseAlpha:r,driftSpeed:.14+t*.035,driftAmp:.016+t%3*.008,pulseSpeed:.38+t*.09,phase:o})}for(let t=0;t<7;t++){let a=t<4?0:.42;this.birds.push({x:(.18+a+t%4*.042)%1.05,y:(t<4?.16:.27)+(ne(t*17+211)-.5)*.08,scale:.65+ne(t*23+223)*.55,speed:.016+ne(t*29+227)*.011,flapSpeed:3.1+ne(t*31+229)*1.1,glideFreq:.35+ne(t*37+233)*.22,phase:ne(t*41+239)*na,depthAlpha:.42+ne(t*43+241)*.35,bobAmp:.004+ne(t*47+251)*.004})}for(let t=0;t<16;t++){let a=2.4+ne(t*19+307)*2.2;this.windStreaks.push({x:ne(t*23+311)*1.3-.2,y:.06+ne(t*29+313)*.86,len:.11+ne(t*31+317)*.14,speed:.16+ne(t*37+331)*.18,curveAmp:.008+ne(t*41+337)*.018,curveFreq:1.4+ne(t*43+347)*1.4,thickness:.9+ne(t*47+349)*1.3,life:ne(t*53+353)*a,maxLife:a,phase:ne(t*59+359)*na})}for(let t=0;t<42;t++){let a=t%5===0;this.bgParticles.push({x:ne(t*11+401),y:ne(t*13+409),size:a?2.4+ne(t*17+419)*1.8:1+ne(t*19+421)*1.8,vx:.004+ne(t*23+431)*.012,vy:-.005-ne(t*29+433)*.012,alpha:.22+ne(t*31+439)*.44,phase:ne(t*37+443)*na,spinSpeed:.6+ne(t*41+449)*1.1,kind:a?"ember":"mote",tintVariant:t%3})}for(let t=0;t<16;t++){let a=t<7?"feather":t<12?"petal":"bokeh";this.fgParticles.push({x:ne(t*17+503),y:ne(t*19+509),size:a==="bokeh"?14+ne(t*23+521)*16:a==="feather"?9+ne(t*29+523)*7:6+ne(t*31+541)*5,vx:a==="bokeh"?.016+ne(t*37+547)*.018:.018+ne(t*37+547)*.024,vy:a==="feather"?.014+ne(t*41+557)*.014:-.009-ne(t*41+557)*.016,alpha:a==="bokeh"?.14+ne(t*43+563)*.12:.42+ne(t*43+563)*.3,phase:ne(t*47+569)*na,spinSpeed:.9+ne(t*53+571)*1.2,kind:a,tintVariant:t%3})}for(let t=0;t<10;t++)this.wfPuffs.push({ox:(ne(t*13+601)-.5)*.92,speed:.42+ne(t*17+607)*.34,phase:t/10+ne(t*19+613)*.08,sizeMin:.24+ne(t*23+617)*.16,sizeMax:.58+ne(t*29+619)*.28,riseFrac:.18+ne(t*31+631)*.32,driftAmp:.08+ne(t*37+641)*.12,alpha:.28+ne(t*41+643)*.22});for(let t=0;t<18;t++)this.wfDrops.push({ox:(ne(t*11+701)-.5)*.88,speed:.85+ne(t*13+709)*.72,phase:ne(t*17+719),vx:(ne(t*19+727)-.5)*.34,dropLen:.55+ne(t*23+733)*.78,size:1.4+ne(t*29+739)*2.2,glint:t%4===0})}ensureStamps(e){if(!this.hasDOM)return null;this.sparkleStamp||(this.sparkleStamp=Rc(Pc)),this.whiteSprayStamp||(this.whiteSprayStamp=Aa(Gl,[246,252,255],.78,.45,.26));let t=this.themeStamps.get(e);if(!t){let a=pi[e];t={cloudFar:Aa(128,a.cloudFarRGB,.58,.46,.24),cloudMidTop:Aa(128,a.cloudMidTopRGB,.72,.5,.28),cloudMidBot:Aa(128,a.cloudMidBotRGB,.54,.52,.2),fog:Aa(128,a.fogRGB,.56,.54,.2),mote:Aa(48,a.moteRGB,.96,.34,.36),moteAlt:Aa(48,a.moteAltRGB,.92,.36,.32),bokeh:Aa(64,a.moteRGB,.48,.68,.26),spray:Aa(Gl,a.sprayTintRGB,.78,.48,.26),godRay:Ac(160,256,a.rayColorStart,a.rayColorMid,a.rayColorEnd)},this.themeStamps.set(e,t)}return t}ensureGradients(e,t,a,n){if(this.cachedGrads&&this.cachedGrads.w===t&&this.cachedGrads.h===a&&this.cachedGrads.theme===n)return this.cachedGrads;let i=pi[n],r=e.createLinearGradient(0,0,0,a);r.addColorStop(0,i.skyWashTop),r.addColorStop(.5,i.skyWashMid),r.addColorStop(1,i.skyWashBot);let o=e.createLinearGradient(0,0,t,a);o.addColorStop(0,i.rimGlowColor.replace(/[\d.]+\)$/,"0.07)")),o.addColorStop(.55,"rgba(0,0,0,0)"),o.addColorStop(1,i.skyWashBot.replace(/[\d.]+\)$/,"0.05)"));let l=a*i.horizonY,d=a*i.horizonSpan,c=e.createLinearGradient(0,l-d,0,l+d);c.addColorStop(0,"rgba(0,0,0,0)"),c.addColorStop(.5,i.horizonGlow),c.addColorStop(1,"rgba(0,0,0,0)");let p=e.createRadialGradient(-t*.04,a*.42,t*.02,-t*.04,a*.42,t*.56);p.addColorStop(0,i.rimGlowColor),p.addColorStop(.55,i.rimGlowColor.replace(/[\d.]+\)$/,"0.05)")),p.addColorStop(1,"rgba(0,0,0,0)");let m=e.createRadialGradient(t*.04,a*.02,8,t*.04,a*.02,Math.max(t,a)*.62);m.addColorStop(0,i.sunBloomInner),m.addColorStop(.38,i.sunBloomMid),m.addColorStop(1,"rgba(0,0,0,0)");let u=e.createLinearGradient(0,0,t,a);u.addColorStop(0,i.filmicTopLeft),u.addColorStop(.48,"rgba(0,0,0,0)"),u.addColorStop(1,i.filmicBotRight);let h=e.createRadialGradient(t*.5,a*.47,Math.max(t,a)*i.vignetteInner,t*.5,a*.5,Math.max(t,a)*i.vignetteOuter);return h.addColorStop(0,"rgba(0,0,0,0)"),h.addColorStop(1,i.vignetteColor),this.cachedGrads={w:t,h:a,theme:n,skyWash:r,skyWashPainted:o,horizon:c,rimGlow:p,sunBloom:m,filmic:u,vignette:h},this.cachedGrads}resize(e,t){let a=Math.max(1,e),n=Math.max(1,t);(a!==this.width||n!==this.height)&&(this.width=a,this.height=n,this.cachedGrads=null,this.lightningGradCache=null)}update(e,t,a){let n=Vn(e,0,.1);a!==this.lastTheme&&(this.lastTheme=a,this.lightningT=-1,this.lightningIntensity=0,this.lightningCooldown=4.6);let i=a==="breezy"?2.1:a==="sunset"?.92:1;for(let r=0;r<this.farClouds.length;r++){let o=this.farClouds[r];o.x+=o.speed*i*n,o.x-o.w*.6>1.25&&(o.x=-.25-o.w*.6)}for(let r=0;r<this.midClouds.length;r++){let o=this.midClouds[r];o.x+=o.speed*i*n,o.x-o.w*.6>1.25&&(o.x=-.25-o.w*.6)}for(let r=0;r<this.fogBands.length;r++){let o=this.fogBands[r];o.x+=o.speed*i*n,o.x-o.w*.6>1.22&&(o.x=-.22-o.w*.6)}if(a==="morning")for(let r=0;r<this.birds.length;r++){let o=this.birds[r];o.x+=o.speed*n,o.x>1.12&&(o.x=-.1-r%3*.035)}if(a==="breezy"){for(let r=0;r<this.windStreaks.length;r++){let o=this.windStreaks[r];o.x+=o.speed*n,o.life+=n,(o.life>=o.maxLife||o.x-o.len>1.2)&&(o.life=0,o.x=-o.len-.08,o.y=.06+ne(r*37+Math.floor(t*10)|0)*.86)}if(this.lightningT>=0)if(this.lightningT+=n,this.lightningT>=this.lightningDur)this.lightningT=-1,this.lightningIntensity=0,this.lightningCooldown=7.5+Math.random()*6;else{let r=this.lightningT/this.lightningDur,o=Math.exp(-Math.pow((r-.14)/.1,2)),l=.56*Math.exp(-Math.pow((r-.42)/.14,2));this.lightningIntensity=Math.min(1,o+l)}else this.lightningCooldown-=n,this.lightningCooldown<=0&&(this.lightningT=0,this.lightningX=.18+Math.random()*.64,this.lightningY=.08+Math.random()*.28)}else this.lightningIntensity=0;for(let r=0;r<this.bgParticles.length;r++){let o=this.bgParticles[r];a==="sunset"?(o.x+=(o.vx*.55+Math.sin(t*.9+o.phase)*.008)*n,o.y+=(o.vy*1.45-.008)*n):a==="breezy"?(o.x+=o.vx*3.1*n,o.y+=(o.vy*.35+Math.sin(t*2.2+o.phase)*.008)*n):(o.x+=(o.vx*.8+Math.sin(t*.7+o.phase)*.005)*n,o.y+=o.vy*.65*n),o.x>1.05?o.x=-.05:o.x<-.05&&(o.x=1.05),o.y>1.05?o.y=-.05:o.y<-.05&&(o.y=1.05)}for(let r=0;r<this.fgParticles.length;r++){let o=this.fgParticles[r];a==="sunset"?(o.x+=(o.vx*.55+Math.sin(t*1.15+o.phase)*.012)*n,o.y+=(o.kind==="feather"?-.018:-.022)*n):a==="breezy"?(o.x+=o.vx*2.8*n,o.y+=(Math.sin(t*2.3+o.phase)*.018+.008)*n):(o.x+=(o.vx*.85+Math.sin(t*1.45+o.phase)*.014)*n,o.y+=(o.kind==="bokeh"?-.008:.016)*n),o.x>1.08?o.x=-.08:o.x<-.08&&(o.x=1.08),o.y>1.08?o.y=-.08:o.y<-.08&&(o.y=1.08)}}drawBehindBoard(e,t,a,n,i,r,o,l){this.resize(t,a),this.lastTheme=i;let d=pi[i],c=this.ensureGradients(e,t,a,i),p=this.ensureStamps(i),m=l?.36:1;if(e.save(),e.fillStyle=l?c.skyWashPainted:c.skyWash,e.fillRect(0,0,t,a),(i==="sunset"||!l)&&(e.globalAlpha=l?.42:1,e.fillStyle=c.horizon,e.fillRect(0,0,t,a),e.globalAlpha=1),i==="breezy"&&this.lightningIntensity>.005){let u=this.lightningX*t+r*.05,h=this.lightningY*a+o*.04,b=Math.max(t,a)*.42;if(!this.lightningGradCache||this.lightningGradCache.w!==t||this.lightningGradCache.h!==a){let f=e.createRadialGradient(0,0,b*.04,0,0,b);f.addColorStop(0,"rgba(220, 242, 255, 0.92)"),f.addColorStop(.36,"rgba(154, 206, 248, 0.42)"),f.addColorStop(1,"rgba(110, 168, 224, 0)"),this.lightningGradCache={w:t,h:a,grad:f}}e.save(),e.globalCompositeOperation="screen",e.globalAlpha=this.lightningIntensity*(l?.16:.25),e.translate(u,h),e.scale(1.35,.85),e.fillStyle=this.lightningGradCache.grad,e.beginPath(),e.arc(0,0,b,0,na),e.fill(),e.restore()}if(p){let u=r*.05,h=o*.04;for(let b=0;b<this.farClouds.length;b++){let f=this.farClouds[b],g=f.x*t+u,v=f.y*a+h+Math.sin(n*.25+f.phase)*a*.006,k=f.w*t,T=f.h*a;e.globalAlpha=f.alpha*(l?.42:1);for(let I=0;I<f.lobes.length;I++){let H=f.lobes[I],C=H.rx*2*k,y=H.ry*2*T;e.drawImage(p.cloudFar,g+H.ox*k-C*.5,v+H.oy*T-y*.5,C,y)}}}if(i==="morning"){let u=r*.07,h=o*.05;e.save(),e.strokeStyle=d.birdColor,e.lineCap="round",e.lineJoin="round";for(let b=0;b<this.birds.length;b++){let f=this.birds[b],v=Math.sin(n*f.glideFreq+f.phase)>.15?.18:1,k=Math.sin(n*f.flapSpeed+f.phase)*v,T=f.x*t+u,I=f.y*a+h+Math.sin(n*.7+f.phase)*a*f.bobAmp,H=(5.8+f.scale*4.5)*(Math.min(t,a)/720);e.globalAlpha=f.depthAlpha*(l?.78:.92),e.lineWidth=Math.max(1,H*.16),this.traceBirdWings(e,T,I,H,k),e.stroke()}e.restore()}if(p){let u=r*.13,h=o*.1,b=i==="breezy"?this.lightningIntensity*.14:0;for(let f=0;f<this.midClouds.length;f++){let g=this.midClouds[f],v=g.x*t+u,k=g.y*a+h+Math.sin(n*.34+g.phase)*a*.008,T=g.w*t,I=g.h*a,H=Vn(g.alpha*m+b*(1-g.y),0,.8);for(let C=0;C<g.lobes.length;C++){let y=g.lobes[C],$=y.rx*2*T,D=y.ry*2*I;e.globalAlpha=y.isHighlight?H:H*.78,e.drawImage(y.isHighlight?p.cloudMidTop:p.cloudMidBot,v+y.ox*T-$*.5,k+y.oy*I-D*.5,$,D)}}}if(p){let u=r*.18,h=o*.14;for(let b=0;b<this.fogBands.length;b++){let f=this.fogBands[b],g=f.x*t+u,v=f.y*a+h+Math.sin(n*.42+f.phase)*a*f.bobAmp,k=f.w*t,T=f.h*a;e.globalAlpha=f.alpha*(l?.52:1),e.drawImage(p.fog,g-k*.5,v-T*.5,k,T)}}if(p){let u=r*.1,h=o*.08;e.globalCompositeOperation=i==="sunset"?"screen":"source-over";for(let b=0;b<this.bgParticles.length;b++){let f=this.bgParticles[b],g=f.x*t+u,v=f.y*a+h,k=.62+.38*Math.sin(n*(i==="sunset"?2.6:1.9)+f.phase),T=f.alpha*k*(i==="breezy"?.72:1),I=i==="sunset"&&f.kind==="ember"?f.size*5.2:f.size*4;e.globalAlpha=T;let H=f.tintVariant===0?p.moteAlt:p.mote;e.drawImage(H,g-I*.5,v-I*.5,I,I)}}i==="sunset"&&(e.globalCompositeOperation="screen",e.globalAlpha=l?.55:.85,e.fillStyle=c.rimGlow,e.fillRect(0,0,t,a)),e.restore()}drawInFrontOfBoard(e,t,a,n,i){this.resize(t,a),this.lastTheme=i;let r=pi[i],o=this.ensureGradients(e,t,a,i),l=this.ensureStamps(i);e.save(),e.save(),e.globalCompositeOperation="screen";let d=.9+Math.sin(n*.55)*.1;if(e.globalAlpha=d,e.fillStyle=o.sunBloom,e.fillRect(0,0,t,a),l){let c=Math.hypot(t,a)*1.18,p=i==="sunset"?1.55:i==="breezy"?1.15:1.32,m=i==="breezy"?this.lightningIntensity*.34:0;for(let u=0;u<this.godRays.length;u++){let h=this.godRays[u],b=Math.sin(n*h.driftSpeed+h.phase)*h.driftAmp,f=.65+.35*Math.sin(n*h.pulseSpeed+h.phase),g=(h.xFrac+b)*t,v=-a*.14,k=h.widthFrac*t*2.55;e.save(),e.translate(g,v),e.rotate(-h.angle+b*.15),e.globalAlpha=Vn(h.baseAlpha*f*p+m,0,.58),e.drawImage(l.godRay,-k*.5,0,k,c),e.restore()}}if(e.restore(),i==="breezy"){e.save(),e.lineCap="round";for(let c=0;c<this.windStreaks.length;c++){let p=this.windStreaks[c],m=p.life/p.maxLife,u=Math.sin(Vn(m,0,1)*Math.PI);if(u<=.02)continue;let h=p.x*t,b=h+p.len*t,f=p.y*a+Math.sin(n*1.2+p.phase)*a*.014,g=p.curveAmp*a,v=Math.sin(n*p.curveFreq+p.phase)*g,k=Math.cos(n*p.curveFreq*.8+p.phase)*g,T=-p.len*a*.08;e.strokeStyle=c%3===0?"rgba(226, 246, 255, 0.9)":"rgba(182, 224, 248, 0.82)",e.lineWidth=p.thickness,e.globalAlpha=u*(c%4===0?.24:.14),e.beginPath(),e.moveTo(h,f),e.bezierCurveTo(h+(b-h)*.34,f+v+T*.3,h+(b-h)*.68,f-k+T*.7,b,f+T),e.stroke()}e.restore()}else i==="sunset"&&(e.save(),e.globalCompositeOperation="screen",e.globalAlpha=.28+Math.sin(n*.6)*.05,e.fillStyle=o.rimGlow,e.fillRect(0,0,t,a),e.restore());for(let c=0;c<this.fgParticles.length;c++){let p=this.fgParticles[c],m=p.x*t,u=p.y*a,h=.78+.22*Math.sin(n*1.8+p.phase);if(p.kind==="bokeh"){if(l){e.save(),e.globalCompositeOperation="screen",e.globalAlpha=p.alpha*h*(i==="sunset"?1.25:.95);let b=p.size*(i==="sunset"?2.5:2.1);e.drawImage(l.bokeh,m-b*.5,u-b*.5,b,b),e.restore()}}else if(p.kind==="feather")if(i==="sunset")this.drawSunPetal(e,m,u,p.size*.85,n*p.spinSpeed+p.phase,r.petalColors[p.tintVariant],p.alpha*h,l);else{let b=Math.sin(n*p.spinSpeed+p.phase)*.68+(i==="breezy"?-.18:.34),f=p.tintVariant===1?r.featherSecondary:r.featherPrimary;e.save(),e.globalAlpha=p.alpha*h*(i==="breezy"?.78:1),e.translate(m,u),e.rotate(b),this.traceFeather(e,p.size,f,r.featherQuill),e.restore()}else if(i==="sunset")this.drawSunPetal(e,m,u,p.size,n*p.spinSpeed*1.2+p.phase,r.petalColors[p.tintVariant],p.alpha*h,l);else if(i==="morning"&&l){e.save(),e.globalCompositeOperation="screen",e.globalAlpha=p.alpha*h*.85;let b=p.size*2.2;e.drawImage(p.tintVariant===0?l.moteAlt:l.mote,m-b*.5,u-b*.5,b,b),e.restore()}else if(i==="breezy"&&l){e.save(),e.globalCompositeOperation="screen",e.globalAlpha=p.alpha*h*.55;let b=p.size*2;e.drawImage(l.bokeh,m-b*.5,u-b*.5,b,b),e.restore()}}e.fillStyle=o.filmic,e.fillRect(0,0,t,a),e.fillStyle=o.vignette,e.fillRect(0,0,t,a),e.restore()}drawWaterShimmer(e,t,a,n,i,r,o,l){let d=n*.5,c=i*.5,p=pi[this.lastTheme];this.ensureStamps(this.lastTheme),e.save(),e.beginPath(),e.moveTo(t,a-c),e.lineTo(t+d,a),e.lineTo(t,a+c),e.lineTo(t-d,a),e.closePath(),e.clip();let m=.12+Math.sin(r*2.3+o*1.15+l*.92)*.06;e.fillStyle=this.lastTheme==="sunset"?`rgba(255, 224, 184, ${m*.85})`:`rgba(176, 240, 250, ${m})`,e.fill(),e.strokeStyle=p.waterCausticColor,e.lineCap="round";for(let u=0;u<3;u++){let h=(r*(.28+u*.07)+o*.31+l*.19+u*.34)%1,b=(h-.5)*i*1.05,f=Math.sin(r*2.6+o*1.7+l*1.3+u*2.1)*c*.18,g=Math.sin(h*Math.PI)*.72;e.globalAlpha=g,e.lineWidth=Math.max(1,i*(.048+(u===1?.022:0))),e.beginPath(),e.moveTo(t-d*.85,a+b+f),e.quadraticCurveTo(t,a+b-f*1.35,t+d*.85,a+b+f*.45),e.stroke()}if(e.globalAlpha=.45,e.strokeStyle=p.waterHighlightColor,e.lineWidth=Math.max(1,i*.04),e.beginPath(),e.moveTo(t-d*.86,a-c*.06),e.lineTo(t,a-c*.9),e.stroke(),this.sparkleStamp)for(let u=0;u<3;u++){let h=(io(o,l,u*11+3)-.5)*n*.58,b=(io(o,l,u*17+7)-.5)*i*.52,f=2.1+io(o,l,u*23+13)*2.2,g=io(o,l,u*29+19)*na,v=Math.sin(r*f+g);if(v>.35){let k=(v-.35)/.65,T=k*k*k,I=Math.max(5,i*(.28+T*.24));e.globalAlpha=T*.92,e.drawImage(this.sparkleStamp,t+h-I*.5,a+b-I*.5,I,I)}}e.restore()}drawPaintedWaterfallFX(e,t,a,n,i){let r=this.ensureStamps(this.lastTheme),o=r?r.spray:this.whiteSprayStamp,l=n*1.42;e.save();let d=5;for(let c=0;c<d;c++){let p=c/(d-1)-.5,m=t+p*n*.78+Math.sin(i*1.6+c*1.4)*n*.04,u=(i*n*1.45+c*l*.27)%l,h=a-n*.06+u*.85,b=n*(.42+c%2*.18),f=Math.sin(Vn(u/l,0,1)*Math.PI),g=Math.min(a+l,h+b),v=Vn(1-(g-a)/(l*1.12),.12,1);e.strokeStyle=c%2===0?"rgba(244, 252, 255, 0.55)":"rgba(182, 232, 246, 0.42)",e.lineWidth=Math.max(1.2,n*(.045+(c===2?.025:0))),e.lineCap="round",e.globalAlpha=f*v*.85,e.beginPath(),e.moveTo(m,h),e.lineTo(m+Math.sin(i*2.1+c)*n*.025,g),e.stroke()}if(o){e.globalAlpha=.22+Math.sin(i*1.4)*.04;let c=n*1.38,p=n*1.35;e.drawImage(o,t-c*.5,a-n*.14,c,p)}if(e.globalAlpha=.58+Math.sin(i*4.5)*.14,e.strokeStyle="rgba(246, 254, 255, 0.92)",e.lineWidth=Math.max(1.5,n*.075),e.lineCap="round",e.beginPath(),e.moveTo(t-n*.46,a+Math.sin(i*3.8)*n*.02),e.quadraticCurveTo(t,a-n*.05+Math.cos(i*4.2)*n*.025,t+n*.46,a+Math.sin(i*3.4+1.2)*n*.02),e.stroke(),o)for(let c=0;c<this.wfPuffs.length;c++){let p=this.wfPuffs[c],m=(i*p.speed+p.phase)%1,u=Math.sin(m*Math.PI),h=n*(p.sizeMin+(p.sizeMax-p.sizeMin)*m),b=t+p.ox*n+Math.sin(i*1.3+p.phase*na)*n*p.driftAmp,f=a-Math.sin(m*Math.PI)*p.riseFrac*n*.42+m*n*.56;e.globalAlpha=p.alpha*u,e.drawImage(o,b-h,f-h,h*2,h*2)}for(let c=0;c<this.wfDrops.length;c++){let p=this.wfDrops[c],m=(i*p.speed+p.phase)%1,u=Math.sin(m*Math.PI),h=t+p.ox*n+p.vx*n*m,b=a-n*.08*Math.sin(m*Math.PI)+m*m*n*p.dropLen;if(p.glint&&this.sparkleStamp&&m<.78){let f=Math.max(5,n*.16*u);e.globalAlpha=u*.85,e.drawImage(this.sparkleStamp,h-f*.5,b-f*.5,f,f)}else{let f=Math.max(1.2,p.size*(n/88));e.globalAlpha=u*.72,e.fillStyle="#f2fcff",e.beginPath(),e.arc(h,b,f,0,na),e.fill()}}e.restore()}traceBirdWings(e,t,a,n,i){let r=-n*.58*i,o=r+n*.18*(i>=0?-.4:.9);e.beginPath(),e.moveTo(t-n*1.15,a+o),e.quadraticCurveTo(t-n*.52,a+r-n*.24,t,a),e.quadraticCurveTo(t+n*.52,a+r-n*.24,t+n*1.15,a+o)}traceFeather(e,t,a,n){let i=t*.26;e.fillStyle=a,e.beginPath(),e.moveTo(-t*.9,0),e.quadraticCurveTo(-t*.15,-i*1.45,t*.88,-i*.1),e.quadraticCurveTo(-t*.08,i*1.15,-t*.9,0),e.closePath(),e.fill(),e.strokeStyle=n,e.lineWidth=Math.max(.65,t*.065),e.beginPath(),e.moveTo(-t*1.12,i*.08),e.quadraticCurveTo(0,-i*.18,t*.78,-i*.08),e.stroke()}drawSunPetal(e,t,a,n,i,r,o,l){if(e.save(),l){e.globalCompositeOperation="screen",e.globalAlpha=o*.58;let d=n*3.8;e.drawImage(l.moteAlt,t-d*.5,a-d*.5,d,d)}e.globalCompositeOperation="source-over",e.globalAlpha=o,e.translate(t,a),e.rotate(i),e.fillStyle=r,e.beginPath(),e.moveTo(-n*.9,0),e.quadraticCurveTo(0,-n*.72,n*.92,-n*.08),e.quadraticCurveTo(n*.12,n*.62,-n*.9,0),e.closePath(),e.fill(),e.restore()}};function Ba(s,e,t){return s<e?e:s>t?t:s}function Wl(s){let e=1-s;return 1-e*e*e}function Bc(s){return s<.5?2*s*s:1-Math.pow(-2*s+2,2)/2}function Xl(s,e,t,a,n,i,r){let o=1-r;return{x:o*o*s+2*o*r*t+r*r*n,y:o*o*e+2*o*r*a+r*r*i,dx:2*o*(t-s)+2*r*(n-t),dy:2*o*(a-e)+2*r*(i-a)}}function Yl(){return{hopStartX:0,hopStartY:0,hopStartZ:0,hopStartOffZ:0,hopEndZ:0,hopEndOffZ:0,hopInitialized:!1,hopSpeed:5.8,scaleVx:0,scaleVy:0,tiltV:0,windupT:0,windupMax:0,lungeDirX:0,lungeDirY:0,lungeMag:0,lungeHeavy:!1,lungePending:!1,castMax:.58,castColor:"#fde68a",pushKind:null,victoryHopT:0,victoryCooldown:.15}}var so=class{constructor(){S(this,"states",new Map);S(this,"motion",new Map);S(this,"tintCanvas",null);S(this,"tintCtx",null)}clear(){this.states.clear(),this.motion.clear()}get(e){return this.states.get(e)}ensure(e,t,a,n,i=0,r){let o=this.states.get(e);return o||(o={x:t,y:a,z:n,offZ:i,pathQueue:[],hopT:0,hopHeight:15,isLeaping:!1,isPushed:!1,lungeX:0,lungeY:0,recoilX:0,recoilY:0,tilt:0,scaleX:1,scaleY:1,flash:0,flashColor:"#fff9eb",bobSeed:r!==void 0?r:Math.random()*Math.PI*2,fallT:0,fallVx:0,fallVy:0,deathT:0,castT:0,victorious:!1,afterimages:[]},this.states.set(e,o),this.motion.set(e,Yl())),o}ensureMotion(e){let t=this.motion.get(e);return t||(t=Yl(),this.motion.set(e,t)),t}queueMove(e,t,a=!1){if(t.length===0)return;let n=this.states.get(e);n||(n=this.ensure(e,t[0].x,t[0].y,0,0));let i=this.ensureMotion(e),r=t.length>1&&Math.round(n.x)===t[0].x&&Math.round(n.y)===t[0].y?t.slice(1):t.slice();r.length!==0&&(n.pathQueue=r,n.hopT=0,n.isLeaping=a,n.isPushed=!1,i.pushKind=null,i.hopInitialized=!1,a?(n.hopHeight=52,i.hopSpeed=2.55,n.scaleX=1.18,n.scaleY=.8,i.scaleVx=-1.6,i.scaleVy=2.8):(n.hopHeight=15,i.hopSpeed=r.length>3?6.8:5.6))}queuePush(e,t,a){let n=this.states.get(e);n||(n=this.ensure(e,t.x,t.y,0,0));let i=this.ensureMotion(e),r=t.x-n.x,o=t.y-n.y,l=r-o>=0?1:-1;n.pathQueue=[t],n.hopT=0,n.isLeaping=!1,n.isPushed=!0,n.hopHeight=a==="drop"?24:5,i.pushKind=a,i.hopInitialized=!1,i.hopSpeed=a==="drop"?4.2:6.4,n.scaleX=1.2,n.scaleY=.82,n.tilt=-l*(a==="drop"?.24:.16),i.tiltV=l*.4}snap(e,t,a,n,i=0){let r=this.ensure(e,t,a,n,i),o=this.ensureMotion(e);r.x=t,r.y=a,r.z=n,r.offZ=i,r.pathQueue=[],r.hopT=0,r.hopHeight=15,r.isLeaping=!1,r.isPushed=!1,r.lungeX=0,r.lungeY=0,r.recoilX=0,r.recoilY=0,r.tilt=0,r.scaleX=1,r.scaleY=1,r.flash=0,r.fallT=0,r.fallVx=0,r.fallVy=0,r.deathT=0,r.castT=0,r.afterimages=[],o.hopInitialized=!1,o.scaleVx=0,o.scaleVy=0,o.tiltV=0,o.windupT=0,o.windupMax=0,o.lungePending=!1,o.pushKind=null}triggerAttack(e,t,a,n=!1){let i=this.states.get(e);if(!i)return;let r=this.ensureMotion(e),o=Math.hypot(t,a),l=o>.001?t/o:1,d=o>.001?a/o:0;r.lungeDirX=l,r.lungeDirY=d,r.lungeMag=n?26:16,r.lungeHeavy=n,r.windupMax=n?.085:.055,r.windupT=r.windupMax,r.lungePending=!0,i.scaleX=n?1.24:1.16,i.scaleY=n?.76:.84,r.scaleVx=-.5,r.scaleVy=.6,i.tilt=-l*(n?.17:.11),r.tiltV=-l*.4,n&&(i.flash=Math.max(i.flash,.09),i.flashColor="#fef08a")}triggerHurt(e,t,a,n=!1){let i=this.states.get(e);if(!i)return;let r=this.ensureMotion(e),o=Math.hypot(t,a),l=o>.001?t/o:.85,d=o>.001?a/o:-.45,c=n?19:11;i.recoilX+=l*c,i.recoilY+=d*c*.72,i.tilt+=l*(n?.28:.17),r.tiltV+=l*(n?1.2:.6),i.scaleX=n?1.32:1.22,i.scaleY=n?.7:.79,r.scaleVx=-1.2,r.scaleVy=1.6,i.flash=n?.28:.21,i.flashColor=n?"#ffedd5":"#fff9eb"}triggerCast(e,t="#fde68a"){let a=this.states.get(e);if(!a)return;let n=this.ensureMotion(e);n.castMax=.58,n.castColor=t,a.castT=n.castMax,a.scaleX=.89,a.scaleY=1.15,n.scaleVx=.6,n.scaleVy=-.7,a.flash=Math.max(a.flash,.14),a.flashColor=t}triggerRingOut(e,t,a){let n=this.states.get(e);if(!n)return;let i=this.ensureMotion(e),r=Math.hypot(t,a),o=r>.001?t/r:.8,l=r>.001?a/r:.3;n.pathQueue=[],n.isLeaping=!1,n.isPushed=!1,n.fallT=.001,n.fallVx=o*138,n.fallVy=l*48-195,n.flash=Math.max(n.flash,.18),n.flashColor="#fed7aa",n.scaleX=1.16,n.scaleY=.84,i.lungePending=!1,i.windupT=0}triggerDeath(e){let t=this.states.get(e);if(!t||t.fallT>0)return;let a=this.ensureMotion(e);t.pathQueue=[],t.deathT=.001,t.flash=.24,t.flashColor="#f8fafc",t.scaleX=1.2,t.scaleY=.82,t.tilt=.16,a.lungePending=!1,a.windupT=0}setVictory(e){let t=new Set(e),a=0;for(let[n,i]of this.states){let r=this.ensureMotion(n);t.has(n)?(i.victorious||(i.victorious=!0,r.victoryHopT=0,r.victoryCooldown=.06+a*.14),a++):i.victorious=!1}}pushAfterimage(e,t,a,n,i,r){let o=this.states.get(e);o&&(o.afterimages.push({sx:t,sy:a,size:n,flipX:i,alpha:.48,color:r,life:.24,max:.24}),o.afterimages.length>8&&o.afterimages.splice(0,o.afterimages.length-8))}step(e,t,a,n,i,r,o,l,d){let c=this.ensure(e,t,a,n,i),p=this.ensureMotion(e),m=Ba(r,0,.05),u=0,h=!1,b=0,f=0,g=1;if(c.fallT===0&&c.deathT===0)if(c.pathQueue.length>0){let C=c.pathQueue[0];if(!p.hopInitialized){let L=c.pathQueue.length;p.hopStartX=c.x,p.hopStartY=c.y,p.hopStartZ=c.z,p.hopStartOffZ=c.offZ,p.hopEndZ=L===1?n:c.z+(n-c.z)/L,p.hopEndOffZ=L===1?i:c.offZ+(i-c.offZ)/L,p.hopInitialized=!0}let y=c.pathQueue.length,$=y===1?n:p.hopEndZ,D=y===1?i:p.hopEndOffZ;c.hopT+=m*p.hopSpeed;let j=Ba(c.hopT,0,1),B=c.isPushed?Wl(j):Bc(j);c.x=p.hopStartX+(C.x-p.hopStartX)*B,c.y=p.hopStartY+(C.y-p.hopStartY)*B,c.z=p.hopStartZ+($-p.hopStartZ)*B,c.offZ=p.hopStartOffZ+(D-p.hopStartOffZ)*B,d&&d(c.x,c.y,c.z,c.offZ,c.isLeaping,c.isPushed);let P=l&&!c.isLeaping&&!c.isPushed?c.hopHeight*.42:c.hopHeight;if(u=Math.sin(j*Math.PI)*P,!c.isPushed){let L=C.x-C.y>=p.hopStartX-p.hopStartY?1:-1,F=Math.sin(j*Math.PI)*(c.isLeaping?.14:.06)*L;c.tilt+=(F-c.tilt)*Math.min(1,m*12)}if(c.hopT>=1){let L=c.isLeaping,F=c.isPushed,z=p.pushKind==="drop";c.x=C.x,c.y=C.y,y===1?(c.z=n,c.offZ=i):(c.z=$,c.offZ=D),c.hopT=0,c.pathQueue.shift(),p.hopInitialized=!1,c.pathQueue.length===0&&(c.isLeaping=!1,c.isPushed=!1,p.pushKind=null),L?(c.scaleX=1.32,c.scaleY=.72,p.scaleVx=-1.4,p.scaleVy=1.8,h=!0):F?(c.scaleX=z?1.26:1.16,c.scaleY=z?.76:.86,h=z):l?(c.scaleX=1.06,c.scaleY=.95):(c.scaleX=1.14,c.scaleY=.88,h=!0)}}else{let C=Math.min(1,m*15);c.x+=(t-c.x)*C,c.y+=(a-c.y)*C,c.z+=(n-c.z)*C,c.offZ+=(i-c.offZ)*C}if(p.windupT>0){p.windupT-=m;let C=1-Ba(p.windupT/Math.max(.001,p.windupMax),0,1),y=Math.sin(C*Math.PI*.5)*(p.lungeHeavy?8.5:5);c.lungeX=-p.lungeDirX*y,c.lungeY=-p.lungeDirY*y*.72,p.windupT<=0&&p.lungePending&&(p.lungePending=!1,c.lungeX=p.lungeDirX*p.lungeMag,c.lungeY=p.lungeDirY*p.lungeMag*.72,c.tilt=p.lungeDirX*(p.lungeHeavy?.25:.17),p.tiltV=p.lungeDirX*.8,c.scaleX=p.lungeHeavy?1.28:1.18,c.scaleY=p.lungeHeavy?.78:.86,p.scaleVx=-1.6,p.scaleVy=1.4)}else{let C=Math.pow(.0015,m);c.lungeX*=C,c.lungeY*=C}let v=Math.pow(.0025,m);if(c.recoilX*=v,c.recoilY*=v,c.fallT===0){let C=(1-c.scaleX)*240-p.scaleVx*19,y=(1-c.scaleY)*240-p.scaleVy*19;p.scaleVx+=C*m,p.scaleVy+=y*m,c.scaleX=Ba(c.scaleX+p.scaleVx*m,.55,1.55),c.scaleY=Ba(c.scaleY+p.scaleVy*m,.55,1.55);let $=(0-c.tilt)*210-p.tiltV*17;p.tiltV+=$*m,c.tilt=Ba(c.tilt+p.tiltV*m,-.55,.55)}c.flash>0&&(c.flash=Math.max(0,c.flash-m));let k=0;if(c.castT>0){c.castT=Math.max(0,c.castT-m);let C=1-c.castT/Math.max(.001,p.castMax),y=Math.sin(C*Math.PI);k=y,u+=y*(l?9:7)}if(c.victorious&&c.pathQueue.length===0&&c.fallT===0&&c.deathT===0)if(p.victoryCooldown>0)p.victoryCooldown-=m;else if(p.victoryHopT+=m*3.1,p.victoryHopT>=1)p.victoryHopT=0,p.victoryCooldown=.28+Math.random()*.22,c.scaleX=1.19,c.scaleY=.83,h=!0;else{let C=p.victoryHopT;u+=Math.sin(C*Math.PI)*14,c.tilt+=Math.sin(C*Math.PI*2)*.04}if(c.fallT>0){c.fallT+=m;let C=c.fallT;b=c.fallVx*C,f=c.fallVy*C+.5*820*C*C,c.tilt=C*(c.fallVx>=0?9.2:-9.2);let y=Math.max(.06,1-Math.pow(Math.max(0,C-.08),1.12)*1.05);c.scaleX=y,c.scaleY=y,g=Ba(1-Math.max(0,C-.22)*1.45,0,1),u=0}else if(c.deathT>0){c.deathT+=m;let C=Ba(c.deathT/.68,0,1),y=Wl(C);f=-y*24,c.tilt=y*.14*(Math.sin(C*18)*(1-C)+.5),c.scaleX=1+y*.14,c.scaleY=Math.max(.28,1-y*.62),g=Math.pow(1-C,1.45),u=0}else b=c.lungeX+c.recoilX,f=c.lungeY+c.recoilY;let I=c.fallT===0&&c.deathT===0&&c.pathQueue.length===0?Math.sin(o*(l?4.4:2.9)+c.bobSeed):0,H=l?.022:.018;return{x:c.x,y:c.y,z:c.z,offZ:c.offZ,offsetX:b,offsetY:f,tilt:c.tilt,scaleX:c.scaleX*(1-I*H*.8),scaleY:c.scaleY*(1+I*H),alpha:g,flash:c.flash,flashColor:c.flashColor,hopArc:u,landingImpact:h,castGlow:k,castColor:p.castColor}}drawStatusAuras(e,t,a,n,i,r,o,l,d){if(!t.alive||t.falling)return;let c=Math.max(.35,d),p=Math.max(.32,Math.min(.75,r/Math.max(1,i)));if(t.isBoss){let m=.5+Math.sin(l*3.4)*.5;e.save(),e.translate(a,n+2*c),e.scale(1,p);let u=i*(.56+m*.05),h=e.createRadialGradient(0,0,i*.08,0,0,u);h.addColorStop(0,"rgba(62, 10, 24, 0.52)"),h.addColorStop(.55,`rgba(185, 28, 48, ${.26+m*.1})`),h.addColorStop(.84,`rgba(245, 190, 72, ${.2+m*.1})`),h.addColorStop(1,"rgba(185, 28, 48, 0)"),e.fillStyle=h,e.beginPath(),e.arc(0,0,u,0,Math.PI*2),e.fill(),e.rotate(l*.35),e.strokeStyle=`rgba(250, 204, 102, ${.42+m*.22})`,e.lineWidth=1.6*c,e.setLineDash([7*c,5*c]),e.beginPath(),e.arc(0,0,i*.44,0,Math.PI*2),e.stroke(),e.restore(),e.save();for(let b=0;b<6;b++){let f=(l*.65+b/6)%1,g=b*1.15+l*.9,v=a+Math.cos(g)*i*.36,k=n-f*o*.55+Math.sin(g)*r*.22,T=(1.6+(1-f)*2.1)*c;e.globalAlpha=Math.sin(f*Math.PI)*.72,e.fillStyle=b%2===0?"#fbbf24":"#f43f5e",e.beginPath(),e.arc(v,k,T,0,Math.PI*2),e.fill()}e.restore()}if(t.passiveId==="aura_celestial"&&(t.skillLevels.aura_celestial??0)>0){let m=.5+Math.sin(l*2.8)*.5;e.save(),e.translate(a,n+1*c),e.scale(1,p);let u=i*.5,h=i*.34,b=e.createRadialGradient(0,0,h*.2,0,0,u*1.15);b.addColorStop(0,`rgba(254, 240, 138, ${.14+m*.08})`),b.addColorStop(.7,`rgba(250, 204, 21, ${.09+m*.05})`),b.addColorStop(1,"rgba(250, 204, 21, 0)"),e.fillStyle=b,e.beginPath(),e.arc(0,0,u*1.15,0,Math.PI*2),e.fill(),e.rotate(l*.55),e.strokeStyle=`rgba(253, 224, 102, ${.5+m*.2})`,e.lineWidth=1.4*c,e.beginPath(),e.arc(0,0,u,0,Math.PI*2),e.stroke(),e.strokeStyle=`rgba(255, 250, 210, ${.38+m*.16})`,e.lineWidth=1*c,e.beginPath(),e.arc(0,0,h,0,Math.PI*2),e.stroke();let f=8;e.strokeStyle=`rgba(253, 224, 102, ${.36+m*.18})`,e.lineWidth=1.05*c;for(let g=0;g<f;g++){let v=g/f*Math.PI*2,k=(g+1)/f*Math.PI*2,T=(v+k)*.5;e.beginPath(),e.moveTo(Math.cos(v)*h,Math.sin(v)*h),e.lineTo(Math.cos(T)*u,Math.sin(T)*u),e.lineTo(Math.cos(k)*h,Math.sin(k)*h),e.stroke(),e.fillStyle=`rgba(254, 249, 195, ${.65+m*.25})`,e.beginPath(),e.arc(Math.cos(v)*u,Math.sin(v)*u,1.9*c,0,Math.PI*2),e.fill()}e.restore()}if(t.statuses.vulnerable>0){let m=.5+Math.sin(l*7.2)*.5,u=1+m*.08,h=i*.44*u,b=r*.42*u;e.save(),e.translate(a,n+1*c),e.fillStyle=`rgba(236, 72, 153, ${.12+m*.1})`,e.beginPath(),e.moveTo(0,-b),e.lineTo(h,0),e.lineTo(0,b),e.lineTo(-h,0),e.closePath(),e.fill(),e.strokeStyle=`rgba(244, 114, 182, ${.78+m*.2})`,e.lineWidth=2*c,e.setLineDash([9*c,4*c,5*c,3*c]),e.beginPath(),e.moveTo(0,-b),e.lineTo(h,0),e.lineTo(0,b),e.lineTo(-h,0),e.closePath(),e.stroke(),e.setLineDash([]),e.strokeStyle="#fbcfe8",e.lineWidth=1.4*c;let f=4.5*c;e.beginPath(),e.moveTo(-f*.5,-b-f*.6),e.lineTo(0,-b+f*.35),e.lineTo(f*.45,-b-f*.55),e.moveTo(h-f*.35,-f*.45),e.lineTo(h+f*.55,0),e.lineTo(h-f*.3,f*.45),e.moveTo(-f*.45,b+f*.6),e.lineTo(0,b-f*.35),e.lineTo(f*.5,b+f*.55),e.moveTo(-h+f*.35,-f*.45),e.lineTo(-h-f*.55,0),e.lineTo(-h+f*.3,f*.45),e.stroke(),e.restore()}if(t.statuses.burn>0){e.save();let m=n-o*(t.flying?.58:.44),u=5;for(let h=0;h<u;h++){let b=h%2===0?-1:1,f=(l*1.45+h*.37)%1,g=(h===2?0:b)*i*(.2+Math.sin(f*5+h)*.05),v=a+g+Math.sin(l*9+h*2.3)*2.8*c,k=m-f*o*.34,T=(4.2+(1-f)*2.8)*c,I=(8.5+(1-f)*5.2)*c,H=Math.sin(f*Math.PI)*.88;e.globalAlpha=H,e.fillStyle=h%2===0?"#f97316":"#ef4444",e.beginPath(),e.moveTo(v,k-I),e.quadraticCurveTo(v+T,k-I*.15,v,k+I*.25),e.quadraticCurveTo(v-T,k-I*.15,v,k-I),e.fill(),e.fillStyle="#fef08a",e.beginPath(),e.moveTo(v,k-I*.62),e.quadraticCurveTo(v+T*.48,k-I*.08,v,k+I*.12),e.quadraticCurveTo(v-T*.48,k-I*.08,v,k-I*.62),e.fill()}e.restore()}if(t.statuses.shield>0){let m=n-o*(t.flying?.56:.44),u=i*.41,h=o*.49,b=.5+Math.sin(l*4.1)*.5;e.save(),e.translate(a,m);let f=e.createRadialGradient(-u*.25,-h*.28,h*.08,0,0,Math.max(u,h));f.addColorStop(0,`rgba(224, 252, 255, ${.22+b*.1})`),f.addColorStop(.62,`rgba(125, 211, 252, ${.14+b*.06})`),f.addColorStop(.92,`rgba(253, 224, 128, ${.22+b*.1})`),f.addColorStop(1,"rgba(125, 211, 252, 0.04)");let g=(I,H)=>{e.beginPath();for(let C=0;C<6;C++){let y=C/6*Math.PI*2-Math.PI/2,$=Math.cos(y)*u*I,D=Math.sin(y)*h*H;C===0?e.moveTo($,D):e.lineTo($,D)}e.closePath()};g(1,1),e.fillStyle=f,e.fill();let v=e.createLinearGradient(-u,-h,u,h);v.addColorStop(0,`rgba(224, 252, 255, ${.72+b*.22})`),v.addColorStop(.5,`rgba(125, 211, 252, ${.58+b*.18})`),v.addColorStop(1,`rgba(253, 224, 118, ${.76+b*.2})`),e.strokeStyle=v,e.lineWidth=1.9*c,e.stroke(),e.strokeStyle=`rgba(186, 230, 253, ${.24+b*.12})`,e.lineWidth=.9*c,g(.76,.78),e.stroke(),e.save(),e.beginPath(),e.ellipse(0,0,u*.92,h*.95,0,0,Math.PI*2),e.clip();let k=(l*.65%2.4-1.2)*(u+h*.6),T=e.createLinearGradient(k-14*c,-h,k+14*c,h);T.addColorStop(0,"rgba(255,255,255,0)"),T.addColorStop(.5,"rgba(255,252,228,0.28)"),T.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=T,e.fillRect(-u,-h,u*2,h*2),e.restore();for(let I=0;I<2;I++){let H=l*2.1+I*Math.PI,C=Math.cos(H)*u*1.02,y=Math.sin(H)*h*.28;e.fillStyle=I===0?"#e0f2fe":"#fef08a",e.beginPath(),e.arc(C,y,2.2*c,0,Math.PI*2),e.fill()}e.restore()}}getTintedSprite(e,t){let a=Math.min(256,Math.max(16,e.naturalWidth||128)),n=Math.min(256,Math.max(16,e.naturalHeight||128));this.tintCanvas||(this.tintCanvas=document.createElement("canvas"),this.tintCtx=this.tintCanvas.getContext("2d"));let i=this.tintCanvas,r=this.tintCtx;return r?(i.width!==a||i.height!==n?(i.width=a,i.height=n):r.clearRect(0,0,a,n),r.globalCompositeOperation="source-over",r.drawImage(e,0,0,a,n),r.globalCompositeOperation="source-in",r.fillStyle=t,r.fillRect(0,0,a,n),r.globalCompositeOperation="source-over",i):null}drawAfterimages(e,t,a,n,i){let r=this.states.get(t);if(!r||r.afterimages.length===0||!a.complete||a.naturalWidth===0)return;let o=Ba(i,0,.05);for(let l=r.afterimages.length-1;l>=0;l--){let d=r.afterimages[l];if(d.life-=o,d.life<=0){r.afterimages.splice(l,1);continue}let c=d.life/Math.max(.001,d.max),m=this.getTintedSprite(a,d.color)??n??a;e.save(),e.globalAlpha=d.alpha*c*c,e.translate(d.sx,d.sy),d.flipX&&e.scale(-1,1);let u=d.size*(.94+c*.06);e.drawImage(m,-u/2,-u/2,u,u),e.restore()}}};function Kl(s,e,t,a){if(e.length===0)return;let n=Math.max(.4,a),i=.5+Math.sin(t*5.2)*.5,r=e[e.length-1];if(s.save(),e.length>=2){let d=()=>{if(s.beginPath(),s.moveTo(e[0].sx,e[0].sy),e.length===2)s.lineTo(e[1].sx,e[1].sy);else{for(let p=1;p<e.length-1;p++){let m=(e[p].sx+e[p+1].sx)*.5,u=(e[p].sy+e[p+1].sy)*.5;s.quadraticCurveTo(e[p].sx,e[p].sy,m,u)}s.lineTo(r.sx,r.sy)}};d(),s.strokeStyle="rgba(12, 24, 38, 0.42)",s.lineWidth=6.2*n,s.lineCap="round",s.lineJoin="round",s.stroke();let c=s.createLinearGradient(e[0].sx,e[0].sy,r.sx,r.sy);c.addColorStop(0,"rgba(125, 211, 252, 0.88)"),c.addColorStop(.55,"rgba(186, 230, 253, 0.94)"),c.addColorStop(1,"rgba(254, 240, 138, 0.98)"),d(),s.strokeStyle="rgba(125, 211, 252, 0.28)",s.lineWidth=8.5*n,s.stroke(),d(),s.strokeStyle=c,s.lineWidth=3*n,s.setLineDash([8*n,7*n]),s.lineDashOffset=-t*38*n,s.stroke(),s.setLineDash([]);for(let p=0;p<e.length-1;p++){let m=e[p],u=e[p+1],h=u.sx-m.sx,b=u.sy-m.sy;if(Math.hypot(h,b)<2)continue;let g=Math.atan2(b,h),v=(t*1.35+p*.35)%1,k=m.sx+h*v,T=m.sy+b*v;s.save(),s.translate(k,T),s.rotate(g),s.fillStyle=p===e.length-2?"#fef08a":"#e0f2fe",s.strokeStyle="rgba(15, 23, 42, 0.65)",s.lineWidth=1*n,s.beginPath(),s.moveTo(5.2*n,0),s.lineTo(-3.2*n,-3.6*n),s.lineTo(-1.4*n,0),s.lineTo(-3.2*n,3.6*n),s.closePath(),s.fill(),s.stroke(),s.restore(),p>0&&(s.fillStyle="rgba(224, 242, 254, 0.85)",s.beginPath(),s.arc(m.sx,m.sy,2.3*n,0,Math.PI*2),s.fill())}}let o=(15+i*4.5)*n,l=(8+i*2.3)*n;s.strokeStyle=`rgba(254, 240, 138, ${.42+i*.36})`,s.lineWidth=2*n,s.beginPath(),s.ellipse(r.sx,r.sy,o,l,0,0,Math.PI*2),s.stroke(),s.fillStyle=`rgba(125, 211, 252, ${.22+i*.14})`,s.beginPath(),s.ellipse(r.sx,r.sy,11.5*n,6.2*n,0,0,Math.PI*2),s.fill(),s.strokeStyle="#fef08a",s.lineWidth=1.8*n,s.beginPath(),s.ellipse(r.sx,r.sy,10.5*n,5.6*n,0,0,Math.PI*2),s.stroke(),s.fillStyle="#fffdf2",s.beginPath(),s.moveTo(r.sx,r.sy-3.6*n),s.lineTo(r.sx+4.2*n,r.sy),s.lineTo(r.sx,r.sy+3.6*n),s.lineTo(r.sx-4.2*n,r.sy),s.closePath(),s.fill(),s.restore()}function ui(s,e,t,a,n,i,r){let o=Math.max(.45,r);s.font=`800 ${Math.round(10.5*o)}px Inter, system-ui, sans-serif`,s.textAlign="center",s.textBaseline="middle";let l=7*o,d=16.5*o,c=s.measureText(a).width+l*2,p=5.5*o;s.fillStyle="rgba(18, 16, 26, 0.9)",s.strokeStyle=i,s.lineWidth=1.4*o,s.beginPath(),s.roundRect(e-c/2,t-d/2,c,d,p),s.fill(),s.stroke(),s.fillStyle=n,s.fillText(a,e,t+.5*o)}function jc(s,e,t,a,n){let i=Math.max(.45,n),o=1+Math.sin(a*10.5)*.12;s.save(),s.translate(e,t);let l=(16+a*26%14)*i;s.strokeStyle=`rgba(248, 113, 113, ${Math.max(0,.65-(l/i-16)/14*.65)})`,s.lineWidth=1.8*i,s.beginPath(),s.arc(0,0,l,0,Math.PI*2),s.stroke(),s.scale(o,o),s.shadowColor="#ef4444",s.shadowBlur=10*i,s.fillStyle="rgba(153, 27, 27, 0.96)",s.strokeStyle="#fef08a",s.lineWidth=2*i,s.beginPath(),s.arc(0,0,12.5*i,0,Math.PI*2),s.fill(),s.stroke(),s.shadowBlur=0,s.fillStyle="#fff7ed",s.beginPath(),s.arc(0,-1.6*i,6.2*i,Math.PI*.85,Math.PI*.15,!1),s.lineTo(4*i,4.6*i),s.lineTo(2*i,4.6*i),s.lineTo(2*i,6.8*i),s.lineTo(-2*i,6.8*i),s.lineTo(-2*i,4.6*i),s.lineTo(-4*i,4.6*i),s.closePath(),s.fill(),s.fillStyle="#7f1d1d",s.beginPath(),s.arc(-2.4*i,-1.4*i,1.55*i,0,Math.PI*2),s.arc(2.4*i,-1.4*i,1.55*i,0,Math.PI*2),s.fill(),s.beginPath(),s.moveTo(0,.3*i),s.lineTo(1.2*i,2.3*i),s.lineTo(-1.2*i,2.3*i),s.closePath(),s.fill(),s.restore()}function ro(s,e,t,a,n,i,r){let o=Math.max(.45,r),l=.5+Math.sin(i*9)*.5,d=a==="ringout",c=a==="barrel-boom",p=a==="collision-unit"||a==="collision-prop",m=a==="fall-drop",u=d?"#ef4444":c?"#facc15":p?"#fb923c":m?"#f59e0b":"#fbbf24",h=d?"rgba(239, 68, 68, 0.38)":c?"rgba(250, 204, 21, 0.38)":"rgba(251, 146, 60, 0.34)",b=d?"#fef08a":c?"#fff7ed":"#fde68a",f=12*o,g=e.sx,v=e.sy-f,k=t.sx,T=t.sy-f,I=Math.hypot(k-g,T-v),H=Math.max(24*o,Math.min(54*o,I*.34)),C=(g+k)*.5,y=Math.min(v,T)-H;s.save(),s.strokeStyle=u,s.lineWidth=1.8*o,s.globalAlpha=.65+l*.3,s.beginPath(),s.ellipse(t.sx,t.sy,(11+l*4)*o,(6+l*2.2)*o,0,0,Math.PI*2),s.stroke(),s.globalAlpha=1,s.lineCap="round",s.beginPath(),s.moveTo(g,v),s.quadraticCurveTo(C,y,k,T),s.strokeStyle="rgba(18, 12, 20, 0.62)",s.lineWidth=6.4*o,s.stroke(),s.beginPath(),s.moveTo(g,v),s.quadraticCurveTo(C,y,k,T),s.strokeStyle=h,s.lineWidth=9*o,s.stroke(),s.beginPath(),s.moveTo(g,v),s.quadraticCurveTo(C,y,k,T),s.strokeStyle=u,s.lineWidth=3.2*o,s.setLineDash([7*o,5*o]),s.lineDashOffset=-i*48*o,s.stroke(),s.setLineDash([]);let $=i*1.65%1,D=Xl(g,v,C,y,k,T,$);s.fillStyle=b,s.beginPath(),s.arc(D.x,D.y,3.2*o,0,Math.PI*2),s.fill();let j=Xl(g,v,C,y,k,T,.99),B=Math.atan2(j.dy,j.dx),P=11.5*o;if(s.fillStyle=u,s.strokeStyle="#1f161b",s.lineWidth=1.4*o,s.beginPath(),s.moveTo(k,T),s.lineTo(k-Math.cos(B-.52)*P,T-Math.sin(B-.52)*P),s.lineTo(k-Math.cos(B)*P*.58,T-Math.sin(B)*P*.58),s.lineTo(k-Math.cos(B+.52)*P,T-Math.sin(B+.52)*P),s.closePath(),s.fill(),s.stroke(),d)jc(s,t.sx,t.sy-29*o,i,o),n&&ui(s,t.sx,t.sy-51*o,n,"#fef08a","#ef4444",o);else if(c){s.save(),s.translate(t.sx,t.sy-27*o),s.rotate(i*1.4);let L=1+l*.14;s.scale(L,L),s.fillStyle="rgba(249, 115, 22, 0.92)",s.strokeStyle="#fef08a",s.lineWidth=1.4*o,s.beginPath();for(let F=0;F<16;F++){let z=F/16*Math.PI*2,Y=(F%2===0?15:8.5)*o;F===0?s.moveTo(Math.cos(z)*Y,Math.sin(z)*Y):s.lineTo(Math.cos(z)*Y,Math.sin(z)*Y)}s.closePath(),s.fill(),s.stroke(),s.restore(),ui(s,t.sx,t.sy-27*o,n||"BOOM!","#fef08a","#f97316",o)}else if(p){s.save(),s.translate(t.sx,t.sy-24*o);let L=1+l*.1;s.scale(L,L),s.fillStyle="rgba(251, 146, 60, 0.85)",s.beginPath(),s.moveTo(0,-13*o),s.lineTo(4*o,-4*o),s.lineTo(13*o,0),s.lineTo(4*o,4*o),s.lineTo(0,13*o),s.lineTo(-4*o,4*o),s.lineTo(-13*o,0),s.lineTo(-4*o,-4*o),s.closePath(),s.fill(),s.restore(),n&&ui(s,t.sx,t.sy-26*o,n,"#fef08a","#fb923c",o)}else if(m){let L=Math.sin(i*7.5)*2.5*o;s.save(),s.strokeStyle="#fdba74",s.lineWidth=2.4*o,s.lineCap="round",s.lineJoin="round",s.beginPath(),s.moveTo(t.sx-6*o,t.sy-38*o+L),s.lineTo(t.sx,t.sy-31*o+L),s.lineTo(t.sx+6*o,t.sy-38*o+L),s.stroke(),s.restore(),n&&ui(s,t.sx,t.sy-22*o,n,"#fed7aa","#f59e0b",o)}else n&&ui(s,t.sx,t.sy-23*o,n,"#fef08a","#fbbf24",o);s.restore()}var Me=Math.PI*2,lo=Math.PI*.5,Lc=[255,232,168],Zl={white:[255,255,255],gold:[253,224,71],orange:[251,146,60],red:[248,113,113],crimson:[220,38,38],cyan:[103,232,249],emerald:[110,231,183],violet:[192,132,252],yellow:[254,240,138]};function be(s,e,t){return s<e?e:s>t?t:s}function Ve(s,e,t){return s+(e-s)*t}function Ft(s){let e=1-s;return 1-e*e*e}function Hc(s){let e=1-s;return 1-e*e*e*e}function $c(s){return s>=1?1:1-Math.pow(2,-10*s)}function gn(s){return s*s}function Ql(s){let a=s-1;return 1+2.70158*a*a*a+1.70158*a*a}function K(s,e){let t=e<0?0:e>1?1:e;return`rgba(${s[0]},${s[1]},${s[2]},${t.toFixed(3)})`}function co(s,e,t){return[Math.round(Ve(s[0],e[0],t)),Math.round(Ve(s[1],e[1],t)),Math.round(Ve(s[2],e[2],t))]}function Dc(s,e,t,a,n,i){let r=Math.min(i,a*.5,n*.5);s.beginPath(),s.moveTo(e+r,t),s.arcTo(e+a,t,e+a,t+n,r),s.arcTo(e+a,t+n,e,t+n,r),s.arcTo(e,t+n,e,t,r),s.arcTo(e,t,e+a,t,r),s.closePath()}function Ue(s,e,t){s.length>=t&&s.shift(),s.push(e)}var Ts=class{constructor(){S(this,"colorCache",new Map);S(this,"softGlows",new Map);S(this,"hotGlows",new Map);S(this,"starFlares",new Map);S(this,"smokeDark");S(this,"smokeWarm");S(this,"smokeDust");this.smokeDark=this.createSmokeSprite([38,32,34],[20,18,22]),this.smokeWarm=this.createSmokeSprite([86,58,42],[44,30,26]),this.smokeDust=this.createSmokeSprite([198,174,134],[134,112,84]);let e=["#ffffff","#fef08a","#fde047","#fbbf24","#fb923c","#f97316","#ef4444","#dc2626","#6ee7b7","#a7f3d0","#7dd3fc","#38bdf8","#818cf8","#c084fc","#e9d5ff","#f472b6"];for(let t of e)this.getSoftGlow(t),this.getHotGlow(t);this.getStarFlare("#ffffff"),this.getStarFlare("#fef08a"),this.getStarFlare("#7dd3fc"),this.getStarFlare("#6ee7b7"),this.getStarFlare("#c084fc"),this.getStarFlare("#fb923c")}parseRgb(e){let t=this.colorCache.get(e);if(t)return t;let a=Lc,n=e.trim().toLowerCase();if(n in Zl)a=Zl[n];else if(n.startsWith("#")){let i=n.slice(1);if(i.length===3){let r=parseInt(i[0]+i[0],16),o=parseInt(i[1]+i[1],16),l=parseInt(i[2]+i[2],16);!Number.isNaN(r)&&!Number.isNaN(o)&&!Number.isNaN(l)&&(a=[r,o,l])}else if(i.length>=6){let r=parseInt(i.slice(0,2),16),o=parseInt(i.slice(2,4),16),l=parseInt(i.slice(4,6),16);!Number.isNaN(r)&&!Number.isNaN(o)&&!Number.isNaN(l)&&(a=[r,o,l])}}else if(n.startsWith("rgb")){let i=n.match(/[\d.]+/g);i&&i.length>=3&&(a=[be(Math.round(Number(i[0])),0,255),be(Math.round(Number(i[1])),0,255),be(Math.round(Number(i[2])),0,255)])}return this.colorCache.size<256&&this.colorCache.set(e,a),a}evictIfFull(e){if(e.size>=56){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}getSoftGlow(e){let t=this.parseRgb(e),a=`${t[0]},${t[1]},${t[2]}`,n=this.softGlows.get(a);if(n)return n;this.evictIfFull(this.softGlows);let i=96,r=i*.5,o=document.createElement("canvas");o.width=i,o.height=i;let l=o.getContext("2d");if(l){let d=l.createRadialGradient(r,r,0,r,r,r);d.addColorStop(0,K(t,1)),d.addColorStop(.22,K(t,.72)),d.addColorStop(.5,K(t,.24)),d.addColorStop(.8,K(t,.05)),d.addColorStop(1,K(t,0)),l.fillStyle=d,l.fillRect(0,0,i,i)}return this.softGlows.set(a,o),o}getHotGlow(e){let t=this.parseRgb(e),a=`${t[0]},${t[1]},${t[2]}`,n=this.hotGlows.get(a);if(n)return n;this.evictIfFull(this.hotGlows);let i=96,r=i*.5,o=co(t,[255,255,255],.88),l=co(t,[255,255,255],.35),d=document.createElement("canvas");d.width=i,d.height=i;let c=d.getContext("2d");if(c){let p=c.createRadialGradient(r,r,0,r,r,r);p.addColorStop(0,K(o,1)),p.addColorStop(.16,K(l,.92)),p.addColorStop(.38,K(t,.5)),p.addColorStop(.7,K(t,.12)),p.addColorStop(1,K(t,0)),c.fillStyle=p,c.fillRect(0,0,i,i)}return this.hotGlows.set(a,d),d}getStarFlare(e){let t=this.parseRgb(e),a=`${t[0]},${t[1]},${t[2]}`,n=this.starFlares.get(a);if(n)return n;this.evictIfFull(this.starFlares);let i=128,r=i*.5,o=co(t,[255,255,255],.85),l=document.createElement("canvas");l.width=i,l.height=i;let d=l.getContext("2d");if(d){let c=d.createRadialGradient(r,r,0,r,r,r*.72);c.addColorStop(0,K(o,1)),c.addColorStop(.22,K(t,.55)),c.addColorStop(.6,K(t,.1)),c.addColorStop(1,K(t,0)),d.fillStyle=c,d.fillRect(0,0,i,i),d.save(),d.translate(r,r),d.globalCompositeOperation="lighter";for(let p=0;p<4;p++){let m=p%2===0?r*.96:r*.76,u=p%2===0?5.2:3.6,h=d.createLinearGradient(-m,0,m,0);h.addColorStop(0,K(t,0)),h.addColorStop(.35,K(t,.45)),h.addColorStop(.5,K(o,1)),h.addColorStop(.65,K(t,.45)),h.addColorStop(1,K(t,0)),d.fillStyle=h,d.beginPath(),d.moveTo(-m,0),d.quadraticCurveTo(0,-u,m,0),d.quadraticCurveTo(0,u,-m,0),d.closePath(),d.fill(),d.rotate(Math.PI*.5)}d.rotate(Math.PI*.25);for(let p=0;p<2;p++){let m=r*.46,u=d.createLinearGradient(-m,0,m,0);u.addColorStop(0,K(t,0)),u.addColorStop(.5,K(o,.72)),u.addColorStop(1,K(t,0)),d.fillStyle=u,d.beginPath(),d.moveTo(-m,0),d.quadraticCurveTo(0,-2.2,m,0),d.quadraticCurveTo(0,2.2,-m,0),d.closePath(),d.fill(),d.rotate(Math.PI*.5)}d.restore()}return this.starFlares.set(a,l),l}getSmokeSprite(e){return e==="dust"?this.smokeDust:e==="warm"?this.smokeWarm:this.smokeDark}createSmokeSprite(e,t){let i=document.createElement("canvas");i.width=96,i.height=96;let r=i.getContext("2d");if(r){let o=[{x:0,y:0,r:.76},{x:-.22,y:-.1,r:.52},{x:.22,y:-.06,r:.5},{x:-.1,y:.2,r:.48},{x:.16,y:.18,r:.46}];for(let l of o){let d=48+l.x*48,c=48+l.y*48,p=l.r*48,m=r.createRadialGradient(d,c,p*.08,d,c,p);m.addColorStop(0,K(e,.56)),m.addColorStop(.5,K(t,.34)),m.addColorStop(1,K(t,0)),r.fillStyle=m,r.beginPath(),r.arc(d,c,p,0,Me),r.fill()}}return i}},po=class{constructor(){S(this,"sprites");S(this,"time",0);S(this,"particles",[]);S(this,"particleCursor",0);S(this,"shockwaves",[]);S(this,"decals",[]);S(this,"runes",[]);S(this,"slashes",[]);S(this,"cones",[]);S(this,"dashes",[]);S(this,"domes",[]);S(this,"arrows",[]);S(this,"beams",[]);S(this,"pillars",[]);S(this,"helixes",[]);S(this,"vortexes",[]);S(this,"bolts",[]);S(this,"fireballs",[]);S(this,"starbursts",[]);S(this,"auroras",[]);S(this,"sunrays",[]);S(this,"flashes",[]);S(this,"speedlines",[]);S(this,"floats",[]);this.sprites=new Ts;for(let e=0;e<450;e++)this.particles.push({active:!1,x:0,y:0,vx:0,vy:0,size:1,scaleEnd:0,color:"#ffffff",rgb:[255,255,255],life:0,max:1,delay:0,gravity:0,drag:1,kind:"spark",rot:0,vrot:0,additive:!0,glowScale:2,swayAmp:0,swayFreq:0,phase:0,floorY:Number.POSITIVE_INFINITY,bounced:!1})}allocParticle(){let e=this.particles.length,t=Math.min(48,e);for(let i=0;i<t;i++){let r=(this.particleCursor+i)%e,o=this.particles[r];if(!o.active)return this.particleCursor=(r+1)%e,o}let a=this.particleCursor,n=2;for(let i=0;i<24;i++){let r=(this.particleCursor+i)%e,o=this.particles[r],l=o.max>0?o.life/o.max:0;l<n&&(n=l,a=r)}return this.particleCursor=(a+1)%e,this.particles[a]}emitParticle(e){let t=this.allocParticle();t.active=!0,t.x=e.x,t.y=e.y,t.vx=e.vx,t.vy=e.vy,t.size=e.size,t.scaleEnd=e.scaleEnd??(e.kind==="smoke"?2.1:.15),t.color=e.color,t.rgb=this.sprites.parseRgb(e.color),t.life=e.life,t.max=Math.max(.01,e.life),t.delay=e.delay??0,t.gravity=e.gravity??0,t.drag=e.drag??.96,t.kind=e.kind,t.rot=e.rot??Math.random()*Me,t.vrot=e.vrot??0,t.additive=e.additive??(e.kind!=="smoke"&&e.kind!=="wood_splinter"),t.glowScale=e.glowScale??2.6,t.swayAmp=e.swayAmp??0,t.swayFreq=e.swayFreq??0,t.phase=e.phase??Math.random()*Me,t.floorY=e.floorY??Number.POSITIVE_INFINITY,t.bounced=!1}addShockwave(e){Ue(this.shockwaves,{x:e.x,y:e.y,rx0:e.rx0,rx1:e.rx1,ratio:e.ratio??.5,color:e.color,rgb:this.sprites.parseRgb(e.color),width:e.width,life:e.life,max:Math.max(.01,e.life),delay:e.delay??0,innerGlow:e.innerGlow??.45,angle:e.angle??0,frontOnly:e.frontOnly??!1},40)}addFireball(e){Ue(this.fireballs,{x:e.x,y:e.y,r0:e.r0,r1:e.r1,color:e.color,rgb:this.sprites.parseRgb(e.color),life:e.life,max:Math.max(.01,e.life),delay:e.delay??0,hotCore:e.hotCore??!0,driftY:e.driftY??-14},36)}addStarBurst(e){Ue(this.starbursts,{x:e.x,y:e.y,r0:e.r0,r1:e.r1,points:e.points,rot:Math.random()*Me,spin:e.spin??0,color:e.color,rgb:this.sprites.parseRgb(e.color),life:e.life,max:Math.max(.01,e.life),delay:e.delay??0,jagged:e.jagged??!0},22)}drawGlow(e,t,a,n,i,r,o=!1){if(r<=.005||n<=.5)return;let l=o?this.sprites.getHotGlow(i):this.sprites.getSoftGlow(i),d=e.globalAlpha;e.globalAlpha=d*Math.min(1,r),e.drawImage(l,t-n,a-n,n*2,n*2),e.globalAlpha=d}drawStarFlare(e,t,a,n,i,r,o=0){if(r<=.005||n<=1)return;let l=this.sprites.getStarFlare(i);e.save(),e.translate(t,a),o!==0&&e.rotate(o),e.globalAlpha*=Math.min(1,r),e.drawImage(l,-n,-n,n*2,n*2),e.restore()}spawnSparkBurst(e,t,a,n,i,r,o){let l=o?.angleCenter??0,d=o?.spread??Me,c=o?.kind??"spark";for(let p=0;p<n;p++){let m=l+(Math.random()-.5)*d,u=i*(.4+Math.random()*.8)*r,h=Ve(o?.lifeMin??.24,o?.lifeMax??.52,Math.random()),b=Ve(o?.sizeMin??2.2,o?.sizeMax??4.8,Math.random())*r;this.emitParticle({x:e+(Math.random()-.5)*6*r,y:t+(Math.random()-.5)*6*r,vx:Math.cos(m)*u,vy:Math.sin(m)*u,size:b,color:p%4===0&&c==="spark"?"#ffffff":a,life:h,delay:o?.delayMax?Math.random()*o.delayMax:0,gravity:(o?.gravity??120)*r,drag:c==="spark"?.92:.95,kind:c,rot:m,vrot:c==="spark"?0:(Math.random()-.5)*8,glowScale:c==="spark"?2.4:2.8})}}spawnFeatherBurst(e,t,a,n,i,r,o=-70){for(let l=0;l<n;l++){let d=Math.random()*Me,c=i*(.35+Math.random()*.95)*r,p=a[l%a.length];this.emitParticle({x:e+(Math.random()-.5)*14*r,y:t+(Math.random()-.5)*10*r,vx:Math.cos(d)*c,vy:Math.sin(d)*c*.72+o*r,size:(5.2+Math.random()*5.2)*r,scaleEnd:.75,color:p,life:.85+Math.random()*.85,gravity:56*r,drag:.94,kind:"feather",rot:Math.random()*Me,vrot:(Math.random()-.5)*5.5,additive:!1,glowScale:1.5,swayAmp:(24+Math.random()*28)*r,swayFreq:3.4+Math.random()*2.8})}}spawnSmokePuffs(e,t,a,n,i,r,o=14,l=28,d=.14){let c=r==="dust"?"#d4be96":r==="warm"?"#6b4736":"#2c2528";for(let p=0;p<a;p++){let m=Math.random()*Me,u=n*(.25+Math.random()*.85)*i;this.emitParticle({x:e+(Math.random()-.5)*14*i,y:t+(Math.random()-.5)*8*i,vx:Math.cos(m)*u,vy:Math.sin(m)*u*.48-(18+Math.random()*34)*i,size:Ve(o,l,Math.random())*i,scaleEnd:r==="dust"?1.85:2.35,color:c,life:.65+Math.random()*.75,delay:Math.random()*d,gravity:-24*i,drag:.93,kind:"smoke",rot:Math.random()*Me,vrot:(Math.random()-.5)*.85,additive:!1})}}spawnWoodSplinters(e,t,a,n,i,r){let o=["#b8834a","#9c6838","#cfa064","#6f4824"];for(let l=0;l<a;l++){let d=-Math.PI*.15-Math.random()*Math.PI*.7,c=Math.random()<.5?-1:1,p=n*(.45+Math.random()*.85)*i;this.emitParticle({x:e+(Math.random()-.5)*12*i,y:t+(Math.random()-.5)*10*i,vx:Math.cos(d)*p*.85+c*(24+Math.random()*48)*i,vy:Math.sin(d)*p-(38+Math.random()*55)*i,size:(5+Math.random()*7)*i,scaleEnd:.85,color:o[l%o.length],life:.62+Math.random()*.52,gravity:430*i,drag:.98,kind:"wood_splinter",rot:Math.random()*Me,vrot:(Math.random()-.5)*18,additive:!1,floorY:r})}}addScorchDecal(e,t,a,n){let i=Math.random()*1e3,r=[],o=9;for(let c=0;c<o;c++)r.push({angle:c/o*Me+(Math.random()-.5)*.42,len:.72+Math.random()*.62,w:.14+Math.random()*.16});let l=[],d=6;for(let c=0;c<d;c++){let p=c/d*Me+(Math.random()-.5)*.5,m=[{x:0,y:0}],u=0;for(let h=0;h<3;h++){u+=.22+Math.random()*.16;let b=p+(Math.random()-.5)*.48;m.push({x:Math.cos(b)*a*u,y:Math.sin(b)*n*u})}l.push(m)}Ue(this.decals,{x:e,y:t,rx:a,ry:n,rot:(Math.random()-.5)*.28,seed:i,tendrils:r,cracks:l,emberLife:5.5,emberMax:5.5,alpha:.92},24)}addGroundRune(e,t,a,n,i){Ue(this.runes,{x:e,y:t,r:a,color:n,rgb:this.sprites.parseRgb(n),life:i,max:Math.max(.1,i),delay:0,rot:Math.random()*Me,spin:.75+Math.random()*.45,sides:6,ratio:.5},18)}triggerFlash(e,t,a){let n=Math.max(.05,a);Ue(this.flashes,{color:e,rgb:this.sprites.parseRgb(e),alpha:be(t,0,1),life:n,max:n,additive:!0,vignette:t>=.22},8)}triggerSpeedlines(e,t,a){let n=Math.max(.06,t);Ue(this.speedlines,{color:e,rgb:this.sprites.parseRgb(e),intensity:be(a,.1,1.5),life:n,max:n,seed:Math.random()*1e3,chromatic:a>=.55},4)}pushFloat(e,t,a,n,i,r,o){let l=e,d=t;for(let u=0;u<3;u++){let h=!1;for(let b of this.floats)Math.abs(b.x-l)<108&&Math.abs(b.y-d)<42&&(d-=38,h=!0);if(!h)break}let c=o?o.toUpperCase():"",p=a.toUpperCase(),m=i>=20||c.includes("COSTAS")||c.includes("CR\xCDT")||c.includes("CRIT")||c.includes("EXPLOS")||c.includes("ALTURA")||c.includes("RING")||p.includes("BOOM")||p.includes("LEVEL")||p.includes("ABISMO");Ue(this.floats,{x:l,y:d,text:a,color:n,rgb:this.sprites.parseRgb(n),size:i,life:r,max:Math.max(.1,r),sub:o,glow:m},48)}playSlash(e,t,a,n,i=!1){let r=(Math.random()-.5)*.8-.45,o=(i?54:40)*n;Ue(this.slashes,{x:e,y:t,r:o,angle:r,sweep:i?2.55:2.15,width:(i?18:12)*n,color:a,rgb:this.sprites.parseRgb(a),life:i?.34:.25,max:i?.34:.25,delay:0,double:!0,claw:!1,curve:.72},28),i&&(Ue(this.slashes,{x:e,y:t,r:o*1.12,angle:r+Math.PI*.58,sweep:2.35,width:14*n,color:"#fef08a",rgb:this.sprites.parseRgb("#fef08a"),life:.32,max:.32,delay:.055,double:!0,claw:!1,curve:.68},28),this.addShockwave({x:e,y:t+18*n,rx0:10*n,rx1:58*n,color:a,width:4.5*n,life:.34,innerGlow:.35}),this.addStarBurst({x:e,y:t,r0:8*n,r1:42*n,points:4,color:"#ffffff",life:.18,spin:2.2,jagged:!1}),this.triggerFlash(a,.12,.12)),this.spawnSparkBurst(e,t,a,i?20:12,i?235:175,n,{angleCenter:r+.6,spread:1.5,gravity:140,sizeMin:2.4,sizeMax:i?5.2:4,lifeMin:.18,lifeMax:.42})}playShieldSlam(e,t,a,n,i){let r=Math.hypot(a,n),o=r>.001?a/r:1,l=r>.001?n/r:0;for(let d=0;d<3;d++)Ue(this.cones,{x:e+o*(d*12)*i,y:t+l*(d*8)*i,dirX:o,dirY:l,r0:(14+d*6)*i,r1:(62+d*24)*i,spread:1.32-d*.12,color:d===0?"#fef08a":"#7dd3fc",rgb:this.sprites.parseRgb(d===0?"#fef08a":"#7dd3fc"),life:.34,max:.34,delay:d*.045},14);this.addShockwave({x:e+o*12*i,y:t+18*i+l*6*i,rx0:10*i,rx1:68*i,color:"#f6e7be",width:5.5*i,life:.38,innerGlow:.42}),this.addStarBurst({x:e+o*8*i,y:t,r0:10*i,r1:48*i,points:8,color:"#fef08a",life:.22,spin:1.6,jagged:!0}),this.spawnSmokePuffs(e+o*14*i,t+18*i,7,75,i,"dust",11,20,.06),this.spawnSparkBurst(e,t,"#fef08a",16,220,i,{angleCenter:Math.atan2(l,o),spread:1.35,gravity:160,sizeMin:2.6,sizeMax:5,lifeMin:.22,lifeMax:.46})}playSolarDash(e,t,a,n,i){let r=[];for(let c=0;c<8;c++)r.push({t:(c+.5)/8,off:(Math.random()-.5)*18*i,r:(5+Math.random()*6)*i,phase:Math.random()*Me});Ue(this.dashes,{x1:e,y1:t,x2:a,y2:n,color:"#fde047",rgb:this.sprites.parseRgb("#fde047"),zoom:i,life:.48,max:.48,orbs:r},12);let o=a-e,l=n-t,d=Math.atan2(l,o);for(let c=0;c<16;c++){let p=c/15,m=Ve(e,a,p),u=Ve(t,n,p);this.emitParticle({x:m+(Math.random()-.5)*10*i,y:u+(Math.random()-.5)*10*i,vx:-Math.cos(d)*(40+Math.random()*90)*i,vy:-Math.sin(d)*(40+Math.random()*90)*i-15*i,size:(3+Math.random()*3.5)*i,color:c%3===0?"#ffffff":"#fde047",life:.34+Math.random()*.28,delay:p*.08,gravity:-25*i,drag:.92,kind:"ember",glowScale:3})}this.addStarBurst({x:a,y:n,r0:10*i,r1:52*i,points:6,color:"#fef08a",life:.26,delay:.05,spin:2,jagged:!1}),this.addShockwave({x:a,y:n+16*i,rx0:10*i,rx1:52*i,color:"#fde047",width:4*i,life:.36,delay:.04,innerGlow:.4})}playBastion(e,t,a){Ue(this.domes,{x:e,y:t,r:42*a,h:64*a,zoom:a,life:.92,max:.92,rot:0},10),this.addGroundRune(e,t+6*a,44*a,"#7dd3fc",.95),this.addShockwave({x:e,y:t+6*a,rx0:12*a,rx1:58*a,color:"#fde047",width:4*a,life:.45,innerGlow:.38});for(let n=0;n<16;n++){let i=n/16*Me;this.emitParticle({x:e+Math.cos(i)*32*a,y:t+6*a+Math.sin(i)*14*a,vx:Math.cos(i)*12*a,vy:-(52+Math.random()*68)*a,size:(3+Math.random()*2.5)*a,color:n%2===0?"#7dd3fc":"#fef08a",life:.55+Math.random()*.35,delay:Math.random()*.16,gravity:-18*a,drag:.95,kind:n%4===0?"ring_spark":"spark",glowScale:2.8})}}playArrow(e,t,a,n,i,r,o,l=!1){let d=Math.hypot(a-e,n-t),c=be(.18+d/(1600*Math.max(.5,o)),.18,.42);Ue(this.arrows,{x1:e,y1:t,x2:a,y2:n,arc:i,color:r,rgb:this.sprites.parseRgb(r),zoom:o,heavy:l,rain:!1,life:c,max:c,delay:0,impacted:!1},56)}playArrowRain(e,t,a,n,i){let r=a.length>0?a:[{x:0,y:0}],o=14;for(let l=0;l<o;l++){let d=r[l%r.length],c=(Math.random()-.5)*24*i,p=(Math.random()-.5)*12*i,m=e+d.x+c,u=t+d.y+p,h=(110+(Math.random()-.5)*34)*i,b=(430+Math.random()*90)*i,f=l*.038+Math.random()*.025;Ue(this.arrows,{x1:m-h,y1:u-b,x2:m,y2:u,arc:22*i,color:n,rgb:this.sprites.parseRgb(n),zoom:i,heavy:l%5===0,rain:!0,life:.24,max:.24,delay:f,impacted:!1},56)}this.addGroundRune(e,t+4*i,62*i,n,.85),this.addShockwave({x:e,y:t+4*i,rx0:18*i,rx1:86*i,color:n,width:3.5*i,life:.52,delay:.2,innerGlow:.3})}playSolarBeam(e,t,a,n,i){Ue(this.beams,{x1:e,y1:t,x2:a,y2:n,color:"#fde047",rgb:this.sprites.parseRgb("#fde047"),zoom:i,width:18*i,life:.52,max:.52,phase:Math.random()*Me},12),this.addShockwave({x:a,y:n+16*i,rx0:10*i,rx1:64*i,color:"#fef08a",width:5*i,life:.42,innerGlow:.5}),this.addStarBurst({x:a,y:n,r0:12*i,r1:54*i,points:6,color:"#fef08a",life:.34,spin:1.8,jagged:!1}),this.triggerFlash("#fef08a",.14,.16);for(let r=0;r<18;r++){let o=Math.random(),l=Ve(e,a,o),d=Ve(t,n,o);this.emitParticle({x:l,y:d,vx:(Math.random()-.5)*90*i,vy:(Math.random()-.5)*90*i-25*i,size:(2.6+Math.random()*3.4)*i,color:r%3===0?"#ffffff":r%2===0?"#fde047":"#fb923c",life:.28+Math.random()*.34,gravity:-20*i,drag:.94,kind:r%2===0?"ember":"spark",glowScale:2.8})}}playLightPillar(e,t,a,n,i=!1){let r=(i?86:48)*n,o=(i?580:440)*n;Ue(this.pillars,{x:e,y:t,w:r,h:o,color:a,rgb:this.sprites.parseRgb(a),life:i?.85:.62,max:i?.85:.62,delay:0,big:i,soft:!1,rise:!1},18),this.addGroundRune(e,t+6*n,(i?74:44)*n,a,i?1.15:.82),this.addShockwave({x:e,y:t+6*n,rx0:10*n,rx1:(i?112:66)*n,color:a,width:(i?7:4.5)*n,life:i?.58:.42,innerGlow:.55}),i&&(this.addShockwave({x:e,y:t+6*n,rx0:18*n,rx1:148*n,color:"#fef08a",width:3.5*n,life:.66,delay:.09,innerGlow:.28}),this.triggerFlash(a,.2,.22));let l=i?28:16;for(let d=0;d<l;d++){let c=Math.random()*Me,p=Math.random()*(i?48:26)*n;this.emitParticle({x:e+Math.cos(c)*p,y:t+Math.sin(c)*p*.42,vx:(Math.random()-.5)*28*n,vy:-(85+Math.random()*(i?150:95))*n,size:(2.8+Math.random()*3.8)*n,color:d%3===0?"#ffffff":a,life:.55+Math.random()*.55,delay:Math.random()*.16,gravity:-35*n,drag:.96,kind:d%4===0?"ring_spark":"ember",glowScale:3,swayAmp:12*n,swayFreq:4+Math.random()*2})}}playHealSpiral(e,t,a){Ue(this.pillars,{x:e,y:t,w:44*a,h:195*a,color:"#6ee7b7",rgb:this.sprites.parseRgb("#6ee7b7"),life:.78,max:.78,delay:0,big:!1,soft:!0,rise:!0},18),Ue(this.helixes,{x:e,y:t,r:30*a,h:88*a,color:"#6ee7b7",rgb:this.sprites.parseRgb("#6ee7b7"),life:.88,max:.88,zoom:a,phase:Math.random()*Me},12),this.addGroundRune(e,t+6*a,38*a,"#6ee7b7",1.05),this.addShockwave({x:e,y:t+6*a,rx0:10*a,rx1:54*a,color:"#a7f3d0",width:3.5*a,life:.52,innerGlow:.35});for(let n=0;n<14;n++){let i=n/14*Me,r=(12+Math.random()*22)*a;this.emitParticle({x:e+Math.cos(i)*r,y:t+Math.sin(i)*r*.45-Math.random()*14*a,vx:Math.cos(i)*14*a,vy:-(52+Math.random()*58)*a,size:(4.6+Math.random()*3.8)*a,scaleEnd:.35,color:n%3===0?"#fef08a":"#a7f3d0",life:.7+Math.random()*.48,delay:Math.random()*.24,gravity:-16*a,drag:.96,kind:n%3===2?"petal":"cross_plus",glowScale:2.4,swayAmp:12*a,swayFreq:3.5+Math.random()*2})}}playClawSlash(e,t,a){let i=11.5*a,r=-Math.sin(-.68),o=Math.cos(-.68);for(let l=-1;l<=1;l++)Ue(this.slashes,{x:e+r*l*i,y:t+o*l*i,r:(42-Math.abs(l)*4)*a,angle:-.68+l*.04,sweep:1.72,width:(8.5-Math.abs(l)*1.1)*a,color:"#dc2626",rgb:this.sprites.parseRgb("#dc2626"),life:.29,max:.29,delay:(l+1)*.042,double:!1,claw:!0,curve:.42},28);this.spawnFeatherBurst(e,t,["#dc2626","#7f1d1d","#fca5a5","#f5e6d3"],10,125,a,-48),this.spawnSparkBurst(e,t,"#f87171",12,195,a,{angleCenter:-.68+Math.PI*.45,spread:1.25,gravity:160,sizeMin:2.2,sizeMax:4.2})}playWindVortex(e,t,a,n=1){Ue(this.vortexes,{x:e,y:t,rBottom:22*a*n,rTop:62*a*n,h:96*a*n,color:"#c4b5fd",rgb:this.sprites.parseRgb("#c4b5fd"),life:.72,max:.72,delay:0,rot:Math.random()*Me,spin:9.2,ribbons:4,zoom:a*n},18),this.addShockwave({x:e,y:t+8*a,rx0:14*a*n,rx1:76*a*n,color:"#e0f2fe",width:3.6*a,life:.48,innerGlow:.28}),this.spawnFeatherBurst(e,t-12*a,["#f8fafc","#e9d5ff","#bae6fd","#fde68a"],Math.round(14*be(n,.7,1.8)),155*n,a,-88*n),this.spawnSparkBurst(e,t-10*a,"#bae6fd",12,150*n,a,{gravity:-40,sizeMin:2,sizeMax:3.8,lifeMin:.3,lifeMax:.58})}playLightningBolt(e,t,a){let n=e+(Math.random()-.5)*90*a,i=t-470*a,r=this.buildFractalBolt(n,i,e,t,5,48*a),o=[{pts:r,width:1,alpha:1}],l=5;for(let d=0;d<l;d++){let c=be(Math.floor(r.length*(.14+d/l*.62)),1,r.length-2),p=r[c],m=d%2===0?-1:1,u=p.x+m*(36+Math.random()*88)*a,h=p.y+(55+Math.random()*115)*a,b=this.buildFractalBolt(p.x,p.y,u,h,3,22*a);o.push({pts:b,width:.42+Math.random()*.25,alpha:.78})}Ue(this.bolts,{x:e,y:t,zoom:a,color:"#818cf8",rgb:this.sprites.parseRgb("#818cf8"),coreRgb:[224,242,254],life:.44,max:.44,delay:0,branches:o,flickerSeed:Math.random()*100},14),this.addFireball({x:e,y:t-4*a,r0:14*a,r1:72*a,color:"#93c5fd",life:.24,hotCore:!0,driftY:-4}),this.addShockwave({x:e,y:t+4*a,rx0:10*a,rx1:82*a,color:"#bae6fd",width:5*a,life:.42,innerGlow:.55}),this.addGroundRune(e,t+4*a,42*a,"#a5b4fc",.65),this.triggerFlash("#e0e7ff",.22,.16),this.spawnSparkBurst(e,t-6*a,"#bae6fd",22,245,a,{gravity:110,sizeMin:2.5,sizeMax:5.5,lifeMin:.22,lifeMax:.52,kind:"lightning_mote"})}buildFractalBolt(e,t,a,n,i,r){let o=[{x:e,y:t},{x:a,y:n}],l=r;for(let d=0;d<i;d++){let c=[o[0]];for(let p=0;p<o.length-1;p++){let m=o[p],u=o[p+1],h=(m.x+u.x)*.5,b=(m.y+u.y)*.5,f=u.x-m.x,g=u.y-m.y,v=Math.hypot(f,g)||1,k=-g/v,T=f/v,I=(Math.random()-.5)*2*l;c.push({x:h+k*I,y:b+T*I}),c.push(u)}o=c,l*=.54}return o}playBarrelExplosion(e,t,a){this.addScorchDecal(e,t+6*a,52*a,26*a),this.addFireball({x:e,y:t-10*a,r0:18*a,r1:96*a,color:"#fef08a",life:.28,hotCore:!0,driftY:-10*a});let n=[{ox:-18,oy:-6,r0:14,r1:68,c:"#fb923c",delay:.03,life:.42},{ox:20,oy:-8,r0:14,r1:66,c:"#f97316",delay:.04,life:.44},{ox:0,oy:-26,r0:16,r1:76,c:"#fbbf24",delay:.05,life:.46},{ox:-10,oy:-34,r0:14,r1:64,c:"#ef4444",delay:.09,life:.5},{ox:14,oy:-22,r0:12,r1:58,c:"#ea580c",delay:.11,life:.48}];for(let i of n)this.addFireball({x:e+i.ox*a,y:t+i.oy*a,r0:i.r0*a,r1:i.r1*a,color:i.c,life:i.life,delay:i.delay,hotCore:i.delay<.06,driftY:-28*a});this.addShockwave({x:e,y:t+6*a,rx0:12*a,rx1:124*a,color:"#fef08a",width:9*a,life:.42,innerGlow:.65}),this.addShockwave({x:e,y:t+6*a,rx0:20*a,rx1:158*a,color:"#fb923c",width:5*a,life:.58,delay:.08,innerGlow:.34}),this.triggerFlash("#ffedd5",.34,.24),this.triggerSpeedlines("#fbbf24",.28,.62),this.spawnSparkBurst(e,t-10*a,"#fef08a",26,290,a,{gravity:190,sizeMin:2.6,sizeMax:5.8,lifeMin:.28,lifeMax:.58});for(let i=0;i<24;i++){let r=-Math.PI*(.12+Math.random()*.76),o=(45+Math.random()*145)*a;this.emitParticle({x:e+(Math.random()-.5)*44*a,y:t+(Math.random()-.5)*18*a,vx:Math.cos(r)*o,vy:Math.sin(r)*o-30*a,size:(2.4+Math.random()*3.4)*a,color:i%3===0?"#fde047":i%2===0?"#fb923c":"#ef4444",life:.85+Math.random()*.85,delay:.06+Math.random()*.24,gravity:-42*a,drag:.96,kind:"ember",glowScale:3.2,swayAmp:18*a,swayFreq:3.2+Math.random()*2.5})}this.spawnSmokePuffs(e,t-12*a,11,95,a,"dark",18,36,.2),this.spawnSmokePuffs(e,t-6*a,7,75,a,"warm",16,28,.14),this.spawnWoodSplinters(e,t-8*a,14,240,a,t+10*a)}playCrateBreak(e,t,a){this.spawnWoodSplinters(e,t-8*a,16,175,a,t+8*a),this.spawnSmokePuffs(e,t-4*a,9,68,a,"dust",12,22,.06),this.addStarBurst({x:e,y:t-8*a,r0:8*a,r1:34*a,points:6,color:"#fde68a",life:.18,spin:1.5,jagged:!0}),this.spawnSparkBurst(e,t-6*a,"#fde68a",8,130,a,{gravity:210,sizeMin:2,sizeMax:3.4,lifeMin:.2,lifeMax:.36})}playCollisionImpact(e,t,a){this.addStarBurst({x:e,y:t,r0:14*a,r1:68*a,points:10,color:"#fef08a",life:.26,spin:.8,jagged:!0}),this.addStarBurst({x:e,y:t,r0:8*a,r1:42*a,points:6,color:"#fb923c",life:.22,delay:.03,spin:-1.6,jagged:!0}),this.addShockwave({x:e,y:t+10*a,rx0:10*a,rx1:62*a,color:"#fde047",width:5*a,life:.34,innerGlow:.45}),this.spawnSparkBurst(e,t,"#fde047",18,250,a,{gravity:190,sizeMin:2.4,sizeMax:5}),this.spawnWoodSplinters(e,t,6,155,a,t+20*a),this.spawnSmokePuffs(e,t+6*a,5,65,a,"dust",10,18,.04),this.triggerFlash("#fef3c7",.14,.12)}playRingOutBurst(e,t,a){this.addFireball({x:e,y:t,r0:16*a,r1:86*a,color:"#fb923c",life:.36,hotCore:!0,driftY:-22*a}),this.addShockwave({x:e,y:t+6*a,rx0:12*a,rx1:112*a,color:"#ef4444",width:6.5*a,life:.54,innerGlow:.5}),this.addShockwave({x:e,y:t+6*a,rx0:8*a,rx1:82*a,color:"#fde047",width:4*a,life:.42,delay:.06,innerGlow:.38}),this.playWindVortex(e,t,a*.9,1),this.spawnFeatherBurst(e,t,["#ffffff","#fef08a","#fca5a5","#fdba74"],24,195,a,-130),this.spawnSparkBurst(e,t,"#fb923c",18,220,a,{angleCenter:-lo,spread:1.65,gravity:95,sizeMin:2.5,sizeMax:5}),this.triggerFlash("#ef4444",.22,.24),this.triggerSpeedlines("#fdba74",.34,.65)}playLevelUp(e,t,a){Ue(this.pillars,{x:e,y:t,w:62*a,h:480*a,color:"#fef08a",rgb:this.sprites.parseRgb("#fef08a"),life:1.15,max:1.15,delay:0,big:!0,soft:!1,rise:!0},18),this.addGroundRune(e,t+6*a,56*a,"#fde047",1.45),this.addGroundRune(e,t+6*a,36*a,"#ffffff",1.25);for(let n=0;n<3;n++)this.addShockwave({x:e,y:t+6*a-n*16*a,rx0:12*a,rx1:(76+n*24)*a,color:n===0?"#ffffff":"#fde047",width:(5-n)*a,life:.65,delay:n*.12,innerGlow:.45});this.addStarBurst({x:e,y:t-24*a,r0:14*a,r1:88*a,points:8,color:"#fef08a",life:.56,spin:1.4,jagged:!1});for(let n=0;n<30;n++){let i=Math.random()*Me,r=Math.random()*34*a;this.emitParticle({x:e+Math.cos(i)*r,y:t+Math.sin(i)*r*.4,vx:Math.cos(i)*32*a,vy:-(80+Math.random()*145)*a,size:(3.4+Math.random()*4.2)*a,scaleEnd:.25,color:n%3===0?"#ffffff":n%2===0?"#fef08a":"#fbbf24",life:.78+Math.random()*.72,delay:Math.random()*.28,gravity:-28*a,drag:.96,kind:n%5===0?"cross_plus":n%3===0?"ring_spark":"ember",glowScale:3,swayAmp:14*a,swayFreq:3.4+Math.random()*2})}this.triggerFlash("#fef08a",.24,.28)}playUltimateEffect(e,t,a,n,i,r){let o=Math.max(.6,r);if(e==="aurora"){let l=[[[110,231,183],[125,211,252],-i*.24,0],[[125,211,252],[192,132,252],-i*.14,.12],[[254,240,138],[110,231,183],-i*.05,.22],[[167,243,208],[244,114,182],i*.06,.3]];for(let[c,p,m,u]of l)Ue(this.auroras,{cx:t,cy:a,w:n*1.18,h:Math.max(120,i*.24),yOffset:m,rgbA:c,rgbB:p,phase:Math.random()*Me,speed:2.2+Math.random()*1.1,life:1.55,max:1.55,delay:u},12);Ue(this.pillars,{x:t,y:a,w:112*o,h:Math.max(i*.95,580*o),color:"#6ee7b7",rgb:this.sprites.parseRgb("#6ee7b7"),life:1.3,max:1.3,delay:0,big:!0,soft:!0,rise:!0},18),this.addGroundRune(t,a+12*o,128*o,"#6ee7b7",1.65),this.addGroundRune(t,a+12*o,86*o,"#fef08a",1.45),this.addShockwave({x:t,y:a+12*o,rx0:24*o,rx1:Math.min(n*.45,290*o),color:"#a7f3d0",width:7*o,life:.95,innerGlow:.5}),this.addShockwave({x:t,y:a+12*o,rx0:18*o,rx1:Math.min(n*.36,220*o),color:"#fef08a",width:5*o,life:.85,delay:.14,innerGlow:.38});let d=["#6ee7b7","#7dd3fc","#fef08a","#e9d5ff","#f9a8d4"];for(let c=0;c<64;c++){let p=Math.random()*n,m=Math.random()*i*.85;this.emitParticle({x:p,y:m,vx:(Math.random()-.5)*48,vy:-(35+Math.random()*88),size:(4.4+Math.random()*5.2)*Math.min(1.3,o),scaleEnd:.3,color:d[c%d.length],life:.95+Math.random()*.9,delay:Math.random()*.55,gravity:-18,drag:.96,kind:c%3===0?"cross_plus":c%3===1?"petal":"ember",glowScale:2.8,swayAmp:26,swayFreq:2.8+Math.random()*2.2})}this.triggerFlash("#a7f3d0",.34,.42),this.triggerSpeedlines("#7dd3fc",.52,.55);return}if(e==="feathers"){this.playWindVortex(t,a,o,1.85),Ue(this.vortexes,{x:t,y:a,rBottom:56*o,rTop:158*o,h:210*o,color:"#fde047",rgb:this.sprites.parseRgb("#fde047"),life:1.05,max:1.05,delay:.12,rot:1.4,spin:-11.5,ribbons:5,zoom:o*1.4},18),this.addGroundRune(t,a+12*o,120*o,"#c084fc",1.35);for(let l=0;l<3;l++)this.addShockwave({x:t,y:a+10*o,rx0:22*o,rx1:Math.min(n*.46,(210+l*75)*o),color:l===1?"#fde047":"#c084fc",width:(8-l*1.6)*o,life:.68,delay:l*.1,innerGlow:.42});this.spawnFeatherBurst(t,a,["#ffffff","#e9d5ff","#c084fc","#fde68a","#bae6fd"],82,360,o,-120),this.spawnSparkBurst(t,a,"#fde047",28,340,o,{gravity:65,sizeMin:2.6,sizeMax:5.5,lifeMin:.36,lifeMax:.72}),this.triggerFlash("#e9d5ff",.38,.36),this.triggerSpeedlines("#c084fc",.72,1.05);return}Ue(this.sunrays,{cx:t,cy:a,r:Math.hypot(n,i)*.78,rays:16,rot:Math.random()*Me,spin:.42,rgb:[254,240,138],life:1.55,max:1.55},6),this.playLightPillar(t,a,"#fef08a",o*1.45,!0),this.addFireball({x:t,y:a-14*o,r0:28*o,r1:Math.min(n*.34,240*o),color:"#fde047",life:.65,hotCore:!0,driftY:-12*o}),this.addGroundRune(t,a+12*o,146*o,"#fb923c",1.6),this.addGroundRune(t,a+12*o,96*o,"#fef08a",1.4);for(let l=0;l<3;l++)this.addShockwave({x:t,y:a+12*o,rx0:20*o,rx1:Math.min(n*.5,(220+l*95)*o),color:l===0?"#ffffff":l===1?"#fde047":"#fb923c",width:(10-l*2)*o,life:.85,delay:l*.12,innerGlow:.58});for(let l=0;l<72;l++){let d=Math.random()*Me,c=Math.random()*Math.min(n*.38,280),p=80+Math.random()*280;this.emitParticle({x:t+Math.cos(d)*c*.32,y:a+Math.sin(d)*c*.22,vx:Math.cos(d)*p,vy:Math.sin(d)*p*.62-65,size:(3.2+Math.random()*5)*Math.min(1.25,o),color:l%3===0?"#ffffff":l%2===0?"#fef08a":"#fb923c",life:.68+Math.random()*.82,delay:Math.random()*.32,gravity:-32,drag:.95,kind:l%3===0?"spark":"ember",glowScale:3.1,swayAmp:16,swayFreq:3.6+Math.random()*2})}this.triggerFlash("#fff7ed",.48,.44),this.triggerSpeedlines("#fde047",.72,1.15)}playAmbientBarrelSpark(e,t,a){this.emitParticle({x:e+(Math.random()-.5)*6*a,y:t+(Math.random()-.5)*4*a,vx:(Math.random()-.5)*28*a,vy:-(28+Math.random()*38)*a,size:(1.9+Math.random()*2)*a,color:Math.random()<.4?"#fef08a":"#fb923c",life:.34+Math.random()*.26,gravity:40*a,drag:.95,kind:"ember",glowScale:2.8,swayAmp:6*a,swayFreq:5}),Math.random()<.35&&this.emitParticle({x:e,y:t-2*a,vx:(Math.random()-.5)*10*a,vy:-(16+Math.random()*14)*a,size:(5+Math.random()*4)*a,scaleEnd:2,color:"#3c3234",life:.65,gravity:-8*a,drag:.96,kind:"smoke",additive:!1})}playShrineSpark(e,t,a){let n=Math.random()<.35;this.emitParticle({x:e+(Math.random()-.5)*26*a,y:t+(Math.random()-.5)*10*a,vx:(Math.random()-.5)*12*a,vy:-(22+Math.random()*28)*a,size:(n?4+Math.random()*2.2:2.2+Math.random()*2.2)*a,scaleEnd:.25,color:Math.random()<.5?"#6ee7b7":"#fef08a",life:.9+Math.random()*.75,gravity:-8*a,drag:.98,kind:n?"cross_plus":"ember",glowScale:2.7,swayAmp:10*a,swayFreq:2.4+Math.random()*1.4})}clear(){for(let e=0;e<this.particles.length;e++)this.particles[e].active=!1;this.particleCursor=0,this.shockwaves.length=0,this.decals.length=0,this.runes.length=0,this.slashes.length=0,this.cones.length=0,this.dashes.length=0,this.domes.length=0,this.arrows.length=0,this.beams.length=0,this.pillars.length=0,this.helixes.length=0,this.vortexes.length=0,this.bolts.length=0,this.fireballs.length=0,this.starbursts.length=0,this.auroras.length=0,this.sunrays.length=0,this.flashes.length=0,this.speedlines.length=0,this.floats.length=0}update(e){let t=be(e,0,.05);this.time+=t;let a=t*60;for(let n=0;n<this.particles.length;n++){let i=this.particles[n];if(!i.active)continue;if(i.delay>0){i.delay-=t;continue}if(i.life-=t,i.life<=0){i.active=!1;continue}let r=Math.pow(i.drag,a);i.vx*=r,i.vy*=r,i.vy+=i.gravity*t,i.swayAmp>0&&(i.x+=Math.sin(this.time*i.swayFreq+i.phase)*i.swayAmp*t),i.x+=i.vx*t,i.y+=i.vy*t,i.rot+=i.vrot*t,i.kind==="spark"?i.rot=Math.atan2(i.vy,i.vx):i.y>i.floorY&&i.vy>0&&!i.bounced&&(i.y=i.floorY,i.vy=-i.vy*.36,i.vx*=.62,i.vrot*=.55,i.bounced=!0)}this.stepTimed(this.shockwaves,t),this.stepTimed(this.slashes,t),this.stepTimed(this.cones,t),this.stepTimed(this.fireballs,t),this.stepTimed(this.starbursts,t),this.stepTimed(this.pillars,t),this.stepTimed(this.bolts,t),this.stepTimed(this.auroras,t);for(let n=this.decals.length-1;n>=0;n--)this.decals[n].emberLife>0&&(this.decals[n].emberLife=Math.max(0,this.decals[n].emberLife-t));for(let n=this.runes.length-1;n>=0;n--){let i=this.runes[n];if(i.delay>0){i.delay-=t;continue}i.life-=t,i.rot+=i.spin*t,i.life<=0&&this.runes.splice(n,1)}for(let n=this.dashes.length-1;n>=0;n--)this.dashes[n].life-=t,this.dashes[n].life<=0&&this.dashes.splice(n,1);for(let n=this.domes.length-1;n>=0;n--){let i=this.domes[n];i.life-=t,i.rot+=1.45*t,i.life<=0&&this.domes.splice(n,1)}for(let n=this.beams.length-1;n>=0;n--){let i=this.beams[n];i.life-=t,i.phase+=14*t,i.life<=0&&this.beams.splice(n,1)}for(let n=this.helixes.length-1;n>=0;n--){let i=this.helixes[n];i.life-=t,i.phase+=7.2*t,i.life<=0&&this.helixes.splice(n,1)}for(let n=this.vortexes.length-1;n>=0;n--){let i=this.vortexes[n];if(i.delay>0){i.delay-=t;continue}i.life-=t,i.rot+=i.spin*t,i.life<=0&&this.vortexes.splice(n,1)}for(let n=this.sunrays.length-1;n>=0;n--){let i=this.sunrays[n];i.life-=t,i.rot+=i.spin*t,i.life<=0&&this.sunrays.splice(n,1)}for(let n=this.flashes.length-1;n>=0;n--)this.flashes[n].life-=t,this.flashes[n].life<=0&&this.flashes.splice(n,1);for(let n=this.speedlines.length-1;n>=0;n--)this.speedlines[n].life-=t,this.speedlines[n].life<=0&&this.speedlines.splice(n,1);for(let n=this.arrows.length-1;n>=0;n--){let i=this.arrows[n];if(i.delay>0){i.delay-=t;continue}i.life-=t,i.life<=0&&(i.impacted||(i.impacted=!0,this.onArrowImpact(i)),this.arrows.splice(n,1))}for(let n=this.floats.length-1;n>=0;n--){let i=this.floats[n];i.life-=t;let r=be(1-i.life/i.max,0,1),o=(1-Ft(r))*48+8;i.y-=o*t,i.life<=0&&this.floats.splice(n,1)}}stepTimed(e,t){for(let a=e.length-1;a>=0;a--){let n=e[a];if(n.delay>0){n.delay-=t;continue}n.life-=t,n.life<=0&&e.splice(a,1)}}onArrowImpact(e){let t=e.zoom,a=e.x2,n=e.y2;if(e.rain){this.addShockwave({x:a,y:n+3*t,rx0:4*t,rx1:(e.heavy?36:24)*t,color:e.color,width:(e.heavy?3.4:2.2)*t,life:.28,innerGlow:.35}),this.spawnSparkBurst(a,n,e.color,e.heavy?7:4,110,t,{angleCenter:-lo,spread:1.5,gravity:220,sizeMin:1.8,sizeMax:3.2,lifeMin:.16,lifeMax:.3}),Math.random()<.65&&this.spawnSmokePuffs(a,n+2*t,1,24,t,"dust",7,12,.02);return}this.addStarBurst({x:a,y:n,r0:5*t,r1:(e.heavy?38:24)*t,points:6,color:e.heavy?"#fef08a":e.color,life:.16,spin:2,jagged:!1}),this.spawnSmokePuffs(a,n+2*t,e.heavy?4:2,42,t,"dust",8,15,.03),this.spawnSparkBurst(a,n,e.color,e.heavy?12:7,e.heavy?185:135,t,{gravity:160,sizeMin:2,sizeMax:e.heavy?4.4:3.2,lifeMin:.16,lifeMax:.36})}drawDecals(e){if(!(this.decals.length===0&&this.runes.length===0)){for(let t of this.decals){e.save(),e.translate(t.x,t.y),e.rotate(t.rot),e.scale(1,t.ry/Math.max(1,t.rx));let a=e.createRadialGradient(0,0,t.rx*.08,0,0,t.rx*1.32);a.addColorStop(0,`rgba(12, 9, 10, ${(.78*t.alpha).toFixed(3)})`),a.addColorStop(.45,`rgba(24, 18, 16, ${(.62*t.alpha).toFixed(3)})`),a.addColorStop(.76,`rgba(38, 28, 22, ${(.28*t.alpha).toFixed(3)})`),a.addColorStop(1,"rgba(20, 14, 12, 0)"),e.fillStyle=a,e.beginPath(),e.arc(0,0,t.rx*1.32,0,Me),e.fill(),e.fillStyle=`rgba(16, 12, 12, ${(.52*t.alpha).toFixed(3)})`;for(let n of t.tendrils)e.save(),e.rotate(n.angle),e.beginPath(),e.moveTo(0,-t.rx*n.w*.5),e.quadraticCurveTo(t.rx*n.len*.6,-t.rx*n.w*.35,t.rx*n.len,0),e.quadraticCurveTo(t.rx*n.len*.6,t.rx*n.w*.35,0,t.rx*n.w*.5),e.closePath(),e.fill(),e.restore();if(e.restore(),t.emberLife>0){let n=Ft(t.emberLife/t.emberMax),i=.8+.2*Math.sin(this.time*7+t.seed);e.save(),e.translate(t.x,t.y),e.rotate(t.rot),e.globalCompositeOperation="lighter",e.lineCap="round",e.lineJoin="round";for(let r of t.cracks){e.beginPath();for(let o=0;o<r.length;o++)o===0?e.moveTo(r[o].x,r[o].y):e.lineTo(r[o].x,r[o].y);e.strokeStyle=K([251,146,60],n*.55*i),e.lineWidth=3.2,e.stroke(),e.strokeStyle=K([254,240,138],n*.42*i),e.lineWidth=1.2,e.stroke()}e.scale(1,t.ry/Math.max(1,t.rx)),this.drawGlow(e,0,0,t.rx*.72,"#fb923c",n*.3*i,!1),e.restore()}}for(let t of this.runes){if(t.delay>0)continue;let a=be(1-t.life/t.max,0,1),n=be(a/.16,0,1),i=be((1-a)/.28,0,1),r=n*i;if(r<=.01)continue;let o=t.r*(.72+.28*Ft(n))*(1+(1-i)*.08);e.save(),e.translate(t.x,t.y),e.globalCompositeOperation="lighter",e.scale(1,t.ratio),this.drawGlow(e,0,0,o*1.38,t.color,r*.34,!1),e.save(),e.rotate(t.rot),e.strokeStyle=K(t.rgb,r*.85),e.lineWidth=2.4,e.beginPath(),e.arc(0,0,o,0,Me),e.stroke(),e.strokeStyle=K([255,255,255],r*.65),e.lineWidth=1.1,e.beginPath(),e.arc(0,0,o*.88,0,Me),e.stroke(),e.strokeStyle=K(t.rgb,r*.72),e.lineWidth=2;for(let d=0;d<12;d++){let c=d/12*Me,p=d%2===0?o*.79:o*.86;e.beginPath(),e.moveTo(Math.cos(c)*p,Math.sin(c)*p),e.lineTo(Math.cos(c)*o*.99,Math.sin(c)*o*.99),e.stroke()}e.restore(),e.save(),e.rotate(-t.rot*1.35);let l=t.sides;e.strokeStyle=K(t.rgb,r*.78),e.lineWidth=1.8;for(let d=0;d<2;d++){e.beginPath();for(let c=0;c<=3;c++){let p=d*(Math.PI/3)+c/3*Me,m=Math.cos(p)*o*.76,u=Math.sin(p)*o*.76;c===0?e.moveTo(m,u):e.lineTo(m,u)}e.stroke()}e.fillStyle=K([255,255,255],r*.85);for(let d=0;d<l;d++){let c=d/l*Me;e.beginPath(),e.arc(Math.cos(c)*o*.76,Math.sin(c)*o*.76,2.4,0,Me),e.fill()}e.restore(),e.restore()}}}drawBack(e){this.drawSunRays(e),this.drawAuroras(e),this.drawShockwaves(e,!1),this.drawPillars(e,!0),this.drawDomes(e,!1),this.drawHelixes(e,!1),this.drawVortexes(e,!1)}drawFront(e){this.drawShockwaves(e,!0),this.drawPillars(e,!1),this.drawDomes(e,!0),this.drawHelixes(e,!0),this.drawVortexes(e,!0),this.drawDashes(e),this.drawCones(e),this.drawBeams(e),this.drawSlashes(e),this.drawArrows(e),this.drawBolts(e),this.drawFireballs(e),this.drawStarBursts(e),this.drawParticles(e),this.drawFloats(e)}drawScreenOverlay(e,t,a){for(let n of this.flashes){let i=be(1-n.life/n.max,0,1),r=n.alpha*(1-Hc(i));if(!(r<=.004)){if(e.save(),n.additive&&(e.globalCompositeOperation="lighter"),n.vignette){let o=t*.5,l=a*.5,d=Math.hypot(t,a)*.62,c=e.createRadialGradient(o,l,d*.14,o,l,d);c.addColorStop(0,K(n.rgb,r*.42)),c.addColorStop(.6,K(n.rgb,r*.72)),c.addColorStop(1,K(n.rgb,r)),e.fillStyle=c}else e.fillStyle=K(n.rgb,r);e.fillRect(0,0,t,a),e.restore()}}for(let n of this.speedlines){let i=be(1-n.life/n.max,0,1),o=(i<.12?i/.12:1)*(1-gn(i))*be(n.intensity,.1,1.4);if(o<=.01)continue;let l=t*.5,d=a*.5,c=Math.hypot(l,d)*1.15,p=Math.round(42+n.intensity*26),m=Math.floor(this.time*24);e.save(),e.translate(l,d),e.globalCompositeOperation="lighter";for(let u=0;u<p;u++){let h=Math.sin(u*127.1+n.seed+m*19.7)*43758.5453,b=h-Math.floor(h),f=Math.sin(u*269.5+n.seed*.7+m*7.3)*19191.234,g=f-Math.floor(f),v=u/p*Me+(b-.5)*.14,k=c*(.28+g*.24),T=c,I=(1.6+b*4.8)*(.75+n.intensity*.35);e.save(),e.rotate(v);let H=o*(.18+b*.34);n.chromatic&&u%4===0&&(e.fillStyle=K([103,232,249],H*.65),e.beginPath(),e.moveTo(k,-I*.6),e.lineTo(T,-I*1.85),e.lineTo(T,I*.3),e.closePath(),e.fill(),e.fillStyle=K([244,114,182],H*.5),e.beginPath(),e.moveTo(k,I*.6),e.lineTo(T,-I*.3),e.lineTo(T,I*1.85),e.closePath(),e.fill());let C=e.createLinearGradient(k,0,T,0);C.addColorStop(0,K(n.rgb,0)),C.addColorStop(.28,K(n.rgb,H*.55)),C.addColorStop(1,K([255,255,255],H)),e.fillStyle=C,e.beginPath(),e.moveTo(k,0),e.lineTo(T,-I),e.lineTo(T,I),e.closePath(),e.fill(),e.restore()}e.restore()}}drawShockwaves(e,t){for(let a of this.shockwaves){if(a.delay>0||a.frontOnly!==t)continue;let n=be(1-a.life/a.max,0,1),i=Ft(n),r=Ve(a.rx0,a.rx1,i),o=r*a.ratio,l=1-gn(n),d=Math.max(.8,a.width*(1-n*.72));if(e.save(),e.translate(a.x,a.y),a.angle!==0&&e.rotate(a.angle),e.globalCompositeOperation="lighter",e.scale(1,a.ratio),a.innerGlow>.01){let c=Math.max(.5,r-d*3.8),p=e.createRadialGradient(0,0,c,0,0,r+d*1.4);p.addColorStop(0,K(a.rgb,0)),p.addColorStop(.68,K(a.rgb,l*a.innerGlow*.42)),p.addColorStop(.92,K([255,255,255],l*a.innerGlow*.55)),p.addColorStop(1,K(a.rgb,0)),e.fillStyle=p,e.beginPath(),e.arc(0,0,r+d*1.4,0,Me),e.fill()}e.strokeStyle=K(a.rgb,l*.9),e.lineWidth=d,e.beginPath(),e.arc(0,0,r,0,Me),e.stroke(),e.strokeStyle=K([255,255,255],l*.75),e.lineWidth=Math.max(.8,d*.36),e.beginPath(),e.arc(0,0,Math.max(1,r-d*.12),0,Me),e.stroke(),e.restore()}}drawSunRays(e){for(let t of this.sunrays){let a=be(1-t.life/t.max,0,1),n=(a<.1?a/.1:1)*(1-gn(a));if(!(n<=.01)){e.save(),e.translate(t.cx,t.cy),e.rotate(t.rot),e.globalCompositeOperation="lighter";for(let i=0;i<t.rays;i++){let r=i/t.rays*Me,o=i%2===0?.095:.048,l=n*(i%2===0?.24:.14);e.save(),e.rotate(r);let d=e.createLinearGradient(0,0,t.r,0);d.addColorStop(0,K([255,255,255],l*1.4)),d.addColorStop(.28,K(t.rgb,l)),d.addColorStop(.8,K([251,146,60],l*.28)),d.addColorStop(1,K(t.rgb,0)),e.fillStyle=d,e.beginPath(),e.moveTo(0,0),e.lineTo(t.r,-Math.sin(o)*t.r),e.lineTo(t.r,Math.sin(o)*t.r),e.closePath(),e.fill(),e.restore()}this.drawGlow(e,0,0,Math.min(280,t.r*.28),"#fef08a",n*.52,!0),e.restore()}}}drawAuroras(e){for(let t of this.auroras){if(t.delay>0)continue;let a=be(1-t.life/t.max,0,1),n=be(a/.16,0,1)*be((1-a)/.34,0,1);if(n<=.01)continue;let i=t.cx-t.w*.5,r=t.cy+t.yOffset,o=18;e.save(),e.globalCompositeOperation="lighter",e.beginPath();for(let c=0;c<=o;c++){let p=c/o,m=i+p*t.w,u=Math.sin(p*5.2+this.time*t.speed+t.phase)*24,h=r+u-t.h*.45;c===0?e.moveTo(m,h):e.lineTo(m,h)}for(let c=o;c>=0;c--){let p=c/o,m=i+p*t.w,u=Math.sin(p*5.2+this.time*t.speed+t.phase+.6)*20,h=r+u+t.h*.55;e.lineTo(m,h)}e.closePath();let l=e.createLinearGradient(i,r-t.h*.5,i+t.w,r+t.h*.5);l.addColorStop(0,K(t.rgbA,0)),l.addColorStop(.22,K(t.rgbA,n*.24)),l.addColorStop(.5,K(t.rgbB,n*.32)),l.addColorStop(.78,K(t.rgbA,n*.22)),l.addColorStop(1,K(t.rgbB,0)),e.fillStyle=l,e.fill(),e.beginPath();for(let c=0;c<=o;c++){let p=c/o,m=i+p*t.w,u=Math.sin(p*5.2+this.time*t.speed+t.phase+.6)*20,h=r+u+t.h*.36;c===0?e.moveTo(m,h):e.lineTo(m,h)}let d=e.createLinearGradient(i,0,i+t.w,0);d.addColorStop(0,K(t.rgbA,0)),d.addColorStop(.5,K([255,255,255],n*.36)),d.addColorStop(1,K(t.rgbB,0)),e.strokeStyle=d,e.lineWidth=3.2,e.stroke(),e.restore()}}drawPillars(e,t){for(let a of this.pillars){if(a.delay>0||a.soft!==t)continue;let n=be(1-a.life/a.max,0,1),i=be(n/.12,0,1),r=be((1-n)/.42,0,1),o=i*r;if(o<=.01)continue;let l=a.w*(.45+.55*Ft(i))*(.55+.45*r),d=a.y-a.h*(a.rise?Ft(Math.min(1,n*2.2)):1);if(e.save(),e.globalCompositeOperation="lighter",a.soft){let c=[{wMul:1.5,rgb:a.rgb,alpha:.16},{wMul:.95,rgb:a.rgb,alpha:.28},{wMul:.44,rgb:[255,255,255],alpha:.34}];for(let p of c){let m=l*p.wMul*.5,u=e.createLinearGradient(0,d,0,a.y+8);u.addColorStop(0,K(p.rgb,0)),u.addColorStop(.35,K(p.rgb,o*p.alpha*.62)),u.addColorStop(.84,K(p.rgb,o*p.alpha)),u.addColorStop(1,K(p.rgb,0)),e.fillStyle=u,e.fillRect(a.x-m,d,m*2,a.y+8-d)}}else{let c=e.createLinearGradient(a.x-l*.9,0,a.x+l*.9,0);c.addColorStop(0,K(a.rgb,0)),c.addColorStop(.28,K(a.rgb,o*.34)),c.addColorStop(.5,K([255,255,255],o*.72)),c.addColorStop(.72,K(a.rgb,o*.34)),c.addColorStop(1,K(a.rgb,0)),e.fillStyle=c,e.fillRect(a.x-l*.9,d,l*1.8,a.y+8-d);for(let u=0;u<3;u++){let h=(n*1.8+u*.33)%1,b=Ve(a.y,d+a.h*.1,h);e.fillStyle=K([255,255,255],o*(1-h)*.42),e.fillRect(a.x-l*.42,b,l*.84,8)}let p=l*(a.big?.36:.26),m=e.createLinearGradient(0,d,0,a.y+10);m.addColorStop(0,K([255,255,255],0)),m.addColorStop(.18,K([255,255,255],o*.85)),m.addColorStop(.9,K([255,255,255],o*.9)),m.addColorStop(1,K(a.rgb,0)),e.fillStyle=m,e.fillRect(a.x-p*.5,d,p,a.y+10-d)}this.drawGlow(e,a.x,a.y+4,l*1.35,a.color,o*(a.soft?.46:.88),!a.soft),a.soft||this.drawStarFlare(e,a.x,a.y+2,l*1.15,a.color,o*.82,n*.8),e.restore()}}drawDomes(e,t){for(let a of this.domes){let n=be(1-a.life/a.max,0,1),i=Ql(be(n/.26,0,1)),o=be((1-n)/.3,0,1)*be(n/.08,0,1);if(o<=.01)continue;let l=a.h*Math.max(.15,i),d=be(n*1.7%1,0,1),c=a.y+4*a.zoom-d*l;if(e.save(),e.globalCompositeOperation="lighter",!t){let b=e.createRadialGradient(a.x,a.y-l*.35,a.r*.1,a.x,a.y-l*.35,a.r*1.15);b.addColorStop(0,K([125,211,252],o*.18)),b.addColorStop(.65,K([253,224,71],o*.12)),b.addColorStop(1,K([125,211,252],0)),e.fillStyle=b,e.beginPath(),e.ellipse(a.x,a.y+4*a.zoom,a.r,l,0,Math.PI,Me),e.closePath(),e.fill()}let p=t?0:Math.PI,m=t?Math.PI:Me,u=6;for(let b=0;b<3;b++){let f=b/2,g=a.y+4*a.zoom-f*l*.88,v=a.r*(1-f*.28),k=v*.42,T=b===1;e.strokeStyle=K(T?[254,240,138]:[125,211,252],o*(t?.88:.45)),e.lineWidth=(t?2.4:1.5)*a.zoom,e.beginPath();for(let I=0;I<=u;I++){let H=a.rot+I/u*Me,C=Math.sin(H),y=t?C>=-.08:C<=.08,$=a.x+Math.cos(H)*v,D=g+C*k;I===0?e.moveTo($,D):y?e.lineTo($,D):e.moveTo($,D)}if(e.stroke(),b<2){let I=(b+1)/2,H=a.y+4*a.zoom-I*l*.88,C=a.r*(1-I*.28),y=C*.42;e.strokeStyle=K([125,211,252],o*(t?.56:.24)),e.lineWidth=1.4*a.zoom;for(let $=0;$<u;$++){let D=a.rot+$/u*Me,j=a.rot+($+.5)/u*Me;Math.sin(D)>=0===t&&(e.beginPath(),e.moveTo(a.x+Math.cos(D)*v,g+Math.sin(D)*k),e.lineTo(a.x+Math.cos(j)*C,H+Math.sin(j)*y),e.stroke())}}}let h=a.r*(1-d*.28);e.strokeStyle=K([254,240,138],o*(1-d)*(t?.92:.45)),e.lineWidth=(t?3.2:1.8)*a.zoom,e.beginPath(),e.ellipse(a.x,c,h,h*.42,0,p,m),e.stroke(),t&&this.drawStarFlare(e,a.x,a.y-l*.86,22*a.zoom,"#fef08a",o*.72,a.rot),e.restore()}}drawHelixes(e,t){for(let a of this.helixes){let n=be(1-a.life/a.max,0,1),i=be(n/.14,0,1)*be((1-n)/.3,0,1);if(i<=.01)continue;let r=28;e.save(),e.globalCompositeOperation="lighter",e.lineCap="round";for(let o=0;o<2;o++){let l=o*Math.PI,d=o===0?a.rgb:[254,240,138];for(let c=0;c<r;c++){let p=c/r,m=(c+1)/r,u=a.phase+l+p*Me*2.1,h=a.phase+l+m*Me*2.1;if(Math.sin((u+h)*.5)>=0!==t)continue;let f=be(n*1.45,0,1);if(p>f)continue;let g=be((p+m)*.5/Math.max(.01,f),0,1),v=Math.sin(g*Math.PI);if(v<=.02)continue;let k=a.x+Math.cos(u)*a.r*(1-p*.2),T=a.y+4*a.zoom+Math.sin(u)*a.r*.36-p*a.h,I=a.x+Math.cos(h)*a.r*(1-m*.2),H=a.y+4*a.zoom+Math.sin(h)*a.r*.36-m*a.h;e.strokeStyle=K(d,i*v*(t?.85:.4)),e.lineWidth=Math.max(.8,(t?4.8:3.2)*v*a.zoom),e.beginPath(),e.moveTo(k,T),e.lineTo(I,H),e.stroke(),t&&(e.strokeStyle=K([255,255,255],i*v*.72),e.lineWidth=Math.max(.8,1.8*v*a.zoom),e.stroke())}}e.restore()}}drawVortexes(e,t){for(let a of this.vortexes){if(a.delay>0)continue;let n=be(1-a.life/a.max,0,1),i=be(n/.14,0,1)*be((1-n)/.34,0,1);if(i<=.01)continue;let r=.7+.55*Ft(n);e.save(),e.globalCompositeOperation="lighter",e.lineCap="round";let o=a.ribbons;for(let l=0;l<o;l++){let d=l/Math.max(1,o-1),c=a.y+4*a.zoom-d*a.h*(.75+n*.35),p=Ve(a.rBottom,a.rTop,d)*r,m=p*.4,u=a.rot+l*1.45,h=1.9+d*.85,b=14;for(let f=0;f<b;f++){let g=f/b,v=(f+1)/b,k=u+g*h,T=u+v*h;if(Math.sin((k+T)*.5)>=0!==t)continue;let H=Math.sin((g+v)*.5*Math.PI);if(H<=.02)continue;let C=a.x+Math.cos(k)*p,y=c+Math.sin(k)*m,$=a.x+Math.cos(T)*p,D=c+Math.sin(T)*m;e.strokeStyle=K(a.rgb,i*H*(t?.72:.34)),e.lineWidth=Math.max(.8,(t?6.5:4.2)*H*a.zoom),e.beginPath(),e.moveTo(C,y),e.lineTo($,D),e.stroke(),e.strokeStyle=K([255,255,255],i*H*(t?.78:.35)),e.lineWidth=Math.max(.8,(t?2.2:1.4)*H*a.zoom),e.stroke()}}e.restore()}}drawDashes(e){for(let t of this.dashes){let a=be(1-t.life/t.max,0,1),n=1-Ft(a);if(n<=.01)continue;let i=t.x2-t.x1,r=t.y2-t.y1,o=Math.hypot(i,r)||1,l=-r/o,d=i/o,c=24*t.zoom*(.4+.6*n);e.save(),e.globalCompositeOperation="lighter";let p=e.createLinearGradient(t.x1,t.y1,t.x2,t.y2);p.addColorStop(0,K(t.rgb,0)),p.addColorStop(.55,K(t.rgb,n*.56)),p.addColorStop(1,K([255,255,255],n*.92)),e.fillStyle=p,e.beginPath(),e.moveTo(t.x1,t.y1),e.lineTo(t.x2+l*c*.5,t.y2+d*c*.5),e.lineTo(t.x2-l*c*.5,t.y2-d*c*.5),e.closePath(),e.fill(),e.strokeStyle=K([255,255,255],n*.85),e.lineWidth=Math.max(1,3.8*t.zoom*n),e.lineCap="round",e.beginPath(),e.moveTo(Ve(t.x1,t.x2,.25),Ve(t.y1,t.y2,.25)),e.lineTo(t.x2,t.y2),e.stroke();for(let m of t.orbs){let u=Ve(t.x1,t.x2,m.t)+l*m.off*(.6+a*.8),h=Ve(t.y1,t.y2,m.t)+d*m.off*(.6+a*.8)-a*18*t.zoom,b=.75+.25*Math.sin(this.time*16+m.phase);this.drawGlow(e,u,h,m.r*2.4*n*b,"#fde047",n*.88,!0)}e.restore()}}drawCones(e){for(let t of this.cones){if(t.delay>0)continue;let a=be(1-t.life/t.max,0,1),n=Ft(a),i=Ve(t.r0,t.r1,n),r=1-gn(a),o=Math.atan2(t.dirY,t.dirX),l=t.spread*.5;e.save(),e.translate(t.x,t.y),e.globalCompositeOperation="lighter",e.lineCap="round",e.strokeStyle=K(t.rgb,r*.88),e.lineWidth=Math.max(1.2,9*(1-a*.65)),e.beginPath(),e.arc(0,0,i,o-l,o+l),e.stroke(),e.strokeStyle=K([255,255,255],r*.9),e.lineWidth=Math.max(.8,3.2*(1-a*.65)),e.beginPath(),e.arc(0,0,i,o-l*.85,o+l*.85),e.stroke(),e.restore()}}drawBeams(e){for(let t of this.beams){let a=be(1-t.life/t.max,0,1),n=be(a/.1,0,1),i=be((1-a)/.45,0,1),r=n*i;if(r<=.01)continue;let o=t.x2-t.x1,l=t.y2-t.y1,d=Math.hypot(o,l)||1,c=-l/d,p=o/d,m=.86+.14*Math.sin(t.phase*2.2),u=t.width*(.4+.6*i)*m;e.save(),e.globalCompositeOperation="lighter",e.lineCap="round",e.strokeStyle=K([251,146,60],r*.36),e.lineWidth=u*2.4,e.beginPath(),e.moveTo(t.x1,t.y1),e.lineTo(t.x2,t.y2),e.stroke(),e.strokeStyle=K(t.rgb,r*.82),e.lineWidth=u,e.stroke(),e.strokeStyle=K([255,255,255],r*.96),e.lineWidth=Math.max(1.5,u*.38),e.stroke();let h=24;for(let b=0;b<2;b++){e.beginPath();for(let f=0;f<=h;f++){let g=f/h,v=Math.sin(g*Math.PI),k=Math.sin(g*14-t.phase+b*Math.PI)*u*.95*(.35+.65*v),T=Ve(t.x1,t.x2,g)+c*k,I=Ve(t.y1,t.y2,g)+p*k;f===0?e.moveTo(T,I):e.lineTo(T,I)}e.strokeStyle=K(b===0?[254,240,138]:[255,255,255],r*.72),e.lineWidth=Math.max(1,2.4*t.zoom*i),e.stroke()}this.drawStarFlare(e,t.x1,t.y1,34*t.zoom*(.6+.4*i),"#fef08a",r*.92,t.phase*.14),this.drawGlow(e,t.x2,t.y2,56*t.zoom*m,"#fde047",r*.88,!0),this.drawStarFlare(e,t.x2,t.y2,62*t.zoom*m,"#fef08a",r,-t.phase*.18),e.restore()}}drawSlashes(e){for(let t of this.slashes){if(t.delay>0)continue;let a=be(1-t.life/t.max,0,1),n=1-Ft(a);if(n<=.01)continue;let i=(r,o,l,d)=>{let p=t.claw?-lo:t.angle,m=p-t.sweep*.5,u=p+t.sweep*(.28+.22*$c(Math.min(1,a*2.2))),h=[],b=[],f=t.claw?r*t.curve*.78:0;for(let g=0;g<=16;g++){let v=g/16,k=Ve(m,u,v),T=Math.pow(Math.sin(v*Math.PI),t.claw?.55:.72),I=o*T*(1-a*.45),H=r,C=r*t.curve,y=Math.cos(k)*H,$=Math.sin(k)*C+f,D=Math.cos(k),j=Math.sin(k)*(1/Math.max(.2,t.curve)),B=Math.hypot(D,j)||1;h.push({x:y+D/B*I*.65,y:$+j/B*I*.65}),b.push({x:y-D/B*I*.35,y:$-j/B*I*.35})}e.beginPath();for(let g=0;g<h.length;g++)g===0?e.moveTo(h[g].x,h[g].y):e.lineTo(h[g].x,h[g].y);for(let g=b.length-1;g>=0;g--)e.lineTo(b[g].x,b[g].y);e.closePath(),e.fillStyle=K(l,d),e.fill()};if(e.save(),e.translate(t.x,t.y),t.claw&&e.rotate(t.angle),e.globalCompositeOperation="lighter",i(t.r,t.width*1.15,t.rgb,n*.85),i(t.r*1.02,t.width*.42,[255,255,255],n*.96),t.double&&i(t.r*.78,t.width*.64,co(t.rgb,[255,255,255],.4),n*.66),t.claw){let r=-lo+t.sweep*.42;this.drawGlow(e,Math.cos(r)*t.r,Math.sin(r)*t.r*t.curve+t.r*t.curve*.78,t.width*2.1,"#fb923c",n*.56,!0)}e.restore()}}drawArrows(e){let t=(a,n)=>{let i=(a.x1+a.x2)*.5,r=(a.y1+a.y2)*.5-a.arc,o=1-n;return{x:o*o*a.x1+2*o*n*i+n*n*a.x2,y:o*o*a.y1+2*o*n*r+n*n*a.y2}};for(let a of this.arrows){if(a.delay>0)continue;let n=be(1-a.life/a.max,0,1),i=t(a,n),r=t(a,Math.max(0,n-.04)),o=Math.atan2(i.y-r.y,i.x-r.x),l=a.zoom;e.save(),e.globalCompositeOperation="lighter",e.lineCap="round";let d=Math.max(0,n-(a.rain?.48:.34)),c=10;for(let b=0;b<c;b++){let f=b/c,g=(b+1)/c,v=t(a,Ve(d,n,f)),k=t(a,Ve(d,n,g)),T=g*(a.heavy?.85:.68);e.strokeStyle=K(a.rgb,T),e.lineWidth=Math.max(.8,(a.heavy?7.5:4.2)*g*l),e.beginPath(),e.moveTo(v.x,v.y),e.lineTo(k.x,k.y),e.stroke(),e.strokeStyle=K([255,255,255],T*.8),e.lineWidth=Math.max(.6,(a.heavy?2.6:1.5)*g*l),e.stroke()}e.translate(i.x,i.y),e.rotate(o),e.globalCompositeOperation="source-over";let p=(a.heavy?32:24)*l,m=(a.heavy?2.8:1.9)*l;e.strokeStyle="#1c1512",e.lineWidth=m+1.4,e.beginPath(),e.moveTo(-p*.62,0),e.lineTo(p*.38,0),e.stroke(),e.strokeStyle=a.heavy?"#fde68a":"#d6b286",e.lineWidth=m,e.beginPath(),e.moveTo(-p*.62,0),e.lineTo(p*.38,0),e.stroke();let u=8.5*l,h=(a.heavy?5.6:4.2)*l;e.fillStyle=a.heavy?"#fef08a":"#f8f4ea",e.beginPath(),e.moveTo(-p*.64,0),e.lineTo(-p*.64-u*.4,-h),e.lineTo(-p*.64+u*.6,-h*.25),e.lineTo(-p*.64+u*.45,0),e.closePath(),e.fill(),e.beginPath(),e.moveTo(-p*.64,0),e.lineTo(-p*.64-u*.4,h),e.lineTo(-p*.64+u*.6,h*.25),e.lineTo(-p*.64+u*.45,0),e.closePath(),e.fill(),e.fillStyle="#f8fafc",e.beginPath(),e.moveTo(p*.56,0),e.lineTo(p*.22,-4.4*l),e.lineTo(p*.28,0),e.lineTo(p*.22,4.4*l),e.closePath(),e.fill(),e.globalCompositeOperation="lighter",this.drawGlow(e,p*.46,0,(a.heavy?18:11)*l,a.color,.9,!0),e.restore()}}drawBolts(e){for(let t of this.bolts){if(t.delay>0)continue;let a=be(1-t.life/t.max,0,1),n=a<.16?1:a<.28?.42:a<.42?.92:Math.pow(1-(a-.42)/.58,1.5);if(n<=.02)continue;e.save(),e.globalCompositeOperation="lighter",e.lineCap="round",e.lineJoin="round";let i=[{scale:18*t.zoom,rgb:[99,102,241],alpha:.34*n},{scale:8.5*t.zoom,rgb:t.rgb,alpha:.72*n},{scale:3.1*t.zoom,rgb:[255,255,255],alpha:.98*n}];for(let r of i)for(let o of t.branches)if(!(o.pts.length<2)){e.strokeStyle=K(r.rgb,r.alpha*o.alpha),e.lineWidth=Math.max(.8,r.scale*o.width),e.beginPath();for(let l=0;l<o.pts.length;l++){let d=o.pts[l];l===0?e.moveTo(d.x,d.y):e.lineTo(d.x,d.y)}e.stroke()}this.drawGlow(e,t.x,t.y,76*t.zoom*(.7+.3*n),"#93c5fd",n*.92,!0),this.drawStarFlare(e,t.x,t.y-2*t.zoom,68*t.zoom*n,"#c7d2fe",n,a*.5),e.restore()}}drawFireballs(e){for(let t of this.fireballs){if(t.delay>0)continue;let a=be(1-t.life/t.max,0,1),n=Ve(t.r0,t.r1,Ft(a)),i=1-gn(a);if(i<=.01)continue;let r=t.y+t.driftY*a;e.save(),e.globalCompositeOperation="lighter",this.drawGlow(e,t.x,r,n,t.color,i*.92,t.hotCore),t.hotCore&&a<.45&&this.drawGlow(e,t.x,r,n*.52,"#ffffff",(1-a/.45)*.78,!0),e.restore()}}drawStarBursts(e){for(let t of this.starbursts){if(t.delay>0)continue;let a=be(1-t.life/t.max,0,1),n=Ve(t.r0,t.r1,Ft(a)),i=n*(t.jagged?.36:.24),r=1-Ft(a);if(r<=.01)continue;e.save(),e.translate(t.x,t.y),e.rotate(t.rot+t.spin*a),e.globalCompositeOperation="lighter",this.drawGlow(e,0,0,n*.92,t.color,r*.65,!0);let o=t.points*2;e.beginPath();for(let l=0;l<o;l++){let d=l/o*Me,c=t.jagged&&l%2===0?.8+.32*Math.sin(l*4.3+t.rot):1,p=(l%2===0?n:i)*c,m=Math.cos(d)*p,u=Math.sin(d)*p;l===0?e.moveTo(m,u):e.lineTo(m,u)}e.closePath(),e.fillStyle=K(t.rgb,r*.86),e.fill(),e.strokeStyle=K([255,255,255],r*.95),e.lineWidth=2,e.stroke(),e.restore()}}drawParticles(e){for(let t=0;t<this.particles.length;t++){let a=this.particles[t];!a.active||a.delay>0||a.additive||this.drawSingleParticle(e,a)}e.save(),e.globalCompositeOperation="lighter";for(let t=0;t<this.particles.length;t++){let a=this.particles[t];!a.active||a.delay>0||!a.additive||this.drawSingleParticle(e,a)}e.restore()}drawSingleParticle(e,t){let a=be(1-t.life/t.max,0,1),n=t.kind==="smoke"?be(a/.16,0,1)*(1-gn(a)):1-gn(a);if(n<=.01)return;let i=t.size*Ve(1,t.scaleEnd,a);switch(t.kind){case"spark":{let r=Math.hypot(t.vx,t.vy),o=be(r*.048,i*1.4,i*5.8);this.drawGlow(e,t.x,t.y,i*t.glowScale,t.color,n*.64,!0),e.save(),e.translate(t.x,t.y),e.rotate(t.rot),e.strokeStyle=K(t.rgb,n*.92),e.lineWidth=Math.max(1,i*.7),e.lineCap="round",e.beginPath(),e.moveTo(-o*.75,0),e.lineTo(o*.45,0),e.stroke(),e.strokeStyle=K([255,255,255],n),e.lineWidth=Math.max(.7,i*.32),e.stroke(),e.restore();break}case"ember":{let r=.72+.28*Math.sin(this.time*22+t.phase);this.drawGlow(e,t.x,t.y,i*t.glowScale,t.color,n*r*.88,!0);break}case"smoke":{let r=t.rgb[0]>140?"dust":t.rgb[0]>70?"warm":"dark",o=this.sprites.getSmokeSprite(r);e.save(),e.translate(t.x,t.y),e.rotate(t.rot),e.globalAlpha=n*(r==="dust"?.56:.68),e.drawImage(o,-i,-i,i*2,i*2),e.restore();break}case"feather":{let r=Math.cos(t.rot*1.5+t.phase),o=.28+Math.abs(r)*.72;e.save(),e.translate(t.x,t.y),e.rotate(t.rot),e.scale(1,o),e.globalAlpha=n*.94,e.fillStyle=t.color,e.beginPath(),e.moveTo(-i*1.25,0),e.quadraticCurveTo(-i*.2,-i*.62,i*1.15,-i*.14),e.quadraticCurveTo(i*.35,i*.52,-i*1.25,0),e.closePath(),e.fill(),e.strokeStyle="rgba(255,255,255,0.68)",e.lineWidth=Math.max(.6,i*.12),e.beginPath(),e.moveTo(-i*1.35,.05*i),e.lineTo(i*.98,-i*.08),e.stroke(),e.restore();break}case"petal":{let r=.32+Math.abs(Math.sin(t.rot*1.4+t.phase))*.68;this.drawGlow(e,t.x,t.y,i*1.9,t.color,n*.35,!1),e.save(),e.translate(t.x,t.y),e.rotate(t.rot),e.scale(1,r),e.fillStyle=K(t.rgb,n*.85),e.beginPath(),e.moveTo(-i*.8,0),e.quadraticCurveTo(0,-i*.92,i*.9,0),e.quadraticCurveTo(0,i*.72,-i*.8,0),e.closePath(),e.fill(),e.restore();break}case"ring_spark":{this.drawGlow(e,t.x,t.y,i*2.5,t.color,n*.7,!0),e.save(),e.translate(t.x,t.y),e.rotate(t.rot),e.fillStyle=K([255,255,255],n*.94),e.beginPath(),e.moveTo(0,-i*1.2),e.lineTo(i*.62,0),e.lineTo(0,i*1.2),e.lineTo(-i*.62,0),e.closePath(),e.fill(),e.restore();break}case"wood_splinter":{e.save(),e.translate(t.x,t.y),e.rotate(t.rot),e.globalAlpha=n,e.fillStyle=t.color,e.strokeStyle="#3b2412",e.lineWidth=1,e.beginPath(),e.moveTo(-i*1.1,-i*.28),e.lineTo(i*1.05,-i*.12),e.lineTo(i*.72,i*.3),e.lineTo(-i*.95,i*.24),e.closePath(),e.fill(),e.stroke(),e.restore();break}case"lightning_mote":{let r=.55+.45*Math.sin(this.time*40+t.phase);this.drawGlow(e,t.x,t.y,i*2.6,t.color,n*r*.85,!0),e.save(),e.translate(t.x,t.y),e.rotate(t.rot+Math.floor(this.time*24)*.8),e.strokeStyle=K([255,255,255],n*r),e.lineWidth=Math.max(1,i*.34),e.beginPath(),e.moveTo(-i*1.3,-i*.3),e.lineTo(-i*.2,i*.4),e.lineTo(i*.35,-i*.35),e.lineTo(i*1.25,i*.25),e.stroke(),e.restore();break}case"cross_plus":{this.drawGlow(e,t.x,t.y,i*2.5,t.color,n*.65,!0),e.save(),e.translate(t.x,t.y);let r=i*.92,o=Math.max(1.2,i*.34);e.fillStyle=K(t.rgb,n*.92),e.fillRect(-o*.5,-r,o,r*2),e.fillRect(-r,-o*.5,r*2,o),e.fillStyle=K([255,255,255],n*.92),e.fillRect(-o*.26,-r*.8,o*.52,r*1.6),e.fillRect(-r*.8,-o*.26,r*1.6,o*.52),e.restore();break}}}drawFloats(e){if(this.floats.length!==0){e.save(),e.textAlign="center",e.textBaseline="middle";for(let t of this.floats){let a=be(1-t.life/t.max,0,1),n=a<.16?Ve(.35,1.24,Ql(a/.16)):a<.28?Ve(1.24,1,(a-.16)/.12):1,i=a>.68?1-(a-.68)/.32:1;if(!(i<=.01)){if(e.save(),e.translate(t.x,t.y),e.scale(n,n),e.globalAlpha=i,t.glow){e.save(),e.globalCompositeOperation="lighter";let r=Math.max(46,t.text.length*t.size*.52);this.drawGlow(e,0,0,r,t.color,.42*i,!1),e.restore()}if(e.font=`900 ${Math.round(t.size)}px Inter, system-ui, sans-serif`,e.lineJoin="round",e.miterLimit=2,e.fillStyle="rgba(8, 6, 14, 0.72)",e.fillText(t.text,0,2.5),e.strokeStyle="#0c0a14",e.lineWidth=Math.max(4.5,t.size*.24),e.strokeText(t.text,0,0),e.fillStyle=t.color,e.fillText(t.text,0,0),t.sub){e.font="800 10.5px Inter, system-ui, sans-serif";let r=7,o=16,d=e.measureText(t.sub).width+r*2,c=t.size*.58;Dc(e,-d*.5,c-o*.5,d,o,5),e.fillStyle="rgba(12, 10, 20, 0.88)",e.fill(),e.strokeStyle=K(t.rgb,.82),e.lineWidth=1.25,e.stroke(),e.fillStyle="#fef9c3",e.fillText(t.sub,0,c+.5)}e.restore()}}e.restore()}}};var Es=1.7777777777777777;function Ms(s,e,t,a){let n=s*e.dzV,i=e.elevOffsets?.[s]??0,r=t!==void 0&&a!==void 0?e.tileHeightOffsets?.[`${Math.round(t)},${Math.round(a)}`]??0:0;return n+i+r}function Jl(s){return s.imageAspect>0&&Number.isFinite(s.imageAspect)?s.imageAspect:Es}function Ht(s,e,t,a){let n=Jl(s),r=(s.fitMode??"cover")==="contain"?Math.min(a,t/n):Math.max(t/n,a),o=s.floorScale??1,l=r*n*o*e.zoom,d=r*o*e.zoom,c=(s.floorOffsetX??0)*t,p=(s.floorOffsetY??0)*a;return{x:(t-l)/2+c+e.panX,y:(a-d)/2+p+e.panY,w:l,h:d}}function Cs(s,e,t){if(e<=0||t<=0)return 1;let a=Jl(s),i=(s.fitMode??"cover")==="contain"?Math.min(t,e/a):Math.max(e/a,t),r=s.floorScale??1,o=i*a*r,l=i*r;return o<=0||l<=0?1:Math.max(e/o,t/l)}function Gn(s,e,t,a,n=2.4){if(t<=0||a<=0)return;let i=Cs(s,t,a),r=Math.max(i,n);e.zoom=Math.max(i,Math.min(r,e.zoom));let o=Ht(s,e,t,a),l=(s.floorOffsetX??0)*t,d=(s.floorOffsetY??0)*a;if(o.w<=t)e.panX=-l;else{let c=(t-o.w)/2-l,p=(o.w-t)/2-l;e.panX=Math.max(c,Math.min(p,e.panX))}if(o.h<=a)e.panY=-d;else{let c=(a-o.h)/2-d,p=(o.h-a)/2-d;e.panY=Math.max(c,Math.min(p,e.panY))}}function $t(s,e,t,a,n,i=!0,r){let o=a.originU+s*a.vxU+e*a.vyU,l=r!==void 0?t*a.dzV+r:i?Ms(t,a,s,e):Ms(t,a),d=a.originV+s*a.vxV+e*a.vyV+l,c=a.vxU*n.w,p=a.vxV*n.h,m=a.vyU*n.w,u=a.vyV*n.h,h=Math.abs(c-m),b=Math.abs(p+u),f=Math.abs(a.dzV*n.h);return{sx:n.x+o*n.w,sy:n.y+d*n.h,tw:h,th:b,eh:f}}function ja(s,e,t,a,n,i){let r=i!==void 0?t*a.dzV+i:Ms(t,a,s,e),o=(l,d)=>{let c=a.originU+l*a.vxU+d*a.vyU,p=a.originV+l*a.vxV+d*a.vyV+r;return{x:n.x+c*n.w,y:n.y+p*n.h}};return[o(s-.5,e-.5),o(s+.5,e-.5),o(s+.5,e+.5),o(s-.5,e+.5)]}function ed(s,e,t){let a=0,n=0;for(let i=0;i<4;i++){let r=t[i],o=t[(i+1)%4],l=(o.x-r.x)*(e-r.y)-(o.y-r.y)*(s-r.x);l>=0&&a++,l<=0&&n++}return a===4||n===4}function uo(s,e,t,a,n,i){for(let r=(t-1)*2;r>=0;r--)for(let o=t-1;o>=0;o--){let l=r-o;if(l<0||l>=t)continue;let d=i(o,l);if(d<0)continue;let c=ja(o,l,d,a,n);if(ed(s,e,c))return{x:o,y:l}}return null}function td(s,e,t,a,n,i){let r=new Map;for(let o of i){let l=o.x+o.y,d=r.get(l);d||(d=[],r.set(l,d)),d.push(o)}for(let o=(t-1)*2;o>=0;o--){let l=r.get(o);if(l){l.sort((d,c)=>c.score-d.score);for(let d of l){let c=ja(d.x,d.y,d.elev,a,n,d.offsetZ);if(ed(s,e,c))return d.layerId?{x:d.x,y:d.y,layerId:d.layerId}:{x:d.x,y:d.y}}}}return null}function Is(s,e,t,a){let n=t-1;switch(a){case 0:return{x:s,y:e};case 1:return{x:n-e,y:s};case 2:return{x:n-s,y:n-e};case 3:return{x:e,y:n-s}}}function qc(s,e,t,a){let n=t-1;switch(a){case 0:return{x:s,y:e};case 1:return{x:e,y:n-s};case 2:return{x:n-s,y:n-e};case 3:return{x:n-e,y:s}}}function ad(s,e){let t=["N","E","S","W"],a=(t.indexOf(s)+e)%4,n=t[a];return n==="E"||n==="N"}function dt(s,e,t,a,n,i,r){let o=Is(s,e,a,n.rotation),l=n.tileW*n.zoom,d=n.tileH*n.zoom,c=n.elevH*n.zoom,p=i/2+n.panX,m=r/2+n.panY-a*d*.36;return{sx:p+(o.x-o.y)*(l/2),sy:m+(o.x+o.y)*(d/2)-t*c,tw:l,th:d,eh:c}}function mi(s,e,t,a,n,i,r){for(let o=(t-1)*2;o>=0;o--)for(let l=0;l<t;l++){let d=o-l;if(d<0||d>=t)continue;let c=qc(l,d,t,a.rotation),p=r(c.x,c.y);if(p<0)continue;let m=dt(c.x,c.y,p,t,a,n,i);if(Math.abs(s-m.sx)/(m.tw/2)+Math.abs(e-m.sy)/(m.th/2)<=1.02)return c}return null}function nd(s,e){let t=["N","E","S","W"];switch(t[(t.indexOf(s)+e)%4]){case"E":return{dx:.72,dy:.36};case"S":return{dx:-.72,dy:.36};case"W":return{dx:-.72,dy:-.36};case"N":return{dx:.72,dy:-.36}}}var id={morning:{skyOverlay:"rgba(255, 240, 206, 0.04)",rayStart:"rgba(255, 238, 186, 0.16)",rayMid:"rgba(255, 232, 168, 0.05)",leftTint:["rgba(255, 240, 200, 0.16)","rgba(62, 52, 42, 0.24)"],rightTint:["rgba(44, 54, 78, 0.34)","rgba(28, 34, 52, 0.56)"],warmTop:"rgba(255, 244, 208, 0.04)",mistTint:"rgba(248, 246, 238, 0.36)",vigColor:"rgba(18, 24, 38, 0.30)",dustColor:"#fff0be"},breezy:{skyOverlay:"rgba(84, 128, 178, 0.22)",rayStart:"rgba(216, 238, 255, 0.13)",rayMid:"rgba(180, 214, 245, 0.04)",leftTint:["rgba(214, 236, 255, 0.12)","rgba(42, 58, 82, 0.28)"],rightTint:["rgba(28, 46, 74, 0.42)","rgba(18, 28, 48, 0.62)"],warmTop:"rgba(206, 230, 250, 0.03)",mistTint:"rgba(224, 238, 248, 0.38)",vigColor:"rgba(14, 24, 42, 0.38)",dustColor:"#dceeff"},sunset:{skyOverlay:"rgba(226, 114, 78, 0.24)",rayStart:"rgba(255, 196, 116, 0.24)",rayMid:"rgba(246, 134, 96, 0.08)",leftTint:["rgba(255, 198, 132, 0.22)","rgba(88, 46, 56, 0.28)"],rightTint:["rgba(68, 42, 76, 0.42)","rgba(34, 22, 48, 0.64)"],warmTop:"rgba(255, 192, 132, 0.06)",mistTint:"rgba(255, 220, 196, 0.34)",vigColor:"rgba(30, 16, 36, 0.42)",dustColor:"#ffd99e"}},hi=class hi{constructor(e,t){S(this,"canvas");S(this,"ctx");S(this,"bank");S(this,"dpr",1);S(this,"width",1280);S(this,"height",720);S(this,"gridSize",14);S(this,"lastPaintedCfg",null);S(this,"cam",{zoom:1,panX:0,panY:18,rotation:0,tileW:64,tileH:32,elevH:18});S(this,"visuals",new Map);S(this,"vfx",new po);S(this,"animator",new so);S(this,"atmosphere",new oo);S(this,"ambientSparkAcc",0);S(this,"lastCasterId",null);S(this,"lastCasterSkillId",null);S(this,"camFxZoom",0);S(this,"camFxX",0);S(this,"camFxY",0);S(this,"speedScale",1);S(this,"shakeT",0);S(this,"shakeMag",0);S(this,"hitstopT",0);S(this,"cachedStageRef",null);S(this,"cachedElevMapRef",null);S(this,"cachedStageTiles",[]);S(this,"cachedStageBuckets",new Map);S(this,"cachedReachSig","");S(this,"cachedReachNodes",[]);S(this,"cachedMoveSet",new Set);S(this,"cachedSkillTilesSig","");S(this,"cachedAtkSet",new Set);S(this,"lastHoverPreviewKey","");S(this,"cachedHoverPreview",null);S(this,"cachedPreviewAffectedKeys",new Set);this.canvas=e;let a=e.getContext("2d");if(!a)throw new Error("Canvas 2D unavailable");this.ctx=a,this.bank=t,this.resize()}setSpeedScale(e){this.speedScale=Math.max(.5,Math.min(3,e))}triggerCameraPulse(e,t,a){this.camFxZoom=Math.max(this.camFxZoom,a);let n=Math.min(48,this.camFxZoom*this.width*.4),i=Math.min(34,this.camFxZoom*this.height*.36),r=e-this.width/2,o=t-this.height/2;this.camFxX=Math.max(-n,Math.min(n,-r*.14)),this.camFxY=Math.max(-i,Math.min(i,-o*.12))}playUltimateVFX(e,t,a){let n=e.state.units.find(o=>o.id===t),i=n?this.projectRef(e,{x:n.x,y:n.y,layerId:n.layerId}):{sx:this.width/2,sy:this.height/2,tw:64,th:32,eh:18},r=a==="tempestade_plumas"||a==="furia_fauna"?"feathers":a==="halito_sol"?"sunbreath":"aurora";this.vfx.playUltimateEffect(r,i.sx,i.sy,this.width,this.height,this.cam.zoom),this.triggerCameraPulse(i.sx,i.sy,.055),this.shake(11,.42),this.hitstopT=Math.max(this.hitstopT,.07),n&&this.animator.triggerCast(n.id,a==="furia_fauna"||a==="tempestade_plumas"?"#6ee7b7":a==="cem_sois"?"#fb923c":"#fde047")}resize(){this.dpr=Math.min(Al(),window.devicePixelRatio||1),this.width=window.innerWidth,this.height=window.innerHeight,this.canvas.width=Math.floor(this.width*this.dpr),this.canvas.height=Math.floor(this.height*this.dpr),this.ctx.setTransform(this.dpr,0,0,this.dpr,0,0),this.ctx.imageSmoothingEnabled=!0,this.ctx.imageSmoothingQuality="high",this.atmosphere.resize(this.width,this.height),this.recomputeTileSize(),this.lastPaintedCfg&&Gn(this.lastPaintedCfg,this.cam,this.width,this.height)}recomputeTileSize(){let e=this.width/(this.gridSize*1.12),t=this.height<=500?.8:.92,a=this.height*t/(this.gridSize*.62);this.cam.tileW=Math.max(30,Math.min(82,Math.floor(Math.min(e,a)))),this.cam.tileH=Math.floor(this.cam.tileW/2),this.cam.elevH=Math.floor(this.cam.tileH*.56)}getDefaultPanX(e){if(!e)return 0;let t=this.width/Math.max(1,this.height);return t<1.52?-Math.round((1.52-t)*this.width*.24):0}getDefaultPanY(e){return e?0:-Math.round(this.height*.04)}getPaintedCfg(e){let t=e.state.stage.paintedBackdrop;return t&&t.imageUrl&&t.imageUrl.trim()?t:null}resetVisuals(e){this.gridSize=e.state.gridSize,this.recomputeTileSize(),this.visuals.clear(),this.animator.clear(),this.vfx.clear(),this.camFxZoom=0,this.camFxX=0,this.camFxY=0,this.shakeT=0,this.hitstopT=0,this.lastCasterId=null,this.lastCasterSkillId=null,this.invalidateCaches();let t=this.getPaintedCfg(e);this.lastPaintedCfg=t;let a=!!t;this.cam.panX=this.getDefaultPanX(a),this.cam.panY=this.getDefaultPanY(a),this.cam.zoom=1,this.cam.rotation=0,t&&Gn(t,this.cam,this.width,this.height),e.state.units.forEach((n,i)=>{this.ensureVisual(e,n,i*.85)})}ensureVisual(e,t,a=0){let n=vt(e.state,t),i=Math.max(0,n?.elev??e.getElev(t.x,t.y)),r=n?.offsetZ??0;this.animator.ensure(t.id,t.x,t.y,i,r,a||void 0);let o=this.visuals.get(t.id);return o||(o={x:t.x,y:t.y,z:i,offZ:r,pathQueue:[],hopT:0,lungeX:0,lungeY:0,flash:0,bobSeed:a||Math.random()*Math.PI*2,fallT:0},this.visuals.set(t.id,o)),o}invalidateCaches(){this.cachedStageRef=null,this.cachedElevMapRef=null,this.cachedStageTiles=[],this.cachedStageBuckets.clear(),this.cachedReachSig="",this.cachedReachNodes=[],this.cachedMoveSet=new Set,this.cachedSkillTilesSig="",this.cachedAtkSet=new Set,this.lastHoverPreviewKey="",this.cachedHoverPreview=null,this.cachedPreviewAffectedKeys=new Set}getStageTilesCached(e){let{stage:t,elevMap:a}=e.state;if(this.cachedStageRef!==t||this.cachedElevMapRef!==a){this.cachedStageRef=t,this.cachedElevMapRef=a;let n=Ja(t,a);this.cachedStageTiles=n;let i=new Map;for(let r of n){let o=r.x+r.y,l=i.get(o);l||(l=[],i.set(o,l)),l.push(r)}for(let r of i.values())r.sort((o,l)=>o.score-l.score);this.cachedStageBuckets=i,this.cachedReachSig="",this.cachedSkillTilesSig="",this.lastHoverPreviewKey=""}return{tiles:this.cachedStageTiles,buckets:this.cachedStageBuckets}}buildBattleStateSig(e,t){let a=e.state,n=0;for(let r in a.props)n++;let i="";for(let r of a.units)!r.alive||r.falling?i+=";0":i+=`;${r.id}:${r.x},${r.y},${r.layerId??""},${r.facing},${r.hp},${r.statuses.shield},${r.statuses.vulnerable},${r.druidForm??""}`;return`${a.stage.id}|${a.turnNumber}|${a.ended?1:0}|${a.fury}|${t.id}:${t.x},${t.y},${t.layerId??""}:${t.pa}:${t.pm}:${t.jump}:${t.flying?1:0}:${t.facing}:${t.druidForm??""}|${n}|${i}`}pickTile(e,t,a){let n=this.getPaintedCfg(e);if(n){let i=Ht(n,this.cam,this.width,this.height);if(Wt(e.state.stage)){let r=this.getStageTilesCached(e).tiles;return td(t,a,e.state.gridSize,n,i,r)}return uo(t,a,e.state.gridSize,n,i,(r,o)=>e.getElev(r,o))}return mi(t,a,e.state.gridSize,this.cam,this.width,this.height,(i,r)=>e.getElev(i,r))}project(e,t,a,n,i){let r=this.getPaintedCfg(e);if(r){let o=Ht(r,this.cam,this.width,this.height);return $t(t,a,n,r,o,i===void 0,i)}return dt(t,a,n,e.state.gridSize,this.cam,this.width,this.height)}projectRef(e,t,a=0){let n=gt(e.state,t.x,t.y,t.layerId),i=n?n.elev:Math.max(0,a),r=this.getPaintedCfg(e)?n?.offsetZ??0:void 0;return this.project(e,t.x,t.y,i,r)}shake(e=6,t=.2){this.shakeMag=Math.max(this.shakeMag,e),this.shakeT=Math.max(this.shakeT,t)}pushFloat(e,t,a,n,i,r,o){this.vfx.pushFloat(e,t,a,n,i,r,o)}handleEvents(e,t,a){let n=this.cam.zoom;for(let i of t)switch(i.type){case"ultimate":{this.playUltimateVFX(e,i.casterId,i.skillId);break}case"move":{let r=e.state.units.find(m=>m.id===i.unitId);if(!r)break;this.ensureVisual(e,r);let o=this.lastCasterId===r.id&&(this.lastCasterSkillId==="salto_acrobatico"||this.lastCasterSkillId==="investida_solar"||this.lastCasterSkillId==="passo_relampago"||this.lastCasterSkillId==="bote_lobo");this.animator.queueMove(r.id,i.path,o);let l=i.path[0],d=i.path[i.path.length-1],c=this.projectRef(e,l),p=this.projectRef(e,d);this.lastCasterId===r.id&&(this.lastCasterSkillId==="investida_solar"||this.lastCasterSkillId==="bote_lobo")?this.vfx.playSolarDash(c.sx,c.sy-c.tw*.28,p.sx,p.sy-p.tw*.28,n):this.lastCasterId===r.id&&(this.lastCasterSkillId==="salto_acrobatico"||this.lastCasterSkillId==="passo_relampago")?this.vfx.playWindVortex(c.sx,c.sy,n,.58):this.spawnSparks(p.sx,p.sy,"#f6e7be",5,45);break}case"undo":{let r=e.state.units.find(p=>p.id===i.unitId);if(!r)break;let o=this.ensureVisual(e,r),l=gt(e.state,i.to.x,i.to.y,i.to.layerId),d=Math.max(0,l?.elev??e.getElev(i.to.x,i.to.y)),c=l?.offsetZ??0;o.x=i.to.x,o.y=i.to.y,o.z=d,o.offZ=c,o.pathQueue=[],this.animator.snap(r.id,i.to.x,i.to.y,d,c),this.vfx.playWindVortex(this.projectRef(e,i.to).sx,this.projectRef(e,i.to).sy,n,.48);break}case"attack":{let r=e.state.units.find(f=>f.id===i.casterId);if(!r)break;this.lastCasterId=i.casterId,this.lastCasterSkillId=i.skillId,this.ensureVisual(e,r);let o=this.projectRef(e,{x:r.x,y:r.y,layerId:r.layerId}),l=this.projectRef(e,i.targetCoord),d=l.sx-o.sx,c=l.sy-o.sy,p=Math.hypot(d,c)||1,m=d/p,u=c/p,h=e.getSkillDef(i.skillId),b=!!(h&&(h.isUltimate||h.id==="impacto"||h.id==="rajada_real"||h.id==="julgamento_juno"));if(h?.kind==="heal"||h?.kind==="buff"?this.animator.triggerCast(r.id,h.color):this.animator.triggerAttack(r.id,m,u,b),!h){this.vfx.playSlash(l.sx,l.sy-l.tw*.36,i.color,n,!1);break}switch(h.id){case"estocada":this.vfx.playSlash(l.sx,l.sy-l.tw*.38,"#e0f2fe",n,!1);break;case"impacto":this.vfx.playShieldSlam(l.sx,l.sy-l.tw*.25,m,u,n),this.triggerCameraPulse(l.sx,l.sy,.025);break;case"investida_solar":this.vfx.playSolarDash(o.sx,o.sy-o.tw*.28,l.sx,l.sy-l.tw*.28,n),this.vfx.playLightPillar(l.sx,l.sy,"#fde047",n,!1);break;case"bastiao":this.vfx.playBastion(o.sx,o.sy,n);break;case"flecha_alta":case"tiro_repulsor":this.vfx.playArrow(o.sx,o.sy-o.tw*.42,l.sx,l.sy-l.tw*.34,h.arcShot?88*n:18*n,h.color,n,h.id==="tiro_repulsor");break;case"chuva_flechas":{let f=[{x:0,y:0},{x:l.tw*.5,y:-l.th*.5},{x:-l.tw*.5,y:l.th*.5},{x:l.tw*.5,y:l.th*.5},{x:-l.tw*.5,y:-l.th*.5}];this.vfx.playArrowRain(l.sx,l.sy,f,h.color,n);break}case"salto_acrobatico":this.vfx.playWindVortex(o.sx,o.sy,n,.55);break;case"onda_solar":this.vfx.playSolarBeam(o.sx,o.sy-o.tw*.52,l.sx,l.sy-l.tw*.34,n);break;case"julgamento_juno":this.vfx.playLightPillar(l.sx,l.sy,"#fef08a",n,!0),this.vfx.addGroundRune(l.sx,l.sy,l.tw*.92,"#fde047",1.1),this.triggerCameraPulse(l.sx,l.sy,.03);break;case"luz_curativa":this.vfx.playHealSpiral(l.sx,l.sy,n);break;case"bencao_celeste":this.vfx.playBastion(l.sx,l.sy,n),this.vfx.addGroundRune(l.sx,l.sy,l.tw*.58,"#bae6fd",.9);break;case"garras":this.vfx.playClawSlash(l.sx,l.sy-l.tw*.34,n);break;case"rajada_vento":this.vfx.playWindVortex(l.sx,l.sy,n,.95);break;case"rajada_real":this.vfx.playWindVortex(l.sx,l.sy,n,1.45),this.triggerCameraPulse(l.sx,l.sy,.032);break;case"raio_borrasca":this.vfx.playLightningBolt(l.sx,l.sy,n),this.shake(8,.25);break;case"tempestade_plumas":{let f=[{x:0,y:0},{x:l.tw*.52,y:-l.th*.52},{x:-l.tw*.52,y:l.th*.52},{x:l.tw*.52,y:l.th*.52},{x:-l.tw*.52,y:-l.th*.52}];this.vfx.playArrowRain(l.sx,l.sy,f,"#fde68a",n*1.15),this.vfx.playWindVortex(l.sx,l.sy,n,1.5);break}case"egide_aurora":this.vfx.playLightPillar(o.sx,o.sy,"#fde047",n*1.2,!0),this.vfx.addGroundRune(o.sx,o.sy,o.tw*1.45,"#fef08a",1.5);break;case"halito_sol":this.vfx.playHealSpiral(o.sx,o.sy,n*1.2),this.vfx.addGroundRune(o.sx,o.sy,o.tw*1.6,"#fde68a",1.6);break;case"lanca_celeste":this.vfx.playSolarBeam(o.sx,o.sy-o.tw*.38,l.sx,l.sy-l.tw*.32,n);break;case"escudo_juizo":this.vfx.playShieldSlam(l.sx,l.sy-l.tw*.26,m,u,n*1.15),this.vfx.playBastion(o.sx,o.sy,n*.72),this.triggerCameraPulse(l.sx,l.sy,.028);break;case"consagracao":this.vfx.playLightPillar(l.sx,l.sy,"#fef08a",n*1.05,!0),this.vfx.addGroundRune(l.sx,l.sy,l.tw*.9,"#fbbf24",1.1);break;case"protecao_real":case"rugido_protetor":this.vfx.playBastion(o.sx,o.sy,n*1.18),this.vfx.addGroundRune(o.sx,o.sy,o.tw*1.05,i.color,1);break;case"juizo_egide":this.vfx.playLightPillar(o.sx,o.sy,"#f59e0b",n*1.25,!0),this.vfx.addGroundRune(o.sx,o.sy,o.tw*1.55,"#fbbf24",1.5);break;case"mordida_voraz":this.vfx.playClawSlash(l.sx,l.sy-l.tw*.34,n*1.05);break;case"bote_lobo":this.vfx.playSolarDash(o.sx,o.sy-o.tw*.26,l.sx,l.sy-l.tw*.26,n),this.vfx.playClawSlash(l.sx,l.sy-l.tw*.32,n*1.15);break;case"patada_sismica":this.vfx.playShieldSlam(l.sx,l.sy-l.tw*.2,m,u,n*1.28),this.vfx.addGroundRune(l.sx,l.sy,l.tw*.85,"#f59e0b",.9),this.triggerCameraPulse(l.sx,l.sy,.036);break;case"espinhos_juno":this.vfx.playWindVortex(l.sx,l.sy,n*1.15,1.1),this.vfx.addGroundRune(l.sx,l.sy,l.tw*.88,"#4ade80",1);break;case"vigor_selvagem":case"meditacao_solar":this.vfx.playHealSpiral(l.sx,l.sy,n*.95),this.vfx.playBastion(l.sx,l.sy,n*.72);break;case"furia_fauna":this.vfx.playWindVortex(o.sx,o.sy,n*1.3,1.65),this.vfx.addGroundRune(o.sx,o.sy,o.tw*1.5,"#34d399",1.45);break;case"punho_vendaval":this.vfx.playShieldSlam(l.sx,l.sy-l.tw*.3,m,u,n*.95);break;case"palma_espiritual":this.vfx.playSolarBeam(o.sx,o.sy-o.tw*.34,l.sx,l.sy-l.tw*.34,n*1.1),this.vfx.playShieldSlam(l.sx,l.sy-l.tw*.25,m,u,n*1.08);break;case"passo_relampago":this.vfx.playWindVortex(o.sx,o.sy,n,.7);break;case"cem_sois":this.vfx.playLightPillar(o.sx,o.sy,"#fb923c",n*1.3,!0),this.vfx.addGroundRune(o.sx,o.sy,o.tw*1.6,"#fde047",1.6);break;default:this.vfx.playSlash(l.sx,l.sy-l.tw*.36,i.color,n,b);break}break}case"damage":{let r=this.projectRef(e,i.at);if(i.tag?.includes("ESQUIVA")){this.pushFloat(r.sx,r.sy-r.tw*.86,"ESQUIVA!","#38bdf8",18,1.05);break}let o=e.state.units.find(c=>c.id===i.unitId),l=!!i.tag?.includes("CR\xCDTICO"),d=l||!!(i.tag?.includes("COSTAS")||i.tag?.includes("EXPLOS\xC3O")||i.tag?.includes("QUEDA"));if(o){let c=this.ensureVisual(e,o);c.flash=.22;let p=this.lastCasterId?e.state.units.find(f=>f.id===this.lastCasterId):null,m=p?this.projectRef(e,{x:p.x,y:p.y,layerId:p.layerId}):r,u=Math.hypot(r.sx-m.sx,r.sy-m.sy)||1,h=p?(r.sx-m.sx)/u:o.team==="enemy"?1:-1,b=p?(r.sy-m.sy)/u:0;this.animator.triggerHurt(o.id,h,b,d||i.amount>=32)}this.pushFloat(r.sx,r.sy-r.tw*.84,i.amount>0?`-${i.amount}`:`ESC ${i.absorbed}`,i.amount>0?l||i.tag?.includes("COSTAS")?"#fde047":i.color:"#7dd3fc",l?26:d?23:19,l?1.32:1.18,i.tag||(i.absorbed>0&&i.amount>0?`(-${i.absorbed} esc)`:void 0)),o?.flying&&this.spawnFeathers(r.sx,r.sy-r.tw*.42,o.sprite==="harpy-wind"?"#c49ef0":o.sprite==="harpy-claw"?"#dfa26f":o.sprite==="harpy-storm"?"#a6cde8":"#e4c177",9),this.spawnSparks(r.sx,r.sy-r.tw*.4,l?"#fde047":i.color,l?18:d?14:9,l?165:d?145:115),this.hitstopT=Math.max(this.hitstopT,l?.068:d?.058:.04),this.shake(l?10:d?8:5,l?.26:d?.22:.16),d&&this.triggerCameraPulse(r.sx,r.sy,l?.036:.025);break}case"heal":{let r=this.projectRef(e,i.at);this.pushFloat(r.sx,r.sy-r.tw*.82,`+${i.amount}`,"#6ee7b7",20,1.12),this.vfx.playHealSpiral(r.sx,r.sy,n*.85);break}case"shield":{let r=this.projectRef(e,i.at);this.pushFloat(r.sx,r.sy-r.tw*.78,`+${i.amount} ESC`,"#7dd3fc",16,1),this.vfx.playBastion(r.sx,r.sy,n*.82);break}case"status":{let r=this.projectRef(e,i.at);this.pushFloat(r.sx,r.sy-r.tw*.98,i.label,i.status==="burn"?"#fb923c":i.status==="vulnerable"?"#f472b6":i.status==="cleanse"?"#a7f3d0":"#7dd3fc",12,.95);break}case"xp":{if(i.leveledUp){let r=this.projectRef(e,i.at);this.pushFloat(r.sx,r.sy-r.tw*1.18,`LEVEL UP! Nvl ${i.newLevel}`,"#fef08a",18,1.65,"+1 Ponto de Skill"),this.vfx.playLevelUp(r.sx,r.sy,n)}break}case"push":{let r=e.state.units.find(l=>l.id===i.unitId);if(!r)break;this.ensureVisual(e,r),this.animator.queuePush(r.id,i.to,i.kind);let o=this.projectRef(e,i.to);this.pushFloat(o.sx,o.sy-o.tw*.92,i.kind==="drop"?"QUEDA!":"EMPURRADO!","#fdba74",14,.9),this.spawnSparks(o.sx,o.sy-8,"#fde68a",9,95);break}case"collision":{let r=this.projectRef(e,i.at);this.vfx.playCollisionImpact(r.sx,r.sy-r.tw*.25,n),this.shake(9,.24),this.triggerCameraPulse(r.sx,r.sy,.024);break}case"barrel-explode":{let r=this.projectRef(e,i.at);this.vfx.playBarrelExplosion(r.sx,r.sy-6,n),this.pushFloat(r.sx,r.sy-r.tw*.82,"BOOM!","#fde047",26,1.1,"EXPLOS\xC3O"),this.shake(15,.45),this.hitstopT=Math.max(this.hitstopT,.072),this.triggerCameraPulse(r.sx,r.sy,.05);break}case"prop-destroy":{if(i.prop!=="barrel-explosive"){let r=this.projectRef(e,i.at);this.vfx.playCrateBreak(r.sx,r.sy-10,n)}break}case"death":{if(!i.ringout){let r=e.state.units.find(l=>l.id===i.unitId),o=this.projectRef(e,i.at);this.animator.triggerDeath(i.unitId),r?.flying&&this.spawnFeathers(o.sx,o.sy-o.tw*.4,"#f8e9cb",18),this.spawnSparks(o.sx,o.sy-o.tw*.35,"#fef08a",14,120)}break}case"ringout":{let r=e.state.units.find(l=>l.id===i.unitId),o=this.projectRef(e,i.at,0);if(r){let l=this.ensureVisual(e,r);l.fallT=.001,l.pathQueue=[];let d=this.lastCasterId?e.state.units.find(m=>m.id===this.lastCasterId):null,c=d?this.projectRef(e,{x:d.x,y:d.y,layerId:d.layerId}):{sx:o.sx-1,sy:o.sy},p=Math.hypot(o.sx-c.sx,o.sy-c.sy)||1;this.animator.triggerRingOut(r.id,(o.sx-c.sx)/p,(o.sy-c.sy)/p)}this.pushFloat(o.sx,o.sy-48,"QUEDA NO ABISMO!","#fb923c",23,1.55,"RING-OUT!"),this.vfx.playRingOutBurst(o.sx,o.sy-16,n),this.shake(14,.5),this.hitstopT=Math.max(this.hitstopT,.075),this.triggerCameraPulse(o.sx,o.sy,.055),window.setTimeout(()=>a(i.unitId),920);break}case"end":{if(i.winner==="hero"){let r=e.state.units.filter(o=>o.team==="hero"&&o.alive).map(o=>o.id);this.animator.setVictory(r),this.vfx.triggerFlash("#fef3c7",.34,.55)}break}case"transform":{let r=this.projectRef(e,i.at),o=i.form==="wolf"?"#34d399":i.form==="bear"?"#f59e0b":"#a7f3d0",l=i.form==="wolf"?"FORMA DE LOBO!":i.form==="bear"?"FORMA DE URSO!":"FORMA HUMANA";this.animator.triggerCast(i.unitId,o),this.vfx.playWindVortex(r.sx,r.sy,n*1.25,1.3),this.vfx.addGroundRune(r.sx,r.sy,r.tw*1.05,o,1.15),this.vfx.triggerFlash(o,.22,.28),this.triggerCameraPulse(r.sx,r.sy,.04),this.shake(6,.22),this.pushFloat(r.sx,r.sy-r.tw*1.08,l,o,18,1.4,"Metamorfose");break}case"passive-trigger":{let r=this.projectRef(e,i.at);this.pushFloat(r.sx,r.sy-r.tw*1.14,`\u2726 ${i.label}`,"#fef3c7",12,1.05,i.name);break}case"combo":{let r=this.projectRef(e,i.at);this.pushFloat(r.sx,r.sy-r.tw*1.28,i.label,i.color,25,1.75,i.sub),this.triggerCameraPulse(r.sx,r.sy,.058),this.shake(12,.38),this.hitstopT=Math.max(this.hitstopT,.11),this.vfx.triggerFlash(i.color,.2,.26);break}}}spawnSparks(e,t,a,n,i){if(n<=6&&a==="#f6e7be"){this.vfx.playCrateBreak(e,t,.38);return}this.vfx.playSlash(e,t,a,Math.max(.55,i/150),!1)}spawnFeathers(e,t,a,n){n>=12?this.vfx.playRingOutBurst(e,t,.72):this.vfx.playWindVortex(e,t,.52,.65)}drawIslandUnderbelly(e,t){let a=this.ctx,n=e.state.gridSize,i=this.project(e,(n-1)/2,(n-1)/2,0),r=this.project(e,0,n-1,0),o=this.project(e,n-1,0,0),l=this.project(e,n-1,n-1,0),d=Math.abs(o.sx-r.sx)*.54,c=l.sy+i.eh*.9;a.save();let p=a.createRadialGradient(i.sx,c-i.eh*1.6,12,i.sx,c-i.eh*1.6,d*1.05);p.addColorStop(0,"rgba(32, 38, 56, 0.30)"),p.addColorStop(.58,"rgba(38, 44, 62, 0.10)"),p.addColorStop(1,"rgba(38, 44, 62, 0)"),a.save(),a.translate(i.sx,c-i.eh*1.6),a.scale(1.05,.36),a.fillStyle=p,a.beginPath(),a.arc(0,0,d*1.05,0,Math.PI*2),a.fill(),a.restore();let m=[{ox:-d*.42,oy:-i.eh*.6,r:d*.44},{ox:d*.4,oy:-i.eh*.8,r:d*.42},{ox:0,oy:i.eh*.2,r:d*.52}];for(let u of m){let h=a.createRadialGradient(i.sx+u.ox,c+u.oy,4,i.sx+u.ox,c+u.oy,u.r);h.addColorStop(0,t.mistTint.replace(/[\d.]+\)$/,"0.32)")),h.addColorStop(.6,t.mistTint.replace(/[\d.]+\)$/,"0.10)")),h.addColorStop(1,"rgba(240, 240, 240, 0)"),a.save(),a.translate(i.sx+u.ox,c+u.oy),a.scale(1.18,.32),a.fillStyle=h,a.beginPath(),a.arc(0,0,u.r,0,Math.PI*2),a.fill(),a.restore()}a.restore()}drawTexturedDiamond(e,t,a,n,i,r,o){let l=this.ctx,d=this.bank.textures[i],c=a/2,p=n/2;if(l.save(),l.beginPath(),l.moveTo(e,t-p),l.lineTo(e+c,t),l.lineTo(e,t+p),l.lineTo(e-c,t),l.closePath(),l.clip(),d&&d.complete&&d.naturalWidth>0){let u=Math.max(1,d.naturalWidth-112),h=((r*53+o*29)%u+u)%u,b=((r*19+o*67)%u+u)%u,f=1/112;l.transform(c*f,p*f,-c*f,p*f,e,t-p),l.drawImage(d,h,b,112,112,0,0,112,112)}else l.fillStyle=i==="grass"?"#92a452":i==="water"?"#4b9fb5":i==="stone"?"#dfd6be":"#d8c59e",l.fill();l.restore()}drawTexturedFace(e,t,a,n,i,r,o,l,d){let c=this.ctx,p=a/2,m=n/2,u=this.bank.textures.cliff;if(c.save(),c.beginPath(),r==="left"?(c.moveTo(e-p,t),c.lineTo(e,t+m),c.lineTo(e,t+m+i),c.lineTo(e-p,t+i)):(c.moveTo(e+p,t),c.lineTo(e,t+m),c.lineTo(e,t+m+i),c.lineTo(e+p,t+i)),c.closePath(),c.clip(),u&&u.complete&&u.naturalWidth>0){let b=Math.min(u.naturalHeight,Math.max(64,Math.floor(i/Math.max(1,p)*128))),f=Math.max(1,u.naturalWidth-128),g=Math.max(1,u.naturalHeight-b),v=((o*41+l*73)%f+f)%f,k=((o*17+l*37)%g+g)%g;r==="left"?c.transform(p/128,m/128,0,i/b,e-p,t):c.transform(-p/128,m/128,0,i/b,e+p,t),c.drawImage(u,v,k,128,b,0,0,128,b)}else c.fillStyle=r==="left"?"#b5a486":"#736c63",c.fill();if(c.restore(),c.save(),c.beginPath(),r==="left"){c.moveTo(e-p,t),c.lineTo(e,t+m),c.lineTo(e,t+m+i),c.lineTo(e-p,t+i),c.closePath();let h=c.createLinearGradient(e-p,t,e,t+i);h.addColorStop(0,d.leftTint[0]),h.addColorStop(1,d.leftTint[1]),c.fillStyle=h,c.fill()}else{c.moveTo(e+p,t),c.lineTo(e,t+m),c.lineTo(e,t+m+i),c.lineTo(e+p,t+i),c.closePath();let h=c.createLinearGradient(e,t,e+p,t+i);h.addColorStop(0,d.rightTint[0]),h.addColorStop(1,d.rightTint[1]),c.fillStyle=h,c.fill()}c.restore()}drawBridgeDeck(e,t,a,n,i,r,o,l){let d=this.ctx,c=r/2,p=o/2,m=l.style==="wood",u=m?"#9e6b3f":"#dcd2bb",h=m?"#5b391e":"#857b6c",b=m?"#6e4524":"#e8dfc9",f=this.cam.rotation%2===0?l.axis==="y":l.axis==="x";d.save(),d.fillStyle=m?"rgba(66, 40, 22, 0.78)":"rgba(98, 92, 84, 0.85)",d.beginPath(),d.moveTo(n-c,i),d.lineTo(n,i+p),d.lineTo(n,i+p+10*this.cam.zoom),d.lineTo(n-c,i+10*this.cam.zoom),d.closePath(),d.fill(),d.beginPath(),d.moveTo(n+c,i),d.lineTo(n,i+p),d.lineTo(n,i+p+10*this.cam.zoom),d.lineTo(n+c,i+10*this.cam.zoom),d.closePath(),d.fill(),d.beginPath(),d.moveTo(n,i-p*.96),d.lineTo(n+c*.96,i),d.lineTo(n,i+p*.96),d.lineTo(n-c*.96,i),d.closePath(),d.fillStyle=u,d.fill(),d.strokeStyle=h,d.lineWidth=1.4*this.cam.zoom,d.stroke(),d.strokeStyle=m?"rgba(54, 30, 14, 0.45)":"rgba(84, 76, 66, 0.28)",d.lineWidth=1*this.cam.zoom;for(let v=-2;v<=2;v++){let k=v*.28;f?(d.beginPath(),d.moveTo(n-c*.46+k*c*.46,i-p*.46+k*p*.46),d.lineTo(n+c*.46+k*c*.46,i+p*.46-k*p*.46),d.stroke()):(d.beginPath(),d.moveTo(n-c*.46-k*c*.46,i+p*.46+k*p*.46),d.lineTo(n+c*.46-k*c*.46,i-p*.46+k*p*.46),d.stroke())}let g=v=>{let k=["NW","NE","SE","SW"],T=k[(k.indexOf(v)+this.cam.rotation)%4],I=0,H=0,C=0,y=0;T==="NW"?(I=n-c,H=i,C=n,y=i-p):T==="NE"?(I=n,H=i-p,C=n+c,y=i):T==="SE"?(I=n+c,H=i,C=n,y=i+p):(I=n-c,H=i,C=n,y=i+p),d.strokeStyle=b,d.lineWidth=(m?3.2:4.2)*this.cam.zoom,d.beginPath(),d.moveTo(I,H-3*this.cam.zoom),d.lineTo(C,y-3*this.cam.zoom),d.stroke(),d.strokeStyle=h,d.lineWidth=1.1,d.beginPath(),d.moveTo(I,H-4.5*this.cam.zoom),d.lineTo(C,y-4.5*this.cam.zoom),d.stroke()};l.axis==="y"?(an(e.state,t-1,a)||g("NW"),an(e.state,t+1,a)||g("SE")):(an(e.state,t,a-1)||g("NE"),an(e.state,t,a+1)||g("SW")),d.restore()}drawStaircase(e,t,a,n,i,r){let o=this.ctx,l=a/2,d=n/2,c=["N","E","S","W"],p=c[(c.indexOf(r)+this.cam.rotation)%4],m=4;o.save();for(let u=0;u<m;u++){let h=u/m,b=(h+1/m)*i*.92,f=l*.72,g=d*.72,v=0,k=0,T=h-.38;switch(p){case"N":v=T*l*.65,k=-T*d*.65;break;case"E":v=T*l*.65,k=T*d*.65;break;case"S":v=-T*l*.65,k=T*d*.65;break;case"W":v=-T*l*.65,k=-T*d*.65;break}let I=e+v,H=t+k-b*.45;o.beginPath(),o.moveTo(I,H-g*.36),o.lineTo(I+f*.48,H),o.lineTo(I,H+g*.36),o.lineTo(I-f*.48,H),o.closePath(),o.fillStyle=u%2===0?"#e5dbc2":"#d5c7a8",o.fill(),o.strokeStyle="rgba(58, 46, 36, 0.42)",o.lineWidth=.9,o.stroke(),o.fillStyle="#8b8070",o.fillRect(I-f*.32,H+g*.12,f*.64,3.2*this.cam.zoom)}o.restore()}drawLowWall(e,t,a,n,i){let r=this.ctx,o=a/2,l=n/2,d=11*this.cam.zoom,c=["NW","NE","SE","SW"],p=c[(c.indexOf(i.side)+this.cam.rotation)%4],m=0,u=0,h=0,b=0;switch(p){case"NW":m=e-o,u=t,h=e,b=t-l;break;case"NE":m=e,u=t-l,h=e+o,b=t;break;case"SE":m=e+o,u=t,h=e,b=t+l;break;case"SW":m=e-o,u=t,h=e,b=t+l;break}r.save(),r.beginPath(),r.moveTo(m,u),r.lineTo(h,b),r.lineTo(h,b-d),r.lineTo(m,u-d),r.closePath(),r.fillStyle=p==="NW"||p==="SW"?"#cfc2a6":"#968c7c",r.fill(),r.strokeStyle="rgba(46, 36, 32, 0.55)",r.lineWidth=1.1,r.stroke(),r.strokeStyle="#efe5ca",r.lineWidth=2.6*this.cam.zoom,r.beginPath(),r.moveTo(m,u-d),r.lineTo(h,b-d),r.stroke(),r.restore()}drawCliffVines(e,t,a,n,i,r,o){let l=this.ctx,d=a/2,c=n/2;l.save();for(let p=0;p<3;p++){let m=.2+p*.28,u=p%2===0?-1:1,h=e+u*d*m,b=t+c*(1-m),f=Math.min(i*.78,(18+(o*13+p*19)%24)*this.cam.zoom),g=Math.sin(r*1.9+o+p)*2.4*this.cam.zoom;l.strokeStyle="#4e6331",l.lineWidth=2*this.cam.zoom,l.beginPath(),l.moveTo(h,b+1),l.quadraticCurveTo(h+g,b+f*.5,h+g*1.4,b+f),l.stroke(),l.fillStyle=p===1?"#8fa14e":"#6f873c";for(let v=5;v<f;v+=7*this.cam.zoom){let k=h+g*(v/f)+(v%2===0?-2.5:2.5)*this.cam.zoom;l.beginPath(),l.ellipse(k,b+v,3.2*this.cam.zoom,2*this.cam.zoom,.3,0,Math.PI*2),l.fill()}}l.restore()}drawBlock(e,t,a,n,i,r){let o=this.ctx,{sx:l,sy:d,tw:c,th:p,eh:m}=this.project(e,t,a,n),u=c/2,h=p/2,b=e.getTerrain(t,a),f=an(e.state,t,a);if(f&&e.state.stage.waterTiles.every(C=>C.x!==t||C.y!==a)&&f){this.drawBridgeDeck(e,t,a,l,d,c,p,f);return}let v=(n+2.6)*m;this.drawTexturedFace(l,d,c,p,v,"left",t,a,r),this.drawTexturedFace(l,d,c,p,v,"right",t+3,a+7,r),b==="grass"&&(o.fillStyle="rgba(104, 126, 56, 0.86)",o.beginPath(),o.moveTo(l-u,d),o.lineTo(l,d+h),o.lineTo(l,d+h+5*this.cam.zoom),o.lineTo(l-u,d+5*this.cam.zoom),o.closePath(),o.fill(),o.fillStyle="rgba(64, 82, 36, 0.84)",o.beginPath(),o.moveTo(l+u,d),o.lineTo(l,d+h),o.lineTo(l,d+h+4.5*this.cam.zoom),o.lineTo(l+u,d+4.5*this.cam.zoom),o.closePath(),o.fill()),e.state.stage.vines.some(C=>C.x===t&&C.y===a)&&this.drawCliffVines(l,d,c,p,v,i,t*7+a*13);let k=f?"water":b==="abyss"||b==="bridge"?"stone":b;if(this.drawTexturedDiamond(l,d,c+.6,p+.6,k,t,a),k==="water"?this.atmosphere.drawWaterShimmer(o,l,d,c,p,i,t,a):(o.save(),o.beginPath(),o.moveTo(l,d-h),o.lineTo(l+u,d),o.lineTo(l,d+h),o.lineTo(l-u,d),o.closePath(),o.fillStyle=r.warmTop,o.fill(),(t+a)%2===1&&(o.fillStyle="rgba(40, 34, 28, 0.05)",o.fill()),o.restore()),ca(e.state,t-1,a)>n||ca(e.state,t,a-1)>n){o.save(),o.beginPath(),o.moveTo(l,d-h),o.lineTo(l+u,d),o.lineTo(l,d+h),o.lineTo(l-u,d),o.closePath();let C=o.createLinearGradient(l-u*.5,d-h*.5,l+u*.4,d+h*.4);C.addColorStop(0,"rgba(22, 28, 46, 0.24)"),C.addColorStop(1,"rgba(22, 28, 46, 0.02)"),o.fillStyle=C,o.fill(),o.restore()}o.strokeStyle="rgba(62, 50, 38, 0.24)",o.lineWidth=.95,this.traceRoundedPoly([{x:l,y:d-h*.94},{x:l+u*.94,y:d},{x:l,y:d+h*.94},{x:l-u*.94,y:d}],.14),o.stroke(),n>=1&&(o.strokeStyle="rgba(255, 245, 206, 0.34)",o.lineWidth=1.2*this.cam.zoom,o.beginPath(),o.moveTo(l-u+1,d),o.lineTo(l,d-h+1),o.stroke()),f&&this.drawBridgeDeck(e,t,a,l,d-2*this.cam.zoom,c,p,f);let T=e.state.stage.stairs.find(C=>C.x===t&&C.y===a);T&&this.drawStaircase(l,d,c,p,m,T.dir);let I=e.state.stage.walls.filter(C=>C.x===t&&C.y===a);for(let C of I)this.drawLowWall(l,d,c,p,C);let H=e.state.stage.waterfallEdges.find(C=>C.x===t&&C.y===a);if(H&&k==="water"&&this.cam.rotation===0){let C=H.side==="right"?{x:t+1,y:a}:{x:t,y:a+1};ca(e.state,C.x,C.y)<0&&this.drawWaterfall(l,d,c,p,v+150*this.cam.zoom,H.side,i,r)}}drawWaterfall(e,t,a,n,i,r,o,l){let d=this.ctx,c=a/2,p=n/2;d.save(),d.beginPath(),r==="left"?(d.moveTo(e-c*.92,t+1),d.lineTo(e-c*.06,t+p-1),d.lineTo(e-c*.06,t+p+i),d.lineTo(e-c*.92,t+i)):(d.moveTo(e+c*.92,t+1),d.lineTo(e+c*.06,t+p-1),d.lineTo(e+c*.06,t+p+i),d.lineTo(e+c*.92,t+i)),d.closePath();let m=d.createLinearGradient(0,t,0,t+p+i);m.addColorStop(0,"rgba(132, 224, 236, 0.92)"),m.addColorStop(.28,"rgba(66, 158, 182, 0.78)"),m.addColorStop(.58,"rgba(164, 226, 238, 0.36)"),m.addColorStop(.84,"rgba(244, 242, 234, 0.08)"),m.addColorStop(1,"rgba(244, 242, 234, 0)"),d.fillStyle=m,d.fill(),d.clip(),d.strokeStyle="rgba(246, 252, 255, 0.56)",d.lineWidth=2*this.cam.zoom;let u=r==="left"?-1:1;for(let v=0;v<6;v++){let k=(v+.5)/6,T=e+u*c*k*.86,I=t+p*(1-k),H=(o*90+v*37)%(i*.9);d.globalAlpha=Math.max(0,1-H/(i*.85)),d.beginPath(),d.moveTo(T,I+H-22),d.lineTo(T,I+H+14),d.stroke()}d.globalAlpha=1,d.restore();let h=e+(r==="left"?-c*.46:c*.46),b=t+p+i*.55;for(let v=0;v<3;v++){let k=Math.sin(o*1.4+v*2.1)*9*this.cam.zoom,T=(32+v*15)*this.cam.zoom,I=d.createRadialGradient(h+k+(v-1)*12*this.cam.zoom,b+v*12*this.cam.zoom,2,h+k+(v-1)*12*this.cam.zoom,b+v*12*this.cam.zoom,T);I.addColorStop(0,l.mistTint),I.addColorStop(.55,l.mistTint.replace(/[\d.]+\)$/,"0.14)")),I.addColorStop(1,"rgba(232, 238, 242, 0)"),d.fillStyle=I,d.beginPath(),d.arc(h+k+(v-1)*12*this.cam.zoom,b+v*12*this.cam.zoom,T,0,Math.PI*2),d.fill()}let f=r==="left"?e-c*.9:e+c*.9,g=r==="left"?e-c*.08:e+c*.08;d.strokeStyle="rgba(245, 253, 255, 0.85)",d.lineWidth=3.2*this.cam.zoom,d.beginPath(),d.moveTo(f,t+2),d.lineTo(g,t+p),d.stroke()}traceRoundedPoly(e,t=.14){let a=this.ctx,n=e.length;a.beginPath();for(let i=0;i<n;i++){let r=e[(i+n-1)%n],o=e[i],l=e[(i+1)%n],d=o.x+(r.x-o.x)*t,c=o.y+(r.y-o.y)*t,p=o.x+(l.x-o.x)*t,m=o.y+(l.y-o.y)*t;i===0?a.moveTo(d,c):a.lineTo(d,c),a.quadraticCurveTo(o.x,o.y,p,m)}a.closePath()}drawPaintedTileQuad(e,t,a,n,i,r,o=1.4,l=1,d=!1,c,p,m){let u=this.getPaintedCfg(e);if(!u)return;let h=Ht(u,this.cam,this.width,this.height),b=ja(t,a,n,u,h,c),f=$t(t,a,n,u,h,c===void 0,c),g=l===1?b:b.map(k=>({x:f.sx+(k.x-f.sx)*l,y:f.sy+(k.y-f.sy)*l})),v=this.ctx;if(v.save(),d&&n>0){let k=Math.min(18,8*this.cam.zoom),T=(y,$,D)=>{v.beginPath(),v.moveTo(y.x,y.y),v.lineTo($.x,$.y),v.lineTo($.x,$.y+k),v.lineTo(y.x,y.y+k),v.closePath(),v.fillStyle=D,v.fill()},I=m??((y,$,D)=>e.getElev(y,$)>=D),H=p?`rgba(${Math.round(p[0]*.62)}, ${Math.round(p[1]*.62)}, ${Math.round(p[2]*.62)}, 0.28)`:"rgba(220, 195, 130, 0.24)",C=p?`rgba(${Math.round(p[0]*.36)}, ${Math.round(p[1]*.36)}, ${Math.round(p[2]*.36)}, 0.34)`:"rgba(54, 62, 82, 0.34)";I(t,a+1,n)||T(g[3],g[2],H),I(t+1,a,n)||T(g[2],g[1],C)}this.traceRoundedPoly(g,.15),i&&(v.fillStyle=i,v.fill()),r&&(v.strokeStyle=r,v.lineWidth=o,v.stroke()),v.restore()}drawTileHighlight(e,t,a,n,i,r,o=0){let l=this.ctx,d=.85+o*.025,c=a/2*d,p=n/2*d;l.save(),this.traceRoundedPoly([{x:e,y:t-p},{x:e+c,y:t},{x:e,y:t+p},{x:e-c,y:t}],.16),l.fillStyle=i,l.fill(),l.strokeStyle=r,l.lineWidth=2.1*this.cam.zoom,l.stroke(),l.restore()}drawProp(e,t,a,n,i,r,o){let l=this.ctx,{sx:d,sy:c,tw:p,th:m}=this.project(e,t,a,n,o),u=this.bank.props[i];if(!(!u||!u.complete||u.naturalWidth===0)){if(l.save(),i==="grass-tuft"){let h=p*.72,b=h*.66,f=Math.sin(r*2.1+t*1.3+a*.7)*.06;l.translate(d,c+m*.14),l.transform(1,0,f,1,0,0),l.drawImage(u,-h/2,-b*.92,h,b),l.restore();return}if(l.fillStyle="rgba(26, 30, 44, 0.30)",l.beginPath(),l.ellipse(d+5*this.cam.zoom,c+2*this.cam.zoom,p*.3,m*.27,.18,0,Math.PI*2),l.fill(),i==="pillar"||i==="pillar-broken"){let h=p*(i==="pillar"?1.56:1.24),b=h*.68;l.drawImage(u,d-b/2,c-h*.92+m*.16,b,h)}else if(i==="shrine"){let h=p*1.24,b=h,f=.5+Math.sin(r*3.1+t)*.5,g=l.createRadialGradient(d,c-p*.42,4,d,c-p*.42,p*.72);g.addColorStop(0,`rgba(140, 232, 255, ${.3+f*.18})`),g.addColorStop(.55,`rgba(250, 224, 130, ${.14+f*.1})`),g.addColorStop(1,"rgba(140, 232, 255, 0)"),l.fillStyle=g,l.beginPath(),l.arc(d,c-p*.42,p*.72,0,Math.PI*2),l.fill(),l.strokeStyle=`rgba(125, 224, 248, ${.34+f*.28})`,l.lineWidth=2*this.cam.zoom,l.beginPath(),l.ellipse(d,c,p*(.5+f*.05),m*(.46+f*.04),0,0,Math.PI*2),l.stroke(),l.drawImage(u,d-b/2,c-h*.9+m*.18+Math.sin(r*2.4+t)*1.8*this.cam.zoom,b,h)}else if(i==="barrel-explosive"){let h=.5+Math.sin(r*4.5+t)*.5,b=l.createRadialGradient(d,c-p*.28,3,d,c-p*.28,p*.58);b.addColorStop(0,`rgba(255, 148, 48, ${.3+h*.2})`),b.addColorStop(1,"rgba(255, 100, 30, 0)"),l.fillStyle=b,l.beginPath(),l.arc(d,c-p*.28,p*.58,0,Math.PI*2),l.fill();let f=p*.82;l.drawImage(u,d-f/2,c-f*.88+m*.18,f,f)}else if(i==="barrel"||i==="crate"){let h=p*.76;l.drawImage(u,d-h/2,c-h*.9+m*.16,h,h)}else if(i==="boulder"){let h=p*.94,b=h*.92;l.drawImage(u,d-h/2,c-b*.84+m*.2,h,b)}l.restore()}}matchesTileRef(e,t,a,n){return!e||e.x!==t||e.y!==a?!1:!e.layerId||e.layerId===n}drawDeployTileOverlay(e,t,a,n,i,r,o,l){let d=this.ctx,c=this.cam.zoom,p=.5+Math.sin(l*5.2)*.5;if(d.save(),o){let m=a/2*.94,u=n/2*.94;this.traceRoundedPoly([{x:e,y:t-u},{x:e+m,y:t},{x:e,y:t+u},{x:e-m,y:t}],.16),d.strokeStyle="rgba(254, 240, 138, 0.95)",d.lineWidth=1.8*c,d.stroke()}if(i&&i.team==="hero"){let m=r?"253, 224, 71":"125, 211, 252",u=d.createRadialGradient(e,t,2,e,t,a*(r?.58:.46));u.addColorStop(0,`rgba(${m}, ${r?.44+p*.18:.28+p*.1})`),u.addColorStop(1,`rgba(${m}, 0)`),d.fillStyle=u,d.beginPath(),d.ellipse(e,t+1,a*.52,n*.48,0,0,Math.PI*2),d.fill(),d.strokeStyle=r?`rgba(255, 251, 235, ${.85+p*.15})`:`rgba(186, 230, 253, ${.72+p*.22})`,d.lineWidth=(r?2.8:2)*c,d.beginPath(),d.ellipse(e,t+1,a*(.37+p*.03),n*(.33+p*.03),0,0,Math.PI*2),d.stroke(),r&&(d.strokeStyle=`rgba(253, 224, 71, ${.62+p*.32})`,d.lineWidth=1.8*c,d.beginPath(),d.ellipse(e,t+1,a*(.47+p*.05),n*(.42+p*.05),0,0,Math.PI*2),d.stroke())}else{let m=(o?1.18:1)+p*.1,u=a*.17*m,h=n*.17*m;d.fillStyle=o?"rgba(255, 251, 235, 0.92)":"rgba(56, 189, 248, 0.45)",d.strokeStyle=o?"#ffffff":"#fef08a",d.lineWidth=1.6*c,d.beginPath(),d.moveTo(e,t-h),d.lineTo(e+u,t),d.lineTo(e,t+h),d.lineTo(e-u,t),d.closePath(),d.fill(),d.stroke(),d.fillStyle="#fffdf2",d.beginPath(),d.arc(e,t,2.2*c,0,Math.PI*2),d.fill()}d.restore()}drawPendingTargetReticle(e,t,a){let n=gt(e.state,t.x,t.y,t.layerId),i=Math.max(0,n?.elev??e.getElev(t.x,t.y,t.layerId)),r=this.getPaintedCfg(e)?n?.offsetZ??0:void 0,o=this.project(e,t.x,t.y,i,r),l=this.ctx,d=this.cam.zoom,c=.5+Math.sin(a*6.8)*.5;l.save();let p=l.createRadialGradient(o.sx,o.sy,2,o.sx,o.sy,o.tw*.65);p.addColorStop(0,`rgba(253, 224, 71, ${.3+c*.18})`),p.addColorStop(.65,`rgba(251, 191, 36, ${.14+c*.08})`),p.addColorStop(1,"rgba(251, 191, 36, 0)"),l.fillStyle=p,l.beginPath(),l.ellipse(o.sx,o.sy,o.tw*.62,o.th*.56,0,0,Math.PI*2),l.fill(),l.strokeStyle=`rgba(254, 240, 138, ${.72+c*.28})`,l.lineWidth=2.6*d,l.beginPath(),l.ellipse(o.sx,o.sy,o.tw*(.48+c*.05),o.th*(.44+c*.05),0,0,Math.PI*2),l.stroke(),l.strokeStyle="#fffbeb",l.lineWidth=1.6*d,l.setLineDash([5*d,4*d]),l.lineDashOffset=-a*24*d,l.beginPath(),l.ellipse(o.sx,o.sy,o.tw*.36,o.th*.32,0,0,Math.PI*2),l.stroke(),l.setLineDash([]);let m=(3.5+c*2.5)*d,u=o.tw*.5,h=o.th*.46,b=[[o.sx,o.sy-h-5*d,o.sx,o.sy-h+m],[o.sx,o.sy+h+5*d,o.sx,o.sy+h-m],[o.sx-u-6*d,o.sy,o.sx-u+m,o.sy],[o.sx+u+6*d,o.sy,o.sx+u-m,o.sy]];l.lineCap="round";for(let[v,k,T,I]of b)l.strokeStyle="rgba(20, 16, 12, 0.75)",l.lineWidth=4.2*d,l.beginPath(),l.moveTo(v,k),l.lineTo(T,I),l.stroke(),l.strokeStyle="#fde047",l.lineWidth=2.2*d,l.beginPath(),l.moveTo(v,k),l.lineTo(T,I),l.stroke();let f=o.sy-o.tw*.92+Math.sin(a*5.6)*3*d,g=5.6*d;l.fillStyle="#fde047",l.strokeStyle="#1f1610",l.lineWidth=1.4*d,l.beginPath(),l.moveTo(o.sx,f-g*1.25),l.lineTo(o.sx+g,f),l.lineTo(o.sx,f+g*1.25),l.lineTo(o.sx-g,f),l.closePath(),l.fill(),l.stroke(),l.restore()}drawUnit(e,t,a,n,i=!0,r=!1){let o=this.ctx,l=this.ensureVisual(e,t),d=vt(e.state,t),c=Math.max(0,d?.elev??e.getElev(t.x,t.y)),p=d?.offsetZ??0,m=ad(t.facing,this.cam.rotation),u=t.team==="hero",h=m!==u,b=this.animator.step(t.id,t.x,t.y,c,p,n,a,t.flying,(Q,re,fe,_,ce,de)=>{if((ce||de)&&Math.random()<n*24){let je=this.project(e,Q,re,fe,this.getPaintedCfg(e)?_:void 0),Ae=je.tw*(t.isBoss?1.24:t.flying?1.12:1.02);this.animator.pushAfterimage(t.id,je.sx,je.sy-Ae*.38,Ae,h,de?"#fb923c":"#fde68a")}});l.x=b.x,l.y=b.y,l.z=b.z,l.offZ=b.offZ;let f=this.project(e,b.x,b.y,b.z,this.getPaintedCfg(e)?b.offZ:void 0);b.landingImpact&&this.spawnSparks(f.sx,f.sy,"#f6e7be",5,42);let g=t.flying?5.4:3,v=t.flying?5.6:1.5,k=Math.sin(a*g+l.bobSeed)*v*this.cam.zoom,T=t.flying?12*this.cam.zoom:0,I=f.tw*(t.isBoss?1.28:t.flying?1.14:1.06),H=this.bank.sprites[t.sprite];if(!H||!H.complete||H.naturalWidth===0)return;let C=this.bank.spriteFlashes[t.sprite];if(this.animator.drawAfterimages(o,t.id,H,C,n),b.alpha<=.01)return;let y=this.animator.get(t.id),$=t.falling||!!(y&&y.fallT>0),D=f.sx+b.offsetX*this.cam.zoom,j=f.sy+b.offsetY*this.cam.zoom;if(o.save(),o.globalAlpha=Math.max(0,Math.min(1,b.alpha)),!$){let Q=t.flying?.24:.32,re=Math.max(.45,1-b.hopArc/90);o.fillStyle=t.flying?"rgba(22, 26, 40, 0.24)":"rgba(22, 26, 40, 0.40)",o.beginPath(),o.ellipse(f.sx+4*this.cam.zoom,f.sy+3*this.cam.zoom,f.tw*Q*re,f.th*.27*re,.16,0,Math.PI*2),o.fill()}let B=e.getActive(),P=!!(i&&B&&B.id===t.id&&t.alive&&!t.falling);if(P&&!$){let Q=.5+Math.sin(a*4.8)*.5,fe=t.team==="hero"?"254, 224, 102":"251, 130, 102",_=o.createRadialGradient(f.sx,f.sy,2,f.sx,f.sy,f.tw*.62);_.addColorStop(0,`rgba(${fe}, ${.4+Q*.16})`),_.addColorStop(1,`rgba(${fe}, 0)`),o.fillStyle=_,o.beginPath(),o.ellipse(f.sx,f.sy+1,f.tw*.58,f.th*.52,0,0,Math.PI*2),o.fill();let ce=o.createLinearGradient(f.sx,f.sy-I*1.18,f.sx,f.sy+6);ce.addColorStop(0,`rgba(${fe}, 0)`),ce.addColorStop(.65,`rgba(${fe}, ${.15+Q*.08})`),ce.addColorStop(1,`rgba(${fe}, 0.26)`),o.fillStyle=ce,o.fillRect(f.sx-f.tw*.3,f.sy-I*1.18,f.tw*.6,I*1.18+6),o.strokeStyle=`rgba(${fe}, ${.42+Q*.3})`,o.lineWidth=1.6*this.cam.zoom,o.beginPath(),o.ellipse(f.sx,f.sy+1,f.tw*(.48+Q*.06),f.th*(.43+Q*.05),0,0,Math.PI*2),o.stroke(),o.strokeStyle=`rgba(${fe}, ${.88+Q*.12})`,o.lineWidth=3*this.cam.zoom,o.beginPath(),o.ellipse(f.sx,f.sy+1,f.tw*(.37+Q*.025),f.th*(.33+Q*.025),0,0,Math.PI*2),o.stroke()}if(!$&&i){let Q=nd(t.facing,this.cam.rotation);o.fillStyle=t.team==="hero"?"rgba(254, 240, 138, 0.92)":"rgba(251, 146, 146, 0.85)",o.beginPath(),o.arc(f.sx+Q.dx*f.tw*.42,f.sy+Q.dy*f.tw*.42,2.8*this.cam.zoom,0,Math.PI*2),o.fill()}$||this.animator.drawStatusAuras(o,t,D,j,f.tw,f.th,I,a,this.cam.zoom);let L=j-I*.88+k-b.hopArc*this.cam.zoom-T+f.th*.14,F=L+I*.88,z=t.flying&&!$?Math.sin(a*5.4+l.bobSeed)*.045:0;if(o.save(),o.translate(D,F),o.rotate(b.tilt+z),o.scale((h?-1:1)*b.scaleX,b.scaleY),o.imageSmoothingEnabled=!0,o.imageSmoothingQuality="high",o.drawImage(H,-I/2,-I*.88,I,I),b.flash>0&&C&&(o.globalAlpha=Math.min(.92,b.flash*4.2)*b.alpha,o.drawImage(C,-I/2,-I*.88,I,I)),o.restore(),r&&!$&&t.alive){let Q=Math.sin(a*5.8)*3.5*this.cam.zoom,re=L-10*this.cam.zoom+Q,fe=7.5*this.cam.zoom,_=8.5*this.cam.zoom;o.save(),o.fillStyle="#fef08a",o.strokeStyle="#1e1b24",o.lineWidth=1.6*this.cam.zoom,o.beginPath(),o.moveTo(D,re+_),o.lineTo(D-fe,re),o.lineTo(D+fe,re),o.closePath(),o.fill(),o.stroke(),o.restore()}if($||!t.alive||!i){o.restore();return}let Y=f.tw*(t.isBoss?.8:.66),te=4.8*this.cam.zoom,V=D-Y/2,le=L-4*this.cam.zoom;o.fillStyle="rgba(16, 22, 36, 0.92)",o.fillRect(V-1.1,le-1.1,Y+2.2,te+2.2),o.strokeStyle="rgba(224, 198, 130, 0.60)",o.lineWidth=.8,o.strokeRect(V-1.1,le-1.1,Y+2.2,te+2.2);let ae=Math.max(0,t.hp/t.maxHp);o.fillStyle=t.team==="hero"?"#63c5ea":t.isBoss?"#d94848":"#e0635a",o.fillRect(V,le,Y*ae,te),t.statuses.shield>0&&(o.fillStyle="rgba(224, 248, 255, 0.94)",o.fillRect(V,le,Y*Math.min(1,t.statuses.shield/t.maxHp),te*.48)),o.save(),o.translate(V-5*this.cam.zoom,le+te/2),o.rotate(Math.PI/4),o.fillStyle=t.emblemBg,o.fillRect(-4.6*this.cam.zoom,-4.6*this.cam.zoom,9.2*this.cam.zoom,9.2*this.cam.zoom),o.strokeStyle="#f3d98c",o.lineWidth=1,o.strokeRect(-4.6*this.cam.zoom,-4.6*this.cam.zoom,9.2*this.cam.zoom,9.2*this.cam.zoom),o.restore();let he=V;if(t.statuses.burn>0&&(o.font=`bold ${Math.round(10*this.cam.zoom)}px sans-serif`,o.fillText("\u{1F525}",he,le-3*this.cam.zoom),he+=13*this.cam.zoom),t.statuses.vulnerable>0&&(o.font=`bold ${Math.round(10*this.cam.zoom)}px sans-serif`,o.fillText("\u26A0",he,le-3*this.cam.zoom)),P){let Q=Math.sin(a*5.8)*3.5*this.cam.zoom,re=le-12*this.cam.zoom+Q,fe=7.5*this.cam.zoom,_=8.5*this.cam.zoom;o.save(),o.fillStyle=t.team==="hero"?"#fef08a":"#fca5a5",o.strokeStyle="#1e1b24",o.lineWidth=1.6*this.cam.zoom,o.beginPath(),o.moveTo(D,re+_),o.lineTo(D-fe,re),o.lineTo(D+fe,re),o.closePath(),o.fill(),o.stroke(),o.restore()}o.restore()}drawKnockbackAndPreview(e,t,a,n,i){let r=this.ctx;for(let p of n.affectedTiles){let m=gt(e.state,p.x,p.y,p.layerId);if(!m)continue;let u=m.elev,h=this.getPaintedCfg(e)?m.offsetZ:void 0,b=this.project(e,p.x,p.y,u,h),f=a.kind==="heal"||a.kind==="buff"||a.kind==="transform";this.getPaintedCfg(e)?this.drawPaintedTileQuad(e,p.x,p.y,u,f?"rgba(74, 222, 128, 0.34)":"rgba(249, 115, 22, 0.36)",f?"rgba(187, 247, 208, 0.96)":"rgba(254, 215, 170, 0.96)",2.2*this.cam.zoom,.9+Math.sin(i*8)*.025,!1,h):this.drawTileHighlight(b.sx,b.sy,b.tw,b.th,f?"rgba(74, 222, 128, 0.34)":"rgba(249, 115, 22, 0.34)",f?"rgba(187, 247, 208, 0.95)":"rgba(254, 215, 170, 0.95)",Math.sin(i*8)),tt(e.state,p.x,p.y,p.layerId)==="barrel-explosive"&&(r.save(),r.font=`800 ${Math.round(11*this.cam.zoom)}px sans-serif`,r.textAlign="center",r.strokeStyle="#1c120d",r.lineWidth=3,r.strokeText("BOOM!",b.sx,b.sy-24*this.cam.zoom),r.fillStyle="#fde047",r.fillText("BOOM!",b.sx,b.sy-24*this.cam.zoom),r.restore())}if(n.chainBlastTiles&&n.chainBlastTiles.length>0){let p=new Set(n.affectedTiles.map(u=>Ie(u.x,u.y,u.layerId))),m=new Set((n.chainBarrelTiles??[]).map(u=>Ie(u.x,u.y,u.layerId)));for(let u of n.chainBlastTiles){let h=Ie(u.x,u.y,u.layerId);if(p.has(h)&&!m.has(h))continue;let b=gt(e.state,u.x,u.y,u.layerId);if(!b)continue;let f=this.getPaintedCfg(e)?b.offsetZ:void 0,g=this.project(e,u.x,u.y,b.elev,f);this.getPaintedCfg(e)?this.drawPaintedTileQuad(e,u.x,u.y,b.elev,"rgba(251, 146, 60, 0.24)","rgba(254, 240, 138, 0.92)",1.8*this.cam.zoom,.84+Math.sin(i*10)*.04,!1,f):this.drawTileHighlight(g.sx,g.sy,g.tw,g.th,"rgba(251, 146, 60, 0.24)","rgba(254, 240, 138, 0.92)",Math.sin(i*10)),m.has(h)&&!p.has(h)&&(r.save(),r.font=`800 ${Math.round(10*this.cam.zoom)}px sans-serif`,r.textAlign="center",r.strokeStyle="#1c120d",r.lineWidth=3,r.strokeText("CADEIA!",g.sx,g.sy-26*this.cam.zoom),r.fillStyle="#fb923c",r.fillText("CADEIA!",g.sx,g.sy-26*this.cam.zoom),r.restore())}}for(let p of n.knockbacks){let m=gt(e.state,p.from.x,p.from.y,p.from.layerId),u=Math.max(0,m?.elev??e.getElev(p.from.x,p.from.y)),h=this.project(e,p.from.x,p.from.y,u,this.getPaintedCfg(e)?m?.offsetZ??0:void 0),b=p.destElev<0?this.project(e,p.to.x,p.to.y,Math.max(0,u-1),this.getPaintedCfg(e)?0:void 0):this.projectRef(e,p.to,p.destElev),f=p.outcome==="ringout"?"QUEDA!":p.outcome==="barrel-boom"?"BOOM!":p.outcome==="collision-unit"||p.outcome==="collision-prop"?`-${p.collisionDmg}`:p.outcome==="fall-drop"?`\u2193 -${p.fallDmg}`:null;ro(r,{sx:h.sx,sy:h.sy-10*this.cam.zoom},{sx:b.sx,sy:b.sy-10*this.cam.zoom},p.outcome,f,i,this.cam.zoom)}let o=new Map;if(n.chainHitTargets)for(let p of n.chainHitTargets)o.set(p.unitId,{dmg:p.dmg,at:p.at});let l=n.affectedTiles[0],d=l?qe(e.state,l.x,l.y,l.layerId):null,c=new Set;if(n.valid)for(let p of n.affectedTiles){let m=qe(e.state,p.x,p.y,p.layerId);if(!m||c.has(m.id))continue;let u=this.projectRef(e,{x:m.x,y:m.y,layerId:m.layerId}),h=u.tw*(m.isBoss?1.62:m.flying?1.48:1.24),b=u.sy-h;if(m.team!==t.team&&(a.kind==="damage"||a.kind==="dash")&&a.dmg){c.add(m.id);let f=!!(d&&m.id===d.id&&n.dmg!==void 0),g=f?null:sn(e.state,t,m,a),v=f?n.dmg:g.dmg,k=f?n.facingTag:g.facingTag,T=f?n.elevModPct:g.elevModPct,I=f?n.lightBonus:g.lightBonus,H=[];k==="backstab"?H.push("\u2605COSTAS"):k==="flank"&&H.push("FLANCO"),T>0&&H.push("\u2191ALT"),I&&H.push("\u2726VOA");let C=o.get(m.id),y=C?`-${v} \u{1F525}-${C.dmg}`:`-${v}`,$=H.join(" ");this.drawConsolidatedDamagePill(u.sx,b,y,$)}else if(m.team===t.team&&(n.heal||n.shield)&&(a.kind==="heal"||a.kind==="buff"||a.kind==="transform"||a.isUltimate&&n.shield)){let f=[];n.heal&&f.push(`+${n.heal} \u2764`),n.shield&&f.push(`+${n.shield} \u{1F6E1}`),f.length>0&&(c.add(m.id),this.drawSinglePreviewPill(u.sx,b,f.join(" "),"rgba(12, 26, 32, 0.90)",n.heal?"rgba(110, 231, 183, 0.92)":"rgba(125, 211, 252, 0.92)",n.heal?"#a7f3d0":"#bae6fd",18))}}for(let[p,m]of o){if(c.has(p))continue;let u=qe(e.state,m.at.x,m.at.y,m.at.layerId),h=this.projectRef(e,m.at),b=h.tw*(u?.isBoss?1.62:u?.flying?1.48:1.24);this.drawSinglePreviewPill(h.sx,h.sy-b,`\u{1F525} -${m.dmg}`,"rgba(28, 14, 10, 0.90)","rgba(251, 146, 60, 0.92)","#fed7aa",17)}}drawSinglePreviewPill(e,t,a,n,i,r,o){let l=this.ctx,d=this.cam.zoom,c=Math.round(o*d),p=7*d,m=Math.round(6*d);l.save(),l.font=`800 ${Math.round(10.5*d)}px Inter, sans-serif`,l.textAlign="center",l.textBaseline="middle";let u=l.measureText(a).width+p*2;l.fillStyle=n,l.strokeStyle=i,l.lineWidth=1.2,l.beginPath(),l.roundRect(e-u/2,t,u,c,m),l.fill(),l.stroke(),l.fillStyle=r,l.fillText(a,e,t+c/2+.5),l.restore()}drawConsolidatedDamagePill(e,t,a,n){if(!n){this.drawSinglePreviewPill(e,t,`\u2694 ${a}`,"rgba(26, 14, 18, 0.90)","rgba(252, 165, 165, 0.92)","#fecaca",18);return}let i=this.ctx,r=this.cam.zoom,o=Math.round(18*r),l=7*r,d=Math.round(6*r);i.save(),i.font=`800 ${Math.round(10.5*r)}px Inter, sans-serif`,i.textBaseline="middle";let c=`${a} `,p=i.measureText(c).width,m=i.measureText(n).width,u=p+m,h=u+l*2,b=e-u/2;i.fillStyle="rgba(20, 16, 26, 0.92)",i.strokeStyle="rgba(250, 204, 21, 0.90)",i.lineWidth=1.2,i.beginPath(),i.roundRect(e-h/2,t,h,o,d),i.fill(),i.stroke(),i.textAlign="left",i.fillStyle="#fecaca",i.fillText(c,b,t+o/2+.5),i.fillStyle="#fde047",i.fillText(n,b+p,t+o/2+.5),i.restore()}render(e,t,a,n){let i=a*this.speedScale,r=i;this.hitstopT>0&&(this.hitstopT-=i,r=i*.14);let o=e.state.stage.theme,l=this.ctx,d=id[o]??id.morning,c=this.getPaintedCfg(e);this.lastPaintedCfg=c,c&&Gn(c,this.cam,this.width,this.height),l.clearRect(0,0,this.width,this.height),this.atmosphere.update(i,n,o),this.vfx.update(r),this.camFxZoom*=Math.pow(.03,i),this.camFxX*=Math.pow(.04,i),this.camFxY*=Math.pow(.04,i),this.camFxZoom<5e-4&&(this.camFxZoom=0);let p=e.state.stage.skyBackgroundUrl,m=p&&this.bank.stageBgs[p]||this.bank.bg;if(m&&m.complete&&m.naturalWidth>0){let D=m.naturalWidth,j=m.naturalHeight,B=Math.max(this.width/D,this.height/j)*1.08,P=D*B,L=j*B,F=(this.width-P)/2+this.cam.panX*.08,z=(this.height-L)/2+this.cam.panY*.06;l.drawImage(m,F,z,P,L)}if(this.atmosphere.drawBehindBoard(l,this.width,this.height,n,o,this.cam.panX,this.cam.panY,!!c),l.save(),this.camFxZoom>5e-4&&(l.translate(this.width/2+this.camFxX,this.height/2+this.camFxY),l.scale(1+this.camFxZoom,1+this.camFxZoom),l.translate(-this.width/2,-this.height/2)),this.shakeT>0&&(this.shakeT-=i,l.translate((Math.random()-.5)*this.shakeMag*2,(Math.random()-.5)*this.shakeMag*2)),c){let D=c.imageUrl?this.bank.stageBgs[c.imageUrl]:null,j=Ht(c,this.cam,this.width,this.height);if(D&&D.complete&&D.naturalWidth>0&&(l.save(),l.globalAlpha=c.floorOpacity??1,l.drawImage(D,j.x,j.y,j.w,j.h),l.restore()),c.waterfallSpot){let B=j.x+c.waterfallSpot.u*j.w,P=j.y+c.waterfallSpot.v*j.h,L=c.waterfallSpot.widthU*j.w;this.atmosphere.drawPaintedWaterfallFX(l,B,P,L,n)}}let u=un();if(this.ambientSparkAcc+=i,this.ambientSparkAcc>=(u?.6:.22)){this.ambientSparkAcc=0;let D=this.getStageTilesCached(e).tiles;for(let j of D){let B=tt(e.state,j.x,j.y,j.layerId||void 0);if(B==="barrel-explosive"&&Math.random()<.45){let P=this.project(e,j.x,j.y,j.elev,c?j.offsetZ:void 0);this.vfx.playAmbientBarrelSpark(P.sx+P.tw*.14,P.sy-P.tw*.56,this.cam.zoom)}else if(B==="shrine"&&Math.random()<.55){let P=this.project(e,j.x,j.y,j.elev,c?j.offsetZ:void 0);this.vfx.playShrineSpark(P.sx,P.sy-P.tw*.52,this.cam.zoom)}}}c||this.drawIslandUnderbelly(e,d);let h=e.getActive(),b=hi.EMPTY_TILE_SET,f=hi.EMPTY_TILE_SET,g=new Set,v=t.selectedSkillId?e.getActiveSkill(t.selectedSkillId):null;if(t.deployMode&&t.deployTiles)for(let D of t.deployTiles){let B=(gt(e.state,D.x,D.y,D.layerId)?.layerId??D.layerId)||void 0;g.add(Ie(D.x,D.y,B))}let k=!t.deployMode&&t.started&&!e.state.ended&&h&&h.team==="hero"&&!t.busy&&!t.autoMode,T="";if(k&&h){if(T=this.buildBattleStateSig(e,h),t.mode==="move"&&h.pm>0){if(T!==this.cachedReachSig){this.cachedReachSig=T;let D=e.getReachableForActive();this.cachedReachNodes=D;let j=new Set;for(let B of D)j.add(Ie(B.x,B.y,B.layerId));this.cachedMoveSet=j}b=this.cachedMoveSet}else if(t.mode==="skill"&&v){let D=`${T}|${v.id}:${v.level}`;if(D!==this.cachedSkillTilesSig){this.cachedSkillTilesSig=D;let j=new Set;for(let B of e.getSkillTilesForActive(v.id))j.add(Ie(B.x,B.y,B.layerId));this.cachedAtkSet=j}f=this.cachedAtkSet}}let I=k&&t.mode==="skill"&&v?t.pendingTargetTile??t.hoverTile:null,H=null;if(k&&t.mode==="skill"&&v&&I){let D=`${T}|${v.id}:${v.level}|${I.x},${I.y},${I.layerId??""}`;if(D!==this.lastHoverPreviewKey){this.lastHoverPreviewKey=D;let j=e.preview(v.id,I);this.cachedHoverPreview=j;let B=new Set;if(j?.valid)for(let P of j.affectedTiles)B.add(Ie(P.x,P.y,P.layerId));this.cachedPreviewAffectedKeys=B}H=this.cachedHoverPreview}let C=e.state.gridSize,y=Math.sin(n*4.2),$=.5+Math.sin(n*4.6)*.5;if(c&&(this.vfx.drawDecals(l),this.vfx.drawBack(l)),c){let{buckets:D}=this.getStageTilesCached(e);for(let j=0;j<=(C-1)*2;j++){let B=D.get(j);if(B){for(let L of B){let{x:F,y:z,elev:Y,offsetZ:te}=L,V=L.layerId||void 0,le=Ie(F,z,V);if(b.has(le)&&this.drawPaintedTileQuad(e,F,z,Y,"rgba(56, 152, 248, 0.34)","rgba(186, 230, 253, 0.96)",2.2*this.cam.zoom,.88+y*.025,!1,te),f.has(le)&&v){let Q=v.kind==="heal"||v.kind==="buff"||v.kind==="transform",re=v.kind==="leap";if(this.drawPaintedTileQuad(e,F,z,Y,Q?"rgba(74, 222, 128, 0.32)":re?"rgba(56, 189, 248, 0.32)":"rgba(220, 74, 68, 0.36)",Q?"rgba(187, 247, 208, 0.96)":re?"rgba(186, 230, 253, 0.96)":"rgba(254, 202, 202, 0.96)",2.2*this.cam.zoom,.88+y*.025,!1,te),h&&(v.kind==="damage"||v.kind==="dash")&&!(H?.valid&&this.cachedPreviewAffectedKeys.has(le))){let fe=qe(e.state,F,z,V);if(fe&&fe.team!==h.team){let _=Zo({x:h.x,y:h.y},{x:fe.x,y:fe.y},fe.facing),ce=tn(e.state,h)>tn(e.state,fe);if(_.tag==="backstab"||ce){let de=this.project(e,F,z,Y,te),je=_.tag==="backstab"?"\u2605 COSTAS":"\u2191 ALT+";l.save(),l.font=`800 ${Math.round(9.5*this.cam.zoom)}px Inter, sans-serif`,l.textAlign="center",l.strokeStyle="rgba(16, 20, 32, 0.92)",l.lineWidth=3,l.strokeText(je,de.sx,de.sy+de.th*.34),l.fillStyle=_.tag==="backstab"?"#fde047":"#86efac",l.fillText(je,de.sx,de.sy+de.th*.34),l.restore()}}}}let ae=this.matchesTileRef(t.hoverTile,F,z,V),he=t.deployMode&&g.has(le);if(he){let Q=qe(e.state,F,z,V),re=!!(Q&&Q.team==="hero"&&t.selectedDeployHeroId===Q.id);this.drawPaintedTileQuad(e,F,z,Y,ae?"rgba(254, 243, 199, 0.50)":"rgba(56, 189, 248, 0.34)",ae?"#ffffff":`rgba(254, 240, 138, ${.8+$*.2})`,(ae?2.8:2.2)*this.cam.zoom,.9+y*.02,!1,te);let fe=this.project(e,F,z,Y,te);this.drawDeployTileOverlay(fe.sx,fe.sy,fe.tw,fe.th,Q,re,ae,n)}ae&&!he&&this.drawPaintedTileQuad(e,F,z,Y,"rgba(255, 252, 224, 0.36)","#ffffff",2.4*this.cam.zoom,.92,!1,te)}for(let L of B){let F=L.layerId||void 0,z=tt(e.state,L.x,L.y,F);z&&this.drawProp(e,L.x,L.y,L.elev,z,n,L.offsetZ)}}let P=[];for(let L of e.state.units){if(!L.alive&&!L.falling)continue;let F=this.ensureVisual(e,L);if(F.fallT>0){j===(C-1)*2&&P.push({u:L,sy:1/0});continue}if(Math.round(F.x)+Math.round(F.y)===j){let z=this.project(e,F.x,F.y,F.z,F.offZ);P.push({u:L,sy:z.sy})}}P.sort((L,F)=>L.sy-F.sy);for(let L of P){let F=!!(t.deployMode&&t.selectedDeployHeroId===L.u.id);this.drawUnit(e,L.u,n,r,t.started,F)}}}else{for(let D=0;D<=(C-1)*2;D++)for(let j=0;j<C;j++){let B=D-j;if(B<0||B>=C)continue;let P=j,L=B,F=C-1;switch(this.cam.rotation){case 0:P=j,L=B;break;case 1:P=B,L=F-j;break;case 2:P=F-j,L=F-B;break;case 3:P=F-B,L=j;break}let z=e.getElev(P,L);if(z<0)continue;let Y=`${P},${L}`;this.drawBlock(e,P,L,z,n,d);let te=this.project(e,P,L,z);if(b.has(Y)&&this.drawTileHighlight(te.sx,te.sy,te.tw,te.th,"rgba(56, 152, 248, 0.34)","rgba(186, 230, 253, 0.96)",y),f.has(Y)&&v){let ae=v.kind==="heal"||v.kind==="buff"||v.kind==="transform",he=v.kind==="leap";this.drawTileHighlight(te.sx,te.sy,te.tw,te.th,ae?"rgba(74, 222, 128, 0.30)":he?"rgba(56, 189, 248, 0.30)":"rgba(220, 74, 68, 0.32)",ae?"rgba(187, 247, 208, 0.92)":he?"rgba(186, 230, 253, 0.92)":"rgba(254, 202, 202, 0.94)",y)}let V=!!(t.hoverTile&&t.hoverTile.x===P&&t.hoverTile.y===L),le=!!(t.deployMode&&g.has(Y));if(le){let ae=qe(e.state,P,L),he=!!(ae&&ae.team==="hero"&&t.selectedDeployHeroId===ae.id);this.drawTileHighlight(te.sx,te.sy,te.tw,te.th,V?"rgba(254, 243, 199, 0.50)":"rgba(56, 189, 248, 0.34)",V?"#ffffff":`rgba(254, 240, 138, ${.8+$*.2})`,y),this.drawDeployTileOverlay(te.sx,te.sy,te.tw,te.th,ae,he,V,n)}V&&!le&&this.drawTileHighlight(te.sx,te.sy,te.tw,te.th,"rgba(255, 250, 214, 0.38)","#ffffff",.4)}this.vfx.drawDecals(l),this.vfx.drawBack(l);for(let D=0;D<=(C-1)*2;D++){for(let j=0;j<C;j++){let B=D-j;if(B<0||B>=C)continue;let P=j,L=B,F=C-1;switch(this.cam.rotation){case 0:P=j,L=B;break;case 1:P=B,L=F-j;break;case 2:P=F-j,L=F-B;break;case 3:P=F-B,L=j;break}let z=e.getElev(P,L);if(z<0)continue;let Y=tt(e.state,P,L);Y&&this.drawProp(e,P,L,z,Y,n)}for(let j of e.state.units){if(!j.alive&&!j.falling)continue;let B=this.ensureVisual(e,j),P=!!(t.deployMode&&t.selectedDeployHeroId===j.id);if(B.fallT>0){D===(C-1)*2&&this.drawUnit(e,j,n,r,t.started,P);continue}let L=Is(Math.round(B.x),Math.round(B.y),C,this.cam.rotation);L.x+L.y===D&&this.drawUnit(e,j,n,r,t.started,P)}}}if(k&&t.mode==="move"&&h.pm>0&&t.hoverTile){let D=this.cachedReachNodes.find(j=>j.x===t.hoverTile.x&&j.y===t.hoverTile.y&&(!t.hoverTile.layerId||j.layerId===t.hoverTile.layerId));if(D&&D.path.length>1){let j=D.path.map(B=>{let P=this.projectRef(e,B);return{sx:P.sx,sy:P.sy}});Kl(l,j,n,this.cam.zoom)}t.pendingTargetTile&&this.drawPendingTargetReticle(e,t.pendingTargetTile,n)}if(k&&t.mode==="skill"&&v&&h&&I&&(H&&this.drawKnockbackAndPreview(e,h,v,H,n),t.pendingTargetTile&&this.drawPendingTargetReticle(e,t.pendingTargetTile,n)),(t.started||t.deployMode)&&t.hoverTile&&e.getElev(t.hoverTile.x,t.hoverTile.y,t.hoverTile.layerId)>=0&&!t.busy){let D=this.projectRef(e,t.hoverTile),j=D.sy-12*this.cam.zoom+Math.sin(n*6)*2.5;l.fillStyle="#fffdf2",l.strokeStyle="#3b2e26",l.lineWidth=1,l.beginPath(),l.moveTo(D.sx,j),l.lineTo(D.sx-6*this.cam.zoom,j-7.5*this.cam.zoom),l.lineTo(D.sx+6*this.cam.zoom,j-7.5*this.cam.zoom),l.closePath(),l.fill(),l.stroke()}this.vfx.drawFront(l),l.restore(),u||this.atmosphere.drawInFrontOfBoard(l,this.width,this.height,n,o),this.vfx.drawScreenOverlay(l,this.width,this.height)}};S(hi,"EMPTY_TILE_SET",new Set);var mo=hi;var od="juno-shared-ui-css",Oc=`
/* \u2500\u2500 Cr\xF4nicas de Juno: Shared UI Tokens & Primitives \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
:root {
  --juno-gold: #dfc37d;
  --juno-gold-bright: #fae3a2;
  --juno-gold-vivid: #fde047;
  --juno-panel: linear-gradient(155deg, rgba(22, 33, 54, 0.96), rgba(11, 17, 30, 0.98));
  --juno-panel-elevated: linear-gradient(155deg, rgba(28, 41, 64, 0.97), rgba(13, 20, 35, 0.99));
  --juno-panel-solid: #111a2c;
  --juno-surface: rgba(11, 17, 30, 0.84);
  --juno-border: rgba(223, 195, 125, 0.68);
  --juno-border-subtle: rgba(223, 195, 125, 0.28);
  --juno-text: #f8f5ec;
  --juno-text-muted: #9eb0c9;
  --juno-font-sans: "Segoe UI", "Inter", system-ui, -apple-system, sans-serif;
  --juno-font-title: Georgia, "Cinzel", "Times New Roman", serif;
}

/* Custom Scrollbar (Modern standard + WebKit fallback) */
.juno-scroll {
  --juno-sb-thumb: rgba(223, 195, 125, 0.64);
  --juno-sb-track: rgba(9, 14, 24, 0.78);
  scrollbar-color: var(--juno-sb-thumb) var(--juno-sb-track);
  scrollbar-width: thin;
}

@supports not (scrollbar-color: auto) {
  .juno-scroll {
    scrollbar-width: auto;
  }
  .juno-scroll::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }
  .juno-scroll::-webkit-scrollbar-track {
    background: var(--juno-sb-track);
    border-radius: 999px;
  }
  .juno-scroll::-webkit-scrollbar-thumb {
    background: var(--juno-sb-thumb);
    border-radius: 999px;
    border: 1px solid rgba(11, 17, 30, 0.7);
  }
  .juno-scroll::-webkit-scrollbar-thumb:hover {
    background: rgba(250, 227, 162, 0.85);
  }
}

/* Shared Commercial Buttons */
.juno-btn-gold {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border-radius: 10px;
  border: 1px solid #fef3c7;
  background: linear-gradient(125deg, #f7db8c 0%, #dda12d 48%, #f9eaad 62%, #b67712 100%);
  background-size: 200% 100%;
  color: #17141d;
  font-family: var(--juno-font-title);
  font-weight: 800;
  letter-spacing: 0.06em;
  cursor: pointer;
  box-shadow: 0 8px 22px rgba(217, 145, 24, 0.34), inset 0 1px 0 rgba(255, 252, 232, 0.55);
  transition: filter 0.14s ease, transform 0.14s ease, box-shadow 0.14s ease;
}
.juno-btn-gold:hover:not(:disabled) {
  filter: brightness(1.07);
  transform: translateY(-1px);
  box-shadow: 0 10px 26px rgba(245, 158, 11, 0.44), inset 0 1px 0 rgba(255, 252, 232, 0.7);
}
.juno-btn-gold:active:not(:disabled) {
  transform: translateY(0);
}
.juno-btn-gold:disabled {
  opacity: 0.4;
  cursor: not-allowed;
  filter: grayscale(0.7);
  box-shadow: none;
  background: rgba(51, 65, 85, 0.82);
  border-color: rgba(148, 163, 184, 0.42);
  color: #cbd5e1;
}

.juno-btn-glass {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  border-radius: 10px;
  border: 1px solid var(--juno-border);
  background: linear-gradient(155deg, rgba(24, 35, 56, 0.94), rgba(12, 18, 32, 0.96));
  color: #faeed0;
  font-family: var(--juno-font-sans);
  font-weight: 700;
  text-decoration: none;
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.38), inset 0 1px 0 rgba(255, 245, 212, 0.1);
  transition: filter 0.14s ease, border-color 0.14s ease, transform 0.14s ease;
}
.juno-btn-glass:hover:not(:disabled) {
  border-color: var(--juno-gold-bright);
  filter: brightness(1.13);
  transform: translateY(-1px);
}
.juno-btn-glass:active:not(:disabled) {
  transform: translateY(0);
}
.juno-btn-glass:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.juno-btn-gold:focus-visible,
.juno-btn-glass:focus-visible {
  outline: 2px solid var(--juno-gold-vivid);
  outline-offset: 2px;
}

/* \u2500\u2500 Mobile / Touch Shared Tokens & Safe-Area Defaults \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
:root {
  --juno-safe-top: env(safe-area-inset-top, 0px);
  --juno-safe-right: env(safe-area-inset-right, 0px);
  --juno-safe-bottom: env(safe-area-inset-bottom, 0px);
  --juno-safe-left: env(safe-area-inset-left, 0px);
  --juno-app-h: var(--app-h, 100dvh);
}

html.is-touch .juno-scroll {
  -webkit-overflow-scrolling: touch;
  overscroll-behavior: contain;
}

@media (pointer: coarse) {
  .juno-scroll {
    -webkit-overflow-scrolling: touch;
    overscroll-behavior: contain;
  }
}

html.is-touch button,
html.is-touch a,
html.is-touch select,
html.is-touch [role="button"] {
  -webkit-tap-highlight-color: transparent;
  touch-action: manipulation;
}

html.is-touch .juno-btn-gold,
html.is-touch .juno-btn-glass {
  min-height: 44px;
}

@media (pointer: coarse) {
  .juno-btn-gold,
  .juno-btn-glass {
    min-height: 44px;
  }
}
`;function Tt(){if(typeof document>"u"||document.getElementById(od))return;let s=document.createElement("style");s.id=od,s.textContent=Oc,document.head.appendChild(s)}function Mt(s){let e=String(s??"").trim();return e?e.replace(/^(?:Fase|Stage)\s+\d+\s*[-:•]\s*/i,"").replace(/\s+v\d+(?:\.\d+)?$/i,"").trim()||e:""}function W(s){return String(s??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function bn(s){if(s.setAttribute("closedby","any"),!("closedBy"in HTMLDialogElement.prototype)){let e=!1,t=a=>{let n=s.getBoundingClientRect();return a.clientX<n.left||a.clientX>n.right||a.clientY<n.top||a.clientY>n.bottom};s.addEventListener("pointerdown",a=>{e=t(a)}),s.addEventListener("pointerup",a=>{e&&t(a)&&s.close(),e=!1})}s.addEventListener("close",()=>{s.returnValue=""})}var sd="juno-skill-tooltip-css",_e="junoSkillTooltip",rd={physical:{label:"F\xEDsico",color:"#e2e8f0",bg:"rgba(100, 116, 139, 0.28)",border:"rgba(148, 163, 184, 0.45)"},light:{label:"Luz",color:"#fef08a",bg:"rgba(202, 138, 4, 0.26)",border:"rgba(250, 204, 21, 0.55)"},wind:{label:"Vento",color:"#86efac",bg:"rgba(22, 163, 74, 0.25)",border:"rgba(74, 222, 128, 0.5)"},fire:{label:"Fogo",color:"#fdba74",bg:"rgba(234, 88, 12, 0.28)",border:"rgba(251, 146, 60, 0.55)"},storm:{label:"Raio",color:"#93c5fd",bg:"rgba(37, 99, 235, 0.28)",border:"rgba(96, 165, 250, 0.55)"},dark:{label:"Trevas",color:"#d8b4fe",bg:"rgba(88, 28, 135, 0.3)",border:"rgba(192, 132, 252, 0.55)"},water:{label:"\xC1gua",color:"#7dd3fc",bg:"rgba(2, 132, 199, 0.28)",border:"rgba(56, 189, 248, 0.55)"},nature:{label:"Natureza",color:"#86efac",bg:"rgba(21, 128, 61, 0.28)",border:"rgba(74, 222, 128, 0.55)"}},_c={single:"Alvo \xDAnico",cross:"Cruz",cross2:"Grande Cruz",global:"Global"},zc={human:"Humana",wolf:"Lobo",bear:"Urso"},Nc=`
/* \u2500\u2500 Cr\xF4nicas de Juno: Hover Skill Tooltip \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
#${_e} {
  position: fixed;
  z-index: 220;
  width: min(336px, calc(100vw - 16px));
  padding: 12px 13px 11px;
  border-radius: 12px;
  pointer-events: none;
  color: var(--juno-text, #f8f5ec);
  font-family: var(--juno-font-sans, "Segoe UI", "Inter", system-ui, -apple-system, sans-serif);
  background: var(--juno-panel-elevated, linear-gradient(155deg, rgba(24, 35, 56, 0.98), rgba(11, 17, 30, 0.99)));
  border: 1.5px solid var(--juno-border, rgba(229, 201, 132, 0.82));
  box-shadow:
    0 16px 38px rgba(0, 0, 0, 0.72),
    0 0 18px rgba(223, 195, 125, 0.14),
    inset 0 1px 0 rgba(255, 246, 214, 0.16);
  opacity: 0;
  transform: translateY(4px) scale(0.98);
  transition: opacity 0.14s ease-out, transform 0.14s ease-out;
}
#${_e}.compact {
  width: min(256px, calc(100vw - 16px));
  padding: 8px 10px;
  border-radius: 10px;
  box-shadow:
    0 12px 28px rgba(0, 0, 0, 0.74),
    inset 0 1px 0 rgba(255, 246, 214, 0.14);
}
#${_e}.visible {
  opacity: 1;
  transform: translateY(0) scale(1);
}
#${_e}.hidden {
  display: none;
}
.jst-head {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding-bottom: 8px;
  border-bottom: 1px solid rgba(223, 195, 125, 0.24);
}
#${_e}.compact .jst-head {
  gap: 8px;
  padding-bottom: 6px;
}
.jst-icon {
  width: 38px;
  height: 38px;
  border-radius: 9px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 19px;
  flex-shrink: 0;
  background: rgba(10, 16, 28, 0.92);
  border: 1.5px solid var(--jst-accent, rgba(223, 195, 125, 0.75));
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.42);
}
#${_e}.compact .jst-icon {
  width: 30px;
  height: 30px;
  border-radius: 7px;
  font-size: 15px;
}
.jst-head-meta {
  flex: 1;
  min-width: 0;
}
.jst-title-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 6px;
}
.jst-name {
  font-family: var(--juno-font-title, Georgia, "Cinzel", "Times New Roman", serif);
  font-size: 14.5px;
  font-weight: 700;
  color: var(--juno-gold-bright, #fae3a2);
  line-height: 1.2;
}
#${_e}.compact .jst-name {
  font-size: 13px;
}
.jst-lvl {
  font-size: 10.5px;
  font-weight: 800;
  padding: 1px 6px;
  border-radius: 999px;
  background: rgba(234, 179, 8, 0.18);
  border: 1px solid rgba(250, 204, 21, 0.55);
  color: #fef08a;
  white-space: nowrap;
}
#${_e}.compact .jst-lvl {
  font-size: 9.5px;
  padding: 1px 5px;
}
.jst-lvl.unlearned {
  background: rgba(51, 65, 85, 0.55);
  border-color: rgba(148, 163, 184, 0.42);
  color: #cbd5e1;
}
.jst-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-top: 5px;
}
#${_e}.compact .jst-badges {
  margin-top: 4px;
  gap: 3px;
}
.jst-pill {
  font-size: 9.5px;
  font-weight: 800;
  padding: 1.5px 6px;
  border-radius: 999px;
  letter-spacing: 0.25px;
  border: 1px solid rgba(223, 195, 125, 0.35);
  background: rgba(16, 24, 40, 0.88);
  color: #e2e8f0;
}
#${_e}.compact .jst-pill {
  font-size: 9px;
  padding: 1px 5px;
}
.jst-pill.kind-active { background: rgba(196, 134, 24, 0.25); border-color: rgba(245, 158, 11, 0.55); color: #fde68a; }
.jst-pill.kind-passive { background: rgba(14, 116, 144, 0.32); border-color: rgba(56, 189, 248, 0.55); color: #bae6fd; }
.jst-pill.kind-ult { background: rgba(180, 83, 9, 0.42); border-color: #fde047; color: #fffbeb; }
.jst-pill.equipped { background: rgba(16, 185, 129, 0.22); border-color: rgba(52, 211, 153, 0.55); color: #a7f3d0; }

.jst-specs {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  margin-top: 8px;
}
#${_e}.compact .jst-specs {
  gap: 4px;
  margin-top: 6px;
}
.jst-spec {
  font-size: 10.5px;
  font-weight: 700;
  padding: 3px 7px;
  border-radius: 6px;
  background: rgba(10, 16, 28, 0.78);
  border: 1px solid rgba(148, 163, 184, 0.26);
  color: #f8f5ec;
}
#${_e}.compact .jst-spec {
  font-size: 9.8px;
  padding: 2px 5.5px;
  border-radius: 5px;
}
.jst-spec.pa { border-color: rgba(56, 189, 248, 0.45); color: #bae6fd; }
.jst-spec.dmg { border-color: rgba(248, 113, 113, 0.45); color: #fecaca; }
.jst-spec.heal { border-color: rgba(52, 211, 153, 0.45); color: #a7f3d0; }
.jst-spec.shield { border-color: rgba(125, 211, 252, 0.45); color: #e0f2fe; }
.jst-spec.kb { border-color: rgba(251, 146, 60, 0.5); color: #fed7aa; }
.jst-spec.extra { border-color: rgba(250, 204, 21, 0.4); color: #fef08a; }

.jst-desc {
  margin: 8px 0 0;
  font-size: 11.5px;
  line-height: 1.42;
  color: #dce6f5;
}
#${_e}.compact .jst-desc {
  margin-top: 6px;
  font-size: 10.8px;
  line-height: 1.35;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  line-clamp: 2;
  overflow: clip;
}
.jst-levels {
  margin-top: 9px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding-top: 8px;
  border-top: 1px solid rgba(223, 195, 125, 0.2);
}
.jst-lvl-row {
  display: flex;
  align-items: baseline;
  gap: 7px;
  padding: 4px 7px;
  border-radius: 7px;
  font-size: 10.5px;
  line-height: 1.3;
  background: rgba(10, 15, 26, 0.62);
  border: 1px solid rgba(148, 163, 184, 0.16);
  color: #9fb0c8;
}
.jst-lvl-row.current {
  background: linear-gradient(90deg, rgba(164, 114, 24, 0.28), rgba(32, 46, 72, 0.85));
  border-color: rgba(250, 224, 130, 0.72);
  color: #fff8e6;
  font-weight: 700;
  box-shadow: 0 0 10px rgba(250, 204, 21, 0.14);
}
.jst-lvl-tag {
  font-size: 9.5px;
  font-weight: 800;
  padding: 1px 5px;
  border-radius: 4px;
  background: rgba(15, 23, 42, 0.9);
  color: #cbd5e1;
  flex-shrink: 0;
}
.jst-lvl-row.current .jst-lvl-tag {
  background: #facc15;
  color: #17141d;
}
.jst-note {
  margin-top: 7px;
  padding: 5px 8px;
  border-radius: 7px;
  font-size: 10.5px;
  font-weight: 600;
  color: #fde68a;
  background: rgba(180, 120, 20, 0.18);
  border: 1px solid rgba(250, 204, 21, 0.35);
}
#${_e}.compact .jst-note {
  margin-top: 6px;
  padding: 4px 7px;
  font-size: 10px;
}

.jst-close {
  display: none;
  width: 36px;
  height: 36px;
  min-width: 36px;
  min-height: 36px;
  margin: -4px -4px 0 2px;
  border-radius: 999px;
  border: 1px solid rgba(223, 195, 125, 0.55);
  background: rgba(14, 21, 36, 0.94);
  color: #f8f5ec;
  font-size: 18px;
  line-height: 1;
  cursor: pointer;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
#${_e}.touch-open {
  pointer-events: auto;
}
#${_e}.touch-open .jst-close {
  display: inline-flex;
}

/* Mobile bottom-sheet presentation when opened via touch on short/narrow screens */
html.is-short #${_e}.touch-open,
html.is-narrow #${_e}.touch-open {
  left: 50% !important;
  top: auto !important;
  bottom: max(10px, env(safe-area-inset-bottom, 0px)) !important;
  width: min(520px, calc(100vw - 20px - env(safe-area-inset-left, 0px) - env(safe-area-inset-right, 0px)));
  max-height: calc(var(--app-h, 100dvh) - 24px - env(safe-area-inset-top, 0px) - env(safe-area-inset-bottom, 0px));
  overflow-y: auto;
  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;
  padding: 12px 14px;
  border-radius: 14px;
  transform: translateX(-50%) translateY(8px);
}
html.is-short #${_e}.touch-open.visible,
html.is-narrow #${_e}.touch-open.visible {
  transform: translateX(-50%) translateY(0);
}
html.is-short #${_e}.touch-open.compact,
html.is-narrow #${_e}.touch-open.compact {
  width: min(460px, calc(100vw - 20px - env(safe-area-inset-left, 0px) - env(safe-area-inset-right, 0px)));
}
html.is-short #${_e}.touch-open.compact .jst-desc,
html.is-narrow #${_e}.touch-open.compact .jst-desc {
  -webkit-line-clamp: unset;
  line-clamp: unset;
  overflow: visible;
}
html.is-short #${_e}.touch-open .jst-close,
html.is-narrow #${_e}.touch-open .jst-close {
  width: 44px;
  height: 44px;
  min-width: 44px;
  min-height: 44px;
}

@media (max-height: 500px) {
  #${_e} {
    max-height: calc(var(--app-h, 100dvh) - 16px);
    overflow-y: auto;
  }
}

@media (prefers-reduced-motion: reduce) {
  #${_e} {
    transition: none;
  }
}
`,Et=null,fi=null,Zt=null,xn=!1,ld=!1;function pd(){if(typeof document>"u"||(Tt(),document.getElementById(sd)))return;let s=document.createElement("style");s.id=sd,s.textContent=Nc,document.head.appendChild(s)}function Fc(){if(pd(),Et&&Et.isConnected)return Et;let s=document.getElementById(_e);if(s)return Et=s,s;let e=document.createElement("div");return e.id=_e,e.className="hidden",e.setAttribute("role","tooltip"),e.setAttribute("aria-hidden","true"),document.body.appendChild(e),Et=e,ld||(ld=!0,window.addEventListener("blur",ct),window.addEventListener("scroll",t=>{xn&&Et&&t.target instanceof Node&&Et.contains(t.target)||ct()},!0),document.addEventListener("pointerdown",t=>{if(!xn||!Et||Et.classList.contains("hidden"))return;let a=t.target;a&&(Et.contains(a)||Zt&&Zt.contains(a)||ct())},!0),window.addEventListener("keydown",t=>{t.key==="Escape"&&ct()},!0)),e}function Vc(s,e="#dfc37d"){let t=s.trim();return/^#[0-9a-fA-F]{3,8}$/.test(t)||/^(rgba?|hsla?)\(\s*[\d.,\s/%+-]+\)$/.test(t)?t:e}function Gc(s,e){return s.isPassive?"Passiva":s.selfCastOnly&&e.maxRange===0?"Pr\xF3prio":e.minRange===e.maxRange?`Alc ${e.minRange}`:`Alc ${e.minRange}\u2013${e.maxRange}`}function Uc(s,e,t){let a=[];s.isUltimate?a.push({text:"\u26A1 0 PA \u2022 100% F\xFAria",cls:"pa"}):s.isPassive?a.push({text:t?"\u25C8 Passiva":"\u25C8 Passiva (0 PA)",cls:"pa"}):a.push({text:`\u25C6 ${e.pa} PA`,cls:"pa"}),a.push({text:Gc(s,e),cls:""});let n=_c[e.aoe??"single"];if(a.push({text:`\u25CE ${n}`,cls:""}),t||(s.requiresLine&&a.push({text:"Linha Reta",cls:""}),s.requiresLoS&&a.push({text:"Linha de Vis\xE3o",cls:""}),s.arcShot&&a.push({text:"Tiro em Arco",cls:""})),e.dmg&&a.push({text:`\u2694 ${e.dmg} Dano`,cls:"dmg"}),e.heal&&a.push({text:`\u271A +${e.heal} Cura`,cls:"heal"}),e.shield&&a.push({text:`\u{1F6E1} +${e.shield} Escudo`,cls:"shield"}),e.kb&&a.push({text:`\u21C4 Empurr\xE3o ${e.kb}`,cls:"kb"}),e.pull&&a.push({text:`\u{1FA9D} Puxa ${e.pull} tile${e.pull>1?"s":""}`,cls:"kb"}),e.summonProp==="barrel-explosive"&&a.push({text:"\u{1F6E2} Planta Barril",cls:"extra"}),e.grantPm&&a.push({text:`\xBB +${e.grantPm} PM`,cls:"extra"}),e.dmg||e.heal){let i=s.statType??(s.arcShot&&s.element==="wind"?"rangedAtk":s.element==="physical"?"atk":"matk"),r=i==="atk"?"\u2694 Escala: ATK (FOR)":i==="rangedAtk"?"\u{1F3F9} Escala: DIST (DES)":i==="adaptive"?"\u2726 Adaptativo (Maior ATK/MATK/DIST)":i==="hybrid"?"\u2726 H\xEDbrido (70% Maior + 30% Menor ATK/MATK)":"\u2726 Escala: MATK (INT)";a.push({text:r,cls:"extra"}),e.dmg&&a.push({text:"\u2605 Cr\xEDtico via SOR (+50%)",cls:"extra"}),e.heal&&i!=="matk"&&a.push({text:"\u271A Cura escala c/ MATK (INT)",cls:"heal"})}return e.appliesVulnerable&&a.push({text:`\u26A0 Vulner\xE1vel (${e.appliesVulnerable}t)`,cls:"extra"}),e.appliesBurn&&a.push({text:`\u{1F525} Queimadura (${e.appliesBurn}t)`,cls:"kb"}),e.cleanseBurn&&a.push({text:"\u2728 Purifica",cls:"heal"}),e.bonusVsFlying&&a.push({text:`\u2726 +${Math.round(e.bonusVsFlying*100)}% vs Voador`,cls:"extra"}),e.transformsTo&&a.push({text:`Forma ${zc[e.transformsTo]}`,cls:"extra"}),e.dmgReductionPct&&a.push({text:`\u{1F6E1} -${e.dmgReductionPct}% Dano`,cls:"shield"}),e.turnStartShield&&a.push({text:`\u{1F6E1} +${e.turnStartShield} Esc/t`,cls:"shield"}),e.collisionBonusPct&&a.push({text:`\u{1F4A5} +${e.collisionBonusPct}% Colis\xE3o`,cls:"kb"}),e.extraElevPct&&a.push({text:`\u26F0 +${e.extraElevPct}% Terreno Alto`,cls:"extra"}),e.extraBackstabPct&&a.push({text:`\u{1F5E1} +${e.extraBackstabPct}% Costas`,cls:"extra"}),e.extraRangeHigh&&a.push({text:`\u{1F3AF} +${e.extraRangeHigh} Alc Alto`,cls:"extra"}),e.auraHeal&&a.push({text:`\u2740 Aura +${e.auraHeal} HP`,cls:"heal"}),e.auraShield&&a.push({text:`\u2740 Aura +${e.auraShield} Esc`,cls:"shield"}),e.auraVsFlyingPct&&a.push({text:`\u2726 +${e.auraVsFlyingPct}% vs Voador`,cls:"extra"}),e.beastBonusDmgPct&&a.push({text:`\u{1F43A} +${e.beastBonusDmgPct}% Bestial`,cls:"extra"}),a}function Wc(s,e){return s.context?s.context:e?.closest("#skillMenu, #bottomRightHud")?"battle":"sheet"}function Xc(s,e,t){let{skill:a,level:n,equipped:i,note:r}=e,o=t==="battle",l=n>=1?Math.min(3,Math.floor(n)):0,d=l>=1?l-1:0,c=a.levels[d],p=rd[a.element]??rd.physical;s.classList.toggle("compact",o),s.textContent="",s.style.setProperty("--jst-accent",Vc(a.color));let m=document.createElement("div");m.className="jst-head";let u=document.createElement("div");u.className="jst-icon",u.textContent=a.icon;let h=document.createElement("div");h.className="jst-head-meta";let b=document.createElement("div");b.className="jst-title-row";let f=document.createElement("div");f.className="jst-name",f.textContent=a.name;let g=document.createElement("span");g.className=`jst-lvl ${l===0?"unlearned":""}`,g.textContent=o?`Lv ${Math.max(1,l)}`:l>0?`Lv ${l}/3`:"Lv 0/3",b.append(f,g);let v=document.createElement("div");v.className="jst-badges";let k=document.createElement("span");a.isUltimate?(k.className="jst-pill kind-ult",k.textContent="Arte Suprema"):a.isPassive?(k.className="jst-pill kind-passive",k.textContent="Passiva"):(k.className="jst-pill kind-active",k.textContent="Ativa");let T=document.createElement("span");if(T.className="jst-pill",T.textContent=p.label,T.style.color=p.color,T.style.background=p.bg,T.style.borderColor=p.border,v.append(k,T),!o&&i){let y=document.createElement("span");y.className="jst-pill equipped",y.textContent="\u2713 Equipada",v.appendChild(y)}h.append(b,v);let I=document.createElement("button");I.type="button",I.className="jst-close",I.setAttribute("aria-label","Fechar detalhes"),I.textContent="\xD7",I.addEventListener("click",y=>{y.stopPropagation(),ct()}),m.append(u,h,I),s.appendChild(m);let H=document.createElement("div");H.className="jst-specs";for(let y of Uc(a,c,o)){let $=document.createElement("span");$.className=`jst-spec ${y.cls}`.trim(),$.textContent=y.text,H.appendChild($)}s.appendChild(H);let C=document.createElement("p");if(C.className="jst-desc",C.textContent=a.desc,s.appendChild(C),!o){let y=document.createElement("div");y.className="jst-levels",a.levels.forEach(($,D)=>{let j=D+1,B=document.createElement("div");B.className=`jst-lvl-row ${l===j?"current":""}`;let P=document.createElement("span");P.className="jst-lvl-tag",P.textContent=`Lv ${j}`;let L=document.createElement("span");L.textContent=$.summary,B.append(P,L),y.appendChild(B)}),s.appendChild(y)}if(r){let y=document.createElement("div");y.className="jst-note",y.textContent=r,s.appendChild(y)}}function Yc(s,e){let t=e.getBoundingClientRect(),a=window.innerWidth,n=window.innerHeight,i=8,r=10;s.style.left="0px",s.style.top="0px";let o=s.getBoundingClientRect(),l=o.width,d=o.height,c=t.left+(t.width-l)/2,p=t.top-d-r;if(p<i){let m=t.bottom+r;m+d<=n-i?p=m:t.left-l-r>=i?(c=t.left-l-r,p=t.top+(t.height-d)/2):t.right+r+l<=a-i?(c=t.right+r,p=t.top+(t.height-d)/2):p=m}c=Math.max(i,Math.min(a-l-i,c)),p=Math.max(i,Math.min(n-d-i,p)),s.style.left=`${Math.round(c)}px`,s.style.top=`${Math.round(p)}px`}function Kc(){fi!==null&&(window.clearTimeout(fi),fi=null)}function ct(){Kc(),Zt=null,xn=!1,Et&&(Et.classList.remove("visible","compact","touch-open"),Et.classList.add("hidden"),Et.setAttribute("aria-hidden","true"))}function Ps(s,e,t){let a=Fc(),n=Wc(e,s);Xc(a,e,n),xn=t,a.classList.toggle("touch-open",t),a.classList.remove("hidden"),a.setAttribute("aria-hidden","false"),Yc(a,s),requestAnimationFrame(()=>{Zt===s&&!a.classList.contains("hidden")&&a.classList.add("visible")})}function dd(s,e){if(!(e instanceof Element))return!1;let t=e.closest('button, a, input, select, textarea, [role="button"]');return!!(t&&t!==s&&s.contains(t))}function cd(s){return s.dataset.tooltipTap==="1"?!1:s.matches('button, a, input, select, textarea, [role="button"]')}function gi(s,e,t=250){pd();let a=null,n=0,i=0,r=!1,o=!1,l=null,d=()=>{a!==null&&(window.clearTimeout(a),a=null)},c=()=>{if(ot())return;ct(),Zt=s;let g=Math.max(0,t);fi=window.setTimeout(()=>{if(fi=null,Zt!==s||!s.isConnected)return;let v=e();v&&Ps(s,v,!1)},g)},p=g=>{if(g.pointerType==="touch"||g.pointerType==="pen"){if(dd(s,g.target))return;l=g.pointerId,n=g.clientX,i=g.clientY,r=!1,o=!1,cd(s)&&(d(),a=window.setTimeout(()=>{if(a=null,!s.isConnected||r)return;let v=e();v&&(o=!0,ct(),Zt=s,Ps(s,v,!0))},420));return}b()},m=g=>{l===g.pointerId&&Math.hypot(g.clientX-n,g.clientY-i)>10&&(r=!0,d())},u=g=>{if(l!==g.pointerId)return;let v=r;if(l=null,d(),g.pointerType!=="touch"&&g.pointerType!=="pen"||v||dd(s,g.target)||cd(s))return;if(g.preventDefault(),Zt===s&&xn&&Et&&!Et.classList.contains("hidden")){ct();return}let k=e();k&&(ct(),Zt=s,Ps(s,k,!0))},h=()=>{l=null,d()},b=()=>{d(),!(xn&&Zt===s)&&Zt===s&&ct()},f=g=>{if(o){o=!1,g.preventDefault(),g.stopPropagation();return}(!ot()||!xn)&&b()};return s.addEventListener("mouseenter",c),s.addEventListener("focus",c),s.addEventListener("mouseleave",b),s.addEventListener("blur",b),s.addEventListener("pointerdown",p),s.addEventListener("pointermove",m),s.addEventListener("pointerup",u),s.addEventListener("pointercancel",h),s.addEventListener("click",f,!0),()=>{d(),s.removeEventListener("mouseenter",c),s.removeEventListener("focus",c),s.removeEventListener("mouseleave",b),s.removeEventListener("blur",b),s.removeEventListener("pointerdown",p),s.removeEventListener("pointermove",m),s.removeEventListener("pointerup",u),s.removeEventListener("pointercancel",h),s.removeEventListener("click",f,!0),Zt===s&&ct()}}var Zc=[{id:"aggressive",icon:"\u2694",label:"Agressivo \u2014 foco total em dano e finaliza\xE7\xF5es"},{id:"tactical",icon:"\u{1F3AF}",label:"T\xE1tico \u2014 busca altitude, flanqueamento e abismo"},{id:"guardian",icon:"\u{1F6E1}",label:"Guardi\xE3o \u2014 protege aliados e usa escudos"},{id:"support",icon:"\u271A",label:"Suporte \u2014 prioriza cura, buffs e dist\xE2ncia segura"}],Qc={stone:"Calc\xE1rio",grass:"Grama Dourada",sand:"Lajota Antiga",water:"Riacho (2 PM)",bridge:"Ponte (1 PM)",abyss:"Abismo"};function Z(s){return document.getElementById(s)}var ho=class{constructor(e){S(this,"toastTimer",null);S(this,"lastCardUnitId",null);S(this,"lastCardHp",-1);S(this,"lastTargetUnitId",null);S(this,"lastTargetHp",-1);S(this,"lastTurnRibbonSig","");S(this,"lastSkillMenuSig","");S(this,"lastAutoRoleSig","");S(this,"skillTooltipDisposers",[]);S(this,"ultTooltipData",null);S(this,"cb");this.cb=e,Z("openTreeEndBtn").onclick=()=>this.cb.onOpenSquadFromEnd(),Z("openMapEndBtn").onclick=()=>this.cb.onOpenWorldMap(),Z("restartBtn").onclick=()=>this.cb.onResetStage(),Z("nextStageBtn").onclick=()=>this.cb.onNextStage();let t=Z("hudMenuBtn"),a=Z("hudMenuPopover"),n=Z("hudMenuWrap");t.onclick=u=>{u.stopPropagation();let h=a.classList.contains("hidden");a.classList.toggle("hidden",!h),t.classList.toggle("open",h),t.setAttribute("aria-expanded",String(h))},Z("menuResetBtn").onclick=()=>{this.closeHudMenu(),this.cb.onResetStage()},Z("musicBtn").onclick=()=>this.cb.onToggleMusic(),Z("muteBtn").onclick=()=>this.cb.onToggleMute(),Z("autoRolesBtn").onclick=()=>{this.closeHudMenu(),this.cb.onToggleRolePanel()},Z("helpBtn").onclick=()=>{this.closeHudMenu(),this.cb.onToggleHelp()};let i=document.getElementById("qualityBtn");i&&(i.onclick=()=>this.cb.onToggleQuality?.());let r=document.getElementById("fullscreenBtn");r&&(r.onclick=()=>{this.closeHudMenu(),this.cb.onToggleFullscreen?.()});let o=document.getElementById("centerCamBtn");o&&(o.onclick=()=>this.cb.onCenterCam?.());let l=document.getElementById("zoomInBtn");l&&(l.onclick=()=>this.cb.onZoom?.(.2));let d=document.getElementById("zoomOutBtn");d&&(d.onclick=()=>this.cb.onZoom?.(-.18));let c=document.getElementById("toggleHudBtn");c&&(c.onclick=()=>this.cb.onToggleHudCollapsed?.());let p=document.getElementById("touchConfirmBtn");p&&(p.onclick=()=>this.cb.onConfirmPending?.());let m=document.getElementById("touchCancelBtn");m&&(m.onclick=()=>this.cb.onCancelPending?.()),Z("menuMapBtn").onclick=()=>{this.closeHudMenu(),this.cb.onOpenWorldMap()},Z("autoBtn").onclick=()=>this.cb.onToggleAuto(),Z("autoRoleCloseBtn").onclick=()=>this.cb.onToggleRolePanel(),Z("speedBtn").onclick=()=>this.cb.onToggleSpeed(),Z("rotLeftBtn").onclick=()=>this.cb.onRotate(-1),Z("rotRightBtn").onclick=()=>this.cb.onRotate(1),Z("actionBtn").onclick=()=>this.cb.onToggleSkills(),Z("ultBtn").onclick=()=>this.cb.onTriggerUltimate(),Z("ultConfirmBtn").onclick=()=>this.cb.onConfirmUltimate(),Z("ultCancelBtn").onclick=()=>this.cb.onCancelUltimate(),Z("returnBtn").onclick=()=>this.cb.onReturnOrPass(),gi(Z("ultBtn"),()=>this.ultTooltipData,1e3),document.addEventListener("click",u=>{if(!a.classList.contains("hidden")){let h=u.target;n.contains(h)||this.closeHudMenu()}}),window.addEventListener("keydown",u=>{u.key==="Escape"&&!a.classList.contains("hidden")&&(u.preventDefault(),u.stopPropagation(),this.closeHudMenu())},!0)}closeHudMenu(){let e=document.getElementById("hudMenuPopover"),t=document.getElementById("hudMenuBtn");e?.classList.add("hidden"),t?.classList.remove("open"),t?.setAttribute("aria-expanded","false")}updateTitlePointsBadge(e){let t=document.getElementById("endPtsBadge");if(!t)return;let a=Object.values(e.save.heroes).reduce((n,i)=>n+i.skillPoints+(i.statPoints??0),0);a>0?(t.textContent=`${a} pts`,t.classList.remove("hidden")):t.classList.add("hidden")}setDialogueHidden(e){document.body.classList.toggle("dialogue-active",e)}hideTargetHUD(){let e=document.getElementById("targetHud");e&&(e.classList.add("hidden"),e.classList.remove("preview-docked")),this.lastTargetUnitId=null,this.lastTargetHp=-1}showBattleHUD(e){Z("topLeftHud").classList.toggle("hidden",!e),Z("turnRibbon").classList.toggle("hidden",!e),Z("bottomLeftHud").classList.toggle("hidden",!e),Z("bottomRightHud").classList.toggle("hidden",!e),e||(this.closeHudMenu(),this.clearSkillMenuTooltips(),this.ultTooltipData=null,this.lastTurnRibbonSig="",this.lastSkillMenuSig="",this.lastAutoRoleSig="",this.lastCardUnitId=null,this.lastCardHp=-1,ct(),Z("skillMenu").classList.add("hidden"),Z("skillMenu").innerHTML="",Z("ultConfirmBar").classList.add("hidden"),document.getElementById("touchConfirmBar")?.classList.add("hidden"),document.body.classList.remove("hud-collapsed"),document.getElementById("toggleHudBtn")?.classList.remove("active"),Z("autoRolePanel").classList.add("hidden"),this.hideTargetHUD())}renderAutoRolePanel(e,t){let a=Z("autoRolePanel");if(!t.started||!t.showRolePanel){a.classList.add("hidden");return}a.classList.remove("hidden");let n=Object.keys(e.save.heroes??{}),i=n.map(o=>{let l=e.getHeroClass(o),d=e.save.heroes[o]?.aiRole??Pa[o]??"tactical";return`${o}:${l.portrait}:${l.shortName}:${d}`}).join("|");if(i===this.lastAutoRoleSig)return;this.lastAutoRoleSig=i;let r=Z("autoRoleRows");r.innerHTML="";for(let o of n){let l=e.getHeroClass(o),d=e.save.heroes[o]?.aiRole??Pa[o]??"tactical",c=document.createElement("div");c.className="ar-row",c.innerHTML=`
        <div class="ar-hero">
          <img src="${Lt[l.portrait]}" alt="${l.name}" />
          <span>${l.shortName}</span>
        </div>
        <div class="ar-roles"></div>
      `;let p=c.querySelector(".ar-roles");for(let m of Zc){let u=document.createElement("button");u.type="button",u.className=`ar-chip ${d===m.id?"active":""}`,u.textContent=m.icon,u.title=m.label,u.onclick=()=>this.cb.onSetHeroAIRole(o,m.id),p.appendChild(u)}r.appendChild(c)}}hideEndModal(){ct(),Z("endModal").classList.add("hidden")}showEndModal(e,t,a,n=!1){ct(),Z("ultConfirmBar").classList.add("hidden");let i=e.state.winner==="hero";Z("endIcon").textContent=i?"\u{1F3C6}":"\u{1F480}",Z("endTitle").textContent=i?"Vit\xF3ria em Juno!":`Derrota \u2014 ${e.state.stage.name}`,Z("endSubtitle").textContent=i?n?`Fase customizada "${e.state.stage.name}" conclu\xEDda!`:t+1<a?`Fase ${t+1} conclu\xEDda! Distribua pontos antes do pr\xF3ximo plat\xF4.`:"Voc\xEA conquistou os c\xE9us de Juno e derrotou a Matriarca!":"Use altitude, pontes, barris explosivos e o abismo a seu favor.",Z("statTurns").textContent=String(e.state.turnNumber),Z("statFalls").textContent=String(e.state.fallKills),Z("statColl").textContent=String(e.state.collisionDamageTotal),Z("statBarrels").textContent=String(e.state.barrelExplosions);let r=zi(e.state),o=Z("endRankWrap");if(i){o.classList.remove("hidden");let u=Z("endRankMedal");u.textContent=r.rank,u.className=`rank-medal ${r.rank}`,Z("endRankLabel").textContent=r.label;let h=Z("endRankBadges");h.innerHTML="";for(let b of r.highlights){let f=document.createElement("span");f.className="rank-badge",f.textContent=b,h.appendChild(f)}}else o.classList.add("hidden");let l=Z("xpSummaryList");l.innerHTML="";for(let u of e.getBattleXpSummaries()){let h=document.createElement("div");h.className="xp-row",h.innerHTML=`
        <img src="${Lt[u.sprite]}" alt="${u.name}" />
        <div class="xp-row-meta">
          <div class="xp-row-name">${u.name} <span>Nvl ${u.newLevel}</span></div>
          <div class="xp-row-gain">+${u.xpGained} XP ${u.levelsGained>0?`<strong class="lvl-pill">\u2191 +${u.levelsGained} pt</strong>`:""}</div>
        </div>
      `,l.appendChild(h)}let d=Z("lootSummaryList");if(d.innerHTML="",i){let u=e.getLastBattleLoot();if(u.gold>0||u.equipment.length>0||u.cards.length>0){let b=document.createElement("div");if(b.className="loot-head",b.innerHTML=`
          <span>Esp\xF3lios da Vit\xF3ria</span>
          ${u.gold>0?`<span class="loot-gold-pill">\u{1FA99} +${u.gold} Ouro</span>`:""}
        `,d.appendChild(b),u.equipment.length>0||u.cards.length>0){let f=document.createElement("div");f.className="loot-items";for(let g of u.equipment){let v=Ot[g.defId],k=At[g.rarity],T=pa[g.rarity],I=document.createElement("span");I.className="loot-chip",I.style.setProperty("--loot-col",k),I.innerHTML=`<span>${v?`${v.icon} ${v.name}`:g.defId}</span><span class="loot-chip-rarity">(${T})</span>`,f.appendChild(I)}for(let g of u.cards){let v=rt[g],k=document.createElement("span");k.className="loot-chip",k.style.setProperty("--loot-col",v?.accent??"#e9d5ff"),k.innerHTML=`<span>\u{1F0CF} ${v?v.name:g}</span>`,f.appendChild(k)}d.appendChild(f)}d.classList.remove("hidden")}else d.classList.add("hidden")}else d.classList.add("hidden");this.updateTitlePointsBadge(e);let c=Z("nextStageBtn"),p=e.campaignGraph?.nodes.find(u=>u.stageId===e.state.stage.id)?.nextIds??[],m=e.campaignGraph?p.length>0:t+1<a;c.classList.toggle("hidden",!(i&&!n&&m)),Z("endModal").classList.remove("hidden")}toast(e,t=2100){let a=Z("combatToast");a.textContent=e,a.classList.remove("hidden"),this.toastTimer!==null&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>a.classList.add("hidden"),t)}update(e,t){if(!t.started)return;Z("turnNum").textContent=`${String(e.state.turnNumber).padStart(2,"0")}/${e.state.stage.turnLimit}`;let a=Mt(e.state.stage.name);Z("stageBadge").textContent=e.state.stage.number===99?`\u2605 ${a||e.state.stage.name}`:a||`Fase ${t.stageIndex+1}`,Z("autoLabel").textContent=t.autoMode?"Auto":"Manual",Z("autoBtn").classList.toggle("auto-on",t.autoMode),this.renderAutoRolePanel(e,t),Z("musicIcon").textContent=t.musicMuted?"\u{1F507}":"\u266B";let n=Z("musicState");n.textContent=t.musicMuted?"Mutada":"Ligada",n.classList.toggle("muted",t.musicMuted),Z("muteIcon").textContent=t.muted?"\u{1F507}":"\u{1F50A}";let i=Z("muteState");i.textContent=t.muted?"Mudo":"Ligado",i.classList.toggle("muted",t.muted),Z("speedBtn").textContent=t.fastMode?"2\xD7":"1\xD7",Z("speedBtn").classList.toggle("speed-on",t.fastMode);let r=document.getElementById("qualityState");if(r){let j=un();r.textContent=j?"Leve":"Alta",r.classList.toggle("muted",j)}let o=!!e.state.stage.paintedBackdrop,l=Z("rotLeftBtn"),d=Z("rotRightBtn");l.classList.toggle("hidden",o),d.classList.toggle("hidden",o),l.disabled=o,d.disabled=o,this.updateTileInfo(e,t);let c=Z("turnRibbon"),p=e.getTurnRibbon(6),m=p.map((j,B)=>`${j.id}:${j.sprite}:${B===0?1:0}`).join("|");m!==this.lastTurnRibbonSig&&(this.lastTurnRibbonSig=m,c.innerHTML="",p.forEach((j,B)=>{let P=document.createElement("div");P.className=`ct-chip ${j.team} ${B===0?"active":""}`,P.title=`${j.name} (Vel ${j.spd})`,P.innerHTML=`<img src="${Lt[j.sprite]}" alt="${j.name}" />`,c.appendChild(P)}));let u=e.getActive();if(!u)return;let h=Z("cardPortrait");h.src=Lt[u.sprite],h.alt=u.name,Z("cardEmblem").style.background=u.emblemBg,Z("cardEmblemIcon").textContent=u.emblem;let b=u.classId==="druid"?u.druidForm==="wolf"?" \u2022 \u{1F43A} Lobo":u.druidForm==="bear"?" \u2022 \u{1F43B} Urso":" \u2022 \u{1F33F}":"";Z("cardName").textContent=`${u.name}${b}`,Z("cardLvl").textContent=`Nvl ${u.lvl}`,Z("cardHpText").textContent=`${u.hp}/${u.maxHp}`,Z("cardShieldText").textContent=u.statuses.shield>0?`+${u.statuses.shield}`:"",Z("cardPmText").textContent=`PM ${u.pm} \u2022 Salto ${u.jump}`;let f=Math.max(0,u.hp/u.maxHp*100);Z("cardHpBar").style.width=`${f}%`;let g=Z("cardHpGhost");if(this.lastCardUnitId!==u.id)g.style.transition="none",g.style.width=`${f}%`,g.offsetWidth,g.style.transition="";else if(g.style.width=`${f}%`,u.hp<this.lastCardHp){let j=document.querySelector(".unit-card");j&&(j.classList.remove("hud-shake"),j.offsetWidth,j.classList.add("hud-shake"))}this.lastCardUnitId=u.id,this.lastCardHp=u.hp,Z("cardShieldBar").style.width=`${Math.min(100,u.statuses.shield/u.maxHp*100)}%`,this.renderStatusRow(Z("cardStatusRow"),u);let v=Z("cardPaDiamonds");v.innerHTML="";for(let j=0;j<u.maxPa;j++){let B=document.createElement("span");B.className=`pa-gem ${j<u.pa?"on":""}`,v.appendChild(B)}let k=u.team==="hero"&&!t.busy&&!t.autoMode&&!e.state.ended,T=k&&e.canUndoMove()&&t.mode==="move"&&!t.showSkills;Z("actionBtn").disabled=!k,Z("actionBtn").classList.toggle("active",k&&(t.showSkills||t.mode==="skill"));let I=Math.max(0,Math.min(100,Math.round(e.getFury()))),H=Z("ultBtn"),C=e.getActiveUltimate(),y=u.team==="hero"&&!!C;if(H.classList.toggle("hidden",!y),y&&C){let j=k&&I>=100;H.style.setProperty("--fury",`${I}%`),H.classList.toggle("ready",j),H.classList.toggle("enemy-wait",!k&&!j),H.disabled=!1,H.setAttribute("aria-disabled",String(!j)),Z("ultPct").textContent=j?"PRONTA!":`${I}%`;let B=e.getSkillDef(C.id);this.ultTooltipData=B?{skill:B,level:C.level,equipped:!0,context:"battle",note:I>=100?"F\xFAria 100% \u2014 clique ou aperte U para abrir o preview da Suprema":`F\xFAria: ${I}/100% (Atalho U)`}:null,H.removeAttribute("title")}else this.ultTooltipData=null,H.classList.remove("ready","enemy-wait");Z("returnBtn").disabled=!k,t.mode==="skill"||t.showSkills?(Z("returnLabel").textContent="Voltar",Z("returnIcon").textContent="\u21A9"):T?(Z("returnLabel").textContent="Desfazer",Z("returnIcon").textContent="\u21B6"):(Z("returnLabel").textContent="Passar",Z("returnIcon").textContent="\u23ED");let $=Z("skillMenu"),D=!$.classList.contains("hidden");if(k&&t.showSkills){$.classList.remove("hidden");let j=u.skills.map(P=>({sid:P,sk:e.getActiveSkill(P)})),B=`${u.id}|form=${u.druidForm??""}|pa=${u.pa}|sel=${t.selectedSkillId??""}|sk=${j.map(({sid:P,sk:L})=>L?`${L.id}:${L.level}:${L.pa}`:`${P}:-`).join(",")}`;if(B!==this.lastSkillMenuSig){this.lastSkillMenuSig=B,this.clearSkillMenuTooltips(),$.innerHTML="";let P=0;if(j.forEach(({sid:L,sk:F},z)=>{if(!F)return;P++;let Y=this.makeSkillButton(F,u,t.selectedSkillId===L,z+1),te=e.getSkillDef(F.id);if(te){let V=u.pa<F.pa?`PA insuficiente (${u.pa}/${F.pa} PA)`:void 0,le=gi(Y,()=>({skill:te,level:F.level,equipped:!0,context:"battle",note:V}),1e3);this.skillTooltipDisposers.push(le)}$.appendChild(Y)}),P===0){let L=document.createElement("div");L.className="soc-glass",L.style.cssText="padding:8px 14px;border-radius:10px;font-size:12px;",L.textContent="Nenhuma habilidade ativa desbloqueada.",$.appendChild(L)}}}else D&&ct(),$.classList.add("hidden"),(this.lastSkillMenuSig!==""||this.skillTooltipDisposers.length>0)&&(this.lastSkillMenuSig="",this.clearSkillMenuTooltips(),$.innerHTML="");this.updateTargetHUD(e,t),this.updateUltConfirmBar(e,t),this.updateTouchConfirmBar(e,t)}clearSkillMenuTooltips(){for(let e of this.skillTooltipDisposers)e();this.skillTooltipDisposers=[]}updateTileInfo(e,t){let a=Z("tileInfo");if(t.hoverTile){let{x:n,y:i,layerId:r}=t.hoverTile,o=e.getElev(n,i,r);if(o>=0){let l=Yo(e.state,n,i,r),d=Qc[e.getTerrain(n,i,r)]??"Pedra",c=e.getProp(n,i,r),p=l?" \u2022 Bloqueado":c==="barrel-explosive"?" \u2022 Barril Explosivo":c==="shrine"?" \u2022 Santu\xE1rio (+12 HP)":c==="crate"?" \u2022 Caixa Destrut\xEDvel":"";a.textContent=`${d} \u2022 Elev ${o}${p}`}else a.textContent="Abismo (Ring-Out!)"}else if(ot())a.textContent="Toque: prever \u2022 2\xD7: agir \u2022 Segurar: info";else{let n=!!e.getActiveUltimate();a.textContent=n?"A: Skills \u2022 U: Suprema \u2022 Z: Desfazer \u2022 H: Guia":"A: Skills \u2022 Espa\xE7o: Passar \u2022 Z: Desfazer \u2022 H: Guia"}}renderStatusRow(e,t){let a=[];t.statuses.shield>0&&a.push(`<span class="st-pill shd">\u{1F6E1} ${t.statuses.shield}</span>`),t.statuses.burn>0&&a.push(`<span class="st-pill burn">\u{1F525} Queima ${t.statuses.burn}t</span>`),t.statuses.vulnerable>0&&a.push(`<span class="st-pill vuln">\u26A0 Vuln ${t.statuses.vulnerable}t</span>`),t.flying&&a.push('<span class="st-pill fly">\u2726 Voador</span>'),e.innerHTML=a.join("")}makeSkillButton(e,t,a,n){let i=document.createElement("button");i.type="button",i.className=`soc-skill-pill ${a?"active":""}`;let r=t.pa<e.pa;i.disabled=!1,i.setAttribute("aria-disabled",String(r));let o=[];return e.kb&&o.push(`<span class="badge kb">\u21C4 KB${e.kb}</span>`),(e.aoe==="cross"||e.aoe==="cross2"||e.aoe==="global")&&o.push('<span class="badge aoe">AoE</span>'),e.element==="light"&&o.push('<span class="badge light">Luz</span>'),i.innerHTML=`
      <span class="sk-icon">${e.icon}</span>
      <span class="sk-meta">
        <span class="sk-name">${ot()?"":`[${n}] `}${e.name} <em class="sk-lvl-em">Lv${e.level}</em></span>
        <span class="sk-sub">${e.pa} PA \u2022 Alc ${e.minRange}\u2013${e.maxRange}</span>
      </span>
      <span class="sk-badges">${o.join("")}</span>
    `,i.onclick=()=>{t.pa<e.pa||this.cb.onSelectSkill(e.id)},i}updateTargetHUD(e,t,a=!1){let n=Z("targetHud");if(!t.started&&!a){this.hideTargetHUD();return}let i=!t.started&&a,r=null;if(t.hoverTile){let m=e.getUnitAt(t.hoverTile.x,t.hoverTile.y,t.hoverTile.layerId);m&&m.alive&&m.team==="enemy"&&(r=m)}if(!r&&!i&&(r=e.getBoss()),!r){this.hideTargetHUD();return}n.classList.toggle("preview-docked",i),Z("targetLvl").textContent=`Nvl ${r.lvl}`,Z("targetName").textContent=r.name,Z("targetHpText").textContent=`${r.hp}/${r.maxHp} HP`;let o=Math.max(0,r.hp/r.maxHp*100);Z("targetHpBar").style.width=`${o}%`;let l=Z("targetHpGhost");if(this.lastTargetUnitId!==r.id)l.style.transition="none",l.style.width=`${o}%`,l.offsetWidth,l.style.transition="";else if(l.style.width=`${o}%`,r.hp<this.lastTargetHp){let m=n.querySelector(".target-inner");m&&(m.classList.remove("hud-shake"),m.offsetWidth,m.classList.add("hud-shake"))}this.lastTargetUnitId=r.id,this.lastTargetHp=r.hp,this.renderStatusRow(Z("targetStatusRow"),r),Z("targetType").textContent=`${r.role} \u2022 Salto ${r.jump}`,Z("targetPortrait").src=Lt[r.sprite];let d="",c=e.getActive(),p=t.pendingTargetTile??t.hoverTile;if(c&&c.team==="hero"&&t.mode==="skill"&&t.selectedSkillId&&p){let m=e.preview(t.selectedSkillId,p);if(m&&m.valid){let u=m.knockbacks.find(f=>f.targetId===r.id&&f.outcome==="ringout"),h=m.triggersBarrel,b=m.chainBarrelTiles?.length??0;if(u)d="\u{1F480} QUEDA NO ABISMO!";else if(h)d=b>1?`\u{1F525} CADEIA x${b} + ~${m.dmg??0}`:`\u{1F525} EXPLOS\xC3O + ~${m.dmg??0}`;else if(m.dmg){let f=[];m.facingTag==="backstab"?f.push("COSTAS!"):m.facingTag==="flank"&&f.push("FLANCO"),m.elevModPct>0&&f.push(`ALT+${m.elevModPct}%`),m.lightBonus&&f.push("LUZ\u2605"),d=`Prev: -${m.dmg}${f.length?" \u2022 "+f.join(" "):""}`}}}Z("targetPreview").textContent=d,n.classList.remove("hidden")}updateUltConfirmBar(e,t){let a=Z("ultConfirmBar"),n=e.getActive(),i=!!(n&&n.team==="hero"&&!t.busy&&!t.autoMode&&!e.state.ended),r=i&&t.mode==="skill"&&t.selectedSkillId?e.getActiveSkill(t.selectedSkillId):null;if(!i||!n||!r?.isUltimate){a.classList.add("hidden");return}let o=Z("ultConfirmText"),l=Z("ultConfirmStats"),d=Z("ultConfirmBtn"),c=Z("ultCancelBtn");if(!t.pendingTargetTile){o.textContent=`${r.icon} ${r.name} \u2014 Selecionar Alvo`,l.innerHTML='<span class="ucb-chip warn">\u2600 Escolha o tile alvo no mapa para visualizar o alcance/dano da Suprema</span>',d.classList.add("hidden"),c.textContent="\u2715 Cancelar (Esc)",a.classList.remove("hidden");return}let p=e.preview(r.id,t.pendingTargetTile),m=p?.affectedTiles??[t.pendingTargetTile],u=new Set,h=new Set;for(let H of m){let C=e.getUnitAt(H.x,H.y,H.layerId);!C||!C.alive||(C.team==="enemy"?u.add(C.id):C.team==="hero"&&h.add(C.id))}let b=r.kind==="heal"||r.kind==="buff";if(!b&&p?.chainHitTargets)for(let H of p.chainHitTargets){let C=e.state.units.find(y=>y.id===H.unitId&&y.alive);C&&C.team==="enemy"&&u.add(C.id)}let f=p?p.knockbacks.filter(H=>H.outcome==="ringout").length:0,g=!!(p&&(p.triggersBarrel||p.knockbacks.some(H=>H.outcome==="barrel-boom"))),v=0;if(b&&r.kb){let H=Ma(n,r),C={x:n.x,y:n.y,layerId:n.layerId};for(let y of e.state.units)if(!(!y.alive||y.team!=="enemy")&&st(n.x,n.y,y.x,y.y)<=2){v++;let $=Yt(e.state,C,y,H,n);$.outcome==="ringout"&&f++,$.outcome==="barrel-boom"&&(g=!0)}}let k=b?v:u.size,T=b||(r.shield||r.heal)?h.size:0;o.textContent=`${r.icon} ${r.name}`;let I=[];if(k>0&&I.push(`<span class="ucb-chip enemy">\u2694 ${k} inimigo${k>1?"s":""}</span>`),T>0){let H=r.heal&&r.shield?"\u{1F49A}\u{1F6E1}":r.shield?"\u{1F6E1}":"\u{1F49A}",C=r.heal?"curado":"escudado";I.push(`<span class="ucb-chip ally">${H} ${T} aliado${T>1?"s":""} ${C}${T>1?"s":""}</span>`)}f>0&&I.push(`<span class="ucb-chip warn">\u{1F480} RING-OUT!${f>1?` \xD7${f}`:""}</span>`),g&&I.push('<span class="ucb-chip warn">\u{1F525} EXPLOS\xC3O!</span>'),I.length===0&&I.push(`<span class="ucb-chip">\xC1rea: ${m.length} tiles (0 alvos no alcance)</span>`),l.innerHTML=I.join(""),d.classList.remove("hidden"),c.textContent="\u2715 Cancelar",a.classList.remove("hidden")}updateTouchConfirmBar(e,t){let a=document.getElementById("touchConfirmBar");if(!a)return;let n=e.getActive();if(!!!(n&&n.team==="hero"&&!t.busy&&!t.autoMode&&!e.state.ended)||!n||!t.pendingTargetTile){a.classList.add("hidden");return}let r=document.getElementById("touchConfirmLabel"),o=document.getElementById("touchConfirmBtn");if(t.mode==="skill"&&t.selectedSkillId){let l=e.getActiveSkill(t.selectedSkillId);if(!l||l.isUltimate){a.classList.add("hidden");return}let d=e.preview(l.id,t.pendingTargetTile),c="";d?.valid&&(d.knockbacks.some(p=>p.outcome==="ringout")?c=" \u2022 \u{1F480} QUEDA!":d.triggersBarrel?c=" \u2022 \u{1F525} BARRIL!":d.dmg?c=` \u2022 -${d.dmg} HP`:d.heal&&(c=` \u2022 +${d.heal} HP`)),r&&(r.textContent=`${l.icon} ${l.name}${c}`),o&&(o.textContent="\u2713 Usar"),a.classList.remove("hidden");return}if(t.mode==="move"){let{x:l,y:d}=t.pendingTargetTile;r&&(r.textContent=`Mover para (${l}, ${d})`),o&&(o.textContent="\u2713 Mover"),a.classList.remove("hidden");return}a.classList.add("hidden")}};function Jc(s=fs()){return`${s==="high"?"\u2726":s==="low"?"\u{1F4F6}":"\u25D0"} ${Rl(s)}`}function fo(s,e){let t=document.createElement("button");t.type="button",t.className=s;let a=()=>{let n=fs();t.textContent=Jc(n),t.setAttribute("title","Qualidade das imagens: Auto (Alta no PC/S26 e 4G se conex\xE3o lenta), Alta (Desktop) ou 4G (Econ\xF4mica)."),t.classList.toggle("on",!un())};return t.addEventListener("click",()=>{let n=Ll();a(),e?.(n,un())}),to(()=>a()),a(),t}var ud="juno-title-screen-css",yn="titleScreenOverlay",ep=[{left:"12%",top:"76%",size:4,delay:"0s",dur:"7.5s",dx:"18px"},{left:"22%",top:"84%",size:3,delay:"1.2s",dur:"8.8s",dx:"-14px"},{left:"31%",top:"70%",size:5,delay:"2.6s",dur:"7.2s",dx:"22px"},{left:"39%",top:"88%",size:3,delay:"0.7s",dur:"9.4s",dx:"-10px"},{left:"46%",top:"78%",size:4,delay:"3.1s",dur:"8.1s",dx:"16px"},{left:"54%",top:"82%",size:3,delay:"1.8s",dur:"7.9s",dx:"-18px"},{left:"61%",top:"73%",size:5,delay:"0.4s",dur:"8.5s",dx:"14px"},{left:"68%",top:"86%",size:4,delay:"2.9s",dur:"9.1s",dx:"-20px"},{left:"77%",top:"74%",size:3,delay:"1.5s",dur:"7.6s",dx:"12px"},{left:"85%",top:"82%",size:4,delay:"3.7s",dur:"8.4s",dx:"-16px"},{left:"18%",top:"52%",size:3,delay:"4.1s",dur:"9.6s",dx:"14px"},{left:"73%",top:"54%",size:3,delay:"2.2s",dur:"8.9s",dx:"-12px"}],tp=`
/* \u2500\u2500 Cr\xF4nicas de Juno: Title Screen (Tactics Ogre Reborn inspired) \u2500\u2500\u2500\u2500\u2500 */
#${yn} {
  position: fixed;
  inset: 0;
  z-index: 65;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding: clamp(20px, 4vh, 42px) 20px clamp(28px, 4.2vh, 44px);
  overflow: hidden;
  color: var(--juno-text, #f8f5ec);
  font-family: var(--juno-font-sans, "Segoe UI", "Inter", system-ui, -apple-system, sans-serif);
  background: #0d1422;
}
#${yn}.hidden {
  display: none !important;
}
.jts-bg {
  position: absolute;
  inset: 0;
  background: url('./assets/bg/title-mural-juno.webp') center/cover no-repeat;
  transform: scale(1.02);
  filter: saturate(1.05) contrast(1.03);
  pointer-events: none;
}
html.quality-4g .jts-bg {
  background-image: url('./assets-mobile/bg/title-mural-juno.webp');
}
.jts-vignette {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse at 50% 42%, rgba(8, 13, 24, 0) 32%, rgba(5, 9, 18, 0.56) 76%, rgba(4, 7, 14, 0.88) 100%),
    linear-gradient(180deg, rgba(5, 9, 18, 0.68) 0%, rgba(7, 11, 22, 0.14) 24%, rgba(8, 13, 24, 0.04) 44%, rgba(6, 10, 20, 0.24) 60%, rgba(5, 9, 18, 0.86) 81%, rgba(4, 7, 14, 0.96) 100%);
  pointer-events: none;
}
.jts-particles {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
}
.jts-mote {
  position: absolute;
  border-radius: 999px;
  background: radial-gradient(circle, #fffbeb 0%, #fde047 55%, rgba(245, 158, 11, 0) 100%);
  box-shadow: 0 0 10px rgba(253, 224, 71, 0.75);
  opacity: 0;
  animation: jtsFloat var(--jts-dur, 8s) var(--jts-delay, 0s) ease-in-out infinite;
}
@keyframes jtsFloat {
  0% { opacity: 0; transform: translate3d(0, 16px, 0) scale(0.75); }
  20% { opacity: 0.75; }
  75% { opacity: 0.55; }
  100% { opacity: 0; transform: translate3d(var(--jts-dx, 12px), -140px, 0) scale(1.15); }
}

/* Top-right Admin Menu */
.jts-admin-wrap {
  position: fixed;
  top: 16px;
  right: 18px;
  z-index: 68;
}
.jts-admin-btn {
  height: 32px;
  padding: 0 12px;
  border-radius: 999px;
  border: 1px solid rgba(223, 195, 125, 0.52);
  background: rgba(14, 21, 36, 0.88);
  color: rgba(250, 238, 208, 0.9);
  font-size: 11.5px;
  font-weight: 700;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  opacity: 0.84;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.45);
  transition: opacity 0.14s, border-color 0.14s, filter 0.14s;
}
.jts-admin-btn:hover,
.jts-admin-btn.open {
  opacity: 1;
  border-color: var(--juno-gold-bright, #fae3a2);
  filter: brightness(1.12);
}
.jts-admin-btn:focus-visible,
.jts-admin-item:focus-visible,
.jts-menu-btn:focus-visible,
.jts-inline-btn:focus-visible,
.jts-dlg-btn:focus-visible,
.jts-dlg-close:focus-visible {
  outline: 2px solid #fef08a;
  outline-offset: 2px;
}
.jts-admin-drop {
  position: absolute;
  top: 40px;
  right: 0;
  min-width: 224px;
  border-radius: 12px;
  padding: 6px;
  display: flex;
  flex-direction: column;
  gap: 3px;
  background: var(--juno-panel-elevated, linear-gradient(155deg, rgba(28, 41, 64, 0.98), rgba(13, 20, 35, 0.99)));
  border: 1.5px solid var(--juno-border, rgba(229, 201, 132, 0.78));
  box-shadow: 0 14px 36px rgba(0, 0, 0, 0.72);
}
.jts-admin-drop.hidden {
  display: none;
}
.jts-admin-meta {
  padding: 4px 10px 3px;
  font-size: 10px;
  color: var(--juno-text-muted, #9eb0c9);
  text-transform: uppercase;
  letter-spacing: 0.75px;
}
.jts-admin-item {
  width: 100%;
  padding: 9px 11px;
  border-radius: 8px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--juno-text, #f8f5ec);
  font-size: 12px;
  font-weight: 600;
  text-align: left;
  text-decoration: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: background 0.12s, border-color 0.12s;
}
.jts-admin-item:hover {
  background: rgba(236, 201, 116, 0.14);
  border-color: rgba(223, 195, 125, 0.42);
}
.jts-admin-item.danger { color: #fecaca; }
.jts-admin-item.danger:hover {
  background: rgba(239, 68, 68, 0.16);
  border-color: rgba(248, 113, 113, 0.42);
}
.jts-admin-sep {
  height: 1px;
  margin: 2px 6px;
  background: rgba(223, 195, 125, 0.22);
}

/* Stage Composition: High Crest + Open Mural Center + Floating Lower-Center Menu */
.jts-center {
  position: relative;
  z-index: 2;
  flex: 1;
  width: min(860px, 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  text-align: center;
  min-height: 0;
}
.jts-logo-block {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 4px 20px 8px;
  background: radial-gradient(ellipse at 50% 52%, rgba(6, 10, 20, 0.45) 0%, rgba(6, 10, 20, 0) 74%);
  animation: jtsRevealDown 0.35s cubic-bezier(0.22, 1, 0.36, 1) both;
}
@keyframes jtsRevealDown {
  from { opacity: 0.72; transform: translateY(-6px); }
  to { opacity: 1; transform: translateY(0); }
}
.jts-title {
  margin: 0;
  font-family: var(--juno-font-title, Georgia, "Cinzel", "Times New Roman", serif);
  font-size: clamp(30px, 4.3vw, 52px);
  font-weight: 800;
  letter-spacing: 0.08em;
  line-height: 1.05;
  text-transform: uppercase;
  background: linear-gradient(115deg, #f3d078 8%, #fffbeb 38%, #e2a93b 62%, #fbe5a2 92%);
  background-size: 220% auto;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  filter: drop-shadow(0 3px 0 rgba(12, 16, 26, 0.96)) drop-shadow(0 12px 26px rgba(0, 0, 0, 0.92));
  animation: jtsGoldSweep 7s linear infinite;
}
@keyframes jtsGoldSweep {
  0% { background-position: -120% center; }
  100% { background-position: 220% center; }
}
.jts-ornament {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  width: min(340px, 74vw);
  margin: 9px 0 7px;
}
.jts-ornament span {
  flex: 1;
  height: 1.5px;
  background: linear-gradient(90deg, transparent, rgba(250, 227, 162, 0.88));
}
.jts-ornament span:last-child {
  background: linear-gradient(90deg, rgba(250, 227, 162, 0.88), transparent);
}
.jts-ornament i {
  width: 8px;
  height: 8px;
  display: block;
  transform: rotate(45deg);
  background: #fef08a;
  border: 1px solid #b45309;
  box-shadow: 0 0 12px rgba(253, 224, 71, 0.9);
}
.jts-subtitle {
  margin: 0;
  font-family: var(--juno-font-title, Georgia, "Cinzel", "Times New Roman", serif);
  font-size: clamp(13px, 1.85vw, 18px);
  font-weight: 600;
  letter-spacing: 0.26em;
  text-transform: uppercase;
  color: #eef6ff;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.96), 0 0 20px rgba(8, 13, 24, 0.92);
}

/* Floating Borderless Menu (Tactics Ogre Reborn style) */
.jts-menu-nav {
  width: min(380px, 92vw);
  padding: 12px 16px 4px;
  background: radial-gradient(ellipse at 50% 48%, rgba(5, 9, 18, 0.64) 0%, rgba(5, 9, 18, 0.22) 56%, rgba(5, 9, 18, 0) 80%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  animation: jtsRevealUp 0.26s cubic-bezier(0.22, 1, 0.36, 1) both;
}
@keyframes jtsRevealUp {
  from { opacity: 0.72; transform: translateY(6px); }
  to { opacity: 1; transform: translateY(0); }
}
.jts-menu-list {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
}
.jts-menu-btn {
  position: relative;
  width: min(330px, 86vw);
  height: 41px;
  padding: 0 28px;
  border: none;
  border-radius: 0;
  background: transparent;
  color: rgba(244, 235, 212, 0.9);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.96), 0 0 14px rgba(0, 0, 0, 0.85);
  transition: color 0.14s ease, transform 0.14s ease;
}
.jts-menu-btn::before,
.jts-menu-btn::after {
  content: '';
  position: absolute;
  left: 8%;
  right: 8%;
  height: 1px;
  opacity: 0;
  pointer-events: none;
  background: linear-gradient(90deg, transparent 0%, rgba(250, 227, 162, 0.72) 50%, transparent 100%);
  transition: opacity 0.15s ease;
}
.jts-menu-btn::before { top: 0; }
.jts-menu-btn::after { bottom: 0; }

.jts-menu-btn.focused:not([aria-disabled="true"]),
.jts-menu-btn:hover:not([aria-disabled="true"]) {
  background: linear-gradient(
    90deg,
    rgba(212, 161, 61, 0) 0%,
    rgba(196, 138, 34, 0.24) 24%,
    rgba(235, 186, 74, 0.34) 50%,
    rgba(196, 138, 34, 0.24) 76%,
    rgba(212, 161, 61, 0) 100%
  );
  color: #fffdf5;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.96), 0 0 16px rgba(250, 204, 21, 0.42);
}
.jts-menu-btn.focused:not([aria-disabled="true"])::before,
.jts-menu-btn.focused:not([aria-disabled="true"])::after,
.jts-menu-btn:hover:not([aria-disabled="true"])::before,
.jts-menu-btn:hover:not([aria-disabled="true"])::after {
  opacity: 1;
}
.jts-menu-btn[aria-disabled="true"] {
  opacity: 0.35;
  cursor: not-allowed;
}
.jts-menu-inner {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.jts-cursor {
  position: absolute;
  right: calc(100% + 14px);
  top: 50%;
  transform: translateY(-50%);
  font-size: 14px;
  color: #fde047;
  text-shadow: 0 0 12px rgba(250, 204, 21, 0.95);
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.12s ease;
}
.jts-menu-btn.focused:not([aria-disabled="true"]) .jts-cursor {
  opacity: 1;
  animation: jtsCursorBob 1.1s ease-in-out infinite;
}
@keyframes jtsCursorBob {
  0%, 100% { transform: translate(0, -50%); }
  50% { transform: translate(4px, -50%); }
}
.jts-menu-label {
  font-family: var(--juno-font-title, Georgia, "Cinzel", "Times New Roman", serif);
  font-size: 17px;
  font-weight: 700;
  letter-spacing: 0.08em;
}

/* Inline New Game Confirmation */
.jts-confirm-box {
  width: min(350px, 90vw);
  margin-top: 4px;
  padding: 11px 13px;
  border-radius: 10px;
  background: rgba(11, 17, 30, 0.96);
  border: 1px solid rgba(251, 146, 60, 0.65);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.72), inset 0 0 16px rgba(154, 52, 18, 0.22);
  display: flex;
  flex-direction: column;
  gap: 9px;
  text-align: left;
}
.jts-confirm-box.hidden {
  display: none;
}
.jts-confirm-msg {
  margin: 0;
  font-size: 12px;
  line-height: 1.4;
  color: #ffedd5;
}
.jts-confirm-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}
.jts-inline-btn {
  height: 32px;
  padding: 0 13px;
  border-radius: 8px;
  font-size: 11.5px;
  font-weight: 700;
  cursor: pointer;
  border: 1px solid rgba(223, 195, 125, 0.52);
  background: rgba(24, 34, 54, 0.94);
  color: #f8f5ec;
}
.jts-inline-btn:hover { filter: brightness(1.14); border-color: #fae3a2; }
.jts-inline-btn.danger {
  border-color: rgba(251, 146, 60, 0.78);
  background: linear-gradient(180deg, #ea580c, #9a3412);
  color: #fffbeb;
}

.jts-kbd-tip {
  margin-top: 2px;
  font-size: 10.5px;
  color: rgba(214, 224, 240, 0.68);
  letter-spacing: 0.05em;
  text-shadow: 0 1px 6px rgba(0, 0, 0, 0.95);
}
.jts-footer-ver {
  position: absolute;
  bottom: 11px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 2;
  font-size: 10.5px;
  color: rgba(226, 232, 240, 0.58);
  letter-spacing: 0.09em;
  text-shadow: 0 1px 6px rgba(0, 0, 0, 0.9);
  white-space: nowrap;
}
.jts-version-badge {
  position: absolute;
  bottom: max(10px, env(safe-area-inset-bottom, 0px));
  left: max(12px, env(safe-area-inset-left, 0px));
  z-index: 6;
  padding: 3px 9px;
  border-radius: 999px;
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 0.06em;
  color: #fde68a;
  background: rgba(12, 18, 32, 0.82);
  border: 1px solid rgba(250, 227, 162, 0.55);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.48);
  pointer-events: none;
  font-variant-numeric: tabular-nums;
}

/* Native <dialog> Modals for Options & Credits */
dialog.jts-dialog {
  margin: auto;
  padding: 0;
  width: min(480px, calc(100vw - 28px));
  max-height: calc(100vh - 36px);
  border-radius: 15px;
  border: 1.5px solid var(--juno-border, rgba(229, 201, 132, 0.82));
  background: var(--juno-panel-elevated, linear-gradient(155deg, rgba(28, 41, 64, 0.98), rgba(13, 20, 35, 0.99)));
  color: var(--juno-text, #f8f5ec);
  box-shadow: 0 22px 58px rgba(0, 0, 0, 0.8), inset 0 1px 0 rgba(255, 245, 212, 0.16);
  overflow: hidden;
}
dialog.jts-dialog:modal {
  overscroll-behavior: contain;
}
dialog.jts-dialog::backdrop {
  background: rgba(5, 8, 16, 0.78);
  overflow: hidden;
  overscroll-behavior: contain;
}
.jts-dlg-body {
  padding: 18px 20px;
  max-height: calc(100vh - 40px);
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.jts-dlg-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--juno-border-subtle, rgba(223, 195, 125, 0.28));
}
.jts-dlg-title {
  margin: 0;
  font-family: var(--juno-font-title, Georgia, "Cinzel", "Times New Roman", serif);
  font-size: 20px;
  color: var(--juno-gold-bright, #fae3a2);
}
.jts-dlg-close {
  width: 30px;
  height: 30px;
  border-radius: 999px;
  border: 1px solid rgba(223, 195, 125, 0.55);
  background: rgba(14, 21, 36, 0.92);
  color: #f8f5ec;
  font-size: 16px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.jts-dlg-close:hover { border-color: #fef08a; filter: brightness(1.18); }

.jts-opt-list {
  display: flex;
  flex-direction: column;
  gap: 9px;
}
.jts-opt-ctrl {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}
.jts-opt-vol {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 10.5px;
  color: #fae3a2;
  font-variant-numeric: tabular-nums;
}
.jts-opt-vol input[type="range"] {
  width: 78px;
  accent-color: #ecc974;
  cursor: pointer;
}
  display: flex;
  flex-direction: column;
  gap: 9px;
}
.jts-opt-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 12px;
  border-radius: 11px;
  background: rgba(11, 17, 30, 0.78);
  border: 1px solid rgba(223, 195, 125, 0.26);
}
.jts-opt-info strong {
  display: block;
  font-size: 13px;
  color: #fef8e8;
}
.jts-opt-info span {
  display: block;
  font-size: 11px;
  color: var(--juno-text-muted, #9eb0c9);
  margin-top: 2px;
}
.jts-dlg-btn {
  min-width: 116px;
  height: 34px;
  padding: 0 14px;
  border-radius: 999px;
  border: 1px solid rgba(223, 195, 125, 0.65);
  background: rgba(24, 34, 54, 0.94);
  color: #faeed0;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  transition: filter 0.12s, border-color 0.12s;
}
.jts-dlg-btn:hover { filter: brightness(1.14); border-color: #fef08a; }
.jts-dlg-btn.on {
  background: linear-gradient(135deg, rgba(164, 114, 24, 0.95), rgba(102, 66, 14, 0.96));
  border-color: #fde047;
  color: #fffbeb;
}
.jts-dlg-btn.primary {
  background: linear-gradient(135deg, #d4a13d, #9d6d19);
  border-color: #fef08a;
  color: #17141d;
  font-weight: 800;
}
.jts-credits-block {
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 12.5px;
  line-height: 1.5;
  color: #dce6f5;
}
.jts-credits-card {
  padding: 10px 12px;
  border-radius: 10px;
  background: rgba(11, 17, 30, 0.78);
  border: 1px solid rgba(223, 195, 125, 0.24);
}
.jts-credits-card h2 {
  margin: 0 0 4px;
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #fde68a;
}
.jts-credits-card p {
  margin: 0;
  font-size: 12px;
  color: #cbd5e1;
}
.jts-dlg-foot {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding-top: 4px;
}

/* Touch Fullscreen Button & Portrait Orientation Hint */
.jts-fs-btn {
  display: none;
  position: fixed;
  top: max(12px, env(safe-area-inset-top, 0px));
  left: max(14px, env(safe-area-inset-left, 0px));
  z-index: 68;
  min-height: 44px;
  padding: 0 14px;
  border-radius: 999px;
  border: 1px solid rgba(223, 195, 125, 0.62);
  background: rgba(14, 21, 36, 0.9);
  color: #faeed0;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  align-items: center;
  gap: 6px;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.45);
}
html.is-touch .jts-fs-btn {
  display: inline-flex;
}
html.is-standalone .jts-fs-btn {
  display: none;
}

.jts-orient-hint {
  display: none;
  margin-top: 4px;
  padding: 6px 12px;
  border-radius: 999px;
  background: rgba(14, 21, 36, 0.84);
  border: 1px solid rgba(250, 227, 162, 0.42);
  color: #fde68a;
  font-size: 11.5px;
  font-weight: 600;
  letter-spacing: 0.02em;
  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.9);
}
html.is-touch.is-portrait .jts-orient-hint {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

#installAppBtn {
  margin-top: 4px;
  min-height: 44px;
  padding: 0 18px;
  border-radius: 999px;
  border: 1px solid rgba(250, 227, 162, 0.72);
  background: linear-gradient(145deg, rgba(28, 42, 68, 0.94), rgba(14, 21, 36, 0.96));
  color: #fef3c7;
  font-size: 12.5px;
  font-weight: 700;
  letter-spacing: 0.04em;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.45);
}
#installAppBtn.hidden,
#installAppBtn[hidden] {
  display: none !important;
}

/* Touch mode sizing & keyboard tip swap */
html.is-touch .jts-kbd-tip {
  display: none;
}
html.is-touch .jts-admin-wrap {
  top: max(12px, env(safe-area-inset-top, 0px));
  right: max(14px, env(safe-area-inset-right, 0px));
}
html.is-touch .jts-admin-btn {
  min-height: 44px;
  padding: 0 14px;
  font-size: 12px;
}
html.is-touch .jts-admin-drop {
  top: 50px;
  max-height: calc(var(--app-h, 100dvh) - 68px);
  overflow-y: auto;
  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;
}
html.is-touch .jts-admin-item {
  min-height: 44px;
  font-size: 12.5px;
}
html.is-touch .jts-menu-btn {
  min-height: 44px;
  height: 44px;
}
html.is-touch .jts-inline-btn {
  min-height: 44px;
  padding: 0 16px;
  font-size: 12px;
}
html.is-touch .jts-dlg-close {
  width: 44px;
  height: 44px;
  font-size: 20px;
}
html.is-touch .jts-dlg-btn {
  min-height: 44px;
  font-size: 12.5px;
}

@media (pointer: coarse) {
  .jts-menu-btn,
  .jts-inline-btn,
  .jts-dlg-btn,
  .jts-admin-btn,
  .jts-admin-item {
    min-height: 44px;
  }
  .jts-dlg-close {
    width: 44px;
    height: 44px;
  }
}

/* Compact Landscape Phones (740x360, 844x390, 915x412) */
html.is-short #${yn} {
  height: var(--app-h, 100dvh);
  padding: max(12px, env(safe-area-inset-top, 0px)) max(18px, env(safe-area-inset-right, 0px)) max(22px, env(safe-area-inset-bottom, 0px)) max(18px, env(safe-area-inset-left, 0px));
}
html.is-short .jts-center {
  flex-direction: row;
  align-items: center;
  justify-content: space-evenly;
  gap: 18px;
  padding-top: 28px;
  width: 100%;
}
html.is-short .jts-logo-block {
  flex: 1 1 48%;
  padding: 6px 12px;
}
html.is-short .jts-title {
  font-size: clamp(24px, 4.4vw, 38px);
}
html.is-short .jts-subtitle {
  font-size: clamp(11.5px, 1.8vw, 15px);
  letter-spacing: 0.2em;
}
html.is-short .jts-menu-nav {
  flex: 0 1 320px;
  width: min(320px, 46vw);
  padding: 10px 12px;
  gap: 4px;
  border-radius: 16px;
  background: radial-gradient(ellipse at center, rgba(10, 15, 28, 0.72) 0%, rgba(10, 15, 28, 0.42) 68%, rgba(10, 15, 28, 0) 100%);
}
html.is-short .jts-menu-btn {
  width: 100%;
  height: 44px;
  min-height: 44px;
  padding: 0 18px;
}
html.is-short .jts-menu-label {
  font-size: 15.5px;
}
html.is-short .jts-confirm-box {
  position: fixed;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  z-index: 70;
  width: min(360px, calc(100vw - 32px));
}
html.is-short .jts-footer-ver {
  bottom: max(5px, env(safe-area-inset-bottom, 0px));
  font-size: 10px;
}
html.is-short dialog.jts-dialog {
  max-height: calc(var(--app-h, 100dvh) - 18px);
  width: min(560px, calc(100vw - 24px - env(safe-area-inset-left, 0px) - env(safe-area-inset-right, 0px)));
}
html.is-short .jts-dlg-body {
  padding: 12px 16px;
  max-height: calc(var(--app-h, 100dvh) - 22px);
  gap: 10px;
  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;
}
html.is-short .jts-opt-row {
  padding: 8px 10px;
}

@media (max-height: 500px) {
  #${yn} {
    height: var(--app-h, 100dvh);
    padding: max(12px, env(safe-area-inset-top, 0px)) max(18px, env(safe-area-inset-right, 0px)) max(22px, env(safe-area-inset-bottom, 0px)) max(18px, env(safe-area-inset-left, 0px));
  }
  .jts-center {
    flex-direction: row;
    align-items: center;
    justify-content: space-evenly;
    gap: 18px;
    padding-top: 28px;
    width: 100%;
  }
  .jts-logo-block {
    flex: 1 1 48%;
    padding: 6px 12px;
  }
  .jts-title {
    font-size: clamp(24px, 4.4vw, 38px);
  }
  .jts-subtitle {
    font-size: clamp(11.5px, 1.8vw, 15px);
    letter-spacing: 0.2em;
  }
  .jts-menu-nav {
    flex: 0 1 320px;
    width: min(320px, 46vw);
    padding: 8px 12px;
    gap: 4px;
  }
  .jts-menu-btn {
    width: 100%;
    height: 44px;
    min-height: 44px;
    padding: 0 18px;
  }
  .jts-menu-label {
    font-size: 15.5px;
  }
  .jts-footer-ver {
    bottom: max(5px, env(safe-area-inset-bottom, 0px));
    font-size: 10px;
  }
  dialog.jts-dialog {
    max-height: calc(var(--app-h, 100dvh) - 18px);
    width: min(560px, calc(100vw - 24px));
  }
  .jts-dlg-body {
    padding: 12px 16px;
    max-height: calc(var(--app-h, 100dvh) - 22px);
    gap: 10px;
    overscroll-behavior: contain;
    -webkit-overflow-scrolling: touch;
  }
}

@media (orientation: portrait) {
  #${yn} {
    padding: max(68px, calc(env(safe-area-inset-top, 0px) + 56px)) max(14px, env(safe-area-inset-right, 0px)) max(30px, calc(env(safe-area-inset-bottom, 0px) + 22px)) max(14px, env(safe-area-inset-left, 0px));
  }
  dialog.jts-dialog {
    max-height: calc(var(--app-h, 100dvh) - 24px);
  }
  .jts-dlg-body {
    max-height: calc(var(--app-h, 100dvh) - 28px);
    overscroll-behavior: contain;
    -webkit-overflow-scrolling: touch;
  }
  .jts-opt-row {
    flex-wrap: wrap;
  }
}

@media (prefers-reduced-motion: reduce) {
  .jts-mote,
  .jts-title,
  .jts-cursor,
  .jts-logo-block,
  .jts-menu-nav {
    animation: none !important;
  }
  .jts-mote { opacity: 0.35; }
}
`,go=class{constructor(e){S(this,"cb");S(this,"overlay");S(this,"visible",!1);S(this,"hasSave",!1);S(this,"audioOpts",{muted:!1,musicMuted:!1,fastMode:!1,musicVolume:.78,sfxVolume:.85});S(this,"optMusicRange");S(this,"optMusicPct");S(this,"optSfxRange");S(this,"optSfxPct");S(this,"focusedIdx",0);S(this,"confirmOpen",!1);S(this,"adminOpen",!1);S(this,"menuButtons",new Map);S(this,"confirmBox");S(this,"cancelConfirmBtn");S(this,"doConfirmBtn");S(this,"adminBtn");S(this,"adminDrop");S(this,"importInput");S(this,"optionsDialog");S(this,"optMusicBtn");S(this,"optSfxBtn");S(this,"optSpeedBtn");S(this,"creditsDialog");S(this,"orderedActions",["continue","newgame","options","credits"]);S(this,"keyBound",!1);S(this,"onWindowKeyDown",e=>{if(this.visible&&!document.querySelector(".jc-help-backdrop")){if(this.adminOpen&&e.key==="Escape"){e.preventDefault(),e.stopPropagation(),this.setAdminOpen(!1),this.adminBtn.focus();return}if(!(this.optionsDialog.open||this.creditsDialog.open)){if(this.confirmOpen){e.key==="Escape"&&(e.preventDefault(),e.stopPropagation(),this.closeNewGameConfirm());return}if(e.key==="ArrowDown"||e.key==="ArrowUp"||e.key==="Home"||e.key==="End"){e.preventDefault(),e.stopPropagation();let t=this.getEnabledActions();if(t.length===0)return;let a=this.orderedActions[this.focusedIdx],n=t.indexOf(a);n===-1||e.key==="Home"?n=0:e.key==="End"?n=t.length-1:e.key==="ArrowDown"?n=(n+1)%t.length:n=(n-1+t.length)%t.length;let i=t[n];this.setFocusedAction(i,!0);return}if(e.key==="Enter"||e.key===" "){let t=e.target;if(t&&(!this.overlay.contains(t)||t.closest(".jts-admin-wrap")||t.closest(".jts-confirm-box")))return;e.preventDefault(),e.stopPropagation();let a=this.orderedActions[this.focusedIdx];this.activateAction(a)}}}});S(this,"onDocumentClick",e=>{if(!this.visible||!this.adminOpen)return;let t=e.target;t&&!this.adminDrop.contains(t)&&!this.adminBtn.contains(t)&&this.setAdminOpen(!1)});this.cb=e,this.ensureStyles(),this.overlay=this.buildOverlay(),document.body.appendChild(this.overlay)}ensureStyles(){if(Tt(),document.getElementById(ud))return;let e=document.createElement("style");e.id=ud,e.textContent=tp,document.head.appendChild(e)}buildOverlay(){let e=document.getElementById(yn);e&&e.remove();let t=document.createElement("div");t.id=yn,t.className="hidden";let a=document.createElement("div");a.className="jts-bg";let n=document.createElement("div");n.className="jts-vignette";let i=document.createElement("div");i.className="jts-particles",i.setAttribute("aria-hidden","true");for(let P of ep){let L=document.createElement("span");L.className="jts-mote",L.style.left=P.left,L.style.top=P.top,L.style.width=`${P.size}px`,L.style.height=`${P.size}px`,L.style.setProperty("--jts-delay",P.delay),L.style.setProperty("--jts-dur",P.dur),L.style.setProperty("--jts-dx",P.dx),i.appendChild(L)}let r=document.createElement("div");r.className="jts-admin-wrap",this.adminBtn=document.createElement("button"),this.adminBtn.type="button",this.adminBtn.className="jts-admin-btn",this.adminBtn.setAttribute("aria-haspopup","menu"),this.adminBtn.setAttribute("aria-expanded","false"),this.adminBtn.title="Ferramentas de Administra\xE7\xE3o e Editor",this.adminBtn.innerHTML="<span>\u2699</span><span>Admin</span>",this.adminBtn.addEventListener("click",P=>{P.stopPropagation(),this.setAdminOpen(!this.adminOpen)}),this.adminDrop=document.createElement("div"),this.adminDrop.className="jts-admin-drop hidden",this.adminDrop.setAttribute("role","menu");let o=document.createElement("div");o.className="jts-admin-meta",o.textContent="Ferramentas";let l=document.createElement(this.cb.onOpenEditor?"button":"a");l instanceof HTMLAnchorElement?l.href="./editor.html":(l.type="button",l.addEventListener("click",()=>{this.setAdminOpen(!1),this.cb.onOpenEditor?.()})),l.className="jts-admin-item",l.setAttribute("role","menuitem"),l.innerHTML="<span>\u{1F6E0}</span><span>Editor de Fases</span>";let d=document.createElement("button");d.type="button",d.className="jts-admin-item",d.setAttribute("role","menuitem"),d.innerHTML="<span>\u25C8</span><span>Fluxograma &amp; Mapa</span>",d.addEventListener("click",()=>{this.setAdminOpen(!1),this.cb.onOpenCampaignFlow?.()});let c=document.createElement("button");c.type="button",c.className="jts-admin-item",c.setAttribute("role","menuitem"),c.innerHTML="<span>\u{1F4C2}</span><span>Importar Fase (JSON)</span>",this.importInput=document.createElement("input"),this.importInput.type="file",this.importInput.accept=".json,application/json",this.importInput.className="hidden",this.importInput.style.display="none",c.addEventListener("click",()=>{this.setAdminOpen(!1),this.importInput.value="",this.importInput.click()}),this.importInput.addEventListener("change",()=>{let P=this.importInput.files?.[0];P&&this.cb.onImportStageJson(P)});let p=document.createElement("div");p.className="jts-admin-sep";let m=document.createElement("button");m.type="button",m.className="jts-admin-item danger",m.setAttribute("role","menuitem"),m.innerHTML="<span>\u{1F5D1}</span><span>Limpar Fases Custom</span>",m.addEventListener("click",()=>{this.setAdminOpen(!1),this.cb.onClearCustomStages()}),this.adminDrop.append(o,l,d,c,this.importInput,p,m),r.append(this.adminBtn,this.adminDrop);let u=document.createElement("main");u.className="jts-center";let h=document.createElement("div");h.className="jts-logo-block";let b=document.createElement("h1");b.className="jts-title font-title",b.textContent="CR\xD4NICAS DE JUNO";let f=document.createElement("div");f.className="jts-ornament",f.setAttribute("aria-hidden","true"),f.append(document.createElement("span"),document.createElement("i"),document.createElement("span"));let g=document.createElement("p");g.className="jts-subtitle font-title",g.textContent="Arquip\xE9lago dos Ventos",h.append(b,f,g);let v=document.createElement("nav");v.className="jts-menu-nav",v.setAttribute("aria-label","Menu Principal");let k=document.createElement("div");k.className="jts-menu-list";let T=[{id:"continue",label:"Continuar"},{id:"newgame",label:"Novo Jogo"},{id:"options",label:"Op\xE7\xF5es"},{id:"credits",label:"Cr\xE9ditos"}];for(let P of T){let L=document.createElement("button");L.type="button",L.className="jts-menu-btn",L.dataset.action=P.id;let F=document.createElement("span");F.className="jts-menu-inner";let z=document.createElement("span");z.className="jts-cursor",z.setAttribute("aria-hidden","true"),z.textContent="\u25C8";let Y=document.createElement("span");Y.className="jts-menu-label",Y.textContent=P.label,F.append(z,Y),L.appendChild(F),L.addEventListener("mouseenter",()=>{this.isActionDisabled(P.id)||this.setFocusedAction(P.id,!1)}),L.addEventListener("focus",()=>{this.isActionDisabled(P.id)||this.setFocusedAction(P.id,!1)}),L.addEventListener("click",()=>{this.isActionDisabled(P.id)||(this.setFocusedAction(P.id,!1),this.activateAction(P.id))}),this.menuButtons.set(P.id,L),k.appendChild(L)}this.confirmBox=document.createElement("div"),this.confirmBox.className="jts-confirm-box hidden",this.confirmBox.setAttribute("role","region"),this.confirmBox.setAttribute("aria-label","Confirmar Novo Jogo");let I=document.createElement("p");I.className="jts-confirm-msg",I.textContent="H\xE1 um progresso salvo. Iniciar um Novo Jogo apagar\xE1 a campanha atual. Deseja continuar?";let H=document.createElement("div");H.className="jts-confirm-actions",this.cancelConfirmBtn=document.createElement("button"),this.cancelConfirmBtn.type="button",this.cancelConfirmBtn.className="jts-inline-btn",this.cancelConfirmBtn.textContent="Cancelar",this.cancelConfirmBtn.addEventListener("click",()=>this.closeNewGameConfirm()),this.doConfirmBtn=document.createElement("button"),this.doConfirmBtn.type="button",this.doConfirmBtn.className="jts-inline-btn danger",this.doConfirmBtn.textContent="Confirmar Novo Jogo",this.doConfirmBtn.addEventListener("click",()=>{this.closeNewGameConfirm(),this.cb.onNewGame()}),H.append(this.cancelConfirmBtn,this.doConfirmBtn),this.confirmBox.append(I,H);let C=document.createElement("button");C.id="installAppBtn",C.type="button",C.className="hidden",C.hidden=!0,C.textContent="\u{1F4F2} Instalar App";let y=document.createElement("div");y.className="jts-orient-hint",y.setAttribute("role","note"),y.textContent="\u21BB Melhor jogado com o celular deitado";let $=document.createElement("div");$.className="jts-kbd-tip",$.textContent="\u2191 \u2193 Navegar \u2022 Enter Confirmar",v.append(k,this.confirmBox,C,y,$),u.append(h,v);let D=document.createElement("button");D.type="button",D.className="jts-fs-btn",D.setAttribute("aria-label","Entrar em tela cheia"),D.textContent="\u26F6 Tela cheia",D.addEventListener("click",()=>{Nn()});let j=document.createElement("div");j.className="jts-footer-ver",j.textContent="Cr\xF4nicas de Juno \u2022 Edi\xE7\xE3o HD-2D";let B=document.createElement("div");return B.className="jts-version-badge",B.setAttribute("aria-label",`Vers\xE3o ${us}`),B.textContent=us,this.optionsDialog=this.buildOptionsDialog(),this.creditsDialog=this.buildCreditsDialog(),t.append(a,n,i,D,r,u,B,j,this.optionsDialog,this.creditsDialog),t}buildOptionsDialog(){let e=document.createElement("dialog");e.className="jts-dialog",e.setAttribute("aria-labelledby","jtsOptionsTitle");let t=document.createElement("div");t.className="jts-dlg-body juno-scroll";let a=document.createElement("div");a.className="jts-dlg-head";let n=document.createElement("h1");n.id="jtsOptionsTitle",n.className="jts-dlg-title",n.textContent="Op\xE7\xF5es";let i=document.createElement("button");i.type="button",i.className="jts-dlg-close",i.setAttribute("aria-label","Fechar op\xE7\xF5es"),i.textContent="\xD7",i.addEventListener("click",()=>e.close()),a.append(n,i);let r=document.createElement("div");r.className="jts-opt-list";let o=document.createElement("div");o.className="jts-opt-row";let l=document.createElement("div");l.className="jts-opt-info",l.innerHTML="<strong>\u266B M\xFAsica de Batalha</strong><span>Trilha orquestral sintetizada de Juno</span>";let d=document.createElement("div");d.className="jts-opt-ctrl";let c=document.createElement("label");c.className="jts-opt-vol",this.optMusicRange=document.createElement("input"),this.optMusicRange.type="range",this.optMusicRange.min="0",this.optMusicRange.max="100",this.optMusicRange.value=String(Math.round((this.audioOpts.musicVolume??.78)*100)),this.optMusicRange.setAttribute("aria-label","Volume da m\xFAsica"),this.optMusicPct=document.createElement("span"),this.optMusicPct.textContent=`${this.optMusicRange.value}%`,this.optMusicRange.addEventListener("input",()=>{let $=Number(this.optMusicRange.value);this.optMusicPct.textContent=`${$}%`,this.audioOpts.musicVolume=$/100,this.cb.onMusicVolumeChange?.($/100)}),c.append(this.optMusicRange,this.optMusicPct),this.optMusicBtn=document.createElement("button"),this.optMusicBtn.type="button",this.optMusicBtn.className="jts-dlg-btn",this.optMusicBtn.addEventListener("click",()=>this.cb.onToggleMusic()),d.append(c,this.optMusicBtn),o.append(l,d);let p=document.createElement("div");p.className="jts-opt-row";let m=document.createElement("div");m.className="jts-opt-info",m.innerHTML="<strong>\u{1F50A} Efeitos Sonoros (SFX)</strong><span>Golpes, eleva\xE7\xE3o, passos e UI t\xE1tica</span>";let u=document.createElement("div");u.className="jts-opt-ctrl";let h=document.createElement("label");h.className="jts-opt-vol",this.optSfxRange=document.createElement("input"),this.optSfxRange.type="range",this.optSfxRange.min="0",this.optSfxRange.max="100",this.optSfxRange.value=String(Math.round((this.audioOpts.sfxVolume??.85)*100)),this.optSfxRange.setAttribute("aria-label","Volume dos efeitos sonoros"),this.optSfxPct=document.createElement("span"),this.optSfxPct.textContent=`${this.optSfxRange.value}%`,this.optSfxRange.addEventListener("input",()=>{let $=Number(this.optSfxRange.value);this.optSfxPct.textContent=`${$}%`,this.audioOpts.sfxVolume=$/100,this.cb.onSfxVolumeChange?.($/100)}),h.append(this.optSfxRange,this.optSfxPct),this.optSfxBtn=document.createElement("button"),this.optSfxBtn.type="button",this.optSfxBtn.className="jts-dlg-btn",this.optSfxBtn.addEventListener("click",()=>this.cb.onToggleMute()),u.append(h,this.optSfxBtn),p.append(m,u);let b=document.createElement("div");b.className="jts-opt-row";let f=document.createElement("div");f.className="jts-opt-info",f.innerHTML="<strong>\u26A1 Velocidade de Batalha</strong><span>Ritmo das anima\xE7\xF5es e turnos da IA</span>",this.optSpeedBtn=document.createElement("button"),this.optSpeedBtn.type="button",this.optSpeedBtn.className="jts-dlg-btn",this.optSpeedBtn.addEventListener("click",()=>this.cb.onToggleSpeed()),b.append(f,this.optSpeedBtn);let g=document.createElement("div");g.className="jts-opt-row";let v=document.createElement("div");v.className="jts-opt-info",v.innerHTML="<strong>\u{1F5BC} Qualidade de Imagem</strong><span>Auto (Alta no PC/S26), Alta ou 4G (econ\xF4mica)</span>";let k=fo("jts-dlg-btn");g.append(v,k);let T=document.createElement("div");T.className="jts-opt-row";let I=document.createElement("div");I.className="jts-opt-info",I.innerHTML="<strong>? Guia T\xE1tico & Atalhos</strong><span>Eleva\xE7\xE3o, Ring-Out, F\xFAria e teclas de batalha</span>";let H=document.createElement("button");H.type="button",H.className="jts-dlg-btn",H.textContent="Abrir Guia",H.addEventListener("click",()=>{e.close(),this.cb.onOpenGuide()}),T.append(I,H),r.append(o,p,b,g,T);let C=document.createElement("div");C.className="jts-dlg-foot";let y=document.createElement("button");return y.type="button",y.className="jts-dlg-btn primary",y.textContent="Fechar",y.addEventListener("click",()=>e.close()),C.appendChild(y),t.append(a,r,C),e.appendChild(t),bn(e),e}buildCreditsDialog(){let e=document.createElement("dialog");e.className="jts-dialog",e.setAttribute("aria-labelledby","jtsCreditsTitle");let t=document.createElement("div");t.className="jts-dlg-body juno-scroll";let a=document.createElement("div");a.className="jts-dlg-head";let n=document.createElement("h1");n.id="jtsCreditsTitle",n.className="jts-dlg-title",n.textContent="Cr\xE9ditos & Refer\xEAncias";let i=document.createElement("button");i.type="button",i.className="jts-dlg-close",i.setAttribute("aria-label","Fechar cr\xE9ditos"),i.textContent="\xD7",i.addEventListener("click",()=>e.close()),a.append(n,i);let r=document.createElement("div");r.className="jts-credits-block",r.innerHTML=`
      <div class="jts-credits-card">
        <h2>Cr\xF4nicas de Juno \u2014 Arquip\xE9lago dos Ventos</h2>
        <p>RPG T\xE1tico HD-2D isom\xE9trico constru\xEDdo em TypeScript puro, Canvas 2D artesanal e \xE1udio Web Audio.</p>
      </div>
      <div class="jts-credits-card">
        <h2>Inspira\xE7\xF5es T\xE1ticas & Visuais</h2>
        <p><strong>Sword of Convallaria:</strong> est\xE9tica diorama HD-2D, empurr\xE3o/Ring-Out, barris explosivos e HUD em vidro ard\xF3sia com filetes dourados.</p>
        <p style="margin-top:5px"><strong>Tactics Ogre: Reborn:</strong> apresenta\xE7\xE3o \xE9pica de capa e fluxo cl\xE1ssico de campanha.</p>
        <p style="margin-top:5px"><strong>Ragnarok Tactics (PSP):</strong> linha do tempo de iniciativa, F\xFAria compartilhada, atributos e evolu\xE7\xE3o de classes.</p>
        <p style="margin-top:5px"><strong>Dofus:</strong> economia granular de PA/PM, linha de vis\xE3o, colis\xE3o e previews t\xE1ticos precisos.</p>
      </div>
    `;let o=document.createElement("div");o.className="jts-dlg-foot";let l=document.createElement("button");return l.type="button",l.className="jts-dlg-btn primary",l.textContent="Fechar",l.addEventListener("click",()=>e.close()),o.appendChild(l),t.append(a,r,o),e.appendChild(t),bn(e),e}setAdminOpen(e){this.adminOpen=e,this.adminDrop.classList.toggle("hidden",!e),this.adminBtn.classList.toggle("open",e),this.adminBtn.setAttribute("aria-expanded",String(e))}isActionDisabled(e){return e==="continue"&&!this.hasSave}getEnabledActions(){return this.orderedActions.filter(e=>!this.isActionDisabled(e))}setFocusedAction(e,t){let a=this.orderedActions.indexOf(e);a<0||(this.focusedIdx=a,this.orderedActions.forEach(n=>{let i=this.menuButtons.get(n);i&&i.classList.toggle("focused",n===e)}),t&&this.menuButtons.get(e)?.focus({preventScroll:!0}))}openNewGameConfirm(){this.confirmOpen=!0,this.confirmBox.classList.remove("hidden"),this.cancelConfirmBtn.focus({preventScroll:!0})}closeNewGameConfirm(){this.confirmOpen=!1,this.confirmBox.classList.add("hidden"),this.menuButtons.get("newgame")?.focus({preventScroll:!0})}activateAction(e){if(!this.isActionDisabled(e))switch(e){case"continue":this.cb.onContinue();break;case"newgame":this.hasSave?this.openNewGameConfirm():this.cb.onNewGame();break;case"options":this.syncOptionsButtons(),this.optionsDialog.open||this.optionsDialog.showModal();break;case"credits":this.creditsDialog.open||this.creditsDialog.showModal();break}}syncOptionsButtons(){let e=!this.audioOpts.musicMuted,t=!this.audioOpts.muted,a=this.audioOpts.fastMode;this.optMusicBtn.textContent=e?"\u266B Ligada":"\u{1F507} Desligada",this.optMusicBtn.classList.toggle("on",e),this.optMusicBtn.setAttribute("aria-pressed",String(e)),this.optSfxBtn.textContent=t?"\u{1F50A} Ligado":"\u{1F507} Mudo",this.optSfxBtn.classList.toggle("on",t),this.optSfxBtn.setAttribute("aria-pressed",String(t)),this.optSpeedBtn.textContent=a?"2\xD7 R\xE1pido":"1\xD7 Normal",this.optSpeedBtn.classList.toggle("on",a),this.optSpeedBtn.setAttribute("aria-pressed",String(a));let n=Math.round((this.audioOpts.musicVolume??.78)*100);this.optMusicRange&&(this.optMusicRange.value=String(n),this.optMusicPct.textContent=`${n}%`);let i=Math.round((this.audioOpts.sfxVolume??.85)*100);this.optSfxRange&&(this.optSfxRange.value=String(i),this.optSfxPct.textContent=`${i}%`)}bindListeners(e){e&&!this.keyBound?(window.addEventListener("keydown",this.onWindowKeyDown,!0),document.addEventListener("click",this.onDocumentClick),this.keyBound=!0):!e&&this.keyBound&&(window.removeEventListener("keydown",this.onWindowKeyDown,!0),document.removeEventListener("click",this.onDocumentClick),this.keyBound=!1)}show(e){this.hasSave=e.hasSave,this.audioOpts={muted:e.muted,musicMuted:e.musicMuted,fastMode:e.fastMode,musicVolume:e.musicVolume??this.audioOpts.musicVolume??.78,sfxVolume:e.sfxVolume??this.audioOpts.sfxVolume??.85};let t=this.menuButtons.get("continue");t&&(t.setAttribute("aria-disabled",String(!this.hasSave)),t.removeAttribute("title")),this.confirmOpen=!1,this.confirmBox.classList.add("hidden"),this.setAdminOpen(!1),this.syncOptionsButtons(),this.visible=!0,this.overlay.classList.remove("hidden"),this.bindListeners(!0);let a=this.hasSave?"continue":"newgame";this.setFocusedAction(a,!1),requestAnimationFrame(()=>{this.visible&&this.menuButtons.get(a)?.focus({preventScroll:!0})})}hide(){this.visible=!1,this.confirmOpen=!1,this.confirmBox.classList.add("hidden"),this.setAdminOpen(!1),this.optionsDialog.open&&this.optionsDialog.close(),this.creditsDialog.open&&this.creditsDialog.close(),this.overlay.classList.add("hidden"),this.bindListeners(!1)}updateOptionsState(e){this.audioOpts={muted:e.muted,musicMuted:e.musicMuted,fastMode:e.fastMode,musicVolume:e.musicVolume??this.audioOpts.musicVolume??.78,sfxVolume:e.sfxVolume??this.audioOpts.sfxVolume??.85},this.syncOptionsButtons()}isVisible(){return this.visible}};var md="juno-world-map-css",Un="worldMapHub",ap={"cliff-of-harpies":"./assets/bg/stage1-penhasco-clean.webp","broken-wind-bridge":"./assets/bg/stage2-ponte-clean.webp","shattered-sky-altar":"./assets/bg/stage3-altar-clean.webp","stage4-cidadela":"./assets/bg/stage4-cidadela-clean.webp","stage5-santuario":"./assets/bg/stage5-santuario-clean.webp"},np={weapon1h:"Arma 1M",weapon2h:"Arma 2M",shield:"Escudo",armor:"Armadura"};function hd(s){let e=[];return s.maxHp&&e.push(`+${s.maxHp} HP`),s.atk&&e.push(`+${s.atk} ATK`),s.matk&&e.push(`+${s.matk} MATK`),s.rangedAtk&&e.push(`+${s.rangedAtk} DIST`),s.def&&e.push(`+${s.def} DEF`),s.mdef&&e.push(`+${s.mdef} DEFM`),s.spd&&e.push(`+${s.spd} Vel`),s.jump&&e.push(`+${s.jump} Salto`),s.maxPm&&e.push(`+${s.maxPm} PM`),s.critPct&&e.push(`+${s.critPct}% Cr\xEDt`),s.evasionPct&&e.push(`+${s.evasionPct}% Esq`),s.collisionBonusPct&&e.push(`+${s.collisionBonusPct}% Colis\xE3o`),s.vsFlyingBonusPct&&e.push(`+${s.vsFlyingBonusPct}% vs Voador`),s.elemDmgPct&&e.push(`+${s.elemDmgPct}% Elem`),s.healBonusPct&&e.push(`+${s.healBonusPct}% Cura`),s.furyGainPct&&e.push(`+${s.furyGainPct}% F\xFAria`),s.startShield&&e.push(`+${s.startShield} Escudo inicial`),s.regenPerTurn&&e.push(`+${s.regenPerTurn} Regen/t`),s.kbBonus&&e.push(`+${s.kbBonus} KB`),s.backstabBonusPct&&e.push(`+${s.backstabBonusPct}% Costas`),s.highGroundBonusPct&&e.push(`+${s.highGroundBonusPct}% Terreno Alto`),s.collisionDmgRedPct&&e.push(`-${s.collisionDmgRedPct}% Colis\xE3o receb.`),s.turn1BonusPm&&e.push(`+${s.turn1BonusPm} PM Turno 1`),e}var ip=`
/* \u2500\u2500 Cr\xF4nicas de Juno: World Map Hub \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
#${Un} {
  position: fixed;
  inset: 0;
  z-index: 46;
  overflow: hidden;
  font-family: var(--juno-font-sans, "Segoe UI", "Inter", system-ui, -apple-system, sans-serif);
  color: var(--juno-text, #f8f5ec);
  background: #131c2e;
  pointer-events: auto;
}
#${Un}.hidden {
  display: none !important;
}
.wmh-stage-layer {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.wmh-bg {
  position: absolute;
  inset: 0;
  background: url('./assets/bg/world-map-juno.webp') center/cover no-repeat;
  pointer-events: none;
}
html.quality-4g .wmh-bg {
  background-image: url('./assets-mobile/bg/world-map-juno.webp');
}
.wmh-vignette {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse at center, rgba(16, 22, 34, 0) 44%, rgba(8, 13, 24, 0.52) 100%),
    linear-gradient(180deg, rgba(8, 13, 24, 0.5) 0%, rgba(8, 13, 24, 0) 20%, rgba(8, 13, 24, 0) 68%, rgba(7, 11, 20, 0.88) 100%);
  pointer-events: none;
}

/* SVG Routes */
.wmh-routes {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 2;
}
.wmh-route-shadow {
  fill: none;
  stroke: rgba(12, 18, 30, 0.62);
  stroke-width: 7px;
  stroke-linecap: round;
  vector-effect: non-scaling-stroke;
}
.wmh-route-line {
  fill: none;
  stroke-width: 3.4px;
  stroke-linecap: round;
  vector-effect: non-scaling-stroke;
}
.wmh-route-line.lit {
  stroke: #fde047;
  filter: drop-shadow(0 0 6px rgba(250, 204, 21, 0.85));
}
.wmh-route-line.locked {
  stroke: rgba(148, 163, 184, 0.72);
  stroke-dasharray: 7 7;
}

/* Map Nodes */
.wmh-nodes {
  position: absolute;
  inset: 0;
  z-index: 4;
  pointer-events: none;
}
.wmh-node {
  position: absolute;
  transform: translate(-50%, -50%);
  border: none;
  background: transparent;
  padding: 0;
  cursor: pointer;
  pointer-events: auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  transition: transform 0.18s cubic-bezier(0.22, 1, 0.36, 1);
}
.wmh-node:hover {
  transform: translate(-50%, -54%) scale(1.06);
}
.wmh-node.active {
  transform: translate(-50%, -55%) scale(1.08);
  z-index: 8;
}
.wmh-node:focus-visible {
  outline: 2px solid #fef08a;
  outline-offset: 6px;
  border-radius: 14px;
}
.wmh-node-ring {
  position: relative;
  width: 84px;
  height: 84px;
  border-radius: 50%;
  padding: 3px;
  background: linear-gradient(145deg, #f3d98c, #8c6520);
  box-shadow:
    0 12px 24px rgba(0, 0, 0, 0.62),
    0 0 0 3px rgba(13, 20, 34, 0.68);
  transition: box-shadow 0.18s, filter 0.18s;
}
.wmh-node-ring img {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
  display: block;
  background: #172133;
}
.wmh-node.active .wmh-node-ring {
  background: linear-gradient(145deg, #fffbeb, #facc15 55%, #b45309);
  animation: wmhRingPulse 2.1s ease-in-out infinite;
}
@keyframes wmhRingPulse {
  0%, 100% {
    box-shadow:
      0 12px 28px rgba(0, 0, 0, 0.72),
      0 0 20px rgba(250, 204, 21, 0.78),
      0 0 0 4px rgba(254, 240, 138, 0.3);
  }
  50% {
    box-shadow:
      0 12px 32px rgba(0, 0, 0, 0.75),
      0 0 30px rgba(253, 224, 71, 0.95),
      0 0 0 7px rgba(254, 240, 138, 0.16);
  }
}
.wmh-node.done:not(.active) .wmh-node-ring {
  background: linear-gradient(145deg, #a7f3d0, #10b981 60%, #065f46);
}
.wmh-node.locked {
  cursor: not-allowed;
}
.wmh-node.locked .wmh-node-ring {
  background: linear-gradient(145deg, #94a3b8, #475569);
  filter: sepia(0.84) saturate(0.55) brightness(0.66);
  animation: none;
  box-shadow:
    0 8px 18px rgba(0, 0, 0, 0.55),
    0 0 0 3px rgba(15, 23, 42, 0.65);
}
.wmh-node.locked.active .wmh-node-ring {
  filter: sepia(0.72) saturate(0.65) brightness(0.78);
  animation: none;
  box-shadow:
    0 10px 22px rgba(0, 0, 0, 0.64),
    0 0 0 3px rgba(248, 113, 113, 0.62);
}

/* Clean Top-Rim Banner Marker (never obscures node art) */
.wmh-banner-pin {
  position: absolute;
  top: -15px;
  left: 50%;
  transform: translateX(-50%);
  min-width: 24px;
  height: 22px;
  padding: 0 6px;
  border-radius: 999px;
  background: linear-gradient(145deg, #fffbeb, #eab308);
  border: 1.5px solid #92400e;
  color: #17141d;
  font-size: 11px;
  font-weight: 900;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.68), 0 0 12px rgba(250, 204, 21, 0.72);
  pointer-events: none;
}

.wmh-pin {
  position: absolute;
  top: -4px;
  right: -5px;
  width: 26px;
  height: 26px;
  border-radius: 999px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: Georgia, serif;
  font-size: 12px;
  font-weight: 900;
  border: 2px solid #fef08a;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.62);
  color: #17141d;
}
.wmh-pin.S { background: linear-gradient(145deg, #fffbeb, #facc15); }
.wmh-pin.A { background: linear-gradient(145deg, #f8fafc, #60a5fa); border-color: #dbeafe; }
.wmh-pin.B,
.wmh-pin.done { background: linear-gradient(145deg, #a7f3d0, #10b981); border-color: #ecfdf5; }
.wmh-pin.lock {
  background: linear-gradient(145deg, #334155, #0f172a);
  border-color: rgba(203, 213, 225, 0.65);
  color: #f1f5f9;
  font-size: 12px;
}

.wmh-node-label {
  padding: 5px 12px;
  border-radius: 999px;
  background: linear-gradient(145deg, rgba(19, 28, 46, 0.95), rgba(10, 16, 28, 0.97));
  border: 1px solid rgba(223, 195, 125, 0.65);
  color: #fef8e8;
  font-size: 11.5px;
  font-weight: 700;
  white-space: nowrap;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.56);
}
.wmh-node.active .wmh-node-label {
  border-color: #fde047;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.66), 0 0 12px rgba(250, 204, 21, 0.24);
}
.wmh-node.locked .wmh-node-label {
  border-color: rgba(148, 163, 184, 0.42);
  color: #cbd5e1;
  background: rgba(15, 23, 42, 0.92);
}
.wmh-node-roman {
  color: #fde047;
  font-family: Georgia, serif;
  font-size: 11px;
}
.wmh-node.locked .wmh-node-roman { color: #94a3b8; }

/* Lock Warning Toast */
.wmh-warn-banner {
  position: fixed;
  top: 68px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 12;
  padding: 7px 16px;
  border-radius: 999px;
  background: linear-gradient(135deg, rgba(88, 28, 36, 0.96), rgba(38, 14, 22, 0.98));
  border: 1px solid rgba(252, 165, 165, 0.72);
  color: #fee2e2;
  font-size: 12px;
  font-weight: 700;
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.6);
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.18s ease;
}
.wmh-warn-banner.visible { opacity: 1; }

/* Top-Right Compact Utility Bar */
.wmh-top {
  position: relative;
  z-index: 10;
  padding: 14px 18px 0;
  display: flex;
  align-items: flex-start;
  justify-content: flex-end;
  pointer-events: none;
}
.wmh-company-bar {
  pointer-events: auto;
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  padding: 6px 8px 6px 14px;
  border-radius: 999px;
  background: linear-gradient(145deg, rgba(22, 33, 54, 0.95), rgba(11, 17, 30, 0.97));
  border: 1.5px solid var(--juno-border, rgba(229, 201, 132, 0.72));
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.54), inset 0 1px 0 rgba(255, 245, 212, 0.12);
}
.wmh-company-name {
  display: flex;
  flex-direction: column;
  line-height: 1.1;
  padding-right: 10px;
  border-right: 1px solid rgba(223, 195, 125, 0.28);
}
.wmh-company-name strong {
  font-family: var(--juno-font-title, Georgia, "Cinzel", "Times New Roman", serif);
  font-size: 11px;
  letter-spacing: 0.1em;
  color: var(--juno-gold-bright, #fae3a2);
}
.wmh-company-name span {
  font-size: 10px;
  color: #bae6fd;
  font-weight: 700;
  margin-top: 2px;
}
.wmh-gold-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 30px;
  padding: 0 10px;
  border-radius: 999px;
  background: rgba(180, 120, 20, 0.22);
  border: 1px solid rgba(250, 204, 21, 0.5);
  font-size: 12px;
  font-weight: 800;
  color: #fef08a;
  font-variant-numeric: tabular-nums;
}
.wmh-top-actions {
  display: flex;
  align-items: center;
  gap: 6px;
  position: relative;
}
.wmh-admin-wrap {
  position: relative;
}
.wmh-admin-drop {
  position: absolute;
  top: calc(100% + 6px);
  right: 0;
  min-width: 170px;
  padding: 6px;
  border-radius: 10px;
  background: linear-gradient(160deg, rgba(22, 33, 54, 0.98), rgba(10, 15, 27, 0.99));
  border: 1px solid rgba(223, 195, 125, 0.65);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.72);
  display: flex;
  flex-direction: column;
  gap: 4px;
  z-index: 40;
}
.wmh-admin-drop.hidden { display: none; }
.wmh-admin-drop .wmh-util-btn { width: 100%; justify-content: flex-start; }
.wmh-util-btn {
  height: 30px;
  padding: 0 10px;
  border-radius: 999px;
  border: 1px solid rgba(223, 195, 125, 0.45);
  background: rgba(15, 23, 40, 0.92);
  color: #faeed0;
  font-size: 11.5px;
  font-weight: 700;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  transition: filter 0.12s, border-color 0.12s, background 0.12s;
}
.wmh-util-btn:hover {
  border-color: #fef08a;
  background: rgba(28, 42, 70, 0.96);
  filter: brightness(1.1);
}
.wmh-custom-dot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: #38bdf8;
  box-shadow: 0 0 6px #38bdf8;
}
.wmh-help-btn {
  width: 30px;
  height: 30px;
  border-radius: 999px;
  border: 1px solid rgba(223, 195, 125, 0.62);
  background: rgba(15, 23, 40, 0.94);
  color: #faeed0;
  font-size: 13px;
  font-weight: 800;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: filter 0.12s, border-color 0.12s;
}
.wmh-help-btn:hover { filter: brightness(1.18); border-color: #fef08a; }

/* Bottom Dock: Campaign Actions Left + Stage Briefing & Primary CTA Right */
.wmh-dock-wrap {
  position: relative;
  z-index: 10;
  padding: 0 18px 16px;
  pointer-events: none;
}
.wmh-dock {
  pointer-events: auto;
  max-width: 1200px;
  margin: 0 auto;
  padding: 10px 14px;
  border-radius: 15px;
  background: var(--juno-panel, linear-gradient(155deg, rgba(22, 33, 54, 0.96), rgba(11, 17, 30, 0.98)));
  border: 1.5px solid var(--juno-border, rgba(229, 201, 132, 0.78));
  box-shadow: 0 14px 36px rgba(0, 0, 0, 0.68), inset 0 1px 0 rgba(255, 245, 212, 0.14);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  flex-wrap: wrap;
}
.wmh-dock-left {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.wmh-dock-btn {
  height: 44px;
  padding: 0 15px;
  font-size: 13px;
}
.wmh-dock-btn.attention {
  border-color: rgba(250, 204, 21, 0.72);
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.38), 0 0 14px rgba(250, 204, 21, 0.16);
}
.wmh-squad-alert {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  margin-left: 2px;
  padding: 2px 7px;
  border-radius: 999px;
  background: rgba(234, 179, 8, 0.14);
  border: 1px solid rgba(250, 204, 21, 0.42);
  color: #fde68a;
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 0.02em;
}
.wmh-gold-dot {
  width: 7px;
  height: 7px;
  border-radius: 999px;
  background: #fde047;
  box-shadow: 0 0 8px rgba(253, 224, 71, 0.9);
  animation: wmhDotPulse 1.6s ease-in-out infinite;
}
@keyframes wmhDotPulse {
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.32); opacity: 0.72; }
}

.wmh-dock-right {
  flex: 1 1 auto;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 14px;
  flex-wrap: wrap;
  min-width: 0;
}
.wmh-briefing {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  text-align: right;
  gap: 3px;
  min-width: 0;
  padding-right: 14px;
  border-right: 1px solid rgba(223, 195, 125, 0.24);
}
.wmh-brief-head {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 2px;
}
.wmh-brief-title-row {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 7px;
  flex-wrap: wrap;
}
.wmh-brief-chap {
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #bae6fd;
}
.wmh-brief-title {
  margin: 0;
  font-family: var(--juno-font-title, Georgia, "Cinzel", "Times New Roman", serif);
  font-size: 16.5px;
  font-weight: 700;
  color: var(--juno-gold-bright, #fae3a2);
  line-height: 1.15;
}
.wmh-status-pill {
  padding: 1.5px 7px;
  border-radius: 999px;
  font-size: 9.5px;
  font-weight: 800;
  letter-spacing: 0.04em;
}
.wmh-status-pill.done { background: rgba(16, 185, 129, 0.2); border: 1px solid rgba(52, 211, 153, 0.58); color: #a7f3d0; }
.wmh-status-pill.open { background: rgba(234, 179, 8, 0.18); border: 1px solid rgba(250, 204, 21, 0.58); color: #fef08a; }
.wmh-status-pill.locked { background: rgba(185, 28, 28, 0.26); border: 1px solid rgba(248, 113, 113, 0.58); color: #fecaca; }

.wmh-brief-meta {
  font-size: 11.5px;
  color: #d8e2f2;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  flex-wrap: wrap;
  gap: 5px 9px;
}
.wmh-brief-meta strong {
  color: #fff8e6;
}
.wmh-brief-lock {
  color: #fca5a5;
  font-weight: 700;
}

.wmh-prep-btn {
  height: 46px;
  padding: 0 24px;
  font-size: 13.5px;
  flex-shrink: 0;
}

.wmh-dock-btn:focus-visible,
.wmh-prep-btn:focus-visible,
.wmh-util-btn:focus-visible,
.wmh-help-btn:focus-visible,
.wmh-dlg-close:focus-visible,
.wmh-dlg-btn:focus-visible {
  outline: 2px solid #fef08a;
  outline-offset: 2px;
}

/* Native <dialog> Modals inside World Map */
dialog.wmh-dialog {
  margin: auto;
  padding: 0;
  width: min(680px, calc(100vw - 26px));
  max-height: calc(100vh - 34px);
  border-radius: 15px;
  border: 1.5px solid var(--juno-border, rgba(229, 201, 132, 0.84));
  background: var(--juno-panel-elevated, linear-gradient(155deg, rgba(28, 41, 64, 0.98), rgba(13, 20, 35, 0.99)));
  color: var(--juno-text, #f8f5ec);
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.8), inset 0 1px 0 rgba(255, 245, 212, 0.16);
  overflow: hidden;
}
dialog.wmh-dialog.narrow { width: min(470px, calc(100vw - 26px)); }
dialog.wmh-dialog:modal { overscroll-behavior: contain; }
dialog.wmh-dialog::backdrop {
  background: rgba(5, 8, 16, 0.78);
  overflow: hidden;
  overscroll-behavior: contain;
}
.wmh-dlg-body {
  padding: 18px 20px;
  max-height: calc(100vh - 38px);
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.wmh-dlg-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--juno-border-subtle, rgba(223, 195, 125, 0.28));
}
.wmh-dlg-title {
  margin: 0;
  font-family: var(--juno-font-title, Georgia, "Cinzel", "Times New Roman", serif);
  font-size: 20px;
  color: var(--juno-gold-bright, #fae3a2);
}
.wmh-dlg-close {
  width: 30px;
  height: 30px;
  border-radius: 999px;
  border: 1px solid rgba(223, 195, 125, 0.55);
  background: rgba(14, 21, 36, 0.92);
  color: #f8f5ec;
  font-size: 16px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.wmh-dlg-close:hover { border-color: #fef08a; filter: brightness(1.18); }

.wmh-sec-title {
  margin: 0 0 8px;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #bae6fd;
}
.wmh-inv-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 8px;
}
.wmh-inv-card {
  padding: 9px 11px;
  border-radius: 11px;
  background: rgba(11, 17, 30, 0.78);
  border: 1px solid rgba(223, 195, 125, 0.28);
  display: flex;
  gap: 10px;
  align-items: flex-start;
}
.wmh-inv-ico {
  width: 36px;
  height: 36px;
  border-radius: 9px;
  background: rgba(18, 28, 46, 0.92);
  border: 1.5px solid var(--rarity-col, #cbd5e1);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  flex-shrink: 0;
}
.wmh-inv-meta { flex: 1; min-width: 0; }
.wmh-inv-name {
  font-size: 12.5px;
  font-weight: 800;
  color: var(--rarity-col, #f8f5ec);
  line-height: 1.2;
}
.wmh-inv-sub {
  margin-top: 2px;
  font-size: 10.5px;
  color: var(--juno-text-muted, #9eb0c9);
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}
.wmh-inv-stats {
  margin-top: 4px;
  font-size: 10.5px;
  color: #e2e8f0;
  line-height: 1.35;
}
.wmh-owner-tag {
  padding: 1px 6px;
  border-radius: 999px;
  font-size: 9.5px;
  font-weight: 800;
  background: rgba(56, 189, 248, 0.16);
  border: 1px solid rgba(56, 189, 248, 0.42);
  color: #bae6fd;
}
.wmh-owner-tag.free {
  background: rgba(16, 185, 129, 0.16);
  border-color: rgba(52, 211, 153, 0.42);
  color: #a7f3d0;
}
.wmh-empty {
  padding: 14px;
  border-radius: 10px;
  background: rgba(11, 17, 30, 0.65);
  border: 1px dashed rgba(148, 163, 184, 0.35);
  color: #94a3b8;
  font-size: 12px;
  text-align: center;
}
.wmh-custom-row {
  padding: 10px 12px;
  border-radius: 11px;
  background: rgba(11, 17, 30, 0.78);
  border: 1px solid rgba(125, 211, 252, 0.35);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.wmh-custom-row strong { display: block; font-size: 13.5px; color: #fae3a2; }
.wmh-custom-row span { display: block; font-size: 11px; color: #cbd5e1; margin-top: 2px; }

.wmh-dlg-btn {
  height: 34px;
  padding: 0 14px;
  border-radius: 999px;
  border: 1px solid rgba(223, 195, 125, 0.65);
  background: rgba(24, 34, 54, 0.94);
  color: #faeed0;
  font-size: 12px;
  font-weight: 700;
  text-decoration: none;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}
.wmh-dlg-btn:hover { filter: brightness(1.14); border-color: #fef08a; }
.wmh-dlg-btn.on {
  background: linear-gradient(135deg, rgba(164, 114, 24, 0.95), rgba(102, 66, 14, 0.96));
  border-color: #fde047;
  color: #fffbeb;
}
.wmh-dlg-btn.primary {
  background: linear-gradient(135deg, #d4a13d, #9d6d19);
  border-color: #fef08a;
  color: #17141d;
  font-weight: 800;
}
.wmh-opt-list { display: flex; flex-direction: column; gap: 9px; }
.wmh-opt-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 12px;
  border-radius: 11px;
  background: rgba(11, 17, 30, 0.78);
  border: 1px solid rgba(223, 195, 125, 0.26);
}
.wmh-opt-row strong { display: block; font-size: 13px; color: #fef8e8; }
.wmh-opt-row span { display: block; font-size: 11px; color: #9eb0c9; margin-top: 2px; }
.wmh-dlg-foot {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

@media (max-width: 960px) {
  .wmh-dock {
    justify-content: center;
  }
  .wmh-dock-right {
    justify-content: center;
  }
  .wmh-briefing {
    align-items: center;
    text-align: center;
    border-right: none;
    padding-right: 0;
  }
  .wmh-brief-head,
  .wmh-brief-meta {
    justify-content: center;
  }
}
@media (max-width: 760px) {
  .wmh-top { padding: 10px 12px 0; }
  .wmh-company-bar { border-radius: 14px; padding: 8px 10px; }
  .wmh-node-ring { width: 64px; height: 64px; }
  .wmh-prep-btn { width: 100%; }
}
.wmh-pan-surface {
  position: absolute;
  inset: 0;
  transform-origin: center center;
  touch-action: none;
  cursor: grab;
}
.wmh-pan-surface.is-dragging {
  cursor: grabbing;
}
.wmh-cam-controls {
  position: absolute;
  right: max(10px, env(safe-area-inset-right, 0px));
  bottom: max(62px, calc(env(safe-area-inset-bottom, 0px) + 56px));
  z-index: 25;
  display: flex;
  flex-direction: column;
  gap: 5px;
  pointer-events: auto;
}
.wmh-cam-btn {
  width: 34px;
  height: 34px;
  padding: 0;
  border-radius: 999px;
  border: 1px solid rgba(223, 195, 125, 0.68);
  background: rgba(14, 21, 36, 0.9);
  color: #fef3c7;
  font-size: 16px;
  font-weight: 800;
  line-height: 1;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 5px 14px rgba(0, 0, 0, 0.5);
  position: relative;
}
.wmh-cam-btn:hover { border-color: #fef08a; filter: brightness(1.16); }
.wmh-cam-btn.reset { font-size: 13px; color: #fde68a; }
.wmh-cam-btn.reset.dim { opacity: 0.5; }
.wmh-zoom-pct {
  text-align: center;
  font-size: 9px;
  font-weight: 800;
  color: #fef08a;
  background: rgba(10, 15, 28, 0.82);
  border: 1px solid rgba(223, 195, 125, 0.38);
  border-radius: 999px;
  padding: 1px 4px;
  pointer-events: none;
  font-variant-numeric: tabular-nums;
}
.wmh-zoom-reset {
  display: none;
}

/* Touch Targets */
html.is-touch .wmh-util-btn,
html.is-touch .wmh-dock-btn,
html.is-touch .wmh-prep-btn,
html.is-touch .wmh-dlg-btn {
  min-height: 44px;
}
html.is-touch .wmh-help-btn,
html.is-touch .wmh-dlg-close {
  width: 44px;
  height: 44px;
  font-size: 18px;
}
html.is-touch .wmh-node {
  min-width: 48px;
  min-height: 48px;
}
html.is-touch .wmh-cam-btn::after {
  content: "";
  position: absolute;
  inset: -6px;
}
html.is-touch .wmh-dlg-body {
  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;
}

@media (pointer: coarse) {
  .wmh-util-btn,
  .wmh-dock-btn,
  .wmh-prep-btn,
  .wmh-dlg-btn {
    min-height: 44px;
  }
  .wmh-help-btn,
  .wmh-dlg-close {
    width: 44px;
    height: 44px;
  }
  .wmh-node {
    min-width: 48px;
    min-height: 48px;
  }
  .wmh-cam-btn::after {
    content: "";
    position: absolute;
    inset: -6px;
  }
}

/* Compact Landscape Phones (740x360, 844x390, 915x412) */
html.is-short #${Un} {
  height: var(--app-h, 100dvh);
}
html.is-short .wmh-top {
  padding: max(4px, env(safe-area-inset-top, 0px)) max(8px, env(safe-area-inset-right, 0px)) 0 max(8px, env(safe-area-inset-left, 0px));
  gap: 6px;
  align-items: center;
}
html.is-short .wmh-company-bar {
  max-width: 100%;
  flex-wrap: nowrap;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  overscroll-behavior: contain;
  scrollbar-width: none;
  padding: 3px 5px 3px 9px;
  gap: 5px;
  border-radius: 12px;
}
html.is-short .wmh-company-bar::-webkit-scrollbar {
  display: none;
}
html.is-short .wmh-company-name {
  flex-shrink: 0;
  padding-right: 6px;
}
html.is-short .wmh-company-name strong { font-size: 10px; }
html.is-short .wmh-company-name span { font-size: 9px; white-space: nowrap; }
html.is-short .wmh-gold-pill { flex-shrink: 0; height: 28px; padding: 0 8px; font-size: 10.5px; }
html.is-short .wmh-top-actions { flex-shrink: 0; gap: 4px; }
html.is-short .wmh-util-btn {
  flex-shrink: 0;
  height: 30px;
  min-height: 30px !important;
  padding: 0 8px;
  font-size: 10.5px;
  white-space: nowrap;
  position: relative;
}
html.is-short .wmh-util-btn::after { content: ""; position: absolute; inset: -6px -2px; }
html.is-short .wmh-help-btn { flex-shrink: 0; width: 30px; height: 30px; font-size: 13px; }
html.is-short .wmh-node-ring { width: 48px; height: 48px; padding: 2px; }
html.is-short .wmh-node { gap: 3px; }
html.is-short .wmh-node-label { padding: 2px 7px; font-size: 10px; }
html.is-short .wmh-pin { width: 19px; height: 19px; font-size: 9.5px; }
html.is-short .wmh-banner-pin { top: -11px; height: 17px; font-size: 9px; }
html.is-short .wmh-warn-banner { top: max(42px, calc(env(safe-area-inset-top, 0px) + 38px)); font-size: 11px; max-width: calc(100vw - 24px); text-align: center; }
html.is-short .wmh-cam-controls {
  right: max(8px, env(safe-area-inset-right, 0px));
  bottom: max(54px, calc(env(safe-area-inset-bottom, 0px) + 48px));
  gap: 4px;
}
html.is-short .wmh-cam-btn { width: 32px; height: 32px; font-size: 15px; }
html.is-short .wmh-dock-wrap {
  padding: 0 max(8px, env(safe-area-inset-right, 0px)) max(4px, env(safe-area-inset-bottom, 0px)) max(8px, env(safe-area-inset-left, 0px));
}
html.is-short .wmh-dock {
  flex-wrap: nowrap;
  padding: 4px 7px;
  gap: 6px;
  border-radius: 10px;
}
html.is-short .wmh-dock-left {
  flex-wrap: nowrap;
  gap: 5px;
  flex-shrink: 0;
}
html.is-short .wmh-dock-btn {
  height: 34px;
  min-height: 34px !important;
  padding: 0 9px;
  font-size: 11px;
  white-space: nowrap;
  position: relative;
}
html.is-short .wmh-dock-btn::after { content: ""; position: absolute; inset: -5px -2px; }
html.is-short .wmh-squad-alert { display: none; }
html.is-short .wmh-dock-right {
  flex-wrap: nowrap;
  gap: 7px;
  justify-content: flex-end;
  min-width: 0;
}
html.is-short .wmh-briefing {
  align-items: flex-end;
  text-align: right;
  padding-right: 8px;
  border-right: 1px solid rgba(223, 195, 125, 0.24);
  overflow: hidden;
}
html.is-short .wmh-brief-chap { display: none; }
html.is-short .wmh-brief-title { font-size: 12px; white-space: nowrap; }
html.is-short .wmh-brief-title-row { flex-wrap: nowrap; gap: 5px; }
html.is-short .wmh-status-pill { font-size: 9px; padding: 1px 6px; }
html.is-short .wmh-brief-meta { display: none; }
html.is-short .wmh-prep-btn {
  width: auto !important;
  height: 36px;
  min-height: 36px !important;
  padding: 0 12px;
  font-size: 11px;
  white-space: nowrap;
  position: relative;
}
html.is-short .wmh-prep-btn::after { content: ""; position: absolute; inset: -4px 0; }
html.is-short dialog.wmh-dialog {
  max-height: calc(var(--app-h, 100dvh) - 18px);
  width: min(640px, calc(100vw - 24px - env(safe-area-inset-left, 0px) - env(safe-area-inset-right, 0px)));
}
html.is-short .wmh-dlg-body {
  max-height: calc(var(--app-h, 100dvh) - 22px);
  padding: 12px 16px;
  gap: 10px;
  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;
}

@media (max-height: 500px) {
  #${Un} { height: var(--app-h, 100dvh); }
  .wmh-top {
    padding: max(4px, env(safe-area-inset-top, 0px)) max(8px, env(safe-area-inset-right, 0px)) 0 max(8px, env(safe-area-inset-left, 0px));
    align-items: center;
  }
  .wmh-company-bar {
    max-width: 100%;
    flex-wrap: nowrap;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    overscroll-behavior: contain;
    padding: 3px 5px 3px 9px;
    gap: 5px;
    border-radius: 12px;
  }
  .wmh-node-ring { width: 48px; height: 48px; }
  .wmh-dock-wrap {
    padding: 0 max(8px, env(safe-area-inset-right, 0px)) max(4px, env(safe-area-inset-bottom, 0px)) max(8px, env(safe-area-inset-left, 0px));
  }
  .wmh-dock { flex-wrap: nowrap; padding: 4px 7px; gap: 6px; border-radius: 10px; }
  .wmh-dock-left, .wmh-dock-right { flex-wrap: nowrap; gap: 5px; }
  .wmh-brief-chap, .wmh-brief-meta { display: none; }
  .wmh-prep-btn { width: auto; height: 36px; min-height: 36px; padding: 0 12px; font-size: 11px; white-space: nowrap; }
  dialog.wmh-dialog { max-height: calc(var(--app-h, 100dvh) - 18px); }
  .wmh-dlg-body { max-height: calc(var(--app-h, 100dvh) - 22px); padding: 12px 16px; overscroll-behavior: contain; -webkit-overflow-scrolling: touch; }
}

@media (orientation: portrait) {
  .wmh-top {
    padding: max(10px, env(safe-area-inset-top, 0px)) max(10px, env(safe-area-inset-right, 0px)) 0 max(10px, env(safe-area-inset-left, 0px));
  }
  .wmh-company-bar {
    max-width: 100%;
    overflow-x: auto;
    flex-wrap: nowrap;
    -webkit-overflow-scrolling: touch;
    border-radius: 14px;
  }
  .wmh-dock-wrap {
    padding: 0 max(10px, env(safe-area-inset-right, 0px)) max(10px, env(safe-area-inset-bottom, 0px)) max(10px, env(safe-area-inset-left, 0px));
  }
  .wmh-node-label { font-size: 10.5px; padding: 3px 8px; }
  dialog.wmh-dialog { max-height: calc(var(--app-h, 100dvh) - 24px); }
  .wmh-dlg-body { max-height: calc(var(--app-h, 100dvh) - 28px); overscroll-behavior: contain; -webkit-overflow-scrolling: touch; }
  .wmh-inv-grid { grid-template-columns: 1fr; }
}

@media (prefers-reduced-motion: reduce) {
  .wmh-node.active .wmh-node-ring,
  .wmh-gold-dot {
    animation: none !important;
  }
}
`,bo=class{constructor(e){S(this,"hub");S(this,"stageLayer");S(this,"cb");S(this,"selectedIdx",0);S(this,"visible",!1);S(this,"lastStages",[]);S(this,"lastEngine",null);S(this,"lastCustomFlags",[]);S(this,"lastGraph");S(this,"optionsState",{muted:!1,musicMuted:!1,fastMode:!1});S(this,"warnTimer",null);S(this,"bagDialog",null);S(this,"customDialog",null);S(this,"optionsDialog",null);S(this,"mapZoom",1);S(this,"mapPanX",0);S(this,"mapPanY",0);this.cb=e,this.ensureStyles();let t=document.getElementById(Un);t&&t.remove();let a=document.createElement("div");a.id=Un;let n=document.createElement("div");n.className="wmh-stage-layer",a.appendChild(n);let i=document.getElementById("worldMapLayer");i?(i.innerHTML="",i.appendChild(a)):(a.classList.add("hidden"),document.body.appendChild(a)),this.hub=a,this.stageLayer=n}ensureStyles(){if(Tt(),document.getElementById(md))return;let e=document.createElement("style");e.id=md,e.textContent=ip,document.head.appendChild(e)}hasHiddenAncestor(){let e=this.hub.parentElement;for(;e&&e!==document.body;){if(e.classList.contains("hidden"))return!0;e=e.parentElement}return!1}show(){this.visible=!0,this.hub.parentElement!==document.body&&document.body.appendChild(this.hub),this.hub.classList.remove("hidden"),this.lastEngine&&this.lastStages.length>0&&this.render(this.lastStages,this.selectedIdx,this.lastEngine,this.lastCustomFlags,this.lastGraph)}hide(){this.visible=!1,this.mapZoom=1,this.mapPanX=0,this.mapPanY=0,this.closeAllDialogs(),this.hub.classList.add("hidden")}isVisible(){return this.visible&&!this.hub.classList.contains("hidden")&&!this.hasHiddenAncestor()}setOptionsState(e){this.optionsState={...e},this.syncOptionsDialogButtons()}closeAllDialogs(){this.bagDialog?.open&&this.bagDialog.close(),this.customDialog?.open&&this.customDialog.close(),this.optionsDialog?.open&&this.optionsDialog.close()}showLockWarning(e="\u{1F512} Conclua a fase anterior para liberar"){let t=this.stageLayer.querySelector(".wmh-warn-banner");t&&(t.textContent=e,t.classList.add("visible"),this.warnTimer!==null&&window.clearTimeout(this.warnTimer),this.warnTimer=window.setTimeout(()=>{t.classList.remove("visible")},2400))}getCustomStages(){return this.lastStages.map((e,t)=>({st:e,idx:t,isCustom:!!this.lastCustomFlags[t]})).filter(e=>e.isCustom)}openBagModal(){this.lastEngine&&(this.bagDialog||(this.bagDialog=document.createElement("dialog"),this.bagDialog.className="wmh-dialog",this.bagDialog.setAttribute("aria-labelledby","wmhBagTitle"),bn(this.bagDialog),this.hub.appendChild(this.bagDialog)),this.populateBagDialog(this.bagDialog,this.lastEngine),this.bagDialog.open||this.bagDialog.showModal())}openCustomModal(){this.customDialog||(this.customDialog=document.createElement("dialog"),this.customDialog.className="wmh-dialog narrow",this.customDialog.setAttribute("aria-labelledby","wmhCustomTitle"),bn(this.customDialog),this.hub.appendChild(this.customDialog)),this.populateCustomDialog(this.customDialog,this.getCustomStages()),this.customDialog.open||this.customDialog.showModal()}openOptionsModal(){this.optionsDialog||(this.optionsDialog=this.buildOptionsDialog(),this.hub.appendChild(this.optionsDialog)),this.syncOptionsDialogButtons(),this.optionsDialog.open||this.optionsDialog.showModal()}render(e,t,a,n,i){this.lastStages=e,this.lastEngine=a,this.lastCustomFlags=n,this.lastGraph=i??a.campaignGraph??this.lastGraph,this.selectedIdx=Math.max(0,Math.min(e.length-1,t));let r=a.save,o=e[this.selectedIdx];if(!o)return;let l=Mt(o.name),d=this.lastGraph??Kt(e),c=hl(d,e),m=new Map(c.map(_=>[_.stage.id,_])).get(o.id),u=!!n[this.selectedIdx]&&!m,h=u||a.isStageUnlocked(o.id),b=r.completedStages.includes(o.id),f=r.bestRanks?.[o.id],g=o.spawns.filter(_=>_.team==="enemy").length,v=o.spawns.find(_=>_.isBoss)??o.spawns.find(_=>_.team==="enemy"),k=Object.keys(r.heroes),T=k.length>0?Math.round(k.reduce((_,ce)=>_+(r.heroes[ce]?.level??1),0)/k.length):1,I=k.some(_=>{let ce=r.heroes[_];return ce?(ce.statPoints??0)>0||(ce.skillPoints??0)>0||a.canEvolve(_):!1}),H=new Map;e.forEach((_,ce)=>H.set(_.id,ce));let C=c.map(_=>{let ce=H.get(_.stage.id)??0,de=_.stage,je=a.isStageUnlocked(de.id),Ae=r.completedStages.includes(de.id),pe=r.bestRanks?.[de.id],ke=_.node.region||fa[de.id]?.region||de.subtitle,at=de.paintedBackdrop?.imageUrl||ap[de.id]||"./assets/bg/stage1-penhasco-clean.webp";return{idx:ce,st:de,node:_.node,roman:_.roman,displayName:Mt(de.name),x:_.node.mapX,y:_.node.mapY,thumb:at,region:ke,unlocked:je,done:Ae,rank:pe}}),y=new Map(C.map(_=>[_.st.id,_])),$=this.getCustomStages(),D="";for(let _ of C)for(let ce of _.node.nextIds){let de=y.get(ce);if(!de)continue;let je=(_.x+de.x)/2,Ae=Math.min(_.y,de.y)-9,pe=_.done&&de.unlocked;D+=`
          <path d="M ${_.x} ${_.y} Q ${je} ${Ae} ${de.x} ${de.y}" class="wmh-route-shadow" />
          <path d="M ${_.x} ${_.y} Q ${je} ${Ae} ${de.x} ${de.y}" class="wmh-route-line ${pe?"lit":"locked"}" />
        `}let j=m?.node.region||fa[o.id]?.region||o.subtitle,B=u?"Fase Customizada":`Cap\xEDtulo ${m?.roman??o.number}${j?` \u2022 ${j}`:""}`,P=h?b?`<span class="wmh-status-pill done">\u2713 Conclu\xEDda${f?` \u2022 Rank ${W(f)}`:""}</span>`:'<span class="wmh-status-pill open">\u2726 Liberada</span>':'<span class="wmh-status-pill locked">\u{1F512} Bloqueada</span>';this.stageLayer.innerHTML=`
      <div class="wmh-pan-surface" id="wmPanSurface">
        <div class="wmh-bg" aria-hidden="true"></div>
        <div class="wmh-vignette" aria-hidden="true"></div>

        <svg class="wmh-routes" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          ${D}
        </svg>

        <div class="wmh-nodes">
          ${C.map(_=>{let ce=_.idx===this.selectedIdx,de=_.unlocked?_.rank?`<span class="wmh-pin ${W(_.rank)}" title="Melhor Rank: ${W(_.rank)}">${W(_.rank)}</span>`:_.done?'<span class="wmh-pin done" title="Conclu\xEDda">\u2713</span>':"":'<span class="wmh-pin lock" aria-hidden="true">\u{1F512}</span>',je=ce?'<span class="wmh-banner-pin" aria-hidden="true">\u2694</span>':"",Ae=_.unlocked?`${_.displayName} (${_.region})`:"Conclua a fase anterior para liberar";return`
                <button
                  type="button"
                  class="wmh-node ${ce?"active":""} ${_.done?"done":""} ${_.unlocked?"":"locked"}"
                  style="left:${_.x}%;top:${_.y}%"
                  data-stage-idx="${_.idx}"
                  data-unlocked="${_.unlocked?"1":"0"}"
                  title="${W(Ae)}"
                  aria-label="${W(_.displayName)}${_.unlocked?"":" \u2014 Bloqueada: conclua a fase anterior para liberar"}"
                >
                  <div class="wmh-node-ring">
                    <img src="${W(_.thumb)}" alt="${W(_.displayName)}" />
                    ${je}
                    ${de}
                  </div>
                  <div class="wmh-node-label">
                    <span class="wmh-node-roman">${W(_.roman)}</span>
                    <span>${W(_.displayName)}</span>
                  </div>
                </button>
              `}).join("")}
        </div>
      </div>

      <div class="wmh-warn-banner" role="status" aria-live="polite"></div>

      <div class="wmh-cam-controls" aria-label="Controles de zoom do mapa">
        <button id="wmZoomInBtn" type="button" class="wmh-cam-btn" aria-label="Aproximar mapa">+</button>
        <span id="wmZoomPct" class="wmh-zoom-pct">100%</span>
        <button id="wmZoomOutBtn" type="button" class="wmh-cam-btn" aria-label="Afastar mapa">\u2212</button>
        <button id="wmZoomResetBtn" type="button" class="wmh-cam-btn reset" aria-label="Centralizar mapa">\u27F2</button>
      </div>

      <div class="wmh-top">
        <div class="wmh-company-bar">
          <div class="wmh-company-name">
            <strong>UNI\xC3O DE JUNO</strong>
            <span>Nvl M\xE9dio ${T} \u2022 ${k.length} Her\xF3is</span>
          </div>
          <div class="wmh-gold-pill" title="Ouro acumulado">
            <span>\u{1F4B0}</span>
            <span>${r.gold}</span>
          </div>
          <div class="wmh-top-actions">
            <div class="wmh-admin-wrap">
              <button id="wmAdminBtn" type="button" class="wmh-util-btn" aria-haspopup="menu" aria-expanded="false" title="Ferramentas de Administra\xE7\xE3o">
                <span>\u2699</span>
                <span>Admin \u25BE</span>
                ${$.length>0?'<span class="wmh-custom-dot" aria-hidden="true"></span>':""}
              </button>
              <div id="wmAdminDrop" class="wmh-admin-drop hidden" role="menu">
                <button id="wmFlowBtn" type="button" class="wmh-util-btn" title="Fluxograma da Campanha &amp; Mapa">
                  <span>\u25C8</span>
                  <span>Fluxograma</span>
                </button>
                <button id="wmEditorBtn" type="button" class="wmh-util-btn" title="Editor de Fases">
                  <span>\u{1F6E0}</span>
                  <span>Editor</span>
                </button>
                <button id="wmCustomBtn" type="button" class="wmh-util-btn" title="Fases Customizadas">
                  <span>\u{1F5FA}</span>
                  <span>Custom</span>
                  ${$.length>0?'<span class="wmh-custom-dot" aria-hidden="true"></span>':""}
                </button>
              </div>
            </div>
            <button id="wmOptionsBtn" type="button" class="wmh-util-btn" title="Op\xE7\xF5es de \xC1udio &amp; Velocidade">
              <span>\u266B</span>
              <span>Op\xE7\xF5es</span>
            </button>
            <button id="wmTitleBtn" type="button" class="wmh-util-btn" title="Voltar para a Capa">
              <span>\u2190</span>
              <span>Capa</span>
            </button>
            <button id="wmHelpBtn" type="button" class="wmh-help-btn" title="Guia T\xE1tico &amp; Atalhos (?)" aria-label="Guia T\xE1tico">?</button>
          </div>
        </div>
      </div>

      <div class="wmh-dock-wrap">
        <nav class="wmh-dock" aria-label="A\xE7\xF5es do Mapa">
          <div class="wmh-dock-left">
            <button
              id="wmSquadBtn"
              type="button"
              class="wmh-dock-btn juno-btn-glass ${I?"attention":""}"
              title="${I?"Pontos de atributo, habilidade ou evolu\xE7\xE3o dispon\xEDveis":"Gerenciar Equipe"}"
            >
              <span>\u2694</span>
              <span>Equipe</span>
              ${I?'<span class="wmh-squad-alert"><span class="wmh-gold-dot" aria-hidden="true"></span><span>\u2726 Pontos</span></span>':""}
            </button>
            <button id="wmBagBtn" type="button" class="wmh-dock-btn juno-btn-glass">
              <span>\u2756</span>
              <span>Ba\xFA</span>
            </button>
          </div>

          <div class="wmh-dock-right">
            <section class="wmh-briefing" aria-label="Briefing da fase selecionada">
              <div class="wmh-brief-head">
                <span class="wmh-brief-chap">${W(B)}</span>
                <div class="wmh-brief-title-row">
                  <h2 class="wmh-brief-title">${W(l)}</h2>
                  ${P}
                </div>
              </div>
              <div class="wmh-brief-meta">
                <span>${g} Inimigos</span>
                ${v?`<span>\u2022 Alvo: <strong>${W(v.name)}</strong> (Nvl ${v.lvl})</span>`:""}
                <span>\u2022 Limite ${o.turnLimit} turnos</span>
                ${h?"":'<span class="wmh-brief-lock">\u2022 \u{1F512} Conclua a fase anterior</span>'}
              </div>
            </section>

            <button
              id="wmPrepBattleBtn"
              type="button"
              class="wmh-prep-btn juno-btn-gold"
              ${h?"":'disabled title="Conclua a fase anterior para liberar"'}
            >
              \u25B6 PREPARAR BATALHA
            </button>
          </div>
        </nav>
      </div>
    `;let L=!1;this.stageLayer.querySelectorAll(".wmh-node").forEach(_=>{let ce=Number(_.dataset.stageIdx),de=_.dataset.unlocked==="1";_.addEventListener("mouseenter",()=>{ot()||de||this.showLockWarning("\u{1F512} Conclua a fase anterior para liberar")}),_.addEventListener("click",je=>{if(L){je.preventDefault(),je.stopPropagation(),L=!1;return}Number.isFinite(ce)&&(this.cb.onSelectStage(ce),this.lastEngine&&this.lastStages.length>0&&this.render(this.lastStages,ce,this.lastEngine,this.lastCustomFlags,this.lastGraph),de||this.showLockWarning("\u{1F512} Conclua a fase anterior para liberar"))}),_.addEventListener("dblclick",()=>{if(Number.isFinite(ce)){if(!de){this.showLockWarning("\u{1F512} Conclua a fase anterior para liberar");return}this.cb.onStartStage(ce)}})});let F=this.stageLayer.querySelector("#wmPanSurface"),z=this.stageLayer.querySelector("#wmZoomResetBtn"),Y=this.stageLayer.querySelector("#wmZoomInBtn"),te=this.stageLayer.querySelector("#wmZoomOutBtn"),V=this.stageLayer.querySelector("#wmZoomPct"),le=.65,ae=2.5,he=()=>{if(!F)return;let _=this.stageLayer.clientWidth||window.innerWidth||1,ce=this.stageLayer.clientHeight||window.innerHeight||1,de=Math.max(_*.45,_*Math.max(0,this.mapZoom-1)/2+_*.25),je=Math.max(ce*.45,ce*Math.max(0,this.mapZoom-1)/2+ce*.25);this.mapPanX=Math.max(-de,Math.min(de,this.mapPanX)),this.mapPanY=Math.max(-je,Math.min(je,this.mapPanY));let Ae=Math.abs(this.mapZoom-1)<.005&&Math.abs(this.mapPanX)<1&&Math.abs(this.mapPanY)<1;F.style.transform=Ae?"":`translate3d(${Math.round(this.mapPanX)}px, ${Math.round(this.mapPanY)}px, 0) scale(${this.mapZoom.toFixed(3)})`,V&&(V.textContent=`${Math.round(this.mapZoom*100)}%`),z?.classList.toggle("dim",Ae)};if(he(),Y?.addEventListener("click",_=>{_.stopPropagation(),this.mapZoom=Math.min(ae,+(this.mapZoom+.25).toFixed(2)),he()}),te?.addEventListener("click",_=>{_.stopPropagation(),this.mapZoom=Math.max(le,+(this.mapZoom-.2).toFixed(2)),he()}),z?.addEventListener("click",_=>{_.stopPropagation(),this.mapZoom=1,this.mapPanX=0,this.mapPanY=0,he()}),F){let _=new Map,ce=0,de=0,je=0,Ae=!1,pe=0,ke=0;F.addEventListener("pointerdown",we=>{if(!(we.pointerType==="mouse"&&we.button!==0)){if(_.set(we.pointerId,{x:we.clientX,y:we.clientY}),_.size===1)pe=we.clientX,ke=we.clientY,Ae=!1;else if(_.size===2){let[$e,Ct]=Array.from(_.values());ce=Math.max(1,Math.hypot(Ct.x-$e.x,Ct.y-$e.y)),de=($e.x+Ct.x)/2,je=($e.y+Ct.y)/2,Ae=!0}}}),F.addEventListener("pointermove",we=>{if(!_.has(we.pointerId))return;let $e=_.get(we.pointerId),Ct=we.clientX-$e.x,ge=we.clientY-$e.y;if(_.set(we.pointerId,{x:we.clientX,y:we.clientY}),_.size===2){let[He,Ne]=Array.from(_.values()),ze=Math.max(1,Math.hypot(Ne.x-He.x,Ne.y-He.y)),pt=(He.x+Ne.x)/2,St=(He.y+Ne.y)/2,ba=ze/Math.max(1,ce);this.mapZoom=Math.max(le,Math.min(ae,this.mapZoom*ba)),this.mapPanX+=pt-de,this.mapPanY+=St-je,ce=ze,de=pt,je=St,Ae=!0,F.classList.add("is-dragging"),he()}else _.size===1&&(!Ae&&Math.hypot(we.clientX-pe,we.clientY-ke)>8&&(Ae=!0,F.classList.add("is-dragging")),Ae&&(this.mapPanX+=Ct,this.mapPanY+=ge,he()))});let at=we=>{_.has(we.pointerId)&&(_.delete(we.pointerId),Ae&&_.size===0&&(L=!0,window.setTimeout(()=>{L=!1},90)),_.size===0&&F.classList.remove("is-dragging"),_.size<2&&(ce=0))};F.addEventListener("pointerup",at),F.addEventListener("pointercancel",at),F.addEventListener("pointerleave",at),F.addEventListener("wheel",we=>{we.preventDefault();let $e=we.deltaY<0?.14:-.14;this.mapZoom=Math.max(le,Math.min(ae,+(this.mapZoom+$e).toFixed(3))),he()},{passive:!1})}this.stageLayer.querySelector("#wmHelpBtn")?.addEventListener("click",()=>{this.cb.onOpenGuide?.()}),this.stageLayer.querySelector("#wmSquadBtn")?.addEventListener("click",()=>{this.cb.onOpenSquad?this.cb.onOpenSquad():this.cb.onOpenClasses?.()}),this.stageLayer.querySelector("#wmBagBtn")?.addEventListener("click",()=>{this.openBagModal()});let Q=this.stageLayer.querySelector("#wmAdminBtn"),re=this.stageLayer.querySelector("#wmAdminDrop");Q?.addEventListener("click",_=>{_.stopPropagation();let ce=re?.classList.toggle("hidden")===!1;Q.setAttribute("aria-expanded",String(ce))});let fe=()=>{re?.classList.add("hidden"),Q?.setAttribute("aria-expanded","false")};this.stageLayer.querySelector("#wmFlowBtn")?.addEventListener("click",()=>{fe(),this.cb.onOpenCampaignFlow?.()}),this.stageLayer.querySelector("#wmEditorBtn")?.addEventListener("click",()=>{fe(),this.cb.onOpenEditor?.(o.id)}),this.stageLayer.querySelector("#wmCustomBtn")?.addEventListener("click",()=>{fe(),this.openCustomModal()}),this.stageLayer.querySelector("#wmOptionsBtn")?.addEventListener("click",()=>{this.openOptionsModal()}),this.stageLayer.querySelector("#wmTitleBtn")?.addEventListener("click",()=>{this.cb.onOpenTitle?.()}),this.stageLayer.querySelector("#wmPrepBattleBtn")?.addEventListener("click",()=>{if(!h){this.showLockWarning("\u{1F512} Conclua a fase anterior para liberar");return}this.cb.onStartStage(this.selectedIdx)}),this.bagDialog?.open&&this.populateBagDialog(this.bagDialog,a),this.customDialog?.open&&this.populateCustomDialog(this.customDialog,$),this.optionsDialog?.open&&this.syncOptionsDialogButtons()}populateBagDialog(e,t){let a=t.save,n=a.ownedEquipment.length===0?'<div class="wmh-empty">Nenhum equipamento no ba\xFA.</div>':`<div class="wmh-inv-grid">${a.ownedEquipment.map(o=>{let l=Ot[o.defId];if(!l)return"";let d=o.rarity,c=At[d]??"#cbd5e1",p=pa[d]??"Comum",m=ii(a,o.instanceId),u=m?t.getHeroClass(m.heroId).shortName:null,h=u?`<span class="wmh-owner-tag">Com: ${W(u)}</span>`:'<span class="wmh-owner-tag free">No Ba\xFA</span>',b=hd(Ca(l.id,d));return`
                <div class="wmh-inv-card" style="--rarity-col:${c}">
                  <div class="wmh-inv-ico">${W(l.icon)}</div>
                  <div class="wmh-inv-meta">
                    <div class="wmh-inv-name">${W(l.name)}</div>
                    <div class="wmh-inv-sub">
                      <span>${W(p)} \u2022 ${W(np[l.kind]??l.slot)}</span>
                      ${h}
                    </div>
                    <div class="wmh-inv-stats">${W(b.join(" \u2022 ")||l.desc)}</div>
                  </div>
                </div>
              `}).join("")}</div>`,i=Object.entries(a.ownedCards??{}).filter(([o,l])=>l>0&&!!rt[o]),r=i.length===0?'<div class="wmh-empty">Nenhuma carta de monstro encontrada ainda.</div>':`<div class="wmh-inv-grid">${i.map(([o,l])=>{let d=rt[o],c=At[d.rarity]??d.accent,p=oi(a,o),m=hd(d.effects);return`
                <div class="wmh-inv-card" style="--rarity-col:${c}">
                  <div class="wmh-inv-ico">${W(d.icon)}</div>
                  <div class="wmh-inv-meta">
                    <div class="wmh-inv-name">${W(d.name)} <span style="color:#fef08a">\xD7${l}</span></div>
                    <div class="wmh-inv-sub">
                      <span>${W(pa[d.rarity])} \u2022 ${W(d.subtitle)}</span>
                      <span class="wmh-owner-tag ${p===0?"free":""}">Em uso: ${p}/${l}</span>
                    </div>
                    <div class="wmh-inv-stats">${W(m.join(" \u2022 ")||d.desc)}</div>
                  </div>
                </div>
              `}).join("")}</div>`;e.innerHTML=`
      <div class="wmh-dlg-body juno-scroll">
        <div class="wmh-dlg-head">
          <h1 id="wmhBagTitle" class="wmh-dlg-title">\u2756 Ba\xFA &amp; Cartas da Companhia</h1>
          <button type="button" class="wmh-dlg-close" aria-label="Fechar ba\xFA">\xD7</button>
        </div>

        <div>
          <h2 class="wmh-sec-title">Equipamentos (${a.ownedEquipment.length})</h2>
          ${n}
        </div>

        <div>
          <h2 class="wmh-sec-title">Cartas T\xE1ticas (${i.reduce((o,[,l])=>o+l,0)} unid.)</h2>
          ${r}
        </div>

        <div class="wmh-dlg-foot">
          <span style="font-size:11.5px;color:#fde68a;font-weight:700">\u{1F4B0} Ouro: ${a.gold}</span>
          <button type="button" class="wmh-dlg-btn primary" data-close>Fechar</button>
        </div>
      </div>
    `,e.querySelector(".wmh-dlg-close")?.addEventListener("click",()=>e.close()),e.querySelector("[data-close]")?.addEventListener("click",()=>e.close())}populateCustomDialog(e,t){let a=t.length===0?`<div class="wmh-empty">
             Nenhuma fase customizada encontrada.<br/>
             Crie arenas no Editor de Fases ou importe um JSON na Capa!
           </div>`:`<div style="display:flex;flex-direction:column;gap:8px">${t.map(({st:n,idx:i})=>{let r=n.spawns.filter(o=>o.team==="enemy").length;return`
                <div class="wmh-custom-row">
                  <div>
                    <strong>${W(Mt(n.name))}</strong>
                    <span>${W(n.subtitle)} \u2022 ${n.gridSize}\xD7${n.gridSize} \u2022 ${r} inimigos</span>
                  </div>
                  <button type="button" class="wmh-dlg-btn primary" data-play-custom="${i}">\u25B6 Jogar</button>
                </div>
              `}).join("")}</div>`;e.innerHTML=`
      <div class="wmh-dlg-body juno-scroll">
        <div class="wmh-dlg-head">
          <h1 id="wmhCustomTitle" class="wmh-dlg-title">\u{1F5FA} Fases Customizadas</h1>
          <button type="button" class="wmh-dlg-close" aria-label="Fechar fases custom">\xD7</button>
        </div>

        ${a}

        <div class="wmh-dlg-foot">
          <button type="button" class="wmh-dlg-btn" data-open-flow>\u25C8 Fluxograma &amp; Mapa</button>
          <button type="button" class="wmh-dlg-btn" data-open-editor>\u{1F6E0} Abrir Editor de Fases</button>
          <button type="button" class="wmh-dlg-btn primary" data-close>Fechar</button>
        </div>
      </div>
    `,e.querySelector(".wmh-dlg-close")?.addEventListener("click",()=>e.close()),e.querySelector("[data-close]")?.addEventListener("click",()=>e.close()),e.querySelector("[data-open-flow]")?.addEventListener("click",()=>{e.close(),this.cb.onOpenCampaignFlow?.()}),e.querySelector("[data-open-editor]")?.addEventListener("click",()=>{e.close(),this.cb.onOpenEditor?.()}),e.querySelectorAll("[data-play-custom]").forEach(n=>{n.addEventListener("click",()=>{let i=Number(n.dataset.playCustom);e.close(),Number.isFinite(i)&&this.cb.onStartStage(i)})})}buildOptionsDialog(){let e=document.createElement("dialog");e.className="wmh-dialog narrow",e.setAttribute("aria-labelledby","wmhOptTitle"),e.innerHTML=`
      <div class="wmh-dlg-body juno-scroll">
        <div class="wmh-dlg-head">
          <h1 id="wmhOptTitle" class="wmh-dlg-title">\u2699 Op\xE7\xF5es</h1>
          <button type="button" class="wmh-dlg-close" aria-label="Fechar op\xE7\xF5es">\xD7</button>
        </div>

        <div class="wmh-opt-list">
          <div class="wmh-opt-row">
            <div><strong>\u266B M\xFAsica Ambiente</strong><span>Trilha atmosf\xE9rica sintetizada</span></div>
            <button id="wmhOptMusic" type="button" class="wmh-dlg-btn"></button>
          </div>
          <div class="wmh-opt-row">
            <div><strong>\u{1F50A} Efeitos Sonoros (SFX)</strong><span>Feedback t\xE1tico e impactos</span></div>
            <button id="wmhOptSfx" type="button" class="wmh-dlg-btn"></button>
          </div>
          <div class="wmh-opt-row">
            <div><strong>\u26A1 Velocidade de Batalha</strong><span>Ritmo de IA e anima\xE7\xF5es</span></div>
            <button id="wmhOptSpeed" type="button" class="wmh-dlg-btn"></button>
          </div>
          <div class="wmh-opt-row" id="wmhOptQualityRow">
            <div><strong>\u{1F5BC} Qualidade de Imagem</strong><span>Auto (Alta no PC/S26), Alta ou 4G</span></div>
          </div>
          <div class="wmh-opt-row">
            <div><strong>? Guia T\xE1tico &amp; Atalhos</strong><span>Regras e teclas de combate</span></div>
            <button id="wmhOptGuide" type="button" class="wmh-dlg-btn">Abrir Guia</button>
          </div>
        </div>

        <div class="wmh-dlg-foot" style="justify-content:flex-end">
          <button type="button" class="wmh-dlg-btn primary" data-close>Fechar</button>
        </div>
      </div>
    `;let t=e.querySelector("#wmhOptQualityRow");return t&&t.appendChild(fo("wmh-dlg-btn")),e.querySelector(".wmh-dlg-close")?.addEventListener("click",()=>e.close()),e.querySelector("[data-close]")?.addEventListener("click",()=>e.close()),e.querySelector("#wmhOptMusic")?.addEventListener("click",()=>{this.optionsState.musicMuted=!this.optionsState.musicMuted,this.syncOptionsDialogButtons(),this.cb.onToggleMusic?.()}),e.querySelector("#wmhOptSfx")?.addEventListener("click",()=>{this.optionsState.muted=!this.optionsState.muted,this.syncOptionsDialogButtons(),this.cb.onToggleMute?.()}),e.querySelector("#wmhOptSpeed")?.addEventListener("click",()=>{this.optionsState.fastMode=!this.optionsState.fastMode,this.syncOptionsDialogButtons(),this.cb.onToggleSpeed?.()}),e.querySelector("#wmhOptGuide")?.addEventListener("click",()=>{e.close(),this.cb.onOpenGuide?.()}),bn(e),e}syncOptionsDialogButtons(){if(!this.optionsDialog)return;let e=this.optionsDialog.querySelector("#wmhOptMusic"),t=this.optionsDialog.querySelector("#wmhOptSfx"),a=this.optionsDialog.querySelector("#wmhOptSpeed");if(e){let n=!this.optionsState.musicMuted;e.textContent=n?"\u266B Ligada":"\u{1F507} Desligada",e.classList.toggle("on",n),e.setAttribute("aria-pressed",String(n))}if(t){let n=!this.optionsState.muted;t.textContent=n?"\u{1F50A} Ligado":"\u{1F507} Mudo",t.classList.toggle("on",n),t.setAttribute("aria-pressed",String(n))}if(a){let n=this.optionsState.fastMode;a.textContent=n?"2\xD7 R\xE1pido":"1\xD7 Normal",a.classList.toggle("on",n),a.setAttribute("aria-pressed",String(n))}}};var fd="juno-squad-css",Va="squadScreenOverlay",op=[{id:"all",label:"Todos"},{id:"vanguard",label:"Vanguarda"},{id:"ranged",label:"Atirador"},{id:"support",label:"Suporte"}],sp=[{id:"guardian",label:"\u{1F6E1} Guardi\xE3o"},{id:"tactical",label:"\u{1F3AF} T\xE1tico"},{id:"aggressive",label:"\u2694 Agressivo"},{id:"support",label:"\u271A Suporte"}],rp=[{slot:"mainHand",label:"M\xE3o 1"},{slot:"offHand",label:"M\xE3o 2"},{slot:"armor",label:"Armadura"}];function lp(s,e){return s==="swordsman"||s==="knight"||s==="templar"||s==="monk"||s==="thief"||s==="assassin"||s==="corsair"?"vanguard":s==="archer_novice"||s==="hunter"||s==="druid"?"ranged":s==="acolyte"||s==="priestess"||s==="mage"||s==="wizard"||s==="alchemist"?"support":e.rangedAtk>=e.atk&&e.rangedAtk>=e.matk?"ranged":e.matk>e.atk?"support":"vanguard"}function dp(s,e){return s==="archer_novice"||s==="hunter"?{label:"DIST",value:e.rangedAtk}:s==="acolyte"||s==="priestess"||s==="druid"||s==="mage"||s==="wizard"||s==="alchemist"?{label:"MATK",value:e.matk}:{label:"ATK",value:e.atk}}var cp=new Set(["de","da","do","das","dos","e"]);function pp(s){let e=s.trim();if(e.length<=16)return e;let t=e.split(/\s+/).filter(a=>!cp.has(a.toLowerCase()));if(t.length>=2){let a=`${t[0]} ${t[1]}`;if(a.length<=17)return a}return`${e.slice(0,15)}\u2026`}var up=`
/* \u2500\u2500 Cr\xF4nicas de Juno: Squad Screen (Unicorn Overlord / FE inspired) \u2500\u2500\u2500 */
#${Va} {
  position: fixed;
  inset: 0;
  z-index: 54;
  display: flex;
  flex-direction: column;
  padding: 18px 24px 20px;
  color: var(--juno-text, #f8f5ec);
  font-family: var(--juno-font-sans, "Segoe UI", "Inter", system-ui, -apple-system, sans-serif);
  background:
    radial-gradient(ellipse at 50% 10%, rgba(56, 102, 162, 0.2), transparent 55%),
    radial-gradient(ellipse at 50% 95%, rgba(164, 114, 24, 0.08), transparent 52%),
    linear-gradient(165deg, #111a2c 0%, #090e18 100%);
  overflow: hidden;
}
#${Va}.hidden {
  display: none !important;
}
.jsq-shell {
  max-width: 1220px;
  width: 100%;
  height: 100%;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-height: 0;
}

/* Header */
.jsq-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  padding: 11px 16px;
  border-radius: 14px;
  background: var(--juno-panel, linear-gradient(155deg, rgba(24, 35, 56, 0.96), rgba(12, 18, 32, 0.98)));
  border: 1.5px solid var(--juno-border, rgba(229, 201, 132, 0.72));
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255, 245, 212, 0.12);
}
.jsq-head-left {
  display: flex;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
}
.jsq-back-btn {
  height: 36px;
  padding: 0 14px;
  font-size: 12px;
}
.jsq-back-btn:hover:not(:disabled) {
  transform: translateX(-2px);
}
.jsq-title-wrap h1 {
  margin: 0;
  font-family: var(--juno-font-title, Georgia, "Cinzel", "Times New Roman", serif);
  font-size: 20px;
  color: var(--juno-gold-bright, #fae3a2);
  line-height: 1.15;
}
.jsq-title-wrap span {
  display: block;
  font-size: 11px;
  color: #bae6fd;
  margin-top: 2px;
  font-weight: 600;
}

.jsq-head-right {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}
.jsq-filters {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}
.jsq-filter-btn {
  height: 32px;
  padding: 0 12px;
  border-radius: 999px;
  border: 1px solid rgba(223, 195, 125, 0.38);
  background: rgba(13, 20, 34, 0.88);
  color: #cbd5e1;
  font-size: 11.5px;
  font-weight: 700;
  cursor: pointer;
  transition: border-color 0.12s, background 0.12s, color 0.12s;
}
.jsq-filter-btn:hover {
  border-color: #fde68a;
  color: #fffbeb;
}
.jsq-filter-btn.active {
  background: linear-gradient(135deg, rgba(196, 134, 24, 0.92), rgba(124, 74, 16, 0.95));
  border-color: #fef08a;
  color: #fffbeb;
  box-shadow: 0 0 12px rgba(250, 204, 21, 0.28);
}
.jsq-gold-pill {
  height: 34px;
  padding: 0 13px;
  border-radius: 999px;
  background: rgba(180, 120, 20, 0.22);
  border: 1px solid rgba(250, 204, 21, 0.55);
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12.5px;
  font-weight: 800;
  color: #fef08a;
  font-variant-numeric: tabular-nums;
}

/* Vertically Centered Scrollable Grid Area */
.jsq-grid-wrap {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  display: flex;
  flex-direction: column;
  padding: 10px 4px 16px;
}
.jsq-grid {
  margin-block: auto;
  width: 100%;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(310px, 376px));
  justify-content: center;
  gap: 16px;
}
.jsq-empty {
  margin-block: auto;
  padding: 36px 20px;
  text-align: center;
  border-radius: 14px;
  background: rgba(14, 22, 38, 0.72);
  border: 1px dashed rgba(223, 195, 125, 0.35);
  color: var(--juno-text-muted, #9eb0c9);
  font-size: 13.5px;
}

/* Clean Hero Card (Minimal Nested Boxes) */
.jsq-card {
  border-radius: 15px;
  background: linear-gradient(160deg, rgba(26, 38, 60, 0.96), rgba(13, 20, 34, 0.98));
  border: 1.5px solid rgba(223, 195, 125, 0.52);
  box-shadow: 0 14px 32px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 245, 212, 0.12);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  transition: transform 0.16s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.16s, box-shadow 0.16s;
}
.jsq-card:hover {
  transform: translateY(-2px);
  border-color: var(--juno-gold-bright, #fae3a2);
  box-shadow: 0 18px 38px rgba(0, 0, 0, 0.64), 0 0 22px rgba(250, 204, 21, 0.15);
}
.jsq-card.evo-ready {
  border-color: rgba(52, 211, 153, 0.82);
  box-shadow: 0 14px 32px rgba(0, 0, 0, 0.52), 0 0 20px rgba(52, 211, 153, 0.2);
}

.jsq-card-main {
  flex: 1;
  width: 100%;
  border: none;
  background: transparent;
  padding: 15px 16px 13px;
  color: inherit;
  text-align: left;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.jsq-card-main:focus-visible,
.jsq-filter-btn:focus-visible,
.jsq-ai-select:focus-visible {
  outline: 2px solid #fef08a;
  outline-offset: 2px;
}

.jsq-card-top {
  display: flex;
  align-items: center;
  gap: 13px;
}
.jsq-portrait-frame {
  width: 72px;
  height: 72px;
  padding: 2px;
  border-radius: 12px;
  flex-shrink: 0;
  background: linear-gradient(145deg, #f8e19c, #9c6e21);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.52), inset 0 0 0 1px rgba(255, 250, 232, 0.28);
}
.jsq-portrait {
  width: 100%;
  height: 100%;
  border-radius: 10px;
  object-fit: cover;
  border: 1px solid rgba(11, 17, 30, 0.85);
  background: #141e30;
  display: block;
}

.jsq-identity {
  flex: 1;
  min-width: 0;
}
.jsq-name-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.jsq-name {
  font-family: var(--juno-font-title, Georgia, "Cinzel", "Times New Roman", serif);
  font-size: 16.5px;
  font-weight: 700;
  color: var(--juno-gold-bright, #fae3a2);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.jsq-subline {
  margin-top: 2px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 11.5px;
  font-weight: 700;
  color: var(--cls-accent, #bae6fd);
}
.jsq-lvl-text {
  font-size: 11px;
  font-weight: 700;
  color: #cbd5e1;
  white-space: nowrap;
}
.jsq-xp-row {
  margin-top: 7px;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 10.5px;
  color: #cfdbe9;
  font-variant-numeric: tabular-nums;
}
.jsq-xp-track {
  flex: 1;
  height: 5px;
  border-radius: 999px;
  background: rgba(10, 15, 26, 0.92);
  border: 1px solid rgba(223, 195, 125, 0.3);
  overflow: hidden;
}
.jsq-xp-fill {
  height: 100%;
  background: linear-gradient(90deg, #b45309, #facc15);
}

/* Single Discreet Pending Indicator */
.jsq-pending-row {
  min-height: 20px;
  display: flex;
  align-items: center;
}
.jsq-pending {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 10.5px;
  font-weight: 800;
  padding: 2px 9px;
  border-radius: 999px;
  letter-spacing: 0.25px;
}
.jsq-pending.points {
  background: rgba(245, 158, 11, 0.16);
  border: 1px solid rgba(251, 191, 36, 0.55);
  color: #fef08a;
}
.jsq-pending.evo {
  background: rgba(16, 185, 129, 0.2);
  border: 1px solid rgba(52, 211, 153, 0.68);
  color: #a7f3d0;
}
.jsq-pending.ready {
  color: #64748b;
  font-weight: 600;
  padding: 0;
}

/* Clean Hairline Stats Bar (No 4 Heavy Inner Boxes) */
.jsq-card-lower {
  margin-top: auto;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.jsq-stats-bar {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  padding: 8px 0;
  border-top: 1px solid rgba(223, 195, 125, 0.2);
  border-bottom: 1px solid rgba(223, 195, 125, 0.2);
}
.jsq-stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1px;
  border-right: 1px solid rgba(223, 195, 125, 0.14);
}
.jsq-stat-item:last-child {
  border-right: none;
}
.jsq-stat-lbl {
  font-size: 9.5px;
  font-weight: 800;
  letter-spacing: 0.55px;
  color: var(--juno-text-muted, #9eb0c9);
}
.jsq-stat-val {
  font-size: 14px;
  font-weight: 800;
  color: #fff8e7;
  font-variant-numeric: tabular-nums;
}

/* Single Readable Loadout Line */
.jsq-loadout-line {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 11.5px;
  color: #dce6f5;
  min-width: 0;
}
.jsq-gear-summary {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  flex: 1 1 auto;
  overflow: hidden;
  white-space: nowrap;
}
.jsq-gear-chip {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: var(--gear-col, #e2e8f0);
  font-weight: 700;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
}
.jsq-gear-sep {
  color: rgba(158, 176, 201, 0.45);
}
.jsq-gear-empty {
  color: #7c8da6;
  font-weight: 600;
}
.jsq-loadout-meta {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
  font-size: 11px;
  font-weight: 700;
  color: #e2e8f0;
  font-variant-numeric: tabular-nums;
}
.jsq-meta-sep {
  color: rgba(223, 195, 125, 0.4);
}
.jsq-meta-cards {
  color: #fde68a;
}
.jsq-meta-skills {
  color: #bae6fd;
}

/* Card Footer Bar (AI Role + Open CTA hint) */
.jsq-card-footer {
  padding: 8px 16px;
  background: rgba(9, 14, 24, 0.84);
  border-top: 1px solid rgba(223, 195, 125, 0.2);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.jsq-ai-wrap {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  font-weight: 700;
  color: var(--juno-text-muted, #9eb0c9);
}
.jsq-ai-select {
  height: 28px;
  padding: 0 8px;
  border-radius: 7px;
  border: 1px solid rgba(223, 195, 125, 0.46);
  background: rgba(20, 30, 48, 0.96);
  color: #faeed0;
  font-size: 11.5px;
  font-weight: 700;
  cursor: pointer;
}
.jsq-ai-select:hover { border-color: #fef08a; }
.jsq-open-hint {
  font-size: 11px;
  font-weight: 700;
  color: #fde68a;
  pointer-events: none;
}

@media (max-width: 680px) {
  #${Va} { padding: 12px; }
  .jsq-grid { grid-template-columns: 1fr; }
}

/* Touch Targets */
html.is-touch .jsq-back-btn,
html.is-touch .jsq-filter-btn,
html.is-touch .jsq-ai-select {
  min-height: 44px;
}
html.is-touch .jsq-grid-wrap {
  -webkit-overflow-scrolling: touch;
  overscroll-behavior: contain;
}
html.is-touch .jsq-card-footer {
  min-height: 52px;
}

@media (pointer: coarse) {
  .jsq-back-btn,
  .jsq-filter-btn,
  .jsq-ai-select {
    min-height: 44px;
  }
  .jsq-grid-wrap {
    -webkit-overflow-scrolling: touch;
    overscroll-behavior: contain;
  }
}

/* Compact Landscape Phones (740x360, 844x390, 915x412) */
html.is-short #${Va} {
  height: var(--app-h, 100dvh);
  padding: max(6px, env(safe-area-inset-top, 0px)) max(12px, env(safe-area-inset-right, 0px)) max(8px, env(safe-area-inset-bottom, 0px)) max(12px, env(safe-area-inset-left, 0px));
}
html.is-short .jsq-shell {
  gap: 8px;
}
html.is-short .jsq-header {
  flex-wrap: nowrap;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  overscroll-behavior: contain;
  scrollbar-width: none;
  padding: 6px 10px;
  gap: 8px;
}
html.is-short .jsq-header::-webkit-scrollbar {
  display: none;
}
html.is-short .jsq-head-left,
html.is-short .jsq-head-right,
html.is-short .jsq-filters {
  flex-wrap: nowrap;
  flex-shrink: 0;
  gap: 8px;
}
html.is-short .jsq-title-wrap h1 {
  font-size: 16px;
  white-space: nowrap;
}
html.is-short .jsq-title-wrap span {
  display: none;
}
html.is-short .jsq-back-btn,
html.is-short .jsq-filter-btn {
  min-height: 44px;
  height: 44px;
  white-space: nowrap;
}
html.is-short .jsq-gold-pill {
  height: 36px;
  flex-shrink: 0;
  white-space: nowrap;
}
html.is-short .jsq-grid-wrap {
  padding: 4px 2px 10px;
}
html.is-short .jsq-grid {
  margin-block: 0;
  grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
  gap: 10px;
}
html.is-short .jsq-card-main {
  padding: 10px 12px 9px;
  gap: 8px;
}
html.is-short .jsq-portrait-frame {
  width: 54px;
  height: 54px;
}
html.is-short .jsq-name {
  font-size: 14.5px;
}
html.is-short .jsq-card-footer {
  padding: 6px 12px;
}

@media (max-height: 500px) {
  #${Va} {
    height: var(--app-h, 100dvh);
    padding: max(6px, env(safe-area-inset-top, 0px)) max(12px, env(safe-area-inset-right, 0px)) max(8px, env(safe-area-inset-bottom, 0px)) max(12px, env(safe-area-inset-left, 0px));
  }
  .jsq-shell { gap: 8px; }
  .jsq-header {
    flex-wrap: nowrap;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    overscroll-behavior: contain;
    padding: 6px 10px;
    gap: 8px;
  }
  .jsq-head-left, .jsq-head-right, .jsq-filters {
    flex-wrap: nowrap;
    flex-shrink: 0;
    gap: 8px;
  }
  .jsq-title-wrap h1 { font-size: 16px; white-space: nowrap; }
  .jsq-title-wrap span { display: none; }
  .jsq-grid {
    margin-block: 0;
    grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
    gap: 10px;
  }
  .jsq-card-main { padding: 10px 12px 9px; gap: 8px; }
  .jsq-portrait-frame { width: 54px; height: 54px; }
}

@media (orientation: portrait) {
  #${Va} {
    height: var(--app-h, 100dvh);
    padding: max(10px, env(safe-area-inset-top, 0px)) max(10px, env(safe-area-inset-right, 0px)) max(12px, env(safe-area-inset-bottom, 0px)) max(10px, env(safe-area-inset-left, 0px));
  }
  .jsq-filters {
    overflow-x: auto;
    flex-wrap: nowrap;
    max-width: 100%;
    -webkit-overflow-scrolling: touch;
  }
  .jsq-grid {
    margin-block: 0;
    grid-template-columns: 1fr;
  }
}
`,xo=class{constructor(e){S(this,"cb");S(this,"overlay");S(this,"visible",!1);S(this,"filter","all");S(this,"engineRef",null);S(this,"keyBound",!1);S(this,"onWindowKeyDown",e=>{if(!this.visible||document.querySelector(".jc-help-backdrop, dialog[open]"))return;let t=document.getElementById("junoCharacterSheetOverlay");t&&!t.classList.contains("hidden")||e.key==="Escape"&&(e.preventDefault(),e.stopPropagation(),this.cb.onBackToMap())});this.cb=e,this.ensureStyles(),this.overlay=this.createOverlay(),document.body.appendChild(this.overlay)}ensureStyles(){if(Tt(),document.getElementById(fd))return;let e=document.createElement("style");e.id=fd,e.textContent=up,document.head.appendChild(e)}createOverlay(){let e=document.getElementById(Va);e&&e.remove();let t=document.createElement("div");return t.id=Va,t.className="hidden",t}bindKeys(e){e&&!this.keyBound?(window.addEventListener("keydown",this.onWindowKeyDown,!0),this.keyBound=!0):!e&&this.keyBound&&(window.removeEventListener("keydown",this.onWindowKeyDown,!0),this.keyBound=!1)}show(e){this.engineRef=e,this.visible=!0,this.overlay.classList.remove("hidden"),this.bindKeys(!0),this.render(e)}hide(){this.visible=!1,this.overlay.classList.add("hidden"),this.bindKeys(!1)}isVisible(){return this.visible}render(e){let t=e.save,n=Object.keys(t.heroes).map(c=>{let p=t.heroes[c],m=e.getHeroClass(c),u=e.state.stage.spawns.find(f=>f.id===c),h=_t(c,p,u,t.ownedEquipment),b=lp(m.id,h);return{hid:c,prog:p,cls:m,derived:h,category:b}}),i=n.length>4;!i&&this.filter!=="all"&&(this.filter="all");let r={all:n.length,vanguard:n.filter(c=>c.category==="vanguard").length,ranged:n.filter(c=>c.category==="ranged").length,support:n.filter(c=>c.category==="support").length},o=this.filter==="all"?n:n.filter(c=>c.category===this.filter),l=o.length===0?'<div class="jsq-empty">Nenhum personagem corresponde a este filtro no momento.</div>':`<div class="jsq-grid">${o.map(({hid:c,prog:p,cls:m,derived:u})=>{let h=On(p.level),b=Math.min(100,Math.round(p.xp/h*100)),f=e.canEvolve(c),g=(p.statPoints??0)>0||(p.skillPoints??0)>0,v=dp(m.id,u),k=p.aiRole??Pa[c]??"tactical",T=rp.map(({slot:D,label:j})=>{let B=wt(p.equipped?.[D],t.ownedEquipment);if(!B)return null;let P=B.rarity,L=At[P]??"#e2e8f0",F=pa[P]??"Comum";return{icon:B.def.icon,shortName:pp(B.def.name),title:`${j}: ${B.def.name} (${F})`,color:L}}).filter(D=>D!==null),I=T.length===0?'<span class="jsq-gear-empty" title="Nenhum equipamento equipado">Sem equip.</span>':T.map((D,j)=>{let B=j===0||T.length<=2?`${W(D.icon)} ${W(D.shortName)}`:W(D.icon);return`<span class="jsq-gear-chip" style="--gear-col:${D.color}" title="${W(D.title)}">${B}</span>`}).join('<span class="jsq-gear-sep" aria-hidden="true">\u2022</span>'),H=[0,1,2].filter(D=>{let j=p.equippedCards?.[D]??null;return!!(j&&rt[j])}).length,C=(p.equippedSkills??[]).filter(D=>!!Ce[D]&&!Ce[D].isUltimate&&(p.skills[D]??0)>=1).length,y=f?'<span class="jsq-pending evo">\u2726 Evoluir!</span>':g?'<span class="jsq-pending points">\u2726 Pontos dispon\xEDveis</span>':'<span class="jsq-pending ready">Pronto para combate</span>',$=sp.map(D=>`<option value="${D.id}" ${k===D.id?"selected":""}>${W(D.label)}</option>`).join("");return`
                <article class="jsq-card ${f?"evo-ready":""}" style="--cls-accent:${W(m.accent)}">
                  <button type="button" class="jsq-card-main" data-hero-id="${W(c)}" aria-label="Abrir ficha de ${W(m.name)}">
                    <div class="jsq-card-top">
                      <div class="jsq-portrait-frame">
                        <img class="jsq-portrait" src="${W(Lt[m.portrait])}" alt="${W(m.name)}" />
                      </div>
                      <div class="jsq-identity">
                        <div class="jsq-name-row">
                          <span class="jsq-name">${W(m.emblem)} ${W(m.name)}</span>
                        </div>
                        <div class="jsq-subline">
                          <span>${W(m.role)}</span>
                          <span class="jsq-lvl-text">Tier ${m.tier} \u2022 Nvl ${p.level}</span>
                        </div>
                        <div class="jsq-xp-row">
                          <div class="jsq-xp-track"><div class="jsq-xp-fill" style="width:${b}%"></div></div>
                          <span>${p.xp}/${h} XP</span>
                        </div>
                      </div>
                    </div>

                    <div class="jsq-pending-row">${y}</div>

                    <div class="jsq-card-lower">
                      <div class="jsq-stats-bar">
                        <div class="jsq-stat-item">
                          <span class="jsq-stat-lbl">HP</span>
                          <span class="jsq-stat-val">${u.maxHp}</span>
                        </div>
                        <div class="jsq-stat-item">
                          <span class="jsq-stat-lbl">${W(v.label)}</span>
                          <span class="jsq-stat-val">${v.value}</span>
                        </div>
                        <div class="jsq-stat-item">
                          <span class="jsq-stat-lbl">DEF</span>
                          <span class="jsq-stat-val">${u.def}</span>
                        </div>
                        <div class="jsq-stat-item">
                          <span class="jsq-stat-lbl">VEL</span>
                          <span class="jsq-stat-val">${u.spd}</span>
                        </div>
                      </div>

                      <div class="jsq-loadout-line">
                        <div class="jsq-gear-summary">${I}</div>
                        <div class="jsq-loadout-meta">
                          <span class="jsq-meta-cards" title="Cartas equipadas (${H}/3)">\u{1F0CF} ${H}/3</span>
                          <span class="jsq-meta-sep" aria-hidden="true">\u2022</span>
                          <span class="jsq-meta-skills" title="Skills ativas equipadas">Skills ${C}/${xt}</span>
                        </div>
                      </div>
                    </div>
                  </button>

                  <div class="jsq-card-footer">
                    <label class="jsq-ai-wrap">
                      <span>IA:</span>
                      <select
                        class="jsq-ai-select"
                        data-ai-hero="${W(c)}"
                        aria-label="Papel de IA para ${W(m.name)}"
                      >
                        ${$}
                      </select>
                    </label>
                    <span class="jsq-open-hint">Abrir Ficha \u2192</span>
                  </div>
                </article>
              `}).join("")}</div>`,d=i?`<div class="jsq-filters" role="group" aria-label="Filtrar her\xF3is por fun\xE7\xE3o">
           ${op.map(c=>`
               <button
                 type="button"
                 class="jsq-filter-btn ${this.filter===c.id?"active":""}"
                 data-filter="${c.id}"
                 aria-pressed="${this.filter===c.id?"true":"false"}"
               >
                 ${W(c.label)} (${r[c.id]})
               </button>
             `).join("")}
         </div>`:"";this.overlay.innerHTML=`
      <div class="jsq-shell">
        <header class="jsq-header">
          <div class="jsq-head-left">
            <button id="jsqBackBtn" type="button" class="jsq-back-btn juno-btn-glass">
              <span>\u2190</span>
              <span>Mapa do Continente</span>
            </button>
            <div class="jsq-title-wrap">
              <h1>\u2694 Equipe de Juno</h1>
              <span>${n.length} ${n.length===1?"Her\xF3i":"Her\xF3is"} na Companhia \u2022 Clique em um cart\xE3o para abrir Ficha &amp; Invent\xE1rio</span>
            </div>
          </div>

          <div class="jsq-head-right">
            ${d}
            <div class="jsq-gold-pill" title="Ouro dispon\xEDvel">
              <span>\u{1F4B0}</span>
              <span>${t.gold}</span>
            </div>
          </div>
        </header>

        <div class="jsq-grid-wrap juno-scroll">
          ${l}
        </div>
      </div>
    `,this.overlay.querySelector("#jsqBackBtn")?.addEventListener("click",()=>{this.cb.onBackToMap()}),this.overlay.querySelectorAll("[data-filter]").forEach(c=>{c.addEventListener("click",()=>{let p=c.dataset.filter;p&&this.filter!==p&&(this.filter=p,this.engineRef&&this.render(this.engineRef))})}),this.overlay.querySelectorAll(".jsq-card-main").forEach(c=>{c.addEventListener("click",()=>{let p=c.dataset.heroId;p&&this.cb.onSelectHero(p)})}),this.overlay.querySelectorAll(".jsq-ai-select").forEach(c=>{c.addEventListener("click",p=>p.stopPropagation()),c.addEventListener("pointerdown",p=>p.stopPropagation()),c.addEventListener("change",p=>{p.stopPropagation();let m=c.dataset.aiHero,u=c.value;m&&u&&this.cb.onSetHeroAIRole(m,u)})})}};var gd="juno-skill-preview-css",Le=7,ye={x:3,y:3},Qt={x:6,y:3},Je={x:3,y:5},bd=[{x:1,y:3},{x:2,y:3}],mp=`
/* \u2500\u2500 Cr\xF4nicas de Juno: Skill Tile Preview Widget \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.jsp-root {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 10px;
  border-radius: 12px;
  background: linear-gradient(155deg, rgba(22, 33, 52, 0.96), rgba(12, 18, 30, 0.98));
  border: 1.5px solid rgba(223, 195, 125, 0.62);
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 244, 210, 0.14);
  color: #f8f5ec;
  font-family: "Segoe UI", "Inter", system-ui, -apple-system, sans-serif;
  box-sizing: border-box;
  width: 100%;
}

.jsp-root *,
.jsp-root *::before,
.jsp-root *::after {
  box-sizing: border-box;
}

.jsp-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
}

.jsp-title-wrap {
  display: flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
}

.jsp-icon {
  width: 26px;
  height: 26px;
  border-radius: 7px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  background: rgba(15, 23, 42, 0.85);
  border: 1px solid rgba(223, 195, 125, 0.55);
  flex-shrink: 0;
}

.jsp-title {
  margin: 0;
  font-family: Georgia, "Cinzel", "Times New Roman", serif;
  font-size: 13.5px;
  font-weight: 700;
  color: #fff6db;
  letter-spacing: 0.02em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.jsp-badges {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-wrap: wrap;
}

.jsp-badge {
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.03em;
  padding: 2px 7px;
  border-radius: 999px;
  border: 1px solid rgba(148, 163, 184, 0.45);
  background: rgba(15, 23, 42, 0.78);
  color: #e2e8f0;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}

.jsp-badge.cost {
  border-color: rgba(125, 211, 252, 0.6);
  color: #bae6fd;
}

.jsp-badge.ult {
  border-color: rgba(253, 224, 71, 0.8);
  background: rgba(133, 77, 14, 0.55);
  color: #fef08a;
}

.jsp-badge.passive {
  border-color: rgba(196, 181, 253, 0.65);
  background: rgba(76, 29, 149, 0.45);
  color: #ede9fe;
}

.jsp-canvas-wrap {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 10;
  min-height: 185px;
  max-height: 260px;
  border-radius: 9px;
  overflow: hidden;
  border: 1px solid rgba(223, 195, 125, 0.36);
  background: radial-gradient(circle at 30% 18%, rgba(56, 86, 126, 0.58), rgba(14, 21, 36, 0.96) 76%);
}

.jsp-canvas {
  display: block;
  width: 100%;
  height: 100%;
  cursor: crosshair;
  touch-action: none;
}

.jsp-legend {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
  font-size: 10px;
  color: rgba(226, 232, 240, 0.84);
  padding: 0 2px;
}

.jsp-legend-items {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.jsp-leg {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  white-space: nowrap;
}

.jsp-dot {
  width: 8px;
  height: 8px;
  border-radius: 2px;
  display: inline-block;
  border: 1px solid rgba(255, 255, 255, 0.55);
}

.jsp-dot.range { background: rgba(56, 189, 248, 0.72); border-color: #bae6fd; }
.jsp-dot.heal { background: rgba(74, 222, 128, 0.74); border-color: #bbf7d0; }
.jsp-dot.aoe { background: rgba(249, 115, 22, 0.78); border-color: #fed7aa; }
.jsp-dot.kb { background: rgba(239, 68, 68, 0.85); border-color: #fef08a; border-radius: 999px; }

.jsp-controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
  padding: 6px 8px;
  border-radius: 8px;
  background: rgba(11, 16, 28, 0.76);
  border: 1px solid rgba(223, 195, 125, 0.34);
}

.jsp-lvl-group {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.jsp-btn {
  appearance: none;
  min-inline-size: 48px;
  min-block-size: 28px;
  padding: 4px 10px;
  border-radius: 6px;
  border: 1px solid rgba(158, 176, 201, 0.38);
  background: rgba(22, 32, 50, 0.9);
  color: #e2e8f0;
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  font-variant-numeric: tabular-nums;
}

@media (prefers-reduced-motion: no-preference) {
  .jsp-btn {
    transition: border-color 0.14s ease, background 0.14s ease, transform 0.1s ease, filter 0.14s ease;
  }
}

@media (hover: hover) {
  .jsp-btn:hover {
    border-color: #fae3a2;
    filter: brightness(1.14);
  }
}

.jsp-btn:focus-visible {
  outline: 2px solid #fde047;
  outline-offset: 2px;
}

.jsp-btn[aria-pressed="true"] {
  background: linear-gradient(135deg, rgba(180, 122, 24, 0.96), rgba(112, 68, 14, 0.98));
  border-color: #fef08a;
  color: #fffbeb;
  box-shadow: 0 0 10px rgba(250, 204, 21, 0.35), inset 0 1px 0 rgba(255, 251, 235, 0.28);
}

.jsp-sep {
  width: 1px;
  height: 20px;
  border-left: 1px solid rgba(223, 195, 125, 0.35);
}

.jsp-sim-btn {
  border-color: rgba(250, 204, 21, 0.72);
  background: linear-gradient(135deg, rgba(30, 82, 124, 0.95), rgba(18, 48, 82, 0.98));
  color: #fef3c7;
  padding: 4px 12px;
}

.jsp-sim-btn:active {
  transform: scale(0.97);
}

.jsp-summary-box {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 7px 9px;
  border-radius: 8px;
  background: rgba(15, 23, 42, 0.7);
  border: 1px solid rgba(148, 163, 184, 0.28);
}

.jsp-metrics {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.jsp-metric {
  font-size: 10.5px;
  font-weight: 700;
  color: #cbd5e1;
  background: rgba(30, 41, 59, 0.85);
  border: 1px solid rgba(148, 163, 184, 0.32);
  border-radius: 5px;
  padding: 1px 6px;
  font-variant-numeric: tabular-nums;
}

.jsp-metric strong {
  color: #fef08a;
}

.jsp-summary-text {
  font-size: 12px;
  font-weight: 700;
  color: #fde68a;
  line-height: 1.35;
}

.jsp-hover-hint {
  font-size: 10.5px;
  color: rgba(203, 213, 225, 0.88);
  line-height: 1.3;
}

@media (pointer: coarse) {
  .jsp-btn {
    min-block-size: 44px;
    min-inline-size: 48px;
    padding: 6px 12px;
  }
}

html.is-touch .jsp-btn {
  min-block-size: 44px;
  min-inline-size: 48px;
  padding: 6px 12px;
}

html.is-short .jsp-root {
  gap: 6px;
  padding: 8px;
}
html.is-short .jsp-canvas-wrap {
  min-height: 148px;
  max-height: 200px;
}
html.is-short .jsp-hover-hint {
  font-size: 11px;
}

@media (max-height: 500px) {
  .jsp-root {
    gap: 6px;
    padding: 8px;
  }
  .jsp-canvas-wrap {
    min-height: 148px;
    max-height: 200px;
  }
  .jsp-hover-hint {
    font-size: 11px;
  }
}

@media (forced-colors: active) {
  .jsp-btn[aria-pressed="true"] {
    outline: 2px solid Highlight;
    color: HighlightText;
    background: Highlight;
  }
  .jsp-sep {
    border-color: ButtonText;
  }
}
`;function hp(){if(typeof document>"u"||document.getElementById(gd))return;let s=document.createElement("style");s.id=gd,s.textContent=mp,document.head.appendChild(s)}function ia(s,e){return`${s},${e}`}function xd(s){switch(s.aoe){case"cross":return"Cruz (5)";case"cross2":return"Cruz++ (13)";case"global":return"Global";default:return s.selfCastOnly?"Pr\xF3prio":"1 Tile"}}function yd(s){return s.isPassive?"Passiva":s.selfCastOnly||s.minRange===0&&s.maxRange===0?"Pr\xF3prio":s.minRange===s.maxRange?`${s.minRange}`:`${s.minRange}\u2013${s.maxRange}`}var vd=new Map,Wn=null;function Rs(s,e){if(typeof Image>"u")return null;let t=vd.get(s);return t||(t=new Image,t.src=hn[s]??hn.knight,vd.set(s,t)),t.complete||t.addEventListener("load",e,{once:!0}),t}function fp(s){return typeof Image>"u"?null:(Wn||(Wn=new Image,Wn.src="./assets/props/pillar.webp"),Wn.complete||Wn.addEventListener("load",s,{once:!0}),Wn)}var yo=class{constructor(e){S(this,"container");S(this,"rootEl");S(this,"headerTitleEl");S(this,"headerIconEl");S(this,"headerBadgesEl");S(this,"canvasWrapEl");S(this,"canvas");S(this,"ctx");S(this,"levelBtns",[]);S(this,"simBtn");S(this,"metricsEl");S(this,"summaryEl");S(this,"hintEl");S(this,"legRangeDotEl");S(this,"legRangeLblEl");S(this,"legAoeDotEl");S(this,"legAoeLblEl");S(this,"skill",null);S(this,"level",1);S(this,"heroSpriteId","knight");S(this,"resolved",null);S(this,"dummyCoord",{x:5,y:3});S(this,"simState",null);S(this,"validTiles",[]);S(this,"validSet",new Set);S(this,"hoverTile",null);S(this,"hoverBlockedLoS",!1);S(this,"hoverOutOfRange",!1);S(this,"width",340);S(this,"height",212);S(this,"dpr",1);S(this,"cam",{zoom:1,panX:0,panY:16,rotation:0,tileW:40,tileH:20,elevH:11});S(this,"rafId",null);S(this,"lastTs",0);S(this,"simTime",0);S(this,"pulseRemaining",0);S(this,"pulseDuration",.95);S(this,"sparks",[]);S(this,"resizeObserver",null);S(this,"onWindowResize",()=>this.resizeCanvas());S(this,"onAssetReady",()=>{this.destroyed||this.drawFrame()});S(this,"destroyed",!1);S(this,"heroImg",null);S(this,"harpyImg",null);S(this,"pillarImg",null);S(this,"handlePointerMove",e=>{let t=this.canvas.getBoundingClientRect(),a=e.clientX-t.left,n=e.clientY-t.top,i=mi(a,n,Le,this.cam,this.width,this.height,(d,c)=>this.getSimElev(d,c)),r=this.hoverTile;if(!r&&!i||r&&i&&r.x===i.x&&r.y===i.y)return;if(!i){this.hoverTile=null,this.hoverBlockedLoS=!1,this.hoverOutOfRange=!1,this.updateHoverHint(),this.drawFrame();return}this.hoverTile=i;let l=this.validSet.has(ia(i.x,i.y));if(this.hoverBlockedLoS=!1,this.hoverOutOfRange=!1,!l&&this.resolved&&this.simState){let d=st(ye.x,ye.y,i.x,i.y);if(d>=this.resolved.minRange&&d<=this.resolved.maxRange&&(this.resolved.requiresLoS||this.resolved.requiresLine)){if(this.resolved.requiresLoS&&!Qo(this.simState,ye,i))this.hoverBlockedLoS=!0;else if(this.resolved.requiresLine&&(i.x===ye.x||i.y===ye.y)){let p=Math.min(ye.x,i.x),m=Math.max(ye.x,i.x),u=Math.min(ye.y,i.y),h=Math.max(ye.y,i.y),b=i.y===ye.y&&Je.y===ye.y&&Je.x>p&&Je.x<m||i.x===ye.x&&Je.x===ye.x&&Je.y>u&&Je.y<h;this.hoverBlockedLoS=b}}this.hoverBlockedLoS||(this.hoverOutOfRange=!0)}this.updateHoverHint(),this.drawFrame()});S(this,"handlePointerLeave",()=>{this.hoverTile===null&&!this.hoverBlockedLoS&&!this.hoverOutOfRange||(this.hoverTile=null,this.hoverBlockedLoS=!1,this.hoverOutOfRange=!1,this.updateHoverHint(),this.drawFrame())});S(this,"handleCanvasClick",e=>{let t=this.canvas.getBoundingClientRect(),a=e.clientX-t.left,n=e.clientY-t.top,i=mi(a,n,Le,this.cam,this.width,this.height,(r,o)=>this.getSimElev(r,o));i&&this.validSet.has(ia(i.x,i.y))&&(this.hoverTile=i,this.updateHoverHint(),this.playPulse())});this.container=e,hp(),this.buildDom(),this.heroImg=Rs(this.heroSpriteId,this.onAssetReady),this.harpyImg=Rs("harpy-wind",this.onAssetReady),this.pillarImg=fp(this.onAssetReady),this.bindEvents(),this.resizeCanvas()}buildDom(){this.container.innerHTML="";let e=document.createElement("div");e.className="jsp-root",e.innerHTML=`
      <div class="jsp-header">
        <div class="jsp-title-wrap">
          <span class="jsp-icon" aria-hidden="true">\u2726</span>
          <h4 class="jsp-title">Preview T\xE1tico</h4>
        </div>
        <div class="jsp-badges"></div>
      </div>

      <div class="jsp-canvas-wrap">
        <canvas class="jsp-canvas" aria-label="Mini-tabuleiro isom\xE9trico 7 por 7 de alcance da habilidade"></canvas>
      </div>

      <div class="jsp-legend">
        <div class="jsp-legend-items">
          <span class="jsp-leg"><span class="jsp-dot range"></span><span class="jsp-leg-range">Alcance</span></span>
          <span class="jsp-leg"><span class="jsp-dot aoe"></span><span class="jsp-leg-aoe">Impacto / AoE</span></span>
          <span class="jsp-leg"><span class="jsp-dot kb"></span><span>KB / Colis\xE3o / Ring-Out</span></span>
        </div>
        <span>7\xD77 \u2022 \u2191 Terreno Alto</span>
      </div>

      <div class="jsp-controls" role="toolbar" focusgroup="toolbar wrap" aria-label="Controles de preview da habilidade">
        <div class="jsp-lvl-group" role="group" aria-label="N\xEDvel da habilidade">
          <button type="button" class="jsp-btn" data-level="1" aria-pressed="true">Nvl 1</button>
          <button type="button" class="jsp-btn" data-level="2" aria-pressed="false">Nvl 2</button>
          <button type="button" class="jsp-btn" data-level="3" aria-pressed="false">Nvl 3</button>
        </div>
        <button type="button" class="jsp-btn jsp-sim-btn">\u25B6 Simular</button>
      </div>

      <div class="jsp-summary-box" role="status" aria-live="polite">
        <div class="jsp-metrics"></div>
        <div class="jsp-summary-text">Selecione uma habilidade para visualizar alcance e impacto.</div>
        <div class="jsp-hover-hint">${ot()?"Toque nos tiles do 7\xD77 para testar alcance, AoE, Pilar e Abismo.":"Passe o mouse nos tiles do 7\xD77 para testar alcance, AoE, Pilar e Abismo."}</div>
      </div>
    `,this.container.appendChild(e),this.rootEl=e,this.headerIconEl=e.querySelector(".jsp-icon"),this.headerTitleEl=e.querySelector(".jsp-title"),this.headerBadgesEl=e.querySelector(".jsp-badges"),this.canvasWrapEl=e.querySelector(".jsp-canvas-wrap"),this.canvas=e.querySelector(".jsp-canvas");let t=this.canvas.getContext("2d");if(!t)throw new Error("Canvas 2D unavailable");this.ctx=t,this.levelBtns=Array.from(e.querySelectorAll("[data-level]")),this.simBtn=e.querySelector(".jsp-sim-btn"),this.metricsEl=e.querySelector(".jsp-metrics"),this.summaryEl=e.querySelector(".jsp-summary-text"),this.hintEl=e.querySelector(".jsp-hover-hint"),this.legRangeDotEl=e.querySelector(".jsp-dot.range"),this.legRangeLblEl=e.querySelector(".jsp-leg-range"),this.legAoeDotEl=e.querySelector(".jsp-dot.aoe"),this.legAoeLblEl=e.querySelector(".jsp-leg-aoe")}bindEvents(){this.levelBtns.forEach(t=>{t.addEventListener("click",()=>{let a=Number(t.dataset.level);(a===1||a===2||a===3)&&this.setLevel(a)})});let e=this.rootEl.querySelector('[role="toolbar"]');if(e&&!("focusGroup"in HTMLElement.prototype)){let t=[...this.levelBtns,this.simBtn];t.forEach((a,n)=>{a.tabIndex=n===0?0:-1}),e.addEventListener("focusin",a=>{let n=a.target;t.includes(n)&&t.forEach(i=>{i.tabIndex=i===n?0:-1})}),e.addEventListener("keydown",a=>{let n=t.indexOf(document.activeElement);if(n<0)return;let i=getComputedStyle(e).direction==="rtl",r=-1;a.key==="ArrowRight"?r=(n+(i?-1:1)+t.length)%t.length:a.key==="ArrowLeft"?r=(n+(i?1:-1)+t.length)%t.length:a.key==="Home"?r=0:a.key==="End"&&(r=t.length-1),r>=0&&(a.preventDefault(),t[r].focus())})}this.simBtn.addEventListener("click",()=>{this.playPulse()}),this.canvas.addEventListener("pointermove",this.handlePointerMove),this.canvas.addEventListener("pointerleave",this.handlePointerLeave),this.canvas.addEventListener("click",this.handleCanvasClick),typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(()=>this.resizeCanvas()),this.resizeObserver.observe(this.canvasWrapEl)),window.addEventListener("resize",this.onWindowResize)}resizeCanvas(){if(this.destroyed)return;let e=this.canvasWrapEl.getBoundingClientRect(),t=Math.max(220,Math.floor(e.width||340)),a=Math.max(150,Math.floor(e.height||212));this.dpr=Math.min(2,window.devicePixelRatio||1),this.width=t,this.height=a,this.canvas.width=Math.floor(t*this.dpr),this.canvas.height=Math.floor(a*this.dpr),this.ctx.setTransform(this.dpr,0,0,this.dpr,0,0);let n=t/(Le*1.15),i=a*.88/(Le*.65);this.cam.tileW=Math.max(24,Math.min(54,Math.floor(Math.min(n,i)))),this.cam.tileH=Math.floor(this.cam.tileW/2),this.cam.elevH=Math.max(6,Math.floor(this.cam.tileH*.56)),this.cam.panX=0,this.cam.panY=Math.round(a*.04),this.drawFrame()}setSkill(e,t=1,a){if(this.destroyed)return;this.skill=e;let n=Math.max(1,Math.min(3,Math.floor(t||1)));this.level=n,a&&a!==this.heroSpriteId&&(this.heroSpriteId=a,this.heroImg=Rs(a,this.onAssetReady)),this.hoverTile=null,this.hoverBlockedLoS=!1,this.hoverOutOfRange=!1,this.pulseRemaining=0,this.sparks=[],this.stopLoop(),this.rebuildSimulation(),this.syncUi(),this.drawFrame()}setLevel(e){this.level!==e&&(this.level=e,this.rebuildSimulation(),this.syncUi(),this.playPulse())}playPulse(){if(this.destroyed)return;this.pulseRemaining=this.pulseDuration,this.sparks=[];let e=this.getActivePreviewTarget();if(this.resolved){let t=this.getPreviewAffectedTiles(e),a=this.isSupportSkill(this.resolved)?"#6ee7b7":this.resolved.color||"#fb923c";for(let n of t){let i=Math.max(0,this.getSimElev(n.x,n.y)),r=dt(n.x,n.y,i,Le,this.cam,this.width,this.height);for(let o=0;o<4;o++){let l=Math.PI*2*o/4+Math.random()*.9,d=22+Math.random()*44;this.sparks.push({x:r.sx,y:r.sy-4,vx:Math.cos(l)*d,vy:Math.sin(l)*d*.65-18,life:.55+Math.random()*.25,max:.75,color:a,size:2+Math.random()*1.6})}}}this.drawFrame(),this.ensureLoop()}destroy(){this.destroyed||(this.destroyed=!0,this.stopLoop(),this.heroImg?.removeEventListener("load",this.onAssetReady),this.harpyImg?.removeEventListener("load",this.onAssetReady),this.pillarImg?.removeEventListener("load",this.onAssetReady),this.resizeObserver&&(this.resizeObserver.disconnect(),this.resizeObserver=null),window.removeEventListener("resize",this.onWindowResize),this.canvas.removeEventListener("pointermove",this.handlePointerMove),this.canvas.removeEventListener("pointerleave",this.handlePointerLeave),this.canvas.removeEventListener("click",this.handleCanvasClick),this.container.innerHTML="")}getSimElev(e,t){return e<0||t<0||e>=Le||t>=Le||e===Qt.x&&t===Qt.y?-1:bd.some(a=>a.x===e&&a.y===t)?2:0}isSupportSkill(e){return e.kind==="heal"||e.kind==="buff"||e.kind==="transform"||e.isPassive}rebuildSimulation(){if(!this.skill)return;this.resolved=Ai(this.skill,this.level);let e=this.skill.levels[0];this.dummyCoord=e.maxRange<=1?{x:4,y:3}:{x:5,y:3};let t=[];for(let r=0;r<Le;r++){let o=[];for(let l=0;l<Le;l++)o.push(this.getSimElev(l,r));t.push(o)}let a={id:"skill-preview-7x7",number:0,name:"Simula\xE7\xE3o 7\xD77",subtitle:"Preview T\xE1tico",theme:"morning",turnLimit:10,gridSize:Le,elevMap:t,waterTiles:[],stairs:[],bridges:[],walls:[],vines:[],waterfallEdges:[],props:{[ia(Je.x,Je.y)]:"pillar"},spawns:[]},n=this.makeSimUnit("sim-hero","Her\xF3i de Juno","hero",this.heroSpriteId,ye,"E",!1),i=this.makeSimUnit("sim-dummy","Harpia Alvo","enemy","harpy-wind",this.dummyCoord,"W",!0);this.simState={stage:a,gridSize:Le,elevMap:t,props:{...a.props},units:[n,i],turnOrder:[n.id,i.id],activeIdx:0,turnNumber:1,fallKills:0,collisionDamageTotal:0,barrelExplosions:0,fury:100,ultimatesUsed:0,backstabsCount:0,xpEarnedThisBattle:{},levelsGainedThisBattle:{},undoStack:[],pendingLoot:{gold:0,equipment:[],cards:[]},ended:!1,winner:null},this.resolved.isPassive?this.validTiles=[{x:ye.x,y:ye.y}]:this.validTiles=Ea(this.simState,n,this.resolved),this.validSet=new Set(this.validTiles.map(r=>ia(r.x,r.y)))}makeSimUnit(e,t,a,n,i,r,o){return{id:e,name:t,lvl:1,xp:0,team:a,role:a==="hero"?"Simula\xE7\xE3o":"Alvo",emblem:a==="hero"?"\u{1F6E1}":"\u{1FAB6}",emblemBg:a==="hero"?"#0369a1":"#7e22ce",sprite:n,x:i.x,y:i.y,facing:r,hp:100,maxHp:100,pa:3,maxPa:3,pm:4,maxPm:4,spd:14,jump:2,flying:o,skills:[],equippedPassives:[],skillLevels:{},atk:16,matk:16,rangedAtk:16,def:8,mdef:8,alive:!0,falling:!1,statuses:{burn:0,vulnerable:0,shield:0,bonusPm:0}}}getDefaultPreviewTarget(){if(!this.resolved)return this.dummyCoord;if(this.resolved.isPassive||this.resolved.selfCastOnly||(this.resolved.kind==="heal"||this.resolved.kind==="buff")&&this.validSet.has(ia(ye.x,ye.y)))return ye;if((this.resolved.kind==="leap"||this.resolved.kind==="summon")&&this.validSet.has(ia(2,3)))return{x:2,y:3};if(this.validSet.has(ia(this.dummyCoord.x,this.dummyCoord.y)))return this.dummyCoord;if(this.validTiles.length>0){let e=this.validTiles[0],t=st(e.x,e.y,this.dummyCoord.x,this.dummyCoord.y);for(let a of this.validTiles){let n=st(a.x,a.y,this.dummyCoord.x,this.dummyCoord.y);n<t&&(e=a,t=n)}return{x:e.x,y:e.y}}return ye}getActivePreviewTarget(){return this.hoverTile&&this.validSet.has(ia(this.hoverTile.x,this.hoverTile.y))?this.hoverTile:this.getDefaultPreviewTarget()}getPreviewAffectedTiles(e){if(!this.resolved||!this.simState)return[];if(this.resolved.isPassive&&this.skill){let t=this.skill.levels[this.level-1];if(!this.skill.selfCastOnly&&(t.auraHeal||t.auraShield)){let a=[];for(let n=0;n<Le;n++)for(let i=0;i<Le;i++)this.getSimElev(i,n)>=0&&st(ye.x,ye.y,i,n)<=2&&a.push({x:i,y:n});return a}return[{x:ye.x,y:ye.y}]}return ai(this.simState,this.resolved,e)}computePreviewKnockbacks(e,t){if(!this.resolved||!this.simState||this.resolved.isPassive)return[];let a=this.simState.units[0],n=Ma(a,this.resolved),i=this.resolved.pull??0;if(n<=0&&i<=0)return[];let r=this.resolved.kind==="dash"?{x:e.x-Xt(ye.x,ye.y,e.x,e.y).x,y:e.y-Xt(ye.x,ye.y,e.x,e.y).y}:{x:ye.x,y:ye.y},o=[],l=this.simState.units[1],d=t.some(p=>p.x===l.x&&p.y===l.y),c=this.resolved.aoe==="global"&&st(ye.x,ye.y,l.x,l.y)<=2;if(d||c)n>0?o.push(Yt(this.simState,r,l,n,a)):i>0&&o.push(Yt(this.simState,r,l,i,a,!0));else if(!this.isSupportSkill(this.resolved)&&this.resolved.kind!=="leap"&&!(e.x===ye.x&&e.y===ye.y)&&!(e.x===Je.x&&e.y===Je.y)){let p=this.makeSimUnit("sim-phantom","Alvo Simulado","enemy","harpy-wind",e,"W",!0);o.push(Yt(this.simState,r,p,n,a))}return o}syncUi(){let e=this.resolved,t=this.skill;if(!e||!t)return;this.headerIconEl.textContent=e.icon,this.headerTitleEl.textContent=e.name,this.headerIconEl.style.borderColor=e.color;let a=[];e.isPassive?a.push('<span class="jsp-badge passive">Passiva</span>'):e.isUltimate?a.push('<span class="jsp-badge ult">Suprema</span>'):a.push(`<span class="jsp-badge cost">${e.pa} PA</span>`),e.kind==="leap"?a.push('<span class="jsp-badge">Salto (\u0394\u22642)</span>'):e.requiresLine?a.push('<span class="jsp-badge">Linha Reta</span>'):e.arcShot?a.push('<span class="jsp-badge">Tiro em Arco</span>'):e.requiresLoS&&a.push('<span class="jsp-badge">Requer LoS</span>'),this.headerBadgesEl.innerHTML=a.join(""),this.levelBtns.forEach(r=>{let o=Number(r.dataset.level),l=!!(e.isUltimate&&o>1);r.disabled=l,r.setAttribute("aria-pressed",o===this.level?"true":"false")});let n=this.isSupportSkill(e);this.legRangeDotEl.className=`jsp-dot ${n?"heal":"range"}`,this.legRangeLblEl.textContent=n?"Alcance / Aura":"Alcance",this.legAoeDotEl.className=`jsp-dot ${n?"heal":"aoe"}`,this.legAoeLblEl.textContent=n?"Cura / Buff":"Impacto / AoE";let i=[];if(e.isPassive){let r=t.levels[this.level-1],o=!t.selfCastOnly&&!!(r?.auraHeal||r?.auraShield);i.push(`<span class="jsp-metric">Efeito: <strong>${o?"Aura (2 tiles)":"Pessoal"}</strong></span>`)}else e.selfCastOnly?(i.push('<span class="jsp-metric">Alvo: <strong>Pr\xF3prio</strong></span>'),e.aoe&&e.aoe!=="single"&&i.push(`<span class="jsp-metric">AoE: <strong>${xd(e)}</strong></span>`)):(i.push(`<span class="jsp-metric">Alcance: <strong>${yd(e)}</strong></span>`),i.push(`<span class="jsp-metric">AoE: <strong>${xd(e)}</strong></span>`));e.kb&&e.kb>0&&!e.summary.includes("KB")&&i.push(`<span class="jsp-metric">Empurr\xE3o: <strong>KB ${e.kb}</strong></span>`),e.pull&&e.pull>0&&!e.summary.includes("Pux")&&i.push(`<span class="jsp-metric">Pux\xE3o: <strong>${e.pull} tile${e.pull>1?"s":""}</strong></span>`),this.metricsEl.innerHTML=i.join(""),this.metricsEl.style.display=i.length>0?"":"none",this.summaryEl.textContent=`Nvl ${this.level}: ${e.summary}`,this.updateHoverHint()}updateHoverHint(){if(!this.resolved)return;if(this.hoverBlockedLoS&&this.hoverTile){this.hintEl.textContent=`\u{1F9F1} (${this.hoverTile.x},${this.hoverTile.y}) bloqueado pelo Pilar de Pedra (${Je.x},${Je.y}).`;return}if(this.hoverTile&&this.hoverTile.x===Je.x&&this.hoverTile.y===Je.y){this.hintEl.textContent=`\u{1F9F1} Pilar de Pedra (${Je.x},${Je.y}) \u2014 bloqueia LoS e causa COLIS\xC3O!`;return}if(this.hoverOutOfRange&&this.hoverTile){this.hintEl.textContent=`\u2715 (${this.hoverTile.x},${this.hoverTile.y}) fora do alcance v\xE1lido (${yd(this.resolved)}).`;return}let e=this.getActivePreviewTarget(),t=this.getPreviewAffectedTiles(e),a=this.computePreviewKnockbacks(e,t),n=a.find(o=>o.outcome==="ringout"),i=a.find(o=>o.outcome==="collision-prop"||o.outcome==="collision-unit"),r=bd.some(o=>o.x===e.x&&o.y===e.y);n?this.hintEl.textContent=`\u{1F480} RING-OUT! Empurra at\xE9 o Abismo (${Qt.x},${Qt.y}) \u2014 queda fatal imediata!`:i?this.hintEl.textContent=`\u{1F4A5} COLIS\xC3O! Alvo bate contra o obst\xE1culo em (${i.to.x},${i.to.y}) e sofre dano extra!`:r&&this.hoverTile?this.hintEl.textContent=`\u25B2 Degrau Elevado (${e.x},${e.y}) \u2022 Elev +2 garante b\xF4nus de terreno alto!`:this.hoverTile?this.hintEl.textContent=ot()?`Alvo em (${e.x},${e.y}) \u2022 Toque no tile ou em "\u25B6 Simular" para animar o impacto.`:`Alvo em (${e.x},${e.y}) \u2022 Clique no tile ou em "\u25B6 Simular" para animar o impacto.`:this.resolved&&!this.resolved.kb&&this.resolved.maxRange<=1?this.hintEl.textContent=ot()?`Alvo adjacente em (${e.x},${e.y}) \u2022 Toque em "\u25B6 Simular" para animar o golpe.`:`Alvo adjacente em (${e.x},${e.y}) \u2022 Clique em "\u25B6 Simular" para animar o golpe.`:this.hintEl.textContent=ot()?`Alvo padr\xE3o: (${e.x},${e.y}) \u2022 Toque em (${Je.x},${Je.y-1}) ou (${Qt.x-1},${Qt.y}) para testar Colis\xE3o/Abismo.`:`Alvo padr\xE3o: (${e.x},${e.y}) \u2022 Passe o mouse em (${Je.x},${Je.y-1}) ou (${Qt.x-1},${Qt.y}) para testar Colis\xE3o/Abismo.`}hasActiveEffects(){return this.pulseRemaining>0||this.sparks.length>0}stopLoop(){this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.lastTs=0}ensureLoop(){if(this.destroyed||this.rafId!==null||!this.hasActiveEffects())return;this.lastTs=0;let e=t=>{if(this.destroyed){this.rafId=null;return}let a=this.lastTs?Math.min(.05,(t-this.lastTs)/1e3):.016;this.lastTs=t,this.simTime+=a,this.pulseRemaining>0&&(this.pulseRemaining=Math.max(0,this.pulseRemaining-a));for(let n=this.sparks.length-1;n>=0;n--){let i=this.sparks[n];i.life-=a,i.x+=i.vx*a,i.y+=i.vy*a,i.vy+=68*a,i.life<=0&&this.sparks.splice(n,1)}this.width>0&&this.height>0&&this.canvas.offsetParent!==null&&this.drawFrame(),this.hasActiveEffects()?this.rafId=requestAnimationFrame(e):(this.rafId=null,this.lastTs=0)};this.rafId=requestAnimationFrame(e)}drawDiamond(e,t,a,n,i,r,o=1.2){let l=this.ctx,d=a/2,c=n/2;l.beginPath(),l.moveTo(e,t-c),l.lineTo(e+d,t),l.lineTo(e,t+c),l.lineTo(e-d,t),l.closePath(),l.fillStyle=i,l.fill(),r&&(l.strokeStyle=r,l.lineWidth=o,l.stroke())}drawTerrainTile(e,t,a){let n=this.ctx,i=dt(e,t,Math.max(0,a),Le,this.cam,this.width,this.height),{sx:r,sy:o,tw:l,th:d,eh:c}=i,p=l/2,m=d/2;if(a<0){let f=n.createRadialGradient(r,o+4,2,r,o+4,l*.62);f.addColorStop(0,"rgba(6, 12, 24, 0.94)"),f.addColorStop(.75,"rgba(15, 28, 52, 0.72)"),f.addColorStop(1,"rgba(30, 58, 92, 0)"),n.fillStyle=f,n.beginPath(),n.ellipse(r,o+4,l*.56,d*.56,0,0,Math.PI*2),n.fill();return}let u=(a+1.5)*c;n.beginPath(),n.moveTo(r-p,o),n.lineTo(r,o+m),n.lineTo(r,o+m+u),n.lineTo(r-p,o+u),n.closePath(),n.fillStyle=a>=2?"#cbb78d":"#b7a47e",n.fill(),n.strokeStyle="rgba(42, 34, 28, 0.42)",n.lineWidth=.8,n.stroke(),n.beginPath(),n.moveTo(r+p,o),n.lineTo(r,o+m),n.lineTo(r,o+m+u),n.lineTo(r+p,o+u),n.closePath(),n.fillStyle=a>=2?"#606d86":"#505c74",n.fill(),n.stroke();let h=(e+t)%2===0,b=a>=2?h?"#ebe0c4":"#dfd2b1":h?"#cbd3a6":"#bec796";this.drawDiamond(r,o,l,d,b,"rgba(62, 50, 38, 0.36)",.9),a>=2&&(n.strokeStyle="rgba(255, 248, 220, 0.55)",n.lineWidth=1.2,n.beginPath(),n.moveTo(r-p+1,o),n.lineTo(r,o-m+1),n.stroke(),n.font="800 8px Inter, sans-serif",n.textAlign="center",n.fillStyle="rgba(54, 42, 24, 0.72)",n.fillText("\u25B2+2",r,o+3))}drawPillar(e,t){let a=this.ctx,n=dt(e,t,Math.max(0,this.getSimElev(e,t)),Le,this.cam,this.width,this.height),{sx:i,sy:r,tw:o,th:l}=n;if(a.save(),a.fillStyle="rgba(18, 24, 40, 0.42)",a.beginPath(),a.ellipse(i+3,r+2,o*.28,l*.24,.15,0,Math.PI*2),a.fill(),this.pillarImg&&this.pillarImg.complete&&this.pillarImg.naturalWidth>0){let m=o*1.48,u=m*.68;a.drawImage(this.pillarImg,i-u/2,r-m*.9+l*.15,u,m),a.restore();return}let d=o*.38,c=o*.92,p=a.createLinearGradient(i-d/2,r-c,i+d/2,r);p.addColorStop(0,"#f3ebd4"),p.addColorStop(.55,"#cfc3a6"),p.addColorStop(1,"#798199"),a.fillStyle=p,a.strokeStyle="#3b332b",a.lineWidth=1.1,a.beginPath(),a.roundRect(i-d/2,r-c,d,c,3),a.fill(),a.stroke(),a.fillStyle="#fae6b1",a.beginPath(),a.roundRect(i-d*.65,r-c-3,d*1.3,6,2),a.fill(),a.stroke(),a.restore()}drawHero(e,t){let a=this.ctx,n=Math.max(0,this.getSimElev(e,t)),i=dt(e,t,n,Le,this.cam,this.width,this.height),{sx:r,sy:o,tw:l,th:d}=i,c=.5+Math.sin(this.simTime*4.2)*.5;a.save();let p=a.createRadialGradient(r,o,2,r,o,l*.58);p.addColorStop(0,`rgba(56, 189, 248, ${.38+c*.16})`),p.addColorStop(1,"rgba(56, 189, 248, 0)"),a.fillStyle=p,a.beginPath(),a.ellipse(r,o+1,l*.52,d*.46,0,0,Math.PI*2),a.fill(),a.strokeStyle="#fde047",a.lineWidth=2,a.beginPath(),a.ellipse(r,o+1,l*.36,d*.32,0,0,Math.PI*2),a.stroke();let m=r+l*.31,u=o+d*.31;a.fillStyle="#fde047",a.strokeStyle="#1e293b",a.lineWidth=1,a.beginPath(),a.moveTo(m+5,u+2),a.lineTo(m-2,u-3),a.lineTo(m-3,u+4),a.closePath(),a.fill(),a.stroke();let h=Math.sin(this.simTime*3.1)*1.4;if(this.heroImg&&this.heroImg.complete&&this.heroImg.naturalWidth>0){let b=l*1.08;a.drawImage(this.heroImg,r-b/2,o-b*.86+d*.14+h,b,b)}else{let b=l*.24,f=o-b*1.35+h;a.fillStyle="#1d4ed8",a.strokeStyle="#fef08a",a.lineWidth=1.8,a.beginPath(),a.moveTo(r,f-b*1.25),a.lineTo(r+b,f+b*.75),a.lineTo(r-b,f+b*.75),a.closePath(),a.fill(),a.stroke(),a.fillStyle="#38bdf8",a.beginPath(),a.arc(r,f-b*1.05,b*.55,0,Math.PI*2),a.fill(),a.stroke()}a.restore()}drawDummy(e,t,a,n){let i=this.ctx,r=Math.max(0,this.getSimElev(e,t)),o=dt(e,t,r,Le,this.cam,this.width,this.height),l=o.sx+a,{sy:d,tw:c,th:p}=o;i.save(),i.fillStyle="rgba(22, 26, 40, 0.30)",i.beginPath(),i.ellipse(o.sx+2,d+2,c*.24,p*.22,.15,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(248, 113, 113, 0.78)",i.lineWidth=1.6,i.beginPath(),i.ellipse(o.sx,d+1,c*.34,p*.3,0,0,Math.PI*2),i.stroke();let m=7,u=Math.sin(this.simTime*5.2)*3.2;if(this.harpyImg&&this.harpyImg.complete&&this.harpyImg.naturalWidth>0){let I=c*1.1;i.save(),i.translate(l,d-m+u+p*.14),i.scale(-1,1),i.drawImage(this.harpyImg,-I/2,-I*.86,I,I),i.restore()}else{let I=c*.24,H=d-I*1.5-m+u;i.fillStyle="#9333ea",i.strokeStyle="#fda4af",i.lineWidth=1.6,i.beginPath(),i.arc(l,H,I*.75,0,Math.PI*2),i.fill(),i.stroke()}n>.02&&(i.fillStyle=`rgba(255, 251, 235, ${n})`,i.beginPath(),i.arc(l,d-c*.44,c*.34,0,Math.PI*2),i.fill());let h=dt(ye.x,ye.y,Math.max(0,this.getSimElev(ye.x,ye.y)),Le,this.cam,this.width,this.height);i.font="800 8.5px Inter, sans-serif",i.textAlign="center";let b="Harpia Alvo",f=i.measureText(b).width+10,g=14,v=h.sx+c*.54+f/2,k=Math.min(this.width-f/2-6,Math.max(o.sx+c*.24,v)),T=Math.max(6,d-c*1.16-m+u-g);i.fillStyle="rgba(28, 16, 28, 0.90)",i.strokeStyle="rgba(253, 164, 175, 0.80)",i.lineWidth=1,i.beginPath(),i.roundRect(k-f/2,T,f,g,4),i.fill(),i.stroke(),i.fillStyle="#ffe4e6",i.fillText(b,k,T+10),i.restore()}drawFrame(){if(this.destroyed)return;let e=this.ctx;e.clearRect(0,0,this.width,this.height);let t=e.createRadialGradient(this.width*.16,this.height*.1,4,this.width*.16,this.height*.1,this.width*.75);t.addColorStop(0,"rgba(255, 232, 168, 0.18)"),t.addColorStop(1,"rgba(255, 232, 168, 0)"),e.fillStyle=t,e.fillRect(0,0,this.width,this.height);let a=this.resolved,n=a?this.isSupportSkill(a):!1,i=this.getActivePreviewTarget(),r=a?this.getPreviewAffectedTiles(i):[],o=new Set(r.map(b=>ia(b.x,b.y))),l=a?this.computePreviewKnockbacks(i,r):[],d=Math.sin(this.simTime*5.2);this.drawTerrainTile(Qt.x,Qt.y,-1);for(let b=0;b<=(Le-1)*2;b++)for(let f=0;f<Le;f++){let g=b-f;if(g<0||g>=Le)continue;let v=this.getSimElev(f,g);if(v<0||(this.drawTerrainTile(f,g,v),!a))continue;let k=dt(f,g,v,Le,this.cam,this.width,this.height),T=ia(f,g),I=this.validSet.has(T),H=o.has(T);if(I&&this.drawDiamond(k.sx,k.sy,k.tw*.86,k.th*.86,n?"rgba(74, 222, 128, 0.30)":"rgba(56, 189, 248, 0.32)",n?"rgba(187, 247, 208, 0.92)":"rgba(186, 230, 253, 0.92)",1.4),H){let C=.88+d*.03;this.drawDiamond(k.sx,k.sy,k.tw*C,k.th*C,n?"rgba(52, 211, 153, 0.44)":"rgba(249, 115, 22, 0.44)",n?"#a7f3d0":"#fef08a",2)}this.hoverTile&&this.hoverTile.x===f&&this.hoverTile.y===g&&this.drawDiamond(k.sx,k.sy,k.tw*.92,k.th*.92,I?"rgba(255, 251, 235, 0.34)":"rgba(248, 113, 113, 0.22)",I?"#ffffff":"rgba(252, 165, 165, 0.88)",2)}{let b=dt(Qt.x,Qt.y,-1,Le,this.cam,this.width,this.height),f=.5+Math.sin(this.simTime*4.5)*.5;e.save(),e.setLineDash([4,3]),this.drawDiamond(b.sx,b.sy,b.tw*.84,b.th*.84,"rgba(15, 23, 42, 0.32)",`rgba(248, 113, 113, ${.65+f*.3})`,1.5),e.setLineDash([]),e.font="800 8.5px Inter, sans-serif",e.textAlign="center",e.strokeStyle="rgba(10, 14, 24, 0.9)",e.lineWidth=2.5,e.strokeText("ABISMO",b.sx,b.sy+4),e.fillStyle="#fecaca",e.fillText("ABISMO",b.sx,b.sy+4),e.restore()}let c=this.pulseRemaining>0?1-this.pulseRemaining/this.pulseDuration:0,p=o.has(ia(this.dummyCoord.x,this.dummyCoord.y)),m=p&&c>.25&&c<.72?Math.sin(c*58)*3.5*(1-c):0,u=p&&c>.22&&c<.48?Math.sin((c-.22)/.26*Math.PI)*.72:0;for(let b=0;b<=(Le-1)*2;b++)for(let f=0;f<Le;f++){let g=b-f;g<0||g>=Le||(f===Je.x&&g===Je.y&&this.drawPillar(f,g),f===ye.x&&g===ye.y&&this.drawHero(f,g),f===this.dummyCoord.x&&g===this.dummyCoord.y&&this.drawDummy(f,g,m,u))}if(this.hoverBlockedLoS&&this.hoverTile){let b=dt(ye.x,ye.y,Math.max(0,this.getSimElev(ye.x,ye.y)),Le,this.cam,this.width,this.height),f=dt(Je.x,Je.y,0,Le,this.cam,this.width,this.height),g=dt(this.hoverTile.x,this.hoverTile.y,Math.max(0,this.getSimElev(this.hoverTile.x,this.hoverTile.y)),Le,this.cam,this.width,this.height);e.save(),e.strokeStyle="rgba(248, 113, 113, 0.85)",e.lineWidth=2,e.setLineDash([5,4]),e.beginPath(),e.moveTo(b.sx,b.sy-8),e.lineTo(f.sx,f.sy-14),e.stroke(),e.strokeStyle="rgba(148, 163, 184, 0.45)",e.beginPath(),e.moveTo(f.sx,f.sy-14),e.lineTo(g.sx,g.sy-6),e.stroke(),e.setLineDash([]),e.font="800 9.5px Inter, sans-serif",e.textAlign="center";let v="BLOQUEADO!",k=e.measureText(v).width+10;e.fillStyle="rgba(36, 14, 18, 0.92)",e.strokeStyle="#f87171",e.lineWidth=1.2,e.beginPath(),e.roundRect(f.sx-k/2,f.sy-f.tw*1.15,k,16,5),e.fill(),e.stroke(),e.fillStyle="#fecaca",e.fillText(v,f.sx,f.sy-f.tw*1.15+11.2),e.restore()}let h=Math.max(.58,this.cam.tileW/54);for(let b of l){let f=Math.max(0,this.getSimElev(b.from.x,b.from.y)),g=dt(b.from.x,b.from.y,f,Le,this.cam,this.width,this.height),v=b.destElev<0?dt(b.to.x,b.to.y,Math.max(0,f-1),Le,this.cam,this.width,this.height):dt(b.to.x,b.to.y,Math.max(0,b.destElev),Le,this.cam,this.width,this.height),k=!!(a?.pull&&a.pull>0&&(!a.kb||a.kb<=0)),T=a?Ma(this.simState.units[0],a):1,I=a?.pull??0,H=b.outcome==="ringout"?"RING-OUT!":b.outcome==="collision-prop"||b.outcome==="collision-unit"?"COLIS\xC3O!":k?`PUX\xC3O ${I}`:b.outcome==="fall-drop"?`KB ${T} \u2022 \u2193`:`KB ${T}`;ro(e,{sx:g.sx,sy:g.sy-6},{sx:v.sx,sy:v.sy-6},b.outcome,H,this.simTime,h)}if(this.pulseRemaining>0&&a&&this.drawSimulationPulse(c,a,i,r,n),this.sparks.length>0){e.save();for(let b of this.sparks)e.globalAlpha=Math.max(0,b.life/b.max),e.fillStyle=b.color,e.beginPath(),e.arc(b.x,b.y,b.size,0,Math.PI*2),e.fill();e.restore()}}drawSimulationPulse(e,t,a,n,i){let r=this.ctx,o=dt(ye.x,ye.y,0,Le,this.cam,this.width,this.height),l=dt(a.x,a.y,Math.max(0,this.getSimElev(a.x,a.y)),Le,this.cam,this.width,this.height),d=i?"#6ee7b7":t.color||"#fde047";if(r.save(),(a.x!==ye.x||a.y!==ye.y)&&e<.42){let p=Math.min(1,e/.32),m=t.arcShot?Math.sin(p*Math.PI)*38:0,u=o.sx+(l.sx-o.sx)*p,h=o.sy-10+(l.sy-o.sy)*p-m;r.strokeStyle=d,r.lineWidth=3,r.globalAlpha=.85*(1-e/.42),r.beginPath(),r.moveTo(o.sx,o.sy-10),t.arcShot?r.quadraticCurveTo((o.sx+l.sx)/2,Math.min(o.sy,l.sy)-44,u,h):r.lineTo(u,h),r.stroke(),r.fillStyle="#fffbeb",r.beginPath(),r.arc(u,h,4.2,0,Math.PI*2),r.fill()}let c=Math.max(0,Math.min(1,(e-.14)/.86));if(c>0){let p=(1-c)*.9;for(let m of n){let u=Math.max(0,this.getSimElev(m.x,m.y)),h=dt(m.x,m.y,u,Le,this.cam,this.width,this.height),b=h.tw*(.18+c*.44),f=h.th*(.18+c*.44);r.globalAlpha=p,r.strokeStyle=d,r.lineWidth=2.4*(1-c*.5),r.beginPath(),r.ellipse(h.sx,h.sy,b,f,0,0,Math.PI*2),r.stroke()}}r.restore()}};var wd="juno-charsheet-css",Bs="junoCharacterSheetOverlay",Sd=["mainHand","offHand","armor"],As={mainHand:"M\xE3o Principal",offHand:"M\xE3o Secund\xE1ria",armor:"Armadura"},kd={mainHand:"\u2694",offHand:"\u{1F6E1}",armor:"\u{1F9BA}"},gp={weapon1h:"1 M\xE3o",weapon2h:"2 M\xE3os",shield:"Escudo",armor:"Armadura"},Td={guardian:"Guardi\xE3o",tactical:"T\xE1tico",aggressive:"Agressivo",support:"Suporte"},bp={str:"ATK melee \u2022 HP \u2022 Colis\xE3o",agi:"Esquiva \u2022 Velocidade",vit:"HP \u2022 DEF \u2022 DEFM",int:"MATK \u2022 Cura \u2022 Elemental",dex:"DIST \u2022 Cr\xEDtico \u2022 Vel",luk:"Cr\xEDtico (todas skills) \u2022 F\xFAria"},vo={physical:{label:"F\xEDsico",color:"#cbd5e1"},light:{label:"Luz",color:"#fde047"},dark:{label:"Trevas",color:"#c084fc"},water:{label:"\xC1gua",color:"#38bdf8"},wind:{label:"Vento",color:"#86efac"},fire:{label:"Fogo",color:"#fb923c"},nature:{label:"Natureza",color:"#4ade80"},storm:{label:"Raio",color:"#93c5fd"}},Md={epic:4,rare:3,uncommon:2,common:1},xp=[{key:"collisionBonusPct",label:"Colis\xE3o",prefix:"+",suffix:"%"},{key:"vsFlyingBonusPct",label:"Vs Voador",prefix:"+",suffix:"%"},{key:"elemDmgPct",label:"Elemental",prefix:"+",suffix:"%"},{key:"healBonusPct",label:"Cura",prefix:"+",suffix:"%"},{key:"furyGainPct",label:"Ganho F\xFAria",prefix:"+",suffix:"%"},{key:"backstabBonusPct",label:"Costas",prefix:"+",suffix:"%"},{key:"highGroundBonusPct",label:"Terreno Alto",prefix:"+",suffix:"%"},{key:"collisionDmgRedPct",label:"Res. Colis\xE3o",prefix:"-",suffix:"%"},{key:"startShield",label:"Escudo Inicial",prefix:"+"},{key:"regenPerTurn",label:"Regen / Turno",prefix:"+"},{key:"kbBonus",label:"Empurr\xE3o Melee",prefix:"+"},{key:"turn1BonusPm",label:"PM Turno 1",prefix:"+"},{key:"jump",label:"Salto"}],yp=[{key:"maxHp",label:"HP",prefix:"+"},{key:"atk",label:"ATK",prefix:"+"},{key:"matk",label:"MATK",prefix:"+"},{key:"rangedAtk",label:"DIST",prefix:"+"},{key:"def",label:"DEF",prefix:"+"},{key:"mdef",label:"DEFM",prefix:"+"},{key:"spd",label:"Vel",prefix:"+"},{key:"maxPm",label:"PM",prefix:"+"},{key:"jump",label:"Salto",prefix:"+"},{key:"critPct",label:"Crit",prefix:"+",suffix:"%"},{key:"evasionPct",label:"Esq",prefix:"+",suffix:"%"},{key:"vsFlyingBonusPct",label:"Vs Voador",prefix:"+",suffix:"%"},{key:"elemDmgPct",label:"Elem",prefix:"+",suffix:"%"},{key:"healBonusPct",label:"Cura",prefix:"+",suffix:"%"},{key:"furyGainPct",label:"F\xFAria",prefix:"+",suffix:"%"},{key:"collisionBonusPct",label:"Colis\xE3o",prefix:"+",suffix:"%"},{key:"collisionDmgRedPct",label:"Res. Colis\xE3o",prefix:"-",suffix:"%"},{key:"backstabBonusPct",label:"Costas",prefix:"+",suffix:"%"},{key:"highGroundBonusPct",label:"Alto",prefix:"+",suffix:"%"},{key:"startShield",label:"Esc Ini",prefix:"+"},{key:"regenPerTurn",label:"Regen",prefix:"+",suffix:"/t"},{key:"kbBonus",label:"KB Melee",prefix:"+"},{key:"turn1BonusPm",label:"PM T1",prefix:"+"}],vp=`
#${Bs} {
  position: fixed;
  inset: 0;
  z-index: 150;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 12px;
  background:
    radial-gradient(ellipse at 50% 0%, rgba(223, 195, 125, 0.14), transparent 55%),
    rgba(6, 10, 18, 0.88);
  backdrop-filter: blur(8px);
  color: #f8f5ec;
  font-family: var(--juno-font-sans, "Segoe UI", "Inter", system-ui, sans-serif);
}
#${Bs}.hidden { display: none; }

.jcs-frame {
  width: min(1240px, 100%);
  height: min(690px, calc(100vh - 20px));
  display: flex;
  flex-direction: column;
  border-radius: 16px;
  background: linear-gradient(160deg, rgba(20, 30, 48, 0.98) 0%, rgba(11, 17, 30, 0.99) 100%);
  border: 1.5px solid rgba(223, 195, 125, 0.72);
  box-shadow:
    0 24px 60px rgba(0, 0, 0, 0.72),
    0 0 28px rgba(223, 195, 125, 0.10),
    inset 0 1px 0 rgba(255, 246, 214, 0.18);
  overflow: hidden;
  position: relative;
}

/* Header */
.jcs-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 9px 14px;
  background: linear-gradient(180deg, rgba(28, 41, 64, 0.95), rgba(15, 23, 39, 0.92));
  border-bottom: 1px solid rgba(223, 195, 125, 0.34);
  flex-shrink: 0;
}
.jcs-hdr-left {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}
.jcs-back-btn {
  padding: 6px 12px;
  font-size: 12px;
  white-space: nowrap;
}
.jcs-hero-strip {
  display: flex;
  align-items: center;
  gap: 5px;
}
.jcs-hero-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 7px 3px 3px;
  border-radius: 999px;
  border: 1px solid rgba(148, 163, 184, 0.25);
  background: rgba(11, 17, 30, 0.72);
  color: #cbd5e1;
  font-size: 10.5px;
  font-weight: 700;
  cursor: pointer;
  transition: border-color 0.14s, background 0.14s, color 0.14s;
  white-space: nowrap;
}
.jcs-hero-chip img {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  object-fit: cover;
  object-position: top;
  border: 1px solid rgba(223, 195, 125, 0.4);
}
.jcs-hero-chip:hover { border-color: rgba(223, 195, 125, 0.65); color: #fff; }
.jcs-hero-chip.active {
  background: linear-gradient(135deg, rgba(223, 195, 125, 0.26), rgba(32, 46, 72, 0.92));
  border-color: #fae3a2;
  color: #fae3a2;
  box-shadow: 0 0 12px rgba(223, 195, 125, 0.2);
}
.jcs-evo-pill {
  padding: 5px 10px;
  border-radius: 999px;
  border: 1px solid #fde047;
  background: linear-gradient(135deg, rgba(180, 83, 9, 0.55), rgba(217, 119, 6, 0.35));
  color: #fef08a;
  font-size: 11px;
  font-weight: 800;
  cursor: pointer;
  animation: jcsPulse 2s ease-in-out infinite;
  white-space: nowrap;
}
@keyframes jcsPulse {
  0%, 100% { box-shadow: 0 0 6px rgba(250, 204, 21, 0.35); }
  50% { box-shadow: 0 0 16px rgba(250, 204, 21, 0.72); }
}

.jcs-tabs {
  display: flex;
  align-items: center;
  gap: 5px;
  background: rgba(8, 13, 24, 0.78);
  padding: 4px;
  border-radius: 11px;
  border: 1px solid rgba(223, 195, 125, 0.25);
  flex-shrink: 0;
}
.jcs-tab {
  padding: 6px 12px;
  border-radius: 8px;
  border: 1px solid transparent;
  background: transparent;
  color: #9eb0c9;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.14s ease;
}
.jcs-tab:hover { color: #f8f5ec; background: rgba(255, 255, 255, 0.05); }
.jcs-tab.active {
  background: linear-gradient(135deg, #f0cf7b 0%, #c8912a 100%);
  color: #17141d;
  border-color: #fef3c7;
  font-weight: 800;
  box-shadow: 0 4px 12px rgba(217, 145, 24, 0.3);
}

/* Body */
.jcs-body {
  flex: 1;
  min-height: 0;
  padding: 12px 14px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

/* Panel card helper */
.jcs-card {
  border-radius: 12px;
  background: linear-gradient(160deg, rgba(16, 24, 40, 0.92), rgba(10, 15, 27, 0.94));
  border: 1px solid rgba(223, 195, 125, 0.26);
  box-shadow: inset 0 1px 0 rgba(255, 246, 214, 0.07);
}
.jcs-sec-title {
  font-family: var(--juno-font-title, Georgia, serif);
  font-size: 13px;
  font-weight: 700;
  color: #fae3a2;
  letter-spacing: 0.04em;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}

/* \u2550\u2550\u2550 TAB 1: CONCEPT A (Atributos & Equip) \u2550\u2550\u2550 */
.jcs-attrs-grid {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 272px minmax(360px, 1fr) 288px;
  gap: 12px;
}

/* Left pedestal + 3 vertical equip slots */
.jcs-left-col {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-height: 0;
}
.jcs-pedestal {
  padding: 12px 12px 10px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  background:
    radial-gradient(ellipse at 50% 42%, rgba(223, 195, 125, 0.16), transparent 62%),
    linear-gradient(165deg, rgba(20, 31, 52, 0.95), rgba(9, 14, 24, 0.98));
  position: relative;
}
.jcs-pedestal-stage {
  width: 118px;
  height: 112px;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  position: relative;
}
.jcs-pedestal-ring {
  position: absolute;
  bottom: 4px;
  width: 96px;
  height: 22px;
  border-radius: 50%;
  background: radial-gradient(ellipse, rgba(223, 195, 125, 0.34), rgba(56, 189, 248, 0.08) 55%, transparent 72%);
  border: 1px solid rgba(223, 195, 125, 0.45);
}
.jcs-pedestal-stage img {
  max-height: 104px;
  max-width: 104px;
  image-rendering: auto;
  filter: drop-shadow(0 8px 14px rgba(0, 0, 0, 0.65));
  position: relative;
  z-index: 1;
}
.jcs-ped-name {
  font-family: var(--juno-font-title, Georgia, serif);
  font-size: 16px;
  font-weight: 700;
  color: #fae3a2;
  text-align: center;
}
.jcs-ped-meta {
  font-size: 11px;
  color: #9eb0c9;
  display: flex;
  align-items: center;
  gap: 6px;
}
.jcs-xp-bar {
  width: 100%;
  height: 5px;
  border-radius: 999px;
  background: rgba(15, 23, 42, 0.9);
  border: 1px solid rgba(223, 195, 125, 0.25);
  overflow: hidden;
}
.jcs-xp-fill {
  height: 100%;
  background: linear-gradient(90deg, #c8912a, #fde047);
}
.jcs-ai-row {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  font-size: 10.5px;
  color: #9eb0c9;
  margin-top: 2px;
}
.jcs-ai-select {
  background: rgba(10, 15, 28, 0.95);
  border: 1px solid rgba(223, 195, 125, 0.34);
  color: #f8f5ec;
  border-radius: 6px;
  padding: 2px 6px;
  font-size: 10.5px;
  cursor: pointer;
}

.jcs-equip-box {
  padding: 10px;
  display: flex;
  flex-direction: column;
  gap: 7px;
  flex: 1;
  min-height: 0;
}
.jcs-slot-btn {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 8px 9px;
  border-radius: 9px;
  border: 1px solid rgba(148, 163, 184, 0.24);
  background: rgba(10, 16, 28, 0.78);
  color: #f8f5ec;
  cursor: pointer;
  text-align: left;
  width: 100%;
  transition: border-color 0.14s, background 0.14s;
}
.jcs-slot-btn:hover { border-color: rgba(223, 195, 125, 0.7); background: rgba(26, 38, 62, 0.85); }
.jcs-slot-ico {
  width: 34px;
  height: 34px;
  border-radius: 8px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 17px;
  background: rgba(15, 23, 42, 0.9);
  border: 1px solid rgba(223, 195, 125, 0.34);
  flex-shrink: 0;
}
.jcs-slot-meta { flex: 1; min-width: 0; }
.jcs-slot-k { font-size: 9.5px; text-transform: uppercase; letter-spacing: 0.05em; color: #9eb0c9; }
.jcs-slot-name { font-size: 12px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.jcs-slot-stats { font-size: 10px; color: #86efac; margin-top: 1px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.jcs-slot-hint { font-size: 9.5px; color: #9eb0c9; }

/* Center RO Allocator */
.jcs-ro-col {
  padding: 12px 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-height: 0;
}
.jcs-ro-pts {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 9px;
  border-radius: 999px;
  background: rgba(234, 179, 8, 0.16);
  border: 1px solid rgba(250, 204, 21, 0.5);
  color: #fde047;
  font-size: 11px;
  font-weight: 800;
}
.jcs-ro-list {
  display: flex;
  flex-direction: column;
  gap: 7px;
  flex: 1;
  justify-content: center;
}
.jcs-ro-row {
  display: grid;
  grid-template-columns: 78px minmax(110px, 1fr) auto;
  align-items: center;
  gap: 10px;
  padding: 9px 11px;
  border-radius: 10px;
  background: rgba(9, 14, 25, 0.72);
  border: 1px solid rgba(148, 163, 184, 0.2);
}
.jcs-ro-row.rec {
  border-color: rgba(223, 195, 125, 0.56);
  background: linear-gradient(90deg, rgba(223, 195, 125, 0.11), rgba(9, 14, 25, 0.78));
}
.jcs-ro-key {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.jcs-ro-short { font-size: 14px; font-weight: 800; color: #fae3a2; display: flex; align-items: center; gap: 4px; }
.jcs-ro-star {
  font-size: 8.5px;
  font-weight: 800;
  padding: 1px 4px;
  border-radius: 4px;
  background: rgba(250, 204, 21, 0.22);
  border: 1px solid rgba(250, 204, 21, 0.55);
  color: #fef08a;
  white-space: nowrap;
}
.jcs-ro-full { font-size: 10px; color: #9eb0c9; }
.jcs-ro-desc { font-size: 11px; color: #dce6f5; line-height: 1.25; }
.jcs-ro-bp { font-size: 10px; color: #7dd3fc; margin-top: 2px; }
.jcs-ro-ctrl {
  display: flex;
  align-items: center;
  gap: 7px;
}
.jcs-step-btn {
  width: 28px;
  height: 28px;
  border-radius: 7px;
  border: 1px solid rgba(223, 195, 125, 0.45);
  background: rgba(22, 33, 54, 0.92);
  color: #fae3a2;
  font-size: 16px;
  font-weight: 800;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.jcs-step-btn:hover:not(:disabled) { background: rgba(223, 195, 125, 0.25); }
.jcs-step-btn:disabled { opacity: 0.3; cursor: not-allowed; }
.jcs-ro-val {
  min-width: 44px;
  text-align: center;
  font-size: 16px;
  font-weight: 800;
  color: #fff;
}
.jcs-ro-delta { font-size: 11px; color: #4ade80; font-weight: 800; margin-left: 2px; }
.jcs-ro-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-top: 4px;
  border-top: 1px solid rgba(223, 195, 125, 0.18);
}
.jcs-ro-note {
  font-size: 10.5px;
  color: #fde68a;
  background: rgba(234, 179, 8, 0.08);
  border: 1px solid rgba(250, 204, 21, 0.25);
  border-radius: 8px;
  padding: 5px 9px;
}

/* Right Combat Summary */
.jcs-right-col {
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 9px;
  min-height: 0;
  overflow-y: auto;
}
.jcs-big-stats {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 7px;
}
.jcs-stat-tile {
  padding: 8px 10px;
  border-radius: 9px;
  background: rgba(9, 14, 25, 0.78);
  border: 1px solid rgba(148, 163, 184, 0.2);
}
.jcs-stat-k { font-size: 10px; color: #9eb0c9; text-transform: uppercase; letter-spacing: 0.04em; }
.jcs-stat-v { font-size: 18px; font-weight: 800; color: #f8f5ec; margin-top: 1px; display: flex; align-items: baseline; gap: 5px; }
.jcs-delta-pos { color: #4ade80; font-size: 11px; font-weight: 800; }
.jcs-delta-neg { color: #f87171; font-size: 11px; font-weight: 800; }
.jcs-crit-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 7px;
}
.jcs-mini-pill {
  padding: 6px 8px;
  border-radius: 8px;
  background: rgba(15, 23, 42, 0.85);
  border: 1px solid rgba(223, 195, 125, 0.28);
  font-size: 11px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.jcs-drawer-btn {
  width: 100%;
  padding: 7px 10px;
  border-radius: 8px;
  border: 1px solid rgba(223, 195, 125, 0.34);
  background: rgba(20, 31, 52, 0.78);
  color: #fae3a2;
  font-size: 11.5px;
  font-weight: 700;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.jcs-drawer-btn:hover { background: rgba(34, 50, 82, 0.88); }
.jcs-sec-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.jcs-sec-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 4px 7px;
  border-radius: 6px;
  background: rgba(9, 14, 24, 0.6);
  font-size: 11px;
  color: #cbd5e1;
}
.jcs-sec-item strong { color: #f8f5ec; }
.jcs-syn-note {
  font-size: 10.5px;
  line-height: 1.35;
  color: #bae6fd;
  background: rgba(14, 116, 144, 0.16);
  border: 1px solid rgba(56, 189, 248, 0.3);
  border-radius: 8px;
  padding: 7px 9px;
}

/* \u2550\u2550\u2550 TAB 2: CONCEPT B (Skills & \xC1rvore) \u2550\u2550\u2550 */
.jcs-skills-wrap {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 9px;
}
.jcs-loadout-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 7px 11px;
  flex-shrink: 0;
}
.jcs-loadout-slots {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}
.jcs-lo-slot {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 8px;
  border-radius: 8px;
  border: 1px solid rgba(223, 195, 125, 0.5);
  background: rgba(20, 31, 52, 0.9);
  color: #fae3a2;
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
}
.jcs-lo-slot.passive { border-color: rgba(56, 189, 248, 0.6); color: #bae6fd; }
.jcs-lo-slot.empty {
  border-style: dashed;
  border-color: rgba(148, 163, 184, 0.3);
  background: rgba(9, 14, 24, 0.5);
  color: #64748b;
  cursor: default;
}
.jcs-skills-grid {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 82px minmax(360px, 1fr) 365px;
  gap: 10px;
}

/* Tier rail */
.jcs-tier-rail {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 8px 6px;
}
.jcs-tier-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  padding: 10px 4px;
  border-radius: 10px;
  border: 1px solid rgba(148, 163, 184, 0.24);
  background: rgba(10, 16, 28, 0.72);
  color: #9eb0c9;
  cursor: pointer;
  text-align: center;
}
.jcs-tier-btn strong { font-size: 15px; font-family: var(--juno-font-title, Georgia, serif); }
.jcs-tier-btn span { font-size: 9px; font-weight: 700; line-height: 1.15; }
.jcs-tier-btn.active {
  background: linear-gradient(155deg, rgba(223, 195, 125, 0.26), rgba(30, 44, 70, 0.96));
  border-color: #fae3a2;
  color: #fae3a2;
}
.jcs-tier-btn.ready {
  border-color: #fde047;
  color: #fef08a;
  box-shadow: 0 0 12px rgba(250, 204, 21, 0.24);
}
.jcs-tier-btn.locked { opacity: 0.55; cursor: default; }

/* Tree canvas */
.jcs-tree-canvas {
  padding: 12px 14px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
  background:
    linear-gradient(rgba(223, 195, 125, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(223, 195, 125, 0.03) 1px, transparent 1px),
    linear-gradient(160deg, rgba(14, 21, 36, 0.96), rgba(8, 13, 24, 0.98));
  background-size: 28px 28px, 28px 28px, 100% 100%;
}
.jcs-tree-row {
  display: flex;
  flex-direction: column;
  gap: 7px;
}
.jcs-tree-lbl {
  font-size: 10.5px;
  font-weight: 800;
  color: #dfc37d;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  display: flex;
  align-items: center;
  gap: 8px;
}
.jcs-tree-lbl::after {
  content: '';
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, rgba(223, 195, 125, 0.45), transparent);
}
.jcs-node-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 9px;
}
.jcs-connector {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 14px;
  color: rgba(223, 195, 125, 0.65);
  font-size: 11px;
  line-height: 1;
}
.jcs-node {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 8px 10px;
  border-radius: 10px;
  border: 1.5px solid rgba(148, 163, 184, 0.28);
  background: rgba(14, 21, 36, 0.92);
  color: #f8f5ec;
  cursor: pointer;
  text-align: left;
  transition: transform 0.12s, border-color 0.12s, box-shadow 0.12s;
}
.jcs-node:hover { border-color: rgba(223, 195, 125, 0.72); transform: translateY(-1px); }
.jcs-node.selected {
  border-color: #fde047;
  background: linear-gradient(135deg, rgba(223, 195, 125, 0.22), rgba(22, 34, 58, 0.96));
  box-shadow: 0 0 14px rgba(250, 204, 21, 0.26);
}
.jcs-node.locked { opacity: 0.56; }
.jcs-node.ult {
  border-color: rgba(245, 158, 11, 0.65);
  background: linear-gradient(135deg, rgba(180, 83, 9, 0.26), rgba(18, 26, 44, 0.94));
}
.jcs-node-ico {
  width: 38px;
  height: 38px;
  border-radius: 9px;
  background: rgba(8, 13, 24, 0.92);
  border: 1.5px solid rgba(223, 195, 125, 0.4);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 19px;
  flex-shrink: 0;
}
.jcs-node-meta { flex: 1; min-width: 0; }
.jcs-node-name { font-size: 12px; font-weight: 800; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.jcs-node-sub { display: flex; align-items: center; gap: 4px; margin-top: 3px; flex-wrap: wrap; }
.jcs-pill {
  font-size: 9px;
  font-weight: 800;
  padding: 1px 5px;
  border-radius: 999px;
  background: rgba(15, 23, 42, 0.9);
  border: 1px solid rgba(148, 163, 184, 0.3);
  color: #cbd5e1;
}
.jcs-pill.eq { background: rgba(16, 185, 129, 0.22); border-color: rgba(52, 211, 153, 0.6); color: #a7f3d0; }
.jcs-pill.pas { background: rgba(14, 116, 144, 0.28); border-color: rgba(56, 189, 248, 0.55); color: #bae6fd; }
.jcs-pill.ult { background: rgba(180, 83, 9, 0.42); border-color: #fde047; color: #fef08a; }
.jcs-pill.lvl { background: rgba(234, 179, 8, 0.16); border-color: rgba(250, 204, 21, 0.5); color: #fef08a; }

/* Right Skill Inspector */
.jcs-inspector {
  padding: 8px 10px;
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-height: 0;
  overflow-y: auto;
}
.jcs-insp-head {
  display: flex;
  align-items: center;
  gap: 7px;
  padding-bottom: 5px;
  border-bottom: 1px solid rgba(223, 195, 125, 0.24);
}
.jcs-insp-ico {
  width: 34px;
  height: 34px;
  border-radius: 9px;
  background: rgba(8, 13, 24, 0.94);
  border: 1.5px solid #dfc37d;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 17px;
  flex-shrink: 0;
}
.jcs-insp-name { font-family: var(--juno-font-title, Georgia, serif); font-size: 14px; font-weight: 700; color: #fae3a2; }
.jcs-insp-actions {
  display: flex;
  gap: 6px;
}
.jcs-insp-actions button { flex: 1; padding: 5px 8px; font-size: 10.5px; }
.jcs-scale-card {
  padding: 5px 8px;
  border-radius: 9px;
  background: rgba(9, 14, 25, 0.82);
  border: 1px solid rgba(223, 195, 125, 0.28);
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: 10px;
}
.jcs-scale-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}
.jcs-scale-row strong { color: #fde047; }
.jcs-insp-desc { font-size: 10.5px; line-height: 1.25; color: #dce6f5; margin: 0; }
.jcs-insp-lvls {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.jcs-insp-lvl {
  font-size: 9.5px;
  padding: 2px 6px;
  border-radius: 6px;
  background: rgba(9, 14, 24, 0.65);
  border: 1px solid rgba(148, 163, 184, 0.16);
  color: #9eb0c9;
  display: flex;
  gap: 6px;
}
.jcs-insp-lvl.cur {
  border-color: rgba(250, 204, 21, 0.72);
  background: rgba(164, 114, 24, 0.24);
  color: #fff8e6;
  font-weight: 700;
}
.jcs-preview-mount {
  min-height: 175px;
  border-radius: 10px;
  overflow: hidden;
  border: 1px solid rgba(223, 195, 125, 0.25);
  background: rgba(7, 11, 20, 0.85);
}
.jcs-preview-mount .jsp-root {
  padding: 6px 7px;
  gap: 5px;
  border: none;
  border-radius: 0;
  background: transparent;
  box-shadow: none;
}
.jcs-preview-mount .jsp-header { display: none; }
.jcs-preview-mount .jsp-canvas-wrap {
  aspect-ratio: auto;
  min-height: 122px;
  height: 126px;
  max-height: 132px;
}
.jcs-preview-mount .jsp-controls { padding: 4px 6px; gap: 4px; }
.jcs-preview-mount .jsp-btn {
  min-inline-size: 38px;
  min-block-size: 24px;
  padding: 2px 7px;
  font-size: 10px;
}

/* \u2550\u2550\u2550 TAB 3: CARTAS \u2550\u2550\u2550 */
.jcs-cards-wrap {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 11px;
  overflow-y: auto;
}
.jcs-card-slots {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}
.jcs-card-slot {
  padding: 11px;
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  border-radius: 12px;
  border: 1.5px solid rgba(223, 195, 125, 0.3);
  background: rgba(11, 17, 30, 0.88);
}
.jcs-card-slot.active {
  border-color: #fde047;
  box-shadow: 0 0 14px rgba(250, 204, 21, 0.24);
}
.jcs-card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
  gap: 10px;
}
.jcs-inv-card {
  padding: 11px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

/* Modals (Equipment Picker / Evolution / Confirm Discard) */
.jcs-modal-backdrop {
  position: absolute;
  inset: 0;
  z-index: 20;
  background: rgba(5, 8, 16, 0.78);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
}
.jcs-modal {
  width: min(680px, 100%);
  max-height: calc(100% - 20px);
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 15px 16px;
  border-radius: 14px;
  background: linear-gradient(160deg, rgba(22, 33, 54, 0.99), rgba(10, 15, 27, 0.99));
  border: 1.5px solid rgba(223, 195, 125, 0.72);
  box-shadow: 0 22px 52px rgba(0, 0, 0, 0.78);
  overflow-y: auto;
}
.jcs-picker-list {
  display: flex;
  flex-direction: column;
  gap: 7px;
  overflow-y: auto;
  max-height: 360px;
}
.jcs-picker-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 9px 11px;
  border-radius: 10px;
  border: 1px solid rgba(148, 163, 184, 0.25);
  background: rgba(9, 14, 24, 0.85);
}
.jcs-evo-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}
.jcs-evo-card {
  padding: 13px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.jcs-evo-card img {
  height: 78px;
  object-fit: contain;
  align-self: center;
  filter: drop-shadow(0 6px 12px rgba(0, 0, 0, 0.6));
}

/* \u2500\u2500 MOBILE & TOUCH ADAPTATIONS \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.jcs-shell {
  height: var(--app-h, 100dvh);
}
.jcs-scroll,
.jcs-roster-strip,
.jcs-tablist {
  -webkit-overflow-scrolling: touch;
  overscroll-behavior: contain;
}

/* Touch targets */
html.is-touch .jcs-back-btn,
html.is-touch .jcs-tab-btn,
html.is-touch .jcs-action-btn,
html.is-touch .jcs-pill-btn,
html.is-touch .jcs-nav-arrow {
  min-height: 44px;
}
html.is-touch .jcs-nav-arrow {
  min-width: 44px;
}
html.is-touch .jcs-step-btn {
  min-width: 38px;
  min-height: 38px;
  font-size: 16px;
}
html.is-touch .jcs-clear-btn,
html.is-touch .jcs-mini-icon-btn {
  min-width: 34px;
  min-height: 34px;
  position: relative;
}
html.is-touch .jcs-clear-btn::after,
html.is-touch .jcs-mini-icon-btn::after {
  content: "";
  position: absolute;
  inset: -6px;
}
html.is-touch .jcs-ro-actions .jcs-action-btn {
  min-height: 44px;
}
html.is-touch .jcs-sk-actions .jcs-action-btn {
  min-height: 40px;
}
html.is-touch .jcs-toast {
  max-width: calc(100vw - 24px);
  white-space: normal;
  text-align: center;
}

@media (pointer: coarse) {
  .jcs-back-btn,
  .jcs-tab-btn,
  .jcs-action-btn,
  .jcs-pill-btn,
  .jcs-nav-arrow {
    min-height: 44px;
  }
  .jcs-nav-arrow { min-width: 44px; }
  .jcs-step-btn {
    min-width: 38px;
    min-height: 38px;
    font-size: 16px;
  }
  .jcs-ro-actions .jcs-action-btn { min-height: 44px; }
  .jcs-sk-actions .jcs-action-btn { min-height: 40px; }
}

/* Compact Landscape Phones (740x360, 844x390, 915x412) \u2014 Side-by-side 3-strip layout */
html.is-short .jcs-shell {
  height: var(--app-h, 100dvh);
  overflow: hidden;
  padding: max(4px, env(safe-area-inset-top, 0px)) max(8px, env(safe-area-inset-right, 0px)) max(4px, env(safe-area-inset-bottom, 0px)) max(8px, env(safe-area-inset-left, 0px));
  gap: 5px;
}
html.is-short .jcs-header {
  padding: 4px 8px;
  gap: 8px;
  flex-wrap: nowrap;
}
html.is-short .jcs-sprite-pedestal {
  width: 36px;
  height: 36px;
}
html.is-short .jcs-sprite-pedestal img {
  width: 32px;
  height: 32px;
}
html.is-short .jcs-hero-name {
  font-size: 14.5px;
}
html.is-short .jcs-xp-wrap,
html.is-short .jcs-head-stats {
  display: none;
}
html.is-short .jcs-gold-pill {
  padding: 4px 8px;
  font-size: 11px;
}
html.is-short .jcs-back-btn {
  min-height: 44px;
  height: 44px;
  padding: 0 11px;
  font-size: 11.5px;
}
html.is-short .jcs-body {
  grid-template-columns: 72px minmax(0, 1fr) 232px;
  grid-template-rows: minmax(0, 1fr);
  gap: 6px;
  min-height: 0;
  overflow: hidden;
}
html.is-short .jcs-rail {
  padding: 5px 4px;
  overflow-y: auto;
  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;
}
html.is-short .jcs-tablist {
  flex-direction: column;
  overflow-x: visible;
  gap: 4px;
}
html.is-short .jcs-tab-btn {
  min-width: 0;
  min-height: 44px;
  padding: 5px 3px;
  gap: 2px;
  font-size: 10.5px;
}
html.is-short .jcs-tab-btn[aria-selected="true"]::before {
  inset: 6px auto 6px 2px;
  border-inline-start: 3px solid #fde047;
  border-block-end: none;
}
html.is-short .jcs-tab-ico {
  font-size: 15px;
}
html.is-short .jcs-col-center {
  min-height: 0;
}
html.is-short .jcs-right-col {
  grid-column: auto;
  min-height: 0;
}
html.is-short .jcs-center-head {
  padding: 5px 10px;
}
html.is-short .jcs-center-title {
  font-size: 13.5px;
}
html.is-short .jcs-center-scroll {
  padding: 7px 9px;
  gap: 7px;
}
html.is-short .jcs-right-inner {
  padding: 6px 8px;
  gap: 5px;
}
html.is-short .jcs-derived-grid {
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 4px;
}
html.is-short .jcs-derived-cell {
  padding: 4px 5px;
}
html.is-short .jcs-ro-row {
  padding: 3px 5px;
  gap: 4px;
}
html.is-short .jcs-ro-name {
  display: none;
}
html.is-short .jcs-ro-val {
  min-width: 34px;
  font-size: 11.5px;
}
html.is-short .jcs-ov-hero {
  grid-template-columns: 96px minmax(0, 1fr);
  gap: 9px;
  padding: 7px 9px;
}
html.is-short .jcs-ov-dashboard,
html.is-short .jcs-slots-grid-3,
html.is-short .jcs-cards-grid,
html.is-short .jcs-evo-grid,
html.is-short .jcs-skill-bar-strip {
  grid-template-columns: 1fr;
}
html.is-short .jcs-skill-grid {
  grid-template-columns: 1fr;
}
html.is-short .jcs-preview-stage {
  min-height: 180px;
}
html.is-short .jcs-footer {
  padding: 3px 8px;
  gap: 6px;
}
html.is-short .jcs-nav-arrow {
  width: 44px;
  height: 44px;
}
html.is-short .jcs-roster-chip {
  padding: 3px 9px 3px 5px;
  min-height: 40px;
}
html.is-short .jcs-roster-chip img {
  width: 26px;
  height: 26px;
}
html.is-short .jcs-roster-sub {
  display: none;
}
html.is-short .jcs-toast {
  top: 52px;
  max-width: calc(100vw - 24px);
  white-space: normal;
  text-align: center;
}

@media (max-height: 500px) {
  .jcs-shell {
    height: var(--app-h, 100dvh);
    overflow: hidden;
    padding: max(4px, env(safe-area-inset-top, 0px)) max(8px, env(safe-area-inset-right, 0px)) max(4px, env(safe-area-inset-bottom, 0px)) max(8px, env(safe-area-inset-left, 0px));
    gap: 5px;
  }
  .jcs-header { padding: 4px 8px; gap: 8px; flex-wrap: nowrap; }
  .jcs-sprite-pedestal { width: 36px; height: 36px; }
  .jcs-sprite-pedestal img { width: 32px; height: 32px; }
  .jcs-hero-name { font-size: 14.5px; }
  .jcs-xp-wrap, .jcs-head-stats { display: none; }
  .jcs-body {
    grid-template-columns: 72px minmax(0, 1fr) 232px;
    grid-template-rows: minmax(0, 1fr);
    gap: 6px;
    min-height: 0;
    overflow: hidden;
  }
  .jcs-rail {
    padding: 5px 4px;
    overflow-y: auto;
    overscroll-behavior: contain;
    -webkit-overflow-scrolling: touch;
  }
  .jcs-tablist { flex-direction: column; overflow-x: visible; gap: 4px; }
  .jcs-tab-btn { min-width: 0; min-height: 44px; padding: 5px 3px; gap: 2px; font-size: 10.5px; }
  .jcs-tab-btn[aria-selected="true"]::before {
    inset: 6px auto 6px 2px;
    border-inline-start: 3px solid #fde047;
    border-block-end: none;
  }
  .jcs-tab-ico { font-size: 15px; }
  .jcs-col-center { min-height: 0; }
  .jcs-right-col { grid-column: auto; min-height: 0; }
  .jcs-center-head { padding: 5px 10px; }
  .jcs-center-scroll { padding: 7px 9px; gap: 7px; }
  .jcs-right-inner { padding: 6px 8px; gap: 5px; }
  .jcs-ro-name { display: none; }
  .jcs-ro-val { min-width: 34px; font-size: 11.5px; }
  .jcs-ov-hero { grid-template-columns: 96px minmax(0, 1fr); gap: 9px; padding: 7px 9px; }
  .jcs-ov-dashboard,
  .jcs-slots-grid-3,
  .jcs-cards-grid,
  .jcs-evo-grid,
  .jcs-skill-bar-strip,
  .jcs-skill-grid {
    grid-template-columns: 1fr;
  }
  .jcs-footer { padding: 3px 8px; gap: 6px; }
  .jcs-roster-chip { padding: 3px 9px 3px 5px; min-height: 40px; }
  .jcs-roster-chip img { width: 26px; height: 26px; }
  .jcs-roster-sub { display: none; }
}

@media (orientation: portrait) {
  .jcs-shell {
    height: var(--app-h, 100dvh);
    overflow-y: auto;
    overscroll-behavior: contain;
    -webkit-overflow-scrolling: touch;
    padding: max(8px, env(safe-area-inset-top, 0px)) max(8px, env(safe-area-inset-right, 0px)) max(10px, env(safe-area-inset-bottom, 0px)) max(8px, env(safe-area-inset-left, 0px));
  }
  .jcs-header { flex-wrap: wrap; }
  .jcs-head-stats { display: none; }
}
`;function wp(){if(typeof document>"u"||(Tt(),document.getElementById(wd)))return;let s=document.createElement("style");s.id=wd,s.textContent=vp,document.head.appendChild(s)}function wo(s){let e=[];for(let t of yp){let a=s[t.key];typeof a=="number"&&a!==0&&e.push(`${t.prefix??""}${Math.abs(a)}${t.suffix??""} ${t.label}`)}return e.join(" \u2022 ")||"Sem b\xF4nus"}function Ed(s){return s.statType?s.statType:s.arcShot&&s.element==="wind"?"rangedAtk":s.element==="physical"?"atk":"matk"}function Sp(s){switch(Ed(s)){case"atk":return{label:"\u2694 ATK (FOR)",formula:"40% do ATK \u2212 35% DEF alvo"};case"rangedAtk":return{label:"\u{1F3F9} DIST (DES)",formula:"40% de DIST \u2212 35% DEF alvo"};case"hybrid":return{label:"\u2726 H\xEDbrido (ATK+MATK)",formula:"70% maior + 30% menor (40%)"};case"adaptive":return{label:"\u2726 Adaptativo",formula:"40% do maior ATK/MATK/DIST"};default:return{label:"\u2726 MATK (INT)",formula:"40% do MATK \u2212 35% DEFM alvo"}}}function kp(s,e,t){if(!t.dmg||t.dmg<=0)return null;let a=Ed(e),n=s.matk;a==="atk"?n=s.atk:a==="rangedAtk"?n=s.rangedAtk:a==="adaptive"?n=Math.max(s.atk,s.matk,s.rangedAtk):a==="hybrid"&&(n=Math.round(Math.max(s.atk,s.matk)*.7+Math.min(s.atk,s.matk)*.3));let i=Math.max(8,t.dmg+Math.round(n*.4)),r=e.element!=="physical"?1+(s.elemDmgPct??0)/100:1;return Math.max(6,Math.round(i*r))}function Tp(s,e){if(!e.heal||e.heal<=0)return null;let t=Math.floor((s.matk??0)*.2),a=1+(s.healBonusPct??0)/100;return Math.max(1,Math.round((e.heal+t)*a))}function Mp(s,e){switch(s){case"str":return"+1 FOR \u2192 +2 ATK, +1 HP, +1% Colis\xE3o";case"agi":return`Pr\xF3x. +1 Vel em +${3-e%3} AGI`;case"vit":return`+1 VIT \u2192 +3 HP, +1 DEF (DEFM em +${2-e%2})`;case"int":return"+1 INT \u2192 +2 MATK, +1 DEFM, +1% Cura/Elem";case"dex":{let t=2-e%2,a=4-e%4;return`+1% Cr\xEDtico em +${t} DES \u2022 +1 Vel em +${a}`}case"luk":return`+1 SOR \u2192 +1% Cr\xEDtico/F\xFAria (+ATK/MATK em +${3-e%3})`}}var So=class{constructor(e){S(this,"cb");S(this,"el",null);S(this,"engine",null);S(this,"heroId","h1");S(this,"tab","attrs");S(this,"draftRoStats",null);S(this,"detailsExpanded",!1);S(this,"selectedSkillId",null);S(this,"selectedCardSlot",0);S(this,"openEquipPickerSlot",null);S(this,"evoModalOpen",!1);S(this,"pendingLeaveAction",null);S(this,"previewWidget",null);S(this,"tooltipCleanups",[]);S(this,"escBound",!1);S(this,"handleKeyDown",e=>{!this.el||this.el.classList.contains("hidden")||e.key==="Escape"&&(this.pendingLeaveAction?(this.pendingLeaveAction=null,this.render()):this.openEquipPickerSlot?(this.openEquipPickerSlot=null,this.render()):this.evoModalOpen?(this.evoModalOpen=!1,this.render()):this.requestLeave(()=>{this.hide(),this.cb.onBackToSquad()}))});this.cb=e}show(e,t){wp(),this.engine=e;let a=Object.keys(e.save.heroes);this.heroId=t&&e.save.heroes[t]?t:a[0]??"h1",this.draftRoStats={...e.save.heroes[this.heroId]?.roStats??Bt(this.heroId)},this.openEquipPickerSlot=null,this.evoModalOpen=!1,this.pendingLeaveAction=null,this.selectedSkillId=null,this.el||(this.el=document.createElement("div"),this.el.id=Bs,document.body.appendChild(this.el)),this.el.classList.remove("hidden"),this.escBound||(this.escBound=!0,window.addEventListener("keydown",this.handleKeyDown)),this.render()}hide(){this.clearTooltips(),ct(),this.previewWidget&&(this.previewWidget.destroy(),this.previewWidget=null),this.el&&this.el.classList.add("hidden"),this.openEquipPickerSlot=null,this.evoModalOpen=!1,this.pendingLeaveAction=null}hasUnsavedDraft(){if(!this.engine||!this.draftRoStats)return!1;let e=this.engine.save.heroes[this.heroId]?.roStats??Bt(this.heroId);return Ia.some(t=>(this.draftRoStats[t]??0)!==(e[t]??0))}getDraftPointsRemaining(e){let t=e.roStats??Bt(this.heroId),a=this.draftRoStats??t,n=0;for(let i of Ia)n+=(a[i]??0)-(t[i]??0);return(e.statPoints??0)-n}requestLeave(e){if(this.hasUnsavedDraft()){this.pendingLeaveAction=e,this.render();return}e()}getSpawnBaseForHero(e,t){let a=e.state.stage.spawns.find(n=>n.id===t&&n.team==="hero");return a||(ln[t]??{maxHp:100,maxPa:3,maxPm:3,spd:13,jump:1})}clearTooltips(){for(let e of this.tooltipCleanups)e();this.tooltipCleanups=[]}registerTooltip(e,t){this.tooltipCleanups.push(gi(e,t,250))}getClassSkillLists(e,t){let a=bt[e]??"swordsman",n=Ze[a],i=Ze[t.classId??a]??n,r=[...n.skills,...n.passiveId?[n.passiveId]:[]],o=i.id!==n.id?[...i.skills,...i.passiveId?[i.passiveId]:[]]:[],l=i.ultimateId,d=[...r,...o,...l?[l]:[]];return{baseClass:n,curClass:i,baseSkills:r,evoSkills:o,ultimateId:l,allSelectable:d}}render(){if(!this.el||!this.engine)return;this.clearTooltips(),ct(),this.previewWidget&&(this.previewWidget.destroy(),this.previewWidget=null);let e=this.engine,t=e.save.heroes[this.heroId];if(!t)return;this.draftRoStats||(this.draftRoStats={...t.roStats??Bt(this.heroId)});let a=this.getSpawnBaseForHero(e,this.heroId),n=_t(this.heroId,t,a,e.save.ownedEquipment),i={...t,roStats:this.draftRoStats},r=_t(this.heroId,i,a,e.save.ownedEquipment),o=Ze[t.classId??bt[this.heroId]],l=e.canEvolve(this.heroId),d=document.createElement("div");d.className="jcs-frame";let c=this.buildHeader(e,t);d.appendChild(c);let p=document.createElement("div");p.className="jcs-body",this.tab==="attrs"?p.appendChild(this.buildAttrsEquipTab(e,t,o,n,r,l)):this.tab==="skills"?p.appendChild(this.buildSkillsTreeTab(e,t,o,n)):p.appendChild(this.buildCardsTab(e,t,n)),d.appendChild(p),this.openEquipPickerSlot&&d.appendChild(this.buildEquipPickerModal(e,t,o,this.openEquipPickerSlot,n,a)),this.evoModalOpen&&d.appendChild(this.buildEvolutionModal(e,t,o)),this.pendingLeaveAction&&d.appendChild(this.buildUnsavedModal()),this.el.textContent="",this.el.appendChild(d)}buildHeader(e,t){let a=document.createElement("div");a.className="jcs-header";let n=document.createElement("div");n.className="jcs-hdr-left";let i=document.createElement("button");i.type="button",i.className="juno-btn-glass jcs-back-btn",i.textContent="\u2190 Esquadr\xE3o",i.onclick=()=>{this.cb.onPlaySfx?.("undo"),this.requestLeave(()=>{this.hide(),this.cb.onBackToSquad()})},n.appendChild(i);let r=document.createElement("div");r.className="jcs-hero-strip";for(let c of Object.keys(e.save.heroes)){let p=e.save.heroes[c],m=Ze[p.classId??bt[c]],u=document.createElement("button");u.type="button",u.className=`jcs-hero-chip ${c===this.heroId?"active":""}`;let h=Lt[m.portrait]??"";u.innerHTML=`${h?`<img src="${W(h)}" alt="" />`:""}<span>${W(m.shortName)}</span>`,u.onclick=()=>{c!==this.heroId&&(this.cb.onPlaySfx?.("click"),this.requestLeave(()=>{this.heroId=c,this.draftRoStats={...e.save.heroes[c].roStats??Bt(c)},this.selectedSkillId=null,this.openEquipPickerSlot=null,this.evoModalOpen=!1,this.render()}))},r.appendChild(u)}n.appendChild(r);let o=document.createElement("div");o.className="jcs-tabs";let l=(t.equippedCards??[]).filter(Boolean).length,d=[{id:"attrs",label:"Atributos & Equip"},{id:"skills",label:`Skills & \xC1rvore${t.skillPoints>0?` (${t.skillPoints})`:""}`},{id:"cards",label:`Cartas (${l}/3)`}];for(let c of d){let p=document.createElement("button");p.type="button",p.className=`jcs-tab ${this.tab===c.id?"active":""}`,p.textContent=c.label,p.onclick=()=>{this.tab!==c.id&&(this.cb.onPlaySfx?.("click"),this.tab=c.id,this.render())},o.appendChild(p)}return a.append(n,o),a}buildAttrsEquipTab(e,t,a,n,i,r){let o=document.createElement("div");o.className="jcs-attrs-grid";let l=document.createElement("div");l.className="jcs-left-col";let d=document.createElement("div");d.className="jcs-card jcs-pedestal";let c=hn[a.sprite]??Lt[a.portrait]??"",p=On(t.level),m=Math.min(100,Math.round((t.xp??0)/Math.max(1,p)*100));d.innerHTML=`
      <div class="jcs-pedestal-stage">
        <div class="jcs-pedestal-ring"></div>
        ${c?`<img src="${W(c)}" alt="${W(a.name)}" />`:""}
      </div>
      <div class="jcs-ped-name">${W(a.name)}</div>
      <div class="jcs-ped-meta">
        <span>Nv ${t.level}</span>
        <span>\u2022</span>
        <span>${W(a.role)}</span>
      </div>
      <div class="jcs-xp-bar" title="XP ${t.xp}/${p}"><div class="jcs-xp-fill" style="width:${m}%"></div></div>
      <div class="jcs-ai-row">
        <span>Postura IA</span>
        <select class="jcs-ai-select" aria-label="Postura IA">
          ${["guardian","tactical","aggressive","support"].map(Q=>`<option value="${Q}" ${t.aiRole===Q?"selected":""}>${Td[Q]}</option>`).join("")}
        </select>
      </div>
    `;let u=d.querySelector(".jcs-ai-select");if(u.onchange=()=>{e.setAIRole(this.heroId,u.value),this.cb.onPlaySfx?.("click"),this.cb.onDataChanged(),this.cb.onToast?.(`IA de ${a.shortName}: ${Td[u.value]}`)},r||a.tier>=2){let Q=document.createElement("button");Q.type="button",Q.className="jcs-evo-pill",Q.style.cssText="width:100%;margin-top:2px;padding:5px 8px;",Q.textContent=a.tier===1?"\u2726 Evoluir!":"\u21C4 Ramos",Q.onclick=()=>{this.cb.onPlaySfx?.("click"),this.evoModalOpen=!0,this.render()},d.appendChild(Q)}l.appendChild(d);let h=document.createElement("div");h.className="jcs-card jcs-equip-box";let b=document.createElement("div");b.className="jcs-sec-title",b.innerHTML=`<span>Equipamento</span><span style="font-size:10px;color:#9eb0c9">${_i(a.id)?"Dual Wield":"1 Arma"}</span>`,h.appendChild(b);let f=wt(t.equipped?.mainHand,e.save.ownedEquipment),g=wt(t.equipped?.offHand,e.save.ownedEquipment),v=f?.def.kind==="weapon1h"&&g?.def.kind==="weapon1h";for(let Q of Sd){let re=wt(t.equipped?.[Q],e.save.ownedEquipment),fe=Q==="offHand"&&f?.def.kind==="weapon2h",_=document.createElement("button");if(_.type="button",_.className="jcs-slot-btn",re){_.style.borderColor=`${At[re.rarity]}88`;let ce=Ca(re.def.id,re.rarity),de=Q==="offHand"&&v?" (50%)":"";_.innerHTML=`
          <span class="jcs-slot-ico" style="border-color:${At[re.rarity]}">${W(re.def.icon)}</span>
          <span class="jcs-slot-meta">
            <div class="jcs-slot-k">${As[Q]}${de}</div>
            <div class="jcs-slot-name" style="color:${At[re.rarity]}">${W(re.def.name)}</div>
            <div class="jcs-slot-stats">${W(wo(ce))}</div>
          </span>
        `}else _.innerHTML=`
          <span class="jcs-slot-ico" style="opacity:0.48">${kd[Q]}</span>
          <span class="jcs-slot-meta">
            <div class="jcs-slot-k">${As[Q]}</div>
            <div class="jcs-slot-name" style="color:#64748b">${fe?"Ocupada (Arma 2M)":"Vazio"}</div>
            <div class="jcs-slot-hint">${fe?"Troque a arma 2M para liberar":"Clique para equipar"}</div>
          </span>
        `;_.onclick=()=>{this.cb.onPlaySfx?.("click"),this.openEquipPickerSlot=Q,this.render()},h.appendChild(_)}l.appendChild(h),o.appendChild(l);let k=document.createElement("div");k.className="jcs-card jcs-ro-col";let T=Bt(this.heroId),I=t.roStats??T,H=this.draftRoStats??I,C=this.getDraftPointsRemaining(t),y=this.hasUnsavedDraft(),$=document.createElement("div");$.className="jcs-sec-title",$.innerHTML=`
      <span>Atributos (Sistema RO)</span>
      <span class="jcs-ro-pts">\u2726 ${C} ${C===1?"ponto":"pontos"}</span>
    `,k.appendChild($);let D=document.createElement("div");D.className="jcs-ro-list";for(let Q of Ia){let re=fr[Q],fe=a.recommendedStats.includes(Q),_=H[Q]??T[Q],ce=_-(I[Q]??T[Q]),de=document.createElement("div");de.className=`jcs-ro-row ${fe?"rec":""}`,de.innerHTML=`
        <div class="jcs-ro-key">
          <div class="jcs-ro-short">${re.short}${fe?'<span class="jcs-ro-star">\u2605 Ideal</span>':""}</div>
          <div class="jcs-ro-full">${re.label}</div>
        </div>
        <div>
          <div class="jcs-ro-desc">${bp[Q]}</div>
          <div class="jcs-ro-bp">${Mp(Q,_)}</div>
        </div>
        <div class="jcs-ro-ctrl">
          <button type="button" class="jcs-step-btn" data-op="-" ${_<=T[Q]?"disabled":""}>\u2212</button>
          <div class="jcs-ro-val">${_}${ce>0?`<span class="jcs-ro-delta">+${ce}</span>`:ce<0?`<span class="jcs-delta-neg">${ce}</span>`:""}</div>
          <button type="button" class="jcs-step-btn" data-op="+" ${C<=0?"disabled":""}>+</button>
        </div>
      `,de.querySelector('[data-op="-"]').onclick=()=>{!this.draftRoStats||this.draftRoStats[Q]<=T[Q]||(this.draftRoStats[Q]--,this.cb.onPlaySfx?.("click"),this.render())},de.querySelector('[data-op="+"]').onclick=()=>{!this.draftRoStats||this.getDraftPointsRemaining(t)<=0||(this.draftRoStats[Q]++,this.cb.onPlaySfx?.("click"),this.render())},D.appendChild(de)}k.appendChild(D);let j=document.createElement("div");j.className="jcs-ro-note",j.textContent="\u2605 Dica: SOR aumenta a chance de Cr\xEDtico (+50% dano) em TODAS as skills ofensivas (f\xEDsicas e m\xE1gicas)!",k.appendChild(j);let B=document.createElement("div");B.className="jcs-ro-actions";let P=document.createElement("div");P.style.cssText="display:flex;gap:6px";let L=document.createElement("button");L.type="button",L.className="juno-btn-glass",L.style.cssText="padding:6px 11px;font-size:11.5px",L.textContent="Desfazer",L.disabled=!y,L.onclick=()=>{this.draftRoStats={...I},this.cb.onPlaySfx?.("undo"),this.render()};let F=document.createElement("button");F.type="button",F.className="juno-btn-glass",F.style.cssText="padding:6px 11px;font-size:11.5px",F.textContent="Resetar Base",F.onclick=()=>{this.draftRoStats={...T},this.cb.onPlaySfx?.("undo"),this.render()},P.append(L,F);let z=document.createElement("button");z.type="button",z.className="juno-btn-gold",z.style.cssText="padding:7px 18px;font-size:12px",z.textContent="\u2713 Confirmar Pontos",z.disabled=!y,z.onclick=()=>{if(!this.draftRoStats)return;let Q=e.applyHeroRoStats(this.heroId,this.draftRoStats);Q.ok?(this.cb.onPlaySfx?.("levelup"),this.cb.onDataChanged(),this.cb.onToast?.("Atributos salvos!"),this.draftRoStats={...e.save.heroes[this.heroId].roStats},this.render()):Q.reason&&this.cb.onToast?.(Q.reason)},B.append(P,z),k.appendChild(B),o.appendChild(k);let Y=document.createElement("div");Y.className="jcs-card jcs-right-col juno-scroll";let te=document.createElement("div");te.className="jcs-sec-title",te.textContent="Resumo de Combate",Y.appendChild(te);let V=Q=>{let re=i[Q]-n[Q];return re===0?"":re>0?`<span class="jcs-delta-pos">+${re}</span>`:`<span class="jcs-delta-neg">${re}</span>`},le=document.createElement("div");le.className="jcs-big-stats",le.innerHTML=`
      <div class="jcs-stat-tile"><div class="jcs-stat-k">HP M\xE1x</div><div class="jcs-stat-v">${i.maxHp}${V("maxHp")}</div></div>
      <div class="jcs-stat-tile"><div class="jcs-stat-k">ATK Melee</div><div class="jcs-stat-v">${i.atk}${V("atk")}</div></div>
      <div class="jcs-stat-tile"><div class="jcs-stat-k">MATK Mag</div><div class="jcs-stat-v">${i.matk}${V("matk")}</div></div>
      <div class="jcs-stat-tile"><div class="jcs-stat-k">DIST Arco</div><div class="jcs-stat-v">${i.rangedAtk}${V("rangedAtk")}</div></div>
      <div class="jcs-stat-tile"><div class="jcs-stat-k">DEF / DEFM</div><div class="jcs-stat-v">${i.def}/${i.mdef}${V("def")}</div></div>
      <div class="jcs-stat-tile"><div class="jcs-stat-k">Vel \u2022 PM</div><div class="jcs-stat-v">${i.spd} \u2022 ${i.maxPm}${V("spd")}</div></div>
    `,Y.appendChild(le);let ae=document.createElement("div");if(ae.className="jcs-crit-row",ae.innerHTML=`
      <div class="jcs-mini-pill"><span>\u2605 Cr\xEDtico</span><strong style="color:#fde047">${i.critPct}%</strong></div>
      <div class="jcs-mini-pill"><span>\u21B7 Esquiva</span><strong style="color:#7dd3fc">${i.evasionPct}%</strong></div>
    `,Y.appendChild(ae),a.statSynergyNote){let Q=document.createElement("div");Q.className="jcs-syn-note",Q.textContent=`\u2726 ${a.statSynergyNote}`,Y.appendChild(Q)}let he=document.createElement("button");if(he.type="button",he.className="jcs-drawer-btn",he.innerHTML=`<span>Detalhes Avan\xE7ados</span><span>${this.detailsExpanded?"\u25BE":"\u25B8"}</span>`,he.onclick=()=>{this.cb.onPlaySfx?.("click"),this.detailsExpanded=!this.detailsExpanded,this.render()},Y.appendChild(he),this.detailsExpanded){let Q=document.createElement("div");Q.className="jcs-sec-list";for(let re of xp){let fe=i[re.key],_=i[re.key]-n[re.key],ce=document.createElement("div");ce.className="jcs-sec-item";let de=_!==0?` <span class="${_>0?"jcs-delta-pos":"jcs-delta-neg"}">(${_>0?"+":""}${_})</span>`:"";ce.innerHTML=`<span>${re.label}</span><strong>${re.prefix??""}${fe}${re.suffix??""}${de}</strong>`,Q.appendChild(ce)}Y.appendChild(Q)}return o.appendChild(Y),o}buildSkillsTreeTab(e,t,a,n){let i=document.createElement("div");i.className="jcs-skills-wrap";let{baseClass:r,baseSkills:o,evoSkills:l,ultimateId:d,allSelectable:c}=this.getClassSkillLists(this.heroId,t);(!this.selectedSkillId||!c.includes(this.selectedSkillId))&&(this.selectedSkillId=c[0]??null);let p=document.createElement("div");p.className="jcs-card jcs-loadout-bar";let m=t.equippedSkills??[],u=m.filter(z=>Ce[z]?.isPassive).length,h=document.createElement("div");h.className="jcs-loadout-slots";let b=document.createElement("span");b.style.cssText="font-size:11.5px;font-weight:800;color:#fae3a2;margin-right:4px",b.textContent=`${m.length}/${xt} Slots Equipados`,h.appendChild(b);for(let z=0;z<xt;z++){let Y=m[z],te=Y?e.getSkillDef(Y)??Ce[Y]:null,V=document.createElement("button");V.type="button",V.className=`jcs-lo-slot ${te?te.isPassive?"passive":"":"empty"}`,te?(V.textContent=`${te.icon} ${te.name} \xD7`,V.title="Clique para desequipar",V.onclick=()=>{e.unequipHeroSkill(this.heroId,Y),this.cb.onPlaySfx?.("undo"),this.cb.onDataChanged(),this.render()}):(V.textContent="+ Slot livre",V.disabled=!0),h.appendChild(V)}let f=document.createElement("div");f.className="jcs-ro-pts",f.textContent=`\u2726 ${t.skillPoints} ${t.skillPoints===1?"Ponto":"Pontos"} \u2022 Passiva ${u}/${zt}`,p.append(h,f),i.appendChild(p);let g=document.createElement("div");g.className="jcs-skills-grid";let v=document.createElement("div");v.className="jcs-card jcs-tier-rail";let k=e.canEvolve(this.heroId),T=document.createElement("button");T.type="button",T.className=`jcs-tier-btn ${a.tier===1?"active":""}`,T.innerHTML=`<strong>1\xAA</strong><span>${W(r.shortName)}</span>`,T.onclick=()=>{o[0]&&(this.selectedSkillId=o[0],this.render())};let I=document.createElement("button");I.type="button",I.className=`jcs-tier-btn ${a.tier===2?"active":k?"ready":""}`,I.innerHTML=`<strong>2\xAA</strong><span>${a.tier===2?W(a.shortName):k?"Evoluir!":`Nv ${6}`}</span>`,I.onclick=()=>{a.tier===2&&l[0]?(this.selectedSkillId=l[0],this.render()):(this.evoModalOpen=!0,this.render())};let H=document.createElement("div");H.className="jcs-tier-btn locked",H.innerHTML="<strong>3\xAA</strong><span>Em Breve \u{1F512}</span>",v.append(T,I,H),g.appendChild(v);let C=document.createElement("div");C.className="jcs-card jcs-tree-canvas juno-scroll";let y=(z,Y=!1)=>{let te=e.getSkillDef(z)??Ce[z];if(!te)return null;let V=Y?a.tier>=2?1:0:t.skills[z]??0,le=!Y&&m.includes(z),ae=document.createElement("button");ae.type="button",ae.className=`jcs-node ${this.selectedSkillId===z?"selected":""} ${V===0?"locked":""} ${Y?"ult":""}`;let he=vo[te.element]??vo.physical,Q=[];return Y?Q.push('<span class="jcs-pill ult">Suprema</span>'):te.isPassive?Q.push('<span class="jcs-pill pas">Passiva</span>'):Q.push('<span class="jcs-pill">Ativa</span>'),Q.push(`<span class="jcs-pill lvl">${Y?"100% F\xFAria":`Lv ${V}/${dn}`}</span>`),le&&Q.push('<span class="jcs-pill eq">\u2713 Equipada</span>'),ae.innerHTML=`
        <span class="jcs-node-ico" style="border-color:${le?"#4ade80":he.color}">${W(te.icon)}</span>
        <span class="jcs-node-meta">
          <div class="jcs-node-name">${W(te.name)}</div>
          <div class="jcs-node-sub">${Q.join("")}</div>
        </span>
      `,ae.onclick=()=>{this.cb.onPlaySfx?.("click"),this.selectedSkillId=z,this.render()},this.registerTooltip(ae,()=>({skill:te,level:V,equipped:le})),ae},$=document.createElement("div");$.className="jcs-tree-row",$.innerHTML=`<div class="jcs-tree-lbl">1\xAA Classe \u2022 ${W(r.name)} (2 Skills Base)</div>`;let D=document.createElement("div");D.className="jcs-node-row";for(let z of o){let Y=y(z);Y&&D.appendChild(Y)}$.appendChild(D),C.appendChild($);let j=document.createElement("div");j.className="jcs-connector",j.textContent="\u25BC   \u25BC",C.appendChild(j);let B=document.createElement("div");if(B.className="jcs-tree-row",a.tier===2){B.innerHTML=`<div class="jcs-tree-lbl">2\xAA Classe \u2022 ${W(a.name)} (4 Skills)</div>`;let z=document.createElement("div");z.className="jcs-node-row";for(let Y of l){let te=y(Y);te&&z.appendChild(te)}if(B.appendChild(z),C.appendChild(B),d){let Y=document.createElement("div");Y.className="jcs-connector",Y.textContent="\u25BC",C.appendChild(Y);let te=document.createElement("div");te.className="jcs-tree-row",te.innerHTML='<div class="jcs-tree-lbl">Arte Suprema (100% F\xFAria)</div>';let V=y(d,!0);V&&te.appendChild(V),C.appendChild(te)}}else{B.innerHTML=`<div class="jcs-tree-lbl">2\xAA Classe \u2022 Evolu\xE7\xF5es (Requer Nvl ${6})</div>`;let z=document.createElement("div");z.className="jcs-card",z.style.cssText="padding:12px;display:flex;align-items:center;justify-content:space-between;gap:10px";let[Y,te]=Jo(this.heroId);z.innerHTML=`
        <div style="font-size:11.5px;color:#dce6f5">
          <strong style="color:#fae3a2">${W(Y.shortName)}</strong> ou <strong style="color:#fae3a2">${W(te.shortName)}</strong>
          <div style="font-size:10.5px;color:#9eb0c9;margin-top:2px">+4 novas skills + Arte Suprema (recomendado Nv ${10}; demo libera no Nv ${6}).</div>
        </div>
      `;let V=document.createElement("button");V.type="button",V.className=k?"juno-btn-gold":"juno-btn-glass",V.style.cssText="padding:7px 12px;font-size:11px;white-space:nowrap",V.textContent=k?"\u2726 Evoluir!":`\u{1F512} Nv ${t.level}/${6}`,V.onclick=()=>{this.evoModalOpen=!0,this.render()},z.appendChild(V),B.appendChild(z),C.appendChild(B)}let P=document.createElement("div");P.className="jcs-tree-row",P.innerHTML='<div class="jcs-tree-lbl" style="opacity:0.5">3\xAA Classe \u2022 Em Breve \u{1F512}</div>',C.appendChild(P),g.appendChild(C);let L=document.createElement("div");L.className="jcs-card jcs-inspector juno-scroll";let F=this.selectedSkillId?e.getSkillDef(this.selectedSkillId)??Ce[this.selectedSkillId]:null;if(F){let z=!!F.isUltimate,Y=z?a.tier>=2?1:0:t.skills[F.id]??0,te=Math.max(1,Y),V=F.levels[te-1],le=!z&&m.includes(F.id),ae=Sp(F),he=kp(n,F,V),Q=Tp(n,V),re=vo[F.element]??vo.physical,fe=document.createElement("div");if(fe.className="jcs-insp-head",fe.innerHTML=`
        <div class="jcs-insp-ico" style="border-color:${re.color}">${W(F.icon)}</div>
        <div style="min-width:0;flex:1">
          <div class="jcs-insp-name">${W(F.name)}</div>
          <div class="jcs-node-sub">
            <span class="jcs-pill">${z?"Suprema":F.isPassive?"Passiva":`${V.pa} PA`}</span>
            <span class="jcs-pill" style="color:${re.color}">${re.label}</span>
            <span class="jcs-pill lvl">${z?"100% F\xFAria":`Lv ${Y}/${dn}`}</span>
          </div>
        </div>
      `,L.appendChild(fe),!z){let pe=document.createElement("div");pe.className="jcs-insp-actions";let ke=document.createElement("button");ke.type="button",ke.className="juno-btn-gold",ke.textContent=Y>=dn?"\u2713 N\xEDvel M\xE1x":Y===0?"+ Aprender (1 pt)":`+ Subir Lv ${Y+1}`,ke.disabled=t.skillPoints<=0||Y>=dn,ke.onclick=()=>{e.upgradeSkill(this.heroId,F.id)&&(this.cb.onPlaySfx?.("levelup"),this.cb.onDataChanged(),this.render())};let at=document.createElement("button");at.type="button",at.className="juno-btn-glass",at.textContent=le?"Desequipar":"Equipar",at.disabled=Y===0,at.onclick=()=>{if(le)e.unequipHeroSkill(this.heroId,F.id),this.cb.onPlaySfx?.("undo");else{let we=e.equipHeroSkill(this.heroId,F.id);if(!we.ok&&we.reason){this.cb.onToast?.(we.reason);return}this.cb.onPlaySfx?.("equip")}this.cb.onDataChanged(),this.render()},pe.append(ke,at),L.appendChild(pe)}let _=document.createElement("div");_.className="jcs-scale-card",_.innerHTML=`
        <div class="jcs-scale-row"><span>Escala com:</span><strong>${ae.label}</strong></div>
        <div class="jcs-scale-row" style="font-size:9.8px;color:#9eb0c9"><span>F\xF3rmula:</span><span>${ae.formula}</span></div>
        ${he!==null?`<div class="jcs-scale-row"><span>Dano estimado (base):</span><strong style="color:#fca5a5">~${he}</strong></div>`:""}
        ${Q!==null?`<div class="jcs-scale-row"><span>Cura estimada (MATK):</span><strong style="color:#86efac">+${Q} HP</strong></div>`:""}
        <div class="jcs-scale-row"><span>Cr\xEDtico via SOR:</span><strong style="color:${he!==null?"#fde047":"#94a3b8"}">${he!==null?`${n.critPct}% (1.5\xD7 dano)`:"N\xE3o aplic\xE1vel"}</strong></div>
      `,L.appendChild(_);let ce=document.createElement("p");ce.className="jcs-insp-desc",ce.textContent=F.desc,L.appendChild(ce);let de=document.createElement("div");de.className="jcs-insp-lvls";let je=z?1:3;for(let pe=0;pe<je;pe++){let ke=document.createElement("div");ke.className=`jcs-insp-lvl ${te===pe+1?"cur":""}`,ke.innerHTML=`<span>Lv ${pe+1}</span><span>${W(F.levels[pe].summary)}</span>`,de.appendChild(ke)}L.appendChild(de);let Ae=document.createElement("div");Ae.className="jcs-preview-mount",L.appendChild(Ae),requestAnimationFrame(()=>{Ae.isConnected&&(this.previewWidget=new yo(Ae),this.previewWidget.setSkill(F,te,a.sprite))})}return g.appendChild(L),i.appendChild(g),i}buildCardsTab(e,t,a){let n=document.createElement("div");n.className="jcs-cards-wrap juno-scroll";let i=document.createElement("div");i.className="jcs-sec-title";let r=t.equippedCards??[null,null,null],o=r.filter(p=>p&&rt[p]?.rarity==="epic").length;i.innerHTML=`
      <span>Slots de Cartas (Clique em um slot para selecionar)</span>
      <span style="font-size:11px;color:#cbd5e1">Boss/\xC9pica: <strong style="color:#f472b6">${o}/${ns}</strong> \u2022 HP ${a.maxHp} \u2022 ATK ${a.atk} \u2022 MATK ${a.matk}</span>
    `,n.appendChild(i);let l=document.createElement("div");l.className="jcs-card-slots";for(let p=0;p<3;p++){let m=p,u=r[m],h=u?rt[u]:null,b=document.createElement("div");b.className=`jcs-card-slot ${this.selectedCardSlot===m?"active":""}`,h?(b.style.borderColor=this.selectedCardSlot===m?"#fde047":`${h.accent}99`,b.innerHTML=`
          <span style="font-size:26px">${W(h.icon)}</span>
          <div style="flex:1;min-width:0">
            <div style="font-size:9.5px;color:#9eb0c9">Slot ${m+1} \u2022 ${pa[h.rarity]}</div>
            <div style="font-size:12.5px;font-weight:800;color:${h.accent}">${W(h.name)}</div>
            <div style="font-size:10.5px;color:#86efac">${W(wo(h.effects))}</div>
          </div>
          <button type="button" class="juno-btn-glass" style="padding:4px 8px;font-size:10.5px">\xD7</button>
        `,b.querySelector("button").onclick=f=>{f.stopPropagation(),e.unequipHeroCard(this.heroId,m),this.cb.onPlaySfx?.("undo"),this.cb.onDataChanged(),this.render()}):b.innerHTML=`
          <span style="font-size:24px;opacity:0.38">\u{1F0CF}</span>
          <div>
            <div style="font-size:10px;color:#9eb0c9">Slot ${m+1}</div>
            <div style="font-size:12px;color:#64748b">Vazio \u2014 selecione uma carta abaixo</div>
          </div>
        `,b.onclick=()=>{this.selectedCardSlot=m,this.cb.onPlaySfx?.("click"),this.render()},l.appendChild(b)}n.appendChild(l);let d=document.createElement("div");d.className="jcs-sec-title",d.textContent="Cole\xE7\xE3o de Cartas",n.appendChild(d);let c=document.createElement("div");c.className="jcs-card-grid";for(let p of hr){let m=rt[p];if(!m)continue;let u=e.save.ownedCards?.[p]??0,h=oi(e.save,p),b=Math.max(0,u-h),f=document.createElement("div");f.className="jcs-card jcs-inv-card",f.style.opacity=u>0?"1":"0.48",f.style.borderColor=`${m.accent}66`,f.innerHTML=`
        <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
          <div style="display:flex;align-items:center;gap:7px">
            <span style="font-size:22px">${W(m.icon)}</span>
            <div>
              <div style="font-size:12px;font-weight:800;color:${m.accent}">${W(m.name)}</div>
              <div style="font-size:9.5px;color:#9eb0c9">${pa[m.rarity]}${m.rarity==="epic"?" \u2022 M\xE1x 1/her\xF3i":""}</div>
            </div>
          </div>
          <span class="jcs-pill">${b}/${u}</span>
        </div>
        <div style="font-size:10.5px;color:#86efac;font-weight:700">${W(wo(m.effects))}</div>
        <div style="font-size:10.5px;color:#cbd5e1;line-height:1.3">${W(m.desc)}</div>
      `;let g=document.createElement("button");g.type="button",g.className=b>0?"juno-btn-gold":"juno-btn-glass",g.style.cssText="padding:5px 10px;font-size:11px;margin-top:auto",g.textContent=u===0?"N\xE3o obtida":b>0?`Equipar no Slot ${this.selectedCardSlot+1}`:"Transferir",g.disabled=u===0,g.onclick=()=>{let v=e.equipHeroCard(this.heroId,this.selectedCardSlot,p,!0);if(!v.ok){this.cb.onToast?.(v.reason??"N\xE3o foi poss\xEDvel equipar a carta.");return}this.cb.onPlaySfx?.("equip"),this.cb.onDataChanged(),this.render()},f.appendChild(g),c.appendChild(f)}return n.appendChild(c),n}buildEquipPickerModal(e,t,a,n,i,r){let o=document.createElement("div");o.className="jcs-modal-backdrop",o.onclick=m=>{m.target===o&&(this.openEquipPickerSlot=null,this.render())};let l=document.createElement("div");l.className="jcs-modal";let d=(e.save.ownedEquipment??[]).filter(m=>{let u=wt(m.instanceId,e.save.ownedEquipment);return u&&Dn(a.id,u.def,n).ok}).sort((m,u)=>(Md[u.rarity]??0)-(Md[m.rarity]??0)),c=d.length===1?"1 item compat\xEDvel":`${d.length} itens compat\xEDveis`;if(l.innerHTML=`
      <div class="jcs-sec-title">
        <span>${kd[n]} ${As[n]} \u2014 ${c}</span>
        <button type="button" class="juno-btn-glass jcs-close-modal" style="padding:4px 10px;font-size:11px">Fechar</button>
      </div>
    `,l.querySelector(".jcs-close-modal").onclick=()=>{this.openEquipPickerSlot=null,this.render()},t.equipped?.[n]){let m=document.createElement("button");m.type="button",m.className="juno-btn-glass",m.style.cssText="padding:6px 10px;font-size:11px;align-self:flex-start",m.textContent="\xD7 Remover item equipado neste slot",m.onclick=()=>{e.unequipHeroSlot(this.heroId,n),this.openEquipPickerSlot=null,this.cb.onPlaySfx?.("undo"),this.cb.onDataChanged(),this.render()},l.appendChild(m)}let p=document.createElement("div");p.className="jcs-picker-list juno-scroll";for(let m of d){let u=wt(m.instanceId,e.save.ownedEquipment);if(!u)continue;let h=ii(e.save,m.instanceId),b=h?.heroId===this.heroId&&h?.slot===n,f=Ca(u.def.id,u.rarity),g={...t,equipped:{...t.equipped,[n]:m.instanceId}};u.def.kind==="weapon2h"&&(g.equipped.offHand=null);let v=_t(this.heroId,g,r,e.save.ownedEquipment),k=v.atk-i.atk,T=v.matk-i.matk,I=v.def-i.def,H=v.rangedAtk-i.rangedAtk,C=[];k&&C.push(`${k>0?"+":""}${k} ATK`),T&&C.push(`${T>0?"+":""}${T} MATK`),H&&C.push(`${H>0?"+":""}${H} DIST`),I&&C.push(`${I>0?"+":""}${I} DEF`);let y=document.createElement("div");y.className="jcs-picker-row",y.style.borderColor=`${At[u.rarity]}66`;let $=h&&!b?` \u2022 Em ${Ze[e.save.heroes[h.heroId]?.classId??bt[h.heroId]]?.shortName??h.heroId}`:"";y.innerHTML=`
        <div style="display:flex;align-items:center;gap:9px;min-width:0">
          <span class="jcs-slot-ico" style="border-color:${At[u.rarity]}">${W(u.def.icon)}</span>
          <div style="min-width:0">
            <div style="font-size:12px;font-weight:800;color:${At[u.rarity]}">${W(u.def.name)} <span style="font-size:9.5px;color:#9eb0c9">(${gp[u.def.kind]}${$})</span></div>
            <div style="font-size:10.5px;color:#86efac">${W(wo(f))}</div>
            ${C.length>0&&!b?`<div style="font-size:10px;color:#fde047">Varia\xE7\xE3o: ${C.join(" \u2022 ")}</div>`:""}
          </div>
        </div>
      `;let D=document.createElement("button");D.type="button",D.className=b?"juno-btn-glass":"juno-btn-gold",D.style.cssText="padding:5px 12px;font-size:11px;white-space:nowrap",D.textContent=b?"\u2713 Equipado":"Equipar",D.disabled=b,D.onclick=()=>{let j=e.equipHeroItem(this.heroId,m.instanceId,n);if(!j.ok){this.cb.onToast?.(j.reason??"N\xE3o foi poss\xEDvel equipar.");return}this.openEquipPickerSlot=null,this.cb.onPlaySfx?.("equip"),this.cb.onDataChanged(),this.render()},y.appendChild(D),p.appendChild(y)}if(d.length===0){let m=document.createElement("div");m.style.cssText="font-size:12px;color:#9eb0c9;padding:12px;text-align:center",m.textContent="Nenhum item compat\xEDvel com este slot e classe.",p.appendChild(m)}return l.appendChild(p),o.appendChild(l),o}buildEvolutionModal(e,t,a){let n=document.createElement("div");n.className="jcs-modal-backdrop",n.onclick=l=>{l.target===n&&(this.evoModalOpen=!1,this.render())};let i=document.createElement("div");i.className="jcs-modal";let r=t.level>=6;i.innerHTML=`
      <div class="jcs-sec-title">
        <span>\u2726 Evolu\xE7\xE3o de Classe</span>
        <button type="button" class="juno-btn-glass jcs-close-modal" style="padding:4px 10px;font-size:11px">Fechar</button>
      </div>
      <div style="font-size:11px;color:#cbd5e1">
        Recomendado: Nvl ${10} \u2022 Nesta demo liberado no Nvl ${6} (atual: <strong>Nvl ${t.level}</strong>).
      </div>
    `,i.querySelector(".jcs-close-modal").onclick=()=>{this.evoModalOpen=!1,this.render()};let o=document.createElement("div");o.className="jcs-evo-grid";for(let l of Jo(this.heroId)){let d=a.id===l.id,c=[];for(let f of Sd){let g=wt(t.equipped?.[f],e.save.ownedEquipment);g&&!Dn(l.id,g.def,f).ok&&c.push(g.def.name)}let p=document.createElement("div");p.className="jcs-card jcs-evo-card",p.style.borderColor=d?"#4ade80":`${l.accent}88`;let m=hn[l.sprite]??"";p.innerHTML=`
        ${m?`<img src="${W(m)}" alt="${W(l.name)}" />`:""}
        <div style="text-align:center;font-family:var(--juno-font-title,Georgia,serif);font-size:15px;font-weight:700;color:${l.accent}">${W(l.name)}</div>
        <div style="text-align:center;font-size:10.5px;color:#9eb0c9">${W(l.role)}</div>
        <div style="font-size:11px;color:#dce6f5;line-height:1.3">${W(l.tagline)}</div>
        ${c.length>0?`<div style="font-size:10px;color:#fbbf24;background:rgba(180,83,9,0.22);border:1px solid rgba(251,191,36,0.4);border-radius:6px;padding:4px 7px">\u26A0 Desequipa: ${W(c.join(", "))}</div>`:""}
      `;let u=document.createElement("div");u.style.cssText="display:flex;flex-wrap:wrap;gap:4px";let h=l.passiveId?[...l.skills,l.passiveId]:[...l.skills];for(let f of h){let g=e.getSkillDef(f)??Ce[f];if(!g)continue;let v=document.createElement("span");v.className="jcs-pill",v.textContent=`${g.icon} ${g.name}`,u.appendChild(v)}p.appendChild(u);let b=document.createElement("button");b.type="button",b.className=d?"juno-btn-glass":"juno-btn-gold",b.style.cssText="padding:7px 12px;font-size:11.5px;margin-top:auto",b.textContent=d?"\u2713 Classe Ativa":r?a.tier===1?"\u2726 Evoluir":"\u21C4 Trocar Ramo":`\u{1F512} Nvl ${6}`,b.disabled=d||!r,b.onclick=()=>{e.evolveClass(this.heroId,l.id)&&(this.evoModalOpen=!1,this.selectedSkillId=null,this.cb.onPlaySfx?.("levelup"),this.cb.onDataChanged(),this.cb.onToast?.(`Classe alterada para ${l.name}!`),this.render())},p.appendChild(b),o.appendChild(p)}return i.appendChild(o),n.appendChild(i),n}buildUnsavedModal(){let e=document.createElement("div");e.className="jcs-modal-backdrop";let t=document.createElement("div");return t.className="jcs-modal",t.style.maxWidth="420px",t.innerHTML=`
      <div class="jcs-sec-title"><span>Pontos RO n\xE3o confirmados</span></div>
      <div style="font-size:12px;color:#dce6f5;line-height:1.4">
        Voc\xEA ajustou atributos sem clicar em <strong>Confirmar Pontos</strong>. Deseja descartar as altera\xE7\xF5es?
      </div>
      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:6px">
        <button type="button" class="juno-btn-glass jcs-stay" style="padding:6px 12px;font-size:11.5px">Continuar Editando</button>
        <button type="button" class="juno-btn-gold jcs-discard" style="padding:6px 12px;font-size:11.5px">Descartar</button>
      </div>
    `,t.querySelector(".jcs-stay").onclick=()=>{this.pendingLeaveAction=null,this.render()},t.querySelector(".jcs-discard").onclick=()=>{let a=this.pendingLeaveAction;this.pendingLeaveAction=null,this.draftRoStats=null,a?.()},e.appendChild(t),e}};var Cd="juno-stage-preview-css",La="stagePreviewOverlay";function js(s){let e=Object.keys(s),t=["h1","h2","h3","h4","h5"];return[...t.filter(a=>e.includes(a)),...e.filter(a=>!t.includes(a))]}function ko(s,e){return s.x!==e.x||s.y!==e.y?!1:s.layerId&&e.layerId?s.layerId===e.layerId:!0}var Ep=`
/* \u2500\u2500 Cr\xF4nicas de Juno: Tela 5 \u2014 Preview da Fase & Respawn \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
#${La} {
  position: fixed;
  inset: 0;
  z-index: 44;
  pointer-events: none;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 12px 16px 14px;
  color: #f8f5ec;
  font-family: "Segoe UI", "Inter", system-ui, -apple-system, sans-serif;
}
#${La}.hidden {
  display: none !important;
}
#${La} * {
  box-sizing: border-box;
}
#${La} :where(button):focus-visible {
  outline: 2px solid #fef08a;
  outline-offset: 2px;
}

/* Top Corner Islands (keeps top-center sky open over deployed units) */
.jsp-top {
  pointer-events: none;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}
.jsp-top-left,
.jsp-top-right {
  pointer-events: auto;
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  padding: 8px 13px;
  border-radius: 13px;
  background: linear-gradient(145deg, rgba(22, 33, 54, 0.92), rgba(11, 17, 30, 0.95));
  border: 1.5px solid rgba(229, 201, 132, 0.76);
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.52), inset 0 1px 0 rgba(255, 245, 212, 0.16);
}
.jsp-top-left {
  min-width: 0;
}
.jsp-back-btn {
  height: 36px;
  padding: 0 13px;
  border-radius: 10px;
  border: 1px solid rgba(223, 195, 125, 0.65);
  background: rgba(16, 24, 42, 0.92);
  color: #faeed0;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  transition: filter 0.12s, border-color 0.12s, transform 0.12s;
}
.jsp-back-btn:hover {
  border-color: #fef08a;
  filter: brightness(1.14);
  transform: translateX(-2px);
}
.jsp-stage-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}
.jsp-stage-kicker {
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #bae6fd;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}
.jsp-stage-title {
  margin: 0;
  font-family: Georgia, "Cinzel", "Times New Roman", serif;
  font-size: 19px;
  font-weight: 700;
  color: #fae3a2;
  line-height: 1.15;
}
/* Top-right controls styled inside .jsp-top-right island */
.jsp-counter {
  height: 34px;
  padding: 0 12px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  background: rgba(14, 22, 38, 0.9);
  border: 1px solid rgba(125, 211, 252, 0.55);
  color: #e0f2fe;
}
.jsp-counter.full {
  border-color: rgba(52, 211, 153, 0.75);
  color: #a7f3d0;
  background: rgba(6, 78, 59, 0.35);
}
.jsp-counter.empty {
  border-color: rgba(251, 191, 36, 0.65);
  color: #fde68a;
}
.jsp-tool-btn {
  height: 34px;
  padding: 0 13px;
  border-radius: 9px;
  border: 1px solid rgba(223, 195, 125, 0.56);
  background: rgba(20, 30, 50, 0.92);
  color: #faeed0;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  transition: filter 0.12s, border-color 0.12s, transform 0.1s;
}
.jsp-tool-btn:hover:not(:disabled) {
  border-color: #fef08a;
  filter: brightness(1.14);
  transform: translateY(-1px);
}
.jsp-tool-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
.jsp-tool-btn.auto {
  border-color: rgba(56, 189, 248, 0.68);
  background: linear-gradient(145deg, rgba(14, 72, 112, 0.88), rgba(14, 34, 58, 0.95));
  color: #e0f2fe;
}

/* Bottom Dock */
.jsp-dock-wrap {
  pointer-events: none;
  display: flex;
  justify-content: center;
}
.jsp-dock {
  pointer-events: auto;
  width: fit-content;
  max-width: min(960px, 100%);
  padding: 10px 14px;
  border-radius: 14px;
  background: linear-gradient(145deg, rgba(20, 29, 48, 0.94), rgba(10, 15, 27, 0.97));
  border: 1.5px solid rgba(229, 201, 132, 0.78);
  box-shadow: 0 14px 36px rgba(0, 0, 0, 0.68), inset 0 1px 0 rgba(255, 245, 212, 0.16);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
}
.jsp-dock-body {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
}
.jsp-heroes {
  display: flex;
  align-items: center;
  gap: 10px;
  flex: 1;
  min-width: 0;
  overflow-x: auto;
  padding: 2px;
  scrollbar-width: thin;
  scrollbar-color: rgba(223, 195, 125, 0.5) rgba(11, 17, 30, 0.6);
}
.jsp-hero-card {
  position: relative;
  width: 74px;
  height: 74px;
  flex: 0 0 74px;
  padding: 2px;
  border-radius: 10px;
  background: linear-gradient(155deg, rgba(32, 46, 72, 0.94), rgba(13, 19, 32, 0.98));
  border: 2px solid rgba(223, 195, 125, 0.44);
  cursor: grab;
  overflow: visible;
  transition: transform 0.14s, border-color 0.14s, box-shadow 0.14s, opacity 0.14s;
}
.jsp-hero-card:hover {
  border-color: rgba(250, 227, 162, 0.9);
  transform: translateY(-2px);
}
.jsp-hero-card.placed {
  border-color: #38bdf8;
  box-shadow: 0 0 14px rgba(56, 189, 248, 0.34);
}
.jsp-hero-card.selected {
  border-color: #fde047;
  box-shadow: 0 0 18px rgba(250, 204, 21, 0.56);
  transform: translateY(-2px);
}
.jsp-hero-card.dragging {
  opacity: 0.58;
  cursor: grabbing;
}
.jsp-card-visual {
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 7px;
  overflow: hidden;
  background: #141e30;
}
.jsp-portrait {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.jsp-card-lvl {
  position: absolute;
  left: 3px;
  bottom: 3px;
  font-family: Georgia, "Cinzel", "Times New Roman", serif;
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 0.04em;
  padding: 1px 6px;
  border-radius: 6px;
  background: rgba(9, 13, 24, 0.9);
  border: 1px solid rgba(229, 201, 132, 0.65);
  color: #fae3a2;
  line-height: 1.25;
  pointer-events: none;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.65);
}
.jsp-remove-btn {
  position: absolute;
  top: -6px;
  right: -6px;
  z-index: 2;
  width: 19px;
  height: 19px;
  border-radius: 999px;
  border: 1px solid rgba(248, 113, 113, 0.8);
  background: rgba(127, 29, 29, 0.92);
  color: #fee2e2;
  font-size: 12px;
  font-weight: 800;
  line-height: 1;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.6);
  transition: filter 0.12s, transform 0.1s;
}
.jsp-remove-btn:hover {
  filter: brightness(1.2);
  transform: scale(1.08);
}

.jsp-play-btn {
  height: 54px;
  min-width: 172px;
  padding: 0 22px;
  border-radius: 12px;
  border: 1px solid #fef3c7;
  background: linear-gradient(110deg, #fae094 0%, #e2a732 45%, #fff5c8 55%, #bd7d14 100%);
  background-size: 220% 100%;
  color: #17141d;
  font-family: Georgia, "Cinzel", "Times New Roman", serif;
  font-size: 14.5px;
  font-weight: 800;
  letter-spacing: 0.06em;
  cursor: pointer;
  flex-shrink: 0;
  box-shadow: 0 8px 24px rgba(245, 158, 11, 0.44);
  transition: filter 0.12s, transform 0.12s;
}
.jsp-play-btn:hover:not(:disabled) {
  filter: brightness(1.08);
  transform: translateY(-1px);
}
.jsp-play-btn:disabled {
  opacity: 0.42;
  cursor: not-allowed;
  filter: grayscale(0.75);
  box-shadow: none;
  background: rgba(51, 65, 85, 0.85);
  border-color: rgba(148, 163, 184, 0.45);
  color: #cbd5e1;
}

@media (max-width: 820px) {
  #${La} { padding: 8px 10px 10px; }
  .jsp-dock-body { flex-direction: column; align-items: stretch; }
  .jsp-play-btn { width: 100%; height: 44px; }
}

/* Safe-area & mobile landscape/touch adaptation */
#${La} {
  padding:
    max(10px, env(safe-area-inset-top, 0px))
    max(12px, env(safe-area-inset-right, 0px))
    max(10px, env(safe-area-inset-bottom, 0px))
    max(12px, env(safe-area-inset-left, 0px));
}
@media (pointer: coarse) {
  .jsp-back-btn,
  .jsp-tool-btn { min-height: 44px; padding: 0 14px; }
  .jsp-remove-btn { width: 24px; height: 24px; font-size: 14px; }
  .jsp-remove-btn::after { content: ""; position: absolute; inset: -10px; }
  .jsp-heroes { -webkit-overflow-scrolling: touch; overscroll-behavior-x: contain; }
}
html.is-touch .jsp-back-btn,
html.is-touch .jsp-tool-btn { min-height: 44px; }
html.is-touch .jsp-remove-btn { width: 24px; height: 24px; font-size: 14px; }
html.is-touch .jsp-remove-btn::after { content: ""; position: absolute; inset: -10px; }

@media (max-height: 500px) {
  #${La} {
    padding:
      max(6px, env(safe-area-inset-top, 0px))
      max(8px, env(safe-area-inset-right, 0px))
      max(6px, env(safe-area-inset-bottom, 0px))
      max(8px, env(safe-area-inset-left, 0px));
  }
  .jsp-top { gap: 8px; flex-wrap: nowrap; }
  .jsp-top-left,
  .jsp-top-right { padding: 5px 10px; gap: 7px; border-radius: 11px; flex-wrap: nowrap; }
  .jsp-stage-title { font-size: 14.5px; white-space: nowrap; }
  .jsp-back-btn,
  .jsp-tool-btn,
  .jsp-counter { height: 34px; min-height: 36px; font-size: 11.5px; padding: 0 10px; }
  .jsp-dock { padding: 6px 10px; border-radius: 12px; }
  .jsp-dock-body { flex-direction: row; align-items: center; gap: 10px; }
  .jsp-heroes { gap: 8px; }
  .jsp-hero-card { width: 54px; height: 54px; flex: 0 0 54px; }
  .jsp-card-lvl { font-size: 9px; padding: 1px 4px; }
  .jsp-play-btn { width: auto; min-width: 142px; height: 46px; font-size: 13px; padding: 0 16px; }
}
html.is-short .jsp-top { gap: 8px; flex-wrap: nowrap; }
html.is-short .jsp-top-left,
html.is-short .jsp-top-right { padding: 5px 10px; gap: 7px; border-radius: 11px; }
html.is-short .jsp-stage-title { font-size: 14.5px; }
html.is-short .jsp-dock-body { flex-direction: row; align-items: center; gap: 10px; }
html.is-short .jsp-hero-card { width: 54px; height: 54px; flex: 0 0 54px; }
html.is-short .jsp-play-btn { width: auto; min-width: 142px; height: 46px; font-size: 13px; }
@media (max-width: 600px) and (orientation: portrait) {
  .jsp-top { flex-direction: column; align-items: stretch; }
  .jsp-top-left, .jsp-top-right { justify-content: space-between; }
  .jsp-stage-title { font-size: 15px; }
  .jsp-dock { width: 100%; }
  .jsp-dock-body { flex-direction: column; align-items: stretch; gap: 8px; }
  .jsp-hero-card { width: 60px; height: 60px; flex: 0 0 60px; }
  .jsp-play-btn { width: 100%; height: 48px; }
}
`,To=class{constructor(e){S(this,"cb");S(this,"overlay");S(this,"visible",!1);S(this,"engine",null);S(this,"stage",null);S(this,"maxDeploy",3);S(this,"deployTiles",[]);S(this,"deployment",[]);S(this,"lastDeployment",[]);S(this,"selectedHeroId",null);S(this,"draggedHeroId",null);S(this,"keyBound",!1);S(this,"onWindowKeyDown",e=>{this.visible&&(document.querySelector(".jc-help-backdrop, dialog[open]")||e.key==="Escape"&&(e.preventDefault(),e.stopPropagation(),this.cb.onPlaySfx?.("click"),this.cb.onBackToMap()))});this.cb=e,this.ensureStyles(),this.overlay=this.buildOverlay(),document.body.appendChild(this.overlay)}ensureStyles(){if(Tt(),document.getElementById(Cd))return;let e=document.createElement("style");e.id=Cd,e.textContent=Ep,document.head.appendChild(e)}buildOverlay(){let e=document.getElementById(La);e&&e.remove();let t=document.createElement("div");return t.id=La,t.className="hidden",t}bindKeys(e){e&&!this.keyBound?(window.addEventListener("keydown",this.onWindowKeyDown,!0),this.keyBound=!0):!e&&this.keyBound&&(window.removeEventListener("keydown",this.onWindowKeyDown,!0),this.keyBound=!1)}resolveStageDeployTiles(e,t){let a=Array.isArray(t.deployTiles)&&t.deployTiles.length>0?t.deployTiles:t.spawns.filter(r=>r.team==="hero").map(r=>({x:r.x,y:r.y,layerId:r.layerId})),n=[],i=new Set;for(let r of a){let o=it(t,r.x,r.y,r.layerId,e.state.elevMap);if(!o||o.blocked)continue;let l=o.layerId||void 0,d=Ie(o.x,o.y,l);i.has(d)||(i.add(d),n.push(l?{x:o.x,y:o.y,layerId:l}:{x:o.x,y:o.y}))}return n}findDeployTile(e){return this.deployTiles.find(t=>ko(t,e))??null}filterValidLastDeployment(e){if(!this.engine||!Array.isArray(e)||e.length===0)return[];let t=this.engine.save.heroes,a=new Set,n=new Set,i=[];for(let r of e){if(!r||!t[r.heroId]||a.has(r.heroId))continue;let o=this.findDeployTile({x:r.x,y:r.y,layerId:r.layerId});if(!o)continue;let l=Ie(o.x,o.y,o.layerId);if(!n.has(l)&&(a.add(r.heroId),n.add(l),i.push({heroId:r.heroId,x:o.x,y:o.y,...o.layerId?{layerId:o.layerId}:{}}),i.length>=this.maxDeploy))break}return i}pickFirstUnplacedHeroId(){return this.engine?js(this.engine.save.heroes).find(t=>!this.deployment.some(a=>a.heroId===t))??null:null}notifySelectionChanged(){this.cb.onSelectHeroChanged?.(this.selectedHeroId)}notifyDeploymentChanged(){this.cb.onDeploymentChanged?.(this.getDeployment())}syncCardSelectionClasses(){this.overlay.querySelectorAll(".jsp-hero-card").forEach(e=>{let t=e.dataset.heroId??null,a=!!(t&&this.selectedHeroId===t);e.classList.toggle("selected",a),e.classList.toggle("dragging",!!(t&&this.draggedHeroId===t))})}show(e,t,a){this.engine=e,this.stage=t,this.maxDeploy=Math.max(1,t.maxDeploy??3),this.deployTiles=this.resolveStageDeployTiles(e,t),this.lastDeployment=(a??e.save.lastDeployment??[]).map(i=>({...i}));let n=this.filterValidLastDeployment(this.lastDeployment);this.deployment=n,this.deployment.length===0&&this.populateAutoDeployment(!1),this.draggedHeroId=null,this.selectedHeroId=this.deployment.length<this.maxDeploy?this.pickFirstUnplacedHeroId():null,this.visible=!0,this.overlay.classList.remove("hidden"),this.bindKeys(!0),this.render()}hide(){this.visible=!1,this.draggedHeroId=null,this.overlay.classList.add("hidden"),this.bindKeys(!1)}isVisible(){return this.visible}getDeployment(){return this.deployment.map(e=>({...e}))}getDeployTiles(){return this.deployTiles.map(e=>({...e}))}getSelectedHeroId(){return this.selectedHeroId}removeHero(e){let t=this.deployment.findIndex(a=>a.heroId===e);return t===-1?!1:(this.deployment.splice(t,1),this.selectedHeroId=e,this.cb.onPlaySfx?.("undo"),this.notifyDeploymentChanged(),this.notifySelectionChanged(),this.render(),!0)}populateAutoDeployment(e){if(!this.engine||!this.stage)return;if(e){let i=this.filterValidLastDeployment(this.lastDeployment);this.deployment.length===0&&i.length>0&&(this.deployment=i)}let t=new Set(this.deployment.map(i=>i.heroId)),a=new Set(this.deployment.map(i=>Ie(i.x,i.y,i.layerId))),n=js(this.engine.save.heroes);if(this.deployment.length===0)for(let i of n){if(this.deployment.length>=this.maxDeploy)break;let r=this.stage.spawns.find(d=>d.team==="hero"&&d.id===i);if(!r)continue;let o=this.findDeployTile({x:r.x,y:r.y,layerId:r.layerId});if(!o)continue;let l=Ie(o.x,o.y,o.layerId);a.has(l)||(t.add(i),a.add(l),this.deployment.push({heroId:i,x:o.x,y:o.y,...o.layerId?{layerId:o.layerId}:{}}))}for(let i of n){if(this.deployment.length>=this.maxDeploy)break;if(t.has(i))continue;let r=this.deployTiles.find(o=>!a.has(Ie(o.x,o.y,o.layerId)));if(!r)break;t.add(i),a.add(Ie(r.x,r.y,r.layerId)),this.deployment.push({heroId:i,x:r.x,y:r.y,...r.layerId?{layerId:r.layerId}:{}})}}applyAutoDeployment(){!this.engine||!this.stage||(this.populateAutoDeployment(!0),this.selectedHeroId=this.deployment.length<this.maxDeploy?this.pickFirstUnplacedHeroId():null,this.cb.onPlaySfx?.("equip"),this.notifyDeploymentChanged(),this.notifySelectionChanged(),this.render())}clearDeployment(){!this.engine||this.deployment.length===0||(this.deployment=[],this.selectedHeroId=this.pickFirstUnplacedHeroId(),this.cb.onPlaySfx?.("undo"),this.notifyDeploymentChanged(),this.notifySelectionChanged(),this.render())}placeOrSwapHeroOnTile(e,t){if(!this.engine||!this.engine.save.heroes[e])return!1;let a=this.deployment.find(i=>i.heroId===e)??null,n=this.deployment.find(i=>ko({x:i.x,y:i.y,layerId:i.layerId},t))??null;if(n&&a&&n.heroId===a.heroId)return this.selectedHeroId=null,this.cb.onPlaySfx?.("click"),this.notifySelectionChanged(),this.render(),!0;if(n&&a){let i=a.x,r=a.y,o=a.layerId;a.x=n.x,a.y=n.y,a.layerId=n.layerId,n.x=i,n.y=r,n.layerId=o,this.selectedHeroId=null}else if(n&&!a)n.heroId=e,this.selectedHeroId=this.deployment.length<this.maxDeploy?this.pickFirstUnplacedHeroId():null;else if(!n&&a)a.x=t.x,a.y=t.y,a.layerId=t.layerId,this.selectedHeroId=null;else{if(this.deployment.length>=this.maxDeploy)return this.cb.onToast?.(`Limite de ${this.maxDeploy} her\xF3is atingido! Clique num her\xF3i em campo para trocar ou remova com bot\xE3o direito.`),!1;this.deployment.push({heroId:e,x:t.x,y:t.y,...t.layerId?{layerId:t.layerId}:{}}),this.selectedHeroId=this.deployment.length<this.maxDeploy?this.pickFirstUnplacedHeroId():null}return this.cb.onPlaySfx?.("equip"),this.notifyDeploymentChanged(),this.notifySelectionChanged(),this.render(),!0}handleCanvasClick(e){if(!this.visible||!e||!this.engine)return!1;let t=this.deployment.find(n=>ko({x:n.x,y:n.y,layerId:n.layerId},e))??null;if(t&&!this.selectedHeroId)return this.selectedHeroId=t.heroId,this.cb.onPlaySfx?.("click"),this.notifySelectionChanged(),this.render(),!0;let a=this.findDeployTile(e);return a?this.selectedHeroId?this.placeOrSwapHeroOnTile(this.selectedHeroId,a):(this.cb.onToast?.(ot()?"Toque em um her\xF3i abaixo e depois em um tile azul (segure para remover).":"Selecione um her\xF3i na barra inferior (ou arraste at\xE9 um tile azul)."),!1):(this.selectedHeroId&&this.cb.onToast?.("Posicione nos tiles azuis de respawn."),!1)}handleCanvasRightClick(e){if(!this.visible||!e)return!1;let t=this.deployment.find(a=>ko({x:a.x,y:a.y,layerId:a.layerId},e));return t?this.removeHero(t.heroId):!1}handleCanvasDrop(e,t){let a=t||this.draggedHeroId||this.selectedHeroId;if(this.draggedHeroId=null,!this.visible||!e||!a)return this.syncCardSelectionClasses(),!1;let n=this.findDeployTile(e);return n?this.placeOrSwapHeroOnTile(a,n):(this.cb.onToast?.("Solte o her\xF3i em um tile azul de respawn."),this.syncCardSelectionClasses(),!1)}render(){if(!this.engine||!this.stage)return;let e=this.engine,t=this.stage,a=e.save,n=this.deployment.length,i=Mt(t.name)||t.name,r=js(a.heroes),o=n===0?"empty":n>=this.maxDeploy?"full":"",l=r.map(d=>{let c=a.heroes[d],p=e.getHeroClass(d),m=this.deployment.some(b=>b.heroId===d),u=this.selectedHeroId===d,h=m?u?"Em campo, selecionado":"Em campo":u?"Selecionado":"Dispon\xEDvel";return`
          <div
            class="jsp-hero-card ${m?"placed":""} ${u?"selected":""}"
            data-hero-id="${W(d)}"
            draggable="true"
            role="button"
            tabindex="0"
            aria-pressed="${u?"true":"false"}"
            aria-label="${W(`${p.name} LV ${c.level} \u2014 ${h}`)}"
            title="${W(`${p.name} \u2022 LV ${c.level}`)}"
            style="--cls-accent:${W(p.accent)}"
          >
            <div class="jsp-card-visual">
              <img class="jsp-portrait" src="${W(Lt[p.portrait])}" alt="${W(p.name)}" draggable="false" />
              <span class="jsp-card-lvl">LV ${c.level}</span>
            </div>
            ${m?`<button type="button" class="jsp-remove-btn" data-remove-hero="${W(d)}" aria-label="Remover ${W(p.name)} do campo" title="Remover do campo">\xD7</button>`:""}
          </div>
        `}).join("");this.overlay.innerHTML=`
      <header class="jsp-top">
        <div class="jsp-top-left">
          <button id="jspBackBtn" type="button" class="jsp-back-btn">
            <span>\u2190</span>
            <span>Mapa</span>
          </button>
          <div class="jsp-stage-info">
            <h1 class="jsp-stage-title">${W(i)}</h1>
          </div>
        </div>

        <div class="jsp-top-right">
          <div class="jsp-counter ${o}" aria-live="polite">
            <strong>${n}/${this.maxDeploy}</strong>
          </div>
          ${this.cb.onOpenSquad?'<button id="jspSquadBtn" type="button" class="jsp-tool-btn auto" title="Abrir Equipe e Ficha de Personagem"><span>\u2726</span><span>Equipe / Ficha</span></button>':""}
          <button id="jspClearBtn" type="button" class="jsp-tool-btn" ${n===0?"disabled":""}>
            <span>\u2715</span>
            <span>Limpar</span>
          </button>
          <button id="jspAutoBtn" type="button" class="jsp-tool-btn auto" title="Preencher posi\xE7\xF5es automaticamente">
            <span>\u2726</span>
            <span>Auto</span>
          </button>
        </div>
      </header>

      <div class="jsp-dock-wrap">
        <section class="jsp-dock" aria-label="Escolha sua forma\xE7\xE3o">
          <div class="jsp-dock-body">
            <div class="jsp-heroes juno-scroll">
              ${l}
            </div>
            <button
              id="jspPlayBtn"
              type="button"
              class="jsp-play-btn"
              ${n===0?"disabled":""}
            >
              \u2694 JOGAR (${n}/${this.maxDeploy})
            </button>
          </div>
        </section>
      </div>
    `,this.overlay.querySelector("#jspBackBtn")?.addEventListener("click",()=>{this.cb.onPlaySfx?.("click"),this.cb.onBackToMap()}),this.overlay.querySelector("#jspSquadBtn")?.addEventListener("click",()=>{this.cb.onPlaySfx?.("click"),this.cb.onOpenSquad?.()}),this.overlay.querySelector("#jspClearBtn")?.addEventListener("click",()=>{this.clearDeployment()}),this.overlay.querySelector("#jspAutoBtn")?.addEventListener("click",()=>{this.applyAutoDeployment()}),this.overlay.querySelector("#jspPlayBtn")?.addEventListener("click",()=>{this.deployment.length!==0&&(this.cb.onPlaySfx?.("click"),this.cb.onPlayBattle(this.getDeployment()))}),this.overlay.querySelectorAll("[data-remove-hero]").forEach(d=>{d.addEventListener("click",c=>{c.stopPropagation();let p=d.dataset.removeHero;p&&this.removeHero(p)})}),this.overlay.querySelectorAll(".jsp-hero-card").forEach(d=>{let c=d.dataset.heroId;if(!c)return;let p=()=>{this.selectedHeroId=this.selectedHeroId===c?null:c,this.cb.onPlaySfx?.("click"),this.notifySelectionChanged(),this.render()};d.addEventListener("click",()=>{p()}),d.addEventListener("keydown",m=>{if(m.key==="Enter"||m.key===" "){if(m.target!==d)return;m.preventDefault(),p()}}),d.addEventListener("dragstart",m=>{this.draggedHeroId=c,this.selectedHeroId=c,m.dataTransfer&&(m.dataTransfer.setData("text/plain",c),m.dataTransfer.effectAllowed="move"),this.syncCardSelectionClasses(),this.notifySelectionChanged()}),d.addEventListener("dragend",()=>{this.draggedHeroId=null,this.syncCardSelectionClasses()})})}};var Id="juno-campaign-flow-css",Xn="campaignFlowOverlay",Mo=224,Pd=128,Eo=72,Cp=`
/* \u2500\u2500 Tactics Ogre: Reborn Inspired Warren Report & Cartography Studio \u2500\u2500 */
#${Xn} {
  position: fixed;
  inset: 0;
  z-index: 64;
  display: flex;
  flex-direction: column;
  background:
    radial-gradient(ellipse at 50% 0%, rgba(190, 146, 62, 0.14), transparent 55%),
    linear-gradient(180deg, #0d111c 0%, #111828 50%, #090d16 100%);
  color: #f3ead8;
  font-family: var(--juno-font-sans, "Segoe UI", "Inter", system-ui, -apple-system, sans-serif);
  pointer-events: auto;
  overflow: hidden;
}
#${Xn}.hidden {
  display: none !important;
}

.cfs-visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

/* Ornate Top Ribbon (Tactics Ogre Chronicle Frame) */
.cfs-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 16px;
  background: linear-gradient(180deg, rgba(28, 34, 52, 0.98), rgba(14, 18, 30, 0.98));
  border-bottom: 1.5px solid rgba(223, 195, 125, 0.65);
  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.56), inset 0 1px 0 rgba(255, 245, 212, 0.14);
  flex-shrink: 0;
  flex-wrap: wrap;
}
.cfs-top-left {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}
.cfs-title-block {
  display: flex;
  flex-direction: column;
  gap: 1px;
}
.cfs-kicker {
  font-size: 9.5px;
  font-weight: 800;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: #cbb078;
}
.cfs-title {
  margin: 0;
  font-family: Georgia, "Cinzel", "Times New Roman", serif;
  font-size: 16.5px;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: #fbe9bb;
}

.cfs-tabs {
  display: inline-flex;
  padding: 3px;
  border-radius: 10px;
  background: rgba(8, 11, 20, 0.85);
  border: 1px solid rgba(223, 195, 125, 0.42);
  gap: 3px;
}
.cfs-tab {
  height: 34px;
  padding: 0 14px;
  border-radius: 7px;
  border: 1px solid transparent;
  background: transparent;
  color: #cbd5e1;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.03em;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  transition: background 0.14s, color 0.14s, border-color 0.14s;
}
.cfs-tab:hover {
  color: #fffbeb;
  background: rgba(255, 255, 255, 0.06);
}
.cfs-tab.active {
  background: linear-gradient(145deg, rgba(168, 122, 42, 0.34), rgba(74, 52, 18, 0.56));
  border-color: rgba(244, 208, 122, 0.78);
  color: #fef3c7;
  box-shadow: inset 0 1px 0 rgba(255, 248, 220, 0.18);
}

.cfs-top-right {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.cfs-status-pill {
  padding: 5px 10px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 700;
  border: 1px solid rgba(223, 195, 125, 0.38);
  background: rgba(15, 22, 38, 0.85);
  color: #e2d4b5;
}
.cfs-status-pill.dirty {
  border-color: rgba(250, 204, 21, 0.75);
  background: rgba(120, 74, 16, 0.42);
  color: #fef08a;
}

.cfs-btn {
  height: 36px;
  padding: 0 13px;
  border-radius: 9px;
  border: 1px solid rgba(223, 195, 125, 0.48);
  background: linear-gradient(145deg, rgba(30, 39, 60, 0.92), rgba(14, 19, 32, 0.96));
  color: #f4ebd8;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  transition: filter 0.14s, transform 0.1s, border-color 0.14s;
}
.cfs-btn:hover:not(:disabled) {
  filter: brightness(1.12);
  border-color: #fde68a;
}
.cfs-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
.cfs-btn.primary {
  border-color: #fef3c7;
  background: linear-gradient(110deg, #fae094 0%, #dca133 48%, #fff3c2 55%, #b87a14 100%);
  background-size: 210% 100%;
  color: #16121a;
  font-family: Georgia, "Cinzel", serif;
  font-weight: 800;
  letter-spacing: 0.04em;
  box-shadow: 0 4px 16px rgba(234, 179, 8, 0.34);
}
.cfs-btn.danger {
  border-color: rgba(248, 113, 113, 0.56);
  background: linear-gradient(145deg, rgba(127, 29, 29, 0.58), rgba(69, 14, 14, 0.8));
  color: #fee2e2;
}
.cfs-btn.small {
  height: 29px;
  padding: 0 10px;
  font-size: 11px;
  border-radius: 7px;
}

/* Main 3-Column Studio Body */
.cfs-body {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 274px minmax(0, 1fr) 294px;
}

/* Left Library & Right Inspector Sidebars */
.cfs-side {
  display: flex;
  flex-direction: column;
  min-height: 0;
  background: linear-gradient(180deg, rgba(20, 26, 42, 0.96), rgba(11, 15, 26, 0.98));
  border-right: 1px solid rgba(223, 195, 125, 0.28);
}
.cfs-side.right {
  border-right: none;
  border-left: 1px solid rgba(223, 195, 125, 0.28);
}
.cfs-side-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 12px 14px;
  border-bottom: 1px solid rgba(223, 195, 125, 0.24);
  background: rgba(12, 16, 27, 0.72);
}
.cfs-side-head h2 {
  margin: 0;
  font-family: Georgia, "Cinzel", serif;
  font-size: 12.5px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #f4d898;
}
.cfs-side-scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

/* Library Stage Items */
.cfs-lib-card {
  padding: 10px;
  border-radius: 10px;
  background: linear-gradient(155deg, rgba(30, 39, 60, 0.88), rgba(15, 20, 34, 0.95));
  border: 1px solid rgba(223, 195, 125, 0.34);
  display: flex;
  flex-direction: column;
  gap: 8px;
  transition: border-color 0.14s, transform 0.12s;
}
.cfs-lib-card.selected {
  border-color: #fde047;
  box-shadow: 0 0 14px rgba(250, 204, 21, 0.2);
}
.cfs-lib-top {
  display: flex;
  align-items: center;
  gap: 10px;
}
.cfs-lib-thumb {
  width: 48px;
  height: 36px;
  border-radius: 6px;
  object-fit: cover;
  border: 1px solid rgba(223, 195, 125, 0.55);
  background: #0d1320;
  flex-shrink: 0;
}
.cfs-lib-meta {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.cfs-lib-name {
  font-family: Georgia, serif;
  font-size: 12.5px;
  font-weight: 700;
  color: #fef3c7;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.cfs-lib-sub {
  font-size: 10.5px;
  color: #94a3b8;
  display: flex;
  align-items: center;
  gap: 5px;
  flex-wrap: wrap;
}
.cfs-badge {
  display: inline-flex;
  align-items: center;
  padding: 1px 6px;
  border-radius: 999px;
  font-size: 9.5px;
  font-weight: 800;
  letter-spacing: 0.04em;
  border: 1px solid rgba(148, 163, 184, 0.4);
  background: rgba(15, 23, 42, 0.9);
  color: #cbd5e1;
}
.cfs-badge.in-flow {
  border-color: rgba(250, 204, 21, 0.65);
  background: rgba(133, 94, 22, 0.36);
  color: #fef08a;
}
.cfs-badge.off-flow {
  border-color: rgba(56, 189, 248, 0.48);
  background: rgba(14, 74, 110, 0.35);
  color: #bae6fd;
}
.cfs-lib-actions {
  display: flex;
  gap: 6px;
}
.cfs-lib-actions .cfs-btn {
  flex: 1;
  justify-content: center;
}

/* Center Workspace */
.cfs-stage-area {
  position: relative;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  background: #0a0e18;
  overflow: hidden;
}
.cfs-canvas-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 8px 14px;
  background: rgba(13, 18, 30, 0.92);
  border-bottom: 1px solid rgba(223, 195, 125, 0.24);
  font-size: 11.5px;
  color: #d6cbb3;
  flex-wrap: wrap;
}
.cfs-canvas-bar strong {
  color: #fde68a;
}

/* Flowchart Board (Warren Report Style) */
.cfs-flow-scroll {
  position: relative;
  flex: 1;
  min-height: 0;
  overflow: auto;
  background-color: #101624;
  background-image:
    radial-gradient(circle at 25% 20%, rgba(212, 169, 86, 0.08), transparent 45%),
    linear-gradient(rgba(223, 195, 125, 0.06) 1px, transparent 1px),
    linear-gradient(90deg, rgba(223, 195, 125, 0.06) 1px, transparent 1px);
  background-size: 100% 100%, 44px 44px, 44px 44px;
}
.cfs-flow-board {
  position: relative;
  width: 1520px;
  height: 760px;
  margin: 0;
}
.cfs-edges-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 2;
}
.cfs-edge-group {
  pointer-events: auto;
  cursor: pointer;
}
.cfs-edge-hit {
  fill: none;
  stroke: transparent;
  stroke-width: 16px;
}
.cfs-edge-shadow {
  fill: none;
  stroke: rgba(4, 7, 14, 0.78);
  stroke-width: 6px;
}
.cfs-edge-path {
  fill: none;
  stroke: rgba(229, 191, 108, 0.88);
  stroke-width: 2.6px;
  transition: stroke 0.14s, stroke-width 0.14s;
}
.cfs-edge-group:hover .cfs-edge-path,
.cfs-edge-group.selected .cfs-edge-path {
  stroke: #fef08a;
  stroke-width: 3.4px;
}
.cfs-edge-del-bg {
  fill: rgba(24, 14, 18, 0.94);
  stroke: rgba(248, 113, 113, 0.82);
  stroke-width: 1.5px;
  opacity: 0;
  transition: opacity 0.14s;
}
.cfs-edge-del-txt {
  fill: #fecaca;
  font-size: 11px;
  font-weight: 800;
  text-anchor: middle;
  dominant-baseline: central;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.14s;
}
.cfs-edge-group:hover .cfs-edge-del-bg,
.cfs-edge-group:hover .cfs-edge-del-txt {
  opacity: 1;
}
.cfs-wire-draft {
  fill: none;
  stroke: #38bdf8;
  stroke-width: 2.6px;
  stroke-dasharray: 7 5;
}

/* Warren Report Parchment/Brass Node Cards */
.cfs-node-card {
  position: absolute;
  width: ${Mo}px;
  height: ${Pd}px;
  border-radius: 10px;
  background: linear-gradient(165deg, #27221d 0%, #171a24 100%);
  border: 1.5px solid rgba(223, 195, 125, 0.62);
  box-shadow: 0 12px 26px rgba(0, 0, 0, 0.56), inset 0 1px 0 rgba(255, 240, 200, 0.18);
  z-index: 4;
  display: flex;
  flex-direction: column;
  overflow: visible;
  -webkit-user-select: none;
  user-select: none;
  touch-action: none;
  cursor: grab;
  transition: border-color 0.14s, box-shadow 0.14s;
}
.cfs-node-card:hover {
  border-color: #fbe9bb;
}
.cfs-node-card.selected {
  border-color: #fde047;
  box-shadow: 0 0 0 2px rgba(250, 204, 21, 0.32), 0 14px 32px rgba(0, 0, 0, 0.68);
  z-index: 8;
}
.cfs-node-card.linking-target {
  border-color: #38bdf8;
  box-shadow: 0 0 0 2px rgba(56, 189, 248, 0.45), 0 14px 30px rgba(0, 0, 0, 0.66);
  cursor: crosshair;
}
.cfs-node-card.dragging {
  cursor: grabbing;
  z-index: 12;
  opacity: 0.96;
}

.cfs-node-ribbon {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 5px 9px;
  background: linear-gradient(90deg, rgba(164, 122, 42, 0.42), rgba(40, 32, 24, 0.85));
  border-bottom: 1px solid rgba(223, 195, 125, 0.36);
  border-radius: 8px 8px 0 0;
}
.cfs-node-roman {
  font-family: Georgia, "Cinzel", serif;
  font-size: 11px;
  font-weight: 800;
  color: #fde68a;
  letter-spacing: 0.08em;
}
.cfs-node-tags {
  display: flex;
  align-items: center;
  gap: 4px;
}
.cfs-start-seal {
  font-size: 9px;
  font-weight: 800;
  padding: 1px 6px;
  border-radius: 999px;
  background: rgba(185, 28, 28, 0.72);
  border: 1px solid rgba(252, 165, 165, 0.65);
  color: #fef2f2;
  text-transform: uppercase;
}

.cfs-node-mid {
  position: relative;
  flex: 1;
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 7px 10px;
  min-height: 0;
}
.cfs-node-thumb {
  width: 52px;
  height: 46px;
  border-radius: 6px;
  object-fit: cover;
  border: 1px solid rgba(223, 195, 125, 0.56);
  background: #0d1320;
  flex-shrink: 0;
  pointer-events: none;
}
.cfs-node-text {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.cfs-node-title {
  font-family: Georgia, serif;
  font-size: 12.5px;
  font-weight: 700;
  color: #fff6dc;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.cfs-node-sub {
  font-size: 10px;
  color: #cbd5e1;
}

.cfs-node-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 5px 9px 7px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}
.cfs-micro-btn {
  height: 22px;
  padding: 0 8px;
  border-radius: 6px;
  border: 1px solid rgba(223, 195, 125, 0.42);
  background: rgba(15, 21, 35, 0.9);
  color: #e2e8f0;
  font-size: 10px;
  font-weight: 700;
  cursor: pointer;
}
.cfs-micro-btn:hover {
  border-color: #fde047;
  color: #fef08a;
}
.cfs-micro-btn.active {
  border-color: #38bdf8;
  background: rgba(14, 116, 144, 0.55);
  color: #e0f2fe;
}

/* Input & Output Brass Ports */
.cfs-port {
  position: absolute;
  top: ${Eo-9}px;
  width: 18px;
  height: 18px;
  border-radius: 999px;
  border: 2px solid #f7d98b;
  background: #1a2236;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.72);
  padding: 0;
  cursor: crosshair;
  z-index: 6;
  transition: transform 0.12s, background 0.12s;
}
.cfs-port.in {
  left: -9px;
}
.cfs-port.out {
  right: -9px;
  background: radial-gradient(circle, #fde047 0%, #a16207 75%);
}
.cfs-port:hover {
  transform: scale(1.24);
}
.cfs-port.in.highlight {
  background: #38bdf8;
  border-color: #e0f2fe;
  transform: scale(1.3);
}

/* World Map Placement View (WYSIWYG matching 16:9 WorldMapUI) */
.cfs-map-wrap {
  flex: 1;
  min-height: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 12px;
  background: #090d16;
  overflow: hidden;
}
.cfs-map-stage {
  position: relative;
  aspect-ratio: 16 / 9;
  width: min(100%, calc((100vh - 150px) * 16 / 9));
  max-height: 100%;
  border-radius: 12px;
  border: 1.5px solid rgba(223, 195, 125, 0.65);
  box-shadow: 0 18px 44px rgba(0, 0, 0, 0.75);
  overflow: hidden;
  background: #131c2e url('./assets/bg/world-map-juno.webp') center/cover no-repeat;
}
html.quality-4g .cfs-map-stage {
  background-image: url('./assets-mobile/bg/world-map-juno.webp');
}
.cfs-map-routes {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 2;
}
.cfs-map-line-bg {
  fill: none;
  stroke: rgba(10, 15, 28, 0.68);
  stroke-width: 7px;
  stroke-linecap: round;
  vector-effect: non-scaling-stroke;
}
.cfs-map-line {
  fill: none;
  stroke: #fde047;
  stroke-width: 3.4px;
  stroke-linecap: round;
  vector-effect: non-scaling-stroke;
}
.cfs-map-pin {
  position: absolute;
  transform: translate(-50%, -50%);
  border: none;
  background: transparent;
  padding: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
  cursor: grab;
  z-index: 5;
  -webkit-user-select: none;
  user-select: none;
  touch-action: none;
}
.cfs-map-pin.dragging {
  cursor: grabbing;
  z-index: 12;
}
.cfs-map-pin.selected .cfs-map-ring {
  border-color: #fde047;
  box-shadow: 0 0 0 3px rgba(250, 204, 21, 0.42), 0 8px 22px rgba(0, 0, 0, 0.75);
}
.cfs-map-ring {
  width: 56px;
  height: 56px;
  border-radius: 999px;
  border: 2.5px solid rgba(223, 195, 125, 0.85);
  overflow: hidden;
  background: #0f172a;
  box-shadow: 0 8px 18px rgba(0, 0, 0, 0.65);
  pointer-events: none;
}
.cfs-map-ring img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.cfs-map-label {
  padding: 3px 9px;
  border-radius: 999px;
  background: rgba(14, 20, 34, 0.94);
  border: 1px solid rgba(223, 195, 125, 0.72);
  color: #fef8e8;
  font-size: 11px;
  font-weight: 700;
  white-space: nowrap;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  pointer-events: none;
}
.cfs-map-label strong {
  font-family: Georgia, serif;
  color: #fde047;
}

/* Right Inspector Form */
.cfs-field {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 10px;
  border-radius: 9px;
  background: rgba(14, 19, 32, 0.72);
  border: 1px solid rgba(223, 195, 125, 0.24);
}
.cfs-label {
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #d4b97c;
}
.cfs-input,
.cfs-select {
  width: 100%;
  height: 32px;
  padding: 0 9px;
  border-radius: 7px;
  border: 1px solid rgba(223, 195, 125, 0.42);
  background: rgba(8, 12, 22, 0.92);
  color: #f8f5ec;
  font-size: 12px;
}
.cfs-check {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: #f3ead8;
  cursor: pointer;
}
.cfs-route-chip {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 5px 8px;
  border-radius: 7px;
  background: rgba(24, 34, 54, 0.9);
  border: 1px solid rgba(223, 195, 125, 0.36);
  font-size: 11.5px;
}
.cfs-route-chip button {
  border: none;
  background: transparent;
  color: #fca5a5;
  cursor: pointer;
  font-weight: 800;
}
.cfs-nudge-grid {
  display: grid;
  grid-template-columns: repeat(3, 32px);
  gap: 4px;
  justify-content: center;
}
.cfs-nudge-grid button {
  height: 28px;
  border-radius: 6px;
  border: 1px solid rgba(223, 195, 125, 0.42);
  background: rgba(20, 29, 48, 0.92);
  color: #fef3c7;
  cursor: pointer;
}
.cfs-nudge-grid button:hover {
  border-color: #fde047;
}
.cfs-coords-readout {
  text-align: center;
  font-size: 11px;
  color: #bae6fd;
  font-variant-numeric: tabular-nums;
}

/* Mobile drawer toggle & close controls (hidden on desktop) */
.cfs-mob-toggle,
.cfs-mob-close {
  display: none;
}
.cfs-drawer-scrim {
  display: none;
  position: absolute;
  inset: 0;
  z-index: 18;
  background: rgba(5, 8, 16, 0.62);
}

/* Smooth touch scroll defaults */
.cfs-flow-scroll {
  -webkit-overflow-scrolling: touch;
  overscroll-behavior: contain;
  touch-action: pan-x pan-y;
}
.cfs-side-scroll {
  -webkit-overflow-scrolling: touch;
  overscroll-behavior: contain;
}

/* Touch hit areas & targets */
html.is-touch .cfs-btn,
html.is-touch .cfs-tab,
html.is-touch .cfs-btn.small,
html.is-touch .cfs-input,
html.is-touch .cfs-select {
  min-height: 44px;
}
html.is-touch .cfs-micro-btn {
  min-height: 36px;
  padding: 0 10px;
  font-size: 11px;
}
html.is-touch .cfs-nudge-grid {
  grid-template-columns: repeat(3, 44px);
  gap: 6px;
}
html.is-touch .cfs-nudge-grid button {
  height: 44px;
  font-size: 16px;
}
html.is-touch .cfs-route-chip button {
  min-width: 36px;
  min-height: 36px;
}
html.is-touch .cfs-port::after {
  content: "";
  position: absolute;
  inset: -13px;
}
html.is-touch .cfs-edge-hit {
  stroke-width: 28px;
}
html.is-touch .cfs-edge-del-bg,
html.is-touch .cfs-edge-del-txt {
  opacity: 0.78;
}

@media (pointer: coarse) {
  .cfs-btn,
  .cfs-tab,
  .cfs-btn.small,
  .cfs-input,
  .cfs-select {
    min-height: 44px;
  }
  .cfs-nudge-grid {
    grid-template-columns: repeat(3, 44px);
    gap: 6px;
  }
  .cfs-nudge-grid button {
    height: 44px;
    font-size: 16px;
  }
  .cfs-port::after {
    content: "";
    position: absolute;
    inset: -13px;
  }
  .cfs-edge-hit {
    stroke-width: 28px;
  }
  .cfs-edge-del-bg,
  .cfs-edge-del-txt {
    opacity: 0.78;
  }
}

/* Compact / Drawer layout for phones (landscape & portrait) and narrow viewports */
html.is-short #${Xn} {
  height: var(--app-h, 100dvh);
}
html.is-short .cfs-top {
  flex-wrap: nowrap;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  overscroll-behavior: contain;
  scrollbar-width: none;
  padding: max(6px, env(safe-area-inset-top, 0px)) max(10px, env(safe-area-inset-right, 0px)) 6px max(10px, env(safe-area-inset-left, 0px));
  gap: 8px;
}
html.is-short .cfs-top::-webkit-scrollbar {
  display: none;
}
html.is-short .cfs-top-left,
html.is-short .cfs-top-right,
html.is-short .cfs-tabs {
  flex-wrap: nowrap;
  flex-shrink: 0;
  gap: 6px;
}
html.is-short .cfs-title-block {
  display: none;
}
html.is-short .cfs-btn,
html.is-short .cfs-tab {
  min-height: 44px;
  height: 44px;
  white-space: nowrap;
  flex-shrink: 0;
  font-size: 11.5px;
  padding: 0 11px;
}
html.is-short .cfs-status-pill {
  flex-shrink: 0;
  white-space: nowrap;
}
html.is-short .cfs-body {
  position: relative;
  grid-template-columns: minmax(0, 1fr);
}
html.is-short .cfs-mob-toggle,
html.is-short .cfs-mob-close {
  display: inline-flex;
}
html.is-short .cfs-mob-close {
  min-width: 44px;
  min-height: 44px;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  border: 1px solid rgba(223, 195, 125, 0.55);
  background: rgba(14, 21, 36, 0.94);
  color: #f8f5ec;
  font-size: 18px;
  cursor: pointer;
}
html.is-short .cfs-side {
  display: none;
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  width: min(300px, 84vw);
  z-index: 22;
  padding-left: env(safe-area-inset-left, 0px);
  box-shadow: 12px 0 36px rgba(0, 0, 0, 0.72);
}
html.is-short .cfs-side.right {
  left: auto;
  right: 0;
  padding-left: 0;
  padding-right: env(safe-area-inset-right, 0px);
  box-shadow: -12px 0 36px rgba(0, 0, 0, 0.72);
}
html.is-short .cfs-side.open {
  display: flex;
}
html.is-short .cfs-drawer-scrim.open {
  display: block;
}
html.is-short .cfs-canvas-bar {
  padding: 5px 10px;
  font-size: 10.5px;
  gap: 6px;
}
html.is-short .cfs-map-wrap {
  padding: 6px max(10px, env(safe-area-inset-right, 0px)) max(6px, env(safe-area-inset-bottom, 0px)) max(10px, env(safe-area-inset-left, 0px));
}
html.is-short .cfs-map-stage {
  width: min(100%, calc((var(--app-h, 100dvh) - 108px) * 16 / 9));
}
html.is-short .cfs-map-ring {
  width: 44px;
  height: 44px;
}
html.is-short .cfs-map-label {
  font-size: 10.5px;
  padding: 2px 7px;
}

@media (max-width: 960px), (max-height: 500px) {
  #${Xn} {
    height: var(--app-h, 100dvh);
  }
  .cfs-top {
    flex-wrap: nowrap;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    overscroll-behavior: contain;
    padding: max(6px, env(safe-area-inset-top, 0px)) max(10px, env(safe-area-inset-right, 0px)) 6px max(10px, env(safe-area-inset-left, 0px));
    gap: 8px;
  }
  .cfs-top-left, .cfs-top-right, .cfs-tabs {
    flex-wrap: nowrap;
    flex-shrink: 0;
    gap: 6px;
  }
  .cfs-title-block { display: none; }
  .cfs-btn, .cfs-tab { white-space: nowrap; flex-shrink: 0; }
  .cfs-body {
    position: relative;
    grid-template-columns: minmax(0, 1fr);
  }
  .cfs-mob-toggle, .cfs-mob-close { display: inline-flex; }
  .cfs-mob-close {
    min-width: 44px;
    min-height: 44px;
    align-items: center;
    justify-content: center;
    border-radius: 999px;
    border: 1px solid rgba(223, 195, 125, 0.55);
    background: rgba(14, 21, 36, 0.94);
    color: #f8f5ec;
    font-size: 18px;
    cursor: pointer;
  }
  .cfs-side {
    display: none;
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    width: min(300px, 84vw);
    z-index: 22;
    padding-left: env(safe-area-inset-left, 0px);
    box-shadow: 12px 0 36px rgba(0, 0, 0, 0.72);
  }
  .cfs-side.right {
    left: auto;
    right: 0;
    padding-left: 0;
    padding-right: env(safe-area-inset-right, 0px);
    box-shadow: -12px 0 36px rgba(0, 0, 0, 0.72);
  }
  .cfs-side.open { display: flex; }
  .cfs-drawer-scrim.open { display: block; }
  .cfs-map-stage {
    width: min(100%, calc((var(--app-h, 100dvh) - 110px) * 16 / 9));
  }
  .cfs-map-ring { width: 44px; height: 44px; }
}
`,Co=class{constructor(e){S(this,"cb");S(this,"root");S(this,"visible",!1);S(this,"stages",[]);S(this,"projectStageIds",new Set);S(this,"graph",Kt());S(this,"viewMode","flow");S(this,"selectedId",null);S(this,"linkingFromId",null);S(this,"dirty",!1);S(this,"saving",!1);S(this,"mobilePanel","none");S(this,"dragNodeId",null);S(this,"dragStartMouseX",0);S(this,"dragStartMouseY",0);S(this,"dragOrigX",0);S(this,"dragOrigY",0);S(this,"dragMoved",!1);S(this,"wireStartId",null);S(this,"wirePointerX",0);S(this,"wirePointerY",0);S(this,"mapDragId",null);S(this,"mapDragMoved",!1);S(this,"onGlobalPointerMove",e=>{if(this.visible){if(this.dragNodeId){let t=e.clientX-this.dragStartMouseX,a=e.clientY-this.dragStartMouseY;(Math.abs(t)>4||Math.abs(a)>4)&&(this.dragMoved=!0);let n=this.graph.nodes.find(i=>i.stageId===this.dragNodeId);if(n){n.flowX=Math.max(16,Math.min(1520-Mo-16,Math.round(this.dragOrigX+t))),n.flowY=Math.max(16,Math.min(760-Pd-16,Math.round(this.dragOrigY+a)));let i=this.root.querySelector(`.cfs-node-card[data-node-id="${CSS.escape(n.stageId)}"]`);i&&(i.style.left=`${n.flowX}px`,i.style.top=`${n.flowY}px`,i.classList.add("dragging")),this.updateFlowEdgesInDom()}return}if(this.wireStartId){let t=this.root.querySelector("#cfsFlowBoard");if(t){let a=t.getBoundingClientRect();this.wirePointerX=e.clientX-a.left,this.wirePointerY=e.clientY-a.top,this.updateFlowEdgesInDom()}return}if(this.mapDragId){let t=this.root.querySelector("#cfsMapStage"),a=this.graph.nodes.find(n=>n.stageId===this.mapDragId);if(t&&a){let n=t.getBoundingClientRect(),i=(e.clientX-n.left)/Math.max(1,n.width)*100,r=(e.clientY-n.top)/Math.max(1,n.height)*100;a.mapX=Math.max(4,Math.min(96,Math.round(i*10)/10)),a.mapY=Math.max(8,Math.min(90,Math.round(r*10)/10)),this.mapDragMoved=!0;let o=this.root.querySelector(`.cfs-map-pin[data-map-id="${CSS.escape(a.stageId)}"]`);o&&(o.style.left=`${a.mapX}%`,o.style.top=`${a.mapY}%`,o.classList.add("dragging")),this.updateMapRoutesInDom();let l=this.root.querySelector("#cfsCoordsReadout");l&&(l.textContent=`X ${a.mapX.toFixed(1)}% \u2022 Y ${a.mapY.toFixed(1)}%`)}}}});S(this,"onGlobalPointerUp",e=>{if(this.visible){if(this.dragNodeId){let t=this.dragMoved,a=this.dragNodeId;this.dragNodeId=null,this.dragMoved=!1,this.root.querySelectorAll(".cfs-node-card.dragging").forEach(n=>n.classList.remove("dragging")),t&&(this.markDirty(!0),this.render(),this.announce(`N\xF3 ${a} reposicionado.`));return}if(this.wireStartId){let t=this.wireStartId;this.wireStartId=null;let i=document.elementFromPoint(e.clientX,e.clientY)?.closest("[data-node-id]")?.dataset.nodeId??null;if(i&&i!==t){let r=Wi(this.graph,t,i);r.ok?(this.graph=r.graph,this.cb.onPlaySfx?.("equip"),this.markDirty(),this.announce("Rota conectada.")):(this.cb.onToast?.(r.reason??"N\xE3o foi poss\xEDvel ligar estas fases.",2800),this.render())}else this.updateFlowEdgesInDom();return}if(this.mapDragId){let t=this.mapDragMoved,a=this.mapDragId;this.mapDragId=null,this.mapDragMoved=!1,this.root.querySelectorAll(".cfs-map-pin.dragging").forEach(n=>n.classList.remove("dragging")),t&&(this.markDirty(!0),this.render(),this.announce(`Posi\xE7\xE3o no mapa de ${a} atualizada.`))}}});this.cb=e,this.ensureStyles(),this.root=this.buildRoot(),document.body.appendChild(this.root),window.addEventListener("pointermove",this.onGlobalPointerMove),window.addEventListener("pointerup",this.onGlobalPointerUp),window.addEventListener("pointercancel",this.onGlobalPointerUp)}ensureStyles(){if(Tt(),document.getElementById(Id))return;let e=document.createElement("style");e.id=Id,e.textContent=Cp,document.head.appendChild(e)}buildRoot(){let e=document.getElementById(Xn);e&&e.remove();let t=document.createElement("div");return t.id=Xn,t.className="hidden",t}show(e){if(this.stages=[...e.stages],this.projectStageIds=new Set(e.projectStageIds??[]),this.graph=Nt(e.graph),this.viewMode=e.initialView??this.viewMode,e.focusStageId&&this.graph.nodes.some(t=>t.stageId===e.focusStageId))this.selectedId=e.focusStageId;else if(!this.selectedId||!this.graph.nodes.some(t=>t.stageId===this.selectedId)){let t=Ra(this.graph);this.selectedId=t[0]?.stageId??null}this.linkingFromId=null,this.dirty=!1,this.visible=!0,this.root.classList.remove("hidden"),this.render()}updateData(e){this.stages=[...e.stages],e.projectStageIds&&(this.projectStageIds=new Set(e.projectStageIds)),e.graph&&(this.graph=Nt(e.graph)),e.focusStageId&&(this.selectedId=e.focusStageId),this.visible&&this.render()}hide(){this.visible=!1,this.mobilePanel="none",this.linkingFromId=null,this.dragNodeId=null,this.wireStartId=null,this.mapDragId=null,this.root.classList.add("hidden")}isVisible(){return this.visible}getStageById(e){return this.stages.find(t=>t.id===e)}getThumb(e){if(e?.paintedBackdrop?.imageUrl)return e.paintedBackdrop.imageUrl;if(e&&fa[e.id]){if(e.id==="cliff-of-harpies")return"./assets/bg/stage1-penhasco-clean.webp";if(e.id==="broken-wind-bridge")return"./assets/bg/stage2-ponte-clean.webp";if(e.id==="shattered-sky-altar")return"./assets/bg/stage3-altar-clean.webp"}return"./assets/bg/stage1-penhasco-clean.webp"}announce(e){let t=this.root.querySelector(".cfs-sr-live");t&&(t.textContent=e)}markDirty(e=!1){this.dirty=!0;let t=this.root.querySelector("#cfsDirtyPill");t&&(t.textContent="\u25CF Altera\xE7\xF5es n\xE3o salvas",t.classList.add("dirty")),e||this.render()}async handleSave(){if(this.saving)return;this.saving=!0,this.cb.onPlaySfx?.("equip");let e=await vl(this.graph);this.saving=!1,e.ok?(this.dirty=!1,this.cb.onGraphSaved(Nt(this.graph)),this.cb.onToast?.(e.savedToDisk?"\u{1F4BE} Fluxograma e mapa salvos em assets/stages/campaign.json!":"\u{1F4BE} Fluxograma salvo localmente no navegador!",3200),this.render()):this.cb.onToast?.(`Falha ao salvar campanha: ${e.error??"erro desconhecido"}`,3500)}buildBezier(e,t,a,n){let i=Math.max(55,Math.abs(a-e)*.45);return{d:`M ${e} ${t} C ${e+i} ${t}, ${a-i} ${n}, ${a} ${n}`,mx:(e+a)/2,my:(t+n)/2}}updateFlowEdgesInDom(){let e=this.root.querySelector("#cfsEdgesSvg");if(!e)return;let t=new Map(this.graph.nodes.map(n=>[n.stageId,n])),a=`
      <defs>
        <marker id="cfsArrow" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#f7d98b" />
        </marker>
      </defs>
    `;for(let n of this.graph.nodes)for(let i of n.nextIds){let r=t.get(i);if(!r)continue;let o=n.flowX+Mo,l=n.flowY+Eo,d=r.flowX,c=r.flowY+Eo,{d:p,mx:m,my:u}=this.buildBezier(o,l,d,c);a+=`
          <g class="cfs-edge-group" data-edge-from="${W(n.stageId)}" data-edge-to="${W(i)}">
            <path d="${p}" class="cfs-edge-hit" />
            <path d="${p}" class="cfs-edge-shadow" />
            <path d="${p}" class="cfs-edge-path" marker-end="url(#cfsArrow)" />
            <circle cx="${m}" cy="${u}" r="9.5" class="cfs-edge-del-bg" />
            <text x="${m}" y="${u}" class="cfs-edge-del-txt">\xD7</text>
          </g>
        `}if(this.wireStartId){let n=t.get(this.wireStartId);if(n){let{d:i}=this.buildBezier(n.flowX+Mo,n.flowY+Eo,this.wirePointerX,this.wirePointerY);a+=`<path d="${i}" class="cfs-wire-draft" />`}}e.innerHTML=a,e.querySelectorAll(".cfs-edge-group").forEach(n=>{n.addEventListener("click",i=>{i.stopPropagation();let r=n.dataset.edgeFrom,o=n.dataset.edgeTo;!r||!o||(this.cb.onPlaySfx?.("undo"),this.graph=ls(this.graph,r,o),this.markDirty())})})}updateMapRoutesInDom(){let e=this.root.querySelector("#cfsMapRoutesSvg");if(!e)return;let t=new Map(this.graph.nodes.map(n=>[n.stageId,n])),a="";for(let n of this.graph.nodes)for(let i of n.nextIds){let r=t.get(i);if(!r)continue;let o=(n.mapX+r.mapX)/2,l=Math.min(n.mapY,r.mapY)-9;a+=`
          <path d="M ${n.mapX} ${n.mapY} Q ${o} ${l} ${r.mapX} ${r.mapY}" class="cfs-map-line-bg" />
          <path d="M ${n.mapX} ${n.mapY} Q ${o} ${l} ${r.mapX} ${r.mapY}" class="cfs-map-line" />
        `}e.innerHTML=a}render(){let e=Ra(this.graph),t=new Map;e.forEach((d,c)=>{t.set(d.stageId,{order:c+1,roman:Ui(c+1)})});let a=new Set(this.graph.nodes.map(d=>d.stageId)),n=this.selectedId?this.graph.nodes.find(d=>d.stageId===this.selectedId)??null:null,i=n?this.getStageById(n.stageId):void 0,r=this.stages.map(d=>{let c=a.has(d.id),p=t.get(d.id),m=!!fa[d.id],h=this.projectStageIds.has(d.id)?"Pasta":m?"Oficial":"Custom",b=d.spawns.filter(g=>g.team==="enemy").length;return`
          <div class="cfs-lib-card ${this.selectedId===d.id?"selected":""}">
            <div class="cfs-lib-top">
              <img class="cfs-lib-thumb" src="${W(this.getThumb(d))}" alt="" />
              <div class="cfs-lib-meta">
                <span class="cfs-lib-name">${W(Mt(d.name))}</span>
                <div class="cfs-lib-sub">
                  <span>${d.gridSize}\xD7${d.gridSize} \u2022 ${b} in.</span>
                  <span class="cfs-badge ${c?"in-flow":"off-flow"}">${c&&p?`Cap. ${p.roman}`:h}</span>
                </div>
              </div>
            </div>
            <div class="cfs-lib-actions">
              ${c?`<button type="button" class="cfs-btn small" data-lib-select="${W(d.id)}">Focar</button>`:`<button type="button" class="cfs-btn small primary" data-lib-add="${W(d.id)}">+ No Mapa</button>`}
              <button type="button" class="cfs-btn small" data-lib-edit="${W(d.id)}">\u270E Editar</button>
            </div>
          </div>
        `}).join(""),o="";if(this.viewMode==="flow"){let d=this.graph.nodes.map(c=>{let p=this.getStageById(c.stageId),m=t.get(c.stageId),u=p?Mt(p.name):c.stageId,h=p?p.spawns.filter(k=>k.team==="enemy").length:0,b=p?.maxDeploy??3,f=this.selectedId===c.stageId,g=!!this.linkingFromId&&this.linkingFromId!==c.stageId&&!li(this.graph,this.linkingFromId,c.stageId),v=this.linkingFromId===c.stageId;return`
            <article
              class="cfs-node-card ${f?"selected":""} ${g?"linking-target":""}"
              style="left:${c.flowX}px;top:${c.flowY}px"
              data-node-id="${W(c.stageId)}"
              tabindex="0"
              aria-label="Cap\xEDtulo ${m?.roman??"?"} ${W(u)}"
            >
              <button
                type="button"
                class="cfs-port in"
                data-port-in="${W(c.stageId)}"
                title="Entrada de rota"
                aria-label="Entrada de rota de ${W(u)}"
              ></button>
              <button
                type="button"
                class="cfs-port out"
                data-port-out="${W(c.stageId)}"
                title="Arraste at\xE9 outra fase para criar liga\xE7\xE3o"
                aria-label="Sa\xEDda de rota de ${W(u)}"
              ></button>

              <div class="cfs-node-ribbon">
                <span class="cfs-node-roman">CAP. ${m?.roman??"?"}</span>
                <div class="cfs-node-tags">
                  ${c.isStart?'<span class="cfs-start-seal">In\xEDcio</span>':""}
                </div>
              </div>

              <div class="cfs-node-mid">
                <img class="cfs-node-thumb" src="${W(this.getThumb(p))}" alt="" draggable="false" />
                <div class="cfs-node-text">
                  <div class="cfs-node-title">${W(u)}</div>
                  <div class="cfs-node-sub">${p?`${p.gridSize}\xD7${p.gridSize} \u2022 ${h} in. \u2022 M\xE1x ${b}`:"JSON ausente"}</div>
                </div>
              </div>

              <div class="cfs-node-foot">
                <button type="button" class="cfs-micro-btn" data-node-edit="${W(c.stageId)}">\u270E Editar</button>
                <button type="button" class="cfs-micro-btn ${v?"active":""}" data-node-link="${W(c.stageId)}">
                  ${v?"Clique no destino...":"Ligar \u2192"}
                </button>
              </div>
            </article>
          `}).join("");o=`
        <div class="cfs-canvas-bar">
          <span>
            <strong>Fluxograma de Rotas:</strong> Arraste os cards para ordenar \u2022 Arraste da bolinha dourada <strong>Sa\xEDda</strong> para conectar \u2022 Clique em uma linha para remover
          </span>
          <span>${this.graph.nodes.length} fases no fluxo</span>
        </div>
        <div class="cfs-flow-scroll juno-scroll">
          <div id="cfsFlowBoard" class="cfs-flow-board">
            <svg id="cfsEdgesSvg" class="cfs-edges-svg" viewBox="0 0 1520 760"></svg>
            ${d}
          </div>
        </div>
      `}else{let d=e.map((c,p)=>{let m=this.getStageById(c.stageId),u=m?Mt(m.name):c.stageId;return`
            <button
              type="button"
              class="cfs-map-pin ${this.selectedId===c.stageId?"selected":""}"
              style="left:${c.mapX}%;top:${c.mapY}%"
              data-map-id="${W(c.stageId)}"
              aria-label="Mover ${W(u)} no mapa"
            >
              <div class="cfs-map-ring">
                <img src="${W(this.getThumb(m))}" alt="" draggable="false" />
              </div>
              <div class="cfs-map-label">
                <strong>${Ui(p+1)}</strong>
                <span>${W(u)}</span>
              </div>
            </button>
          `}).join("");o=`
        <div class="cfs-canvas-bar">
          <span>
            <strong>Cartografia de Juno:</strong> Arraste os medalh\xF5es sobre o continente para escolher onde cada fase aparece no Mapa do Jogo
          </span>
          <span>${e.length} marcadores ativos</span>
        </div>
        <div class="cfs-map-wrap">
          <div id="cfsMapStage" class="cfs-map-stage">
            <svg id="cfsMapRoutesSvg" class="cfs-map-routes" viewBox="0 0 100 100" preserveAspectRatio="none"></svg>
            ${d}
          </div>
        </div>
      `}let l="";if(!n)l=`
        <div class="cfs-field" style="color:#94a3b8;font-size:12px;line-height:1.5">
          Selecione uma fase no fluxograma ou no mapa ao lado para configurar conex\xF5es, regi\xE3o, fase inicial e coordenadas no continente.
        </div>
      `;else{let d=t.get(n.stageId),c=ul(this.graph,n.stageId),p=this.graph.nodes.filter(m=>m.stageId!==n.stageId&&!n.nextIds.includes(m.stageId)&&!li(this.graph,n.stageId,m.stageId));l=`
        <div class="cfs-field">
          <span class="cfs-label">Cap\xEDtulo ${d?.roman??"?"}</span>
          <strong style="font-family:Georgia,serif;font-size:14.5px;color:#fff8e6">${W(i?Mt(i.name):n.stageId)}</strong>
          <div style="display:flex;gap:6px;margin-top:4px">
            <button id="cfsInspEditBtn" type="button" class="cfs-btn small" style="flex:1;justify-content:center">\u270E Abrir Editor</button>
            <button id="cfsInspPreviewBtn" type="button" class="cfs-btn small primary" style="flex:1;justify-content:center">\u25B6 Testar Fase</button>
          </div>
        </div>

        <div class="cfs-field">
          <span class="cfs-label">Progress\xE3o &amp; Regi\xE3o</span>
          <label class="cfs-check">
            <input id="cfsInspStartCheck" type="checkbox" ${n.isStart?"checked":""} />
            <span>Liberada desde o in\xEDcio (Ponto Inicial)</span>
          </label>
          <input
            id="cfsInspRegionInput"
            type="text"
            class="cfs-input"
            placeholder="Ex: Borda Sul \u2022 Manh\xE3"
            value="${W(n.region??i?.subtitle??"")}"
          />
        </div>

        <div class="cfs-field">
          <span class="cfs-label">Entradas (Desbloqueada por)</span>
          ${c.length===0?'<span style="font-size:11px;color:#94a3b8">Nenhuma fase anterior (raiz).</span>':c.map(m=>{let u=this.getStageById(m),h=t.get(m);return`<div class="cfs-route-chip"><span>${h?`Cap. ${h.roman} \u2014 `:""}${W(u?Mt(u.name):m)}</span></div>`}).join("")}
        </div>

        <div class="cfs-field">
          <span class="cfs-label">Sa\xEDdas (Libera ao vencer)</span>
          ${n.nextIds.length===0?'<span style="font-size:11px;color:#94a3b8">Fim de rota. Escolha abaixo ou puxe a linha no fluxograma.</span>':n.nextIds.map(m=>{let u=this.getStageById(m),h=t.get(m);return`
                      <div class="cfs-route-chip">
                        <span>\u2192 ${h?`Cap. ${h.roman} \u2014 `:""}${W(u?Mt(u.name):m)}</span>
                        <button type="button" data-unlink-to="${W(m)}" title="Remover liga\xE7\xE3o">\xD7</button>
                      </div>
                    `}).join("")}
          ${p.length>0?`<div style="display:flex;gap:6px;margin-top:4px">
                   <select id="cfsAddNextSelect" class="cfs-select">
                     ${p.map(m=>{let u=this.getStageById(m.stageId),h=t.get(m.stageId);return`<option value="${W(m.stageId)}">${h?`Cap. ${h.roman}: `:""}${W(u?Mt(u.name):m.stageId)}</option>`}).join("")}
                   </select>
                   <button id="cfsAddNextBtn" type="button" class="cfs-btn small">+ Ligar</button>
                 </div>`:""}
        </div>

        <div class="cfs-field">
          <span class="cfs-label">Coordenada no Mapa</span>
          <div id="cfsCoordsReadout" class="cfs-coords-readout">
            X ${n.mapX.toFixed(1)}% \u2022 Y ${n.mapY.toFixed(1)}%
          </div>
          <div class="cfs-nudge-grid" role="group" aria-label="Ajuste fino no mapa">
            <span></span>
            <button type="button" data-nudge="0,-1.5" aria-label="Mover para cima">\u2191</button>
            <span></span>
            <button type="button" data-nudge="-1.5,0" aria-label="Mover para esquerda">\u2190</button>
            <button type="button" id="cfsShowOnMapBtn" title="Ir para aba Mapa">\u{1F4CD}</button>
            <button type="button" data-nudge="1.5,0" aria-label="Mover para direita">\u2192</button>
            <span></span>
            <button type="button" data-nudge="0,1.5" aria-label="Mover para baixo">\u2193</button>
            <span></span>
          </div>
        </div>

        <button id="cfsRemoveNodeBtn" type="button" class="cfs-btn danger small" style="justify-content:center">
          \u2715 Remover do Fluxo da Campanha
        </button>
      `}this.root.innerHTML=`
      <div class="cfs-sr-live cfs-visually-hidden" aria-live="polite"></div>

      <header class="cfs-top">
        <div class="cfs-top-left">
          <button id="cfsBackBtn" type="button" class="cfs-btn">\u2190 Voltar ao Mapa</button>
          <div class="cfs-title-block">
            <span class="cfs-kicker">Warren Report \u2022 Cartografia</span>
            <h1 class="cfs-title">FLUXOGRAMA DE CAMPANHA</h1>
          </div>
          <div class="cfs-tabs" role="tablist" aria-label="Modo de edi\xE7\xE3o da campanha">
            <button type="button" role="tab" aria-selected="${this.viewMode==="flow"}" class="cfs-tab ${this.viewMode==="flow"?"active":""}" data-view="flow">
              \u25C8 Fluxograma
            </button>
            <button type="button" role="tab" aria-selected="${this.viewMode==="map"}" class="cfs-tab ${this.viewMode==="map"?"active":""}" data-view="map">
              \u{1F5FA} Mapa do Continente
            </button>
          </div>
        </div>

        <div class="cfs-top-right">
          <span id="cfsDirtyPill" class="cfs-status-pill ${this.dirty?"dirty":""}">
            ${this.dirty?"\u25CF Altera\xE7\xF5es n\xE3o salvas":"\u2713 Sincronizado"}
          </span>
          <button id="cfsAutoLayoutBtn" type="button" class="cfs-btn" title="Reorganizar fluxograma automaticamente">
            \u2726 Auto-Organizar
          </button>
          <button id="cfsResetGraphBtn" type="button" class="cfs-btn" title="Restaurar campanha oficial (I, II, III)">
            \u21BA Padr\xE3o
          </button>
          <button id="cfsOpenEditorBtn" type="button" class="cfs-btn">
            \u2694 Editor de Fases
          </button>
          <button id="cfsSaveBtn" type="button" class="cfs-btn primary">
            \u{1F4BE} Salvar Campanha
          </button>
          <button id="cfsMobLibBtn" type="button" class="cfs-btn cfs-mob-toggle" aria-expanded="${this.mobilePanel==="library"}">
            \u2630 Fases
          </button>
          <button id="cfsMobInspBtn" type="button" class="cfs-btn cfs-mob-toggle" aria-expanded="${this.mobilePanel==="inspector"}">
            \u2699 Inspetor
          </button>
        </div>
      </header>

      <div class="cfs-body">
        <div id="cfsDrawerScrim" class="cfs-drawer-scrim ${this.mobilePanel!=="none"?"open":""}"></div>

        <aside class="cfs-side ${this.mobilePanel==="library"?"open":""}" aria-label="Biblioteca de fases">
          <div class="cfs-side-head">
            <h2>Fases (${this.stages.length})</h2>
            <div style="display:flex;align-items:center;gap:6px">
              <button id="cfsNewStageBtn" type="button" class="cfs-btn small primary">+ Nova Fase</button>
              <button type="button" class="cfs-mob-close" data-close-drawer aria-label="Fechar biblioteca">\xD7</button>
            </div>
          </div>
          <div class="cfs-side-scroll juno-scroll">
            ${r}
          </div>
        </aside>

        <main class="cfs-stage-area">
          ${o}
        </main>

        <aside class="cfs-side right ${this.mobilePanel==="inspector"?"open":""}" aria-label="Propriedades do cap\xEDtulo">
          <div class="cfs-side-head">
            <h2>Inspetor</h2>
            <button type="button" class="cfs-mob-close" data-close-drawer aria-label="Fechar inspetor">\xD7</button>
          </div>
          <div class="cfs-side-scroll juno-scroll">
            ${l}
          </div>
        </aside>
      </div>
    `,this.updateFlowEdgesInDom(),this.updateMapRoutesInDom(),this.bindEvents()}bindEvents(){this.root.querySelector("#cfsBackBtn")?.addEventListener("click",()=>{this.cb.onPlaySfx?.("click"),this.dirty&&this.cb.onGraphSaved(Nt(this.graph)),this.cb.onBack()}),this.root.querySelectorAll("[data-view]").forEach(e=>{e.addEventListener("click",()=>{let t=e.dataset.view;t&&t!==this.viewMode&&(this.cb.onPlaySfx?.("click"),this.viewMode=t,this.linkingFromId=null,this.render())})}),this.root.querySelector("#cfsAutoLayoutBtn")?.addEventListener("click",()=>{this.cb.onPlaySfx?.("click"),this.graph=fl(this.graph),this.markDirty()}),this.root.querySelector("#cfsResetGraphBtn")?.addEventListener("click",()=>{this.cb.onPlaySfx?.("undo"),this.graph=Kt(this.stages),this.selectedId=this.graph.nodes[0]?.stageId??null,this.linkingFromId=null,this.markDirty()}),this.root.querySelector("#cfsOpenEditorBtn")?.addEventListener("click",()=>{this.cb.onPlaySfx?.("click"),this.cb.onOpenEditor(this.selectedId??void 0)}),this.root.querySelector("#cfsNewStageBtn")?.addEventListener("click",()=>{this.cb.onPlaySfx?.("click"),this.cb.onCreateNewStage()}),this.root.querySelector("#cfsSaveBtn")?.addEventListener("click",()=>{this.handleSave()}),this.root.querySelector("#cfsMobLibBtn")?.addEventListener("click",()=>{this.cb.onPlaySfx?.("click"),this.mobilePanel=this.mobilePanel==="library"?"none":"library",this.render()}),this.root.querySelector("#cfsMobInspBtn")?.addEventListener("click",()=>{this.cb.onPlaySfx?.("click"),this.mobilePanel=this.mobilePanel==="inspector"?"none":"inspector",this.render()}),this.root.querySelector("#cfsDrawerScrim")?.addEventListener("click",()=>{this.mobilePanel="none",this.render()}),this.root.querySelectorAll("[data-close-drawer]").forEach(e=>{e.addEventListener("click",()=>{this.mobilePanel="none",this.render()})}),this.root.querySelectorAll("[data-lib-select]").forEach(e=>{e.addEventListener("click",()=>{this.selectedId=e.dataset.libSelect??null,this.cb.onPlaySfx?.("click"),this.render()})}),this.root.querySelectorAll("[data-lib-add]").forEach(e=>{e.addEventListener("click",()=>{let t=e.dataset.libAdd,a=t?this.getStageById(t):void 0;a&&(this.cb.onPlaySfx?.("equip"),this.graph=Xi(this.graph,a,{afterStageId:this.selectedId??void 0}),this.selectedId=a.id,this.markDirty())})}),this.root.querySelectorAll("[data-lib-edit]").forEach(e=>{e.addEventListener("click",()=>{let t=e.dataset.libEdit;this.cb.onPlaySfx?.("click"),this.cb.onOpenEditor(t)})}),this.root.querySelectorAll(".cfs-node-card").forEach(e=>{let t=e.dataset.nodeId;e.addEventListener("pointerdown",a=>{if(a.button!==0||a.target.closest("button"))return;if(this.linkingFromId&&this.linkingFromId!==t){let r=Wi(this.graph,this.linkingFromId,t);this.linkingFromId=null,r.ok?(this.graph=r.graph,this.cb.onPlaySfx?.("equip"),this.markDirty()):(this.cb.onToast?.(r.reason??"Liga\xE7\xE3o recusada.",2600),this.render());return}let i=this.graph.nodes.find(r=>r.stageId===t);i&&(this.selectedId=t,this.dragNodeId=t,this.dragStartMouseX=a.clientX,this.dragStartMouseY=a.clientY,this.dragOrigX=i.flowX,this.dragOrigY=i.flowY,this.dragMoved=!1,this.root.querySelectorAll(".cfs-node-card").forEach(r=>{r.classList.toggle("selected",r.dataset.nodeId===t)}))}),e.addEventListener("click",a=>{a.target.closest("button")||this.dragMoved||(this.selectedId=t,this.render())})}),this.root.querySelectorAll("[data-port-out]").forEach(e=>{e.addEventListener("pointerdown",t=>{if(t.button!==0)return;t.stopPropagation();let a=e.dataset.portOut;this.wireStartId=a,this.selectedId=a;let n=this.root.querySelector("#cfsFlowBoard");if(n){let i=n.getBoundingClientRect();this.wirePointerX=t.clientX-i.left,this.wirePointerY=t.clientY-i.top,this.updateFlowEdgesInDom()}})}),this.root.querySelectorAll("[data-node-edit]").forEach(e=>{e.addEventListener("click",t=>{t.stopPropagation(),this.cb.onPlaySfx?.("click"),this.cb.onOpenEditor(e.dataset.nodeEdit)})}),this.root.querySelectorAll("[data-node-link]").forEach(e=>{e.addEventListener("click",t=>{t.stopPropagation();let a=e.dataset.nodeLink;this.linkingFromId=this.linkingFromId===a?null:a,this.selectedId=a,this.cb.onPlaySfx?.("click"),this.render()})}),this.root.querySelectorAll(".cfs-map-pin").forEach(e=>{let t=e.dataset.mapId;e.addEventListener("pointerdown",a=>{a.button===0&&(this.selectedId=t,this.mapDragId=t,this.mapDragMoved=!1,this.root.querySelectorAll(".cfs-map-pin").forEach(n=>{n.classList.toggle("selected",n.dataset.mapId===t)}))}),e.addEventListener("keydown",a=>{let n=this.graph.nodes.find(o=>o.stageId===t);if(!n)return;let i=0,r=0;a.key==="ArrowLeft"?i=-1.5:a.key==="ArrowRight"?i=1.5:a.key==="ArrowUp"?r=-1.5:a.key==="ArrowDown"&&(r=1.5),!(i===0&&r===0)&&(a.preventDefault(),n.mapX=Math.max(4,Math.min(96,Math.round((n.mapX+i)*10)/10)),n.mapY=Math.max(8,Math.min(90,Math.round((n.mapY+r)*10)/10)),this.markDirty())})}),this.root.querySelector("#cfsInspEditBtn")?.addEventListener("click",()=>{this.selectedId&&this.cb.onOpenEditor(this.selectedId)}),this.root.querySelector("#cfsInspPreviewBtn")?.addEventListener("click",()=>{this.selectedId&&(this.dirty&&this.cb.onGraphSaved(Nt(this.graph)),this.cb.onOpenStagePreview(this.selectedId))}),this.root.querySelector("#cfsInspStartCheck")?.addEventListener("change",e=>{let t=this.graph.nodes.find(a=>a.stageId===this.selectedId);t&&(t.isStart=e.target.checked||void 0,!t.isStart&&!this.graph.nodes.some(a=>a.isStart)&&(t.isStart=!0,e.target.checked=!0,this.cb.onToast?.("Pelo menos uma fase precisa ser Ponto Inicial.",2200)),this.markDirty())}),this.root.querySelector("#cfsInspRegionInput")?.addEventListener("change",e=>{let t=this.graph.nodes.find(n=>n.stageId===this.selectedId);if(!t)return;let a=e.target.value.trim();t.region=a||void 0,this.markDirty(!0)}),this.root.querySelectorAll("[data-unlink-to]").forEach(e=>{e.addEventListener("click",()=>{!this.selectedId||!e.dataset.unlinkTo||(this.cb.onPlaySfx?.("undo"),this.graph=ls(this.graph,this.selectedId,e.dataset.unlinkTo),this.markDirty())})}),this.root.querySelector("#cfsAddNextBtn")?.addEventListener("click",()=>{let e=this.root.querySelector("#cfsAddNextSelect");if(!this.selectedId||!e?.value)return;let t=Wi(this.graph,this.selectedId,e.value);t.ok?(this.graph=t.graph,this.cb.onPlaySfx?.("equip"),this.markDirty()):this.cb.onToast?.(t.reason??"N\xE3o foi poss\xEDvel ligar.",2500)}),this.root.querySelectorAll("[data-nudge]").forEach(e=>{e.addEventListener("click",()=>{let t=this.graph.nodes.find(i=>i.stageId===this.selectedId);if(!t||!e.dataset.nudge)return;let[a,n]=e.dataset.nudge.split(",").map(Number);t.mapX=Math.max(4,Math.min(96,Math.round((t.mapX+a)*10)/10)),t.mapY=Math.max(8,Math.min(90,Math.round((t.mapY+n)*10)/10)),this.markDirty()})}),this.root.querySelector("#cfsShowOnMapBtn")?.addEventListener("click",()=>{this.viewMode="map",this.render()}),this.root.querySelector("#cfsRemoveNodeBtn")?.addEventListener("click",()=>{if(!this.selectedId)return;if(this.graph.nodes.length<=1){this.cb.onToast?.("Mantenha pelo menos 1 fase na campanha.",2200);return}this.cb.onPlaySfx?.("undo"),this.graph=Yi(this.graph,this.selectedId);let e=Ra(this.graph);this.selectedId=e[0]?.stageId??null,this.markDirty()})}};var Ls=class{constructor(e,t={}){S(this,"tracks",new Map);S(this,"phase","idle");S(this,"tapSlop");S(this,"longPressMs");S(this,"longPressEnabled");S(this,"pinchStartDist",0);S(this,"pinchPrevDist",0);S(this,"pinchPrevCx",0);S(this,"pinchPrevCy",0);S(this,"cb");this.cb=e,this.tapSlop=t.tapSlop??10,this.longPressMs=t.longPressMs??480,this.longPressEnabled=t.longPress??!0}get state(){return this.phase}get activePointers(){return this.tracks.size}down(e,t,a,n,i="touch"){if(this.tracks.set(e,{id:e,x0:t,y0:a,x:t,y:a,t0:n,pointerType:i}),this.tracks.size===1){this.phase="pending",this.cb.press?.({x:t,y:a,pointerType:i});return}this.tracks.size===2&&(this.phase==="dragging"&&this.cb.dragCancel?.(),this.beginPinch())}move(e,t,a,n){let i=this.tracks.get(e);if(!i)return;let r=i.x,o=i.y;if(i.x=t,i.y=a,this.phase==="pending"){if(Math.hypot(t-i.x0,a-i.y0)>this.tapSlop){this.phase="dragging";let l={x:i.x0,y:i.y0,pointerType:i.pointerType};this.cb.dragStart?.(l),this.cb.dragMove?.({x:t,y:a,pointerType:i.pointerType},t-i.x0,a-i.y0)}return}if(this.phase==="dragging"){this.cb.dragMove?.({x:t,y:a,pointerType:i.pointerType},t-r,a-o);return}this.phase==="pinching"&&this.emitPinch()}up(e,t,a,n){let i=this.tracks.get(e);if(!i)return;i.x=t,i.y=a;let r={x:t,y:a,pointerType:i.pointerType};if(this.phase==="pending"){this.tracks.delete(e),this.phase="idle";let o=n-i.t0;!this.longPressEnabled||o<this.longPressMs?this.cb.tap?.(r):this.cb.longPress?.(r);return}if(this.phase==="dragging"){this.tracks.delete(e),this.phase="idle",this.cb.dragEnd?.(r);return}if(this.phase==="longpressed"){this.tracks.delete(e),this.phase="idle";return}if(this.phase==="pinching"){this.tracks.delete(e),this.tracks.size<2?(this.cb.pinchEnd?.(),this.phase=this.tracks.size===0?"idle":"settling"):this.beginPinch();return}this.tracks.delete(e),this.tracks.size===0&&(this.phase="idle")}cancel(e){this.tracks.has(e)&&(this.tracks.delete(e),this.phase==="dragging"&&this.cb.dragCancel?.(),this.phase==="pinching"&&this.tracks.size<2&&this.cb.pinchEnd?.(),this.phase=this.tracks.size===0?"idle":"settling")}poll(e){if(!this.longPressEnabled||this.phase!=="pending"||this.tracks.size!==1)return;let t=this.tracks.values().next().value;e-t.t0>=this.longPressMs&&(this.phase="longpressed",this.cb.longPress?.({x:t.x,y:t.y,pointerType:t.pointerType}))}reset(){this.phase==="dragging"&&this.cb.dragCancel?.(),this.phase==="pinching"&&this.cb.pinchEnd?.(),this.tracks.clear(),this.phase="idle"}pair(){let e=this.tracks.values();return[e.next().value,e.next().value]}beginPinch(){let[e,t]=this.pair();this.phase="pinching",this.pinchStartDist=Math.max(1,Math.hypot(t.x-e.x,t.y-e.y)),this.pinchPrevDist=this.pinchStartDist,this.pinchPrevCx=(e.x+t.x)/2,this.pinchPrevCy=(e.y+t.y)/2,this.cb.pinchStart?.({scale:1,dScale:1,cx:this.pinchPrevCx,cy:this.pinchPrevCy,dx:0,dy:0})}emitPinch(){let[e,t]=this.pair(),a=Math.max(1,Math.hypot(t.x-e.x,t.y-e.y)),n=(e.x+t.x)/2,i=(e.y+t.y)/2,r={scale:a/this.pinchStartDist,dScale:a/this.pinchPrevDist,cx:n,cy:i,dx:n-this.pinchPrevCx,dy:i-this.pinchPrevCy};this.pinchPrevDist=a,this.pinchPrevCx=n,this.pinchPrevCy=i,this.cb.pinch?.(r)}};function Io(s,e,t={}){let a=new Set(t.pointerTypes??["touch","pen"]),n=new Ls(e,t),i=0,r=u=>{if(!t.local)return{x:u.clientX,y:u.clientY};let h=s.getBoundingClientRect();return{x:u.clientX-h.left,y:u.clientY-h.top}},o=()=>{window.clearTimeout(i),t.longPress!==!1&&(i=window.setTimeout(()=>n.poll(performance.now()),(t.longPressMs??480)+10))},l=u=>{if(!a.has(u.pointerType))return;try{s.setPointerCapture(u.pointerId)}catch{}let h=r(u);n.down(u.pointerId,h.x,h.y,performance.now(),u.pointerType),n.activePointers===1?o():window.clearTimeout(i)},d=u=>{if(!a.has(u.pointerType))return;let h=r(u);n.move(u.pointerId,h.x,h.y,performance.now()),n.state!=="pending"&&window.clearTimeout(i)},c=u=>{if(!a.has(u.pointerType))return;let h=r(u);n.up(u.pointerId,h.x,h.y,performance.now()),n.activePointers===0&&window.clearTimeout(i)},p=u=>{a.has(u.pointerType)&&(n.cancel(u.pointerId),window.clearTimeout(i))},m=u=>{(u.pointerType==="touch"||n.activePointers>0)&&u.preventDefault()};return s.addEventListener("pointerdown",l),s.addEventListener("pointermove",d),s.addEventListener("pointerup",c),s.addEventListener("pointercancel",p),s.addEventListener("lostpointercapture",p),s.addEventListener("contextmenu",m),()=>{window.clearTimeout(i),s.removeEventListener("pointerdown",l),s.removeEventListener("pointermove",d),s.removeEventListener("pointerup",c),s.removeEventListener("pointercancel",p),s.removeEventListener("lostpointercapture",p),s.removeEventListener("contextmenu",m)}}function Yn(s,e,t,a,n,i){let r=s.zoom;if(r<=0||e===r){s.zoom=e;return}let o=e/r,l=n/2+s.panX,d=i/2+s.panY;s.panX=t-n/2-(t-l)*o,s.panY=a-i/2-(a-d)*o,s.zoom=e}var Ip="juno-stage-editor-css-";function Rd(s){Tt();let e=`${Ip}${s}`;if(document.getElementById(e))return;let t=`#${s}`,a=`
${t} {
  --bg: #0b0f1b;
  --panel: #131929;
  --card: #182034;
  --card-2: #1e273d;
  --gold: #dfc37d;
  --gold-bright: #fae3a2;
  --border: rgba(223, 195, 125, 0.36);
  --border-soft: rgba(168, 182, 208, 0.22);
  --text: #f3ead8;
  --muted: #9aa7be;
  font-family: var(--juno-font-sans, "Segoe UI", "Inter", system-ui, -apple-system, sans-serif);
  color: var(--text);
  background: var(--bg);
}
${t} * { box-sizing: border-box; }
${t} .hidden { display: none !important; }
${t} .app {
  display: grid;
  grid-template-rows: 54px minmax(0, 1fr) 32px;
  grid-template-columns: 356px minmax(0, 1fr);
  width: 100%;
  height: 100%;
  overflow: hidden;
  background: var(--bg);
}

/* Top Bar (Tactics Ogre: Reborn Bronze & Slate Ribbon) */
${t} .topbar {
  grid-column: 1 / -1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 0 8px;
  background: linear-gradient(180deg, rgba(27, 33, 52, 0.98), rgba(13, 17, 29, 0.98));
  border-bottom: 1.5px solid rgba(229, 201, 132, 0.68);
  box-shadow: 0 6px 22px rgba(0, 0, 0, 0.52), inset 0 1px 0 rgba(255, 245, 212, 0.14);
  z-index: 6;
}
${t} .tb-group { display: flex; align-items: center; gap: 4px; flex-wrap: nowrap; min-width: 0; }
${t} .brand { display: flex; align-items: center; gap: 7px; padding-right: 4px; }
${t} .brand-mark {
  width: 24px; height: 24px; border-radius: 6px;
  background: linear-gradient(135deg, #fde68a, #b45309);
  color: #151218;
  font-family: Georgia, "Cinzel", serif; font-weight: 900; font-size: 13px;
  display: grid; place-items: center;
  box-shadow: 0 2px 8px rgba(217, 119, 6, 0.35);
}
${t} .brand h1 {
  margin: 0;
  font-family: Georgia, "Cinzel", serif;
  font-size: 12px;
  color: #fbe9bb;
  letter-spacing: 0.03em;
  white-space: nowrap;
}

${t} .btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 5px;
  border-radius: 8px; border: 1px solid var(--border);
  background: linear-gradient(155deg, rgba(30, 39, 60, 0.95), rgba(15, 20, 34, 0.98));
  color: var(--text);
  font-family: inherit; font-weight: 600; font-size: 11.4px;
  padding: 5px 10px; cursor: pointer; white-space: nowrap; text-decoration: none;
  transition: filter 0.12s, border-color 0.12s, transform 0.08s;
}
${t} .btn:hover { filter: brightness(1.14); border-color: var(--gold-bright); }
${t} .btn:active { transform: translateY(1px); }
${t} .btn-sm { padding: 4px 7px; font-size: 10.5px; }
${t} .btn-xs { padding: 3px 6.5px; font-size: 10.4px; border-radius: 6px; }
${t} .btn-gold {
  background: linear-gradient(110deg, #fae094 0%, #dca133 48%, #fff3c2 55%, #b87a14 100%);
  color: #16121a; border-color: #fef3c7; font-weight: 800;
}
${t} .btn-flow {
  border-color: rgba(56, 189, 248, 0.72);
  background: linear-gradient(145deg, rgba(14, 72, 112, 0.9), rgba(12, 29, 50, 0.96));
  color: #e0f2fe;
}
${t} .btn-danger {
  border-color: rgba(248, 113, 113, 0.45); color: #fecaca;
  background: linear-gradient(145deg, rgba(127, 29, 29, 0.56), rgba(69, 14, 14, 0.8));
}

${t} .coord-pill {
  padding: 2px 7px; border-radius: 999px; background: #0c1220;
  border: 1px solid var(--border); font-size: 10.5px; font-weight: 700;
  color: #fde68a; font-variant-numeric: tabular-nums;
  min-width: 72px; text-align: center; flex-shrink: 0;
}
${t} .disk-pill {
  padding: 2px 7px; border-radius: 999px; font-size: 10px; font-weight: 700;
  border: 1px solid var(--border-soft); background: #0c1220; white-space: nowrap;
  flex-shrink: 0;
}
${t} .disk-pill.online {
  border-color: rgba(52, 211, 153, 0.65); background: rgba(16, 185, 129, 0.14); color: #a7f3d0;
}
${t} .disk-pill.local {
  border-color: rgba(251, 191, 36, 0.52); background: rgba(245, 158, 11, 0.12); color: #fde68a;
}

/* Left Sidebar */
${t} .sidebar {
  grid-row: 2; grid-column: 1;
  background: var(--panel);
  border-right: 1px solid var(--border);
  display: flex; flex-direction: column;
  min-height: 0; overflow: hidden;
}
${t} .tabs {
  display: grid; grid-template-columns: repeat(5, 1fr); gap: 3px;
  padding: 6px 7px; background: #0c111e; border-bottom: 1px solid var(--border);
  flex-shrink: 0;
}
${t} .tab-btn {
  display: flex; flex-direction: column; align-items: center; gap: 2px;
  padding: 6px 3px; border-radius: 8px;
  border: 1px solid transparent; background: transparent;
  color: var(--muted); font-size: 10px; font-weight: 700; cursor: pointer;
}
${t} .tab-btn .t-ico { font-size: 14px; line-height: 1; }
${t} .tab-btn:hover { background: rgba(255, 255, 255, 0.05); color: var(--text); }
${t} .tab-btn.active {
  background: linear-gradient(180deg, rgba(229, 195, 125, 0.2), rgba(229, 195, 125, 0.06));
  border-color: var(--gold); color: var(--gold-bright);
}

${t} .tab-scroll {
  flex: 1; min-height: 0; overflow-y: auto;
  padding: 9px; display: flex; flex-direction: column; gap: 9px;
}
${t} .tab-scroll::-webkit-scrollbar { width: 6px; }
${t} .tab-scroll::-webkit-scrollbar-thumb { background: rgba(223, 195, 125, 0.35); border-radius: 99px; }

${t} .card {
  background: var(--card); border: 1px solid var(--border-soft);
  border-radius: 10px; padding: 9px 10px; display: flex; flex-direction: column; gap: 7px;
}
${t} .card.highlight { border-color: var(--gold); background: var(--card-2); }
${t} .card-head { display: flex; align-items: center; justify-content: space-between; gap: 6px; }
${t} .card h3 {
  margin: 0; font-family: Georgia, serif; font-size: 10.6px; letter-spacing: 0.06em; text-transform: uppercase;
  color: #ebd091; font-weight: 800;
}
${t} .hint { font-size: 10.3px; color: var(--muted); line-height: 1.38; }

${t} .row { display: flex; align-items: center; gap: 6px; }
${t} .row-between { display: flex; align-items: center; justify-content: space-between; gap: 6px; }
${t} .field { display: flex; flex-direction: column; gap: 3px; flex: 1; min-width: 0; }
${t} .field label { font-size: 10.2px; color: var(--muted); font-weight: 600; }

${t} .txt-inp, ${t} .num-inp, ${t} .sel-inp {
  width: 100%; background: #0c1220; border: 1px solid var(--border-soft);
  border-radius: 6px; color: var(--text); padding: 5px 7px; font-size: 11.4px;
  font-family: inherit;
}
${t} .txt-inp:focus, ${t} .num-inp:focus, ${t} .sel-inp:focus { outline: none; border-color: var(--gold); }
${t} input[type="range"] { width: 100%; accent-color: #eab308; cursor: pointer; margin: 0; }

${t} .thumb-wrap {
  position: relative; height: 74px; border-radius: 8px; overflow: hidden;
  border: 1px solid var(--border-soft);
  background: repeating-conic-gradient(#1b2538 0% 25%, #121a28 0% 50%) 0 0 / 16px 16px;
}
${t} .thumb-wrap img { width: 100%; height: 100%; object-fit: contain; display: block; }
${t} .ro-grid {
  display: grid; grid-template-columns: repeat(4, 1fr); gap: 5px;
  background: #0d1322; border-radius: 7px; padding: 6px; text-align: center;
  font-size: 10.4px; font-variant-numeric: tabular-nums;
}
${t} .ro-grid span { display: block; font-size: 9.2px; color: var(--muted); }
${t} .ro-grid strong { color: #fef08a; font-size: 11.5px; }

/* Tools & Brush */
${t} .tool-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 5px; }
${t} .tool-grid-2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 5px; }
${t} .tool-btn {
  display: flex; align-items: center; justify-content: center; gap: 4px;
  padding: 6px 5px; border-radius: 7px; border: 1px solid var(--border-soft);
  background: #121a2a; color: #dbe7f5; font-size: 10.8px; font-weight: 600; cursor: pointer;
}
${t} .tool-btn:hover { border-color: var(--gold); }
${t} .tool-btn.active {
  background: linear-gradient(135deg, rgba(234, 179, 8, 0.25), rgba(180, 83, 9, 0.25));
  border-color: var(--gold-bright); color: #fef08a;
}

${t} .brush-chips { display: flex; gap: 4px; flex: 1; }
${t} .chip-btn {
  flex: 1; padding: 4px 4px; border-radius: 6px;
  border: 1px solid var(--border-soft); background: #121a2a; color: #cbd5e1;
  font-size: 10.5px; font-weight: 700; cursor: pointer; text-align: center;
}
${t} .chip-btn:hover { border-color: var(--gold); }
${t} .chip-btn.active { background: rgba(234, 179, 8, 0.22); border-color: #fef08a; color: #fef08a; }

/* Calibration Rows */
${t} .cal-row {
  display: grid; grid-template-columns: 72px minmax(0, 1fr) 74px 46px;
  align-items: center; gap: 5px; font-size: 10.6px;
}
${t} .cal-row .cal-lbl { color: #cbd5e1; font-weight: 600; }
${t} .cal-row .num-inp { padding: 3px 5px; font-size: 10.8px; font-variant-numeric: tabular-nums; }
${t} .nudge-pair { display: flex; gap: 2px; }
${t} .nudge-btn {
  width: 21px; height: 22px; padding: 0; border-radius: 5px;
  border: 1px solid var(--border-soft); background: #1c283e; color: var(--text);
  font-weight: 800; cursor: pointer; font-size: 11px;
}
${t} .nudge-btn:hover { border-color: var(--gold); color: var(--gold-bright); }

/* Layers */
${t} .layers-list { display: flex; flex-direction: column; gap: 5px; max-height: 230px; overflow-y: auto; }
${t} .layer-item {
  display: grid; grid-template-columns: 14px 12px minmax(0, 1fr) auto; align-items: center; gap: 6px;
  padding: 5px 6px; border-radius: 8px;
  border: 1px solid var(--border-soft); background: #121b2b; cursor: pointer;
  position: relative; transition: border-color 0.12s, background 0.12s, opacity 0.12s;
}
${t} .layer-item.dragging { opacity: 0.42; border-style: dashed; border-color: var(--gold-bright); }
${t} .layer-item.drop-above { box-shadow: 0 -2px 0 0 #fef08a; }
${t} .layer-item.drop-below { box-shadow: 0 2px 0 0 #fef08a; }
${t} .drag-grip { cursor: grab; color: rgba(236, 201, 116, 0.65); font-size: 12px; line-height: 1; text-align: center; user-select: none; }
${t} .layer-item.active { background: linear-gradient(90deg, rgba(236, 201, 116, 0.18), rgba(28, 40, 62, 0.96)); border-color: var(--gold-bright); }
${t} .layer-item.locked { opacity: 0.78; }
${t} .layer-item.hidden-layer { opacity: 0.50; }
${t} .layer-color { width: 12px; height: 28px; border-radius: 4px; border: 1px solid rgba(255, 255, 255, 0.28); }
${t} .layer-mid { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
${t} .layer-top { display: flex; align-items: center; gap: 5px; }
${t} .layer-lvl { font-size: 9.8px; font-weight: 800; color: #fde68a; background: rgba(15, 23, 42, 0.9); padding: 1px 5px; border-radius: 4px; flex-shrink: 0; }
${t} .layer-name-inp {
  background: transparent; border: 1px solid transparent; border-radius: 4px;
  color: var(--text); font-weight: 700; font-size: 11px; padding: 1px 3px; width: 100%; min-width: 0;
}
${t} .layer-name-inp:focus { outline: none; background: #0d1422; border-color: var(--gold); }
${t} .layer-sub { font-size: 9.8px; color: var(--muted); font-variant-numeric: tabular-nums; }
${t} .layer-actions { display: flex; align-items: center; gap: 3px; }
${t} .icon-btn {
  width: 24px; height: 24px; padding: 0; border-radius: 6px;
  border: 1px solid var(--border-soft); background: #192438;
  color: #dbe7f5; font-size: 11.5px; cursor: pointer;
  display: inline-flex; align-items: center; justify-content: center;
}
${t} .icon-btn.on { background: rgba(234, 179, 8, 0.26); border-color: #fde047; color: #fef08a; }
${t} .icon-btn.off { opacity: 0.45; }
${t} .icon-btn.del:hover { border-color: #f87171; color: #fecaca; }

${t} .active-layer-bar {
  background: #101827; border: 1px solid rgba(223, 195, 125, 0.26);
  border-radius: 8px; padding: 7px 8px; display: flex; flex-direction: column; gap: 6px;
}
${t} .toggle-inline { display: inline-flex; align-items: center; gap: 4px; font-size: 10.5px; color: #dbe7f5; cursor: pointer; }

/* Entity Filter & Search */
${t} .ent-search-row { display: flex; align-items: center; gap: 5px; }
${t} .ent-search-inp {
  flex: 1; min-width: 0; padding: 5px 8px; border-radius: 6px;
  border: 1px solid var(--border-soft); background: #0d1422; color: var(--text);
  font-size: 11px;
}
${t} .ent-search-inp:focus { outline: none; border-color: var(--gold); }
${t} .ent-filter-bar { display: flex; flex-wrap: wrap; gap: 4px; }
${t} .ent-chip {
  padding: 3px 7px; border-radius: 999px; border: 1px solid var(--border-soft);
  background: #121b2b; color: var(--muted); font-size: 10px; font-weight: 700; cursor: pointer;
  transition: border-color 0.12s, background 0.12s, color 0.12s;
}
${t} .ent-chip:hover { border-color: var(--gold); color: var(--text); }
${t} .ent-chip.active {
  background: rgba(236, 201, 116, 0.22); border-color: var(--gold-bright); color: #fef08a;
}
${t} .ent-filter-empty { font-size: 10.6px; color: var(--muted); margin: 4px 0 0; text-align: center; }

/* Spawns List */
${t} .spawns-list { display: flex; flex-direction: column; gap: 5px; max-height: 220px; overflow-y: auto; }
${t} .spawn-row {
  display: flex; align-items: center; gap: 7px; padding: 5px 7px;
  border-radius: 7px; background: #121b2b; border: 1px solid var(--border-soft); cursor: pointer;
}
${t} .spawn-row:hover { border-color: var(--gold); }
${t} .spawn-row.enemy { border-color: rgba(239, 68, 68, 0.36); }
${t} .spawn-row img { width: 26px; height: 26px; border-radius: 5px; object-fit: cover; }
${t} .sr-meta { flex: 1; display: flex; flex-direction: column; font-size: 10.4px; min-width: 0; }
${t} .sr-meta span { color: var(--muted); }
${t} .sr-del { border: none; background: transparent; color: #fca5a5; cursor: pointer; font-weight: 800; padding: 2px 5px; }

/* Canvas Center */
${t} .canvas-wrap { position: relative; overflow: hidden; background: #0c1220; grid-row: 2; grid-column: 2; }
${t} #editorCanvas { display: block; width: 100%; height: 100%; cursor: crosshair; touch-action: none; }
${t} .view-bar {
  position: absolute; bottom: 12px; left: 50%; transform: translateX(-50%);
  display: flex; align-items: center; gap: 9px; flex-wrap: nowrap;
  padding: 6px 13px; border-radius: 999px;
  background: rgba(14, 20, 34, 0.92); border: 1px solid var(--border);
  backdrop-filter: blur(8px); font-size: 10.8px; white-space: nowrap;
}
${t} .view-bar label { display: inline-flex; align-items: center; gap: 4px; cursor: pointer; color: #e2e8f0; }
${t} .canvas-badge {
  position: absolute; top: 12px; left: 12px;
  padding: 5px 11px; border-radius: 999px;
  background: rgba(14, 20, 34, 0.88); border: 1px solid var(--border);
  font-size: 10.8px; color: #fde68a; pointer-events: none;
}
${t} #editorToast {
  position: absolute; top: 12px; left: 50%; transform: translateX(-50%);
  padding: 6px 14px; border-radius: 999px; font-size: 11.4px; font-weight: 700;
  background: rgba(20, 29, 48, 0.96); border: 1px solid var(--gold); color: #fef08a;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.45); z-index: 10; pointer-events: none; white-space: nowrap;
}
${t} #editorToast.err { border-color: #ef4444; color: #fecaca; }

/* Validation Footer */
${t} .footer {
  grid-column: 1 / -1; grid-row: 3;
  display: flex; align-items: center; justify-content: space-between; gap: 10px;
  padding: 0 14px; background: #101626; border-top: 1px solid var(--border); font-size: 10.8px;
}
${t} .val-pills { display: flex; align-items: center; gap: 7px; flex-wrap: nowrap; overflow: hidden; }
${t} .val-pill { padding: 2px 9px; border-radius: 999px; background: #1e293b; color: #e2e8f0; border: 1px solid var(--border-soft); white-space: nowrap; }
${t} .val-pill.ok { background: rgba(16, 185, 129, 0.16); border-color: rgba(110, 231, 183, 0.6); color: #a7f3d0; }
${t} .val-pill.warn { background: rgba(245, 158, 11, 0.18); border-color: rgba(252, 211, 77, 0.65); color: #fde68a; }
${t} .val-pill.err { background: rgba(239, 68, 68, 0.2); border-color: rgba(248, 113, 113, 0.7); color: #fecaca; }

/* Layer move buttons (\u25B2\u25BC) */
${t} .icon-btn.move-btn { font-size: 9.5px; width: 20px; }
${t} .icon-btn:disabled { opacity: 0.28; cursor: not-allowed; }

/* Mobile-only elements hidden on desktop */
${t} .mobile-only,
${t} .drawer-backdrop,
${t} .mobile-drawer-head,
${t} .mobile-drawer-actions,
${t} .mobile-toolbar,
${t} #drawerToggleBtn,
${t} #fullscreenBtn,
${t} #viewToggleBtn,
${t} #mobileCoordPill {
  display: none;
}

/* \u2500\u2500 MOBILE / TOUCH MODE (does NOT affect desktop) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
html.is-touch ${t} .app {
  --tb-h: 50px;
  position: relative;
  grid-template-rows: calc(var(--tb-h) + env(safe-area-inset-top)) minmax(0, 1fr);
  grid-template-columns: minmax(0, 1fr);
  width: 100%;
  height: 100vh;
  height: 100dvh;
  height: var(--app-h, 100dvh);
  overflow: hidden;
  overscroll-behavior: none;
}
html.is-touch.is-short ${t} .app {
  --tb-h: 48px;
}

html.is-touch ${t} .topbar {
  grid-column: 1 / -1;
  grid-row: 1;
  padding: env(safe-area-inset-top) max(8px, env(safe-area-inset-right)) 0 max(8px, env(safe-area-inset-left));
  gap: 6px;
  overflow: hidden;
}
html.is-touch ${t} .tb-group {
  gap: 4px;
  flex-shrink: 0;
}
html.is-touch ${t} .tb-group-left {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
}
html.is-touch ${t} .brand,
html.is-touch ${t} #diskBadge,
html.is-touch ${t} #newStageBtn,
html.is-touch ${t} #delStageBtn,
html.is-touch ${t} #sendToFlowBtn,
html.is-touch ${t} #importJsonBtn,
html.is-touch ${t} #exportJsonBtn,
html.is-touch ${t} #copyTsBtn,
html.is-touch ${t} #saveAndTestBtn,
html.is-touch ${t} #saveAndTestFuryBtn {
  display: none !important;
}
html.is-touch ${t} .tb-label {
  display: none;
}
html.is-touch ${t} #drawerToggleBtn,
html.is-touch ${t} #fullscreenBtn {
  display: inline-flex;
}
html.is-touch ${t} .topbar .btn {
  min-width: 44px;
  min-height: 44px;
  padding: 0 8px;
  font-size: 16px;
  border-radius: 10px;
}
html.is-touch ${t} #drawerToggleBtn.active {
  border-color: var(--gold-bright);
  background: rgba(234, 179, 8, 0.24);
  color: #fef08a;
}
html.is-touch ${t} #stagePicker {
  flex: 1 1 110px;
  min-width: 84px;
  max-width: 210px;
  min-height: 44px;
  height: 44px;
  font-size: 16px;
  padding: 0 8px;
  border-radius: 10px;
}
html.is-touch ${t} #cursorCoord {
  min-width: 82px;
  max-width: 170px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  padding: 4px 8px;
  font-size: 11px;
}
html.is-touch.is-narrow ${t} #cursorCoord,
html.is-touch.is-narrow ${t} .topbar #undoBtn,
html.is-touch.is-narrow ${t} .topbar #redoBtn {
  display: none !important;
}
html.is-touch.is-narrow ${t} #mobileCoordPill {
  display: inline-flex;
  align-items: center;
  position: absolute;
  top: 48px;
  left: max(8px, env(safe-area-inset-left));
  padding: 4px 10px;
  border-radius: 999px;
  background: rgba(12, 18, 32, 0.88);
  border: 1px solid var(--border);
  font-size: 11px;
  font-weight: 700;
  color: #fde68a;
  font-variant-numeric: tabular-nums;
  pointer-events: none;
  max-width: calc(100% - 76px);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  z-index: 4;
}

/* Fullscreen canvas */
html.is-touch ${t} .canvas-wrap {
  grid-column: 1 / -1;
  grid-row: 2;
  position: relative;
  min-height: 0;
  min-width: 0;
}
html.is-touch ${t} .footer {
  display: none;
}

/* Backdrop & Collapsible Drawer (landscape: left drawer) */
html.is-touch ${t} .drawer-backdrop {
  position: absolute;
  top: calc(var(--tb-h) + env(safe-area-inset-top));
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(4, 7, 15, 0.56);
  backdrop-filter: blur(2px);
  z-index: 30;
  display: block;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.2s ease;
}
html.is-touch ${t} .drawer-backdrop.open {
  opacity: 1;
  pointer-events: auto;
}
html.is-touch ${t} .sidebar {
  position: absolute;
  top: calc(var(--tb-h) + env(safe-area-inset-top));
  left: 0;
  bottom: 0;
  width: min(340px, 46vw);
  max-width: 92vw;
  min-width: 260px;
  z-index: 40;
  border-right: 1.5px solid var(--gold);
  box-shadow: 12px 0 36px rgba(0, 0, 0, 0.58);
  padding-left: env(safe-area-inset-left);
  padding-bottom: env(safe-area-inset-bottom);
  transform: translateX(-104%);
  transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1);
  grid-row: auto;
  grid-column: auto;
  will-change: transform;
}
html.is-touch ${t} .sidebar.open {
  transform: translateX(0);
}

/* Portrait: bottom sheet ~55% height */
html.is-touch.is-portrait ${t} .sidebar {
  top: auto;
  left: 0;
  right: 0;
  bottom: 0;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  height: 55%;
  height: min(55dvh, calc(var(--app-h, 100dvh) * 0.55));
  border-right: none;
  border-top: 1.5px solid var(--gold);
  border-radius: 16px 16px 0 0;
  box-shadow: 0 -12px 36px rgba(0, 0, 0, 0.62);
  padding-left: env(safe-area-inset-left);
  padding-right: env(safe-area-inset-right);
  padding-bottom: env(safe-area-inset-bottom);
  transform: translateY(104%);
}
html.is-touch.is-portrait ${t} .sidebar.open {
  transform: translateY(0);
}

/* Mobile Drawer Header & Quick File Actions */
html.is-touch ${t} .mobile-drawer-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 4px 8px 4px 12px;
  background: #0b101d;
  border-bottom: 1px solid var(--border-soft);
  flex-shrink: 0;
}
html.is-touch ${t} .mobile-drawer-head strong {
  font-family: Georgia, "Cinzel", serif;
  font-size: 12px;
  color: var(--gold-bright);
  letter-spacing: 0.04em;
}
html.is-touch ${t} #drawerCloseBtn {
  min-width: 44px;
  min-height: 44px;
  font-size: 16px;
}
html.is-touch ${t} .mobile-drawer-actions {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 6px 8px;
  background: #0f1626;
  border-bottom: 1px solid var(--border-soft);
  overflow-x: auto;
  flex-shrink: 0;
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;
}
html.is-touch ${t} .mobile-drawer-actions::-webkit-scrollbar { display: none; }
html.is-touch ${t} .mobile-drawer-actions .btn {
  min-height: 40px;
  min-width: 40px;
  padding: 0 10px;
  font-size: 12px;
  flex-shrink: 0;
}

/* Tabs & scroll container inside drawer */
html.is-touch ${t} .tabs {
  padding: 4px 5px;
  gap: 3px;
}
html.is-touch ${t} .tab-btn {
  min-height: 46px;
  padding: 4px 2px;
  font-size: 9.5px;
  justify-content: center;
}
html.is-touch ${t} .tab-btn .t-ico {
  font-size: 16px;
}
html.is-touch ${t} .tab-scroll {
  -webkit-overflow-scrolling: touch;
  overscroll-behavior: contain;
  padding: 9px 9px 18px;
}

/* Touch targets & iOS no-zoom inputs (>= 16px) */
html.is-touch ${t} .txt-inp,
html.is-touch ${t} .num-inp,
html.is-touch ${t} .sel-inp,
html.is-touch ${t} .ent-search-inp,
html.is-touch ${t} .layer-name-inp {
  font-size: 16px !important;
  min-height: 40px;
}
html.is-touch ${t} .btn,
html.is-touch ${t} .tool-btn,
html.is-touch ${t} .chip-btn,
html.is-touch ${t} .ent-chip,
html.is-touch ${t} .icon-btn,
html.is-touch ${t} .nudge-btn {
  min-height: 44px;
  min-width: 44px;
}
html.is-touch ${t} .tool-btn {
  font-size: 11.5px;
  padding: 6px 6px;
}
html.is-touch ${t} .chip-btn,
html.is-touch ${t} .ent-chip {
  padding: 6px 8px;
  font-size: 11.5px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
html.is-touch ${t} .toggle-inline {
  min-height: 36px;
  font-size: 12px;
  gap: 7px;
}
html.is-touch ${t} input[type="checkbox"] {
  width: 20px;
  height: 20px;
  accent-color: #eab308;
  flex-shrink: 0;
}
html.is-touch ${t} input[type="range"] {
  min-height: 36px;
}
html.is-touch ${t} input[type="range"]::-webkit-slider-thumb {
  width: 22px;
  height: 22px;
  border-radius: 50%;
}
html.is-touch ${t} .cal-row {
  grid-template-columns: 64px minmax(0, 1fr) 74px;
  gap: 6px;
}
html.is-touch ${t} .cal-row .nudge-pair {
  grid-column: 1 / -1;
  gap: 6px;
}
html.is-touch ${t} .cal-row .nudge-btn {
  flex: 1;
  min-height: 40px;
  font-size: 16px;
}

/* Layer items laid out cleanly in 2 rows for touch */
html.is-touch ${t} .layers-list {
  max-height: none;
}
html.is-touch ${t} .layer-item {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  padding: 8px;
}
html.is-touch ${t} .layer-item .drag-grip {
  display: none;
}
html.is-touch ${t} .layer-item .layer-color {
  height: 32px;
  flex-shrink: 0;
}
html.is-touch ${t} .layer-item .layer-mid {
  flex: 1 1 140px;
}
html.is-touch ${t} .layer-item .layer-actions {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 5px;
}
html.is-touch ${t} .layer-item .icon-btn {
  width: 100%;
  min-width: 0;
  min-height: 44px;
  font-size: 15px;
}
html.is-touch ${t} .sr-del {
  min-width: 44px;
  min-height: 44px;
  font-size: 16px;
}

/* Canvas overlays & collapsible view popover */
html.is-touch ${t} .canvas-badge {
  top: 8px;
  left: max(8px, env(safe-area-inset-left));
  font-size: 10.5px;
  padding: 4px 9px;
}
html.is-touch ${t} #editorToast {
  top: 8px;
  max-width: calc(100% - 112px);
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: 11.5px;
  padding: 6px 12px;
  z-index: 50;
}
html.is-touch ${t} #viewToggleBtn {
  display: inline-flex;
  position: absolute;
  top: 6px;
  right: max(8px, env(safe-area-inset-right));
  min-width: 44px;
  min-height: 44px;
  padding: 0;
  border-radius: 10px;
  background: rgba(14, 20, 34, 0.9);
  border: 1px solid var(--border);
  font-size: 18px;
  z-index: 8;
}
html.is-touch ${t} #viewToggleBtn.active {
  border-color: var(--gold-bright);
  background: rgba(234, 179, 8, 0.24);
  color: #fef08a;
}
html.is-touch ${t} .view-bar {
  display: none;
  position: absolute;
  top: 56px;
  right: max(8px, env(safe-area-inset-right));
  bottom: auto;
  left: auto;
  transform: none;
  flex-direction: column;
  align-items: stretch;
  gap: 4px;
  padding: 10px 12px;
  border-radius: 12px;
  max-height: calc(100% - 126px);
  overflow-y: auto;
  z-index: 9;
  min-width: 184px;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.55);
}
html.is-touch ${t} .view-bar.open {
  display: flex;
}
html.is-touch ${t} .view-bar label {
  min-height: 36px;
  font-size: 12.5px;
  gap: 8px;
}
html.is-touch ${t} .view-bar input[type="range"] {
  width: 96px !important;
}

/* Floating Mobile Toolbar */
html.is-touch ${t} .mobile-toolbar {
  display: flex;
  align-items: center;
  gap: 4px;
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  bottom: max(6px, env(safe-area-inset-bottom));
  max-width: calc(100% - 12px - env(safe-area-inset-left) - env(safe-area-inset-right));
  padding: 4px 6px;
  border-radius: 14px;
  background: rgba(12, 18, 32, 0.92);
  border: 1px solid var(--border);
  backdrop-filter: blur(10px);
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.55);
  overflow-x: auto;
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;
  z-index: 12;
  touch-action: pan-x;
}
html.is-touch ${t} .mobile-toolbar::-webkit-scrollbar { display: none; }
html.is-touch ${t} .mt-sep {
  width: 1px;
  height: 28px;
  background: rgba(223, 195, 125, 0.25);
  margin: 0 2px;
  flex-shrink: 0;
}
html.is-touch ${t} .mobile-toolbar .mt-btn {
  min-width: 44px;
  min-height: 44px;
  padding: 0 6px;
  border-radius: 10px;
  font-size: 16px;
  flex-shrink: 0;
}
html.is-touch ${t} .mobile-toolbar .mt-size {
  min-width: 40px;
  min-height: 44px;
  padding: 0 4px;
  border-radius: 10px;
  font-size: 12px;
  font-weight: 800;
  flex-shrink: 0;
}
`,n=document.createElement("style");n.id=e,n.textContent=a,document.head.appendChild(n)}function Ad(s){return`
  <div class="app">
    <header class="topbar">
      <div class="tb-group tb-group-left">
        ${s?'<button id="editorBackBtn" type="button" class="btn btn-sm" title="Voltar ao Jogo" aria-label="Voltar ao Jogo">\u2190 <span class="tb-label">Jogo</span></button>':'<a id="editorBackLink" href="./index.html" class="btn btn-sm" aria-label="Voltar ao Jogo">\u2190 <span class="tb-label">Jogo</span></a>'}
        <button id="drawerToggleBtn" type="button" class="btn btn-sm" aria-label="Abrir painel de ferramentas" aria-expanded="false" title="Painel">\u2630</button>
        <div class="brand">
          <span class="brand-mark">J</span>
          <h1>Editor de Fases</h1>
        </div>
        <select id="stagePicker" class="sel-inp" title="Carregar fase" aria-label="Selecionar fase" style="max-width:155px;min-width:110px"></select>
        <button id="newStageBtn" type="button" class="btn btn-sm">+ Nova</button>
        <button id="delStageBtn" type="button" class="btn btn-sm btn-danger hidden" title="Excluir fase salva selecionada">\u{1F5D1}</button>
      </div>

      <div class="tb-group">
        <button id="undoBtn" type="button" class="btn btn-sm" title="Desfazer (Ctrl+Z)" aria-label="Desfazer">\u21B6</button>
        <button id="redoBtn" type="button" class="btn btn-sm" title="Refazer (Ctrl+Y)" aria-label="Refazer">\u21B7</button>
        <div id="cursorCoord" class="coord-pill">\u2014</div>
        <span id="diskBadge" class="disk-pill local">\u25CF Local</span>
      </div>

      <div class="tb-group">
        <button id="saveStageBtn" type="button" class="btn btn-gold btn-sm" title="Salvar na pasta assets/stages/ (Ctrl+S)" aria-label="Salvar fase">\u{1F4BE} <span class="tb-label">Salvar</span></button>
        <button id="fullscreenBtn" type="button" class="btn btn-sm" title="Tela cheia" aria-label="Alternar tela cheia">\u26F6</button>
        ${s?'<button id="sendToFlowBtn" type="button" class="btn btn-flow btn-sm" title="Salvar fase e posicionar no Fluxograma / Mapa">\u25C8 Fluxo</button>':""}
        <button id="importJsonBtn" type="button" class="btn btn-sm">Importar</button>
        <input id="importJsonInput" type="file" accept=".json,application/json" class="hidden" />
        <button id="exportJsonBtn" type="button" class="btn btn-sm">Exportar</button>
        <button id="copyTsBtn" type="button" class="btn btn-sm">TS</button>
        <button id="saveAndTestBtn" type="button" class="btn btn-sm" style="border-color:#fef08a;color:#fef08a">\u25B6 Testar</button>
        <button id="saveAndTestFuryBtn" type="button" class="btn btn-sm" style="border-color:#fb923c;color:#fed7aa" title="Testar com F\xFAria 100%">\u26A1 F\xFAria</button>
      </div>
    </header>

    <div id="drawerBackdrop" class="drawer-backdrop" aria-hidden="true"></div>

    <aside id="editorSidebar" class="sidebar">
      <div class="mobile-drawer-head">
        <strong>Painel do Editor</strong>
        <button id="drawerCloseBtn" type="button" class="btn btn-sm" aria-label="Fechar painel">\u2715</button>
      </div>
      <div class="mobile-drawer-actions">
        <span id="mDiskBadge" class="disk-pill local">\u25CF Local</span>
        <button id="mNewStageBtn" type="button" class="btn btn-sm">+ Nova</button>
        <button id="mDelStageBtn" type="button" class="btn btn-sm btn-danger hidden" aria-label="Excluir fase">\u{1F5D1}</button>
        <button id="mImportJsonBtn" type="button" class="btn btn-sm">Importar</button>
        <button id="mExportJsonBtn" type="button" class="btn btn-sm">Exportar</button>
        <button id="mSaveAndTestBtn" type="button" class="btn btn-sm" style="border-color:#fef08a;color:#fef08a">\u25B6 Testar</button>
        <button id="mSaveAndTestFuryBtn" type="button" class="btn btn-sm" style="border-color:#fb923c;color:#fed7aa">\u26A1 F\xFAria</button>
        <button id="mCopyTsBtn" type="button" class="btn btn-sm">TS</button>
        ${s?'<button id="mSendToFlowBtn" type="button" class="btn btn-flow btn-sm">\u25C8 Fluxo</button>':""}
      </div>
      <nav class="tabs" role="tablist">
        <button type="button" class="tab-btn active" data-tab="images" role="tab"><span class="t-ico">\u{1F5BC}</span>Imagens</button>
        <button type="button" class="tab-btn" data-tab="calibrate" role="tab"><span class="t-ico">\u{1F4D0}</span>Calibrar</button>
        <button type="button" class="tab-btn" data-tab="tiles" role="tab"><span class="t-ico">\u{1F9F1}</span>Tiles</button>
        <button type="button" class="tab-btn" data-tab="terrain" role="tab"><span class="t-ico">\u26F0</span>Terreno</button>
        <button type="button" class="tab-btn" data-tab="entities" role="tab"><span class="t-ico">\u2694</span>Entidades</button>
      </nav>

      <!-- TAB 1: IMAGENS & CONFIG -->
      <div id="panel-images" class="tab-scroll tab-panel">
        <div class="card">
          <h3>Metadados da Fase</h3>
          <div class="field"><label>Nome</label><input id="metaName" type="text" class="txt-inp" /></div>
          <div class="field"><label>Subt\xEDtulo</label><input id="metaSub" type="text" class="txt-inp" /></div>
          <div class="row">
            <div class="field"><label>ID do Arquivo (.json)</label><input id="metaId" type="text" class="txt-inp" /></div>
            <div class="field" style="flex:0 0 112px">
              <label>Tema</label>
              <select id="metaTheme" class="sel-inp">
                <option value="morning">Manh\xE3</option>
                <option value="breezy">Vento</option>
                <option value="sunset">Ocaso</option>
              </select>
            </div>
          </div>
          <div class="row">
            <div class="field"><label>Turnos Limite</label><input id="metaTurnLimit" type="number" min="5" max="40" value="14" class="num-inp" /></div>
            <div class="field"><label>M\xE1x. Her\xF3is (Deploy)</label><input id="metaMaxDeploy" type="number" min="1" max="6" value="3" class="num-inp" /></div>
          </div>
          <div class="field">
            <label>M\xFAsica de Batalha</label>
            <select id="metaMusicTrack" class="sel-inp">
              <option value="">Autom\xE1tica pelo Tema</option>
              <option value="battle_cliff">Batalha \u2014 Penhasco (128 BPM)</option>
              <option value="battle_bridge">Batalha \u2014 Ponte (134 BPM)</option>
              <option value="battle_altar">Batalha \u2014 Altar (138 BPM)</option>
              <option value="battle_boss">Batalha \u2014 Boss (144 BPM)</option>
              <option value="morning">Ambiente \u2014 Manh\xE3</option>
              <option value="breezy">Ambiente \u2014 Vento</option>
              <option value="sunset">Ambiente \u2014 Ocaso</option>
            </select>
          </div>
        </div>

        <div class="card">
          <h3>Camada 1 \u2014 Fundo (Tela Inteira)</h3>
          <div class="thumb-wrap"><img id="bgThumb" alt="Fundo" /></div>
          <div class="row">
            <button id="bgUploadBtn" type="button" class="btn btn-gold btn-sm" style="flex:1">Subir Fundo</button>
            <button id="bgPresetBtn" type="button" class="btn btn-sm">C\xE9u Juno</button>
            <input id="bgFileInput" type="file" accept="image/*" class="hidden" />
          </div>
          <div class="field"><label>Caminho / URL</label><input id="bgUrlInp" type="text" class="txt-inp" /></div>
        </div>

        <div class="card">
          <h3>Camada 2 \u2014 Ch\xE3o / Ilha</h3>
          <div class="thumb-wrap"><img id="floorThumb" alt="Ch\xE3o" /></div>
          <div class="row">
            <button id="floorUploadBtn" type="button" class="btn btn-gold btn-sm" style="flex:1">Subir PNG/JPG</button>
            <button id="floorPresetBtn" type="button" class="btn btn-sm">Fases 1\u20135</button>
            <button id="floorClearBtn" type="button" class="btn btn-sm btn-danger">Limpar</button>
            <input id="floorFileInput" type="file" accept="image/*" class="hidden" />
          </div>
          <div style="font-size:10.5px;color:var(--muted);margin-top:-2px">Tamanho padr\xE3o: <b>2688\xD71512 (16:9)</b> \u2014 trava zoom e c\xE2mera dentro da imagem.</div>
          <div class="field"><label>Caminho / URL</label><input id="floorUrlInp" type="text" class="txt-inp" /></div>
          <div class="row">
            <div class="field">
              <label>Encaixe</label>
              <select id="floorFit" class="sel-inp">
                <option value="contain">Contain (PNG ilha)</option>
                <option value="cover">Cover (16:9 cheio)</option>
              </select>
            </div>
            <div class="field" style="flex:0 0 120px">
              <label>Opacidade (%)</label>
              <div class="row"><input id="floorOpacity" type="range" min="0.1" max="1" step="0.05" value="1" /><input id="floorOpacityNum" type="number" class="num-inp" style="width:52px" /></div>
            </div>
          </div>
          <div class="row">
            <div class="field"><label>Escala (%)</label><div class="row"><input id="floorScale" type="range" min="0.2" max="2.2" step="0.01" value="1" /><input id="floorScaleNum" type="number" class="num-inp" style="width:56px" /></div></div>
          </div>
          <div class="row">
            <div class="field"><label>Offset X</label><div class="row"><input id="floorOffX" type="range" min="-0.5" max="0.5" step="0.002" value="0" /><input id="floorOffXNum" type="number" step="0.005" class="num-inp" style="width:58px" /></div></div>
            <div class="field"><label>Offset Y</label><div class="row"><input id="floorOffY" type="range" min="-0.5" max="0.5" step="0.002" value="0" /><input id="floorOffYNum" type="number" step="0.005" class="num-inp" style="width:58px" /></div></div>
          </div>
        </div>
      </div>

      <!-- TAB 2: CALIBRAR -->
      <div id="panel-calibrate" class="tab-scroll tab-panel hidden">
        <div class="card">
          <div class="card-head">
            <h3>Calibra\xE7\xE3o 3D dos Eixos</h3>
            <button id="snapIsoBtn" type="button" class="btn btn-xs">Iso 2:1 Exato</button>
          </div>
          <div class="ro-grid" style="margin-bottom:6px">
            <div><span>Tile W</span><strong id="roTileW">\u2014</strong></div>
            <div><span>Tile H</span><strong id="roTileH">\u2014</strong></div>
            <div><span>Elev H</span><strong id="roElevH">\u2014</strong></div>
            <div><span>Propor\xE7\xE3o</span><strong id="roRatio">\u2014</strong></div>
          </div>
          <div class="row">
            <div class="field"><label>Passo</label><select id="calStepSel" class="sel-inp"><option value="0.0002">Ultra Fino (0.0002)</option><option value="0.001" selected>Fino (0.001)</option><option value="0.005">M\xE9dio (0.005)</option><option value="0.02">R\xE1pido (0.02)</option></select></div>
            <div class="field"><label>Eixos</label><select id="axisSpanSel" class="sel-inp"><option value="2">2 tiles</option><option value="4" selected>4 tiles</option><option value="8">8 tiles</option></select></div>
          </div>
          <div id="calControlsContainer" style="display:flex;flex-direction:column;gap:5px"></div>
          <div class="row" style="margin-top:4px">
            <button id="copyCalBtn" type="button" class="btn btn-xs btn-gold" style="flex:1">\u{1F4CB} Copiar Perspectiva</button>
            <button id="pasteCalBtn" type="button" class="btn btn-xs" style="flex:1">\u{1F4E5} Colar Perspectiva</button>
            <button id="resetCalBtn" type="button" class="btn btn-xs btn-danger">\u21BA</button>
          </div>
          <div class="row" style="margin-top:4px;align-items:center">
            <span style="font-size:10px;color:var(--muted);white-space:nowrap">Copiar de:</span>
            <button type="button" class="btn btn-xs" data-persp-preset="cliff-of-harpies" style="flex:1">Fase 1</button>
            <button type="button" class="btn btn-xs" data-persp-preset="broken-wind-bridge" style="flex:1">Fase 2</button>
            <button type="button" class="btn btn-xs" data-persp-preset="shattered-sky-altar" style="flex:1">Fase 3</button>
          </div>
        </div>

        <div class="card">
          <div class="card-head">
            <h3>Ajuste Fino por Andar</h3>
            <button id="resetAllElevOffBtn" type="button" class="btn btn-xs">Zerar</button>
          </div>
          <div id="elevOffsetsContainer" style="display:flex;flex-direction:column;gap:5px"></div>
        </div>

        <div id="calSelectedTileBox" class="card">
          <div class="card-head">
            <h3>Tile Selecionado</h3>
            <button id="clearAllTileOffBtn" type="button" class="btn btn-xs">Zerar Todos</button>
          </div>
          <div id="calSelTileTitle" class="hint">Nenhum tile selecionado</div>
          <div class="row">
            <input id="calSelTileOff" type="range" min="-0.3" max="0.3" step="0.001" value="0" disabled />
            <input id="calSelTileOffNum" type="number" step="0.001" value="0" class="num-inp" style="width:72px" disabled />
            <button id="calSelTileReset" type="button" class="btn btn-xs" disabled>0</button>
          </div>
        </div>
      </div>

      <!-- TAB 3: TILES & LAYERS -->
      <div id="panel-tiles" class="tab-scroll tab-panel hidden">
        <div class="card">
          <div class="card-head"><h3>Malha (Grid)</h3><div class="row"><button type="button" class="btn btn-xs" data-grid-preset="8">8</button><button type="button" class="btn btn-xs" data-grid-preset="10">10</button><button type="button" class="btn btn-xs" data-grid-preset="12">12</button><button type="button" class="btn btn-xs" data-grid-preset="16">16</button></div></div>
          <div class="row">
            <input id="gridSizeInput" type="number" min="4" max="24" value="10" class="num-inp" style="width:62px" />
            <button id="applyGridSizeBtn" type="button" class="btn btn-xs">Aplicar</button>
            <button id="makeIslandBtn" type="button" class="btn btn-xs">Ilha Base</button>
            <button id="clearAllTilesBtn" type="button" class="btn btn-xs btn-danger">Limpar Tudo</button>
          </div>
        </div>

        <div class="card">
          <div class="card-head"><h3>Pincel</h3><span id="brushBadge" style="font-size:10px;color:#fde68a;font-weight:700">1\xD71</span></div>
          <div class="row">
            <div class="brush-chips"><button type="button" class="chip-btn active" data-brush-size="1">1\xD71</button><button type="button" class="chip-btn" data-brush-size="2">2\xD72</button><button type="button" class="chip-btn" data-brush-size="3">3\xD73</button><button type="button" class="chip-btn" data-brush-size="5">5\xD75</button></div>
            <button type="button" class="chip-btn active" data-brush-shape="square" title="Quadrado">\u25A1</button>
            <button type="button" class="chip-btn" data-brush-shape="diamond" title="Losango">\u25C6</button>
          </div>
          <div class="tool-grid">
            <button type="button" class="tool-btn active" data-tool="tile-add">\uFF0B Tile</button>
            <button type="button" class="tool-btn" data-tool="tile-erase">\u2715 Apagar</button>
            <button type="button" class="tool-btn" data-tool="tile-fill">\u{1FAA3} Balde</button>
            <button type="button" class="tool-btn" data-tool="elev-up">\u25B2 Subir Z</button>
            <button type="button" class="tool-btn" data-tool="elev-down">\u25BC Descer Z</button>
            <button type="button" class="tool-btn" data-tool="tile-select">\u2316 Selecionar</button>
            <button type="button" class="tool-btn" data-tool="pan">\u270B Mover C\xE2mera</button>
          </div>
          <div class="row-between">
            <label class="toggle-inline"><input id="togGhostGrid" type="checkbox" checked /> Grade Fantasma</label>
            <label class="toggle-inline"><input id="togSoloFloor" type="checkbox" /> Solo</label>
            <label class="toggle-inline"><input id="togDimInactive" type="checkbox" checked /> Esmaecer</label>
          </div>
        </div>

        <div class="card">
          <div class="card-head">
            <h3>Andares (Layers)</h3>
            <div class="row">
              <button id="addFloorBtn" type="button" class="btn btn-xs btn-gold">+ Layer</button>
              <button id="showAllFloorsBtn" type="button" class="btn btn-xs">\u{1F441} All</button>
              <button id="unlockAllFloorsBtn" type="button" class="btn btn-xs">\u{1F513} All</button>
            </div>
          </div>
          <div id="layersList" class="layers-list"></div>
          <div class="active-layer-bar">
            <div class="row-between">
              <strong id="activeLayerTitle" style="font-size:10.8px;color:#fef08a">Layer 0 ativa</strong>
              <div class="row" style="gap:5px">
                <span style="font-size:9.8px;color:var(--muted)">Base Z</span>
                <input id="activeLayerElevNum" type="number" step="1" min="0" max="15" class="num-inp" style="width:42px;padding:2px 4px" />
                <span style="font-size:9.8px;color:var(--muted)">Off Z</span>
                <input id="activeLayerZNum" type="number" step="0.002" min="-0.5" max="0.5" class="num-inp" style="width:62px;padding:2px 4px" />
              </div>
            </div>
            <div class="row">
              <button id="fillActiveFloorBtn" type="button" class="btn btn-xs" style="flex:1">Preencher</button>
              <button id="clearActiveFloorBtn" type="button" class="btn btn-xs btn-danger" style="flex:1">Limpar Layer</button>
            </div>
          </div>
        </div>

        <div id="tileInspectorCard" class="card">
          <h3>Inspetor do Tile</h3>
          <div id="tileInspTitle" style="font-weight:700;color:#fef08a">Clique com "\u2316 Selecionar" no mapa</div>
          <div id="tileInspBody" class="hidden" style="display:flex;flex-direction:column;gap:6px">
            <div class="row-between" style="font-size:10.4px;color:#bae6fd">
              <span id="inspLayerBadge">Layer: \u2014</span>
              <button id="inspActivateLayerBtn" type="button" class="btn btn-xs hidden">Ativar Layer</button>
            </div>
            <div class="row">
              <button id="inspElevDown" type="button" class="btn btn-sm" style="flex:1">\u25BC -1</button>
              <button id="inspElevUp" type="button" class="btn btn-sm" style="flex:1">\u25B2 +1</button>
              <button id="inspAbyss" type="button" class="btn btn-sm btn-danger">Remover</button>
            </div>
            <div class="field">
              <label>Altura Individual (Offset Z)</label>
              <div class="row">
                <input id="inspOffRange" type="range" min="-0.4" max="0.4" step="0.001" value="0" />
                <input id="inspOffNum" type="number" min="-0.8" max="0.8" step="0.001" value="0" class="num-inp" style="width:74px" />
              </div>
            </div>
            <div class="row-between">
              <label class="toggle-inline"><input id="inspBlocked" type="checkbox" /> Tile Bloqueado</label>
              <button id="inspResetOff" type="button" class="btn btn-xs">Zerar Z</button>
            </div>
          </div>
        </div>
      </div>

      <!-- TAB 4: TERRENO -->
      <div id="panel-terrain" class="tab-scroll tab-panel hidden">
        <div class="card">
          <div class="card-head">
            <h3>Brush de Terreno</h3>
            <span id="terrainBrushBadge" style="font-size:10px;color:#fde68a;font-weight:700">1\xD71</span>
          </div>
          <div class="row">
            <div class="brush-chips">
              <button type="button" class="chip-btn active" data-brush-size="1">1\xD71</button>
              <button type="button" class="chip-btn" data-brush-size="2">2\xD72</button>
              <button type="button" class="chip-btn" data-brush-size="3">3\xD73</button>
              <button type="button" class="chip-btn" data-brush-size="5">5\xD75</button>
            </div>
            <button type="button" class="tool-btn btn-xs" data-tool="pan">\u270B</button>
          </div>
        </div>
        <div class="card">
          <h3>Superf\xEDcie</h3>
          <div class="tool-grid-2">
            <button type="button" class="tool-btn" data-tool="terr-stone">Calc\xE1rio</button>
            <button type="button" class="tool-btn" data-tool="terr-grass">Grama Dourada</button>
            <button type="button" class="tool-btn" data-tool="terr-sand">Lajota Antiga</button>
            <button type="button" class="tool-btn" data-tool="terr-water">\xC1gua (2 PM)</button>
          </div>
        </div>
        <div class="card">
          <h3>Pontes, Escadas &amp; Bloqueios</h3>
          <div class="tool-grid-2">
            <button type="button" class="tool-btn" data-tool="bridge-wood">Ponte Madeira</button>
            <button type="button" class="tool-btn" data-tool="bridge-stone">Ponte Pedra</button>
            <button type="button" class="tool-btn" data-tool="blocked">\u26D4 Bloqueado</button>
            <button type="button" class="tool-btn" data-tool="clear-meta">Limpar Marca</button>
          </div>
          <div class="row" style="margin-top:4px;align-items:center">
            <span style="font-size:10px;color:var(--muted);white-space:nowrap">Eixo Ponte:</span>
            <select id="bridgeAxis" class="sel-inp" style="flex:1"><option value="y">N\u2013S (Y)</option><option value="x">L\u2013O (X)</option></select>
          </div>
          <div class="row" style="margin-top:4px">
            <button type="button" class="tool-btn" data-tool="stair" style="flex:1">\u2195 Escada</button>
            <select id="stairDir" class="sel-inp"><option value="N">Sobe N</option><option value="E">Sobe E</option><option value="S">Sobe S</option><option value="W">Sobe O</option></select>
          </div>
        </div>
      </div>

      <!-- TAB 5: ENTIDADES -->
      <div id="panel-entities" class="tab-scroll tab-panel hidden">
        <div class="card highlight">
          <h3>Alvo de Posicionamento</h3>
          <div class="row">
            <div class="field">
              <label>Modo de Clique no Mapa</label>
              <select id="entPlacementMode" class="sel-inp">
                <option value="exact">Exato sob o mouse (Qualquer andar)</option>
                <option value="active-layer">Somente na Layer Ativa</option>
              </select>
            </div>
          </div>
          <div id="entActiveLayerInfo" class="hint">Colocando no tile exato sob o mouse.</div>
        </div>

        <div class="card">
          <div class="card-head">
            <h3>\xC1rea de Respawn dos Her\xF3is</h3>
            <button id="clearDeployTilesBtn" type="button" class="btn btn-xs btn-danger">Limpar Azuis</button>
          </div>
          <div class="tool-grid-2">
            <button type="button" class="tool-btn" data-tool="deploy-tile">\u{1F535} Tile Respawn</button>
            <button type="button" class="tool-btn" data-tool="deploy-erase">\u2715 Apagar Respawn</button>
          </div>
          <div class="hint">Se n\xE3o marcar tiles azuis, os her\xF3is poder\xE3o entrar nos spawns iniciais definidos abaixo.</div>
        </div>

        <div class="card">
          <h3>Objetos / Props</h3>
          <div class="tool-grid">
            <button type="button" class="tool-btn" data-tool="prop-crate">Caixa</button>
            <button type="button" class="tool-btn" data-tool="prop-barrel">Barril</button>
            <button type="button" class="tool-btn" data-tool="prop-barrel-explosive">\u{1F525} Explosivo</button>
            <button type="button" class="tool-btn" data-tool="prop-shrine">Santu\xE1rio</button>
            <button type="button" class="tool-btn" data-tool="prop-pillar">Pilar</button>
            <button type="button" class="tool-btn" data-tool="prop-pillar-broken">Pilar Queb.</button>
            <button type="button" class="tool-btn" data-tool="prop-boulder">Pedra</button>
            <button type="button" class="tool-btn" data-tool="prop-grass-tuft">Tufo Grama</button>
            <button type="button" class="tool-btn" data-tool="prop-erase">Apagar Prop</button>
          </div>
        </div>

        <div class="card">
          <h3>Her\xF3is &amp; Inimigos</h3>
          <div class="ent-search-row">
            <input id="entSearchInp" type="search" class="ent-search-inp" placeholder="\u{1F50D} Filtrar nome, papel ou classe..." />
            <button id="entSearchClear" type="button" class="icon-btn" title="Limpar filtro">\u2715</button>
          </div>
          <div class="ent-filter-bar">
            <button type="button" class="ent-chip active" data-ent-filter="all">Todos</button>
            <button type="button" class="ent-chip" data-ent-filter="hero">Her\xF3is</button>
            <button type="button" class="ent-chip" data-ent-filter="enemy">Inimigos</button>
            <button type="button" class="ent-chip" data-ent-filter="ground">Terrestres</button>
            <button type="button" class="ent-chip" data-ent-filter="flying">Voadores</button>
            <button type="button" class="ent-chip" data-ent-filter="boss">Boss/Elite</button>
          </div>
          <div id="entToolGrid" class="tool-grid">
            <button type="button" class="tool-btn" data-tool="spawn-h1" data-spawn-team="hero" data-spawn-move="ground" data-spawn-keywords="cavaleiro sagrado paladino guardiao espada luz h1">\u{1F6E1} Cavaleiro</button>
            <button type="button" class="tool-btn" data-tool="spawn-h2" data-spawn-team="hero" data-spawn-move="ground" data-spawn-keywords="arqueiro real cacador druida arco fera vento h2">\u{1F3F9} Arqueiro</button>
            <button type="button" class="tool-btn" data-tool="spawn-h3" data-spawn-team="hero" data-spawn-move="ground" data-spawn-keywords="sacerdotisa cleriga monge cura luz celeste h3">\u271A Sacerdotisa</button>
            <button type="button" class="tool-btn" data-tool="spawn-h4" data-spawn-team="hero" data-spawn-move="ground" data-spawn-keywords="gatuno assassino corsario ladino adaga arpa\u0303o puxe h4">\u{1F5E1} Gatuno</button>
            <button type="button" class="tool-btn" data-tool="spawn-h5" data-spawn-team="hero" data-spawn-move="ground" data-spawn-keywords="mago arcanista alquimista cajado fogo barril h5">\u{1F52E} Mago</button>
            <button type="button" class="tool-btn" data-tool="spawn-harpy-wind" data-spawn-team="enemy" data-spawn-move="flying" data-spawn-keywords="harpia vento voador agil inimigo">H. Vento</button>
            <button type="button" class="tool-btn" data-tool="spawn-harpy-claw" data-spawn-team="enemy" data-spawn-move="flying" data-spawn-keywords="harpia garra voador fera inimigo">H. Garra</button>
            <button type="button" class="tool-btn" data-tool="spawn-harpy-storm" data-spawn-team="enemy" data-spawn-move="flying" data-spawn-boss="elite" data-spawn-keywords="harpia tempestade elite raio voador inimigo">H. Tempest.</button>
            <button type="button" class="tool-btn" data-tool="spawn-harpy-queen" data-spawn-team="enemy" data-spawn-move="flying" data-spawn-boss="boss" data-spawn-keywords="harpia rainha boss chefe voador inimigo">\u{1F451} H. Rainha</button>
            <button type="button" class="tool-btn" data-tool="spawn-stone-golem" data-spawn-team="enemy" data-spawn-move="ground" data-spawn-keywords="golem pedra tanque def resistencia kb sismo terrestre inimigo">\u{1FAA8} Golem Pedra</button>
            <button type="button" class="tool-btn" data-tool="spawn-cloud-mage" data-spawn-team="enemy" data-spawn-move="flying" data-spawn-keywords="mago nuvens flutuante voador raio alcance inimigo">\u26A1 Mago Nuvens</button>
            <button type="button" class="tool-btn" data-tool="spawn-shield-warden" data-spawn-team="enemy" data-spawn-move="ground" data-spawn-boss="elite" data-spawn-keywords="sentinela blindado escudo elite kb guarda terrestre inimigo">\u{1F6E1} Sentinela</button>
            <button type="button" class="tool-btn" data-tool="spawn-erase" data-spawn-keep="1">Apagar Unid.</button>
          </div>
          <p id="entFilterEmpty" class="ent-filter-empty hidden">Nenhuma entidade encontrada para este filtro.</p>
          <div class="row">
            <div class="field">
              <label>Dire\xE7\xE3o</label>
              <select id="spawnFacing" class="sel-inp"><option value="W">Oeste (\u2190)</option><option value="E">Leste (\u2192)</option><option value="N">Norte (\u2191)</option><option value="S">Sul (\u2193)</option></select>
            </div>
            <div class="field"><label>N\xEDvel</label><input id="spawnLvl" type="number" min="1" max="20" value="2" class="num-inp" /></div>
            <div class="field"><label>Salto</label><input id="spawnJump" type="number" min="1" max="6" value="2" class="num-inp" /></div>
            <label class="toggle-inline" style="margin-top:15px"><input id="spawnBoss" type="checkbox" />Boss</label>
          </div>
        </div>

        <div class="card">
          <h3>Unidades na Fase</h3>
          <div id="spawnsList" class="spawns-list"></div>
        </div>
      </div>
    </aside>

    <main id="canvasWrap" class="canvas-wrap">
      <canvas id="editorCanvas"></canvas>
      <div id="canvasModeBadge" class="canvas-badge">\u{1F5BC} Modo Imagens</div>
      <div id="mobileCoordPill">\u2014</div>
      <div id="editorToast" class="hidden"></div>
      <button id="viewToggleBtn" type="button" class="btn btn-sm" aria-label="Op\xE7\xF5es de visualiza\xE7\xE3o" aria-expanded="false" title="Visualiza\xE7\xE3o">\u{1F441}</button>
      <div id="editorViewBar" class="view-bar">
        <label><input id="togWire" type="checkbox" checked /> Wireframe</label>
        <label><input id="togColors" type="checkbox" checked /> Cores</label>
        <label><input id="togSkirts" type="checkbox" checked /> 3D</label>
        <label><input id="togBg" type="checkbox" checked /> Fundo</label>
        <label><input id="togEnt" type="checkbox" checked /> Entidades</label>
        <label><input id="togHandles" type="checkbox" /> Al\xE7as</label>
        <label>Opac. <input id="gridOpacity" type="range" min="0.15" max="1" step="0.05" value="0.78" style="width:62px" /></label>
        <button id="resetCamBtn" type="button" class="btn btn-xs">Centralizar</button>
      </div>
      <div id="mobileToolbar" class="mobile-toolbar" role="toolbar" aria-label="Ferramentas r\xE1pidas">
        <button type="button" class="tool-btn mt-btn active" data-tool="tile-add" aria-label="Pincel / Adicionar tile" title="Pincel">\uFF0B</button>
        <button type="button" class="tool-btn mt-btn" data-tool="tile-erase" aria-label="Borracha / Apagar tile" title="Borracha">\u2715</button>
        <button type="button" class="tool-btn mt-btn" data-tool="tile-fill" aria-label="Balde / Preencher" title="Balde">\u{1FAA3}</button>
        <button type="button" class="tool-btn mt-btn" data-tool="tile-select" aria-label="Selecionar tile" title="Selecionar">\u2316</button>
        <button type="button" class="tool-btn mt-btn" data-tool="pan" aria-label="Mover c\xE2mera" title="Mover c\xE2mera">\u270B</button>
        <button type="button" class="tool-btn mt-btn" data-tool="elev-up" aria-label="Elevar tile (+1)" title="Subir Z">\u25B2</button>
        <button type="button" class="tool-btn mt-btn" data-tool="elev-down" aria-label="Rebaixar tile (-1)" title="Descer Z">\u25BC</button>
        <span class="mt-sep" aria-hidden="true"></span>
        <button type="button" class="chip-btn mt-size active" data-brush-size="1" aria-label="Pincel 1 por 1">1\xD7</button>
        <button type="button" class="chip-btn mt-size" data-brush-size="2" aria-label="Pincel 2 por 2">2\xD7</button>
        <button type="button" class="chip-btn mt-size" data-brush-size="3" aria-label="Pincel 3 por 3">3\xD7</button>
        <button type="button" class="chip-btn mt-size" data-brush-size="5" aria-label="Pincel 5 por 5">5\xD7</button>
        <span class="mt-sep" aria-hidden="true"></span>
        <button id="mobileUndoBtn" type="button" class="btn mt-btn" aria-label="Desfazer" title="Desfazer">\u21B6</button>
        <button id="mobileRedoBtn" type="button" class="btn mt-btn" aria-label="Refazer" title="Refazer">\u21B7</button>
      </div>
    </main>

    <footer class="footer">
      <div class="val-pills">
        <span id="valTiles" class="val-pill">0 tiles</span>
        <span id="valFloors" class="val-pill">0 andares</span>
        <span id="valRing" class="val-pill">0 bordas</span>
        <span id="valHeroes" class="val-pill">0 her\xF3is</span>
        <span id="valEnemies" class="val-pill">0 inimigos</span>
        <span id="valBarrels" class="val-pill">0 barris</span>
        <span id="valStatus" class="val-pill ok">\u2713 Mapa v\xE1lido</span>
      </div>
      <div style="color:var(--muted);display:flex;gap:12px;white-space:nowrap">
        <span>B: Pincel \u2022 E: Borracha \u2022 G: Balde \u2022 [ ]: Brush</span>
        <span id="autosaveStatus" style="color:#a7f3d0">Rascunho pronto</span>
      </div>
    </footer>
  </div>
  `}var Po=15,$s=[[248,206,76],[76,204,250],[108,232,134],[244,152,86],[224,124,240],[248,113,133],[129,140,248],[45,212,191]];function Rp(s,e,t){let a=(1-Math.abs(2*t-1))*e,n=(s%360+360)%360/60,i=a*(1-Math.abs(n%2-1)),r=0,o=0,l=0;n<1?(r=a,o=i):n<2?(r=i,o=a):n<3?(o=a,l=i):n<4?(o=i,l=a):n<5?(r=i,l=a):(r=a,l=i);let d=t-a/2;return[Math.round((r+d)*255),Math.round((o+d)*255),Math.round((l+d)*255)]}function Ap(s){return s>=0&&s<$s.length?$s[s]:Rp(s*137.5,.78,.64)}function Hs(s,e=1){return`rgba(${s[0]}, ${s[1]}, ${s[2]}, ${e})`}function jd(s,e,t){let a=0,n=0;for(let i=0;i<4;i++){let r=t[i],o=t[(i+1)%4],l=(o.x-r.x)*(e-r.y)-(o.y-r.y)*(s-r.x);l>=0&&a++,l<=0&&n++}return a===4||n===4}function Bp(s,e,t=.14){s.beginPath();for(let a=0;a<4;a++){let n=e[(a+3)%4],i=e[a],r=e[(a+1)%4],o=i.x+(n.x-i.x)*t,l=i.y+(n.y-i.y)*t,d=i.x+(r.x-i.x)*t,c=i.y+(r.y-i.y)*t;a===0?s.moveTo(o,l):s.lineTo(o,l),s.quadraticCurveTo(i.x,i.y,d,c)}s.closePath()}function Ro(s){return String(s??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Ao(s){let e=Qe(s);return e.paintedBackdrop&&!e.paintedBackdrop.imageUrl?.trim()&&delete e.paintedBackdrop,e}function Vt(s,e,t){document.activeElement!==s&&(s.value=String(Number(e.toFixed(t))))}function Jt(s){s.paintedBackdrop?(s.paintedBackdrop.elevOffsets=s.paintedBackdrop.elevOffsets??{},s.paintedBackdrop.tileHeightOffsets=s.paintedBackdrop.tileHeightOffsets??{},s.paintedBackdrop.fitMode=s.paintedBackdrop.fitMode??"cover",s.paintedBackdrop.floorScale=s.paintedBackdrop.floorScale??1,s.paintedBackdrop.floorOffsetX=s.paintedBackdrop.floorOffsetX??0,s.paintedBackdrop.floorOffsetY=s.paintedBackdrop.floorOffsetY??0,s.paintedBackdrop.floorOpacity=s.paintedBackdrop.floorOpacity??1):s.paintedBackdrop={imageUrl:"",imageAspect:16/9,originU:.5,originV:.25,vxU:.042,vxV:.028,vyU:-.042,vyV:.028,dzV:-.075,fitMode:"contain",floorScale:.92,floorOffsetX:0,floorOffsetY:0,floorOpacity:1,elevOffsets:{},tileHeightOffsets:{}},s.skyBackgroundUrl||(s.skyBackgroundUrl="./assets/bg/sky-clouds-juno.webp"),s.blockedTiles||(s.blockedTiles=[]),s.floorNames||(s.floorNames={}),jn(s),nr(s),De(s)}function Ld(s,e=1600,t=!0){return new Promise((a,n)=>{let i=new FileReader;i.onerror=()=>n(new Error("Falha ao ler arquivo.")),i.onload=()=>{let r=new Image;r.onerror=()=>n(new Error("Imagem inv\xE1lida.")),r.onload=()=>{let o=Math.min(1,e/Math.max(r.naturalWidth,r.naturalHeight)),l=Math.max(1,Math.round(r.naturalWidth*o)),d=Math.max(1,Math.round(r.naturalHeight*o)),c=document.createElement("canvas");c.width=l,c.height=d;let p=c.getContext("2d");if(!p){a({dataUrl:String(i.result),aspect:r.naturalWidth/r.naturalHeight});return}p.drawImage(r,0,0,l,d);let u=(t||s.type==="image/png"?"image/png":"image/jpeg")==="image/png"?c.toDataURL("image/png"):c.toDataURL("image/jpeg",.88);a({dataUrl:u,aspect:l/d})},r.src=String(i.result)},i.readAsDataURL(s)})}var Hd=[{key:"originU",label:"Origem U",min:-.2,max:1.2,step:5e-4,digits:4},{key:"originV",label:"Origem V",min:-.2,max:1.2,step:5e-4,digits:4},{key:"vxU",label:"Eixo X.u",min:.005,max:.16,step:2e-4,digits:4},{key:"vxV",label:"Eixo X.v",min:-.1,max:.1,step:2e-4,digits:4},{key:"vyU",label:"Eixo Y.u",min:-.16,max:.04,step:2e-4,digits:4},{key:"vyV",label:"Eixo Y.v",min:-.1,max:.1,step:2e-4,digits:4},{key:"dzV",label:"Altura Z",min:-.3,max:-.005,step:5e-4,digits:4},{key:"imageAspect",label:"Aspect",min:.4,max:3.2,step:.001,digits:3}],jp={images:"\u{1F5BC} Modo Imagens",calibrate:"\u{1F4D0} Modo Calibra\xE7\xE3o 3D",tiles:"\u{1F9F1} Modo Layers Independentes",terrain:"\u26F0 Modo Terreno",entities:"\u2694 Modo Entidades"},Lp={calibrate:"tile-select",tiles:"tile-add",terrain:"terr-stone",entities:"prop-crate"};async function Ds(s){di();let e=s?.root??document.body,t=s?.hostId||e.id||"junoStageEditorRoot";e.id||(e.id=t),Rd(t),e.innerHTML=Ad(!!s?.onBack);let a=x=>e.querySelector(`#${x}`)??document.getElementById(x),n=x=>e.querySelectorAll(x),i=x=>{a("cursorCoord").textContent=x;let w=e.querySelector("#mobileCoordPill");w&&(w.textContent=x)},r=!0,o=!1,l=!1,d=0,c=a("editorCanvas"),p=c.getContext("2d"),m=await Vl(),u=[],h=!1,b=await si();u=b.stages,h=b.diskAvailable;let f="builtin:0",g=Qe(Ge[0]);function v(){let x=a("diskBadge"),w=e.querySelector("#mDiskBadge");h?(x.className="disk-pill online",x.textContent="\u25CF Projeto",x.title='Conectado ao servidor local \u2014 "Salvar" grava diretamente em assets/stages/*.json',w&&(w.className="disk-pill online",w.textContent="\u25CF Projeto")):(x.className="disk-pill local",x.textContent="\u25CF Local",x.title='Modo navegador (localStorage). Rode "npm run dev" para gravar direto em assets/stages/*.json',w&&(w.className="disk-pill local",w.textContent="\u25CF Local"))}v();function k(){let x=dr();if(x){if(x.startsWith("project:")){let E=x.slice(8),A=u.find(q=>q.id===E);if(A)return{stage:Qe(A),ref:x}}else if(x.startsWith("custom:")){let E=x.slice(7),A=Sa().find(q=>q.id===E);if(A)return{stage:Qe(A),ref:x}}else if(x.startsWith("builtin:")){let E=Number(x.slice(8));if(Ge[E])return{stage:Qe(Ge[E]),ref:x}}else if(x==="draft"){let E=Hn();if(E)return{stage:Qe(E),ref:"draft"}}}let w=Hn();return w?{stage:Qe(w),ref:"draft"}:u.length>0?{stage:Qe(u[0]),ref:`project:${u[0].id}`}:{stage:Qe(Ge[0]),ref:"builtin:0"}}let T=k();g=T.stage,f=T.ref,Jt(g);let I=[],H=[],C="images",y="tile-add",$=g.layers[g.layers.length-1]?.id??g.layers[0].id,D=1,j="square",B=.001,P="N",L="W",F=2,z=2,Y=!1,te="exact",V=null,le=null,ae=null,he=null,Q=0,re="cronicas-de-juno-perspective-clipboard-v1",fe=null;try{fe=localStorage.getItem(re)}catch{}let _=null,ce=null,de=!1,je=null,Ae=null,pe={wireframe:!0,elevColors:!0,skirts3D:!0,showBg:!0,showEntities:!0,showHandles:!1,ghostGrid:!0,soloFloor:!1,dimInactive:!0,gridOpacity:.78,axisSpan:4},ke={zoom:1,panX:0,panY:0,rotation:0,tileW:64,tileH:32,elevH:20},at=1,we=900,$e=600,Ct=null;function ge(x,w=!1){let E=a("editorToast");E.textContent=x,E.classList.toggle("err",w),E.classList.remove("hidden"),Ct!==null&&window.clearTimeout(Ct),Ct=window.setTimeout(()=>E.classList.add("hidden"),2800)}function He(x){let w=performance.now();w-Q<900||(Q=w,ge(`"${x}" est\xE1 travada \u{1F512}`,!0))}function Ne(){return jn(g)}function ze(){let x=Ne(),w=x.find(E=>E.id===$);return w||(w=x[0],$=w.id),w}function pt(x){return Ne().find(w=>w.id===x)}function St(x){let w=Math.max(0,Ne().indexOf(x));return Ap(x.elev>=0&&w<$s.length?x.elev:w)}function ba(x,w,E){return An(ft(x,w),va(x,w),g.paintedBackdrop?.dzV,E)}function oa(){let x=a("canvasWrap");at=Math.min(2,window.devicePixelRatio||1),we=x.clientWidth||800,$e=x.clientHeight||600,c.width=Math.floor(we*at),c.height=Math.floor($e*at),p.setTransform(at,0,0,at,0,0)}function Pe(){I.push(JSON.stringify(g)),I.length>50&&I.shift(),H=[]}function me(){l=!0,De(g);let x=Wo(g);a("autosaveStatus").textContent=x.ok?"Rascunho salvo":"\u26A0 Exporte ou salve em disco"}function Kn(x=140){l=!0,_!==null&&window.clearTimeout(_),_=window.setTimeout(()=>{_=null,me()},x)}async function ht(){g.skyBackgroundUrl&&await ga(m,g.skyBackgroundUrl).catch(()=>null),g.paintedBackdrop?.imageUrl&&await ga(m,g.paintedBackdrop.imageUrl).catch(()=>null)}function Ga(){let x=a("stagePicker");x.innerHTML="";let w=(U,N)=>{if(N.length===0)return;let oe=document.createElement("optgroup");oe.label=U;for(let ee of N){let se=document.createElement("option");se.value=ee.value,se.textContent=ee.text,oe.appendChild(se)}x.appendChild(oe)};w("Salvas no Projeto (assets/stages/)",u.map(U=>({value:`project:${U.id}`,text:`\u{1F4BE} ${U.name}`})));let E=new Set(u.map(U=>U.id)),A=Sa().filter(U=>!E.has(U.id));w("Salvas no Navegador",A.map(U=>({value:`custom:${U.id}`,text:`\u2605 ${U.name}`}))),w("Fases do Jogo",Ge.map((U,N)=>({value:`builtin:${N}`,text:`Fase ${U.number}: ${U.name}`}))),w("Rascunho",[{value:"draft",text:"\u{1F4DD} Rascunho Atual"}]),Array.from(x.options).some(U=>U.value===f)&&(x.value=f);let q=f.startsWith("project:")||f.startsWith("custom:");a("delStageBtn").classList.toggle("hidden",!q);let G=e.querySelector("#mDelStageBtn");G&&G.classList.toggle("hidden",!q)}function sa(x,w){return x<0||w<0||x>=g.gridSize||w>=g.gridSize?-1:g.elevMap[w]?.[x]??-1}function Ua(x){return pe.soloFloor?x.id===$:x.visible!==!1}function $a(x,w){let E=g.gridSize,A=[];if(D===1)return x>=0&&w>=0&&x<E&&w<E&&A.push({x,y:w}),A;if(D===2){for(let G=0;G<=1;G++)for(let U=0;U<=1;U++){let N=x+U,oe=w+G;N>=0&&oe>=0&&N<E&&oe<E&&A.push({x:N,y:oe})}return A}let q=Math.floor(D/2);for(let G=-q;G<=q;G++)for(let U=-q;U<=q;U++){if(j==="diamond"&&Math.abs(U)+Math.abs(G)>q)continue;let N=x+U,oe=w+G;N>=0&&oe>=0&&N<E&&oe<E&&A.push({x:N,y:oe})}return A}function ea(x,w,E){let A=g.paintedBackdrop,q=Ht(A,ke,we,$e),G=Ne(),U=g.gridSize,N=new Map;G.forEach((oe,ee)=>{if(E){if(oe.id!==E)return}else if(!Ua(oe))return;for(let se of Object.values(oe.tiles)){let xe=se.x+se.y;N.has(xe)||N.set(xe,[]),N.get(xe).push({layer:oe,tile:se,score:ba(oe,se,ee)})}});for(let oe=(U-1)*2;oe>=0;oe--){let ee=N.get(oe);if(ee){ee.sort((se,xe)=>xe.score-se.score);for(let se of ee){let xe=ft(se.layer,se.tile),ie=va(se.layer,se.tile),ue=ja(se.tile.x,se.tile.y,xe,A,q,ie);if(jd(x,w,ue))return{layerId:se.layer.id,x:se.tile.x,y:se.tile.y}}}}return null}function xi(x,w){let E=ze(),A=ea(x,w,E.id);if(A)return{x:A.x,y:A.y};let q=g.paintedBackdrop,G=Ht(q,ke,we,$e),U=E.offsetZ??0,N=g.gridSize;for(let oe=(N-1)*2;oe>=0;oe--)for(let ee=N-1;ee>=0;ee--){let se=oe-ee;if(se<0||se>=N)continue;let xe=ja(ee,se,E.elev,q,G,U);if(jd(x,w,xe))return{x:ee,y:se}}return null}function Sn(x,w){if(C==="entities"&&(y.startsWith("prop-")||y.startsWith("spawn-")||y.startsWith("deploy-"))){if(te==="active-layer"){let oe=ea(x,w,ze().id);return{coord:oe?{x:oe.x,y:oe.y}:null,ref:oe}}let N=ea(x,w);return{coord:N?{x:N.x,y:N.y}:null,ref:N}}if(C==="tiles"&&y!=="tile-select"){let N=xi(x,w),oe=ze(),ee=N&&oe.tiles[`${N.x},${N.y}`]?{layerId:oe.id,x:N.x,y:N.y}:null;return{coord:N,ref:ee}}let A=ea(x,w);if(A)return{coord:{x:A.x,y:A.y},ref:A};let q=g.paintedBackdrop,G=Ht(q,ke,we,$e);return{coord:uo(x,w,g.gridSize,q,G,sa),ref:null}}function yi(){let x=a("calControlsContainer");x.innerHTML="";for(let w of Hd){let E=document.createElement("div");E.className="cal-row",E.innerHTML=`
        <span class="cal-lbl">${w.label}</span>
        <input id="calR_${w.key}" type="range" min="${w.min}" max="${w.max}" step="${w.step}" />
        <input id="calN_${w.key}" type="number" min="${w.min-.5}" max="${w.max+.5}" step="${w.step}" class="num-inp" />
        <div class="nudge-pair">
          <button type="button" class="nudge-btn" data-dir="-1">\u2212</button>
          <button type="button" class="nudge-btn" data-dir="1">+</button>
        </div>
      `;let A=E.querySelector(`#calR_${w.key}`),q=E.querySelector(`#calN_${w.key}`),G=U=>{if(!Number.isFinite(U))return;let N=w.key==="imageAspect"?Math.max(.2,Math.min(5,U)):U;g.paintedBackdrop[w.key]=N,A.value=String(Math.max(w.min,Math.min(w.max,N))),Vt(q,N,w.digits),X(),me()};A.oninput=()=>G(Number(A.value)),q.oninput=()=>{let U=Number(q.value);Number.isFinite(U)&&G(U)},E.querySelectorAll(".nudge-btn").forEach(U=>{U.onclick=()=>{Pe(),G(g.paintedBackdrop[w.key]+Number(U.dataset.dir)*B),We()}}),x.appendChild(E)}}function We(){let x=g.paintedBackdrop;for(let w of Hd){let E=e.querySelector(`#calR_${w.key}`),A=e.querySelector(`#calN_${w.key}`);E&&(E.value=String(Math.max(w.min,Math.min(w.max,x[w.key])))),A&&Vt(A,x[w.key],w.digits)}X()}function X(){let x=g.paintedBackdrop,w=Ht(x,ke,we,$e),E=$t(0,0,0,x,w,!1,0);a("roTileW").textContent=`${E.tw.toFixed(1)}px`,a("roTileH").textContent=`${E.th.toFixed(1)}px`,a("roElevH").textContent=`${E.eh.toFixed(1)}px`,a("roRatio").textContent=E.th>.1?(E.tw/E.th).toFixed(2):"\u2014"}function ta(){let x=a("elevOffsetsContainer");x.innerHTML="";for(let w of Ne()){let E=St(w),A=w.offsetZ??0,q=document.createElement("div");q.className="elev-off-row",q.innerHTML=`
        <span class="elev-badge" title="${Ro(w.name)}"><i class="swatch" style="background:${Hs(E)}"></i>Z${w.elev}</span>
        <input type="range" min="-0.3" max="0.3" step="0.001" value="${A}" />
        <input type="number" min="-0.6" max="0.6" step="0.001" value="${Number(A.toFixed(3))}" class="num-inp" />
      `;let[G,U]=Array.from(q.querySelectorAll("input")),N=oe=>{Number.isFinite(oe)&&(w.offsetZ=oe,G.value=String(Math.max(-.3,Math.min(.3,oe))),Vt(U,oe,3),w.id===$&&Vt(a("activeLayerZNum"),oe,3),me())};G.oninput=()=>N(Number(G.value)),U.oninput=()=>N(Number(U.value)),x.appendChild(q)}}function Fe(){let x=a("layersList");x.innerHTML="";let w=Ne(),E=ze(),A=new Map;for(let N of w)for(let oe of Object.keys(N.tiles))A.set(oe,(A.get(oe)??0)+1);let q=(N,oe)=>{let ee=Ne(),se=ee.findIndex(ue=>ue.id===N);if(se<0)return;let xe=se+oe;if(xe<0||xe>=ee.length)return;Pe();let[ie]=ee.splice(se,1);ee.splice(xe,0,ie),Ln(g),$=ie.id,Fe(),ta(),nt(),Dt(),ut(),me(),mt(8),ge(`"${ie.name}" movida para o Andar Z${ie.elev}!`)},G=[...w].reverse();for(let N of G){let oe=w.indexOf(N),ee=oe<w.length-1,se=oe>0,xe=St(N),ie=Object.keys(N.tiles).length,ue=Object.keys(N.tiles).filter(Be=>(A.get(Be)??0)>1).length,Se=N.id===E.id,Te=N.visible===!1,Oe=!!N.locked,Ee=document.createElement("div");Ee.className=`layer-item ${Se?"active":""} ${Oe?"locked":""} ${Te?"hidden-layer":""} ${ue>0?"overlapping-hint":""}`,Ee.draggable=!0,Ee.dataset.layerId=N.id,Ee.innerHTML=`
        <span class="drag-grip" title="Arraste para reordenar andar">\u22EE\u22EE</span>
        <div class="layer-color" style="background:${Hs(xe)}"></div>
        <div class="layer-mid">
          <div class="layer-top">
            <span class="layer-lvl">Z${N.elev}</span>
            <input type="text" class="layer-name-inp" value="${Ro(N.name)}" />
          </div>
          <span class="layer-sub">${ie} tile${ie===1?"":"s"}${ue>0?` \u2022 ${ue} sobrep.`:""}${Oe?" \u2022 travada":""}${Te?" \u2022 oculta":""}</span>
        </div>
        <div class="layer-actions">
          <button type="button" class="icon-btn move-btn move-up-btn" title="Subir andar" aria-label="Subir andar" ${ee?"":"disabled"}>\u25B2</button>
          <button type="button" class="icon-btn move-btn move-down-btn" title="Descer andar" aria-label="Descer andar" ${se?"":"disabled"}>\u25BC</button>
          <button type="button" class="icon-btn eye-btn ${Te?"off":"on"}" title="${Te?"Mostrar layer":"Ocultar layer"}" aria-label="${Te?"Mostrar layer":"Ocultar layer"}">${Te?"\u{1F6AB}":"\u{1F441}"}</button>
          <button type="button" class="icon-btn lock-btn ${Oe?"on":""}" title="${Oe?"Destravar layer":"Travar layer"}" aria-label="${Oe?"Destravar layer":"Travar layer"}">${Oe?"\u{1F512}":"\u{1F513}"}</button>
          <button type="button" class="icon-btn del del-btn" title="Excluir layer" aria-label="Excluir layer">${ce===N.id?"?":"\u{1F5D1}"}</button>
        </div>
      `,Ee.querySelector(".move-up-btn").onclick=Be=>{Be.stopPropagation(),q(N.id,1)},Ee.querySelector(".move-down-btn").onclick=Be=>{Be.stopPropagation(),q(N.id,-1)},Ee.addEventListener("dragstart",Be=>{he=N.id,Ee.classList.add("dragging"),Be.dataTransfer&&(Be.dataTransfer.effectAllowed="move",Be.dataTransfer.setData("text/plain",N.id))}),Ee.addEventListener("dragend",()=>{he=null,x.querySelectorAll(".layer-item").forEach(Be=>{Be.classList.remove("dragging","drop-above","drop-below")})}),Ee.addEventListener("dragover",Be=>{if(Be.preventDefault(),!he||he===N.id)return;let Ke=Ee.getBoundingClientRect(),yt=Be.clientY<Ke.top+Ke.height/2;Ee.classList.toggle("drop-above",yt),Ee.classList.toggle("drop-below",!yt)}),Ee.addEventListener("dragleave",()=>{Ee.classList.remove("drop-above","drop-below")}),Ee.addEventListener("drop",Be=>{Be.preventDefault();let Ke=he||Be.dataTransfer?.getData("text/plain");if(Ee.classList.remove("drop-above","drop-below"),!Ke||Ke===N.id)return;let yt=Ee.getBoundingClientRect(),Ka=Be.clientY<yt.top+yt.height/2;Pe();let Pn=Ne(),Pt=Pn.findIndex(Oa=>Oa.id===Ke),Rn=Pn.findIndex(Oa=>Oa.id===N.id);if(Pt<0||Rn<0)return;let[Za]=Pn.splice(Pt,1),Qa=Pn.findIndex(Oa=>Oa.id===N.id),Go=Ka?Qa+1:Qa;Pn.splice(Go,0,Za),Ln(g),$=Za.id,Fe(),ta(),nt(),Dt(),ut(),me(),ge(`"${Za.name}" movida para o Andar Z${Za.elev}!`)});let It=Ee.querySelector(".layer-name-inp");It.onclick=Be=>Be.stopPropagation(),It.oninput=()=>{N.name=It.value,N.id===$&&(a("activeLayerTitle").textContent=`${N.name} ativa`),me()},Ee.querySelector(".eye-btn").onclick=Be=>{Be.stopPropagation(),N.visible=Te,Fe(),me()},Ee.querySelector(".lock-btn").onclick=Be=>{Be.stopPropagation(),N.locked=!Oe,Fe(),me()},Ee.querySelector(".del-btn").onclick=Be=>{if(Be.stopPropagation(),w.length<=1){ge("Mantenha pelo menos 1 layer.",!0);return}if(Oe){He(N.name);return}if(ce!==N.id){ce=N.id,Fe(),ge(`Clique novamente para excluir "${N.name}".`),window.setTimeout(()=>{ce===N.id&&(ce=null,Fe())},3e3);return}ce=null,Pe(),g.layers=w.filter(Ke=>Ke.id!==N.id);for(let Ke of Object.keys(g.props))Bn(Ke)?.layerId===N.id&&delete g.props[Ke];for(let Ke of g.spawns)Ke.layerId===N.id&&(Ke.layerId=void 0);Ln(g),V?.layerId===N.id&&(V=null),$===N.id&&($=g.layers[0].id),Fe(),ta(),nt(),Dt(),ut(),me(),ge(`Layer "${N.name}" removida \u2014 andares reindexados.`)},Ee.onclick=()=>{$=N.id,Fe()},x.appendChild(Ee)}a("activeLayerTitle").textContent=`${E.name} ativa`;let U=e.querySelector("#entActiveLayerInfo");U&&(U.textContent=te==="active-layer"?`Colocando exclusivamente em "${E.name}" (Z${E.elev}).`:"Colocando no tile exato sob o mouse (qualquer andar vis\xEDvel)."),Vt(a("activeLayerElevNum"),E.elev,0),Vt(a("activeLayerZNum"),E.offsetZ??0,3),a("valFloors").textContent=`${w.length} layer${w.length===1?"":"s"}`}function Xe(){Jt(g);let x=g.paintedBackdrop;a("metaName").value=g.name,a("metaSub").value=g.subtitle,a("metaId").value=g.id,a("metaTheme").value=g.theme;let w=document.getElementById("metaMusicTrack");w&&(w.value=g.musicTrack??""),a("metaTurnLimit").value=String(g.turnLimit),a("metaMaxDeploy").value=String(g.maxDeploy??3),a("gridSizeInput").value=String(g.gridSize);let E=a("bgThumb");g.skyBackgroundUrl?(E.src=g.skyBackgroundUrl,E.style.visibility="visible"):(E.removeAttribute("src"),E.style.visibility="hidden"),a("bgUrlInp").value=g.skyBackgroundUrl?.startsWith("data:")?"(upload local)":g.skyBackgroundUrl??"";let A=a("floorThumb");x.imageUrl?(A.src=x.imageUrl,A.style.visibility="visible"):(A.removeAttribute("src"),A.style.visibility="hidden"),a("floorUrlInp").value=x.imageUrl?.startsWith("data:")?"(upload local)":x.imageUrl??"",a("floorFit").value=x.fitMode??"cover";let q=x.floorScale??1,G=x.floorOffsetX??0,U=x.floorOffsetY??0,N=x.floorOpacity??1;a("floorScale").value=String(Math.max(.2,Math.min(2.2,q))),Vt(a("floorScaleNum"),q*100,1),a("floorOffX").value=String(Math.max(-.5,Math.min(.5,G))),Vt(a("floorOffXNum"),G,3),a("floorOffY").value=String(Math.max(-.5,Math.min(.5,U))),Vt(a("floorOffYNum"),U,3),a("floorOpacity").value=String(N),Vt(a("floorOpacityNum"),N*100,0),n("[data-grid-preset]").forEach(oe=>{oe.classList.toggle("active",Number(oe.dataset.gridPreset)===g.gridSize)}),We(),Fe(),ta(),nt(),Dt(),ut(),Ga()}function nt(){let x=a("calSelectedTileBox"),w=a("tileInspBody"),E=V?pt(V.layerId):void 0,A=V&&E?E.tiles[`${V.x},${V.y}`]:void 0;if(!V||!E||!A){a("calSelTileTitle").textContent="Nenhum tile selecionado",a("calSelTileOff").disabled=!0,a("calSelTileOffNum").disabled=!0,a("calSelTileReset").disabled=!0,x.classList.remove("highlight"),a("tileInspTitle").textContent='Clique com "\u2316 Selecionar" no mapa',w.classList.add("hidden");return}let q=ft(E,A),G=A.offsetZ??0,U=`(${A.x}, ${A.y}) \u2022 Z${q}`;a("calSelTileTitle").textContent=`${E.name} \u2014 ${U}`;let N=a("calSelTileOff"),oe=a("calSelTileOffNum");N.disabled=!1,oe.disabled=!1,N.value=String(Math.max(-.3,Math.min(.3,G))),Vt(oe,G,3),a("calSelTileReset").disabled=!1,x.classList.add("highlight"),a("tileInspTitle").textContent=U,a("inspLayerBadge").textContent=`Layer: ${E.name} (Z${E.elev})`,a("inspActivateLayerBtn").classList.toggle("hidden",E.id===$),w.classList.remove("hidden"),a("inspOffRange").disabled=!1,a("inspOffNum").disabled=!1,a("inspOffRange").value=String(Math.max(-.4,Math.min(.4,G))),Vt(a("inspOffNum"),G,3),a("inspBlocked").checked=!!A.blocked,a("inspBlocked").disabled=!1}function Dt(){let x=a("spawnsList");x.innerHTML="";for(let w of g.spawns){let E=it(g,w.x,w.y,w.layerId),A=E?E.elev:sa(w.x,w.y),q=E?.layerName?` \u2022 ${E.layerName}`:"",G=document.createElement("div");G.className=`spawn-row ${w.team}`,G.innerHTML=`
        <img src="./assets/portraits/${w.sprite}.webp" alt="${Ro(w.name)}" />
        <div class="sr-meta">
          <strong>${Ro(w.name)}${w.isBoss?" \u{1F451}":""} <span style="font-size:9.5px;color:#fde047">Nv ${w.lvl}</span></strong>
          <span>(${w.x}, ${w.y}) \u2022 Z${A}${q} \u2022 Salto ${w.jump} \u2022 ${w.facing}</span>
        </div>
        <button type="button" class="sr-lvl" data-op="-" title="Diminuir n\xEDvel" style="background:#1c283e;border:1px solid rgba(223,195,125,0.3);color:#fae3a2;border-radius:4px;padding:1px 5px;cursor:pointer">\u2212</button>
        <button type="button" class="sr-lvl" data-op="+" title="Aumentar n\xEDvel" style="background:#1c283e;border:1px solid rgba(223,195,125,0.3);color:#fae3a2;border-radius:4px;padding:1px 5px;cursor:pointer">+</button>
        <button type="button" class="sr-del" title="Remover">\u2715</button>
      `,G.querySelectorAll(".sr-lvl").forEach(U=>{U.onclick=N=>{N.stopPropagation(),Pe();let oe=U.dataset.op==="+"?1:-1;w.lvl=Math.max(1,Math.min(20,w.lvl+oe)),w.team==="enemy"&&(w.maxHp=Math.max(30,w.maxHp+oe*14),typeof w.atk=="number"&&(w.atk=Math.max(1,w.atk+oe*2)),typeof w.matk=="number"&&(w.matk=Math.max(1,w.matk+oe*2)),typeof w.def=="number"&&(w.def=Math.max(0,w.def+oe)),typeof w.mdef=="number"&&(w.mdef=Math.max(0,w.mdef+oe))),Dt(),me()}}),G.onclick=()=>{E?.layerId&&(V={layerId:E.layerId,x:w.x,y:w.y}),nt()},G.querySelector(".sr-del").onclick=U=>{U.stopPropagation(),Pe(),g.spawns=g.spawns.filter(N=>N.id!==w.id),Dt(),ut(),me()},x.appendChild(G)}}function ut(){De(g);let x=Li(g);a("valTiles").textContent=`${x.walkableTiles} tiles`,a("valFloors").textContent=`${Ne().length} layer${Ne().length===1?"":"s"}`,a("valRing").textContent=`${x.ringoutEdgeTiles} bordas`,a("valHeroes").textContent=`${x.heroCount} her\xF3is`,a("valEnemies").textContent=`${x.enemyCount} inimigos`,a("valBarrels").textContent=`${x.barrelCount} ${x.barrelCount===1?"barril":"barris"}`;let w=a("valStatus"),E=[...x.errors.map(A=>`\u26D4 ${A}`),...x.warnings.map(A=>`\u26A0 ${A}`)];E.length===0?(w.className="val-pill ok",w.textContent="\u2713 Mapa v\xE1lido",w.title="Sem erros ou avisos."):(w.className=x.errors.length>0?"val-pill err":"val-pill warn",w.textContent=`${x.errors.length>0?"\u26D4":"\u26A0"} ${E.length} aviso(s)`,w.title=E.join(`
`))}function Zn(){let x=g.paintedBackdrop,w=Ht(x,ke,we,$e),E=pe.axisSpan,A=$t(0,0,0,x,w,!1,0),q=$t(E,0,0,x,w,!1,0),G=$t(0,E,0,x,w,!1,0),U=$t(0,0,1,x,w,!1,0);return{origin:{x:A.sx,y:A.sy},x:{x:q.sx,y:q.sy},y:{x:G.sx,y:G.sy},z:{x:U.sx,y:U.sy}}}function Qn(x,w,E){let A=`${x},${w}`,q=(E?pt(E):void 0)??ze();if(y==="tile-add")return q.locked?(He(q.name),!1):q.tiles[A]?!1:(q.tiles[A]={x,y:w},!0);if(y==="tile-erase")return q.locked?(He(q.name),!1):q.tiles[A]?(delete q.tiles[A],Bi(g,x,w,q.id),V?.layerId===q.id&&V.x===x&&V.y===w&&(V=null),!0):!1;if(y==="elev-up"){if(q.locked)return He(q.name),!1;let G=q.tiles[A];if(!G)return q.tiles[A]={x,y:w,elev:q.elev},!0;let U=Math.min(Po,ft(q,G)+1);return U===ft(q,G)?!1:(G.elev=U,!0)}if(y==="elev-down"){if(q.locked)return He(q.name),!1;let G=q.tiles[A];if(!G)return!1;let U=ft(q,G);return U<=0?!1:(G.elev=U-1,!0)}if(y==="terr-stone"||y==="terr-grass"||y==="terr-sand"||y==="terr-water"){if(q.locked)return He(q.name),!1;q.tiles[A]||(q.tiles[A]={x,y:w});let G=q.tiles[A];return delete G.bridge,G.terrain=y==="terr-water"?"water":y==="terr-stone"?"stone":y==="terr-grass"?"grass":"sand",!0}if(y==="bridge-wood"||y==="bridge-stone"){if(q.locked)return He(q.name),!1;q.tiles[A]||(q.tiles[A]={x,y:w});let U=document.getElementById("bridgeAxis")?.value==="x"?"x":"y";return q.tiles[A].bridge={axis:U,style:y==="bridge-wood"?"wood":"stone"},!0}if(y==="stair")return q.locked?(He(q.name),!1):(q.tiles[A]||(q.tiles[A]={x,y:w}),q.tiles[A].stair=P,!0);if(y==="blocked")return q.locked?(He(q.name),!1):(q.tiles[A]||(q.tiles[A]={x,y:w}),q.tiles[A].blocked=!0,!0);if(y==="clear-meta"){if(q.locked)return He(q.name),!1;let G=q.tiles[A];return G?(G.blocked=!1,delete G.terrain,delete G.bridge,delete G.stair,!0):!1}if(y.startsWith("prop-"))return q.locked?(He(q.name),!1):y==="prop-erase"?Bi(g,x,w,q.id):(q.tiles[A]||(q.tiles[A]={x,y:w}),ar(g,x,w,q.id,y.replace("prop-","")),!0);if(y==="deploy-tile"||y==="deploy-erase"){if(q.locked)return He(q.name),!1;if(!q.tiles[A]){if(y==="deploy-erase")return!1;q.tiles[A]={x,y:w}}g.deployTiles||(g.deployTiles=[]);let G=g.deployTiles.findIndex(U=>U.x===x&&U.y===w&&(!U.layerId||U.layerId===q.id));return y==="deploy-erase"?G<0?!1:(g.deployTiles.splice(G,1),!0):G>=0?!1:(g.deployTiles.push({x,y:w,layerId:q.id}),!0)}if(y==="spawn-erase"){if(q.locked)return He(q.name),!1;let G=g.spawns.length;return g.spawns=g.spawns.filter(U=>!Wa(U,x,w,q.id)),Dt(),g.spawns.length!==G}return y.startsWith("spawn-")?q.locked?(He(q.name),!1):(q.tiles[A]||(q.tiles[A]={x,y:w}),M(y,x,w,q.id),Dt(),!0):!1}function Jn(x,w){let E=ze();if(E.locked){He(E.name);return}if(E.tiles[`${x},${w}`])return;let A=g.gridSize,q=[{x,y:w}],G=new Set([`${x},${w}`]),U=0;for(;q.length>0;){let N=q.shift(),oe=`${N.x},${N.y}`;E.tiles[oe]||(E.tiles[oe]={x:N.x,y:N.y},U++);for(let[ee,se]of[[1,0],[-1,0],[0,1],[0,-1]]){let xe=N.x+ee,ie=N.y+se;if(xe<0||ie<0||xe>=A||ie>=A)continue;let ue=`${xe},${ie}`;G.has(ue)||E.tiles[ue]||(G.add(ue),q.push({x:xe,y:ie}))}}U>0&&ge(`${U} tile(s) preenchidos em "${E.name}".`)}function xa(x,w,E,A){if(y==="tile-select"){let ee=E!==void 0&&A!==void 0?ea(E,A):null;if(ee)V=ee;else{let se=ze();V=se.tiles[`${x},${w}`]?{layerId:se.id,x,y:w}:null}nt();return}if(y==="tile-fill"){Jn(x,w),Fe(),ut(),me();return}let q=y.startsWith("prop-")||y.startsWith("spawn-")||y.startsWith("deploy-"),G;if(q){if(te==="active-layer")G=ze().id;else if(E!==void 0&&A!==void 0){let ee=Sn(E,A);G=ee.ref?.layerId??ze().id,ee.ref&&(x=ee.ref.x,w=ee.ref.y)}}let N=y==="tile-add"||y==="tile-erase"||y==="elev-up"||y==="elev-down"||y.startsWith("terr-")||y.startsWith("bridge-")||y==="blocked"||y==="clear-meta"?$a(x,w):[{x,y:w}],oe=!1;for(let ee of N)Qn(ee.x,ee.y,G)&&(oe=!0);if(oe){De(g),Fe(),nt(),ut();let ee=G?pt(G):ze(),se=ee?.tiles[`${x},${w}`],xe=se&&ee?ft(ee,se):sa(x,w);i(`(${x}, ${w}) \u2022 ${xe<0?"Vazio":`Z${xe}`}`),me()}}function Wa(x,w,E,A){return x.x!==w||x.y!==E?!1:A?(it(g,x.x,x.y,x.layerId)?.layerId??x.layerId)===A:!0}function M(x,w,E,A){let q=(ie,ue)=>{let Se=Ze[ue],Te=ln[ie];return{id:ie,name:Se.name,lvl:1,team:"hero",role:Se.role,emblem:Se.emblem,emblemBg:Se.emblemBg,sprite:Se.sprite,x:w,y:E,facing:L,maxHp:Te.maxHp,maxPa:Te.maxPa,maxPm:Te.maxPm,spd:Te.spd,jump:Math.max(Te.jump,z),flying:!1,layerId:A,skills:[...Se.skills],passiveId:Se.passiveId,ultimateId:Se.ultimateId}},G={"spawn-h1":q("h1","swordsman"),"spawn-h2":q("h2","archer_novice"),"spawn-h3":q("h3","acolyte"),"spawn-h4":q("h4","thief"),"spawn-h5":q("h5","mage")};if(G[x]){g.spawns=g.spawns.filter(ie=>ie.id!==G[x].id&&!Wa(ie,w,E,A)),g.spawns.push(G[x]);return}let N={"spawn-harpy-wind":{name:"Harpia Vento",sprite:"harpy-wind",role:"Voador \u2022 Vento",hp:82,bg:"#7e22ce",spd:12,skills:["garras","rajada_vento"],flying:!0,emblem:"\u{1FAB6}"},"spawn-harpy-claw":{name:"Harpia Garra",sprite:"harpy-claw",role:"Voador \u2022 Fera",hp:88,bg:"#9a3412",spd:15,skills:["garras","rajada_vento"],flying:!0,emblem:"\u{1FAB6}"},"spawn-harpy-storm":{name:"Harpia Tempestade",sprite:"harpy-storm",role:"Elite \u2022 Raio",hp:112,bg:"#1d4ed8",spd:16,skills:["raio_borrasca","garras"],flying:!0,emblem:"\u{1FAB6}"},"spawn-harpy-queen":{name:"Harpia Rainha",sprite:"harpy-queen",role:"Mini-Boss \u2022 Voador",hp:138,bg:"#991b1b",spd:10,skills:["rajada_real","garras"],flying:!0,emblem:"\u{1F451}",boss:!0},"spawn-stone-golem":{name:"Golem de Pedra",sprite:"stone-golem",role:"Terrestre \u2022 Tanque",hp:175,bg:"#475569",spd:8,skills:["esmagamento_sismico"],flying:!1,emblem:"\u{1FAA8}",atk:24,def:16,mdef:8,kbResist:1},"spawn-cloud-mage":{name:"Mago das Nuvens",sprite:"cloud-mage",role:"Flutuante \u2022 Raio",hp:96,bg:"#0284c7",spd:14,skills:["relampago_nuvem","rajada_vento"],flying:!0,emblem:"\u26A1",matk:26,def:7,mdef:14},"spawn-shield-warden":{name:"Sentinela Blindado",sprite:"shield-warden",role:"Elite \u2022 Escudo",hp:148,bg:"#991b1b",spd:10,skills:["investida_escudo","garras"],flying:!1,emblem:"\u{1F6E1}",atk:22,def:15,mdef:10,kbResist:1}}[x];if(!N)return;g.spawns=g.spawns.filter(ie=>!Wa(ie,w,E,A));let oe=1;for(;g.spawns.some(ie=>ie.id===`e${oe}`);)oe++;let ee=Math.max(0,F-1),se=!!(Y||N.boss),xe=Math.round((N.hp+ee*14)*(Y&&!N.boss?1.25:1));if(g.spawns.push({id:`e${oe}`,name:N.name,lvl:F,team:"enemy",role:N.role,emblem:se?"\u{1F451}":N.emblem??"\u{1FAB6}",emblemBg:N.bg,sprite:N.sprite,x:w,y:E,facing:L,maxHp:xe,maxPa:2,maxPm:N.sprite==="stone-golem"?2:3,spd:N.spd,jump:N.flying?Math.max(2,z):Math.max(1,z),flying:N.flying??!1,atk:(N.atk??6)+ee*2,matk:(N.matk??5)+ee*2,def:(N.def??3)+ee,mdef:(N.mdef??3)+ee,kbResist:N.kbResist,isBoss:se,layerId:A,skills:[...N.skills]}),Y&&!N.boss){Y=!1;let ie=document.getElementById("spawnBoss");ie&&(ie.checked=!1)}}function R(x){let w=Math.max(4,Math.min(24,Math.floor(x)));if(w===g.gridSize)return;Pe();let E=q=>q.x>=0&&q.y>=0&&q.x<w&&q.y<w;g.gridSize=w;for(let q of Ne()){let G={};for(let[U,N]of Object.entries(q.tiles))E(N)&&(G[U]=N);q.tiles=G}g.waterTiles=g.waterTiles.filter(E),g.stoneTiles=(g.stoneTiles??[]).filter(E),g.grassTiles=(g.grassTiles??[]).filter(E),g.sandTiles=(g.sandTiles??[]).filter(E),g.stairs=g.stairs.filter(E),g.bridges=g.bridges.filter(E),g.walls=g.walls.filter(E),g.vines=g.vines.filter(E),g.waterfallEdges=g.waterfallEdges.filter(E),g.blockedTiles=(g.blockedTiles??[]).filter(E),g.deployTiles=(g.deployTiles??[]).filter(E),g.spawns=g.spawns.filter(q=>E(q));let A={};for(let[q,G]of Object.entries(g.props)){let U=Bn(q);U&&U.x>=0&&U.y>=0&&U.x<w&&U.y<w&&(A[q]=G)}g.props=A,De(g),Xe(),me(),ge(`Malha redimensionada para ${w}\xD7${w}.`)}async function O(){De(g),g.name=g.name.trim()||"Fase Customizada",g.id=g.id.toLowerCase().trim().replace(/[^a-z0-9_-]+/g,"-").replace(/^-+|-+$/g,"")||`fase-${Date.now().toString(36)}`;let x=await cl(Ao(g));if(!x.ok)return ge(x.error??"Erro ao salvar fase.",!0),!1;if(x.savedTo==="disk"){h=!0,v();let w=u.findIndex(E=>E.id===g.id);w>=0?u[w]=Qe(g):u.push(Qe(g)),f=`project:${g.id}`,ka(f),Ga(),ge(`\u{1F4BE} Salvo em assets/stages/${x.fileName}!`)}else f=`custom:${g.id}`,ka(f),Ga(),ge('\u{1F4BE} Salvo no navegador (rode "npm run dev" para gravar em assets/stages/).');return me(),l=!1,s?.onStageSaved?.(Qe(g),x.savedTo==="disk"),!0}function J(){let x=g.paintedBackdrop;p.clearRect(0,0,we,$e);let w=20;for(let ee=0;ee<$e;ee+=w)for(let se=0;se<we;se+=w)p.fillStyle=(se/w+ee/w)%2===0?"#182132":"#202b40",p.fillRect(se,ee,w,w);if(pe.showBg&&g.skyBackgroundUrl){let ee=m.stageBgs[g.skyBackgroundUrl]??m.bg;if(ee&&ee.complete&&ee.naturalWidth>0){let se=Math.max(we/ee.naturalWidth,$e/ee.naturalHeight)*1.06,xe=ee.naturalWidth*se,ie=ee.naturalHeight*se;p.drawImage(ee,(we-xe)/2+ke.panX*.08,($e-ie)/2+ke.panY*.06,xe,ie)}}let E=Ht(x,ke,we,$e),A=x.imageUrl?m.stageBgs[x.imageUrl]:null;A&&A.complete&&A.naturalWidth>0&&(p.save(),p.globalAlpha=x.floorOpacity??1,p.drawImage(A,E.x,E.y,E.w,E.h),p.restore());let q=g.gridSize,G=Ne(),U=ze(),N=new Set;if(le&&y!=="pan"&&y!=="tile-select"&&y!=="tile-fill"&&!y.startsWith("prop-")&&!y.startsWith("spawn-"))for(let ee of $a(le.x,le.y))N.add(`${ee.x},${ee.y}`);if(C==="tiles"&&pe.ghostGrid){let ee=U.offsetZ??0;p.save();for(let se=0;se<q;se++)for(let xe=0;xe<q;xe++){let ie=`${xe},${se}`;if(U.tiles[ie])continue;let ue=ja(xe,se,U.elev,x,E,ee);p.beginPath(),p.moveTo(ue[0].x,ue[0].y),p.lineTo(ue[1].x,ue[1].y),p.lineTo(ue[2].x,ue[2].y),p.lineTo(ue[3].x,ue[3].y),p.closePath(),N.has(ie)?(p.fillStyle=Hs(St(U),.28),p.fill(),p.strokeStyle=U.locked?"#fca5a5":"#fef08a",p.lineWidth=1.6,p.stroke()):(p.strokeStyle="rgba(220, 232, 248, 0.20)",p.lineWidth=.85,p.stroke())}p.restore()}let oe=new Map;G.forEach((ee,se)=>{if(Ua(ee))for(let xe of Object.values(ee.tiles)){let ie=xe.x+xe.y;oe.has(ie)||oe.set(ie,[]),oe.get(ie).push({layer:ee,tile:xe,layerIdx:se,score:ba(ee,xe,se)})}});for(let ee=0;ee<=(q-1)*2;ee++){let se=oe.get(ee);if(se){se.sort((xe,ie)=>xe.score-ie.score);for(let xe of se){let{layer:ie,tile:ue}=xe,{x:Se,y:Te}=ue,Oe=`${Se},${Te}`,Ee=ft(ie,ue),It=va(ie,ue),Be=ja(Se,Te,Ee,x,E,It),Ke=$t(Se,Te,Ee,x,E,!1,It),yt=St(ie),Ka=!!ie.locked,Pt=C==="tiles"&&pe.dimInactive&&ie.id!==U.id&&!pe.soloFloor?.36:1,Rn=ue.blocked===!0,Za=V?.layerId===ie.id&&V.x===Se&&V.y===Te,Qa=ue.terrain,Go=Qa==="water",Oa=!!ue.bridge,Xd=!!ue.stair;if(pe.skirts3D&&(Ee>0||Math.abs(It)>.01)){let kt=Math.min(26,12*ke.zoom),la=(Gt,Ut,er)=>{p.beginPath(),p.moveTo(Gt.x,Gt.y),p.lineTo(Ut.x,Ut.y),p.lineTo(Ut.x,Ut.y+kt),p.lineTo(Gt.x,Gt.y+kt),p.closePath(),p.fillStyle=er,p.fill()};la(Be[3],Be[2],`rgba(${Math.round(yt[0]*.58)}, ${Math.round(yt[1]*.58)}, ${Math.round(yt[2]*.58)}, ${.42*pe.gridOpacity*Pt})`),la(Be[2],Be[1],`rgba(${Math.round(yt[0]*.34)}, ${Math.round(yt[1]*.34)}, ${Math.round(yt[2]*.34)}, ${.5*pe.gridOpacity*Pt})`)}if(Bp(p,Be,.14),pe.elevColors){let kt=.32*pe.gridOpacity*Pt,la=yt[0],Gt=yt[1],Ut=yt[2];C==="terrain"&&(Qa==="stone"&&(la=203,Gt=213,Ut=225,kt=.42*pe.gridOpacity),Qa==="grass"&&(la=132,Gt=204,Ut=22,kt=.42*pe.gridOpacity),Qa==="sand"&&(la=234,Gt=197,Ut=132,kt=.42*pe.gridOpacity)),Go&&!Oa&&(la=56,Gt=189,Ut=248,kt=.44*pe.gridOpacity*Pt),Oa&&(la=217,Gt=152,Ut=78,kt=.44*pe.gridOpacity*Pt),Rn&&(la=239,Gt=68,Ut=68,kt=.48*pe.gridOpacity*Pt),p.fillStyle=`rgba(${la}, ${Gt}, ${Ut}, ${kt})`,p.fill(),(g.deployTiles??[]).some(Pi=>Pi.x===Se&&Pi.y===Te&&(!Pi.layerId||Pi.layerId===ie.id))&&(p.fillStyle=`rgba(56, 189, 248, ${.42*pe.gridOpacity*Pt})`,p.fill(),p.strokeStyle=`rgba(125, 211, 252, ${.95*Pt})`,p.lineWidth=2,p.stroke())}pe.wireframe&&(p.save(),Ka&&C==="tiles"&&p.setLineDash([4,3]),p.strokeStyle=Za?"#fef08a":Rn?`rgba(254, 150, 150, ${.9*pe.gridOpacity*Pt})`:Ka&&C==="tiles"?`rgba(248, 250, 252, ${.58*pe.gridOpacity})`:`rgba(255, 250, 224, ${.8*pe.gridOpacity*Pt})`,p.lineWidth=Za?2.9:1.15,p.stroke(),p.restore());let Yd=ae?.layerId===ie.id&&ae.x===Se&&ae.y===Te;if(N.has(Oe)&&ie.id===U.id)p.fillStyle=Ka?"rgba(239, 68, 68, 0.34)":"rgba(255, 250, 200, 0.30)",p.fill(),p.strokeStyle=Ka?"#fca5a5":"#ffffff",p.lineWidth=2,p.stroke();else if(Yd||le?.x===Se&&le?.y===Te&&C==="tiles"&&ie.id===U.id){let kt=C==="entities";p.fillStyle=kt?"rgba(52, 211, 153, 0.34)":"rgba(255, 255, 220, 0.24)",p.fill(),p.strokeStyle=kt?"#6ee7b7":"#fef08a",p.lineWidth=2.6,p.stroke()}if(pe.gridOpacity>.3&&Ke.tw>38){p.font="700 9.5px Inter, sans-serif",p.textAlign="center";let kt=Ka&&C==="tiles"?`\u{1F512}${Ee}`:Rn?"BLK":Xd?`\u2195${Ee}`:Math.abs(ue.offsetZ??0)>5e-4||ue.elev!==void 0?`${Ee}*`:`${Ee}`;p.fillStyle=`rgba(10, 14, 24, ${.76*Pt})`,p.fillText(kt,Ke.sx+.7,Ke.sy+3.7),p.fillStyle=Rn?"#fecaca":`rgba(255, 253, 244, ${Pt})`,p.fillText(kt,Ke.sx,Ke.sy+3)}}}if(pe.showEntities){if(se)for(let ie of se){let{layer:ue,tile:Se}=ie,Te=qt(g.props,g,Se.x,Se.y,ue.id);if(!Te||!m.props[Te.prop])continue;let Oe=ft(ue,Se),Ee=va(ue,Se),It=m.props[Te.prop],Be=$t(Se.x,Se.y,Oe,x,E,!1,Ee),Ke=Be.tw*(Te.prop==="pillar"?1:Te.prop==="pillar-broken"?.9:.72),yt=C==="tiles"&&pe.dimInactive&&ue.id!==U.id&&!pe.soloFloor;p.save(),yt&&(p.globalAlpha=.42),p.drawImage(It,Be.sx-Ke/2,Be.sy-Ke*.88+Be.th*.14,Ke,Ke),p.restore()}let xe=[];for(let ie of g.spawns){if(ie.x+ie.y!==ee)continue;let ue=it(g,ie.x,ie.y,ie.layerId),Se=ue?.layerId?pt(ue.layerId):void 0;if(Se&&!Ua(Se))continue;let Te=ue?$t(ie.x,ie.y,ue.elev,x,E,!1,ue.offsetZ):$t(ie.x,ie.y,Math.max(0,sa(ie.x,ie.y)),x,E,!0);xe.push({u:ie,c:Te,layer:Se})}xe.sort((ie,ue)=>ie.c.sy-ue.c.sy);for(let{u:ie,c:ue,layer:Se}of xe){let Te=m.sprites[ie.sprite];if(!Te)continue;let Oe=ue.tw*(ie.isBoss?1.15:ie.flying?1.06:.95),Ee=Se&&C==="tiles"&&pe.dimInactive&&Se.id!==U.id&&!pe.soloFloor;p.save(),Ee&&(p.globalAlpha=.42),p.fillStyle="rgba(16, 22, 36, 0.32)",p.beginPath(),p.ellipse(ue.sx,ue.sy+2,ue.tw*.25,ue.th*.2,0,0,Math.PI*2),p.fill(),p.drawImage(Te,ue.sx-Oe/2,ue.sy-Oe*.88+ue.th*.12-(ie.flying?8*ke.zoom:0),Oe,Oe),p.restore()}}}if(C==="entities"&&ae&&(y.startsWith("prop-")||y.startsWith("spawn-"))&&y!=="prop-erase"&&y!=="spawn-erase"){let ee=pt(ae.layerId),se=ee?.tiles[`${ae.x},${ae.y}`];if(ee&&se){let xe=ft(ee,se),ie=va(ee,se),ue=$t(se.x,se.y,xe,x,E,!1,ie);if(p.save(),p.globalAlpha=.62,y.startsWith("prop-")){let Se=y.replace("prop-",""),Te=m.props[Se];if(Te){let Oe=ue.tw*(Se==="pillar"?1:Se==="pillar-broken"?.9:.72);p.drawImage(Te,ue.sx-Oe/2,ue.sy-Oe*.88+ue.th*.14,Oe,Oe)}}else{let Se={"spawn-h1":"knight","spawn-h2":"archer","spawn-h3":"priestess","spawn-h4":"thief","spawn-h5":"mage","spawn-harpy-wind":"harpy-wind","spawn-harpy-claw":"harpy-claw","spawn-harpy-storm":"harpy-storm","spawn-harpy-queen":"harpy-queen","spawn-stone-golem":"stone-golem","spawn-cloud-mage":"cloud-mage","spawn-shield-warden":"shield-warden"},Te=m.sprites[Se[y]];if(Te){let Oe=ue.tw*1;p.drawImage(Te,ue.sx-Oe/2,ue.sy-Oe*.88+ue.th*.12,Oe,Oe)}}p.restore()}}if(pe.showHandles){let ee=Zn(),se=[[ee.origin,ee.x,"#f87171"],[ee.origin,ee.y,"#60a5fa"],[ee.origin,ee.z,"#4ade80"]];p.save();for(let[Se,Te,Oe]of se)p.strokeStyle=Oe,p.lineWidth=2.6,p.beginPath(),p.moveTo(Se.x,Se.y),p.lineTo(Te.x,Te.y),p.stroke();let xe=[["origin","#facc15","O"],["x","#ef4444","X"],["y","#3b82f6","Y"],["z","#22c55e","Z"]],ie=ot(),ue=ie?15.5:11.5;for(let[Se,Te,Oe]of xe){let Ee=ee[Se],It=je===Se||Ae===Se;(ie||It)&&(p.save(),p.strokeStyle=It?Te:"rgba(255, 255, 255, 0.32)",p.lineWidth=It?2.5:1.5,p.setLineDash(It?[]:[4,3]),p.beginPath(),p.arc(Ee.x,Ee.y,28,0,Math.PI*2),p.stroke(),p.restore()),p.fillStyle=Te,p.strokeStyle="#0f172a",p.lineWidth=2.5,p.beginPath(),p.arc(Ee.x,Ee.y,It?ue+2:ue,0,Math.PI*2),p.fill(),p.stroke(),p.font=ie?"800 13px Inter, sans-serif":"800 11px Inter, sans-serif",p.textAlign="center",p.fillStyle="#0f172a",p.fillText(Oe,Ee.x,Ee.y+(ie?4.5:4))}p.restore()}r&&!o&&(d=requestAnimationFrame(J))}function ve(x){y=x,n(".tool-btn").forEach(E=>{E.classList.toggle("active",E.dataset.tool===x)});let w={"spawn-h1":1,"spawn-h2":2,"spawn-h3":1,"spawn-h4":2,"spawn-h5":1,"spawn-harpy-wind":2,"spawn-harpy-claw":2,"spawn-harpy-storm":2,"spawn-harpy-queen":2,"spawn-stone-golem":1,"spawn-cloud-mage":2,"spawn-shield-warden":1};if(w[x]!==void 0){z=w[x];let E=e.querySelector("#spawnJump");E&&(E.value=String(z))}}function et(x){D=x,n("[data-brush-size]").forEach(E=>{E.classList.toggle("active",Number(E.dataset.brushSize)===x)});let w=`${x}\xD7${x}${x>=3&&j==="diamond"?" \u25C6":""}`;a("brushBadge").textContent=w,a("terrainBrushBadge").textContent=w}function Re(x){C=x,n(".tab-btn").forEach(E=>E.classList.toggle("active",E.dataset.tab===x)),n(".tab-panel").forEach(E=>E.classList.toggle("hidden",E.id!==`panel-${x}`)),pe.showHandles=x==="calibrate",a("togHandles").checked=pe.showHandles,a("canvasModeBadge").textContent=jp[x];let w=Lp[x];w&&ve(w),x==="calibrate"&&(We(),ta()),x==="tiles"&&Fe()}let ra=e.querySelector("#editorSidebar"),Ye=e.querySelector("#drawerBackdrop"),kn=e.querySelector("#drawerToggleBtn"),Tn=e.querySelector("#drawerCloseBtn"),vi=e.querySelector("#viewToggleBtn"),Ho=e.querySelector("#editorViewBar"),Mn=x=>{ra?.classList.toggle("open",x),Ye?.classList.toggle("open",x),kn?.classList.toggle("active",x),kn?.setAttribute("aria-expanded",x?"true":"false"),Ye?.setAttribute("aria-hidden",x?"false":"true")},$o=x=>{Ho?.classList.toggle("open",x),vi?.classList.toggle("active",x),vi?.setAttribute("aria-expanded",x?"true":"false")};kn&&(kn.onclick=()=>{let x=!ra?.classList.contains("open");x&&$o(!1),Mn(x),mt(6)}),Tn&&(Tn.onclick=()=>Mn(!1)),Ye&&(Ye.onclick=()=>Mn(!1)),vi&&(vi.onclick=()=>{let x=!Ho?.classList.contains("open");x&&Mn(!1),$o(x),mt(6)}),n(".tab-btn").forEach(x=>{x.onclick=()=>Re(x.dataset.tab)}),n(".tool-btn").forEach(x=>{x.onclick=()=>{ve(x.dataset.tool),mt(6),ot()&&ra?.contains(x)&&Mn(!1)}}),n("[data-brush-size]").forEach(x=>{x.onclick=()=>{et(Number(x.dataset.brushSize)),mt(4)}}),n("[data-brush-shape]").forEach(x=>{x.onclick=()=>{j=x.dataset.brushShape,n("[data-brush-shape]").forEach(w=>w.classList.toggle("active",w===x)),et(D)}}),a("stagePicker").onchange=async x=>{let w=x.target.value;if(I=[],H=[],w==="draft")g=Qe(Hn()??Ge[0]);else if(w.startsWith("project:")){let E=w.slice(8),A=u.find(q=>q.id===E);A&&(g=Qe(A))}else if(w.startsWith("builtin:"))g=Qe(Ge[Number(w.slice(8))]);else if(w.startsWith("custom:")){let E=w.slice(7),A=Sa().find(q=>q.id===E);A&&(g=Qe(A))}f=w,ka(w),V=null,Jt(g),$=g.layers[g.layers.length-1]?.id??g.layers[0].id,await ht(),Xe(),me(),l=!1,ge(`Carregado: ${g.name}`)},a("newStageBtn").onclick=async()=>{Pe(),g=ji(10),Jt(g),f="draft",ka("draft"),V=null,$=g.layers[0].id,await ht(),Xe(),me(),ge("Nova fase em branco criada!")},a("saveStageBtn").onclick=()=>{O()},a("delStageBtn").onclick=async()=>{if(!f.startsWith("project:")&&!f.startsWith("custom:"))return;let x=f.slice(f.indexOf(":")+1);if(!de){de=!0,ge(`Clique novamente na lixeira para excluir "${g.name}".`),window.setTimeout(()=>{de=!1},3e3);return}de=!1,await pl(x),u=u.filter(E=>E.id!==x);let w=Sa().filter(E=>E.id!==x);localStorage.setItem(ti,JSON.stringify(w)),s?.onStageDeleted?.(x),u.length>0?(g=Qe(u[0]),f=`project:${u[0].id}`):(g=Qe(Ge[0]),f="builtin:0"),Jt(g),ka(f),$=g.layers[g.layers.length-1]?.id??g.layers[0].id,await ht(),Xe(),l=!1,ge("Fase salva removida.")};let Do=()=>{let x=I.pop();x&&(H.push(JSON.stringify(g)),g=JSON.parse(x),Jt(g),Xe(),me())},qo=()=>{let x=H.pop();x&&(I.push(JSON.stringify(g)),g=JSON.parse(x),Jt(g),Xe(),me())};a("undoBtn").onclick=Do,a("redoBtn").onclick=qo;let qs=e.querySelector("#mobileUndoBtn"),Os=e.querySelector("#mobileRedoBtn");qs&&(qs.onclick=()=>{Do(),mt(6)}),Os&&(Os.onclick=()=>{qo(),mt(6)});let En=e.querySelector("#fullscreenBtn"),Oo=()=>{if(!En)return;let x=!!document.fullscreenElement;En.classList.toggle("active",x),En.setAttribute("aria-pressed",x?"true":"false"),En.title=x?"Sair da tela cheia":"Tela cheia"};En&&(En.onclick=async()=>{document.fullscreenElement?await eo():await Nn(),Oo(),oa(),X()});let _s=()=>{Oo(),r&&!o&&(oa(),X())};document.addEventListener("fullscreenchange",_s),Oo();let Da=(x,w,E=!1)=>{let A=e.querySelector(`#${x}`);A&&(A.onclick=()=>{E&&Mn(!1),e.querySelector(`#${w}`)?.click()})};Da("mNewStageBtn","newStageBtn",!0),Da("mDelStageBtn","delStageBtn"),Da("mImportJsonBtn","importJsonBtn",!0),Da("mExportJsonBtn","exportJsonBtn"),Da("mCopyTsBtn","copyTsBtn"),Da("mSaveAndTestBtn","saveAndTestBtn",!0),Da("mSaveAndTestFuryBtn","saveAndTestFuryBtn",!0),Da("mSendToFlowBtn","sendToFlowBtn",!0),a("exportJsonBtn").onclick=()=>{De(g),sr(Ao(g)),ge(`JSON exportado: ${g.id}.json`)},a("copyTsBtn").onclick=async()=>{De(g);try{await navigator.clipboard.writeText(or(Ao(g))),ge("TypeScript copiado!")}catch{ge("N\xE3o foi poss\xEDvel copiar \u2014 use Exportar.",!0)}},a("importJsonBtn").onclick=()=>{let x=a("importJsonInput");x.value="",x.click()},a("importJsonInput").onchange=async x=>{let w=x.target,E=w.files?.[0];if(w.value="",!E)return;let A=wa(await E.text());if(!A.stage){ge(A.error??"JSON inv\xE1lido.",!0);return}Pe(),g=A.stage,Jt(g),$=g.layers[0].id,f="draft",ka("draft"),await ht(),Xe(),me(),ge(`Fase importada: ${g.name}`)};let zs=x=>{De(g);let w=Ao(g),E=Wo(w);if(en(w),!E.ok){ge(E.error??"Erro ao salvar rascunho.",!0);return}if(s?.onTestStage){s.onTestStage(w,x);return}window.location.href=x?"./index.html?stage=draft&fury=100":"./index.html?stage=draft"};a("saveAndTestBtn").onclick=()=>zs(!1),a("saveAndTestFuryBtn").onclick=()=>zs(!0);let Ns=e.querySelector("#editorBackBtn");Ns&&(Ns.onclick=()=>{s?.onBack?.()});let Fs=e.querySelector("#sendToFlowBtn");Fs&&(Fs.onclick=async()=>{if(l){if(!await O())return}else De(g);s?.onOpenCampaignFlow?.(Qe(g))}),a("clearDeployTilesBtn").onclick=()=>{Pe(),g.deployTiles=[],me(),ge("Tiles azuis de respawn limpos.")},a("bgUploadBtn").onclick=()=>a("bgFileInput").click(),a("bgFileInput").onchange=async x=>{let w=x.target.files?.[0];if(!w)return;let{dataUrl:E}=await Ld(w,1600,!1);Pe(),g.skyBackgroundUrl=E,await ht(),Xe(),me(),ge("Fundo em tela inteira carregado!")},a("bgPresetBtn").onclick=async()=>{Pe();let x=["./assets/bg/sky-clouds-juno.webp","./assets/bg/sky-breezy-juno.webp","./assets/bg/sky-sunset-juno.webp"],w=x.indexOf(g.skyBackgroundUrl??""),E=x[(w+1)%x.length];g.skyBackgroundUrl=E,await ht(),Xe(),me(),ge(["C\xE9u: Manh\xE3 Solar","C\xE9u: Ventos Nublados","C\xE9u: P\xF4r do Sol"][(w+1)%x.length])},a("bgUrlInp").onchange=async x=>{let w=x.target.value.trim();if(w==="(upload local)")return;Pe(),g.skyBackgroundUrl=w,await ht();let E=a("bgThumb");w?(E.src=w,E.style.visibility="visible"):(E.removeAttribute("src"),E.style.visibility="hidden"),me()},a("floorUploadBtn").onclick=()=>a("floorFileInput").click(),a("floorFileInput").onchange=async x=>{let w=x.target.files?.[0];if(!w)return;let{dataUrl:E,aspect:A}=await Ld(w,2688,!0);Pe(),g.paintedBackdrop.imageUrl=E,g.paintedBackdrop.imageAspect=A,g.paintedBackdrop.fitMode="cover",await ht(),Xe(),me(),ge(`Imagem do tabuleiro carregada! Padr\xE3o: ${2688}\xD7${1512} (16:9).`)},a("floorPresetBtn").onclick=async()=>{Pe();let x=[{url:"./assets/bg/stage1-penhasco-clean.webp",label:"Fase 1: Penhasco das Harpias"},{url:"./assets/bg/stage2-ponte-clean.webp",label:"Fase 2: Ponte dos Ventos"},{url:"./assets/bg/stage3-altar-clean.webp",label:"Fase 3: Altar do C\xE9u Partido"},{url:"./assets/bg/stage4-cidadela-clean.webp",label:"Fase 4: Cidadela das Nuvens"},{url:"./assets/bg/stage5-santuario-clean.webp",label:"Fase 5: Santu\xE1rio do Crep\xFAsculo"}],w=x.findIndex(A=>A.url===g.paintedBackdrop.imageUrl),E=x[(w+1)%x.length];g.paintedBackdrop.imageUrl=E.url,g.paintedBackdrop.imageAspect=Es,g.paintedBackdrop.fitMode="cover",await ht(),Xe(),me(),ge(E.label)},a("floorClearBtn").onclick=()=>{Pe(),g.paintedBackdrop.imageUrl="",Xe(),me(),ge("Imagem do ch\xE3o removida (modo grade pura).")},a("floorUrlInp").onchange=async x=>{let w=x.target.value.trim();if(w==="(upload local)")return;Pe(),g.paintedBackdrop.imageUrl=w,await ht();let E=w?m.stageBgs[w]:null;E&&E.naturalWidth>0&&E.naturalHeight>0&&(g.paintedBackdrop.imageAspect=E.naturalWidth/E.naturalHeight);let A=a("floorThumb");w?(A.src=w,A.style.visibility="visible"):(A.removeAttribute("src"),A.style.visibility="hidden"),X(),me()},a("floorFit").onchange=x=>{g.paintedBackdrop.fitMode=x.target.value,X(),me()};let wi=(x,w,E,A,q)=>{let G=a(x),U=a(w),N=Number(G.min),oe=Number(G.max);G.oninput=()=>{let ee=Number(G.value);g.paintedBackdrop[E]=ee,Vt(U,ee*A,q),X(),me()},U.oninput=()=>{let ee=Number(U.value);if(!Number.isFinite(ee))return;let se=Math.max(N,Math.min(oe,ee/A));g.paintedBackdrop[E]=se,G.value=String(se),X(),me()}};wi("floorScale","floorScaleNum","floorScale",100,1),wi("floorOffX","floorOffXNum","floorOffsetX",1,3),wi("floorOffY","floorOffYNum","floorOffsetY",1,3),wi("floorOpacity","floorOpacityNum","floorOpacity",100,0),a("metaName").oninput=x=>{g.name=x.target.value,me()},a("metaSub").oninput=x=>{g.subtitle=x.target.value,me()},a("metaId").oninput=x=>{g.id=x.target.value.trim()||"custom-stage",me()},a("metaTheme").onchange=x=>{g.theme=x.target.value,me()};let _o=document.getElementById("metaMusicTrack");_o&&(_o.onchange=()=>{let x=_o.value.trim();x?g.musicTrack=x:delete g.musicTrack,me()}),a("metaTurnLimit").onchange=x=>{g.turnLimit=Math.max(5,Number(x.target.value)||15),me()},a("metaMaxDeploy").onchange=x=>{g.maxDeploy=Math.max(1,Math.min(6,Number(x.target.value)||3)),me()},a("axisSpanSel").onchange=x=>{pe.axisSpan=Number(x.target.value)||4},a("calStepSel").onchange=x=>{B=Number(x.target.value)||.001},a("snapIsoBtn").onclick=()=>{Pe();let x=g.paintedBackdrop,w=Number.isFinite(x.imageAspect)&&x.imageAspect>0?x.imageAspect:16/9,E=Math.max(.015,Math.abs(x.vxU));x.vxU=E,x.vxV=E*.5*w,x.vyU=-E,x.vyV=E*.5*w,We(),me(),ge("Eixos alinhados em propor\xE7\xE3o isom\xE9trica 2:1 exata!")};let Vs=(x,w)=>{if(!x||typeof x!="object")return!1;let E=["originU","originV","vxU","vxV","vyU","vyV","dzV","imageAspect"];if(!E.slice(0,2).every(G=>typeof x[G]=="number"&&Number.isFinite(x[G])))return!1;Pe();let q=g.paintedBackdrop;for(let G of E){let U=x[G];if(typeof U=="number"&&Number.isFinite(U)){if(G==="imageAspect"&&U<=0)continue;q[G]=U}}if((x.fitMode==="cover"||x.fitMode==="contain")&&(q.fitMode=x.fitMode),typeof x.floorScale=="number"&&Number.isFinite(x.floorScale)&&(q.floorScale=Math.max(.2,Math.min(2.5,x.floorScale))),typeof x.floorOffsetX=="number"&&Number.isFinite(x.floorOffsetX)&&(q.floorOffsetX=x.floorOffsetX),typeof x.floorOffsetY=="number"&&Number.isFinite(x.floorOffsetY)&&(q.floorOffsetY=x.floorOffsetY),typeof x.floorOpacity=="number"&&Number.isFinite(x.floorOpacity)&&(q.floorOpacity=Math.max(.1,Math.min(1,x.floorOpacity))),x.elevOffsets&&typeof x.elevOffsets=="object"){let G={};for(let[U,N]of Object.entries(x.elevOffsets))typeof N=="number"&&Number.isFinite(N)&&(G[Number(U)]=N);q.elevOffsets=G}if(x.layerOffsets&&typeof x.layerOffsets=="object"){let G=x.layerOffsets;for(let U of Ne()){let N=G[String(U.elev)];typeof N=="number"&&Number.isFinite(N)&&(U.offsetZ=N)}}return Xe(),me(),ge(w),!0};a("copyCalBtn").onclick=async()=>{let x=g.paintedBackdrop,w={};for(let A of Ne())typeof A.offsetZ=="number"&&Number.isFinite(A.offsetZ)&&(w[String(A.elev)]=A.offsetZ);let E=JSON.stringify({originU:x.originU,originV:x.originV,vxU:x.vxU,vxV:x.vxV,vyU:x.vyU,vyV:x.vyV,dzV:x.dzV,imageAspect:x.imageAspect,fitMode:x.fitMode??"cover",floorScale:x.floorScale??1,floorOffsetX:x.floorOffsetX??0,floorOffsetY:x.floorOffsetY??0,floorOpacity:x.floorOpacity??1,elevOffsets:x.elevOffsets??{},layerOffsets:w},null,2);fe=E;try{localStorage.setItem(re,E)}catch{}try{await navigator.clipboard.writeText(E)}catch{}ge("Perspectiva copiada (origem + eixos + escala + andares)!")},a("pasteCalBtn").onclick=async()=>{let x=null;try{let w=await navigator.clipboard.readText();if(w&&w.trim().startsWith("{")){let E=JSON.parse(w);typeof E.originU=="number"&&typeof E.vxU=="number"&&(x=E)}}catch{}if(!x){let w=fe;if(!w)try{w=localStorage.getItem(re)}catch{}if(w)try{x=JSON.parse(w)}catch{}}(!x||!Vs(x,"Perspectiva colada!"))&&ge("Nenhuma perspectiva v\xE1lida copiada.",!0)},n("[data-persp-preset]").forEach(x=>{x.onclick=()=>{let w=x.dataset.perspPreset,E=u.find(q=>q.id===w)??Ge.find(q=>q.id===w);if(!E?.paintedBackdrop){ge("Preset n\xE3o encontrado.",!0);return}let A={};for(let q of E.layers??[])typeof q.offsetZ=="number"&&Number.isFinite(q.offsetZ)&&(A[String(q.elev)]=q.offsetZ);Vs({...E.paintedBackdrop,layerOffsets:A},`Perspectiva copiada de "${E.name}"!`)}}),a("resetCalBtn").onclick=()=>{Pe(),Object.assign(g.paintedBackdrop,{originU:.5,originV:.25,vxU:.04,vxV:.028,vyU:-.04,vyV:.028,dzV:-.075}),Xe(),me()},a("resetAllElevOffBtn").onclick=()=>{Pe();for(let x of Ne())x.offsetZ=0;ta(),Fe(),me()};let Cn=x=>{if(!V||!Number.isFinite(x))return;let w=pt(V.layerId),E=w?.tiles[`${V.x},${V.y}`];if(!(!w||!E)){if(w.locked){He(w.name);return}Math.abs(x)<4e-4?delete E.offsetZ:E.offsetZ=x,De(g),nt(),me()}};a("calSelTileOff").oninput=x=>{Cn(Number(x.target.value)),Kn()},a("calSelTileOffNum").oninput=x=>Cn(Number(x.target.value)),a("inspOffRange").oninput=x=>{Cn(Number(x.target.value)),Kn()},a("inspOffNum").oninput=x=>Cn(Number(x.target.value)),a("calSelTileReset").onclick=()=>Cn(0),a("inspResetOff").onclick=()=>Cn(0),a("clearAllTileOffBtn").onclick=()=>{Pe();for(let x of Ne())for(let w of Object.values(x.tiles))delete w.offsetZ;De(g),nt(),me(),ge("Offsets individuais zerados.")},a("inspActivateLayerBtn").onclick=()=>{V&&($=V.layerId,Fe(),nt())},a("inspElevUp").onclick=()=>{if(!V)return;let x=pt(V.layerId),w=x?.tiles[`${V.x},${V.y}`];if(!(!x||!w)){if(x.locked){He(x.name);return}Pe(),w.elev=Math.min(Po,ft(x,w)+1),De(g),Fe(),nt(),ut(),me()}},a("inspElevDown").onclick=()=>{if(!V)return;let x=pt(V.layerId),w=x?.tiles[`${V.x},${V.y}`];if(!(!x||!w)){if(x.locked){He(x.name);return}Pe(),w.elev=Math.max(0,ft(x,w)-1),De(g),Fe(),nt(),ut(),me()}},a("inspAbyss").onclick=()=>{if(!V)return;let x=pt(V.layerId);if(x){if(x.locked){He(x.name);return}Pe(),delete x.tiles[`${V.x},${V.y}`],Bi(g,V.x,V.y,x.id),V=null,De(g),Fe(),nt(),ut(),me()}},a("inspBlocked").onchange=x=>{if(!V)return;let w=pt(V.layerId),E=w?.tiles[`${V.x},${V.y}`];if(!w||!E)return;if(w.locked){He(w.name);return}let A=x.target.checked;Pe(),E.blocked=A,De(g),ut(),me()},a("applyGridSizeBtn").onclick=()=>R(Number(a("gridSizeInput").value)||10),n("[data-grid-preset]").forEach(x=>{x.onclick=()=>R(Number(x.dataset.gridPreset))}),a("makeIslandBtn").onclick=()=>{let x=ze();if(x.locked){He(x.name);return}Pe(),x.tiles={};let w=g.gridSize;for(let E=0;E<w;E++)for(let A=0;A<w;A++)A===0||E===0||A===w-1||E===w-1||(x.tiles[`${A},${E}`]={x:A,y:E});De(g),Xe(),me(),ge(`Ilha base gerada em "${x.name}"!`)},a("clearAllTilesBtn").onclick=()=>{Pe();for(let x of Ne())if(!x.locked){x.tiles={};for(let w of Object.keys(g.props))Bn(w)?.layerId===x.id&&delete g.props[w]}V=null,De(g),Xe(),me(),ge("Tiles das layers destravadas limpos.")},a("addFloorBtn").onclick=()=>{let x=Ne();if(x.length>Po){ge(`Limite m\xE1ximo de ${Po+1} andares.`,!0);return}Pe();let w=x.length,E=ir(w,x,`Andar ${w}`);x.push(E),Ln(g),$=E.id,Fe(),ta(),ut(),me(),ge(`Nova layer "${E.name}" criada no Andar Z${E.elev}!`)},a("showAllFloorsBtn").onclick=()=>{for(let x of Ne())x.visible=!0;pe.soloFloor=!1,a("togSoloFloor").checked=!1,Fe()},a("unlockAllFloorsBtn").onclick=()=>{for(let x of Ne())x.locked=!1;Fe()},a("togSoloFloor").onchange=x=>{pe.soloFloor=x.target.checked,Fe()},a("togDimInactive").onchange=x=>{pe.dimInactive=x.target.checked},a("togGhostGrid").onchange=x=>{pe.ghostGrid=x.target.checked},a("activeLayerElevNum").onchange=x=>{let w=Ne(),E=ze(),A=Math.max(0,Math.min(w.length-1,Math.floor(Number(x.target.value)||0))),q=w.indexOf(E);if(q===A||q<0)return;Pe();let[G]=w.splice(q,1);w.splice(A,0,G),Ln(g),$=G.id,Fe(),ta(),Dt(),ut(),me(),ge(`"${G.name}" movida para o Andar Z${G.elev}!`)},a("activeLayerZNum").oninput=x=>{let w=Number(x.target.value);Number.isFinite(w)&&(ze().offsetZ=w,De(g),ta(),me())},a("fillActiveFloorBtn").onclick=()=>{let x=ze();if(x.locked){He(x.name);return}Pe();for(let w=0;w<g.gridSize;w++)for(let E=0;E<g.gridSize;E++)x.tiles[`${E},${w}`]={x:E,y:w};De(g),Xe(),me(),ge(`Malha preenchida em "${x.name}".`)},a("clearActiveFloorBtn").onclick=()=>{let x=ze();if(x.locked){He(x.name);return}Pe();let w=Object.keys(x.tiles).length;x.tiles={};for(let E of Object.keys(g.props))Bn(E)?.layerId===x.id&&delete g.props[E];V?.layerId===x.id&&(V=null),De(g),Xe(),me(),ge(`${w} tile(s) removidos de "${x.name}".`)},a("stairDir").onchange=x=>{P=x.target.value},a("spawnFacing").onchange=x=>{L=x.target.value},a("spawnLvl").onchange=x=>{F=Math.max(1,Number(x.target.value)||1)},a("spawnJump").onchange=x=>{z=Math.max(1,Math.min(6,Number(x.target.value)||1))},a("spawnBoss").onchange=x=>{Y=x.target.checked},a("entPlacementMode").onchange=x=>{te=x.target.value,Fe()};let qa="all",zo="",Gs=x=>x.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");function Si(){let x=Gs(zo.trim()),w=0;n("#entToolGrid .tool-btn").forEach(E=>{if(E.dataset.spawnKeep==="1"){E.classList.remove("hidden");return}let A=qa==="all"||qa==="hero"&&E.dataset.spawnTeam==="hero"||qa==="enemy"&&E.dataset.spawnTeam==="enemy"||qa==="ground"&&E.dataset.spawnMove==="ground"||qa==="flying"&&E.dataset.spawnMove==="flying"||qa==="boss"&&(E.dataset.spawnBoss==="boss"||E.dataset.spawnBoss==="elite"),q=Gs(`${E.textContent??""} ${E.dataset.spawnKeywords??""}`),G=A&&(!x||q.includes(x));E.classList.toggle("hidden",!G),G&&w++}),a("entFilterEmpty").classList.toggle("hidden",w>0)}let No=a("entSearchInp");No.oninput=()=>{zo=No.value,Si()},a("entSearchClear").onclick=()=>{zo="",No.value="",qa="all",n("[data-ent-filter]").forEach(x=>{x.classList.toggle("active",x.dataset.entFilter==="all")}),Si()},n("[data-ent-filter]").forEach(x=>{x.onclick=()=>{qa=x.dataset.entFilter||"all",n("[data-ent-filter]").forEach(w=>{w.classList.toggle("active",w===x)}),Si()}}),Si(),a("togWire").onchange=x=>{pe.wireframe=x.target.checked},a("togColors").onchange=x=>{pe.elevColors=x.target.checked},a("togSkirts").onchange=x=>{pe.skirts3D=x.target.checked},a("togBg").onchange=x=>{pe.showBg=x.target.checked},a("togEnt").onchange=x=>{pe.showEntities=x.target.checked},a("togHandles").onchange=x=>{pe.showHandles=x.target.checked},a("gridOpacity").oninput=x=>{pe.gridOpacity=Number(x.target.value)},a("resetCamBtn").onclick=()=>{ke.zoom=1,ke.panX=0,ke.panY=0,X()};let ki=!1,Ti=!1,Mi="",Fo=0,Vo=0,Ei=!1,In=!1,Xa=!1,Ci="",Us=x=>{let w=c.getBoundingClientRect();return{x:x.clientX-w.left,y:x.clientY-w.top}},Ws=(x,w,E)=>{if(!pe.showHandles)return null;let A=Zn();for(let q of["origin","x","y","z"])if(Math.hypot(x-A[q].x,w-A[q].y)<=E)return q;return null},Xs=(x,w,E)=>{let A=g.paintedBackdrop,q=Ht(A,ke,we,$e),G=(w-q.x)/q.w,U=(E-q.y)/q.h,N=pe.axisSpan;x==="origin"?(A.originU=G,A.originV=U):x==="x"?(A.vxU=(G-A.originU)/N,A.vxV=(U-A.originV)/N):x==="y"?(A.vyU=(G-A.originU)/N,A.vyV=(U-A.originV)/N):x==="z"&&(A.dzV=Math.min(-.005,U-A.originV)),We(),me()},Ya=(x,w)=>{let E=Sn(x,w);if(le=E.coord,ae=E.ref,ae){let A=pt(ae.layerId),q=A?.tiles[`${ae.x},${ae.y}`],G=A&&q?ft(A,q):sa(ae.x,ae.y);i(`(${ae.x}, ${ae.y}) \u2022 Z${G} \u2022 ${A?.name??""}`)}else if(le){let A=sa(le.x,le.y);i(`(${le.x}, ${le.y}) \u2022 ${A<0?"Vazio":`Z${A}`}`)}else i("\u2014");return E},Vd=()=>y!=="tile-fill"&&y!=="tile-select"&&!y.startsWith("spawn-")&&y!=="elev-up"&&y!=="elev-down",ei=()=>{Ae=null,In=!1,Xa=!1,Ci=""},Gd=()=>{if(!Xa)return;let x=I.pop();x&&(g=JSON.parse(x),Jt(g),Xe(),me()),Xa=!1};c.addEventListener("contextmenu",x=>x.preventDefault()),c.addEventListener("pointerdown",x=>{if(x.pointerType==="touch"||x.pointerType==="pen")return;let w=Us(x);if(Fo=w.x,Vo=w.y,x.button===1||x.button===2||Ei||y==="pan"){ki=!0;return}let E=Ws(w.x,w.y,15);if(E){Pe(),je=E;return}let A=Sn(w.x,w.y);if(!A.coord){y==="tile-select"&&(V=null,nt());return}y!=="tile-select"&&Pe(),Ti=y!=="tile-fill"&&y!=="tile-select",Mi=Ie(A.coord.x,A.coord.y,A.ref?.layerId??ze().id),xa(A.coord.x,A.coord.y,w.x,w.y)}),c.addEventListener("pointermove",x=>{if(x.pointerType==="touch"||x.pointerType==="pen")return;let w=Us(x);if(ki){ke.panX+=w.x-Fo,ke.panY+=w.y-Vo,Fo=w.x,Vo=w.y;return}if(je){Xs(je,w.x,w.y);return}if(Ya(w.x,w.y),Ti&&le&&!y.startsWith("spawn-")&&y!=="elev-up"&&y!=="elev-down"){let E=Ie(le.x,le.y,ae?.layerId??ze().id);E!==Mi&&(Mi=E,xa(le.x,le.y,w.x,w.y))}});let Ys=x=>{x.pointerType==="touch"||x.pointerType==="pen"||(ki=!1,je=null,Ti=!1,Mi="")};window.addEventListener("pointerup",Ys);let Ud=Io(c,{press(x){Ho?.classList.contains("open")&&$o(!1),ei(),Ya(x.x,x.y);let w=Ws(x.x,x.y,28);if(w){Ae=w,mt(10);return}y==="pan"&&(In=!0)},tap(x){if(Ae||In){ei();return}let w=Ya(x.x,x.y);if(!w.coord){y==="tile-select"&&(V=null,nt());return}y!=="tile-select"&&Pe(),xa(w.coord.x,w.coord.y,x.x,x.y),mt(6)},longPress(x){if(Ae||In)return;let w=Ya(x.x,x.y),E=ea(x.x,x.y);if(E){V=E,nt();let A=pt(E.layerId),q=A?.tiles[`${E.x},${E.y}`],G=A&&q?ft(A,q):sa(E.x,E.y),U=`(${E.x}, ${E.y}) \u2022 Z${G} \u2022 ${A?.name??""}`;i(U),ge(`\u2316 Selecionado: ${U}`),mt(18)}else if(w.coord){let A=ze();A.tiles[`${w.coord.x},${w.coord.y}`]?(V={layerId:A.id,x:w.coord.x,y:w.coord.y},nt(),ge(`\u2316 Selecionado: (${w.coord.x}, ${w.coord.y}) \u2022 ${A.name}`),mt(18)):(V=null,nt())}},dragStart(x){if(Ae){Pe(),Xa=!0;return}if(In||y==="tile-fill"||y==="tile-select")return;let w=Ya(x.x,x.y);w.coord&&(Pe(),Xa=!0,Ci=Ie(w.coord.x,w.coord.y,w.ref?.layerId??ze().id),xa(w.coord.x,w.coord.y,x.x,x.y))},dragMove(x,w,E){if(Ae){Xs(Ae,x.x,x.y);return}if(In){ke.panX+=w,ke.panY+=E;return}if(y==="tile-fill"||y==="tile-select"){Ya(x.x,x.y);return}let A=Ya(x.x,x.y);if(!Vd()||!A.coord)return;let q=Ie(A.coord.x,A.coord.y,A.ref?.layerId??ze().id);q!==Ci&&(Xa||(Pe(),Xa=!0),Ci=q,xa(A.coord.x,A.coord.y,x.x,x.y))},dragEnd(){ei()},dragCancel(){Gd(),ei()},pinch(x){ke.panX+=x.dx,ke.panY+=x.dy;let w=Math.max(.45,Math.min(2.8,ke.zoom*x.dScale));Yn(ke,w,x.cx,x.cy,we,$e),X()},pinchEnd(){ei()}},{pointerTypes:["touch","pen"],local:!0,longPress:!0});c.addEventListener("wheel",x=>{x.preventDefault(),ke.zoom=Math.max(.45,Math.min(2.8,ke.zoom-x.deltaY*.001)),X()},{passive:!1});let Ks=x=>{if(!r||o)return;let w=x.key.toLowerCase();if((x.ctrlKey||x.metaKey)&&w==="s"){x.preventDefault(),O();return}let E=x.target?.tagName;if(!(E==="INPUT"||E==="SELECT"||E==="TEXTAREA")){if(x.code==="Space"){Ei=!0;return}if((x.ctrlKey||x.metaKey)&&w==="z")x.preventDefault(),Do();else if((x.ctrlKey||x.metaKey)&&w==="y")x.preventDefault(),qo();else if(w==="b")C!=="tiles"&&Re("tiles"),ve("tile-add");else if(w==="e")C!=="tiles"&&Re("tiles"),ve("tile-erase");else if(w==="g")C!=="tiles"&&Re("tiles"),ve("tile-fill");else if(w==="s")ve("tile-select");else if(w==="v")ve("pan");else if(x.key==="["){let A=[1,2,3,5];et(A[Math.max(0,A.indexOf(D)-1)])}else if(x.key==="]"){let A=[1,2,3,5];et(A[Math.min(A.length-1,A.indexOf(D)+1)])}}},Zs=x=>{x.code==="Space"&&(Ei=!1)},Ii=()=>{r&&!o&&(oa(),X())},Qs=()=>{je=null,ki=!1,Ti=!1,Ei=!1};window.addEventListener("keydown",Ks),window.addEventListener("keyup",Zs),window.addEventListener("resize",Ii),window.addEventListener("blur",Qs),window.addEventListener("juno:viewport",Ii);async function Js(x){let w=await si();u=w.stages,h=w.diskAvailable,v();let E=u.find(G=>G.id===x),A=Sa().find(G=>G.id===x),q=Ge.findIndex(G=>G.id===x);if(E)g=Qe(E),f=`project:${E.id}`;else if(q>=0)g=Qe(Ge[q]),f=`builtin:${q}`;else if(A)g=Qe(A),f=`custom:${A.id}`;else return;ka(f),V=null,Jt(g),$=g.layers[g.layers.length-1]?.id??g.layers[0].id,await ht(),Xe(),l=!1,oa()}async function Wd(){g=ji(10),Jt(g),f="draft",ka("draft"),V=null,$=g.layers[0].id,await ht(),Xe(),me(),oa(),ge("Nova fase em branco criada!")}return s?.startBlank?(g=ji(10),Jt(g),f="draft",$=g.layers[0].id):s?.initialStageId&&await Js(s.initialStageId),yi(),await ht(),oa(),Xe(),Re("images"),l=!!s?.startBlank,d=requestAnimationFrame(J),{loadStageById:Js,createBlankStageNow:Wd,setVisible(x){r=x,x&&!o?(oa(),cancelAnimationFrame(d),d=requestAnimationFrame(J)):cancelAnimationFrame(d)},resizeCanvas(){oa(),X()},dispose(){o=!0,cancelAnimationFrame(d),Ud(),document.removeEventListener("fullscreenchange",_s),window.removeEventListener("pointerup",Ys),window.removeEventListener("keydown",Ks),window.removeEventListener("keyup",Zs),window.removeEventListener("resize",Ii),window.removeEventListener("blur",Qs),window.removeEventListener("juno:viewport",Ii)}}}typeof document<"u"&&!document.getElementById("gameCanvas")&&window.addEventListener("DOMContentLoaded",()=>{di(),document.body.id=document.body.id||"junoStandaloneEditorRoot",Ds({root:document.body,hostId:document.body.id})});var $d="juno-stage-editor-overlay-css",bi="stageEditorOverlay",Bo=class{constructor(e){S(this,"cb");S(this,"overlay");S(this,"controller",null);S(this,"mountingPromise",null);S(this,"visible",!1);this.cb=e,this.ensureStyles(),this.overlay=this.buildOverlay(),document.body.appendChild(this.overlay)}ensureStyles(){if(document.getElementById($d))return;let e=document.createElement("style");e.id=$d,e.textContent=`
      #${bi} {
        position: fixed;
        inset: 0;
        width: 100%;
        height: 100vh;
        height: 100dvh;
        height: var(--app-h, 100dvh);
        z-index: 66;
        overflow: hidden;
        background: #0b0f1b;
        pointer-events: auto;
        overscroll-behavior: none;
      }
      #${bi}.hidden {
        display: none !important;
      }
    `,document.head.appendChild(e)}buildOverlay(){let e=document.getElementById(bi);e&&e.remove();let t=document.createElement("div");return t.id=bi,t.className="hidden",t}async show(e){if(this.visible=!0,this.overlay.classList.remove("hidden"),!this.controller){this.mountingPromise||(this.mountingPromise=Ds({root:this.overlay,hostId:bi,initialStageId:e?.stageId,startBlank:e?.startBlank,onBack:()=>this.cb.onBack(),onStageSaved:(t,a)=>this.cb.onStageSaved(t,a),onStageDeleted:t=>this.cb.onStageDeleted(t),onOpenCampaignFlow:t=>this.cb.onOpenCampaignFlow(t),onTestStage:(t,a)=>this.cb.onTestStage(t,a)})),this.controller=await this.mountingPromise,this.mountingPromise=null,this.controller.setVisible(this.visible);return}this.controller.setVisible(!0),e?.startBlank?await this.controller.createBlankStageNow():e?.stageId?await this.controller.loadStageById(e.stageId):this.controller.resizeCanvas()}hide(){this.visible=!1,this.overlay.classList.add("hidden"),this.controller?.setVisible(!1)}isVisible(){return this.visible}};var Dd="juno-cinematic-css",Hp=26,Od=2600,_d=1e3,vn=1250,zd=1700;function qd(s){return`./assets/portraits/${s}.webp`}function $p(s,e="#fde047"){let t=s.trim();return/^#[0-9a-fA-F]{3,8}$/.test(t)||/^(rgba?|hsla?)\(\s*[\d.,\s/%+-]+\)$/.test(t)?t:e}var Dp=`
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
  animation: jc-chapter-life ${Od}ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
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
  animation: jc-turn-glide ${_d}ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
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
  animation: jc-cutin-bg ${vn}ms ease-out forwards;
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
  animation: jc-cutin-band-life ${vn}ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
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
  animation: jc-burst-spin ${vn}ms linear forwards;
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
  animation: jc-cutin-portrait-in ${vn}ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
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
  animation: jc-cutin-img-zoom ${vn}ms ease-out forwards;
}

.jc-cutin-text {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  max-width: 540px;
  animation: jc-cutin-text-in ${vn}ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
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
  animation: jc-boss-life ${zd}ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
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

.jc-help-touch-wrap {
  padding: 10px 12px;
  border-radius: 10px;
  background: rgba(12, 22, 38, 0.86);
  border: 1px solid rgba(250, 227, 162, 0.48);
  margin-bottom: 12px;
}
.jc-help-touch-title {
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #fde68a;
  margin-bottom: 7px;
}
.jc-help-touch-list {
  margin: 0;
  padding-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 5px;
  font-size: 12px;
  line-height: 1.4;
  color: #f1f5f9;
}
.jc-help-touch-list li strong {
  color: #fef08a;
}
.jc-help-kbd-details {
  margin-bottom: 12px;
}
.jc-help-kbd-details summary {
  cursor: pointer;
  min-height: 36px;
  display: inline-flex;
  align-items: center;
  font-size: 11px;
  font-weight: 700;
  color: #9eb0c9;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}
.jc-help-kbd-details .jc-help-keys-wrap {
  margin-top: 6px;
  margin-bottom: 0;
}

/* Touch Targets */
html.is-touch .jc-dialogue-skip {
  min-height: 44px;
  min-width: 78px;
  top: -22px;
  padding: 0 18px;
  font-size: 12px;
}
html.is-touch .jc-help-close {
  width: 44px;
  height: 44px;
  font-size: 20px;
}
html.is-touch .jc-help-ok {
  min-height: 44px;
  padding: 0 26px;
  font-size: 12.5px;
}
html.is-touch .jc-help-card {
  -webkit-overflow-scrolling: touch;
  overscroll-behavior: contain;
}

@media (pointer: coarse) {
  .jc-dialogue-skip {
    min-height: 44px;
    min-width: 78px;
    top: -22px;
    padding: 0 18px;
    font-size: 12px;
  }
  .jc-help-close {
    width: 44px;
    height: 44px;
    font-size: 20px;
  }
  .jc-help-ok {
    min-height: 44px;
    padding: 0 26px;
    font-size: 12.5px;
  }
  .jc-help-card {
    -webkit-overflow-scrolling: touch;
    overscroll-behavior: contain;
  }
}

/* Compact Landscape Phones (740x360, 844x390, 915x412) */
html.is-short .jc-chapter-wrap {
  padding-top: min(24vh, 104px);
}
html.is-short .jc-chapter-band {
  padding: 12px 18px;
}
html.is-short .jc-turn-wrap {
  top: 38vh;
}
html.is-short .jc-boss-wrap {
  padding-top: min(22vh, 84px);
}
html.is-short .jc-boss-banner {
  padding: 12px 26px;
}
html.is-short .jc-dialogue-scrim {
  padding: 28px max(12px, env(safe-area-inset-right, 0px)) max(10px, env(safe-area-inset-bottom, 0px)) max(12px, env(safe-area-inset-left, 0px));
}
html.is-short .jc-dialogue-box {
  min-height: 88px;
  padding: 12px 16px 10px;
  gap: 12px;
}
html.is-short .jc-dialogue-portrait {
  width: 82px;
  height: 82px;
  margin-top: -24px;
}
html.is-short .jc-dialogue-speaker {
  font-size: 15px;
}
html.is-short .jc-dialogue-text {
  font-size: 13px;
  line-height: 1.38;
  min-height: 36px;
}
html.is-short .jc-dialogue-body {
  gap: 4px;
}
html.is-short .jc-cutin-band {
  height: clamp(142px, 52vh, 210px);
  transform: rotate(-4.5deg);
}
html.is-short .jc-cutin-content {
  flex-direction: row !important;
  text-align: left !important;
  gap: 20px;
  width: min(92vw, 760px);
  transform: rotate(4.5deg);
}
html.is-short .jc-cutin-portrait-shell {
  width: clamp(114px, 38vh, 168px);
  height: clamp(114px, 38vh, 168px);
}
html.is-short .jc-cutin-text {
  align-items: flex-start !important;
  gap: 5px;
}
html.is-short .jc-cutin-skill {
  font-size: clamp(22px, 4.4vw, 34px);
}
html.is-short .jc-cutin-quote {
  font-size: clamp(12px, 3.3vh, 14.5px);
  border-left: 3px solid var(--jc-accent) !important;
  border-top: none !important;
  padding: 3px 0 3px 10px !important;
}
html.is-short .jc-help-backdrop {
  padding: max(8px, env(safe-area-inset-top, 0px)) max(12px, env(safe-area-inset-right, 0px)) max(8px, env(safe-area-inset-bottom, 0px)) max(12px, env(safe-area-inset-left, 0px));
}
html.is-short .jc-help-card {
  width: min(700px, 100%);
  max-height: calc(var(--app-h, 100dvh) - 18px);
  padding: 12px 16px 14px;
}
html.is-short .jc-help-head {
  padding-bottom: 8px;
  margin-bottom: 10px;
}
html.is-short .jc-help-title {
  font-size: 16.5px;
}
html.is-short .jc-help-grid {
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
  margin-bottom: 10px;
}
html.is-short .jc-help-item {
  padding: 8px 10px;
}
html.is-short .jc-help-item p {
  font-size: 11.5px;
}

@media (max-height: 500px) {
  .jc-chapter-wrap { padding-top: min(24vh, 104px); }
  .jc-chapter-band { padding: 12px 18px; }
  .jc-turn-wrap { top: 38vh; }
  .jc-boss-wrap { padding-top: min(22vh, 84px); }
  .jc-dialogue-scrim {
    padding: 28px max(12px, env(safe-area-inset-right, 0px)) max(10px, env(safe-area-inset-bottom, 0px)) max(12px, env(safe-area-inset-left, 0px));
  }
  .jc-dialogue-box { min-height: 88px; padding: 12px 16px 10px; gap: 12px; }
  .jc-dialogue-portrait { width: 82px; height: 82px; margin-top: -24px; }
  .jc-dialogue-text { font-size: 13px; min-height: 36px; }
  .jc-cutin-band { height: clamp(142px, 52vh, 210px); transform: rotate(-4.5deg); }
  .jc-cutin-content {
    flex-direction: row;
    text-align: left;
    gap: 20px;
    width: min(92vw, 760px);
    transform: rotate(4.5deg);
  }
  .jc-cutin-portrait-shell { width: clamp(114px, 38vh, 168px); height: clamp(114px, 38vh, 168px); }
  .jc-cutin-text { align-items: flex-start; gap: 5px; }
  .jc-cutin-skill { font-size: clamp(22px, 4.4vw, 34px); }
  .jc-cutin-quote {
    font-size: clamp(12px, 3.3vh, 14.5px);
    border-left: 3px solid var(--jc-accent);
    border-top: none;
    padding: 3px 0 3px 10px;
  }
  .jc-help-backdrop {
    padding: max(8px, env(safe-area-inset-top, 0px)) max(12px, env(safe-area-inset-right, 0px)) max(8px, env(safe-area-inset-bottom, 0px)) max(12px, env(safe-area-inset-left, 0px));
  }
  .jc-help-card {
    width: min(700px, 100%);
    max-height: calc(var(--app-h, 100dvh) - 18px);
    padding: 12px 16px 14px;
    overscroll-behavior: contain;
    -webkit-overflow-scrolling: touch;
  }
  .jc-help-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
}

@media (orientation: portrait) {
  .jc-dialogue-scrim {
    padding: 36px max(10px, env(safe-area-inset-right, 0px)) max(14px, env(safe-area-inset-bottom, 0px)) max(10px, env(safe-area-inset-left, 0px));
  }
  .jc-help-backdrop {
    padding: max(12px, env(safe-area-inset-top, 0px)) max(10px, env(safe-area-inset-right, 0px)) max(12px, env(safe-area-inset-bottom, 0px)) max(10px, env(safe-area-inset-left, 0px));
  }
  .jc-help-card {
    max-height: calc(var(--app-h, 100dvh) - 24px);
    overscroll-behavior: contain;
    -webkit-overflow-scrolling: touch;
  }
}
`,qp=[{icon:"\u26F0",title:"Eleva\xE7\xE3o",desc:"Atacar do alto concede +15% de dano por n\xEDvel (at\xE9 +30%). De baixo, o dano cai 10%."},{icon:"\u2694",title:"Costas e Flanco",desc:"Golpear pelas costas d\xE1 +30% de dano e mais F\xFAria; pelo flanco, +15% b\xF4nus."},{icon:"\u{1F4A5}",title:"Barril Explosivo",desc:"Detona em cruz causando 28 de dano, Queimadura (2 turnos), empurr\xE3o e rea\xE7\xE3o em cadeia."},{icon:"\u{1F300}",title:"Ring-Out no Abismo",desc:"Empurrar qualquer inimigo para fora da borda causa abate imediato \u2014 inclusive Bosses!"},{icon:"\u{1F525}",title:"F\xFAria & Arte Suprema",desc:"Combates e jogadas t\xE1ticas enchem a F\xFAria. Em 100%, libere a Suprema sem gastar PA."},{icon:"\u2726",title:"Luz vs Voadores",desc:"Habilidades de Luz causam dano b\xF4nus contra Harpias e quebram a resist\xEAncia a\xE9rea."}],Op=[{key:"A",label:"A\xE7\xF5es"},{key:"1\u20135",label:"Skills"},{key:"U",label:"Suprema (100%)"},{key:"Z",label:"Desfazer"},{key:"Q / E",label:"Girar c\xE2mera"},{key:"R",label:"Centralizar"},{key:"Espa\xE7o / Enter",label:"Passar turno / Avan\xE7ar"},{key:"H / ?",label:"Guia T\xE1tico"},{key:"Esc",label:"Voltar / Fechar"}],_p=[{action:"Tocar numa casa",desc:"pr\xE9-visualizar movimento/alvo; tocar de novo na mesma casa = confirmar."},{action:"Tocar no her\xF3i ativo",desc:"abrir/fechar habilidades."},{action:"Arrastar com 1 dedo",desc:"mover a c\xE2mera."},{action:"Pin\xE7a com 2 dedos",desc:"zoom."},{action:"Toque longo numa unidade",desc:"ver detalhes."},{action:"Bot\xF5es na tela",desc:"A\xE7\xE3o, Suprema, Desfazer/Passar, Girar c\xE2mera \u27F2 \u27F3, Centralizar, Menu (\u2630)."}],jo=class{constructor(){S(this,"chapterEl",null);S(this,"chapterTimer",null);S(this,"turnEl",null);S(this,"turnTimer",null);S(this,"bossEl",null);S(this,"bossTimer",null);S(this,"cutinEl",null);S(this,"cutinTimer",null);S(this,"cutinResolve",null);S(this,"dialogueEl",null);S(this,"typeTimer",null);S(this,"dialogueLines",[]);S(this,"dialogueIdx",0);S(this,"dialogueChars",0);S(this,"dialogueDoneCb",null);S(this,"dialogueBlipCb");S(this,"dialogueTextEl",null);S(this,"dialogueNextEl",null);S(this,"dialogueFullText","");S(this,"helpEl",null);S(this,"keyListenerAttached",!1);S(this,"onKeyDown",e=>{if(this.helpEl){e.key==="Escape"&&(e.preventDefault(),e.stopPropagation(),this.toggleHelpModal(!1));return}this.dialogueEl&&(e.key===" "||e.key==="Enter"?(e.preventDefault(),e.stopPropagation(),this.advanceDialogue()):e.key==="Escape"&&(e.preventDefault(),e.stopPropagation(),this.finishDialogue()))});this.ensureStyles()}ensureStyles(){if(document.getElementById(Dd))return;let e=document.createElement("style");e.id=Dd,e.textContent=Dp,document.head.appendChild(e)}syncKeyListener(){let e=!!(this.dialogueEl||this.helpEl);e&&!this.keyListenerAttached?(window.addEventListener("keydown",this.onKeyDown,!0),this.keyListenerAttached=!0):!e&&this.keyListenerAttached&&(window.removeEventListener("keydown",this.onKeyDown,!0),this.keyListenerAttached=!1)}showChapterBanner(e,t,a){this.ensureStyles(),this.clearChapterBanner();let n=document.createElement("div");n.className="jc-chapter-wrap",n.setAttribute("role","status");let i=document.createElement("div");i.className="jc-chapter-band";let r=document.createElement("div");r.className="jc-chapter-sheen",i.appendChild(r);let o=document.createElement("div");o.className="jc-chapter-eyebrow",o.textContent=e,i.appendChild(o);let l=document.createElement("h2");l.className="jc-chapter-title",l.textContent=t,i.appendChild(l);let d=document.createElement("div");d.className="jc-chapter-ornament",d.append(document.createElement("span"),document.createElement("i"),document.createElement("span")),i.appendChild(d);let c=document.createElement("div");c.className="jc-chapter-obj",c.textContent=a,i.appendChild(c),n.appendChild(i),n.addEventListener("click",()=>this.clearChapterBanner()),document.body.appendChild(n),this.chapterEl=n,this.chapterTimer=window.setTimeout(()=>this.clearChapterBanner(),Od)}showTurnBanner(e,t){this.ensureStyles(),this.clearTurnBanner();let a=document.createElement("div");a.className="jc-turn-wrap",a.setAttribute("aria-live","polite");let n=document.createElement("div");n.className=t?"jc-turn-ribbon enemy":"jc-turn-ribbon";let i=document.createElement("span");i.className="jc-turn-gem";let r=document.createElement("span");r.textContent=e;let o=document.createElement("span");o.className="jc-turn-gem",n.append(i,r,o),a.appendChild(n),document.body.appendChild(a),this.turnEl=a,this.turnTimer=window.setTimeout(()=>this.clearTurnBanner(),_d)}showDialogue(e,t,a){if(this.ensureStyles(),this.clearDialogueOnly(),e.length===0){t();return}this.dialogueLines=e,this.dialogueIdx=0,this.dialogueDoneCb=t,this.dialogueBlipCb=a;let n=document.createElement("div");n.className="jc-dialogue-scrim",n.addEventListener("click",i=>{i.target===n&&this.advanceDialogue()}),document.body.appendChild(n),this.dialogueEl=n,this.syncKeyListener(),this.renderDialogueLine()}renderDialogueLine(){if(!this.dialogueEl)return;this.clearTypeTimer();let e=this.dialogueLines[this.dialogueIdx];if(!e){this.finishDialogue();return}this.dialogueEl.textContent="";let t=document.createElement("div");t.className=`jc-dialogue-box ${e.side==="right"?"side-right":"side-left"}`,t.setAttribute("role","dialog"),t.setAttribute("aria-label",e.speaker);let a=document.createElement("button");a.type="button",a.className="jc-dialogue-skip",a.textContent="Pular",a.addEventListener("click",b=>{b.stopPropagation(),this.finishDialogue()}),t.appendChild(a);let n=document.createElement("div");n.className="jc-dialogue-portrait";let i=document.createElement("img");i.src=qd(e.sprite),i.alt=e.speaker,i.draggable=!1,n.appendChild(i),t.appendChild(n);let r=document.createElement("div");r.className="jc-dialogue-body";let o=document.createElement("div");o.className="jc-dialogue-head";let l=document.createElement("span");l.className="jc-dialogue-speaker",l.textContent=e.speaker;let d=document.createElement("span");d.className="jc-dialogue-role",d.textContent=e.role,o.append(l,d);let c=document.createElement("p");c.className="jc-dialogue-text",c.textContent="";let p=document.createElement("div");p.className="jc-dialogue-foot";let m=document.createElement("span");m.className="jc-dialogue-next";let u=document.createElement("span");u.textContent=this.dialogueIdx<this.dialogueLines.length-1?"Avan\xE7ar":"Iniciar";let h=document.createElement("span");h.className="jc-dialogue-next-gem",m.append(u,h),p.appendChild(m),r.append(o,c,p),t.appendChild(r),t.addEventListener("click",()=>this.advanceDialogue()),this.dialogueEl.appendChild(t),this.dialogueTextEl=c,this.dialogueNextEl=m,this.dialogueFullText=e.text,this.dialogueChars=0,this.typeTimer=window.setInterval(()=>{if(!this.dialogueTextEl){this.clearTypeTimer();return}this.dialogueChars++;let b=this.dialogueFullText[this.dialogueChars-1];this.dialogueTextEl.textContent=this.dialogueFullText.slice(0,this.dialogueChars),b&&b.trim().length>0&&this.dialogueChars%3===1&&this.dialogueBlipCb?.(),this.dialogueChars>=this.dialogueFullText.length&&this.completeCurrentLine()},Hp)}completeCurrentLine(){this.clearTypeTimer(),this.dialogueChars=this.dialogueFullText.length,this.dialogueTextEl&&(this.dialogueTextEl.textContent=this.dialogueFullText),this.dialogueNextEl?.classList.add("ready")}advanceDialogue(){if(this.dialogueEl){if(this.dialogueChars<this.dialogueFullText.length){this.completeCurrentLine();return}this.dialogueIdx++,this.dialogueIdx>=this.dialogueLines.length?this.finishDialogue():this.renderDialogueLine()}}finishDialogue(){let e=this.dialogueDoneCb;this.clearDialogueOnly(),e?.()}playUltimateCutIn(e,t,a,n,i){this.ensureStyles(),this.clearCutIn();let r=$p(i),o=document.createElement("div");o.className="jc-cutin-root",o.style.setProperty("--jc-accent",r),o.setAttribute("aria-live","assertive");let l=document.createElement("div");l.className="jc-cutin-backdrop",o.appendChild(l);let d=document.createElement("div");d.className="jc-cutin-flash",o.appendChild(d);let c=document.createElement("div");c.className="jc-cutin-band";let p=document.createElement("div");p.className="jc-cutin-tint";let m=document.createElement("div");m.className="jc-cutin-speedlines";let u=document.createElement("div");u.className="jc-cutin-burst";let h=document.createElement("div");h.className="jc-cutin-sweep";let b=document.createElement("div");b.className="jc-cutin-content";let f=document.createElement("div");f.className="jc-cutin-portrait-shell";let g=document.createElement("div");g.className="jc-cutin-portrait-inner";let v=document.createElement("img");v.src=qd(e),v.alt=t,v.draggable=!1,g.appendChild(v),f.appendChild(g);let k=document.createElement("div");k.className="jc-cutin-text";let T=document.createElement("div");T.className="jc-cutin-eyebrow",T.textContent=`Arte Suprema \u2022 ${t}`;let I=document.createElement("h2");I.className="jc-cutin-skill",I.textContent=a;let H=document.createElement("p");return H.className="jc-cutin-quote",H.textContent=`\u201C${n}\u201D`,k.append(T,I,H),b.append(f,k),c.append(p,m,u,b,h),o.appendChild(c),document.body.appendChild(o),this.cutinEl=o,new Promise(C=>{this.cutinResolve=C,this.cutinTimer=window.setTimeout(()=>{this.clearCutIn()},vn)})}showBossKillBanner(e,t){this.ensureStyles(),this.clearBossKillBanner();let a=document.createElement("div");a.className="jc-boss-wrap",a.setAttribute("aria-live","assertive");let n=document.createElement("div");n.className=t?"jc-boss-banner ringout":"jc-boss-banner";let i=document.createElement("div");i.className="jc-boss-kicker",i.textContent=t?"\u2726 Golpe de Mestre \u2726":"\u2726 Vit\xF3ria Decisiva \u2726";let r=document.createElement("h2");r.className="jc-boss-title",r.textContent=t?"QUEDA REAL NO ABISMO!":"BOSS ABATIDO!";let o=document.createElement("div");o.className="jc-boss-name",o.textContent=e,n.append(i,r,o),a.appendChild(n),document.body.appendChild(a),this.bossEl=a,this.bossTimer=window.setTimeout(()=>this.clearBossKillBanner(),zd)}toggleHelpModal(e){if(this.ensureStyles(),!(e??!this.helpEl)){this.clearHelpModal();return}if(this.helpEl)return;let a=document.createElement("div");a.className="jc-help-backdrop",a.setAttribute("role","dialog"),a.setAttribute("aria-modal","true"),a.setAttribute("aria-label","Guia T\xE1tico"),a.addEventListener("click",h=>{h.target===a&&this.toggleHelpModal(!1)});let n=document.createElement("div");n.className="jc-help-card";let i=document.createElement("div");i.className="jc-help-head";let r=document.createElement("h3");r.className="jc-help-title",r.textContent="Guia T\xE1tico \u2014 Cr\xF4nicas de Juno";let o=document.createElement("button");o.type="button",o.className="jc-help-close",o.setAttribute("aria-label","Fechar guia"),o.textContent="\xD7",o.addEventListener("click",()=>this.toggleHelpModal(!1)),i.append(r,o);let l=document.createElement("div");l.className="jc-help-grid";for(let h of qp){let b=document.createElement("div");b.className="jc-help-item";let f=document.createElement("div");f.className="jc-help-item-head";let g=document.createElement("span");g.textContent=h.icon;let v=document.createElement("span");v.textContent=h.title,f.append(g,v);let k=document.createElement("p");k.textContent=h.desc,b.append(f,k),l.appendChild(b)}let d=document.createElement("div");d.className="jc-help-keys-wrap";let c=document.createElement("div");c.className="jc-help-keys-title",c.textContent="Atalhos de Batalha";let p=document.createElement("div");p.className="jc-help-keys";for(let h of Op){let b=document.createElement("span");b.className="jc-help-key";let f=document.createElement("kbd");f.textContent=h.key;let g=document.createElement("span");g.textContent=h.label,b.append(f,g),p.appendChild(b)}d.append(c,p);let m=document.createElement("div");m.className="jc-help-foot";let u=document.createElement("button");if(u.type="button",u.className="jc-help-ok",u.textContent="Entendi",u.addEventListener("click",()=>this.toggleHelpModal(!1)),m.appendChild(u),ot()){let h=document.createElement("div");h.className="jc-help-touch-wrap";let b=document.createElement("div");b.className="jc-help-touch-title",b.textContent="Controles de Toque";let f=document.createElement("ul");f.className="jc-help-touch-list";for(let k of _p){let T=document.createElement("li"),I=document.createElement("strong");I.textContent=k.action,T.append(I,document.createTextNode(` = ${k.desc}`)),f.appendChild(T)}h.append(b,f);let g=document.createElement("details");g.className="jc-help-kbd-details";let v=document.createElement("summary");v.textContent="Atalhos de teclado (opcional)",g.append(v,d),n.append(i,h,l,g,m)}else n.append(i,l,d,m);a.appendChild(n),document.body.appendChild(a),this.helpEl=a,this.syncKeyListener()}isBlocking(){return!!(this.dialogueEl||this.helpEl)}dismissAll(){this.clearChapterBanner(),this.clearTurnBanner(),this.clearBossKillBanner(),this.clearCutIn(),this.clearDialogueOnly(),this.clearHelpModal()}clearTypeTimer(){this.typeTimer!==null&&(window.clearInterval(this.typeTimer),this.typeTimer=null)}clearChapterBanner(){this.chapterTimer!==null&&(window.clearTimeout(this.chapterTimer),this.chapterTimer=null),this.chapterEl?.remove(),this.chapterEl=null}clearTurnBanner(){this.turnTimer!==null&&(window.clearTimeout(this.turnTimer),this.turnTimer=null),this.turnEl?.remove(),this.turnEl=null}clearBossKillBanner(){this.bossTimer!==null&&(window.clearTimeout(this.bossTimer),this.bossTimer=null),this.bossEl?.remove(),this.bossEl=null}clearCutIn(){if(this.cutinTimer!==null&&(window.clearTimeout(this.cutinTimer),this.cutinTimer=null),this.cutinEl?.remove(),this.cutinEl=null,this.cutinResolve){let e=this.cutinResolve;this.cutinResolve=null,e()}}clearDialogueOnly(){this.clearTypeTimer(),this.dialogueEl?.remove(),this.dialogueEl=null,this.dialogueLines=[],this.dialogueIdx=0,this.dialogueChars=0,this.dialogueDoneCb=null,this.dialogueBlipCb=void 0,this.dialogueTextEl=null,this.dialogueNextEl=null,this.dialogueFullText="",this.syncKeyListener()}clearHelpModal(){this.helpEl?.remove(),this.helpEl=null,this.syncKeyListener()}};var wn=null,Nd=!1;function Lo(){let s=document.getElementById("installAppBtn");if(!s)return;let e=!!wn;s.classList.toggle("hidden",!e),s.hidden=!e,e&&!s.dataset.pwaBound&&(s.dataset.pwaBound="1",s.addEventListener("click",async()=>{if(!wn)return;let t=wn;wn=null,Lo();try{await t.prompt(),await t.userChoice}catch{}}))}function Fd(){if(Nd)return;Nd=!0,(location.protocol==="https:"||location.hostname==="localhost"||location.hostname==="127.0.0.1")&&"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js",{scope:"./"}).catch(()=>{})}),window.addEventListener("beforeinstallprompt",t=>{t.preventDefault(),wn=t,Lo()}),window.addEventListener("appinstalled",()=>{wn=null,Lo()}),new MutationObserver(()=>{wn&&Lo()}).observe(document.body,{childList:!0,subtree:!0})}function Ha(s,e){return s.x!==e.x||s.y!==e.y?!1:s.layerId&&e.layerId?s.layerId===e.layerId:!0}async function zp(){di(),Fd();let s=document.getElementById("gameCanvas"),e=new Zi,t=new Ji,a=new jo,n=await si(),i=new Set(Ge.map(M=>M.id)),r=Ge.map(M=>M),o=new Set;for(let M of n.stages){M.layers?.length&&De(M),o.add(M.id);let R=r.findIndex(O=>O.id===M.id);R>=0?r[R]=M:r.push(M)}for(let M of Sa())o.has(M.id)||i.has(M.id)||r.some(R=>R.id===M.id)||(M.layers?.length&&De(M),r.push(M));let l=r,d=null,p=(await yl(l)).graph,m=new URLSearchParams(window.location.search),u=m.get("stage")==="draft",h=Number(m.get("fury")),b=Number.isFinite(h)&&m.get("fury")!==null?h:null;if(u){let M=Hn();M&&(M.layers?.length&&De(M),d=M.id,l=[...l.filter(R=>R.id!==M.id),M])}let f=u&&d?l.findIndex(M=>M.id===d):0;f<0&&(f=0);let g=kr(),v=new Gi(l[f],Ce,g,void 0,p),k=await Fl(),T=new mo(s,k);T.resetVisuals(v);let I="cronicas-de-juno-audio-v1",H={muted:!1,musicMuted:!1,musicVolume:.78,sfxVolume:.85};try{let M=localStorage.getItem(I);if(M){let R=JSON.parse(M);typeof R.muted=="boolean"&&(H.muted=R.muted),typeof R.musicMuted=="boolean"&&(H.musicMuted=R.musicMuted),typeof R.musicVolume=="number"&&Number.isFinite(R.musicVolume)&&(H.musicVolume=Math.max(0,Math.min(1,R.musicVolume))),typeof R.sfxVolume=="number"&&Number.isFinite(R.sfxVolume)&&(H.sfxVolume=Math.max(0,Math.min(1,R.sfxVolume)))}}catch{}e.muted=H.muted,e.setVolume(H.sfxVolume),t.setMuted(H.musicMuted),t.setVolume(H.musicVolume);function C(){try{localStorage.setItem(I,JSON.stringify({muted:y.muted,musicMuted:y.musicMuted,musicVolume:t.getVolume(),sfxVolume:e.getVolume()}))}catch{}}let y={started:!1,busy:!1,autoMode:!1,showRolePanel:!1,muted:H.muted,musicMuted:H.musicMuted,fastMode:!1,mode:"move",showSkills:!1,selectedSkillId:null,pendingTargetTile:null,hoverTile:null,stageIndex:f,totalStages:l.length},$="title",D="map",j=[],B=0,P=null,L="",F=performance.now(),z=new Set;function Y(M){return y.fastMode?Math.max(120,Math.round(M*.48)):M}function te(M){return M.musicTrack??Ml(M.theme)}function V(M){e.unlock(),t.unlock(),t.play(M)}let le=()=>{e.unlock(),t.unlock(),!t.muted&&!t.getCurrentTrack()&&t.play($==="battle"?te(v.state.stage):$==="map"||$==="preview"?"worldmap":"title"),window.removeEventListener("pointerdown",le),window.removeEventListener("keydown",le)};window.addEventListener("pointerdown",le,{passive:!0}),window.addEventListener("keydown",le,{passive:!0}),document.addEventListener("visibilitychange",()=>{!document.hidden&&!t.muted&&t.unlock()});function ae(M){let R=l[M];return!!(R&&(!i.has(R.id)||R.id===d))}async function he(M){let R=[];M.skyBackgroundUrl&&R.push(ga(k,M.skyBackgroundUrl).catch(()=>null)),M.paintedBackdrop?.imageUrl&&R.push(ga(k,M.paintedBackdrop.imageUrl).catch(()=>null));let O=new Set;for(let J of v.state.units)O.add(J.sprite);for(let J of M.spawns)O.add(J.sprite);for(let J of Object.keys(v.save.heroes)){let ve=v.getHeroClass(J);O.add(ve.sprite),ve.id==="druid"&&(O.add("druid-wolf"),O.add("druid-bear"))}for(let J of O)R.push(ci(k,J).catch(()=>null));await Promise.all(R)}function Q(M){for(let R of M)switch(R.type){case"move":e.step();break;case"undo":e.undo();break;case"attack":{let O=v.getSkillDef(R.skillId);O?.id==="tiro_pistol"||O?.id==="salva_canhao"?e.pistolShot():O?.id==="frasco_corrosivo"||O?.id==="elixir_vital"?e.vialSplash():O?.id.includes("flecha")||O?.id.includes("tiro")||O?.id.includes("chuva")?e.arrow():O?.id==="raio_borrasca"||O?.id==="relampago_nuvem"||O?.id==="relampago_cadeia"?e.thunder():O?.id==="rajada_real"?(e.windGust(),e.bossRoar()):O?.element==="fire"&&O.kind==="damage"?e.fireCast():O?.element==="light"&&O.kind==="damage"?e.solar():O?.id.includes("impacto")||O?.id==="investida_escudo"||O?.id==="esmagamento_sismico"?e.shieldSlam():O?.element==="wind"||O?.element==="storm"?e.windGust():(O?.kind==="damage"||O?.kind==="dash")&&e.slash();break}case"damage":R.tag?.includes("ESQUIVA")?e.dodge():(R.tag?.includes("CR\xCDTICO")||R.tag?.includes("COSTAS"))&&e.critical();break;case"heal":e.heal();break;case"shield":e.shield();break;case"collision":e.collision();break;case"prop-destroy":R.prop!=="barrel-explosive"&&e.crateBreak();break;case"barrel-explode":e.explosion();break;case"ringout":e.fall(),t.duckFor(1.1,.35);break;case"fury":R.ready?(e.furyReady(),X.toast("\u2600 F\xDARIA DE JUNO 100%! Aperte U para Suprema!",2800)):R.amount>0&&e.furyGain(R.total);break;case"ultimate":e.ultimate();break;case"xp":R.leveledUp&&e.levelUp();break;case"transform":e.heal(),X.toast(R.form==="wolf"?"\u{1F43A} Forma de Lobo ativada!":R.form==="bear"?"\u{1F43B} Forma de Urso ativada!":"\u{1F33F} Forma Humana restaurada!",1800);break;case"combo":e.critical(),X.toast(`\u26A1 ${R.label}${R.sub?" \u2014 "+R.sub:""}`,2400);break;case"passive-trigger":break;case"death":{let O=v.state.units.find(J=>J.id===R.unitId);O?.isBoss&&(a.showBossKillBanner(O.name,R.ringout),t.duckFor(1.8,.25));break}case"end":R.winner==="hero"?t.play("victory"):t.play("defeat");break}}function re(M){if(Q(M),T.handleEvents(v,M,R=>{v.completeFall(R),X.update(v,y)}),M.some(R=>R.type==="end")){y.busy=!0;let R=M.some(O=>O.type!=="death"?!1:!!v.state.units.find(J=>J.id===O.unitId)?.isBoss);window.setTimeout(()=>{a.dismissAll(),X.setDialogueHidden(!1),X.showEndModal(v,f,l.length,ae(f))},R?1550:920)}}async function fe(M,R,O){let J=v.getSkillDef(R),ve=v.state.units.find(Re=>Re.id===M);if(y.pendingTargetTile=null,J?.isUltimate&&ve){let Re=Sl[R]??{title:J.name,quote:"Pela luz de Juno!",accent:J.color},ra=y.busy;y.busy=!0,X.update(v,y),e.ultimateCutIn(),t.duckFor(1.8,.2),await a.playUltimateCutIn(ve.sprite,ve.name,Re.title,Re.quote,Re.accent),y.busy=ra}let et=v.castSkill(R,O);et.length>0&&(re(et),y.mode="move",y.selectedSkillId=null,y.pendingTargetTile=null,y.showSkills=!1,X.update(v,y))}function _(){y.totalStages=l.length,$a.render(l,f,v,l.map((M,R)=>ae(R)),p),X.updateTitlePointsBadge(v)}function ce(){_()}function de(M){let R=M??[];if(R.length>0&&re(R),v.state.ended){y.pendingTargetTile=null,X.update(v,y);return}y.mode="move",y.selectedSkillId=null,y.pendingTargetTile=null,y.showSkills=!1;let O=v.getActive();if(!O){y.busy=!1;return}if(P!==O.team&&(P=O.team,y.started&&!a.isBlocking()&&a.showTurnBanner(O.team==="enemy"?"TURNO INIMIGO":"SUA VEZ",O.team==="enemy")),O.team==="enemy"||y.autoMode){y.busy=!0,X.update(v,y),X.toast(`Vez de ${O.name}...`,Y(1050));let J=++B;window.setTimeout(()=>je(J),Y(520))}else y.busy=!1,X.update(v,y),e.turnChime(),X.toast(`${O.name} \u2014 ${O.pa} PA / ${O.pm} PM`)}function je(M){if(M!==B||v.state.ended||!y.started)return;let R=v.getActive();if(!R||!R.alive||R.falling){de(v.endTurn());return}let O=v.decideAI();if(O.moveTo){let ve=v.moveActive(O.moveTo);re(ve),X.update(v,y)}let J=O.moveTo?Y(520):Y(180);window.setTimeout(()=>{(async()=>M!==B||v.state.ended||(O.skill&&O.targetCoord&&await fe(R.id,O.skill.id,O.targetCoord),window.setTimeout(()=>{if(M!==B||v.state.ended)return;let ve=v.endTurn();de(ve)},Y(O.skill?.isUltimate?880:580))))()},J)}function Ae(){let M={muted:y.muted,musicMuted:y.musicMuted,fastMode:y.fastMode,musicVolume:t.getVolume(),sfxVolume:e.getVolume()};Ua.updateOptionsState(M),$a.setOptionsState(M),C(),y.started&&X.update(v,y)}function pe(){e.unlock(),e.muted=!e.muted,y.muted=e.muted,Ae()}function ke(){t.unlock(),t.setMuted(!t.muted),y.musicMuted=t.muted,t.muted||($==="battle"&&y.started?t.play(v.state.ended?v.state.winner==="hero"?"victory":"defeat":te(v.state.stage)):t.play($==="map"||$==="preview"?"worldmap":"title")),Ae()}function at(){e.unlock(),e.click(),y.fastMode=!y.fastMode,T.setSpeedScale(y.fastMode?2:1),X.toast(y.fastMode?"Velocidade 2\xD7 ativada!":"Velocidade normal (1\xD7)",1200),Ae()}function we(M,R,O=!1){if(R.length>0)v.state=zn(M,v.save,R);else{let J=zn(M,v.save);J.units=J.units.filter(ve=>ve.team!=="hero"),J.turnOrder=J.turnOrder.filter(ve=>J.units.some(et=>et.id===ve)),v.state=J}if(O){let J=!!M.paintedBackdrop;T.cam.panX=T.getDefaultPanX(J),T.cam.panY=T.getDefaultPanY(J),T.cam.zoom=1}T.resetVisuals(v)}function $e(){Ua.hide(),$a.hide(),Sn.hide(),yi.hide(),We.hide(),ea.hide(),xi.hide(),X.hideEndModal(),X.hideTargetHUD(),ct(),y.hoverTile=null,L=""}function Ct(){B++,a.dismissAll(),X.setDialogueHidden(!1),y.started=!1,y.busy=!1,y.autoMode=!1,y.mode="move",y.selectedSkillId=null,y.pendingTargetTile=null,y.showSkills=!1,y.hoverTile=null,$e(),X.showBattleHUD(!1),$="title",Ua.show({hasSave:Tr(),muted:y.muted,musicMuted:y.musicMuted,fastMode:y.fastMode,musicVolume:t.getVolume(),sfxVolume:e.getVolume()}),t.play("title")}function ge(M=!0){B++,a.dismissAll(),X.setDialogueHidden(!1),y.started=!1,y.busy=!1,y.autoMode=!1,y.mode="move",y.selectedSkillId=null,y.pendingTargetTile=null,y.showSkills=!1,y.hoverTile=null,$e(),X.showBattleHUD(!1),$="map",_(),$a.setOptionsState({muted:y.muted,musicMuted:y.musicMuted,fastMode:y.fastMode}),$a.show(),M&&t.play("worldmap")}function He(){$e(),X.showBattleHUD(!1),$="squad",Sn.show(v)}function Ne(M){$e(),X.showBattleHUD(!1),$="sheet",yi.show(v,M)}function ze(M,R){$!=="flow"&&$!=="editor"&&(D=$==="title"?"title":"map"),$e(),X.showBattleHUD(!1),$="flow",ea.show({stages:l,graph:p,projectStageIds:o,focusStageId:M??l[f]?.id,initialView:R})}function pt(M,R=!1){($==="title"||$==="map"||$==="flow")&&(D=$),$e(),X.showBattleHUD(!1),$="editor",xi.show({stageId:M,startBlank:R})}function St(M){B++,a.dismissAll(),X.setDialogueHidden(!1),f=Math.max(0,Math.min(l.length-1,M));let R=l[f];y.started=!1,y.busy=!1,y.autoMode=!1,y.mode="move",y.selectedSkillId=null,y.pendingTargetTile=null,y.showSkills=!1,y.hoverTile=null,y.stageIndex=f,y.totalStages=l.length,$e(),X.showBattleHUD(!1),$="preview",F=performance.now(),We.show(v,R,v.save.lastDeployment),we(R,We.getDeployment(),!0),he(R),t.play("worldmap")}function ba(M,R,O=!0){B++,a.dismissAll(),X.setDialogueHidden(!1),P=null,f=Math.max(0,Math.min(l.length-1,M));let J=l[f];R&&R.length>0?(j=R.map(Ye=>({...Ye})),O&&(Mr(v.save,j),lt(v.save))):R&&R.length===0&&(j=[]),y.stageIndex=f,y.totalStages=l.length,y.busy=!1,y.autoMode=!1,y.mode="move",y.selectedSkillId=null,y.pendingTargetTile=null,y.showSkills=!1,y.hoverTile=null,$e(),$="battle",F=performance.now();let ve=j.length>0?j:void 0,et=v.loadStage(J,ve);b!==null&&v.setFury(b),T.resetVisuals(v),ce(),he(J),V(te(J)),y.started=!0,X.showBattleHUD(!0);let Re=wl[J.id],ra=Re?Re.lines.map(Ye=>{if(Ye.side!=="left")return Ye;let kn=Ye.sprite==="knight"||Ye.sprite==="swordsman"||Ye.sprite==="templar"?"h1":Ye.sprite==="archer"||Ye.sprite==="archer-novice"||Ye.sprite==="druid"?"h2":"h3",Tn=v.getHeroClass(kn);return{...Ye,speaker:Tn.name,role:Tn.role,sprite:Tn.portrait}}):[];Re&&!z.has(J.id)?(z.add(J.id),y.busy=!0,X.setDialogueHidden(!0),X.update(v,y),a.showChapterBanner(Re.chapter,Re.title,Re.objective),window.setTimeout(()=>{!y.started||v.state.ended||a.showDialogue(ra,()=>{X.setDialogueHidden(!1),de(et)},()=>e.dialogueBlip())},1250)):(Re&&a.showChapterBanner(Re.chapter,Re.title,Re.objective),de(et))}function oa(M){e.unlock();let R=new FileReader;R.onerror=()=>X.toast("Falha ao ler arquivo JSON.",2800),R.onload=()=>{let O=wa(String(R.result??""));if(!O.stage){X.toast(`JSON inv\xE1lido: ${O.error??"verifique o arquivo."}`,3400);return}let J=O.stage;J.layers?.length&&De(J);let ve=Li(J);if(ve.errors.length>0){X.toast(`Fase com erro: ${ve.errors[0]}`,3800);return}let et=en(J);l=[...l.filter(Re=>Re.id!==J.id),J],f=l.findIndex(Re=>Re.id===J.id),f<0&&(f=0),ce(),$==="title"?ge():$==="preview"&&St(f),X.toast(et.ok?`Fase "${J.name}" importada e salva!`:`Fase "${J.name}" carregada (localStorage cheio).`,3e3)},R.readAsText(M)}function Pe(){e.unlock(),e.undo(),lr(),rr(),xl(),d=null,l=[...Ge],p=Kt(l),v.setCampaignGraph(p),f=0,ce(),$==="preview"&&St(0),X.toast("Fases customizadas e rascunho removidos.",2400)}function me(){if(!y.started||y.busy||y.autoMode||v.state.ended||a.isBlocking())return;let M=v.getActive();!M||M.team!=="hero"||(e.unlock(),e.skillOpen(),y.showSkills=!y.showSkills,!y.showSkills&&y.mode==="skill"&&(y.mode="move",y.selectedSkillId=null,y.pendingTargetTile=null),X.update(v,y))}function Kn(){!y.started||y.busy||y.autoMode||v.state.ended||(e.unlock(),e.undo(),y.mode="move",y.selectedSkillId=null,y.pendingTargetTile=null,y.showSkills=!1,X.update(v,y))}function ht(){if(!y.started||y.busy||y.autoMode||v.state.ended||a.isBlocking())return;let M=v.getActive();if(!M||M.team!=="hero")return;if(y.mode!=="skill"||!y.selectedSkillId||!y.pendingTargetTile){X.toast("Escolha o tile alvo no mapa antes de confirmar a Suprema.",2e3);return}let R=v.getActiveSkill(y.selectedSkillId);if(!R?.isUltimate)return;if(v.getFury()<100){X.toast(`F\xFAria insuficiente (${Math.round(v.getFury())}%).`,2e3),Kn();return}e.unlock(),e.click();let O={...y.pendingTargetTile};fe(M.id,R.id,O)}function Ga(M){if(!y.started||y.busy||y.autoMode||v.state.ended||a.isBlocking())return;e.unlock(),e.click();let R=v.getActiveSkill(M);if(!R)return;let O=v.getActive();if(O){if(R.isUltimate){if(v.getFury()<100){X.toast(`F\xFAria em ${Math.round(v.getFury())}% \u2014 use combos, barris e Ring-Outs!`,2e3);return}y.mode="skill",y.selectedSkillId=R.id,y.showSkills=!1,R.selfCastOnly?(y.pendingTargetTile={x:O.x,y:O.y,layerId:O.layerId},X.toast(`\u2600 ${R.name}: confira os alvos no mapa e confirme (Enter)!`,2600)):(y.pendingTargetTile=null,X.toast(`\u2600 ${R.name}: clique num tile para pr\xE9-visualizar a AoE`,2600)),X.update(v,y);return}if(R.selfCastOnly&&O.pa>=R.pa){y.pendingTargetTile=null,fe(O.id,M,{x:O.x,y:O.y,layerId:O.layerId});return}if(y.mode="skill",y.selectedSkillId=M,y.pendingTargetTile=null,R.kind!=="heal"&&R.kind!=="buff"&&R.kind!=="summon"&&R.kind!=="leap"){let J=v.getSkillTilesForActive(M),ve=null,et=1/0;for(let Re of J){let ra=v.state.units.find(Ye=>Ye.alive&&!Ye.falling&&Ye.x===Re.x&&Ye.y===Re.y&&(!Re.layerId||Ye.layerId===Re.layerId));if(ra&&ra.team!==O.team){let Ye=Math.abs(O.x-Re.x)+Math.abs(O.y-Re.y);Ye<et&&(et=Ye,ve={x:Re.x,y:Re.y,layerId:Re.layerId})}}ve&&(y.pendingTargetTile=ve)}X.toast(`${R.name} Lv${R.level}: ${R.summary}`,2400),X.update(v,y)}}function sa(){if(!y.started||y.busy||y.autoMode||v.state.ended||a.isBlocking())return;let M=v.getActive(),R=v.getActiveUltimate();if(!(!M||M.team!=="hero")){if(!R){X.toast("Arte Suprema bloqueada \u2014 evolua este her\xF3i para Tier 2 (Nvl 6 na Demo)!",2400);return}if(v.getFury()<100){X.toast(`F\xFAria em ${Math.round(v.getFury())}% \u2014 use combos, barris e Ring-Outs!`,2e3);return}Ga(R.id)}}let Ua=new go({onContinue:()=>{e.unlock(),e.click(),V("title"),ge()},onNewGame:()=>{e.unlock(),e.click(),v.replaceSave(Er()),z.clear(),j=[],f=0,V("title"),X.toast("Nova jornada iniciada!"),ge()},onToggleMusic:ke,onToggleMute:pe,onToggleSpeed:at,onMusicVolumeChange:M=>{t.unlock(),t.setVolume(M),C()},onSfxVolumeChange:M=>{e.unlock(),e.setVolume(M),C()},onOpenGuide:()=>{e.unlock(),e.click(),a.toggleHelpModal()},onOpenEditor:()=>{e.unlock(),e.click(),pt(l[f]?.id)},onOpenCampaignFlow:()=>{e.unlock(),e.click(),ze()},onImportStageJson:oa,onClearCustomStages:Pe}),$a=new bo({onSelectStage:M=>{e.unlock(),e.click(),f=Math.max(0,Math.min(l.length-1,M)),he(l[f])},onStartStage:M=>{e.unlock(),e.click(),St(M)},onOpenSquad:()=>{e.unlock(),e.click(),He()},onOpenCampaignFlow:()=>{e.unlock(),e.click(),ze()},onOpenEditor:M=>{e.unlock(),e.click(),pt(M??l[f]?.id)},onOpenTitle:()=>{e.unlock(),e.click(),Ct()},onOpenGuide:()=>{e.unlock(),e.click(),a.toggleHelpModal()},onToggleMusic:ke,onToggleMute:pe,onToggleSpeed:at,onOpenClasses:()=>{e.unlock(),e.click(),He()}}),ea=new Co({onBack:()=>{e.unlock(),e.click(),D==="title"?Ct():ge()},onGraphSaved:M=>{p=Nt(M),v.setCampaignGraph(p),_()},onOpenEditor:M=>{e.unlock(),e.click(),pt(M,!1)},onCreateNewStage:()=>{e.unlock(),e.click(),pt(void 0,!0)},onOpenStagePreview:M=>{let R=l.findIndex(O=>O.id===M);R>=0&&(e.unlock(),e.click(),St(R))},onToast:(M,R)=>X.toast(M,R),onPlaySfx:M=>{e.unlock(),M==="click"?e.click():M==="equip"?e.heal():M==="undo"&&e.undo()}}),xi=new Bo({onBack:()=>{e.unlock(),e.click(),D==="flow"?ze():D==="title"?Ct():ge()},onStageSaved:(M,R)=>{M.layers?.length&&De(M),R&&o.add(M.id);let O=l.findIndex(J=>J.id===M.id);O>=0?l[O]=M:l=[...l,M],f=Math.max(0,l.findIndex(J=>J.id===M.id)),ea.updateData({stages:l,projectStageIds:o}),_()},onStageDeleted:M=>{o.delete(M),l=l.filter(R=>R.id!==M),l.length===0&&(l=[...Ge]),f=0,p=Yi(p,M),v.setCampaignGraph(p),ea.updateData({stages:l,graph:p,projectStageIds:o}),_()},onOpenCampaignFlow:M=>{M.layers?.length&&De(M);let R=l.findIndex(O=>O.id===M.id);R>=0?l[R]=M:l=[...l,M],f=Math.max(0,l.findIndex(O=>O.id===M.id)),p.nodes.some(O=>O.stageId===M.id)||(p=Xi(p,M),v.setCampaignGraph(p),X.toast(`"${M.name}" adicionada ao Fluxograma! Posicione e salve a campanha.`,3400)),ze(M.id,"flow")},onTestStage:(M,R)=>{M.layers?.length&&De(M);let O=l.findIndex(J=>J.id===M.id);O>=0?l[O]=M:l=[...l,M],f=Math.max(0,l.findIndex(J=>J.id===M.id)),he(l[f]),R?(ba(f,[],!1),v.setFury(100),X.update(v,y),X.toast(`Testando "${M.name}" com F\xFAria 100%!`,2600)):St(f)}}),Sn=new xo({onBackToMap:()=>{e.unlock(),e.click(),ge()},onSelectHero:M=>{e.unlock(),e.click(),Ne(M)},onSetHeroAIRole:(M,R)=>{e.unlock(),e.click(),v.setAIRole(M,R);let O=v.getHeroClass(M),J={aggressive:"Agressivo",tactical:"T\xE1tico",guardian:"Guardi\xE3o",support:"Suporte"};X.toast(`${O.shortName}: papel ${J[R]??R}`)}}),yi=new So({onBackToSquad:()=>{e.unlock(),e.click(),He()},onDataChanged:()=>{_(),X.updateTitlePointsBadge(v),y.started&&X.update(v,y)},onToast:M=>X.toast(M),onPlaySfx:M=>{e.unlock(),M==="click"?e.click():M==="equip"?e.heal():M==="levelup"?e.levelUp():M==="undo"&&e.undo()}}),We=new To({onBackToMap:()=>{e.unlock(),e.click(),ge()},onOpenSquad:()=>{e.unlock(),e.click(),He()},onPlayBattle:M=>{e.unlock(),e.click(),ba(f,M,!0)},onDeploymentChanged:M=>{we(l[f],M,!1)},onToast:M=>X.toast(M),onPlaySfx:M=>{e.unlock(),M==="click"?e.click():M==="equip"?e.heal():M==="undo"&&e.undo()}}),X=new ho({onResetStage:()=>{v.state.ended?St(f):ba(f,j,!1)},onNextStage:()=>{let M=l[f]?.id;if(M){let O=ml(p,M).find(J=>l.some(ve=>ve.id===J))??(()=>{let J=Ra(p),ve=J.findIndex(et=>et.stageId===M);return ve>=0&&ve+1<J.length?J[ve+1].stageId:void 0})();if(O){let J=l.findIndex(ve=>ve.id===O);if(J>=0){St(J);return}}}f+1<l.length?St(f+1):ge()},onOpenSquadFromEnd:()=>{e.unlock(),e.click(),He()},onOpenWorldMap:()=>{e.unlock(),e.click(),ge()},onToggleAuto:()=>{e.unlock(),e.click(),y.autoMode=!y.autoMode,y.autoMode&&(y.showRolePanel=!0,y.mode="move",y.selectedSkillId=null,y.pendingTargetTile=null,y.showSkills=!1);let M=v.getActive();if(y.autoMode&&M&&M.team==="hero"&&!y.busy&&!v.state.ended){y.busy=!0;let R=++B;je(R)}X.update(v,y)},onToggleRolePanel:()=>{e.unlock(),e.click(),y.showRolePanel=!y.showRolePanel,X.renderAutoRolePanel(v,y)},onSetHeroAIRole:(M,R)=>{e.unlock(),e.click(),v.setAIRole(M,R);let O={aggressive:"Agressivo",tactical:"T\xE1tico",guardian:"Guardi\xE3o",support:"Suporte"},J=v.getHeroClass(M);X.toast(`${J.shortName}: modo ${O[R]??R}`),X.renderAutoRolePanel(v,y)},onToggleMute:pe,onToggleMusic:ke,onToggleSpeed:at,onToggleHelp:()=>{e.unlock(),e.click(),a.toggleHelpModal()},onToggleQuality:()=>{e.unlock(),e.click();let M=Hl();T.resize(),X.toast(M?"Qualidade Leve ativada (mais fluida no celular).":"Qualidade Alta ativada.",1800),X.update(v,y)},onToggleFullscreen:()=>{e.unlock(),document.fullscreenElement?eo():Nn()},onCenterCam:()=>{e.unlock(),e.click(),Dt()},onZoom:M=>{e.unlock(),e.click();let R=nt(),O=Math.max(R,Math.min(Fe,+(T.cam.zoom+M).toFixed(3)));Yn(T.cam,O,T.width/2,T.height/2,T.width,T.height),ut()},onToggleHudCollapsed:()=>{e.unlock(),e.click();let M=document.body.classList.toggle("hud-collapsed");document.getElementById("toggleHudBtn")?.classList.toggle("active",M)},onConfirmPending:()=>{e.unlock(),Qn()},onCancelPending:()=>{e.unlock(),e.click(),Zn()},onRotate:M=>{if(e.unlock(),v.state.stage.paintedBackdrop){X.toast("\xC2ngulo fixo no cen\xE1rio ilustrado.",1600);return}e.rotate(),T.cam.rotation=((T.cam.rotation+M)%4+4)%4},onToggleSkills:me,onSelectSkill:Ga,onTriggerUltimate:sa,onConfirmUltimate:ht,onCancelUltimate:Kn,onReturnOrPass:()=>{if(!y.started||y.busy||y.autoMode||v.state.ended||a.isBlocking())return;let M=v.getActive();!M||M.team!=="hero"||(e.unlock(),e.click(),y.mode==="skill"||y.showSkills?(y.mode="move",y.selectedSkillId=null,y.pendingTargetTile=null,y.showSkills=!1,X.update(v,y)):v.canUndoMove()?(re(v.undoMove()),X.toast("Movimento desfeito!"),X.update(v,y)):de(v.endTurn()))}});u&&d?(await he(l[f]),ks(k),ba(f,[],!1),X.toast(`Testando rascunho: ${l[f].name}`,2600)):(ce(),Ct(),ks(k));let ta=.5,Fe=2.4,Xe=()=>{let M=v.state.stage.paintedBackdrop;return M&&M.imageUrl&&M.imageUrl.trim()?M:null},nt=()=>{let M=Xe();return M?Cs(M,T.width,T.height):ta},Dt=()=>{let M=!!Xe();T.cam.panX=T.getDefaultPanX(M),T.cam.panY=T.getDefaultPanY(M),T.cam.zoom=1,ut(),X.toast("C\xE2mera centralizada.",1100)},ut=()=>{let M=Xe();if(M){Gn(M,T.cam,T.width,T.height,Fe);return}let R=Math.max(360,T.width*.85*Math.max(1,T.cam.zoom)),O=Math.max(300,T.height*.85*Math.max(1,T.cam.zoom));T.cam.panX=Math.max(-R,Math.min(R,T.cam.panX)),T.cam.panY=Math.max(-O,Math.min(O,T.cam.panY))},Zn=()=>{y.pendingTargetTile=null,y.hoverTile=null,L="",X.update(v,y)},Qn=()=>{if($!=="battle"||!y.started||v.state.ended||y.busy||y.autoMode||a.isBlocking())return;let M=v.getActive(),R=y.pendingTargetTile;if(!(!M||M.team!=="hero"||!R)){if(y.mode==="move"){v.getReachableForActive().some(J=>Ha(J,R))&&(mt(10),y.pendingTargetTile=null,y.hoverTile=null,L="",re(v.moveActive(R)),X.update(v,y));return}if(y.mode==="skill"&&y.selectedSkillId){if(v.getActiveSkill(y.selectedSkillId)?.isUltimate){ht();return}v.getSkillTilesForActive(y.selectedSkillId).some(ve=>Ha(ve,R))&&(mt(12),y.pendingTargetTile=null,y.hoverTile=null,L="",fe(M.id,y.selectedSkillId,R))}}},Jn=M=>M.pointerType==="touch"||M.pointerType==="pen";s.addEventListener("pointerdown",()=>{e.unlock()}),s.addEventListener("pointermove",M=>{if(Jn(M))return;let R=$==="preview"&&We.isVisible(),O=$==="battle"&&y.started&&!v.state.ended;if(!R&&!O)return;y.hoverTile=T.pickTile(v,M.clientX,M.clientY);let J=y.hoverTile?`${y.hoverTile.x},${y.hoverTile.y},${y.hoverTile.layerId??""}`:"";if(J!==L){if(L=J,R){X.updateTargetHUD(v,y,!0);return}J&&e.hoverTick(),X.updateTargetHUD(v,y),X.updateTileInfo(v,y)}}),s.addEventListener("pointerleave",M=>{Jn(M)||!y.hoverTile&&!L||(y.hoverTile=null,L="",$==="preview"&&We.isVisible()?X.updateTargetHUD(v,y,!0):$==="battle"&&y.started&&!v.state.ended&&(X.updateTargetHUD(v,y),X.updateTileInfo(v,y)))}),s.addEventListener("pointerup",M=>{if(Jn(M)||M.button!==0)return;if($==="preview"&&We.isVisible()){e.unlock();let J=T.pickTile(v,M.clientX,M.clientY);We.handleCanvasClick(J);return}if($!=="battle"||!y.started||v.state.ended||y.busy||y.autoMode||a.isBlocking())return;let R=v.getActive();if(!R||R.team!=="hero")return;let O=T.pickTile(v,M.clientX,M.clientY);if(O){if(y.mode==="move"&&O.x===R.x&&O.y===R.y&&(!O.layerId||!R.layerId||O.layerId===R.layerId)){me();return}if(y.mode==="move")v.getReachableForActive().some(ve=>Ha(ve,O))&&(y.pendingTargetTile=null,re(v.moveActive(O)),X.update(v,y));else if(y.mode==="skill"&&y.selectedSkillId){let J=v.getActiveSkill(y.selectedSkillId),et=v.getSkillTilesForActive(y.selectedSkillId).some(Re=>Ha(Re,O));if(J?.isUltimate){if(!et){X.toast("Escolha um tile dentro do alcance da Arte Suprema.",1700);return}y.pendingTargetTile&&Ha(y.pendingTargetTile,O)?ht():(e.click(),y.pendingTargetTile=O,X.update(v,y));return}et&&(y.pendingTargetTile=null,fe(R.id,y.selectedSkillId,O))}}}),Io(s,{press:()=>e.unlock(),tap:M=>{if(a.isBlocking())return;let R=T.pickTile(v,M.x,M.y);if($==="preview"&&We.isVisible()){y.hoverTile=R,L=R?`${R.x},${R.y},${R.layerId??""}`:"",We.handleCanvasClick(R),X.updateTargetHUD(v,y,!0);return}if($!=="battle"||!y.started||v.state.ended||y.busy||y.autoMode)return;let O=v.getActive();if(!(!O||O.team!=="hero")){if(!R){Zn();return}if(y.mode==="move"&&R.x===O.x&&R.y===O.y&&(!R.layerId||!O.layerId||R.layerId===O.layerId)){y.pendingTargetTile=null,me();return}if(y.mode==="move"){v.getReachableForActive().some(ve=>Ha(ve,R))?y.pendingTargetTile&&Ha(y.pendingTargetTile,R)?Qn():(e.click(),mt(6),y.pendingTargetTile=R,y.hoverTile=R,L=`${R.x},${R.y},${R.layerId??""}`,X.update(v,y)):(y.pendingTargetTile=null,y.hoverTile=R,L=`${R.x},${R.y},${R.layerId??""}`,X.update(v,y));return}if(y.mode==="skill"&&y.selectedSkillId){let J=v.getActiveSkill(y.selectedSkillId);if(!v.getSkillTilesForActive(y.selectedSkillId).some(Re=>Ha(Re,R))){y.pendingTargetTile=null,y.hoverTile=R,X.update(v,y),X.toast(J?.isUltimate?"Escolha um tile dentro do alcance da Arte Suprema.":"Alvo fora do alcance.",1500);return}y.pendingTargetTile&&Ha(y.pendingTargetTile,R)?Qn():(e.click(),mt(6),y.pendingTargetTile=R,y.hoverTile=R,L=`${R.x},${R.y},${R.layerId??""}`,X.update(v,y))}}},longPress:M=>{if(a.isBlocking())return;let R=T.pickTile(v,M.x,M.y);if(!R)return;if($==="preview"&&We.isVisible()){We.handleCanvasRightClick(R)&&mt(14);return}if($!=="battle"||!y.started)return;mt(12),y.hoverTile=R,L=`${R.x},${R.y},${R.layerId??""}`,X.updateTargetHUD(v,y),X.updateTileInfo(v,y);let O=v.getUnitAt(R.x,R.y,R.layerId);if(O&&O.alive){let J=[];O.statuses.shield>0&&J.push(`Esc ${O.statuses.shield}`),O.statuses.burn>0&&J.push(`Queima ${O.statuses.burn}t`),O.statuses.vulnerable>0&&J.push(`Vuln ${O.statuses.vulnerable}t`),O.flying&&J.push("Voador"),X.toast(`${O.name} (Nvl ${O.lvl}) \u2022 ${O.hp}/${O.maxHp} HP \u2022 PA ${O.pa} \u2022 PM ${O.pm}${J.length?" \u2022 "+J.join(" "):""}`,2800)}else{let J=v.getElev(R.x,R.y,R.layerId);X.toast(J>=0?`Casa (${R.x}, ${R.y}) \u2022 Elev ${J}`:"Abismo (Ring-Out!)",1800)}},dragMove:(M,R,O)=>{$!=="battle"&&$!=="preview"||(T.cam.panX+=R,T.cam.panY+=O,ut())},pinch:M=>{if($!=="battle"&&$!=="preview")return;let R=nt(),O=Math.max(R,Math.min(Fe,T.cam.zoom*M.dScale));Yn(T.cam,O,M.cx,M.cy,T.width,T.height),T.cam.panX+=M.dx,T.cam.panY+=M.dy,ut()}},{pointerTypes:["touch","pen"]}),s.addEventListener("contextmenu",M=>{if($==="preview"&&We.isVisible()){M.preventDefault(),e.unlock();let R=T.pickTile(v,M.clientX,M.clientY);We.handleCanvasRightClick(R)}}),s.addEventListener("dragover",M=>{$!=="preview"||!We.isVisible()||(M.preventDefault(),M.dataTransfer&&(M.dataTransfer.dropEffect="move"),y.hoverTile=T.pickTile(v,M.clientX,M.clientY))}),s.addEventListener("dragleave",()=>{$==="preview"&&(y.hoverTile=null,L="")}),s.addEventListener("drop",M=>{if($!=="preview"||!We.isVisible())return;M.preventDefault(),e.unlock();let R=M.dataTransfer?.getData("text/plain")||void 0,O=T.pickTile(v,M.clientX,M.clientY);y.hoverTile=O,We.handleCanvasDrop(O,R)}),s.addEventListener("wheel",M=>{M.preventDefault();let R=nt(),O=Math.max(R,Math.min(Fe,T.cam.zoom-M.deltaY*9e-4));Yn(T.cam,O,M.clientX,M.clientY,T.width,T.height),ut()},{passive:!1}),window.addEventListener("keydown",M=>{if(!(M.defaultPrevented||a.isBlocking())){if($==="preview"&&We.isVisible()){M.key==="h"||M.key==="H"||M.key==="?"?a.toggleHelpModal():M.key==="r"||M.key==="R"?Dt():M.key==="q"||M.key==="Q"?v.state.stage.paintedBackdrop?X.toast("\xC2ngulo fixo no cen\xE1rio ilustrado.",1500):(e.rotate(),T.cam.rotation=((T.cam.rotation-1)%4+4)%4):(M.key==="e"||M.key==="E")&&(v.state.stage.paintedBackdrop?X.toast("\xC2ngulo fixo no cen\xE1rio ilustrado.",1500):(e.rotate(),T.cam.rotation=(T.cam.rotation+1)%4));return}if(!($!=="battle"||!y.started)){if(M.key==="h"||M.key==="H"||M.key==="?"){a.toggleHelpModal();return}if(M.key==="u"||M.key==="U"){sa();return}if(M.key==="r"||M.key==="R"){Dt();return}if(M.key==="q"||M.key==="Q")v.state.stage.paintedBackdrop?X.toast("\xC2ngulo fixo no cen\xE1rio ilustrado.",1500):(e.rotate(),T.cam.rotation=((T.cam.rotation-1)%4+4)%4);else if(M.key==="e"||M.key==="E")v.state.stage.paintedBackdrop?X.toast("\xC2ngulo fixo no cen\xE1rio ilustrado.",1500):(e.rotate(),T.cam.rotation=(T.cam.rotation+1)%4);else if(M.key==="a"||M.key==="A")me();else if(["1","2","3","4","5"].includes(M.key)&&!y.busy&&!y.autoMode){let R=v.getActive(),O=Number(M.key)-1;R&&R.team==="hero"&&R.skills[O]&&(y.showSkills=!0,Ga(R.skills[O]))}else if(M.key==="Escape"&&(y.mode==="skill"||y.showSkills))y.mode="move",y.selectedSkillId=null,y.pendingTargetTile=null,y.showSkills=!1,X.update(v,y);else if((M.key==="z"||M.key==="Z")&&!y.busy&&!y.autoMode&&v.canUndoMove())re(v.undoMove()),X.toast("Movimento desfeito!"),X.update(v,y);else if(M.key==="Enter"&&!y.busy&&!y.autoMode&&!v.state.ended){let R=y.mode==="skill"&&y.selectedSkillId&&y.pendingTargetTile?v.getActiveSkill(y.selectedSkillId)?.isUltimate:!1;M.preventDefault(),R?ht():de(v.endTurn())}else if(M.key===" "&&!y.busy&&!y.autoMode&&!v.state.ended){if(y.mode==="skill"&&y.selectedSkillId?v.getActiveSkill(y.selectedSkillId)?.isUltimate:!1)return;M.preventDefault(),de(v.endTurn())}}}}),window.addEventListener("resize",()=>T.resize()),window.addEventListener("juno:viewport",()=>T.resize()),to(()=>T.resize());let xa=document.hidden;document.addEventListener("visibilitychange",()=>{xa=document.hidden,xa||(F=performance.now(),requestAnimationFrame(Wa))});function Wa(M){if(xa)return;let R=Math.min(.05,Math.max(0,(M-F)/1e3));if(F=M,$==="battle"||$==="preview"){let O=$==="preview"&&We.isVisible(),J={started:y.started,busy:y.busy,autoMode:y.autoMode,mode:y.mode,selectedSkillId:y.selectedSkillId,hoverTile:y.hoverTile,deployMode:O,deployTiles:O?We.getDeployTiles():void 0,selectedDeployHeroId:O?We.getSelectedHeroId():null,pendingTargetTile:y.started?y.pendingTargetTile:null};T.render(v,J,R,M/1e3)}requestAnimationFrame(Wa)}requestAnimationFrame(Wa)}window.addEventListener("DOMContentLoaded",()=>{zp()});})();
