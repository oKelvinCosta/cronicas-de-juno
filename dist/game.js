"use strict";(()=>{var Id=Object.defineProperty;var jd=(o,e,t)=>e in o?Id(o,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[e]=t;var S=(o,e,t)=>jd(o,typeof e!="symbol"?e+"":e,t);var ki={h1:{estocada:1,impacto:1,bastiao:0,baluarte_juno:0},h2:{flecha_alta:1,tiro_repulsor:1,salto_acrobatico:0,olho_altitude:0},h3:{onda_solar:1,luz_curativa:1,bencao_celeste:0,aura_celestial:0},h4:{golpe_sombra:1,lanca_adaga:1,passo_fantasma:0,instinto_ladino:0},h5:{seta_ignea:1,rajada_arcana:1,escudo_runico:0,manto_arcano:0}},we={estocada:{id:"estocada",name:"Estocada Real",icon:"\u2694",kind:"damage",element:"physical",statType:"atk",color:"#bae6fd",desc:"Corte preciso de a\xE7o com baixo custo de PA.",levels:[{pa:1,minRange:1,maxRange:1,dmg:28,summary:"28 dano \u2022 1 PA"},{pa:1,minRange:1,maxRange:1,dmg:36,summary:"36 dano \u2022 1 PA"},{pa:1,minRange:1,maxRange:1,dmg:45,appliesVulnerable:1,summary:"45 dano + Vulner\xE1vel (1t)"}]},impacto:{id:"impacto",name:"Impacto de Escudo",icon:"\u{1F6E1}",kind:"damage",element:"physical",statType:"atk",color:"#fb923c",desc:"Empurra o inimigo e quebra sua guarda. Ideal na beira do abismo!",levels:[{pa:2,minRange:1,maxRange:1,dmg:24,kb:1,appliesVulnerable:2,summary:"24 dano \u2022 KB 1 + Vuln (2t)"},{pa:2,minRange:1,maxRange:1,dmg:32,kb:1,appliesVulnerable:2,summary:"32 dano \u2022 KB 1 + Vuln (2t)"},{pa:2,minRange:1,maxRange:1,dmg:38,kb:2,appliesVulnerable:2,summary:"38 dano \u2022 KB 2! + Vuln (2t)"}]},investida_solar:{id:"investida_solar",name:"Investida Solar",icon:"\u26A1",kind:"dash",element:"light",statType:"hybrid",requiresLine:!0,color:"#fde047",desc:"Avan\xE7a em linha reta, golpeia (Luz vs Voador) e empurra o alvo.",levels:[{pa:2,minRange:2,maxRange:3,dmg:26,kb:1,bonusVsFlying:.25,summary:"26 Luz \u2022 Alc 2\u20133 \u2022 KB 1"},{pa:2,minRange:2,maxRange:4,dmg:34,kb:1,bonusVsFlying:.25,summary:"34 Luz \u2022 Alc 2\u20134 \u2022 KB 1"},{pa:2,minRange:2,maxRange:4,dmg:44,kb:1,bonusVsFlying:.35,appliesVulnerable:2,summary:"44 Luz (+35% Voador) + Vuln"}]},bastiao:{id:"bastiao",name:"Basti\xE3o Sagrado",icon:"\u26E8",kind:"buff",element:"light",selfCastOnly:!0,color:"#7dd3fc",desc:"Ergue uma barreira luminosa ao redor do Cavaleiro.",levels:[{pa:1,minRange:0,maxRange:0,shield:28,summary:"+28 Escudo (pr\xF3prio)"},{pa:1,minRange:0,maxRange:0,shield:40,grantPm:1,summary:"+40 Escudo e +1 PM"},{pa:1,minRange:0,maxRange:0,shield:48,grantPm:1,aoe:"cross",summary:"+48 Escudo em cruz (aliados!)"}]},baluarte_juno:{id:"baluarte_juno",name:"Baluarte de Juno",icon:"\u25C8",kind:"passive",element:"light",isPassive:!0,color:"#93c5fd",desc:"Passiva: endurece a armadura e refor\xE7a o impacto contra obst\xE1culos.",levels:[{pa:0,minRange:0,maxRange:0,dmgReductionPct:12,turnStartShield:8,summary:"-12% dano \u2022 +8 Esc/turno"},{pa:0,minRange:0,maxRange:0,dmgReductionPct:20,turnStartShield:14,summary:"-20% dano \u2022 +14 Esc/turno"},{pa:0,minRange:0,maxRange:0,dmgReductionPct:28,turnStartShield:20,collisionBonusPct:35,summary:"-28% \u2022 +20 Esc \u2022 +35% Colis\xE3o"}]},flecha_alta:{id:"flecha_alta",name:"Flecha Celeste",icon:"\u{1F3F9}",kind:"damage",element:"wind",statType:"rangedAtk",arcShot:!0,color:"#86efac",desc:"Disparo longo em arco. Ganha alcance b\xF4nus em altitude elevada.",levels:[{pa:2,minRange:2,maxRange:4,dmg:30,summary:"30 dano \u2022 Alc 2\u20134"},{pa:2,minRange:2,maxRange:5,dmg:38,summary:"38 dano \u2022 Alc 2\u20135"},{pa:2,minRange:2,maxRange:5,dmg:48,appliesVulnerable:1,summary:"48 dano \u2022 Alc 2\u20135 + Vuln"}]},tiro_repulsor:{id:"tiro_repulsor",name:"Tiro Repulsor",icon:"\u{1F4A5}",kind:"damage",element:"wind",statType:"rangedAtk",requiresLoS:!0,color:"#fdba74",desc:"Flecha de impacto (1 PA) que empurra inimigos para longe.",levels:[{pa:1,minRange:1,maxRange:3,dmg:18,kb:1,summary:"18 dano \u2022 Alc 1\u20133 \u2022 KB 1"},{pa:1,minRange:1,maxRange:4,dmg:25,kb:1,summary:"25 dano \u2022 Alc 1\u20134 \u2022 KB 1"},{pa:1,minRange:1,maxRange:4,dmg:30,kb:2,summary:"30 dano \u2022 Alc 1\u20134 \u2022 KB 2!"}]},chuva_flechas:{id:"chuva_flechas",name:"Chuva de Flechas",icon:"\u2604",kind:"damage",element:"wind",statType:"rangedAtk",arcShot:!0,color:"#6ee7b7",desc:"Saraivada em cruz \u2014 excelente para detonar barris explosivos.",levels:[{pa:2,minRange:2,maxRange:4,dmg:22,aoe:"cross",summary:"22 AoE cruz \u2022 Alc 2\u20134"},{pa:2,minRange:2,maxRange:5,dmg:29,aoe:"cross",summary:"29 AoE cruz \u2022 Alc 2\u20135"},{pa:2,minRange:2,maxRange:5,dmg:36,aoe:"cross",appliesVulnerable:2,summary:"36 AoE cruz + Vuln (2t)"}]},salto_acrobatico:{id:"salto_acrobatico",name:"Salto Acrob\xE1tico",icon:"\u21B7",kind:"leap",element:"wind",color:"#a7f3d0",desc:"Salta por cima do terreno (\u0394\u22642) para escapar ou ganhar altitude.",levels:[{pa:1,minRange:1,maxRange:2,summary:"Salta at\xE9 2 tiles (1 PA)"},{pa:1,minRange:1,maxRange:3,summary:"Salta at\xE9 3 tiles (1 PA)"},{pa:1,minRange:1,maxRange:3,shield:14,grantPm:1,summary:"Salta 3 + 14 Esc + 1 PM"}]},olho_altitude:{id:"olho_altitude",name:"Olho da Altitude",icon:"\u25CE",kind:"passive",element:"wind",isPassive:!0,color:"#86efac",desc:"Passiva: multiplica o dom\xEDnio do Arqueiro em plat\xF4s altos.",levels:[{pa:0,minRange:0,maxRange:0,extraElevPct:12,summary:"+12% dano de terreno alto"},{pa:0,minRange:0,maxRange:0,extraElevPct:22,extraBackstabPct:12,summary:"+22% alto \u2022 +12% costas"},{pa:0,minRange:0,maxRange:0,extraElevPct:30,extraBackstabPct:18,extraRangeHigh:1,summary:"+30% alto \u2022 +1 Alc arco"}]},onda_solar:{id:"onda_solar",name:"Onda Solar",icon:"\u2600",kind:"damage",element:"light",statType:"matk",requiresLoS:!0,color:"#fde047",desc:"Feixe de Luz (+25% vs Voadores) que arremessa o inimigo.",levels:[{pa:2,minRange:1,maxRange:3,dmg:26,kb:1,bonusVsFlying:.25,summary:"26 Luz \u2022 Alc 1\u20133 \u2022 KB 1"},{pa:2,minRange:1,maxRange:4,dmg:34,kb:1,bonusVsFlying:.25,summary:"34 Luz \u2022 Alc 1\u20134 \u2022 KB 1"},{pa:2,minRange:1,maxRange:4,dmg:42,kb:2,bonusVsFlying:.35,summary:"42 Luz (+35%) \u2022 KB 2!"}]},luz_curativa:{id:"luz_curativa",name:"Luz Curativa",icon:"\u271A",kind:"heal",element:"light",statType:"matk",color:"#6ee7b7",desc:"Restaura HP de um aliado ou de si mesma.",levels:[{pa:1,minRange:0,maxRange:3,heal:34,summary:"+34 HP \u2022 Alc 0\u20133"},{pa:1,minRange:0,maxRange:4,heal:46,summary:"+46 HP \u2022 Alc 0\u20134"},{pa:1,minRange:0,maxRange:4,heal:58,shield:12,cleanseBurn:!0,summary:"+58 HP + Purificar + 12 Esc"}]},julgamento_juno:{id:"julgamento_juno",name:"Julgamento de Juno",icon:"\u2727",kind:"damage",element:"light",statType:"matk",arcShot:!0,color:"#fef08a",desc:"Luz sagrada em cruz que fragiliza os inimigos atingidos.",levels:[{pa:2,minRange:2,maxRange:4,dmg:22,aoe:"cross",appliesVulnerable:2,bonusVsFlying:.25,summary:"22 AoE Luz + Vuln (2t)"},{pa:2,minRange:2,maxRange:4,dmg:30,aoe:"cross",appliesVulnerable:2,bonusVsFlying:.25,summary:"30 AoE Luz + Vuln (2t)"},{pa:2,minRange:2,maxRange:5,dmg:38,aoe:"cross",appliesVulnerable:2,appliesBurn:2,bonusVsFlying:.3,summary:"38 AoE + Vuln + Queimar"}]},bencao_celeste:{id:"bencao_celeste",name:"B\xEAn\xE7\xE3o Celeste",icon:"\u2726",kind:"buff",element:"light",color:"#bae6fd",desc:"Concede escudo sagrado e mobilidade extra a um aliado.",levels:[{pa:1,minRange:0,maxRange:3,shield:20,grantPm:1,summary:"+20 Esc + 1 PM \u2022 Alc 0\u20133"},{pa:1,minRange:0,maxRange:4,shield:30,grantPm:1,summary:"+30 Esc + 1 PM \u2022 Alc 0\u20134"},{pa:1,minRange:0,maxRange:4,shield:38,grantPm:2,summary:"+38 Esc + 2 PM! \u2022 Alc 0\u20134"}]},aura_celestial:{id:"aura_celestial",name:"Aura Celestial",icon:"\u2740",kind:"passive",element:"light",isPassive:!0,color:"#fde68a",desc:"Passiva: irradia cura aos aliados at\xE9 2 tiles no in\xEDcio do turno dela.",levels:[{pa:0,minRange:0,maxRange:0,auraHeal:8,summary:"Cura +8 HP aliados (2 tiles)"},{pa:0,minRange:0,maxRange:0,auraHeal:12,auraShield:8,summary:"+12 HP e +8 Esc aliados"},{pa:0,minRange:0,maxRange:0,auraHeal:16,auraShield:12,auraVsFlyingPct:18,summary:"+16 HP/+12 Esc \u2022 +18% vs Voador"}]},garras:{id:"garras",name:"Garras Rasantes",icon:"\u{1FAB6}",kind:"damage",element:"physical",statType:"atk",color:"#fda4af",desc:"Ataque veloz de garras afiadas.",levels:[{pa:1,minRange:1,maxRange:1,dmg:20,summary:"20 dano \u2022 1 PA"},{pa:1,minRange:1,maxRange:1,dmg:24,summary:"24 dano \u2022 1 PA"},{pa:1,minRange:1,maxRange:1,dmg:28,summary:"28 dano \u2022 1 PA"}]},rajada_vento:{id:"rajada_vento",name:"Rajada de Vento",icon:"\u{1F300}",kind:"damage",element:"wind",statType:"matk",color:"#d8b4fe",desc:"Bater de asas que empurra o alvo 1 tile.",levels:[{pa:1,minRange:1,maxRange:2,dmg:14,kb:1,summary:"14 dano \u2022 KB 1"},{pa:1,minRange:1,maxRange:2,dmg:18,kb:1,summary:"18 dano \u2022 KB 1"},{pa:1,minRange:1,maxRange:2,dmg:22,kb:1,summary:"22 dano \u2022 KB 1"}]},raio_borrasca:{id:"raio_borrasca",name:"Raio da Borrasca",icon:"\u26A1",kind:"damage",element:"storm",statType:"matk",arcShot:!0,color:"#93c5fd",desc:"Descarga tempestuosa com empurr\xE3o.",levels:[{pa:2,minRange:1,maxRange:3,dmg:22,kb:1,summary:"22 Raio \u2022 KB 1"},{pa:2,minRange:1,maxRange:3,dmg:26,kb:1,summary:"26 Raio \u2022 KB 1"},{pa:2,minRange:1,maxRange:3,dmg:30,kb:1,summary:"30 Raio \u2022 KB 1"}]},rajada_real:{id:"rajada_real",name:"Rajada de Juno",icon:"\u{1F32A}",kind:"damage",element:"wind",statType:"matk",color:"#f472b6",desc:"Vendaval real da Harpia Rainha que arremessa alvos pr\xF3ximos!",levels:[{pa:2,minRange:1,maxRange:2,dmg:19,kb:1,aoe:"cross",summary:"19 AoE cruz \u2022 KB 1"},{pa:2,minRange:1,maxRange:2,dmg:24,kb:1,aoe:"cross",summary:"24 AoE cruz \u2022 KB 1"},{pa:2,minRange:1,maxRange:2,dmg:28,kb:1,aoe:"cross",summary:"28 AoE cruz \u2022 KB 1"}]},egide_aurora:{id:"egide_aurora",name:"\xC9gide da Aurora",icon:"\u2600",kind:"damage",element:"light",statType:"hybrid",isUltimate:!0,selfCastOnly:!0,color:"#fde047",desc:"Arte Suprema: Explos\xE3o solar em grande cruz que repele inimigos e protege aliados!",levels:[{pa:0,minRange:0,maxRange:0,dmg:38,kb:1,aoe:"cross2",shield:28,bonusVsFlying:.35,summary:"38 Luz AoE++ \u2022 KB 1 \u2022 +28 Esc aliados"},{pa:0,minRange:0,maxRange:0,dmg:46,kb:2,aoe:"cross2",shield:36,bonusVsFlying:.35,summary:"46 Luz AoE++ \u2022 KB 2 \u2022 +36 Esc aliados"},{pa:0,minRange:0,maxRange:0,dmg:56,kb:2,aoe:"cross2",shield:45,bonusVsFlying:.4,summary:"56 Luz AoE++ \u2022 KB 2 \u2022 +45 Esc aliados"}]},tempestade_plumas:{id:"tempestade_plumas",name:"Tempestade de Plumas",icon:"\u2726",kind:"damage",element:"wind",statType:"rangedAtk",isUltimate:!0,arcShot:!0,color:"#6ee7b7",desc:"Arte Suprema: Saraivada celeste perfurante de longo alcance com repuls\xE3o dupla!",levels:[{pa:0,minRange:1,maxRange:6,dmg:52,kb:2,aoe:"cross",appliesVulnerable:2,summary:"52 AoE \u2022 Alc 1\u20136 \u2022 KB 2! + Vuln"},{pa:0,minRange:1,maxRange:6,dmg:62,kb:2,aoe:"cross",appliesVulnerable:2,summary:"62 AoE \u2022 Alc 1\u20136 \u2022 KB 2! + Vuln"},{pa:0,minRange:1,maxRange:7,dmg:74,kb:2,aoe:"cross",appliesVulnerable:2,summary:"74 AoE \u2022 Alc 1\u20137 \u2022 KB 2! + Vuln"}]},halito_sol:{id:"halito_sol",name:"H\xE1lito do Sol",icon:"\u2727",kind:"heal",element:"light",statType:"matk",isUltimate:!0,selfCastOnly:!0,color:"#fef08a",desc:"Arte Suprema: Restaura todos os aliados, purifica queimaduras e repele inimigos pr\xF3ximos!",levels:[{pa:0,minRange:0,maxRange:0,heal:50,shield:22,kb:1,aoe:"global",cleanseBurn:!0,summary:"+50 HP + 22 Esc Global + Purifica + KB"},{pa:0,minRange:0,maxRange:0,heal:64,shield:30,kb:1,aoe:"global",cleanseBurn:!0,summary:"+64 HP + 30 Esc Global + Purifica + KB"},{pa:0,minRange:0,maxRange:0,heal:80,shield:40,kb:2,aoe:"global",cleanseBurn:!0,summary:"+80 HP + 40 Esc Global + KB 2"}]},lanca_celeste:{id:"lanca_celeste",name:"Lan\xE7a Celeste",icon:"\u{1F531}",kind:"damage",element:"light",statType:"hybrid",requiresLine:!0,color:"#7dd3fc",desc:"Estocada de longo alcance em linha reta que perfura e empurra o alvo.",levels:[{pa:2,minRange:1,maxRange:2,dmg:32,kb:1,bonusVsFlying:.2,summary:"32 Luz \u2022 Alc 1\u20132 \u2022 KB 1"},{pa:2,minRange:1,maxRange:2,dmg:40,kb:1,bonusVsFlying:.25,summary:"40 Luz \u2022 Alc 1\u20132 \u2022 KB 1"},{pa:2,minRange:1,maxRange:3,dmg:48,kb:2,bonusVsFlying:.3,summary:"48 Luz \u2022 Alc 1\u20133 \u2022 KB 2!"}]},escudo_juizo:{id:"escudo_juizo",name:"Escudo do Ju\xEDzo",icon:"\u26E8",kind:"damage",element:"light",statType:"hybrid",color:"#fbbf24",desc:"Golpe esmagador de escudo-torre que empurra e aplica Vulner\xE1vel.",levels:[{pa:2,minRange:1,maxRange:1,dmg:28,kb:1,appliesVulnerable:2,shield:14,summary:"28 Luz \u2022 KB 1 + Vuln + 14 Esc"},{pa:2,minRange:1,maxRange:1,dmg:36,kb:1,appliesVulnerable:2,shield:20,summary:"36 Luz \u2022 KB 1 + Vuln + 20 Esc"},{pa:2,minRange:1,maxRange:1,dmg:44,kb:2,appliesVulnerable:2,shield:28,summary:"44 Luz \u2022 KB 2! + 28 Esc"}]},consagracao:{id:"consagracao",name:"Consagra\xE7\xE3o Solar",icon:"\u271D",kind:"damage",element:"light",statType:"matk",color:"#fef08a",desc:"Ondas sagradas em cruz que punem inimigos voadores.",levels:[{pa:2,minRange:1,maxRange:2,dmg:24,aoe:"cross",bonusVsFlying:.3,summary:"24 AoE Luz (+30% Voador)"},{pa:2,minRange:1,maxRange:3,dmg:32,aoe:"cross",bonusVsFlying:.3,appliesVulnerable:1,summary:"32 AoE Luz + Vuln (1t)"},{pa:2,minRange:1,maxRange:3,dmg:40,aoe:"cross",bonusVsFlying:.35,appliesVulnerable:2,summary:"40 AoE Luz + Vuln (2t)"}]},protecao_real:{id:"protecao_real",name:"Prote\xE7\xE3o Real",icon:"\u269C",kind:"buff",element:"light",selfCastOnly:!0,color:"#fde68a",desc:"Ergue uma muralha sagrada em cruz, dando Escudo e purificando queimaduras.",levels:[{pa:1,minRange:0,maxRange:0,shield:30,aoe:"cross",cleanseBurn:!0,summary:"+30 Esc em cruz + Purifica"},{pa:1,minRange:0,maxRange:0,shield:42,aoe:"cross",cleanseBurn:!0,summary:"+42 Esc em cruz + Purifica"},{pa:1,minRange:0,maxRange:0,shield:52,aoe:"cross",cleanseBurn:!0,grantPm:1,summary:"+52 Esc em cruz + 1 PM"}]},egide_divina:{id:"egide_divina",name:"\xC9gide Divina",icon:"\u25C8",kind:"passive",element:"light",isPassive:!0,color:"#fbbf24",desc:"Passiva do Templ\xE1rio: barreira sagrada cont\xEDnua e redu\xE7\xE3o de dano elevada.",levels:[{pa:0,minRange:0,maxRange:0,dmgReductionPct:18,turnStartShield:14,summary:"-18% dano \u2022 +14 Esc/turno"},{pa:0,minRange:0,maxRange:0,dmgReductionPct:24,turnStartShield:20,summary:"-24% dano \u2022 +20 Esc/turno"},{pa:0,minRange:0,maxRange:0,dmgReductionPct:30,turnStartShield:26,collisionBonusPct:40,summary:"-30% \u2022 +26 Esc \u2022 +40% Colis\xE3o"}]},juizo_egide:{id:"juizo_egide",name:"Ju\xEDzo da \xC9gide",icon:"\u26E8",kind:"damage",element:"light",statType:"hybrid",isUltimate:!0,selfCastOnly:!0,color:"#f59e0b",desc:"Arte Suprema do Templ\xE1rio: explos\xE3o sagrada em grande cruz + escudo aos aliados!",levels:[{pa:0,minRange:0,maxRange:0,dmg:42,kb:1,aoe:"cross2",shield:45,bonusVsFlying:.35,summary:"42 Luz AoE++ \u2022 KB 1 \u2022 +45 Esc aliados"},{pa:0,minRange:0,maxRange:0,dmg:52,kb:2,aoe:"cross2",shield:55,bonusVsFlying:.4,summary:"52 Luz AoE++ \u2022 KB 2 \u2022 +55 Esc aliados"},{pa:0,minRange:0,maxRange:0,dmg:64,kb:2,aoe:"cross2",shield:65,bonusVsFlying:.45,summary:"64 Luz AoE++ \u2022 KB 2 \u2022 +65 Esc aliados"}]},forma_lobo:{id:"forma_lobo",name:"Forma de Lobo",icon:"\u{1F43A}",kind:"transform",element:"wind",selfCastOnly:!0,color:"#34d399",desc:"Transforma-se em Lobo Espiritual (+2 PM, salto \xE1gil e golpes vorazes)!",levels:[{pa:1,minRange:0,maxRange:0,transformsTo:"wolf",grantPm:2,summary:"Vira Lobo \u2022 +2 PM + Mordida/Bote"},{pa:1,minRange:0,maxRange:0,transformsTo:"wolf",grantPm:2,shield:12,summary:"Vira Lobo \u2022 +2 PM + 12 Esc"},{pa:0,minRange:0,maxRange:0,transformsTo:"wolf",grantPm:3,shield:18,summary:"0 PA! Vira Lobo \u2022 +3 PM + 18 Esc"}]},forma_urso:{id:"forma_urso",name:"Forma de Urso",icon:"\u{1F43B}",kind:"transform",element:"physical",selfCastOnly:!0,color:"#d97706",desc:"Transforma-se em Urso Guardi\xE3o (+35 Escudo e Patada KB 2 devastadora)!",levels:[{pa:1,minRange:0,maxRange:0,transformsTo:"bear",shield:35,summary:"Vira Urso \u2022 +35 Esc + Patada KB 2"},{pa:1,minRange:0,maxRange:0,transformsTo:"bear",shield:48,summary:"Vira Urso \u2022 +48 Esc + Patada KB 2"},{pa:0,minRange:0,maxRange:0,transformsTo:"bear",shield:60,summary:"0 PA! Vira Urso \u2022 +60 Esc + Patada"}]},forma_humana:{id:"forma_humana",name:"Forma Humana",icon:"\u{1F33F}",kind:"transform",element:"light",selfCastOnly:!0,color:"#a7f3d0",desc:"Retorna \xE0 forma original restaurando HP e liberando magias da natureza.",levels:[{pa:0,minRange:0,maxRange:0,transformsTo:"human",heal:18,summary:"0 PA \u2022 Volta + Cura +18 HP"},{pa:0,minRange:0,maxRange:0,transformsTo:"human",heal:28,summary:"0 PA \u2022 Volta + Cura +28 HP"},{pa:0,minRange:0,maxRange:0,transformsTo:"human",heal:38,cleanseBurn:!0,summary:"0 PA \u2022 Volta +38 HP + Purifica"}]},mordida_voraz:{id:"mordida_voraz",name:"Mordida Voraz",icon:"\u{1F9B7}",kind:"damage",element:"physical",statType:"adaptive",color:"#6ee7b7",desc:"Forma de Lobo: ataque r\xE1pido e feroz que rasga a defesa do alvo.",levels:[{pa:1,minRange:1,maxRange:1,dmg:30,appliesVulnerable:1,summary:"30 dano \u2022 1 PA + Vuln (1t)"},{pa:1,minRange:1,maxRange:1,dmg:38,appliesVulnerable:2,summary:"38 dano \u2022 1 PA + Vuln (2t)"},{pa:1,minRange:1,maxRange:1,dmg:46,kb:1,appliesVulnerable:2,summary:"46 dano \u2022 KB 1 + Vuln"}]},bote_lobo:{id:"bote_lobo",name:"Bote do Lobo",icon:"\u{1F43E}",kind:"dash",element:"wind",statType:"adaptive",requiresLine:!0,color:"#34d399",desc:"Forma de Lobo: avan\xE7a em linha reta como um raio e arremessa a presa!",levels:[{pa:2,minRange:2,maxRange:4,dmg:34,kb:1,summary:"34 dano \u2022 Dash 2\u20134 \u2022 KB 1"},{pa:2,minRange:2,maxRange:4,dmg:42,kb:2,summary:"42 dano \u2022 Dash 2\u20134 \u2022 KB 2!"},{pa:2,minRange:2,maxRange:5,dmg:50,kb:2,appliesVulnerable:2,summary:"50 dano \u2022 Dash 2\u20135 \u2022 KB 2!"}]},patada_sismica:{id:"patada_sismica",name:"Patada S\xEDsmica",icon:"\u{1F43E}",kind:"damage",element:"physical",statType:"adaptive",color:"#f59e0b",desc:"Forma de Urso: golpe brutal com impacto duplo \u2014 ideal para Ring-Outs!",levels:[{pa:2,minRange:1,maxRange:1,dmg:34,kb:2,appliesVulnerable:2,summary:"34 dano \u2022 KB 2! + Vuln (2t)"},{pa:2,minRange:1,maxRange:1,dmg:44,kb:2,appliesVulnerable:2,summary:"44 dano \u2022 KB 2! + Vuln (2t)"},{pa:2,minRange:1,maxRange:2,dmg:52,kb:2,aoe:"cross",summary:"52 AoE cruz \u2022 KB 2!"}]},rugido_protetor:{id:"rugido_protetor",name:"Rugido Protetor",icon:"\u{1F50A}",kind:"buff",element:"physical",selfCastOnly:!0,color:"#fbbf24",desc:"Forma de Urso: ruge em cruz protegendo aliados e fortalecendo a pele.",levels:[{pa:1,minRange:0,maxRange:0,shield:32,aoe:"cross",summary:"+32 Esc em cruz (aliados)"},{pa:1,minRange:0,maxRange:0,shield:44,aoe:"cross",grantPm:1,summary:"+44 Esc + 1 PM em cruz"},{pa:1,minRange:0,maxRange:0,shield:56,aoe:"cross2",grantPm:1,summary:"+56 Esc AoE++ + 1 PM"}]},espinhos_juno:{id:"espinhos_juno",name:"Espinhos da Aurora",icon:"\u{1F335}",kind:"damage",element:"wind",statType:"matk",arcShot:!0,color:"#86efac",desc:"Forma Humana: ra\xEDzes e espinhos em cruz que prendem e fragilizam inimigos.",levels:[{pa:2,minRange:2,maxRange:4,dmg:24,aoe:"cross",appliesVulnerable:2,summary:"24 AoE cruz + Vuln (2t)"},{pa:2,minRange:2,maxRange:5,dmg:32,aoe:"cross",appliesVulnerable:2,summary:"32 AoE cruz + Vuln (2t)"},{pa:2,minRange:2,maxRange:5,dmg:40,aoe:"cross",appliesVulnerable:2,kb:1,summary:"40 AoE + Vuln + KB 1!"}]},vigor_selvagem:{id:"vigor_selvagem",name:"Vigor Selvagem",icon:"\u{1F340}",kind:"heal",element:"light",statType:"matk",color:"#4ade80",desc:"Cura natural que purifica queimadura e revigora o aliado.",levels:[{pa:1,minRange:0,maxRange:3,heal:34,cleanseBurn:!0,summary:"+34 HP + Purifica \u2022 Alc 0\u20133"},{pa:1,minRange:0,maxRange:4,heal:46,cleanseBurn:!0,shield:12,summary:"+46 HP + Purifica + 12 Esc"},{pa:1,minRange:0,maxRange:4,heal:58,cleanseBurn:!0,grantPm:1,summary:"+58 HP + Purifica + 1 PM"}]},instinto_selvagem:{id:"instinto_selvagem",name:"Instinto Selvagem",icon:"\u25C8",kind:"passive",element:"wind",isPassive:!0,selfCastOnly:!0,color:"#34d399",desc:"Passiva do Druida: regenera HP todo turno e amplia o poder das formas animais.",levels:[{pa:0,minRange:0,maxRange:0,auraHeal:8,beastBonusDmgPct:15,summary:"+8 HP/t \u2022 +15% dano Bestial"},{pa:0,minRange:0,maxRange:0,auraHeal:12,beastBonusDmgPct:25,summary:"+12 HP/t \u2022 +25% dano Bestial"},{pa:0,minRange:0,maxRange:0,auraHeal:16,beastBonusDmgPct:35,turnStartShield:10,summary:"+16 HP/+10 Esc \u2022 +35% Bestial"}]},furia_fauna:{id:"furia_fauna",name:"F\xFAria da Fauna",icon:"\u{1F43A}",kind:"damage",element:"wind",statType:"matk",isUltimate:!0,selfCastOnly:!0,color:"#34d399",desc:"Arte Suprema do Druida: esp\xEDritos ancestrais em grande cruz com KB 2 e escudo!",levels:[{pa:0,minRange:0,maxRange:0,dmg:46,kb:2,aoe:"cross2",shield:35,grantPm:2,summary:"46 AoE++ \u2022 KB 2! \u2022 +35 Esc + 2 PM"},{pa:0,minRange:0,maxRange:0,dmg:56,kb:2,aoe:"cross2",shield:45,grantPm:2,summary:"56 AoE++ \u2022 KB 2! \u2022 +45 Esc + 2 PM"},{pa:0,minRange:0,maxRange:0,dmg:68,kb:2,aoe:"cross2",shield:55,grantPm:3,summary:"68 AoE++ \u2022 KB 2! \u2022 +55 Esc + 3 PM"}]},punho_vendaval:{id:"punho_vendaval",name:"Punho do Vendaval",icon:"\u270A",kind:"damage",element:"physical",statType:"adaptive",color:"#fb923c",desc:"Golpe marcial veloz (1 PA) que empurra o inimigo.",levels:[{pa:1,minRange:1,maxRange:1,dmg:26,kb:1,summary:"26 dano \u2022 1 PA \u2022 KB 1"},{pa:1,minRange:1,maxRange:1,dmg:34,kb:1,summary:"34 dano \u2022 1 PA \u2022 KB 1"},{pa:1,minRange:1,maxRange:1,dmg:42,kb:2,summary:"42 dano \u2022 1 PA \u2022 KB 2!"}]},palma_espiritual:{id:"palma_espiritual",name:"Palma Espiritual",icon:"\u{1F4A5}",kind:"damage",element:"light",statType:"hybrid",requiresLine:!0,color:"#fde047",desc:"Onda de ki sagrado em linha reta com b\xF4nus contra Voadores e empurr\xE3o duplo!",levels:[{pa:2,minRange:1,maxRange:2,dmg:32,kb:2,bonusVsFlying:.25,appliesVulnerable:2,summary:"32 Luz \u2022 KB 2! + Vuln"},{pa:2,minRange:1,maxRange:3,dmg:40,kb:2,bonusVsFlying:.3,appliesVulnerable:2,summary:"40 Luz \u2022 Alc 1\u20133 \u2022 KB 2!"},{pa:2,minRange:1,maxRange:3,dmg:50,kb:2,bonusVsFlying:.35,appliesVulnerable:2,summary:"50 Luz (+35%) \u2022 KB 2!"}]},passo_relampago:{id:"passo_relampago",name:"Passo Rel\xE2mpago",icon:"\u21B7",kind:"leap",element:"light",color:"#fef08a",desc:"Salta instantaneamente at\xE9 3 tiles para flanquear pelas costas!",levels:[{pa:1,minRange:1,maxRange:3,summary:"Salta at\xE9 3 tiles (1 PA)"},{pa:1,minRange:1,maxRange:3,grantPm:1,summary:"Salta 3 + 1 PM"},{pa:1,minRange:1,maxRange:4,shield:18,grantPm:1,summary:"Salta 4 + 18 Esc + 1 PM"}]},meditacao_solar:{id:"meditacao_solar",name:"Medita\xE7\xE3o Solar",icon:"\u{1F9D8}",kind:"buff",element:"light",selfCastOnly:!0,color:"#fde68a",desc:"Concentra o ki recuperando HP, Escudo e movimento extra.",levels:[{pa:1,minRange:0,maxRange:0,heal:22,shield:20,grantPm:1,summary:"+22 HP + 20 Esc + 1 PM"},{pa:1,minRange:0,maxRange:0,heal:32,shield:28,grantPm:1,cleanseBurn:!0,summary:"+32 HP + 28 Esc + Purifica"},{pa:1,minRange:0,maxRange:0,heal:42,shield:36,grantPm:2,cleanseBurn:!0,summary:"+42 HP + 36 Esc + 2 PM"}]},punho_zen:{id:"punho_zen",name:"Punho Zen",icon:"\u25C8",kind:"passive",element:"light",isPassive:!0,color:"#fb923c",desc:"Passiva do Monge: potencializa golpes de flanco/costas e regenera ki.",levels:[{pa:0,minRange:0,maxRange:0,extraBackstabPct:20,turnStartShield:10,summary:"+20% Costas \u2022 +10 Esc/turno"},{pa:0,minRange:0,maxRange:0,extraBackstabPct:30,turnStartShield:16,summary:"+30% Costas \u2022 +16 Esc/turno"},{pa:0,minRange:0,maxRange:0,extraBackstabPct:40,turnStartShield:22,collisionBonusPct:45,summary:"+40% Costas \u2022 +45% Colis\xE3o"}]},cem_sois:{id:"cem_sois",name:"F\xFAria dos Cem S\xF3is",icon:"\u2600",kind:"damage",element:"light",statType:"hybrid",isUltimate:!0,selfCastOnly:!0,color:"#fb923c",desc:"Arte Suprema do Monge: rajada sagrada em grande cruz com KB 2 explosivo!",levels:[{pa:0,minRange:0,maxRange:0,dmg:54,kb:2,aoe:"cross2",bonusVsFlying:.3,summary:"54 Luz AoE++ \u2022 KB 2!"},{pa:0,minRange:0,maxRange:0,dmg:64,kb:2,aoe:"cross2",bonusVsFlying:.35,summary:"64 Luz AoE++ \u2022 KB 2!"},{pa:0,minRange:0,maxRange:0,dmg:76,kb:2,aoe:"cross2",bonusVsFlying:.4,summary:"76 Luz AoE++ \u2022 KB 2!"}]},golpe_alado:{id:"golpe_alado",name:"Golpe Alado",icon:"\u2694",kind:"damage",element:"light",statType:"hybrid",color:"#38bdf8",desc:"Corte solar em cruz pr\xF3ximo ao Cavaleiro com repuls\xE3o contra voadores.",levels:[{pa:2,minRange:1,maxRange:1,dmg:30,kb:1,aoe:"cross",bonusVsFlying:.25,summary:"30 Luz AoE cruz \u2022 KB 1"},{pa:2,minRange:1,maxRange:1,dmg:38,kb:1,aoe:"cross",bonusVsFlying:.3,summary:"38 Luz AoE cruz \u2022 KB 1"},{pa:2,minRange:1,maxRange:2,dmg:46,kb:2,aoe:"cross",bonusVsFlying:.35,summary:"46 Luz AoE \u2022 Alc 1\u20132 \u2022 KB 2!"}]},voto_cavaleiro:{id:"voto_cavaleiro",name:"Voto do Cavaleiro",icon:"\u{1F6E1}",kind:"passive",element:"light",isPassive:!0,color:"#38bdf8",desc:"Passiva do Cavaleiro: amplia dano de colis\xE3o, concede escudo inicial por turno e firmeza.",levels:[{pa:0,minRange:0,maxRange:0,dmgReductionPct:10,turnStartShield:10,collisionBonusPct:20,summary:"-10% dano \u2022 +10 Esc \u2022 +20% Colis\xE3o"},{pa:0,minRange:0,maxRange:0,dmgReductionPct:16,turnStartShield:16,collisionBonusPct:35,summary:"-16% dano \u2022 +16 Esc \u2022 +35% Colis\xE3o"},{pa:0,minRange:0,maxRange:0,dmgReductionPct:22,turnStartShield:22,collisionBonusPct:50,summary:"-22% dano \u2022 +22 Esc \u2022 +50% Colis\xE3o"}]},tiro_perfurante:{id:"tiro_perfurante",name:"Tiro Perfurante",icon:"\u{1F3AF}",kind:"damage",element:"wind",statType:"rangedAtk",requiresLine:!0,color:"#86efac",desc:"Disparo veloz em linha reta que perfura inimigos alados com empurr\xE3o potente.",levels:[{pa:2,minRange:2,maxRange:4,dmg:34,kb:1,bonusVsFlying:.2,summary:"34 dano \u2022 Linha 2\u20134 \u2022 KB 1"},{pa:2,minRange:2,maxRange:5,dmg:44,kb:2,bonusVsFlying:.25,summary:"44 dano \u2022 Linha 2\u20135 \u2022 KB 2!"},{pa:2,minRange:2,maxRange:6,dmg:54,kb:2,bonusVsFlying:.3,appliesVulnerable:2,summary:"54 dano \u2022 Alc 2\u20136 \u2022 KB 2 + Vuln"}]},marca_cacador:{id:"marca_cacador",name:"Flecha Marcadora",icon:"\u{1F985}",kind:"damage",element:"wind",statType:"rangedAtk",requiresLoS:!0,color:"#4ade80",desc:"Disparo t\xE1tico de 1 PA que exp\xF5e a guarda do alvo (+Vulner\xE1vel) e d\xE1 impulso.",levels:[{pa:1,minRange:2,maxRange:4,dmg:18,appliesVulnerable:2,summary:"18 dano \u2022 1 PA + Vuln (2t)"},{pa:1,minRange:2,maxRange:5,dmg:24,appliesVulnerable:2,grantPm:1,summary:"24 dano + Vuln (2t) + 1 PM"},{pa:1,minRange:2,maxRange:5,dmg:30,appliesVulnerable:3,grantPm:1,bonusVsFlying:.25,summary:"30 dano (+25% Voador) + Vuln 3t"}]},mira_vento:{id:"mira_vento",name:"Mira dos Ventos",icon:"\u{1F3AF}",kind:"passive",element:"wind",isPassive:!0,color:"#4ade80",desc:"Passiva do Ca\xE7ador: dom\xEDnio absoluto de altitude, costas e alcance estendido.",levels:[{pa:0,minRange:0,maxRange:0,extraElevPct:12,extraBackstabPct:10,summary:"+12% alto \u2022 +10% costas"},{pa:0,minRange:0,maxRange:0,extraElevPct:20,extraBackstabPct:18,extraRangeHigh:1,summary:"+20% alto \u2022 +18% costas \u2022 +1 Alc"},{pa:0,minRange:0,maxRange:0,extraElevPct:28,extraBackstabPct:26,extraRangeHigh:1,summary:"+28% alto \u2022 +26% costas \u2022 +1 Alc"}]},prece_aurora:{id:"prece_aurora",name:"Prece da Aurora",icon:"\u{1F324}",kind:"heal",element:"light",statType:"matk",color:"#fef08a",desc:"Cura em cruz sagrada que purifica queimaduras e envolve aliados em escudo.",levels:[{pa:2,minRange:0,maxRange:3,heal:28,shield:14,aoe:"cross",cleanseBurn:!0,summary:"+28 HP + 14 Esc em cruz"},{pa:2,minRange:0,maxRange:4,heal:36,shield:20,aoe:"cross",cleanseBurn:!0,summary:"+36 HP + 20 Esc em cruz"},{pa:2,minRange:0,maxRange:4,heal:46,shield:28,aoe:"cross",cleanseBurn:!0,summary:"+46 HP + 28 Esc + Purifica"}]},chama_sacra:{id:"chama_sacra",name:"Chama Sacra",icon:"\u{1F525}",kind:"damage",element:"light",statType:"matk",requiresLoS:!0,color:"#fbbf24",desc:"Centelha de luz de 1 PA que incendeia inimigos voadores.",levels:[{pa:1,minRange:1,maxRange:3,dmg:22,appliesBurn:2,bonusVsFlying:.3,summary:"22 Luz (+30% Voador) + Queima"},{pa:1,minRange:1,maxRange:4,dmg:28,appliesBurn:2,bonusVsFlying:.35,summary:"28 Luz (+35% Voador) + Queima"},{pa:1,minRange:1,maxRange:4,dmg:35,appliesBurn:2,appliesVulnerable:1,bonusVsFlying:.4,summary:"35 Luz (+40%) + Queima + Vuln"}]},graca_juno:{id:"graca_juno",name:"Gra\xE7a de Juno",icon:"\u2727",kind:"passive",element:"light",isPassive:!0,color:"#fde047",desc:"Passiva da Sacerdotisa: aura sagrada cont\xEDnua de cura, escudo e luz contra voadores.",levels:[{pa:0,minRange:0,maxRange:0,auraHeal:10,auraShield:8,summary:"+10 HP/+8 Esc aliados (2 tiles)"},{pa:0,minRange:0,maxRange:0,auraHeal:15,auraShield:14,auraVsFlyingPct:15,summary:"+15 HP/+14 Esc \u2022 +15% Voador"},{pa:0,minRange:0,maxRange:0,auraHeal:22,auraShield:20,auraVsFlyingPct:25,summary:"+22 HP/+20 Esc \u2022 +25% Voador"}]},golpe_sombra:{id:"golpe_sombra",name:"Corte Furtivo",icon:"\u{1F5E1}",kind:"damage",element:"physical",statType:"adaptive",color:"#2dd4bf",desc:"Golpe r\xE1pido de 1 PA ideal em flancos/costas. Escalamento Adaptativo (FOR/DES).",levels:[{pa:1,minRange:1,maxRange:1,dmg:28,appliesVulnerable:1,summary:"28 dano \u2022 1 PA + Vuln (1t)"},{pa:1,minRange:1,maxRange:1,dmg:36,appliesVulnerable:2,summary:"36 dano \u2022 1 PA + Vuln (2t)"},{pa:1,minRange:1,maxRange:1,dmg:45,grantPm:1,appliesVulnerable:2,summary:"45 dano + Vuln + 1 PM"}]},lanca_adaga:{id:"lanca_adaga",name:"Adaga T\xF3xica",icon:"\u{1F9EA}",kind:"damage",element:"physical",statType:"adaptive",requiresLoS:!0,color:"#34d399",desc:"Arremessa uma adaga envenenada que drena o alvo por 2 turnos.",levels:[{pa:1,minRange:1,maxRange:3,dmg:20,appliesBurn:2,summary:"20 dano \u2022 Alc 1\u20133 + Veneno (2t)"},{pa:1,minRange:1,maxRange:4,dmg:26,appliesBurn:2,summary:"26 dano \u2022 Alc 1\u20134 + Veneno (2t)"},{pa:1,minRange:1,maxRange:4,dmg:34,appliesBurn:2,appliesVulnerable:1,summary:"34 dano + Veneno + Vuln"}]},passo_fantasma:{id:"passo_fantasma",name:"Passo Fantasma",icon:"\u{1F32B}",kind:"leap",element:"wind",color:"#5eead4",desc:"Salta silenciosamente por cima do terreno at\xE9 as costas do inimigo.",levels:[{pa:1,minRange:1,maxRange:3,summary:"Salta at\xE9 3 tiles (1 PA)"},{pa:1,minRange:1,maxRange:3,grantPm:1,summary:"Salta 3 + 1 PM"},{pa:1,minRange:1,maxRange:4,shield:16,grantPm:1,summary:"Salta 4 + 16 Esc + 1 PM"}]},instinto_ladino:{id:"instinto_ladino",name:"Instinto Ladino",icon:"\u25C8",kind:"passive",element:"physical",isPassive:!0,color:"#2dd4bf",desc:"Passiva do Gatuno: amplia dano pelas costas e concede manto sombrio inicial.",levels:[{pa:0,minRange:0,maxRange:0,extraBackstabPct:20,turnStartShield:6,summary:"+20% Costas \u2022 +6 Esc/t"},{pa:0,minRange:0,maxRange:0,extraBackstabPct:30,turnStartShield:10,summary:"+30% Costas \u2022 +10 Esc/t"},{pa:0,minRange:0,maxRange:0,extraBackstabPct:40,turnStartShield:14,summary:"+40% Costas \u2022 +14 Esc/t"}]},ataque_duplo:{id:"ataque_duplo",name:"Corte G\xEAmeo",icon:"\u2694",kind:"damage",element:"physical",statType:"adaptive",color:"#c084fc",desc:"Dois golpes simult\xE2neos com l\xE2minas duplas que destro\xE7am a guarda.",levels:[{pa:2,minRange:1,maxRange:1,dmg:40,appliesVulnerable:2,summary:"40 dano \u2022 +Vuln (2t)"},{pa:2,minRange:1,maxRange:1,dmg:52,appliesVulnerable:2,grantPm:1,summary:"52 dano \u2022 +Vuln + 1 PM"},{pa:2,minRange:1,maxRange:1,dmg:64,kb:1,appliesVulnerable:2,grantPm:1,summary:"64 dano \u2022 KB 1 + Vuln + 1 PM"}]},laminas_venenosas:{id:"laminas_venenosas",name:"L\xE2minas T\xF3xicas",icon:"\u{1F7E3}",kind:"damage",element:"fire",statType:"adaptive",color:"#d8b4fe",desc:"Cortes curtos infundidos com toxina corrosiva e fragilidade.",levels:[{pa:1,minRange:1,maxRange:2,dmg:24,appliesBurn:2,appliesVulnerable:2,summary:"24 dano \u2022 Toxina + Vuln"},{pa:1,minRange:1,maxRange:2,dmg:32,appliesBurn:3,appliesVulnerable:2,summary:"32 dano \u2022 Toxina 3t + Vuln"},{pa:1,minRange:1,maxRange:2,dmg:40,aoe:"cross",appliesBurn:2,summary:"40 AoE cruz + Toxina"}]},bomba_fumaca:{id:"bomba_fumaca",name:"V\xF3rtice de Fuma\xE7a",icon:"\u{1F4A8}",kind:"buff",element:"wind",selfCastOnly:!0,color:"#a855f7",desc:"Cobre o grupo em n\xE9voa protetora (+Escudo, +1 PM e purifica queimaduras).",levels:[{pa:1,minRange:0,maxRange:0,shield:26,aoe:"cross",cleanseBurn:!0,grantPm:1,summary:"+26 Esc cruz + 1 PM"},{pa:1,minRange:0,maxRange:0,shield:36,aoe:"cross",cleanseBurn:!0,grantPm:1,summary:"+36 Esc cruz + Purifica + 1 PM"},{pa:1,minRange:0,maxRange:0,shield:48,aoe:"cross2",cleanseBurn:!0,grantPm:2,summary:"+48 Esc AoE++ + 2 PM"}]},olho_letal:{id:"olho_letal",name:"Olho Letal",icon:"\u25C8",kind:"passive",element:"physical",isPassive:!0,color:"#c084fc",desc:"Passiva do Assassino: multiplicador brutal pelas costas e escudo sombrio.",levels:[{pa:0,minRange:0,maxRange:0,extraBackstabPct:28,turnStartShield:10,summary:"+28% Costas \u2022 +10 Esc/t"},{pa:0,minRange:0,maxRange:0,extraBackstabPct:38,turnStartShield:16,summary:"+38% Costas \u2022 +16 Esc/t"},{pa:0,minRange:0,maxRange:0,extraBackstabPct:50,turnStartShield:22,collisionBonusPct:30,summary:"+50% Costas \u2022 +22 Esc/t"}]},execucao_sombria:{id:"execucao_sombria",name:"Dan\xE7a das Sombras",icon:"\u{1F311}",kind:"dash",element:"physical",statType:"adaptive",requiresLine:!0,isUltimate:!0,color:"#c084fc",desc:"Arte Suprema do Assassino: avan\xE7a como um rel\xE2mpago sombrio e executa em cruz!",levels:[{pa:0,minRange:1,maxRange:5,dmg:60,aoe:"cross",appliesVulnerable:2,grantPm:2,kb:1,summary:"60 AoE cruz \u2022 KB 1 + 2 PM"},{pa:0,minRange:1,maxRange:5,dmg:74,aoe:"cross",appliesVulnerable:3,grantPm:2,kb:1,summary:"74 AoE cruz \u2022 KB 1 + 2 PM"},{pa:0,minRange:1,maxRange:6,dmg:88,aoe:"cross",appliesVulnerable:3,grantPm:3,kb:2,summary:"88 AoE cruz \u2022 KB 2 + 3 PM"}]},arpao_tatico:{id:"arpao_tatico",name:"Arp\xE3o dos C\xE9us",icon:"\u{1FA9D}",kind:"damage",element:"physical",statType:"adaptive",requiresLine:!0,color:"#38bdf8",desc:"Dispara um arp\xE3o em linha reta que PUXA o inimigo at\xE9 2 tiles na sua dire\xE7\xE3o!",levels:[{pa:1,minRange:2,maxRange:5,dmg:22,pull:2,bonusVsFlying:.25,summary:"22 dano \u2022 Alc 2\u20135 \u2022 Puxa 2!"},{pa:1,minRange:2,maxRange:5,dmg:30,pull:2,bonusVsFlying:.3,appliesVulnerable:2,summary:"30 dano \u2022 Puxa 2 + Vuln"},{pa:1,minRange:2,maxRange:6,dmg:38,pull:3,bonusVsFlying:.35,appliesVulnerable:2,summary:"38 dano \u2022 Alc 2\u20136 \u2022 Puxa 3!"}]},tiro_pistol:{id:"tiro_pistol",name:"Disparo de P\xF3lvora",icon:"\u{1F52B}",kind:"damage",element:"fire",statType:"adaptive",requiresLoS:!0,color:"#fb923c",desc:"Tiro \xE0 queima-roupa de pederneira que empurra e incendeia alvos ou barris.",levels:[{pa:2,minRange:1,maxRange:3,dmg:32,kb:1,appliesBurn:2,summary:"32 Fogo \u2022 KB 1 + Queima"},{pa:2,minRange:1,maxRange:4,dmg:40,kb:1,appliesBurn:2,summary:"40 Fogo \u2022 Alc 1\u20134 \u2022 KB 1"},{pa:2,minRange:1,maxRange:4,dmg:48,kb:2,appliesBurn:2,summary:"48 Fogo \u2022 KB 2! + Queima"}]},abordagem_audaz:{id:"abordagem_audaz",name:"Abordagem Audaz",icon:"\u2693",kind:"dash",element:"physical",statType:"adaptive",requiresLine:!0,color:"#60a5fa",desc:"Avan\xE7a direto no alvo, colide com o sabre e abre guarda.",levels:[{pa:2,minRange:2,maxRange:4,dmg:34,kb:1,appliesVulnerable:2,summary:"34 dano \u2022 Dash \u2022 KB 1"},{pa:2,minRange:2,maxRange:4,dmg:42,kb:2,appliesVulnerable:2,summary:"42 dano \u2022 Dash \u2022 KB 2!"},{pa:2,minRange:2,maxRange:5,dmg:52,kb:2,appliesVulnerable:2,grantPm:1,summary:"52 dano \u2022 KB 2! + 1 PM"}]},lei_corsario:{id:"lei_corsario",name:"Lei do Cors\xE1rio",icon:"\u25C8",kind:"passive",element:"physical",isPassive:!0,color:"#38bdf8",desc:"Passiva do Cors\xE1rio: amplia dano de colis\xE3o/barris e golpes de flanco.",levels:[{pa:0,minRange:0,maxRange:0,collisionBonusPct:25,turnStartShield:10,summary:"+25% Colis\xE3o \u2022 +10 Esc/t"},{pa:0,minRange:0,maxRange:0,collisionBonusPct:40,turnStartShield:16,extraBackstabPct:12,summary:"+40% Colis\xE3o \u2022 +12% Costas"},{pa:0,minRange:0,maxRange:0,collisionBonusPct:55,turnStartShield:22,extraBackstabPct:20,summary:"+55% Colis\xE3o \u2022 +20% Costas"}]},salva_canhao:{id:"salva_canhao",name:"Rajada de Canh\xF5es",icon:"\u{1F4A3}",kind:"damage",element:"fire",statType:"adaptive",arcShot:!0,isUltimate:!0,color:"#fb923c",desc:"Arte Suprema do Cors\xE1rio: bombardeio naval em grande cruz com KB 2 explosivo!",levels:[{pa:0,minRange:1,maxRange:5,dmg:52,kb:2,aoe:"cross2",appliesBurn:2,summary:"52 Fogo AoE++ \u2022 KB 2! + Queima"},{pa:0,minRange:1,maxRange:5,dmg:64,kb:2,aoe:"cross2",appliesBurn:3,summary:"64 Fogo AoE++ \u2022 KB 2! + Queima"},{pa:0,minRange:1,maxRange:6,dmg:76,kb:2,aoe:"cross2",appliesBurn:3,summary:"76 Fogo AoE++ \u2022 KB 2! + Queima"}]},seta_ignea:{id:"seta_ignea",name:"Seta \xCDgnea",icon:"\u{1F525}",kind:"damage",element:"fire",statType:"matk",arcShot:!0,color:"#fb923c",desc:"Proj\xE9til r\xE1pido de 1 PA que incendeia inimigos e detona barris \xE0 dist\xE2ncia.",levels:[{pa:1,minRange:2,maxRange:4,dmg:22,appliesBurn:2,summary:"22 Fogo \u2022 1 PA \u2022 Alc 2\u20134"},{pa:1,minRange:2,maxRange:5,dmg:29,appliesBurn:2,summary:"29 Fogo \u2022 Alc 2\u20135 + Queima"},{pa:1,minRange:2,maxRange:5,dmg:36,appliesBurn:3,summary:"36 Fogo \u2022 Alc 2\u20135 + Queima 3t"}]},rajada_arcana:{id:"rajada_arcana",name:"Lufada Arcana",icon:"\u{1F300}",kind:"damage",element:"wind",statType:"matk",arcShot:!0,color:"#818cf8",desc:"Onda m\xE1gica em cruz que empurra todos os inimigos atingidos com for\xE7a do ar.",levels:[{pa:2,minRange:2,maxRange:4,dmg:24,kb:1,aoe:"cross",summary:"24 AoE cruz \u2022 Alc 2\u20134 \u2022 KB 1"},{pa:2,minRange:2,maxRange:5,dmg:32,kb:1,aoe:"cross",summary:"32 AoE cruz \u2022 Alc 2\u20135 \u2022 KB 1"},{pa:2,minRange:2,maxRange:5,dmg:40,kb:2,aoe:"cross",summary:"40 AoE cruz \u2022 KB 2!"}]},escudo_runico:{id:"escudo_runico",name:"\xC9gide R\xFAnica",icon:"\u{1F537}",kind:"buff",element:"storm",color:"#93c5fd",desc:"Conjura uma barreira m\xE1gica sobre qualquer aliado at\xE9 3 tiles.",levels:[{pa:1,minRange:0,maxRange:3,shield:30,cleanseBurn:!0,summary:"+30 Esc + Purifica \u2022 Alc 0\u20133"},{pa:1,minRange:0,maxRange:4,shield:42,cleanseBurn:!0,summary:"+42 Esc + Purifica \u2022 Alc 0\u20134"},{pa:1,minRange:0,maxRange:4,shield:54,cleanseBurn:!0,grantPm:1,summary:"+54 Esc + Purifica + 1 PM"}]},manto_arcano:{id:"manto_arcano",name:"Manto Arcano",icon:"\u25C8",kind:"passive",element:"storm",isPassive:!0,color:"#818cf8",desc:"Passiva do Mago: barreira r\xFAnica inicial e redu\xE7\xE3o de dano.",levels:[{pa:0,minRange:0,maxRange:0,turnStartShield:10,dmgReductionPct:8,summary:"+10 Esc/t \u2022 -8% dano"},{pa:0,minRange:0,maxRange:0,turnStartShield:16,dmgReductionPct:14,summary:"+16 Esc/t \u2022 -14% dano"},{pa:0,minRange:0,maxRange:0,turnStartShield:22,dmgReductionPct:20,auraHeal:6,summary:"+22 Esc \u2022 -20% \u2022 +6 HP/t"}]},relampago_cadeia:{id:"relampago_cadeia",name:"Trov\xE3o Celestial",icon:"\u26A1",kind:"damage",element:"storm",statType:"matk",arcShot:!0,color:"#93c5fd",desc:"Descarga el\xE9trica em cruz que perfura voadores e aplica Vulner\xE1vel.",levels:[{pa:2,minRange:2,maxRange:5,dmg:32,aoe:"cross",bonusVsFlying:.3,appliesVulnerable:2,summary:"32 Raio AoE (+30% Voador) + Vuln"},{pa:2,minRange:2,maxRange:5,dmg:42,aoe:"cross",bonusVsFlying:.35,appliesVulnerable:2,summary:"42 Raio AoE (+35% Voador) + Vuln"},{pa:2,minRange:2,maxRange:6,dmg:50,aoe:"cross",kb:1,bonusVsFlying:.4,appliesVulnerable:2,summary:"50 Raio AoE \u2022 KB 1 + Vuln"}]},meteoro_cinza:{id:"meteoro_cinza",name:"Chuva \xCDgnea",icon:"\u2604",kind:"damage",element:"fire",statType:"matk",arcShot:!0,color:"#fb923c",desc:"Meteoros em cruz que empurram e queimam todos no centro do impacto.",levels:[{pa:2,minRange:2,maxRange:4,dmg:30,aoe:"cross",kb:1,appliesBurn:2,summary:"30 Fogo AoE \u2022 KB 1 + Queima"},{pa:2,minRange:2,maxRange:5,dmg:40,aoe:"cross",kb:1,appliesBurn:2,summary:"40 Fogo AoE \u2022 KB 1 + Queima"},{pa:2,minRange:2,maxRange:5,dmg:48,aoe:"cross",kb:2,appliesBurn:3,summary:"48 Fogo AoE \u2022 KB 2! + Queima"}]},teleporte_arcano:{id:"teleporte_arcano",name:"Salto Dimensional",icon:"\u2728",kind:"leap",element:"storm",color:"#a78bfa",desc:"Teleporta-se pelo espa\xE7o at\xE9 4 tiles para ganhar altura ou fugir do cerco.",levels:[{pa:1,minRange:1,maxRange:3,shield:12,summary:"Teleporta at\xE9 3 tiles + 12 Esc"},{pa:1,minRange:1,maxRange:4,shield:18,summary:"Teleporta at\xE9 4 tiles + 18 Esc"},{pa:1,minRange:1,maxRange:4,shield:24,grantPm:1,summary:"Teleporta 4 + 24 Esc + 1 PM"}]},coracao_arcano:{id:"coracao_arcano",name:"Cora\xE7\xE3o Arcano",icon:"\u25C8",kind:"passive",element:"storm",isPassive:!0,color:"#a78bfa",desc:"Passiva do Arcanista: aura anti-a\xE9rea para aliados pr\xF3ximos e escudo cont\xEDnuo.",levels:[{pa:0,minRange:0,maxRange:0,turnStartShield:14,auraVsFlyingPct:15,summary:"+14 Esc/t \u2022 +15% vs Voador"},{pa:0,minRange:0,maxRange:0,turnStartShield:20,auraVsFlyingPct:22,auraHeal:8,summary:"+20 Esc \u2022 +22% Voador \u2022 +8 HP"},{pa:0,minRange:0,maxRange:0,turnStartShield:28,auraVsFlyingPct:30,auraHeal:12,summary:"+28 Esc \u2022 +30% Voador \u2022 +12 HP"}]},cataclismo_juno:{id:"cataclismo_juno",name:"Ju\xEDzo dos C\xE9us",icon:"\u{1F329}",kind:"damage",element:"storm",statType:"matk",arcShot:!0,isUltimate:!0,color:"#a78bfa",desc:"Arte Suprema do Arcanista: tempestade massiva em grande cruz com KB 2 e vulnerabilidade!",levels:[{pa:0,minRange:1,maxRange:5,dmg:56,kb:2,aoe:"cross2",bonusVsFlying:.35,appliesVulnerable:2,summary:"56 Raio AoE++ \u2022 KB 2! + Vuln"},{pa:0,minRange:1,maxRange:5,dmg:68,kb:2,aoe:"cross2",bonusVsFlying:.4,appliesVulnerable:3,summary:"68 Raio AoE++ \u2022 KB 2! + Vuln"},{pa:0,minRange:1,maxRange:6,dmg:82,kb:2,aoe:"cross2",bonusVsFlying:.45,appliesVulnerable:3,summary:"82 Raio AoE++ \u2022 KB 2! + Vuln"}]},barril_alquimico:{id:"barril_alquimico",name:"Plantar Barril",icon:"\u{1F6E2}",kind:"summon",element:"fire",arcShot:!0,color:"#10b981",desc:"Cria um Barril Explosivo em qualquer tile livre at\xE9 3 de alcance para armar combos!",levels:[{pa:1,minRange:1,maxRange:3,summonProp:"barrel-explosive",summary:"1 PA \u2022 Cria Barril (Alc 1\u20133)"},{pa:1,minRange:1,maxRange:4,summonProp:"barrel-explosive",summary:"1 PA \u2022 Cria Barril (Alc 1\u20134)"},{pa:1,minRange:1,maxRange:5,summonProp:"barrel-explosive",summary:"1 PA \u2022 Cria Barril (Alc 1\u20135)"}]},frasco_corrosivo:{id:"frasco_corrosivo",name:"Frasco Vol\xE1til",icon:"\u2697",kind:"damage",element:"fire",statType:"matk",arcShot:!0,color:"#34d399",desc:"Frasco explosivo de 1 PA que fragmenta em cruz, vulnerabiliza e detona barris!",levels:[{pa:1,minRange:2,maxRange:4,dmg:20,aoe:"cross",appliesVulnerable:2,appliesBurn:1,summary:"20 AoE cruz \u2022 Vuln + Queima"},{pa:1,minRange:2,maxRange:4,dmg:27,aoe:"cross",appliesVulnerable:2,appliesBurn:2,summary:"27 AoE cruz \u2022 Vuln + Queima"},{pa:1,minRange:2,maxRange:5,dmg:34,aoe:"cross",kb:1,appliesVulnerable:2,appliesBurn:2,summary:"34 AoE \u2022 KB 1 + Vuln"}]},elixir_vital:{id:"elixir_vital",name:"Elixir em Cruz",icon:"\u{1F9EA}",kind:"heal",element:"light",statType:"matk",color:"#6ee7b7",desc:"Po\xE7\xE3o vaporizada que cura em cruz, purifica queimaduras e d\xE1 +1 PM!",levels:[{pa:2,minRange:0,maxRange:3,heal:28,aoe:"cross",cleanseBurn:!0,grantPm:1,summary:"+28 HP cruz + Purifica + 1 PM"},{pa:2,minRange:0,maxRange:4,heal:38,aoe:"cross",cleanseBurn:!0,grantPm:1,summary:"+38 HP cruz + Purifica + 1 PM"},{pa:2,minRange:0,maxRange:4,heal:48,shield:18,aoe:"cross",cleanseBurn:!0,grantPm:1,summary:"+48 HP + 18 Esc cruz + 1 PM"}]},alquimia_viva:{id:"alquimia_viva",name:"Alquimia Viva",icon:"\u25C8",kind:"passive",element:"fire",isPassive:!0,color:"#10b981",desc:"Passiva do Alquimista: regenera\xE7\xE3o por aura, escudo inicial e colis\xF5es potentes.",levels:[{pa:0,minRange:0,maxRange:0,auraHeal:8,turnStartShield:12,collisionBonusPct:30,summary:"+8 HP/t \u2022 +12 Esc \u2022 +30% Colis\xE3o"},{pa:0,minRange:0,maxRange:0,auraHeal:12,turnStartShield:18,collisionBonusPct:40,summary:"+12 HP/t \u2022 +18 Esc \u2022 +40% Colis\xE3o"},{pa:0,minRange:0,maxRange:0,auraHeal:16,turnStartShield:24,collisionBonusPct:50,summary:"+16 HP/t \u2022 +24 Esc \u2022 +50% Colis\xE3o"}]},grande_transmutacao:{id:"grande_transmutacao",name:"Grande Transmuta\xE7\xE3o",icon:"\u2697",kind:"damage",element:"fire",statType:"matk",arcShot:!0,isUltimate:!0,color:"#10b981",desc:"Arte Suprema do Alquimista: explos\xE3o dourada em grande cruz que escuda aliados e lan\xE7a inimigos!",levels:[{pa:0,minRange:1,maxRange:4,dmg:52,kb:2,aoe:"cross2",shield:35,appliesBurn:2,summary:"52 Fogo AoE++ \u2022 KB 2! +35 Esc"},{pa:0,minRange:1,maxRange:5,dmg:64,kb:2,aoe:"cross2",shield:45,appliesBurn:3,summary:"64 Fogo AoE++ \u2022 KB 2! +45 Esc"},{pa:0,minRange:1,maxRange:5,dmg:78,kb:2,aoe:"cross2",shield:55,appliesBurn:3,summary:"78 Fogo AoE++ \u2022 KB 2! +55 Esc"}]},esmagamento_sismico:{id:"esmagamento_sismico",name:"Golpe S\xEDsmico",icon:"\u{1FAA8}",kind:"damage",element:"physical",statType:"atk",color:"#cbd5e1",desc:"Pancada pesada do Golem de Pedra com alto impacto f\xEDsico.",levels:[{pa:2,minRange:1,maxRange:1,dmg:26,kb:1,appliesVulnerable:1,summary:"26 dano \u2022 KB 1"},{pa:2,minRange:1,maxRange:1,dmg:32,kb:1,appliesVulnerable:2,summary:"32 dano \u2022 KB 1"},{pa:2,minRange:1,maxRange:1,dmg:38,kb:2,appliesVulnerable:2,summary:"38 dano \u2022 KB 2!"}]},relampago_nuvem:{id:"relampago_nuvem",name:"Raio das Nuvens",icon:"\u{1F329}",kind:"damage",element:"storm",statType:"matk",arcShot:!0,color:"#60a5fa",desc:"Disparo m\xE1gico em arco que atinge em cruz \xE0 dist\xE2ncia.",levels:[{pa:2,minRange:2,maxRange:4,dmg:20,aoe:"cross",appliesVulnerable:1,summary:"20 Raio AoE cruz \u2022 Alc 2\u20134"},{pa:2,minRange:2,maxRange:5,dmg:25,aoe:"cross",appliesVulnerable:1,summary:"25 Raio AoE cruz \u2022 Alc 2\u20135"},{pa:2,minRange:2,maxRange:5,dmg:30,aoe:"cross",appliesVulnerable:2,summary:"30 Raio AoE cruz \u2022 Alc 2\u20135"}]},investida_escudo:{id:"investida_escudo",name:"Ariete Blindado",icon:"\u{1F6E1}",kind:"damage",element:"physical",statType:"atk",color:"#f87171",desc:"Avan\xE7o pesado de escudo do Sentinela Blindado que empurra advers\xE1rios.",levels:[{pa:1,minRange:1,maxRange:1,dmg:20,kb:1,summary:"20 dano \u2022 1 PA \u2022 KB 1"},{pa:1,minRange:1,maxRange:1,dmg:26,kb:1,summary:"26 dano \u2022 1 PA \u2022 KB 1"},{pa:1,minRange:1,maxRange:1,dmg:32,kb:2,summary:"32 dano \u2022 1 PA \u2022 KB 2"}]}};function Si(o,e=1){let t=Math.max(1,Math.min(3,Math.floor(e||1))),a=o.levels[t-1];return{id:o.id,name:o.name,icon:o.icon,kind:o.kind,element:o.element,statType:o.statType,isPassive:!!o.isPassive,isUltimate:!!o.isUltimate,level:t,pa:a.pa,minRange:a.minRange,maxRange:a.maxRange,dmg:a.dmg,heal:a.heal,shield:a.shield,grantPm:a.grantPm,kb:a.kb,pull:a.pull,aoe:a.aoe,cleanseBurn:a.cleanseBurn,appliesVulnerable:a.appliesVulnerable,appliesBurn:a.appliesBurn,summonProp:a.summonProp,requiresLine:o.requiresLine,requiresLoS:o.requiresLoS,arcShot:o.arcShot,selfCastOnly:o.selfCastOnly,bonusVsFlying:a.bonusVsFlying,transformsTo:a.transformsTo,color:o.color,desc:o.desc,summary:a.summary}}var $s="cronicas-de-juno-editor-draft-v1",Un="cronicas-de-juno-custom-stages-v1",No="cronicas-de-juno-editor-selected-v1";function Nt(o){return Array.isArray(o.layers)&&o.layers.length>0}function ke(o,e,t){return t?`${t}:${o},${e}`:`${o},${e}`}function Pn(o){let e=o.lastIndexOf(":"),a=(e>=0?o.slice(e+1):o).split(",");if(a.length!==2)return null;let n=Number(a[0]),i=Number(a[1]);return!Number.isFinite(n)||!Number.isFinite(i)?null:e>=0?{layerId:o.slice(0,e),x:n,y:i}:{x:n,y:i}}function lt(o,e){return e.elev??o.elev}function fa(o,e){return(o.offsetZ??0)+(e.offsetZ??0)}function Cn(o,e,t,a){let n=Math.abs(t??-.075)||.075;return o-e/n+a*1e-4}function ha(o,e,t,a){let n=o.gridSize;if(e<0||t<0||e>=n||t>=n)return[];let i=`${e},${t}`,r=!!o.blockedTiles?.some(p=>p.x===e&&p.y===t);if(Nt(o)){let p=[],m=o.paintedBackdrop?.dzV;if(o.layers.forEach((u,h)=>{let g=u.tiles?.[i];if(!g)return;let f=Math.max(0,Math.round(lt(u,g))),b=fa(u,g);p.push({x:e,y:t,layerId:u.id,layerName:u.name,layerIdx:h,elev:f,offsetZ:b,score:Cn(f,b,m,h),blocked:g.blocked===!0,terrain:g.terrain,bridge:g.bridge,stair:g.stair})}),p.length>1&&p.sort((u,h)=>u.score-h.score),p.length>0&&r){let u=p[p.length-1],g=o.layers[u.layerIdx]?.tiles?.[i];g&&g.blocked===void 0&&(u.blocked=!0)}return p}let l=(a??o.elevMap)[t]?.[e]??-1;if(l<0)return[];let d=o.paintedBackdrop,c=d?(d.elevOffsets?.[l]??0)+(d.tileHeightOffsets?.[i]??0):0;return[{x:e,y:t,layerId:"",layerName:o.floorNames?.[l]?.trim()||`Andar ${l}`,layerIdx:0,elev:l,offsetZ:c,score:Cn(l,c,d?.dzV,0),blocked:r}]}function Ja(o,e){let t=o.gridSize,a=[];if(Nt(o)){let n=new Set((o.blockedTiles??[]).map(s=>`${s.x},${s.y}`)),i=o.paintedBackdrop?.dzV,r=new Map;if(o.layers.forEach((s,l)=>{if(s.tiles)for(let d of Object.values(s.tiles)){let{x:c,y:p}=d;if(c<0||p<0||c>=t||p>=t)continue;let m=Math.max(0,Math.round(lt(s,d))),u=fa(s,d),h={x:c,y:p,layerId:s.id,layerName:s.name,layerIdx:l,elev:m,offsetZ:u,score:Cn(m,u,i,l),blocked:d.blocked===!0,terrain:d.terrain,bridge:d.bridge,stair:d.stair};a.push(h);let g=`${c},${p}`,f=r.get(g);(!f||h.score>=f.score)&&r.set(g,h)}}),n.size>0)for(let s of n){let l=r.get(s);if(!l)continue;let d=o.layers[l.layerIdx]?.tiles?.[s];d&&d.blocked===void 0&&(l.blocked=!0)}return a}for(let n=0;n<t;n++)for(let i=0;i<t;i++){let r=ha(o,i,n,e);r.length>0&&a.push(r[0])}return a}function Je(o,e,t,a,n){let i=ha(o,e,t,n);if(i.length===0)return null;if(a){let r=i.find(s=>s.layerId===a);if(r)return r}return i[i.length-1]}function At(o,e,t,a,n){if(Nt(e)){let s=n||Je(e,t,a)?.layerId;if(s){let p=ke(t,a,s),m=o[p];if(m)return{key:p,prop:m}}let l=`${t},${a}`,d=o[l];if(!d)return null;if(!s)return{key:l,prop:d};let c=Je(e,t,a);return c&&c.layerId===s?{key:l,prop:d}:null}let i=`${t},${a}`,r=o[i];return r?{key:i,prop:r}:null}function Fo(o,e,t,a,n){let i=`${e},${t}`;if(Nt(o)){if(o.props[i]){let r=Je(o,e,t);if(r){if(r.layerId!==a){let s=ke(e,t,r.layerId);o.props[s]||(o.props[s]=o.props[i])}delete o.props[i]}}o.props[ke(e,t,a)]=n}else o.props[i]=n}function Ti(o,e,t,a){let n=`${e},${t}`;if(Nt(o)){let i=ke(e,t,a);if(o.props[i])return delete o.props[i],!0;if(o.props[n]){let r=Je(o,e,t);if(r&&r.layerId===a)return delete o.props[n],!0}return!1}return o.props[n]?(delete o.props[n],!0):!1}function Go(o){let e=In(o),t=new Set,a=new Map;for(let r=0;r<e.length;r++){let s=e[r],l=s.id&&s.id.trim()?s.id.trim():`layer-${r}`,d=l,c=1;for(;t.has(d);)d=`${l}-${c++}`;d!==s.id&&(a.set(s.id,d),s.id=d),t.add(d)}if(a.size>0)for(let r of o.spawns)r.layerId&&a.has(r.layerId)&&(r.layerId=a.get(r.layerId));let n={};for(let[r,s]of Object.entries(o.props??{})){let l=Pn(r);if(!l){n[r]=s;continue}if(l.layerId){let d=a.get(l.layerId)??l.layerId;n[ke(l.x,l.y,d)]=s}else{let d=Je(o,l.x,l.y);if(d?.layerId){let c=ke(l.x,l.y,d.layerId);n[c]||(n[c]=s)}else n[r]=s}}o.props=n;for(let r of o.blockedTiles??[]){let s=Je(o,r.x,r.y);if(!s?.layerId)continue;let l=e[s.layerIdx]?.tiles?.[`${r.x},${r.y}`];l&&l.blocked===void 0&&(l.blocked=!0)}let i=(r,s)=>{for(let l of r??[]){let d=Je(o,l.x,l.y);if(!d?.layerId)continue;let c=e[d.layerIdx]?.tiles?.[`${l.x},${l.y}`];c&&c.terrain===void 0&&(c.terrain=s)}};i(o.waterTiles,"water"),i(o.stoneTiles,"stone"),i(o.grassTiles,"grass"),i(o.sandTiles,"sand");for(let r of o.bridges??[]){let s=Je(o,r.x,r.y);if(!s?.layerId)continue;let l=e[s.layerIdx]?.tiles?.[`${r.x},${r.y}`];l&&l.bridge===void 0&&(l.bridge={axis:r.axis,style:r.style})}for(let r of o.stairs??[]){let s=Je(o,r.x,r.y);if(!s?.layerId)continue;let l=e[s.layerIdx]?.tiles?.[`${r.x},${r.y}`];l&&l.stair===void 0&&(l.stair=r.dir)}}function In(o){if(Array.isArray(o.layers)&&o.layers.length>0){for(let n of o.layers)(!n.tiles||typeof n.tiles!="object")&&(n.tiles={}),n.visible===void 0&&(n.visible=!0),n.locked===void 0&&(n.locked=!1);return o.layers}let e=o.gridSize,t=new Map;t.set(0,{});for(let n=0;n<e;n++)for(let i=0;i<e;i++){let r=o.elevMap[n]?.[i]??-1;if(r<0)continue;t.has(r)||t.set(r,{});let s=`${i},${n}`,l=o.paintedBackdrop?.tileHeightOffsets?.[s];t.get(r)[s]={x:i,y:n,...l?{offsetZ:l}:{}}}let a=Array.from(t.entries()).sort(([n],[i])=>n-i).map(([n,i])=>{let r=o.paintedBackdrop?.elevOffsets?.[n];return{id:`layer-${n}`,name:o.floorNames?.[n]?.trim()||`Layer ${n}`,elev:n,...r?{offsetZ:r}:{},visible:!0,locked:!1,tiles:i}});return o.layers=a,a}function jn(o){In(o).forEach((t,a)=>{let n=t.elev,i=a-n;if(t.elev=a,i!==0){for(let r of Object.values(t.tiles))if(r.elev!==void 0){let s=Math.max(0,r.elev+i);s===a?delete r.elev:r.elev=s}}}),Be(o)}function Be(o){let e=In(o),t=o.gridSize,a=[],n={},i=[],r=[],s=[];for(let p=0;p<t;p++)a.push(Array(t).fill(-1)),i.push(Array(t).fill(-1)),r.push(Array(t).fill(-1/0)),s.push(Array(t).fill(void 0));let l=o.paintedBackdrop?.dzV;e.forEach((p,m)=>{for(let u of Object.values(p.tiles)){let{x:h,y:g}=u;if(h<0||g<0||h>=t||g>=t)continue;let f=Math.max(0,Math.round(lt(p,u))),b=fa(p,u),y=Cn(f,b,l,m);if(y>=r[g][h]){r[g][h]=y,i[g][h]=f,a[g][h]=f,s[g][h]=u.blocked;let k=`${h},${g}`;Math.abs(b)>=1e-4?n[k]=b:delete n[k]}}}),o.elevMap=a,o.paintedBackdrop&&(o.paintedBackdrop.elevOffsets={},o.paintedBackdrop.tileHeightOffsets=n);let d=new Set((o.blockedTiles??[]).map(p=>`${p.x},${p.y}`)),c=[];for(let p=0;p<t;p++)for(let m=0;m<t;m++){if(a[p][m]<0)continue;let u=`${m},${p}`,h=s[p][m];(h===!0||h===void 0&&d.has(u))&&c.push({x:m,y:p})}o.blockedTiles=c}function Vo(o,e,t){let a=o,n=`layer-${a}`;for(;e.some(i=>i.id===n);)a++,n=`layer-${a}-${Date.now().toString(36).slice(-3)}`;return{id:n,name:t??`Layer ${o}`,elev:o,offsetZ:0,visible:!0,locked:!1,tiles:{}}}function Xe(o){return JSON.parse(JSON.stringify(o))}function Mi(o=10){let e=Math.max(4,Math.min(24,Math.floor(o))),t=[];for(let a=0;a<e;a++){let n=[];for(let i=0;i<e;i++){let r=i===0||a===0||i===e-1||a===e-1;n.push(r?-1:0)}t.push(n)}return{id:`custom-stage-${Date.now().toString(36)}`,number:99,name:"Nova Fase",subtitle:"Cen\xE1rio Customizado",theme:"morning",turnLimit:15,gridSize:e,skyBackgroundUrl:"./assets/bg/sky-clouds-juno.jpg",paintedBackdrop:{imageUrl:"",imageAspect:16/9,originU:.5,originV:.25,vxU:.042,vxV:.028,vyU:-.042,vyV:.028,dzV:-.075,fitMode:"contain",floorScale:.92,floorOffsetX:0,floorOffsetY:0,floorOpacity:1,elevOffsets:{},tileHeightOffsets:{}},blockedTiles:[],elevMap:t,waterTiles:[],stoneTiles:[],grassTiles:[],sandTiles:[],stairs:[],bridges:[],walls:[],vines:[],waterfallEdges:[],props:{},spawns:[{id:"h1",name:"Cavaleiro Sagrado",lvl:1,team:"hero",role:"Guardi\xE3o \u2022 Luz",emblem:"\u{1F6E1}",emblemBg:"#0369a1",sprite:"knight",x:Math.min(e-2,2),y:Math.min(e-2,4),facing:"E",maxHp:145,maxPa:3,maxPm:4,spd:13,jump:1,flying:!1,skills:["estocada","impacto","investida_solar","bastiao"],passiveId:"baluarte_juno",ultimateId:"egide_aurora"},{id:"h2",name:"Arqueiro Real",lvl:1,team:"hero",role:"Atirador \u2022 Vento",emblem:"\u{1F3F9}",emblemBg:"#15803d",sprite:"archer",x:Math.min(e-2,2),y:Math.min(e-2,2),facing:"E",maxHp:105,maxPa:3,maxPm:4,spd:16,jump:2,flying:!1,skills:["flecha_alta","tiro_repulsor","chuva_flechas","salto_acrobatico"],passiveId:"olho_altitude",ultimateId:"tempestade_plumas"},{id:"h3",name:"Sacerdotisa",lvl:1,team:"hero",role:"Celeste \u2022 Luz",emblem:"\u271A",emblemBg:"#a16207",sprite:"priestess",x:Math.min(e-2,3),y:Math.min(e-2,3),facing:"E",maxHp:100,maxPa:3,maxPm:4,spd:14,jump:1,flying:!1,skills:["onda_solar","luz_curativa","julgamento_juno","bencao_celeste"],passiveId:"aura_celestial",ultimateId:"halito_sol"},{id:"e1",name:"Harpia Vento",lvl:1,team:"enemy",role:"Voador \u2022 Vento",emblem:"\u{1FAB6}",emblemBg:"#7e22ce",sprite:"harpy-wind",x:Math.max(1,e-3),y:Math.max(1,3),facing:"W",maxHp:82,maxPa:2,maxPm:3,spd:12,jump:2,flying:!0,skills:["garras","rajada_vento"]}]}}function Ei(o){let e=[],t=[],a=o.gridSize,n=new Set((o.waterTiles??[]).map(h=>`${h.x},${h.y}`)),i=new Set((o.bridges??[]).map(h=>`${h.x},${h.y}`)),r=Nt(o),s=0,l=0,d=Ja(o);for(let h of d)h.blocked||(s++,(ha(o,h.x+1,h.y).length===0||ha(o,h.x-1,h.y).length===0||ha(o,h.x,h.y+1).length===0||ha(o,h.x,h.y-1).length===0)&&l++);let c=new Set,p=o.spawns.filter(h=>h.team==="hero"),m=o.spawns.filter(h=>h.team==="enemy");p.length===0&&e.push("Adicione pelo menos 1 her\xF3i."),m.length===0&&e.push("Adicione pelo menos 1 inimigo."),s===0&&e.push("Nenhum tile caminh\xE1vel (elev >= 0) definido.");for(let h of o.spawns){let g=`${h.x},${h.y}`,f=Je(o,h.x,h.y,h.layerId);h.layerId&&r&&f&&f.layerId!==h.layerId&&t.push(`${h.name} referencia layer "${h.layerId}" ausente em (${h.x},${h.y}); usando "${f.layerName}".`);let b=ke(h.x,h.y,r?f?.layerId:void 0);c.has(b)&&e.push(`Spawn duplicado em (${h.x},${h.y}) [${h.name}].`),c.add(b),f?f.blocked?e.push(`${h.name} est\xE1 em tile bloqueado (${h.x},${h.y}).`):(f.terrain==="water"||!f.terrain&&n.has(g))&&!f.bridge&&!i.has(g)&&!h.flying&&t.push(`${h.name} inicia dentro da \xE1gua (${h.x},${h.y}).`):e.push(`${h.name} est\xE1 em abismo (${h.x},${h.y}).`);let k=At(o.props,o,h.x,h.y,f?.layerId)?.prop;k&&["pillar","pillar-broken","crate","barrel","barrel-explosive","boulder"].includes(k)&&e.push(`${h.name} est\xE1 sobre o prop "${k}" (${h.x},${h.y}).`)}if(p.length>0&&m.length>0){let h=p[0],g=Je(o,h.x,h.y,h.layerId);if(g){let f=ke(g.x,g.y,g.layerId),b=new Set([f]),y=[g],k=[[1,0],[-1,0],[0,1],[0,-1]];for(;y.length>0;){let x=y.shift();for(let[j,M]of k){let P=x.x+j,H=x.y+M;if(!(P<0||H<0||P>=a||H>=a))for(let R of ha(o,P,H)){if(R.blocked||Math.abs(R.elev-x.elev)>1)continue;let I=ke(R.x,R.y,R.layerId);b.has(I)||(b.add(I),y.push(R))}}}m.filter(x=>{let j=Je(o,x.x,x.y,x.layerId);return j?b.has(ke(j.x,j.y,j.layerId)):!1}).length===0&&t.push("Nenhum inimigo \xE9 alcan\xE7\xE1vel a p\xE9 (\u0394\u22641) pelo 1\xBA her\xF3i (verifique escadas/desn\xEDveis).")}}let u=Object.values(o.props).filter(h=>h==="barrel-explosive").length;return{walkableTiles:s,ringoutEdgeTiles:l,heroCount:p.length,enemyCount:m.length,barrelCount:u,errors:e,warnings:t}}function ga(o){try{let e=JSON.parse(o);return!e||typeof e!="object"?{error:"JSON inv\xE1lido."}:typeof e.gridSize!="number"||e.gridSize<4||e.gridSize>24?{error:'Campo "gridSize" ausente ou fora do intervalo (4\u201324).'}:!Array.isArray(e.elevMap)||e.elevMap.length!==e.gridSize?{error:'Campo "elevMap" precisa ser uma matriz gridSize \xD7 gridSize.'}:Array.isArray(e.spawns)?{stage:{id:typeof e.id=="string"&&e.id.trim()?e.id.trim():`import-${Date.now().toString(36)}`,number:typeof e.number=="number"?e.number:99,name:typeof e.name=="string"&&e.name.trim()?e.name.trim():"Fase Importada",subtitle:typeof e.subtitle=="string"?e.subtitle:"Importada via JSON",theme:e.theme==="breezy"||e.theme==="sunset"?e.theme:"morning",turnLimit:typeof e.turnLimit=="number"?Math.max(5,Math.floor(e.turnLimit)):15,gridSize:Math.floor(e.gridSize),skyBackgroundUrl:typeof e.skyBackgroundUrl=="string"?e.skyBackgroundUrl:"./assets/bg/sky-clouds-juno.jpg",paintedBackdrop:e.paintedBackdrop?{...e.paintedBackdrop}:void 0,blockedTiles:Array.isArray(e.blockedTiles)?e.blockedTiles:[],floorNames:e.floorNames&&typeof e.floorNames=="object"?{...e.floorNames}:{},layers:Array.isArray(e.layers)?e.layers.map(a=>{let n={};if(a.tiles&&typeof a.tiles=="object")for(let[i,r]of Object.entries(a.tiles))r&&typeof r=="object"&&(n[i]={...r});return{...a,tiles:n}}):void 0,elevMap:e.elevMap.map(a=>Array.isArray(a)?a.map(n=>typeof n=="number"?Math.floor(n):-1):[]),waterTiles:Array.isArray(e.waterTiles)?e.waterTiles:[],stoneTiles:Array.isArray(e.stoneTiles)?e.stoneTiles:[],grassTiles:Array.isArray(e.grassTiles)?e.grassTiles:[],sandTiles:Array.isArray(e.sandTiles)?e.sandTiles:[],stairs:Array.isArray(e.stairs)?e.stairs:[],bridges:Array.isArray(e.bridges)?e.bridges:[],walls:Array.isArray(e.walls)?e.walls:[],vines:Array.isArray(e.vines)?e.vines:[],waterfallEdges:Array.isArray(e.waterfallEdges)?e.waterfallEdges:[],props:e.props&&typeof e.props=="object"?{...e.props}:{},spawns:e.spawns.map(a=>({...a})),maxDeploy:typeof e.maxDeploy=="number"?Math.max(1,Math.floor(e.maxDeploy)):void 0,deployTiles:Array.isArray(e.deployTiles)?e.deployTiles.map(a=>({...a})):void 0}}:{error:'Campo "spawns" precisa ser uma lista de unidades.'}}catch(e){return{error:e instanceof Error?e.message:"Erro ao interpretar JSON."}}}function Uo(o){let e=Xe(o);return e.paintedBackdrop?.imageUrl?.startsWith("data:")&&(e.paintedBackdrop.imageUrl="./assets/bg/SEU_CHAO.png"),e.skyBackgroundUrl?.startsWith("data:")&&(e.skyBackgroundUrl="./assets/bg/SEU_FUNDO.jpg"),`// Cole dentro do array STAGES em src/data/stages.ts
${JSON.stringify(e,null,2)},`}function Wo(o){let e=new Blob([JSON.stringify(o,null,2)],{type:"application/json"}),t=URL.createObjectURL(e),a=document.createElement("a");a.href=t,a.download=`${o.id||"fase-juno"}.json`,document.body.appendChild(a),a.click(),a.remove(),window.setTimeout(()=>URL.revokeObjectURL(t),1e3)}function Ds(o){try{return typeof localStorage>"u"?{ok:!1,error:"localStorage indispon\xEDvel."}:(localStorage.setItem($s,JSON.stringify(o)),{ok:!0})}catch{return{ok:!1,error:"Imagem muito grande para o localStorage (~5 MB). Exporte o JSON ou use uma imagem menor."}}}function Rn(){try{if(typeof localStorage>"u")return null;let o=localStorage.getItem($s);return o?ga(o).stage??null:null}catch{return null}}function Ko(){try{typeof localStorage<"u"&&localStorage.removeItem($s)}catch{}}function ba(){try{if(typeof localStorage>"u")return[];let o=localStorage.getItem(Un);if(!o)return[];let e=JSON.parse(o);return Array.isArray(e)?e.map(t=>ga(JSON.stringify(t)).stage).filter(t=>!!t):[]}catch{return[]}}function Qa(o){try{if(typeof localStorage>"u")return{ok:!1,error:"localStorage indispon\xEDvel."};let e=ba().filter(t=>t.id!==o.id);return e.push(o),localStorage.setItem(Un,JSON.stringify(e)),{ok:!0}}catch{return{ok:!1,error:"Limite do localStorage atingido (~5 MB). Exporte o JSON ou reduza a imagem."}}}function Xo(){try{typeof localStorage<"u"&&localStorage.removeItem(Un)}catch{}}function xa(o){try{typeof localStorage<"u"&&localStorage.setItem(No,o)}catch{}}function Yo(){try{return typeof localStorage>"u"?null:localStorage.getItem(No)}catch{return null}}var Zo=new Set(["pillar","pillar-broken","crate","barrel","barrel-explosive","boulder"]),Rd=new Set(["pillar","pillar-broken","boulder"]),Jo=new Set(["crate","barrel","barrel-explosive"]);function ia(o,e,t){return t?{x:o,y:e,layerId:t}:{x:o,y:e}}function et(o,e,t,a){return Math.abs(o-t)+Math.abs(e-a)}function Ci(o,e,t){return ha(o.stage,e,t,o.elevMap)}function dt(o,e,t,a){return Je(o.stage,e,t,a,o.elevMap)}function bt(o,e){return dt(o,e.x,e.y,e.layerId)}function en(o,e){return bt(o,e)?.elev??-1}function sa(o,e,t,a){if(e<0||t<0||e>=o.gridSize||t>=o.gridSize)return-1;if(a!==void 0&&Nt(o.stage)){let n=Ci(o,e,t).find(i=>i.layerId===a);return n?n.elev:-1}return o.elevMap[t][e]}function Ct(o,e,t,a,n){let i=Ci(o,e,t);if(i.length===0)return null;if(i.length===1)return i[0];let r=i[0],s=Math.abs(r.elev-a);for(let l=1;l<i.length;l++){let d=i[l],c=Math.abs(d.elev-a);if(c<s)r=d,s=c;else if(c===s){let p=n!==void 0&&d.layerId===n,m=n!==void 0&&r.layerId===n;(p&&!m||p===m&&d.elev<r.elev||p===m&&d.elev===r.elev&&d.score>r.score)&&(r=d)}}return r}function tn(o,e,t,a){if(Nt(o.stage)){let n=dt(o,e,t,a);if(n?.bridge)return{x:e,y:t,axis:n.bridge.axis,style:n.bridge.style}}return o.stage.bridges.find(n=>n.x===e&&n.y===t)??null}function Pi(o,e,t,a){let n=dt(o,e,t,a);if(!n)return"abyss";let i=n.elev;return i<0?"abyss":n.bridge||tn(o,e,t,a)?"bridge":n.terrain?n.terrain:o.stage.waterTiles.some(r=>r.x===e&&r.y===t)?"water":o.stage.stoneTiles?.some(r=>r.x===e&&r.y===t)?"stone":o.stage.grassTiles?.some(r=>r.x===e&&r.y===t)?"grass":o.stage.sandTiles?.some(r=>r.x===e&&r.y===t)?"sand":i>=3?"stone":(e+t)%3===0||i===0?"grass":"sand"}function Ye(o,e,t,a){return At(o.props,o.stage,e,t,a)?.prop??null}function _s(o,e,t,a){let n=dt(o,e,t,a);return n?n.blocked:!!o.stage.blockedTiles?.some(i=>i.x===e&&i.y===t)}function qs(o,e,t,a){if(_s(o,e,t,a))return!0;let n=Ye(o,e,t,a);return n!==null&&Zo.has(n)}function $e(o,e,t,a){let n=o.units.filter(s=>s.alive&&!s.falling&&s.x===e&&s.y===t);if(n.length===0)return null;if(a!==void 0&&Nt(o.stage))return n.find(s=>bt(o,s)?.layerId===a)??null;if(n.length===1)return n[0];let i=n[0],r=bt(o,i)?.score??-1/0;for(let s=1;s<n.length;s++){let l=bt(o,n[s])?.score??-1/0;l>=r&&(i=n[s],r=l)}return i}function Ii(o,e){return o.units.find(t=>t.id===e)??null}function an(o){let e=o.turnOrder[o.activeIdx];return o.units.find(t=>t.id===e)??null}function ya(o,e,t=we){let a=t[e];if(!a)return null;let n=o.skillLevels[e]??(a.isUltimate||o.team==="enemy"?1:0);return n<=0?null:Si(a,n)}function $a(o,e=we){let t=Array.isArray(o.equippedPassives)?o.equippedPassives:o.passiveId?[o.passiveId]:[],a=[],n=new Set;for(let i of t){if(!i||n.has(i))continue;n.add(i);let r=o.skillLevels[i]??0;if(r<=0)continue;let s=e[i];if(!s)continue;let l=s.levels[Math.max(0,Math.min(2,r-1))];a.push({id:i,def:s,spec:l})}return a}function va(o,e){if(!e.kb||e.kb<=0)return 0;let t=e.maxRange<=1||e.kind==="dash";return e.kb+(t?o.kbBonus??0:0)}function ji(o,e){if(e<=0)return 0;let t=Math.floor((o.matk??0)*.2),a=1+(o.healBonusPct??0)/100;return Math.max(1,Math.round((e+t)*a))}function Os(o,e,t="E"){return o===0&&e===0?t:Math.abs(o)>=Math.abs(e)?o>=0?"E":"W":e>=0?"S":"N"}function Bd(o){switch(o){case"N":return{x:0,y:-1};case"S":return{x:0,y:1};case"E":return{x:1,y:0};case"W":return{x:-1,y:0}}}function Ft(o,e,t,a){let n=t-o,i=a-e;return Math.abs(n)>=Math.abs(i)?{x:n>=0?1:-1,y:0}:{x:0,y:i>=0?1:-1}}function zs(o,e,t){let a=Bd(t),n=o.x-e.x,i=o.y-e.y,r=n*a.x+i*a.y;return r<0?Math.abs(n*a.y-i*a.x)<=Math.abs(r)?{tag:"backstab",bonusPct:30}:{tag:"flank",bonusPct:15}:r===0&&(n!==0||i!==0)?{tag:"flank",bonusPct:15}:{tag:"frontal",bonusPct:0}}function Bn(o,e){let t=bt(o,e);if(!t)return[];let a=t.layerId||void 0,n=ke(e.x,e.y,a),i=new Map([[n,0]]),r=[{x:e.x,y:e.y,layerId:a,elev:t.elev,cost:0,path:[ia(e.x,e.y,a)]}],s=[],l=[[1,0],[-1,0],[0,1],[0,-1]];for(;r.length>0;){r.sort((c,p)=>c.cost-p.cost);let d=r.shift();d.cost>0&&s.push(d);for(let[c,p]of l){let m=d.x+c,u=d.y+p,h=Ci(o,m,u);if(h.length!==0)for(let g of h){let f=g.layerId||void 0;if(qs(o,m,u,f))continue;let b=$e(o,m,u,f);if(b&&b.team!==e.team||Math.abs(g.elev-d.elev)>e.jump)continue;let y=Pi(o,m,u,f),k=!e.flying&&y==="water"?2:1,T=d.cost+k;if(T>e.pm)continue;let x=ke(m,u,f),j=i.get(x);j!==void 0&&j<=T||(i.set(x,T),r.push({x:m,y:u,layerId:f,elev:g.elev,cost:T,path:[...d.path,ia(m,u,f)]}))}}}return s.filter(d=>!$e(o,d.x,d.y,d.layerId))}function Ns(o,e,t){let a=Math.max(Math.abs(t.x-e.x),Math.abs(t.y-e.y));if(a<=1)return!0;let n=sa(o,e.x,e.y,e.layerId),i=sa(o,t.x,t.y,t.layerId);for(let r=1;r<a;r++){let s=r/a,l=Math.round(e.x+(t.x-e.x)*s),d=Math.round(e.y+(t.y-e.y)*s);if(l===e.x&&d===e.y||l===t.x&&d===t.y)continue;let c=Ci(o,l,d);for(let p of c){let m=p.layerId||void 0,u=Ye(o,l,d,m);if((p.blocked||u&&Rd.has(u))&&p.elev+1>=Math.max(n,i))return!1}}return!0}function Ad(o,e,t){if(t.maxRange<=1||t.kind==="heal"||t.kind==="buff"||t.kind==="leap")return t.maxRange;let a=en(o,e),n=t.maxRange;if(t.arcShot&&a>=3&&(n+=1),t.arcShot&&a>=2)for(let{spec:i}of $a(e))i.extraRangeHigh&&(n+=i.extraRangeHigh);return n}function wa(o,e,t){let a=bt(o,e),n=a?.layerId||void 0,i=a?.elev??-1;if(t.selfCastOnly||t.minRange===0&&t.maxRange===0)return[ia(e.x,e.y,n)];let r=Ad(o,e,t),s=[],l=Ja(o.stage,o.elevMap);for(let d of l){let{x:c,y:p}=d,m=d.layerId||void 0,u=et(e.x,e.y,c,p);if(!(u<t.minRange||u>r)){if(t.requiresLine){if(c!==e.x&&p!==e.y)continue;let h=Ft(e.x,e.y,c,p),g=!1;for(let f=1;f<u;f++){let b=e.x+h.x*f,y=e.y+h.y*f,k=Ct(o,b,y,i,n),T=k?.layerId||void 0;if(!k||qs(o,b,y,T)||$e(o,b,y,T)){g=!0;break}}if(g)continue}(t.kind==="leap"||t.kind==="summon")&&($e(o,c,p,m)||qs(o,c,p,m)||t.kind==="summon"&&Ye(o,c,p,m)||t.kind==="leap"&&Math.abs(d.elev-i)>2)||t.requiresLoS&&!Ns(o,ia(e.x,e.y,n),ia(c,p,m))||s.push(ia(c,p,m))}}return s}function Wn(o,e,t){let a=dt(o,t.x,t.y,t.layerId),n=ia(t.x,t.y,(a?.layerId??t.layerId)||void 0);if(e.aoe==="global")return Ja(o.stage,o.elevMap).map(i=>ia(i.x,i.y,i.layerId||void 0));if(e.aoe==="cross2"){let i=[],r=new Set,s=Ja(o.stage,o.elevMap);for(let l of s)if(et(t.x,t.y,l.x,l.y)<=2){let d=l.layerId||void 0,c=ke(l.x,l.y,d);r.has(c)||(r.add(c),i.push(ia(l.x,l.y,d)))}return i}if(e.aoe==="cross"){let i=a?.elev??0,r=a?[n]:[],s=[[1,0],[-1,0],[0,1],[0,-1]];for(let[l,d]of s){let c=Ct(o,t.x+l,t.y+d,i,n.layerId);c&&r.push(ia(c.x,c.y,c.layerId||void 0))}return r}return[n]}function nn(o,e){return[{x:e.x+1,y:e.y},{x:e.x-1,y:e.y},{x:e.x,y:e.y+1},{x:e.x,y:e.y-1}].filter(t=>t.x>=0&&t.y>=0&&t.x<o.gridSize&&t.y<o.gridSize)}function Qo(o){return o.statType?o.statType:o.arcShot&&o.element==="wind"?"rangedAtk":o.element==="physical"?"atk":"matk"}function Ld(o,e){let t=Qo(e);if(t==="atk")return o.atk??0;if(t==="rangedAtk")return o.rangedAtk??0;if(t==="adaptive")return Math.max(o.atk??0,o.matk??0,o.rangedAtk??0);if(t==="hybrid"){let a=o.atk??0,n=o.matk??0;return Math.round(Math.max(a,n)*.7+Math.min(a,n)*.3)}return o.matk??0}function Hd(o,e){let t=Qo(e);return t==="matk"?o.mdef??0:t==="hybrid"||t==="adaptive"&&e.element!=="physical"?Math.round(((o.def??0)+(o.mdef??0))/2):o.def??0}function sn(o,e,t,a,n={x:e.x,y:e.y,layerId:bt(o,e)?.layerId||void 0}){let i=a.dmg??0,r=Ld(e,a),s=Hd(t,a),l=Math.round(r*.4)-Math.round(s*.35),d=Math.max(8,i+l),c=sa(o,n.x,n.y,n.layerId),p=en(o,t),m=c-p,u=m>0?Math.min(30,m*15):m<0?-10:0,h=$a(e);if(m>0){for(let{spec:R}of h)R.extraElevPct&&(u+=R.extraElevPct);e.highGroundBonusPct&&(u+=e.highGroundBonusPct)}let g=zs(n,{x:t.x,y:t.y},t.facing),f=g.bonusPct;if(g.tag==="backstab"){for(let{spec:R}of h)R.extraBackstabPct&&(f+=R.extraBackstabPct);e.backstabBonusPct&&(f+=e.backstabBonusPct)}let b=0;if(e.druidForm==="wolf"||e.druidForm==="bear")for(let{spec:R}of h)R.beastBonusDmgPct&&(b+=R.beastBonusDmgPct);let y=a.bonusVsFlying&&t.flying?Math.round(a.bonusVsFlying*100):0;if(t.flying){e.vsFlyingBonusPct&&(y+=e.vsFlyingBonusPct);let R=0;for(let I of o.units)if(!(!I.alive||I.falling||I.team!==e.team)&&!(et(I.x,I.y,e.x,e.y)>2))for(let{spec:B}of $a(I))B.auraVsFlyingPct&&B.auraVsFlyingPct>R&&(R=B.auraVsFlyingPct);y+=R}let k=a.element!=="physical"?e.elemDmgPct??0:0,T=t.statuses.vulnerable>0?25:0,x=1+(u+f+y+T+b+k)/100,j=0;for(let{spec:R}of $a(t))R.dmgReductionPct&&(j+=R.dmgReductionPct);let M=Math.min(60,j),P=M>0?1-M/100:1;return{dmg:Math.max(6,Math.round(d*x*P)),elevModPct:u,facingTag:g.tag,facingModPct:f,lightBonus:y>0}}function Gt(o,e,t,a,n,i=!1){let r=Ft(e.x,e.y,t.x,t.y),s=i?{x:-r.x,y:-r.y}:r,l=bt(o,t),d=l?.layerId||void 0,c=t.x,p=t.y,m=d,u=l?.elev??sa(o,t.x,t.y),h=u,g=Math.max(0,a-(t.kbResist??0)),f=n?.collisionBonusPct??0;if(n)for(let{spec:j}of $a(n))j.collisionBonusPct&&(f+=j.collisionBonusPct);let b=f>0?1+f/100:1,y=Math.min(80,Math.max(0,t.collisionDmgRedPct??0)),k=Math.max(4,Math.round(14*b*(1-y/100)));for(let j=1;j<=g;j++){let M=c+s.x,P=p+s.y;if(i&&M===e.x&&P===e.y)break;let H=Ct(o,M,P,u,m);if(!H)return{targetId:t.id,from:{x:t.x,y:t.y,layerId:d},to:{x:M,y:P},destElev:-1,outcome:"ringout",collisionDmg:0,fallDmg:0};let R=H.layerId||void 0,I=H.elev,B=$e(o,M,P,R),q=Ye(o,M,P,R);if(q==="barrel-explosive")return{targetId:t.id,from:{x:t.x,y:t.y,layerId:d},to:{x:M,y:P,layerId:R},destElev:I,outcome:"barrel-boom",propType:q,collisionDmg:k,fallDmg:0};if(B&&B.id!==t.id)return{targetId:t.id,from:{x:t.x,y:t.y,layerId:d},to:{x:M,y:P,layerId:R},destElev:I,outcome:"collision-unit",blockerId:B.id,collisionDmg:k,fallDmg:0};if(q&&Zo.has(q)||H.blocked)return{targetId:t.id,from:{x:t.x,y:t.y,layerId:d},to:{x:M,y:P,layerId:R},destElev:I,outcome:"collision-prop",propType:q??void 0,collisionDmg:k,fallDmg:0};c=M,p=P,m=R,u=I}let T=u,x=h-T;return x>=2?{targetId:t.id,from:{x:t.x,y:t.y,layerId:d},to:{x:c,y:p,layerId:m},destElev:T,outcome:"fall-drop",collisionDmg:0,fallDmg:x*10}:{targetId:t.id,from:{x:t.x,y:t.y,layerId:d},to:{x:c,y:p,layerId:m},destElev:T,outcome:"slide",collisionDmg:0,fallDmg:0}}function $d(o,e){let t=new Set,a=[],n=new Set,i=[],r=new Map,s=[...e];for(;s.length>0;){let l=s.shift(),d=dt(o,l.x,l.y,l.layerId),c={x:l.x,y:l.y,layerId:(d?.layerId??l.layerId)||void 0},p=ke(c.x,c.y,c.layerId);if(t.has(p)||Ye(o,c.x,c.y,c.layerId)!=="barrel-explosive")continue;t.add(p),a.push(c);let m=[c];for(let u of nn(o,c)){let h=Ct(o,u.x,u.y,d?.elev??0,c.layerId);h&&m.push({x:h.x,y:h.y,layerId:h.layerId||void 0})}for(let u of m){let h=ke(u.x,u.y,u.layerId);n.has(h)||(n.add(h),i.push(u)),Ye(o,u.x,u.y,u.layerId)==="barrel-explosive"&&!t.has(h)&&s.push(u);let f=$e(o,u.x,u.y,u.layerId);if(f){let b=r.get(f.id);b?b.dmg+=28:r.set(f.id,{unitId:f.id,dmg:28,at:{x:f.x,y:f.y,layerId:f.layerId}})}}}return{chainBarrelTiles:a,chainBlastTiles:i,chainHitTargets:Array.from(r.values())}}function Ri(o,e,t,a){let i=wa(o,e,t).some(k=>k.x===a.x&&k.y===a.y&&(!a.layerId||k.layerId===a.layerId)),r=Wn(o,t,a);if(!i)return{valid:!1,reason:"Fora de alcance",affectedTiles:[],elevModPct:0,facingTag:"frontal",facingModPct:0,lightBonus:!1,knockbacks:[],triggersBarrel:!1};if(e.pa<t.pa&&!t.isUltimate)return{valid:!1,reason:"PA insuficiente",affectedTiles:r,elevModPct:0,facingTag:"frontal",facingModPct:0,lightBonus:!1,knockbacks:[],triggersBarrel:!1};if(t.isUltimate&&o.fury<100)return{valid:!1,reason:"F\xFAria insuficiente",affectedTiles:r,elevModPct:0,facingTag:"frontal",facingModPct:0,lightBonus:!1,knockbacks:[],triggersBarrel:!1};let s=bt(o,e),l=s?.layerId||void 0,d=t.kind==="dash"?(()=>{let k=a.x-Ft(e.x,e.y,a.x,a.y).x,T=a.y-Ft(e.x,e.y,a.x,a.y).y,x=Ct(o,k,T,s?.elev??0,l);return{x:k,y:T,layerId:x?.layerId||void 0}})():{x:e.x,y:e.y,layerId:l},c=$e(o,a.x,a.y,a.layerId),p=r.filter(k=>Ye(o,k.x,k.y,k.layerId)==="barrel-explosive"),m=[],u=va(e,t);if(u>0||t.pull&&t.pull>0)for(let k of r){let T=$e(o,k.x,k.y,k.layerId);!T||T.id===e.id||T.team===e.team||(u>0?m.push(Gt(o,d,T,u,e,!1)):t.pull&&t.pull>0&&m.push(Gt(o,d,T,t.pull,e,!0)))}let h=m.filter(k=>k.outcome==="barrel-boom").map(k=>k.to),g=[...p,...h],f=g.length>0?$d(o,g):null,b=p.length>0||h.length>0,y=f?{chainBarrelTiles:f.chainBarrelTiles,chainBlastTiles:f.chainBlastTiles,chainHitTargets:f.chainHitTargets}:{};if(t.kind==="damage"||t.kind==="dash"){if(t.isUltimate&&t.selfCastOnly)return{valid:!0,affectedTiles:r,dmg:t.dmg,shield:t.shield,elevModPct:0,facingTag:"frontal",facingModPct:0,lightBonus:!!t.bonusVsFlying,knockbacks:m,triggersBarrel:b,...y};if(c&&c.team!==e.team){let k=sn(o,e,c,t,d);return{valid:!0,affectedTiles:r,dmg:k.dmg,elevModPct:k.elevModPct,facingTag:k.facingTag,facingModPct:k.facingModPct,lightBonus:k.lightBonus,knockbacks:m,triggersBarrel:b,...y}}return{valid:b||r.some(k=>{let T=$e(o,k.x,k.y,k.layerId);return T!==null&&T.team!==e.team})||r.some(k=>{let T=Ye(o,k.x,k.y,k.layerId);return T==="crate"||T==="barrel"}),affectedTiles:r,dmg:t.dmg,elevModPct:0,facingTag:"frontal",facingModPct:0,lightBonus:!1,knockbacks:m,triggersBarrel:b,...y}}if(t.kind==="heal"||t.kind==="buff")return{valid:t.selfCastOnly||c!==null&&c.team===e.team,affectedTiles:r,heal:t.heal?ji(e,t.heal):void 0,shield:t.shield,elevModPct:0,facingTag:"frontal",facingModPct:0,lightBonus:!1,knockbacks:[],triggersBarrel:!1};if(t.kind==="transform")return{valid:!0,affectedTiles:[r[0]??a],heal:t.heal,shield:t.shield,elevModPct:0,facingTag:"frontal",facingModPct:0,lightBonus:!1,knockbacks:[],triggersBarrel:!1};if(t.kind==="summon"){let k=$e(o,a.x,a.y,a.layerId),T=Ye(o,a.x,a.y,a.layerId);return{valid:!k&&!T,reason:k||T?"Tile ocupado":void 0,affectedTiles:[a],elevModPct:0,facingTag:"frontal",facingModPct:0,lightBonus:!1,knockbacks:[],triggersBarrel:!1}}return{valid:!0,affectedTiles:[r[0]??a],elevModPct:0,facingTag:"frontal",facingModPct:0,lightBonus:!1,knockbacks:[],triggersBarrel:!1}}var vt={h1:"swordsman",h2:"archer_novice",h3:"acolyte",h4:"thief",h5:"mage"},ct={swordsman:{id:"swordsman",heroId:"h1",tier:1,name:"Espadachim",shortName:"Espadachim",role:"Recruta \u2022 A\xE7o",emblem:"\u2694",emblemBg:"#1e40af",sprite:"swordsman",portrait:"swordsman",tagline:"Vers\xE1til e corajoso. Espada curta, broquel e golpes de empurr\xE3o.",bonusHp:0,bonusPm:0,bonusSpd:0,bonusJump:0,skills:["estocada","impacto","bastiao"],passiveId:"baluarte_juno",ultimateId:void 0,evolvesTo:["knight","templar"],recommendedStats:["str","vit"],statSynergyNote:"FOR eleva ATK/Colis\xE3o; VIT refor\xE7a HP e defesa de linha de frente.",accent:"#60a5fa"},knight:{id:"knight",heroId:"h1",tier:2,name:"Cavaleiro Sagrado",shortName:"Cavaleiro",role:"Guardi\xE3o \u2022 Lan\xE7a & Luz",emblem:"\u{1F6E1}",emblemBg:"#0369a1",sprite:"knight",portrait:"knight",tagline:"Vanguarda m\xF3vel de armadura alada. Alcance, investidas e Ring-Outs precisos.",bonusHp:28,bonusPm:1,bonusSpd:1,bonusJump:0,skills:["lanca_celeste","investida_solar","golpe_alado"],passiveId:"voto_cavaleiro",ultimateId:"egide_aurora",parentClassId:"swordsman",recommendedStats:["str","vit","int"],statSynergyNote:"Golpes h\xEDbridos de Luz usam 70% do maior ATK/MATK.",accent:"#38bdf8"},templar:{id:"templar",heroId:"h1",tier:2,name:"Templ\xE1rio",shortName:"Templ\xE1rio",role:"Paladino \u2022 \xC9gide Solar",emblem:"\u26E8",emblemBg:"#991b1b",sprite:"templar",portrait:"templar",tagline:"Basti\xE3o dourado com escudo-torre. Protege o esquadr\xE3o e consagra o terreno.",bonusHp:46,bonusPm:0,bonusSpd:0,bonusJump:0,skills:["escudo_juizo","consagracao","protecao_real"],passiveId:"egide_divina",ultimateId:"juizo_egide",parentClassId:"swordsman",recommendedStats:["vit","str","int"],statSynergyNote:"VIT maximiza HP/DEF; skills solares usam 70% do maior ATK/MATK.",accent:"#f59e0b"},archer_novice:{id:"archer_novice",heroId:"h2",tier:1,name:"Arqueiro",shortName:"Arqueiro",role:"Recruta \u2022 Arco",emblem:"\u{1F3F9}",emblemBg:"#166534",sprite:"archer-novice",portrait:"archer-novice",tagline:"Atirador \xE1gil com arco de ca\xE7a simples e bom controle de dist\xE2ncia.",bonusHp:0,bonusPm:0,bonusSpd:0,bonusJump:0,skills:["flecha_alta","tiro_repulsor","salto_acrobatico"],passiveId:"olho_altitude",ultimateId:void 0,evolvesTo:["hunter","druid"],recommendedStats:["dex","agi","luk"],statSynergyNote:"DES escala DIST e Cr\xEDtico; se evoluir para Druida, 75% de DIST vira ATK e MATK.",accent:"#4ade80"},hunter:{id:"hunter",heroId:"h2",tier:2,name:"Ca\xE7ador Real",shortName:"Ca\xE7ador",role:"Atirador \u2022 Vento",emblem:"\u{1F3F9}",emblemBg:"#15803d",sprite:"archer",portrait:"archer",tagline:"Mestre da altitude e de disparos perfurantes com grande mobilidade vertical.",bonusHp:18,bonusPm:0,bonusSpd:2,bonusJump:1,skills:["chuva_flechas","tiro_perfurante","marca_cacador"],passiveId:"mira_vento",ultimateId:"tempestade_plumas",parentClassId:"archer_novice",recommendedStats:["dex","agi","luk"],statSynergyNote:"Disparos escalam 100% com DIST (DES) e b\xF4nus de terreno alto.",accent:"#86efac"},druid:{id:"druid",heroId:"h2",tier:2,name:"Druida",shortName:"Druida",role:"Xam\xE3 \u2022 Metamorfose",emblem:"\u{1F43A}",emblemBg:"#065f46",sprite:"druid",portrait:"druid",tagline:"Alterna livremente entre Forma Humana, Lobo Espiritual e Urso Guardi\xE3o!",bonusHp:32,bonusPm:0,bonusSpd:1,bonusJump:1,skills:["forma_lobo","forma_urso","espinhos_juno","vigor_selvagem"],passiveId:"instinto_selvagem",ultimateId:"furia_fauna",parentClassId:"archer_novice",recommendedStats:["dex","int","str"],statSynergyNote:"Sintonia Selvagem: converte 75% de DIST (DES/Arco) em ATK e MATK; Feras usam o maior stat!",accent:"#34d399"},acolyte:{id:"acolyte",heroId:"h3",tier:1,name:"Novi\xE7a",shortName:"Novi\xE7a",role:"Recruta \u2022 F\xE9",emblem:"\u271A",emblemBg:"#0284c7",sprite:"acolyte",portrait:"acolyte",tagline:"Devota de luz simples que sustenta a equipe com curas e ondas sagradas.",bonusHp:0,bonusPm:0,bonusSpd:0,bonusJump:0,skills:["onda_solar","luz_curativa","bencao_celeste"],passiveId:"aura_celestial",ultimateId:void 0,evolvesTo:["priestess","monk"],recommendedStats:["int","vit"],statSynergyNote:"INT amplia curas e Luz; se evoluir para Monge, 75% de MATK converte em ATK.",accent:"#7dd3fc"},priestess:{id:"priestess",heroId:"h3",tier:2,name:"Sacerdotisa",shortName:"Sacerdotisa",role:"Celeste \u2022 Luz",emblem:"\u2726",emblemBg:"#a16207",sprite:"priestess",portrait:"priestess",tagline:"Or\xE1culo de Juno. Cura global, purifica\xE7\xE3o e feixes sagrados contra Harpias.",bonusHp:20,bonusPm:0,bonusSpd:1,bonusJump:0,skills:["julgamento_juno","prece_aurora","chama_sacra"],passiveId:"graca_juno",ultimateId:"halito_sol",parentClassId:"acolyte",recommendedStats:["int","vit","luk"],statSynergyNote:"INT potencializa todas as curas, feixes sagrados e dano elemental.",accent:"#fde047"},monk:{id:"monk",heroId:"h3",tier:2,name:"Monge Sagrado",shortName:"Monge",role:"Punho Sagrado \u2022 Combo",emblem:"\u270A",emblemBg:"#b45309",sprite:"monk",portrait:"monk",tagline:"Artista marcial veloz que atravessa o mapa e arremessa inimigos com palmas de luz.",bonusHp:38,bonusPm:1,bonusSpd:3,bonusJump:1,skills:["punho_vendaval","palma_espiritual","passo_relampago","meditacao_solar"],passiveId:"punho_zen",ultimateId:"cem_sois",parentClassId:"acolyte",recommendedStats:["str","int","agi"],statSynergyNote:"Ki Devoto: converte 75% de MATK (INT) em ATK; Punhos e Palmas escalam pelo maior stat!",accent:"#fb923c"},thief:{id:"thief",heroId:"h4",tier:1,name:"Gatuno",shortName:"Gatuno",role:"Recruta \u2022 Emboscada",emblem:"\u{1F5E1}",emblemBg:"#0f766e",sprite:"thief",portrait:"thief",tagline:"Batedor \xE1gil com salto alto, esquiva natural e adagas duplas fatais pelas costas.",bonusHp:0,bonusPm:0,bonusSpd:0,bonusJump:0,skills:["golpe_sombra","lanca_adaga","passo_fantasma"],passiveId:"instinto_ladino",ultimateId:void 0,evolvesTo:["assassin","corsair"],recommendedStats:["agi","dex","str"],statSynergyNote:"Dual Wield liberado; golpes usam o maior entre ATK/DIST (50% de DIST soma em ATK).",accent:"#2dd4bf"},assassin:{id:"assassin",heroId:"h4",tier:2,name:"Assassino",shortName:"Assassino",role:"Sombra \u2022 Cr\xEDtico & Veneno",emblem:"\u{1F977}",emblemBg:"#581c87",sprite:"assassin",portrait:"assassin",tagline:"Executa alvos isolados com l\xE2minas t\xF3xicas, fuma\xE7a t\xE1tica e b\xF4nus extremo nas costas.",bonusHp:16,bonusPm:1,bonusSpd:2,bonusJump:1,skills:["ataque_duplo","laminas_venenosas","bomba_fumaca"],passiveId:"olho_letal",ultimateId:"execucao_sombria",parentClassId:"thief",recommendedStats:["agi","str","luk"],statSynergyNote:"Skills Adaptativas aproveitam tanto FOR quanto DES + acertos cr\xEDticos pelas costas.",accent:"#c084fc"},corsair:{id:"corsair",heroId:"h4",tier:2,name:"Cors\xE1rio",shortName:"Cors\xE1rio",role:"Duelista \u2022 Arp\xE3o & P\xF3lvora",emblem:"\u2693",emblemBg:"#1e3a8a",sprite:"corsair",portrait:"corsair",tagline:"Usa Arp\xE3o dos C\xE9us para puxar Harpias da borda direto para barris explosivos e abismos!",bonusHp:28,bonusPm:0,bonusSpd:1,bonusJump:1,skills:["arpao_tatico","tiro_pistol","abordagem_audaz"],passiveId:"lei_corsario",ultimateId:"salva_canhao",parentClassId:"thief",recommendedStats:["str","dex","agi"],statSynergyNote:"Combina Pux\xE3o (Arp\xE3o) e Empurr\xE3o com escalamento Adaptativo de ATK/DIST.",accent:"#38bdf8"},mage:{id:"mage",heroId:"h5",tier:1,name:"Mago",shortName:"Mago",role:"Recruta \u2022 Arcano",emblem:"\u{1F52E}",emblemBg:"#3730a3",sprite:"mage",portrait:"mage",tagline:"Conjurador elemental de longo alcance com chamas cont\xEDnuas e rajadas que empurram.",bonusHp:0,bonusPm:0,bonusSpd:0,bonusJump:0,skills:["seta_ignea","rajada_arcana","escudo_runico"],passiveId:"manto_arcano",ultimateId:void 0,evolvesTo:["wizard","alchemist"],recommendedStats:["int","vit","luk"],statSynergyNote:"Todo arsenal escala 100% com INT (MATK) e Dano Elemental.",accent:"#818cf8"},wizard:{id:"wizard",heroId:"h5",tier:2,name:"Arcanista",shortName:"Arcanista",role:"Gr\xE3o-Mago \u2022 Trov\xE3o & Fogo",emblem:"\u26A1",emblemBg:"#4c1d95",sprite:"wizard",portrait:"wizard",tagline:"Devasta forma\xE7\xF5es inteiras com raios anti-a\xE9reos, meteoros e teleporte arcano.",bonusHp:16,bonusPm:0,bonusSpd:2,bonusJump:0,skills:["relampago_cadeia","meteoro_cinza","teleporte_arcano"],passiveId:"coracao_arcano",ultimateId:"cataclismo_juno",parentClassId:"mage",recommendedStats:["int","luk","vit"],statSynergyNote:"INT potencializa dano em \xE1rea, Cr\xEDtico m\xE1gico com SOR e b\xF4nus elemental.",accent:"#a78bfa"},alchemist:{id:"alchemist",heroId:"h5",tier:2,name:"Alquimista",shortName:"Alquimista",role:"Engenheiro \u2022 Barris & Elixires",emblem:"\u2697",emblemBg:"#065f46",sprite:"alchemist",portrait:"alchemist",tagline:"Planta Barris Explosivos no meio da arena para combos letais com toda a equipe!",bonusHp:26,bonusPm:0,bonusSpd:1,bonusJump:1,skills:["barril_alquimico","frasco_corrosivo","elixir_vital"],passiveId:"alquimia_viva",ultimateId:"grande_transmutacao",parentClassId:"mage",recommendedStats:["int","vit","dex"],statSynergyNote:"Frascos e Elixires escalam com MATK (INT); cria barris em qualquer tile vazio.",accent:"#10b981"}};function on(o,e){if(e&&ct[e]&&ct[e].heroId===o)return ct[e];let t=vt[o]??"swordsman";return ct[t]}function er(o){let e=ct[vt[o]??"swordsman"],[t,a]=e.evolvesTo;return[ct[t],ct[a]]}var Dd={common:1,uncommon:1.25,rare:1.55,epic:1.9},qd={common:0,uncommon:3,rare:6,epic:10},Qt={common:"Comum",uncommon:"Incomum",rare:"Raro",epic:"\xC9pico"},Vt={common:"#cbd5e1",uncommon:"#4ade80",rare:"#60a5fa",epic:"#c084fc"},_d=new Set(["swordsman","knight","hunter","monk","thief","assassin","corsair"]);function An(o){return _d.has(o)}var wt={espada_curta:{id:"espada_curta",name:"Espada Curta de Ferro",icon:"\u2694",kind:"weapon1h",slot:"mainHand",allowedClasses:["swordsman","knight","templar"],desc:"L\xE2mina equilibrada padr\xE3o da guarda de Juno.",price:70,baseStats:{atk:8,def:1}},sabre_vento:{id:"sabre_vento",name:"Sabre dos Ventos",icon:"\u{1F5E1}",kind:"weapon1h",slot:"mainHand",allowedClasses:["swordsman","knight","hunter","monk","thief","corsair"],desc:"Sabre \xE1gil que impulsiona o in\xEDcio do combate (+1 PM no turno 1 e Esquiva).",price:115,baseStats:{atk:8,spd:1},specialStats:{evasionPct:4,turn1BonusPm:1}},adaga_falcao:{id:"adaga_falcao",name:"Adaga do Falc\xE3o",icon:"\u{1F52A}",kind:"weapon1h",slot:"mainHand",allowedClasses:["swordsman","knight","hunter","monk","thief","assassin","corsair"],desc:"L\xE2mina leve para m\xE3o secund\xE1ria, letal em flancos e costas.",price:120,baseStats:{atk:6,rangedAtk:4},specialStats:{critPct:6,backstabBonusPct:12}},adaga_sombra:{id:"adaga_sombra",name:"Adaga das Sombras",icon:"\u{1F5E1}",kind:"weapon1h",slot:"mainHand",allowedClasses:["thief","assassin","corsair"],desc:"L\xE2mina escura de batedor (+Cr\xEDtico e +15% Costas).",price:90,baseStats:{atk:7,rangedAtk:5},specialStats:{critPct:5,backstabBonusPct:15}},katar_carmesim:{id:"katar_carmesim",name:"Katar Carmesim",icon:"\u{1F977}",kind:"weapon1h",slot:"mainHand",allowedClasses:["thief","assassin"],desc:"Katar de assassinato (+10% Cr\xEDtico e +18% Costas).",price:165,baseStats:{atk:12,spd:1},specialStats:{critPct:10,backstabBonusPct:18}},orbe_alquimico:{id:"orbe_alquimico",name:"Orbe Arcano",icon:"\u{1F52E}",kind:"weapon1h",slot:"mainHand",allowedClasses:["mage","wizard","alchemist","acolyte","priestess"],desc:"Foco de cristal port\xE1til para empunhar com grim\xF3rio ou escudo.",price:85,baseStats:{matk:10},specialStats:{elemDmgPct:10}},clava_sol:{id:"clava_sol",name:"Ma\xE7a Solar",icon:"\u{1F528}",kind:"weapon1h",slot:"mainHand",allowedClasses:["swordsman","knight","templar","acolyte","priestess","monk"],desc:"Ma\xE7a consagrada (+15% Luz vs Voador e +1 KB corpo-a-corpo).",price:140,baseStats:{atk:8,matk:8},specialStats:{vsFlyingBonusPct:15,kbBonus:1}},cetro_juno:{id:"cetro_juno",name:"Cetro da Alvorada",icon:"\u{1FA84}",kind:"weapon1h",slot:"mainHand",allowedClasses:["acolyte","priestess","druid","mage","wizard","alchemist"],desc:"Cetro devoto que amplia curas e luz contra inimigos alados (+15% Luz vs Voador).",price:85,baseStats:{matk:10},specialStats:{healBonusPct:8,vsFlyingBonusPct:15}},punho_bronze:{id:"punho_bronze",name:"Manopla do Vendaval",icon:"\u{1F94A}",kind:"weapon1h",slot:"mainHand",allowedClasses:["monk","swordsman","knight"],desc:"Manopla marcial refor\xE7ada (+15% Colis\xE3o e +1 KB corpo-a-corpo).",price:135,baseStats:{atk:10},specialStats:{collisionBonusPct:15,kbBonus:1}},arco_caca:{id:"arco_caca",name:"Arco de Ca\xE7a",icon:"\u{1F3F9}",kind:"weapon2h",slot:"mainHand",allowedClasses:["archer_novice","hunter","druid"],desc:"Arco leve de madeira nobre para disparos precisos.",price:80,baseStats:{rangedAtk:10},specialStats:{critPct:2}},arco_vento:{id:"arco_vento",name:"Arco Recurvo dos Penhascos",icon:"\u{1F3F9}",kind:"weapon2h",slot:"mainHand",allowedClasses:["archer_novice","hunter"],desc:"Arco longo de precis\xE3o a\xE9rea (+15% vs Voador e +1 Salto).",price:155,baseStats:{rangedAtk:14},specialStats:{critPct:6,vsFlyingBonusPct:15,jump:1}},lanca_aurora:{id:"lanca_aurora",name:"Lan\xE7a da Aurora",icon:"\u{1F531}",kind:"weapon2h",slot:"mainHand",allowedClasses:["swordsman","knight","templar"],desc:"Lan\xE7a pesada sagrada (+15% Luz vs Voador e +15% Colis\xE3o).",price:165,baseStats:{atk:14,matk:8},specialStats:{vsFlyingBonusPct:15,collisionBonusPct:15}},montante_calcario:{id:"montante_calcario",name:"Montante de Calc\xE1rio",icon:"\u2694",kind:"weapon2h",slot:"mainHand",allowedClasses:["swordsman","knight","templar"],desc:"Espada pesada de duas m\xE3os (+1 KB corpo-a-corpo e +15% Colis\xE3o).",price:160,baseStats:{atk:16,maxHp:12},specialStats:{kbBonus:1,collisionBonusPct:15}},cajado_ancestral:{id:"cajado_ancestral",name:"Cajado Ancestral de Juno",icon:"\u2728",kind:"weapon2h",slot:"mainHand",allowedClasses:["acolyte","priestess","druid","mage","wizard","alchemist"],desc:"Cajado sagrado de duas m\xE3os (Regenera\xE7\xE3o +8 HP/t e +12% Dano Elemental/Cura).",price:170,baseStats:{matk:16,regenPerTurn:8},specialStats:{elemDmgPct:12,healBonusPct:12}},cajado_brasas:{id:"cajado_brasas",name:"Cajado das Brasas",icon:"\u{1F525}",kind:"weapon2h",slot:"mainHand",allowedClasses:["mage","wizard","alchemist"],desc:"Cajado de duas m\xE3os infundido com rubi (+MATK, +14% Dano Elemental e +F\xFAria).",price:110,baseStats:{matk:13},specialStats:{elemDmgPct:14,furyGainPct:8}},broquel_recruta:{id:"broquel_recruta",name:"Broquel de Recruta",icon:"\u{1F6E1}",kind:"shield",slot:"offHand",allowedClasses:["swordsman","knight","templar","acolyte","priestess","mage","alchemist","corsair"],desc:"Escudo leve que concede +12 Escudo inicial no combate.",price:65,baseStats:{def:4,startShield:12}},escudo_calcario:{id:"escudo_calcario",name:"Escudo de Calc\xE1rio",icon:"\u{1F6E1}",kind:"shield",slot:"offHand",allowedClasses:["swordsman","knight","templar","acolyte","priestess","mage","alchemist","corsair"],desc:"Escudo esculpido (+12 Escudo inicial e -15% dano de colis\xE3o).",price:110,baseStats:{def:6,mdef:4,startShield:12},specialStats:{collisionDmgRedPct:15}},egide_solar:{id:"egide_solar",name:"\xC9gide Solar",icon:"\u26E8",kind:"shield",slot:"offHand",allowedClasses:["knight","templar"],desc:"Escudo-torre dourado (+20 Escudo inicial e +15% Colis\xE3o).",price:160,baseStats:{def:8,mdef:6,maxHp:16,startShield:20},specialStats:{collisionBonusPct:15}},brigantina_ferro:{id:"brigantina_ferro",name:"Brigantina de Ferro",icon:"\u{1F9BA}",kind:"armor",slot:"armor",allowedClasses:["swordsman","knight","templar"],desc:"Armadura refor\xE7ada padr\xE3o da infantaria de Juno.",price:75,baseStats:{maxHp:12,def:4}},cota_alvorada:{id:"cota_alvorada",name:"Coura\xE7a da Alvorada",icon:"\u{1F9BA}",kind:"armor",slot:"armor",allowedClasses:["swordsman","knight","templar"],desc:"Placas solares consagradas (+12 Escudo inicial).",price:145,baseStats:{maxHp:20,def:6,mdef:4,startShield:12}},gibao_explorador:{id:"gibao_explorador",name:"Gib\xE3o do Explorador",icon:"\u{1F9E5}",kind:"armor",slot:"armor",allowedClasses:["archer_novice","hunter","druid","monk","thief","assassin","corsair"],desc:"Couro flex\xEDvel que favorece mobilidade e esquiva.",price:75,baseStats:{maxHp:8,def:2,spd:1},specialStats:{evasionPct:4}},manto_penhasco:{id:"manto_penhasco",name:"Manto dos Ventos",icon:"\u{1F9E3}",kind:"armor",slot:"armor",allowedClasses:["archer_novice","hunter","monk","thief","assassin","corsair"],desc:"Capa leve de batedor (+1 PM no turno 1, +1 Salto e +10% Terreno Alto).",price:145,baseStats:{maxHp:10,def:2},specialStats:{turn1BonusPm:1,jump:1,highGroundBonusPct:10}},tunica_novica:{id:"tunica_novica",name:"T\xFAnica Devota",icon:"\u{1F458}",kind:"armor",slot:"armor",allowedClasses:["acolyte","priestess","druid","monk","mage","wizard","alchemist"],desc:"Veste simples dos templos celestes.",price:75,baseStats:{maxHp:8,mdef:4},specialStats:{healBonusPct:6}},veste_oraculo:{id:"veste_oraculo",name:"Veste do Or\xE1culo Solar",icon:"\u{1F458}",kind:"armor",slot:"armor",allowedClasses:["acolyte","priestess","druid","mage","wizard","alchemist"],desc:"Manto cerimonial (Regenera\xE7\xE3o +8 HP/t e +10% ganho de F\xFAria).",price:150,baseStats:{maxHp:14,mdef:6,matk:4,regenPerTurn:8},specialStats:{furyGainPct:10}}},tr=new Set(["jump","maxPm","kbBonus","turn1BonusPm","spd"]);function ka(o,e="common"){let t=wt[o];if(!t)return{};let a=Dd[e]??1,n=qd[e]??0,i={};for(let[r,s]of Object.entries(t.baseStats))typeof s!="number"||s===0||(i[r]=tr.has(r)?s:Math.round(s*a));if(t.specialStats)for(let[r,s]of Object.entries(t.specialStats))typeof s!="number"||s===0||(tr.has(r)?i[r]=(i[r]??0)+s:i[r]=(i[r]??0)+s+n);return i}function Pt(o,e){if(!o)return null;let t;if(e&&(Array.isArray(e)?t=e.find(n=>n.instanceId===o):"ownedEquipment"in e&&Array.isArray(e.ownedEquipment)?t=e.ownedEquipment.find(n=>n.instanceId===o):t=e[o]),t){let n=wt[t.defId];return n?{def:n,rarity:t.rarity,owned:t}:null}if(wt[o])return{def:wt[o],rarity:"common"};let a=o.split("__");if(a.length>=2&&wt[a[0]]){let n=a[1],i=n==="uncommon"||n==="rare"||n==="epic"||n==="common"?n:"common";return{def:wt[a[0]],rarity:i}}return null}function Kn(o,e,t){if(!e.allowedClasses.includes(o))return{ok:!1,reason:"Classe incompat\xEDvel com este equipamento."};if(e.kind==="armor")return t&&t!=="armor"?{ok:!1,reason:"Armadura s\xF3 pode ser equipada no slot de Armadura."}:{ok:!0};if(e.kind==="shield")return t&&t!=="offHand"?{ok:!1,reason:"Escudo s\xF3 pode ser equipado na M\xE3o Secund\xE1ria."}:{ok:!0};if(e.kind==="weapon2h")return t&&t!=="mainHand"?{ok:!1,reason:"Arma de duas m\xE3os s\xF3 pode ser equipada na M\xE3o Principal."}:{ok:!0};let a=t??"mainHand";return a==="armor"?{ok:!1,reason:"Arma n\xE3o pode ser equipada no slot de Armadura."}:a==="offHand"&&!An(o)?{ok:!1,reason:"Esta classe n\xE3o pode empunhar duas armas (Dual Wield)."}:{ok:!0}}var ar=["card_harpy_wind","card_harpy_claw","card_harpy_storm","card_stone_sentinel","card_harpy_queen"],pt={card_harpy_wind:{id:"card_harpy_wind",name:"Carta Harpia Vento",subtitle:"Asas da Brisa",icon:"\u{1FAB6}",rarity:"uncommon",accent:"#a78bfa",desc:"Infunde agilidade a\xE9rea: +1 Vel, +4% Esquiva e +5% dano de terreno alto.",effects:{spd:1,evasionPct:4,highGroundBonusPct:5}},card_harpy_claw:{id:"card_harpy_claw",name:"Carta Harpia Garra",subtitle:"Corte Rasante",icon:"\u{1FA78}",rarity:"uncommon",accent:"#fb923c",desc:"Afia golpes oportunistas: +3 ATK, +3% Cr\xEDtico e +8% dano pelas costas.",effects:{atk:3,critPct:3,backstabBonusPct:8}},card_harpy_storm:{id:"card_harpy_storm",name:"Carta Harpia Tempestade",subtitle:"Centelha Celeste",icon:"\u26A1",rarity:"rare",accent:"#38bdf8",desc:"Amplifica artes sagradas e elementais: +4 MATK, +8% Dano Elemental e +8% F\xFAria.",effects:{matk:4,elemDmgPct:8,furyGainPct:8}},card_stone_sentinel:{id:"card_stone_sentinel",name:"Carta Sentinela de Calc\xE1rio",subtitle:"Basti\xE3o Antigo",icon:"\u{1FAA8}",rarity:"common",accent:"#94a3b8",desc:"Estabiliza a postura em penhascos: +12 HP, +2 DEF e -10% dano de colis\xE3o.",effects:{maxHp:12,def:2,collisionDmgRedPct:10}},card_harpy_queen:{id:"card_harpy_queen",name:"Carta Harpia Rainha",subtitle:"Coroa do Abismo",icon:"\u{1F451}",rarity:"epic",accent:"#f43f5e",desc:"Rel\xEDquia real: +15 HP, +4 ATK/MATK/Dist, +10% Luz vs Voador e +10% Colis\xE3o.",effects:{maxHp:15,atk:4,matk:4,rangedAtk:4,vsFlyingBonusPct:10,collisionBonusPct:10}}};function Fs(o,e,t){return[{id:"h1",name:"Cavaleiro Sagrado",lvl:1,team:"hero",role:"Guardi\xE3o \u2022 Luz",emblem:"\u{1F6E1}",emblemBg:"#0369a1",sprite:"knight",x:o[0],y:o[1],facing:"E",maxHp:145,maxPa:3,maxPm:4,spd:13,jump:1,flying:!1,skills:["estocada","impacto","investida_solar","bastiao"],passiveId:"baluarte_juno",ultimateId:"egide_aurora"},{id:"h2",name:"Arqueiro Real",lvl:1,team:"hero",role:"Atirador \u2022 Vento",emblem:"\u{1F3F9}",emblemBg:"#15803d",sprite:"archer",x:e[0],y:e[1],facing:"E",maxHp:105,maxPa:3,maxPm:4,spd:16,jump:2,flying:!1,skills:["flecha_alta","tiro_repulsor","chuva_flechas","salto_acrobatico"],passiveId:"olho_altitude",ultimateId:"tempestade_plumas"},{id:"h3",name:"Sacerdotisa",lvl:1,team:"hero",role:"Celeste \u2022 Luz",emblem:"\u271A",emblemBg:"#a16207",sprite:"priestess",x:t[0],y:t[1],facing:"E",maxHp:100,maxPa:3,maxPm:4,spd:14,jump:1,flying:!1,skills:["onda_solar","luz_curativa","julgamento_juno","bencao_celeste"],passiveId:"aura_celestial",ultimateId:"halito_sol"}]}var Ve=[{id:"cliff-of-harpies",number:1,name:"Penhasco das Harpias",subtitle:"Cen\xE1rio Ilustrado \u2022 Eleva\xE7\xE3o 3D",theme:"morning",turnLimit:15,gridSize:10,skyBackgroundUrl:"./assets/bg/sky-clouds-juno.jpg",paintedBackdrop:{imageUrl:"./assets/bg/stage1-penhasco-clean.jpg",imageAspect:16/9,originU:.4768,originV:.3178,vxU:.0412,vxV:.0282,vyU:-.0434,vyV:.0318,dzV:-.095,fitMode:"cover",floorScale:1,floorOffsetX:0,floorOffsetY:0,floorOpacity:1,elevOffsets:{},tileHeightOffsets:{},waterfallSpot:{u:.49,v:.91,widthU:.075}},blockedTiles:[],elevMap:[[-1,-1,-1,-1,-1,-1,0,0,-1,-1],[-1,2,2,-1,0,0,0,0,0,-1],[2,2,2,-1,0,0,0,0,0,-1],[2,2,2,-1,0,0,0,0,0,-1],[2,2,2,1,0,0,0,0,-1,-1],[2,2,1,1,0,0,0,0,-1,-1],[-1,-1,1,1,0,0,0,0,-1,-1],[-1,-1,-1,0,0,0,0,-1,-1,-1],[-1,-1,-1,-1,0,0,-1,-1,-1,-1],[-1,-1,-1,-1,-1,0,-1,-1,-1,-1]],waterTiles:[],bridges:[],stairs:[],walls:[],vines:[],waterfallEdges:[],props:{"3,7":"crate","4,7":"barrel","5,7":"crate","7,4":"barrel-explosive"},maxDeploy:3,deployTiles:[{x:2,y:5},{x:2,y:2},{x:4,y:2},{x:1,y:3},{x:1,y:4},{x:3,y:5}],spawns:[...Fs([2,5],[2,2],[4,2]),{id:"e1",name:"Harpia Vento",lvl:1,team:"enemy",role:"Voador \u2022 Vento",emblem:"\u{1FAB6}",emblemBg:"#7e22ce",sprite:"harpy-wind",x:6,y:4,facing:"W",maxHp:82,maxPa:2,maxPm:3,spd:12,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e2",name:"Harpia Garra",lvl:2,team:"enemy",role:"Voador \u2022 Fera",emblem:"\u{1FAB6}",emblemBg:"#9a3412",sprite:"harpy-claw",x:7,y:2,facing:"W",maxHp:88,maxPa:2,maxPm:3,spd:15,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e3",name:"Harpia Rainha",lvl:3,team:"enemy",role:"Mini-Boss \u2022 Voador",emblem:"\u{1F451}",emblemBg:"#991b1b",sprite:"harpy-queen",x:8,y:1,facing:"W",maxHp:138,maxPa:2,maxPm:3,spd:10,jump:2,flying:!0,isBoss:!0,skills:["rajada_real","garras"]}]},{id:"broken-wind-bridge",number:2,name:"Ponte dos Ventos",subtitle:"Pontes G\xEAmeas \u2022 C\xE9u Nublado",theme:"breezy",turnLimit:20,gridSize:12,skyBackgroundUrl:"./assets/bg/sky-breezy-juno.jpg",paintedBackdrop:{imageUrl:"./assets/bg/stage2-ponte-clean.jpg",imageAspect:16/9,originU:.528,originV:.042,vxU:.056,vxV:.043,vyU:-.053,vyV:.046,dzV:-.046,fitMode:"cover",floorScale:1,floorOffsetX:0,floorOffsetY:0,floorOpacity:1,elevOffsets:{},tileHeightOffsets:{"5,5":-.012,"5,6":-.018,"5,7":-.01,"2,2":-.022},waterfallSpot:{u:.915,v:.62,widthU:.085}},blockedTiles:[],elevMap:[[-1,-1,2,2,2,-1,-1,-1,-1,-1,-1,-1],[-1,-1,2,2,2,-1,-1,-1,-1,-1,-1,-1],[-1,-1,1,1,1,1,-1,-1,-1,-1,-1,-1],[-1,-1,1,1,1,1,1,-1,-1,-1,-1,-1],[-1,-1,1,1,1,1,1,-1,-1,-1,-1,-1],[-1,-1,0,-1,-1,0,-1,-1,-1,-1,-1,-1],[-1,-1,0,-1,-1,0,-1,-1,-1,-1,-1,-1],[-1,-1,0,-1,-1,0,-1,-1,-1,-1,-1,-1],[-1,-1,0,0,-1,0,-1,-1,-1,-1,-1,-1],[-1,0,0,0,0,0,0,-1,-1,-1,-1,-1],[-1,0,0,0,0,0,0,-1,-1,-1,-1,-1],[-1,-1,0,0,0,0,0,-1,-1,-1,-1,-1]],waterTiles:[],bridges:[{x:2,y:5,axis:"y",style:"wood"},{x:2,y:6,axis:"y",style:"wood"},{x:2,y:7,axis:"y",style:"wood"},{x:5,y:5,axis:"y",style:"stone"},{x:5,y:6,axis:"y",style:"stone"},{x:5,y:7,axis:"y",style:"stone"}],stairs:[],walls:[],vines:[],waterfallEdges:[],props:{"2,4":"barrel-explosive","3,4":"barrel-explosive","5,4":"barrel-explosive","6,4":"barrel","3,9":"crate","4,9":"shrine"},maxDeploy:3,deployTiles:[{x:5,y:9},{x:2,y:10},{x:4,y:10},{x:3,y:10},{x:6,y:10},{x:2,y:9}],spawns:[...Fs([5,9],[2,10],[4,10]),{id:"e1",name:"Harpia Vento",lvl:3,team:"enemy",role:"Voador \u2022 Vento",emblem:"\u{1FAB6}",emblemBg:"#7e22ce",sprite:"harpy-wind",x:2,y:3,facing:"S",maxHp:88,maxPa:2,maxPm:4,spd:15,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e2",name:"Harpia Garra",lvl:3,team:"enemy",role:"Voador \u2022 Fera",emblem:"\u{1FAB6}",emblemBg:"#9a3412",sprite:"harpy-claw",x:5,y:3,facing:"S",maxHp:94,maxPa:2,maxPm:4,spd:14,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e3",name:"Harpia Garra",lvl:3,team:"enemy",role:"Voador \u2022 Fera",emblem:"\u{1FAB6}",emblemBg:"#9a3412",sprite:"harpy-claw",x:4,y:3,facing:"S",maxHp:94,maxPa:2,maxPm:4,spd:12,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e4",name:"Harpia Vento",lvl:3,team:"enemy",role:"Voador \u2022 Vento",emblem:"\u{1FAB6}",emblemBg:"#7e22ce",sprite:"harpy-wind",x:6,y:3,facing:"S",maxHp:88,maxPa:2,maxPm:4,spd:11,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e5",name:"Harpia Tempestade",lvl:4,team:"enemy",role:"Elite \u2022 Raio",emblem:"\u26A1",emblemBg:"#1d4ed8",sprite:"harpy-storm",x:3,y:2,facing:"S",maxHp:116,maxPa:2,maxPm:3,spd:17,jump:2,flying:!0,skills:["raio_borrasca","garras"]},{id:"e6",name:"Soberana Tempestade",lvl:5,team:"enemy",role:"Mini-Boss \u2022 Raio",emblem:"\u{1F451}",emblemBg:"#1e3a8a",sprite:"harpy-storm",x:2,y:2,facing:"S",maxHp:146,maxPa:2,maxPm:3,spd:9,jump:2,flying:!0,isBoss:!0,skills:["raio_borrasca","rajada_real"]}]},{id:"shattered-sky-altar",number:3,name:"Altar do C\xE9u Partido",subtitle:"Zigurate Celestial \u2022 P\xF4r do Sol",theme:"sunset",turnLimit:22,gridSize:12,skyBackgroundUrl:"./assets/bg/sky-sunset-juno.jpg",paintedBackdrop:{imageUrl:"./assets/bg/stage3-altar-clean.jpg",imageAspect:16/9,originU:.595,originV:.315,vxU:.048,vxV:.0305,vyU:-.0415,vyV:.0335,dzV:-.072,fitMode:"cover",floorScale:1,floorOffsetX:0,floorOffsetY:0,floorOpacity:1,elevOffsets:{},tileHeightOffsets:{"2,4":-.036,"3,4":-.036,"4,4":-.036,"2,8":-.036,"3,8":-.036,"4,8":-.036},waterfallSpot:{u:.855,v:.72,widthU:.068}},blockedTiles:[{x:3,y:1}],elevMap:[[-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1],[-1,2,2,2,2,2,-1,-1,-1,-1,-1,-1],[-1,2,2,2,2,2,-1,-1,-1,-1,-1,-1],[-1,2,2,2,2,2,-1,-1,-1,-1,-1,-1],[-1,-1,1,1,1,-1,-1,-1,-1,-1,-1,-1],[-1,1,1,1,1,1,-1,-1,-1,-1,-1,-1],[-1,1,1,1,1,1,-1,-1,-1,-1,-1,-1],[-1,1,1,1,1,1,-1,-1,-1,-1,-1,-1],[-1,-1,0,0,0,-1,-1,-1,-1,-1,-1,-1],[-1,0,0,0,0,0,-1,-1,-1,-1,-1,-1],[-1,0,0,0,0,0,-1,-1,-1,-1,-1,-1],[-1,0,0,0,0,0,-1,-1,-1,-1,-1,-1]],waterTiles:[],bridges:[],stairs:[],walls:[],vines:[],waterfallEdges:[],props:{"3,5":"barrel-explosive","3,6":"barrel-explosive","1,6":"barrel-explosive","5,6":"barrel-explosive","2,9":"shrine","4,9":"crate","4,2":"barrel"},maxDeploy:3,deployTiles:[{x:3,y:9},{x:1,y:10},{x:5,y:10},{x:2,y:10},{x:4,y:10},{x:3,y:11}],spawns:[...Fs([3,9],[1,10],[5,10]),{id:"e1",name:"Guarda Vento",lvl:4,team:"enemy",role:"Voador \u2022 Vento",emblem:"\u{1FAB6}",emblemBg:"#7e22ce",sprite:"harpy-wind",x:2,y:6,facing:"S",maxHp:96,maxPa:2,maxPm:4,spd:15,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e2",name:"Guarda Garra",lvl:4,team:"enemy",role:"Voador \u2022 Fera",emblem:"\u{1FAB6}",emblemBg:"#9a3412",sprite:"harpy-claw",x:4,y:6,facing:"S",maxHp:102,maxPa:2,maxPm:4,spd:14,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e3",name:"Guarda Tempestade",lvl:5,team:"enemy",role:"Elite \u2022 Raio",emblem:"\u26A1",emblemBg:"#1d4ed8",sprite:"harpy-storm",x:2,y:5,facing:"S",maxHp:118,maxPa:2,maxPm:3,spd:17,jump:2,flying:!0,skills:["raio_borrasca","garras"]},{id:"e4",name:"Guarda Tempestade",lvl:5,team:"enemy",role:"Elite \u2022 Raio",emblem:"\u26A1",emblemBg:"#1d4ed8",sprite:"harpy-storm",x:4,y:5,facing:"S",maxHp:118,maxPa:2,maxPm:3,spd:12,jump:2,flying:!0,skills:["raio_borrasca","garras"]},{id:"e5",name:"Guarda Vento",lvl:4,team:"enemy",role:"Voador \u2022 Vento",emblem:"\u{1FAB6}",emblemBg:"#7e22ce",sprite:"harpy-wind",x:1,y:3,facing:"S",maxHp:96,maxPa:2,maxPm:4,spd:11,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e6",name:"Guarda Garra",lvl:4,team:"enemy",role:"Voador \u2022 Fera",emblem:"\u{1FAB6}",emblemBg:"#9a3412",sprite:"harpy-claw",x:5,y:3,facing:"S",maxHp:102,maxPa:2,maxPm:4,spd:10,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e7",name:"Matriarca Rainha",lvl:6,team:"enemy",role:"BOSS \u2022 Soberana",emblem:"\u{1F451}",emblemBg:"#7f1d1d",sprite:"harpy-queen",x:3,y:2,facing:"S",maxHp:196,maxPa:3,maxPm:4,spd:9,jump:2,flying:!0,isBoss:!0,skills:["rajada_real","raio_borrasca","garras"]}]}];var oa=["str","agi","vit","int","dex","luk"],nr={str:{key:"str",label:"For\xE7a",short:"FOR",desc:"+2 ATK Melee, +1 HP, +1% Colis\xE3o por ponto"},agi:{key:"agi",label:"Agilidade",short:"AGI",desc:"+1.5% Esquiva por ponto, +1 Vel a cada 3 pts"},vit:{key:"vit",label:"Vitalidade",short:"VIT",desc:"+3 HP, +1 DEF por ponto, +1 DEFM a cada 2 pts"},int:{key:"int",label:"Intelig\xEAncia",short:"INT",desc:"+2 MATK, +1 DEFM, +1% Elem e +1% Cura por ponto"},dex:{key:"dex",label:"Destreza",short:"DES",desc:"+2 ATK Dist\xE2ncia, +0.5 ATK/Cr\xEDtico, +Vel a cada 4 pts"},luk:{key:"luk",label:"Sorte",short:"SOR",desc:"+1% Cr\xEDtico, +1% F\xFAria, +0.5% Esquiva, +1 ATK/MATK/Dist a cada 3 pts"}},Od={h1:{str:9,agi:4,vit:8,int:2,dex:3,luk:2},h2:{str:3,agi:8,vit:3,int:3,dex:9,luk:2},h3:{str:2,agi:4,vit:6,int:9,dex:4,luk:3},h4:{str:6,agi:9,vit:3,int:2,dex:6,luk:6},h5:{str:2,agi:4,vit:4,int:10,dex:4,luk:4}},Yn={h1:{maxHp:145,maxPa:3,maxPm:4,spd:13,jump:1},h2:{maxHp:105,maxPa:3,maxPm:4,spd:16,jump:2},h3:{maxHp:100,maxPa:3,maxPm:4,spd:14,jump:1},h4:{maxHp:98,maxPa:3,maxPm:5,spd:17,jump:2},h5:{maxHp:94,maxPa:3,maxPm:4,spd:13,jump:1}};function Lt(o){let e=Od[o];return e?{...e}:{str:5,agi:5,vit:5,int:5,dex:5,luk:5}}function zd(o){let e=Math.max(0,Math.floor(o.str||0)),t=Math.max(0,Math.floor(o.agi||0)),a=Math.max(0,Math.floor(o.vit||0)),n=Math.max(0,Math.floor(o.int||0)),i=Math.max(0,Math.floor(o.dex||0)),r=Math.max(0,Math.floor(o.luk||0));return{maxHp:a*3+e,atk:e*2+Math.floor(i/2)+Math.floor(r/3),matk:n*2+Math.floor(r/3),rangedAtk:i*2+Math.floor(r/3),def:a,mdef:n+Math.floor(a/2),spd:Math.floor(t/3)+Math.floor(i/4),critPct:r+Math.floor(i/2),evasionPct:Math.floor(t*1.5)+Math.floor(r/2),collisionBonusPct:e,elemDmgPct:n,healBonusPct:n,furyGainPct:r}}function Xn(o,e,t=1){o.maxHp+=e.maxHp??0,o.atk+=Math.round((e.atk??0)*t),o.matk+=Math.round((e.matk??0)*t),o.rangedAtk+=Math.round((e.rangedAtk??0)*t),o.def+=e.def??0,o.mdef+=e.mdef??0,o.spd+=e.spd??0,o.jump+=e.jump??0,o.maxPm+=e.maxPm??0,o.critPct+=e.critPct??0,o.evasionPct+=e.evasionPct??0,o.collisionBonusPct+=e.collisionBonusPct??0,o.vsFlyingBonusPct+=e.vsFlyingBonusPct??0,o.elemDmgPct+=e.elemDmgPct??0,o.healBonusPct+=e.healBonusPct??0,o.furyGainPct+=e.furyGainPct??0,o.startShield+=e.startShield??0,o.regenPerTurn+=e.regenPerTurn??0,o.kbBonus+=e.kbBonus??0,o.backstabBonusPct+=e.backstabBonusPct??0,o.highGroundBonusPct+=e.highGroundBonusPct??0,o.collisionDmgRedPct+=e.collisionDmgRedPct??0,o.turn1BonusPm+=e.turn1BonusPm??0}function Ut(o,e,t,a){let n=Yn[o]??{maxHp:110,maxPa:3,maxPm:4,spd:13,jump:1},i=on(o,e.classId),r=Math.max(0,(e.level??1)-1)*10,s={maxHp:(t?.maxHp??n.maxHp)+r+(i?.bonusHp??0),atk:0,matk:0,rangedAtk:0,def:0,mdef:0,spd:(t?.spd??n.spd)+(i?.bonusSpd??0),jump:(t?.jump??n.jump)+(i?.bonusJump??0),maxPm:(t?.maxPm??n.maxPm)+(i?.bonusPm??0),critPct:0,evasionPct:0,collisionBonusPct:0,vsFlyingBonusPct:0,elemDmgPct:0,healBonusPct:0,furyGainPct:0,startShield:0,regenPerTurn:0,kbBonus:0,backstabBonusPct:0,highGroundBonusPct:0,collisionDmgRedPct:0,turn1BonusPm:0},l=e.roStats??Lt(o);Xn(s,zd(l));let d=Pt(e.equipped?.mainHand,a),c=Pt(e.equipped?.offHand,a),p=Pt(e.equipped?.armor,a),m=d?.def.kind==="weapon1h"&&c?.def.kind==="weapon1h";d&&Xn(s,ka(d.def.id,d.rarity),1),c&&Xn(s,ka(c.def.id,c.rarity),m?.5:1),p&&Xn(s,ka(p.def.id,p.rarity),1);let u=(e.equippedCards??[]).slice(0,3);for(let h of u){if(!h)continue;let g=pt[h];g&&Xn(s,g.effects,1)}if(i.id==="druid"){let h=Math.round(s.rangedAtk*.75);s.atk+=h,s.matk+=h}else if(i.id==="monk"){let h=Math.round(s.matk*.75);s.atk+=h}else if(i.id==="thief"||i.id==="assassin"||i.id==="corsair"){let h=Math.round(s.rangedAtk*.5);s.atk+=h}return s.maxHp=Math.max(1,s.maxHp),s.maxPm=Math.max(1,s.maxPm),s.spd=Math.max(1,s.spd),s.jump=Math.max(1,s.jump),s.collisionDmgRedPct=Math.min(80,Math.max(0,s.collisionDmgRedPct)),s}function ir(o,e,t,a,n){let i=Lt(o),r=e.roStats??i,s=Ut(o,e,a,n),l=Ut(o,{...e,roStats:t},a,n),d={};for(let u of Object.keys(s))d[u]=l[u]-s[u];let c=0,p=!0;for(let u of oa){let h=t[u];(!Number.isFinite(h)||Math.floor(h)!==h||h<i[u])&&(p=!1),c+=(h||0)-(r[u]||0)}let m=(e.statPoints??0)-c;return m<0&&(p=!1),{current:s,next:l,deltas:d,pointsCost:c,remainingPoints:m,valid:p}}var Gs="cronicas-de-juno-save-v1",Zn=3,tt=5,rr=5,lr=3,Nd=150,Ln="cliff-of-harpies",Sa={h1:"guardian",h2:"tactical",h3:"support",h4:"aggressive",h5:"tactical"},dr=new Set(["aggressive","tactical","guardian","support"]),Fd={h1:{mainHand:"espada_curta__common__h1",offHand:"broquel_recruta__common__h1",armor:"brigantina_ferro__common__h1"},h2:{mainHand:"arco_caca__common__h2",offHand:null,armor:"gibao_explorador__common__h2"},h3:{mainHand:"cetro_juno__common__h3",offHand:null,armor:"tunica_novica__common__h3"},h4:{mainHand:"adaga_sombra__common__h4",offHand:"adaga_falcao__common__h4_off",armor:"gibao_explorador__common__h4"},h5:{mainHand:"cajado_brasas__common__h5",offHand:null,armor:"tunica_novica__common__h5"}};function cr(){return[{instanceId:"espada_curta__common__h1",defId:"espada_curta",rarity:"common"},{instanceId:"broquel_recruta__common__h1",defId:"broquel_recruta",rarity:"common"},{instanceId:"brigantina_ferro__common__h1",defId:"brigantina_ferro",rarity:"common"},{instanceId:"arco_caca__common__h2",defId:"arco_caca",rarity:"common"},{instanceId:"gibao_explorador__common__h2",defId:"gibao_explorador",rarity:"common"},{instanceId:"cetro_juno__common__h3",defId:"cetro_juno",rarity:"common"},{instanceId:"tunica_novica__common__h3",defId:"tunica_novica",rarity:"common"},{instanceId:"adaga_sombra__common__h4",defId:"adaga_sombra",rarity:"common"},{instanceId:"adaga_falcao__common__h4_off",defId:"adaga_falcao",rarity:"common"},{instanceId:"gibao_explorador__common__h4",defId:"gibao_explorador",rarity:"common"},{instanceId:"cajado_brasas__common__h5",defId:"cajado_brasas",rarity:"common"},{instanceId:"tunica_novica__common__h5",defId:"tunica_novica",rarity:"common"},{instanceId:"sabre_vento__uncommon__chest1",defId:"sabre_vento",rarity:"uncommon"},{instanceId:"escudo_calcario__common__chest2",defId:"escudo_calcario",rarity:"common"},{instanceId:"manto_penhasco__uncommon__chest3",defId:"manto_penhasco",rarity:"uncommon"}]}function Hn(o){return 100+Math.max(0,o-1)*40}function Gd(o){let e=ki[o]??{};return Object.entries(e).filter(([,t])=>t>=1).map(([t])=>t).slice(0,tt)}function Da(){let o={};for(let e of Object.keys(ki)){let t=Fd[e]??{mainHand:null,offHand:null,armor:null};o[e]={level:1,xp:0,statPoints:rr,roStats:Lt(e),skillPoints:2,skills:{...ki[e]},equippedSkills:Gd(e),equipped:{...t},equippedCards:[null,null,null],aiRole:Sa[e]??"tactical",classId:vt[e]}}return{version:1,gold:Nd,unlockedStages:[Ln],completedStages:[],bestRanks:{},ownedEquipment:cr(),ownedCards:{card_stone_sentinel:1,card_harpy_wind:1},heroes:o}}function pr(o,e){let t=o.heroes[e];if(!t)return;let a=t.classId??vt[e];t.equipped||(t.equipped={mainHand:null,offHand:null,armor:null});let n=["mainHand","offHand","armor"];for(let r of n){let s=t.equipped[r];if(!s)continue;let l=Pt(s,o.ownedEquipment);(!l||!Kn(a,l.def,r).ok)&&(t.equipped[r]=null)}Pt(t.equipped.mainHand,o.ownedEquipment)?.def.kind==="weapon2h"&&(t.equipped.offHand=null)}function ur(){try{if(typeof localStorage>"u")return Da();let o=localStorage.getItem(Gs);if(!o)return Da();let e=JSON.parse(o);if(!e||e.version!==1||!e.heroes)return Da();let t=Da();if(typeof e.gold=="number"&&Number.isFinite(e.gold)&&(t.gold=Math.max(0,Math.floor(e.gold))),Array.isArray(e.ownedEquipment)){let n=e.ownedEquipment.filter(i=>!!(i&&typeof i.instanceId=="string"&&typeof i.defId=="string"&&wt[i.defId]&&(i.rarity==="common"||i.rarity==="uncommon"||i.rarity==="rare"||i.rarity==="epic")));n.length>0&&(t.ownedEquipment=n.map(i=>({...i})));for(let i of cr())(i.instanceId.endsWith("__h4")||i.instanceId.endsWith("__h4_off")||i.instanceId.endsWith("__h5"))&&!t.ownedEquipment.some(r=>r.instanceId===i.instanceId)&&t.ownedEquipment.push(i)}if(e.ownedCards&&typeof e.ownedCards=="object"){t.ownedCards={};for(let[n,i]of Object.entries(e.ownedCards))pt[n]&&typeof i=="number"&&i>0&&(t.ownedCards[n]=Math.floor(i))}for(let n of Object.keys(t.heroes)){let i=e.heroes[n];if(!i)continue;let r=Lt(n),s={...r};if(i.roStats&&typeof i.roStats=="object")for(let u of oa){let h=i.roStats[u];typeof h=="number"&&Number.isFinite(h)&&(s[u]=Math.max(r[u],Math.floor(h)))}let l={...t.heroes[n].skills};if(i.skills&&typeof i.skills=="object")for(let[u,h]of Object.entries(i.skills))typeof h=="number"&&(l[u]=Math.max(0,Math.min(Zn,Math.floor(h))));let d=Object.entries(l).filter(([u,h])=>h>=1&&we[u]&&!we[u].isUltimate).map(([u])=>u).slice(0,tt),c=Array.isArray(i.equippedSkills)?Array.from(new Set(i.equippedSkills.filter(u=>typeof u=="string"&&!!we[u]&&!we[u].isUltimate&&(l[u]??0)>=1))).slice(0,tt):d,p=i.equipped?{mainHand:typeof i.equipped.mainHand=="string"?i.equipped.mainHand:null,offHand:typeof i.equipped.offHand=="string"?i.equipped.offHand:null,armor:typeof i.equipped.armor=="string"?i.equipped.armor:null}:{...t.heroes[n].equipped},m=Array.isArray(i.equippedCards)?[typeof i.equippedCards[0]=="string"&&pt[i.equippedCards[0]]?i.equippedCards[0]:null,typeof i.equippedCards[1]=="string"&&pt[i.equippedCards[1]]?i.equippedCards[1]:null,typeof i.equippedCards[2]=="string"&&pt[i.equippedCards[2]]?i.equippedCards[2]:null]:[null,null,null];t.heroes[n]={level:Math.max(1,Math.floor(i.level||1)),xp:Math.max(0,Math.floor(i.xp||0)),statPoints:typeof i.statPoints=="number"&&Number.isFinite(i.statPoints)?Math.max(0,Math.floor(i.statPoints)):rr+Math.max(0,Math.floor(i.level||1)-1)*lr,roStats:s,skillPoints:Math.max(0,Math.floor(i.skillPoints||0)),skills:l,equippedSkills:c,equipped:p,equippedCards:m,aiRole:i.aiRole&&dr.has(i.aiRole)?i.aiRole:Sa[n]??"tactical",classId:i.classId&&ct[i.classId]?.heroId===n?i.classId:vt[n]},pr(t,n)}t.completedStages=Array.isArray(e.completedStages)?[...e.completedStages]:[],t.bestRanks=e.bestRanks&&typeof e.bestRanks=="object"?{...e.bestRanks}:{};let a=new Set([Ln]);if(Array.isArray(e.unlockedStages))for(let n of e.unlockedStages)typeof n=="string"&&n.trim()&&a.add(n);for(let n of t.completedStages){a.add(n);let i=Ve.findIndex(r=>r.id===n);i>=0&&i+1<Ve.length&&a.add(Ve[i+1].id)}if(t.unlockedStages=Array.from(a),Array.isArray(e.lastDeployment)){let n=e.lastDeployment.filter(i=>!!(i&&typeof i.heroId=="string"&&t.heroes[i.heroId]&&typeof i.x=="number"&&Number.isFinite(i.x)&&typeof i.y=="number"&&Number.isFinite(i.y)));n.length>0&&(t.lastDeployment=n.map(i=>({heroId:i.heroId,x:Math.floor(i.x),y:Math.floor(i.y),...typeof i.layerId=="string"&&i.layerId?{layerId:i.layerId}:{}})))}return t}catch{return Da()}}function at(o){try{if(typeof localStorage>"u")return;localStorage.setItem(Gs,JSON.stringify(o))}catch{}}function mr(){try{return typeof localStorage>"u"?!1:!!localStorage.getItem(Gs)}catch{return!1}}function hr(o,e){o.lastDeployment=e.map(t=>({heroId:t.heroId,x:t.x,y:t.y,...t.layerId?{layerId:t.layerId}:{}})),at(o)}function fr(){let o=Da();return at(o),o}function gr(o,e,t){let a=o.heroes[e];return!a||!dr.has(t)?!1:(a.aiRole=t,at(o),!0)}function br(o,e,t){let a=o.heroes[e];if(!a)return{ok:!1,reason:"Her\xF3i n\xE3o encontrado."};let n=Lt(e),i=a.roStats??n,r=0;for(let s of oa){let l=t[s];if(!Number.isFinite(l)||Math.floor(l)!==l)return{ok:!1,reason:"Valor de atributo inv\xE1lido."};if(l<n[s])return{ok:!1,reason:`Atributo ${s.toUpperCase()} n\xE3o pode ficar abaixo do valor base (${n[s]}).`};r+=l-i[s]}return r>a.statPoints?{ok:!1,reason:"Pontos de atributo insuficientes."}:(a.roStats={...t},a.statPoints-=r,at(o),{ok:!0})}function xr(o,e){let t=o.heroes[e];if(!t)return!1;let a=Lt(e),n=t.roStats??a,i=0;for(let r of oa)i+=Math.max(0,(n[r]??a[r])-a[r]);return t.roStats={...a},t.statPoints=(t.statPoints??0)+i,at(o),!0}function Jn(o,e){for(let[t,a]of Object.entries(o.heroes))if(a.equipped){for(let n of["mainHand","offHand","armor"])if(a.equipped[n]===e)return{heroId:t,slot:n}}return null}function yr(o,e,t,a){let n=o.heroes[e];if(!n)return{ok:!1,reason:"Her\xF3i n\xE3o encontrado."};let i=o.ownedEquipment?.find(p=>p.instanceId===t);if(!i)return{ok:!1,reason:"Equipamento n\xE3o encontrado no invent\xE1rio."};let r=wt[i.defId];if(!r)return{ok:!1,reason:"Defini\xE7\xE3o de equipamento inv\xE1lida."};let s=n.classId??vt[e],l=r.kind==="armor"?"armor":r.kind==="shield"?"offHand":r.kind==="weapon2h"?"mainHand":a??"mainHand",d=Kn(s,r,a??l);if(!d.ok)return d;n.equipped||(n.equipped={mainHand:null,offHand:null,armor:null});let c=Jn(o,t);return c&&(o.heroes[c.heroId].equipped[c.slot]=null),r.kind==="weapon2h"?(n.equipped.mainHand=t,n.equipped.offHand=null):l==="offHand"?(Pt(n.equipped.mainHand,o.ownedEquipment)?.def.kind==="weapon2h"&&(n.equipped.mainHand=null),n.equipped.offHand=t):n.equipped[l]=t,at(o),{ok:!0}}function vr(o,e,t){let a=o.heroes[e];return a?(a.equipped||(a.equipped={mainHand:null,offHand:null,armor:null}),a.equipped[t]=null,at(o),!0):!1}function ln(o,e,t){let a=0;for(let[n,i]of Object.entries(o.heroes)){let r=i.equippedCards??[];for(let s=0;s<3;s++)t&&t.heroId===n&&t.slotIndex===s||r[s]===e&&a++}return a}function wr(o,e,t,a,n){let i=o.heroes[e];if(!i)return{ok:!1,reason:"Her\xF3i n\xE3o encontrado."};if(t!==0&&t!==1&&t!==2)return{ok:!1,reason:"Slot de carta inv\xE1lido."};if(!pt[a])return{ok:!1,reason:"Carta desconhecida."};i.equippedCards||(i.equippedCards=[null,null,null]);let r=o.ownedCards?.[a]??0;if(r<=0)return{ok:!1,reason:"Carta n\xE3o dispon\xEDvel no invent\xE1rio."};let s=ln(o,a,{heroId:e,slotIndex:t});if(r>=s+1)return i.equippedCards[t]=a,at(o),{ok:!0};if(n?.allowTransfer)for(let[l,d]of Object.entries(o.heroes)){if(l===e||!d.equippedCards)continue;let c=d.equippedCards.indexOf(a);if(c!==-1)return d.equippedCards[c]=null,i.equippedCards[t]=a,at(o),{ok:!0}}return{ok:!1,reason:"Todas as c\xF3pias desta carta j\xE1 est\xE3o equipadas."}}function kr(o,e,t){let a=o.heroes[e];return!a||t!==0&&t!==1&&t!==2?!1:(a.equippedCards||(a.equippedCards=[null,null,null]),a.equippedCards[t]=null,at(o),!0)}function Sr(o,e){let t=o.heroes[e];if(!t)return[];let a=ct[vt[e]??"swordsman"],n=ct[t.classId??vt[e]],i=[],r=s=>{s&&we[s]&&!we[s].isUltimate&&!i.includes(s)&&i.push(s)};a&&(a.skills.forEach(r),r(a.passiveId)),n&&n.id!==a?.id&&(n.skills.forEach(r),r(n.passiveId));for(let[s,l]of Object.entries(t.skills??{}))l>=1&&r(s);return i}function Tr(o,e,t){let a=o.heroes[e];if(!a)return{ok:!1,reason:"Her\xF3i n\xE3o encontrado."};let n=we[t];return!n||n.isUltimate?{ok:!1,reason:"Habilidade inv\xE1lida para loadout."}:(a.skills[t]??0)<1?{ok:!1,reason:"Habilidade ainda n\xE3o aprendida."}:(a.equippedSkills||(a.equippedSkills=[]),a.equippedSkills.includes(t)?{ok:!0}:a.equippedSkills.length>=tt?{ok:!1,reason:`Limite m\xE1ximo de ${tt} habilidades equipadas atingido.`}:(a.equippedSkills.push(t),at(o),{ok:!0}))}function Mr(o,e,t){let a=o.heroes[e];if(!a||!a.equippedSkills)return!1;let n=a.equippedSkills.indexOf(t);return n===-1?!1:(a.equippedSkills.splice(n,1),at(o),!0)}function Er(o,e,t){let a=o.heroes[e];if(!a)return{ok:!1,reason:"Her\xF3i n\xE3o encontrado."};let n=Array.from(new Set(t));if(n.length>tt)return{ok:!1,reason:`M\xE1ximo de ${tt} habilidades permitidas.`};for(let i of n){let r=we[i];if(!r||r.isUltimate)return{ok:!1,reason:`Habilidade inv\xE1lida: ${i}`};if((a.skills[i]??0)<1)return{ok:!1,reason:`Habilidade n\xE3o desbloqueada: ${r.name}`}}return a.equippedSkills=n,at(o),{ok:!0}}function Cr(o,e,t){let a=o.heroes[e];if(!a||a.skillPoints<=0)return!1;let n=a.skills[t]??0;return n>=Zn?!1:(a.skills[t]=n+1,a.skillPoints--,a.equippedSkills||(a.equippedSkills=[]),n===0&&we[t]&&!we[t].isUltimate&&!a.equippedSkills.includes(t)&&a.equippedSkills.length<tt&&a.equippedSkills.push(t),at(o),!0)}function Pr(o,e){let t=o.heroes[e];if(!t)return!1;let a=ct[t.classId??vt[e]];return!a||a.tier>=2?!1:t.level>=6}function Ir(o,e,t){let a=o.heroes[e],n=ct[t];if(!a||!n||n.heroId!==e||n.tier!==2||a.level<6)return!1;let r=ct[a.classId??vt[e]]?.tier===1,s=!n.skills.some(d=>(a.skills[d]??0)>=1)&&(a.skills[n.passiveId]??0)===0;a.classId=t;let l=[];n.skills.forEach((d,c)=>{(a.skills[d]??0)===0&&c<2&&(a.skills[d]=1,l.push(d))}),(a.skills[n.passiveId]??0)===0&&(a.skills[n.passiveId]=1,l.unshift(n.passiveId)),r&&s&&(a.skillPoints+=1),a.equippedSkills||(a.equippedSkills=[]);for(let d of l){if(a.equippedSkills.length>=tt)break;a.equippedSkills.includes(d)||a.equippedSkills.push(d)}return pr(o,e),at(o),!0}function jr(o,e,t){if(t&&t.nodes.length>0){let a=t.nodes.find(n=>n.stageId===e);if(a)return!!(a.isStart||o.completedStages.includes(e)||Array.isArray(o.unlockedStages)&&o.unlockedStages.includes(e)||t.nodes.some(i=>i.nextIds.includes(e)&&o.completedStages.includes(i.stageId)))}return!!(e===Ln||Array.isArray(o.unlockedStages)&&o.unlockedStages.includes(e)||o.completedStages.includes(e))}function Rr(o,e,t=Ve,a){if(Array.isArray(o.unlockedStages)||(o.unlockedStages=[Ln]),o.unlockedStages.includes(Ln)||o.unlockedStages.push(Ln),o.completedStages.includes(e)||o.completedStages.push(e),o.unlockedStages.includes(e)||o.unlockedStages.push(e),a&&a.nodes.length>0){let i=a.nodes.find(r=>r.stageId===e);if(i){let r=null;for(let s of i.nextIds)r||(r=s),o.unlockedStages.includes(s)||o.unlockedStages.push(s);return r}}let n=t.findIndex(i=>i.id===e);if(n>=0&&n+1<t.length){let i=t[n+1].id;return o.unlockedStages.includes(i)||o.unlockedStages.push(i),i}return null}var sr={B:1,A:2,S:3};function Br(o,e,t){o.bestRanks||(o.bestRanks={});let a=o.bestRanks[e];(!a||sr[t]>sr[a])&&(o.bestRanks[e]=t,at(o))}function Ar(o,e){let t=0;for(o.xp+=Math.max(0,Math.round(e));o.xp>=Hn(o.level);)o.xp-=Hn(o.level),o.level++,o.skillPoints++,o.statPoints=(o.statPoints??0)+lr,t++;return{levelsGained:t,newLevel:o.level}}function Bi(o){let e=o.units.filter(m=>m.team==="hero"),t=Math.max(1,e.length),a=e.filter(m=>m.alive&&!m.falling).length,n=t-a,i=Math.max(1,o.stage.turnLimit),r=i-o.turnNumber,s=100;if(r>=0?s+=Math.min(36,r*6):s+=Math.max(-70,r*14),n===0?s+=25:s-=n*18,s+=o.fallKills*22,s+=o.barrelExplosions*14,s+=o.backstabsCount*10,s+=o.ultimatesUsed*16,s+=Math.min(28,Math.floor(o.collisionDamageTotal/14)*7),o.winner==="enemy"){let m=Math.max(0,Math.round(s-60)),u=Lr(o,a,t,n,i,!0);return{rank:"B",score:m,label:"Reagrupar e Avan\xE7ar",highlights:u}}let l=Math.max(0,Math.round(s)),d,c;l>=165?(d="S",c=l>=200?"Lenda de Juno":"Mestre de Juno"):l>=110?(d="A",c="Estrategista Celeste"):(d="B",c=l>=70?"Vit\xF3ria Honrosa":"Triunfo Resiliente");let p=Lr(o,a,t,n,i,!1);return{rank:d,score:l,label:c,highlights:p}}function Lr(o,e,t,a,n,i){let r=[];o.fallKills>0&&r.push({text:o.fallKills>1?`Ring-Out x${o.fallKills}`:"Ring-Out",priority:100+o.fallKills*5}),!i&&a===0&&e>0&&r.push({text:"Sem Baixas",priority:95}),o.ultimatesUsed>0&&r.push({text:o.ultimatesUsed>1?`F\xFAria de Juno x${o.ultimatesUsed}`:"F\xFAria de Juno",priority:90+o.ultimatesUsed*3}),o.barrelExplosions>0&&r.push({text:o.barrelExplosions>1?`Mestre dos Barris x${o.barrelExplosions}`:"Mestre dos Barris",priority:85+o.barrelExplosions*2}),o.backstabsCount>0&&r.push({text:o.backstabsCount>1?`Emboscada x${o.backstabsCount}`:"Ataque pelas Costas",priority:80+o.backstabsCount*2}),o.collisionDamageTotal>=14&&r.push({text:`Impacto Bruto (${o.collisionDamageTotal})`,priority:75}),!i&&o.turnNumber<=Math.ceil(n*.6)?r.push({text:"Ritmo Rel\xE2mpago",priority:72}):!i&&o.turnNumber<=n&&r.push({text:"No Limite Certo",priority:45}),r.sort((l,d)=>d.priority-l.priority);let s=r.slice(0,3).map(l=>l.text);return s.length<2&&(s.includes(`Turnos: ${o.turnNumber}/${n}`)||s.push(`Turnos: ${o.turnNumber}/${n}`)),s.length<2&&s.push(i?"Esp\xEDrito Indom\xE1vel":`${e}/${t} Her\xF3is de P\xE9`),s}var Hr={"harpy-wind":{goldMin:14,goldMax:22,equipChance:.3,equipPool:[{defId:"sabre_vento",rarityWeights:[{rarity:"common",weight:65},{rarity:"uncommon",weight:35}]},{defId:"gibao_explorador",rarityWeights:[{rarity:"common",weight:65},{rarity:"uncommon",weight:35}]},{defId:"manto_penhasco",rarityWeights:[{rarity:"common",weight:70},{rarity:"uncommon",weight:30}]}],cardId:"card_harpy_wind",cardChance:.25},"harpy-claw":{goldMin:16,goldMax:26,equipChance:.32,equipPool:[{defId:"adaga_falcao",rarityWeights:[{rarity:"common",weight:60},{rarity:"uncommon",weight:35},{rarity:"rare",weight:5}]},{defId:"punho_bronze",rarityWeights:[{rarity:"common",weight:65},{rarity:"uncommon",weight:35}]},{defId:"escudo_calcario",rarityWeights:[{rarity:"common",weight:65},{rarity:"uncommon",weight:35}]}],cardId:"card_harpy_claw",cardChance:.25},"harpy-storm":{goldMin:24,goldMax:38,equipChance:.45,equipPool:[{defId:"arco_vento",rarityWeights:[{rarity:"uncommon",weight:65},{rarity:"rare",weight:35}]},{defId:"veste_oraculo",rarityWeights:[{rarity:"uncommon",weight:65},{rarity:"rare",weight:35}]},{defId:"clava_sol",rarityWeights:[{rarity:"uncommon",weight:65},{rarity:"rare",weight:35}]}],cardId:"card_harpy_storm",cardChance:.3},"harpy-queen":{goldMin:50,goldMax:75,equipChance:.85,equipPool:[{defId:"lanca_aurora",rarityWeights:[{rarity:"uncommon",weight:40},{rarity:"rare",weight:45},{rarity:"epic",weight:15}]},{defId:"cajado_ancestral",rarityWeights:[{rarity:"uncommon",weight:40},{rarity:"rare",weight:45},{rarity:"epic",weight:15}]},{defId:"egide_solar",rarityWeights:[{rarity:"uncommon",weight:40},{rarity:"rare",weight:45},{rarity:"epic",weight:15}]},{defId:"montante_calcario",rarityWeights:[{rarity:"uncommon",weight:45},{rarity:"rare",weight:40},{rarity:"epic",weight:15}]}],cardId:"card_harpy_queen",cardChance:.45},"stone-golem":{goldMin:28,goldMax:44,equipChance:.55,equipPool:[{defId:"montante_calcario",rarityWeights:[{rarity:"uncommon",weight:60},{rarity:"rare",weight:40}]},{defId:"escudo_calcario",rarityWeights:[{rarity:"uncommon",weight:55},{rarity:"rare",weight:45}]},{defId:"brigantina_ferro",rarityWeights:[{rarity:"uncommon",weight:65},{rarity:"rare",weight:35}]}],cardId:"card_stone_sentinel",cardChance:.35},"cloud-mage":{goldMin:26,goldMax:40,equipChance:.5,equipPool:[{defId:"orbe_alquimico",rarityWeights:[{rarity:"uncommon",weight:60},{rarity:"rare",weight:40}]},{defId:"cajado_brasas",rarityWeights:[{rarity:"uncommon",weight:55},{rarity:"rare",weight:45}]},{defId:"veste_oraculo",rarityWeights:[{rarity:"uncommon",weight:60},{rarity:"rare",weight:40}]}],cardId:"card_harpy_storm",cardChance:.3},"shield-warden":{goldMin:24,goldMax:38,equipChance:.48,equipPool:[{defId:"adaga_sombra",rarityWeights:[{rarity:"uncommon",weight:60},{rarity:"rare",weight:40}]},{defId:"katar_carmesim",rarityWeights:[{rarity:"uncommon",weight:55},{rarity:"rare",weight:45}]},{defId:"cota_alvorada",rarityWeights:[{rarity:"uncommon",weight:65},{rarity:"rare",weight:35}]}],cardId:"card_stone_sentinel",cardChance:.3}},$r={"cliff-of-harpies":{baseGold:60,rankGold:{S:45,A:25,B:10},sentinelCardChance:{S:.65,A:.35,B:0}},"broken-wind-bridge":{baseGold:95,rankGold:{S:60,A:35,B:15},sentinelCardChance:{S:.75,A:.4,B:0}},"shattered-sky-altar":{baseGold:140,rankGold:{S:85,A:45,B:20},sentinelCardChance:{S:.85,A:.5,B:0}}},Dr={baseGold:70,rankGold:{S:45,A:25,B:10},sentinelCardChance:{S:.65,A:.35,B:0}};var qr=1;function $n(){return{gold:0,equipment:[],cards:[]}}function Ai(o){return{gold:o.gold,equipment:o.equipment.map(e=>({...e})),cards:[...o.cards]}}function _r(o,e,t){let a=new Set((t??[]).map(i=>i.instanceId)),n=`${o}__${e}__${qr++}`;for(;a.has(n);)n=`${o}__${e}__${qr++}`;return{instanceId:n,defId:o,rarity:e}}function Vd(o,e){let t=o.reduce((n,i)=>n+Math.max(0,i.weight),0);if(t<=0)return"common";let a=e()*t;for(let n of o)if(a-=Math.max(0,n.weight),a<=0)return n.rarity;return o[o.length-1].rarity}function Or(o,e,t=Math.random,a=[]){let n=Hr[o];if(!n)return $n();let i=Math.max(0,n.goldMax-n.goldMin),r=n.goldMin+Math.floor(t()*(i+1)),s=[];if(n.equipPool.length>0&&t()<n.equipChance){let d=Math.min(n.equipPool.length-1,Math.floor(t()*n.equipPool.length)),c=n.equipPool[d],p=Vd(c.rarityWeights,t),m=[...e?.ownedEquipment??[],...a];s.push(_r(c.defId,p,m))}let l=[];return n.cardId&&t()<n.cardChance&&l.push(n.cardId),{gold:r,equipment:s,cards:l}}function zr(o,e,t=Math.random){let a=$r[o]??Dr,n=a.baseGold+(a.rankGold[e]??0),i=[],r=a.sentinelCardChance[e]??0;return r>0&&t()<r&&i.push("card_stone_sentinel"),{gold:n,equipment:[],cards:i}}function Vs(o,e){o.gold+=Math.max(0,e.gold||0);for(let t of e.equipment)o.equipment.push({...t});for(let t of e.cards)o.cards.push(t);return o}function Nr(o,e){o.gold=(o.gold??0)+Math.max(0,Math.round(e.gold||0)),Array.isArray(o.ownedEquipment)||(o.ownedEquipment=[]),(!o.ownedCards||typeof o.ownedCards!="object")&&(o.ownedCards={});for(let t of e.equipment)o.ownedEquipment.some(a=>a.instanceId===t.instanceId)?o.ownedEquipment.push(_r(t.defId,t.rarity,o.ownedEquipment)):o.ownedEquipment.push({...t});for(let t of e.cards)o.ownedCards[t]=(o.ownedCards[t]??0)+1}function Ud(o,e,t,a){let n=Yn[o]??{maxHp:110,maxPa:3,maxPm:4,spd:13,jump:1},i=ct[vt[o]??"swordsman"];return{id:o,name:i.name,lvl:1,team:"hero",role:i.role,emblem:i.emblem,emblemBg:i.emblemBg,sprite:i.sprite,x:e,y:t,layerId:a,facing:"E",maxHp:n.maxHp,maxPa:n.maxPa,maxPm:n.maxPm,spd:n.spd,jump:n.jump,flying:!1,skills:[...i.skills],passiveId:i.passiveId,ultimateId:i.ultimateId}}function Dn(o,e,t,a){o.layers&&o.layers.length>0&&Be(o);let n=o.spawns;if(Array.isArray(t)&&t.length>0){let s=o.spawns.filter(d=>d.team==="enemy");n=[...t.map(d=>{let c=o.spawns.find(p=>p.id===d.heroId&&p.team==="hero");return c?{...c,x:d.x,y:d.y,layerId:d.layerId}:Ud(d.heroId,d.x,d.y,d.layerId)}),...s]}let i=n.map(s=>{let l=s.team==="hero"?e?.heroes[s.id]:void 0,d=s.team==="hero"&&vt[s.id]?on(s.id,l?.classId):null,c=l?.level??s.lvl,p={},m,u,h,g;if(s.team==="hero"&&l){for(let[H,R]of Object.entries(l.skills))p[H]=R;let P=(Array.isArray(l.equippedSkills)?l.equippedSkills:[]).filter(H=>!!we[H]&&!we[H].isUltimate&&(p[H]??0)>=1).slice(0,tt);if(P.length>0)m=P.filter(H=>!we[H].isPassive),u=P.filter(H=>we[H].isPassive);else{let H=d?d.skills:s.skills,R=H.filter(I=>(p[I]??0)>=1);R.length===0&&H.length>0?(H.slice(0,2).forEach(I=>{p[I]=1}),m=H.slice(0,2)):m=R,u=d?.passiveId&&(p[d.passiveId]??0)>=1?[d.passiveId]:[]}h=u[0],g=d?.ultimateId,g&&!p[g]&&(p[g]=1)}else{for(let P of s.skills)p[P]=1;s.passiveId&&(p[s.passiveId]=1),m=(d?d.skills:s.skills).filter(P=>(p[P]??0)>=1),h=d?d.passiveId:s.passiveId,u=h?[h]:[],g=d?d.ultimateId:s.ultimateId,g&&!p[g]&&(p[g]=1)}let b=Je(o,s.x,s.y,s.layerId)?.layerId||void 0,y=s.team==="hero"&&l?Ut(s.id,l,s,e?.ownedEquipment):null,k=y?y.maxHp:s.maxHp+(d?.bonusHp??0),T=y?y.maxPm:s.maxPm+(d?.bonusPm??0),x=y?y.spd:s.spd+(d?.bonusSpd??0),j=y?y.jump:s.jump+(d?.bonusJump??0);return{id:s.id,name:d?d.name:s.name,lvl:c,xp:l?.xp??0,team:s.team,role:d?d.role:s.role,emblem:d?d.emblem:s.emblem,emblemBg:d?d.emblemBg:s.emblemBg,sprite:d?d.sprite:s.sprite,x:s.x,y:s.y,layerId:b,facing:s.facing,hp:k,maxHp:k,pa:s.maxPa,maxPa:s.maxPa,pm:T,maxPm:T,spd:x,jump:j,flying:s.flying,isBoss:s.isBoss,aiRole:s.team==="hero"?l?.aiRole??Sa[s.id]??"tactical":void 0,skills:m,equippedPassives:u,passiveId:h,ultimateId:g,classId:d?.id,druidForm:d?.id==="druid"?"human":void 0,baseSkills:d?.id==="druid"?[...m]:void 0,skillLevels:p,atk:y?.atk??s.atk??0,matk:y?.matk??s.matk??0,rangedAtk:y?.rangedAtk??s.rangedAtk??0,def:y?.def??s.def??0,mdef:y?.mdef??s.mdef??0,critPct:y?.critPct??0,evasionPct:y?.evasionPct??0,collisionBonusPct:y?.collisionBonusPct??0,vsFlyingBonusPct:y?.vsFlyingBonusPct??0,elemDmgPct:y?.elemDmgPct??0,healBonusPct:y?.healBonusPct??0,furyGainPct:y?.furyGainPct??0,startShield:y?.startShield??0,regenPerTurn:y?.regenPerTurn??0,kbBonus:y?.kbBonus??0,kbResist:s.kbResist??0,backstabBonusPct:y?.backstabBonusPct??0,highGroundBonusPct:y?.highGroundBonusPct??0,collisionDmgRedPct:y?.collisionDmgRedPct??0,turn1BonusPm:y?.turn1BonusPm??0,alive:!0,falling:!1,statuses:{burn:0,vulnerable:0,shield:0,bonusPm:0}}}),r=i.slice().sort((s,l)=>l.spd-s.spd||(s.team==="hero"?-1:1)).map(s=>s.id);return{stage:o,gridSize:o.gridSize,elevMap:o.elevMap.map(s=>s.slice()),props:{...o.props},units:i,turnOrder:r,activeIdx:0,turnNumber:1,fallKills:0,collisionDamageTotal:0,barrelExplosions:0,fury:35,ultimatesUsed:0,backstabsCount:0,xpEarnedThisBattle:{},levelsGainedThisBattle:{},undoStack:[],pendingLoot:$n(),lastBattleLoot:void 0,lootApplied:!1,campaignGraph:a,ended:!1,winner:null}}function ra(o,e,t,a,n){if(e<=0||o.ended)return;let i=n?.furyGainPct??0,r=i>0?Math.round(e*(1+i/100)):Math.round(e),s=o.fury;o.fury=Math.min(100,s+r);let l=o.fury-s;l>0&&t.push({type:"fury",amount:l,total:o.fury,ready:s<100&&o.fury>=100,reason:a})}function ea(o,e,t,a,n){if(!(!e||e.team!=="hero"||t<=0))if(o.xpEarnedThisBattle[e.id]=(o.xpEarnedThisBattle[e.id]??0)+t,n?.heroes[e.id]){let i=n.heroes[e.id],r=Ar(i,t);e.lvl=r.newLevel,e.xp=i.xp,r.levelsGained>0&&(e.maxHp+=r.levelsGained*10,e.hp=Math.min(e.maxHp,e.hp+r.levelsGained*10),o.levelsGainedThisBattle[e.id]=(o.levelsGainedThisBattle[e.id]??0)+r.levelsGained),at(n),a.push({type:"xp",unitId:e.id,amount:t,newLevel:e.lvl,leveledUp:r.levelsGained>0,at:{x:e.x,y:e.y,layerId:e.layerId}})}else a.push({type:"xp",unitId:e.id,amount:t,newLevel:e.lvl,leveledUp:!1,at:{x:e.x,y:e.y,layerId:e.layerId}})}function Fr(o,e,t,a,n,i){if(e.team!=="enemy")return;let r=Or(e.sprite,n,Math.random,o.pendingLoot.equipment);Vs(o.pendingLoot,r),t&&t.team==="hero"&&ea(o,t,i,a,n)}function qa(o,e,t,a,n,i,r,s){if(!e.alive||e.falling)return!1;let l=Math.max(0,Math.round(t)),d=0;return e.statuses.shield>0&&(d=Math.min(e.statuses.shield,l),e.statuses.shield-=d,l-=d),e.hp=Math.max(0,e.hp-l),n.push({type:"damage",unitId:e.id,amount:l,absorbed:d,at:{x:e.x,y:e.y,layerId:e.layerId},color:a,tag:i}),l>0&&e.team==="hero"&&ra(o,7,n,"dano",e),e.hp<=0?(e.alive=!1,n.push({type:"death",unitId:e.id,at:{x:e.x,y:e.y,layerId:e.layerId},ringout:!1}),Fr(o,e,r,n,s,e.isBoss?68:42),!0):!1}function Hi(o,e,t){if(o.ended)return o.winner;let a=o.units.some(i=>i.team==="hero"&&i.alive&&!i.falling);if(!o.units.some(i=>i.team==="enemy"&&i.alive&&!i.falling)){o.ended=!0,o.winner="hero";let i=Bi(o),r=zr(o.stage.id,i.rank);Vs(o.pendingLoot,r),o.lastBattleLoot=Ai(o.pendingLoot),t&&(Rr(t,o.stage.id,void 0,o.campaignGraph),Br(t,o.stage.id,i.rank),Nr(t,o.pendingLoot),o.lootApplied=!0);for(let s of o.units.filter(l=>l.team==="hero"))ea(o,s,90,e,t);return t&&at(t),e.push({type:"end",winner:"hero"}),"hero"}return a?null:(o.ended=!0,o.winner="enemy",o.lastBattleLoot=$n(),o.lootApplied=!1,e.push({type:"end",winner:"enemy"}),"enemy")}function Us(o,e){let t=[];if(Hi(o,t,e))return t;for(let r=0;r<o.turnOrder.length;r++){let s=an(o);if(s&&s.alive&&!s.falling)break;o.activeIdx=(o.activeIdx+1)%o.turnOrder.length,o.activeIdx===0&&o.turnNumber++}let a=an(o);if(!a||!a.alive)return t;if(a.pa=a.maxPa,a.pm=a.maxPm+a.statuses.bonusPm,a.statuses.bonusPm=0,a.statuses.shield=0,o.undoStack=[],t.push({type:"turn-start",unitId:a.id,turnNumber:o.turnNumber}),o.turnNumber===1&&((a.startShield??0)>0&&(a.statuses.shield+=a.startShield,t.push({type:"shield",unitId:a.id,amount:a.startShield,at:{x:a.x,y:a.y,layerId:a.layerId}})),(a.turn1BonusPm??0)>0&&(a.pm+=a.turn1BonusPm,t.push({type:"status",unitId:a.id,status:"pm",label:`+${a.turn1BonusPm} PM`,at:{x:a.x,y:a.y,layerId:a.layerId}}))),(a.regenPerTurn??0)>0&&a.hp<a.maxHp){let r=Math.min(a.regenPerTurn,a.maxHp-a.hp);a.hp+=r,t.push({type:"heal",unitId:a.id,amount:r,at:{x:a.x,y:a.y,layerId:a.layerId}})}for(let{def:r,spec:s}of $a(a)){let l=!1,d="";if(s.turnStartShield&&(a.statuses.shield+=s.turnStartShield,t.push({type:"shield",unitId:a.id,amount:s.turnStartShield,at:{x:a.x,y:a.y,layerId:a.layerId}}),l=!0,d=`+${s.turnStartShield} Esc`),r.selfCastOnly){if(s.auraHeal&&a.hp<a.maxHp){let c=Math.min(s.auraHeal,a.maxHp-a.hp);a.hp+=c,t.push({type:"heal",unitId:a.id,amount:c,at:{x:a.x,y:a.y,layerId:a.layerId}}),l=!0,d=d||"Regenera\xE7\xE3o"}l&&t.push({type:"passive-trigger",unitId:a.id,name:r.name,label:d||"Regenera\xE7\xE3o",at:{x:a.x,y:a.y,layerId:a.layerId}});continue}if(s.auraHeal||s.auraShield){let c=!1;for(let p of o.units)if(!(!p.alive||p.falling||p.team!==a.team)&&et(a.x,a.y,p.x,p.y)<=2){if(s.auraHeal&&p.hp<p.maxHp){let m=Math.min(s.auraHeal,p.maxHp-p.hp);p.hp+=m,t.push({type:"heal",unitId:p.id,amount:m,at:{x:p.x,y:p.y,layerId:p.layerId}}),c=!0}s.auraShield&&(p.statuses.shield+=s.auraShield,t.push({type:"shield",unitId:p.id,amount:s.auraShield,at:{x:p.x,y:p.y,layerId:p.layerId}}),c=!0)}c&&(l=!0,d=d||"B\xEAn\xE7\xE3o")}l&&t.push({type:"passive-trigger",unitId:a.id,name:r.name,label:d,at:{x:a.x,y:a.y,layerId:a.layerId}})}if(a.statuses.burn>0&&(a.statuses.burn--,qa(o,a,8,"#fb923c",t,"QUEIMADURA",null,e),Hi(o,t,e)))return t;a.statuses.vulnerable>0&&a.statuses.vulnerable--;let n=bt(o,a);if((Ye(o,a.x,a.y,a.layerId)==="shrine"||nn(o,{x:a.x,y:a.y}).some(r=>{let s=Ct(o,r.x,r.y,n?.elev??0,a.layerId);return s?Ye(o,s.x,s.y,s.layerId||void 0)==="shrine":!1}))&&a.alive&&a.hp<a.maxHp){let r=Math.min(12,a.maxHp-a.hp);a.hp+=r,t.push({type:"heal",unitId:a.id,amount:r,at:{x:a.x,y:a.y,layerId:a.layerId}})}return t}function Gr(o,e){return o.ended?[]:(o.undoStack=[],o.activeIdx=(o.activeIdx+1)%o.turnOrder.length,o.activeIdx===0&&o.turnNumber++,Us(o,e))}function Vr(o,e){let t=[],a=an(o);if(!a||!a.alive||o.ended)return t;let n=Bn(o,a).find(r=>r.x===e.x&&r.y===e.y&&(!e.layerId||r.layerId===e.layerId));if(!n)return t;o.undoStack.push({x:a.x,y:a.y,layerId:a.layerId,pm:a.pm,facing:a.facing});let i=n.path[n.path.length-2]??{x:a.x,y:a.y};return a.facing=Os(e.x-i.x,e.y-i.y,a.facing),a.x=n.x,a.y=n.y,a.layerId=n.layerId,a.pm=Math.max(0,a.pm-n.cost),t.push({type:"move",unitId:a.id,path:n.path,facing:a.facing}),t}function Ur(o){let e=[],t=an(o);if(!t||!t.alive||o.ended)return e;let a=o.undoStack.pop();return a&&(t.x=a.x,t.y=a.y,t.layerId=a.layerId,t.pm=a.pm,t.facing=a.facing,e.push({type:"undo",unitId:t.id,to:{x:t.x,y:t.y,layerId:t.layerId},facing:t.facing})),e}function Ws(o,e,t,a,n,i,r){let s=At(o.props,o.stage,e.x,e.y,e.layerId);if(!s||s.prop!=="barrel-explosive"||n.has(s.key))return;n.add(s.key);let l=dt(o,e.x,e.y,e.layerId),d={x:e.x,y:e.y,layerId:(l?.layerId??e.layerId)||void 0};delete o.props[s.key],o.barrelExplosions++,t.push({type:"barrel-explode",at:{...d}}),t.push({type:"prop-destroy",at:{...d},prop:"barrel-explosive"}),a==="hero"&&ra(o,15,t,"barril",i),i&&a==="hero"&&ea(o,i,18,t,r);let c=[d];for(let m of nn(o,d)){let u=Ct(o,m.x,m.y,l?.elev??0,d.layerId);u&&c.push({x:u.x,y:u.y,layerId:u.layerId||void 0})}let p=[];for(let m of c){let u=At(o.props,o.stage,m.x,m.y,m.layerId);if(u?.prop==="barrel-explosive"&&!n.has(u.key)){Ws(o,m,t,a,n,i,r);continue}u&&Jo.has(u.prop)&&(delete o.props[u.key],t.push({type:"prop-destroy",at:{...m},prop:u.prop}));let h=$e(o,m.x,m.y,m.layerId);h&&(qa(o,h,28,"#fb923c",t,"EXPLOS\xC3O",i,r),h.alive&&(h.statuses.burn=Math.max(h.statuses.burn,2),t.push({type:"status",unitId:h.id,status:"burn",label:"QUEIMANDO",at:{x:h.x,y:h.y,layerId:h.layerId}}),p.push(h)))}for(let m of p)!m.alive||m.falling||m.x===d.x&&m.y===d.y&&(!d.layerId||m.layerId===d.layerId)||Li(o,d,m,1,t,a,n,i,r)}function Li(o,e,t,a,n,i,r=new Set,s,l,d=!1){if(!t.alive||t.falling)return!1;let c=Gt(o,e,t,a,s,d),p=Ft(e.x,e.y,t.x,t.y),m=d?{x:-p.x,y:-p.y}:p;if(c.outcome==="ringout")return t.x=c.to.x,t.y=c.to.y,t.hp=0,t.falling=!0,t.alive=!1,o.fallKills++,n.push({type:"ringout",unitId:t.id,at:{...c.to}}),n.push({type:"death",unitId:t.id,at:{...c.to},ringout:!0}),i==="hero"&&t.team==="enemy"&&ra(o,28,n,"ringout",s),Fr(o,t,s,n,l,t.isBoss?90:65),!0;if(c.outcome==="barrel-boom"){let h=m,g=c.to.x-h.x,f=c.to.y-h.y,b=Ct(o,g,f,c.destElev>=0?c.destElev:0,t.layerId);return(g!==t.x||f!==t.y)&&b&&(t.x=g,t.y=f,t.layerId=b.layerId||void 0),Ws(o,c.to,n,i,r,s,l),t.alive&&(qa(o,t,c.collisionDmg,"#fde047",n,"COLIS\xC3O",s,l),o.collisionDamageTotal+=c.collisionDmg),!1}if(c.outcome==="collision-unit"){let h=m,g=c.to.x-h.x,f=c.to.y-h.y,b=Ct(o,g,f,c.destElev>=0?c.destElev:0,t.layerId),y=b?.layerId||void 0;if((g!==t.x||f!==t.y)&&b&&!$e(o,g,f,y)){let T={x:t.x,y:t.y,layerId:t.layerId};t.x=g,t.y=f,t.layerId=y,n.push({type:"push",unitId:t.id,from:T,to:{x:g,y:f,layerId:y},kind:"slide"})}let k=c.blockerId?Ii(o,c.blockerId):null;return n.push({type:"collision",unitId:t.id,blockerId:c.blockerId,amount:c.collisionDmg,at:{...c.to}}),qa(o,t,c.collisionDmg,"#fde047",n,"COLIS\xC3O",s,l),o.collisionDamageTotal+=c.collisionDmg,k&&k.alive&&(qa(o,k,c.collisionDmg,"#fde047",n,"COLIS\xC3O",s,l),o.collisionDamageTotal+=c.collisionDmg),s&&i==="hero"&&(ra(o,12,n,"colisao",s),ea(o,s,12,n,l)),!1}if(c.outcome==="collision-prop"){let h=m,g=c.to.x-h.x,f=c.to.y-h.y,b=Ct(o,g,f,c.destElev>=0?c.destElev:0,t.layerId),y=b?.layerId||void 0;if((g!==t.x||f!==t.y)&&b&&!$e(o,g,f,y)){let k={x:t.x,y:t.y,layerId:t.layerId};t.x=g,t.y=f,t.layerId=y,n.push({type:"push",unitId:t.id,from:k,to:{x:g,y:f,layerId:y},kind:"slide"})}if(n.push({type:"collision",unitId:t.id,amount:c.collisionDmg,at:{...c.to}}),qa(o,t,c.collisionDmg,"#fde047",n,"COLIS\xC3O",s,l),o.collisionDamageTotal+=c.collisionDmg,c.propType==="crate"||c.propType==="barrel"){let k=At(o.props,o.stage,c.to.x,c.to.y,c.to.layerId);k&&(delete o.props[k.key],n.push({type:"prop-destroy",at:{...c.to},prop:c.propType}))}return s&&i==="hero"&&(ra(o,12,n,"colisao",s),ea(o,s,12,n,l)),!1}let u={x:t.x,y:t.y,layerId:t.layerId};return t.x=c.to.x,t.y=c.to.y,t.layerId=c.to.layerId,c.outcome==="fall-drop"?(n.push({type:"push",unitId:t.id,from:u,to:{...c.to},kind:"drop"}),qa(o,t,c.fallDmg,"#fb923c",n,"QUEDA",s,l),s&&i==="hero"&&(ra(o,12,n,"queda",s),ea(o,s,12,n,l)),!1):(n.push({type:"push",unitId:t.id,from:u,to:{...c.to},kind:"slide"}),!1)}function Wr(o,e,t,a,n,i){let r=i?.rng??Math.random,s=[];if(o.ended||!e.alive||e.falling)return s;let d=wa(o,e,t).find(I=>I.x===a.x&&I.y===a.y&&(!a.layerId||I.layerId===a.layerId));if(!d)return s;let c=!!t.isUltimate;if(c){if(o.fury<100)return s;o.fury=0,o.ultimatesUsed++,s.push({type:"fury",amount:-100,total:0,ready:!1,reason:"ultimate"}),s.push({type:"ultimate",casterId:e.id,skillId:t.id,name:t.name,color:t.color})}else{if(e.pa<t.pa)return s;e.pa-=t.pa}let p={x:d.x,y:d.y,layerId:d.layerId},m=bt(o,e);if(o.undoStack=[],t.selfCastOnly||(e.facing=Os(p.x-e.x,p.y-e.y,e.facing)),s.push({type:"attack",casterId:e.id,skillId:t.id,targetCoord:{...p},color:t.color}),t.kind==="transform"&&t.transformsTo){let I=t.transformsTo;e.baseSkills||(e.baseSkills=[...e.skills]);let B=Math.max(1,t.level||1);if(e.druidForm=I,I==="wolf"?(e.sprite="druid-wolf",e.skills=["mordida_voraz","bote_lobo","forma_urso","forma_humana"],e.skillLevels.mordida_voraz=Math.max(e.skillLevels.mordida_voraz??0,B),e.skillLevels.bote_lobo=Math.max(e.skillLevels.bote_lobo??0,B),e.skillLevels.forma_humana=Math.max(e.skillLevels.forma_humana??0,B),(e.skillLevels.forma_urso??0)===0&&(e.skillLevels.forma_urso=1)):I==="bear"?(e.sprite="druid-bear",e.skills=["patada_sismica","rugido_protetor","forma_lobo","forma_humana"],e.skillLevels.patada_sismica=Math.max(e.skillLevels.patada_sismica??0,B),e.skillLevels.rugido_protetor=Math.max(e.skillLevels.rugido_protetor??0,B),e.skillLevels.forma_humana=Math.max(e.skillLevels.forma_humana??0,B),(e.skillLevels.forma_lobo??0)===0&&(e.skillLevels.forma_lobo=1)):(e.sprite="druid",e.skills=e.baseSkills.length>0?[...e.baseSkills]:["forma_lobo","forma_urso","espinhos_juno","vigor_selvagem"]),s.push({type:"transform",unitId:e.id,form:I,sprite:e.sprite,at:{x:e.x,y:e.y,layerId:e.layerId}}),t.heal){let q=ji(e,t.heal),$=Math.min(q,e.maxHp-e.hp);e.hp=Math.min(e.maxHp,e.hp+q),s.push({type:"heal",unitId:e.id,amount:$||q,at:{x:e.x,y:e.y,layerId:e.layerId}})}return t.cleanseBurn&&e.statuses.burn>0&&(e.statuses.burn=0,s.push({type:"status",unitId:e.id,status:"cleanse",label:"PURIFICADO",at:{x:e.x,y:e.y,layerId:e.layerId}})),t.shield&&(e.statuses.shield+=t.shield,s.push({type:"shield",unitId:e.id,amount:t.shield,at:{x:e.x,y:e.y,layerId:e.layerId}})),t.grantPm&&(e.pm+=t.grantPm,s.push({type:"status",unitId:e.id,status:"pm",label:`+${t.grantPm} PM`,at:{x:e.x,y:e.y,layerId:e.layerId}})),e.team==="hero"&&ra(o,5,s,"metamorfose",e),ea(o,e,12,s,n),s}if(t.kind==="summon"&&t.summonProp){let I=ke(p.x,p.y,p.layerId);return o.props[I]=t.summonProp,s.push({type:"status",unitId:e.id,status:"pm",label:t.summonProp==="barrel-explosive"?"BARRIL!":"ROCHA!",at:{...p}}),e.team==="hero"&&ra(o,5,s,"alquimia",e),ea(o,e,14,s,n),s}if(t.kind==="leap"){let I=[{x:e.x,y:e.y,layerId:e.layerId},{...p}];return e.x=p.x,e.y=p.y,e.layerId=p.layerId,s.push({type:"move",unitId:e.id,path:I,facing:e.facing}),t.shield&&(e.statuses.shield+=t.shield,s.push({type:"shield",unitId:e.id,amount:t.shield,at:{x:e.x,y:e.y,layerId:e.layerId}})),t.grantPm&&(e.pm+=t.grantPm,s.push({type:"status",unitId:e.id,status:"pm",label:`+${t.grantPm} PM`,at:{x:e.x,y:e.y,layerId:e.layerId}})),ea(o,e,12,s,n),s}let u={x:e.x,y:e.y,layerId:m?.layerId||void 0};if(t.kind==="dash"){let I=Ft(e.x,e.y,p.x,p.y),B=p.x-I.x,q=p.y-I.y;if(B!==e.x||q!==e.y){let z=Ct(o,B,q,m?.elev??0,e.layerId)?.layerId||void 0,Z=[{x:e.x,y:e.y,layerId:e.layerId},{x:B,y:q,layerId:z}];e.x=B,e.y=q,e.layerId=z,s.push({type:"move",unitId:e.id,path:Z,facing:e.facing})}u={x:e.x,y:e.y,layerId:e.layerId}}let h=Wn(o,t,p);if(t.kind==="heal"||t.kind==="buff"){let I=!1,B=t.heal?ji(e,t.heal):0;for(let $ of h){let z=$e(o,$.x,$.y,$.layerId);if(!(!z||z.team!==e.team)){if(I=!0,B>0){let Z=Math.min(B,z.maxHp-z.hp);z.hp=Math.min(z.maxHp,z.hp+B),s.push({type:"heal",unitId:z.id,amount:Z||B,at:{x:z.x,y:z.y,layerId:z.layerId}})}t.cleanseBurn&&z.statuses.burn>0&&(z.statuses.burn=0,s.push({type:"status",unitId:z.id,status:"cleanse",label:"PURIFICADO",at:{x:z.x,y:z.y,layerId:z.layerId}})),t.shield&&(z.statuses.shield+=t.shield,s.push({type:"shield",unitId:z.id,amount:t.shield,at:{x:z.x,y:z.y,layerId:z.layerId}})),t.grantPm&&(z.pm+=t.grantPm,s.push({type:"status",unitId:z.id,status:"pm",label:`+${t.grantPm} PM`,at:{x:z.x,y:z.y,layerId:z.layerId}}))}}I&&(!c&&e.team==="hero"&&ra(o,6,s,"suporte",e),ea(o,e,c?28:18,s,n));let q=va(e,t);if(q>0&&t.aoe==="global"){let $={x:e.x,y:e.y,layerId:e.layerId},z=o.units.filter(Z=>Z.alive&&!Z.falling&&Z.team!==e.team&&et(e.x,e.y,Z.x,Z.y)<=2);for(let Z of z)!Z.alive||Z.falling||Li(o,$,Z,q,s,e.team,new Set,e,n);Hi(o,s,n)}return s}let g=new Set,f=[],b=!1,y=0;if((t.shield||t.grantPm)&&c)for(let I of h){let B=$e(o,I.x,I.y,I.layerId);B&&B.team===e.team&&(t.shield&&(B.statuses.shield+=t.shield,s.push({type:"shield",unitId:B.id,amount:t.shield,at:{x:B.x,y:B.y,layerId:B.layerId}})),t.grantPm&&B.id===e.id&&(B.pm+=t.grantPm,s.push({type:"status",unitId:B.id,status:"pm",label:`+${t.grantPm} PM`,at:{x:B.x,y:B.y,layerId:B.layerId}})))}let k=new Map,T=$a(e),x=0,j=va(e,t);for(let I of h){let B=$e(o,I.x,I.y,I.layerId);if(B&&B.id!==e.id&&B.team!==e.team){if((B.evasionPct??0)>0&&r()*100<B.evasionPct){s.push({type:"damage",unitId:B.id,amount:0,absorbed:0,at:{x:B.x,y:B.y,layerId:B.layerId},color:"#94a3b8",tag:"ESQUIVA!"});continue}b=!0;let q=sn(o,e,B,t,u),$=[],z=q.dmg;if((e.critPct??0)>0&&r()*100<e.critPct&&(z=Math.round(z*1.5),$.push("CR\xCDTICO!")),q.elevModPct>0){$.push("ALTURA\u2191"),y+=5;for(let{id:Z,def:le,spec:se}of T)se.extraElevPct&&k.set(Z,{name:le.name,label:"Vantagem!"})}if(q.facingTag==="backstab"){$.push("COSTAS!"),y+=10,o.backstabsCount++,x++;for(let{id:Z,def:le,spec:se}of T)se.extraBackstabPct&&k.set(Z,{name:le.name,label:"Golpe Letal!"})}else q.facingTag==="flank"&&($.push("FLANCO"),y+=4);if(q.lightBonus&&$.push("LUZ\u2605"),e.druidForm==="wolf"||e.druidForm==="bear")for(let{id:Z,def:le,spec:se}of T)se.beastBonusDmgPct&&k.set(Z,{name:le.name,label:"F\xFAria Bestial!"});qa(o,B,z,t.color,s,$.join(" "),e,n),B.alive&&t.appliesVulnerable&&(B.statuses.vulnerable=Math.max(B.statuses.vulnerable,t.appliesVulnerable),s.push({type:"status",unitId:B.id,status:"vulnerable",label:"VULNER\xC1VEL",at:{x:B.x,y:B.y,layerId:B.layerId}})),B.alive&&t.appliesBurn&&(B.statuses.burn=Math.max(B.statuses.burn,t.appliesBurn),s.push({type:"status",unitId:B.id,status:"burn",label:"QUEIMANDO",at:{x:B.x,y:B.y,layerId:B.layerId}})),B.alive&&(j>0||t.pull&&t.pull>0)&&f.push(B)}}b&&(t.grantPm&&(e.pm+=t.grantPm,s.push({type:"status",unitId:e.id,status:"pm",label:`+${t.grantPm} PM`,at:{x:e.x,y:e.y,layerId:e.layerId}})),!c&&e.team==="hero"&&ra(o,9+Math.min(18,y),s,"golpe",e),ea(o,e,c?32:18,s,n));for(let I of h){let B=At(o.props,o.stage,I.x,I.y,I.layerId);B&&(B.prop==="barrel-explosive"?Ws(o,I,s,e.team,g,e,n):(B.prop==="crate"||B.prop==="barrel")&&(delete o.props[B.key],s.push({type:"prop-destroy",at:{...I},prop:B.prop})))}for(let{name:I,label:B}of k.values())s.push({type:"passive-trigger",unitId:e.id,name:I,label:B,at:{x:e.x,y:e.y,layerId:e.layerId}});for(let I of f)!I.alive||I.falling||(j>0?Li(o,u,I,j,s,e.team,g,e,n,!1):t.pull&&t.pull>0&&Li(o,u,I,t.pull,s,e.team,g,e,n,!0));let M=s.filter(I=>I.type==="ringout").length,P=s.filter(I=>I.type==="barrel-explode").length,H=s.filter(I=>I.type==="collision").length,R={x:p.x,y:p.y,layerId:p.layerId};return M>=2?s.push({type:"combo",label:"RING-OUT DUPLO!",sub:`${M} inimigos arremessados`,color:"#fb7185",at:R}):P>=2?s.push({type:"combo",label:"REA\xC7\xC3O EM CADEIA!",sub:`${P} barris detonados`,color:"#fb923c",at:R}):H>=2?s.push({type:"combo",label:"COMBO DE COLIS\xC3O!",sub:`${H} impactos seguidos`,color:"#fde047",at:R}):x>=1&&(M>=1||H>=1||P>=1)&&s.push({type:"combo",label:"EMBOSCADA PERFEITA!",sub:"Costas + Rea\xE7\xE3o T\xE1tica",color:"#a78bfa",at:R}),Hi(o,s,n),s}function Kr(o,e){let t=Ii(o,e);t&&(t.falling=!1)}function Xr(o){return o.units.find(e=>e.alive&&!e.falling&&e.team==="enemy"&&e.isBoss)??null}function Yr(o,e=6){let t=[];if(o.turnOrder.length===0)return t;let a=o.activeIdx,n=0;for(;t.length<e&&n<o.turnOrder.length*e;){n++;let i=Ii(o,o.turnOrder[a]);i&&i.alive&&!i.falling&&t.push(i),a=(a+1)%o.turnOrder.length}return t}var Wd={aggressive:{elevWeight:2,distPull:3.8,allyProximity:0,dmgMult:1.55,killBonus:78,backstabBonus:20,highGroundDmgBonus:12,ringoutBonus:190,barrelBonus:42,healThreshold:.35,healMult:.95,healCritBonus:20,buffHpThreshold:.4,buffScore:16,peelKbBonus:0},tactical:{elevWeight:6.5,distPull:2.2,preferRangeBand:[2,4],allyProximity:1,dmgMult:1.2,killBonus:60,backstabBonus:26,highGroundDmgBonus:22,ringoutBonus:185,barrelBonus:44,healThreshold:.72,healMult:1.5,healCritBonus:35,buffHpThreshold:.65,buffScore:26,peelKbBonus:8},guardian:{elevWeight:2.5,distPull:2.8,allyProximity:4.5,dmgMult:1.05,killBonus:50,backstabBonus:12,highGroundDmgBonus:10,ringoutBonus:165,barrelBonus:26,healThreshold:.7,healMult:1.4,healCritBonus:30,buffHpThreshold:.98,buffScore:58,peelKbBonus:22},support:{elevWeight:4.2,distPull:.4,preferRangeBand:[3,5],allyProximity:3.6,dmgMult:.85,killBonus:40,backstabBonus:10,highGroundDmgBonus:10,ringoutBonus:145,barrelBonus:22,healThreshold:.92,healMult:2.35,healCritBonus:72,buffHpThreshold:.95,buffScore:48,peelKbBonus:14}};function Kd(o,e){let t=bt(o,e);return Ye(o,e.x,e.y,e.layerId)==="shrine"?!0:nn(o,{x:e.x,y:e.y}).some(a=>{let n=Ct(o,a.x,a.y,t?.elev??0,e.layerId);return n?Ye(o,n.x,n.y,n.layerId||void 0)==="shrine":!1})}function Zr(o,e,t){if(e.length===0)return{count:0,lethalCount:0};let a=new Set,n=new Set,i=[],r=[...e];for(;r.length>0;){let d=r.shift(),c=At(o.props,o.stage,d.x,d.y,d.layerId);if(!c||c.prop!=="barrel-explosive"||a.has(c.key))continue;a.add(c.key);let p=dt(o,d.x,d.y,d.layerId),m={x:d.x,y:d.y,layerId:(p?.layerId??d.layerId)||void 0},u=[m];for(let h of nn(o,m)){let g=Ct(o,h.x,h.y,p?.elev??0,m.layerId);g&&u.push({x:g.x,y:g.y,layerId:g.layerId||void 0})}for(let h of u){let g=ke(h.x,h.y,h.layerId);n.has(g)||(n.add(g),i.push(h));let f=At(o.props,o.stage,h.x,h.y,h.layerId);f?.prop==="barrel-explosive"&&!a.has(f.key)&&r.push(h)}}let s=0,l=0;for(let d of i){let c=$e(o,d.x,d.y,d.layerId);c&&c.team===t&&(s++,c.hp-c.statuses.shield<=28&&l++)}return{count:s,lethalCount:l}}function Jr(o,e,t){let a=o.units.filter(u=>u.team!==e.team&&u.alive&&!u.falling);if(a.length===0)return{};let n=o.units.filter(u=>u.team===e.team&&u.id!==e.id&&u.alive&&!u.falling),i=e.team==="hero"?e.aiRole??"tactical":"aggressive",r=Wd[i],s=[null,...Bn(o,e).map(u=>({x:u.x,y:u.y,layerId:u.layerId}))],l=e.skills.map(u=>ya(e,u,t)).filter(u=>u!==null).filter(u=>!u.isPassive&&u.pa<=e.pa&&u.kind!=="leap");if(e.team==="hero"&&o.fury>=100&&e.ultimateId){let u=ya(e,e.ultimateId,t);u&&!u.isPassive&&!l.some(h=>h.id===u.id)&&l.push(u)}let d=l.some(u=>u.kind==="damage"&&!u.isUltimate&&u.maxRange>=3),c=n.some(u=>u.hp<u.maxHp*.65),p=-99999,m={};for(let u of s){let h=e.x,g=e.y,f=e.layerId;u&&(e.x=u.x,e.y=u.y,e.layerId=u.layerId);let b=en(o,e),y=Math.min(...a.map(M=>et(e.x,e.y,M.x,M.y))),k=-y*r.distPull;if(r.preferRangeBand&&(d||i==="support")){let[M,P]=r.preferRangeBand;y<M?k=-(M-y)*5.2:y>P?k=-(y-P)*2.4:k=6}let T=0;if(n.length>0&&r.allyProximity>0){let M=Math.min(...n.map(P=>et(e.x,e.y,P.x,P.y)));if(T=M<=2?r.allyProximity*2.2:M<=3?r.allyProximity:0,i==="guardian"&&c){let P=n.filter(R=>R.hp<R.maxHp*.65),H=Math.min(...P.map(R=>et(e.x,e.y,R.x,R.y)));T+=Math.max(0,4-H)*3.5}}let x=e.hp<e.maxHp*.85&&Kd(o,e)?8+(1-e.hp/e.maxHp)*14:0,j=b*r.elevWeight+k+T+x;j>p&&(p=j,m=u?{moveTo:u}:{});for(let M of l){let P=wa(o,e,M);for(let H of P){let R=Ri(o,e,M,H);if(!R.valid)continue;let I=j;if(M.isUltimate&&M.kind==="heal"&&M.aoe==="global"){let B=[e,...n],q=0,$=0,z=0,Z=0;for(let ie of B){let te=ie.maxHp-ie.hp;ie.hp<ie.maxHp*.85&&q++,ie.hp<ie.maxHp*.55&&$++,M.cleanseBurn&&ie.statuses.burn>0&&z++,Z+=Math.min(te,M.heal??0)}let le=0,se=0,X=[],pe=M.kb?a.filter(ie=>et(e.x,e.y,ie.x,ie.y)<=2):[];if(M.kb&&pe.length>0){let ie={x:e.x,y:e.y,layerId:e.layerId};for(let te of pe){let ge=Gt(o,ie,te,M.kb,e);ge.outcome==="ringout"?(le++,se+=r.ringoutBonus):ge.outcome==="barrel-boom"?X.push(ge.to):ge.outcome==="collision-unit"||ge.outcome==="collision-prop"?se+=26+r.peelKbBonus:ge.outcome==="fall-drop"?se+=28+r.peelKbBonus:ge.outcome==="slide"&&q>0&&(se+=10+r.peelKbBonus)}}let J=Zr(o,X,e.team);J.count>0?se-=J.count*125+J.lethalCount*55:X.length>0&&(se+=78*X.length);let ue=$>=1||q>=2||z>=1||Z>=55,O=le>=1||pe.length>=2&&q>=1;if(!ue&&!O)continue;I+=Z*1.45+$*65+z*35+n.length*10+se+45}else if(M.kind==="heal"){let B=$e(o,H.x,H.y,H.layerId);if(B&&B.team===e.team&&B.hp<B.maxHp*r.healThreshold){let q=B.maxHp-B.hp;I+=Math.min(q,M.heal??0)*r.healMult+(B.hp<B.maxHp*.5?r.healCritBonus:0)}else continue}else if(M.kind==="buff"){let B=R.affectedTiles.some($=>{let z=$e(o,$.x,$.y,$.layerId);return z&&z.team===e.team&&z.id!==e.id});if((e.hp<e.maxHp*r.buffHpThreshold||i==="guardian"&&e.statuses.shield<12||i==="support"&&B)&&M.shield)I+=r.buffScore+(B?18:0);else continue}else if(M.kind==="summon")if(M.summonProp==="barrel-explosive"){let B=0,q=0;for(let $ of a)et(H.x,H.y,$.x,$.y)<=1&&B++;for(let $ of[e,...n])et(H.x,H.y,$.x,$.y)<=1&&q++;if(B>0&&q===0)I+=36+B*24;else continue}else continue;else{let B=!1,q=0,$=0,z=!1,Z=0,le=!1,se=0;for(let J of R.affectedTiles){let ue=$e(o,J.x,J.y,J.layerId);if(ue)if(ue.team!==e.team){B=!0,q++,ue.isBoss&&(z=!0);let O=M.isUltimate?sn(o,e,ue,M).dmg:R.dmg??M.dmg??0;I+=O*r.dmgMult,O>=ue.hp&&($++,I+=r.killBonus),R.facingTag==="backstab"&&(I+=r.backstabBonus),R.elevModPct>0&&(I+=r.highGroundDmgBonus),(R.lightBonus||M.isUltimate&&M.bonusVsFlying&&ue.flying)&&(I+=14)}else if(M.isUltimate&&M.shield){let O=ue.hp<ue.maxHp*.85;ue.id===e.id?(I+=O?18:6,O&&(le=!0)):(Z++,I+=O?30:16,O&&(le=!0))}else M.isUltimate||(I-=55)}let X=[];if(R.triggersBarrel)for(let J of R.affectedTiles)Ye(o,J.x,J.y,J.layerId)==="barrel-explosive"&&X.push(J);for(let J of R.knockbacks)J.outcome==="ringout"?(se++,I+=r.ringoutBonus):J.outcome==="barrel-boom"?X.push(J.to):J.outcome==="collision-unit"||J.outcome==="collision-prop"?I+=26+r.peelKbBonus:J.outcome==="fall-drop"?I+=28+r.peelKbBonus:J.outcome==="slide"&&c&&(I+=r.peelKbBonus);let pe=Zr(o,X,e.team);if(pe.count>0)I-=pe.count*125+pe.lethalCount*55;else{R.triggersBarrel&&(I+=r.barrelBonus);for(let J of R.knockbacks)J.outcome==="barrel-boom"&&(I+=78)}if(!B&&!R.triggersBarrel)continue;if(M.isUltimate){let J=R.triggersBarrel&&pe.count===0;if(!(q>=2||se>=1||J||q>=1&&($>=1||z||a.length===1||Z>=2||Z>=1&&le)))continue;I+=55+Math.max(0,q-1)*20}}I>p&&(p=I,m={moveTo:u??void 0,skill:M,targetCoord:H})}}e.x=h,e.y=g,e.layerId=f}return m}var $i=class{constructor(e,t,a,n,i){S(this,"state");S(this,"save");S(this,"campaignGraph");S(this,"skills");this.skills=t,this.save=a??Da(),this.campaignGraph=i,this.state=Dn(e,this.save,n,i)}setCampaignGraph(e){this.campaignGraph=e,this.state.campaignGraph=e}loadStage(e,t){return this.state=Dn(e,this.save,t,this.campaignGraph),Us(this.state,this.save)}getLastBattleLoot(){return this.state.ended&&this.state.winner==="hero"&&this.state.lastBattleLoot?Ai(this.state.lastBattleLoot):$n()}replaceSave(e){this.save=e}getHeroDerivedStats(e){let t=this.save.heroes[e];if(!t)return null;let a=this.state.stage.spawns.find(n=>n.id===e);return Ut(e,t,a,this.save.ownedEquipment)}previewHeroRoStats(e,t){let a=this.save.heroes[e];if(!a)return null;let n=this.state.stage.spawns.find(i=>i.id===e);return ir(e,a,t,n,this.save.ownedEquipment)}applyHeroRoStats(e,t){return br(this.save,e,t)}resetHeroRoStats(e){return xr(this.save,e)}equipHeroItem(e,t,a){return yr(this.save,e,t,a)}unequipHeroSlot(e,t){return vr(this.save,e,t)}equipHeroCard(e,t,a,n=!1){return wr(this.save,e,t,a,{allowTransfer:n})}unequipHeroCard(e,t){return kr(this.save,e,t)}equipHeroSkill(e,t){return Tr(this.save,e,t)}unequipHeroSkill(e,t){return Mr(this.save,e,t)}setHeroEquippedSkills(e,t){return Er(this.save,e,t)}getHeroSkillPool(e){return Sr(this.save,e)}isStageUnlocked(e){return jr(this.save,e,this.campaignGraph)}upgradeSkill(e,t){return Cr(this.save,e,t)}canEvolve(e){return Pr(this.save,e)}getHeroClass(e){return on(e,this.save.heroes[e]?.classId)}evolveClass(e,t){let a=Ir(this.save,e,t);if(a){let n=this.state.units.find(s=>s.id===e),i=on(e,t),r=this.save.heroes[e];if(n&&r){let s=n.maxHp,l=this.state.stage.spawns.find(u=>u.id===e),d=Ut(e,r,l,this.save.ownedEquipment),c=(r.equippedSkills??[]).filter(u=>!!we[u]&&!we[u].isUltimate&&(r.skills[u]??0)>=1).slice(0,tt),p=c.filter(u=>!we[u].isPassive),m=c.filter(u=>we[u].isPassive);n.classId=i.id,n.name=i.name,n.role=i.role,n.emblem=i.emblem,n.emblemBg=i.emblemBg,n.sprite=i.sprite,n.equippedPassives=m,n.passiveId=m[0],n.ultimateId=i.ultimateId,n.druidForm=i.id==="druid"?"human":void 0,n.baseSkills=i.id==="druid"?[...p]:void 0,n.skillLevels={...r.skills,...i.ultimateId?{[i.ultimateId]:1}:{}},n.skills=p,n.maxHp=d.maxHp,n.hp=Math.min(n.maxHp,n.hp+Math.max(0,n.maxHp-s)),n.maxPm=d.maxPm,n.pm=Math.max(n.pm,n.maxPm),n.spd=d.spd,n.jump=d.jump,n.atk=d.atk,n.matk=d.matk,n.rangedAtk=d.rangedAtk,n.def=d.def,n.mdef=d.mdef,n.critPct=d.critPct,n.evasionPct=d.evasionPct,n.collisionBonusPct=d.collisionBonusPct,n.vsFlyingBonusPct=d.vsFlyingBonusPct,n.elemDmgPct=d.elemDmgPct,n.healBonusPct=d.healBonusPct,n.furyGainPct=d.furyGainPct,n.startShield=d.startShield,n.regenPerTurn=d.regenPerTurn,n.kbBonus=d.kbBonus,n.backstabBonusPct=d.backstabBonusPct,n.highGroundBonusPct=d.highGroundBonusPct,n.collisionDmgRedPct=d.collisionDmgRedPct,n.turn1BonusPm=d.turn1BonusPm}}return a}setFury(e){this.state.fury=Math.max(0,Math.min(100,Math.round(e)))}setAIRole(e,t){let a=gr(this.save,e,t);if(a){let n=this.state.units.find(i=>i.id===e);n&&(n.aiRole=t)}return a}getActive(){return an(this.state)}getUnitAt(e,t,a){return $e(this.state,e,t,a)}getElev(e,t,a){return sa(this.state,e,t,a)}getTerrain(e,t,a){return Pi(this.state,e,t,a)}getProp(e,t,a){return Ye(this.state,e,t,a)}getSkillDef(e){return this.skills[e]??null}getActiveSkill(e){let t=this.getActive();return t?ya(t,e,this.skills):null}getActiveUltimate(){let e=this.getActive();return!e||!e.ultimateId?null:ya(e,e.ultimateId,this.skills)}getFury(){return this.state.fury}canCastUltimate(){let e=this.getActive();return!!(e&&e.team==="hero"&&e.ultimateId&&this.state.fury>=100&&!this.state.ended)}getReachableForActive(){let e=this.getActive();return!e||!e.alive||this.state.ended?[]:Bn(this.state,e)}getSkillTilesForActive(e){let t=this.getActive();if(!t||this.state.ended)return[];let a=ya(t,e,this.skills);return a?wa(this.state,t,a):[]}preview(e,t){let a=this.getActive();if(!a)return null;let n=ya(a,e,this.skills);return n?Ri(this.state,a,n,t):null}canUndoMove(){return this.state.undoStack.length>0&&!this.state.ended}moveActive(e){return Vr(this.state,e)}undoMove(){return Ur(this.state)}castSkill(e,t){let a=this.getActive();if(!a)return[];let n=ya(a,e,this.skills);return n?Wr(this.state,a,n,t,this.save):[]}endTurn(){return Gr(this.state,this.save)}decideAI(){let e=this.getActive();return!e||!e.alive||this.state.ended?{}:Jr(this.state,e,this.skills)}completeFall(e){Kr(this.state,e)}getBoss(){return Xr(this.state)}getTurnRibbon(e=6){return Yr(this.state,e)}getBattleXpSummaries(){return this.state.units.filter(e=>e.team==="hero").map(e=>{let t=this.state.levelsGainedThisBattle[e.id]??0;return{unitId:e.id,name:e.name,sprite:e.sprite,xpGained:this.state.xpEarnedThisBattle[e.id]??0,levelsGained:t,newLevel:this.save.heroes[e.id]?.level??e.lvl,skillPointsEarned:t}})}};function Ks(){return typeof window<"u"&&(window.location.protocol==="http:"||window.location.protocol==="https:")}async function Qn(){if(!Ks())return{stages:[],diskAvailable:!1};try{let o=await fetch("/api/stages",{cache:"no-store"});if(o.ok){let e=await o.json();if(Array.isArray(e?.stages))return{stages:e.stages.map(a=>ga(JSON.stringify(a)).stage).filter(a=>!!a),diskAvailable:!0}}}catch{}try{let o=await fetch("./assets/stages/index.json",{cache:"no-store"});if(!o.ok)return{stages:[],diskAvailable:!1};let e=await o.json(),t=Array.isArray(e?.files)?e.files:[],a=[];for(let n of t)if(!(!n.fileName||typeof n.fileName!="string")&&!(n.fileName.includes("/")||n.fileName.includes("\\")||n.fileName.includes("..")))try{let i=await fetch(`./assets/stages/${encodeURIComponent(n.fileName)}`,{cache:"no-store"});if(!i.ok)continue;let r=ga(await i.text()).stage;r&&a.push(r)}catch{}return{stages:a,diskAvailable:!1}}catch{return{stages:[],diskAvailable:!1}}}async function Qr(o){if(Ks())try{let t=await fetch("/api/stages/save",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({stage:o})});if(t.ok){let a=await t.json();if(a?.ok)return Qa(o),{ok:!0,savedTo:"disk",fileName:a.fileName}}}catch{}let e=Qa(o);return e.ok?{ok:!0,savedTo:"local"}:{ok:!1,savedTo:"local",error:e.error}}async function el(o){if(Ks())try{if((await fetch(`/api/stages/${encodeURIComponent(o)}`,{method:"DELETE"})).ok)return{ok:!0,deletedFrom:"disk"}}catch{}return{ok:!0,deletedFrom:"local"}}var da={"cliff-of-harpies":{mapX:20,mapY:62,flowX:70,flowY:165,region:"Borda Sul \u2022 Manh\xE3",nextIds:["broken-wind-bridge"],isStart:!0},"broken-wind-bridge":{mapX:50,mapY:31,flowX:370,flowY:165,region:"Desfiladeiro \u2022 Vento",nextIds:["shattered-sky-altar"]},"shattered-sky-altar":{mapX:78,mapY:40,flowX:670,flowY:165,region:"Cume Solar \u2022 Ocaso",nextIds:[]}};function Di(o){let e=Math.max(1,Math.floor(o)),t=[[100,"C"],[90,"XC"],[50,"L"],[40,"XL"],[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]],a=e,n="";for(let[i,r]of t)for(;a>=i;)n+=r,a-=i;return n}function la(o,e,t){return Math.max(e,Math.min(t,o))}function Ht(o){return{version:1,nodes:o.nodes.map(e=>({...e,nextIds:[...e.nextIds]}))}}function Wt(o=Ve){let e=o.filter(n=>n.number!==99||!!da[n.id]),t=e.length>0?e:Ve;return{version:1,nodes:t.map((n,i)=>{let r=da[n.id],s=i+1<t.length?t[i+1].id:null;return{stageId:n.id,flowX:r?.flowX??70+i*300,flowY:r?.flowY??165,mapX:r?.mapX??la(18+i*24,8,92),mapY:r?.mapY??la(58-i%2*22,12,86),nextIds:r?r.nextIds.filter(l=>t.some(d=>d.id===l)):s?[s]:[],...i===0||r?.isStart?{isStart:!0}:{},...r?.region?{region:r.region}:{}}})}}function ei(o,e){if(!o||typeof o!="object")return Wt(e??Ve);let t=o;if(!Array.isArray(t.nodes))return Wt(e??Ve);let a=e?new Set(e.map(s=>s.id)):null,n=new Set,i=[];for(let s=0;s<t.nodes.length;s++){let l=t.nodes[s];if(!l||typeof l!="object")continue;let d=l,c=typeof d.stageId=="string"?d.stageId.trim():"";if(!c||n.has(c)||a&&!a.has(c))continue;n.add(c);let p=da[c],m=typeof d.flowX=="number"&&Number.isFinite(d.flowX)?la(Math.round(d.flowX),16,4e3):p?.flowX??70+i.length*300,u=typeof d.flowY=="number"&&Number.isFinite(d.flowY)?la(Math.round(d.flowY),16,2400):p?.flowY??165,h=typeof d.mapX=="number"&&Number.isFinite(d.mapX)?la(Math.round(d.mapX*10)/10,4,96):p?.mapX??50,g=typeof d.mapY=="number"&&Number.isFinite(d.mapY)?la(Math.round(d.mapY*10)/10,8,90):p?.mapY??50,f=Array.isArray(d.nextIds)?d.nextIds:[],b=[];for(let k of f){if(typeof k!="string")continue;let T=k.trim();!T||T===c||b.includes(T)||b.push(T)}let y=typeof d.region=="string"&&d.region.trim()?d.region.trim():p?.region;i.push({stageId:c,flowX:m,flowY:u,mapX:h,mapY:g,nextIds:b,...d.isStart===!0?{isStart:!0}:{},...y?{region:y}:{}})}let r=new Set(i.map(s=>s.stageId));for(let s of i)s.nextIds=s.nextIds.filter(l=>r.has(l));if(i.length>0&&!i.some(s=>s.isStart)){let s=new Map;for(let d of i)s.set(d.stageId,0);for(let d of i)for(let c of d.nextIds)s.set(c,(s.get(c)??0)+1);let l=i.find(d=>(s.get(d.stageId)??0)===0)??i[0];l.isStart=!0}return{version:1,nodes:i}}function tl(o,e){return o.nodes.filter(t=>t.nextIds.includes(e)).map(t=>t.stageId)}function al(o,e){let t=o.nodes.find(a=>a.stageId===e);return t?[...t.nextIds]:[]}function Ta(o){if(o.nodes.length===0)return[];let e=new Map,t=new Map;for(let s of o.nodes)e.set(s.stageId,s),t.set(s.stageId,0);for(let s of o.nodes)for(let l of s.nextIds)e.has(l)&&t.set(l,(t.get(l)??0)+1);let a=s=>{s.sort((l,d)=>{let c=l.isStart?0:1,p=d.isStart?0:1;return c!==p?c-p:Math.abs(l.flowX-d.flowX)>24?l.flowX-d.flowX:l.flowY-d.flowY})},n=o.nodes.filter(s=>(t.get(s.stageId)??0)===0);a(n);let i=[],r=new Set;for(;n.length>0;){let s=n.shift();if(!r.has(s.stageId)){r.add(s.stageId),i.push(s);for(let l of s.nextIds){let d=e.get(l);if(!d||r.has(l))continue;let c=(t.get(l)??1)-1;t.set(l,c),c<=0&&(n.push(d),a(n))}}}if(i.length<o.nodes.length){let s=o.nodes.filter(l=>!r.has(l.stageId));a(s),i.push(...s)}return i}function nl(o,e){let t=new Map;for(let i of e)t.set(i.id,i);let a=Ta(o),n=[];for(let i of a){let r=t.get(i.stageId);if(!r)continue;let s=n.length;n.push({stage:r,node:i,order:s,roman:Di(s+1)})}return n}function ti(o,e,t){if(e===t)return!0;let a=new Map(o.nodes.map(r=>[r.stageId,r])),n=[t],i=new Set;for(;n.length>0;){let r=n.pop();if(r===e)return!0;if(i.has(r))continue;i.add(r);let s=a.get(r);if(s)for(let l of s.nextIds)i.has(l)||n.push(l)}return!1}function qi(o,e,t){let a=Ht(o),n=a.nodes.find(r=>r.stageId===e),i=a.nodes.find(r=>r.stageId===t);return!n||!i?{graph:a,ok:!1,reason:"N\xF3 n\xE3o encontrado no fluxograma."}:e===t?{graph:a,ok:!1,reason:"Uma fase n\xE3o pode apontar para si mesma."}:n.nextIds.includes(t)?{graph:a,ok:!0}:ti(a,e,t)?{graph:a,ok:!1,reason:"Liga\xE7\xE3o recusada: formaria um ciclo no fluxograma da campanha."}:(n.nextIds.push(t),{graph:a,ok:!0})}function Xs(o,e,t){let a=Ht(o),n=a.nodes.find(i=>i.stageId===e);return n&&(n.nextIds=n.nextIds.filter(i=>i!==t)),a}function _i(o,e,t){let a=Ht(o);if(a.nodes.some(g=>g.stageId===e.id))return a;let n=Ta(a),i=da[e.id],r;t?.afterStageId?r=a.nodes.find(g=>g.stageId===t.afterStageId):n.length>0&&(r=[...n].reverse().find(f=>f.nextIds.length===0)??n[n.length-1]);let s=a.nodes.length,l=r?r.nextIds.length*165:0,d=i?.flowX??(r?r.flowX+300:70+s*280),c=i?.flowY??(r?la(r.flowY+l,60,700):165),p=t?.mapX??i?.mapX??la(r?r.mapX+16:22+s*18,8,92),m=t?.mapY??i?.mapY??(r?la(r.mapY+(s%2===0?12:-12),12,86):50),u=t?.asStart??(a.nodes.length===0||!!i?.isStart),h={stageId:e.id,flowX:d,flowY:c,mapX:p,mapY:m,nextIds:[],...u?{isStart:!0}:{},...i?.region?{region:i.region}:{}};return a.nodes.push(h),r&&!t?.asStart&&!ti(a,r.stageId,h.stageId)&&r.nextIds.push(h.stageId),a}function Oi(o,e){let t=Ht(o);return t.nodes=t.nodes.filter(a=>a.stageId!==e).map(a=>({...a,nextIds:a.nextIds.filter(n=>n!==e)})),t.nodes.length>0&&!t.nodes.some(a=>a.isStart)&&(t.nodes[0].isStart=!0),t}function il(o){let e=Ht(o);if(e.nodes.length===0)return e;let t=Ta(e),a=new Map,n=new Map(e.nodes.map(r=>[r.stageId,r]));for(let r of t){a.has(r.stageId)||a.set(r.stageId,0);let s=a.get(r.stageId)??0;for(let l of r.nextIds){let d=a.get(l)??0;s+1>d&&a.set(l,s+1)}}let i=new Map;for(let r of t){let s=a.get(r.stageId)??0,l=i.get(s)??[];l.push(n.get(r.stageId)),i.set(s,l)}for(let[r,s]of i.entries()){let l=(s.length-1)*168,d=Math.max(70,Math.round(230-l/2));s.forEach((c,p)=>{c.flowX=70+r*290,c.flowY=d+p*168})}return e}var Ys="cronicas_juno_campaign_graph_v1";function sl(){try{let o=window.localStorage.getItem(Ys);if(!o)return null;let e=JSON.parse(o);return!e||!Array.isArray(e.nodes)?null:e}catch{return null}}function ol(o){try{return window.localStorage.setItem(Ys,JSON.stringify(o)),!0}catch{return!1}}function rl(){try{window.localStorage.removeItem(Ys)}catch{}}async function ll(o){try{if((await fetch("/api/health",{cache:"no-store"})).ok){let a=await fetch("/api/campaign",{cache:"no-store"});if(a.ok){let i=await a.json();if(i.ok&&i.graph){let r=ei(i.graph,o);return ol(r),{graph:r,source:"disk",diskWritable:!0}}}let n=sl();return n?{graph:ei(n,o),source:"local",diskWritable:!0}:{graph:Wt(o),source:"default",diskWritable:!0}}}catch{}if(typeof window<"u"&&window.location.protocol!=="file:")try{let t=await fetch("./assets/stages/campaign.json",{cache:"no-store"});if(t.ok){let a=await t.json();if(a&&Array.isArray(a.nodes))return{graph:ei(a,o),source:"disk",diskWritable:!1}}}catch{}let e=sl();return e?{graph:ei(e,o),source:"local",diskWritable:!1}:{graph:Wt(o),source:"default",diskWritable:!1}}async function dl(o){let e=ol(o);try{let t=await fetch("/api/campaign/save",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({graph:o})}),a=await t.json();return t.ok&&a.ok?{ok:!0,savedToDisk:!0,savedToLocal:e,path:a.path??"assets/stages/campaign.json"}:{ok:e,savedToDisk:!1,savedToLocal:e,error:a.error??`HTTP ${t.status}`}}catch{return{ok:e,savedToDisk:!1,savedToLocal:e,error:"Servidor local n\xE3o ativo (npm run dev). Fluxo salvo no navegador."}}}var cl={"cliff-of-harpies":{chapter:"Cap\xEDtulo I",title:"Penhasco das Harpias",objective:"Derrote a Harpia Rainha e sua revoada",lines:[{speaker:"Espadachim",role:"Recruta \u2022 A\xE7o",sprite:"swordsman",side:"left",text:"O vento do abismo corta fundo... Mantenham o broquel firme e empurrem as harpias para a borda!"},{speaker:"Arqueiro",role:"Recruta \u2022 Arco",sprite:"archer-novice",side:"left",text:"J\xE1 tomei o plat\xF4 elevado. De l\xE1 de cima, nenhuma asa escapa da minha mira."},{speaker:"Novi\xE7a",role:"Recruta \u2022 F\xE9",sprite:"acolyte",side:"left",text:"A luz de Juno brilha sobre o penhasco. Aqueles barris no flanco podem decidir o combate."},{speaker:"Harpia Rainha",role:"Mini-Boss \u2022 Voador",sprite:"harpy-queen",side:"right",text:"Invasores tolos! O c\xE9u pertence \xE0 minha coroa \u2014 hoje seus passos acabam no abismo!"}]},"broken-wind-bridge":{chapter:"Cap\xEDtulo II",title:"Ponte dos Ventos",objective:"Atravesse as pontes e ven\xE7a a Soberana Tempestade",lines:[{speaker:"Arqueiro Real",role:"Atirador \u2022 Vento",sprite:"archer",side:"left",text:"Tr\xEAs pontes estreitas sobre o vazio... Um tiro bem dado e elas despencam antes de reagir."},{speaker:"Cavaleiro Sagrado",role:"Guardi\xE3o \u2022 Luz",sprite:"knight",side:"left",text:"Aten\xE7\xE3o aos barris nas cabeceiras! O estrondo pode varrer toda a vanguarda inimiga."},{speaker:"Sacerdotisa",role:"Celeste \u2022 Luz",sprite:"priestess",side:"left",text:"Ou\xE7o trov\xF5es entre as nuvens. A Soberana Tempestade vigia cada passo do outro lado."},{speaker:"Soberana Tempestade",role:"Mini-Boss \u2022 Raio",sprite:"harpy-storm",side:"right",text:"Atravessam meus c\xE9us de p\xE9s presos \xE0 terra? Venham \u2014 o raio e o abismo os aguardam!"}]},"shattered-sky-altar":{chapter:"Cap\xEDtulo III",title:"Altar do C\xE9u Partido",objective:"Conquiste o zigurate e derrote a Matriarca Rainha",lines:[{speaker:"Sacerdotisa",role:"Celeste \u2022 Luz",sprite:"priestess",side:"left",text:"O crep\xFAsculo arde sobre o Altar de Juno... \xC9 aqui que a tirania das asas termina."},{speaker:"Cavaleiro Sagrado",role:"Guardi\xE3o \u2022 Luz",sprite:"knight",side:"left",text:"Tomemos as escadarias degrau por degrau. Nenhuma rajada vai quebrar a nossa forma\xE7\xE3o."},{speaker:"Arqueiro Real",role:"Atirador \u2022 Vento",sprite:"archer",side:"left",text:"Barris nas encostas e quedas nos flancos. Um disparo preciso no topo muda o destino de Juno."},{speaker:"Matriarca Rainha",role:"BOSS \u2022 Soberana",sprite:"harpy-queen",side:"right",text:"Ousaram escalar o trono do c\xE9u partido? Curvem-se \xE0 borrasca final \u2014 ou despenquem para sempre!"}]}},pl={egide_aurora:{title:"\xC9gide da Aurora",quote:"Pela luz de Juno, nenhum mal cruzar\xE1 meu escudo!",accent:"#fde047"},tempestade_plumas:{title:"Tempestade de Plumas",quote:"O c\xE9u responde ao arco \u2014 caiam com o vendaval!",accent:"#6ee7b7"},halito_sol:{title:"H\xE1lito do Sol",quote:"Que a alvorada cure as feridas e varra as sombras!",accent:"#fef08a"},juizo_egide:{title:"Ju\xEDzo da \xC9gide",quote:"Muralha sagrada de Juno \u2014 que a luz proteja cada aliado!",accent:"#f59e0b"},furia_fauna:{title:"F\xFAria da Fauna",quote:"Esp\xEDritos da mata, atendam ao chamado da floresta!",accent:"#34d399"},cem_sois:{title:"F\xFAria dos Cem S\xF3is",quote:"Um cent\xE9simo golpe pela alvorada \u2014 sintam a palma celeste!",accent:"#fb923c"}};function Zs(o,e,t){return Math.max(e,Math.min(t,o))}var zi=class{constructor(){S(this,"ctx",null);S(this,"dryBus",null);S(this,"echoSend",null);S(this,"masterGain",null);S(this,"noiseBuffer",null);S(this,"canPan",!1);S(this,"muted",!1)}unlock(){try{if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.buildBusGraph(this.ctx)}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}catch{}}buildBusGraph(e){this.canPan=typeof e.createStereoPanner=="function";let t=e.currentTime,a=e.createDynamicsCompressor();a.threshold.setValueAtTime(-12,t),a.knee.setValueAtTime(18,t),a.ratio.setValueAtTime(5,t),a.attack.setValueAtTime(.005,t),a.release.setValueAtTime(.18,t);let n=e.createGain();n.gain.setValueAtTime(1,t);let i=e.createGain();i.gain.setValueAtTime(1,t);let r=e.createGain();r.gain.setValueAtTime(.65,t);let s=e.createDelay(.5);s.delayTime.setValueAtTime(.085,t);let l=e.createDelay(.5);l.delayTime.setValueAtTime(.132,t);let d=e.createBiquadFilter();d.type="lowpass",d.frequency.setValueAtTime(2400,t);let c=e.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(2150,t);let p=e.createGain();p.gain.setValueAtTime(.24,t);let m=e.createGain();m.gain.setValueAtTime(.22,t);let u=e.createGain();u.gain.setValueAtTime(.26,t);let h=e.createGain();if(h.gain.setValueAtTime(.24,t),r.connect(s),r.connect(l),s.connect(d),l.connect(c),d.connect(p),p.connect(l),c.connect(m),m.connect(s),this.canPan){let g=e.createStereoPanner();g.pan.setValueAtTime(-.55,t);let f=e.createStereoPanner();f.pan.setValueAtTime(.55,t),d.connect(u),u.connect(g),g.connect(n),c.connect(h),h.connect(f),f.connect(n)}else d.connect(u),u.connect(n),c.connect(h),h.connect(n);i.connect(n),n.connect(a),a.connect(e.destination),this.dryBus=i,this.echoSend=r,this.masterGain=n,this.noiseBuffer=this.createNoiseBuffer(e,1.5)}createNoiseBuffer(e,t){let a=Math.max(1,Math.floor(e.sampleRate*t)),n=e.createBuffer(1,a,e.sampleRate),i=n.getChannelData(0);for(let r=0;r<a;r++)i[r]=Math.random()*2-1;return n}isReady(){return!this.muted&&!!this.ctx&&!!this.dryBus&&!!this.echoSend&&this.ctx.state!=="closed"}pitchRand(e=.06){return e<=0?1:1+(Math.random()*2-1)*e}route(e,t=0,a=.16){if(!this.ctx||!this.dryBus||!this.echoSend)return;let n=e;if(this.canPan&&t!==0){let i=this.ctx.createStereoPanner();i.pan.setValueAtTime(Zs(t,-1,1),this.ctx.currentTime),e.connect(i),n=i}if(n.connect(this.dryBus),a>.001){let i=this.ctx.createGain();i.gain.setValueAtTime(Zs(a,0,1),this.ctx.currentTime),n.connect(i),i.connect(this.echoSend)}}tone(e,t,a,n="triangle",i=.08,r=0,s={}){if(!this.isReady()||!this.ctx)return;let l=this.ctx,d=Math.max(.015,a),c=l.currentTime+Math.max(0,r),p=this.pitchRand(s.jitter??.06),m=Math.max(20,e*p),u=Math.max(20,t*p),h=l.createOscillator();h.type=s.type??n,h.frequency.setValueAtTime(m,c),Math.abs(u-m)>.5&&h.frequency.exponentialRampToValueAtTime(u,c+d);let g=h;if(s.filterFreq){let y=l.createBiquadFilter();y.type="lowpass",y.frequency.setValueAtTime(Math.max(80,s.filterFreq),c),h.connect(y),g=y}let f=l.createGain(),b=Math.min(s.attack??.01,d*.45);f.gain.setValueAtTime(1e-4,c),f.gain.linearRampToValueAtTime(Math.max(2e-4,s.peak??i),c+b),f.gain.exponentialRampToValueAtTime(1e-4,c+d),g.connect(f),this.route(f,s.pan??0,s.send??.16),h.start(c),h.stop(c+d+.03)}noise(e=.16,t=.08,a=0,n=1200,i=260,r={}){if(!this.isReady()||!this.ctx||!this.noiseBuffer)return;let s=this.ctx,l=Math.max(.02,e),d=s.currentTime+Math.max(0,a),c=this.pitchRand(r.jitter??.06),p=s.createBufferSource();p.buffer=this.noiseBuffer,p.loop=l>1.2;let m=s.createBiquadFilter();m.type=r.filterType??"bandpass",m.Q.setValueAtTime(r.q??1.1,d),m.frequency.setValueAtTime(Math.max(40,n*c),d),m.frequency.exponentialRampToValueAtTime(Math.max(40,i*c),d+l);let u=s.createGain(),h=r.attack??.006;h>.008?(u.gain.setValueAtTime(1e-4,d),u.gain.linearRampToValueAtTime(Math.max(2e-4,r.peak??t),d+Math.min(h,l*.5)),u.gain.exponentialRampToValueAtTime(1e-4,d+l)):(u.gain.setValueAtTime(Math.max(2e-4,r.peak??t),d),u.gain.exponentialRampToValueAtTime(1e-4,d+l)),p.connect(m),m.connect(u),this.route(u,r.pan??0,r.send??.18);let g=Math.max(0,this.noiseBuffer.duration-Math.min(l,this.noiseBuffer.duration-.05));p.start(d,Math.random()*g),p.stop(d+l+.03)}click(){this.tone(620,820,.055,"triangle",.05,0,{send:.1,jitter:.05}),this.tone(1240,980,.03,"sine",.018,.004,{send:.08,jitter:.05})}rotate(){this.tone(320,480,.085,"sine",.048,0,{send:.14,pan:(Math.random()-.5)*.25}),this.noise(.06,.018,0,1400,2200,{q:2,send:.1})}step(){let e=(Math.random()-.5)*.22;this.noise(.065,.045,0,720,210,{q:1,pan:e,send:.12}),this.tone(160,92,.055,"triangle",.038,0,{pan:e,send:.08})}undo(){this.tone(480,320,.085,"sine",.048,0,{send:.14}),this.tone(360,240,.075,"triangle",.025,.02,{send:.14})}slash(){let e=(Math.random()-.5)*.35;this.noise(.12,.13,0,2400,320,{q:.9,pan:e,send:.22}),this.tone(260,68,.14,"sawtooth",.072,0,{filterFreq:1350,pan:e,send:.2}),this.tone(1180,420,.07,"triangle",.032,.01,{pan:e,send:.24})}shieldSlam(){this.noise(.15,.15,0,960,150,{q:.8,send:.28}),this.tone(155,48,.2,"square",.068,0,{filterFreq:680,send:.22}),this.tone(420,180,.11,"triangle",.042,.01,{send:.25})}arrow(){let e=(Math.random()-.5)*.4;this.noise(.11,.09,0,2800,820,{q:1.5,pan:e,send:.2}),this.tone(960,290,.13,"triangle",.068,0,{pan:e,send:.18})}solar(){this.tone(440,880,.24,"sine",.072,0,{send:.38,jitter:.03}),this.tone(660,1320,.26,"triangle",.052,.04,{send:.42,pan:.2,jitter:.03}),this.noise(.18,.065,.02,2400,620,{send:.36})}wind(){this.noise(.3,.115,0,1200,260,{q:1.4,send:.34,attack:.03}),this.tone(390,145,.26,"sine",.062,0,{send:.32})}heal(){let e=this.pitchRand(.015);this.tone(523*e,659*e,.2,"sine",.068,0,{send:.38,pan:-.15,jitter:0}),this.tone(659*e,784*e,.24,"sine",.066,.07,{send:.42,pan:.05,jitter:0}),this.tone(784*e,1046*e,.32,"sine",.058,.14,{send:.48,pan:.2,jitter:0})}shield(){let e=this.pitchRand(.015);this.tone(392*e,587*e,.2,"triangle",.066,0,{send:.32,jitter:0}),this.tone(587*e,784*e,.18,"sine",.054,.055,{send:.36,jitter:0})}collision(){this.noise(.16,.14,0,620,110,{q:.9,send:.26}),this.tone(114,44,.2,"sawtooth",.082,0,{filterFreq:520,send:.22})}explosion(){this.noise(.46,.19,0,1020,82,{filterType:"lowpass",send:.42}),this.tone(124,30,.46,"sawtooth",.115,0,{filterFreq:380,send:.36}),this.tone(240,52,.28,"triangle",.078,.025,{send:.3}),this.noise(.24,.1,.05,2200,320,{pan:.25,send:.38})}fall(){this.tone(860,100,.8,"sine",.085,0,{send:.32,jitter:.04}),this.noise(.28,.09,.56,1280,160,{send:.35})}ultimate(){let e=this.pitchRand(.01);[392,523,659,784,1046].forEach((t,a)=>{this.tone(t*e,t*1.015*e,.36,"triangle",.072,a*.055,{pan:(a-2)*.22,send:.44,jitter:0})}),this.noise(.34,.095,.12,2400,420,{send:.42})}turnChime(){let e=this.pitchRand(.01);this.tone(659*e,659*e,.12,"sine",.044,0,{send:.26,pan:-.1,jitter:0}),this.tone(880*e,880*e,.16,"sine",.04,.06,{send:.32,pan:.1,jitter:0})}victory(){let e=this.pitchRand(.01);[523,659,784,1046,1318].forEach((t,a)=>{this.tone(t*e,t*1.004*e,.34,"triangle",.075,a*.105,{pan:(a-2)*.18,send:.42,jitter:0})})}defeat(){let e=this.pitchRand(.01);[392,349,311,220].forEach((t,a)=>{this.tone(t*e,t*.96*e,.38,"sawtooth",.058,a*.155,{filterFreq:860,send:.4,jitter:0})})}hoverTick(){let e=(Math.random()-.5)*.2;this.tone(1180,1420,.028,"sine",.024,0,{send:.05,pan:e,jitter:.06})}skillOpen(){this.tone(440,660,.085,"triangle",.042,0,{send:.22,pan:-.14,jitter:.03}),this.tone(660,990,.11,"sine",.036,.038,{send:.28,pan:.16,jitter:.03}),this.noise(.07,.024,.01,2600,1400,{q:1.8,send:.18})}critical(){this.tone(160,38,.28,"sawtooth",.11,0,{filterFreq:480,send:.28,jitter:.03}),this.noise(.18,.16,0,3600,420,{q:.9,send:.42}),this.tone(1480,1120,.22,"triangle",.068,.012,{send:.48,pan:-.25,jitter:.02}),this.tone(1975,1680,.34,"sine",.055,.022,{send:.56,pan:.28,jitter:.02})}thunder(){this.noise(.14,.19,0,4200,680,{q:.7,pan:-.25,send:.45}),this.noise(1.15,.17,.04,420,65,{filterType:"lowpass",pan:.1,send:.55,attack:.04}),this.noise(.75,.11,.38,290,58,{filterType:"lowpass",pan:-.35,send:.5,attack:.08}),this.tone(92,30,.72,"sawtooth",.095,.02,{filterFreq:190,send:.44})}windGust(){this.noise(.72,.13,0,320,1480,{q:2.2,pan:-.45,send:.46,attack:.16}),this.noise(.68,.1,.22,1380,280,{q:2.4,pan:.45,send:.48,attack:.12}),this.tone(280,520,.45,"sine",.028,.06,{pan:-.2,send:.42})}shrineHeal(){let e=this.pitchRand(.01),t=[523,659,784,988,1175,1568];t.forEach((a,n)=>{this.tone(a*e,a*1.003*e,.62-n*.03,"sine",.046,n*.065,{pan:(n/(t.length-1)-.5)*.7,send:.6,attack:.04,jitter:0})}),this.tone(262*e,523*e,.72,"triangle",.036,0,{send:.52,attack:.12,jitter:0})}crateBreak(){this.tone(185,72,.12,"triangle",.088,0,{send:.18}),this.noise(.11,.13,0,1500,340,{q:1.4,pan:-.15,send:.22}),this.noise(.09,.11,.045,2200,620,{q:2,pan:.25,send:.24}),this.noise(.08,.085,.095,1850,480,{q:2.2,pan:-.22,send:.24}),this.tone(420,210,.07,"square",.032,.035,{filterFreq:950,pan:.2,send:.16})}furyGain(e){let t=Zs(e>1?e/100:e,0,1),a=280+t*360;this.tone(a,a*1.48,.22,"triangle",.042+t*.032,0,{send:.34,jitter:.02}),this.tone(a*1.5,a*2,.18,"sine",.028+t*.026,.04,{send:.4,jitter:.02})}furyReady(){let e=this.pitchRand(.008);this.tone(147*e,220*e,.34,"sawtooth",.055,0,{filterFreq:720,send:.34,jitter:0}),[440,554,659,880,1318].forEach((t,a)=>{this.tone(t*e,t*1.008*e,.48,a<2?"triangle":"sine",.054,a*.042,{pan:(a-2)*.22,send:.52,jitter:0})}),this.noise(.28,.075,.06,2600,900,{q:1.4,send:.44})}ultimateCutIn(){this.noise(.24,.15,0,4600,380,{q:1.2,pan:-.5,send:.48}),this.tone(135,34,.56,"sawtooth",.12,.03,{filterFreq:320,send:.4}),this.tone(220,880,.28,"triangle",.058,0,{send:.46,jitter:.01}),[523,659,784,1046,1568].forEach((e,t)=>{this.tone(e,e*1.005,.68,t%2===0?"triangle":"sine",.056,.12+t*.025,{pan:(t-2)*.26,send:.62,attack:.018,jitter:0})})}levelUp(){let e=[523,659,784,988,1046,1175,1318,1568];e.forEach((t,a)=>{let n=a*.068;this.tone(t,t*1.002,a===e.length-1?.85:.36,"triangle",a===e.length-1?.07:.055,n,{pan:(a/(e.length-1)-.5)*.72,send:.5,jitter:0})}),[523,659,784,1175].forEach(t=>{this.tone(t,t,.95,"sine",.036,.48,{send:.58,attack:.06,jitter:0})})}bossRoar(){this.tone(108,42,.92,"sawtooth",.105,0,{filterFreq:360,send:.48,jitter:.04}),this.tone(116,46,.9,"sawtooth",.088,.02,{filterFreq:420,pan:-.25,send:.52,jitter:.04}),this.tone(72,28,1.05,"triangle",.11,.04,{send:.42,jitter:.03}),this.noise(.95,.16,.03,920,160,{q:1.9,pan:.12,send:.56,attack:.09}),this.noise(.75,.11,.18,420,95,{filterType:"lowpass",pan:-.18,send:.55,attack:.12})}victoryFanfare(){let e=[{t:0,notes:[523,659,784],dur:.18,peak:.056,kick:!0},{t:.15,notes:[587,740,880],dur:.18,peak:.056},{t:.3,notes:[659,784,988],dur:.22,peak:.06},{t:.5,notes:[784,988,1175],dur:.38,peak:.064,kick:!0},{t:.86,notes:[698,880,1046],dur:.34,peak:.06},{t:1.18,notes:[784,1046,1318,1568],dur:1.15,peak:.066,kick:!0}];for(let t of e)t.kick&&this.tone(118,42,.24,"sine",.095,t.t,{send:.3,jitter:0}),t.notes.forEach((a,n)=>{this.tone(a,a*1.003,t.dur,n===0?"sawtooth":"triangle",t.peak*.8,t.t,{filterFreq:n===0?1550:void 0,pan:(n-(t.notes.length-1)/2)*.22,send:.48,jitter:0})});this.noise(.32,.055,1.18,3600,1200,{q:1.2,send:.56})}dialogueBlip(){let e=(Math.random()-.5)*.12,t=360+Math.random()*60;this.tone(t,t*.94,.038,"triangle",.028,0,{send:.06,pan:e,filterFreq:1400,jitter:.06})}};function dn(o){return 440*Math.pow(2,(o-69)/12)}function Ni(o,e,t){return Math.max(e,Math.min(t,o))}var Xd=[{root:41,notes:[53,60,64,67,69]},{root:41,notes:[53,62,67,71,76]},{root:40,notes:[52,59,62,67,71]},{root:45,notes:[57,60,64,67,71]},{root:38,notes:[50,57,60,64,65]},{root:47,notes:[59,62,67,69,74]},{root:48,notes:[55,60,64,67,71]},{root:41,notes:[53,60,64,69,71]}],Yd=[{step:2,midi:81,durSteps:6,gain:.032},{step:11,midi:83,durSteps:5,gain:.03},{step:20,midi:79,durSteps:6,gain:.028},{step:28,midi:76,durSteps:4,gain:.026},{step:34,midi:81,durSteps:6,gain:.032},{step:42,midi:86,durSteps:6,gain:.028},{step:50,midi:84,durSteps:6,gain:.03},{step:58,midi:83,durSteps:6,gain:.034}],Zd=[{root:43,notes:[55,62,66,69,71]},{root:42,notes:[54,62,66,69,74]},{root:40,notes:[52,59,62,67,71]},{root:48,notes:[55,60,64,67,71]},{root:47,notes:[55,59,62,67,74]},{root:45,notes:[57,60,64,67,71]},{root:48,notes:[55,60,64,67,74]},{root:38,notes:[50,57,62,66,69]}],Jd=[{step:0,midi:74,durSteps:3,gain:.072},{step:3,midi:78,durSteps:1,gain:.056},{step:4,midi:79,durSteps:4,gain:.075},{step:8,midi:78,durSteps:2,gain:.068},{step:10,midi:74,durSteps:2,gain:.064},{step:12,midi:71,durSteps:4,gain:.068},{step:16,midi:72,durSteps:2,gain:.068},{step:18,midi:74,durSteps:2,gain:.07},{step:20,midi:76,durSteps:4,gain:.074},{step:26,midi:74,durSteps:2,gain:.062},{step:28,midi:71,durSteps:4,gain:.065},{step:32,midi:74,durSteps:3,gain:.074},{step:35,midi:79,durSteps:1,gain:.06},{step:36,midi:81,durSteps:4,gain:.078},{step:40,midi:79,durSteps:2,gain:.07},{step:42,midi:76,durSteps:2,gain:.065},{step:44,midi:72,durSteps:4,gain:.066},{step:48,midi:74,durSteps:2,gain:.066},{step:50,midi:76,durSteps:2,gain:.07},{step:52,midi:79,durSteps:3,gain:.074},{step:56,midi:78,durSteps:4,gain:.07},{step:60,midi:74,durSteps:4,gain:.06}],Qd=[{root:38,notes:[50,57,60,64,65]},{root:38,notes:[50,55,59,62,67]},{root:40,notes:[52,55,59,62,67]},{root:41,notes:[53,57,60,64,69]},{root:38,notes:[50,57,60,62,65]},{root:45,notes:[57,60,64,67,69]},{root:43,notes:[55,59,62,64,67]},{root:45,notes:[57,62,64,67,69]}],ec=[{step:0,midi:69,durSteps:2,gain:.062},{step:2,midi:72,durSteps:1,gain:.05},{step:3,midi:74,durSteps:2,gain:.064},{step:6,midi:71,durSteps:2,gain:.052},{step:8,midi:69,durSteps:3,gain:.058},{step:11,midi:67,durSteps:2,gain:.048},{step:14,midi:64,durSteps:2,gain:.05},{step:16,midi:67,durSteps:2,gain:.058},{step:19,midi:71,durSteps:2,gain:.056},{step:22,midi:69,durSteps:2,gain:.052},{step:24,midi:65,durSteps:3,gain:.06},{step:27,midi:69,durSteps:2,gain:.052},{step:30,midi:72,durSteps:2,gain:.054},{step:32,midi:74,durSteps:2,gain:.064},{step:34,midi:72,durSteps:1,gain:.048},{step:35,midi:71,durSteps:2,gain:.056},{step:38,midi:67,durSteps:2,gain:.052},{step:40,midi:69,durSteps:3,gain:.06},{step:43,midi:64,durSteps:2,gain:.048},{step:46,midi:62,durSteps:2,gain:.05},{step:48,midi:67,durSteps:2,gain:.056},{step:51,midi:69,durSteps:2,gain:.056},{step:54,midi:71,durSteps:2,gain:.058},{step:56,midi:69,durSteps:3,gain:.058},{step:60,midi:64,durSteps:4,gain:.048}],tc=[{step:12,midi:76,durSteps:5,gain:.038},{step:28,midi:74,durSteps:5,gain:.035},{step:44,midi:79,durSteps:5,gain:.036},{step:58,midi:76,durSteps:6,gain:.034}],ac=[{root:33,notes:[57,60,64,69]},{root:29,notes:[53,57,60,64]},{root:38,notes:[50,53,57,60]},{root:40,notes:[52,56,59,62]},{root:33,notes:[57,60,64,72]},{root:31,notes:[55,59,62,67]},{root:29,notes:[53,57,60,64]},{root:40,notes:[52,56,59,64]}],nc=[{step:0,midi:69,durSteps:6,gain:.068},{step:6,midi:72,durSteps:2,gain:.062},{step:8,midi:71,durSteps:4,gain:.064},{step:12,midi:69,durSteps:4,gain:.06},{step:16,midi:72,durSteps:6,gain:.072},{step:22,midi:74,durSteps:2,gain:.066},{step:24,midi:76,durSteps:4,gain:.076},{step:28,midi:71,durSteps:4,gain:.068},{step:32,midi:76,durSteps:6,gain:.074},{step:38,midi:74,durSteps:2,gain:.066},{step:40,midi:72,durSteps:4,gain:.066},{step:44,midi:71,durSteps:4,gain:.064},{step:48,midi:69,durSteps:4,gain:.066},{step:52,midi:72,durSteps:4,gain:.068},{step:56,midi:76,durSteps:4,gain:.078},{step:60,midi:75,durSteps:2,gain:.064},{step:62,midi:76,durSteps:2,gain:.072}],Fi=class{constructor(){S(this,"ctx",null);S(this,"masterGain",null);S(this,"duckGain",null);S(this,"muteGain",null);S(this,"dryBus",null);S(this,"reverbSend",null);S(this,"noiseBuffer",null);S(this,"canPan",!1);S(this,"muted",!1);S(this,"volume",.55);S(this,"currentTrack",null);S(this,"activeSession",null);S(this,"sessionSeq",0)}unlock(){try{if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.buildMasterGraph(this.ctx)}this.ctx.state==="suspended"?this.ctx.resume().then(()=>{this.currentTrack&&!this.activeSession&&this.startTrack(this.currentTrack)}).catch(()=>{}):this.currentTrack&&!this.activeSession&&this.startTrack(this.currentTrack)}catch{}}buildMasterGraph(e){this.canPan=typeof e.createStereoPanner=="function";let t=e.createDynamicsCompressor();t.threshold.setValueAtTime(-16,e.currentTime),t.knee.setValueAtTime(22,e.currentTime),t.ratio.setValueAtTime(4,e.currentTime),t.attack.setValueAtTime(.015,e.currentTime),t.release.setValueAtTime(.25,e.currentTime);let a=e.createGain();a.gain.setValueAtTime(this.muted?1e-4:1,e.currentTime);let n=e.createGain();n.gain.setValueAtTime(1,e.currentTime);let i=e.createGain();i.gain.setValueAtTime(this.volume,e.currentTime);let r=e.createGain();r.gain.setValueAtTime(1,e.currentTime);let s=e.createGain();s.gain.setValueAtTime(.85,e.currentTime);let l=e.createBiquadFilter();l.type="highpass",l.frequency.setValueAtTime(150,e.currentTime);let d=e.createBiquadFilter();d.type="lowpass",d.frequency.setValueAtTime(2900,e.currentTime);let c=e.createDelay(1);c.delayTime.setValueAtTime(.29,e.currentTime);let p=e.createDelay(1);p.delayTime.setValueAtTime(.43,e.currentTime);let m=e.createDelay(1);m.delayTime.setValueAtTime(.17,e.currentTime);let u=e.createBiquadFilter();u.type="lowpass",u.frequency.setValueAtTime(2100,e.currentTime);let h=e.createBiquadFilter();h.type="lowpass",h.frequency.setValueAtTime(1950,e.currentTime);let g=e.createGain();g.gain.setValueAtTime(.4,e.currentTime);let f=e.createGain();f.gain.setValueAtTime(.36,e.currentTime);let b=e.createGain();b.gain.setValueAtTime(.22,e.currentTime);let y=e.createGain();y.gain.setValueAtTime(.44,e.currentTime);let k=e.createGain();k.gain.setValueAtTime(.44,e.currentTime);let T=e.createGain();if(T.gain.setValueAtTime(.24,e.currentTime),s.connect(l),l.connect(d),d.connect(c),d.connect(p),d.connect(m),c.connect(u),p.connect(h),u.connect(g),g.connect(p),h.connect(f),f.connect(c),m.connect(b),b.connect(m),this.canPan){let x=e.createStereoPanner();x.pan.setValueAtTime(-.68,e.currentTime);let j=e.createStereoPanner();j.pan.setValueAtTime(.68,e.currentTime),u.connect(y),y.connect(x),x.connect(i),h.connect(k),k.connect(j),j.connect(i)}else u.connect(y),y.connect(i),h.connect(k),k.connect(i);m.connect(T),T.connect(i),r.connect(i),i.connect(n),n.connect(a),a.connect(t),t.connect(e.destination),this.dryBus=r,this.reverbSend=s,this.masterGain=i,this.duckGain=n,this.muteGain=a,this.noiseBuffer=this.createNoiseBuffer(e,4)}createNoiseBuffer(e,t){let a=Math.max(1,Math.floor(e.sampleRate*t)),n=e.createBuffer(1,a,e.sampleRate),i=n.getChannelData(0),r=0,s=0,l=0;for(let c=0;c<a;c++){let p=Math.random()*2-1;r=.997*r+p*.029,s=.985*s+p*.032,l=.95*l+p*.048,i[c]=Ni((r+s+l+p*.18)*1.4,-1,1)}let d=Math.min(2048,Math.floor(a/8));for(let c=0;c<d;c++){let p=c/d,m=i[a-d+c];i[c]=i[c]*p+m*(1-p)}return n}play(e){if(this.currentTrack=e,!(!this.ctx&&(this.unlock(),!this.ctx))&&this.ctx.state!=="closed"){if(this.ctx.state==="suspended"){this.ctx.resume().then(()=>{this.currentTrack===e&&(!this.activeSession||this.activeSession.track!==e)&&this.startTrack(e)}).catch(()=>{});return}this.activeSession&&!this.activeSession.stopped&&this.activeSession.track===e||this.startTrack(e)}}stop(){this.currentTrack=null,this.fadeOutSession(this.activeSession,.24),this.activeSession=null}setMuted(e){if(this.muted=e,!this.ctx||!this.muteGain||this.ctx.state==="closed")return;let t=this.ctx.currentTime;this.muteGain.gain.cancelScheduledValues(t),this.muteGain.gain.setValueAtTime(Math.max(1e-4,this.muteGain.gain.value),t),this.muteGain.gain.exponentialRampToValueAtTime(e?1e-4:1,t+.06)}setVolume(e){if(this.volume=Ni(e,0,1),!this.ctx||!this.masterGain||this.ctx.state==="closed")return;let t=this.ctx.currentTime;this.masterGain.gain.cancelScheduledValues(t),this.masterGain.gain.setValueAtTime(Math.max(1e-4,this.masterGain.gain.value),t),this.masterGain.gain.linearRampToValueAtTime(this.volume,t+.08)}duckFor(e,t=.25){if(!this.ctx||!this.duckGain||this.ctx.state==="closed")return;let a=Math.max(.15,e),n=Ni(t,.02,1),i=this.ctx.currentTime,r=this.duckGain.gain;r.cancelScheduledValues(i),r.setValueAtTime(Math.max(1e-4,r.value),i),r.exponentialRampToValueAtTime(n,i+.08),r.setValueAtTime(n,i+a),r.exponentialRampToValueAtTime(1,i+a+.45)}getCurrentTrack(){return this.currentTrack}startTrack(e){if(!this.ctx||!this.dryBus||!this.reverbSend||this.ctx.state==="closed")return;this.activeSession&&(this.fadeOutSession(this.activeSession,.35),this.activeSession=null);let t=this.ctx,a=t.currentTime,n=t.createGain();n.gain.setValueAtTime(1e-4,a),n.gain.linearRampToValueAtTime(1,a+(e==="victory"?.08:.45));let i=t.createGain();i.gain.setValueAtTime(e==="sunset"?.34:.52,a),n.connect(this.dryBus),n.connect(i),i.connect(this.reverbSend);let r={id:++this.sessionSeq,track:e,bus:n,sources:new Set,schedulerTimer:null,ambientTimers:[],cleanupTimer:null,stopped:!1};switch(this.activeSession=r,e){case"title":this.runTitle(r);break;case"morning":this.runMorning(r);break;case"breezy":this.runBreezy(r);break;case"sunset":this.runSunset(r);break;case"victory":this.runVictory(r);break;case"defeat":this.runDefeat(r);break}}fadeOutSession(e,t){if(!e||e.stopped)return;e.stopped=!0,e.schedulerTimer!==null&&(window.clearInterval(e.schedulerTimer),e.schedulerTimer=null);for(let n of e.ambientTimers)window.clearTimeout(n);if(e.ambientTimers.length=0,!this.ctx||this.ctx.state==="closed"){e.sources.clear();return}let a=this.ctx.currentTime;try{e.bus.gain.cancelScheduledValues(a),e.bus.gain.setValueAtTime(Math.max(1e-4,e.bus.gain.value),a),e.bus.gain.linearRampToValueAtTime(1e-4,a+t)}catch{}e.cleanupTimer=window.setTimeout(()=>{for(let n of e.sources){try{n.stop()}catch{}try{n.disconnect()}catch{}}e.sources.clear();try{e.bus.disconnect()}catch{}e.cleanupTimer=null},Math.ceil((t+.08)*1e3))}isSessionActive(e){return!e.stopped&&this.activeSession===e&&!!this.ctx&&this.ctx.state==="running"}trackSource(e,t){e.sources.add(t),t.onended=()=>{e.sources.delete(t);try{t.disconnect()}catch{}}}connectWithPan(e,t,a=0){if(!this.ctx||!this.canPan||a===0)return t.connect(e.bus),t;let n=this.ctx.createStereoPanner();return n.pan.setValueAtTime(Ni(a,-1,1),this.ctx.currentTime),t.connect(n),n.connect(e.bus),n}startLookahead(e,t,a,n){if(!this.ctx)return;let i=0,r=this.ctx.currentTime+.06,s=.28,l=()=>{if(!this.isSessionActive(e)||!this.ctx)return;let d=this.ctx.currentTime;for(r<d-.15&&(r=d+.05);r<d+s;)n(i,r),i=(i+1)%a,r+=t};l(),e.schedulerTimer=window.setInterval(l,90)}playHarp(e,t,a,n,i=.065,r=0){if(!this.ctx||e.stopped)return;let s=this.ctx,l=dn(t),d=s.createOscillator();d.type="triangle",d.frequency.setValueAtTime(l,a);let c=s.createOscillator();c.type="sine",c.frequency.setValueAtTime(l*2,a);let p=s.createGain();p.gain.setValueAtTime(.24,a),p.gain.exponentialRampToValueAtTime(.01,a+Math.min(n*.45,.55));let m=s.createBiquadFilter();m.type="lowpass",m.frequency.setValueAtTime(Math.min(5200,l*6.5),a),m.frequency.exponentialRampToValueAtTime(Math.max(480,l*1.6),a+n*.85);let u=s.createGain();u.gain.setValueAtTime(1e-4,a),u.gain.linearRampToValueAtTime(i,a+.012),u.gain.exponentialRampToValueAtTime(i*.32,a+Math.min(.28,n*.4)),u.gain.exponentialRampToValueAtTime(1e-4,a+n),d.connect(m),c.connect(p),p.connect(m),m.connect(u),this.connectWithPan(e,u,r),this.trackSource(e,d),this.trackSource(e,c),d.start(a),c.start(a),d.stop(a+n+.06),c.stop(a+n+.06)}playPadChord(e,t,a,n,i=.032,r=720,s=.55,l=!1){if(!this.ctx||e.stopped)return;let d=this.ctx,c=d.createBiquadFilter();c.type="lowpass",c.Q.setValueAtTime(l?1.8:.7,a),c.frequency.setValueAtTime(Math.max(240,r*.65),a),c.frequency.linearRampToValueAtTime(r,a+Math.min(n*.45,1.4)),c.frequency.linearRampToValueAtTime(Math.max(240,r*.72),a+n);let p=d.createGain();p.gain.setValueAtTime(1e-4,a),p.gain.linearRampToValueAtTime(i,a+Math.min(s,n*.4)),p.gain.setValueAtTime(i*.9,a+Math.max(s,n*.65)),p.gain.exponentialRampToValueAtTime(1e-4,a+n+.25),c.connect(p),p.connect(e.bus),t.forEach((m,u)=>{let h=dn(m),g=l?[-8,8]:[-4,4];for(let f of g){let b=d.createOscillator();b.type=l?"sawtooth":u===0?"sine":"triangle",b.frequency.setValueAtTime(h,a),b.detune.setValueAtTime(f,a);let y=d.createGain();y.gain.setValueAtTime(1/(t.length*1.6),a),b.connect(y),y.connect(c),this.trackSource(e,b),b.start(a),b.stop(a+n+.35)}})}playFlute(e,t,a,n,i=.068,r=.08){if(!this.ctx||e.stopped)return;let s=this.ctx,l=dn(t),d=s.createOscillator();d.type="triangle",d.frequency.setValueAtTime(l*.992,a),d.frequency.exponentialRampToValueAtTime(l,a+.045);let c=s.createOscillator();c.type="sine",c.frequency.setValueAtTime(l,a);let p=s.createGain();p.gain.setValueAtTime(.42,a);let m=s.createOscillator();m.type="sine",m.frequency.setValueAtTime(5.1,a);let u=s.createGain();u.gain.setValueAtTime(1e-4,a),u.gain.linearRampToValueAtTime(Math.min(7,l*.008),a+Math.min(.28,n*.5)),m.connect(u),u.connect(d.frequency),u.connect(c.frequency);let h=s.createBiquadFilter();h.type="lowpass",h.frequency.setValueAtTime(Math.min(2600,l*3.1),a);let g=s.createGain();if(g.gain.setValueAtTime(1e-4,a),g.gain.linearRampToValueAtTime(i,a+.065),g.gain.setValueAtTime(i*.85,a+Math.max(.08,n*.72)),g.gain.exponentialRampToValueAtTime(1e-4,a+n+.08),d.connect(h),c.connect(p),p.connect(h),h.connect(g),this.connectWithPan(e,g,r),this.noiseBuffer){let f=s.createBufferSource();f.buffer=this.noiseBuffer;let b=s.createBiquadFilter();b.type="bandpass",b.frequency.setValueAtTime(Math.min(3200,l*2.2),a),b.Q.setValueAtTime(3.2,a);let y=s.createGain();y.gain.setValueAtTime(1e-4,a),y.gain.linearRampToValueAtTime(i*.22,a+.02),y.gain.exponentialRampToValueAtTime(1e-4,a+.09),f.connect(b),b.connect(y),this.connectWithPan(e,y,r),this.trackSource(e,f),f.start(a,Math.random()*2,.11)}this.trackSource(e,d),this.trackSource(e,c),this.trackSource(e,m),d.start(a),c.start(a),m.start(a),d.stop(a+n+.14),c.stop(a+n+.14),m.stop(a+n+.14)}playBell(e,t,a,n,i=.036,r=0){if(!this.ctx||e.stopped)return;let s=this.ctx,l=dn(t),d=s.createOscillator();d.type="sine",d.frequency.setValueAtTime(l,a);let c=s.createOscillator();c.type="sine",c.frequency.setValueAtTime(l*2,a);let p=s.createGain();p.gain.setValueAtTime(1e-4,a),p.gain.linearRampToValueAtTime(i,a+.008),p.gain.exponentialRampToValueAtTime(1e-4,a+n);let m=s.createGain();m.gain.setValueAtTime(1e-4,a),m.gain.linearRampToValueAtTime(i*.28,a+.006),m.gain.exponentialRampToValueAtTime(1e-4,a+n*.45),d.connect(p),c.connect(m),this.connectWithPan(e,p,r),this.connectWithPan(e,m,r),this.trackSource(e,d),this.trackSource(e,c),d.start(a),c.start(a),d.stop(a+n+.06),c.stop(a+n+.06)}playPluck(e,t,a,n,i=.056,r=0,s=2400){if(!this.ctx||e.stopped)return;let l=this.ctx,d=dn(t),c=l.createOscillator();c.type="sawtooth",c.frequency.setValueAtTime(d,a);let p=l.createOscillator();p.type="triangle",p.frequency.setValueAtTime(d,a);let m=l.createGain();m.gain.setValueAtTime(.6,a);let u=l.createBiquadFilter();u.type="lowpass",u.Q.setValueAtTime(1.4,a),u.frequency.setValueAtTime(Math.min(4800,s),a),u.frequency.exponentialRampToValueAtTime(Math.max(240,d*1.25),a+n*.72);let h=l.createGain();h.gain.setValueAtTime(1e-4,a),h.gain.linearRampToValueAtTime(i,a+.007),h.gain.exponentialRampToValueAtTime(1e-4,a+n),c.connect(u),p.connect(m),m.connect(u),u.connect(h),this.connectWithPan(e,h,r),this.trackSource(e,c),this.trackSource(e,p),c.start(a),p.start(a),c.stop(a+n+.05),p.stop(a+n+.05)}playBass(e,t,a,n,i=.075,r=!1){if(!this.ctx||e.stopped)return;let s=this.ctx,l=dn(t),d=s.createOscillator();d.type=r?"sawtooth":"triangle",d.frequency.setValueAtTime(l,a);let c=s.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(r?620:280,a),r&&c.frequency.exponentialRampToValueAtTime(190,a+n*.85);let p=s.createGain();p.gain.setValueAtTime(1e-4,a),p.gain.linearRampToValueAtTime(i,a+.015),p.gain.exponentialRampToValueAtTime(1e-4,a+n),d.connect(c),c.connect(p),p.connect(e.bus),this.trackSource(e,d),d.start(a),d.stop(a+n+.06)}playBrassLead(e,t,a,n,i=.068,r=0){if(!this.ctx||e.stopped)return;let s=this.ctx,l=dn(t),d=s.createBiquadFilter();d.type="lowpass",d.Q.setValueAtTime(1.5,a),d.frequency.setValueAtTime(Math.max(520,l*1.4),a),d.frequency.linearRampToValueAtTime(Math.min(3400,l*4.2),a+.09),d.frequency.exponentialRampToValueAtTime(Math.max(460,l*1.9),a+n);let c=s.createGain();c.gain.setValueAtTime(1e-4,a),c.gain.linearRampToValueAtTime(i,a+.055),c.gain.setValueAtTime(i*.84,a+Math.max(.08,n*.72)),c.gain.exponentialRampToValueAtTime(1e-4,a+n+.09),d.connect(c),this.connectWithPan(e,c,r);for(let p of[-6,6]){let m=s.createOscillator();m.type="sawtooth",m.frequency.setValueAtTime(l,a),m.detune.setValueAtTime(p,a);let u=s.createGain();u.gain.setValueAtTime(.45,a),m.connect(u),u.connect(d),this.trackSource(e,m),m.start(a),m.stop(a+n+.14)}}playDrum(e,t,a,n=.08){if(!this.ctx||e.stopped)return;let i=this.ctx;if(a==="kick"){let r=i.createOscillator();r.type="sine",r.frequency.setValueAtTime(118,t),r.frequency.exponentialRampToValueAtTime(42,t+.19);let s=i.createGain();s.gain.setValueAtTime(1e-4,t),s.gain.linearRampToValueAtTime(n,t+.008),s.gain.exponentialRampToValueAtTime(1e-4,t+.24),r.connect(s),s.connect(e.bus),this.trackSource(e,r),r.start(t),r.stop(t+.26)}else if(this.noiseBuffer){let r=i.createBufferSource();r.buffer=this.noiseBuffer;let s=i.createBiquadFilter();s.type="bandpass",s.frequency.setValueAtTime(1600,t),s.Q.setValueAtTime(1.1,t);let l=i.createGain();l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime(n,t+.006),l.gain.exponentialRampToValueAtTime(1e-4,t+.11),r.connect(s),s.connect(l),l.connect(e.bus),this.trackSource(e,r),r.start(t,Math.random()*2.5,.13)}}startWindBed(e,t,a,n,i=0){if(!this.ctx||!this.noiseBuffer||e.stopped)return;let r=this.ctx,s=r.currentTime,l=r.createBufferSource();l.buffer=this.noiseBuffer,l.loop=!0;let d=r.createBiquadFilter();d.type="bandpass",d.frequency.setValueAtTime((a+n)*.5,s),d.Q.setValueAtTime(1.8,s);let c=r.createOscillator();c.type="sine",c.frequency.setValueAtTime(.11+Math.random()*.06,s);let p=r.createGain();p.gain.setValueAtTime((n-a)*.5,s),c.connect(p),p.connect(d.frequency);let m=r.createGain();m.gain.setValueAtTime(1e-4,s),m.gain.linearRampToValueAtTime(t,s+1.8);let u=r.createOscillator();u.type="sine",u.frequency.setValueAtTime(.075+Math.random()*.04,s);let h=r.createGain();h.gain.setValueAtTime(t*.42,s),u.connect(h),h.connect(m.gain),l.connect(d),d.connect(m),this.connectWithPan(e,m,i),this.trackSource(e,l),this.trackSource(e,c),this.trackSource(e,u),l.start(s,Math.random()*2.5),c.start(s),u.start(s)}scheduleDistantThunder(e){let t=()=>{let a=13500+Math.random()*11e3,n=window.setTimeout(()=>{if(!this.isSessionActive(e)||!this.ctx||!this.noiseBuffer)return;let i=this.ctx,r=i.currentTime,s=3.8+Math.random()*1.6,l=(Math.random()-.5)*.9,d=i.createBufferSource();d.buffer=this.noiseBuffer;let c=i.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(210,r),c.frequency.exponentialRampToValueAtTime(72,r+s);let p=i.createOscillator();p.type="sine",p.frequency.setValueAtTime(54+Math.random()*10,r),p.frequency.exponentialRampToValueAtTime(34,r+s*.9);let m=i.createGain();m.gain.setValueAtTime(1e-4,r),m.gain.linearRampToValueAtTime(.036,r+.55),m.gain.exponentialRampToValueAtTime(1e-4,r+s);let u=i.createGain();u.gain.setValueAtTime(1e-4,r),u.gain.linearRampToValueAtTime(.075,r+.48),u.gain.linearRampToValueAtTime(.032,r+1.35),u.gain.linearRampToValueAtTime(.052,r+1.9),u.gain.exponentialRampToValueAtTime(1e-4,r+s),d.connect(c),c.connect(u),p.connect(m),this.connectWithPan(e,u,l),this.connectWithPan(e,m,l),this.trackSource(e,d),this.trackSource(e,p),d.start(r,Math.random()*1.5,s+.1),p.start(r),p.stop(r+s+.1),t()},a);e.ambientTimers.push(n)};t()}runTitle(e){let t=.39473684210526316,a=t*8,n=[0,2,1,3,4,2,3,1];this.startWindBed(e,.012,320,680,0),this.startLookahead(e,t,64,(i,r)=>{let s=Math.floor(i/8),l=i%8,d=Xd[s];l===0&&(this.playPadChord(e,d.notes.slice(0,4),r,a*1.08,.052,680,.72,!1),this.playBass(e,d.root,r,a*.92,.058,!1));let c=n[l]%d.notes.length,p=d.notes[c]+(l===4?12:0),m=(c-2)*.24,u=l===0?.068:l===4?.062:.046;this.playHarp(e,p,r,t*3.8,u,m);let h=Yd.find(g=>g.step===i);h&&this.playBell(e,h.midi,r,h.durSteps*t*1.2,h.gain??.03,s%2?.35:-.35)})}runMorning(e){let n=[0,1,2,4,3,2,1,2];this.startWindBed(e,.022,380,920,-.2),this.startLookahead(e,.3125,64,(i,r)=>{let s=Math.floor(i/8),l=i%8,d=Zd[s];l===0?(this.playPadChord(e,d.notes.slice(0,4),r,2.5*1.04,.034,860,.48,!1),this.playBass(e,d.root,r,.3125*3.6,.065,!1)):l===4&&this.playBass(e,d.root+7,r,.3125*3.2,.044,!1);let c=n[l]%d.notes.length,p=d.notes[c]+(l===3||l===7?12:0),m=-.32+c*.16,u=l===0?.06:l===4?.052:.04;this.playHarp(e,p,r,.3125*3.1,u,m);let h=Jd.find(g=>g.step===i);h&&this.playFlute(e,h.midi,r,h.durSteps*.3125*.96,h.gain??.07,.1)})}runBreezy(e){let t=.3409090909090909,a=t*8;this.startWindBed(e,.042,240,780,-.35),this.startWindBed(e,.024,620,1420,.35),this.scheduleDistantThunder(e),this.startLookahead(e,t,64,(n,i)=>{let r=Math.floor(n/8),s=n%8,l=Qd[r];s===0&&(this.playPadChord(e,l.notes.slice(0,4),i,a*1.12,.04,610,.68,!1),this.playBass(e,l.root,i,a*.88,.062,!1));let d=ec.find(p=>p.step===n);if(d)this.playPluck(e,d.midi,i,d.durSteps*t*1.45,d.gain??.056,(n%4-1.5)*.22,2300);else if(s===4){let p=l.notes[1]+12;this.playHarp(e,p,i,t*4,.028,.26)}let c=tc.find(p=>p.step===n);c&&this.playFlute(e,c.midi,i,c.durSteps*t*1.05,c.gain??.036,-.22)})}runSunset(e){let t=.2542372881355932,a=t*8,n=[0,2,1,3,2,0,3,2];this.startWindBed(e,.015,220,560,0),this.startLookahead(e,t,64,(i,r)=>{let s=Math.floor(i/8),l=i%8,d=ac[s];l===0&&this.playPadChord(e,d.notes,r,a*1.02,s===3||s===7?.062:.05,s===3||s===7?1280:960,.32,!0);let c=l%2===1?12:0,p=l===0||l===4?.095:.062;this.playBass(e,d.root+c,r,t*.88,p,!0);let m=n[l]%d.notes.length,u=d.notes[m]+(l===3||l===6?12:0),h=l===0||l===3||l===6?.054:.036;this.playPluck(e,u,r,t*1.65,h,(m-1.5)*.28,3100),(l===0||l===4||s%2===1&&l===6)&&this.playDrum(e,r,"kick",l===0?.095:.062),(l===2||l===6)&&this.playDrum(e,r,"brush",.034);let g=nc.find(f=>f.step===i);g&&this.playBrassLead(e,g.midi,r,g.durSteps*t*.94,g.gain??.068,.04)})}runVictory(e){if(!this.ctx)return;let t=this.ctx.currentTime+.04,a=[{t:0,notes:[60,65,69],dur:.22,peak:.062},{t:.16,notes:[65,69,72],dur:.24,peak:.068},{t:.34,notes:[69,72,77],dur:.52,peak:.074},{t:.88,notes:[62,65,70,74],dur:.42,peak:.066},{t:1.28,notes:[64,67,72,76],dur:.48,peak:.07},{t:1.78,notes:[62,65,69,74],dur:.46,peak:.068},{t:2.24,notes:[62,67,70,74],dur:.44,peak:.068},{t:2.68,notes:[64,67,72,79],dur:.56,peak:.072},{t:3.24,notes:[53,60,65,69,76,77],dur:4.8,peak:.078}];for(let r of a)if(this.playPadChord(e,r.notes,t+r.t,r.dur,r.peak,1650,.06,r.t<3.2),(r.t===.34||r.t===3.24)&&this.playDrum(e,t+r.t,"kick",.085),r.t>=.34){let s=r.notes[r.notes.length-1];this.playBrassLead(e,s,t+r.t,Math.min(r.dur,1.4),.058,.06)}let n=[53,60,64,65,69,72,76,77,81,84];n.forEach((r,s)=>{this.playHarp(e,r,t+3.26+s*.075,2.2,.052,(s/n.length-.5)*.8)});let i=window.setTimeout(()=>{if(!this.isSessionActive(e)||!this.ctx)return;let r=[{root:41,notes:[53,60,64,69,72]},{root:41,notes:[53,62,67,71,76]},{root:48,notes:[55,60,64,67,71]},{root:41,notes:[53,60,64,69,71]}];this.startLookahead(e,1.25,16,(s,l)=>{let d=Math.floor(s/4),c=s%4,p=r[d];c===0&&(this.playPadChord(e,p.notes.slice(0,4),l,5.4,.044,760,.9,!1),this.playBass(e,p.root,l,4.6,.045,!1));let m=p.notes[(c+d)%p.notes.length]+12;this.playBell(e,m,l+.12,2.4,.024,c%2===0?-.35:.35)})},5200);e.ambientTimers.push(i)}runDefeat(e){if(!this.ctx)return;let t=this.ctx.currentTime+.06;this.startWindBed(e,.02,180,460,0),[{t:0,notes:[50,53,57,62],bass:38,top:74,dur:2.3},{t:2.1,notes:[48,53,57,60],bass:36,top:72,dur:2.3},{t:4.2,notes:[46,53,57,62],bass:34,top:70,dur:2.3},{t:6.3,notes:[45,52,57,62],bass:33,top:69,dur:2.1},{t:8.2,notes:[45,52,55,61],bass:33,top:67,dur:2.1},{t:10.1,notes:[43,50,53,58],bass:31,top:65,dur:2.3},{t:12.2,notes:[40,50,55,58],bass:28,top:64,dur:2.2},{t:14.2,notes:[50,53,57,64],bass:38,top:62,dur:5.5}].forEach((i,r)=>{this.playPadChord(e,i.notes,t+i.t,i.dur,.048,490,.52,!1),this.playBass(e,i.bass,t+i.t,i.dur*.92,.06,!1),this.playFlute(e,i.top,t+i.t+.14,i.dur*.85,.052,r%2===0?-.15:.15),this.playHarp(e,i.notes[2]+12,t+i.t+.55,2.4,.032,.25)});let n=window.setTimeout(()=>{this.isSessionActive(e)&&this.startLookahead(e,2.6,8,(i,r)=>{(i===0||i===4)&&(this.playPadChord(e,[50,57,62],r,10.8,.03,380,1.4,!1),this.playBass(e,38,r,9.6,.042,!1));let s=[69,65,64,62];i%2===0&&this.playHarp(e,s[i/2%s.length],r+.4,3,.024,i%4===0?-.25:.25)})},18200);e.ambientTimers.push(n)}};var Gi="./assets/bg/sky-clouds-juno.jpg",ul=["./assets/bg/title-mural-juno.jpg","./assets/bg/world-map-juno.jpg"],Js=["./assets/bg/stage1-penhasco-clean.jpg","./assets/bg/stage2-ponte-clean.jpg","./assets/bg/stage3-altar-clean.jpg"],eo={stone:"./assets/textures/stone-top.png",grass:"./assets/textures/grass-top.png",sand:"./assets/textures/sand-top.png",water:"./assets/textures/water-top.png",cliff:"./assets/textures/cliff-side.png"},ml=["stone","grass","cliff"],pn={knight:"./assets/sprites/knight.png",archer:"./assets/sprites/archer.png",priestess:"./assets/sprites/priestess.png",swordsman:"./assets/sprites/swordsman.png","archer-novice":"./assets/sprites/archer-novice.png",acolyte:"./assets/sprites/acolyte.png",templar:"./assets/sprites/templar.png",monk:"./assets/sprites/monk.png",druid:"./assets/sprites/druid.png","druid-wolf":"./assets/sprites/druid-wolf.png","druid-bear":"./assets/sprites/druid-bear.png",thief:"./assets/sprites/thief.png",assassin:"./assets/sprites/assassin.png",corsair:"./assets/sprites/corsair.png",mage:"./assets/sprites/mage.png",wizard:"./assets/sprites/wizard.png",alchemist:"./assets/sprites/alchemist.png","harpy-wind":"./assets/sprites/harpy-wind.png","harpy-claw":"./assets/sprites/harpy-claw.png","harpy-storm":"./assets/sprites/harpy-storm.png","harpy-queen":"./assets/sprites/harpy-queen.png","stone-golem":"./assets/sprites/stone-golem.png","cloud-mage":"./assets/sprites/cloud-mage.png","shield-warden":"./assets/sprites/shield-warden.png"},to=pn,hl=["swordsman","archer-novice","acolyte","thief","mage"],ao={pillar:"./assets/props/pillar.png","pillar-broken":"./assets/props/pillar-broken.png",crate:"./assets/props/crate.png",barrel:"./assets/props/barrel.png","barrel-explosive":"./assets/props/barrel-explosive.png","grass-tuft":"./assets/props/grass-tuft.png",boulder:"./assets/props/boulder.png",shrine:"./assets/props/shrine.png"},fl=["crate","barrel","barrel-explosive","shrine"],jt={knight:"./assets/portraits/knight.png",archer:"./assets/portraits/archer.png",priestess:"./assets/portraits/priestess.png",swordsman:"./assets/portraits/swordsman.png","archer-novice":"./assets/portraits/archer-novice.png",acolyte:"./assets/portraits/acolyte.png",templar:"./assets/portraits/templar.png",monk:"./assets/portraits/monk.png",druid:"./assets/portraits/druid.png","druid-wolf":"./assets/portraits/druid-wolf.png","druid-bear":"./assets/portraits/druid-bear.png",thief:"./assets/portraits/thief.png",assassin:"./assets/portraits/assassin.png",corsair:"./assets/portraits/corsair.png",mage:"./assets/portraits/mage.png",wizard:"./assets/portraits/wizard.png",alchemist:"./assets/portraits/alchemist.png","harpy-wind":"./assets/portraits/harpy-wind.png","harpy-claw":"./assets/portraits/harpy-claw.png","harpy-storm":"./assets/portraits/harpy-storm.png","harpy-queen":"./assets/portraits/harpy-queen.png","stone-golem":"./assets/portraits/stone-golem.png","cloud-mage":"./assets/portraits/cloud-mage.png","shield-warden":"./assets/portraits/shield-warden.png"},gl=new WeakMap;function un(o){let e=gl.get(o);return e||(e={stageInFlight:new Map,spriteInFlight:new Map,textureInFlight:new Map,propInFlight:new Map,essentialInFlight:null,remainingInFlight:null,attemptedStages:new Set,attemptedSprites:new Set,attemptedTextures:new Set,attemptedProps:new Set,countedKeys:new Set},gl.set(o,e)),e}function cn(o){return!!(o&&o.complete&&o.naturalWidth>0)}function Qs(o){let e=document.createElement("canvas");e.width=o.naturalWidth||256,e.height=o.naturalHeight||256;let t=e.getContext("2d");return!t||o.naturalWidth===0||o.naturalHeight===0||(t.drawImage(o,0,0),t.globalCompositeOperation="source-in",t.fillStyle="#fff9eb",t.fillRect(0,0,e.width,e.height),t.globalCompositeOperation="source-over"),e}function ic(o){return new Promise(e=>{let t=new Image;t.onload=()=>e(t),t.onerror=()=>e(t),t.src=o})}function It(o,e,t,a){e.countedKeys.has(t)||(e.countedKeys.add(t),o.loadedCount++,o.totalCount<o.loadedCount&&(o.totalCount=o.loadedCount),a?.(o.loadedCount,o.totalCount))}function Vi(o,e,t,a,n,i){let r=o[a];if(cn(r))return i?.(r,!0),Promise.resolve(r);let s=e.get(a);if(s)return s;let l=ic(n).then(d=>(o[a]=d,i?.(d,!1),t.add(a),d)).finally(()=>{e.delete(a)});return e.set(a,l),l}function no(o,e){let t=un(o);return Vi(o.textures,t.textureInFlight,t.attemptedTextures,e,eo[e])}function io(o,e){let t=un(o);return Vi(o.props,t.propInFlight,t.attemptedProps,e,ao[e])}async function bl(o){if(cn(o.bg))return o.bg;let e=await ca(o,Gi);return e&&(o.bg=e),o.bg}function xl(){return{bg:new Image,stageBgs:{},textures:{},sprites:{},spriteFlashes:{},props:{},portraits:{...jt},ready:!1,loadedCount:0,totalCount:0}}async function ai(o,e){let t=to[e];if(!t){let n=new Image;return o.sprites[e]=n,o.spriteFlashes[e]=Qs(n),n}let a=un(o);return Vi(o.sprites,a.spriteInFlight,a.attemptedSprites,e,t,(n,i)=>{(!i||!o.spriteFlashes[e])&&(o.spriteFlashes[e]=Qs(n))})}async function ca(o,e){if(!e)return null;let t=un(o);return Vi(o.stageBgs,t.stageInFlight,t.attemptedStages,e,e)}async function yl(o,e){let t=o??xl(),a=un(t);if(a.essentialInFlight)return a.essentialInFlight;let n=ul.length+hl.length+ml.length+fl.length;t.totalCount=Math.max(t.totalCount,n);let i=(async()=>{let r=[];for(let s of ul)r.push(ca(t,s).then(()=>{It(t,a,`stage:${s}`,e)}));for(let s of hl)r.push(ai(t,s).then(()=>{It(t,a,`sprite:${s}`,e)}));for(let s of ml)r.push(no(t,s).then(()=>{It(t,a,`tex:${s}`,e)}));for(let s of fl)r.push(io(t,s).then(()=>{It(t,a,`prop:${s}`,e)}));return await Promise.all(r),t.ready=!0,t})().finally(()=>{a.essentialInFlight=null});return a.essentialInFlight=i,i}async function so(o,e){let t=un(o);if(t.remainingInFlight)return t.remainingInFlight;let a=(async()=>{let n=Object.keys(eo),i=Object.keys(ao),r=Object.keys(to),s=n.filter(h=>!cn(o.textures[h])&&!t.attemptedTextures.has(h)),l=i.filter(h=>!cn(o.props[h])&&!t.attemptedProps.has(h)),d=r.filter(h=>{let g=cn(o.sprites[h]);return g&&!o.spriteFlashes[h]&&(o.spriteFlashes[h]=Qs(o.sprites[h])),!g&&!t.attemptedSprites.has(h)}),c=!cn(o.bg)&&!t.attemptedStages.has(Gi),p=Js.filter(h=>!cn(o.stageBgs[h])&&!t.attemptedStages.has(h)),m=s.length+l.length+d.length+(c?1:0)+p.length;if(m===0){o.ready=!0;return}o.totalCount=Math.max(o.totalCount,t.countedKeys.size+m);let u=[];for(let h of d)u.push(ai(o,h).then(()=>{It(o,t,`sprite:${h}`,e)}));for(let h of s)u.push(no(o,h).then(()=>{It(o,t,`tex:${h}`,e)}));for(let h of l)u.push(io(o,h).then(()=>{It(o,t,`prop:${h}`,e)}));c&&u.push(bl(o).then(()=>{It(o,t,`bg:${Gi}`,e)})),await Promise.all(u),p.length>0&&await Promise.all(p.map(h=>ca(o,h).then(()=>{It(o,t,`stage:${h}`,e)}))),o.ready=!0})().finally(()=>{t.remainingInFlight=null});return t.remainingInFlight=a,a}async function vl(o){let e=xl(),t=Object.keys(eo),a=Object.keys(to),n=Object.keys(ao);e.totalCount=1+Js.length+t.length+a.length+n.length;let i=un(e),r=[];r.push(bl(e).then(()=>{It(e,i,`bg:${Gi}`,o)}));for(let s of Js)r.push(ca(e,s).then(()=>{It(e,i,`stage:${s}`,o)}));for(let s of t)r.push(no(e,s).then(()=>{It(e,i,`tex:${s}`,o)}));for(let s of a)r.push(ai(e,s).then(()=>{It(e,i,`sprite:${s}`,o)}));for(let s of n)r.push(io(e,s).then(()=>{It(e,i,`prop:${s}`,o)}));return await Promise.all(r),e.ready=!0,e}var ni={morning:{skyWashTop:"rgba(255, 246, 214, 0.08)",skyWashMid:"rgba(214, 234, 255, 0.02)",skyWashBot:"rgba(186, 214, 242, 0.07)",horizonGlow:"rgba(255, 241, 192, 0.24)",horizonY:.56,horizonSpan:.34,rimGlowColor:"rgba(255, 238, 178, 0.16)",cloudFarRGB:[255,250,238],cloudMidTopRGB:[255,248,226],cloudMidBotRGB:[176,194,220],fogRGB:[248,246,236],rayColorStart:"rgba(255, 240, 186, 0.42)",rayColorMid:"rgba(255, 228, 152, 0.14)",rayColorEnd:"rgba(255, 224, 148, 0)",sunBloomInner:"rgba(255, 246, 206, 0.30)",sunBloomMid:"rgba(255, 228, 156, 0.09)",moteRGB:[255,248,214],moteAltRGB:[255,222,134],featherPrimary:"#fcf7ea",featherSecondary:"#f7dfa0",featherQuill:"rgba(168, 144, 102, 0.48)",petalColors:["#fff6d6","#fae0a2","#f7f2e6"],filmicTopLeft:"rgba(255, 236, 176, 0.055)",filmicBotRight:"rgba(34, 58, 92, 0.065)",vignetteColor:"rgba(16, 26, 44, 0.28)",vignetteInner:.34,vignetteOuter:.78,birdColor:"rgba(54, 70, 96, 0.62)",waterCausticColor:"rgba(202, 250, 255, 0.42)",waterHighlightColor:"rgba(255, 252, 230, 0.66)",sprayTintRGB:[244,252,255]},breezy:{skyWashTop:"rgba(72, 114, 162, 0.18)",skyWashMid:"rgba(116, 160, 204, 0.08)",skyWashBot:"rgba(64, 98, 140, 0.16)",horizonGlow:"rgba(168, 216, 244, 0.20)",horizonY:.58,horizonSpan:.32,rimGlowColor:"rgba(176, 226, 252, 0.12)",cloudFarRGB:[204,226,246],cloudMidTopRGB:[226,242,255],cloudMidBotRGB:[92,122,160],fogRGB:[212,230,244],rayColorStart:"rgba(206, 240, 255, 0.38)",rayColorMid:"rgba(144, 210, 244, 0.12)",rayColorEnd:"rgba(128, 198, 236, 0)",sunBloomInner:"rgba(206, 242, 255, 0.22)",sunBloomMid:"rgba(142, 202, 238, 0.07)",moteRGB:[222,244,255],moteAltRGB:[152,214,246],featherPrimary:"#e6f3fc",featherSecondary:"#b9daf0",featherQuill:"rgba(76, 108, 138, 0.45)",petalColors:["#e0f2fe","#bae6fd","#cbd5e1"],filmicTopLeft:"rgba(182, 226, 252, 0.045)",filmicBotRight:"rgba(18, 36, 68, 0.11)",vignetteColor:"rgba(12, 22, 42, 0.38)",vignetteInner:.31,vignetteOuter:.76,birdColor:"rgba(42, 62, 88, 0.52)",waterCausticColor:"rgba(196, 244, 255, 0.46)",waterHighlightColor:"rgba(232, 250, 255, 0.68)",sprayTintRGB:[224,244,255]},sunset:{skyWashTop:"rgba(98, 46, 92, 0.16)",skyWashMid:"rgba(228, 118, 76, 0.11)",skyWashBot:"rgba(74, 34, 72, 0.18)",horizonGlow:"rgba(255, 168, 92, 0.32)",horizonY:.54,horizonSpan:.38,rimGlowColor:"rgba(255, 164, 96, 0.24)",cloudFarRGB:[255,198,164],cloudMidTopRGB:[255,206,128],cloudMidBotRGB:[122,58,104],fogRGB:[255,208,180],rayColorStart:"rgba(255, 192, 104, 0.50)",rayColorMid:"rgba(248, 116, 86, 0.18)",rayColorEnd:"rgba(194, 72, 92, 0)",sunBloomInner:"rgba(255, 194, 102, 0.36)",sunBloomMid:"rgba(244, 112, 76, 0.13)",moteRGB:[255,226,138],moteAltRGB:[255,146,82],featherPrimary:"#ffe3bc",featherSecondary:"#fca88a",featherQuill:"rgba(128, 62, 58, 0.45)",petalColors:["#ffda85","#ff9f72","#ffb89e"],filmicTopLeft:"rgba(255, 182, 98, 0.085)",filmicBotRight:"rgba(42, 16, 56, 0.13)",vignetteColor:"rgba(28, 12, 34, 0.42)",vignetteInner:.3,vignetteOuter:.75,birdColor:"rgba(72, 32, 58, 0.58)",waterCausticColor:"rgba(255, 222, 178, 0.42)",waterHighlightColor:"rgba(255, 240, 192, 0.70)",sprayTintRGB:[255,232,214]}},ta=Math.PI*2,sc=32,wl=96;function qn(o,e,t){return o<e?e:o>t?t:o}function ee(o){let e=Math.imul(o^2654435769,2246822507);return e=Math.imul(e^e>>>13,3266489909),((e^e>>>16)>>>0)/4294967296}function Ui(o,e,t){let a=Math.imul(o|0,374761393)+Math.imul(e|0,668265263)+Math.imul(t|0,1442695041);return a=Math.imul(a^a>>>13,1274126177),((a^a>>>16)>>>0)/4294967296}function Ma(o,e,t,a,n){let i=document.createElement("canvas");i.width=o,i.height=o;let r=i.getContext("2d");if(r){let s=o*.5,l=r.createRadialGradient(s,s,o*.02,s,s,s);l.addColorStop(0,`rgba(${e[0]}, ${e[1]}, ${e[2]}, ${t})`),l.addColorStop(a,`rgba(${e[0]}, ${e[1]}, ${e[2]}, ${n})`),l.addColorStop(1,`rgba(${e[0]}, ${e[1]}, ${e[2]}, 0)`),r.fillStyle=l,r.fillRect(0,0,o,o)}return i}function oc(o){let e=document.createElement("canvas");e.width=o,e.height=o;let t=e.getContext("2d");if(t){let a=o*.5,n=t.createRadialGradient(a,a,0,a,a,a*.8);n.addColorStop(0,"rgba(255, 255, 255, 0.95)"),n.addColorStop(.28,"rgba(255, 255, 255, 0.42)"),n.addColorStop(1,"rgba(255, 255, 255, 0)"),t.fillStyle=n,t.fillRect(0,0,o,o),t.fillStyle="rgba(255, 255, 255, 0.95)",t.beginPath();let i=a*.92,r=a*.14;for(let s=0;s<8;s++){let l=s*Math.PI/4,d=s%2===0?i:r,c=a+Math.cos(l)*d,p=a+Math.sin(l)*d;s===0?t.moveTo(c,p):t.lineTo(c,p)}t.closePath(),t.fill()}return e}function rc(o,e,t,a,n){let i=document.createElement("canvas");i.width=o,i.height=e;let r=i.getContext("2d");if(!r)return i;let s=r.createLinearGradient(0,0,0,e);s.addColorStop(0,t),s.addColorStop(.45,a),s.addColorStop(1,n),r.fillStyle=s;let l=12,d=o*.5;for(let c=0;c<l;c++){let p=1-c/l,m=o*(.04+.17*p),u=o*(.08+.42*p);r.globalAlpha=.16*(.55+.45*(1-p)),r.beginPath(),r.moveTo(d-m,0),r.lineTo(d+m,0),r.lineTo(d+u,e),r.lineTo(d-u,e),r.closePath(),r.fill()}return r.globalAlpha=1,i}function kl(o,e){let t=[];return e?(t.push({ox:.03,oy:.16,rx:.42,ry:.28,isHighlight:!1}),t.push({ox:-.22+(ee(o+1)-.5)*.06,oy:.14,rx:.28,ry:.23,isHighlight:!1}),t.push({ox:.24+(ee(o+2)-.5)*.06,oy:.17,rx:.26,ry:.21,isHighlight:!1}),t.push({ox:-.1+(ee(o+3)-.5)*.08,oy:-.09,rx:.3,ry:.26,isHighlight:!0}),t.push({ox:.14+(ee(o+4)-.5)*.08,oy:-.03,rx:.26,ry:.22,isHighlight:!0})):(t.push({ox:0,oy:0,rx:.48,ry:.26,isHighlight:!0}),t.push({ox:-.28,oy:.04,rx:.28,ry:.18,isHighlight:!0}),t.push({ox:.28,oy:-.03,rx:.3,ry:.19,isHighlight:!0})),t}var Wi=class{constructor(){S(this,"width",1280);S(this,"height",720);S(this,"lastTheme","morning");S(this,"hasDOM",typeof document<"u");S(this,"farClouds",[]);S(this,"midClouds",[]);S(this,"fogBands",[]);S(this,"godRays",[]);S(this,"birds",[]);S(this,"windStreaks",[]);S(this,"bgParticles",[]);S(this,"fgParticles",[]);S(this,"wfPuffs",[]);S(this,"wfDrops",[]);S(this,"lightningCooldown",4.6);S(this,"lightningT",-1);S(this,"lightningDur",.72);S(this,"lightningX",.35);S(this,"lightningY",.22);S(this,"lightningIntensity",0);S(this,"themeStamps",new Map);S(this,"sparkleStamp",null);S(this,"whiteSprayStamp",null);S(this,"cachedGrads",null);S(this,"lightningGradCache",null);this.initPools()}initPools(){for(let t=0;t<8;t++)this.farClouds.push({x:-.25+t/8*1.48+(ee(t*11+3)-.5)*.12,y:.06+ee(t*17+5)*.52,w:.32+ee(t*23+7)*.26,h:.09+ee(t*29+11)*.07,speed:.0045+ee(t*31+13)*.0055,alpha:.14+ee(t*37+17)*.12,phase:ee(t*41+19)*ta,lobes:kl(100+t*13,!1)});for(let t=0;t<10;t++){let a=t>=5;this.midClouds.push({x:-.28+t%5/5*1.45+(ee(t*19+43)-.5)*.14,y:a?.62+ee(t*23+47)*.28:.14+ee(t*29+53)*.34,w:a?.3+ee(t*31+59)*.22:.22+ee(t*37+61)*.18,h:a?.16+ee(t*41+67)*.1:.11+ee(t*43+71)*.08,speed:.009+ee(t*47+73)*.011,alpha:a?.26+ee(t*53+79)*.14:.2+ee(t*59+83)*.12,phase:ee(t*61+89)*ta,lobes:kl(300+t*17,!0)})}for(let t=0;t<9;t++)this.fogBands.push({x:-.2+t/9*1.35+(ee(t*13+97)-.5)*.12,y:.78+ee(t*19+101)*.24,w:.36+ee(t*23+103)*.26,h:.14+ee(t*29+107)*.1,speed:.011+ee(t*31+109)*.012,alpha:.18+ee(t*37+113)*.14,bobAmp:.006+ee(t*41+127)*.008,phase:ee(t*43+131)*ta});let e=[[-.08,.16,.56,.16,0],[.08,.11,.58,.22,1.3],[.24,.2,.54,.15,2.7],[.42,.09,.6,.18,4],[.57,.13,.57,.11,5.2]];for(let t=0;t<e.length;t++){let[a,n,i,r,s]=e[t];this.godRays.push({xFrac:a,widthFrac:n,angle:i,baseAlpha:r,driftSpeed:.14+t*.035,driftAmp:.016+t%3*.008,pulseSpeed:.38+t*.09,phase:s})}for(let t=0;t<7;t++){let a=t<4?0:.42;this.birds.push({x:(.18+a+t%4*.042)%1.05,y:(t<4?.16:.27)+(ee(t*17+211)-.5)*.08,scale:.65+ee(t*23+223)*.55,speed:.016+ee(t*29+227)*.011,flapSpeed:3.1+ee(t*31+229)*1.1,glideFreq:.35+ee(t*37+233)*.22,phase:ee(t*41+239)*ta,depthAlpha:.42+ee(t*43+241)*.35,bobAmp:.004+ee(t*47+251)*.004})}for(let t=0;t<16;t++){let a=2.4+ee(t*19+307)*2.2;this.windStreaks.push({x:ee(t*23+311)*1.3-.2,y:.06+ee(t*29+313)*.86,len:.11+ee(t*31+317)*.14,speed:.16+ee(t*37+331)*.18,curveAmp:.008+ee(t*41+337)*.018,curveFreq:1.4+ee(t*43+347)*1.4,thickness:.9+ee(t*47+349)*1.3,life:ee(t*53+353)*a,maxLife:a,phase:ee(t*59+359)*ta})}for(let t=0;t<42;t++){let a=t%5===0;this.bgParticles.push({x:ee(t*11+401),y:ee(t*13+409),size:a?2.4+ee(t*17+419)*1.8:1+ee(t*19+421)*1.8,vx:.004+ee(t*23+431)*.012,vy:-.005-ee(t*29+433)*.012,alpha:.22+ee(t*31+439)*.44,phase:ee(t*37+443)*ta,spinSpeed:.6+ee(t*41+449)*1.1,kind:a?"ember":"mote",tintVariant:t%3})}for(let t=0;t<16;t++){let a=t<7?"feather":t<12?"petal":"bokeh";this.fgParticles.push({x:ee(t*17+503),y:ee(t*19+509),size:a==="bokeh"?14+ee(t*23+521)*16:a==="feather"?9+ee(t*29+523)*7:6+ee(t*31+541)*5,vx:a==="bokeh"?.016+ee(t*37+547)*.018:.018+ee(t*37+547)*.024,vy:a==="feather"?.014+ee(t*41+557)*.014:-.009-ee(t*41+557)*.016,alpha:a==="bokeh"?.14+ee(t*43+563)*.12:.42+ee(t*43+563)*.3,phase:ee(t*47+569)*ta,spinSpeed:.9+ee(t*53+571)*1.2,kind:a,tintVariant:t%3})}for(let t=0;t<10;t++)this.wfPuffs.push({ox:(ee(t*13+601)-.5)*.92,speed:.42+ee(t*17+607)*.34,phase:t/10+ee(t*19+613)*.08,sizeMin:.24+ee(t*23+617)*.16,sizeMax:.58+ee(t*29+619)*.28,riseFrac:.18+ee(t*31+631)*.32,driftAmp:.08+ee(t*37+641)*.12,alpha:.28+ee(t*41+643)*.22});for(let t=0;t<18;t++)this.wfDrops.push({ox:(ee(t*11+701)-.5)*.88,speed:.85+ee(t*13+709)*.72,phase:ee(t*17+719),vx:(ee(t*19+727)-.5)*.34,dropLen:.55+ee(t*23+733)*.78,size:1.4+ee(t*29+739)*2.2,glint:t%4===0})}ensureStamps(e){if(!this.hasDOM)return null;this.sparkleStamp||(this.sparkleStamp=oc(sc)),this.whiteSprayStamp||(this.whiteSprayStamp=Ma(wl,[246,252,255],.78,.45,.26));let t=this.themeStamps.get(e);if(!t){let a=ni[e];t={cloudFar:Ma(128,a.cloudFarRGB,.58,.46,.24),cloudMidTop:Ma(128,a.cloudMidTopRGB,.72,.5,.28),cloudMidBot:Ma(128,a.cloudMidBotRGB,.54,.52,.2),fog:Ma(128,a.fogRGB,.56,.54,.2),mote:Ma(48,a.moteRGB,.96,.34,.36),moteAlt:Ma(48,a.moteAltRGB,.92,.36,.32),bokeh:Ma(64,a.moteRGB,.48,.68,.26),spray:Ma(wl,a.sprayTintRGB,.78,.48,.26),godRay:rc(160,256,a.rayColorStart,a.rayColorMid,a.rayColorEnd)},this.themeStamps.set(e,t)}return t}ensureGradients(e,t,a,n){if(this.cachedGrads&&this.cachedGrads.w===t&&this.cachedGrads.h===a&&this.cachedGrads.theme===n)return this.cachedGrads;let i=ni[n],r=e.createLinearGradient(0,0,0,a);r.addColorStop(0,i.skyWashTop),r.addColorStop(.5,i.skyWashMid),r.addColorStop(1,i.skyWashBot);let s=e.createLinearGradient(0,0,t,a);s.addColorStop(0,i.rimGlowColor.replace(/[\d.]+\)$/,"0.07)")),s.addColorStop(.55,"rgba(0,0,0,0)"),s.addColorStop(1,i.skyWashBot.replace(/[\d.]+\)$/,"0.05)"));let l=a*i.horizonY,d=a*i.horizonSpan,c=e.createLinearGradient(0,l-d,0,l+d);c.addColorStop(0,"rgba(0,0,0,0)"),c.addColorStop(.5,i.horizonGlow),c.addColorStop(1,"rgba(0,0,0,0)");let p=e.createRadialGradient(-t*.04,a*.42,t*.02,-t*.04,a*.42,t*.56);p.addColorStop(0,i.rimGlowColor),p.addColorStop(.55,i.rimGlowColor.replace(/[\d.]+\)$/,"0.05)")),p.addColorStop(1,"rgba(0,0,0,0)");let m=e.createRadialGradient(t*.04,a*.02,8,t*.04,a*.02,Math.max(t,a)*.62);m.addColorStop(0,i.sunBloomInner),m.addColorStop(.38,i.sunBloomMid),m.addColorStop(1,"rgba(0,0,0,0)");let u=e.createLinearGradient(0,0,t,a);u.addColorStop(0,i.filmicTopLeft),u.addColorStop(.48,"rgba(0,0,0,0)"),u.addColorStop(1,i.filmicBotRight);let h=e.createRadialGradient(t*.5,a*.47,Math.max(t,a)*i.vignetteInner,t*.5,a*.5,Math.max(t,a)*i.vignetteOuter);return h.addColorStop(0,"rgba(0,0,0,0)"),h.addColorStop(1,i.vignetteColor),this.cachedGrads={w:t,h:a,theme:n,skyWash:r,skyWashPainted:s,horizon:c,rimGlow:p,sunBloom:m,filmic:u,vignette:h},this.cachedGrads}resize(e,t){let a=Math.max(1,e),n=Math.max(1,t);(a!==this.width||n!==this.height)&&(this.width=a,this.height=n,this.cachedGrads=null,this.lightningGradCache=null)}update(e,t,a){let n=qn(e,0,.1);a!==this.lastTheme&&(this.lastTheme=a,this.lightningT=-1,this.lightningIntensity=0,this.lightningCooldown=4.6);let i=a==="breezy"?2.1:a==="sunset"?.92:1;for(let r=0;r<this.farClouds.length;r++){let s=this.farClouds[r];s.x+=s.speed*i*n,s.x-s.w*.6>1.25&&(s.x=-.25-s.w*.6)}for(let r=0;r<this.midClouds.length;r++){let s=this.midClouds[r];s.x+=s.speed*i*n,s.x-s.w*.6>1.25&&(s.x=-.25-s.w*.6)}for(let r=0;r<this.fogBands.length;r++){let s=this.fogBands[r];s.x+=s.speed*i*n,s.x-s.w*.6>1.22&&(s.x=-.22-s.w*.6)}if(a==="morning")for(let r=0;r<this.birds.length;r++){let s=this.birds[r];s.x+=s.speed*n,s.x>1.12&&(s.x=-.1-r%3*.035)}if(a==="breezy"){for(let r=0;r<this.windStreaks.length;r++){let s=this.windStreaks[r];s.x+=s.speed*n,s.life+=n,(s.life>=s.maxLife||s.x-s.len>1.2)&&(s.life=0,s.x=-s.len-.08,s.y=.06+ee(r*37+Math.floor(t*10)|0)*.86)}if(this.lightningT>=0)if(this.lightningT+=n,this.lightningT>=this.lightningDur)this.lightningT=-1,this.lightningIntensity=0,this.lightningCooldown=7.5+Math.random()*6;else{let r=this.lightningT/this.lightningDur,s=Math.exp(-Math.pow((r-.14)/.1,2)),l=.56*Math.exp(-Math.pow((r-.42)/.14,2));this.lightningIntensity=Math.min(1,s+l)}else this.lightningCooldown-=n,this.lightningCooldown<=0&&(this.lightningT=0,this.lightningX=.18+Math.random()*.64,this.lightningY=.08+Math.random()*.28)}else this.lightningIntensity=0;for(let r=0;r<this.bgParticles.length;r++){let s=this.bgParticles[r];a==="sunset"?(s.x+=(s.vx*.55+Math.sin(t*.9+s.phase)*.008)*n,s.y+=(s.vy*1.45-.008)*n):a==="breezy"?(s.x+=s.vx*3.1*n,s.y+=(s.vy*.35+Math.sin(t*2.2+s.phase)*.008)*n):(s.x+=(s.vx*.8+Math.sin(t*.7+s.phase)*.005)*n,s.y+=s.vy*.65*n),s.x>1.05?s.x=-.05:s.x<-.05&&(s.x=1.05),s.y>1.05?s.y=-.05:s.y<-.05&&(s.y=1.05)}for(let r=0;r<this.fgParticles.length;r++){let s=this.fgParticles[r];a==="sunset"?(s.x+=(s.vx*.55+Math.sin(t*1.15+s.phase)*.012)*n,s.y+=(s.kind==="feather"?-.018:-.022)*n):a==="breezy"?(s.x+=s.vx*2.8*n,s.y+=(Math.sin(t*2.3+s.phase)*.018+.008)*n):(s.x+=(s.vx*.85+Math.sin(t*1.45+s.phase)*.014)*n,s.y+=(s.kind==="bokeh"?-.008:.016)*n),s.x>1.08?s.x=-.08:s.x<-.08&&(s.x=1.08),s.y>1.08?s.y=-.08:s.y<-.08&&(s.y=1.08)}}drawBehindBoard(e,t,a,n,i,r,s,l){this.resize(t,a),this.lastTheme=i;let d=ni[i],c=this.ensureGradients(e,t,a,i),p=this.ensureStamps(i),m=l?.36:1;if(e.save(),e.fillStyle=l?c.skyWashPainted:c.skyWash,e.fillRect(0,0,t,a),(i==="sunset"||!l)&&(e.globalAlpha=l?.42:1,e.fillStyle=c.horizon,e.fillRect(0,0,t,a),e.globalAlpha=1),i==="breezy"&&this.lightningIntensity>.005){let u=this.lightningX*t+r*.05,h=this.lightningY*a+s*.04,g=Math.max(t,a)*.42;if(!this.lightningGradCache||this.lightningGradCache.w!==t||this.lightningGradCache.h!==a){let f=e.createRadialGradient(0,0,g*.04,0,0,g);f.addColorStop(0,"rgba(220, 242, 255, 0.92)"),f.addColorStop(.36,"rgba(154, 206, 248, 0.42)"),f.addColorStop(1,"rgba(110, 168, 224, 0)"),this.lightningGradCache={w:t,h:a,grad:f}}e.save(),e.globalCompositeOperation="screen",e.globalAlpha=this.lightningIntensity*(l?.16:.25),e.translate(u,h),e.scale(1.35,.85),e.fillStyle=this.lightningGradCache.grad,e.beginPath(),e.arc(0,0,g,0,ta),e.fill(),e.restore()}if(p){let u=r*.05,h=s*.04;for(let g=0;g<this.farClouds.length;g++){let f=this.farClouds[g],b=f.x*t+u,y=f.y*a+h+Math.sin(n*.25+f.phase)*a*.006,k=f.w*t,T=f.h*a;e.globalAlpha=f.alpha*(l?.42:1);for(let x=0;x<f.lobes.length;x++){let j=f.lobes[x],M=j.rx*2*k,P=j.ry*2*T;e.drawImage(p.cloudFar,b+j.ox*k-M*.5,y+j.oy*T-P*.5,M,P)}}}if(i==="morning"){let u=r*.07,h=s*.05;e.save(),e.strokeStyle=d.birdColor,e.lineCap="round",e.lineJoin="round";for(let g=0;g<this.birds.length;g++){let f=this.birds[g],y=Math.sin(n*f.glideFreq+f.phase)>.15?.18:1,k=Math.sin(n*f.flapSpeed+f.phase)*y,T=f.x*t+u,x=f.y*a+h+Math.sin(n*.7+f.phase)*a*f.bobAmp,j=(5.8+f.scale*4.5)*(Math.min(t,a)/720);e.globalAlpha=f.depthAlpha*(l?.78:.92),e.lineWidth=Math.max(1,j*.16),this.traceBirdWings(e,T,x,j,k),e.stroke()}e.restore()}if(p){let u=r*.13,h=s*.1,g=i==="breezy"?this.lightningIntensity*.14:0;for(let f=0;f<this.midClouds.length;f++){let b=this.midClouds[f],y=b.x*t+u,k=b.y*a+h+Math.sin(n*.34+b.phase)*a*.008,T=b.w*t,x=b.h*a,j=qn(b.alpha*m+g*(1-b.y),0,.8);for(let M=0;M<b.lobes.length;M++){let P=b.lobes[M],H=P.rx*2*T,R=P.ry*2*x;e.globalAlpha=P.isHighlight?j:j*.78,e.drawImage(P.isHighlight?p.cloudMidTop:p.cloudMidBot,y+P.ox*T-H*.5,k+P.oy*x-R*.5,H,R)}}}if(p){let u=r*.18,h=s*.14;for(let g=0;g<this.fogBands.length;g++){let f=this.fogBands[g],b=f.x*t+u,y=f.y*a+h+Math.sin(n*.42+f.phase)*a*f.bobAmp,k=f.w*t,T=f.h*a;e.globalAlpha=f.alpha*(l?.52:1),e.drawImage(p.fog,b-k*.5,y-T*.5,k,T)}}if(p){let u=r*.1,h=s*.08;e.globalCompositeOperation=i==="sunset"?"screen":"source-over";for(let g=0;g<this.bgParticles.length;g++){let f=this.bgParticles[g],b=f.x*t+u,y=f.y*a+h,k=.62+.38*Math.sin(n*(i==="sunset"?2.6:1.9)+f.phase),T=f.alpha*k*(i==="breezy"?.72:1),x=i==="sunset"&&f.kind==="ember"?f.size*5.2:f.size*4;e.globalAlpha=T;let j=f.tintVariant===0?p.moteAlt:p.mote;e.drawImage(j,b-x*.5,y-x*.5,x,x)}}i==="sunset"&&(e.globalCompositeOperation="screen",e.globalAlpha=l?.55:.85,e.fillStyle=c.rimGlow,e.fillRect(0,0,t,a)),e.restore()}drawInFrontOfBoard(e,t,a,n,i){this.resize(t,a),this.lastTheme=i;let r=ni[i],s=this.ensureGradients(e,t,a,i),l=this.ensureStamps(i);e.save(),e.save(),e.globalCompositeOperation="screen";let d=.9+Math.sin(n*.55)*.1;if(e.globalAlpha=d,e.fillStyle=s.sunBloom,e.fillRect(0,0,t,a),l){let c=Math.hypot(t,a)*1.18,p=i==="sunset"?1.55:i==="breezy"?1.15:1.32,m=i==="breezy"?this.lightningIntensity*.34:0;for(let u=0;u<this.godRays.length;u++){let h=this.godRays[u],g=Math.sin(n*h.driftSpeed+h.phase)*h.driftAmp,f=.65+.35*Math.sin(n*h.pulseSpeed+h.phase),b=(h.xFrac+g)*t,y=-a*.14,k=h.widthFrac*t*2.55;e.save(),e.translate(b,y),e.rotate(-h.angle+g*.15),e.globalAlpha=qn(h.baseAlpha*f*p+m,0,.58),e.drawImage(l.godRay,-k*.5,0,k,c),e.restore()}}if(e.restore(),i==="breezy"){e.save(),e.lineCap="round";for(let c=0;c<this.windStreaks.length;c++){let p=this.windStreaks[c],m=p.life/p.maxLife,u=Math.sin(qn(m,0,1)*Math.PI);if(u<=.02)continue;let h=p.x*t,g=h+p.len*t,f=p.y*a+Math.sin(n*1.2+p.phase)*a*.014,b=p.curveAmp*a,y=Math.sin(n*p.curveFreq+p.phase)*b,k=Math.cos(n*p.curveFreq*.8+p.phase)*b,T=-p.len*a*.08;e.strokeStyle=c%3===0?"rgba(226, 246, 255, 0.9)":"rgba(182, 224, 248, 0.82)",e.lineWidth=p.thickness,e.globalAlpha=u*(c%4===0?.24:.14),e.beginPath(),e.moveTo(h,f),e.bezierCurveTo(h+(g-h)*.34,f+y+T*.3,h+(g-h)*.68,f-k+T*.7,g,f+T),e.stroke()}e.restore()}else i==="sunset"&&(e.save(),e.globalCompositeOperation="screen",e.globalAlpha=.28+Math.sin(n*.6)*.05,e.fillStyle=s.rimGlow,e.fillRect(0,0,t,a),e.restore());for(let c=0;c<this.fgParticles.length;c++){let p=this.fgParticles[c],m=p.x*t,u=p.y*a,h=.78+.22*Math.sin(n*1.8+p.phase);if(p.kind==="bokeh"){if(l){e.save(),e.globalCompositeOperation="screen",e.globalAlpha=p.alpha*h*(i==="sunset"?1.25:.95);let g=p.size*(i==="sunset"?2.5:2.1);e.drawImage(l.bokeh,m-g*.5,u-g*.5,g,g),e.restore()}}else if(p.kind==="feather")if(i==="sunset")this.drawSunPetal(e,m,u,p.size*.85,n*p.spinSpeed+p.phase,r.petalColors[p.tintVariant],p.alpha*h,l);else{let g=Math.sin(n*p.spinSpeed+p.phase)*.68+(i==="breezy"?-.18:.34),f=p.tintVariant===1?r.featherSecondary:r.featherPrimary;e.save(),e.globalAlpha=p.alpha*h*(i==="breezy"?.78:1),e.translate(m,u),e.rotate(g),this.traceFeather(e,p.size,f,r.featherQuill),e.restore()}else if(i==="sunset")this.drawSunPetal(e,m,u,p.size,n*p.spinSpeed*1.2+p.phase,r.petalColors[p.tintVariant],p.alpha*h,l);else if(i==="morning"&&l){e.save(),e.globalCompositeOperation="screen",e.globalAlpha=p.alpha*h*.85;let g=p.size*2.2;e.drawImage(p.tintVariant===0?l.moteAlt:l.mote,m-g*.5,u-g*.5,g,g),e.restore()}else if(i==="breezy"&&l){e.save(),e.globalCompositeOperation="screen",e.globalAlpha=p.alpha*h*.55;let g=p.size*2;e.drawImage(l.bokeh,m-g*.5,u-g*.5,g,g),e.restore()}}e.fillStyle=s.filmic,e.fillRect(0,0,t,a),e.fillStyle=s.vignette,e.fillRect(0,0,t,a),e.restore()}drawWaterShimmer(e,t,a,n,i,r,s,l){let d=n*.5,c=i*.5,p=ni[this.lastTheme];this.ensureStamps(this.lastTheme),e.save(),e.beginPath(),e.moveTo(t,a-c),e.lineTo(t+d,a),e.lineTo(t,a+c),e.lineTo(t-d,a),e.closePath(),e.clip();let m=.12+Math.sin(r*2.3+s*1.15+l*.92)*.06;e.fillStyle=this.lastTheme==="sunset"?`rgba(255, 224, 184, ${m*.85})`:`rgba(176, 240, 250, ${m})`,e.fill(),e.strokeStyle=p.waterCausticColor,e.lineCap="round";for(let u=0;u<3;u++){let h=(r*(.28+u*.07)+s*.31+l*.19+u*.34)%1,g=(h-.5)*i*1.05,f=Math.sin(r*2.6+s*1.7+l*1.3+u*2.1)*c*.18,b=Math.sin(h*Math.PI)*.72;e.globalAlpha=b,e.lineWidth=Math.max(1,i*(.048+(u===1?.022:0))),e.beginPath(),e.moveTo(t-d*.85,a+g+f),e.quadraticCurveTo(t,a+g-f*1.35,t+d*.85,a+g+f*.45),e.stroke()}if(e.globalAlpha=.45,e.strokeStyle=p.waterHighlightColor,e.lineWidth=Math.max(1,i*.04),e.beginPath(),e.moveTo(t-d*.86,a-c*.06),e.lineTo(t,a-c*.9),e.stroke(),this.sparkleStamp)for(let u=0;u<3;u++){let h=(Ui(s,l,u*11+3)-.5)*n*.58,g=(Ui(s,l,u*17+7)-.5)*i*.52,f=2.1+Ui(s,l,u*23+13)*2.2,b=Ui(s,l,u*29+19)*ta,y=Math.sin(r*f+b);if(y>.35){let k=(y-.35)/.65,T=k*k*k,x=Math.max(5,i*(.28+T*.24));e.globalAlpha=T*.92,e.drawImage(this.sparkleStamp,t+h-x*.5,a+g-x*.5,x,x)}}e.restore()}drawPaintedWaterfallFX(e,t,a,n,i){let r=this.ensureStamps(this.lastTheme),s=r?r.spray:this.whiteSprayStamp,l=n*1.42;e.save();let d=5;for(let c=0;c<d;c++){let p=c/(d-1)-.5,m=t+p*n*.78+Math.sin(i*1.6+c*1.4)*n*.04,u=(i*n*1.45+c*l*.27)%l,h=a-n*.06+u*.85,g=n*(.42+c%2*.18),f=Math.sin(qn(u/l,0,1)*Math.PI),b=Math.min(a+l,h+g),y=qn(1-(b-a)/(l*1.12),.12,1);e.strokeStyle=c%2===0?"rgba(244, 252, 255, 0.55)":"rgba(182, 232, 246, 0.42)",e.lineWidth=Math.max(1.2,n*(.045+(c===2?.025:0))),e.lineCap="round",e.globalAlpha=f*y*.85,e.beginPath(),e.moveTo(m,h),e.lineTo(m+Math.sin(i*2.1+c)*n*.025,b),e.stroke()}if(s){e.globalAlpha=.22+Math.sin(i*1.4)*.04;let c=n*1.38,p=n*1.35;e.drawImage(s,t-c*.5,a-n*.14,c,p)}if(e.globalAlpha=.58+Math.sin(i*4.5)*.14,e.strokeStyle="rgba(246, 254, 255, 0.92)",e.lineWidth=Math.max(1.5,n*.075),e.lineCap="round",e.beginPath(),e.moveTo(t-n*.46,a+Math.sin(i*3.8)*n*.02),e.quadraticCurveTo(t,a-n*.05+Math.cos(i*4.2)*n*.025,t+n*.46,a+Math.sin(i*3.4+1.2)*n*.02),e.stroke(),s)for(let c=0;c<this.wfPuffs.length;c++){let p=this.wfPuffs[c],m=(i*p.speed+p.phase)%1,u=Math.sin(m*Math.PI),h=n*(p.sizeMin+(p.sizeMax-p.sizeMin)*m),g=t+p.ox*n+Math.sin(i*1.3+p.phase*ta)*n*p.driftAmp,f=a-Math.sin(m*Math.PI)*p.riseFrac*n*.42+m*n*.56;e.globalAlpha=p.alpha*u,e.drawImage(s,g-h,f-h,h*2,h*2)}for(let c=0;c<this.wfDrops.length;c++){let p=this.wfDrops[c],m=(i*p.speed+p.phase)%1,u=Math.sin(m*Math.PI),h=t+p.ox*n+p.vx*n*m,g=a-n*.08*Math.sin(m*Math.PI)+m*m*n*p.dropLen;if(p.glint&&this.sparkleStamp&&m<.78){let f=Math.max(5,n*.16*u);e.globalAlpha=u*.85,e.drawImage(this.sparkleStamp,h-f*.5,g-f*.5,f,f)}else{let f=Math.max(1.2,p.size*(n/88));e.globalAlpha=u*.72,e.fillStyle="#f2fcff",e.beginPath(),e.arc(h,g,f,0,ta),e.fill()}}e.restore()}traceBirdWings(e,t,a,n,i){let r=-n*.58*i,s=r+n*.18*(i>=0?-.4:.9);e.beginPath(),e.moveTo(t-n*1.15,a+s),e.quadraticCurveTo(t-n*.52,a+r-n*.24,t,a),e.quadraticCurveTo(t+n*.52,a+r-n*.24,t+n*1.15,a+s)}traceFeather(e,t,a,n){let i=t*.26;e.fillStyle=a,e.beginPath(),e.moveTo(-t*.9,0),e.quadraticCurveTo(-t*.15,-i*1.45,t*.88,-i*.1),e.quadraticCurveTo(-t*.08,i*1.15,-t*.9,0),e.closePath(),e.fill(),e.strokeStyle=n,e.lineWidth=Math.max(.65,t*.065),e.beginPath(),e.moveTo(-t*1.12,i*.08),e.quadraticCurveTo(0,-i*.18,t*.78,-i*.08),e.stroke()}drawSunPetal(e,t,a,n,i,r,s,l){if(e.save(),l){e.globalCompositeOperation="screen",e.globalAlpha=s*.58;let d=n*3.8;e.drawImage(l.moteAlt,t-d*.5,a-d*.5,d,d)}e.globalCompositeOperation="source-over",e.globalAlpha=s,e.translate(t,a),e.rotate(i),e.fillStyle=r,e.beginPath(),e.moveTo(-n*.9,0),e.quadraticCurveTo(0,-n*.72,n*.92,-n*.08),e.quadraticCurveTo(n*.12,n*.62,-n*.9,0),e.closePath(),e.fill(),e.restore()}};function Ea(o,e,t){return o<e?e:o>t?t:o}function Sl(o){let e=1-o;return 1-e*e*e}function lc(o){return o<.5?2*o*o:1-Math.pow(-2*o+2,2)/2}function Tl(o,e,t,a,n,i,r){let s=1-r;return{x:s*s*o+2*s*r*t+r*r*n,y:s*s*e+2*s*r*a+r*r*i,dx:2*s*(t-o)+2*r*(n-t),dy:2*s*(a-e)+2*r*(i-a)}}function Ml(){return{hopStartX:0,hopStartY:0,hopStartZ:0,hopStartOffZ:0,hopEndZ:0,hopEndOffZ:0,hopInitialized:!1,hopSpeed:5.8,scaleVx:0,scaleVy:0,tiltV:0,windupT:0,windupMax:0,lungeDirX:0,lungeDirY:0,lungeMag:0,lungeHeavy:!1,lungePending:!1,castMax:.58,castColor:"#fde68a",pushKind:null,victoryHopT:0,victoryCooldown:.15}}var Ki=class{constructor(){S(this,"states",new Map);S(this,"motion",new Map);S(this,"tintCanvas",null);S(this,"tintCtx",null)}clear(){this.states.clear(),this.motion.clear()}get(e){return this.states.get(e)}ensure(e,t,a,n,i=0,r){let s=this.states.get(e);return s||(s={x:t,y:a,z:n,offZ:i,pathQueue:[],hopT:0,hopHeight:15,isLeaping:!1,isPushed:!1,lungeX:0,lungeY:0,recoilX:0,recoilY:0,tilt:0,scaleX:1,scaleY:1,flash:0,flashColor:"#fff9eb",bobSeed:r!==void 0?r:Math.random()*Math.PI*2,fallT:0,fallVx:0,fallVy:0,deathT:0,castT:0,victorious:!1,afterimages:[]},this.states.set(e,s),this.motion.set(e,Ml())),s}ensureMotion(e){let t=this.motion.get(e);return t||(t=Ml(),this.motion.set(e,t)),t}queueMove(e,t,a=!1){if(t.length===0)return;let n=this.states.get(e);n||(n=this.ensure(e,t[0].x,t[0].y,0,0));let i=this.ensureMotion(e),r=t.length>1&&Math.round(n.x)===t[0].x&&Math.round(n.y)===t[0].y?t.slice(1):t.slice();r.length!==0&&(n.pathQueue=r,n.hopT=0,n.isLeaping=a,n.isPushed=!1,i.pushKind=null,i.hopInitialized=!1,a?(n.hopHeight=52,i.hopSpeed=2.55,n.scaleX=1.18,n.scaleY=.8,i.scaleVx=-1.6,i.scaleVy=2.8):(n.hopHeight=15,i.hopSpeed=r.length>3?6.8:5.6))}queuePush(e,t,a){let n=this.states.get(e);n||(n=this.ensure(e,t.x,t.y,0,0));let i=this.ensureMotion(e),r=t.x-n.x,s=t.y-n.y,l=r-s>=0?1:-1;n.pathQueue=[t],n.hopT=0,n.isLeaping=!1,n.isPushed=!0,n.hopHeight=a==="drop"?24:5,i.pushKind=a,i.hopInitialized=!1,i.hopSpeed=a==="drop"?4.2:6.4,n.scaleX=1.2,n.scaleY=.82,n.tilt=-l*(a==="drop"?.24:.16),i.tiltV=l*.4}snap(e,t,a,n,i=0){let r=this.ensure(e,t,a,n,i),s=this.ensureMotion(e);r.x=t,r.y=a,r.z=n,r.offZ=i,r.pathQueue=[],r.hopT=0,r.hopHeight=15,r.isLeaping=!1,r.isPushed=!1,r.lungeX=0,r.lungeY=0,r.recoilX=0,r.recoilY=0,r.tilt=0,r.scaleX=1,r.scaleY=1,r.flash=0,r.fallT=0,r.fallVx=0,r.fallVy=0,r.deathT=0,r.castT=0,r.afterimages=[],s.hopInitialized=!1,s.scaleVx=0,s.scaleVy=0,s.tiltV=0,s.windupT=0,s.windupMax=0,s.lungePending=!1,s.pushKind=null}triggerAttack(e,t,a,n=!1){let i=this.states.get(e);if(!i)return;let r=this.ensureMotion(e),s=Math.hypot(t,a),l=s>.001?t/s:1,d=s>.001?a/s:0;r.lungeDirX=l,r.lungeDirY=d,r.lungeMag=n?26:16,r.lungeHeavy=n,r.windupMax=n?.085:.055,r.windupT=r.windupMax,r.lungePending=!0,i.scaleX=n?1.24:1.16,i.scaleY=n?.76:.84,r.scaleVx=-.5,r.scaleVy=.6,i.tilt=-l*(n?.17:.11),r.tiltV=-l*.4,n&&(i.flash=Math.max(i.flash,.09),i.flashColor="#fef08a")}triggerHurt(e,t,a,n=!1){let i=this.states.get(e);if(!i)return;let r=this.ensureMotion(e),s=Math.hypot(t,a),l=s>.001?t/s:.85,d=s>.001?a/s:-.45,c=n?19:11;i.recoilX+=l*c,i.recoilY+=d*c*.72,i.tilt+=l*(n?.28:.17),r.tiltV+=l*(n?1.2:.6),i.scaleX=n?1.32:1.22,i.scaleY=n?.7:.79,r.scaleVx=-1.2,r.scaleVy=1.6,i.flash=n?.28:.21,i.flashColor=n?"#ffedd5":"#fff9eb"}triggerCast(e,t="#fde68a"){let a=this.states.get(e);if(!a)return;let n=this.ensureMotion(e);n.castMax=.58,n.castColor=t,a.castT=n.castMax,a.scaleX=.89,a.scaleY=1.15,n.scaleVx=.6,n.scaleVy=-.7,a.flash=Math.max(a.flash,.14),a.flashColor=t}triggerRingOut(e,t,a){let n=this.states.get(e);if(!n)return;let i=this.ensureMotion(e),r=Math.hypot(t,a),s=r>.001?t/r:.8,l=r>.001?a/r:.3;n.pathQueue=[],n.isLeaping=!1,n.isPushed=!1,n.fallT=.001,n.fallVx=s*138,n.fallVy=l*48-195,n.flash=Math.max(n.flash,.18),n.flashColor="#fed7aa",n.scaleX=1.16,n.scaleY=.84,i.lungePending=!1,i.windupT=0}triggerDeath(e){let t=this.states.get(e);if(!t||t.fallT>0)return;let a=this.ensureMotion(e);t.pathQueue=[],t.deathT=.001,t.flash=.24,t.flashColor="#f8fafc",t.scaleX=1.2,t.scaleY=.82,t.tilt=.16,a.lungePending=!1,a.windupT=0}setVictory(e){let t=new Set(e),a=0;for(let[n,i]of this.states){let r=this.ensureMotion(n);t.has(n)?(i.victorious||(i.victorious=!0,r.victoryHopT=0,r.victoryCooldown=.06+a*.14),a++):i.victorious=!1}}pushAfterimage(e,t,a,n,i,r){let s=this.states.get(e);s&&(s.afterimages.push({sx:t,sy:a,size:n,flipX:i,alpha:.48,color:r,life:.24,max:.24}),s.afterimages.length>8&&s.afterimages.splice(0,s.afterimages.length-8))}step(e,t,a,n,i,r,s,l,d){let c=this.ensure(e,t,a,n,i),p=this.ensureMotion(e),m=Ea(r,0,.05),u=0,h=!1,g=0,f=0,b=1;if(c.fallT===0&&c.deathT===0)if(c.pathQueue.length>0){let M=c.pathQueue[0];if(!p.hopInitialized){let $=c.pathQueue.length;p.hopStartX=c.x,p.hopStartY=c.y,p.hopStartZ=c.z,p.hopStartOffZ=c.offZ,p.hopEndZ=$===1?n:c.z+(n-c.z)/$,p.hopEndOffZ=$===1?i:c.offZ+(i-c.offZ)/$,p.hopInitialized=!0}let P=c.pathQueue.length,H=P===1?n:p.hopEndZ,R=P===1?i:p.hopEndOffZ;c.hopT+=m*p.hopSpeed;let I=Ea(c.hopT,0,1),B=c.isPushed?Sl(I):lc(I);c.x=p.hopStartX+(M.x-p.hopStartX)*B,c.y=p.hopStartY+(M.y-p.hopStartY)*B,c.z=p.hopStartZ+(H-p.hopStartZ)*B,c.offZ=p.hopStartOffZ+(R-p.hopStartOffZ)*B,d&&d(c.x,c.y,c.z,c.offZ,c.isLeaping,c.isPushed);let q=l&&!c.isLeaping&&!c.isPushed?c.hopHeight*.42:c.hopHeight;if(u=Math.sin(I*Math.PI)*q,!c.isPushed){let $=M.x-M.y>=p.hopStartX-p.hopStartY?1:-1,z=Math.sin(I*Math.PI)*(c.isLeaping?.14:.06)*$;c.tilt+=(z-c.tilt)*Math.min(1,m*12)}if(c.hopT>=1){let $=c.isLeaping,z=c.isPushed,Z=p.pushKind==="drop";c.x=M.x,c.y=M.y,P===1?(c.z=n,c.offZ=i):(c.z=H,c.offZ=R),c.hopT=0,c.pathQueue.shift(),p.hopInitialized=!1,c.pathQueue.length===0&&(c.isLeaping=!1,c.isPushed=!1,p.pushKind=null),$?(c.scaleX=1.32,c.scaleY=.72,p.scaleVx=-1.4,p.scaleVy=1.8,h=!0):z?(c.scaleX=Z?1.26:1.16,c.scaleY=Z?.76:.86,h=Z):l?(c.scaleX=1.06,c.scaleY=.95):(c.scaleX=1.14,c.scaleY=.88,h=!0)}}else{let M=Math.min(1,m*15);c.x+=(t-c.x)*M,c.y+=(a-c.y)*M,c.z+=(n-c.z)*M,c.offZ+=(i-c.offZ)*M}if(p.windupT>0){p.windupT-=m;let M=1-Ea(p.windupT/Math.max(.001,p.windupMax),0,1),P=Math.sin(M*Math.PI*.5)*(p.lungeHeavy?8.5:5);c.lungeX=-p.lungeDirX*P,c.lungeY=-p.lungeDirY*P*.72,p.windupT<=0&&p.lungePending&&(p.lungePending=!1,c.lungeX=p.lungeDirX*p.lungeMag,c.lungeY=p.lungeDirY*p.lungeMag*.72,c.tilt=p.lungeDirX*(p.lungeHeavy?.25:.17),p.tiltV=p.lungeDirX*.8,c.scaleX=p.lungeHeavy?1.28:1.18,c.scaleY=p.lungeHeavy?.78:.86,p.scaleVx=-1.6,p.scaleVy=1.4)}else{let M=Math.pow(.0015,m);c.lungeX*=M,c.lungeY*=M}let y=Math.pow(.0025,m);if(c.recoilX*=y,c.recoilY*=y,c.fallT===0){let M=(1-c.scaleX)*240-p.scaleVx*19,P=(1-c.scaleY)*240-p.scaleVy*19;p.scaleVx+=M*m,p.scaleVy+=P*m,c.scaleX=Ea(c.scaleX+p.scaleVx*m,.55,1.55),c.scaleY=Ea(c.scaleY+p.scaleVy*m,.55,1.55);let H=(0-c.tilt)*210-p.tiltV*17;p.tiltV+=H*m,c.tilt=Ea(c.tilt+p.tiltV*m,-.55,.55)}c.flash>0&&(c.flash=Math.max(0,c.flash-m));let k=0;if(c.castT>0){c.castT=Math.max(0,c.castT-m);let M=1-c.castT/Math.max(.001,p.castMax),P=Math.sin(M*Math.PI);k=P,u+=P*(l?9:7)}if(c.victorious&&c.pathQueue.length===0&&c.fallT===0&&c.deathT===0)if(p.victoryCooldown>0)p.victoryCooldown-=m;else if(p.victoryHopT+=m*3.1,p.victoryHopT>=1)p.victoryHopT=0,p.victoryCooldown=.28+Math.random()*.22,c.scaleX=1.19,c.scaleY=.83,h=!0;else{let M=p.victoryHopT;u+=Math.sin(M*Math.PI)*14,c.tilt+=Math.sin(M*Math.PI*2)*.04}if(c.fallT>0){c.fallT+=m;let M=c.fallT;g=c.fallVx*M,f=c.fallVy*M+.5*820*M*M,c.tilt=M*(c.fallVx>=0?9.2:-9.2);let P=Math.max(.06,1-Math.pow(Math.max(0,M-.08),1.12)*1.05);c.scaleX=P,c.scaleY=P,b=Ea(1-Math.max(0,M-.22)*1.45,0,1),u=0}else if(c.deathT>0){c.deathT+=m;let M=Ea(c.deathT/.68,0,1),P=Sl(M);f=-P*24,c.tilt=P*.14*(Math.sin(M*18)*(1-M)+.5),c.scaleX=1+P*.14,c.scaleY=Math.max(.28,1-P*.62),b=Math.pow(1-M,1.45),u=0}else g=c.lungeX+c.recoilX,f=c.lungeY+c.recoilY;let x=c.fallT===0&&c.deathT===0&&c.pathQueue.length===0?Math.sin(s*(l?4.4:2.9)+c.bobSeed):0,j=l?.022:.018;return{x:c.x,y:c.y,z:c.z,offZ:c.offZ,offsetX:g,offsetY:f,tilt:c.tilt,scaleX:c.scaleX*(1-x*j*.8),scaleY:c.scaleY*(1+x*j),alpha:b,flash:c.flash,flashColor:c.flashColor,hopArc:u,landingImpact:h,castGlow:k,castColor:p.castColor}}drawStatusAuras(e,t,a,n,i,r,s,l,d){if(!t.alive||t.falling)return;let c=Math.max(.35,d),p=Math.max(.32,Math.min(.75,r/Math.max(1,i)));if(t.isBoss){let m=.5+Math.sin(l*3.4)*.5;e.save(),e.translate(a,n+2*c),e.scale(1,p);let u=i*(.56+m*.05),h=e.createRadialGradient(0,0,i*.08,0,0,u);h.addColorStop(0,"rgba(62, 10, 24, 0.52)"),h.addColorStop(.55,`rgba(185, 28, 48, ${.26+m*.1})`),h.addColorStop(.84,`rgba(245, 190, 72, ${.2+m*.1})`),h.addColorStop(1,"rgba(185, 28, 48, 0)"),e.fillStyle=h,e.beginPath(),e.arc(0,0,u,0,Math.PI*2),e.fill(),e.rotate(l*.35),e.strokeStyle=`rgba(250, 204, 102, ${.42+m*.22})`,e.lineWidth=1.6*c,e.setLineDash([7*c,5*c]),e.beginPath(),e.arc(0,0,i*.44,0,Math.PI*2),e.stroke(),e.restore(),e.save();for(let g=0;g<6;g++){let f=(l*.65+g/6)%1,b=g*1.15+l*.9,y=a+Math.cos(b)*i*.36,k=n-f*s*.55+Math.sin(b)*r*.22,T=(1.6+(1-f)*2.1)*c;e.globalAlpha=Math.sin(f*Math.PI)*.72,e.fillStyle=g%2===0?"#fbbf24":"#f43f5e",e.beginPath(),e.arc(y,k,T,0,Math.PI*2),e.fill()}e.restore()}if(t.passiveId==="aura_celestial"&&(t.skillLevels.aura_celestial??0)>0){let m=.5+Math.sin(l*2.8)*.5;e.save(),e.translate(a,n+1*c),e.scale(1,p);let u=i*.5,h=i*.34,g=e.createRadialGradient(0,0,h*.2,0,0,u*1.15);g.addColorStop(0,`rgba(254, 240, 138, ${.14+m*.08})`),g.addColorStop(.7,`rgba(250, 204, 21, ${.09+m*.05})`),g.addColorStop(1,"rgba(250, 204, 21, 0)"),e.fillStyle=g,e.beginPath(),e.arc(0,0,u*1.15,0,Math.PI*2),e.fill(),e.rotate(l*.55),e.strokeStyle=`rgba(253, 224, 102, ${.5+m*.2})`,e.lineWidth=1.4*c,e.beginPath(),e.arc(0,0,u,0,Math.PI*2),e.stroke(),e.strokeStyle=`rgba(255, 250, 210, ${.38+m*.16})`,e.lineWidth=1*c,e.beginPath(),e.arc(0,0,h,0,Math.PI*2),e.stroke();let f=8;e.strokeStyle=`rgba(253, 224, 102, ${.36+m*.18})`,e.lineWidth=1.05*c;for(let b=0;b<f;b++){let y=b/f*Math.PI*2,k=(b+1)/f*Math.PI*2,T=(y+k)*.5;e.beginPath(),e.moveTo(Math.cos(y)*h,Math.sin(y)*h),e.lineTo(Math.cos(T)*u,Math.sin(T)*u),e.lineTo(Math.cos(k)*h,Math.sin(k)*h),e.stroke(),e.fillStyle=`rgba(254, 249, 195, ${.65+m*.25})`,e.beginPath(),e.arc(Math.cos(y)*u,Math.sin(y)*u,1.9*c,0,Math.PI*2),e.fill()}e.restore()}if(t.statuses.vulnerable>0){let m=.5+Math.sin(l*7.2)*.5,u=1+m*.08,h=i*.44*u,g=r*.42*u;e.save(),e.translate(a,n+1*c),e.fillStyle=`rgba(236, 72, 153, ${.12+m*.1})`,e.beginPath(),e.moveTo(0,-g),e.lineTo(h,0),e.lineTo(0,g),e.lineTo(-h,0),e.closePath(),e.fill(),e.strokeStyle=`rgba(244, 114, 182, ${.78+m*.2})`,e.lineWidth=2*c,e.setLineDash([9*c,4*c,5*c,3*c]),e.beginPath(),e.moveTo(0,-g),e.lineTo(h,0),e.lineTo(0,g),e.lineTo(-h,0),e.closePath(),e.stroke(),e.setLineDash([]),e.strokeStyle="#fbcfe8",e.lineWidth=1.4*c;let f=4.5*c;e.beginPath(),e.moveTo(-f*.5,-g-f*.6),e.lineTo(0,-g+f*.35),e.lineTo(f*.45,-g-f*.55),e.moveTo(h-f*.35,-f*.45),e.lineTo(h+f*.55,0),e.lineTo(h-f*.3,f*.45),e.moveTo(-f*.45,g+f*.6),e.lineTo(0,g-f*.35),e.lineTo(f*.5,g+f*.55),e.moveTo(-h+f*.35,-f*.45),e.lineTo(-h-f*.55,0),e.lineTo(-h+f*.3,f*.45),e.stroke(),e.restore()}if(t.statuses.burn>0){e.save();let m=n-s*(t.flying?.58:.44),u=5;for(let h=0;h<u;h++){let g=h%2===0?-1:1,f=(l*1.45+h*.37)%1,b=(h===2?0:g)*i*(.2+Math.sin(f*5+h)*.05),y=a+b+Math.sin(l*9+h*2.3)*2.8*c,k=m-f*s*.34,T=(4.2+(1-f)*2.8)*c,x=(8.5+(1-f)*5.2)*c,j=Math.sin(f*Math.PI)*.88;e.globalAlpha=j,e.fillStyle=h%2===0?"#f97316":"#ef4444",e.beginPath(),e.moveTo(y,k-x),e.quadraticCurveTo(y+T,k-x*.15,y,k+x*.25),e.quadraticCurveTo(y-T,k-x*.15,y,k-x),e.fill(),e.fillStyle="#fef08a",e.beginPath(),e.moveTo(y,k-x*.62),e.quadraticCurveTo(y+T*.48,k-x*.08,y,k+x*.12),e.quadraticCurveTo(y-T*.48,k-x*.08,y,k-x*.62),e.fill()}e.restore()}if(t.statuses.shield>0){let m=n-s*(t.flying?.56:.44),u=i*.41,h=s*.49,g=.5+Math.sin(l*4.1)*.5;e.save(),e.translate(a,m);let f=e.createRadialGradient(-u*.25,-h*.28,h*.08,0,0,Math.max(u,h));f.addColorStop(0,`rgba(224, 252, 255, ${.22+g*.1})`),f.addColorStop(.62,`rgba(125, 211, 252, ${.14+g*.06})`),f.addColorStop(.92,`rgba(253, 224, 128, ${.22+g*.1})`),f.addColorStop(1,"rgba(125, 211, 252, 0.04)");let b=(x,j)=>{e.beginPath();for(let M=0;M<6;M++){let P=M/6*Math.PI*2-Math.PI/2,H=Math.cos(P)*u*x,R=Math.sin(P)*h*j;M===0?e.moveTo(H,R):e.lineTo(H,R)}e.closePath()};b(1,1),e.fillStyle=f,e.fill();let y=e.createLinearGradient(-u,-h,u,h);y.addColorStop(0,`rgba(224, 252, 255, ${.72+g*.22})`),y.addColorStop(.5,`rgba(125, 211, 252, ${.58+g*.18})`),y.addColorStop(1,`rgba(253, 224, 118, ${.76+g*.2})`),e.strokeStyle=y,e.lineWidth=1.9*c,e.stroke(),e.strokeStyle=`rgba(186, 230, 253, ${.24+g*.12})`,e.lineWidth=.9*c,b(.76,.78),e.stroke(),e.save(),e.beginPath(),e.ellipse(0,0,u*.92,h*.95,0,0,Math.PI*2),e.clip();let k=(l*.65%2.4-1.2)*(u+h*.6),T=e.createLinearGradient(k-14*c,-h,k+14*c,h);T.addColorStop(0,"rgba(255,255,255,0)"),T.addColorStop(.5,"rgba(255,252,228,0.28)"),T.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=T,e.fillRect(-u,-h,u*2,h*2),e.restore();for(let x=0;x<2;x++){let j=l*2.1+x*Math.PI,M=Math.cos(j)*u*1.02,P=Math.sin(j)*h*.28;e.fillStyle=x===0?"#e0f2fe":"#fef08a",e.beginPath(),e.arc(M,P,2.2*c,0,Math.PI*2),e.fill()}e.restore()}}getTintedSprite(e,t){let a=Math.min(256,Math.max(16,e.naturalWidth||128)),n=Math.min(256,Math.max(16,e.naturalHeight||128));this.tintCanvas||(this.tintCanvas=document.createElement("canvas"),this.tintCtx=this.tintCanvas.getContext("2d"));let i=this.tintCanvas,r=this.tintCtx;return r?(i.width!==a||i.height!==n?(i.width=a,i.height=n):r.clearRect(0,0,a,n),r.globalCompositeOperation="source-over",r.drawImage(e,0,0,a,n),r.globalCompositeOperation="source-in",r.fillStyle=t,r.fillRect(0,0,a,n),r.globalCompositeOperation="source-over",i):null}drawAfterimages(e,t,a,n,i){let r=this.states.get(t);if(!r||r.afterimages.length===0||!a.complete||a.naturalWidth===0)return;let s=Ea(i,0,.05);for(let l=r.afterimages.length-1;l>=0;l--){let d=r.afterimages[l];if(d.life-=s,d.life<=0){r.afterimages.splice(l,1);continue}let c=d.life/Math.max(.001,d.max),m=this.getTintedSprite(a,d.color)??n??a;e.save(),e.globalAlpha=d.alpha*c*c,e.translate(d.sx,d.sy),d.flipX&&e.scale(-1,1);let u=d.size*(.94+c*.06);e.drawImage(m,-u/2,-u/2,u,u),e.restore()}}};function El(o,e,t,a){if(e.length===0)return;let n=Math.max(.4,a),i=.5+Math.sin(t*5.2)*.5,r=e[e.length-1];if(o.save(),e.length>=2){let d=()=>{if(o.beginPath(),o.moveTo(e[0].sx,e[0].sy),e.length===2)o.lineTo(e[1].sx,e[1].sy);else{for(let p=1;p<e.length-1;p++){let m=(e[p].sx+e[p+1].sx)*.5,u=(e[p].sy+e[p+1].sy)*.5;o.quadraticCurveTo(e[p].sx,e[p].sy,m,u)}o.lineTo(r.sx,r.sy)}};d(),o.strokeStyle="rgba(12, 24, 38, 0.42)",o.lineWidth=6.2*n,o.lineCap="round",o.lineJoin="round",o.stroke();let c=o.createLinearGradient(e[0].sx,e[0].sy,r.sx,r.sy);c.addColorStop(0,"rgba(125, 211, 252, 0.88)"),c.addColorStop(.55,"rgba(186, 230, 253, 0.94)"),c.addColorStop(1,"rgba(254, 240, 138, 0.98)"),d(),o.strokeStyle="rgba(125, 211, 252, 0.28)",o.lineWidth=8.5*n,o.stroke(),d(),o.strokeStyle=c,o.lineWidth=3*n,o.setLineDash([8*n,7*n]),o.lineDashOffset=-t*38*n,o.stroke(),o.setLineDash([]);for(let p=0;p<e.length-1;p++){let m=e[p],u=e[p+1],h=u.sx-m.sx,g=u.sy-m.sy;if(Math.hypot(h,g)<2)continue;let b=Math.atan2(g,h),y=(t*1.35+p*.35)%1,k=m.sx+h*y,T=m.sy+g*y;o.save(),o.translate(k,T),o.rotate(b),o.fillStyle=p===e.length-2?"#fef08a":"#e0f2fe",o.strokeStyle="rgba(15, 23, 42, 0.65)",o.lineWidth=1*n,o.beginPath(),o.moveTo(5.2*n,0),o.lineTo(-3.2*n,-3.6*n),o.lineTo(-1.4*n,0),o.lineTo(-3.2*n,3.6*n),o.closePath(),o.fill(),o.stroke(),o.restore(),p>0&&(o.fillStyle="rgba(224, 242, 254, 0.85)",o.beginPath(),o.arc(m.sx,m.sy,2.3*n,0,Math.PI*2),o.fill())}}let s=(15+i*4.5)*n,l=(8+i*2.3)*n;o.strokeStyle=`rgba(254, 240, 138, ${.42+i*.36})`,o.lineWidth=2*n,o.beginPath(),o.ellipse(r.sx,r.sy,s,l,0,0,Math.PI*2),o.stroke(),o.fillStyle=`rgba(125, 211, 252, ${.22+i*.14})`,o.beginPath(),o.ellipse(r.sx,r.sy,11.5*n,6.2*n,0,0,Math.PI*2),o.fill(),o.strokeStyle="#fef08a",o.lineWidth=1.8*n,o.beginPath(),o.ellipse(r.sx,r.sy,10.5*n,5.6*n,0,0,Math.PI*2),o.stroke(),o.fillStyle="#fffdf2",o.beginPath(),o.moveTo(r.sx,r.sy-3.6*n),o.lineTo(r.sx+4.2*n,r.sy),o.lineTo(r.sx,r.sy+3.6*n),o.lineTo(r.sx-4.2*n,r.sy),o.closePath(),o.fill(),o.restore()}function ii(o,e,t,a,n,i,r){let s=Math.max(.45,r);o.font=`800 ${Math.round(10.5*s)}px Inter, system-ui, sans-serif`,o.textAlign="center",o.textBaseline="middle";let l=7*s,d=16.5*s,c=o.measureText(a).width+l*2,p=5.5*s;o.fillStyle="rgba(18, 16, 26, 0.9)",o.strokeStyle=i,o.lineWidth=1.4*s,o.beginPath(),o.roundRect(e-c/2,t-d/2,c,d,p),o.fill(),o.stroke(),o.fillStyle=n,o.fillText(a,e,t+.5*s)}function dc(o,e,t,a,n){let i=Math.max(.45,n),s=1+Math.sin(a*10.5)*.12;o.save(),o.translate(e,t);let l=(16+a*26%14)*i;o.strokeStyle=`rgba(248, 113, 113, ${Math.max(0,.65-(l/i-16)/14*.65)})`,o.lineWidth=1.8*i,o.beginPath(),o.arc(0,0,l,0,Math.PI*2),o.stroke(),o.scale(s,s),o.shadowColor="#ef4444",o.shadowBlur=10*i,o.fillStyle="rgba(153, 27, 27, 0.96)",o.strokeStyle="#fef08a",o.lineWidth=2*i,o.beginPath(),o.arc(0,0,12.5*i,0,Math.PI*2),o.fill(),o.stroke(),o.shadowBlur=0,o.fillStyle="#fff7ed",o.beginPath(),o.arc(0,-1.6*i,6.2*i,Math.PI*.85,Math.PI*.15,!1),o.lineTo(4*i,4.6*i),o.lineTo(2*i,4.6*i),o.lineTo(2*i,6.8*i),o.lineTo(-2*i,6.8*i),o.lineTo(-2*i,4.6*i),o.lineTo(-4*i,4.6*i),o.closePath(),o.fill(),o.fillStyle="#7f1d1d",o.beginPath(),o.arc(-2.4*i,-1.4*i,1.55*i,0,Math.PI*2),o.arc(2.4*i,-1.4*i,1.55*i,0,Math.PI*2),o.fill(),o.beginPath(),o.moveTo(0,.3*i),o.lineTo(1.2*i,2.3*i),o.lineTo(-1.2*i,2.3*i),o.closePath(),o.fill(),o.restore()}function Xi(o,e,t,a,n,i,r){let s=Math.max(.45,r),l=.5+Math.sin(i*9)*.5,d=a==="ringout",c=a==="barrel-boom",p=a==="collision-unit"||a==="collision-prop",m=a==="fall-drop",u=d?"#ef4444":c?"#facc15":p?"#fb923c":m?"#f59e0b":"#fbbf24",h=d?"rgba(239, 68, 68, 0.38)":c?"rgba(250, 204, 21, 0.38)":"rgba(251, 146, 60, 0.34)",g=d?"#fef08a":c?"#fff7ed":"#fde68a",f=12*s,b=e.sx,y=e.sy-f,k=t.sx,T=t.sy-f,x=Math.hypot(k-b,T-y),j=Math.max(24*s,Math.min(54*s,x*.34)),M=(b+k)*.5,P=Math.min(y,T)-j;o.save(),o.strokeStyle=u,o.lineWidth=1.8*s,o.globalAlpha=.65+l*.3,o.beginPath(),o.ellipse(t.sx,t.sy,(11+l*4)*s,(6+l*2.2)*s,0,0,Math.PI*2),o.stroke(),o.globalAlpha=1,o.lineCap="round",o.beginPath(),o.moveTo(b,y),o.quadraticCurveTo(M,P,k,T),o.strokeStyle="rgba(18, 12, 20, 0.62)",o.lineWidth=6.4*s,o.stroke(),o.beginPath(),o.moveTo(b,y),o.quadraticCurveTo(M,P,k,T),o.strokeStyle=h,o.lineWidth=9*s,o.stroke(),o.beginPath(),o.moveTo(b,y),o.quadraticCurveTo(M,P,k,T),o.strokeStyle=u,o.lineWidth=3.2*s,o.setLineDash([7*s,5*s]),o.lineDashOffset=-i*48*s,o.stroke(),o.setLineDash([]);let H=i*1.65%1,R=Tl(b,y,M,P,k,T,H);o.fillStyle=g,o.beginPath(),o.arc(R.x,R.y,3.2*s,0,Math.PI*2),o.fill();let I=Tl(b,y,M,P,k,T,.99),B=Math.atan2(I.dy,I.dx),q=11.5*s;if(o.fillStyle=u,o.strokeStyle="#1f161b",o.lineWidth=1.4*s,o.beginPath(),o.moveTo(k,T),o.lineTo(k-Math.cos(B-.52)*q,T-Math.sin(B-.52)*q),o.lineTo(k-Math.cos(B)*q*.58,T-Math.sin(B)*q*.58),o.lineTo(k-Math.cos(B+.52)*q,T-Math.sin(B+.52)*q),o.closePath(),o.fill(),o.stroke(),d)dc(o,t.sx,t.sy-29*s,i,s),n&&ii(o,t.sx,t.sy-51*s,n,"#fef08a","#ef4444",s);else if(c){o.save(),o.translate(t.sx,t.sy-27*s),o.rotate(i*1.4);let $=1+l*.14;o.scale($,$),o.fillStyle="rgba(249, 115, 22, 0.92)",o.strokeStyle="#fef08a",o.lineWidth=1.4*s,o.beginPath();for(let z=0;z<16;z++){let Z=z/16*Math.PI*2,le=(z%2===0?15:8.5)*s;z===0?o.moveTo(Math.cos(Z)*le,Math.sin(Z)*le):o.lineTo(Math.cos(Z)*le,Math.sin(Z)*le)}o.closePath(),o.fill(),o.stroke(),o.restore(),ii(o,t.sx,t.sy-27*s,n||"BOOM!","#fef08a","#f97316",s)}else if(p){o.save(),o.translate(t.sx,t.sy-24*s);let $=1+l*.1;o.scale($,$),o.fillStyle="rgba(251, 146, 60, 0.85)",o.beginPath(),o.moveTo(0,-13*s),o.lineTo(4*s,-4*s),o.lineTo(13*s,0),o.lineTo(4*s,4*s),o.lineTo(0,13*s),o.lineTo(-4*s,4*s),o.lineTo(-13*s,0),o.lineTo(-4*s,-4*s),o.closePath(),o.fill(),o.restore(),n&&ii(o,t.sx,t.sy-26*s,n,"#fef08a","#fb923c",s)}else if(m){let $=Math.sin(i*7.5)*2.5*s;o.save(),o.strokeStyle="#fdba74",o.lineWidth=2.4*s,o.lineCap="round",o.lineJoin="round",o.beginPath(),o.moveTo(t.sx-6*s,t.sy-38*s+$),o.lineTo(t.sx,t.sy-31*s+$),o.lineTo(t.sx+6*s,t.sy-38*s+$),o.stroke(),o.restore(),n&&ii(o,t.sx,t.sy-22*s,n,"#fed7aa","#f59e0b",s)}else n&&ii(o,t.sx,t.sy-23*s,n,"#fef08a","#fbbf24",s);o.restore()}var be=Math.PI*2,Yi=Math.PI*.5,cc=[255,232,168],Cl={white:[255,255,255],gold:[253,224,71],orange:[251,146,60],red:[248,113,113],crimson:[220,38,38],cyan:[103,232,249],emerald:[110,231,183],violet:[192,132,252],yellow:[254,240,138]};function he(o,e,t){return o<e?e:o>t?t:o}function Ne(o,e,t){return o+(e-o)*t}function $t(o){let e=1-o;return 1-e*e*e}function pc(o){let e=1-o;return 1-e*e*e*e}function uc(o){return o>=1?1:1-Math.pow(2,-10*o)}function mn(o){return o*o}function Pl(o){let a=o-1;return 1+2.70158*a*a*a+1.70158*a*a}function U(o,e){let t=e<0?0:e>1?1:e;return`rgba(${o[0]},${o[1]},${o[2]},${t.toFixed(3)})`}function Zi(o,e,t){return[Math.round(Ne(o[0],e[0],t)),Math.round(Ne(o[1],e[1],t)),Math.round(Ne(o[2],e[2],t))]}function mc(o,e,t,a,n,i){let r=Math.min(i,a*.5,n*.5);o.beginPath(),o.moveTo(e+r,t),o.arcTo(e+a,t,e+a,t+n,r),o.arcTo(e+a,t+n,e,t+n,r),o.arcTo(e,t+n,e,t,r),o.arcTo(e,t,e+a,t,r),o.closePath()}function Fe(o,e,t){o.length>=t&&o.shift(),o.push(e)}var oo=class{constructor(){S(this,"colorCache",new Map);S(this,"softGlows",new Map);S(this,"hotGlows",new Map);S(this,"starFlares",new Map);S(this,"smokeDark");S(this,"smokeWarm");S(this,"smokeDust");this.smokeDark=this.createSmokeSprite([38,32,34],[20,18,22]),this.smokeWarm=this.createSmokeSprite([86,58,42],[44,30,26]),this.smokeDust=this.createSmokeSprite([198,174,134],[134,112,84]);let e=["#ffffff","#fef08a","#fde047","#fbbf24","#fb923c","#f97316","#ef4444","#dc2626","#6ee7b7","#a7f3d0","#7dd3fc","#38bdf8","#818cf8","#c084fc","#e9d5ff","#f472b6"];for(let t of e)this.getSoftGlow(t),this.getHotGlow(t);this.getStarFlare("#ffffff"),this.getStarFlare("#fef08a"),this.getStarFlare("#7dd3fc"),this.getStarFlare("#6ee7b7"),this.getStarFlare("#c084fc"),this.getStarFlare("#fb923c")}parseRgb(e){let t=this.colorCache.get(e);if(t)return t;let a=cc,n=e.trim().toLowerCase();if(n in Cl)a=Cl[n];else if(n.startsWith("#")){let i=n.slice(1);if(i.length===3){let r=parseInt(i[0]+i[0],16),s=parseInt(i[1]+i[1],16),l=parseInt(i[2]+i[2],16);!Number.isNaN(r)&&!Number.isNaN(s)&&!Number.isNaN(l)&&(a=[r,s,l])}else if(i.length>=6){let r=parseInt(i.slice(0,2),16),s=parseInt(i.slice(2,4),16),l=parseInt(i.slice(4,6),16);!Number.isNaN(r)&&!Number.isNaN(s)&&!Number.isNaN(l)&&(a=[r,s,l])}}else if(n.startsWith("rgb")){let i=n.match(/[\d.]+/g);i&&i.length>=3&&(a=[he(Math.round(Number(i[0])),0,255),he(Math.round(Number(i[1])),0,255),he(Math.round(Number(i[2])),0,255)])}return this.colorCache.size<256&&this.colorCache.set(e,a),a}evictIfFull(e){if(e.size>=56){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}getSoftGlow(e){let t=this.parseRgb(e),a=`${t[0]},${t[1]},${t[2]}`,n=this.softGlows.get(a);if(n)return n;this.evictIfFull(this.softGlows);let i=96,r=i*.5,s=document.createElement("canvas");s.width=i,s.height=i;let l=s.getContext("2d");if(l){let d=l.createRadialGradient(r,r,0,r,r,r);d.addColorStop(0,U(t,1)),d.addColorStop(.22,U(t,.72)),d.addColorStop(.5,U(t,.24)),d.addColorStop(.8,U(t,.05)),d.addColorStop(1,U(t,0)),l.fillStyle=d,l.fillRect(0,0,i,i)}return this.softGlows.set(a,s),s}getHotGlow(e){let t=this.parseRgb(e),a=`${t[0]},${t[1]},${t[2]}`,n=this.hotGlows.get(a);if(n)return n;this.evictIfFull(this.hotGlows);let i=96,r=i*.5,s=Zi(t,[255,255,255],.88),l=Zi(t,[255,255,255],.35),d=document.createElement("canvas");d.width=i,d.height=i;let c=d.getContext("2d");if(c){let p=c.createRadialGradient(r,r,0,r,r,r);p.addColorStop(0,U(s,1)),p.addColorStop(.16,U(l,.92)),p.addColorStop(.38,U(t,.5)),p.addColorStop(.7,U(t,.12)),p.addColorStop(1,U(t,0)),c.fillStyle=p,c.fillRect(0,0,i,i)}return this.hotGlows.set(a,d),d}getStarFlare(e){let t=this.parseRgb(e),a=`${t[0]},${t[1]},${t[2]}`,n=this.starFlares.get(a);if(n)return n;this.evictIfFull(this.starFlares);let i=128,r=i*.5,s=Zi(t,[255,255,255],.85),l=document.createElement("canvas");l.width=i,l.height=i;let d=l.getContext("2d");if(d){let c=d.createRadialGradient(r,r,0,r,r,r*.72);c.addColorStop(0,U(s,1)),c.addColorStop(.22,U(t,.55)),c.addColorStop(.6,U(t,.1)),c.addColorStop(1,U(t,0)),d.fillStyle=c,d.fillRect(0,0,i,i),d.save(),d.translate(r,r),d.globalCompositeOperation="lighter";for(let p=0;p<4;p++){let m=p%2===0?r*.96:r*.76,u=p%2===0?5.2:3.6,h=d.createLinearGradient(-m,0,m,0);h.addColorStop(0,U(t,0)),h.addColorStop(.35,U(t,.45)),h.addColorStop(.5,U(s,1)),h.addColorStop(.65,U(t,.45)),h.addColorStop(1,U(t,0)),d.fillStyle=h,d.beginPath(),d.moveTo(-m,0),d.quadraticCurveTo(0,-u,m,0),d.quadraticCurveTo(0,u,-m,0),d.closePath(),d.fill(),d.rotate(Math.PI*.5)}d.rotate(Math.PI*.25);for(let p=0;p<2;p++){let m=r*.46,u=d.createLinearGradient(-m,0,m,0);u.addColorStop(0,U(t,0)),u.addColorStop(.5,U(s,.72)),u.addColorStop(1,U(t,0)),d.fillStyle=u,d.beginPath(),d.moveTo(-m,0),d.quadraticCurveTo(0,-2.2,m,0),d.quadraticCurveTo(0,2.2,-m,0),d.closePath(),d.fill(),d.rotate(Math.PI*.5)}d.restore()}return this.starFlares.set(a,l),l}getSmokeSprite(e){return e==="dust"?this.smokeDust:e==="warm"?this.smokeWarm:this.smokeDark}createSmokeSprite(e,t){let i=document.createElement("canvas");i.width=96,i.height=96;let r=i.getContext("2d");if(r){let s=[{x:0,y:0,r:.76},{x:-.22,y:-.1,r:.52},{x:.22,y:-.06,r:.5},{x:-.1,y:.2,r:.48},{x:.16,y:.18,r:.46}];for(let l of s){let d=48+l.x*48,c=48+l.y*48,p=l.r*48,m=r.createRadialGradient(d,c,p*.08,d,c,p);m.addColorStop(0,U(e,.56)),m.addColorStop(.5,U(t,.34)),m.addColorStop(1,U(t,0)),r.fillStyle=m,r.beginPath(),r.arc(d,c,p,0,be),r.fill()}}return i}},Ji=class{constructor(){S(this,"sprites");S(this,"time",0);S(this,"particles",[]);S(this,"particleCursor",0);S(this,"shockwaves",[]);S(this,"decals",[]);S(this,"runes",[]);S(this,"slashes",[]);S(this,"cones",[]);S(this,"dashes",[]);S(this,"domes",[]);S(this,"arrows",[]);S(this,"beams",[]);S(this,"pillars",[]);S(this,"helixes",[]);S(this,"vortexes",[]);S(this,"bolts",[]);S(this,"fireballs",[]);S(this,"starbursts",[]);S(this,"auroras",[]);S(this,"sunrays",[]);S(this,"flashes",[]);S(this,"speedlines",[]);S(this,"floats",[]);this.sprites=new oo;for(let e=0;e<450;e++)this.particles.push({active:!1,x:0,y:0,vx:0,vy:0,size:1,scaleEnd:0,color:"#ffffff",rgb:[255,255,255],life:0,max:1,delay:0,gravity:0,drag:1,kind:"spark",rot:0,vrot:0,additive:!0,glowScale:2,swayAmp:0,swayFreq:0,phase:0,floorY:Number.POSITIVE_INFINITY,bounced:!1})}allocParticle(){let e=this.particles.length,t=Math.min(48,e);for(let i=0;i<t;i++){let r=(this.particleCursor+i)%e,s=this.particles[r];if(!s.active)return this.particleCursor=(r+1)%e,s}let a=this.particleCursor,n=2;for(let i=0;i<24;i++){let r=(this.particleCursor+i)%e,s=this.particles[r],l=s.max>0?s.life/s.max:0;l<n&&(n=l,a=r)}return this.particleCursor=(a+1)%e,this.particles[a]}emitParticle(e){let t=this.allocParticle();t.active=!0,t.x=e.x,t.y=e.y,t.vx=e.vx,t.vy=e.vy,t.size=e.size,t.scaleEnd=e.scaleEnd??(e.kind==="smoke"?2.1:.15),t.color=e.color,t.rgb=this.sprites.parseRgb(e.color),t.life=e.life,t.max=Math.max(.01,e.life),t.delay=e.delay??0,t.gravity=e.gravity??0,t.drag=e.drag??.96,t.kind=e.kind,t.rot=e.rot??Math.random()*be,t.vrot=e.vrot??0,t.additive=e.additive??(e.kind!=="smoke"&&e.kind!=="wood_splinter"),t.glowScale=e.glowScale??2.6,t.swayAmp=e.swayAmp??0,t.swayFreq=e.swayFreq??0,t.phase=e.phase??Math.random()*be,t.floorY=e.floorY??Number.POSITIVE_INFINITY,t.bounced=!1}addShockwave(e){Fe(this.shockwaves,{x:e.x,y:e.y,rx0:e.rx0,rx1:e.rx1,ratio:e.ratio??.5,color:e.color,rgb:this.sprites.parseRgb(e.color),width:e.width,life:e.life,max:Math.max(.01,e.life),delay:e.delay??0,innerGlow:e.innerGlow??.45,angle:e.angle??0,frontOnly:e.frontOnly??!1},40)}addFireball(e){Fe(this.fireballs,{x:e.x,y:e.y,r0:e.r0,r1:e.r1,color:e.color,rgb:this.sprites.parseRgb(e.color),life:e.life,max:Math.max(.01,e.life),delay:e.delay??0,hotCore:e.hotCore??!0,driftY:e.driftY??-14},36)}addStarBurst(e){Fe(this.starbursts,{x:e.x,y:e.y,r0:e.r0,r1:e.r1,points:e.points,rot:Math.random()*be,spin:e.spin??0,color:e.color,rgb:this.sprites.parseRgb(e.color),life:e.life,max:Math.max(.01,e.life),delay:e.delay??0,jagged:e.jagged??!0},22)}drawGlow(e,t,a,n,i,r,s=!1){if(r<=.005||n<=.5)return;let l=s?this.sprites.getHotGlow(i):this.sprites.getSoftGlow(i),d=e.globalAlpha;e.globalAlpha=d*Math.min(1,r),e.drawImage(l,t-n,a-n,n*2,n*2),e.globalAlpha=d}drawStarFlare(e,t,a,n,i,r,s=0){if(r<=.005||n<=1)return;let l=this.sprites.getStarFlare(i);e.save(),e.translate(t,a),s!==0&&e.rotate(s),e.globalAlpha*=Math.min(1,r),e.drawImage(l,-n,-n,n*2,n*2),e.restore()}spawnSparkBurst(e,t,a,n,i,r,s){let l=s?.angleCenter??0,d=s?.spread??be,c=s?.kind??"spark";for(let p=0;p<n;p++){let m=l+(Math.random()-.5)*d,u=i*(.4+Math.random()*.8)*r,h=Ne(s?.lifeMin??.24,s?.lifeMax??.52,Math.random()),g=Ne(s?.sizeMin??2.2,s?.sizeMax??4.8,Math.random())*r;this.emitParticle({x:e+(Math.random()-.5)*6*r,y:t+(Math.random()-.5)*6*r,vx:Math.cos(m)*u,vy:Math.sin(m)*u,size:g,color:p%4===0&&c==="spark"?"#ffffff":a,life:h,delay:s?.delayMax?Math.random()*s.delayMax:0,gravity:(s?.gravity??120)*r,drag:c==="spark"?.92:.95,kind:c,rot:m,vrot:c==="spark"?0:(Math.random()-.5)*8,glowScale:c==="spark"?2.4:2.8})}}spawnFeatherBurst(e,t,a,n,i,r,s=-70){for(let l=0;l<n;l++){let d=Math.random()*be,c=i*(.35+Math.random()*.95)*r,p=a[l%a.length];this.emitParticle({x:e+(Math.random()-.5)*14*r,y:t+(Math.random()-.5)*10*r,vx:Math.cos(d)*c,vy:Math.sin(d)*c*.72+s*r,size:(5.2+Math.random()*5.2)*r,scaleEnd:.75,color:p,life:.85+Math.random()*.85,gravity:56*r,drag:.94,kind:"feather",rot:Math.random()*be,vrot:(Math.random()-.5)*5.5,additive:!1,glowScale:1.5,swayAmp:(24+Math.random()*28)*r,swayFreq:3.4+Math.random()*2.8})}}spawnSmokePuffs(e,t,a,n,i,r,s=14,l=28,d=.14){let c=r==="dust"?"#d4be96":r==="warm"?"#6b4736":"#2c2528";for(let p=0;p<a;p++){let m=Math.random()*be,u=n*(.25+Math.random()*.85)*i;this.emitParticle({x:e+(Math.random()-.5)*14*i,y:t+(Math.random()-.5)*8*i,vx:Math.cos(m)*u,vy:Math.sin(m)*u*.48-(18+Math.random()*34)*i,size:Ne(s,l,Math.random())*i,scaleEnd:r==="dust"?1.85:2.35,color:c,life:.65+Math.random()*.75,delay:Math.random()*d,gravity:-24*i,drag:.93,kind:"smoke",rot:Math.random()*be,vrot:(Math.random()-.5)*.85,additive:!1})}}spawnWoodSplinters(e,t,a,n,i,r){let s=["#b8834a","#9c6838","#cfa064","#6f4824"];for(let l=0;l<a;l++){let d=-Math.PI*.15-Math.random()*Math.PI*.7,c=Math.random()<.5?-1:1,p=n*(.45+Math.random()*.85)*i;this.emitParticle({x:e+(Math.random()-.5)*12*i,y:t+(Math.random()-.5)*10*i,vx:Math.cos(d)*p*.85+c*(24+Math.random()*48)*i,vy:Math.sin(d)*p-(38+Math.random()*55)*i,size:(5+Math.random()*7)*i,scaleEnd:.85,color:s[l%s.length],life:.62+Math.random()*.52,gravity:430*i,drag:.98,kind:"wood_splinter",rot:Math.random()*be,vrot:(Math.random()-.5)*18,additive:!1,floorY:r})}}addScorchDecal(e,t,a,n){let i=Math.random()*1e3,r=[],s=9;for(let c=0;c<s;c++)r.push({angle:c/s*be+(Math.random()-.5)*.42,len:.72+Math.random()*.62,w:.14+Math.random()*.16});let l=[],d=6;for(let c=0;c<d;c++){let p=c/d*be+(Math.random()-.5)*.5,m=[{x:0,y:0}],u=0;for(let h=0;h<3;h++){u+=.22+Math.random()*.16;let g=p+(Math.random()-.5)*.48;m.push({x:Math.cos(g)*a*u,y:Math.sin(g)*n*u})}l.push(m)}Fe(this.decals,{x:e,y:t,rx:a,ry:n,rot:(Math.random()-.5)*.28,seed:i,tendrils:r,cracks:l,emberLife:5.5,emberMax:5.5,alpha:.92},24)}addGroundRune(e,t,a,n,i){Fe(this.runes,{x:e,y:t,r:a,color:n,rgb:this.sprites.parseRgb(n),life:i,max:Math.max(.1,i),delay:0,rot:Math.random()*be,spin:.75+Math.random()*.45,sides:6,ratio:.5},18)}triggerFlash(e,t,a){let n=Math.max(.05,a);Fe(this.flashes,{color:e,rgb:this.sprites.parseRgb(e),alpha:he(t,0,1),life:n,max:n,additive:!0,vignette:t>=.22},8)}triggerSpeedlines(e,t,a){let n=Math.max(.06,t);Fe(this.speedlines,{color:e,rgb:this.sprites.parseRgb(e),intensity:he(a,.1,1.5),life:n,max:n,seed:Math.random()*1e3,chromatic:a>=.55},4)}pushFloat(e,t,a,n,i,r,s){let l=e,d=t;for(let u=0;u<3;u++){let h=!1;for(let g of this.floats)Math.abs(g.x-l)<108&&Math.abs(g.y-d)<42&&(d-=38,h=!0);if(!h)break}let c=s?s.toUpperCase():"",p=a.toUpperCase(),m=i>=20||c.includes("COSTAS")||c.includes("CR\xCDT")||c.includes("CRIT")||c.includes("EXPLOS")||c.includes("ALTURA")||c.includes("RING")||p.includes("BOOM")||p.includes("LEVEL")||p.includes("ABISMO");Fe(this.floats,{x:l,y:d,text:a,color:n,rgb:this.sprites.parseRgb(n),size:i,life:r,max:Math.max(.1,r),sub:s,glow:m},48)}playSlash(e,t,a,n,i=!1){let r=(Math.random()-.5)*.8-.45,s=(i?54:40)*n;Fe(this.slashes,{x:e,y:t,r:s,angle:r,sweep:i?2.55:2.15,width:(i?18:12)*n,color:a,rgb:this.sprites.parseRgb(a),life:i?.34:.25,max:i?.34:.25,delay:0,double:!0,claw:!1,curve:.72},28),i&&(Fe(this.slashes,{x:e,y:t,r:s*1.12,angle:r+Math.PI*.58,sweep:2.35,width:14*n,color:"#fef08a",rgb:this.sprites.parseRgb("#fef08a"),life:.32,max:.32,delay:.055,double:!0,claw:!1,curve:.68},28),this.addShockwave({x:e,y:t+18*n,rx0:10*n,rx1:58*n,color:a,width:4.5*n,life:.34,innerGlow:.35}),this.addStarBurst({x:e,y:t,r0:8*n,r1:42*n,points:4,color:"#ffffff",life:.18,spin:2.2,jagged:!1}),this.triggerFlash(a,.12,.12)),this.spawnSparkBurst(e,t,a,i?20:12,i?235:175,n,{angleCenter:r+.6,spread:1.5,gravity:140,sizeMin:2.4,sizeMax:i?5.2:4,lifeMin:.18,lifeMax:.42})}playShieldSlam(e,t,a,n,i){let r=Math.hypot(a,n),s=r>.001?a/r:1,l=r>.001?n/r:0;for(let d=0;d<3;d++)Fe(this.cones,{x:e+s*(d*12)*i,y:t+l*(d*8)*i,dirX:s,dirY:l,r0:(14+d*6)*i,r1:(62+d*24)*i,spread:1.32-d*.12,color:d===0?"#fef08a":"#7dd3fc",rgb:this.sprites.parseRgb(d===0?"#fef08a":"#7dd3fc"),life:.34,max:.34,delay:d*.045},14);this.addShockwave({x:e+s*12*i,y:t+18*i+l*6*i,rx0:10*i,rx1:68*i,color:"#f6e7be",width:5.5*i,life:.38,innerGlow:.42}),this.addStarBurst({x:e+s*8*i,y:t,r0:10*i,r1:48*i,points:8,color:"#fef08a",life:.22,spin:1.6,jagged:!0}),this.spawnSmokePuffs(e+s*14*i,t+18*i,7,75,i,"dust",11,20,.06),this.spawnSparkBurst(e,t,"#fef08a",16,220,i,{angleCenter:Math.atan2(l,s),spread:1.35,gravity:160,sizeMin:2.6,sizeMax:5,lifeMin:.22,lifeMax:.46})}playSolarDash(e,t,a,n,i){let r=[];for(let c=0;c<8;c++)r.push({t:(c+.5)/8,off:(Math.random()-.5)*18*i,r:(5+Math.random()*6)*i,phase:Math.random()*be});Fe(this.dashes,{x1:e,y1:t,x2:a,y2:n,color:"#fde047",rgb:this.sprites.parseRgb("#fde047"),zoom:i,life:.48,max:.48,orbs:r},12);let s=a-e,l=n-t,d=Math.atan2(l,s);for(let c=0;c<16;c++){let p=c/15,m=Ne(e,a,p),u=Ne(t,n,p);this.emitParticle({x:m+(Math.random()-.5)*10*i,y:u+(Math.random()-.5)*10*i,vx:-Math.cos(d)*(40+Math.random()*90)*i,vy:-Math.sin(d)*(40+Math.random()*90)*i-15*i,size:(3+Math.random()*3.5)*i,color:c%3===0?"#ffffff":"#fde047",life:.34+Math.random()*.28,delay:p*.08,gravity:-25*i,drag:.92,kind:"ember",glowScale:3})}this.addStarBurst({x:a,y:n,r0:10*i,r1:52*i,points:6,color:"#fef08a",life:.26,delay:.05,spin:2,jagged:!1}),this.addShockwave({x:a,y:n+16*i,rx0:10*i,rx1:52*i,color:"#fde047",width:4*i,life:.36,delay:.04,innerGlow:.4})}playBastion(e,t,a){Fe(this.domes,{x:e,y:t,r:42*a,h:64*a,zoom:a,life:.92,max:.92,rot:0},10),this.addGroundRune(e,t+6*a,44*a,"#7dd3fc",.95),this.addShockwave({x:e,y:t+6*a,rx0:12*a,rx1:58*a,color:"#fde047",width:4*a,life:.45,innerGlow:.38});for(let n=0;n<16;n++){let i=n/16*be;this.emitParticle({x:e+Math.cos(i)*32*a,y:t+6*a+Math.sin(i)*14*a,vx:Math.cos(i)*12*a,vy:-(52+Math.random()*68)*a,size:(3+Math.random()*2.5)*a,color:n%2===0?"#7dd3fc":"#fef08a",life:.55+Math.random()*.35,delay:Math.random()*.16,gravity:-18*a,drag:.95,kind:n%4===0?"ring_spark":"spark",glowScale:2.8})}}playArrow(e,t,a,n,i,r,s,l=!1){let d=Math.hypot(a-e,n-t),c=he(.18+d/(1600*Math.max(.5,s)),.18,.42);Fe(this.arrows,{x1:e,y1:t,x2:a,y2:n,arc:i,color:r,rgb:this.sprites.parseRgb(r),zoom:s,heavy:l,rain:!1,life:c,max:c,delay:0,impacted:!1},56)}playArrowRain(e,t,a,n,i){let r=a.length>0?a:[{x:0,y:0}],s=14;for(let l=0;l<s;l++){let d=r[l%r.length],c=(Math.random()-.5)*24*i,p=(Math.random()-.5)*12*i,m=e+d.x+c,u=t+d.y+p,h=(110+(Math.random()-.5)*34)*i,g=(430+Math.random()*90)*i,f=l*.038+Math.random()*.025;Fe(this.arrows,{x1:m-h,y1:u-g,x2:m,y2:u,arc:22*i,color:n,rgb:this.sprites.parseRgb(n),zoom:i,heavy:l%5===0,rain:!0,life:.24,max:.24,delay:f,impacted:!1},56)}this.addGroundRune(e,t+4*i,62*i,n,.85),this.addShockwave({x:e,y:t+4*i,rx0:18*i,rx1:86*i,color:n,width:3.5*i,life:.52,delay:.2,innerGlow:.3})}playSolarBeam(e,t,a,n,i){Fe(this.beams,{x1:e,y1:t,x2:a,y2:n,color:"#fde047",rgb:this.sprites.parseRgb("#fde047"),zoom:i,width:18*i,life:.52,max:.52,phase:Math.random()*be},12),this.addShockwave({x:a,y:n+16*i,rx0:10*i,rx1:64*i,color:"#fef08a",width:5*i,life:.42,innerGlow:.5}),this.addStarBurst({x:a,y:n,r0:12*i,r1:54*i,points:6,color:"#fef08a",life:.34,spin:1.8,jagged:!1}),this.triggerFlash("#fef08a",.14,.16);for(let r=0;r<18;r++){let s=Math.random(),l=Ne(e,a,s),d=Ne(t,n,s);this.emitParticle({x:l,y:d,vx:(Math.random()-.5)*90*i,vy:(Math.random()-.5)*90*i-25*i,size:(2.6+Math.random()*3.4)*i,color:r%3===0?"#ffffff":r%2===0?"#fde047":"#fb923c",life:.28+Math.random()*.34,gravity:-20*i,drag:.94,kind:r%2===0?"ember":"spark",glowScale:2.8})}}playLightPillar(e,t,a,n,i=!1){let r=(i?86:48)*n,s=(i?580:440)*n;Fe(this.pillars,{x:e,y:t,w:r,h:s,color:a,rgb:this.sprites.parseRgb(a),life:i?.85:.62,max:i?.85:.62,delay:0,big:i,soft:!1,rise:!1},18),this.addGroundRune(e,t+6*n,(i?74:44)*n,a,i?1.15:.82),this.addShockwave({x:e,y:t+6*n,rx0:10*n,rx1:(i?112:66)*n,color:a,width:(i?7:4.5)*n,life:i?.58:.42,innerGlow:.55}),i&&(this.addShockwave({x:e,y:t+6*n,rx0:18*n,rx1:148*n,color:"#fef08a",width:3.5*n,life:.66,delay:.09,innerGlow:.28}),this.triggerFlash(a,.2,.22));let l=i?28:16;for(let d=0;d<l;d++){let c=Math.random()*be,p=Math.random()*(i?48:26)*n;this.emitParticle({x:e+Math.cos(c)*p,y:t+Math.sin(c)*p*.42,vx:(Math.random()-.5)*28*n,vy:-(85+Math.random()*(i?150:95))*n,size:(2.8+Math.random()*3.8)*n,color:d%3===0?"#ffffff":a,life:.55+Math.random()*.55,delay:Math.random()*.16,gravity:-35*n,drag:.96,kind:d%4===0?"ring_spark":"ember",glowScale:3,swayAmp:12*n,swayFreq:4+Math.random()*2})}}playHealSpiral(e,t,a){Fe(this.pillars,{x:e,y:t,w:44*a,h:195*a,color:"#6ee7b7",rgb:this.sprites.parseRgb("#6ee7b7"),life:.78,max:.78,delay:0,big:!1,soft:!0,rise:!0},18),Fe(this.helixes,{x:e,y:t,r:30*a,h:88*a,color:"#6ee7b7",rgb:this.sprites.parseRgb("#6ee7b7"),life:.88,max:.88,zoom:a,phase:Math.random()*be},12),this.addGroundRune(e,t+6*a,38*a,"#6ee7b7",1.05),this.addShockwave({x:e,y:t+6*a,rx0:10*a,rx1:54*a,color:"#a7f3d0",width:3.5*a,life:.52,innerGlow:.35});for(let n=0;n<14;n++){let i=n/14*be,r=(12+Math.random()*22)*a;this.emitParticle({x:e+Math.cos(i)*r,y:t+Math.sin(i)*r*.45-Math.random()*14*a,vx:Math.cos(i)*14*a,vy:-(52+Math.random()*58)*a,size:(4.6+Math.random()*3.8)*a,scaleEnd:.35,color:n%3===0?"#fef08a":"#a7f3d0",life:.7+Math.random()*.48,delay:Math.random()*.24,gravity:-16*a,drag:.96,kind:n%3===2?"petal":"cross_plus",glowScale:2.4,swayAmp:12*a,swayFreq:3.5+Math.random()*2})}}playClawSlash(e,t,a){let i=11.5*a,r=-Math.sin(-.68),s=Math.cos(-.68);for(let l=-1;l<=1;l++)Fe(this.slashes,{x:e+r*l*i,y:t+s*l*i,r:(42-Math.abs(l)*4)*a,angle:-.68+l*.04,sweep:1.72,width:(8.5-Math.abs(l)*1.1)*a,color:"#dc2626",rgb:this.sprites.parseRgb("#dc2626"),life:.29,max:.29,delay:(l+1)*.042,double:!1,claw:!0,curve:.42},28);this.spawnFeatherBurst(e,t,["#dc2626","#7f1d1d","#fca5a5","#f5e6d3"],10,125,a,-48),this.spawnSparkBurst(e,t,"#f87171",12,195,a,{angleCenter:-.68+Math.PI*.45,spread:1.25,gravity:160,sizeMin:2.2,sizeMax:4.2})}playWindVortex(e,t,a,n=1){Fe(this.vortexes,{x:e,y:t,rBottom:22*a*n,rTop:62*a*n,h:96*a*n,color:"#c4b5fd",rgb:this.sprites.parseRgb("#c4b5fd"),life:.72,max:.72,delay:0,rot:Math.random()*be,spin:9.2,ribbons:4,zoom:a*n},18),this.addShockwave({x:e,y:t+8*a,rx0:14*a*n,rx1:76*a*n,color:"#e0f2fe",width:3.6*a,life:.48,innerGlow:.28}),this.spawnFeatherBurst(e,t-12*a,["#f8fafc","#e9d5ff","#bae6fd","#fde68a"],Math.round(14*he(n,.7,1.8)),155*n,a,-88*n),this.spawnSparkBurst(e,t-10*a,"#bae6fd",12,150*n,a,{gravity:-40,sizeMin:2,sizeMax:3.8,lifeMin:.3,lifeMax:.58})}playLightningBolt(e,t,a){let n=e+(Math.random()-.5)*90*a,i=t-470*a,r=this.buildFractalBolt(n,i,e,t,5,48*a),s=[{pts:r,width:1,alpha:1}],l=5;for(let d=0;d<l;d++){let c=he(Math.floor(r.length*(.14+d/l*.62)),1,r.length-2),p=r[c],m=d%2===0?-1:1,u=p.x+m*(36+Math.random()*88)*a,h=p.y+(55+Math.random()*115)*a,g=this.buildFractalBolt(p.x,p.y,u,h,3,22*a);s.push({pts:g,width:.42+Math.random()*.25,alpha:.78})}Fe(this.bolts,{x:e,y:t,zoom:a,color:"#818cf8",rgb:this.sprites.parseRgb("#818cf8"),coreRgb:[224,242,254],life:.44,max:.44,delay:0,branches:s,flickerSeed:Math.random()*100},14),this.addFireball({x:e,y:t-4*a,r0:14*a,r1:72*a,color:"#93c5fd",life:.24,hotCore:!0,driftY:-4}),this.addShockwave({x:e,y:t+4*a,rx0:10*a,rx1:82*a,color:"#bae6fd",width:5*a,life:.42,innerGlow:.55}),this.addGroundRune(e,t+4*a,42*a,"#a5b4fc",.65),this.triggerFlash("#e0e7ff",.22,.16),this.spawnSparkBurst(e,t-6*a,"#bae6fd",22,245,a,{gravity:110,sizeMin:2.5,sizeMax:5.5,lifeMin:.22,lifeMax:.52,kind:"lightning_mote"})}buildFractalBolt(e,t,a,n,i,r){let s=[{x:e,y:t},{x:a,y:n}],l=r;for(let d=0;d<i;d++){let c=[s[0]];for(let p=0;p<s.length-1;p++){let m=s[p],u=s[p+1],h=(m.x+u.x)*.5,g=(m.y+u.y)*.5,f=u.x-m.x,b=u.y-m.y,y=Math.hypot(f,b)||1,k=-b/y,T=f/y,x=(Math.random()-.5)*2*l;c.push({x:h+k*x,y:g+T*x}),c.push(u)}s=c,l*=.54}return s}playBarrelExplosion(e,t,a){this.addScorchDecal(e,t+6*a,52*a,26*a),this.addFireball({x:e,y:t-10*a,r0:18*a,r1:96*a,color:"#fef08a",life:.28,hotCore:!0,driftY:-10*a});let n=[{ox:-18,oy:-6,r0:14,r1:68,c:"#fb923c",delay:.03,life:.42},{ox:20,oy:-8,r0:14,r1:66,c:"#f97316",delay:.04,life:.44},{ox:0,oy:-26,r0:16,r1:76,c:"#fbbf24",delay:.05,life:.46},{ox:-10,oy:-34,r0:14,r1:64,c:"#ef4444",delay:.09,life:.5},{ox:14,oy:-22,r0:12,r1:58,c:"#ea580c",delay:.11,life:.48}];for(let i of n)this.addFireball({x:e+i.ox*a,y:t+i.oy*a,r0:i.r0*a,r1:i.r1*a,color:i.c,life:i.life,delay:i.delay,hotCore:i.delay<.06,driftY:-28*a});this.addShockwave({x:e,y:t+6*a,rx0:12*a,rx1:124*a,color:"#fef08a",width:9*a,life:.42,innerGlow:.65}),this.addShockwave({x:e,y:t+6*a,rx0:20*a,rx1:158*a,color:"#fb923c",width:5*a,life:.58,delay:.08,innerGlow:.34}),this.triggerFlash("#ffedd5",.34,.24),this.triggerSpeedlines("#fbbf24",.28,.62),this.spawnSparkBurst(e,t-10*a,"#fef08a",26,290,a,{gravity:190,sizeMin:2.6,sizeMax:5.8,lifeMin:.28,lifeMax:.58});for(let i=0;i<24;i++){let r=-Math.PI*(.12+Math.random()*.76),s=(45+Math.random()*145)*a;this.emitParticle({x:e+(Math.random()-.5)*44*a,y:t+(Math.random()-.5)*18*a,vx:Math.cos(r)*s,vy:Math.sin(r)*s-30*a,size:(2.4+Math.random()*3.4)*a,color:i%3===0?"#fde047":i%2===0?"#fb923c":"#ef4444",life:.85+Math.random()*.85,delay:.06+Math.random()*.24,gravity:-42*a,drag:.96,kind:"ember",glowScale:3.2,swayAmp:18*a,swayFreq:3.2+Math.random()*2.5})}this.spawnSmokePuffs(e,t-12*a,11,95,a,"dark",18,36,.2),this.spawnSmokePuffs(e,t-6*a,7,75,a,"warm",16,28,.14),this.spawnWoodSplinters(e,t-8*a,14,240,a,t+10*a)}playCrateBreak(e,t,a){this.spawnWoodSplinters(e,t-8*a,16,175,a,t+8*a),this.spawnSmokePuffs(e,t-4*a,9,68,a,"dust",12,22,.06),this.addStarBurst({x:e,y:t-8*a,r0:8*a,r1:34*a,points:6,color:"#fde68a",life:.18,spin:1.5,jagged:!0}),this.spawnSparkBurst(e,t-6*a,"#fde68a",8,130,a,{gravity:210,sizeMin:2,sizeMax:3.4,lifeMin:.2,lifeMax:.36})}playCollisionImpact(e,t,a){this.addStarBurst({x:e,y:t,r0:14*a,r1:68*a,points:10,color:"#fef08a",life:.26,spin:.8,jagged:!0}),this.addStarBurst({x:e,y:t,r0:8*a,r1:42*a,points:6,color:"#fb923c",life:.22,delay:.03,spin:-1.6,jagged:!0}),this.addShockwave({x:e,y:t+10*a,rx0:10*a,rx1:62*a,color:"#fde047",width:5*a,life:.34,innerGlow:.45}),this.spawnSparkBurst(e,t,"#fde047",18,250,a,{gravity:190,sizeMin:2.4,sizeMax:5}),this.spawnWoodSplinters(e,t,6,155,a,t+20*a),this.spawnSmokePuffs(e,t+6*a,5,65,a,"dust",10,18,.04),this.triggerFlash("#fef3c7",.14,.12)}playRingOutBurst(e,t,a){this.addFireball({x:e,y:t,r0:16*a,r1:86*a,color:"#fb923c",life:.36,hotCore:!0,driftY:-22*a}),this.addShockwave({x:e,y:t+6*a,rx0:12*a,rx1:112*a,color:"#ef4444",width:6.5*a,life:.54,innerGlow:.5}),this.addShockwave({x:e,y:t+6*a,rx0:8*a,rx1:82*a,color:"#fde047",width:4*a,life:.42,delay:.06,innerGlow:.38}),this.playWindVortex(e,t,a*.9,1),this.spawnFeatherBurst(e,t,["#ffffff","#fef08a","#fca5a5","#fdba74"],24,195,a,-130),this.spawnSparkBurst(e,t,"#fb923c",18,220,a,{angleCenter:-Yi,spread:1.65,gravity:95,sizeMin:2.5,sizeMax:5}),this.triggerFlash("#ef4444",.22,.24),this.triggerSpeedlines("#fdba74",.34,.65)}playLevelUp(e,t,a){Fe(this.pillars,{x:e,y:t,w:62*a,h:480*a,color:"#fef08a",rgb:this.sprites.parseRgb("#fef08a"),life:1.15,max:1.15,delay:0,big:!0,soft:!1,rise:!0},18),this.addGroundRune(e,t+6*a,56*a,"#fde047",1.45),this.addGroundRune(e,t+6*a,36*a,"#ffffff",1.25);for(let n=0;n<3;n++)this.addShockwave({x:e,y:t+6*a-n*16*a,rx0:12*a,rx1:(76+n*24)*a,color:n===0?"#ffffff":"#fde047",width:(5-n)*a,life:.65,delay:n*.12,innerGlow:.45});this.addStarBurst({x:e,y:t-24*a,r0:14*a,r1:88*a,points:8,color:"#fef08a",life:.56,spin:1.4,jagged:!1});for(let n=0;n<30;n++){let i=Math.random()*be,r=Math.random()*34*a;this.emitParticle({x:e+Math.cos(i)*r,y:t+Math.sin(i)*r*.4,vx:Math.cos(i)*32*a,vy:-(80+Math.random()*145)*a,size:(3.4+Math.random()*4.2)*a,scaleEnd:.25,color:n%3===0?"#ffffff":n%2===0?"#fef08a":"#fbbf24",life:.78+Math.random()*.72,delay:Math.random()*.28,gravity:-28*a,drag:.96,kind:n%5===0?"cross_plus":n%3===0?"ring_spark":"ember",glowScale:3,swayAmp:14*a,swayFreq:3.4+Math.random()*2})}this.triggerFlash("#fef08a",.24,.28)}playUltimateEffect(e,t,a,n,i,r){let s=Math.max(.6,r);if(e==="aurora"){let l=[[[110,231,183],[125,211,252],-i*.24,0],[[125,211,252],[192,132,252],-i*.14,.12],[[254,240,138],[110,231,183],-i*.05,.22],[[167,243,208],[244,114,182],i*.06,.3]];for(let[c,p,m,u]of l)Fe(this.auroras,{cx:t,cy:a,w:n*1.18,h:Math.max(120,i*.24),yOffset:m,rgbA:c,rgbB:p,phase:Math.random()*be,speed:2.2+Math.random()*1.1,life:1.55,max:1.55,delay:u},12);Fe(this.pillars,{x:t,y:a,w:112*s,h:Math.max(i*.95,580*s),color:"#6ee7b7",rgb:this.sprites.parseRgb("#6ee7b7"),life:1.3,max:1.3,delay:0,big:!0,soft:!0,rise:!0},18),this.addGroundRune(t,a+12*s,128*s,"#6ee7b7",1.65),this.addGroundRune(t,a+12*s,86*s,"#fef08a",1.45),this.addShockwave({x:t,y:a+12*s,rx0:24*s,rx1:Math.min(n*.45,290*s),color:"#a7f3d0",width:7*s,life:.95,innerGlow:.5}),this.addShockwave({x:t,y:a+12*s,rx0:18*s,rx1:Math.min(n*.36,220*s),color:"#fef08a",width:5*s,life:.85,delay:.14,innerGlow:.38});let d=["#6ee7b7","#7dd3fc","#fef08a","#e9d5ff","#f9a8d4"];for(let c=0;c<64;c++){let p=Math.random()*n,m=Math.random()*i*.85;this.emitParticle({x:p,y:m,vx:(Math.random()-.5)*48,vy:-(35+Math.random()*88),size:(4.4+Math.random()*5.2)*Math.min(1.3,s),scaleEnd:.3,color:d[c%d.length],life:.95+Math.random()*.9,delay:Math.random()*.55,gravity:-18,drag:.96,kind:c%3===0?"cross_plus":c%3===1?"petal":"ember",glowScale:2.8,swayAmp:26,swayFreq:2.8+Math.random()*2.2})}this.triggerFlash("#a7f3d0",.34,.42),this.triggerSpeedlines("#7dd3fc",.52,.55);return}if(e==="feathers"){this.playWindVortex(t,a,s,1.85),Fe(this.vortexes,{x:t,y:a,rBottom:56*s,rTop:158*s,h:210*s,color:"#fde047",rgb:this.sprites.parseRgb("#fde047"),life:1.05,max:1.05,delay:.12,rot:1.4,spin:-11.5,ribbons:5,zoom:s*1.4},18),this.addGroundRune(t,a+12*s,120*s,"#c084fc",1.35);for(let l=0;l<3;l++)this.addShockwave({x:t,y:a+10*s,rx0:22*s,rx1:Math.min(n*.46,(210+l*75)*s),color:l===1?"#fde047":"#c084fc",width:(8-l*1.6)*s,life:.68,delay:l*.1,innerGlow:.42});this.spawnFeatherBurst(t,a,["#ffffff","#e9d5ff","#c084fc","#fde68a","#bae6fd"],82,360,s,-120),this.spawnSparkBurst(t,a,"#fde047",28,340,s,{gravity:65,sizeMin:2.6,sizeMax:5.5,lifeMin:.36,lifeMax:.72}),this.triggerFlash("#e9d5ff",.38,.36),this.triggerSpeedlines("#c084fc",.72,1.05);return}Fe(this.sunrays,{cx:t,cy:a,r:Math.hypot(n,i)*.78,rays:16,rot:Math.random()*be,spin:.42,rgb:[254,240,138],life:1.55,max:1.55},6),this.playLightPillar(t,a,"#fef08a",s*1.45,!0),this.addFireball({x:t,y:a-14*s,r0:28*s,r1:Math.min(n*.34,240*s),color:"#fde047",life:.65,hotCore:!0,driftY:-12*s}),this.addGroundRune(t,a+12*s,146*s,"#fb923c",1.6),this.addGroundRune(t,a+12*s,96*s,"#fef08a",1.4);for(let l=0;l<3;l++)this.addShockwave({x:t,y:a+12*s,rx0:20*s,rx1:Math.min(n*.5,(220+l*95)*s),color:l===0?"#ffffff":l===1?"#fde047":"#fb923c",width:(10-l*2)*s,life:.85,delay:l*.12,innerGlow:.58});for(let l=0;l<72;l++){let d=Math.random()*be,c=Math.random()*Math.min(n*.38,280),p=80+Math.random()*280;this.emitParticle({x:t+Math.cos(d)*c*.32,y:a+Math.sin(d)*c*.22,vx:Math.cos(d)*p,vy:Math.sin(d)*p*.62-65,size:(3.2+Math.random()*5)*Math.min(1.25,s),color:l%3===0?"#ffffff":l%2===0?"#fef08a":"#fb923c",life:.68+Math.random()*.82,delay:Math.random()*.32,gravity:-32,drag:.95,kind:l%3===0?"spark":"ember",glowScale:3.1,swayAmp:16,swayFreq:3.6+Math.random()*2})}this.triggerFlash("#fff7ed",.48,.44),this.triggerSpeedlines("#fde047",.72,1.15)}playAmbientBarrelSpark(e,t,a){this.emitParticle({x:e+(Math.random()-.5)*6*a,y:t+(Math.random()-.5)*4*a,vx:(Math.random()-.5)*28*a,vy:-(28+Math.random()*38)*a,size:(1.9+Math.random()*2)*a,color:Math.random()<.4?"#fef08a":"#fb923c",life:.34+Math.random()*.26,gravity:40*a,drag:.95,kind:"ember",glowScale:2.8,swayAmp:6*a,swayFreq:5}),Math.random()<.35&&this.emitParticle({x:e,y:t-2*a,vx:(Math.random()-.5)*10*a,vy:-(16+Math.random()*14)*a,size:(5+Math.random()*4)*a,scaleEnd:2,color:"#3c3234",life:.65,gravity:-8*a,drag:.96,kind:"smoke",additive:!1})}playShrineSpark(e,t,a){let n=Math.random()<.35;this.emitParticle({x:e+(Math.random()-.5)*26*a,y:t+(Math.random()-.5)*10*a,vx:(Math.random()-.5)*12*a,vy:-(22+Math.random()*28)*a,size:(n?4+Math.random()*2.2:2.2+Math.random()*2.2)*a,scaleEnd:.25,color:Math.random()<.5?"#6ee7b7":"#fef08a",life:.9+Math.random()*.75,gravity:-8*a,drag:.98,kind:n?"cross_plus":"ember",glowScale:2.7,swayAmp:10*a,swayFreq:2.4+Math.random()*1.4})}clear(){for(let e=0;e<this.particles.length;e++)this.particles[e].active=!1;this.particleCursor=0,this.shockwaves.length=0,this.decals.length=0,this.runes.length=0,this.slashes.length=0,this.cones.length=0,this.dashes.length=0,this.domes.length=0,this.arrows.length=0,this.beams.length=0,this.pillars.length=0,this.helixes.length=0,this.vortexes.length=0,this.bolts.length=0,this.fireballs.length=0,this.starbursts.length=0,this.auroras.length=0,this.sunrays.length=0,this.flashes.length=0,this.speedlines.length=0,this.floats.length=0}update(e){let t=he(e,0,.05);this.time+=t;let a=t*60;for(let n=0;n<this.particles.length;n++){let i=this.particles[n];if(!i.active)continue;if(i.delay>0){i.delay-=t;continue}if(i.life-=t,i.life<=0){i.active=!1;continue}let r=Math.pow(i.drag,a);i.vx*=r,i.vy*=r,i.vy+=i.gravity*t,i.swayAmp>0&&(i.x+=Math.sin(this.time*i.swayFreq+i.phase)*i.swayAmp*t),i.x+=i.vx*t,i.y+=i.vy*t,i.rot+=i.vrot*t,i.kind==="spark"?i.rot=Math.atan2(i.vy,i.vx):i.y>i.floorY&&i.vy>0&&!i.bounced&&(i.y=i.floorY,i.vy=-i.vy*.36,i.vx*=.62,i.vrot*=.55,i.bounced=!0)}this.stepTimed(this.shockwaves,t),this.stepTimed(this.slashes,t),this.stepTimed(this.cones,t),this.stepTimed(this.fireballs,t),this.stepTimed(this.starbursts,t),this.stepTimed(this.pillars,t),this.stepTimed(this.bolts,t),this.stepTimed(this.auroras,t);for(let n=this.decals.length-1;n>=0;n--)this.decals[n].emberLife>0&&(this.decals[n].emberLife=Math.max(0,this.decals[n].emberLife-t));for(let n=this.runes.length-1;n>=0;n--){let i=this.runes[n];if(i.delay>0){i.delay-=t;continue}i.life-=t,i.rot+=i.spin*t,i.life<=0&&this.runes.splice(n,1)}for(let n=this.dashes.length-1;n>=0;n--)this.dashes[n].life-=t,this.dashes[n].life<=0&&this.dashes.splice(n,1);for(let n=this.domes.length-1;n>=0;n--){let i=this.domes[n];i.life-=t,i.rot+=1.45*t,i.life<=0&&this.domes.splice(n,1)}for(let n=this.beams.length-1;n>=0;n--){let i=this.beams[n];i.life-=t,i.phase+=14*t,i.life<=0&&this.beams.splice(n,1)}for(let n=this.helixes.length-1;n>=0;n--){let i=this.helixes[n];i.life-=t,i.phase+=7.2*t,i.life<=0&&this.helixes.splice(n,1)}for(let n=this.vortexes.length-1;n>=0;n--){let i=this.vortexes[n];if(i.delay>0){i.delay-=t;continue}i.life-=t,i.rot+=i.spin*t,i.life<=0&&this.vortexes.splice(n,1)}for(let n=this.sunrays.length-1;n>=0;n--){let i=this.sunrays[n];i.life-=t,i.rot+=i.spin*t,i.life<=0&&this.sunrays.splice(n,1)}for(let n=this.flashes.length-1;n>=0;n--)this.flashes[n].life-=t,this.flashes[n].life<=0&&this.flashes.splice(n,1);for(let n=this.speedlines.length-1;n>=0;n--)this.speedlines[n].life-=t,this.speedlines[n].life<=0&&this.speedlines.splice(n,1);for(let n=this.arrows.length-1;n>=0;n--){let i=this.arrows[n];if(i.delay>0){i.delay-=t;continue}i.life-=t,i.life<=0&&(i.impacted||(i.impacted=!0,this.onArrowImpact(i)),this.arrows.splice(n,1))}for(let n=this.floats.length-1;n>=0;n--){let i=this.floats[n];i.life-=t;let r=he(1-i.life/i.max,0,1),s=(1-$t(r))*48+8;i.y-=s*t,i.life<=0&&this.floats.splice(n,1)}}stepTimed(e,t){for(let a=e.length-1;a>=0;a--){let n=e[a];if(n.delay>0){n.delay-=t;continue}n.life-=t,n.life<=0&&e.splice(a,1)}}onArrowImpact(e){let t=e.zoom,a=e.x2,n=e.y2;if(e.rain){this.addShockwave({x:a,y:n+3*t,rx0:4*t,rx1:(e.heavy?36:24)*t,color:e.color,width:(e.heavy?3.4:2.2)*t,life:.28,innerGlow:.35}),this.spawnSparkBurst(a,n,e.color,e.heavy?7:4,110,t,{angleCenter:-Yi,spread:1.5,gravity:220,sizeMin:1.8,sizeMax:3.2,lifeMin:.16,lifeMax:.3}),Math.random()<.65&&this.spawnSmokePuffs(a,n+2*t,1,24,t,"dust",7,12,.02);return}this.addStarBurst({x:a,y:n,r0:5*t,r1:(e.heavy?38:24)*t,points:6,color:e.heavy?"#fef08a":e.color,life:.16,spin:2,jagged:!1}),this.spawnSmokePuffs(a,n+2*t,e.heavy?4:2,42,t,"dust",8,15,.03),this.spawnSparkBurst(a,n,e.color,e.heavy?12:7,e.heavy?185:135,t,{gravity:160,sizeMin:2,sizeMax:e.heavy?4.4:3.2,lifeMin:.16,lifeMax:.36})}drawDecals(e){if(!(this.decals.length===0&&this.runes.length===0)){for(let t of this.decals){e.save(),e.translate(t.x,t.y),e.rotate(t.rot),e.scale(1,t.ry/Math.max(1,t.rx));let a=e.createRadialGradient(0,0,t.rx*.08,0,0,t.rx*1.32);a.addColorStop(0,`rgba(12, 9, 10, ${(.78*t.alpha).toFixed(3)})`),a.addColorStop(.45,`rgba(24, 18, 16, ${(.62*t.alpha).toFixed(3)})`),a.addColorStop(.76,`rgba(38, 28, 22, ${(.28*t.alpha).toFixed(3)})`),a.addColorStop(1,"rgba(20, 14, 12, 0)"),e.fillStyle=a,e.beginPath(),e.arc(0,0,t.rx*1.32,0,be),e.fill(),e.fillStyle=`rgba(16, 12, 12, ${(.52*t.alpha).toFixed(3)})`;for(let n of t.tendrils)e.save(),e.rotate(n.angle),e.beginPath(),e.moveTo(0,-t.rx*n.w*.5),e.quadraticCurveTo(t.rx*n.len*.6,-t.rx*n.w*.35,t.rx*n.len,0),e.quadraticCurveTo(t.rx*n.len*.6,t.rx*n.w*.35,0,t.rx*n.w*.5),e.closePath(),e.fill(),e.restore();if(e.restore(),t.emberLife>0){let n=$t(t.emberLife/t.emberMax),i=.8+.2*Math.sin(this.time*7+t.seed);e.save(),e.translate(t.x,t.y),e.rotate(t.rot),e.globalCompositeOperation="lighter",e.lineCap="round",e.lineJoin="round";for(let r of t.cracks){e.beginPath();for(let s=0;s<r.length;s++)s===0?e.moveTo(r[s].x,r[s].y):e.lineTo(r[s].x,r[s].y);e.strokeStyle=U([251,146,60],n*.55*i),e.lineWidth=3.2,e.stroke(),e.strokeStyle=U([254,240,138],n*.42*i),e.lineWidth=1.2,e.stroke()}e.scale(1,t.ry/Math.max(1,t.rx)),this.drawGlow(e,0,0,t.rx*.72,"#fb923c",n*.3*i,!1),e.restore()}}for(let t of this.runes){if(t.delay>0)continue;let a=he(1-t.life/t.max,0,1),n=he(a/.16,0,1),i=he((1-a)/.28,0,1),r=n*i;if(r<=.01)continue;let s=t.r*(.72+.28*$t(n))*(1+(1-i)*.08);e.save(),e.translate(t.x,t.y),e.globalCompositeOperation="lighter",e.scale(1,t.ratio),this.drawGlow(e,0,0,s*1.38,t.color,r*.34,!1),e.save(),e.rotate(t.rot),e.strokeStyle=U(t.rgb,r*.85),e.lineWidth=2.4,e.beginPath(),e.arc(0,0,s,0,be),e.stroke(),e.strokeStyle=U([255,255,255],r*.65),e.lineWidth=1.1,e.beginPath(),e.arc(0,0,s*.88,0,be),e.stroke(),e.strokeStyle=U(t.rgb,r*.72),e.lineWidth=2;for(let d=0;d<12;d++){let c=d/12*be,p=d%2===0?s*.79:s*.86;e.beginPath(),e.moveTo(Math.cos(c)*p,Math.sin(c)*p),e.lineTo(Math.cos(c)*s*.99,Math.sin(c)*s*.99),e.stroke()}e.restore(),e.save(),e.rotate(-t.rot*1.35);let l=t.sides;e.strokeStyle=U(t.rgb,r*.78),e.lineWidth=1.8;for(let d=0;d<2;d++){e.beginPath();for(let c=0;c<=3;c++){let p=d*(Math.PI/3)+c/3*be,m=Math.cos(p)*s*.76,u=Math.sin(p)*s*.76;c===0?e.moveTo(m,u):e.lineTo(m,u)}e.stroke()}e.fillStyle=U([255,255,255],r*.85);for(let d=0;d<l;d++){let c=d/l*be;e.beginPath(),e.arc(Math.cos(c)*s*.76,Math.sin(c)*s*.76,2.4,0,be),e.fill()}e.restore(),e.restore()}}}drawBack(e){this.drawSunRays(e),this.drawAuroras(e),this.drawShockwaves(e,!1),this.drawPillars(e,!0),this.drawDomes(e,!1),this.drawHelixes(e,!1),this.drawVortexes(e,!1)}drawFront(e){this.drawShockwaves(e,!0),this.drawPillars(e,!1),this.drawDomes(e,!0),this.drawHelixes(e,!0),this.drawVortexes(e,!0),this.drawDashes(e),this.drawCones(e),this.drawBeams(e),this.drawSlashes(e),this.drawArrows(e),this.drawBolts(e),this.drawFireballs(e),this.drawStarBursts(e),this.drawParticles(e),this.drawFloats(e)}drawScreenOverlay(e,t,a){for(let n of this.flashes){let i=he(1-n.life/n.max,0,1),r=n.alpha*(1-pc(i));if(!(r<=.004)){if(e.save(),n.additive&&(e.globalCompositeOperation="lighter"),n.vignette){let s=t*.5,l=a*.5,d=Math.hypot(t,a)*.62,c=e.createRadialGradient(s,l,d*.14,s,l,d);c.addColorStop(0,U(n.rgb,r*.42)),c.addColorStop(.6,U(n.rgb,r*.72)),c.addColorStop(1,U(n.rgb,r)),e.fillStyle=c}else e.fillStyle=U(n.rgb,r);e.fillRect(0,0,t,a),e.restore()}}for(let n of this.speedlines){let i=he(1-n.life/n.max,0,1),s=(i<.12?i/.12:1)*(1-mn(i))*he(n.intensity,.1,1.4);if(s<=.01)continue;let l=t*.5,d=a*.5,c=Math.hypot(l,d)*1.15,p=Math.round(42+n.intensity*26),m=Math.floor(this.time*24);e.save(),e.translate(l,d),e.globalCompositeOperation="lighter";for(let u=0;u<p;u++){let h=Math.sin(u*127.1+n.seed+m*19.7)*43758.5453,g=h-Math.floor(h),f=Math.sin(u*269.5+n.seed*.7+m*7.3)*19191.234,b=f-Math.floor(f),y=u/p*be+(g-.5)*.14,k=c*(.28+b*.24),T=c,x=(1.6+g*4.8)*(.75+n.intensity*.35);e.save(),e.rotate(y);let j=s*(.18+g*.34);n.chromatic&&u%4===0&&(e.fillStyle=U([103,232,249],j*.65),e.beginPath(),e.moveTo(k,-x*.6),e.lineTo(T,-x*1.85),e.lineTo(T,x*.3),e.closePath(),e.fill(),e.fillStyle=U([244,114,182],j*.5),e.beginPath(),e.moveTo(k,x*.6),e.lineTo(T,-x*.3),e.lineTo(T,x*1.85),e.closePath(),e.fill());let M=e.createLinearGradient(k,0,T,0);M.addColorStop(0,U(n.rgb,0)),M.addColorStop(.28,U(n.rgb,j*.55)),M.addColorStop(1,U([255,255,255],j)),e.fillStyle=M,e.beginPath(),e.moveTo(k,0),e.lineTo(T,-x),e.lineTo(T,x),e.closePath(),e.fill(),e.restore()}e.restore()}}drawShockwaves(e,t){for(let a of this.shockwaves){if(a.delay>0||a.frontOnly!==t)continue;let n=he(1-a.life/a.max,0,1),i=$t(n),r=Ne(a.rx0,a.rx1,i),s=r*a.ratio,l=1-mn(n),d=Math.max(.8,a.width*(1-n*.72));if(e.save(),e.translate(a.x,a.y),a.angle!==0&&e.rotate(a.angle),e.globalCompositeOperation="lighter",e.scale(1,a.ratio),a.innerGlow>.01){let c=Math.max(.5,r-d*3.8),p=e.createRadialGradient(0,0,c,0,0,r+d*1.4);p.addColorStop(0,U(a.rgb,0)),p.addColorStop(.68,U(a.rgb,l*a.innerGlow*.42)),p.addColorStop(.92,U([255,255,255],l*a.innerGlow*.55)),p.addColorStop(1,U(a.rgb,0)),e.fillStyle=p,e.beginPath(),e.arc(0,0,r+d*1.4,0,be),e.fill()}e.strokeStyle=U(a.rgb,l*.9),e.lineWidth=d,e.beginPath(),e.arc(0,0,r,0,be),e.stroke(),e.strokeStyle=U([255,255,255],l*.75),e.lineWidth=Math.max(.8,d*.36),e.beginPath(),e.arc(0,0,Math.max(1,r-d*.12),0,be),e.stroke(),e.restore()}}drawSunRays(e){for(let t of this.sunrays){let a=he(1-t.life/t.max,0,1),n=(a<.1?a/.1:1)*(1-mn(a));if(!(n<=.01)){e.save(),e.translate(t.cx,t.cy),e.rotate(t.rot),e.globalCompositeOperation="lighter";for(let i=0;i<t.rays;i++){let r=i/t.rays*be,s=i%2===0?.095:.048,l=n*(i%2===0?.24:.14);e.save(),e.rotate(r);let d=e.createLinearGradient(0,0,t.r,0);d.addColorStop(0,U([255,255,255],l*1.4)),d.addColorStop(.28,U(t.rgb,l)),d.addColorStop(.8,U([251,146,60],l*.28)),d.addColorStop(1,U(t.rgb,0)),e.fillStyle=d,e.beginPath(),e.moveTo(0,0),e.lineTo(t.r,-Math.sin(s)*t.r),e.lineTo(t.r,Math.sin(s)*t.r),e.closePath(),e.fill(),e.restore()}this.drawGlow(e,0,0,Math.min(280,t.r*.28),"#fef08a",n*.52,!0),e.restore()}}}drawAuroras(e){for(let t of this.auroras){if(t.delay>0)continue;let a=he(1-t.life/t.max,0,1),n=he(a/.16,0,1)*he((1-a)/.34,0,1);if(n<=.01)continue;let i=t.cx-t.w*.5,r=t.cy+t.yOffset,s=18;e.save(),e.globalCompositeOperation="lighter",e.beginPath();for(let c=0;c<=s;c++){let p=c/s,m=i+p*t.w,u=Math.sin(p*5.2+this.time*t.speed+t.phase)*24,h=r+u-t.h*.45;c===0?e.moveTo(m,h):e.lineTo(m,h)}for(let c=s;c>=0;c--){let p=c/s,m=i+p*t.w,u=Math.sin(p*5.2+this.time*t.speed+t.phase+.6)*20,h=r+u+t.h*.55;e.lineTo(m,h)}e.closePath();let l=e.createLinearGradient(i,r-t.h*.5,i+t.w,r+t.h*.5);l.addColorStop(0,U(t.rgbA,0)),l.addColorStop(.22,U(t.rgbA,n*.24)),l.addColorStop(.5,U(t.rgbB,n*.32)),l.addColorStop(.78,U(t.rgbA,n*.22)),l.addColorStop(1,U(t.rgbB,0)),e.fillStyle=l,e.fill(),e.beginPath();for(let c=0;c<=s;c++){let p=c/s,m=i+p*t.w,u=Math.sin(p*5.2+this.time*t.speed+t.phase+.6)*20,h=r+u+t.h*.36;c===0?e.moveTo(m,h):e.lineTo(m,h)}let d=e.createLinearGradient(i,0,i+t.w,0);d.addColorStop(0,U(t.rgbA,0)),d.addColorStop(.5,U([255,255,255],n*.36)),d.addColorStop(1,U(t.rgbB,0)),e.strokeStyle=d,e.lineWidth=3.2,e.stroke(),e.restore()}}drawPillars(e,t){for(let a of this.pillars){if(a.delay>0||a.soft!==t)continue;let n=he(1-a.life/a.max,0,1),i=he(n/.12,0,1),r=he((1-n)/.42,0,1),s=i*r;if(s<=.01)continue;let l=a.w*(.45+.55*$t(i))*(.55+.45*r),d=a.y-a.h*(a.rise?$t(Math.min(1,n*2.2)):1);if(e.save(),e.globalCompositeOperation="lighter",a.soft){let c=[{wMul:1.5,rgb:a.rgb,alpha:.16},{wMul:.95,rgb:a.rgb,alpha:.28},{wMul:.44,rgb:[255,255,255],alpha:.34}];for(let p of c){let m=l*p.wMul*.5,u=e.createLinearGradient(0,d,0,a.y+8);u.addColorStop(0,U(p.rgb,0)),u.addColorStop(.35,U(p.rgb,s*p.alpha*.62)),u.addColorStop(.84,U(p.rgb,s*p.alpha)),u.addColorStop(1,U(p.rgb,0)),e.fillStyle=u,e.fillRect(a.x-m,d,m*2,a.y+8-d)}}else{let c=e.createLinearGradient(a.x-l*.9,0,a.x+l*.9,0);c.addColorStop(0,U(a.rgb,0)),c.addColorStop(.28,U(a.rgb,s*.34)),c.addColorStop(.5,U([255,255,255],s*.72)),c.addColorStop(.72,U(a.rgb,s*.34)),c.addColorStop(1,U(a.rgb,0)),e.fillStyle=c,e.fillRect(a.x-l*.9,d,l*1.8,a.y+8-d);for(let u=0;u<3;u++){let h=(n*1.8+u*.33)%1,g=Ne(a.y,d+a.h*.1,h);e.fillStyle=U([255,255,255],s*(1-h)*.42),e.fillRect(a.x-l*.42,g,l*.84,8)}let p=l*(a.big?.36:.26),m=e.createLinearGradient(0,d,0,a.y+10);m.addColorStop(0,U([255,255,255],0)),m.addColorStop(.18,U([255,255,255],s*.85)),m.addColorStop(.9,U([255,255,255],s*.9)),m.addColorStop(1,U(a.rgb,0)),e.fillStyle=m,e.fillRect(a.x-p*.5,d,p,a.y+10-d)}this.drawGlow(e,a.x,a.y+4,l*1.35,a.color,s*(a.soft?.46:.88),!a.soft),a.soft||this.drawStarFlare(e,a.x,a.y+2,l*1.15,a.color,s*.82,n*.8),e.restore()}}drawDomes(e,t){for(let a of this.domes){let n=he(1-a.life/a.max,0,1),i=Pl(he(n/.26,0,1)),s=he((1-n)/.3,0,1)*he(n/.08,0,1);if(s<=.01)continue;let l=a.h*Math.max(.15,i),d=he(n*1.7%1,0,1),c=a.y+4*a.zoom-d*l;if(e.save(),e.globalCompositeOperation="lighter",!t){let g=e.createRadialGradient(a.x,a.y-l*.35,a.r*.1,a.x,a.y-l*.35,a.r*1.15);g.addColorStop(0,U([125,211,252],s*.18)),g.addColorStop(.65,U([253,224,71],s*.12)),g.addColorStop(1,U([125,211,252],0)),e.fillStyle=g,e.beginPath(),e.ellipse(a.x,a.y+4*a.zoom,a.r,l,0,Math.PI,be),e.closePath(),e.fill()}let p=t?0:Math.PI,m=t?Math.PI:be,u=6;for(let g=0;g<3;g++){let f=g/2,b=a.y+4*a.zoom-f*l*.88,y=a.r*(1-f*.28),k=y*.42,T=g===1;e.strokeStyle=U(T?[254,240,138]:[125,211,252],s*(t?.88:.45)),e.lineWidth=(t?2.4:1.5)*a.zoom,e.beginPath();for(let x=0;x<=u;x++){let j=a.rot+x/u*be,M=Math.sin(j),P=t?M>=-.08:M<=.08,H=a.x+Math.cos(j)*y,R=b+M*k;x===0?e.moveTo(H,R):P?e.lineTo(H,R):e.moveTo(H,R)}if(e.stroke(),g<2){let x=(g+1)/2,j=a.y+4*a.zoom-x*l*.88,M=a.r*(1-x*.28),P=M*.42;e.strokeStyle=U([125,211,252],s*(t?.56:.24)),e.lineWidth=1.4*a.zoom;for(let H=0;H<u;H++){let R=a.rot+H/u*be,I=a.rot+(H+.5)/u*be;Math.sin(R)>=0===t&&(e.beginPath(),e.moveTo(a.x+Math.cos(R)*y,b+Math.sin(R)*k),e.lineTo(a.x+Math.cos(I)*M,j+Math.sin(I)*P),e.stroke())}}}let h=a.r*(1-d*.28);e.strokeStyle=U([254,240,138],s*(1-d)*(t?.92:.45)),e.lineWidth=(t?3.2:1.8)*a.zoom,e.beginPath(),e.ellipse(a.x,c,h,h*.42,0,p,m),e.stroke(),t&&this.drawStarFlare(e,a.x,a.y-l*.86,22*a.zoom,"#fef08a",s*.72,a.rot),e.restore()}}drawHelixes(e,t){for(let a of this.helixes){let n=he(1-a.life/a.max,0,1),i=he(n/.14,0,1)*he((1-n)/.3,0,1);if(i<=.01)continue;let r=28;e.save(),e.globalCompositeOperation="lighter",e.lineCap="round";for(let s=0;s<2;s++){let l=s*Math.PI,d=s===0?a.rgb:[254,240,138];for(let c=0;c<r;c++){let p=c/r,m=(c+1)/r,u=a.phase+l+p*be*2.1,h=a.phase+l+m*be*2.1;if(Math.sin((u+h)*.5)>=0!==t)continue;let f=he(n*1.45,0,1);if(p>f)continue;let b=he((p+m)*.5/Math.max(.01,f),0,1),y=Math.sin(b*Math.PI);if(y<=.02)continue;let k=a.x+Math.cos(u)*a.r*(1-p*.2),T=a.y+4*a.zoom+Math.sin(u)*a.r*.36-p*a.h,x=a.x+Math.cos(h)*a.r*(1-m*.2),j=a.y+4*a.zoom+Math.sin(h)*a.r*.36-m*a.h;e.strokeStyle=U(d,i*y*(t?.85:.4)),e.lineWidth=Math.max(.8,(t?4.8:3.2)*y*a.zoom),e.beginPath(),e.moveTo(k,T),e.lineTo(x,j),e.stroke(),t&&(e.strokeStyle=U([255,255,255],i*y*.72),e.lineWidth=Math.max(.8,1.8*y*a.zoom),e.stroke())}}e.restore()}}drawVortexes(e,t){for(let a of this.vortexes){if(a.delay>0)continue;let n=he(1-a.life/a.max,0,1),i=he(n/.14,0,1)*he((1-n)/.34,0,1);if(i<=.01)continue;let r=.7+.55*$t(n);e.save(),e.globalCompositeOperation="lighter",e.lineCap="round";let s=a.ribbons;for(let l=0;l<s;l++){let d=l/Math.max(1,s-1),c=a.y+4*a.zoom-d*a.h*(.75+n*.35),p=Ne(a.rBottom,a.rTop,d)*r,m=p*.4,u=a.rot+l*1.45,h=1.9+d*.85,g=14;for(let f=0;f<g;f++){let b=f/g,y=(f+1)/g,k=u+b*h,T=u+y*h;if(Math.sin((k+T)*.5)>=0!==t)continue;let j=Math.sin((b+y)*.5*Math.PI);if(j<=.02)continue;let M=a.x+Math.cos(k)*p,P=c+Math.sin(k)*m,H=a.x+Math.cos(T)*p,R=c+Math.sin(T)*m;e.strokeStyle=U(a.rgb,i*j*(t?.72:.34)),e.lineWidth=Math.max(.8,(t?6.5:4.2)*j*a.zoom),e.beginPath(),e.moveTo(M,P),e.lineTo(H,R),e.stroke(),e.strokeStyle=U([255,255,255],i*j*(t?.78:.35)),e.lineWidth=Math.max(.8,(t?2.2:1.4)*j*a.zoom),e.stroke()}}e.restore()}}drawDashes(e){for(let t of this.dashes){let a=he(1-t.life/t.max,0,1),n=1-$t(a);if(n<=.01)continue;let i=t.x2-t.x1,r=t.y2-t.y1,s=Math.hypot(i,r)||1,l=-r/s,d=i/s,c=24*t.zoom*(.4+.6*n);e.save(),e.globalCompositeOperation="lighter";let p=e.createLinearGradient(t.x1,t.y1,t.x2,t.y2);p.addColorStop(0,U(t.rgb,0)),p.addColorStop(.55,U(t.rgb,n*.56)),p.addColorStop(1,U([255,255,255],n*.92)),e.fillStyle=p,e.beginPath(),e.moveTo(t.x1,t.y1),e.lineTo(t.x2+l*c*.5,t.y2+d*c*.5),e.lineTo(t.x2-l*c*.5,t.y2-d*c*.5),e.closePath(),e.fill(),e.strokeStyle=U([255,255,255],n*.85),e.lineWidth=Math.max(1,3.8*t.zoom*n),e.lineCap="round",e.beginPath(),e.moveTo(Ne(t.x1,t.x2,.25),Ne(t.y1,t.y2,.25)),e.lineTo(t.x2,t.y2),e.stroke();for(let m of t.orbs){let u=Ne(t.x1,t.x2,m.t)+l*m.off*(.6+a*.8),h=Ne(t.y1,t.y2,m.t)+d*m.off*(.6+a*.8)-a*18*t.zoom,g=.75+.25*Math.sin(this.time*16+m.phase);this.drawGlow(e,u,h,m.r*2.4*n*g,"#fde047",n*.88,!0)}e.restore()}}drawCones(e){for(let t of this.cones){if(t.delay>0)continue;let a=he(1-t.life/t.max,0,1),n=$t(a),i=Ne(t.r0,t.r1,n),r=1-mn(a),s=Math.atan2(t.dirY,t.dirX),l=t.spread*.5;e.save(),e.translate(t.x,t.y),e.globalCompositeOperation="lighter",e.lineCap="round",e.strokeStyle=U(t.rgb,r*.88),e.lineWidth=Math.max(1.2,9*(1-a*.65)),e.beginPath(),e.arc(0,0,i,s-l,s+l),e.stroke(),e.strokeStyle=U([255,255,255],r*.9),e.lineWidth=Math.max(.8,3.2*(1-a*.65)),e.beginPath(),e.arc(0,0,i,s-l*.85,s+l*.85),e.stroke(),e.restore()}}drawBeams(e){for(let t of this.beams){let a=he(1-t.life/t.max,0,1),n=he(a/.1,0,1),i=he((1-a)/.45,0,1),r=n*i;if(r<=.01)continue;let s=t.x2-t.x1,l=t.y2-t.y1,d=Math.hypot(s,l)||1,c=-l/d,p=s/d,m=.86+.14*Math.sin(t.phase*2.2),u=t.width*(.4+.6*i)*m;e.save(),e.globalCompositeOperation="lighter",e.lineCap="round",e.strokeStyle=U([251,146,60],r*.36),e.lineWidth=u*2.4,e.beginPath(),e.moveTo(t.x1,t.y1),e.lineTo(t.x2,t.y2),e.stroke(),e.strokeStyle=U(t.rgb,r*.82),e.lineWidth=u,e.stroke(),e.strokeStyle=U([255,255,255],r*.96),e.lineWidth=Math.max(1.5,u*.38),e.stroke();let h=24;for(let g=0;g<2;g++){e.beginPath();for(let f=0;f<=h;f++){let b=f/h,y=Math.sin(b*Math.PI),k=Math.sin(b*14-t.phase+g*Math.PI)*u*.95*(.35+.65*y),T=Ne(t.x1,t.x2,b)+c*k,x=Ne(t.y1,t.y2,b)+p*k;f===0?e.moveTo(T,x):e.lineTo(T,x)}e.strokeStyle=U(g===0?[254,240,138]:[255,255,255],r*.72),e.lineWidth=Math.max(1,2.4*t.zoom*i),e.stroke()}this.drawStarFlare(e,t.x1,t.y1,34*t.zoom*(.6+.4*i),"#fef08a",r*.92,t.phase*.14),this.drawGlow(e,t.x2,t.y2,56*t.zoom*m,"#fde047",r*.88,!0),this.drawStarFlare(e,t.x2,t.y2,62*t.zoom*m,"#fef08a",r,-t.phase*.18),e.restore()}}drawSlashes(e){for(let t of this.slashes){if(t.delay>0)continue;let a=he(1-t.life/t.max,0,1),n=1-$t(a);if(n<=.01)continue;let i=(r,s,l,d)=>{let p=t.claw?-Yi:t.angle,m=p-t.sweep*.5,u=p+t.sweep*(.28+.22*uc(Math.min(1,a*2.2))),h=[],g=[],f=t.claw?r*t.curve*.78:0;for(let b=0;b<=16;b++){let y=b/16,k=Ne(m,u,y),T=Math.pow(Math.sin(y*Math.PI),t.claw?.55:.72),x=s*T*(1-a*.45),j=r,M=r*t.curve,P=Math.cos(k)*j,H=Math.sin(k)*M+f,R=Math.cos(k),I=Math.sin(k)*(1/Math.max(.2,t.curve)),B=Math.hypot(R,I)||1;h.push({x:P+R/B*x*.65,y:H+I/B*x*.65}),g.push({x:P-R/B*x*.35,y:H-I/B*x*.35})}e.beginPath();for(let b=0;b<h.length;b++)b===0?e.moveTo(h[b].x,h[b].y):e.lineTo(h[b].x,h[b].y);for(let b=g.length-1;b>=0;b--)e.lineTo(g[b].x,g[b].y);e.closePath(),e.fillStyle=U(l,d),e.fill()};if(e.save(),e.translate(t.x,t.y),t.claw&&e.rotate(t.angle),e.globalCompositeOperation="lighter",i(t.r,t.width*1.15,t.rgb,n*.85),i(t.r*1.02,t.width*.42,[255,255,255],n*.96),t.double&&i(t.r*.78,t.width*.64,Zi(t.rgb,[255,255,255],.4),n*.66),t.claw){let r=-Yi+t.sweep*.42;this.drawGlow(e,Math.cos(r)*t.r,Math.sin(r)*t.r*t.curve+t.r*t.curve*.78,t.width*2.1,"#fb923c",n*.56,!0)}e.restore()}}drawArrows(e){let t=(a,n)=>{let i=(a.x1+a.x2)*.5,r=(a.y1+a.y2)*.5-a.arc,s=1-n;return{x:s*s*a.x1+2*s*n*i+n*n*a.x2,y:s*s*a.y1+2*s*n*r+n*n*a.y2}};for(let a of this.arrows){if(a.delay>0)continue;let n=he(1-a.life/a.max,0,1),i=t(a,n),r=t(a,Math.max(0,n-.04)),s=Math.atan2(i.y-r.y,i.x-r.x),l=a.zoom;e.save(),e.globalCompositeOperation="lighter",e.lineCap="round";let d=Math.max(0,n-(a.rain?.48:.34)),c=10;for(let g=0;g<c;g++){let f=g/c,b=(g+1)/c,y=t(a,Ne(d,n,f)),k=t(a,Ne(d,n,b)),T=b*(a.heavy?.85:.68);e.strokeStyle=U(a.rgb,T),e.lineWidth=Math.max(.8,(a.heavy?7.5:4.2)*b*l),e.beginPath(),e.moveTo(y.x,y.y),e.lineTo(k.x,k.y),e.stroke(),e.strokeStyle=U([255,255,255],T*.8),e.lineWidth=Math.max(.6,(a.heavy?2.6:1.5)*b*l),e.stroke()}e.translate(i.x,i.y),e.rotate(s),e.globalCompositeOperation="source-over";let p=(a.heavy?32:24)*l,m=(a.heavy?2.8:1.9)*l;e.strokeStyle="#1c1512",e.lineWidth=m+1.4,e.beginPath(),e.moveTo(-p*.62,0),e.lineTo(p*.38,0),e.stroke(),e.strokeStyle=a.heavy?"#fde68a":"#d6b286",e.lineWidth=m,e.beginPath(),e.moveTo(-p*.62,0),e.lineTo(p*.38,0),e.stroke();let u=8.5*l,h=(a.heavy?5.6:4.2)*l;e.fillStyle=a.heavy?"#fef08a":"#f8f4ea",e.beginPath(),e.moveTo(-p*.64,0),e.lineTo(-p*.64-u*.4,-h),e.lineTo(-p*.64+u*.6,-h*.25),e.lineTo(-p*.64+u*.45,0),e.closePath(),e.fill(),e.beginPath(),e.moveTo(-p*.64,0),e.lineTo(-p*.64-u*.4,h),e.lineTo(-p*.64+u*.6,h*.25),e.lineTo(-p*.64+u*.45,0),e.closePath(),e.fill(),e.fillStyle="#f8fafc",e.beginPath(),e.moveTo(p*.56,0),e.lineTo(p*.22,-4.4*l),e.lineTo(p*.28,0),e.lineTo(p*.22,4.4*l),e.closePath(),e.fill(),e.globalCompositeOperation="lighter",this.drawGlow(e,p*.46,0,(a.heavy?18:11)*l,a.color,.9,!0),e.restore()}}drawBolts(e){for(let t of this.bolts){if(t.delay>0)continue;let a=he(1-t.life/t.max,0,1),n=a<.16?1:a<.28?.42:a<.42?.92:Math.pow(1-(a-.42)/.58,1.5);if(n<=.02)continue;e.save(),e.globalCompositeOperation="lighter",e.lineCap="round",e.lineJoin="round";let i=[{scale:18*t.zoom,rgb:[99,102,241],alpha:.34*n},{scale:8.5*t.zoom,rgb:t.rgb,alpha:.72*n},{scale:3.1*t.zoom,rgb:[255,255,255],alpha:.98*n}];for(let r of i)for(let s of t.branches)if(!(s.pts.length<2)){e.strokeStyle=U(r.rgb,r.alpha*s.alpha),e.lineWidth=Math.max(.8,r.scale*s.width),e.beginPath();for(let l=0;l<s.pts.length;l++){let d=s.pts[l];l===0?e.moveTo(d.x,d.y):e.lineTo(d.x,d.y)}e.stroke()}this.drawGlow(e,t.x,t.y,76*t.zoom*(.7+.3*n),"#93c5fd",n*.92,!0),this.drawStarFlare(e,t.x,t.y-2*t.zoom,68*t.zoom*n,"#c7d2fe",n,a*.5),e.restore()}}drawFireballs(e){for(let t of this.fireballs){if(t.delay>0)continue;let a=he(1-t.life/t.max,0,1),n=Ne(t.r0,t.r1,$t(a)),i=1-mn(a);if(i<=.01)continue;let r=t.y+t.driftY*a;e.save(),e.globalCompositeOperation="lighter",this.drawGlow(e,t.x,r,n,t.color,i*.92,t.hotCore),t.hotCore&&a<.45&&this.drawGlow(e,t.x,r,n*.52,"#ffffff",(1-a/.45)*.78,!0),e.restore()}}drawStarBursts(e){for(let t of this.starbursts){if(t.delay>0)continue;let a=he(1-t.life/t.max,0,1),n=Ne(t.r0,t.r1,$t(a)),i=n*(t.jagged?.36:.24),r=1-$t(a);if(r<=.01)continue;e.save(),e.translate(t.x,t.y),e.rotate(t.rot+t.spin*a),e.globalCompositeOperation="lighter",this.drawGlow(e,0,0,n*.92,t.color,r*.65,!0);let s=t.points*2;e.beginPath();for(let l=0;l<s;l++){let d=l/s*be,c=t.jagged&&l%2===0?.8+.32*Math.sin(l*4.3+t.rot):1,p=(l%2===0?n:i)*c,m=Math.cos(d)*p,u=Math.sin(d)*p;l===0?e.moveTo(m,u):e.lineTo(m,u)}e.closePath(),e.fillStyle=U(t.rgb,r*.86),e.fill(),e.strokeStyle=U([255,255,255],r*.95),e.lineWidth=2,e.stroke(),e.restore()}}drawParticles(e){for(let t=0;t<this.particles.length;t++){let a=this.particles[t];!a.active||a.delay>0||a.additive||this.drawSingleParticle(e,a)}e.save(),e.globalCompositeOperation="lighter";for(let t=0;t<this.particles.length;t++){let a=this.particles[t];!a.active||a.delay>0||!a.additive||this.drawSingleParticle(e,a)}e.restore()}drawSingleParticle(e,t){let a=he(1-t.life/t.max,0,1),n=t.kind==="smoke"?he(a/.16,0,1)*(1-mn(a)):1-mn(a);if(n<=.01)return;let i=t.size*Ne(1,t.scaleEnd,a);switch(t.kind){case"spark":{let r=Math.hypot(t.vx,t.vy),s=he(r*.048,i*1.4,i*5.8);this.drawGlow(e,t.x,t.y,i*t.glowScale,t.color,n*.64,!0),e.save(),e.translate(t.x,t.y),e.rotate(t.rot),e.strokeStyle=U(t.rgb,n*.92),e.lineWidth=Math.max(1,i*.7),e.lineCap="round",e.beginPath(),e.moveTo(-s*.75,0),e.lineTo(s*.45,0),e.stroke(),e.strokeStyle=U([255,255,255],n),e.lineWidth=Math.max(.7,i*.32),e.stroke(),e.restore();break}case"ember":{let r=.72+.28*Math.sin(this.time*22+t.phase);this.drawGlow(e,t.x,t.y,i*t.glowScale,t.color,n*r*.88,!0);break}case"smoke":{let r=t.rgb[0]>140?"dust":t.rgb[0]>70?"warm":"dark",s=this.sprites.getSmokeSprite(r);e.save(),e.translate(t.x,t.y),e.rotate(t.rot),e.globalAlpha=n*(r==="dust"?.56:.68),e.drawImage(s,-i,-i,i*2,i*2),e.restore();break}case"feather":{let r=Math.cos(t.rot*1.5+t.phase),s=.28+Math.abs(r)*.72;e.save(),e.translate(t.x,t.y),e.rotate(t.rot),e.scale(1,s),e.globalAlpha=n*.94,e.fillStyle=t.color,e.beginPath(),e.moveTo(-i*1.25,0),e.quadraticCurveTo(-i*.2,-i*.62,i*1.15,-i*.14),e.quadraticCurveTo(i*.35,i*.52,-i*1.25,0),e.closePath(),e.fill(),e.strokeStyle="rgba(255,255,255,0.68)",e.lineWidth=Math.max(.6,i*.12),e.beginPath(),e.moveTo(-i*1.35,.05*i),e.lineTo(i*.98,-i*.08),e.stroke(),e.restore();break}case"petal":{let r=.32+Math.abs(Math.sin(t.rot*1.4+t.phase))*.68;this.drawGlow(e,t.x,t.y,i*1.9,t.color,n*.35,!1),e.save(),e.translate(t.x,t.y),e.rotate(t.rot),e.scale(1,r),e.fillStyle=U(t.rgb,n*.85),e.beginPath(),e.moveTo(-i*.8,0),e.quadraticCurveTo(0,-i*.92,i*.9,0),e.quadraticCurveTo(0,i*.72,-i*.8,0),e.closePath(),e.fill(),e.restore();break}case"ring_spark":{this.drawGlow(e,t.x,t.y,i*2.5,t.color,n*.7,!0),e.save(),e.translate(t.x,t.y),e.rotate(t.rot),e.fillStyle=U([255,255,255],n*.94),e.beginPath(),e.moveTo(0,-i*1.2),e.lineTo(i*.62,0),e.lineTo(0,i*1.2),e.lineTo(-i*.62,0),e.closePath(),e.fill(),e.restore();break}case"wood_splinter":{e.save(),e.translate(t.x,t.y),e.rotate(t.rot),e.globalAlpha=n,e.fillStyle=t.color,e.strokeStyle="#3b2412",e.lineWidth=1,e.beginPath(),e.moveTo(-i*1.1,-i*.28),e.lineTo(i*1.05,-i*.12),e.lineTo(i*.72,i*.3),e.lineTo(-i*.95,i*.24),e.closePath(),e.fill(),e.stroke(),e.restore();break}case"lightning_mote":{let r=.55+.45*Math.sin(this.time*40+t.phase);this.drawGlow(e,t.x,t.y,i*2.6,t.color,n*r*.85,!0),e.save(),e.translate(t.x,t.y),e.rotate(t.rot+Math.floor(this.time*24)*.8),e.strokeStyle=U([255,255,255],n*r),e.lineWidth=Math.max(1,i*.34),e.beginPath(),e.moveTo(-i*1.3,-i*.3),e.lineTo(-i*.2,i*.4),e.lineTo(i*.35,-i*.35),e.lineTo(i*1.25,i*.25),e.stroke(),e.restore();break}case"cross_plus":{this.drawGlow(e,t.x,t.y,i*2.5,t.color,n*.65,!0),e.save(),e.translate(t.x,t.y);let r=i*.92,s=Math.max(1.2,i*.34);e.fillStyle=U(t.rgb,n*.92),e.fillRect(-s*.5,-r,s,r*2),e.fillRect(-r,-s*.5,r*2,s),e.fillStyle=U([255,255,255],n*.92),e.fillRect(-s*.26,-r*.8,s*.52,r*1.6),e.fillRect(-r*.8,-s*.26,r*1.6,s*.52),e.restore();break}}}drawFloats(e){if(this.floats.length!==0){e.save(),e.textAlign="center",e.textBaseline="middle";for(let t of this.floats){let a=he(1-t.life/t.max,0,1),n=a<.16?Ne(.35,1.24,Pl(a/.16)):a<.28?Ne(1.24,1,(a-.16)/.12):1,i=a>.68?1-(a-.68)/.32:1;if(!(i<=.01)){if(e.save(),e.translate(t.x,t.y),e.scale(n,n),e.globalAlpha=i,t.glow){e.save(),e.globalCompositeOperation="lighter";let r=Math.max(46,t.text.length*t.size*.52);this.drawGlow(e,0,0,r,t.color,.42*i,!1),e.restore()}if(e.font=`900 ${Math.round(t.size)}px Inter, system-ui, sans-serif`,e.lineJoin="round",e.miterLimit=2,e.fillStyle="rgba(8, 6, 14, 0.72)",e.fillText(t.text,0,2.5),e.strokeStyle="#0c0a14",e.lineWidth=Math.max(4.5,t.size*.24),e.strokeText(t.text,0,0),e.fillStyle=t.color,e.fillText(t.text,0,0),t.sub){e.font="800 10.5px Inter, system-ui, sans-serif";let r=7,s=16,d=e.measureText(t.sub).width+r*2,c=t.size*.58;mc(e,-d*.5,c-s*.5,d,s,5),e.fillStyle="rgba(12, 10, 20, 0.88)",e.fill(),e.strokeStyle=U(t.rgb,.82),e.lineWidth=1.25,e.stroke(),e.fillStyle="#fef9c3",e.fillText(t.sub,0,c+.5)}e.restore()}}e.restore()}}};var co="v1.2.0-mobile";var Il=!1,_a=!1;function hc(){return typeof matchMedia=="function"?matchMedia("(pointer: coarse)"):null}function Qe(){return _a}function po(){let o=window.innerWidth,e=window.innerHeight;return{width:o,height:e,portrait:e>o,short:e<=500,narrow:o<=600,touch:_a}}function jl(){let o=po();return o.touch&&(o.short||o.narrow)}function fc(){return typeof matchMedia=="function"&&matchMedia("(display-mode: standalone), (display-mode: fullscreen)").matches||navigator.standalone===!0}function ro(o){_a!==o&&(_a=o,document.documentElement.classList.toggle("is-touch",o),window.dispatchEvent(new CustomEvent("juno:viewport",{detail:po()})))}function lo(){let o=po(),e=document.documentElement;e.classList.toggle("is-short",o.short),e.classList.toggle("is-narrow",o.narrow),e.classList.toggle("is-portrait",o.portrait),e.classList.toggle("is-landscape",!o.portrait),e.classList.toggle("is-standalone",fc()),e.style.setProperty("--app-h",`${o.height}px`),e.style.setProperty("--app-w",`${o.width}px`),window.dispatchEvent(new CustomEvent("juno:viewport",{detail:o}))}function si(){if(Il)return;Il=!0;let o=hc();_a=!!o?.matches,document.documentElement.classList.toggle("is-touch",_a),o?.addEventListener?.("change",a=>ro(a.matches)),window.addEventListener("pointerdown",a=>{a.pointerType==="touch"?ro(!0):a.pointerType==="mouse"&&!o?.matches&&ro(!1)},{capture:!0,passive:!0});let e=0,t=()=>{cancelAnimationFrame(e),e=requestAnimationFrame(lo)};window.addEventListener("resize",t),window.addEventListener("orientationchange",()=>setTimeout(lo,120)),window.visualViewport?.addEventListener("resize",t),document.addEventListener("gesturestart",a=>a.preventDefault(),{passive:!1}),document.addEventListener("dblclick",a=>{_a&&a.preventDefault()}),lo()}async function _n(){let o=document.documentElement;try{document.fullscreenElement||(o.requestFullscreen?await o.requestFullscreen({navigationUI:"hide"}):o.webkitRequestFullscreen&&await o.webkitRequestFullscreen())}catch{}try{let e=screen.orientation;e?.lock&&await e.lock("landscape")}catch{}return!!document.fullscreenElement}async function Qi(){try{document.fullscreenElement&&await document.exitFullscreen()}catch{}}function ot(o=8){if(_a)try{navigator.vibrate?.(o)}catch{}}var Rl="juno.quality",uo=gc(),mo=new Set;function gc(){try{let o=localStorage.getItem(Rl);if(o==="high"||o==="low"||o==="auto")return o}catch{}return"auto"}function es(){if(uo==="low")return!0;if(uo==="high")return!1;let e=navigator.deviceMemory,t=navigator.hardwareConcurrency;return typeof e=="number"&&e>0&&e<=4||typeof t=="number"&&t>0&&t<=4&&Qe()?!0:jl()}function ts(){return es()}function Bl(){return es()?1.5:2}function bc(o){uo=o;try{localStorage.setItem(Rl,o)}catch{}let e=es();for(let t of mo)t(e)}function Al(){let o=es()?"high":"low";return bc(o),o==="low"}function Ll(o){return mo.add(o),()=>mo.delete(o)}function ho(o,e,t,a){let n=o*e.dzV,i=e.elevOffsets?.[o]??0,r=t!==void 0&&a!==void 0?e.tileHeightOffsets?.[`${Math.round(t)},${Math.round(a)}`]??0:0;return n+i+r}function Dt(o,e,t,a){let i=(o.fitMode??"cover")==="contain"?Math.min(a,t/o.imageAspect):Math.max(t/o.imageAspect,a),r=o.floorScale??1,s=i*o.imageAspect*r*e.zoom,l=i*r*e.zoom,d=(o.floorOffsetX??0)*t,c=(o.floorOffsetY??0)*a;return{x:(t-s)/2+d+e.panX,y:(a-l)/2+c+e.panY,w:s,h:l}}function Rt(o,e,t,a,n,i=!0,r){let s=a.originU+o*a.vxU+e*a.vyU,l=r!==void 0?t*a.dzV+r:i?ho(t,a,o,e):ho(t,a),d=a.originV+o*a.vxV+e*a.vyV+l,c=a.vxU*n.w,p=a.vxV*n.h,m=a.vyU*n.w,u=a.vyV*n.h,h=Math.abs(c-m),g=Math.abs(p+u),f=Math.abs(a.dzV*n.h);return{sx:n.x+s*n.w,sy:n.y+d*n.h,tw:h,th:g,eh:f}}function Ca(o,e,t,a,n,i){let r=i!==void 0?t*a.dzV+i:ho(t,a,o,e),s=(l,d)=>{let c=a.originU+l*a.vxU+d*a.vyU,p=a.originV+l*a.vxV+d*a.vyV+r;return{x:n.x+c*n.w,y:n.y+p*n.h}};return[s(o-.5,e-.5),s(o+.5,e-.5),s(o+.5,e+.5),s(o-.5,e+.5)]}function Hl(o,e,t){let a=0,n=0;for(let i=0;i<4;i++){let r=t[i],s=t[(i+1)%4],l=(s.x-r.x)*(e-r.y)-(s.y-r.y)*(o-r.x);l>=0&&a++,l<=0&&n++}return a===4||n===4}function as(o,e,t,a,n,i){for(let r=(t-1)*2;r>=0;r--)for(let s=t-1;s>=0;s--){let l=r-s;if(l<0||l>=t)continue;let d=i(s,l);if(d<0)continue;let c=Ca(s,l,d,a,n);if(Hl(o,e,c))return{x:s,y:l}}return null}function $l(o,e,t,a,n,i){let r=new Map;for(let s of i){let l=s.x+s.y,d=r.get(l);d||(d=[],r.set(l,d)),d.push(s)}for(let s=(t-1)*2;s>=0;s--){let l=r.get(s);if(l){l.sort((d,c)=>c.score-d.score);for(let d of l){let c=Ca(d.x,d.y,d.elev,a,n,d.offsetZ);if(Hl(o,e,c))return d.layerId?{x:d.x,y:d.y,layerId:d.layerId}:{x:d.x,y:d.y}}}}return null}function fo(o,e,t,a){let n=t-1;switch(a){case 0:return{x:o,y:e};case 1:return{x:n-e,y:o};case 2:return{x:n-o,y:n-e};case 3:return{x:e,y:n-o}}}function xc(o,e,t,a){let n=t-1;switch(a){case 0:return{x:o,y:e};case 1:return{x:e,y:n-o};case 2:return{x:n-o,y:n-e};case 3:return{x:n-e,y:o}}}function Dl(o,e){let t=["N","E","S","W"],a=(t.indexOf(o)+e)%4,n=t[a];return n==="E"||n==="N"}function nt(o,e,t,a,n,i,r){let s=fo(o,e,a,n.rotation),l=n.tileW*n.zoom,d=n.tileH*n.zoom,c=n.elevH*n.zoom,p=i/2+n.panX,m=r/2+n.panY-a*d*.36;return{sx:p+(s.x-s.y)*(l/2),sy:m+(s.x+s.y)*(d/2)-t*c,tw:l,th:d,eh:c}}function oi(o,e,t,a,n,i,r){for(let s=(t-1)*2;s>=0;s--)for(let l=0;l<t;l++){let d=s-l;if(d<0||d>=t)continue;let c=xc(l,d,t,a.rotation),p=r(c.x,c.y);if(p<0)continue;let m=nt(c.x,c.y,p,t,a,n,i);if(Math.abs(o-m.sx)/(m.tw/2)+Math.abs(e-m.sy)/(m.th/2)<=1.02)return c}return null}function ql(o,e){let t=["N","E","S","W"];switch(t[(t.indexOf(o)+e)%4]){case"E":return{dx:.72,dy:.36};case"S":return{dx:-.72,dy:.36};case"W":return{dx:-.72,dy:-.36};case"N":return{dx:.72,dy:-.36}}}var _l={morning:{skyOverlay:"rgba(255, 240, 206, 0.04)",rayStart:"rgba(255, 238, 186, 0.16)",rayMid:"rgba(255, 232, 168, 0.05)",leftTint:["rgba(255, 240, 200, 0.16)","rgba(62, 52, 42, 0.24)"],rightTint:["rgba(44, 54, 78, 0.34)","rgba(28, 34, 52, 0.56)"],warmTop:"rgba(255, 244, 208, 0.04)",mistTint:"rgba(248, 246, 238, 0.36)",vigColor:"rgba(18, 24, 38, 0.30)",dustColor:"#fff0be"},breezy:{skyOverlay:"rgba(84, 128, 178, 0.22)",rayStart:"rgba(216, 238, 255, 0.13)",rayMid:"rgba(180, 214, 245, 0.04)",leftTint:["rgba(214, 236, 255, 0.12)","rgba(42, 58, 82, 0.28)"],rightTint:["rgba(28, 46, 74, 0.42)","rgba(18, 28, 48, 0.62)"],warmTop:"rgba(206, 230, 250, 0.03)",mistTint:"rgba(224, 238, 248, 0.38)",vigColor:"rgba(14, 24, 42, 0.38)",dustColor:"#dceeff"},sunset:{skyOverlay:"rgba(226, 114, 78, 0.24)",rayStart:"rgba(255, 196, 116, 0.24)",rayMid:"rgba(246, 134, 96, 0.08)",leftTint:["rgba(255, 198, 132, 0.22)","rgba(88, 46, 56, 0.28)"],rightTint:["rgba(68, 42, 76, 0.42)","rgba(34, 22, 48, 0.64)"],warmTop:"rgba(255, 192, 132, 0.06)",mistTint:"rgba(255, 220, 196, 0.34)",vigColor:"rgba(30, 16, 36, 0.42)",dustColor:"#ffd99e"}},ri=class ri{constructor(e,t){S(this,"canvas");S(this,"ctx");S(this,"bank");S(this,"dpr",1);S(this,"width",1280);S(this,"height",720);S(this,"gridSize",14);S(this,"cam",{zoom:1,panX:0,panY:18,rotation:0,tileW:64,tileH:32,elevH:18});S(this,"visuals",new Map);S(this,"vfx",new Ji);S(this,"animator",new Ki);S(this,"atmosphere",new Wi);S(this,"ambientSparkAcc",0);S(this,"lastCasterId",null);S(this,"lastCasterSkillId",null);S(this,"camFxZoom",0);S(this,"camFxX",0);S(this,"camFxY",0);S(this,"speedScale",1);S(this,"shakeT",0);S(this,"shakeMag",0);S(this,"hitstopT",0);S(this,"cachedStageRef",null);S(this,"cachedElevMapRef",null);S(this,"cachedStageTiles",[]);S(this,"cachedStageBuckets",new Map);S(this,"cachedReachSig","");S(this,"cachedReachNodes",[]);S(this,"cachedMoveSet",new Set);S(this,"cachedSkillTilesSig","");S(this,"cachedAtkSet",new Set);S(this,"lastHoverPreviewKey","");S(this,"cachedHoverPreview",null);S(this,"cachedPreviewAffectedKeys",new Set);this.canvas=e;let a=e.getContext("2d");if(!a)throw new Error("Canvas 2D unavailable");this.ctx=a,this.bank=t,this.resize()}setSpeedScale(e){this.speedScale=Math.max(.5,Math.min(3,e))}triggerCameraPulse(e,t,a){this.camFxZoom=Math.max(this.camFxZoom,a);let n=Math.min(48,this.camFxZoom*this.width*.4),i=Math.min(34,this.camFxZoom*this.height*.36),r=e-this.width/2,s=t-this.height/2;this.camFxX=Math.max(-n,Math.min(n,-r*.14)),this.camFxY=Math.max(-i,Math.min(i,-s*.12))}playUltimateVFX(e,t,a){let n=e.state.units.find(s=>s.id===t),i=n?this.projectRef(e,{x:n.x,y:n.y,layerId:n.layerId}):{sx:this.width/2,sy:this.height/2,tw:64,th:32,eh:18},r=a==="tempestade_plumas"||a==="furia_fauna"?"feathers":a==="halito_sol"?"sunbreath":"aurora";this.vfx.playUltimateEffect(r,i.sx,i.sy,this.width,this.height,this.cam.zoom),this.triggerCameraPulse(i.sx,i.sy,.055),this.shake(11,.42),this.hitstopT=Math.max(this.hitstopT,.07),n&&this.animator.triggerCast(n.id,a==="furia_fauna"||a==="tempestade_plumas"?"#6ee7b7":a==="cem_sois"?"#fb923c":"#fde047")}resize(){this.dpr=Math.min(Bl(),window.devicePixelRatio||1),this.width=window.innerWidth,this.height=window.innerHeight,this.canvas.width=Math.floor(this.width*this.dpr),this.canvas.height=Math.floor(this.height*this.dpr),this.ctx.setTransform(this.dpr,0,0,this.dpr,0,0),this.atmosphere.resize(this.width,this.height),this.recomputeTileSize()}recomputeTileSize(){let e=this.width/(this.gridSize*1.12),t=this.height<=500?.8:.92,a=this.height*t/(this.gridSize*.62);this.cam.tileW=Math.max(30,Math.min(82,Math.floor(Math.min(e,a)))),this.cam.tileH=Math.floor(this.cam.tileW/2),this.cam.elevH=Math.floor(this.cam.tileH*.56)}getDefaultPanX(e){if(!e)return 0;let t=this.width/Math.max(1,this.height);return t<1.52?-Math.round((1.52-t)*this.width*.24):0}getDefaultPanY(e){return e?0:-Math.round(this.height*.04)}resetVisuals(e){this.gridSize=e.state.gridSize,this.recomputeTileSize(),this.visuals.clear(),this.animator.clear(),this.vfx.clear(),this.camFxZoom=0,this.camFxX=0,this.camFxY=0,this.shakeT=0,this.hitstopT=0,this.lastCasterId=null,this.lastCasterSkillId=null,this.invalidateCaches();let t=!!e.state.stage.paintedBackdrop;this.cam.panX=this.getDefaultPanX(t),this.cam.panY=this.getDefaultPanY(t),this.cam.zoom=1,this.cam.rotation=0,e.state.units.forEach((a,n)=>{this.ensureVisual(e,a,n*.85)})}ensureVisual(e,t,a=0){let n=bt(e.state,t),i=Math.max(0,n?.elev??e.getElev(t.x,t.y)),r=n?.offsetZ??0;this.animator.ensure(t.id,t.x,t.y,i,r,a||void 0);let s=this.visuals.get(t.id);return s||(s={x:t.x,y:t.y,z:i,offZ:r,pathQueue:[],hopT:0,lungeX:0,lungeY:0,flash:0,bobSeed:a||Math.random()*Math.PI*2,fallT:0},this.visuals.set(t.id,s)),s}invalidateCaches(){this.cachedStageRef=null,this.cachedElevMapRef=null,this.cachedStageTiles=[],this.cachedStageBuckets.clear(),this.cachedReachSig="",this.cachedReachNodes=[],this.cachedMoveSet=new Set,this.cachedSkillTilesSig="",this.cachedAtkSet=new Set,this.lastHoverPreviewKey="",this.cachedHoverPreview=null,this.cachedPreviewAffectedKeys=new Set}getStageTilesCached(e){let{stage:t,elevMap:a}=e.state;if(this.cachedStageRef!==t||this.cachedElevMapRef!==a){this.cachedStageRef=t,this.cachedElevMapRef=a;let n=Ja(t,a);this.cachedStageTiles=n;let i=new Map;for(let r of n){let s=r.x+r.y,l=i.get(s);l||(l=[],i.set(s,l)),l.push(r)}for(let r of i.values())r.sort((s,l)=>s.score-l.score);this.cachedStageBuckets=i,this.cachedReachSig="",this.cachedSkillTilesSig="",this.lastHoverPreviewKey=""}return{tiles:this.cachedStageTiles,buckets:this.cachedStageBuckets}}buildBattleStateSig(e,t){let a=e.state,n=0;for(let r in a.props)n++;let i="";for(let r of a.units)!r.alive||r.falling?i+=";0":i+=`;${r.id}:${r.x},${r.y},${r.layerId??""},${r.facing},${r.hp},${r.statuses.shield},${r.statuses.vulnerable},${r.druidForm??""}`;return`${a.stage.id}|${a.turnNumber}|${a.ended?1:0}|${a.fury}|${t.id}:${t.x},${t.y},${t.layerId??""}:${t.pa}:${t.pm}:${t.jump}:${t.flying?1:0}:${t.facing}:${t.druidForm??""}|${n}|${i}`}pickTile(e,t,a){let n=e.state.stage.paintedBackdrop;if(n){let i=Dt(n,this.cam,this.width,this.height);if(Nt(e.state.stage)){let r=this.getStageTilesCached(e).tiles;return $l(t,a,e.state.gridSize,n,i,r)}return as(t,a,e.state.gridSize,n,i,(r,s)=>e.getElev(r,s))}return oi(t,a,e.state.gridSize,this.cam,this.width,this.height,(i,r)=>e.getElev(i,r))}project(e,t,a,n,i){let r=e.state.stage.paintedBackdrop;if(r){let s=Dt(r,this.cam,this.width,this.height);return Rt(t,a,n,r,s,i===void 0,i)}return nt(t,a,n,e.state.gridSize,this.cam,this.width,this.height)}projectRef(e,t,a=0){let n=dt(e.state,t.x,t.y,t.layerId),i=n?n.elev:Math.max(0,a),r=e.state.stage.paintedBackdrop?n?.offsetZ??0:void 0;return this.project(e,t.x,t.y,i,r)}shake(e=6,t=.2){this.shakeMag=Math.max(this.shakeMag,e),this.shakeT=Math.max(this.shakeT,t)}pushFloat(e,t,a,n,i,r,s){this.vfx.pushFloat(e,t,a,n,i,r,s)}handleEvents(e,t,a){let n=this.cam.zoom;for(let i of t)switch(i.type){case"ultimate":{this.playUltimateVFX(e,i.casterId,i.skillId);break}case"move":{let r=e.state.units.find(m=>m.id===i.unitId);if(!r)break;this.ensureVisual(e,r);let s=this.lastCasterId===r.id&&(this.lastCasterSkillId==="salto_acrobatico"||this.lastCasterSkillId==="investida_solar"||this.lastCasterSkillId==="passo_relampago"||this.lastCasterSkillId==="bote_lobo");this.animator.queueMove(r.id,i.path,s);let l=i.path[0],d=i.path[i.path.length-1],c=this.projectRef(e,l),p=this.projectRef(e,d);this.lastCasterId===r.id&&(this.lastCasterSkillId==="investida_solar"||this.lastCasterSkillId==="bote_lobo")?this.vfx.playSolarDash(c.sx,c.sy-c.tw*.28,p.sx,p.sy-p.tw*.28,n):this.lastCasterId===r.id&&(this.lastCasterSkillId==="salto_acrobatico"||this.lastCasterSkillId==="passo_relampago")?this.vfx.playWindVortex(c.sx,c.sy,n,.58):this.spawnSparks(p.sx,p.sy,"#f6e7be",5,45);break}case"undo":{let r=e.state.units.find(p=>p.id===i.unitId);if(!r)break;let s=this.ensureVisual(e,r),l=dt(e.state,i.to.x,i.to.y,i.to.layerId),d=Math.max(0,l?.elev??e.getElev(i.to.x,i.to.y)),c=l?.offsetZ??0;s.x=i.to.x,s.y=i.to.y,s.z=d,s.offZ=c,s.pathQueue=[],this.animator.snap(r.id,i.to.x,i.to.y,d,c),this.vfx.playWindVortex(this.projectRef(e,i.to).sx,this.projectRef(e,i.to).sy,n,.48);break}case"attack":{let r=e.state.units.find(f=>f.id===i.casterId);if(!r)break;this.lastCasterId=i.casterId,this.lastCasterSkillId=i.skillId,this.ensureVisual(e,r);let s=this.projectRef(e,{x:r.x,y:r.y,layerId:r.layerId}),l=this.projectRef(e,i.targetCoord),d=l.sx-s.sx,c=l.sy-s.sy,p=Math.hypot(d,c)||1,m=d/p,u=c/p,h=e.getSkillDef(i.skillId),g=!!(h&&(h.isUltimate||h.id==="impacto"||h.id==="rajada_real"||h.id==="julgamento_juno"));if(h?.kind==="heal"||h?.kind==="buff"?this.animator.triggerCast(r.id,h.color):this.animator.triggerAttack(r.id,m,u,g),!h){this.vfx.playSlash(l.sx,l.sy-l.tw*.36,i.color,n,!1);break}switch(h.id){case"estocada":this.vfx.playSlash(l.sx,l.sy-l.tw*.38,"#e0f2fe",n,!1);break;case"impacto":this.vfx.playShieldSlam(l.sx,l.sy-l.tw*.25,m,u,n),this.triggerCameraPulse(l.sx,l.sy,.025);break;case"investida_solar":this.vfx.playSolarDash(s.sx,s.sy-s.tw*.28,l.sx,l.sy-l.tw*.28,n),this.vfx.playLightPillar(l.sx,l.sy,"#fde047",n,!1);break;case"bastiao":this.vfx.playBastion(s.sx,s.sy,n);break;case"flecha_alta":case"tiro_repulsor":this.vfx.playArrow(s.sx,s.sy-s.tw*.42,l.sx,l.sy-l.tw*.34,h.arcShot?88*n:18*n,h.color,n,h.id==="tiro_repulsor");break;case"chuva_flechas":{let f=[{x:0,y:0},{x:l.tw*.5,y:-l.th*.5},{x:-l.tw*.5,y:l.th*.5},{x:l.tw*.5,y:l.th*.5},{x:-l.tw*.5,y:-l.th*.5}];this.vfx.playArrowRain(l.sx,l.sy,f,h.color,n);break}case"salto_acrobatico":this.vfx.playWindVortex(s.sx,s.sy,n,.55);break;case"onda_solar":this.vfx.playSolarBeam(s.sx,s.sy-s.tw*.52,l.sx,l.sy-l.tw*.34,n);break;case"julgamento_juno":this.vfx.playLightPillar(l.sx,l.sy,"#fef08a",n,!0),this.vfx.addGroundRune(l.sx,l.sy,l.tw*.92,"#fde047",1.1),this.triggerCameraPulse(l.sx,l.sy,.03);break;case"luz_curativa":this.vfx.playHealSpiral(l.sx,l.sy,n);break;case"bencao_celeste":this.vfx.playBastion(l.sx,l.sy,n),this.vfx.addGroundRune(l.sx,l.sy,l.tw*.58,"#bae6fd",.9);break;case"garras":this.vfx.playClawSlash(l.sx,l.sy-l.tw*.34,n);break;case"rajada_vento":this.vfx.playWindVortex(l.sx,l.sy,n,.95);break;case"rajada_real":this.vfx.playWindVortex(l.sx,l.sy,n,1.45),this.triggerCameraPulse(l.sx,l.sy,.032);break;case"raio_borrasca":this.vfx.playLightningBolt(l.sx,l.sy,n),this.shake(8,.25);break;case"tempestade_plumas":{let f=[{x:0,y:0},{x:l.tw*.52,y:-l.th*.52},{x:-l.tw*.52,y:l.th*.52},{x:l.tw*.52,y:l.th*.52},{x:-l.tw*.52,y:-l.th*.52}];this.vfx.playArrowRain(l.sx,l.sy,f,"#fde68a",n*1.15),this.vfx.playWindVortex(l.sx,l.sy,n,1.5);break}case"egide_aurora":this.vfx.playLightPillar(s.sx,s.sy,"#fde047",n*1.2,!0),this.vfx.addGroundRune(s.sx,s.sy,s.tw*1.45,"#fef08a",1.5);break;case"halito_sol":this.vfx.playHealSpiral(s.sx,s.sy,n*1.2),this.vfx.addGroundRune(s.sx,s.sy,s.tw*1.6,"#fde68a",1.6);break;case"lanca_celeste":this.vfx.playSolarBeam(s.sx,s.sy-s.tw*.38,l.sx,l.sy-l.tw*.32,n);break;case"escudo_juizo":this.vfx.playShieldSlam(l.sx,l.sy-l.tw*.26,m,u,n*1.15),this.vfx.playBastion(s.sx,s.sy,n*.72),this.triggerCameraPulse(l.sx,l.sy,.028);break;case"consagracao":this.vfx.playLightPillar(l.sx,l.sy,"#fef08a",n*1.05,!0),this.vfx.addGroundRune(l.sx,l.sy,l.tw*.9,"#fbbf24",1.1);break;case"protecao_real":case"rugido_protetor":this.vfx.playBastion(s.sx,s.sy,n*1.18),this.vfx.addGroundRune(s.sx,s.sy,s.tw*1.05,i.color,1);break;case"juizo_egide":this.vfx.playLightPillar(s.sx,s.sy,"#f59e0b",n*1.25,!0),this.vfx.addGroundRune(s.sx,s.sy,s.tw*1.55,"#fbbf24",1.5);break;case"mordida_voraz":this.vfx.playClawSlash(l.sx,l.sy-l.tw*.34,n*1.05);break;case"bote_lobo":this.vfx.playSolarDash(s.sx,s.sy-s.tw*.26,l.sx,l.sy-l.tw*.26,n),this.vfx.playClawSlash(l.sx,l.sy-l.tw*.32,n*1.15);break;case"patada_sismica":this.vfx.playShieldSlam(l.sx,l.sy-l.tw*.2,m,u,n*1.28),this.vfx.addGroundRune(l.sx,l.sy,l.tw*.85,"#f59e0b",.9),this.triggerCameraPulse(l.sx,l.sy,.036);break;case"espinhos_juno":this.vfx.playWindVortex(l.sx,l.sy,n*1.15,1.1),this.vfx.addGroundRune(l.sx,l.sy,l.tw*.88,"#4ade80",1);break;case"vigor_selvagem":case"meditacao_solar":this.vfx.playHealSpiral(l.sx,l.sy,n*.95),this.vfx.playBastion(l.sx,l.sy,n*.72);break;case"furia_fauna":this.vfx.playWindVortex(s.sx,s.sy,n*1.3,1.65),this.vfx.addGroundRune(s.sx,s.sy,s.tw*1.5,"#34d399",1.45);break;case"punho_vendaval":this.vfx.playShieldSlam(l.sx,l.sy-l.tw*.3,m,u,n*.95);break;case"palma_espiritual":this.vfx.playSolarBeam(s.sx,s.sy-s.tw*.34,l.sx,l.sy-l.tw*.34,n*1.1),this.vfx.playShieldSlam(l.sx,l.sy-l.tw*.25,m,u,n*1.08);break;case"passo_relampago":this.vfx.playWindVortex(s.sx,s.sy,n,.7);break;case"cem_sois":this.vfx.playLightPillar(s.sx,s.sy,"#fb923c",n*1.3,!0),this.vfx.addGroundRune(s.sx,s.sy,s.tw*1.6,"#fde047",1.6);break;default:this.vfx.playSlash(l.sx,l.sy-l.tw*.36,i.color,n,g);break}break}case"damage":{let r=e.state.units.find(d=>d.id===i.unitId),s=this.projectRef(e,i.at),l=!!(i.tag?.includes("COSTAS")||i.tag?.includes("EXPLOS\xC3O")||i.tag?.includes("QUEDA"));if(r){let d=this.ensureVisual(e,r);d.flash=.22;let c=this.lastCasterId?e.state.units.find(g=>g.id===this.lastCasterId):null,p=c?this.projectRef(e,{x:c.x,y:c.y,layerId:c.layerId}):s,m=Math.hypot(s.sx-p.sx,s.sy-p.sy)||1,u=c?(s.sx-p.sx)/m:r.team==="enemy"?1:-1,h=c?(s.sy-p.sy)/m:0;this.animator.triggerHurt(r.id,u,h,l||i.amount>=32)}this.pushFloat(s.sx,s.sy-s.tw*.84,i.amount>0?`-${i.amount}`:`ESC ${i.absorbed}`,i.amount>0?i.tag?.includes("COSTAS")?"#fde047":i.color:"#7dd3fc",l?23:19,1.18,i.tag||(i.absorbed>0&&i.amount>0?`(-${i.absorbed} esc)`:void 0)),r?.flying&&this.spawnFeathers(s.sx,s.sy-s.tw*.42,r.sprite==="harpy-wind"?"#c49ef0":r.sprite==="harpy-claw"?"#dfa26f":r.sprite==="harpy-storm"?"#a6cde8":"#e4c177",9),this.spawnSparks(s.sx,s.sy-s.tw*.4,i.color,l?14:9,l?145:115),this.hitstopT=Math.max(this.hitstopT,l?.058:.04),this.shake(l?8:5,l?.22:.16),l&&this.triggerCameraPulse(s.sx,s.sy,.025);break}case"heal":{let r=this.projectRef(e,i.at);this.pushFloat(r.sx,r.sy-r.tw*.82,`+${i.amount}`,"#6ee7b7",20,1.12),this.vfx.playHealSpiral(r.sx,r.sy,n*.85);break}case"shield":{let r=this.projectRef(e,i.at);this.pushFloat(r.sx,r.sy-r.tw*.78,`+${i.amount} ESC`,"#7dd3fc",16,1),this.vfx.playBastion(r.sx,r.sy,n*.82);break}case"status":{let r=this.projectRef(e,i.at);this.pushFloat(r.sx,r.sy-r.tw*.98,i.label,i.status==="burn"?"#fb923c":i.status==="vulnerable"?"#f472b6":i.status==="cleanse"?"#a7f3d0":"#7dd3fc",12,.95);break}case"xp":{if(i.leveledUp){let r=this.projectRef(e,i.at);this.pushFloat(r.sx,r.sy-r.tw*1.18,`LEVEL UP! Nvl ${i.newLevel}`,"#fef08a",18,1.65,"+1 Ponto de Skill"),this.vfx.playLevelUp(r.sx,r.sy,n)}break}case"push":{let r=e.state.units.find(l=>l.id===i.unitId);if(!r)break;this.ensureVisual(e,r),this.animator.queuePush(r.id,i.to,i.kind);let s=this.projectRef(e,i.to);this.pushFloat(s.sx,s.sy-s.tw*.92,i.kind==="drop"?"QUEDA!":"EMPURRADO!","#fdba74",14,.9),this.spawnSparks(s.sx,s.sy-8,"#fde68a",9,95);break}case"collision":{let r=this.projectRef(e,i.at);this.vfx.playCollisionImpact(r.sx,r.sy-r.tw*.25,n),this.shake(9,.24),this.triggerCameraPulse(r.sx,r.sy,.024);break}case"barrel-explode":{let r=this.projectRef(e,i.at);this.vfx.playBarrelExplosion(r.sx,r.sy-6,n),this.pushFloat(r.sx,r.sy-r.tw*.82,"BOOM!","#fde047",26,1.1,"EXPLOS\xC3O"),this.shake(15,.45),this.hitstopT=Math.max(this.hitstopT,.072),this.triggerCameraPulse(r.sx,r.sy,.05);break}case"prop-destroy":{if(i.prop!=="barrel-explosive"){let r=this.projectRef(e,i.at);this.vfx.playCrateBreak(r.sx,r.sy-10,n)}break}case"death":{if(!i.ringout){let r=e.state.units.find(l=>l.id===i.unitId),s=this.projectRef(e,i.at);this.animator.triggerDeath(i.unitId),r?.flying&&this.spawnFeathers(s.sx,s.sy-s.tw*.4,"#f8e9cb",18),this.spawnSparks(s.sx,s.sy-s.tw*.35,"#fef08a",14,120)}break}case"ringout":{let r=e.state.units.find(l=>l.id===i.unitId),s=this.projectRef(e,i.at,0);if(r){let l=this.ensureVisual(e,r);l.fallT=.001,l.pathQueue=[];let d=this.lastCasterId?e.state.units.find(m=>m.id===this.lastCasterId):null,c=d?this.projectRef(e,{x:d.x,y:d.y,layerId:d.layerId}):{sx:s.sx-1,sy:s.sy},p=Math.hypot(s.sx-c.sx,s.sy-c.sy)||1;this.animator.triggerRingOut(r.id,(s.sx-c.sx)/p,(s.sy-c.sy)/p)}this.pushFloat(s.sx,s.sy-48,"QUEDA NO ABISMO!","#fb923c",23,1.55,"RING-OUT!"),this.vfx.playRingOutBurst(s.sx,s.sy-16,n),this.shake(14,.5),this.hitstopT=Math.max(this.hitstopT,.075),this.triggerCameraPulse(s.sx,s.sy,.055),window.setTimeout(()=>a(i.unitId),920);break}case"end":{if(i.winner==="hero"){let r=e.state.units.filter(s=>s.team==="hero"&&s.alive).map(s=>s.id);this.animator.setVictory(r),this.vfx.triggerFlash("#fef3c7",.34,.55)}break}case"transform":{let r=this.projectRef(e,i.at),s=i.form==="wolf"?"#34d399":i.form==="bear"?"#f59e0b":"#a7f3d0",l=i.form==="wolf"?"FORMA DE LOBO!":i.form==="bear"?"FORMA DE URSO!":"FORMA HUMANA";this.animator.triggerCast(i.unitId,s),this.vfx.playWindVortex(r.sx,r.sy,n*1.25,1.3),this.vfx.addGroundRune(r.sx,r.sy,r.tw*1.05,s,1.15),this.vfx.triggerFlash(s,.22,.28),this.triggerCameraPulse(r.sx,r.sy,.04),this.shake(6,.22),this.pushFloat(r.sx,r.sy-r.tw*1.08,l,s,18,1.4,"Metamorfose");break}case"passive-trigger":{let r=this.projectRef(e,i.at);this.pushFloat(r.sx,r.sy-r.tw*1.14,`\u2726 ${i.label}`,"#fef3c7",12,1.05,i.name);break}case"combo":{let r=this.projectRef(e,i.at);this.pushFloat(r.sx,r.sy-r.tw*1.28,i.label,i.color,25,1.75,i.sub),this.triggerCameraPulse(r.sx,r.sy,.058),this.shake(12,.38),this.hitstopT=Math.max(this.hitstopT,.11),this.vfx.triggerFlash(i.color,.2,.26);break}}}spawnSparks(e,t,a,n,i){if(n<=6&&a==="#f6e7be"){this.vfx.playCrateBreak(e,t,.38);return}this.vfx.playSlash(e,t,a,Math.max(.55,i/150),!1)}spawnFeathers(e,t,a,n){n>=12?this.vfx.playRingOutBurst(e,t,.72):this.vfx.playWindVortex(e,t,.52,.65)}drawIslandUnderbelly(e,t){let a=this.ctx,n=e.state.gridSize,i=this.project(e,(n-1)/2,(n-1)/2,0),r=this.project(e,0,n-1,0),s=this.project(e,n-1,0,0),l=this.project(e,n-1,n-1,0),d=Math.abs(s.sx-r.sx)*.54,c=l.sy+i.eh*.9;a.save();let p=a.createRadialGradient(i.sx,c-i.eh*1.6,12,i.sx,c-i.eh*1.6,d*1.05);p.addColorStop(0,"rgba(32, 38, 56, 0.30)"),p.addColorStop(.58,"rgba(38, 44, 62, 0.10)"),p.addColorStop(1,"rgba(38, 44, 62, 0)"),a.save(),a.translate(i.sx,c-i.eh*1.6),a.scale(1.05,.36),a.fillStyle=p,a.beginPath(),a.arc(0,0,d*1.05,0,Math.PI*2),a.fill(),a.restore();let m=[{ox:-d*.42,oy:-i.eh*.6,r:d*.44},{ox:d*.4,oy:-i.eh*.8,r:d*.42},{ox:0,oy:i.eh*.2,r:d*.52}];for(let u of m){let h=a.createRadialGradient(i.sx+u.ox,c+u.oy,4,i.sx+u.ox,c+u.oy,u.r);h.addColorStop(0,t.mistTint.replace(/[\d.]+\)$/,"0.32)")),h.addColorStop(.6,t.mistTint.replace(/[\d.]+\)$/,"0.10)")),h.addColorStop(1,"rgba(240, 240, 240, 0)"),a.save(),a.translate(i.sx+u.ox,c+u.oy),a.scale(1.18,.32),a.fillStyle=h,a.beginPath(),a.arc(0,0,u.r,0,Math.PI*2),a.fill(),a.restore()}a.restore()}drawTexturedDiamond(e,t,a,n,i,r,s){let l=this.ctx,d=this.bank.textures[i],c=a/2,p=n/2;if(l.save(),l.beginPath(),l.moveTo(e,t-p),l.lineTo(e+c,t),l.lineTo(e,t+p),l.lineTo(e-c,t),l.closePath(),l.clip(),d&&d.complete&&d.naturalWidth>0){let u=Math.max(1,d.naturalWidth-112),h=((r*53+s*29)%u+u)%u,g=((r*19+s*67)%u+u)%u,f=1/112;l.transform(c*f,p*f,-c*f,p*f,e,t-p),l.drawImage(d,h,g,112,112,0,0,112,112)}else l.fillStyle=i==="grass"?"#92a452":i==="water"?"#4b9fb5":i==="stone"?"#dfd6be":"#d8c59e",l.fill();l.restore()}drawTexturedFace(e,t,a,n,i,r,s,l,d){let c=this.ctx,p=a/2,m=n/2,u=this.bank.textures.cliff;if(c.save(),c.beginPath(),r==="left"?(c.moveTo(e-p,t),c.lineTo(e,t+m),c.lineTo(e,t+m+i),c.lineTo(e-p,t+i)):(c.moveTo(e+p,t),c.lineTo(e,t+m),c.lineTo(e,t+m+i),c.lineTo(e+p,t+i)),c.closePath(),c.clip(),u&&u.complete&&u.naturalWidth>0){let g=Math.min(u.naturalHeight,Math.max(64,Math.floor(i/Math.max(1,p)*128))),f=Math.max(1,u.naturalWidth-128),b=Math.max(1,u.naturalHeight-g),y=((s*41+l*73)%f+f)%f,k=((s*17+l*37)%b+b)%b;r==="left"?c.transform(p/128,m/128,0,i/g,e-p,t):c.transform(-p/128,m/128,0,i/g,e+p,t),c.drawImage(u,y,k,128,g,0,0,128,g)}else c.fillStyle=r==="left"?"#b5a486":"#736c63",c.fill();if(c.restore(),c.save(),c.beginPath(),r==="left"){c.moveTo(e-p,t),c.lineTo(e,t+m),c.lineTo(e,t+m+i),c.lineTo(e-p,t+i),c.closePath();let h=c.createLinearGradient(e-p,t,e,t+i);h.addColorStop(0,d.leftTint[0]),h.addColorStop(1,d.leftTint[1]),c.fillStyle=h,c.fill()}else{c.moveTo(e+p,t),c.lineTo(e,t+m),c.lineTo(e,t+m+i),c.lineTo(e+p,t+i),c.closePath();let h=c.createLinearGradient(e,t,e+p,t+i);h.addColorStop(0,d.rightTint[0]),h.addColorStop(1,d.rightTint[1]),c.fillStyle=h,c.fill()}c.restore()}drawBridgeDeck(e,t,a,n,i,r,s,l){let d=this.ctx,c=r/2,p=s/2,m=l.style==="wood",u=m?"#9e6b3f":"#dcd2bb",h=m?"#5b391e":"#857b6c",g=m?"#6e4524":"#e8dfc9",f=this.cam.rotation%2===0?l.axis==="y":l.axis==="x";d.save(),d.fillStyle=m?"rgba(66, 40, 22, 0.78)":"rgba(98, 92, 84, 0.85)",d.beginPath(),d.moveTo(n-c,i),d.lineTo(n,i+p),d.lineTo(n,i+p+10*this.cam.zoom),d.lineTo(n-c,i+10*this.cam.zoom),d.closePath(),d.fill(),d.beginPath(),d.moveTo(n+c,i),d.lineTo(n,i+p),d.lineTo(n,i+p+10*this.cam.zoom),d.lineTo(n+c,i+10*this.cam.zoom),d.closePath(),d.fill(),d.beginPath(),d.moveTo(n,i-p*.96),d.lineTo(n+c*.96,i),d.lineTo(n,i+p*.96),d.lineTo(n-c*.96,i),d.closePath(),d.fillStyle=u,d.fill(),d.strokeStyle=h,d.lineWidth=1.4*this.cam.zoom,d.stroke(),d.strokeStyle=m?"rgba(54, 30, 14, 0.45)":"rgba(84, 76, 66, 0.28)",d.lineWidth=1*this.cam.zoom;for(let y=-2;y<=2;y++){let k=y*.28;f?(d.beginPath(),d.moveTo(n-c*.46+k*c*.46,i-p*.46+k*p*.46),d.lineTo(n+c*.46+k*c*.46,i+p*.46-k*p*.46),d.stroke()):(d.beginPath(),d.moveTo(n-c*.46-k*c*.46,i+p*.46+k*p*.46),d.lineTo(n+c*.46-k*c*.46,i-p*.46+k*p*.46),d.stroke())}let b=y=>{let k=["NW","NE","SE","SW"],T=k[(k.indexOf(y)+this.cam.rotation)%4],x=0,j=0,M=0,P=0;T==="NW"?(x=n-c,j=i,M=n,P=i-p):T==="NE"?(x=n,j=i-p,M=n+c,P=i):T==="SE"?(x=n+c,j=i,M=n,P=i+p):(x=n-c,j=i,M=n,P=i+p),d.strokeStyle=g,d.lineWidth=(m?3.2:4.2)*this.cam.zoom,d.beginPath(),d.moveTo(x,j-3*this.cam.zoom),d.lineTo(M,P-3*this.cam.zoom),d.stroke(),d.strokeStyle=h,d.lineWidth=1.1,d.beginPath(),d.moveTo(x,j-4.5*this.cam.zoom),d.lineTo(M,P-4.5*this.cam.zoom),d.stroke()};l.axis==="y"?(tn(e.state,t-1,a)||b("NW"),tn(e.state,t+1,a)||b("SE")):(tn(e.state,t,a-1)||b("NE"),tn(e.state,t,a+1)||b("SW")),d.restore()}drawStaircase(e,t,a,n,i,r){let s=this.ctx,l=a/2,d=n/2,c=["N","E","S","W"],p=c[(c.indexOf(r)+this.cam.rotation)%4],m=4;s.save();for(let u=0;u<m;u++){let h=u/m,g=(h+1/m)*i*.92,f=l*.72,b=d*.72,y=0,k=0,T=h-.38;switch(p){case"N":y=T*l*.65,k=-T*d*.65;break;case"E":y=T*l*.65,k=T*d*.65;break;case"S":y=-T*l*.65,k=T*d*.65;break;case"W":y=-T*l*.65,k=-T*d*.65;break}let x=e+y,j=t+k-g*.45;s.beginPath(),s.moveTo(x,j-b*.36),s.lineTo(x+f*.48,j),s.lineTo(x,j+b*.36),s.lineTo(x-f*.48,j),s.closePath(),s.fillStyle=u%2===0?"#e5dbc2":"#d5c7a8",s.fill(),s.strokeStyle="rgba(58, 46, 36, 0.42)",s.lineWidth=.9,s.stroke(),s.fillStyle="#8b8070",s.fillRect(x-f*.32,j+b*.12,f*.64,3.2*this.cam.zoom)}s.restore()}drawLowWall(e,t,a,n,i){let r=this.ctx,s=a/2,l=n/2,d=11*this.cam.zoom,c=["NW","NE","SE","SW"],p=c[(c.indexOf(i.side)+this.cam.rotation)%4],m=0,u=0,h=0,g=0;switch(p){case"NW":m=e-s,u=t,h=e,g=t-l;break;case"NE":m=e,u=t-l,h=e+s,g=t;break;case"SE":m=e+s,u=t,h=e,g=t+l;break;case"SW":m=e-s,u=t,h=e,g=t+l;break}r.save(),r.beginPath(),r.moveTo(m,u),r.lineTo(h,g),r.lineTo(h,g-d),r.lineTo(m,u-d),r.closePath(),r.fillStyle=p==="NW"||p==="SW"?"#cfc2a6":"#968c7c",r.fill(),r.strokeStyle="rgba(46, 36, 32, 0.55)",r.lineWidth=1.1,r.stroke(),r.strokeStyle="#efe5ca",r.lineWidth=2.6*this.cam.zoom,r.beginPath(),r.moveTo(m,u-d),r.lineTo(h,g-d),r.stroke(),r.restore()}drawCliffVines(e,t,a,n,i,r,s){let l=this.ctx,d=a/2,c=n/2;l.save();for(let p=0;p<3;p++){let m=.2+p*.28,u=p%2===0?-1:1,h=e+u*d*m,g=t+c*(1-m),f=Math.min(i*.78,(18+(s*13+p*19)%24)*this.cam.zoom),b=Math.sin(r*1.9+s+p)*2.4*this.cam.zoom;l.strokeStyle="#4e6331",l.lineWidth=2*this.cam.zoom,l.beginPath(),l.moveTo(h,g+1),l.quadraticCurveTo(h+b,g+f*.5,h+b*1.4,g+f),l.stroke(),l.fillStyle=p===1?"#8fa14e":"#6f873c";for(let y=5;y<f;y+=7*this.cam.zoom){let k=h+b*(y/f)+(y%2===0?-2.5:2.5)*this.cam.zoom;l.beginPath(),l.ellipse(k,g+y,3.2*this.cam.zoom,2*this.cam.zoom,.3,0,Math.PI*2),l.fill()}}l.restore()}drawBlock(e,t,a,n,i,r){let s=this.ctx,{sx:l,sy:d,tw:c,th:p,eh:m}=this.project(e,t,a,n),u=c/2,h=p/2,g=e.getTerrain(t,a),f=tn(e.state,t,a);if(f&&e.state.stage.waterTiles.every(M=>M.x!==t||M.y!==a)&&f){this.drawBridgeDeck(e,t,a,l,d,c,p,f);return}let y=(n+2.6)*m;this.drawTexturedFace(l,d,c,p,y,"left",t,a,r),this.drawTexturedFace(l,d,c,p,y,"right",t+3,a+7,r),g==="grass"&&(s.fillStyle="rgba(104, 126, 56, 0.86)",s.beginPath(),s.moveTo(l-u,d),s.lineTo(l,d+h),s.lineTo(l,d+h+5*this.cam.zoom),s.lineTo(l-u,d+5*this.cam.zoom),s.closePath(),s.fill(),s.fillStyle="rgba(64, 82, 36, 0.84)",s.beginPath(),s.moveTo(l+u,d),s.lineTo(l,d+h),s.lineTo(l,d+h+4.5*this.cam.zoom),s.lineTo(l+u,d+4.5*this.cam.zoom),s.closePath(),s.fill()),e.state.stage.vines.some(M=>M.x===t&&M.y===a)&&this.drawCliffVines(l,d,c,p,y,i,t*7+a*13);let k=f?"water":g==="abyss"||g==="bridge"?"stone":g;if(this.drawTexturedDiamond(l,d,c+.6,p+.6,k,t,a),k==="water"?this.atmosphere.drawWaterShimmer(s,l,d,c,p,i,t,a):(s.save(),s.beginPath(),s.moveTo(l,d-h),s.lineTo(l+u,d),s.lineTo(l,d+h),s.lineTo(l-u,d),s.closePath(),s.fillStyle=r.warmTop,s.fill(),(t+a)%2===1&&(s.fillStyle="rgba(40, 34, 28, 0.05)",s.fill()),s.restore()),sa(e.state,t-1,a)>n||sa(e.state,t,a-1)>n){s.save(),s.beginPath(),s.moveTo(l,d-h),s.lineTo(l+u,d),s.lineTo(l,d+h),s.lineTo(l-u,d),s.closePath();let M=s.createLinearGradient(l-u*.5,d-h*.5,l+u*.4,d+h*.4);M.addColorStop(0,"rgba(22, 28, 46, 0.24)"),M.addColorStop(1,"rgba(22, 28, 46, 0.02)"),s.fillStyle=M,s.fill(),s.restore()}s.strokeStyle="rgba(62, 50, 38, 0.24)",s.lineWidth=.95,this.traceRoundedPoly([{x:l,y:d-h*.94},{x:l+u*.94,y:d},{x:l,y:d+h*.94},{x:l-u*.94,y:d}],.14),s.stroke(),n>=1&&(s.strokeStyle="rgba(255, 245, 206, 0.34)",s.lineWidth=1.2*this.cam.zoom,s.beginPath(),s.moveTo(l-u+1,d),s.lineTo(l,d-h+1),s.stroke()),f&&this.drawBridgeDeck(e,t,a,l,d-2*this.cam.zoom,c,p,f);let T=e.state.stage.stairs.find(M=>M.x===t&&M.y===a);T&&this.drawStaircase(l,d,c,p,m,T.dir);let x=e.state.stage.walls.filter(M=>M.x===t&&M.y===a);for(let M of x)this.drawLowWall(l,d,c,p,M);let j=e.state.stage.waterfallEdges.find(M=>M.x===t&&M.y===a);if(j&&k==="water"&&this.cam.rotation===0){let M=j.side==="right"?{x:t+1,y:a}:{x:t,y:a+1};sa(e.state,M.x,M.y)<0&&this.drawWaterfall(l,d,c,p,y+150*this.cam.zoom,j.side,i,r)}}drawWaterfall(e,t,a,n,i,r,s,l){let d=this.ctx,c=a/2,p=n/2;d.save(),d.beginPath(),r==="left"?(d.moveTo(e-c*.92,t+1),d.lineTo(e-c*.06,t+p-1),d.lineTo(e-c*.06,t+p+i),d.lineTo(e-c*.92,t+i)):(d.moveTo(e+c*.92,t+1),d.lineTo(e+c*.06,t+p-1),d.lineTo(e+c*.06,t+p+i),d.lineTo(e+c*.92,t+i)),d.closePath();let m=d.createLinearGradient(0,t,0,t+p+i);m.addColorStop(0,"rgba(132, 224, 236, 0.92)"),m.addColorStop(.28,"rgba(66, 158, 182, 0.78)"),m.addColorStop(.58,"rgba(164, 226, 238, 0.36)"),m.addColorStop(.84,"rgba(244, 242, 234, 0.08)"),m.addColorStop(1,"rgba(244, 242, 234, 0)"),d.fillStyle=m,d.fill(),d.clip(),d.strokeStyle="rgba(246, 252, 255, 0.56)",d.lineWidth=2*this.cam.zoom;let u=r==="left"?-1:1;for(let y=0;y<6;y++){let k=(y+.5)/6,T=e+u*c*k*.86,x=t+p*(1-k),j=(s*90+y*37)%(i*.9);d.globalAlpha=Math.max(0,1-j/(i*.85)),d.beginPath(),d.moveTo(T,x+j-22),d.lineTo(T,x+j+14),d.stroke()}d.globalAlpha=1,d.restore();let h=e+(r==="left"?-c*.46:c*.46),g=t+p+i*.55;for(let y=0;y<3;y++){let k=Math.sin(s*1.4+y*2.1)*9*this.cam.zoom,T=(32+y*15)*this.cam.zoom,x=d.createRadialGradient(h+k+(y-1)*12*this.cam.zoom,g+y*12*this.cam.zoom,2,h+k+(y-1)*12*this.cam.zoom,g+y*12*this.cam.zoom,T);x.addColorStop(0,l.mistTint),x.addColorStop(.55,l.mistTint.replace(/[\d.]+\)$/,"0.14)")),x.addColorStop(1,"rgba(232, 238, 242, 0)"),d.fillStyle=x,d.beginPath(),d.arc(h+k+(y-1)*12*this.cam.zoom,g+y*12*this.cam.zoom,T,0,Math.PI*2),d.fill()}let f=r==="left"?e-c*.9:e+c*.9,b=r==="left"?e-c*.08:e+c*.08;d.strokeStyle="rgba(245, 253, 255, 0.85)",d.lineWidth=3.2*this.cam.zoom,d.beginPath(),d.moveTo(f,t+2),d.lineTo(b,t+p),d.stroke()}traceRoundedPoly(e,t=.14){let a=this.ctx,n=e.length;a.beginPath();for(let i=0;i<n;i++){let r=e[(i+n-1)%n],s=e[i],l=e[(i+1)%n],d=s.x+(r.x-s.x)*t,c=s.y+(r.y-s.y)*t,p=s.x+(l.x-s.x)*t,m=s.y+(l.y-s.y)*t;i===0?a.moveTo(d,c):a.lineTo(d,c),a.quadraticCurveTo(s.x,s.y,p,m)}a.closePath()}drawPaintedTileQuad(e,t,a,n,i,r,s=1.4,l=1,d=!1,c,p,m){let u=e.state.stage.paintedBackdrop;if(!u)return;let h=Dt(u,this.cam,this.width,this.height),g=Ca(t,a,n,u,h,c),f=Rt(t,a,n,u,h,c===void 0,c),b=l===1?g:g.map(k=>({x:f.sx+(k.x-f.sx)*l,y:f.sy+(k.y-f.sy)*l})),y=this.ctx;if(y.save(),d&&n>0){let k=Math.min(18,8*this.cam.zoom),T=(P,H,R)=>{y.beginPath(),y.moveTo(P.x,P.y),y.lineTo(H.x,H.y),y.lineTo(H.x,H.y+k),y.lineTo(P.x,P.y+k),y.closePath(),y.fillStyle=R,y.fill()},x=m??((P,H,R)=>e.getElev(P,H)>=R),j=p?`rgba(${Math.round(p[0]*.62)}, ${Math.round(p[1]*.62)}, ${Math.round(p[2]*.62)}, 0.28)`:"rgba(220, 195, 130, 0.24)",M=p?`rgba(${Math.round(p[0]*.36)}, ${Math.round(p[1]*.36)}, ${Math.round(p[2]*.36)}, 0.34)`:"rgba(54, 62, 82, 0.34)";x(t,a+1,n)||T(b[3],b[2],j),x(t+1,a,n)||T(b[2],b[1],M)}this.traceRoundedPoly(b,.15),i&&(y.fillStyle=i,y.fill()),r&&(y.strokeStyle=r,y.lineWidth=s,y.stroke()),y.restore()}drawTileHighlight(e,t,a,n,i,r,s=0){let l=this.ctx,d=.85+s*.025,c=a/2*d,p=n/2*d;l.save(),this.traceRoundedPoly([{x:e,y:t-p},{x:e+c,y:t},{x:e,y:t+p},{x:e-c,y:t}],.16),l.fillStyle=i,l.fill(),l.strokeStyle=r,l.lineWidth=2.1*this.cam.zoom,l.stroke(),l.restore()}drawProp(e,t,a,n,i,r,s){let l=this.ctx,{sx:d,sy:c,tw:p,th:m}=this.project(e,t,a,n,s),u=this.bank.props[i];if(!(!u||!u.complete||u.naturalWidth===0)){if(l.save(),i==="grass-tuft"){let h=p*.72,g=h*.66,f=Math.sin(r*2.1+t*1.3+a*.7)*.06;l.translate(d,c+m*.14),l.transform(1,0,f,1,0,0),l.drawImage(u,-h/2,-g*.92,h,g),l.restore();return}if(l.fillStyle="rgba(26, 30, 44, 0.30)",l.beginPath(),l.ellipse(d+5*this.cam.zoom,c+2*this.cam.zoom,p*.3,m*.27,.18,0,Math.PI*2),l.fill(),i==="pillar"||i==="pillar-broken"){let h=p*(i==="pillar"?1.56:1.24),g=h*.68;l.drawImage(u,d-g/2,c-h*.92+m*.16,g,h)}else if(i==="shrine"){let h=p*1.24,g=h,f=.5+Math.sin(r*3.1+t)*.5,b=l.createRadialGradient(d,c-p*.42,4,d,c-p*.42,p*.72);b.addColorStop(0,`rgba(140, 232, 255, ${.3+f*.18})`),b.addColorStop(.55,`rgba(250, 224, 130, ${.14+f*.1})`),b.addColorStop(1,"rgba(140, 232, 255, 0)"),l.fillStyle=b,l.beginPath(),l.arc(d,c-p*.42,p*.72,0,Math.PI*2),l.fill(),l.strokeStyle=`rgba(125, 224, 248, ${.34+f*.28})`,l.lineWidth=2*this.cam.zoom,l.beginPath(),l.ellipse(d,c,p*(.5+f*.05),m*(.46+f*.04),0,0,Math.PI*2),l.stroke(),l.drawImage(u,d-g/2,c-h*.9+m*.18+Math.sin(r*2.4+t)*1.8*this.cam.zoom,g,h)}else if(i==="barrel-explosive"){let h=.5+Math.sin(r*4.5+t)*.5,g=l.createRadialGradient(d,c-p*.28,3,d,c-p*.28,p*.58);g.addColorStop(0,`rgba(255, 148, 48, ${.3+h*.2})`),g.addColorStop(1,"rgba(255, 100, 30, 0)"),l.fillStyle=g,l.beginPath(),l.arc(d,c-p*.28,p*.58,0,Math.PI*2),l.fill();let f=p*.82;l.drawImage(u,d-f/2,c-f*.88+m*.18,f,f)}else if(i==="barrel"||i==="crate"){let h=p*.76;l.drawImage(u,d-h/2,c-h*.9+m*.16,h,h)}else if(i==="boulder"){let h=p*.94,g=h*.92;l.drawImage(u,d-h/2,c-g*.84+m*.2,h,g)}l.restore()}}matchesTileRef(e,t,a,n){return!e||e.x!==t||e.y!==a?!1:!e.layerId||e.layerId===n}drawDeployTileOverlay(e,t,a,n,i,r,s,l){let d=this.ctx,c=this.cam.zoom,p=.5+Math.sin(l*5.2)*.5;if(d.save(),s){let m=a/2*.94,u=n/2*.94;this.traceRoundedPoly([{x:e,y:t-u},{x:e+m,y:t},{x:e,y:t+u},{x:e-m,y:t}],.16),d.strokeStyle="rgba(254, 240, 138, 0.95)",d.lineWidth=1.8*c,d.stroke()}if(i&&i.team==="hero"){let m=r?"253, 224, 71":"125, 211, 252",u=d.createRadialGradient(e,t,2,e,t,a*(r?.58:.46));u.addColorStop(0,`rgba(${m}, ${r?.44+p*.18:.28+p*.1})`),u.addColorStop(1,`rgba(${m}, 0)`),d.fillStyle=u,d.beginPath(),d.ellipse(e,t+1,a*.52,n*.48,0,0,Math.PI*2),d.fill(),d.strokeStyle=r?`rgba(255, 251, 235, ${.85+p*.15})`:`rgba(186, 230, 253, ${.72+p*.22})`,d.lineWidth=(r?2.8:2)*c,d.beginPath(),d.ellipse(e,t+1,a*(.37+p*.03),n*(.33+p*.03),0,0,Math.PI*2),d.stroke(),r&&(d.strokeStyle=`rgba(253, 224, 71, ${.62+p*.32})`,d.lineWidth=1.8*c,d.beginPath(),d.ellipse(e,t+1,a*(.47+p*.05),n*(.42+p*.05),0,0,Math.PI*2),d.stroke())}else{let m=(s?1.18:1)+p*.1,u=a*.17*m,h=n*.17*m;d.fillStyle=s?"rgba(255, 251, 235, 0.92)":"rgba(56, 189, 248, 0.45)",d.strokeStyle=s?"#ffffff":"#fef08a",d.lineWidth=1.6*c,d.beginPath(),d.moveTo(e,t-h),d.lineTo(e+u,t),d.lineTo(e,t+h),d.lineTo(e-u,t),d.closePath(),d.fill(),d.stroke(),d.fillStyle="#fffdf2",d.beginPath(),d.arc(e,t,2.2*c,0,Math.PI*2),d.fill()}d.restore()}drawPendingTargetReticle(e,t,a){let n=dt(e.state,t.x,t.y,t.layerId),i=Math.max(0,n?.elev??e.getElev(t.x,t.y,t.layerId)),r=e.state.stage.paintedBackdrop?n?.offsetZ??0:void 0,s=this.project(e,t.x,t.y,i,r),l=this.ctx,d=this.cam.zoom,c=.5+Math.sin(a*6.8)*.5;l.save();let p=l.createRadialGradient(s.sx,s.sy,2,s.sx,s.sy,s.tw*.65);p.addColorStop(0,`rgba(253, 224, 71, ${.3+c*.18})`),p.addColorStop(.65,`rgba(251, 191, 36, ${.14+c*.08})`),p.addColorStop(1,"rgba(251, 191, 36, 0)"),l.fillStyle=p,l.beginPath(),l.ellipse(s.sx,s.sy,s.tw*.62,s.th*.56,0,0,Math.PI*2),l.fill(),l.strokeStyle=`rgba(254, 240, 138, ${.72+c*.28})`,l.lineWidth=2.6*d,l.beginPath(),l.ellipse(s.sx,s.sy,s.tw*(.48+c*.05),s.th*(.44+c*.05),0,0,Math.PI*2),l.stroke(),l.strokeStyle="#fffbeb",l.lineWidth=1.6*d,l.setLineDash([5*d,4*d]),l.lineDashOffset=-a*24*d,l.beginPath(),l.ellipse(s.sx,s.sy,s.tw*.36,s.th*.32,0,0,Math.PI*2),l.stroke(),l.setLineDash([]);let m=(3.5+c*2.5)*d,u=s.tw*.5,h=s.th*.46,g=[[s.sx,s.sy-h-5*d,s.sx,s.sy-h+m],[s.sx,s.sy+h+5*d,s.sx,s.sy+h-m],[s.sx-u-6*d,s.sy,s.sx-u+m,s.sy],[s.sx+u+6*d,s.sy,s.sx+u-m,s.sy]];l.lineCap="round";for(let[y,k,T,x]of g)l.strokeStyle="rgba(20, 16, 12, 0.75)",l.lineWidth=4.2*d,l.beginPath(),l.moveTo(y,k),l.lineTo(T,x),l.stroke(),l.strokeStyle="#fde047",l.lineWidth=2.2*d,l.beginPath(),l.moveTo(y,k),l.lineTo(T,x),l.stroke();let f=s.sy-s.tw*.92+Math.sin(a*5.6)*3*d,b=5.6*d;l.fillStyle="#fde047",l.strokeStyle="#1f1610",l.lineWidth=1.4*d,l.beginPath(),l.moveTo(s.sx,f-b*1.25),l.lineTo(s.sx+b,f),l.lineTo(s.sx,f+b*1.25),l.lineTo(s.sx-b,f),l.closePath(),l.fill(),l.stroke(),l.restore()}drawUnit(e,t,a,n,i=!0,r=!1){let s=this.ctx,l=this.ensureVisual(e,t),d=bt(e.state,t),c=Math.max(0,d?.elev??e.getElev(t.x,t.y)),p=d?.offsetZ??0,m=Dl(t.facing,this.cam.rotation),u=t.team==="hero",h=m!==u,g=this.animator.step(t.id,t.x,t.y,c,p,n,a,t.flying,(O,ie,te,ge,Ce,qe)=>{if((Ce||qe)&&Math.random()<n*24){let de=this.project(e,O,ie,te,e.state.stage.paintedBackdrop?ge:void 0),ve=de.tw*(t.isBoss?1.24:t.flying?1.12:1.02);this.animator.pushAfterimage(t.id,de.sx,de.sy-ve*.38,ve,h,qe?"#fb923c":"#fde68a")}});l.x=g.x,l.y=g.y,l.z=g.z,l.offZ=g.offZ;let f=this.project(e,g.x,g.y,g.z,e.state.stage.paintedBackdrop?g.offZ:void 0);g.landingImpact&&this.spawnSparks(f.sx,f.sy,"#f6e7be",5,42);let b=t.flying?5.4:3,y=t.flying?5.6:1.5,k=Math.sin(a*b+l.bobSeed)*y*this.cam.zoom,T=t.flying?12*this.cam.zoom:0,x=f.tw*(t.isBoss?1.28:t.flying?1.14:1.06),j=this.bank.sprites[t.sprite];if(!j||!j.complete||j.naturalWidth===0)return;let M=this.bank.spriteFlashes[t.sprite];if(this.animator.drawAfterimages(s,t.id,j,M,n),g.alpha<=.01)return;let P=this.animator.get(t.id),H=t.falling||!!(P&&P.fallT>0),R=f.sx+g.offsetX*this.cam.zoom,I=f.sy+g.offsetY*this.cam.zoom;if(s.save(),s.globalAlpha=Math.max(0,Math.min(1,g.alpha)),!H){let O=t.flying?.24:.32,ie=Math.max(.45,1-g.hopArc/90);s.fillStyle=t.flying?"rgba(22, 26, 40, 0.24)":"rgba(22, 26, 40, 0.40)",s.beginPath(),s.ellipse(f.sx+4*this.cam.zoom,f.sy+3*this.cam.zoom,f.tw*O*ie,f.th*.27*ie,.16,0,Math.PI*2),s.fill()}let B=e.getActive(),q=!!(i&&B&&B.id===t.id&&t.alive&&!t.falling);if(q&&!H){let O=.5+Math.sin(a*4.8)*.5,te=t.team==="hero"?"254, 224, 102":"251, 130, 102",ge=s.createRadialGradient(f.sx,f.sy,2,f.sx,f.sy,f.tw*.62);ge.addColorStop(0,`rgba(${te}, ${.4+O*.16})`),ge.addColorStop(1,`rgba(${te}, 0)`),s.fillStyle=ge,s.beginPath(),s.ellipse(f.sx,f.sy+1,f.tw*.58,f.th*.52,0,0,Math.PI*2),s.fill();let Ce=s.createLinearGradient(f.sx,f.sy-x*1.18,f.sx,f.sy+6);Ce.addColorStop(0,`rgba(${te}, 0)`),Ce.addColorStop(.65,`rgba(${te}, ${.15+O*.08})`),Ce.addColorStop(1,`rgba(${te}, 0.26)`),s.fillStyle=Ce,s.fillRect(f.sx-f.tw*.3,f.sy-x*1.18,f.tw*.6,x*1.18+6),s.strokeStyle=`rgba(${te}, ${.42+O*.3})`,s.lineWidth=1.6*this.cam.zoom,s.beginPath(),s.ellipse(f.sx,f.sy+1,f.tw*(.48+O*.06),f.th*(.43+O*.05),0,0,Math.PI*2),s.stroke(),s.strokeStyle=`rgba(${te}, ${.88+O*.12})`,s.lineWidth=3*this.cam.zoom,s.beginPath(),s.ellipse(f.sx,f.sy+1,f.tw*(.37+O*.025),f.th*(.33+O*.025),0,0,Math.PI*2),s.stroke()}if(!H&&i){let O=ql(t.facing,this.cam.rotation);s.fillStyle=t.team==="hero"?"rgba(254, 240, 138, 0.92)":"rgba(251, 146, 146, 0.85)",s.beginPath(),s.arc(f.sx+O.dx*f.tw*.42,f.sy+O.dy*f.tw*.42,2.8*this.cam.zoom,0,Math.PI*2),s.fill()}H||this.animator.drawStatusAuras(s,t,R,I,f.tw,f.th,x,a,this.cam.zoom);let $=I-x*.88+k-g.hopArc*this.cam.zoom-T+f.th*.14,z=$+x*.88,Z=t.flying&&!H?Math.sin(a*5.4+l.bobSeed)*.045:0;if(s.save(),s.translate(R,z),s.rotate(g.tilt+Z),s.scale((h?-1:1)*g.scaleX,g.scaleY),s.drawImage(j,-x/2,-x*.88,x,x),g.flash>0&&M&&(s.globalAlpha=Math.min(.92,g.flash*4.2)*g.alpha,s.drawImage(M,-x/2,-x*.88,x,x)),s.restore(),r&&!H&&t.alive){let O=Math.sin(a*5.8)*3.5*this.cam.zoom,ie=$-10*this.cam.zoom+O,te=7.5*this.cam.zoom,ge=8.5*this.cam.zoom;s.save(),s.fillStyle="#fef08a",s.strokeStyle="#1e1b24",s.lineWidth=1.6*this.cam.zoom,s.beginPath(),s.moveTo(R,ie+ge),s.lineTo(R-te,ie),s.lineTo(R+te,ie),s.closePath(),s.fill(),s.stroke(),s.restore()}if(H||!t.alive||!i){s.restore();return}let le=f.tw*(t.isBoss?.8:.66),se=4.8*this.cam.zoom,X=R-le/2,pe=$-4*this.cam.zoom;s.fillStyle="rgba(16, 22, 36, 0.92)",s.fillRect(X-1.1,pe-1.1,le+2.2,se+2.2),s.strokeStyle="rgba(224, 198, 130, 0.60)",s.lineWidth=.8,s.strokeRect(X-1.1,pe-1.1,le+2.2,se+2.2);let J=Math.max(0,t.hp/t.maxHp);s.fillStyle=t.team==="hero"?"#63c5ea":t.isBoss?"#d94848":"#e0635a",s.fillRect(X,pe,le*J,se),t.statuses.shield>0&&(s.fillStyle="rgba(224, 248, 255, 0.94)",s.fillRect(X,pe,le*Math.min(1,t.statuses.shield/t.maxHp),se*.48)),s.save(),s.translate(X-5*this.cam.zoom,pe+se/2),s.rotate(Math.PI/4),s.fillStyle=t.emblemBg,s.fillRect(-4.6*this.cam.zoom,-4.6*this.cam.zoom,9.2*this.cam.zoom,9.2*this.cam.zoom),s.strokeStyle="#f3d98c",s.lineWidth=1,s.strokeRect(-4.6*this.cam.zoom,-4.6*this.cam.zoom,9.2*this.cam.zoom,9.2*this.cam.zoom),s.restore();let ue=X;if(t.statuses.burn>0&&(s.font=`bold ${Math.round(10*this.cam.zoom)}px sans-serif`,s.fillText("\u{1F525}",ue,pe-3*this.cam.zoom),ue+=13*this.cam.zoom),t.statuses.vulnerable>0&&(s.font=`bold ${Math.round(10*this.cam.zoom)}px sans-serif`,s.fillText("\u26A0",ue,pe-3*this.cam.zoom)),q){let O=Math.sin(a*5.8)*3.5*this.cam.zoom,ie=pe-12*this.cam.zoom+O,te=7.5*this.cam.zoom,ge=8.5*this.cam.zoom;s.save(),s.fillStyle=t.team==="hero"?"#fef08a":"#fca5a5",s.strokeStyle="#1e1b24",s.lineWidth=1.6*this.cam.zoom,s.beginPath(),s.moveTo(R,ie+ge),s.lineTo(R-te,ie),s.lineTo(R+te,ie),s.closePath(),s.fill(),s.stroke(),s.restore()}s.restore()}drawKnockbackAndPreview(e,t,a,n,i){let r=this.ctx;for(let p of n.affectedTiles){let m=dt(e.state,p.x,p.y,p.layerId);if(!m)continue;let u=m.elev,h=e.state.stage.paintedBackdrop?m.offsetZ:void 0,g=this.project(e,p.x,p.y,u,h),f=a.kind==="heal"||a.kind==="buff"||a.kind==="transform";e.state.stage.paintedBackdrop?this.drawPaintedTileQuad(e,p.x,p.y,u,f?"rgba(74, 222, 128, 0.34)":"rgba(249, 115, 22, 0.36)",f?"rgba(187, 247, 208, 0.96)":"rgba(254, 215, 170, 0.96)",2.2*this.cam.zoom,.9+Math.sin(i*8)*.025,!1,h):this.drawTileHighlight(g.sx,g.sy,g.tw,g.th,f?"rgba(74, 222, 128, 0.34)":"rgba(249, 115, 22, 0.34)",f?"rgba(187, 247, 208, 0.95)":"rgba(254, 215, 170, 0.95)",Math.sin(i*8)),Ye(e.state,p.x,p.y,p.layerId)==="barrel-explosive"&&(r.save(),r.font=`800 ${Math.round(11*this.cam.zoom)}px sans-serif`,r.textAlign="center",r.strokeStyle="#1c120d",r.lineWidth=3,r.strokeText("BOOM!",g.sx,g.sy-24*this.cam.zoom),r.fillStyle="#fde047",r.fillText("BOOM!",g.sx,g.sy-24*this.cam.zoom),r.restore())}if(n.chainBlastTiles&&n.chainBlastTiles.length>0){let p=new Set(n.affectedTiles.map(u=>ke(u.x,u.y,u.layerId))),m=new Set((n.chainBarrelTiles??[]).map(u=>ke(u.x,u.y,u.layerId)));for(let u of n.chainBlastTiles){let h=ke(u.x,u.y,u.layerId);if(p.has(h)&&!m.has(h))continue;let g=dt(e.state,u.x,u.y,u.layerId);if(!g)continue;let f=e.state.stage.paintedBackdrop?g.offsetZ:void 0,b=this.project(e,u.x,u.y,g.elev,f);e.state.stage.paintedBackdrop?this.drawPaintedTileQuad(e,u.x,u.y,g.elev,"rgba(251, 146, 60, 0.24)","rgba(254, 240, 138, 0.92)",1.8*this.cam.zoom,.84+Math.sin(i*10)*.04,!1,f):this.drawTileHighlight(b.sx,b.sy,b.tw,b.th,"rgba(251, 146, 60, 0.24)","rgba(254, 240, 138, 0.92)",Math.sin(i*10)),m.has(h)&&!p.has(h)&&(r.save(),r.font=`800 ${Math.round(10*this.cam.zoom)}px sans-serif`,r.textAlign="center",r.strokeStyle="#1c120d",r.lineWidth=3,r.strokeText("CADEIA!",b.sx,b.sy-26*this.cam.zoom),r.fillStyle="#fb923c",r.fillText("CADEIA!",b.sx,b.sy-26*this.cam.zoom),r.restore())}}for(let p of n.knockbacks){let m=dt(e.state,p.from.x,p.from.y,p.from.layerId),u=Math.max(0,m?.elev??e.getElev(p.from.x,p.from.y)),h=this.project(e,p.from.x,p.from.y,u,e.state.stage.paintedBackdrop?m?.offsetZ??0:void 0),g=p.destElev<0?this.project(e,p.to.x,p.to.y,Math.max(0,u-1),e.state.stage.paintedBackdrop?0:void 0):this.projectRef(e,p.to,p.destElev),f=p.outcome==="ringout"?"QUEDA!":p.outcome==="barrel-boom"?"BOOM!":p.outcome==="collision-unit"||p.outcome==="collision-prop"?`-${p.collisionDmg}`:p.outcome==="fall-drop"?`\u2193 -${p.fallDmg}`:null;Xi(r,{sx:h.sx,sy:h.sy-10*this.cam.zoom},{sx:g.sx,sy:g.sy-10*this.cam.zoom},p.outcome,f,i,this.cam.zoom)}let s=new Map;if(n.chainHitTargets)for(let p of n.chainHitTargets)s.set(p.unitId,{dmg:p.dmg,at:p.at});let l=n.affectedTiles[0],d=l?$e(e.state,l.x,l.y,l.layerId):null,c=new Set;if(n.valid)for(let p of n.affectedTiles){let m=$e(e.state,p.x,p.y,p.layerId);if(!m||c.has(m.id))continue;let u=this.projectRef(e,{x:m.x,y:m.y,layerId:m.layerId}),h=u.tw*(m.isBoss?1.62:m.flying?1.48:1.24),g=u.sy-h;if(m.team!==t.team&&(a.kind==="damage"||a.kind==="dash")&&a.dmg){c.add(m.id);let f=!!(d&&m.id===d.id&&n.dmg!==void 0),b=f?null:sn(e.state,t,m,a),y=f?n.dmg:b.dmg,k=f?n.facingTag:b.facingTag,T=f?n.elevModPct:b.elevModPct,x=f?n.lightBonus:b.lightBonus,j=[];k==="backstab"?j.push("\u2605COSTAS"):k==="flank"&&j.push("FLANCO"),T>0&&j.push("\u2191ALT"),x&&j.push("\u2726VOA");let M=s.get(m.id),P=M?`-${y} \u{1F525}-${M.dmg}`:`-${y}`,H=j.join(" ");this.drawConsolidatedDamagePill(u.sx,g,P,H)}else if(m.team===t.team&&(n.heal||n.shield)&&(a.kind==="heal"||a.kind==="buff"||a.kind==="transform"||a.isUltimate&&n.shield)){let f=[];n.heal&&f.push(`+${n.heal} \u2764`),n.shield&&f.push(`+${n.shield} \u{1F6E1}`),f.length>0&&(c.add(m.id),this.drawSinglePreviewPill(u.sx,g,f.join(" "),"rgba(12, 26, 32, 0.90)",n.heal?"rgba(110, 231, 183, 0.92)":"rgba(125, 211, 252, 0.92)",n.heal?"#a7f3d0":"#bae6fd",18))}}for(let[p,m]of s){if(c.has(p))continue;let u=$e(e.state,m.at.x,m.at.y,m.at.layerId),h=this.projectRef(e,m.at),g=h.tw*(u?.isBoss?1.62:u?.flying?1.48:1.24);this.drawSinglePreviewPill(h.sx,h.sy-g,`\u{1F525} -${m.dmg}`,"rgba(28, 14, 10, 0.90)","rgba(251, 146, 60, 0.92)","#fed7aa",17)}}drawSinglePreviewPill(e,t,a,n,i,r,s){let l=this.ctx,d=this.cam.zoom,c=Math.round(s*d),p=7*d,m=Math.round(6*d);l.save(),l.font=`800 ${Math.round(10.5*d)}px Inter, sans-serif`,l.textAlign="center",l.textBaseline="middle";let u=l.measureText(a).width+p*2;l.fillStyle=n,l.strokeStyle=i,l.lineWidth=1.2,l.beginPath(),l.roundRect(e-u/2,t,u,c,m),l.fill(),l.stroke(),l.fillStyle=r,l.fillText(a,e,t+c/2+.5),l.restore()}drawConsolidatedDamagePill(e,t,a,n){if(!n){this.drawSinglePreviewPill(e,t,`\u2694 ${a}`,"rgba(26, 14, 18, 0.90)","rgba(252, 165, 165, 0.92)","#fecaca",18);return}let i=this.ctx,r=this.cam.zoom,s=Math.round(18*r),l=7*r,d=Math.round(6*r);i.save(),i.font=`800 ${Math.round(10.5*r)}px Inter, sans-serif`,i.textBaseline="middle";let c=`${a} `,p=i.measureText(c).width,m=i.measureText(n).width,u=p+m,h=u+l*2,g=e-u/2;i.fillStyle="rgba(20, 16, 26, 0.92)",i.strokeStyle="rgba(250, 204, 21, 0.90)",i.lineWidth=1.2,i.beginPath(),i.roundRect(e-h/2,t,h,s,d),i.fill(),i.stroke(),i.textAlign="left",i.fillStyle="#fecaca",i.fillText(c,g,t+s/2+.5),i.fillStyle="#fde047",i.fillText(n,g+p,t+s/2+.5),i.restore()}render(e,t,a,n){let i=a*this.speedScale,r=i;this.hitstopT>0&&(this.hitstopT-=i,r=i*.14);let s=e.state.stage.theme,l=this.ctx,d=_l[s]??_l.morning,c=e.state.stage.paintedBackdrop;l.clearRect(0,0,this.width,this.height),this.atmosphere.update(i,n,s),this.vfx.update(r),this.camFxZoom*=Math.pow(.03,i),this.camFxX*=Math.pow(.04,i),this.camFxY*=Math.pow(.04,i),this.camFxZoom<5e-4&&(this.camFxZoom=0);let p=e.state.stage.skyBackgroundUrl,m=p&&this.bank.stageBgs[p]||this.bank.bg;if(m&&m.complete&&m.naturalWidth>0){let R=m.naturalWidth,I=m.naturalHeight,B=Math.max(this.width/R,this.height/I)*1.08,q=R*B,$=I*B,z=(this.width-q)/2+this.cam.panX*.08,Z=(this.height-$)/2+this.cam.panY*.06;l.drawImage(m,z,Z,q,$)}if(this.atmosphere.drawBehindBoard(l,this.width,this.height,n,s,this.cam.panX,this.cam.panY,!!c),l.save(),this.camFxZoom>5e-4&&(l.translate(this.width/2+this.camFxX,this.height/2+this.camFxY),l.scale(1+this.camFxZoom,1+this.camFxZoom),l.translate(-this.width/2,-this.height/2)),this.shakeT>0&&(this.shakeT-=i,l.translate((Math.random()-.5)*this.shakeMag*2,(Math.random()-.5)*this.shakeMag*2)),c){let R=c.imageUrl?this.bank.stageBgs[c.imageUrl]:null,I=Dt(c,this.cam,this.width,this.height);if(R&&R.complete&&R.naturalWidth>0&&(l.save(),l.globalAlpha=c.floorOpacity??1,l.drawImage(R,I.x,I.y,I.w,I.h),l.restore()),c.waterfallSpot){let B=I.x+c.waterfallSpot.u*I.w,q=I.y+c.waterfallSpot.v*I.h,$=c.waterfallSpot.widthU*I.w;this.atmosphere.drawPaintedWaterfallFX(l,B,q,$,n)}}let u=ts();if(this.ambientSparkAcc+=i,this.ambientSparkAcc>=(u?.6:.22)){this.ambientSparkAcc=0;let R=this.getStageTilesCached(e).tiles;for(let I of R){let B=Ye(e.state,I.x,I.y,I.layerId||void 0);if(B==="barrel-explosive"&&Math.random()<.45){let q=this.project(e,I.x,I.y,I.elev,c?I.offsetZ:void 0);this.vfx.playAmbientBarrelSpark(q.sx+q.tw*.14,q.sy-q.tw*.56,this.cam.zoom)}else if(B==="shrine"&&Math.random()<.55){let q=this.project(e,I.x,I.y,I.elev,c?I.offsetZ:void 0);this.vfx.playShrineSpark(q.sx,q.sy-q.tw*.52,this.cam.zoom)}}}c||this.drawIslandUnderbelly(e,d);let h=e.getActive(),g=ri.EMPTY_TILE_SET,f=ri.EMPTY_TILE_SET,b=new Set,y=t.selectedSkillId?e.getActiveSkill(t.selectedSkillId):null;if(t.deployMode&&t.deployTiles)for(let R of t.deployTiles){let B=(dt(e.state,R.x,R.y,R.layerId)?.layerId??R.layerId)||void 0;b.add(ke(R.x,R.y,B))}let k=!t.deployMode&&t.started&&!e.state.ended&&h&&h.team==="hero"&&!t.busy&&!t.autoMode,T="";if(k&&h){if(T=this.buildBattleStateSig(e,h),t.mode==="move"&&h.pm>0){if(T!==this.cachedReachSig){this.cachedReachSig=T;let R=e.getReachableForActive();this.cachedReachNodes=R;let I=new Set;for(let B of R)I.add(ke(B.x,B.y,B.layerId));this.cachedMoveSet=I}g=this.cachedMoveSet}else if(t.mode==="skill"&&y){let R=`${T}|${y.id}:${y.level}`;if(R!==this.cachedSkillTilesSig){this.cachedSkillTilesSig=R;let I=new Set;for(let B of e.getSkillTilesForActive(y.id))I.add(ke(B.x,B.y,B.layerId));this.cachedAtkSet=I}f=this.cachedAtkSet}}let x=k&&t.mode==="skill"&&y?t.pendingTargetTile??t.hoverTile:null,j=null;if(k&&t.mode==="skill"&&y&&x){let R=`${T}|${y.id}:${y.level}|${x.x},${x.y},${x.layerId??""}`;if(R!==this.lastHoverPreviewKey){this.lastHoverPreviewKey=R;let I=e.preview(y.id,x);this.cachedHoverPreview=I;let B=new Set;if(I?.valid)for(let q of I.affectedTiles)B.add(ke(q.x,q.y,q.layerId));this.cachedPreviewAffectedKeys=B}j=this.cachedHoverPreview}let M=e.state.gridSize,P=Math.sin(n*4.2),H=.5+Math.sin(n*4.6)*.5;if(c&&(this.vfx.drawDecals(l),this.vfx.drawBack(l)),c){let{buckets:R}=this.getStageTilesCached(e);for(let I=0;I<=(M-1)*2;I++){let B=R.get(I);if(B){for(let $ of B){let{x:z,y:Z,elev:le,offsetZ:se}=$,X=$.layerId||void 0,pe=ke(z,Z,X);if(g.has(pe)&&this.drawPaintedTileQuad(e,z,Z,le,"rgba(56, 152, 248, 0.34)","rgba(186, 230, 253, 0.96)",2.2*this.cam.zoom,.88+P*.025,!1,se),f.has(pe)&&y){let O=y.kind==="heal"||y.kind==="buff"||y.kind==="transform",ie=y.kind==="leap";if(this.drawPaintedTileQuad(e,z,Z,le,O?"rgba(74, 222, 128, 0.32)":ie?"rgba(56, 189, 248, 0.32)":"rgba(220, 74, 68, 0.36)",O?"rgba(187, 247, 208, 0.96)":ie?"rgba(186, 230, 253, 0.96)":"rgba(254, 202, 202, 0.96)",2.2*this.cam.zoom,.88+P*.025,!1,se),h&&(y.kind==="damage"||y.kind==="dash")&&!(j?.valid&&this.cachedPreviewAffectedKeys.has(pe))){let te=$e(e.state,z,Z,X);if(te&&te.team!==h.team){let ge=zs({x:h.x,y:h.y},{x:te.x,y:te.y},te.facing),Ce=en(e.state,h)>en(e.state,te);if(ge.tag==="backstab"||Ce){let qe=this.project(e,z,Z,le,se),de=ge.tag==="backstab"?"\u2605 COSTAS":"\u2191 ALT+";l.save(),l.font=`800 ${Math.round(9.5*this.cam.zoom)}px Inter, sans-serif`,l.textAlign="center",l.strokeStyle="rgba(16, 20, 32, 0.92)",l.lineWidth=3,l.strokeText(de,qe.sx,qe.sy+qe.th*.34),l.fillStyle=ge.tag==="backstab"?"#fde047":"#86efac",l.fillText(de,qe.sx,qe.sy+qe.th*.34),l.restore()}}}}let J=this.matchesTileRef(t.hoverTile,z,Z,X),ue=t.deployMode&&b.has(pe);if(ue){let O=$e(e.state,z,Z,X),ie=!!(O&&O.team==="hero"&&t.selectedDeployHeroId===O.id);this.drawPaintedTileQuad(e,z,Z,le,J?"rgba(254, 243, 199, 0.50)":"rgba(56, 189, 248, 0.34)",J?"#ffffff":`rgba(254, 240, 138, ${.8+H*.2})`,(J?2.8:2.2)*this.cam.zoom,.9+P*.02,!1,se);let te=this.project(e,z,Z,le,se);this.drawDeployTileOverlay(te.sx,te.sy,te.tw,te.th,O,ie,J,n)}J&&!ue&&this.drawPaintedTileQuad(e,z,Z,le,"rgba(255, 252, 224, 0.36)","#ffffff",2.4*this.cam.zoom,.92,!1,se)}for(let $ of B){let z=$.layerId||void 0,Z=Ye(e.state,$.x,$.y,z);Z&&this.drawProp(e,$.x,$.y,$.elev,Z,n,$.offsetZ)}}let q=[];for(let $ of e.state.units){if(!$.alive&&!$.falling)continue;let z=this.ensureVisual(e,$);if(z.fallT>0){I===(M-1)*2&&q.push({u:$,sy:1/0});continue}if(Math.round(z.x)+Math.round(z.y)===I){let Z=this.project(e,z.x,z.y,z.z,z.offZ);q.push({u:$,sy:Z.sy})}}q.sort(($,z)=>$.sy-z.sy);for(let $ of q){let z=!!(t.deployMode&&t.selectedDeployHeroId===$.u.id);this.drawUnit(e,$.u,n,r,t.started,z)}}}else{for(let R=0;R<=(M-1)*2;R++)for(let I=0;I<M;I++){let B=R-I;if(B<0||B>=M)continue;let q=I,$=B,z=M-1;switch(this.cam.rotation){case 0:q=I,$=B;break;case 1:q=B,$=z-I;break;case 2:q=z-I,$=z-B;break;case 3:q=z-B,$=I;break}let Z=e.getElev(q,$);if(Z<0)continue;let le=`${q},${$}`;this.drawBlock(e,q,$,Z,n,d);let se=this.project(e,q,$,Z);if(g.has(le)&&this.drawTileHighlight(se.sx,se.sy,se.tw,se.th,"rgba(56, 152, 248, 0.34)","rgba(186, 230, 253, 0.96)",P),f.has(le)&&y){let J=y.kind==="heal"||y.kind==="buff"||y.kind==="transform",ue=y.kind==="leap";this.drawTileHighlight(se.sx,se.sy,se.tw,se.th,J?"rgba(74, 222, 128, 0.30)":ue?"rgba(56, 189, 248, 0.30)":"rgba(220, 74, 68, 0.32)",J?"rgba(187, 247, 208, 0.92)":ue?"rgba(186, 230, 253, 0.92)":"rgba(254, 202, 202, 0.94)",P)}let X=!!(t.hoverTile&&t.hoverTile.x===q&&t.hoverTile.y===$),pe=!!(t.deployMode&&b.has(le));if(pe){let J=$e(e.state,q,$),ue=!!(J&&J.team==="hero"&&t.selectedDeployHeroId===J.id);this.drawTileHighlight(se.sx,se.sy,se.tw,se.th,X?"rgba(254, 243, 199, 0.50)":"rgba(56, 189, 248, 0.34)",X?"#ffffff":`rgba(254, 240, 138, ${.8+H*.2})`,P),this.drawDeployTileOverlay(se.sx,se.sy,se.tw,se.th,J,ue,X,n)}X&&!pe&&this.drawTileHighlight(se.sx,se.sy,se.tw,se.th,"rgba(255, 250, 214, 0.38)","#ffffff",.4)}this.vfx.drawDecals(l),this.vfx.drawBack(l);for(let R=0;R<=(M-1)*2;R++){for(let I=0;I<M;I++){let B=R-I;if(B<0||B>=M)continue;let q=I,$=B,z=M-1;switch(this.cam.rotation){case 0:q=I,$=B;break;case 1:q=B,$=z-I;break;case 2:q=z-I,$=z-B;break;case 3:q=z-B,$=I;break}let Z=e.getElev(q,$);if(Z<0)continue;let le=Ye(e.state,q,$);le&&this.drawProp(e,q,$,Z,le,n)}for(let I of e.state.units){if(!I.alive&&!I.falling)continue;let B=this.ensureVisual(e,I),q=!!(t.deployMode&&t.selectedDeployHeroId===I.id);if(B.fallT>0){R===(M-1)*2&&this.drawUnit(e,I,n,r,t.started,q);continue}let $=fo(Math.round(B.x),Math.round(B.y),M,this.cam.rotation);$.x+$.y===R&&this.drawUnit(e,I,n,r,t.started,q)}}}if(k&&t.mode==="move"&&h.pm>0&&t.hoverTile){let R=this.cachedReachNodes.find(I=>I.x===t.hoverTile.x&&I.y===t.hoverTile.y&&(!t.hoverTile.layerId||I.layerId===t.hoverTile.layerId));if(R&&R.path.length>1){let I=R.path.map(B=>{let q=this.projectRef(e,B);return{sx:q.sx,sy:q.sy}});El(l,I,n,this.cam.zoom)}t.pendingTargetTile&&this.drawPendingTargetReticle(e,t.pendingTargetTile,n)}if(k&&t.mode==="skill"&&y&&h&&x&&(j&&this.drawKnockbackAndPreview(e,h,y,j,n),t.pendingTargetTile&&this.drawPendingTargetReticle(e,t.pendingTargetTile,n)),(t.started||t.deployMode)&&t.hoverTile&&e.getElev(t.hoverTile.x,t.hoverTile.y,t.hoverTile.layerId)>=0&&!t.busy){let R=this.projectRef(e,t.hoverTile),I=R.sy-12*this.cam.zoom+Math.sin(n*6)*2.5;l.fillStyle="#fffdf2",l.strokeStyle="#3b2e26",l.lineWidth=1,l.beginPath(),l.moveTo(R.sx,I),l.lineTo(R.sx-6*this.cam.zoom,I-7.5*this.cam.zoom),l.lineTo(R.sx+6*this.cam.zoom,I-7.5*this.cam.zoom),l.closePath(),l.fill(),l.stroke()}this.vfx.drawFront(l),l.restore(),u||this.atmosphere.drawInFrontOfBoard(l,this.width,this.height,n,s),this.vfx.drawScreenOverlay(l,this.width,this.height)}};S(ri,"EMPTY_TILE_SET",new Set);var ns=ri;var Ol="juno-shared-ui-css",yc=`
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
`;function kt(){if(typeof document>"u"||document.getElementById(Ol))return;let o=document.createElement("style");o.id=Ol,o.textContent=yc,document.head.appendChild(o)}function St(o){let e=String(o??"").trim();return e?e.replace(/^(?:Fase|Stage)\s+\d+\s*[-:•]\s*/i,"").replace(/\s+v\d+(?:\.\d+)?$/i,"").trim()||e:""}function N(o){return String(o??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function hn(o){if(o.setAttribute("closedby","any"),!("closedBy"in HTMLDialogElement.prototype)){let e=!1,t=a=>{let n=o.getBoundingClientRect();return a.clientX<n.left||a.clientX>n.right||a.clientY<n.top||a.clientY>n.bottom};o.addEventListener("pointerdown",a=>{e=t(a)}),o.addEventListener("pointerup",a=>{e&&t(a)&&o.close(),e=!1})}o.addEventListener("close",()=>{o.returnValue=""})}var zl="juno-skill-tooltip-css",De="junoSkillTooltip",Nl={physical:{label:"F\xEDsico",color:"#e2e8f0",bg:"rgba(100, 116, 139, 0.28)",border:"rgba(148, 163, 184, 0.45)"},light:{label:"Luz",color:"#fef08a",bg:"rgba(202, 138, 4, 0.26)",border:"rgba(250, 204, 21, 0.55)"},wind:{label:"Vento",color:"#86efac",bg:"rgba(22, 163, 74, 0.25)",border:"rgba(74, 222, 128, 0.5)"},fire:{label:"Fogo",color:"#fdba74",bg:"rgba(234, 88, 12, 0.28)",border:"rgba(251, 146, 60, 0.55)"},storm:{label:"Raio",color:"#93c5fd",bg:"rgba(37, 99, 235, 0.28)",border:"rgba(96, 165, 250, 0.55)"}},vc={single:"Alvo \xDAnico",cross:"Cruz",cross2:"Grande Cruz",global:"Global"},wc={human:"Humana",wolf:"Lobo",bear:"Urso"},kc=`
/* \u2500\u2500 Cr\xF4nicas de Juno: Hover Skill Tooltip \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
#${De} {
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
#${De}.compact {
  width: min(256px, calc(100vw - 16px));
  padding: 8px 10px;
  border-radius: 10px;
  box-shadow:
    0 12px 28px rgba(0, 0, 0, 0.74),
    inset 0 1px 0 rgba(255, 246, 214, 0.14);
}
#${De}.visible {
  opacity: 1;
  transform: translateY(0) scale(1);
}
#${De}.hidden {
  display: none;
}
.jst-head {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding-bottom: 8px;
  border-bottom: 1px solid rgba(223, 195, 125, 0.24);
}
#${De}.compact .jst-head {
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
#${De}.compact .jst-icon {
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
#${De}.compact .jst-name {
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
#${De}.compact .jst-lvl {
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
#${De}.compact .jst-badges {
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
#${De}.compact .jst-pill {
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
#${De}.compact .jst-specs {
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
#${De}.compact .jst-spec {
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
#${De}.compact .jst-desc {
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
#${De}.compact .jst-note {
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
#${De}.touch-open {
  pointer-events: auto;
}
#${De}.touch-open .jst-close {
  display: inline-flex;
}

/* Mobile bottom-sheet presentation when opened via touch on short/narrow screens */
html.is-short #${De}.touch-open,
html.is-narrow #${De}.touch-open {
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
html.is-short #${De}.touch-open.visible,
html.is-narrow #${De}.touch-open.visible {
  transform: translateX(-50%) translateY(0);
}
html.is-short #${De}.touch-open.compact,
html.is-narrow #${De}.touch-open.compact {
  width: min(460px, calc(100vw - 20px - env(safe-area-inset-left, 0px) - env(safe-area-inset-right, 0px)));
}
html.is-short #${De}.touch-open.compact .jst-desc,
html.is-narrow #${De}.touch-open.compact .jst-desc {
  -webkit-line-clamp: unset;
  line-clamp: unset;
  overflow: visible;
}
html.is-short #${De}.touch-open .jst-close,
html.is-narrow #${De}.touch-open .jst-close {
  width: 44px;
  height: 44px;
  min-width: 44px;
  min-height: 44px;
}

@media (max-height: 500px) {
  #${De} {
    max-height: calc(var(--app-h, 100dvh) - 16px);
    overflow-y: auto;
  }
}

@media (prefers-reduced-motion: reduce) {
  #${De} {
    transition: none;
  }
}
`,Tt=null,li=null,Kt=null,fn=!1,Fl=!1;function Ul(){if(typeof document>"u"||(kt(),document.getElementById(zl)))return;let o=document.createElement("style");o.id=zl,o.textContent=kc,document.head.appendChild(o)}function Sc(){if(Ul(),Tt&&Tt.isConnected)return Tt;let o=document.getElementById(De);if(o)return Tt=o,o;let e=document.createElement("div");return e.id=De,e.className="hidden",e.setAttribute("role","tooltip"),e.setAttribute("aria-hidden","true"),document.body.appendChild(e),Tt=e,Fl||(Fl=!0,window.addEventListener("blur",it),window.addEventListener("scroll",t=>{fn&&Tt&&t.target instanceof Node&&Tt.contains(t.target)||it()},!0),document.addEventListener("pointerdown",t=>{if(!fn||!Tt||Tt.classList.contains("hidden"))return;let a=t.target;a&&(Tt.contains(a)||Kt&&Kt.contains(a)||it())},!0),window.addEventListener("keydown",t=>{t.key==="Escape"&&it()},!0)),e}function Tc(o,e="#dfc37d"){let t=o.trim();return/^#[0-9a-fA-F]{3,8}$/.test(t)||/^(rgba?|hsla?)\(\s*[\d.,\s/%+-]+\)$/.test(t)?t:e}function Mc(o,e){return o.isPassive?"Passiva":o.selfCastOnly&&e.maxRange===0?"Pr\xF3prio":e.minRange===e.maxRange?`Alc ${e.minRange}`:`Alc ${e.minRange}\u2013${e.maxRange}`}function Ec(o,e,t){let a=[];o.isUltimate?a.push({text:"\u26A1 0 PA \u2022 100% F\xFAria",cls:"pa"}):o.isPassive?a.push({text:t?"\u25C8 Passiva":"\u25C8 Passiva (0 PA)",cls:"pa"}):a.push({text:`\u25C6 ${e.pa} PA`,cls:"pa"}),a.push({text:Mc(o,e),cls:""});let n=vc[e.aoe??"single"];if(a.push({text:`\u25CE ${n}`,cls:""}),t||(o.requiresLine&&a.push({text:"Linha Reta",cls:""}),o.requiresLoS&&a.push({text:"Linha de Vis\xE3o",cls:""}),o.arcShot&&a.push({text:"Tiro em Arco",cls:""})),e.dmg&&a.push({text:`\u2694 ${e.dmg} Dano`,cls:"dmg"}),e.heal&&a.push({text:`\u271A +${e.heal} Cura`,cls:"heal"}),e.shield&&a.push({text:`\u{1F6E1} +${e.shield} Escudo`,cls:"shield"}),e.kb&&a.push({text:`\u21C4 Empurr\xE3o ${e.kb}`,cls:"kb"}),e.pull&&a.push({text:`\u{1FA9D} Puxa ${e.pull} tile${e.pull>1?"s":""}`,cls:"kb"}),e.summonProp==="barrel-explosive"&&a.push({text:"\u{1F6E2} Planta Barril",cls:"extra"}),e.grantPm&&a.push({text:`\xBB +${e.grantPm} PM`,cls:"extra"}),e.dmg||e.heal){let i=o.statType??(o.arcShot&&o.element==="wind"?"rangedAtk":o.element==="physical"?"atk":"matk"),r=i==="atk"?"\u2694 Escala: ATK (FOR)":i==="rangedAtk"?"\u{1F3F9} Escala: DIST (DES)":i==="adaptive"?"\u2726 Adaptativo (Maior ATK/MATK/DIST)":i==="hybrid"?"\u2726 H\xEDbrido (70% Maior ATK/MATK)":"\u2726 Escala: MATK (INT)";a.push({text:r,cls:"extra"})}return e.appliesVulnerable&&a.push({text:`\u26A0 Vulner\xE1vel (${e.appliesVulnerable}t)`,cls:"extra"}),e.appliesBurn&&a.push({text:`\u{1F525} Queimadura (${e.appliesBurn}t)`,cls:"kb"}),e.cleanseBurn&&a.push({text:"\u2728 Purifica",cls:"heal"}),e.bonusVsFlying&&a.push({text:`\u2726 +${Math.round(e.bonusVsFlying*100)}% vs Voador`,cls:"extra"}),e.transformsTo&&a.push({text:`Forma ${wc[e.transformsTo]}`,cls:"extra"}),e.dmgReductionPct&&a.push({text:`\u{1F6E1} -${e.dmgReductionPct}% Dano`,cls:"shield"}),e.turnStartShield&&a.push({text:`\u{1F6E1} +${e.turnStartShield} Esc/t`,cls:"shield"}),e.collisionBonusPct&&a.push({text:`\u{1F4A5} +${e.collisionBonusPct}% Colis\xE3o`,cls:"kb"}),e.extraElevPct&&a.push({text:`\u26F0 +${e.extraElevPct}% Terreno Alto`,cls:"extra"}),e.extraBackstabPct&&a.push({text:`\u{1F5E1} +${e.extraBackstabPct}% Costas`,cls:"extra"}),e.extraRangeHigh&&a.push({text:`\u{1F3AF} +${e.extraRangeHigh} Alc Alto`,cls:"extra"}),e.auraHeal&&a.push({text:`\u2740 Aura +${e.auraHeal} HP`,cls:"heal"}),e.auraShield&&a.push({text:`\u2740 Aura +${e.auraShield} Esc`,cls:"shield"}),e.auraVsFlyingPct&&a.push({text:`\u2726 +${e.auraVsFlyingPct}% vs Voador`,cls:"extra"}),e.beastBonusDmgPct&&a.push({text:`\u{1F43A} +${e.beastBonusDmgPct}% Bestial`,cls:"extra"}),a}function Cc(o,e){return o.context?o.context:e?.closest("#skillMenu, #bottomRightHud")?"battle":"sheet"}function Pc(o,e,t){let{skill:a,level:n,equipped:i,note:r}=e,s=t==="battle",l=n>=1?Math.min(3,Math.floor(n)):0,d=l>=1?l-1:0,c=a.levels[d],p=Nl[a.element]??Nl.physical;o.classList.toggle("compact",s),o.textContent="",o.style.setProperty("--jst-accent",Tc(a.color));let m=document.createElement("div");m.className="jst-head";let u=document.createElement("div");u.className="jst-icon",u.textContent=a.icon;let h=document.createElement("div");h.className="jst-head-meta";let g=document.createElement("div");g.className="jst-title-row";let f=document.createElement("div");f.className="jst-name",f.textContent=a.name;let b=document.createElement("span");b.className=`jst-lvl ${l===0?"unlearned":""}`,b.textContent=s?`Lv ${Math.max(1,l)}`:l>0?`Lv ${l}/3`:"Lv 0/3",g.append(f,b);let y=document.createElement("div");y.className="jst-badges";let k=document.createElement("span");a.isUltimate?(k.className="jst-pill kind-ult",k.textContent="Arte Suprema"):a.isPassive?(k.className="jst-pill kind-passive",k.textContent="Passiva"):(k.className="jst-pill kind-active",k.textContent="Ativa");let T=document.createElement("span");if(T.className="jst-pill",T.textContent=p.label,T.style.color=p.color,T.style.background=p.bg,T.style.borderColor=p.border,y.append(k,T),!s&&i){let P=document.createElement("span");P.className="jst-pill equipped",P.textContent="\u2713 Equipada",y.appendChild(P)}h.append(g,y);let x=document.createElement("button");x.type="button",x.className="jst-close",x.setAttribute("aria-label","Fechar detalhes"),x.textContent="\xD7",x.addEventListener("click",P=>{P.stopPropagation(),it()}),m.append(u,h,x),o.appendChild(m);let j=document.createElement("div");j.className="jst-specs";for(let P of Ec(a,c,s)){let H=document.createElement("span");H.className=`jst-spec ${P.cls}`.trim(),H.textContent=P.text,j.appendChild(H)}o.appendChild(j);let M=document.createElement("p");if(M.className="jst-desc",M.textContent=a.desc,o.appendChild(M),!s){let P=document.createElement("div");P.className="jst-levels",a.levels.forEach((H,R)=>{let I=R+1,B=document.createElement("div");B.className=`jst-lvl-row ${l===I?"current":""}`;let q=document.createElement("span");q.className="jst-lvl-tag",q.textContent=`Lv ${I}`;let $=document.createElement("span");$.textContent=H.summary,B.append(q,$),P.appendChild(B)}),o.appendChild(P)}if(r){let P=document.createElement("div");P.className="jst-note",P.textContent=r,o.appendChild(P)}}function Ic(o,e){let t=e.getBoundingClientRect(),a=window.innerWidth,n=window.innerHeight,i=8,r=10;o.style.left="0px",o.style.top="0px";let s=o.getBoundingClientRect(),l=s.width,d=s.height,c=t.left+(t.width-l)/2,p=t.top-d-r;if(p<i){let m=t.bottom+r;m+d<=n-i?p=m:t.left-l-r>=i?(c=t.left-l-r,p=t.top+(t.height-d)/2):t.right+r+l<=a-i?(c=t.right+r,p=t.top+(t.height-d)/2):p=m}c=Math.max(i,Math.min(a-l-i,c)),p=Math.max(i,Math.min(n-d-i,p)),o.style.left=`${Math.round(c)}px`,o.style.top=`${Math.round(p)}px`}function Wl(){li!==null&&(window.clearTimeout(li),li=null)}function it(){Wl(),Kt=null,fn=!1,Tt&&(Tt.classList.remove("visible","compact","touch-open"),Tt.classList.add("hidden"),Tt.setAttribute("aria-hidden","true"))}function go(o,e,t){let a=Sc(),n=Cc(e,o);Pc(a,e,n),fn=t,a.classList.toggle("touch-open",t),a.classList.remove("hidden"),a.setAttribute("aria-hidden","false"),Ic(a,o),requestAnimationFrame(()=>{Kt===o&&!a.classList.contains("hidden")&&a.classList.add("visible")})}function Gl(o,e){if(!(e instanceof Element))return!1;let t=e.closest('button, a, input, select, textarea, [role="button"]');return!!(t&&t!==o&&o.contains(t))}function Vl(o){return o.dataset.tooltipTap==="1"?!1:o.matches('button, a, input, select, textarea, [role="button"]')}function di(o,e,t=1e3){Ul();let a=null,n=0,i=0,r=!1,s=!1,l=null,d=()=>{a!==null&&(window.clearTimeout(a),a=null)},c=()=>{if(Qe())return;it(),Kt=o;let b=Math.max(0,t);li=window.setTimeout(()=>{if(li=null,Kt!==o||!o.isConnected)return;let y=e();y&&go(o,y,!1)},b)},p=b=>{if(b.pointerType==="touch"||b.pointerType==="pen"){if(Gl(o,b.target))return;l=b.pointerId,n=b.clientX,i=b.clientY,r=!1,s=!1,Vl(o)&&(d(),a=window.setTimeout(()=>{if(a=null,!o.isConnected||r)return;let y=e();y&&(s=!0,it(),Kt=o,go(o,y,!0))},420));return}g()},m=b=>{l===b.pointerId&&Math.hypot(b.clientX-n,b.clientY-i)>10&&(r=!0,d())},u=b=>{if(l!==b.pointerId)return;let y=r;if(l=null,d(),b.pointerType!=="touch"&&b.pointerType!=="pen"||y||Gl(o,b.target)||Vl(o))return;if(b.preventDefault(),Kt===o&&fn&&Tt&&!Tt.classList.contains("hidden")){it();return}let k=e();k&&(it(),Kt=o,go(o,k,!0))},h=()=>{l=null,d()},g=()=>{d(),!(fn&&Kt===o)&&(Kt===o?it():Wl())},f=b=>{if(s){s=!1,b.preventDefault(),b.stopPropagation();return}(!Qe()||!fn)&&g()};return o.addEventListener("mouseenter",c),o.addEventListener("mouseleave",g),o.addEventListener("pointerdown",p),o.addEventListener("pointermove",m),o.addEventListener("pointerup",u),o.addEventListener("pointercancel",h),o.addEventListener("click",f,!0),()=>{d(),o.removeEventListener("mouseenter",c),o.removeEventListener("mouseleave",g),o.removeEventListener("pointerdown",p),o.removeEventListener("pointermove",m),o.removeEventListener("pointerup",u),o.removeEventListener("pointercancel",h),o.removeEventListener("click",f,!0),Kt===o&&it()}}var jc=[{id:"aggressive",icon:"\u2694",label:"Agressivo \u2014 foco total em dano e finaliza\xE7\xF5es"},{id:"tactical",icon:"\u{1F3AF}",label:"T\xE1tico \u2014 busca altitude, flanqueamento e abismo"},{id:"guardian",icon:"\u{1F6E1}",label:"Guardi\xE3o \u2014 protege aliados e usa escudos"},{id:"support",icon:"\u271A",label:"Suporte \u2014 prioriza cura, buffs e dist\xE2ncia segura"}],Rc={stone:"Calc\xE1rio",grass:"Grama Dourada",sand:"Lajota Antiga",water:"Riacho (2 PM)",bridge:"Ponte (1 PM)",abyss:"Abismo"};function W(o){return document.getElementById(o)}var is=class{constructor(e){S(this,"toastTimer",null);S(this,"lastCardUnitId",null);S(this,"lastCardHp",-1);S(this,"lastTargetUnitId",null);S(this,"lastTargetHp",-1);S(this,"lastTurnRibbonSig","");S(this,"lastSkillMenuSig","");S(this,"lastAutoRoleSig","");S(this,"skillTooltipDisposers",[]);S(this,"ultTooltipData",null);S(this,"cb");this.cb=e,W("openTreeEndBtn").onclick=()=>this.cb.onOpenSquadFromEnd(),W("openMapEndBtn").onclick=()=>this.cb.onOpenWorldMap(),W("restartBtn").onclick=()=>this.cb.onResetStage(),W("nextStageBtn").onclick=()=>this.cb.onNextStage();let t=W("hudMenuBtn"),a=W("hudMenuPopover"),n=W("hudMenuWrap");t.onclick=u=>{u.stopPropagation();let h=a.classList.contains("hidden");a.classList.toggle("hidden",!h),t.classList.toggle("open",h),t.setAttribute("aria-expanded",String(h))},W("menuResetBtn").onclick=()=>{this.closeHudMenu(),this.cb.onResetStage()},W("musicBtn").onclick=()=>this.cb.onToggleMusic(),W("muteBtn").onclick=()=>this.cb.onToggleMute(),W("autoRolesBtn").onclick=()=>{this.closeHudMenu(),this.cb.onToggleRolePanel()},W("helpBtn").onclick=()=>{this.closeHudMenu(),this.cb.onToggleHelp()};let i=document.getElementById("qualityBtn");i&&(i.onclick=()=>this.cb.onToggleQuality?.());let r=document.getElementById("fullscreenBtn");r&&(r.onclick=()=>{this.closeHudMenu(),this.cb.onToggleFullscreen?.()});let s=document.getElementById("centerCamBtn");s&&(s.onclick=()=>this.cb.onCenterCam?.());let l=document.getElementById("zoomInBtn");l&&(l.onclick=()=>this.cb.onZoom?.(.2));let d=document.getElementById("zoomOutBtn");d&&(d.onclick=()=>this.cb.onZoom?.(-.18));let c=document.getElementById("toggleHudBtn");c&&(c.onclick=()=>this.cb.onToggleHudCollapsed?.());let p=document.getElementById("touchConfirmBtn");p&&(p.onclick=()=>this.cb.onConfirmPending?.());let m=document.getElementById("touchCancelBtn");m&&(m.onclick=()=>this.cb.onCancelPending?.()),W("menuMapBtn").onclick=()=>{this.closeHudMenu(),this.cb.onOpenWorldMap()},W("autoBtn").onclick=()=>this.cb.onToggleAuto(),W("autoRoleCloseBtn").onclick=()=>this.cb.onToggleRolePanel(),W("speedBtn").onclick=()=>this.cb.onToggleSpeed(),W("rotLeftBtn").onclick=()=>this.cb.onRotate(-1),W("rotRightBtn").onclick=()=>this.cb.onRotate(1),W("actionBtn").onclick=()=>this.cb.onToggleSkills(),W("ultBtn").onclick=()=>this.cb.onTriggerUltimate(),W("ultConfirmBtn").onclick=()=>this.cb.onConfirmUltimate(),W("ultCancelBtn").onclick=()=>this.cb.onCancelUltimate(),W("returnBtn").onclick=()=>this.cb.onReturnOrPass(),di(W("ultBtn"),()=>this.ultTooltipData,1e3),document.addEventListener("click",u=>{if(!a.classList.contains("hidden")){let h=u.target;n.contains(h)||this.closeHudMenu()}}),window.addEventListener("keydown",u=>{u.key==="Escape"&&!a.classList.contains("hidden")&&(u.preventDefault(),u.stopPropagation(),this.closeHudMenu())},!0)}closeHudMenu(){let e=document.getElementById("hudMenuPopover"),t=document.getElementById("hudMenuBtn");e?.classList.add("hidden"),t?.classList.remove("open"),t?.setAttribute("aria-expanded","false")}updateTitlePointsBadge(e){let t=document.getElementById("endPtsBadge");if(!t)return;let a=Object.values(e.save.heroes).reduce((n,i)=>n+i.skillPoints+(i.statPoints??0),0);a>0?(t.textContent=`${a} pts`,t.classList.remove("hidden")):t.classList.add("hidden")}setDialogueHidden(e){document.body.classList.toggle("dialogue-active",e)}hideTargetHUD(){let e=document.getElementById("targetHud");e&&(e.classList.add("hidden"),e.classList.remove("preview-docked")),this.lastTargetUnitId=null,this.lastTargetHp=-1}showBattleHUD(e){W("topLeftHud").classList.toggle("hidden",!e),W("turnRibbon").classList.toggle("hidden",!e),W("bottomLeftHud").classList.toggle("hidden",!e),W("bottomRightHud").classList.toggle("hidden",!e),e||(this.closeHudMenu(),this.clearSkillMenuTooltips(),this.ultTooltipData=null,this.lastTurnRibbonSig="",this.lastSkillMenuSig="",this.lastAutoRoleSig="",this.lastCardUnitId=null,this.lastCardHp=-1,it(),W("skillMenu").classList.add("hidden"),W("skillMenu").innerHTML="",W("ultConfirmBar").classList.add("hidden"),document.getElementById("touchConfirmBar")?.classList.add("hidden"),document.body.classList.remove("hud-collapsed"),document.getElementById("toggleHudBtn")?.classList.remove("active"),W("autoRolePanel").classList.add("hidden"),this.hideTargetHUD())}renderAutoRolePanel(e,t){let a=W("autoRolePanel");if(!t.started||!t.showRolePanel){a.classList.add("hidden");return}a.classList.remove("hidden");let n=Object.keys(e.save.heroes??{}),i=n.map(s=>{let l=e.getHeroClass(s),d=e.save.heroes[s]?.aiRole??Sa[s]??"tactical";return`${s}:${l.portrait}:${l.shortName}:${d}`}).join("|");if(i===this.lastAutoRoleSig)return;this.lastAutoRoleSig=i;let r=W("autoRoleRows");r.innerHTML="";for(let s of n){let l=e.getHeroClass(s),d=e.save.heroes[s]?.aiRole??Sa[s]??"tactical",c=document.createElement("div");c.className="ar-row",c.innerHTML=`
        <div class="ar-hero">
          <img src="${jt[l.portrait]}" alt="${l.name}" />
          <span>${l.shortName}</span>
        </div>
        <div class="ar-roles"></div>
      `;let p=c.querySelector(".ar-roles");for(let m of jc){let u=document.createElement("button");u.type="button",u.className=`ar-chip ${d===m.id?"active":""}`,u.textContent=m.icon,u.title=m.label,u.onclick=()=>this.cb.onSetHeroAIRole(s,m.id),p.appendChild(u)}r.appendChild(c)}}hideEndModal(){it(),W("endModal").classList.add("hidden")}showEndModal(e,t,a,n=!1){it(),W("ultConfirmBar").classList.add("hidden");let i=e.state.winner==="hero";W("endIcon").textContent=i?"\u{1F3C6}":"\u{1F480}",W("endTitle").textContent=i?"Vit\xF3ria em Juno!":"Derrota no Penhasco",W("endSubtitle").textContent=i?n?`Fase customizada "${e.state.stage.name}" conclu\xEDda!`:t+1<a?`Fase ${t+1} conclu\xEDda! Distribua pontos antes do pr\xF3ximo plat\xF4.`:"Voc\xEA conquistou os c\xE9us de Juno e derrotou a Matriarca!":"Use altitude, pontes, barris explosivos e o abismo a seu favor.",W("statTurns").textContent=String(e.state.turnNumber),W("statFalls").textContent=String(e.state.fallKills),W("statColl").textContent=String(e.state.collisionDamageTotal),W("statBarrels").textContent=String(e.state.barrelExplosions);let r=Bi(e.state),s=W("endRankWrap");if(i){s.classList.remove("hidden");let p=W("endRankMedal");p.textContent=r.rank,p.className=`rank-medal ${r.rank}`,W("endRankLabel").textContent=r.label;let m=W("endRankBadges");m.innerHTML="";for(let u of r.highlights){let h=document.createElement("span");h.className="rank-badge",h.textContent=u,m.appendChild(h)}}else s.classList.add("hidden");let l=W("xpSummaryList");l.innerHTML="";for(let p of e.getBattleXpSummaries()){let m=document.createElement("div");m.className="xp-row",m.innerHTML=`
        <img src="${jt[p.sprite]}" alt="${p.name}" />
        <div class="xp-row-meta">
          <div class="xp-row-name">${p.name} <span>Nvl ${p.newLevel}</span></div>
          <div class="xp-row-gain">+${p.xpGained} XP ${p.levelsGained>0?`<strong class="lvl-pill">\u2191 +${p.levelsGained} pt</strong>`:""}</div>
        </div>
      `,l.appendChild(m)}let d=W("lootSummaryList");if(d.innerHTML="",i){let p=e.getLastBattleLoot();if(p.gold>0||p.equipment.length>0||p.cards.length>0){let u=document.createElement("div");if(u.className="loot-head",u.innerHTML=`
          <span>Esp\xF3lios da Vit\xF3ria</span>
          ${p.gold>0?`<span class="loot-gold-pill">\u{1FA99} +${p.gold} Ouro</span>`:""}
        `,d.appendChild(u),p.equipment.length>0||p.cards.length>0){let h=document.createElement("div");h.className="loot-items";for(let g of p.equipment){let f=wt[g.defId],b=Vt[g.rarity],y=Qt[g.rarity],k=document.createElement("span");k.className="loot-chip",k.style.setProperty("--loot-col",b),k.innerHTML=`<span>${f?`${f.icon} ${f.name}`:g.defId}</span><span class="loot-chip-rarity">(${y})</span>`,h.appendChild(k)}for(let g of p.cards){let f=pt[g],b=document.createElement("span");b.className="loot-chip",b.style.setProperty("--loot-col",f?.accent??"#e9d5ff"),b.innerHTML=`<span>\u{1F0CF} ${f?f.name:g}</span>`,h.appendChild(b)}d.appendChild(h)}d.classList.remove("hidden")}else d.classList.add("hidden")}else d.classList.add("hidden");this.updateTitlePointsBadge(e),W("nextStageBtn").classList.toggle("hidden",!(i&&!n&&t+1<a)),W("endModal").classList.remove("hidden")}toast(e,t=2100){let a=W("combatToast");a.textContent=e,a.classList.remove("hidden"),this.toastTimer!==null&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>a.classList.add("hidden"),t)}update(e,t){if(!t.started)return;W("turnNum").textContent=`${String(e.state.turnNumber).padStart(2,"0")}/${e.state.stage.turnLimit}`;let a=St(e.state.stage.name);W("stageBadge").textContent=e.state.stage.number===99?`\u2605 ${a||e.state.stage.name}`:a||`Fase ${t.stageIndex+1}`,W("autoLabel").textContent=t.autoMode?"Auto":"Manual",W("autoBtn").classList.toggle("auto-on",t.autoMode),this.renderAutoRolePanel(e,t),W("musicIcon").textContent=t.musicMuted?"\u{1F507}":"\u266B";let n=W("musicState");n.textContent=t.musicMuted?"Mutada":"Ligada",n.classList.toggle("muted",t.musicMuted),W("muteIcon").textContent=t.muted?"\u{1F507}":"\u{1F50A}";let i=W("muteState");i.textContent=t.muted?"Mudo":"Ligado",i.classList.toggle("muted",t.muted),W("speedBtn").textContent=t.fastMode?"2\xD7":"1\xD7",W("speedBtn").classList.toggle("speed-on",t.fastMode);let r=document.getElementById("qualityState");if(r){let I=ts();r.textContent=I?"Leve":"Alta",r.classList.toggle("muted",I)}let s=!!e.state.stage.paintedBackdrop,l=W("rotLeftBtn"),d=W("rotRightBtn");l.classList.toggle("hidden",s),d.classList.toggle("hidden",s),l.disabled=s,d.disabled=s,this.updateTileInfo(e,t);let c=W("turnRibbon"),p=e.getTurnRibbon(6),m=p.map((I,B)=>`${I.id}:${I.sprite}:${B===0?1:0}`).join("|");m!==this.lastTurnRibbonSig&&(this.lastTurnRibbonSig=m,c.innerHTML="",p.forEach((I,B)=>{let q=document.createElement("div");q.className=`ct-chip ${I.team} ${B===0?"active":""}`,q.title=`${I.name} (Vel ${I.spd})`,q.innerHTML=`<img src="${jt[I.sprite]}" alt="${I.name}" />`,c.appendChild(q)}));let u=e.getActive();if(!u)return;let h=W("cardPortrait");h.src=jt[u.sprite],h.alt=u.name,W("cardEmblem").style.background=u.emblemBg,W("cardEmblemIcon").textContent=u.emblem;let g=u.classId==="druid"?u.druidForm==="wolf"?" \u2022 \u{1F43A} Lobo":u.druidForm==="bear"?" \u2022 \u{1F43B} Urso":" \u2022 \u{1F33F}":"";W("cardName").textContent=`${u.name}${g}`,W("cardLvl").textContent=`Nvl ${u.lvl}`,W("cardHpText").textContent=`${u.hp}/${u.maxHp}`,W("cardShieldText").textContent=u.statuses.shield>0?`+${u.statuses.shield}`:"",W("cardPmText").textContent=`PM ${u.pm} \u2022 Salto ${u.jump}`;let f=Math.max(0,u.hp/u.maxHp*100);W("cardHpBar").style.width=`${f}%`;let b=W("cardHpGhost");if(this.lastCardUnitId!==u.id)b.style.transition="none",b.style.width=`${f}%`,b.offsetWidth,b.style.transition="";else if(b.style.width=`${f}%`,u.hp<this.lastCardHp){let I=document.querySelector(".unit-card");I&&(I.classList.remove("hud-shake"),I.offsetWidth,I.classList.add("hud-shake"))}this.lastCardUnitId=u.id,this.lastCardHp=u.hp,W("cardShieldBar").style.width=`${Math.min(100,u.statuses.shield/u.maxHp*100)}%`,this.renderStatusRow(W("cardStatusRow"),u);let y=W("cardPaDiamonds");y.innerHTML="";for(let I=0;I<u.maxPa;I++){let B=document.createElement("span");B.className=`pa-gem ${I<u.pa?"on":""}`,y.appendChild(B)}let k=u.team==="hero"&&!t.busy&&!t.autoMode&&!e.state.ended,T=k&&e.canUndoMove()&&t.mode==="move"&&!t.showSkills;W("actionBtn").disabled=!k,W("actionBtn").classList.toggle("active",k&&(t.showSkills||t.mode==="skill"));let x=Math.max(0,Math.min(100,Math.round(e.getFury()))),j=W("ultBtn"),M=e.getActiveUltimate(),P=u.team==="hero"&&!!M;if(j.classList.toggle("hidden",!P),P&&M){let I=k&&x>=100;j.style.setProperty("--fury",`${x}%`),j.classList.toggle("ready",I),j.classList.toggle("enemy-wait",!k&&!I),j.disabled=!1,j.setAttribute("aria-disabled",String(!I)),W("ultPct").textContent=I?"PRONTA!":`${x}%`;let B=e.getSkillDef(M.id);this.ultTooltipData=B?{skill:B,level:M.level,equipped:!0,context:"battle",note:x>=100?"F\xFAria 100% \u2014 clique ou aperte U para abrir o preview da Suprema":`F\xFAria: ${x}/100% (Atalho U)`}:null,j.removeAttribute("title")}else this.ultTooltipData=null,j.classList.remove("ready","enemy-wait");W("returnBtn").disabled=!k,t.mode==="skill"||t.showSkills?(W("returnLabel").textContent="Voltar",W("returnIcon").textContent="\u21A9"):T?(W("returnLabel").textContent="Desfazer",W("returnIcon").textContent="\u21B6"):(W("returnLabel").textContent="Passar",W("returnIcon").textContent="\u23ED");let H=W("skillMenu"),R=!H.classList.contains("hidden");if(k&&t.showSkills){H.classList.remove("hidden");let I=u.skills.map(q=>({sid:q,sk:e.getActiveSkill(q)})),B=`${u.id}|form=${u.druidForm??""}|pa=${u.pa}|sel=${t.selectedSkillId??""}|sk=${I.map(({sid:q,sk:$})=>$?`${$.id}:${$.level}:${$.pa}`:`${q}:-`).join(",")}`;if(B!==this.lastSkillMenuSig){this.lastSkillMenuSig=B,this.clearSkillMenuTooltips(),H.innerHTML="";let q=0;if(I.forEach(({sid:$,sk:z},Z)=>{if(!z)return;q++;let le=this.makeSkillButton(z,u,t.selectedSkillId===$,Z+1),se=e.getSkillDef(z.id);if(se){let X=u.pa<z.pa?`PA insuficiente (${u.pa}/${z.pa} PA)`:void 0,pe=di(le,()=>({skill:se,level:z.level,equipped:!0,context:"battle",note:X}),1e3);this.skillTooltipDisposers.push(pe)}H.appendChild(le)}),q===0){let $=document.createElement("div");$.className="soc-glass",$.style.cssText="padding:8px 14px;border-radius:10px;font-size:12px;",$.textContent="Nenhuma habilidade ativa desbloqueada.",H.appendChild($)}}}else R&&it(),H.classList.add("hidden"),(this.lastSkillMenuSig!==""||this.skillTooltipDisposers.length>0)&&(this.lastSkillMenuSig="",this.clearSkillMenuTooltips(),H.innerHTML="");this.updateTargetHUD(e,t),this.updateUltConfirmBar(e,t),this.updateTouchConfirmBar(e,t)}clearSkillMenuTooltips(){for(let e of this.skillTooltipDisposers)e();this.skillTooltipDisposers=[]}updateTileInfo(e,t){let a=W("tileInfo");if(t.hoverTile){let{x:n,y:i,layerId:r}=t.hoverTile,s=e.getElev(n,i,r);if(s>=0){let l=_s(e.state,n,i,r),d=Rc[e.getTerrain(n,i,r)]??"Pedra",c=e.getProp(n,i,r),p=l?" \u2022 Bloqueado":c==="barrel-explosive"?" \u2022 Barril Explosivo":c==="shrine"?" \u2022 Santu\xE1rio (+12 HP)":c==="crate"?" \u2022 Caixa Destrut\xEDvel":"";a.textContent=`${d} \u2022 Elev ${s}${p}`}else a.textContent="Abismo (Ring-Out!)"}else if(Qe())a.textContent="Toque: prever \u2022 2\xD7: agir \u2022 Segurar: info";else{let n=!!e.getActiveUltimate();a.textContent=n?"A: Skills \u2022 U: Suprema \u2022 Z: Desfazer \u2022 H: Guia":"A: Skills \u2022 Espa\xE7o: Passar \u2022 Z: Desfazer \u2022 H: Guia"}}renderStatusRow(e,t){let a=[];t.statuses.shield>0&&a.push(`<span class="st-pill shd">\u{1F6E1} ${t.statuses.shield}</span>`),t.statuses.burn>0&&a.push(`<span class="st-pill burn">\u{1F525} Queima ${t.statuses.burn}t</span>`),t.statuses.vulnerable>0&&a.push(`<span class="st-pill vuln">\u26A0 Vuln ${t.statuses.vulnerable}t</span>`),t.flying&&a.push('<span class="st-pill fly">\u2726 Voador</span>'),e.innerHTML=a.join("")}makeSkillButton(e,t,a,n){let i=document.createElement("button");i.type="button",i.className=`soc-skill-pill ${a?"active":""}`;let r=t.pa<e.pa;i.disabled=!1,i.setAttribute("aria-disabled",String(r));let s=[];return e.kb&&s.push(`<span class="badge kb">\u21C4 KB${e.kb}</span>`),(e.aoe==="cross"||e.aoe==="cross2"||e.aoe==="global")&&s.push('<span class="badge aoe">AoE</span>'),e.element==="light"&&s.push('<span class="badge light">Luz</span>'),i.innerHTML=`
      <span class="sk-icon">${e.icon}</span>
      <span class="sk-meta">
        <span class="sk-name">${Qe()?"":`[${n}] `}${e.name} <em class="sk-lvl-em">Lv${e.level}</em></span>
        <span class="sk-sub">${e.pa} PA \u2022 Alc ${e.minRange}\u2013${e.maxRange}</span>
      </span>
      <span class="sk-badges">${s.join("")}</span>
    `,i.onclick=()=>{t.pa<e.pa||this.cb.onSelectSkill(e.id)},i}updateTargetHUD(e,t,a=!1){let n=W("targetHud");if(!t.started&&!a){this.hideTargetHUD();return}let i=!t.started&&a,r=null;if(t.hoverTile){let m=e.getUnitAt(t.hoverTile.x,t.hoverTile.y,t.hoverTile.layerId);m&&m.alive&&m.team==="enemy"&&(r=m)}if(!r&&!i&&(r=e.getBoss()),!r){this.hideTargetHUD();return}n.classList.toggle("preview-docked",i),W("targetLvl").textContent=`Nvl ${r.lvl}`,W("targetName").textContent=r.name,W("targetHpText").textContent=`${r.hp}/${r.maxHp} HP`;let s=Math.max(0,r.hp/r.maxHp*100);W("targetHpBar").style.width=`${s}%`;let l=W("targetHpGhost");if(this.lastTargetUnitId!==r.id)l.style.transition="none",l.style.width=`${s}%`,l.offsetWidth,l.style.transition="";else if(l.style.width=`${s}%`,r.hp<this.lastTargetHp){let m=n.querySelector(".target-inner");m&&(m.classList.remove("hud-shake"),m.offsetWidth,m.classList.add("hud-shake"))}this.lastTargetUnitId=r.id,this.lastTargetHp=r.hp,this.renderStatusRow(W("targetStatusRow"),r),W("targetType").textContent=`${r.role} \u2022 Salto ${r.jump}`,W("targetPortrait").src=jt[r.sprite];let d="",c=e.getActive(),p=t.pendingTargetTile??t.hoverTile;if(c&&c.team==="hero"&&t.mode==="skill"&&t.selectedSkillId&&p){let m=e.preview(t.selectedSkillId,p);if(m&&m.valid){let u=m.knockbacks.find(f=>f.targetId===r.id&&f.outcome==="ringout"),h=m.triggersBarrel,g=m.chainBarrelTiles?.length??0;if(u)d="\u{1F480} QUEDA NO ABISMO!";else if(h)d=g>1?`\u{1F525} CADEIA x${g} + ~${m.dmg??0}`:`\u{1F525} EXPLOS\xC3O + ~${m.dmg??0}`;else if(m.dmg){let f=[];m.facingTag==="backstab"?f.push("COSTAS!"):m.facingTag==="flank"&&f.push("FLANCO"),m.elevModPct>0&&f.push(`ALT+${m.elevModPct}%`),m.lightBonus&&f.push("LUZ\u2605"),d=`Prev: -${m.dmg}${f.length?" \u2022 "+f.join(" "):""}`}}}W("targetPreview").textContent=d,n.classList.remove("hidden")}updateUltConfirmBar(e,t){let a=W("ultConfirmBar"),n=e.getActive(),i=!!(n&&n.team==="hero"&&!t.busy&&!t.autoMode&&!e.state.ended),r=i&&t.mode==="skill"&&t.selectedSkillId?e.getActiveSkill(t.selectedSkillId):null;if(!i||!n||!r?.isUltimate){a.classList.add("hidden");return}let s=W("ultConfirmText"),l=W("ultConfirmStats"),d=W("ultConfirmBtn"),c=W("ultCancelBtn");if(!t.pendingTargetTile){s.textContent=`${r.icon} ${r.name} \u2014 Selecionar Alvo`,l.innerHTML='<span class="ucb-chip warn">\u2600 Escolha o tile alvo no mapa para visualizar o alcance/dano da Suprema</span>',d.classList.add("hidden"),c.textContent="\u2715 Cancelar (Esc)",a.classList.remove("hidden");return}let p=e.preview(r.id,t.pendingTargetTile),m=p?.affectedTiles??[t.pendingTargetTile],u=new Set,h=new Set;for(let j of m){let M=e.getUnitAt(j.x,j.y,j.layerId);!M||!M.alive||(M.team==="enemy"?u.add(M.id):M.team==="hero"&&h.add(M.id))}let g=r.kind==="heal"||r.kind==="buff";if(!g&&p?.chainHitTargets)for(let j of p.chainHitTargets){let M=e.state.units.find(P=>P.id===j.unitId&&P.alive);M&&M.team==="enemy"&&u.add(M.id)}let f=p?p.knockbacks.filter(j=>j.outcome==="ringout").length:0,b=!!(p&&(p.triggersBarrel||p.knockbacks.some(j=>j.outcome==="barrel-boom"))),y=0;if(g&&r.kb){let j=va(n,r),M={x:n.x,y:n.y,layerId:n.layerId};for(let P of e.state.units)if(!(!P.alive||P.team!=="enemy")&&et(n.x,n.y,P.x,P.y)<=2){y++;let H=Gt(e.state,M,P,j,n);H.outcome==="ringout"&&f++,H.outcome==="barrel-boom"&&(b=!0)}}let k=g?y:u.size,T=g||(r.shield||r.heal)?h.size:0;s.textContent=`${r.icon} ${r.name}`;let x=[];if(k>0&&x.push(`<span class="ucb-chip enemy">\u2694 ${k} inimigo${k>1?"s":""}</span>`),T>0){let j=r.heal&&r.shield?"\u{1F49A}\u{1F6E1}":r.shield?"\u{1F6E1}":"\u{1F49A}",M=r.heal?"curado":"escudado";x.push(`<span class="ucb-chip ally">${j} ${T} aliado${T>1?"s":""} ${M}${T>1?"s":""}</span>`)}f>0&&x.push(`<span class="ucb-chip warn">\u{1F480} RING-OUT!${f>1?` \xD7${f}`:""}</span>`),b&&x.push('<span class="ucb-chip warn">\u{1F525} EXPLOS\xC3O!</span>'),x.length===0&&x.push(`<span class="ucb-chip">\xC1rea: ${m.length} tiles (0 alvos no alcance)</span>`),l.innerHTML=x.join(""),d.classList.remove("hidden"),c.textContent="\u2715 Cancelar",a.classList.remove("hidden")}updateTouchConfirmBar(e,t){let a=document.getElementById("touchConfirmBar");if(!a)return;let n=e.getActive();if(!!!(n&&n.team==="hero"&&!t.busy&&!t.autoMode&&!e.state.ended)||!n||!t.pendingTargetTile){a.classList.add("hidden");return}let r=document.getElementById("touchConfirmLabel"),s=document.getElementById("touchConfirmBtn");if(t.mode==="skill"&&t.selectedSkillId){let l=e.getActiveSkill(t.selectedSkillId);if(!l||l.isUltimate){a.classList.add("hidden");return}let d=e.preview(l.id,t.pendingTargetTile),c="";d?.valid&&(d.knockbacks.some(p=>p.outcome==="ringout")?c=" \u2022 \u{1F480} QUEDA!":d.triggersBarrel?c=" \u2022 \u{1F525} BARRIL!":d.dmg?c=` \u2022 -${d.dmg} HP`:d.heal&&(c=` \u2022 +${d.heal} HP`)),r&&(r.textContent=`${l.icon} ${l.name}${c}`),s&&(s.textContent="\u2713 Usar"),a.classList.remove("hidden");return}if(t.mode==="move"){let{x:l,y:d}=t.pendingTargetTile;r&&(r.textContent=`Mover para (${l}, ${d})`),s&&(s.textContent="\u2713 Mover"),a.classList.remove("hidden");return}a.classList.add("hidden")}};var Kl="juno-title-screen-css",gn="titleScreenOverlay",Bc=[{left:"12%",top:"76%",size:4,delay:"0s",dur:"7.5s",dx:"18px"},{left:"22%",top:"84%",size:3,delay:"1.2s",dur:"8.8s",dx:"-14px"},{left:"31%",top:"70%",size:5,delay:"2.6s",dur:"7.2s",dx:"22px"},{left:"39%",top:"88%",size:3,delay:"0.7s",dur:"9.4s",dx:"-10px"},{left:"46%",top:"78%",size:4,delay:"3.1s",dur:"8.1s",dx:"16px"},{left:"54%",top:"82%",size:3,delay:"1.8s",dur:"7.9s",dx:"-18px"},{left:"61%",top:"73%",size:5,delay:"0.4s",dur:"8.5s",dx:"14px"},{left:"68%",top:"86%",size:4,delay:"2.9s",dur:"9.1s",dx:"-20px"},{left:"77%",top:"74%",size:3,delay:"1.5s",dur:"7.6s",dx:"12px"},{left:"85%",top:"82%",size:4,delay:"3.7s",dur:"8.4s",dx:"-16px"},{left:"18%",top:"52%",size:3,delay:"4.1s",dur:"9.6s",dx:"14px"},{left:"73%",top:"54%",size:3,delay:"2.2s",dur:"8.9s",dx:"-12px"}],Ac=`
/* \u2500\u2500 Cr\xF4nicas de Juno: Title Screen (Tactics Ogre Reborn inspired) \u2500\u2500\u2500\u2500\u2500 */
#${gn} {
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
#${gn}.hidden {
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
html.is-short #${gn} {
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
  #${gn} {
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
  #${gn} {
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
`,ss=class{constructor(e){S(this,"cb");S(this,"overlay");S(this,"visible",!1);S(this,"hasSave",!1);S(this,"audioOpts",{muted:!1,musicMuted:!1,fastMode:!1});S(this,"focusedIdx",0);S(this,"confirmOpen",!1);S(this,"adminOpen",!1);S(this,"menuButtons",new Map);S(this,"confirmBox");S(this,"cancelConfirmBtn");S(this,"doConfirmBtn");S(this,"adminBtn");S(this,"adminDrop");S(this,"importInput");S(this,"optionsDialog");S(this,"optMusicBtn");S(this,"optSfxBtn");S(this,"optSpeedBtn");S(this,"creditsDialog");S(this,"orderedActions",["continue","newgame","options","credits"]);S(this,"keyBound",!1);S(this,"onWindowKeyDown",e=>{if(this.visible&&!document.querySelector(".jc-help-backdrop")){if(this.adminOpen&&e.key==="Escape"){e.preventDefault(),e.stopPropagation(),this.setAdminOpen(!1),this.adminBtn.focus();return}if(!(this.optionsDialog.open||this.creditsDialog.open)){if(this.confirmOpen){e.key==="Escape"&&(e.preventDefault(),e.stopPropagation(),this.closeNewGameConfirm());return}if(e.key==="ArrowDown"||e.key==="ArrowUp"||e.key==="Home"||e.key==="End"){e.preventDefault(),e.stopPropagation();let t=this.getEnabledActions();if(t.length===0)return;let a=this.orderedActions[this.focusedIdx],n=t.indexOf(a);n===-1||e.key==="Home"?n=0:e.key==="End"?n=t.length-1:e.key==="ArrowDown"?n=(n+1)%t.length:n=(n-1+t.length)%t.length;let i=t[n];this.setFocusedAction(i,!0);return}if(e.key==="Enter"||e.key===" "){let t=e.target;if(t&&(!this.overlay.contains(t)||t.closest(".jts-admin-wrap")||t.closest(".jts-confirm-box")))return;e.preventDefault(),e.stopPropagation();let a=this.orderedActions[this.focusedIdx];this.activateAction(a)}}}});S(this,"onDocumentClick",e=>{if(!this.visible||!this.adminOpen)return;let t=e.target;t&&!this.adminDrop.contains(t)&&!this.adminBtn.contains(t)&&this.setAdminOpen(!1)});this.cb=e,this.ensureStyles(),this.overlay=this.buildOverlay(),document.body.appendChild(this.overlay)}ensureStyles(){if(kt(),document.getElementById(Kl))return;let e=document.createElement("style");e.id=Kl,e.textContent=Ac,document.head.appendChild(e)}buildOverlay(){let e=document.getElementById(gn);e&&e.remove();let t=document.createElement("div");t.id=gn,t.className="hidden";let a=document.createElement("div");a.className="jts-bg";let n=document.createElement("div");n.className="jts-vignette";let i=document.createElement("div");i.className="jts-particles",i.setAttribute("aria-hidden","true");for(let q of Bc){let $=document.createElement("span");$.className="jts-mote",$.style.left=q.left,$.style.top=q.top,$.style.width=`${q.size}px`,$.style.height=`${q.size}px`,$.style.setProperty("--jts-delay",q.delay),$.style.setProperty("--jts-dur",q.dur),$.style.setProperty("--jts-dx",q.dx),i.appendChild($)}let r=document.createElement("div");r.className="jts-admin-wrap",this.adminBtn=document.createElement("button"),this.adminBtn.type="button",this.adminBtn.className="jts-admin-btn",this.adminBtn.setAttribute("aria-haspopup","menu"),this.adminBtn.setAttribute("aria-expanded","false"),this.adminBtn.title="Ferramentas de Administra\xE7\xE3o e Editor",this.adminBtn.innerHTML="<span>\u2699</span><span>Admin</span>",this.adminBtn.addEventListener("click",q=>{q.stopPropagation(),this.setAdminOpen(!this.adminOpen)}),this.adminDrop=document.createElement("div"),this.adminDrop.className="jts-admin-drop hidden",this.adminDrop.setAttribute("role","menu");let s=document.createElement("div");s.className="jts-admin-meta",s.textContent="Ferramentas";let l=document.createElement(this.cb.onOpenEditor?"button":"a");l instanceof HTMLAnchorElement?l.href="./editor.html":(l.type="button",l.addEventListener("click",()=>{this.setAdminOpen(!1),this.cb.onOpenEditor?.()})),l.className="jts-admin-item",l.setAttribute("role","menuitem"),l.innerHTML="<span>\u{1F6E0}</span><span>Editor de Fases</span>";let d=document.createElement("button");d.type="button",d.className="jts-admin-item",d.setAttribute("role","menuitem"),d.innerHTML="<span>\u25C8</span><span>Fluxograma &amp; Mapa</span>",d.addEventListener("click",()=>{this.setAdminOpen(!1),this.cb.onOpenCampaignFlow?.()});let c=document.createElement("button");c.type="button",c.className="jts-admin-item",c.setAttribute("role","menuitem"),c.innerHTML="<span>\u{1F4C2}</span><span>Importar Fase (JSON)</span>",this.importInput=document.createElement("input"),this.importInput.type="file",this.importInput.accept=".json,application/json",this.importInput.className="hidden",this.importInput.style.display="none",c.addEventListener("click",()=>{this.setAdminOpen(!1),this.importInput.value="",this.importInput.click()}),this.importInput.addEventListener("change",()=>{let q=this.importInput.files?.[0];q&&this.cb.onImportStageJson(q)});let p=document.createElement("div");p.className="jts-admin-sep";let m=document.createElement("button");m.type="button",m.className="jts-admin-item danger",m.setAttribute("role","menuitem"),m.innerHTML="<span>\u{1F5D1}</span><span>Limpar Fases Custom</span>",m.addEventListener("click",()=>{this.setAdminOpen(!1),this.cb.onClearCustomStages()}),this.adminDrop.append(s,l,d,c,this.importInput,p,m),r.append(this.adminBtn,this.adminDrop);let u=document.createElement("main");u.className="jts-center";let h=document.createElement("div");h.className="jts-logo-block";let g=document.createElement("h1");g.className="jts-title font-title",g.textContent="CR\xD4NICAS DE JUNO";let f=document.createElement("div");f.className="jts-ornament",f.setAttribute("aria-hidden","true"),f.append(document.createElement("span"),document.createElement("i"),document.createElement("span"));let b=document.createElement("p");b.className="jts-subtitle font-title",b.textContent="Arquip\xE9lago dos Ventos",h.append(g,f,b);let y=document.createElement("nav");y.className="jts-menu-nav",y.setAttribute("aria-label","Menu Principal");let k=document.createElement("div");k.className="jts-menu-list";let T=[{id:"continue",label:"Continuar"},{id:"newgame",label:"Novo Jogo"},{id:"options",label:"Op\xE7\xF5es"},{id:"credits",label:"Cr\xE9ditos"}];for(let q of T){let $=document.createElement("button");$.type="button",$.className="jts-menu-btn",$.dataset.action=q.id;let z=document.createElement("span");z.className="jts-menu-inner";let Z=document.createElement("span");Z.className="jts-cursor",Z.setAttribute("aria-hidden","true"),Z.textContent="\u25C8";let le=document.createElement("span");le.className="jts-menu-label",le.textContent=q.label,z.append(Z,le),$.appendChild(z),$.addEventListener("mouseenter",()=>{this.isActionDisabled(q.id)||this.setFocusedAction(q.id,!1)}),$.addEventListener("focus",()=>{this.isActionDisabled(q.id)||this.setFocusedAction(q.id,!1)}),$.addEventListener("click",()=>{this.isActionDisabled(q.id)||(this.setFocusedAction(q.id,!1),this.activateAction(q.id))}),this.menuButtons.set(q.id,$),k.appendChild($)}this.confirmBox=document.createElement("div"),this.confirmBox.className="jts-confirm-box hidden",this.confirmBox.setAttribute("role","region"),this.confirmBox.setAttribute("aria-label","Confirmar Novo Jogo");let x=document.createElement("p");x.className="jts-confirm-msg",x.textContent="H\xE1 um progresso salvo. Iniciar um Novo Jogo apagar\xE1 a campanha atual. Deseja continuar?";let j=document.createElement("div");j.className="jts-confirm-actions",this.cancelConfirmBtn=document.createElement("button"),this.cancelConfirmBtn.type="button",this.cancelConfirmBtn.className="jts-inline-btn",this.cancelConfirmBtn.textContent="Cancelar",this.cancelConfirmBtn.addEventListener("click",()=>this.closeNewGameConfirm()),this.doConfirmBtn=document.createElement("button"),this.doConfirmBtn.type="button",this.doConfirmBtn.className="jts-inline-btn danger",this.doConfirmBtn.textContent="Confirmar Novo Jogo",this.doConfirmBtn.addEventListener("click",()=>{this.closeNewGameConfirm(),this.cb.onNewGame()}),j.append(this.cancelConfirmBtn,this.doConfirmBtn),this.confirmBox.append(x,j);let M=document.createElement("button");M.id="installAppBtn",M.type="button",M.className="hidden",M.hidden=!0,M.textContent="\u{1F4F2} Instalar App";let P=document.createElement("div");P.className="jts-orient-hint",P.setAttribute("role","note"),P.textContent="\u21BB Melhor jogado com o celular deitado";let H=document.createElement("div");H.className="jts-kbd-tip",H.textContent="\u2191 \u2193 Navegar \u2022 Enter Confirmar",y.append(k,this.confirmBox,M,P,H),u.append(h,y);let R=document.createElement("button");R.type="button",R.className="jts-fs-btn",R.setAttribute("aria-label","Entrar em tela cheia"),R.textContent="\u26F6 Tela cheia",R.addEventListener("click",()=>{_n()});let I=document.createElement("div");I.className="jts-footer-ver",I.textContent="Cr\xF4nicas de Juno \u2022 Edi\xE7\xE3o HD-2D";let B=document.createElement("div");return B.className="jts-version-badge",B.setAttribute("aria-label",`Vers\xE3o ${co}`),B.textContent=co,this.optionsDialog=this.buildOptionsDialog(),this.creditsDialog=this.buildCreditsDialog(),t.append(a,n,i,R,r,u,B,I,this.optionsDialog,this.creditsDialog),t}buildOptionsDialog(){let e=document.createElement("dialog");e.className="jts-dialog",e.setAttribute("aria-labelledby","jtsOptionsTitle");let t=document.createElement("div");t.className="jts-dlg-body juno-scroll";let a=document.createElement("div");a.className="jts-dlg-head";let n=document.createElement("h1");n.id="jtsOptionsTitle",n.className="jts-dlg-title",n.textContent="Op\xE7\xF5es";let i=document.createElement("button");i.type="button",i.className="jts-dlg-close",i.setAttribute("aria-label","Fechar op\xE7\xF5es"),i.textContent="\xD7",i.addEventListener("click",()=>e.close()),a.append(n,i);let r=document.createElement("div");r.className="jts-opt-list";let s=document.createElement("div");s.className="jts-opt-row";let l=document.createElement("div");l.className="jts-opt-info",l.innerHTML="<strong>\u266B M\xFAsica Ambiente</strong><span>Trilha atmosf\xE9rica sintetizada de Juno</span>",this.optMusicBtn=document.createElement("button"),this.optMusicBtn.type="button",this.optMusicBtn.className="jts-dlg-btn",this.optMusicBtn.addEventListener("click",()=>this.cb.onToggleMusic()),s.append(l,this.optMusicBtn);let d=document.createElement("div");d.className="jts-opt-row";let c=document.createElement("div");c.className="jts-opt-info",c.innerHTML="<strong>\u{1F50A} Efeitos Sonoros (SFX)</strong><span>Golpes, eleva\xE7\xE3o, passos e UI t\xE1tica</span>",this.optSfxBtn=document.createElement("button"),this.optSfxBtn.type="button",this.optSfxBtn.className="jts-dlg-btn",this.optSfxBtn.addEventListener("click",()=>this.cb.onToggleMute()),d.append(c,this.optSfxBtn);let p=document.createElement("div");p.className="jts-opt-row";let m=document.createElement("div");m.className="jts-opt-info",m.innerHTML="<strong>\u26A1 Velocidade de Batalha</strong><span>Ritmo das anima\xE7\xF5es e turnos da IA</span>",this.optSpeedBtn=document.createElement("button"),this.optSpeedBtn.type="button",this.optSpeedBtn.className="jts-dlg-btn",this.optSpeedBtn.addEventListener("click",()=>this.cb.onToggleSpeed()),p.append(m,this.optSpeedBtn);let u=document.createElement("div");u.className="jts-opt-row";let h=document.createElement("div");h.className="jts-opt-info",h.innerHTML="<strong>? Guia T\xE1tico & Atalhos</strong><span>Eleva\xE7\xE3o, Ring-Out, F\xFAria e teclas de batalha</span>";let g=document.createElement("button");g.type="button",g.className="jts-dlg-btn",g.textContent="Abrir Guia",g.addEventListener("click",()=>{e.close(),this.cb.onOpenGuide()}),u.append(h,g),r.append(s,d,p,u);let f=document.createElement("div");f.className="jts-dlg-foot";let b=document.createElement("button");return b.type="button",b.className="jts-dlg-btn primary",b.textContent="Fechar",b.addEventListener("click",()=>e.close()),f.appendChild(b),t.append(a,r,f),e.appendChild(t),hn(e),e}buildCreditsDialog(){let e=document.createElement("dialog");e.className="jts-dialog",e.setAttribute("aria-labelledby","jtsCreditsTitle");let t=document.createElement("div");t.className="jts-dlg-body juno-scroll";let a=document.createElement("div");a.className="jts-dlg-head";let n=document.createElement("h1");n.id="jtsCreditsTitle",n.className="jts-dlg-title",n.textContent="Cr\xE9ditos & Refer\xEAncias";let i=document.createElement("button");i.type="button",i.className="jts-dlg-close",i.setAttribute("aria-label","Fechar cr\xE9ditos"),i.textContent="\xD7",i.addEventListener("click",()=>e.close()),a.append(n,i);let r=document.createElement("div");r.className="jts-credits-block",r.innerHTML=`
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
    `;let s=document.createElement("div");s.className="jts-dlg-foot";let l=document.createElement("button");return l.type="button",l.className="jts-dlg-btn primary",l.textContent="Fechar",l.addEventListener("click",()=>e.close()),s.appendChild(l),t.append(a,r,s),e.appendChild(t),hn(e),e}setAdminOpen(e){this.adminOpen=e,this.adminDrop.classList.toggle("hidden",!e),this.adminBtn.classList.toggle("open",e),this.adminBtn.setAttribute("aria-expanded",String(e))}isActionDisabled(e){return e==="continue"&&!this.hasSave}getEnabledActions(){return this.orderedActions.filter(e=>!this.isActionDisabled(e))}setFocusedAction(e,t){let a=this.orderedActions.indexOf(e);a<0||(this.focusedIdx=a,this.orderedActions.forEach(n=>{let i=this.menuButtons.get(n);i&&i.classList.toggle("focused",n===e)}),t&&this.menuButtons.get(e)?.focus({preventScroll:!0}))}openNewGameConfirm(){this.confirmOpen=!0,this.confirmBox.classList.remove("hidden"),this.cancelConfirmBtn.focus({preventScroll:!0})}closeNewGameConfirm(){this.confirmOpen=!1,this.confirmBox.classList.add("hidden"),this.menuButtons.get("newgame")?.focus({preventScroll:!0})}activateAction(e){if(!this.isActionDisabled(e))switch(e){case"continue":this.cb.onContinue();break;case"newgame":this.hasSave?this.openNewGameConfirm():this.cb.onNewGame();break;case"options":this.syncOptionsButtons(),this.optionsDialog.open||this.optionsDialog.showModal();break;case"credits":this.creditsDialog.open||this.creditsDialog.showModal();break}}syncOptionsButtons(){let e=!this.audioOpts.musicMuted,t=!this.audioOpts.muted,a=this.audioOpts.fastMode;this.optMusicBtn.textContent=e?"\u266B Ligada":"\u{1F507} Desligada",this.optMusicBtn.classList.toggle("on",e),this.optMusicBtn.setAttribute("aria-pressed",String(e)),this.optSfxBtn.textContent=t?"\u{1F50A} Ligado":"\u{1F507} Mudo",this.optSfxBtn.classList.toggle("on",t),this.optSfxBtn.setAttribute("aria-pressed",String(t)),this.optSpeedBtn.textContent=a?"2\xD7 R\xE1pido":"1\xD7 Normal",this.optSpeedBtn.classList.toggle("on",a),this.optSpeedBtn.setAttribute("aria-pressed",String(a))}bindListeners(e){e&&!this.keyBound?(window.addEventListener("keydown",this.onWindowKeyDown,!0),document.addEventListener("click",this.onDocumentClick),this.keyBound=!0):!e&&this.keyBound&&(window.removeEventListener("keydown",this.onWindowKeyDown,!0),document.removeEventListener("click",this.onDocumentClick),this.keyBound=!1)}show(e){this.hasSave=e.hasSave,this.audioOpts={muted:e.muted,musicMuted:e.musicMuted,fastMode:e.fastMode};let t=this.menuButtons.get("continue");t&&(t.setAttribute("aria-disabled",String(!this.hasSave)),t.removeAttribute("title")),this.confirmOpen=!1,this.confirmBox.classList.add("hidden"),this.setAdminOpen(!1),this.syncOptionsButtons(),this.visible=!0,this.overlay.classList.remove("hidden"),this.bindListeners(!0);let a=this.hasSave?"continue":"newgame";this.setFocusedAction(a,!1),requestAnimationFrame(()=>{this.visible&&this.menuButtons.get(a)?.focus({preventScroll:!0})})}hide(){this.visible=!1,this.confirmOpen=!1,this.confirmBox.classList.add("hidden"),this.setAdminOpen(!1),this.optionsDialog.open&&this.optionsDialog.close(),this.creditsDialog.open&&this.creditsDialog.close(),this.overlay.classList.add("hidden"),this.bindListeners(!1)}updateOptionsState(e){this.audioOpts={muted:e.muted,musicMuted:e.musicMuted,fastMode:e.fastMode},this.syncOptionsButtons()}isVisible(){return this.visible}};var Xl="juno-world-map-css",On="worldMapHub",Lc={"cliff-of-harpies":"./assets/bg/stage1-penhasco-clean.jpg","broken-wind-bridge":"./assets/bg/stage2-ponte-clean.jpg","shattered-sky-altar":"./assets/bg/stage3-altar-clean.jpg"},Hc={weapon1h:"Arma 1M",weapon2h:"Arma 2M",shield:"Escudo",armor:"Armadura"};function Yl(o){let e=[];return o.maxHp&&e.push(`+${o.maxHp} HP`),o.atk&&e.push(`+${o.atk} ATK`),o.matk&&e.push(`+${o.matk} MATK`),o.rangedAtk&&e.push(`+${o.rangedAtk} DIST`),o.def&&e.push(`+${o.def} DEF`),o.mdef&&e.push(`+${o.mdef} DEFM`),o.spd&&e.push(`+${o.spd} Vel`),o.jump&&e.push(`+${o.jump} Salto`),o.maxPm&&e.push(`+${o.maxPm} PM`),o.critPct&&e.push(`+${o.critPct}% Cr\xEDt`),o.evasionPct&&e.push(`+${o.evasionPct}% Esq`),o.collisionBonusPct&&e.push(`+${o.collisionBonusPct}% Colis\xE3o`),o.vsFlyingBonusPct&&e.push(`+${o.vsFlyingBonusPct}% vs Voador`),o.elemDmgPct&&e.push(`+${o.elemDmgPct}% Elem`),o.healBonusPct&&e.push(`+${o.healBonusPct}% Cura`),o.furyGainPct&&e.push(`+${o.furyGainPct}% F\xFAria`),o.startShield&&e.push(`+${o.startShield} Escudo inicial`),o.regenPerTurn&&e.push(`+${o.regenPerTurn} Regen/t`),o.kbBonus&&e.push(`+${o.kbBonus} KB`),o.backstabBonusPct&&e.push(`+${o.backstabBonusPct}% Costas`),o.highGroundBonusPct&&e.push(`+${o.highGroundBonusPct}% Terreno Alto`),o.collisionDmgRedPct&&e.push(`-${o.collisionDmgRedPct}% Colis\xE3o receb.`),o.turn1BonusPm&&e.push(`+${o.turn1BonusPm} PM Turno 1`),e}var $c=`
/* \u2500\u2500 Cr\xF4nicas de Juno: World Map Hub \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
#${On} {
  position: fixed;
  inset: 0;
  z-index: 46;
  overflow: hidden;
  font-family: var(--juno-font-sans, "Segoe UI", "Inter", system-ui, -apple-system, sans-serif);
  color: var(--juno-text, #f8f5ec);
  background: #131c2e;
  pointer-events: auto;
}
#${On}.hidden {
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
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding-left: 4px;
  border-left: 1px solid rgba(223, 195, 125, 0.22);
}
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
html.is-short #${On} {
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
  #${On} { height: var(--app-h, 100dvh); }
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
`,os=class{constructor(e){S(this,"hub");S(this,"stageLayer");S(this,"cb");S(this,"selectedIdx",0);S(this,"visible",!1);S(this,"lastStages",[]);S(this,"lastEngine",null);S(this,"lastCustomFlags",[]);S(this,"lastGraph");S(this,"optionsState",{muted:!1,musicMuted:!1,fastMode:!1});S(this,"warnTimer",null);S(this,"bagDialog",null);S(this,"customDialog",null);S(this,"optionsDialog",null);S(this,"mapZoom",1);S(this,"mapPanX",0);S(this,"mapPanY",0);this.cb=e,this.ensureStyles();let t=document.getElementById(On);t&&t.remove();let a=document.createElement("div");a.id=On;let n=document.createElement("div");n.className="wmh-stage-layer",a.appendChild(n);let i=document.getElementById("worldMapLayer");i?(i.innerHTML="",i.appendChild(a)):(a.classList.add("hidden"),document.body.appendChild(a)),this.hub=a,this.stageLayer=n}ensureStyles(){if(kt(),document.getElementById(Xl))return;let e=document.createElement("style");e.id=Xl,e.textContent=$c,document.head.appendChild(e)}hasHiddenAncestor(){let e=this.hub.parentElement;for(;e&&e!==document.body;){if(e.classList.contains("hidden"))return!0;e=e.parentElement}return!1}show(){this.visible=!0,this.hub.parentElement!==document.body&&document.body.appendChild(this.hub),this.hub.classList.remove("hidden"),this.lastEngine&&this.lastStages.length>0&&this.render(this.lastStages,this.selectedIdx,this.lastEngine,this.lastCustomFlags,this.lastGraph)}hide(){this.visible=!1,this.mapZoom=1,this.mapPanX=0,this.mapPanY=0,this.closeAllDialogs(),this.hub.classList.add("hidden")}isVisible(){return this.visible&&!this.hub.classList.contains("hidden")&&!this.hasHiddenAncestor()}setOptionsState(e){this.optionsState={...e},this.syncOptionsDialogButtons()}closeAllDialogs(){this.bagDialog?.open&&this.bagDialog.close(),this.customDialog?.open&&this.customDialog.close(),this.optionsDialog?.open&&this.optionsDialog.close()}showLockWarning(e="\u{1F512} Conclua a fase anterior para liberar"){let t=this.stageLayer.querySelector(".wmh-warn-banner");t&&(t.textContent=e,t.classList.add("visible"),this.warnTimer!==null&&window.clearTimeout(this.warnTimer),this.warnTimer=window.setTimeout(()=>{t.classList.remove("visible")},2400))}getCustomStages(){return this.lastStages.map((e,t)=>({st:e,idx:t,isCustom:!!this.lastCustomFlags[t]})).filter(e=>e.isCustom)}openBagModal(){this.lastEngine&&(this.bagDialog||(this.bagDialog=document.createElement("dialog"),this.bagDialog.className="wmh-dialog",this.bagDialog.setAttribute("aria-labelledby","wmhBagTitle"),hn(this.bagDialog),this.hub.appendChild(this.bagDialog)),this.populateBagDialog(this.bagDialog,this.lastEngine),this.bagDialog.open||this.bagDialog.showModal())}openCustomModal(){this.customDialog||(this.customDialog=document.createElement("dialog"),this.customDialog.className="wmh-dialog narrow",this.customDialog.setAttribute("aria-labelledby","wmhCustomTitle"),hn(this.customDialog),this.hub.appendChild(this.customDialog)),this.populateCustomDialog(this.customDialog,this.getCustomStages()),this.customDialog.open||this.customDialog.showModal()}openOptionsModal(){this.optionsDialog||(this.optionsDialog=this.buildOptionsDialog(),this.hub.appendChild(this.optionsDialog)),this.syncOptionsDialogButtons(),this.optionsDialog.open||this.optionsDialog.showModal()}render(e,t,a,n,i){this.lastStages=e,this.lastEngine=a,this.lastCustomFlags=n,this.lastGraph=i??a.campaignGraph??this.lastGraph,this.selectedIdx=Math.max(0,Math.min(e.length-1,t));let r=a.save,s=e[this.selectedIdx];if(!s)return;let l=St(s.name),d=this.lastGraph??Wt(e),c=nl(d,e),m=new Map(c.map(O=>[O.stage.id,O])).get(s.id),u=!!n[this.selectedIdx]&&!m,h=u||a.isStageUnlocked(s.id),g=r.completedStages.includes(s.id),f=r.bestRanks?.[s.id],b=s.spawns.filter(O=>O.team==="enemy").length,y=s.spawns.find(O=>O.isBoss)??s.spawns.find(O=>O.team==="enemy"),k=Object.keys(r.heroes),T=k.length>0?Math.round(k.reduce((O,ie)=>O+(r.heroes[ie]?.level??1),0)/k.length):1,x=k.some(O=>{let ie=r.heroes[O];return ie?(ie.statPoints??0)>0||(ie.skillPoints??0)>0||a.canEvolve(O):!1}),j=new Map;e.forEach((O,ie)=>j.set(O.id,ie));let M=c.map(O=>{let ie=j.get(O.stage.id)??0,te=O.stage,ge=a.isStageUnlocked(te.id),Ce=r.completedStages.includes(te.id),qe=r.bestRanks?.[te.id],de=O.node.region||da[te.id]?.region||te.subtitle,ve=te.paintedBackdrop?.imageUrl||Lc[te.id]||"./assets/bg/stage1-penhasco-clean.jpg";return{idx:ie,st:te,node:O.node,roman:O.roman,displayName:St(te.name),x:O.node.mapX,y:O.node.mapY,thumb:ve,region:de,unlocked:ge,done:Ce,rank:qe}}),P=new Map(M.map(O=>[O.st.id,O])),H=this.getCustomStages(),R="";for(let O of M)for(let ie of O.node.nextIds){let te=P.get(ie);if(!te)continue;let ge=(O.x+te.x)/2,Ce=Math.min(O.y,te.y)-9,qe=O.done&&te.unlocked;R+=`
          <path d="M ${O.x} ${O.y} Q ${ge} ${Ce} ${te.x} ${te.y}" class="wmh-route-shadow" />
          <path d="M ${O.x} ${O.y} Q ${ge} ${Ce} ${te.x} ${te.y}" class="wmh-route-line ${qe?"lit":"locked"}" />
        `}let I=m?.node.region||da[s.id]?.region||s.subtitle,B=u?"Fase Customizada":`Cap\xEDtulo ${m?.roman??s.number}${I?` \u2022 ${I}`:""}`,q=h?g?`<span class="wmh-status-pill done">\u2713 Conclu\xEDda${f?` \u2022 Rank ${N(f)}`:""}</span>`:'<span class="wmh-status-pill open">\u2726 Liberada</span>':'<span class="wmh-status-pill locked">\u{1F512} Bloqueada</span>';this.stageLayer.innerHTML=`
      <div class="wmh-pan-surface" id="wmPanSurface">
        <div class="wmh-bg" aria-hidden="true"></div>
        <div class="wmh-vignette" aria-hidden="true"></div>

        <svg class="wmh-routes" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          ${R}
        </svg>

        <div class="wmh-nodes">
          ${M.map(O=>{let ie=O.idx===this.selectedIdx,te=O.unlocked?O.rank?`<span class="wmh-pin ${N(O.rank)}" title="Melhor Rank: ${N(O.rank)}">${N(O.rank)}</span>`:O.done?'<span class="wmh-pin done" title="Conclu\xEDda">\u2713</span>':"":'<span class="wmh-pin lock" aria-hidden="true">\u{1F512}</span>',ge=ie?'<span class="wmh-banner-pin" aria-hidden="true">\u2694</span>':"",Ce=O.unlocked?`${O.displayName} (${O.region})`:"Conclua a fase anterior para liberar";return`
                <button
                  type="button"
                  class="wmh-node ${ie?"active":""} ${O.done?"done":""} ${O.unlocked?"":"locked"}"
                  style="left:${O.x}%;top:${O.y}%"
                  data-stage-idx="${O.idx}"
                  data-unlocked="${O.unlocked?"1":"0"}"
                  title="${N(Ce)}"
                  aria-label="${N(O.displayName)}${O.unlocked?"":" \u2014 Bloqueada: conclua a fase anterior para liberar"}"
                >
                  <div class="wmh-node-ring">
                    <img src="${N(O.thumb)}" alt="${N(O.displayName)}" />
                    ${ge}
                    ${te}
                  </div>
                  <div class="wmh-node-label">
                    <span class="wmh-node-roman">${N(O.roman)}</span>
                    <span>${N(O.displayName)}</span>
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
              ${H.length>0?'<span class="wmh-custom-dot" aria-hidden="true"></span>':""}
            </button>
            <button id="wmOptionsBtn" type="button" class="wmh-util-btn" title="Op\xE7\xF5es de \xC1udio &amp; Velocidade">
              <span>\u2699</span>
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
              class="wmh-dock-btn juno-btn-glass ${x?"attention":""}"
              title="${x?"Pontos de atributo, habilidade ou evolu\xE7\xE3o dispon\xEDveis":"Gerenciar Equipe"}"
            >
              <span>\u2694</span>
              <span>Equipe</span>
              ${x?'<span class="wmh-squad-alert"><span class="wmh-gold-dot" aria-hidden="true"></span><span>\u2726 Pontos</span></span>':""}
            </button>
            <button id="wmBagBtn" type="button" class="wmh-dock-btn juno-btn-glass">
              <span>\u2756</span>
              <span>Ba\xFA</span>
            </button>
          </div>

          <div class="wmh-dock-right">
            <section class="wmh-briefing" aria-label="Briefing da fase selecionada">
              <div class="wmh-brief-head">
                <span class="wmh-brief-chap">${N(B)}</span>
                <div class="wmh-brief-title-row">
                  <h2 class="wmh-brief-title">${N(l)}</h2>
                  ${q}
                </div>
              </div>
              <div class="wmh-brief-meta">
                <span>${b} Inimigos</span>
                ${y?`<span>\u2022 Alvo: <strong>${N(y.name)}</strong> (Nvl ${y.lvl})</span>`:""}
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
    `;let $=!1;this.stageLayer.querySelectorAll(".wmh-node").forEach(O=>{let ie=Number(O.dataset.stageIdx),te=O.dataset.unlocked==="1";O.addEventListener("mouseenter",()=>{Qe()||te||this.showLockWarning("\u{1F512} Conclua a fase anterior para liberar")}),O.addEventListener("click",ge=>{if($){ge.preventDefault(),ge.stopPropagation(),$=!1;return}Number.isFinite(ie)&&(this.cb.onSelectStage(ie),this.lastEngine&&this.lastStages.length>0&&this.render(this.lastStages,ie,this.lastEngine,this.lastCustomFlags),te||this.showLockWarning("\u{1F512} Conclua a fase anterior para liberar"))}),O.addEventListener("dblclick",()=>{if(Number.isFinite(ie)){if(!te){this.showLockWarning("\u{1F512} Conclua a fase anterior para liberar");return}this.cb.onStartStage(ie)}})});let z=this.stageLayer.querySelector("#wmPanSurface"),Z=this.stageLayer.querySelector("#wmZoomResetBtn"),le=this.stageLayer.querySelector("#wmZoomInBtn"),se=this.stageLayer.querySelector("#wmZoomOutBtn"),X=this.stageLayer.querySelector("#wmZoomPct"),pe=.65,J=2.5,ue=()=>{if(!z)return;let O=this.stageLayer.clientWidth||window.innerWidth||1,ie=this.stageLayer.clientHeight||window.innerHeight||1,te=Math.max(O*.45,O*Math.max(0,this.mapZoom-1)/2+O*.25),ge=Math.max(ie*.45,ie*Math.max(0,this.mapZoom-1)/2+ie*.25);this.mapPanX=Math.max(-te,Math.min(te,this.mapPanX)),this.mapPanY=Math.max(-ge,Math.min(ge,this.mapPanY));let Ce=Math.abs(this.mapZoom-1)<.005&&Math.abs(this.mapPanX)<1&&Math.abs(this.mapPanY)<1;z.style.transform=Ce?"":`translate3d(${Math.round(this.mapPanX)}px, ${Math.round(this.mapPanY)}px, 0) scale(${this.mapZoom.toFixed(3)})`,X&&(X.textContent=`${Math.round(this.mapZoom*100)}%`),Z?.classList.toggle("dim",Ce)};if(ue(),le?.addEventListener("click",O=>{O.stopPropagation(),this.mapZoom=Math.min(J,+(this.mapZoom+.25).toFixed(2)),ue()}),se?.addEventListener("click",O=>{O.stopPropagation(),this.mapZoom=Math.max(pe,+(this.mapZoom-.2).toFixed(2)),ue()}),Z?.addEventListener("click",O=>{O.stopPropagation(),this.mapZoom=1,this.mapPanX=0,this.mapPanY=0,ue()}),z){let O=new Map,ie=0,te=0,ge=0,Ce=!1,qe=0,de=0;z.addEventListener("pointerdown",je=>{if(!(je.pointerType==="mouse"&&je.button!==0)){if(O.set(je.pointerId,{x:je.clientX,y:je.clientY}),O.size===1)qe=je.clientX,de=je.clientY,Ce=!1;else if(O.size===2){let[Re,Ge]=Array.from(O.values());ie=Math.max(1,Math.hypot(Ge.x-Re.x,Ge.y-Re.y)),te=(Re.x+Ge.x)/2,ge=(Re.y+Ge.y)/2,Ce=!0}}}),z.addEventListener("pointermove",je=>{if(!O.has(je.pointerId))return;let Re=O.get(je.pointerId),Ge=je.clientX-Re.x,Fa=je.clientY-Re.y;if(O.set(je.pointerId,{x:je.clientX,y:je.clientY}),O.size===2){let[me,Ae]=Array.from(O.values()),Le=Math.max(1,Math.hypot(Ae.x-me.x,Ae.y-me.y)),_e=(me.x+Ae.x)/2,mt=(me.y+Ae.y)/2,Ra=Le/Math.max(1,ie);this.mapZoom=Math.max(pe,Math.min(J,this.mapZoom*Ra)),this.mapPanX+=_e-te,this.mapPanY+=mt-ge,ie=Le,te=_e,ge=mt,Ce=!0,z.classList.add("is-dragging"),ue()}else O.size===1&&(!Ce&&Math.hypot(je.clientX-qe,je.clientY-de)>8&&(Ce=!0,z.classList.add("is-dragging")),Ce&&(this.mapPanX+=Ge,this.mapPanY+=Fa,ue()))});let ve=je=>{O.has(je.pointerId)&&(O.delete(je.pointerId),Ce&&O.size===0&&($=!0,window.setTimeout(()=>{$=!1},90)),O.size===0&&z.classList.remove("is-dragging"),O.size<2&&(ie=0))};z.addEventListener("pointerup",ve),z.addEventListener("pointercancel",ve),z.addEventListener("pointerleave",ve),z.addEventListener("wheel",je=>{je.preventDefault();let Re=je.deltaY<0?.14:-.14;this.mapZoom=Math.max(pe,Math.min(J,+(this.mapZoom+Re).toFixed(3))),ue()},{passive:!1})}this.stageLayer.querySelector("#wmHelpBtn")?.addEventListener("click",()=>{this.cb.onOpenGuide?.()}),this.stageLayer.querySelector("#wmSquadBtn")?.addEventListener("click",()=>{this.cb.onOpenSquad?this.cb.onOpenSquad():this.cb.onOpenClasses?.()}),this.stageLayer.querySelector("#wmBagBtn")?.addEventListener("click",()=>{this.openBagModal()}),this.stageLayer.querySelector("#wmFlowBtn")?.addEventListener("click",()=>{this.cb.onOpenCampaignFlow?.()}),this.stageLayer.querySelector("#wmEditorBtn")?.addEventListener("click",()=>{this.cb.onOpenEditor?.(s.id)}),this.stageLayer.querySelector("#wmCustomBtn")?.addEventListener("click",()=>{this.openCustomModal()}),this.stageLayer.querySelector("#wmOptionsBtn")?.addEventListener("click",()=>{this.openOptionsModal()}),this.stageLayer.querySelector("#wmTitleBtn")?.addEventListener("click",()=>{this.cb.onOpenTitle?.()}),this.stageLayer.querySelector("#wmPrepBattleBtn")?.addEventListener("click",()=>{if(!h){this.showLockWarning("\u{1F512} Conclua a fase anterior para liberar");return}this.cb.onStartStage(this.selectedIdx)}),this.bagDialog?.open&&this.populateBagDialog(this.bagDialog,a),this.customDialog?.open&&this.populateCustomDialog(this.customDialog,H),this.optionsDialog?.open&&this.syncOptionsDialogButtons()}populateBagDialog(e,t){let a=t.save,n=a.ownedEquipment.length===0?'<div class="wmh-empty">Nenhum equipamento no ba\xFA.</div>':`<div class="wmh-inv-grid">${a.ownedEquipment.map(s=>{let l=wt[s.defId];if(!l)return"";let d=s.rarity,c=Vt[d]??"#cbd5e1",p=Qt[d]??"Comum",m=Jn(a,s.instanceId),u=m?t.getHeroClass(m.heroId).shortName:null,h=u?`<span class="wmh-owner-tag">Com: ${N(u)}</span>`:'<span class="wmh-owner-tag free">No Ba\xFA</span>',g=Yl(ka(l.id,d));return`
                <div class="wmh-inv-card" style="--rarity-col:${c}">
                  <div class="wmh-inv-ico">${N(l.icon)}</div>
                  <div class="wmh-inv-meta">
                    <div class="wmh-inv-name">${N(l.name)}</div>
                    <div class="wmh-inv-sub">
                      <span>${N(p)} \u2022 ${N(Hc[l.kind]??l.slot)}</span>
                      ${h}
                    </div>
                    <div class="wmh-inv-stats">${N(g.join(" \u2022 ")||l.desc)}</div>
                  </div>
                </div>
              `}).join("")}</div>`,i=Object.entries(a.ownedCards??{}).filter(([s,l])=>l>0&&!!pt[s]),r=i.length===0?'<div class="wmh-empty">Nenhuma carta de monstro encontrada ainda.</div>':`<div class="wmh-inv-grid">${i.map(([s,l])=>{let d=pt[s],c=Vt[d.rarity]??d.accent,p=ln(a,s),m=Yl(d.effects);return`
                <div class="wmh-inv-card" style="--rarity-col:${c}">
                  <div class="wmh-inv-ico">${N(d.icon)}</div>
                  <div class="wmh-inv-meta">
                    <div class="wmh-inv-name">${N(d.name)} <span style="color:#fef08a">\xD7${l}</span></div>
                    <div class="wmh-inv-sub">
                      <span>${N(Qt[d.rarity])} \u2022 ${N(d.subtitle)}</span>
                      <span class="wmh-owner-tag ${p===0?"free":""}">Em uso: ${p}/${l}</span>
                    </div>
                    <div class="wmh-inv-stats">${N(m.join(" \u2022 ")||d.desc)}</div>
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
           </div>`:`<div style="display:flex;flex-direction:column;gap:8px">${t.map(({st:n,idx:i})=>{let r=n.spawns.filter(s=>s.team==="enemy").length;return`
                <div class="wmh-custom-row">
                  <div>
                    <strong>${N(St(n.name))}</strong>
                    <span>${N(n.subtitle)} \u2022 ${n.gridSize}\xD7${n.gridSize} \u2022 ${r} inimigos</span>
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
    `,e.querySelector(".wmh-dlg-close")?.addEventListener("click",()=>e.close()),e.querySelector("[data-close]")?.addEventListener("click",()=>e.close()),e.querySelector("#wmhOptMusic")?.addEventListener("click",()=>{this.optionsState.musicMuted=!this.optionsState.musicMuted,this.syncOptionsDialogButtons(),this.cb.onToggleMusic?.()}),e.querySelector("#wmhOptSfx")?.addEventListener("click",()=>{this.optionsState.muted=!this.optionsState.muted,this.syncOptionsDialogButtons(),this.cb.onToggleMute?.()}),e.querySelector("#wmhOptSpeed")?.addEventListener("click",()=>{this.optionsState.fastMode=!this.optionsState.fastMode,this.syncOptionsDialogButtons(),this.cb.onToggleSpeed?.()}),e.querySelector("#wmhOptGuide")?.addEventListener("click",()=>{e.close(),this.cb.onOpenGuide?.()}),hn(e),e}syncOptionsDialogButtons(){if(!this.optionsDialog)return;let e=this.optionsDialog.querySelector("#wmhOptMusic"),t=this.optionsDialog.querySelector("#wmhOptSfx"),a=this.optionsDialog.querySelector("#wmhOptSpeed");if(e){let n=!this.optionsState.musicMuted;e.textContent=n?"\u266B Ligada":"\u{1F507} Desligada",e.classList.toggle("on",n),e.setAttribute("aria-pressed",String(n))}if(t){let n=!this.optionsState.muted;t.textContent=n?"\u{1F50A} Ligado":"\u{1F507} Mudo",t.classList.toggle("on",n),t.setAttribute("aria-pressed",String(n))}if(a){let n=this.optionsState.fastMode;a.textContent=n?"2\xD7 R\xE1pido":"1\xD7 Normal",a.classList.toggle("on",n),a.setAttribute("aria-pressed",String(n))}}};var Zl="juno-squad-css",Oa="squadScreenOverlay",Dc=[{id:"all",label:"Todos"},{id:"vanguard",label:"Vanguarda"},{id:"ranged",label:"Atirador"},{id:"support",label:"Suporte"}],qc=[{id:"guardian",label:"\u{1F6E1} Guardi\xE3o"},{id:"tactical",label:"\u{1F3AF} T\xE1tico"},{id:"aggressive",label:"\u2694 Agressivo"},{id:"support",label:"\u271A Suporte"}],_c=[{slot:"mainHand",label:"M\xE3o 1"},{slot:"offHand",label:"M\xE3o 2"},{slot:"armor",label:"Armadura"}];function Oc(o,e){return o==="swordsman"||o==="knight"||o==="templar"||o==="monk"||o==="thief"||o==="assassin"||o==="corsair"?"vanguard":o==="archer_novice"||o==="hunter"||o==="druid"?"ranged":o==="acolyte"||o==="priestess"||o==="mage"||o==="wizard"||o==="alchemist"?"support":e.rangedAtk>=e.atk&&e.rangedAtk>=e.matk?"ranged":e.matk>e.atk?"support":"vanguard"}function zc(o,e){return o==="archer_novice"||o==="hunter"?{label:"DIST",value:e.rangedAtk}:o==="acolyte"||o==="priestess"||o==="druid"||o==="mage"||o==="wizard"||o==="alchemist"?{label:"MATK",value:e.matk}:{label:"ATK",value:e.atk}}var Nc=new Set(["de","da","do","das","dos","e"]);function Fc(o){let e=o.trim();if(e.length<=16)return e;let t=e.split(/\s+/).filter(a=>!Nc.has(a.toLowerCase()));if(t.length>=2){let a=`${t[0]} ${t[1]}`;if(a.length<=17)return a}return`${e.slice(0,15)}\u2026`}var Gc=`
/* \u2500\u2500 Cr\xF4nicas de Juno: Squad Screen (Unicorn Overlord / FE inspired) \u2500\u2500\u2500 */
#${Oa} {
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
#${Oa}.hidden {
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
  #${Oa} { padding: 12px; }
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
html.is-short #${Oa} {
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
  #${Oa} {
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
  #${Oa} {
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
`,rs=class{constructor(e){S(this,"cb");S(this,"overlay");S(this,"visible",!1);S(this,"filter","all");S(this,"engineRef",null);S(this,"keyBound",!1);S(this,"onWindowKeyDown",e=>{if(!this.visible||document.querySelector(".jc-help-backdrop, dialog[open]"))return;let t=document.getElementById("junoCharacterSheetOverlay");t&&!t.classList.contains("hidden")||e.key==="Escape"&&(e.preventDefault(),e.stopPropagation(),this.cb.onBackToMap())});this.cb=e,this.ensureStyles(),this.overlay=this.createOverlay(),document.body.appendChild(this.overlay)}ensureStyles(){if(kt(),document.getElementById(Zl))return;let e=document.createElement("style");e.id=Zl,e.textContent=Gc,document.head.appendChild(e)}createOverlay(){let e=document.getElementById(Oa);e&&e.remove();let t=document.createElement("div");return t.id=Oa,t.className="hidden",t}bindKeys(e){e&&!this.keyBound?(window.addEventListener("keydown",this.onWindowKeyDown,!0),this.keyBound=!0):!e&&this.keyBound&&(window.removeEventListener("keydown",this.onWindowKeyDown,!0),this.keyBound=!1)}show(e){this.engineRef=e,this.visible=!0,this.overlay.classList.remove("hidden"),this.bindKeys(!0),this.render(e)}hide(){this.visible=!1,this.overlay.classList.add("hidden"),this.bindKeys(!1)}isVisible(){return this.visible}render(e){let t=e.save,n=Object.keys(t.heroes).map(c=>{let p=t.heroes[c],m=e.getHeroClass(c),u=e.state.stage.spawns.find(f=>f.id===c),h=Ut(c,p,u,t.ownedEquipment),g=Oc(m.id,h);return{hid:c,prog:p,cls:m,derived:h,category:g}}),i=n.length>4;!i&&this.filter!=="all"&&(this.filter="all");let r={all:n.length,vanguard:n.filter(c=>c.category==="vanguard").length,ranged:n.filter(c=>c.category==="ranged").length,support:n.filter(c=>c.category==="support").length},s=this.filter==="all"?n:n.filter(c=>c.category===this.filter),l=s.length===0?'<div class="jsq-empty">Nenhum personagem corresponde a este filtro no momento.</div>':`<div class="jsq-grid">${s.map(({hid:c,prog:p,cls:m,derived:u})=>{let h=Hn(p.level),g=Math.min(100,Math.round(p.xp/h*100)),f=e.canEvolve(c),b=(p.statPoints??0)>0||(p.skillPoints??0)>0,y=zc(m.id,u),k=p.aiRole??Sa[c]??"tactical",T=_c.map(({slot:R,label:I})=>{let B=Pt(p.equipped?.[R],t.ownedEquipment);if(!B)return null;let q=B.rarity,$=Vt[q]??"#e2e8f0",z=Qt[q]??"Comum";return{icon:B.def.icon,shortName:Fc(B.def.name),title:`${I}: ${B.def.name} (${z})`,color:$}}).filter(R=>R!==null),x=T.length===0?'<span class="jsq-gear-empty" title="Nenhum equipamento equipado">Sem equip.</span>':T.map((R,I)=>{let B=I===0||T.length<=2?`${N(R.icon)} ${N(R.shortName)}`:N(R.icon);return`<span class="jsq-gear-chip" style="--gear-col:${R.color}" title="${N(R.title)}">${B}</span>`}).join('<span class="jsq-gear-sep" aria-hidden="true">\u2022</span>'),j=[0,1,2].filter(R=>{let I=p.equippedCards?.[R]??null;return!!(I&&pt[I])}).length,M=(p.equippedSkills??[]).filter(R=>!!we[R]&&!we[R].isUltimate&&(p.skills[R]??0)>=1).length,P=f?'<span class="jsq-pending evo">\u2726 Evoluir!</span>':b?'<span class="jsq-pending points">\u2726 Pontos dispon\xEDveis</span>':'<span class="jsq-pending ready">Pronto para combate</span>',H=qc.map(R=>`<option value="${R.id}" ${k===R.id?"selected":""}>${N(R.label)}</option>`).join("");return`
                <article class="jsq-card ${f?"evo-ready":""}" style="--cls-accent:${N(m.accent)}">
                  <button type="button" class="jsq-card-main" data-hero-id="${N(c)}" aria-label="Abrir ficha de ${N(m.name)}">
                    <div class="jsq-card-top">
                      <div class="jsq-portrait-frame">
                        <img class="jsq-portrait" src="${N(jt[m.portrait])}" alt="${N(m.name)}" />
                      </div>
                      <div class="jsq-identity">
                        <div class="jsq-name-row">
                          <span class="jsq-name">${N(m.emblem)} ${N(m.name)}</span>
                        </div>
                        <div class="jsq-subline">
                          <span>${N(m.role)}</span>
                          <span class="jsq-lvl-text">Tier ${m.tier} \u2022 Nvl ${p.level}</span>
                        </div>
                        <div class="jsq-xp-row">
                          <div class="jsq-xp-track"><div class="jsq-xp-fill" style="width:${g}%"></div></div>
                          <span>${p.xp}/${h} XP</span>
                        </div>
                      </div>
                    </div>

                    <div class="jsq-pending-row">${P}</div>

                    <div class="jsq-card-lower">
                      <div class="jsq-stats-bar">
                        <div class="jsq-stat-item">
                          <span class="jsq-stat-lbl">HP</span>
                          <span class="jsq-stat-val">${u.maxHp}</span>
                        </div>
                        <div class="jsq-stat-item">
                          <span class="jsq-stat-lbl">${N(y.label)}</span>
                          <span class="jsq-stat-val">${y.value}</span>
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
                        <div class="jsq-gear-summary">${x}</div>
                        <div class="jsq-loadout-meta">
                          <span class="jsq-meta-cards" title="Cartas equipadas (${j}/3)">\u{1F0CF} ${j}/3</span>
                          <span class="jsq-meta-sep" aria-hidden="true">\u2022</span>
                          <span class="jsq-meta-skills" title="Skills ativas equipadas">Skills ${M}/${tt}</span>
                        </div>
                      </div>
                    </div>
                  </button>

                  <div class="jsq-card-footer">
                    <label class="jsq-ai-wrap">
                      <span>IA:</span>
                      <select
                        class="jsq-ai-select"
                        data-ai-hero="${N(c)}"
                        aria-label="Papel de IA para ${N(m.name)}"
                      >
                        ${H}
                      </select>
                    </label>
                    <span class="jsq-open-hint">Abrir Ficha \u2192</span>
                  </div>
                </article>
              `}).join("")}</div>`,d=i?`<div class="jsq-filters" role="group" aria-label="Filtrar her\xF3is por fun\xE7\xE3o">
           ${Dc.map(c=>`
               <button
                 type="button"
                 class="jsq-filter-btn ${this.filter===c.id?"active":""}"
                 data-filter="${c.id}"
                 aria-pressed="${this.filter===c.id?"true":"false"}"
               >
                 ${N(c.label)} (${r[c.id]})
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
    `,this.overlay.querySelector("#jsqBackBtn")?.addEventListener("click",()=>{this.cb.onBackToMap()}),this.overlay.querySelectorAll("[data-filter]").forEach(c=>{c.addEventListener("click",()=>{let p=c.dataset.filter;p&&this.filter!==p&&(this.filter=p,this.engineRef&&this.render(this.engineRef))})}),this.overlay.querySelectorAll(".jsq-card-main").forEach(c=>{c.addEventListener("click",()=>{let p=c.dataset.heroId;p&&this.cb.onSelectHero(p)})}),this.overlay.querySelectorAll(".jsq-ai-select").forEach(c=>{c.addEventListener("click",p=>p.stopPropagation()),c.addEventListener("pointerdown",p=>p.stopPropagation()),c.addEventListener("change",p=>{p.stopPropagation();let m=c.dataset.aiHero,u=c.value;m&&u&&this.cb.onSetHeroAIRole(m,u)})})}};var Jl="juno-skill-preview-css",Ie=7,Se={x:3,y:3},Xt={x:6,y:3},ut={x:3,y:5},Ql=[{x:1,y:3},{x:2,y:3}],Vc=`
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
`;function Uc(){if(typeof document>"u"||document.getElementById(Jl))return;let o=document.createElement("style");o.id=Jl,o.textContent=Vc,document.head.appendChild(o)}function aa(o,e){return`${o},${e}`}function ed(o){switch(o.aoe){case"cross":return"Cruz (5)";case"cross2":return"Cruz++ (13)";case"global":return"Global";default:return o.selfCastOnly?"Pr\xF3prio":"1 Tile"}}function td(o){return o.isPassive?"Passiva":o.selfCastOnly||o.minRange===0&&o.maxRange===0?"Pr\xF3prio":o.minRange===o.maxRange?`${o.minRange}`:`${o.minRange}\u2013${o.maxRange}`}var ad=new Map,zn=null;function bo(o,e){if(typeof Image>"u")return null;let t=ad.get(o);return t||(t=new Image,t.src=pn[o]??pn.knight,ad.set(o,t)),t.complete||t.addEventListener("load",e,{once:!0}),t}function Wc(o){return typeof Image>"u"?null:(zn||(zn=new Image,zn.src="./assets/props/pillar.png"),zn.complete||zn.addEventListener("load",o,{once:!0}),zn)}var ls=class{constructor(e){S(this,"container");S(this,"rootEl");S(this,"headerTitleEl");S(this,"headerIconEl");S(this,"headerBadgesEl");S(this,"canvasWrapEl");S(this,"canvas");S(this,"ctx");S(this,"levelBtns",[]);S(this,"simBtn");S(this,"metricsEl");S(this,"summaryEl");S(this,"hintEl");S(this,"legRangeDotEl");S(this,"legRangeLblEl");S(this,"legAoeDotEl");S(this,"legAoeLblEl");S(this,"skill",null);S(this,"level",1);S(this,"heroSpriteId","knight");S(this,"resolved",null);S(this,"dummyCoord",{x:5,y:3});S(this,"simState",null);S(this,"validTiles",[]);S(this,"validSet",new Set);S(this,"hoverTile",null);S(this,"hoverBlockedLoS",!1);S(this,"hoverOutOfRange",!1);S(this,"width",340);S(this,"height",212);S(this,"dpr",1);S(this,"cam",{zoom:1,panX:0,panY:16,rotation:0,tileW:40,tileH:20,elevH:11});S(this,"rafId",null);S(this,"lastTs",0);S(this,"simTime",0);S(this,"pulseRemaining",0);S(this,"pulseDuration",.95);S(this,"sparks",[]);S(this,"resizeObserver",null);S(this,"onWindowResize",()=>this.resizeCanvas());S(this,"onAssetReady",()=>{this.destroyed||this.drawFrame()});S(this,"destroyed",!1);S(this,"heroImg",null);S(this,"harpyImg",null);S(this,"pillarImg",null);S(this,"handlePointerMove",e=>{let t=this.canvas.getBoundingClientRect(),a=e.clientX-t.left,n=e.clientY-t.top,i=oi(a,n,Ie,this.cam,this.width,this.height,(d,c)=>this.getSimElev(d,c)),r=this.hoverTile;if(!r&&!i||r&&i&&r.x===i.x&&r.y===i.y)return;if(!i){this.hoverTile=null,this.hoverBlockedLoS=!1,this.hoverOutOfRange=!1,this.updateHoverHint(),this.drawFrame();return}this.hoverTile=i;let l=this.validSet.has(aa(i.x,i.y));if(this.hoverBlockedLoS=!1,this.hoverOutOfRange=!1,!l&&this.resolved&&this.simState){let d=et(Se.x,Se.y,i.x,i.y);d>=this.resolved.minRange&&d<=this.resolved.maxRange&&(this.resolved.requiresLoS||this.resolved.requiresLine)&&(this.resolved.requiresLoS&&!Ns(this.simState,Se,i)?this.hoverBlockedLoS=!0:this.resolved.requiresLine&&(this.hoverBlockedLoS=i.x===Se.x||i.y===Se.y)),this.hoverBlockedLoS||(this.hoverOutOfRange=!0)}this.updateHoverHint(),this.drawFrame()});S(this,"handlePointerLeave",()=>{this.hoverTile===null&&!this.hoverBlockedLoS&&!this.hoverOutOfRange||(this.hoverTile=null,this.hoverBlockedLoS=!1,this.hoverOutOfRange=!1,this.updateHoverHint(),this.drawFrame())});S(this,"handleCanvasClick",e=>{let t=this.canvas.getBoundingClientRect(),a=e.clientX-t.left,n=e.clientY-t.top,i=oi(a,n,Ie,this.cam,this.width,this.height,(r,s)=>this.getSimElev(r,s));i&&this.validSet.has(aa(i.x,i.y))&&(this.hoverTile=i,this.updateHoverHint(),this.playPulse())});this.container=e,Uc(),this.buildDom(),this.heroImg=bo(this.heroSpriteId,this.onAssetReady),this.harpyImg=bo("harpy-wind",this.onAssetReady),this.pillarImg=Wc(this.onAssetReady),this.bindEvents(),this.resizeCanvas()}buildDom(){this.container.innerHTML="";let e=document.createElement("div");e.className="jsp-root",e.innerHTML=`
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
        <div class="jsp-hover-hint">${Qe()?"Toque nos tiles do 7\xD77 para testar alcance, AoE, Pilar e Abismo.":"Passe o mouse nos tiles do 7\xD77 para testar alcance, AoE, Pilar e Abismo."}</div>
      </div>
    `,this.container.appendChild(e),this.rootEl=e,this.headerIconEl=e.querySelector(".jsp-icon"),this.headerTitleEl=e.querySelector(".jsp-title"),this.headerBadgesEl=e.querySelector(".jsp-badges"),this.canvasWrapEl=e.querySelector(".jsp-canvas-wrap"),this.canvas=e.querySelector(".jsp-canvas");let t=this.canvas.getContext("2d");if(!t)throw new Error("Canvas 2D unavailable");this.ctx=t,this.levelBtns=Array.from(e.querySelectorAll("[data-level]")),this.simBtn=e.querySelector(".jsp-sim-btn"),this.metricsEl=e.querySelector(".jsp-metrics"),this.summaryEl=e.querySelector(".jsp-summary-text"),this.hintEl=e.querySelector(".jsp-hover-hint"),this.legRangeDotEl=e.querySelector(".jsp-dot.range"),this.legRangeLblEl=e.querySelector(".jsp-leg-range"),this.legAoeDotEl=e.querySelector(".jsp-dot.aoe"),this.legAoeLblEl=e.querySelector(".jsp-leg-aoe")}bindEvents(){this.levelBtns.forEach(t=>{t.addEventListener("click",()=>{let a=Number(t.dataset.level);(a===1||a===2||a===3)&&this.setLevel(a)})});let e=this.rootEl.querySelector('[role="toolbar"]');if(e&&!("focusGroup"in HTMLElement.prototype)){let t=[...this.levelBtns,this.simBtn];t.forEach((a,n)=>{a.tabIndex=n===0?0:-1}),e.addEventListener("focusin",a=>{let n=a.target;t.includes(n)&&t.forEach(i=>{i.tabIndex=i===n?0:-1})}),e.addEventListener("keydown",a=>{let n=t.indexOf(document.activeElement);if(n<0)return;let i=getComputedStyle(e).direction==="rtl",r=-1;a.key==="ArrowRight"?r=(n+(i?-1:1)+t.length)%t.length:a.key==="ArrowLeft"?r=(n+(i?1:-1)+t.length)%t.length:a.key==="Home"?r=0:a.key==="End"&&(r=t.length-1),r>=0&&(a.preventDefault(),t[r].focus())})}this.simBtn.addEventListener("click",()=>{this.playPulse()}),this.canvas.addEventListener("pointermove",this.handlePointerMove),this.canvas.addEventListener("pointerleave",this.handlePointerLeave),this.canvas.addEventListener("click",this.handleCanvasClick),typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(()=>this.resizeCanvas()),this.resizeObserver.observe(this.canvasWrapEl)),window.addEventListener("resize",this.onWindowResize)}resizeCanvas(){if(this.destroyed)return;let e=this.canvasWrapEl.getBoundingClientRect(),t=Math.max(220,Math.floor(e.width||340)),a=Math.max(150,Math.floor(e.height||212));this.dpr=Math.min(2,window.devicePixelRatio||1),this.width=t,this.height=a,this.canvas.width=Math.floor(t*this.dpr),this.canvas.height=Math.floor(a*this.dpr),this.ctx.setTransform(this.dpr,0,0,this.dpr,0,0);let n=t/(Ie*1.15),i=a*.88/(Ie*.65);this.cam.tileW=Math.max(24,Math.min(54,Math.floor(Math.min(n,i)))),this.cam.tileH=Math.floor(this.cam.tileW/2),this.cam.elevH=Math.max(6,Math.floor(this.cam.tileH*.56)),this.cam.panX=0,this.cam.panY=Math.round(a*.04),this.drawFrame()}setSkill(e,t=1,a){if(this.destroyed)return;this.skill=e;let n=Math.max(1,Math.min(3,Math.floor(t||1)));this.level=n,a&&a!==this.heroSpriteId&&(this.heroSpriteId=a,this.heroImg=bo(a,this.onAssetReady)),this.hoverTile=null,this.hoverBlockedLoS=!1,this.hoverOutOfRange=!1,this.pulseRemaining=0,this.sparks=[],this.stopLoop(),this.rebuildSimulation(),this.syncUi(),this.drawFrame()}setLevel(e){this.level!==e&&(this.level=e,this.rebuildSimulation(),this.syncUi(),this.playPulse())}playPulse(){if(this.destroyed)return;this.pulseRemaining=this.pulseDuration,this.sparks=[];let e=this.getActivePreviewTarget();if(this.resolved){let t=this.getPreviewAffectedTiles(e),a=this.isSupportSkill(this.resolved)?"#6ee7b7":this.resolved.color||"#fb923c";for(let n of t){let i=Math.max(0,this.getSimElev(n.x,n.y)),r=nt(n.x,n.y,i,Ie,this.cam,this.width,this.height);for(let s=0;s<4;s++){let l=Math.PI*2*s/4+Math.random()*.9,d=22+Math.random()*44;this.sparks.push({x:r.sx,y:r.sy-4,vx:Math.cos(l)*d,vy:Math.sin(l)*d*.65-18,life:.55+Math.random()*.25,max:.75,color:a,size:2+Math.random()*1.6})}}}this.drawFrame(),this.ensureLoop()}destroy(){this.destroyed||(this.destroyed=!0,this.stopLoop(),this.heroImg?.removeEventListener("load",this.onAssetReady),this.harpyImg?.removeEventListener("load",this.onAssetReady),this.pillarImg?.removeEventListener("load",this.onAssetReady),this.resizeObserver&&(this.resizeObserver.disconnect(),this.resizeObserver=null),window.removeEventListener("resize",this.onWindowResize),this.canvas.removeEventListener("pointermove",this.handlePointerMove),this.canvas.removeEventListener("pointerleave",this.handlePointerLeave),this.canvas.removeEventListener("click",this.handleCanvasClick),this.container.innerHTML="")}getSimElev(e,t){return e<0||t<0||e>=Ie||t>=Ie||e===Xt.x&&t===Xt.y?-1:Ql.some(a=>a.x===e&&a.y===t)?2:0}isSupportSkill(e){return e.kind==="heal"||e.kind==="buff"||e.kind==="transform"||e.isPassive}rebuildSimulation(){if(!this.skill)return;this.resolved=Si(this.skill,this.level);let e=this.skill.levels[0];this.dummyCoord=e.maxRange<=1?{x:4,y:3}:{x:5,y:3};let t=[];for(let r=0;r<Ie;r++){let s=[];for(let l=0;l<Ie;l++)s.push(this.getSimElev(l,r));t.push(s)}let a={id:"skill-preview-7x7",number:0,name:"Simula\xE7\xE3o 7\xD77",subtitle:"Preview T\xE1tico",theme:"morning",turnLimit:10,gridSize:Ie,elevMap:t,waterTiles:[],stairs:[],bridges:[],walls:[],vines:[],waterfallEdges:[],props:{[aa(ut.x,ut.y)]:"pillar"},spawns:[]},n=this.makeSimUnit("sim-hero","Her\xF3i de Juno","hero",this.heroSpriteId,Se,"E",!1),i=this.makeSimUnit("sim-dummy","Harpia Alvo","enemy","harpy-wind",this.dummyCoord,"W",!0);this.simState={stage:a,gridSize:Ie,elevMap:t,props:{...a.props},units:[n,i],turnOrder:[n.id,i.id],activeIdx:0,turnNumber:1,fallKills:0,collisionDamageTotal:0,barrelExplosions:0,fury:100,ultimatesUsed:0,backstabsCount:0,xpEarnedThisBattle:{},levelsGainedThisBattle:{},undoStack:[],pendingLoot:{gold:0,equipment:[],cards:[]},ended:!1,winner:null},this.resolved.isPassive?this.validTiles=[{x:Se.x,y:Se.y}]:this.validTiles=wa(this.simState,n,this.resolved),this.validSet=new Set(this.validTiles.map(r=>aa(r.x,r.y)))}makeSimUnit(e,t,a,n,i,r,s){return{id:e,name:t,lvl:1,xp:0,team:a,role:a==="hero"?"Simula\xE7\xE3o":"Alvo",emblem:a==="hero"?"\u{1F6E1}":"\u{1FAB6}",emblemBg:a==="hero"?"#0369a1":"#7e22ce",sprite:n,x:i.x,y:i.y,facing:r,hp:100,maxHp:100,pa:3,maxPa:3,pm:4,maxPm:4,spd:14,jump:2,flying:s,skills:[],equippedPassives:[],skillLevels:{},atk:16,matk:16,rangedAtk:16,def:8,mdef:8,alive:!0,falling:!1,statuses:{burn:0,vulnerable:0,shield:0,bonusPm:0}}}getDefaultPreviewTarget(){if(!this.resolved)return this.dummyCoord;if(this.resolved.isPassive||this.resolved.selfCastOnly||(this.resolved.kind==="heal"||this.resolved.kind==="buff")&&this.validSet.has(aa(Se.x,Se.y)))return Se;if((this.resolved.kind==="leap"||this.resolved.kind==="summon")&&this.validSet.has(aa(2,3)))return{x:2,y:3};if(this.validSet.has(aa(this.dummyCoord.x,this.dummyCoord.y)))return this.dummyCoord;if(this.validTiles.length>0){let e=this.validTiles[0],t=et(e.x,e.y,this.dummyCoord.x,this.dummyCoord.y);for(let a of this.validTiles){let n=et(a.x,a.y,this.dummyCoord.x,this.dummyCoord.y);n<t&&(e=a,t=n)}return{x:e.x,y:e.y}}return Se}getActivePreviewTarget(){return this.hoverTile&&this.validSet.has(aa(this.hoverTile.x,this.hoverTile.y))?this.hoverTile:this.getDefaultPreviewTarget()}getPreviewAffectedTiles(e){if(!this.resolved||!this.simState)return[];if(this.resolved.isPassive&&this.skill){let t=this.skill.levels[this.level-1];if(t.auraHeal||t.auraShield){let a=[];for(let n=0;n<Ie;n++)for(let i=0;i<Ie;i++)this.getSimElev(i,n)>=0&&et(Se.x,Se.y,i,n)<=2&&a.push({x:i,y:n});return a}return[{x:Se.x,y:Se.y}]}return Wn(this.simState,this.resolved,e)}computePreviewKnockbacks(e,t){if(!this.resolved||!this.simState||this.resolved.isPassive)return[];let a=this.simState.units[0],n=va(a,this.resolved),i=this.resolved.pull??0;if(n<=0&&i<=0)return[];let r=this.resolved.kind==="dash"?{x:e.x-Ft(Se.x,Se.y,e.x,e.y).x,y:e.y-Ft(Se.x,Se.y,e.x,e.y).y}:{x:Se.x,y:Se.y},s=[],l=this.simState.units[1],d=t.some(p=>p.x===l.x&&p.y===l.y),c=this.resolved.aoe==="global"&&et(Se.x,Se.y,l.x,l.y)<=2;if(d||c)n>0?s.push(Gt(this.simState,r,l,n,a)):i>0&&s.push(Gt(this.simState,r,l,i,a,!0));else if(!this.isSupportSkill(this.resolved)&&this.resolved.kind!=="leap"&&!(e.x===Se.x&&e.y===Se.y)&&!(e.x===ut.x&&e.y===ut.y)){let p=this.makeSimUnit("sim-phantom","Alvo Simulado","enemy","harpy-wind",e,"W",!0);s.push(Gt(this.simState,r,p,n,a))}return s}syncUi(){let e=this.resolved,t=this.skill;if(!e||!t)return;this.headerIconEl.textContent=e.icon,this.headerTitleEl.textContent=e.name,this.headerIconEl.style.borderColor=e.color;let a=[];e.isPassive?a.push('<span class="jsp-badge passive">Passiva</span>'):e.isUltimate?a.push('<span class="jsp-badge ult">Suprema</span>'):a.push(`<span class="jsp-badge cost">${e.pa} PA</span>`),e.kind==="leap"?a.push('<span class="jsp-badge">Salto (\u0394\u22642)</span>'):e.requiresLine?a.push('<span class="jsp-badge">Linha Reta</span>'):e.arcShot?a.push('<span class="jsp-badge">Tiro em Arco</span>'):e.requiresLoS&&a.push('<span class="jsp-badge">Requer LoS</span>'),this.headerBadgesEl.innerHTML=a.join(""),this.levelBtns.forEach(r=>{let s=Number(r.dataset.level);r.setAttribute("aria-pressed",s===this.level?"true":"false")});let n=this.isSupportSkill(e);this.legRangeDotEl.className=`jsp-dot ${n?"heal":"range"}`,this.legRangeLblEl.textContent=n?"Alcance / Aura":"Alcance",this.legAoeDotEl.className=`jsp-dot ${n?"heal":"aoe"}`,this.legAoeLblEl.textContent=n?"Cura / Buff":"Impacto / AoE";let i=[];if(e.isPassive){let r=t.levels[this.level-1],s=!!(r?.auraHeal||r?.auraShield);i.push(`<span class="jsp-metric">Efeito: <strong>${s?"Aura (2 tiles)":"Pessoal"}</strong></span>`)}else e.selfCastOnly?(i.push('<span class="jsp-metric">Alvo: <strong>Pr\xF3prio</strong></span>'),e.aoe&&e.aoe!=="single"&&i.push(`<span class="jsp-metric">AoE: <strong>${ed(e)}</strong></span>`)):(i.push(`<span class="jsp-metric">Alcance: <strong>${td(e)}</strong></span>`),i.push(`<span class="jsp-metric">AoE: <strong>${ed(e)}</strong></span>`));e.kb&&e.kb>0&&!e.summary.includes("KB")&&i.push(`<span class="jsp-metric">Empurr\xE3o: <strong>KB ${e.kb}</strong></span>`),this.metricsEl.innerHTML=i.join(""),this.metricsEl.style.display=i.length>0?"":"none",this.summaryEl.textContent=`Nvl ${this.level}: ${e.summary}`,this.updateHoverHint()}updateHoverHint(){if(!this.resolved)return;if(this.hoverBlockedLoS&&this.hoverTile){this.hintEl.textContent=`\u{1F9F1} (${this.hoverTile.x},${this.hoverTile.y}) bloqueado pelo Pilar de Pedra (${ut.x},${ut.y}).`;return}if(this.hoverTile&&this.hoverTile.x===ut.x&&this.hoverTile.y===ut.y){this.hintEl.textContent=`\u{1F9F1} Pilar de Pedra (${ut.x},${ut.y}) \u2014 bloqueia LoS e causa COLIS\xC3O!`;return}if(this.hoverOutOfRange&&this.hoverTile){this.hintEl.textContent=`\u2715 (${this.hoverTile.x},${this.hoverTile.y}) fora do alcance v\xE1lido (${td(this.resolved)}).`;return}let e=this.getActivePreviewTarget(),t=this.getPreviewAffectedTiles(e),a=this.computePreviewKnockbacks(e,t),n=a.find(s=>s.outcome==="ringout"),i=a.find(s=>s.outcome==="collision-prop"||s.outcome==="collision-unit"),r=Ql.some(s=>s.x===e.x&&s.y===e.y);n?this.hintEl.textContent=`\u{1F480} RING-OUT! Empurra at\xE9 o Abismo (${Xt.x},${Xt.y}) \u2014 queda fatal imediata!`:i?this.hintEl.textContent=`\u{1F4A5} COLIS\xC3O! Alvo bate contra o obst\xE1culo em (${i.to.x},${i.to.y}) e sofre dano extra!`:r&&this.hoverTile?this.hintEl.textContent=`\u25B2 Degrau Elevado (${e.x},${e.y}) \u2022 Elev +2 garante b\xF4nus de terreno alto!`:this.hoverTile?this.hintEl.textContent=Qe()?`Alvo em (${e.x},${e.y}) \u2022 Toque no tile ou em "\u25B6 Simular" para animar o impacto.`:`Alvo em (${e.x},${e.y}) \u2022 Clique no tile ou em "\u25B6 Simular" para animar o impacto.`:this.resolved&&!this.resolved.kb&&this.resolved.maxRange<=1?this.hintEl.textContent=Qe()?`Alvo adjacente em (${e.x},${e.y}) \u2022 Toque em "\u25B6 Simular" para animar o golpe.`:`Alvo adjacente em (${e.x},${e.y}) \u2022 Clique em "\u25B6 Simular" para animar o golpe.`:this.hintEl.textContent=Qe()?`Alvo padr\xE3o: (${e.x},${e.y}) \u2022 Toque em (${ut.x},${ut.y-1}) ou (${Xt.x-1},${Xt.y}) para testar Colis\xE3o/Abismo.`:`Alvo padr\xE3o: (${e.x},${e.y}) \u2022 Passe o mouse em (${ut.x},${ut.y-1}) ou (${Xt.x-1},${Xt.y}) para testar Colis\xE3o/Abismo.`}hasActiveEffects(){return this.pulseRemaining>0||this.sparks.length>0}stopLoop(){this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.lastTs=0}ensureLoop(){if(this.destroyed||this.rafId!==null||!this.hasActiveEffects())return;this.lastTs=0;let e=t=>{if(this.destroyed){this.rafId=null;return}let a=this.lastTs?Math.min(.05,(t-this.lastTs)/1e3):.016;this.lastTs=t,this.simTime+=a,this.pulseRemaining>0&&(this.pulseRemaining=Math.max(0,this.pulseRemaining-a));for(let n=this.sparks.length-1;n>=0;n--){let i=this.sparks[n];i.life-=a,i.x+=i.vx*a,i.y+=i.vy*a,i.vy+=68*a,i.life<=0&&this.sparks.splice(n,1)}this.width>0&&this.height>0&&this.canvas.offsetParent!==null&&this.drawFrame(),this.hasActiveEffects()?this.rafId=requestAnimationFrame(e):(this.rafId=null,this.lastTs=0)};this.rafId=requestAnimationFrame(e)}drawDiamond(e,t,a,n,i,r,s=1.2){let l=this.ctx,d=a/2,c=n/2;l.beginPath(),l.moveTo(e,t-c),l.lineTo(e+d,t),l.lineTo(e,t+c),l.lineTo(e-d,t),l.closePath(),l.fillStyle=i,l.fill(),r&&(l.strokeStyle=r,l.lineWidth=s,l.stroke())}drawTerrainTile(e,t,a){let n=this.ctx,i=nt(e,t,Math.max(0,a),Ie,this.cam,this.width,this.height),{sx:r,sy:s,tw:l,th:d,eh:c}=i,p=l/2,m=d/2;if(a<0){let f=n.createRadialGradient(r,s+4,2,r,s+4,l*.62);f.addColorStop(0,"rgba(6, 12, 24, 0.94)"),f.addColorStop(.75,"rgba(15, 28, 52, 0.72)"),f.addColorStop(1,"rgba(30, 58, 92, 0)"),n.fillStyle=f,n.beginPath(),n.ellipse(r,s+4,l*.56,d*.56,0,0,Math.PI*2),n.fill();return}let u=(a+1.5)*c;n.beginPath(),n.moveTo(r-p,s),n.lineTo(r,s+m),n.lineTo(r,s+m+u),n.lineTo(r-p,s+u),n.closePath(),n.fillStyle=a>=2?"#cbb78d":"#b7a47e",n.fill(),n.strokeStyle="rgba(42, 34, 28, 0.42)",n.lineWidth=.8,n.stroke(),n.beginPath(),n.moveTo(r+p,s),n.lineTo(r,s+m),n.lineTo(r,s+m+u),n.lineTo(r+p,s+u),n.closePath(),n.fillStyle=a>=2?"#606d86":"#505c74",n.fill(),n.stroke();let h=(e+t)%2===0,g=a>=2?h?"#ebe0c4":"#dfd2b1":h?"#cbd3a6":"#bec796";this.drawDiamond(r,s,l,d,g,"rgba(62, 50, 38, 0.36)",.9),a>=2&&(n.strokeStyle="rgba(255, 248, 220, 0.55)",n.lineWidth=1.2,n.beginPath(),n.moveTo(r-p+1,s),n.lineTo(r,s-m+1),n.stroke(),n.font="800 8px Inter, sans-serif",n.textAlign="center",n.fillStyle="rgba(54, 42, 24, 0.72)",n.fillText("\u25B2+2",r,s+3))}drawPillar(e,t){let a=this.ctx,n=nt(e,t,Math.max(0,this.getSimElev(e,t)),Ie,this.cam,this.width,this.height),{sx:i,sy:r,tw:s,th:l}=n;if(a.save(),a.fillStyle="rgba(18, 24, 40, 0.42)",a.beginPath(),a.ellipse(i+3,r+2,s*.28,l*.24,.15,0,Math.PI*2),a.fill(),this.pillarImg&&this.pillarImg.complete&&this.pillarImg.naturalWidth>0){let m=s*1.48,u=m*.68;a.drawImage(this.pillarImg,i-u/2,r-m*.9+l*.15,u,m),a.restore();return}let d=s*.38,c=s*.92,p=a.createLinearGradient(i-d/2,r-c,i+d/2,r);p.addColorStop(0,"#f3ebd4"),p.addColorStop(.55,"#cfc3a6"),p.addColorStop(1,"#798199"),a.fillStyle=p,a.strokeStyle="#3b332b",a.lineWidth=1.1,a.beginPath(),a.roundRect(i-d/2,r-c,d,c,3),a.fill(),a.stroke(),a.fillStyle="#fae6b1",a.beginPath(),a.roundRect(i-d*.65,r-c-3,d*1.3,6,2),a.fill(),a.stroke(),a.restore()}drawHero(e,t){let a=this.ctx,n=Math.max(0,this.getSimElev(e,t)),i=nt(e,t,n,Ie,this.cam,this.width,this.height),{sx:r,sy:s,tw:l,th:d}=i,c=.5+Math.sin(this.simTime*4.2)*.5;a.save();let p=a.createRadialGradient(r,s,2,r,s,l*.58);p.addColorStop(0,`rgba(56, 189, 248, ${.38+c*.16})`),p.addColorStop(1,"rgba(56, 189, 248, 0)"),a.fillStyle=p,a.beginPath(),a.ellipse(r,s+1,l*.52,d*.46,0,0,Math.PI*2),a.fill(),a.strokeStyle="#fde047",a.lineWidth=2,a.beginPath(),a.ellipse(r,s+1,l*.36,d*.32,0,0,Math.PI*2),a.stroke();let m=r+l*.31,u=s+d*.31;a.fillStyle="#fde047",a.strokeStyle="#1e293b",a.lineWidth=1,a.beginPath(),a.moveTo(m+5,u+2),a.lineTo(m-2,u-3),a.lineTo(m-3,u+4),a.closePath(),a.fill(),a.stroke();let h=Math.sin(this.simTime*3.1)*1.4;if(this.heroImg&&this.heroImg.complete&&this.heroImg.naturalWidth>0){let g=l*1.08;a.drawImage(this.heroImg,r-g/2,s-g*.86+d*.14+h,g,g)}else{let g=l*.24,f=s-g*1.35+h;a.fillStyle="#1d4ed8",a.strokeStyle="#fef08a",a.lineWidth=1.8,a.beginPath(),a.moveTo(r,f-g*1.25),a.lineTo(r+g,f+g*.75),a.lineTo(r-g,f+g*.75),a.closePath(),a.fill(),a.stroke(),a.fillStyle="#38bdf8",a.beginPath(),a.arc(r,f-g*1.05,g*.55,0,Math.PI*2),a.fill(),a.stroke()}a.restore()}drawDummy(e,t,a,n){let i=this.ctx,r=Math.max(0,this.getSimElev(e,t)),s=nt(e,t,r,Ie,this.cam,this.width,this.height),l=s.sx+a,{sy:d,tw:c,th:p}=s;i.save(),i.fillStyle="rgba(22, 26, 40, 0.30)",i.beginPath(),i.ellipse(s.sx+2,d+2,c*.24,p*.22,.15,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(248, 113, 113, 0.78)",i.lineWidth=1.6,i.beginPath(),i.ellipse(s.sx,d+1,c*.34,p*.3,0,0,Math.PI*2),i.stroke();let m=7,u=Math.sin(this.simTime*5.2)*3.2;if(this.harpyImg&&this.harpyImg.complete&&this.harpyImg.naturalWidth>0){let x=c*1.1;i.save(),i.translate(l,d-m+u+p*.14),i.scale(-1,1),i.drawImage(this.harpyImg,-x/2,-x*.86,x,x),i.restore()}else{let x=c*.24,j=d-x*1.5-m+u;i.fillStyle="#9333ea",i.strokeStyle="#fda4af",i.lineWidth=1.6,i.beginPath(),i.arc(l,j,x*.75,0,Math.PI*2),i.fill(),i.stroke()}n>.02&&(i.fillStyle=`rgba(255, 251, 235, ${n})`,i.beginPath(),i.arc(l,d-c*.44,c*.34,0,Math.PI*2),i.fill());let h=nt(Se.x,Se.y,Math.max(0,this.getSimElev(Se.x,Se.y)),Ie,this.cam,this.width,this.height);i.font="800 8.5px Inter, sans-serif",i.textAlign="center";let g="Harpia Alvo",f=i.measureText(g).width+10,b=14,y=h.sx+c*.54+f/2,k=Math.min(this.width-f/2-6,Math.max(s.sx+c*.24,y)),T=Math.max(6,d-c*1.16-m+u-b);i.fillStyle="rgba(28, 16, 28, 0.90)",i.strokeStyle="rgba(253, 164, 175, 0.80)",i.lineWidth=1,i.beginPath(),i.roundRect(k-f/2,T,f,b,4),i.fill(),i.stroke(),i.fillStyle="#ffe4e6",i.fillText(g,k,T+10),i.restore()}drawFrame(){if(this.destroyed)return;let e=this.ctx;e.clearRect(0,0,this.width,this.height);let t=e.createRadialGradient(this.width*.16,this.height*.1,4,this.width*.16,this.height*.1,this.width*.75);t.addColorStop(0,"rgba(255, 232, 168, 0.18)"),t.addColorStop(1,"rgba(255, 232, 168, 0)"),e.fillStyle=t,e.fillRect(0,0,this.width,this.height);let a=this.resolved,n=a?this.isSupportSkill(a):!1,i=this.getActivePreviewTarget(),r=a?this.getPreviewAffectedTiles(i):[],s=new Set(r.map(g=>aa(g.x,g.y))),l=a?this.computePreviewKnockbacks(i,r):[],d=Math.sin(this.simTime*5.2);this.drawTerrainTile(Xt.x,Xt.y,-1);for(let g=0;g<=(Ie-1)*2;g++)for(let f=0;f<Ie;f++){let b=g-f;if(b<0||b>=Ie)continue;let y=this.getSimElev(f,b);if(y<0||(this.drawTerrainTile(f,b,y),!a))continue;let k=nt(f,b,y,Ie,this.cam,this.width,this.height),T=aa(f,b),x=this.validSet.has(T),j=s.has(T);if(x&&this.drawDiamond(k.sx,k.sy,k.tw*.86,k.th*.86,n?"rgba(74, 222, 128, 0.30)":"rgba(56, 189, 248, 0.32)",n?"rgba(187, 247, 208, 0.92)":"rgba(186, 230, 253, 0.92)",1.4),j){let M=.88+d*.03;this.drawDiamond(k.sx,k.sy,k.tw*M,k.th*M,n?"rgba(52, 211, 153, 0.44)":"rgba(249, 115, 22, 0.44)",n?"#a7f3d0":"#fef08a",2)}this.hoverTile&&this.hoverTile.x===f&&this.hoverTile.y===b&&this.drawDiamond(k.sx,k.sy,k.tw*.92,k.th*.92,x?"rgba(255, 251, 235, 0.34)":"rgba(248, 113, 113, 0.22)",x?"#ffffff":"rgba(252, 165, 165, 0.88)",2)}{let g=nt(Xt.x,Xt.y,-1,Ie,this.cam,this.width,this.height),f=.5+Math.sin(this.simTime*4.5)*.5;e.save(),e.setLineDash([4,3]),this.drawDiamond(g.sx,g.sy,g.tw*.84,g.th*.84,"rgba(15, 23, 42, 0.32)",`rgba(248, 113, 113, ${.65+f*.3})`,1.5),e.setLineDash([]),e.font="800 8.5px Inter, sans-serif",e.textAlign="center",e.strokeStyle="rgba(10, 14, 24, 0.9)",e.lineWidth=2.5,e.strokeText("ABISMO",g.sx,g.sy+4),e.fillStyle="#fecaca",e.fillText("ABISMO",g.sx,g.sy+4),e.restore()}let c=this.pulseRemaining>0?1-this.pulseRemaining/this.pulseDuration:0,p=s.has(aa(this.dummyCoord.x,this.dummyCoord.y)),m=p&&c>.25&&c<.72?Math.sin(c*58)*3.5*(1-c):0,u=p&&c>.22&&c<.48?Math.sin((c-.22)/.26*Math.PI)*.72:0;for(let g=0;g<=(Ie-1)*2;g++)for(let f=0;f<Ie;f++){let b=g-f;b<0||b>=Ie||(f===ut.x&&b===ut.y&&this.drawPillar(f,b),f===Se.x&&b===Se.y&&this.drawHero(f,b),f===this.dummyCoord.x&&b===this.dummyCoord.y&&this.drawDummy(f,b,m,u))}if(this.hoverBlockedLoS&&this.hoverTile){let g=nt(Se.x,Se.y,Math.max(0,this.getSimElev(Se.x,Se.y)),Ie,this.cam,this.width,this.height),f=nt(ut.x,ut.y,0,Ie,this.cam,this.width,this.height),b=nt(this.hoverTile.x,this.hoverTile.y,Math.max(0,this.getSimElev(this.hoverTile.x,this.hoverTile.y)),Ie,this.cam,this.width,this.height);e.save(),e.strokeStyle="rgba(248, 113, 113, 0.85)",e.lineWidth=2,e.setLineDash([5,4]),e.beginPath(),e.moveTo(g.sx,g.sy-8),e.lineTo(f.sx,f.sy-14),e.stroke(),e.strokeStyle="rgba(148, 163, 184, 0.45)",e.beginPath(),e.moveTo(f.sx,f.sy-14),e.lineTo(b.sx,b.sy-6),e.stroke(),e.setLineDash([]),e.font="800 9.5px Inter, sans-serif",e.textAlign="center";let y="BLOQUEADO!",k=e.measureText(y).width+10;e.fillStyle="rgba(36, 14, 18, 0.92)",e.strokeStyle="#f87171",e.lineWidth=1.2,e.beginPath(),e.roundRect(f.sx-k/2,f.sy-f.tw*1.15,k,16,5),e.fill(),e.stroke(),e.fillStyle="#fecaca",e.fillText(y,f.sx,f.sy-f.tw*1.15+11.2),e.restore()}let h=Math.max(.58,this.cam.tileW/54);for(let g of l){let f=Math.max(0,this.getSimElev(g.from.x,g.from.y)),b=nt(g.from.x,g.from.y,f,Ie,this.cam,this.width,this.height),y=g.destElev<0?nt(g.to.x,g.to.y,Math.max(0,f-1),Ie,this.cam,this.width,this.height):nt(g.to.x,g.to.y,Math.max(0,g.destElev),Ie,this.cam,this.width,this.height),k=a?va(this.simState.units[0],a):1,T=g.outcome==="ringout"?"RING-OUT!":g.outcome==="collision-prop"||g.outcome==="collision-unit"?"COLIS\xC3O!":g.outcome==="fall-drop"?`KB ${k} \u2022 \u2193`:`KB ${k}`;Xi(e,{sx:b.sx,sy:b.sy-6},{sx:y.sx,sy:y.sy-6},g.outcome,T,this.simTime,h)}if(this.pulseRemaining>0&&a&&this.drawSimulationPulse(c,a,i,r,n),this.sparks.length>0){e.save();for(let g of this.sparks)e.globalAlpha=Math.max(0,g.life/g.max),e.fillStyle=g.color,e.beginPath(),e.arc(g.x,g.y,g.size,0,Math.PI*2),e.fill();e.restore()}}drawSimulationPulse(e,t,a,n,i){let r=this.ctx,s=nt(Se.x,Se.y,0,Ie,this.cam,this.width,this.height),l=nt(a.x,a.y,Math.max(0,this.getSimElev(a.x,a.y)),Ie,this.cam,this.width,this.height),d=i?"#6ee7b7":t.color||"#fde047";if(r.save(),(a.x!==Se.x||a.y!==Se.y)&&e<.42){let p=Math.min(1,e/.32),m=t.arcShot?Math.sin(p*Math.PI)*38:0,u=s.sx+(l.sx-s.sx)*p,h=s.sy-10+(l.sy-s.sy)*p-m;r.strokeStyle=d,r.lineWidth=3,r.globalAlpha=.85*(1-e/.42),r.beginPath(),r.moveTo(s.sx,s.sy-10),t.arcShot?r.quadraticCurveTo((s.sx+l.sx)/2,Math.min(s.sy,l.sy)-44,u,h):r.lineTo(u,h),r.stroke(),r.fillStyle="#fffbeb",r.beginPath(),r.arc(u,h,4.2,0,Math.PI*2),r.fill()}let c=Math.max(0,Math.min(1,(e-.14)/.86));if(c>0){let p=(1-c)*.9;for(let m of n){let u=Math.max(0,this.getSimElev(m.x,m.y)),h=nt(m.x,m.y,u,Ie,this.cam,this.width,this.height),g=h.tw*(.18+c*.44),f=h.th*(.18+c*.44);r.globalAlpha=p,r.strokeStyle=d,r.lineWidth=2.4*(1-c*.5),r.beginPath(),r.ellipse(h.sx,h.sy,g,f,0,0,Math.PI*2),r.stroke()}}r.restore()}};var nd="juno-charsheet-css",Na="junoCharacterSheetOverlay",za=[{id:"overview",icon:"\u{1F464}",short:"Retrato",label:"Vis\xE3o Geral"},{id:"equipment",icon:"\u2694",short:"Itens",label:"Itens & Equipamentos"},{id:"cards",icon:"\u{1F0CF}",short:"Cartas",label:"Cartas (3 Slots)"},{id:"skills",icon:"\u2726",short:"Skills",label:"Skills & Evolu\xE7\xF5es"},{id:"preview",icon:"\u{1F441}",short:"Tiles",label:"Preview de Tiles"}],xo=["mainHand","offHand","armor"],Pa={mainHand:"M\xE3o Principal",offHand:"M\xE3o Secund\xE1ria",armor:"Armadura"},Kc={weapon1h:"Arma 1M",weapon2h:"Arma 2M",shield:"Escudo",armor:"Armadura"},Xc={guardian:"\u{1F6E1} Guardi\xE3o",tactical:"\u{1F3AF} T\xE1tico",aggressive:"\u2694 Agressivo",support:"\u271A Suporte"},id={epic:4,rare:3,uncommon:2,common:1},Yc=[{key:"maxHp",label:"HP"},{key:"atk",label:"ATK"},{key:"matk",label:"MATK"},{key:"rangedAtk",label:"DIST"},{key:"def",label:"DEF"},{key:"mdef",label:"DEFM"},{key:"spd",label:"Vel"},{key:"maxPm",label:"PM"},{key:"jump",label:"Salto"},{key:"critPct",label:"CRIT",suffix:"%"},{key:"evasionPct",label:"ESQ",suffix:"%"},{key:"vsFlyingBonusPct",label:"Luz vs Voador",format:o=>`+${o}% Luz vs Voador`},{key:"turn1BonusPm",label:"PM Turno 1",format:o=>`+${o} PM Turno 1`},{key:"regenPerTurn",label:"Regen",format:o=>`Regen +${o} HP/t`},{key:"startShield",label:"Escudo Inicial",format:o=>`Escudo Inicial +${o}`},{key:"collisionBonusPct",label:"Colis\xE3o",format:o=>`+${o}% Colis\xE3o`},{key:"collisionDmgRedPct",label:"Res. Colis\xE3o",format:o=>`-${o}% Dano Colis\xE3o`},{key:"kbBonus",label:"Empurr\xE3o",format:o=>`+${o} KB Melee`},{key:"backstabBonusPct",label:"Costas",format:o=>`+${o}% Costas`},{key:"highGroundBonusPct",label:"Terreno Alto",format:o=>`+${o}% Terreno Alto`},{key:"healBonusPct",label:"Cura",format:o=>`+${o}% Cura`},{key:"elemDmgPct",label:"Elemental",format:o=>`+${o}% Elemental`},{key:"furyGainPct",label:"F\xFAria",format:o=>`+${o}% F\xFAria`}],sd=[{key:"maxHp",label:"HP"},{key:"atk",label:"ATK"},{key:"matk",label:"MATK"},{key:"rangedAtk",label:"DIST"},{key:"def",label:"DEF"},{key:"mdef",label:"DEFM"},{key:"spd",label:"VEL"},{key:"critPct",label:"CRIT%",suffix:"%"},{key:"evasionPct",label:"ESQ%",suffix:"%"}],Zc=[{key:"maxHp",label:"HP"},{key:"atk",label:"ATK"},{key:"matk",label:"MATK"},{key:"rangedAtk",label:"DIST"},{key:"def",label:"DEF"},{key:"mdef",label:"DEFM"},{key:"spd",label:"VEL"},{key:"maxPm",label:"PM"},{key:"jump",label:"Salto"},{key:"critPct",label:"CRIT",suffix:"%"},{key:"evasionPct",label:"ESQ",suffix:"%"},{key:"startShield",label:"Esc.Inic"},{key:"regenPerTurn",label:"Regen"},{key:"vsFlyingBonusPct",label:"vs Voador",suffix:"%"},{key:"collisionBonusPct",label:"Colis\xE3o",suffix:"%"},{key:"collisionDmgRedPct",label:"Res.Col",suffix:"%"},{key:"kbBonus",label:"KB"},{key:"backstabBonusPct",label:"Costas",suffix:"%"},{key:"highGroundBonusPct",label:"Alt",suffix:"%"},{key:"healBonusPct",label:"Cura",suffix:"%"},{key:"elemDmgPct",label:"Elem",suffix:"%"},{key:"furyGainPct",label:"F\xFAria",suffix:"%"},{key:"turn1BonusPm",label:"PM T1"}];function Jc(o){return{str:o.str,agi:o.agi,vit:o.vit,int:o.int,dex:o.dex,luk:o.luk}}function Qc(o,e){return oa.every(t=>o[t]===e[t])}function ci(o){let e=Object.keys(o.save.heroes),t=["h1","h2","h3","h4","h5"];return[...t.filter(a=>e.includes(a)),...e.filter(a=>!t.includes(a))]}function ep(o,e){let t=o.indexOf(e),a=t>=0?t+1:1;return`N\xBA ${String(a).padStart(2,"0")}`}function ds(o,e=6){let t=[];for(let a of Yc){let n=o[a.key];if(!(typeof n!="number"||n===0)){if(a.format)t.push(a.format(n));else{let i=n>0?"+":"";t.push(`${i}${n}${a.suffix??""} ${a.label}`)}if(t.length>=e)break}}return t}function od(o,e){if(o.isPassive)return"\u25C8 Passiva (0 PA)";let t=o.selfCastOnly&&e.maxRange===0?"Pr\xF3prio":e.minRange===e.maxRange?`Alc ${e.minRange}`:`Alc ${e.minRange}\u2013${e.maxRange}`;return`\u25C6 ${o.isUltimate?"100% F\xFAria":`${e.pa} PA`} \u2022 ${t}`}function tp(o,e,t,a){let n=o.save.heroes[e],i=wt[t.defId];if(!n||!i)return null;let r=o.state.stage.spawns.find(p=>p.id===e),s=Ut(e,n,r,o.save.ownedEquipment),l={mainHand:n.equipped?.mainHand??null,offHand:n.equipped?.offHand??null,armor:n.equipped?.armor??null};i.kind==="weapon2h"?(l.mainHand=t.instanceId,l.offHand=null):a==="offHand"?(Pt(l.mainHand,o.save.ownedEquipment)?.def.kind==="weapon2h"&&(l.mainHand=null),l.mainHand===t.instanceId&&(l.mainHand=null),l.offHand=t.instanceId):a==="mainHand"?(l.offHand===t.instanceId&&(l.offHand=null),l.mainHand=t.instanceId):l.armor=t.instanceId;let d=Ut(e,{...n,equipped:l},r,o.save.ownedEquipment),c={};for(let p of Object.keys(s))c[p]=d[p]-s[p];return c}function rd(o,e){if(!o.save.heroes[e])return[];let a=vt[e]??"swordsman",n=ct[a],i=o.getHeroClass(e),r=new Set,s=[],l=(d,c)=>{if(!d||r.has(d))return;let p=o.getSkillDef(d)??we[d];!p||p.isUltimate||(r.add(d),s.push({id:d,source:c}))};n&&(n.skills.forEach(d=>l(d,"tier1")),l(n.passiveId,"tier1")),i&&i.id!==n?.id&&(i.skills.forEach(d=>l(d,"tier2")),l(i.passiveId,"tier2"));for(let d of o.getHeroSkillPool(e))l(d,"learned");return s}var ap=`
/* \u2500\u2500 Cr\xF4nicas de Juno: Tela 4 \u2014 Ficha & Invent\xE1rio (Tactics Ogre \xD7 RO) \u2500\u2500 */
#${Na} {
  position: fixed;
  inset: 0;
  z-index: 62;
  display: flex;
  align-items: stretch;
  justify-content: center;
  background:
    radial-gradient(ellipse at 50% 8%, rgba(68, 104, 164, 0.28) 0%, rgba(10, 16, 28, 0.95) 68%),
    linear-gradient(180deg, rgba(13, 20, 35, 0.98), rgba(8, 13, 23, 0.99));
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  color: var(--juno-text, #f8f5ec);
  font-family: var(--juno-font-sans, "Segoe UI", "Inter", system-ui, -apple-system, sans-serif);
  overflow: hidden;
}

#${Na}.hidden {
  display: none !important;
}

#${Na} *,
#${Na} *::before,
#${Na} *::after {
  box-sizing: border-box;
}

#${Na} :where(button, [tabindex]):focus-visible {
  outline: 2px solid var(--juno-gold-vivid, #fde047);
  outline-offset: 2px;
}

.jcs-font-title {
  font-family: var(--juno-font-title, Georgia, "Cinzel", "Times New Roman", serif);
}

.jcs-shell {
  width: min(1480px, 100%);
  height: 100dvh;
  margin: 0 auto;
  padding: 8px 14px;
  display: grid;
  grid-template-rows: auto minmax(0, 1fr) auto;
  gap: 8px;
  position: relative;
}

.jcs-scroll {
  overflow-y: auto;
  scrollbar-gutter: stable;
  overscroll-behavior: contain;
}

.jcs-card {
  background: var(--juno-panel, linear-gradient(155deg, rgba(22, 33, 54, 0.96), rgba(11, 17, 30, 0.98)));
  border: 1px solid rgba(223, 195, 125, 0.44);
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.46), inset 0 1px 0 rgba(255, 245, 214, 0.1);
  border-radius: 12px;
}

/* \u2500\u2500 HEADER \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.jcs-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 6px 12px;
  background: linear-gradient(90deg, rgba(29, 43, 68, 0.95) 0%, rgba(18, 28, 46, 0.97) 55%, rgba(27, 39, 61, 0.95) 100%);
  border: 1px solid rgba(229, 201, 132, 0.58);
  border-radius: 12px;
  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.42), inset 0 1px 0 rgba(255, 244, 210, 0.14);
}

.jcs-head-hero {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.jcs-sprite-pedestal {
  width: 48px;
  height: 48px;
  border-radius: 10px;
  background: radial-gradient(circle at 50% 62%, rgba(250, 227, 162, 0.24), rgba(12, 18, 32, 0.92) 72%);
  border: 1.5px solid rgba(229, 201, 132, 0.72);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  overflow: hidden;
}

.jcs-sprite-pedestal img {
  display: block;
  width: 42px;
  height: 42px;
  object-fit: contain;
  filter: drop-shadow(0 3px 6px rgba(0, 0, 0, 0.75));
}

.jcs-head-titles {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}

.jcs-head-title-row {
  display: flex;
  align-items: center;
  gap: 7px;
  flex-wrap: wrap;
}

.jcs-hero-num {
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.08em;
  color: #17141d;
  background: linear-gradient(135deg, #fae3a2, #cfa044);
  padding: 2px 7px;
  border-radius: 4px;
}

.jcs-hero-name {
  margin: 0;
  font-size: 18px;
  font-weight: 700;
  color: #fff6dc;
  letter-spacing: 0.02em;
  line-height: 1.1;
  white-space: nowrap;
}

.jcs-tier-badge {
  font-size: 10px;
  font-weight: 800;
  padding: 2px 7px;
  border-radius: 999px;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.jcs-tier-badge.t1 {
  background: rgba(56, 189, 248, 0.16);
  border: 1px solid rgba(125, 211, 252, 0.55);
  color: #bae6fd;
}

.jcs-tier-badge.t2 {
  background: rgba(250, 204, 21, 0.18);
  border: 1px solid rgba(253, 224, 71, 0.72);
  color: #fef08a;
}

.jcs-head-sub-row {
  display: flex;
  align-items: center;
  gap: 9px;
  flex-wrap: wrap;
  font-size: 11px;
  color: #cbd5e1;
}

.jcs-lvl-pill {
  font-weight: 800;
  color: #fde68a;
}

.jcs-xp-wrap {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.jcs-xp-track {
  width: 112px;
  height: 7px;
  border-radius: 999px;
  background: rgba(8, 12, 22, 0.92);
  border: 1px solid rgba(223, 195, 125, 0.42);
  overflow: hidden;
}

.jcs-xp-fill {
  height: 100%;
  background: linear-gradient(90deg, #b45309, #facc15 65%, #fef08a);
  transition: width 0.25s ease;
}

.jcs-xp-txt {
  font-size: 10px;
  font-weight: 700;
  color: #e2e8f0;
  font-variant-numeric: tabular-nums;
}

.jcs-head-stats {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}

.jcs-stat-chip {
  padding: 4px 10px;
  border-radius: 8px;
  background: rgba(11, 17, 30, 0.82);
  border: 1px solid rgba(223, 195, 125, 0.36);
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 54px;
  line-height: 1.1;
}

.jcs-stat-chip span {
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 0.06em;
  color: #dfc37d;
  text-transform: uppercase;
}

.jcs-stat-chip strong {
  font-size: 13px;
  font-weight: 800;
  color: #fff8e7;
  font-variant-numeric: tabular-nums;
  margin-top: 2px;
}

.jcs-head-right {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.jcs-gold-pill {
  padding: 6px 10px;
  border-radius: 999px;
  background: rgba(14, 21, 36, 0.86);
  border: 1px solid rgba(250, 204, 21, 0.45);
  font-size: 11.5px;
  font-weight: 800;
  color: #fde68a;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}

.jcs-back-btn {
  min-height: 34px;
  padding: 0 14px;
  font-size: 12.5px;
  white-space: nowrap;
}

/* \u2500\u2500 MAIN 3-STRIP BODY (COMPACT RAIL + WIDE CENTER + CLEAN RIGHT STATS) \u2500\u2500 */
.jcs-body {
  display: grid;
  grid-template-columns: 100px minmax(0, 1fr) 296px;
  gap: 10px;
  min-height: 0;
  min-width: 0;
}

/* 1. COMPACT LEFT VERTICAL TAB RAIL */
.jcs-rail {
  padding: 8px 6px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-height: 0;
}

.jcs-tablist {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.jcs-tab-btn {
  position: relative;
  width: 100%;
  min-height: 62px;
  padding: 8px 5px;
  border-radius: 10px;
  border: 1px solid rgba(148, 163, 184, 0.24);
  background: rgba(12, 18, 32, 0.8);
  color: #cfd9e8;
  font-size: 11px;
  font-weight: 700;
  text-align: center;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  transition: background 0.14s, border-color 0.14s, color 0.14s;
}

.jcs-tab-btn:hover {
  background: rgba(34, 49, 76, 0.88);
  border-color: rgba(223, 195, 125, 0.56);
  color: #fff8e7;
}

.jcs-tab-btn[aria-selected="true"] {
  background: linear-gradient(160deg, rgba(164, 114, 24, 0.42), rgba(30, 45, 72, 0.95));
  border-color: #fae3a2;
  color: #fffbeb;
}

.jcs-tab-btn[aria-selected="true"]::before {
  content: "";
  position: absolute;
  inset-block: 8px;
  inset-inline-start: 3px;
  border-inline-start: 3px solid #fde047;
  border-radius: 2px;
}

.jcs-tab-ico {
  font-size: 18px;
  line-height: 1;
}

.jcs-tab-lbl {
  line-height: 1.15;
  letter-spacing: 0.01em;
}

.jcs-rail-badge {
  position: absolute;
  top: 4px;
  right: 4px;
  font-size: 8.5px;
  font-weight: 800;
  line-height: 1;
  padding: 2px 5px;
  border-radius: 999px;
  background: rgba(15, 23, 42, 0.92);
  border: 1px solid rgba(158, 176, 201, 0.35);
  color: #9eb0c9;
  font-variant-numeric: tabular-nums;
}

.jcs-rail-badge.pts {
  background: #f59e0b;
  border-color: #fef08a;
  color: #17141d;
}

.jcs-rail-badge.evo {
  background: #10b981;
  border-color: #6ee7b7;
  color: #052e16;
}

/* SHARED PANEL STRUCTURE */
.jcs-col {
  display: flex;
  flex-direction: column;
  min-height: 0;
  min-width: 0;
  overflow: hidden;
}

.jcs-sec-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-bottom: 4px;
  border-bottom: 1px solid rgba(223, 195, 125, 0.26);
}

.jcs-sec-title {
  margin: 0;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #fae3a2;
}

.jcs-sec-meta {
  font-size: 10.5px;
  font-weight: 700;
  color: #93c5fd;
  font-variant-numeric: tabular-nums;
}

/* 2. WIDE CENTER PANEL */
.jcs-center-head {
  padding: 8px 14px 7px;
  border-bottom: 1px solid rgba(223, 195, 125, 0.28);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  background: rgba(14, 22, 38, 0.55);
  flex-shrink: 0;
}

.jcs-center-title {
  margin: 0;
  font-size: 15.5px;
  font-weight: 700;
  color: #fce29d;
}

.jcs-center-sub {
  font-size: 11px;
  color: #9eb0c9;
}

.jcs-center-scroll {
  flex: 1;
  min-height: 0;
  padding: 10px 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

/* Action & Pill Buttons */
.jcs-pill-btn {
  min-height: 28px;
  padding: 4px 10px;
  border-radius: 999px;
  border: 1px solid rgba(223, 195, 125, 0.36);
  background: rgba(13, 20, 34, 0.86);
  color: #d6deeb;
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
  transition: border-color 0.12s, background 0.12s, color 0.12s;
}

.jcs-pill-btn:hover {
  border-color: #fde68a;
  color: #fff;
}

.jcs-pill-btn.active {
  background: linear-gradient(135deg, rgba(196, 134, 24, 0.88), rgba(124, 74, 16, 0.94));
  border-color: #fef08a;
  color: #fffbeb;
}

.jcs-action-btn {
  min-height: 30px;
  padding: 5px 11px;
  border-radius: 8px;
  border: 1px solid rgba(223, 195, 125, 0.58);
  background: linear-gradient(160deg, rgba(34, 50, 78, 0.94), rgba(16, 26, 44, 0.98));
  color: #fae8be;
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  white-space: nowrap;
  transition: filter 0.12s, border-color 0.12s, transform 0.1s;
}

.jcs-action-btn:hover:not(:disabled) {
  filter: brightness(1.16);
  border-color: #fef08a;
}

.jcs-action-btn.primary {
  background: linear-gradient(180deg, #fae094, #cf9122);
  border-color: #fef3c7;
  color: #17141d;
  font-weight: 800;
}

.jcs-action-btn.emerald {
  background: linear-gradient(180deg, #34d399, #059669);
  border-color: #6ee7b7;
  color: #052e16;
  font-weight: 800;
}

.jcs-action-btn.danger {
  background: rgba(127, 29, 29, 0.56);
  border-color: rgba(248, 113, 113, 0.56);
  color: #fecaca;
}

.jcs-action-btn:disabled {
  opacity: 0.42;
  cursor: not-allowed;
}

.jcs-link-btn {
  border: none;
  background: transparent;
  padding: 2px 6px;
  border-radius: 6px;
  color: #93c5fd;
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
}

.jcs-link-btn:hover {
  color: #fef08a;
  background: rgba(223, 195, 125, 0.12);
}

.jcs-clear-btn {
  width: 24px;
  height: 24px;
  min-width: 24px;
  min-height: 24px;
  border-radius: 6px;
  border: 1px solid rgba(248, 113, 113, 0.42);
  background: rgba(127, 29, 29, 0.34);
  color: #fecaca;
  font-size: 13px;
  font-weight: 800;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: background 0.12s, border-color 0.12s;
}

.jcs-clear-btn:hover {
  background: rgba(185, 28, 28, 0.72);
  border-color: #fca5a5;
}

.jcs-mini-icon-btn {
  width: 24px;
  height: 24px;
  min-width: 24px;
  min-height: 24px;
  border-radius: 6px;
  border: 1px solid rgba(148, 163, 184, 0.4);
  background: rgba(24, 36, 58, 0.88);
  color: #dbeafe;
  font-size: 11px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.jcs-mini-icon-btn:hover {
  border-color: #fde047;
  color: #fffbeb;
}

/* \u2500\u2500 OVERVIEW TAB \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.jcs-ov-hero {
  display: grid;
  grid-template-columns: 152px minmax(0, 1fr);
  gap: 14px;
  align-items: stretch;
  padding: 10px 12px;
  border-radius: 12px;
  background:
    radial-gradient(circle at 22% 30%, rgba(250, 227, 162, 0.14), transparent 58%),
    rgba(10, 16, 28, 0.76);
  border: 1px solid rgba(223, 195, 125, 0.36);
}

.jcs-portrait-frame {
  position: relative;
  border-radius: 11px;
  overflow: hidden;
  border: 2px solid rgba(235, 208, 138, 0.76);
  background: #10192b;
  aspect-ratio: 3 / 4;
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.52);
}

.jcs-portrait-frame img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.jcs-portrait-emblem {
  position: absolute;
  bottom: 7px;
  left: 7px;
  padding: 3px 8px;
  border-radius: 999px;
  background: rgba(11, 17, 30, 0.9);
  border: 1px solid rgba(235, 208, 138, 0.65);
  font-size: 10.5px;
  font-weight: 800;
  color: #fde68a;
}

.jcs-ov-identity {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
}

.jcs-ov-head-row {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}

.jcs-style-badge {
  font-size: 10.5px;
  font-weight: 700;
  padding: 4px 9px;
  border-radius: 999px;
  background: rgba(15, 23, 42, 0.86);
  border: 1px solid rgba(223, 195, 125, 0.36);
  color: #fde68a;
  white-space: nowrap;
}

.jcs-parchment-note {
  padding: 8px 11px;
  border-radius: 9px;
  background: linear-gradient(145deg, rgba(244, 232, 198, 0.1), rgba(223, 195, 125, 0.04));
  border-left: 3px solid #dfc37d;
  font-size: 12px;
  line-height: 1.42;
  color: #f3ebd3;
}

.jcs-role-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}

.jcs-ov-dashboard {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  align-items: start;
}

.jcs-ov-box {
  padding: 9px 10px;
  border-radius: 11px;
  background: rgba(10, 16, 28, 0.72);
  border: 1px solid rgba(223, 195, 125, 0.28);
  display: flex;
  flex-direction: column;
  gap: 7px;
  min-width: 0;
}

/* \u2500\u2500 SHARED SLOT CARDS (OVERVIEW + ITEMS + CARDS) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.jcs-slots-stack {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.jcs-slots-grid-3 {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}

.jcs-slot-card {
  position: relative;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 5px 7px;
  border-radius: 9px;
  background: rgba(12, 19, 33, 0.9);
  border: 1px solid rgba(223, 195, 125, 0.28);
  min-width: 0;
  transition: border-color 0.14s, background 0.14s;
}

.jcs-slot-card:hover {
  border-color: rgba(250, 227, 162, 0.62);
}

.jcs-slot-card.focused {
  border-color: #fde047;
  background: linear-gradient(155deg, rgba(44, 60, 90, 0.72), rgba(14, 22, 38, 0.95));
  box-shadow: 0 0 12px rgba(250, 204, 21, 0.16);
}

.jcs-slot-card.locked-2h {
  border-style: dashed;
  border-color: rgba(148, 163, 184, 0.36);
  background: rgba(12, 18, 30, 0.56);
}

.jcs-slot-main-btn {
  flex: 1;
  min-width: 0;
  border: none;
  background: transparent;
  padding: 0;
  color: inherit;
  text-align: left;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
}

.jcs-slot-ico {
  width: 32px;
  height: 32px;
  border-radius: 7px;
  background: rgba(20, 30, 48, 0.96);
  border: 1px solid rgba(223, 195, 125, 0.45);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  flex-shrink: 0;
}

.jcs-slot-body {
  flex: 1;
  min-width: 0;
}

.jcs-slot-kicker {
  font-size: 9.5px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #9eb0c9;
  display: flex;
  align-items: center;
  gap: 5px;
  flex-wrap: wrap;
}

.jcs-rarity-tag {
  font-size: 8.5px;
  font-weight: 800;
  padding: 1px 5px;
  border-radius: 4px;
  background: rgba(15, 23, 42, 0.92);
  border: 1px solid currentColor;
}

.jcs-slot-name {
  font-size: 12px;
  font-weight: 700;
  color: #f8f5ec;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  margin-top: 1px;
}

.jcs-slot-sub {
  font-size: 10px;
  color: #b4c2d6;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  margin-top: 1px;
}

/* Loadout Rows in Overview */
.jcs-loadout-list {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.jcs-loadout-row {
  display: flex;
  align-items: center;
  gap: 5px;
  min-height: 31px;
  padding: 3px 7px;
  border-radius: 8px;
  background: rgba(12, 19, 33, 0.9);
  border: 1px solid rgba(223, 195, 125, 0.28);
  font-size: 11px;
  transition: border-color 0.12s;
}

.jcs-loadout-row:hover {
  border-color: rgba(250, 227, 162, 0.62);
}

.jcs-loadout-row.empty {
  border-style: dashed;
  border-color: rgba(148, 163, 184, 0.28);
  color: #7e8fa8;
}

.jcs-loadout-row.ult {
  margin-top: 2px;
  background: linear-gradient(90deg, rgba(164, 102, 18, 0.32), rgba(14, 22, 38, 0.94));
  border-color: rgba(250, 204, 21, 0.62);
}

.jcs-loadout-row.ult.locked {
  background: rgba(12, 18, 30, 0.62);
  border-style: dashed;
  border-color: rgba(148, 163, 184, 0.35);
  color: #94a3b8;
}

.jcs-loadout-main {
  flex: 1;
  min-width: 0;
  border: none;
  background: transparent;
  padding: 0;
  color: inherit;
  text-align: left;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
}

.jcs-slot-idx {
  font-size: 9.5px;
  font-weight: 800;
  color: #dfc37d;
  width: 20px;
  flex-shrink: 0;
}

/* \u2500\u2500 EQUIPMENT & CARDS PANELS \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.jcs-rule-banner {
  padding: 7px 10px;
  border-radius: 8px;
  background: rgba(15, 23, 42, 0.78);
  border: 1px solid rgba(125, 211, 252, 0.36);
  font-size: 11px;
  color: #dbeafe;
  line-height: 1.35;
}

.jcs-rule-banner.warn {
  background: rgba(180, 83, 9, 0.22);
  border-color: rgba(251, 191, 36, 0.55);
  color: #fde68a;
}

.jcs-filter-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
}

.jcs-filter-group {
  display: flex;
  align-items: center;
  gap: 5px;
  flex-wrap: wrap;
}

.jcs-item-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.jcs-cards-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.jcs-item-row {
  padding: 9px 11px;
  border-radius: 10px;
  background: rgba(12, 19, 34, 0.9);
  border: 1px solid rgba(148, 163, 184, 0.28);
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.jcs-item-row.equipped {
  border-color: #fde047;
  background: linear-gradient(155deg, rgba(46, 62, 92, 0.56), rgba(14, 22, 38, 0.92));
}

.jcs-item-row.incompat {
  opacity: 0.62;
}

.jcs-item-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
}

.jcs-item-ident {
  display: flex;
  align-items: center;
  gap: 9px;
  min-width: 0;
  flex: 1;
}

.jcs-item-ico {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  background: rgba(20, 31, 50, 0.95);
  border: 1px solid rgba(223, 195, 125, 0.48);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  flex-shrink: 0;
}

.jcs-item-title {
  font-size: 12.5px;
  font-weight: 800;
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.jcs-item-desc {
  font-size: 11px;
  color: #cbd5e1;
  margin-top: 2px;
  line-height: 1.35;
}

.jcs-chips-row {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}

.jcs-stat-pill {
  font-size: 10px;
  font-weight: 700;
  padding: 2px 6px;
  border-radius: 5px;
  background: rgba(15, 23, 42, 0.88);
  border: 1px solid rgba(148, 163, 184, 0.3);
  color: #e2e8f0;
}

.jcs-delta-pos {
  background: rgba(22, 101, 52, 0.44);
  border-color: rgba(74, 222, 128, 0.65);
  color: #86efac;
}

.jcs-delta-neg {
  background: rgba(127, 29, 29, 0.46);
  border-color: rgba(248, 113, 113, 0.65);
  color: #fca5a5;
}

.jcs-owner-warn {
  font-size: 10px;
  font-weight: 700;
  color: #fbbf24;
  background: rgba(146, 64, 14, 0.25);
  border: 1px solid rgba(251, 191, 36, 0.42);
  padding: 2px 7px;
  border-radius: 5px;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

/* \u2500\u2500 SKILLS & EVOLUTIONS \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.jcs-evo-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.jcs-evo-card {
  padding: 10px 11px;
  border-radius: 10px;
  background: rgba(12, 19, 34, 0.9);
  border: 1.5px solid rgba(148, 163, 184, 0.32);
  display: flex;
  flex-direction: column;
  gap: 7px;
  min-width: 0;
}

.jcs-evo-card.current {
  border-color: var(--evo-accent, #fde047);
  box-shadow: 0 0 14px rgba(250, 204, 21, 0.2);
}

.jcs-evo-card.ready {
  border-color: rgba(52, 211, 153, 0.72);
}

.jcs-evo-top {
  display: flex;
  align-items: center;
  gap: 10px;
}

.jcs-evo-top img {
  display: block;
  width: 48px;
  height: 48px;
  border-radius: 9px;
  object-fit: cover;
  border: 1.5px solid var(--evo-accent, #dfc37d);
  flex-shrink: 0;
}

.jcs-evo-tagline {
  font-size: 11px;
  color: #dce6f5;
  line-height: 1.4;
}
.jcs-syn-banner {
  padding: 5px 8px;
  border-radius: 7px;
  font-size: 10px;
  line-height: 1.38;
  color: #bae6fd;
  background: rgba(14, 72, 112, 0.28);
  border: 1px solid rgba(56, 189, 248, 0.42);
}
.jcs-ro-star {
  margin-left: 4px;
  padding: 0.5px 5px;
  border-radius: 999px;
  font-size: 8.5px;
  font-weight: 800;
  color: #fef08a;
  background: rgba(180, 120, 20, 0.34);
  border: 1px solid rgba(250, 204, 21, 0.58);
}

.jcs-evo-skills-box {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.jcs-evo-skill-chip {
  font-size: 10px;
  font-weight: 700;
  padding: 2px 7px;
  border-radius: 5px;
  background: rgba(20, 30, 50, 0.94);
  border: 1px solid rgba(223, 195, 125, 0.36);
  color: #f8f5ec;
  cursor: default;
}

.jcs-evo-skill-chip.ult {
  background: rgba(180, 83, 9, 0.26);
  border-color: rgba(250, 204, 21, 0.65);
  color: #fef08a;
}

.jcs-skill-bar-strip {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 6px;
}

.jcs-skill-bar-slot {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 4px 6px;
  border-radius: 7px;
  background: rgba(11, 17, 30, 0.85);
  border: 1px solid rgba(223, 195, 125, 0.35);
  font-size: 10px;
  min-width: 0;
}

.jcs-skill-bar-slot.empty {
  border-style: dashed;
  border-color: rgba(148, 163, 184, 0.26);
  color: #7e8fa8;
}

.jcs-skill-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(238px, 1fr));
  gap: 9px;
}

.jcs-skill-card {
  padding: 9px 10px;
  border-radius: 10px;
  background: rgba(13, 20, 35, 0.92);
  border: 1px solid rgba(148, 163, 184, 0.28);
  display: flex;
  flex-direction: column;
  gap: 7px;
  min-width: 0;
}

.jcs-skill-card.unlocked {
  border-color: rgba(223, 195, 125, 0.54);
}

.jcs-skill-card.equipped {
  border-color: #fde047;
  background: linear-gradient(155deg, rgba(44, 60, 88, 0.68), rgba(14, 22, 36, 0.95));
}

.jcs-skill-card.passive {
  border-color: rgba(56, 189, 248, 0.45);
}

.jcs-skill-card.ultimate {
  border-color: rgba(250, 204, 21, 0.72);
  background: linear-gradient(155deg, rgba(92, 52, 16, 0.45), rgba(18, 24, 40, 0.95));
}

.jcs-sk-head {
  display: flex;
  align-items: center;
  gap: 8px;
}

.jcs-sk-ico {
  width: 34px;
  height: 34px;
  border-radius: 8px;
  background: rgba(10, 16, 28, 0.95);
  border: 1px solid rgba(223, 195, 125, 0.58);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 17px;
  flex-shrink: 0;
}

.jcs-sk-meta-line {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  font-size: 10.5px;
  color: #cbd5e1;
  padding: 3px 7px;
  border-radius: 6px;
  background: rgba(9, 14, 26, 0.62);
}

.jcs-pips {
  display: inline-flex;
  gap: 3px;
  align-items: center;
}

.jcs-pip {
  width: 7px;
  height: 7px;
  transform: rotate(45deg);
  border: 1px solid rgba(235, 210, 140, 0.75);
  background: rgba(10, 16, 28, 0.92);
}

.jcs-pip.on {
  background: #facc15;
  box-shadow: 0 0 6px #fde047;
}

.jcs-tag {
  font-size: 9px;
  font-weight: 800;
  padding: 1px 5px;
  border-radius: 4px;
  text-transform: uppercase;
}

.jcs-tag.act { background: rgba(217, 119, 6, 0.7); color: #fffbeb; }
.jcs-tag.pas { background: rgba(14, 116, 144, 0.8); color: #e0f2fe; }
.jcs-tag.ult { background: rgba(202, 138, 4, 0.85); color: #17141d; }
.jcs-tag.tier { background: rgba(30, 41, 59, 0.95); border: 1px solid rgba(148, 163, 184, 0.45); color: #cbd5e1; }

.jcs-sk-actions {
  display: flex;
  gap: 5px;
  flex-wrap: wrap;
  margin-top: auto;
}

.jcs-sk-actions .jcs-action-btn {
  min-height: 27px;
  padding: 3px 8px;
  font-size: 10.5px;
  flex: 1;
}

/* Preview Tab */
.jcs-preview-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.jcs-preview-stage {
  flex: 1;
  min-height: 240px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  gap: 8px;
}

.jcs-preview-widget-host {
  width: 100%;
  max-width: 680px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* 3. CLEAN RIGHT COLUMN (DERIVED + RO STATS ONLY \u2014 FITS 1280\xD7720 WITHOUT SCROLL) */
.jcs-right-inner {
  flex: 1;
  min-height: 0;
  padding: 9px 11px;
  display: flex;
  flex-direction: column;
  gap: 7px;
  overflow-y: auto;
  overscroll-behavior: contain;
}

.jcs-derived-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 5px;
}

.jcs-derived-cell {
  padding: 5px 7px;
  border-radius: 7px;
  background: rgba(11, 17, 30, 0.86);
  border: 1px solid rgba(148, 163, 184, 0.24);
  display: flex;
  flex-direction: column;
  line-height: 1.15;
}

.jcs-derived-lbl {
  font-size: 9px;
  font-weight: 800;
  color: #9eb0c9;
  letter-spacing: 0.05em;
}

.jcs-derived-val {
  font-size: 13px;
  font-weight: 800;
  color: #fff8e7;
  font-variant-numeric: tabular-nums;
  display: flex;
  align-items: baseline;
  gap: 4px;
  margin-top: 2px;
}

.jcs-d-pos { color: #4ade80; font-size: 10px; font-weight: 800; }
.jcs-d-neg { color: #f87171; font-size: 10px; font-weight: 800; }

/* RO Stats Allocation */
.jcs-ro-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.jcs-ro-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 4px 7px;
  border-radius: 7px;
  background: rgba(11, 17, 30, 0.86);
  border: 1px solid rgba(223, 195, 125, 0.24);
}

.jcs-ro-meta {
  display: flex;
  align-items: baseline;
  gap: 6px;
  min-width: 0;
  flex: 1;
}

.jcs-ro-short {
  font-size: 11px;
  font-weight: 800;
  color: #fae3a2;
  width: 32px;
  flex-shrink: 0;
}

.jcs-ro-name {
  font-size: 11px;
  color: #cbd5e1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.jcs-ro-ctrl {
  display: flex;
  align-items: center;
  gap: 5px;
  flex-shrink: 0;
}

.jcs-ro-val {
  min-width: 44px;
  text-align: center;
  font-size: 12.5px;
  font-weight: 800;
  color: #fff8e7;
  font-variant-numeric: tabular-nums;
}

.jcs-ro-val.changed {
  color: #4ade80;
}

.jcs-ro-val.lowered {
  color: #fca5a5;
}

.jcs-ro-diff {
  font-size: 9.5px;
  font-weight: 700;
}

.jcs-step-btn {
  width: 26px;
  height: 26px;
  border-radius: 6px;
  border: 1px solid rgba(223, 195, 125, 0.54);
  background: rgba(24, 35, 56, 0.94);
  color: #fef3c7;
  font-size: 13px;
  font-weight: 800;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0;
}

.jcs-step-btn:hover:not(:disabled) {
  border-color: #fef08a;
  background: rgba(54, 72, 104, 0.96);
}

.jcs-step-btn:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.jcs-ro-actions {
  display: flex;
  gap: 7px;
  margin-top: auto;
  padding-top: 4px;
}

.jcs-ro-actions .jcs-action-btn {
  flex: 1;
  min-height: 34px;
  font-size: 11.5px;
}

/* 4. FOOTER CAROUSEL */
.jcs-footer {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 5px 12px;
  border-radius: 12px;
  background: linear-gradient(180deg, rgba(22, 33, 52, 0.94), rgba(12, 18, 30, 0.98));
  border: 1px solid rgba(223, 195, 125, 0.45);
}

.jcs-nav-arrow {
  width: 34px;
  height: 34px;
  border-radius: 9px;
  border: 1px solid rgba(223, 195, 125, 0.6);
  background: rgba(20, 30, 48, 0.92);
  color: #fde68a;
  font-size: 15px;
  font-weight: 800;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.jcs-nav-arrow:hover {
  border-color: #fef08a;
  filter: brightness(1.18);
}

.jcs-roster-strip {
  display: flex;
  align-items: center;
  gap: 8px;
  overflow-x: auto;
  padding: 2px 4px;
}

.jcs-roster-chip {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 4px 11px 4px 6px;
  border-radius: 10px;
  border: 1.5px solid rgba(148, 163, 184, 0.3);
  background: rgba(12, 18, 32, 0.85);
  color: #dce6f5;
  cursor: pointer;
  flex-shrink: 0;
  transition: transform 0.14s, border-color 0.14s, box-shadow 0.14s;
}

.jcs-roster-chip:hover {
  border-color: rgba(250, 227, 162, 0.72);
  transform: translateY(-1px);
}

.jcs-roster-chip.active {
  border-color: #fef08a;
  background: linear-gradient(135deg, rgba(164, 114, 24, 0.42), rgba(28, 42, 68, 0.95));
  box-shadow: 0 0 16px rgba(250, 204, 21, 0.36);
  transform: translateY(-1px);
}

.jcs-roster-chip img {
  display: block;
  width: 32px;
  height: 32px;
  object-fit: contain;
  border-radius: 6px;
  background: rgba(16, 24, 40, 0.9);
  border: 1px solid rgba(223, 195, 125, 0.42);
}

.jcs-roster-meta {
  display: flex;
  flex-direction: column;
  text-align: left;
  line-height: 1.15;
}

.jcs-roster-name {
  font-size: 11.5px;
  font-weight: 800;
  color: #fff8e7;
  display: flex;
  align-items: center;
  gap: 5px;
}

.jcs-roster-sub {
  font-size: 10px;
  color: #9eb0c9;
  display: flex;
  align-items: center;
  gap: 5px;
}

.jcs-dot-pts {
  color: #facc15;
  font-weight: 800;
}

.jcs-dot-evo {
  color: #34d399;
  font-weight: 800;
}

/* INTERNAL TOAST (TOP CENTER \u2014 NO COLLISION WITH CAROUSEL OR COLUMNS) */
.jcs-toast {
  position: absolute;
  top: 68px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 30;
  padding: 7px 16px;
  border-radius: 999px;
  background: linear-gradient(145deg, rgba(28, 40, 62, 0.97), rgba(14, 21, 34, 0.99));
  border: 1px solid rgba(250, 227, 162, 0.85);
  color: #fff6dc;
  font-size: 12px;
  font-weight: 700;
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.58);
  pointer-events: none;
  max-width: min(560px, calc(100vw - 32px));
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.jcs-toast.hidden {
  display: none;
}

@media (prefers-reduced-motion: reduce) {
  .jcs-xp-fill,
  .jcs-tab-btn,
  .jcs-action-btn,
  .jcs-roster-chip,
  .jcs-slot-card {
    transition: none;
  }
}

@media (forced-colors: active) {
  .jcs-tab-btn[aria-selected="true"] {
    outline: 2px solid Highlight;
  }
  .jcs-tab-btn[aria-selected="true"]::before {
    border-inline-start-color: Highlight;
  }
}

@media (max-width: 1080px) {
  .jcs-shell {
    overflow-y: auto;
  }
  .jcs-body {
    grid-template-columns: 96px minmax(0, 1fr);
    grid-template-rows: auto auto;
    overflow: visible;
  }
  .jcs-col-center {
    min-height: 420px;
  }
  .jcs-right-col {
    grid-column: 1 / -1;
  }
}

@media (max-width: 780px) {
  .jcs-body {
    grid-template-columns: 1fr;
  }
  .jcs-tablist {
    flex-direction: row;
    overflow-x: auto;
  }
  .jcs-tab-btn {
    min-width: 74px;
    min-height: 52px;
  }
  .jcs-tab-btn[aria-selected="true"]::before {
    inset: auto 8px 3px;
    border-inline-start: none;
    border-block-end: 3px solid #fde047;
  }
  .jcs-ov-hero,
  .jcs-ov-dashboard,
  .jcs-slots-grid-3,
  .jcs-cards-grid,
  .jcs-evo-grid,
  .jcs-skill-bar-strip {
    grid-template-columns: 1fr;
  }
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
`,cs=class{constructor(e){S(this,"cb");S(this,"engine",null);S(this,"selectedHeroId","h1");S(this,"activeTab","overview");S(this,"equipSlotFilter","all");S(this,"equipCompatOnly",!0);S(this,"selectedCardSlot",0);S(this,"selectedPreviewSkillId","");S(this,"draftRoStats",Lt("h1"));S(this,"previewWidget",null);S(this,"tooltipDisposers",[]);S(this,"visible",!1);S(this,"root");S(this,"toastEl");S(this,"toastTimer",null);S(this,"previousFocus",null);S(this,"keyHandler");this.cb=e,this.ensureStyles(),this.root=this.ensureRoot(),this.toastEl=this.ensureToastEl(),this.keyHandler=t=>{this.visible&&t.key==="Escape"&&(t.preventDefault(),this.cb.onPlaySfx?.("click"),this.cb.onBackToSquad())},window.addEventListener("keydown",this.keyHandler)}show(e,t){this.engine=e;let a=ci(e);this.selectedHeroId=e.save.heroes[t]?t:a[0]??"h1",this.syncDraftFromSaved(),this.ensureValidPreviewSkill(),this.visible||(this.previousFocus=document.activeElement instanceof HTMLElement?document.activeElement:null),this.visible=!0,this.root.classList.remove("hidden"),this.render(!1),this.root.querySelector("#jcsBackBtn")?.focus()}refresh(e){if(this.engine=e,e.save.heroes[this.selectedHeroId]){let t=e.previewHeroRoStats(this.selectedHeroId,this.draftRoStats);(!t||!t.valid)&&this.syncDraftFromSaved()}else{let t=ci(e);this.selectedHeroId=t[0]??"h1",this.syncDraftFromSaved()}this.ensureValidPreviewSkill(),this.visible&&this.render(!0)}hide(){this.visible=!1,this.disposeTooltips(),it(),this.destroyPreviewWidget(),this.root.classList.add("hidden"),this.toastTimer!==null&&(window.clearTimeout(this.toastTimer),this.toastTimer=null),this.toastEl.classList.add("hidden"),this.previousFocus&&document.contains(this.previousFocus)&&this.previousFocus.focus(),this.previousFocus=null}isVisible(){return this.visible}getSelectedHeroId(){return this.selectedHeroId}ensureStyles(){if(kt(),document.getElementById(nd))return;let e=document.createElement("style");e.id=nd,e.textContent=ap,document.head.appendChild(e)}ensureRoot(){let e=document.getElementById(Na);if(e)return e;let t=document.createElement("div");return t.id=Na,t.className="hidden",t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),t.setAttribute("aria-labelledby","jcsHeroNameHeading"),document.body.appendChild(t),t}ensureToastEl(){let e=this.root.querySelector(".jcs-toast");if(e)return e;let t=document.createElement("div");return t.className="jcs-toast hidden",t.setAttribute("role","status"),t.setAttribute("aria-live","polite"),t}notifyToast(e){this.toastEl.textContent=e,this.toastEl.classList.remove("hidden"),this.toastTimer!==null&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.toastEl.classList.add("hidden"),this.toastTimer=null},2400)}destroyPreviewWidget(){this.previewWidget&&(this.previewWidget.destroy(),this.previewWidget=null)}disposeTooltips(){for(let e of this.tooltipDisposers)e();this.tooltipDisposers=[]}registerTooltip(e,t){this.tooltipDisposers.push(di(e,()=>{let a=t();return a?{...a,context:"sheet"}:null},1e3))}syncDraftFromSaved(){if(!this.engine)return;let e=this.engine.save.heroes[this.selectedHeroId],t=Lt(this.selectedHeroId);this.draftRoStats=Jc(e?.roStats??t)}hasUnsavedRoDraft(){if(!this.engine)return!1;let e=this.engine.save.heroes[this.selectedHeroId];if(!e)return!1;let t=e.roStats??Lt(this.selectedHeroId);return!Qc(this.draftRoStats,t)}ensureValidPreviewSkill(){if(!this.engine)return;let e=this.getPreviewableSkillIds(this.selectedHeroId);if(e.length===0){this.selectedPreviewSkillId="";return}if(!this.selectedPreviewSkillId||!e.includes(this.selectedPreviewSkillId)){let a=this.engine.save.heroes[this.selectedHeroId]?.equippedSkills?.[0];this.selectedPreviewSkillId=a&&e.includes(a)?a:e[0]}}getPreviewableSkillIds(e){if(!this.engine)return[];let t=this.engine.getHeroClass(e),a=rd(this.engine,e).map(n=>n.id);return t.ultimateId&&(this.engine.getSkillDef(t.ultimateId)??we[t.ultimateId])&&a.push(t.ultimateId),a}switchHero(e){!this.engine||e===this.selectedHeroId||(this.hasUnsavedRoDraft()&&this.notifyToast("Rascunho de atributos n\xE3o salvo descartado."),this.cb.onPlaySfx?.("click"),this.selectedHeroId=e,this.syncDraftFromSaved(),this.selectedPreviewSkillId="",this.ensureValidPreviewSkill(),this.render(!1))}switchTab(e){this.activeTab!==e&&(this.cb.onPlaySfx?.("click"),this.activeTab=e,e==="preview"&&this.ensureValidPreviewSkill(),this.render(!1))}render(e=!0){if(!this.engine)return;let t=this.engine,a=this.selectedHeroId,n=t.save.heroes[a];if(!n)return;let i=e?this.root.querySelector(".jcs-center-scroll")?.scrollTop??0:0,r=e?this.root.querySelector(".jcs-right-inner")?.scrollTop??0:0;this.disposeTooltips(),it(),this.destroyPreviewWidget(),this.root.innerHTML="";let s=document.createElement("div");s.className="jcs-shell",s.appendChild(this.buildHeader(t,a,n));let l=document.createElement("div");if(l.className="jcs-body",l.appendChild(this.buildTabRail(t,a,n)),l.appendChild(this.buildCenterColumn(t,a,n)),l.appendChild(this.buildRightColumn(t,a,n)),s.appendChild(l),s.appendChild(this.buildFooterCarousel(t,a)),s.appendChild(this.toastEl),this.root.appendChild(s),e){let d=this.root.querySelector(".jcs-center-scroll"),c=this.root.querySelector(".jcs-right-inner");d&&(d.scrollTop=i),c&&(c.scrollTop=r)}}buildHeader(e,t,a){let n=e.getHeroClass(t),i=ci(e),r=ep(i,t),s=Hn(a.level),l=Math.min(100,Math.round(a.xp/Math.max(1,s)*100)),d=e.getHeroDerivedStats(t),c=Yn[t]?.maxPa??3,p=document.createElement("header");return p.className="jcs-header",p.innerHTML=`
      <div class="jcs-head-hero">
        <div class="jcs-sprite-pedestal">
          <img src="${pn[n.sprite]}" alt="${N(n.name)}" />
        </div>
        <div class="jcs-head-titles">
          <div class="jcs-head-title-row">
            <span class="jcs-hero-num">${r}</span>
            <h1 id="jcsHeroNameHeading" class="jcs-font-title jcs-hero-name">${N(n.emblem)} ${N(n.name)}</h1>
            <span class="jcs-tier-badge ${n.tier===2?"t2":"t1"}">Tier ${n.tier}</span>
          </div>
          <div class="jcs-head-sub-row">
            <span style="color:${n.accent};font-weight:700">${N(n.role)}</span>
            <span class="jcs-lvl-pill">Nvl ${a.level}</span>
            <div class="jcs-xp-wrap" title="Experi\xEAncia para o pr\xF3ximo n\xEDvel">
              <div class="jcs-xp-track" role="progressbar" aria-label="Experi\xEAncia do n\xEDvel" aria-valuenow="${a.xp}" aria-valuemin="0" aria-valuemax="${s}">
                <div class="jcs-xp-fill" style="width:${l}%"></div>
              </div>
              <span class="jcs-xp-txt">${a.xp}/${s} XP</span>
            </div>
          </div>
        </div>
      </div>

      <div class="jcs-head-stats" aria-label="Resumo t\xE1tico de a\xE7\xE3o e movimento">
        <div class="jcs-stat-chip"><span>PA</span><strong>${c}</strong></div>
        <div class="jcs-stat-chip"><span>PM</span><strong>${d?.maxPm??4}</strong></div>
        <div class="jcs-stat-chip"><span>Salto</span><strong>${d?.jump??1}</strong></div>
      </div>

      <div class="jcs-head-right">
        <div class="jcs-gold-pill" title="Tesouro do esquadr\xE3o">\u{1FA99} ${e.save.gold} Ouro</div>
        <button id="jcsBackBtn" type="button" class="juno-btn-glass jcs-back-btn">\u2190 Voltar \xE0 Equipe</button>
      </div>
    `,p.querySelector("#jcsBackBtn").onclick=()=>{this.cb.onPlaySfx?.("click"),this.cb.onBackToSquad()},p}buildTabRail(e,t,a){let n=document.createElement("aside");n.className="jcs-card jcs-rail",n.setAttribute("aria-label","Navega\xE7\xE3o da ficha");let i=document.createElement("div");i.className="jcs-tablist",i.setAttribute("role","tablist"),i.setAttribute("aria-orientation","vertical"),i.setAttribute("aria-label","Se\xE7\xF5es da ficha");let r=e.canEvolve(t),s=xo.filter(d=>!!a.equipped?.[d]).length,l=(a.equippedCards??[]).filter(Boolean).length;return za.forEach((d,c)=>{let p=document.createElement("button");p.type="button",p.id=`jcs-tab-${d.id}`,p.className="jcs-tab-btn",p.setAttribute("role","tab");let m=this.activeTab===d.id;p.setAttribute("aria-selected",String(m)),p.tabIndex=m?0:-1;let u="";d.id==="skills"?r?u='<span class="jcs-rail-badge evo" title="Evolu\xE7\xE3o Tier 2 dispon\xEDvel">EVO</span>':a.skillPoints>0&&(u=`<span class="jcs-rail-badge pts" title="${a.skillPoints} ponto(s) de skill">${a.skillPoints}</span>`):d.id==="cards"?u=`<span class="jcs-rail-badge">${l}/3</span>`:d.id==="equipment"&&(u=`<span class="jcs-rail-badge">${s}/3</span>`),p.innerHTML=`
        ${u}
        <span class="jcs-tab-ico" aria-hidden="true">${d.icon}</span>
        <span class="jcs-tab-lbl">${N(d.short)}</span>
      `,p.onclick=()=>this.switchTab(d.id),p.onkeydown=h=>{let g=-1;if(h.key==="ArrowDown"||h.key==="ArrowRight"?g=(c+1)%za.length:h.key==="ArrowUp"||h.key==="ArrowLeft"?g=(c-1+za.length)%za.length:h.key==="Home"?g=0:h.key==="End"&&(g=za.length-1),g>=0){h.preventDefault();let f=za[g];this.switchTab(f.id),this.root.querySelector(`#jcs-tab-${f.id}`)?.focus()}},i.appendChild(p)}),n.appendChild(i),n}buildCenterColumn(e,t,a){let n=document.createElement("main");n.className="jcs-card jcs-col jcs-col-center",n.setAttribute("role","tabpanel"),n.setAttribute("aria-labelledby",`jcs-tab-${this.activeTab}`);let i=za.find(d=>d.id===this.activeTab)??za[0],r=e.getHeroClass(t),s=document.createElement("div");s.className="jcs-center-head",s.innerHTML=`
      <h2 class="jcs-font-title jcs-center-title">${i.icon} ${N(i.label)}</h2>
      <span class="jcs-center-sub">${N(r.name)} \u2022 Passe o mouse 1s sobre skills para detalhes completos</span>
    `,n.appendChild(s);let l=document.createElement("div");switch(l.className="jcs-center-scroll jcs-scroll juno-scroll",this.activeTab){case"overview":this.renderOverviewPanel(l,e,t,a);break;case"equipment":this.renderEquipmentPanel(l,e,t,a);break;case"cards":this.renderCardsPanel(l,e,t,a);break;case"skills":this.renderSkillsPanel(l,e,t,a);break;case"preview":this.renderPreviewPanel(l,e,t,a);break}return n.appendChild(l),n}buildEquipSlotsContainer(e,t,a,n){let i=e.getHeroClass(t),r=Pt(a.equipped?.mainHand,e.save.ownedEquipment),s=r?.def.kind==="weapon2h",l=document.createElement("div");l.className=n==="overview"?"jcs-slots-stack":"jcs-slots-grid-3";for(let d of xo){let c=a.equipped?.[d]??null,p=Pt(c,e.save.ownedEquipment),m=d==="offHand"&&s,u=n==="panel"&&this.equipSlotFilter===d,h=document.createElement("div");h.className=`jcs-slot-card ${u?"focused":""} ${m?"locked-2h":""}`;let g=document.createElement("button");if(g.type="button",g.className="jcs-slot-main-btn",m)g.innerHTML=`
          <span class="jcs-slot-ico" aria-hidden="true">\u{1F512}</span>
          <span class="jcs-slot-body">
            <span class="jcs-slot-kicker">${Pa[d]}</span>
            <span class="jcs-slot-name" style="color:#94a3b8">Travado por Arma 2M</span>
            <span class="jcs-slot-sub">${N(r.def.name)}</span>
          </span>
        `;else if(p){let f=ka(p.def.id,p.rarity),b=ds(f,3).join(" \u2022 "),y=Vt[p.rarity],k=Qt[p.rarity];g.innerHTML=`
          <span class="jcs-slot-ico" style="border-color:${y}">${p.def.icon}</span>
          <span class="jcs-slot-body">
            <span class="jcs-slot-kicker">
              <span>${Pa[d]}</span>
              <span class="jcs-rarity-tag" style="color:${y}">${k}</span>
            </span>
            <span class="jcs-slot-name" style="color:${y}">${N(p.def.name)}</span>
            <span class="jcs-slot-sub">${N(b||p.def.desc)}</span>
          </span>
        `}else{let f=d==="offHand"?An(i.id)?"Escudo ou 2\xAA Arma 1M":"Escudo ou Vazio":"Clique para equipar";g.innerHTML=`
          <span class="jcs-slot-ico" style="opacity:0.45">+</span>
          <span class="jcs-slot-body">
            <span class="jcs-slot-kicker">${Pa[d]}</span>
            <span class="jcs-slot-name" style="color:#94a3b8">\u2014 Vazio \u2014</span>
            <span class="jcs-slot-sub">${f}</span>
          </span>
        `}if(g.onclick=()=>{this.cb.onPlaySfx?.("click"),this.equipSlotFilter=d,this.activeTab!=="equipment"&&(this.activeTab="equipment"),this.render(!1)},h.appendChild(g),p&&!m){let f=document.createElement("button");f.type="button",f.className="jcs-clear-btn",f.textContent="\xD7",f.setAttribute("aria-label",`Desequipar ${Pa[d]}`),f.title=`Remover ${p.def.name}`,f.onclick=b=>{b.stopPropagation(),e.unequipHeroSlot(t,d)&&(this.cb.onPlaySfx?.("undo"),this.notifyToast(`${p.def.name} removido de ${Pa[d]}.`),this.cb.onDataChanged(),this.render(!0))},h.appendChild(f)}l.appendChild(h)}return l}buildCardSlotsContainer(e,t,a,n){let i=document.createElement("div");return i.className=n==="overview"?"jcs-slots-stack":"jcs-slots-grid-3",[0,1,2].forEach(r=>{let s=a.equippedCards?.[r]??null,l=s?pt[s]:void 0,d=n==="panel"&&this.selectedCardSlot===r,c=document.createElement("div");c.className=`jcs-slot-card ${d?"focused":""}`;let p=document.createElement("button");if(p.type="button",p.className="jcs-slot-main-btn",n==="panel"&&p.setAttribute("aria-pressed",String(d)),l){let m=e.save.ownedCards?.[l.id]??0,u=ln(e.save,l.id),h=Vt[l.rarity],g=ds(l.effects,3).join(" \u2022 ");p.innerHTML=`
          <span class="jcs-slot-ico" style="border-color:${h}">${l.icon}</span>
          <span class="jcs-slot-body">
            <span class="jcs-slot-kicker">
              <span>Slot ${r+1}</span>
              <span style="color:#fde68a">(${u}/${m} uso)</span>
            </span>
            <span class="jcs-slot-name" style="color:${h}">${N(l.name)}</span>
            <span class="jcs-slot-sub">${N(g)}</span>
          </span>
        `}else p.innerHTML=`
          <span class="jcs-slot-ico" style="opacity:0.45">\u{1F0CF}</span>
          <span class="jcs-slot-body">
            <span class="jcs-slot-kicker">Slot ${r+1}</span>
            <span class="jcs-slot-name" style="color:#94a3b8">\u2014 Vazio \u2014</span>
            <span class="jcs-slot-sub">Clique para escolher carta</span>
          </span>
        `;if(p.onclick=()=>{this.cb.onPlaySfx?.("click"),this.selectedCardSlot=r,this.activeTab!=="cards"&&(this.activeTab="cards"),this.render(!1)},c.appendChild(p),l){let m=document.createElement("button");m.type="button",m.className="jcs-clear-btn",m.textContent="\xD7",m.setAttribute("aria-label",`Remover carta do Slot ${r+1}`),m.title=`Remover ${l.name}`,m.onclick=u=>{u.stopPropagation(),e.unequipHeroCard(t,r)&&(this.cb.onPlaySfx?.("undo"),this.notifyToast(`${l.name} removida do Slot ${r+1}.`),this.cb.onDataChanged(),this.render(!0))},c.appendChild(m)}i.appendChild(c)}),i}renderOverviewPanel(e,t,a,n){let i=t.getHeroClass(a),r=An(i.id),s=xo.filter(M=>!!n.equipped?.[M]).length,l=(n.equippedCards??[]).filter(Boolean).length,d=t.canEvolve(a),c=document.createElement("div");c.className="jcs-ov-hero",c.innerHTML=`
      <div class="jcs-portrait-frame">
        <img src="${jt[i.portrait]}" alt="Retrato de ${N(i.name)}" />
        <span class="jcs-portrait-emblem">${N(i.emblem)} Tier ${i.tier}</span>
      </div>
      <div class="jcs-ov-identity">
        <div class="jcs-ov-head-row">
          <div>
            <div style="font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:0.08em;color:${i.accent}">
              ${N(i.role)}
            </div>
            <h3 class="jcs-font-title" style="margin:2px 0 0;font-size:20px;font-weight:700;color:#fff8e7">
              ${N(i.name)}
            </h3>
          </div>
          <span class="jcs-style-badge">${r?"\u2694 Dual Wield (1M + 1M)":"\u{1F6E1} Arma + Escudo"}</span>
        </div>

        <div class="jcs-parchment-note">${N(i.tagline)}</div>

        <div>
          <div style="font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:0.06em;color:#dfc37d;margin-bottom:5px">
            Postura no Modo Autom\xE1tico
          </div>
          <div class="jcs-role-pills" id="jcsOverviewRoles"></div>
        </div>

        ${d?`
          <button type="button" id="jcsOverviewEvoCta" class="jcs-action-btn emerald">
            \u2605 Evolu\xE7\xE3o Tier 2 Dispon\xEDvel! Abrir Skills &amp; Evolu\xE7\xF5es \u2192
          </button>
        `:""}
      </div>
    `;let p=c.querySelector("#jcsOverviewRoles"),m=n.aiRole??"tactical";for(let M of["guardian","tactical","aggressive","support"]){let P=document.createElement("button");P.type="button",P.className=`jcs-pill-btn ${m===M?"active":""}`,P.textContent=Xc[M],P.onclick=()=>{t.setAIRole(a,M)&&(this.cb.onPlaySfx?.("click"),this.cb.onDataChanged(),this.render(!0))},p.appendChild(P)}let u=c.querySelector("#jcsOverviewEvoCta");u&&(u.onclick=()=>this.switchTab("skills")),e.appendChild(c);let h=document.createElement("div");h.className="jcs-ov-dashboard";let g=document.createElement("div");g.className="jcs-ov-box";let f=document.createElement("div");f.className="jcs-sec-head",f.innerHTML=`
      <h3 class="jcs-sec-title">\u2694 Equipamentos (${s}/3)</h3>
      <button type="button" class="jcs-link-btn" data-ov-jump="equipment">Gerenciar \u2192</button>
    `,g.appendChild(f),g.appendChild(this.buildEquipSlotsContainer(t,a,n,"overview"));let b=document.createElement("div");b.className="jcs-sec-head",b.style.marginTop="4px",b.innerHTML=`
      <h3 class="jcs-sec-title">\u{1F0CF} Cartas (${l}/3)</h3>
      <button type="button" class="jcs-link-btn" data-ov-jump="cards">Gerenciar \u2192</button>
    `,g.appendChild(b),g.appendChild(this.buildCardSlotsContainer(t,a,n,"overview"));let y=document.createElement("div");y.className="jcs-ov-box";let k=document.createElement("div");k.className="jcs-sec-head",k.innerHTML=`
      <h3 class="jcs-sec-title">\u2726 Loadout de Batalha (${n.equippedSkills.length}/${tt})</h3>
      <button type="button" class="jcs-link-btn" data-ov-jump="skills">Editar Skills \u2192</button>
    `,y.appendChild(k);let T=document.createElement("div");T.className="jcs-loadout-list";for(let M=0;M<tt;M++){let P=n.equippedSkills[M],H=P?t.getSkillDef(P)??we[P]:null,R=document.createElement("div");if(R.className=`jcs-loadout-row ${H?"":"empty"}`,H){let I=n.skills[H.id]??1,B=document.createElement("button");B.type="button",B.className="jcs-loadout-main",B.innerHTML=`
          <span class="jcs-slot-idx">[${M+1}]</span>
          <span>${H.icon}</span>
          <span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:700;color:#fff8e7">${N(H.name)}</span>
          <span class="jcs-tag ${H.isPassive?"pas":"act"}">${H.isPassive?"Pas":"Atv"}</span>
          <span style="font-size:10px;color:#fde68a;font-weight:800">Lv${I}</span>
        `,B.onclick=()=>this.switchTab("skills"),this.registerTooltip(B,()=>({skill:H,level:I,equipped:!0})),R.appendChild(B);let q=document.createElement("button");q.type="button",q.className="jcs-mini-icon-btn",q.textContent="\u{1F441}",q.setAttribute("aria-label",`Pr\xE9-visualizar tiles de ${H.name}`),q.title="Pr\xE9-visualizar Tiles 7\xD77",q.onclick=z=>{z.stopPropagation(),this.cb.onPlaySfx?.("click"),this.selectedPreviewSkillId=H.id,this.activeTab="preview",this.render(!1)},R.appendChild(q);let $=document.createElement("button");$.type="button",$.className="jcs-clear-btn",$.textContent="\xD7",$.setAttribute("aria-label",`Desequipar ${H.name} do slot ${M+1}`),$.title=`Desequipar ${H.name}`,$.onclick=z=>{z.stopPropagation(),t.unequipHeroSkill(a,H.id)&&(this.cb.onPlaySfx?.("undo"),this.notifyToast(`${H.name} removida do loadout.`),this.cb.onDataChanged(),this.render(!0))},R.appendChild($)}else{let I=document.createElement("button");I.type="button",I.className="jcs-loadout-main",I.innerHTML=`
          <span class="jcs-slot-idx">[${M+1}]</span>
          <span>Slot livre \u2014 clique para escolher skill</span>
        `,I.onclick=()=>this.switchTab("skills"),R.appendChild(I)}T.appendChild(R)}let x=i.ultimateId?t.getSkillDef(i.ultimateId)??we[i.ultimateId]:null,j=document.createElement("div");if(j.className=`jcs-loadout-row ult ${x?"":"locked"}`,x){let M=document.createElement("button");M.type="button",M.className="jcs-loadout-main",M.innerHTML=`
        <span>${x.icon}</span>
        <span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:800;color:#fef08a">${N(x.name)}</span>
        <span class="jcs-tag ult">Suprema</span>
      `,M.onclick=()=>this.switchTab("skills"),this.registerTooltip(M,()=>({skill:x,level:1,equipped:!0})),j.appendChild(M);let P=document.createElement("button");P.type="button",P.className="jcs-mini-icon-btn",P.textContent="\u{1F441}",P.setAttribute("aria-label",`Pr\xE9-visualizar tiles de ${x.name}`),P.title="Pr\xE9-visualizar Tiles 7\xD77",P.onclick=H=>{H.stopPropagation(),this.cb.onPlaySfx?.("click"),this.selectedPreviewSkillId=x.id,this.activeTab="preview",this.render(!1)},j.appendChild(P)}else{let M=document.createElement("button");M.type="button",M.className="jcs-loadout-main",M.innerHTML=`<span>\u{1F512} Arte Suprema \u2022 Tier 2 (Nvl ${6})</span>`,M.onclick=()=>this.switchTab("skills"),j.appendChild(M)}T.appendChild(j),y.appendChild(T),h.appendChild(g),h.appendChild(y),h.querySelectorAll("[data-ov-jump]").forEach(M=>{M.onclick=()=>{let P=M.dataset.ovJump;P&&this.switchTab(P)}}),e.appendChild(h)}renderEquipmentPanel(e,t,a,n){let i=t.getHeroClass(a),r=An(i.id),s=t.save.ownedEquipment??[],l=Pt(n.equipped?.mainHand,t.save.ownedEquipment),d=l?.def.kind==="weapon2h";e.appendChild(this.buildEquipSlotsContainer(t,a,n,"panel"));let c=document.createElement("div");c.className=`jcs-rule-banner ${d?"warn":""}`,c.textContent=d?`\u{1F512} Arma 2M ativa ("${l.def.name}") trava a M\xE3o Secund\xE1ria. Equipar um Escudo ou Arma 1M na M\xE3o Secund\xE1ria substituir\xE1 a arma de 2 M\xE3os.`:r?`\u2694 Dual Wield (${i.shortName}): M\xE3o Secund\xE1ria aceita Escudo, 2\xAA Arma 1M (50% ATK/MATK/DIST; b\xF4nus especiais 100%) ou pode ficar Vazia.`:`\u{1F6E1} Postura Padr\xE3o (${i.shortName}): M\xE3o Secund\xE1ria aceita Escudo ou pode ficar Vazia.`,e.appendChild(c);let p=document.createElement("div");p.className="jcs-filter-bar";let m=document.createElement("div");m.className="jcs-filter-group";let u=[{id:"all",label:"Todos"},{id:"mainHand",label:"M\xE3o Principal"},{id:"offHand",label:"M\xE3o Secund\xE1ria"},{id:"armor",label:"Armadura"}];for(let x of u){let j=document.createElement("button");j.type="button",j.className=`jcs-pill-btn ${this.equipSlotFilter===x.id?"active":""}`,j.textContent=x.label,j.onclick=()=>{this.cb.onPlaySfx?.("click"),this.equipSlotFilter=x.id,this.render(!1)},m.appendChild(j)}p.appendChild(m);let h=document.createElement("div");h.className="jcs-filter-group";let g=document.createElement("button");g.type="button",g.className=`jcs-pill-btn ${this.equipCompatOnly?"active":""}`,g.textContent=this.equipCompatOnly?`\u2713 Compat\xEDveis (${i.shortName})`:"Mostrar Todos",g.onclick=()=>{this.cb.onPlaySfx?.("click"),this.equipCompatOnly=!this.equipCompatOnly,this.render(!1)},h.appendChild(g),p.appendChild(h),e.appendChild(p);let f=x=>x.kind==="armor"?"armor":x.kind==="shield"?"offHand":x.kind==="weapon2h"?"mainHand":this.equipSlotFilter==="offHand"?"offHand":"mainHand",b=x=>this.equipSlotFilter==="all"?!0:this.equipSlotFilter==="mainHand"?x.kind==="weapon1h"||x.kind==="weapon2h":this.equipSlotFilter==="offHand"?x.kind==="shield"||x.kind==="weapon1h":x.kind==="armor",y=s.map(x=>{let j=wt[x.defId];if(!j||!b(j))return null;let M=f(j),P=Kn(i.id,j,M),H=Jn(t.save,x.instanceId),R=H?.heroId===a&&H.slot===M;return{item:x,def:j,targetSlot:M,compat:P,owner:H,equippedHere:R}}).filter(x=>!!x).filter(x=>this.equipCompatOnly?x.compat.ok||x.equippedHere:!0).sort((x,j)=>{if(x.equippedHere!==j.equippedHere)return x.equippedHere?-1:1;if(x.compat.ok!==j.compat.ok)return x.compat.ok?-1:1;let M=id[j.item.rarity]-id[x.item.rarity];return M!==0?M:x.def.name.localeCompare(j.def.name,"pt-BR")}),k=document.createElement("span");k.className="jcs-sec-meta",k.textContent=`${y.length} ite(m)`,h.appendChild(k);let T=document.createElement("div");if(T.className="jcs-item-list",y.length===0){let x=document.createElement("div");x.className="jcs-rule-banner",x.textContent="Nenhum equipamento encontrado no ba\xFA para este filtro.",T.appendChild(x),e.appendChild(T);return}for(let x of y){let{item:j,def:M,targetSlot:P,compat:H,owner:R,equippedHere:I}=x,B=Vt[j.rarity],q=Qt[j.rarity],$=ka(M.id,j.rarity),z=ds($,8),Z=H.ok&&!I?tp(t,a,j,P):null,le=[];if(Z)for(let J of Zc){let ue=Z[J.key];if(!ue)continue;let O=ue>0?"+":"";le.push(`<span class="jcs-stat-pill ${ue>0?"jcs-delta-pos":"jcs-delta-neg"}">${O}${ue}${J.suffix??""} ${J.label}</span>`)}let se="";if(R&&R.heroId!==a){let J=t.getHeroClass(R.heroId);se=`<span class="jcs-owner-warn">\u26A0 Em uso por ${N(J.shortName)} (${Pa[R.slot]})</span>`}else R&&R.heroId===a&&R.slot!==P&&(se=`<span class="jcs-stat-pill">Equipado na ${Pa[R.slot]}</span>`);let X=document.createElement("div");X.className=`jcs-item-row ${I?"equipped":""} ${H.ok?"":"incompat"}`,X.innerHTML=`
        <div class="jcs-item-top">
          <div class="jcs-item-ident">
            <span class="jcs-item-ico" style="border-color:${B}">${M.icon}</span>
            <div style="min-width:0">
              <div class="jcs-item-title">
                <span style="color:${B}">${N(M.name)}</span>
                <span class="jcs-rarity-tag" style="color:${B}">${q}</span>
                <span class="jcs-stat-pill">${Kc[M.kind]}</span>
              </div>
              <div class="jcs-item-desc">${N(M.desc)}</div>
            </div>
          </div>
          <div class="jcs-filter-group" style="flex-shrink:0"></div>
        </div>
        <div class="jcs-chips-row">
          ${z.map(J=>`<span class="jcs-stat-pill">${N(J)}</span>`).join("")}
          ${se}
        </div>
        ${le.length>0?`
          <div class="jcs-chips-row">
            <span style="font-size:10px;color:#9eb0c9;font-weight:700;align-self:center">Ao equipar (${Pa[P]}):</span>
            ${le.join("")}
          </div>
        `:H.ok?"":`
          <div style="font-size:10.5px;color:#fca5a5">\u2715 ${N(H.reason??"Incompat\xEDvel")}</div>
        `}
      `;let pe=X.querySelector(".jcs-filter-group");if(I){let J=document.createElement("button");J.type="button",J.className="jcs-action-btn danger",J.textContent="Desequipar",J.onclick=()=>{t.unequipHeroSlot(a,P)&&(this.cb.onPlaySfx?.("undo"),this.notifyToast(`${M.name} desequipado.`),this.cb.onDataChanged(),this.render(!0))},pe.appendChild(J)}else if(H.ok){let J=document.createElement("button");if(J.type="button",J.className=`jcs-action-btn ${R&&R.heroId!==a?"":"primary"}`,J.textContent=R&&R.heroId!==a?"Transferir & Equipar":R&&R.heroId===a&&R.slot!==P?`Mover p/ ${P==="offHand"?"M\xE3o 2":"M\xE3o 1"}`:this.equipSlotFilter==="all"&&M.kind==="weapon1h"?"Equipar M\xE3o 1":"Equipar",J.onclick=()=>{let ue=t.equipHeroItem(a,j.instanceId,P);ue.ok?(this.cb.onPlaySfx?.("equip"),this.notifyToast(`${M.name} equipado em ${Pa[P]}!`),this.cb.onDataChanged(),this.render(!0)):this.notifyToast(ue.reason??"N\xE3o foi poss\xEDvel equipar.")},pe.appendChild(J),this.equipSlotFilter==="all"&&M.kind==="weapon1h"&&r&&!(R?.heroId===a&&R.slot==="offHand")){let ue=document.createElement("button");ue.type="button",ue.className="jcs-action-btn",ue.textContent="M\xE3o 2 (50%)",ue.title="Equipar como 2\xAA Arma na M\xE3o Secund\xE1ria (50% ATK/MATK/DIST)",ue.onclick=()=>{let O=t.equipHeroItem(a,j.instanceId,"offHand");O.ok?(this.cb.onPlaySfx?.("equip"),this.notifyToast(`${M.name} equipado na M\xE3o Secund\xE1ria!`),this.cb.onDataChanged(),this.render(!0)):this.notifyToast(O.reason??"N\xE3o foi poss\xEDvel equipar.")},pe.appendChild(ue)}}T.appendChild(X)}e.appendChild(T)}renderCardsPanel(e,t,a,n){e.appendChild(this.buildCardSlotsContainer(t,a,n,"panel"));let i=document.createElement("div");i.className="jcs-rule-banner",i.innerHTML=`Editando <strong>Slot ${this.selectedCardSlot+1}</strong> \u2014 clique em um dos 3 slots acima para trocar o alvo. Cartas repetidas podem ser empilhadas se houver c\xF3pias livres!`,e.appendChild(i);let r=n.equippedCards?.[this.selectedCardSlot]??null,s=document.createElement("div");s.className="jcs-cards-grid";for(let l of ar){let d=pt[l];if(!d)continue;let c=t.save.ownedCards?.[l]??0,p=ln(t.save,l),m=ln(t.save,l,{heroId:a,slotIndex:this.selectedCardSlot}),u=Math.max(0,c-m),h=r===l,g=Vt[d.rarity],f=Qt[d.rarity],b=[];for(let x of ci(t)){let M=(t.save.heroes[x]?.equippedCards??[]).filter(P=>P===l).length;M>0&&b.push({hid:x,name:t.getHeroClass(x).shortName,count:M})}let y=b.find(x=>x.hid!==a),k=document.createElement("div");k.className=`jcs-item-row ${h?"equipped":""} ${c===0?"incompat":""}`,k.innerHTML=`
        <div class="jcs-item-top">
          <div class="jcs-item-ident">
            <span class="jcs-item-ico" style="border-color:${g}">${d.icon}</span>
            <div style="min-width:0">
              <div class="jcs-item-title">
                <span style="color:${g}">${N(d.name)}</span>
                <span class="jcs-rarity-tag" style="color:${g}">${f}</span>
              </div>
              <div style="font-size:10px;color:#fde68a;font-weight:700;margin-top:2px">
                Estoque: ${c} \u2022 Em uso: ${p} \u2022 Livres: ${Math.max(0,c-p)}
              </div>
            </div>
          </div>
          <div class="jcs-filter-group" style="flex-shrink:0"></div>
        </div>
        <div class="jcs-item-desc">${N(d.subtitle)} \u2014 ${N(d.desc)}</div>
        <div class="jcs-chips-row" style="margin-top:auto">
          ${ds(d.effects,6).map(x=>`<span class="jcs-stat-pill">${N(x)}</span>`).join("")}
          ${b.map(x=>`<span class="jcs-owner-warn">Em ${N(x.name)} \xD7${x.count}</span>`).join("")}
        </div>
      `;let T=k.querySelector(".jcs-filter-group");if(h){let x=document.createElement("button");x.type="button",x.className="jcs-action-btn danger",x.textContent="Remover",x.onclick=()=>{t.unequipHeroCard(a,this.selectedCardSlot)&&(this.cb.onPlaySfx?.("undo"),this.notifyToast(`${d.name} removida do Slot ${this.selectedCardSlot+1}.`),this.cb.onDataChanged(),this.render(!0))},T.appendChild(x)}else if(c===0){let x=document.createElement("button");x.type="button",x.className="jcs-action-btn",x.disabled=!0,x.textContent="0 C\xF3pias",T.appendChild(x)}else if(u>0){let x=document.createElement("button");x.type="button",x.className="jcs-action-btn primary",x.textContent=`Equipar Slot ${this.selectedCardSlot+1}`,x.onclick=()=>{let j=t.equipHeroCard(a,this.selectedCardSlot,l,!1);j.ok?(this.cb.onPlaySfx?.("equip"),this.notifyToast(`${d.name} equipada no Slot ${this.selectedCardSlot+1}!`),this.cb.onDataChanged(),this.render(!0)):this.notifyToast(j.reason??"N\xE3o foi poss\xEDvel equipar carta.")},T.appendChild(x)}else if(y){let x=document.createElement("button");x.type="button",x.className="jcs-action-btn",x.textContent=`Transferir (${y.name})`,x.onclick=()=>{let j=t.equipHeroCard(a,this.selectedCardSlot,l,!0);j.ok?(this.cb.onPlaySfx?.("equip"),this.notifyToast(`${d.name} transferida de ${y.name} para Slot ${this.selectedCardSlot+1}!`),this.cb.onDataChanged(),this.render(!0)):this.notifyToast(j.reason??"N\xE3o foi poss\xEDvel transferir.")},T.appendChild(x)}else{let x=document.createElement("button");x.type="button",x.className="jcs-action-btn",x.disabled=!0,x.textContent="Em uso aqui",T.appendChild(x)}s.appendChild(k)}e.appendChild(s)}renderSkillsPanel(e,t,a,n){let i=t.getHeroClass(a),r=er(a),s=n.level>=6,l=document.createElement("div");l.className="jcs-sec-head",l.innerHTML=`
      <h3 class="jcs-sec-title">\u26A1 Evolu\xE7\xF5es Tier 2 ${i.tier===1?"(Escolha um Caminho)":"(Ramo Ativo \u2022 Pode alternar)"}</h3>
      <span class="jcs-sec-meta">Demo: Nvl ${6} \u2022 Campanha: Nvl ${10}</span>
    `,e.appendChild(l);let d=document.createElement("div");d.className="jcs-evo-grid";for(let h of r)d.appendChild(this.buildEvolutionCard(t,a,n,i,h,s));e.appendChild(d);let c=document.createElement("div");c.className="jcs-sec-head",c.innerHTML=`
      <h3 class="jcs-sec-title">\u2726 Loadout de Batalha (${n.equippedSkills.length}/${tt} Slots Livres)</h3>
      <span class="jcs-sec-meta">Pontos de Skill: <strong style="color:#fde047">${n.skillPoints}</strong></span>
    `,e.appendChild(c);let p=document.createElement("div");p.className="jcs-skill-bar-strip";for(let h=0;h<tt;h++){let g=n.equippedSkills[h],f=g?t.getSkillDef(g)??we[g]:null,b=document.createElement("div");if(b.className=`jcs-skill-bar-slot ${f?"":"empty"}`,f){let y=n.skills[f.id]??1;b.innerHTML=`
          <span style="color:#dfc37d;font-weight:800">[${h+1}]</span>
          <span>${f.icon}</span>
          <span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#fff8e7;font-weight:700">${N(f.name)}</span>
        `,this.registerTooltip(b,()=>({skill:f,level:y,equipped:!0}));let k=document.createElement("button");k.type="button",k.className="jcs-clear-btn",k.style.width="20px",k.style.height="20px",k.style.minWidth="20px",k.style.minHeight="20px",k.textContent="\xD7",k.setAttribute("aria-label",`Desequipar ${f.name}`),k.onclick=()=>{t.unequipHeroSkill(a,f.id)&&(this.cb.onPlaySfx?.("undo"),this.notifyToast(`${f.name} removida do loadout.`),this.cb.onDataChanged(),this.render(!0))},b.appendChild(k)}else b.innerHTML=`<span style="color:#dfc37d;font-weight:800">[${h+1}]</span><span>Livre</span>`;p.appendChild(b)}e.appendChild(p);let m=document.createElement("div");m.className="jcs-skill-grid";let u=rd(t,a);for(let{id:h,source:g}of u){let f=t.getSkillDef(h)??we[h];f&&m.appendChild(this.buildSkillTreeCard(t,a,n,f,g))}if(i.ultimateId){let h=t.getSkillDef(i.ultimateId)??we[i.ultimateId];h&&m.appendChild(this.buildUltimateTreeCard(h))}e.appendChild(m)}buildEvolutionCard(e,t,a,n,i,r){let s=n.id===i.id,l=[];i.bonusHp&&l.push(`+${i.bonusHp} HP`),i.bonusPm&&l.push(`+${i.bonusPm} PM`),i.bonusSpd&&l.push(`+${i.bonusSpd} Vel`),i.bonusJump&&l.push(`+${i.bonusJump} Salto`);let d=document.createElement("div");d.className=`jcs-evo-card ${s?"current":""} ${r&&!s?"ready":""}`,d.style.setProperty("--evo-accent",i.accent),d.innerHTML=`
      <div class="jcs-evo-top">
        <img src="${jt[i.portrait]}" alt="${N(i.name)}" />
        <div style="flex:1;min-width:0">
          <div style="font-size:14px;font-weight:800;color:#fff8e7">${N(i.emblem)} ${N(i.name)}</div>
          <div style="font-size:10.5px;font-weight:700;color:${i.accent}">${N(i.role)}</div>
          <div style="font-size:10px;color:#fde68a;font-weight:700;margin-top:2px">${N(l.join(" \u2022 "))}</div>
        </div>
      </div>
      <div class="jcs-evo-tagline">${N(i.tagline)}</div>
      ${i.statSynergyNote?`<div class="jcs-syn-banner">\u2726 ${N(i.statSynergyNote)}</div>`:""}
      <div style="font-size:9.5px;font-weight:800;color:#9eb0c9;text-transform:uppercase;letter-spacing:0.04em">Desbloqueia:</div>
      <div class="jcs-evo-skills-box"></div>
      <button type="button" class="jcs-action-btn ${!s&&r?"emerald":""}" ${!r||s?"disabled":""}>
        ${s?"\u2713 Classe Ativa":r?n.tier===1?"\u2726 Evoluir!":"\u21C4 Trocar Ramo":`\u{1F512} Requer Nvl ${6}`}
      </button>
    `;let c=d.querySelector(".jcs-evo-skills-box");for(let m of[...i.skills,i.passiveId]){let u=e.getSkillDef(m)??we[m];if(!u)continue;let h=document.createElement("span");h.className="jcs-evo-skill-chip",h.textContent=`${u.icon} ${u.name}`,this.registerTooltip(h,()=>({skill:u,level:a.skills[m]??0,equipped:a.equippedSkills.includes(m)})),c.appendChild(h)}if(i.ultimateId){let m=e.getSkillDef(i.ultimateId)??we[i.ultimateId];if(m){let u=document.createElement("span");u.className="jcs-evo-skill-chip ult",u.textContent=`\u2600 Suprema: ${m.name}`,this.registerTooltip(u,()=>({skill:m,level:1,equipped:n.id===i.id})),c.appendChild(u)}}let p=d.querySelector("button");return p.onclick=()=>{e.evolveClass(t,i.id)&&(this.cb.onPlaySfx?.("levelup"),this.notifyToast(`${n.name} evoluiu para ${i.name}!`),this.cb.onDataChanged(),this.render(!0))},d}buildSkillTreeCard(e,t,a,n,i){let r=a.skills[n.id]??0,s=r>=Zn,l=a.equippedSkills.indexOf(n.id),d=l!==-1,c=a.skillPoints>0&&!s,p=a.equippedSkills.length>=tt,m=n.levels[Math.max(0,r-1)],u="";for(let k=0;k<Zn;k++)u+=`<span class="jcs-pip ${k<r?"on":""}"></span>`;let h=document.createElement("div");h.className=`jcs-skill-card ${r>0?"unlocked":""} ${d?"equipped":""} ${n.isPassive?"passive":""}`,h.innerHTML=`
      <div class="jcs-sk-head">
        <div class="jcs-sk-ico">${n.icon}</div>
        <div style="flex:1;min-width:0">
          <div style="font-size:12.5px;font-weight:800;color:#fff8e7;line-height:1.18">${N(n.name)}</div>
          <div style="display:flex;align-items:center;gap:4px;flex-wrap:wrap;margin-top:3px">
            <span class="jcs-tag ${n.isPassive?"pas":"act"}">${n.isPassive?"Passiva":"Ativa"}</span>
            <span class="jcs-tag tier">${i==="tier1"?"Tier 1":i==="tier2"?"Tier 2":"Extra"}</span>
            <span class="jcs-pips">${u}</span>
            <span style="font-size:9.5px;color:#fde68a;font-weight:800">Lv ${r}/3</span>
          </div>
        </div>
      </div>
      <div class="jcs-sk-meta-line">
        <span>${N(od(n,m))}</span>
        <span style="color:${d?"#86efac":r===0?"#94a3b8":"#fde68a"};font-weight:800">
          ${d?`\u2713 Slot #${l+1}`:r===0?"Bloqueada":"Dispon\xEDvel"}
        </span>
      </div>
      <div class="jcs-sk-actions"></div>
    `,this.registerTooltip(h,()=>({skill:n,level:r,equipped:d}));let g=h.querySelector(".jcs-sk-actions"),f=document.createElement("button");f.type="button",f.className=`jcs-action-btn ${c?"primary":""}`,f.disabled=!c,f.textContent=s?"MAX":r===0?"Desbloquear":"+ Evoluir",f.onclick=()=>{e.upgradeSkill(t,n.id)&&(this.cb.onPlaySfx?.("levelup"),this.notifyToast(`${n.name} evoluiu para N\xEDvel ${r+1}!`),this.cb.onDataChanged(),this.render(!0))},g.appendChild(f);let b=document.createElement("button");b.type="button",r===0?(b.className="jcs-action-btn",b.disabled=!0,b.textContent="Bloqueada"):d?(b.className="jcs-action-btn danger",b.textContent=`Remover #${l+1}`,b.onclick=()=>{e.unequipHeroSkill(t,n.id)&&(this.cb.onPlaySfx?.("undo"),this.notifyToast(`${n.name} removida do loadout.`),this.cb.onDataChanged(),this.render(!0))}):(b.className=`jcs-action-btn ${p?"":"emerald"}`,b.disabled=p,b.textContent=p?"Cheio (5/5)":"Equipar",b.onclick=()=>{let k=e.equipHeroSkill(t,n.id);k.ok?(this.cb.onPlaySfx?.("equip"),this.notifyToast(`${n.name} equipada no loadout!`),this.cb.onDataChanged(),this.render(!0)):this.notifyToast(k.reason??"Loadout cheio.")}),g.appendChild(b);let y=document.createElement("button");return y.type="button",y.className="jcs-action-btn",y.style.flex="0 0 auto",y.setAttribute("aria-label",`Pr\xE9-visualizar tiles de ${n.name}`),y.textContent="\u{1F441} Tiles",y.onclick=()=>{this.cb.onPlaySfx?.("click"),this.selectedPreviewSkillId=n.id,this.activeTab="preview",this.render(!1)},g.appendChild(y),h}buildUltimateTreeCard(e){let t=e.levels[0],a=document.createElement("div");return a.className="jcs-skill-card ultimate",a.innerHTML=`
      <div class="jcs-sk-head">
        <div class="jcs-sk-ico" style="border-color:#fde047">${e.icon}</div>
        <div style="flex:1;min-width:0">
          <div style="font-size:12.5px;font-weight:800;color:#fef08a">${N(e.name)}</div>
          <div style="display:flex;align-items:center;gap:4px;margin-top:3px">
            <span class="jcs-tag ult">Arte Suprema</span>
            <span class="jcs-tag tier">100% F\xFAria</span>
          </div>
        </div>
      </div>
      <div class="jcs-sk-meta-line">
        <span>${N(od(e,t))}</span>
        <span style="color:#fef08a;font-weight:800">Fixa</span>
      </div>
      <div class="jcs-sk-actions">
        <button type="button" class="jcs-action-btn" data-preview-ult="1">\u{1F441} Tiles</button>
      </div>
    `,this.registerTooltip(a,()=>({skill:e,level:1,equipped:!0})),a.querySelector("[data-preview-ult]").onclick=()=>{this.cb.onPlaySfx?.("click"),this.selectedPreviewSkillId=e.id,this.activeTab="preview",this.render(!1)},a}renderPreviewPanel(e,t,a,n){this.ensureValidPreviewSkill();let i=t.getHeroClass(a),r=this.getPreviewableSkillIds(a),s=document.createElement("div");s.className="jcs-preview-pills";let l=u=>{let h=u.isUltimate?1:n.skills[u.id]??1;return Math.max(1,Math.min(3,h))},d=new Map;for(let u of r){let h=t.getSkillDef(u)??we[u];if(!h)continue;let g=this.selectedPreviewSkillId===u,f=document.createElement("button");f.type="button",f.className=`jcs-pill-btn ${g?"active":""}`,f.textContent=`${h.icon} ${h.name}${h.isUltimate?" (Suprema)":""}`,f.onclick=()=>{this.cb.onPlaySfx?.("click"),this.selectedPreviewSkillId=u,d.forEach((b,y)=>b.classList.toggle("active",y===u)),this.previewWidget?(this.previewWidget.setSkill(h,l(h),i.sprite),this.previewWidget.playPulse()):this.render(!1)},d.set(u,f),s.appendChild(f)}e.appendChild(s);let c=this.selectedPreviewSkillId&&(t.getSkillDef(this.selectedPreviewSkillId)??we[this.selectedPreviewSkillId])||null;if(!c){let u=document.createElement("div");u.className="jcs-rule-banner",u.textContent="Nenhuma habilidade dispon\xEDvel para pr\xE9-visualiza\xE7\xE3o.",e.appendChild(u);return}let p=document.createElement("div");p.className="jcs-preview-stage";let m=document.createElement("div");m.className="jcs-preview-widget-host",p.appendChild(m),e.appendChild(p),this.previewWidget=new ls(m),this.previewWidget.setSkill(c,l(c),i.sprite),this.previewWidget.playPulse()}buildRightColumn(e,t,a){let n=document.createElement("aside");n.className="jcs-card jcs-col jcs-right-col",n.setAttribute("aria-label","Atributos derivados e distribui\xE7\xE3o RO");let i=document.createElement("div");i.className="jcs-right-inner juno-scroll";let r=Lt(t),s=document.createElement("div");s.className="jcs-sec-head",s.innerHTML=`
      <h2 class="jcs-sec-title">Atributos Derivados</h2>
      <span class="jcs-sec-meta" data-ro-preview-badge style="color:#4ade80">Pr\xE9via RO</span>
    `,i.appendChild(s);let l=document.createElement("div");l.className="jcs-derived-grid";for(let g of sd){let f=document.createElement("div");f.className="jcs-derived-cell",f.setAttribute("data-derived-key",g.key),f.innerHTML=`
        <span class="jcs-derived-lbl">${g.label}</span>
        <span class="jcs-derived-val">
          <span data-derived-num>0</span>
          <span data-derived-delta></span>
        </span>
      `,l.appendChild(f)}i.appendChild(l);let d=document.createElement("div");d.className="jcs-sec-head",d.style.marginTop="2px",d.innerHTML=`
      <h2 class="jcs-sec-title">Atributos (RO)</h2>
      <span class="jcs-sec-meta" data-ro-points>Pontos Livres: <strong>${a.statPoints}</strong></span>
    `,i.appendChild(d);let c=e.getHeroClass(t);if(c.statSynergyNote){let g=document.createElement("div");g.className="jcs-syn-banner",g.textContent=`\u2726 ${c.statSynergyNote}`,i.appendChild(g)}let p=document.createElement("div");p.className="jcs-ro-list";for(let g of oa){let f=nr[g],b=c.recommendedStats?.includes(g),y=document.createElement("div");y.className="jcs-ro-row",y.title=`${f.label}: ${f.desc}`,y.innerHTML=`
        <div class="jcs-ro-meta">
          <span class="jcs-ro-short">${f.short}</span>
          <span class="jcs-ro-name">${N(f.label)}${b?'<span class="jcs-ro-star" title="Atributo principal desta classe">\u2605 Principal</span>':""}</span>
        </div>
        <div class="jcs-ro-ctrl">
          <button type="button" class="jcs-step-btn" data-ro-dec="${g}" aria-label="Diminuir ${f.label}">\u2212</button>
          <span class="jcs-ro-val" data-ro-val="${g}">
            <span data-ro-num>0</span><small class="jcs-ro-diff" data-ro-diff></small>
          </span>
          <button type="button" class="jcs-step-btn" data-ro-inc="${g}" aria-label="Aumentar ${f.label}">+</button>
        </div>
      `;let k=y.querySelector(`[data-ro-dec="${g}"]`),T=y.querySelector(`[data-ro-inc="${g}"]`);k.onclick=()=>{this.draftRoStats[g]>r[g]&&(this.draftRoStats={...this.draftRoStats,[g]:this.draftRoStats[g]-1},this.cb.onPlaySfx?.("click"),this.updateRoDraftUI(e))},T.onclick=()=>{(e.previewHeroRoStats(t,this.draftRoStats)?.remainingPoints??0)>0&&(this.draftRoStats={...this.draftRoStats,[g]:this.draftRoStats[g]+1},this.cb.onPlaySfx?.("click"),this.updateRoDraftUI(e))},p.appendChild(y)}i.appendChild(p);let m=document.createElement("div");m.className="jcs-ro-actions";let u=document.createElement("button");u.type="button",u.className="jcs-action-btn",u.setAttribute("data-ro-confirm","1"),u.textContent="Confirmar Pontos",u.onclick=()=>{let g=e.applyHeroRoStats(t,this.draftRoStats);g.ok?(this.syncDraftFromSaved(),this.cb.onPlaySfx?.("levelup"),this.notifyToast("Atributos confirmados!"),this.cb.onDataChanged(),this.updateRoDraftUI(e),this.updateFooterRosterPoints(e,t)):this.notifyToast(g.reason??"N\xE3o foi poss\xEDvel aplicar atributos.")},m.appendChild(u);let h=document.createElement("button");return h.type="button",h.className="jcs-action-btn danger",h.setAttribute("data-ro-reset","1"),h.textContent="Resetar",h.onclick=()=>{e.resetHeroRoStats(t)&&(this.syncDraftFromSaved(),this.cb.onPlaySfx?.("undo"),this.notifyToast("Atributos resetados \u2014 pontos devolvidos!"),this.cb.onDataChanged(),this.updateRoDraftUI(e),this.updateFooterRosterPoints(e,t))},m.appendChild(h),i.appendChild(m),n.appendChild(i),this.updateRoDraftUI(e,n),n}updateRoDraftUI(e,t=this.root){let a=this.selectedHeroId,n=e.save.heroes[a];if(!n)return;let i=Lt(a),r=n.roStats??i,s=e.previewHeroRoStats(a,this.draftRoStats),l=s?.next??e.getHeroDerivedStats(a),d=s?.deltas,c=s?.remainingPoints??n.statPoints,p=this.hasUnsavedRoDraft(),m=oa.some(b=>r[b]>i[b])||p,u=t.querySelector("[data-ro-preview-badge]");u&&(u.style.visibility=p?"visible":"hidden");for(let b of sd){let y=t.querySelector(`[data-derived-key="${b.key}"]`);if(!y)continue;let k=y.querySelector("[data-derived-num]"),T=y.querySelector("[data-derived-delta]"),x=l?.[b.key]??0,j=d?.[b.key]??0;k&&(k.textContent=`${x}${b.suffix??""}`),T&&(j!==0?(T.textContent=`${j>0?"+":""}${j}${b.suffix??""}`,T.className=j>0?"jcs-d-pos":"jcs-d-neg"):(T.textContent="",T.className=""))}let h=t.querySelector("[data-ro-points]");if(h){h.style.color=c>0?"#fde047":"#cbd5e1";let b=h.querySelector("strong");b&&(b.textContent=String(c))}let g=t.querySelector("[data-ro-confirm]"),f=t.querySelector("[data-ro-reset]");for(let b of oa){let y=this.draftRoStats[b],k=r[b],T=y-k,x=y>i[b],j=c>0,M=t.querySelector(`[data-ro-val="${b}"]`);if(M){M.classList.toggle("changed",T>0),M.classList.toggle("lowered",T<0);let R=M.querySelector("[data-ro-num]"),I=M.querySelector("[data-ro-diff]");R&&(R.textContent=String(y)),I&&(I.textContent=T!==0?` (${T>0?"+":""}${T})`:"")}let P=t.querySelector(`[data-ro-dec="${b}"]`);if(P){let R=document.activeElement===P&&P.matches(":focus-visible");P.disabled=!x,!x&&R&&t.querySelector(`[data-ro-inc="${b}"]`)?.focus()}let H=t.querySelector(`[data-ro-inc="${b}"]`);if(H){let R=document.activeElement===H&&H.matches(":focus-visible");H.disabled=!j,!j&&R&&(g&&p&&s?.valid?g.focus():t.querySelector(`[data-ro-dec="${b}"]`)?.focus())}}g&&(g.disabled=!p||!s?.valid,g.classList.toggle("primary",p&&!!s?.valid)),f&&(f.disabled=!m)}updateFooterRosterPoints(e,t){let a=e.save.heroes[t],n=this.root.querySelector(`[data-roster-pts="${t}"]`);if(!a||!n)return;let i=(a.skillPoints??0)+(a.statPoints??0);i>0?(n.textContent=`+${i} pt`,n.style.display=""):(n.textContent="",n.style.display="none")}buildFooterCarousel(e,t){let a=ci(e),n=Math.max(0,a.indexOf(t)),i=document.createElement("footer");i.className="jcs-footer",i.setAttribute("aria-label","Carrossel de personagens da equipe");let r=document.createElement("button");r.type="button",r.className="jcs-nav-arrow",r.textContent="\u2190",r.setAttribute("aria-label","Personagem anterior"),r.onclick=()=>{if(a.length<=1)return;let d=(n-1+a.length)%a.length;this.switchHero(a[d])},i.appendChild(r);let s=document.createElement("div");s.className="jcs-roster-strip juno-scroll",a.forEach((d,c)=>{let p=e.getHeroClass(d),m=e.save.heroes[d],u=e.canEvolve(d),h=(m?.skillPoints??0)+(m?.statPoints??0),g=d===t,f=document.createElement("button");f.type="button",f.className=`jcs-roster-chip ${g?"active":""}`,f.setAttribute("aria-current",g?"true":"false"),f.innerHTML=`
        <img src="${pn[p.sprite]}" alt="${N(p.name)}" />
        <div class="jcs-roster-meta">
          <span class="jcs-roster-name">
            <span style="color:#dfc37d;font-size:10px">${String(c+1).padStart(2,"0")}</span>
            <span>${N(p.shortName)}</span>
          </span>
          <span class="jcs-roster-sub">
            <span>Nvl ${m?.level??1}</span>
            ${u?'<span class="jcs-dot-evo">\u2605 EVO</span>':""}
            <span class="jcs-dot-pts" data-roster-pts="${d}" style="${h>0?"":"display:none"}">${h>0?`+${h} pt`:""}</span>
          </span>
        </div>
      `,f.onclick=()=>this.switchHero(d),s.appendChild(f)}),i.appendChild(s);let l=document.createElement("button");return l.type="button",l.className="jcs-nav-arrow",l.textContent="\u2192",l.setAttribute("aria-label","Pr\xF3ximo personagem"),l.onclick=()=>{if(a.length<=1)return;let d=(n+1)%a.length;this.switchHero(a[d])},i.appendChild(l),i}};var ld="juno-stage-preview-css",Ia="stagePreviewOverlay";function yo(o){let e=Object.keys(o),t=["h1","h2","h3","h4","h5"];return[...t.filter(a=>e.includes(a)),...e.filter(a=>!t.includes(a))]}function ps(o,e){return o.x!==e.x||o.y!==e.y?!1:o.layerId&&e.layerId?o.layerId===e.layerId:!0}var np=`
/* \u2500\u2500 Cr\xF4nicas de Juno: Tela 5 \u2014 Preview da Fase & Respawn \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
#${Ia} {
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
#${Ia}.hidden {
  display: none !important;
}
#${Ia} * {
  box-sizing: border-box;
}
#${Ia} :where(button):focus-visible {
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
  #${Ia} { padding: 8px 10px 10px; }
  .jsp-dock-body { flex-direction: column; align-items: stretch; }
  .jsp-play-btn { width: 100%; height: 44px; }
}

/* Safe-area & mobile landscape/touch adaptation */
#${Ia} {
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
  #${Ia} {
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
`,us=class{constructor(e){S(this,"cb");S(this,"overlay");S(this,"visible",!1);S(this,"engine",null);S(this,"stage",null);S(this,"maxDeploy",3);S(this,"deployTiles",[]);S(this,"deployment",[]);S(this,"lastDeployment",[]);S(this,"selectedHeroId",null);S(this,"draggedHeroId",null);S(this,"keyBound",!1);S(this,"onWindowKeyDown",e=>{this.visible&&(document.querySelector(".jc-help-backdrop, dialog[open]")||e.key==="Escape"&&(e.preventDefault(),e.stopPropagation(),this.cb.onPlaySfx?.("click"),this.cb.onBackToMap()))});this.cb=e,this.ensureStyles(),this.overlay=this.buildOverlay(),document.body.appendChild(this.overlay)}ensureStyles(){if(kt(),document.getElementById(ld))return;let e=document.createElement("style");e.id=ld,e.textContent=np,document.head.appendChild(e)}buildOverlay(){let e=document.getElementById(Ia);e&&e.remove();let t=document.createElement("div");return t.id=Ia,t.className="hidden",t}bindKeys(e){e&&!this.keyBound?(window.addEventListener("keydown",this.onWindowKeyDown,!0),this.keyBound=!0):!e&&this.keyBound&&(window.removeEventListener("keydown",this.onWindowKeyDown,!0),this.keyBound=!1)}resolveStageDeployTiles(e,t){let a=Array.isArray(t.deployTiles)&&t.deployTiles.length>0?t.deployTiles:t.spawns.filter(r=>r.team==="hero").map(r=>({x:r.x,y:r.y,layerId:r.layerId})),n=[],i=new Set;for(let r of a){let s=Je(t,r.x,r.y,r.layerId,e.state.elevMap);if(!s||s.blocked)continue;let l=s.layerId||void 0,d=ke(s.x,s.y,l);i.has(d)||(i.add(d),n.push(l?{x:s.x,y:s.y,layerId:l}:{x:s.x,y:s.y}))}return n}findDeployTile(e){return this.deployTiles.find(t=>ps(t,e))??null}filterValidLastDeployment(e){if(!this.engine||!Array.isArray(e)||e.length===0)return[];let t=this.engine.save.heroes,a=new Set,n=new Set,i=[];for(let r of e){if(!r||!t[r.heroId]||a.has(r.heroId))continue;let s=this.findDeployTile({x:r.x,y:r.y,layerId:r.layerId});if(!s)continue;let l=ke(s.x,s.y,s.layerId);if(!n.has(l)&&(a.add(r.heroId),n.add(l),i.push({heroId:r.heroId,x:s.x,y:s.y,...s.layerId?{layerId:s.layerId}:{}}),i.length>=this.maxDeploy))break}return i}pickFirstUnplacedHeroId(){return this.engine?yo(this.engine.save.heroes).find(t=>!this.deployment.some(a=>a.heroId===t))??null:null}notifySelectionChanged(){this.cb.onSelectHeroChanged?.(this.selectedHeroId)}notifyDeploymentChanged(){this.cb.onDeploymentChanged?.(this.getDeployment())}syncCardSelectionClasses(){this.overlay.querySelectorAll(".jsp-hero-card").forEach(e=>{let t=e.dataset.heroId??null,a=!!(t&&this.selectedHeroId===t);e.classList.toggle("selected",a),e.classList.toggle("dragging",!!(t&&this.draggedHeroId===t))})}show(e,t,a){this.engine=e,this.stage=t,this.maxDeploy=Math.max(1,t.maxDeploy??3),this.deployTiles=this.resolveStageDeployTiles(e,t),this.lastDeployment=(a??e.save.lastDeployment??[]).map(i=>({...i}));let n=this.filterValidLastDeployment(this.lastDeployment);this.deployment=n,this.deployment.length===0&&this.populateAutoDeployment(!1),this.draggedHeroId=null,this.selectedHeroId=this.deployment.length<this.maxDeploy?this.pickFirstUnplacedHeroId():null,this.visible=!0,this.overlay.classList.remove("hidden"),this.bindKeys(!0),this.render()}hide(){this.visible=!1,this.draggedHeroId=null,this.overlay.classList.add("hidden"),this.bindKeys(!1)}isVisible(){return this.visible}getDeployment(){return this.deployment.map(e=>({...e}))}getDeployTiles(){return this.deployTiles.map(e=>({...e}))}getSelectedHeroId(){return this.selectedHeroId}removeHero(e){let t=this.deployment.findIndex(a=>a.heroId===e);return t===-1?!1:(this.deployment.splice(t,1),this.selectedHeroId=e,this.cb.onPlaySfx?.("undo"),this.notifyDeploymentChanged(),this.notifySelectionChanged(),this.render(),!0)}populateAutoDeployment(e){if(!this.engine||!this.stage)return;if(e){let i=this.filterValidLastDeployment(this.lastDeployment);this.deployment.length===0&&i.length>0&&(this.deployment=i)}let t=new Set(this.deployment.map(i=>i.heroId)),a=new Set(this.deployment.map(i=>ke(i.x,i.y,i.layerId))),n=yo(this.engine.save.heroes);if(this.deployment.length===0)for(let i of n){if(this.deployment.length>=this.maxDeploy)break;let r=this.stage.spawns.find(d=>d.team==="hero"&&d.id===i);if(!r)continue;let s=this.findDeployTile({x:r.x,y:r.y,layerId:r.layerId});if(!s)continue;let l=ke(s.x,s.y,s.layerId);a.has(l)||(t.add(i),a.add(l),this.deployment.push({heroId:i,x:s.x,y:s.y,...s.layerId?{layerId:s.layerId}:{}}))}for(let i of n){if(this.deployment.length>=this.maxDeploy)break;if(t.has(i))continue;let r=this.deployTiles.find(s=>!a.has(ke(s.x,s.y,s.layerId)));if(!r)break;t.add(i),a.add(ke(r.x,r.y,r.layerId)),this.deployment.push({heroId:i,x:r.x,y:r.y,...r.layerId?{layerId:r.layerId}:{}})}}applyAutoDeployment(){!this.engine||!this.stage||(this.populateAutoDeployment(!0),this.selectedHeroId=this.deployment.length<this.maxDeploy?this.pickFirstUnplacedHeroId():null,this.cb.onPlaySfx?.("equip"),this.notifyDeploymentChanged(),this.notifySelectionChanged(),this.render())}clearDeployment(){!this.engine||this.deployment.length===0||(this.deployment=[],this.selectedHeroId=this.pickFirstUnplacedHeroId(),this.cb.onPlaySfx?.("undo"),this.notifyDeploymentChanged(),this.notifySelectionChanged(),this.render())}placeOrSwapHeroOnTile(e,t){if(!this.engine||!this.engine.save.heroes[e])return!1;let a=this.deployment.find(i=>i.heroId===e)??null,n=this.deployment.find(i=>ps({x:i.x,y:i.y,layerId:i.layerId},t))??null;if(n&&a&&n.heroId===a.heroId)return this.selectedHeroId=null,this.cb.onPlaySfx?.("click"),this.notifySelectionChanged(),this.render(),!0;if(n&&a){let i=a.x,r=a.y,s=a.layerId;a.x=n.x,a.y=n.y,a.layerId=n.layerId,n.x=i,n.y=r,n.layerId=s,this.selectedHeroId=null}else if(n&&!a)n.heroId=e,this.selectedHeroId=this.deployment.length<this.maxDeploy?this.pickFirstUnplacedHeroId():null;else if(!n&&a)a.x=t.x,a.y=t.y,a.layerId=t.layerId,this.selectedHeroId=null;else{if(this.deployment.length>=this.maxDeploy)return this.cb.onToast?.(`Limite de ${this.maxDeploy} her\xF3is atingido! Clique num her\xF3i em campo para trocar ou remova com bot\xE3o direito.`),!1;this.deployment.push({heroId:e,x:t.x,y:t.y,...t.layerId?{layerId:t.layerId}:{}}),this.selectedHeroId=this.deployment.length<this.maxDeploy?this.pickFirstUnplacedHeroId():null}return this.cb.onPlaySfx?.("equip"),this.notifyDeploymentChanged(),this.notifySelectionChanged(),this.render(),!0}handleCanvasClick(e){if(!this.visible||!e||!this.engine)return!1;let t=this.deployment.find(n=>ps({x:n.x,y:n.y,layerId:n.layerId},e))??null;if(t&&!this.selectedHeroId)return this.selectedHeroId=t.heroId,this.cb.onPlaySfx?.("click"),this.notifySelectionChanged(),this.render(),!0;let a=this.findDeployTile(e);return a?this.selectedHeroId?this.placeOrSwapHeroOnTile(this.selectedHeroId,a):(this.cb.onToast?.(Qe()?"Toque em um her\xF3i abaixo e depois em um tile azul (segure para remover).":"Selecione um her\xF3i na barra inferior (ou arraste at\xE9 um tile azul)."),!1):(this.selectedHeroId&&this.cb.onToast?.("Posicione nos tiles azuis de respawn."),!1)}handleCanvasRightClick(e){if(!this.visible||!e)return!1;let t=this.deployment.find(a=>ps({x:a.x,y:a.y,layerId:a.layerId},e));return t?this.removeHero(t.heroId):!1}handleCanvasDrop(e,t){let a=t||this.draggedHeroId||this.selectedHeroId;if(this.draggedHeroId=null,!this.visible||!e||!a)return this.syncCardSelectionClasses(),!1;let n=this.findDeployTile(e);return n?this.placeOrSwapHeroOnTile(a,n):(this.cb.onToast?.("Solte o her\xF3i em um tile azul de respawn."),this.syncCardSelectionClasses(),!1)}render(){if(!this.engine||!this.stage)return;let e=this.engine,t=this.stage,a=e.save,n=this.deployment.length,i=St(t.name)||t.name,r=yo(a.heroes),s=n===0?"empty":n>=this.maxDeploy?"full":"",l=r.map(d=>{let c=a.heroes[d],p=e.getHeroClass(d),m=this.deployment.some(g=>g.heroId===d),u=this.selectedHeroId===d,h=m?u?"Em campo, selecionado":"Em campo":u?"Selecionado":"Dispon\xEDvel";return`
          <div
            class="jsp-hero-card ${m?"placed":""} ${u?"selected":""}"
            data-hero-id="${N(d)}"
            draggable="true"
            role="button"
            tabindex="0"
            aria-pressed="${u?"true":"false"}"
            aria-label="${N(`${p.name} LV ${c.level} \u2014 ${h}`)}"
            title="${N(`${p.name} \u2022 LV ${c.level}`)}"
            style="--cls-accent:${N(p.accent)}"
          >
            <div class="jsp-card-visual">
              <img class="jsp-portrait" src="${N(jt[p.portrait])}" alt="${N(p.name)}" draggable="false" />
              <span class="jsp-card-lvl">LV ${c.level}</span>
            </div>
            ${m?`<button type="button" class="jsp-remove-btn" data-remove-hero="${N(d)}" aria-label="Remover ${N(p.name)} do campo" title="Remover do campo">\xD7</button>`:""}
          </div>
        `}).join("");this.overlay.innerHTML=`
      <header class="jsp-top">
        <div class="jsp-top-left">
          <button id="jspBackBtn" type="button" class="jsp-back-btn">
            <span>\u2190</span>
            <span>Mapa</span>
          </button>
          <div class="jsp-stage-info">
            <h1 class="jsp-stage-title">${N(i)}</h1>
          </div>
        </div>

        <div class="jsp-top-right">
          <div class="jsp-counter ${s}" aria-live="polite">
            <strong>${n}/${this.maxDeploy}</strong>
          </div>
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
    `,this.overlay.querySelector("#jspBackBtn")?.addEventListener("click",()=>{this.cb.onPlaySfx?.("click"),this.cb.onBackToMap()}),this.overlay.querySelector("#jspClearBtn")?.addEventListener("click",()=>{this.clearDeployment()}),this.overlay.querySelector("#jspAutoBtn")?.addEventListener("click",()=>{this.applyAutoDeployment()}),this.overlay.querySelector("#jspPlayBtn")?.addEventListener("click",()=>{this.deployment.length!==0&&(this.cb.onPlaySfx?.("click"),this.cb.onPlayBattle(this.getDeployment()))}),this.overlay.querySelectorAll("[data-remove-hero]").forEach(d=>{d.addEventListener("click",c=>{c.stopPropagation();let p=d.dataset.removeHero;p&&this.removeHero(p)})}),this.overlay.querySelectorAll(".jsp-hero-card").forEach(d=>{let c=d.dataset.heroId;if(!c)return;let p=()=>{this.selectedHeroId=this.selectedHeroId===c?null:c,this.cb.onPlaySfx?.("click"),this.notifySelectionChanged(),this.render()};d.addEventListener("click",()=>{p()}),d.addEventListener("keydown",m=>{if(m.key==="Enter"||m.key===" "){if(m.target!==d)return;m.preventDefault(),p()}}),d.addEventListener("dragstart",m=>{this.draggedHeroId=c,this.selectedHeroId=c,m.dataTransfer&&(m.dataTransfer.setData("text/plain",c),m.dataTransfer.effectAllowed="move"),this.syncCardSelectionClasses(),this.notifySelectionChanged()}),d.addEventListener("dragend",()=>{this.draggedHeroId=null,this.syncCardSelectionClasses()})})}};var dd="juno-campaign-flow-css",Nn="campaignFlowOverlay",ms=224,cd=128,hs=72,ip=`
/* \u2500\u2500 Tactics Ogre: Reborn Inspired Warren Report & Cartography Studio \u2500\u2500 */
#${Nn} {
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
#${Nn}.hidden {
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
  width: ${ms}px;
  height: ${cd}px;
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
  top: ${hs-9}px;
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
html.is-short #${Nn} {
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
  #${Nn} {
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
`,fs=class{constructor(e){S(this,"cb");S(this,"root");S(this,"visible",!1);S(this,"stages",[]);S(this,"projectStageIds",new Set);S(this,"graph",Wt());S(this,"viewMode","flow");S(this,"selectedId",null);S(this,"linkingFromId",null);S(this,"dirty",!1);S(this,"saving",!1);S(this,"mobilePanel","none");S(this,"dragNodeId",null);S(this,"dragStartMouseX",0);S(this,"dragStartMouseY",0);S(this,"dragOrigX",0);S(this,"dragOrigY",0);S(this,"dragMoved",!1);S(this,"wireStartId",null);S(this,"wirePointerX",0);S(this,"wirePointerY",0);S(this,"mapDragId",null);S(this,"mapDragMoved",!1);S(this,"onGlobalPointerMove",e=>{if(this.visible){if(this.dragNodeId){let t=e.clientX-this.dragStartMouseX,a=e.clientY-this.dragStartMouseY;(Math.abs(t)>4||Math.abs(a)>4)&&(this.dragMoved=!0);let n=this.graph.nodes.find(i=>i.stageId===this.dragNodeId);if(n){n.flowX=Math.max(16,Math.min(1520-ms-16,Math.round(this.dragOrigX+t))),n.flowY=Math.max(16,Math.min(760-cd-16,Math.round(this.dragOrigY+a)));let i=this.root.querySelector(`.cfs-node-card[data-node-id="${CSS.escape(n.stageId)}"]`);i&&(i.style.left=`${n.flowX}px`,i.style.top=`${n.flowY}px`,i.classList.add("dragging")),this.updateFlowEdgesInDom()}return}if(this.wireStartId){let t=this.root.querySelector("#cfsFlowBoard");if(t){let a=t.getBoundingClientRect();this.wirePointerX=e.clientX-a.left,this.wirePointerY=e.clientY-a.top,this.updateFlowEdgesInDom()}return}if(this.mapDragId){let t=this.root.querySelector("#cfsMapStage"),a=this.graph.nodes.find(n=>n.stageId===this.mapDragId);if(t&&a){let n=t.getBoundingClientRect(),i=(e.clientX-n.left)/Math.max(1,n.width)*100,r=(e.clientY-n.top)/Math.max(1,n.height)*100;a.mapX=Math.max(4,Math.min(96,Math.round(i*10)/10)),a.mapY=Math.max(8,Math.min(90,Math.round(r*10)/10)),this.mapDragMoved=!0;let s=this.root.querySelector(`.cfs-map-pin[data-map-id="${CSS.escape(a.stageId)}"]`);s&&(s.style.left=`${a.mapX}%`,s.style.top=`${a.mapY}%`,s.classList.add("dragging")),this.updateMapRoutesInDom();let l=this.root.querySelector("#cfsCoordsReadout");l&&(l.textContent=`X ${a.mapX.toFixed(1)}% \u2022 Y ${a.mapY.toFixed(1)}%`)}}}});S(this,"onGlobalPointerUp",e=>{if(this.visible){if(this.dragNodeId){let t=this.dragMoved,a=this.dragNodeId;this.dragNodeId=null,this.dragMoved=!1,this.root.querySelectorAll(".cfs-node-card.dragging").forEach(n=>n.classList.remove("dragging")),t&&(this.markDirty(!0),this.render(),this.announce(`N\xF3 ${a} reposicionado.`));return}if(this.wireStartId){let t=this.wireStartId;this.wireStartId=null;let i=document.elementFromPoint(e.clientX,e.clientY)?.closest("[data-node-id]")?.dataset.nodeId??null;if(i&&i!==t){let r=qi(this.graph,t,i);r.ok?(this.graph=r.graph,this.cb.onPlaySfx?.("equip"),this.markDirty(),this.announce("Rota conectada.")):(this.cb.onToast?.(r.reason??"N\xE3o foi poss\xEDvel ligar estas fases.",2800),this.render())}else this.updateFlowEdgesInDom();return}if(this.mapDragId){let t=this.mapDragMoved,a=this.mapDragId;this.mapDragId=null,this.mapDragMoved=!1,this.root.querySelectorAll(".cfs-map-pin.dragging").forEach(n=>n.classList.remove("dragging")),t&&(this.markDirty(!0),this.render(),this.announce(`Posi\xE7\xE3o no mapa de ${a} atualizada.`))}}});this.cb=e,this.ensureStyles(),this.root=this.buildRoot(),document.body.appendChild(this.root),window.addEventListener("pointermove",this.onGlobalPointerMove),window.addEventListener("pointerup",this.onGlobalPointerUp),window.addEventListener("pointercancel",this.onGlobalPointerUp)}ensureStyles(){if(kt(),document.getElementById(dd))return;let e=document.createElement("style");e.id=dd,e.textContent=ip,document.head.appendChild(e)}buildRoot(){let e=document.getElementById(Nn);e&&e.remove();let t=document.createElement("div");return t.id=Nn,t.className="hidden",t}show(e){if(this.stages=[...e.stages],this.projectStageIds=new Set(e.projectStageIds??[]),this.graph=Ht(e.graph),this.viewMode=e.initialView??this.viewMode,e.focusStageId&&this.graph.nodes.some(t=>t.stageId===e.focusStageId))this.selectedId=e.focusStageId;else if(!this.selectedId||!this.graph.nodes.some(t=>t.stageId===this.selectedId)){let t=Ta(this.graph);this.selectedId=t[0]?.stageId??null}this.linkingFromId=null,this.dirty=!1,this.visible=!0,this.root.classList.remove("hidden"),this.render()}updateData(e){this.stages=[...e.stages],e.projectStageIds&&(this.projectStageIds=new Set(e.projectStageIds)),e.graph&&(this.graph=Ht(e.graph)),e.focusStageId&&(this.selectedId=e.focusStageId),this.visible&&this.render()}hide(){this.visible=!1,this.mobilePanel="none",this.linkingFromId=null,this.dragNodeId=null,this.wireStartId=null,this.mapDragId=null,this.root.classList.add("hidden")}isVisible(){return this.visible}getStageById(e){return this.stages.find(t=>t.id===e)}getThumb(e){if(e?.paintedBackdrop?.imageUrl)return e.paintedBackdrop.imageUrl;if(e&&da[e.id]){if(e.id==="cliff-of-harpies")return"./assets/bg/stage1-penhasco-clean.jpg";if(e.id==="broken-wind-bridge")return"./assets/bg/stage2-ponte-clean.jpg";if(e.id==="shattered-sky-altar")return"./assets/bg/stage3-altar-clean.jpg"}return"./assets/bg/stage1-penhasco-clean.jpg"}announce(e){let t=this.root.querySelector(".cfs-sr-live");t&&(t.textContent=e)}markDirty(e=!1){this.dirty=!0;let t=this.root.querySelector("#cfsDirtyPill");t&&(t.textContent="\u25CF Altera\xE7\xF5es n\xE3o salvas",t.classList.add("dirty")),e||this.render()}async handleSave(){if(this.saving)return;this.saving=!0,this.cb.onPlaySfx?.("equip");let e=await dl(this.graph);this.saving=!1,e.ok?(this.dirty=!1,this.cb.onGraphSaved(Ht(this.graph)),this.cb.onToast?.(e.savedToDisk?"\u{1F4BE} Fluxograma e mapa salvos em assets/stages/campaign.json!":"\u{1F4BE} Fluxograma salvo localmente no navegador!",3200),this.render()):this.cb.onToast?.(`Falha ao salvar campanha: ${e.error??"erro desconhecido"}`,3500)}buildBezier(e,t,a,n){let i=Math.max(55,Math.abs(a-e)*.45);return{d:`M ${e} ${t} C ${e+i} ${t}, ${a-i} ${n}, ${a} ${n}`,mx:(e+a)/2,my:(t+n)/2}}updateFlowEdgesInDom(){let e=this.root.querySelector("#cfsEdgesSvg");if(!e)return;let t=new Map(this.graph.nodes.map(n=>[n.stageId,n])),a=`
      <defs>
        <marker id="cfsArrow" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#f7d98b" />
        </marker>
      </defs>
    `;for(let n of this.graph.nodes)for(let i of n.nextIds){let r=t.get(i);if(!r)continue;let s=n.flowX+ms,l=n.flowY+hs,d=r.flowX,c=r.flowY+hs,{d:p,mx:m,my:u}=this.buildBezier(s,l,d,c);a+=`
          <g class="cfs-edge-group" data-edge-from="${N(n.stageId)}" data-edge-to="${N(i)}">
            <path d="${p}" class="cfs-edge-hit" />
            <path d="${p}" class="cfs-edge-shadow" />
            <path d="${p}" class="cfs-edge-path" marker-end="url(#cfsArrow)" />
            <circle cx="${m}" cy="${u}" r="9.5" class="cfs-edge-del-bg" />
            <text x="${m}" y="${u}" class="cfs-edge-del-txt">\xD7</text>
          </g>
        `}if(this.wireStartId){let n=t.get(this.wireStartId);if(n){let{d:i}=this.buildBezier(n.flowX+ms,n.flowY+hs,this.wirePointerX,this.wirePointerY);a+=`<path d="${i}" class="cfs-wire-draft" />`}}e.innerHTML=a,e.querySelectorAll(".cfs-edge-group").forEach(n=>{n.addEventListener("click",i=>{i.stopPropagation();let r=n.dataset.edgeFrom,s=n.dataset.edgeTo;!r||!s||(this.cb.onPlaySfx?.("undo"),this.graph=Xs(this.graph,r,s),this.markDirty())})})}updateMapRoutesInDom(){let e=this.root.querySelector("#cfsMapRoutesSvg");if(!e)return;let t=new Map(this.graph.nodes.map(n=>[n.stageId,n])),a="";for(let n of this.graph.nodes)for(let i of n.nextIds){let r=t.get(i);if(!r)continue;let s=(n.mapX+r.mapX)/2,l=Math.min(n.mapY,r.mapY)-9;a+=`
          <path d="M ${n.mapX} ${n.mapY} Q ${s} ${l} ${r.mapX} ${r.mapY}" class="cfs-map-line-bg" />
          <path d="M ${n.mapX} ${n.mapY} Q ${s} ${l} ${r.mapX} ${r.mapY}" class="cfs-map-line" />
        `}e.innerHTML=a}render(){let e=Ta(this.graph),t=new Map;e.forEach((d,c)=>{t.set(d.stageId,{order:c+1,roman:Di(c+1)})});let a=new Set(this.graph.nodes.map(d=>d.stageId)),n=this.selectedId?this.graph.nodes.find(d=>d.stageId===this.selectedId)??null:null,i=n?this.getStageById(n.stageId):void 0,r=this.stages.map(d=>{let c=a.has(d.id),p=t.get(d.id),m=!!da[d.id],h=this.projectStageIds.has(d.id)?"Pasta":m?"Oficial":"Custom",g=d.spawns.filter(b=>b.team==="enemy").length;return`
          <div class="cfs-lib-card ${this.selectedId===d.id?"selected":""}">
            <div class="cfs-lib-top">
              <img class="cfs-lib-thumb" src="${N(this.getThumb(d))}" alt="" />
              <div class="cfs-lib-meta">
                <span class="cfs-lib-name">${N(St(d.name))}</span>
                <div class="cfs-lib-sub">
                  <span>${d.gridSize}\xD7${d.gridSize} \u2022 ${g} in.</span>
                  <span class="cfs-badge ${c?"in-flow":"off-flow"}">${c&&p?`Cap. ${p.roman}`:h}</span>
                </div>
              </div>
            </div>
            <div class="cfs-lib-actions">
              ${c?`<button type="button" class="cfs-btn small" data-lib-select="${N(d.id)}">Focar</button>`:`<button type="button" class="cfs-btn small primary" data-lib-add="${N(d.id)}">+ No Mapa</button>`}
              <button type="button" class="cfs-btn small" data-lib-edit="${N(d.id)}">\u270E Editar</button>
            </div>
          </div>
        `}).join(""),s="";if(this.viewMode==="flow"){let d=this.graph.nodes.map(c=>{let p=this.getStageById(c.stageId),m=t.get(c.stageId),u=p?St(p.name):c.stageId,h=p?p.spawns.filter(k=>k.team==="enemy").length:0,g=p?.maxDeploy??3,f=this.selectedId===c.stageId,b=!!this.linkingFromId&&this.linkingFromId!==c.stageId&&!ti(this.graph,this.linkingFromId,c.stageId),y=this.linkingFromId===c.stageId;return`
            <article
              class="cfs-node-card ${f?"selected":""} ${b?"linking-target":""}"
              style="left:${c.flowX}px;top:${c.flowY}px"
              data-node-id="${N(c.stageId)}"
              tabindex="0"
              aria-label="Cap\xEDtulo ${m?.roman??"?"} ${N(u)}"
            >
              <button
                type="button"
                class="cfs-port in"
                data-port-in="${N(c.stageId)}"
                title="Entrada de rota"
                aria-label="Entrada de rota de ${N(u)}"
              ></button>
              <button
                type="button"
                class="cfs-port out"
                data-port-out="${N(c.stageId)}"
                title="Arraste at\xE9 outra fase para criar liga\xE7\xE3o"
                aria-label="Sa\xEDda de rota de ${N(u)}"
              ></button>

              <div class="cfs-node-ribbon">
                <span class="cfs-node-roman">CAP. ${m?.roman??"?"}</span>
                <div class="cfs-node-tags">
                  ${c.isStart?'<span class="cfs-start-seal">In\xEDcio</span>':""}
                </div>
              </div>

              <div class="cfs-node-mid">
                <img class="cfs-node-thumb" src="${N(this.getThumb(p))}" alt="" draggable="false" />
                <div class="cfs-node-text">
                  <div class="cfs-node-title">${N(u)}</div>
                  <div class="cfs-node-sub">${p?`${p.gridSize}\xD7${p.gridSize} \u2022 ${h} in. \u2022 M\xE1x ${g}`:"JSON ausente"}</div>
                </div>
              </div>

              <div class="cfs-node-foot">
                <button type="button" class="cfs-micro-btn" data-node-edit="${N(c.stageId)}">\u270E Editar</button>
                <button type="button" class="cfs-micro-btn ${y?"active":""}" data-node-link="${N(c.stageId)}">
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
            ${d}
          </div>
        </div>
      `}else{let d=e.map((c,p)=>{let m=this.getStageById(c.stageId),u=m?St(m.name):c.stageId;return`
            <button
              type="button"
              class="cfs-map-pin ${this.selectedId===c.stageId?"selected":""}"
              style="left:${c.mapX}%;top:${c.mapY}%"
              data-map-id="${N(c.stageId)}"
              aria-label="Mover ${N(u)} no mapa"
            >
              <div class="cfs-map-ring">
                <img src="${N(this.getThumb(m))}" alt="" draggable="false" />
              </div>
              <div class="cfs-map-label">
                <strong>${Di(p+1)}</strong>
                <span>${N(u)}</span>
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
            ${d}
          </div>
        </div>
      `}let l="";if(!n)l=`
        <div class="cfs-field" style="color:#94a3b8;font-size:12px;line-height:1.5">
          Selecione uma fase no fluxograma ou no mapa ao lado para configurar conex\xF5es, regi\xE3o, fase inicial e coordenadas no continente.
        </div>
      `;else{let d=t.get(n.stageId),c=tl(this.graph,n.stageId),p=this.graph.nodes.filter(m=>m.stageId!==n.stageId&&!n.nextIds.includes(m.stageId)&&!ti(this.graph,n.stageId,m.stageId));l=`
        <div class="cfs-field">
          <span class="cfs-label">Cap\xEDtulo ${d?.roman??"?"}</span>
          <strong style="font-family:Georgia,serif;font-size:14.5px;color:#fff8e6">${N(i?St(i.name):n.stageId)}</strong>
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
            value="${N(n.region??i?.subtitle??"")}"
          />
        </div>

        <div class="cfs-field">
          <span class="cfs-label">Entradas (Desbloqueada por)</span>
          ${c.length===0?'<span style="font-size:11px;color:#94a3b8">Nenhuma fase anterior (raiz).</span>':c.map(m=>{let u=this.getStageById(m),h=t.get(m);return`<div class="cfs-route-chip"><span>${h?`Cap. ${h.roman} \u2014 `:""}${N(u?St(u.name):m)}</span></div>`}).join("")}
        </div>

        <div class="cfs-field">
          <span class="cfs-label">Sa\xEDdas (Libera ao vencer)</span>
          ${n.nextIds.length===0?'<span style="font-size:11px;color:#94a3b8">Fim de rota. Escolha abaixo ou puxe a linha no fluxograma.</span>':n.nextIds.map(m=>{let u=this.getStageById(m),h=t.get(m);return`
                      <div class="cfs-route-chip">
                        <span>\u2192 ${h?`Cap. ${h.roman} \u2014 `:""}${N(u?St(u.name):m)}</span>
                        <button type="button" data-unlink-to="${N(m)}" title="Remover liga\xE7\xE3o">\xD7</button>
                      </div>
                    `}).join("")}
          ${p.length>0?`<div style="display:flex;gap:6px;margin-top:4px">
                   <select id="cfsAddNextSelect" class="cfs-select">
                     ${p.map(m=>{let u=this.getStageById(m.stageId),h=t.get(m.stageId);return`<option value="${N(m.stageId)}">${h?`Cap. ${h.roman}: `:""}${N(u?St(u.name):m.stageId)}</option>`}).join("")}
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
          ${s}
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
    `,this.updateFlowEdgesInDom(),this.updateMapRoutesInDom(),this.bindEvents()}bindEvents(){this.root.querySelector("#cfsBackBtn")?.addEventListener("click",()=>{this.cb.onPlaySfx?.("click"),this.dirty&&this.cb.onGraphSaved(Ht(this.graph)),this.cb.onBack()}),this.root.querySelectorAll("[data-view]").forEach(e=>{e.addEventListener("click",()=>{let t=e.dataset.view;t&&t!==this.viewMode&&(this.cb.onPlaySfx?.("click"),this.viewMode=t,this.linkingFromId=null,this.render())})}),this.root.querySelector("#cfsAutoLayoutBtn")?.addEventListener("click",()=>{this.cb.onPlaySfx?.("click"),this.graph=il(this.graph),this.markDirty()}),this.root.querySelector("#cfsResetGraphBtn")?.addEventListener("click",()=>{this.cb.onPlaySfx?.("undo"),this.graph=Wt(this.stages),this.selectedId=this.graph.nodes[0]?.stageId??null,this.linkingFromId=null,this.markDirty()}),this.root.querySelector("#cfsOpenEditorBtn")?.addEventListener("click",()=>{this.cb.onPlaySfx?.("click"),this.cb.onOpenEditor(this.selectedId??void 0)}),this.root.querySelector("#cfsNewStageBtn")?.addEventListener("click",()=>{this.cb.onPlaySfx?.("click"),this.cb.onCreateNewStage()}),this.root.querySelector("#cfsSaveBtn")?.addEventListener("click",()=>{this.handleSave()}),this.root.querySelector("#cfsMobLibBtn")?.addEventListener("click",()=>{this.cb.onPlaySfx?.("click"),this.mobilePanel=this.mobilePanel==="library"?"none":"library",this.render()}),this.root.querySelector("#cfsMobInspBtn")?.addEventListener("click",()=>{this.cb.onPlaySfx?.("click"),this.mobilePanel=this.mobilePanel==="inspector"?"none":"inspector",this.render()}),this.root.querySelector("#cfsDrawerScrim")?.addEventListener("click",()=>{this.mobilePanel="none",this.render()}),this.root.querySelectorAll("[data-close-drawer]").forEach(e=>{e.addEventListener("click",()=>{this.mobilePanel="none",this.render()})}),this.root.querySelectorAll("[data-lib-select]").forEach(e=>{e.addEventListener("click",()=>{this.selectedId=e.dataset.libSelect??null,this.cb.onPlaySfx?.("click"),this.render()})}),this.root.querySelectorAll("[data-lib-add]").forEach(e=>{e.addEventListener("click",()=>{let t=e.dataset.libAdd,a=t?this.getStageById(t):void 0;a&&(this.cb.onPlaySfx?.("equip"),this.graph=_i(this.graph,a,{afterStageId:this.selectedId??void 0}),this.selectedId=a.id,this.markDirty())})}),this.root.querySelectorAll("[data-lib-edit]").forEach(e=>{e.addEventListener("click",()=>{let t=e.dataset.libEdit;this.cb.onPlaySfx?.("click"),this.cb.onOpenEditor(t)})}),this.root.querySelectorAll(".cfs-node-card").forEach(e=>{let t=e.dataset.nodeId;e.addEventListener("pointerdown",a=>{if(a.button!==0||a.target.closest("button"))return;if(this.linkingFromId&&this.linkingFromId!==t){let r=qi(this.graph,this.linkingFromId,t);this.linkingFromId=null,r.ok?(this.graph=r.graph,this.cb.onPlaySfx?.("equip"),this.markDirty()):(this.cb.onToast?.(r.reason??"Liga\xE7\xE3o recusada.",2600),this.render());return}let i=this.graph.nodes.find(r=>r.stageId===t);i&&(this.selectedId=t,this.dragNodeId=t,this.dragStartMouseX=a.clientX,this.dragStartMouseY=a.clientY,this.dragOrigX=i.flowX,this.dragOrigY=i.flowY,this.dragMoved=!1,this.root.querySelectorAll(".cfs-node-card").forEach(r=>{r.classList.toggle("selected",r.dataset.nodeId===t)}))}),e.addEventListener("click",a=>{a.target.closest("button")||this.dragMoved||(this.selectedId=t,this.render())})}),this.root.querySelectorAll("[data-port-out]").forEach(e=>{e.addEventListener("pointerdown",t=>{if(t.button!==0)return;t.stopPropagation();let a=e.dataset.portOut;this.wireStartId=a,this.selectedId=a;let n=this.root.querySelector("#cfsFlowBoard");if(n){let i=n.getBoundingClientRect();this.wirePointerX=t.clientX-i.left,this.wirePointerY=t.clientY-i.top,this.updateFlowEdgesInDom()}})}),this.root.querySelectorAll("[data-node-edit]").forEach(e=>{e.addEventListener("click",t=>{t.stopPropagation(),this.cb.onPlaySfx?.("click"),this.cb.onOpenEditor(e.dataset.nodeEdit)})}),this.root.querySelectorAll("[data-node-link]").forEach(e=>{e.addEventListener("click",t=>{t.stopPropagation();let a=e.dataset.nodeLink;this.linkingFromId=this.linkingFromId===a?null:a,this.selectedId=a,this.cb.onPlaySfx?.("click"),this.render()})}),this.root.querySelectorAll(".cfs-map-pin").forEach(e=>{let t=e.dataset.mapId;e.addEventListener("pointerdown",a=>{a.button===0&&(this.selectedId=t,this.mapDragId=t,this.mapDragMoved=!1,this.root.querySelectorAll(".cfs-map-pin").forEach(n=>{n.classList.toggle("selected",n.dataset.mapId===t)}))}),e.addEventListener("keydown",a=>{let n=this.graph.nodes.find(s=>s.stageId===t);if(!n)return;let i=0,r=0;a.key==="ArrowLeft"?i=-1.5:a.key==="ArrowRight"?i=1.5:a.key==="ArrowUp"?r=-1.5:a.key==="ArrowDown"&&(r=1.5),!(i===0&&r===0)&&(a.preventDefault(),n.mapX=Math.max(4,Math.min(96,Math.round((n.mapX+i)*10)/10)),n.mapY=Math.max(8,Math.min(90,Math.round((n.mapY+r)*10)/10)),this.markDirty())})}),this.root.querySelector("#cfsInspEditBtn")?.addEventListener("click",()=>{this.selectedId&&this.cb.onOpenEditor(this.selectedId)}),this.root.querySelector("#cfsInspPreviewBtn")?.addEventListener("click",()=>{this.selectedId&&(this.dirty&&this.cb.onGraphSaved(Ht(this.graph)),this.cb.onOpenStagePreview(this.selectedId))}),this.root.querySelector("#cfsInspStartCheck")?.addEventListener("change",e=>{let t=this.graph.nodes.find(a=>a.stageId===this.selectedId);t&&(t.isStart=e.target.checked||void 0,!t.isStart&&!this.graph.nodes.some(a=>a.isStart)&&(t.isStart=!0,e.target.checked=!0,this.cb.onToast?.("Pelo menos uma fase precisa ser Ponto Inicial.",2200)),this.markDirty())}),this.root.querySelector("#cfsInspRegionInput")?.addEventListener("change",e=>{let t=this.graph.nodes.find(n=>n.stageId===this.selectedId);if(!t)return;let a=e.target.value.trim();t.region=a||void 0,this.markDirty(!0)}),this.root.querySelectorAll("[data-unlink-to]").forEach(e=>{e.addEventListener("click",()=>{!this.selectedId||!e.dataset.unlinkTo||(this.cb.onPlaySfx?.("undo"),this.graph=Xs(this.graph,this.selectedId,e.dataset.unlinkTo),this.markDirty())})}),this.root.querySelector("#cfsAddNextBtn")?.addEventListener("click",()=>{let e=this.root.querySelector("#cfsAddNextSelect");if(!this.selectedId||!e?.value)return;let t=qi(this.graph,this.selectedId,e.value);t.ok?(this.graph=t.graph,this.cb.onPlaySfx?.("equip"),this.markDirty()):this.cb.onToast?.(t.reason??"N\xE3o foi poss\xEDvel ligar.",2500)}),this.root.querySelectorAll("[data-nudge]").forEach(e=>{e.addEventListener("click",()=>{let t=this.graph.nodes.find(i=>i.stageId===this.selectedId);if(!t||!e.dataset.nudge)return;let[a,n]=e.dataset.nudge.split(",").map(Number);t.mapX=Math.max(4,Math.min(96,Math.round((t.mapX+a)*10)/10)),t.mapY=Math.max(8,Math.min(90,Math.round((t.mapY+n)*10)/10)),this.markDirty()})}),this.root.querySelector("#cfsShowOnMapBtn")?.addEventListener("click",()=>{this.viewMode="map",this.render()}),this.root.querySelector("#cfsRemoveNodeBtn")?.addEventListener("click",()=>{if(!this.selectedId)return;if(this.graph.nodes.length<=1){this.cb.onToast?.("Mantenha pelo menos 1 fase na campanha.",2200);return}this.cb.onPlaySfx?.("undo"),this.graph=Oi(this.graph,this.selectedId);let e=Ta(this.graph);this.selectedId=e[0]?.stageId??null,this.markDirty()})}};var vo=class{constructor(e,t={}){S(this,"tracks",new Map);S(this,"phase","idle");S(this,"tapSlop");S(this,"longPressMs");S(this,"longPressEnabled");S(this,"pinchStartDist",0);S(this,"pinchPrevDist",0);S(this,"pinchPrevCx",0);S(this,"pinchPrevCy",0);S(this,"cb");this.cb=e,this.tapSlop=t.tapSlop??10,this.longPressMs=t.longPressMs??480,this.longPressEnabled=t.longPress??!0}get state(){return this.phase}get activePointers(){return this.tracks.size}down(e,t,a,n,i="touch"){if(this.tracks.set(e,{id:e,x0:t,y0:a,x:t,y:a,t0:n,pointerType:i}),this.tracks.size===1){this.phase="pending",this.cb.press?.({x:t,y:a,pointerType:i});return}this.tracks.size===2&&(this.phase==="dragging"&&this.cb.dragCancel?.(),this.beginPinch())}move(e,t,a,n){let i=this.tracks.get(e);if(!i)return;let r=i.x,s=i.y;if(i.x=t,i.y=a,this.phase==="pending"){if(Math.hypot(t-i.x0,a-i.y0)>this.tapSlop){this.phase="dragging";let l={x:i.x0,y:i.y0,pointerType:i.pointerType};this.cb.dragStart?.(l),this.cb.dragMove?.({x:t,y:a,pointerType:i.pointerType},t-i.x0,a-i.y0)}return}if(this.phase==="dragging"){this.cb.dragMove?.({x:t,y:a,pointerType:i.pointerType},t-r,a-s);return}this.phase==="pinching"&&this.emitPinch()}up(e,t,a,n){let i=this.tracks.get(e);if(!i)return;i.x=t,i.y=a;let r={x:t,y:a,pointerType:i.pointerType};if(this.phase==="pending"){this.tracks.delete(e),this.phase="idle";let s=n-i.t0;!this.longPressEnabled||s<this.longPressMs?this.cb.tap?.(r):this.cb.longPress?.(r);return}if(this.phase==="dragging"){this.tracks.delete(e),this.phase="idle",this.cb.dragEnd?.(r);return}if(this.phase==="longpressed"){this.tracks.delete(e),this.phase="idle";return}if(this.phase==="pinching"){this.tracks.delete(e),this.tracks.size<2?(this.cb.pinchEnd?.(),this.phase=this.tracks.size===0?"idle":"settling"):this.beginPinch();return}this.tracks.delete(e),this.tracks.size===0&&(this.phase="idle")}cancel(e){this.tracks.has(e)&&(this.tracks.delete(e),this.phase==="dragging"&&this.cb.dragCancel?.(),this.phase==="pinching"&&this.tracks.size<2&&this.cb.pinchEnd?.(),this.phase=this.tracks.size===0?"idle":"settling")}poll(e){if(!this.longPressEnabled||this.phase!=="pending"||this.tracks.size!==1)return;let t=this.tracks.values().next().value;e-t.t0>=this.longPressMs&&(this.phase="longpressed",this.cb.longPress?.({x:t.x,y:t.y,pointerType:t.pointerType}))}reset(){this.phase==="dragging"&&this.cb.dragCancel?.(),this.phase==="pinching"&&this.cb.pinchEnd?.(),this.tracks.clear(),this.phase="idle"}pair(){let e=this.tracks.values();return[e.next().value,e.next().value]}beginPinch(){let[e,t]=this.pair();this.phase="pinching",this.pinchStartDist=Math.max(1,Math.hypot(t.x-e.x,t.y-e.y)),this.pinchPrevDist=this.pinchStartDist,this.pinchPrevCx=(e.x+t.x)/2,this.pinchPrevCy=(e.y+t.y)/2,this.cb.pinchStart?.({scale:1,dScale:1,cx:this.pinchPrevCx,cy:this.pinchPrevCy,dx:0,dy:0})}emitPinch(){let[e,t]=this.pair(),a=Math.max(1,Math.hypot(t.x-e.x,t.y-e.y)),n=(e.x+t.x)/2,i=(e.y+t.y)/2,r={scale:a/this.pinchStartDist,dScale:a/this.pinchPrevDist,cx:n,cy:i,dx:n-this.pinchPrevCx,dy:i-this.pinchPrevCy};this.pinchPrevDist=a,this.pinchPrevCx=n,this.pinchPrevCy=i,this.cb.pinch?.(r)}};function gs(o,e,t={}){let a=new Set(t.pointerTypes??["touch","pen"]),n=new vo(e,t),i=0,r=u=>{if(!t.local)return{x:u.clientX,y:u.clientY};let h=o.getBoundingClientRect();return{x:u.clientX-h.left,y:u.clientY-h.top}},s=()=>{window.clearTimeout(i),t.longPress!==!1&&(i=window.setTimeout(()=>n.poll(performance.now()),(t.longPressMs??480)+10))},l=u=>{if(!a.has(u.pointerType))return;try{o.setPointerCapture(u.pointerId)}catch{}let h=r(u);n.down(u.pointerId,h.x,h.y,performance.now(),u.pointerType),n.activePointers===1?s():window.clearTimeout(i)},d=u=>{if(!a.has(u.pointerType))return;let h=r(u);n.move(u.pointerId,h.x,h.y,performance.now()),n.state!=="pending"&&window.clearTimeout(i)},c=u=>{if(!a.has(u.pointerType))return;let h=r(u);n.up(u.pointerId,h.x,h.y,performance.now()),n.activePointers===0&&window.clearTimeout(i)},p=u=>{a.has(u.pointerType)&&(n.cancel(u.pointerId),window.clearTimeout(i))},m=u=>{(u.pointerType==="touch"||n.activePointers>0)&&u.preventDefault()};return o.addEventListener("pointerdown",l),o.addEventListener("pointermove",d),o.addEventListener("pointerup",c),o.addEventListener("pointercancel",p),o.addEventListener("lostpointercapture",p),o.addEventListener("contextmenu",m),()=>{window.clearTimeout(i),o.removeEventListener("pointerdown",l),o.removeEventListener("pointermove",d),o.removeEventListener("pointerup",c),o.removeEventListener("pointercancel",p),o.removeEventListener("lostpointercapture",p),o.removeEventListener("contextmenu",m)}}function Fn(o,e,t,a,n,i){let r=o.zoom;if(r<=0||e===r){o.zoom=e;return}let s=e/r,l=n/2+o.panX,d=i/2+o.panY;o.panX=t-n/2-(t-l)*s,o.panY=a-i/2-(a-d)*s,o.zoom=e}var sp="juno-stage-editor-css-";function pd(o){kt();let e=`${sp}${o}`;if(document.getElementById(e))return;let t=`#${o}`,a=`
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
  gap: 8px;
  padding: 0 12px;
  background: linear-gradient(180deg, rgba(27, 33, 52, 0.98), rgba(13, 17, 29, 0.98));
  border-bottom: 1.5px solid rgba(229, 201, 132, 0.68);
  box-shadow: 0 6px 22px rgba(0, 0, 0, 0.52), inset 0 1px 0 rgba(255, 245, 212, 0.14);
  z-index: 6;
}
${t} .tb-group { display: flex; align-items: center; gap: 6px; flex-wrap: nowrap; min-width: 0; }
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
  font-size: 13.5px;
  color: #fbe9bb;
  letter-spacing: 0.05em;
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
${t} .btn-sm { padding: 4px 8.5px; font-size: 11px; }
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
  padding: 3px 9px; border-radius: 999px; background: #0c1220;
  border: 1px solid var(--border); font-size: 11px; font-weight: 700;
  color: #fde68a; font-variant-numeric: tabular-nums;
  min-width: 96px; text-align: center;
}
${t} .disk-pill {
  padding: 3px 9px; border-radius: 999px; font-size: 10.5px; font-weight: 700;
  border: 1px solid var(--border-soft); background: #0c1220; white-space: nowrap;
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
`,n=document.createElement("style");n.id=e,n.textContent=a,document.head.appendChild(n)}function ud(o){return`
  <div class="app">
    <header class="topbar">
      <div class="tb-group tb-group-left">
        ${o?'<button id="editorBackBtn" type="button" class="btn btn-sm" aria-label="Voltar ao Jogo">\u2190 <span class="tb-label">Voltar ao Jogo</span></button>':'<a id="editorBackLink" href="./index.html" class="btn btn-sm" aria-label="Voltar ao Jogo">\u2190 <span class="tb-label">Jogo</span></a>'}
        <button id="drawerToggleBtn" type="button" class="btn btn-sm" aria-label="Abrir painel de ferramentas" aria-expanded="false" title="Painel">\u2630</button>
        <div class="brand">
          <span class="brand-mark">J</span>
          <h1>Editor de Fases</h1>
        </div>
        <select id="stagePicker" class="sel-inp" title="Carregar fase" aria-label="Selecionar fase" style="max-width:195px"></select>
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
        ${o?'<button id="sendToFlowBtn" type="button" class="btn btn-flow btn-sm" title="Salvar fase e posicionar no Fluxograma / Mapa">\u25C8 Fluxograma &amp; Mapa</button>':""}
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
        ${o?'<button id="mSendToFlowBtn" type="button" class="btn btn-flow btn-sm">\u25C8 Fluxo</button>':""}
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
            <button id="floorPresetBtn" type="button" class="btn btn-sm">Fases 1\u20133</button>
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
          <div class="ro-grid">
            <div><span>Tile W</span><strong id="roTileW">\u2014</strong></div>
            <div><span>Tile H</span><strong id="roTileH">\u2014</strong></div>
            <div><span>Elev H</span><strong id="roElevH">\u2014</strong></div>
            <div><span>Propor\xE7\xE3o</span><strong id="roRatio">\u2014</strong></div>
          </div>
        </div>
      </div>

      <!-- TAB 2: CALIBRAR -->
      <div id="panel-calibrate" class="tab-scroll tab-panel hidden">
        <div class="card">
          <div class="card-head">
            <h3>Calibra\xE7\xE3o 3D dos Eixos</h3>
            <button id="snapIsoBtn" type="button" class="btn btn-xs">Iso 2:1</button>
          </div>
          <div class="row">
            <div class="field"><label>Passo</label><select id="calStepSel" class="sel-inp"><option value="0.0002">Ultra Fino (0.0002)</option><option value="0.001" selected>Fino (0.001)</option><option value="0.005">M\xE9dio (0.005)</option><option value="0.02">R\xE1pido (0.02)</option></select></div>
            <div class="field"><label>Eixos</label><select id="axisSpanSel" class="sel-inp"><option value="2">2 tiles</option><option value="4" selected>4 tiles</option><option value="8">8 tiles</option></select></div>
          </div>
          <div id="calControlsContainer" style="display:flex;flex-direction:column;gap:5px"></div>
          <div class="row">
            <button id="copyCalBtn" type="button" class="btn btn-xs" style="flex:1">Copiar</button>
            <button id="pasteCalBtn" type="button" class="btn btn-xs" style="flex:1">Colar</button>
            <button id="resetCalBtn" type="button" class="btn btn-xs btn-danger">Reset</button>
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
  `}var bs=15,To=[[248,206,76],[76,204,250],[108,232,134],[244,152,86],[224,124,240],[248,113,133],[129,140,248],[45,212,191]];function op(o,e,t){let a=(1-Math.abs(2*t-1))*e,n=(o%360+360)%360/60,i=a*(1-Math.abs(n%2-1)),r=0,s=0,l=0;n<1?(r=a,s=i):n<2?(r=i,s=a):n<3?(s=a,l=i):n<4?(s=i,l=a):n<5?(r=i,l=a):(r=a,l=i);let d=t-a/2;return[Math.round((r+d)*255),Math.round((s+d)*255),Math.round((l+d)*255)]}function rp(o){return o>=0&&o<To.length?To[o]:op(o*137.5,.78,.64)}function wo(o,e=1){return`rgba(${o[0]}, ${o[1]}, ${o[2]}, ${e})`}function md(o,e,t){let a=0,n=0;for(let i=0;i<4;i++){let r=t[i],s=t[(i+1)%4],l=(s.x-r.x)*(e-r.y)-(s.y-r.y)*(o-r.x);l>=0&&a++,l<=0&&n++}return a===4||n===4}function lp(o,e,t=.14){o.beginPath();for(let a=0;a<4;a++){let n=e[(a+3)%4],i=e[a],r=e[(a+1)%4],s=i.x+(n.x-i.x)*t,l=i.y+(n.y-i.y)*t,d=i.x+(r.x-i.x)*t,c=i.y+(r.y-i.y)*t;a===0?o.moveTo(s,l):o.lineTo(s,l),o.quadraticCurveTo(i.x,i.y,d,c)}o.closePath()}function xs(o){return String(o??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function ko(o){let e=Xe(o);return e.paintedBackdrop&&!e.paintedBackdrop.imageUrl?.trim()&&delete e.paintedBackdrop,e}function qt(o,e,t){document.activeElement!==o&&(o.value=String(Number(e.toFixed(t))))}function Yt(o){o.paintedBackdrop?(o.paintedBackdrop.elevOffsets=o.paintedBackdrop.elevOffsets??{},o.paintedBackdrop.tileHeightOffsets=o.paintedBackdrop.tileHeightOffsets??{},o.paintedBackdrop.fitMode=o.paintedBackdrop.fitMode??"cover",o.paintedBackdrop.floorScale=o.paintedBackdrop.floorScale??1,o.paintedBackdrop.floorOffsetX=o.paintedBackdrop.floorOffsetX??0,o.paintedBackdrop.floorOffsetY=o.paintedBackdrop.floorOffsetY??0,o.paintedBackdrop.floorOpacity=o.paintedBackdrop.floorOpacity??1):o.paintedBackdrop={imageUrl:"",imageAspect:16/9,originU:.5,originV:.25,vxU:.042,vxV:.028,vyU:-.042,vyV:.028,dzV:-.075,fitMode:"contain",floorScale:.92,floorOffsetX:0,floorOffsetY:0,floorOpacity:1,elevOffsets:{},tileHeightOffsets:{}},o.skyBackgroundUrl||(o.skyBackgroundUrl="./assets/bg/sky-clouds-juno.jpg"),o.blockedTiles||(o.blockedTiles=[]),o.floorNames||(o.floorNames={}),In(o),Go(o),Be(o)}function hd(o,e=1600,t=!0){return new Promise((a,n)=>{let i=new FileReader;i.onerror=()=>n(new Error("Falha ao ler arquivo.")),i.onload=()=>{let r=new Image;r.onerror=()=>n(new Error("Imagem inv\xE1lida.")),r.onload=()=>{let s=Math.min(1,e/Math.max(r.naturalWidth,r.naturalHeight)),l=Math.max(1,Math.round(r.naturalWidth*s)),d=Math.max(1,Math.round(r.naturalHeight*s)),c=document.createElement("canvas");c.width=l,c.height=d;let p=c.getContext("2d");if(!p){a({dataUrl:String(i.result),aspect:r.naturalWidth/r.naturalHeight});return}p.drawImage(r,0,0,l,d);let u=(t||o.type==="image/png"?"image/png":"image/jpeg")==="image/png"?c.toDataURL("image/png"):c.toDataURL("image/jpeg",.88);a({dataUrl:u,aspect:l/d})},r.src=String(i.result)},i.readAsDataURL(o)})}var So=[{key:"originU",label:"Origem U",min:-.2,max:1.2,step:5e-4,digits:4},{key:"originV",label:"Origem V",min:-.2,max:1.2,step:5e-4,digits:4},{key:"vxU",label:"Eixo X.u",min:.005,max:.16,step:2e-4,digits:4},{key:"vxV",label:"Eixo X.v",min:-.1,max:.1,step:2e-4,digits:4},{key:"vyU",label:"Eixo Y.u",min:-.16,max:.04,step:2e-4,digits:4},{key:"vyV",label:"Eixo Y.v",min:-.1,max:.1,step:2e-4,digits:4},{key:"dzV",label:"Altura Z",min:-.3,max:-.005,step:5e-4,digits:4},{key:"imageAspect",label:"Aspect",min:.4,max:3.2,step:.001,digits:3}],dp={images:"\u{1F5BC} Modo Imagens",calibrate:"\u{1F4D0} Modo Calibra\xE7\xE3o 3D",tiles:"\u{1F9F1} Modo Layers Independentes",terrain:"\u26F0 Modo Terreno",entities:"\u2694 Modo Entidades"},cp={calibrate:"tile-select",tiles:"tile-add",terrain:"terr-stone",entities:"prop-crate"};async function Mo(o){si();let e=o?.root??document.body,t=o?.hostId||e.id||"junoStageEditorRoot";e.id||(e.id=t),pd(t),e.innerHTML=ud(!!o?.onBack);let a=v=>e.querySelector(`#${v}`)??document.getElementById(v),n=v=>e.querySelectorAll(v),i=v=>{a("cursorCoord").textContent=v;let w=e.querySelector("#mobileCoordPill");w&&(w.textContent=v)},r=!0,s=!1,l=!1,d=0,c=a("editorCanvas"),p=c.getContext("2d"),m=await vl(),u=[],h=!1,g=await Qn();u=g.stages,h=g.diskAvailable;let f="builtin:0",b=Xe(Ve[0]);function y(){let v=a("diskBadge"),w=e.querySelector("#mDiskBadge");h?(v.className="disk-pill online",v.textContent="\u25CF Projeto",v.title='Conectado ao servidor local \u2014 "Salvar" grava diretamente em assets/stages/*.json',w&&(w.className="disk-pill online",w.textContent="\u25CF Projeto")):(v.className="disk-pill local",v.textContent="\u25CF Local",v.title='Modo navegador (localStorage). Rode "npm run dev" para gravar direto em assets/stages/*.json',w&&(w.className="disk-pill local",w.textContent="\u25CF Local"))}y();function k(){let v=Yo();if(v){if(v.startsWith("project:")){let C=v.slice(8),L=u.find(D=>D.id===C);if(L)return{stage:Xe(L),ref:v}}else if(v.startsWith("custom:")){let C=v.slice(7),L=ba().find(D=>D.id===C);if(L)return{stage:Xe(L),ref:v}}else if(v.startsWith("builtin:")){let C=Number(v.slice(8));if(Ve[C])return{stage:Xe(Ve[C]),ref:v}}else if(v==="draft"){let C=Rn();if(C)return{stage:Xe(C),ref:"draft"}}}let w=Rn();return w?{stage:Xe(w),ref:"draft"}:u.length>0?{stage:Xe(u[0]),ref:`project:${u[0].id}`}:{stage:Xe(Ve[0]),ref:"builtin:0"}}let T=k();b=T.stage,f=T.ref,Yt(b);let x=[],j=[],M="images",P="tile-add",H=b.layers[b.layers.length-1]?.id??b.layers[0].id,R=1,I="square",B=.001,q="N",$="W",z=2,Z=2,le=!1,se="exact",X=null,pe=null,J=null,ue=null,O=0,ie=null,te=null,ge=!1,Ce=null,qe=null,de={wireframe:!0,elevColors:!0,skirts3D:!0,showBg:!0,showEntities:!0,showHandles:!1,ghostGrid:!0,soloFloor:!1,dimInactive:!0,gridOpacity:.78,axisSpan:4},ve={zoom:1,panX:0,panY:0,rotation:0,tileW:64,tileH:32,elevH:20},je=1,Re=900,Ge=600,Fa=null;function me(v,w=!1){let C=a("editorToast");C.textContent=v,C.classList.toggle("err",w),C.classList.remove("hidden"),Fa!==null&&window.clearTimeout(Fa),Fa=window.setTimeout(()=>C.classList.add("hidden"),2800)}function Ae(v){let w=performance.now();w-O<900||(O=w,me(`"${v}" est\xE1 travada \u{1F512}`,!0))}function Le(){return In(b)}function _e(){let v=Le(),w=v.find(C=>C.id===H);return w||(w=v[0],H=w.id),w}function mt(v){return Le().find(w=>w.id===v)}function Ra(v){let w=Math.max(0,Le().indexOf(v));return rp(v.elev>=0&&w<To.length?v.elev:w)}function Ga(v,w,C){return Cn(lt(v,w),fa(v,w),b.paintedBackdrop?.dzV,C)}function Zt(){let v=a("canvasWrap");je=Math.min(2,window.devicePixelRatio||1),Re=v.clientWidth||800,Ge=v.clientHeight||600,c.width=Math.floor(Re*je),c.height=Math.floor(Ge*je),p.setTransform(je,0,0,je,0,0)}function xe(){x.push(JSON.stringify(b)),x.length>50&&x.shift(),j=[]}function ce(){l=!0,Be(b);let v=Ds(b);a("autosaveStatus").textContent=v.ok?"Rascunho salvo":"\u26A0 Exporte ou salve em disco"}async function xt(){b.skyBackgroundUrl&&await ca(m,b.skyBackgroundUrl).catch(()=>null),b.paintedBackdrop?.imageUrl&&await ca(m,b.paintedBackdrop.imageUrl).catch(()=>null)}function Va(){let v=a("stagePicker");v.innerHTML="";let w=(F,G)=>{if(G.length===0)return;let ne=document.createElement("optgroup");ne.label=F;for(let Q of G){let ae=document.createElement("option");ae.value=Q.value,ae.textContent=Q.text,ne.appendChild(ae)}v.appendChild(ne)};w("Salvas no Projeto (assets/stages/)",u.map(F=>({value:`project:${F.id}`,text:`\u{1F4BE} ${F.name}`})));let C=new Set(u.map(F=>F.id)),L=ba().filter(F=>!C.has(F.id));w("Salvas no Navegador",L.map(F=>({value:`custom:${F.id}`,text:`\u2605 ${F.name}`}))),w("Fases do Jogo",Ve.map((F,G)=>({value:`builtin:${G}`,text:`Fase ${F.number}: ${F.name}`}))),w("Rascunho",[{value:"draft",text:"\u{1F4DD} Rascunho Atual"}]),Array.from(v.options).some(F=>F.value===f)&&(v.value=f);let D=f.startsWith("project:")||f.startsWith("custom:");a("delStageBtn").classList.toggle("hidden",!D);let V=e.querySelector("#mDelStageBtn");V&&V.classList.toggle("hidden",!D)}function Bt(v,w){return v<0||w<0||v>=b.gridSize||w>=b.gridSize?-1:b.elevMap[w]?.[v]??-1}function Ba(v){return de.soloFloor?v.id===H:v.visible!==!1}function Gn(v,w){let C=b.gridSize,L=[];if(R===1)return v>=0&&w>=0&&v<C&&w<C&&L.push({x:v,y:w}),L;if(R===2){for(let V=0;V<=1;V++)for(let F=0;F<=1;F++){let G=v+F,ne=w+V;G>=0&&ne>=0&&G<C&&ne<C&&L.push({x:G,y:ne})}return L}let D=Math.floor(R/2);for(let V=-D;V<=D;V++)for(let F=-D;F<=D;F++){if(I==="diamond"&&Math.abs(F)+Math.abs(V)>D)continue;let G=v+F,ne=w+V;G>=0&&ne>=0&&G<C&&ne<C&&L.push({x:G,y:ne})}return L}function pa(v,w,C){let L=b.paintedBackdrop,D=Dt(L,ve,Re,Ge),V=Le(),F=b.gridSize,G=new Map;V.forEach((ne,Q)=>{if(C){if(ne.id!==C)return}else if(!Ba(ne))return;for(let ae of Object.values(ne.tiles)){let fe=ae.x+ae.y;G.has(fe)||G.set(fe,[]),G.get(fe).push({layer:ne,tile:ae,score:Ga(ne,ae,Q)})}});for(let ne=(F-1)*2;ne>=0;ne--){let Q=G.get(ne);if(Q){Q.sort((ae,fe)=>fe.score-ae.score);for(let ae of Q){let fe=lt(ae.layer,ae.tile),oe=fa(ae.layer,ae.tile),re=Ca(ae.tile.x,ae.tile.y,fe,L,D,oe);if(md(v,w,re))return{layerId:ae.layer.id,x:ae.tile.x,y:ae.tile.y}}}}return null}function ui(v,w){let C=_e(),L=pa(v,w,C.id);if(L)return{x:L.x,y:L.y};let D=b.paintedBackdrop,V=Dt(D,ve,Re,Ge),F=C.offsetZ??0,G=b.gridSize;for(let ne=(G-1)*2;ne>=0;ne--)for(let Q=G-1;Q>=0;Q--){let ae=ne-Q;if(ae<0||ae>=G)continue;let fe=Ca(Q,ae,C.elev,D,V,F);if(md(v,w,fe))return{x:Q,y:ae}}return null}function Ke(v,w){if(M==="entities"&&(P.startsWith("prop-")||P.startsWith("spawn-")||P.startsWith("deploy-"))){if(se==="active-layer"){let ne=pa(v,w,_e().id);return{coord:ne?{x:ne.x,y:ne.y}:null,ref:ne}}let G=pa(v,w);return{coord:G?{x:G.x,y:G.y}:null,ref:G}}if(M==="tiles"&&P!=="tile-select"){let G=ui(v,w),ne=_e(),Q=G&&ne.tiles[`${G.x},${G.y}`]?{layerId:ne.id,x:G.x,y:G.y}:null;return{coord:G,ref:Q}}let L=pa(v,w);if(L)return{coord:{x:L.x,y:L.y},ref:L};let D=b.paintedBackdrop,V=Dt(D,ve,Re,Ge);return{coord:as(v,w,b.gridSize,D,V,Bt),ref:null}}function K(){let v=a("calControlsContainer");v.innerHTML="";for(let w of So){let C=document.createElement("div");C.className="cal-row",C.innerHTML=`
        <span class="cal-lbl">${w.label}</span>
        <input id="calR_${w.key}" type="range" min="${w.min}" max="${w.max}" step="${w.step}" />
        <input id="calN_${w.key}" type="number" min="${w.min-.5}" max="${w.max+.5}" step="${w.step}" class="num-inp" />
        <div class="nudge-pair">
          <button type="button" class="nudge-btn" data-dir="-1">\u2212</button>
          <button type="button" class="nudge-btn" data-dir="1">+</button>
        </div>
      `;let L=C.querySelector(`#calR_${w.key}`),D=C.querySelector(`#calN_${w.key}`),V=F=>{if(!Number.isFinite(F))return;let G=w.key==="imageAspect"?Math.max(.2,Math.min(5,F)):F;b.paintedBackdrop[w.key]=G,L.value=String(Math.max(w.min,Math.min(w.max,G))),qt(D,G,w.digits),ht(),ce()};L.oninput=()=>V(Number(L.value)),D.oninput=()=>{let F=Number(D.value);Number.isFinite(F)&&V(F)},C.querySelectorAll(".nudge-btn").forEach(F=>{F.onclick=()=>{xe(),V(b.paintedBackdrop[w.key]+Number(F.dataset.dir)*B),ua()}}),v.appendChild(C)}}function ua(){let v=b.paintedBackdrop;for(let w of So){let C=e.querySelector(`#calR_${w.key}`),L=e.querySelector(`#calN_${w.key}`);C&&(C.value=String(Math.max(w.min,Math.min(w.max,v[w.key])))),L&&qt(L,v[w.key],w.digits)}ht()}function ht(){let v=b.paintedBackdrop,w=Dt(v,ve,Re,Ge),C=Rt(0,0,0,v,w,!1,0);a("roTileW").textContent=`${C.tw.toFixed(1)}px`,a("roTileH").textContent=`${C.th.toFixed(1)}px`,a("roElevH").textContent=`${C.eh.toFixed(1)}px`,a("roRatio").textContent=C.th>.1?(C.tw/C.th).toFixed(2):"\u2014"}function Jt(){let v=a("elevOffsetsContainer");v.innerHTML="";for(let w of Le()){let C=Ra(w),L=w.offsetZ??0,D=document.createElement("div");D.className="elev-off-row",D.innerHTML=`
        <span class="elev-badge" title="${xs(w.name)}"><i class="swatch" style="background:${wo(C)}"></i>Z${w.elev}</span>
        <input type="range" min="-0.3" max="0.3" step="0.001" value="${L}" />
        <input type="number" min="-0.6" max="0.6" step="0.001" value="${Number(L.toFixed(3))}" class="num-inp" />
      `;let[V,F]=Array.from(D.querySelectorAll("input")),G=ne=>{Number.isFinite(ne)&&(w.offsetZ=ne,V.value=String(Math.max(-.3,Math.min(.3,ne))),qt(F,ne,3),w.id===H&&qt(a("activeLayerZNum"),ne,3),ce())};V.oninput=()=>G(Number(V.value)),F.oninput=()=>G(Number(F.value)),v.appendChild(D)}}function Oe(){let v=a("layersList");v.innerHTML="";let w=Le(),C=_e(),L=new Map;for(let G of w)for(let ne of Object.keys(G.tiles))L.set(ne,(L.get(ne)??0)+1);let D=(G,ne)=>{let Q=Le(),ae=Q.findIndex(re=>re.id===G);if(ae<0)return;let fe=ae+ne;if(fe<0||fe>=Q.length)return;xe();let[oe]=Q.splice(ae,1);Q.splice(fe,0,oe),jn(b),H=oe.id,Oe(),Jt(),Ze(),_t(),ft(),ce(),ot(8),me(`"${oe.name}" movida para o Andar Z${oe.elev}!`)},V=[...w].reverse();for(let G of V){let ne=w.indexOf(G),Q=ne<w.length-1,ae=ne>0,fe=Ra(G),oe=Object.keys(G.tiles).length,re=Object.keys(G.tiles).filter(Ee=>(L.get(Ee)??0)>1).length,Pe=G.id===C.id,Te=G.visible===!1,He=!!G.locked,ye=document.createElement("div");ye.className=`layer-item ${Pe?"active":""} ${He?"locked":""} ${Te?"hidden-layer":""} ${re>0?"overlapping-hint":""}`,ye.draggable=!0,ye.dataset.layerId=G.id,ye.innerHTML=`
        <span class="drag-grip" title="Arraste para reordenar andar">\u22EE\u22EE</span>
        <div class="layer-color" style="background:${wo(fe)}"></div>
        <div class="layer-mid">
          <div class="layer-top">
            <span class="layer-lvl">Z${G.elev}</span>
            <input type="text" class="layer-name-inp" value="${xs(G.name)}" />
          </div>
          <span class="layer-sub">${oe} tile${oe===1?"":"s"}${re>0?` \u2022 ${re} sobrep.`:""}${He?" \u2022 travada":""}${Te?" \u2022 oculta":""}</span>
        </div>
        <div class="layer-actions">
          <button type="button" class="icon-btn move-btn move-up-btn" title="Subir andar" aria-label="Subir andar" ${Q?"":"disabled"}>\u25B2</button>
          <button type="button" class="icon-btn move-btn move-down-btn" title="Descer andar" aria-label="Descer andar" ${ae?"":"disabled"}>\u25BC</button>
          <button type="button" class="icon-btn eye-btn ${Te?"off":"on"}" title="${Te?"Mostrar layer":"Ocultar layer"}" aria-label="${Te?"Mostrar layer":"Ocultar layer"}">${Te?"\u{1F6AB}":"\u{1F441}"}</button>
          <button type="button" class="icon-btn lock-btn ${He?"on":""}" title="${He?"Destravar layer":"Travar layer"}" aria-label="${He?"Destravar layer":"Travar layer"}">${He?"\u{1F512}":"\u{1F513}"}</button>
          <button type="button" class="icon-btn del del-btn" title="Excluir layer" aria-label="Excluir layer">${te===G.id?"?":"\u{1F5D1}"}</button>
        </div>
      `,ye.querySelector(".move-up-btn").onclick=Ee=>{Ee.stopPropagation(),D(G.id,1)},ye.querySelector(".move-down-btn").onclick=Ee=>{Ee.stopPropagation(),D(G.id,-1)},ye.addEventListener("dragstart",Ee=>{ue=G.id,ye.classList.add("dragging"),Ee.dataTransfer&&(Ee.dataTransfer.effectAllowed="move",Ee.dataTransfer.setData("text/plain",G.id))}),ye.addEventListener("dragend",()=>{ue=null,v.querySelectorAll(".layer-item").forEach(Ee=>{Ee.classList.remove("dragging","drop-above","drop-below")})}),ye.addEventListener("dragover",Ee=>{if(Ee.preventDefault(),!ue||ue===G.id)return;let We=ye.getBoundingClientRect(),gt=Ee.clientY<We.top+We.height/2;ye.classList.toggle("drop-above",gt),ye.classList.toggle("drop-below",!gt)}),ye.addEventListener("dragleave",()=>{ye.classList.remove("drop-above","drop-below")}),ye.addEventListener("drop",Ee=>{Ee.preventDefault();let We=ue||Ee.dataTransfer?.getData("text/plain");if(ye.classList.remove("drop-above","drop-below"),!We||We===G.id)return;let gt=ye.getBoundingClientRect(),Xa=Ee.clientY<gt.top+gt.height/2;xe();let Mn=Le(),Et=Mn.findIndex(Ha=>Ha.id===We),En=Mn.findIndex(Ha=>Ha.id===G.id);if(Et<0||En<0)return;let[Ya]=Mn.splice(Et,1),Za=Mn.findIndex(Ha=>Ha.id===G.id),Hs=Xa?Za+1:Za;Mn.splice(Hs,0,Ya),jn(b),H=Ya.id,Oe(),Jt(),Ze(),_t(),ft(),ce(),me(`"${Ya.name}" movida para o Andar Z${Ya.elev}!`)});let Mt=ye.querySelector(".layer-name-inp");Mt.onclick=Ee=>Ee.stopPropagation(),Mt.oninput=()=>{G.name=Mt.value,G.id===H&&(a("activeLayerTitle").textContent=`${G.name} ativa`),ce()},ye.querySelector(".eye-btn").onclick=Ee=>{Ee.stopPropagation(),G.visible=Te,Oe(),ce()},ye.querySelector(".lock-btn").onclick=Ee=>{Ee.stopPropagation(),G.locked=!He,Oe(),ce()},ye.querySelector(".del-btn").onclick=Ee=>{if(Ee.stopPropagation(),w.length<=1){me("Mantenha pelo menos 1 layer.",!0);return}if(He){Ae(G.name);return}if(te!==G.id){te=G.id,Oe(),me(`Clique novamente para excluir "${G.name}".`),window.setTimeout(()=>{te===G.id&&(te=null,Oe())},3e3);return}te=null,xe(),b.layers=w.filter(We=>We.id!==G.id);for(let We of Object.keys(b.props))Pn(We)?.layerId===G.id&&delete b.props[We];for(let We of b.spawns)We.layerId===G.id&&(We.layerId=void 0);jn(b),X?.layerId===G.id&&(X=null),H===G.id&&(H=b.layers[0].id),Oe(),Jt(),Ze(),_t(),ft(),ce(),me(`Layer "${G.name}" removida \u2014 andares reindexados.`)},ye.onclick=()=>{H=G.id,Oe()},v.appendChild(ye)}a("activeLayerTitle").textContent=`${C.name} ativa`;let F=e.querySelector("#entActiveLayerInfo");F&&(F.textContent=se==="active-layer"?`Colocando exclusivamente em "${C.name}" (Z${C.elev}).`:"Colocando no tile exato sob o mouse (qualquer andar vis\xEDvel)."),qt(a("activeLayerElevNum"),C.elev,0),qt(a("activeLayerZNum"),C.offsetZ??0,3),a("valFloors").textContent=`${w.length} layer${w.length===1?"":"s"}`}function Ue(){Yt(b);let v=b.paintedBackdrop;a("metaName").value=b.name,a("metaSub").value=b.subtitle,a("metaId").value=b.id,a("metaTheme").value=b.theme,a("metaTurnLimit").value=String(b.turnLimit),a("metaMaxDeploy").value=String(b.maxDeploy??3),a("gridSizeInput").value=String(b.gridSize);let w=a("bgThumb");b.skyBackgroundUrl?(w.src=b.skyBackgroundUrl,w.style.visibility="visible"):(w.removeAttribute("src"),w.style.visibility="hidden"),a("bgUrlInp").value=b.skyBackgroundUrl?.startsWith("data:")?"(upload local)":b.skyBackgroundUrl??"";let C=a("floorThumb");v.imageUrl?(C.src=v.imageUrl,C.style.visibility="visible"):(C.removeAttribute("src"),C.style.visibility="hidden"),a("floorUrlInp").value=v.imageUrl?.startsWith("data:")?"(upload local)":v.imageUrl??"",a("floorFit").value=v.fitMode??"cover";let L=v.floorScale??1,D=v.floorOffsetX??0,V=v.floorOffsetY??0,F=v.floorOpacity??1;a("floorScale").value=String(Math.max(.2,Math.min(2.2,L))),qt(a("floorScaleNum"),L*100,1),a("floorOffX").value=String(Math.max(-.5,Math.min(.5,D))),qt(a("floorOffXNum"),D,3),a("floorOffY").value=String(Math.max(-.5,Math.min(.5,V))),qt(a("floorOffYNum"),V,3),a("floorOpacity").value=String(F),qt(a("floorOpacityNum"),F*100,0),n("[data-grid-preset]").forEach(G=>{G.classList.toggle("active",Number(G.dataset.gridPreset)===b.gridSize)}),ua(),Oe(),Jt(),Ze(),_t(),ft(),Va()}function Ze(){let v=a("calSelectedTileBox"),w=a("tileInspBody"),C=X?mt(X.layerId):void 0,L=X&&C?C.tiles[`${X.x},${X.y}`]:void 0;if(!X||!C||!L){a("calSelTileTitle").textContent="Nenhum tile selecionado",a("calSelTileOff").disabled=!0,a("calSelTileOffNum").disabled=!0,a("calSelTileReset").disabled=!0,v.classList.remove("highlight"),a("tileInspTitle").textContent='Clique com "\u2316 Selecionar" no mapa',w.classList.add("hidden");return}let D=lt(C,L),V=L.offsetZ??0,F=`(${L.x}, ${L.y}) \u2022 Z${D}`;a("calSelTileTitle").textContent=`${C.name} \u2014 ${F}`;let G=a("calSelTileOff"),ne=a("calSelTileOffNum");G.disabled=!1,ne.disabled=!1,G.value=String(Math.max(-.3,Math.min(.3,V))),qt(ne,V,3),a("calSelTileReset").disabled=!1,v.classList.add("highlight"),a("tileInspTitle").textContent=F,a("inspLayerBadge").textContent=`Layer: ${C.name} (Z${C.elev})`,a("inspActivateLayerBtn").classList.toggle("hidden",C.id===H),w.classList.remove("hidden"),a("inspOffRange").disabled=!1,a("inspOffNum").disabled=!1,a("inspOffRange").value=String(Math.max(-.4,Math.min(.4,V))),qt(a("inspOffNum"),V,3),a("inspBlocked").checked=!!L.blocked,a("inspBlocked").disabled=!1}function _t(){let v=a("spawnsList");v.innerHTML="";for(let w of b.spawns){let C=Je(b,w.x,w.y,w.layerId),L=C?C.elev:Bt(w.x,w.y),D=C?.layerName?` \u2022 ${C.layerName}`:"",V=document.createElement("div");V.className=`spawn-row ${w.team}`,V.innerHTML=`
        <img src="./assets/portraits/${w.sprite}.png" alt="${xs(w.name)}" />
        <div class="sr-meta">
          <strong>${xs(w.name)}${w.isBoss?" \u{1F451}":""}</strong>
          <span>(${w.x}, ${w.y}) \u2022 Z${L}${D} \u2022 Salto ${w.jump} \u2022 ${w.facing}</span>
        </div>
        <button type="button" class="sr-del" title="Remover">\u2715</button>
      `,V.onclick=()=>{C?.layerId&&(X={layerId:C.layerId,x:w.x,y:w.y}),Ze()},V.querySelector(".sr-del").onclick=F=>{F.stopPropagation(),xe(),b.spawns=b.spawns.filter(G=>G.id!==w.id),_t(),ft(),ce()},v.appendChild(V)}}function ft(){Be(b);let v=Ei(b);a("valTiles").textContent=`${v.walkableTiles} tiles`,a("valFloors").textContent=`${Le().length} layer${Le().length===1?"":"s"}`,a("valRing").textContent=`${v.ringoutEdgeTiles} bordas`,a("valHeroes").textContent=`${v.heroCount} her\xF3is`,a("valEnemies").textContent=`${v.enemyCount} inimigos`,a("valBarrels").textContent=`${v.barrelCount} ${v.barrelCount===1?"barril":"barris"}`;let w=a("valStatus"),C=[...v.errors.map(L=>`\u26D4 ${L}`),...v.warnings.map(L=>`\u26A0 ${L}`)];C.length===0?(w.className="val-pill ok",w.textContent="\u2713 Mapa v\xE1lido",w.title="Sem erros ou avisos."):(w.className=v.errors.length>0?"val-pill err":"val-pill warn",w.textContent=`${v.errors.length>0?"\u26D4":"\u26A0"} ${C.length} aviso(s)`,w.title=C.join(`
`))}function yn(){let v=b.paintedBackdrop,w=Dt(v,ve,Re,Ge),C=de.axisSpan,L=Rt(0,0,0,v,w,!1,0),D=Rt(C,0,0,v,w,!1,0),V=Rt(0,C,0,v,w,!1,0),F=Rt(0,0,1,v,w,!1,0);return{origin:{x:L.sx,y:L.sy},x:{x:D.sx,y:D.sy},y:{x:V.sx,y:V.sy},z:{x:F.sx,y:F.sy}}}function E(v,w,C){let L=`${v},${w}`,D=(C?mt(C):void 0)??_e();if(P==="tile-add")return D.locked?(Ae(D.name),!1):D.tiles[L]?!1:(D.tiles[L]={x:v,y:w},!0);if(P==="tile-erase")return D.locked?(Ae(D.name),!1):D.tiles[L]?(delete D.tiles[L],Ti(b,v,w,D.id),X?.layerId===D.id&&X.x===v&&X.y===w&&(X=null),!0):!1;if(P==="elev-up"){if(D.locked)return Ae(D.name),!1;let V=D.tiles[L];if(!V)return D.tiles[L]={x:v,y:w,elev:D.elev},!0;let F=Math.min(bs,lt(D,V)+1);return F===lt(D,V)?!1:(V.elev=F,!0)}if(P==="elev-down"){if(D.locked)return Ae(D.name),!1;let V=D.tiles[L];if(!V)return!1;let F=lt(D,V);return F<=0?!1:(V.elev=F-1,!0)}if(P==="terr-stone"||P==="terr-grass"||P==="terr-sand"||P==="terr-water"){if(D.locked)return Ae(D.name),!1;D.tiles[L]||(D.tiles[L]={x:v,y:w});let V=D.tiles[L];return delete V.bridge,V.terrain=P==="terr-water"?"water":P==="terr-stone"?"stone":P==="terr-grass"?"grass":"sand",!0}if(P==="bridge-wood"||P==="bridge-stone")return D.locked?(Ae(D.name),!1):(D.tiles[L]||(D.tiles[L]={x:v,y:w}),D.tiles[L].bridge={axis:"y",style:P==="bridge-wood"?"wood":"stone"},!0);if(P==="stair")return D.locked?(Ae(D.name),!1):(D.tiles[L]||(D.tiles[L]={x:v,y:w}),D.tiles[L].stair=q,!0);if(P==="blocked")return D.locked?(Ae(D.name),!1):(D.tiles[L]||(D.tiles[L]={x:v,y:w}),D.tiles[L].blocked=!0,!0);if(P==="clear-meta"){if(D.locked)return Ae(D.name),!1;let V=D.tiles[L];return V?(V.blocked=!1,delete V.terrain,delete V.bridge,delete V.stair,!0):!1}if(P.startsWith("prop-"))return D.locked?(Ae(D.name),!1):P==="prop-erase"?Ti(b,v,w,D.id):(D.tiles[L]||(D.tiles[L]={x:v,y:w}),Fo(b,v,w,D.id,P.replace("prop-","")),!0);if(P==="deploy-tile"||P==="deploy-erase"){if(!D.tiles[L]){if(P==="deploy-erase")return!1;D.tiles[L]={x:v,y:w}}b.deployTiles||(b.deployTiles=[]);let V=b.deployTiles.findIndex(F=>F.x===v&&F.y===w&&(!F.layerId||F.layerId===D.id));return P==="deploy-erase"?V<0?!1:(b.deployTiles.splice(V,1),!0):V>=0?!1:(b.deployTiles.push({x:v,y:w,layerId:D.id}),!0)}if(P==="spawn-erase"){let V=b.spawns.length;return b.spawns=b.spawns.filter(F=>!Y(F,v,w,D.id)),_t(),b.spawns.length!==V}return P.startsWith("spawn-")?D.locked?(Ae(D.name),!1):(D.tiles[L]||(D.tiles[L]={x:v,y:w}),Me(P,v,w,D.id),_t(),!0):!1}function A(v,w){let C=_e();if(C.locked){Ae(C.name);return}if(C.tiles[`${v},${w}`])return;let L=b.gridSize,D=[{x:v,y:w}],V=new Set([`${v},${w}`]),F=0;for(;D.length>0;){let G=D.shift(),ne=`${G.x},${G.y}`;C.tiles[ne]||(C.tiles[ne]={x:G.x,y:G.y},F++);for(let[Q,ae]of[[1,0],[-1,0],[0,1],[0,-1]]){let fe=G.x+Q,oe=G.y+ae;if(fe<0||oe<0||fe>=L||oe>=L)continue;let re=`${fe},${oe}`;V.has(re)||C.tiles[re]||(V.add(re),D.push({x:fe,y:oe}))}}F>0&&me(`${F} tile(s) preenchidos em "${C.name}".`)}function _(v,w,C,L){if(P==="tile-select"){let Q=C!==void 0&&L!==void 0?pa(C,L):null;if(Q)X=Q;else{let ae=_e();X=ae.tiles[`${v},${w}`]?{layerId:ae.id,x:v,y:w}:null}Ze();return}if(P==="tile-fill"){A(v,w),Oe(),ft(),ce();return}let D=P.startsWith("prop-")||P.startsWith("spawn-")||P.startsWith("deploy-"),V;if(D){if(se==="active-layer")V=_e().id;else if(C!==void 0&&L!==void 0){let Q=Ke(C,L);V=Q.ref?.layerId??_e().id,Q.ref&&(v=Q.ref.x,w=Q.ref.y)}}let G=P==="tile-add"||P==="tile-erase"||P==="elev-up"||P==="elev-down"||P.startsWith("terr-")||P.startsWith("bridge-")||P==="blocked"||P==="clear-meta"?Gn(v,w):[{x:v,y:w}],ne=!1;for(let Q of G)E(Q.x,Q.y,V)&&(ne=!0);if(ne){Be(b),Oe(),Ze(),ft();let Q=V?mt(V):_e(),ae=Q?.tiles[`${v},${w}`],fe=ae&&Q?lt(Q,ae):Bt(v,w);i(`(${v}, ${w}) \u2022 ${fe<0?"Vazio":`Z${fe}`}`),ce()}}function Y(v,w,C,L){return v.x!==w||v.y!==C?!1:L?(Je(b,v.x,v.y,v.layerId)?.layerId??v.layerId)===L:!0}function Me(v,w,C,L){let D={"spawn-h1":{id:"h1",name:"Cavaleiro Sagrado",lvl:1,team:"hero",role:"Guardi\xE3o \u2022 Luz",emblem:"\u{1F6E1}",emblemBg:"#0369a1",sprite:"knight",x:w,y:C,facing:$,maxHp:145,maxPa:3,maxPm:4,spd:13,jump:Math.max(1,Z),flying:!1,layerId:L,skills:["estocada","impacto","investida_solar","bastiao"],passiveId:"baluarte_juno",ultimateId:"egide_aurora"},"spawn-h2":{id:"h2",name:"Arqueiro Real",lvl:1,team:"hero",role:"Atirador \u2022 Vento",emblem:"\u{1F3F9}",emblemBg:"#15803d",sprite:"archer",x:w,y:C,facing:$,maxHp:105,maxPa:3,maxPm:4,spd:16,jump:Math.max(1,Z),flying:!1,layerId:L,skills:["flecha_alta","tiro_repulsor","chuva_flechas","salto_acrobatico"],passiveId:"olho_altitude",ultimateId:"tempestade_plumas"},"spawn-h3":{id:"h3",name:"Sacerdotisa",lvl:1,team:"hero",role:"Celeste \u2022 Luz",emblem:"\u271A",emblemBg:"#a16207",sprite:"priestess",x:w,y:C,facing:$,maxHp:100,maxPa:3,maxPm:4,spd:14,jump:Math.max(1,Z),flying:!1,layerId:L,skills:["onda_solar","luz_curativa","julgamento_juno","bencao_celeste"],passiveId:"aura_celestial",ultimateId:"halito_sol"},"spawn-h4":{id:"h4",name:"Gatuno",lvl:1,team:"hero",role:"Recruta \u2022 Emboscada",emblem:"\u{1F5E1}",emblemBg:"#0f766e",sprite:"thief",x:w,y:C,facing:$,maxHp:112,maxPa:3,maxPm:5,spd:18,jump:Math.max(2,Z),flying:!1,layerId:L,skills:["golpe_sombra","lanca_adaga","passo_fantasma"],passiveId:"instinto_ladino"},"spawn-h5":{id:"h5",name:"Mago",lvl:1,team:"hero",role:"Recruta \u2022 Arcano",emblem:"\u{1F52E}",emblemBg:"#3730a3",sprite:"mage",x:w,y:C,facing:$,maxHp:96,maxPa:3,maxPm:4,spd:13,jump:Math.max(1,Z),flying:!1,layerId:L,skills:["seta_ignea","rajada_arcana","escudo_runico"],passiveId:"manto_arcano"}};if(D[v]){b.spawns=b.spawns.filter(ne=>ne.id!==D[v].id&&!Y(ne,w,C,L)),b.spawns.push(D[v]);return}let F={"spawn-harpy-wind":{name:"Harpia Vento",sprite:"harpy-wind",role:"Voador \u2022 Vento",hp:82,bg:"#7e22ce",spd:12,skills:["garras","rajada_vento"],flying:!0,emblem:"\u{1FAB6}"},"spawn-harpy-claw":{name:"Harpia Garra",sprite:"harpy-claw",role:"Voador \u2022 Fera",hp:88,bg:"#9a3412",spd:15,skills:["garras","rajada_vento"],flying:!0,emblem:"\u{1FAB6}"},"spawn-harpy-storm":{name:"Harpia Tempestade",sprite:"harpy-storm",role:"Elite \u2022 Raio",hp:112,bg:"#1d4ed8",spd:16,skills:["raio_borrasca","garras"],flying:!0,emblem:"\u{1FAB6}"},"spawn-harpy-queen":{name:"Harpia Rainha",sprite:"harpy-queen",role:"Mini-Boss \u2022 Voador",hp:138,bg:"#991b1b",spd:10,skills:["rajada_real","garras"],flying:!0,emblem:"\u{1F451}",boss:!0},"spawn-stone-golem":{name:"Golem de Pedra",sprite:"stone-golem",role:"Terrestre \u2022 Tanque",hp:175,bg:"#475569",spd:8,skills:["esmagamento_sismico"],flying:!1,emblem:"\u{1FAA8}",atk:24,def:16,mdef:8,kbResist:1},"spawn-cloud-mage":{name:"Mago das Nuvens",sprite:"cloud-mage",role:"Flutuante \u2022 Raio",hp:96,bg:"#0284c7",spd:14,skills:["relampago_nuvem","rajada_vento"],flying:!0,emblem:"\u26A1",matk:26,def:7,mdef:14},"spawn-shield-warden":{name:"Sentinela Blindado",sprite:"shield-warden",role:"Elite \u2022 Escudo",hp:148,bg:"#991b1b",spd:10,skills:["investida_escudo","garras"],flying:!1,emblem:"\u{1F6E1}",atk:22,def:15,mdef:10,kbResist:1}}[v];if(!F)return;b.spawns=b.spawns.filter(ne=>!Y(ne,w,C,L));let G=1;for(;b.spawns.some(ne=>ne.id===`e${G}`);)G++;b.spawns.push({id:`e${G}`,name:F.name,lvl:z,team:"enemy",role:F.role,emblem:le||F.boss?"\u{1F451}":F.emblem??"\u{1FAB6}",emblemBg:F.bg,sprite:F.sprite,x:w,y:C,facing:$,maxHp:F.hp,maxPa:2,maxPm:F.sprite==="stone-golem"?2:3,spd:F.spd,jump:F.flying?Math.max(2,Z):Math.max(1,Z),flying:F.flying??!1,atk:F.atk,matk:F.matk,def:F.def,mdef:F.mdef,kbResist:F.kbResist,isBoss:le||F.boss,layerId:L,skills:[...F.skills]})}function rt(v){let w=Math.max(4,Math.min(24,Math.floor(v)));if(w===b.gridSize)return;xe();let C=D=>D.x>=0&&D.y>=0&&D.x<w&&D.y<w;b.gridSize=w;for(let D of Le()){let V={};for(let[F,G]of Object.entries(D.tiles))C(G)&&(V[F]=G);D.tiles=V}b.waterTiles=b.waterTiles.filter(C),b.stoneTiles=(b.stoneTiles??[]).filter(C),b.grassTiles=(b.grassTiles??[]).filter(C),b.sandTiles=(b.sandTiles??[]).filter(C),b.stairs=b.stairs.filter(C),b.bridges=b.bridges.filter(C),b.walls=b.walls.filter(C),b.vines=b.vines.filter(C),b.waterfallEdges=b.waterfallEdges.filter(C),b.blockedTiles=(b.blockedTiles??[]).filter(C),b.deployTiles=(b.deployTiles??[]).filter(C),b.spawns=b.spawns.filter(D=>C(D));let L={};for(let[D,V]of Object.entries(b.props)){let F=Pn(D);F&&F.x>=0&&F.y>=0&&F.x<w&&F.y<w&&(L[D]=V)}b.props=L,Be(b),Ue(),ce(),me(`Malha redimensionada para ${w}\xD7${w}.`)}async function ze(){Be(b),b.name=b.name.trim()||"Fase Customizada",b.id=b.id.toLowerCase().trim().replace(/[^a-z0-9_-]+/g,"-").replace(/^-+|-+$/g,"")||`fase-${Date.now().toString(36)}`;let v=await Qr(b);if(!v.ok)return me(v.error??"Erro ao salvar fase.",!0),!1;if(v.savedTo==="disk"){h=!0,y();let w=u.findIndex(C=>C.id===b.id);w>=0?u[w]=Xe(b):u.push(Xe(b)),f=`project:${b.id}`,xa(f),Va(),me(`\u{1F4BE} Salvo em assets/stages/${v.fileName}!`)}else f=`custom:${b.id}`,xa(f),Va(),me('\u{1F4BE} Salvo no navegador (rode "npm run dev" para gravar em assets/stages/).');return ce(),l=!1,o?.onStageSaved?.(Xe(b),v.savedTo==="disk"),!0}function Ua(){let v=b.paintedBackdrop;p.clearRect(0,0,Re,Ge);let w=20;for(let Q=0;Q<Ge;Q+=w)for(let ae=0;ae<Re;ae+=w)p.fillStyle=(ae/w+Q/w)%2===0?"#182132":"#202b40",p.fillRect(ae,Q,w,w);if(de.showBg&&b.skyBackgroundUrl){let Q=m.stageBgs[b.skyBackgroundUrl]??m.bg;if(Q&&Q.complete&&Q.naturalWidth>0){let ae=Math.max(Re/Q.naturalWidth,Ge/Q.naturalHeight)*1.06,fe=Q.naturalWidth*ae,oe=Q.naturalHeight*ae;p.drawImage(Q,(Re-fe)/2+ve.panX*.08,(Ge-oe)/2+ve.panY*.06,fe,oe)}}let C=Dt(v,ve,Re,Ge),L=v.imageUrl?m.stageBgs[v.imageUrl]:null;L&&L.complete&&L.naturalWidth>0&&(p.save(),p.globalAlpha=v.floorOpacity??1,p.drawImage(L,C.x,C.y,C.w,C.h),p.restore());let D=b.gridSize,V=Le(),F=_e(),G=new Set;if(pe&&P!=="pan"&&P!=="tile-select"&&P!=="tile-fill"&&!P.startsWith("prop-")&&!P.startsWith("spawn-"))for(let Q of Gn(pe.x,pe.y))G.add(`${Q.x},${Q.y}`);if(M==="tiles"&&de.ghostGrid){let Q=F.offsetZ??0;p.save();for(let ae=0;ae<D;ae++)for(let fe=0;fe<D;fe++){let oe=`${fe},${ae}`;if(F.tiles[oe])continue;let re=Ca(fe,ae,F.elev,v,C,Q);p.beginPath(),p.moveTo(re[0].x,re[0].y),p.lineTo(re[1].x,re[1].y),p.lineTo(re[2].x,re[2].y),p.lineTo(re[3].x,re[3].y),p.closePath(),G.has(oe)?(p.fillStyle=wo(Ra(F),.28),p.fill(),p.strokeStyle=F.locked?"#fca5a5":"#fef08a",p.lineWidth=1.6,p.stroke()):(p.strokeStyle="rgba(220, 232, 248, 0.20)",p.lineWidth=.85,p.stroke())}p.restore()}let ne=new Map;V.forEach((Q,ae)=>{if(Ba(Q))for(let fe of Object.values(Q.tiles)){let oe=fe.x+fe.y;ne.has(oe)||ne.set(oe,[]),ne.get(oe).push({layer:Q,tile:fe,layerIdx:ae,score:Ga(Q,fe,ae)})}});for(let Q=0;Q<=(D-1)*2;Q++){let ae=ne.get(Q);if(ae){ae.sort((fe,oe)=>fe.score-oe.score);for(let fe of ae){let{layer:oe,tile:re}=fe,{x:Pe,y:Te}=re,He=`${Pe},${Te}`,ye=lt(oe,re),Mt=fa(oe,re),Ee=Ca(Pe,Te,ye,v,C,Mt),We=Rt(Pe,Te,ye,v,C,!1,Mt),gt=Ra(oe),Xa=!!oe.locked,Et=M==="tiles"&&de.dimInactive&&oe.id!==F.id&&!de.soloFloor?.36:1,En=re.blocked===!0,Ya=X?.layerId===oe.id&&X.x===Pe&&X.y===Te,Za=re.terrain,Hs=Za==="water",Ha=!!re.bridge,Cd=!!re.stair;if(de.skirts3D&&(ye>0||Math.abs(Mt)>.01)){let yt=Math.min(26,12*ve.zoom),na=(Ot,zt,zo)=>{p.beginPath(),p.moveTo(Ot.x,Ot.y),p.lineTo(zt.x,zt.y),p.lineTo(zt.x,zt.y+yt),p.lineTo(Ot.x,Ot.y+yt),p.closePath(),p.fillStyle=zo,p.fill()};na(Ee[3],Ee[2],`rgba(${Math.round(gt[0]*.58)}, ${Math.round(gt[1]*.58)}, ${Math.round(gt[2]*.58)}, ${.42*de.gridOpacity*Et})`),na(Ee[2],Ee[1],`rgba(${Math.round(gt[0]*.34)}, ${Math.round(gt[1]*.34)}, ${Math.round(gt[2]*.34)}, ${.5*de.gridOpacity*Et})`)}if(lp(p,Ee,.14),de.elevColors){let yt=.32*de.gridOpacity*Et,na=gt[0],Ot=gt[1],zt=gt[2];M==="terrain"&&(Za==="stone"&&(na=203,Ot=213,zt=225,yt=.42*de.gridOpacity),Za==="grass"&&(na=132,Ot=204,zt=22,yt=.42*de.gridOpacity),Za==="sand"&&(na=234,Ot=197,zt=132,yt=.42*de.gridOpacity)),Hs&&!Ha&&(na=56,Ot=189,zt=248,yt=.44*de.gridOpacity*Et),Ha&&(na=217,Ot=152,zt=78,yt=.44*de.gridOpacity*Et),En&&(na=239,Ot=68,zt=68,yt=.48*de.gridOpacity*Et),p.fillStyle=`rgba(${na}, ${Ot}, ${zt}, ${yt})`,p.fill(),(b.deployTiles??[]).some(wi=>wi.x===Pe&&wi.y===Te&&(!wi.layerId||wi.layerId===oe.id))&&(p.fillStyle=`rgba(56, 189, 248, ${.42*de.gridOpacity*Et})`,p.fill(),p.strokeStyle=`rgba(125, 211, 252, ${.95*Et})`,p.lineWidth=2,p.stroke())}de.wireframe&&(p.save(),Xa&&M==="tiles"&&p.setLineDash([4,3]),p.strokeStyle=Ya?"#fef08a":En?`rgba(254, 150, 150, ${.9*de.gridOpacity*Et})`:Xa&&M==="tiles"?`rgba(248, 250, 252, ${.58*de.gridOpacity})`:`rgba(255, 250, 224, ${.8*de.gridOpacity*Et})`,p.lineWidth=Ya?2.9:1.15,p.stroke(),p.restore());let Pd=J?.layerId===oe.id&&J.x===Pe&&J.y===Te;if(G.has(He)&&oe.id===F.id)p.fillStyle=Xa?"rgba(239, 68, 68, 0.34)":"rgba(255, 250, 200, 0.30)",p.fill(),p.strokeStyle=Xa?"#fca5a5":"#ffffff",p.lineWidth=2,p.stroke();else if(Pd||pe?.x===Pe&&pe?.y===Te&&M==="tiles"&&oe.id===F.id){let yt=M==="entities";p.fillStyle=yt?"rgba(52, 211, 153, 0.34)":"rgba(255, 255, 220, 0.24)",p.fill(),p.strokeStyle=yt?"#6ee7b7":"#fef08a",p.lineWidth=2.6,p.stroke()}if(de.gridOpacity>.3&&We.tw>38){p.font="700 9.5px Inter, sans-serif",p.textAlign="center";let yt=Xa&&M==="tiles"?`\u{1F512}${ye}`:En?"BLK":Cd?`\u2195${ye}`:Math.abs(re.offsetZ??0)>5e-4||re.elev!==void 0?`${ye}*`:`${ye}`;p.fillStyle=`rgba(10, 14, 24, ${.76*Et})`,p.fillText(yt,We.sx+.7,We.sy+3.7),p.fillStyle=En?"#fecaca":`rgba(255, 253, 244, ${Et})`,p.fillText(yt,We.sx,We.sy+3)}}}if(de.showEntities){if(ae)for(let oe of ae){let{layer:re,tile:Pe}=oe,Te=At(b.props,b,Pe.x,Pe.y,re.id);if(!Te||!m.props[Te.prop])continue;let He=lt(re,Pe),ye=fa(re,Pe),Mt=m.props[Te.prop],Ee=Rt(Pe.x,Pe.y,He,v,C,!1,ye),We=Ee.tw*(Te.prop==="pillar"?1:Te.prop==="pillar-broken"?.9:.72),gt=M==="tiles"&&de.dimInactive&&re.id!==F.id&&!de.soloFloor;p.save(),gt&&(p.globalAlpha=.42),p.drawImage(Mt,Ee.sx-We/2,Ee.sy-We*.88+Ee.th*.14,We,We),p.restore()}let fe=[];for(let oe of b.spawns){if(oe.x+oe.y!==Q)continue;let re=Je(b,oe.x,oe.y,oe.layerId),Pe=re?.layerId?mt(re.layerId):void 0;if(Pe&&!Ba(Pe))continue;let Te=re?Rt(oe.x,oe.y,re.elev,v,C,!1,re.offsetZ):Rt(oe.x,oe.y,Math.max(0,Bt(oe.x,oe.y)),v,C,!0);fe.push({u:oe,c:Te,layer:Pe})}fe.sort((oe,re)=>oe.c.sy-re.c.sy);for(let{u:oe,c:re,layer:Pe}of fe){let Te=m.sprites[oe.sprite];if(!Te)continue;let He=re.tw*(oe.isBoss?1.15:oe.flying?1.06:.95),ye=Pe&&M==="tiles"&&de.dimInactive&&Pe.id!==F.id&&!de.soloFloor;p.save(),ye&&(p.globalAlpha=.42),p.fillStyle="rgba(16, 22, 36, 0.32)",p.beginPath(),p.ellipse(re.sx,re.sy+2,re.tw*.25,re.th*.2,0,0,Math.PI*2),p.fill(),p.drawImage(Te,re.sx-He/2,re.sy-He*.88+re.th*.12-(oe.flying?8*ve.zoom:0),He,He),p.restore()}}}if(M==="entities"&&J&&(P.startsWith("prop-")||P.startsWith("spawn-"))&&P!=="prop-erase"&&P!=="spawn-erase"){let Q=mt(J.layerId),ae=Q?.tiles[`${J.x},${J.y}`];if(Q&&ae){let fe=lt(Q,ae),oe=fa(Q,ae),re=Rt(ae.x,ae.y,fe,v,C,!1,oe);if(p.save(),p.globalAlpha=.62,P.startsWith("prop-")){let Pe=P.replace("prop-",""),Te=m.props[Pe];if(Te){let He=re.tw*(Pe==="pillar"?1:Pe==="pillar-broken"?.9:.72);p.drawImage(Te,re.sx-He/2,re.sy-He*.88+re.th*.14,He,He)}}else{let Pe={"spawn-h1":"knight","spawn-h2":"archer","spawn-h3":"priestess","spawn-h4":"thief","spawn-h5":"mage","spawn-harpy-wind":"harpy-wind","spawn-harpy-claw":"harpy-claw","spawn-harpy-storm":"harpy-storm","spawn-harpy-queen":"harpy-queen","spawn-stone-golem":"stone-golem","spawn-cloud-mage":"cloud-mage","spawn-shield-warden":"shield-warden"},Te=m.sprites[Pe[P]];if(Te){let He=re.tw*1;p.drawImage(Te,re.sx-He/2,re.sy-He*.88+re.th*.12,He,He)}}p.restore()}}if(de.showHandles){let Q=yn(),ae=[[Q.origin,Q.x,"#f87171"],[Q.origin,Q.y,"#60a5fa"],[Q.origin,Q.z,"#4ade80"]];p.save();for(let[Pe,Te,He]of ae)p.strokeStyle=He,p.lineWidth=2.6,p.beginPath(),p.moveTo(Pe.x,Pe.y),p.lineTo(Te.x,Te.y),p.stroke();let fe=[["origin","#facc15","O"],["x","#ef4444","X"],["y","#3b82f6","Y"],["z","#22c55e","Z"]],oe=Qe(),re=oe?15.5:11.5;for(let[Pe,Te,He]of fe){let ye=Q[Pe],Mt=Ce===Pe||qe===Pe;(oe||Mt)&&(p.save(),p.strokeStyle=Mt?Te:"rgba(255, 255, 255, 0.32)",p.lineWidth=Mt?2.5:1.5,p.setLineDash(Mt?[]:[4,3]),p.beginPath(),p.arc(ye.x,ye.y,28,0,Math.PI*2),p.stroke(),p.restore()),p.fillStyle=Te,p.strokeStyle="#0f172a",p.lineWidth=2.5,p.beginPath(),p.arc(ye.x,ye.y,Mt?re+2:re,0,Math.PI*2),p.fill(),p.stroke(),p.font=oe?"800 13px Inter, sans-serif":"800 11px Inter, sans-serif",p.textAlign="center",p.fillStyle="#0f172a",p.fillText(He,ye.x,ye.y+(oe?4.5:4))}p.restore()}r&&!s&&(d=requestAnimationFrame(Ua))}function st(v){P=v,n(".tool-btn").forEach(C=>{C.classList.toggle("active",C.dataset.tool===v)});let w={"spawn-h1":1,"spawn-h2":2,"spawn-h3":1,"spawn-h4":2,"spawn-h5":1,"spawn-harpy-wind":2,"spawn-harpy-claw":2,"spawn-harpy-storm":2,"spawn-harpy-queen":2,"spawn-stone-golem":1,"spawn-cloud-mage":2,"spawn-shield-warden":1};if(w[v]!==void 0){Z=w[v];let C=e.querySelector("#spawnJump");C&&(C.value=String(Z))}}function vn(v){R=v,n("[data-brush-size]").forEach(C=>{C.classList.toggle("active",Number(C.dataset.brushSize)===v)});let w=`${v}\xD7${v}${v>=3&&I==="diamond"?" \u25C6":""}`;a("brushBadge").textContent=w,a("terrainBrushBadge").textContent=w}function ma(v){M=v,n(".tab-btn").forEach(C=>C.classList.toggle("active",C.dataset.tab===v)),n(".tab-panel").forEach(C=>C.classList.toggle("hidden",C.id!==`panel-${v}`)),de.showHandles=v==="calibrate",a("togHandles").checked=de.showHandles,a("canvasModeBadge").textContent=dp[v];let w=cp[v];w&&st(w),v==="calibrate"&&(ua(),Jt()),v==="tiles"&&Oe()}let ks=e.querySelector("#editorSidebar"),mi=e.querySelector("#drawerBackdrop"),hi=e.querySelector("#drawerToggleBtn"),Eo=e.querySelector("#drawerCloseBtn"),fi=e.querySelector("#viewToggleBtn"),Ss=e.querySelector("#editorViewBar"),wn=v=>{ks?.classList.toggle("open",v),mi?.classList.toggle("open",v),hi?.classList.toggle("active",v),hi?.setAttribute("aria-expanded",v?"true":"false"),mi?.setAttribute("aria-hidden",v?"false":"true")},Ts=v=>{Ss?.classList.toggle("open",v),fi?.classList.toggle("active",v),fi?.setAttribute("aria-expanded",v?"true":"false")};hi&&(hi.onclick=()=>{let v=!ks?.classList.contains("open");v&&Ts(!1),wn(v),ot(6)}),Eo&&(Eo.onclick=()=>wn(!1)),mi&&(mi.onclick=()=>wn(!1)),fi&&(fi.onclick=()=>{let v=!Ss?.classList.contains("open");v&&wn(!1),Ts(v),ot(6)}),n(".tab-btn").forEach(v=>{v.onclick=()=>ma(v.dataset.tab)}),n(".tool-btn").forEach(v=>{v.onclick=()=>{st(v.dataset.tool),ot(6),Qe()&&ks?.contains(v)&&wn(!1)}}),n("[data-brush-size]").forEach(v=>{v.onclick=()=>{vn(Number(v.dataset.brushSize)),ot(4)}}),n("[data-brush-shape]").forEach(v=>{v.onclick=()=>{I=v.dataset.brushShape,n("[data-brush-shape]").forEach(w=>w.classList.toggle("active",w===v)),vn(R)}}),a("stagePicker").onchange=async v=>{let w=v.target.value;if(xe(),w==="draft")b=Xe(Rn()??Ve[0]);else if(w.startsWith("project:")){let C=w.slice(8),L=u.find(D=>D.id===C);L&&(b=Xe(L))}else if(w.startsWith("builtin:"))b=Xe(Ve[Number(w.slice(8))]);else if(w.startsWith("custom:")){let C=w.slice(7),L=ba().find(D=>D.id===C);L&&(b=Xe(L))}f=w,xa(w),X=null,Yt(b),H=b.layers[b.layers.length-1]?.id??b.layers[0].id,await xt(),Ue(),ce(),l=!1,me(`Carregado: ${b.name}`)},a("newStageBtn").onclick=async()=>{xe(),b=Mi(10),Yt(b),f="draft",xa("draft"),X=null,H=b.layers[0].id,await xt(),Ue(),ce(),me("Nova fase em branco criada!")},a("saveStageBtn").onclick=()=>{ze()},a("delStageBtn").onclick=async()=>{if(!f.startsWith("project:")&&!f.startsWith("custom:"))return;let v=f.slice(f.indexOf(":")+1);if(!ge){ge=!0,me(`Clique novamente na lixeira para excluir "${b.name}".`),window.setTimeout(()=>{ge=!1},3e3);return}ge=!1,await el(v),u=u.filter(C=>C.id!==v);let w=ba().filter(C=>C.id!==v);localStorage.setItem(Un,JSON.stringify(w)),o?.onStageDeleted?.(v),u.length>0?(b=Xe(u[0]),f=`project:${u[0].id}`):(b=Xe(Ve[0]),f="builtin:0"),Yt(b),xa(f),H=b.layers[b.layers.length-1]?.id??b.layers[0].id,await xt(),Ue(),l=!1,me("Fase salva removida.")};let Ms=()=>{let v=x.pop();v&&(j.push(JSON.stringify(b)),b=JSON.parse(v),Yt(b),Ue(),ce())},Es=()=>{let v=j.pop();v&&(x.push(JSON.stringify(b)),b=JSON.parse(v),Yt(b),Ue(),ce())};a("undoBtn").onclick=Ms,a("redoBtn").onclick=Es;let Co=e.querySelector("#mobileUndoBtn"),Po=e.querySelector("#mobileRedoBtn");Co&&(Co.onclick=()=>{Ms(),ot(6)}),Po&&(Po.onclick=()=>{Es(),ot(6)});let kn=e.querySelector("#fullscreenBtn"),Cs=()=>{if(!kn)return;let v=!!document.fullscreenElement;kn.classList.toggle("active",v),kn.setAttribute("aria-pressed",v?"true":"false"),kn.title=v?"Sair da tela cheia":"Tela cheia"};kn&&(kn.onclick=async()=>{document.fullscreenElement?await Qi():await _n(),Cs(),Zt(),ht()});let Io=()=>{Cs(),r&&!s&&(Zt(),ht())};document.addEventListener("fullscreenchange",Io),Cs();let Aa=(v,w,C=!1)=>{let L=e.querySelector(`#${v}`);L&&(L.onclick=()=>{C&&wn(!1),e.querySelector(`#${w}`)?.click()})};Aa("mNewStageBtn","newStageBtn",!0),Aa("mDelStageBtn","delStageBtn"),Aa("mImportJsonBtn","importJsonBtn",!0),Aa("mExportJsonBtn","exportJsonBtn"),Aa("mCopyTsBtn","copyTsBtn"),Aa("mSaveAndTestBtn","saveAndTestBtn",!0),Aa("mSaveAndTestFuryBtn","saveAndTestFuryBtn",!0),Aa("mSendToFlowBtn","sendToFlowBtn",!0),a("exportJsonBtn").onclick=()=>{Be(b),Wo(ko(b)),me(`JSON exportado: ${b.id}.json`)},a("copyTsBtn").onclick=async()=>{Be(b);try{await navigator.clipboard.writeText(Uo(ko(b))),me("TypeScript copiado!")}catch{me("N\xE3o foi poss\xEDvel copiar \u2014 use Exportar.",!0)}},a("importJsonBtn").onclick=()=>{let v=a("importJsonInput");v.value="",v.click()},a("importJsonInput").onchange=async v=>{let w=v.target,C=w.files?.[0];if(w.value="",!C)return;let L=ga(await C.text());if(!L.stage){me(L.error??"JSON inv\xE1lido.",!0);return}xe(),b=L.stage,Yt(b),H=b.layers[0].id,f="draft",xa("draft"),await xt(),Ue(),ce(),me(`Fase importada: ${b.name}`)};let jo=v=>{Be(b);let w=ko(b),C=Ds(w);if(Qa(w),!C.ok){me(C.error??"Erro ao salvar rascunho.",!0);return}if(o?.onTestStage){o.onTestStage(w,v);return}window.location.href=v?"./index.html?stage=draft&fury=100":"./index.html?stage=draft"};a("saveAndTestBtn").onclick=()=>jo(!1),a("saveAndTestFuryBtn").onclick=()=>jo(!0);let Ro=e.querySelector("#editorBackBtn");Ro&&(Ro.onclick=()=>{o?.onBack?.()});let Bo=e.querySelector("#sendToFlowBtn");Bo&&(Bo.onclick=async()=>{if(l){if(!await ze())return}else Be(b);o?.onOpenCampaignFlow?.(Xe(b))}),a("clearDeployTilesBtn").onclick=()=>{xe(),b.deployTiles=[],ce(),me("Tiles azuis de respawn limpos.")},a("bgUploadBtn").onclick=()=>a("bgFileInput").click(),a("bgFileInput").onchange=async v=>{let w=v.target.files?.[0];if(!w)return;let{dataUrl:C}=await hd(w,1600,!1);xe(),b.skyBackgroundUrl=C,await xt(),Ue(),ce(),me("Fundo em tela inteira carregado!")},a("bgPresetBtn").onclick=async()=>{xe();let v=["./assets/bg/sky-clouds-juno.jpg","./assets/bg/sky-breezy-juno.jpg","./assets/bg/sky-sunset-juno.jpg"],w=v.indexOf(b.skyBackgroundUrl??""),C=v[(w+1)%v.length];b.skyBackgroundUrl=C,await xt(),Ue(),ce(),me(["C\xE9u: Manh\xE3 Solar","C\xE9u: Ventos Nublados","C\xE9u: P\xF4r do Sol"][(w+1)%v.length])},a("bgUrlInp").onchange=async v=>{let w=v.target.value.trim();if(w==="(upload local)")return;xe(),b.skyBackgroundUrl=w,await xt();let C=a("bgThumb");w?(C.src=w,C.style.visibility="visible"):(C.removeAttribute("src"),C.style.visibility="hidden"),ce()},a("floorUploadBtn").onclick=()=>a("floorFileInput").click(),a("floorFileInput").onchange=async v=>{let w=v.target.files?.[0];if(!w)return;let{dataUrl:C,aspect:L}=await hd(w,1500,!0);xe(),b.paintedBackdrop.imageUrl=C,b.paintedBackdrop.imageAspect=L,b.paintedBackdrop.fitMode="contain",await xt(),Ue(),ce(),me("PNG / Imagem do ch\xE3o carregada!")},a("floorPresetBtn").onclick=async()=>{xe();let v=[{url:"./assets/bg/stage1-penhasco-clean.jpg",label:"Fase 1: Penhasco das Harpias"},{url:"./assets/bg/stage2-ponte-clean.jpg",label:"Fase 2: Ponte dos Ventos"},{url:"./assets/bg/stage3-altar-clean.jpg",label:"Fase 3: Altar do C\xE9u Partido"}],w=v.findIndex(L=>L.url===b.paintedBackdrop.imageUrl),C=v[(w+1)%v.length];b.paintedBackdrop.imageUrl=C.url,b.paintedBackdrop.imageAspect=16/9,b.paintedBackdrop.fitMode="cover",await xt(),Ue(),ce(),me(C.label)},a("floorClearBtn").onclick=()=>{xe(),b.paintedBackdrop.imageUrl="",Ue(),ce(),me("Imagem do ch\xE3o removida (modo grade pura).")},a("floorUrlInp").onchange=async v=>{let w=v.target.value.trim();if(w==="(upload local)")return;xe(),b.paintedBackdrop.imageUrl=w,await xt();let C=w?m.stageBgs[w]:null;C&&C.naturalWidth>0&&C.naturalHeight>0&&(b.paintedBackdrop.imageAspect=C.naturalWidth/C.naturalHeight);let L=a("floorThumb");w?(L.src=w,L.style.visibility="visible"):(L.removeAttribute("src"),L.style.visibility="hidden"),ht(),ce()},a("floorFit").onchange=v=>{b.paintedBackdrop.fitMode=v.target.value,ht(),ce()};let gi=(v,w,C,L,D)=>{let V=a(v),F=a(w),G=Number(V.min),ne=Number(V.max);V.oninput=()=>{let Q=Number(V.value);b.paintedBackdrop[C]=Q,qt(F,Q*L,D),ht(),ce()},F.oninput=()=>{let Q=Number(F.value);if(!Number.isFinite(Q))return;let ae=Math.max(G,Math.min(ne,Q/L));b.paintedBackdrop[C]=ae,V.value=String(ae),ht(),ce()}};gi("floorScale","floorScaleNum","floorScale",100,1),gi("floorOffX","floorOffXNum","floorOffsetX",1,3),gi("floorOffY","floorOffYNum","floorOffsetY",1,3),gi("floorOpacity","floorOpacityNum","floorOpacity",100,0),a("metaName").oninput=v=>{b.name=v.target.value,ce()},a("metaSub").oninput=v=>{b.subtitle=v.target.value,ce()},a("metaId").oninput=v=>{b.id=v.target.value.trim()||"custom-stage",ce()},a("metaTheme").onchange=v=>{b.theme=v.target.value,ce()},a("metaTurnLimit").onchange=v=>{b.turnLimit=Math.max(5,Number(v.target.value)||15),ce()},a("metaMaxDeploy").onchange=v=>{b.maxDeploy=Math.max(1,Math.min(6,Number(v.target.value)||3)),ce()},a("axisSpanSel").onchange=v=>{de.axisSpan=Number(v.target.value)||4},a("calStepSel").onchange=v=>{B=Number(v.target.value)||.001},a("snapIsoBtn").onclick=()=>{xe();let v=b.paintedBackdrop,w=Math.max(.015,Math.abs(v.vxU));v.vxU=w,v.vxV=w*.5,v.vyU=-w,v.vyV=w*.5,ua(),ce(),me("Eixos alinhados em propor\xE7\xE3o isom\xE9trica 2:1 exata!")},a("copyCalBtn").onclick=async()=>{let v=b.paintedBackdrop,w=JSON.stringify({originU:v.originU,originV:v.originV,vxU:v.vxU,vxV:v.vxV,vyU:v.vyU,vyV:v.vyV,dzV:v.dzV,imageAspect:v.imageAspect,floorScale:v.floorScale,floorOffsetX:v.floorOffsetX,floorOffsetY:v.floorOffsetY},null,2);ie=w;try{await navigator.clipboard.writeText(w)}catch{}me("Calibra\xE7\xE3o copiada!")},a("pasteCalBtn").onclick=async()=>{let v=ie;try{v=await navigator.clipboard.readText()||v}catch{}if(!v){me("Nenhuma calibra\xE7\xE3o copiada.",!0);return}try{let w=JSON.parse(v);xe();for(let C of So)typeof w[C.key]=="number"&&(b.paintedBackdrop[C.key]=w[C.key]);Ue(),ce(),me("Calibra\xE7\xE3o colada!")}catch{me("Formato inv\xE1lido.",!0)}},a("resetCalBtn").onclick=()=>{xe(),Object.assign(b.paintedBackdrop,{originU:.5,originV:.25,vxU:.04,vxV:.028,vyU:-.04,vyV:.028,dzV:-.075}),Ue(),ce()},a("resetAllElevOffBtn").onclick=()=>{xe();for(let v of Le())v.offsetZ=0;Jt(),Oe(),ce()};let Sn=v=>{if(!X||!Number.isFinite(v))return;let w=mt(X.layerId),C=w?.tiles[`${X.x},${X.y}`];if(!(!w||!C)){if(w.locked){Ae(w.name);return}Math.abs(v)<4e-4?delete C.offsetZ:C.offsetZ=v,Be(b),Ze(),ce()}};a("calSelTileOff").oninput=v=>Sn(Number(v.target.value)),a("calSelTileOffNum").oninput=v=>Sn(Number(v.target.value)),a("inspOffRange").oninput=v=>Sn(Number(v.target.value)),a("inspOffNum").oninput=v=>Sn(Number(v.target.value)),a("calSelTileReset").onclick=()=>Sn(0),a("inspResetOff").onclick=()=>Sn(0),a("clearAllTileOffBtn").onclick=()=>{xe();for(let v of Le())for(let w of Object.values(v.tiles))delete w.offsetZ;Be(b),Ze(),ce(),me("Offsets individuais zerados.")},a("inspActivateLayerBtn").onclick=()=>{X&&(H=X.layerId,Oe(),Ze())},a("inspElevUp").onclick=()=>{if(!X)return;let v=mt(X.layerId),w=v?.tiles[`${X.x},${X.y}`];if(!(!v||!w)){if(v.locked){Ae(v.name);return}xe(),w.elev=Math.min(bs,lt(v,w)+1),Be(b),Oe(),Ze(),ft(),ce()}},a("inspElevDown").onclick=()=>{if(!X)return;let v=mt(X.layerId),w=v?.tiles[`${X.x},${X.y}`];if(!(!v||!w)){if(v.locked){Ae(v.name);return}xe(),w.elev=Math.max(0,lt(v,w)-1),Be(b),Oe(),Ze(),ft(),ce()}},a("inspAbyss").onclick=()=>{if(!X)return;let v=mt(X.layerId);if(v){if(v.locked){Ae(v.name);return}xe(),delete v.tiles[`${X.x},${X.y}`],Ti(b,X.x,X.y,v.id),X=null,Be(b),Oe(),Ze(),ft(),ce()}},a("inspBlocked").onchange=v=>{if(!X)return;let w=mt(X.layerId),C=w?.tiles[`${X.x},${X.y}`];if(!w||!C)return;if(w.locked){Ae(w.name);return}let L=v.target.checked;xe(),C.blocked=L,Be(b),ft(),ce()},a("applyGridSizeBtn").onclick=()=>rt(Number(a("gridSizeInput").value)||10),n("[data-grid-preset]").forEach(v=>{v.onclick=()=>rt(Number(v.dataset.gridPreset))}),a("makeIslandBtn").onclick=()=>{let v=_e();if(v.locked){Ae(v.name);return}xe(),v.tiles={};let w=b.gridSize;for(let C=0;C<w;C++)for(let L=0;L<w;L++)L===0||C===0||L===w-1||C===w-1||(v.tiles[`${L},${C}`]={x:L,y:C});Be(b),Ue(),ce(),me(`Ilha base gerada em "${v.name}"!`)},a("clearAllTilesBtn").onclick=()=>{xe();for(let v of Le())if(!v.locked){v.tiles={};for(let w of Object.keys(b.props))Pn(w)?.layerId===v.id&&delete b.props[w]}X=null,Be(b),Ue(),ce(),me("Tiles das layers destravadas limpos.")},a("addFloorBtn").onclick=()=>{let v=Le();if(v.length>bs){me(`Limite m\xE1ximo de ${bs+1} andares.`,!0);return}xe();let w=v.length,C=Vo(w,v,`Andar ${w}`);v.push(C),jn(b),H=C.id,Oe(),Jt(),ft(),ce(),me(`Nova layer "${C.name}" criada no Andar Z${C.elev}!`)},a("showAllFloorsBtn").onclick=()=>{for(let v of Le())v.visible=!0;de.soloFloor=!1,a("togSoloFloor").checked=!1,Oe()},a("unlockAllFloorsBtn").onclick=()=>{for(let v of Le())v.locked=!1;Oe()},a("togSoloFloor").onchange=v=>{de.soloFloor=v.target.checked,Oe()},a("togDimInactive").onchange=v=>{de.dimInactive=v.target.checked},a("togGhostGrid").onchange=v=>{de.ghostGrid=v.target.checked},a("activeLayerElevNum").onchange=v=>{let w=Le(),C=_e(),L=Math.max(0,Math.min(w.length-1,Math.floor(Number(v.target.value)||0))),D=w.indexOf(C);if(D===L||D<0)return;xe();let[V]=w.splice(D,1);w.splice(L,0,V),jn(b),H=V.id,Oe(),Jt(),_t(),ft(),ce(),me(`"${V.name}" movida para o Andar Z${V.elev}!`)},a("activeLayerZNum").oninput=v=>{let w=Number(v.target.value);Number.isFinite(w)&&(_e().offsetZ=w,Be(b),Jt(),ce())},a("fillActiveFloorBtn").onclick=()=>{let v=_e();if(v.locked){Ae(v.name);return}xe();for(let w=0;w<b.gridSize;w++)for(let C=0;C<b.gridSize;C++)v.tiles[`${C},${w}`]={x:C,y:w};Be(b),Ue(),ce(),me(`Malha preenchida em "${v.name}".`)},a("clearActiveFloorBtn").onclick=()=>{let v=_e();if(v.locked){Ae(v.name);return}xe();let w=Object.keys(v.tiles).length;v.tiles={};for(let C of Object.keys(b.props))Pn(C)?.layerId===v.id&&delete b.props[C];X?.layerId===v.id&&(X=null),Be(b),Ue(),ce(),me(`${w} tile(s) removidos de "${v.name}".`)},a("stairDir").onchange=v=>{q=v.target.value},a("spawnFacing").onchange=v=>{$=v.target.value},a("spawnLvl").onchange=v=>{z=Math.max(1,Number(v.target.value)||1)},a("spawnJump").onchange=v=>{Z=Math.max(1,Math.min(6,Number(v.target.value)||1))},a("spawnBoss").onchange=v=>{le=v.target.checked},a("entPlacementMode").onchange=v=>{se=v.target.value,Oe()};let La="all",Ps="",Ao=v=>v.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");function bi(){let v=Ao(Ps.trim()),w=0;n("#entToolGrid .tool-btn").forEach(C=>{if(C.dataset.spawnKeep==="1"){C.classList.remove("hidden");return}let L=La==="all"||La==="hero"&&C.dataset.spawnTeam==="hero"||La==="enemy"&&C.dataset.spawnTeam==="enemy"||La==="ground"&&C.dataset.spawnMove==="ground"||La==="flying"&&C.dataset.spawnMove==="flying"||La==="boss"&&(C.dataset.spawnBoss==="boss"||C.dataset.spawnBoss==="elite"),D=Ao(`${C.textContent??""} ${C.dataset.spawnKeywords??""}`),V=L&&(!v||D.includes(v));C.classList.toggle("hidden",!V),V&&w++}),a("entFilterEmpty").classList.toggle("hidden",w>0)}let Is=a("entSearchInp");Is.oninput=()=>{Ps=Is.value,bi()},a("entSearchClear").onclick=()=>{Ps="",Is.value="",La="all",n("[data-ent-filter]").forEach(v=>{v.classList.toggle("active",v.dataset.entFilter==="all")}),bi()},n("[data-ent-filter]").forEach(v=>{v.onclick=()=>{La=v.dataset.entFilter||"all",n("[data-ent-filter]").forEach(w=>{w.classList.toggle("active",w===v)}),bi()}}),bi(),a("togWire").onchange=v=>{de.wireframe=v.target.checked},a("togColors").onchange=v=>{de.elevColors=v.target.checked},a("togSkirts").onchange=v=>{de.skirts3D=v.target.checked},a("togBg").onchange=v=>{de.showBg=v.target.checked},a("togEnt").onchange=v=>{de.showEntities=v.target.checked},a("togHandles").onchange=v=>{de.showHandles=v.target.checked},a("gridOpacity").oninput=v=>{de.gridOpacity=Number(v.target.value)},a("resetCamBtn").onclick=()=>{ve.zoom=1,ve.panX=0,ve.panY=0,ht()};let js=!1,Rs=!1,xi="",Bs=0,As=0,Ls=!1,Tn=!1,Wa=!1,yi="",Lo=v=>{let w=c.getBoundingClientRect();return{x:v.clientX-w.left,y:v.clientY-w.top}},Ho=(v,w,C)=>{if(!de.showHandles)return null;let L=yn();for(let D of["origin","x","y","z"])if(Math.hypot(v-L[D].x,w-L[D].y)<=C)return D;return null},$o=(v,w,C)=>{let L=b.paintedBackdrop,D=Dt(L,ve,Re,Ge),V=(w-D.x)/D.w,F=(C-D.y)/D.h,G=de.axisSpan;v==="origin"?(L.originU=V,L.originV=F):v==="x"?(L.vxU=(V-L.originU)/G,L.vxV=(F-L.originV)/G):v==="y"?(L.vyU=(V-L.originU)/G,L.vyV=(F-L.originV)/G):v==="z"&&(L.dzV=Math.min(-.005,F-L.originV)),ua(),ce()},Ka=(v,w)=>{let C=Ke(v,w);if(pe=C.coord,J=C.ref,J){let L=mt(J.layerId),D=L?.tiles[`${J.x},${J.y}`],V=L&&D?lt(L,D):Bt(J.x,J.y);i(`(${J.x}, ${J.y}) \u2022 Z${V} \u2022 ${L?.name??""}`)}else if(pe){let L=Bt(pe.x,pe.y);i(`(${pe.x}, ${pe.y}) \u2022 ${L<0?"Vazio":`Z${L}`}`)}else i("\u2014");return C},Sd=()=>P!=="tile-fill"&&P!=="tile-select"&&!P.startsWith("spawn-")&&P!=="elev-up"&&P!=="elev-down",Vn=()=>{qe=null,Tn=!1,Wa=!1,yi=""},Td=()=>{if(!Wa)return;let v=x.pop();v&&(b=JSON.parse(v),Yt(b),Ue(),ce()),Wa=!1};c.addEventListener("contextmenu",v=>v.preventDefault()),c.addEventListener("pointerdown",v=>{if(v.pointerType==="touch"||v.pointerType==="pen")return;let w=Lo(v);if(Bs=w.x,As=w.y,v.button===1||v.button===2||Ls||P==="pan"){js=!0;return}let C=Ho(w.x,w.y,15);if(C){xe(),Ce=C;return}let L=Ke(w.x,w.y);if(!L.coord){P==="tile-select"&&(X=null,Ze());return}P!=="tile-select"&&xe(),Rs=P!=="tile-fill"&&P!=="tile-select",xi=ke(L.coord.x,L.coord.y,L.ref?.layerId??_e().id),_(L.coord.x,L.coord.y,w.x,w.y)}),c.addEventListener("pointermove",v=>{if(v.pointerType==="touch"||v.pointerType==="pen")return;let w=Lo(v);if(js){ve.panX+=w.x-Bs,ve.panY+=w.y-As,Bs=w.x,As=w.y;return}if(Ce){$o(Ce,w.x,w.y);return}if(Ka(w.x,w.y),Rs&&pe&&!P.startsWith("spawn-")&&P!=="elev-up"&&P!=="elev-down"){let C=ke(pe.x,pe.y,J?.layerId??_e().id);C!==xi&&(xi=C,_(pe.x,pe.y,w.x,w.y))}});let Do=v=>{v.pointerType==="touch"||v.pointerType==="pen"||(js=!1,Ce=null,Rs=!1,xi="")};window.addEventListener("pointerup",Do);let Md=gs(c,{press(v){Ss?.classList.contains("open")&&Ts(!1),Vn(),Ka(v.x,v.y);let w=Ho(v.x,v.y,28);if(w){qe=w,ot(10);return}P==="pan"&&(Tn=!0)},tap(v){if(qe||Tn){Vn();return}let w=Ka(v.x,v.y);if(!w.coord){P==="tile-select"&&(X=null,Ze());return}P!=="tile-select"&&xe(),_(w.coord.x,w.coord.y,v.x,v.y),ot(6)},longPress(v){if(qe||Tn)return;let w=Ka(v.x,v.y),C=pa(v.x,v.y);if(C){X=C,Ze();let L=mt(C.layerId),D=L?.tiles[`${C.x},${C.y}`],V=L&&D?lt(L,D):Bt(C.x,C.y),F=`(${C.x}, ${C.y}) \u2022 Z${V} \u2022 ${L?.name??""}`;i(F),me(`\u2316 Selecionado: ${F}`),ot(18)}else if(w.coord){let L=_e();L.tiles[`${w.coord.x},${w.coord.y}`]?(X={layerId:L.id,x:w.coord.x,y:w.coord.y},Ze(),me(`\u2316 Selecionado: (${w.coord.x}, ${w.coord.y}) \u2022 ${L.name}`),ot(18)):(X=null,Ze())}},dragStart(v){if(qe){xe(),Wa=!0;return}if(Tn||P==="tile-fill"||P==="tile-select")return;let w=Ka(v.x,v.y);w.coord&&(xe(),Wa=!0,yi=ke(w.coord.x,w.coord.y,w.ref?.layerId??_e().id),_(w.coord.x,w.coord.y,v.x,v.y))},dragMove(v,w,C){if(qe){$o(qe,v.x,v.y);return}if(Tn){ve.panX+=w,ve.panY+=C;return}if(P==="tile-fill"||P==="tile-select"){Ka(v.x,v.y);return}let L=Ka(v.x,v.y);if(!Sd()||!L.coord)return;let D=ke(L.coord.x,L.coord.y,L.ref?.layerId??_e().id);D!==yi&&(Wa||(xe(),Wa=!0),yi=D,_(L.coord.x,L.coord.y,v.x,v.y))},dragEnd(){Vn()},dragCancel(){Td(),Vn()},pinch(v){ve.panX+=v.dx,ve.panY+=v.dy;let w=Math.max(.45,Math.min(2.8,ve.zoom*v.dScale));Fn(ve,w,v.cx,v.cy,Re,Ge),ht()},pinchEnd(){Vn()}},{pointerTypes:["touch","pen"],local:!0,longPress:!0});c.addEventListener("wheel",v=>{v.preventDefault(),ve.zoom=Math.max(.45,Math.min(2.8,ve.zoom-v.deltaY*.001)),ht()},{passive:!1});let qo=v=>{if(!r||s)return;let w=v.key.toLowerCase();if((v.ctrlKey||v.metaKey)&&w==="s"){v.preventDefault(),ze();return}let C=v.target?.tagName;if(!(C==="INPUT"||C==="SELECT"||C==="TEXTAREA")){if(v.code==="Space"){Ls=!0;return}if((v.ctrlKey||v.metaKey)&&w==="z")v.preventDefault(),Ms();else if((v.ctrlKey||v.metaKey)&&w==="y")v.preventDefault(),Es();else if(w==="b")M!=="tiles"&&ma("tiles"),st("tile-add");else if(w==="e")M!=="tiles"&&ma("tiles"),st("tile-erase");else if(w==="g")M!=="tiles"&&ma("tiles"),st("tile-fill");else if(w==="s")st("tile-select");else if(w==="v")st("pan");else if(v.key==="["){let L=[1,2,3,5];vn(L[Math.max(0,L.indexOf(R)-1)])}else if(v.key==="]"){let L=[1,2,3,5];vn(L[Math.min(L.length-1,L.indexOf(R)+1)])}}},_o=v=>{v.code==="Space"&&(Ls=!1)},vi=()=>{r&&!s&&(Zt(),ht())};window.addEventListener("keydown",qo),window.addEventListener("keyup",_o),window.addEventListener("resize",vi),window.addEventListener("juno:viewport",vi);async function Oo(v){let w=await Qn();u=w.stages,h=w.diskAvailable,y();let C=u.find(V=>V.id===v),L=ba().find(V=>V.id===v),D=Ve.findIndex(V=>V.id===v);if(C)b=Xe(C),f=`project:${C.id}`;else if(D>=0)b=Xe(Ve[D]),f=`builtin:${D}`;else if(L)b=Xe(L),f=`custom:${L.id}`;else return;xa(f),X=null,Yt(b),H=b.layers[b.layers.length-1]?.id??b.layers[0].id,await xt(),Ue(),l=!1,Zt()}async function Ed(){b=Mi(10),Yt(b),f="draft",xa("draft"),X=null,H=b.layers[0].id,await xt(),Ue(),ce(),Zt(),me("Nova fase em branco criada!")}return o?.startBlank?(b=Mi(10),Yt(b),f="draft",H=b.layers[0].id):o?.initialStageId&&await Oo(o.initialStageId),K(),await xt(),Zt(),Ue(),ma("images"),l=!!o?.startBlank,d=requestAnimationFrame(Ua),{loadStageById:Oo,createBlankStageNow:Ed,setVisible(v){r=v,v&&!s?(Zt(),cancelAnimationFrame(d),d=requestAnimationFrame(Ua)):cancelAnimationFrame(d)},resizeCanvas(){Zt(),ht()},dispose(){s=!0,cancelAnimationFrame(d),Md(),document.removeEventListener("fullscreenchange",Io),window.removeEventListener("pointerup",Do),window.removeEventListener("keydown",qo),window.removeEventListener("keyup",_o),window.removeEventListener("resize",vi),window.removeEventListener("juno:viewport",vi)}}}typeof document<"u"&&!document.getElementById("gameCanvas")&&window.addEventListener("DOMContentLoaded",()=>{si(),document.body.id=document.body.id||"junoStandaloneEditorRoot",Mo({root:document.body,hostId:document.body.id})});var fd="juno-stage-editor-overlay-css",pi="stageEditorOverlay",ys=class{constructor(e){S(this,"cb");S(this,"overlay");S(this,"controller",null);S(this,"mountingPromise",null);S(this,"visible",!1);this.cb=e,this.ensureStyles(),this.overlay=this.buildOverlay(),document.body.appendChild(this.overlay)}ensureStyles(){if(document.getElementById(fd))return;let e=document.createElement("style");e.id=fd,e.textContent=`
      #${pi} {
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
      #${pi}.hidden {
        display: none !important;
      }
    `,document.head.appendChild(e)}buildOverlay(){let e=document.getElementById(pi);e&&e.remove();let t=document.createElement("div");return t.id=pi,t.className="hidden",t}async show(e){if(this.visible=!0,this.overlay.classList.remove("hidden"),!this.controller){this.mountingPromise||(this.mountingPromise=Mo({root:this.overlay,hostId:pi,initialStageId:e?.stageId,startBlank:e?.startBlank,onBack:()=>this.cb.onBack(),onStageSaved:(t,a)=>this.cb.onStageSaved(t,a),onStageDeleted:t=>this.cb.onStageDeleted(t),onOpenCampaignFlow:t=>this.cb.onOpenCampaignFlow(t),onTestStage:(t,a)=>this.cb.onTestStage(t,a)})),this.controller=await this.mountingPromise,this.mountingPromise=null,this.controller.setVisible(this.visible);return}this.controller.setVisible(!0),e?.startBlank?await this.controller.createBlankStageNow():e?.stageId?await this.controller.loadStageById(e.stageId):this.controller.resizeCanvas()}hide(){this.visible=!1,this.overlay.classList.add("hidden"),this.controller?.setVisible(!1)}isVisible(){return this.visible}};var gd="juno-cinematic-css",pp=26,xd=2600,yd=1e3,bn=1250,vd=1700;function bd(o){return`./assets/portraits/${o}.png`}function up(o,e="#fde047"){let t=o.trim();return/^#[0-9a-fA-F]{3,8}$/.test(t)||/^(rgba?|hsla?)\(\s*[\d.,\s/%+-]+\)$/.test(t)?t:e}var mp=`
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
  animation: jc-chapter-life ${xd}ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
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
  animation: jc-turn-glide ${yd}ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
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
  animation: jc-cutin-bg ${bn}ms ease-out forwards;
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
  animation: jc-cutin-band-life ${bn}ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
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
  animation: jc-burst-spin ${bn}ms linear forwards;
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
  animation: jc-cutin-portrait-in ${bn}ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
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
  animation: jc-cutin-img-zoom ${bn}ms ease-out forwards;
}

.jc-cutin-text {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  max-width: 540px;
  animation: jc-cutin-text-in ${bn}ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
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
  animation: jc-boss-life ${vd}ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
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
`,hp=[{icon:"\u26F0",title:"Eleva\xE7\xE3o",desc:"Atacar do alto concede +15% de dano por n\xEDvel (at\xE9 +30%). De baixo, o dano cai 10%."},{icon:"\u2694",title:"Costas e Flanco",desc:"Golpear pelas costas d\xE1 +30% de dano e mais F\xFAria; pelo flanco, +15% b\xF4nus."},{icon:"\u{1F4A5}",title:"Barril Explosivo",desc:"Detona em cruz causando 28 de dano, Queimadura (2 turnos), empurr\xE3o e rea\xE7\xE3o em cadeia."},{icon:"\u{1F300}",title:"Ring-Out no Abismo",desc:"Empurrar qualquer inimigo para fora da borda causa abate imediato \u2014 inclusive Bosses!"},{icon:"\u{1F525}",title:"F\xFAria & Arte Suprema",desc:"Combates e jogadas t\xE1ticas enchem a F\xFAria. Em 100%, libere a Suprema sem gastar PA."},{icon:"\u2726",title:"Luz vs Voadores",desc:"Habilidades de Luz causam dano b\xF4nus contra Harpias e quebram a resist\xEAncia a\xE9rea."}],fp=[{key:"A",label:"A\xE7\xF5es"},{key:"1\u20134",label:"Skills"},{key:"U",label:"Suprema (100%)"},{key:"Z",label:"Desfazer"},{key:"Q / E",label:"Girar c\xE2mera"},{key:"R",label:"Centralizar"},{key:"Espa\xE7o",label:"Passar turno / Avan\xE7ar"},{key:"H / ?",label:"Guia T\xE1tico"},{key:"Esc",label:"Voltar / Fechar"}],gp=[{action:"Tocar numa casa",desc:"pr\xE9-visualizar movimento/alvo; tocar de novo na mesma casa = confirmar."},{action:"Tocar no her\xF3i ativo",desc:"abrir/fechar habilidades."},{action:"Arrastar com 1 dedo",desc:"mover a c\xE2mera."},{action:"Pin\xE7a com 2 dedos",desc:"zoom."},{action:"Toque longo numa unidade",desc:"ver detalhes."},{action:"Bot\xF5es na tela",desc:"A\xE7\xE3o, Suprema, Desfazer/Passar, Girar c\xE2mera \u27F2 \u27F3, Centralizar, Menu (\u2630)."}],vs=class{constructor(){S(this,"chapterEl",null);S(this,"chapterTimer",null);S(this,"turnEl",null);S(this,"turnTimer",null);S(this,"bossEl",null);S(this,"bossTimer",null);S(this,"cutinEl",null);S(this,"cutinTimer",null);S(this,"cutinResolve",null);S(this,"dialogueEl",null);S(this,"typeTimer",null);S(this,"dialogueLines",[]);S(this,"dialogueIdx",0);S(this,"dialogueChars",0);S(this,"dialogueDoneCb",null);S(this,"dialogueBlipCb");S(this,"dialogueTextEl",null);S(this,"dialogueNextEl",null);S(this,"dialogueFullText","");S(this,"helpEl",null);S(this,"keyListenerAttached",!1);S(this,"onKeyDown",e=>{if(this.helpEl){e.key==="Escape"&&(e.preventDefault(),e.stopPropagation(),this.toggleHelpModal(!1));return}this.dialogueEl&&(e.key===" "||e.key==="Enter"?(e.preventDefault(),e.stopPropagation(),this.advanceDialogue()):e.key==="Escape"&&(e.preventDefault(),e.stopPropagation(),this.finishDialogue()))});this.ensureStyles()}ensureStyles(){if(document.getElementById(gd))return;let e=document.createElement("style");e.id=gd,e.textContent=mp,document.head.appendChild(e)}syncKeyListener(){let e=!!(this.dialogueEl||this.helpEl);e&&!this.keyListenerAttached?(window.addEventListener("keydown",this.onKeyDown,!0),this.keyListenerAttached=!0):!e&&this.keyListenerAttached&&(window.removeEventListener("keydown",this.onKeyDown,!0),this.keyListenerAttached=!1)}showChapterBanner(e,t,a){this.ensureStyles(),this.clearChapterBanner();let n=document.createElement("div");n.className="jc-chapter-wrap",n.setAttribute("role","status");let i=document.createElement("div");i.className="jc-chapter-band";let r=document.createElement("div");r.className="jc-chapter-sheen",i.appendChild(r);let s=document.createElement("div");s.className="jc-chapter-eyebrow",s.textContent=e,i.appendChild(s);let l=document.createElement("h2");l.className="jc-chapter-title",l.textContent=t,i.appendChild(l);let d=document.createElement("div");d.className="jc-chapter-ornament",d.append(document.createElement("span"),document.createElement("i"),document.createElement("span")),i.appendChild(d);let c=document.createElement("div");c.className="jc-chapter-obj",c.textContent=a,i.appendChild(c),n.appendChild(i),n.addEventListener("click",()=>this.clearChapterBanner()),document.body.appendChild(n),this.chapterEl=n,this.chapterTimer=window.setTimeout(()=>this.clearChapterBanner(),xd)}showTurnBanner(e,t){this.ensureStyles(),this.clearTurnBanner();let a=document.createElement("div");a.className="jc-turn-wrap",a.setAttribute("aria-live","polite");let n=document.createElement("div");n.className=t?"jc-turn-ribbon enemy":"jc-turn-ribbon";let i=document.createElement("span");i.className="jc-turn-gem";let r=document.createElement("span");r.textContent=e;let s=document.createElement("span");s.className="jc-turn-gem",n.append(i,r,s),a.appendChild(n),document.body.appendChild(a),this.turnEl=a,this.turnTimer=window.setTimeout(()=>this.clearTurnBanner(),yd)}showDialogue(e,t,a){if(this.ensureStyles(),this.clearDialogueOnly(),e.length===0){t();return}this.dialogueLines=e,this.dialogueIdx=0,this.dialogueDoneCb=t,this.dialogueBlipCb=a;let n=document.createElement("div");n.className="jc-dialogue-scrim",n.addEventListener("click",i=>{i.target===n&&this.advanceDialogue()}),document.body.appendChild(n),this.dialogueEl=n,this.syncKeyListener(),this.renderDialogueLine()}renderDialogueLine(){if(!this.dialogueEl)return;this.clearTypeTimer();let e=this.dialogueLines[this.dialogueIdx];if(!e){this.finishDialogue();return}this.dialogueEl.textContent="";let t=document.createElement("div");t.className=`jc-dialogue-box ${e.side==="right"?"side-right":"side-left"}`,t.setAttribute("role","dialog"),t.setAttribute("aria-label",e.speaker);let a=document.createElement("button");a.type="button",a.className="jc-dialogue-skip",a.textContent="Pular",a.addEventListener("click",g=>{g.stopPropagation(),this.finishDialogue()}),t.appendChild(a);let n=document.createElement("div");n.className="jc-dialogue-portrait";let i=document.createElement("img");i.src=bd(e.sprite),i.alt=e.speaker,i.draggable=!1,n.appendChild(i),t.appendChild(n);let r=document.createElement("div");r.className="jc-dialogue-body";let s=document.createElement("div");s.className="jc-dialogue-head";let l=document.createElement("span");l.className="jc-dialogue-speaker",l.textContent=e.speaker;let d=document.createElement("span");d.className="jc-dialogue-role",d.textContent=e.role,s.append(l,d);let c=document.createElement("p");c.className="jc-dialogue-text",c.textContent="";let p=document.createElement("div");p.className="jc-dialogue-foot";let m=document.createElement("span");m.className="jc-dialogue-next";let u=document.createElement("span");u.textContent=this.dialogueIdx<this.dialogueLines.length-1?"Avan\xE7ar":"Iniciar";let h=document.createElement("span");h.className="jc-dialogue-next-gem",m.append(u,h),p.appendChild(m),r.append(s,c,p),t.appendChild(r),t.addEventListener("click",()=>this.advanceDialogue()),this.dialogueEl.appendChild(t),this.dialogueTextEl=c,this.dialogueNextEl=m,this.dialogueFullText=e.text,this.dialogueChars=0,this.typeTimer=window.setInterval(()=>{if(!this.dialogueTextEl){this.clearTypeTimer();return}this.dialogueChars++;let g=this.dialogueFullText[this.dialogueChars-1];this.dialogueTextEl.textContent=this.dialogueFullText.slice(0,this.dialogueChars),g&&g.trim().length>0&&this.dialogueChars%3===1&&this.dialogueBlipCb?.(),this.dialogueChars>=this.dialogueFullText.length&&this.completeCurrentLine()},pp)}completeCurrentLine(){this.clearTypeTimer(),this.dialogueChars=this.dialogueFullText.length,this.dialogueTextEl&&(this.dialogueTextEl.textContent=this.dialogueFullText),this.dialogueNextEl?.classList.add("ready")}advanceDialogue(){if(this.dialogueEl){if(this.dialogueChars<this.dialogueFullText.length){this.completeCurrentLine();return}this.dialogueIdx++,this.dialogueIdx>=this.dialogueLines.length?this.finishDialogue():this.renderDialogueLine()}}finishDialogue(){let e=this.dialogueDoneCb;this.clearDialogueOnly(),e?.()}playUltimateCutIn(e,t,a,n,i){this.ensureStyles(),this.clearCutIn();let r=up(i),s=document.createElement("div");s.className="jc-cutin-root",s.style.setProperty("--jc-accent",r),s.setAttribute("aria-live","assertive");let l=document.createElement("div");l.className="jc-cutin-backdrop",s.appendChild(l);let d=document.createElement("div");d.className="jc-cutin-flash",s.appendChild(d);let c=document.createElement("div");c.className="jc-cutin-band";let p=document.createElement("div");p.className="jc-cutin-tint";let m=document.createElement("div");m.className="jc-cutin-speedlines";let u=document.createElement("div");u.className="jc-cutin-burst";let h=document.createElement("div");h.className="jc-cutin-sweep";let g=document.createElement("div");g.className="jc-cutin-content";let f=document.createElement("div");f.className="jc-cutin-portrait-shell";let b=document.createElement("div");b.className="jc-cutin-portrait-inner";let y=document.createElement("img");y.src=bd(e),y.alt=t,y.draggable=!1,b.appendChild(y),f.appendChild(b);let k=document.createElement("div");k.className="jc-cutin-text";let T=document.createElement("div");T.className="jc-cutin-eyebrow",T.textContent=`Arte Suprema \u2022 ${t}`;let x=document.createElement("h2");x.className="jc-cutin-skill",x.textContent=a;let j=document.createElement("p");return j.className="jc-cutin-quote",j.textContent=`\u201C${n}\u201D`,k.append(T,x,j),g.append(f,k),c.append(p,m,u,g,h),s.appendChild(c),document.body.appendChild(s),this.cutinEl=s,new Promise(M=>{this.cutinResolve=M,this.cutinTimer=window.setTimeout(()=>{this.clearCutIn()},bn)})}showBossKillBanner(e,t){this.ensureStyles(),this.clearBossKillBanner();let a=document.createElement("div");a.className="jc-boss-wrap",a.setAttribute("aria-live","assertive");let n=document.createElement("div");n.className=t?"jc-boss-banner ringout":"jc-boss-banner";let i=document.createElement("div");i.className="jc-boss-kicker",i.textContent=t?"\u2726 Golpe de Mestre \u2726":"\u2726 Vit\xF3ria Decisiva \u2726";let r=document.createElement("h2");r.className="jc-boss-title",r.textContent=t?"QUEDA REAL NO ABISMO!":"BOSS ABATIDO!";let s=document.createElement("div");s.className="jc-boss-name",s.textContent=e,n.append(i,r,s),a.appendChild(n),document.body.appendChild(a),this.bossEl=a,this.bossTimer=window.setTimeout(()=>this.clearBossKillBanner(),vd)}toggleHelpModal(e){if(this.ensureStyles(),!(e??!this.helpEl)){this.clearHelpModal();return}if(this.helpEl)return;let a=document.createElement("div");a.className="jc-help-backdrop",a.setAttribute("role","dialog"),a.setAttribute("aria-modal","true"),a.setAttribute("aria-label","Guia T\xE1tico"),a.addEventListener("click",h=>{h.target===a&&this.toggleHelpModal(!1)});let n=document.createElement("div");n.className="jc-help-card";let i=document.createElement("div");i.className="jc-help-head";let r=document.createElement("h3");r.className="jc-help-title",r.textContent="Guia T\xE1tico \u2014 Cr\xF4nicas de Juno";let s=document.createElement("button");s.type="button",s.className="jc-help-close",s.setAttribute("aria-label","Fechar guia"),s.textContent="\xD7",s.addEventListener("click",()=>this.toggleHelpModal(!1)),i.append(r,s);let l=document.createElement("div");l.className="jc-help-grid";for(let h of hp){let g=document.createElement("div");g.className="jc-help-item";let f=document.createElement("div");f.className="jc-help-item-head";let b=document.createElement("span");b.textContent=h.icon;let y=document.createElement("span");y.textContent=h.title,f.append(b,y);let k=document.createElement("p");k.textContent=h.desc,g.append(f,k),l.appendChild(g)}let d=document.createElement("div");d.className="jc-help-keys-wrap";let c=document.createElement("div");c.className="jc-help-keys-title",c.textContent="Atalhos de Batalha";let p=document.createElement("div");p.className="jc-help-keys";for(let h of fp){let g=document.createElement("span");g.className="jc-help-key";let f=document.createElement("kbd");f.textContent=h.key;let b=document.createElement("span");b.textContent=h.label,g.append(f,b),p.appendChild(g)}d.append(c,p);let m=document.createElement("div");m.className="jc-help-foot";let u=document.createElement("button");if(u.type="button",u.className="jc-help-ok",u.textContent="Entendi",u.addEventListener("click",()=>this.toggleHelpModal(!1)),m.appendChild(u),Qe()){let h=document.createElement("div");h.className="jc-help-touch-wrap";let g=document.createElement("div");g.className="jc-help-touch-title",g.textContent="Controles de Toque";let f=document.createElement("ul");f.className="jc-help-touch-list";for(let k of gp){let T=document.createElement("li"),x=document.createElement("strong");x.textContent=k.action,T.append(x,document.createTextNode(` = ${k.desc}`)),f.appendChild(T)}h.append(g,f);let b=document.createElement("details");b.className="jc-help-kbd-details";let y=document.createElement("summary");y.textContent="Atalhos de teclado (opcional)",b.append(y,d),n.append(i,h,l,b,m)}else n.append(i,l,d,m);a.appendChild(n),document.body.appendChild(a),this.helpEl=a,this.syncKeyListener()}isBlocking(){return!!(this.dialogueEl||this.helpEl)}dismissAll(){this.clearChapterBanner(),this.clearTurnBanner(),this.clearBossKillBanner(),this.clearCutIn(),this.clearDialogueOnly(),this.clearHelpModal()}clearTypeTimer(){this.typeTimer!==null&&(window.clearInterval(this.typeTimer),this.typeTimer=null)}clearChapterBanner(){this.chapterTimer!==null&&(window.clearTimeout(this.chapterTimer),this.chapterTimer=null),this.chapterEl?.remove(),this.chapterEl=null}clearTurnBanner(){this.turnTimer!==null&&(window.clearTimeout(this.turnTimer),this.turnTimer=null),this.turnEl?.remove(),this.turnEl=null}clearBossKillBanner(){this.bossTimer!==null&&(window.clearTimeout(this.bossTimer),this.bossTimer=null),this.bossEl?.remove(),this.bossEl=null}clearCutIn(){if(this.cutinTimer!==null&&(window.clearTimeout(this.cutinTimer),this.cutinTimer=null),this.cutinEl?.remove(),this.cutinEl=null,this.cutinResolve){let e=this.cutinResolve;this.cutinResolve=null,e()}}clearDialogueOnly(){this.clearTypeTimer(),this.dialogueEl?.remove(),this.dialogueEl=null,this.dialogueLines=[],this.dialogueIdx=0,this.dialogueChars=0,this.dialogueDoneCb=null,this.dialogueBlipCb=void 0,this.dialogueTextEl=null,this.dialogueNextEl=null,this.dialogueFullText="",this.syncKeyListener()}clearHelpModal(){this.helpEl?.remove(),this.helpEl=null,this.syncKeyListener()}};var xn=null,wd=!1;function ws(){let o=document.getElementById("installAppBtn");if(!o)return;let e=!!xn;o.classList.toggle("hidden",!e),o.hidden=!e,e&&!o.dataset.pwaBound&&(o.dataset.pwaBound="1",o.addEventListener("click",async()=>{if(!xn)return;let t=xn;xn=null,ws();try{await t.prompt(),await t.userChoice}catch{}}))}function kd(){if(wd)return;wd=!0,(location.protocol==="https:"||location.hostname==="localhost"||location.hostname==="127.0.0.1")&&"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js",{scope:"./"}).catch(()=>{})}),window.addEventListener("beforeinstallprompt",t=>{t.preventDefault(),xn=t,ws()}),window.addEventListener("appinstalled",()=>{xn=null,ws()}),new MutationObserver(()=>{xn&&ws()}).observe(document.body,{childList:!0,subtree:!0})}function ja(o,e){return o.x!==e.x||o.y!==e.y?!1:o.layerId&&e.layerId?o.layerId===e.layerId:!0}async function bp(){si(),kd();let o=document.getElementById("gameCanvas"),e=new zi,t=new Fi,a=new vs,n=await Qn(),i=new Set(Ve.map(E=>E.id)),r=Ve.map(E=>E),s=new Set;for(let E of n.stages){E.layers?.length&&Be(E),s.add(E.id);let A=r.findIndex(_=>_.id===E.id);A>=0?r[A]=E:r.push(E)}for(let E of ba())s.has(E.id)||i.has(E.id)||r.some(A=>A.id===E.id)||(E.layers?.length&&Be(E),r.push(E));let l=r,d=null,p=(await ll(l)).graph,m=new URLSearchParams(window.location.search),u=m.get("stage")==="draft",h=Number(m.get("fury")),g=Number.isFinite(h)&&m.get("fury")!==null?h:null;if(u){let E=Rn();E&&(E.layers?.length&&Be(E),d=E.id,l=[...l.filter(A=>A.id!==E.id),E])}let f=u&&d?l.findIndex(E=>E.id===d):0;f<0&&(f=0);let b=ur(),y=new $i(l[f],we,b,void 0,p),k=await yl(),T=new ns(o,k);T.resetVisuals(y);let x={started:!1,busy:!1,autoMode:!1,showRolePanel:!1,muted:!1,musicMuted:!1,fastMode:!1,mode:"move",showSkills:!1,selectedSkillId:null,pendingTargetTile:null,hoverTile:null,stageIndex:f,totalStages:l.length},j="title",M="map",P=[],H=0,R=null,I="",B=performance.now(),q=new Set;function $(E){return x.fastMode?Math.max(120,Math.round(E*.48)):E}function z(E){e.unlock(),t.unlock(),t.play(E)}function Z(E){let A=l[E];return!!(A&&(!i.has(A.id)||A.id===d))}async function le(E){let A=[];E.skyBackgroundUrl&&A.push(ca(k,E.skyBackgroundUrl).catch(()=>null)),E.paintedBackdrop?.imageUrl&&A.push(ca(k,E.paintedBackdrop.imageUrl).catch(()=>null));let _=new Set;for(let Y of y.state.units)_.add(Y.sprite);for(let Y of E.spawns)_.add(Y.sprite);for(let Y of Object.keys(y.save.heroes)){let Me=y.getHeroClass(Y);_.add(Me.sprite),Me.id==="druid"&&(_.add("druid-wolf"),_.add("druid-bear"))}for(let Y of _)A.push(ai(k,Y).catch(()=>null));await Promise.all(A)}function se(E){for(let A of E)switch(A.type){case"move":e.step();break;case"undo":e.undo();break;case"attack":{let _=y.getSkillDef(A.skillId);_?.id.includes("flecha")||_?.id.includes("tiro")||_?.id.includes("chuva")?e.arrow():_?.id==="raio_borrasca"?e.thunder():_?.id==="rajada_real"?(e.windGust(),e.bossRoar()):_?.element==="light"&&_.kind==="damage"?e.solar():_?.id.includes("impacto")?e.shieldSlam():_?.element==="wind"||_?.element==="storm"?e.windGust():(_?.kind==="damage"||_?.kind==="dash")&&e.slash();break}case"damage":A.tag?.includes("COSTAS")&&e.critical();break;case"heal":e.heal();break;case"shield":e.shield();break;case"collision":e.collision();break;case"prop-destroy":A.prop!=="barrel-explosive"&&e.crateBreak();break;case"barrel-explode":e.explosion();break;case"ringout":e.fall(),t.duckFor(1.1,.35);break;case"fury":A.ready?(e.furyReady(),K.toast("\u2600 F\xDARIA DE JUNO 100%! Aperte U para Suprema!",2800)):A.amount>0&&e.furyGain(A.total);break;case"ultimate":e.ultimate();break;case"xp":A.leveledUp&&e.levelUp();break;case"transform":e.heal(),K.toast(A.form==="wolf"?"\u{1F43A} Forma de Lobo ativada!":A.form==="bear"?"\u{1F43B} Forma de Urso ativada!":"\u{1F33F} Forma Humana restaurada!",1800);break;case"combo":e.critical(),K.toast(`\u26A1 ${A.label}${A.sub?" \u2014 "+A.sub:""}`,2400);break;case"passive-trigger":break;case"death":{let _=y.state.units.find(Y=>Y.id===A.unitId);_?.isBoss&&(a.showBossKillBanner(_.name,A.ringout),t.duckFor(1.8,.25));break}case"end":A.winner==="hero"?(e.victoryFanfare(),t.play("victory")):(e.defeat(),t.play("defeat"));break}}function X(E){if(se(E),T.handleEvents(y,E,A=>{y.completeFall(A),K.update(y,x)}),E.some(A=>A.type==="end")){x.busy=!0;let A=E.some(_=>_.type!=="death"?!1:!!y.state.units.find(Y=>Y.id===_.unitId)?.isBoss);window.setTimeout(()=>{a.dismissAll(),K.setDialogueHidden(!1),K.showEndModal(y,f,l.length,Z(f))},A?1550:920)}}async function pe(E,A,_){let Y=y.getSkillDef(A),Me=y.state.units.find(ze=>ze.id===E);if(x.pendingTargetTile=null,Y?.isUltimate&&Me){let ze=pl[A]??{title:Y.name,quote:"Pela luz de Juno!",accent:Y.color},Ua=x.busy;x.busy=!0,K.update(y,x),e.ultimateCutIn(),t.duckFor(1.8,.2),await a.playUltimateCutIn(Me.sprite,Me.name,ze.title,ze.quote,ze.accent),x.busy=Ua}let rt=y.castSkill(A,_);rt.length>0&&(X(rt),x.mode="move",x.selectedSkillId=null,x.pendingTargetTile=null,x.showSkills=!1,K.update(y,x))}function J(){x.totalStages=l.length,Bt.render(l,f,y,l.map((E,A)=>Z(A)),p),K.updateTitlePointsBadge(y)}function ue(){J()}function O(E){let A=E??[];if(A.length>0&&X(A),y.state.ended){x.pendingTargetTile=null,K.update(y,x);return}x.mode="move",x.selectedSkillId=null,x.pendingTargetTile=null,x.showSkills=!1;let _=y.getActive();if(!_){x.busy=!1;return}if(R!==_.team&&(R=_.team,x.started&&!a.isBlocking()&&a.showTurnBanner(_.team==="enemy"?"TURNO DAS HARPIAS":"SUA VEZ",_.team==="enemy")),_.team==="enemy"||x.autoMode){x.busy=!0,K.update(y,x),K.toast(`Vez de ${_.name}...`,$(1050));let Y=++H;window.setTimeout(()=>ie(Y),$(520))}else x.busy=!1,K.update(y,x),e.turnChime(),K.toast(`${_.name} \u2014 ${_.pa} PA / ${_.pm} PM`)}function ie(E){if(E!==H||y.state.ended||!x.started)return;let A=y.getActive();if(!A||!A.alive||A.falling){O(y.endTurn());return}let _=y.decideAI();if(_.moveTo){let Me=y.moveActive(_.moveTo);X(Me),K.update(y,x)}let Y=_.moveTo?$(520):$(180);window.setTimeout(()=>{(async()=>E!==H||y.state.ended||(_.skill&&_.targetCoord&&await pe(A.id,_.skill.id,_.targetCoord),window.setTimeout(()=>{if(E!==H||y.state.ended)return;let Me=y.endTurn();O(Me)},$(_.skill?.isUltimate?880:580))))()},Y)}function te(){let E={muted:x.muted,musicMuted:x.musicMuted,fastMode:x.fastMode};Va.updateOptionsState(E),Bt.setOptionsState(E),x.started&&K.update(y,x)}function ge(){e.unlock(),e.muted=!e.muted,x.muted=e.muted,te()}function Ce(){t.unlock(),t.setMuted(!t.muted),x.musicMuted=t.muted,t.muted||(j==="battle"&&x.started?t.play(y.state.ended?y.state.winner==="hero"?"victory":"defeat":y.state.stage.theme):t.play("title")),te()}function qe(){e.unlock(),e.click(),x.fastMode=!x.fastMode,T.setSpeedScale(x.fastMode?2:1),K.toast(x.fastMode?"Velocidade 2\xD7 ativada!":"Velocidade normal (1\xD7)",1200),te()}function de(E,A,_=!1){if(A.length>0)y.state=Dn(E,y.save,A);else{let Y=Dn(E,y.save);Y.units=Y.units.filter(Me=>Me.team!=="hero"),Y.turnOrder=Y.turnOrder.filter(Me=>Y.units.some(rt=>rt.id===Me)),y.state=Y}if(_){let Y=!!E.paintedBackdrop;T.cam.panX=T.getDefaultPanX(Y),T.cam.panY=T.getDefaultPanY(Y),T.cam.zoom=1}T.resetVisuals(y)}function ve(){Va.hide(),Bt.hide(),pa.hide(),ui.hide(),Ke.hide(),Ba.hide(),Gn.hide(),K.hideEndModal(),K.hideTargetHUD(),it(),x.hoverTile=null,I=""}function je(){H++,a.dismissAll(),K.setDialogueHidden(!1),x.started=!1,x.busy=!1,x.autoMode=!1,x.mode="move",x.selectedSkillId=null,x.pendingTargetTile=null,x.showSkills=!1,x.hoverTile=null,ve(),K.showBattleHUD(!1),j="title",Va.show({hasSave:mr(),muted:x.muted,musicMuted:x.musicMuted,fastMode:x.fastMode}),t.play("title")}function Re(E=!0){H++,a.dismissAll(),K.setDialogueHidden(!1),x.started=!1,x.busy=!1,x.autoMode=!1,x.mode="move",x.selectedSkillId=null,x.pendingTargetTile=null,x.showSkills=!1,x.hoverTile=null,ve(),K.showBattleHUD(!1),j="map",J(),Bt.setOptionsState({muted:x.muted,musicMuted:x.musicMuted,fastMode:x.fastMode}),Bt.show(),E&&t.play("title")}function Ge(){ve(),K.showBattleHUD(!1),j="squad",pa.show(y)}function Fa(E){ve(),K.showBattleHUD(!1),j="sheet",ui.show(y,E)}function me(E,A){j!=="flow"&&j!=="editor"&&(M=j==="title"?"title":"map"),ve(),K.showBattleHUD(!1),j="flow",Ba.show({stages:l,graph:p,projectStageIds:s,focusStageId:E??l[f]?.id,initialView:A})}function Ae(E,A=!1){(j==="title"||j==="map"||j==="flow")&&(M=j),ve(),K.showBattleHUD(!1),j="editor",Gn.show({stageId:E,startBlank:A})}function Le(E){H++,a.dismissAll(),K.setDialogueHidden(!1),f=Math.max(0,Math.min(l.length-1,E));let A=l[f];x.started=!1,x.busy=!1,x.autoMode=!1,x.mode="move",x.selectedSkillId=null,x.pendingTargetTile=null,x.showSkills=!1,x.hoverTile=null,x.stageIndex=f,x.totalStages=l.length,ve(),K.showBattleHUD(!1),j="preview",B=performance.now(),Ke.show(y,A,y.save.lastDeployment),de(A,Ke.getDeployment(),!0),le(A),t.play("title")}function _e(E,A,_=!0){H++,a.dismissAll(),K.setDialogueHidden(!1),R=null,f=Math.max(0,Math.min(l.length-1,E));let Y=l[f];A&&A.length>0?(P=A.map(st=>({...st})),_&&(hr(y.save,P),at(y.save))):A&&A.length===0&&(P=[]),x.stageIndex=f,x.totalStages=l.length,x.busy=!1,x.autoMode=!1,x.mode="move",x.selectedSkillId=null,x.pendingTargetTile=null,x.showSkills=!1,x.hoverTile=null,ve(),j="battle",B=performance.now();let Me=P.length>0?P:void 0,rt=y.loadStage(Y,Me);g!==null&&y.setFury(g),T.resetVisuals(y),ue(),le(Y),z(Y.theme),x.started=!0,K.showBattleHUD(!0);let ze=cl[Y.id],Ua=ze?ze.lines.map(st=>{if(st.side!=="left")return st;let vn=st.sprite==="knight"||st.sprite==="swordsman"||st.sprite==="templar"?"h1":st.sprite==="archer"||st.sprite==="archer-novice"||st.sprite==="druid"?"h2":"h3",ma=y.getHeroClass(vn);return{...st,speaker:ma.name,role:ma.role,sprite:ma.portrait}}):[];ze&&!q.has(Y.id)?(q.add(Y.id),x.busy=!0,K.setDialogueHidden(!0),K.update(y,x),a.showChapterBanner(ze.chapter,ze.title,ze.objective),window.setTimeout(()=>{!x.started||y.state.ended||a.showDialogue(Ua,()=>{K.setDialogueHidden(!1),O(rt)},()=>e.dialogueBlip())},1250)):(ze&&a.showChapterBanner(ze.chapter,ze.title,ze.objective),O(rt))}function mt(E){e.unlock();let A=new FileReader;A.onerror=()=>K.toast("Falha ao ler arquivo JSON.",2800),A.onload=()=>{let _=ga(String(A.result??""));if(!_.stage){K.toast(`JSON inv\xE1lido: ${_.error??"verifique o arquivo."}`,3400);return}let Y=_.stage;Y.layers?.length&&Be(Y);let Me=Ei(Y);if(Me.errors.length>0){K.toast(`Fase com erro: ${Me.errors[0]}`,3800);return}let rt=Qa(Y);l=[...l.filter(ze=>ze.id!==Y.id),Y],f=l.findIndex(ze=>ze.id===Y.id),f<0&&(f=0),ue(),j==="title"?Re():j==="preview"&&Le(f),K.toast(rt.ok?`Fase "${Y.name}" importada e salva!`:`Fase "${Y.name}" carregada (localStorage cheio).`,3e3)},A.readAsText(E)}function Ra(){e.unlock(),e.undo(),Xo(),Ko(),rl(),d=null,l=[...Ve],p=Wt(l),y.setCampaignGraph(p),f=0,ue(),j==="preview"&&Le(0),K.toast("Fases customizadas e rascunho removidos.",2400)}function Ga(){if(!x.started||x.busy||x.autoMode||y.state.ended||a.isBlocking())return;let E=y.getActive();!E||E.team!=="hero"||(e.unlock(),e.skillOpen(),x.showSkills=!x.showSkills,!x.showSkills&&x.mode==="skill"&&(x.mode="move",x.selectedSkillId=null,x.pendingTargetTile=null),K.update(y,x))}function Zt(){!x.started||x.busy||x.autoMode||y.state.ended||(e.unlock(),e.undo(),x.mode="move",x.selectedSkillId=null,x.pendingTargetTile=null,x.showSkills=!1,K.update(y,x))}function xe(){if(!x.started||x.busy||x.autoMode||y.state.ended||a.isBlocking())return;let E=y.getActive();if(!E||E.team!=="hero")return;if(x.mode!=="skill"||!x.selectedSkillId||!x.pendingTargetTile){K.toast("Escolha o tile alvo no mapa antes de confirmar a Suprema.",2e3);return}let A=y.getActiveSkill(x.selectedSkillId);if(!A?.isUltimate)return;if(y.getFury()<100){K.toast(`F\xFAria insuficiente (${Math.round(y.getFury())}%).`,2e3),Zt();return}e.unlock(),e.click();let _={...x.pendingTargetTile};pe(E.id,A.id,_)}function ce(E){if(!x.started||x.busy||x.autoMode||y.state.ended||a.isBlocking())return;e.unlock(),e.click();let A=y.getActiveSkill(E);if(!A)return;let _=y.getActive();if(_){if(A.isUltimate){if(y.getFury()<100){K.toast(`F\xFAria em ${Math.round(y.getFury())}% \u2014 use combos, barris e Ring-Outs!`,2e3);return}x.mode="skill",x.selectedSkillId=A.id,x.showSkills=!1,A.selfCastOnly?(x.pendingTargetTile={x:_.x,y:_.y,layerId:_.layerId},K.toast(`\u2600 ${A.name}: confira os alvos no mapa e confirme (Enter)!`,2600)):(x.pendingTargetTile=null,K.toast(`\u2600 ${A.name}: clique num tile para pr\xE9-visualizar a AoE`,2600)),K.update(y,x);return}if(A.selfCastOnly&&_.pa>=A.pa){x.pendingTargetTile=null,pe(_.id,E,{x:_.x,y:_.y,layerId:_.layerId});return}x.mode="skill",x.selectedSkillId=E,x.pendingTargetTile=null,K.toast(`${A.name} Lv${A.level}: ${A.summary}`,2400),K.update(y,x)}}function xt(){if(!x.started||x.busy||x.autoMode||y.state.ended||a.isBlocking())return;let E=y.getActive(),A=y.getActiveUltimate();if(!(!E||E.team!=="hero")){if(!A){K.toast("Arte Suprema bloqueada \u2014 evolua este her\xF3i para Tier 2 (Nvl 6 na Demo)!",2400);return}if(y.getFury()<100){K.toast(`F\xFAria em ${Math.round(y.getFury())}% \u2014 use combos, barris e Ring-Outs!`,2e3);return}ce(A.id)}}let Va=new ss({onContinue:()=>{e.unlock(),e.click(),z("title"),Re()},onNewGame:()=>{e.unlock(),e.click(),y.replaceSave(fr()),q.clear(),P=[],f=0,z("title"),K.toast("Nova jornada iniciada!"),Re()},onToggleMusic:Ce,onToggleMute:ge,onToggleSpeed:qe,onOpenGuide:()=>{e.unlock(),e.click(),a.toggleHelpModal()},onOpenEditor:()=>{e.unlock(),e.click(),Ae(l[f]?.id)},onOpenCampaignFlow:()=>{e.unlock(),e.click(),me()},onImportStageJson:mt,onClearCustomStages:Ra}),Bt=new os({onSelectStage:E=>{e.unlock(),e.click(),f=Math.max(0,Math.min(l.length-1,E)),le(l[f])},onStartStage:E=>{e.unlock(),e.click(),Le(E)},onOpenSquad:()=>{e.unlock(),e.click(),Ge()},onOpenCampaignFlow:()=>{e.unlock(),e.click(),me()},onOpenEditor:E=>{e.unlock(),e.click(),Ae(E??l[f]?.id)},onOpenTitle:()=>{e.unlock(),e.click(),je()},onOpenGuide:()=>{e.unlock(),e.click(),a.toggleHelpModal()},onToggleMusic:Ce,onToggleMute:ge,onToggleSpeed:qe,onOpenClasses:()=>{e.unlock(),e.click(),Ge()}}),Ba=new fs({onBack:()=>{e.unlock(),e.click(),M==="title"?je():Re()},onGraphSaved:E=>{p=Ht(E),y.setCampaignGraph(p),J()},onOpenEditor:E=>{e.unlock(),e.click(),Ae(E,!1)},onCreateNewStage:()=>{e.unlock(),e.click(),Ae(void 0,!0)},onOpenStagePreview:E=>{let A=l.findIndex(_=>_.id===E);A>=0&&(e.unlock(),e.click(),Le(A))},onToast:(E,A)=>K.toast(E,A),onPlaySfx:E=>{e.unlock(),E==="click"?e.click():E==="equip"?e.heal():E==="undo"&&e.undo()}}),Gn=new ys({onBack:()=>{e.unlock(),e.click(),M==="flow"?me():M==="title"?je():Re()},onStageSaved:(E,A)=>{E.layers?.length&&Be(E),A&&s.add(E.id);let _=l.findIndex(Y=>Y.id===E.id);_>=0?l[_]=E:l=[...l,E],f=Math.max(0,l.findIndex(Y=>Y.id===E.id)),Ba.updateData({stages:l,projectStageIds:s}),J()},onStageDeleted:E=>{s.delete(E),l=l.filter(A=>A.id!==E),l.length===0&&(l=[...Ve]),f=0,p=Oi(p,E),y.setCampaignGraph(p),Ba.updateData({stages:l,graph:p,projectStageIds:s}),J()},onOpenCampaignFlow:E=>{E.layers?.length&&Be(E);let A=l.findIndex(_=>_.id===E.id);A>=0?l[A]=E:l=[...l,E],f=Math.max(0,l.findIndex(_=>_.id===E.id)),p.nodes.some(_=>_.stageId===E.id)||(p=_i(p,E),y.setCampaignGraph(p),K.toast(`"${E.name}" adicionada ao Fluxograma! Posicione e salve a campanha.`,3400)),me(E.id,"flow")},onTestStage:(E,A)=>{E.layers?.length&&Be(E);let _=l.findIndex(Y=>Y.id===E.id);_>=0?l[_]=E:l=[...l,E],f=Math.max(0,l.findIndex(Y=>Y.id===E.id)),le(l[f]),A?(_e(f,[],!1),y.setFury(100),K.update(y,x),K.toast(`Testando "${E.name}" com F\xFAria 100%!`,2600)):Le(f)}}),pa=new rs({onBackToMap:()=>{e.unlock(),e.click(),Re()},onSelectHero:E=>{e.unlock(),e.click(),Fa(E)},onSetHeroAIRole:(E,A)=>{e.unlock(),e.click(),y.setAIRole(E,A);let _=y.getHeroClass(E),Y={aggressive:"Agressivo",tactical:"T\xE1tico",guardian:"Guardi\xE3o",support:"Suporte"};K.toast(`${_.shortName}: papel ${Y[A]??A}`)}}),ui=new cs({onBackToSquad:()=>{e.unlock(),e.click(),Ge()},onDataChanged:()=>{J(),K.updateTitlePointsBadge(y),x.started&&K.update(y,x)},onToast:E=>K.toast(E),onPlaySfx:E=>{e.unlock(),E==="click"?e.click():E==="equip"?e.heal():E==="levelup"?e.levelUp():E==="undo"&&e.undo()}}),Ke=new us({onBackToMap:()=>{e.unlock(),e.click(),Re()},onPlayBattle:E=>{e.unlock(),e.click(),_e(f,E,!0)},onDeploymentChanged:E=>{de(l[f],E,!1)},onToast:E=>K.toast(E),onPlaySfx:E=>{e.unlock(),E==="click"?e.click():E==="equip"?e.heal():E==="undo"&&e.undo()}}),K=new is({onResetStage:()=>{y.state.ended?Le(f):_e(f,P,!1)},onNextStage:()=>{let E=l[f]?.id;if(E){let _=al(p,E).find(Y=>l.some(Me=>Me.id===Y))??(()=>{let Y=Ta(p),Me=Y.findIndex(rt=>rt.stageId===E);return Me>=0&&Me+1<Y.length?Y[Me+1].stageId:void 0})();if(_){let Y=l.findIndex(Me=>Me.id===_);if(Y>=0){Le(Y);return}}}f+1<l.length?Le(f+1):Re()},onOpenSquadFromEnd:()=>{e.unlock(),e.click(),Ge()},onOpenWorldMap:()=>{e.unlock(),e.click(),Re()},onToggleAuto:()=>{e.unlock(),e.click(),x.autoMode=!x.autoMode,x.autoMode&&(x.showRolePanel=!0,x.mode="move",x.selectedSkillId=null,x.pendingTargetTile=null,x.showSkills=!1);let E=y.getActive();if(x.autoMode&&E&&E.team==="hero"&&!x.busy&&!y.state.ended){x.busy=!0;let A=++H;ie(A)}K.update(y,x)},onToggleRolePanel:()=>{e.unlock(),e.click(),x.showRolePanel=!x.showRolePanel,K.renderAutoRolePanel(y,x)},onSetHeroAIRole:(E,A)=>{e.unlock(),e.click(),y.setAIRole(E,A);let _={aggressive:"Agressivo",tactical:"T\xE1tico",guardian:"Guardi\xE3o",support:"Suporte"},Y=y.getHeroClass(E);K.toast(`${Y.shortName}: modo ${_[A]??A}`),K.renderAutoRolePanel(y,x)},onToggleMute:ge,onToggleMusic:Ce,onToggleSpeed:qe,onToggleHelp:()=>{e.unlock(),e.click(),a.toggleHelpModal()},onToggleQuality:()=>{e.unlock(),e.click();let E=Al();T.resize(),K.toast(E?"Qualidade Leve ativada (mais fluida no celular).":"Qualidade Alta ativada.",1800),K.update(y,x)},onToggleFullscreen:()=>{e.unlock(),document.fullscreenElement?Qi():_n()},onCenterCam:()=>{e.unlock(),e.click(),Jt()},onZoom:E=>{e.unlock(),e.click();let A=Math.max(ua,Math.min(ht,+(T.cam.zoom+E).toFixed(3)));Fn(T.cam,A,T.width/2,T.height/2,T.width,T.height),Oe()},onToggleHudCollapsed:()=>{e.unlock(),e.click();let E=document.body.classList.toggle("hud-collapsed");document.getElementById("toggleHudBtn")?.classList.toggle("active",E)},onConfirmPending:()=>{e.unlock(),Ze()},onCancelPending:()=>{e.unlock(),e.click(),Ue()},onRotate:E=>{if(e.unlock(),y.state.stage.paintedBackdrop){K.toast("\xC2ngulo fixo no cen\xE1rio ilustrado.",1600);return}e.rotate(),T.cam.rotation=((T.cam.rotation+E)%4+4)%4},onToggleSkills:Ga,onSelectSkill:ce,onTriggerUltimate:xt,onConfirmUltimate:xe,onCancelUltimate:Zt,onReturnOrPass:()=>{if(!x.started||x.busy||x.autoMode||y.state.ended||a.isBlocking())return;let E=y.getActive();!E||E.team!=="hero"||(e.unlock(),e.click(),x.mode==="skill"||x.showSkills?(x.mode="move",x.selectedSkillId=null,x.pendingTargetTile=null,x.showSkills=!1,K.update(y,x)):y.canUndoMove()?(X(y.undoMove()),K.toast("Movimento desfeito!"),K.update(y,x)):O(y.endTurn()))}});u&&d?(await le(l[f]),so(k),_e(f,[],!1),K.toast(`Testando rascunho: ${l[f].name}`,2600)):(ue(),je(),so(k));let ua=.5,ht=2.4,Jt=()=>{let E=!!y.state.stage.paintedBackdrop;T.cam.panX=T.getDefaultPanX(E),T.cam.panY=T.getDefaultPanY(E),T.cam.zoom=1,K.toast("C\xE2mera centralizada.",1100)},Oe=()=>{let E=Math.max(360,T.width*.85*Math.max(1,T.cam.zoom)),A=Math.max(300,T.height*.85*Math.max(1,T.cam.zoom));T.cam.panX=Math.max(-E,Math.min(E,T.cam.panX)),T.cam.panY=Math.max(-A,Math.min(A,T.cam.panY))},Ue=()=>{x.pendingTargetTile=null,x.hoverTile=null,I="",K.update(y,x)},Ze=()=>{if(j!=="battle"||!x.started||y.state.ended||x.busy||x.autoMode||a.isBlocking())return;let E=y.getActive(),A=x.pendingTargetTile;if(!(!E||E.team!=="hero"||!A)){if(x.mode==="move"){y.getReachableForActive().some(Y=>ja(Y,A))&&(ot(10),x.pendingTargetTile=null,x.hoverTile=null,I="",X(y.moveActive(A)),K.update(y,x));return}if(x.mode==="skill"&&x.selectedSkillId){if(y.getActiveSkill(x.selectedSkillId)?.isUltimate){xe();return}y.getSkillTilesForActive(x.selectedSkillId).some(Me=>ja(Me,A))&&(ot(12),x.pendingTargetTile=null,x.hoverTile=null,I="",pe(E.id,x.selectedSkillId,A))}}},_t=E=>E.pointerType==="touch"||E.pointerType==="pen";o.addEventListener("pointerdown",()=>{e.unlock()}),o.addEventListener("pointermove",E=>{if(_t(E))return;let A=j==="preview"&&Ke.isVisible(),_=j==="battle"&&x.started&&!y.state.ended;if(!A&&!_)return;x.hoverTile=T.pickTile(y,E.clientX,E.clientY);let Y=x.hoverTile?`${x.hoverTile.x},${x.hoverTile.y},${x.hoverTile.layerId??""}`:"";if(Y!==I){if(I=Y,A){K.updateTargetHUD(y,x,!0);return}Y&&e.hoverTick(),K.updateTargetHUD(y,x),K.updateTileInfo(y,x)}}),o.addEventListener("pointerleave",E=>{_t(E)||!x.hoverTile&&!I||(x.hoverTile=null,I="",j==="preview"&&Ke.isVisible()?K.updateTargetHUD(y,x,!0):j==="battle"&&x.started&&!y.state.ended&&(K.updateTargetHUD(y,x),K.updateTileInfo(y,x)))}),o.addEventListener("pointerup",E=>{if(_t(E)||E.button!==0)return;if(j==="preview"&&Ke.isVisible()){e.unlock();let Y=T.pickTile(y,E.clientX,E.clientY);Ke.handleCanvasClick(Y);return}if(j!=="battle"||!x.started||y.state.ended||x.busy||x.autoMode||a.isBlocking())return;let A=y.getActive();if(!A||A.team!=="hero")return;let _=T.pickTile(y,E.clientX,E.clientY);if(_){if(x.mode==="move"&&_.x===A.x&&_.y===A.y&&(!_.layerId||!A.layerId||_.layerId===A.layerId)){Ga();return}if(x.mode==="move")y.getReachableForActive().some(Me=>ja(Me,_))&&(x.pendingTargetTile=null,X(y.moveActive(_)),K.update(y,x));else if(x.mode==="skill"&&x.selectedSkillId){let Y=y.getActiveSkill(x.selectedSkillId),rt=y.getSkillTilesForActive(x.selectedSkillId).some(ze=>ja(ze,_));if(Y?.isUltimate){if(!rt){K.toast("Escolha um tile dentro do alcance da Arte Suprema.",1700);return}x.pendingTargetTile&&ja(x.pendingTargetTile,_)?xe():(e.click(),x.pendingTargetTile=_,K.update(y,x));return}rt&&(x.pendingTargetTile=null,pe(A.id,x.selectedSkillId,_))}}}),gs(o,{press:()=>e.unlock(),tap:E=>{if(a.isBlocking())return;let A=T.pickTile(y,E.x,E.y);if(j==="preview"&&Ke.isVisible()){x.hoverTile=A,I=A?`${A.x},${A.y},${A.layerId??""}`:"",Ke.handleCanvasClick(A),K.updateTargetHUD(y,x,!0);return}if(j!=="battle"||!x.started||y.state.ended||x.busy||x.autoMode)return;let _=y.getActive();if(!(!_||_.team!=="hero")){if(!A){Ue();return}if(x.mode==="move"&&A.x===_.x&&A.y===_.y&&(!A.layerId||!_.layerId||A.layerId===_.layerId)){x.pendingTargetTile=null,Ga();return}if(x.mode==="move"){y.getReachableForActive().some(Me=>ja(Me,A))?x.pendingTargetTile&&ja(x.pendingTargetTile,A)?Ze():(e.click(),ot(6),x.pendingTargetTile=A,x.hoverTile=A,I=`${A.x},${A.y},${A.layerId??""}`,K.update(y,x)):(x.pendingTargetTile=null,x.hoverTile=A,I=`${A.x},${A.y},${A.layerId??""}`,K.update(y,x));return}if(x.mode==="skill"&&x.selectedSkillId){let Y=y.getActiveSkill(x.selectedSkillId);if(!y.getSkillTilesForActive(x.selectedSkillId).some(ze=>ja(ze,A))){x.pendingTargetTile=null,x.hoverTile=A,K.update(y,x),K.toast(Y?.isUltimate?"Escolha um tile dentro do alcance da Arte Suprema.":"Alvo fora do alcance.",1500);return}x.pendingTargetTile&&ja(x.pendingTargetTile,A)?Ze():(e.click(),ot(6),x.pendingTargetTile=A,x.hoverTile=A,I=`${A.x},${A.y},${A.layerId??""}`,K.update(y,x))}}},longPress:E=>{if(a.isBlocking())return;let A=T.pickTile(y,E.x,E.y);if(!A)return;if(j==="preview"&&Ke.isVisible()){Ke.handleCanvasRightClick(A)&&ot(14);return}if(j!=="battle"||!x.started)return;ot(12),x.hoverTile=A,I=`${A.x},${A.y},${A.layerId??""}`,K.updateTargetHUD(y,x),K.updateTileInfo(y,x);let _=y.getUnitAt(A.x,A.y,A.layerId);if(_&&_.alive){let Y=[];_.statuses.shield>0&&Y.push(`Esc ${_.statuses.shield}`),_.statuses.burn>0&&Y.push(`Queima ${_.statuses.burn}t`),_.statuses.vulnerable>0&&Y.push(`Vuln ${_.statuses.vulnerable}t`),_.flying&&Y.push("Voador"),K.toast(`${_.name} (Nvl ${_.lvl}) \u2022 ${_.hp}/${_.maxHp} HP \u2022 PA ${_.pa} \u2022 PM ${_.pm}${Y.length?" \u2022 "+Y.join(" "):""}`,2800)}else{let Y=y.getElev(A.x,A.y,A.layerId);K.toast(Y>=0?`Casa (${A.x}, ${A.y}) \u2022 Elev ${Y}`:"Abismo (Ring-Out!)",1800)}},dragMove:(E,A,_)=>{j!=="battle"&&j!=="preview"||(T.cam.panX+=A,T.cam.panY+=_,Oe())},pinch:E=>{if(j!=="battle"&&j!=="preview")return;let A=Math.max(ua,Math.min(ht,T.cam.zoom*E.dScale));Fn(T.cam,A,E.cx,E.cy,T.width,T.height),T.cam.panX+=E.dx,T.cam.panY+=E.dy,Oe()}},{pointerTypes:["touch","pen"]}),o.addEventListener("contextmenu",E=>{if(j==="preview"&&Ke.isVisible()){E.preventDefault(),e.unlock();let A=T.pickTile(y,E.clientX,E.clientY);Ke.handleCanvasRightClick(A)}}),o.addEventListener("dragover",E=>{j!=="preview"||!Ke.isVisible()||(E.preventDefault(),E.dataTransfer&&(E.dataTransfer.dropEffect="move"),x.hoverTile=T.pickTile(y,E.clientX,E.clientY))}),o.addEventListener("dragleave",()=>{j==="preview"&&(x.hoverTile=null,I="")}),o.addEventListener("drop",E=>{if(j!=="preview"||!Ke.isVisible())return;E.preventDefault(),e.unlock();let A=E.dataTransfer?.getData("text/plain")||void 0,_=T.pickTile(y,E.clientX,E.clientY);x.hoverTile=_,Ke.handleCanvasDrop(_,A)}),o.addEventListener("wheel",E=>{E.preventDefault();let A=Math.max(ua,Math.min(ht,T.cam.zoom-E.deltaY*9e-4));Fn(T.cam,A,E.clientX,E.clientY,T.width,T.height),Oe()},{passive:!1}),window.addEventListener("keydown",E=>{if(!(E.defaultPrevented||a.isBlocking())){if(j==="preview"&&Ke.isVisible()){if(E.key==="h"||E.key==="H"||E.key==="?")a.toggleHelpModal();else if(E.key==="r"||E.key==="R"){let A=!!y.state.stage.paintedBackdrop;T.cam.panX=T.getDefaultPanX(A),T.cam.panY=T.getDefaultPanY(A),T.cam.zoom=1,K.toast("C\xE2mera centralizada.",1100)}else E.key==="q"||E.key==="Q"?y.state.stage.paintedBackdrop?K.toast("\xC2ngulo fixo no cen\xE1rio ilustrado.",1500):(e.rotate(),T.cam.rotation=((T.cam.rotation-1)%4+4)%4):(E.key==="e"||E.key==="E")&&(y.state.stage.paintedBackdrop?K.toast("\xC2ngulo fixo no cen\xE1rio ilustrado.",1500):(e.rotate(),T.cam.rotation=(T.cam.rotation+1)%4));return}if(!(j!=="battle"||!x.started)){if(E.key==="h"||E.key==="H"||E.key==="?"){a.toggleHelpModal();return}if(E.key==="u"||E.key==="U"){xt();return}if(E.key==="r"||E.key==="R"){let A=!!y.state.stage.paintedBackdrop;T.cam.panX=T.getDefaultPanX(A),T.cam.panY=T.getDefaultPanY(A),T.cam.zoom=1,K.toast("C\xE2mera centralizada.",1100);return}if(E.key==="q"||E.key==="Q")y.state.stage.paintedBackdrop?K.toast("\xC2ngulo fixo no cen\xE1rio ilustrado.",1500):(e.rotate(),T.cam.rotation=((T.cam.rotation-1)%4+4)%4);else if(E.key==="e"||E.key==="E")y.state.stage.paintedBackdrop?K.toast("\xC2ngulo fixo no cen\xE1rio ilustrado.",1500):(e.rotate(),T.cam.rotation=(T.cam.rotation+1)%4);else if(E.key==="a"||E.key==="A")Ga();else if(["1","2","3","4","5"].includes(E.key)&&!x.busy&&!x.autoMode){let A=y.getActive(),_=Number(E.key)-1;A&&A.team==="hero"&&A.skills[_]&&(x.showSkills=!0,ce(A.skills[_]))}else if(E.key==="Escape"&&(x.mode==="skill"||x.showSkills))x.mode="move",x.selectedSkillId=null,x.pendingTargetTile=null,x.showSkills=!1,K.update(y,x);else if((E.key==="z"||E.key==="Z")&&!x.busy&&!x.autoMode&&y.canUndoMove())X(y.undoMove()),K.toast("Movimento desfeito!"),K.update(y,x);else if(E.key==="Enter"&&!x.busy&&!x.autoMode&&!y.state.ended){let A=x.mode==="skill"&&x.selectedSkillId&&x.pendingTargetTile?y.getActiveSkill(x.selectedSkillId)?.isUltimate:!1;E.preventDefault(),A?xe():O(y.endTurn())}else if(E.key===" "&&!x.busy&&!x.autoMode&&!y.state.ended){if(x.mode==="skill"&&x.selectedSkillId?y.getActiveSkill(x.selectedSkillId)?.isUltimate:!1)return;E.preventDefault(),O(y.endTurn())}}}}),window.addEventListener("resize",()=>T.resize()),window.addEventListener("juno:viewport",()=>T.resize()),Ll(()=>T.resize());let ft=document.hidden;document.addEventListener("visibilitychange",()=>{ft=document.hidden,ft||(B=performance.now(),requestAnimationFrame(yn))});function yn(E){if(ft)return;let A=Math.min(.05,Math.max(0,(E-B)/1e3));if(B=E,j==="battle"||j==="preview"){let _=j==="preview"&&Ke.isVisible(),Y={started:x.started,busy:x.busy,autoMode:x.autoMode,mode:x.mode,selectedSkillId:x.selectedSkillId,hoverTile:x.hoverTile,deployMode:_,deployTiles:_?Ke.getDeployTiles():void 0,selectedDeployHeroId:_?Ke.getSelectedHeroId():null,pendingTargetTile:x.started?x.pendingTargetTile:null};T.render(y,Y,A,E/1e3)}requestAnimationFrame(yn)}requestAnimationFrame(yn)}window.addEventListener("DOMContentLoaded",()=>{bp()});})();
