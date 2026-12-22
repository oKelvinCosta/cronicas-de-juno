"use strict";(()=>{var Al=Object.defineProperty;var Bl=(r,e,t)=>e in r?Al(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var k=(r,e,t)=>Bl(r,typeof e!="symbol"?e+"":e,t);var Kn={h1:{estocada:1,impacto:1},h2:{flecha_alta:1,olho_altitude:1},h3:{luz_curativa:1,onda_solar:1},h4:{golpe_sombra:1,instinto_ladino:1},h5:{seta_ignea:1,escudo_runico:1}},ke={estocada:{id:"estocada",name:"Estocada Real",icon:"\u2694",kind:"damage",element:"physical",statType:"atk",color:"#bae6fd",desc:"Corte preciso de a\xE7o com baixo custo de PA.",levels:[{pa:1,minRange:1,maxRange:1,dmg:18,summary:"18 dano \u2022 1 PA"},{pa:1,minRange:1,maxRange:1,dmg:23,summary:"23 dano \u2022 1 PA"},{pa:1,minRange:1,maxRange:1,dmg:28,appliesVulnerable:1,summary:"28 dano + Vulner\xE1vel (1t)"}]},impacto:{id:"impacto",name:"Impacto de Escudo",icon:"\u{1F6E1}",kind:"damage",element:"physical",statType:"atk",color:"#fb923c",desc:"Empurra o inimigo e quebra sua guarda. Ideal na beira do abismo!",levels:[{pa:2,minRange:1,maxRange:1,dmg:18,kb:1,appliesVulnerable:1,summary:"18 dano \u2022 KB 1 + Vuln (1t)"},{pa:2,minRange:1,maxRange:1,dmg:23,kb:1,appliesVulnerable:2,summary:"23 dano \u2022 KB 1 + Vuln (2t)"},{pa:2,minRange:1,maxRange:1,dmg:28,kb:1,appliesVulnerable:2,summary:"28 dano \u2022 KB 1 + Vuln (2t)"}]},investida_solar:{id:"investida_solar",name:"Investida Solar",icon:"\u26A1",kind:"dash",element:"light",statType:"hybrid",requiresLine:!0,color:"#fde047",desc:"Avan\xE7a em linha reta e golpeia com Luz (b\xF4nus contra Voadores).",levels:[{pa:2,minRange:2,maxRange:3,dmg:24,bonusVsFlying:.2,summary:"24 Luz \u2022 Alc 2\u20133"},{pa:2,minRange:2,maxRange:3,dmg:30,bonusVsFlying:.25,summary:"30 Luz \u2022 Alc 2\u20133 (+25% Voador)"},{pa:2,minRange:2,maxRange:4,dmg:36,bonusVsFlying:.3,appliesVulnerable:1,summary:"36 Luz \u2022 Alc 2\u20134 + Vuln"}]},bastiao:{id:"bastiao",name:"Basti\xE3o Sagrado",icon:"\u26E8",kind:"buff",element:"light",selfCastOnly:!0,color:"#7dd3fc",desc:"Ergue uma barreira luminosa ao redor do Cavaleiro.",levels:[{pa:1,minRange:0,maxRange:0,shield:28,summary:"+28 Escudo (pr\xF3prio)"},{pa:1,minRange:0,maxRange:0,shield:40,grantPm:1,summary:"+40 Escudo e +1 PM"},{pa:1,minRange:0,maxRange:0,shield:48,grantPm:1,aoe:"cross",summary:"+48 Escudo em cruz (aliados!)"}]},baluarte_juno:{id:"baluarte_juno",name:"Baluarte de Juno",icon:"\u25C8",kind:"passive",element:"light",isPassive:!0,color:"#93c5fd",desc:"Passiva: endurece a armadura e refor\xE7a o impacto contra obst\xE1culos.",levels:[{pa:0,minRange:0,maxRange:0,dmgReductionPct:12,turnStartShield:8,summary:"-12% dano \u2022 +8 Esc/turno"},{pa:0,minRange:0,maxRange:0,dmgReductionPct:20,turnStartShield:14,summary:"-20% dano \u2022 +14 Esc/turno"},{pa:0,minRange:0,maxRange:0,dmgReductionPct:28,turnStartShield:20,collisionBonusPct:35,summary:"-28% \u2022 +20 Esc \u2022 +35% Colis\xE3o"}]},flecha_alta:{id:"flecha_alta",name:"Flecha Celeste",icon:"\u{1F3F9}",kind:"damage",element:"wind",statType:"rangedAtk",arcShot:!0,color:"#86efac",desc:"Disparo longo em arco. Ganha alcance b\xF4nus em altitude elevada.",levels:[{pa:2,minRange:2,maxRange:3,dmg:22,summary:"22 dano \u2022 Alc 2\u20133"},{pa:2,minRange:2,maxRange:4,dmg:28,summary:"28 dano \u2022 Alc 2\u20134"},{pa:2,minRange:2,maxRange:4,dmg:34,appliesVulnerable:1,summary:"34 dano \u2022 Alc 2\u20134 + Vuln"}]},tiro_repulsor:{id:"tiro_repulsor",name:"Tiro Repulsor",icon:"\u{1F4A5}",kind:"damage",element:"wind",statType:"rangedAtk",requiresLoS:!0,color:"#fdba74",desc:"Flecha de impacto (2 PA) que empurra inimigos pr\xF3ximos.",levels:[{pa:2,minRange:2,maxRange:3,dmg:16,kb:1,summary:"16 dano \u2022 Alc 2\u20133 \u2022 KB 1"},{pa:2,minRange:2,maxRange:3,dmg:21,kb:1,summary:"21 dano \u2022 Alc 2\u20133 \u2022 KB 1"},{pa:2,minRange:2,maxRange:4,dmg:26,kb:1,summary:"26 dano \u2022 Alc 2\u20134 \u2022 KB 1"}]},chuva_flechas:{id:"chuva_flechas",name:"Chuva de Flechas",icon:"\u2604",kind:"damage",element:"wind",statType:"rangedAtk",arcShot:!0,color:"#6ee7b7",desc:"Saraivada em cruz \u2014 excelente para detonar barris explosivos.",levels:[{pa:2,minRange:2,maxRange:3,dmg:20,aoe:"cross",summary:"20 AoE cruz \u2022 Alc 2\u20133"},{pa:2,minRange:2,maxRange:4,dmg:26,aoe:"cross",summary:"26 AoE cruz \u2022 Alc 2\u20134"},{pa:2,minRange:2,maxRange:4,dmg:32,aoe:"cross",appliesVulnerable:2,summary:"32 AoE cruz + Vuln (2t)"}]},salto_acrobatico:{id:"salto_acrobatico",name:"Salto Acrob\xE1tico",icon:"\u21B7",kind:"leap",element:"wind",color:"#a7f3d0",desc:"Salta por cima do terreno (\u0394\u22642) para escapar ou ganhar altitude.",levels:[{pa:1,minRange:1,maxRange:2,summary:"Salta at\xE9 2 tiles (1 PA)"},{pa:1,minRange:1,maxRange:3,summary:"Salta at\xE9 3 tiles (1 PA)"},{pa:1,minRange:1,maxRange:3,shield:14,grantPm:1,summary:"Salta 3 + 14 Esc + 1 PM"}]},olho_altitude:{id:"olho_altitude",name:"Olho da Altitude",icon:"\u25CE",kind:"passive",element:"wind",isPassive:!0,color:"#86efac",desc:"Passiva: multiplica o dom\xEDnio do Arqueiro em plat\xF4s altos.",levels:[{pa:0,minRange:0,maxRange:0,extraElevPct:10,summary:"+10% dano de terreno alto"},{pa:0,minRange:0,maxRange:0,extraElevPct:16,extraBackstabPct:8,summary:"+16% alto \u2022 +8% costas"},{pa:0,minRange:0,maxRange:0,extraElevPct:22,extraBackstabPct:12,extraRangeHigh:1,summary:"+22% alto \u2022 +1 Alc arco"}]},onda_solar:{id:"onda_solar",name:"Onda Solar",icon:"\u2600",kind:"damage",element:"light",statType:"matk",requiresLoS:!0,color:"#fde047",desc:"Feixe de Luz focalizado com b\xF4nus contra inimigos voadores.",levels:[{pa:2,minRange:1,maxRange:3,dmg:20,bonusVsFlying:.2,summary:"20 Luz \u2022 Alc 1\u20133 (+20% Voador)"},{pa:2,minRange:1,maxRange:3,dmg:26,bonusVsFlying:.25,summary:"26 Luz \u2022 Alc 1\u20133 (+25% Voador)"},{pa:2,minRange:1,maxRange:4,dmg:32,bonusVsFlying:.3,summary:"32 Luz \u2022 Alc 1\u20134 (+30% Voador)"}]},luz_curativa:{id:"luz_curativa",name:"Luz Curativa",icon:"\u271A",kind:"heal",element:"light",statType:"matk",color:"#6ee7b7",desc:"Restaura HP de um aliado ou de si mesma.",levels:[{pa:1,minRange:0,maxRange:2,heal:24,summary:"+24 HP \u2022 Alc 0\u20132"},{pa:1,minRange:0,maxRange:3,heal:32,summary:"+32 HP \u2022 Alc 0\u20133"},{pa:1,minRange:0,maxRange:3,heal:40,shield:10,cleanseBurn:!0,summary:"+40 HP + Purificar + 10 Esc"}]},julgamento_juno:{id:"julgamento_juno",name:"Julgamento de Juno",icon:"\u2727",kind:"damage",element:"light",statType:"matk",arcShot:!0,color:"#fef08a",desc:"Luz sagrada em cruz que fragiliza os inimigos atingidos.",levels:[{pa:2,minRange:2,maxRange:3,dmg:20,aoe:"cross",appliesVulnerable:1,bonusVsFlying:.2,summary:"20 AoE Luz + Vuln (1t)"},{pa:2,minRange:2,maxRange:4,dmg:26,aoe:"cross",appliesVulnerable:2,bonusVsFlying:.25,summary:"26 AoE Luz + Vuln (2t)"},{pa:2,minRange:2,maxRange:4,dmg:32,aoe:"cross",appliesVulnerable:2,appliesBurn:2,bonusVsFlying:.3,summary:"32 AoE + Vuln + Queimar"}]},bencao_celeste:{id:"bencao_celeste",name:"B\xEAn\xE7\xE3o Celeste",icon:"\u2726",kind:"buff",element:"light",color:"#bae6fd",desc:"Concede escudo sagrado e mobilidade extra a um aliado.",levels:[{pa:1,minRange:0,maxRange:3,shield:20,grantPm:1,summary:"+20 Esc + 1 PM \u2022 Alc 0\u20133"},{pa:1,minRange:0,maxRange:4,shield:30,grantPm:1,summary:"+30 Esc + 1 PM \u2022 Alc 0\u20134"},{pa:1,minRange:0,maxRange:4,shield:38,grantPm:2,summary:"+38 Esc + 2 PM! \u2022 Alc 0\u20134"}]},aura_celestial:{id:"aura_celestial",name:"Aura Celestial",icon:"\u2740",kind:"passive",element:"light",isPassive:!0,color:"#fde68a",desc:"Passiva: irradia cura aos aliados at\xE9 2 tiles no in\xEDcio do turno dela.",levels:[{pa:0,minRange:0,maxRange:0,auraHeal:8,summary:"Cura +8 HP aliados (2 tiles)"},{pa:0,minRange:0,maxRange:0,auraHeal:12,auraShield:8,summary:"+12 HP e +8 Esc aliados"},{pa:0,minRange:0,maxRange:0,auraHeal:16,auraShield:12,auraVsFlyingPct:18,summary:"+16 HP/+12 Esc \u2022 +18% vs Voador"}]},garras:{id:"garras",name:"Garras Rasantes",icon:"\u{1FAB6}",kind:"damage",element:"physical",statType:"atk",color:"#fda4af",desc:"Ataque veloz de garras afiadas.",levels:[{pa:1,minRange:1,maxRange:1,dmg:20,summary:"20 dano \u2022 1 PA"},{pa:1,minRange:1,maxRange:1,dmg:24,summary:"24 dano \u2022 1 PA"},{pa:1,minRange:1,maxRange:1,dmg:28,summary:"28 dano \u2022 1 PA"}]},rajada_vento:{id:"rajada_vento",name:"Rajada de Vento",icon:"\u{1F300}",kind:"damage",element:"wind",statType:"matk",color:"#d8b4fe",desc:"Bater de asas que empurra o alvo 1 tile.",levels:[{pa:1,minRange:1,maxRange:2,dmg:14,kb:1,summary:"14 dano \u2022 KB 1"},{pa:1,minRange:1,maxRange:2,dmg:18,kb:1,summary:"18 dano \u2022 KB 1"},{pa:1,minRange:1,maxRange:2,dmg:22,kb:1,summary:"22 dano \u2022 KB 1"}]},raio_borrasca:{id:"raio_borrasca",name:"Raio da Borrasca",icon:"\u26A1",kind:"damage",element:"storm",statType:"matk",arcShot:!0,color:"#93c5fd",desc:"Descarga tempestuosa com empurr\xE3o.",levels:[{pa:2,minRange:1,maxRange:3,dmg:22,kb:1,summary:"22 Raio \u2022 KB 1"},{pa:2,minRange:1,maxRange:3,dmg:26,kb:1,summary:"26 Raio \u2022 KB 1"},{pa:2,minRange:1,maxRange:3,dmg:30,kb:1,summary:"30 Raio \u2022 KB 1"}]},rajada_real:{id:"rajada_real",name:"Rajada de Juno",icon:"\u{1F32A}",kind:"damage",element:"wind",statType:"matk",color:"#f472b6",desc:"Vendaval real da Harpia Rainha que arremessa alvos pr\xF3ximos!",levels:[{pa:2,minRange:1,maxRange:2,dmg:19,kb:1,aoe:"cross",summary:"19 AoE cruz \u2022 KB 1"},{pa:2,minRange:1,maxRange:2,dmg:24,kb:1,aoe:"cross",summary:"24 AoE cruz \u2022 KB 1"},{pa:2,minRange:1,maxRange:2,dmg:28,kb:1,aoe:"cross",summary:"28 AoE cruz \u2022 KB 1"}]},egide_aurora:{id:"egide_aurora",name:"\xC9gide da Aurora",icon:"\u2600",kind:"damage",element:"light",statType:"hybrid",isUltimate:!0,selfCastOnly:!0,color:"#fde047",desc:"Arte Suprema: Explos\xE3o solar em grande cruz que repele inimigos e protege aliados!",levels:[{pa:0,minRange:0,maxRange:0,dmg:34,kb:1,aoe:"cross2",shield:20,bonusVsFlying:.25,summary:"34 Luz AoE++ \u2022 KB 1 \u2022 +20 Esc aliados"},{pa:0,minRange:0,maxRange:0,dmg:40,kb:1,aoe:"cross2",shield:26,bonusVsFlying:.3,summary:"40 Luz AoE++ \u2022 KB 1 \u2022 +26 Esc aliados"},{pa:0,minRange:0,maxRange:0,dmg:48,kb:2,aoe:"cross2",shield:32,bonusVsFlying:.35,summary:"48 Luz AoE++ \u2022 KB 2 \u2022 +32 Esc aliados"}]},tempestade_plumas:{id:"tempestade_plumas",name:"Tempestade de Plumas",icon:"\u2726",kind:"damage",element:"wind",statType:"rangedAtk",isUltimate:!0,arcShot:!0,color:"#6ee7b7",desc:"Arte Suprema: Saraivada celeste perfurante de longo alcance com repuls\xE3o!",levels:[{pa:0,minRange:1,maxRange:4,dmg:42,kb:1,aoe:"cross",appliesVulnerable:2,summary:"42 AoE \u2022 Alc 1\u20134 \u2022 KB 1 + Vuln"},{pa:0,minRange:1,maxRange:5,dmg:50,kb:1,aoe:"cross",appliesVulnerable:2,summary:"50 AoE \u2022 Alc 1\u20135 \u2022 KB 1 + Vuln"},{pa:0,minRange:1,maxRange:5,dmg:58,kb:2,aoe:"cross",appliesVulnerable:2,summary:"58 AoE \u2022 Alc 1\u20135 \u2022 KB 2! + Vuln"}]},halito_sol:{id:"halito_sol",name:"H\xE1lito do Sol",icon:"\u2727",kind:"heal",element:"light",statType:"matk",isUltimate:!0,selfCastOnly:!0,color:"#fef08a",desc:"Arte Suprema: Restaura todos os aliados e purifica queimaduras!",levels:[{pa:0,minRange:0,maxRange:0,heal:38,shield:16,aoe:"global",cleanseBurn:!0,summary:"+38 HP + 16 Esc Global + Purifica"},{pa:0,minRange:0,maxRange:0,heal:48,shield:22,aoe:"global",cleanseBurn:!0,summary:"+48 HP + 22 Esc Global + Purifica"},{pa:0,minRange:0,maxRange:0,heal:60,shield:28,aoe:"global",cleanseBurn:!0,summary:"+60 HP + 28 Esc Global + Purifica"}]},lanca_celeste:{id:"lanca_celeste",name:"Lan\xE7a Celeste",icon:"\u{1F531}",kind:"damage",element:"light",statType:"hybrid",requiresLine:!0,color:"#7dd3fc",desc:"Estocada de longo alcance em linha reta que perfura e empurra o alvo.",levels:[{pa:2,minRange:1,maxRange:2,dmg:26,kb:1,bonusVsFlying:.2,summary:"26 Luz \u2022 Alc 1\u20132 \u2022 KB 1"},{pa:2,minRange:1,maxRange:2,dmg:32,kb:1,bonusVsFlying:.25,summary:"32 Luz \u2022 Alc 1\u20132 \u2022 KB 1"},{pa:2,minRange:1,maxRange:3,dmg:38,kb:1,bonusVsFlying:.3,summary:"38 Luz \u2022 Alc 1\u20133 \u2022 KB 1"}]},escudo_juizo:{id:"escudo_juizo",name:"Escudo do Ju\xEDzo",icon:"\u26E8",kind:"damage",element:"light",statType:"hybrid",color:"#fbbf24",desc:"Golpe esmagador de escudo-torre que empurra e aplica Vulner\xE1vel.",levels:[{pa:2,minRange:1,maxRange:1,dmg:24,kb:1,appliesVulnerable:2,shield:12,summary:"24 Luz \u2022 KB 1 + Vuln + 12 Esc"},{pa:2,minRange:1,maxRange:1,dmg:30,kb:1,appliesVulnerable:2,shield:18,summary:"30 Luz \u2022 KB 1 + Vuln + 18 Esc"},{pa:2,minRange:1,maxRange:1,dmg:36,kb:2,appliesVulnerable:2,shield:24,summary:"36 Luz \u2022 KB 2! + 24 Esc"}]},consagracao:{id:"consagracao",name:"Consagra\xE7\xE3o Solar",icon:"\u271D",kind:"damage",element:"light",statType:"matk",color:"#fef08a",desc:"Ondas sagradas em cruz que punem inimigos voadores.",levels:[{pa:2,minRange:1,maxRange:2,dmg:24,aoe:"cross",bonusVsFlying:.3,summary:"24 AoE Luz (+30% Voador)"},{pa:2,minRange:1,maxRange:3,dmg:32,aoe:"cross",bonusVsFlying:.3,appliesVulnerable:1,summary:"32 AoE Luz + Vuln (1t)"},{pa:2,minRange:1,maxRange:3,dmg:40,aoe:"cross",bonusVsFlying:.35,appliesVulnerable:2,summary:"40 AoE Luz + Vuln (2t)"}]},protecao_real:{id:"protecao_real",name:"Prote\xE7\xE3o Real",icon:"\u269C",kind:"buff",element:"light",selfCastOnly:!0,color:"#fde68a",desc:"Ergue uma muralha sagrada em cruz, dando Escudo e purificando queimaduras.",levels:[{pa:1,minRange:0,maxRange:0,shield:30,aoe:"cross",cleanseBurn:!0,summary:"+30 Esc em cruz + Purifica"},{pa:1,minRange:0,maxRange:0,shield:42,aoe:"cross",cleanseBurn:!0,summary:"+42 Esc em cruz + Purifica"},{pa:1,minRange:0,maxRange:0,shield:52,aoe:"cross",cleanseBurn:!0,grantPm:1,summary:"+52 Esc em cruz + 1 PM"}]},egide_divina:{id:"egide_divina",name:"\xC9gide Divina",icon:"\u25C8",kind:"passive",element:"light",isPassive:!0,color:"#fbbf24",desc:"Passiva do Templ\xE1rio: barreira sagrada cont\xEDnua e redu\xE7\xE3o de dano elevada.",levels:[{pa:0,minRange:0,maxRange:0,dmgReductionPct:18,turnStartShield:14,summary:"-18% dano \u2022 +14 Esc/turno"},{pa:0,minRange:0,maxRange:0,dmgReductionPct:24,turnStartShield:20,summary:"-24% dano \u2022 +20 Esc/turno"},{pa:0,minRange:0,maxRange:0,dmgReductionPct:30,turnStartShield:26,collisionBonusPct:40,summary:"-30% \u2022 +26 Esc \u2022 +40% Colis\xE3o"}]},juizo_egide:{id:"juizo_egide",name:"Ju\xEDzo da \xC9gide",icon:"\u26E8",kind:"damage",element:"light",statType:"hybrid",isUltimate:!0,selfCastOnly:!0,color:"#f59e0b",desc:"Arte Suprema do Templ\xE1rio: explos\xE3o sagrada em grande cruz + escudo aos aliados!",levels:[{pa:0,minRange:0,maxRange:0,dmg:42,kb:1,aoe:"cross2",shield:45,bonusVsFlying:.35,summary:"42 Luz AoE++ \u2022 KB 1 \u2022 +45 Esc aliados"},{pa:0,minRange:0,maxRange:0,dmg:52,kb:2,aoe:"cross2",shield:55,bonusVsFlying:.4,summary:"52 Luz AoE++ \u2022 KB 2 \u2022 +55 Esc aliados"},{pa:0,minRange:0,maxRange:0,dmg:64,kb:2,aoe:"cross2",shield:65,bonusVsFlying:.45,summary:"64 Luz AoE++ \u2022 KB 2 \u2022 +65 Esc aliados"}]},forma_lobo:{id:"forma_lobo",name:"Forma de Lobo",icon:"\u{1F43A}",kind:"transform",element:"wind",selfCastOnly:!0,color:"#34d399",desc:"Transforma-se em Lobo Espiritual (+2 PM, salto \xE1gil e golpes vorazes)!",levels:[{pa:1,minRange:0,maxRange:0,transformsTo:"wolf",grantPm:2,summary:"Vira Lobo \u2022 +2 PM + Mordida/Bote"},{pa:1,minRange:0,maxRange:0,transformsTo:"wolf",grantPm:2,shield:12,summary:"Vira Lobo \u2022 +2 PM + 12 Esc"},{pa:0,minRange:0,maxRange:0,transformsTo:"wolf",grantPm:3,shield:18,summary:"0 PA! Vira Lobo \u2022 +3 PM + 18 Esc"}]},forma_urso:{id:"forma_urso",name:"Forma de Urso",icon:"\u{1F43B}",kind:"transform",element:"physical",selfCastOnly:!0,color:"#d97706",desc:"Transforma-se em Urso Guardi\xE3o (+35 Escudo e Patada KB 2 devastadora)!",levels:[{pa:1,minRange:0,maxRange:0,transformsTo:"bear",shield:35,summary:"Vira Urso \u2022 +35 Esc + Patada KB 2"},{pa:1,minRange:0,maxRange:0,transformsTo:"bear",shield:48,summary:"Vira Urso \u2022 +48 Esc + Patada KB 2"},{pa:0,minRange:0,maxRange:0,transformsTo:"bear",shield:60,summary:"0 PA! Vira Urso \u2022 +60 Esc + Patada"}]},forma_humana:{id:"forma_humana",name:"Forma Humana",icon:"\u{1F33F}",kind:"transform",element:"light",selfCastOnly:!0,color:"#a7f3d0",desc:"Retorna \xE0 forma original restaurando HP e liberando magias da natureza.",levels:[{pa:0,minRange:0,maxRange:0,transformsTo:"human",heal:18,summary:"0 PA \u2022 Volta + Cura +18 HP"},{pa:0,minRange:0,maxRange:0,transformsTo:"human",heal:28,summary:"0 PA \u2022 Volta + Cura +28 HP"},{pa:0,minRange:0,maxRange:0,transformsTo:"human",heal:38,cleanseBurn:!0,summary:"0 PA \u2022 Volta +38 HP + Purifica"}]},mordida_voraz:{id:"mordida_voraz",name:"Mordida Voraz",icon:"\u{1F9B7}",kind:"damage",element:"physical",statType:"adaptive",color:"#6ee7b7",desc:"Forma de Lobo: ataque r\xE1pido e feroz que rasga a defesa do alvo.",levels:[{pa:1,minRange:1,maxRange:1,dmg:22,appliesVulnerable:1,summary:"22 dano \u2022 1 PA + Vuln (1t)"},{pa:1,minRange:1,maxRange:1,dmg:28,appliesVulnerable:2,summary:"28 dano \u2022 1 PA + Vuln (2t)"},{pa:1,minRange:1,maxRange:1,dmg:34,appliesVulnerable:2,summary:"34 dano \u2022 1 PA + Vuln (2t)"}]},bote_lobo:{id:"bote_lobo",name:"Bote do Lobo",icon:"\u{1F43E}",kind:"dash",element:"wind",statType:"adaptive",requiresLine:!0,color:"#34d399",desc:"Forma de Lobo: avan\xE7a em linha reta como um raio e arremessa a presa!",levels:[{pa:2,minRange:2,maxRange:4,dmg:34,kb:1,summary:"34 dano \u2022 Dash 2\u20134 \u2022 KB 1"},{pa:2,minRange:2,maxRange:4,dmg:42,kb:2,summary:"42 dano \u2022 Dash 2\u20134 \u2022 KB 2!"},{pa:2,minRange:2,maxRange:5,dmg:50,kb:2,appliesVulnerable:2,summary:"50 dano \u2022 Dash 2\u20135 \u2022 KB 2!"}]},patada_sismica:{id:"patada_sismica",name:"Patada S\xEDsmica",icon:"\u{1F43E}",kind:"damage",element:"physical",statType:"adaptive",color:"#f59e0b",desc:"Forma de Urso: golpe brutal com impacto duplo \u2014 ideal para Ring-Outs!",levels:[{pa:2,minRange:1,maxRange:1,dmg:34,kb:2,appliesVulnerable:2,summary:"34 dano \u2022 KB 2! + Vuln (2t)"},{pa:2,minRange:1,maxRange:1,dmg:44,kb:2,appliesVulnerable:2,summary:"44 dano \u2022 KB 2! + Vuln (2t)"},{pa:2,minRange:1,maxRange:2,dmg:52,kb:2,aoe:"cross",summary:"52 AoE cruz \u2022 KB 2!"}]},rugido_protetor:{id:"rugido_protetor",name:"Rugido Protetor",icon:"\u{1F50A}",kind:"buff",element:"physical",selfCastOnly:!0,color:"#fbbf24",desc:"Forma de Urso: ruge em cruz protegendo aliados e fortalecendo a pele.",levels:[{pa:1,minRange:0,maxRange:0,shield:32,aoe:"cross",summary:"+32 Esc em cruz (aliados)"},{pa:1,minRange:0,maxRange:0,shield:44,aoe:"cross",grantPm:1,summary:"+44 Esc + 1 PM em cruz"},{pa:1,minRange:0,maxRange:0,shield:56,aoe:"cross2",grantPm:1,summary:"+56 Esc AoE++ + 1 PM"}]},espinhos_juno:{id:"espinhos_juno",name:"Espinhos da Aurora",icon:"\u{1F335}",kind:"damage",element:"wind",statType:"matk",arcShot:!0,color:"#86efac",desc:"Forma Humana: ra\xEDzes e espinhos em cruz que prendem e fragilizam inimigos.",levels:[{pa:2,minRange:2,maxRange:3,dmg:20,aoe:"cross",appliesVulnerable:2,summary:"20 AoE cruz + Vuln (2t)"},{pa:2,minRange:2,maxRange:4,dmg:26,aoe:"cross",appliesVulnerable:2,summary:"26 AoE cruz + Vuln (2t)"},{pa:2,minRange:2,maxRange:4,dmg:32,aoe:"cross",appliesVulnerable:2,summary:"32 AoE cruz + Vuln (2t)"}]},vigor_selvagem:{id:"vigor_selvagem",name:"Vigor Selvagem",icon:"\u{1F340}",kind:"heal",element:"light",statType:"matk",color:"#4ade80",desc:"Cura natural que purifica queimadura e revigora o aliado.",levels:[{pa:1,minRange:0,maxRange:3,heal:26,cleanseBurn:!0,summary:"+26 HP + Purifica \u2022 Alc 0\u20133"},{pa:1,minRange:0,maxRange:3,heal:34,cleanseBurn:!0,shield:12,summary:"+34 HP + Purifica + 12 Esc"},{pa:1,minRange:0,maxRange:4,heal:42,cleanseBurn:!0,shield:12,grantPm:1,summary:"+42 HP + 12 Esc + 1 PM"}]},instinto_selvagem:{id:"instinto_selvagem",name:"Instinto Selvagem",icon:"\u25C8",kind:"passive",element:"wind",isPassive:!0,selfCastOnly:!0,color:"#34d399",desc:"Passiva do Druida: regenera HP todo turno e amplia o poder das formas animais.",levels:[{pa:0,minRange:0,maxRange:0,auraHeal:8,beastBonusDmgPct:15,summary:"+8 HP/t \u2022 +15% dano Bestial"},{pa:0,minRange:0,maxRange:0,auraHeal:12,beastBonusDmgPct:25,summary:"+12 HP/t \u2022 +25% dano Bestial"},{pa:0,minRange:0,maxRange:0,auraHeal:16,beastBonusDmgPct:35,turnStartShield:10,summary:"+16 HP/+10 Esc \u2022 +35% Bestial"}]},furia_fauna:{id:"furia_fauna",name:"F\xFAria da Fauna",icon:"\u{1F43A}",kind:"damage",element:"wind",statType:"matk",isUltimate:!0,selfCastOnly:!0,color:"#34d399",desc:"Arte Suprema do Druida: esp\xEDritos ancestrais em grande cruz com empurr\xE3o e escudo!",levels:[{pa:0,minRange:0,maxRange:0,dmg:38,kb:1,aoe:"cross2",shield:24,grantPm:1,summary:"38 AoE++ \u2022 KB 1 \u2022 +24 Esc + 1 PM"},{pa:0,minRange:0,maxRange:0,dmg:46,kb:2,aoe:"cross2",shield:32,grantPm:1,summary:"46 AoE++ \u2022 KB 2 \u2022 +32 Esc + 1 PM"},{pa:0,minRange:0,maxRange:0,dmg:54,kb:2,aoe:"cross2",shield:40,grantPm:2,summary:"54 AoE++ \u2022 KB 2 \u2022 +40 Esc + 2 PM"}]},punho_vendaval:{id:"punho_vendaval",name:"Punho do Vendaval",icon:"\u270A",kind:"damage",element:"physical",statType:"adaptive",color:"#fb923c",desc:"Golpe marcial veloz de 1 PA focado em combo e precis\xE3o.",levels:[{pa:1,minRange:1,maxRange:1,dmg:22,summary:"22 dano \u2022 1 PA"},{pa:1,minRange:1,maxRange:1,dmg:28,summary:"28 dano \u2022 1 PA"},{pa:1,minRange:1,maxRange:1,dmg:34,appliesVulnerable:1,summary:"34 dano \u2022 1 PA + Vuln (1t)"}]},palma_espiritual:{id:"palma_espiritual",name:"Palma Espiritual",icon:"\u{1F4A5}",kind:"damage",element:"light",statType:"hybrid",requiresLine:!0,color:"#fde047",desc:"Onda de ki sagrado em linha reta com b\xF4nus contra Voadores e empurr\xE3o duplo!",levels:[{pa:2,minRange:1,maxRange:2,dmg:32,kb:2,bonusVsFlying:.25,appliesVulnerable:2,summary:"32 Luz \u2022 KB 2! + Vuln"},{pa:2,minRange:1,maxRange:3,dmg:40,kb:2,bonusVsFlying:.3,appliesVulnerable:2,summary:"40 Luz \u2022 Alc 1\u20133 \u2022 KB 2!"},{pa:2,minRange:1,maxRange:3,dmg:50,kb:2,bonusVsFlying:.35,appliesVulnerable:2,summary:"50 Luz (+35%) \u2022 KB 2!"}]},passo_relampago:{id:"passo_relampago",name:"Passo Rel\xE2mpago",icon:"\u21B7",kind:"leap",element:"light",color:"#fef08a",desc:"Salta instantaneamente at\xE9 3 tiles para flanquear pelas costas!",levels:[{pa:1,minRange:1,maxRange:3,summary:"Salta at\xE9 3 tiles (1 PA)"},{pa:1,minRange:1,maxRange:3,grantPm:1,summary:"Salta 3 + 1 PM"},{pa:1,minRange:1,maxRange:4,shield:18,grantPm:1,summary:"Salta 4 + 18 Esc + 1 PM"}]},meditacao_solar:{id:"meditacao_solar",name:"Medita\xE7\xE3o Solar",icon:"\u{1F9D8}",kind:"buff",element:"light",selfCastOnly:!0,color:"#fde68a",desc:"Concentra o ki recuperando HP, Escudo e movimento extra.",levels:[{pa:1,minRange:0,maxRange:0,heal:22,shield:20,grantPm:1,summary:"+22 HP + 20 Esc + 1 PM"},{pa:1,minRange:0,maxRange:0,heal:32,shield:28,grantPm:1,cleanseBurn:!0,summary:"+32 HP + 28 Esc + Purifica"},{pa:1,minRange:0,maxRange:0,heal:42,shield:36,grantPm:2,cleanseBurn:!0,summary:"+42 HP + 36 Esc + 2 PM"}]},punho_zen:{id:"punho_zen",name:"Punho Zen",icon:"\u25C8",kind:"passive",element:"light",isPassive:!0,color:"#fb923c",desc:"Passiva do Monge: potencializa golpes de flanco/costas e regenera ki.",levels:[{pa:0,minRange:0,maxRange:0,extraBackstabPct:20,turnStartShield:10,summary:"+20% Costas \u2022 +10 Esc/turno"},{pa:0,minRange:0,maxRange:0,extraBackstabPct:30,turnStartShield:16,summary:"+30% Costas \u2022 +16 Esc/turno"},{pa:0,minRange:0,maxRange:0,extraBackstabPct:40,turnStartShield:22,collisionBonusPct:45,summary:"+40% Costas \u2022 +45% Colis\xE3o"}]},cem_sois:{id:"cem_sois",name:"F\xFAria dos Cem S\xF3is",icon:"\u2600",kind:"damage",element:"light",statType:"hybrid",isUltimate:!0,selfCastOnly:!0,color:"#fb923c",desc:"Arte Suprema do Monge: rajada sagrada em grande cruz com KB 2 explosivo!",levels:[{pa:0,minRange:0,maxRange:0,dmg:54,kb:2,aoe:"cross2",bonusVsFlying:.3,summary:"54 Luz AoE++ \u2022 KB 2!"},{pa:0,minRange:0,maxRange:0,dmg:64,kb:2,aoe:"cross2",bonusVsFlying:.35,summary:"64 Luz AoE++ \u2022 KB 2!"},{pa:0,minRange:0,maxRange:0,dmg:76,kb:2,aoe:"cross2",bonusVsFlying:.4,summary:"76 Luz AoE++ \u2022 KB 2!"}]},golpe_alado:{id:"golpe_alado",name:"Golpe Alado",icon:"\u2694",kind:"damage",element:"light",statType:"hybrid",color:"#38bdf8",desc:"Corte solar em cruz pr\xF3ximo ao Cavaleiro com repuls\xE3o contra voadores.",levels:[{pa:2,minRange:1,maxRange:1,dmg:30,kb:1,aoe:"cross",bonusVsFlying:.25,summary:"30 Luz AoE cruz \u2022 KB 1"},{pa:2,minRange:1,maxRange:1,dmg:38,kb:1,aoe:"cross",bonusVsFlying:.3,summary:"38 Luz AoE cruz \u2022 KB 1"},{pa:2,minRange:1,maxRange:2,dmg:46,kb:2,aoe:"cross",bonusVsFlying:.35,summary:"46 Luz AoE \u2022 Alc 1\u20132 \u2022 KB 2!"}]},voto_cavaleiro:{id:"voto_cavaleiro",name:"Voto do Cavaleiro",icon:"\u{1F6E1}",kind:"passive",element:"light",isPassive:!0,color:"#38bdf8",desc:"Passiva do Cavaleiro: amplia dano de colis\xE3o, concede escudo inicial por turno e firmeza.",levels:[{pa:0,minRange:0,maxRange:0,dmgReductionPct:10,turnStartShield:10,collisionBonusPct:20,summary:"-10% dano \u2022 +10 Esc \u2022 +20% Colis\xE3o"},{pa:0,minRange:0,maxRange:0,dmgReductionPct:16,turnStartShield:16,collisionBonusPct:35,summary:"-16% dano \u2022 +16 Esc \u2022 +35% Colis\xE3o"},{pa:0,minRange:0,maxRange:0,dmgReductionPct:22,turnStartShield:22,collisionBonusPct:50,summary:"-22% dano \u2022 +22 Esc \u2022 +50% Colis\xE3o"}]},tiro_perfurante:{id:"tiro_perfurante",name:"Tiro Perfurante",icon:"\u{1F3AF}",kind:"damage",element:"wind",statType:"rangedAtk",requiresLine:!0,color:"#86efac",desc:"Disparo veloz em linha reta que perfura inimigos alados.",levels:[{pa:2,minRange:2,maxRange:3,dmg:28,kb:1,bonusVsFlying:.2,summary:"28 dano \u2022 Linha 2\u20133 \u2022 KB 1"},{pa:2,minRange:2,maxRange:4,dmg:34,kb:1,bonusVsFlying:.25,summary:"34 dano \u2022 Linha 2\u20134 \u2022 KB 1"},{pa:2,minRange:2,maxRange:4,dmg:40,kb:1,bonusVsFlying:.3,appliesVulnerable:2,summary:"40 dano \u2022 Alc 2\u20134 \u2022 KB 1 + Vuln"}]},marca_cacador:{id:"marca_cacador",name:"Flecha Marcadora",icon:"\u{1F985}",kind:"damage",element:"wind",statType:"rangedAtk",requiresLoS:!0,color:"#4ade80",desc:"Disparo t\xE1tico de 1 PA que exp\xF5e a guarda do alvo (+Vulner\xE1vel) e d\xE1 impulso.",levels:[{pa:1,minRange:2,maxRange:3,dmg:16,appliesVulnerable:2,summary:"16 dano \u2022 1 PA + Vuln (2t)"},{pa:1,minRange:2,maxRange:4,dmg:21,appliesVulnerable:2,grantPm:1,summary:"21 dano + Vuln (2t) + 1 PM"},{pa:1,minRange:2,maxRange:4,dmg:26,appliesVulnerable:2,grantPm:1,bonusVsFlying:.25,summary:"26 dano (+25% Voador) + Vuln 2t"}]},mira_vento:{id:"mira_vento",name:"Mira dos Ventos",icon:"\u{1F3AF}",kind:"passive",element:"wind",isPassive:!0,color:"#4ade80",desc:"Passiva do Ca\xE7ador: dom\xEDnio absoluto de altitude, costas e alcance estendido.",levels:[{pa:0,minRange:0,maxRange:0,extraElevPct:12,extraBackstabPct:10,summary:"+12% alto \u2022 +10% costas"},{pa:0,minRange:0,maxRange:0,extraElevPct:20,extraBackstabPct:18,extraRangeHigh:1,summary:"+20% alto \u2022 +18% costas \u2022 +1 Alc"},{pa:0,minRange:0,maxRange:0,extraElevPct:28,extraBackstabPct:26,extraRangeHigh:1,summary:"+28% alto \u2022 +26% costas \u2022 +1 Alc"}]},prece_aurora:{id:"prece_aurora",name:"Prece da Aurora",icon:"\u{1F324}",kind:"heal",element:"light",statType:"matk",color:"#fef08a",desc:"Cura em cruz sagrada que purifica queimaduras e envolve aliados em escudo.",levels:[{pa:2,minRange:0,maxRange:3,heal:28,shield:14,aoe:"cross",cleanseBurn:!0,summary:"+28 HP + 14 Esc em cruz"},{pa:2,minRange:0,maxRange:4,heal:36,shield:20,aoe:"cross",cleanseBurn:!0,summary:"+36 HP + 20 Esc em cruz"},{pa:2,minRange:0,maxRange:4,heal:46,shield:28,aoe:"cross",cleanseBurn:!0,summary:"+46 HP + 28 Esc + Purifica"}]},chama_sacra:{id:"chama_sacra",name:"Chama Sacra",icon:"\u{1F525}",kind:"damage",element:"light",statType:"matk",requiresLoS:!0,color:"#fbbf24",desc:"Centelha de luz de 1 PA que incendeia inimigos voadores.",levels:[{pa:1,minRange:1,maxRange:3,dmg:22,appliesBurn:2,bonusVsFlying:.3,summary:"22 Luz (+30% Voador) + Queima"},{pa:1,minRange:1,maxRange:4,dmg:28,appliesBurn:2,bonusVsFlying:.35,summary:"28 Luz (+35% Voador) + Queima"},{pa:1,minRange:1,maxRange:4,dmg:35,appliesBurn:2,appliesVulnerable:1,bonusVsFlying:.4,summary:"35 Luz (+40%) + Queima + Vuln"}]},graca_juno:{id:"graca_juno",name:"Gra\xE7a de Juno",icon:"\u2727",kind:"passive",element:"light",isPassive:!0,color:"#fde047",desc:"Passiva da Sacerdotisa: aura sagrada cont\xEDnua de cura, escudo e luz contra voadores.",levels:[{pa:0,minRange:0,maxRange:0,auraHeal:10,auraShield:8,summary:"+10 HP/+8 Esc aliados (2 tiles)"},{pa:0,minRange:0,maxRange:0,auraHeal:15,auraShield:14,auraVsFlyingPct:15,summary:"+15 HP/+14 Esc \u2022 +15% Voador"},{pa:0,minRange:0,maxRange:0,auraHeal:22,auraShield:20,auraVsFlyingPct:25,summary:"+22 HP/+20 Esc \u2022 +25% Voador"}]},golpe_sombra:{id:"golpe_sombra",name:"Corte Furtivo",icon:"\u{1F5E1}",kind:"damage",element:"physical",statType:"adaptive",color:"#2dd4bf",desc:"Golpe r\xE1pido de 1 PA ideal em flancos/costas. Escalamento Adaptativo (FOR/DES).",levels:[{pa:1,minRange:1,maxRange:1,dmg:18,appliesVulnerable:1,summary:"18 dano \u2022 1 PA + Vuln (1t)"},{pa:1,minRange:1,maxRange:1,dmg:24,appliesVulnerable:2,summary:"24 dano \u2022 1 PA + Vuln (2t)"},{pa:1,minRange:1,maxRange:1,dmg:30,grantPm:1,appliesVulnerable:2,summary:"30 dano + Vuln + 1 PM"}]},lanca_adaga:{id:"lanca_adaga",name:"Adaga T\xF3xica",icon:"\u{1F9EA}",kind:"damage",element:"physical",statType:"adaptive",requiresLoS:!0,color:"#34d399",desc:"Arremessa uma adaga envenenada que drena o alvo por 2 turnos.",levels:[{pa:1,minRange:1,maxRange:3,dmg:20,appliesBurn:2,summary:"20 dano \u2022 Alc 1\u20133 + Veneno (2t)"},{pa:1,minRange:1,maxRange:4,dmg:26,appliesBurn:2,summary:"26 dano \u2022 Alc 1\u20134 + Veneno (2t)"},{pa:1,minRange:1,maxRange:4,dmg:34,appliesBurn:2,appliesVulnerable:1,summary:"34 dano + Veneno + Vuln"}]},passo_fantasma:{id:"passo_fantasma",name:"Passo Fantasma",icon:"\u{1F32B}",kind:"leap",element:"wind",color:"#5eead4",desc:"Salta silenciosamente por cima do terreno at\xE9 as costas do inimigo.",levels:[{pa:1,minRange:1,maxRange:3,summary:"Salta at\xE9 3 tiles (1 PA)"},{pa:1,minRange:1,maxRange:3,grantPm:1,summary:"Salta 3 + 1 PM"},{pa:1,minRange:1,maxRange:4,shield:16,grantPm:1,summary:"Salta 4 + 16 Esc + 1 PM"}]},instinto_ladino:{id:"instinto_ladino",name:"Instinto Ladino",icon:"\u25C8",kind:"passive",element:"physical",isPassive:!0,color:"#2dd4bf",desc:"Passiva do Gatuno: amplia dano pelas costas e concede manto sombrio inicial.",levels:[{pa:0,minRange:0,maxRange:0,extraBackstabPct:20,turnStartShield:6,summary:"+20% Costas \u2022 +6 Esc/t"},{pa:0,minRange:0,maxRange:0,extraBackstabPct:30,turnStartShield:10,summary:"+30% Costas \u2022 +10 Esc/t"},{pa:0,minRange:0,maxRange:0,extraBackstabPct:40,turnStartShield:14,summary:"+40% Costas \u2022 +14 Esc/t"}]},ataque_duplo:{id:"ataque_duplo",name:"Corte G\xEAmeo",icon:"\u2694",kind:"damage",element:"physical",statType:"adaptive",color:"#c084fc",desc:"Dois golpes simult\xE2neos com l\xE2minas duplas que destro\xE7am a guarda.",levels:[{pa:2,minRange:1,maxRange:1,dmg:30,appliesVulnerable:2,summary:"30 dano \u2022 +Vuln (2t)"},{pa:2,minRange:1,maxRange:1,dmg:38,appliesVulnerable:2,grantPm:1,summary:"38 dano \u2022 +Vuln + 1 PM"},{pa:2,minRange:1,maxRange:1,dmg:46,appliesVulnerable:2,grantPm:1,summary:"46 dano \u2022 +Vuln + 1 PM"}]},laminas_venenosas:{id:"laminas_venenosas",name:"L\xE2minas T\xF3xicas",icon:"\u{1F7E3}",kind:"damage",element:"fire",statType:"adaptive",color:"#d8b4fe",desc:"Cortes curtos infundidos com toxina corrosiva e fragilidade.",levels:[{pa:1,minRange:1,maxRange:2,dmg:18,appliesBurn:2,appliesVulnerable:2,summary:"18 dano \u2022 Toxina + Vuln"},{pa:1,minRange:1,maxRange:2,dmg:24,appliesBurn:3,appliesVulnerable:2,summary:"24 dano \u2022 Toxina 3t + Vuln"},{pa:1,minRange:1,maxRange:2,dmg:30,aoe:"cross",appliesBurn:2,appliesVulnerable:2,summary:"30 AoE cruz + Toxina + Vuln"}]},bomba_fumaca:{id:"bomba_fumaca",name:"V\xF3rtice de Fuma\xE7a",icon:"\u{1F4A8}",kind:"buff",element:"wind",selfCastOnly:!0,color:"#a855f7",desc:"Cobre o grupo em n\xE9voa protetora (+Escudo, +1 PM e purifica queimaduras).",levels:[{pa:1,minRange:0,maxRange:0,shield:26,aoe:"cross",cleanseBurn:!0,grantPm:1,summary:"+26 Esc cruz + 1 PM"},{pa:1,minRange:0,maxRange:0,shield:36,aoe:"cross",cleanseBurn:!0,grantPm:1,summary:"+36 Esc cruz + Purifica + 1 PM"},{pa:1,minRange:0,maxRange:0,shield:48,aoe:"cross2",cleanseBurn:!0,grantPm:2,summary:"+48 Esc AoE++ + 2 PM"}]},olho_letal:{id:"olho_letal",name:"Olho Letal",icon:"\u25C8",kind:"passive",element:"physical",isPassive:!0,color:"#c084fc",desc:"Passiva do Assassino: multiplicador brutal pelas costas e escudo sombrio.",levels:[{pa:0,minRange:0,maxRange:0,extraBackstabPct:28,turnStartShield:10,summary:"+28% Costas \u2022 +10 Esc/t"},{pa:0,minRange:0,maxRange:0,extraBackstabPct:38,turnStartShield:16,summary:"+38% Costas \u2022 +16 Esc/t"},{pa:0,minRange:0,maxRange:0,extraBackstabPct:50,turnStartShield:22,collisionBonusPct:30,summary:"+50% Costas \u2022 +22 Esc/t"}]},execucao_sombria:{id:"execucao_sombria",name:"Dan\xE7a das Sombras",icon:"\u{1F311}",kind:"dash",element:"physical",statType:"adaptive",requiresLine:!0,isUltimate:!0,color:"#c084fc",desc:"Arte Suprema do Assassino: avan\xE7a como um rel\xE2mpago sombrio e executa em cruz!",levels:[{pa:0,minRange:1,maxRange:4,dmg:46,aoe:"cross",appliesVulnerable:2,grantPm:1,summary:"46 AoE cruz + Vuln + 1 PM"},{pa:0,minRange:1,maxRange:4,dmg:54,aoe:"cross",appliesVulnerable:3,grantPm:1,summary:"54 AoE cruz + Vuln + 1 PM"},{pa:0,minRange:1,maxRange:5,dmg:64,aoe:"cross",appliesVulnerable:3,grantPm:2,summary:"64 AoE cruz + Vuln + 2 PM"}]},arpao_tatico:{id:"arpao_tatico",name:"Arp\xE3o dos C\xE9us",icon:"\u{1FA9D}",kind:"damage",element:"physical",statType:"adaptive",requiresLine:!0,color:"#38bdf8",desc:"Dispara um arp\xE3o em linha reta que PUXA o inimigo at\xE9 2 tiles na sua dire\xE7\xE3o!",levels:[{pa:2,minRange:2,maxRange:4,dmg:18,pull:2,bonusVsFlying:.2,summary:"18 dano \u2022 Alc 2\u20134 \u2022 Puxa 2!"},{pa:2,minRange:2,maxRange:4,dmg:24,pull:2,bonusVsFlying:.25,appliesVulnerable:1,summary:"24 dano \u2022 Puxa 2 + Vuln"},{pa:2,minRange:2,maxRange:5,dmg:30,pull:2,bonusVsFlying:.3,appliesVulnerable:2,summary:"30 dano \u2022 Alc 2\u20135 \u2022 Puxa 2!"}]},tiro_pistol:{id:"tiro_pistol",name:"Disparo de P\xF3lvora",icon:"\u{1F52B}",kind:"damage",element:"fire",statType:"adaptive",requiresLoS:!0,color:"#fb923c",desc:"Tiro \xE0 queima-roupa de pederneira que incendeia alvos ou detona barris.",levels:[{pa:2,minRange:1,maxRange:3,dmg:26,appliesBurn:2,summary:"26 Fogo \u2022 Alc 1\u20133 + Queima"},{pa:2,minRange:1,maxRange:3,dmg:32,appliesBurn:2,summary:"32 Fogo \u2022 Alc 1\u20133 + Queima"},{pa:2,minRange:1,maxRange:4,dmg:38,appliesBurn:3,summary:"38 Fogo \u2022 Alc 1\u20134 + Queima 3t"}]},abordagem_audaz:{id:"abordagem_audaz",name:"Abordagem Audaz",icon:"\u2693",kind:"dash",element:"physical",statType:"adaptive",requiresLine:!0,color:"#60a5fa",desc:"Avan\xE7a direto no alvo, colide com o sabre e abre guarda.",levels:[{pa:2,minRange:2,maxRange:4,dmg:34,kb:1,appliesVulnerable:2,summary:"34 dano \u2022 Dash \u2022 KB 1"},{pa:2,minRange:2,maxRange:4,dmg:42,kb:2,appliesVulnerable:2,summary:"42 dano \u2022 Dash \u2022 KB 2!"},{pa:2,minRange:2,maxRange:5,dmg:52,kb:2,appliesVulnerable:2,grantPm:1,summary:"52 dano \u2022 KB 2! + 1 PM"}]},lei_corsario:{id:"lei_corsario",name:"Lei do Cors\xE1rio",icon:"\u25C8",kind:"passive",element:"physical",isPassive:!0,color:"#38bdf8",desc:"Passiva do Cors\xE1rio: amplia dano de colis\xE3o/barris e golpes de flanco.",levels:[{pa:0,minRange:0,maxRange:0,collisionBonusPct:25,turnStartShield:10,summary:"+25% Colis\xE3o \u2022 +10 Esc/t"},{pa:0,minRange:0,maxRange:0,collisionBonusPct:40,turnStartShield:16,extraBackstabPct:12,summary:"+40% Colis\xE3o \u2022 +12% Costas"},{pa:0,minRange:0,maxRange:0,collisionBonusPct:55,turnStartShield:22,extraBackstabPct:20,summary:"+55% Colis\xE3o \u2022 +20% Costas"}]},salva_canhao:{id:"salva_canhao",name:"Rajada de Canh\xF5es",icon:"\u{1F4A3}",kind:"damage",element:"fire",statType:"adaptive",arcShot:!0,isUltimate:!0,color:"#fb923c",desc:"Arte Suprema do Cors\xE1rio: bombardeio naval em grande cruz com KB 2 explosivo!",levels:[{pa:0,minRange:1,maxRange:5,dmg:52,kb:2,aoe:"cross2",appliesBurn:2,summary:"52 Fogo AoE++ \u2022 KB 2! + Queima"},{pa:0,minRange:1,maxRange:5,dmg:64,kb:2,aoe:"cross2",appliesBurn:3,summary:"64 Fogo AoE++ \u2022 KB 2! + Queima"},{pa:0,minRange:1,maxRange:6,dmg:76,kb:2,aoe:"cross2",appliesBurn:3,summary:"76 Fogo AoE++ \u2022 KB 2! + Queima"}]},seta_ignea:{id:"seta_ignea",name:"Seta \xCDgnea",icon:"\u{1F525}",kind:"damage",element:"fire",statType:"matk",arcShot:!0,color:"#fb923c",desc:"Proj\xE9til r\xE1pido de 1 PA que incendeia inimigos e detona barris \xE0 dist\xE2ncia.",levels:[{pa:1,minRange:2,maxRange:3,dmg:16,appliesBurn:2,summary:"16 Fogo \u2022 1 PA \u2022 Alc 2\u20133"},{pa:1,minRange:2,maxRange:3,dmg:21,appliesBurn:2,summary:"21 Fogo \u2022 Alc 2\u20133 + Queima"},{pa:1,minRange:2,maxRange:4,dmg:26,appliesBurn:3,summary:"26 Fogo \u2022 Alc 2\u20134 + Queima 3t"}]},rajada_arcana:{id:"rajada_arcana",name:"Lufada Arcana",icon:"\u{1F300}",kind:"damage",element:"wind",statType:"matk",arcShot:!0,color:"#818cf8",desc:"Onda m\xE1gica em cruz que atinge inimigos agrupados com for\xE7a arcana.",levels:[{pa:2,minRange:2,maxRange:3,dmg:20,aoe:"cross",summary:"20 AoE cruz \u2022 Alc 2\u20133"},{pa:2,minRange:2,maxRange:4,dmg:26,aoe:"cross",summary:"26 AoE cruz \u2022 Alc 2\u20134"},{pa:2,minRange:2,maxRange:4,dmg:32,aoe:"cross",summary:"32 AoE cruz \u2022 Alc 2\u20134"}]},escudo_runico:{id:"escudo_runico",name:"\xC9gide R\xFAnica",icon:"\u{1F537}",kind:"buff",element:"storm",color:"#93c5fd",desc:"Conjura uma barreira m\xE1gica sobre qualquer aliado at\xE9 3 tiles.",levels:[{pa:1,minRange:0,maxRange:2,shield:22,cleanseBurn:!0,summary:"+22 Esc + Purifica \u2022 Alc 0\u20132"},{pa:1,minRange:0,maxRange:3,shield:30,cleanseBurn:!0,summary:"+30 Esc + Purifica \u2022 Alc 0\u20133"},{pa:1,minRange:0,maxRange:3,shield:38,cleanseBurn:!0,grantPm:1,summary:"+38 Esc + Purifica + 1 PM"}]},manto_arcano:{id:"manto_arcano",name:"Manto Arcano",icon:"\u25C8",kind:"passive",element:"storm",isPassive:!0,color:"#818cf8",desc:"Passiva do Mago: barreira r\xFAnica inicial e redu\xE7\xE3o de dano.",levels:[{pa:0,minRange:0,maxRange:0,turnStartShield:10,dmgReductionPct:8,summary:"+10 Esc/t \u2022 -8% dano"},{pa:0,minRange:0,maxRange:0,turnStartShield:16,dmgReductionPct:14,summary:"+16 Esc/t \u2022 -14% dano"},{pa:0,minRange:0,maxRange:0,turnStartShield:22,dmgReductionPct:20,auraHeal:6,summary:"+22 Esc \u2022 -20% \u2022 +6 HP/t"}]},relampago_cadeia:{id:"relampago_cadeia",name:"Trov\xE3o Celestial",icon:"\u26A1",kind:"damage",element:"storm",statType:"matk",arcShot:!0,color:"#93c5fd",desc:"Descarga el\xE9trica em cruz que perfura voadores e aplica Vulner\xE1vel.",levels:[{pa:2,minRange:2,maxRange:3,dmg:26,aoe:"cross",bonusVsFlying:.25,appliesVulnerable:1,summary:"26 Raio AoE (+25% Voador) + Vuln"},{pa:2,minRange:2,maxRange:4,dmg:32,aoe:"cross",bonusVsFlying:.3,appliesVulnerable:2,summary:"32 Raio AoE (+30% Voador) + Vuln"},{pa:2,minRange:2,maxRange:4,dmg:38,aoe:"cross",bonusVsFlying:.35,appliesVulnerable:2,summary:"38 Raio AoE (+35% Voador) + Vuln"}]},meteoro_cinza:{id:"meteoro_cinza",name:"Chuva \xCDgnea",icon:"\u2604",kind:"damage",element:"fire",statType:"matk",arcShot:!0,color:"#fb923c",desc:"Meteoros em cruz que queimam todos os inimigos no centro do impacto.",levels:[{pa:2,minRange:2,maxRange:3,dmg:24,aoe:"cross",appliesBurn:2,summary:"24 Fogo AoE + Queima (2t)"},{pa:2,minRange:2,maxRange:4,dmg:31,aoe:"cross",appliesBurn:2,summary:"31 Fogo AoE + Queima (2t)"},{pa:2,minRange:2,maxRange:4,dmg:38,aoe:"cross",appliesBurn:3,summary:"38 Fogo AoE + Queima (3t)"}]},teleporte_arcano:{id:"teleporte_arcano",name:"Salto Dimensional",icon:"\u2728",kind:"leap",element:"storm",color:"#a78bfa",desc:"Teleporta-se pelo espa\xE7o at\xE9 4 tiles para ganhar altura ou fugir do cerco.",levels:[{pa:1,minRange:1,maxRange:3,shield:12,summary:"Teleporta at\xE9 3 tiles + 12 Esc"},{pa:1,minRange:1,maxRange:4,shield:18,summary:"Teleporta at\xE9 4 tiles + 18 Esc"},{pa:1,minRange:1,maxRange:4,shield:24,grantPm:1,summary:"Teleporta 4 + 24 Esc + 1 PM"}]},coracao_arcano:{id:"coracao_arcano",name:"Cora\xE7\xE3o Arcano",icon:"\u25C8",kind:"passive",element:"storm",isPassive:!0,color:"#a78bfa",desc:"Passiva do Arcanista: aura anti-a\xE9rea para aliados pr\xF3ximos e escudo cont\xEDnuo.",levels:[{pa:0,minRange:0,maxRange:0,turnStartShield:14,auraVsFlyingPct:15,summary:"+14 Esc/t \u2022 +15% vs Voador"},{pa:0,minRange:0,maxRange:0,turnStartShield:20,auraVsFlyingPct:22,auraHeal:8,summary:"+20 Esc \u2022 +22% Voador \u2022 +8 HP"},{pa:0,minRange:0,maxRange:0,turnStartShield:28,auraVsFlyingPct:30,auraHeal:12,summary:"+28 Esc \u2022 +30% Voador \u2022 +12 HP"}]},cataclismo_juno:{id:"cataclismo_juno",name:"Ju\xEDzo dos C\xE9us",icon:"\u{1F329}",kind:"damage",element:"storm",statType:"matk",arcShot:!0,isUltimate:!0,color:"#a78bfa",desc:"Arte Suprema do Arcanista: tempestade massiva em grande cruz que vulnerabiliza inimigos!",levels:[{pa:0,minRange:1,maxRange:4,dmg:44,aoe:"cross2",bonusVsFlying:.3,appliesVulnerable:2,summary:"44 Raio AoE++ (+30% Voador) + Vuln"},{pa:0,minRange:1,maxRange:4,dmg:52,aoe:"cross2",bonusVsFlying:.35,appliesVulnerable:2,summary:"52 Raio AoE++ (+35% Voador) + Vuln"},{pa:0,minRange:1,maxRange:5,dmg:60,aoe:"cross2",bonusVsFlying:.4,appliesVulnerable:3,summary:"60 Raio AoE++ (+40% Voador) + Vuln"}]},barril_alquimico:{id:"barril_alquimico",name:"Plantar Barril",icon:"\u{1F6E2}",kind:"summon",element:"fire",arcShot:!0,color:"#10b981",desc:"Cria um Barril Explosivo em qualquer tile livre at\xE9 3 de alcance para armar combos!",levels:[{pa:1,minRange:1,maxRange:3,summonProp:"barrel-explosive",summary:"1 PA \u2022 Cria Barril (Alc 1\u20133)"},{pa:1,minRange:1,maxRange:4,summonProp:"barrel-explosive",summary:"1 PA \u2022 Cria Barril (Alc 1\u20134)"},{pa:1,minRange:1,maxRange:5,summonProp:"barrel-explosive",summary:"1 PA \u2022 Cria Barril (Alc 1\u20135)"}]},frasco_corrosivo:{id:"frasco_corrosivo",name:"Frasco Vol\xE1til",icon:"\u2697",kind:"damage",element:"fire",statType:"matk",arcShot:!0,color:"#34d399",desc:"Frasco explosivo de 1 PA que fragmenta em cruz, vulnerabiliza e detona barris!",levels:[{pa:1,minRange:2,maxRange:3,dmg:16,aoe:"cross",appliesVulnerable:2,appliesBurn:1,summary:"16 AoE cruz \u2022 Vuln + Queima"},{pa:1,minRange:2,maxRange:3,dmg:22,aoe:"cross",appliesVulnerable:2,appliesBurn:2,summary:"22 AoE cruz \u2022 Vuln + Queima"},{pa:1,minRange:2,maxRange:4,dmg:28,aoe:"cross",appliesVulnerable:2,appliesBurn:2,summary:"28 AoE cruz \u2022 Vuln + Queima"}]},elixir_vital:{id:"elixir_vital",name:"Elixir em Cruz",icon:"\u{1F9EA}",kind:"heal",element:"light",statType:"matk",color:"#6ee7b7",desc:"Po\xE7\xE3o vaporizada que cura em cruz, purifica queimaduras e d\xE1 +1 PM!",levels:[{pa:2,minRange:0,maxRange:3,heal:28,aoe:"cross",cleanseBurn:!0,grantPm:1,summary:"+28 HP cruz + Purifica + 1 PM"},{pa:2,minRange:0,maxRange:4,heal:38,aoe:"cross",cleanseBurn:!0,grantPm:1,summary:"+38 HP cruz + Purifica + 1 PM"},{pa:2,minRange:0,maxRange:4,heal:48,shield:18,aoe:"cross",cleanseBurn:!0,grantPm:1,summary:"+48 HP + 18 Esc cruz + 1 PM"}]},alquimia_viva:{id:"alquimia_viva",name:"Alquimia Viva",icon:"\u25C8",kind:"passive",element:"fire",isPassive:!0,color:"#10b981",desc:"Passiva do Alquimista: regenera\xE7\xE3o por aura, escudo inicial e colis\xF5es potentes.",levels:[{pa:0,minRange:0,maxRange:0,auraHeal:8,turnStartShield:12,collisionBonusPct:30,summary:"+8 HP/t \u2022 +12 Esc \u2022 +30% Colis\xE3o"},{pa:0,minRange:0,maxRange:0,auraHeal:12,turnStartShield:18,collisionBonusPct:40,summary:"+12 HP/t \u2022 +18 Esc \u2022 +40% Colis\xE3o"},{pa:0,minRange:0,maxRange:0,auraHeal:16,turnStartShield:24,collisionBonusPct:50,summary:"+16 HP/t \u2022 +24 Esc \u2022 +50% Colis\xE3o"}]},grande_transmutacao:{id:"grande_transmutacao",name:"Grande Transmuta\xE7\xE3o",icon:"\u2697",kind:"damage",element:"fire",statType:"matk",arcShot:!0,isUltimate:!0,color:"#10b981",desc:"Arte Suprema do Alquimista: explos\xE3o dourada em grande cruz que escuda aliados e queima inimigos!",levels:[{pa:0,minRange:1,maxRange:4,dmg:42,aoe:"cross2",shield:24,appliesBurn:2,summary:"42 Fogo AoE++ \u2022 +24 Esc + Queima"},{pa:0,minRange:1,maxRange:4,dmg:50,aoe:"cross2",shield:32,appliesBurn:3,summary:"50 Fogo AoE++ \u2022 +32 Esc + Queima"},{pa:0,minRange:1,maxRange:5,dmg:58,aoe:"cross2",shield:40,appliesBurn:3,summary:"58 Fogo AoE++ \u2022 +40 Esc + Queima"}]},esmagamento_sismico:{id:"esmagamento_sismico",name:"Golpe S\xEDsmico",icon:"\u{1FAA8}",kind:"damage",element:"physical",statType:"atk",color:"#cbd5e1",desc:"Pancada pesada do Golem de Pedra com alto impacto f\xEDsico.",levels:[{pa:2,minRange:1,maxRange:1,dmg:26,kb:1,appliesVulnerable:1,summary:"26 dano \u2022 KB 1"},{pa:2,minRange:1,maxRange:1,dmg:32,kb:1,appliesVulnerable:2,summary:"32 dano \u2022 KB 1"},{pa:2,minRange:1,maxRange:1,dmg:38,kb:2,appliesVulnerable:2,summary:"38 dano \u2022 KB 2!"}]},relampago_nuvem:{id:"relampago_nuvem",name:"Raio das Nuvens",icon:"\u{1F329}",kind:"damage",element:"storm",statType:"matk",arcShot:!0,color:"#60a5fa",desc:"Disparo m\xE1gico em arco que atinge em cruz \xE0 dist\xE2ncia.",levels:[{pa:2,minRange:2,maxRange:4,dmg:20,aoe:"cross",appliesVulnerable:1,summary:"20 Raio AoE cruz \u2022 Alc 2\u20134"},{pa:2,minRange:2,maxRange:5,dmg:25,aoe:"cross",appliesVulnerable:1,summary:"25 Raio AoE cruz \u2022 Alc 2\u20135"},{pa:2,minRange:2,maxRange:5,dmg:30,aoe:"cross",appliesVulnerable:2,summary:"30 Raio AoE cruz \u2022 Alc 2\u20135"}]},investida_escudo:{id:"investida_escudo",name:"Ariete Blindado",icon:"\u{1F6E1}",kind:"damage",element:"physical",statType:"atk",color:"#f87171",desc:"Avan\xE7o pesado de escudo do Sentinela Blindado.",levels:[{pa:1,minRange:1,maxRange:1,dmg:18,summary:"18 dano \u2022 1 PA"},{pa:1,minRange:1,maxRange:1,dmg:23,summary:"23 dano \u2022 1 PA"},{pa:1,minRange:1,maxRange:1,dmg:28,summary:"28 dano \u2022 1 PA"}]}};function Xn(r,e=1){let t=Math.max(1,Math.min(3,Math.floor(e||1))),a=r.levels[t-1];return{id:r.id,name:r.name,icon:r.icon,kind:r.kind,element:r.element,statType:r.statType,isPassive:!!r.isPassive,isUltimate:!!r.isUltimate,level:t,pa:a.pa,minRange:a.minRange,maxRange:a.maxRange,dmg:a.dmg,heal:a.heal,shield:a.shield,grantPm:a.grantPm,kb:a.kb,pull:a.pull,aoe:a.aoe,cleanseBurn:a.cleanseBurn,appliesVulnerable:a.appliesVulnerable,appliesBurn:a.appliesBurn,summonProp:a.summonProp,requiresLine:r.requiresLine,requiresLoS:r.requiresLoS,arcShot:r.arcShot,selfCastOnly:r.selfCastOnly,bonusVsFlying:a.bonusVsFlying,transformsTo:a.transformsTo,color:r.color,desc:r.desc,summary:a.summary}}var as="cronicas-de-juno-editor-draft-v1",xn="cronicas-de-juno-custom-stages-v1",ao="cronicas-de-juno-editor-selected-v1";function Dt(r){return Array.isArray(r.layers)&&r.layers.length>0}function Te(r,e,t){return t?`${t}:${r},${e}`:`${r},${e}`}function nn(r){let e=r.lastIndexOf(":"),a=(e>=0?r.slice(e+1):r).split(",");if(a.length!==2)return null;let n=Number(a[0]),i=Number(a[1]);return!Number.isFinite(n)||!Number.isFinite(i)?null:e>=0?{layerId:r.slice(0,e),x:n,y:i}:{x:n,y:i}}function nt(r,e){return e.elev??r.elev}function ra(r,e){return(r.offsetZ??0)+(e.offsetZ??0)}function an(r,e,t,a){let n=Math.abs(t??-.075)||.075;return r-e/n+a*1e-4}function oa(r,e,t,a){let n=r.gridSize;if(e<0||t<0||e>=n||t>=n)return[];let i=`${e},${t}`,o=!!r.blockedTiles?.some(p=>p.x===e&&p.y===t);if(Dt(r)){let p=[],u=r.paintedBackdrop?.dzV;if(r.layers.forEach((f,h)=>{let g=f.tiles?.[i];if(!g)return;let m=Math.max(0,Math.round(nt(f,g))),S=ra(f,g);p.push({x:e,y:t,layerId:f.id,layerName:f.name,layerIdx:h,elev:m,offsetZ:S,score:an(m,S,u,h),blocked:g.blocked===!0,terrain:g.terrain,bridge:g.bridge,stair:g.stair})}),p.length>1&&p.sort((f,h)=>f.score-h.score),p.length>0&&o){let f=p[p.length-1],g=r.layers[f.layerIdx]?.tiles?.[i];g&&g.blocked===void 0&&(f.blocked=!0)}return p}let l=(a??r.elevMap)[t]?.[e]??-1;if(l<0)return[];let c=r.paintedBackdrop,d=c?(c.elevOffsets?.[l]??0)+(c.tileHeightOffsets?.[i]??0):0;return[{x:e,y:t,layerId:"",layerName:r.floorNames?.[l]?.trim()||`Andar ${l}`,layerIdx:0,elev:l,offsetZ:d,score:an(l,d,c?.dzV,0),blocked:o}]}function Ha(r,e){let t=r.gridSize,a=[];if(Dt(r)){let n=new Set((r.blockedTiles??[]).map(s=>`${s.x},${s.y}`)),i=r.paintedBackdrop?.dzV,o=new Map;if(r.layers.forEach((s,l)=>{if(s.tiles)for(let c of Object.values(s.tiles)){let{x:d,y:p}=c;if(d<0||p<0||d>=t||p>=t)continue;let u=Math.max(0,Math.round(nt(s,c))),f=ra(s,c),h={x:d,y:p,layerId:s.id,layerName:s.name,layerIdx:l,elev:u,offsetZ:f,score:an(u,f,i,l),blocked:c.blocked===!0,terrain:c.terrain,bridge:c.bridge,stair:c.stair};a.push(h);let g=`${d},${p}`,m=o.get(g);(!m||h.score>=m.score)&&o.set(g,h)}}),n.size>0)for(let s of n){let l=o.get(s);if(!l)continue;let c=r.layers[l.layerIdx]?.tiles?.[s];c&&c.blocked===void 0&&(l.blocked=!0)}return a}for(let n=0;n<t;n++)for(let i=0;i<t;i++){let o=oa(r,i,n,e);o.length>0&&a.push(o[0])}return a}function ze(r,e,t,a,n){let i=oa(r,e,t,n);if(i.length===0)return null;if(a){let o=i.find(s=>s.layerId===a);if(o)return o}return i[i.length-1]}function Et(r,e,t,a,n){if(Dt(e)){let s=n||ze(e,t,a)?.layerId;if(s){let p=Te(t,a,s),u=r[p];if(u)return{key:p,prop:u}}let l=`${t},${a}`,c=r[l];if(!c)return null;if(!s)return{key:l,prop:c};let d=ze(e,t,a);return d&&d.layerId===s?{key:l,prop:c}:null}let i=`${t},${a}`,o=r[i];return o?{key:i,prop:o}:null}function no(r,e,t,a,n){let i=`${e},${t}`;if(Dt(r)){if(r.props[i]){let o=ze(r,e,t);if(o){if(o.layerId!==a){let s=Te(e,t,o.layerId);r.props[s]||(r.props[s]=r.props[i])}delete r.props[i]}}r.props[Te(e,t,a)]=n}else r.props[i]=n}function Yn(r,e,t,a){let n=`${e},${t}`;if(Dt(r)){let i=Te(e,t,a);if(r.props[i])return delete r.props[i],!0;if(r.props[n]){let o=ze(r,e,t);if(o&&o.layerId===a)return delete r.props[n],!0}return!1}return r.props[n]?(delete r.props[n],!0):!1}function io(r){let e=sn(r),t=new Set,a=new Map;for(let o=0;o<e.length;o++){let s=e[o],l=s.id&&s.id.trim()?s.id.trim():`layer-${o}`,c=l,d=1;for(;t.has(c);)c=`${l}-${d++}`;c!==s.id&&(a.set(s.id,c),s.id=c),t.add(c)}if(a.size>0)for(let o of r.spawns)o.layerId&&a.has(o.layerId)&&(o.layerId=a.get(o.layerId));let n={};for(let[o,s]of Object.entries(r.props??{})){let l=nn(o);if(!l){n[o]=s;continue}if(l.layerId){let c=a.get(l.layerId)??l.layerId;n[Te(l.x,l.y,c)]=s}else{let c=ze(r,l.x,l.y);if(c?.layerId){let d=Te(l.x,l.y,c.layerId);n[d]||(n[d]=s)}else n[o]=s}}r.props=n;for(let o of r.blockedTiles??[]){let s=ze(r,o.x,o.y);if(!s?.layerId)continue;let l=e[s.layerIdx]?.tiles?.[`${o.x},${o.y}`];l&&l.blocked===void 0&&(l.blocked=!0)}let i=(o,s)=>{for(let l of o??[]){let c=ze(r,l.x,l.y);if(!c?.layerId)continue;let d=e[c.layerIdx]?.tiles?.[`${l.x},${l.y}`];d&&d.terrain===void 0&&(d.terrain=s)}};i(r.waterTiles,"water"),i(r.stoneTiles,"stone"),i(r.grassTiles,"grass"),i(r.sandTiles,"sand");for(let o of r.bridges??[]){let s=ze(r,o.x,o.y);if(!s?.layerId)continue;let l=e[s.layerIdx]?.tiles?.[`${o.x},${o.y}`];l&&l.bridge===void 0&&(l.bridge={axis:o.axis,style:o.style})}for(let o of r.stairs??[]){let s=ze(r,o.x,o.y);if(!s?.layerId)continue;let l=e[s.layerIdx]?.tiles?.[`${o.x},${o.y}`];l&&l.stair===void 0&&(l.stair=o.dir)}}function sn(r){if(Array.isArray(r.layers)&&r.layers.length>0){for(let n of r.layers)(!n.tiles||typeof n.tiles!="object")&&(n.tiles={}),n.visible===void 0&&(n.visible=!0),n.locked===void 0&&(n.locked=!1);return r.layers}let e=r.gridSize,t=new Map;t.set(0,{});for(let n=0;n<e;n++)for(let i=0;i<e;i++){let o=r.elevMap[n]?.[i]??-1;if(o<0)continue;t.has(o)||t.set(o,{});let s=`${i},${n}`,l=r.paintedBackdrop?.tileHeightOffsets?.[s];t.get(o)[s]={x:i,y:n,...l?{offsetZ:l}:{}}}let a=Array.from(t.entries()).sort(([n],[i])=>n-i).map(([n,i])=>{let o=r.paintedBackdrop?.elevOffsets?.[n];return{id:`layer-${n}`,name:r.floorNames?.[n]?.trim()||`Layer ${n}`,elev:n,...o?{offsetZ:o}:{},visible:!0,locked:!1,tiles:i}});return r.layers=a,a}function Sn(r){sn(r).forEach((t,a)=>{let n=t.elev,i=a-n;if(t.elev=a,i!==0){for(let o of Object.values(t.tiles))if(o.elev!==void 0){let s=Math.max(0,o.elev+i);s===a?delete o.elev:o.elev=s}}}),Ie(r)}function Ie(r){let e=sn(r),t=r.gridSize,a=[],n={},i=[],o=[],s=[];for(let p=0;p<t;p++)a.push(Array(t).fill(-1)),i.push(Array(t).fill(-1)),o.push(Array(t).fill(-1/0)),s.push(Array(t).fill(void 0));let l=r.paintedBackdrop?.dzV;e.forEach((p,u)=>{for(let f of Object.values(p.tiles)){let{x:h,y:g}=f;if(h<0||g<0||h>=t||g>=t)continue;let m=Math.max(0,Math.round(nt(p,f))),S=ra(p,f),y=an(m,S,l,u);if(y>=o[g][h]){o[g][h]=y,i[g][h]=m,a[g][h]=m,s[g][h]=f.blocked;let w=`${h},${g}`;Math.abs(S)>=1e-4?n[w]=S:delete n[w]}}}),r.elevMap=a,r.paintedBackdrop&&(r.paintedBackdrop.elevOffsets={},r.paintedBackdrop.tileHeightOffsets=n);let c=new Set((r.blockedTiles??[]).map(p=>`${p.x},${p.y}`)),d=[];for(let p=0;p<t;p++)for(let u=0;u<t;u++){if(a[p][u]<0)continue;let f=`${u},${p}`,h=s[p][u];(h===!0||h===void 0&&c.has(f))&&d.push({x:u,y:p})}r.blockedTiles=d}function so(r,e,t){let a=r,n=`layer-${a}`;for(;e.some(i=>i.id===n);)a++,n=`layer-${a}-${Date.now().toString(36).slice(-3)}`;return{id:n,name:t??`Layer ${r}`,elev:r,offsetZ:0,visible:!0,locked:!1,tiles:{}}}function Fe(r){return JSON.parse(JSON.stringify(r))}function Jn(r=10){let e=Math.max(4,Math.min(24,Math.floor(r))),t=[];for(let a=0;a<e;a++){let n=[];for(let i=0;i<e;i++){let o=i===0||a===0||i===e-1||a===e-1;n.push(o?-1:0)}t.push(n)}return{id:`custom-stage-${Date.now().toString(36)}`,number:99,name:"Nova Fase",subtitle:"Cen\xE1rio Customizado",theme:"morning",turnLimit:15,gridSize:e,skyBackgroundUrl:"./assets/bg/sky-clouds-juno.jpg",paintedBackdrop:{imageUrl:"",imageAspect:16/9,originU:.5,originV:.25,vxU:.042,vxV:.028,vyU:-.042,vyV:.028,dzV:-.075,fitMode:"contain",floorScale:.92,floorOffsetX:0,floorOffsetY:0,floorOpacity:1,elevOffsets:{},tileHeightOffsets:{}},blockedTiles:[],elevMap:t,waterTiles:[],stoneTiles:[],grassTiles:[],sandTiles:[],stairs:[],bridges:[],walls:[],vines:[],waterfallEdges:[],props:{},spawns:[{id:"h1",name:"Cavaleiro Sagrado",lvl:1,team:"hero",role:"Guardi\xE3o \u2022 Luz",emblem:"\u{1F6E1}",emblemBg:"#0369a1",sprite:"knight",x:Math.min(e-2,2),y:Math.min(e-2,4),facing:"E",maxHp:145,maxPa:3,maxPm:4,spd:13,jump:1,flying:!1,skills:["estocada","impacto","investida_solar","bastiao"],passiveId:"baluarte_juno",ultimateId:"egide_aurora"},{id:"h2",name:"Arqueiro Real",lvl:1,team:"hero",role:"Atirador \u2022 Vento",emblem:"\u{1F3F9}",emblemBg:"#15803d",sprite:"archer",x:Math.min(e-2,2),y:Math.min(e-2,2),facing:"E",maxHp:105,maxPa:3,maxPm:4,spd:16,jump:2,flying:!1,skills:["flecha_alta","tiro_repulsor","chuva_flechas","salto_acrobatico"],passiveId:"olho_altitude",ultimateId:"tempestade_plumas"},{id:"h3",name:"Sacerdotisa",lvl:1,team:"hero",role:"Celeste \u2022 Luz",emblem:"\u271A",emblemBg:"#a16207",sprite:"priestess",x:Math.min(e-2,3),y:Math.min(e-2,3),facing:"E",maxHp:100,maxPa:3,maxPm:4,spd:14,jump:1,flying:!1,skills:["onda_solar","luz_curativa","julgamento_juno","bencao_celeste"],passiveId:"aura_celestial",ultimateId:"halito_sol"},{id:"e1",name:"Harpia Vento",lvl:1,team:"enemy",role:"Voador \u2022 Vento",emblem:"\u{1FAB6}",emblemBg:"#7e22ce",sprite:"harpy-wind",x:Math.max(1,e-3),y:Math.max(1,3),facing:"W",maxHp:82,maxPa:2,maxPm:3,spd:12,jump:2,flying:!0,skills:["garras","rajada_vento"]}]}}function Zn(r){let e=[],t=[],a=r.gridSize,n=new Set((r.waterTiles??[]).map(h=>`${h.x},${h.y}`)),i=new Set((r.bridges??[]).map(h=>`${h.x},${h.y}`)),o=Dt(r),s=0,l=0,c=Ha(r);for(let h of c)h.blocked||(s++,(oa(r,h.x+1,h.y).length===0||oa(r,h.x-1,h.y).length===0||oa(r,h.x,h.y+1).length===0||oa(r,h.x,h.y-1).length===0)&&l++);let d=new Set,p=r.spawns.filter(h=>h.team==="hero"),u=r.spawns.filter(h=>h.team==="enemy");p.length===0&&e.push("Adicione pelo menos 1 her\xF3i."),u.length===0&&e.push("Adicione pelo menos 1 inimigo."),s===0&&e.push("Nenhum tile caminh\xE1vel (elev >= 0) definido.");for(let h of r.spawns){let g=`${h.x},${h.y}`,m=ze(r,h.x,h.y,h.layerId);h.layerId&&o&&m&&m.layerId!==h.layerId&&t.push(`${h.name} referencia layer "${h.layerId}" ausente em (${h.x},${h.y}); usando "${m.layerName}".`);let S=Te(h.x,h.y,o?m?.layerId:void 0);d.has(S)&&e.push(`Spawn duplicado em (${h.x},${h.y}) [${h.name}].`),d.add(S),m?m.blocked?e.push(`${h.name} est\xE1 em tile bloqueado (${h.x},${h.y}).`):(m.terrain==="water"||!m.terrain&&n.has(g))&&!m.bridge&&!i.has(g)&&!h.flying&&t.push(`${h.name} inicia dentro da \xE1gua (${h.x},${h.y}).`):e.push(`${h.name} est\xE1 em abismo (${h.x},${h.y}).`);let w=Et(r.props,r,h.x,h.y,m?.layerId)?.prop;w&&["pillar","pillar-broken","crate","barrel","barrel-explosive","boulder"].includes(w)&&e.push(`${h.name} est\xE1 sobre o prop "${w}" (${h.x},${h.y}).`)}if(p.length>0&&u.length>0){let h=p[0],g=ze(r,h.x,h.y,h.layerId);if(g){let m=Te(g.x,g.y,g.layerId),S=new Set([m]),y=[g],w=[[1,0],[-1,0],[0,1],[0,-1]];for(;y.length>0;){let P=y.shift();for(let[R,T]of w){let v=P.x+R,A=P.y+T;if(!(v<0||A<0||v>=a||A>=a))for(let C of oa(r,v,A)){if(C.blocked||Math.abs(C.elev-P.elev)>1)continue;let q=Te(C.x,C.y,C.layerId);S.has(q)||(S.add(q),y.push(C))}}}u.filter(P=>{let R=ze(r,P.x,P.y,P.layerId);return R?S.has(Te(R.x,R.y,R.layerId)):!1}).length===0&&t.push("Nenhum inimigo \xE9 alcan\xE7\xE1vel a p\xE9 (\u0394\u22641) pelo 1\xBA her\xF3i (verifique escadas/desn\xEDveis).")}}let f=Object.values(r.props).filter(h=>h==="barrel-explosive").length;return{walkableTiles:s,ringoutEdgeTiles:l,heroCount:p.length,enemyCount:u.length,barrelCount:f,errors:e,warnings:t}}function la(r){try{let e=JSON.parse(r);return!e||typeof e!="object"?{error:"JSON inv\xE1lido."}:typeof e.gridSize!="number"||e.gridSize<4||e.gridSize>24?{error:'Campo "gridSize" ausente ou fora do intervalo (4\u201324).'}:!Array.isArray(e.elevMap)||e.elevMap.length!==e.gridSize?{error:'Campo "elevMap" precisa ser uma matriz gridSize \xD7 gridSize.'}:Array.isArray(e.spawns)?{stage:{id:typeof e.id=="string"&&e.id.trim()?e.id.trim():`import-${Date.now().toString(36)}`,number:typeof e.number=="number"?e.number:99,name:typeof e.name=="string"&&e.name.trim()?e.name.trim():"Fase Importada",subtitle:typeof e.subtitle=="string"?e.subtitle:"Importada via JSON",theme:e.theme==="breezy"||e.theme==="sunset"?e.theme:"morning",turnLimit:typeof e.turnLimit=="number"?Math.max(5,Math.floor(e.turnLimit)):15,gridSize:Math.floor(e.gridSize),skyBackgroundUrl:typeof e.skyBackgroundUrl=="string"?e.skyBackgroundUrl:"./assets/bg/sky-clouds-juno.jpg",paintedBackdrop:e.paintedBackdrop?{...e.paintedBackdrop}:void 0,blockedTiles:Array.isArray(e.blockedTiles)?e.blockedTiles:[],floorNames:e.floorNames&&typeof e.floorNames=="object"?{...e.floorNames}:{},layers:Array.isArray(e.layers)?e.layers.map(a=>{let n={};if(a.tiles&&typeof a.tiles=="object")for(let[i,o]of Object.entries(a.tiles))o&&typeof o=="object"&&(n[i]={...o});return{...a,tiles:n}}):void 0,elevMap:e.elevMap.map(a=>Array.isArray(a)?a.map(n=>typeof n=="number"?Math.floor(n):-1):[]),waterTiles:Array.isArray(e.waterTiles)?e.waterTiles:[],stoneTiles:Array.isArray(e.stoneTiles)?e.stoneTiles:[],grassTiles:Array.isArray(e.grassTiles)?e.grassTiles:[],sandTiles:Array.isArray(e.sandTiles)?e.sandTiles:[],stairs:Array.isArray(e.stairs)?e.stairs:[],bridges:Array.isArray(e.bridges)?e.bridges:[],walls:Array.isArray(e.walls)?e.walls:[],vines:Array.isArray(e.vines)?e.vines:[],waterfallEdges:Array.isArray(e.waterfallEdges)?e.waterfallEdges:[],props:e.props&&typeof e.props=="object"?{...e.props}:{},spawns:e.spawns.map(a=>({...a})),maxDeploy:typeof e.maxDeploy=="number"?Math.max(1,Math.floor(e.maxDeploy)):void 0,deployTiles:Array.isArray(e.deployTiles)?e.deployTiles.map(a=>({...a})):void 0}}:{error:'Campo "spawns" precisa ser uma lista de unidades.'}}catch(e){return{error:e instanceof Error?e.message:"Erro ao interpretar JSON."}}}function oo(r){let e=Fe(r);return e.paintedBackdrop?.imageUrl?.startsWith("data:")&&(e.paintedBackdrop.imageUrl="./assets/bg/SEU_CHAO.png"),e.skyBackgroundUrl?.startsWith("data:")&&(e.skyBackgroundUrl="./assets/bg/SEU_FUNDO.jpg"),`// Cole dentro do array STAGES em src/data/stages.ts
${JSON.stringify(e,null,2)},`}function ro(r){let e=new Blob([JSON.stringify(r,null,2)],{type:"application/json"}),t=URL.createObjectURL(e),a=document.createElement("a");a.href=t,a.download=`${r.id||"fase-juno"}.json`,document.body.appendChild(a),a.click(),a.remove(),window.setTimeout(()=>URL.revokeObjectURL(t),1e3)}function ns(r){try{return typeof localStorage>"u"?{ok:!1,error:"localStorage indispon\xEDvel."}:(localStorage.setItem(as,JSON.stringify(r)),{ok:!0})}catch{return{ok:!1,error:"Imagem muito grande para o localStorage (~5 MB). Exporte o JSON ou use uma imagem menor."}}}function on(){try{if(typeof localStorage>"u")return null;let r=localStorage.getItem(as);return r?la(r).stage??null:null}catch{return null}}function lo(){try{typeof localStorage<"u"&&localStorage.removeItem(as)}catch{}}function da(){try{if(typeof localStorage>"u")return[];let r=localStorage.getItem(xn);if(!r)return[];let e=JSON.parse(r);return Array.isArray(e)?e.map(t=>la(JSON.stringify(t)).stage).filter(t=>!!t):[]}catch{return[]}}function Da(r){try{if(typeof localStorage>"u")return{ok:!1,error:"localStorage indispon\xEDvel."};let e=da().filter(t=>t.id!==r.id);return e.push(r),localStorage.setItem(xn,JSON.stringify(e)),{ok:!0}}catch{return{ok:!1,error:"Limite do localStorage atingido (~5 MB). Exporte o JSON ou reduza a imagem."}}}function co(){try{typeof localStorage<"u"&&localStorage.removeItem(xn)}catch{}}function ca(r){try{typeof localStorage<"u"&&localStorage.setItem(ao,r)}catch{}}function po(){try{return typeof localStorage>"u"?null:localStorage.getItem(ao)}catch{return null}}var uo=new Set(["pillar","pillar-broken","crate","barrel","barrel-explosive","boulder"]),Ll=new Set(["pillar","pillar-broken","boulder"]),mo=new Set(["crate","barrel","barrel-explosive"]);function Xt(r,e,t){return t?{x:r,y:e,layerId:t}:{x:r,y:e}}function Ue(r,e,t,a){return Math.abs(r-t)+Math.abs(e-a)}function Qn(r,e,t){return oa(r.stage,e,t,r.elevMap)}function Ye(r,e,t,a){return ze(r.stage,e,t,a,r.elevMap)}function it(r,e){return Ye(r,e.x,e.y,e.layerId)}function $a(r,e){return it(r,e)?.elev??-1}function Yt(r,e,t,a){if(e<0||t<0||e>=r.gridSize||t>=r.gridSize)return-1;if(a!==void 0&&Dt(r.stage)){let n=Qn(r,e,t).find(i=>i.layerId===a);return n?n.elev:-1}return r.elevMap[t][e]}function ft(r,e,t,a,n){let i=Qn(r,e,t);if(i.length===0)return null;if(i.length===1)return i[0];let o=i[0],s=Math.abs(o.elev-a);for(let l=1;l<i.length;l++){let c=i[l],d=Math.abs(c.elev-a);if(d<s)o=c,s=d;else if(d===s){let p=n!==void 0&&c.layerId===n,u=n!==void 0&&o.layerId===n;(p&&!u||p===u&&c.elev<o.elev||p===u&&c.elev===o.elev&&c.score>o.score)&&(o=c)}}return o}function qa(r,e,t,a){if(Dt(r.stage)){let n=Ye(r,e,t,a);if(n?.bridge)return{x:e,y:t,axis:n.bridge.axis,style:n.bridge.style}}return r.stage.bridges.find(n=>n.x===e&&n.y===t)??null}function ei(r,e,t,a){let n=Ye(r,e,t,a);if(!n)return"abyss";let i=n.elev;return i<0?"abyss":n.bridge||qa(r,e,t,a)?"bridge":n.terrain?n.terrain:r.stage.waterTiles.some(o=>o.x===e&&o.y===t)?"water":r.stage.stoneTiles?.some(o=>o.x===e&&o.y===t)?"stone":r.stage.grassTiles?.some(o=>o.x===e&&o.y===t)?"grass":r.stage.sandTiles?.some(o=>o.x===e&&o.y===t)?"sand":i>=3?"stone":(e+t)%3===0||i===0?"grass":"sand"}function Ve(r,e,t,a){return Et(r.props,r.stage,e,t,a)?.prop??null}function ss(r,e,t,a){let n=Ye(r,e,t,a);return n?n.blocked:!!r.stage.blockedTiles?.some(i=>i.x===e&&i.y===t)}function is(r,e,t,a){if(ss(r,e,t,a))return!0;let n=Ve(r,e,t,a);return n!==null&&uo.has(n)}function Ae(r,e,t,a){let n=r.units.filter(s=>s.alive&&!s.falling&&s.x===e&&s.y===t);if(n.length===0)return null;if(a!==void 0&&Dt(r.stage))return n.find(s=>it(r,s)?.layerId===a)??null;if(n.length===1)return n[0];let i=n[0],o=it(r,i)?.score??-1/0;for(let s=1;s<n.length;s++){let l=it(r,n[s])?.score??-1/0;l>=o&&(i=n[s],o=l)}return i}function ti(r,e){return r.units.find(t=>t.id===e)??null}function _a(r){let e=r.turnOrder[r.activeIdx];return r.units.find(t=>t.id===e)??null}function pa(r,e,t=ke){let a=t[e];if(!a)return null;let n=r.skillLevels[e]??(a.isUltimate||r.team==="enemy"?1:0);return n<=0?null:Xn(a,n)}function Ea(r,e=ke){let t=Array.isArray(r.equippedPassives)?r.equippedPassives:r.passiveId?[r.passiveId]:[],a=[],n=new Set;for(let i of t){if(!i||n.has(i))continue;n.add(i);let o=r.skillLevels[i]??0;if(o<=0)continue;let s=e[i];if(!s)continue;let l=s.levels[Math.max(0,Math.min(2,o-1))];a.push({id:i,def:s,spec:l})}return a}function ua(r,e){if(!e.kb||e.kb<=0)return 0;let t=e.maxRange<=1||e.kind==="dash";return e.kb+(t?r.kbBonus??0:0)}function ai(r,e){if(e<=0)return 0;let t=Math.floor((r.matk??0)*.2),a=1+(r.healBonusPct??0)/100;return Math.max(1,Math.round((e+t)*a))}function os(r,e,t="E"){return r===0&&e===0?t:Math.abs(r)>=Math.abs(e)?r>=0?"E":"W":e>=0?"S":"N"}function jl(r){switch(r){case"N":return{x:0,y:-1};case"S":return{x:0,y:1};case"E":return{x:1,y:0};case"W":return{x:-1,y:0}}}function $t(r,e,t,a){let n=t-r,i=a-e;return Math.abs(n)>=Math.abs(i)?{x:n>=0?1:-1,y:0}:{x:0,y:i>=0?1:-1}}function rs(r,e,t){let a=jl(t),n=r.x-e.x,i=r.y-e.y,o=n*a.x+i*a.y;return o<0?Math.abs(n*a.y-i*a.x)<=Math.abs(o)?{tag:"backstab",bonusPct:30}:{tag:"flank",bonusPct:15}:o===0&&(n!==0||i!==0)?{tag:"flank",bonusPct:15}:{tag:"frontal",bonusPct:0}}function rn(r,e){let t=it(r,e);if(!t)return[];let a=t.layerId||void 0,n=Te(e.x,e.y,a),i=new Map([[n,0]]),o=[{x:e.x,y:e.y,layerId:a,elev:t.elev,cost:0,path:[Xt(e.x,e.y,a)]}],s=[],l=[[1,0],[-1,0],[0,1],[0,-1]];for(;o.length>0;){o.sort((d,p)=>d.cost-p.cost);let c=o.shift();c.cost>0&&s.push(c);for(let[d,p]of l){let u=c.x+d,f=c.y+p,h=Qn(r,u,f);if(h.length!==0)for(let g of h){let m=g.layerId||void 0;if(is(r,u,f,m))continue;let S=Ae(r,u,f,m);if(S&&S.team!==e.team||Math.abs(g.elev-c.elev)>e.jump)continue;let y=ei(r,u,f,m),w=!e.flying&&y==="water"?2:1,E=c.cost+w;if(E>e.pm)continue;let P=Te(u,f,m),R=i.get(P);R!==void 0&&R<=E||(i.set(P,E),o.push({x:u,y:f,layerId:m,elev:g.elev,cost:E,path:[...c.path,Xt(u,f,m)]}))}}}return s.filter(c=>!Ae(r,c.x,c.y,c.layerId))}function ls(r,e,t){let a=Math.max(Math.abs(t.x-e.x),Math.abs(t.y-e.y));if(a<=1)return!0;let n=Yt(r,e.x,e.y,e.layerId),i=Yt(r,t.x,t.y,t.layerId);for(let o=1;o<a;o++){let s=o/a,l=Math.round(e.x+(t.x-e.x)*s),c=Math.round(e.y+(t.y-e.y)*s);if(l===e.x&&c===e.y||l===t.x&&c===t.y)continue;let d=Qn(r,l,c);for(let p of d){let u=p.layerId||void 0,f=Ve(r,l,c,u);if((p.blocked||f&&Ll.has(f))&&p.elev+1>=Math.max(n,i))return!1}}return!0}function Hl(r,e,t){if(t.maxRange<=1||t.kind==="heal"||t.kind==="buff"||t.kind==="leap")return t.maxRange;let a=$a(r,e),n=0;if(t.arcShot&&a>=3&&(n+=1),t.arcShot&&a>=2)for(let{spec:i}of Ea(e))i.extraRangeHigh&&(n+=i.extraRangeHigh);return t.maxRange+Math.min(1,n)}function ma(r,e,t){let a=it(r,e),n=a?.layerId||void 0,i=a?.elev??-1;if(t.selfCastOnly||t.minRange===0&&t.maxRange===0)return[Xt(e.x,e.y,n)];let o=Hl(r,e,t),s=[],l=Ha(r.stage,r.elevMap);for(let c of l){let{x:d,y:p}=c,u=c.layerId||void 0,f=Ue(e.x,e.y,d,p);if(!(f<t.minRange||f>o)){if(t.requiresLine){if(d!==e.x&&p!==e.y)continue;let h=$t(e.x,e.y,d,p),g=!1;for(let m=1;m<f;m++){let S=e.x+h.x*m,y=e.y+h.y*m,w=ft(r,S,y,i,n),E=w?.layerId||void 0;if(!w||is(r,S,y,E)||Ae(r,S,y,E)){g=!0;break}}if(g)continue}(t.kind==="leap"||t.kind==="summon")&&(Ae(r,d,p,u)||is(r,d,p,u)||t.kind==="summon"&&Ve(r,d,p,u)||t.kind==="leap"&&Math.abs(c.elev-i)>2)||t.requiresLoS&&!ls(r,Xt(e.x,e.y,n),Xt(d,p,u))||s.push(Xt(d,p,u))}}return s}function kn(r,e,t){let a=Ye(r,t.x,t.y,t.layerId),n=Xt(t.x,t.y,(a?.layerId??t.layerId)||void 0);if(e.aoe==="global")return Ha(r.stage,r.elevMap).map(i=>Xt(i.x,i.y,i.layerId||void 0));if(e.aoe==="cross2"){let i=[],o=new Set,s=Ha(r.stage,r.elevMap);for(let l of s)if(Ue(t.x,t.y,l.x,l.y)<=2){let c=l.layerId||void 0,d=Te(l.x,l.y,c);o.has(d)||(o.add(d),i.push(Xt(l.x,l.y,c)))}return i}if(e.aoe==="cross"){let i=a?.elev??0,o=a?[n]:[],s=[[1,0],[-1,0],[0,1],[0,-1]];for(let[l,c]of s){let d=ft(r,t.x+l,t.y+c,i,n.layerId);d&&o.push(Xt(d.x,d.y,d.layerId||void 0))}return o}return[n]}function Oa(r,e){return[{x:e.x+1,y:e.y},{x:e.x-1,y:e.y},{x:e.x,y:e.y+1},{x:e.x,y:e.y-1}].filter(t=>t.x>=0&&t.y>=0&&t.x<r.gridSize&&t.y<r.gridSize)}function fo(r){return r.statType?r.statType:r.arcShot&&r.element==="wind"?"rangedAtk":r.element==="physical"?"atk":"matk"}function Dl(r,e){let t=fo(e);if(t==="atk")return r.atk??0;if(t==="rangedAtk")return r.rangedAtk??0;if(t==="adaptive")return Math.max(r.atk??0,r.matk??0,r.rangedAtk??0);if(t==="hybrid"){let a=r.atk??0,n=r.matk??0;return Math.round(Math.max(a,n)*.7+Math.min(a,n)*.3)}return r.matk??0}function $l(r,e){let t=fo(e);return t==="matk"?r.mdef??0:t==="hybrid"||t==="adaptive"&&e.element!=="physical"?Math.round(((r.def??0)+(r.mdef??0))/2):r.def??0}function Na(r,e,t,a,n={x:e.x,y:e.y,layerId:it(r,e)?.layerId||void 0}){let i=a.dmg??0,o=Dl(e,a),s=$l(t,a),l=Math.round(o*.4)-Math.round(s*.35),c=Math.max(8,i+l),d=Yt(r,n.x,n.y,n.layerId),p=$a(r,t),u=d-p,f=u>0?Math.min(30,u*15):u<0?-10:0,h=Ea(e);if(u>0){for(let{spec:C}of h)C.extraElevPct&&(f+=C.extraElevPct);e.highGroundBonusPct&&(f+=e.highGroundBonusPct)}let g=rs(n,{x:t.x,y:t.y},t.facing),m=g.bonusPct;if(g.tag==="backstab"){for(let{spec:C}of h)C.extraBackstabPct&&(m+=C.extraBackstabPct);e.backstabBonusPct&&(m+=e.backstabBonusPct)}let S=0;if(e.druidForm==="wolf"||e.druidForm==="bear")for(let{spec:C}of h)C.beastBonusDmgPct&&(S+=C.beastBonusDmgPct);let y=a.bonusVsFlying&&t.flying?Math.round(a.bonusVsFlying*100):0;if(t.flying){e.vsFlyingBonusPct&&(y+=e.vsFlyingBonusPct);let C=0;for(let q of r.units)if(!(!q.alive||q.falling||q.team!==e.team)&&!(Ue(q.x,q.y,e.x,e.y)>2))for(let{spec:B}of Ea(q))B.auraVsFlyingPct&&B.auraVsFlyingPct>C&&(C=B.auraVsFlyingPct);y+=C}let w=a.element!=="physical"?e.elemDmgPct??0:0,E=t.statuses.vulnerable>0?25:0,P=1+(f+m+y+E+S+w)/100,R=0;for(let{spec:C}of Ea(t))C.dmgReductionPct&&(R+=C.dmgReductionPct);let T=Math.min(60,R),v=T>0?1-T/100:1;return{dmg:Math.max(6,Math.round(c*P*v)),elevModPct:f,facingTag:g.tag,facingModPct:m,lightBonus:y>0}}function qt(r,e,t,a,n,i=!1){let o=$t(e.x,e.y,t.x,t.y),s=i?{x:-o.x,y:-o.y}:o,l=it(r,t),c=l?.layerId||void 0,d=t.x,p=t.y,u=c,f=l?.elev??Yt(r,t.x,t.y),h=f,g=Math.max(0,a-(t.kbResist??0)),m=n?.collisionBonusPct??0;if(n)for(let{spec:R}of Ea(n))R.collisionBonusPct&&(m+=R.collisionBonusPct);let S=m>0?1+m/100:1,y=Math.min(80,Math.max(0,t.collisionDmgRedPct??0)),w=Math.max(4,Math.round(14*S*(1-y/100)));for(let R=1;R<=g;R++){let T=d+s.x,v=p+s.y;if(i&&T===e.x&&v===e.y)break;let A=ft(r,T,v,f,u);if(!A)return{targetId:t.id,from:{x:t.x,y:t.y,layerId:c},to:{x:T,y:v},destElev:-1,outcome:"ringout",collisionDmg:0,fallDmg:0};let C=A.layerId||void 0,q=A.elev,B=Ae(r,T,v,C),L=Ve(r,T,v,C);if(L==="barrel-explosive")return{targetId:t.id,from:{x:t.x,y:t.y,layerId:c},to:{x:T,y:v,layerId:C},destElev:q,outcome:"barrel-boom",propType:L,collisionDmg:w,fallDmg:0};if(B&&B.id!==t.id)return{targetId:t.id,from:{x:t.x,y:t.y,layerId:c},to:{x:T,y:v,layerId:C},destElev:q,outcome:"collision-unit",blockerId:B.id,collisionDmg:w,fallDmg:0};if(L&&uo.has(L)||A.blocked)return{targetId:t.id,from:{x:t.x,y:t.y,layerId:c},to:{x:T,y:v,layerId:C},destElev:q,outcome:"collision-prop",propType:L??void 0,collisionDmg:w,fallDmg:0};d=T,p=v,u=C,f=q}let E=f,P=h-E;return P>=2?{targetId:t.id,from:{x:t.x,y:t.y,layerId:c},to:{x:d,y:p,layerId:u},destElev:E,outcome:"fall-drop",collisionDmg:0,fallDmg:P*10}:{targetId:t.id,from:{x:t.x,y:t.y,layerId:c},to:{x:d,y:p,layerId:u},destElev:E,outcome:"slide",collisionDmg:0,fallDmg:0}}function ql(r,e){let t=new Set,a=[],n=new Set,i=[],o=new Map,s=[...e];for(;s.length>0;){let l=s.shift(),c=Ye(r,l.x,l.y,l.layerId),d={x:l.x,y:l.y,layerId:(c?.layerId??l.layerId)||void 0},p=Te(d.x,d.y,d.layerId);if(t.has(p)||Ve(r,d.x,d.y,d.layerId)!=="barrel-explosive")continue;t.add(p),a.push(d);let u=[d];for(let f of Oa(r,d)){let h=ft(r,f.x,f.y,c?.elev??0,d.layerId);h&&u.push({x:h.x,y:h.y,layerId:h.layerId||void 0})}for(let f of u){let h=Te(f.x,f.y,f.layerId);n.has(h)||(n.add(h),i.push(f)),Ve(r,f.x,f.y,f.layerId)==="barrel-explosive"&&!t.has(h)&&s.push(f);let m=Ae(r,f.x,f.y,f.layerId);if(m){let S=o.get(m.id);S?S.dmg+=28:o.set(m.id,{unitId:m.id,dmg:28,at:{x:m.x,y:m.y,layerId:m.layerId}})}}}return{chainBarrelTiles:a,chainBlastTiles:i,chainHitTargets:Array.from(o.values())}}function ni(r,e,t,a){let i=ma(r,e,t).some(w=>w.x===a.x&&w.y===a.y&&(!a.layerId||w.layerId===a.layerId)),o=kn(r,t,a);if(!i)return{valid:!1,reason:"Fora de alcance",affectedTiles:[],elevModPct:0,facingTag:"frontal",facingModPct:0,lightBonus:!1,knockbacks:[],triggersBarrel:!1};if(e.pa<t.pa&&!t.isUltimate)return{valid:!1,reason:"PA insuficiente",affectedTiles:o,elevModPct:0,facingTag:"frontal",facingModPct:0,lightBonus:!1,knockbacks:[],triggersBarrel:!1};if(t.isUltimate&&r.fury<100)return{valid:!1,reason:"F\xFAria insuficiente",affectedTiles:o,elevModPct:0,facingTag:"frontal",facingModPct:0,lightBonus:!1,knockbacks:[],triggersBarrel:!1};let s=it(r,e),l=s?.layerId||void 0,c=t.kind==="dash"?(()=>{let w=a.x-$t(e.x,e.y,a.x,a.y).x,E=a.y-$t(e.x,e.y,a.x,a.y).y,P=ft(r,w,E,s?.elev??0,l);return{x:w,y:E,layerId:P?.layerId||void 0}})():{x:e.x,y:e.y,layerId:l},d=Ae(r,a.x,a.y,a.layerId),p=o.filter(w=>Ve(r,w.x,w.y,w.layerId)==="barrel-explosive"),u=[],f=ua(e,t);if(f>0||t.pull&&t.pull>0)for(let w of o){let E=Ae(r,w.x,w.y,w.layerId);!E||E.id===e.id||E.team===e.team||(f>0?u.push(qt(r,c,E,f,e,!1)):t.pull&&t.pull>0&&u.push(qt(r,c,E,t.pull,e,!0)))}let h=u.filter(w=>w.outcome==="barrel-boom").map(w=>w.to),g=[...p,...h],m=g.length>0?ql(r,g):null,S=p.length>0||h.length>0,y=m?{chainBarrelTiles:m.chainBarrelTiles,chainBlastTiles:m.chainBlastTiles,chainHitTargets:m.chainHitTargets}:{};if(t.kind==="damage"||t.kind==="dash"){if(t.isUltimate&&t.selfCastOnly)return{valid:!0,affectedTiles:o,dmg:t.dmg,shield:t.shield,elevModPct:0,facingTag:"frontal",facingModPct:0,lightBonus:!!t.bonusVsFlying,knockbacks:u,triggersBarrel:S,...y};if(d&&d.team!==e.team){let w=Na(r,e,d,t,c);return{valid:!0,affectedTiles:o,dmg:w.dmg,elevModPct:w.elevModPct,facingTag:w.facingTag,facingModPct:w.facingModPct,lightBonus:w.lightBonus,knockbacks:u,triggersBarrel:S,...y}}return{valid:S||o.some(w=>{let E=Ae(r,w.x,w.y,w.layerId);return E!==null&&E.team!==e.team})||o.some(w=>{let E=Ve(r,w.x,w.y,w.layerId);return E==="crate"||E==="barrel"}),affectedTiles:o,dmg:t.dmg,elevModPct:0,facingTag:"frontal",facingModPct:0,lightBonus:!1,knockbacks:u,triggersBarrel:S,...y}}if(t.kind==="heal"||t.kind==="buff")return{valid:t.selfCastOnly||d!==null&&d.team===e.team,affectedTiles:o,heal:t.heal?ai(e,t.heal):void 0,shield:t.shield,elevModPct:0,facingTag:"frontal",facingModPct:0,lightBonus:!1,knockbacks:[],triggersBarrel:!1};if(t.kind==="transform")return e.transformedThisTurn?{valid:!1,reason:"J\xE1 se transformou neste turno",affectedTiles:[],elevModPct:0,facingTag:"frontal",facingModPct:0,lightBonus:!1,knockbacks:[],triggersBarrel:!1}:{valid:!0,affectedTiles:[o[0]??a],heal:t.heal,shield:t.shield,elevModPct:0,facingTag:"frontal",facingModPct:0,lightBonus:!1,knockbacks:[],triggersBarrel:!1};if(t.kind==="summon"){let w=Ae(r,a.x,a.y,a.layerId),E=Ve(r,a.x,a.y,a.layerId);return{valid:!w&&!E,reason:w||E?"Tile ocupado":void 0,affectedTiles:[a],elevModPct:0,facingTag:"frontal",facingModPct:0,lightBonus:!1,knockbacks:[],triggersBarrel:!1}}return{valid:!0,affectedTiles:[o[0]??a],elevModPct:0,facingTag:"frontal",facingModPct:0,lightBonus:!1,knockbacks:[],triggersBarrel:!1}}var Je={h1:"swordsman",h2:"archer_novice",h3:"acolyte",h4:"thief",h5:"mage"},Ne={swordsman:{id:"swordsman",heroId:"h1",tier:1,name:"Espadachim",shortName:"Espadachim",role:"Recruta \u2022 A\xE7o",emblem:"\u2694",emblemBg:"#1e40af",sprite:"swordsman",portrait:"swordsman",tagline:"Vers\xE1til e corajoso. Espada curta, broquel e golpes de empurr\xE3o.",bonusHp:0,bonusPm:0,bonusSpd:0,bonusJump:0,skills:["estocada","impacto"],passiveId:void 0,ultimateId:void 0,evolvesTo:["knight","templar"],recommendedStats:["str","vit"],statSynergyNote:"FOR eleva ATK/Colis\xE3o; VIT refor\xE7a HP e defesa de linha de frente.",accent:"#60a5fa"},knight:{id:"knight",heroId:"h1",tier:2,name:"Cavaleiro Sagrado",shortName:"Cavaleiro",role:"Guardi\xE3o \u2022 Lan\xE7a & Luz",emblem:"\u{1F6E1}",emblemBg:"#0369a1",sprite:"knight",portrait:"knight",tagline:"Vanguarda m\xF3vel de armadura alada. Alcance, investidas e Ring-Outs precisos.",bonusHp:28,bonusPm:1,bonusSpd:1,bonusJump:0,skills:["lanca_celeste","investida_solar","golpe_alado"],passiveId:"voto_cavaleiro",ultimateId:"egide_aurora",parentClassId:"swordsman",recommendedStats:["str","vit","int"],statSynergyNote:"Golpes h\xEDbridos de Luz usam 70% do maior ATK/MATK.",accent:"#38bdf8"},templar:{id:"templar",heroId:"h1",tier:2,name:"Templ\xE1rio",shortName:"Templ\xE1rio",role:"Paladino \u2022 \xC9gide Solar",emblem:"\u26E8",emblemBg:"#991b1b",sprite:"templar",portrait:"templar",tagline:"Basti\xE3o dourado com escudo-torre. Protege o esquadr\xE3o e consagra o terreno.",bonusHp:46,bonusPm:0,bonusSpd:0,bonusJump:0,skills:["escudo_juizo","consagracao","protecao_real"],passiveId:"egide_divina",ultimateId:"juizo_egide",parentClassId:"swordsman",recommendedStats:["vit","str","int"],statSynergyNote:"VIT maximiza HP/DEF; skills solares usam 70% do maior ATK/MATK.",accent:"#f59e0b"},archer_novice:{id:"archer_novice",heroId:"h2",tier:1,name:"Arqueiro",shortName:"Arqueiro",role:"Recruta \u2022 Arco",emblem:"\u{1F3F9}",emblemBg:"#166534",sprite:"archer-novice",portrait:"archer-novice",tagline:"Atirador \xE1gil com arco de ca\xE7a simples e bom controle de dist\xE2ncia.",bonusHp:0,bonusPm:0,bonusSpd:0,bonusJump:0,skills:["flecha_alta"],passiveId:"olho_altitude",ultimateId:void 0,evolvesTo:["hunter","druid"],recommendedStats:["dex","agi","luk"],statSynergyNote:"DES escala DIST e Cr\xEDtico; se evoluir para Druida, 75% de DIST vira ATK e MATK.",accent:"#4ade80"},hunter:{id:"hunter",heroId:"h2",tier:2,name:"Ca\xE7ador Real",shortName:"Ca\xE7ador",role:"Atirador \u2022 Vento",emblem:"\u{1F3F9}",emblemBg:"#15803d",sprite:"archer",portrait:"archer",tagline:"Mestre da altitude e de disparos perfurantes com grande mobilidade vertical.",bonusHp:18,bonusPm:0,bonusSpd:2,bonusJump:0,skills:["chuva_flechas","tiro_perfurante","marca_cacador"],passiveId:"mira_vento",ultimateId:"tempestade_plumas",parentClassId:"archer_novice",recommendedStats:["dex","agi","luk"],statSynergyNote:"Disparos escalam 100% com DIST (DES) e b\xF4nus de terreno alto.",accent:"#86efac"},druid:{id:"druid",heroId:"h2",tier:2,name:"Druida",shortName:"Druida",role:"Xam\xE3 \u2022 Metamorfose",emblem:"\u{1F43A}",emblemBg:"#065f46",sprite:"druid",portrait:"druid",tagline:"Alterna livremente entre Forma Humana, Lobo Espiritual e Urso Guardi\xE3o!",bonusHp:32,bonusPm:0,bonusSpd:1,bonusJump:0,skills:["forma_lobo","forma_urso","espinhos_juno"],passiveId:"instinto_selvagem",ultimateId:"furia_fauna",parentClassId:"archer_novice",recommendedStats:["dex","int","str"],statSynergyNote:"Sintonia Selvagem: converte 75% de DIST (DES/Arco) em ATK e MATK; Feras usam o maior stat!",accent:"#34d399"},acolyte:{id:"acolyte",heroId:"h3",tier:1,name:"Novi\xE7a",shortName:"Novi\xE7a",role:"Recruta \u2022 F\xE9",emblem:"\u271A",emblemBg:"#0284c7",sprite:"acolyte",portrait:"acolyte",tagline:"Devota de luz simples que sustenta a equipe com curas e ondas sagradas.",bonusHp:0,bonusPm:0,bonusSpd:0,bonusJump:0,skills:["luz_curativa","onda_solar"],passiveId:void 0,ultimateId:void 0,evolvesTo:["priestess","monk"],recommendedStats:["int","vit"],statSynergyNote:"INT amplia curas e Luz; se evoluir para Monge, 75% de MATK converte em ATK.",accent:"#7dd3fc"},priestess:{id:"priestess",heroId:"h3",tier:2,name:"Sacerdotisa",shortName:"Sacerdotisa",role:"Celeste \u2022 Luz",emblem:"\u2726",emblemBg:"#a16207",sprite:"priestess",portrait:"priestess",tagline:"Or\xE1culo de Juno. Cura global, purifica\xE7\xE3o e feixes sagrados contra Harpias.",bonusHp:20,bonusPm:0,bonusSpd:1,bonusJump:0,skills:["julgamento_juno","prece_aurora","chama_sacra"],passiveId:"graca_juno",ultimateId:"halito_sol",parentClassId:"acolyte",recommendedStats:["int","vit","luk"],statSynergyNote:"INT potencializa todas as curas, feixes sagrados e dano elemental.",accent:"#fde047"},monk:{id:"monk",heroId:"h3",tier:2,name:"Monge Sagrado",shortName:"Monge",role:"Punho Sagrado \u2022 Combo",emblem:"\u270A",emblemBg:"#b45309",sprite:"monk",portrait:"monk",tagline:"Artista marcial veloz que atravessa o mapa e arremessa inimigos com palmas de luz.",bonusHp:38,bonusPm:1,bonusSpd:3,bonusJump:0,skills:["punho_vendaval","palma_espiritual","passo_relampago"],passiveId:"punho_zen",ultimateId:"cem_sois",parentClassId:"acolyte",recommendedStats:["str","int","agi"],statSynergyNote:"Ki Devoto: converte 75% de MATK (INT) em ATK; Punhos e Palmas escalam pelo maior stat!",accent:"#fb923c"},thief:{id:"thief",heroId:"h4",tier:1,name:"Gatuno",shortName:"Gatuno",role:"Recruta \u2022 Emboscada",emblem:"\u{1F5E1}",emblemBg:"#0f766e",sprite:"thief",portrait:"thief",tagline:"Batedor \xE1gil com salto alto, esquiva natural e adagas duplas fatais pelas costas.",bonusHp:0,bonusPm:0,bonusSpd:0,bonusJump:0,skills:["golpe_sombra"],passiveId:"instinto_ladino",ultimateId:void 0,evolvesTo:["assassin","corsair"],recommendedStats:["agi","dex","str"],statSynergyNote:"Dual Wield liberado; golpes usam o maior entre ATK/DIST (50% de DIST soma em ATK).",accent:"#2dd4bf"},assassin:{id:"assassin",heroId:"h4",tier:2,name:"Assassino",shortName:"Assassino",role:"Sombra \u2022 Cr\xEDtico & Veneno",emblem:"\u{1F977}",emblemBg:"#581c87",sprite:"assassin",portrait:"assassin",tagline:"Executa alvos isolados com l\xE2minas t\xF3xicas, fuma\xE7a t\xE1tica e b\xF4nus extremo nas costas.",bonusHp:16,bonusPm:1,bonusSpd:2,bonusJump:0,skills:["ataque_duplo","laminas_venenosas","bomba_fumaca"],passiveId:"olho_letal",ultimateId:"execucao_sombria",parentClassId:"thief",recommendedStats:["agi","str","luk"],statSynergyNote:"Skills Adaptativas aproveitam tanto FOR quanto DES + acertos cr\xEDticos pelas costas.",accent:"#c084fc"},corsair:{id:"corsair",heroId:"h4",tier:2,name:"Cors\xE1rio",shortName:"Cors\xE1rio",role:"Duelista \u2022 Arp\xE3o & P\xF3lvora",emblem:"\u2693",emblemBg:"#1e3a8a",sprite:"corsair",portrait:"corsair",tagline:"Usa Arp\xE3o dos C\xE9us para puxar Harpias da borda direto para barris explosivos e abismos!",bonusHp:28,bonusPm:0,bonusSpd:1,bonusJump:0,skills:["arpao_tatico","tiro_pistol","abordagem_audaz"],passiveId:"lei_corsario",ultimateId:"salva_canhao",parentClassId:"thief",recommendedStats:["str","dex","agi"],statSynergyNote:"Combina Pux\xE3o (Arp\xE3o) e Empurr\xE3o com escalamento Adaptativo de ATK/DIST.",accent:"#38bdf8"},mage:{id:"mage",heroId:"h5",tier:1,name:"Mago",shortName:"Mago",role:"Recruta \u2022 Arcano",emblem:"\u{1F52E}",emblemBg:"#3730a3",sprite:"mage",portrait:"mage",tagline:"Conjurador elemental de longo alcance com chamas cont\xEDnuas e rajadas que empurram.",bonusHp:0,bonusPm:0,bonusSpd:0,bonusJump:0,skills:["seta_ignea","escudo_runico"],passiveId:void 0,ultimateId:void 0,evolvesTo:["wizard","alchemist"],recommendedStats:["int","vit","luk"],statSynergyNote:"Todo arsenal escala 100% com INT (MATK) e Dano Elemental.",accent:"#818cf8"},wizard:{id:"wizard",heroId:"h5",tier:2,name:"Arcanista",shortName:"Arcanista",role:"Gr\xE3o-Mago \u2022 Trov\xE3o & Fogo",emblem:"\u26A1",emblemBg:"#4c1d95",sprite:"wizard",portrait:"wizard",tagline:"Devasta forma\xE7\xF5es inteiras com raios anti-a\xE9reos, meteoros e teleporte arcano.",bonusHp:16,bonusPm:0,bonusSpd:2,bonusJump:0,skills:["relampago_cadeia","meteoro_cinza","teleporte_arcano"],passiveId:"coracao_arcano",ultimateId:"cataclismo_juno",parentClassId:"mage",recommendedStats:["int","luk","vit"],statSynergyNote:"INT potencializa dano em \xE1rea, Cr\xEDtico m\xE1gico com SOR e b\xF4nus elemental.",accent:"#a78bfa"},alchemist:{id:"alchemist",heroId:"h5",tier:2,name:"Alquimista",shortName:"Alquimista",role:"Engenheiro \u2022 Barris & Elixires",emblem:"\u2697",emblemBg:"#065f46",sprite:"alchemist",portrait:"alchemist",tagline:"Planta Barris Explosivos no meio da arena para combos letais com toda a equipe!",bonusHp:26,bonusPm:0,bonusSpd:1,bonusJump:0,skills:["barril_alquimico","frasco_corrosivo","elixir_vital"],passiveId:"alquimia_viva",ultimateId:"grande_transmutacao",parentClassId:"mage",recommendedStats:["int","vit","dex"],statSynergyNote:"Frascos e Elixires escalam com MATK (INT); cria barris em qualquer tile vazio.",accent:"#10b981"}};function Fa(r,e){if(e&&Ne[e]&&Ne[e].heroId===r)return Ne[e];let t=Je[r]??"swordsman";return Ne[t]}function ds(r){let e=Ne[Je[r]??"swordsman"],[t,a]=e.evolvesTo;return[Ne[t],Ne[a]]}var _l={common:1,uncommon:1.15,rare:1.3,epic:1.5},Ol={common:0,uncommon:1,rare:1,epic:2},Jt={common:"Comum",uncommon:"Incomum",rare:"Raro",epic:"\xC9pico"},yt={common:"#cbd5e1",uncommon:"#4ade80",rare:"#60a5fa",epic:"#c084fc"},Nl=new Set(["swordsman","knight","hunter","monk","thief","assassin","corsair"]);function ii(r){return Nl.has(r)}var Ct={espada_curta:{id:"espada_curta",name:"Espada Curta de Ferro",icon:"\u2694",kind:"weapon1h",slot:"mainHand",allowedClasses:["swordsman","knight","templar"],desc:"L\xE2mina equilibrada padr\xE3o da guarda de Juno.",price:70,baseStats:{atk:3,def:1}},sabre_vento:{id:"sabre_vento",name:"Sabre dos Ventos",icon:"\u{1F5E1}",kind:"weapon1h",slot:"mainHand",allowedClasses:["swordsman","knight","hunter","monk","thief","corsair"],desc:"Sabre leve e balanceado para combate \xE1gil.",price:115,baseStats:{atk:3,spd:1},specialStats:{evasionPct:2}},adaga_falcao:{id:"adaga_falcao",name:"Adaga do Falc\xE3o",icon:"\u{1F52A}",kind:"weapon1h",slot:"mainHand",allowedClasses:["swordsman","knight","hunter","monk","thief","assassin","corsair"],desc:"L\xE2mina leve para m\xE3o secund\xE1ria e ataques precisos.",price:120,baseStats:{atk:2,rangedAtk:2},specialStats:{critPct:3}},adaga_sombra:{id:"adaga_sombra",name:"Adaga das Sombras",icon:"\u{1F5E1}",kind:"weapon1h",slot:"mainHand",allowedClasses:["thief","assassin","corsair"],desc:"L\xE2mina escura de batedor (+3 ATK, +2 DIST e +2% Cr\xEDtico).",price:90,baseStats:{atk:3,rangedAtk:2},specialStats:{critPct:2}},katar_carmesim:{id:"katar_carmesim",name:"Katar Carmesim",icon:"\u{1F977}",kind:"weapon1h",slot:"mainHand",allowedClasses:["thief","assassin"],desc:"Katar fina de assassinato (+4 ATK, +1 Vel e +3% Cr\xEDtico).",price:165,baseStats:{atk:4,spd:1},specialStats:{critPct:3,backstabBonusPct:5}},orbe_alquimico:{id:"orbe_alquimico",name:"Orbe Arcano",icon:"\u{1F52E}",kind:"weapon1h",slot:"mainHand",allowedClasses:["mage","wizard","alchemist","acolyte","priestess"],desc:"Foco de cristal port\xE1til para empunhar com grim\xF3rio ou escudo.",price:85,baseStats:{matk:3},specialStats:{elemDmgPct:3}},clava_sol:{id:"clava_sol",name:"Ma\xE7a Solar",icon:"\u{1F528}",kind:"weapon1h",slot:"mainHand",allowedClasses:["swordsman","knight","templar","acolyte","priestess","monk"],desc:"Ma\xE7a consagrada (+3 ATK, +3 MATK e +5% vs Voador).",price:140,baseStats:{atk:3,matk:3},specialStats:{vsFlyingBonusPct:5}},cetro_juno:{id:"cetro_juno",name:"Cetro da Alvorada",icon:"\u{1FA84}",kind:"weapon1h",slot:"mainHand",allowedClasses:["acolyte","priestess","druid","mage","wizard","alchemist"],desc:"Cetro devoto simples (+3 MATK e +3% Cura).",price:85,baseStats:{matk:3},specialStats:{healBonusPct:3}},punho_bronze:{id:"punho_bronze",name:"Manopla do Vendaval",icon:"\u{1F94A}",kind:"weapon1h",slot:"mainHand",allowedClasses:["monk","swordsman","knight"],desc:"Manopla marcial refor\xE7ada (+3 ATK e +5% Colis\xE3o).",price:135,baseStats:{atk:3},specialStats:{collisionBonusPct:5}},arco_caca:{id:"arco_caca",name:"Arco de Ca\xE7a",icon:"\u{1F3F9}",kind:"weapon2h",slot:"mainHand",allowedClasses:["archer_novice","hunter","druid"],desc:"Arco leve de madeira nobre para disparos precisos.",price:80,baseStats:{rangedAtk:3},specialStats:{critPct:2}},arco_vento:{id:"arco_vento",name:"Arco Recurvo dos Penhascos",icon:"\u{1F3F9}",kind:"weapon2h",slot:"mainHand",allowedClasses:["archer_novice","hunter"],desc:"Arco longo de precis\xE3o a\xE9rea (+4 DIST e +5% vs Voador).",price:155,baseStats:{rangedAtk:4},specialStats:{critPct:3,vsFlyingBonusPct:5}},lanca_aurora:{id:"lanca_aurora",name:"Lan\xE7a da Aurora",icon:"\u{1F531}",kind:"weapon2h",slot:"mainHand",allowedClasses:["swordsman","knight","templar"],desc:"Lan\xE7a pesada sagrada (+4 ATK, +2 MATK e +5% vs Voador).",price:165,baseStats:{atk:4,matk:2},specialStats:{vsFlyingBonusPct:5}},montante_calcario:{id:"montante_calcario",name:"Montante de Calc\xE1rio",icon:"\u2694",kind:"weapon2h",slot:"mainHand",allowedClasses:["swordsman","knight","templar"],desc:"Espada pesada de duas m\xE3os (+4 ATK, +4 HP e +5% Colis\xE3o).",price:160,baseStats:{atk:4,maxHp:4},specialStats:{collisionBonusPct:5}},cajado_ancestral:{id:"cajado_ancestral",name:"Cajado Ancestral de Juno",icon:"\u2728",kind:"weapon2h",slot:"mainHand",allowedClasses:["acolyte","priestess","druid","mage","wizard","alchemist"],desc:"Cajado sagrado de duas m\xE3os (+4 MATK, +4% Elemental/Cura).",price:170,baseStats:{matk:4},specialStats:{elemDmgPct:4,healBonusPct:4}},cajado_brasas:{id:"cajado_brasas",name:"Cajado das Brasas",icon:"\u{1F525}",kind:"weapon2h",slot:"mainHand",allowedClasses:["mage","wizard","alchemist"],desc:"Cajado de duas m\xE3os infundido com rubi (+4 MATK e +4% Elemental).",price:110,baseStats:{matk:4},specialStats:{elemDmgPct:4}},broquel_recruta:{id:"broquel_recruta",name:"Broquel de Recruta",icon:"\u{1F6E1}",kind:"shield",slot:"offHand",allowedClasses:["swordsman","knight","templar","acolyte","priestess","mage","alchemist","corsair"],desc:"Escudo leve de recruta (+2 DEF).",price:65,baseStats:{def:2}},escudo_calcario:{id:"escudo_calcario",name:"Escudo de Calc\xE1rio",icon:"\u{1F6E1}",kind:"shield",slot:"offHand",allowedClasses:["swordsman","knight","templar","acolyte","priestess","mage","alchemist","corsair"],desc:"Escudo esculpido de calc\xE1rio (+3 DEF e +2 DEFM).",price:110,baseStats:{def:3,mdef:2},specialStats:{collisionDmgRedPct:5}},egide_solar:{id:"egide_solar",name:"\xC9gide Solar",icon:"\u26E8",kind:"shield",slot:"offHand",allowedClasses:["knight","templar"],desc:"Escudo-torre dourado (+3 DEF, +2 DEFM e +4 HP).",price:160,baseStats:{def:3,mdef:2,maxHp:4},specialStats:{collisionBonusPct:5}},brigantina_ferro:{id:"brigantina_ferro",name:"Brigantina de Ferro",icon:"\u{1F9BA}",kind:"armor",slot:"armor",allowedClasses:["swordsman","knight","templar"],desc:"Armadura refor\xE7ada padr\xE3o da infantaria de Juno.",price:75,baseStats:{maxHp:4,def:2}},cota_alvorada:{id:"cota_alvorada",name:"Coura\xE7a da Alvorada",icon:"\u{1F9BA}",kind:"armor",slot:"armor",allowedClasses:["swordsman","knight","templar"],desc:"Placas solares consagradas (+4 HP, +3 DEF e +2 DEFM).",price:145,baseStats:{maxHp:4,def:3,mdef:2}},gibao_explorador:{id:"gibao_explorador",name:"Gib\xE3o do Explorador",icon:"\u{1F9E5}",kind:"armor",slot:"armor",allowedClasses:["archer_novice","hunter","druid","monk","thief","assassin","corsair"],desc:"Couro flex\xEDvel que favorece mobilidade e esquiva.",price:75,baseStats:{maxHp:3,def:1,spd:1},specialStats:{evasionPct:2}},manto_penhasco:{id:"manto_penhasco",name:"Manto dos Ventos",icon:"\u{1F9E3}",kind:"armor",slot:"armor",allowedClasses:["archer_novice","hunter","monk","thief","assassin","corsair"],desc:"Capa leve de batedor (+4 HP, +2 DEF e +5% Terreno Alto).",price:145,baseStats:{maxHp:4,def:2},specialStats:{highGroundBonusPct:5}},tunica_novica:{id:"tunica_novica",name:"T\xFAnica Devota",icon:"\u{1F458}",kind:"armor",slot:"armor",allowedClasses:["acolyte","priestess","druid","monk","mage","wizard","alchemist"],desc:"Veste simples dos templos celestes.",price:75,baseStats:{maxHp:3,mdef:2},specialStats:{healBonusPct:3}},veste_oraculo:{id:"veste_oraculo",name:"Veste do Or\xE1culo Solar",icon:"\u{1F458}",kind:"armor",slot:"armor",allowedClasses:["acolyte","priestess","druid","mage","wizard","alchemist"],desc:"Manto cerimonial (+4 HP, +3 DEFM, +2 MATK e +5% F\xFAria).",price:150,baseStats:{maxHp:4,mdef:3,matk:2},specialStats:{furyGainPct:5}}},ho=new Set(["jump","maxPm","kbBonus","turn1BonusPm","spd"]);function fa(r,e="common"){let t=Ct[r];if(!t)return{};let a=_l[e]??1,n=Ol[e]??0,i={};for(let[o,s]of Object.entries(t.baseStats))typeof s!="number"||s===0||(i[o]=ho.has(o)?s:Math.round(s*a));if(t.specialStats)for(let[o,s]of Object.entries(t.specialStats))typeof s!="number"||s===0||(ho.has(o)?i[o]=(i[o]??0)+s:i[o]=(i[o]??0)+s+n);return i}function st(r,e){if(!r)return null;let t;if(e&&(Array.isArray(e)?t=e.find(n=>n.instanceId===r):"ownedEquipment"in e&&Array.isArray(e.ownedEquipment)?t=e.ownedEquipment.find(n=>n.instanceId===r):t=e[r]),t){let n=Ct[t.defId];return n?{def:n,rarity:t.rarity,owned:t}:null}if(Ct[r])return{def:Ct[r],rarity:"common"};let a=r.split("__");if(a.length>=2&&Ct[a[0]]){let n=a[1],i=n==="uncommon"||n==="rare"||n==="epic"||n==="common"?n:"common";return{def:Ct[a[0]],rarity:i}}return null}function ln(r,e,t){if(!e.allowedClasses.includes(r))return{ok:!1,reason:"Classe incompat\xEDvel com este equipamento."};if(e.kind==="armor")return t&&t!=="armor"?{ok:!1,reason:"Armadura s\xF3 pode ser equipada no slot de Armadura."}:{ok:!0};if(e.kind==="shield")return t&&t!=="offHand"?{ok:!1,reason:"Escudo s\xF3 pode ser equipado na M\xE3o Secund\xE1ria."}:{ok:!0};if(e.kind==="weapon2h")return t&&t!=="mainHand"?{ok:!1,reason:"Arma de duas m\xE3os s\xF3 pode ser equipada na M\xE3o Principal."}:{ok:!0};let a=t??"mainHand";return a==="armor"?{ok:!1,reason:"Arma n\xE3o pode ser equipada no slot de Armadura."}:a==="offHand"&&!ii(r)?{ok:!1,reason:"Esta classe n\xE3o pode empunhar duas armas (Dual Wield)."}:{ok:!0}}var go=["card_harpy_wind","card_harpy_claw","card_harpy_storm","card_stone_sentinel","card_harpy_queen"],We={card_harpy_wind:{id:"card_harpy_wind",name:"Carta Harpia Vento",subtitle:"Asas da Brisa",icon:"\u{1FAB6}",rarity:"uncommon",accent:"#a78bfa",desc:"Infunde leve agilidade a\xE9rea: +1 Vel e +3% Esquiva.",effects:{spd:1,evasionPct:3}},card_harpy_claw:{id:"card_harpy_claw",name:"Carta Harpia Garra",subtitle:"Corte Rasante",icon:"\u{1FA78}",rarity:"uncommon",accent:"#fb923c",desc:"Afia golpes oportunistas: +3 ATK e +2% Cr\xEDtico.",effects:{atk:3,critPct:2}},card_harpy_storm:{id:"card_harpy_storm",name:"Carta Harpia Tempestade",subtitle:"Centelha Celeste",icon:"\u26A1",rarity:"rare",accent:"#38bdf8",desc:"Amplifica artes sagradas e elementais: +3 MATK e +4% Dano Elemental.",effects:{matk:3,elemDmgPct:4}},card_stone_sentinel:{id:"card_stone_sentinel",name:"Carta Sentinela de Calc\xE1rio",subtitle:"Basti\xE3o Antigo",icon:"\u{1FAA8}",rarity:"common",accent:"#94a3b8",desc:"Estabiliza a postura em penhascos: +4 HP e +2 DEF.",effects:{maxHp:4,def:2}},card_harpy_queen:{id:"card_harpy_queen",name:"Carta Harpia Rainha",subtitle:"Coroa do Abismo",icon:"\u{1F451}",rarity:"epic",accent:"#f43f5e",desc:"Rel\xEDquia real (m\xE1x. 1 por her\xF3i): +3 ATK, +3 MATK e +5% dano vs Voador.",effects:{atk:3,matk:3,vsFlyingBonusPct:5}}};function cs(r,e,t){return[{id:"h1",name:"Cavaleiro Sagrado",lvl:1,team:"hero",role:"Guardi\xE3o \u2022 Luz",emblem:"\u{1F6E1}",emblemBg:"#0369a1",sprite:"knight",x:r[0],y:r[1],facing:"E",maxHp:135,maxPa:3,maxPm:3,spd:13,jump:1,flying:!1,skills:["estocada","impacto"],passiveId:void 0,ultimateId:void 0},{id:"h2",name:"Arqueiro Real",lvl:1,team:"hero",role:"Atirador \u2022 Vento",emblem:"\u{1F3F9}",emblemBg:"#15803d",sprite:"archer",x:e[0],y:e[1],facing:"E",maxHp:98,maxPa:3,maxPm:3,spd:16,jump:2,flying:!1,skills:["flecha_alta"],passiveId:"olho_altitude",ultimateId:void 0},{id:"h3",name:"Sacerdotisa",lvl:1,team:"hero",role:"Celeste \u2022 Luz",emblem:"\u271A",emblemBg:"#a16207",sprite:"priestess",x:t[0],y:t[1],facing:"E",maxHp:95,maxPa:3,maxPm:3,spd:14,jump:1,flying:!1,skills:["luz_curativa","onda_solar"],passiveId:void 0,ultimateId:void 0}]}var $e=[{id:"cliff-of-harpies",number:1,name:"Penhasco das Harpias",subtitle:"Cen\xE1rio Ilustrado \u2022 Eleva\xE7\xE3o 3D",theme:"morning",turnLimit:15,gridSize:10,skyBackgroundUrl:"./assets/bg/sky-clouds-juno.jpg",paintedBackdrop:{imageUrl:"./assets/bg/stage1-penhasco-clean.jpg",imageAspect:16/9,originU:.4768,originV:.3178,vxU:.0412,vxV:.0282,vyU:-.0434,vyV:.0318,dzV:-.095,fitMode:"cover",floorScale:1,floorOffsetX:0,floorOffsetY:0,floorOpacity:1,elevOffsets:{},tileHeightOffsets:{},waterfallSpot:{u:.49,v:.91,widthU:.075}},blockedTiles:[],elevMap:[[-1,-1,-1,-1,-1,-1,0,0,-1,-1],[-1,2,2,-1,0,0,0,0,0,-1],[2,2,2,-1,0,0,0,0,0,-1],[2,2,2,-1,0,0,0,0,0,-1],[2,2,2,1,0,0,0,0,-1,-1],[2,2,1,1,0,0,0,0,-1,-1],[-1,-1,1,1,0,0,0,0,-1,-1],[-1,-1,-1,0,0,0,0,-1,-1,-1],[-1,-1,-1,-1,0,0,-1,-1,-1,-1],[-1,-1,-1,-1,-1,0,-1,-1,-1,-1]],waterTiles:[],bridges:[],stairs:[],walls:[],vines:[],waterfallEdges:[],props:{"3,7":"crate","4,7":"barrel","5,7":"crate","7,4":"barrel-explosive"},maxDeploy:3,deployTiles:[{x:2,y:5},{x:2,y:2},{x:4,y:2},{x:1,y:3},{x:1,y:4},{x:3,y:5}],spawns:[...cs([2,5],[2,2],[4,2]),{id:"e1",name:"Harpia Vento",lvl:1,team:"enemy",role:"Voador \u2022 Vento",emblem:"\u{1FAB6}",emblemBg:"#7e22ce",sprite:"harpy-wind",x:6,y:4,facing:"W",maxHp:82,maxPa:2,maxPm:3,spd:12,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e2",name:"Harpia Garra",lvl:2,team:"enemy",role:"Voador \u2022 Fera",emblem:"\u{1FAB6}",emblemBg:"#9a3412",sprite:"harpy-claw",x:7,y:2,facing:"W",maxHp:88,maxPa:2,maxPm:3,spd:15,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e3",name:"Harpia Rainha",lvl:3,team:"enemy",role:"Mini-Boss \u2022 Voador",emblem:"\u{1F451}",emblemBg:"#991b1b",sprite:"harpy-queen",x:8,y:1,facing:"W",maxHp:138,maxPa:2,maxPm:3,spd:10,jump:2,flying:!0,isBoss:!0,skills:["rajada_real","garras"]}]},{id:"broken-wind-bridge",number:2,name:"Ponte dos Ventos",subtitle:"Pontes G\xEAmeas \u2022 C\xE9u Nublado",theme:"breezy",turnLimit:20,gridSize:12,skyBackgroundUrl:"./assets/bg/sky-breezy-juno.jpg",paintedBackdrop:{imageUrl:"./assets/bg/stage2-ponte-clean.jpg",imageAspect:16/9,originU:.528,originV:.042,vxU:.056,vxV:.043,vyU:-.053,vyV:.046,dzV:-.046,fitMode:"cover",floorScale:1,floorOffsetX:0,floorOffsetY:0,floorOpacity:1,elevOffsets:{},tileHeightOffsets:{"5,5":-.012,"5,6":-.018,"5,7":-.01,"2,2":-.022},waterfallSpot:{u:.915,v:.62,widthU:.085}},blockedTiles:[],elevMap:[[-1,-1,2,2,2,-1,-1,-1,-1,-1,-1,-1],[-1,-1,2,2,2,-1,-1,-1,-1,-1,-1,-1],[-1,-1,1,1,1,1,-1,-1,-1,-1,-1,-1],[-1,-1,1,1,1,1,1,-1,-1,-1,-1,-1],[-1,-1,1,1,1,1,1,-1,-1,-1,-1,-1],[-1,-1,0,-1,-1,0,-1,-1,-1,-1,-1,-1],[-1,-1,0,-1,-1,0,-1,-1,-1,-1,-1,-1],[-1,-1,0,-1,-1,0,-1,-1,-1,-1,-1,-1],[-1,-1,0,0,-1,0,-1,-1,-1,-1,-1,-1],[-1,0,0,0,0,0,0,-1,-1,-1,-1,-1],[-1,0,0,0,0,0,0,-1,-1,-1,-1,-1],[-1,-1,0,0,0,0,0,-1,-1,-1,-1,-1]],waterTiles:[],bridges:[{x:2,y:5,axis:"y",style:"wood"},{x:2,y:6,axis:"y",style:"wood"},{x:2,y:7,axis:"y",style:"wood"},{x:5,y:5,axis:"y",style:"stone"},{x:5,y:6,axis:"y",style:"stone"},{x:5,y:7,axis:"y",style:"stone"}],stairs:[],walls:[],vines:[],waterfallEdges:[],props:{"2,4":"barrel-explosive","3,4":"barrel-explosive","5,4":"barrel-explosive","6,4":"barrel","3,9":"crate","4,9":"shrine"},maxDeploy:3,deployTiles:[{x:5,y:9},{x:2,y:10},{x:4,y:10},{x:3,y:10},{x:6,y:10},{x:2,y:9}],spawns:[...cs([5,9],[2,10],[4,10]),{id:"e1",name:"Harpia Vento",lvl:3,team:"enemy",role:"Voador \u2022 Vento",emblem:"\u{1FAB6}",emblemBg:"#7e22ce",sprite:"harpy-wind",x:2,y:3,facing:"S",maxHp:88,maxPa:2,maxPm:4,spd:15,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e2",name:"Harpia Garra",lvl:3,team:"enemy",role:"Voador \u2022 Fera",emblem:"\u{1FAB6}",emblemBg:"#9a3412",sprite:"harpy-claw",x:5,y:3,facing:"S",maxHp:94,maxPa:2,maxPm:4,spd:14,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e3",name:"Harpia Garra",lvl:3,team:"enemy",role:"Voador \u2022 Fera",emblem:"\u{1FAB6}",emblemBg:"#9a3412",sprite:"harpy-claw",x:4,y:3,facing:"S",maxHp:94,maxPa:2,maxPm:4,spd:12,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e4",name:"Harpia Vento",lvl:3,team:"enemy",role:"Voador \u2022 Vento",emblem:"\u{1FAB6}",emblemBg:"#7e22ce",sprite:"harpy-wind",x:6,y:3,facing:"S",maxHp:88,maxPa:2,maxPm:4,spd:11,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e5",name:"Harpia Tempestade",lvl:4,team:"enemy",role:"Elite \u2022 Raio",emblem:"\u26A1",emblemBg:"#1d4ed8",sprite:"harpy-storm",x:3,y:2,facing:"S",maxHp:116,maxPa:2,maxPm:3,spd:17,jump:2,flying:!0,skills:["raio_borrasca","garras"]},{id:"e6",name:"Soberana Tempestade",lvl:5,team:"enemy",role:"Mini-Boss \u2022 Raio",emblem:"\u{1F451}",emblemBg:"#1e3a8a",sprite:"harpy-storm",x:2,y:2,facing:"S",maxHp:146,maxPa:2,maxPm:3,spd:9,jump:2,flying:!0,isBoss:!0,skills:["raio_borrasca","rajada_real"]}]},{id:"shattered-sky-altar",number:3,name:"Altar do C\xE9u Partido",subtitle:"Zigurate Celestial \u2022 P\xF4r do Sol",theme:"sunset",turnLimit:22,gridSize:12,skyBackgroundUrl:"./assets/bg/sky-sunset-juno.jpg",paintedBackdrop:{imageUrl:"./assets/bg/stage3-altar-clean.jpg",imageAspect:16/9,originU:.595,originV:.315,vxU:.048,vxV:.0305,vyU:-.0415,vyV:.0335,dzV:-.072,fitMode:"cover",floorScale:1,floorOffsetX:0,floorOffsetY:0,floorOpacity:1,elevOffsets:{},tileHeightOffsets:{"2,4":-.036,"3,4":-.036,"4,4":-.036,"2,8":-.036,"3,8":-.036,"4,8":-.036},waterfallSpot:{u:.855,v:.72,widthU:.068}},blockedTiles:[{x:3,y:1}],elevMap:[[-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1],[-1,2,2,2,2,2,-1,-1,-1,-1,-1,-1],[-1,2,2,2,2,2,-1,-1,-1,-1,-1,-1],[-1,2,2,2,2,2,-1,-1,-1,-1,-1,-1],[-1,-1,1,1,1,-1,-1,-1,-1,-1,-1,-1],[-1,1,1,1,1,1,-1,-1,-1,-1,-1,-1],[-1,1,1,1,1,1,-1,-1,-1,-1,-1,-1],[-1,1,1,1,1,1,-1,-1,-1,-1,-1,-1],[-1,-1,0,0,0,-1,-1,-1,-1,-1,-1,-1],[-1,0,0,0,0,0,-1,-1,-1,-1,-1,-1],[-1,0,0,0,0,0,-1,-1,-1,-1,-1,-1],[-1,0,0,0,0,0,-1,-1,-1,-1,-1,-1]],waterTiles:[],bridges:[],stairs:[],walls:[],vines:[],waterfallEdges:[],props:{"3,5":"barrel-explosive","3,6":"barrel-explosive","1,6":"barrel-explosive","5,6":"barrel-explosive","2,9":"shrine","4,9":"crate","4,2":"barrel"},maxDeploy:3,deployTiles:[{x:3,y:9},{x:1,y:10},{x:5,y:10},{x:2,y:10},{x:4,y:10},{x:3,y:11}],spawns:[...cs([3,9],[1,10],[5,10]),{id:"e1",name:"Guarda Vento",lvl:4,team:"enemy",role:"Voador \u2022 Vento",emblem:"\u{1FAB6}",emblemBg:"#7e22ce",sprite:"harpy-wind",x:2,y:6,facing:"S",maxHp:96,maxPa:2,maxPm:4,spd:15,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e2",name:"Guarda Garra",lvl:4,team:"enemy",role:"Voador \u2022 Fera",emblem:"\u{1FAB6}",emblemBg:"#9a3412",sprite:"harpy-claw",x:4,y:6,facing:"S",maxHp:102,maxPa:2,maxPm:4,spd:14,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e3",name:"Guarda Tempestade",lvl:5,team:"enemy",role:"Elite \u2022 Raio",emblem:"\u26A1",emblemBg:"#1d4ed8",sprite:"harpy-storm",x:2,y:5,facing:"S",maxHp:118,maxPa:2,maxPm:3,spd:17,jump:2,flying:!0,skills:["raio_borrasca","garras"]},{id:"e4",name:"Guarda Tempestade",lvl:5,team:"enemy",role:"Elite \u2022 Raio",emblem:"\u26A1",emblemBg:"#1d4ed8",sprite:"harpy-storm",x:4,y:5,facing:"S",maxHp:118,maxPa:2,maxPm:3,spd:12,jump:2,flying:!0,skills:["raio_borrasca","garras"]},{id:"e5",name:"Guarda Vento",lvl:4,team:"enemy",role:"Voador \u2022 Vento",emblem:"\u{1FAB6}",emblemBg:"#7e22ce",sprite:"harpy-wind",x:1,y:3,facing:"S",maxHp:96,maxPa:2,maxPm:4,spd:11,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e6",name:"Guarda Garra",lvl:4,team:"enemy",role:"Voador \u2022 Fera",emblem:"\u{1FAB6}",emblemBg:"#9a3412",sprite:"harpy-claw",x:5,y:3,facing:"S",maxHp:102,maxPa:2,maxPm:4,spd:10,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e7",name:"Matriarca Rainha",lvl:6,team:"enemy",role:"BOSS \u2022 Soberana",emblem:"\u{1F451}",emblemBg:"#7f1d1d",sprite:"harpy-queen",x:3,y:2,facing:"S",maxHp:196,maxPa:3,maxPm:4,spd:9,jump:2,flying:!0,isBoss:!0,skills:["rajada_real","raio_borrasca","garras"]}]}];var ha=["str","agi","vit","int","dex","luk"],bo={str:{key:"str",label:"For\xE7a",short:"FOR",desc:"+2 ATK Melee, +1 HP, +1% Colis\xE3o por ponto"},agi:{key:"agi",label:"Agilidade",short:"AGI",desc:"+1.5% Esquiva por ponto, +1 Vel a cada 3 pts"},vit:{key:"vit",label:"Vitalidade",short:"VIT",desc:"+3 HP, +1 DEF por ponto, +1 DEFM a cada 2 pts"},int:{key:"int",label:"Intelig\xEAncia",short:"INT",desc:"+2 MATK, +1 DEFM, +1% Elem e +1% Cura por ponto"},dex:{key:"dex",label:"Destreza",short:"DES",desc:"+2 ATK Dist\xE2ncia, +0.5 ATK/Cr\xEDtico, +Vel a cada 4 pts"},luk:{key:"luk",label:"Sorte",short:"SOR",desc:"+1% Cr\xEDtico, +1% F\xFAria, +0.5% Esquiva, +1 ATK/MATK/Dist a cada 3 pts"}},Fl={h1:{str:9,agi:4,vit:8,int:2,dex:3,luk:2},h2:{str:3,agi:8,vit:3,int:3,dex:9,luk:2},h3:{str:2,agi:4,vit:6,int:9,dex:4,luk:3},h4:{str:6,agi:9,vit:3,int:2,dex:6,luk:6},h5:{str:2,agi:4,vit:4,int:10,dex:4,luk:4}},Va={h1:{maxHp:135,maxPa:3,maxPm:3,spd:13,jump:1},h2:{maxHp:98,maxPa:3,maxPm:3,spd:16,jump:2},h3:{maxHp:95,maxPa:3,maxPm:3,spd:14,jump:1},h4:{maxHp:92,maxPa:3,maxPm:4,spd:17,jump:2},h5:{maxHp:88,maxPa:3,maxPm:3,spd:13,jump:1}};function vt(r){let e=Fl[r];return e?{...e}:{str:5,agi:5,vit:5,int:5,dex:5,luk:5}}function Vl(r){let e=Math.max(0,Math.floor(r.str||0)),t=Math.max(0,Math.floor(r.agi||0)),a=Math.max(0,Math.floor(r.vit||0)),n=Math.max(0,Math.floor(r.int||0)),i=Math.max(0,Math.floor(r.dex||0)),o=Math.max(0,Math.floor(r.luk||0));return{maxHp:a*3+e,atk:e*2+Math.floor(i/2)+Math.floor(o/3),matk:n*2+Math.floor(o/3),rangedAtk:i*2+Math.floor(o/3),def:a,mdef:n+Math.floor(a/2),spd:Math.floor(t/3)+Math.floor(i/4),critPct:o+Math.floor(i/2),evasionPct:Math.floor(t*1.5)+Math.floor(o/2),collisionBonusPct:e,elemDmgPct:n,healBonusPct:n,furyGainPct:o}}function wn(r,e,t=1){let a=n=>t===1?n??0:Math.round((n??0)*t);r.maxHp+=a(e.maxHp),r.atk+=a(e.atk),r.matk+=a(e.matk),r.rangedAtk+=a(e.rangedAtk),r.def+=a(e.def),r.mdef+=a(e.mdef),r.spd+=a(e.spd),r.jump+=a(e.jump),r.maxPm+=a(e.maxPm),r.critPct+=a(e.critPct),r.evasionPct+=a(e.evasionPct),r.collisionBonusPct+=a(e.collisionBonusPct),r.vsFlyingBonusPct+=a(e.vsFlyingBonusPct),r.elemDmgPct+=a(e.elemDmgPct),r.healBonusPct+=a(e.healBonusPct),r.furyGainPct+=a(e.furyGainPct),r.startShield+=a(e.startShield),r.regenPerTurn+=a(e.regenPerTurn),r.kbBonus+=a(e.kbBonus),r.backstabBonusPct+=a(e.backstabBonusPct),r.highGroundBonusPct+=a(e.highGroundBonusPct),r.collisionDmgRedPct+=a(e.collisionDmgRedPct),r.turn1BonusPm+=a(e.turn1BonusPm)}function It(r,e,t,a){let n=Va[r]??{maxHp:110,maxPa:3,maxPm:4,spd:13,jump:1},i=Fa(r,e.classId),o=Math.max(0,(e.level??1)-1)*10,s={maxHp:(t?.maxHp??n.maxHp)+o+(i?.bonusHp??0),atk:0,matk:0,rangedAtk:0,def:0,mdef:0,spd:(t?.spd??n.spd)+(i?.bonusSpd??0),jump:(t?.jump??n.jump)+(i?.bonusJump??0),maxPm:(t?.maxPm??n.maxPm)+(i?.bonusPm??0),critPct:0,evasionPct:0,collisionBonusPct:0,vsFlyingBonusPct:0,elemDmgPct:0,healBonusPct:0,furyGainPct:0,startShield:0,regenPerTurn:0,kbBonus:0,backstabBonusPct:0,highGroundBonusPct:0,collisionDmgRedPct:0,turn1BonusPm:0},l=e.roStats??vt(r);wn(s,Vl(l));let c=st(e.equipped?.mainHand,a),d=st(e.equipped?.offHand,a),p=st(e.equipped?.armor,a),u=c?.def.kind==="weapon1h"&&d?.def.kind==="weapon1h";c&&wn(s,fa(c.def.id,c.rarity),1),d&&wn(s,fa(d.def.id,d.rarity),u?.5:1),p&&wn(s,fa(p.def.id,p.rarity),1);let f=(e.equippedCards??[]).slice(0,3);for(let h of f){if(!h)continue;let g=We[h];g&&wn(s,g.effects,1)}if(i.id==="druid"){let h=Math.round(s.rangedAtk*.75);s.atk+=h,s.matk+=h}else if(i.id==="monk"){let h=Math.round(s.matk*.75);s.atk+=h}else if(i.id==="thief"||i.id==="assassin"||i.id==="corsair"){let h=Math.round(s.rangedAtk*.5);s.atk+=h}return s.maxHp=Math.max(1,s.maxHp),s.maxPm=Math.max(1,s.maxPm),s.spd=Math.max(1,s.spd),s.jump=Math.max(1,s.jump),s.critPct=Math.min(70,Math.max(0,s.critPct)),s.evasionPct=Math.min(45,Math.max(0,s.evasionPct)),s.collisionDmgRedPct=Math.min(80,Math.max(0,s.collisionDmgRedPct)),s}function yo(r,e,t,a,n){let i=vt(r),o=e.roStats??i,s=It(r,e,a,n),l=It(r,{...e,roStats:t},a,n),c={};for(let f of Object.keys(s))c[f]=l[f]-s[f];let d=0,p=!0;for(let f of ha){let h=t[f];(!Number.isFinite(h)||Math.floor(h)!==h||h<i[f])&&(p=!1),d+=(h||0)-(o[f]||0)}let u=(e.statPoints??0)-d;return u<0&&(p=!1),{current:s,next:l,deltas:c,pointsCost:d,remainingPoints:u,valid:p}}var us="cronicas-de-juno-save-v1",za=3,Ze=5,Pt=1,ms=1,xo=5,So=3,zl=150,dn="cliff-of-harpies",ga={h1:"guardian",h2:"tactical",h3:"support",h4:"aggressive",h5:"tactical"},ko=new Set(["aggressive","tactical","guardian","support"]),Gl={h1:{mainHand:"espada_curta__common__h1",offHand:"broquel_recruta__common__h1",armor:"brigantina_ferro__common__h1"},h2:{mainHand:"arco_caca__common__h2",offHand:null,armor:"gibao_explorador__common__h2"},h3:{mainHand:"cetro_juno__common__h3",offHand:null,armor:"tunica_novica__common__h3"},h4:{mainHand:"adaga_sombra__common__h4",offHand:"adaga_falcao__common__h4_off",armor:"gibao_explorador__common__h4"},h5:{mainHand:"cajado_brasas__common__h5",offHand:null,armor:"tunica_novica__common__h5"}};function wo(){return[{instanceId:"espada_curta__common__h1",defId:"espada_curta",rarity:"common"},{instanceId:"broquel_recruta__common__h1",defId:"broquel_recruta",rarity:"common"},{instanceId:"brigantina_ferro__common__h1",defId:"brigantina_ferro",rarity:"common"},{instanceId:"arco_caca__common__h2",defId:"arco_caca",rarity:"common"},{instanceId:"gibao_explorador__common__h2",defId:"gibao_explorador",rarity:"common"},{instanceId:"cetro_juno__common__h3",defId:"cetro_juno",rarity:"common"},{instanceId:"tunica_novica__common__h3",defId:"tunica_novica",rarity:"common"},{instanceId:"adaga_sombra__common__h4",defId:"adaga_sombra",rarity:"common"},{instanceId:"adaga_falcao__common__h4_off",defId:"adaga_falcao",rarity:"common"},{instanceId:"gibao_explorador__common__h4",defId:"gibao_explorador",rarity:"common"},{instanceId:"cajado_brasas__common__h5",defId:"cajado_brasas",rarity:"common"},{instanceId:"tunica_novica__common__h5",defId:"tunica_novica",rarity:"common"},{instanceId:"sabre_vento__uncommon__chest1",defId:"sabre_vento",rarity:"uncommon"},{instanceId:"escudo_calcario__common__chest2",defId:"escudo_calcario",rarity:"common"},{instanceId:"manto_penhasco__uncommon__chest3",defId:"manto_penhasco",rarity:"uncommon"}]}function cn(r){return 100+Math.max(0,r-1)*40}function Ul(r){let e=Kn[r]??{},t=[],a=0;for(let[n,i]of Object.entries(e))if(!(i<1||!ke[n])){if(ke[n].isPassive){if(a>=Pt)continue;a++}if(t.push(n),t.length>=Ze)break}return t}function Ca(){let r={};for(let e of Object.keys(Kn)){let t=Gl[e]??{mainHand:null,offHand:null,armor:null};r[e]={level:1,xp:0,statPoints:xo,roStats:vt(e),skillPoints:2,skills:{...Kn[e]},equippedSkills:Ul(e),equipped:{...t},equippedCards:[null,null,null],aiRole:ga[e]??"tactical",classId:Je[e]}}return{version:1,gold:zl,unlockedStages:[dn],completedStages:[],bestRanks:{},ownedEquipment:wo(),ownedCards:{card_stone_sentinel:1,card_harpy_wind:1},heroes:r}}function To(r,e){let t=r.heroes[e];if(!t)return;let a=t.classId??Je[e];t.equipped||(t.equipped={mainHand:null,offHand:null,armor:null});let n=["mainHand","offHand","armor"];for(let o of n){let s=t.equipped[o];if(!s)continue;let l=st(s,r.ownedEquipment);(!l||!ln(a,l.def,o).ok)&&(t.equipped[o]=null)}st(t.equipped.mainHand,r.ownedEquipment)?.def.kind==="weapon2h"&&(t.equipped.offHand=null)}function Mo(){try{if(typeof localStorage>"u")return Ca();let r=localStorage.getItem(us);if(!r)return Ca();let e=JSON.parse(r);if(!e||e.version!==1||!e.heroes)return Ca();let t=Ca();if(typeof e.gold=="number"&&Number.isFinite(e.gold)&&(t.gold=Math.max(0,Math.floor(e.gold))),Array.isArray(e.ownedEquipment)){let n=e.ownedEquipment.filter(i=>!!(i&&typeof i.instanceId=="string"&&typeof i.defId=="string"&&Ct[i.defId]&&(i.rarity==="common"||i.rarity==="uncommon"||i.rarity==="rare"||i.rarity==="epic")));n.length>0&&(t.ownedEquipment=n.map(i=>({...i})));for(let i of wo())(i.instanceId.endsWith("__h4")||i.instanceId.endsWith("__h4_off")||i.instanceId.endsWith("__h5"))&&!t.ownedEquipment.some(o=>o.instanceId===i.instanceId)&&t.ownedEquipment.push(i)}if(e.ownedCards&&typeof e.ownedCards=="object"){t.ownedCards={};for(let[n,i]of Object.entries(e.ownedCards))We[n]&&typeof i=="number"&&i>0&&(t.ownedCards[n]=Math.floor(i))}for(let n of Object.keys(t.heroes)){let i=e.heroes[n];if(!i)continue;let o=vt(n),s={...o};if(i.roStats&&typeof i.roStats=="object")for(let m of ha){let S=i.roStats[m];typeof S=="number"&&Number.isFinite(S)&&(s[m]=Math.max(o[m],Math.floor(S)))}let l={...t.heroes[n].skills};if(i.skills&&typeof i.skills=="object")for(let[m,S]of Object.entries(i.skills))typeof S=="number"&&(l[m]=Math.max(0,Math.min(za,Math.floor(S))));let c=[],d=0;for(let[m,S]of Object.entries(l))if(!(S<1||!ke[m]||ke[m].isUltimate)){if(ke[m].isPassive){if(d>=Pt)continue;d++}if(c.push(m),c.length>=Ze)break}let p=Array.isArray(i.equippedSkills)?Array.from(new Set(i.equippedSkills.filter(m=>typeof m=="string"&&!!ke[m]&&!ke[m].isUltimate&&(l[m]??0)>=1))):c,u=[],f=0;for(let m of p){if(ke[m]?.isPassive){if(f>=Pt)continue;f++}if(u.push(m),u.length>=Ze)break}let h=i.equipped?{mainHand:typeof i.equipped.mainHand=="string"?i.equipped.mainHand:null,offHand:typeof i.equipped.offHand=="string"?i.equipped.offHand:null,armor:typeof i.equipped.armor=="string"?i.equipped.armor:null}:{...t.heroes[n].equipped},g=Array.isArray(i.equippedCards)?[typeof i.equippedCards[0]=="string"&&We[i.equippedCards[0]]?i.equippedCards[0]:null,typeof i.equippedCards[1]=="string"&&We[i.equippedCards[1]]?i.equippedCards[1]:null,typeof i.equippedCards[2]=="string"&&We[i.equippedCards[2]]?i.equippedCards[2]:null]:[null,null,null];t.heroes[n]={level:Math.max(1,Math.floor(i.level||1)),xp:Math.max(0,Math.floor(i.xp||0)),statPoints:typeof i.statPoints=="number"&&Number.isFinite(i.statPoints)?Math.max(0,Math.floor(i.statPoints)):xo+Math.max(0,Math.floor(i.level||1)-1)*So,roStats:s,skillPoints:Math.max(0,Math.floor(i.skillPoints||0)),skills:l,equippedSkills:u,equipped:h,equippedCards:g,aiRole:i.aiRole&&ko.has(i.aiRole)?i.aiRole:ga[n]??"tactical",classId:i.classId&&Ne[i.classId]?.heroId===n?i.classId:Je[n]},To(t,n)}t.completedStages=Array.isArray(e.completedStages)?[...e.completedStages]:[],t.bestRanks=e.bestRanks&&typeof e.bestRanks=="object"?{...e.bestRanks}:{};let a=new Set([dn]);if(Array.isArray(e.unlockedStages))for(let n of e.unlockedStages)typeof n=="string"&&n.trim()&&a.add(n);for(let n of t.completedStages){a.add(n);let i=$e.findIndex(o=>o.id===n);i>=0&&i+1<$e.length&&a.add($e[i+1].id)}if(t.unlockedStages=Array.from(a),Array.isArray(e.lastDeployment)){let n=e.lastDeployment.filter(i=>!!(i&&typeof i.heroId=="string"&&t.heroes[i.heroId]&&typeof i.x=="number"&&Number.isFinite(i.x)&&typeof i.y=="number"&&Number.isFinite(i.y)));n.length>0&&(t.lastDeployment=n.map(i=>({heroId:i.heroId,x:Math.floor(i.x),y:Math.floor(i.y),...typeof i.layerId=="string"&&i.layerId?{layerId:i.layerId}:{}})))}return t}catch{return Ca()}}function Ke(r){try{if(typeof localStorage>"u")return;localStorage.setItem(us,JSON.stringify(r))}catch{}}function Eo(){try{return typeof localStorage>"u"?!1:!!localStorage.getItem(us)}catch{return!1}}function Co(r,e){r.lastDeployment=e.map(t=>({heroId:t.heroId,x:t.x,y:t.y,...t.layerId?{layerId:t.layerId}:{}})),Ke(r)}function Io(){let r=Ca();return Ke(r),r}function Po(r,e,t){let a=r.heroes[e];return!a||!ko.has(t)?!1:(a.aiRole=t,Ke(r),!0)}function Ro(r,e,t){let a=r.heroes[e];if(!a)return{ok:!1,reason:"Her\xF3i n\xE3o encontrado."};let n=vt(e),i=a.roStats??n,o=0;for(let s of ha){let l=t[s];if(!Number.isFinite(l)||Math.floor(l)!==l)return{ok:!1,reason:"Valor de atributo inv\xE1lido."};if(l<n[s])return{ok:!1,reason:`Atributo ${s.toUpperCase()} n\xE3o pode ficar abaixo do valor base (${n[s]}).`};o+=l-i[s]}return o>a.statPoints?{ok:!1,reason:"Pontos de atributo insuficientes."}:(a.roStats={...t},a.statPoints-=o,Ke(r),{ok:!0})}function Ao(r,e){let t=r.heroes[e];if(!t)return!1;let a=vt(e),n=t.roStats??a,i=0;for(let o of ha)i+=Math.max(0,(n[o]??a[o])-a[o]);return t.roStats={...a},t.statPoints=(t.statPoints??0)+i,Ke(r),!0}function Tn(r,e){for(let[t,a]of Object.entries(r.heroes))if(a.equipped){for(let n of["mainHand","offHand","armor"])if(a.equipped[n]===e)return{heroId:t,slot:n}}return null}function Bo(r,e,t,a){let n=r.heroes[e];if(!n)return{ok:!1,reason:"Her\xF3i n\xE3o encontrado."};let i=r.ownedEquipment?.find(p=>p.instanceId===t);if(!i)return{ok:!1,reason:"Equipamento n\xE3o encontrado no invent\xE1rio."};let o=Ct[i.defId];if(!o)return{ok:!1,reason:"Defini\xE7\xE3o de equipamento inv\xE1lida."};let s=n.classId??Je[e],l=o.kind==="armor"?"armor":o.kind==="shield"?"offHand":o.kind==="weapon2h"?"mainHand":a??"mainHand",c=ln(s,o,a??l);if(!c.ok)return c;n.equipped||(n.equipped={mainHand:null,offHand:null,armor:null});let d=Tn(r,t);return d&&(r.heroes[d.heroId].equipped[d.slot]=null),o.kind==="weapon2h"?(n.equipped.mainHand=t,n.equipped.offHand=null):l==="offHand"?(st(n.equipped.mainHand,r.ownedEquipment)?.def.kind==="weapon2h"&&(n.equipped.mainHand=null),n.equipped.offHand=t):n.equipped[l]=t,Ke(r),{ok:!0}}function Lo(r,e,t){let a=r.heroes[e];return a?(a.equipped||(a.equipped={mainHand:null,offHand:null,armor:null}),a.equipped[t]=null,Ke(r),!0):!1}function Mn(r,e,t){let a=0;for(let[n,i]of Object.entries(r.heroes)){let o=i.equippedCards??[];for(let s=0;s<3;s++)t&&t.heroId===n&&t.slotIndex===s||o[s]===e&&a++}return a}function jo(r,e,t,a,n){let i=r.heroes[e];if(!i)return{ok:!1,reason:"Her\xF3i n\xE3o encontrado."};if(t!==0&&t!==1&&t!==2)return{ok:!1,reason:"Slot de carta inv\xE1lido."};if(!We[a])return{ok:!1,reason:"Carta desconhecida."};i.equippedCards||(i.equippedCards=[null,null,null]);let o=r.ownedCards?.[a]??0;if(o<=0)return{ok:!1,reason:"Carta n\xE3o dispon\xEDvel no invent\xE1rio."};if(We[a].rarity==="epic"&&i.equippedCards.filter((d,p)=>p!==t&&d&&We[d]?.rarity==="epic").length>=ms)return{ok:!1,reason:"Limite de 1 Carta de Boss (\xC9pica) por her\xF3i atingido."};let l=Mn(r,a,{heroId:e,slotIndex:t});if(o>=l+1)return i.equippedCards[t]=a,Ke(r),{ok:!0};if(n?.allowTransfer)for(let[c,d]of Object.entries(r.heroes)){if(c===e||!d.equippedCards)continue;let p=d.equippedCards.indexOf(a);if(p!==-1)return d.equippedCards[p]=null,i.equippedCards[t]=a,Ke(r),{ok:!0}}return{ok:!1,reason:"Todas as c\xF3pias desta carta j\xE1 est\xE3o equipadas."}}function Ho(r,e,t){let a=r.heroes[e];return!a||t!==0&&t!==1&&t!==2?!1:(a.equippedCards||(a.equippedCards=[null,null,null]),a.equippedCards[t]=null,Ke(r),!0)}function Do(r,e){let t=r.heroes[e];if(!t)return[];let a=Je[e]??"swordsman",n=t.classId??a,i=[],o=d=>{d&&ke[d]&&!ke[d].isUltimate&&!i.includes(d)&&i.push(d)},s=[],l=n,c=new Set;for(;l&&Ne[l]&&!c.has(l);)c.add(l),s.unshift(l),l=Ne[l].parentClassId;s.includes(a)||s.unshift(a);for(let d of s){let p=Ne[d];p&&(p.skills.forEach(o),o(p.passiveId))}for(let[d,p]of Object.entries(t.skills??{}))p>=1&&o(d);return i}function $o(r,e,t){let a=r.heroes[e];if(!a)return{ok:!1,reason:"Her\xF3i n\xE3o encontrado."};let n=ke[t];return!n||n.isUltimate?{ok:!1,reason:"Habilidade inv\xE1lida para loadout."}:(a.skills[t]??0)<1?{ok:!1,reason:"Habilidade ainda n\xE3o aprendida."}:(a.equippedSkills||(a.equippedSkills=[]),a.equippedSkills.includes(t)?{ok:!0}:n.isPassive&&a.equippedSkills.filter(o=>ke[o]?.isPassive).length>=Pt?{ok:!1,reason:`Limite m\xE1ximo de ${Pt} habilidade passiva equipada.`}:a.equippedSkills.length>=Ze?{ok:!1,reason:`Limite m\xE1ximo de ${Ze} habilidades equipadas atingido.`}:(a.equippedSkills.push(t),Ke(r),{ok:!0}))}function qo(r,e,t){let a=r.heroes[e];if(!a||!a.equippedSkills)return!1;let n=a.equippedSkills.indexOf(t);return n===-1?!1:(a.equippedSkills.splice(n,1),Ke(r),!0)}function _o(r,e,t){let a=r.heroes[e];if(!a)return{ok:!1,reason:"Her\xF3i n\xE3o encontrado."};let n=Array.from(new Set(t));if(n.length>Ze)return{ok:!1,reason:`M\xE1ximo de ${Ze} habilidades permitidas.`};let i=0;for(let o of n){let s=ke[o];if(!s||s.isUltimate)return{ok:!1,reason:`Habilidade inv\xE1lida: ${o}`};if((a.skills[o]??0)<1)return{ok:!1,reason:`Habilidade n\xE3o desbloqueada: ${s.name}`};if(s.isPassive&&(i++,i>Pt))return{ok:!1,reason:`M\xE1ximo de ${Pt} habilidade passiva equipada.`}}return a.equippedSkills=n,Ke(r),{ok:!0}}function Oo(r,e,t){let a=r.heroes[e];if(!a||a.skillPoints<=0)return!1;let n=a.skills[t]??0;if(n>=za)return!1;a.skills[t]=n+1,a.skillPoints--,a.equippedSkills||(a.equippedSkills=[]);let i=ke[t],o=a.equippedSkills.filter(l=>ke[l]?.isPassive).length,s=!i?.isPassive||o<Pt;return n===0&&i&&!i.isUltimate&&s&&!a.equippedSkills.includes(t)&&a.equippedSkills.length<Ze&&a.equippedSkills.push(t),Ke(r),!0}function No(r,e){let t=r.heroes[e];if(!t)return!1;let a=Ne[t.classId??Je[e]];return!a||a.tier>=2?!1:t.level>=6}function Fo(r,e,t){let a=r.heroes[e],n=Ne[t];if(!a||!n||n.heroId!==e||n.tier!==2||a.level<6)return!1;let o=Ne[a.classId??Je[e]]?.tier===1,s=!n.skills.some(c=>(a.skills[c]??0)>=1)&&(!n.passiveId||(a.skills[n.passiveId]??0)===0);a.classId=t;let l=[];n.skills.forEach((c,d)=>{(a.skills[c]??0)===0&&d<2&&(a.skills[c]=1,l.push(c))}),n.passiveId&&(a.skills[n.passiveId]??0)===0&&(a.skills[n.passiveId]=1,l.unshift(n.passiveId)),o&&s&&(a.skillPoints+=1),a.equippedSkills||(a.equippedSkills=[]);for(let c of l){if(a.equippedSkills.length>=Ze)break;ke[c]?.isPassive&&a.equippedSkills.filter(p=>ke[p]?.isPassive).length>=Pt||a.equippedSkills.includes(c)||a.equippedSkills.push(c)}return To(r,e),Ke(r),!0}function Vo(r,e,t){if(t&&t.nodes.length>0){let a=t.nodes.find(n=>n.stageId===e);if(a)return!!(a.isStart||r.completedStages.includes(e)||Array.isArray(r.unlockedStages)&&r.unlockedStages.includes(e)||t.nodes.some(i=>i.nextIds.includes(e)&&r.completedStages.includes(i.stageId)))}return!!(e===dn||Array.isArray(r.unlockedStages)&&r.unlockedStages.includes(e)||r.completedStages.includes(e))}function zo(r,e,t=$e,a){if(Array.isArray(r.unlockedStages)||(r.unlockedStages=[dn]),r.unlockedStages.includes(dn)||r.unlockedStages.push(dn),r.completedStages.includes(e)||r.completedStages.push(e),r.unlockedStages.includes(e)||r.unlockedStages.push(e),a&&a.nodes.length>0){let i=a.nodes.find(o=>o.stageId===e);if(i){let o=null;for(let s of i.nextIds)o||(o=s),r.unlockedStages.includes(s)||r.unlockedStages.push(s);return o}}let n=t.findIndex(i=>i.id===e);if(n>=0&&n+1<t.length){let i=t[n+1].id;return r.unlockedStages.includes(i)||r.unlockedStages.push(i),i}return null}var vo={B:1,A:2,S:3};function Go(r,e,t){r.bestRanks||(r.bestRanks={});let a=r.bestRanks[e];(!a||vo[t]>vo[a])&&(r.bestRanks[e]=t,Ke(r))}function Uo(r,e){let t=0;for(r.xp+=Math.max(0,Math.round(e));r.xp>=cn(r.level);)r.xp-=cn(r.level),r.level++,r.skillPoints++,r.statPoints=(r.statPoints??0)+So,t++;return{levelsGained:t,newLevel:r.level}}function si(r){let e=r.units.filter(u=>u.team==="hero"),t=Math.max(1,e.length),a=e.filter(u=>u.alive&&!u.falling).length,n=t-a,i=Math.max(1,r.stage.turnLimit),o=i-r.turnNumber,s=100;if(o>=0?s+=Math.min(36,o*6):s+=Math.max(-70,o*14),n===0?s+=25:s-=n*18,s+=r.fallKills*22,s+=r.barrelExplosions*14,s+=r.backstabsCount*10,s+=r.ultimatesUsed*16,s+=Math.min(28,Math.floor(r.collisionDamageTotal/14)*7),r.winner==="enemy"){let u=Math.max(0,Math.round(s-60)),f=Wo(r,a,t,n,i,!0);return{rank:"B",score:u,label:"Reagrupar e Avan\xE7ar",highlights:f}}let l=Math.max(0,Math.round(s)),c,d;l>=165?(c="S",d=l>=200?"Lenda de Juno":"Mestre de Juno"):l>=110?(c="A",d="Estrategista Celeste"):(c="B",d=l>=70?"Vit\xF3ria Honrosa":"Triunfo Resiliente");let p=Wo(r,a,t,n,i,!1);return{rank:c,score:l,label:d,highlights:p}}function Wo(r,e,t,a,n,i){let o=[];r.fallKills>0&&o.push({text:r.fallKills>1?`Ring-Out x${r.fallKills}`:"Ring-Out",priority:100+r.fallKills*5}),!i&&a===0&&e>0&&o.push({text:"Sem Baixas",priority:95}),r.ultimatesUsed>0&&o.push({text:r.ultimatesUsed>1?`F\xFAria de Juno x${r.ultimatesUsed}`:"F\xFAria de Juno",priority:90+r.ultimatesUsed*3}),r.barrelExplosions>0&&o.push({text:r.barrelExplosions>1?`Mestre dos Barris x${r.barrelExplosions}`:"Mestre dos Barris",priority:85+r.barrelExplosions*2}),r.backstabsCount>0&&o.push({text:r.backstabsCount>1?`Emboscada x${r.backstabsCount}`:"Ataque pelas Costas",priority:80+r.backstabsCount*2}),r.collisionDamageTotal>=14&&o.push({text:`Impacto Bruto (${r.collisionDamageTotal})`,priority:75}),!i&&r.turnNumber<=Math.ceil(n*.6)?o.push({text:"Ritmo Rel\xE2mpago",priority:72}):!i&&r.turnNumber<=n&&o.push({text:"No Limite Certo",priority:45}),o.sort((l,c)=>c.priority-l.priority);let s=o.slice(0,3).map(l=>l.text);return s.length<2&&(s.includes(`Turnos: ${r.turnNumber}/${n}`)||s.push(`Turnos: ${r.turnNumber}/${n}`)),s.length<2&&s.push(i?"Esp\xEDrito Indom\xE1vel":`${e}/${t} Her\xF3is de P\xE9`),s}var Ko={"harpy-wind":{goldMin:14,goldMax:22,equipChance:.3,equipPool:[{defId:"sabre_vento",rarityWeights:[{rarity:"common",weight:65},{rarity:"uncommon",weight:35}]},{defId:"gibao_explorador",rarityWeights:[{rarity:"common",weight:65},{rarity:"uncommon",weight:35}]},{defId:"manto_penhasco",rarityWeights:[{rarity:"common",weight:70},{rarity:"uncommon",weight:30}]}],cardId:"card_harpy_wind",cardChance:.25},"harpy-claw":{goldMin:16,goldMax:26,equipChance:.32,equipPool:[{defId:"adaga_falcao",rarityWeights:[{rarity:"common",weight:60},{rarity:"uncommon",weight:35},{rarity:"rare",weight:5}]},{defId:"punho_bronze",rarityWeights:[{rarity:"common",weight:65},{rarity:"uncommon",weight:35}]},{defId:"escudo_calcario",rarityWeights:[{rarity:"common",weight:65},{rarity:"uncommon",weight:35}]}],cardId:"card_harpy_claw",cardChance:.25},"harpy-storm":{goldMin:24,goldMax:38,equipChance:.45,equipPool:[{defId:"arco_vento",rarityWeights:[{rarity:"uncommon",weight:65},{rarity:"rare",weight:35}]},{defId:"veste_oraculo",rarityWeights:[{rarity:"uncommon",weight:65},{rarity:"rare",weight:35}]},{defId:"clava_sol",rarityWeights:[{rarity:"uncommon",weight:65},{rarity:"rare",weight:35}]}],cardId:"card_harpy_storm",cardChance:.3},"harpy-queen":{goldMin:50,goldMax:75,equipChance:.85,equipPool:[{defId:"lanca_aurora",rarityWeights:[{rarity:"uncommon",weight:40},{rarity:"rare",weight:45},{rarity:"epic",weight:15}]},{defId:"cajado_ancestral",rarityWeights:[{rarity:"uncommon",weight:40},{rarity:"rare",weight:45},{rarity:"epic",weight:15}]},{defId:"egide_solar",rarityWeights:[{rarity:"uncommon",weight:40},{rarity:"rare",weight:45},{rarity:"epic",weight:15}]},{defId:"montante_calcario",rarityWeights:[{rarity:"uncommon",weight:45},{rarity:"rare",weight:40},{rarity:"epic",weight:15}]}],cardId:"card_harpy_queen",cardChance:.45},"stone-golem":{goldMin:28,goldMax:44,equipChance:.55,equipPool:[{defId:"montante_calcario",rarityWeights:[{rarity:"uncommon",weight:60},{rarity:"rare",weight:40}]},{defId:"escudo_calcario",rarityWeights:[{rarity:"uncommon",weight:55},{rarity:"rare",weight:45}]},{defId:"brigantina_ferro",rarityWeights:[{rarity:"uncommon",weight:65},{rarity:"rare",weight:35}]}],cardId:"card_stone_sentinel",cardChance:.35},"cloud-mage":{goldMin:26,goldMax:40,equipChance:.5,equipPool:[{defId:"orbe_alquimico",rarityWeights:[{rarity:"uncommon",weight:60},{rarity:"rare",weight:40}]},{defId:"cajado_brasas",rarityWeights:[{rarity:"uncommon",weight:55},{rarity:"rare",weight:45}]},{defId:"veste_oraculo",rarityWeights:[{rarity:"uncommon",weight:60},{rarity:"rare",weight:40}]}],cardId:"card_harpy_storm",cardChance:.3},"shield-warden":{goldMin:24,goldMax:38,equipChance:.48,equipPool:[{defId:"adaga_sombra",rarityWeights:[{rarity:"uncommon",weight:60},{rarity:"rare",weight:40}]},{defId:"katar_carmesim",rarityWeights:[{rarity:"uncommon",weight:55},{rarity:"rare",weight:45}]},{defId:"cota_alvorada",rarityWeights:[{rarity:"uncommon",weight:65},{rarity:"rare",weight:35}]}],cardId:"card_stone_sentinel",cardChance:.3}},Xo={"cliff-of-harpies":{baseGold:60,rankGold:{S:45,A:25,B:10},sentinelCardChance:{S:.65,A:.35,B:0}},"broken-wind-bridge":{baseGold:95,rankGold:{S:60,A:35,B:15},sentinelCardChance:{S:.75,A:.4,B:0}},"shattered-sky-altar":{baseGold:140,rankGold:{S:85,A:45,B:20},sentinelCardChance:{S:.85,A:.5,B:0}},"stage4-cidadela":{baseGold:165,rankGold:{S:100,A:55,B:25},sentinelCardChance:{S:.9,A:.55,B:0}},"stage5-santuario":{baseGold:220,rankGold:{S:130,A:70,B:30},sentinelCardChance:{S:1,A:.65,B:0}}},Yo={baseGold:70,rankGold:{S:45,A:25,B:10},sentinelCardChance:{S:.65,A:.35,B:0}};var Jo=1;function pn(){return{gold:0,equipment:[],cards:[]}}function oi(r){return{gold:r.gold,equipment:r.equipment.map(e=>({...e})),cards:[...r.cards]}}function Zo(r,e,t){let a=new Set((t??[]).map(i=>i.instanceId)),n=`${r}__${e}__${Jo++}`;for(;a.has(n);)n=`${r}__${e}__${Jo++}`;return{instanceId:n,defId:r,rarity:e}}function Wl(r,e){let t=r.reduce((n,i)=>n+Math.max(0,i.weight),0);if(t<=0)return"common";let a=e()*t;for(let n of r)if(a-=Math.max(0,n.weight),a<=0)return n.rarity;return r[r.length-1].rarity}function Qo(r,e,t=Math.random,a=[]){let n=Ko[r];if(!n)return pn();let i=Math.max(0,n.goldMax-n.goldMin),o=n.goldMin+Math.floor(t()*(i+1)),s=[];if(n.equipPool.length>0&&t()<n.equipChance){let c=Math.min(n.equipPool.length-1,Math.floor(t()*n.equipPool.length)),d=n.equipPool[c],p=Wl(d.rarityWeights,t),u=[...e?.ownedEquipment??[],...a];s.push(Zo(d.defId,p,u))}let l=[];return n.cardId&&t()<n.cardChance&&l.push(n.cardId),{gold:o,equipment:s,cards:l}}function er(r,e,t=Math.random){let a=Xo[r]??Yo,n=a.baseGold+(a.rankGold[e]??0),i=[],o=a.sentinelCardChance[e]??0;return o>0&&t()<o&&i.push("card_stone_sentinel"),{gold:n,equipment:[],cards:i}}function fs(r,e){r.gold+=Math.max(0,e.gold||0);for(let t of e.equipment)r.equipment.push({...t});for(let t of e.cards)r.cards.push(t);return r}function tr(r,e){r.gold=(r.gold??0)+Math.max(0,Math.round(e.gold||0)),Array.isArray(r.ownedEquipment)||(r.ownedEquipment=[]),(!r.ownedCards||typeof r.ownedCards!="object")&&(r.ownedCards={});for(let t of e.equipment)r.ownedEquipment.some(a=>a.instanceId===t.instanceId)?r.ownedEquipment.push(Zo(t.defId,t.rarity,r.ownedEquipment)):r.ownedEquipment.push({...t});for(let t of e.cards)r.ownedCards[t]=(r.ownedCards[t]??0)+1}function Kl(r,e,t,a){let n=Va[r]??{maxHp:110,maxPa:3,maxPm:4,spd:13,jump:1},i=Ne[Je[r]??"swordsman"];return{id:r,name:i.name,lvl:1,team:"hero",role:i.role,emblem:i.emblem,emblemBg:i.emblemBg,sprite:i.sprite,x:e,y:t,layerId:a,facing:"E",maxHp:n.maxHp,maxPa:n.maxPa,maxPm:n.maxPm,spd:n.spd,jump:n.jump,flying:!1,skills:[...i.skills],passiveId:i.passiveId,ultimateId:i.ultimateId}}function un(r,e,t,a){r.layers&&r.layers.length>0&&Ie(r);let n=r.spawns;if(Array.isArray(t)&&t.length>0){let s=r.spawns.filter(c=>c.team==="enemy");n=[...t.map(c=>{let d=r.spawns.find(p=>p.id===c.heroId&&p.team==="hero");return d?{...d,x:c.x,y:c.y,layerId:c.layerId}:Kl(c.heroId,c.x,c.y,c.layerId)}),...s]}let i=n.map(s=>{let l=s.team==="hero"?e?.heroes[s.id]:void 0,c=s.team==="hero"&&Je[s.id]?Fa(s.id,l?.classId):null,d=l?.level??s.lvl,p={},u,f,h,g;if(s.team==="hero"&&l){for(let[L,F]of Object.entries(l.skills))p[L]=F;let B=(Array.isArray(l.equippedSkills)?l.equippedSkills:[]).filter(L=>!!ke[L]&&!ke[L].isUltimate&&(p[L]??0)>=1).slice(0,Ze);if(B.length>0)u=B.filter(L=>!ke[L].isPassive),f=B.filter(L=>ke[L].isPassive).slice(0,Pt);else{let L=c?c.skills:s.skills,F=L.filter(J=>(p[J]??0)>=1);F.length===0&&L.length>0?(L.slice(0,2).forEach(J=>{p[J]=1}),u=L.slice(0,2)):u=F,f=c?.passiveId&&(p[c.passiveId]??0)>=1?[c.passiveId]:[]}h=f[0],g=c?.ultimateId,g&&!p[g]&&(p[g]=1)}else{for(let B of s.skills)p[B]=1;s.passiveId&&(p[s.passiveId]=1),u=(c?c.skills:s.skills).filter(B=>(p[B]??0)>=1),h=c?c.passiveId:s.passiveId,f=h?[h]:[],g=c?c.ultimateId:s.ultimateId,g&&!p[g]&&(p[g]=1)}let S=ze(r,s.x,s.y,s.layerId)?.layerId||void 0,y=s.team==="hero"&&l?It(s.id,l,s,e?.ownedEquipment):null,w=y?y.maxHp:s.maxHp+(c?.bonusHp??0),E=y?y.maxPm:s.maxPm+(c?.bonusPm??0),P=y?y.spd:s.spd+(c?.bonusSpd??0),R=y?y.jump:s.jump+(c?.bonusJump??0),T=s.team==="enemy"?s.isBoss?8+d*2:5+d*2:0,v=s.team==="enemy"?s.isBoss?8+d*2:4+d*2:0,A=s.team==="enemy"?s.isBoss?5+d:2+d:0,C=s.team==="enemy"?s.isBoss?4+d:2+d:0;return{id:s.id,name:c?c.name:s.name,lvl:d,xp:l?.xp??0,team:s.team,role:c?c.role:s.role,emblem:c?c.emblem:s.emblem,emblemBg:c?c.emblemBg:s.emblemBg,sprite:c?c.sprite:s.sprite,x:s.x,y:s.y,layerId:S,facing:s.facing,hp:w,maxHp:w,pa:s.maxPa,maxPa:s.maxPa,pm:E,maxPm:E,spd:P,jump:R,flying:s.flying,isBoss:s.isBoss,aiRole:s.team==="hero"?l?.aiRole??ga[s.id]??"tactical":void 0,skills:u,equippedPassives:f,passiveId:h,ultimateId:g,classId:c?.id,druidForm:c?.id==="druid"?"human":void 0,baseSkills:c?.id==="druid"?[...u]:void 0,skillLevels:p,atk:y?.atk??s.atk??T,matk:y?.matk??s.matk??v,rangedAtk:y?.rangedAtk??s.rangedAtk??T,def:y?.def??s.def??A,mdef:y?.mdef??s.mdef??C,critPct:y?.critPct??0,evasionPct:y?.evasionPct??0,collisionBonusPct:y?.collisionBonusPct??0,vsFlyingBonusPct:y?.vsFlyingBonusPct??0,elemDmgPct:y?.elemDmgPct??0,healBonusPct:y?.healBonusPct??0,furyGainPct:y?.furyGainPct??0,startShield:y?.startShield??0,regenPerTurn:y?.regenPerTurn??0,kbBonus:y?.kbBonus??0,kbResist:s.kbResist??0,backstabBonusPct:y?.backstabBonusPct??0,highGroundBonusPct:y?.highGroundBonusPct??0,collisionDmgRedPct:y?.collisionDmgRedPct??0,turn1BonusPm:y?.turn1BonusPm??0,alive:!0,falling:!1,statuses:{burn:0,vulnerable:0,shield:0,bonusPm:0}}}),o=i.slice().sort((s,l)=>l.spd-s.spd||(s.team==="hero"?-1:1)).map(s=>s.id);return{stage:r,gridSize:r.gridSize,elevMap:r.elevMap.map(s=>s.slice()),props:{...r.props},units:i,turnOrder:o,activeIdx:0,turnNumber:1,fallKills:0,collisionDamageTotal:0,barrelExplosions:0,fury:35,ultimatesUsed:0,backstabsCount:0,xpEarnedThisBattle:{},levelsGainedThisBattle:{},undoStack:[],pendingLoot:pn(),lastBattleLoot:void 0,lootApplied:!1,campaignGraph:a,ended:!1,winner:null}}function Qt(r,e,t,a,n){if(e<=0||r.ended)return;let i=n?.furyGainPct??0,o=i>0?Math.round(e*(1+i/100)):Math.round(e),s=r.fury;r.fury=Math.min(100,s+o);let l=r.fury-s;l>0&&t.push({type:"fury",amount:l,total:r.fury,ready:s<100&&r.fury>=100,reason:a})}function Ft(r,e,t,a,n){if(!(!e||e.team!=="hero"||t<=0))if(r.xpEarnedThisBattle[e.id]=(r.xpEarnedThisBattle[e.id]??0)+t,n?.heroes[e.id]){let i=n.heroes[e.id],o=Uo(i,t);e.lvl=o.newLevel,e.xp=i.xp,o.levelsGained>0&&(e.maxHp+=o.levelsGained*10,e.hp=Math.min(e.maxHp,e.hp+o.levelsGained*10),r.levelsGainedThisBattle[e.id]=(r.levelsGainedThisBattle[e.id]??0)+o.levelsGained),Ke(n),a.push({type:"xp",unitId:e.id,amount:t,newLevel:e.lvl,leveledUp:o.levelsGained>0,at:{x:e.x,y:e.y,layerId:e.layerId}})}else a.push({type:"xp",unitId:e.id,amount:t,newLevel:e.lvl,leveledUp:!1,at:{x:e.x,y:e.y,layerId:e.layerId}})}function ar(r,e,t,a,n,i){if(e.team!=="enemy")return;let o=Qo(e.sprite,n,Math.random,r.pendingLoot.equipment);fs(r.pendingLoot,o),t&&t.team==="hero"&&Ft(r,t,i,a,n)}function Ia(r,e,t,a,n,i,o,s){if(!e.alive||e.falling)return!1;let l=Math.max(0,Math.round(t)),c=0;return e.statuses.shield>0&&(c=Math.min(e.statuses.shield,l),e.statuses.shield-=c,l-=c),e.hp=Math.max(0,e.hp-l),n.push({type:"damage",unitId:e.id,amount:l,absorbed:c,at:{x:e.x,y:e.y,layerId:e.layerId},color:a,tag:i}),l>0&&e.team==="hero"&&Qt(r,7,n,"dano",e),e.hp<=0?(e.alive=!1,n.push({type:"death",unitId:e.id,at:{x:e.x,y:e.y,layerId:e.layerId},ringout:!1}),ar(r,e,o,n,s,e.isBoss?68:42),!0):!1}function li(r,e,t){if(r.ended)return r.winner;let a=r.units.some(i=>i.team==="hero"&&i.alive&&!i.falling);if(!r.units.some(i=>i.team==="enemy"&&i.alive&&!i.falling)){r.ended=!0,r.winner="hero";let i=si(r),o=er(r.stage.id,i.rank);fs(r.pendingLoot,o),r.lastBattleLoot=oi(r.pendingLoot),t&&(zo(t,r.stage.id,void 0,r.campaignGraph),Go(t,r.stage.id,i.rank),tr(t,r.pendingLoot),r.lootApplied=!0);for(let s of r.units.filter(l=>l.team==="hero"))Ft(r,s,90,e,t);return t&&Ke(t),e.push({type:"end",winner:"hero"}),"hero"}return a?null:(r.ended=!0,r.winner="enemy",r.lastBattleLoot=pn(),r.lootApplied=!1,e.push({type:"end",winner:"enemy"}),"enemy")}function hs(r,e){let t=[];if(li(r,t,e))return t;for(let o=0;o<r.turnOrder.length;o++){let s=_a(r);if(s&&s.alive&&!s.falling)break;r.activeIdx=(r.activeIdx+1)%r.turnOrder.length,r.activeIdx===0&&r.turnNumber++}let a=_a(r);if(!a||!a.alive)return t;if(a.pa=a.maxPa,a.pm=a.maxPm+a.statuses.bonusPm,a.statuses.bonusPm=0,a.statuses.shield=0,a.transformedThisTurn=!1,r.undoStack=[],t.push({type:"turn-start",unitId:a.id,turnNumber:r.turnNumber}),r.turnNumber===1&&((a.startShield??0)>0&&(a.statuses.shield+=a.startShield,t.push({type:"shield",unitId:a.id,amount:a.startShield,at:{x:a.x,y:a.y,layerId:a.layerId}})),(a.turn1BonusPm??0)>0&&(a.pm+=a.turn1BonusPm,t.push({type:"status",unitId:a.id,status:"pm",label:`+${a.turn1BonusPm} PM`,at:{x:a.x,y:a.y,layerId:a.layerId}}))),(a.regenPerTurn??0)>0&&a.hp<a.maxHp){let o=Math.min(a.regenPerTurn,a.maxHp-a.hp);a.hp+=o,t.push({type:"heal",unitId:a.id,amount:o,at:{x:a.x,y:a.y,layerId:a.layerId}})}for(let{def:o,spec:s}of Ea(a)){let l=!1,c="";if(s.turnStartShield&&(a.statuses.shield+=s.turnStartShield,t.push({type:"shield",unitId:a.id,amount:s.turnStartShield,at:{x:a.x,y:a.y,layerId:a.layerId}}),l=!0,c=`+${s.turnStartShield} Esc`),o.selfCastOnly){if(s.auraHeal&&a.hp<a.maxHp){let d=Math.min(s.auraHeal,a.maxHp-a.hp);a.hp+=d,t.push({type:"heal",unitId:a.id,amount:d,at:{x:a.x,y:a.y,layerId:a.layerId}}),l=!0,c=c||"Regenera\xE7\xE3o"}l&&t.push({type:"passive-trigger",unitId:a.id,name:o.name,label:c||"Regenera\xE7\xE3o",at:{x:a.x,y:a.y,layerId:a.layerId}});continue}if(s.auraHeal||s.auraShield){let d=!1;for(let p of r.units)if(!(!p.alive||p.falling||p.team!==a.team)&&Ue(a.x,a.y,p.x,p.y)<=2){if(s.auraHeal&&p.hp<p.maxHp){let u=Math.min(s.auraHeal,p.maxHp-p.hp);p.hp+=u,t.push({type:"heal",unitId:p.id,amount:u,at:{x:p.x,y:p.y,layerId:p.layerId}}),d=!0}s.auraShield&&(p.statuses.shield+=s.auraShield,t.push({type:"shield",unitId:p.id,amount:s.auraShield,at:{x:p.x,y:p.y,layerId:p.layerId}}),d=!0)}d&&(l=!0,c=c||"B\xEAn\xE7\xE3o")}l&&t.push({type:"passive-trigger",unitId:a.id,name:o.name,label:c,at:{x:a.x,y:a.y,layerId:a.layerId}})}if(a.statuses.burn>0&&(a.statuses.burn--,Ia(r,a,8,"#fb923c",t,"QUEIMADURA",null,e),li(r,t,e)))return t;a.statuses.vulnerable>0&&a.statuses.vulnerable--;let n=it(r,a);if((Ve(r,a.x,a.y,a.layerId)==="shrine"||Oa(r,{x:a.x,y:a.y}).some(o=>{let s=ft(r,o.x,o.y,n?.elev??0,a.layerId);return s?Ve(r,s.x,s.y,s.layerId||void 0)==="shrine":!1}))&&a.alive&&a.hp<a.maxHp){let o=Math.min(12,a.maxHp-a.hp);a.hp+=o,t.push({type:"heal",unitId:a.id,amount:o,at:{x:a.x,y:a.y,layerId:a.layerId}})}return t}function nr(r,e){return r.ended?[]:(r.undoStack=[],r.activeIdx=(r.activeIdx+1)%r.turnOrder.length,r.activeIdx===0&&r.turnNumber++,hs(r,e))}function ir(r,e){let t=[],a=_a(r);if(!a||!a.alive||r.ended)return t;let n=rn(r,a).find(o=>o.x===e.x&&o.y===e.y&&(!e.layerId||o.layerId===e.layerId));if(!n)return t;r.undoStack.push({x:a.x,y:a.y,layerId:a.layerId,pm:a.pm,facing:a.facing});let i=n.path[n.path.length-2]??{x:a.x,y:a.y};return a.facing=os(e.x-i.x,e.y-i.y,a.facing),a.x=n.x,a.y=n.y,a.layerId=n.layerId,a.pm=Math.max(0,a.pm-n.cost),t.push({type:"move",unitId:a.id,path:n.path,facing:a.facing}),t}function sr(r){let e=[],t=_a(r);if(!t||!t.alive||r.ended)return e;let a=r.undoStack.pop();return a&&(t.x=a.x,t.y=a.y,t.layerId=a.layerId,t.pm=a.pm,t.facing=a.facing,e.push({type:"undo",unitId:t.id,to:{x:t.x,y:t.y,layerId:t.layerId},facing:t.facing})),e}function gs(r,e,t,a,n,i,o){let s=Et(r.props,r.stage,e.x,e.y,e.layerId);if(!s||s.prop!=="barrel-explosive"||n.has(s.key))return;n.add(s.key);let l=Ye(r,e.x,e.y,e.layerId),c={x:e.x,y:e.y,layerId:(l?.layerId??e.layerId)||void 0};delete r.props[s.key],r.barrelExplosions++,t.push({type:"barrel-explode",at:{...c}}),t.push({type:"prop-destroy",at:{...c},prop:"barrel-explosive"}),a==="hero"&&Qt(r,15,t,"barril",i),i&&a==="hero"&&Ft(r,i,18,t,o);let d=[c];for(let u of Oa(r,c)){let f=ft(r,u.x,u.y,l?.elev??0,c.layerId);f&&d.push({x:f.x,y:f.y,layerId:f.layerId||void 0})}let p=[];for(let u of d){let f=Et(r.props,r.stage,u.x,u.y,u.layerId);if(f?.prop==="barrel-explosive"&&!n.has(f.key)){gs(r,u,t,a,n,i,o);continue}f&&mo.has(f.prop)&&(delete r.props[f.key],t.push({type:"prop-destroy",at:{...u},prop:f.prop}));let h=Ae(r,u.x,u.y,u.layerId);h&&(Ia(r,h,28,"#fb923c",t,"EXPLOS\xC3O",i,o),h.alive&&(h.statuses.burn=Math.max(h.statuses.burn,2),t.push({type:"status",unitId:h.id,status:"burn",label:"QUEIMANDO",at:{x:h.x,y:h.y,layerId:h.layerId}}),p.push(h)))}for(let u of p)!u.alive||u.falling||u.x===c.x&&u.y===c.y&&(!c.layerId||u.layerId===c.layerId)||ri(r,c,u,1,t,a,n,i,o)}function ri(r,e,t,a,n,i,o=new Set,s,l,c=!1){if(!t.alive||t.falling)return!1;let d=qt(r,e,t,a,s,c),p=$t(e.x,e.y,t.x,t.y),u=c?{x:-p.x,y:-p.y}:p;if(d.outcome==="ringout")return t.x=d.to.x,t.y=d.to.y,t.hp=0,t.falling=!0,t.alive=!1,r.fallKills++,n.push({type:"ringout",unitId:t.id,at:{...d.to}}),n.push({type:"death",unitId:t.id,at:{...d.to},ringout:!0}),i==="hero"&&t.team==="enemy"&&Qt(r,28,n,"ringout",s),ar(r,t,s,n,l,t.isBoss?90:65),!0;if(d.outcome==="barrel-boom"){let h=u,g=d.to.x-h.x,m=d.to.y-h.y,S=ft(r,g,m,d.destElev>=0?d.destElev:0,t.layerId);return(g!==t.x||m!==t.y)&&S&&(t.x=g,t.y=m,t.layerId=S.layerId||void 0),gs(r,d.to,n,i,o,s,l),t.alive&&(Ia(r,t,d.collisionDmg,"#fde047",n,"COLIS\xC3O",s,l),r.collisionDamageTotal+=d.collisionDmg),!1}if(d.outcome==="collision-unit"){let h=u,g=d.to.x-h.x,m=d.to.y-h.y,S=ft(r,g,m,d.destElev>=0?d.destElev:0,t.layerId),y=S?.layerId||void 0;if((g!==t.x||m!==t.y)&&S&&!Ae(r,g,m,y)){let E={x:t.x,y:t.y,layerId:t.layerId};t.x=g,t.y=m,t.layerId=y,n.push({type:"push",unitId:t.id,from:E,to:{x:g,y:m,layerId:y},kind:"slide"})}let w=d.blockerId?ti(r,d.blockerId):null;return n.push({type:"collision",unitId:t.id,blockerId:d.blockerId,amount:d.collisionDmg,at:{...d.to}}),Ia(r,t,d.collisionDmg,"#fde047",n,"COLIS\xC3O",s,l),r.collisionDamageTotal+=d.collisionDmg,w&&w.alive&&(Ia(r,w,d.collisionDmg,"#fde047",n,"COLIS\xC3O",s,l),r.collisionDamageTotal+=d.collisionDmg),s&&i==="hero"&&(Qt(r,12,n,"colisao",s),Ft(r,s,12,n,l)),!1}if(d.outcome==="collision-prop"){let h=u,g=d.to.x-h.x,m=d.to.y-h.y,S=ft(r,g,m,d.destElev>=0?d.destElev:0,t.layerId),y=S?.layerId||void 0;if((g!==t.x||m!==t.y)&&S&&!Ae(r,g,m,y)){let w={x:t.x,y:t.y,layerId:t.layerId};t.x=g,t.y=m,t.layerId=y,n.push({type:"push",unitId:t.id,from:w,to:{x:g,y:m,layerId:y},kind:"slide"})}if(n.push({type:"collision",unitId:t.id,amount:d.collisionDmg,at:{...d.to}}),Ia(r,t,d.collisionDmg,"#fde047",n,"COLIS\xC3O",s,l),r.collisionDamageTotal+=d.collisionDmg,d.propType==="crate"||d.propType==="barrel"){let w=Et(r.props,r.stage,d.to.x,d.to.y,d.to.layerId);w&&(delete r.props[w.key],n.push({type:"prop-destroy",at:{...d.to},prop:d.propType}))}return s&&i==="hero"&&(Qt(r,12,n,"colisao",s),Ft(r,s,12,n,l)),!1}let f={x:t.x,y:t.y,layerId:t.layerId};return t.x=d.to.x,t.y=d.to.y,t.layerId=d.to.layerId,d.outcome==="fall-drop"?(n.push({type:"push",unitId:t.id,from:f,to:{...d.to},kind:"drop"}),Ia(r,t,d.fallDmg,"#fb923c",n,"QUEDA",s,l),s&&i==="hero"&&(Qt(r,12,n,"queda",s),Ft(r,s,12,n,l)),!1):(n.push({type:"push",unitId:t.id,from:f,to:{...d.to},kind:"slide"}),!1)}function or(r,e,t,a,n,i){let o=i?.rng??Math.random,s=[];if(r.ended||!e.alive||e.falling)return s;let c=ma(r,e,t).find(B=>B.x===a.x&&B.y===a.y&&(!a.layerId||B.layerId===a.layerId));if(!c)return s;let d=!!t.isUltimate;if(t.kind==="transform"&&e.transformedThisTurn)return s;if(d){if(r.fury<100)return s;r.fury=0,r.ultimatesUsed++,s.push({type:"fury",amount:-100,total:0,ready:!1,reason:"ultimate"}),s.push({type:"ultimate",casterId:e.id,skillId:t.id,name:t.name,color:t.color})}else{if(e.pa<t.pa)return s;e.pa-=t.pa}let p={x:c.x,y:c.y,layerId:c.layerId},u=it(r,e);if(r.undoStack=[],t.selfCastOnly||(e.facing=os(p.x-e.x,p.y-e.y,e.facing)),s.push({type:"attack",casterId:e.id,skillId:t.id,targetCoord:{...p},color:t.color}),t.kind==="transform"&&t.transformsTo){if(e.transformedThisTurn)return e.pa+=d?0:t.pa,s;e.transformedThisTurn=!0;let B=t.transformsTo;e.baseSkills||(e.baseSkills=[...e.skills]);let L=Math.max(1,t.level||1);if(e.druidForm=B,B==="wolf"?(e.sprite="druid-wolf",e.skills=["mordida_voraz","bote_lobo","forma_urso","forma_humana"],e.skillLevels.mordida_voraz=Math.max(e.skillLevels.mordida_voraz??0,L),e.skillLevels.bote_lobo=Math.max(e.skillLevels.bote_lobo??0,L),e.skillLevels.forma_humana=Math.max(e.skillLevels.forma_humana??0,L),(e.skillLevels.forma_urso??0)===0&&(e.skillLevels.forma_urso=1)):B==="bear"?(e.sprite="druid-bear",e.skills=["patada_sismica","rugido_protetor","forma_lobo","forma_humana"],e.skillLevels.patada_sismica=Math.max(e.skillLevels.patada_sismica??0,L),e.skillLevels.rugido_protetor=Math.max(e.skillLevels.rugido_protetor??0,L),e.skillLevels.forma_humana=Math.max(e.skillLevels.forma_humana??0,L),(e.skillLevels.forma_lobo??0)===0&&(e.skillLevels.forma_lobo=1)):(e.sprite="druid",e.skills=e.baseSkills.length>0?[...e.baseSkills]:["forma_lobo","forma_urso","espinhos_juno","vigor_selvagem"]),s.push({type:"transform",unitId:e.id,form:B,sprite:e.sprite,at:{x:e.x,y:e.y,layerId:e.layerId}}),t.heal){let F=ai(e,t.heal),J=Math.min(F,e.maxHp-e.hp);e.hp=Math.min(e.maxHp,e.hp+F),s.push({type:"heal",unitId:e.id,amount:J||F,at:{x:e.x,y:e.y,layerId:e.layerId}})}return t.cleanseBurn&&e.statuses.burn>0&&(e.statuses.burn=0,s.push({type:"status",unitId:e.id,status:"cleanse",label:"PURIFICADO",at:{x:e.x,y:e.y,layerId:e.layerId}})),t.shield&&(e.statuses.shield+=t.shield,s.push({type:"shield",unitId:e.id,amount:t.shield,at:{x:e.x,y:e.y,layerId:e.layerId}})),t.grantPm&&(e.pm+=t.grantPm,s.push({type:"status",unitId:e.id,status:"pm",label:`+${t.grantPm} PM`,at:{x:e.x,y:e.y,layerId:e.layerId}})),e.team==="hero"&&Qt(r,5,s,"metamorfose",e),Ft(r,e,12,s,n),s}if(t.kind==="summon"&&t.summonProp){let B=Te(p.x,p.y,p.layerId);return r.props[B]=t.summonProp,s.push({type:"status",unitId:e.id,status:"pm",label:t.summonProp==="barrel-explosive"?"BARRIL!":"ROCHA!",at:{...p}}),e.team==="hero"&&Qt(r,5,s,"alquimia",e),Ft(r,e,14,s,n),s}if(t.kind==="leap"){let B=[{x:e.x,y:e.y,layerId:e.layerId},{...p}];return e.x=p.x,e.y=p.y,e.layerId=p.layerId,s.push({type:"move",unitId:e.id,path:B,facing:e.facing}),t.shield&&(e.statuses.shield+=t.shield,s.push({type:"shield",unitId:e.id,amount:t.shield,at:{x:e.x,y:e.y,layerId:e.layerId}})),t.grantPm&&(e.pm+=t.grantPm,s.push({type:"status",unitId:e.id,status:"pm",label:`+${t.grantPm} PM`,at:{x:e.x,y:e.y,layerId:e.layerId}})),Ft(r,e,12,s,n),s}let f={x:e.x,y:e.y,layerId:u?.layerId||void 0};if(t.kind==="dash"){let B=$t(e.x,e.y,p.x,p.y),L=p.x-B.x,F=p.y-B.y;if(L!==e.x||F!==e.y){let V=ft(r,L,F,u?.elev??0,e.layerId)?.layerId||void 0,j=[{x:e.x,y:e.y,layerId:e.layerId},{x:L,y:F,layerId:V}];e.x=L,e.y=F,e.layerId=V,s.push({type:"move",unitId:e.id,path:j,facing:e.facing})}f={x:e.x,y:e.y,layerId:e.layerId}}let h=kn(r,t,p);if(t.kind==="heal"||t.kind==="buff"){let B=!1,L=t.heal?ai(e,t.heal):0;for(let J of h){let V=Ae(r,J.x,J.y,J.layerId);if(!(!V||V.team!==e.team)){if(B=!0,L>0){let j=Math.min(L,V.maxHp-V.hp);V.hp=Math.min(V.maxHp,V.hp+L),s.push({type:"heal",unitId:V.id,amount:j||L,at:{x:V.x,y:V.y,layerId:V.layerId}})}t.cleanseBurn&&V.statuses.burn>0&&(V.statuses.burn=0,s.push({type:"status",unitId:V.id,status:"cleanse",label:"PURIFICADO",at:{x:V.x,y:V.y,layerId:V.layerId}})),t.shield&&(V.statuses.shield+=t.shield,s.push({type:"shield",unitId:V.id,amount:t.shield,at:{x:V.x,y:V.y,layerId:V.layerId}})),t.grantPm&&(V.pm+=t.grantPm,s.push({type:"status",unitId:V.id,status:"pm",label:`+${t.grantPm} PM`,at:{x:V.x,y:V.y,layerId:V.layerId}}))}}B&&(!d&&e.team==="hero"&&Qt(r,6,s,"suporte",e),Ft(r,e,d?28:18,s,n));let F=ua(e,t);if(F>0&&t.aoe==="global"){let J={x:e.x,y:e.y,layerId:e.layerId},V=r.units.filter(j=>j.alive&&!j.falling&&j.team!==e.team&&Ue(e.x,e.y,j.x,j.y)<=2);for(let j of V)!j.alive||j.falling||ri(r,J,j,F,s,e.team,new Set,e,n);li(r,s,n)}return s}let g=new Set,m=[],S=!1,y=0,w=!1;if(t.shield&&!d&&(e.statuses.shield+=t.shield,s.push({type:"shield",unitId:e.id,amount:t.shield,at:{x:e.x,y:e.y,layerId:e.layerId}})),(t.shield||t.grantPm)&&d)for(let B of h){let L=Ae(r,B.x,B.y,B.layerId);L&&L.team===e.team&&(t.shield&&(L.statuses.shield+=t.shield,s.push({type:"shield",unitId:L.id,amount:t.shield,at:{x:L.x,y:L.y,layerId:L.layerId}})),t.grantPm&&L.id===e.id&&(L.pm+=t.grantPm,w=!0,s.push({type:"status",unitId:L.id,status:"pm",label:`+${t.grantPm} PM`,at:{x:L.x,y:L.y,layerId:L.layerId}})))}let E=new Map,P=Ea(e),R=0,T=ua(e,t);for(let B of h){let L=Ae(r,B.x,B.y,B.layerId);if(L&&L.id!==e.id&&L.team!==e.team){let F=!!(t.aoe&&t.aoe!=="single"&&t.element!=="physical");if(!d&&!F&&(L.evasionPct??0)>0&&o()*100<L.evasionPct){s.push({type:"damage",unitId:L.id,amount:0,absorbed:0,at:{x:L.x,y:L.y,layerId:L.layerId},color:"#38bdf8",tag:"ESQUIVA!"});continue}S=!0;let V=Na(r,e,L,t,f),j=[],N=V.dmg;if((e.critPct??0)>0&&o()*100<e.critPct&&(N=Math.round(N*1.5),j.push("CR\xCDTICO!")),V.elevModPct>0){j.push("ALTURA\u2191"),y+=5;for(let{id:U,def:se,spec:le}of P)le.extraElevPct&&E.set(U,{name:se.name,label:"Vantagem!"})}if(V.facingTag==="backstab"){j.push("COSTAS!"),y+=10,r.backstabsCount++,R++;for(let{id:U,def:se,spec:le}of P)le.extraBackstabPct&&E.set(U,{name:se.name,label:"Golpe Letal!"})}else V.facingTag==="flank"&&(j.push("FLANCO"),y+=4);if(V.lightBonus&&j.push("LUZ\u2605"),e.druidForm==="wolf"||e.druidForm==="bear")for(let{id:U,def:se,spec:le}of P)le.beastBonusDmgPct&&E.set(U,{name:se.name,label:"F\xFAria Bestial!"});Ia(r,L,N,t.color,s,j.join(" "),e,n),L.alive&&t.appliesVulnerable&&(L.statuses.vulnerable=Math.max(L.statuses.vulnerable,t.appliesVulnerable),s.push({type:"status",unitId:L.id,status:"vulnerable",label:"VULNER\xC1VEL",at:{x:L.x,y:L.y,layerId:L.layerId}})),L.alive&&t.appliesBurn&&(L.statuses.burn=Math.max(L.statuses.burn,t.appliesBurn),s.push({type:"status",unitId:L.id,status:"burn",label:"QUEIMANDO",at:{x:L.x,y:L.y,layerId:L.layerId}})),L.alive&&(T>0||t.pull&&t.pull>0)&&m.push(L)}}S&&(t.grantPm&&!w&&(e.pm+=t.grantPm,s.push({type:"status",unitId:e.id,status:"pm",label:`+${t.grantPm} PM`,at:{x:e.x,y:e.y,layerId:e.layerId}})),!d&&e.team==="hero"&&Qt(r,9+Math.min(18,y),s,"golpe",e),Ft(r,e,d?32:18,s,n));for(let B of h){let L=Et(r.props,r.stage,B.x,B.y,B.layerId);L&&(L.prop==="barrel-explosive"?gs(r,B,s,e.team,g,e,n):(L.prop==="crate"||L.prop==="barrel")&&(delete r.props[L.key],s.push({type:"prop-destroy",at:{...B},prop:L.prop})))}for(let{name:B,label:L}of E.values())s.push({type:"passive-trigger",unitId:e.id,name:B,label:L,at:{x:e.x,y:e.y,layerId:e.layerId}});for(let B of m)!B.alive||B.falling||(T>0?ri(r,f,B,T,s,e.team,g,e,n,!1):t.pull&&t.pull>0&&ri(r,f,B,t.pull,s,e.team,g,e,n,!0));let v=s.filter(B=>B.type==="ringout").length,A=s.filter(B=>B.type==="barrel-explode").length,C=s.filter(B=>B.type==="collision").length,q={x:p.x,y:p.y,layerId:p.layerId};return v>=2?s.push({type:"combo",label:"RING-OUT DUPLO!",sub:`${v} inimigos arremessados`,color:"#fb7185",at:q}):A>=2?s.push({type:"combo",label:"REA\xC7\xC3O EM CADEIA!",sub:`${A} barris detonados`,color:"#fb923c",at:q}):C>=2?s.push({type:"combo",label:"COMBO DE COLIS\xC3O!",sub:`${C} impactos seguidos`,color:"#fde047",at:q}):R>=1&&(v>=1||C>=1||A>=1)&&s.push({type:"combo",label:"EMBOSCADA PERFEITA!",sub:"Costas + Rea\xE7\xE3o T\xE1tica",color:"#a78bfa",at:q}),li(r,s,n),s}function rr(r,e){let t=ti(r,e);t&&(t.falling=!1)}function lr(r){return r.units.find(e=>e.alive&&!e.falling&&e.team==="enemy"&&e.isBoss)??null}function dr(r,e=6){let t=[];if(r.turnOrder.length===0)return t;let a=r.activeIdx,n=0;for(;t.length<e&&n<r.turnOrder.length*e;){n++;let i=ti(r,r.turnOrder[a]);i&&i.alive&&!i.falling&&t.push(i),a=(a+1)%r.turnOrder.length}return t}var Xl={aggressive:{elevWeight:2,distPull:3.8,allyProximity:0,dmgMult:1.55,killBonus:78,backstabBonus:20,highGroundDmgBonus:12,ringoutBonus:190,barrelBonus:42,healThreshold:.35,healMult:.95,healCritBonus:20,buffHpThreshold:.4,buffScore:16,peelKbBonus:0},tactical:{elevWeight:6.5,distPull:2.2,preferRangeBand:[2,4],allyProximity:1,dmgMult:1.2,killBonus:60,backstabBonus:26,highGroundDmgBonus:22,ringoutBonus:185,barrelBonus:44,healThreshold:.72,healMult:1.5,healCritBonus:35,buffHpThreshold:.65,buffScore:26,peelKbBonus:8},guardian:{elevWeight:2.5,distPull:2.8,allyProximity:4.5,dmgMult:1.05,killBonus:50,backstabBonus:12,highGroundDmgBonus:10,ringoutBonus:165,barrelBonus:26,healThreshold:.7,healMult:1.4,healCritBonus:30,buffHpThreshold:.98,buffScore:58,peelKbBonus:22},support:{elevWeight:4.2,distPull:.4,preferRangeBand:[3,5],allyProximity:3.6,dmgMult:.85,killBonus:40,backstabBonus:10,highGroundDmgBonus:10,ringoutBonus:145,barrelBonus:22,healThreshold:.92,healMult:2.35,healCritBonus:72,buffHpThreshold:.95,buffScore:48,peelKbBonus:14}};function Yl(r,e){let t=it(r,e);return Ve(r,e.x,e.y,e.layerId)==="shrine"?!0:Oa(r,{x:e.x,y:e.y}).some(a=>{let n=ft(r,a.x,a.y,t?.elev??0,e.layerId);return n?Ve(r,n.x,n.y,n.layerId||void 0)==="shrine":!1})}function cr(r,e,t){if(e.length===0)return{count:0,lethalCount:0};let a=new Set,n=new Set,i=[],o=[...e];for(;o.length>0;){let c=o.shift(),d=Et(r.props,r.stage,c.x,c.y,c.layerId);if(!d||d.prop!=="barrel-explosive"||a.has(d.key))continue;a.add(d.key);let p=Ye(r,c.x,c.y,c.layerId),u={x:c.x,y:c.y,layerId:(p?.layerId??c.layerId)||void 0},f=[u];for(let h of Oa(r,u)){let g=ft(r,h.x,h.y,p?.elev??0,u.layerId);g&&f.push({x:g.x,y:g.y,layerId:g.layerId||void 0})}for(let h of f){let g=Te(h.x,h.y,h.layerId);n.has(g)||(n.add(g),i.push(h));let m=Et(r.props,r.stage,h.x,h.y,h.layerId);m?.prop==="barrel-explosive"&&!a.has(m.key)&&o.push(h)}}let s=0,l=0;for(let c of i){let d=Ae(r,c.x,c.y,c.layerId);d&&d.team===t&&(s++,d.hp-d.statuses.shield<=28&&l++)}return{count:s,lethalCount:l}}function pr(r,e,t){let a=r.units.filter(f=>f.team!==e.team&&f.alive&&!f.falling);if(a.length===0)return{};let n=r.units.filter(f=>f.team===e.team&&f.id!==e.id&&f.alive&&!f.falling),i=e.team==="hero"?e.aiRole??"tactical":"aggressive",o=Xl[i],s=[null,...rn(r,e).map(f=>({x:f.x,y:f.y,layerId:f.layerId}))],l=e.skills.map(f=>pa(e,f,t)).filter(f=>f!==null).filter(f=>!f.isPassive&&f.pa<=e.pa&&f.kind!=="leap");if(e.team==="hero"&&r.fury>=100&&e.ultimateId){let f=pa(e,e.ultimateId,t);f&&!f.isPassive&&!l.some(h=>h.id===f.id)&&l.push(f)}let c=l.some(f=>f.kind==="damage"&&!f.isUltimate&&f.maxRange>=3),d=n.some(f=>f.hp<f.maxHp*.65),p=-99999,u={};for(let f of s){let h=e.x,g=e.y,m=e.layerId;f&&(e.x=f.x,e.y=f.y,e.layerId=f.layerId);let S=$a(r,e),y=Math.min(...a.map(T=>Ue(e.x,e.y,T.x,T.y))),w=-y*o.distPull;if(o.preferRangeBand&&(c||i==="support")){let[T,v]=o.preferRangeBand;y<T?w=-(T-y)*5.2:y>v?w=-(y-v)*2.4:w=6}let E=0;if(n.length>0&&o.allyProximity>0){let T=Math.min(...n.map(v=>Ue(e.x,e.y,v.x,v.y)));if(E=T<=2?o.allyProximity*2.2:T<=3?o.allyProximity:0,i==="guardian"&&d){let v=n.filter(C=>C.hp<C.maxHp*.65),A=Math.min(...v.map(C=>Ue(e.x,e.y,C.x,C.y)));E+=Math.max(0,4-A)*3.5}}let P=e.hp<e.maxHp*.85&&Yl(r,e)?8+(1-e.hp/e.maxHp)*14:0,R=S*o.elevWeight+w+E+P;R>p&&(p=R,u=f?{moveTo:f}:{});for(let T of l){let v=ma(r,e,T);for(let A of v){let C=ni(r,e,T,A);if(!C.valid)continue;let q=R;if(T.isUltimate&&T.kind==="heal"&&T.aoe==="global"){let B=[e,...n],L=0,F=0,J=0,V=0;for(let ne of B){let ye=ne.maxHp-ne.hp;ne.hp<ne.maxHp*.85&&L++,ne.hp<ne.maxHp*.55&&F++,T.cleanseBurn&&ne.statuses.burn>0&&J++,V+=Math.min(ye,T.heal??0)}let j=0,N=0,U=[],se=T.kb?a.filter(ne=>Ue(e.x,e.y,ne.x,ne.y)<=2):[];if(T.kb&&se.length>0){let ne={x:e.x,y:e.y,layerId:e.layerId};for(let ye of se){let ue=qt(r,ne,ye,T.kb,e);ue.outcome==="ringout"?(j++,N+=o.ringoutBonus):ue.outcome==="barrel-boom"?U.push(ue.to):ue.outcome==="collision-unit"||ue.outcome==="collision-prop"?N+=26+o.peelKbBonus:ue.outcome==="fall-drop"?N+=28+o.peelKbBonus:ue.outcome==="slide"&&L>0&&(N+=10+o.peelKbBonus)}}let le=cr(r,U,e.team);le.count>0?N-=le.count*125+le.lethalCount*55:U.length>0&&(N+=78*U.length);let he=F>=1||L>=2||J>=1||V>=55,Z=j>=1||se.length>=2&&L>=1;if(!he&&!Z)continue;q+=V*1.45+F*65+J*35+n.length*10+N+45}else if(T.kind==="heal"){let B=Ae(r,A.x,A.y,A.layerId);if(B&&B.team===e.team&&B.hp<B.maxHp*o.healThreshold){let L=B.maxHp-B.hp;q+=Math.min(L,T.heal??0)*o.healMult+(B.hp<B.maxHp*.5?o.healCritBonus:0)}else continue}else if(T.kind==="buff"){let B=C.affectedTiles.some(F=>{let J=Ae(r,F.x,F.y,F.layerId);return J&&J.team===e.team&&J.id!==e.id});if((e.hp<e.maxHp*o.buffHpThreshold||i==="guardian"&&e.statuses.shield<12||i==="support"&&B)&&T.shield)q+=o.buffScore+(B?18:0);else continue}else if(T.kind==="summon")if(T.summonProp==="barrel-explosive"){let B=0,L=0;for(let F of a)Ue(A.x,A.y,F.x,F.y)<=1&&B++;for(let F of[e,...n])Ue(A.x,A.y,F.x,F.y)<=1&&L++;if(B>0&&L===0)q+=36+B*24;else continue}else continue;else{let B=!1,L=0,F=0,J=!1,V=0,j=!1,N=0;for(let le of C.affectedTiles){let he=Ae(r,le.x,le.y,le.layerId);if(he)if(he.team!==e.team){B=!0,L++,he.isBoss&&(J=!0);let Z=T.isUltimate?Na(r,e,he,T).dmg:C.dmg??T.dmg??0;q+=Z*o.dmgMult,Z>=he.hp&&(F++,q+=o.killBonus),C.facingTag==="backstab"&&(q+=o.backstabBonus),C.elevModPct>0&&(q+=o.highGroundDmgBonus),(C.lightBonus||T.isUltimate&&T.bonusVsFlying&&he.flying)&&(q+=14)}else if(T.isUltimate&&T.shield){let Z=he.hp<he.maxHp*.85;he.id===e.id?(q+=Z?18:6,Z&&(j=!0)):(V++,q+=Z?30:16,Z&&(j=!0))}else T.isUltimate||(q-=55)}let U=[];if(C.triggersBarrel)for(let le of C.affectedTiles)Ve(r,le.x,le.y,le.layerId)==="barrel-explosive"&&U.push(le);for(let le of C.knockbacks)le.outcome==="ringout"?(N++,q+=o.ringoutBonus):le.outcome==="barrel-boom"?U.push(le.to):le.outcome==="collision-unit"||le.outcome==="collision-prop"?q+=26+o.peelKbBonus:le.outcome==="fall-drop"?q+=28+o.peelKbBonus:le.outcome==="slide"&&d&&(q+=o.peelKbBonus);let se=cr(r,U,e.team);if(se.count>0)q-=se.count*125+se.lethalCount*55;else{C.triggersBarrel&&(q+=o.barrelBonus);for(let le of C.knockbacks)le.outcome==="barrel-boom"&&(q+=78)}if(!B&&!C.triggersBarrel)continue;if(T.isUltimate){let le=C.triggersBarrel&&se.count===0;if(!(L>=2||N>=1||le||L>=1&&(F>=1||J||a.length===1||V>=2||V>=1&&j)))continue;q+=55+Math.max(0,L-1)*20}}q>p&&(p=q,u={moveTo:f??void 0,skill:T,targetCoord:A})}}e.x=h,e.y=g,e.layerId=m}return u}var di=class{constructor(e,t,a,n,i){k(this,"state");k(this,"save");k(this,"campaignGraph");k(this,"skills");this.skills=t,this.save=a??Ca(),this.campaignGraph=i,this.state=un(e,this.save,n,i)}setCampaignGraph(e){this.campaignGraph=e,this.state.campaignGraph=e}loadStage(e,t){return this.state=un(e,this.save,t,this.campaignGraph),hs(this.state,this.save)}getLastBattleLoot(){return this.state.ended&&this.state.winner==="hero"&&this.state.lastBattleLoot?oi(this.state.lastBattleLoot):pn()}replaceSave(e){this.save=e}getHeroDerivedStats(e){let t=this.save.heroes[e];if(!t)return null;let a=this.state.stage.spawns.find(n=>n.id===e);return It(e,t,a,this.save.ownedEquipment)}previewHeroRoStats(e,t){let a=this.save.heroes[e];if(!a)return null;let n=this.state.stage.spawns.find(i=>i.id===e);return yo(e,a,t,n,this.save.ownedEquipment)}applyHeroRoStats(e,t){return Ro(this.save,e,t)}resetHeroRoStats(e){return Ao(this.save,e)}equipHeroItem(e,t,a){return Bo(this.save,e,t,a)}unequipHeroSlot(e,t){return Lo(this.save,e,t)}equipHeroCard(e,t,a,n=!1){return jo(this.save,e,t,a,{allowTransfer:n})}unequipHeroCard(e,t){return Ho(this.save,e,t)}equipHeroSkill(e,t){return $o(this.save,e,t)}unequipHeroSkill(e,t){return qo(this.save,e,t)}setHeroEquippedSkills(e,t){return _o(this.save,e,t)}getHeroSkillPool(e){return Do(this.save,e)}isStageUnlocked(e){return Vo(this.save,e,this.campaignGraph)}upgradeSkill(e,t){return Oo(this.save,e,t)}canEvolve(e){return No(this.save,e)}getHeroClass(e){return Fa(e,this.save.heroes[e]?.classId)}evolveClass(e,t){let a=Fo(this.save,e,t);if(a){let n=this.state.units.find(s=>s.id===e),i=Fa(e,t),o=this.save.heroes[e];if(n&&o){let s=n.maxHp,l=this.state.stage.spawns.find(f=>f.id===e),c=It(e,o,l,this.save.ownedEquipment),d=(o.equippedSkills??[]).filter(f=>!!ke[f]&&!ke[f].isUltimate&&(o.skills[f]??0)>=1).slice(0,Ze),p=d.filter(f=>!ke[f].isPassive),u=d.filter(f=>ke[f].isPassive);n.classId=i.id,n.name=i.name,n.role=i.role,n.emblem=i.emblem,n.emblemBg=i.emblemBg,n.sprite=i.sprite,n.equippedPassives=u,n.passiveId=u[0],n.ultimateId=i.ultimateId,n.druidForm=i.id==="druid"?"human":void 0,n.baseSkills=i.id==="druid"?[...p]:void 0,n.skillLevels={...o.skills,...i.ultimateId?{[i.ultimateId]:1}:{}},n.skills=p,n.maxHp=c.maxHp,n.hp=Math.min(n.maxHp,n.hp+Math.max(0,n.maxHp-s)),n.maxPm=c.maxPm,n.pm=Math.max(n.pm,n.maxPm),n.spd=c.spd,n.jump=c.jump,n.atk=c.atk,n.matk=c.matk,n.rangedAtk=c.rangedAtk,n.def=c.def,n.mdef=c.mdef,n.critPct=c.critPct,n.evasionPct=c.evasionPct,n.collisionBonusPct=c.collisionBonusPct,n.vsFlyingBonusPct=c.vsFlyingBonusPct,n.elemDmgPct=c.elemDmgPct,n.healBonusPct=c.healBonusPct,n.furyGainPct=c.furyGainPct,n.startShield=c.startShield,n.regenPerTurn=c.regenPerTurn,n.kbBonus=c.kbBonus,n.backstabBonusPct=c.backstabBonusPct,n.highGroundBonusPct=c.highGroundBonusPct,n.collisionDmgRedPct=c.collisionDmgRedPct,n.turn1BonusPm=c.turn1BonusPm}}return a}setFury(e){this.state.fury=Math.max(0,Math.min(100,Math.round(e)))}setAIRole(e,t){let a=Po(this.save,e,t);if(a){let n=this.state.units.find(i=>i.id===e);n&&(n.aiRole=t)}return a}getActive(){return _a(this.state)}getUnitAt(e,t,a){return Ae(this.state,e,t,a)}getElev(e,t,a){return Yt(this.state,e,t,a)}getTerrain(e,t,a){return ei(this.state,e,t,a)}getProp(e,t,a){return Ve(this.state,e,t,a)}getSkillDef(e){return this.skills[e]??null}getActiveSkill(e){let t=this.getActive();return t?pa(t,e,this.skills):null}getActiveUltimate(){let e=this.getActive();return!e||!e.ultimateId?null:pa(e,e.ultimateId,this.skills)}getFury(){return this.state.fury}canCastUltimate(){let e=this.getActive();return!!(e&&e.team==="hero"&&e.ultimateId&&this.state.fury>=100&&!this.state.ended)}getReachableForActive(){let e=this.getActive();return!e||!e.alive||this.state.ended?[]:rn(this.state,e)}getSkillTilesForActive(e){let t=this.getActive();if(!t||this.state.ended)return[];let a=pa(t,e,this.skills);return a?ma(this.state,t,a):[]}preview(e,t){let a=this.getActive();if(!a)return null;let n=pa(a,e,this.skills);return n?ni(this.state,a,n,t):null}canUndoMove(){return this.state.undoStack.length>0&&!this.state.ended}moveActive(e){return ir(this.state,e)}undoMove(){return sr(this.state)}castSkill(e,t){let a=this.getActive();if(!a)return[];let n=pa(a,e,this.skills);return n?or(this.state,a,n,t,this.save):[]}endTurn(){return nr(this.state,this.save)}decideAI(){let e=this.getActive();return!e||!e.alive||this.state.ended?{}:pr(this.state,e,this.skills)}completeFall(e){rr(this.state,e)}getBoss(){return lr(this.state)}getTurnRibbon(e=6){return dr(this.state,e)}getBattleXpSummaries(){return this.state.units.filter(e=>e.team==="hero").map(e=>{let t=this.state.levelsGainedThisBattle[e.id]??0;return{unitId:e.id,name:e.name,sprite:e.sprite,xpGained:this.state.xpEarnedThisBattle[e.id]??0,levelsGained:t,newLevel:this.save.heroes[e.id]?.level??e.lvl,skillPointsEarned:t}})}};function bs(){return typeof window<"u"&&(window.location.protocol==="http:"||window.location.protocol==="https:")}async function En(){if(!bs())return{stages:[],diskAvailable:!1};try{let r=await fetch("/api/stages",{cache:"no-store"});if(r.ok){let e=await r.json();if(Array.isArray(e?.stages))return{stages:e.stages.map(a=>la(JSON.stringify(a)).stage).filter(a=>!!a),diskAvailable:!0}}}catch{}try{let r=await fetch("./assets/stages/index.json",{cache:"no-store"});if(!r.ok)return{stages:[],diskAvailable:!1};let e=await r.json(),t=Array.isArray(e?.files)?e.files:[],a=[];for(let n of t)if(!(!n.fileName||typeof n.fileName!="string")&&!(n.fileName.includes("/")||n.fileName.includes("\\")||n.fileName.includes("..")))try{let i=await fetch(`./assets/stages/${encodeURIComponent(n.fileName)}`,{cache:"no-store"});if(!i.ok)continue;let o=la(await i.text()).stage;o&&a.push(o)}catch{}return{stages:a,diskAvailable:!1}}catch{return{stages:[],diskAvailable:!1}}}async function ur(r){if(bs())try{let t=await fetch("/api/stages/save",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({stage:r})});if(t.ok){let a=await t.json();if(a?.ok)return Da(r),{ok:!0,savedTo:"disk",fileName:a.fileName}}}catch{}let e=Da(r);return e.ok?{ok:!0,savedTo:"local"}:{ok:!1,savedTo:"local",error:e.error}}async function mr(r){if(bs())try{if((await fetch(`/api/stages/${encodeURIComponent(r)}`,{method:"DELETE"})).ok)return{ok:!0,deletedFrom:"disk"}}catch{}return{ok:!0,deletedFrom:"local"}}var ta={"cliff-of-harpies":{mapX:20,mapY:62,flowX:70,flowY:165,region:"Borda Sul \u2022 Manh\xE3",nextIds:["broken-wind-bridge"],isStart:!0},"broken-wind-bridge":{mapX:50,mapY:31,flowX:370,flowY:165,region:"Desfiladeiro \u2022 Vento",nextIds:["shattered-sky-altar"]},"shattered-sky-altar":{mapX:78,mapY:40,flowX:670,flowY:165,region:"Cume Solar \u2022 Ocaso",nextIds:[]}};function ci(r){let e=Math.max(1,Math.floor(r)),t=[[100,"C"],[90,"XC"],[50,"L"],[40,"XL"],[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]],a=e,n="";for(let[i,o]of t)for(;a>=i;)n+=o,a-=i;return n}function ea(r,e,t){return Math.max(e,Math.min(t,r))}function Rt(r){return{version:1,nodes:r.nodes.map(e=>({...e,nextIds:[...e.nextIds]}))}}function _t(r=$e){let e=r.filter(n=>n.number!==99||!!ta[n.id]),t=e.length>0?e:$e;return{version:1,nodes:t.map((n,i)=>{let o=ta[n.id],s=i+1<t.length?t[i+1].id:null;return{stageId:n.id,flowX:o?.flowX??70+i*300,flowY:o?.flowY??165,mapX:o?.mapX??ea(18+i*24,8,92),mapY:o?.mapY??ea(58-i%2*22,12,86),nextIds:o?o.nextIds.filter(l=>t.some(c=>c.id===l)):s?[s]:[],...i===0||o?.isStart?{isStart:!0}:{},...o?.region?{region:o.region}:{}}})}}function Cn(r,e){if(!r||typeof r!="object")return _t(e??$e);let t=r;if(!Array.isArray(t.nodes))return _t(e??$e);let a=e?new Set(e.map(s=>s.id)):null,n=new Set,i=[];for(let s=0;s<t.nodes.length;s++){let l=t.nodes[s];if(!l||typeof l!="object")continue;let c=l,d=typeof c.stageId=="string"?c.stageId.trim():"";if(!d||n.has(d)||a&&!a.has(d))continue;n.add(d);let p=ta[d],u=typeof c.flowX=="number"&&Number.isFinite(c.flowX)?ea(Math.round(c.flowX),16,4e3):p?.flowX??70+i.length*300,f=typeof c.flowY=="number"&&Number.isFinite(c.flowY)?ea(Math.round(c.flowY),16,2400):p?.flowY??165,h=typeof c.mapX=="number"&&Number.isFinite(c.mapX)?ea(Math.round(c.mapX*10)/10,4,96):p?.mapX??50,g=typeof c.mapY=="number"&&Number.isFinite(c.mapY)?ea(Math.round(c.mapY*10)/10,8,90):p?.mapY??50,m=Array.isArray(c.nextIds)?c.nextIds:[],S=[];for(let w of m){if(typeof w!="string")continue;let E=w.trim();!E||E===d||S.includes(E)||S.push(E)}let y=typeof c.region=="string"&&c.region.trim()?c.region.trim():p?.region;i.push({stageId:d,flowX:u,flowY:f,mapX:h,mapY:g,nextIds:S,...c.isStart===!0?{isStart:!0}:{},...y?{region:y}:{}})}let o=new Set(i.map(s=>s.stageId));for(let s of i)s.nextIds=s.nextIds.filter(l=>o.has(l));if(i.length>0&&!i.some(s=>s.isStart)){let s=new Map;for(let c of i)s.set(c.stageId,0);for(let c of i)for(let d of c.nextIds)s.set(d,(s.get(d)??0)+1);let l=i.find(c=>(s.get(c.stageId)??0)===0)??i[0];l.isStart=!0}return{version:1,nodes:i}}function fr(r,e){return r.nodes.filter(t=>t.nextIds.includes(e)).map(t=>t.stageId)}function hr(r,e){let t=r.nodes.find(a=>a.stageId===e);return t?[...t.nextIds]:[]}function ba(r){if(r.nodes.length===0)return[];let e=new Map,t=new Map;for(let s of r.nodes)e.set(s.stageId,s),t.set(s.stageId,0);for(let s of r.nodes)for(let l of s.nextIds)e.has(l)&&t.set(l,(t.get(l)??0)+1);let a=s=>{s.sort((l,c)=>{let d=l.isStart?0:1,p=c.isStart?0:1;return d!==p?d-p:Math.abs(l.flowX-c.flowX)>24?l.flowX-c.flowX:l.flowY-c.flowY})},n=r.nodes.filter(s=>(t.get(s.stageId)??0)===0);a(n);let i=[],o=new Set;for(;n.length>0;){let s=n.shift();if(!o.has(s.stageId)){o.add(s.stageId),i.push(s);for(let l of s.nextIds){let c=e.get(l);if(!c||o.has(l))continue;let d=(t.get(l)??1)-1;t.set(l,d),d<=0&&(n.push(c),a(n))}}}if(i.length<r.nodes.length){let s=r.nodes.filter(l=>!o.has(l.stageId));a(s),i.push(...s)}return i}function gr(r,e){let t=new Map;for(let i of e)t.set(i.id,i);let a=ba(r),n=[];for(let i of a){let o=t.get(i.stageId);if(!o)continue;let s=n.length;n.push({stage:o,node:i,order:s,roman:ci(s+1)})}return n}function In(r,e,t){if(e===t)return!0;let a=new Map(r.nodes.map(o=>[o.stageId,o])),n=[t],i=new Set;for(;n.length>0;){let o=n.pop();if(o===e)return!0;if(i.has(o))continue;i.add(o);let s=a.get(o);if(s)for(let l of s.nextIds)i.has(l)||n.push(l)}return!1}function pi(r,e,t){let a=Rt(r),n=a.nodes.find(o=>o.stageId===e),i=a.nodes.find(o=>o.stageId===t);return!n||!i?{graph:a,ok:!1,reason:"N\xF3 n\xE3o encontrado no fluxograma."}:e===t?{graph:a,ok:!1,reason:"Uma fase n\xE3o pode apontar para si mesma."}:n.nextIds.includes(t)?{graph:a,ok:!0}:In(a,e,t)?{graph:a,ok:!1,reason:"Liga\xE7\xE3o recusada: formaria um ciclo no fluxograma da campanha."}:(n.nextIds.push(t),{graph:a,ok:!0})}function ys(r,e,t){let a=Rt(r),n=a.nodes.find(i=>i.stageId===e);return n&&(n.nextIds=n.nextIds.filter(i=>i!==t)),a}function ui(r,e,t){let a=Rt(r);if(a.nodes.some(g=>g.stageId===e.id))return a;let n=ba(a),i=ta[e.id],o;t?.afterStageId?o=a.nodes.find(g=>g.stageId===t.afterStageId):n.length>0&&(o=[...n].reverse().find(m=>m.nextIds.length===0)??n[n.length-1]);let s=a.nodes.length,l=o?o.nextIds.length*165:0,c=i?.flowX??(o?o.flowX+300:70+s*280),d=i?.flowY??(o?ea(o.flowY+l,60,700):165),p=t?.mapX??i?.mapX??ea(o?o.mapX+16:22+s*18,8,92),u=t?.mapY??i?.mapY??(o?ea(o.mapY+(s%2===0?12:-12),12,86):50),f=t?.asStart??(a.nodes.length===0||!!i?.isStart),h={stageId:e.id,flowX:c,flowY:d,mapX:p,mapY:u,nextIds:[],...f?{isStart:!0}:{},...i?.region?{region:i.region}:{}};return a.nodes.push(h),o&&!t?.asStart&&!In(a,o.stageId,h.stageId)&&o.nextIds.push(h.stageId),a}function mi(r,e){let t=Rt(r);return t.nodes=t.nodes.filter(a=>a.stageId!==e).map(a=>({...a,nextIds:a.nextIds.filter(n=>n!==e)})),t.nodes.length>0&&!t.nodes.some(a=>a.isStart)&&(t.nodes[0].isStart=!0),t}function br(r){let e=Rt(r);if(e.nodes.length===0)return e;let t=ba(e),a=new Map,n=new Map(e.nodes.map(o=>[o.stageId,o]));for(let o of t){a.has(o.stageId)||a.set(o.stageId,0);let s=a.get(o.stageId)??0;for(let l of o.nextIds){let c=a.get(l)??0;s+1>c&&a.set(l,s+1)}}let i=new Map;for(let o of t){let s=a.get(o.stageId)??0,l=i.get(s)??[];l.push(n.get(o.stageId)),i.set(s,l)}for(let[o,s]of i.entries()){let l=(s.length-1)*168,c=Math.max(70,Math.round(230-l/2));s.forEach((d,p)=>{d.flowX=70+o*290,d.flowY=c+p*168})}return e}var vs="cronicas_juno_campaign_graph_v1";function yr(){try{let r=window.localStorage.getItem(vs);if(!r)return null;let e=JSON.parse(r);return!e||!Array.isArray(e.nodes)?null:e}catch{return null}}function vr(r){try{return window.localStorage.setItem(vs,JSON.stringify(r)),!0}catch{return!1}}function xr(){try{window.localStorage.removeItem(vs)}catch{}}async function Sr(r){try{if((await fetch("/api/health",{cache:"no-store"})).ok){let a=await fetch("/api/campaign",{cache:"no-store"});if(a.ok){let i=await a.json();if(i.ok&&i.graph){let o=Cn(i.graph,r);return vr(o),{graph:o,source:"disk",diskWritable:!0}}}let n=yr();return n?{graph:Cn(n,r),source:"local",diskWritable:!0}:{graph:_t(r),source:"default",diskWritable:!0}}}catch{}if(typeof window<"u"&&window.location.protocol!=="file:")try{let t=await fetch("./assets/stages/campaign.json",{cache:"no-store"});if(t.ok){let a=await t.json();if(a&&Array.isArray(a.nodes))return{graph:Cn(a,r),source:"disk",diskWritable:!1}}}catch{}let e=yr();return e?{graph:Cn(e,r),source:"local",diskWritable:!1}:{graph:_t(r),source:"default",diskWritable:!1}}async function kr(r){let e=vr(r);try{let t=await fetch("/api/campaign/save",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({graph:r})}),a=await t.json();return t.ok&&a.ok?{ok:!0,savedToDisk:!0,savedToLocal:e,path:a.path??"assets/stages/campaign.json"}:{ok:e,savedToDisk:!1,savedToLocal:e,error:a.error??`HTTP ${t.status}`}}catch{return{ok:e,savedToDisk:!1,savedToLocal:e,error:"Servidor local n\xE3o ativo (npm run dev). Fluxo salvo no navegador."}}}var wr={"cliff-of-harpies":{chapter:"Cap\xEDtulo I",title:"Penhasco das Harpias",objective:"Derrote a Harpia Rainha e sua revoada",lines:[{speaker:"Espadachim",role:"Recruta \u2022 A\xE7o",sprite:"swordsman",side:"left",text:"O vento do abismo corta fundo... Mantenham o broquel firme e empurrem as harpias para a borda!"},{speaker:"Arqueiro",role:"Recruta \u2022 Arco",sprite:"archer-novice",side:"left",text:"J\xE1 tomei o plat\xF4 elevado. De l\xE1 de cima, nenhuma asa escapa da minha mira."},{speaker:"Novi\xE7a",role:"Recruta \u2022 F\xE9",sprite:"acolyte",side:"left",text:"A luz de Juno brilha sobre o penhasco. Aqueles barris no flanco podem decidir o combate."},{speaker:"Harpia Rainha",role:"Mini-Boss \u2022 Voador",sprite:"harpy-queen",side:"right",text:"Invasores tolos! O c\xE9u pertence \xE0 minha coroa \u2014 hoje seus passos acabam no abismo!"}]},"broken-wind-bridge":{chapter:"Cap\xEDtulo II",title:"Ponte dos Ventos",objective:"Atravesse as pontes e ven\xE7a a Soberana Tempestade",lines:[{speaker:"Arqueiro Real",role:"Atirador \u2022 Vento",sprite:"archer",side:"left",text:"Tr\xEAs pontes estreitas sobre o vazio... Um tiro bem dado e elas despencam antes de reagir."},{speaker:"Cavaleiro Sagrado",role:"Guardi\xE3o \u2022 Luz",sprite:"knight",side:"left",text:"Aten\xE7\xE3o aos barris nas cabeceiras! O estrondo pode varrer toda a vanguarda inimiga."},{speaker:"Sacerdotisa",role:"Celeste \u2022 Luz",sprite:"priestess",side:"left",text:"Ou\xE7o trov\xF5es entre as nuvens. A Soberana Tempestade vigia cada passo do outro lado."},{speaker:"Soberana Tempestade",role:"Mini-Boss \u2022 Raio",sprite:"harpy-storm",side:"right",text:"Atravessam meus c\xE9us de p\xE9s presos \xE0 terra? Venham \u2014 o raio e o abismo os aguardam!"}]},"shattered-sky-altar":{chapter:"Cap\xEDtulo III",title:"Altar do C\xE9u Partido",objective:"Conquiste o zigurate e derrote a Matriarca Rainha",lines:[{speaker:"Sacerdotisa",role:"Celeste \u2022 Luz",sprite:"priestess",side:"left",text:"O crep\xFAsculo arde sobre o Altar de Juno... \xC9 aqui que a tirania das asas termina."},{speaker:"Cavaleiro Sagrado",role:"Guardi\xE3o \u2022 Luz",sprite:"knight",side:"left",text:"Tomemos as escadarias degrau por degrau. Nenhuma rajada vai quebrar a nossa forma\xE7\xE3o."},{speaker:"Arqueiro Real",role:"Atirador \u2022 Vento",sprite:"archer",side:"left",text:"Barris nas encostas e quedas nos flancos. Um disparo preciso no topo muda o destino de Juno."},{speaker:"Matriarca Rainha",role:"BOSS \u2022 Soberana",sprite:"harpy-queen",side:"right",text:"Ousaram escalar o trono do c\xE9u partido? Curvem-se \xE0 borrasca final \u2014 ou despenquem para sempre!"}]},"stage4-cidadela":{chapter:"Cap\xEDtulo IV",title:"Cidadela das Nuvens",objective:"Rompa a muralha de pedra e derrote o Arquimago das Nuvens",lines:[{speaker:"Cavaleiro Sagrado",role:"Guardi\xE3o \u2022 Luz",sprite:"knight",side:"left",text:"Os antigos guardi\xF5es de calc\xE1rio acordaram! Golens e Sentinelas bloqueiam a escadaria principal."},{speaker:"Arqueiro Real",role:"Atirador \u2022 Vento",sprite:"archer",side:"left",text:"Cuidado com os raios vindos do terra\xE7o superior \u2014 aquele Arquimago domina todo o p\xE1tio."},{speaker:"Guardi\xE3o de Pedra",role:"Vanguarda \u2022 Rocha",sprite:"stone-golem",side:"right",text:"NENHUM PASSO AL\xC9M DO P\xD3RTICO. A CIDADELA PERMANECE SELADA."}]},"stage5-santuario":{chapter:"Cap\xEDtulo V",title:"Santu\xE1rio do Crep\xFAsculo",objective:"Alcance o disco solar e derrote o Senhor da Alvorada Eterna",lines:[{speaker:"Sacerdotisa",role:"Celeste \u2022 Luz",sprite:"priestess",side:"left",text:"O cora\xE7\xE3o dourado de Juno pulsa sobre o precip\xEDcio... Tudo o que lutamos nos trouxe at\xE9 aqui."},{speaker:"Cavaleiro Sagrado",role:"Guardi\xE3o \u2022 Luz",sprite:"knight",side:"left",text:"Forma\xE7\xE3o fechada! Usem as cascatas e o disco solar para quebrar a guarda inimiga!"},{speaker:"Soberano do Crep\xFAsculo",role:"BOSS \u2022 \xDAltimo Guardi\xE3o",sprite:"cloud-mage",side:"right",text:"Voc\xEAs atravessaram tempestades e muralhas. Provem agora que s\xE3o dignos da coroa celeste!"}]}},Tr={egide_aurora:{title:"\xC9gide da Aurora",quote:"Pela luz de Juno, nenhum mal cruzar\xE1 meu escudo!",accent:"#fde047"},tempestade_plumas:{title:"Tempestade de Plumas",quote:"O c\xE9u responde ao arco \u2014 caiam com o vendaval!",accent:"#6ee7b7"},halito_sol:{title:"H\xE1lito do Sol",quote:"Que a alvorada cure as feridas e varra as sombras!",accent:"#fef08a"},juizo_egide:{title:"Ju\xEDzo da \xC9gide",quote:"Muralha sagrada de Juno \u2014 que a luz proteja cada aliado!",accent:"#f59e0b"},furia_fauna:{title:"F\xFAria da Fauna",quote:"Esp\xEDritos da mata, atendam ao chamado da floresta!",accent:"#34d399"},cem_sois:{title:"F\xFAria dos Cem S\xF3is",quote:"Um cent\xE9simo golpe pela alvorada \u2014 sintam a palma celeste!",accent:"#fb923c"},execucao_sombria:{title:"Dan\xE7a das Sombras",quote:"Um piscar de olhos \u2014 e a l\xE2mina j\xE1 selou o destino!",accent:"#c084fc"},salva_canhao:{title:"Rajada de Canh\xF5es",quote:"Fogo nos pavios! Que a tempestade de p\xF3lvora varra os c\xE9us!",accent:"#fb923c"},cataclismo_juno:{title:"Ju\xEDzo dos C\xE9us",quote:"Trov\xE3o e brasa obedecem \xE0 minha vontade \u2014 caiam perante Juno!",accent:"#a78bfa"},grande_transmutacao:{title:"Grande Transmuta\xE7\xE3o",quote:"Rea\xE7\xE3o completa! O ouro da alquimia ilumina o campo de batalha!",accent:"#10b981"}};function fi(r,e,t){return Math.max(e,Math.min(t,r))}var hi=class{constructor(){k(this,"ctx",null);k(this,"dryBus",null);k(this,"echoSend",null);k(this,"masterGain",null);k(this,"noiseBuffer",null);k(this,"canPan",!1);k(this,"muted",!1);k(this,"volume",.85)}setVolume(e){if(this.volume=fi(e,0,1),!this.ctx||!this.masterGain||this.ctx.state==="closed")return;let t=this.ctx.currentTime;this.masterGain.gain.cancelScheduledValues(t),this.masterGain.gain.setValueAtTime(Math.max(1e-4,this.masterGain.gain.value),t),this.masterGain.gain.linearRampToValueAtTime(this.volume,t+.05)}getVolume(){return this.volume}unlock(){try{if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.buildBusGraph(this.ctx)}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}catch{}}buildBusGraph(e){this.canPan=typeof e.createStereoPanner=="function";let t=e.currentTime,a=e.createDynamicsCompressor();a.threshold.setValueAtTime(-12,t),a.knee.setValueAtTime(18,t),a.ratio.setValueAtTime(5,t),a.attack.setValueAtTime(.005,t),a.release.setValueAtTime(.18,t);let n=e.createGain();n.gain.setValueAtTime(this.volume,t);let i=e.createGain();i.gain.setValueAtTime(1,t);let o=e.createGain();o.gain.setValueAtTime(.65,t);let s=e.createDelay(.5);s.delayTime.setValueAtTime(.085,t);let l=e.createDelay(.5);l.delayTime.setValueAtTime(.132,t);let c=e.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(2400,t);let d=e.createBiquadFilter();d.type="lowpass",d.frequency.setValueAtTime(2150,t);let p=e.createGain();p.gain.setValueAtTime(.24,t);let u=e.createGain();u.gain.setValueAtTime(.22,t);let f=e.createGain();f.gain.setValueAtTime(.26,t);let h=e.createGain();if(h.gain.setValueAtTime(.24,t),o.connect(s),o.connect(l),s.connect(c),l.connect(d),c.connect(p),p.connect(l),d.connect(u),u.connect(s),this.canPan){let g=e.createStereoPanner();g.pan.setValueAtTime(-.55,t);let m=e.createStereoPanner();m.pan.setValueAtTime(.55,t),c.connect(f),f.connect(g),g.connect(n),d.connect(h),h.connect(m),m.connect(n)}else c.connect(f),f.connect(n),d.connect(h),h.connect(n);i.connect(n),n.connect(a),a.connect(e.destination),this.dryBus=i,this.echoSend=o,this.masterGain=n,this.noiseBuffer=this.createNoiseBuffer(e,1.5)}createNoiseBuffer(e,t){let a=Math.max(1,Math.floor(e.sampleRate*t)),n=e.createBuffer(1,a,e.sampleRate),i=n.getChannelData(0);for(let o=0;o<a;o++)i[o]=Math.random()*2-1;return n}isReady(){return!this.muted&&!!this.ctx&&!!this.dryBus&&!!this.echoSend&&this.ctx.state!=="closed"}pitchRand(e=.06){return e<=0?1:1+(Math.random()*2-1)*e}route(e,t=0,a=.16){if(!this.ctx||!this.dryBus||!this.echoSend)return;let n=e;if(this.canPan&&t!==0){let i=this.ctx.createStereoPanner();i.pan.setValueAtTime(fi(t,-1,1),this.ctx.currentTime),e.connect(i),n=i}if(n.connect(this.dryBus),a>.001){let i=this.ctx.createGain();i.gain.setValueAtTime(fi(a,0,1),this.ctx.currentTime),n.connect(i),i.connect(this.echoSend)}}tone(e,t,a,n="triangle",i=.08,o=0,s={}){if(!this.isReady()||!this.ctx)return;let l=this.ctx,c=Math.max(.015,a),d=l.currentTime+Math.max(0,o),p=this.pitchRand(s.jitter??.06),u=Math.max(20,e*p),f=Math.max(20,t*p),h=l.createOscillator();h.type=s.type??n,h.frequency.setValueAtTime(u,d),Math.abs(f-u)>.5&&h.frequency.exponentialRampToValueAtTime(f,d+c);let g=h;if(s.filterFreq){let y=l.createBiquadFilter();y.type="lowpass",y.frequency.setValueAtTime(Math.max(80,s.filterFreq),d),h.connect(y),g=y}let m=l.createGain(),S=Math.min(s.attack??.01,c*.45);m.gain.setValueAtTime(1e-4,d),m.gain.linearRampToValueAtTime(Math.max(2e-4,s.peak??i),d+S),m.gain.exponentialRampToValueAtTime(1e-4,d+c),g.connect(m),this.route(m,s.pan??0,s.send??.16),h.start(d),h.stop(d+c+.03)}noise(e=.16,t=.08,a=0,n=1200,i=260,o={}){if(!this.isReady()||!this.ctx||!this.noiseBuffer)return;let s=this.ctx,l=Math.max(.02,e),c=s.currentTime+Math.max(0,a),d=this.pitchRand(o.jitter??.06),p=s.createBufferSource();p.buffer=this.noiseBuffer,p.loop=l>1.2;let u=s.createBiquadFilter();u.type=o.filterType??"bandpass",u.Q.setValueAtTime(o.q??1.1,c),u.frequency.setValueAtTime(Math.max(40,n*d),c),u.frequency.exponentialRampToValueAtTime(Math.max(40,i*d),c+l);let f=s.createGain(),h=o.attack??.006;h>.008?(f.gain.setValueAtTime(1e-4,c),f.gain.linearRampToValueAtTime(Math.max(2e-4,o.peak??t),c+Math.min(h,l*.5)),f.gain.exponentialRampToValueAtTime(1e-4,c+l)):(f.gain.setValueAtTime(Math.max(2e-4,o.peak??t),c),f.gain.exponentialRampToValueAtTime(1e-4,c+l)),p.connect(u),u.connect(f),this.route(f,o.pan??0,o.send??.18);let g=Math.max(0,this.noiseBuffer.duration-Math.min(l,this.noiseBuffer.duration-.05));p.start(c,Math.random()*g),p.stop(c+l+.03)}click(){this.tone(620,820,.055,"triangle",.05,0,{send:.1,jitter:.05}),this.tone(1240,980,.03,"sine",.018,.004,{send:.08,jitter:.05})}rotate(){this.tone(320,480,.085,"sine",.048,0,{send:.14,pan:(Math.random()-.5)*.25}),this.noise(.06,.018,0,1400,2200,{q:2,send:.1})}step(){let e=(Math.random()-.5)*.22;this.noise(.065,.045,0,720,210,{q:1,pan:e,send:.12}),this.tone(160,92,.055,"triangle",.038,0,{pan:e,send:.08})}undo(){this.tone(480,320,.085,"sine",.048,0,{send:.14}),this.tone(360,240,.075,"triangle",.025,.02,{send:.14})}slash(){let e=(Math.random()-.5)*.35;this.noise(.12,.13,0,2400,320,{q:.9,pan:e,send:.22}),this.tone(260,68,.14,"sawtooth",.072,0,{filterFreq:1350,pan:e,send:.2}),this.tone(1180,420,.07,"triangle",.032,.01,{pan:e,send:.24})}shieldSlam(){this.noise(.15,.15,0,960,150,{q:.8,send:.28}),this.tone(155,48,.2,"square",.068,0,{filterFreq:680,send:.22}),this.tone(420,180,.11,"triangle",.042,.01,{send:.25})}arrow(){let e=(Math.random()-.5)*.4;this.noise(.11,.09,0,2800,820,{q:1.5,pan:e,send:.2}),this.tone(960,290,.13,"triangle",.068,0,{pan:e,send:.18})}solar(){this.tone(440,880,.24,"sine",.072,0,{send:.38,jitter:.03}),this.tone(660,1320,.26,"triangle",.052,.04,{send:.42,pan:.2,jitter:.03}),this.noise(.18,.065,.02,2400,620,{send:.36})}wind(){this.noise(.3,.115,0,1200,260,{q:1.4,send:.34,attack:.03}),this.tone(390,145,.26,"sine",.062,0,{send:.32})}heal(){let e=this.pitchRand(.015);this.tone(523*e,659*e,.2,"sine",.068,0,{send:.38,pan:-.15,jitter:0}),this.tone(659*e,784*e,.24,"sine",.066,.07,{send:.42,pan:.05,jitter:0}),this.tone(784*e,1046*e,.32,"sine",.058,.14,{send:.48,pan:.2,jitter:0})}shield(){let e=this.pitchRand(.015);this.tone(392*e,587*e,.2,"triangle",.066,0,{send:.32,jitter:0}),this.tone(587*e,784*e,.18,"sine",.054,.055,{send:.36,jitter:0})}collision(){this.noise(.16,.14,0,620,110,{q:.9,send:.26}),this.tone(114,44,.2,"sawtooth",.082,0,{filterFreq:520,send:.22})}explosion(){this.noise(.46,.19,0,1020,82,{filterType:"lowpass",send:.42}),this.tone(124,30,.46,"sawtooth",.115,0,{filterFreq:380,send:.36}),this.tone(240,52,.28,"triangle",.078,.025,{send:.3}),this.noise(.24,.1,.05,2200,320,{pan:.25,send:.38})}fall(){this.tone(860,100,.8,"sine",.085,0,{send:.32,jitter:.04}),this.noise(.28,.09,.56,1280,160,{send:.35})}ultimate(){let e=this.pitchRand(.01);[392,523,659,784,1046].forEach((t,a)=>{this.tone(t*e,t*1.015*e,.36,"triangle",.072,a*.055,{pan:(a-2)*.22,send:.44,jitter:0})}),this.noise(.34,.095,.12,2400,420,{send:.42})}turnChime(){let e=this.pitchRand(.01);this.tone(659*e,659*e,.12,"sine",.044,0,{send:.26,pan:-.1,jitter:0}),this.tone(880*e,880*e,.16,"sine",.04,.06,{send:.32,pan:.1,jitter:0})}victory(){let e=this.pitchRand(.01);[523,659,784,1046,1318].forEach((t,a)=>{this.tone(t*e,t*1.004*e,.34,"triangle",.075,a*.105,{pan:(a-2)*.18,send:.42,jitter:0})})}defeat(){let e=this.pitchRand(.01);[392,349,311,220].forEach((t,a)=>{this.tone(t*e,t*.96*e,.38,"sawtooth",.058,a*.155,{filterFreq:860,send:.4,jitter:0})})}hoverTick(){let e=(Math.random()-.5)*.2;this.tone(1180,1420,.028,"sine",.024,0,{send:.05,pan:e,jitter:.06})}skillOpen(){this.tone(440,660,.085,"triangle",.042,0,{send:.22,pan:-.14,jitter:.03}),this.tone(660,990,.11,"sine",.036,.038,{send:.28,pan:.16,jitter:.03}),this.noise(.07,.024,.01,2600,1400,{q:1.8,send:.18})}critical(){this.tone(160,38,.28,"sawtooth",.11,0,{filterFreq:480,send:.28,jitter:.03}),this.noise(.18,.16,0,3600,420,{q:.9,send:.42}),this.tone(1480,1120,.22,"triangle",.068,.012,{send:.48,pan:-.25,jitter:.02}),this.tone(1975,1680,.34,"sine",.055,.022,{send:.56,pan:.28,jitter:.02})}thunder(){this.noise(.14,.19,0,4200,680,{q:.7,pan:-.25,send:.45}),this.noise(1.15,.17,.04,420,65,{filterType:"lowpass",pan:.1,send:.55,attack:.04}),this.noise(.75,.11,.38,290,58,{filterType:"lowpass",pan:-.35,send:.5,attack:.08}),this.tone(92,30,.72,"sawtooth",.095,.02,{filterFreq:190,send:.44})}windGust(){this.noise(.72,.13,0,320,1480,{q:2.2,pan:-.45,send:.46,attack:.16}),this.noise(.68,.1,.22,1380,280,{q:2.4,pan:.45,send:.48,attack:.12}),this.tone(280,520,.45,"sine",.028,.06,{pan:-.2,send:.42})}shrineHeal(){let e=this.pitchRand(.01),t=[523,659,784,988,1175,1568];t.forEach((a,n)=>{this.tone(a*e,a*1.003*e,.62-n*.03,"sine",.046,n*.065,{pan:(n/(t.length-1)-.5)*.7,send:.6,attack:.04,jitter:0})}),this.tone(262*e,523*e,.72,"triangle",.036,0,{send:.52,attack:.12,jitter:0})}crateBreak(){this.tone(185,72,.12,"triangle",.088,0,{send:.18}),this.noise(.11,.13,0,1500,340,{q:1.4,pan:-.15,send:.22}),this.noise(.09,.11,.045,2200,620,{q:2,pan:.25,send:.24}),this.noise(.08,.085,.095,1850,480,{q:2.2,pan:-.22,send:.24}),this.tone(420,210,.07,"square",.032,.035,{filterFreq:950,pan:.2,send:.16})}furyGain(e){let t=fi(e>1?e/100:e,0,1),a=280+t*360;this.tone(a,a*1.48,.22,"triangle",.042+t*.032,0,{send:.34,jitter:.02}),this.tone(a*1.5,a*2,.18,"sine",.028+t*.026,.04,{send:.4,jitter:.02})}furyReady(){let e=this.pitchRand(.008);this.tone(147*e,220*e,.34,"sawtooth",.055,0,{filterFreq:720,send:.34,jitter:0}),[440,554,659,880,1318].forEach((t,a)=>{this.tone(t*e,t*1.008*e,.48,a<2?"triangle":"sine",.054,a*.042,{pan:(a-2)*.22,send:.52,jitter:0})}),this.noise(.28,.075,.06,2600,900,{q:1.4,send:.44})}ultimateCutIn(){this.noise(.24,.15,0,4600,380,{q:1.2,pan:-.5,send:.48}),this.tone(135,34,.56,"sawtooth",.12,.03,{filterFreq:320,send:.4}),this.tone(220,880,.28,"triangle",.058,0,{send:.46,jitter:.01}),[523,659,784,1046,1568].forEach((e,t)=>{this.tone(e,e*1.005,.68,t%2===0?"triangle":"sine",.056,.12+t*.025,{pan:(t-2)*.26,send:.62,attack:.018,jitter:0})})}levelUp(){let e=[523,659,784,988,1046,1175,1318,1568];e.forEach((t,a)=>{let n=a*.068;this.tone(t,t*1.002,a===e.length-1?.85:.36,"triangle",a===e.length-1?.07:.055,n,{pan:(a/(e.length-1)-.5)*.72,send:.5,jitter:0})}),[523,659,784,1175].forEach(t=>{this.tone(t,t,.95,"sine",.036,.48,{send:.58,attack:.06,jitter:0})})}bossRoar(){this.tone(108,42,.92,"sawtooth",.105,0,{filterFreq:360,send:.48,jitter:.04}),this.tone(116,46,.9,"sawtooth",.088,.02,{filterFreq:420,pan:-.25,send:.52,jitter:.04}),this.tone(72,28,1.05,"triangle",.11,.04,{send:.42,jitter:.03}),this.noise(.95,.16,.03,920,160,{q:1.9,pan:.12,send:.56,attack:.09}),this.noise(.75,.11,.18,420,95,{filterType:"lowpass",pan:-.18,send:.55,attack:.12})}victoryFanfare(){let e=[{t:0,notes:[523,659,784],dur:.18,peak:.056,kick:!0},{t:.15,notes:[587,740,880],dur:.18,peak:.056},{t:.3,notes:[659,784,988],dur:.22,peak:.06},{t:.5,notes:[784,988,1175],dur:.38,peak:.064,kick:!0},{t:.86,notes:[698,880,1046],dur:.34,peak:.06},{t:1.18,notes:[784,1046,1318,1568],dur:1.15,peak:.066,kick:!0}];for(let t of e)t.kick&&this.tone(118,42,.24,"sine",.095,t.t,{send:.3,jitter:0}),t.notes.forEach((a,n)=>{this.tone(a,a*1.003,t.dur,n===0?"sawtooth":"triangle",t.peak*.8,t.t,{filterFreq:n===0?1550:void 0,pan:(n-(t.notes.length-1)/2)*.22,send:.48,jitter:0})});this.noise(.32,.055,1.18,3600,1200,{q:1.2,send:.56})}dialogueBlip(){let e=(Math.random()-.5)*.12,t=360+Math.random()*60;this.tone(t,t*.94,.038,"triangle",.028,0,{send:.06,pan:e,filterFreq:1400,jitter:.06})}dodge(){let e=(Math.random()-.5)*.45;this.noise(.14,.09,0,1800,420,{q:1.9,pan:e,send:.18}),this.tone(620,1180,.1,"sine",.045,.01,{pan:e,send:.22})}fireCast(){this.noise(.28,.13,0,1600,260,{q:1,send:.3,attack:.02}),this.tone(240,92,.24,"sawtooth",.062,0,{filterFreq:980,send:.24}),this.tone(520,210,.18,"triangle",.04,.04,{send:.28})}pistolShot(){this.noise(.11,.18,0,3200,240,{q:.7,send:.28}),this.tone(190,46,.14,"square",.095,0,{filterFreq:680,send:.2}),this.noise(.22,.08,.03,900,180,{filterType:"lowpass",send:.34})}vialSplash(){this.noise(.12,.11,0,4200,1200,{q:1.6,send:.3}),this.tone(1680,920,.08,"triangle",.042,0,{send:.26}),this.noise(.22,.07,.05,1800,520,{q:2.2,send:.28})}};function Cr(r){return r==="breezy"?"battle_bridge":r==="sunset"?"battle_altar":"battle_cliff"}function Ga(r){return 440*Math.pow(2,(r-69)/12)}function gi(r,e,t){return Math.max(e,Math.min(t,r))}var Jl=[{root:41,notes:[53,60,64,67,69]},{root:41,notes:[53,62,67,71,76]},{root:40,notes:[52,59,62,67,71]},{root:45,notes:[57,60,64,67,71]},{root:38,notes:[50,57,60,64,65]},{root:47,notes:[59,62,67,69,74]},{root:48,notes:[55,60,64,67,71]},{root:41,notes:[53,60,64,69,71]}],Zl=[{step:2,midi:81,durSteps:6,gain:.032},{step:11,midi:83,durSteps:5,gain:.03},{step:20,midi:79,durSteps:6,gain:.028},{step:28,midi:76,durSteps:4,gain:.026},{step:34,midi:81,durSteps:6,gain:.032},{step:42,midi:86,durSteps:6,gain:.028},{step:50,midi:84,durSteps:6,gain:.03},{step:58,midi:83,durSteps:6,gain:.034}],Ql=[{root:43,notes:[55,62,66,69,71]},{root:42,notes:[54,62,66,69,74]},{root:40,notes:[52,59,62,67,71]},{root:48,notes:[55,60,64,67,71]},{root:47,notes:[55,59,62,67,74]},{root:45,notes:[57,60,64,67,71]},{root:48,notes:[55,60,64,67,74]},{root:38,notes:[50,57,62,66,69]}],ed=[{step:0,midi:74,durSteps:3,gain:.072},{step:3,midi:78,durSteps:1,gain:.056},{step:4,midi:79,durSteps:4,gain:.075},{step:8,midi:78,durSteps:2,gain:.068},{step:10,midi:74,durSteps:2,gain:.064},{step:12,midi:71,durSteps:4,gain:.068},{step:16,midi:72,durSteps:2,gain:.068},{step:18,midi:74,durSteps:2,gain:.07},{step:20,midi:76,durSteps:4,gain:.074},{step:26,midi:74,durSteps:2,gain:.062},{step:28,midi:71,durSteps:4,gain:.065},{step:32,midi:74,durSteps:3,gain:.074},{step:35,midi:79,durSteps:1,gain:.06},{step:36,midi:81,durSteps:4,gain:.078},{step:40,midi:79,durSteps:2,gain:.07},{step:42,midi:76,durSteps:2,gain:.065},{step:44,midi:72,durSteps:4,gain:.066},{step:48,midi:74,durSteps:2,gain:.066},{step:50,midi:76,durSteps:2,gain:.07},{step:52,midi:79,durSteps:3,gain:.074},{step:56,midi:78,durSteps:4,gain:.07},{step:60,midi:74,durSteps:4,gain:.06}],td=[{root:38,notes:[50,57,60,64,65]},{root:38,notes:[50,55,59,62,67]},{root:40,notes:[52,55,59,62,67]},{root:41,notes:[53,57,60,64,69]},{root:38,notes:[50,57,60,62,65]},{root:45,notes:[57,60,64,67,69]},{root:43,notes:[55,59,62,64,67]},{root:45,notes:[57,62,64,67,69]}],ad=[{step:0,midi:69,durSteps:2,gain:.062},{step:2,midi:72,durSteps:1,gain:.05},{step:3,midi:74,durSteps:2,gain:.064},{step:6,midi:71,durSteps:2,gain:.052},{step:8,midi:69,durSteps:3,gain:.058},{step:11,midi:67,durSteps:2,gain:.048},{step:14,midi:64,durSteps:2,gain:.05},{step:16,midi:67,durSteps:2,gain:.058},{step:19,midi:71,durSteps:2,gain:.056},{step:22,midi:69,durSteps:2,gain:.052},{step:24,midi:65,durSteps:3,gain:.06},{step:27,midi:69,durSteps:2,gain:.052},{step:30,midi:72,durSteps:2,gain:.054},{step:32,midi:74,durSteps:2,gain:.064},{step:34,midi:72,durSteps:1,gain:.048},{step:35,midi:71,durSteps:2,gain:.056},{step:38,midi:67,durSteps:2,gain:.052},{step:40,midi:69,durSteps:3,gain:.06},{step:43,midi:64,durSteps:2,gain:.048},{step:46,midi:62,durSteps:2,gain:.05},{step:48,midi:67,durSteps:2,gain:.056},{step:51,midi:69,durSteps:2,gain:.056},{step:54,midi:71,durSteps:2,gain:.058},{step:56,midi:69,durSteps:3,gain:.058},{step:60,midi:64,durSteps:4,gain:.048}],nd=[{step:12,midi:76,durSteps:5,gain:.038},{step:28,midi:74,durSteps:5,gain:.035},{step:44,midi:79,durSteps:5,gain:.036},{step:58,midi:76,durSteps:6,gain:.034}],Mr=[{root:33,notes:[57,60,64,69]},{root:29,notes:[53,57,60,64]},{root:38,notes:[50,53,57,60]},{root:40,notes:[52,56,59,62]},{root:33,notes:[57,60,64,72]},{root:31,notes:[55,59,62,67]},{root:29,notes:[53,57,60,64]},{root:40,notes:[52,56,59,64]}],Er=[{step:0,midi:69,durSteps:6,gain:.068},{step:6,midi:72,durSteps:2,gain:.062},{step:8,midi:71,durSteps:4,gain:.064},{step:12,midi:69,durSteps:4,gain:.06},{step:16,midi:72,durSteps:6,gain:.072},{step:22,midi:74,durSteps:2,gain:.066},{step:24,midi:76,durSteps:4,gain:.076},{step:28,midi:71,durSteps:4,gain:.068},{step:32,midi:76,durSteps:6,gain:.074},{step:38,midi:74,durSteps:2,gain:.066},{step:40,midi:72,durSteps:4,gain:.066},{step:44,midi:71,durSteps:4,gain:.064},{step:48,midi:69,durSteps:4,gain:.066},{step:52,midi:72,durSteps:4,gain:.068},{step:56,midi:76,durSteps:4,gain:.078},{step:60,midi:75,durSteps:2,gain:.064},{step:62,midi:76,durSteps:2,gain:.072}],bi=class{constructor(){k(this,"ctx",null);k(this,"masterGain",null);k(this,"duckGain",null);k(this,"muteGain",null);k(this,"dryBus",null);k(this,"reverbSend",null);k(this,"noiseBuffer",null);k(this,"canPan",!1);k(this,"muted",!1);k(this,"volume",.78);k(this,"currentTrack",null);k(this,"activeSession",null);k(this,"sessionSeq",0)}getVolume(){return this.volume}unlock(){try{if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.buildMasterGraph(this.ctx)}this.ctx.state==="suspended"?this.ctx.resume().then(()=>{this.currentTrack&&!this.activeSession&&this.startTrack(this.currentTrack)}).catch(()=>{}):this.currentTrack&&!this.activeSession&&this.startTrack(this.currentTrack)}catch{}}buildMasterGraph(e){this.canPan=typeof e.createStereoPanner=="function";let t=e.createDynamicsCompressor();t.threshold.setValueAtTime(-16,e.currentTime),t.knee.setValueAtTime(22,e.currentTime),t.ratio.setValueAtTime(4,e.currentTime),t.attack.setValueAtTime(.015,e.currentTime),t.release.setValueAtTime(.25,e.currentTime);let a=e.createGain();a.gain.setValueAtTime(this.muted?1e-4:1,e.currentTime);let n=e.createGain();n.gain.setValueAtTime(1,e.currentTime);let i=e.createGain();i.gain.setValueAtTime(this.volume,e.currentTime);let o=e.createGain();o.gain.setValueAtTime(1,e.currentTime);let s=e.createGain();s.gain.setValueAtTime(.28,e.currentTime);let l=e.createBiquadFilter();l.type="highpass",l.frequency.setValueAtTime(150,e.currentTime);let c=e.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(2900,e.currentTime);let d=e.createDelay(1);d.delayTime.setValueAtTime(.29,e.currentTime);let p=e.createDelay(1);p.delayTime.setValueAtTime(.43,e.currentTime);let u=e.createDelay(1);u.delayTime.setValueAtTime(.17,e.currentTime);let f=e.createBiquadFilter();f.type="lowpass",f.frequency.setValueAtTime(2100,e.currentTime);let h=e.createBiquadFilter();h.type="lowpass",h.frequency.setValueAtTime(1950,e.currentTime);let g=e.createGain();g.gain.setValueAtTime(.4,e.currentTime);let m=e.createGain();m.gain.setValueAtTime(.36,e.currentTime);let S=e.createGain();S.gain.setValueAtTime(.22,e.currentTime);let y=e.createGain();y.gain.setValueAtTime(.44,e.currentTime);let w=e.createGain();w.gain.setValueAtTime(.44,e.currentTime);let E=e.createGain();if(E.gain.setValueAtTime(.24,e.currentTime),s.connect(l),l.connect(c),c.connect(d),c.connect(p),c.connect(u),d.connect(f),p.connect(h),f.connect(g),g.connect(p),h.connect(m),m.connect(d),u.connect(S),S.connect(u),this.canPan){let P=e.createStereoPanner();P.pan.setValueAtTime(-.68,e.currentTime);let R=e.createStereoPanner();R.pan.setValueAtTime(.68,e.currentTime),f.connect(y),y.connect(P),P.connect(i),h.connect(w),w.connect(R),R.connect(i)}else f.connect(y),y.connect(i),h.connect(w),w.connect(i);u.connect(E),E.connect(i),o.connect(i),i.connect(n),n.connect(a),a.connect(t),t.connect(e.destination),this.dryBus=o,this.reverbSend=s,this.masterGain=i,this.duckGain=n,this.muteGain=a,this.noiseBuffer=this.createNoiseBuffer(e,4)}createNoiseBuffer(e,t){let a=Math.max(1,Math.floor(e.sampleRate*t)),n=e.createBuffer(1,a,e.sampleRate),i=n.getChannelData(0),o=0,s=0,l=0;for(let d=0;d<a;d++){let p=Math.random()*2-1;o=.997*o+p*.029,s=.985*s+p*.032,l=.95*l+p*.048,i[d]=gi((o+s+l+p*.18)*1.4,-1,1)}let c=Math.min(2048,Math.floor(a/8));for(let d=0;d<c;d++){let p=d/c,u=i[a-c+d];i[d]=i[d]*p+u*(1-p)}return n}play(e){if(this.currentTrack=e,!(!this.ctx&&(this.unlock(),!this.ctx))&&this.ctx.state!=="closed"){if(this.ctx.state==="suspended"){this.ctx.resume().then(()=>{this.currentTrack===e&&(!this.activeSession||this.activeSession.track!==e)&&this.startTrack(e)}).catch(()=>{});return}this.activeSession&&!this.activeSession.stopped&&this.activeSession.track===e||this.startTrack(e)}}stop(){this.currentTrack=null,this.fadeOutSession(this.activeSession,.24),this.activeSession=null}setMuted(e){if(this.muted=e,!this.ctx||!this.muteGain||this.ctx.state==="closed")return;let t=this.ctx.currentTime;this.muteGain.gain.cancelScheduledValues(t),this.muteGain.gain.setValueAtTime(Math.max(1e-4,this.muteGain.gain.value),t),this.muteGain.gain.exponentialRampToValueAtTime(e?1e-4:1,t+.06)}setVolume(e){if(this.volume=gi(e,0,1),!this.ctx||!this.masterGain||this.ctx.state==="closed")return;let t=this.ctx.currentTime;this.masterGain.gain.cancelScheduledValues(t),this.masterGain.gain.setValueAtTime(Math.max(1e-4,this.masterGain.gain.value),t),this.masterGain.gain.linearRampToValueAtTime(this.volume,t+.08)}duckFor(e,t=.25){if(!this.ctx||!this.duckGain||this.ctx.state==="closed")return;let a=Math.max(.15,e),n=gi(t,.02,1),i=this.ctx.currentTime,o=this.duckGain.gain;o.cancelScheduledValues(i),o.setValueAtTime(Math.max(1e-4,o.value),i),o.exponentialRampToValueAtTime(n,i+.08),o.setValueAtTime(n,i+a),o.exponentialRampToValueAtTime(1,i+a+.45)}getCurrentTrack(){return this.currentTrack}startTrack(e){if(!this.ctx||!this.dryBus||!this.reverbSend||this.ctx.state==="closed")return;this.activeSession&&(this.fadeOutSession(this.activeSession,.35),this.activeSession=null);let t=this.ctx,a=t.currentTime,n=t.createGain();n.gain.setValueAtTime(1e-4,a),n.gain.linearRampToValueAtTime(1,a+(e==="victory"?.08:.45));let i=t.createGain();i.gain.setValueAtTime(e==="sunset"?.34:.52,a),n.connect(this.dryBus),n.connect(i),i.connect(this.reverbSend);let o={id:++this.sessionSeq,track:e,bus:n,sources:new Set,schedulerTimer:null,ambientTimers:[],cleanupTimer:null,stopped:!1};switch(this.activeSession=o,e){case"title":this.runTitle(o);break;case"worldmap":this.runWorldMap(o);break;case"morning":this.runMorning(o);break;case"breezy":this.runBreezy(o);break;case"sunset":this.runSunset(o);break;case"battle_cliff":this.runBattleCliff(o);break;case"battle_bridge":this.runBattleBridge(o);break;case"battle_altar":this.runBattleAltar(o);break;case"battle_boss":this.runBattleBoss(o);break;case"victory":this.runVictory(o);break;case"defeat":this.runDefeat(o);break}}fadeOutSession(e,t){if(!e||e.stopped)return;e.stopped=!0,e.schedulerTimer!==null&&(window.clearInterval(e.schedulerTimer),e.schedulerTimer=null);for(let n of e.ambientTimers)window.clearTimeout(n);if(e.ambientTimers.length=0,!this.ctx||this.ctx.state==="closed"){e.sources.clear();return}let a=this.ctx.currentTime;try{e.bus.gain.cancelScheduledValues(a),e.bus.gain.setValueAtTime(Math.max(1e-4,e.bus.gain.value),a),e.bus.gain.linearRampToValueAtTime(1e-4,a+t)}catch{}e.cleanupTimer=window.setTimeout(()=>{for(let n of e.sources){try{n.stop()}catch{}try{n.disconnect()}catch{}}e.sources.clear();try{e.bus.disconnect()}catch{}e.cleanupTimer=null},Math.ceil((t+.08)*1e3))}isSessionActive(e){return!e.stopped&&this.activeSession===e&&!!this.ctx&&this.ctx.state==="running"}trackSource(e,t){e.sources.add(t),t.onended=()=>{e.sources.delete(t);try{t.disconnect()}catch{}}}connectWithPan(e,t,a=0){if(!this.ctx||!this.canPan||a===0)return t.connect(e.bus),t;let n=this.ctx.createStereoPanner();return n.pan.setValueAtTime(gi(a,-1,1),this.ctx.currentTime),t.connect(n),n.connect(e.bus),n}startLookahead(e,t,a,n){if(!this.ctx)return;let i=0,o=this.ctx.currentTime+.06,s=.28,l=()=>{if(!this.isSessionActive(e)||!this.ctx)return;let c=this.ctx.currentTime;for(o<c-.15&&(o=c+.05);o<c+s;)n(i,o),i=(i+1)%a,o+=t};l(),e.schedulerTimer=window.setInterval(l,90)}playHarp(e,t,a,n,i=.065,o=0){if(!this.ctx||e.stopped)return;let s=this.ctx,l=Ga(t),c=s.createOscillator();c.type="triangle",c.frequency.setValueAtTime(l,a);let d=s.createOscillator();d.type="sine",d.frequency.setValueAtTime(l*2,a);let p=s.createGain();p.gain.setValueAtTime(.24,a),p.gain.exponentialRampToValueAtTime(.01,a+Math.min(n*.45,.55));let u=s.createBiquadFilter();u.type="lowpass",u.frequency.setValueAtTime(Math.min(5200,l*6.5),a),u.frequency.exponentialRampToValueAtTime(Math.max(480,l*1.6),a+n*.85);let f=s.createGain();f.gain.setValueAtTime(1e-4,a),f.gain.linearRampToValueAtTime(i,a+.012),f.gain.exponentialRampToValueAtTime(i*.32,a+Math.min(.28,n*.4)),f.gain.exponentialRampToValueAtTime(1e-4,a+n),c.connect(u),d.connect(p),p.connect(u),u.connect(f),this.connectWithPan(e,f,o),this.trackSource(e,c),this.trackSource(e,d),c.start(a),d.start(a),c.stop(a+n+.06),d.stop(a+n+.06)}playPadChord(e,t,a,n,i=.032,o=720,s=.55,l=!1){if(!this.ctx||e.stopped)return;let c=this.ctx,d=c.createBiquadFilter();d.type="lowpass",d.Q.setValueAtTime(l?1.8:.7,a),d.frequency.setValueAtTime(Math.max(240,o*.65),a),d.frequency.linearRampToValueAtTime(o,a+Math.min(n*.45,1.4)),d.frequency.linearRampToValueAtTime(Math.max(240,o*.72),a+n);let p=c.createGain();p.gain.setValueAtTime(1e-4,a),p.gain.linearRampToValueAtTime(i,a+Math.min(s,n*.4)),p.gain.setValueAtTime(i*.9,a+Math.max(s,n*.65)),p.gain.exponentialRampToValueAtTime(1e-4,a+n+.25),d.connect(p),p.connect(e.bus),t.forEach((u,f)=>{let h=Ga(u),g=l?[-8,8]:[-4,4];for(let m of g){let S=c.createOscillator();S.type=l?"sawtooth":f===0?"sine":"triangle",S.frequency.setValueAtTime(h,a),S.detune.setValueAtTime(m,a);let y=c.createGain();y.gain.setValueAtTime(1/(t.length*1.6),a),S.connect(y),y.connect(d),this.trackSource(e,S),S.start(a),S.stop(a+n+.35)}})}playFlute(e,t,a,n,i=.068,o=.08){if(!this.ctx||e.stopped)return;let s=this.ctx,l=Ga(t),c=s.createOscillator();c.type="triangle",c.frequency.setValueAtTime(l*.992,a),c.frequency.exponentialRampToValueAtTime(l,a+.045);let d=s.createOscillator();d.type="sine",d.frequency.setValueAtTime(l,a);let p=s.createGain();p.gain.setValueAtTime(.42,a);let u=s.createOscillator();u.type="sine",u.frequency.setValueAtTime(5.1,a);let f=s.createGain();f.gain.setValueAtTime(1e-4,a),f.gain.linearRampToValueAtTime(Math.min(7,l*.008),a+Math.min(.28,n*.5)),u.connect(f),f.connect(c.frequency),f.connect(d.frequency);let h=s.createBiquadFilter();h.type="lowpass",h.frequency.setValueAtTime(Math.min(2600,l*3.1),a);let g=s.createGain();if(g.gain.setValueAtTime(1e-4,a),g.gain.linearRampToValueAtTime(i,a+.065),g.gain.setValueAtTime(i*.85,a+Math.max(.08,n*.72)),g.gain.exponentialRampToValueAtTime(1e-4,a+n+.08),c.connect(h),d.connect(p),p.connect(h),h.connect(g),this.connectWithPan(e,g,o),this.noiseBuffer){let m=s.createBufferSource();m.buffer=this.noiseBuffer;let S=s.createBiquadFilter();S.type="bandpass",S.frequency.setValueAtTime(Math.min(3200,l*2.2),a),S.Q.setValueAtTime(3.2,a);let y=s.createGain();y.gain.setValueAtTime(1e-4,a),y.gain.linearRampToValueAtTime(i*.22,a+.02),y.gain.exponentialRampToValueAtTime(1e-4,a+.09),m.connect(S),S.connect(y),this.connectWithPan(e,y,o),this.trackSource(e,m),m.start(a,Math.random()*2,.11)}this.trackSource(e,c),this.trackSource(e,d),this.trackSource(e,u),c.start(a),d.start(a),u.start(a),c.stop(a+n+.14),d.stop(a+n+.14),u.stop(a+n+.14)}playBell(e,t,a,n,i=.036,o=0){if(!this.ctx||e.stopped)return;let s=this.ctx,l=Ga(t),c=s.createOscillator();c.type="sine",c.frequency.setValueAtTime(l,a);let d=s.createOscillator();d.type="sine",d.frequency.setValueAtTime(l*2,a);let p=s.createGain();p.gain.setValueAtTime(1e-4,a),p.gain.linearRampToValueAtTime(i,a+.008),p.gain.exponentialRampToValueAtTime(1e-4,a+n);let u=s.createGain();u.gain.setValueAtTime(1e-4,a),u.gain.linearRampToValueAtTime(i*.28,a+.006),u.gain.exponentialRampToValueAtTime(1e-4,a+n*.45),c.connect(p),d.connect(u),this.connectWithPan(e,p,o),this.connectWithPan(e,u,o),this.trackSource(e,c),this.trackSource(e,d),c.start(a),d.start(a),c.stop(a+n+.06),d.stop(a+n+.06)}playPluck(e,t,a,n,i=.056,o=0,s=2400){if(!this.ctx||e.stopped)return;let l=this.ctx,c=Ga(t),d=l.createOscillator();d.type="sawtooth",d.frequency.setValueAtTime(c,a);let p=l.createOscillator();p.type="triangle",p.frequency.setValueAtTime(c,a);let u=l.createGain();u.gain.setValueAtTime(.6,a);let f=l.createBiquadFilter();f.type="lowpass",f.Q.setValueAtTime(1.4,a),f.frequency.setValueAtTime(Math.min(4800,s),a),f.frequency.exponentialRampToValueAtTime(Math.max(240,c*1.25),a+n*.72);let h=l.createGain();h.gain.setValueAtTime(1e-4,a),h.gain.linearRampToValueAtTime(i,a+.007),h.gain.exponentialRampToValueAtTime(1e-4,a+n),d.connect(f),p.connect(u),u.connect(f),f.connect(h),this.connectWithPan(e,h,o),this.trackSource(e,d),this.trackSource(e,p),d.start(a),p.start(a),d.stop(a+n+.05),p.stop(a+n+.05)}playBass(e,t,a,n,i=.075,o=!1){if(!this.ctx||e.stopped)return;let s=this.ctx,l=Ga(t),c=s.createOscillator();c.type=o?"sawtooth":"triangle",c.frequency.setValueAtTime(l,a);let d=s.createBiquadFilter();d.type="lowpass",d.frequency.setValueAtTime(o?620:280,a),o&&d.frequency.exponentialRampToValueAtTime(190,a+n*.85);let p=s.createGain();p.gain.setValueAtTime(1e-4,a),p.gain.linearRampToValueAtTime(i,a+.015),p.gain.exponentialRampToValueAtTime(1e-4,a+n),c.connect(d),d.connect(p),p.connect(e.bus),this.trackSource(e,c),c.start(a),c.stop(a+n+.06)}playBrassLead(e,t,a,n,i=.068,o=0){if(!this.ctx||e.stopped)return;let s=this.ctx,l=Ga(t),c=s.createBiquadFilter();c.type="lowpass",c.Q.setValueAtTime(1.5,a),c.frequency.setValueAtTime(Math.max(520,l*1.4),a),c.frequency.linearRampToValueAtTime(Math.min(3400,l*4.2),a+.09),c.frequency.exponentialRampToValueAtTime(Math.max(460,l*1.9),a+n);let d=s.createGain();d.gain.setValueAtTime(1e-4,a),d.gain.linearRampToValueAtTime(i,a+.055),d.gain.setValueAtTime(i*.84,a+Math.max(.08,n*.72)),d.gain.exponentialRampToValueAtTime(1e-4,a+n+.09),c.connect(d),this.connectWithPan(e,d,o);for(let p of[-6,6]){let u=s.createOscillator();u.type="sawtooth",u.frequency.setValueAtTime(l,a),u.detune.setValueAtTime(p,a);let f=s.createGain();f.gain.setValueAtTime(.45,a),u.connect(f),f.connect(c),this.trackSource(e,u),u.start(a),u.stop(a+n+.14)}}playDrum(e,t,a,n=.08){if(!this.ctx||e.stopped)return;let i=this.ctx;if(a==="kick"){let o=i.createOscillator();o.type="sine",o.frequency.setValueAtTime(132,t),o.frequency.exponentialRampToValueAtTime(42,t+.16);let s=i.createGain();s.gain.setValueAtTime(1e-4,t),s.gain.linearRampToValueAtTime(n,t+.006),s.gain.exponentialRampToValueAtTime(1e-4,t+.22),o.connect(s),s.connect(e.bus),this.trackSource(e,o),o.start(t),o.stop(t+.24)}else if(a==="tom"){let o=i.createOscillator();o.type="triangle",o.frequency.setValueAtTime(185,t),o.frequency.exponentialRampToValueAtTime(76,t+.15);let s=i.createGain();s.gain.setValueAtTime(1e-4,t),s.gain.linearRampToValueAtTime(n,t+.005),s.gain.exponentialRampToValueAtTime(1e-4,t+.19),o.connect(s),s.connect(e.bus),this.trackSource(e,o),o.start(t),o.stop(t+.22)}else if(a==="snare"&&this.noiseBuffer){let o=i.createBufferSource();o.buffer=this.noiseBuffer;let s=i.createBiquadFilter();s.type="bandpass",s.frequency.setValueAtTime(2200,t),s.Q.setValueAtTime(.85,t);let l=i.createGain();l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime(n,t+.004),l.gain.exponentialRampToValueAtTime(1e-4,t+.13),o.connect(s),s.connect(l),l.connect(e.bus),this.trackSource(e,o),o.start(t,Math.random()*2,.15)}else if(a==="hat"&&this.noiseBuffer){let o=i.createBufferSource();o.buffer=this.noiseBuffer;let s=i.createBiquadFilter();s.type="highpass",s.frequency.setValueAtTime(5200,t);let l=i.createGain();l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime(n,t+.002),l.gain.exponentialRampToValueAtTime(1e-4,t+.048),o.connect(s),s.connect(l),l.connect(e.bus),this.trackSource(e,o),o.start(t,Math.random()*2.5,.06)}else if(this.noiseBuffer){let o=i.createBufferSource();o.buffer=this.noiseBuffer;let s=i.createBiquadFilter();s.type="bandpass",s.frequency.setValueAtTime(1600,t),s.Q.setValueAtTime(1.1,t);let l=i.createGain();l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime(n,t+.006),l.gain.exponentialRampToValueAtTime(1e-4,t+.11),o.connect(s),s.connect(l),l.connect(e.bus),this.trackSource(e,o),o.start(t,Math.random()*2.5,.13)}}startWindBed(e,t,a,n,i=0){if(!this.ctx||!this.noiseBuffer||e.stopped)return;let o=this.ctx,s=o.currentTime,l=o.createBufferSource();l.buffer=this.noiseBuffer,l.loop=!0;let c=o.createBiquadFilter();c.type="bandpass",c.frequency.setValueAtTime((a+n)*.5,s),c.Q.setValueAtTime(1.8,s);let d=o.createOscillator();d.type="sine",d.frequency.setValueAtTime(.11+Math.random()*.06,s);let p=o.createGain();p.gain.setValueAtTime((n-a)*.5,s),d.connect(p),p.connect(c.frequency);let u=o.createGain();u.gain.setValueAtTime(1e-4,s),u.gain.linearRampToValueAtTime(t,s+1.8);let f=o.createOscillator();f.type="sine",f.frequency.setValueAtTime(.075+Math.random()*.04,s);let h=o.createGain();h.gain.setValueAtTime(t*.42,s),f.connect(h),h.connect(u.gain),l.connect(c),c.connect(u),this.connectWithPan(e,u,i),this.trackSource(e,l),this.trackSource(e,d),this.trackSource(e,f),l.start(s,Math.random()*2.5),d.start(s),f.start(s)}scheduleDistantThunder(e){let t=()=>{let a=13500+Math.random()*11e3,n=window.setTimeout(()=>{if(!this.isSessionActive(e)||!this.ctx||!this.noiseBuffer)return;let i=this.ctx,o=i.currentTime,s=3.8+Math.random()*1.6,l=(Math.random()-.5)*.9,c=i.createBufferSource();c.buffer=this.noiseBuffer;let d=i.createBiquadFilter();d.type="lowpass",d.frequency.setValueAtTime(210,o),d.frequency.exponentialRampToValueAtTime(72,o+s);let p=i.createOscillator();p.type="sine",p.frequency.setValueAtTime(54+Math.random()*10,o),p.frequency.exponentialRampToValueAtTime(34,o+s*.9);let u=i.createGain();u.gain.setValueAtTime(1e-4,o),u.gain.linearRampToValueAtTime(.036,o+.55),u.gain.exponentialRampToValueAtTime(1e-4,o+s);let f=i.createGain();f.gain.setValueAtTime(1e-4,o),f.gain.linearRampToValueAtTime(.075,o+.48),f.gain.linearRampToValueAtTime(.032,o+1.35),f.gain.linearRampToValueAtTime(.052,o+1.9),f.gain.exponentialRampToValueAtTime(1e-4,o+s),c.connect(d),d.connect(f),p.connect(u),this.connectWithPan(e,f,l),this.connectWithPan(e,u,l),this.trackSource(e,c),this.trackSource(e,p),c.start(o,Math.random()*1.5,s+.1),p.start(o),p.stop(o+s+.1),t()},a);e.ambientTimers.push(n)};t()}runTitle(e){let t=.39473684210526316,a=t*8,n=[0,2,1,3,4,2,3,1];this.startWindBed(e,.012,320,680,0),this.startLookahead(e,t,64,(i,o)=>{let s=Math.floor(i/8),l=i%8,c=Jl[s];l===0&&(this.playPadChord(e,c.notes.slice(0,4),o,a*1.08,.052,680,.72,!1),this.playBass(e,c.root,o,a*.92,.058,!1));let d=n[l]%c.notes.length,p=c.notes[d]+(l===4?12:0),u=(d-2)*.24,f=l===0?.068:l===4?.062:.046;this.playHarp(e,p,o,t*3.8,f,u);let h=Zl.find(g=>g.step===i);h&&this.playBell(e,h.midi,o,h.durSteps*t*1.2,h.gain??.03,s%2?.35:-.35)})}runWorldMap(e){let t=.29411764705882354,a=t*8,n=[{root:41,notes:[53,60,65,69]},{root:48,notes:[55,60,64,67]},{root:38,notes:[50,57,62,65]},{root:46,notes:[53,58,62,65]}],i=[{step:0,midi:72,durSteps:3,gain:.09},{step:3,midi:74,durSteps:1,gain:.07},{step:4,midi:77,durSteps:4,gain:.095},{step:8,midi:76,durSteps:3,gain:.088},{step:11,midi:72,durSteps:1,gain:.07},{step:12,midi:69,durSteps:4,gain:.085},{step:16,midi:74,durSteps:3,gain:.09},{step:19,midi:72,durSteps:1,gain:.072},{step:20,midi:69,durSteps:4,gain:.088},{step:24,midi:70,durSteps:2,gain:.085},{step:26,midi:74,durSteps:2,gain:.09},{step:28,midi:72,durSteps:4,gain:.092}];this.startLookahead(e,t,32,(o,s)=>{let l=Math.floor(o/8),c=o%8,d=n[l];c===0?(this.playPadChord(e,d.notes,s,a*1.05,.055,920,.25,!1),this.playDrum(e,s,"kick",.11)):c===4&&this.playDrum(e,s,"tom",.07),c%2===0&&this.playBass(e,d.root,s,t*1.4,.095,!1);let p=d.notes[c%d.notes.length]+(c>=4?12:0);this.playHarp(e,p,s,t*2.3,.068,(c%4-1.5)*.22);let u=i.find(f=>f.step===o);u&&this.playFlute(e,u.midi,s,u.durSteps*t,u.gain??.088,.08)})}runBattleCliff(e){let n=[{root:38,notes:[50,57,62,65]},{root:34,notes:[53,58,62,65]},{root:36,notes:[55,60,64,67]},{root:33,notes:[52,57,61,64]},{root:38,notes:[50,57,62,65]},{root:41,notes:[53,57,60,65]},{root:43,notes:[55,58,62,67]},{root:33,notes:[52,57,61,67]}],i=[{step:0,midi:69,durSteps:2,gain:.12},{step:2,midi:74,durSteps:2,gain:.125},{step:4,midi:72,durSteps:2,gain:.115},{step:6,midi:69,durSteps:2,gain:.11},{step:8,midi:70,durSteps:3,gain:.12},{step:11,midi:74,durSteps:1,gain:.105},{step:12,midi:77,durSteps:4,gain:.13},{step:16,midi:76,durSteps:2,gain:.125},{step:18,midi:72,durSteps:2,gain:.11},{step:20,midi:74,durSteps:4,gain:.12},{step:24,midi:73,durSteps:3,gain:.118},{step:27,midi:69,durSteps:1,gain:.1},{step:28,midi:76,durSteps:4,gain:.125},{step:32,midi:74,durSteps:2,gain:.125},{step:34,midi:77,durSteps:2,gain:.13},{step:36,midi:76,durSteps:2,gain:.12},{step:38,midi:74,durSteps:2,gain:.115},{step:40,midi:77,durSteps:3,gain:.13},{step:43,midi:81,durSteps:1,gain:.12},{step:44,midi:79,durSteps:4,gain:.135},{step:48,midi:77,durSteps:2,gain:.12},{step:50,midi:74,durSteps:2,gain:.115},{step:52,midi:79,durSteps:4,gain:.128},{step:56,midi:81,durSteps:2,gain:.135},{step:58,midi:79,durSteps:2,gain:.12},{step:60,midi:76,durSteps:4,gain:.13}];this.startLookahead(e,.234375,64,(o,s)=>{let l=Math.floor(o/8),c=o%8,d=n[l];c===0&&this.playPadChord(e,d.notes,s,1.875*1.02,.072,1380,.14,!0),this.playBass(e,d.root+(c%2===1?12:0),s,.234375*.85,c===0||c===4?.14:.095,!0);let p=d.notes[[0,2,1,3,2,3,1,2][c]%d.notes.length]+(c===3||c===7?12:0);this.playPluck(e,p,s,.234375*1.35,c%2===0?.078:.056,(c%4-1.5)*.25,3400),(c===0||c===3||c===4)&&this.playDrum(e,s,"kick",c===0?.19:.14),(c===2||c===6)&&this.playDrum(e,s,"snare",.115),this.playDrum(e,s,"hat",c%2===0?.048:.03);let u=i.find(f=>f.step===o);u&&this.playBrassLead(e,u.midi,s,u.durSteps*.234375*.94,u.gain??.12,.05)})}runBattleBridge(e){let t=.22388059701492538,a=t*8,n=[{root:40,notes:[52,59,64,67]},{root:36,notes:[55,60,64,67]},{root:38,notes:[54,57,62,66]},{root:35,notes:[54,59,63,66]},{root:40,notes:[52,59,64,67]},{root:33,notes:[52,57,60,64]},{root:36,notes:[55,60,64,67]},{root:35,notes:[54,59,63,69]}],i=[{step:0,midi:76,durSteps:2,gain:.125},{step:2,midi:74,durSteps:1,gain:.105},{step:3,midi:71,durSteps:3,gain:.12},{step:6,midi:74,durSteps:2,gain:.115},{step:8,midi:79,durSteps:3,gain:.13},{step:11,midi:76,durSteps:1,gain:.11},{step:12,midi:72,durSteps:4,gain:.122},{step:16,midi:78,durSteps:2,gain:.125},{step:18,midi:74,durSteps:2,gain:.115},{step:20,midi:78,durSteps:2,gain:.125},{step:22,midi:81,durSteps:2,gain:.135},{step:24,midi:79,durSteps:2,gain:.13},{step:26,midi:75,durSteps:2,gain:.12},{step:28,midi:76,durSteps:4,gain:.13}];this.startWindBed(e,.024,340,900,-.25),this.startLookahead(e,t,64,(o,s)=>{let l=Math.floor(o/8),c=o%8,d=n[l];c===0&&this.playPadChord(e,d.notes,s,a*1.02,.072,1460,.12,!0),this.playBass(e,d.root+(c%4===2?7:c%2===1?12:0),s,t*.8,.125,!0);let p=d.notes[(c*2+l)%d.notes.length]+(c>=4?12:0);this.playPluck(e,p,s,t*1.15,.075,c%2===0?-.32:.32,3800),(c===0||c===4||l%2===1&&c===7)&&this.playDrum(e,s,"kick",.185),(c===2||c===6)&&this.playDrum(e,s,"snare",.12),c===5&&l%2===0&&this.playDrum(e,s,"tom",.11),this.playDrum(e,s,"hat",c%2===1?.055:.032);let u=i.find(f=>f.step===o%32);u&&this.playBrassLead(e,u.midi+(o>=32?12:0)*(l===6?1:0),s,u.durSteps*t*.92,u.gain??.12,.04)})}runBattleAltar(e){let t=.21739130434782608,a=t*8,n=Mr,i=[{root:38,notes:[53,57,62,65]},{root:43,notes:[55,59,62,67]},{root:48,notes:[55,60,64,67]},{root:45,notes:[57,60,64,69]},{root:41,notes:[53,57,60,64]},{root:38,notes:[53,57,62,65]},{root:40,notes:[52,56,59,64]},{root:40,notes:[56,59,64,68]}];this.startLookahead(e,t,128,(o,s)=>{let l=o>=64,c=o%64,d=Math.floor(c/8),p=c%8,u=(l?i:n)[d];p===0&&this.playPadChord(e,u.notes,s,a*1.02,.082,l?1680:1380,.1,!0),this.playBass(e,u.root+(p%2===1?12:0),s,t*.82,p===0||p===4?.15:.105,!0);let f=u.notes[[0,2,1,3,2,0,3,2][p]%u.notes.length]+(l||p===3||p===6?12:0);this.playPluck(e,f,s,t*1.25,.078,(p%4-1.5)*.28,3900),(p===0||p===4||l&&p===3)&&this.playDrum(e,s,"kick",.2),(p===2||p===6)&&this.playDrum(e,s,"snare",.13),p===7&&d%4===3&&this.playDrum(e,s,"tom",.125),this.playDrum(e,s,"hat",p%2===0?.05:.036);let h=Er.find(g=>g.step===c);h&&(this.playBrassLead(e,h.midi+(l?5:0),s,h.durSteps*t*.94,.13,.05),l&&this.playHarp(e,h.midi+12,s,h.durSteps*t*1.1,.055,-.28))})}runBattleBoss(e){let t=.20833333333333334,a=t*8,n=[{root:37,notes:[49,56,61,64]},{root:33,notes:[52,57,61,64]},{root:35,notes:[54,59,63,66]},{root:32,notes:[51,56,60,63]}],i=[73,76,75,73,71,73,76,80];this.startLookahead(e,t,32,(o,s)=>{let l=Math.floor(o/8),c=o%8,d=n[l];c===0&&this.playPadChord(e,d.notes,s,a*1.02,.088,1780,.08,!0),this.playBass(e,d.root+(c%2===1?12:0),s,t*.78,.15,!0),(c===0||c===2||c===3||c===4||c===6)&&this.playDrum(e,s,"kick",.21),(c===2||c===6)&&this.playDrum(e,s,"snare",.135),this.playDrum(e,s,"hat",.048),(c%2===0||c===7)&&this.playBrassLead(e,i[c]+(l===3?-1:0),s,t*1.6,.125,.04),this.playPluck(e,d.notes[c%4]+12,s,t*1.05,.072,c%2?.35:-.35,4200)})}runMorning(e){let n=[0,1,2,4,3,2,1,2];this.startWindBed(e,.022,380,920,-.2),this.startLookahead(e,.3125,64,(i,o)=>{let s=Math.floor(i/8),l=i%8,c=Ql[s];l===0?(this.playPadChord(e,c.notes.slice(0,4),o,2.5*1.04,.034,860,.48,!1),this.playBass(e,c.root,o,.3125*3.6,.065,!1)):l===4&&this.playBass(e,c.root+7,o,.3125*3.2,.044,!1);let d=n[l]%c.notes.length,p=c.notes[d]+(l===3||l===7?12:0),u=-.32+d*.16,f=l===0?.06:l===4?.052:.04;this.playHarp(e,p,o,.3125*3.1,f,u);let h=ed.find(g=>g.step===i);h&&this.playFlute(e,h.midi,o,h.durSteps*.3125*.96,h.gain??.07,.1)})}runBreezy(e){let t=.3409090909090909,a=t*8;this.startWindBed(e,.042,240,780,-.35),this.startWindBed(e,.024,620,1420,.35),this.scheduleDistantThunder(e),this.startLookahead(e,t,64,(n,i)=>{let o=Math.floor(n/8),s=n%8,l=td[o];s===0&&(this.playPadChord(e,l.notes.slice(0,4),i,a*1.12,.04,610,.68,!1),this.playBass(e,l.root,i,a*.88,.062,!1));let c=ad.find(p=>p.step===n);if(c)this.playPluck(e,c.midi,i,c.durSteps*t*1.45,c.gain??.056,(n%4-1.5)*.22,2300);else if(s===4){let p=l.notes[1]+12;this.playHarp(e,p,i,t*4,.028,.26)}let d=nd.find(p=>p.step===n);d&&this.playFlute(e,d.midi,i,d.durSteps*t*1.05,d.gain??.036,-.22)})}runSunset(e){let t=.2542372881355932,a=t*8,n=[0,2,1,3,2,0,3,2];this.startWindBed(e,.015,220,560,0),this.startLookahead(e,t,64,(i,o)=>{let s=Math.floor(i/8),l=i%8,c=Mr[s];l===0&&this.playPadChord(e,c.notes,o,a*1.02,s===3||s===7?.062:.05,s===3||s===7?1280:960,.32,!0);let d=l%2===1?12:0,p=l===0||l===4?.095:.062;this.playBass(e,c.root+d,o,t*.88,p,!0);let u=n[l]%c.notes.length,f=c.notes[u]+(l===3||l===6?12:0),h=l===0||l===3||l===6?.054:.036;this.playPluck(e,f,o,t*1.65,h,(u-1.5)*.28,3100),(l===0||l===4||s%2===1&&l===6)&&this.playDrum(e,o,"kick",l===0?.095:.062),(l===2||l===6)&&this.playDrum(e,o,"brush",.034);let g=Er.find(m=>m.step===i);g&&this.playBrassLead(e,g.midi,o,g.durSteps*t*.94,g.gain??.068,.04)})}runVictory(e){if(!this.ctx)return;let t=this.ctx.currentTime+.04,a=[{t:0,notes:[60,65,69],dur:.22,peak:.062},{t:.16,notes:[65,69,72],dur:.24,peak:.068},{t:.34,notes:[69,72,77],dur:.52,peak:.074},{t:.88,notes:[62,65,70,74],dur:.42,peak:.066},{t:1.28,notes:[64,67,72,76],dur:.48,peak:.07},{t:1.78,notes:[62,65,69,74],dur:.46,peak:.068},{t:2.24,notes:[62,67,70,74],dur:.44,peak:.068},{t:2.68,notes:[64,67,72,79],dur:.56,peak:.072},{t:3.24,notes:[53,60,65,69,76,77],dur:4.8,peak:.078}];for(let o of a)if(this.playPadChord(e,o.notes,t+o.t,o.dur,o.peak,1650,.06,o.t<3.2),(o.t===.34||o.t===3.24)&&this.playDrum(e,t+o.t,"kick",.085),o.t>=.34){let s=o.notes[o.notes.length-1];this.playBrassLead(e,s,t+o.t,Math.min(o.dur,1.4),.058,.06)}let n=[53,60,64,65,69,72,76,77,81,84];n.forEach((o,s)=>{this.playHarp(e,o,t+3.26+s*.075,2.2,.052,(s/n.length-.5)*.8)});let i=window.setTimeout(()=>{if(!this.isSessionActive(e)||!this.ctx)return;let o=[{root:41,notes:[53,60,64,69,72]},{root:41,notes:[53,62,67,71,76]},{root:48,notes:[55,60,64,67,71]},{root:41,notes:[53,60,64,69,71]}];this.startLookahead(e,1.25,16,(s,l)=>{let c=Math.floor(s/4),d=s%4,p=o[c];d===0&&(this.playPadChord(e,p.notes.slice(0,4),l,5.4,.044,760,.9,!1),this.playBass(e,p.root,l,4.6,.045,!1));let u=p.notes[(d+c)%p.notes.length]+12;this.playBell(e,u,l+.12,2.4,.024,d%2===0?-.35:.35)})},5200);e.ambientTimers.push(i)}runDefeat(e){if(!this.ctx)return;let t=this.ctx.currentTime+.06;this.startWindBed(e,.02,180,460,0),[{t:0,notes:[50,53,57,62],bass:38,top:74,dur:2.3},{t:2.1,notes:[48,53,57,60],bass:36,top:72,dur:2.3},{t:4.2,notes:[46,53,57,62],bass:34,top:70,dur:2.3},{t:6.3,notes:[45,52,57,62],bass:33,top:69,dur:2.1},{t:8.2,notes:[45,52,55,61],bass:33,top:67,dur:2.1},{t:10.1,notes:[43,50,53,58],bass:31,top:65,dur:2.3},{t:12.2,notes:[40,50,55,58],bass:28,top:64,dur:2.2},{t:14.2,notes:[50,53,57,64],bass:38,top:62,dur:5.5}].forEach((i,o)=>{this.playPadChord(e,i.notes,t+i.t,i.dur,.048,490,.52,!1),this.playBass(e,i.bass,t+i.t,i.dur*.92,.06,!1),this.playFlute(e,i.top,t+i.t+.14,i.dur*.85,.052,o%2===0?-.15:.15),this.playHarp(e,i.notes[2]+12,t+i.t+.55,2.4,.032,.25)});let n=window.setTimeout(()=>{this.isSessionActive(e)&&this.startLookahead(e,2.6,8,(i,o)=>{(i===0||i===4)&&(this.playPadChord(e,[50,57,62],o,10.8,.03,380,1.4,!1),this.playBass(e,38,o,9.6,.042,!1));let s=[69,65,64,62];i%2===0&&this.playHarp(e,s[i/2%s.length],o+.4,3,.024,i%4===0?-.25:.25)})},18200);e.ambientTimers.push(n)}};var yi="./assets/bg/sky-clouds-juno.jpg",Ir=["./assets/bg/title-mural-juno.jpg","./assets/bg/world-map-juno.jpg"],xs=["./assets/bg/stage1-penhasco-clean.jpg","./assets/bg/stage2-ponte-clean.jpg","./assets/bg/stage3-altar-clean.jpg","./assets/bg/stage4-cidadela-clean.jpg","./assets/bg/stage5-santuario-clean.jpg"],ks={stone:"./assets/textures/stone-top.png",grass:"./assets/textures/grass-top.png",sand:"./assets/textures/sand-top.png",water:"./assets/textures/water-top.png",cliff:"./assets/textures/cliff-side.png"},Pr=["stone","grass","cliff"],Wa={knight:"./assets/sprites/knight.png",archer:"./assets/sprites/archer.png",priestess:"./assets/sprites/priestess.png",swordsman:"./assets/sprites/swordsman.png","archer-novice":"./assets/sprites/archer-novice.png",acolyte:"./assets/sprites/acolyte.png",templar:"./assets/sprites/templar.png",monk:"./assets/sprites/monk.png",druid:"./assets/sprites/druid.png","druid-wolf":"./assets/sprites/druid-wolf.png","druid-bear":"./assets/sprites/druid-bear.png",thief:"./assets/sprites/thief.png",assassin:"./assets/sprites/assassin.png",corsair:"./assets/sprites/corsair.png",mage:"./assets/sprites/mage.png",wizard:"./assets/sprites/wizard.png",alchemist:"./assets/sprites/alchemist.png","harpy-wind":"./assets/sprites/harpy-wind.png","harpy-claw":"./assets/sprites/harpy-claw.png","harpy-storm":"./assets/sprites/harpy-storm.png","harpy-queen":"./assets/sprites/harpy-queen.png","stone-golem":"./assets/sprites/stone-golem.png","cloud-mage":"./assets/sprites/cloud-mage.png","shield-warden":"./assets/sprites/shield-warden.png"},ws=Wa,Rr=["swordsman","archer-novice","acolyte","thief","mage"],Ts={pillar:"./assets/props/pillar.png","pillar-broken":"./assets/props/pillar-broken.png",crate:"./assets/props/crate.png",barrel:"./assets/props/barrel.png","barrel-explosive":"./assets/props/barrel-explosive.png","grass-tuft":"./assets/props/grass-tuft.png",boulder:"./assets/props/boulder.png",shrine:"./assets/props/shrine.png"},Ar=["crate","barrel","barrel-explosive","shrine"],St={knight:"./assets/portraits/knight.png",archer:"./assets/portraits/archer.png",priestess:"./assets/portraits/priestess.png",swordsman:"./assets/portraits/swordsman.png","archer-novice":"./assets/portraits/archer-novice.png",acolyte:"./assets/portraits/acolyte.png",templar:"./assets/portraits/templar.png",monk:"./assets/portraits/monk.png",druid:"./assets/portraits/druid.png","druid-wolf":"./assets/portraits/druid-wolf.png","druid-bear":"./assets/portraits/druid-bear.png",thief:"./assets/portraits/thief.png",assassin:"./assets/portraits/assassin.png",corsair:"./assets/portraits/corsair.png",mage:"./assets/portraits/mage.png",wizard:"./assets/portraits/wizard.png",alchemist:"./assets/portraits/alchemist.png","harpy-wind":"./assets/portraits/harpy-wind.png","harpy-claw":"./assets/portraits/harpy-claw.png","harpy-storm":"./assets/portraits/harpy-storm.png","harpy-queen":"./assets/portraits/harpy-queen.png","stone-golem":"./assets/portraits/stone-golem.png","cloud-mage":"./assets/portraits/cloud-mage.png","shield-warden":"./assets/portraits/shield-warden.png"},Br=new WeakMap;function Ka(r){let e=Br.get(r);return e||(e={stageInFlight:new Map,spriteInFlight:new Map,textureInFlight:new Map,propInFlight:new Map,essentialInFlight:null,remainingInFlight:null,attemptedStages:new Set,attemptedSprites:new Set,attemptedTextures:new Set,attemptedProps:new Set,countedKeys:new Set},Br.set(r,e)),e}function Ua(r){return!!(r&&r.complete&&r.naturalWidth>0)}function Ss(r){let e=document.createElement("canvas");e.width=r.naturalWidth||256,e.height=r.naturalHeight||256;let t=e.getContext("2d");return!t||r.naturalWidth===0||r.naturalHeight===0||(t.drawImage(r,0,0),t.globalCompositeOperation="source-in",t.fillStyle="#fff9eb",t.fillRect(0,0,e.width,e.height),t.globalCompositeOperation="source-over"),e}function id(r){return new Promise(e=>{let t=new Image;t.onload=()=>e(t),t.onerror=()=>e(t),t.src=r})}function xt(r,e,t,a){e.countedKeys.has(t)||(e.countedKeys.add(t),r.loadedCount++,r.totalCount<r.loadedCount&&(r.totalCount=r.loadedCount),a?.(r.loadedCount,r.totalCount))}function vi(r,e,t,a,n,i){let o=r[a];if(Ua(o))return i?.(o,!0),Promise.resolve(o);let s=e.get(a);if(s)return s;let l=id(n).then(c=>(r[a]=c,i?.(c,!1),t.add(a),c)).finally(()=>{e.delete(a)});return e.set(a,l),l}function Ms(r,e){let t=Ka(r);return vi(r.textures,t.textureInFlight,t.attemptedTextures,e,ks[e])}function Es(r,e){let t=Ka(r);return vi(r.props,t.propInFlight,t.attemptedProps,e,Ts[e])}async function Lr(r){if(Ua(r.bg))return r.bg;let e=await aa(r,yi);return e&&(r.bg=e),r.bg}function jr(){return{bg:new Image,stageBgs:{},textures:{},sprites:{},spriteFlashes:{},props:{},portraits:{...St},ready:!1,loadedCount:0,totalCount:0}}async function Pn(r,e){let t=ws[e];if(!t){let n=new Image;return r.sprites[e]=n,r.spriteFlashes[e]=Ss(n),n}let a=Ka(r);return vi(r.sprites,a.spriteInFlight,a.attemptedSprites,e,t,(n,i)=>{(!i||!r.spriteFlashes[e])&&(r.spriteFlashes[e]=Ss(n))})}async function aa(r,e){if(!e)return null;let t=Ka(r);return vi(r.stageBgs,t.stageInFlight,t.attemptedStages,e,e)}async function Hr(r,e){let t=r??jr(),a=Ka(t);if(a.essentialInFlight)return a.essentialInFlight;let n=Ir.length+Rr.length+Pr.length+Ar.length;t.totalCount=Math.max(t.totalCount,n);let i=(async()=>{let o=[];for(let s of Ir)o.push(aa(t,s).then(()=>{xt(t,a,`stage:${s}`,e)}));for(let s of Rr)o.push(Pn(t,s).then(()=>{xt(t,a,`sprite:${s}`,e)}));for(let s of Pr)o.push(Ms(t,s).then(()=>{xt(t,a,`tex:${s}`,e)}));for(let s of Ar)o.push(Es(t,s).then(()=>{xt(t,a,`prop:${s}`,e)}));return await Promise.all(o),t.ready=!0,t})().finally(()=>{a.essentialInFlight=null});return a.essentialInFlight=i,i}async function Cs(r,e){let t=Ka(r);if(t.remainingInFlight)return t.remainingInFlight;let a=(async()=>{let n=Object.keys(ks),i=Object.keys(Ts),o=Object.keys(ws),s=n.filter(h=>!Ua(r.textures[h])&&!t.attemptedTextures.has(h)),l=i.filter(h=>!Ua(r.props[h])&&!t.attemptedProps.has(h)),c=o.filter(h=>{let g=Ua(r.sprites[h]);return g&&!r.spriteFlashes[h]&&(r.spriteFlashes[h]=Ss(r.sprites[h])),!g&&!t.attemptedSprites.has(h)}),d=!Ua(r.bg)&&!t.attemptedStages.has(yi),p=xs.filter(h=>!Ua(r.stageBgs[h])&&!t.attemptedStages.has(h)),u=s.length+l.length+c.length+(d?1:0)+p.length;if(u===0){r.ready=!0;return}r.totalCount=Math.max(r.totalCount,t.countedKeys.size+u);let f=[];for(let h of c)f.push(Pn(r,h).then(()=>{xt(r,t,`sprite:${h}`,e)}));for(let h of s)f.push(Ms(r,h).then(()=>{xt(r,t,`tex:${h}`,e)}));for(let h of l)f.push(Es(r,h).then(()=>{xt(r,t,`prop:${h}`,e)}));d&&f.push(Lr(r).then(()=>{xt(r,t,`bg:${yi}`,e)})),await Promise.all(f),p.length>0&&await Promise.all(p.map(h=>aa(r,h).then(()=>{xt(r,t,`stage:${h}`,e)}))),r.ready=!0})().finally(()=>{t.remainingInFlight=null});return t.remainingInFlight=a,a}async function Dr(r){let e=jr(),t=Object.keys(ks),a=Object.keys(ws),n=Object.keys(Ts);e.totalCount=1+xs.length+t.length+a.length+n.length;let i=Ka(e),o=[];o.push(Lr(e).then(()=>{xt(e,i,`bg:${yi}`,r)}));for(let s of xs)o.push(aa(e,s).then(()=>{xt(e,i,`stage:${s}`,r)}));for(let s of t)o.push(Ms(e,s).then(()=>{xt(e,i,`tex:${s}`,r)}));for(let s of a)o.push(Pn(e,s).then(()=>{xt(e,i,`sprite:${s}`,r)}));for(let s of n)o.push(Es(e,s).then(()=>{xt(e,i,`prop:${s}`,r)}));return await Promise.all(o),e.ready=!0,e}var Rn={morning:{skyWashTop:"rgba(255, 246, 214, 0.08)",skyWashMid:"rgba(214, 234, 255, 0.02)",skyWashBot:"rgba(186, 214, 242, 0.07)",horizonGlow:"rgba(255, 241, 192, 0.24)",horizonY:.56,horizonSpan:.34,rimGlowColor:"rgba(255, 238, 178, 0.16)",cloudFarRGB:[255,250,238],cloudMidTopRGB:[255,248,226],cloudMidBotRGB:[176,194,220],fogRGB:[248,246,236],rayColorStart:"rgba(255, 240, 186, 0.42)",rayColorMid:"rgba(255, 228, 152, 0.14)",rayColorEnd:"rgba(255, 224, 148, 0)",sunBloomInner:"rgba(255, 246, 206, 0.30)",sunBloomMid:"rgba(255, 228, 156, 0.09)",moteRGB:[255,248,214],moteAltRGB:[255,222,134],featherPrimary:"#fcf7ea",featherSecondary:"#f7dfa0",featherQuill:"rgba(168, 144, 102, 0.48)",petalColors:["#fff6d6","#fae0a2","#f7f2e6"],filmicTopLeft:"rgba(255, 236, 176, 0.055)",filmicBotRight:"rgba(34, 58, 92, 0.065)",vignetteColor:"rgba(16, 26, 44, 0.28)",vignetteInner:.34,vignetteOuter:.78,birdColor:"rgba(54, 70, 96, 0.62)",waterCausticColor:"rgba(202, 250, 255, 0.42)",waterHighlightColor:"rgba(255, 252, 230, 0.66)",sprayTintRGB:[244,252,255]},breezy:{skyWashTop:"rgba(72, 114, 162, 0.18)",skyWashMid:"rgba(116, 160, 204, 0.08)",skyWashBot:"rgba(64, 98, 140, 0.16)",horizonGlow:"rgba(168, 216, 244, 0.20)",horizonY:.58,horizonSpan:.32,rimGlowColor:"rgba(176, 226, 252, 0.12)",cloudFarRGB:[204,226,246],cloudMidTopRGB:[226,242,255],cloudMidBotRGB:[92,122,160],fogRGB:[212,230,244],rayColorStart:"rgba(206, 240, 255, 0.38)",rayColorMid:"rgba(144, 210, 244, 0.12)",rayColorEnd:"rgba(128, 198, 236, 0)",sunBloomInner:"rgba(206, 242, 255, 0.22)",sunBloomMid:"rgba(142, 202, 238, 0.07)",moteRGB:[222,244,255],moteAltRGB:[152,214,246],featherPrimary:"#e6f3fc",featherSecondary:"#b9daf0",featherQuill:"rgba(76, 108, 138, 0.45)",petalColors:["#e0f2fe","#bae6fd","#cbd5e1"],filmicTopLeft:"rgba(182, 226, 252, 0.045)",filmicBotRight:"rgba(18, 36, 68, 0.11)",vignetteColor:"rgba(12, 22, 42, 0.38)",vignetteInner:.31,vignetteOuter:.76,birdColor:"rgba(42, 62, 88, 0.52)",waterCausticColor:"rgba(196, 244, 255, 0.46)",waterHighlightColor:"rgba(232, 250, 255, 0.68)",sprayTintRGB:[224,244,255]},sunset:{skyWashTop:"rgba(98, 46, 92, 0.16)",skyWashMid:"rgba(228, 118, 76, 0.11)",skyWashBot:"rgba(74, 34, 72, 0.18)",horizonGlow:"rgba(255, 168, 92, 0.32)",horizonY:.54,horizonSpan:.38,rimGlowColor:"rgba(255, 164, 96, 0.24)",cloudFarRGB:[255,198,164],cloudMidTopRGB:[255,206,128],cloudMidBotRGB:[122,58,104],fogRGB:[255,208,180],rayColorStart:"rgba(255, 192, 104, 0.50)",rayColorMid:"rgba(248, 116, 86, 0.18)",rayColorEnd:"rgba(194, 72, 92, 0)",sunBloomInner:"rgba(255, 194, 102, 0.36)",sunBloomMid:"rgba(244, 112, 76, 0.13)",moteRGB:[255,226,138],moteAltRGB:[255,146,82],featherPrimary:"#ffe3bc",featherSecondary:"#fca88a",featherQuill:"rgba(128, 62, 58, 0.45)",petalColors:["#ffda85","#ff9f72","#ffb89e"],filmicTopLeft:"rgba(255, 182, 98, 0.085)",filmicBotRight:"rgba(42, 16, 56, 0.13)",vignetteColor:"rgba(28, 12, 34, 0.42)",vignetteInner:.3,vignetteOuter:.75,birdColor:"rgba(72, 32, 58, 0.58)",waterCausticColor:"rgba(255, 222, 178, 0.42)",waterHighlightColor:"rgba(255, 240, 192, 0.70)",sprayTintRGB:[255,232,214]}},Vt=Math.PI*2,sd=32,$r=96;function mn(r,e,t){return r<e?e:r>t?t:r}function te(r){let e=Math.imul(r^2654435769,2246822507);return e=Math.imul(e^e>>>13,3266489909),((e^e>>>16)>>>0)/4294967296}function xi(r,e,t){let a=Math.imul(r|0,374761393)+Math.imul(e|0,668265263)+Math.imul(t|0,1442695041);return a=Math.imul(a^a>>>13,1274126177),((a^a>>>16)>>>0)/4294967296}function ya(r,e,t,a,n){let i=document.createElement("canvas");i.width=r,i.height=r;let o=i.getContext("2d");if(o){let s=r*.5,l=o.createRadialGradient(s,s,r*.02,s,s,s);l.addColorStop(0,`rgba(${e[0]}, ${e[1]}, ${e[2]}, ${t})`),l.addColorStop(a,`rgba(${e[0]}, ${e[1]}, ${e[2]}, ${n})`),l.addColorStop(1,`rgba(${e[0]}, ${e[1]}, ${e[2]}, 0)`),o.fillStyle=l,o.fillRect(0,0,r,r)}return i}function od(r){let e=document.createElement("canvas");e.width=r,e.height=r;let t=e.getContext("2d");if(t){let a=r*.5,n=t.createRadialGradient(a,a,0,a,a,a*.8);n.addColorStop(0,"rgba(255, 255, 255, 0.95)"),n.addColorStop(.28,"rgba(255, 255, 255, 0.42)"),n.addColorStop(1,"rgba(255, 255, 255, 0)"),t.fillStyle=n,t.fillRect(0,0,r,r),t.fillStyle="rgba(255, 255, 255, 0.95)",t.beginPath();let i=a*.92,o=a*.14;for(let s=0;s<8;s++){let l=s*Math.PI/4,c=s%2===0?i:o,d=a+Math.cos(l)*c,p=a+Math.sin(l)*c;s===0?t.moveTo(d,p):t.lineTo(d,p)}t.closePath(),t.fill()}return e}function rd(r,e,t,a,n){let i=document.createElement("canvas");i.width=r,i.height=e;let o=i.getContext("2d");if(!o)return i;let s=o.createLinearGradient(0,0,0,e);s.addColorStop(0,t),s.addColorStop(.45,a),s.addColorStop(1,n),o.fillStyle=s;let l=12,c=r*.5;for(let d=0;d<l;d++){let p=1-d/l,u=r*(.04+.17*p),f=r*(.08+.42*p);o.globalAlpha=.16*(.55+.45*(1-p)),o.beginPath(),o.moveTo(c-u,0),o.lineTo(c+u,0),o.lineTo(c+f,e),o.lineTo(c-f,e),o.closePath(),o.fill()}return o.globalAlpha=1,i}function qr(r,e){let t=[];return e?(t.push({ox:.03,oy:.16,rx:.42,ry:.28,isHighlight:!1}),t.push({ox:-.22+(te(r+1)-.5)*.06,oy:.14,rx:.28,ry:.23,isHighlight:!1}),t.push({ox:.24+(te(r+2)-.5)*.06,oy:.17,rx:.26,ry:.21,isHighlight:!1}),t.push({ox:-.1+(te(r+3)-.5)*.08,oy:-.09,rx:.3,ry:.26,isHighlight:!0}),t.push({ox:.14+(te(r+4)-.5)*.08,oy:-.03,rx:.26,ry:.22,isHighlight:!0})):(t.push({ox:0,oy:0,rx:.48,ry:.26,isHighlight:!0}),t.push({ox:-.28,oy:.04,rx:.28,ry:.18,isHighlight:!0}),t.push({ox:.28,oy:-.03,rx:.3,ry:.19,isHighlight:!0})),t}var Si=class{constructor(){k(this,"width",1280);k(this,"height",720);k(this,"lastTheme","morning");k(this,"hasDOM",typeof document<"u");k(this,"farClouds",[]);k(this,"midClouds",[]);k(this,"fogBands",[]);k(this,"godRays",[]);k(this,"birds",[]);k(this,"windStreaks",[]);k(this,"bgParticles",[]);k(this,"fgParticles",[]);k(this,"wfPuffs",[]);k(this,"wfDrops",[]);k(this,"lightningCooldown",4.6);k(this,"lightningT",-1);k(this,"lightningDur",.72);k(this,"lightningX",.35);k(this,"lightningY",.22);k(this,"lightningIntensity",0);k(this,"themeStamps",new Map);k(this,"sparkleStamp",null);k(this,"whiteSprayStamp",null);k(this,"cachedGrads",null);k(this,"lightningGradCache",null);this.initPools()}initPools(){for(let t=0;t<8;t++)this.farClouds.push({x:-.25+t/8*1.48+(te(t*11+3)-.5)*.12,y:.06+te(t*17+5)*.52,w:.32+te(t*23+7)*.26,h:.09+te(t*29+11)*.07,speed:.0045+te(t*31+13)*.0055,alpha:.14+te(t*37+17)*.12,phase:te(t*41+19)*Vt,lobes:qr(100+t*13,!1)});for(let t=0;t<10;t++){let a=t>=5;this.midClouds.push({x:-.28+t%5/5*1.45+(te(t*19+43)-.5)*.14,y:a?.62+te(t*23+47)*.28:.14+te(t*29+53)*.34,w:a?.3+te(t*31+59)*.22:.22+te(t*37+61)*.18,h:a?.16+te(t*41+67)*.1:.11+te(t*43+71)*.08,speed:.009+te(t*47+73)*.011,alpha:a?.26+te(t*53+79)*.14:.2+te(t*59+83)*.12,phase:te(t*61+89)*Vt,lobes:qr(300+t*17,!0)})}for(let t=0;t<9;t++)this.fogBands.push({x:-.2+t/9*1.35+(te(t*13+97)-.5)*.12,y:.78+te(t*19+101)*.24,w:.36+te(t*23+103)*.26,h:.14+te(t*29+107)*.1,speed:.011+te(t*31+109)*.012,alpha:.18+te(t*37+113)*.14,bobAmp:.006+te(t*41+127)*.008,phase:te(t*43+131)*Vt});let e=[[-.08,.16,.56,.16,0],[.08,.11,.58,.22,1.3],[.24,.2,.54,.15,2.7],[.42,.09,.6,.18,4],[.57,.13,.57,.11,5.2]];for(let t=0;t<e.length;t++){let[a,n,i,o,s]=e[t];this.godRays.push({xFrac:a,widthFrac:n,angle:i,baseAlpha:o,driftSpeed:.14+t*.035,driftAmp:.016+t%3*.008,pulseSpeed:.38+t*.09,phase:s})}for(let t=0;t<7;t++){let a=t<4?0:.42;this.birds.push({x:(.18+a+t%4*.042)%1.05,y:(t<4?.16:.27)+(te(t*17+211)-.5)*.08,scale:.65+te(t*23+223)*.55,speed:.016+te(t*29+227)*.011,flapSpeed:3.1+te(t*31+229)*1.1,glideFreq:.35+te(t*37+233)*.22,phase:te(t*41+239)*Vt,depthAlpha:.42+te(t*43+241)*.35,bobAmp:.004+te(t*47+251)*.004})}for(let t=0;t<16;t++){let a=2.4+te(t*19+307)*2.2;this.windStreaks.push({x:te(t*23+311)*1.3-.2,y:.06+te(t*29+313)*.86,len:.11+te(t*31+317)*.14,speed:.16+te(t*37+331)*.18,curveAmp:.008+te(t*41+337)*.018,curveFreq:1.4+te(t*43+347)*1.4,thickness:.9+te(t*47+349)*1.3,life:te(t*53+353)*a,maxLife:a,phase:te(t*59+359)*Vt})}for(let t=0;t<42;t++){let a=t%5===0;this.bgParticles.push({x:te(t*11+401),y:te(t*13+409),size:a?2.4+te(t*17+419)*1.8:1+te(t*19+421)*1.8,vx:.004+te(t*23+431)*.012,vy:-.005-te(t*29+433)*.012,alpha:.22+te(t*31+439)*.44,phase:te(t*37+443)*Vt,spinSpeed:.6+te(t*41+449)*1.1,kind:a?"ember":"mote",tintVariant:t%3})}for(let t=0;t<16;t++){let a=t<7?"feather":t<12?"petal":"bokeh";this.fgParticles.push({x:te(t*17+503),y:te(t*19+509),size:a==="bokeh"?14+te(t*23+521)*16:a==="feather"?9+te(t*29+523)*7:6+te(t*31+541)*5,vx:a==="bokeh"?.016+te(t*37+547)*.018:.018+te(t*37+547)*.024,vy:a==="feather"?.014+te(t*41+557)*.014:-.009-te(t*41+557)*.016,alpha:a==="bokeh"?.14+te(t*43+563)*.12:.42+te(t*43+563)*.3,phase:te(t*47+569)*Vt,spinSpeed:.9+te(t*53+571)*1.2,kind:a,tintVariant:t%3})}for(let t=0;t<10;t++)this.wfPuffs.push({ox:(te(t*13+601)-.5)*.92,speed:.42+te(t*17+607)*.34,phase:t/10+te(t*19+613)*.08,sizeMin:.24+te(t*23+617)*.16,sizeMax:.58+te(t*29+619)*.28,riseFrac:.18+te(t*31+631)*.32,driftAmp:.08+te(t*37+641)*.12,alpha:.28+te(t*41+643)*.22});for(let t=0;t<18;t++)this.wfDrops.push({ox:(te(t*11+701)-.5)*.88,speed:.85+te(t*13+709)*.72,phase:te(t*17+719),vx:(te(t*19+727)-.5)*.34,dropLen:.55+te(t*23+733)*.78,size:1.4+te(t*29+739)*2.2,glint:t%4===0})}ensureStamps(e){if(!this.hasDOM)return null;this.sparkleStamp||(this.sparkleStamp=od(sd)),this.whiteSprayStamp||(this.whiteSprayStamp=ya($r,[246,252,255],.78,.45,.26));let t=this.themeStamps.get(e);if(!t){let a=Rn[e];t={cloudFar:ya(128,a.cloudFarRGB,.58,.46,.24),cloudMidTop:ya(128,a.cloudMidTopRGB,.72,.5,.28),cloudMidBot:ya(128,a.cloudMidBotRGB,.54,.52,.2),fog:ya(128,a.fogRGB,.56,.54,.2),mote:ya(48,a.moteRGB,.96,.34,.36),moteAlt:ya(48,a.moteAltRGB,.92,.36,.32),bokeh:ya(64,a.moteRGB,.48,.68,.26),spray:ya($r,a.sprayTintRGB,.78,.48,.26),godRay:rd(160,256,a.rayColorStart,a.rayColorMid,a.rayColorEnd)},this.themeStamps.set(e,t)}return t}ensureGradients(e,t,a,n){if(this.cachedGrads&&this.cachedGrads.w===t&&this.cachedGrads.h===a&&this.cachedGrads.theme===n)return this.cachedGrads;let i=Rn[n],o=e.createLinearGradient(0,0,0,a);o.addColorStop(0,i.skyWashTop),o.addColorStop(.5,i.skyWashMid),o.addColorStop(1,i.skyWashBot);let s=e.createLinearGradient(0,0,t,a);s.addColorStop(0,i.rimGlowColor.replace(/[\d.]+\)$/,"0.07)")),s.addColorStop(.55,"rgba(0,0,0,0)"),s.addColorStop(1,i.skyWashBot.replace(/[\d.]+\)$/,"0.05)"));let l=a*i.horizonY,c=a*i.horizonSpan,d=e.createLinearGradient(0,l-c,0,l+c);d.addColorStop(0,"rgba(0,0,0,0)"),d.addColorStop(.5,i.horizonGlow),d.addColorStop(1,"rgba(0,0,0,0)");let p=e.createRadialGradient(-t*.04,a*.42,t*.02,-t*.04,a*.42,t*.56);p.addColorStop(0,i.rimGlowColor),p.addColorStop(.55,i.rimGlowColor.replace(/[\d.]+\)$/,"0.05)")),p.addColorStop(1,"rgba(0,0,0,0)");let u=e.createRadialGradient(t*.04,a*.02,8,t*.04,a*.02,Math.max(t,a)*.62);u.addColorStop(0,i.sunBloomInner),u.addColorStop(.38,i.sunBloomMid),u.addColorStop(1,"rgba(0,0,0,0)");let f=e.createLinearGradient(0,0,t,a);f.addColorStop(0,i.filmicTopLeft),f.addColorStop(.48,"rgba(0,0,0,0)"),f.addColorStop(1,i.filmicBotRight);let h=e.createRadialGradient(t*.5,a*.47,Math.max(t,a)*i.vignetteInner,t*.5,a*.5,Math.max(t,a)*i.vignetteOuter);return h.addColorStop(0,"rgba(0,0,0,0)"),h.addColorStop(1,i.vignetteColor),this.cachedGrads={w:t,h:a,theme:n,skyWash:o,skyWashPainted:s,horizon:d,rimGlow:p,sunBloom:u,filmic:f,vignette:h},this.cachedGrads}resize(e,t){let a=Math.max(1,e),n=Math.max(1,t);(a!==this.width||n!==this.height)&&(this.width=a,this.height=n,this.cachedGrads=null,this.lightningGradCache=null)}update(e,t,a){let n=mn(e,0,.1);a!==this.lastTheme&&(this.lastTheme=a,this.lightningT=-1,this.lightningIntensity=0,this.lightningCooldown=4.6);let i=a==="breezy"?2.1:a==="sunset"?.92:1;for(let o=0;o<this.farClouds.length;o++){let s=this.farClouds[o];s.x+=s.speed*i*n,s.x-s.w*.6>1.25&&(s.x=-.25-s.w*.6)}for(let o=0;o<this.midClouds.length;o++){let s=this.midClouds[o];s.x+=s.speed*i*n,s.x-s.w*.6>1.25&&(s.x=-.25-s.w*.6)}for(let o=0;o<this.fogBands.length;o++){let s=this.fogBands[o];s.x+=s.speed*i*n,s.x-s.w*.6>1.22&&(s.x=-.22-s.w*.6)}if(a==="morning")for(let o=0;o<this.birds.length;o++){let s=this.birds[o];s.x+=s.speed*n,s.x>1.12&&(s.x=-.1-o%3*.035)}if(a==="breezy"){for(let o=0;o<this.windStreaks.length;o++){let s=this.windStreaks[o];s.x+=s.speed*n,s.life+=n,(s.life>=s.maxLife||s.x-s.len>1.2)&&(s.life=0,s.x=-s.len-.08,s.y=.06+te(o*37+Math.floor(t*10)|0)*.86)}if(this.lightningT>=0)if(this.lightningT+=n,this.lightningT>=this.lightningDur)this.lightningT=-1,this.lightningIntensity=0,this.lightningCooldown=7.5+Math.random()*6;else{let o=this.lightningT/this.lightningDur,s=Math.exp(-Math.pow((o-.14)/.1,2)),l=.56*Math.exp(-Math.pow((o-.42)/.14,2));this.lightningIntensity=Math.min(1,s+l)}else this.lightningCooldown-=n,this.lightningCooldown<=0&&(this.lightningT=0,this.lightningX=.18+Math.random()*.64,this.lightningY=.08+Math.random()*.28)}else this.lightningIntensity=0;for(let o=0;o<this.bgParticles.length;o++){let s=this.bgParticles[o];a==="sunset"?(s.x+=(s.vx*.55+Math.sin(t*.9+s.phase)*.008)*n,s.y+=(s.vy*1.45-.008)*n):a==="breezy"?(s.x+=s.vx*3.1*n,s.y+=(s.vy*.35+Math.sin(t*2.2+s.phase)*.008)*n):(s.x+=(s.vx*.8+Math.sin(t*.7+s.phase)*.005)*n,s.y+=s.vy*.65*n),s.x>1.05?s.x=-.05:s.x<-.05&&(s.x=1.05),s.y>1.05?s.y=-.05:s.y<-.05&&(s.y=1.05)}for(let o=0;o<this.fgParticles.length;o++){let s=this.fgParticles[o];a==="sunset"?(s.x+=(s.vx*.55+Math.sin(t*1.15+s.phase)*.012)*n,s.y+=(s.kind==="feather"?-.018:-.022)*n):a==="breezy"?(s.x+=s.vx*2.8*n,s.y+=(Math.sin(t*2.3+s.phase)*.018+.008)*n):(s.x+=(s.vx*.85+Math.sin(t*1.45+s.phase)*.014)*n,s.y+=(s.kind==="bokeh"?-.008:.016)*n),s.x>1.08?s.x=-.08:s.x<-.08&&(s.x=1.08),s.y>1.08?s.y=-.08:s.y<-.08&&(s.y=1.08)}}drawBehindBoard(e,t,a,n,i,o,s,l){this.resize(t,a),this.lastTheme=i;let c=Rn[i],d=this.ensureGradients(e,t,a,i),p=this.ensureStamps(i),u=l?.36:1;if(e.save(),e.fillStyle=l?d.skyWashPainted:d.skyWash,e.fillRect(0,0,t,a),(i==="sunset"||!l)&&(e.globalAlpha=l?.42:1,e.fillStyle=d.horizon,e.fillRect(0,0,t,a),e.globalAlpha=1),i==="breezy"&&this.lightningIntensity>.005){let f=this.lightningX*t+o*.05,h=this.lightningY*a+s*.04,g=Math.max(t,a)*.42;if(!this.lightningGradCache||this.lightningGradCache.w!==t||this.lightningGradCache.h!==a){let m=e.createRadialGradient(0,0,g*.04,0,0,g);m.addColorStop(0,"rgba(220, 242, 255, 0.92)"),m.addColorStop(.36,"rgba(154, 206, 248, 0.42)"),m.addColorStop(1,"rgba(110, 168, 224, 0)"),this.lightningGradCache={w:t,h:a,grad:m}}e.save(),e.globalCompositeOperation="screen",e.globalAlpha=this.lightningIntensity*(l?.16:.25),e.translate(f,h),e.scale(1.35,.85),e.fillStyle=this.lightningGradCache.grad,e.beginPath(),e.arc(0,0,g,0,Vt),e.fill(),e.restore()}if(p){let f=o*.05,h=s*.04;for(let g=0;g<this.farClouds.length;g++){let m=this.farClouds[g],S=m.x*t+f,y=m.y*a+h+Math.sin(n*.25+m.phase)*a*.006,w=m.w*t,E=m.h*a;e.globalAlpha=m.alpha*(l?.42:1);for(let P=0;P<m.lobes.length;P++){let R=m.lobes[P],T=R.rx*2*w,v=R.ry*2*E;e.drawImage(p.cloudFar,S+R.ox*w-T*.5,y+R.oy*E-v*.5,T,v)}}}if(i==="morning"){let f=o*.07,h=s*.05;e.save(),e.strokeStyle=c.birdColor,e.lineCap="round",e.lineJoin="round";for(let g=0;g<this.birds.length;g++){let m=this.birds[g],y=Math.sin(n*m.glideFreq+m.phase)>.15?.18:1,w=Math.sin(n*m.flapSpeed+m.phase)*y,E=m.x*t+f,P=m.y*a+h+Math.sin(n*.7+m.phase)*a*m.bobAmp,R=(5.8+m.scale*4.5)*(Math.min(t,a)/720);e.globalAlpha=m.depthAlpha*(l?.78:.92),e.lineWidth=Math.max(1,R*.16),this.traceBirdWings(e,E,P,R,w),e.stroke()}e.restore()}if(p){let f=o*.13,h=s*.1,g=i==="breezy"?this.lightningIntensity*.14:0;for(let m=0;m<this.midClouds.length;m++){let S=this.midClouds[m],y=S.x*t+f,w=S.y*a+h+Math.sin(n*.34+S.phase)*a*.008,E=S.w*t,P=S.h*a,R=mn(S.alpha*u+g*(1-S.y),0,.8);for(let T=0;T<S.lobes.length;T++){let v=S.lobes[T],A=v.rx*2*E,C=v.ry*2*P;e.globalAlpha=v.isHighlight?R:R*.78,e.drawImage(v.isHighlight?p.cloudMidTop:p.cloudMidBot,y+v.ox*E-A*.5,w+v.oy*P-C*.5,A,C)}}}if(p){let f=o*.18,h=s*.14;for(let g=0;g<this.fogBands.length;g++){let m=this.fogBands[g],S=m.x*t+f,y=m.y*a+h+Math.sin(n*.42+m.phase)*a*m.bobAmp,w=m.w*t,E=m.h*a;e.globalAlpha=m.alpha*(l?.52:1),e.drawImage(p.fog,S-w*.5,y-E*.5,w,E)}}if(p){let f=o*.1,h=s*.08;e.globalCompositeOperation=i==="sunset"?"screen":"source-over";for(let g=0;g<this.bgParticles.length;g++){let m=this.bgParticles[g],S=m.x*t+f,y=m.y*a+h,w=.62+.38*Math.sin(n*(i==="sunset"?2.6:1.9)+m.phase),E=m.alpha*w*(i==="breezy"?.72:1),P=i==="sunset"&&m.kind==="ember"?m.size*5.2:m.size*4;e.globalAlpha=E;let R=m.tintVariant===0?p.moteAlt:p.mote;e.drawImage(R,S-P*.5,y-P*.5,P,P)}}i==="sunset"&&(e.globalCompositeOperation="screen",e.globalAlpha=l?.55:.85,e.fillStyle=d.rimGlow,e.fillRect(0,0,t,a)),e.restore()}drawInFrontOfBoard(e,t,a,n,i){this.resize(t,a),this.lastTheme=i;let o=Rn[i],s=this.ensureGradients(e,t,a,i),l=this.ensureStamps(i);e.save(),e.save(),e.globalCompositeOperation="screen";let c=.9+Math.sin(n*.55)*.1;if(e.globalAlpha=c,e.fillStyle=s.sunBloom,e.fillRect(0,0,t,a),l){let d=Math.hypot(t,a)*1.18,p=i==="sunset"?1.55:i==="breezy"?1.15:1.32,u=i==="breezy"?this.lightningIntensity*.34:0;for(let f=0;f<this.godRays.length;f++){let h=this.godRays[f],g=Math.sin(n*h.driftSpeed+h.phase)*h.driftAmp,m=.65+.35*Math.sin(n*h.pulseSpeed+h.phase),S=(h.xFrac+g)*t,y=-a*.14,w=h.widthFrac*t*2.55;e.save(),e.translate(S,y),e.rotate(-h.angle+g*.15),e.globalAlpha=mn(h.baseAlpha*m*p+u,0,.58),e.drawImage(l.godRay,-w*.5,0,w,d),e.restore()}}if(e.restore(),i==="breezy"){e.save(),e.lineCap="round";for(let d=0;d<this.windStreaks.length;d++){let p=this.windStreaks[d],u=p.life/p.maxLife,f=Math.sin(mn(u,0,1)*Math.PI);if(f<=.02)continue;let h=p.x*t,g=h+p.len*t,m=p.y*a+Math.sin(n*1.2+p.phase)*a*.014,S=p.curveAmp*a,y=Math.sin(n*p.curveFreq+p.phase)*S,w=Math.cos(n*p.curveFreq*.8+p.phase)*S,E=-p.len*a*.08;e.strokeStyle=d%3===0?"rgba(226, 246, 255, 0.9)":"rgba(182, 224, 248, 0.82)",e.lineWidth=p.thickness,e.globalAlpha=f*(d%4===0?.24:.14),e.beginPath(),e.moveTo(h,m),e.bezierCurveTo(h+(g-h)*.34,m+y+E*.3,h+(g-h)*.68,m-w+E*.7,g,m+E),e.stroke()}e.restore()}else i==="sunset"&&(e.save(),e.globalCompositeOperation="screen",e.globalAlpha=.28+Math.sin(n*.6)*.05,e.fillStyle=s.rimGlow,e.fillRect(0,0,t,a),e.restore());for(let d=0;d<this.fgParticles.length;d++){let p=this.fgParticles[d],u=p.x*t,f=p.y*a,h=.78+.22*Math.sin(n*1.8+p.phase);if(p.kind==="bokeh"){if(l){e.save(),e.globalCompositeOperation="screen",e.globalAlpha=p.alpha*h*(i==="sunset"?1.25:.95);let g=p.size*(i==="sunset"?2.5:2.1);e.drawImage(l.bokeh,u-g*.5,f-g*.5,g,g),e.restore()}}else if(p.kind==="feather")if(i==="sunset")this.drawSunPetal(e,u,f,p.size*.85,n*p.spinSpeed+p.phase,o.petalColors[p.tintVariant],p.alpha*h,l);else{let g=Math.sin(n*p.spinSpeed+p.phase)*.68+(i==="breezy"?-.18:.34),m=p.tintVariant===1?o.featherSecondary:o.featherPrimary;e.save(),e.globalAlpha=p.alpha*h*(i==="breezy"?.78:1),e.translate(u,f),e.rotate(g),this.traceFeather(e,p.size,m,o.featherQuill),e.restore()}else if(i==="sunset")this.drawSunPetal(e,u,f,p.size,n*p.spinSpeed*1.2+p.phase,o.petalColors[p.tintVariant],p.alpha*h,l);else if(i==="morning"&&l){e.save(),e.globalCompositeOperation="screen",e.globalAlpha=p.alpha*h*.85;let g=p.size*2.2;e.drawImage(p.tintVariant===0?l.moteAlt:l.mote,u-g*.5,f-g*.5,g,g),e.restore()}else if(i==="breezy"&&l){e.save(),e.globalCompositeOperation="screen",e.globalAlpha=p.alpha*h*.55;let g=p.size*2;e.drawImage(l.bokeh,u-g*.5,f-g*.5,g,g),e.restore()}}e.fillStyle=s.filmic,e.fillRect(0,0,t,a),e.fillStyle=s.vignette,e.fillRect(0,0,t,a),e.restore()}drawWaterShimmer(e,t,a,n,i,o,s,l){let c=n*.5,d=i*.5,p=Rn[this.lastTheme];this.ensureStamps(this.lastTheme),e.save(),e.beginPath(),e.moveTo(t,a-d),e.lineTo(t+c,a),e.lineTo(t,a+d),e.lineTo(t-c,a),e.closePath(),e.clip();let u=.12+Math.sin(o*2.3+s*1.15+l*.92)*.06;e.fillStyle=this.lastTheme==="sunset"?`rgba(255, 224, 184, ${u*.85})`:`rgba(176, 240, 250, ${u})`,e.fill(),e.strokeStyle=p.waterCausticColor,e.lineCap="round";for(let f=0;f<3;f++){let h=(o*(.28+f*.07)+s*.31+l*.19+f*.34)%1,g=(h-.5)*i*1.05,m=Math.sin(o*2.6+s*1.7+l*1.3+f*2.1)*d*.18,S=Math.sin(h*Math.PI)*.72;e.globalAlpha=S,e.lineWidth=Math.max(1,i*(.048+(f===1?.022:0))),e.beginPath(),e.moveTo(t-c*.85,a+g+m),e.quadraticCurveTo(t,a+g-m*1.35,t+c*.85,a+g+m*.45),e.stroke()}if(e.globalAlpha=.45,e.strokeStyle=p.waterHighlightColor,e.lineWidth=Math.max(1,i*.04),e.beginPath(),e.moveTo(t-c*.86,a-d*.06),e.lineTo(t,a-d*.9),e.stroke(),this.sparkleStamp)for(let f=0;f<3;f++){let h=(xi(s,l,f*11+3)-.5)*n*.58,g=(xi(s,l,f*17+7)-.5)*i*.52,m=2.1+xi(s,l,f*23+13)*2.2,S=xi(s,l,f*29+19)*Vt,y=Math.sin(o*m+S);if(y>.35){let w=(y-.35)/.65,E=w*w*w,P=Math.max(5,i*(.28+E*.24));e.globalAlpha=E*.92,e.drawImage(this.sparkleStamp,t+h-P*.5,a+g-P*.5,P,P)}}e.restore()}drawPaintedWaterfallFX(e,t,a,n,i){let o=this.ensureStamps(this.lastTheme),s=o?o.spray:this.whiteSprayStamp,l=n*1.42;e.save();let c=5;for(let d=0;d<c;d++){let p=d/(c-1)-.5,u=t+p*n*.78+Math.sin(i*1.6+d*1.4)*n*.04,f=(i*n*1.45+d*l*.27)%l,h=a-n*.06+f*.85,g=n*(.42+d%2*.18),m=Math.sin(mn(f/l,0,1)*Math.PI),S=Math.min(a+l,h+g),y=mn(1-(S-a)/(l*1.12),.12,1);e.strokeStyle=d%2===0?"rgba(244, 252, 255, 0.55)":"rgba(182, 232, 246, 0.42)",e.lineWidth=Math.max(1.2,n*(.045+(d===2?.025:0))),e.lineCap="round",e.globalAlpha=m*y*.85,e.beginPath(),e.moveTo(u,h),e.lineTo(u+Math.sin(i*2.1+d)*n*.025,S),e.stroke()}if(s){e.globalAlpha=.22+Math.sin(i*1.4)*.04;let d=n*1.38,p=n*1.35;e.drawImage(s,t-d*.5,a-n*.14,d,p)}if(e.globalAlpha=.58+Math.sin(i*4.5)*.14,e.strokeStyle="rgba(246, 254, 255, 0.92)",e.lineWidth=Math.max(1.5,n*.075),e.lineCap="round",e.beginPath(),e.moveTo(t-n*.46,a+Math.sin(i*3.8)*n*.02),e.quadraticCurveTo(t,a-n*.05+Math.cos(i*4.2)*n*.025,t+n*.46,a+Math.sin(i*3.4+1.2)*n*.02),e.stroke(),s)for(let d=0;d<this.wfPuffs.length;d++){let p=this.wfPuffs[d],u=(i*p.speed+p.phase)%1,f=Math.sin(u*Math.PI),h=n*(p.sizeMin+(p.sizeMax-p.sizeMin)*u),g=t+p.ox*n+Math.sin(i*1.3+p.phase*Vt)*n*p.driftAmp,m=a-Math.sin(u*Math.PI)*p.riseFrac*n*.42+u*n*.56;e.globalAlpha=p.alpha*f,e.drawImage(s,g-h,m-h,h*2,h*2)}for(let d=0;d<this.wfDrops.length;d++){let p=this.wfDrops[d],u=(i*p.speed+p.phase)%1,f=Math.sin(u*Math.PI),h=t+p.ox*n+p.vx*n*u,g=a-n*.08*Math.sin(u*Math.PI)+u*u*n*p.dropLen;if(p.glint&&this.sparkleStamp&&u<.78){let m=Math.max(5,n*.16*f);e.globalAlpha=f*.85,e.drawImage(this.sparkleStamp,h-m*.5,g-m*.5,m,m)}else{let m=Math.max(1.2,p.size*(n/88));e.globalAlpha=f*.72,e.fillStyle="#f2fcff",e.beginPath(),e.arc(h,g,m,0,Vt),e.fill()}}e.restore()}traceBirdWings(e,t,a,n,i){let o=-n*.58*i,s=o+n*.18*(i>=0?-.4:.9);e.beginPath(),e.moveTo(t-n*1.15,a+s),e.quadraticCurveTo(t-n*.52,a+o-n*.24,t,a),e.quadraticCurveTo(t+n*.52,a+o-n*.24,t+n*1.15,a+s)}traceFeather(e,t,a,n){let i=t*.26;e.fillStyle=a,e.beginPath(),e.moveTo(-t*.9,0),e.quadraticCurveTo(-t*.15,-i*1.45,t*.88,-i*.1),e.quadraticCurveTo(-t*.08,i*1.15,-t*.9,0),e.closePath(),e.fill(),e.strokeStyle=n,e.lineWidth=Math.max(.65,t*.065),e.beginPath(),e.moveTo(-t*1.12,i*.08),e.quadraticCurveTo(0,-i*.18,t*.78,-i*.08),e.stroke()}drawSunPetal(e,t,a,n,i,o,s,l){if(e.save(),l){e.globalCompositeOperation="screen",e.globalAlpha=s*.58;let c=n*3.8;e.drawImage(l.moteAlt,t-c*.5,a-c*.5,c,c)}e.globalCompositeOperation="source-over",e.globalAlpha=s,e.translate(t,a),e.rotate(i),e.fillStyle=o,e.beginPath(),e.moveTo(-n*.9,0),e.quadraticCurveTo(0,-n*.72,n*.92,-n*.08),e.quadraticCurveTo(n*.12,n*.62,-n*.9,0),e.closePath(),e.fill(),e.restore()}};function va(r,e,t){return r<e?e:r>t?t:r}function _r(r){let e=1-r;return 1-e*e*e}function ld(r){return r<.5?2*r*r:1-Math.pow(-2*r+2,2)/2}function Or(r,e,t,a,n,i,o){let s=1-o;return{x:s*s*r+2*s*o*t+o*o*n,y:s*s*e+2*s*o*a+o*o*i,dx:2*s*(t-r)+2*o*(n-t),dy:2*s*(a-e)+2*o*(i-a)}}function Nr(){return{hopStartX:0,hopStartY:0,hopStartZ:0,hopStartOffZ:0,hopEndZ:0,hopEndOffZ:0,hopInitialized:!1,hopSpeed:5.8,scaleVx:0,scaleVy:0,tiltV:0,windupT:0,windupMax:0,lungeDirX:0,lungeDirY:0,lungeMag:0,lungeHeavy:!1,lungePending:!1,castMax:.58,castColor:"#fde68a",pushKind:null,victoryHopT:0,victoryCooldown:.15}}var ki=class{constructor(){k(this,"states",new Map);k(this,"motion",new Map);k(this,"tintCanvas",null);k(this,"tintCtx",null)}clear(){this.states.clear(),this.motion.clear()}get(e){return this.states.get(e)}ensure(e,t,a,n,i=0,o){let s=this.states.get(e);return s||(s={x:t,y:a,z:n,offZ:i,pathQueue:[],hopT:0,hopHeight:15,isLeaping:!1,isPushed:!1,lungeX:0,lungeY:0,recoilX:0,recoilY:0,tilt:0,scaleX:1,scaleY:1,flash:0,flashColor:"#fff9eb",bobSeed:o!==void 0?o:Math.random()*Math.PI*2,fallT:0,fallVx:0,fallVy:0,deathT:0,castT:0,victorious:!1,afterimages:[]},this.states.set(e,s),this.motion.set(e,Nr())),s}ensureMotion(e){let t=this.motion.get(e);return t||(t=Nr(),this.motion.set(e,t)),t}queueMove(e,t,a=!1){if(t.length===0)return;let n=this.states.get(e);n||(n=this.ensure(e,t[0].x,t[0].y,0,0));let i=this.ensureMotion(e),o=t.length>1&&Math.round(n.x)===t[0].x&&Math.round(n.y)===t[0].y?t.slice(1):t.slice();o.length!==0&&(n.pathQueue=o,n.hopT=0,n.isLeaping=a,n.isPushed=!1,i.pushKind=null,i.hopInitialized=!1,a?(n.hopHeight=52,i.hopSpeed=2.55,n.scaleX=1.18,n.scaleY=.8,i.scaleVx=-1.6,i.scaleVy=2.8):(n.hopHeight=15,i.hopSpeed=o.length>3?6.8:5.6))}queuePush(e,t,a){let n=this.states.get(e);n||(n=this.ensure(e,t.x,t.y,0,0));let i=this.ensureMotion(e),o=t.x-n.x,s=t.y-n.y,l=o-s>=0?1:-1;n.pathQueue=[t],n.hopT=0,n.isLeaping=!1,n.isPushed=!0,n.hopHeight=a==="drop"?24:5,i.pushKind=a,i.hopInitialized=!1,i.hopSpeed=a==="drop"?4.2:6.4,n.scaleX=1.2,n.scaleY=.82,n.tilt=-l*(a==="drop"?.24:.16),i.tiltV=l*.4}snap(e,t,a,n,i=0){let o=this.ensure(e,t,a,n,i),s=this.ensureMotion(e);o.x=t,o.y=a,o.z=n,o.offZ=i,o.pathQueue=[],o.hopT=0,o.hopHeight=15,o.isLeaping=!1,o.isPushed=!1,o.lungeX=0,o.lungeY=0,o.recoilX=0,o.recoilY=0,o.tilt=0,o.scaleX=1,o.scaleY=1,o.flash=0,o.fallT=0,o.fallVx=0,o.fallVy=0,o.deathT=0,o.castT=0,o.afterimages=[],s.hopInitialized=!1,s.scaleVx=0,s.scaleVy=0,s.tiltV=0,s.windupT=0,s.windupMax=0,s.lungePending=!1,s.pushKind=null}triggerAttack(e,t,a,n=!1){let i=this.states.get(e);if(!i)return;let o=this.ensureMotion(e),s=Math.hypot(t,a),l=s>.001?t/s:1,c=s>.001?a/s:0;o.lungeDirX=l,o.lungeDirY=c,o.lungeMag=n?26:16,o.lungeHeavy=n,o.windupMax=n?.085:.055,o.windupT=o.windupMax,o.lungePending=!0,i.scaleX=n?1.24:1.16,i.scaleY=n?.76:.84,o.scaleVx=-.5,o.scaleVy=.6,i.tilt=-l*(n?.17:.11),o.tiltV=-l*.4,n&&(i.flash=Math.max(i.flash,.09),i.flashColor="#fef08a")}triggerHurt(e,t,a,n=!1){let i=this.states.get(e);if(!i)return;let o=this.ensureMotion(e),s=Math.hypot(t,a),l=s>.001?t/s:.85,c=s>.001?a/s:-.45,d=n?19:11;i.recoilX+=l*d,i.recoilY+=c*d*.72,i.tilt+=l*(n?.28:.17),o.tiltV+=l*(n?1.2:.6),i.scaleX=n?1.32:1.22,i.scaleY=n?.7:.79,o.scaleVx=-1.2,o.scaleVy=1.6,i.flash=n?.28:.21,i.flashColor=n?"#ffedd5":"#fff9eb"}triggerCast(e,t="#fde68a"){let a=this.states.get(e);if(!a)return;let n=this.ensureMotion(e);n.castMax=.58,n.castColor=t,a.castT=n.castMax,a.scaleX=.89,a.scaleY=1.15,n.scaleVx=.6,n.scaleVy=-.7,a.flash=Math.max(a.flash,.14),a.flashColor=t}triggerRingOut(e,t,a){let n=this.states.get(e);if(!n)return;let i=this.ensureMotion(e),o=Math.hypot(t,a),s=o>.001?t/o:.8,l=o>.001?a/o:.3;n.pathQueue=[],n.isLeaping=!1,n.isPushed=!1,n.fallT=.001,n.fallVx=s*138,n.fallVy=l*48-195,n.flash=Math.max(n.flash,.18),n.flashColor="#fed7aa",n.scaleX=1.16,n.scaleY=.84,i.lungePending=!1,i.windupT=0}triggerDeath(e){let t=this.states.get(e);if(!t||t.fallT>0)return;let a=this.ensureMotion(e);t.pathQueue=[],t.deathT=.001,t.flash=.24,t.flashColor="#f8fafc",t.scaleX=1.2,t.scaleY=.82,t.tilt=.16,a.lungePending=!1,a.windupT=0}setVictory(e){let t=new Set(e),a=0;for(let[n,i]of this.states){let o=this.ensureMotion(n);t.has(n)?(i.victorious||(i.victorious=!0,o.victoryHopT=0,o.victoryCooldown=.06+a*.14),a++):i.victorious=!1}}pushAfterimage(e,t,a,n,i,o){let s=this.states.get(e);s&&(s.afterimages.push({sx:t,sy:a,size:n,flipX:i,alpha:.48,color:o,life:.24,max:.24}),s.afterimages.length>8&&s.afterimages.splice(0,s.afterimages.length-8))}step(e,t,a,n,i,o,s,l,c){let d=this.ensure(e,t,a,n,i),p=this.ensureMotion(e),u=va(o,0,.05),f=0,h=!1,g=0,m=0,S=1;if(d.fallT===0&&d.deathT===0)if(d.pathQueue.length>0){let T=d.pathQueue[0];if(!p.hopInitialized){let F=d.pathQueue.length;p.hopStartX=d.x,p.hopStartY=d.y,p.hopStartZ=d.z,p.hopStartOffZ=d.offZ,p.hopEndZ=F===1?n:d.z+(n-d.z)/F,p.hopEndOffZ=F===1?i:d.offZ+(i-d.offZ)/F,p.hopInitialized=!0}let v=d.pathQueue.length,A=v===1?n:p.hopEndZ,C=v===1?i:p.hopEndOffZ;d.hopT+=u*p.hopSpeed;let q=va(d.hopT,0,1),B=d.isPushed?_r(q):ld(q);d.x=p.hopStartX+(T.x-p.hopStartX)*B,d.y=p.hopStartY+(T.y-p.hopStartY)*B,d.z=p.hopStartZ+(A-p.hopStartZ)*B,d.offZ=p.hopStartOffZ+(C-p.hopStartOffZ)*B,c&&c(d.x,d.y,d.z,d.offZ,d.isLeaping,d.isPushed);let L=l&&!d.isLeaping&&!d.isPushed?d.hopHeight*.42:d.hopHeight;if(f=Math.sin(q*Math.PI)*L,!d.isPushed){let F=T.x-T.y>=p.hopStartX-p.hopStartY?1:-1,J=Math.sin(q*Math.PI)*(d.isLeaping?.14:.06)*F;d.tilt+=(J-d.tilt)*Math.min(1,u*12)}if(d.hopT>=1){let F=d.isLeaping,J=d.isPushed,V=p.pushKind==="drop";d.x=T.x,d.y=T.y,v===1?(d.z=n,d.offZ=i):(d.z=A,d.offZ=C),d.hopT=0,d.pathQueue.shift(),p.hopInitialized=!1,d.pathQueue.length===0&&(d.isLeaping=!1,d.isPushed=!1,p.pushKind=null),F?(d.scaleX=1.32,d.scaleY=.72,p.scaleVx=-1.4,p.scaleVy=1.8,h=!0):J?(d.scaleX=V?1.26:1.16,d.scaleY=V?.76:.86,h=V):l?(d.scaleX=1.06,d.scaleY=.95):(d.scaleX=1.14,d.scaleY=.88,h=!0)}}else{let T=Math.min(1,u*15);d.x+=(t-d.x)*T,d.y+=(a-d.y)*T,d.z+=(n-d.z)*T,d.offZ+=(i-d.offZ)*T}if(p.windupT>0){p.windupT-=u;let T=1-va(p.windupT/Math.max(.001,p.windupMax),0,1),v=Math.sin(T*Math.PI*.5)*(p.lungeHeavy?8.5:5);d.lungeX=-p.lungeDirX*v,d.lungeY=-p.lungeDirY*v*.72,p.windupT<=0&&p.lungePending&&(p.lungePending=!1,d.lungeX=p.lungeDirX*p.lungeMag,d.lungeY=p.lungeDirY*p.lungeMag*.72,d.tilt=p.lungeDirX*(p.lungeHeavy?.25:.17),p.tiltV=p.lungeDirX*.8,d.scaleX=p.lungeHeavy?1.28:1.18,d.scaleY=p.lungeHeavy?.78:.86,p.scaleVx=-1.6,p.scaleVy=1.4)}else{let T=Math.pow(.0015,u);d.lungeX*=T,d.lungeY*=T}let y=Math.pow(.0025,u);if(d.recoilX*=y,d.recoilY*=y,d.fallT===0){let T=(1-d.scaleX)*240-p.scaleVx*19,v=(1-d.scaleY)*240-p.scaleVy*19;p.scaleVx+=T*u,p.scaleVy+=v*u,d.scaleX=va(d.scaleX+p.scaleVx*u,.55,1.55),d.scaleY=va(d.scaleY+p.scaleVy*u,.55,1.55);let A=(0-d.tilt)*210-p.tiltV*17;p.tiltV+=A*u,d.tilt=va(d.tilt+p.tiltV*u,-.55,.55)}d.flash>0&&(d.flash=Math.max(0,d.flash-u));let w=0;if(d.castT>0){d.castT=Math.max(0,d.castT-u);let T=1-d.castT/Math.max(.001,p.castMax),v=Math.sin(T*Math.PI);w=v,f+=v*(l?9:7)}if(d.victorious&&d.pathQueue.length===0&&d.fallT===0&&d.deathT===0)if(p.victoryCooldown>0)p.victoryCooldown-=u;else if(p.victoryHopT+=u*3.1,p.victoryHopT>=1)p.victoryHopT=0,p.victoryCooldown=.28+Math.random()*.22,d.scaleX=1.19,d.scaleY=.83,h=!0;else{let T=p.victoryHopT;f+=Math.sin(T*Math.PI)*14,d.tilt+=Math.sin(T*Math.PI*2)*.04}if(d.fallT>0){d.fallT+=u;let T=d.fallT;g=d.fallVx*T,m=d.fallVy*T+.5*820*T*T,d.tilt=T*(d.fallVx>=0?9.2:-9.2);let v=Math.max(.06,1-Math.pow(Math.max(0,T-.08),1.12)*1.05);d.scaleX=v,d.scaleY=v,S=va(1-Math.max(0,T-.22)*1.45,0,1),f=0}else if(d.deathT>0){d.deathT+=u;let T=va(d.deathT/.68,0,1),v=_r(T);m=-v*24,d.tilt=v*.14*(Math.sin(T*18)*(1-T)+.5),d.scaleX=1+v*.14,d.scaleY=Math.max(.28,1-v*.62),S=Math.pow(1-T,1.45),f=0}else g=d.lungeX+d.recoilX,m=d.lungeY+d.recoilY;let P=d.fallT===0&&d.deathT===0&&d.pathQueue.length===0?Math.sin(s*(l?4.4:2.9)+d.bobSeed):0,R=l?.022:.018;return{x:d.x,y:d.y,z:d.z,offZ:d.offZ,offsetX:g,offsetY:m,tilt:d.tilt,scaleX:d.scaleX*(1-P*R*.8),scaleY:d.scaleY*(1+P*R),alpha:S,flash:d.flash,flashColor:d.flashColor,hopArc:f,landingImpact:h,castGlow:w,castColor:p.castColor}}drawStatusAuras(e,t,a,n,i,o,s,l,c){if(!t.alive||t.falling)return;let d=Math.max(.35,c),p=Math.max(.32,Math.min(.75,o/Math.max(1,i)));if(t.isBoss){let u=.5+Math.sin(l*3.4)*.5;e.save(),e.translate(a,n+2*d),e.scale(1,p);let f=i*(.56+u*.05),h=e.createRadialGradient(0,0,i*.08,0,0,f);h.addColorStop(0,"rgba(62, 10, 24, 0.52)"),h.addColorStop(.55,`rgba(185, 28, 48, ${.26+u*.1})`),h.addColorStop(.84,`rgba(245, 190, 72, ${.2+u*.1})`),h.addColorStop(1,"rgba(185, 28, 48, 0)"),e.fillStyle=h,e.beginPath(),e.arc(0,0,f,0,Math.PI*2),e.fill(),e.rotate(l*.35),e.strokeStyle=`rgba(250, 204, 102, ${.42+u*.22})`,e.lineWidth=1.6*d,e.setLineDash([7*d,5*d]),e.beginPath(),e.arc(0,0,i*.44,0,Math.PI*2),e.stroke(),e.restore(),e.save();for(let g=0;g<6;g++){let m=(l*.65+g/6)%1,S=g*1.15+l*.9,y=a+Math.cos(S)*i*.36,w=n-m*s*.55+Math.sin(S)*o*.22,E=(1.6+(1-m)*2.1)*d;e.globalAlpha=Math.sin(m*Math.PI)*.72,e.fillStyle=g%2===0?"#fbbf24":"#f43f5e",e.beginPath(),e.arc(y,w,E,0,Math.PI*2),e.fill()}e.restore()}if(t.passiveId==="aura_celestial"&&(t.skillLevels.aura_celestial??0)>0){let u=.5+Math.sin(l*2.8)*.5;e.save(),e.translate(a,n+1*d),e.scale(1,p);let f=i*.5,h=i*.34,g=e.createRadialGradient(0,0,h*.2,0,0,f*1.15);g.addColorStop(0,`rgba(254, 240, 138, ${.14+u*.08})`),g.addColorStop(.7,`rgba(250, 204, 21, ${.09+u*.05})`),g.addColorStop(1,"rgba(250, 204, 21, 0)"),e.fillStyle=g,e.beginPath(),e.arc(0,0,f*1.15,0,Math.PI*2),e.fill(),e.rotate(l*.55),e.strokeStyle=`rgba(253, 224, 102, ${.5+u*.2})`,e.lineWidth=1.4*d,e.beginPath(),e.arc(0,0,f,0,Math.PI*2),e.stroke(),e.strokeStyle=`rgba(255, 250, 210, ${.38+u*.16})`,e.lineWidth=1*d,e.beginPath(),e.arc(0,0,h,0,Math.PI*2),e.stroke();let m=8;e.strokeStyle=`rgba(253, 224, 102, ${.36+u*.18})`,e.lineWidth=1.05*d;for(let S=0;S<m;S++){let y=S/m*Math.PI*2,w=(S+1)/m*Math.PI*2,E=(y+w)*.5;e.beginPath(),e.moveTo(Math.cos(y)*h,Math.sin(y)*h),e.lineTo(Math.cos(E)*f,Math.sin(E)*f),e.lineTo(Math.cos(w)*h,Math.sin(w)*h),e.stroke(),e.fillStyle=`rgba(254, 249, 195, ${.65+u*.25})`,e.beginPath(),e.arc(Math.cos(y)*f,Math.sin(y)*f,1.9*d,0,Math.PI*2),e.fill()}e.restore()}if(t.statuses.vulnerable>0){let u=.5+Math.sin(l*7.2)*.5,f=1+u*.08,h=i*.44*f,g=o*.42*f;e.save(),e.translate(a,n+1*d),e.fillStyle=`rgba(236, 72, 153, ${.12+u*.1})`,e.beginPath(),e.moveTo(0,-g),e.lineTo(h,0),e.lineTo(0,g),e.lineTo(-h,0),e.closePath(),e.fill(),e.strokeStyle=`rgba(244, 114, 182, ${.78+u*.2})`,e.lineWidth=2*d,e.setLineDash([9*d,4*d,5*d,3*d]),e.beginPath(),e.moveTo(0,-g),e.lineTo(h,0),e.lineTo(0,g),e.lineTo(-h,0),e.closePath(),e.stroke(),e.setLineDash([]),e.strokeStyle="#fbcfe8",e.lineWidth=1.4*d;let m=4.5*d;e.beginPath(),e.moveTo(-m*.5,-g-m*.6),e.lineTo(0,-g+m*.35),e.lineTo(m*.45,-g-m*.55),e.moveTo(h-m*.35,-m*.45),e.lineTo(h+m*.55,0),e.lineTo(h-m*.3,m*.45),e.moveTo(-m*.45,g+m*.6),e.lineTo(0,g-m*.35),e.lineTo(m*.5,g+m*.55),e.moveTo(-h+m*.35,-m*.45),e.lineTo(-h-m*.55,0),e.lineTo(-h+m*.3,m*.45),e.stroke(),e.restore()}if(t.statuses.burn>0){e.save();let u=n-s*(t.flying?.58:.44),f=5;for(let h=0;h<f;h++){let g=h%2===0?-1:1,m=(l*1.45+h*.37)%1,S=(h===2?0:g)*i*(.2+Math.sin(m*5+h)*.05),y=a+S+Math.sin(l*9+h*2.3)*2.8*d,w=u-m*s*.34,E=(4.2+(1-m)*2.8)*d,P=(8.5+(1-m)*5.2)*d,R=Math.sin(m*Math.PI)*.88;e.globalAlpha=R,e.fillStyle=h%2===0?"#f97316":"#ef4444",e.beginPath(),e.moveTo(y,w-P),e.quadraticCurveTo(y+E,w-P*.15,y,w+P*.25),e.quadraticCurveTo(y-E,w-P*.15,y,w-P),e.fill(),e.fillStyle="#fef08a",e.beginPath(),e.moveTo(y,w-P*.62),e.quadraticCurveTo(y+E*.48,w-P*.08,y,w+P*.12),e.quadraticCurveTo(y-E*.48,w-P*.08,y,w-P*.62),e.fill()}e.restore()}if(t.statuses.shield>0){let u=n-s*(t.flying?.56:.44),f=i*.41,h=s*.49,g=.5+Math.sin(l*4.1)*.5;e.save(),e.translate(a,u);let m=e.createRadialGradient(-f*.25,-h*.28,h*.08,0,0,Math.max(f,h));m.addColorStop(0,`rgba(224, 252, 255, ${.22+g*.1})`),m.addColorStop(.62,`rgba(125, 211, 252, ${.14+g*.06})`),m.addColorStop(.92,`rgba(253, 224, 128, ${.22+g*.1})`),m.addColorStop(1,"rgba(125, 211, 252, 0.04)");let S=(P,R)=>{e.beginPath();for(let T=0;T<6;T++){let v=T/6*Math.PI*2-Math.PI/2,A=Math.cos(v)*f*P,C=Math.sin(v)*h*R;T===0?e.moveTo(A,C):e.lineTo(A,C)}e.closePath()};S(1,1),e.fillStyle=m,e.fill();let y=e.createLinearGradient(-f,-h,f,h);y.addColorStop(0,`rgba(224, 252, 255, ${.72+g*.22})`),y.addColorStop(.5,`rgba(125, 211, 252, ${.58+g*.18})`),y.addColorStop(1,`rgba(253, 224, 118, ${.76+g*.2})`),e.strokeStyle=y,e.lineWidth=1.9*d,e.stroke(),e.strokeStyle=`rgba(186, 230, 253, ${.24+g*.12})`,e.lineWidth=.9*d,S(.76,.78),e.stroke(),e.save(),e.beginPath(),e.ellipse(0,0,f*.92,h*.95,0,0,Math.PI*2),e.clip();let w=(l*.65%2.4-1.2)*(f+h*.6),E=e.createLinearGradient(w-14*d,-h,w+14*d,h);E.addColorStop(0,"rgba(255,255,255,0)"),E.addColorStop(.5,"rgba(255,252,228,0.28)"),E.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=E,e.fillRect(-f,-h,f*2,h*2),e.restore();for(let P=0;P<2;P++){let R=l*2.1+P*Math.PI,T=Math.cos(R)*f*1.02,v=Math.sin(R)*h*.28;e.fillStyle=P===0?"#e0f2fe":"#fef08a",e.beginPath(),e.arc(T,v,2.2*d,0,Math.PI*2),e.fill()}e.restore()}}getTintedSprite(e,t){let a=Math.min(256,Math.max(16,e.naturalWidth||128)),n=Math.min(256,Math.max(16,e.naturalHeight||128));this.tintCanvas||(this.tintCanvas=document.createElement("canvas"),this.tintCtx=this.tintCanvas.getContext("2d"));let i=this.tintCanvas,o=this.tintCtx;return o?(i.width!==a||i.height!==n?(i.width=a,i.height=n):o.clearRect(0,0,a,n),o.globalCompositeOperation="source-over",o.drawImage(e,0,0,a,n),o.globalCompositeOperation="source-in",o.fillStyle=t,o.fillRect(0,0,a,n),o.globalCompositeOperation="source-over",i):null}drawAfterimages(e,t,a,n,i){let o=this.states.get(t);if(!o||o.afterimages.length===0||!a.complete||a.naturalWidth===0)return;let s=va(i,0,.05);for(let l=o.afterimages.length-1;l>=0;l--){let c=o.afterimages[l];if(c.life-=s,c.life<=0){o.afterimages.splice(l,1);continue}let d=c.life/Math.max(.001,c.max),u=this.getTintedSprite(a,c.color)??n??a;e.save(),e.globalAlpha=c.alpha*d*d,e.translate(c.sx,c.sy),c.flipX&&e.scale(-1,1);let f=c.size*(.94+d*.06);e.drawImage(u,-f/2,-f/2,f,f),e.restore()}}};function Fr(r,e,t,a){if(e.length===0)return;let n=Math.max(.4,a),i=.5+Math.sin(t*5.2)*.5,o=e[e.length-1];if(r.save(),e.length>=2){let c=()=>{if(r.beginPath(),r.moveTo(e[0].sx,e[0].sy),e.length===2)r.lineTo(e[1].sx,e[1].sy);else{for(let p=1;p<e.length-1;p++){let u=(e[p].sx+e[p+1].sx)*.5,f=(e[p].sy+e[p+1].sy)*.5;r.quadraticCurveTo(e[p].sx,e[p].sy,u,f)}r.lineTo(o.sx,o.sy)}};c(),r.strokeStyle="rgba(12, 24, 38, 0.42)",r.lineWidth=6.2*n,r.lineCap="round",r.lineJoin="round",r.stroke();let d=r.createLinearGradient(e[0].sx,e[0].sy,o.sx,o.sy);d.addColorStop(0,"rgba(125, 211, 252, 0.88)"),d.addColorStop(.55,"rgba(186, 230, 253, 0.94)"),d.addColorStop(1,"rgba(254, 240, 138, 0.98)"),c(),r.strokeStyle="rgba(125, 211, 252, 0.28)",r.lineWidth=8.5*n,r.stroke(),c(),r.strokeStyle=d,r.lineWidth=3*n,r.setLineDash([8*n,7*n]),r.lineDashOffset=-t*38*n,r.stroke(),r.setLineDash([]);for(let p=0;p<e.length-1;p++){let u=e[p],f=e[p+1],h=f.sx-u.sx,g=f.sy-u.sy;if(Math.hypot(h,g)<2)continue;let S=Math.atan2(g,h),y=(t*1.35+p*.35)%1,w=u.sx+h*y,E=u.sy+g*y;r.save(),r.translate(w,E),r.rotate(S),r.fillStyle=p===e.length-2?"#fef08a":"#e0f2fe",r.strokeStyle="rgba(15, 23, 42, 0.65)",r.lineWidth=1*n,r.beginPath(),r.moveTo(5.2*n,0),r.lineTo(-3.2*n,-3.6*n),r.lineTo(-1.4*n,0),r.lineTo(-3.2*n,3.6*n),r.closePath(),r.fill(),r.stroke(),r.restore(),p>0&&(r.fillStyle="rgba(224, 242, 254, 0.85)",r.beginPath(),r.arc(u.sx,u.sy,2.3*n,0,Math.PI*2),r.fill())}}let s=(15+i*4.5)*n,l=(8+i*2.3)*n;r.strokeStyle=`rgba(254, 240, 138, ${.42+i*.36})`,r.lineWidth=2*n,r.beginPath(),r.ellipse(o.sx,o.sy,s,l,0,0,Math.PI*2),r.stroke(),r.fillStyle=`rgba(125, 211, 252, ${.22+i*.14})`,r.beginPath(),r.ellipse(o.sx,o.sy,11.5*n,6.2*n,0,0,Math.PI*2),r.fill(),r.strokeStyle="#fef08a",r.lineWidth=1.8*n,r.beginPath(),r.ellipse(o.sx,o.sy,10.5*n,5.6*n,0,0,Math.PI*2),r.stroke(),r.fillStyle="#fffdf2",r.beginPath(),r.moveTo(o.sx,o.sy-3.6*n),r.lineTo(o.sx+4.2*n,o.sy),r.lineTo(o.sx,o.sy+3.6*n),r.lineTo(o.sx-4.2*n,o.sy),r.closePath(),r.fill(),r.restore()}function An(r,e,t,a,n,i,o){let s=Math.max(.45,o);r.font=`800 ${Math.round(10.5*s)}px Inter, system-ui, sans-serif`,r.textAlign="center",r.textBaseline="middle";let l=7*s,c=16.5*s,d=r.measureText(a).width+l*2,p=5.5*s;r.fillStyle="rgba(18, 16, 26, 0.9)",r.strokeStyle=i,r.lineWidth=1.4*s,r.beginPath(),r.roundRect(e-d/2,t-c/2,d,c,p),r.fill(),r.stroke(),r.fillStyle=n,r.fillText(a,e,t+.5*s)}function dd(r,e,t,a,n){let i=Math.max(.45,n),s=1+Math.sin(a*10.5)*.12;r.save(),r.translate(e,t);let l=(16+a*26%14)*i;r.strokeStyle=`rgba(248, 113, 113, ${Math.max(0,.65-(l/i-16)/14*.65)})`,r.lineWidth=1.8*i,r.beginPath(),r.arc(0,0,l,0,Math.PI*2),r.stroke(),r.scale(s,s),r.shadowColor="#ef4444",r.shadowBlur=10*i,r.fillStyle="rgba(153, 27, 27, 0.96)",r.strokeStyle="#fef08a",r.lineWidth=2*i,r.beginPath(),r.arc(0,0,12.5*i,0,Math.PI*2),r.fill(),r.stroke(),r.shadowBlur=0,r.fillStyle="#fff7ed",r.beginPath(),r.arc(0,-1.6*i,6.2*i,Math.PI*.85,Math.PI*.15,!1),r.lineTo(4*i,4.6*i),r.lineTo(2*i,4.6*i),r.lineTo(2*i,6.8*i),r.lineTo(-2*i,6.8*i),r.lineTo(-2*i,4.6*i),r.lineTo(-4*i,4.6*i),r.closePath(),r.fill(),r.fillStyle="#7f1d1d",r.beginPath(),r.arc(-2.4*i,-1.4*i,1.55*i,0,Math.PI*2),r.arc(2.4*i,-1.4*i,1.55*i,0,Math.PI*2),r.fill(),r.beginPath(),r.moveTo(0,.3*i),r.lineTo(1.2*i,2.3*i),r.lineTo(-1.2*i,2.3*i),r.closePath(),r.fill(),r.restore()}function wi(r,e,t,a,n,i,o){let s=Math.max(.45,o),l=.5+Math.sin(i*9)*.5,c=a==="ringout",d=a==="barrel-boom",p=a==="collision-unit"||a==="collision-prop",u=a==="fall-drop",f=c?"#ef4444":d?"#facc15":p?"#fb923c":u?"#f59e0b":"#fbbf24",h=c?"rgba(239, 68, 68, 0.38)":d?"rgba(250, 204, 21, 0.38)":"rgba(251, 146, 60, 0.34)",g=c?"#fef08a":d?"#fff7ed":"#fde68a",m=12*s,S=e.sx,y=e.sy-m,w=t.sx,E=t.sy-m,P=Math.hypot(w-S,E-y),R=Math.max(24*s,Math.min(54*s,P*.34)),T=(S+w)*.5,v=Math.min(y,E)-R;r.save(),r.strokeStyle=f,r.lineWidth=1.8*s,r.globalAlpha=.65+l*.3,r.beginPath(),r.ellipse(t.sx,t.sy,(11+l*4)*s,(6+l*2.2)*s,0,0,Math.PI*2),r.stroke(),r.globalAlpha=1,r.lineCap="round",r.beginPath(),r.moveTo(S,y),r.quadraticCurveTo(T,v,w,E),r.strokeStyle="rgba(18, 12, 20, 0.62)",r.lineWidth=6.4*s,r.stroke(),r.beginPath(),r.moveTo(S,y),r.quadraticCurveTo(T,v,w,E),r.strokeStyle=h,r.lineWidth=9*s,r.stroke(),r.beginPath(),r.moveTo(S,y),r.quadraticCurveTo(T,v,w,E),r.strokeStyle=f,r.lineWidth=3.2*s,r.setLineDash([7*s,5*s]),r.lineDashOffset=-i*48*s,r.stroke(),r.setLineDash([]);let A=i*1.65%1,C=Or(S,y,T,v,w,E,A);r.fillStyle=g,r.beginPath(),r.arc(C.x,C.y,3.2*s,0,Math.PI*2),r.fill();let q=Or(S,y,T,v,w,E,.99),B=Math.atan2(q.dy,q.dx),L=11.5*s;if(r.fillStyle=f,r.strokeStyle="#1f161b",r.lineWidth=1.4*s,r.beginPath(),r.moveTo(w,E),r.lineTo(w-Math.cos(B-.52)*L,E-Math.sin(B-.52)*L),r.lineTo(w-Math.cos(B)*L*.58,E-Math.sin(B)*L*.58),r.lineTo(w-Math.cos(B+.52)*L,E-Math.sin(B+.52)*L),r.closePath(),r.fill(),r.stroke(),c)dd(r,t.sx,t.sy-29*s,i,s),n&&An(r,t.sx,t.sy-51*s,n,"#fef08a","#ef4444",s);else if(d){r.save(),r.translate(t.sx,t.sy-27*s),r.rotate(i*1.4);let F=1+l*.14;r.scale(F,F),r.fillStyle="rgba(249, 115, 22, 0.92)",r.strokeStyle="#fef08a",r.lineWidth=1.4*s,r.beginPath();for(let J=0;J<16;J++){let V=J/16*Math.PI*2,j=(J%2===0?15:8.5)*s;J===0?r.moveTo(Math.cos(V)*j,Math.sin(V)*j):r.lineTo(Math.cos(V)*j,Math.sin(V)*j)}r.closePath(),r.fill(),r.stroke(),r.restore(),An(r,t.sx,t.sy-27*s,n||"BOOM!","#fef08a","#f97316",s)}else if(p){r.save(),r.translate(t.sx,t.sy-24*s);let F=1+l*.1;r.scale(F,F),r.fillStyle="rgba(251, 146, 60, 0.85)",r.beginPath(),r.moveTo(0,-13*s),r.lineTo(4*s,-4*s),r.lineTo(13*s,0),r.lineTo(4*s,4*s),r.lineTo(0,13*s),r.lineTo(-4*s,4*s),r.lineTo(-13*s,0),r.lineTo(-4*s,-4*s),r.closePath(),r.fill(),r.restore(),n&&An(r,t.sx,t.sy-26*s,n,"#fef08a","#fb923c",s)}else if(u){let F=Math.sin(i*7.5)*2.5*s;r.save(),r.strokeStyle="#fdba74",r.lineWidth=2.4*s,r.lineCap="round",r.lineJoin="round",r.beginPath(),r.moveTo(t.sx-6*s,t.sy-38*s+F),r.lineTo(t.sx,t.sy-31*s+F),r.lineTo(t.sx+6*s,t.sy-38*s+F),r.stroke(),r.restore(),n&&An(r,t.sx,t.sy-22*s,n,"#fed7aa","#f59e0b",s)}else n&&An(r,t.sx,t.sy-23*s,n,"#fef08a","#fbbf24",s);r.restore()}var xe=Math.PI*2,Ti=Math.PI*.5,cd=[255,232,168],Vr={white:[255,255,255],gold:[253,224,71],orange:[251,146,60],red:[248,113,113],crimson:[220,38,38],cyan:[103,232,249],emerald:[110,231,183],violet:[192,132,252],yellow:[254,240,138]};function fe(r,e,t){return r<e?e:r>t?t:r}function je(r,e,t){return r+(e-r)*t}function At(r){let e=1-r;return 1-e*e*e}function pd(r){let e=1-r;return 1-e*e*e*e}function ud(r){return r>=1?1:1-Math.pow(2,-10*r)}function Xa(r){return r*r}function zr(r){let a=r-1;return 1+2.70158*a*a*a+1.70158*a*a}function X(r,e){let t=e<0?0:e>1?1:e;return`rgba(${r[0]},${r[1]},${r[2]},${t.toFixed(3)})`}function Mi(r,e,t){return[Math.round(je(r[0],e[0],t)),Math.round(je(r[1],e[1],t)),Math.round(je(r[2],e[2],t))]}function md(r,e,t,a,n,i){let o=Math.min(i,a*.5,n*.5);r.beginPath(),r.moveTo(e+o,t),r.arcTo(e+a,t,e+a,t+n,o),r.arcTo(e+a,t+n,e,t+n,o),r.arcTo(e,t+n,e,t,o),r.arcTo(e,t,e+a,t,o),r.closePath()}function qe(r,e,t){r.length>=t&&r.shift(),r.push(e)}var Is=class{constructor(){k(this,"colorCache",new Map);k(this,"softGlows",new Map);k(this,"hotGlows",new Map);k(this,"starFlares",new Map);k(this,"smokeDark");k(this,"smokeWarm");k(this,"smokeDust");this.smokeDark=this.createSmokeSprite([38,32,34],[20,18,22]),this.smokeWarm=this.createSmokeSprite([86,58,42],[44,30,26]),this.smokeDust=this.createSmokeSprite([198,174,134],[134,112,84]);let e=["#ffffff","#fef08a","#fde047","#fbbf24","#fb923c","#f97316","#ef4444","#dc2626","#6ee7b7","#a7f3d0","#7dd3fc","#38bdf8","#818cf8","#c084fc","#e9d5ff","#f472b6"];for(let t of e)this.getSoftGlow(t),this.getHotGlow(t);this.getStarFlare("#ffffff"),this.getStarFlare("#fef08a"),this.getStarFlare("#7dd3fc"),this.getStarFlare("#6ee7b7"),this.getStarFlare("#c084fc"),this.getStarFlare("#fb923c")}parseRgb(e){let t=this.colorCache.get(e);if(t)return t;let a=cd,n=e.trim().toLowerCase();if(n in Vr)a=Vr[n];else if(n.startsWith("#")){let i=n.slice(1);if(i.length===3){let o=parseInt(i[0]+i[0],16),s=parseInt(i[1]+i[1],16),l=parseInt(i[2]+i[2],16);!Number.isNaN(o)&&!Number.isNaN(s)&&!Number.isNaN(l)&&(a=[o,s,l])}else if(i.length>=6){let o=parseInt(i.slice(0,2),16),s=parseInt(i.slice(2,4),16),l=parseInt(i.slice(4,6),16);!Number.isNaN(o)&&!Number.isNaN(s)&&!Number.isNaN(l)&&(a=[o,s,l])}}else if(n.startsWith("rgb")){let i=n.match(/[\d.]+/g);i&&i.length>=3&&(a=[fe(Math.round(Number(i[0])),0,255),fe(Math.round(Number(i[1])),0,255),fe(Math.round(Number(i[2])),0,255)])}return this.colorCache.size<256&&this.colorCache.set(e,a),a}evictIfFull(e){if(e.size>=56){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}getSoftGlow(e){let t=this.parseRgb(e),a=`${t[0]},${t[1]},${t[2]}`,n=this.softGlows.get(a);if(n)return n;this.evictIfFull(this.softGlows);let i=96,o=i*.5,s=document.createElement("canvas");s.width=i,s.height=i;let l=s.getContext("2d");if(l){let c=l.createRadialGradient(o,o,0,o,o,o);c.addColorStop(0,X(t,1)),c.addColorStop(.22,X(t,.72)),c.addColorStop(.5,X(t,.24)),c.addColorStop(.8,X(t,.05)),c.addColorStop(1,X(t,0)),l.fillStyle=c,l.fillRect(0,0,i,i)}return this.softGlows.set(a,s),s}getHotGlow(e){let t=this.parseRgb(e),a=`${t[0]},${t[1]},${t[2]}`,n=this.hotGlows.get(a);if(n)return n;this.evictIfFull(this.hotGlows);let i=96,o=i*.5,s=Mi(t,[255,255,255],.88),l=Mi(t,[255,255,255],.35),c=document.createElement("canvas");c.width=i,c.height=i;let d=c.getContext("2d");if(d){let p=d.createRadialGradient(o,o,0,o,o,o);p.addColorStop(0,X(s,1)),p.addColorStop(.16,X(l,.92)),p.addColorStop(.38,X(t,.5)),p.addColorStop(.7,X(t,.12)),p.addColorStop(1,X(t,0)),d.fillStyle=p,d.fillRect(0,0,i,i)}return this.hotGlows.set(a,c),c}getStarFlare(e){let t=this.parseRgb(e),a=`${t[0]},${t[1]},${t[2]}`,n=this.starFlares.get(a);if(n)return n;this.evictIfFull(this.starFlares);let i=128,o=i*.5,s=Mi(t,[255,255,255],.85),l=document.createElement("canvas");l.width=i,l.height=i;let c=l.getContext("2d");if(c){let d=c.createRadialGradient(o,o,0,o,o,o*.72);d.addColorStop(0,X(s,1)),d.addColorStop(.22,X(t,.55)),d.addColorStop(.6,X(t,.1)),d.addColorStop(1,X(t,0)),c.fillStyle=d,c.fillRect(0,0,i,i),c.save(),c.translate(o,o),c.globalCompositeOperation="lighter";for(let p=0;p<4;p++){let u=p%2===0?o*.96:o*.76,f=p%2===0?5.2:3.6,h=c.createLinearGradient(-u,0,u,0);h.addColorStop(0,X(t,0)),h.addColorStop(.35,X(t,.45)),h.addColorStop(.5,X(s,1)),h.addColorStop(.65,X(t,.45)),h.addColorStop(1,X(t,0)),c.fillStyle=h,c.beginPath(),c.moveTo(-u,0),c.quadraticCurveTo(0,-f,u,0),c.quadraticCurveTo(0,f,-u,0),c.closePath(),c.fill(),c.rotate(Math.PI*.5)}c.rotate(Math.PI*.25);for(let p=0;p<2;p++){let u=o*.46,f=c.createLinearGradient(-u,0,u,0);f.addColorStop(0,X(t,0)),f.addColorStop(.5,X(s,.72)),f.addColorStop(1,X(t,0)),c.fillStyle=f,c.beginPath(),c.moveTo(-u,0),c.quadraticCurveTo(0,-2.2,u,0),c.quadraticCurveTo(0,2.2,-u,0),c.closePath(),c.fill(),c.rotate(Math.PI*.5)}c.restore()}return this.starFlares.set(a,l),l}getSmokeSprite(e){return e==="dust"?this.smokeDust:e==="warm"?this.smokeWarm:this.smokeDark}createSmokeSprite(e,t){let i=document.createElement("canvas");i.width=96,i.height=96;let o=i.getContext("2d");if(o){let s=[{x:0,y:0,r:.76},{x:-.22,y:-.1,r:.52},{x:.22,y:-.06,r:.5},{x:-.1,y:.2,r:.48},{x:.16,y:.18,r:.46}];for(let l of s){let c=48+l.x*48,d=48+l.y*48,p=l.r*48,u=o.createRadialGradient(c,d,p*.08,c,d,p);u.addColorStop(0,X(e,.56)),u.addColorStop(.5,X(t,.34)),u.addColorStop(1,X(t,0)),o.fillStyle=u,o.beginPath(),o.arc(c,d,p,0,xe),o.fill()}}return i}},Ei=class{constructor(){k(this,"sprites");k(this,"time",0);k(this,"particles",[]);k(this,"particleCursor",0);k(this,"shockwaves",[]);k(this,"decals",[]);k(this,"runes",[]);k(this,"slashes",[]);k(this,"cones",[]);k(this,"dashes",[]);k(this,"domes",[]);k(this,"arrows",[]);k(this,"beams",[]);k(this,"pillars",[]);k(this,"helixes",[]);k(this,"vortexes",[]);k(this,"bolts",[]);k(this,"fireballs",[]);k(this,"starbursts",[]);k(this,"auroras",[]);k(this,"sunrays",[]);k(this,"flashes",[]);k(this,"speedlines",[]);k(this,"floats",[]);this.sprites=new Is;for(let e=0;e<450;e++)this.particles.push({active:!1,x:0,y:0,vx:0,vy:0,size:1,scaleEnd:0,color:"#ffffff",rgb:[255,255,255],life:0,max:1,delay:0,gravity:0,drag:1,kind:"spark",rot:0,vrot:0,additive:!0,glowScale:2,swayAmp:0,swayFreq:0,phase:0,floorY:Number.POSITIVE_INFINITY,bounced:!1})}allocParticle(){let e=this.particles.length,t=Math.min(48,e);for(let i=0;i<t;i++){let o=(this.particleCursor+i)%e,s=this.particles[o];if(!s.active)return this.particleCursor=(o+1)%e,s}let a=this.particleCursor,n=2;for(let i=0;i<24;i++){let o=(this.particleCursor+i)%e,s=this.particles[o],l=s.max>0?s.life/s.max:0;l<n&&(n=l,a=o)}return this.particleCursor=(a+1)%e,this.particles[a]}emitParticle(e){let t=this.allocParticle();t.active=!0,t.x=e.x,t.y=e.y,t.vx=e.vx,t.vy=e.vy,t.size=e.size,t.scaleEnd=e.scaleEnd??(e.kind==="smoke"?2.1:.15),t.color=e.color,t.rgb=this.sprites.parseRgb(e.color),t.life=e.life,t.max=Math.max(.01,e.life),t.delay=e.delay??0,t.gravity=e.gravity??0,t.drag=e.drag??.96,t.kind=e.kind,t.rot=e.rot??Math.random()*xe,t.vrot=e.vrot??0,t.additive=e.additive??(e.kind!=="smoke"&&e.kind!=="wood_splinter"),t.glowScale=e.glowScale??2.6,t.swayAmp=e.swayAmp??0,t.swayFreq=e.swayFreq??0,t.phase=e.phase??Math.random()*xe,t.floorY=e.floorY??Number.POSITIVE_INFINITY,t.bounced=!1}addShockwave(e){qe(this.shockwaves,{x:e.x,y:e.y,rx0:e.rx0,rx1:e.rx1,ratio:e.ratio??.5,color:e.color,rgb:this.sprites.parseRgb(e.color),width:e.width,life:e.life,max:Math.max(.01,e.life),delay:e.delay??0,innerGlow:e.innerGlow??.45,angle:e.angle??0,frontOnly:e.frontOnly??!1},40)}addFireball(e){qe(this.fireballs,{x:e.x,y:e.y,r0:e.r0,r1:e.r1,color:e.color,rgb:this.sprites.parseRgb(e.color),life:e.life,max:Math.max(.01,e.life),delay:e.delay??0,hotCore:e.hotCore??!0,driftY:e.driftY??-14},36)}addStarBurst(e){qe(this.starbursts,{x:e.x,y:e.y,r0:e.r0,r1:e.r1,points:e.points,rot:Math.random()*xe,spin:e.spin??0,color:e.color,rgb:this.sprites.parseRgb(e.color),life:e.life,max:Math.max(.01,e.life),delay:e.delay??0,jagged:e.jagged??!0},22)}drawGlow(e,t,a,n,i,o,s=!1){if(o<=.005||n<=.5)return;let l=s?this.sprites.getHotGlow(i):this.sprites.getSoftGlow(i),c=e.globalAlpha;e.globalAlpha=c*Math.min(1,o),e.drawImage(l,t-n,a-n,n*2,n*2),e.globalAlpha=c}drawStarFlare(e,t,a,n,i,o,s=0){if(o<=.005||n<=1)return;let l=this.sprites.getStarFlare(i);e.save(),e.translate(t,a),s!==0&&e.rotate(s),e.globalAlpha*=Math.min(1,o),e.drawImage(l,-n,-n,n*2,n*2),e.restore()}spawnSparkBurst(e,t,a,n,i,o,s){let l=s?.angleCenter??0,c=s?.spread??xe,d=s?.kind??"spark";for(let p=0;p<n;p++){let u=l+(Math.random()-.5)*c,f=i*(.4+Math.random()*.8)*o,h=je(s?.lifeMin??.24,s?.lifeMax??.52,Math.random()),g=je(s?.sizeMin??2.2,s?.sizeMax??4.8,Math.random())*o;this.emitParticle({x:e+(Math.random()-.5)*6*o,y:t+(Math.random()-.5)*6*o,vx:Math.cos(u)*f,vy:Math.sin(u)*f,size:g,color:p%4===0&&d==="spark"?"#ffffff":a,life:h,delay:s?.delayMax?Math.random()*s.delayMax:0,gravity:(s?.gravity??120)*o,drag:d==="spark"?.92:.95,kind:d,rot:u,vrot:d==="spark"?0:(Math.random()-.5)*8,glowScale:d==="spark"?2.4:2.8})}}spawnFeatherBurst(e,t,a,n,i,o,s=-70){for(let l=0;l<n;l++){let c=Math.random()*xe,d=i*(.35+Math.random()*.95)*o,p=a[l%a.length];this.emitParticle({x:e+(Math.random()-.5)*14*o,y:t+(Math.random()-.5)*10*o,vx:Math.cos(c)*d,vy:Math.sin(c)*d*.72+s*o,size:(5.2+Math.random()*5.2)*o,scaleEnd:.75,color:p,life:.85+Math.random()*.85,gravity:56*o,drag:.94,kind:"feather",rot:Math.random()*xe,vrot:(Math.random()-.5)*5.5,additive:!1,glowScale:1.5,swayAmp:(24+Math.random()*28)*o,swayFreq:3.4+Math.random()*2.8})}}spawnSmokePuffs(e,t,a,n,i,o,s=14,l=28,c=.14){let d=o==="dust"?"#d4be96":o==="warm"?"#6b4736":"#2c2528";for(let p=0;p<a;p++){let u=Math.random()*xe,f=n*(.25+Math.random()*.85)*i;this.emitParticle({x:e+(Math.random()-.5)*14*i,y:t+(Math.random()-.5)*8*i,vx:Math.cos(u)*f,vy:Math.sin(u)*f*.48-(18+Math.random()*34)*i,size:je(s,l,Math.random())*i,scaleEnd:o==="dust"?1.85:2.35,color:d,life:.65+Math.random()*.75,delay:Math.random()*c,gravity:-24*i,drag:.93,kind:"smoke",rot:Math.random()*xe,vrot:(Math.random()-.5)*.85,additive:!1})}}spawnWoodSplinters(e,t,a,n,i,o){let s=["#b8834a","#9c6838","#cfa064","#6f4824"];for(let l=0;l<a;l++){let c=-Math.PI*.15-Math.random()*Math.PI*.7,d=Math.random()<.5?-1:1,p=n*(.45+Math.random()*.85)*i;this.emitParticle({x:e+(Math.random()-.5)*12*i,y:t+(Math.random()-.5)*10*i,vx:Math.cos(c)*p*.85+d*(24+Math.random()*48)*i,vy:Math.sin(c)*p-(38+Math.random()*55)*i,size:(5+Math.random()*7)*i,scaleEnd:.85,color:s[l%s.length],life:.62+Math.random()*.52,gravity:430*i,drag:.98,kind:"wood_splinter",rot:Math.random()*xe,vrot:(Math.random()-.5)*18,additive:!1,floorY:o})}}addScorchDecal(e,t,a,n){let i=Math.random()*1e3,o=[],s=9;for(let d=0;d<s;d++)o.push({angle:d/s*xe+(Math.random()-.5)*.42,len:.72+Math.random()*.62,w:.14+Math.random()*.16});let l=[],c=6;for(let d=0;d<c;d++){let p=d/c*xe+(Math.random()-.5)*.5,u=[{x:0,y:0}],f=0;for(let h=0;h<3;h++){f+=.22+Math.random()*.16;let g=p+(Math.random()-.5)*.48;u.push({x:Math.cos(g)*a*f,y:Math.sin(g)*n*f})}l.push(u)}qe(this.decals,{x:e,y:t,rx:a,ry:n,rot:(Math.random()-.5)*.28,seed:i,tendrils:o,cracks:l,emberLife:5.5,emberMax:5.5,alpha:.92},24)}addGroundRune(e,t,a,n,i){qe(this.runes,{x:e,y:t,r:a,color:n,rgb:this.sprites.parseRgb(n),life:i,max:Math.max(.1,i),delay:0,rot:Math.random()*xe,spin:.75+Math.random()*.45,sides:6,ratio:.5},18)}triggerFlash(e,t,a){let n=Math.max(.05,a);qe(this.flashes,{color:e,rgb:this.sprites.parseRgb(e),alpha:fe(t,0,1),life:n,max:n,additive:!0,vignette:t>=.22},8)}triggerSpeedlines(e,t,a){let n=Math.max(.06,t);qe(this.speedlines,{color:e,rgb:this.sprites.parseRgb(e),intensity:fe(a,.1,1.5),life:n,max:n,seed:Math.random()*1e3,chromatic:a>=.55},4)}pushFloat(e,t,a,n,i,o,s){let l=e,c=t;for(let f=0;f<3;f++){let h=!1;for(let g of this.floats)Math.abs(g.x-l)<108&&Math.abs(g.y-c)<42&&(c-=38,h=!0);if(!h)break}let d=s?s.toUpperCase():"",p=a.toUpperCase(),u=i>=20||d.includes("COSTAS")||d.includes("CR\xCDT")||d.includes("CRIT")||d.includes("EXPLOS")||d.includes("ALTURA")||d.includes("RING")||p.includes("BOOM")||p.includes("LEVEL")||p.includes("ABISMO");qe(this.floats,{x:l,y:c,text:a,color:n,rgb:this.sprites.parseRgb(n),size:i,life:o,max:Math.max(.1,o),sub:s,glow:u},48)}playSlash(e,t,a,n,i=!1){let o=(Math.random()-.5)*.8-.45,s=(i?54:40)*n;qe(this.slashes,{x:e,y:t,r:s,angle:o,sweep:i?2.55:2.15,width:(i?18:12)*n,color:a,rgb:this.sprites.parseRgb(a),life:i?.34:.25,max:i?.34:.25,delay:0,double:!0,claw:!1,curve:.72},28),i&&(qe(this.slashes,{x:e,y:t,r:s*1.12,angle:o+Math.PI*.58,sweep:2.35,width:14*n,color:"#fef08a",rgb:this.sprites.parseRgb("#fef08a"),life:.32,max:.32,delay:.055,double:!0,claw:!1,curve:.68},28),this.addShockwave({x:e,y:t+18*n,rx0:10*n,rx1:58*n,color:a,width:4.5*n,life:.34,innerGlow:.35}),this.addStarBurst({x:e,y:t,r0:8*n,r1:42*n,points:4,color:"#ffffff",life:.18,spin:2.2,jagged:!1}),this.triggerFlash(a,.12,.12)),this.spawnSparkBurst(e,t,a,i?20:12,i?235:175,n,{angleCenter:o+.6,spread:1.5,gravity:140,sizeMin:2.4,sizeMax:i?5.2:4,lifeMin:.18,lifeMax:.42})}playShieldSlam(e,t,a,n,i){let o=Math.hypot(a,n),s=o>.001?a/o:1,l=o>.001?n/o:0;for(let c=0;c<3;c++)qe(this.cones,{x:e+s*(c*12)*i,y:t+l*(c*8)*i,dirX:s,dirY:l,r0:(14+c*6)*i,r1:(62+c*24)*i,spread:1.32-c*.12,color:c===0?"#fef08a":"#7dd3fc",rgb:this.sprites.parseRgb(c===0?"#fef08a":"#7dd3fc"),life:.34,max:.34,delay:c*.045},14);this.addShockwave({x:e+s*12*i,y:t+18*i+l*6*i,rx0:10*i,rx1:68*i,color:"#f6e7be",width:5.5*i,life:.38,innerGlow:.42}),this.addStarBurst({x:e+s*8*i,y:t,r0:10*i,r1:48*i,points:8,color:"#fef08a",life:.22,spin:1.6,jagged:!0}),this.spawnSmokePuffs(e+s*14*i,t+18*i,7,75,i,"dust",11,20,.06),this.spawnSparkBurst(e,t,"#fef08a",16,220,i,{angleCenter:Math.atan2(l,s),spread:1.35,gravity:160,sizeMin:2.6,sizeMax:5,lifeMin:.22,lifeMax:.46})}playSolarDash(e,t,a,n,i){let o=[];for(let d=0;d<8;d++)o.push({t:(d+.5)/8,off:(Math.random()-.5)*18*i,r:(5+Math.random()*6)*i,phase:Math.random()*xe});qe(this.dashes,{x1:e,y1:t,x2:a,y2:n,color:"#fde047",rgb:this.sprites.parseRgb("#fde047"),zoom:i,life:.48,max:.48,orbs:o},12);let s=a-e,l=n-t,c=Math.atan2(l,s);for(let d=0;d<16;d++){let p=d/15,u=je(e,a,p),f=je(t,n,p);this.emitParticle({x:u+(Math.random()-.5)*10*i,y:f+(Math.random()-.5)*10*i,vx:-Math.cos(c)*(40+Math.random()*90)*i,vy:-Math.sin(c)*(40+Math.random()*90)*i-15*i,size:(3+Math.random()*3.5)*i,color:d%3===0?"#ffffff":"#fde047",life:.34+Math.random()*.28,delay:p*.08,gravity:-25*i,drag:.92,kind:"ember",glowScale:3})}this.addStarBurst({x:a,y:n,r0:10*i,r1:52*i,points:6,color:"#fef08a",life:.26,delay:.05,spin:2,jagged:!1}),this.addShockwave({x:a,y:n+16*i,rx0:10*i,rx1:52*i,color:"#fde047",width:4*i,life:.36,delay:.04,innerGlow:.4})}playBastion(e,t,a){qe(this.domes,{x:e,y:t,r:42*a,h:64*a,zoom:a,life:.92,max:.92,rot:0},10),this.addGroundRune(e,t+6*a,44*a,"#7dd3fc",.95),this.addShockwave({x:e,y:t+6*a,rx0:12*a,rx1:58*a,color:"#fde047",width:4*a,life:.45,innerGlow:.38});for(let n=0;n<16;n++){let i=n/16*xe;this.emitParticle({x:e+Math.cos(i)*32*a,y:t+6*a+Math.sin(i)*14*a,vx:Math.cos(i)*12*a,vy:-(52+Math.random()*68)*a,size:(3+Math.random()*2.5)*a,color:n%2===0?"#7dd3fc":"#fef08a",life:.55+Math.random()*.35,delay:Math.random()*.16,gravity:-18*a,drag:.95,kind:n%4===0?"ring_spark":"spark",glowScale:2.8})}}playArrow(e,t,a,n,i,o,s,l=!1){let c=Math.hypot(a-e,n-t),d=fe(.18+c/(1600*Math.max(.5,s)),.18,.42);qe(this.arrows,{x1:e,y1:t,x2:a,y2:n,arc:i,color:o,rgb:this.sprites.parseRgb(o),zoom:s,heavy:l,rain:!1,life:d,max:d,delay:0,impacted:!1},56)}playArrowRain(e,t,a,n,i){let o=a.length>0?a:[{x:0,y:0}],s=14;for(let l=0;l<s;l++){let c=o[l%o.length],d=(Math.random()-.5)*24*i,p=(Math.random()-.5)*12*i,u=e+c.x+d,f=t+c.y+p,h=(110+(Math.random()-.5)*34)*i,g=(430+Math.random()*90)*i,m=l*.038+Math.random()*.025;qe(this.arrows,{x1:u-h,y1:f-g,x2:u,y2:f,arc:22*i,color:n,rgb:this.sprites.parseRgb(n),zoom:i,heavy:l%5===0,rain:!0,life:.24,max:.24,delay:m,impacted:!1},56)}this.addGroundRune(e,t+4*i,62*i,n,.85),this.addShockwave({x:e,y:t+4*i,rx0:18*i,rx1:86*i,color:n,width:3.5*i,life:.52,delay:.2,innerGlow:.3})}playSolarBeam(e,t,a,n,i){qe(this.beams,{x1:e,y1:t,x2:a,y2:n,color:"#fde047",rgb:this.sprites.parseRgb("#fde047"),zoom:i,width:18*i,life:.52,max:.52,phase:Math.random()*xe},12),this.addShockwave({x:a,y:n+16*i,rx0:10*i,rx1:64*i,color:"#fef08a",width:5*i,life:.42,innerGlow:.5}),this.addStarBurst({x:a,y:n,r0:12*i,r1:54*i,points:6,color:"#fef08a",life:.34,spin:1.8,jagged:!1}),this.triggerFlash("#fef08a",.14,.16);for(let o=0;o<18;o++){let s=Math.random(),l=je(e,a,s),c=je(t,n,s);this.emitParticle({x:l,y:c,vx:(Math.random()-.5)*90*i,vy:(Math.random()-.5)*90*i-25*i,size:(2.6+Math.random()*3.4)*i,color:o%3===0?"#ffffff":o%2===0?"#fde047":"#fb923c",life:.28+Math.random()*.34,gravity:-20*i,drag:.94,kind:o%2===0?"ember":"spark",glowScale:2.8})}}playLightPillar(e,t,a,n,i=!1){let o=(i?86:48)*n,s=(i?580:440)*n;qe(this.pillars,{x:e,y:t,w:o,h:s,color:a,rgb:this.sprites.parseRgb(a),life:i?.85:.62,max:i?.85:.62,delay:0,big:i,soft:!1,rise:!1},18),this.addGroundRune(e,t+6*n,(i?74:44)*n,a,i?1.15:.82),this.addShockwave({x:e,y:t+6*n,rx0:10*n,rx1:(i?112:66)*n,color:a,width:(i?7:4.5)*n,life:i?.58:.42,innerGlow:.55}),i&&(this.addShockwave({x:e,y:t+6*n,rx0:18*n,rx1:148*n,color:"#fef08a",width:3.5*n,life:.66,delay:.09,innerGlow:.28}),this.triggerFlash(a,.2,.22));let l=i?28:16;for(let c=0;c<l;c++){let d=Math.random()*xe,p=Math.random()*(i?48:26)*n;this.emitParticle({x:e+Math.cos(d)*p,y:t+Math.sin(d)*p*.42,vx:(Math.random()-.5)*28*n,vy:-(85+Math.random()*(i?150:95))*n,size:(2.8+Math.random()*3.8)*n,color:c%3===0?"#ffffff":a,life:.55+Math.random()*.55,delay:Math.random()*.16,gravity:-35*n,drag:.96,kind:c%4===0?"ring_spark":"ember",glowScale:3,swayAmp:12*n,swayFreq:4+Math.random()*2})}}playHealSpiral(e,t,a){qe(this.pillars,{x:e,y:t,w:44*a,h:195*a,color:"#6ee7b7",rgb:this.sprites.parseRgb("#6ee7b7"),life:.78,max:.78,delay:0,big:!1,soft:!0,rise:!0},18),qe(this.helixes,{x:e,y:t,r:30*a,h:88*a,color:"#6ee7b7",rgb:this.sprites.parseRgb("#6ee7b7"),life:.88,max:.88,zoom:a,phase:Math.random()*xe},12),this.addGroundRune(e,t+6*a,38*a,"#6ee7b7",1.05),this.addShockwave({x:e,y:t+6*a,rx0:10*a,rx1:54*a,color:"#a7f3d0",width:3.5*a,life:.52,innerGlow:.35});for(let n=0;n<14;n++){let i=n/14*xe,o=(12+Math.random()*22)*a;this.emitParticle({x:e+Math.cos(i)*o,y:t+Math.sin(i)*o*.45-Math.random()*14*a,vx:Math.cos(i)*14*a,vy:-(52+Math.random()*58)*a,size:(4.6+Math.random()*3.8)*a,scaleEnd:.35,color:n%3===0?"#fef08a":"#a7f3d0",life:.7+Math.random()*.48,delay:Math.random()*.24,gravity:-16*a,drag:.96,kind:n%3===2?"petal":"cross_plus",glowScale:2.4,swayAmp:12*a,swayFreq:3.5+Math.random()*2})}}playClawSlash(e,t,a){let i=11.5*a,o=-Math.sin(-.68),s=Math.cos(-.68);for(let l=-1;l<=1;l++)qe(this.slashes,{x:e+o*l*i,y:t+s*l*i,r:(42-Math.abs(l)*4)*a,angle:-.68+l*.04,sweep:1.72,width:(8.5-Math.abs(l)*1.1)*a,color:"#dc2626",rgb:this.sprites.parseRgb("#dc2626"),life:.29,max:.29,delay:(l+1)*.042,double:!1,claw:!0,curve:.42},28);this.spawnFeatherBurst(e,t,["#dc2626","#7f1d1d","#fca5a5","#f5e6d3"],10,125,a,-48),this.spawnSparkBurst(e,t,"#f87171",12,195,a,{angleCenter:-.68+Math.PI*.45,spread:1.25,gravity:160,sizeMin:2.2,sizeMax:4.2})}playWindVortex(e,t,a,n=1){qe(this.vortexes,{x:e,y:t,rBottom:22*a*n,rTop:62*a*n,h:96*a*n,color:"#c4b5fd",rgb:this.sprites.parseRgb("#c4b5fd"),life:.72,max:.72,delay:0,rot:Math.random()*xe,spin:9.2,ribbons:4,zoom:a*n},18),this.addShockwave({x:e,y:t+8*a,rx0:14*a*n,rx1:76*a*n,color:"#e0f2fe",width:3.6*a,life:.48,innerGlow:.28}),this.spawnFeatherBurst(e,t-12*a,["#f8fafc","#e9d5ff","#bae6fd","#fde68a"],Math.round(14*fe(n,.7,1.8)),155*n,a,-88*n),this.spawnSparkBurst(e,t-10*a,"#bae6fd",12,150*n,a,{gravity:-40,sizeMin:2,sizeMax:3.8,lifeMin:.3,lifeMax:.58})}playLightningBolt(e,t,a){let n=e+(Math.random()-.5)*90*a,i=t-470*a,o=this.buildFractalBolt(n,i,e,t,5,48*a),s=[{pts:o,width:1,alpha:1}],l=5;for(let c=0;c<l;c++){let d=fe(Math.floor(o.length*(.14+c/l*.62)),1,o.length-2),p=o[d],u=c%2===0?-1:1,f=p.x+u*(36+Math.random()*88)*a,h=p.y+(55+Math.random()*115)*a,g=this.buildFractalBolt(p.x,p.y,f,h,3,22*a);s.push({pts:g,width:.42+Math.random()*.25,alpha:.78})}qe(this.bolts,{x:e,y:t,zoom:a,color:"#818cf8",rgb:this.sprites.parseRgb("#818cf8"),coreRgb:[224,242,254],life:.44,max:.44,delay:0,branches:s,flickerSeed:Math.random()*100},14),this.addFireball({x:e,y:t-4*a,r0:14*a,r1:72*a,color:"#93c5fd",life:.24,hotCore:!0,driftY:-4}),this.addShockwave({x:e,y:t+4*a,rx0:10*a,rx1:82*a,color:"#bae6fd",width:5*a,life:.42,innerGlow:.55}),this.addGroundRune(e,t+4*a,42*a,"#a5b4fc",.65),this.triggerFlash("#e0e7ff",.22,.16),this.spawnSparkBurst(e,t-6*a,"#bae6fd",22,245,a,{gravity:110,sizeMin:2.5,sizeMax:5.5,lifeMin:.22,lifeMax:.52,kind:"lightning_mote"})}buildFractalBolt(e,t,a,n,i,o){let s=[{x:e,y:t},{x:a,y:n}],l=o;for(let c=0;c<i;c++){let d=[s[0]];for(let p=0;p<s.length-1;p++){let u=s[p],f=s[p+1],h=(u.x+f.x)*.5,g=(u.y+f.y)*.5,m=f.x-u.x,S=f.y-u.y,y=Math.hypot(m,S)||1,w=-S/y,E=m/y,P=(Math.random()-.5)*2*l;d.push({x:h+w*P,y:g+E*P}),d.push(f)}s=d,l*=.54}return s}playBarrelExplosion(e,t,a){this.addScorchDecal(e,t+6*a,52*a,26*a),this.addFireball({x:e,y:t-10*a,r0:18*a,r1:96*a,color:"#fef08a",life:.28,hotCore:!0,driftY:-10*a});let n=[{ox:-18,oy:-6,r0:14,r1:68,c:"#fb923c",delay:.03,life:.42},{ox:20,oy:-8,r0:14,r1:66,c:"#f97316",delay:.04,life:.44},{ox:0,oy:-26,r0:16,r1:76,c:"#fbbf24",delay:.05,life:.46},{ox:-10,oy:-34,r0:14,r1:64,c:"#ef4444",delay:.09,life:.5},{ox:14,oy:-22,r0:12,r1:58,c:"#ea580c",delay:.11,life:.48}];for(let i of n)this.addFireball({x:e+i.ox*a,y:t+i.oy*a,r0:i.r0*a,r1:i.r1*a,color:i.c,life:i.life,delay:i.delay,hotCore:i.delay<.06,driftY:-28*a});this.addShockwave({x:e,y:t+6*a,rx0:12*a,rx1:124*a,color:"#fef08a",width:9*a,life:.42,innerGlow:.65}),this.addShockwave({x:e,y:t+6*a,rx0:20*a,rx1:158*a,color:"#fb923c",width:5*a,life:.58,delay:.08,innerGlow:.34}),this.triggerFlash("#ffedd5",.34,.24),this.triggerSpeedlines("#fbbf24",.28,.62),this.spawnSparkBurst(e,t-10*a,"#fef08a",26,290,a,{gravity:190,sizeMin:2.6,sizeMax:5.8,lifeMin:.28,lifeMax:.58});for(let i=0;i<24;i++){let o=-Math.PI*(.12+Math.random()*.76),s=(45+Math.random()*145)*a;this.emitParticle({x:e+(Math.random()-.5)*44*a,y:t+(Math.random()-.5)*18*a,vx:Math.cos(o)*s,vy:Math.sin(o)*s-30*a,size:(2.4+Math.random()*3.4)*a,color:i%3===0?"#fde047":i%2===0?"#fb923c":"#ef4444",life:.85+Math.random()*.85,delay:.06+Math.random()*.24,gravity:-42*a,drag:.96,kind:"ember",glowScale:3.2,swayAmp:18*a,swayFreq:3.2+Math.random()*2.5})}this.spawnSmokePuffs(e,t-12*a,11,95,a,"dark",18,36,.2),this.spawnSmokePuffs(e,t-6*a,7,75,a,"warm",16,28,.14),this.spawnWoodSplinters(e,t-8*a,14,240,a,t+10*a)}playCrateBreak(e,t,a){this.spawnWoodSplinters(e,t-8*a,16,175,a,t+8*a),this.spawnSmokePuffs(e,t-4*a,9,68,a,"dust",12,22,.06),this.addStarBurst({x:e,y:t-8*a,r0:8*a,r1:34*a,points:6,color:"#fde68a",life:.18,spin:1.5,jagged:!0}),this.spawnSparkBurst(e,t-6*a,"#fde68a",8,130,a,{gravity:210,sizeMin:2,sizeMax:3.4,lifeMin:.2,lifeMax:.36})}playCollisionImpact(e,t,a){this.addStarBurst({x:e,y:t,r0:14*a,r1:68*a,points:10,color:"#fef08a",life:.26,spin:.8,jagged:!0}),this.addStarBurst({x:e,y:t,r0:8*a,r1:42*a,points:6,color:"#fb923c",life:.22,delay:.03,spin:-1.6,jagged:!0}),this.addShockwave({x:e,y:t+10*a,rx0:10*a,rx1:62*a,color:"#fde047",width:5*a,life:.34,innerGlow:.45}),this.spawnSparkBurst(e,t,"#fde047",18,250,a,{gravity:190,sizeMin:2.4,sizeMax:5}),this.spawnWoodSplinters(e,t,6,155,a,t+20*a),this.spawnSmokePuffs(e,t+6*a,5,65,a,"dust",10,18,.04),this.triggerFlash("#fef3c7",.14,.12)}playRingOutBurst(e,t,a){this.addFireball({x:e,y:t,r0:16*a,r1:86*a,color:"#fb923c",life:.36,hotCore:!0,driftY:-22*a}),this.addShockwave({x:e,y:t+6*a,rx0:12*a,rx1:112*a,color:"#ef4444",width:6.5*a,life:.54,innerGlow:.5}),this.addShockwave({x:e,y:t+6*a,rx0:8*a,rx1:82*a,color:"#fde047",width:4*a,life:.42,delay:.06,innerGlow:.38}),this.playWindVortex(e,t,a*.9,1),this.spawnFeatherBurst(e,t,["#ffffff","#fef08a","#fca5a5","#fdba74"],24,195,a,-130),this.spawnSparkBurst(e,t,"#fb923c",18,220,a,{angleCenter:-Ti,spread:1.65,gravity:95,sizeMin:2.5,sizeMax:5}),this.triggerFlash("#ef4444",.22,.24),this.triggerSpeedlines("#fdba74",.34,.65)}playLevelUp(e,t,a){qe(this.pillars,{x:e,y:t,w:62*a,h:480*a,color:"#fef08a",rgb:this.sprites.parseRgb("#fef08a"),life:1.15,max:1.15,delay:0,big:!0,soft:!1,rise:!0},18),this.addGroundRune(e,t+6*a,56*a,"#fde047",1.45),this.addGroundRune(e,t+6*a,36*a,"#ffffff",1.25);for(let n=0;n<3;n++)this.addShockwave({x:e,y:t+6*a-n*16*a,rx0:12*a,rx1:(76+n*24)*a,color:n===0?"#ffffff":"#fde047",width:(5-n)*a,life:.65,delay:n*.12,innerGlow:.45});this.addStarBurst({x:e,y:t-24*a,r0:14*a,r1:88*a,points:8,color:"#fef08a",life:.56,spin:1.4,jagged:!1});for(let n=0;n<30;n++){let i=Math.random()*xe,o=Math.random()*34*a;this.emitParticle({x:e+Math.cos(i)*o,y:t+Math.sin(i)*o*.4,vx:Math.cos(i)*32*a,vy:-(80+Math.random()*145)*a,size:(3.4+Math.random()*4.2)*a,scaleEnd:.25,color:n%3===0?"#ffffff":n%2===0?"#fef08a":"#fbbf24",life:.78+Math.random()*.72,delay:Math.random()*.28,gravity:-28*a,drag:.96,kind:n%5===0?"cross_plus":n%3===0?"ring_spark":"ember",glowScale:3,swayAmp:14*a,swayFreq:3.4+Math.random()*2})}this.triggerFlash("#fef08a",.24,.28)}playUltimateEffect(e,t,a,n,i,o){let s=Math.max(.6,o);if(e==="aurora"){let l=[[[110,231,183],[125,211,252],-i*.24,0],[[125,211,252],[192,132,252],-i*.14,.12],[[254,240,138],[110,231,183],-i*.05,.22],[[167,243,208],[244,114,182],i*.06,.3]];for(let[d,p,u,f]of l)qe(this.auroras,{cx:t,cy:a,w:n*1.18,h:Math.max(120,i*.24),yOffset:u,rgbA:d,rgbB:p,phase:Math.random()*xe,speed:2.2+Math.random()*1.1,life:1.55,max:1.55,delay:f},12);qe(this.pillars,{x:t,y:a,w:112*s,h:Math.max(i*.95,580*s),color:"#6ee7b7",rgb:this.sprites.parseRgb("#6ee7b7"),life:1.3,max:1.3,delay:0,big:!0,soft:!0,rise:!0},18),this.addGroundRune(t,a+12*s,128*s,"#6ee7b7",1.65),this.addGroundRune(t,a+12*s,86*s,"#fef08a",1.45),this.addShockwave({x:t,y:a+12*s,rx0:24*s,rx1:Math.min(n*.45,290*s),color:"#a7f3d0",width:7*s,life:.95,innerGlow:.5}),this.addShockwave({x:t,y:a+12*s,rx0:18*s,rx1:Math.min(n*.36,220*s),color:"#fef08a",width:5*s,life:.85,delay:.14,innerGlow:.38});let c=["#6ee7b7","#7dd3fc","#fef08a","#e9d5ff","#f9a8d4"];for(let d=0;d<64;d++){let p=Math.random()*n,u=Math.random()*i*.85;this.emitParticle({x:p,y:u,vx:(Math.random()-.5)*48,vy:-(35+Math.random()*88),size:(4.4+Math.random()*5.2)*Math.min(1.3,s),scaleEnd:.3,color:c[d%c.length],life:.95+Math.random()*.9,delay:Math.random()*.55,gravity:-18,drag:.96,kind:d%3===0?"cross_plus":d%3===1?"petal":"ember",glowScale:2.8,swayAmp:26,swayFreq:2.8+Math.random()*2.2})}this.triggerFlash("#a7f3d0",.34,.42),this.triggerSpeedlines("#7dd3fc",.52,.55);return}if(e==="feathers"){this.playWindVortex(t,a,s,1.85),qe(this.vortexes,{x:t,y:a,rBottom:56*s,rTop:158*s,h:210*s,color:"#fde047",rgb:this.sprites.parseRgb("#fde047"),life:1.05,max:1.05,delay:.12,rot:1.4,spin:-11.5,ribbons:5,zoom:s*1.4},18),this.addGroundRune(t,a+12*s,120*s,"#c084fc",1.35);for(let l=0;l<3;l++)this.addShockwave({x:t,y:a+10*s,rx0:22*s,rx1:Math.min(n*.46,(210+l*75)*s),color:l===1?"#fde047":"#c084fc",width:(8-l*1.6)*s,life:.68,delay:l*.1,innerGlow:.42});this.spawnFeatherBurst(t,a,["#ffffff","#e9d5ff","#c084fc","#fde68a","#bae6fd"],82,360,s,-120),this.spawnSparkBurst(t,a,"#fde047",28,340,s,{gravity:65,sizeMin:2.6,sizeMax:5.5,lifeMin:.36,lifeMax:.72}),this.triggerFlash("#e9d5ff",.38,.36),this.triggerSpeedlines("#c084fc",.72,1.05);return}qe(this.sunrays,{cx:t,cy:a,r:Math.hypot(n,i)*.78,rays:16,rot:Math.random()*xe,spin:.42,rgb:[254,240,138],life:1.55,max:1.55},6),this.playLightPillar(t,a,"#fef08a",s*1.45,!0),this.addFireball({x:t,y:a-14*s,r0:28*s,r1:Math.min(n*.34,240*s),color:"#fde047",life:.65,hotCore:!0,driftY:-12*s}),this.addGroundRune(t,a+12*s,146*s,"#fb923c",1.6),this.addGroundRune(t,a+12*s,96*s,"#fef08a",1.4);for(let l=0;l<3;l++)this.addShockwave({x:t,y:a+12*s,rx0:20*s,rx1:Math.min(n*.5,(220+l*95)*s),color:l===0?"#ffffff":l===1?"#fde047":"#fb923c",width:(10-l*2)*s,life:.85,delay:l*.12,innerGlow:.58});for(let l=0;l<72;l++){let c=Math.random()*xe,d=Math.random()*Math.min(n*.38,280),p=80+Math.random()*280;this.emitParticle({x:t+Math.cos(c)*d*.32,y:a+Math.sin(c)*d*.22,vx:Math.cos(c)*p,vy:Math.sin(c)*p*.62-65,size:(3.2+Math.random()*5)*Math.min(1.25,s),color:l%3===0?"#ffffff":l%2===0?"#fef08a":"#fb923c",life:.68+Math.random()*.82,delay:Math.random()*.32,gravity:-32,drag:.95,kind:l%3===0?"spark":"ember",glowScale:3.1,swayAmp:16,swayFreq:3.6+Math.random()*2})}this.triggerFlash("#fff7ed",.48,.44),this.triggerSpeedlines("#fde047",.72,1.15)}playAmbientBarrelSpark(e,t,a){this.emitParticle({x:e+(Math.random()-.5)*6*a,y:t+(Math.random()-.5)*4*a,vx:(Math.random()-.5)*28*a,vy:-(28+Math.random()*38)*a,size:(1.9+Math.random()*2)*a,color:Math.random()<.4?"#fef08a":"#fb923c",life:.34+Math.random()*.26,gravity:40*a,drag:.95,kind:"ember",glowScale:2.8,swayAmp:6*a,swayFreq:5}),Math.random()<.35&&this.emitParticle({x:e,y:t-2*a,vx:(Math.random()-.5)*10*a,vy:-(16+Math.random()*14)*a,size:(5+Math.random()*4)*a,scaleEnd:2,color:"#3c3234",life:.65,gravity:-8*a,drag:.96,kind:"smoke",additive:!1})}playShrineSpark(e,t,a){let n=Math.random()<.35;this.emitParticle({x:e+(Math.random()-.5)*26*a,y:t+(Math.random()-.5)*10*a,vx:(Math.random()-.5)*12*a,vy:-(22+Math.random()*28)*a,size:(n?4+Math.random()*2.2:2.2+Math.random()*2.2)*a,scaleEnd:.25,color:Math.random()<.5?"#6ee7b7":"#fef08a",life:.9+Math.random()*.75,gravity:-8*a,drag:.98,kind:n?"cross_plus":"ember",glowScale:2.7,swayAmp:10*a,swayFreq:2.4+Math.random()*1.4})}clear(){for(let e=0;e<this.particles.length;e++)this.particles[e].active=!1;this.particleCursor=0,this.shockwaves.length=0,this.decals.length=0,this.runes.length=0,this.slashes.length=0,this.cones.length=0,this.dashes.length=0,this.domes.length=0,this.arrows.length=0,this.beams.length=0,this.pillars.length=0,this.helixes.length=0,this.vortexes.length=0,this.bolts.length=0,this.fireballs.length=0,this.starbursts.length=0,this.auroras.length=0,this.sunrays.length=0,this.flashes.length=0,this.speedlines.length=0,this.floats.length=0}update(e){let t=fe(e,0,.05);this.time+=t;let a=t*60;for(let n=0;n<this.particles.length;n++){let i=this.particles[n];if(!i.active)continue;if(i.delay>0){i.delay-=t;continue}if(i.life-=t,i.life<=0){i.active=!1;continue}let o=Math.pow(i.drag,a);i.vx*=o,i.vy*=o,i.vy+=i.gravity*t,i.swayAmp>0&&(i.x+=Math.sin(this.time*i.swayFreq+i.phase)*i.swayAmp*t),i.x+=i.vx*t,i.y+=i.vy*t,i.rot+=i.vrot*t,i.kind==="spark"?i.rot=Math.atan2(i.vy,i.vx):i.y>i.floorY&&i.vy>0&&!i.bounced&&(i.y=i.floorY,i.vy=-i.vy*.36,i.vx*=.62,i.vrot*=.55,i.bounced=!0)}this.stepTimed(this.shockwaves,t),this.stepTimed(this.slashes,t),this.stepTimed(this.cones,t),this.stepTimed(this.fireballs,t),this.stepTimed(this.starbursts,t),this.stepTimed(this.pillars,t),this.stepTimed(this.bolts,t),this.stepTimed(this.auroras,t);for(let n=this.decals.length-1;n>=0;n--)this.decals[n].emberLife>0&&(this.decals[n].emberLife=Math.max(0,this.decals[n].emberLife-t));for(let n=this.runes.length-1;n>=0;n--){let i=this.runes[n];if(i.delay>0){i.delay-=t;continue}i.life-=t,i.rot+=i.spin*t,i.life<=0&&this.runes.splice(n,1)}for(let n=this.dashes.length-1;n>=0;n--)this.dashes[n].life-=t,this.dashes[n].life<=0&&this.dashes.splice(n,1);for(let n=this.domes.length-1;n>=0;n--){let i=this.domes[n];i.life-=t,i.rot+=1.45*t,i.life<=0&&this.domes.splice(n,1)}for(let n=this.beams.length-1;n>=0;n--){let i=this.beams[n];i.life-=t,i.phase+=14*t,i.life<=0&&this.beams.splice(n,1)}for(let n=this.helixes.length-1;n>=0;n--){let i=this.helixes[n];i.life-=t,i.phase+=7.2*t,i.life<=0&&this.helixes.splice(n,1)}for(let n=this.vortexes.length-1;n>=0;n--){let i=this.vortexes[n];if(i.delay>0){i.delay-=t;continue}i.life-=t,i.rot+=i.spin*t,i.life<=0&&this.vortexes.splice(n,1)}for(let n=this.sunrays.length-1;n>=0;n--){let i=this.sunrays[n];i.life-=t,i.rot+=i.spin*t,i.life<=0&&this.sunrays.splice(n,1)}for(let n=this.flashes.length-1;n>=0;n--)this.flashes[n].life-=t,this.flashes[n].life<=0&&this.flashes.splice(n,1);for(let n=this.speedlines.length-1;n>=0;n--)this.speedlines[n].life-=t,this.speedlines[n].life<=0&&this.speedlines.splice(n,1);for(let n=this.arrows.length-1;n>=0;n--){let i=this.arrows[n];if(i.delay>0){i.delay-=t;continue}i.life-=t,i.life<=0&&(i.impacted||(i.impacted=!0,this.onArrowImpact(i)),this.arrows.splice(n,1))}for(let n=this.floats.length-1;n>=0;n--){let i=this.floats[n];i.life-=t;let o=fe(1-i.life/i.max,0,1),s=(1-At(o))*48+8;i.y-=s*t,i.life<=0&&this.floats.splice(n,1)}}stepTimed(e,t){for(let a=e.length-1;a>=0;a--){let n=e[a];if(n.delay>0){n.delay-=t;continue}n.life-=t,n.life<=0&&e.splice(a,1)}}onArrowImpact(e){let t=e.zoom,a=e.x2,n=e.y2;if(e.rain){this.addShockwave({x:a,y:n+3*t,rx0:4*t,rx1:(e.heavy?36:24)*t,color:e.color,width:(e.heavy?3.4:2.2)*t,life:.28,innerGlow:.35}),this.spawnSparkBurst(a,n,e.color,e.heavy?7:4,110,t,{angleCenter:-Ti,spread:1.5,gravity:220,sizeMin:1.8,sizeMax:3.2,lifeMin:.16,lifeMax:.3}),Math.random()<.65&&this.spawnSmokePuffs(a,n+2*t,1,24,t,"dust",7,12,.02);return}this.addStarBurst({x:a,y:n,r0:5*t,r1:(e.heavy?38:24)*t,points:6,color:e.heavy?"#fef08a":e.color,life:.16,spin:2,jagged:!1}),this.spawnSmokePuffs(a,n+2*t,e.heavy?4:2,42,t,"dust",8,15,.03),this.spawnSparkBurst(a,n,e.color,e.heavy?12:7,e.heavy?185:135,t,{gravity:160,sizeMin:2,sizeMax:e.heavy?4.4:3.2,lifeMin:.16,lifeMax:.36})}drawDecals(e){if(!(this.decals.length===0&&this.runes.length===0)){for(let t of this.decals){e.save(),e.translate(t.x,t.y),e.rotate(t.rot),e.scale(1,t.ry/Math.max(1,t.rx));let a=e.createRadialGradient(0,0,t.rx*.08,0,0,t.rx*1.32);a.addColorStop(0,`rgba(12, 9, 10, ${(.78*t.alpha).toFixed(3)})`),a.addColorStop(.45,`rgba(24, 18, 16, ${(.62*t.alpha).toFixed(3)})`),a.addColorStop(.76,`rgba(38, 28, 22, ${(.28*t.alpha).toFixed(3)})`),a.addColorStop(1,"rgba(20, 14, 12, 0)"),e.fillStyle=a,e.beginPath(),e.arc(0,0,t.rx*1.32,0,xe),e.fill(),e.fillStyle=`rgba(16, 12, 12, ${(.52*t.alpha).toFixed(3)})`;for(let n of t.tendrils)e.save(),e.rotate(n.angle),e.beginPath(),e.moveTo(0,-t.rx*n.w*.5),e.quadraticCurveTo(t.rx*n.len*.6,-t.rx*n.w*.35,t.rx*n.len,0),e.quadraticCurveTo(t.rx*n.len*.6,t.rx*n.w*.35,0,t.rx*n.w*.5),e.closePath(),e.fill(),e.restore();if(e.restore(),t.emberLife>0){let n=At(t.emberLife/t.emberMax),i=.8+.2*Math.sin(this.time*7+t.seed);e.save(),e.translate(t.x,t.y),e.rotate(t.rot),e.globalCompositeOperation="lighter",e.lineCap="round",e.lineJoin="round";for(let o of t.cracks){e.beginPath();for(let s=0;s<o.length;s++)s===0?e.moveTo(o[s].x,o[s].y):e.lineTo(o[s].x,o[s].y);e.strokeStyle=X([251,146,60],n*.55*i),e.lineWidth=3.2,e.stroke(),e.strokeStyle=X([254,240,138],n*.42*i),e.lineWidth=1.2,e.stroke()}e.scale(1,t.ry/Math.max(1,t.rx)),this.drawGlow(e,0,0,t.rx*.72,"#fb923c",n*.3*i,!1),e.restore()}}for(let t of this.runes){if(t.delay>0)continue;let a=fe(1-t.life/t.max,0,1),n=fe(a/.16,0,1),i=fe((1-a)/.28,0,1),o=n*i;if(o<=.01)continue;let s=t.r*(.72+.28*At(n))*(1+(1-i)*.08);e.save(),e.translate(t.x,t.y),e.globalCompositeOperation="lighter",e.scale(1,t.ratio),this.drawGlow(e,0,0,s*1.38,t.color,o*.34,!1),e.save(),e.rotate(t.rot),e.strokeStyle=X(t.rgb,o*.85),e.lineWidth=2.4,e.beginPath(),e.arc(0,0,s,0,xe),e.stroke(),e.strokeStyle=X([255,255,255],o*.65),e.lineWidth=1.1,e.beginPath(),e.arc(0,0,s*.88,0,xe),e.stroke(),e.strokeStyle=X(t.rgb,o*.72),e.lineWidth=2;for(let c=0;c<12;c++){let d=c/12*xe,p=c%2===0?s*.79:s*.86;e.beginPath(),e.moveTo(Math.cos(d)*p,Math.sin(d)*p),e.lineTo(Math.cos(d)*s*.99,Math.sin(d)*s*.99),e.stroke()}e.restore(),e.save(),e.rotate(-t.rot*1.35);let l=t.sides;e.strokeStyle=X(t.rgb,o*.78),e.lineWidth=1.8;for(let c=0;c<2;c++){e.beginPath();for(let d=0;d<=3;d++){let p=c*(Math.PI/3)+d/3*xe,u=Math.cos(p)*s*.76,f=Math.sin(p)*s*.76;d===0?e.moveTo(u,f):e.lineTo(u,f)}e.stroke()}e.fillStyle=X([255,255,255],o*.85);for(let c=0;c<l;c++){let d=c/l*xe;e.beginPath(),e.arc(Math.cos(d)*s*.76,Math.sin(d)*s*.76,2.4,0,xe),e.fill()}e.restore(),e.restore()}}}drawBack(e){this.drawSunRays(e),this.drawAuroras(e),this.drawShockwaves(e,!1),this.drawPillars(e,!0),this.drawDomes(e,!1),this.drawHelixes(e,!1),this.drawVortexes(e,!1)}drawFront(e){this.drawShockwaves(e,!0),this.drawPillars(e,!1),this.drawDomes(e,!0),this.drawHelixes(e,!0),this.drawVortexes(e,!0),this.drawDashes(e),this.drawCones(e),this.drawBeams(e),this.drawSlashes(e),this.drawArrows(e),this.drawBolts(e),this.drawFireballs(e),this.drawStarBursts(e),this.drawParticles(e),this.drawFloats(e)}drawScreenOverlay(e,t,a){for(let n of this.flashes){let i=fe(1-n.life/n.max,0,1),o=n.alpha*(1-pd(i));if(!(o<=.004)){if(e.save(),n.additive&&(e.globalCompositeOperation="lighter"),n.vignette){let s=t*.5,l=a*.5,c=Math.hypot(t,a)*.62,d=e.createRadialGradient(s,l,c*.14,s,l,c);d.addColorStop(0,X(n.rgb,o*.42)),d.addColorStop(.6,X(n.rgb,o*.72)),d.addColorStop(1,X(n.rgb,o)),e.fillStyle=d}else e.fillStyle=X(n.rgb,o);e.fillRect(0,0,t,a),e.restore()}}for(let n of this.speedlines){let i=fe(1-n.life/n.max,0,1),s=(i<.12?i/.12:1)*(1-Xa(i))*fe(n.intensity,.1,1.4);if(s<=.01)continue;let l=t*.5,c=a*.5,d=Math.hypot(l,c)*1.15,p=Math.round(42+n.intensity*26),u=Math.floor(this.time*24);e.save(),e.translate(l,c),e.globalCompositeOperation="lighter";for(let f=0;f<p;f++){let h=Math.sin(f*127.1+n.seed+u*19.7)*43758.5453,g=h-Math.floor(h),m=Math.sin(f*269.5+n.seed*.7+u*7.3)*19191.234,S=m-Math.floor(m),y=f/p*xe+(g-.5)*.14,w=d*(.28+S*.24),E=d,P=(1.6+g*4.8)*(.75+n.intensity*.35);e.save(),e.rotate(y);let R=s*(.18+g*.34);n.chromatic&&f%4===0&&(e.fillStyle=X([103,232,249],R*.65),e.beginPath(),e.moveTo(w,-P*.6),e.lineTo(E,-P*1.85),e.lineTo(E,P*.3),e.closePath(),e.fill(),e.fillStyle=X([244,114,182],R*.5),e.beginPath(),e.moveTo(w,P*.6),e.lineTo(E,-P*.3),e.lineTo(E,P*1.85),e.closePath(),e.fill());let T=e.createLinearGradient(w,0,E,0);T.addColorStop(0,X(n.rgb,0)),T.addColorStop(.28,X(n.rgb,R*.55)),T.addColorStop(1,X([255,255,255],R)),e.fillStyle=T,e.beginPath(),e.moveTo(w,0),e.lineTo(E,-P),e.lineTo(E,P),e.closePath(),e.fill(),e.restore()}e.restore()}}drawShockwaves(e,t){for(let a of this.shockwaves){if(a.delay>0||a.frontOnly!==t)continue;let n=fe(1-a.life/a.max,0,1),i=At(n),o=je(a.rx0,a.rx1,i),s=o*a.ratio,l=1-Xa(n),c=Math.max(.8,a.width*(1-n*.72));if(e.save(),e.translate(a.x,a.y),a.angle!==0&&e.rotate(a.angle),e.globalCompositeOperation="lighter",e.scale(1,a.ratio),a.innerGlow>.01){let d=Math.max(.5,o-c*3.8),p=e.createRadialGradient(0,0,d,0,0,o+c*1.4);p.addColorStop(0,X(a.rgb,0)),p.addColorStop(.68,X(a.rgb,l*a.innerGlow*.42)),p.addColorStop(.92,X([255,255,255],l*a.innerGlow*.55)),p.addColorStop(1,X(a.rgb,0)),e.fillStyle=p,e.beginPath(),e.arc(0,0,o+c*1.4,0,xe),e.fill()}e.strokeStyle=X(a.rgb,l*.9),e.lineWidth=c,e.beginPath(),e.arc(0,0,o,0,xe),e.stroke(),e.strokeStyle=X([255,255,255],l*.75),e.lineWidth=Math.max(.8,c*.36),e.beginPath(),e.arc(0,0,Math.max(1,o-c*.12),0,xe),e.stroke(),e.restore()}}drawSunRays(e){for(let t of this.sunrays){let a=fe(1-t.life/t.max,0,1),n=(a<.1?a/.1:1)*(1-Xa(a));if(!(n<=.01)){e.save(),e.translate(t.cx,t.cy),e.rotate(t.rot),e.globalCompositeOperation="lighter";for(let i=0;i<t.rays;i++){let o=i/t.rays*xe,s=i%2===0?.095:.048,l=n*(i%2===0?.24:.14);e.save(),e.rotate(o);let c=e.createLinearGradient(0,0,t.r,0);c.addColorStop(0,X([255,255,255],l*1.4)),c.addColorStop(.28,X(t.rgb,l)),c.addColorStop(.8,X([251,146,60],l*.28)),c.addColorStop(1,X(t.rgb,0)),e.fillStyle=c,e.beginPath(),e.moveTo(0,0),e.lineTo(t.r,-Math.sin(s)*t.r),e.lineTo(t.r,Math.sin(s)*t.r),e.closePath(),e.fill(),e.restore()}this.drawGlow(e,0,0,Math.min(280,t.r*.28),"#fef08a",n*.52,!0),e.restore()}}}drawAuroras(e){for(let t of this.auroras){if(t.delay>0)continue;let a=fe(1-t.life/t.max,0,1),n=fe(a/.16,0,1)*fe((1-a)/.34,0,1);if(n<=.01)continue;let i=t.cx-t.w*.5,o=t.cy+t.yOffset,s=18;e.save(),e.globalCompositeOperation="lighter",e.beginPath();for(let d=0;d<=s;d++){let p=d/s,u=i+p*t.w,f=Math.sin(p*5.2+this.time*t.speed+t.phase)*24,h=o+f-t.h*.45;d===0?e.moveTo(u,h):e.lineTo(u,h)}for(let d=s;d>=0;d--){let p=d/s,u=i+p*t.w,f=Math.sin(p*5.2+this.time*t.speed+t.phase+.6)*20,h=o+f+t.h*.55;e.lineTo(u,h)}e.closePath();let l=e.createLinearGradient(i,o-t.h*.5,i+t.w,o+t.h*.5);l.addColorStop(0,X(t.rgbA,0)),l.addColorStop(.22,X(t.rgbA,n*.24)),l.addColorStop(.5,X(t.rgbB,n*.32)),l.addColorStop(.78,X(t.rgbA,n*.22)),l.addColorStop(1,X(t.rgbB,0)),e.fillStyle=l,e.fill(),e.beginPath();for(let d=0;d<=s;d++){let p=d/s,u=i+p*t.w,f=Math.sin(p*5.2+this.time*t.speed+t.phase+.6)*20,h=o+f+t.h*.36;d===0?e.moveTo(u,h):e.lineTo(u,h)}let c=e.createLinearGradient(i,0,i+t.w,0);c.addColorStop(0,X(t.rgbA,0)),c.addColorStop(.5,X([255,255,255],n*.36)),c.addColorStop(1,X(t.rgbB,0)),e.strokeStyle=c,e.lineWidth=3.2,e.stroke(),e.restore()}}drawPillars(e,t){for(let a of this.pillars){if(a.delay>0||a.soft!==t)continue;let n=fe(1-a.life/a.max,0,1),i=fe(n/.12,0,1),o=fe((1-n)/.42,0,1),s=i*o;if(s<=.01)continue;let l=a.w*(.45+.55*At(i))*(.55+.45*o),c=a.y-a.h*(a.rise?At(Math.min(1,n*2.2)):1);if(e.save(),e.globalCompositeOperation="lighter",a.soft){let d=[{wMul:1.5,rgb:a.rgb,alpha:.16},{wMul:.95,rgb:a.rgb,alpha:.28},{wMul:.44,rgb:[255,255,255],alpha:.34}];for(let p of d){let u=l*p.wMul*.5,f=e.createLinearGradient(0,c,0,a.y+8);f.addColorStop(0,X(p.rgb,0)),f.addColorStop(.35,X(p.rgb,s*p.alpha*.62)),f.addColorStop(.84,X(p.rgb,s*p.alpha)),f.addColorStop(1,X(p.rgb,0)),e.fillStyle=f,e.fillRect(a.x-u,c,u*2,a.y+8-c)}}else{let d=e.createLinearGradient(a.x-l*.9,0,a.x+l*.9,0);d.addColorStop(0,X(a.rgb,0)),d.addColorStop(.28,X(a.rgb,s*.34)),d.addColorStop(.5,X([255,255,255],s*.72)),d.addColorStop(.72,X(a.rgb,s*.34)),d.addColorStop(1,X(a.rgb,0)),e.fillStyle=d,e.fillRect(a.x-l*.9,c,l*1.8,a.y+8-c);for(let f=0;f<3;f++){let h=(n*1.8+f*.33)%1,g=je(a.y,c+a.h*.1,h);e.fillStyle=X([255,255,255],s*(1-h)*.42),e.fillRect(a.x-l*.42,g,l*.84,8)}let p=l*(a.big?.36:.26),u=e.createLinearGradient(0,c,0,a.y+10);u.addColorStop(0,X([255,255,255],0)),u.addColorStop(.18,X([255,255,255],s*.85)),u.addColorStop(.9,X([255,255,255],s*.9)),u.addColorStop(1,X(a.rgb,0)),e.fillStyle=u,e.fillRect(a.x-p*.5,c,p,a.y+10-c)}this.drawGlow(e,a.x,a.y+4,l*1.35,a.color,s*(a.soft?.46:.88),!a.soft),a.soft||this.drawStarFlare(e,a.x,a.y+2,l*1.15,a.color,s*.82,n*.8),e.restore()}}drawDomes(e,t){for(let a of this.domes){let n=fe(1-a.life/a.max,0,1),i=zr(fe(n/.26,0,1)),s=fe((1-n)/.3,0,1)*fe(n/.08,0,1);if(s<=.01)continue;let l=a.h*Math.max(.15,i),c=fe(n*1.7%1,0,1),d=a.y+4*a.zoom-c*l;if(e.save(),e.globalCompositeOperation="lighter",!t){let g=e.createRadialGradient(a.x,a.y-l*.35,a.r*.1,a.x,a.y-l*.35,a.r*1.15);g.addColorStop(0,X([125,211,252],s*.18)),g.addColorStop(.65,X([253,224,71],s*.12)),g.addColorStop(1,X([125,211,252],0)),e.fillStyle=g,e.beginPath(),e.ellipse(a.x,a.y+4*a.zoom,a.r,l,0,Math.PI,xe),e.closePath(),e.fill()}let p=t?0:Math.PI,u=t?Math.PI:xe,f=6;for(let g=0;g<3;g++){let m=g/2,S=a.y+4*a.zoom-m*l*.88,y=a.r*(1-m*.28),w=y*.42,E=g===1;e.strokeStyle=X(E?[254,240,138]:[125,211,252],s*(t?.88:.45)),e.lineWidth=(t?2.4:1.5)*a.zoom,e.beginPath();for(let P=0;P<=f;P++){let R=a.rot+P/f*xe,T=Math.sin(R),v=t?T>=-.08:T<=.08,A=a.x+Math.cos(R)*y,C=S+T*w;P===0?e.moveTo(A,C):v?e.lineTo(A,C):e.moveTo(A,C)}if(e.stroke(),g<2){let P=(g+1)/2,R=a.y+4*a.zoom-P*l*.88,T=a.r*(1-P*.28),v=T*.42;e.strokeStyle=X([125,211,252],s*(t?.56:.24)),e.lineWidth=1.4*a.zoom;for(let A=0;A<f;A++){let C=a.rot+A/f*xe,q=a.rot+(A+.5)/f*xe;Math.sin(C)>=0===t&&(e.beginPath(),e.moveTo(a.x+Math.cos(C)*y,S+Math.sin(C)*w),e.lineTo(a.x+Math.cos(q)*T,R+Math.sin(q)*v),e.stroke())}}}let h=a.r*(1-c*.28);e.strokeStyle=X([254,240,138],s*(1-c)*(t?.92:.45)),e.lineWidth=(t?3.2:1.8)*a.zoom,e.beginPath(),e.ellipse(a.x,d,h,h*.42,0,p,u),e.stroke(),t&&this.drawStarFlare(e,a.x,a.y-l*.86,22*a.zoom,"#fef08a",s*.72,a.rot),e.restore()}}drawHelixes(e,t){for(let a of this.helixes){let n=fe(1-a.life/a.max,0,1),i=fe(n/.14,0,1)*fe((1-n)/.3,0,1);if(i<=.01)continue;let o=28;e.save(),e.globalCompositeOperation="lighter",e.lineCap="round";for(let s=0;s<2;s++){let l=s*Math.PI,c=s===0?a.rgb:[254,240,138];for(let d=0;d<o;d++){let p=d/o,u=(d+1)/o,f=a.phase+l+p*xe*2.1,h=a.phase+l+u*xe*2.1;if(Math.sin((f+h)*.5)>=0!==t)continue;let m=fe(n*1.45,0,1);if(p>m)continue;let S=fe((p+u)*.5/Math.max(.01,m),0,1),y=Math.sin(S*Math.PI);if(y<=.02)continue;let w=a.x+Math.cos(f)*a.r*(1-p*.2),E=a.y+4*a.zoom+Math.sin(f)*a.r*.36-p*a.h,P=a.x+Math.cos(h)*a.r*(1-u*.2),R=a.y+4*a.zoom+Math.sin(h)*a.r*.36-u*a.h;e.strokeStyle=X(c,i*y*(t?.85:.4)),e.lineWidth=Math.max(.8,(t?4.8:3.2)*y*a.zoom),e.beginPath(),e.moveTo(w,E),e.lineTo(P,R),e.stroke(),t&&(e.strokeStyle=X([255,255,255],i*y*.72),e.lineWidth=Math.max(.8,1.8*y*a.zoom),e.stroke())}}e.restore()}}drawVortexes(e,t){for(let a of this.vortexes){if(a.delay>0)continue;let n=fe(1-a.life/a.max,0,1),i=fe(n/.14,0,1)*fe((1-n)/.34,0,1);if(i<=.01)continue;let o=.7+.55*At(n);e.save(),e.globalCompositeOperation="lighter",e.lineCap="round";let s=a.ribbons;for(let l=0;l<s;l++){let c=l/Math.max(1,s-1),d=a.y+4*a.zoom-c*a.h*(.75+n*.35),p=je(a.rBottom,a.rTop,c)*o,u=p*.4,f=a.rot+l*1.45,h=1.9+c*.85,g=14;for(let m=0;m<g;m++){let S=m/g,y=(m+1)/g,w=f+S*h,E=f+y*h;if(Math.sin((w+E)*.5)>=0!==t)continue;let R=Math.sin((S+y)*.5*Math.PI);if(R<=.02)continue;let T=a.x+Math.cos(w)*p,v=d+Math.sin(w)*u,A=a.x+Math.cos(E)*p,C=d+Math.sin(E)*u;e.strokeStyle=X(a.rgb,i*R*(t?.72:.34)),e.lineWidth=Math.max(.8,(t?6.5:4.2)*R*a.zoom),e.beginPath(),e.moveTo(T,v),e.lineTo(A,C),e.stroke(),e.strokeStyle=X([255,255,255],i*R*(t?.78:.35)),e.lineWidth=Math.max(.8,(t?2.2:1.4)*R*a.zoom),e.stroke()}}e.restore()}}drawDashes(e){for(let t of this.dashes){let a=fe(1-t.life/t.max,0,1),n=1-At(a);if(n<=.01)continue;let i=t.x2-t.x1,o=t.y2-t.y1,s=Math.hypot(i,o)||1,l=-o/s,c=i/s,d=24*t.zoom*(.4+.6*n);e.save(),e.globalCompositeOperation="lighter";let p=e.createLinearGradient(t.x1,t.y1,t.x2,t.y2);p.addColorStop(0,X(t.rgb,0)),p.addColorStop(.55,X(t.rgb,n*.56)),p.addColorStop(1,X([255,255,255],n*.92)),e.fillStyle=p,e.beginPath(),e.moveTo(t.x1,t.y1),e.lineTo(t.x2+l*d*.5,t.y2+c*d*.5),e.lineTo(t.x2-l*d*.5,t.y2-c*d*.5),e.closePath(),e.fill(),e.strokeStyle=X([255,255,255],n*.85),e.lineWidth=Math.max(1,3.8*t.zoom*n),e.lineCap="round",e.beginPath(),e.moveTo(je(t.x1,t.x2,.25),je(t.y1,t.y2,.25)),e.lineTo(t.x2,t.y2),e.stroke();for(let u of t.orbs){let f=je(t.x1,t.x2,u.t)+l*u.off*(.6+a*.8),h=je(t.y1,t.y2,u.t)+c*u.off*(.6+a*.8)-a*18*t.zoom,g=.75+.25*Math.sin(this.time*16+u.phase);this.drawGlow(e,f,h,u.r*2.4*n*g,"#fde047",n*.88,!0)}e.restore()}}drawCones(e){for(let t of this.cones){if(t.delay>0)continue;let a=fe(1-t.life/t.max,0,1),n=At(a),i=je(t.r0,t.r1,n),o=1-Xa(a),s=Math.atan2(t.dirY,t.dirX),l=t.spread*.5;e.save(),e.translate(t.x,t.y),e.globalCompositeOperation="lighter",e.lineCap="round",e.strokeStyle=X(t.rgb,o*.88),e.lineWidth=Math.max(1.2,9*(1-a*.65)),e.beginPath(),e.arc(0,0,i,s-l,s+l),e.stroke(),e.strokeStyle=X([255,255,255],o*.9),e.lineWidth=Math.max(.8,3.2*(1-a*.65)),e.beginPath(),e.arc(0,0,i,s-l*.85,s+l*.85),e.stroke(),e.restore()}}drawBeams(e){for(let t of this.beams){let a=fe(1-t.life/t.max,0,1),n=fe(a/.1,0,1),i=fe((1-a)/.45,0,1),o=n*i;if(o<=.01)continue;let s=t.x2-t.x1,l=t.y2-t.y1,c=Math.hypot(s,l)||1,d=-l/c,p=s/c,u=.86+.14*Math.sin(t.phase*2.2),f=t.width*(.4+.6*i)*u;e.save(),e.globalCompositeOperation="lighter",e.lineCap="round",e.strokeStyle=X([251,146,60],o*.36),e.lineWidth=f*2.4,e.beginPath(),e.moveTo(t.x1,t.y1),e.lineTo(t.x2,t.y2),e.stroke(),e.strokeStyle=X(t.rgb,o*.82),e.lineWidth=f,e.stroke(),e.strokeStyle=X([255,255,255],o*.96),e.lineWidth=Math.max(1.5,f*.38),e.stroke();let h=24;for(let g=0;g<2;g++){e.beginPath();for(let m=0;m<=h;m++){let S=m/h,y=Math.sin(S*Math.PI),w=Math.sin(S*14-t.phase+g*Math.PI)*f*.95*(.35+.65*y),E=je(t.x1,t.x2,S)+d*w,P=je(t.y1,t.y2,S)+p*w;m===0?e.moveTo(E,P):e.lineTo(E,P)}e.strokeStyle=X(g===0?[254,240,138]:[255,255,255],o*.72),e.lineWidth=Math.max(1,2.4*t.zoom*i),e.stroke()}this.drawStarFlare(e,t.x1,t.y1,34*t.zoom*(.6+.4*i),"#fef08a",o*.92,t.phase*.14),this.drawGlow(e,t.x2,t.y2,56*t.zoom*u,"#fde047",o*.88,!0),this.drawStarFlare(e,t.x2,t.y2,62*t.zoom*u,"#fef08a",o,-t.phase*.18),e.restore()}}drawSlashes(e){for(let t of this.slashes){if(t.delay>0)continue;let a=fe(1-t.life/t.max,0,1),n=1-At(a);if(n<=.01)continue;let i=(o,s,l,c)=>{let p=t.claw?-Ti:t.angle,u=p-t.sweep*.5,f=p+t.sweep*(.28+.22*ud(Math.min(1,a*2.2))),h=[],g=[],m=t.claw?o*t.curve*.78:0;for(let S=0;S<=16;S++){let y=S/16,w=je(u,f,y),E=Math.pow(Math.sin(y*Math.PI),t.claw?.55:.72),P=s*E*(1-a*.45),R=o,T=o*t.curve,v=Math.cos(w)*R,A=Math.sin(w)*T+m,C=Math.cos(w),q=Math.sin(w)*(1/Math.max(.2,t.curve)),B=Math.hypot(C,q)||1;h.push({x:v+C/B*P*.65,y:A+q/B*P*.65}),g.push({x:v-C/B*P*.35,y:A-q/B*P*.35})}e.beginPath();for(let S=0;S<h.length;S++)S===0?e.moveTo(h[S].x,h[S].y):e.lineTo(h[S].x,h[S].y);for(let S=g.length-1;S>=0;S--)e.lineTo(g[S].x,g[S].y);e.closePath(),e.fillStyle=X(l,c),e.fill()};if(e.save(),e.translate(t.x,t.y),t.claw&&e.rotate(t.angle),e.globalCompositeOperation="lighter",i(t.r,t.width*1.15,t.rgb,n*.85),i(t.r*1.02,t.width*.42,[255,255,255],n*.96),t.double&&i(t.r*.78,t.width*.64,Mi(t.rgb,[255,255,255],.4),n*.66),t.claw){let o=-Ti+t.sweep*.42;this.drawGlow(e,Math.cos(o)*t.r,Math.sin(o)*t.r*t.curve+t.r*t.curve*.78,t.width*2.1,"#fb923c",n*.56,!0)}e.restore()}}drawArrows(e){let t=(a,n)=>{let i=(a.x1+a.x2)*.5,o=(a.y1+a.y2)*.5-a.arc,s=1-n;return{x:s*s*a.x1+2*s*n*i+n*n*a.x2,y:s*s*a.y1+2*s*n*o+n*n*a.y2}};for(let a of this.arrows){if(a.delay>0)continue;let n=fe(1-a.life/a.max,0,1),i=t(a,n),o=t(a,Math.max(0,n-.04)),s=Math.atan2(i.y-o.y,i.x-o.x),l=a.zoom;e.save(),e.globalCompositeOperation="lighter",e.lineCap="round";let c=Math.max(0,n-(a.rain?.48:.34)),d=10;for(let g=0;g<d;g++){let m=g/d,S=(g+1)/d,y=t(a,je(c,n,m)),w=t(a,je(c,n,S)),E=S*(a.heavy?.85:.68);e.strokeStyle=X(a.rgb,E),e.lineWidth=Math.max(.8,(a.heavy?7.5:4.2)*S*l),e.beginPath(),e.moveTo(y.x,y.y),e.lineTo(w.x,w.y),e.stroke(),e.strokeStyle=X([255,255,255],E*.8),e.lineWidth=Math.max(.6,(a.heavy?2.6:1.5)*S*l),e.stroke()}e.translate(i.x,i.y),e.rotate(s),e.globalCompositeOperation="source-over";let p=(a.heavy?32:24)*l,u=(a.heavy?2.8:1.9)*l;e.strokeStyle="#1c1512",e.lineWidth=u+1.4,e.beginPath(),e.moveTo(-p*.62,0),e.lineTo(p*.38,0),e.stroke(),e.strokeStyle=a.heavy?"#fde68a":"#d6b286",e.lineWidth=u,e.beginPath(),e.moveTo(-p*.62,0),e.lineTo(p*.38,0),e.stroke();let f=8.5*l,h=(a.heavy?5.6:4.2)*l;e.fillStyle=a.heavy?"#fef08a":"#f8f4ea",e.beginPath(),e.moveTo(-p*.64,0),e.lineTo(-p*.64-f*.4,-h),e.lineTo(-p*.64+f*.6,-h*.25),e.lineTo(-p*.64+f*.45,0),e.closePath(),e.fill(),e.beginPath(),e.moveTo(-p*.64,0),e.lineTo(-p*.64-f*.4,h),e.lineTo(-p*.64+f*.6,h*.25),e.lineTo(-p*.64+f*.45,0),e.closePath(),e.fill(),e.fillStyle="#f8fafc",e.beginPath(),e.moveTo(p*.56,0),e.lineTo(p*.22,-4.4*l),e.lineTo(p*.28,0),e.lineTo(p*.22,4.4*l),e.closePath(),e.fill(),e.globalCompositeOperation="lighter",this.drawGlow(e,p*.46,0,(a.heavy?18:11)*l,a.color,.9,!0),e.restore()}}drawBolts(e){for(let t of this.bolts){if(t.delay>0)continue;let a=fe(1-t.life/t.max,0,1),n=a<.16?1:a<.28?.42:a<.42?.92:Math.pow(1-(a-.42)/.58,1.5);if(n<=.02)continue;e.save(),e.globalCompositeOperation="lighter",e.lineCap="round",e.lineJoin="round";let i=[{scale:18*t.zoom,rgb:[99,102,241],alpha:.34*n},{scale:8.5*t.zoom,rgb:t.rgb,alpha:.72*n},{scale:3.1*t.zoom,rgb:[255,255,255],alpha:.98*n}];for(let o of i)for(let s of t.branches)if(!(s.pts.length<2)){e.strokeStyle=X(o.rgb,o.alpha*s.alpha),e.lineWidth=Math.max(.8,o.scale*s.width),e.beginPath();for(let l=0;l<s.pts.length;l++){let c=s.pts[l];l===0?e.moveTo(c.x,c.y):e.lineTo(c.x,c.y)}e.stroke()}this.drawGlow(e,t.x,t.y,76*t.zoom*(.7+.3*n),"#93c5fd",n*.92,!0),this.drawStarFlare(e,t.x,t.y-2*t.zoom,68*t.zoom*n,"#c7d2fe",n,a*.5),e.restore()}}drawFireballs(e){for(let t of this.fireballs){if(t.delay>0)continue;let a=fe(1-t.life/t.max,0,1),n=je(t.r0,t.r1,At(a)),i=1-Xa(a);if(i<=.01)continue;let o=t.y+t.driftY*a;e.save(),e.globalCompositeOperation="lighter",this.drawGlow(e,t.x,o,n,t.color,i*.92,t.hotCore),t.hotCore&&a<.45&&this.drawGlow(e,t.x,o,n*.52,"#ffffff",(1-a/.45)*.78,!0),e.restore()}}drawStarBursts(e){for(let t of this.starbursts){if(t.delay>0)continue;let a=fe(1-t.life/t.max,0,1),n=je(t.r0,t.r1,At(a)),i=n*(t.jagged?.36:.24),o=1-At(a);if(o<=.01)continue;e.save(),e.translate(t.x,t.y),e.rotate(t.rot+t.spin*a),e.globalCompositeOperation="lighter",this.drawGlow(e,0,0,n*.92,t.color,o*.65,!0);let s=t.points*2;e.beginPath();for(let l=0;l<s;l++){let c=l/s*xe,d=t.jagged&&l%2===0?.8+.32*Math.sin(l*4.3+t.rot):1,p=(l%2===0?n:i)*d,u=Math.cos(c)*p,f=Math.sin(c)*p;l===0?e.moveTo(u,f):e.lineTo(u,f)}e.closePath(),e.fillStyle=X(t.rgb,o*.86),e.fill(),e.strokeStyle=X([255,255,255],o*.95),e.lineWidth=2,e.stroke(),e.restore()}}drawParticles(e){for(let t=0;t<this.particles.length;t++){let a=this.particles[t];!a.active||a.delay>0||a.additive||this.drawSingleParticle(e,a)}e.save(),e.globalCompositeOperation="lighter";for(let t=0;t<this.particles.length;t++){let a=this.particles[t];!a.active||a.delay>0||!a.additive||this.drawSingleParticle(e,a)}e.restore()}drawSingleParticle(e,t){let a=fe(1-t.life/t.max,0,1),n=t.kind==="smoke"?fe(a/.16,0,1)*(1-Xa(a)):1-Xa(a);if(n<=.01)return;let i=t.size*je(1,t.scaleEnd,a);switch(t.kind){case"spark":{let o=Math.hypot(t.vx,t.vy),s=fe(o*.048,i*1.4,i*5.8);this.drawGlow(e,t.x,t.y,i*t.glowScale,t.color,n*.64,!0),e.save(),e.translate(t.x,t.y),e.rotate(t.rot),e.strokeStyle=X(t.rgb,n*.92),e.lineWidth=Math.max(1,i*.7),e.lineCap="round",e.beginPath(),e.moveTo(-s*.75,0),e.lineTo(s*.45,0),e.stroke(),e.strokeStyle=X([255,255,255],n),e.lineWidth=Math.max(.7,i*.32),e.stroke(),e.restore();break}case"ember":{let o=.72+.28*Math.sin(this.time*22+t.phase);this.drawGlow(e,t.x,t.y,i*t.glowScale,t.color,n*o*.88,!0);break}case"smoke":{let o=t.rgb[0]>140?"dust":t.rgb[0]>70?"warm":"dark",s=this.sprites.getSmokeSprite(o);e.save(),e.translate(t.x,t.y),e.rotate(t.rot),e.globalAlpha=n*(o==="dust"?.56:.68),e.drawImage(s,-i,-i,i*2,i*2),e.restore();break}case"feather":{let o=Math.cos(t.rot*1.5+t.phase),s=.28+Math.abs(o)*.72;e.save(),e.translate(t.x,t.y),e.rotate(t.rot),e.scale(1,s),e.globalAlpha=n*.94,e.fillStyle=t.color,e.beginPath(),e.moveTo(-i*1.25,0),e.quadraticCurveTo(-i*.2,-i*.62,i*1.15,-i*.14),e.quadraticCurveTo(i*.35,i*.52,-i*1.25,0),e.closePath(),e.fill(),e.strokeStyle="rgba(255,255,255,0.68)",e.lineWidth=Math.max(.6,i*.12),e.beginPath(),e.moveTo(-i*1.35,.05*i),e.lineTo(i*.98,-i*.08),e.stroke(),e.restore();break}case"petal":{let o=.32+Math.abs(Math.sin(t.rot*1.4+t.phase))*.68;this.drawGlow(e,t.x,t.y,i*1.9,t.color,n*.35,!1),e.save(),e.translate(t.x,t.y),e.rotate(t.rot),e.scale(1,o),e.fillStyle=X(t.rgb,n*.85),e.beginPath(),e.moveTo(-i*.8,0),e.quadraticCurveTo(0,-i*.92,i*.9,0),e.quadraticCurveTo(0,i*.72,-i*.8,0),e.closePath(),e.fill(),e.restore();break}case"ring_spark":{this.drawGlow(e,t.x,t.y,i*2.5,t.color,n*.7,!0),e.save(),e.translate(t.x,t.y),e.rotate(t.rot),e.fillStyle=X([255,255,255],n*.94),e.beginPath(),e.moveTo(0,-i*1.2),e.lineTo(i*.62,0),e.lineTo(0,i*1.2),e.lineTo(-i*.62,0),e.closePath(),e.fill(),e.restore();break}case"wood_splinter":{e.save(),e.translate(t.x,t.y),e.rotate(t.rot),e.globalAlpha=n,e.fillStyle=t.color,e.strokeStyle="#3b2412",e.lineWidth=1,e.beginPath(),e.moveTo(-i*1.1,-i*.28),e.lineTo(i*1.05,-i*.12),e.lineTo(i*.72,i*.3),e.lineTo(-i*.95,i*.24),e.closePath(),e.fill(),e.stroke(),e.restore();break}case"lightning_mote":{let o=.55+.45*Math.sin(this.time*40+t.phase);this.drawGlow(e,t.x,t.y,i*2.6,t.color,n*o*.85,!0),e.save(),e.translate(t.x,t.y),e.rotate(t.rot+Math.floor(this.time*24)*.8),e.strokeStyle=X([255,255,255],n*o),e.lineWidth=Math.max(1,i*.34),e.beginPath(),e.moveTo(-i*1.3,-i*.3),e.lineTo(-i*.2,i*.4),e.lineTo(i*.35,-i*.35),e.lineTo(i*1.25,i*.25),e.stroke(),e.restore();break}case"cross_plus":{this.drawGlow(e,t.x,t.y,i*2.5,t.color,n*.65,!0),e.save(),e.translate(t.x,t.y);let o=i*.92,s=Math.max(1.2,i*.34);e.fillStyle=X(t.rgb,n*.92),e.fillRect(-s*.5,-o,s,o*2),e.fillRect(-o,-s*.5,o*2,s),e.fillStyle=X([255,255,255],n*.92),e.fillRect(-s*.26,-o*.8,s*.52,o*1.6),e.fillRect(-o*.8,-s*.26,o*1.6,s*.52),e.restore();break}}}drawFloats(e){if(this.floats.length!==0){e.save(),e.textAlign="center",e.textBaseline="middle";for(let t of this.floats){let a=fe(1-t.life/t.max,0,1),n=a<.16?je(.35,1.24,zr(a/.16)):a<.28?je(1.24,1,(a-.16)/.12):1,i=a>.68?1-(a-.68)/.32:1;if(!(i<=.01)){if(e.save(),e.translate(t.x,t.y),e.scale(n,n),e.globalAlpha=i,t.glow){e.save(),e.globalCompositeOperation="lighter";let o=Math.max(46,t.text.length*t.size*.52);this.drawGlow(e,0,0,o,t.color,.42*i,!1),e.restore()}if(e.font=`900 ${Math.round(t.size)}px Inter, system-ui, sans-serif`,e.lineJoin="round",e.miterLimit=2,e.fillStyle="rgba(8, 6, 14, 0.72)",e.fillText(t.text,0,2.5),e.strokeStyle="#0c0a14",e.lineWidth=Math.max(4.5,t.size*.24),e.strokeText(t.text,0,0),e.fillStyle=t.color,e.fillText(t.text,0,0),t.sub){e.font="800 10.5px Inter, system-ui, sans-serif";let o=7,s=16,c=e.measureText(t.sub).width+o*2,d=t.size*.58;md(e,-c*.5,d-s*.5,c,s,5),e.fillStyle="rgba(12, 10, 20, 0.88)",e.fill(),e.strokeStyle=X(t.rgb,.82),e.lineWidth=1.25,e.stroke(),e.fillStyle="#fef9c3",e.fillText(t.sub,0,d+.5)}e.restore()}}e.restore()}}};function Ps(r,e,t,a){let n=r*e.dzV,i=e.elevOffsets?.[r]??0,o=t!==void 0&&a!==void 0?e.tileHeightOffsets?.[`${Math.round(t)},${Math.round(a)}`]??0:0;return n+i+o}function Bt(r,e,t,a){let i=(r.fitMode??"cover")==="contain"?Math.min(a,t/r.imageAspect):Math.max(t/r.imageAspect,a),o=r.floorScale??1,s=i*r.imageAspect*o*e.zoom,l=i*o*e.zoom,c=(r.floorOffsetX??0)*t,d=(r.floorOffsetY??0)*a;return{x:(t-s)/2+c+e.panX,y:(a-l)/2+d+e.panY,w:s,h:l}}function kt(r,e,t,a,n,i=!0,o){let s=a.originU+r*a.vxU+e*a.vyU,l=o!==void 0?t*a.dzV+o:i?Ps(t,a,r,e):Ps(t,a),c=a.originV+r*a.vxV+e*a.vyV+l,d=a.vxU*n.w,p=a.vxV*n.h,u=a.vyU*n.w,f=a.vyV*n.h,h=Math.abs(d-u),g=Math.abs(p+f),m=Math.abs(a.dzV*n.h);return{sx:n.x+s*n.w,sy:n.y+c*n.h,tw:h,th:g,eh:m}}function xa(r,e,t,a,n,i){let o=i!==void 0?t*a.dzV+i:Ps(t,a,r,e),s=(l,c)=>{let d=a.originU+l*a.vxU+c*a.vyU,p=a.originV+l*a.vxV+c*a.vyV+o;return{x:n.x+d*n.w,y:n.y+p*n.h}};return[s(r-.5,e-.5),s(r+.5,e-.5),s(r+.5,e+.5),s(r-.5,e+.5)]}function Gr(r,e,t){let a=0,n=0;for(let i=0;i<4;i++){let o=t[i],s=t[(i+1)%4],l=(s.x-o.x)*(e-o.y)-(s.y-o.y)*(r-o.x);l>=0&&a++,l<=0&&n++}return a===4||n===4}function Ci(r,e,t,a,n,i){for(let o=(t-1)*2;o>=0;o--)for(let s=t-1;s>=0;s--){let l=o-s;if(l<0||l>=t)continue;let c=i(s,l);if(c<0)continue;let d=xa(s,l,c,a,n);if(Gr(r,e,d))return{x:s,y:l}}return null}function Ur(r,e,t,a,n,i){let o=new Map;for(let s of i){let l=s.x+s.y,c=o.get(l);c||(c=[],o.set(l,c)),c.push(s)}for(let s=(t-1)*2;s>=0;s--){let l=o.get(s);if(l){l.sort((c,d)=>d.score-c.score);for(let c of l){let d=xa(c.x,c.y,c.elev,a,n,c.offsetZ);if(Gr(r,e,d))return c.layerId?{x:c.x,y:c.y,layerId:c.layerId}:{x:c.x,y:c.y}}}}return null}function Rs(r,e,t,a){let n=t-1;switch(a){case 0:return{x:r,y:e};case 1:return{x:n-e,y:r};case 2:return{x:n-r,y:n-e};case 3:return{x:e,y:n-r}}}function fd(r,e,t,a){let n=t-1;switch(a){case 0:return{x:r,y:e};case 1:return{x:e,y:n-r};case 2:return{x:n-r,y:n-e};case 3:return{x:n-e,y:r}}}function Wr(r,e){let t=["N","E","S","W"],a=(t.indexOf(r)+e)%4,n=t[a];return n==="E"||n==="N"}function Xe(r,e,t,a,n,i,o){let s=Rs(r,e,a,n.rotation),l=n.tileW*n.zoom,c=n.tileH*n.zoom,d=n.elevH*n.zoom,p=i/2+n.panX,u=o/2+n.panY-a*c*.36;return{sx:p+(s.x-s.y)*(l/2),sy:u+(s.x+s.y)*(c/2)-t*d,tw:l,th:c,eh:d}}function Bn(r,e,t,a,n,i,o){for(let s=(t-1)*2;s>=0;s--)for(let l=0;l<t;l++){let c=s-l;if(c<0||c>=t)continue;let d=fd(l,c,t,a.rotation),p=o(d.x,d.y);if(p<0)continue;let u=Xe(d.x,d.y,p,t,a,n,i);if(Math.abs(r-u.sx)/(u.tw/2)+Math.abs(e-u.sy)/(u.th/2)<=1.02)return d}return null}function Kr(r,e){let t=["N","E","S","W"];switch(t[(t.indexOf(r)+e)%4]){case"E":return{dx:.72,dy:.36};case"S":return{dx:-.72,dy:.36};case"W":return{dx:-.72,dy:-.36};case"N":return{dx:.72,dy:-.36}}}var Xr={morning:{skyOverlay:"rgba(255, 240, 206, 0.04)",rayStart:"rgba(255, 238, 186, 0.16)",rayMid:"rgba(255, 232, 168, 0.05)",leftTint:["rgba(255, 240, 200, 0.16)","rgba(62, 52, 42, 0.24)"],rightTint:["rgba(44, 54, 78, 0.34)","rgba(28, 34, 52, 0.56)"],warmTop:"rgba(255, 244, 208, 0.04)",mistTint:"rgba(248, 246, 238, 0.36)",vigColor:"rgba(18, 24, 38, 0.30)",dustColor:"#fff0be"},breezy:{skyOverlay:"rgba(84, 128, 178, 0.22)",rayStart:"rgba(216, 238, 255, 0.13)",rayMid:"rgba(180, 214, 245, 0.04)",leftTint:["rgba(214, 236, 255, 0.12)","rgba(42, 58, 82, 0.28)"],rightTint:["rgba(28, 46, 74, 0.42)","rgba(18, 28, 48, 0.62)"],warmTop:"rgba(206, 230, 250, 0.03)",mistTint:"rgba(224, 238, 248, 0.38)",vigColor:"rgba(14, 24, 42, 0.38)",dustColor:"#dceeff"},sunset:{skyOverlay:"rgba(226, 114, 78, 0.24)",rayStart:"rgba(255, 196, 116, 0.24)",rayMid:"rgba(246, 134, 96, 0.08)",leftTint:["rgba(255, 198, 132, 0.22)","rgba(88, 46, 56, 0.28)"],rightTint:["rgba(68, 42, 76, 0.42)","rgba(34, 22, 48, 0.64)"],warmTop:"rgba(255, 192, 132, 0.06)",mistTint:"rgba(255, 220, 196, 0.34)",vigColor:"rgba(30, 16, 36, 0.42)",dustColor:"#ffd99e"}},Ln=class Ln{constructor(e,t){k(this,"canvas");k(this,"ctx");k(this,"bank");k(this,"dpr",1);k(this,"width",1280);k(this,"height",720);k(this,"gridSize",14);k(this,"cam",{zoom:1,panX:0,panY:18,rotation:0,tileW:64,tileH:32,elevH:18});k(this,"visuals",new Map);k(this,"vfx",new Ei);k(this,"animator",new ki);k(this,"atmosphere",new Si);k(this,"ambientSparkAcc",0);k(this,"lastCasterId",null);k(this,"lastCasterSkillId",null);k(this,"camFxZoom",0);k(this,"camFxX",0);k(this,"camFxY",0);k(this,"speedScale",1);k(this,"shakeT",0);k(this,"shakeMag",0);k(this,"hitstopT",0);k(this,"cachedStageRef",null);k(this,"cachedElevMapRef",null);k(this,"cachedStageTiles",[]);k(this,"cachedStageBuckets",new Map);k(this,"cachedReachSig","");k(this,"cachedReachNodes",[]);k(this,"cachedMoveSet",new Set);k(this,"cachedSkillTilesSig","");k(this,"cachedAtkSet",new Set);k(this,"lastHoverPreviewKey","");k(this,"cachedHoverPreview",null);k(this,"cachedPreviewAffectedKeys",new Set);this.canvas=e;let a=e.getContext("2d");if(!a)throw new Error("Canvas 2D unavailable");this.ctx=a,this.bank=t,this.resize()}setSpeedScale(e){this.speedScale=Math.max(.5,Math.min(3,e))}triggerCameraPulse(e,t,a){this.camFxZoom=Math.max(this.camFxZoom,a);let n=Math.min(48,this.camFxZoom*this.width*.4),i=Math.min(34,this.camFxZoom*this.height*.36),o=e-this.width/2,s=t-this.height/2;this.camFxX=Math.max(-n,Math.min(n,-o*.14)),this.camFxY=Math.max(-i,Math.min(i,-s*.12))}playUltimateVFX(e,t,a){let n=e.state.units.find(s=>s.id===t),i=n?this.projectRef(e,{x:n.x,y:n.y,layerId:n.layerId}):{sx:this.width/2,sy:this.height/2,tw:64,th:32,eh:18},o=a==="tempestade_plumas"||a==="furia_fauna"?"feathers":a==="halito_sol"?"sunbreath":"aurora";this.vfx.playUltimateEffect(o,i.sx,i.sy,this.width,this.height,this.cam.zoom),this.triggerCameraPulse(i.sx,i.sy,.055),this.shake(11,.42),this.hitstopT=Math.max(this.hitstopT,.07),n&&this.animator.triggerCast(n.id,a==="furia_fauna"||a==="tempestade_plumas"?"#6ee7b7":a==="cem_sois"?"#fb923c":"#fde047")}resize(){this.dpr=Math.min(2,window.devicePixelRatio||1),this.width=window.innerWidth,this.height=window.innerHeight,this.canvas.width=Math.floor(this.width*this.dpr),this.canvas.height=Math.floor(this.height*this.dpr),this.ctx.setTransform(this.dpr,0,0,this.dpr,0,0),this.atmosphere.resize(this.width,this.height),this.recomputeTileSize()}recomputeTileSize(){let e=this.width/(this.gridSize*1.12),t=this.height*.92/(this.gridSize*.62);this.cam.tileW=Math.max(38,Math.min(82,Math.floor(Math.min(e,t)))),this.cam.tileH=Math.floor(this.cam.tileW/2),this.cam.elevH=Math.floor(this.cam.tileH*.56)}getDefaultPanX(e){if(!e)return 0;let t=this.width/Math.max(1,this.height);return t<1.52?-Math.round((1.52-t)*this.width*.24):0}getDefaultPanY(e){return e?0:-Math.round(this.height*.04)}getPaintedCfg(e){let t=e.state.stage.paintedBackdrop;return t&&t.imageUrl&&t.imageUrl.trim()?t:null}resetVisuals(e){this.gridSize=e.state.gridSize,this.recomputeTileSize(),this.visuals.clear(),this.animator.clear(),this.vfx.clear(),this.camFxZoom=0,this.camFxX=0,this.camFxY=0,this.shakeT=0,this.hitstopT=0,this.lastCasterId=null,this.lastCasterSkillId=null,this.invalidateCaches();let t=!!this.getPaintedCfg(e);this.cam.panX=this.getDefaultPanX(t),this.cam.panY=this.getDefaultPanY(t),this.cam.zoom=1,this.cam.rotation=0,e.state.units.forEach((a,n)=>{this.ensureVisual(e,a,n*.85)})}ensureVisual(e,t,a=0){let n=it(e.state,t),i=Math.max(0,n?.elev??e.getElev(t.x,t.y)),o=n?.offsetZ??0;this.animator.ensure(t.id,t.x,t.y,i,o,a||void 0);let s=this.visuals.get(t.id);return s||(s={x:t.x,y:t.y,z:i,offZ:o,pathQueue:[],hopT:0,lungeX:0,lungeY:0,flash:0,bobSeed:a||Math.random()*Math.PI*2,fallT:0},this.visuals.set(t.id,s)),s}invalidateCaches(){this.cachedStageRef=null,this.cachedElevMapRef=null,this.cachedStageTiles=[],this.cachedStageBuckets.clear(),this.cachedReachSig="",this.cachedReachNodes=[],this.cachedMoveSet=new Set,this.cachedSkillTilesSig="",this.cachedAtkSet=new Set,this.lastHoverPreviewKey="",this.cachedHoverPreview=null,this.cachedPreviewAffectedKeys=new Set}getStageTilesCached(e){let{stage:t,elevMap:a}=e.state;if(this.cachedStageRef!==t||this.cachedElevMapRef!==a){this.cachedStageRef=t,this.cachedElevMapRef=a;let n=Ha(t,a);this.cachedStageTiles=n;let i=new Map;for(let o of n){let s=o.x+o.y,l=i.get(s);l||(l=[],i.set(s,l)),l.push(o)}for(let o of i.values())o.sort((s,l)=>s.score-l.score);this.cachedStageBuckets=i,this.cachedReachSig="",this.cachedSkillTilesSig="",this.lastHoverPreviewKey=""}return{tiles:this.cachedStageTiles,buckets:this.cachedStageBuckets}}buildBattleStateSig(e,t){let a=e.state,n=0;for(let o in a.props)n++;let i="";for(let o of a.units)!o.alive||o.falling?i+=";0":i+=`;${o.id}:${o.x},${o.y},${o.layerId??""},${o.facing},${o.hp},${o.statuses.shield},${o.statuses.vulnerable},${o.druidForm??""}`;return`${a.stage.id}|${a.turnNumber}|${a.ended?1:0}|${a.fury}|${t.id}:${t.x},${t.y},${t.layerId??""}:${t.pa}:${t.pm}:${t.jump}:${t.flying?1:0}:${t.facing}:${t.druidForm??""}|${n}|${i}`}pickTile(e,t,a){let n=this.getPaintedCfg(e);if(n){let i=Bt(n,this.cam,this.width,this.height);if(Dt(e.state.stage)){let o=this.getStageTilesCached(e).tiles;return Ur(t,a,e.state.gridSize,n,i,o)}return Ci(t,a,e.state.gridSize,n,i,(o,s)=>e.getElev(o,s))}return Bn(t,a,e.state.gridSize,this.cam,this.width,this.height,(i,o)=>e.getElev(i,o))}project(e,t,a,n,i){let o=this.getPaintedCfg(e);if(o){let s=Bt(o,this.cam,this.width,this.height);return kt(t,a,n,o,s,i===void 0,i)}return Xe(t,a,n,e.state.gridSize,this.cam,this.width,this.height)}projectRef(e,t,a=0){let n=Ye(e.state,t.x,t.y,t.layerId),i=n?n.elev:Math.max(0,a),o=this.getPaintedCfg(e)?n?.offsetZ??0:void 0;return this.project(e,t.x,t.y,i,o)}shake(e=6,t=.2){this.shakeMag=Math.max(this.shakeMag,e),this.shakeT=Math.max(this.shakeT,t)}pushFloat(e,t,a,n,i,o,s){this.vfx.pushFloat(e,t,a,n,i,o,s)}handleEvents(e,t,a){let n=this.cam.zoom;for(let i of t)switch(i.type){case"ultimate":{this.playUltimateVFX(e,i.casterId,i.skillId);break}case"move":{let o=e.state.units.find(u=>u.id===i.unitId);if(!o)break;this.ensureVisual(e,o);let s=this.lastCasterId===o.id&&(this.lastCasterSkillId==="salto_acrobatico"||this.lastCasterSkillId==="investida_solar"||this.lastCasterSkillId==="passo_relampago"||this.lastCasterSkillId==="bote_lobo");this.animator.queueMove(o.id,i.path,s);let l=i.path[0],c=i.path[i.path.length-1],d=this.projectRef(e,l),p=this.projectRef(e,c);this.lastCasterId===o.id&&(this.lastCasterSkillId==="investida_solar"||this.lastCasterSkillId==="bote_lobo")?this.vfx.playSolarDash(d.sx,d.sy-d.tw*.28,p.sx,p.sy-p.tw*.28,n):this.lastCasterId===o.id&&(this.lastCasterSkillId==="salto_acrobatico"||this.lastCasterSkillId==="passo_relampago")?this.vfx.playWindVortex(d.sx,d.sy,n,.58):this.spawnSparks(p.sx,p.sy,"#f6e7be",5,45);break}case"undo":{let o=e.state.units.find(p=>p.id===i.unitId);if(!o)break;let s=this.ensureVisual(e,o),l=Ye(e.state,i.to.x,i.to.y,i.to.layerId),c=Math.max(0,l?.elev??e.getElev(i.to.x,i.to.y)),d=l?.offsetZ??0;s.x=i.to.x,s.y=i.to.y,s.z=c,s.offZ=d,s.pathQueue=[],this.animator.snap(o.id,i.to.x,i.to.y,c,d),this.vfx.playWindVortex(this.projectRef(e,i.to).sx,this.projectRef(e,i.to).sy,n,.48);break}case"attack":{let o=e.state.units.find(m=>m.id===i.casterId);if(!o)break;this.lastCasterId=i.casterId,this.lastCasterSkillId=i.skillId,this.ensureVisual(e,o);let s=this.projectRef(e,{x:o.x,y:o.y,layerId:o.layerId}),l=this.projectRef(e,i.targetCoord),c=l.sx-s.sx,d=l.sy-s.sy,p=Math.hypot(c,d)||1,u=c/p,f=d/p,h=e.getSkillDef(i.skillId),g=!!(h&&(h.isUltimate||h.id==="impacto"||h.id==="rajada_real"||h.id==="julgamento_juno"));if(h?.kind==="heal"||h?.kind==="buff"?this.animator.triggerCast(o.id,h.color):this.animator.triggerAttack(o.id,u,f,g),!h){this.vfx.playSlash(l.sx,l.sy-l.tw*.36,i.color,n,!1);break}switch(h.id){case"estocada":this.vfx.playSlash(l.sx,l.sy-l.tw*.38,"#e0f2fe",n,!1);break;case"impacto":this.vfx.playShieldSlam(l.sx,l.sy-l.tw*.25,u,f,n),this.triggerCameraPulse(l.sx,l.sy,.025);break;case"investida_solar":this.vfx.playSolarDash(s.sx,s.sy-s.tw*.28,l.sx,l.sy-l.tw*.28,n),this.vfx.playLightPillar(l.sx,l.sy,"#fde047",n,!1);break;case"bastiao":this.vfx.playBastion(s.sx,s.sy,n);break;case"flecha_alta":case"tiro_repulsor":this.vfx.playArrow(s.sx,s.sy-s.tw*.42,l.sx,l.sy-l.tw*.34,h.arcShot?88*n:18*n,h.color,n,h.id==="tiro_repulsor");break;case"chuva_flechas":{let m=[{x:0,y:0},{x:l.tw*.5,y:-l.th*.5},{x:-l.tw*.5,y:l.th*.5},{x:l.tw*.5,y:l.th*.5},{x:-l.tw*.5,y:-l.th*.5}];this.vfx.playArrowRain(l.sx,l.sy,m,h.color,n);break}case"salto_acrobatico":this.vfx.playWindVortex(s.sx,s.sy,n,.55);break;case"onda_solar":this.vfx.playSolarBeam(s.sx,s.sy-s.tw*.52,l.sx,l.sy-l.tw*.34,n);break;case"julgamento_juno":this.vfx.playLightPillar(l.sx,l.sy,"#fef08a",n,!0),this.vfx.addGroundRune(l.sx,l.sy,l.tw*.92,"#fde047",1.1),this.triggerCameraPulse(l.sx,l.sy,.03);break;case"luz_curativa":this.vfx.playHealSpiral(l.sx,l.sy,n);break;case"bencao_celeste":this.vfx.playBastion(l.sx,l.sy,n),this.vfx.addGroundRune(l.sx,l.sy,l.tw*.58,"#bae6fd",.9);break;case"garras":this.vfx.playClawSlash(l.sx,l.sy-l.tw*.34,n);break;case"rajada_vento":this.vfx.playWindVortex(l.sx,l.sy,n,.95);break;case"rajada_real":this.vfx.playWindVortex(l.sx,l.sy,n,1.45),this.triggerCameraPulse(l.sx,l.sy,.032);break;case"raio_borrasca":this.vfx.playLightningBolt(l.sx,l.sy,n),this.shake(8,.25);break;case"tempestade_plumas":{let m=[{x:0,y:0},{x:l.tw*.52,y:-l.th*.52},{x:-l.tw*.52,y:l.th*.52},{x:l.tw*.52,y:l.th*.52},{x:-l.tw*.52,y:-l.th*.52}];this.vfx.playArrowRain(l.sx,l.sy,m,"#fde68a",n*1.15),this.vfx.playWindVortex(l.sx,l.sy,n,1.5);break}case"egide_aurora":this.vfx.playLightPillar(s.sx,s.sy,"#fde047",n*1.2,!0),this.vfx.addGroundRune(s.sx,s.sy,s.tw*1.45,"#fef08a",1.5);break;case"halito_sol":this.vfx.playHealSpiral(s.sx,s.sy,n*1.2),this.vfx.addGroundRune(s.sx,s.sy,s.tw*1.6,"#fde68a",1.6);break;case"lanca_celeste":this.vfx.playSolarBeam(s.sx,s.sy-s.tw*.38,l.sx,l.sy-l.tw*.32,n);break;case"escudo_juizo":this.vfx.playShieldSlam(l.sx,l.sy-l.tw*.26,u,f,n*1.15),this.vfx.playBastion(s.sx,s.sy,n*.72),this.triggerCameraPulse(l.sx,l.sy,.028);break;case"consagracao":this.vfx.playLightPillar(l.sx,l.sy,"#fef08a",n*1.05,!0),this.vfx.addGroundRune(l.sx,l.sy,l.tw*.9,"#fbbf24",1.1);break;case"protecao_real":case"rugido_protetor":this.vfx.playBastion(s.sx,s.sy,n*1.18),this.vfx.addGroundRune(s.sx,s.sy,s.tw*1.05,i.color,1);break;case"juizo_egide":this.vfx.playLightPillar(s.sx,s.sy,"#f59e0b",n*1.25,!0),this.vfx.addGroundRune(s.sx,s.sy,s.tw*1.55,"#fbbf24",1.5);break;case"mordida_voraz":this.vfx.playClawSlash(l.sx,l.sy-l.tw*.34,n*1.05);break;case"bote_lobo":this.vfx.playSolarDash(s.sx,s.sy-s.tw*.26,l.sx,l.sy-l.tw*.26,n),this.vfx.playClawSlash(l.sx,l.sy-l.tw*.32,n*1.15);break;case"patada_sismica":this.vfx.playShieldSlam(l.sx,l.sy-l.tw*.2,u,f,n*1.28),this.vfx.addGroundRune(l.sx,l.sy,l.tw*.85,"#f59e0b",.9),this.triggerCameraPulse(l.sx,l.sy,.036);break;case"espinhos_juno":this.vfx.playWindVortex(l.sx,l.sy,n*1.15,1.1),this.vfx.addGroundRune(l.sx,l.sy,l.tw*.88,"#4ade80",1);break;case"vigor_selvagem":case"meditacao_solar":this.vfx.playHealSpiral(l.sx,l.sy,n*.95),this.vfx.playBastion(l.sx,l.sy,n*.72);break;case"furia_fauna":this.vfx.playWindVortex(s.sx,s.sy,n*1.3,1.65),this.vfx.addGroundRune(s.sx,s.sy,s.tw*1.5,"#34d399",1.45);break;case"punho_vendaval":this.vfx.playShieldSlam(l.sx,l.sy-l.tw*.3,u,f,n*.95);break;case"palma_espiritual":this.vfx.playSolarBeam(s.sx,s.sy-s.tw*.34,l.sx,l.sy-l.tw*.34,n*1.1),this.vfx.playShieldSlam(l.sx,l.sy-l.tw*.25,u,f,n*1.08);break;case"passo_relampago":this.vfx.playWindVortex(s.sx,s.sy,n,.7);break;case"cem_sois":this.vfx.playLightPillar(s.sx,s.sy,"#fb923c",n*1.3,!0),this.vfx.addGroundRune(s.sx,s.sy,s.tw*1.6,"#fde047",1.6);break;default:this.vfx.playSlash(l.sx,l.sy-l.tw*.36,i.color,n,g);break}break}case"damage":{let o=this.projectRef(e,i.at);if(i.tag?.includes("ESQUIVA")){this.pushFloat(o.sx,o.sy-o.tw*.86,"ESQUIVA!","#38bdf8",18,1.05);break}let s=e.state.units.find(d=>d.id===i.unitId),l=!!i.tag?.includes("CR\xCDTICO"),c=l||!!(i.tag?.includes("COSTAS")||i.tag?.includes("EXPLOS\xC3O")||i.tag?.includes("QUEDA"));if(s){let d=this.ensureVisual(e,s);d.flash=.22;let p=this.lastCasterId?e.state.units.find(m=>m.id===this.lastCasterId):null,u=p?this.projectRef(e,{x:p.x,y:p.y,layerId:p.layerId}):o,f=Math.hypot(o.sx-u.sx,o.sy-u.sy)||1,h=p?(o.sx-u.sx)/f:s.team==="enemy"?1:-1,g=p?(o.sy-u.sy)/f:0;this.animator.triggerHurt(s.id,h,g,c||i.amount>=32)}this.pushFloat(o.sx,o.sy-o.tw*.84,i.amount>0?`-${i.amount}`:`ESC ${i.absorbed}`,i.amount>0?l||i.tag?.includes("COSTAS")?"#fde047":i.color:"#7dd3fc",l?26:c?23:19,l?1.32:1.18,i.tag||(i.absorbed>0&&i.amount>0?`(-${i.absorbed} esc)`:void 0)),s?.flying&&this.spawnFeathers(o.sx,o.sy-o.tw*.42,s.sprite==="harpy-wind"?"#c49ef0":s.sprite==="harpy-claw"?"#dfa26f":s.sprite==="harpy-storm"?"#a6cde8":"#e4c177",9),this.spawnSparks(o.sx,o.sy-o.tw*.4,l?"#fde047":i.color,l?18:c?14:9,l?165:c?145:115),this.hitstopT=Math.max(this.hitstopT,l?.068:c?.058:.04),this.shake(l?10:c?8:5,l?.26:c?.22:.16),c&&this.triggerCameraPulse(o.sx,o.sy,l?.036:.025);break}case"heal":{let o=this.projectRef(e,i.at);this.pushFloat(o.sx,o.sy-o.tw*.82,`+${i.amount}`,"#6ee7b7",20,1.12),this.vfx.playHealSpiral(o.sx,o.sy,n*.85);break}case"shield":{let o=this.projectRef(e,i.at);this.pushFloat(o.sx,o.sy-o.tw*.78,`+${i.amount} ESC`,"#7dd3fc",16,1),this.vfx.playBastion(o.sx,o.sy,n*.82);break}case"status":{let o=this.projectRef(e,i.at);this.pushFloat(o.sx,o.sy-o.tw*.98,i.label,i.status==="burn"?"#fb923c":i.status==="vulnerable"?"#f472b6":i.status==="cleanse"?"#a7f3d0":"#7dd3fc",12,.95);break}case"xp":{if(i.leveledUp){let o=this.projectRef(e,i.at);this.pushFloat(o.sx,o.sy-o.tw*1.18,`LEVEL UP! Nvl ${i.newLevel}`,"#fef08a",18,1.65,"+1 Ponto de Skill"),this.vfx.playLevelUp(o.sx,o.sy,n)}break}case"push":{let o=e.state.units.find(l=>l.id===i.unitId);if(!o)break;this.ensureVisual(e,o),this.animator.queuePush(o.id,i.to,i.kind);let s=this.projectRef(e,i.to);this.pushFloat(s.sx,s.sy-s.tw*.92,i.kind==="drop"?"QUEDA!":"EMPURRADO!","#fdba74",14,.9),this.spawnSparks(s.sx,s.sy-8,"#fde68a",9,95);break}case"collision":{let o=this.projectRef(e,i.at);this.vfx.playCollisionImpact(o.sx,o.sy-o.tw*.25,n),this.shake(9,.24),this.triggerCameraPulse(o.sx,o.sy,.024);break}case"barrel-explode":{let o=this.projectRef(e,i.at);this.vfx.playBarrelExplosion(o.sx,o.sy-6,n),this.pushFloat(o.sx,o.sy-o.tw*.82,"BOOM!","#fde047",26,1.1,"EXPLOS\xC3O"),this.shake(15,.45),this.hitstopT=Math.max(this.hitstopT,.072),this.triggerCameraPulse(o.sx,o.sy,.05);break}case"prop-destroy":{if(i.prop!=="barrel-explosive"){let o=this.projectRef(e,i.at);this.vfx.playCrateBreak(o.sx,o.sy-10,n)}break}case"death":{if(!i.ringout){let o=e.state.units.find(l=>l.id===i.unitId),s=this.projectRef(e,i.at);this.animator.triggerDeath(i.unitId),o?.flying&&this.spawnFeathers(s.sx,s.sy-s.tw*.4,"#f8e9cb",18),this.spawnSparks(s.sx,s.sy-s.tw*.35,"#fef08a",14,120)}break}case"ringout":{let o=e.state.units.find(l=>l.id===i.unitId),s=this.projectRef(e,i.at,0);if(o){let l=this.ensureVisual(e,o);l.fallT=.001,l.pathQueue=[];let c=this.lastCasterId?e.state.units.find(u=>u.id===this.lastCasterId):null,d=c?this.projectRef(e,{x:c.x,y:c.y,layerId:c.layerId}):{sx:s.sx-1,sy:s.sy},p=Math.hypot(s.sx-d.sx,s.sy-d.sy)||1;this.animator.triggerRingOut(o.id,(s.sx-d.sx)/p,(s.sy-d.sy)/p)}this.pushFloat(s.sx,s.sy-48,"QUEDA NO ABISMO!","#fb923c",23,1.55,"RING-OUT!"),this.vfx.playRingOutBurst(s.sx,s.sy-16,n),this.shake(14,.5),this.hitstopT=Math.max(this.hitstopT,.075),this.triggerCameraPulse(s.sx,s.sy,.055),window.setTimeout(()=>a(i.unitId),920);break}case"end":{if(i.winner==="hero"){let o=e.state.units.filter(s=>s.team==="hero"&&s.alive).map(s=>s.id);this.animator.setVictory(o),this.vfx.triggerFlash("#fef3c7",.34,.55)}break}case"transform":{let o=this.projectRef(e,i.at),s=i.form==="wolf"?"#34d399":i.form==="bear"?"#f59e0b":"#a7f3d0",l=i.form==="wolf"?"FORMA DE LOBO!":i.form==="bear"?"FORMA DE URSO!":"FORMA HUMANA";this.animator.triggerCast(i.unitId,s),this.vfx.playWindVortex(o.sx,o.sy,n*1.25,1.3),this.vfx.addGroundRune(o.sx,o.sy,o.tw*1.05,s,1.15),this.vfx.triggerFlash(s,.22,.28),this.triggerCameraPulse(o.sx,o.sy,.04),this.shake(6,.22),this.pushFloat(o.sx,o.sy-o.tw*1.08,l,s,18,1.4,"Metamorfose");break}case"passive-trigger":{let o=this.projectRef(e,i.at);this.pushFloat(o.sx,o.sy-o.tw*1.14,`\u2726 ${i.label}`,"#fef3c7",12,1.05,i.name);break}case"combo":{let o=this.projectRef(e,i.at);this.pushFloat(o.sx,o.sy-o.tw*1.28,i.label,i.color,25,1.75,i.sub),this.triggerCameraPulse(o.sx,o.sy,.058),this.shake(12,.38),this.hitstopT=Math.max(this.hitstopT,.11),this.vfx.triggerFlash(i.color,.2,.26);break}}}spawnSparks(e,t,a,n,i){if(n<=6&&a==="#f6e7be"){this.vfx.playCrateBreak(e,t,.38);return}this.vfx.playSlash(e,t,a,Math.max(.55,i/150),!1)}spawnFeathers(e,t,a,n){n>=12?this.vfx.playRingOutBurst(e,t,.72):this.vfx.playWindVortex(e,t,.52,.65)}drawIslandUnderbelly(e,t){let a=this.ctx,n=e.state.gridSize,i=this.project(e,(n-1)/2,(n-1)/2,0),o=this.project(e,0,n-1,0),s=this.project(e,n-1,0,0),l=this.project(e,n-1,n-1,0),c=Math.abs(s.sx-o.sx)*.54,d=l.sy+i.eh*.9;a.save();let p=a.createRadialGradient(i.sx,d-i.eh*1.6,12,i.sx,d-i.eh*1.6,c*1.05);p.addColorStop(0,"rgba(32, 38, 56, 0.30)"),p.addColorStop(.58,"rgba(38, 44, 62, 0.10)"),p.addColorStop(1,"rgba(38, 44, 62, 0)"),a.save(),a.translate(i.sx,d-i.eh*1.6),a.scale(1.05,.36),a.fillStyle=p,a.beginPath(),a.arc(0,0,c*1.05,0,Math.PI*2),a.fill(),a.restore();let u=[{ox:-c*.42,oy:-i.eh*.6,r:c*.44},{ox:c*.4,oy:-i.eh*.8,r:c*.42},{ox:0,oy:i.eh*.2,r:c*.52}];for(let f of u){let h=a.createRadialGradient(i.sx+f.ox,d+f.oy,4,i.sx+f.ox,d+f.oy,f.r);h.addColorStop(0,t.mistTint.replace(/[\d.]+\)$/,"0.32)")),h.addColorStop(.6,t.mistTint.replace(/[\d.]+\)$/,"0.10)")),h.addColorStop(1,"rgba(240, 240, 240, 0)"),a.save(),a.translate(i.sx+f.ox,d+f.oy),a.scale(1.18,.32),a.fillStyle=h,a.beginPath(),a.arc(0,0,f.r,0,Math.PI*2),a.fill(),a.restore()}a.restore()}drawTexturedDiamond(e,t,a,n,i,o,s){let l=this.ctx,c=this.bank.textures[i],d=a/2,p=n/2;if(l.save(),l.beginPath(),l.moveTo(e,t-p),l.lineTo(e+d,t),l.lineTo(e,t+p),l.lineTo(e-d,t),l.closePath(),l.clip(),c&&c.complete&&c.naturalWidth>0){let f=Math.max(1,c.naturalWidth-112),h=((o*53+s*29)%f+f)%f,g=((o*19+s*67)%f+f)%f,m=1/112;l.transform(d*m,p*m,-d*m,p*m,e,t-p),l.drawImage(c,h,g,112,112,0,0,112,112)}else l.fillStyle=i==="grass"?"#92a452":i==="water"?"#4b9fb5":i==="stone"?"#dfd6be":"#d8c59e",l.fill();l.restore()}drawTexturedFace(e,t,a,n,i,o,s,l,c){let d=this.ctx,p=a/2,u=n/2,f=this.bank.textures.cliff;if(d.save(),d.beginPath(),o==="left"?(d.moveTo(e-p,t),d.lineTo(e,t+u),d.lineTo(e,t+u+i),d.lineTo(e-p,t+i)):(d.moveTo(e+p,t),d.lineTo(e,t+u),d.lineTo(e,t+u+i),d.lineTo(e+p,t+i)),d.closePath(),d.clip(),f&&f.complete&&f.naturalWidth>0){let g=Math.min(f.naturalHeight,Math.max(64,Math.floor(i/Math.max(1,p)*128))),m=Math.max(1,f.naturalWidth-128),S=Math.max(1,f.naturalHeight-g),y=((s*41+l*73)%m+m)%m,w=((s*17+l*37)%S+S)%S;o==="left"?d.transform(p/128,u/128,0,i/g,e-p,t):d.transform(-p/128,u/128,0,i/g,e+p,t),d.drawImage(f,y,w,128,g,0,0,128,g)}else d.fillStyle=o==="left"?"#b5a486":"#736c63",d.fill();if(d.restore(),d.save(),d.beginPath(),o==="left"){d.moveTo(e-p,t),d.lineTo(e,t+u),d.lineTo(e,t+u+i),d.lineTo(e-p,t+i),d.closePath();let h=d.createLinearGradient(e-p,t,e,t+i);h.addColorStop(0,c.leftTint[0]),h.addColorStop(1,c.leftTint[1]),d.fillStyle=h,d.fill()}else{d.moveTo(e+p,t),d.lineTo(e,t+u),d.lineTo(e,t+u+i),d.lineTo(e+p,t+i),d.closePath();let h=d.createLinearGradient(e,t,e+p,t+i);h.addColorStop(0,c.rightTint[0]),h.addColorStop(1,c.rightTint[1]),d.fillStyle=h,d.fill()}d.restore()}drawBridgeDeck(e,t,a,n,i,o,s,l){let c=this.ctx,d=o/2,p=s/2,u=l.style==="wood",f=u?"#9e6b3f":"#dcd2bb",h=u?"#5b391e":"#857b6c",g=u?"#6e4524":"#e8dfc9",m=this.cam.rotation%2===0?l.axis==="y":l.axis==="x";c.save(),c.fillStyle=u?"rgba(66, 40, 22, 0.78)":"rgba(98, 92, 84, 0.85)",c.beginPath(),c.moveTo(n-d,i),c.lineTo(n,i+p),c.lineTo(n,i+p+10*this.cam.zoom),c.lineTo(n-d,i+10*this.cam.zoom),c.closePath(),c.fill(),c.beginPath(),c.moveTo(n+d,i),c.lineTo(n,i+p),c.lineTo(n,i+p+10*this.cam.zoom),c.lineTo(n+d,i+10*this.cam.zoom),c.closePath(),c.fill(),c.beginPath(),c.moveTo(n,i-p*.96),c.lineTo(n+d*.96,i),c.lineTo(n,i+p*.96),c.lineTo(n-d*.96,i),c.closePath(),c.fillStyle=f,c.fill(),c.strokeStyle=h,c.lineWidth=1.4*this.cam.zoom,c.stroke(),c.strokeStyle=u?"rgba(54, 30, 14, 0.45)":"rgba(84, 76, 66, 0.28)",c.lineWidth=1*this.cam.zoom;for(let y=-2;y<=2;y++){let w=y*.28;m?(c.beginPath(),c.moveTo(n-d*.46+w*d*.46,i-p*.46+w*p*.46),c.lineTo(n+d*.46+w*d*.46,i+p*.46-w*p*.46),c.stroke()):(c.beginPath(),c.moveTo(n-d*.46-w*d*.46,i+p*.46+w*p*.46),c.lineTo(n+d*.46-w*d*.46,i-p*.46+w*p*.46),c.stroke())}let S=y=>{let w=["NW","NE","SE","SW"],E=w[(w.indexOf(y)+this.cam.rotation)%4],P=0,R=0,T=0,v=0;E==="NW"?(P=n-d,R=i,T=n,v=i-p):E==="NE"?(P=n,R=i-p,T=n+d,v=i):E==="SE"?(P=n+d,R=i,T=n,v=i+p):(P=n-d,R=i,T=n,v=i+p),c.strokeStyle=g,c.lineWidth=(u?3.2:4.2)*this.cam.zoom,c.beginPath(),c.moveTo(P,R-3*this.cam.zoom),c.lineTo(T,v-3*this.cam.zoom),c.stroke(),c.strokeStyle=h,c.lineWidth=1.1,c.beginPath(),c.moveTo(P,R-4.5*this.cam.zoom),c.lineTo(T,v-4.5*this.cam.zoom),c.stroke()};l.axis==="y"?(qa(e.state,t-1,a)||S("NW"),qa(e.state,t+1,a)||S("SE")):(qa(e.state,t,a-1)||S("NE"),qa(e.state,t,a+1)||S("SW")),c.restore()}drawStaircase(e,t,a,n,i,o){let s=this.ctx,l=a/2,c=n/2,d=["N","E","S","W"],p=d[(d.indexOf(o)+this.cam.rotation)%4],u=4;s.save();for(let f=0;f<u;f++){let h=f/u,g=(h+1/u)*i*.92,m=l*.72,S=c*.72,y=0,w=0,E=h-.38;switch(p){case"N":y=E*l*.65,w=-E*c*.65;break;case"E":y=E*l*.65,w=E*c*.65;break;case"S":y=-E*l*.65,w=E*c*.65;break;case"W":y=-E*l*.65,w=-E*c*.65;break}let P=e+y,R=t+w-g*.45;s.beginPath(),s.moveTo(P,R-S*.36),s.lineTo(P+m*.48,R),s.lineTo(P,R+S*.36),s.lineTo(P-m*.48,R),s.closePath(),s.fillStyle=f%2===0?"#e5dbc2":"#d5c7a8",s.fill(),s.strokeStyle="rgba(58, 46, 36, 0.42)",s.lineWidth=.9,s.stroke(),s.fillStyle="#8b8070",s.fillRect(P-m*.32,R+S*.12,m*.64,3.2*this.cam.zoom)}s.restore()}drawLowWall(e,t,a,n,i){let o=this.ctx,s=a/2,l=n/2,c=11*this.cam.zoom,d=["NW","NE","SE","SW"],p=d[(d.indexOf(i.side)+this.cam.rotation)%4],u=0,f=0,h=0,g=0;switch(p){case"NW":u=e-s,f=t,h=e,g=t-l;break;case"NE":u=e,f=t-l,h=e+s,g=t;break;case"SE":u=e+s,f=t,h=e,g=t+l;break;case"SW":u=e-s,f=t,h=e,g=t+l;break}o.save(),o.beginPath(),o.moveTo(u,f),o.lineTo(h,g),o.lineTo(h,g-c),o.lineTo(u,f-c),o.closePath(),o.fillStyle=p==="NW"||p==="SW"?"#cfc2a6":"#968c7c",o.fill(),o.strokeStyle="rgba(46, 36, 32, 0.55)",o.lineWidth=1.1,o.stroke(),o.strokeStyle="#efe5ca",o.lineWidth=2.6*this.cam.zoom,o.beginPath(),o.moveTo(u,f-c),o.lineTo(h,g-c),o.stroke(),o.restore()}drawCliffVines(e,t,a,n,i,o,s){let l=this.ctx,c=a/2,d=n/2;l.save();for(let p=0;p<3;p++){let u=.2+p*.28,f=p%2===0?-1:1,h=e+f*c*u,g=t+d*(1-u),m=Math.min(i*.78,(18+(s*13+p*19)%24)*this.cam.zoom),S=Math.sin(o*1.9+s+p)*2.4*this.cam.zoom;l.strokeStyle="#4e6331",l.lineWidth=2*this.cam.zoom,l.beginPath(),l.moveTo(h,g+1),l.quadraticCurveTo(h+S,g+m*.5,h+S*1.4,g+m),l.stroke(),l.fillStyle=p===1?"#8fa14e":"#6f873c";for(let y=5;y<m;y+=7*this.cam.zoom){let w=h+S*(y/m)+(y%2===0?-2.5:2.5)*this.cam.zoom;l.beginPath(),l.ellipse(w,g+y,3.2*this.cam.zoom,2*this.cam.zoom,.3,0,Math.PI*2),l.fill()}}l.restore()}drawBlock(e,t,a,n,i,o){let s=this.ctx,{sx:l,sy:c,tw:d,th:p,eh:u}=this.project(e,t,a,n),f=d/2,h=p/2,g=e.getTerrain(t,a),m=qa(e.state,t,a);if(m&&e.state.stage.waterTiles.every(T=>T.x!==t||T.y!==a)&&m){this.drawBridgeDeck(e,t,a,l,c,d,p,m);return}let y=(n+2.6)*u;this.drawTexturedFace(l,c,d,p,y,"left",t,a,o),this.drawTexturedFace(l,c,d,p,y,"right",t+3,a+7,o),g==="grass"&&(s.fillStyle="rgba(104, 126, 56, 0.86)",s.beginPath(),s.moveTo(l-f,c),s.lineTo(l,c+h),s.lineTo(l,c+h+5*this.cam.zoom),s.lineTo(l-f,c+5*this.cam.zoom),s.closePath(),s.fill(),s.fillStyle="rgba(64, 82, 36, 0.84)",s.beginPath(),s.moveTo(l+f,c),s.lineTo(l,c+h),s.lineTo(l,c+h+4.5*this.cam.zoom),s.lineTo(l+f,c+4.5*this.cam.zoom),s.closePath(),s.fill()),e.state.stage.vines.some(T=>T.x===t&&T.y===a)&&this.drawCliffVines(l,c,d,p,y,i,t*7+a*13);let w=m?"water":g==="abyss"||g==="bridge"?"stone":g;if(this.drawTexturedDiamond(l,c,d+.6,p+.6,w,t,a),w==="water"?this.atmosphere.drawWaterShimmer(s,l,c,d,p,i,t,a):(s.save(),s.beginPath(),s.moveTo(l,c-h),s.lineTo(l+f,c),s.lineTo(l,c+h),s.lineTo(l-f,c),s.closePath(),s.fillStyle=o.warmTop,s.fill(),(t+a)%2===1&&(s.fillStyle="rgba(40, 34, 28, 0.05)",s.fill()),s.restore()),Yt(e.state,t-1,a)>n||Yt(e.state,t,a-1)>n){s.save(),s.beginPath(),s.moveTo(l,c-h),s.lineTo(l+f,c),s.lineTo(l,c+h),s.lineTo(l-f,c),s.closePath();let T=s.createLinearGradient(l-f*.5,c-h*.5,l+f*.4,c+h*.4);T.addColorStop(0,"rgba(22, 28, 46, 0.24)"),T.addColorStop(1,"rgba(22, 28, 46, 0.02)"),s.fillStyle=T,s.fill(),s.restore()}s.strokeStyle="rgba(62, 50, 38, 0.24)",s.lineWidth=.95,this.traceRoundedPoly([{x:l,y:c-h*.94},{x:l+f*.94,y:c},{x:l,y:c+h*.94},{x:l-f*.94,y:c}],.14),s.stroke(),n>=1&&(s.strokeStyle="rgba(255, 245, 206, 0.34)",s.lineWidth=1.2*this.cam.zoom,s.beginPath(),s.moveTo(l-f+1,c),s.lineTo(l,c-h+1),s.stroke()),m&&this.drawBridgeDeck(e,t,a,l,c-2*this.cam.zoom,d,p,m);let E=e.state.stage.stairs.find(T=>T.x===t&&T.y===a);E&&this.drawStaircase(l,c,d,p,u,E.dir);let P=e.state.stage.walls.filter(T=>T.x===t&&T.y===a);for(let T of P)this.drawLowWall(l,c,d,p,T);let R=e.state.stage.waterfallEdges.find(T=>T.x===t&&T.y===a);if(R&&w==="water"&&this.cam.rotation===0){let T=R.side==="right"?{x:t+1,y:a}:{x:t,y:a+1};Yt(e.state,T.x,T.y)<0&&this.drawWaterfall(l,c,d,p,y+150*this.cam.zoom,R.side,i,o)}}drawWaterfall(e,t,a,n,i,o,s,l){let c=this.ctx,d=a/2,p=n/2;c.save(),c.beginPath(),o==="left"?(c.moveTo(e-d*.92,t+1),c.lineTo(e-d*.06,t+p-1),c.lineTo(e-d*.06,t+p+i),c.lineTo(e-d*.92,t+i)):(c.moveTo(e+d*.92,t+1),c.lineTo(e+d*.06,t+p-1),c.lineTo(e+d*.06,t+p+i),c.lineTo(e+d*.92,t+i)),c.closePath();let u=c.createLinearGradient(0,t,0,t+p+i);u.addColorStop(0,"rgba(132, 224, 236, 0.92)"),u.addColorStop(.28,"rgba(66, 158, 182, 0.78)"),u.addColorStop(.58,"rgba(164, 226, 238, 0.36)"),u.addColorStop(.84,"rgba(244, 242, 234, 0.08)"),u.addColorStop(1,"rgba(244, 242, 234, 0)"),c.fillStyle=u,c.fill(),c.clip(),c.strokeStyle="rgba(246, 252, 255, 0.56)",c.lineWidth=2*this.cam.zoom;let f=o==="left"?-1:1;for(let y=0;y<6;y++){let w=(y+.5)/6,E=e+f*d*w*.86,P=t+p*(1-w),R=(s*90+y*37)%(i*.9);c.globalAlpha=Math.max(0,1-R/(i*.85)),c.beginPath(),c.moveTo(E,P+R-22),c.lineTo(E,P+R+14),c.stroke()}c.globalAlpha=1,c.restore();let h=e+(o==="left"?-d*.46:d*.46),g=t+p+i*.55;for(let y=0;y<3;y++){let w=Math.sin(s*1.4+y*2.1)*9*this.cam.zoom,E=(32+y*15)*this.cam.zoom,P=c.createRadialGradient(h+w+(y-1)*12*this.cam.zoom,g+y*12*this.cam.zoom,2,h+w+(y-1)*12*this.cam.zoom,g+y*12*this.cam.zoom,E);P.addColorStop(0,l.mistTint),P.addColorStop(.55,l.mistTint.replace(/[\d.]+\)$/,"0.14)")),P.addColorStop(1,"rgba(232, 238, 242, 0)"),c.fillStyle=P,c.beginPath(),c.arc(h+w+(y-1)*12*this.cam.zoom,g+y*12*this.cam.zoom,E,0,Math.PI*2),c.fill()}let m=o==="left"?e-d*.9:e+d*.9,S=o==="left"?e-d*.08:e+d*.08;c.strokeStyle="rgba(245, 253, 255, 0.85)",c.lineWidth=3.2*this.cam.zoom,c.beginPath(),c.moveTo(m,t+2),c.lineTo(S,t+p),c.stroke()}traceRoundedPoly(e,t=.14){let a=this.ctx,n=e.length;a.beginPath();for(let i=0;i<n;i++){let o=e[(i+n-1)%n],s=e[i],l=e[(i+1)%n],c=s.x+(o.x-s.x)*t,d=s.y+(o.y-s.y)*t,p=s.x+(l.x-s.x)*t,u=s.y+(l.y-s.y)*t;i===0?a.moveTo(c,d):a.lineTo(c,d),a.quadraticCurveTo(s.x,s.y,p,u)}a.closePath()}drawPaintedTileQuad(e,t,a,n,i,o,s=1.4,l=1,c=!1,d,p,u){let f=this.getPaintedCfg(e);if(!f)return;let h=Bt(f,this.cam,this.width,this.height),g=xa(t,a,n,f,h,d),m=kt(t,a,n,f,h,d===void 0,d),S=l===1?g:g.map(w=>({x:m.sx+(w.x-m.sx)*l,y:m.sy+(w.y-m.sy)*l})),y=this.ctx;if(y.save(),c&&n>0){let w=Math.min(18,8*this.cam.zoom),E=(v,A,C)=>{y.beginPath(),y.moveTo(v.x,v.y),y.lineTo(A.x,A.y),y.lineTo(A.x,A.y+w),y.lineTo(v.x,v.y+w),y.closePath(),y.fillStyle=C,y.fill()},P=u??((v,A,C)=>e.getElev(v,A)>=C),R=p?`rgba(${Math.round(p[0]*.62)}, ${Math.round(p[1]*.62)}, ${Math.round(p[2]*.62)}, 0.28)`:"rgba(220, 195, 130, 0.24)",T=p?`rgba(${Math.round(p[0]*.36)}, ${Math.round(p[1]*.36)}, ${Math.round(p[2]*.36)}, 0.34)`:"rgba(54, 62, 82, 0.34)";P(t,a+1,n)||E(S[3],S[2],R),P(t+1,a,n)||E(S[2],S[1],T)}this.traceRoundedPoly(S,.15),i&&(y.fillStyle=i,y.fill()),o&&(y.strokeStyle=o,y.lineWidth=s,y.stroke()),y.restore()}drawTileHighlight(e,t,a,n,i,o,s=0){let l=this.ctx,c=.85+s*.025,d=a/2*c,p=n/2*c;l.save(),this.traceRoundedPoly([{x:e,y:t-p},{x:e+d,y:t},{x:e,y:t+p},{x:e-d,y:t}],.16),l.fillStyle=i,l.fill(),l.strokeStyle=o,l.lineWidth=2.1*this.cam.zoom,l.stroke(),l.restore()}drawProp(e,t,a,n,i,o,s){let l=this.ctx,{sx:c,sy:d,tw:p,th:u}=this.project(e,t,a,n,s),f=this.bank.props[i];if(!(!f||!f.complete||f.naturalWidth===0)){if(l.save(),i==="grass-tuft"){let h=p*.72,g=h*.66,m=Math.sin(o*2.1+t*1.3+a*.7)*.06;l.translate(c,d+u*.14),l.transform(1,0,m,1,0,0),l.drawImage(f,-h/2,-g*.92,h,g),l.restore();return}if(l.fillStyle="rgba(26, 30, 44, 0.30)",l.beginPath(),l.ellipse(c+5*this.cam.zoom,d+2*this.cam.zoom,p*.3,u*.27,.18,0,Math.PI*2),l.fill(),i==="pillar"||i==="pillar-broken"){let h=p*(i==="pillar"?1.56:1.24),g=h*.68;l.drawImage(f,c-g/2,d-h*.92+u*.16,g,h)}else if(i==="shrine"){let h=p*1.24,g=h,m=.5+Math.sin(o*3.1+t)*.5,S=l.createRadialGradient(c,d-p*.42,4,c,d-p*.42,p*.72);S.addColorStop(0,`rgba(140, 232, 255, ${.3+m*.18})`),S.addColorStop(.55,`rgba(250, 224, 130, ${.14+m*.1})`),S.addColorStop(1,"rgba(140, 232, 255, 0)"),l.fillStyle=S,l.beginPath(),l.arc(c,d-p*.42,p*.72,0,Math.PI*2),l.fill(),l.strokeStyle=`rgba(125, 224, 248, ${.34+m*.28})`,l.lineWidth=2*this.cam.zoom,l.beginPath(),l.ellipse(c,d,p*(.5+m*.05),u*(.46+m*.04),0,0,Math.PI*2),l.stroke(),l.drawImage(f,c-g/2,d-h*.9+u*.18+Math.sin(o*2.4+t)*1.8*this.cam.zoom,g,h)}else if(i==="barrel-explosive"){let h=.5+Math.sin(o*4.5+t)*.5,g=l.createRadialGradient(c,d-p*.28,3,c,d-p*.28,p*.58);g.addColorStop(0,`rgba(255, 148, 48, ${.3+h*.2})`),g.addColorStop(1,"rgba(255, 100, 30, 0)"),l.fillStyle=g,l.beginPath(),l.arc(c,d-p*.28,p*.58,0,Math.PI*2),l.fill();let m=p*.82;l.drawImage(f,c-m/2,d-m*.88+u*.18,m,m)}else if(i==="barrel"||i==="crate"){let h=p*.76;l.drawImage(f,c-h/2,d-h*.9+u*.16,h,h)}else if(i==="boulder"){let h=p*.94,g=h*.92;l.drawImage(f,c-h/2,d-g*.84+u*.2,h,g)}l.restore()}}matchesTileRef(e,t,a,n){return!e||e.x!==t||e.y!==a?!1:!e.layerId||e.layerId===n}drawDeployTileOverlay(e,t,a,n,i,o,s,l){let c=this.ctx,d=this.cam.zoom,p=.5+Math.sin(l*5.2)*.5;if(c.save(),s){let u=a/2*.94,f=n/2*.94;this.traceRoundedPoly([{x:e,y:t-f},{x:e+u,y:t},{x:e,y:t+f},{x:e-u,y:t}],.16),c.strokeStyle="rgba(254, 240, 138, 0.95)",c.lineWidth=1.8*d,c.stroke()}if(i&&i.team==="hero"){let u=o?"253, 224, 71":"125, 211, 252",f=c.createRadialGradient(e,t,2,e,t,a*(o?.58:.46));f.addColorStop(0,`rgba(${u}, ${o?.44+p*.18:.28+p*.1})`),f.addColorStop(1,`rgba(${u}, 0)`),c.fillStyle=f,c.beginPath(),c.ellipse(e,t+1,a*.52,n*.48,0,0,Math.PI*2),c.fill(),c.strokeStyle=o?`rgba(255, 251, 235, ${.85+p*.15})`:`rgba(186, 230, 253, ${.72+p*.22})`,c.lineWidth=(o?2.8:2)*d,c.beginPath(),c.ellipse(e,t+1,a*(.37+p*.03),n*(.33+p*.03),0,0,Math.PI*2),c.stroke(),o&&(c.strokeStyle=`rgba(253, 224, 71, ${.62+p*.32})`,c.lineWidth=1.8*d,c.beginPath(),c.ellipse(e,t+1,a*(.47+p*.05),n*(.42+p*.05),0,0,Math.PI*2),c.stroke())}else{let u=(s?1.18:1)+p*.1,f=a*.17*u,h=n*.17*u;c.fillStyle=s?"rgba(255, 251, 235, 0.92)":"rgba(56, 189, 248, 0.45)",c.strokeStyle=s?"#ffffff":"#fef08a",c.lineWidth=1.6*d,c.beginPath(),c.moveTo(e,t-h),c.lineTo(e+f,t),c.lineTo(e,t+h),c.lineTo(e-f,t),c.closePath(),c.fill(),c.stroke(),c.fillStyle="#fffdf2",c.beginPath(),c.arc(e,t,2.2*d,0,Math.PI*2),c.fill()}c.restore()}drawPendingTargetReticle(e,t,a){let n=Ye(e.state,t.x,t.y,t.layerId),i=Math.max(0,n?.elev??e.getElev(t.x,t.y,t.layerId)),o=this.getPaintedCfg(e)?n?.offsetZ??0:void 0,s=this.project(e,t.x,t.y,i,o),l=this.ctx,c=this.cam.zoom,d=.5+Math.sin(a*6.8)*.5;l.save();let p=l.createRadialGradient(s.sx,s.sy,2,s.sx,s.sy,s.tw*.65);p.addColorStop(0,`rgba(253, 224, 71, ${.3+d*.18})`),p.addColorStop(.65,`rgba(251, 191, 36, ${.14+d*.08})`),p.addColorStop(1,"rgba(251, 191, 36, 0)"),l.fillStyle=p,l.beginPath(),l.ellipse(s.sx,s.sy,s.tw*.62,s.th*.56,0,0,Math.PI*2),l.fill(),l.strokeStyle=`rgba(254, 240, 138, ${.72+d*.28})`,l.lineWidth=2.6*c,l.beginPath(),l.ellipse(s.sx,s.sy,s.tw*(.48+d*.05),s.th*(.44+d*.05),0,0,Math.PI*2),l.stroke(),l.strokeStyle="#fffbeb",l.lineWidth=1.6*c,l.setLineDash([5*c,4*c]),l.lineDashOffset=-a*24*c,l.beginPath(),l.ellipse(s.sx,s.sy,s.tw*.36,s.th*.32,0,0,Math.PI*2),l.stroke(),l.setLineDash([]);let u=(3.5+d*2.5)*c,f=s.tw*.5,h=s.th*.46,g=[[s.sx,s.sy-h-5*c,s.sx,s.sy-h+u],[s.sx,s.sy+h+5*c,s.sx,s.sy+h-u],[s.sx-f-6*c,s.sy,s.sx-f+u,s.sy],[s.sx+f+6*c,s.sy,s.sx+f-u,s.sy]];l.lineCap="round";for(let[y,w,E,P]of g)l.strokeStyle="rgba(20, 16, 12, 0.75)",l.lineWidth=4.2*c,l.beginPath(),l.moveTo(y,w),l.lineTo(E,P),l.stroke(),l.strokeStyle="#fde047",l.lineWidth=2.2*c,l.beginPath(),l.moveTo(y,w),l.lineTo(E,P),l.stroke();let m=s.sy-s.tw*.92+Math.sin(a*5.6)*3*c,S=5.6*c;l.fillStyle="#fde047",l.strokeStyle="#1f1610",l.lineWidth=1.4*c,l.beginPath(),l.moveTo(s.sx,m-S*1.25),l.lineTo(s.sx+S,m),l.lineTo(s.sx,m+S*1.25),l.lineTo(s.sx-S,m),l.closePath(),l.fill(),l.stroke(),l.restore()}drawUnit(e,t,a,n,i=!0,o=!1){let s=this.ctx,l=this.ensureVisual(e,t),c=it(e.state,t),d=Math.max(0,c?.elev??e.getElev(t.x,t.y)),p=c?.offsetZ??0,u=Wr(t.facing,this.cam.rotation),f=t.team==="hero",h=u!==f,g=this.animator.step(t.id,t.x,t.y,d,p,n,a,t.flying,(Z,ne,ye,ue,Me,oe)=>{if((Me||oe)&&Math.random()<n*24){let He=this.project(e,Z,ne,ye,this.getPaintedCfg(e)?ue:void 0),Qe=He.tw*(t.isBoss?1.24:t.flying?1.12:1.02);this.animator.pushAfterimage(t.id,He.sx,He.sy-Qe*.38,Qe,h,oe?"#fb923c":"#fde68a")}});l.x=g.x,l.y=g.y,l.z=g.z,l.offZ=g.offZ;let m=this.project(e,g.x,g.y,g.z,this.getPaintedCfg(e)?g.offZ:void 0);g.landingImpact&&this.spawnSparks(m.sx,m.sy,"#f6e7be",5,42);let S=t.flying?5.4:3,y=t.flying?5.6:1.5,w=Math.sin(a*S+l.bobSeed)*y*this.cam.zoom,E=t.flying?12*this.cam.zoom:0,P=m.tw*(t.isBoss?1.28:t.flying?1.14:1.06),R=this.bank.sprites[t.sprite];if(!R||!R.complete||R.naturalWidth===0)return;let T=this.bank.spriteFlashes[t.sprite];if(this.animator.drawAfterimages(s,t.id,R,T,n),g.alpha<=.01)return;let v=this.animator.get(t.id),A=t.falling||!!(v&&v.fallT>0),C=m.sx+g.offsetX*this.cam.zoom,q=m.sy+g.offsetY*this.cam.zoom;if(s.save(),s.globalAlpha=Math.max(0,Math.min(1,g.alpha)),!A){let Z=t.flying?.24:.32,ne=Math.max(.45,1-g.hopArc/90);s.fillStyle=t.flying?"rgba(22, 26, 40, 0.24)":"rgba(22, 26, 40, 0.40)",s.beginPath(),s.ellipse(m.sx+4*this.cam.zoom,m.sy+3*this.cam.zoom,m.tw*Z*ne,m.th*.27*ne,.16,0,Math.PI*2),s.fill()}let B=e.getActive(),L=!!(i&&B&&B.id===t.id&&t.alive&&!t.falling);if(L&&!A){let Z=.5+Math.sin(a*4.8)*.5,ye=t.team==="hero"?"254, 224, 102":"251, 130, 102",ue=s.createRadialGradient(m.sx,m.sy,2,m.sx,m.sy,m.tw*.62);ue.addColorStop(0,`rgba(${ye}, ${.4+Z*.16})`),ue.addColorStop(1,`rgba(${ye}, 0)`),s.fillStyle=ue,s.beginPath(),s.ellipse(m.sx,m.sy+1,m.tw*.58,m.th*.52,0,0,Math.PI*2),s.fill();let Me=s.createLinearGradient(m.sx,m.sy-P*1.18,m.sx,m.sy+6);Me.addColorStop(0,`rgba(${ye}, 0)`),Me.addColorStop(.65,`rgba(${ye}, ${.15+Z*.08})`),Me.addColorStop(1,`rgba(${ye}, 0.26)`),s.fillStyle=Me,s.fillRect(m.sx-m.tw*.3,m.sy-P*1.18,m.tw*.6,P*1.18+6),s.strokeStyle=`rgba(${ye}, ${.42+Z*.3})`,s.lineWidth=1.6*this.cam.zoom,s.beginPath(),s.ellipse(m.sx,m.sy+1,m.tw*(.48+Z*.06),m.th*(.43+Z*.05),0,0,Math.PI*2),s.stroke(),s.strokeStyle=`rgba(${ye}, ${.88+Z*.12})`,s.lineWidth=3*this.cam.zoom,s.beginPath(),s.ellipse(m.sx,m.sy+1,m.tw*(.37+Z*.025),m.th*(.33+Z*.025),0,0,Math.PI*2),s.stroke()}if(!A&&i){let Z=Kr(t.facing,this.cam.rotation);s.fillStyle=t.team==="hero"?"rgba(254, 240, 138, 0.92)":"rgba(251, 146, 146, 0.85)",s.beginPath(),s.arc(m.sx+Z.dx*m.tw*.42,m.sy+Z.dy*m.tw*.42,2.8*this.cam.zoom,0,Math.PI*2),s.fill()}A||this.animator.drawStatusAuras(s,t,C,q,m.tw,m.th,P,a,this.cam.zoom);let F=q-P*.88+w-g.hopArc*this.cam.zoom-E+m.th*.14,J=F+P*.88,V=t.flying&&!A?Math.sin(a*5.4+l.bobSeed)*.045:0;if(s.save(),s.translate(C,J),s.rotate(g.tilt+V),s.scale((h?-1:1)*g.scaleX,g.scaleY),s.drawImage(R,-P/2,-P*.88,P,P),g.flash>0&&T&&(s.globalAlpha=Math.min(.92,g.flash*4.2)*g.alpha,s.drawImage(T,-P/2,-P*.88,P,P)),s.restore(),o&&!A&&t.alive){let Z=Math.sin(a*5.8)*3.5*this.cam.zoom,ne=F-10*this.cam.zoom+Z,ye=7.5*this.cam.zoom,ue=8.5*this.cam.zoom;s.save(),s.fillStyle="#fef08a",s.strokeStyle="#1e1b24",s.lineWidth=1.6*this.cam.zoom,s.beginPath(),s.moveTo(C,ne+ue),s.lineTo(C-ye,ne),s.lineTo(C+ye,ne),s.closePath(),s.fill(),s.stroke(),s.restore()}if(A||!t.alive||!i){s.restore();return}let j=m.tw*(t.isBoss?.8:.66),N=4.8*this.cam.zoom,U=C-j/2,se=F-4*this.cam.zoom;s.fillStyle="rgba(16, 22, 36, 0.92)",s.fillRect(U-1.1,se-1.1,j+2.2,N+2.2),s.strokeStyle="rgba(224, 198, 130, 0.60)",s.lineWidth=.8,s.strokeRect(U-1.1,se-1.1,j+2.2,N+2.2);let le=Math.max(0,t.hp/t.maxHp);s.fillStyle=t.team==="hero"?"#63c5ea":t.isBoss?"#d94848":"#e0635a",s.fillRect(U,se,j*le,N),t.statuses.shield>0&&(s.fillStyle="rgba(224, 248, 255, 0.94)",s.fillRect(U,se,j*Math.min(1,t.statuses.shield/t.maxHp),N*.48)),s.save(),s.translate(U-5*this.cam.zoom,se+N/2),s.rotate(Math.PI/4),s.fillStyle=t.emblemBg,s.fillRect(-4.6*this.cam.zoom,-4.6*this.cam.zoom,9.2*this.cam.zoom,9.2*this.cam.zoom),s.strokeStyle="#f3d98c",s.lineWidth=1,s.strokeRect(-4.6*this.cam.zoom,-4.6*this.cam.zoom,9.2*this.cam.zoom,9.2*this.cam.zoom),s.restore();let he=U;if(t.statuses.burn>0&&(s.font=`bold ${Math.round(10*this.cam.zoom)}px sans-serif`,s.fillText("\u{1F525}",he,se-3*this.cam.zoom),he+=13*this.cam.zoom),t.statuses.vulnerable>0&&(s.font=`bold ${Math.round(10*this.cam.zoom)}px sans-serif`,s.fillText("\u26A0",he,se-3*this.cam.zoom)),L){let Z=Math.sin(a*5.8)*3.5*this.cam.zoom,ne=se-12*this.cam.zoom+Z,ye=7.5*this.cam.zoom,ue=8.5*this.cam.zoom;s.save(),s.fillStyle=t.team==="hero"?"#fef08a":"#fca5a5",s.strokeStyle="#1e1b24",s.lineWidth=1.6*this.cam.zoom,s.beginPath(),s.moveTo(C,ne+ue),s.lineTo(C-ye,ne),s.lineTo(C+ye,ne),s.closePath(),s.fill(),s.stroke(),s.restore()}s.restore()}drawKnockbackAndPreview(e,t,a,n,i){let o=this.ctx;for(let p of n.affectedTiles){let u=Ye(e.state,p.x,p.y,p.layerId);if(!u)continue;let f=u.elev,h=this.getPaintedCfg(e)?u.offsetZ:void 0,g=this.project(e,p.x,p.y,f,h),m=a.kind==="heal"||a.kind==="buff"||a.kind==="transform";this.getPaintedCfg(e)?this.drawPaintedTileQuad(e,p.x,p.y,f,m?"rgba(74, 222, 128, 0.34)":"rgba(249, 115, 22, 0.36)",m?"rgba(187, 247, 208, 0.96)":"rgba(254, 215, 170, 0.96)",2.2*this.cam.zoom,.9+Math.sin(i*8)*.025,!1,h):this.drawTileHighlight(g.sx,g.sy,g.tw,g.th,m?"rgba(74, 222, 128, 0.34)":"rgba(249, 115, 22, 0.34)",m?"rgba(187, 247, 208, 0.95)":"rgba(254, 215, 170, 0.95)",Math.sin(i*8)),Ve(e.state,p.x,p.y,p.layerId)==="barrel-explosive"&&(o.save(),o.font=`800 ${Math.round(11*this.cam.zoom)}px sans-serif`,o.textAlign="center",o.strokeStyle="#1c120d",o.lineWidth=3,o.strokeText("BOOM!",g.sx,g.sy-24*this.cam.zoom),o.fillStyle="#fde047",o.fillText("BOOM!",g.sx,g.sy-24*this.cam.zoom),o.restore())}if(n.chainBlastTiles&&n.chainBlastTiles.length>0){let p=new Set(n.affectedTiles.map(f=>Te(f.x,f.y,f.layerId))),u=new Set((n.chainBarrelTiles??[]).map(f=>Te(f.x,f.y,f.layerId)));for(let f of n.chainBlastTiles){let h=Te(f.x,f.y,f.layerId);if(p.has(h)&&!u.has(h))continue;let g=Ye(e.state,f.x,f.y,f.layerId);if(!g)continue;let m=this.getPaintedCfg(e)?g.offsetZ:void 0,S=this.project(e,f.x,f.y,g.elev,m);this.getPaintedCfg(e)?this.drawPaintedTileQuad(e,f.x,f.y,g.elev,"rgba(251, 146, 60, 0.24)","rgba(254, 240, 138, 0.92)",1.8*this.cam.zoom,.84+Math.sin(i*10)*.04,!1,m):this.drawTileHighlight(S.sx,S.sy,S.tw,S.th,"rgba(251, 146, 60, 0.24)","rgba(254, 240, 138, 0.92)",Math.sin(i*10)),u.has(h)&&!p.has(h)&&(o.save(),o.font=`800 ${Math.round(10*this.cam.zoom)}px sans-serif`,o.textAlign="center",o.strokeStyle="#1c120d",o.lineWidth=3,o.strokeText("CADEIA!",S.sx,S.sy-26*this.cam.zoom),o.fillStyle="#fb923c",o.fillText("CADEIA!",S.sx,S.sy-26*this.cam.zoom),o.restore())}}for(let p of n.knockbacks){let u=Ye(e.state,p.from.x,p.from.y,p.from.layerId),f=Math.max(0,u?.elev??e.getElev(p.from.x,p.from.y)),h=this.project(e,p.from.x,p.from.y,f,this.getPaintedCfg(e)?u?.offsetZ??0:void 0),g=p.destElev<0?this.project(e,p.to.x,p.to.y,Math.max(0,f-1),this.getPaintedCfg(e)?0:void 0):this.projectRef(e,p.to,p.destElev),m=p.outcome==="ringout"?"QUEDA!":p.outcome==="barrel-boom"?"BOOM!":p.outcome==="collision-unit"||p.outcome==="collision-prop"?`-${p.collisionDmg}`:p.outcome==="fall-drop"?`\u2193 -${p.fallDmg}`:null;wi(o,{sx:h.sx,sy:h.sy-10*this.cam.zoom},{sx:g.sx,sy:g.sy-10*this.cam.zoom},p.outcome,m,i,this.cam.zoom)}let s=new Map;if(n.chainHitTargets)for(let p of n.chainHitTargets)s.set(p.unitId,{dmg:p.dmg,at:p.at});let l=n.affectedTiles[0],c=l?Ae(e.state,l.x,l.y,l.layerId):null,d=new Set;if(n.valid)for(let p of n.affectedTiles){let u=Ae(e.state,p.x,p.y,p.layerId);if(!u||d.has(u.id))continue;let f=this.projectRef(e,{x:u.x,y:u.y,layerId:u.layerId}),h=f.tw*(u.isBoss?1.62:u.flying?1.48:1.24),g=f.sy-h;if(u.team!==t.team&&(a.kind==="damage"||a.kind==="dash")&&a.dmg){d.add(u.id);let m=!!(c&&u.id===c.id&&n.dmg!==void 0),S=m?null:Na(e.state,t,u,a),y=m?n.dmg:S.dmg,w=m?n.facingTag:S.facingTag,E=m?n.elevModPct:S.elevModPct,P=m?n.lightBonus:S.lightBonus,R=[];w==="backstab"?R.push("\u2605COSTAS"):w==="flank"&&R.push("FLANCO"),E>0&&R.push("\u2191ALT"),P&&R.push("\u2726VOA");let T=s.get(u.id),v=T?`-${y} \u{1F525}-${T.dmg}`:`-${y}`,A=R.join(" ");this.drawConsolidatedDamagePill(f.sx,g,v,A)}else if(u.team===t.team&&(n.heal||n.shield)&&(a.kind==="heal"||a.kind==="buff"||a.kind==="transform"||a.isUltimate&&n.shield)){let m=[];n.heal&&m.push(`+${n.heal} \u2764`),n.shield&&m.push(`+${n.shield} \u{1F6E1}`),m.length>0&&(d.add(u.id),this.drawSinglePreviewPill(f.sx,g,m.join(" "),"rgba(12, 26, 32, 0.90)",n.heal?"rgba(110, 231, 183, 0.92)":"rgba(125, 211, 252, 0.92)",n.heal?"#a7f3d0":"#bae6fd",18))}}for(let[p,u]of s){if(d.has(p))continue;let f=Ae(e.state,u.at.x,u.at.y,u.at.layerId),h=this.projectRef(e,u.at),g=h.tw*(f?.isBoss?1.62:f?.flying?1.48:1.24);this.drawSinglePreviewPill(h.sx,h.sy-g,`\u{1F525} -${u.dmg}`,"rgba(28, 14, 10, 0.90)","rgba(251, 146, 60, 0.92)","#fed7aa",17)}}drawSinglePreviewPill(e,t,a,n,i,o,s){let l=this.ctx,c=this.cam.zoom,d=Math.round(s*c),p=7*c,u=Math.round(6*c);l.save(),l.font=`800 ${Math.round(10.5*c)}px Inter, sans-serif`,l.textAlign="center",l.textBaseline="middle";let f=l.measureText(a).width+p*2;l.fillStyle=n,l.strokeStyle=i,l.lineWidth=1.2,l.beginPath(),l.roundRect(e-f/2,t,f,d,u),l.fill(),l.stroke(),l.fillStyle=o,l.fillText(a,e,t+d/2+.5),l.restore()}drawConsolidatedDamagePill(e,t,a,n){if(!n){this.drawSinglePreviewPill(e,t,`\u2694 ${a}`,"rgba(26, 14, 18, 0.90)","rgba(252, 165, 165, 0.92)","#fecaca",18);return}let i=this.ctx,o=this.cam.zoom,s=Math.round(18*o),l=7*o,c=Math.round(6*o);i.save(),i.font=`800 ${Math.round(10.5*o)}px Inter, sans-serif`,i.textBaseline="middle";let d=`${a} `,p=i.measureText(d).width,u=i.measureText(n).width,f=p+u,h=f+l*2,g=e-f/2;i.fillStyle="rgba(20, 16, 26, 0.92)",i.strokeStyle="rgba(250, 204, 21, 0.90)",i.lineWidth=1.2,i.beginPath(),i.roundRect(e-h/2,t,h,s,c),i.fill(),i.stroke(),i.textAlign="left",i.fillStyle="#fecaca",i.fillText(d,g,t+s/2+.5),i.fillStyle="#fde047",i.fillText(n,g+p,t+s/2+.5),i.restore()}render(e,t,a,n){let i=a*this.speedScale,o=i;this.hitstopT>0&&(this.hitstopT-=i,o=i*.14);let s=e.state.stage.theme,l=this.ctx,c=Xr[s]??Xr.morning,d=this.getPaintedCfg(e);l.clearRect(0,0,this.width,this.height),this.atmosphere.update(i,n,s),this.vfx.update(o),this.camFxZoom*=Math.pow(.03,i),this.camFxX*=Math.pow(.04,i),this.camFxY*=Math.pow(.04,i),this.camFxZoom<5e-4&&(this.camFxZoom=0);let p=e.state.stage.skyBackgroundUrl,u=p&&this.bank.stageBgs[p]||this.bank.bg;if(u&&u.complete&&u.naturalWidth>0){let A=u.naturalWidth,C=u.naturalHeight,q=Math.max(this.width/A,this.height/C)*1.08,B=A*q,L=C*q,F=(this.width-B)/2+this.cam.panX*.08,J=(this.height-L)/2+this.cam.panY*.06;l.drawImage(u,F,J,B,L)}if(this.atmosphere.drawBehindBoard(l,this.width,this.height,n,s,this.cam.panX,this.cam.panY,!!d),l.save(),this.camFxZoom>5e-4&&(l.translate(this.width/2+this.camFxX,this.height/2+this.camFxY),l.scale(1+this.camFxZoom,1+this.camFxZoom),l.translate(-this.width/2,-this.height/2)),this.shakeT>0&&(this.shakeT-=i,l.translate((Math.random()-.5)*this.shakeMag*2,(Math.random()-.5)*this.shakeMag*2)),d){let A=d.imageUrl?this.bank.stageBgs[d.imageUrl]:null,C=Bt(d,this.cam,this.width,this.height);if(A&&A.complete&&A.naturalWidth>0&&(l.save(),l.globalAlpha=d.floorOpacity??1,l.drawImage(A,C.x,C.y,C.w,C.h),l.restore()),d.waterfallSpot){let q=C.x+d.waterfallSpot.u*C.w,B=C.y+d.waterfallSpot.v*C.h,L=d.waterfallSpot.widthU*C.w;this.atmosphere.drawPaintedWaterfallFX(l,q,B,L,n)}}if(this.ambientSparkAcc+=i,this.ambientSparkAcc>=.22){this.ambientSparkAcc=0;let A=this.getStageTilesCached(e).tiles;for(let C of A){let q=Ve(e.state,C.x,C.y,C.layerId||void 0);if(q==="barrel-explosive"&&Math.random()<.45){let B=this.project(e,C.x,C.y,C.elev,d?C.offsetZ:void 0);this.vfx.playAmbientBarrelSpark(B.sx+B.tw*.14,B.sy-B.tw*.56,this.cam.zoom)}else if(q==="shrine"&&Math.random()<.55){let B=this.project(e,C.x,C.y,C.elev,d?C.offsetZ:void 0);this.vfx.playShrineSpark(B.sx,B.sy-B.tw*.52,this.cam.zoom)}}}d||this.drawIslandUnderbelly(e,c);let f=e.getActive(),h=Ln.EMPTY_TILE_SET,g=Ln.EMPTY_TILE_SET,m=new Set,S=t.selectedSkillId?e.getActiveSkill(t.selectedSkillId):null;if(t.deployMode&&t.deployTiles)for(let A of t.deployTiles){let q=(Ye(e.state,A.x,A.y,A.layerId)?.layerId??A.layerId)||void 0;m.add(Te(A.x,A.y,q))}let y=!t.deployMode&&t.started&&!e.state.ended&&f&&f.team==="hero"&&!t.busy&&!t.autoMode,w="";if(y&&f){if(w=this.buildBattleStateSig(e,f),t.mode==="move"&&f.pm>0){if(w!==this.cachedReachSig){this.cachedReachSig=w;let A=e.getReachableForActive();this.cachedReachNodes=A;let C=new Set;for(let q of A)C.add(Te(q.x,q.y,q.layerId));this.cachedMoveSet=C}h=this.cachedMoveSet}else if(t.mode==="skill"&&S){let A=`${w}|${S.id}:${S.level}`;if(A!==this.cachedSkillTilesSig){this.cachedSkillTilesSig=A;let C=new Set;for(let q of e.getSkillTilesForActive(S.id))C.add(Te(q.x,q.y,q.layerId));this.cachedAtkSet=C}g=this.cachedAtkSet}}let E=y&&t.mode==="skill"&&S?t.pendingTargetTile??t.hoverTile:null,P=null;if(y&&t.mode==="skill"&&S&&E){let A=`${w}|${S.id}:${S.level}|${E.x},${E.y},${E.layerId??""}`;if(A!==this.lastHoverPreviewKey){this.lastHoverPreviewKey=A;let C=e.preview(S.id,E);this.cachedHoverPreview=C;let q=new Set;if(C?.valid)for(let B of C.affectedTiles)q.add(Te(B.x,B.y,B.layerId));this.cachedPreviewAffectedKeys=q}P=this.cachedHoverPreview}let R=e.state.gridSize,T=Math.sin(n*4.2),v=.5+Math.sin(n*4.6)*.5;if(d&&(this.vfx.drawDecals(l),this.vfx.drawBack(l)),d){let{buckets:A}=this.getStageTilesCached(e);for(let C=0;C<=(R-1)*2;C++){let q=A.get(C);if(q){for(let L of q){let{x:F,y:J,elev:V,offsetZ:j}=L,N=L.layerId||void 0,U=Te(F,J,N);if(h.has(U)&&this.drawPaintedTileQuad(e,F,J,V,"rgba(56, 152, 248, 0.34)","rgba(186, 230, 253, 0.96)",2.2*this.cam.zoom,.88+T*.025,!1,j),g.has(U)&&S){let he=S.kind==="heal"||S.kind==="buff"||S.kind==="transform",Z=S.kind==="leap";if(this.drawPaintedTileQuad(e,F,J,V,he?"rgba(74, 222, 128, 0.32)":Z?"rgba(56, 189, 248, 0.32)":"rgba(220, 74, 68, 0.36)",he?"rgba(187, 247, 208, 0.96)":Z?"rgba(186, 230, 253, 0.96)":"rgba(254, 202, 202, 0.96)",2.2*this.cam.zoom,.88+T*.025,!1,j),f&&(S.kind==="damage"||S.kind==="dash")&&!(P?.valid&&this.cachedPreviewAffectedKeys.has(U))){let ne=Ae(e.state,F,J,N);if(ne&&ne.team!==f.team){let ye=rs({x:f.x,y:f.y},{x:ne.x,y:ne.y},ne.facing),ue=$a(e.state,f)>$a(e.state,ne);if(ye.tag==="backstab"||ue){let Me=this.project(e,F,J,V,j),oe=ye.tag==="backstab"?"\u2605 COSTAS":"\u2191 ALT+";l.save(),l.font=`800 ${Math.round(9.5*this.cam.zoom)}px Inter, sans-serif`,l.textAlign="center",l.strokeStyle="rgba(16, 20, 32, 0.92)",l.lineWidth=3,l.strokeText(oe,Me.sx,Me.sy+Me.th*.34),l.fillStyle=ye.tag==="backstab"?"#fde047":"#86efac",l.fillText(oe,Me.sx,Me.sy+Me.th*.34),l.restore()}}}}let se=this.matchesTileRef(t.hoverTile,F,J,N),le=t.deployMode&&m.has(U);if(le){let he=Ae(e.state,F,J,N),Z=!!(he&&he.team==="hero"&&t.selectedDeployHeroId===he.id);this.drawPaintedTileQuad(e,F,J,V,se?"rgba(254, 243, 199, 0.50)":"rgba(56, 189, 248, 0.34)",se?"#ffffff":`rgba(254, 240, 138, ${.8+v*.2})`,(se?2.8:2.2)*this.cam.zoom,.9+T*.02,!1,j);let ne=this.project(e,F,J,V,j);this.drawDeployTileOverlay(ne.sx,ne.sy,ne.tw,ne.th,he,Z,se,n)}se&&!le&&this.drawPaintedTileQuad(e,F,J,V,"rgba(255, 252, 224, 0.36)","#ffffff",2.4*this.cam.zoom,.92,!1,j)}for(let L of q){let F=L.layerId||void 0,J=Ve(e.state,L.x,L.y,F);J&&this.drawProp(e,L.x,L.y,L.elev,J,n,L.offsetZ)}}let B=[];for(let L of e.state.units){if(!L.alive&&!L.falling)continue;let F=this.ensureVisual(e,L);if(F.fallT>0){C===(R-1)*2&&B.push({u:L,sy:1/0});continue}if(Math.round(F.x)+Math.round(F.y)===C){let J=this.project(e,F.x,F.y,F.z,F.offZ);B.push({u:L,sy:J.sy})}}B.sort((L,F)=>L.sy-F.sy);for(let L of B){let F=!!(t.deployMode&&t.selectedDeployHeroId===L.u.id);this.drawUnit(e,L.u,n,o,t.started,F)}}}else{for(let A=0;A<=(R-1)*2;A++)for(let C=0;C<R;C++){let q=A-C;if(q<0||q>=R)continue;let B=C,L=q,F=R-1;switch(this.cam.rotation){case 0:B=C,L=q;break;case 1:B=q,L=F-C;break;case 2:B=F-C,L=F-q;break;case 3:B=F-q,L=C;break}let J=e.getElev(B,L);if(J<0)continue;let V=`${B},${L}`;this.drawBlock(e,B,L,J,n,c);let j=this.project(e,B,L,J);if(h.has(V)&&this.drawTileHighlight(j.sx,j.sy,j.tw,j.th,"rgba(56, 152, 248, 0.34)","rgba(186, 230, 253, 0.96)",T),g.has(V)&&S){let se=S.kind==="heal"||S.kind==="buff"||S.kind==="transform",le=S.kind==="leap";this.drawTileHighlight(j.sx,j.sy,j.tw,j.th,se?"rgba(74, 222, 128, 0.30)":le?"rgba(56, 189, 248, 0.30)":"rgba(220, 74, 68, 0.32)",se?"rgba(187, 247, 208, 0.92)":le?"rgba(186, 230, 253, 0.92)":"rgba(254, 202, 202, 0.94)",T)}let N=!!(t.hoverTile&&t.hoverTile.x===B&&t.hoverTile.y===L),U=!!(t.deployMode&&m.has(V));if(U){let se=Ae(e.state,B,L),le=!!(se&&se.team==="hero"&&t.selectedDeployHeroId===se.id);this.drawTileHighlight(j.sx,j.sy,j.tw,j.th,N?"rgba(254, 243, 199, 0.50)":"rgba(56, 189, 248, 0.34)",N?"#ffffff":`rgba(254, 240, 138, ${.8+v*.2})`,T),this.drawDeployTileOverlay(j.sx,j.sy,j.tw,j.th,se,le,N,n)}N&&!U&&this.drawTileHighlight(j.sx,j.sy,j.tw,j.th,"rgba(255, 250, 214, 0.38)","#ffffff",.4)}this.vfx.drawDecals(l),this.vfx.drawBack(l);for(let A=0;A<=(R-1)*2;A++){for(let C=0;C<R;C++){let q=A-C;if(q<0||q>=R)continue;let B=C,L=q,F=R-1;switch(this.cam.rotation){case 0:B=C,L=q;break;case 1:B=q,L=F-C;break;case 2:B=F-C,L=F-q;break;case 3:B=F-q,L=C;break}let J=e.getElev(B,L);if(J<0)continue;let V=Ve(e.state,B,L);V&&this.drawProp(e,B,L,J,V,n)}for(let C of e.state.units){if(!C.alive&&!C.falling)continue;let q=this.ensureVisual(e,C),B=!!(t.deployMode&&t.selectedDeployHeroId===C.id);if(q.fallT>0){A===(R-1)*2&&this.drawUnit(e,C,n,o,t.started,B);continue}let L=Rs(Math.round(q.x),Math.round(q.y),R,this.cam.rotation);L.x+L.y===A&&this.drawUnit(e,C,n,o,t.started,B)}}}if(y&&t.mode==="move"&&f.pm>0&&t.hoverTile){let A=this.cachedReachNodes.find(C=>C.x===t.hoverTile.x&&C.y===t.hoverTile.y&&(!t.hoverTile.layerId||C.layerId===t.hoverTile.layerId));if(A&&A.path.length>1){let C=A.path.map(q=>{let B=this.projectRef(e,q);return{sx:B.sx,sy:B.sy}});Fr(l,C,n,this.cam.zoom)}}if(y&&t.mode==="skill"&&S&&f&&E&&(P&&this.drawKnockbackAndPreview(e,f,S,P,n),t.pendingTargetTile&&this.drawPendingTargetReticle(e,t.pendingTargetTile,n)),(t.started||t.deployMode)&&t.hoverTile&&e.getElev(t.hoverTile.x,t.hoverTile.y,t.hoverTile.layerId)>=0&&!t.busy){let A=this.projectRef(e,t.hoverTile),C=A.sy-12*this.cam.zoom+Math.sin(n*6)*2.5;l.fillStyle="#fffdf2",l.strokeStyle="#3b2e26",l.lineWidth=1,l.beginPath(),l.moveTo(A.sx,C),l.lineTo(A.sx-6*this.cam.zoom,C-7.5*this.cam.zoom),l.lineTo(A.sx+6*this.cam.zoom,C-7.5*this.cam.zoom),l.closePath(),l.fill(),l.stroke()}this.vfx.drawFront(l),l.restore(),this.atmosphere.drawInFrontOfBoard(l,this.width,this.height,n,s),this.vfx.drawScreenOverlay(l,this.width,this.height)}};k(Ln,"EMPTY_TILE_SET",new Set);var Ii=Ln;var Yr="juno-shared-ui-css",hd=`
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
`;function ct(){if(typeof document>"u"||document.getElementById(Yr))return;let r=document.createElement("style");r.id=Yr,r.textContent=hd,document.head.appendChild(r)}function pt(r){let e=String(r??"").trim();return e?e.replace(/^(?:Fase|Stage)\s+\d+\s*[-:•]\s*/i,"").replace(/\s+v\d+(?:\.\d+)?$/i,"").trim()||e:""}function G(r){return String(r??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Ya(r){if(r.setAttribute("closedby","any"),!("closedBy"in HTMLDialogElement.prototype)){let e=!1,t=a=>{let n=r.getBoundingClientRect();return a.clientX<n.left||a.clientX>n.right||a.clientY<n.top||a.clientY>n.bottom};r.addEventListener("pointerdown",a=>{e=t(a)}),r.addEventListener("pointerup",a=>{e&&t(a)&&r.close(),e=!1})}r.addEventListener("close",()=>{r.returnValue=""})}var Jr="juno-skill-tooltip-css",ot="junoSkillTooltip",Zr={physical:{label:"F\xEDsico",color:"#e2e8f0",bg:"rgba(100, 116, 139, 0.28)",border:"rgba(148, 163, 184, 0.45)"},light:{label:"Luz",color:"#fef08a",bg:"rgba(202, 138, 4, 0.26)",border:"rgba(250, 204, 21, 0.55)"},wind:{label:"Vento",color:"#86efac",bg:"rgba(22, 163, 74, 0.25)",border:"rgba(74, 222, 128, 0.5)"},fire:{label:"Fogo",color:"#fdba74",bg:"rgba(234, 88, 12, 0.28)",border:"rgba(251, 146, 60, 0.55)"},storm:{label:"Raio",color:"#93c5fd",bg:"rgba(37, 99, 235, 0.28)",border:"rgba(96, 165, 250, 0.55)"}},gd={single:"Alvo \xDAnico",cross:"Cruz",cross2:"Grande Cruz",global:"Global"},bd={human:"Humana",wolf:"Lobo",bear:"Urso"},yd=`
/* \u2500\u2500 Cr\xF4nicas de Juno: Hover Skill Tooltip \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
#${ot} {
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
#${ot}.compact {
  width: min(256px, calc(100vw - 16px));
  padding: 8px 10px;
  border-radius: 10px;
  box-shadow:
    0 12px 28px rgba(0, 0, 0, 0.74),
    inset 0 1px 0 rgba(255, 246, 214, 0.14);
}
#${ot}.visible {
  opacity: 1;
  transform: translateY(0) scale(1);
}
#${ot}.hidden {
  display: none;
}
.jst-head {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding-bottom: 8px;
  border-bottom: 1px solid rgba(223, 195, 125, 0.24);
}
#${ot}.compact .jst-head {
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
#${ot}.compact .jst-icon {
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
#${ot}.compact .jst-name {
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
#${ot}.compact .jst-lvl {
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
#${ot}.compact .jst-badges {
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
#${ot}.compact .jst-pill {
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
#${ot}.compact .jst-specs {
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
#${ot}.compact .jst-spec {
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
#${ot}.compact .jst-desc {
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
#${ot}.compact .jst-note {
  margin-top: 6px;
  padding: 4px 7px;
  font-size: 10px;
}

@media (prefers-reduced-motion: reduce) {
  #${ot} {
    transition: none;
  }
}
`,Sa=null,jn=null,fn=null,Qr=!1;function el(){if(typeof document>"u"||(ct(),document.getElementById(Jr)))return;let r=document.createElement("style");r.id=Jr,r.textContent=yd,document.head.appendChild(r)}function vd(){if(el(),Sa&&Sa.isConnected)return Sa;let r=document.getElementById(ot);if(r)return Sa=r,r;let e=document.createElement("div");return e.id=ot,e.className="hidden",e.setAttribute("role","tooltip"),e.setAttribute("aria-hidden","true"),document.body.appendChild(e),Sa=e,Qr||(Qr=!0,window.addEventListener("blur",ut),window.addEventListener("scroll",ut,!0),window.addEventListener("keydown",t=>{t.key==="Escape"&&ut()},!0)),e}function xd(r,e="#dfc37d"){let t=r.trim();return/^#[0-9a-fA-F]{3,8}$/.test(t)||/^(rgba?|hsla?)\(\s*[\d.,\s/%+-]+\)$/.test(t)?t:e}function Sd(r,e){return r.isPassive?"Passiva":r.selfCastOnly&&e.maxRange===0?"Pr\xF3prio":e.minRange===e.maxRange?`Alc ${e.minRange}`:`Alc ${e.minRange}\u2013${e.maxRange}`}function kd(r,e,t){let a=[];r.isUltimate?a.push({text:"\u26A1 0 PA \u2022 100% F\xFAria",cls:"pa"}):r.isPassive?a.push({text:t?"\u25C8 Passiva":"\u25C8 Passiva (0 PA)",cls:"pa"}):a.push({text:`\u25C6 ${e.pa} PA`,cls:"pa"}),a.push({text:Sd(r,e),cls:""});let n=gd[e.aoe??"single"];if(a.push({text:`\u25CE ${n}`,cls:""}),t||(r.requiresLine&&a.push({text:"Linha Reta",cls:""}),r.requiresLoS&&a.push({text:"Linha de Vis\xE3o",cls:""}),r.arcShot&&a.push({text:"Tiro em Arco",cls:""})),e.dmg&&a.push({text:`\u2694 ${e.dmg} Dano`,cls:"dmg"}),e.heal&&a.push({text:`\u271A +${e.heal} Cura`,cls:"heal"}),e.shield&&a.push({text:`\u{1F6E1} +${e.shield} Escudo`,cls:"shield"}),e.kb&&a.push({text:`\u21C4 Empurr\xE3o ${e.kb}`,cls:"kb"}),e.pull&&a.push({text:`\u{1FA9D} Puxa ${e.pull} tile${e.pull>1?"s":""}`,cls:"kb"}),e.summonProp==="barrel-explosive"&&a.push({text:"\u{1F6E2} Planta Barril",cls:"extra"}),e.grantPm&&a.push({text:`\xBB +${e.grantPm} PM`,cls:"extra"}),e.dmg||e.heal){let i=r.statType??(r.arcShot&&r.element==="wind"?"rangedAtk":r.element==="physical"?"atk":"matk"),o=i==="atk"?"\u2694 Escala: ATK (FOR)":i==="rangedAtk"?"\u{1F3F9} Escala: DIST (DES)":i==="adaptive"?"\u2726 Adaptativo (Maior ATK/MATK/DIST)":i==="hybrid"?"\u2726 H\xEDbrido (70% Maior + 30% Menor ATK/MATK)":"\u2726 Escala: MATK (INT)";a.push({text:o,cls:"extra"}),e.dmg&&a.push({text:"\u2605 Cr\xEDtico via SOR (+50%)",cls:"extra"}),e.heal&&i!=="matk"&&a.push({text:"\u271A Cura escala c/ MATK (INT)",cls:"heal"})}return e.appliesVulnerable&&a.push({text:`\u26A0 Vulner\xE1vel (${e.appliesVulnerable}t)`,cls:"extra"}),e.appliesBurn&&a.push({text:`\u{1F525} Queimadura (${e.appliesBurn}t)`,cls:"kb"}),e.cleanseBurn&&a.push({text:"\u2728 Purifica",cls:"heal"}),e.bonusVsFlying&&a.push({text:`\u2726 +${Math.round(e.bonusVsFlying*100)}% vs Voador`,cls:"extra"}),e.transformsTo&&a.push({text:`Forma ${bd[e.transformsTo]}`,cls:"extra"}),e.dmgReductionPct&&a.push({text:`\u{1F6E1} -${e.dmgReductionPct}% Dano`,cls:"shield"}),e.turnStartShield&&a.push({text:`\u{1F6E1} +${e.turnStartShield} Esc/t`,cls:"shield"}),e.collisionBonusPct&&a.push({text:`\u{1F4A5} +${e.collisionBonusPct}% Colis\xE3o`,cls:"kb"}),e.extraElevPct&&a.push({text:`\u26F0 +${e.extraElevPct}% Terreno Alto`,cls:"extra"}),e.extraBackstabPct&&a.push({text:`\u{1F5E1} +${e.extraBackstabPct}% Costas`,cls:"extra"}),e.extraRangeHigh&&a.push({text:`\u{1F3AF} +${e.extraRangeHigh} Alc Alto`,cls:"extra"}),e.auraHeal&&a.push({text:`\u2740 Aura +${e.auraHeal} HP`,cls:"heal"}),e.auraShield&&a.push({text:`\u2740 Aura +${e.auraShield} Esc`,cls:"shield"}),e.auraVsFlyingPct&&a.push({text:`\u2726 +${e.auraVsFlyingPct}% vs Voador`,cls:"extra"}),e.beastBonusDmgPct&&a.push({text:`\u{1F43A} +${e.beastBonusDmgPct}% Bestial`,cls:"extra"}),a}function wd(r,e){return r.context?r.context:e?.closest("#skillMenu, #bottomRightHud")?"battle":"sheet"}function Td(r,e,t){let{skill:a,level:n,equipped:i,note:o}=e,s=t==="battle",l=n>=1?Math.min(3,Math.floor(n)):0,c=l>=1?l-1:0,d=a.levels[c],p=Zr[a.element]??Zr.physical;r.classList.toggle("compact",s),r.textContent="",r.style.setProperty("--jst-accent",xd(a.color));let u=document.createElement("div");u.className="jst-head";let f=document.createElement("div");f.className="jst-icon",f.textContent=a.icon;let h=document.createElement("div");h.className="jst-head-meta";let g=document.createElement("div");g.className="jst-title-row";let m=document.createElement("div");m.className="jst-name",m.textContent=a.name;let S=document.createElement("span");S.className=`jst-lvl ${l===0?"unlearned":""}`,S.textContent=s?`Lv ${Math.max(1,l)}`:l>0?`Lv ${l}/3`:"Lv 0/3",g.append(m,S);let y=document.createElement("div");y.className="jst-badges";let w=document.createElement("span");a.isUltimate?(w.className="jst-pill kind-ult",w.textContent="Arte Suprema"):a.isPassive?(w.className="jst-pill kind-passive",w.textContent="Passiva"):(w.className="jst-pill kind-active",w.textContent="Ativa");let E=document.createElement("span");if(E.className="jst-pill",E.textContent=p.label,E.style.color=p.color,E.style.background=p.bg,E.style.borderColor=p.border,y.append(w,E),!s&&i){let T=document.createElement("span");T.className="jst-pill equipped",T.textContent="\u2713 Equipada",y.appendChild(T)}h.append(g,y),u.append(f,h),r.appendChild(u);let P=document.createElement("div");P.className="jst-specs";for(let T of kd(a,d,s)){let v=document.createElement("span");v.className=`jst-spec ${T.cls}`.trim(),v.textContent=T.text,P.appendChild(v)}r.appendChild(P);let R=document.createElement("p");if(R.className="jst-desc",R.textContent=a.desc,r.appendChild(R),!s){let T=document.createElement("div");T.className="jst-levels",a.levels.forEach((v,A)=>{let C=A+1,q=document.createElement("div");q.className=`jst-lvl-row ${l===C?"current":""}`;let B=document.createElement("span");B.className="jst-lvl-tag",B.textContent=`Lv ${C}`;let L=document.createElement("span");L.textContent=v.summary,q.append(B,L),T.appendChild(q)}),r.appendChild(T)}if(o){let T=document.createElement("div");T.className="jst-note",T.textContent=o,r.appendChild(T)}}function Md(r,e){let t=e.getBoundingClientRect(),a=window.innerWidth,n=window.innerHeight,i=8,o=10;r.style.left="0px",r.style.top="0px";let s=r.getBoundingClientRect(),l=s.width,c=s.height,d=t.left+(t.width-l)/2,p=t.top-c-o;if(p<i){let u=t.bottom+o;u+c<=n-i?p=u:t.left-l-o>=i?(d=t.left-l-o,p=t.top+(t.height-c)/2):t.right+o+l<=a-i?(d=t.right+o,p=t.top+(t.height-c)/2):p=u}d=Math.max(i,Math.min(a-l-i,d)),p=Math.max(i,Math.min(n-c-i,p)),r.style.left=`${Math.round(d)}px`,r.style.top=`${Math.round(p)}px`}function Ed(){jn!==null&&(window.clearTimeout(jn),jn=null)}function ut(){Ed(),fn=null,Sa&&(Sa.classList.remove("visible","compact"),Sa.classList.add("hidden"),Sa.setAttribute("aria-hidden","true"))}function Hn(r,e,t=250){el();let a=()=>{ut(),fn=r;let i=Math.max(0,t);jn=window.setTimeout(()=>{if(jn=null,fn!==r||!r.isConnected)return;let o=e();if(!o)return;let s=vd(),l=wd(o,r);Td(s,o,l),s.classList.remove("hidden"),s.setAttribute("aria-hidden","false"),Md(s,r),requestAnimationFrame(()=>{fn===r&&!s.classList.contains("hidden")&&s.classList.add("visible")})},i)},n=()=>{fn===r&&ut()};return r.addEventListener("mouseenter",a),r.addEventListener("focus",a),r.addEventListener("mouseleave",n),r.addEventListener("blur",n),r.addEventListener("pointerdown",n),r.addEventListener("click",n),()=>{r.removeEventListener("mouseenter",a),r.removeEventListener("focus",a),r.removeEventListener("mouseleave",n),r.removeEventListener("blur",n),r.removeEventListener("pointerdown",n),r.removeEventListener("click",n),fn===r&&ut()}}var Cd=[{id:"aggressive",icon:"\u2694",label:"Agressivo \u2014 foco total em dano e finaliza\xE7\xF5es"},{id:"tactical",icon:"\u{1F3AF}",label:"T\xE1tico \u2014 busca altitude, flanqueamento e abismo"},{id:"guardian",icon:"\u{1F6E1}",label:"Guardi\xE3o \u2014 protege aliados e usa escudos"},{id:"support",icon:"\u271A",label:"Suporte \u2014 prioriza cura, buffs e dist\xE2ncia segura"}],Id={stone:"Calc\xE1rio",grass:"Grama Dourada",sand:"Lajota Antiga",water:"Riacho (2 PM)",bridge:"Ponte (1 PM)",abyss:"Abismo"};function Y(r){return document.getElementById(r)}var Pi=class{constructor(e){k(this,"toastTimer",null);k(this,"lastCardUnitId",null);k(this,"lastCardHp",-1);k(this,"lastTargetUnitId",null);k(this,"lastTargetHp",-1);k(this,"lastTurnRibbonSig","");k(this,"lastSkillMenuSig","");k(this,"lastAutoRoleSig","");k(this,"skillTooltipDisposers",[]);k(this,"ultTooltipData",null);k(this,"cb");this.cb=e,Y("openTreeEndBtn").onclick=()=>this.cb.onOpenSquadFromEnd(),Y("openMapEndBtn").onclick=()=>this.cb.onOpenWorldMap(),Y("restartBtn").onclick=()=>this.cb.onResetStage(),Y("nextStageBtn").onclick=()=>this.cb.onNextStage();let t=Y("hudMenuBtn"),a=Y("hudMenuPopover"),n=Y("hudMenuWrap");t.onclick=i=>{i.stopPropagation();let o=a.classList.contains("hidden");a.classList.toggle("hidden",!o),t.classList.toggle("open",o),t.setAttribute("aria-expanded",String(o))},Y("menuResetBtn").onclick=()=>{this.closeHudMenu(),this.cb.onResetStage()},Y("musicBtn").onclick=()=>this.cb.onToggleMusic(),Y("muteBtn").onclick=()=>this.cb.onToggleMute(),Y("autoRolesBtn").onclick=()=>{this.closeHudMenu(),this.cb.onToggleRolePanel()},Y("helpBtn").onclick=()=>{this.closeHudMenu(),this.cb.onToggleHelp()},Y("menuMapBtn").onclick=()=>{this.closeHudMenu(),this.cb.onOpenWorldMap()},Y("autoBtn").onclick=()=>this.cb.onToggleAuto(),Y("autoRoleCloseBtn").onclick=()=>this.cb.onToggleRolePanel(),Y("speedBtn").onclick=()=>this.cb.onToggleSpeed(),Y("rotLeftBtn").onclick=()=>this.cb.onRotate(-1),Y("rotRightBtn").onclick=()=>this.cb.onRotate(1),Y("actionBtn").onclick=()=>this.cb.onToggleSkills(),Y("ultBtn").onclick=()=>this.cb.onTriggerUltimate(),Y("ultConfirmBtn").onclick=()=>this.cb.onConfirmUltimate(),Y("ultCancelBtn").onclick=()=>this.cb.onCancelUltimate(),Y("returnBtn").onclick=()=>this.cb.onReturnOrPass(),Hn(Y("ultBtn"),()=>this.ultTooltipData,1e3),document.addEventListener("click",i=>{if(!a.classList.contains("hidden")){let o=i.target;n.contains(o)||this.closeHudMenu()}}),window.addEventListener("keydown",i=>{i.key==="Escape"&&!a.classList.contains("hidden")&&(i.preventDefault(),i.stopPropagation(),this.closeHudMenu())},!0)}closeHudMenu(){let e=document.getElementById("hudMenuPopover"),t=document.getElementById("hudMenuBtn");e?.classList.add("hidden"),t?.classList.remove("open"),t?.setAttribute("aria-expanded","false")}updateTitlePointsBadge(e){let t=document.getElementById("endPtsBadge");if(!t)return;let a=Object.values(e.save.heroes).reduce((n,i)=>n+i.skillPoints+(i.statPoints??0),0);a>0?(t.textContent=`${a} pts`,t.classList.remove("hidden")):t.classList.add("hidden")}setDialogueHidden(e){document.body.classList.toggle("dialogue-active",e)}hideTargetHUD(){let e=document.getElementById("targetHud");e&&(e.classList.add("hidden"),e.classList.remove("preview-docked")),this.lastTargetUnitId=null,this.lastTargetHp=-1}showBattleHUD(e){Y("topLeftHud").classList.toggle("hidden",!e),Y("turnRibbon").classList.toggle("hidden",!e),Y("bottomLeftHud").classList.toggle("hidden",!e),Y("bottomRightHud").classList.toggle("hidden",!e),e||(this.closeHudMenu(),this.clearSkillMenuTooltips(),this.ultTooltipData=null,this.lastTurnRibbonSig="",this.lastSkillMenuSig="",this.lastAutoRoleSig="",this.lastCardUnitId=null,this.lastCardHp=-1,ut(),Y("skillMenu").classList.add("hidden"),Y("skillMenu").innerHTML="",Y("ultConfirmBar").classList.add("hidden"),Y("autoRolePanel").classList.add("hidden"),this.hideTargetHUD())}renderAutoRolePanel(e,t){let a=Y("autoRolePanel");if(!t.started||!t.showRolePanel){a.classList.add("hidden");return}a.classList.remove("hidden");let n=Object.keys(e.save.heroes??{}),i=n.map(s=>{let l=e.getHeroClass(s),c=e.save.heroes[s]?.aiRole??ga[s]??"tactical";return`${s}:${l.portrait}:${l.shortName}:${c}`}).join("|");if(i===this.lastAutoRoleSig)return;this.lastAutoRoleSig=i;let o=Y("autoRoleRows");o.innerHTML="";for(let s of n){let l=e.getHeroClass(s),c=e.save.heroes[s]?.aiRole??ga[s]??"tactical",d=document.createElement("div");d.className="ar-row",d.innerHTML=`
        <div class="ar-hero">
          <img src="${St[l.portrait]}" alt="${l.name}" />
          <span>${l.shortName}</span>
        </div>
        <div class="ar-roles"></div>
      `;let p=d.querySelector(".ar-roles");for(let u of Cd){let f=document.createElement("button");f.type="button",f.className=`ar-chip ${c===u.id?"active":""}`,f.textContent=u.icon,f.title=u.label,f.onclick=()=>this.cb.onSetHeroAIRole(s,u.id),p.appendChild(f)}o.appendChild(d)}}hideEndModal(){ut(),Y("endModal").classList.add("hidden")}showEndModal(e,t,a,n=!1){ut(),Y("ultConfirmBar").classList.add("hidden");let i=e.state.winner==="hero";Y("endIcon").textContent=i?"\u{1F3C6}":"\u{1F480}",Y("endTitle").textContent=i?"Vit\xF3ria em Juno!":`Derrota \u2014 ${e.state.stage.name}`,Y("endSubtitle").textContent=i?n?`Fase customizada "${e.state.stage.name}" conclu\xEDda!`:t+1<a?`Fase ${t+1} conclu\xEDda! Distribua pontos antes do pr\xF3ximo plat\xF4.`:"Voc\xEA conquistou os c\xE9us de Juno e derrotou a Matriarca!":"Use altitude, pontes, barris explosivos e o abismo a seu favor.",Y("statTurns").textContent=String(e.state.turnNumber),Y("statFalls").textContent=String(e.state.fallKills),Y("statColl").textContent=String(e.state.collisionDamageTotal),Y("statBarrels").textContent=String(e.state.barrelExplosions);let o=si(e.state),s=Y("endRankWrap");if(i){s.classList.remove("hidden");let f=Y("endRankMedal");f.textContent=o.rank,f.className=`rank-medal ${o.rank}`,Y("endRankLabel").textContent=o.label;let h=Y("endRankBadges");h.innerHTML="";for(let g of o.highlights){let m=document.createElement("span");m.className="rank-badge",m.textContent=g,h.appendChild(m)}}else s.classList.add("hidden");let l=Y("xpSummaryList");l.innerHTML="";for(let f of e.getBattleXpSummaries()){let h=document.createElement("div");h.className="xp-row",h.innerHTML=`
        <img src="${St[f.sprite]}" alt="${f.name}" />
        <div class="xp-row-meta">
          <div class="xp-row-name">${f.name} <span>Nvl ${f.newLevel}</span></div>
          <div class="xp-row-gain">+${f.xpGained} XP ${f.levelsGained>0?`<strong class="lvl-pill">\u2191 +${f.levelsGained} pt</strong>`:""}</div>
        </div>
      `,l.appendChild(h)}let c=Y("lootSummaryList");if(c.innerHTML="",i){let f=e.getLastBattleLoot();if(f.gold>0||f.equipment.length>0||f.cards.length>0){let g=document.createElement("div");if(g.className="loot-head",g.innerHTML=`
          <span>Esp\xF3lios da Vit\xF3ria</span>
          ${f.gold>0?`<span class="loot-gold-pill">\u{1FA99} +${f.gold} Ouro</span>`:""}
        `,c.appendChild(g),f.equipment.length>0||f.cards.length>0){let m=document.createElement("div");m.className="loot-items";for(let S of f.equipment){let y=Ct[S.defId],w=yt[S.rarity],E=Jt[S.rarity],P=document.createElement("span");P.className="loot-chip",P.style.setProperty("--loot-col",w),P.innerHTML=`<span>${y?`${y.icon} ${y.name}`:S.defId}</span><span class="loot-chip-rarity">(${E})</span>`,m.appendChild(P)}for(let S of f.cards){let y=We[S],w=document.createElement("span");w.className="loot-chip",w.style.setProperty("--loot-col",y?.accent??"#e9d5ff"),w.innerHTML=`<span>\u{1F0CF} ${y?y.name:S}</span>`,m.appendChild(w)}c.appendChild(m)}c.classList.remove("hidden")}else c.classList.add("hidden")}else c.classList.add("hidden");this.updateTitlePointsBadge(e);let d=Y("nextStageBtn"),p=e.campaignGraph?.nodes.find(f=>f.stageId===e.state.stage.id)?.nextIds??[],u=e.campaignGraph?p.length>0:t+1<a;d.classList.toggle("hidden",!(i&&!n&&u)),Y("endModal").classList.remove("hidden")}toast(e,t=2100){let a=Y("combatToast");a.textContent=e,a.classList.remove("hidden"),this.toastTimer!==null&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>a.classList.add("hidden"),t)}update(e,t){if(!t.started)return;Y("turnNum").textContent=`${String(e.state.turnNumber).padStart(2,"0")}/${e.state.stage.turnLimit}`;let a=pt(e.state.stage.name);Y("stageBadge").textContent=e.state.stage.number===99?`\u2605 ${a||e.state.stage.name}`:a||`Fase ${t.stageIndex+1}`,Y("autoLabel").textContent=t.autoMode?"Auto":"Manual",Y("autoBtn").classList.toggle("auto-on",t.autoMode),this.renderAutoRolePanel(e,t),Y("musicIcon").textContent=t.musicMuted?"\u{1F507}":"\u266B";let n=Y("musicState");n.textContent=t.musicMuted?"Mutada":"Ligada",n.classList.toggle("muted",t.musicMuted),Y("muteIcon").textContent=t.muted?"\u{1F507}":"\u{1F50A}";let i=Y("muteState");i.textContent=t.muted?"Mudo":"Ligado",i.classList.toggle("muted",t.muted),Y("speedBtn").textContent=t.fastMode?"2\xD7":"1\xD7",Y("speedBtn").classList.toggle("speed-on",t.fastMode);let o=!!e.state.stage.paintedBackdrop,s=Y("rotLeftBtn"),l=Y("rotRightBtn");s.classList.toggle("hidden",o),l.classList.toggle("hidden",o),s.disabled=o,l.disabled=o,this.updateTileInfo(e,t);let c=Y("turnRibbon"),d=e.getTurnRibbon(6),p=d.map((C,q)=>`${C.id}:${C.sprite}:${q===0?1:0}`).join("|");p!==this.lastTurnRibbonSig&&(this.lastTurnRibbonSig=p,c.innerHTML="",d.forEach((C,q)=>{let B=document.createElement("div");B.className=`ct-chip ${C.team} ${q===0?"active":""}`,B.title=`${C.name} (Vel ${C.spd})`,B.innerHTML=`<img src="${St[C.sprite]}" alt="${C.name}" />`,c.appendChild(B)}));let u=e.getActive();if(!u)return;let f=Y("cardPortrait");f.src=St[u.sprite],f.alt=u.name,Y("cardEmblem").style.background=u.emblemBg,Y("cardEmblemIcon").textContent=u.emblem;let h=u.classId==="druid"?u.druidForm==="wolf"?" \u2022 \u{1F43A} Lobo":u.druidForm==="bear"?" \u2022 \u{1F43B} Urso":" \u2022 \u{1F33F}":"";Y("cardName").textContent=`${u.name}${h}`,Y("cardLvl").textContent=`Nvl ${u.lvl}`,Y("cardHpText").textContent=`${u.hp}/${u.maxHp}`,Y("cardShieldText").textContent=u.statuses.shield>0?`+${u.statuses.shield}`:"",Y("cardPmText").textContent=`PM ${u.pm} \u2022 Salto ${u.jump}`;let g=Math.max(0,u.hp/u.maxHp*100);Y("cardHpBar").style.width=`${g}%`;let m=Y("cardHpGhost");if(this.lastCardUnitId!==u.id)m.style.transition="none",m.style.width=`${g}%`,m.offsetWidth,m.style.transition="";else if(m.style.width=`${g}%`,u.hp<this.lastCardHp){let C=document.querySelector(".unit-card");C&&(C.classList.remove("hud-shake"),C.offsetWidth,C.classList.add("hud-shake"))}this.lastCardUnitId=u.id,this.lastCardHp=u.hp,Y("cardShieldBar").style.width=`${Math.min(100,u.statuses.shield/u.maxHp*100)}%`,this.renderStatusRow(Y("cardStatusRow"),u);let S=Y("cardPaDiamonds");S.innerHTML="";for(let C=0;C<u.maxPa;C++){let q=document.createElement("span");q.className=`pa-gem ${C<u.pa?"on":""}`,S.appendChild(q)}let y=u.team==="hero"&&!t.busy&&!t.autoMode&&!e.state.ended,w=y&&e.canUndoMove()&&t.mode==="move"&&!t.showSkills;Y("actionBtn").disabled=!y,Y("actionBtn").classList.toggle("active",y&&(t.showSkills||t.mode==="skill"));let E=Math.max(0,Math.min(100,Math.round(e.getFury()))),P=Y("ultBtn"),R=e.getActiveUltimate(),T=u.team==="hero"&&!!R;if(P.classList.toggle("hidden",!T),T&&R){let C=y&&E>=100;P.style.setProperty("--fury",`${E}%`),P.classList.toggle("ready",C),P.classList.toggle("enemy-wait",!y&&!C),P.disabled=!1,P.setAttribute("aria-disabled",String(!C)),Y("ultPct").textContent=C?"PRONTA!":`${E}%`;let q=e.getSkillDef(R.id);this.ultTooltipData=q?{skill:q,level:R.level,equipped:!0,context:"battle",note:E>=100?"F\xFAria 100% \u2014 clique ou aperte U para abrir o preview da Suprema":`F\xFAria: ${E}/100% (Atalho U)`}:null,P.removeAttribute("title")}else this.ultTooltipData=null,P.classList.remove("ready","enemy-wait");Y("returnBtn").disabled=!y,t.mode==="skill"||t.showSkills?(Y("returnLabel").textContent="Voltar",Y("returnIcon").textContent="\u21A9"):w?(Y("returnLabel").textContent="Desfazer",Y("returnIcon").textContent="\u21B6"):(Y("returnLabel").textContent="Passar",Y("returnIcon").textContent="\u23ED");let v=Y("skillMenu"),A=!v.classList.contains("hidden");if(y&&t.showSkills){v.classList.remove("hidden");let C=u.skills.map(B=>({sid:B,sk:e.getActiveSkill(B)})),q=`${u.id}|form=${u.druidForm??""}|pa=${u.pa}|sel=${t.selectedSkillId??""}|sk=${C.map(({sid:B,sk:L})=>L?`${L.id}:${L.level}:${L.pa}`:`${B}:-`).join(",")}`;if(q!==this.lastSkillMenuSig){this.lastSkillMenuSig=q,this.clearSkillMenuTooltips(),v.innerHTML="";let B=0;if(C.forEach(({sid:L,sk:F},J)=>{if(!F)return;B++;let V=this.makeSkillButton(F,u,t.selectedSkillId===L,J+1),j=e.getSkillDef(F.id);if(j){let N=u.pa<F.pa?`PA insuficiente (${u.pa}/${F.pa} PA)`:void 0,U=Hn(V,()=>({skill:j,level:F.level,equipped:!0,context:"battle",note:N}),1e3);this.skillTooltipDisposers.push(U)}v.appendChild(V)}),B===0){let L=document.createElement("div");L.className="soc-glass",L.style.cssText="padding:8px 14px;border-radius:10px;font-size:12px;",L.textContent="Nenhuma habilidade ativa desbloqueada.",v.appendChild(L)}}}else A&&ut(),v.classList.add("hidden"),(this.lastSkillMenuSig!==""||this.skillTooltipDisposers.length>0)&&(this.lastSkillMenuSig="",this.clearSkillMenuTooltips(),v.innerHTML="");this.updateTargetHUD(e,t),this.updateUltConfirmBar(e,t)}clearSkillMenuTooltips(){for(let e of this.skillTooltipDisposers)e();this.skillTooltipDisposers=[]}updateTileInfo(e,t){let a=Y("tileInfo");if(t.hoverTile){let{x:n,y:i,layerId:o}=t.hoverTile,s=e.getElev(n,i,o);if(s>=0){let l=ss(e.state,n,i,o),c=Id[e.getTerrain(n,i,o)]??"Pedra",d=e.getProp(n,i,o),p=l?" \u2022 Bloqueado":d==="barrel-explosive"?" \u2022 Barril Explosivo":d==="shrine"?" \u2022 Santu\xE1rio (+12 HP)":d==="crate"?" \u2022 Caixa Destrut\xEDvel":"";a.textContent=`${c} \u2022 Elev ${s}${p}`}else a.textContent="Abismo (Ring-Out!)"}else{let n=!!e.getActiveUltimate();a.textContent=n?"A: Skills \u2022 U: Suprema \u2022 Z: Desfazer \u2022 H: Guia":"A: Skills \u2022 Espa\xE7o: Passar \u2022 Z: Desfazer \u2022 H: Guia"}}renderStatusRow(e,t){let a=[];t.statuses.shield>0&&a.push(`<span class="st-pill shd">\u{1F6E1} ${t.statuses.shield}</span>`),t.statuses.burn>0&&a.push(`<span class="st-pill burn">\u{1F525} Queima ${t.statuses.burn}t</span>`),t.statuses.vulnerable>0&&a.push(`<span class="st-pill vuln">\u26A0 Vuln ${t.statuses.vulnerable}t</span>`),t.flying&&a.push('<span class="st-pill fly">\u2726 Voador</span>'),e.innerHTML=a.join("")}makeSkillButton(e,t,a,n){let i=document.createElement("button");i.type="button",i.className=`soc-skill-pill ${a?"active":""}`;let o=t.pa<e.pa;i.disabled=!1,i.setAttribute("aria-disabled",String(o));let s=[];return e.kb&&s.push(`<span class="badge kb">\u21C4 KB${e.kb}</span>`),(e.aoe==="cross"||e.aoe==="cross2"||e.aoe==="global")&&s.push('<span class="badge aoe">AoE</span>'),e.element==="light"&&s.push('<span class="badge light">Luz</span>'),i.innerHTML=`
      <span class="sk-icon">${e.icon}</span>
      <span class="sk-meta">
        <span class="sk-name">[${n}] ${e.name} <em class="sk-lvl-em">Lv${e.level}</em></span>
        <span class="sk-sub">${e.pa} PA \u2022 Alc ${e.minRange}\u2013${e.maxRange}</span>
      </span>
      <span class="sk-badges">${s.join("")}</span>
    `,i.onclick=()=>{t.pa<e.pa||this.cb.onSelectSkill(e.id)},i}updateTargetHUD(e,t,a=!1){let n=Y("targetHud");if(!t.started&&!a){this.hideTargetHUD();return}let i=!t.started&&a,o=null;if(t.hoverTile){let u=e.getUnitAt(t.hoverTile.x,t.hoverTile.y,t.hoverTile.layerId);u&&u.alive&&u.team==="enemy"&&(o=u)}if(!o&&!i&&(o=e.getBoss()),!o){this.hideTargetHUD();return}n.classList.toggle("preview-docked",i),Y("targetLvl").textContent=`Nvl ${o.lvl}`,Y("targetName").textContent=o.name,Y("targetHpText").textContent=`${o.hp}/${o.maxHp} HP`;let s=Math.max(0,o.hp/o.maxHp*100);Y("targetHpBar").style.width=`${s}%`;let l=Y("targetHpGhost");if(this.lastTargetUnitId!==o.id)l.style.transition="none",l.style.width=`${s}%`,l.offsetWidth,l.style.transition="";else if(l.style.width=`${s}%`,o.hp<this.lastTargetHp){let u=n.querySelector(".target-inner");u&&(u.classList.remove("hud-shake"),u.offsetWidth,u.classList.add("hud-shake"))}this.lastTargetUnitId=o.id,this.lastTargetHp=o.hp,this.renderStatusRow(Y("targetStatusRow"),o),Y("targetType").textContent=`${o.role} \u2022 Salto ${o.jump}`,Y("targetPortrait").src=St[o.sprite];let c="",d=e.getActive(),p=t.pendingTargetTile??t.hoverTile;if(d&&d.team==="hero"&&t.mode==="skill"&&t.selectedSkillId&&p){let u=e.preview(t.selectedSkillId,p);if(u&&u.valid){let f=u.knockbacks.find(m=>m.targetId===o.id&&m.outcome==="ringout"),h=u.triggersBarrel,g=u.chainBarrelTiles?.length??0;if(f)c="\u{1F480} QUEDA NO ABISMO!";else if(h)c=g>1?`\u{1F525} CADEIA x${g} + ~${u.dmg??0}`:`\u{1F525} EXPLOS\xC3O + ~${u.dmg??0}`;else if(u.dmg){let m=[];u.facingTag==="backstab"?m.push("COSTAS!"):u.facingTag==="flank"&&m.push("FLANCO"),u.elevModPct>0&&m.push(`ALT+${u.elevModPct}%`),u.lightBonus&&m.push("LUZ\u2605"),c=`Prev: -${u.dmg}${m.length?" \u2022 "+m.join(" "):""}`}}}Y("targetPreview").textContent=c,n.classList.remove("hidden")}updateUltConfirmBar(e,t){let a=Y("ultConfirmBar"),n=e.getActive(),i=!!(n&&n.team==="hero"&&!t.busy&&!t.autoMode&&!e.state.ended),o=i&&t.mode==="skill"&&t.selectedSkillId?e.getActiveSkill(t.selectedSkillId):null;if(!i||!n||!o?.isUltimate){a.classList.add("hidden");return}let s=Y("ultConfirmText"),l=Y("ultConfirmStats"),c=Y("ultConfirmBtn"),d=Y("ultCancelBtn");if(!t.pendingTargetTile){s.textContent=`${o.icon} ${o.name} \u2014 Selecionar Alvo`,l.innerHTML='<span class="ucb-chip warn">\u2600 Escolha o tile alvo no mapa para visualizar o alcance/dano da Suprema</span>',c.classList.add("hidden"),d.textContent="\u2715 Cancelar (Esc)",a.classList.remove("hidden");return}let p=e.preview(o.id,t.pendingTargetTile),u=p?.affectedTiles??[t.pendingTargetTile],f=new Set,h=new Set;for(let R of u){let T=e.getUnitAt(R.x,R.y,R.layerId);!T||!T.alive||(T.team==="enemy"?f.add(T.id):T.team==="hero"&&h.add(T.id))}let g=o.kind==="heal"||o.kind==="buff";if(!g&&p?.chainHitTargets)for(let R of p.chainHitTargets){let T=e.state.units.find(v=>v.id===R.unitId&&v.alive);T&&T.team==="enemy"&&f.add(T.id)}let m=p?p.knockbacks.filter(R=>R.outcome==="ringout").length:0,S=!!(p&&(p.triggersBarrel||p.knockbacks.some(R=>R.outcome==="barrel-boom"))),y=0;if(g&&o.kb){let R=ua(n,o),T={x:n.x,y:n.y,layerId:n.layerId};for(let v of e.state.units)if(!(!v.alive||v.team!=="enemy")&&Ue(n.x,n.y,v.x,v.y)<=2){y++;let A=qt(e.state,T,v,R,n);A.outcome==="ringout"&&m++,A.outcome==="barrel-boom"&&(S=!0)}}let w=g?y:f.size,E=g||(o.shield||o.heal)?h.size:0;s.textContent=`${o.icon} ${o.name}`;let P=[];if(w>0&&P.push(`<span class="ucb-chip enemy">\u2694 ${w} inimigo${w>1?"s":""}</span>`),E>0){let R=o.heal&&o.shield?"\u{1F49A}\u{1F6E1}":o.shield?"\u{1F6E1}":"\u{1F49A}",T=o.heal?"curado":"escudado";P.push(`<span class="ucb-chip ally">${R} ${E} aliado${E>1?"s":""} ${T}${E>1?"s":""}</span>`)}m>0&&P.push(`<span class="ucb-chip warn">\u{1F480} RING-OUT!${m>1?` \xD7${m}`:""}</span>`),S&&P.push('<span class="ucb-chip warn">\u{1F525} EXPLOS\xC3O!</span>'),P.length===0&&P.push(`<span class="ucb-chip">\xC1rea: ${u.length} tiles (0 alvos no alcance)</span>`),l.innerHTML=P.join(""),c.classList.remove("hidden"),d.textContent="\u2715 Cancelar",a.classList.remove("hidden")}};var tl="juno-title-screen-css",Ri="titleScreenOverlay",Pd=[{left:"12%",top:"76%",size:4,delay:"0s",dur:"7.5s",dx:"18px"},{left:"22%",top:"84%",size:3,delay:"1.2s",dur:"8.8s",dx:"-14px"},{left:"31%",top:"70%",size:5,delay:"2.6s",dur:"7.2s",dx:"22px"},{left:"39%",top:"88%",size:3,delay:"0.7s",dur:"9.4s",dx:"-10px"},{left:"46%",top:"78%",size:4,delay:"3.1s",dur:"8.1s",dx:"16px"},{left:"54%",top:"82%",size:3,delay:"1.8s",dur:"7.9s",dx:"-18px"},{left:"61%",top:"73%",size:5,delay:"0.4s",dur:"8.5s",dx:"14px"},{left:"68%",top:"86%",size:4,delay:"2.9s",dur:"9.1s",dx:"-20px"},{left:"77%",top:"74%",size:3,delay:"1.5s",dur:"7.6s",dx:"12px"},{left:"85%",top:"82%",size:4,delay:"3.7s",dur:"8.4s",dx:"-16px"},{left:"18%",top:"52%",size:3,delay:"4.1s",dur:"9.6s",dx:"14px"},{left:"73%",top:"54%",size:3,delay:"2.2s",dur:"8.9s",dx:"-12px"}],Rd=`
/* \u2500\u2500 Cr\xF4nicas de Juno: Title Screen (Tactics Ogre Reborn inspired) \u2500\u2500\u2500\u2500\u2500 */
#${Ri} {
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
#${Ri}.hidden {
  display: none !important;
}
.jts-bg {
  position: absolute;
  inset: 0;
  background: url('./assets/bg/title-mural-juno.jpg') center/cover no-repeat;
  transform: scale(1.02);
  filter: saturate(1.05) contrast(1.03);
  pointer-events: none;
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
`,Ai=class{constructor(e){k(this,"cb");k(this,"overlay");k(this,"visible",!1);k(this,"hasSave",!1);k(this,"audioOpts",{muted:!1,musicMuted:!1,fastMode:!1,musicVolume:.78,sfxVolume:.85});k(this,"optMusicRange");k(this,"optMusicPct");k(this,"optSfxRange");k(this,"optSfxPct");k(this,"focusedIdx",0);k(this,"confirmOpen",!1);k(this,"adminOpen",!1);k(this,"menuButtons",new Map);k(this,"confirmBox");k(this,"cancelConfirmBtn");k(this,"doConfirmBtn");k(this,"adminBtn");k(this,"adminDrop");k(this,"importInput");k(this,"optionsDialog");k(this,"optMusicBtn");k(this,"optSfxBtn");k(this,"optSpeedBtn");k(this,"creditsDialog");k(this,"orderedActions",["continue","newgame","options","credits"]);k(this,"keyBound",!1);k(this,"onWindowKeyDown",e=>{if(this.visible&&!document.querySelector(".jc-help-backdrop")){if(this.adminOpen&&e.key==="Escape"){e.preventDefault(),e.stopPropagation(),this.setAdminOpen(!1),this.adminBtn.focus();return}if(!(this.optionsDialog.open||this.creditsDialog.open)){if(this.confirmOpen){e.key==="Escape"&&(e.preventDefault(),e.stopPropagation(),this.closeNewGameConfirm());return}if(e.key==="ArrowDown"||e.key==="ArrowUp"||e.key==="Home"||e.key==="End"){e.preventDefault(),e.stopPropagation();let t=this.getEnabledActions();if(t.length===0)return;let a=this.orderedActions[this.focusedIdx],n=t.indexOf(a);n===-1||e.key==="Home"?n=0:e.key==="End"?n=t.length-1:e.key==="ArrowDown"?n=(n+1)%t.length:n=(n-1+t.length)%t.length;let i=t[n];this.setFocusedAction(i,!0);return}if(e.key==="Enter"||e.key===" "){let t=e.target;if(t&&(!this.overlay.contains(t)||t.closest(".jts-admin-wrap")||t.closest(".jts-confirm-box")))return;e.preventDefault(),e.stopPropagation();let a=this.orderedActions[this.focusedIdx];this.activateAction(a)}}}});k(this,"onDocumentClick",e=>{if(!this.visible||!this.adminOpen)return;let t=e.target;t&&!this.adminDrop.contains(t)&&!this.adminBtn.contains(t)&&this.setAdminOpen(!1)});this.cb=e,this.ensureStyles(),this.overlay=this.buildOverlay(),document.body.appendChild(this.overlay)}ensureStyles(){if(ct(),document.getElementById(tl))return;let e=document.createElement("style");e.id=tl,e.textContent=Rd,document.head.appendChild(e)}buildOverlay(){let e=document.getElementById(Ri);e&&e.remove();let t=document.createElement("div");t.id=Ri,t.className="hidden";let a=document.createElement("div");a.className="jts-bg";let n=document.createElement("div");n.className="jts-vignette";let i=document.createElement("div");i.className="jts-particles",i.setAttribute("aria-hidden","true");for(let A of Pd){let C=document.createElement("span");C.className="jts-mote",C.style.left=A.left,C.style.top=A.top,C.style.width=`${A.size}px`,C.style.height=`${A.size}px`,C.style.setProperty("--jts-delay",A.delay),C.style.setProperty("--jts-dur",A.dur),C.style.setProperty("--jts-dx",A.dx),i.appendChild(C)}let o=document.createElement("div");o.className="jts-admin-wrap",this.adminBtn=document.createElement("button"),this.adminBtn.type="button",this.adminBtn.className="jts-admin-btn",this.adminBtn.setAttribute("aria-haspopup","menu"),this.adminBtn.setAttribute("aria-expanded","false"),this.adminBtn.title="Ferramentas de Administra\xE7\xE3o e Editor",this.adminBtn.innerHTML="<span>\u2699</span><span>Admin</span>",this.adminBtn.addEventListener("click",A=>{A.stopPropagation(),this.setAdminOpen(!this.adminOpen)}),this.adminDrop=document.createElement("div"),this.adminDrop.className="jts-admin-drop hidden",this.adminDrop.setAttribute("role","menu");let s=document.createElement("div");s.className="jts-admin-meta",s.textContent="Ferramentas";let l=document.createElement(this.cb.onOpenEditor?"button":"a");l instanceof HTMLAnchorElement?l.href="./editor.html":(l.type="button",l.addEventListener("click",()=>{this.setAdminOpen(!1),this.cb.onOpenEditor?.()})),l.className="jts-admin-item",l.setAttribute("role","menuitem"),l.innerHTML="<span>\u{1F6E0}</span><span>Editor de Fases</span>";let c=document.createElement("button");c.type="button",c.className="jts-admin-item",c.setAttribute("role","menuitem"),c.innerHTML="<span>\u25C8</span><span>Fluxograma &amp; Mapa</span>",c.addEventListener("click",()=>{this.setAdminOpen(!1),this.cb.onOpenCampaignFlow?.()});let d=document.createElement("button");d.type="button",d.className="jts-admin-item",d.setAttribute("role","menuitem"),d.innerHTML="<span>\u{1F4C2}</span><span>Importar Fase (JSON)</span>",this.importInput=document.createElement("input"),this.importInput.type="file",this.importInput.accept=".json,application/json",this.importInput.className="hidden",this.importInput.style.display="none",d.addEventListener("click",()=>{this.setAdminOpen(!1),this.importInput.value="",this.importInput.click()}),this.importInput.addEventListener("change",()=>{let A=this.importInput.files?.[0];A&&this.cb.onImportStageJson(A)});let p=document.createElement("div");p.className="jts-admin-sep";let u=document.createElement("button");u.type="button",u.className="jts-admin-item danger",u.setAttribute("role","menuitem"),u.innerHTML="<span>\u{1F5D1}</span><span>Limpar Fases Custom</span>",u.addEventListener("click",()=>{this.setAdminOpen(!1),this.cb.onClearCustomStages()}),this.adminDrop.append(s,l,c,d,this.importInput,p,u),o.append(this.adminBtn,this.adminDrop);let f=document.createElement("main");f.className="jts-center";let h=document.createElement("div");h.className="jts-logo-block";let g=document.createElement("h1");g.className="jts-title font-title",g.textContent="CR\xD4NICAS DE JUNO";let m=document.createElement("div");m.className="jts-ornament",m.setAttribute("aria-hidden","true"),m.append(document.createElement("span"),document.createElement("i"),document.createElement("span"));let S=document.createElement("p");S.className="jts-subtitle font-title",S.textContent="Arquip\xE9lago dos Ventos",h.append(g,m,S);let y=document.createElement("nav");y.className="jts-menu-nav",y.setAttribute("aria-label","Menu Principal");let w=document.createElement("div");w.className="jts-menu-list";let E=[{id:"continue",label:"Continuar"},{id:"newgame",label:"Novo Jogo"},{id:"options",label:"Op\xE7\xF5es"},{id:"credits",label:"Cr\xE9ditos"}];for(let A of E){let C=document.createElement("button");C.type="button",C.className="jts-menu-btn",C.dataset.action=A.id;let q=document.createElement("span");q.className="jts-menu-inner";let B=document.createElement("span");B.className="jts-cursor",B.setAttribute("aria-hidden","true"),B.textContent="\u25C8";let L=document.createElement("span");L.className="jts-menu-label",L.textContent=A.label,q.append(B,L),C.appendChild(q),C.addEventListener("mouseenter",()=>{this.isActionDisabled(A.id)||this.setFocusedAction(A.id,!1)}),C.addEventListener("focus",()=>{this.isActionDisabled(A.id)||this.setFocusedAction(A.id,!1)}),C.addEventListener("click",()=>{this.isActionDisabled(A.id)||(this.setFocusedAction(A.id,!1),this.activateAction(A.id))}),this.menuButtons.set(A.id,C),w.appendChild(C)}this.confirmBox=document.createElement("div"),this.confirmBox.className="jts-confirm-box hidden",this.confirmBox.setAttribute("role","region"),this.confirmBox.setAttribute("aria-label","Confirmar Novo Jogo");let P=document.createElement("p");P.className="jts-confirm-msg",P.textContent="H\xE1 um progresso salvo. Iniciar um Novo Jogo apagar\xE1 a campanha atual. Deseja continuar?";let R=document.createElement("div");R.className="jts-confirm-actions",this.cancelConfirmBtn=document.createElement("button"),this.cancelConfirmBtn.type="button",this.cancelConfirmBtn.className="jts-inline-btn",this.cancelConfirmBtn.textContent="Cancelar",this.cancelConfirmBtn.addEventListener("click",()=>this.closeNewGameConfirm()),this.doConfirmBtn=document.createElement("button"),this.doConfirmBtn.type="button",this.doConfirmBtn.className="jts-inline-btn danger",this.doConfirmBtn.textContent="Confirmar Novo Jogo",this.doConfirmBtn.addEventListener("click",()=>{this.closeNewGameConfirm(),this.cb.onNewGame()}),R.append(this.cancelConfirmBtn,this.doConfirmBtn),this.confirmBox.append(P,R);let T=document.createElement("div");T.className="jts-kbd-tip",T.textContent="\u2191 \u2193 Navegar \u2022 Enter Confirmar",y.append(w,this.confirmBox,T),f.append(h,y);let v=document.createElement("div");return v.className="jts-footer-ver",v.textContent="Cr\xF4nicas de Juno \u2022 Edi\xE7\xE3o HD-2D",this.optionsDialog=this.buildOptionsDialog(),this.creditsDialog=this.buildCreditsDialog(),t.append(a,n,i,o,f,v,this.optionsDialog,this.creditsDialog),t}buildOptionsDialog(){let e=document.createElement("dialog");e.className="jts-dialog",e.setAttribute("aria-labelledby","jtsOptionsTitle");let t=document.createElement("div");t.className="jts-dlg-body juno-scroll";let a=document.createElement("div");a.className="jts-dlg-head";let n=document.createElement("h1");n.id="jtsOptionsTitle",n.className="jts-dlg-title",n.textContent="Op\xE7\xF5es";let i=document.createElement("button");i.type="button",i.className="jts-dlg-close",i.setAttribute("aria-label","Fechar op\xE7\xF5es"),i.textContent="\xD7",i.addEventListener("click",()=>e.close()),a.append(n,i);let o=document.createElement("div");o.className="jts-opt-list";let s=document.createElement("div");s.className="jts-opt-row";let l=document.createElement("div");l.className="jts-opt-info",l.innerHTML="<strong>\u266B M\xFAsica de Batalha</strong><span>Trilha orquestral sintetizada de Juno</span>";let c=document.createElement("div");c.className="jts-opt-ctrl";let d=document.createElement("label");d.className="jts-opt-vol",this.optMusicRange=document.createElement("input"),this.optMusicRange.type="range",this.optMusicRange.min="0",this.optMusicRange.max="100",this.optMusicRange.value=String(Math.round((this.audioOpts.musicVolume??.78)*100)),this.optMusicRange.setAttribute("aria-label","Volume da m\xFAsica"),this.optMusicPct=document.createElement("span"),this.optMusicPct.textContent=`${this.optMusicRange.value}%`,this.optMusicRange.addEventListener("input",()=>{let R=Number(this.optMusicRange.value);this.optMusicPct.textContent=`${R}%`,this.audioOpts.musicVolume=R/100,this.cb.onMusicVolumeChange?.(R/100)}),d.append(this.optMusicRange,this.optMusicPct),this.optMusicBtn=document.createElement("button"),this.optMusicBtn.type="button",this.optMusicBtn.className="jts-dlg-btn",this.optMusicBtn.addEventListener("click",()=>this.cb.onToggleMusic()),c.append(d,this.optMusicBtn),s.append(l,c);let p=document.createElement("div");p.className="jts-opt-row";let u=document.createElement("div");u.className="jts-opt-info",u.innerHTML="<strong>\u{1F50A} Efeitos Sonoros (SFX)</strong><span>Golpes, eleva\xE7\xE3o, passos e UI t\xE1tica</span>";let f=document.createElement("div");f.className="jts-opt-ctrl";let h=document.createElement("label");h.className="jts-opt-vol",this.optSfxRange=document.createElement("input"),this.optSfxRange.type="range",this.optSfxRange.min="0",this.optSfxRange.max="100",this.optSfxRange.value=String(Math.round((this.audioOpts.sfxVolume??.85)*100)),this.optSfxRange.setAttribute("aria-label","Volume dos efeitos sonoros"),this.optSfxPct=document.createElement("span"),this.optSfxPct.textContent=`${this.optSfxRange.value}%`,this.optSfxRange.addEventListener("input",()=>{let R=Number(this.optSfxRange.value);this.optSfxPct.textContent=`${R}%`,this.audioOpts.sfxVolume=R/100,this.cb.onSfxVolumeChange?.(R/100)}),h.append(this.optSfxRange,this.optSfxPct),this.optSfxBtn=document.createElement("button"),this.optSfxBtn.type="button",this.optSfxBtn.className="jts-dlg-btn",this.optSfxBtn.addEventListener("click",()=>this.cb.onToggleMute()),f.append(h,this.optSfxBtn),p.append(u,f);let g=document.createElement("div");g.className="jts-opt-row";let m=document.createElement("div");m.className="jts-opt-info",m.innerHTML="<strong>\u26A1 Velocidade de Batalha</strong><span>Ritmo das anima\xE7\xF5es e turnos da IA</span>",this.optSpeedBtn=document.createElement("button"),this.optSpeedBtn.type="button",this.optSpeedBtn.className="jts-dlg-btn",this.optSpeedBtn.addEventListener("click",()=>this.cb.onToggleSpeed()),g.append(m,this.optSpeedBtn);let S=document.createElement("div");S.className="jts-opt-row";let y=document.createElement("div");y.className="jts-opt-info",y.innerHTML="<strong>? Guia T\xE1tico & Atalhos</strong><span>Eleva\xE7\xE3o, Ring-Out, F\xFAria e teclas de batalha</span>";let w=document.createElement("button");w.type="button",w.className="jts-dlg-btn",w.textContent="Abrir Guia",w.addEventListener("click",()=>{e.close(),this.cb.onOpenGuide()}),S.append(y,w),o.append(s,p,g,S);let E=document.createElement("div");E.className="jts-dlg-foot";let P=document.createElement("button");return P.type="button",P.className="jts-dlg-btn primary",P.textContent="Fechar",P.addEventListener("click",()=>e.close()),E.appendChild(P),t.append(a,o,E),e.appendChild(t),Ya(e),e}buildCreditsDialog(){let e=document.createElement("dialog");e.className="jts-dialog",e.setAttribute("aria-labelledby","jtsCreditsTitle");let t=document.createElement("div");t.className="jts-dlg-body juno-scroll";let a=document.createElement("div");a.className="jts-dlg-head";let n=document.createElement("h1");n.id="jtsCreditsTitle",n.className="jts-dlg-title",n.textContent="Cr\xE9ditos & Refer\xEAncias";let i=document.createElement("button");i.type="button",i.className="jts-dlg-close",i.setAttribute("aria-label","Fechar cr\xE9ditos"),i.textContent="\xD7",i.addEventListener("click",()=>e.close()),a.append(n,i);let o=document.createElement("div");o.className="jts-credits-block",o.innerHTML=`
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
    `;let s=document.createElement("div");s.className="jts-dlg-foot";let l=document.createElement("button");return l.type="button",l.className="jts-dlg-btn primary",l.textContent="Fechar",l.addEventListener("click",()=>e.close()),s.appendChild(l),t.append(a,o,s),e.appendChild(t),Ya(e),e}setAdminOpen(e){this.adminOpen=e,this.adminDrop.classList.toggle("hidden",!e),this.adminBtn.classList.toggle("open",e),this.adminBtn.setAttribute("aria-expanded",String(e))}isActionDisabled(e){return e==="continue"&&!this.hasSave}getEnabledActions(){return this.orderedActions.filter(e=>!this.isActionDisabled(e))}setFocusedAction(e,t){let a=this.orderedActions.indexOf(e);a<0||(this.focusedIdx=a,this.orderedActions.forEach(n=>{let i=this.menuButtons.get(n);i&&i.classList.toggle("focused",n===e)}),t&&this.menuButtons.get(e)?.focus({preventScroll:!0}))}openNewGameConfirm(){this.confirmOpen=!0,this.confirmBox.classList.remove("hidden"),this.cancelConfirmBtn.focus({preventScroll:!0})}closeNewGameConfirm(){this.confirmOpen=!1,this.confirmBox.classList.add("hidden"),this.menuButtons.get("newgame")?.focus({preventScroll:!0})}activateAction(e){if(!this.isActionDisabled(e))switch(e){case"continue":this.cb.onContinue();break;case"newgame":this.hasSave?this.openNewGameConfirm():this.cb.onNewGame();break;case"options":this.syncOptionsButtons(),this.optionsDialog.open||this.optionsDialog.showModal();break;case"credits":this.creditsDialog.open||this.creditsDialog.showModal();break}}syncOptionsButtons(){let e=!this.audioOpts.musicMuted,t=!this.audioOpts.muted,a=this.audioOpts.fastMode;this.optMusicBtn.textContent=e?"\u266B Ligada":"\u{1F507} Desligada",this.optMusicBtn.classList.toggle("on",e),this.optMusicBtn.setAttribute("aria-pressed",String(e)),this.optSfxBtn.textContent=t?"\u{1F50A} Ligado":"\u{1F507} Mudo",this.optSfxBtn.classList.toggle("on",t),this.optSfxBtn.setAttribute("aria-pressed",String(t)),this.optSpeedBtn.textContent=a?"2\xD7 R\xE1pido":"1\xD7 Normal",this.optSpeedBtn.classList.toggle("on",a),this.optSpeedBtn.setAttribute("aria-pressed",String(a));let n=Math.round((this.audioOpts.musicVolume??.78)*100);this.optMusicRange&&(this.optMusicRange.value=String(n),this.optMusicPct.textContent=`${n}%`);let i=Math.round((this.audioOpts.sfxVolume??.85)*100);this.optSfxRange&&(this.optSfxRange.value=String(i),this.optSfxPct.textContent=`${i}%`)}bindListeners(e){e&&!this.keyBound?(window.addEventListener("keydown",this.onWindowKeyDown,!0),document.addEventListener("click",this.onDocumentClick),this.keyBound=!0):!e&&this.keyBound&&(window.removeEventListener("keydown",this.onWindowKeyDown,!0),document.removeEventListener("click",this.onDocumentClick),this.keyBound=!1)}show(e){this.hasSave=e.hasSave,this.audioOpts={muted:e.muted,musicMuted:e.musicMuted,fastMode:e.fastMode,musicVolume:e.musicVolume??this.audioOpts.musicVolume??.78,sfxVolume:e.sfxVolume??this.audioOpts.sfxVolume??.85};let t=this.menuButtons.get("continue");t&&(t.setAttribute("aria-disabled",String(!this.hasSave)),t.removeAttribute("title")),this.confirmOpen=!1,this.confirmBox.classList.add("hidden"),this.setAdminOpen(!1),this.syncOptionsButtons(),this.visible=!0,this.overlay.classList.remove("hidden"),this.bindListeners(!0);let a=this.hasSave?"continue":"newgame";this.setFocusedAction(a,!1),requestAnimationFrame(()=>{this.visible&&this.menuButtons.get(a)?.focus({preventScroll:!0})})}hide(){this.visible=!1,this.confirmOpen=!1,this.confirmBox.classList.add("hidden"),this.setAdminOpen(!1),this.optionsDialog.open&&this.optionsDialog.close(),this.creditsDialog.open&&this.creditsDialog.close(),this.overlay.classList.add("hidden"),this.bindListeners(!1)}updateOptionsState(e){this.audioOpts={muted:e.muted,musicMuted:e.musicMuted,fastMode:e.fastMode,musicVolume:e.musicVolume??this.audioOpts.musicVolume??.78,sfxVolume:e.sfxVolume??this.audioOpts.sfxVolume??.85},this.syncOptionsButtons()}isVisible(){return this.visible}};var al="juno-world-map-css",Bi="worldMapHub",Ad={"cliff-of-harpies":"./assets/bg/stage1-penhasco-clean.jpg","broken-wind-bridge":"./assets/bg/stage2-ponte-clean.jpg","shattered-sky-altar":"./assets/bg/stage3-altar-clean.jpg","stage4-cidadela":"./assets/bg/stage4-cidadela-clean.jpg","stage5-santuario":"./assets/bg/stage5-santuario-clean.jpg"},Bd={weapon1h:"Arma 1M",weapon2h:"Arma 2M",shield:"Escudo",armor:"Armadura"};function nl(r){let e=[];return r.maxHp&&e.push(`+${r.maxHp} HP`),r.atk&&e.push(`+${r.atk} ATK`),r.matk&&e.push(`+${r.matk} MATK`),r.rangedAtk&&e.push(`+${r.rangedAtk} DIST`),r.def&&e.push(`+${r.def} DEF`),r.mdef&&e.push(`+${r.mdef} DEFM`),r.spd&&e.push(`+${r.spd} Vel`),r.jump&&e.push(`+${r.jump} Salto`),r.maxPm&&e.push(`+${r.maxPm} PM`),r.critPct&&e.push(`+${r.critPct}% Cr\xEDt`),r.evasionPct&&e.push(`+${r.evasionPct}% Esq`),r.collisionBonusPct&&e.push(`+${r.collisionBonusPct}% Colis\xE3o`),r.vsFlyingBonusPct&&e.push(`+${r.vsFlyingBonusPct}% vs Voador`),r.elemDmgPct&&e.push(`+${r.elemDmgPct}% Elem`),r.healBonusPct&&e.push(`+${r.healBonusPct}% Cura`),r.furyGainPct&&e.push(`+${r.furyGainPct}% F\xFAria`),r.startShield&&e.push(`+${r.startShield} Escudo inicial`),r.regenPerTurn&&e.push(`+${r.regenPerTurn} Regen/t`),r.kbBonus&&e.push(`+${r.kbBonus} KB`),r.backstabBonusPct&&e.push(`+${r.backstabBonusPct}% Costas`),r.highGroundBonusPct&&e.push(`+${r.highGroundBonusPct}% Terreno Alto`),r.collisionDmgRedPct&&e.push(`-${r.collisionDmgRedPct}% Colis\xE3o receb.`),r.turn1BonusPm&&e.push(`+${r.turn1BonusPm} PM Turno 1`),e}var Ld=`
/* \u2500\u2500 Cr\xF4nicas de Juno: World Map Hub \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
#${Bi} {
  position: fixed;
  inset: 0;
  z-index: 46;
  overflow: hidden;
  font-family: var(--juno-font-sans, "Segoe UI", "Inter", system-ui, -apple-system, sans-serif);
  color: var(--juno-text, #f8f5ec);
  background: #131c2e;
  pointer-events: auto;
}
#${Bi}.hidden {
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
  background: url('./assets/bg/world-map-juno.jpg') center/cover no-repeat;
  pointer-events: none;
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
@media (prefers-reduced-motion: reduce) {
  .wmh-node.active .wmh-node-ring,
  .wmh-gold-dot {
    animation: none !important;
  }
}
`,Li=class{constructor(e){k(this,"hub");k(this,"stageLayer");k(this,"cb");k(this,"selectedIdx",0);k(this,"visible",!1);k(this,"lastStages",[]);k(this,"lastEngine",null);k(this,"lastCustomFlags",[]);k(this,"lastGraph");k(this,"optionsState",{muted:!1,musicMuted:!1,fastMode:!1});k(this,"warnTimer",null);k(this,"bagDialog",null);k(this,"customDialog",null);k(this,"optionsDialog",null);this.cb=e,this.ensureStyles();let t=document.getElementById(Bi);t&&t.remove();let a=document.createElement("div");a.id=Bi;let n=document.createElement("div");n.className="wmh-stage-layer",a.appendChild(n);let i=document.getElementById("worldMapLayer");i?(i.innerHTML="",i.appendChild(a)):(a.classList.add("hidden"),document.body.appendChild(a)),this.hub=a,this.stageLayer=n}ensureStyles(){if(ct(),document.getElementById(al))return;let e=document.createElement("style");e.id=al,e.textContent=Ld,document.head.appendChild(e)}hasHiddenAncestor(){let e=this.hub.parentElement;for(;e&&e!==document.body;){if(e.classList.contains("hidden"))return!0;e=e.parentElement}return!1}show(){this.visible=!0,this.hub.parentElement!==document.body&&document.body.appendChild(this.hub),this.hub.classList.remove("hidden"),this.lastEngine&&this.lastStages.length>0&&this.render(this.lastStages,this.selectedIdx,this.lastEngine,this.lastCustomFlags,this.lastGraph)}hide(){this.visible=!1,this.closeAllDialogs(),this.hub.classList.add("hidden")}isVisible(){return this.visible&&!this.hub.classList.contains("hidden")&&!this.hasHiddenAncestor()}setOptionsState(e){this.optionsState={...e},this.syncOptionsDialogButtons()}closeAllDialogs(){this.bagDialog?.open&&this.bagDialog.close(),this.customDialog?.open&&this.customDialog.close(),this.optionsDialog?.open&&this.optionsDialog.close()}showLockWarning(e="\u{1F512} Conclua a fase anterior para liberar"){let t=this.stageLayer.querySelector(".wmh-warn-banner");t&&(t.textContent=e,t.classList.add("visible"),this.warnTimer!==null&&window.clearTimeout(this.warnTimer),this.warnTimer=window.setTimeout(()=>{t.classList.remove("visible")},2400))}getCustomStages(){return this.lastStages.map((e,t)=>({st:e,idx:t,isCustom:!!this.lastCustomFlags[t]})).filter(e=>e.isCustom)}openBagModal(){this.lastEngine&&(this.bagDialog||(this.bagDialog=document.createElement("dialog"),this.bagDialog.className="wmh-dialog",this.bagDialog.setAttribute("aria-labelledby","wmhBagTitle"),Ya(this.bagDialog),this.hub.appendChild(this.bagDialog)),this.populateBagDialog(this.bagDialog,this.lastEngine),this.bagDialog.open||this.bagDialog.showModal())}openCustomModal(){this.customDialog||(this.customDialog=document.createElement("dialog"),this.customDialog.className="wmh-dialog narrow",this.customDialog.setAttribute("aria-labelledby","wmhCustomTitle"),Ya(this.customDialog),this.hub.appendChild(this.customDialog)),this.populateCustomDialog(this.customDialog,this.getCustomStages()),this.customDialog.open||this.customDialog.showModal()}openOptionsModal(){this.optionsDialog||(this.optionsDialog=this.buildOptionsDialog(),this.hub.appendChild(this.optionsDialog)),this.syncOptionsDialogButtons(),this.optionsDialog.open||this.optionsDialog.showModal()}render(e,t,a,n,i){this.lastStages=e,this.lastEngine=a,this.lastCustomFlags=n,this.lastGraph=i??a.campaignGraph??this.lastGraph,this.selectedIdx=Math.max(0,Math.min(e.length-1,t));let o=a.save,s=e[this.selectedIdx];if(!s)return;let l=pt(s.name),c=this.lastGraph??_t(e),d=gr(c,e),u=new Map(d.map(j=>[j.stage.id,j])).get(s.id),f=!!n[this.selectedIdx]&&!u,h=f||a.isStageUnlocked(s.id),g=o.completedStages.includes(s.id),m=o.bestRanks?.[s.id],S=s.spawns.filter(j=>j.team==="enemy").length,y=s.spawns.find(j=>j.isBoss)??s.spawns.find(j=>j.team==="enemy"),w=Object.keys(o.heroes),E=w.length>0?Math.round(w.reduce((j,N)=>j+(o.heroes[N]?.level??1),0)/w.length):1,P=w.some(j=>{let N=o.heroes[j];return N?(N.statPoints??0)>0||(N.skillPoints??0)>0||a.canEvolve(j):!1}),R=new Map;e.forEach((j,N)=>R.set(j.id,N));let T=d.map(j=>{let N=R.get(j.stage.id)??0,U=j.stage,se=a.isStageUnlocked(U.id),le=o.completedStages.includes(U.id),he=o.bestRanks?.[U.id],Z=j.node.region||ta[U.id]?.region||U.subtitle,ne=U.paintedBackdrop?.imageUrl||Ad[U.id]||"./assets/bg/stage1-penhasco-clean.jpg";return{idx:N,st:U,node:j.node,roman:j.roman,displayName:pt(U.name),x:j.node.mapX,y:j.node.mapY,thumb:ne,region:Z,unlocked:se,done:le,rank:he}}),v=new Map(T.map(j=>[j.st.id,j])),A=this.getCustomStages(),C="";for(let j of T)for(let N of j.node.nextIds){let U=v.get(N);if(!U)continue;let se=(j.x+U.x)/2,le=Math.min(j.y,U.y)-9,he=j.done&&U.unlocked;C+=`
          <path d="M ${j.x} ${j.y} Q ${se} ${le} ${U.x} ${U.y}" class="wmh-route-shadow" />
          <path d="M ${j.x} ${j.y} Q ${se} ${le} ${U.x} ${U.y}" class="wmh-route-line ${he?"lit":"locked"}" />
        `}let q=u?.node.region||ta[s.id]?.region||s.subtitle,B=f?"Fase Customizada":`Cap\xEDtulo ${u?.roman??s.number}${q?` \u2022 ${q}`:""}`,L=h?g?`<span class="wmh-status-pill done">\u2713 Conclu\xEDda${m?` \u2022 Rank ${G(m)}`:""}</span>`:'<span class="wmh-status-pill open">\u2726 Liberada</span>':'<span class="wmh-status-pill locked">\u{1F512} Bloqueada</span>';this.stageLayer.innerHTML=`
      <div class="wmh-bg" aria-hidden="true"></div>
      <div class="wmh-vignette" aria-hidden="true"></div>

      <svg class="wmh-routes" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        ${C}
      </svg>

      <div class="wmh-warn-banner" role="status" aria-live="polite"></div>

      <div class="wmh-top">
        <div class="wmh-company-bar">
          <div class="wmh-company-name">
            <strong>UNI\xC3O DE JUNO</strong>
            <span>Nvl M\xE9dio ${E} \u2022 ${w.length} Her\xF3is</span>
          </div>
          <div class="wmh-gold-pill" title="Ouro acumulado">
            <span>\u{1F4B0}</span>
            <span>${o.gold}</span>
          </div>
          <div class="wmh-top-actions">
            <div class="wmh-admin-wrap">
              <button id="wmAdminBtn" type="button" class="wmh-util-btn" aria-haspopup="menu" aria-expanded="false" title="Ferramentas de Administra\xE7\xE3o">
                <span>\u2699</span>
                <span>Admin \u25BE</span>
                ${A.length>0?'<span class="wmh-custom-dot" aria-hidden="true"></span>':""}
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
                  ${A.length>0?'<span class="wmh-custom-dot" aria-hidden="true"></span>':""}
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

      <div class="wmh-nodes">
        ${T.map(j=>{let N=j.idx===this.selectedIdx,U=j.unlocked?j.rank?`<span class="wmh-pin ${G(j.rank)}" title="Melhor Rank: ${G(j.rank)}">${G(j.rank)}</span>`:j.done?'<span class="wmh-pin done" title="Conclu\xEDda">\u2713</span>':"":'<span class="wmh-pin lock" aria-hidden="true">\u{1F512}</span>',se=N?'<span class="wmh-banner-pin" aria-hidden="true">\u2694</span>':"",le=j.unlocked?`${j.displayName} (${j.region})`:"Conclua a fase anterior para liberar";return`
              <button
                type="button"
                class="wmh-node ${N?"active":""} ${j.done?"done":""} ${j.unlocked?"":"locked"}"
                style="left:${j.x}%;top:${j.y}%"
                data-stage-idx="${j.idx}"
                data-unlocked="${j.unlocked?"1":"0"}"
                title="${G(le)}"
                aria-label="${G(j.displayName)}${j.unlocked?"":" \u2014 Bloqueada: conclua a fase anterior para liberar"}"
              >
                <div class="wmh-node-ring">
                  <img src="${G(j.thumb)}" alt="${G(j.displayName)}" />
                  ${se}
                  ${U}
                </div>
                <div class="wmh-node-label">
                  <span class="wmh-node-roman">${G(j.roman)}</span>
                  <span>${G(j.displayName)}</span>
                </div>
              </button>
            `}).join("")}
      </div>

      <div class="wmh-dock-wrap">
        <nav class="wmh-dock" aria-label="A\xE7\xF5es do Mapa">
          <div class="wmh-dock-left">
            <button
              id="wmSquadBtn"
              type="button"
              class="wmh-dock-btn juno-btn-glass ${P?"attention":""}"
              title="${P?"Pontos de atributo, habilidade ou evolu\xE7\xE3o dispon\xEDveis":"Gerenciar Equipe"}"
            >
              <span>\u2694</span>
              <span>Equipe</span>
              ${P?'<span class="wmh-squad-alert"><span class="wmh-gold-dot" aria-hidden="true"></span><span>\u2726 Pontos</span></span>':""}
            </button>
            <button id="wmBagBtn" type="button" class="wmh-dock-btn juno-btn-glass">
              <span>\u2756</span>
              <span>Ba\xFA</span>
            </button>
          </div>

          <div class="wmh-dock-right">
            <section class="wmh-briefing" aria-label="Briefing da fase selecionada">
              <div class="wmh-brief-head">
                <span class="wmh-brief-chap">${G(B)}</span>
                <div class="wmh-brief-title-row">
                  <h2 class="wmh-brief-title">${G(l)}</h2>
                  ${L}
                </div>
              </div>
              <div class="wmh-brief-meta">
                <span>${S} Inimigos</span>
                ${y?`<span>\u2022 Alvo: <strong>${G(y.name)}</strong> (Nvl ${y.lvl})</span>`:""}
                <span>\u2022 Limite ${s.turnLimit} turnos</span>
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
    `,this.stageLayer.querySelectorAll(".wmh-node").forEach(j=>{let N=Number(j.dataset.stageIdx),U=j.dataset.unlocked==="1";j.addEventListener("mouseenter",()=>{U||this.showLockWarning("\u{1F512} Conclua a fase anterior para liberar")}),j.addEventListener("click",()=>{Number.isFinite(N)&&(this.cb.onSelectStage(N),this.lastEngine&&this.lastStages.length>0&&this.render(this.lastStages,N,this.lastEngine,this.lastCustomFlags,this.lastGraph),U||this.showLockWarning("\u{1F512} Conclua a fase anterior para liberar"))}),j.addEventListener("dblclick",()=>{if(Number.isFinite(N)){if(!U){this.showLockWarning("\u{1F512} Conclua a fase anterior para liberar");return}this.cb.onStartStage(N)}})}),this.stageLayer.querySelector("#wmHelpBtn")?.addEventListener("click",()=>{this.cb.onOpenGuide?.()}),this.stageLayer.querySelector("#wmSquadBtn")?.addEventListener("click",()=>{this.cb.onOpenSquad?this.cb.onOpenSquad():this.cb.onOpenClasses?.()}),this.stageLayer.querySelector("#wmBagBtn")?.addEventListener("click",()=>{this.openBagModal()});let F=this.stageLayer.querySelector("#wmAdminBtn"),J=this.stageLayer.querySelector("#wmAdminDrop");F?.addEventListener("click",j=>{j.stopPropagation();let N=J?.classList.toggle("hidden")===!1;F.setAttribute("aria-expanded",String(N))});let V=()=>{J?.classList.add("hidden"),F?.setAttribute("aria-expanded","false")};this.stageLayer.querySelector("#wmFlowBtn")?.addEventListener("click",()=>{V(),this.cb.onOpenCampaignFlow?.()}),this.stageLayer.querySelector("#wmEditorBtn")?.addEventListener("click",()=>{V(),this.cb.onOpenEditor?.(s.id)}),this.stageLayer.querySelector("#wmCustomBtn")?.addEventListener("click",()=>{V(),this.openCustomModal()}),this.stageLayer.querySelector("#wmOptionsBtn")?.addEventListener("click",()=>{this.openOptionsModal()}),this.stageLayer.querySelector("#wmTitleBtn")?.addEventListener("click",()=>{this.cb.onOpenTitle?.()}),this.stageLayer.querySelector("#wmPrepBattleBtn")?.addEventListener("click",()=>{if(!h){this.showLockWarning("\u{1F512} Conclua a fase anterior para liberar");return}this.cb.onStartStage(this.selectedIdx)}),this.bagDialog?.open&&this.populateBagDialog(this.bagDialog,a),this.customDialog?.open&&this.populateCustomDialog(this.customDialog,A),this.optionsDialog?.open&&this.syncOptionsDialogButtons()}populateBagDialog(e,t){let a=t.save,n=a.ownedEquipment.length===0?'<div class="wmh-empty">Nenhum equipamento no ba\xFA.</div>':`<div class="wmh-inv-grid">${a.ownedEquipment.map(s=>{let l=Ct[s.defId];if(!l)return"";let c=s.rarity,d=yt[c]??"#cbd5e1",p=Jt[c]??"Comum",u=Tn(a,s.instanceId),f=u?t.getHeroClass(u.heroId).shortName:null,h=f?`<span class="wmh-owner-tag">Com: ${G(f)}</span>`:'<span class="wmh-owner-tag free">No Ba\xFA</span>',g=nl(fa(l.id,c));return`
                <div class="wmh-inv-card" style="--rarity-col:${d}">
                  <div class="wmh-inv-ico">${G(l.icon)}</div>
                  <div class="wmh-inv-meta">
                    <div class="wmh-inv-name">${G(l.name)}</div>
                    <div class="wmh-inv-sub">
                      <span>${G(p)} \u2022 ${G(Bd[l.kind]??l.slot)}</span>
                      ${h}
                    </div>
                    <div class="wmh-inv-stats">${G(g.join(" \u2022 ")||l.desc)}</div>
                  </div>
                </div>
              `}).join("")}</div>`,i=Object.entries(a.ownedCards??{}).filter(([s,l])=>l>0&&!!We[s]),o=i.length===0?'<div class="wmh-empty">Nenhuma carta de monstro encontrada ainda.</div>':`<div class="wmh-inv-grid">${i.map(([s,l])=>{let c=We[s],d=yt[c.rarity]??c.accent,p=Mn(a,s),u=nl(c.effects);return`
                <div class="wmh-inv-card" style="--rarity-col:${d}">
                  <div class="wmh-inv-ico">${G(c.icon)}</div>
                  <div class="wmh-inv-meta">
                    <div class="wmh-inv-name">${G(c.name)} <span style="color:#fef08a">\xD7${l}</span></div>
                    <div class="wmh-inv-sub">
                      <span>${G(Jt[c.rarity])} \u2022 ${G(c.subtitle)}</span>
                      <span class="wmh-owner-tag ${p===0?"free":""}">Em uso: ${p}/${l}</span>
                    </div>
                    <div class="wmh-inv-stats">${G(u.join(" \u2022 ")||c.desc)}</div>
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
          <h2 class="wmh-sec-title">Cartas T\xE1ticas (${i.reduce((s,[,l])=>s+l,0)} unid.)</h2>
          ${o}
        </div>

        <div class="wmh-dlg-foot">
          <span style="font-size:11.5px;color:#fde68a;font-weight:700">\u{1F4B0} Ouro: ${a.gold}</span>
          <button type="button" class="wmh-dlg-btn primary" data-close>Fechar</button>
        </div>
      </div>
    `,e.querySelector(".wmh-dlg-close")?.addEventListener("click",()=>e.close()),e.querySelector("[data-close]")?.addEventListener("click",()=>e.close())}populateCustomDialog(e,t){let a=t.length===0?`<div class="wmh-empty">
             Nenhuma fase customizada encontrada.<br/>
             Crie arenas no Editor de Fases ou importe um JSON na Capa!
           </div>`:`<div style="display:flex;flex-direction:column;gap:8px">${t.map(({st:n,idx:i})=>{let o=n.spawns.filter(s=>s.team==="enemy").length;return`
                <div class="wmh-custom-row">
                  <div>
                    <strong>${G(pt(n.name))}</strong>
                    <span>${G(n.subtitle)} \u2022 ${n.gridSize}\xD7${n.gridSize} \u2022 ${o} inimigos</span>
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
    `,e.querySelector(".wmh-dlg-close")?.addEventListener("click",()=>e.close()),e.querySelector("[data-close]")?.addEventListener("click",()=>e.close()),e.querySelector("[data-open-flow]")?.addEventListener("click",()=>{e.close(),this.cb.onOpenCampaignFlow?.()}),e.querySelector("[data-open-editor]")?.addEventListener("click",()=>{e.close(),this.cb.onOpenEditor?.()}),e.querySelectorAll("[data-play-custom]").forEach(n=>{n.addEventListener("click",()=>{let i=Number(n.dataset.playCustom);e.close(),Number.isFinite(i)&&this.cb.onStartStage(i)})})}buildOptionsDialog(){let e=document.createElement("dialog");return e.className="wmh-dialog narrow",e.setAttribute("aria-labelledby","wmhOptTitle"),e.innerHTML=`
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
          <div class="wmh-opt-row">
            <div><strong>? Guia T\xE1tico &amp; Atalhos</strong><span>Regras e teclas de combate</span></div>
            <button id="wmhOptGuide" type="button" class="wmh-dlg-btn">Abrir Guia</button>
          </div>
        </div>

        <div class="wmh-dlg-foot" style="justify-content:flex-end">
          <button type="button" class="wmh-dlg-btn primary" data-close>Fechar</button>
        </div>
      </div>
    `,e.querySelector(".wmh-dlg-close")?.addEventListener("click",()=>e.close()),e.querySelector("[data-close]")?.addEventListener("click",()=>e.close()),e.querySelector("#wmhOptMusic")?.addEventListener("click",()=>{this.optionsState.musicMuted=!this.optionsState.musicMuted,this.syncOptionsDialogButtons(),this.cb.onToggleMusic?.()}),e.querySelector("#wmhOptSfx")?.addEventListener("click",()=>{this.optionsState.muted=!this.optionsState.muted,this.syncOptionsDialogButtons(),this.cb.onToggleMute?.()}),e.querySelector("#wmhOptSpeed")?.addEventListener("click",()=>{this.optionsState.fastMode=!this.optionsState.fastMode,this.syncOptionsDialogButtons(),this.cb.onToggleSpeed?.()}),e.querySelector("#wmhOptGuide")?.addEventListener("click",()=>{e.close(),this.cb.onOpenGuide?.()}),Ya(e),e}syncOptionsDialogButtons(){if(!this.optionsDialog)return;let e=this.optionsDialog.querySelector("#wmhOptMusic"),t=this.optionsDialog.querySelector("#wmhOptSfx"),a=this.optionsDialog.querySelector("#wmhOptSpeed");if(e){let n=!this.optionsState.musicMuted;e.textContent=n?"\u266B Ligada":"\u{1F507} Desligada",e.classList.toggle("on",n),e.setAttribute("aria-pressed",String(n))}if(t){let n=!this.optionsState.muted;t.textContent=n?"\u{1F50A} Ligado":"\u{1F507} Mudo",t.classList.toggle("on",n),t.setAttribute("aria-pressed",String(n))}if(a){let n=this.optionsState.fastMode;a.textContent=n?"2\xD7 R\xE1pido":"1\xD7 Normal",a.classList.toggle("on",n),a.setAttribute("aria-pressed",String(n))}}};var il="juno-squad-css",Dn="squadScreenOverlay",jd=[{id:"all",label:"Todos"},{id:"vanguard",label:"Vanguarda"},{id:"ranged",label:"Atirador"},{id:"support",label:"Suporte"}],Hd=[{id:"guardian",label:"\u{1F6E1} Guardi\xE3o"},{id:"tactical",label:"\u{1F3AF} T\xE1tico"},{id:"aggressive",label:"\u2694 Agressivo"},{id:"support",label:"\u271A Suporte"}],Dd=[{slot:"mainHand",label:"M\xE3o 1"},{slot:"offHand",label:"M\xE3o 2"},{slot:"armor",label:"Armadura"}];function $d(r,e){return r==="swordsman"||r==="knight"||r==="templar"||r==="monk"||r==="thief"||r==="assassin"||r==="corsair"?"vanguard":r==="archer_novice"||r==="hunter"||r==="druid"?"ranged":r==="acolyte"||r==="priestess"||r==="mage"||r==="wizard"||r==="alchemist"?"support":e.rangedAtk>=e.atk&&e.rangedAtk>=e.matk?"ranged":e.matk>e.atk?"support":"vanguard"}function qd(r,e){return r==="archer_novice"||r==="hunter"?{label:"DIST",value:e.rangedAtk}:r==="acolyte"||r==="priestess"||r==="druid"||r==="mage"||r==="wizard"||r==="alchemist"?{label:"MATK",value:e.matk}:{label:"ATK",value:e.atk}}var _d=new Set(["de","da","do","das","dos","e"]);function Od(r){let e=r.trim();if(e.length<=16)return e;let t=e.split(/\s+/).filter(a=>!_d.has(a.toLowerCase()));if(t.length>=2){let a=`${t[0]} ${t[1]}`;if(a.length<=17)return a}return`${e.slice(0,15)}\u2026`}var Nd=`
/* \u2500\u2500 Cr\xF4nicas de Juno: Squad Screen (Unicorn Overlord / FE inspired) \u2500\u2500\u2500 */
#${Dn} {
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
#${Dn}.hidden {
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
  #${Dn} { padding: 12px; }
  .jsq-grid { grid-template-columns: 1fr; }
}
`,ji=class{constructor(e){k(this,"cb");k(this,"overlay");k(this,"visible",!1);k(this,"filter","all");k(this,"engineRef",null);k(this,"keyBound",!1);k(this,"onWindowKeyDown",e=>{if(!this.visible||document.querySelector(".jc-help-backdrop, dialog[open]"))return;let t=document.getElementById("junoCharacterSheetOverlay");t&&!t.classList.contains("hidden")||e.key==="Escape"&&(e.preventDefault(),e.stopPropagation(),this.cb.onBackToMap())});this.cb=e,this.ensureStyles(),this.overlay=this.createOverlay(),document.body.appendChild(this.overlay)}ensureStyles(){if(ct(),document.getElementById(il))return;let e=document.createElement("style");e.id=il,e.textContent=Nd,document.head.appendChild(e)}createOverlay(){let e=document.getElementById(Dn);e&&e.remove();let t=document.createElement("div");return t.id=Dn,t.className="hidden",t}bindKeys(e){e&&!this.keyBound?(window.addEventListener("keydown",this.onWindowKeyDown,!0),this.keyBound=!0):!e&&this.keyBound&&(window.removeEventListener("keydown",this.onWindowKeyDown,!0),this.keyBound=!1)}show(e){this.engineRef=e,this.visible=!0,this.overlay.classList.remove("hidden"),this.bindKeys(!0),this.render(e)}hide(){this.visible=!1,this.overlay.classList.add("hidden"),this.bindKeys(!1)}isVisible(){return this.visible}render(e){let t=e.save,n=Object.keys(t.heroes).map(d=>{let p=t.heroes[d],u=e.getHeroClass(d),f=e.state.stage.spawns.find(m=>m.id===d),h=It(d,p,f,t.ownedEquipment),g=$d(u.id,h);return{hid:d,prog:p,cls:u,derived:h,category:g}}),i=n.length>4;!i&&this.filter!=="all"&&(this.filter="all");let o={all:n.length,vanguard:n.filter(d=>d.category==="vanguard").length,ranged:n.filter(d=>d.category==="ranged").length,support:n.filter(d=>d.category==="support").length},s=this.filter==="all"?n:n.filter(d=>d.category===this.filter),l=s.length===0?'<div class="jsq-empty">Nenhum personagem corresponde a este filtro no momento.</div>':`<div class="jsq-grid">${s.map(({hid:d,prog:p,cls:u,derived:f})=>{let h=cn(p.level),g=Math.min(100,Math.round(p.xp/h*100)),m=e.canEvolve(d),S=(p.statPoints??0)>0||(p.skillPoints??0)>0,y=qd(u.id,f),w=p.aiRole??ga[d]??"tactical",E=Dd.map(({slot:C,label:q})=>{let B=st(p.equipped?.[C],t.ownedEquipment);if(!B)return null;let L=B.rarity,F=yt[L]??"#e2e8f0",J=Jt[L]??"Comum";return{icon:B.def.icon,shortName:Od(B.def.name),title:`${q}: ${B.def.name} (${J})`,color:F}}).filter(C=>C!==null),P=E.length===0?'<span class="jsq-gear-empty" title="Nenhum equipamento equipado">Sem equip.</span>':E.map((C,q)=>{let B=q===0||E.length<=2?`${G(C.icon)} ${G(C.shortName)}`:G(C.icon);return`<span class="jsq-gear-chip" style="--gear-col:${C.color}" title="${G(C.title)}">${B}</span>`}).join('<span class="jsq-gear-sep" aria-hidden="true">\u2022</span>'),R=[0,1,2].filter(C=>{let q=p.equippedCards?.[C]??null;return!!(q&&We[q])}).length,T=(p.equippedSkills??[]).filter(C=>!!ke[C]&&!ke[C].isUltimate&&(p.skills[C]??0)>=1).length,v=m?'<span class="jsq-pending evo">\u2726 Evoluir!</span>':S?'<span class="jsq-pending points">\u2726 Pontos dispon\xEDveis</span>':'<span class="jsq-pending ready">Pronto para combate</span>',A=Hd.map(C=>`<option value="${C.id}" ${w===C.id?"selected":""}>${G(C.label)}</option>`).join("");return`
                <article class="jsq-card ${m?"evo-ready":""}" style="--cls-accent:${G(u.accent)}">
                  <button type="button" class="jsq-card-main" data-hero-id="${G(d)}" aria-label="Abrir ficha de ${G(u.name)}">
                    <div class="jsq-card-top">
                      <div class="jsq-portrait-frame">
                        <img class="jsq-portrait" src="${G(St[u.portrait])}" alt="${G(u.name)}" />
                      </div>
                      <div class="jsq-identity">
                        <div class="jsq-name-row">
                          <span class="jsq-name">${G(u.emblem)} ${G(u.name)}</span>
                        </div>
                        <div class="jsq-subline">
                          <span>${G(u.role)}</span>
                          <span class="jsq-lvl-text">Tier ${u.tier} \u2022 Nvl ${p.level}</span>
                        </div>
                        <div class="jsq-xp-row">
                          <div class="jsq-xp-track"><div class="jsq-xp-fill" style="width:${g}%"></div></div>
                          <span>${p.xp}/${h} XP</span>
                        </div>
                      </div>
                    </div>

                    <div class="jsq-pending-row">${v}</div>

                    <div class="jsq-card-lower">
                      <div class="jsq-stats-bar">
                        <div class="jsq-stat-item">
                          <span class="jsq-stat-lbl">HP</span>
                          <span class="jsq-stat-val">${f.maxHp}</span>
                        </div>
                        <div class="jsq-stat-item">
                          <span class="jsq-stat-lbl">${G(y.label)}</span>
                          <span class="jsq-stat-val">${y.value}</span>
                        </div>
                        <div class="jsq-stat-item">
                          <span class="jsq-stat-lbl">DEF</span>
                          <span class="jsq-stat-val">${f.def}</span>
                        </div>
                        <div class="jsq-stat-item">
                          <span class="jsq-stat-lbl">VEL</span>
                          <span class="jsq-stat-val">${f.spd}</span>
                        </div>
                      </div>

                      <div class="jsq-loadout-line">
                        <div class="jsq-gear-summary">${P}</div>
                        <div class="jsq-loadout-meta">
                          <span class="jsq-meta-cards" title="Cartas equipadas (${R}/3)">\u{1F0CF} ${R}/3</span>
                          <span class="jsq-meta-sep" aria-hidden="true">\u2022</span>
                          <span class="jsq-meta-skills" title="Skills ativas equipadas">Skills ${T}/${Ze}</span>
                        </div>
                      </div>
                    </div>
                  </button>

                  <div class="jsq-card-footer">
                    <label class="jsq-ai-wrap">
                      <span>IA:</span>
                      <select
                        class="jsq-ai-select"
                        data-ai-hero="${G(d)}"
                        aria-label="Papel de IA para ${G(u.name)}"
                      >
                        ${A}
                      </select>
                    </label>
                    <span class="jsq-open-hint">Abrir Ficha \u2192</span>
                  </div>
                </article>
              `}).join("")}</div>`,c=i?`<div class="jsq-filters" role="group" aria-label="Filtrar her\xF3is por fun\xE7\xE3o">
           ${jd.map(d=>`
               <button
                 type="button"
                 class="jsq-filter-btn ${this.filter===d.id?"active":""}"
                 data-filter="${d.id}"
                 aria-pressed="${this.filter===d.id?"true":"false"}"
               >
                 ${G(d.label)} (${o[d.id]})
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
            ${c}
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
    `,this.overlay.querySelector("#jsqBackBtn")?.addEventListener("click",()=>{this.cb.onBackToMap()}),this.overlay.querySelectorAll("[data-filter]").forEach(d=>{d.addEventListener("click",()=>{let p=d.dataset.filter;p&&this.filter!==p&&(this.filter=p,this.engineRef&&this.render(this.engineRef))})}),this.overlay.querySelectorAll(".jsq-card-main").forEach(d=>{d.addEventListener("click",()=>{let p=d.dataset.heroId;p&&this.cb.onSelectHero(p)})}),this.overlay.querySelectorAll(".jsq-ai-select").forEach(d=>{d.addEventListener("click",p=>p.stopPropagation()),d.addEventListener("pointerdown",p=>p.stopPropagation()),d.addEventListener("change",p=>{p.stopPropagation();let u=d.dataset.aiHero,f=d.value;u&&f&&this.cb.onSetHeroAIRole(u,f)})})}};var sl="juno-skill-preview-css",Ee=7,ge={x:3,y:3},na={x:6,y:3},Ge={x:3,y:5},ol=[{x:1,y:3},{x:2,y:3}],Fd=`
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
    min-block-size: 36px;
    padding: 6px 12px;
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
`;function Vd(){if(typeof document>"u"||document.getElementById(sl))return;let r=document.createElement("style");r.id=sl,r.textContent=Fd,document.head.appendChild(r)}function zt(r,e){return`${r},${e}`}function rl(r){switch(r.aoe){case"cross":return"Cruz (5)";case"cross2":return"Cruz++ (13)";case"global":return"Global";default:return r.selfCastOnly?"Pr\xF3prio":"1 Tile"}}function ll(r){return r.isPassive?"Passiva":r.selfCastOnly||r.minRange===0&&r.maxRange===0?"Pr\xF3prio":r.minRange===r.maxRange?`${r.minRange}`:`${r.minRange}\u2013${r.maxRange}`}var dl=new Map,hn=null;function As(r,e){if(typeof Image>"u")return null;let t=dl.get(r);return t||(t=new Image,t.src=Wa[r]??Wa.knight,dl.set(r,t)),t.complete||t.addEventListener("load",e,{once:!0}),t}function zd(r){return typeof Image>"u"?null:(hn||(hn=new Image,hn.src="./assets/props/pillar.png"),hn.complete||hn.addEventListener("load",r,{once:!0}),hn)}var Hi=class{constructor(e){k(this,"container");k(this,"rootEl");k(this,"headerTitleEl");k(this,"headerIconEl");k(this,"headerBadgesEl");k(this,"canvasWrapEl");k(this,"canvas");k(this,"ctx");k(this,"levelBtns",[]);k(this,"simBtn");k(this,"metricsEl");k(this,"summaryEl");k(this,"hintEl");k(this,"legRangeDotEl");k(this,"legRangeLblEl");k(this,"legAoeDotEl");k(this,"legAoeLblEl");k(this,"skill",null);k(this,"level",1);k(this,"heroSpriteId","knight");k(this,"resolved",null);k(this,"dummyCoord",{x:5,y:3});k(this,"simState",null);k(this,"validTiles",[]);k(this,"validSet",new Set);k(this,"hoverTile",null);k(this,"hoverBlockedLoS",!1);k(this,"hoverOutOfRange",!1);k(this,"width",340);k(this,"height",212);k(this,"dpr",1);k(this,"cam",{zoom:1,panX:0,panY:16,rotation:0,tileW:40,tileH:20,elevH:11});k(this,"rafId",null);k(this,"lastTs",0);k(this,"simTime",0);k(this,"pulseRemaining",0);k(this,"pulseDuration",.95);k(this,"sparks",[]);k(this,"resizeObserver",null);k(this,"onWindowResize",()=>this.resizeCanvas());k(this,"onAssetReady",()=>{this.destroyed||this.drawFrame()});k(this,"destroyed",!1);k(this,"heroImg",null);k(this,"harpyImg",null);k(this,"pillarImg",null);k(this,"handlePointerMove",e=>{let t=this.canvas.getBoundingClientRect(),a=e.clientX-t.left,n=e.clientY-t.top,i=Bn(a,n,Ee,this.cam,this.width,this.height,(c,d)=>this.getSimElev(c,d)),o=this.hoverTile;if(!o&&!i||o&&i&&o.x===i.x&&o.y===i.y)return;if(!i){this.hoverTile=null,this.hoverBlockedLoS=!1,this.hoverOutOfRange=!1,this.updateHoverHint(),this.drawFrame();return}this.hoverTile=i;let l=this.validSet.has(zt(i.x,i.y));if(this.hoverBlockedLoS=!1,this.hoverOutOfRange=!1,!l&&this.resolved&&this.simState){let c=Ue(ge.x,ge.y,i.x,i.y);if(c>=this.resolved.minRange&&c<=this.resolved.maxRange&&(this.resolved.requiresLoS||this.resolved.requiresLine)){if(this.resolved.requiresLoS&&!ls(this.simState,ge,i))this.hoverBlockedLoS=!0;else if(this.resolved.requiresLine&&(i.x===ge.x||i.y===ge.y)){let p=Math.min(ge.x,i.x),u=Math.max(ge.x,i.x),f=Math.min(ge.y,i.y),h=Math.max(ge.y,i.y),g=i.y===ge.y&&Ge.y===ge.y&&Ge.x>p&&Ge.x<u||i.x===ge.x&&Ge.x===ge.x&&Ge.y>f&&Ge.y<h;this.hoverBlockedLoS=g}}this.hoverBlockedLoS||(this.hoverOutOfRange=!0)}this.updateHoverHint(),this.drawFrame()});k(this,"handlePointerLeave",()=>{this.hoverTile===null&&!this.hoverBlockedLoS&&!this.hoverOutOfRange||(this.hoverTile=null,this.hoverBlockedLoS=!1,this.hoverOutOfRange=!1,this.updateHoverHint(),this.drawFrame())});k(this,"handleCanvasClick",e=>{let t=this.canvas.getBoundingClientRect(),a=e.clientX-t.left,n=e.clientY-t.top,i=Bn(a,n,Ee,this.cam,this.width,this.height,(o,s)=>this.getSimElev(o,s));i&&this.validSet.has(zt(i.x,i.y))&&(this.hoverTile=i,this.updateHoverHint(),this.playPulse())});this.container=e,Vd(),this.buildDom(),this.heroImg=As(this.heroSpriteId,this.onAssetReady),this.harpyImg=As("harpy-wind",this.onAssetReady),this.pillarImg=zd(this.onAssetReady),this.bindEvents(),this.resizeCanvas()}buildDom(){this.container.innerHTML="";let e=document.createElement("div");e.className="jsp-root",e.innerHTML=`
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
        <div class="jsp-hover-hint">Passe o mouse nos tiles do 7\xD77 para testar alcance, AoE, Pilar e Abismo.</div>
      </div>
    `,this.container.appendChild(e),this.rootEl=e,this.headerIconEl=e.querySelector(".jsp-icon"),this.headerTitleEl=e.querySelector(".jsp-title"),this.headerBadgesEl=e.querySelector(".jsp-badges"),this.canvasWrapEl=e.querySelector(".jsp-canvas-wrap"),this.canvas=e.querySelector(".jsp-canvas");let t=this.canvas.getContext("2d");if(!t)throw new Error("Canvas 2D unavailable");this.ctx=t,this.levelBtns=Array.from(e.querySelectorAll("[data-level]")),this.simBtn=e.querySelector(".jsp-sim-btn"),this.metricsEl=e.querySelector(".jsp-metrics"),this.summaryEl=e.querySelector(".jsp-summary-text"),this.hintEl=e.querySelector(".jsp-hover-hint"),this.legRangeDotEl=e.querySelector(".jsp-dot.range"),this.legRangeLblEl=e.querySelector(".jsp-leg-range"),this.legAoeDotEl=e.querySelector(".jsp-dot.aoe"),this.legAoeLblEl=e.querySelector(".jsp-leg-aoe")}bindEvents(){this.levelBtns.forEach(t=>{t.addEventListener("click",()=>{let a=Number(t.dataset.level);(a===1||a===2||a===3)&&this.setLevel(a)})});let e=this.rootEl.querySelector('[role="toolbar"]');if(e&&!("focusGroup"in HTMLElement.prototype)){let t=[...this.levelBtns,this.simBtn];t.forEach((a,n)=>{a.tabIndex=n===0?0:-1}),e.addEventListener("focusin",a=>{let n=a.target;t.includes(n)&&t.forEach(i=>{i.tabIndex=i===n?0:-1})}),e.addEventListener("keydown",a=>{let n=t.indexOf(document.activeElement);if(n<0)return;let i=getComputedStyle(e).direction==="rtl",o=-1;a.key==="ArrowRight"?o=(n+(i?-1:1)+t.length)%t.length:a.key==="ArrowLeft"?o=(n+(i?1:-1)+t.length)%t.length:a.key==="Home"?o=0:a.key==="End"&&(o=t.length-1),o>=0&&(a.preventDefault(),t[o].focus())})}this.simBtn.addEventListener("click",()=>{this.playPulse()}),this.canvas.addEventListener("pointermove",this.handlePointerMove),this.canvas.addEventListener("pointerleave",this.handlePointerLeave),this.canvas.addEventListener("click",this.handleCanvasClick),typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(()=>this.resizeCanvas()),this.resizeObserver.observe(this.canvasWrapEl)),window.addEventListener("resize",this.onWindowResize)}resizeCanvas(){if(this.destroyed)return;let e=this.canvasWrapEl.getBoundingClientRect(),t=Math.max(220,Math.floor(e.width||340)),a=Math.max(150,Math.floor(e.height||212));this.dpr=Math.min(2,window.devicePixelRatio||1),this.width=t,this.height=a,this.canvas.width=Math.floor(t*this.dpr),this.canvas.height=Math.floor(a*this.dpr),this.ctx.setTransform(this.dpr,0,0,this.dpr,0,0);let n=t/(Ee*1.15),i=a*.88/(Ee*.65);this.cam.tileW=Math.max(24,Math.min(54,Math.floor(Math.min(n,i)))),this.cam.tileH=Math.floor(this.cam.tileW/2),this.cam.elevH=Math.max(6,Math.floor(this.cam.tileH*.56)),this.cam.panX=0,this.cam.panY=Math.round(a*.04),this.drawFrame()}setSkill(e,t=1,a){if(this.destroyed)return;this.skill=e;let n=Math.max(1,Math.min(3,Math.floor(t||1)));this.level=n,a&&a!==this.heroSpriteId&&(this.heroSpriteId=a,this.heroImg=As(a,this.onAssetReady)),this.hoverTile=null,this.hoverBlockedLoS=!1,this.hoverOutOfRange=!1,this.pulseRemaining=0,this.sparks=[],this.stopLoop(),this.rebuildSimulation(),this.syncUi(),this.drawFrame()}setLevel(e){this.level!==e&&(this.level=e,this.rebuildSimulation(),this.syncUi(),this.playPulse())}playPulse(){if(this.destroyed)return;this.pulseRemaining=this.pulseDuration,this.sparks=[];let e=this.getActivePreviewTarget();if(this.resolved){let t=this.getPreviewAffectedTiles(e),a=this.isSupportSkill(this.resolved)?"#6ee7b7":this.resolved.color||"#fb923c";for(let n of t){let i=Math.max(0,this.getSimElev(n.x,n.y)),o=Xe(n.x,n.y,i,Ee,this.cam,this.width,this.height);for(let s=0;s<4;s++){let l=Math.PI*2*s/4+Math.random()*.9,c=22+Math.random()*44;this.sparks.push({x:o.sx,y:o.sy-4,vx:Math.cos(l)*c,vy:Math.sin(l)*c*.65-18,life:.55+Math.random()*.25,max:.75,color:a,size:2+Math.random()*1.6})}}}this.drawFrame(),this.ensureLoop()}destroy(){this.destroyed||(this.destroyed=!0,this.stopLoop(),this.heroImg?.removeEventListener("load",this.onAssetReady),this.harpyImg?.removeEventListener("load",this.onAssetReady),this.pillarImg?.removeEventListener("load",this.onAssetReady),this.resizeObserver&&(this.resizeObserver.disconnect(),this.resizeObserver=null),window.removeEventListener("resize",this.onWindowResize),this.canvas.removeEventListener("pointermove",this.handlePointerMove),this.canvas.removeEventListener("pointerleave",this.handlePointerLeave),this.canvas.removeEventListener("click",this.handleCanvasClick),this.container.innerHTML="")}getSimElev(e,t){return e<0||t<0||e>=Ee||t>=Ee||e===na.x&&t===na.y?-1:ol.some(a=>a.x===e&&a.y===t)?2:0}isSupportSkill(e){return e.kind==="heal"||e.kind==="buff"||e.kind==="transform"||e.isPassive}rebuildSimulation(){if(!this.skill)return;this.resolved=Xn(this.skill,this.level);let e=this.skill.levels[0];this.dummyCoord=e.maxRange<=1?{x:4,y:3}:{x:5,y:3};let t=[];for(let o=0;o<Ee;o++){let s=[];for(let l=0;l<Ee;l++)s.push(this.getSimElev(l,o));t.push(s)}let a={id:"skill-preview-7x7",number:0,name:"Simula\xE7\xE3o 7\xD77",subtitle:"Preview T\xE1tico",theme:"morning",turnLimit:10,gridSize:Ee,elevMap:t,waterTiles:[],stairs:[],bridges:[],walls:[],vines:[],waterfallEdges:[],props:{[zt(Ge.x,Ge.y)]:"pillar"},spawns:[]},n=this.makeSimUnit("sim-hero","Her\xF3i de Juno","hero",this.heroSpriteId,ge,"E",!1),i=this.makeSimUnit("sim-dummy","Harpia Alvo","enemy","harpy-wind",this.dummyCoord,"W",!0);this.simState={stage:a,gridSize:Ee,elevMap:t,props:{...a.props},units:[n,i],turnOrder:[n.id,i.id],activeIdx:0,turnNumber:1,fallKills:0,collisionDamageTotal:0,barrelExplosions:0,fury:100,ultimatesUsed:0,backstabsCount:0,xpEarnedThisBattle:{},levelsGainedThisBattle:{},undoStack:[],pendingLoot:{gold:0,equipment:[],cards:[]},ended:!1,winner:null},this.resolved.isPassive?this.validTiles=[{x:ge.x,y:ge.y}]:this.validTiles=ma(this.simState,n,this.resolved),this.validSet=new Set(this.validTiles.map(o=>zt(o.x,o.y)))}makeSimUnit(e,t,a,n,i,o,s){return{id:e,name:t,lvl:1,xp:0,team:a,role:a==="hero"?"Simula\xE7\xE3o":"Alvo",emblem:a==="hero"?"\u{1F6E1}":"\u{1FAB6}",emblemBg:a==="hero"?"#0369a1":"#7e22ce",sprite:n,x:i.x,y:i.y,facing:o,hp:100,maxHp:100,pa:3,maxPa:3,pm:4,maxPm:4,spd:14,jump:2,flying:s,skills:[],equippedPassives:[],skillLevels:{},atk:16,matk:16,rangedAtk:16,def:8,mdef:8,alive:!0,falling:!1,statuses:{burn:0,vulnerable:0,shield:0,bonusPm:0}}}getDefaultPreviewTarget(){if(!this.resolved)return this.dummyCoord;if(this.resolved.isPassive||this.resolved.selfCastOnly||(this.resolved.kind==="heal"||this.resolved.kind==="buff")&&this.validSet.has(zt(ge.x,ge.y)))return ge;if((this.resolved.kind==="leap"||this.resolved.kind==="summon")&&this.validSet.has(zt(2,3)))return{x:2,y:3};if(this.validSet.has(zt(this.dummyCoord.x,this.dummyCoord.y)))return this.dummyCoord;if(this.validTiles.length>0){let e=this.validTiles[0],t=Ue(e.x,e.y,this.dummyCoord.x,this.dummyCoord.y);for(let a of this.validTiles){let n=Ue(a.x,a.y,this.dummyCoord.x,this.dummyCoord.y);n<t&&(e=a,t=n)}return{x:e.x,y:e.y}}return ge}getActivePreviewTarget(){return this.hoverTile&&this.validSet.has(zt(this.hoverTile.x,this.hoverTile.y))?this.hoverTile:this.getDefaultPreviewTarget()}getPreviewAffectedTiles(e){if(!this.resolved||!this.simState)return[];if(this.resolved.isPassive&&this.skill){let t=this.skill.levels[this.level-1];if(!this.skill.selfCastOnly&&(t.auraHeal||t.auraShield)){let a=[];for(let n=0;n<Ee;n++)for(let i=0;i<Ee;i++)this.getSimElev(i,n)>=0&&Ue(ge.x,ge.y,i,n)<=2&&a.push({x:i,y:n});return a}return[{x:ge.x,y:ge.y}]}return kn(this.simState,this.resolved,e)}computePreviewKnockbacks(e,t){if(!this.resolved||!this.simState||this.resolved.isPassive)return[];let a=this.simState.units[0],n=ua(a,this.resolved),i=this.resolved.pull??0;if(n<=0&&i<=0)return[];let o=this.resolved.kind==="dash"?{x:e.x-$t(ge.x,ge.y,e.x,e.y).x,y:e.y-$t(ge.x,ge.y,e.x,e.y).y}:{x:ge.x,y:ge.y},s=[],l=this.simState.units[1],c=t.some(p=>p.x===l.x&&p.y===l.y),d=this.resolved.aoe==="global"&&Ue(ge.x,ge.y,l.x,l.y)<=2;if(c||d)n>0?s.push(qt(this.simState,o,l,n,a)):i>0&&s.push(qt(this.simState,o,l,i,a,!0));else if(!this.isSupportSkill(this.resolved)&&this.resolved.kind!=="leap"&&!(e.x===ge.x&&e.y===ge.y)&&!(e.x===Ge.x&&e.y===Ge.y)){let p=this.makeSimUnit("sim-phantom","Alvo Simulado","enemy","harpy-wind",e,"W",!0);s.push(qt(this.simState,o,p,n,a))}return s}syncUi(){let e=this.resolved,t=this.skill;if(!e||!t)return;this.headerIconEl.textContent=e.icon,this.headerTitleEl.textContent=e.name,this.headerIconEl.style.borderColor=e.color;let a=[];e.isPassive?a.push('<span class="jsp-badge passive">Passiva</span>'):e.isUltimate?a.push('<span class="jsp-badge ult">Suprema</span>'):a.push(`<span class="jsp-badge cost">${e.pa} PA</span>`),e.kind==="leap"?a.push('<span class="jsp-badge">Salto (\u0394\u22642)</span>'):e.requiresLine?a.push('<span class="jsp-badge">Linha Reta</span>'):e.arcShot?a.push('<span class="jsp-badge">Tiro em Arco</span>'):e.requiresLoS&&a.push('<span class="jsp-badge">Requer LoS</span>'),this.headerBadgesEl.innerHTML=a.join(""),this.levelBtns.forEach(o=>{let s=Number(o.dataset.level),l=!!(e.isUltimate&&s>1);o.disabled=l,o.setAttribute("aria-pressed",s===this.level?"true":"false")});let n=this.isSupportSkill(e);this.legRangeDotEl.className=`jsp-dot ${n?"heal":"range"}`,this.legRangeLblEl.textContent=n?"Alcance / Aura":"Alcance",this.legAoeDotEl.className=`jsp-dot ${n?"heal":"aoe"}`,this.legAoeLblEl.textContent=n?"Cura / Buff":"Impacto / AoE";let i=[];if(e.isPassive){let o=t.levels[this.level-1],s=!t.selfCastOnly&&!!(o?.auraHeal||o?.auraShield);i.push(`<span class="jsp-metric">Efeito: <strong>${s?"Aura (2 tiles)":"Pessoal"}</strong></span>`)}else e.selfCastOnly?(i.push('<span class="jsp-metric">Alvo: <strong>Pr\xF3prio</strong></span>'),e.aoe&&e.aoe!=="single"&&i.push(`<span class="jsp-metric">AoE: <strong>${rl(e)}</strong></span>`)):(i.push(`<span class="jsp-metric">Alcance: <strong>${ll(e)}</strong></span>`),i.push(`<span class="jsp-metric">AoE: <strong>${rl(e)}</strong></span>`));e.kb&&e.kb>0&&!e.summary.includes("KB")&&i.push(`<span class="jsp-metric">Empurr\xE3o: <strong>KB ${e.kb}</strong></span>`),e.pull&&e.pull>0&&!e.summary.includes("Pux")&&i.push(`<span class="jsp-metric">Pux\xE3o: <strong>${e.pull} tile${e.pull>1?"s":""}</strong></span>`),this.metricsEl.innerHTML=i.join(""),this.metricsEl.style.display=i.length>0?"":"none",this.summaryEl.textContent=`Nvl ${this.level}: ${e.summary}`,this.updateHoverHint()}updateHoverHint(){if(!this.resolved)return;if(this.hoverBlockedLoS&&this.hoverTile){this.hintEl.textContent=`\u{1F9F1} (${this.hoverTile.x},${this.hoverTile.y}) bloqueado pelo Pilar de Pedra (${Ge.x},${Ge.y}).`;return}if(this.hoverTile&&this.hoverTile.x===Ge.x&&this.hoverTile.y===Ge.y){this.hintEl.textContent=`\u{1F9F1} Pilar de Pedra (${Ge.x},${Ge.y}) \u2014 bloqueia LoS e causa COLIS\xC3O!`;return}if(this.hoverOutOfRange&&this.hoverTile){this.hintEl.textContent=`\u2715 (${this.hoverTile.x},${this.hoverTile.y}) fora do alcance v\xE1lido (${ll(this.resolved)}).`;return}let e=this.getActivePreviewTarget(),t=this.getPreviewAffectedTiles(e),a=this.computePreviewKnockbacks(e,t),n=a.find(s=>s.outcome==="ringout"),i=a.find(s=>s.outcome==="collision-prop"||s.outcome==="collision-unit"),o=ol.some(s=>s.x===e.x&&s.y===e.y);n?this.hintEl.textContent=`\u{1F480} RING-OUT! Empurra at\xE9 o Abismo (${na.x},${na.y}) \u2014 queda fatal imediata!`:i?this.hintEl.textContent=`\u{1F4A5} COLIS\xC3O! Alvo bate contra o obst\xE1culo em (${i.to.x},${i.to.y}) e sofre dano extra!`:o&&this.hoverTile?this.hintEl.textContent=`\u25B2 Degrau Elevado (${e.x},${e.y}) \u2022 Elev +2 garante b\xF4nus de terreno alto!`:this.hoverTile?this.hintEl.textContent=`Alvo em (${e.x},${e.y}) \u2022 Clique no tile ou em "\u25B6 Simular" para animar o impacto.`:this.resolved&&!this.resolved.kb&&this.resolved.maxRange<=1?this.hintEl.textContent=`Alvo adjacente em (${e.x},${e.y}) \u2022 Clique em "\u25B6 Simular" para animar o golpe.`:this.hintEl.textContent=`Alvo padr\xE3o: (${e.x},${e.y}) \u2022 Passe o mouse em (${Ge.x},${Ge.y-1}) ou (${na.x-1},${na.y}) para testar Colis\xE3o/Abismo.`}hasActiveEffects(){return this.pulseRemaining>0||this.sparks.length>0}stopLoop(){this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.lastTs=0}ensureLoop(){if(this.destroyed||this.rafId!==null||!this.hasActiveEffects())return;this.lastTs=0;let e=t=>{if(this.destroyed){this.rafId=null;return}let a=this.lastTs?Math.min(.05,(t-this.lastTs)/1e3):.016;this.lastTs=t,this.simTime+=a,this.pulseRemaining>0&&(this.pulseRemaining=Math.max(0,this.pulseRemaining-a));for(let n=this.sparks.length-1;n>=0;n--){let i=this.sparks[n];i.life-=a,i.x+=i.vx*a,i.y+=i.vy*a,i.vy+=68*a,i.life<=0&&this.sparks.splice(n,1)}this.width>0&&this.height>0&&this.canvas.offsetParent!==null&&this.drawFrame(),this.hasActiveEffects()?this.rafId=requestAnimationFrame(e):(this.rafId=null,this.lastTs=0)};this.rafId=requestAnimationFrame(e)}drawDiamond(e,t,a,n,i,o,s=1.2){let l=this.ctx,c=a/2,d=n/2;l.beginPath(),l.moveTo(e,t-d),l.lineTo(e+c,t),l.lineTo(e,t+d),l.lineTo(e-c,t),l.closePath(),l.fillStyle=i,l.fill(),o&&(l.strokeStyle=o,l.lineWidth=s,l.stroke())}drawTerrainTile(e,t,a){let n=this.ctx,i=Xe(e,t,Math.max(0,a),Ee,this.cam,this.width,this.height),{sx:o,sy:s,tw:l,th:c,eh:d}=i,p=l/2,u=c/2;if(a<0){let m=n.createRadialGradient(o,s+4,2,o,s+4,l*.62);m.addColorStop(0,"rgba(6, 12, 24, 0.94)"),m.addColorStop(.75,"rgba(15, 28, 52, 0.72)"),m.addColorStop(1,"rgba(30, 58, 92, 0)"),n.fillStyle=m,n.beginPath(),n.ellipse(o,s+4,l*.56,c*.56,0,0,Math.PI*2),n.fill();return}let f=(a+1.5)*d;n.beginPath(),n.moveTo(o-p,s),n.lineTo(o,s+u),n.lineTo(o,s+u+f),n.lineTo(o-p,s+f),n.closePath(),n.fillStyle=a>=2?"#cbb78d":"#b7a47e",n.fill(),n.strokeStyle="rgba(42, 34, 28, 0.42)",n.lineWidth=.8,n.stroke(),n.beginPath(),n.moveTo(o+p,s),n.lineTo(o,s+u),n.lineTo(o,s+u+f),n.lineTo(o+p,s+f),n.closePath(),n.fillStyle=a>=2?"#606d86":"#505c74",n.fill(),n.stroke();let h=(e+t)%2===0,g=a>=2?h?"#ebe0c4":"#dfd2b1":h?"#cbd3a6":"#bec796";this.drawDiamond(o,s,l,c,g,"rgba(62, 50, 38, 0.36)",.9),a>=2&&(n.strokeStyle="rgba(255, 248, 220, 0.55)",n.lineWidth=1.2,n.beginPath(),n.moveTo(o-p+1,s),n.lineTo(o,s-u+1),n.stroke(),n.font="800 8px Inter, sans-serif",n.textAlign="center",n.fillStyle="rgba(54, 42, 24, 0.72)",n.fillText("\u25B2+2",o,s+3))}drawPillar(e,t){let a=this.ctx,n=Xe(e,t,Math.max(0,this.getSimElev(e,t)),Ee,this.cam,this.width,this.height),{sx:i,sy:o,tw:s,th:l}=n;if(a.save(),a.fillStyle="rgba(18, 24, 40, 0.42)",a.beginPath(),a.ellipse(i+3,o+2,s*.28,l*.24,.15,0,Math.PI*2),a.fill(),this.pillarImg&&this.pillarImg.complete&&this.pillarImg.naturalWidth>0){let u=s*1.48,f=u*.68;a.drawImage(this.pillarImg,i-f/2,o-u*.9+l*.15,f,u),a.restore();return}let c=s*.38,d=s*.92,p=a.createLinearGradient(i-c/2,o-d,i+c/2,o);p.addColorStop(0,"#f3ebd4"),p.addColorStop(.55,"#cfc3a6"),p.addColorStop(1,"#798199"),a.fillStyle=p,a.strokeStyle="#3b332b",a.lineWidth=1.1,a.beginPath(),a.roundRect(i-c/2,o-d,c,d,3),a.fill(),a.stroke(),a.fillStyle="#fae6b1",a.beginPath(),a.roundRect(i-c*.65,o-d-3,c*1.3,6,2),a.fill(),a.stroke(),a.restore()}drawHero(e,t){let a=this.ctx,n=Math.max(0,this.getSimElev(e,t)),i=Xe(e,t,n,Ee,this.cam,this.width,this.height),{sx:o,sy:s,tw:l,th:c}=i,d=.5+Math.sin(this.simTime*4.2)*.5;a.save();let p=a.createRadialGradient(o,s,2,o,s,l*.58);p.addColorStop(0,`rgba(56, 189, 248, ${.38+d*.16})`),p.addColorStop(1,"rgba(56, 189, 248, 0)"),a.fillStyle=p,a.beginPath(),a.ellipse(o,s+1,l*.52,c*.46,0,0,Math.PI*2),a.fill(),a.strokeStyle="#fde047",a.lineWidth=2,a.beginPath(),a.ellipse(o,s+1,l*.36,c*.32,0,0,Math.PI*2),a.stroke();let u=o+l*.31,f=s+c*.31;a.fillStyle="#fde047",a.strokeStyle="#1e293b",a.lineWidth=1,a.beginPath(),a.moveTo(u+5,f+2),a.lineTo(u-2,f-3),a.lineTo(u-3,f+4),a.closePath(),a.fill(),a.stroke();let h=Math.sin(this.simTime*3.1)*1.4;if(this.heroImg&&this.heroImg.complete&&this.heroImg.naturalWidth>0){let g=l*1.08;a.drawImage(this.heroImg,o-g/2,s-g*.86+c*.14+h,g,g)}else{let g=l*.24,m=s-g*1.35+h;a.fillStyle="#1d4ed8",a.strokeStyle="#fef08a",a.lineWidth=1.8,a.beginPath(),a.moveTo(o,m-g*1.25),a.lineTo(o+g,m+g*.75),a.lineTo(o-g,m+g*.75),a.closePath(),a.fill(),a.stroke(),a.fillStyle="#38bdf8",a.beginPath(),a.arc(o,m-g*1.05,g*.55,0,Math.PI*2),a.fill(),a.stroke()}a.restore()}drawDummy(e,t,a,n){let i=this.ctx,o=Math.max(0,this.getSimElev(e,t)),s=Xe(e,t,o,Ee,this.cam,this.width,this.height),l=s.sx+a,{sy:c,tw:d,th:p}=s;i.save(),i.fillStyle="rgba(22, 26, 40, 0.30)",i.beginPath(),i.ellipse(s.sx+2,c+2,d*.24,p*.22,.15,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(248, 113, 113, 0.78)",i.lineWidth=1.6,i.beginPath(),i.ellipse(s.sx,c+1,d*.34,p*.3,0,0,Math.PI*2),i.stroke();let u=7,f=Math.sin(this.simTime*5.2)*3.2;if(this.harpyImg&&this.harpyImg.complete&&this.harpyImg.naturalWidth>0){let P=d*1.1;i.save(),i.translate(l,c-u+f+p*.14),i.scale(-1,1),i.drawImage(this.harpyImg,-P/2,-P*.86,P,P),i.restore()}else{let P=d*.24,R=c-P*1.5-u+f;i.fillStyle="#9333ea",i.strokeStyle="#fda4af",i.lineWidth=1.6,i.beginPath(),i.arc(l,R,P*.75,0,Math.PI*2),i.fill(),i.stroke()}n>.02&&(i.fillStyle=`rgba(255, 251, 235, ${n})`,i.beginPath(),i.arc(l,c-d*.44,d*.34,0,Math.PI*2),i.fill());let h=Xe(ge.x,ge.y,Math.max(0,this.getSimElev(ge.x,ge.y)),Ee,this.cam,this.width,this.height);i.font="800 8.5px Inter, sans-serif",i.textAlign="center";let g="Harpia Alvo",m=i.measureText(g).width+10,S=14,y=h.sx+d*.54+m/2,w=Math.min(this.width-m/2-6,Math.max(s.sx+d*.24,y)),E=Math.max(6,c-d*1.16-u+f-S);i.fillStyle="rgba(28, 16, 28, 0.90)",i.strokeStyle="rgba(253, 164, 175, 0.80)",i.lineWidth=1,i.beginPath(),i.roundRect(w-m/2,E,m,S,4),i.fill(),i.stroke(),i.fillStyle="#ffe4e6",i.fillText(g,w,E+10),i.restore()}drawFrame(){if(this.destroyed)return;let e=this.ctx;e.clearRect(0,0,this.width,this.height);let t=e.createRadialGradient(this.width*.16,this.height*.1,4,this.width*.16,this.height*.1,this.width*.75);t.addColorStop(0,"rgba(255, 232, 168, 0.18)"),t.addColorStop(1,"rgba(255, 232, 168, 0)"),e.fillStyle=t,e.fillRect(0,0,this.width,this.height);let a=this.resolved,n=a?this.isSupportSkill(a):!1,i=this.getActivePreviewTarget(),o=a?this.getPreviewAffectedTiles(i):[],s=new Set(o.map(g=>zt(g.x,g.y))),l=a?this.computePreviewKnockbacks(i,o):[],c=Math.sin(this.simTime*5.2);this.drawTerrainTile(na.x,na.y,-1);for(let g=0;g<=(Ee-1)*2;g++)for(let m=0;m<Ee;m++){let S=g-m;if(S<0||S>=Ee)continue;let y=this.getSimElev(m,S);if(y<0||(this.drawTerrainTile(m,S,y),!a))continue;let w=Xe(m,S,y,Ee,this.cam,this.width,this.height),E=zt(m,S),P=this.validSet.has(E),R=s.has(E);if(P&&this.drawDiamond(w.sx,w.sy,w.tw*.86,w.th*.86,n?"rgba(74, 222, 128, 0.30)":"rgba(56, 189, 248, 0.32)",n?"rgba(187, 247, 208, 0.92)":"rgba(186, 230, 253, 0.92)",1.4),R){let T=.88+c*.03;this.drawDiamond(w.sx,w.sy,w.tw*T,w.th*T,n?"rgba(52, 211, 153, 0.44)":"rgba(249, 115, 22, 0.44)",n?"#a7f3d0":"#fef08a",2)}this.hoverTile&&this.hoverTile.x===m&&this.hoverTile.y===S&&this.drawDiamond(w.sx,w.sy,w.tw*.92,w.th*.92,P?"rgba(255, 251, 235, 0.34)":"rgba(248, 113, 113, 0.22)",P?"#ffffff":"rgba(252, 165, 165, 0.88)",2)}{let g=Xe(na.x,na.y,-1,Ee,this.cam,this.width,this.height),m=.5+Math.sin(this.simTime*4.5)*.5;e.save(),e.setLineDash([4,3]),this.drawDiamond(g.sx,g.sy,g.tw*.84,g.th*.84,"rgba(15, 23, 42, 0.32)",`rgba(248, 113, 113, ${.65+m*.3})`,1.5),e.setLineDash([]),e.font="800 8.5px Inter, sans-serif",e.textAlign="center",e.strokeStyle="rgba(10, 14, 24, 0.9)",e.lineWidth=2.5,e.strokeText("ABISMO",g.sx,g.sy+4),e.fillStyle="#fecaca",e.fillText("ABISMO",g.sx,g.sy+4),e.restore()}let d=this.pulseRemaining>0?1-this.pulseRemaining/this.pulseDuration:0,p=s.has(zt(this.dummyCoord.x,this.dummyCoord.y)),u=p&&d>.25&&d<.72?Math.sin(d*58)*3.5*(1-d):0,f=p&&d>.22&&d<.48?Math.sin((d-.22)/.26*Math.PI)*.72:0;for(let g=0;g<=(Ee-1)*2;g++)for(let m=0;m<Ee;m++){let S=g-m;S<0||S>=Ee||(m===Ge.x&&S===Ge.y&&this.drawPillar(m,S),m===ge.x&&S===ge.y&&this.drawHero(m,S),m===this.dummyCoord.x&&S===this.dummyCoord.y&&this.drawDummy(m,S,u,f))}if(this.hoverBlockedLoS&&this.hoverTile){let g=Xe(ge.x,ge.y,Math.max(0,this.getSimElev(ge.x,ge.y)),Ee,this.cam,this.width,this.height),m=Xe(Ge.x,Ge.y,0,Ee,this.cam,this.width,this.height),S=Xe(this.hoverTile.x,this.hoverTile.y,Math.max(0,this.getSimElev(this.hoverTile.x,this.hoverTile.y)),Ee,this.cam,this.width,this.height);e.save(),e.strokeStyle="rgba(248, 113, 113, 0.85)",e.lineWidth=2,e.setLineDash([5,4]),e.beginPath(),e.moveTo(g.sx,g.sy-8),e.lineTo(m.sx,m.sy-14),e.stroke(),e.strokeStyle="rgba(148, 163, 184, 0.45)",e.beginPath(),e.moveTo(m.sx,m.sy-14),e.lineTo(S.sx,S.sy-6),e.stroke(),e.setLineDash([]),e.font="800 9.5px Inter, sans-serif",e.textAlign="center";let y="BLOQUEADO!",w=e.measureText(y).width+10;e.fillStyle="rgba(36, 14, 18, 0.92)",e.strokeStyle="#f87171",e.lineWidth=1.2,e.beginPath(),e.roundRect(m.sx-w/2,m.sy-m.tw*1.15,w,16,5),e.fill(),e.stroke(),e.fillStyle="#fecaca",e.fillText(y,m.sx,m.sy-m.tw*1.15+11.2),e.restore()}let h=Math.max(.58,this.cam.tileW/54);for(let g of l){let m=Math.max(0,this.getSimElev(g.from.x,g.from.y)),S=Xe(g.from.x,g.from.y,m,Ee,this.cam,this.width,this.height),y=g.destElev<0?Xe(g.to.x,g.to.y,Math.max(0,m-1),Ee,this.cam,this.width,this.height):Xe(g.to.x,g.to.y,Math.max(0,g.destElev),Ee,this.cam,this.width,this.height),w=!!(a?.pull&&a.pull>0&&(!a.kb||a.kb<=0)),E=a?ua(this.simState.units[0],a):1,P=a?.pull??0,R=g.outcome==="ringout"?"RING-OUT!":g.outcome==="collision-prop"||g.outcome==="collision-unit"?"COLIS\xC3O!":w?`PUX\xC3O ${P}`:g.outcome==="fall-drop"?`KB ${E} \u2022 \u2193`:`KB ${E}`;wi(e,{sx:S.sx,sy:S.sy-6},{sx:y.sx,sy:y.sy-6},g.outcome,R,this.simTime,h)}if(this.pulseRemaining>0&&a&&this.drawSimulationPulse(d,a,i,o,n),this.sparks.length>0){e.save();for(let g of this.sparks)e.globalAlpha=Math.max(0,g.life/g.max),e.fillStyle=g.color,e.beginPath(),e.arc(g.x,g.y,g.size,0,Math.PI*2),e.fill();e.restore()}}drawSimulationPulse(e,t,a,n,i){let o=this.ctx,s=Xe(ge.x,ge.y,0,Ee,this.cam,this.width,this.height),l=Xe(a.x,a.y,Math.max(0,this.getSimElev(a.x,a.y)),Ee,this.cam,this.width,this.height),c=i?"#6ee7b7":t.color||"#fde047";if(o.save(),(a.x!==ge.x||a.y!==ge.y)&&e<.42){let p=Math.min(1,e/.32),u=t.arcShot?Math.sin(p*Math.PI)*38:0,f=s.sx+(l.sx-s.sx)*p,h=s.sy-10+(l.sy-s.sy)*p-u;o.strokeStyle=c,o.lineWidth=3,o.globalAlpha=.85*(1-e/.42),o.beginPath(),o.moveTo(s.sx,s.sy-10),t.arcShot?o.quadraticCurveTo((s.sx+l.sx)/2,Math.min(s.sy,l.sy)-44,f,h):o.lineTo(f,h),o.stroke(),o.fillStyle="#fffbeb",o.beginPath(),o.arc(f,h,4.2,0,Math.PI*2),o.fill()}let d=Math.max(0,Math.min(1,(e-.14)/.86));if(d>0){let p=(1-d)*.9;for(let u of n){let f=Math.max(0,this.getSimElev(u.x,u.y)),h=Xe(u.x,u.y,f,Ee,this.cam,this.width,this.height),g=h.tw*(.18+d*.44),m=h.th*(.18+d*.44);o.globalAlpha=p,o.strokeStyle=c,o.lineWidth=2.4*(1-d*.5),o.beginPath(),o.ellipse(h.sx,h.sy,g,m,0,0,Math.PI*2),o.stroke()}}o.restore()}};var cl="juno-charsheet-css",Ls="junoCharacterSheetOverlay",pl=["mainHand","offHand","armor"],Bs={mainHand:"M\xE3o Principal",offHand:"M\xE3o Secund\xE1ria",armor:"Armadura"},ul={mainHand:"\u2694",offHand:"\u{1F6E1}",armor:"\u{1F9BA}"},Gd={weapon1h:"1 M\xE3o",weapon2h:"2 M\xE3os",shield:"Escudo",armor:"Armadura"},ml={guardian:"Guardi\xE3o",tactical:"T\xE1tico",aggressive:"Agressivo",support:"Suporte"},Ud={str:"ATK melee \u2022 HP \u2022 Colis\xE3o",agi:"Esquiva \u2022 Velocidade",vit:"HP \u2022 DEF \u2022 DEFM",int:"MATK \u2022 Cura \u2022 Elemental",dex:"DIST \u2022 Cr\xEDtico \u2022 Vel",luk:"Cr\xEDtico (todas skills) \u2022 F\xFAria"},Di={physical:{label:"F\xEDsico",color:"#cbd5e1"},light:{label:"Luz",color:"#fde047"},wind:{label:"Vento",color:"#86efac"},fire:{label:"Fogo",color:"#fb923c"},storm:{label:"Raio",color:"#93c5fd"}},fl={epic:4,rare:3,uncommon:2,common:1},Wd=[{key:"collisionBonusPct",label:"Colis\xE3o",prefix:"+",suffix:"%"},{key:"vsFlyingBonusPct",label:"Vs Voador",prefix:"+",suffix:"%"},{key:"elemDmgPct",label:"Elemental",prefix:"+",suffix:"%"},{key:"healBonusPct",label:"Cura",prefix:"+",suffix:"%"},{key:"furyGainPct",label:"Ganho F\xFAria",prefix:"+",suffix:"%"},{key:"backstabBonusPct",label:"Costas",prefix:"+",suffix:"%"},{key:"highGroundBonusPct",label:"Terreno Alto",prefix:"+",suffix:"%"},{key:"collisionDmgRedPct",label:"Res. Colis\xE3o",prefix:"-",suffix:"%"},{key:"startShield",label:"Escudo Inicial",prefix:"+"},{key:"regenPerTurn",label:"Regen / Turno",prefix:"+"},{key:"kbBonus",label:"Empurr\xE3o Melee",prefix:"+"},{key:"turn1BonusPm",label:"PM Turno 1",prefix:"+"},{key:"jump",label:"Salto"}],Kd=[{key:"maxHp",label:"HP",prefix:"+"},{key:"atk",label:"ATK",prefix:"+"},{key:"matk",label:"MATK",prefix:"+"},{key:"rangedAtk",label:"DIST",prefix:"+"},{key:"def",label:"DEF",prefix:"+"},{key:"mdef",label:"DEFM",prefix:"+"},{key:"spd",label:"Vel",prefix:"+"},{key:"maxPm",label:"PM",prefix:"+"},{key:"jump",label:"Salto",prefix:"+"},{key:"critPct",label:"Crit",prefix:"+",suffix:"%"},{key:"evasionPct",label:"Esq",prefix:"+",suffix:"%"},{key:"vsFlyingBonusPct",label:"Vs Voador",prefix:"+",suffix:"%"},{key:"elemDmgPct",label:"Elem",prefix:"+",suffix:"%"},{key:"healBonusPct",label:"Cura",prefix:"+",suffix:"%"},{key:"furyGainPct",label:"F\xFAria",prefix:"+",suffix:"%"},{key:"collisionBonusPct",label:"Colis\xE3o",prefix:"+",suffix:"%"},{key:"collisionDmgRedPct",label:"Res. Colis\xE3o",prefix:"-",suffix:"%"},{key:"backstabBonusPct",label:"Costas",prefix:"+",suffix:"%"},{key:"highGroundBonusPct",label:"Alto",prefix:"+",suffix:"%"},{key:"startShield",label:"Esc Ini",prefix:"+"},{key:"regenPerTurn",label:"Regen",prefix:"+",suffix:"/t"},{key:"kbBonus",label:"KB Melee",prefix:"+"},{key:"turn1BonusPm",label:"PM T1",prefix:"+"}],Xd=`
#${Ls} {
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
#${Ls}.hidden { display: none; }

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
`;function Yd(){if(typeof document>"u"||(ct(),document.getElementById(cl)))return;let r=document.createElement("style");r.id=cl,r.textContent=Xd,document.head.appendChild(r)}function $i(r){let e=[];for(let t of Kd){let a=r[t.key];typeof a=="number"&&a!==0&&e.push(`${t.prefix??""}${Math.abs(a)}${t.suffix??""} ${t.label}`)}return e.join(" \u2022 ")||"Sem b\xF4nus"}function hl(r){return r.statType?r.statType:r.arcShot&&r.element==="wind"?"rangedAtk":r.element==="physical"?"atk":"matk"}function Jd(r){switch(hl(r)){case"atk":return{label:"\u2694 ATK (FOR)",formula:"40% do ATK \u2212 35% DEF alvo"};case"rangedAtk":return{label:"\u{1F3F9} DIST (DES)",formula:"40% de DIST \u2212 35% DEF alvo"};case"hybrid":return{label:"\u2726 H\xEDbrido (ATK+MATK)",formula:"70% maior + 30% menor (40%)"};case"adaptive":return{label:"\u2726 Adaptativo",formula:"40% do maior ATK/MATK/DIST"};default:return{label:"\u2726 MATK (INT)",formula:"40% do MATK \u2212 35% DEFM alvo"}}}function Zd(r,e,t){if(!t.dmg||t.dmg<=0)return null;let a=hl(e),n=r.matk;a==="atk"?n=r.atk:a==="rangedAtk"?n=r.rangedAtk:a==="adaptive"?n=Math.max(r.atk,r.matk,r.rangedAtk):a==="hybrid"&&(n=Math.round(Math.max(r.atk,r.matk)*.7+Math.min(r.atk,r.matk)*.3));let i=Math.max(8,t.dmg+Math.round(n*.4)),o=e.element!=="physical"?1+(r.elemDmgPct??0)/100:1;return Math.max(6,Math.round(i*o))}function Qd(r,e){if(!e.heal||e.heal<=0)return null;let t=Math.floor((r.matk??0)*.2),a=1+(r.healBonusPct??0)/100;return Math.max(1,Math.round((e.heal+t)*a))}function ec(r,e){switch(r){case"str":return"+1 FOR \u2192 +2 ATK, +1 HP, +1% Colis\xE3o";case"agi":return`Pr\xF3x. +1 Vel em +${3-e%3} AGI`;case"vit":return`+1 VIT \u2192 +3 HP, +1 DEF (DEFM em +${2-e%2})`;case"int":return"+1 INT \u2192 +2 MATK, +1 DEFM, +1% Cura/Elem";case"dex":{let t=2-e%2,a=4-e%4;return`+1% Cr\xEDtico em +${t} DES \u2022 +1 Vel em +${a}`}case"luk":return`+1 SOR \u2192 +1% Cr\xEDtico/F\xFAria (+ATK/MATK em +${3-e%3})`}}var qi=class{constructor(e){k(this,"cb");k(this,"el",null);k(this,"engine",null);k(this,"heroId","h1");k(this,"tab","attrs");k(this,"draftRoStats",null);k(this,"detailsExpanded",!1);k(this,"selectedSkillId",null);k(this,"selectedCardSlot",0);k(this,"openEquipPickerSlot",null);k(this,"evoModalOpen",!1);k(this,"pendingLeaveAction",null);k(this,"previewWidget",null);k(this,"tooltipCleanups",[]);k(this,"escBound",!1);k(this,"handleKeyDown",e=>{!this.el||this.el.classList.contains("hidden")||e.key==="Escape"&&(this.pendingLeaveAction?(this.pendingLeaveAction=null,this.render()):this.openEquipPickerSlot?(this.openEquipPickerSlot=null,this.render()):this.evoModalOpen?(this.evoModalOpen=!1,this.render()):this.requestLeave(()=>{this.hide(),this.cb.onBackToSquad()}))});this.cb=e}show(e,t){Yd(),this.engine=e;let a=Object.keys(e.save.heroes);this.heroId=t&&e.save.heroes[t]?t:a[0]??"h1",this.draftRoStats={...e.save.heroes[this.heroId]?.roStats??vt(this.heroId)},this.openEquipPickerSlot=null,this.evoModalOpen=!1,this.pendingLeaveAction=null,this.selectedSkillId=null,this.el||(this.el=document.createElement("div"),this.el.id=Ls,document.body.appendChild(this.el)),this.el.classList.remove("hidden"),this.escBound||(this.escBound=!0,window.addEventListener("keydown",this.handleKeyDown)),this.render()}hide(){this.clearTooltips(),ut(),this.previewWidget&&(this.previewWidget.destroy(),this.previewWidget=null),this.el&&this.el.classList.add("hidden"),this.openEquipPickerSlot=null,this.evoModalOpen=!1,this.pendingLeaveAction=null}hasUnsavedDraft(){if(!this.engine||!this.draftRoStats)return!1;let e=this.engine.save.heroes[this.heroId]?.roStats??vt(this.heroId);return ha.some(t=>(this.draftRoStats[t]??0)!==(e[t]??0))}getDraftPointsRemaining(e){let t=e.roStats??vt(this.heroId),a=this.draftRoStats??t,n=0;for(let i of ha)n+=(a[i]??0)-(t[i]??0);return(e.statPoints??0)-n}requestLeave(e){if(this.hasUnsavedDraft()){this.pendingLeaveAction=e,this.render();return}e()}getSpawnBaseForHero(e,t){let a=e.state.stage.spawns.find(n=>n.id===t&&n.team==="hero");return a||(Va[t]??{maxHp:100,maxPa:3,maxPm:3,spd:13,jump:1})}clearTooltips(){for(let e of this.tooltipCleanups)e();this.tooltipCleanups=[]}registerTooltip(e,t){this.tooltipCleanups.push(Hn(e,t,250))}getClassSkillLists(e,t){let a=Je[e]??"swordsman",n=Ne[a],i=Ne[t.classId??a]??n,o=[...n.skills,...n.passiveId?[n.passiveId]:[]],s=i.id!==n.id?[...i.skills,...i.passiveId?[i.passiveId]:[]]:[],l=i.ultimateId,c=[...o,...s,...l?[l]:[]];return{baseClass:n,curClass:i,baseSkills:o,evoSkills:s,ultimateId:l,allSelectable:c}}render(){if(!this.el||!this.engine)return;this.clearTooltips(),ut(),this.previewWidget&&(this.previewWidget.destroy(),this.previewWidget=null);let e=this.engine,t=e.save.heroes[this.heroId];if(!t)return;this.draftRoStats||(this.draftRoStats={...t.roStats??vt(this.heroId)});let a=this.getSpawnBaseForHero(e,this.heroId),n=It(this.heroId,t,a,e.save.ownedEquipment),i={...t,roStats:this.draftRoStats},o=It(this.heroId,i,a,e.save.ownedEquipment),s=Ne[t.classId??Je[this.heroId]],l=e.canEvolve(this.heroId),c=document.createElement("div");c.className="jcs-frame";let d=this.buildHeader(e,t);c.appendChild(d);let p=document.createElement("div");p.className="jcs-body",this.tab==="attrs"?p.appendChild(this.buildAttrsEquipTab(e,t,s,n,o,l)):this.tab==="skills"?p.appendChild(this.buildSkillsTreeTab(e,t,s,n)):p.appendChild(this.buildCardsTab(e,t,n)),c.appendChild(p),this.openEquipPickerSlot&&c.appendChild(this.buildEquipPickerModal(e,t,s,this.openEquipPickerSlot,n,a)),this.evoModalOpen&&c.appendChild(this.buildEvolutionModal(e,t,s)),this.pendingLeaveAction&&c.appendChild(this.buildUnsavedModal()),this.el.textContent="",this.el.appendChild(c)}buildHeader(e,t){let a=document.createElement("div");a.className="jcs-header";let n=document.createElement("div");n.className="jcs-hdr-left";let i=document.createElement("button");i.type="button",i.className="juno-btn-glass jcs-back-btn",i.textContent="\u2190 Esquadr\xE3o",i.onclick=()=>{this.cb.onPlaySfx?.("undo"),this.requestLeave(()=>{this.hide(),this.cb.onBackToSquad()})},n.appendChild(i);let o=document.createElement("div");o.className="jcs-hero-strip";for(let d of Object.keys(e.save.heroes)){let p=e.save.heroes[d],u=Ne[p.classId??Je[d]],f=document.createElement("button");f.type="button",f.className=`jcs-hero-chip ${d===this.heroId?"active":""}`;let h=St[u.portrait]??"";f.innerHTML=`${h?`<img src="${G(h)}" alt="" />`:""}<span>${G(u.shortName)}</span>`,f.onclick=()=>{d!==this.heroId&&(this.cb.onPlaySfx?.("click"),this.requestLeave(()=>{this.heroId=d,this.draftRoStats={...e.save.heroes[d].roStats??vt(d)},this.selectedSkillId=null,this.openEquipPickerSlot=null,this.evoModalOpen=!1,this.render()}))},o.appendChild(f)}n.appendChild(o);let s=document.createElement("div");s.className="jcs-tabs";let l=(t.equippedCards??[]).filter(Boolean).length,c=[{id:"attrs",label:"Atributos & Equip"},{id:"skills",label:`Skills & \xC1rvore${t.skillPoints>0?` (${t.skillPoints})`:""}`},{id:"cards",label:`Cartas (${l}/3)`}];for(let d of c){let p=document.createElement("button");p.type="button",p.className=`jcs-tab ${this.tab===d.id?"active":""}`,p.textContent=d.label,p.onclick=()=>{this.tab!==d.id&&(this.cb.onPlaySfx?.("click"),this.tab=d.id,this.render())},s.appendChild(p)}return a.append(n,s),a}buildAttrsEquipTab(e,t,a,n,i,o){let s=document.createElement("div");s.className="jcs-attrs-grid";let l=document.createElement("div");l.className="jcs-left-col";let c=document.createElement("div");c.className="jcs-card jcs-pedestal";let d=Wa[a.sprite]??St[a.portrait]??"",p=cn(t.level),u=Math.min(100,Math.round((t.xp??0)/Math.max(1,p)*100));c.innerHTML=`
      <div class="jcs-pedestal-stage">
        <div class="jcs-pedestal-ring"></div>
        ${d?`<img src="${G(d)}" alt="${G(a.name)}" />`:""}
      </div>
      <div class="jcs-ped-name">${G(a.name)}</div>
      <div class="jcs-ped-meta">
        <span>Nv ${t.level}</span>
        <span>\u2022</span>
        <span>${G(a.role)}</span>
      </div>
      <div class="jcs-xp-bar" title="XP ${t.xp}/${p}"><div class="jcs-xp-fill" style="width:${u}%"></div></div>
      <div class="jcs-ai-row">
        <span>Postura IA</span>
        <select class="jcs-ai-select" aria-label="Postura IA">
          ${["guardian","tactical","aggressive","support"].map(Z=>`<option value="${Z}" ${t.aiRole===Z?"selected":""}>${ml[Z]}</option>`).join("")}
        </select>
      </div>
    `;let f=c.querySelector(".jcs-ai-select");if(f.onchange=()=>{e.setAIRole(this.heroId,f.value),this.cb.onPlaySfx?.("click"),this.cb.onDataChanged(),this.cb.onToast?.(`IA de ${a.shortName}: ${ml[f.value]}`)},o||a.tier>=2){let Z=document.createElement("button");Z.type="button",Z.className="jcs-evo-pill",Z.style.cssText="width:100%;margin-top:2px;padding:5px 8px;",Z.textContent=a.tier===1?"\u2726 Evoluir!":"\u21C4 Ramos",Z.onclick=()=>{this.cb.onPlaySfx?.("click"),this.evoModalOpen=!0,this.render()},c.appendChild(Z)}l.appendChild(c);let h=document.createElement("div");h.className="jcs-card jcs-equip-box";let g=document.createElement("div");g.className="jcs-sec-title",g.innerHTML=`<span>Equipamento</span><span style="font-size:10px;color:#9eb0c9">${ii(a.id)?"Dual Wield":"1 Arma"}</span>`,h.appendChild(g);let m=st(t.equipped?.mainHand,e.save.ownedEquipment),S=st(t.equipped?.offHand,e.save.ownedEquipment),y=m?.def.kind==="weapon1h"&&S?.def.kind==="weapon1h";for(let Z of pl){let ne=st(t.equipped?.[Z],e.save.ownedEquipment),ye=Z==="offHand"&&m?.def.kind==="weapon2h",ue=document.createElement("button");if(ue.type="button",ue.className="jcs-slot-btn",ne){ue.style.borderColor=`${yt[ne.rarity]}88`;let Me=fa(ne.def.id,ne.rarity),oe=Z==="offHand"&&y?" (50%)":"";ue.innerHTML=`
          <span class="jcs-slot-ico" style="border-color:${yt[ne.rarity]}">${G(ne.def.icon)}</span>
          <span class="jcs-slot-meta">
            <div class="jcs-slot-k">${Bs[Z]}${oe}</div>
            <div class="jcs-slot-name" style="color:${yt[ne.rarity]}">${G(ne.def.name)}</div>
            <div class="jcs-slot-stats">${G($i(Me))}</div>
          </span>
        `}else ue.innerHTML=`
          <span class="jcs-slot-ico" style="opacity:0.48">${ul[Z]}</span>
          <span class="jcs-slot-meta">
            <div class="jcs-slot-k">${Bs[Z]}</div>
            <div class="jcs-slot-name" style="color:#64748b">${ye?"Ocupada (Arma 2M)":"Vazio"}</div>
            <div class="jcs-slot-hint">${ye?"Troque a arma 2M para liberar":"Clique para equipar"}</div>
          </span>
        `;ue.onclick=()=>{this.cb.onPlaySfx?.("click"),this.openEquipPickerSlot=Z,this.render()},h.appendChild(ue)}l.appendChild(h),s.appendChild(l);let w=document.createElement("div");w.className="jcs-card jcs-ro-col";let E=vt(this.heroId),P=t.roStats??E,R=this.draftRoStats??P,T=this.getDraftPointsRemaining(t),v=this.hasUnsavedDraft(),A=document.createElement("div");A.className="jcs-sec-title",A.innerHTML=`
      <span>Atributos (Sistema RO)</span>
      <span class="jcs-ro-pts">\u2726 ${T} ${T===1?"ponto":"pontos"}</span>
    `,w.appendChild(A);let C=document.createElement("div");C.className="jcs-ro-list";for(let Z of ha){let ne=bo[Z],ye=a.recommendedStats.includes(Z),ue=R[Z]??E[Z],Me=ue-(P[Z]??E[Z]),oe=document.createElement("div");oe.className=`jcs-ro-row ${ye?"rec":""}`,oe.innerHTML=`
        <div class="jcs-ro-key">
          <div class="jcs-ro-short">${ne.short}${ye?'<span class="jcs-ro-star">\u2605 Ideal</span>':""}</div>
          <div class="jcs-ro-full">${ne.label}</div>
        </div>
        <div>
          <div class="jcs-ro-desc">${Ud[Z]}</div>
          <div class="jcs-ro-bp">${ec(Z,ue)}</div>
        </div>
        <div class="jcs-ro-ctrl">
          <button type="button" class="jcs-step-btn" data-op="-" ${ue<=E[Z]?"disabled":""}>\u2212</button>
          <div class="jcs-ro-val">${ue}${Me>0?`<span class="jcs-ro-delta">+${Me}</span>`:Me<0?`<span class="jcs-delta-neg">${Me}</span>`:""}</div>
          <button type="button" class="jcs-step-btn" data-op="+" ${T<=0?"disabled":""}>+</button>
        </div>
      `,oe.querySelector('[data-op="-"]').onclick=()=>{!this.draftRoStats||this.draftRoStats[Z]<=E[Z]||(this.draftRoStats[Z]--,this.cb.onPlaySfx?.("click"),this.render())},oe.querySelector('[data-op="+"]').onclick=()=>{!this.draftRoStats||this.getDraftPointsRemaining(t)<=0||(this.draftRoStats[Z]++,this.cb.onPlaySfx?.("click"),this.render())},C.appendChild(oe)}w.appendChild(C);let q=document.createElement("div");q.className="jcs-ro-note",q.textContent="\u2605 Dica: SOR aumenta a chance de Cr\xEDtico (+50% dano) em TODAS as skills ofensivas (f\xEDsicas e m\xE1gicas)!",w.appendChild(q);let B=document.createElement("div");B.className="jcs-ro-actions";let L=document.createElement("div");L.style.cssText="display:flex;gap:6px";let F=document.createElement("button");F.type="button",F.className="juno-btn-glass",F.style.cssText="padding:6px 11px;font-size:11.5px",F.textContent="Desfazer",F.disabled=!v,F.onclick=()=>{this.draftRoStats={...P},this.cb.onPlaySfx?.("undo"),this.render()};let J=document.createElement("button");J.type="button",J.className="juno-btn-glass",J.style.cssText="padding:6px 11px;font-size:11.5px",J.textContent="Resetar Base",J.onclick=()=>{this.draftRoStats={...E},this.cb.onPlaySfx?.("undo"),this.render()},L.append(F,J);let V=document.createElement("button");V.type="button",V.className="juno-btn-gold",V.style.cssText="padding:7px 18px;font-size:12px",V.textContent="\u2713 Confirmar Pontos",V.disabled=!v,V.onclick=()=>{if(!this.draftRoStats)return;let Z=e.applyHeroRoStats(this.heroId,this.draftRoStats);Z.ok?(this.cb.onPlaySfx?.("levelup"),this.cb.onDataChanged(),this.cb.onToast?.("Atributos salvos!"),this.draftRoStats={...e.save.heroes[this.heroId].roStats},this.render()):Z.reason&&this.cb.onToast?.(Z.reason)},B.append(L,V),w.appendChild(B),s.appendChild(w);let j=document.createElement("div");j.className="jcs-card jcs-right-col juno-scroll";let N=document.createElement("div");N.className="jcs-sec-title",N.textContent="Resumo de Combate",j.appendChild(N);let U=Z=>{let ne=i[Z]-n[Z];return ne===0?"":ne>0?`<span class="jcs-delta-pos">+${ne}</span>`:`<span class="jcs-delta-neg">${ne}</span>`},se=document.createElement("div");se.className="jcs-big-stats",se.innerHTML=`
      <div class="jcs-stat-tile"><div class="jcs-stat-k">HP M\xE1x</div><div class="jcs-stat-v">${i.maxHp}${U("maxHp")}</div></div>
      <div class="jcs-stat-tile"><div class="jcs-stat-k">ATK Melee</div><div class="jcs-stat-v">${i.atk}${U("atk")}</div></div>
      <div class="jcs-stat-tile"><div class="jcs-stat-k">MATK Mag</div><div class="jcs-stat-v">${i.matk}${U("matk")}</div></div>
      <div class="jcs-stat-tile"><div class="jcs-stat-k">DIST Arco</div><div class="jcs-stat-v">${i.rangedAtk}${U("rangedAtk")}</div></div>
      <div class="jcs-stat-tile"><div class="jcs-stat-k">DEF / DEFM</div><div class="jcs-stat-v">${i.def}/${i.mdef}${U("def")}</div></div>
      <div class="jcs-stat-tile"><div class="jcs-stat-k">Vel \u2022 PM</div><div class="jcs-stat-v">${i.spd} \u2022 ${i.maxPm}${U("spd")}</div></div>
    `,j.appendChild(se);let le=document.createElement("div");if(le.className="jcs-crit-row",le.innerHTML=`
      <div class="jcs-mini-pill"><span>\u2605 Cr\xEDtico</span><strong style="color:#fde047">${i.critPct}%</strong></div>
      <div class="jcs-mini-pill"><span>\u21B7 Esquiva</span><strong style="color:#7dd3fc">${i.evasionPct}%</strong></div>
    `,j.appendChild(le),a.statSynergyNote){let Z=document.createElement("div");Z.className="jcs-syn-note",Z.textContent=`\u2726 ${a.statSynergyNote}`,j.appendChild(Z)}let he=document.createElement("button");if(he.type="button",he.className="jcs-drawer-btn",he.innerHTML=`<span>Detalhes Avan\xE7ados</span><span>${this.detailsExpanded?"\u25BE":"\u25B8"}</span>`,he.onclick=()=>{this.cb.onPlaySfx?.("click"),this.detailsExpanded=!this.detailsExpanded,this.render()},j.appendChild(he),this.detailsExpanded){let Z=document.createElement("div");Z.className="jcs-sec-list";for(let ne of Wd){let ye=i[ne.key],ue=i[ne.key]-n[ne.key],Me=document.createElement("div");Me.className="jcs-sec-item";let oe=ue!==0?` <span class="${ue>0?"jcs-delta-pos":"jcs-delta-neg"}">(${ue>0?"+":""}${ue})</span>`:"";Me.innerHTML=`<span>${ne.label}</span><strong>${ne.prefix??""}${ye}${ne.suffix??""}${oe}</strong>`,Z.appendChild(Me)}j.appendChild(Z)}return s.appendChild(j),s}buildSkillsTreeTab(e,t,a,n){let i=document.createElement("div");i.className="jcs-skills-wrap";let{baseClass:o,baseSkills:s,evoSkills:l,ultimateId:c,allSelectable:d}=this.getClassSkillLists(this.heroId,t);(!this.selectedSkillId||!d.includes(this.selectedSkillId))&&(this.selectedSkillId=d[0]??null);let p=document.createElement("div");p.className="jcs-card jcs-loadout-bar";let u=t.equippedSkills??[],f=u.filter(V=>ke[V]?.isPassive).length,h=document.createElement("div");h.className="jcs-loadout-slots";let g=document.createElement("span");g.style.cssText="font-size:11.5px;font-weight:800;color:#fae3a2;margin-right:4px",g.textContent=`${u.length}/${Ze} Slots Equipados`,h.appendChild(g);for(let V=0;V<Ze;V++){let j=u[V],N=j?e.getSkillDef(j)??ke[j]:null,U=document.createElement("button");U.type="button",U.className=`jcs-lo-slot ${N?N.isPassive?"passive":"":"empty"}`,N?(U.textContent=`${N.icon} ${N.name} \xD7`,U.title="Clique para desequipar",U.onclick=()=>{e.unequipHeroSkill(this.heroId,j),this.cb.onPlaySfx?.("undo"),this.cb.onDataChanged(),this.render()}):(U.textContent="+ Slot livre",U.disabled=!0),h.appendChild(U)}let m=document.createElement("div");m.className="jcs-ro-pts",m.textContent=`\u2726 ${t.skillPoints} ${t.skillPoints===1?"Ponto":"Pontos"} \u2022 Passiva ${f}/${Pt}`,p.append(h,m),i.appendChild(p);let S=document.createElement("div");S.className="jcs-skills-grid";let y=document.createElement("div");y.className="jcs-card jcs-tier-rail";let w=e.canEvolve(this.heroId),E=document.createElement("button");E.type="button",E.className=`jcs-tier-btn ${a.tier===1?"active":""}`,E.innerHTML=`<strong>1\xAA</strong><span>${G(o.shortName)}</span>`,E.onclick=()=>{s[0]&&(this.selectedSkillId=s[0],this.render())};let P=document.createElement("button");P.type="button",P.className=`jcs-tier-btn ${a.tier===2?"active":w?"ready":""}`,P.innerHTML=`<strong>2\xAA</strong><span>${a.tier===2?G(a.shortName):w?"Evoluir!":`Nv ${6}`}</span>`,P.onclick=()=>{a.tier===2&&l[0]?(this.selectedSkillId=l[0],this.render()):(this.evoModalOpen=!0,this.render())};let R=document.createElement("div");R.className="jcs-tier-btn locked",R.innerHTML="<strong>3\xAA</strong><span>Em Breve \u{1F512}</span>",y.append(E,P,R),S.appendChild(y);let T=document.createElement("div");T.className="jcs-card jcs-tree-canvas juno-scroll";let v=(V,j=!1)=>{let N=e.getSkillDef(V)??ke[V];if(!N)return null;let U=j?a.tier>=2?1:0:t.skills[V]??0,se=!j&&u.includes(V),le=document.createElement("button");le.type="button",le.className=`jcs-node ${this.selectedSkillId===V?"selected":""} ${U===0?"locked":""} ${j?"ult":""}`;let he=Di[N.element]??Di.physical,Z=[];return j?Z.push('<span class="jcs-pill ult">Suprema</span>'):N.isPassive?Z.push('<span class="jcs-pill pas">Passiva</span>'):Z.push('<span class="jcs-pill">Ativa</span>'),Z.push(`<span class="jcs-pill lvl">${j?"100% F\xFAria":`Lv ${U}/${za}`}</span>`),se&&Z.push('<span class="jcs-pill eq">\u2713 Equipada</span>'),le.innerHTML=`
        <span class="jcs-node-ico" style="border-color:${se?"#4ade80":he.color}">${G(N.icon)}</span>
        <span class="jcs-node-meta">
          <div class="jcs-node-name">${G(N.name)}</div>
          <div class="jcs-node-sub">${Z.join("")}</div>
        </span>
      `,le.onclick=()=>{this.cb.onPlaySfx?.("click"),this.selectedSkillId=V,this.render()},this.registerTooltip(le,()=>({skill:N,level:U,equipped:se})),le},A=document.createElement("div");A.className="jcs-tree-row",A.innerHTML=`<div class="jcs-tree-lbl">1\xAA Classe \u2022 ${G(o.name)} (2 Skills Base)</div>`;let C=document.createElement("div");C.className="jcs-node-row";for(let V of s){let j=v(V);j&&C.appendChild(j)}A.appendChild(C),T.appendChild(A);let q=document.createElement("div");q.className="jcs-connector",q.textContent="\u25BC   \u25BC",T.appendChild(q);let B=document.createElement("div");if(B.className="jcs-tree-row",a.tier===2){B.innerHTML=`<div class="jcs-tree-lbl">2\xAA Classe \u2022 ${G(a.name)} (4 Skills)</div>`;let V=document.createElement("div");V.className="jcs-node-row";for(let j of l){let N=v(j);N&&V.appendChild(N)}if(B.appendChild(V),T.appendChild(B),c){let j=document.createElement("div");j.className="jcs-connector",j.textContent="\u25BC",T.appendChild(j);let N=document.createElement("div");N.className="jcs-tree-row",N.innerHTML='<div class="jcs-tree-lbl">Arte Suprema (100% F\xFAria)</div>';let U=v(c,!0);U&&N.appendChild(U),T.appendChild(N)}}else{B.innerHTML=`<div class="jcs-tree-lbl">2\xAA Classe \u2022 Evolu\xE7\xF5es (Requer Nvl ${6})</div>`;let V=document.createElement("div");V.className="jcs-card",V.style.cssText="padding:12px;display:flex;align-items:center;justify-content:space-between;gap:10px";let[j,N]=ds(this.heroId);V.innerHTML=`
        <div style="font-size:11.5px;color:#dce6f5">
          <strong style="color:#fae3a2">${G(j.shortName)}</strong> ou <strong style="color:#fae3a2">${G(N.shortName)}</strong>
          <div style="font-size:10.5px;color:#9eb0c9;margin-top:2px">+4 novas skills + Arte Suprema (recomendado Nv ${10}; demo libera no Nv ${6}).</div>
        </div>
      `;let U=document.createElement("button");U.type="button",U.className=w?"juno-btn-gold":"juno-btn-glass",U.style.cssText="padding:7px 12px;font-size:11px;white-space:nowrap",U.textContent=w?"\u2726 Evoluir!":`\u{1F512} Nv ${t.level}/${6}`,U.onclick=()=>{this.evoModalOpen=!0,this.render()},V.appendChild(U),B.appendChild(V),T.appendChild(B)}let L=document.createElement("div");L.className="jcs-tree-row",L.innerHTML='<div class="jcs-tree-lbl" style="opacity:0.5">3\xAA Classe \u2022 Em Breve \u{1F512}</div>',T.appendChild(L),S.appendChild(T);let F=document.createElement("div");F.className="jcs-card jcs-inspector juno-scroll";let J=this.selectedSkillId?e.getSkillDef(this.selectedSkillId)??ke[this.selectedSkillId]:null;if(J){let V=!!J.isUltimate,j=V?a.tier>=2?1:0:t.skills[J.id]??0,N=Math.max(1,j),U=J.levels[N-1],se=!V&&u.includes(J.id),le=Jd(J),he=Zd(n,J,U),Z=Qd(n,U),ne=Di[J.element]??Di.physical,ye=document.createElement("div");if(ye.className="jcs-insp-head",ye.innerHTML=`
        <div class="jcs-insp-ico" style="border-color:${ne.color}">${G(J.icon)}</div>
        <div style="min-width:0;flex:1">
          <div class="jcs-insp-name">${G(J.name)}</div>
          <div class="jcs-node-sub">
            <span class="jcs-pill">${V?"Suprema":J.isPassive?"Passiva":`${U.pa} PA`}</span>
            <span class="jcs-pill" style="color:${ne.color}">${ne.label}</span>
            <span class="jcs-pill lvl">${V?"100% F\xFAria":`Lv ${j}/${za}`}</span>
          </div>
        </div>
      `,F.appendChild(ye),!V){let De=document.createElement("div");De.className="jcs-insp-actions";let Be=document.createElement("button");Be.type="button",Be.className="juno-btn-gold",Be.textContent=j>=za?"\u2713 N\xEDvel M\xE1x":j===0?"+ Aprender (1 pt)":`+ Subir Lv ${j+1}`,Be.disabled=t.skillPoints<=0||j>=za,Be.onclick=()=>{e.upgradeSkill(this.heroId,J.id)&&(this.cb.onPlaySfx?.("levelup"),this.cb.onDataChanged(),this.render())};let ht=document.createElement("button");ht.type="button",ht.className="juno-btn-glass",ht.textContent=se?"Desequipar":"Equipar",ht.disabled=j===0,ht.onclick=()=>{if(se)e.unequipHeroSkill(this.heroId,J.id),this.cb.onPlaySfx?.("undo");else{let be=e.equipHeroSkill(this.heroId,J.id);if(!be.ok&&be.reason){this.cb.onToast?.(be.reason);return}this.cb.onPlaySfx?.("equip")}this.cb.onDataChanged(),this.render()},De.append(Be,ht),F.appendChild(De)}let ue=document.createElement("div");ue.className="jcs-scale-card",ue.innerHTML=`
        <div class="jcs-scale-row"><span>Escala com:</span><strong>${le.label}</strong></div>
        <div class="jcs-scale-row" style="font-size:9.8px;color:#9eb0c9"><span>F\xF3rmula:</span><span>${le.formula}</span></div>
        ${he!==null?`<div class="jcs-scale-row"><span>Dano estimado (base):</span><strong style="color:#fca5a5">~${he}</strong></div>`:""}
        ${Z!==null?`<div class="jcs-scale-row"><span>Cura estimada (MATK):</span><strong style="color:#86efac">+${Z} HP</strong></div>`:""}
        <div class="jcs-scale-row"><span>Cr\xEDtico via SOR:</span><strong style="color:${he!==null?"#fde047":"#94a3b8"}">${he!==null?`${n.critPct}% (1.5\xD7 dano)`:"N\xE3o aplic\xE1vel"}</strong></div>
      `,F.appendChild(ue);let Me=document.createElement("p");Me.className="jcs-insp-desc",Me.textContent=J.desc,F.appendChild(Me);let oe=document.createElement("div");oe.className="jcs-insp-lvls";let He=V?1:3;for(let De=0;De<He;De++){let Be=document.createElement("div");Be.className=`jcs-insp-lvl ${N===De+1?"cur":""}`,Be.innerHTML=`<span>Lv ${De+1}</span><span>${G(J.levels[De].summary)}</span>`,oe.appendChild(Be)}F.appendChild(oe);let Qe=document.createElement("div");Qe.className="jcs-preview-mount",F.appendChild(Qe),requestAnimationFrame(()=>{Qe.isConnected&&(this.previewWidget=new Hi(Qe),this.previewWidget.setSkill(J,N,a.sprite))})}return S.appendChild(F),i.appendChild(S),i}buildCardsTab(e,t,a){let n=document.createElement("div");n.className="jcs-cards-wrap juno-scroll";let i=document.createElement("div");i.className="jcs-sec-title";let o=t.equippedCards??[null,null,null],s=o.filter(p=>p&&We[p]?.rarity==="epic").length;i.innerHTML=`
      <span>Slots de Cartas (Clique em um slot para selecionar)</span>
      <span style="font-size:11px;color:#cbd5e1">Boss/\xC9pica: <strong style="color:#f472b6">${s}/${ms}</strong> \u2022 HP ${a.maxHp} \u2022 ATK ${a.atk} \u2022 MATK ${a.matk}</span>
    `,n.appendChild(i);let l=document.createElement("div");l.className="jcs-card-slots";for(let p=0;p<3;p++){let u=p,f=o[u],h=f?We[f]:null,g=document.createElement("div");g.className=`jcs-card-slot ${this.selectedCardSlot===u?"active":""}`,h?(g.style.borderColor=this.selectedCardSlot===u?"#fde047":`${h.accent}99`,g.innerHTML=`
          <span style="font-size:26px">${G(h.icon)}</span>
          <div style="flex:1;min-width:0">
            <div style="font-size:9.5px;color:#9eb0c9">Slot ${u+1} \u2022 ${Jt[h.rarity]}</div>
            <div style="font-size:12.5px;font-weight:800;color:${h.accent}">${G(h.name)}</div>
            <div style="font-size:10.5px;color:#86efac">${G($i(h.effects))}</div>
          </div>
          <button type="button" class="juno-btn-glass" style="padding:4px 8px;font-size:10.5px">\xD7</button>
        `,g.querySelector("button").onclick=m=>{m.stopPropagation(),e.unequipHeroCard(this.heroId,u),this.cb.onPlaySfx?.("undo"),this.cb.onDataChanged(),this.render()}):g.innerHTML=`
          <span style="font-size:24px;opacity:0.38">\u{1F0CF}</span>
          <div>
            <div style="font-size:10px;color:#9eb0c9">Slot ${u+1}</div>
            <div style="font-size:12px;color:#64748b">Vazio \u2014 selecione uma carta abaixo</div>
          </div>
        `,g.onclick=()=>{this.selectedCardSlot=u,this.cb.onPlaySfx?.("click"),this.render()},l.appendChild(g)}n.appendChild(l);let c=document.createElement("div");c.className="jcs-sec-title",c.textContent="Cole\xE7\xE3o de Cartas",n.appendChild(c);let d=document.createElement("div");d.className="jcs-card-grid";for(let p of go){let u=We[p];if(!u)continue;let f=e.save.ownedCards?.[p]??0,h=Mn(e.save,p),g=Math.max(0,f-h),m=document.createElement("div");m.className="jcs-card jcs-inv-card",m.style.opacity=f>0?"1":"0.48",m.style.borderColor=`${u.accent}66`,m.innerHTML=`
        <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
          <div style="display:flex;align-items:center;gap:7px">
            <span style="font-size:22px">${G(u.icon)}</span>
            <div>
              <div style="font-size:12px;font-weight:800;color:${u.accent}">${G(u.name)}</div>
              <div style="font-size:9.5px;color:#9eb0c9">${Jt[u.rarity]}${u.rarity==="epic"?" \u2022 M\xE1x 1/her\xF3i":""}</div>
            </div>
          </div>
          <span class="jcs-pill">${g}/${f}</span>
        </div>
        <div style="font-size:10.5px;color:#86efac;font-weight:700">${G($i(u.effects))}</div>
        <div style="font-size:10.5px;color:#cbd5e1;line-height:1.3">${G(u.desc)}</div>
      `;let S=document.createElement("button");S.type="button",S.className=g>0?"juno-btn-gold":"juno-btn-glass",S.style.cssText="padding:5px 10px;font-size:11px;margin-top:auto",S.textContent=f===0?"N\xE3o obtida":g>0?`Equipar no Slot ${this.selectedCardSlot+1}`:"Transferir",S.disabled=f===0,S.onclick=()=>{let y=e.equipHeroCard(this.heroId,this.selectedCardSlot,p,!0);if(!y.ok){this.cb.onToast?.(y.reason??"N\xE3o foi poss\xEDvel equipar a carta.");return}this.cb.onPlaySfx?.("equip"),this.cb.onDataChanged(),this.render()},m.appendChild(S),d.appendChild(m)}return n.appendChild(d),n}buildEquipPickerModal(e,t,a,n,i,o){let s=document.createElement("div");s.className="jcs-modal-backdrop",s.onclick=u=>{u.target===s&&(this.openEquipPickerSlot=null,this.render())};let l=document.createElement("div");l.className="jcs-modal";let c=(e.save.ownedEquipment??[]).filter(u=>{let f=st(u.instanceId,e.save.ownedEquipment);return f&&ln(a.id,f.def,n).ok}).sort((u,f)=>(fl[f.rarity]??0)-(fl[u.rarity]??0)),d=c.length===1?"1 item compat\xEDvel":`${c.length} itens compat\xEDveis`;if(l.innerHTML=`
      <div class="jcs-sec-title">
        <span>${ul[n]} ${Bs[n]} \u2014 ${d}</span>
        <button type="button" class="juno-btn-glass jcs-close-modal" style="padding:4px 10px;font-size:11px">Fechar</button>
      </div>
    `,l.querySelector(".jcs-close-modal").onclick=()=>{this.openEquipPickerSlot=null,this.render()},t.equipped?.[n]){let u=document.createElement("button");u.type="button",u.className="juno-btn-glass",u.style.cssText="padding:6px 10px;font-size:11px;align-self:flex-start",u.textContent="\xD7 Remover item equipado neste slot",u.onclick=()=>{e.unequipHeroSlot(this.heroId,n),this.openEquipPickerSlot=null,this.cb.onPlaySfx?.("undo"),this.cb.onDataChanged(),this.render()},l.appendChild(u)}let p=document.createElement("div");p.className="jcs-picker-list juno-scroll";for(let u of c){let f=st(u.instanceId,e.save.ownedEquipment);if(!f)continue;let h=Tn(e.save,u.instanceId),g=h?.heroId===this.heroId&&h?.slot===n,m=fa(f.def.id,f.rarity),S={...t,equipped:{...t.equipped,[n]:u.instanceId}};f.def.kind==="weapon2h"&&(S.equipped.offHand=null);let y=It(this.heroId,S,o,e.save.ownedEquipment),w=y.atk-i.atk,E=y.matk-i.matk,P=y.def-i.def,R=y.rangedAtk-i.rangedAtk,T=[];w&&T.push(`${w>0?"+":""}${w} ATK`),E&&T.push(`${E>0?"+":""}${E} MATK`),R&&T.push(`${R>0?"+":""}${R} DIST`),P&&T.push(`${P>0?"+":""}${P} DEF`);let v=document.createElement("div");v.className="jcs-picker-row",v.style.borderColor=`${yt[f.rarity]}66`;let A=h&&!g?` \u2022 Em ${Ne[e.save.heroes[h.heroId]?.classId??Je[h.heroId]]?.shortName??h.heroId}`:"";v.innerHTML=`
        <div style="display:flex;align-items:center;gap:9px;min-width:0">
          <span class="jcs-slot-ico" style="border-color:${yt[f.rarity]}">${G(f.def.icon)}</span>
          <div style="min-width:0">
            <div style="font-size:12px;font-weight:800;color:${yt[f.rarity]}">${G(f.def.name)} <span style="font-size:9.5px;color:#9eb0c9">(${Gd[f.def.kind]}${A})</span></div>
            <div style="font-size:10.5px;color:#86efac">${G($i(m))}</div>
            ${T.length>0&&!g?`<div style="font-size:10px;color:#fde047">Varia\xE7\xE3o: ${T.join(" \u2022 ")}</div>`:""}
          </div>
        </div>
      `;let C=document.createElement("button");C.type="button",C.className=g?"juno-btn-glass":"juno-btn-gold",C.style.cssText="padding:5px 12px;font-size:11px;white-space:nowrap",C.textContent=g?"\u2713 Equipado":"Equipar",C.disabled=g,C.onclick=()=>{let q=e.equipHeroItem(this.heroId,u.instanceId,n);if(!q.ok){this.cb.onToast?.(q.reason??"N\xE3o foi poss\xEDvel equipar.");return}this.openEquipPickerSlot=null,this.cb.onPlaySfx?.("equip"),this.cb.onDataChanged(),this.render()},v.appendChild(C),p.appendChild(v)}if(c.length===0){let u=document.createElement("div");u.style.cssText="font-size:12px;color:#9eb0c9;padding:12px;text-align:center",u.textContent="Nenhum item compat\xEDvel com este slot e classe.",p.appendChild(u)}return l.appendChild(p),s.appendChild(l),s}buildEvolutionModal(e,t,a){let n=document.createElement("div");n.className="jcs-modal-backdrop",n.onclick=l=>{l.target===n&&(this.evoModalOpen=!1,this.render())};let i=document.createElement("div");i.className="jcs-modal";let o=t.level>=6;i.innerHTML=`
      <div class="jcs-sec-title">
        <span>\u2726 Evolu\xE7\xE3o de Classe</span>
        <button type="button" class="juno-btn-glass jcs-close-modal" style="padding:4px 10px;font-size:11px">Fechar</button>
      </div>
      <div style="font-size:11px;color:#cbd5e1">
        Recomendado: Nvl ${10} \u2022 Nesta demo liberado no Nvl ${6} (atual: <strong>Nvl ${t.level}</strong>).
      </div>
    `,i.querySelector(".jcs-close-modal").onclick=()=>{this.evoModalOpen=!1,this.render()};let s=document.createElement("div");s.className="jcs-evo-grid";for(let l of ds(this.heroId)){let c=a.id===l.id,d=[];for(let m of pl){let S=st(t.equipped?.[m],e.save.ownedEquipment);S&&!ln(l.id,S.def,m).ok&&d.push(S.def.name)}let p=document.createElement("div");p.className="jcs-card jcs-evo-card",p.style.borderColor=c?"#4ade80":`${l.accent}88`;let u=Wa[l.sprite]??"";p.innerHTML=`
        ${u?`<img src="${G(u)}" alt="${G(l.name)}" />`:""}
        <div style="text-align:center;font-family:var(--juno-font-title,Georgia,serif);font-size:15px;font-weight:700;color:${l.accent}">${G(l.name)}</div>
        <div style="text-align:center;font-size:10.5px;color:#9eb0c9">${G(l.role)}</div>
        <div style="font-size:11px;color:#dce6f5;line-height:1.3">${G(l.tagline)}</div>
        ${d.length>0?`<div style="font-size:10px;color:#fbbf24;background:rgba(180,83,9,0.22);border:1px solid rgba(251,191,36,0.4);border-radius:6px;padding:4px 7px">\u26A0 Desequipa: ${G(d.join(", "))}</div>`:""}
      `;let f=document.createElement("div");f.style.cssText="display:flex;flex-wrap:wrap;gap:4px";let h=l.passiveId?[...l.skills,l.passiveId]:[...l.skills];for(let m of h){let S=e.getSkillDef(m)??ke[m];if(!S)continue;let y=document.createElement("span");y.className="jcs-pill",y.textContent=`${S.icon} ${S.name}`,f.appendChild(y)}p.appendChild(f);let g=document.createElement("button");g.type="button",g.className=c?"juno-btn-glass":"juno-btn-gold",g.style.cssText="padding:7px 12px;font-size:11.5px;margin-top:auto",g.textContent=c?"\u2713 Classe Ativa":o?a.tier===1?"\u2726 Evoluir":"\u21C4 Trocar Ramo":`\u{1F512} Nvl ${6}`,g.disabled=c||!o,g.onclick=()=>{e.evolveClass(this.heroId,l.id)&&(this.evoModalOpen=!1,this.selectedSkillId=null,this.cb.onPlaySfx?.("levelup"),this.cb.onDataChanged(),this.cb.onToast?.(`Classe alterada para ${l.name}!`),this.render())},p.appendChild(g),s.appendChild(p)}return i.appendChild(s),n.appendChild(i),n}buildUnsavedModal(){let e=document.createElement("div");e.className="jcs-modal-backdrop";let t=document.createElement("div");return t.className="jcs-modal",t.style.maxWidth="420px",t.innerHTML=`
      <div class="jcs-sec-title"><span>Pontos RO n\xE3o confirmados</span></div>
      <div style="font-size:12px;color:#dce6f5;line-height:1.4">
        Voc\xEA ajustou atributos sem clicar em <strong>Confirmar Pontos</strong>. Deseja descartar as altera\xE7\xF5es?
      </div>
      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:6px">
        <button type="button" class="juno-btn-glass jcs-stay" style="padding:6px 12px;font-size:11.5px">Continuar Editando</button>
        <button type="button" class="juno-btn-gold jcs-discard" style="padding:6px 12px;font-size:11.5px">Descartar</button>
      </div>
    `,t.querySelector(".jcs-stay").onclick=()=>{this.pendingLeaveAction=null,this.render()},t.querySelector(".jcs-discard").onclick=()=>{let a=this.pendingLeaveAction;this.pendingLeaveAction=null,this.draftRoStats=null,a?.()},e.appendChild(t),e}};var gl="juno-stage-preview-css",Ja="stagePreviewOverlay";function js(r){let e=Object.keys(r),t=["h1","h2","h3","h4","h5"];return[...t.filter(a=>e.includes(a)),...e.filter(a=>!t.includes(a))]}function _i(r,e){return r.x!==e.x||r.y!==e.y?!1:r.layerId&&e.layerId?r.layerId===e.layerId:!0}var tc=`
/* \u2500\u2500 Cr\xF4nicas de Juno: Tela 5 \u2014 Preview da Fase & Respawn \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
#${Ja} {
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
#${Ja}.hidden {
  display: none !important;
}
#${Ja} * {
  box-sizing: border-box;
}
#${Ja} :where(button):focus-visible {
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
  #${Ja} { padding: 8px 10px 10px; }
  .jsp-dock-body { flex-direction: column; align-items: stretch; }
  .jsp-play-btn { width: 100%; height: 44px; }
}
`,Oi=class{constructor(e){k(this,"cb");k(this,"overlay");k(this,"visible",!1);k(this,"engine",null);k(this,"stage",null);k(this,"maxDeploy",3);k(this,"deployTiles",[]);k(this,"deployment",[]);k(this,"lastDeployment",[]);k(this,"selectedHeroId",null);k(this,"draggedHeroId",null);k(this,"keyBound",!1);k(this,"onWindowKeyDown",e=>{this.visible&&(document.querySelector(".jc-help-backdrop, dialog[open]")||e.key==="Escape"&&(e.preventDefault(),e.stopPropagation(),this.cb.onPlaySfx?.("click"),this.cb.onBackToMap()))});this.cb=e,this.ensureStyles(),this.overlay=this.buildOverlay(),document.body.appendChild(this.overlay)}ensureStyles(){if(ct(),document.getElementById(gl))return;let e=document.createElement("style");e.id=gl,e.textContent=tc,document.head.appendChild(e)}buildOverlay(){let e=document.getElementById(Ja);e&&e.remove();let t=document.createElement("div");return t.id=Ja,t.className="hidden",t}bindKeys(e){e&&!this.keyBound?(window.addEventListener("keydown",this.onWindowKeyDown,!0),this.keyBound=!0):!e&&this.keyBound&&(window.removeEventListener("keydown",this.onWindowKeyDown,!0),this.keyBound=!1)}resolveStageDeployTiles(e,t){let a=Array.isArray(t.deployTiles)&&t.deployTiles.length>0?t.deployTiles:t.spawns.filter(o=>o.team==="hero").map(o=>({x:o.x,y:o.y,layerId:o.layerId})),n=[],i=new Set;for(let o of a){let s=ze(t,o.x,o.y,o.layerId,e.state.elevMap);if(!s||s.blocked)continue;let l=s.layerId||void 0,c=Te(s.x,s.y,l);i.has(c)||(i.add(c),n.push(l?{x:s.x,y:s.y,layerId:l}:{x:s.x,y:s.y}))}return n}findDeployTile(e){return this.deployTiles.find(t=>_i(t,e))??null}filterValidLastDeployment(e){if(!this.engine||!Array.isArray(e)||e.length===0)return[];let t=this.engine.save.heroes,a=new Set,n=new Set,i=[];for(let o of e){if(!o||!t[o.heroId]||a.has(o.heroId))continue;let s=this.findDeployTile({x:o.x,y:o.y,layerId:o.layerId});if(!s)continue;let l=Te(s.x,s.y,s.layerId);if(!n.has(l)&&(a.add(o.heroId),n.add(l),i.push({heroId:o.heroId,x:s.x,y:s.y,...s.layerId?{layerId:s.layerId}:{}}),i.length>=this.maxDeploy))break}return i}pickFirstUnplacedHeroId(){return this.engine?js(this.engine.save.heroes).find(t=>!this.deployment.some(a=>a.heroId===t))??null:null}notifySelectionChanged(){this.cb.onSelectHeroChanged?.(this.selectedHeroId)}notifyDeploymentChanged(){this.cb.onDeploymentChanged?.(this.getDeployment())}syncCardSelectionClasses(){this.overlay.querySelectorAll(".jsp-hero-card").forEach(e=>{let t=e.dataset.heroId??null,a=!!(t&&this.selectedHeroId===t);e.classList.toggle("selected",a),e.classList.toggle("dragging",!!(t&&this.draggedHeroId===t))})}show(e,t,a){this.engine=e,this.stage=t,this.maxDeploy=Math.max(1,t.maxDeploy??3),this.deployTiles=this.resolveStageDeployTiles(e,t),this.lastDeployment=(a??e.save.lastDeployment??[]).map(i=>({...i}));let n=this.filterValidLastDeployment(this.lastDeployment);this.deployment=n,this.deployment.length===0&&this.populateAutoDeployment(!1),this.draggedHeroId=null,this.selectedHeroId=this.deployment.length<this.maxDeploy?this.pickFirstUnplacedHeroId():null,this.visible=!0,this.overlay.classList.remove("hidden"),this.bindKeys(!0),this.render()}hide(){this.visible=!1,this.draggedHeroId=null,this.overlay.classList.add("hidden"),this.bindKeys(!1)}isVisible(){return this.visible}getDeployment(){return this.deployment.map(e=>({...e}))}getDeployTiles(){return this.deployTiles.map(e=>({...e}))}getSelectedHeroId(){return this.selectedHeroId}removeHero(e){let t=this.deployment.findIndex(a=>a.heroId===e);return t===-1?!1:(this.deployment.splice(t,1),this.selectedHeroId=e,this.cb.onPlaySfx?.("undo"),this.notifyDeploymentChanged(),this.notifySelectionChanged(),this.render(),!0)}populateAutoDeployment(e){if(!this.engine||!this.stage)return;if(e){let i=this.filterValidLastDeployment(this.lastDeployment);this.deployment.length===0&&i.length>0&&(this.deployment=i)}let t=new Set(this.deployment.map(i=>i.heroId)),a=new Set(this.deployment.map(i=>Te(i.x,i.y,i.layerId))),n=js(this.engine.save.heroes);if(this.deployment.length===0)for(let i of n){if(this.deployment.length>=this.maxDeploy)break;let o=this.stage.spawns.find(c=>c.team==="hero"&&c.id===i);if(!o)continue;let s=this.findDeployTile({x:o.x,y:o.y,layerId:o.layerId});if(!s)continue;let l=Te(s.x,s.y,s.layerId);a.has(l)||(t.add(i),a.add(l),this.deployment.push({heroId:i,x:s.x,y:s.y,...s.layerId?{layerId:s.layerId}:{}}))}for(let i of n){if(this.deployment.length>=this.maxDeploy)break;if(t.has(i))continue;let o=this.deployTiles.find(s=>!a.has(Te(s.x,s.y,s.layerId)));if(!o)break;t.add(i),a.add(Te(o.x,o.y,o.layerId)),this.deployment.push({heroId:i,x:o.x,y:o.y,...o.layerId?{layerId:o.layerId}:{}})}}applyAutoDeployment(){!this.engine||!this.stage||(this.populateAutoDeployment(!0),this.selectedHeroId=this.deployment.length<this.maxDeploy?this.pickFirstUnplacedHeroId():null,this.cb.onPlaySfx?.("equip"),this.notifyDeploymentChanged(),this.notifySelectionChanged(),this.render())}clearDeployment(){!this.engine||this.deployment.length===0||(this.deployment=[],this.selectedHeroId=this.pickFirstUnplacedHeroId(),this.cb.onPlaySfx?.("undo"),this.notifyDeploymentChanged(),this.notifySelectionChanged(),this.render())}placeOrSwapHeroOnTile(e,t){if(!this.engine||!this.engine.save.heroes[e])return!1;let a=this.deployment.find(i=>i.heroId===e)??null,n=this.deployment.find(i=>_i({x:i.x,y:i.y,layerId:i.layerId},t))??null;if(n&&a&&n.heroId===a.heroId)return this.selectedHeroId=null,this.cb.onPlaySfx?.("click"),this.notifySelectionChanged(),this.render(),!0;if(n&&a){let i=a.x,o=a.y,s=a.layerId;a.x=n.x,a.y=n.y,a.layerId=n.layerId,n.x=i,n.y=o,n.layerId=s,this.selectedHeroId=null}else if(n&&!a)n.heroId=e,this.selectedHeroId=this.deployment.length<this.maxDeploy?this.pickFirstUnplacedHeroId():null;else if(!n&&a)a.x=t.x,a.y=t.y,a.layerId=t.layerId,this.selectedHeroId=null;else{if(this.deployment.length>=this.maxDeploy)return this.cb.onToast?.(`Limite de ${this.maxDeploy} her\xF3is atingido! Clique num her\xF3i em campo para trocar ou remova com bot\xE3o direito.`),!1;this.deployment.push({heroId:e,x:t.x,y:t.y,...t.layerId?{layerId:t.layerId}:{}}),this.selectedHeroId=this.deployment.length<this.maxDeploy?this.pickFirstUnplacedHeroId():null}return this.cb.onPlaySfx?.("equip"),this.notifyDeploymentChanged(),this.notifySelectionChanged(),this.render(),!0}handleCanvasClick(e){if(!this.visible||!e||!this.engine)return!1;let t=this.deployment.find(n=>_i({x:n.x,y:n.y,layerId:n.layerId},e))??null;if(t&&!this.selectedHeroId)return this.selectedHeroId=t.heroId,this.cb.onPlaySfx?.("click"),this.notifySelectionChanged(),this.render(),!0;let a=this.findDeployTile(e);return a?this.selectedHeroId?this.placeOrSwapHeroOnTile(this.selectedHeroId,a):(this.cb.onToast?.("Selecione um her\xF3i na barra inferior (ou arraste at\xE9 um tile azul)."),!1):(this.selectedHeroId&&this.cb.onToast?.("Posicione nos tiles azuis de respawn."),!1)}handleCanvasRightClick(e){if(!this.visible||!e)return!1;let t=this.deployment.find(a=>_i({x:a.x,y:a.y,layerId:a.layerId},e));return t?this.removeHero(t.heroId):!1}handleCanvasDrop(e,t){let a=t||this.draggedHeroId||this.selectedHeroId;if(this.draggedHeroId=null,!this.visible||!e||!a)return this.syncCardSelectionClasses(),!1;let n=this.findDeployTile(e);return n?this.placeOrSwapHeroOnTile(a,n):(this.cb.onToast?.("Solte o her\xF3i em um tile azul de respawn."),this.syncCardSelectionClasses(),!1)}render(){if(!this.engine||!this.stage)return;let e=this.engine,t=this.stage,a=e.save,n=this.deployment.length,i=pt(t.name)||t.name,o=js(a.heroes),s=n===0?"empty":n>=this.maxDeploy?"full":"",l=o.map(c=>{let d=a.heroes[c],p=e.getHeroClass(c),u=this.deployment.some(g=>g.heroId===c),f=this.selectedHeroId===c,h=u?f?"Em campo, selecionado":"Em campo":f?"Selecionado":"Dispon\xEDvel";return`
          <div
            class="jsp-hero-card ${u?"placed":""} ${f?"selected":""}"
            data-hero-id="${G(c)}"
            draggable="true"
            role="button"
            tabindex="0"
            aria-pressed="${f?"true":"false"}"
            aria-label="${G(`${p.name} LV ${d.level} \u2014 ${h}`)}"
            title="${G(`${p.name} \u2022 LV ${d.level}`)}"
            style="--cls-accent:${G(p.accent)}"
          >
            <div class="jsp-card-visual">
              <img class="jsp-portrait" src="${G(St[p.portrait])}" alt="${G(p.name)}" draggable="false" />
              <span class="jsp-card-lvl">LV ${d.level}</span>
            </div>
            ${u?`<button type="button" class="jsp-remove-btn" data-remove-hero="${G(c)}" aria-label="Remover ${G(p.name)} do campo" title="Remover do campo">\xD7</button>`:""}
          </div>
        `}).join("");this.overlay.innerHTML=`
      <header class="jsp-top">
        <div class="jsp-top-left">
          <button id="jspBackBtn" type="button" class="jsp-back-btn">
            <span>\u2190</span>
            <span>Mapa</span>
          </button>
          <div class="jsp-stage-info">
            <h1 class="jsp-stage-title">${G(i)}</h1>
          </div>
        </div>

        <div class="jsp-top-right">
          <div class="jsp-counter ${s}" aria-live="polite">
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
    `,this.overlay.querySelector("#jspBackBtn")?.addEventListener("click",()=>{this.cb.onPlaySfx?.("click"),this.cb.onBackToMap()}),this.overlay.querySelector("#jspSquadBtn")?.addEventListener("click",()=>{this.cb.onPlaySfx?.("click"),this.cb.onOpenSquad?.()}),this.overlay.querySelector("#jspClearBtn")?.addEventListener("click",()=>{this.clearDeployment()}),this.overlay.querySelector("#jspAutoBtn")?.addEventListener("click",()=>{this.applyAutoDeployment()}),this.overlay.querySelector("#jspPlayBtn")?.addEventListener("click",()=>{this.deployment.length!==0&&(this.cb.onPlaySfx?.("click"),this.cb.onPlayBattle(this.getDeployment()))}),this.overlay.querySelectorAll("[data-remove-hero]").forEach(c=>{c.addEventListener("click",d=>{d.stopPropagation();let p=c.dataset.removeHero;p&&this.removeHero(p)})}),this.overlay.querySelectorAll(".jsp-hero-card").forEach(c=>{let d=c.dataset.heroId;if(!d)return;let p=()=>{this.selectedHeroId=this.selectedHeroId===d?null:d,this.cb.onPlaySfx?.("click"),this.notifySelectionChanged(),this.render()};c.addEventListener("click",()=>{p()}),c.addEventListener("keydown",u=>{if(u.key==="Enter"||u.key===" "){if(u.target!==c)return;u.preventDefault(),p()}}),c.addEventListener("dragstart",u=>{this.draggedHeroId=d,this.selectedHeroId=d,u.dataTransfer&&(u.dataTransfer.setData("text/plain",d),u.dataTransfer.effectAllowed="move"),this.syncCardSelectionClasses(),this.notifySelectionChanged()}),c.addEventListener("dragend",()=>{this.draggedHeroId=null,this.syncCardSelectionClasses()})})}};var bl="juno-campaign-flow-css",Vi="campaignFlowOverlay",Ni=224,yl=128,Fi=72,ac=`
/* \u2500\u2500 Tactics Ogre: Reborn Inspired Warren Report & Cartography Studio \u2500\u2500 */
#${Vi} {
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
#${Vi}.hidden {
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
  width: ${Ni}px;
  height: ${yl}px;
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
  top: ${Fi-9}px;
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
  background: #131c2e url('./assets/bg/world-map-juno.jpg') center/cover no-repeat;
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
`,zi=class{constructor(e){k(this,"cb");k(this,"root");k(this,"visible",!1);k(this,"stages",[]);k(this,"projectStageIds",new Set);k(this,"graph",_t());k(this,"viewMode","flow");k(this,"selectedId",null);k(this,"linkingFromId",null);k(this,"dirty",!1);k(this,"saving",!1);k(this,"dragNodeId",null);k(this,"dragStartMouseX",0);k(this,"dragStartMouseY",0);k(this,"dragOrigX",0);k(this,"dragOrigY",0);k(this,"dragMoved",!1);k(this,"wireStartId",null);k(this,"wirePointerX",0);k(this,"wirePointerY",0);k(this,"mapDragId",null);k(this,"mapDragMoved",!1);k(this,"onGlobalPointerMove",e=>{if(this.visible){if(this.dragNodeId){let t=e.clientX-this.dragStartMouseX,a=e.clientY-this.dragStartMouseY;(Math.abs(t)>4||Math.abs(a)>4)&&(this.dragMoved=!0);let n=this.graph.nodes.find(i=>i.stageId===this.dragNodeId);if(n){n.flowX=Math.max(16,Math.min(1520-Ni-16,Math.round(this.dragOrigX+t))),n.flowY=Math.max(16,Math.min(760-yl-16,Math.round(this.dragOrigY+a)));let i=this.root.querySelector(`.cfs-node-card[data-node-id="${CSS.escape(n.stageId)}"]`);i&&(i.style.left=`${n.flowX}px`,i.style.top=`${n.flowY}px`,i.classList.add("dragging")),this.updateFlowEdgesInDom()}return}if(this.wireStartId){let t=this.root.querySelector("#cfsFlowBoard");if(t){let a=t.getBoundingClientRect();this.wirePointerX=e.clientX-a.left,this.wirePointerY=e.clientY-a.top,this.updateFlowEdgesInDom()}return}if(this.mapDragId){let t=this.root.querySelector("#cfsMapStage"),a=this.graph.nodes.find(n=>n.stageId===this.mapDragId);if(t&&a){let n=t.getBoundingClientRect(),i=(e.clientX-n.left)/Math.max(1,n.width)*100,o=(e.clientY-n.top)/Math.max(1,n.height)*100;a.mapX=Math.max(4,Math.min(96,Math.round(i*10)/10)),a.mapY=Math.max(8,Math.min(90,Math.round(o*10)/10)),this.mapDragMoved=!0;let s=this.root.querySelector(`.cfs-map-pin[data-map-id="${CSS.escape(a.stageId)}"]`);s&&(s.style.left=`${a.mapX}%`,s.style.top=`${a.mapY}%`,s.classList.add("dragging")),this.updateMapRoutesInDom();let l=this.root.querySelector("#cfsCoordsReadout");l&&(l.textContent=`X ${a.mapX.toFixed(1)}% \u2022 Y ${a.mapY.toFixed(1)}%`)}}}});k(this,"onGlobalPointerUp",e=>{if(this.visible){if(this.dragNodeId){let t=this.dragMoved,a=this.dragNodeId;this.dragNodeId=null,this.dragMoved=!1,this.root.querySelectorAll(".cfs-node-card.dragging").forEach(n=>n.classList.remove("dragging")),t&&(this.markDirty(!0),this.render(),this.announce(`N\xF3 ${a} reposicionado.`));return}if(this.wireStartId){let t=this.wireStartId;this.wireStartId=null;let i=document.elementFromPoint(e.clientX,e.clientY)?.closest("[data-node-id]")?.dataset.nodeId??null;if(i&&i!==t){let o=pi(this.graph,t,i);o.ok?(this.graph=o.graph,this.cb.onPlaySfx?.("equip"),this.markDirty(),this.announce("Rota conectada.")):(this.cb.onToast?.(o.reason??"N\xE3o foi poss\xEDvel ligar estas fases.",2800),this.render())}else this.updateFlowEdgesInDom();return}if(this.mapDragId){let t=this.mapDragMoved,a=this.mapDragId;this.mapDragId=null,this.mapDragMoved=!1,this.root.querySelectorAll(".cfs-map-pin.dragging").forEach(n=>n.classList.remove("dragging")),t&&(this.markDirty(!0),this.render(),this.announce(`Posi\xE7\xE3o no mapa de ${a} atualizada.`))}}});this.cb=e,this.ensureStyles(),this.root=this.buildRoot(),document.body.appendChild(this.root),window.addEventListener("pointermove",this.onGlobalPointerMove),window.addEventListener("pointerup",this.onGlobalPointerUp),window.addEventListener("pointercancel",this.onGlobalPointerUp)}ensureStyles(){if(ct(),document.getElementById(bl))return;let e=document.createElement("style");e.id=bl,e.textContent=ac,document.head.appendChild(e)}buildRoot(){let e=document.getElementById(Vi);e&&e.remove();let t=document.createElement("div");return t.id=Vi,t.className="hidden",t}show(e){if(this.stages=[...e.stages],this.projectStageIds=new Set(e.projectStageIds??[]),this.graph=Rt(e.graph),this.viewMode=e.initialView??this.viewMode,e.focusStageId&&this.graph.nodes.some(t=>t.stageId===e.focusStageId))this.selectedId=e.focusStageId;else if(!this.selectedId||!this.graph.nodes.some(t=>t.stageId===this.selectedId)){let t=ba(this.graph);this.selectedId=t[0]?.stageId??null}this.linkingFromId=null,this.dirty=!1,this.visible=!0,this.root.classList.remove("hidden"),this.render()}updateData(e){this.stages=[...e.stages],e.projectStageIds&&(this.projectStageIds=new Set(e.projectStageIds)),e.graph&&(this.graph=Rt(e.graph)),e.focusStageId&&(this.selectedId=e.focusStageId),this.visible&&this.render()}hide(){this.visible=!1,this.linkingFromId=null,this.dragNodeId=null,this.wireStartId=null,this.mapDragId=null,this.root.classList.add("hidden")}isVisible(){return this.visible}getStageById(e){return this.stages.find(t=>t.id===e)}getThumb(e){if(e?.paintedBackdrop?.imageUrl)return e.paintedBackdrop.imageUrl;if(e&&ta[e.id]){if(e.id==="cliff-of-harpies")return"./assets/bg/stage1-penhasco-clean.jpg";if(e.id==="broken-wind-bridge")return"./assets/bg/stage2-ponte-clean.jpg";if(e.id==="shattered-sky-altar")return"./assets/bg/stage3-altar-clean.jpg"}return"./assets/bg/stage1-penhasco-clean.jpg"}announce(e){let t=this.root.querySelector(".cfs-sr-live");t&&(t.textContent=e)}markDirty(e=!1){this.dirty=!0;let t=this.root.querySelector("#cfsDirtyPill");t&&(t.textContent="\u25CF Altera\xE7\xF5es n\xE3o salvas",t.classList.add("dirty")),e||this.render()}async handleSave(){if(this.saving)return;this.saving=!0,this.cb.onPlaySfx?.("equip");let e=await kr(this.graph);this.saving=!1,e.ok?(this.dirty=!1,this.cb.onGraphSaved(Rt(this.graph)),this.cb.onToast?.(e.savedToDisk?"\u{1F4BE} Fluxograma e mapa salvos em assets/stages/campaign.json!":"\u{1F4BE} Fluxograma salvo localmente no navegador!",3200),this.render()):this.cb.onToast?.(`Falha ao salvar campanha: ${e.error??"erro desconhecido"}`,3500)}buildBezier(e,t,a,n){let i=Math.max(55,Math.abs(a-e)*.45);return{d:`M ${e} ${t} C ${e+i} ${t}, ${a-i} ${n}, ${a} ${n}`,mx:(e+a)/2,my:(t+n)/2}}updateFlowEdgesInDom(){let e=this.root.querySelector("#cfsEdgesSvg");if(!e)return;let t=new Map(this.graph.nodes.map(n=>[n.stageId,n])),a=`
      <defs>
        <marker id="cfsArrow" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#f7d98b" />
        </marker>
      </defs>
    `;for(let n of this.graph.nodes)for(let i of n.nextIds){let o=t.get(i);if(!o)continue;let s=n.flowX+Ni,l=n.flowY+Fi,c=o.flowX,d=o.flowY+Fi,{d:p,mx:u,my:f}=this.buildBezier(s,l,c,d);a+=`
          <g class="cfs-edge-group" data-edge-from="${G(n.stageId)}" data-edge-to="${G(i)}">
            <path d="${p}" class="cfs-edge-hit" />
            <path d="${p}" class="cfs-edge-shadow" />
            <path d="${p}" class="cfs-edge-path" marker-end="url(#cfsArrow)" />
            <circle cx="${u}" cy="${f}" r="9.5" class="cfs-edge-del-bg" />
            <text x="${u}" y="${f}" class="cfs-edge-del-txt">\xD7</text>
          </g>
        `}if(this.wireStartId){let n=t.get(this.wireStartId);if(n){let{d:i}=this.buildBezier(n.flowX+Ni,n.flowY+Fi,this.wirePointerX,this.wirePointerY);a+=`<path d="${i}" class="cfs-wire-draft" />`}}e.innerHTML=a,e.querySelectorAll(".cfs-edge-group").forEach(n=>{n.addEventListener("click",i=>{i.stopPropagation();let o=n.dataset.edgeFrom,s=n.dataset.edgeTo;!o||!s||(this.cb.onPlaySfx?.("undo"),this.graph=ys(this.graph,o,s),this.markDirty())})})}updateMapRoutesInDom(){let e=this.root.querySelector("#cfsMapRoutesSvg");if(!e)return;let t=new Map(this.graph.nodes.map(n=>[n.stageId,n])),a="";for(let n of this.graph.nodes)for(let i of n.nextIds){let o=t.get(i);if(!o)continue;let s=(n.mapX+o.mapX)/2,l=Math.min(n.mapY,o.mapY)-9;a+=`
          <path d="M ${n.mapX} ${n.mapY} Q ${s} ${l} ${o.mapX} ${o.mapY}" class="cfs-map-line-bg" />
          <path d="M ${n.mapX} ${n.mapY} Q ${s} ${l} ${o.mapX} ${o.mapY}" class="cfs-map-line" />
        `}e.innerHTML=a}render(){let e=ba(this.graph),t=new Map;e.forEach((c,d)=>{t.set(c.stageId,{order:d+1,roman:ci(d+1)})});let a=new Set(this.graph.nodes.map(c=>c.stageId)),n=this.selectedId?this.graph.nodes.find(c=>c.stageId===this.selectedId)??null:null,i=n?this.getStageById(n.stageId):void 0,o=this.stages.map(c=>{let d=a.has(c.id),p=t.get(c.id),u=!!ta[c.id],h=this.projectStageIds.has(c.id)?"Pasta":u?"Oficial":"Custom",g=c.spawns.filter(S=>S.team==="enemy").length;return`
          <div class="cfs-lib-card ${this.selectedId===c.id?"selected":""}">
            <div class="cfs-lib-top">
              <img class="cfs-lib-thumb" src="${G(this.getThumb(c))}" alt="" />
              <div class="cfs-lib-meta">
                <span class="cfs-lib-name">${G(pt(c.name))}</span>
                <div class="cfs-lib-sub">
                  <span>${c.gridSize}\xD7${c.gridSize} \u2022 ${g} in.</span>
                  <span class="cfs-badge ${d?"in-flow":"off-flow"}">${d&&p?`Cap. ${p.roman}`:h}</span>
                </div>
              </div>
            </div>
            <div class="cfs-lib-actions">
              ${d?`<button type="button" class="cfs-btn small" data-lib-select="${G(c.id)}">Focar</button>`:`<button type="button" class="cfs-btn small primary" data-lib-add="${G(c.id)}">+ No Mapa</button>`}
              <button type="button" class="cfs-btn small" data-lib-edit="${G(c.id)}">\u270E Editar</button>
            </div>
          </div>
        `}).join(""),s="";if(this.viewMode==="flow"){let c=this.graph.nodes.map(d=>{let p=this.getStageById(d.stageId),u=t.get(d.stageId),f=p?pt(p.name):d.stageId,h=p?p.spawns.filter(w=>w.team==="enemy").length:0,g=p?.maxDeploy??3,m=this.selectedId===d.stageId,S=!!this.linkingFromId&&this.linkingFromId!==d.stageId&&!In(this.graph,this.linkingFromId,d.stageId),y=this.linkingFromId===d.stageId;return`
            <article
              class="cfs-node-card ${m?"selected":""} ${S?"linking-target":""}"
              style="left:${d.flowX}px;top:${d.flowY}px"
              data-node-id="${G(d.stageId)}"
              tabindex="0"
              aria-label="Cap\xEDtulo ${u?.roman??"?"} ${G(f)}"
            >
              <button
                type="button"
                class="cfs-port in"
                data-port-in="${G(d.stageId)}"
                title="Entrada de rota"
                aria-label="Entrada de rota de ${G(f)}"
              ></button>
              <button
                type="button"
                class="cfs-port out"
                data-port-out="${G(d.stageId)}"
                title="Arraste at\xE9 outra fase para criar liga\xE7\xE3o"
                aria-label="Sa\xEDda de rota de ${G(f)}"
              ></button>

              <div class="cfs-node-ribbon">
                <span class="cfs-node-roman">CAP. ${u?.roman??"?"}</span>
                <div class="cfs-node-tags">
                  ${d.isStart?'<span class="cfs-start-seal">In\xEDcio</span>':""}
                </div>
              </div>

              <div class="cfs-node-mid">
                <img class="cfs-node-thumb" src="${G(this.getThumb(p))}" alt="" draggable="false" />
                <div class="cfs-node-text">
                  <div class="cfs-node-title">${G(f)}</div>
                  <div class="cfs-node-sub">${p?`${p.gridSize}\xD7${p.gridSize} \u2022 ${h} in. \u2022 M\xE1x ${g}`:"JSON ausente"}</div>
                </div>
              </div>

              <div class="cfs-node-foot">
                <button type="button" class="cfs-micro-btn" data-node-edit="${G(d.stageId)}">\u270E Editar</button>
                <button type="button" class="cfs-micro-btn ${y?"active":""}" data-node-link="${G(d.stageId)}">
                  ${y?"Clique no destino...":"Ligar \u2192"}
                </button>
              </div>
            </article>
          `}).join("");s=`
        <div class="cfs-canvas-bar">
          <span>
            <strong>Fluxograma de Rotas:</strong> Arraste os cards para ordenar \u2022 Arraste da bolinha dourada <strong>Sa\xEDda</strong> para conectar \u2022 Clique em uma linha para remover
          </span>
          <span>${this.graph.nodes.length} fases no fluxo</span>
        </div>
        <div class="cfs-flow-scroll juno-scroll">
          <div id="cfsFlowBoard" class="cfs-flow-board">
            <svg id="cfsEdgesSvg" class="cfs-edges-svg" viewBox="0 0 1520 760"></svg>
            ${c}
          </div>
        </div>
      `}else{let c=e.map((d,p)=>{let u=this.getStageById(d.stageId),f=u?pt(u.name):d.stageId;return`
            <button
              type="button"
              class="cfs-map-pin ${this.selectedId===d.stageId?"selected":""}"
              style="left:${d.mapX}%;top:${d.mapY}%"
              data-map-id="${G(d.stageId)}"
              aria-label="Mover ${G(f)} no mapa"
            >
              <div class="cfs-map-ring">
                <img src="${G(this.getThumb(u))}" alt="" draggable="false" />
              </div>
              <div class="cfs-map-label">
                <strong>${ci(p+1)}</strong>
                <span>${G(f)}</span>
              </div>
            </button>
          `}).join("");s=`
        <div class="cfs-canvas-bar">
          <span>
            <strong>Cartografia de Juno:</strong> Arraste os medalh\xF5es sobre o continente para escolher onde cada fase aparece no Mapa do Jogo
          </span>
          <span>${e.length} marcadores ativos</span>
        </div>
        <div class="cfs-map-wrap">
          <div id="cfsMapStage" class="cfs-map-stage">
            <svg id="cfsMapRoutesSvg" class="cfs-map-routes" viewBox="0 0 100 100" preserveAspectRatio="none"></svg>
            ${c}
          </div>
        </div>
      `}let l="";if(!n)l=`
        <div class="cfs-field" style="color:#94a3b8;font-size:12px;line-height:1.5">
          Selecione uma fase no fluxograma ou no mapa ao lado para configurar conex\xF5es, regi\xE3o, fase inicial e coordenadas no continente.
        </div>
      `;else{let c=t.get(n.stageId),d=fr(this.graph,n.stageId),p=this.graph.nodes.filter(u=>u.stageId!==n.stageId&&!n.nextIds.includes(u.stageId)&&!In(this.graph,n.stageId,u.stageId));l=`
        <div class="cfs-field">
          <span class="cfs-label">Cap\xEDtulo ${c?.roman??"?"}</span>
          <strong style="font-family:Georgia,serif;font-size:14.5px;color:#fff8e6">${G(i?pt(i.name):n.stageId)}</strong>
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
            value="${G(n.region??i?.subtitle??"")}"
          />
        </div>

        <div class="cfs-field">
          <span class="cfs-label">Entradas (Desbloqueada por)</span>
          ${d.length===0?'<span style="font-size:11px;color:#94a3b8">Nenhuma fase anterior (raiz).</span>':d.map(u=>{let f=this.getStageById(u),h=t.get(u);return`<div class="cfs-route-chip"><span>${h?`Cap. ${h.roman} \u2014 `:""}${G(f?pt(f.name):u)}</span></div>`}).join("")}
        </div>

        <div class="cfs-field">
          <span class="cfs-label">Sa\xEDdas (Libera ao vencer)</span>
          ${n.nextIds.length===0?'<span style="font-size:11px;color:#94a3b8">Fim de rota. Escolha abaixo ou puxe a linha no fluxograma.</span>':n.nextIds.map(u=>{let f=this.getStageById(u),h=t.get(u);return`
                      <div class="cfs-route-chip">
                        <span>\u2192 ${h?`Cap. ${h.roman} \u2014 `:""}${G(f?pt(f.name):u)}</span>
                        <button type="button" data-unlink-to="${G(u)}" title="Remover liga\xE7\xE3o">\xD7</button>
                      </div>
                    `}).join("")}
          ${p.length>0?`<div style="display:flex;gap:6px;margin-top:4px">
                   <select id="cfsAddNextSelect" class="cfs-select">
                     ${p.map(u=>{let f=this.getStageById(u.stageId),h=t.get(u.stageId);return`<option value="${G(u.stageId)}">${h?`Cap. ${h.roman}: `:""}${G(f?pt(f.name):u.stageId)}</option>`}).join("")}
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
        </div>
      </header>

      <div class="cfs-body">
        <aside class="cfs-side" aria-label="Biblioteca de fases">
          <div class="cfs-side-head">
            <h2>Fases (${this.stages.length})</h2>
            <button id="cfsNewStageBtn" type="button" class="cfs-btn small primary">+ Nova Fase</button>
          </div>
          <div class="cfs-side-scroll juno-scroll">
            ${o}
          </div>
        </aside>

        <main class="cfs-stage-area">
          ${s}
        </main>

        <aside class="cfs-side right" aria-label="Propriedades do cap\xEDtulo">
          <div class="cfs-side-head">
            <h2>Inspetor</h2>
          </div>
          <div class="cfs-side-scroll juno-scroll">
            ${l}
          </div>
        </aside>
      </div>
    `,this.updateFlowEdgesInDom(),this.updateMapRoutesInDom(),this.bindEvents()}bindEvents(){this.root.querySelector("#cfsBackBtn")?.addEventListener("click",()=>{this.cb.onPlaySfx?.("click"),this.dirty&&this.cb.onGraphSaved(Rt(this.graph)),this.cb.onBack()}),this.root.querySelectorAll("[data-view]").forEach(e=>{e.addEventListener("click",()=>{let t=e.dataset.view;t&&t!==this.viewMode&&(this.cb.onPlaySfx?.("click"),this.viewMode=t,this.linkingFromId=null,this.render())})}),this.root.querySelector("#cfsAutoLayoutBtn")?.addEventListener("click",()=>{this.cb.onPlaySfx?.("click"),this.graph=br(this.graph),this.markDirty()}),this.root.querySelector("#cfsResetGraphBtn")?.addEventListener("click",()=>{this.cb.onPlaySfx?.("undo"),this.graph=_t(this.stages),this.selectedId=this.graph.nodes[0]?.stageId??null,this.linkingFromId=null,this.markDirty()}),this.root.querySelector("#cfsOpenEditorBtn")?.addEventListener("click",()=>{this.cb.onPlaySfx?.("click"),this.cb.onOpenEditor(this.selectedId??void 0)}),this.root.querySelector("#cfsNewStageBtn")?.addEventListener("click",()=>{this.cb.onPlaySfx?.("click"),this.cb.onCreateNewStage()}),this.root.querySelector("#cfsSaveBtn")?.addEventListener("click",()=>{this.handleSave()}),this.root.querySelectorAll("[data-lib-select]").forEach(e=>{e.addEventListener("click",()=>{this.selectedId=e.dataset.libSelect??null,this.cb.onPlaySfx?.("click"),this.render()})}),this.root.querySelectorAll("[data-lib-add]").forEach(e=>{e.addEventListener("click",()=>{let t=e.dataset.libAdd,a=t?this.getStageById(t):void 0;a&&(this.cb.onPlaySfx?.("equip"),this.graph=ui(this.graph,a,{afterStageId:this.selectedId??void 0}),this.selectedId=a.id,this.markDirty())})}),this.root.querySelectorAll("[data-lib-edit]").forEach(e=>{e.addEventListener("click",()=>{let t=e.dataset.libEdit;this.cb.onPlaySfx?.("click"),this.cb.onOpenEditor(t)})}),this.root.querySelectorAll(".cfs-node-card").forEach(e=>{let t=e.dataset.nodeId;e.addEventListener("pointerdown",a=>{if(a.button!==0||a.target.closest("button"))return;if(this.linkingFromId&&this.linkingFromId!==t){let o=pi(this.graph,this.linkingFromId,t);this.linkingFromId=null,o.ok?(this.graph=o.graph,this.cb.onPlaySfx?.("equip"),this.markDirty()):(this.cb.onToast?.(o.reason??"Liga\xE7\xE3o recusada.",2600),this.render());return}let i=this.graph.nodes.find(o=>o.stageId===t);i&&(this.selectedId=t,this.dragNodeId=t,this.dragStartMouseX=a.clientX,this.dragStartMouseY=a.clientY,this.dragOrigX=i.flowX,this.dragOrigY=i.flowY,this.dragMoved=!1,this.root.querySelectorAll(".cfs-node-card").forEach(o=>{o.classList.toggle("selected",o.dataset.nodeId===t)}))}),e.addEventListener("click",a=>{a.target.closest("button")||this.dragMoved||(this.selectedId=t,this.render())})}),this.root.querySelectorAll("[data-port-out]").forEach(e=>{e.addEventListener("pointerdown",t=>{if(t.button!==0)return;t.stopPropagation();let a=e.dataset.portOut;this.wireStartId=a,this.selectedId=a;let n=this.root.querySelector("#cfsFlowBoard");if(n){let i=n.getBoundingClientRect();this.wirePointerX=t.clientX-i.left,this.wirePointerY=t.clientY-i.top,this.updateFlowEdgesInDom()}})}),this.root.querySelectorAll("[data-node-edit]").forEach(e=>{e.addEventListener("click",t=>{t.stopPropagation(),this.cb.onPlaySfx?.("click"),this.cb.onOpenEditor(e.dataset.nodeEdit)})}),this.root.querySelectorAll("[data-node-link]").forEach(e=>{e.addEventListener("click",t=>{t.stopPropagation();let a=e.dataset.nodeLink;this.linkingFromId=this.linkingFromId===a?null:a,this.selectedId=a,this.cb.onPlaySfx?.("click"),this.render()})}),this.root.querySelectorAll(".cfs-map-pin").forEach(e=>{let t=e.dataset.mapId;e.addEventListener("pointerdown",a=>{a.button===0&&(this.selectedId=t,this.mapDragId=t,this.mapDragMoved=!1,this.root.querySelectorAll(".cfs-map-pin").forEach(n=>{n.classList.toggle("selected",n.dataset.mapId===t)}))}),e.addEventListener("keydown",a=>{let n=this.graph.nodes.find(s=>s.stageId===t);if(!n)return;let i=0,o=0;a.key==="ArrowLeft"?i=-1.5:a.key==="ArrowRight"?i=1.5:a.key==="ArrowUp"?o=-1.5:a.key==="ArrowDown"&&(o=1.5),!(i===0&&o===0)&&(a.preventDefault(),n.mapX=Math.max(4,Math.min(96,Math.round((n.mapX+i)*10)/10)),n.mapY=Math.max(8,Math.min(90,Math.round((n.mapY+o)*10)/10)),this.markDirty())})}),this.root.querySelector("#cfsInspEditBtn")?.addEventListener("click",()=>{this.selectedId&&this.cb.onOpenEditor(this.selectedId)}),this.root.querySelector("#cfsInspPreviewBtn")?.addEventListener("click",()=>{this.selectedId&&(this.dirty&&this.cb.onGraphSaved(Rt(this.graph)),this.cb.onOpenStagePreview(this.selectedId))}),this.root.querySelector("#cfsInspStartCheck")?.addEventListener("change",e=>{let t=this.graph.nodes.find(a=>a.stageId===this.selectedId);t&&(t.isStart=e.target.checked||void 0,!t.isStart&&!this.graph.nodes.some(a=>a.isStart)&&(t.isStart=!0,e.target.checked=!0,this.cb.onToast?.("Pelo menos uma fase precisa ser Ponto Inicial.",2200)),this.markDirty())}),this.root.querySelector("#cfsInspRegionInput")?.addEventListener("change",e=>{let t=this.graph.nodes.find(n=>n.stageId===this.selectedId);if(!t)return;let a=e.target.value.trim();t.region=a||void 0,this.markDirty(!0)}),this.root.querySelectorAll("[data-unlink-to]").forEach(e=>{e.addEventListener("click",()=>{!this.selectedId||!e.dataset.unlinkTo||(this.cb.onPlaySfx?.("undo"),this.graph=ys(this.graph,this.selectedId,e.dataset.unlinkTo),this.markDirty())})}),this.root.querySelector("#cfsAddNextBtn")?.addEventListener("click",()=>{let e=this.root.querySelector("#cfsAddNextSelect");if(!this.selectedId||!e?.value)return;let t=pi(this.graph,this.selectedId,e.value);t.ok?(this.graph=t.graph,this.cb.onPlaySfx?.("equip"),this.markDirty()):this.cb.onToast?.(t.reason??"N\xE3o foi poss\xEDvel ligar.",2500)}),this.root.querySelectorAll("[data-nudge]").forEach(e=>{e.addEventListener("click",()=>{let t=this.graph.nodes.find(i=>i.stageId===this.selectedId);if(!t||!e.dataset.nudge)return;let[a,n]=e.dataset.nudge.split(",").map(Number);t.mapX=Math.max(4,Math.min(96,Math.round((t.mapX+a)*10)/10)),t.mapY=Math.max(8,Math.min(90,Math.round((t.mapY+n)*10)/10)),this.markDirty()})}),this.root.querySelector("#cfsShowOnMapBtn")?.addEventListener("click",()=>{this.viewMode="map",this.render()}),this.root.querySelector("#cfsRemoveNodeBtn")?.addEventListener("click",()=>{if(!this.selectedId)return;if(this.graph.nodes.length<=1){this.cb.onToast?.("Mantenha pelo menos 1 fase na campanha.",2200);return}this.cb.onPlaySfx?.("undo"),this.graph=mi(this.graph,this.selectedId);let e=ba(this.graph);this.selectedId=e[0]?.stageId??null,this.markDirty()})}};var nc="juno-stage-editor-css-";function vl(r){ct();let e=`${nc}${r}`;if(document.getElementById(e))return;let t=`#${r}`,a=`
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
`,n=document.createElement("style");n.id=e,n.textContent=a,document.head.appendChild(n)}function xl(r){return`
  <div class="app">
    <header class="topbar">
      <div class="tb-group">
        ${r?'<button id="editorBackBtn" type="button" class="btn btn-sm" title="Voltar ao Jogo">\u2190 Jogo</button>':'<a id="editorBackLink" href="./index.html" class="btn btn-sm">\u2190 Jogo</a>'}
        <div class="brand">
          <span class="brand-mark">J</span>
          <h1>Editor de Fases</h1>
        </div>
        <select id="stagePicker" class="sel-inp" title="Carregar fase" style="max-width:155px;min-width:120px"></select>
        <button id="newStageBtn" type="button" class="btn btn-sm">+ Nova</button>
        <button id="delStageBtn" type="button" class="btn btn-sm btn-danger hidden" title="Excluir fase salva selecionada">\u{1F5D1}</button>
      </div>

      <div class="tb-group">
        <button id="undoBtn" type="button" class="btn btn-sm" title="Desfazer (Ctrl+Z)">\u21B6</button>
        <button id="redoBtn" type="button" class="btn btn-sm" title="Refazer (Ctrl+Y)">\u21B7</button>
        <div id="cursorCoord" class="coord-pill">\u2014</div>
        <span id="diskBadge" class="disk-pill local">\u25CF Local</span>
      </div>

      <div class="tb-group">
        <button id="saveStageBtn" type="button" class="btn btn-gold btn-sm" title="Salvar na pasta assets/stages/ (Ctrl+S)">\u{1F4BE} Salvar</button>
        ${r?'<button id="sendToFlowBtn" type="button" class="btn btn-flow btn-sm" title="Salvar fase e posicionar no Fluxograma / Mapa">\u25C8 Fluxo</button>':""}
        <button id="importJsonBtn" type="button" class="btn btn-sm">Importar</button>
        <input id="importJsonInput" type="file" accept=".json,application/json" class="hidden" />
        <button id="exportJsonBtn" type="button" class="btn btn-sm">Exportar</button>
        <button id="copyTsBtn" type="button" class="btn btn-sm">TS</button>
        <button id="saveAndTestBtn" type="button" class="btn btn-sm" style="border-color:#fef08a;color:#fef08a">\u25B6 Testar</button>
        <button id="saveAndTestFuryBtn" type="button" class="btn btn-sm" style="border-color:#fb923c;color:#fed7aa" title="Testar com F\xFAria 100%">\u26A1 F\xFAria</button>
      </div>
    </header>

    <aside class="sidebar">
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
      <div id="editorToast" class="hidden"></div>
      <div class="view-bar">
        <label><input id="togWire" type="checkbox" checked /> Wireframe</label>
        <label><input id="togColors" type="checkbox" checked /> Cores</label>
        <label><input id="togSkirts" type="checkbox" checked /> 3D</label>
        <label><input id="togBg" type="checkbox" checked /> Fundo</label>
        <label><input id="togEnt" type="checkbox" checked /> Entidades</label>
        <label><input id="togHandles" type="checkbox" /> Al\xE7as</label>
        <label>Opac. <input id="gridOpacity" type="range" min="0.15" max="1" step="0.05" value="0.78" style="width:62px" /></label>
        <button id="resetCamBtn" type="button" class="btn btn-xs">Centralizar</button>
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
  `}var Gi=15,Ds=[[248,206,76],[76,204,250],[108,232,134],[244,152,86],[224,124,240],[248,113,133],[129,140,248],[45,212,191]];function ic(r,e,t){let a=(1-Math.abs(2*t-1))*e,n=(r%360+360)%360/60,i=a*(1-Math.abs(n%2-1)),o=0,s=0,l=0;n<1?(o=a,s=i):n<2?(o=i,s=a):n<3?(s=a,l=i):n<4?(s=i,l=a):n<5?(o=i,l=a):(o=a,l=i);let c=t-a/2;return[Math.round((o+c)*255),Math.round((s+c)*255),Math.round((l+c)*255)]}function sc(r){return r>=0&&r<Ds.length?Ds[r]:ic(r*137.5,.78,.64)}function Hs(r,e=1){return`rgba(${r[0]}, ${r[1]}, ${r[2]}, ${e})`}function Sl(r,e,t){let a=0,n=0;for(let i=0;i<4;i++){let o=t[i],s=t[(i+1)%4],l=(s.x-o.x)*(e-o.y)-(s.y-o.y)*(r-o.x);l>=0&&a++,l<=0&&n++}return a===4||n===4}function oc(r,e,t=.14){r.beginPath();for(let a=0;a<4;a++){let n=e[(a+3)%4],i=e[a],o=e[(a+1)%4],s=i.x+(n.x-i.x)*t,l=i.y+(n.y-i.y)*t,c=i.x+(o.x-i.x)*t,d=i.y+(o.y-i.y)*t;a===0?r.moveTo(s,l):r.lineTo(s,l),r.quadraticCurveTo(i.x,i.y,c,d)}r.closePath()}function Ui(r){return String(r??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Wi(r){let e=Fe(r);return e.paintedBackdrop&&!e.paintedBackdrop.imageUrl?.trim()&&delete e.paintedBackdrop,e}function Lt(r,e,t){document.activeElement!==r&&(r.value=String(Number(e.toFixed(t))))}function Gt(r){r.paintedBackdrop?(r.paintedBackdrop.elevOffsets=r.paintedBackdrop.elevOffsets??{},r.paintedBackdrop.tileHeightOffsets=r.paintedBackdrop.tileHeightOffsets??{},r.paintedBackdrop.fitMode=r.paintedBackdrop.fitMode??"cover",r.paintedBackdrop.floorScale=r.paintedBackdrop.floorScale??1,r.paintedBackdrop.floorOffsetX=r.paintedBackdrop.floorOffsetX??0,r.paintedBackdrop.floorOffsetY=r.paintedBackdrop.floorOffsetY??0,r.paintedBackdrop.floorOpacity=r.paintedBackdrop.floorOpacity??1):r.paintedBackdrop={imageUrl:"",imageAspect:16/9,originU:.5,originV:.25,vxU:.042,vxV:.028,vyU:-.042,vyV:.028,dzV:-.075,fitMode:"contain",floorScale:.92,floorOffsetX:0,floorOffsetY:0,floorOpacity:1,elevOffsets:{},tileHeightOffsets:{}},r.skyBackgroundUrl||(r.skyBackgroundUrl="./assets/bg/sky-clouds-juno.jpg"),r.blockedTiles||(r.blockedTiles=[]),r.floorNames||(r.floorNames={}),sn(r),io(r),Ie(r)}function kl(r,e=1600,t=!0){return new Promise((a,n)=>{let i=new FileReader;i.onerror=()=>n(new Error("Falha ao ler arquivo.")),i.onload=()=>{let o=new Image;o.onerror=()=>n(new Error("Imagem inv\xE1lida.")),o.onload=()=>{let s=Math.min(1,e/Math.max(o.naturalWidth,o.naturalHeight)),l=Math.max(1,Math.round(o.naturalWidth*s)),c=Math.max(1,Math.round(o.naturalHeight*s)),d=document.createElement("canvas");d.width=l,d.height=c;let p=d.getContext("2d");if(!p){a({dataUrl:String(i.result),aspect:o.naturalWidth/o.naturalHeight});return}p.drawImage(o,0,0,l,c);let f=(t||r.type==="image/png"?"image/png":"image/jpeg")==="image/png"?d.toDataURL("image/png"):d.toDataURL("image/jpeg",.88);a({dataUrl:f,aspect:l/c})},o.src=String(i.result)},i.readAsDataURL(r)})}var wl=[{key:"originU",label:"Origem U",min:-.2,max:1.2,step:5e-4,digits:4},{key:"originV",label:"Origem V",min:-.2,max:1.2,step:5e-4,digits:4},{key:"vxU",label:"Eixo X.u",min:.005,max:.16,step:2e-4,digits:4},{key:"vxV",label:"Eixo X.v",min:-.1,max:.1,step:2e-4,digits:4},{key:"vyU",label:"Eixo Y.u",min:-.16,max:.04,step:2e-4,digits:4},{key:"vyV",label:"Eixo Y.v",min:-.1,max:.1,step:2e-4,digits:4},{key:"dzV",label:"Altura Z",min:-.3,max:-.005,step:5e-4,digits:4},{key:"imageAspect",label:"Aspect",min:.4,max:3.2,step:.001,digits:3}],rc={images:"\u{1F5BC} Modo Imagens",calibrate:"\u{1F4D0} Modo Calibra\xE7\xE3o 3D",tiles:"\u{1F9F1} Modo Layers Independentes",terrain:"\u26F0 Modo Terreno",entities:"\u2694 Modo Entidades"},lc={calibrate:"tile-select",tiles:"tile-add",terrain:"terr-stone",entities:"prop-crate"};async function $s(r){let e=r?.root??document.body,t=r?.hostId||e.id||"junoStageEditorRoot";e.id||(e.id=t),vl(t),e.innerHTML=xl(!!r?.onBack);let a=b=>e.querySelector(`#${b}`)??document.getElementById(b),n=b=>e.querySelectorAll(b),i=!0,o=!1,s=!1,l=0,c=a("editorCanvas"),d=c.getContext("2d"),p=await Dr(),u=[],f=!1,h=await En();u=h.stages,f=h.diskAvailable;let g="builtin:0",m=Fe($e[0]);function S(){let b=a("diskBadge");f?(b.className="disk-pill online",b.textContent="\u25CF Projeto",b.title='Conectado ao servidor local \u2014 "Salvar" grava diretamente em assets/stages/*.json'):(b.className="disk-pill local",b.textContent="\u25CF Local",b.title='Modo navegador (localStorage). Rode "npm run dev" para gravar direto em assets/stages/*.json')}S();function y(){let b=po();if(b){if(b.startsWith("project:")){let M=b.slice(8),H=u.find(D=>D.id===M);if(H)return{stage:Fe(H),ref:b}}else if(b.startsWith("custom:")){let M=b.slice(7),H=da().find(D=>D.id===M);if(H)return{stage:Fe(H),ref:b}}else if(b.startsWith("builtin:")){let M=Number(b.slice(8));if($e[M])return{stage:Fe($e[M]),ref:b}}else if(b==="draft"){let M=on();if(M)return{stage:Fe(M),ref:"draft"}}}let x=on();return x?{stage:Fe(x),ref:"draft"}:u.length>0?{stage:Fe(u[0]),ref:`project:${u[0].id}`}:{stage:Fe($e[0]),ref:"builtin:0"}}let w=y();m=w.stage,g=w.ref,Gt(m);let E=[],P=[],R="images",T="tile-add",v=m.layers[m.layers.length-1]?.id??m.layers[0].id,A=1,C="square",q=.001,B="N",L="W",F=2,J=2,V=!1,j="exact",N=null,U=null,se=null,le=null,he=0,Z="cronicas-de-juno-perspective-clipboard-v1",ne=null;try{ne=localStorage.getItem(Z)}catch{}let ye=null,ue=null,Me=!1,oe={wireframe:!0,elevColors:!0,skirts3D:!0,showBg:!0,showEntities:!0,showHandles:!1,ghostGrid:!0,soloFloor:!1,dimInactive:!0,gridOpacity:.78,axisSpan:4},He={zoom:1,panX:0,panY:0,rotation:0,tileW:64,tileH:32,elevH:20},Qe=1,De=900,Be=600,ht=null;function be(b,x=!1){let M=a("editorToast");M.textContent=b,M.classList.toggle("err",x),M.classList.remove("hidden"),ht!==null&&window.clearTimeout(ht),ht=window.setTimeout(()=>M.classList.add("hidden"),2800)}function Pe(b){let x=performance.now();x-he<900||(he=x,be(`"${b}" est\xE1 travada \u{1F512}`,!0))}function Oe(){return sn(m)}function Le(){let b=Oe(),x=b.find(M=>M.id===v);return x||(x=b[0],v=x.id),x}function et(b){return Oe().find(x=>x.id===b)}function Za(b){let x=Math.max(0,Oe().indexOf(b));return sc(b.elev>=0&&x<Ds.length?b.elev:x)}function Pa(b,x,M){return an(nt(b,x),ra(b,x),m.paintedBackdrop?.dzV,M)}function Ot(){let b=a("canvasWrap");Qe=Math.min(2,window.devicePixelRatio||1),De=b.clientWidth||800,Be=b.clientHeight||600,c.width=Math.floor(De*Qe),c.height=Math.floor(Be*Qe),d.setTransform(Qe,0,0,Qe,0,0)}function Se(){E.push(JSON.stringify(m)),E.length>50&&E.shift(),P=[]}function ce(){s=!0,Ie(m);let b=ns(m);a("autosaveStatus").textContent=b.ok?"Rascunho salvo":"\u26A0 Exporte ou salve em disco"}function qn(b=140){s=!0,ye!==null&&window.clearTimeout(ye),ye=window.setTimeout(()=>{ye=null,ce()},b)}async function mt(){m.skyBackgroundUrl&&await aa(p,m.skyBackgroundUrl).catch(()=>null),m.paintedBackdrop?.imageUrl&&await aa(p,m.paintedBackdrop.imageUrl).catch(()=>null)}function Ra(){let b=a("stagePicker");b.innerHTML="";let x=(_,O)=>{if(O.length===0)return;let K=document.createElement("optgroup");K.label=_;for(let re of O){let Q=document.createElement("option");Q.value=re.value,Q.textContent=re.text,K.appendChild(Q)}b.appendChild(K)};x("Salvas no Projeto (assets/stages/)",u.map(_=>({value:`project:${_.id}`,text:`\u{1F4BE} ${_.name}`})));let M=new Set(u.map(_=>_.id)),H=da().filter(_=>!M.has(_.id));x("Salvas no Navegador",H.map(_=>({value:`custom:${_.id}`,text:`\u2605 ${_.name}`}))),x("Fases do Jogo",$e.map((_,O)=>({value:`builtin:${O}`,text:`Fase ${_.number}: ${_.name}`}))),x("Rascunho",[{value:"draft",text:"\u{1F4DD} Rascunho Atual"}]),Array.from(b.options).some(_=>_.value===g)&&(b.value=g);let D=g.startsWith("project:")||g.startsWith("custom:");a("delStageBtn").classList.toggle("hidden",!D)}function ia(b,x){return b<0||x<0||b>=m.gridSize||x>=m.gridSize?-1:m.elevMap[x]?.[b]??-1}function Aa(b){return oe.soloFloor?b.id===v:b.visible!==!1}function Qa(b,x){let M=m.gridSize,H=[];if(A===1)return b>=0&&x>=0&&b<M&&x<M&&H.push({x:b,y:x}),H;if(A===2){for(let _=0;_<=1;_++)for(let O=0;O<=1;O++){let K=b+O,re=x+_;K>=0&&re>=0&&K<M&&re<M&&H.push({x:K,y:re})}return H}let D=Math.floor(A/2);for(let _=-D;_<=D;_++)for(let O=-D;O<=D;O++){if(C==="diamond"&&Math.abs(O)+Math.abs(_)>D)continue;let K=b+O,re=x+_;K>=0&&re>=0&&K<M&&re<M&&H.push({x:K,y:re})}return H}function ka(b,x,M){let H=m.paintedBackdrop,D=Bt(H,He,De,Be),_=Oe(),O=m.gridSize,K=new Map;_.forEach((re,Q)=>{if(M){if(re.id!==M)return}else if(!Aa(re))return;for(let de of Object.values(re.tiles)){let me=de.x+de.y;K.has(me)||K.set(me,[]),K.get(me).push({layer:re,tile:de,score:Pa(re,de,Q)})}});for(let re=(O-1)*2;re>=0;re--){let Q=K.get(re);if(Q){Q.sort((de,me)=>me.score-de.score);for(let de of Q){let me=nt(de.layer,de.tile),ie=ra(de.layer,de.tile),ee=xa(de.tile.x,de.tile.y,me,H,D,ie);if(Sl(b,x,ee))return{layerId:de.layer.id,x:de.tile.x,y:de.tile.y}}}}return null}function gn(b,x){let M=Le(),H=ka(b,x,M.id);if(H)return{x:H.x,y:H.y};let D=m.paintedBackdrop,_=Bt(D,He,De,Be),O=M.offsetZ??0,K=m.gridSize;for(let re=(K-1)*2;re>=0;re--)for(let Q=K-1;Q>=0;Q--){let de=re-Q;if(de<0||de>=K)continue;let me=xa(Q,de,M.elev,D,_,O);if(Sl(b,x,me))return{x:Q,y:de}}return null}function sa(b,x){if(R==="entities"&&(T.startsWith("prop-")||T.startsWith("spawn-")||T.startsWith("deploy-"))){if(j==="active-layer"){let re=ka(b,x,Le().id);return{coord:re?{x:re.x,y:re.y}:null,ref:re}}let K=ka(b,x);return{coord:K?{x:K.x,y:K.y}:null,ref:K}}if(R==="tiles"&&T!=="tile-select"){let K=gn(b,x),re=Le(),Q=K&&re.tiles[`${K.x},${K.y}`]?{layerId:re.id,x:K.x,y:K.y}:null;return{coord:K,ref:Q}}let H=ka(b,x);if(H)return{coord:{x:H.x,y:H.y},ref:H};let D=m.paintedBackdrop,_=Bt(D,He,De,Be);return{coord:Ci(b,x,m.gridSize,D,_,ia),ref:null}}function en(){let b=a("calControlsContainer");b.innerHTML="";for(let x of wl){let M=document.createElement("div");M.className="cal-row",M.innerHTML=`
        <span class="cal-lbl">${x.label}</span>
        <input id="calR_${x.key}" type="range" min="${x.min}" max="${x.max}" step="${x.step}" />
        <input id="calN_${x.key}" type="number" min="${x.min-.5}" max="${x.max+.5}" step="${x.step}" class="num-inp" />
        <div class="nudge-pair">
          <button type="button" class="nudge-btn" data-dir="-1">\u2212</button>
          <button type="button" class="nudge-btn" data-dir="1">+</button>
        </div>
      `;let H=M.querySelector(`#calR_${x.key}`),D=M.querySelector(`#calN_${x.key}`),_=O=>{if(!Number.isFinite(O))return;let K=x.key==="imageAspect"?Math.max(.2,Math.min(5,O)):O;m.paintedBackdrop[x.key]=K,H.value=String(Math.max(x.min,Math.min(x.max,K))),Lt(D,K,x.digits),wt(),ce()};H.oninput=()=>_(Number(H.value)),D.oninput=()=>{let O=Number(D.value);Number.isFinite(O)&&_(O)},M.querySelectorAll(".nudge-btn").forEach(O=>{O.onclick=()=>{Se(),_(m.paintedBackdrop[x.key]+Number(O.dataset.dir)*q),wa()}}),b.appendChild(M)}}function wa(){let b=m.paintedBackdrop;for(let x of wl){let M=e.querySelector(`#calR_${x.key}`),H=e.querySelector(`#calN_${x.key}`);M&&(M.value=String(Math.max(x.min,Math.min(x.max,b[x.key])))),H&&Lt(H,b[x.key],x.digits)}wt()}function wt(){let b=m.paintedBackdrop,x=Bt(b,He,De,Be),M=kt(0,0,0,b,x,!1,0);a("roTileW").textContent=`${M.tw.toFixed(1)}px`,a("roTileH").textContent=`${M.th.toFixed(1)}px`,a("roElevH").textContent=`${M.eh.toFixed(1)}px`,a("roRatio").textContent=M.th>.1?(M.tw/M.th).toFixed(2):"\u2014"}function Nt(){let b=a("elevOffsetsContainer");b.innerHTML="";for(let x of Oe()){let M=Za(x),H=x.offsetZ??0,D=document.createElement("div");D.className="elev-off-row",D.innerHTML=`
        <span class="elev-badge" title="${Ui(x.name)}"><i class="swatch" style="background:${Hs(M)}"></i>Z${x.elev}</span>
        <input type="range" min="-0.3" max="0.3" step="0.001" value="${H}" />
        <input type="number" min="-0.6" max="0.6" step="0.001" value="${Number(H.toFixed(3))}" class="num-inp" />
      `;let[_,O]=Array.from(D.querySelectorAll("input")),K=re=>{Number.isFinite(re)&&(x.offsetZ=re,_.value=String(Math.max(-.3,Math.min(.3,re))),Lt(O,re,3),x.id===v&&Lt(a("activeLayerZNum"),re,3),ce())};_.oninput=()=>K(Number(_.value)),O.oninput=()=>K(Number(O.value)),b.appendChild(D)}}function we(){let b=a("layersList");b.innerHTML="";let x=Oe(),M=Le(),H=new Map;for(let O of x)for(let K of Object.keys(O.tiles))H.set(K,(H.get(K)??0)+1);let D=[...x].reverse();for(let O of D){let K=Za(O),re=Object.keys(O.tiles).length,Q=Object.keys(O.tiles).filter(pe=>(H.get(pe)??0)>1).length,de=O.id===M.id,me=O.visible===!1,ie=!!O.locked,ee=document.createElement("div");ee.className=`layer-item ${de?"active":""} ${ie?"locked":""} ${me?"hidden-layer":""} ${Q>0?"overlapping-hint":""}`,ee.draggable=!0,ee.dataset.layerId=O.id,ee.innerHTML=`
        <span class="drag-grip" title="Arraste para reordenar andar">\u22EE\u22EE</span>
        <div class="layer-color" style="background:${Hs(K)}"></div>
        <div class="layer-mid">
          <div class="layer-top">
            <span class="layer-lvl">Z${O.elev}</span>
            <input type="text" class="layer-name-inp" value="${Ui(O.name)}" />
          </div>
          <span class="layer-sub">${re} tile${re===1?"":"s"}${Q>0?` \u2022 ${Q} sobrep.`:""}${ie?" \u2022 travada":""}${me?" \u2022 oculta":""}</span>
        </div>
        <div class="layer-actions">
          <button type="button" class="icon-btn eye-btn ${me?"off":"on"}" title="${me?"Mostrar layer":"Ocultar layer"}">${me?"\u{1F6AB}":"\u{1F441}"}</button>
          <button type="button" class="icon-btn lock-btn ${ie?"on":""}" title="${ie?"Destravar layer":"Travar layer"}">${ie?"\u{1F512}":"\u{1F513}"}</button>
          <button type="button" class="icon-btn del del-btn" title="Excluir layer">${ue===O.id?"?":"\u{1F5D1}"}</button>
        </div>
      `,ee.addEventListener("dragstart",pe=>{le=O.id,ee.classList.add("dragging"),pe.dataTransfer&&(pe.dataTransfer.effectAllowed="move",pe.dataTransfer.setData("text/plain",O.id))}),ee.addEventListener("dragend",()=>{le=null,b.querySelectorAll(".layer-item").forEach(pe=>{pe.classList.remove("dragging","drop-above","drop-below")})}),ee.addEventListener("dragover",pe=>{if(pe.preventDefault(),!le||le===O.id)return;let Ce=ee.getBoundingClientRect(),at=pe.clientY<Ce.top+Ce.height/2;ee.classList.toggle("drop-above",at),ee.classList.toggle("drop-below",!at)}),ee.addEventListener("dragleave",()=>{ee.classList.remove("drop-above","drop-below")}),ee.addEventListener("drop",pe=>{pe.preventDefault();let Ce=le||pe.dataTransfer?.getData("text/plain");if(ee.classList.remove("drop-above","drop-below"),!Ce||Ce===O.id)return;let at=ee.getBoundingClientRect(),ja=pe.clientY<at.top+at.height/2;Se();let lt=Oe(),Tt=lt.findIndex(Wt=>Wt.id===Ce),Mt=lt.findIndex(Wt=>Wt.id===O.id);if(Tt<0||Mt<0)return;let[Ut]=lt.splice(Tt,1),ts=lt.findIndex(Wt=>Wt.id===O.id),bt=ja?ts+1:ts;lt.splice(bt,0,Ut),Sn(m),v=Ut.id,we(),Nt(),rt(),I(),$(),ce(),be(`"${Ut.name}" movida para o Andar Z${Ut.elev}!`)});let ve=ee.querySelector(".layer-name-inp");ve.onclick=pe=>pe.stopPropagation(),ve.oninput=()=>{O.name=ve.value,O.id===v&&(a("activeLayerTitle").textContent=`${O.name} ativa`),ce()},ee.querySelector(".eye-btn").onclick=pe=>{pe.stopPropagation(),O.visible=me,we(),ce()},ee.querySelector(".lock-btn").onclick=pe=>{pe.stopPropagation(),O.locked=!ie,we(),ce()},ee.querySelector(".del-btn").onclick=pe=>{if(pe.stopPropagation(),x.length<=1){be("Mantenha pelo menos 1 layer.",!0);return}if(ie){Pe(O.name);return}if(ue!==O.id){ue=O.id,we(),be(`Clique novamente para excluir "${O.name}".`),window.setTimeout(()=>{ue===O.id&&(ue=null,we())},3e3);return}ue=null,Se(),m.layers=x.filter(Ce=>Ce.id!==O.id);for(let Ce of Object.keys(m.props))nn(Ce)?.layerId===O.id&&delete m.props[Ce];for(let Ce of m.spawns)Ce.layerId===O.id&&(Ce.layerId=void 0);Sn(m),N?.layerId===O.id&&(N=null),v===O.id&&(v=m.layers[0].id),we(),Nt(),rt(),I(),$(),ce(),be(`Layer "${O.name}" removida \u2014 andares reindexados.`)},ee.onclick=()=>{v=O.id,we()},b.appendChild(ee)}a("activeLayerTitle").textContent=`${M.name} ativa`;let _=e.querySelector("#entActiveLayerInfo");_&&(_.textContent=j==="active-layer"?`Colocando exclusivamente em "${M.name}" (Z${M.elev}).`:"Colocando no tile exato sob o mouse (qualquer andar vis\xEDvel)."),Lt(a("activeLayerElevNum"),M.elev,0),Lt(a("activeLayerZNum"),M.offsetZ??0,3),a("valFloors").textContent=`${x.length} layer${x.length===1?"":"s"}`}function W(){Gt(m);let b=m.paintedBackdrop;a("metaName").value=m.name,a("metaSub").value=m.subtitle,a("metaId").value=m.id,a("metaTheme").value=m.theme;let x=document.getElementById("metaMusicTrack");x&&(x.value=m.musicTrack??""),a("metaTurnLimit").value=String(m.turnLimit),a("metaMaxDeploy").value=String(m.maxDeploy??3),a("gridSizeInput").value=String(m.gridSize);let M=a("bgThumb");m.skyBackgroundUrl?(M.src=m.skyBackgroundUrl,M.style.visibility="visible"):(M.removeAttribute("src"),M.style.visibility="hidden"),a("bgUrlInp").value=m.skyBackgroundUrl?.startsWith("data:")?"(upload local)":m.skyBackgroundUrl??"";let H=a("floorThumb");b.imageUrl?(H.src=b.imageUrl,H.style.visibility="visible"):(H.removeAttribute("src"),H.style.visibility="hidden"),a("floorUrlInp").value=b.imageUrl?.startsWith("data:")?"(upload local)":b.imageUrl??"",a("floorFit").value=b.fitMode??"cover";let D=b.floorScale??1,_=b.floorOffsetX??0,O=b.floorOffsetY??0,K=b.floorOpacity??1;a("floorScale").value=String(Math.max(.2,Math.min(2.2,D))),Lt(a("floorScaleNum"),D*100,1),a("floorOffX").value=String(Math.max(-.5,Math.min(.5,_))),Lt(a("floorOffXNum"),_,3),a("floorOffY").value=String(Math.max(-.5,Math.min(.5,O))),Lt(a("floorOffYNum"),O,3),a("floorOpacity").value=String(K),Lt(a("floorOpacityNum"),K*100,0),n("[data-grid-preset]").forEach(re=>{re.classList.toggle("active",Number(re.dataset.gridPreset)===m.gridSize)}),wa(),we(),Nt(),rt(),I(),$(),Ra()}function rt(){let b=a("calSelectedTileBox"),x=a("tileInspBody"),M=N?et(N.layerId):void 0,H=N&&M?M.tiles[`${N.x},${N.y}`]:void 0;if(!N||!M||!H){a("calSelTileTitle").textContent="Nenhum tile selecionado",a("calSelTileOff").disabled=!0,a("calSelTileOffNum").disabled=!0,a("calSelTileReset").disabled=!0,b.classList.remove("highlight"),a("tileInspTitle").textContent='Clique com "\u2316 Selecionar" no mapa',x.classList.add("hidden");return}let D=nt(M,H),_=H.offsetZ??0,O=`(${H.x}, ${H.y}) \u2022 Z${D}`;a("calSelTileTitle").textContent=`${M.name} \u2014 ${O}`;let K=a("calSelTileOff"),re=a("calSelTileOffNum");K.disabled=!1,re.disabled=!1,K.value=String(Math.max(-.3,Math.min(.3,_))),Lt(re,_,3),a("calSelTileReset").disabled=!1,b.classList.add("highlight"),a("tileInspTitle").textContent=O,a("inspLayerBadge").textContent=`Layer: ${M.name} (Z${M.elev})`,a("inspActivateLayerBtn").classList.toggle("hidden",M.id===v),x.classList.remove("hidden"),a("inspOffRange").disabled=!1,a("inspOffNum").disabled=!1,a("inspOffRange").value=String(Math.max(-.4,Math.min(.4,_))),Lt(a("inspOffNum"),_,3),a("inspBlocked").checked=!!H.blocked,a("inspBlocked").disabled=!1}function I(){let b=a("spawnsList");b.innerHTML="";for(let x of m.spawns){let M=ze(m,x.x,x.y,x.layerId),H=M?M.elev:ia(x.x,x.y),D=M?.layerName?` \u2022 ${M.layerName}`:"",_=document.createElement("div");_.className=`spawn-row ${x.team}`,_.innerHTML=`
        <img src="./assets/portraits/${x.sprite}.png" alt="${Ui(x.name)}" />
        <div class="sr-meta">
          <strong>${Ui(x.name)}${x.isBoss?" \u{1F451}":""} <span style="font-size:9.5px;color:#fde047">Nv ${x.lvl}</span></strong>
          <span>(${x.x}, ${x.y}) \u2022 Z${H}${D} \u2022 Salto ${x.jump} \u2022 ${x.facing}</span>
        </div>
        <button type="button" class="sr-lvl" data-op="-" title="Diminuir n\xEDvel" style="background:#1c283e;border:1px solid rgba(223,195,125,0.3);color:#fae3a2;border-radius:4px;padding:1px 5px;cursor:pointer">\u2212</button>
        <button type="button" class="sr-lvl" data-op="+" title="Aumentar n\xEDvel" style="background:#1c283e;border:1px solid rgba(223,195,125,0.3);color:#fae3a2;border-radius:4px;padding:1px 5px;cursor:pointer">+</button>
        <button type="button" class="sr-del" title="Remover">\u2715</button>
      `,_.querySelectorAll(".sr-lvl").forEach(O=>{O.onclick=K=>{K.stopPropagation(),Se();let re=O.dataset.op==="+"?1:-1;x.lvl=Math.max(1,Math.min(20,x.lvl+re)),x.team==="enemy"&&(x.maxHp=Math.max(30,x.maxHp+re*14),typeof x.atk=="number"&&(x.atk=Math.max(1,x.atk+re*2)),typeof x.matk=="number"&&(x.matk=Math.max(1,x.matk+re*2)),typeof x.def=="number"&&(x.def=Math.max(0,x.def+re)),typeof x.mdef=="number"&&(x.mdef=Math.max(0,x.mdef+re))),I(),ce()}}),_.onclick=()=>{M?.layerId&&(N={layerId:M.layerId,x:x.x,y:x.y}),rt()},_.querySelector(".sr-del").onclick=O=>{O.stopPropagation(),Se(),m.spawns=m.spawns.filter(K=>K.id!==x.id),I(),$(),ce()},b.appendChild(_)}}function $(){Ie(m);let b=Zn(m);a("valTiles").textContent=`${b.walkableTiles} tiles`,a("valFloors").textContent=`${Oe().length} layer${Oe().length===1?"":"s"}`,a("valRing").textContent=`${b.ringoutEdgeTiles} bordas`,a("valHeroes").textContent=`${b.heroCount} her\xF3is`,a("valEnemies").textContent=`${b.enemyCount} inimigos`,a("valBarrels").textContent=`${b.barrelCount} ${b.barrelCount===1?"barril":"barris"}`;let x=a("valStatus"),M=[...b.errors.map(H=>`\u26D4 ${H}`),...b.warnings.map(H=>`\u26A0 ${H}`)];M.length===0?(x.className="val-pill ok",x.textContent="\u2713 Mapa v\xE1lido",x.title="Sem erros ou avisos."):(x.className=b.errors.length>0?"val-pill err":"val-pill warn",x.textContent=`${b.errors.length>0?"\u26D4":"\u26A0"} ${M.length} aviso(s)`,x.title=M.join(`
`))}function z(){let b=m.paintedBackdrop,x=Bt(b,He,De,Be),M=oe.axisSpan,H=kt(0,0,0,b,x,!1,0),D=kt(M,0,0,b,x,!1,0),_=kt(0,M,0,b,x,!1,0),O=kt(0,0,1,b,x,!1,0);return{origin:{x:H.sx,y:H.sy},x:{x:D.sx,y:D.sy},y:{x:_.sx,y:_.sy},z:{x:O.sx,y:O.sy}}}function ae(b,x,M){let H=`${b},${x}`,D=(M?et(M):void 0)??Le();if(T==="tile-add")return D.locked?(Pe(D.name),!1):D.tiles[H]?!1:(D.tiles[H]={x:b,y:x},!0);if(T==="tile-erase")return D.locked?(Pe(D.name),!1):D.tiles[H]?(delete D.tiles[H],Yn(m,b,x,D.id),N?.layerId===D.id&&N.x===b&&N.y===x&&(N=null),!0):!1;if(T==="elev-up"){if(D.locked)return Pe(D.name),!1;let _=D.tiles[H];if(!_)return D.tiles[H]={x:b,y:x,elev:D.elev},!0;let O=Math.min(Gi,nt(D,_)+1);return O===nt(D,_)?!1:(_.elev=O,!0)}if(T==="elev-down"){if(D.locked)return Pe(D.name),!1;let _=D.tiles[H];if(!_)return!1;let O=nt(D,_);return O<=0?!1:(_.elev=O-1,!0)}if(T==="terr-stone"||T==="terr-grass"||T==="terr-sand"||T==="terr-water"){if(D.locked)return Pe(D.name),!1;D.tiles[H]||(D.tiles[H]={x:b,y:x});let _=D.tiles[H];return delete _.bridge,_.terrain=T==="terr-water"?"water":T==="terr-stone"?"stone":T==="terr-grass"?"grass":"sand",!0}if(T==="bridge-wood"||T==="bridge-stone"){if(D.locked)return Pe(D.name),!1;D.tiles[H]||(D.tiles[H]={x:b,y:x});let O=document.getElementById("bridgeAxis")?.value==="x"?"x":"y";return D.tiles[H].bridge={axis:O,style:T==="bridge-wood"?"wood":"stone"},!0}if(T==="stair")return D.locked?(Pe(D.name),!1):(D.tiles[H]||(D.tiles[H]={x:b,y:x}),D.tiles[H].stair=B,!0);if(T==="blocked")return D.locked?(Pe(D.name),!1):(D.tiles[H]||(D.tiles[H]={x:b,y:x}),D.tiles[H].blocked=!0,!0);if(T==="clear-meta"){if(D.locked)return Pe(D.name),!1;let _=D.tiles[H];return _?(_.blocked=!1,delete _.terrain,delete _.bridge,delete _.stair,!0):!1}if(T.startsWith("prop-"))return D.locked?(Pe(D.name),!1):T==="prop-erase"?Yn(m,b,x,D.id):(D.tiles[H]||(D.tiles[H]={x:b,y:x}),no(m,b,x,D.id,T.replace("prop-","")),!0);if(T==="deploy-tile"||T==="deploy-erase"){if(D.locked)return Pe(D.name),!1;if(!D.tiles[H]){if(T==="deploy-erase")return!1;D.tiles[H]={x:b,y:x}}m.deployTiles||(m.deployTiles=[]);let _=m.deployTiles.findIndex(O=>O.x===b&&O.y===x&&(!O.layerId||O.layerId===D.id));return T==="deploy-erase"?_<0?!1:(m.deployTiles.splice(_,1),!0):_>=0?!1:(m.deployTiles.push({x:b,y:x,layerId:D.id}),!0)}if(T==="spawn-erase"){if(D.locked)return Pe(D.name),!1;let _=m.spawns.length;return m.spawns=m.spawns.filter(O=>!_e(O,b,x,D.id)),I(),m.spawns.length!==_}return T.startsWith("spawn-")?D.locked?(Pe(D.name),!1):(D.tiles[H]||(D.tiles[H]={x:b,y:x}),bn(T,b,x,D.id),I(),!0):!1}function Re(b,x){let M=Le();if(M.locked){Pe(M.name);return}if(M.tiles[`${b},${x}`])return;let H=m.gridSize,D=[{x:b,y:x}],_=new Set([`${b},${x}`]),O=0;for(;D.length>0;){let K=D.shift(),re=`${K.x},${K.y}`;M.tiles[re]||(M.tiles[re]={x:K.x,y:K.y},O++);for(let[Q,de]of[[1,0],[-1,0],[0,1],[0,-1]]){let me=K.x+Q,ie=K.y+de;if(me<0||ie<0||me>=H||ie>=H)continue;let ee=`${me},${ie}`;_.has(ee)||M.tiles[ee]||(_.add(ee),D.push({x:me,y:ie}))}}O>0&&be(`${O} tile(s) preenchidos em "${M.name}".`)}function tt(b,x,M,H){if(T==="tile-select"){let Q=M!==void 0&&H!==void 0?ka(M,H):null;if(Q)N=Q;else{let de=Le();N=de.tiles[`${b},${x}`]?{layerId:de.id,x:b,y:x}:null}rt();return}if(T==="tile-fill"){Re(b,x),we(),$(),ce();return}let D=T.startsWith("prop-")||T.startsWith("spawn-")||T.startsWith("deploy-"),_;if(D){if(j==="active-layer")_=Le().id;else if(M!==void 0&&H!==void 0){let Q=sa(M,H);_=Q.ref?.layerId??Le().id,Q.ref&&(b=Q.ref.x,x=Q.ref.y)}}let K=T==="tile-add"||T==="tile-erase"||T==="elev-up"||T==="elev-down"||T.startsWith("terr-")||T.startsWith("bridge-")||T==="blocked"||T==="clear-meta"?Qa(b,x):[{x:b,y:x}],re=!1;for(let Q of K)ae(Q.x,Q.y,_)&&(re=!0);if(re){Ie(m),we(),rt(),$();let Q=_?et(_):Le(),de=Q?.tiles[`${b},${x}`],me=de&&Q?nt(Q,de):ia(b,x);a("cursorCoord").textContent=`(${b}, ${x}) \u2022 ${me<0?"Vazio":`Z${me}`}`,ce()}}function _e(b,x,M,H){return b.x!==x||b.y!==M?!1:H?(ze(m,b.x,b.y,b.layerId)?.layerId??b.layerId)===H:!0}function bn(b,x,M,H){let D=(ie,ee)=>{let ve=Ne[ee],pe=Va[ie];return{id:ie,name:ve.name,lvl:1,team:"hero",role:ve.role,emblem:ve.emblem,emblemBg:ve.emblemBg,sprite:ve.sprite,x,y:M,facing:L,maxHp:pe.maxHp,maxPa:pe.maxPa,maxPm:pe.maxPm,spd:pe.spd,jump:Math.max(pe.jump,J),flying:!1,layerId:H,skills:[...ve.skills],passiveId:ve.passiveId,ultimateId:ve.ultimateId}},_={"spawn-h1":D("h1","swordsman"),"spawn-h2":D("h2","archer_novice"),"spawn-h3":D("h3","acolyte"),"spawn-h4":D("h4","thief"),"spawn-h5":D("h5","mage")};if(_[b]){m.spawns=m.spawns.filter(ie=>ie.id!==_[b].id&&!_e(ie,x,M,H)),m.spawns.push(_[b]);return}let K={"spawn-harpy-wind":{name:"Harpia Vento",sprite:"harpy-wind",role:"Voador \u2022 Vento",hp:82,bg:"#7e22ce",spd:12,skills:["garras","rajada_vento"],flying:!0,emblem:"\u{1FAB6}"},"spawn-harpy-claw":{name:"Harpia Garra",sprite:"harpy-claw",role:"Voador \u2022 Fera",hp:88,bg:"#9a3412",spd:15,skills:["garras","rajada_vento"],flying:!0,emblem:"\u{1FAB6}"},"spawn-harpy-storm":{name:"Harpia Tempestade",sprite:"harpy-storm",role:"Elite \u2022 Raio",hp:112,bg:"#1d4ed8",spd:16,skills:["raio_borrasca","garras"],flying:!0,emblem:"\u{1FAB6}"},"spawn-harpy-queen":{name:"Harpia Rainha",sprite:"harpy-queen",role:"Mini-Boss \u2022 Voador",hp:138,bg:"#991b1b",spd:10,skills:["rajada_real","garras"],flying:!0,emblem:"\u{1F451}",boss:!0},"spawn-stone-golem":{name:"Golem de Pedra",sprite:"stone-golem",role:"Terrestre \u2022 Tanque",hp:175,bg:"#475569",spd:8,skills:["esmagamento_sismico"],flying:!1,emblem:"\u{1FAA8}",atk:24,def:16,mdef:8,kbResist:1},"spawn-cloud-mage":{name:"Mago das Nuvens",sprite:"cloud-mage",role:"Flutuante \u2022 Raio",hp:96,bg:"#0284c7",spd:14,skills:["relampago_nuvem","rajada_vento"],flying:!0,emblem:"\u26A1",matk:26,def:7,mdef:14},"spawn-shield-warden":{name:"Sentinela Blindado",sprite:"shield-warden",role:"Elite \u2022 Escudo",hp:148,bg:"#991b1b",spd:10,skills:["investida_escudo","garras"],flying:!1,emblem:"\u{1F6E1}",atk:22,def:15,mdef:10,kbResist:1}}[b];if(!K)return;m.spawns=m.spawns.filter(ie=>!_e(ie,x,M,H));let re=1;for(;m.spawns.some(ie=>ie.id===`e${re}`);)re++;let Q=Math.max(0,F-1),de=!!(V||K.boss),me=Math.round((K.hp+Q*14)*(V&&!K.boss?1.25:1));if(m.spawns.push({id:`e${re}`,name:K.name,lvl:F,team:"enemy",role:K.role,emblem:de?"\u{1F451}":K.emblem??"\u{1FAB6}",emblemBg:K.bg,sprite:K.sprite,x,y:M,facing:L,maxHp:me,maxPa:2,maxPm:K.sprite==="stone-golem"?2:3,spd:K.spd,jump:K.flying?Math.max(2,J):Math.max(1,J),flying:K.flying??!1,atk:(K.atk??6)+Q*2,matk:(K.matk??5)+Q*2,def:(K.def??3)+Q,mdef:(K.mdef??3)+Q,kbResist:K.kbResist,isBoss:de,layerId:H,skills:[...K.skills]}),V&&!K.boss){V=!1;let ie=document.getElementById("spawnBoss");ie&&(ie.checked=!1)}}function gt(b){let x=Math.max(4,Math.min(24,Math.floor(b)));if(x===m.gridSize)return;Se();let M=D=>D.x>=0&&D.y>=0&&D.x<x&&D.y<x;m.gridSize=x;for(let D of Oe()){let _={};for(let[O,K]of Object.entries(D.tiles))M(K)&&(_[O]=K);D.tiles=_}m.waterTiles=m.waterTiles.filter(M),m.stoneTiles=(m.stoneTiles??[]).filter(M),m.grassTiles=(m.grassTiles??[]).filter(M),m.sandTiles=(m.sandTiles??[]).filter(M),m.stairs=m.stairs.filter(M),m.bridges=m.bridges.filter(M),m.walls=m.walls.filter(M),m.vines=m.vines.filter(M),m.waterfallEdges=m.waterfallEdges.filter(M),m.blockedTiles=(m.blockedTiles??[]).filter(M),m.deployTiles=(m.deployTiles??[]).filter(M),m.spawns=m.spawns.filter(D=>M(D));let H={};for(let[D,_]of Object.entries(m.props)){let O=nn(D);O&&O.x>=0&&O.y>=0&&O.x<x&&O.y<x&&(H[D]=_)}m.props=H,Ie(m),W(),ce(),be(`Malha redimensionada para ${x}\xD7${x}.`)}async function yn(){Ie(m),m.name=m.name.trim()||"Fase Customizada",m.id=m.id.toLowerCase().trim().replace(/[^a-z0-9_-]+/g,"-").replace(/^-+|-+$/g,"")||`fase-${Date.now().toString(36)}`;let b=await ur(Wi(m));if(!b.ok)return be(b.error??"Erro ao salvar fase.",!0),!1;if(b.savedTo==="disk"){f=!0,S();let x=u.findIndex(M=>M.id===m.id);x>=0?u[x]=Fe(m):u.push(Fe(m)),g=`project:${m.id}`,ca(g),Ra(),be(`\u{1F4BE} Salvo em assets/stages/${b.fileName}!`)}else g=`custom:${m.id}`,ca(g),Ra(),be('\u{1F4BE} Salvo no navegador (rode "npm run dev" para gravar em assets/stages/).');return ce(),s=!1,r?.onStageSaved?.(Fe(m),b.savedTo==="disk"),!0}function Ba(){let b=m.paintedBackdrop;d.clearRect(0,0,De,Be);let x=20;for(let Q=0;Q<Be;Q+=x)for(let de=0;de<De;de+=x)d.fillStyle=(de/x+Q/x)%2===0?"#182132":"#202b40",d.fillRect(de,Q,x,x);if(oe.showBg&&m.skyBackgroundUrl){let Q=p.stageBgs[m.skyBackgroundUrl]??p.bg;if(Q&&Q.complete&&Q.naturalWidth>0){let de=Math.max(De/Q.naturalWidth,Be/Q.naturalHeight)*1.06,me=Q.naturalWidth*de,ie=Q.naturalHeight*de;d.drawImage(Q,(De-me)/2+He.panX*.08,(Be-ie)/2+He.panY*.06,me,ie)}}let M=Bt(b,He,De,Be),H=b.imageUrl?p.stageBgs[b.imageUrl]:null;H&&H.complete&&H.naturalWidth>0&&(d.save(),d.globalAlpha=b.floorOpacity??1,d.drawImage(H,M.x,M.y,M.w,M.h),d.restore());let D=m.gridSize,_=Oe(),O=Le(),K=new Set;if(U&&T!=="pan"&&T!=="tile-select"&&T!=="tile-fill"&&!T.startsWith("prop-")&&!T.startsWith("spawn-"))for(let Q of Qa(U.x,U.y))K.add(`${Q.x},${Q.y}`);if(R==="tiles"&&oe.ghostGrid){let Q=O.offsetZ??0;d.save();for(let de=0;de<D;de++)for(let me=0;me<D;me++){let ie=`${me},${de}`;if(O.tiles[ie])continue;let ee=xa(me,de,O.elev,b,M,Q);d.beginPath(),d.moveTo(ee[0].x,ee[0].y),d.lineTo(ee[1].x,ee[1].y),d.lineTo(ee[2].x,ee[2].y),d.lineTo(ee[3].x,ee[3].y),d.closePath(),K.has(ie)?(d.fillStyle=Hs(Za(O),.28),d.fill(),d.strokeStyle=O.locked?"#fca5a5":"#fef08a",d.lineWidth=1.6,d.stroke()):(d.strokeStyle="rgba(220, 232, 248, 0.20)",d.lineWidth=.85,d.stroke())}d.restore()}let re=new Map;_.forEach((Q,de)=>{if(Aa(Q))for(let me of Object.values(Q.tiles)){let ie=me.x+me.y;re.has(ie)||re.set(ie,[]),re.get(ie).push({layer:Q,tile:me,layerIdx:de,score:Pa(Q,me,de)})}});for(let Q=0;Q<=(D-1)*2;Q++){let de=re.get(Q);if(de){de.sort((me,ie)=>me.score-ie.score);for(let me of de){let{layer:ie,tile:ee}=me,{x:ve,y:pe}=ee,Ce=`${ve},${pe}`,at=nt(ie,ee),ja=ra(ie,ee),lt=xa(ve,pe,at,b,M,ja),Tt=kt(ve,pe,at,b,M,!1,ja),Mt=Za(ie),Ut=!!ie.locked,bt=R==="tiles"&&oe.dimInactive&&ie.id!==O.id&&!oe.soloFloor?.36:1,Wt=ee.blocked===!0,Qs=N?.layerId===ie.id&&N.x===ve&&N.y===pe,Un=ee.terrain,Il=Un==="water",eo=!!ee.bridge,Pl=!!ee.stair;if(oe.skirts3D&&(at>0||Math.abs(ja)>.01)){let dt=Math.min(26,12*He.zoom),Kt=(jt,Ht,to)=>{d.beginPath(),d.moveTo(jt.x,jt.y),d.lineTo(Ht.x,Ht.y),d.lineTo(Ht.x,Ht.y+dt),d.lineTo(jt.x,jt.y+dt),d.closePath(),d.fillStyle=to,d.fill()};Kt(lt[3],lt[2],`rgba(${Math.round(Mt[0]*.58)}, ${Math.round(Mt[1]*.58)}, ${Math.round(Mt[2]*.58)}, ${.42*oe.gridOpacity*bt})`),Kt(lt[2],lt[1],`rgba(${Math.round(Mt[0]*.34)}, ${Math.round(Mt[1]*.34)}, ${Math.round(Mt[2]*.34)}, ${.5*oe.gridOpacity*bt})`)}if(oc(d,lt,.14),oe.elevColors){let dt=.32*oe.gridOpacity*bt,Kt=Mt[0],jt=Mt[1],Ht=Mt[2];R==="terrain"&&(Un==="stone"&&(Kt=203,jt=213,Ht=225,dt=.42*oe.gridOpacity),Un==="grass"&&(Kt=132,jt=204,Ht=22,dt=.42*oe.gridOpacity),Un==="sand"&&(Kt=234,jt=197,Ht=132,dt=.42*oe.gridOpacity)),Il&&!eo&&(Kt=56,jt=189,Ht=248,dt=.44*oe.gridOpacity*bt),eo&&(Kt=217,jt=152,Ht=78,dt=.44*oe.gridOpacity*bt),Wt&&(Kt=239,jt=68,Ht=68,dt=.48*oe.gridOpacity*bt),d.fillStyle=`rgba(${Kt}, ${jt}, ${Ht}, ${dt})`,d.fill(),(m.deployTiles??[]).some(Wn=>Wn.x===ve&&Wn.y===pe&&(!Wn.layerId||Wn.layerId===ie.id))&&(d.fillStyle=`rgba(56, 189, 248, ${.42*oe.gridOpacity*bt})`,d.fill(),d.strokeStyle=`rgba(125, 211, 252, ${.95*bt})`,d.lineWidth=2,d.stroke())}oe.wireframe&&(d.save(),Ut&&R==="tiles"&&d.setLineDash([4,3]),d.strokeStyle=Qs?"#fef08a":Wt?`rgba(254, 150, 150, ${.9*oe.gridOpacity*bt})`:Ut&&R==="tiles"?`rgba(248, 250, 252, ${.58*oe.gridOpacity})`:`rgba(255, 250, 224, ${.8*oe.gridOpacity*bt})`,d.lineWidth=Qs?2.9:1.15,d.stroke(),d.restore());let Rl=se?.layerId===ie.id&&se.x===ve&&se.y===pe;if(K.has(Ce)&&ie.id===O.id)d.fillStyle=Ut?"rgba(239, 68, 68, 0.34)":"rgba(255, 250, 200, 0.30)",d.fill(),d.strokeStyle=Ut?"#fca5a5":"#ffffff",d.lineWidth=2,d.stroke();else if(Rl||U?.x===ve&&U?.y===pe&&R==="tiles"&&ie.id===O.id){let dt=R==="entities";d.fillStyle=dt?"rgba(52, 211, 153, 0.34)":"rgba(255, 255, 220, 0.24)",d.fill(),d.strokeStyle=dt?"#6ee7b7":"#fef08a",d.lineWidth=2.6,d.stroke()}if(oe.gridOpacity>.3&&Tt.tw>38){d.font="700 9.5px Inter, sans-serif",d.textAlign="center";let dt=Ut&&R==="tiles"?`\u{1F512}${at}`:Wt?"BLK":Pl?`\u2195${at}`:Math.abs(ee.offsetZ??0)>5e-4||ee.elev!==void 0?`${at}*`:`${at}`;d.fillStyle=`rgba(10, 14, 24, ${.76*bt})`,d.fillText(dt,Tt.sx+.7,Tt.sy+3.7),d.fillStyle=Wt?"#fecaca":`rgba(255, 253, 244, ${bt})`,d.fillText(dt,Tt.sx,Tt.sy+3)}}}if(oe.showEntities){if(de)for(let ie of de){let{layer:ee,tile:ve}=ie,pe=Et(m.props,m,ve.x,ve.y,ee.id);if(!pe||!p.props[pe.prop])continue;let Ce=nt(ee,ve),at=ra(ee,ve),ja=p.props[pe.prop],lt=kt(ve.x,ve.y,Ce,b,M,!1,at),Tt=lt.tw*(pe.prop==="pillar"?1:pe.prop==="pillar-broken"?.9:.72),Mt=R==="tiles"&&oe.dimInactive&&ee.id!==O.id&&!oe.soloFloor;d.save(),Mt&&(d.globalAlpha=.42),d.drawImage(ja,lt.sx-Tt/2,lt.sy-Tt*.88+lt.th*.14,Tt,Tt),d.restore()}let me=[];for(let ie of m.spawns){if(ie.x+ie.y!==Q)continue;let ee=ze(m,ie.x,ie.y,ie.layerId),ve=ee?.layerId?et(ee.layerId):void 0;if(ve&&!Aa(ve))continue;let pe=ee?kt(ie.x,ie.y,ee.elev,b,M,!1,ee.offsetZ):kt(ie.x,ie.y,Math.max(0,ia(ie.x,ie.y)),b,M,!0);me.push({u:ie,c:pe,layer:ve})}me.sort((ie,ee)=>ie.c.sy-ee.c.sy);for(let{u:ie,c:ee,layer:ve}of me){let pe=p.sprites[ie.sprite];if(!pe)continue;let Ce=ee.tw*(ie.isBoss?1.15:ie.flying?1.06:.95),at=ve&&R==="tiles"&&oe.dimInactive&&ve.id!==O.id&&!oe.soloFloor;d.save(),at&&(d.globalAlpha=.42),d.fillStyle="rgba(16, 22, 36, 0.32)",d.beginPath(),d.ellipse(ee.sx,ee.sy+2,ee.tw*.25,ee.th*.2,0,0,Math.PI*2),d.fill(),d.drawImage(pe,ee.sx-Ce/2,ee.sy-Ce*.88+ee.th*.12-(ie.flying?8*He.zoom:0),Ce,Ce),d.restore()}}}if(R==="entities"&&se&&(T.startsWith("prop-")||T.startsWith("spawn-"))&&T!=="prop-erase"&&T!=="spawn-erase"){let Q=et(se.layerId),de=Q?.tiles[`${se.x},${se.y}`];if(Q&&de){let me=nt(Q,de),ie=ra(Q,de),ee=kt(de.x,de.y,me,b,M,!1,ie);if(d.save(),d.globalAlpha=.62,T.startsWith("prop-")){let ve=T.replace("prop-",""),pe=p.props[ve];if(pe){let Ce=ee.tw*(ve==="pillar"?1:ve==="pillar-broken"?.9:.72);d.drawImage(pe,ee.sx-Ce/2,ee.sy-Ce*.88+ee.th*.14,Ce,Ce)}}else{let ve={"spawn-h1":"knight","spawn-h2":"archer","spawn-h3":"priestess","spawn-h4":"thief","spawn-h5":"mage","spawn-harpy-wind":"harpy-wind","spawn-harpy-claw":"harpy-claw","spawn-harpy-storm":"harpy-storm","spawn-harpy-queen":"harpy-queen","spawn-stone-golem":"stone-golem","spawn-cloud-mage":"cloud-mage","spawn-shield-warden":"shield-warden"},pe=p.sprites[ve[T]];if(pe){let Ce=ee.tw*1;d.drawImage(pe,ee.sx-Ce/2,ee.sy-Ce*.88+ee.th*.12,Ce,Ce)}}d.restore()}}if(oe.showHandles){let Q=z(),de=[[Q.origin,Q.x,"#f87171"],[Q.origin,Q.y,"#60a5fa"],[Q.origin,Q.z,"#4ade80"]];d.save();for(let[ie,ee,ve]of de)d.strokeStyle=ve,d.lineWidth=2.6,d.beginPath(),d.moveTo(ie.x,ie.y),d.lineTo(ee.x,ee.y),d.stroke();let me=[["origin","#facc15","O"],["x","#ef4444","X"],["y","#3b82f6","Y"],["z","#22c55e","Z"]];for(let[ie,ee,ve]of me){let pe=Q[ie];d.fillStyle=ee,d.strokeStyle="#0f172a",d.lineWidth=2.5,d.beginPath(),d.arc(pe.x,pe.y,11.5,0,Math.PI*2),d.fill(),d.stroke(),d.font="800 11px Inter, sans-serif",d.textAlign="center",d.fillStyle="#0f172a",d.fillText(ve,pe.x,pe.y+4)}d.restore()}i&&!o&&(l=requestAnimationFrame(Ba))}function La(b){T=b,n(".tool-btn").forEach(M=>{M.classList.toggle("active",M.dataset.tool===b)});let x={"spawn-h1":1,"spawn-h2":2,"spawn-h3":1,"spawn-h4":2,"spawn-h5":1,"spawn-harpy-wind":2,"spawn-harpy-claw":2,"spawn-harpy-storm":2,"spawn-harpy-queen":2,"spawn-stone-golem":1,"spawn-cloud-mage":2,"spawn-shield-warden":1};if(x[b]!==void 0){J=x[b];let M=e.querySelector("#spawnJump");M&&(M.value=String(J))}}function _n(b){A=b,n("[data-brush-size]").forEach(M=>{M.classList.toggle("active",Number(M.dataset.brushSize)===b)});let x=`${b}\xD7${b}${b>=3&&C==="diamond"?" \u25C6":""}`;a("brushBadge").textContent=x,a("terrainBrushBadge").textContent=x}function vn(b){R=b,n(".tab-btn").forEach(M=>M.classList.toggle("active",M.dataset.tab===b)),n(".tab-panel").forEach(M=>M.classList.toggle("hidden",M.id!==`panel-${b}`)),oe.showHandles=b==="calibrate",a("togHandles").checked=oe.showHandles,a("canvasModeBadge").textContent=rc[b];let x=lc[b];x&&La(x),b==="calibrate"&&(wa(),Nt()),b==="tiles"&&we()}n(".tab-btn").forEach(b=>{b.onclick=()=>vn(b.dataset.tab)}),n(".tool-btn").forEach(b=>{b.onclick=()=>La(b.dataset.tool)}),n("[data-brush-size]").forEach(b=>{b.onclick=()=>_n(Number(b.dataset.brushSize))}),n("[data-brush-shape]").forEach(b=>{b.onclick=()=>{C=b.dataset.brushShape,n("[data-brush-shape]").forEach(x=>x.classList.toggle("active",x===b)),_n(A)}}),a("stagePicker").onchange=async b=>{let x=b.target.value;if(E=[],P=[],x==="draft")m=Fe(on()??$e[0]);else if(x.startsWith("project:")){let M=x.slice(8),H=u.find(D=>D.id===M);H&&(m=Fe(H))}else if(x.startsWith("builtin:"))m=Fe($e[Number(x.slice(8))]);else if(x.startsWith("custom:")){let M=x.slice(7),H=da().find(D=>D.id===M);H&&(m=Fe(H))}g=x,ca(x),N=null,Gt(m),v=m.layers[m.layers.length-1]?.id??m.layers[0].id,await mt(),W(),ce(),s=!1,be(`Carregado: ${m.name}`)},a("newStageBtn").onclick=async()=>{Se(),m=Jn(10),Gt(m),g="draft",ca("draft"),N=null,v=m.layers[0].id,await mt(),W(),ce(),be("Nova fase em branco criada!")},a("saveStageBtn").onclick=()=>{yn()},a("delStageBtn").onclick=async()=>{if(!g.startsWith("project:")&&!g.startsWith("custom:"))return;let b=g.slice(g.indexOf(":")+1);if(!Me){Me=!0,be(`Clique novamente na lixeira para excluir "${m.name}".`),window.setTimeout(()=>{Me=!1},3e3);return}Me=!1,await mr(b),u=u.filter(M=>M.id!==b);let x=da().filter(M=>M.id!==b);localStorage.setItem(xn,JSON.stringify(x)),r?.onStageDeleted?.(b),u.length>0?(m=Fe(u[0]),g=`project:${u[0].id}`):(m=Fe($e[0]),g="builtin:0"),Gt(m),ca(g),v=m.layers[m.layers.length-1]?.id??m.layers[0].id,await mt(),W(),s=!1,be("Fase salva removida.")};let _s=()=>{let b=E.pop();b&&(P.push(JSON.stringify(m)),m=JSON.parse(b),Gt(m),W(),ce())},Os=()=>{let b=P.pop();b&&(E.push(JSON.stringify(m)),m=JSON.parse(b),Gt(m),W(),ce())};a("undoBtn").onclick=_s,a("redoBtn").onclick=Os,a("exportJsonBtn").onclick=()=>{Ie(m),ro(Wi(m)),be(`JSON exportado: ${m.id}.json`)},a("copyTsBtn").onclick=async()=>{Ie(m);try{await navigator.clipboard.writeText(oo(Wi(m))),be("TypeScript copiado!")}catch{be("N\xE3o foi poss\xEDvel copiar \u2014 use Exportar.",!0)}},a("importJsonBtn").onclick=()=>{let b=a("importJsonInput");b.value="",b.click()},a("importJsonInput").onchange=async b=>{let x=b.target,M=x.files?.[0];if(x.value="",!M)return;let H=la(await M.text());if(!H.stage){be(H.error??"JSON inv\xE1lido.",!0);return}Se(),m=H.stage,Gt(m),v=m.layers[0].id,g="draft",ca("draft"),await mt(),W(),ce(),be(`Fase importada: ${m.name}`)};let Ns=b=>{Ie(m);let x=Wi(m),M=ns(x);if(Da(x),!M.ok){be(M.error??"Erro ao salvar rascunho.",!0);return}if(r?.onTestStage){r.onTestStage(x,b);return}window.location.href=b?"./index.html?stage=draft&fury=100":"./index.html?stage=draft"};a("saveAndTestBtn").onclick=()=>Ns(!1),a("saveAndTestFuryBtn").onclick=()=>Ns(!0);let Fs=e.querySelector("#editorBackBtn");Fs&&(Fs.onclick=()=>{r?.onBack?.()});let Vs=e.querySelector("#sendToFlowBtn");Vs&&(Vs.onclick=async()=>{if(s){if(!await yn())return}else Ie(m);r?.onOpenCampaignFlow?.(Fe(m))}),a("clearDeployTilesBtn").onclick=()=>{Se(),m.deployTiles=[],ce(),be("Tiles azuis de respawn limpos.")},a("bgUploadBtn").onclick=()=>a("bgFileInput").click(),a("bgFileInput").onchange=async b=>{let x=b.target.files?.[0];if(!x)return;let{dataUrl:M}=await kl(x,1600,!1);Se(),m.skyBackgroundUrl=M,await mt(),W(),ce(),be("Fundo em tela inteira carregado!")},a("bgPresetBtn").onclick=async()=>{Se();let b=["./assets/bg/sky-clouds-juno.jpg","./assets/bg/sky-breezy-juno.jpg","./assets/bg/sky-sunset-juno.jpg"],x=b.indexOf(m.skyBackgroundUrl??""),M=b[(x+1)%b.length];m.skyBackgroundUrl=M,await mt(),W(),ce(),be(["C\xE9u: Manh\xE3 Solar","C\xE9u: Ventos Nublados","C\xE9u: P\xF4r do Sol"][(x+1)%b.length])},a("bgUrlInp").onchange=async b=>{let x=b.target.value.trim();if(x==="(upload local)")return;Se(),m.skyBackgroundUrl=x,await mt();let M=a("bgThumb");x?(M.src=x,M.style.visibility="visible"):(M.removeAttribute("src"),M.style.visibility="hidden"),ce()},a("floorUploadBtn").onclick=()=>a("floorFileInput").click(),a("floorFileInput").onchange=async b=>{let x=b.target.files?.[0];if(!x)return;let{dataUrl:M,aspect:H}=await kl(x,1500,!0);Se(),m.paintedBackdrop.imageUrl=M,m.paintedBackdrop.imageAspect=H,m.paintedBackdrop.fitMode="contain",await mt(),W(),ce(),be("PNG / Imagem do ch\xE3o carregada!")},a("floorPresetBtn").onclick=async()=>{Se();let b=[{url:"./assets/bg/stage1-penhasco-clean.jpg",label:"Fase 1: Penhasco das Harpias"},{url:"./assets/bg/stage2-ponte-clean.jpg",label:"Fase 2: Ponte dos Ventos"},{url:"./assets/bg/stage3-altar-clean.jpg",label:"Fase 3: Altar do C\xE9u Partido"},{url:"./assets/bg/stage4-cidadela-clean.jpg",label:"Fase 4: Cidadela das Nuvens"},{url:"./assets/bg/stage5-santuario-clean.jpg",label:"Fase 5: Santu\xE1rio do Crep\xFAsculo"}],x=b.findIndex(H=>H.url===m.paintedBackdrop.imageUrl),M=b[(x+1)%b.length];m.paintedBackdrop.imageUrl=M.url,m.paintedBackdrop.imageAspect=16/9,m.paintedBackdrop.fitMode="cover",await mt(),W(),ce(),be(M.label)},a("floorClearBtn").onclick=()=>{Se(),m.paintedBackdrop.imageUrl="",W(),ce(),be("Imagem do ch\xE3o removida (modo grade pura).")},a("floorUrlInp").onchange=async b=>{let x=b.target.value.trim();if(x==="(upload local)")return;Se(),m.paintedBackdrop.imageUrl=x,await mt();let M=x?p.stageBgs[x]:null;M&&M.naturalWidth>0&&M.naturalHeight>0&&(m.paintedBackdrop.imageAspect=M.naturalWidth/M.naturalHeight);let H=a("floorThumb");x?(H.src=x,H.style.visibility="visible"):(H.removeAttribute("src"),H.style.visibility="hidden"),wt(),ce()},a("floorFit").onchange=b=>{m.paintedBackdrop.fitMode=b.target.value,wt(),ce()};let On=(b,x,M,H,D)=>{let _=a(b),O=a(x),K=Number(_.min),re=Number(_.max);_.oninput=()=>{let Q=Number(_.value);m.paintedBackdrop[M]=Q,Lt(O,Q*H,D),wt(),ce()},O.oninput=()=>{let Q=Number(O.value);if(!Number.isFinite(Q))return;let de=Math.max(K,Math.min(re,Q/H));m.paintedBackdrop[M]=de,_.value=String(de),wt(),ce()}};On("floorScale","floorScaleNum","floorScale",100,1),On("floorOffX","floorOffXNum","floorOffsetX",1,3),On("floorOffY","floorOffYNum","floorOffsetY",1,3),On("floorOpacity","floorOpacityNum","floorOpacity",100,0),a("metaName").oninput=b=>{m.name=b.target.value,ce()},a("metaSub").oninput=b=>{m.subtitle=b.target.value,ce()},a("metaId").oninput=b=>{m.id=b.target.value.trim()||"custom-stage",ce()},a("metaTheme").onchange=b=>{m.theme=b.target.value,ce()};let Yi=document.getElementById("metaMusicTrack");Yi&&(Yi.onchange=()=>{let b=Yi.value.trim();b?m.musicTrack=b:delete m.musicTrack,ce()}),a("metaTurnLimit").onchange=b=>{m.turnLimit=Math.max(5,Number(b.target.value)||15),ce()},a("metaMaxDeploy").onchange=b=>{m.maxDeploy=Math.max(1,Math.min(6,Number(b.target.value)||3)),ce()},a("axisSpanSel").onchange=b=>{oe.axisSpan=Number(b.target.value)||4},a("calStepSel").onchange=b=>{q=Number(b.target.value)||.001},a("snapIsoBtn").onclick=()=>{Se();let b=m.paintedBackdrop,x=Number.isFinite(b.imageAspect)&&b.imageAspect>0?b.imageAspect:16/9,M=Math.max(.015,Math.abs(b.vxU));b.vxU=M,b.vxV=M*.5*x,b.vyU=-M,b.vyV=M*.5*x,wa(),ce(),be("Eixos alinhados em propor\xE7\xE3o isom\xE9trica 2:1 exata!")};let zs=(b,x)=>{if(!b||typeof b!="object")return!1;let M=["originU","originV","vxU","vxV","vyU","vyV","dzV","imageAspect"];if(!M.slice(0,2).every(_=>typeof b[_]=="number"&&Number.isFinite(b[_])))return!1;Se();let D=m.paintedBackdrop;for(let _ of M){let O=b[_];if(typeof O=="number"&&Number.isFinite(O)){if(_==="imageAspect"&&O<=0)continue;D[_]=O}}if((b.fitMode==="cover"||b.fitMode==="contain")&&(D.fitMode=b.fitMode),typeof b.floorScale=="number"&&Number.isFinite(b.floorScale)&&(D.floorScale=Math.max(.2,Math.min(2.5,b.floorScale))),typeof b.floorOffsetX=="number"&&Number.isFinite(b.floorOffsetX)&&(D.floorOffsetX=b.floorOffsetX),typeof b.floorOffsetY=="number"&&Number.isFinite(b.floorOffsetY)&&(D.floorOffsetY=b.floorOffsetY),typeof b.floorOpacity=="number"&&Number.isFinite(b.floorOpacity)&&(D.floorOpacity=Math.max(.1,Math.min(1,b.floorOpacity))),b.elevOffsets&&typeof b.elevOffsets=="object"){let _={};for(let[O,K]of Object.entries(b.elevOffsets))typeof K=="number"&&Number.isFinite(K)&&(_[Number(O)]=K);D.elevOffsets=_}if(b.layerOffsets&&typeof b.layerOffsets=="object"){let _=b.layerOffsets;for(let O of Oe()){let K=_[String(O.elev)];typeof K=="number"&&Number.isFinite(K)&&(O.offsetZ=K)}}return W(),ce(),be(x),!0};a("copyCalBtn").onclick=async()=>{let b=m.paintedBackdrop,x={};for(let H of Oe())typeof H.offsetZ=="number"&&Number.isFinite(H.offsetZ)&&(x[String(H.elev)]=H.offsetZ);let M=JSON.stringify({originU:b.originU,originV:b.originV,vxU:b.vxU,vxV:b.vxV,vyU:b.vyU,vyV:b.vyV,dzV:b.dzV,imageAspect:b.imageAspect,fitMode:b.fitMode??"cover",floorScale:b.floorScale??1,floorOffsetX:b.floorOffsetX??0,floorOffsetY:b.floorOffsetY??0,floorOpacity:b.floorOpacity??1,elevOffsets:b.elevOffsets??{},layerOffsets:x},null,2);ne=M;try{localStorage.setItem(Z,M)}catch{}try{await navigator.clipboard.writeText(M)}catch{}be("Perspectiva copiada (origem + eixos + escala + andares)!")},a("pasteCalBtn").onclick=async()=>{let b=null;try{let x=await navigator.clipboard.readText();if(x&&x.trim().startsWith("{")){let M=JSON.parse(x);typeof M.originU=="number"&&typeof M.vxU=="number"&&(b=M)}}catch{}if(!b){let x=ne;if(!x)try{x=localStorage.getItem(Z)}catch{}if(x)try{b=JSON.parse(x)}catch{}}(!b||!zs(b,"Perspectiva colada!"))&&be("Nenhuma perspectiva v\xE1lida copiada.",!0)},n("[data-persp-preset]").forEach(b=>{b.onclick=()=>{let x=b.dataset.perspPreset,M=u.find(D=>D.id===x)??$e.find(D=>D.id===x);if(!M?.paintedBackdrop){be("Preset n\xE3o encontrado.",!0);return}let H={};for(let D of M.layers??[])typeof D.offsetZ=="number"&&Number.isFinite(D.offsetZ)&&(H[String(D.elev)]=D.offsetZ);zs({...M.paintedBackdrop,layerOffsets:H},`Perspectiva copiada de "${M.name}"!`)}}),a("resetCalBtn").onclick=()=>{Se(),Object.assign(m.paintedBackdrop,{originU:.5,originV:.25,vxU:.04,vxV:.028,vyU:-.04,vyV:.028,dzV:-.075}),W(),ce()},a("resetAllElevOffBtn").onclick=()=>{Se();for(let b of Oe())b.offsetZ=0;Nt(),we(),ce()};let tn=b=>{if(!N||!Number.isFinite(b))return;let x=et(N.layerId),M=x?.tiles[`${N.x},${N.y}`];if(!(!x||!M)){if(x.locked){Pe(x.name);return}Math.abs(b)<4e-4?delete M.offsetZ:M.offsetZ=b,Ie(m),rt(),ce()}};a("calSelTileOff").oninput=b=>{tn(Number(b.target.value)),qn()},a("calSelTileOffNum").oninput=b=>tn(Number(b.target.value)),a("inspOffRange").oninput=b=>{tn(Number(b.target.value)),qn()},a("inspOffNum").oninput=b=>tn(Number(b.target.value)),a("calSelTileReset").onclick=()=>tn(0),a("inspResetOff").onclick=()=>tn(0),a("clearAllTileOffBtn").onclick=()=>{Se();for(let b of Oe())for(let x of Object.values(b.tiles))delete x.offsetZ;Ie(m),rt(),ce(),be("Offsets individuais zerados.")},a("inspActivateLayerBtn").onclick=()=>{N&&(v=N.layerId,we(),rt())},a("inspElevUp").onclick=()=>{if(!N)return;let b=et(N.layerId),x=b?.tiles[`${N.x},${N.y}`];if(!(!b||!x)){if(b.locked){Pe(b.name);return}Se(),x.elev=Math.min(Gi,nt(b,x)+1),Ie(m),we(),rt(),$(),ce()}},a("inspElevDown").onclick=()=>{if(!N)return;let b=et(N.layerId),x=b?.tiles[`${N.x},${N.y}`];if(!(!b||!x)){if(b.locked){Pe(b.name);return}Se(),x.elev=Math.max(0,nt(b,x)-1),Ie(m),we(),rt(),$(),ce()}},a("inspAbyss").onclick=()=>{if(!N)return;let b=et(N.layerId);if(b){if(b.locked){Pe(b.name);return}Se(),delete b.tiles[`${N.x},${N.y}`],Yn(m,N.x,N.y,b.id),N=null,Ie(m),we(),rt(),$(),ce()}},a("inspBlocked").onchange=b=>{if(!N)return;let x=et(N.layerId),M=x?.tiles[`${N.x},${N.y}`];if(!x||!M)return;if(x.locked){Pe(x.name);return}let H=b.target.checked;Se(),M.blocked=H,Ie(m),$(),ce()},a("applyGridSizeBtn").onclick=()=>gt(Number(a("gridSizeInput").value)||10),n("[data-grid-preset]").forEach(b=>{b.onclick=()=>gt(Number(b.dataset.gridPreset))}),a("makeIslandBtn").onclick=()=>{let b=Le();if(b.locked){Pe(b.name);return}Se(),b.tiles={};let x=m.gridSize;for(let M=0;M<x;M++)for(let H=0;H<x;H++)H===0||M===0||H===x-1||M===x-1||(b.tiles[`${H},${M}`]={x:H,y:M});Ie(m),W(),ce(),be(`Ilha base gerada em "${b.name}"!`)},a("clearAllTilesBtn").onclick=()=>{Se();for(let b of Oe())if(!b.locked){b.tiles={};for(let x of Object.keys(m.props))nn(x)?.layerId===b.id&&delete m.props[x]}N=null,Ie(m),W(),ce(),be("Tiles das layers destravadas limpos.")},a("addFloorBtn").onclick=()=>{let b=Oe();if(b.length>Gi){be(`Limite m\xE1ximo de ${Gi+1} andares.`,!0);return}Se();let x=b.length,M=so(x,b,`Andar ${x}`);b.push(M),Sn(m),v=M.id,we(),Nt(),$(),ce(),be(`Nova layer "${M.name}" criada no Andar Z${M.elev}!`)},a("showAllFloorsBtn").onclick=()=>{for(let b of Oe())b.visible=!0;oe.soloFloor=!1,a("togSoloFloor").checked=!1,we()},a("unlockAllFloorsBtn").onclick=()=>{for(let b of Oe())b.locked=!1;we()},a("togSoloFloor").onchange=b=>{oe.soloFloor=b.target.checked,we()},a("togDimInactive").onchange=b=>{oe.dimInactive=b.target.checked},a("togGhostGrid").onchange=b=>{oe.ghostGrid=b.target.checked},a("activeLayerElevNum").onchange=b=>{let x=Oe(),M=Le(),H=Math.max(0,Math.min(x.length-1,Math.floor(Number(b.target.value)||0))),D=x.indexOf(M);if(D===H||D<0)return;Se();let[_]=x.splice(D,1);x.splice(H,0,_),Sn(m),v=_.id,we(),Nt(),I(),$(),ce(),be(`"${_.name}" movida para o Andar Z${_.elev}!`)},a("activeLayerZNum").oninput=b=>{let x=Number(b.target.value);Number.isFinite(x)&&(Le().offsetZ=x,Ie(m),Nt(),ce())},a("fillActiveFloorBtn").onclick=()=>{let b=Le();if(b.locked){Pe(b.name);return}Se();for(let x=0;x<m.gridSize;x++)for(let M=0;M<m.gridSize;M++)b.tiles[`${M},${x}`]={x:M,y:x};Ie(m),W(),ce(),be(`Malha preenchida em "${b.name}".`)},a("clearActiveFloorBtn").onclick=()=>{let b=Le();if(b.locked){Pe(b.name);return}Se();let x=Object.keys(b.tiles).length;b.tiles={};for(let M of Object.keys(m.props))nn(M)?.layerId===b.id&&delete m.props[M];N?.layerId===b.id&&(N=null),Ie(m),W(),ce(),be(`${x} tile(s) removidos de "${b.name}".`)},a("stairDir").onchange=b=>{B=b.target.value},a("spawnFacing").onchange=b=>{L=b.target.value},a("spawnLvl").onchange=b=>{F=Math.max(1,Number(b.target.value)||1)},a("spawnJump").onchange=b=>{J=Math.max(1,Math.min(6,Number(b.target.value)||1))},a("spawnBoss").onchange=b=>{V=b.target.checked},a("entPlacementMode").onchange=b=>{j=b.target.value,we()};let Ta="all",Ji="",Gs=b=>b.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");function Nn(){let b=Gs(Ji.trim()),x=0;n("#entToolGrid .tool-btn").forEach(M=>{if(M.dataset.spawnKeep==="1"){M.classList.remove("hidden");return}let H=Ta==="all"||Ta==="hero"&&M.dataset.spawnTeam==="hero"||Ta==="enemy"&&M.dataset.spawnTeam==="enemy"||Ta==="ground"&&M.dataset.spawnMove==="ground"||Ta==="flying"&&M.dataset.spawnMove==="flying"||Ta==="boss"&&(M.dataset.spawnBoss==="boss"||M.dataset.spawnBoss==="elite"),D=Gs(`${M.textContent??""} ${M.dataset.spawnKeywords??""}`),_=H&&(!b||D.includes(b));M.classList.toggle("hidden",!_),_&&x++}),a("entFilterEmpty").classList.toggle("hidden",x>0)}let Zi=a("entSearchInp");Zi.oninput=()=>{Ji=Zi.value,Nn()},a("entSearchClear").onclick=()=>{Ji="",Zi.value="",Ta="all",n("[data-ent-filter]").forEach(b=>{b.classList.toggle("active",b.dataset.entFilter==="all")}),Nn()},n("[data-ent-filter]").forEach(b=>{b.onclick=()=>{Ta=b.dataset.entFilter||"all",n("[data-ent-filter]").forEach(x=>{x.classList.toggle("active",x===b)}),Nn()}}),Nn(),a("togWire").onchange=b=>{oe.wireframe=b.target.checked},a("togColors").onchange=b=>{oe.elevColors=b.target.checked},a("togSkirts").onchange=b=>{oe.skirts3D=b.target.checked},a("togBg").onchange=b=>{oe.showBg=b.target.checked},a("togEnt").onchange=b=>{oe.showEntities=b.target.checked},a("togHandles").onchange=b=>{oe.showHandles=b.target.checked},a("gridOpacity").oninput=b=>{oe.gridOpacity=Number(b.target.value)},a("resetCamBtn").onclick=()=>{He.zoom=1,He.panX=0,He.panY=0,wt()};let Ma=null,Fn=!1,Vn=!1,zn="",Qi=0,es=0,Gn=!1,Us=b=>{let x=c.getBoundingClientRect();return{x:b.clientX-x.left,y:b.clientY-x.top}};c.addEventListener("contextmenu",b=>b.preventDefault()),c.addEventListener("pointerdown",b=>{let x=Us(b);if(Qi=x.x,es=x.y,b.button===1||b.button===2||Gn||T==="pan"){Fn=!0;return}if(oe.showHandles){let H=z();for(let D of["origin","x","y","z"])if(Math.hypot(x.x-H[D].x,x.y-H[D].y)<=15){Se(),Ma=D;return}}let M=sa(x.x,x.y);if(!M.coord){T==="tile-select"&&(N=null,rt());return}T!=="tile-select"&&Se(),Vn=T!=="tile-fill"&&T!=="tile-select",zn=Te(M.coord.x,M.coord.y,M.ref?.layerId??Le().id),tt(M.coord.x,M.coord.y,x.x,x.y)}),c.addEventListener("pointermove",b=>{let x=Us(b),M=m.paintedBackdrop,H=Bt(M,He,De,Be);if(Fn){He.panX+=x.x-Qi,He.panY+=x.y-es,Qi=x.x,es=x.y;return}if(Ma){let _=(x.x-H.x)/H.w,O=(x.y-H.y)/H.h,K=oe.axisSpan;Ma==="origin"?(M.originU=_,M.originV=O):Ma==="x"?(M.vxU=(_-M.originU)/K,M.vxV=(O-M.originV)/K):Ma==="y"?(M.vyU=(_-M.originU)/K,M.vyV=(O-M.originV)/K):Ma==="z"&&(M.dzV=Math.min(-.005,O-M.originV)),wa(),ce();return}let D=sa(x.x,x.y);if(U=D.coord,se=D.ref,se){let _=et(se.layerId),O=_?.tiles[`${se.x},${se.y}`],K=_&&O?nt(_,O):ia(se.x,se.y);a("cursorCoord").textContent=`(${se.x}, ${se.y}) \u2022 Z${K} \u2022 ${_?.name??""}`}else if(U){let _=ia(U.x,U.y);a("cursorCoord").textContent=`(${U.x}, ${U.y}) \u2022 ${_<0?"Vazio":`Z${_}`}`}else a("cursorCoord").textContent="\u2014";if(Vn&&U&&!T.startsWith("spawn-")&&T!=="elev-up"&&T!=="elev-down"){let _=Te(U.x,U.y,se?.layerId??Le().id);_!==zn&&(zn=_,tt(U.x,U.y,x.x,x.y))}});let Ws=()=>{Fn=!1,Ma=null,Vn=!1,zn=""};window.addEventListener("pointerup",Ws),c.addEventListener("wheel",b=>{b.preventDefault(),He.zoom=Math.max(.45,Math.min(2.8,He.zoom-b.deltaY*.001)),wt()},{passive:!1});let Ks=b=>{if(!i||o)return;let x=b.key.toLowerCase();if((b.ctrlKey||b.metaKey)&&x==="s"){b.preventDefault(),yn();return}let M=b.target?.tagName;if(!(M==="INPUT"||M==="SELECT"||M==="TEXTAREA")){if(b.code==="Space"){Gn=!0;return}if((b.ctrlKey||b.metaKey)&&x==="z")b.preventDefault(),_s();else if((b.ctrlKey||b.metaKey)&&x==="y")b.preventDefault(),Os();else if(x==="b")R!=="tiles"&&vn("tiles"),La("tile-add");else if(x==="e")R!=="tiles"&&vn("tiles"),La("tile-erase");else if(x==="g")R!=="tiles"&&vn("tiles"),La("tile-fill");else if(x==="s")La("tile-select");else if(x==="v")La("pan");else if(b.key==="["){let H=[1,2,3,5];_n(H[Math.max(0,H.indexOf(A)-1)])}else if(b.key==="]"){let H=[1,2,3,5];_n(H[Math.min(H.length-1,H.indexOf(A)+1)])}}},Xs=b=>{b.code==="Space"&&(Gn=!1)},Ys=()=>{i&&!o&&(Ot(),wt())},Js=()=>{Ma=null,Fn=!1,Vn=!1,Gn=!1};window.addEventListener("keydown",Ks),window.addEventListener("keyup",Xs),window.addEventListener("resize",Ys),window.addEventListener("blur",Js);async function Zs(b){let x=await En();u=x.stages,f=x.diskAvailable,S();let M=u.find(_=>_.id===b),H=da().find(_=>_.id===b),D=$e.findIndex(_=>_.id===b);if(M)m=Fe(M),g=`project:${M.id}`;else if(D>=0)m=Fe($e[D]),g=`builtin:${D}`;else if(H)m=Fe(H),g=`custom:${H.id}`;else return;ca(g),N=null,Gt(m),v=m.layers[m.layers.length-1]?.id??m.layers[0].id,await mt(),W(),s=!1,Ot()}async function Cl(){m=Jn(10),Gt(m),g="draft",ca("draft"),N=null,v=m.layers[0].id,await mt(),W(),ce(),Ot(),be("Nova fase em branco criada!")}return r?.startBlank?(m=Jn(10),Gt(m),g="draft",v=m.layers[0].id):r?.initialStageId&&await Zs(r.initialStageId),en(),await mt(),Ot(),W(),vn("images"),s=!!r?.startBlank,l=requestAnimationFrame(Ba),{loadStageById:Zs,createBlankStageNow:Cl,setVisible(b){i=b,b&&!o?(Ot(),cancelAnimationFrame(l),l=requestAnimationFrame(Ba)):cancelAnimationFrame(l)},resizeCanvas(){Ot(),wt()},dispose(){o=!0,cancelAnimationFrame(l),window.removeEventListener("pointerup",Ws),window.removeEventListener("keydown",Ks),window.removeEventListener("keyup",Xs),window.removeEventListener("resize",Ys),window.removeEventListener("blur",Js)}}}typeof document<"u"&&!document.getElementById("gameCanvas")&&window.addEventListener("DOMContentLoaded",()=>{document.body.id=document.body.id||"junoStandaloneEditorRoot",$s({root:document.body,hostId:document.body.id})});var Tl="juno-stage-editor-overlay-css",$n="stageEditorOverlay",Ki=class{constructor(e){k(this,"cb");k(this,"overlay");k(this,"controller",null);k(this,"mountingPromise",null);k(this,"visible",!1);this.cb=e,this.ensureStyles(),this.overlay=this.buildOverlay(),document.body.appendChild(this.overlay)}ensureStyles(){if(document.getElementById(Tl))return;let e=document.createElement("style");e.id=Tl,e.textContent=`
      #${$n} {
        position: fixed;
        inset: 0;
        z-index: 66;
        overflow: hidden;
        background: #0b0f1b;
        pointer-events: auto;
      }
      #${$n}.hidden {
        display: none !important;
      }
    `,document.head.appendChild(e)}buildOverlay(){let e=document.getElementById($n);e&&e.remove();let t=document.createElement("div");return t.id=$n,t.className="hidden",t}async show(e){if(this.visible=!0,this.overlay.classList.remove("hidden"),!this.controller){this.mountingPromise||(this.mountingPromise=$s({root:this.overlay,hostId:$n,initialStageId:e?.stageId,startBlank:e?.startBlank,onBack:()=>this.cb.onBack(),onStageSaved:(t,a)=>this.cb.onStageSaved(t,a),onStageDeleted:t=>this.cb.onStageDeleted(t),onOpenCampaignFlow:t=>this.cb.onOpenCampaignFlow(t),onTestStage:(t,a)=>this.cb.onTestStage(t,a)})),this.controller=await this.mountingPromise,this.mountingPromise=null,this.controller.setVisible(this.visible);return}this.controller.setVisible(!0),e?.startBlank?await this.controller.createBlankStageNow():e?.stageId?await this.controller.loadStageById(e.stageId):this.controller.resizeCanvas()}hide(){this.visible=!1,this.overlay.classList.add("hidden"),this.controller?.setVisible(!1)}isVisible(){return this.visible}};var Ml="juno-cinematic-css";function El(r){return`./assets/portraits/${r}.png`}function dc(r,e="#fde047"){let t=r.trim();return/^#[0-9a-fA-F]{3,8}$/.test(t)||/^(rgba?|hsla?)\(\s*[\d.,\s/%+-]+\)$/.test(t)?t:e}var cc=`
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
  animation: jc-chapter-life 2600ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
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
  animation: jc-turn-glide 1000ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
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
  animation: jc-cutin-bg 1250ms ease-out forwards;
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
  animation: jc-cutin-band-life 1250ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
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
  animation: jc-burst-spin 1250ms linear forwards;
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
  animation: jc-cutin-portrait-in 1250ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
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
  animation: jc-cutin-img-zoom 1250ms ease-out forwards;
}

.jc-cutin-text {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  max-width: 540px;
  animation: jc-cutin-text-in 1250ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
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
  animation: jc-boss-life 1700ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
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
`,pc=[{icon:"\u26F0",title:"Eleva\xE7\xE3o",desc:"Atacar do alto concede +15% de dano por n\xEDvel (at\xE9 +30%). De baixo, o dano cai 10%."},{icon:"\u2694",title:"Costas e Flanco",desc:"Golpear pelas costas d\xE1 +30% de dano e mais F\xFAria; pelo flanco, +15% b\xF4nus."},{icon:"\u{1F4A5}",title:"Barril Explosivo",desc:"Detona em cruz causando 28 de dano, Queimadura (2 turnos), empurr\xE3o e rea\xE7\xE3o em cadeia."},{icon:"\u{1F300}",title:"Ring-Out no Abismo",desc:"Empurrar qualquer inimigo para fora da borda causa abate imediato \u2014 inclusive Bosses!"},{icon:"\u{1F525}",title:"F\xFAria & Arte Suprema",desc:"Combates e jogadas t\xE1ticas enchem a F\xFAria. Em 100%, libere a Suprema sem gastar PA."},{icon:"\u2726",title:"Luz vs Voadores",desc:"Habilidades de Luz causam dano b\xF4nus contra Harpias e quebram a resist\xEAncia a\xE9rea."}],uc=[{key:"A",label:"A\xE7\xF5es"},{key:"1\u20135",label:"Skills"},{key:"U",label:"Suprema (100%)"},{key:"Z",label:"Desfazer"},{key:"Q / E",label:"Girar c\xE2mera"},{key:"R",label:"Centralizar"},{key:"Espa\xE7o / Enter",label:"Passar turno / Avan\xE7ar"},{key:"H / ?",label:"Guia T\xE1tico"},{key:"Esc",label:"Voltar / Fechar"}],Xi=class{constructor(){k(this,"chapterEl",null);k(this,"chapterTimer",null);k(this,"turnEl",null);k(this,"turnTimer",null);k(this,"bossEl",null);k(this,"bossTimer",null);k(this,"cutinEl",null);k(this,"cutinTimer",null);k(this,"cutinResolve",null);k(this,"dialogueEl",null);k(this,"typeTimer",null);k(this,"dialogueLines",[]);k(this,"dialogueIdx",0);k(this,"dialogueChars",0);k(this,"dialogueDoneCb",null);k(this,"dialogueBlipCb");k(this,"dialogueTextEl",null);k(this,"dialogueNextEl",null);k(this,"dialogueFullText","");k(this,"helpEl",null);k(this,"keyListenerAttached",!1);k(this,"onKeyDown",e=>{if(this.helpEl){e.key==="Escape"&&(e.preventDefault(),e.stopPropagation(),this.toggleHelpModal(!1));return}this.dialogueEl&&(e.key===" "||e.key==="Enter"?(e.preventDefault(),e.stopPropagation(),this.advanceDialogue()):e.key==="Escape"&&(e.preventDefault(),e.stopPropagation(),this.finishDialogue()))});this.ensureStyles()}ensureStyles(){if(document.getElementById(Ml))return;let e=document.createElement("style");e.id=Ml,e.textContent=cc,document.head.appendChild(e)}syncKeyListener(){let e=!!(this.dialogueEl||this.helpEl);e&&!this.keyListenerAttached?(window.addEventListener("keydown",this.onKeyDown,!0),this.keyListenerAttached=!0):!e&&this.keyListenerAttached&&(window.removeEventListener("keydown",this.onKeyDown,!0),this.keyListenerAttached=!1)}showChapterBanner(e,t,a){this.ensureStyles(),this.clearChapterBanner();let n=document.createElement("div");n.className="jc-chapter-wrap",n.setAttribute("role","status");let i=document.createElement("div");i.className="jc-chapter-band";let o=document.createElement("div");o.className="jc-chapter-sheen",i.appendChild(o);let s=document.createElement("div");s.className="jc-chapter-eyebrow",s.textContent=e,i.appendChild(s);let l=document.createElement("h2");l.className="jc-chapter-title",l.textContent=t,i.appendChild(l);let c=document.createElement("div");c.className="jc-chapter-ornament",c.append(document.createElement("span"),document.createElement("i"),document.createElement("span")),i.appendChild(c);let d=document.createElement("div");d.className="jc-chapter-obj",d.textContent=a,i.appendChild(d),n.appendChild(i),n.addEventListener("click",()=>this.clearChapterBanner()),document.body.appendChild(n),this.chapterEl=n,this.chapterTimer=window.setTimeout(()=>this.clearChapterBanner(),2600)}showTurnBanner(e,t){this.ensureStyles(),this.clearTurnBanner();let a=document.createElement("div");a.className="jc-turn-wrap",a.setAttribute("aria-live","polite");let n=document.createElement("div");n.className=t?"jc-turn-ribbon enemy":"jc-turn-ribbon";let i=document.createElement("span");i.className="jc-turn-gem";let o=document.createElement("span");o.textContent=e;let s=document.createElement("span");s.className="jc-turn-gem",n.append(i,o,s),a.appendChild(n),document.body.appendChild(a),this.turnEl=a,this.turnTimer=window.setTimeout(()=>this.clearTurnBanner(),1e3)}showDialogue(e,t,a){if(this.ensureStyles(),this.clearDialogueOnly(),e.length===0){t();return}this.dialogueLines=e,this.dialogueIdx=0,this.dialogueDoneCb=t,this.dialogueBlipCb=a;let n=document.createElement("div");n.className="jc-dialogue-scrim",document.body.appendChild(n),this.dialogueEl=n,this.syncKeyListener(),this.renderDialogueLine()}renderDialogueLine(){if(!this.dialogueEl)return;this.clearTypeTimer();let e=this.dialogueLines[this.dialogueIdx];if(!e){this.finishDialogue();return}this.dialogueEl.textContent="";let t=document.createElement("div");t.className=`jc-dialogue-box ${e.side==="right"?"side-right":"side-left"}`,t.setAttribute("role","dialog"),t.setAttribute("aria-label",e.speaker);let a=document.createElement("button");a.type="button",a.className="jc-dialogue-skip",a.textContent="Pular",a.addEventListener("click",g=>{g.stopPropagation(),this.finishDialogue()}),t.appendChild(a);let n=document.createElement("div");n.className="jc-dialogue-portrait";let i=document.createElement("img");i.src=El(e.sprite),i.alt=e.speaker,i.draggable=!1,n.appendChild(i),t.appendChild(n);let o=document.createElement("div");o.className="jc-dialogue-body";let s=document.createElement("div");s.className="jc-dialogue-head";let l=document.createElement("span");l.className="jc-dialogue-speaker",l.textContent=e.speaker;let c=document.createElement("span");c.className="jc-dialogue-role",c.textContent=e.role,s.append(l,c);let d=document.createElement("p");d.className="jc-dialogue-text",d.textContent="";let p=document.createElement("div");p.className="jc-dialogue-foot";let u=document.createElement("span");u.className="jc-dialogue-next";let f=document.createElement("span");f.textContent=this.dialogueIdx<this.dialogueLines.length-1?"Avan\xE7ar":"Iniciar";let h=document.createElement("span");h.className="jc-dialogue-next-gem",u.append(f,h),p.appendChild(u),o.append(s,d,p),t.appendChild(o),t.addEventListener("click",()=>this.advanceDialogue()),this.dialogueEl.appendChild(t),this.dialogueTextEl=d,this.dialogueNextEl=u,this.dialogueFullText=e.text,this.dialogueChars=0,this.typeTimer=window.setInterval(()=>{if(!this.dialogueTextEl){this.clearTypeTimer();return}this.dialogueChars++;let g=this.dialogueFullText[this.dialogueChars-1];this.dialogueTextEl.textContent=this.dialogueFullText.slice(0,this.dialogueChars),g&&g.trim().length>0&&this.dialogueChars%3===1&&this.dialogueBlipCb?.(),this.dialogueChars>=this.dialogueFullText.length&&this.completeCurrentLine()},26)}completeCurrentLine(){this.clearTypeTimer(),this.dialogueChars=this.dialogueFullText.length,this.dialogueTextEl&&(this.dialogueTextEl.textContent=this.dialogueFullText),this.dialogueNextEl?.classList.add("ready")}advanceDialogue(){if(this.dialogueEl){if(this.dialogueChars<this.dialogueFullText.length){this.completeCurrentLine();return}this.dialogueIdx++,this.dialogueIdx>=this.dialogueLines.length?this.finishDialogue():this.renderDialogueLine()}}finishDialogue(){let e=this.dialogueDoneCb;this.clearDialogueOnly(),e?.()}playUltimateCutIn(e,t,a,n,i){this.ensureStyles(),this.clearCutIn();let o=dc(i),s=document.createElement("div");s.className="jc-cutin-root",s.style.setProperty("--jc-accent",o),s.setAttribute("aria-live","assertive");let l=document.createElement("div");l.className="jc-cutin-backdrop",s.appendChild(l);let c=document.createElement("div");c.className="jc-cutin-flash",s.appendChild(c);let d=document.createElement("div");d.className="jc-cutin-band";let p=document.createElement("div");p.className="jc-cutin-tint";let u=document.createElement("div");u.className="jc-cutin-speedlines";let f=document.createElement("div");f.className="jc-cutin-burst";let h=document.createElement("div");h.className="jc-cutin-sweep";let g=document.createElement("div");g.className="jc-cutin-content";let m=document.createElement("div");m.className="jc-cutin-portrait-shell";let S=document.createElement("div");S.className="jc-cutin-portrait-inner";let y=document.createElement("img");y.src=El(e),y.alt=t,y.draggable=!1,S.appendChild(y),m.appendChild(S);let w=document.createElement("div");w.className="jc-cutin-text";let E=document.createElement("div");E.className="jc-cutin-eyebrow",E.textContent=`Arte Suprema \u2022 ${t}`;let P=document.createElement("h2");P.className="jc-cutin-skill",P.textContent=a;let R=document.createElement("p");return R.className="jc-cutin-quote",R.textContent=`\u201C${n}\u201D`,w.append(E,P,R),g.append(m,w),d.append(p,u,f,g,h),s.appendChild(d),document.body.appendChild(s),this.cutinEl=s,new Promise(T=>{this.cutinResolve=T,this.cutinTimer=window.setTimeout(()=>{this.clearCutIn()},1250)})}showBossKillBanner(e,t){this.ensureStyles(),this.clearBossKillBanner();let a=document.createElement("div");a.className="jc-boss-wrap",a.setAttribute("aria-live","assertive");let n=document.createElement("div");n.className=t?"jc-boss-banner ringout":"jc-boss-banner";let i=document.createElement("div");i.className="jc-boss-kicker",i.textContent=t?"\u2726 Golpe de Mestre \u2726":"\u2726 Vit\xF3ria Decisiva \u2726";let o=document.createElement("h2");o.className="jc-boss-title",o.textContent=t?"QUEDA REAL NO ABISMO!":"BOSS ABATIDO!";let s=document.createElement("div");s.className="jc-boss-name",s.textContent=e,n.append(i,o,s),a.appendChild(n),document.body.appendChild(a),this.bossEl=a,this.bossTimer=window.setTimeout(()=>this.clearBossKillBanner(),1700)}toggleHelpModal(e){if(this.ensureStyles(),!(e??!this.helpEl)){this.clearHelpModal();return}if(this.helpEl)return;let a=document.createElement("div");a.className="jc-help-backdrop",a.setAttribute("role","dialog"),a.setAttribute("aria-modal","true"),a.setAttribute("aria-label","Guia T\xE1tico"),a.addEventListener("click",h=>{h.target===a&&this.toggleHelpModal(!1)});let n=document.createElement("div");n.className="jc-help-card";let i=document.createElement("div");i.className="jc-help-head";let o=document.createElement("h3");o.className="jc-help-title",o.textContent="Guia T\xE1tico \u2014 Cr\xF4nicas de Juno";let s=document.createElement("button");s.type="button",s.className="jc-help-close",s.setAttribute("aria-label","Fechar guia"),s.textContent="\xD7",s.addEventListener("click",()=>this.toggleHelpModal(!1)),i.append(o,s);let l=document.createElement("div");l.className="jc-help-grid";for(let h of pc){let g=document.createElement("div");g.className="jc-help-item";let m=document.createElement("div");m.className="jc-help-item-head";let S=document.createElement("span");S.textContent=h.icon;let y=document.createElement("span");y.textContent=h.title,m.append(S,y);let w=document.createElement("p");w.textContent=h.desc,g.append(m,w),l.appendChild(g)}let c=document.createElement("div");c.className="jc-help-keys-wrap";let d=document.createElement("div");d.className="jc-help-keys-title",d.textContent="Atalhos de Batalha";let p=document.createElement("div");p.className="jc-help-keys";for(let h of uc){let g=document.createElement("span");g.className="jc-help-key";let m=document.createElement("kbd");m.textContent=h.key;let S=document.createElement("span");S.textContent=h.label,g.append(m,S),p.appendChild(g)}c.append(d,p);let u=document.createElement("div");u.className="jc-help-foot";let f=document.createElement("button");f.type="button",f.className="jc-help-ok",f.textContent="Entendi",f.addEventListener("click",()=>this.toggleHelpModal(!1)),u.appendChild(f),n.append(i,l,c,u),a.appendChild(n),document.body.appendChild(a),this.helpEl=a,this.syncKeyListener()}isBlocking(){return!!(this.dialogueEl||this.helpEl)}dismissAll(){this.clearChapterBanner(),this.clearTurnBanner(),this.clearBossKillBanner(),this.clearCutIn(),this.clearDialogueOnly(),this.clearHelpModal()}clearTypeTimer(){this.typeTimer!==null&&(window.clearInterval(this.typeTimer),this.typeTimer=null)}clearChapterBanner(){this.chapterTimer!==null&&(window.clearTimeout(this.chapterTimer),this.chapterTimer=null),this.chapterEl?.remove(),this.chapterEl=null}clearTurnBanner(){this.turnTimer!==null&&(window.clearTimeout(this.turnTimer),this.turnTimer=null),this.turnEl?.remove(),this.turnEl=null}clearBossKillBanner(){this.bossTimer!==null&&(window.clearTimeout(this.bossTimer),this.bossTimer=null),this.bossEl?.remove(),this.bossEl=null}clearCutIn(){if(this.cutinTimer!==null&&(window.clearTimeout(this.cutinTimer),this.cutinTimer=null),this.cutinEl?.remove(),this.cutinEl=null,this.cutinResolve){let e=this.cutinResolve;this.cutinResolve=null,e()}}clearDialogueOnly(){this.clearTypeTimer(),this.dialogueEl?.remove(),this.dialogueEl=null,this.dialogueLines=[],this.dialogueIdx=0,this.dialogueChars=0,this.dialogueDoneCb=null,this.dialogueBlipCb=void 0,this.dialogueTextEl=null,this.dialogueNextEl=null,this.dialogueFullText="",this.syncKeyListener()}clearHelpModal(){this.helpEl?.remove(),this.helpEl=null,this.syncKeyListener()}};function qs(r,e){return r.x!==e.x||r.y!==e.y?!1:r.layerId&&e.layerId?r.layerId===e.layerId:!0}async function mc(){let r=document.getElementById("gameCanvas"),e=new hi,t=new bi,a=new Xi,n=await En(),i=new Set($e.map(I=>I.id)),o=$e.map(I=>I),s=new Set;for(let I of n.stages){I.layers?.length&&Ie(I),s.add(I.id);let $=o.findIndex(z=>z.id===I.id);$>=0?o[$]=I:o.push(I)}for(let I of da())s.has(I.id)||i.has(I.id)||o.some($=>$.id===I.id)||(I.layers?.length&&Ie(I),o.push(I));let l=o,c=null,p=(await Sr(l)).graph,u=new URLSearchParams(window.location.search),f=u.get("stage")==="draft",h=Number(u.get("fury")),g=Number.isFinite(h)&&u.get("fury")!==null?h:null;if(f){let I=on();I&&(I.layers?.length&&Ie(I),c=I.id,l=[...l.filter($=>$.id!==I.id),I])}let m=f&&c?l.findIndex(I=>I.id===c):0;m<0&&(m=0);let S=Mo(),y=new di(l[m],ke,S,void 0,p),w=await Hr(),E=new Ii(r,w);E.resetVisuals(y);let P="cronicas-de-juno-audio-v1",R={muted:!1,musicMuted:!1,musicVolume:.78,sfxVolume:.85};try{let I=localStorage.getItem(P);if(I){let $=JSON.parse(I);typeof $.muted=="boolean"&&(R.muted=$.muted),typeof $.musicMuted=="boolean"&&(R.musicMuted=$.musicMuted),typeof $.musicVolume=="number"&&Number.isFinite($.musicVolume)&&(R.musicVolume=Math.max(0,Math.min(1,$.musicVolume))),typeof $.sfxVolume=="number"&&Number.isFinite($.sfxVolume)&&(R.sfxVolume=Math.max(0,Math.min(1,$.sfxVolume)))}}catch{}e.muted=R.muted,e.setVolume(R.sfxVolume),t.setMuted(R.musicMuted),t.setVolume(R.musicVolume);function T(){try{localStorage.setItem(P,JSON.stringify({muted:v.muted,musicMuted:v.musicMuted,musicVolume:t.getVolume(),sfxVolume:e.getVolume()}))}catch{}}let v={started:!1,busy:!1,autoMode:!1,showRolePanel:!1,muted:R.muted,musicMuted:R.musicMuted,fastMode:!1,mode:"move",showSkills:!1,selectedSkillId:null,pendingTargetTile:null,hoverTile:null,stageIndex:m,totalStages:l.length},A="title",C="map",q=[],B=0,L=null,F="",J=performance.now(),V=new Set;function j(I){return v.fastMode?Math.max(120,Math.round(I*.48)):I}function N(I){return I.musicTrack??Cr(I.theme)}function U(I){e.unlock(),t.unlock(),t.play(I)}let se=()=>{e.unlock(),t.unlock(),!t.muted&&!t.getCurrentTrack()&&t.play(A==="battle"?N(y.state.stage):A==="map"||A==="preview"?"worldmap":"title"),window.removeEventListener("pointerdown",se),window.removeEventListener("keydown",se)};window.addEventListener("pointerdown",se,{passive:!0}),window.addEventListener("keydown",se,{passive:!0}),document.addEventListener("visibilitychange",()=>{!document.hidden&&!t.muted&&t.unlock()});function le(I){let $=l[I];return!!($&&(!i.has($.id)||$.id===c))}async function he(I){let $=[];I.skyBackgroundUrl&&$.push(aa(w,I.skyBackgroundUrl).catch(()=>null)),I.paintedBackdrop?.imageUrl&&$.push(aa(w,I.paintedBackdrop.imageUrl).catch(()=>null));let z=new Set;for(let ae of y.state.units)z.add(ae.sprite);for(let ae of I.spawns)z.add(ae.sprite);for(let ae of Object.keys(y.save.heroes)){let Re=y.getHeroClass(ae);z.add(Re.sprite),Re.id==="druid"&&(z.add("druid-wolf"),z.add("druid-bear"))}for(let ae of z)$.push(Pn(w,ae).catch(()=>null));await Promise.all($)}function Z(I){for(let $ of I)switch($.type){case"move":e.step();break;case"undo":e.undo();break;case"attack":{let z=y.getSkillDef($.skillId);z?.id==="tiro_pistol"||z?.id==="salva_canhao"?e.pistolShot():z?.id==="frasco_corrosivo"||z?.id==="elixir_vital"?e.vialSplash():z?.id.includes("flecha")||z?.id.includes("tiro")||z?.id.includes("chuva")?e.arrow():z?.id==="raio_borrasca"||z?.id==="relampago_nuvem"||z?.id==="relampago_cadeia"?e.thunder():z?.id==="rajada_real"?(e.windGust(),e.bossRoar()):z?.element==="fire"&&z.kind==="damage"?e.fireCast():z?.element==="light"&&z.kind==="damage"?e.solar():z?.id.includes("impacto")||z?.id==="investida_escudo"||z?.id==="esmagamento_sismico"?e.shieldSlam():z?.element==="wind"||z?.element==="storm"?e.windGust():(z?.kind==="damage"||z?.kind==="dash")&&e.slash();break}case"damage":$.tag?.includes("ESQUIVA")?e.dodge():($.tag?.includes("CR\xCDTICO")||$.tag?.includes("COSTAS"))&&e.critical();break;case"heal":e.heal();break;case"shield":e.shield();break;case"collision":e.collision();break;case"prop-destroy":$.prop!=="barrel-explosive"&&e.crateBreak();break;case"barrel-explode":e.explosion();break;case"ringout":e.fall(),t.duckFor(1.1,.35);break;case"fury":$.ready?(e.furyReady(),W.toast("\u2600 F\xDARIA DE JUNO 100%! Aperte U para Suprema!",2800)):$.amount>0&&e.furyGain($.total);break;case"ultimate":e.ultimate();break;case"xp":$.leveledUp&&e.levelUp();break;case"transform":e.heal(),W.toast($.form==="wolf"?"\u{1F43A} Forma de Lobo ativada!":$.form==="bear"?"\u{1F43B} Forma de Urso ativada!":"\u{1F33F} Forma Humana restaurada!",1800);break;case"combo":e.critical(),W.toast(`\u26A1 ${$.label}${$.sub?" \u2014 "+$.sub:""}`,2400);break;case"passive-trigger":break;case"death":{let z=y.state.units.find(ae=>ae.id===$.unitId);z?.isBoss&&(a.showBossKillBanner(z.name,$.ringout),t.duckFor(1.8,.25));break}case"end":$.winner==="hero"?t.play("victory"):t.play("defeat");break}}function ne(I){if(Z(I),E.handleEvents(y,I,$=>{y.completeFall($),W.update(y,v)}),I.some($=>$.type==="end")){v.busy=!0;let $=I.some(z=>z.type!=="death"?!1:!!y.state.units.find(ae=>ae.id===z.unitId)?.isBoss);window.setTimeout(()=>{a.dismissAll(),W.setDialogueHidden(!1),W.showEndModal(y,m,l.length,le(m))},$?1550:920)}}async function ye(I,$,z){let ae=y.getSkillDef($),Re=y.state.units.find(_e=>_e.id===I);if(v.pendingTargetTile=null,ae?.isUltimate&&Re){let _e=Tr[$]??{title:ae.name,quote:"Pela luz de Juno!",accent:ae.color},bn=v.busy;v.busy=!0,W.update(y,v),e.ultimateCutIn(),t.duckFor(1.8,.2),await a.playUltimateCutIn(Re.sprite,Re.name,_e.title,_e.quote,_e.accent),v.busy=bn}let tt=y.castSkill($,z);tt.length>0&&(ne(tt),v.mode="move",v.selectedSkillId=null,v.pendingTargetTile=null,v.showSkills=!1,W.update(y,v))}function ue(){v.totalStages=l.length,sa.render(l,m,y,l.map((I,$)=>le($)),p),W.updateTitlePointsBadge(y)}function Me(){ue()}function oe(I){let $=I??[];if($.length>0&&ne($),y.state.ended){v.pendingTargetTile=null,W.update(y,v);return}v.mode="move",v.selectedSkillId=null,v.pendingTargetTile=null,v.showSkills=!1;let z=y.getActive();if(!z){v.busy=!1;return}if(L!==z.team&&(L=z.team,v.started&&!a.isBlocking()&&a.showTurnBanner(z.team==="enemy"?"TURNO INIMIGO":"SUA VEZ",z.team==="enemy")),z.team==="enemy"||v.autoMode){v.busy=!0,W.update(y,v),W.toast(`Vez de ${z.name}...`,j(1050));let ae=++B;window.setTimeout(()=>He(ae),j(520))}else v.busy=!1,W.update(y,v),e.turnChime(),W.toast(`${z.name} \u2014 ${z.pa} PA / ${z.pm} PM`)}function He(I){if(I!==B||y.state.ended||!v.started)return;let $=y.getActive();if(!$||!$.alive||$.falling){oe(y.endTurn());return}let z=y.decideAI();if(z.moveTo){let Re=y.moveActive(z.moveTo);ne(Re),W.update(y,v)}let ae=z.moveTo?j(520):j(180);window.setTimeout(()=>{(async()=>I!==B||y.state.ended||(z.skill&&z.targetCoord&&await ye($.id,z.skill.id,z.targetCoord),window.setTimeout(()=>{if(I!==B||y.state.ended)return;let Re=y.endTurn();oe(Re)},j(z.skill?.isUltimate?880:580))))()},ae)}function Qe(){let I={muted:v.muted,musicMuted:v.musicMuted,fastMode:v.fastMode,musicVolume:t.getVolume(),sfxVolume:e.getVolume()};gn.updateOptionsState(I),sa.setOptionsState(I),T(),v.started&&W.update(y,v)}function De(){e.unlock(),e.muted=!e.muted,v.muted=e.muted,Qe()}function Be(){t.unlock(),t.setMuted(!t.muted),v.musicMuted=t.muted,t.muted||(A==="battle"&&v.started?t.play(y.state.ended?y.state.winner==="hero"?"victory":"defeat":N(y.state.stage)):t.play(A==="map"||A==="preview"?"worldmap":"title")),Qe()}function ht(){e.unlock(),e.click(),v.fastMode=!v.fastMode,E.setSpeedScale(v.fastMode?2:1),W.toast(v.fastMode?"Velocidade 2\xD7 ativada!":"Velocidade normal (1\xD7)",1200),Qe()}function be(I,$,z=!1){if($.length>0)y.state=un(I,y.save,$);else{let ae=un(I,y.save);ae.units=ae.units.filter(Re=>Re.team!=="hero"),ae.turnOrder=ae.turnOrder.filter(Re=>ae.units.some(tt=>tt.id===Re)),y.state=ae}if(z){let ae=!!I.paintedBackdrop;E.cam.panX=E.getDefaultPanX(ae),E.cam.panY=E.getDefaultPanY(ae),E.cam.zoom=1}E.resetVisuals(y)}function Pe(){gn.hide(),sa.hide(),wt.hide(),Nt.hide(),we.hide(),en.hide(),wa.hide(),W.hideEndModal(),W.hideTargetHUD(),ut(),v.hoverTile=null,F=""}function Oe(){B++,a.dismissAll(),W.setDialogueHidden(!1),v.started=!1,v.busy=!1,v.autoMode=!1,v.mode="move",v.selectedSkillId=null,v.pendingTargetTile=null,v.showSkills=!1,v.hoverTile=null,Pe(),W.showBattleHUD(!1),A="title",gn.show({hasSave:Eo(),muted:v.muted,musicMuted:v.musicMuted,fastMode:v.fastMode,musicVolume:t.getVolume(),sfxVolume:e.getVolume()}),t.play("title")}function Le(I=!0){B++,a.dismissAll(),W.setDialogueHidden(!1),v.started=!1,v.busy=!1,v.autoMode=!1,v.mode="move",v.selectedSkillId=null,v.pendingTargetTile=null,v.showSkills=!1,v.hoverTile=null,Pe(),W.showBattleHUD(!1),A="map",ue(),sa.setOptionsState({muted:v.muted,musicMuted:v.musicMuted,fastMode:v.fastMode}),sa.show(),I&&t.play("worldmap")}function et(){Pe(),W.showBattleHUD(!1),A="squad",wt.show(y)}function Za(I){Pe(),W.showBattleHUD(!1),A="sheet",Nt.show(y,I)}function Pa(I,$){A!=="flow"&&A!=="editor"&&(C=A==="title"?"title":"map"),Pe(),W.showBattleHUD(!1),A="flow",en.show({stages:l,graph:p,projectStageIds:s,focusStageId:I??l[m]?.id,initialView:$})}function Ot(I,$=!1){(A==="title"||A==="map"||A==="flow")&&(C=A),Pe(),W.showBattleHUD(!1),A="editor",wa.show({stageId:I,startBlank:$})}function Se(I){B++,a.dismissAll(),W.setDialogueHidden(!1),m=Math.max(0,Math.min(l.length-1,I));let $=l[m];v.started=!1,v.busy=!1,v.autoMode=!1,v.mode="move",v.selectedSkillId=null,v.pendingTargetTile=null,v.showSkills=!1,v.hoverTile=null,v.stageIndex=m,v.totalStages=l.length,Pe(),W.showBattleHUD(!1),A="preview",J=performance.now(),we.show(y,$,y.save.lastDeployment),be($,we.getDeployment(),!0),he($),t.play("worldmap")}function ce(I,$,z=!0){B++,a.dismissAll(),W.setDialogueHidden(!1),L=null,m=Math.max(0,Math.min(l.length-1,I));let ae=l[m];$&&$.length>0?(q=$.map(gt=>({...gt})),z&&(Co(y.save,q),Ke(y.save))):$&&$.length===0&&(q=[]),v.stageIndex=m,v.totalStages=l.length,v.busy=!1,v.autoMode=!1,v.mode="move",v.selectedSkillId=null,v.pendingTargetTile=null,v.showSkills=!1,v.hoverTile=null,Pe(),A="battle",J=performance.now();let Re=q.length>0?q:void 0,tt=y.loadStage(ae,Re);g!==null&&y.setFury(g),E.resetVisuals(y),Me(),he(ae),U(N(ae)),v.started=!0,W.showBattleHUD(!0);let _e=wr[ae.id],bn=_e?_e.lines.map(gt=>{if(gt.side!=="left")return gt;let yn=gt.sprite==="knight"||gt.sprite==="swordsman"||gt.sprite==="templar"?"h1":gt.sprite==="archer"||gt.sprite==="archer-novice"||gt.sprite==="druid"?"h2":"h3",Ba=y.getHeroClass(yn);return{...gt,speaker:Ba.name,role:Ba.role,sprite:Ba.portrait}}):[];_e&&!V.has(ae.id)?(V.add(ae.id),v.busy=!0,W.setDialogueHidden(!0),W.update(y,v),a.showChapterBanner(_e.chapter,_e.title,_e.objective),window.setTimeout(()=>{!v.started||y.state.ended||a.showDialogue(bn,()=>{W.setDialogueHidden(!1),oe(tt)},()=>e.dialogueBlip())},1250)):(_e&&a.showChapterBanner(_e.chapter,_e.title,_e.objective),oe(tt))}function qn(I){e.unlock();let $=new FileReader;$.onerror=()=>W.toast("Falha ao ler arquivo JSON.",2800),$.onload=()=>{let z=la(String($.result??""));if(!z.stage){W.toast(`JSON inv\xE1lido: ${z.error??"verifique o arquivo."}`,3400);return}let ae=z.stage;ae.layers?.length&&Ie(ae);let Re=Zn(ae);if(Re.errors.length>0){W.toast(`Fase com erro: ${Re.errors[0]}`,3800);return}let tt=Da(ae);l=[...l.filter(_e=>_e.id!==ae.id),ae],m=l.findIndex(_e=>_e.id===ae.id),m<0&&(m=0),Me(),A==="title"?Le():A==="preview"&&Se(m),W.toast(tt.ok?`Fase "${ae.name}" importada e salva!`:`Fase "${ae.name}" carregada (localStorage cheio).`,3e3)},$.readAsText(I)}function mt(){e.unlock(),e.undo(),co(),lo(),xr(),c=null,l=[...$e],p=_t(l),y.setCampaignGraph(p),m=0,Me(),A==="preview"&&Se(0),W.toast("Fases customizadas e rascunho removidos.",2400)}function Ra(){if(!v.started||v.busy||v.autoMode||y.state.ended||a.isBlocking())return;let I=y.getActive();!I||I.team!=="hero"||(e.unlock(),e.skillOpen(),v.showSkills=!v.showSkills,!v.showSkills&&v.mode==="skill"&&(v.mode="move",v.selectedSkillId=null,v.pendingTargetTile=null),W.update(y,v))}function ia(){!v.started||v.busy||v.autoMode||y.state.ended||(e.unlock(),e.undo(),v.mode="move",v.selectedSkillId=null,v.pendingTargetTile=null,v.showSkills=!1,W.update(y,v))}function Aa(){if(!v.started||v.busy||v.autoMode||y.state.ended||a.isBlocking())return;let I=y.getActive();if(!I||I.team!=="hero")return;if(v.mode!=="skill"||!v.selectedSkillId||!v.pendingTargetTile){W.toast("Escolha o tile alvo no mapa antes de confirmar a Suprema.",2e3);return}let $=y.getActiveSkill(v.selectedSkillId);if(!$?.isUltimate)return;if(y.getFury()<100){W.toast(`F\xFAria insuficiente (${Math.round(y.getFury())}%).`,2e3),ia();return}e.unlock(),e.click();let z={...v.pendingTargetTile};ye(I.id,$.id,z)}function Qa(I){if(!v.started||v.busy||v.autoMode||y.state.ended||a.isBlocking())return;e.unlock(),e.click();let $=y.getActiveSkill(I);if(!$)return;let z=y.getActive();if(z){if($.isUltimate){if(y.getFury()<100){W.toast(`F\xFAria em ${Math.round(y.getFury())}% \u2014 use combos, barris e Ring-Outs!`,2e3);return}v.mode="skill",v.selectedSkillId=$.id,v.showSkills=!1,$.selfCastOnly?(v.pendingTargetTile={x:z.x,y:z.y,layerId:z.layerId},W.toast(`\u2600 ${$.name}: confira os alvos no mapa e confirme (Enter)!`,2600)):(v.pendingTargetTile=null,W.toast(`\u2600 ${$.name}: clique num tile para pr\xE9-visualizar a AoE`,2600)),W.update(y,v);return}if($.selfCastOnly&&z.pa>=$.pa){v.pendingTargetTile=null,ye(z.id,I,{x:z.x,y:z.y,layerId:z.layerId});return}v.mode="skill",v.selectedSkillId=I,v.pendingTargetTile=null,W.toast(`${$.name} Lv${$.level}: ${$.summary}`,2400),W.update(y,v)}}function ka(){if(!v.started||v.busy||v.autoMode||y.state.ended||a.isBlocking())return;let I=y.getActive(),$=y.getActiveUltimate();if(!(!I||I.team!=="hero")){if(!$){W.toast("Arte Suprema bloqueada \u2014 evolua este her\xF3i para Tier 2 (Nvl 6 na Demo)!",2400);return}if(y.getFury()<100){W.toast(`F\xFAria em ${Math.round(y.getFury())}% \u2014 use combos, barris e Ring-Outs!`,2e3);return}Qa($.id)}}let gn=new Ai({onContinue:()=>{e.unlock(),e.click(),U("title"),Le()},onNewGame:()=>{e.unlock(),e.click(),y.replaceSave(Io()),V.clear(),q=[],m=0,U("title"),W.toast("Nova jornada iniciada!"),Le()},onToggleMusic:Be,onToggleMute:De,onToggleSpeed:ht,onMusicVolumeChange:I=>{t.unlock(),t.setVolume(I),T()},onSfxVolumeChange:I=>{e.unlock(),e.setVolume(I),T()},onOpenGuide:()=>{e.unlock(),e.click(),a.toggleHelpModal()},onOpenEditor:()=>{e.unlock(),e.click(),Ot(l[m]?.id)},onOpenCampaignFlow:()=>{e.unlock(),e.click(),Pa()},onImportStageJson:qn,onClearCustomStages:mt}),sa=new Li({onSelectStage:I=>{e.unlock(),e.click(),m=Math.max(0,Math.min(l.length-1,I)),he(l[m])},onStartStage:I=>{e.unlock(),e.click(),Se(I)},onOpenSquad:()=>{e.unlock(),e.click(),et()},onOpenCampaignFlow:()=>{e.unlock(),e.click(),Pa()},onOpenEditor:I=>{e.unlock(),e.click(),Ot(I??l[m]?.id)},onOpenTitle:()=>{e.unlock(),e.click(),Oe()},onOpenGuide:()=>{e.unlock(),e.click(),a.toggleHelpModal()},onToggleMusic:Be,onToggleMute:De,onToggleSpeed:ht,onOpenClasses:()=>{e.unlock(),e.click(),et()}}),en=new zi({onBack:()=>{e.unlock(),e.click(),C==="title"?Oe():Le()},onGraphSaved:I=>{p=Rt(I),y.setCampaignGraph(p),ue()},onOpenEditor:I=>{e.unlock(),e.click(),Ot(I,!1)},onCreateNewStage:()=>{e.unlock(),e.click(),Ot(void 0,!0)},onOpenStagePreview:I=>{let $=l.findIndex(z=>z.id===I);$>=0&&(e.unlock(),e.click(),Se($))},onToast:(I,$)=>W.toast(I,$),onPlaySfx:I=>{e.unlock(),I==="click"?e.click():I==="equip"?e.heal():I==="undo"&&e.undo()}}),wa=new Ki({onBack:()=>{e.unlock(),e.click(),C==="flow"?Pa():C==="title"?Oe():Le()},onStageSaved:(I,$)=>{I.layers?.length&&Ie(I),$&&s.add(I.id);let z=l.findIndex(ae=>ae.id===I.id);z>=0?l[z]=I:l=[...l,I],m=Math.max(0,l.findIndex(ae=>ae.id===I.id)),en.updateData({stages:l,projectStageIds:s}),ue()},onStageDeleted:I=>{s.delete(I),l=l.filter($=>$.id!==I),l.length===0&&(l=[...$e]),m=0,p=mi(p,I),y.setCampaignGraph(p),en.updateData({stages:l,graph:p,projectStageIds:s}),ue()},onOpenCampaignFlow:I=>{I.layers?.length&&Ie(I);let $=l.findIndex(z=>z.id===I.id);$>=0?l[$]=I:l=[...l,I],m=Math.max(0,l.findIndex(z=>z.id===I.id)),p.nodes.some(z=>z.stageId===I.id)||(p=ui(p,I),y.setCampaignGraph(p),W.toast(`"${I.name}" adicionada ao Fluxograma! Posicione e salve a campanha.`,3400)),Pa(I.id,"flow")},onTestStage:(I,$)=>{I.layers?.length&&Ie(I);let z=l.findIndex(ae=>ae.id===I.id);z>=0?l[z]=I:l=[...l,I],m=Math.max(0,l.findIndex(ae=>ae.id===I.id)),he(l[m]),$?(ce(m,[],!1),y.setFury(100),W.update(y,v),W.toast(`Testando "${I.name}" com F\xFAria 100%!`,2600)):Se(m)}}),wt=new ji({onBackToMap:()=>{e.unlock(),e.click(),Le()},onSelectHero:I=>{e.unlock(),e.click(),Za(I)},onSetHeroAIRole:(I,$)=>{e.unlock(),e.click(),y.setAIRole(I,$);let z=y.getHeroClass(I),ae={aggressive:"Agressivo",tactical:"T\xE1tico",guardian:"Guardi\xE3o",support:"Suporte"};W.toast(`${z.shortName}: papel ${ae[$]??$}`)}}),Nt=new qi({onBackToSquad:()=>{e.unlock(),e.click(),et()},onDataChanged:()=>{ue(),W.updateTitlePointsBadge(y),v.started&&W.update(y,v)},onToast:I=>W.toast(I),onPlaySfx:I=>{e.unlock(),I==="click"?e.click():I==="equip"?e.heal():I==="levelup"?e.levelUp():I==="undo"&&e.undo()}}),we=new Oi({onBackToMap:()=>{e.unlock(),e.click(),Le()},onOpenSquad:()=>{e.unlock(),e.click(),et()},onPlayBattle:I=>{e.unlock(),e.click(),ce(m,I,!0)},onDeploymentChanged:I=>{be(l[m],I,!1)},onToast:I=>W.toast(I),onPlaySfx:I=>{e.unlock(),I==="click"?e.click():I==="equip"?e.heal():I==="undo"&&e.undo()}}),W=new Pi({onResetStage:()=>{y.state.ended?Se(m):ce(m,q,!1)},onNextStage:()=>{let I=l[m]?.id;if(I){let z=hr(p,I).find(ae=>l.some(Re=>Re.id===ae))??(()=>{let ae=ba(p),Re=ae.findIndex(tt=>tt.stageId===I);return Re>=0&&Re+1<ae.length?ae[Re+1].stageId:void 0})();if(z){let ae=l.findIndex(Re=>Re.id===z);if(ae>=0){Se(ae);return}}}m+1<l.length?Se(m+1):Le()},onOpenSquadFromEnd:()=>{e.unlock(),e.click(),et()},onOpenWorldMap:()=>{e.unlock(),e.click(),Le()},onToggleAuto:()=>{e.unlock(),e.click(),v.autoMode=!v.autoMode,v.autoMode&&(v.showRolePanel=!0,v.mode="move",v.selectedSkillId=null,v.pendingTargetTile=null,v.showSkills=!1);let I=y.getActive();if(v.autoMode&&I&&I.team==="hero"&&!v.busy&&!y.state.ended){v.busy=!0;let $=++B;He($)}W.update(y,v)},onToggleRolePanel:()=>{e.unlock(),e.click(),v.showRolePanel=!v.showRolePanel,W.renderAutoRolePanel(y,v)},onSetHeroAIRole:(I,$)=>{e.unlock(),e.click(),y.setAIRole(I,$);let z={aggressive:"Agressivo",tactical:"T\xE1tico",guardian:"Guardi\xE3o",support:"Suporte"},ae=y.getHeroClass(I);W.toast(`${ae.shortName}: modo ${z[$]??$}`),W.renderAutoRolePanel(y,v)},onToggleMute:De,onToggleMusic:Be,onToggleSpeed:ht,onToggleHelp:()=>{e.unlock(),e.click(),a.toggleHelpModal()},onRotate:I=>{if(e.unlock(),y.state.stage.paintedBackdrop){W.toast("\xC2ngulo fixo no cen\xE1rio ilustrado.",1600);return}e.rotate(),E.cam.rotation=((E.cam.rotation+I)%4+4)%4},onToggleSkills:Ra,onSelectSkill:Qa,onTriggerUltimate:ka,onConfirmUltimate:Aa,onCancelUltimate:ia,onReturnOrPass:()=>{if(!v.started||v.busy||v.autoMode||y.state.ended||a.isBlocking())return;let I=y.getActive();!I||I.team!=="hero"||(e.unlock(),e.click(),v.mode==="skill"||v.showSkills?(v.mode="move",v.selectedSkillId=null,v.pendingTargetTile=null,v.showSkills=!1,W.update(y,v)):y.canUndoMove()?(ne(y.undoMove()),W.toast("Movimento desfeito!"),W.update(y,v)):oe(y.endTurn()))}});f&&c?(await he(l[m]),Cs(w),ce(m,[],!1),W.toast(`Testando rascunho: ${l[m].name}`,2600)):(Me(),Oe(),Cs(w)),r.addEventListener("pointerdown",()=>{e.unlock()}),r.addEventListener("pointermove",I=>{let $=A==="preview"&&we.isVisible(),z=A==="battle"&&v.started&&!y.state.ended;if(!$&&!z)return;v.hoverTile=E.pickTile(y,I.clientX,I.clientY);let ae=v.hoverTile?`${v.hoverTile.x},${v.hoverTile.y},${v.hoverTile.layerId??""}`:"";if(ae!==F){if(F=ae,$){W.updateTargetHUD(y,v,!0);return}ae&&e.hoverTick(),W.updateTargetHUD(y,v),W.updateTileInfo(y,v)}}),r.addEventListener("pointerleave",()=>{!v.hoverTile&&!F||(v.hoverTile=null,F="",A==="preview"&&we.isVisible()?W.updateTargetHUD(y,v,!0):A==="battle"&&v.started&&!y.state.ended&&(W.updateTargetHUD(y,v),W.updateTileInfo(y,v)))}),r.addEventListener("pointerup",I=>{if(I.button!==0)return;if(A==="preview"&&we.isVisible()){e.unlock();let ae=E.pickTile(y,I.clientX,I.clientY);we.handleCanvasClick(ae);return}if(A!=="battle"||!v.started||y.state.ended||v.busy||v.autoMode||a.isBlocking())return;let $=y.getActive();if(!$||$.team!=="hero")return;let z=E.pickTile(y,I.clientX,I.clientY);if(z){if(v.mode==="move"&&z.x===$.x&&z.y===$.y&&(!z.layerId||!$.layerId||z.layerId===$.layerId)){Ra();return}if(v.mode==="move")y.getReachableForActive().some(Re=>qs(Re,z))&&(ne(y.moveActive(z)),W.update(y,v));else if(v.mode==="skill"&&v.selectedSkillId){let ae=y.getActiveSkill(v.selectedSkillId),tt=y.getSkillTilesForActive(v.selectedSkillId).some(_e=>qs(_e,z));if(ae?.isUltimate){if(!tt){W.toast("Escolha um tile dentro do alcance da Arte Suprema.",1700);return}v.pendingTargetTile&&qs(v.pendingTargetTile,z)?Aa():(e.click(),v.pendingTargetTile=z,W.update(y,v));return}tt&&(v.pendingTargetTile=null,ye($.id,v.selectedSkillId,z))}}}),r.addEventListener("contextmenu",I=>{if(A==="preview"&&we.isVisible()){I.preventDefault(),e.unlock();let $=E.pickTile(y,I.clientX,I.clientY);we.handleCanvasRightClick($)}}),r.addEventListener("dragover",I=>{A!=="preview"||!we.isVisible()||(I.preventDefault(),I.dataTransfer&&(I.dataTransfer.dropEffect="move"),v.hoverTile=E.pickTile(y,I.clientX,I.clientY))}),r.addEventListener("dragleave",()=>{A==="preview"&&(v.hoverTile=null,F="")}),r.addEventListener("drop",I=>{if(A!=="preview"||!we.isVisible())return;I.preventDefault(),e.unlock();let $=I.dataTransfer?.getData("text/plain")||void 0,z=E.pickTile(y,I.clientX,I.clientY);v.hoverTile=z,we.handleCanvasDrop(z,$)}),r.addEventListener("wheel",I=>{I.preventDefault(),E.cam.zoom=Math.max(.68,Math.min(1.85,E.cam.zoom-I.deltaY*8e-4))},{passive:!1}),window.addEventListener("keydown",I=>{if(!(I.defaultPrevented||a.isBlocking())){if(A==="preview"&&we.isVisible()){if(I.key==="h"||I.key==="H"||I.key==="?")a.toggleHelpModal();else if(I.key==="r"||I.key==="R"){let $=!!y.state.stage.paintedBackdrop;E.cam.panX=E.getDefaultPanX($),E.cam.panY=E.getDefaultPanY($),E.cam.zoom=1,W.toast("C\xE2mera centralizada.",1100)}else I.key==="q"||I.key==="Q"?y.state.stage.paintedBackdrop?W.toast("\xC2ngulo fixo no cen\xE1rio ilustrado.",1500):(e.rotate(),E.cam.rotation=((E.cam.rotation-1)%4+4)%4):(I.key==="e"||I.key==="E")&&(y.state.stage.paintedBackdrop?W.toast("\xC2ngulo fixo no cen\xE1rio ilustrado.",1500):(e.rotate(),E.cam.rotation=(E.cam.rotation+1)%4));return}if(!(A!=="battle"||!v.started)){if(I.key==="h"||I.key==="H"||I.key==="?"){a.toggleHelpModal();return}if(I.key==="u"||I.key==="U"){ka();return}if(I.key==="r"||I.key==="R"){let $=!!y.state.stage.paintedBackdrop;E.cam.panX=E.getDefaultPanX($),E.cam.panY=E.getDefaultPanY($),E.cam.zoom=1,W.toast("C\xE2mera centralizada.",1100);return}if(I.key==="q"||I.key==="Q")y.state.stage.paintedBackdrop?W.toast("\xC2ngulo fixo no cen\xE1rio ilustrado.",1500):(e.rotate(),E.cam.rotation=((E.cam.rotation-1)%4+4)%4);else if(I.key==="e"||I.key==="E")y.state.stage.paintedBackdrop?W.toast("\xC2ngulo fixo no cen\xE1rio ilustrado.",1500):(e.rotate(),E.cam.rotation=(E.cam.rotation+1)%4);else if(I.key==="a"||I.key==="A")Ra();else if(["1","2","3","4","5"].includes(I.key)&&!v.busy&&!v.autoMode){let $=y.getActive(),z=Number(I.key)-1;$&&$.team==="hero"&&$.skills[z]&&(v.showSkills=!0,Qa($.skills[z]))}else if(I.key==="Escape"&&(v.mode==="skill"||v.showSkills))v.mode="move",v.selectedSkillId=null,v.pendingTargetTile=null,v.showSkills=!1,W.update(y,v);else if((I.key==="z"||I.key==="Z")&&!v.busy&&!v.autoMode&&y.canUndoMove())ne(y.undoMove()),W.toast("Movimento desfeito!"),W.update(y,v);else if(I.key==="Enter"&&!v.busy&&!v.autoMode&&!y.state.ended){let $=v.mode==="skill"&&v.selectedSkillId&&v.pendingTargetTile?y.getActiveSkill(v.selectedSkillId)?.isUltimate:!1;I.preventDefault(),$?Aa():oe(y.endTurn())}else if(I.key===" "&&!v.busy&&!v.autoMode&&!y.state.ended){if(v.mode==="skill"&&v.selectedSkillId?y.getActiveSkill(v.selectedSkillId)?.isUltimate:!1)return;I.preventDefault(),oe(y.endTurn())}}}}),window.addEventListener("resize",()=>E.resize());function rt(I){let $=Math.min(.05,Math.max(0,(I-J)/1e3));if(J=I,A==="battle"||A==="preview"){let z=A==="preview"&&we.isVisible(),ae={started:v.started,busy:v.busy,autoMode:v.autoMode,mode:v.mode,selectedSkillId:v.selectedSkillId,hoverTile:v.hoverTile,deployMode:z,deployTiles:z?we.getDeployTiles():void 0,selectedDeployHeroId:z?we.getSelectedHeroId():null,pendingTargetTile:v.started?v.pendingTargetTile:null};E.render(y,ae,$,I/1e3)}requestAnimationFrame(rt)}requestAnimationFrame(rt)}window.addEventListener("DOMContentLoaded",()=>{mc()});})();
