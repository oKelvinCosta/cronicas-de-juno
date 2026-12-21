"use strict";(()=>{var kl=Object.defineProperty;var wl=(r,e,t)=>e in r?kl(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var T=(r,e,t)=>wl(r,typeof e!="symbol"?e+"":e,t);var zn={h1:{estocada:1,impacto:1,bastiao:0,baluarte_juno:0},h2:{flecha_alta:1,tiro_repulsor:1,salto_acrobatico:0,olho_altitude:0},h3:{onda_solar:1,luz_curativa:1,bencao_celeste:0,aura_celestial:0},h4:{golpe_sombra:1,lanca_adaga:1,passo_fantasma:0,instinto_ladino:0},h5:{seta_ignea:1,rajada_arcana:1,escudo_runico:0,manto_arcano:0}},be={estocada:{id:"estocada",name:"Estocada Real",icon:"\u2694",kind:"damage",element:"physical",statType:"atk",color:"#bae6fd",desc:"Corte preciso de a\xE7o com baixo custo de PA.",levels:[{pa:1,minRange:1,maxRange:1,dmg:28,summary:"28 dano \u2022 1 PA"},{pa:1,minRange:1,maxRange:1,dmg:36,summary:"36 dano \u2022 1 PA"},{pa:1,minRange:1,maxRange:1,dmg:45,appliesVulnerable:1,summary:"45 dano + Vulner\xE1vel (1t)"}]},impacto:{id:"impacto",name:"Impacto de Escudo",icon:"\u{1F6E1}",kind:"damage",element:"physical",statType:"atk",color:"#fb923c",desc:"Empurra o inimigo e quebra sua guarda. Ideal na beira do abismo!",levels:[{pa:2,minRange:1,maxRange:1,dmg:24,kb:1,appliesVulnerable:2,summary:"24 dano \u2022 KB 1 + Vuln (2t)"},{pa:2,minRange:1,maxRange:1,dmg:32,kb:1,appliesVulnerable:2,summary:"32 dano \u2022 KB 1 + Vuln (2t)"},{pa:2,minRange:1,maxRange:1,dmg:38,kb:2,appliesVulnerable:2,summary:"38 dano \u2022 KB 2! + Vuln (2t)"}]},investida_solar:{id:"investida_solar",name:"Investida Solar",icon:"\u26A1",kind:"dash",element:"light",statType:"hybrid",requiresLine:!0,color:"#fde047",desc:"Avan\xE7a em linha reta, golpeia (Luz vs Voador) e empurra o alvo.",levels:[{pa:2,minRange:2,maxRange:3,dmg:26,kb:1,bonusVsFlying:.25,summary:"26 Luz \u2022 Alc 2\u20133 \u2022 KB 1"},{pa:2,minRange:2,maxRange:4,dmg:34,kb:1,bonusVsFlying:.25,summary:"34 Luz \u2022 Alc 2\u20134 \u2022 KB 1"},{pa:2,minRange:2,maxRange:4,dmg:44,kb:1,bonusVsFlying:.35,appliesVulnerable:2,summary:"44 Luz (+35% Voador) + Vuln"}]},bastiao:{id:"bastiao",name:"Basti\xE3o Sagrado",icon:"\u26E8",kind:"buff",element:"light",selfCastOnly:!0,color:"#7dd3fc",desc:"Ergue uma barreira luminosa ao redor do Cavaleiro.",levels:[{pa:1,minRange:0,maxRange:0,shield:28,summary:"+28 Escudo (pr\xF3prio)"},{pa:1,minRange:0,maxRange:0,shield:40,grantPm:1,summary:"+40 Escudo e +1 PM"},{pa:1,minRange:0,maxRange:0,shield:48,grantPm:1,aoe:"cross",summary:"+48 Escudo em cruz (aliados!)"}]},baluarte_juno:{id:"baluarte_juno",name:"Baluarte de Juno",icon:"\u25C8",kind:"passive",element:"light",isPassive:!0,color:"#93c5fd",desc:"Passiva: endurece a armadura e refor\xE7a o impacto contra obst\xE1culos.",levels:[{pa:0,minRange:0,maxRange:0,dmgReductionPct:12,turnStartShield:8,summary:"-12% dano \u2022 +8 Esc/turno"},{pa:0,minRange:0,maxRange:0,dmgReductionPct:20,turnStartShield:14,summary:"-20% dano \u2022 +14 Esc/turno"},{pa:0,minRange:0,maxRange:0,dmgReductionPct:28,turnStartShield:20,collisionBonusPct:35,summary:"-28% \u2022 +20 Esc \u2022 +35% Colis\xE3o"}]},flecha_alta:{id:"flecha_alta",name:"Flecha Celeste",icon:"\u{1F3F9}",kind:"damage",element:"wind",statType:"rangedAtk",arcShot:!0,color:"#86efac",desc:"Disparo longo em arco. Ganha alcance b\xF4nus em altitude elevada.",levels:[{pa:2,minRange:2,maxRange:4,dmg:30,summary:"30 dano \u2022 Alc 2\u20134"},{pa:2,minRange:2,maxRange:5,dmg:38,summary:"38 dano \u2022 Alc 2\u20135"},{pa:2,minRange:2,maxRange:5,dmg:48,appliesVulnerable:1,summary:"48 dano \u2022 Alc 2\u20135 + Vuln"}]},tiro_repulsor:{id:"tiro_repulsor",name:"Tiro Repulsor",icon:"\u{1F4A5}",kind:"damage",element:"wind",statType:"rangedAtk",requiresLoS:!0,color:"#fdba74",desc:"Flecha de impacto (1 PA) que empurra inimigos para longe.",levels:[{pa:1,minRange:1,maxRange:3,dmg:18,kb:1,summary:"18 dano \u2022 Alc 1\u20133 \u2022 KB 1"},{pa:1,minRange:1,maxRange:4,dmg:25,kb:1,summary:"25 dano \u2022 Alc 1\u20134 \u2022 KB 1"},{pa:1,minRange:1,maxRange:4,dmg:30,kb:2,summary:"30 dano \u2022 Alc 1\u20134 \u2022 KB 2!"}]},chuva_flechas:{id:"chuva_flechas",name:"Chuva de Flechas",icon:"\u2604",kind:"damage",element:"wind",statType:"rangedAtk",arcShot:!0,color:"#6ee7b7",desc:"Saraivada em cruz \u2014 excelente para detonar barris explosivos.",levels:[{pa:2,minRange:2,maxRange:4,dmg:22,aoe:"cross",summary:"22 AoE cruz \u2022 Alc 2\u20134"},{pa:2,minRange:2,maxRange:5,dmg:29,aoe:"cross",summary:"29 AoE cruz \u2022 Alc 2\u20135"},{pa:2,minRange:2,maxRange:5,dmg:36,aoe:"cross",appliesVulnerable:2,summary:"36 AoE cruz + Vuln (2t)"}]},salto_acrobatico:{id:"salto_acrobatico",name:"Salto Acrob\xE1tico",icon:"\u21B7",kind:"leap",element:"wind",color:"#a7f3d0",desc:"Salta por cima do terreno (\u0394\u22642) para escapar ou ganhar altitude.",levels:[{pa:1,minRange:1,maxRange:2,summary:"Salta at\xE9 2 tiles (1 PA)"},{pa:1,minRange:1,maxRange:3,summary:"Salta at\xE9 3 tiles (1 PA)"},{pa:1,minRange:1,maxRange:3,shield:14,grantPm:1,summary:"Salta 3 + 14 Esc + 1 PM"}]},olho_altitude:{id:"olho_altitude",name:"Olho da Altitude",icon:"\u25CE",kind:"passive",element:"wind",isPassive:!0,color:"#86efac",desc:"Passiva: multiplica o dom\xEDnio do Arqueiro em plat\xF4s altos.",levels:[{pa:0,minRange:0,maxRange:0,extraElevPct:12,summary:"+12% dano de terreno alto"},{pa:0,minRange:0,maxRange:0,extraElevPct:22,extraBackstabPct:12,summary:"+22% alto \u2022 +12% costas"},{pa:0,minRange:0,maxRange:0,extraElevPct:30,extraBackstabPct:18,extraRangeHigh:1,summary:"+30% alto \u2022 +1 Alc arco"}]},onda_solar:{id:"onda_solar",name:"Onda Solar",icon:"\u2600",kind:"damage",element:"light",statType:"matk",requiresLoS:!0,color:"#fde047",desc:"Feixe de Luz (+25% vs Voadores) que arremessa o inimigo.",levels:[{pa:2,minRange:1,maxRange:3,dmg:26,kb:1,bonusVsFlying:.25,summary:"26 Luz \u2022 Alc 1\u20133 \u2022 KB 1"},{pa:2,minRange:1,maxRange:4,dmg:34,kb:1,bonusVsFlying:.25,summary:"34 Luz \u2022 Alc 1\u20134 \u2022 KB 1"},{pa:2,minRange:1,maxRange:4,dmg:42,kb:2,bonusVsFlying:.35,summary:"42 Luz (+35%) \u2022 KB 2!"}]},luz_curativa:{id:"luz_curativa",name:"Luz Curativa",icon:"\u271A",kind:"heal",element:"light",statType:"matk",color:"#6ee7b7",desc:"Restaura HP de um aliado ou de si mesma.",levels:[{pa:1,minRange:0,maxRange:3,heal:34,summary:"+34 HP \u2022 Alc 0\u20133"},{pa:1,minRange:0,maxRange:4,heal:46,summary:"+46 HP \u2022 Alc 0\u20134"},{pa:1,minRange:0,maxRange:4,heal:58,shield:12,cleanseBurn:!0,summary:"+58 HP + Purificar + 12 Esc"}]},julgamento_juno:{id:"julgamento_juno",name:"Julgamento de Juno",icon:"\u2727",kind:"damage",element:"light",statType:"matk",arcShot:!0,color:"#fef08a",desc:"Luz sagrada em cruz que fragiliza os inimigos atingidos.",levels:[{pa:2,minRange:2,maxRange:4,dmg:22,aoe:"cross",appliesVulnerable:2,bonusVsFlying:.25,summary:"22 AoE Luz + Vuln (2t)"},{pa:2,minRange:2,maxRange:4,dmg:30,aoe:"cross",appliesVulnerable:2,bonusVsFlying:.25,summary:"30 AoE Luz + Vuln (2t)"},{pa:2,minRange:2,maxRange:5,dmg:38,aoe:"cross",appliesVulnerable:2,appliesBurn:2,bonusVsFlying:.3,summary:"38 AoE + Vuln + Queimar"}]},bencao_celeste:{id:"bencao_celeste",name:"B\xEAn\xE7\xE3o Celeste",icon:"\u2726",kind:"buff",element:"light",color:"#bae6fd",desc:"Concede escudo sagrado e mobilidade extra a um aliado.",levels:[{pa:1,minRange:0,maxRange:3,shield:20,grantPm:1,summary:"+20 Esc + 1 PM \u2022 Alc 0\u20133"},{pa:1,minRange:0,maxRange:4,shield:30,grantPm:1,summary:"+30 Esc + 1 PM \u2022 Alc 0\u20134"},{pa:1,minRange:0,maxRange:4,shield:38,grantPm:2,summary:"+38 Esc + 2 PM! \u2022 Alc 0\u20134"}]},aura_celestial:{id:"aura_celestial",name:"Aura Celestial",icon:"\u2740",kind:"passive",element:"light",isPassive:!0,color:"#fde68a",desc:"Passiva: irradia cura aos aliados at\xE9 2 tiles no in\xEDcio do turno dela.",levels:[{pa:0,minRange:0,maxRange:0,auraHeal:8,summary:"Cura +8 HP aliados (2 tiles)"},{pa:0,minRange:0,maxRange:0,auraHeal:12,auraShield:8,summary:"+12 HP e +8 Esc aliados"},{pa:0,minRange:0,maxRange:0,auraHeal:16,auraShield:12,auraVsFlyingPct:18,summary:"+16 HP/+12 Esc \u2022 +18% vs Voador"}]},garras:{id:"garras",name:"Garras Rasantes",icon:"\u{1FAB6}",kind:"damage",element:"physical",statType:"atk",color:"#fda4af",desc:"Ataque veloz de garras afiadas.",levels:[{pa:1,minRange:1,maxRange:1,dmg:20,summary:"20 dano \u2022 1 PA"},{pa:1,minRange:1,maxRange:1,dmg:24,summary:"24 dano \u2022 1 PA"},{pa:1,minRange:1,maxRange:1,dmg:28,summary:"28 dano \u2022 1 PA"}]},rajada_vento:{id:"rajada_vento",name:"Rajada de Vento",icon:"\u{1F300}",kind:"damage",element:"wind",statType:"matk",color:"#d8b4fe",desc:"Bater de asas que empurra o alvo 1 tile.",levels:[{pa:1,minRange:1,maxRange:2,dmg:14,kb:1,summary:"14 dano \u2022 KB 1"},{pa:1,minRange:1,maxRange:2,dmg:18,kb:1,summary:"18 dano \u2022 KB 1"},{pa:1,minRange:1,maxRange:2,dmg:22,kb:1,summary:"22 dano \u2022 KB 1"}]},raio_borrasca:{id:"raio_borrasca",name:"Raio da Borrasca",icon:"\u26A1",kind:"damage",element:"storm",statType:"matk",arcShot:!0,color:"#93c5fd",desc:"Descarga tempestuosa com empurr\xE3o.",levels:[{pa:2,minRange:1,maxRange:3,dmg:22,kb:1,summary:"22 Raio \u2022 KB 1"},{pa:2,minRange:1,maxRange:3,dmg:26,kb:1,summary:"26 Raio \u2022 KB 1"},{pa:2,minRange:1,maxRange:3,dmg:30,kb:1,summary:"30 Raio \u2022 KB 1"}]},rajada_real:{id:"rajada_real",name:"Rajada de Juno",icon:"\u{1F32A}",kind:"damage",element:"wind",statType:"matk",color:"#f472b6",desc:"Vendaval real da Harpia Rainha que arremessa alvos pr\xF3ximos!",levels:[{pa:2,minRange:1,maxRange:2,dmg:19,kb:1,aoe:"cross",summary:"19 AoE cruz \u2022 KB 1"},{pa:2,minRange:1,maxRange:2,dmg:24,kb:1,aoe:"cross",summary:"24 AoE cruz \u2022 KB 1"},{pa:2,minRange:1,maxRange:2,dmg:28,kb:1,aoe:"cross",summary:"28 AoE cruz \u2022 KB 1"}]},egide_aurora:{id:"egide_aurora",name:"\xC9gide da Aurora",icon:"\u2600",kind:"damage",element:"light",statType:"hybrid",isUltimate:!0,selfCastOnly:!0,color:"#fde047",desc:"Arte Suprema: Explos\xE3o solar em grande cruz que repele inimigos e protege aliados!",levels:[{pa:0,minRange:0,maxRange:0,dmg:38,kb:1,aoe:"cross2",shield:28,bonusVsFlying:.35,summary:"38 Luz AoE++ \u2022 KB 1 \u2022 +28 Esc aliados"},{pa:0,minRange:0,maxRange:0,dmg:46,kb:2,aoe:"cross2",shield:36,bonusVsFlying:.35,summary:"46 Luz AoE++ \u2022 KB 2 \u2022 +36 Esc aliados"},{pa:0,minRange:0,maxRange:0,dmg:56,kb:2,aoe:"cross2",shield:45,bonusVsFlying:.4,summary:"56 Luz AoE++ \u2022 KB 2 \u2022 +45 Esc aliados"}]},tempestade_plumas:{id:"tempestade_plumas",name:"Tempestade de Plumas",icon:"\u2726",kind:"damage",element:"wind",statType:"rangedAtk",isUltimate:!0,arcShot:!0,color:"#6ee7b7",desc:"Arte Suprema: Saraivada celeste perfurante de longo alcance com repuls\xE3o dupla!",levels:[{pa:0,minRange:1,maxRange:6,dmg:52,kb:2,aoe:"cross",appliesVulnerable:2,summary:"52 AoE \u2022 Alc 1\u20136 \u2022 KB 2! + Vuln"},{pa:0,minRange:1,maxRange:6,dmg:62,kb:2,aoe:"cross",appliesVulnerable:2,summary:"62 AoE \u2022 Alc 1\u20136 \u2022 KB 2! + Vuln"},{pa:0,minRange:1,maxRange:7,dmg:74,kb:2,aoe:"cross",appliesVulnerable:2,summary:"74 AoE \u2022 Alc 1\u20137 \u2022 KB 2! + Vuln"}]},halito_sol:{id:"halito_sol",name:"H\xE1lito do Sol",icon:"\u2727",kind:"heal",element:"light",statType:"matk",isUltimate:!0,selfCastOnly:!0,color:"#fef08a",desc:"Arte Suprema: Restaura todos os aliados, purifica queimaduras e repele inimigos pr\xF3ximos!",levels:[{pa:0,minRange:0,maxRange:0,heal:50,shield:22,kb:1,aoe:"global",cleanseBurn:!0,summary:"+50 HP + 22 Esc Global + Purifica + KB"},{pa:0,minRange:0,maxRange:0,heal:64,shield:30,kb:1,aoe:"global",cleanseBurn:!0,summary:"+64 HP + 30 Esc Global + Purifica + KB"},{pa:0,minRange:0,maxRange:0,heal:80,shield:40,kb:2,aoe:"global",cleanseBurn:!0,summary:"+80 HP + 40 Esc Global + KB 2"}]},lanca_celeste:{id:"lanca_celeste",name:"Lan\xE7a Celeste",icon:"\u{1F531}",kind:"damage",element:"light",statType:"hybrid",requiresLine:!0,color:"#7dd3fc",desc:"Estocada de longo alcance em linha reta que perfura e empurra o alvo.",levels:[{pa:2,minRange:1,maxRange:2,dmg:32,kb:1,bonusVsFlying:.2,summary:"32 Luz \u2022 Alc 1\u20132 \u2022 KB 1"},{pa:2,minRange:1,maxRange:2,dmg:40,kb:1,bonusVsFlying:.25,summary:"40 Luz \u2022 Alc 1\u20132 \u2022 KB 1"},{pa:2,minRange:1,maxRange:3,dmg:48,kb:2,bonusVsFlying:.3,summary:"48 Luz \u2022 Alc 1\u20133 \u2022 KB 2!"}]},escudo_juizo:{id:"escudo_juizo",name:"Escudo do Ju\xEDzo",icon:"\u26E8",kind:"damage",element:"light",statType:"hybrid",color:"#fbbf24",desc:"Golpe esmagador de escudo-torre que empurra e aplica Vulner\xE1vel.",levels:[{pa:2,minRange:1,maxRange:1,dmg:28,kb:1,appliesVulnerable:2,shield:14,summary:"28 Luz \u2022 KB 1 + Vuln + 14 Esc"},{pa:2,minRange:1,maxRange:1,dmg:36,kb:1,appliesVulnerable:2,shield:20,summary:"36 Luz \u2022 KB 1 + Vuln + 20 Esc"},{pa:2,minRange:1,maxRange:1,dmg:44,kb:2,appliesVulnerable:2,shield:28,summary:"44 Luz \u2022 KB 2! + 28 Esc"}]},consagracao:{id:"consagracao",name:"Consagra\xE7\xE3o Solar",icon:"\u271D",kind:"damage",element:"light",statType:"matk",color:"#fef08a",desc:"Ondas sagradas em cruz que punem inimigos voadores.",levels:[{pa:2,minRange:1,maxRange:2,dmg:24,aoe:"cross",bonusVsFlying:.3,summary:"24 AoE Luz (+30% Voador)"},{pa:2,minRange:1,maxRange:3,dmg:32,aoe:"cross",bonusVsFlying:.3,appliesVulnerable:1,summary:"32 AoE Luz + Vuln (1t)"},{pa:2,minRange:1,maxRange:3,dmg:40,aoe:"cross",bonusVsFlying:.35,appliesVulnerable:2,summary:"40 AoE Luz + Vuln (2t)"}]},protecao_real:{id:"protecao_real",name:"Prote\xE7\xE3o Real",icon:"\u269C",kind:"buff",element:"light",selfCastOnly:!0,color:"#fde68a",desc:"Ergue uma muralha sagrada em cruz, dando Escudo e purificando queimaduras.",levels:[{pa:1,minRange:0,maxRange:0,shield:30,aoe:"cross",cleanseBurn:!0,summary:"+30 Esc em cruz + Purifica"},{pa:1,minRange:0,maxRange:0,shield:42,aoe:"cross",cleanseBurn:!0,summary:"+42 Esc em cruz + Purifica"},{pa:1,minRange:0,maxRange:0,shield:52,aoe:"cross",cleanseBurn:!0,grantPm:1,summary:"+52 Esc em cruz + 1 PM"}]},egide_divina:{id:"egide_divina",name:"\xC9gide Divina",icon:"\u25C8",kind:"passive",element:"light",isPassive:!0,color:"#fbbf24",desc:"Passiva do Templ\xE1rio: barreira sagrada cont\xEDnua e redu\xE7\xE3o de dano elevada.",levels:[{pa:0,minRange:0,maxRange:0,dmgReductionPct:18,turnStartShield:14,summary:"-18% dano \u2022 +14 Esc/turno"},{pa:0,minRange:0,maxRange:0,dmgReductionPct:24,turnStartShield:20,summary:"-24% dano \u2022 +20 Esc/turno"},{pa:0,minRange:0,maxRange:0,dmgReductionPct:30,turnStartShield:26,collisionBonusPct:40,summary:"-30% \u2022 +26 Esc \u2022 +40% Colis\xE3o"}]},juizo_egide:{id:"juizo_egide",name:"Ju\xEDzo da \xC9gide",icon:"\u26E8",kind:"damage",element:"light",statType:"hybrid",isUltimate:!0,selfCastOnly:!0,color:"#f59e0b",desc:"Arte Suprema do Templ\xE1rio: explos\xE3o sagrada em grande cruz + escudo aos aliados!",levels:[{pa:0,minRange:0,maxRange:0,dmg:42,kb:1,aoe:"cross2",shield:45,bonusVsFlying:.35,summary:"42 Luz AoE++ \u2022 KB 1 \u2022 +45 Esc aliados"},{pa:0,minRange:0,maxRange:0,dmg:52,kb:2,aoe:"cross2",shield:55,bonusVsFlying:.4,summary:"52 Luz AoE++ \u2022 KB 2 \u2022 +55 Esc aliados"},{pa:0,minRange:0,maxRange:0,dmg:64,kb:2,aoe:"cross2",shield:65,bonusVsFlying:.45,summary:"64 Luz AoE++ \u2022 KB 2 \u2022 +65 Esc aliados"}]},forma_lobo:{id:"forma_lobo",name:"Forma de Lobo",icon:"\u{1F43A}",kind:"transform",element:"wind",selfCastOnly:!0,color:"#34d399",desc:"Transforma-se em Lobo Espiritual (+2 PM, salto \xE1gil e golpes vorazes)!",levels:[{pa:1,minRange:0,maxRange:0,transformsTo:"wolf",grantPm:2,summary:"Vira Lobo \u2022 +2 PM + Mordida/Bote"},{pa:1,minRange:0,maxRange:0,transformsTo:"wolf",grantPm:2,shield:12,summary:"Vira Lobo \u2022 +2 PM + 12 Esc"},{pa:0,minRange:0,maxRange:0,transformsTo:"wolf",grantPm:3,shield:18,summary:"0 PA! Vira Lobo \u2022 +3 PM + 18 Esc"}]},forma_urso:{id:"forma_urso",name:"Forma de Urso",icon:"\u{1F43B}",kind:"transform",element:"physical",selfCastOnly:!0,color:"#d97706",desc:"Transforma-se em Urso Guardi\xE3o (+35 Escudo e Patada KB 2 devastadora)!",levels:[{pa:1,minRange:0,maxRange:0,transformsTo:"bear",shield:35,summary:"Vira Urso \u2022 +35 Esc + Patada KB 2"},{pa:1,minRange:0,maxRange:0,transformsTo:"bear",shield:48,summary:"Vira Urso \u2022 +48 Esc + Patada KB 2"},{pa:0,minRange:0,maxRange:0,transformsTo:"bear",shield:60,summary:"0 PA! Vira Urso \u2022 +60 Esc + Patada"}]},forma_humana:{id:"forma_humana",name:"Forma Humana",icon:"\u{1F33F}",kind:"transform",element:"light",selfCastOnly:!0,color:"#a7f3d0",desc:"Retorna \xE0 forma original restaurando HP e liberando magias da natureza.",levels:[{pa:0,minRange:0,maxRange:0,transformsTo:"human",heal:18,summary:"0 PA \u2022 Volta + Cura +18 HP"},{pa:0,minRange:0,maxRange:0,transformsTo:"human",heal:28,summary:"0 PA \u2022 Volta + Cura +28 HP"},{pa:0,minRange:0,maxRange:0,transformsTo:"human",heal:38,cleanseBurn:!0,summary:"0 PA \u2022 Volta +38 HP + Purifica"}]},mordida_voraz:{id:"mordida_voraz",name:"Mordida Voraz",icon:"\u{1F9B7}",kind:"damage",element:"physical",statType:"adaptive",color:"#6ee7b7",desc:"Forma de Lobo: ataque r\xE1pido e feroz que rasga a defesa do alvo.",levels:[{pa:1,minRange:1,maxRange:1,dmg:30,appliesVulnerable:1,summary:"30 dano \u2022 1 PA + Vuln (1t)"},{pa:1,minRange:1,maxRange:1,dmg:38,appliesVulnerable:2,summary:"38 dano \u2022 1 PA + Vuln (2t)"},{pa:1,minRange:1,maxRange:1,dmg:46,kb:1,appliesVulnerable:2,summary:"46 dano \u2022 KB 1 + Vuln"}]},bote_lobo:{id:"bote_lobo",name:"Bote do Lobo",icon:"\u{1F43E}",kind:"dash",element:"wind",statType:"adaptive",requiresLine:!0,color:"#34d399",desc:"Forma de Lobo: avan\xE7a em linha reta como um raio e arremessa a presa!",levels:[{pa:2,minRange:2,maxRange:4,dmg:34,kb:1,summary:"34 dano \u2022 Dash 2\u20134 \u2022 KB 1"},{pa:2,minRange:2,maxRange:4,dmg:42,kb:2,summary:"42 dano \u2022 Dash 2\u20134 \u2022 KB 2!"},{pa:2,minRange:2,maxRange:5,dmg:50,kb:2,appliesVulnerable:2,summary:"50 dano \u2022 Dash 2\u20135 \u2022 KB 2!"}]},patada_sismica:{id:"patada_sismica",name:"Patada S\xEDsmica",icon:"\u{1F43E}",kind:"damage",element:"physical",statType:"adaptive",color:"#f59e0b",desc:"Forma de Urso: golpe brutal com impacto duplo \u2014 ideal para Ring-Outs!",levels:[{pa:2,minRange:1,maxRange:1,dmg:34,kb:2,appliesVulnerable:2,summary:"34 dano \u2022 KB 2! + Vuln (2t)"},{pa:2,minRange:1,maxRange:1,dmg:44,kb:2,appliesVulnerable:2,summary:"44 dano \u2022 KB 2! + Vuln (2t)"},{pa:2,minRange:1,maxRange:2,dmg:52,kb:2,aoe:"cross",summary:"52 AoE cruz \u2022 KB 2!"}]},rugido_protetor:{id:"rugido_protetor",name:"Rugido Protetor",icon:"\u{1F50A}",kind:"buff",element:"physical",selfCastOnly:!0,color:"#fbbf24",desc:"Forma de Urso: ruge em cruz protegendo aliados e fortalecendo a pele.",levels:[{pa:1,minRange:0,maxRange:0,shield:32,aoe:"cross",summary:"+32 Esc em cruz (aliados)"},{pa:1,minRange:0,maxRange:0,shield:44,aoe:"cross",grantPm:1,summary:"+44 Esc + 1 PM em cruz"},{pa:1,minRange:0,maxRange:0,shield:56,aoe:"cross2",grantPm:1,summary:"+56 Esc AoE++ + 1 PM"}]},espinhos_juno:{id:"espinhos_juno",name:"Espinhos da Aurora",icon:"\u{1F335}",kind:"damage",element:"wind",statType:"matk",arcShot:!0,color:"#86efac",desc:"Forma Humana: ra\xEDzes e espinhos em cruz que prendem e fragilizam inimigos.",levels:[{pa:2,minRange:2,maxRange:4,dmg:24,aoe:"cross",appliesVulnerable:2,summary:"24 AoE cruz + Vuln (2t)"},{pa:2,minRange:2,maxRange:5,dmg:32,aoe:"cross",appliesVulnerable:2,summary:"32 AoE cruz + Vuln (2t)"},{pa:2,minRange:2,maxRange:5,dmg:40,aoe:"cross",appliesVulnerable:2,kb:1,summary:"40 AoE + Vuln + KB 1!"}]},vigor_selvagem:{id:"vigor_selvagem",name:"Vigor Selvagem",icon:"\u{1F340}",kind:"heal",element:"light",statType:"matk",color:"#4ade80",desc:"Cura natural que purifica queimadura e revigora o aliado.",levels:[{pa:1,minRange:0,maxRange:3,heal:34,cleanseBurn:!0,summary:"+34 HP + Purifica \u2022 Alc 0\u20133"},{pa:1,minRange:0,maxRange:4,heal:46,cleanseBurn:!0,shield:12,summary:"+46 HP + Purifica + 12 Esc"},{pa:1,minRange:0,maxRange:4,heal:58,cleanseBurn:!0,grantPm:1,summary:"+58 HP + Purifica + 1 PM"}]},instinto_selvagem:{id:"instinto_selvagem",name:"Instinto Selvagem",icon:"\u25C8",kind:"passive",element:"wind",isPassive:!0,selfCastOnly:!0,color:"#34d399",desc:"Passiva do Druida: regenera HP todo turno e amplia o poder das formas animais.",levels:[{pa:0,minRange:0,maxRange:0,auraHeal:8,beastBonusDmgPct:15,summary:"+8 HP/t \u2022 +15% dano Bestial"},{pa:0,minRange:0,maxRange:0,auraHeal:12,beastBonusDmgPct:25,summary:"+12 HP/t \u2022 +25% dano Bestial"},{pa:0,minRange:0,maxRange:0,auraHeal:16,beastBonusDmgPct:35,turnStartShield:10,summary:"+16 HP/+10 Esc \u2022 +35% Bestial"}]},furia_fauna:{id:"furia_fauna",name:"F\xFAria da Fauna",icon:"\u{1F43A}",kind:"damage",element:"wind",statType:"matk",isUltimate:!0,selfCastOnly:!0,color:"#34d399",desc:"Arte Suprema do Druida: esp\xEDritos ancestrais em grande cruz com KB 2 e escudo!",levels:[{pa:0,minRange:0,maxRange:0,dmg:46,kb:2,aoe:"cross2",shield:35,grantPm:2,summary:"46 AoE++ \u2022 KB 2! \u2022 +35 Esc + 2 PM"},{pa:0,minRange:0,maxRange:0,dmg:56,kb:2,aoe:"cross2",shield:45,grantPm:2,summary:"56 AoE++ \u2022 KB 2! \u2022 +45 Esc + 2 PM"},{pa:0,minRange:0,maxRange:0,dmg:68,kb:2,aoe:"cross2",shield:55,grantPm:3,summary:"68 AoE++ \u2022 KB 2! \u2022 +55 Esc + 3 PM"}]},punho_vendaval:{id:"punho_vendaval",name:"Punho do Vendaval",icon:"\u270A",kind:"damage",element:"physical",statType:"adaptive",color:"#fb923c",desc:"Golpe marcial veloz (1 PA) que empurra o inimigo.",levels:[{pa:1,minRange:1,maxRange:1,dmg:26,kb:1,summary:"26 dano \u2022 1 PA \u2022 KB 1"},{pa:1,minRange:1,maxRange:1,dmg:34,kb:1,summary:"34 dano \u2022 1 PA \u2022 KB 1"},{pa:1,minRange:1,maxRange:1,dmg:42,kb:2,summary:"42 dano \u2022 1 PA \u2022 KB 2!"}]},palma_espiritual:{id:"palma_espiritual",name:"Palma Espiritual",icon:"\u{1F4A5}",kind:"damage",element:"light",statType:"hybrid",requiresLine:!0,color:"#fde047",desc:"Onda de ki sagrado em linha reta com b\xF4nus contra Voadores e empurr\xE3o duplo!",levels:[{pa:2,minRange:1,maxRange:2,dmg:32,kb:2,bonusVsFlying:.25,appliesVulnerable:2,summary:"32 Luz \u2022 KB 2! + Vuln"},{pa:2,minRange:1,maxRange:3,dmg:40,kb:2,bonusVsFlying:.3,appliesVulnerable:2,summary:"40 Luz \u2022 Alc 1\u20133 \u2022 KB 2!"},{pa:2,minRange:1,maxRange:3,dmg:50,kb:2,bonusVsFlying:.35,appliesVulnerable:2,summary:"50 Luz (+35%) \u2022 KB 2!"}]},passo_relampago:{id:"passo_relampago",name:"Passo Rel\xE2mpago",icon:"\u21B7",kind:"leap",element:"light",color:"#fef08a",desc:"Salta instantaneamente at\xE9 3 tiles para flanquear pelas costas!",levels:[{pa:1,minRange:1,maxRange:3,summary:"Salta at\xE9 3 tiles (1 PA)"},{pa:1,minRange:1,maxRange:3,grantPm:1,summary:"Salta 3 + 1 PM"},{pa:1,minRange:1,maxRange:4,shield:18,grantPm:1,summary:"Salta 4 + 18 Esc + 1 PM"}]},meditacao_solar:{id:"meditacao_solar",name:"Medita\xE7\xE3o Solar",icon:"\u{1F9D8}",kind:"buff",element:"light",selfCastOnly:!0,color:"#fde68a",desc:"Concentra o ki recuperando HP, Escudo e movimento extra.",levels:[{pa:1,minRange:0,maxRange:0,heal:22,shield:20,grantPm:1,summary:"+22 HP + 20 Esc + 1 PM"},{pa:1,minRange:0,maxRange:0,heal:32,shield:28,grantPm:1,cleanseBurn:!0,summary:"+32 HP + 28 Esc + Purifica"},{pa:1,minRange:0,maxRange:0,heal:42,shield:36,grantPm:2,cleanseBurn:!0,summary:"+42 HP + 36 Esc + 2 PM"}]},punho_zen:{id:"punho_zen",name:"Punho Zen",icon:"\u25C8",kind:"passive",element:"light",isPassive:!0,color:"#fb923c",desc:"Passiva do Monge: potencializa golpes de flanco/costas e regenera ki.",levels:[{pa:0,minRange:0,maxRange:0,extraBackstabPct:20,turnStartShield:10,summary:"+20% Costas \u2022 +10 Esc/turno"},{pa:0,minRange:0,maxRange:0,extraBackstabPct:30,turnStartShield:16,summary:"+30% Costas \u2022 +16 Esc/turno"},{pa:0,minRange:0,maxRange:0,extraBackstabPct:40,turnStartShield:22,collisionBonusPct:45,summary:"+40% Costas \u2022 +45% Colis\xE3o"}]},cem_sois:{id:"cem_sois",name:"F\xFAria dos Cem S\xF3is",icon:"\u2600",kind:"damage",element:"light",statType:"hybrid",isUltimate:!0,selfCastOnly:!0,color:"#fb923c",desc:"Arte Suprema do Monge: rajada sagrada em grande cruz com KB 2 explosivo!",levels:[{pa:0,minRange:0,maxRange:0,dmg:54,kb:2,aoe:"cross2",bonusVsFlying:.3,summary:"54 Luz AoE++ \u2022 KB 2!"},{pa:0,minRange:0,maxRange:0,dmg:64,kb:2,aoe:"cross2",bonusVsFlying:.35,summary:"64 Luz AoE++ \u2022 KB 2!"},{pa:0,minRange:0,maxRange:0,dmg:76,kb:2,aoe:"cross2",bonusVsFlying:.4,summary:"76 Luz AoE++ \u2022 KB 2!"}]},golpe_alado:{id:"golpe_alado",name:"Golpe Alado",icon:"\u2694",kind:"damage",element:"light",statType:"hybrid",color:"#38bdf8",desc:"Corte solar em cruz pr\xF3ximo ao Cavaleiro com repuls\xE3o contra voadores.",levels:[{pa:2,minRange:1,maxRange:1,dmg:30,kb:1,aoe:"cross",bonusVsFlying:.25,summary:"30 Luz AoE cruz \u2022 KB 1"},{pa:2,minRange:1,maxRange:1,dmg:38,kb:1,aoe:"cross",bonusVsFlying:.3,summary:"38 Luz AoE cruz \u2022 KB 1"},{pa:2,minRange:1,maxRange:2,dmg:46,kb:2,aoe:"cross",bonusVsFlying:.35,summary:"46 Luz AoE \u2022 Alc 1\u20132 \u2022 KB 2!"}]},voto_cavaleiro:{id:"voto_cavaleiro",name:"Voto do Cavaleiro",icon:"\u{1F6E1}",kind:"passive",element:"light",isPassive:!0,color:"#38bdf8",desc:"Passiva do Cavaleiro: amplia dano de colis\xE3o, concede escudo inicial por turno e firmeza.",levels:[{pa:0,minRange:0,maxRange:0,dmgReductionPct:10,turnStartShield:10,collisionBonusPct:20,summary:"-10% dano \u2022 +10 Esc \u2022 +20% Colis\xE3o"},{pa:0,minRange:0,maxRange:0,dmgReductionPct:16,turnStartShield:16,collisionBonusPct:35,summary:"-16% dano \u2022 +16 Esc \u2022 +35% Colis\xE3o"},{pa:0,minRange:0,maxRange:0,dmgReductionPct:22,turnStartShield:22,collisionBonusPct:50,summary:"-22% dano \u2022 +22 Esc \u2022 +50% Colis\xE3o"}]},tiro_perfurante:{id:"tiro_perfurante",name:"Tiro Perfurante",icon:"\u{1F3AF}",kind:"damage",element:"wind",statType:"rangedAtk",requiresLine:!0,color:"#86efac",desc:"Disparo veloz em linha reta que perfura inimigos alados com empurr\xE3o potente.",levels:[{pa:2,minRange:2,maxRange:4,dmg:34,kb:1,bonusVsFlying:.2,summary:"34 dano \u2022 Linha 2\u20134 \u2022 KB 1"},{pa:2,minRange:2,maxRange:5,dmg:44,kb:2,bonusVsFlying:.25,summary:"44 dano \u2022 Linha 2\u20135 \u2022 KB 2!"},{pa:2,minRange:2,maxRange:6,dmg:54,kb:2,bonusVsFlying:.3,appliesVulnerable:2,summary:"54 dano \u2022 Alc 2\u20136 \u2022 KB 2 + Vuln"}]},marca_cacador:{id:"marca_cacador",name:"Flecha Marcadora",icon:"\u{1F985}",kind:"damage",element:"wind",statType:"rangedAtk",requiresLoS:!0,color:"#4ade80",desc:"Disparo t\xE1tico de 1 PA que exp\xF5e a guarda do alvo (+Vulner\xE1vel) e d\xE1 impulso.",levels:[{pa:1,minRange:2,maxRange:4,dmg:18,appliesVulnerable:2,summary:"18 dano \u2022 1 PA + Vuln (2t)"},{pa:1,minRange:2,maxRange:5,dmg:24,appliesVulnerable:2,grantPm:1,summary:"24 dano + Vuln (2t) + 1 PM"},{pa:1,minRange:2,maxRange:5,dmg:30,appliesVulnerable:3,grantPm:1,bonusVsFlying:.25,summary:"30 dano (+25% Voador) + Vuln 3t"}]},mira_vento:{id:"mira_vento",name:"Mira dos Ventos",icon:"\u{1F3AF}",kind:"passive",element:"wind",isPassive:!0,color:"#4ade80",desc:"Passiva do Ca\xE7ador: dom\xEDnio absoluto de altitude, costas e alcance estendido.",levels:[{pa:0,minRange:0,maxRange:0,extraElevPct:12,extraBackstabPct:10,summary:"+12% alto \u2022 +10% costas"},{pa:0,minRange:0,maxRange:0,extraElevPct:20,extraBackstabPct:18,extraRangeHigh:1,summary:"+20% alto \u2022 +18% costas \u2022 +1 Alc"},{pa:0,minRange:0,maxRange:0,extraElevPct:28,extraBackstabPct:26,extraRangeHigh:1,summary:"+28% alto \u2022 +26% costas \u2022 +1 Alc"}]},prece_aurora:{id:"prece_aurora",name:"Prece da Aurora",icon:"\u{1F324}",kind:"heal",element:"light",statType:"matk",color:"#fef08a",desc:"Cura em cruz sagrada que purifica queimaduras e envolve aliados em escudo.",levels:[{pa:2,minRange:0,maxRange:3,heal:28,shield:14,aoe:"cross",cleanseBurn:!0,summary:"+28 HP + 14 Esc em cruz"},{pa:2,minRange:0,maxRange:4,heal:36,shield:20,aoe:"cross",cleanseBurn:!0,summary:"+36 HP + 20 Esc em cruz"},{pa:2,minRange:0,maxRange:4,heal:46,shield:28,aoe:"cross",cleanseBurn:!0,summary:"+46 HP + 28 Esc + Purifica"}]},chama_sacra:{id:"chama_sacra",name:"Chama Sacra",icon:"\u{1F525}",kind:"damage",element:"light",statType:"matk",requiresLoS:!0,color:"#fbbf24",desc:"Centelha de luz de 1 PA que incendeia inimigos voadores.",levels:[{pa:1,minRange:1,maxRange:3,dmg:22,appliesBurn:2,bonusVsFlying:.3,summary:"22 Luz (+30% Voador) + Queima"},{pa:1,minRange:1,maxRange:4,dmg:28,appliesBurn:2,bonusVsFlying:.35,summary:"28 Luz (+35% Voador) + Queima"},{pa:1,minRange:1,maxRange:4,dmg:35,appliesBurn:2,appliesVulnerable:1,bonusVsFlying:.4,summary:"35 Luz (+40%) + Queima + Vuln"}]},graca_juno:{id:"graca_juno",name:"Gra\xE7a de Juno",icon:"\u2727",kind:"passive",element:"light",isPassive:!0,color:"#fde047",desc:"Passiva da Sacerdotisa: aura sagrada cont\xEDnua de cura, escudo e luz contra voadores.",levels:[{pa:0,minRange:0,maxRange:0,auraHeal:10,auraShield:8,summary:"+10 HP/+8 Esc aliados (2 tiles)"},{pa:0,minRange:0,maxRange:0,auraHeal:15,auraShield:14,auraVsFlyingPct:15,summary:"+15 HP/+14 Esc \u2022 +15% Voador"},{pa:0,minRange:0,maxRange:0,auraHeal:22,auraShield:20,auraVsFlyingPct:25,summary:"+22 HP/+20 Esc \u2022 +25% Voador"}]},golpe_sombra:{id:"golpe_sombra",name:"Corte Furtivo",icon:"\u{1F5E1}",kind:"damage",element:"physical",statType:"adaptive",color:"#2dd4bf",desc:"Golpe r\xE1pido de 1 PA ideal em flancos/costas. Escalamento Adaptativo (FOR/DES).",levels:[{pa:1,minRange:1,maxRange:1,dmg:28,appliesVulnerable:1,summary:"28 dano \u2022 1 PA + Vuln (1t)"},{pa:1,minRange:1,maxRange:1,dmg:36,appliesVulnerable:2,summary:"36 dano \u2022 1 PA + Vuln (2t)"},{pa:1,minRange:1,maxRange:1,dmg:45,grantPm:1,appliesVulnerable:2,summary:"45 dano + Vuln + 1 PM"}]},lanca_adaga:{id:"lanca_adaga",name:"Adaga T\xF3xica",icon:"\u{1F9EA}",kind:"damage",element:"physical",statType:"adaptive",requiresLoS:!0,color:"#34d399",desc:"Arremessa uma adaga envenenada que drena o alvo por 2 turnos.",levels:[{pa:1,minRange:1,maxRange:3,dmg:20,appliesBurn:2,summary:"20 dano \u2022 Alc 1\u20133 + Veneno (2t)"},{pa:1,minRange:1,maxRange:4,dmg:26,appliesBurn:2,summary:"26 dano \u2022 Alc 1\u20134 + Veneno (2t)"},{pa:1,minRange:1,maxRange:4,dmg:34,appliesBurn:2,appliesVulnerable:1,summary:"34 dano + Veneno + Vuln"}]},passo_fantasma:{id:"passo_fantasma",name:"Passo Fantasma",icon:"\u{1F32B}",kind:"leap",element:"wind",color:"#5eead4",desc:"Salta silenciosamente por cima do terreno at\xE9 as costas do inimigo.",levels:[{pa:1,minRange:1,maxRange:3,summary:"Salta at\xE9 3 tiles (1 PA)"},{pa:1,minRange:1,maxRange:3,grantPm:1,summary:"Salta 3 + 1 PM"},{pa:1,minRange:1,maxRange:4,shield:16,grantPm:1,summary:"Salta 4 + 16 Esc + 1 PM"}]},instinto_ladino:{id:"instinto_ladino",name:"Instinto Ladino",icon:"\u25C8",kind:"passive",element:"physical",isPassive:!0,color:"#2dd4bf",desc:"Passiva do Gatuno: amplia dano pelas costas e concede manto sombrio inicial.",levels:[{pa:0,minRange:0,maxRange:0,extraBackstabPct:20,turnStartShield:6,summary:"+20% Costas \u2022 +6 Esc/t"},{pa:0,minRange:0,maxRange:0,extraBackstabPct:30,turnStartShield:10,summary:"+30% Costas \u2022 +10 Esc/t"},{pa:0,minRange:0,maxRange:0,extraBackstabPct:40,turnStartShield:14,summary:"+40% Costas \u2022 +14 Esc/t"}]},ataque_duplo:{id:"ataque_duplo",name:"Corte G\xEAmeo",icon:"\u2694",kind:"damage",element:"physical",statType:"adaptive",color:"#c084fc",desc:"Dois golpes simult\xE2neos com l\xE2minas duplas que destro\xE7am a guarda.",levels:[{pa:2,minRange:1,maxRange:1,dmg:40,appliesVulnerable:2,summary:"40 dano \u2022 +Vuln (2t)"},{pa:2,minRange:1,maxRange:1,dmg:52,appliesVulnerable:2,grantPm:1,summary:"52 dano \u2022 +Vuln + 1 PM"},{pa:2,minRange:1,maxRange:1,dmg:64,kb:1,appliesVulnerable:2,grantPm:1,summary:"64 dano \u2022 KB 1 + Vuln + 1 PM"}]},laminas_venenosas:{id:"laminas_venenosas",name:"L\xE2minas T\xF3xicas",icon:"\u{1F7E3}",kind:"damage",element:"fire",statType:"adaptive",color:"#d8b4fe",desc:"Cortes curtos infundidos com toxina corrosiva e fragilidade.",levels:[{pa:1,minRange:1,maxRange:2,dmg:24,appliesBurn:2,appliesVulnerable:2,summary:"24 dano \u2022 Toxina + Vuln"},{pa:1,minRange:1,maxRange:2,dmg:32,appliesBurn:3,appliesVulnerable:2,summary:"32 dano \u2022 Toxina 3t + Vuln"},{pa:1,minRange:1,maxRange:2,dmg:40,aoe:"cross",appliesBurn:2,summary:"40 AoE cruz + Toxina"}]},bomba_fumaca:{id:"bomba_fumaca",name:"V\xF3rtice de Fuma\xE7a",icon:"\u{1F4A8}",kind:"buff",element:"wind",selfCastOnly:!0,color:"#a855f7",desc:"Cobre o grupo em n\xE9voa protetora (+Escudo, +1 PM e purifica queimaduras).",levels:[{pa:1,minRange:0,maxRange:0,shield:26,aoe:"cross",cleanseBurn:!0,grantPm:1,summary:"+26 Esc cruz + 1 PM"},{pa:1,minRange:0,maxRange:0,shield:36,aoe:"cross",cleanseBurn:!0,grantPm:1,summary:"+36 Esc cruz + Purifica + 1 PM"},{pa:1,minRange:0,maxRange:0,shield:48,aoe:"cross2",cleanseBurn:!0,grantPm:2,summary:"+48 Esc AoE++ + 2 PM"}]},olho_letal:{id:"olho_letal",name:"Olho Letal",icon:"\u25C8",kind:"passive",element:"physical",isPassive:!0,color:"#c084fc",desc:"Passiva do Assassino: multiplicador brutal pelas costas e escudo sombrio.",levels:[{pa:0,minRange:0,maxRange:0,extraBackstabPct:28,turnStartShield:10,summary:"+28% Costas \u2022 +10 Esc/t"},{pa:0,minRange:0,maxRange:0,extraBackstabPct:38,turnStartShield:16,summary:"+38% Costas \u2022 +16 Esc/t"},{pa:0,minRange:0,maxRange:0,extraBackstabPct:50,turnStartShield:22,collisionBonusPct:30,summary:"+50% Costas \u2022 +22 Esc/t"}]},execucao_sombria:{id:"execucao_sombria",name:"Dan\xE7a das Sombras",icon:"\u{1F311}",kind:"dash",element:"physical",statType:"adaptive",requiresLine:!0,isUltimate:!0,color:"#c084fc",desc:"Arte Suprema do Assassino: avan\xE7a como um rel\xE2mpago sombrio e executa em cruz!",levels:[{pa:0,minRange:1,maxRange:5,dmg:60,aoe:"cross",appliesVulnerable:2,grantPm:2,kb:1,summary:"60 AoE cruz \u2022 KB 1 + 2 PM"},{pa:0,minRange:1,maxRange:5,dmg:74,aoe:"cross",appliesVulnerable:3,grantPm:2,kb:1,summary:"74 AoE cruz \u2022 KB 1 + 2 PM"},{pa:0,minRange:1,maxRange:6,dmg:88,aoe:"cross",appliesVulnerable:3,grantPm:3,kb:2,summary:"88 AoE cruz \u2022 KB 2 + 3 PM"}]},arpao_tatico:{id:"arpao_tatico",name:"Arp\xE3o dos C\xE9us",icon:"\u{1FA9D}",kind:"damage",element:"physical",statType:"adaptive",requiresLine:!0,color:"#38bdf8",desc:"Dispara um arp\xE3o em linha reta que PUXA o inimigo at\xE9 2 tiles na sua dire\xE7\xE3o!",levels:[{pa:1,minRange:2,maxRange:5,dmg:22,pull:2,bonusVsFlying:.25,summary:"22 dano \u2022 Alc 2\u20135 \u2022 Puxa 2!"},{pa:1,minRange:2,maxRange:5,dmg:30,pull:2,bonusVsFlying:.3,appliesVulnerable:2,summary:"30 dano \u2022 Puxa 2 + Vuln"},{pa:1,minRange:2,maxRange:6,dmg:38,pull:3,bonusVsFlying:.35,appliesVulnerable:2,summary:"38 dano \u2022 Alc 2\u20136 \u2022 Puxa 3!"}]},tiro_pistol:{id:"tiro_pistol",name:"Disparo de P\xF3lvora",icon:"\u{1F52B}",kind:"damage",element:"fire",statType:"adaptive",requiresLoS:!0,color:"#fb923c",desc:"Tiro \xE0 queima-roupa de pederneira que empurra e incendeia alvos ou barris.",levels:[{pa:2,minRange:1,maxRange:3,dmg:32,kb:1,appliesBurn:2,summary:"32 Fogo \u2022 KB 1 + Queima"},{pa:2,minRange:1,maxRange:4,dmg:40,kb:1,appliesBurn:2,summary:"40 Fogo \u2022 Alc 1\u20134 \u2022 KB 1"},{pa:2,minRange:1,maxRange:4,dmg:48,kb:2,appliesBurn:2,summary:"48 Fogo \u2022 KB 2! + Queima"}]},abordagem_audaz:{id:"abordagem_audaz",name:"Abordagem Audaz",icon:"\u2693",kind:"dash",element:"physical",statType:"adaptive",requiresLine:!0,color:"#60a5fa",desc:"Avan\xE7a direto no alvo, colide com o sabre e abre guarda.",levels:[{pa:2,minRange:2,maxRange:4,dmg:34,kb:1,appliesVulnerable:2,summary:"34 dano \u2022 Dash \u2022 KB 1"},{pa:2,minRange:2,maxRange:4,dmg:42,kb:2,appliesVulnerable:2,summary:"42 dano \u2022 Dash \u2022 KB 2!"},{pa:2,minRange:2,maxRange:5,dmg:52,kb:2,appliesVulnerable:2,grantPm:1,summary:"52 dano \u2022 KB 2! + 1 PM"}]},lei_corsario:{id:"lei_corsario",name:"Lei do Cors\xE1rio",icon:"\u25C8",kind:"passive",element:"physical",isPassive:!0,color:"#38bdf8",desc:"Passiva do Cors\xE1rio: amplia dano de colis\xE3o/barris e golpes de flanco.",levels:[{pa:0,minRange:0,maxRange:0,collisionBonusPct:25,turnStartShield:10,summary:"+25% Colis\xE3o \u2022 +10 Esc/t"},{pa:0,minRange:0,maxRange:0,collisionBonusPct:40,turnStartShield:16,extraBackstabPct:12,summary:"+40% Colis\xE3o \u2022 +12% Costas"},{pa:0,minRange:0,maxRange:0,collisionBonusPct:55,turnStartShield:22,extraBackstabPct:20,summary:"+55% Colis\xE3o \u2022 +20% Costas"}]},salva_canhao:{id:"salva_canhao",name:"Rajada de Canh\xF5es",icon:"\u{1F4A3}",kind:"damage",element:"fire",statType:"adaptive",arcShot:!0,isUltimate:!0,color:"#fb923c",desc:"Arte Suprema do Cors\xE1rio: bombardeio naval em grande cruz com KB 2 explosivo!",levels:[{pa:0,minRange:1,maxRange:5,dmg:52,kb:2,aoe:"cross2",appliesBurn:2,summary:"52 Fogo AoE++ \u2022 KB 2! + Queima"},{pa:0,minRange:1,maxRange:5,dmg:64,kb:2,aoe:"cross2",appliesBurn:3,summary:"64 Fogo AoE++ \u2022 KB 2! + Queima"},{pa:0,minRange:1,maxRange:6,dmg:76,kb:2,aoe:"cross2",appliesBurn:3,summary:"76 Fogo AoE++ \u2022 KB 2! + Queima"}]},seta_ignea:{id:"seta_ignea",name:"Seta \xCDgnea",icon:"\u{1F525}",kind:"damage",element:"fire",statType:"matk",arcShot:!0,color:"#fb923c",desc:"Proj\xE9til r\xE1pido de 1 PA que incendeia inimigos e detona barris \xE0 dist\xE2ncia.",levels:[{pa:1,minRange:2,maxRange:4,dmg:22,appliesBurn:2,summary:"22 Fogo \u2022 1 PA \u2022 Alc 2\u20134"},{pa:1,minRange:2,maxRange:5,dmg:29,appliesBurn:2,summary:"29 Fogo \u2022 Alc 2\u20135 + Queima"},{pa:1,minRange:2,maxRange:5,dmg:36,appliesBurn:3,summary:"36 Fogo \u2022 Alc 2\u20135 + Queima 3t"}]},rajada_arcana:{id:"rajada_arcana",name:"Lufada Arcana",icon:"\u{1F300}",kind:"damage",element:"wind",statType:"matk",arcShot:!0,color:"#818cf8",desc:"Onda m\xE1gica em cruz que empurra todos os inimigos atingidos com for\xE7a do ar.",levels:[{pa:2,minRange:2,maxRange:4,dmg:24,kb:1,aoe:"cross",summary:"24 AoE cruz \u2022 Alc 2\u20134 \u2022 KB 1"},{pa:2,minRange:2,maxRange:5,dmg:32,kb:1,aoe:"cross",summary:"32 AoE cruz \u2022 Alc 2\u20135 \u2022 KB 1"},{pa:2,minRange:2,maxRange:5,dmg:40,kb:2,aoe:"cross",summary:"40 AoE cruz \u2022 KB 2!"}]},escudo_runico:{id:"escudo_runico",name:"\xC9gide R\xFAnica",icon:"\u{1F537}",kind:"buff",element:"storm",color:"#93c5fd",desc:"Conjura uma barreira m\xE1gica sobre qualquer aliado at\xE9 3 tiles.",levels:[{pa:1,minRange:0,maxRange:3,shield:30,cleanseBurn:!0,summary:"+30 Esc + Purifica \u2022 Alc 0\u20133"},{pa:1,minRange:0,maxRange:4,shield:42,cleanseBurn:!0,summary:"+42 Esc + Purifica \u2022 Alc 0\u20134"},{pa:1,minRange:0,maxRange:4,shield:54,cleanseBurn:!0,grantPm:1,summary:"+54 Esc + Purifica + 1 PM"}]},manto_arcano:{id:"manto_arcano",name:"Manto Arcano",icon:"\u25C8",kind:"passive",element:"storm",isPassive:!0,color:"#818cf8",desc:"Passiva do Mago: barreira r\xFAnica inicial e redu\xE7\xE3o de dano.",levels:[{pa:0,minRange:0,maxRange:0,turnStartShield:10,dmgReductionPct:8,summary:"+10 Esc/t \u2022 -8% dano"},{pa:0,minRange:0,maxRange:0,turnStartShield:16,dmgReductionPct:14,summary:"+16 Esc/t \u2022 -14% dano"},{pa:0,minRange:0,maxRange:0,turnStartShield:22,dmgReductionPct:20,auraHeal:6,summary:"+22 Esc \u2022 -20% \u2022 +6 HP/t"}]},relampago_cadeia:{id:"relampago_cadeia",name:"Trov\xE3o Celestial",icon:"\u26A1",kind:"damage",element:"storm",statType:"matk",arcShot:!0,color:"#93c5fd",desc:"Descarga el\xE9trica em cruz que perfura voadores e aplica Vulner\xE1vel.",levels:[{pa:2,minRange:2,maxRange:5,dmg:32,aoe:"cross",bonusVsFlying:.3,appliesVulnerable:2,summary:"32 Raio AoE (+30% Voador) + Vuln"},{pa:2,minRange:2,maxRange:5,dmg:42,aoe:"cross",bonusVsFlying:.35,appliesVulnerable:2,summary:"42 Raio AoE (+35% Voador) + Vuln"},{pa:2,minRange:2,maxRange:6,dmg:50,aoe:"cross",kb:1,bonusVsFlying:.4,appliesVulnerable:2,summary:"50 Raio AoE \u2022 KB 1 + Vuln"}]},meteoro_cinza:{id:"meteoro_cinza",name:"Chuva \xCDgnea",icon:"\u2604",kind:"damage",element:"fire",statType:"matk",arcShot:!0,color:"#fb923c",desc:"Meteoros em cruz que empurram e queimam todos no centro do impacto.",levels:[{pa:2,minRange:2,maxRange:4,dmg:30,aoe:"cross",kb:1,appliesBurn:2,summary:"30 Fogo AoE \u2022 KB 1 + Queima"},{pa:2,minRange:2,maxRange:5,dmg:40,aoe:"cross",kb:1,appliesBurn:2,summary:"40 Fogo AoE \u2022 KB 1 + Queima"},{pa:2,minRange:2,maxRange:5,dmg:48,aoe:"cross",kb:2,appliesBurn:3,summary:"48 Fogo AoE \u2022 KB 2! + Queima"}]},teleporte_arcano:{id:"teleporte_arcano",name:"Salto Dimensional",icon:"\u2728",kind:"leap",element:"storm",color:"#a78bfa",desc:"Teleporta-se pelo espa\xE7o at\xE9 4 tiles para ganhar altura ou fugir do cerco.",levels:[{pa:1,minRange:1,maxRange:3,shield:12,summary:"Teleporta at\xE9 3 tiles + 12 Esc"},{pa:1,minRange:1,maxRange:4,shield:18,summary:"Teleporta at\xE9 4 tiles + 18 Esc"},{pa:1,minRange:1,maxRange:4,shield:24,grantPm:1,summary:"Teleporta 4 + 24 Esc + 1 PM"}]},coracao_arcano:{id:"coracao_arcano",name:"Cora\xE7\xE3o Arcano",icon:"\u25C8",kind:"passive",element:"storm",isPassive:!0,color:"#a78bfa",desc:"Passiva do Arcanista: aura anti-a\xE9rea para aliados pr\xF3ximos e escudo cont\xEDnuo.",levels:[{pa:0,minRange:0,maxRange:0,turnStartShield:14,auraVsFlyingPct:15,summary:"+14 Esc/t \u2022 +15% vs Voador"},{pa:0,minRange:0,maxRange:0,turnStartShield:20,auraVsFlyingPct:22,auraHeal:8,summary:"+20 Esc \u2022 +22% Voador \u2022 +8 HP"},{pa:0,minRange:0,maxRange:0,turnStartShield:28,auraVsFlyingPct:30,auraHeal:12,summary:"+28 Esc \u2022 +30% Voador \u2022 +12 HP"}]},cataclismo_juno:{id:"cataclismo_juno",name:"Ju\xEDzo dos C\xE9us",icon:"\u{1F329}",kind:"damage",element:"storm",statType:"matk",arcShot:!0,isUltimate:!0,color:"#a78bfa",desc:"Arte Suprema do Arcanista: tempestade massiva em grande cruz com KB 2 e vulnerabilidade!",levels:[{pa:0,minRange:1,maxRange:5,dmg:56,kb:2,aoe:"cross2",bonusVsFlying:.35,appliesVulnerable:2,summary:"56 Raio AoE++ \u2022 KB 2! + Vuln"},{pa:0,minRange:1,maxRange:5,dmg:68,kb:2,aoe:"cross2",bonusVsFlying:.4,appliesVulnerable:3,summary:"68 Raio AoE++ \u2022 KB 2! + Vuln"},{pa:0,minRange:1,maxRange:6,dmg:82,kb:2,aoe:"cross2",bonusVsFlying:.45,appliesVulnerable:3,summary:"82 Raio AoE++ \u2022 KB 2! + Vuln"}]},barril_alquimico:{id:"barril_alquimico",name:"Plantar Barril",icon:"\u{1F6E2}",kind:"summon",element:"fire",arcShot:!0,color:"#10b981",desc:"Cria um Barril Explosivo em qualquer tile livre at\xE9 3 de alcance para armar combos!",levels:[{pa:1,minRange:1,maxRange:3,summonProp:"barrel-explosive",summary:"1 PA \u2022 Cria Barril (Alc 1\u20133)"},{pa:1,minRange:1,maxRange:4,summonProp:"barrel-explosive",summary:"1 PA \u2022 Cria Barril (Alc 1\u20134)"},{pa:1,minRange:1,maxRange:5,summonProp:"barrel-explosive",summary:"1 PA \u2022 Cria Barril (Alc 1\u20135)"}]},frasco_corrosivo:{id:"frasco_corrosivo",name:"Frasco Vol\xE1til",icon:"\u2697",kind:"damage",element:"fire",statType:"matk",arcShot:!0,color:"#34d399",desc:"Frasco explosivo de 1 PA que fragmenta em cruz, vulnerabiliza e detona barris!",levels:[{pa:1,minRange:2,maxRange:4,dmg:20,aoe:"cross",appliesVulnerable:2,appliesBurn:1,summary:"20 AoE cruz \u2022 Vuln + Queima"},{pa:1,minRange:2,maxRange:4,dmg:27,aoe:"cross",appliesVulnerable:2,appliesBurn:2,summary:"27 AoE cruz \u2022 Vuln + Queima"},{pa:1,minRange:2,maxRange:5,dmg:34,aoe:"cross",kb:1,appliesVulnerable:2,appliesBurn:2,summary:"34 AoE \u2022 KB 1 + Vuln"}]},elixir_vital:{id:"elixir_vital",name:"Elixir em Cruz",icon:"\u{1F9EA}",kind:"heal",element:"light",statType:"matk",color:"#6ee7b7",desc:"Po\xE7\xE3o vaporizada que cura em cruz, purifica queimaduras e d\xE1 +1 PM!",levels:[{pa:2,minRange:0,maxRange:3,heal:28,aoe:"cross",cleanseBurn:!0,grantPm:1,summary:"+28 HP cruz + Purifica + 1 PM"},{pa:2,minRange:0,maxRange:4,heal:38,aoe:"cross",cleanseBurn:!0,grantPm:1,summary:"+38 HP cruz + Purifica + 1 PM"},{pa:2,minRange:0,maxRange:4,heal:48,shield:18,aoe:"cross",cleanseBurn:!0,grantPm:1,summary:"+48 HP + 18 Esc cruz + 1 PM"}]},alquimia_viva:{id:"alquimia_viva",name:"Alquimia Viva",icon:"\u25C8",kind:"passive",element:"fire",isPassive:!0,color:"#10b981",desc:"Passiva do Alquimista: regenera\xE7\xE3o por aura, escudo inicial e colis\xF5es potentes.",levels:[{pa:0,minRange:0,maxRange:0,auraHeal:8,turnStartShield:12,collisionBonusPct:30,summary:"+8 HP/t \u2022 +12 Esc \u2022 +30% Colis\xE3o"},{pa:0,minRange:0,maxRange:0,auraHeal:12,turnStartShield:18,collisionBonusPct:40,summary:"+12 HP/t \u2022 +18 Esc \u2022 +40% Colis\xE3o"},{pa:0,minRange:0,maxRange:0,auraHeal:16,turnStartShield:24,collisionBonusPct:50,summary:"+16 HP/t \u2022 +24 Esc \u2022 +50% Colis\xE3o"}]},grande_transmutacao:{id:"grande_transmutacao",name:"Grande Transmuta\xE7\xE3o",icon:"\u2697",kind:"damage",element:"fire",statType:"matk",arcShot:!0,isUltimate:!0,color:"#10b981",desc:"Arte Suprema do Alquimista: explos\xE3o dourada em grande cruz que escuda aliados e lan\xE7a inimigos!",levels:[{pa:0,minRange:1,maxRange:4,dmg:52,kb:2,aoe:"cross2",shield:35,appliesBurn:2,summary:"52 Fogo AoE++ \u2022 KB 2! +35 Esc"},{pa:0,minRange:1,maxRange:5,dmg:64,kb:2,aoe:"cross2",shield:45,appliesBurn:3,summary:"64 Fogo AoE++ \u2022 KB 2! +45 Esc"},{pa:0,minRange:1,maxRange:5,dmg:78,kb:2,aoe:"cross2",shield:55,appliesBurn:3,summary:"78 Fogo AoE++ \u2022 KB 2! +55 Esc"}]},esmagamento_sismico:{id:"esmagamento_sismico",name:"Golpe S\xEDsmico",icon:"\u{1FAA8}",kind:"damage",element:"physical",statType:"atk",color:"#cbd5e1",desc:"Pancada pesada do Golem de Pedra com alto impacto f\xEDsico.",levels:[{pa:2,minRange:1,maxRange:1,dmg:26,kb:1,appliesVulnerable:1,summary:"26 dano \u2022 KB 1"},{pa:2,minRange:1,maxRange:1,dmg:32,kb:1,appliesVulnerable:2,summary:"32 dano \u2022 KB 1"},{pa:2,minRange:1,maxRange:1,dmg:38,kb:2,appliesVulnerable:2,summary:"38 dano \u2022 KB 2!"}]},relampago_nuvem:{id:"relampago_nuvem",name:"Raio das Nuvens",icon:"\u{1F329}",kind:"damage",element:"storm",statType:"matk",arcShot:!0,color:"#60a5fa",desc:"Disparo m\xE1gico em arco que atinge em cruz \xE0 dist\xE2ncia.",levels:[{pa:2,minRange:2,maxRange:4,dmg:20,aoe:"cross",appliesVulnerable:1,summary:"20 Raio AoE cruz \u2022 Alc 2\u20134"},{pa:2,minRange:2,maxRange:5,dmg:25,aoe:"cross",appliesVulnerable:1,summary:"25 Raio AoE cruz \u2022 Alc 2\u20135"},{pa:2,minRange:2,maxRange:5,dmg:30,aoe:"cross",appliesVulnerable:2,summary:"30 Raio AoE cruz \u2022 Alc 2\u20135"}]},investida_escudo:{id:"investida_escudo",name:"Ariete Blindado",icon:"\u{1F6E1}",kind:"damage",element:"physical",statType:"atk",color:"#f87171",desc:"Avan\xE7o pesado de escudo do Sentinela Blindado que empurra advers\xE1rios.",levels:[{pa:1,minRange:1,maxRange:1,dmg:20,kb:1,summary:"20 dano \u2022 1 PA \u2022 KB 1"},{pa:1,minRange:1,maxRange:1,dmg:26,kb:1,summary:"26 dano \u2022 1 PA \u2022 KB 1"},{pa:1,minRange:1,maxRange:1,dmg:32,kb:2,summary:"32 dano \u2022 1 PA \u2022 KB 2"}]}};function Gn(r,e=1){let t=Math.max(1,Math.min(3,Math.floor(e||1))),a=r.levels[t-1];return{id:r.id,name:r.name,icon:r.icon,kind:r.kind,element:r.element,statType:r.statType,isPassive:!!r.isPassive,isUltimate:!!r.isUltimate,level:t,pa:a.pa,minRange:a.minRange,maxRange:a.maxRange,dmg:a.dmg,heal:a.heal,shield:a.shield,grantPm:a.grantPm,kb:a.kb,pull:a.pull,aoe:a.aoe,cleanseBurn:a.cleanseBurn,appliesVulnerable:a.appliesVulnerable,appliesBurn:a.appliesBurn,summonProp:a.summonProp,requiresLine:r.requiresLine,requiresLoS:r.requiresLoS,arcShot:r.arcShot,selfCastOnly:r.selfCastOnly,bonusVsFlying:a.bonusVsFlying,transformsTo:a.transformsTo,color:r.color,desc:r.desc,summary:a.summary}}var Zi="cronicas-de-juno-editor-draft-v1",fn="cronicas-de-juno-custom-stages-v1",Xs="cronicas-de-juno-editor-selected-v1";function Pt(r){return Array.isArray(r.layers)&&r.layers.length>0}function ve(r,e,t){return t?`${t}:${r},${e}`:`${r},${e}`}function tn(r){let e=r.lastIndexOf(":"),a=(e>=0?r.slice(e+1):r).split(",");if(a.length!==2)return null;let n=Number(a[0]),i=Number(a[1]);return!Number.isFinite(n)||!Number.isFinite(i)?null:e>=0?{layerId:r.slice(0,e),x:n,y:i}:{x:n,y:i}}function Je(r,e){return e.elev??r.elev}function ta(r,e){return(r.offsetZ??0)+(e.offsetZ??0)}function en(r,e,t,a){let n=Math.abs(t??-.075)||.075;return r-e/n+a*1e-4}function ea(r,e,t,a){let n=r.gridSize;if(e<0||t<0||e>=n||t>=n)return[];let i=`${e},${t}`,o=!!r.blockedTiles?.some(p=>p.x===e&&p.y===t);if(Pt(r)){let p=[],m=r.paintedBackdrop?.dzV;if(r.layers.forEach((h,f)=>{let g=h.tiles?.[i];if(!g)return;let u=Math.max(0,Math.round(Je(h,g))),x=ta(h,g);p.push({x:e,y:t,layerId:h.id,layerName:h.name,layerIdx:f,elev:u,offsetZ:x,score:en(u,x,m,f),blocked:g.blocked===!0,terrain:g.terrain,bridge:g.bridge,stair:g.stair})}),p.length>1&&p.sort((h,f)=>h.score-f.score),p.length>0&&o){let h=p[p.length-1],g=r.layers[h.layerIdx]?.tiles?.[i];g&&g.blocked===void 0&&(h.blocked=!0)}return p}let l=(a??r.elevMap)[t]?.[e]??-1;if(l<0)return[];let c=r.paintedBackdrop,d=c?(c.elevOffsets?.[l]??0)+(c.tileHeightOffsets?.[i]??0):0;return[{x:e,y:t,layerId:"",layerName:r.floorNames?.[l]?.trim()||`Andar ${l}`,layerIdx:0,elev:l,offsetZ:d,score:en(l,d,c?.dzV,0),blocked:o}]}function Pa(r,e){let t=r.gridSize,a=[];if(Pt(r)){let n=new Set((r.blockedTiles??[]).map(s=>`${s.x},${s.y}`)),i=r.paintedBackdrop?.dzV,o=new Map;if(r.layers.forEach((s,l)=>{if(s.tiles)for(let c of Object.values(s.tiles)){let{x:d,y:p}=c;if(d<0||p<0||d>=t||p>=t)continue;let m=Math.max(0,Math.round(Je(s,c))),h=ta(s,c),f={x:d,y:p,layerId:s.id,layerName:s.name,layerIdx:l,elev:m,offsetZ:h,score:en(m,h,i,l),blocked:c.blocked===!0,terrain:c.terrain,bridge:c.bridge,stair:c.stair};a.push(f);let g=`${d},${p}`,u=o.get(g);(!u||f.score>=u.score)&&o.set(g,f)}}),n.size>0)for(let s of n){let l=o.get(s);if(!l)continue;let c=r.layers[l.layerIdx]?.tiles?.[s];c&&c.blocked===void 0&&(l.blocked=!0)}return a}for(let n=0;n<t;n++)for(let i=0;i<t;i++){let o=ea(r,i,n,e);o.length>0&&a.push(o[0])}return a}function Oe(r,e,t,a,n){let i=ea(r,e,t,n);if(i.length===0)return null;if(a){let o=i.find(s=>s.layerId===a);if(o)return o}return i[i.length-1]}function kt(r,e,t,a,n){if(Pt(e)){let s=n||Oe(e,t,a)?.layerId;if(s){let p=ve(t,a,s),m=r[p];if(m)return{key:p,prop:m}}let l=`${t},${a}`,c=r[l];if(!c)return null;if(!s)return{key:l,prop:c};let d=Oe(e,t,a);return d&&d.layerId===s?{key:l,prop:c}:null}let i=`${t},${a}`,o=r[i];return o?{key:i,prop:o}:null}function Ys(r,e,t,a,n){let i=`${e},${t}`;if(Pt(r)){if(r.props[i]){let o=Oe(r,e,t);if(o){if(o.layerId!==a){let s=ve(e,t,o.layerId);r.props[s]||(r.props[s]=r.props[i])}delete r.props[i]}}r.props[ve(e,t,a)]=n}else r.props[i]=n}function Vn(r,e,t,a){let n=`${e},${t}`;if(Pt(r)){let i=ve(e,t,a);if(r.props[i])return delete r.props[i],!0;if(r.props[n]){let o=Oe(r,e,t);if(o&&o.layerId===a)return delete r.props[n],!0}return!1}return r.props[n]?(delete r.props[n],!0):!1}function Js(r){let e=an(r),t=new Set,a=new Map;for(let o=0;o<e.length;o++){let s=e[o],l=s.id&&s.id.trim()?s.id.trim():`layer-${o}`,c=l,d=1;for(;t.has(c);)c=`${l}-${d++}`;c!==s.id&&(a.set(s.id,c),s.id=c),t.add(c)}if(a.size>0)for(let o of r.spawns)o.layerId&&a.has(o.layerId)&&(o.layerId=a.get(o.layerId));let n={};for(let[o,s]of Object.entries(r.props??{})){let l=tn(o);if(!l){n[o]=s;continue}if(l.layerId){let c=a.get(l.layerId)??l.layerId;n[ve(l.x,l.y,c)]=s}else{let c=Oe(r,l.x,l.y);if(c?.layerId){let d=ve(l.x,l.y,c.layerId);n[d]||(n[d]=s)}else n[o]=s}}r.props=n;for(let o of r.blockedTiles??[]){let s=Oe(r,o.x,o.y);if(!s?.layerId)continue;let l=e[s.layerIdx]?.tiles?.[`${o.x},${o.y}`];l&&l.blocked===void 0&&(l.blocked=!0)}let i=(o,s)=>{for(let l of o??[]){let c=Oe(r,l.x,l.y);if(!c?.layerId)continue;let d=e[c.layerIdx]?.tiles?.[`${l.x},${l.y}`];d&&d.terrain===void 0&&(d.terrain=s)}};i(r.waterTiles,"water"),i(r.stoneTiles,"stone"),i(r.grassTiles,"grass"),i(r.sandTiles,"sand");for(let o of r.bridges??[]){let s=Oe(r,o.x,o.y);if(!s?.layerId)continue;let l=e[s.layerIdx]?.tiles?.[`${o.x},${o.y}`];l&&l.bridge===void 0&&(l.bridge={axis:o.axis,style:o.style})}for(let o of r.stairs??[]){let s=Oe(r,o.x,o.y);if(!s?.layerId)continue;let l=e[s.layerIdx]?.tiles?.[`${o.x},${o.y}`];l&&l.stair===void 0&&(l.stair=o.dir)}}function an(r){if(Array.isArray(r.layers)&&r.layers.length>0){for(let n of r.layers)(!n.tiles||typeof n.tiles!="object")&&(n.tiles={}),n.visible===void 0&&(n.visible=!0),n.locked===void 0&&(n.locked=!1);return r.layers}let e=r.gridSize,t=new Map;t.set(0,{});for(let n=0;n<e;n++)for(let i=0;i<e;i++){let o=r.elevMap[n]?.[i]??-1;if(o<0)continue;t.has(o)||t.set(o,{});let s=`${i},${n}`,l=r.paintedBackdrop?.tileHeightOffsets?.[s];t.get(o)[s]={x:i,y:n,...l?{offsetZ:l}:{}}}let a=Array.from(t.entries()).sort(([n],[i])=>n-i).map(([n,i])=>{let o=r.paintedBackdrop?.elevOffsets?.[n];return{id:`layer-${n}`,name:r.floorNames?.[n]?.trim()||`Layer ${n}`,elev:n,...o?{offsetZ:o}:{},visible:!0,locked:!1,tiles:i}});return r.layers=a,a}function gn(r){an(r).forEach((t,a)=>{let n=t.elev,i=a-n;if(t.elev=a,i!==0){for(let o of Object.values(t.tiles))if(o.elev!==void 0){let s=Math.max(0,o.elev+i);s===a?delete o.elev:o.elev=s}}}),Ee(r)}function Ee(r){let e=an(r),t=r.gridSize,a=[],n={},i=[],o=[],s=[];for(let p=0;p<t;p++)a.push(Array(t).fill(-1)),i.push(Array(t).fill(-1)),o.push(Array(t).fill(-1/0)),s.push(Array(t).fill(void 0));let l=r.paintedBackdrop?.dzV;e.forEach((p,m)=>{for(let h of Object.values(p.tiles)){let{x:f,y:g}=h;if(f<0||g<0||f>=t||g>=t)continue;let u=Math.max(0,Math.round(Je(p,h))),x=ta(p,h),y=en(u,x,l,m);if(y>=o[g][f]){o[g][f]=y,i[g][f]=u,a[g][f]=u,s[g][f]=h.blocked;let w=`${f},${g}`;Math.abs(x)>=1e-4?n[w]=x:delete n[w]}}}),r.elevMap=a,r.paintedBackdrop&&(r.paintedBackdrop.elevOffsets={},r.paintedBackdrop.tileHeightOffsets=n);let c=new Set((r.blockedTiles??[]).map(p=>`${p.x},${p.y}`)),d=[];for(let p=0;p<t;p++)for(let m=0;m<t;m++){if(a[p][m]<0)continue;let h=`${m},${p}`,f=s[p][m];(f===!0||f===void 0&&c.has(h))&&d.push({x:m,y:p})}r.blockedTiles=d}function Zs(r,e,t){let a=r,n=`layer-${a}`;for(;e.some(i=>i.id===n);)a++,n=`layer-${a}-${Date.now().toString(36).slice(-3)}`;return{id:n,name:t??`Layer ${r}`,elev:r,offsetZ:0,visible:!0,locked:!1,tiles:{}}}function De(r){return JSON.parse(JSON.stringify(r))}function Un(r=10){let e=Math.max(4,Math.min(24,Math.floor(r))),t=[];for(let a=0;a<e;a++){let n=[];for(let i=0;i<e;i++){let o=i===0||a===0||i===e-1||a===e-1;n.push(o?-1:0)}t.push(n)}return{id:`custom-stage-${Date.now().toString(36)}`,number:99,name:"Nova Fase",subtitle:"Cen\xE1rio Customizado",theme:"morning",turnLimit:15,gridSize:e,skyBackgroundUrl:"./assets/bg/sky-clouds-juno.jpg",paintedBackdrop:{imageUrl:"",imageAspect:16/9,originU:.5,originV:.25,vxU:.042,vxV:.028,vyU:-.042,vyV:.028,dzV:-.075,fitMode:"contain",floorScale:.92,floorOffsetX:0,floorOffsetY:0,floorOpacity:1,elevOffsets:{},tileHeightOffsets:{}},blockedTiles:[],elevMap:t,waterTiles:[],stoneTiles:[],grassTiles:[],sandTiles:[],stairs:[],bridges:[],walls:[],vines:[],waterfallEdges:[],props:{},spawns:[{id:"h1",name:"Cavaleiro Sagrado",lvl:1,team:"hero",role:"Guardi\xE3o \u2022 Luz",emblem:"\u{1F6E1}",emblemBg:"#0369a1",sprite:"knight",x:Math.min(e-2,2),y:Math.min(e-2,4),facing:"E",maxHp:145,maxPa:3,maxPm:4,spd:13,jump:1,flying:!1,skills:["estocada","impacto","investida_solar","bastiao"],passiveId:"baluarte_juno",ultimateId:"egide_aurora"},{id:"h2",name:"Arqueiro Real",lvl:1,team:"hero",role:"Atirador \u2022 Vento",emblem:"\u{1F3F9}",emblemBg:"#15803d",sprite:"archer",x:Math.min(e-2,2),y:Math.min(e-2,2),facing:"E",maxHp:105,maxPa:3,maxPm:4,spd:16,jump:2,flying:!1,skills:["flecha_alta","tiro_repulsor","chuva_flechas","salto_acrobatico"],passiveId:"olho_altitude",ultimateId:"tempestade_plumas"},{id:"h3",name:"Sacerdotisa",lvl:1,team:"hero",role:"Celeste \u2022 Luz",emblem:"\u271A",emblemBg:"#a16207",sprite:"priestess",x:Math.min(e-2,3),y:Math.min(e-2,3),facing:"E",maxHp:100,maxPa:3,maxPm:4,spd:14,jump:1,flying:!1,skills:["onda_solar","luz_curativa","julgamento_juno","bencao_celeste"],passiveId:"aura_celestial",ultimateId:"halito_sol"},{id:"e1",name:"Harpia Vento",lvl:1,team:"enemy",role:"Voador \u2022 Vento",emblem:"\u{1FAB6}",emblemBg:"#7e22ce",sprite:"harpy-wind",x:Math.max(1,e-3),y:Math.max(1,3),facing:"W",maxHp:82,maxPa:2,maxPm:3,spd:12,jump:2,flying:!0,skills:["garras","rajada_vento"]}]}}function Wn(r){let e=[],t=[],a=r.gridSize,n=new Set((r.waterTiles??[]).map(f=>`${f.x},${f.y}`)),i=new Set((r.bridges??[]).map(f=>`${f.x},${f.y}`)),o=Pt(r),s=0,l=0,c=Pa(r);for(let f of c)f.blocked||(s++,(ea(r,f.x+1,f.y).length===0||ea(r,f.x-1,f.y).length===0||ea(r,f.x,f.y+1).length===0||ea(r,f.x,f.y-1).length===0)&&l++);let d=new Set,p=r.spawns.filter(f=>f.team==="hero"),m=r.spawns.filter(f=>f.team==="enemy");p.length===0&&e.push("Adicione pelo menos 1 her\xF3i."),m.length===0&&e.push("Adicione pelo menos 1 inimigo."),s===0&&e.push("Nenhum tile caminh\xE1vel (elev >= 0) definido.");for(let f of r.spawns){let g=`${f.x},${f.y}`,u=Oe(r,f.x,f.y,f.layerId);f.layerId&&o&&u&&u.layerId!==f.layerId&&t.push(`${f.name} referencia layer "${f.layerId}" ausente em (${f.x},${f.y}); usando "${u.layerName}".`);let x=ve(f.x,f.y,o?u?.layerId:void 0);d.has(x)&&e.push(`Spawn duplicado em (${f.x},${f.y}) [${f.name}].`),d.add(x),u?u.blocked?e.push(`${f.name} est\xE1 em tile bloqueado (${f.x},${f.y}).`):(u.terrain==="water"||!u.terrain&&n.has(g))&&!u.bridge&&!i.has(g)&&!f.flying&&t.push(`${f.name} inicia dentro da \xE1gua (${f.x},${f.y}).`):e.push(`${f.name} est\xE1 em abismo (${f.x},${f.y}).`);let w=kt(r.props,r,f.x,f.y,u?.layerId)?.prop;w&&["pillar","pillar-broken","crate","barrel","barrel-explosive","boulder"].includes(w)&&e.push(`${f.name} est\xE1 sobre o prop "${w}" (${f.x},${f.y}).`)}if(p.length>0&&m.length>0){let f=p[0],g=Oe(r,f.x,f.y,f.layerId);if(g){let u=ve(g.x,g.y,g.layerId),x=new Set([u]),y=[g],w=[[1,0],[-1,0],[0,1],[0,-1]];for(;y.length>0;){let b=y.shift();for(let[I,S]of w){let j=b.x+I,P=b.y+S;if(!(j<0||P<0||j>=a||P>=a))for(let M of ea(r,j,P)){if(M.blocked||Math.abs(M.elev-b.elev)>1)continue;let A=ve(M.x,M.y,M.layerId);x.has(A)||(x.add(A),y.push(M))}}}m.filter(b=>{let I=Oe(r,b.x,b.y,b.layerId);return I?x.has(ve(I.x,I.y,I.layerId)):!1}).length===0&&t.push("Nenhum inimigo \xE9 alcan\xE7\xE1vel a p\xE9 (\u0394\u22641) pelo 1\xBA her\xF3i (verifique escadas/desn\xEDveis).")}}let h=Object.values(r.props).filter(f=>f==="barrel-explosive").length;return{walkableTiles:s,ringoutEdgeTiles:l,heroCount:p.length,enemyCount:m.length,barrelCount:h,errors:e,warnings:t}}function aa(r){try{let e=JSON.parse(r);return!e||typeof e!="object"?{error:"JSON inv\xE1lido."}:typeof e.gridSize!="number"||e.gridSize<4||e.gridSize>24?{error:'Campo "gridSize" ausente ou fora do intervalo (4\u201324).'}:!Array.isArray(e.elevMap)||e.elevMap.length!==e.gridSize?{error:'Campo "elevMap" precisa ser uma matriz gridSize \xD7 gridSize.'}:Array.isArray(e.spawns)?{stage:{id:typeof e.id=="string"&&e.id.trim()?e.id.trim():`import-${Date.now().toString(36)}`,number:typeof e.number=="number"?e.number:99,name:typeof e.name=="string"&&e.name.trim()?e.name.trim():"Fase Importada",subtitle:typeof e.subtitle=="string"?e.subtitle:"Importada via JSON",theme:e.theme==="breezy"||e.theme==="sunset"?e.theme:"morning",turnLimit:typeof e.turnLimit=="number"?Math.max(5,Math.floor(e.turnLimit)):15,gridSize:Math.floor(e.gridSize),skyBackgroundUrl:typeof e.skyBackgroundUrl=="string"?e.skyBackgroundUrl:"./assets/bg/sky-clouds-juno.jpg",paintedBackdrop:e.paintedBackdrop?{...e.paintedBackdrop}:void 0,blockedTiles:Array.isArray(e.blockedTiles)?e.blockedTiles:[],floorNames:e.floorNames&&typeof e.floorNames=="object"?{...e.floorNames}:{},layers:Array.isArray(e.layers)?e.layers.map(a=>{let n={};if(a.tiles&&typeof a.tiles=="object")for(let[i,o]of Object.entries(a.tiles))o&&typeof o=="object"&&(n[i]={...o});return{...a,tiles:n}}):void 0,elevMap:e.elevMap.map(a=>Array.isArray(a)?a.map(n=>typeof n=="number"?Math.floor(n):-1):[]),waterTiles:Array.isArray(e.waterTiles)?e.waterTiles:[],stoneTiles:Array.isArray(e.stoneTiles)?e.stoneTiles:[],grassTiles:Array.isArray(e.grassTiles)?e.grassTiles:[],sandTiles:Array.isArray(e.sandTiles)?e.sandTiles:[],stairs:Array.isArray(e.stairs)?e.stairs:[],bridges:Array.isArray(e.bridges)?e.bridges:[],walls:Array.isArray(e.walls)?e.walls:[],vines:Array.isArray(e.vines)?e.vines:[],waterfallEdges:Array.isArray(e.waterfallEdges)?e.waterfallEdges:[],props:e.props&&typeof e.props=="object"?{...e.props}:{},spawns:e.spawns.map(a=>({...a})),maxDeploy:typeof e.maxDeploy=="number"?Math.max(1,Math.floor(e.maxDeploy)):void 0,deployTiles:Array.isArray(e.deployTiles)?e.deployTiles.map(a=>({...a})):void 0}}:{error:'Campo "spawns" precisa ser uma lista de unidades.'}}catch(e){return{error:e instanceof Error?e.message:"Erro ao interpretar JSON."}}}function Qs(r){let e=De(r);return e.paintedBackdrop?.imageUrl?.startsWith("data:")&&(e.paintedBackdrop.imageUrl="./assets/bg/SEU_CHAO.png"),e.skyBackgroundUrl?.startsWith("data:")&&(e.skyBackgroundUrl="./assets/bg/SEU_FUNDO.jpg"),`// Cole dentro do array STAGES em src/data/stages.ts
${JSON.stringify(e,null,2)},`}function eo(r){let e=new Blob([JSON.stringify(r,null,2)],{type:"application/json"}),t=URL.createObjectURL(e),a=document.createElement("a");a.href=t,a.download=`${r.id||"fase-juno"}.json`,document.body.appendChild(a),a.click(),a.remove(),window.setTimeout(()=>URL.revokeObjectURL(t),1e3)}function Qi(r){try{return typeof localStorage>"u"?{ok:!1,error:"localStorage indispon\xEDvel."}:(localStorage.setItem(Zi,JSON.stringify(r)),{ok:!0})}catch{return{ok:!1,error:"Imagem muito grande para o localStorage (~5 MB). Exporte o JSON ou use uma imagem menor."}}}function nn(){try{if(typeof localStorage>"u")return null;let r=localStorage.getItem(Zi);return r?aa(r).stage??null:null}catch{return null}}function to(){try{typeof localStorage<"u"&&localStorage.removeItem(Zi)}catch{}}function na(){try{if(typeof localStorage>"u")return[];let r=localStorage.getItem(fn);if(!r)return[];let e=JSON.parse(r);return Array.isArray(e)?e.map(t=>aa(JSON.stringify(t)).stage).filter(t=>!!t):[]}catch{return[]}}function Ba(r){try{if(typeof localStorage>"u")return{ok:!1,error:"localStorage indispon\xEDvel."};let e=na().filter(t=>t.id!==r.id);return e.push(r),localStorage.setItem(fn,JSON.stringify(e)),{ok:!0}}catch{return{ok:!1,error:"Limite do localStorage atingido (~5 MB). Exporte o JSON ou reduza a imagem."}}}function ao(){try{typeof localStorage<"u"&&localStorage.removeItem(fn)}catch{}}function ia(r){try{typeof localStorage<"u"&&localStorage.setItem(Xs,r)}catch{}}function no(){try{return typeof localStorage>"u"?null:localStorage.getItem(Xs)}catch{return null}}var io=new Set(["pillar","pillar-broken","crate","barrel","barrel-explosive","boulder"]),Tl=new Set(["pillar","pillar-broken","boulder"]),so=new Set(["crate","barrel","barrel-explosive"]);function Ut(r,e,t){return t?{x:r,y:e,layerId:t}:{x:r,y:e}}function Ne(r,e,t,a){return Math.abs(r-t)+Math.abs(e-a)}function Kn(r,e,t){return ea(r.stage,e,t,r.elevMap)}function We(r,e,t,a){return Oe(r.stage,e,t,a,r.elevMap)}function Ze(r,e){return We(r,e.x,e.y,e.layerId)}function Aa(r,e){return Ze(r,e)?.elev??-1}function Wt(r,e,t,a){if(e<0||t<0||e>=r.gridSize||t>=r.gridSize)return-1;if(a!==void 0&&Pt(r.stage)){let n=Kn(r,e,t).find(i=>i.layerId===a);return n?n.elev:-1}return r.elevMap[t][e]}function mt(r,e,t,a,n){let i=Kn(r,e,t);if(i.length===0)return null;if(i.length===1)return i[0];let o=i[0],s=Math.abs(o.elev-a);for(let l=1;l<i.length;l++){let c=i[l],d=Math.abs(c.elev-a);if(d<s)o=c,s=d;else if(d===s){let p=n!==void 0&&c.layerId===n,m=n!==void 0&&o.layerId===n;(p&&!m||p===m&&c.elev<o.elev||p===m&&c.elev===o.elev&&c.score>o.score)&&(o=c)}}return o}function ja(r,e,t,a){if(Pt(r.stage)){let n=We(r,e,t,a);if(n?.bridge)return{x:e,y:t,axis:n.bridge.axis,style:n.bridge.style}}return r.stage.bridges.find(n=>n.x===e&&n.y===t)??null}function Xn(r,e,t,a){let n=We(r,e,t,a);if(!n)return"abyss";let i=n.elev;return i<0?"abyss":n.bridge||ja(r,e,t,a)?"bridge":n.terrain?n.terrain:r.stage.waterTiles.some(o=>o.x===e&&o.y===t)?"water":r.stage.stoneTiles?.some(o=>o.x===e&&o.y===t)?"stone":r.stage.grassTiles?.some(o=>o.x===e&&o.y===t)?"grass":r.stage.sandTiles?.some(o=>o.x===e&&o.y===t)?"sand":i>=3?"stone":(e+t)%3===0||i===0?"grass":"sand"}function _e(r,e,t,a){return kt(r.props,r.stage,e,t,a)?.prop??null}function ts(r,e,t,a){let n=We(r,e,t,a);return n?n.blocked:!!r.stage.blockedTiles?.some(i=>i.x===e&&i.y===t)}function es(r,e,t,a){if(ts(r,e,t,a))return!0;let n=_e(r,e,t,a);return n!==null&&io.has(n)}function Ie(r,e,t,a){let n=r.units.filter(s=>s.alive&&!s.falling&&s.x===e&&s.y===t);if(n.length===0)return null;if(a!==void 0&&Pt(r.stage))return n.find(s=>Ze(r,s)?.layerId===a)??null;if(n.length===1)return n[0];let i=n[0],o=Ze(r,i)?.score??-1/0;for(let s=1;s<n.length;s++){let l=Ze(r,n[s])?.score??-1/0;l>=o&&(i=n[s],o=l)}return i}function Yn(r,e){return r.units.find(t=>t.id===e)??null}function La(r){let e=r.turnOrder[r.activeIdx];return r.units.find(t=>t.id===e)??null}function sa(r,e,t=be){let a=t[e];if(!a)return null;let n=r.skillLevels[e]??(a.isUltimate||r.team==="enemy"?1:0);return n<=0?null:Gn(a,n)}function xa(r,e=be){let t=Array.isArray(r.equippedPassives)?r.equippedPassives:r.passiveId?[r.passiveId]:[],a=[],n=new Set;for(let i of t){if(!i||n.has(i))continue;n.add(i);let o=r.skillLevels[i]??0;if(o<=0)continue;let s=e[i];if(!s)continue;let l=s.levels[Math.max(0,Math.min(2,o-1))];a.push({id:i,def:s,spec:l})}return a}function oa(r,e){if(!e.kb||e.kb<=0)return 0;let t=e.maxRange<=1||e.kind==="dash";return e.kb+(t?r.kbBonus??0:0)}function Jn(r,e){if(e<=0)return 0;let t=Math.floor((r.matk??0)*.2),a=1+(r.healBonusPct??0)/100;return Math.max(1,Math.round((e+t)*a))}function as(r,e,t="E"){return r===0&&e===0?t:Math.abs(r)>=Math.abs(e)?r>=0?"E":"W":e>=0?"S":"N"}function Ml(r){switch(r){case"N":return{x:0,y:-1};case"S":return{x:0,y:1};case"E":return{x:1,y:0};case"W":return{x:-1,y:0}}}function Bt(r,e,t,a){let n=t-r,i=a-e;return Math.abs(n)>=Math.abs(i)?{x:n>=0?1:-1,y:0}:{x:0,y:i>=0?1:-1}}function ns(r,e,t){let a=Ml(t),n=r.x-e.x,i=r.y-e.y,o=n*a.x+i*a.y;return o<0?Math.abs(n*a.y-i*a.x)<=Math.abs(o)?{tag:"backstab",bonusPct:30}:{tag:"flank",bonusPct:15}:o===0&&(n!==0||i!==0)?{tag:"flank",bonusPct:15}:{tag:"frontal",bonusPct:0}}function sn(r,e){let t=Ze(r,e);if(!t)return[];let a=t.layerId||void 0,n=ve(e.x,e.y,a),i=new Map([[n,0]]),o=[{x:e.x,y:e.y,layerId:a,elev:t.elev,cost:0,path:[Ut(e.x,e.y,a)]}],s=[],l=[[1,0],[-1,0],[0,1],[0,-1]];for(;o.length>0;){o.sort((d,p)=>d.cost-p.cost);let c=o.shift();c.cost>0&&s.push(c);for(let[d,p]of l){let m=c.x+d,h=c.y+p,f=Kn(r,m,h);if(f.length!==0)for(let g of f){let u=g.layerId||void 0;if(es(r,m,h,u))continue;let x=Ie(r,m,h,u);if(x&&x.team!==e.team||Math.abs(g.elev-c.elev)>e.jump)continue;let y=Xn(r,m,h,u),w=!e.flying&&y==="water"?2:1,E=c.cost+w;if(E>e.pm)continue;let b=ve(m,h,u),I=i.get(b);I!==void 0&&I<=E||(i.set(b,E),o.push({x:m,y:h,layerId:u,elev:g.elev,cost:E,path:[...c.path,Ut(m,h,u)]}))}}}return s.filter(c=>!Ie(r,c.x,c.y,c.layerId))}function is(r,e,t){let a=Math.max(Math.abs(t.x-e.x),Math.abs(t.y-e.y));if(a<=1)return!0;let n=Wt(r,e.x,e.y,e.layerId),i=Wt(r,t.x,t.y,t.layerId);for(let o=1;o<a;o++){let s=o/a,l=Math.round(e.x+(t.x-e.x)*s),c=Math.round(e.y+(t.y-e.y)*s);if(l===e.x&&c===e.y||l===t.x&&c===t.y)continue;let d=Kn(r,l,c);for(let p of d){let m=p.layerId||void 0,h=_e(r,l,c,m);if((p.blocked||h&&Tl.has(h))&&p.elev+1>=Math.max(n,i))return!1}}return!0}function El(r,e,t){if(t.maxRange<=1||t.kind==="heal"||t.kind==="buff"||t.kind==="leap")return t.maxRange;let a=Aa(r,e),n=t.maxRange;if(t.arcShot&&a>=3&&(n+=1),t.arcShot&&a>=2)for(let{spec:i}of xa(e))i.extraRangeHigh&&(n+=i.extraRangeHigh);return n}function ra(r,e,t){let a=Ze(r,e),n=a?.layerId||void 0,i=a?.elev??-1;if(t.selfCastOnly||t.minRange===0&&t.maxRange===0)return[Ut(e.x,e.y,n)];let o=El(r,e,t),s=[],l=Pa(r.stage,r.elevMap);for(let c of l){let{x:d,y:p}=c,m=c.layerId||void 0,h=Ne(e.x,e.y,d,p);if(!(h<t.minRange||h>o)){if(t.requiresLine){if(d!==e.x&&p!==e.y)continue;let f=Bt(e.x,e.y,d,p),g=!1;for(let u=1;u<h;u++){let x=e.x+f.x*u,y=e.y+f.y*u,w=mt(r,x,y,i,n),E=w?.layerId||void 0;if(!w||es(r,x,y,E)||Ie(r,x,y,E)){g=!0;break}}if(g)continue}(t.kind==="leap"||t.kind==="summon")&&(Ie(r,d,p,m)||es(r,d,p,m)||t.kind==="summon"&&_e(r,d,p,m)||t.kind==="leap"&&Math.abs(c.elev-i)>2)||t.requiresLoS&&!is(r,Ut(e.x,e.y,n),Ut(d,p,m))||s.push(Ut(d,p,m))}}return s}function bn(r,e,t){let a=We(r,t.x,t.y,t.layerId),n=Ut(t.x,t.y,(a?.layerId??t.layerId)||void 0);if(e.aoe==="global")return Pa(r.stage,r.elevMap).map(i=>Ut(i.x,i.y,i.layerId||void 0));if(e.aoe==="cross2"){let i=[],o=new Set,s=Pa(r.stage,r.elevMap);for(let l of s)if(Ne(t.x,t.y,l.x,l.y)<=2){let c=l.layerId||void 0,d=ve(l.x,l.y,c);o.has(d)||(o.add(d),i.push(Ut(l.x,l.y,c)))}return i}if(e.aoe==="cross"){let i=a?.elev??0,o=a?[n]:[],s=[[1,0],[-1,0],[0,1],[0,-1]];for(let[l,c]of s){let d=mt(r,t.x+l,t.y+c,i,n.layerId);d&&o.push(Ut(d.x,d.y,d.layerId||void 0))}return o}return[n]}function Ha(r,e){return[{x:e.x+1,y:e.y},{x:e.x-1,y:e.y},{x:e.x,y:e.y+1},{x:e.x,y:e.y-1}].filter(t=>t.x>=0&&t.y>=0&&t.x<r.gridSize&&t.y<r.gridSize)}function oo(r){return r.statType?r.statType:r.arcShot&&r.element==="wind"?"rangedAtk":r.element==="physical"?"atk":"matk"}function Cl(r,e){let t=oo(e);if(t==="atk")return r.atk??0;if(t==="rangedAtk")return r.rangedAtk??0;if(t==="adaptive")return Math.max(r.atk??0,r.matk??0,r.rangedAtk??0);if(t==="hybrid"){let a=r.atk??0,n=r.matk??0;return Math.round(Math.max(a,n)*.7+Math.min(a,n)*.3)}return r.matk??0}function Il(r,e){let t=oo(e);return t==="matk"?r.mdef??0:t==="hybrid"||t==="adaptive"&&e.element!=="physical"?Math.round(((r.def??0)+(r.mdef??0))/2):r.def??0}function $a(r,e,t,a,n={x:e.x,y:e.y,layerId:Ze(r,e)?.layerId||void 0}){let i=a.dmg??0,o=Cl(e,a),s=Il(t,a),l=Math.round(o*.4)-Math.round(s*.35),c=Math.max(8,i+l),d=Wt(r,n.x,n.y,n.layerId),p=Aa(r,t),m=d-p,h=m>0?Math.min(30,m*15):m<0?-10:0,f=xa(e);if(m>0){for(let{spec:M}of f)M.extraElevPct&&(h+=M.extraElevPct);e.highGroundBonusPct&&(h+=e.highGroundBonusPct)}let g=ns(n,{x:t.x,y:t.y},t.facing),u=g.bonusPct;if(g.tag==="backstab"){for(let{spec:M}of f)M.extraBackstabPct&&(u+=M.extraBackstabPct);e.backstabBonusPct&&(u+=e.backstabBonusPct)}let x=0;if(e.druidForm==="wolf"||e.druidForm==="bear")for(let{spec:M}of f)M.beastBonusDmgPct&&(x+=M.beastBonusDmgPct);let y=a.bonusVsFlying&&t.flying?Math.round(a.bonusVsFlying*100):0;if(t.flying){e.vsFlyingBonusPct&&(y+=e.vsFlyingBonusPct);let M=0;for(let A of r.units)if(!(!A.alive||A.falling||A.team!==e.team)&&!(Ne(A.x,A.y,e.x,e.y)>2))for(let{spec:B}of xa(A))B.auraVsFlyingPct&&B.auraVsFlyingPct>M&&(M=B.auraVsFlyingPct);y+=M}let w=a.element!=="physical"?e.elemDmgPct??0:0,E=t.statuses.vulnerable>0?25:0,b=1+(h+u+y+E+x+w)/100,I=0;for(let{spec:M}of xa(t))M.dmgReductionPct&&(I+=M.dmgReductionPct);let S=Math.min(60,I),j=S>0?1-S/100:1;return{dmg:Math.max(6,Math.round(c*b*j)),elevModPct:h,facingTag:g.tag,facingModPct:u,lightBonus:y>0}}function At(r,e,t,a,n,i=!1){let o=Bt(e.x,e.y,t.x,t.y),s=i?{x:-o.x,y:-o.y}:o,l=Ze(r,t),c=l?.layerId||void 0,d=t.x,p=t.y,m=c,h=l?.elev??Wt(r,t.x,t.y),f=h,g=Math.max(0,a-(t.kbResist??0)),u=n?.collisionBonusPct??0;if(n)for(let{spec:I}of xa(n))I.collisionBonusPct&&(u+=I.collisionBonusPct);let x=u>0?1+u/100:1,y=Math.min(80,Math.max(0,t.collisionDmgRedPct??0)),w=Math.max(4,Math.round(14*x*(1-y/100)));for(let I=1;I<=g;I++){let S=d+s.x,j=p+s.y;if(i&&S===e.x&&j===e.y)break;let P=mt(r,S,j,h,m);if(!P)return{targetId:t.id,from:{x:t.x,y:t.y,layerId:c},to:{x:S,y:j},destElev:-1,outcome:"ringout",collisionDmg:0,fallDmg:0};let M=P.layerId||void 0,A=P.elev,B=Ie(r,S,j,M),_=_e(r,S,j,M);if(_==="barrel-explosive")return{targetId:t.id,from:{x:t.x,y:t.y,layerId:c},to:{x:S,y:j,layerId:M},destElev:A,outcome:"barrel-boom",propType:_,collisionDmg:w,fallDmg:0};if(B&&B.id!==t.id)return{targetId:t.id,from:{x:t.x,y:t.y,layerId:c},to:{x:S,y:j,layerId:M},destElev:A,outcome:"collision-unit",blockerId:B.id,collisionDmg:w,fallDmg:0};if(_&&io.has(_)||P.blocked)return{targetId:t.id,from:{x:t.x,y:t.y,layerId:c},to:{x:S,y:j,layerId:M},destElev:A,outcome:"collision-prop",propType:_??void 0,collisionDmg:w,fallDmg:0};d=S,p=j,m=M,h=A}let E=h,b=f-E;return b>=2?{targetId:t.id,from:{x:t.x,y:t.y,layerId:c},to:{x:d,y:p,layerId:m},destElev:E,outcome:"fall-drop",collisionDmg:0,fallDmg:b*10}:{targetId:t.id,from:{x:t.x,y:t.y,layerId:c},to:{x:d,y:p,layerId:m},destElev:E,outcome:"slide",collisionDmg:0,fallDmg:0}}function Rl(r,e){let t=new Set,a=[],n=new Set,i=[],o=new Map,s=[...e];for(;s.length>0;){let l=s.shift(),c=We(r,l.x,l.y,l.layerId),d={x:l.x,y:l.y,layerId:(c?.layerId??l.layerId)||void 0},p=ve(d.x,d.y,d.layerId);if(t.has(p)||_e(r,d.x,d.y,d.layerId)!=="barrel-explosive")continue;t.add(p),a.push(d);let m=[d];for(let h of Ha(r,d)){let f=mt(r,h.x,h.y,c?.elev??0,d.layerId);f&&m.push({x:f.x,y:f.y,layerId:f.layerId||void 0})}for(let h of m){let f=ve(h.x,h.y,h.layerId);n.has(f)||(n.add(f),i.push(h)),_e(r,h.x,h.y,h.layerId)==="barrel-explosive"&&!t.has(f)&&s.push(h);let u=Ie(r,h.x,h.y,h.layerId);if(u){let x=o.get(u.id);x?x.dmg+=28:o.set(u.id,{unitId:u.id,dmg:28,at:{x:u.x,y:u.y,layerId:u.layerId}})}}}return{chainBarrelTiles:a,chainBlastTiles:i,chainHitTargets:Array.from(o.values())}}function Zn(r,e,t,a){let i=ra(r,e,t).some(w=>w.x===a.x&&w.y===a.y&&(!a.layerId||w.layerId===a.layerId)),o=bn(r,t,a);if(!i)return{valid:!1,reason:"Fora de alcance",affectedTiles:[],elevModPct:0,facingTag:"frontal",facingModPct:0,lightBonus:!1,knockbacks:[],triggersBarrel:!1};if(e.pa<t.pa&&!t.isUltimate)return{valid:!1,reason:"PA insuficiente",affectedTiles:o,elevModPct:0,facingTag:"frontal",facingModPct:0,lightBonus:!1,knockbacks:[],triggersBarrel:!1};if(t.isUltimate&&r.fury<100)return{valid:!1,reason:"F\xFAria insuficiente",affectedTiles:o,elevModPct:0,facingTag:"frontal",facingModPct:0,lightBonus:!1,knockbacks:[],triggersBarrel:!1};let s=Ze(r,e),l=s?.layerId||void 0,c=t.kind==="dash"?(()=>{let w=a.x-Bt(e.x,e.y,a.x,a.y).x,E=a.y-Bt(e.x,e.y,a.x,a.y).y,b=mt(r,w,E,s?.elev??0,l);return{x:w,y:E,layerId:b?.layerId||void 0}})():{x:e.x,y:e.y,layerId:l},d=Ie(r,a.x,a.y,a.layerId),p=o.filter(w=>_e(r,w.x,w.y,w.layerId)==="barrel-explosive"),m=[],h=oa(e,t);if(h>0||t.pull&&t.pull>0)for(let w of o){let E=Ie(r,w.x,w.y,w.layerId);!E||E.id===e.id||E.team===e.team||(h>0?m.push(At(r,c,E,h,e,!1)):t.pull&&t.pull>0&&m.push(At(r,c,E,t.pull,e,!0)))}let f=m.filter(w=>w.outcome==="barrel-boom").map(w=>w.to),g=[...p,...f],u=g.length>0?Rl(r,g):null,x=p.length>0||f.length>0,y=u?{chainBarrelTiles:u.chainBarrelTiles,chainBlastTiles:u.chainBlastTiles,chainHitTargets:u.chainHitTargets}:{};if(t.kind==="damage"||t.kind==="dash"){if(t.isUltimate&&t.selfCastOnly)return{valid:!0,affectedTiles:o,dmg:t.dmg,shield:t.shield,elevModPct:0,facingTag:"frontal",facingModPct:0,lightBonus:!!t.bonusVsFlying,knockbacks:m,triggersBarrel:x,...y};if(d&&d.team!==e.team){let w=$a(r,e,d,t,c);return{valid:!0,affectedTiles:o,dmg:w.dmg,elevModPct:w.elevModPct,facingTag:w.facingTag,facingModPct:w.facingModPct,lightBonus:w.lightBonus,knockbacks:m,triggersBarrel:x,...y}}return{valid:x||o.some(w=>{let E=Ie(r,w.x,w.y,w.layerId);return E!==null&&E.team!==e.team})||o.some(w=>{let E=_e(r,w.x,w.y,w.layerId);return E==="crate"||E==="barrel"}),affectedTiles:o,dmg:t.dmg,elevModPct:0,facingTag:"frontal",facingModPct:0,lightBonus:!1,knockbacks:m,triggersBarrel:x,...y}}if(t.kind==="heal"||t.kind==="buff")return{valid:t.selfCastOnly||d!==null&&d.team===e.team,affectedTiles:o,heal:t.heal?Jn(e,t.heal):void 0,shield:t.shield,elevModPct:0,facingTag:"frontal",facingModPct:0,lightBonus:!1,knockbacks:[],triggersBarrel:!1};if(t.kind==="transform")return{valid:!0,affectedTiles:[o[0]??a],heal:t.heal,shield:t.shield,elevModPct:0,facingTag:"frontal",facingModPct:0,lightBonus:!1,knockbacks:[],triggersBarrel:!1};if(t.kind==="summon"){let w=Ie(r,a.x,a.y,a.layerId),E=_e(r,a.x,a.y,a.layerId);return{valid:!w&&!E,reason:w||E?"Tile ocupado":void 0,affectedTiles:[a],elevModPct:0,facingTag:"frontal",facingModPct:0,lightBonus:!1,knockbacks:[],triggersBarrel:!1}}return{valid:!0,affectedTiles:[o[0]??a],elevModPct:0,facingTag:"frontal",facingModPct:0,lightBonus:!1,knockbacks:[],triggersBarrel:!1}}var st={h1:"swordsman",h2:"archer_novice",h3:"acolyte",h4:"thief",h5:"mage"},Ke={swordsman:{id:"swordsman",heroId:"h1",tier:1,name:"Espadachim",shortName:"Espadachim",role:"Recruta \u2022 A\xE7o",emblem:"\u2694",emblemBg:"#1e40af",sprite:"swordsman",portrait:"swordsman",tagline:"Vers\xE1til e corajoso. Espada curta, broquel e golpes de empurr\xE3o.",bonusHp:0,bonusPm:0,bonusSpd:0,bonusJump:0,skills:["estocada","impacto","bastiao"],passiveId:"baluarte_juno",ultimateId:void 0,evolvesTo:["knight","templar"],recommendedStats:["str","vit"],statSynergyNote:"FOR eleva ATK/Colis\xE3o; VIT refor\xE7a HP e defesa de linha de frente.",accent:"#60a5fa"},knight:{id:"knight",heroId:"h1",tier:2,name:"Cavaleiro Sagrado",shortName:"Cavaleiro",role:"Guardi\xE3o \u2022 Lan\xE7a & Luz",emblem:"\u{1F6E1}",emblemBg:"#0369a1",sprite:"knight",portrait:"knight",tagline:"Vanguarda m\xF3vel de armadura alada. Alcance, investidas e Ring-Outs precisos.",bonusHp:28,bonusPm:1,bonusSpd:1,bonusJump:0,skills:["lanca_celeste","investida_solar","golpe_alado"],passiveId:"voto_cavaleiro",ultimateId:"egide_aurora",parentClassId:"swordsman",recommendedStats:["str","vit","int"],statSynergyNote:"Golpes h\xEDbridos de Luz usam 70% do maior ATK/MATK.",accent:"#38bdf8"},templar:{id:"templar",heroId:"h1",tier:2,name:"Templ\xE1rio",shortName:"Templ\xE1rio",role:"Paladino \u2022 \xC9gide Solar",emblem:"\u26E8",emblemBg:"#991b1b",sprite:"templar",portrait:"templar",tagline:"Basti\xE3o dourado com escudo-torre. Protege o esquadr\xE3o e consagra o terreno.",bonusHp:46,bonusPm:0,bonusSpd:0,bonusJump:0,skills:["escudo_juizo","consagracao","protecao_real"],passiveId:"egide_divina",ultimateId:"juizo_egide",parentClassId:"swordsman",recommendedStats:["vit","str","int"],statSynergyNote:"VIT maximiza HP/DEF; skills solares usam 70% do maior ATK/MATK.",accent:"#f59e0b"},archer_novice:{id:"archer_novice",heroId:"h2",tier:1,name:"Arqueiro",shortName:"Arqueiro",role:"Recruta \u2022 Arco",emblem:"\u{1F3F9}",emblemBg:"#166534",sprite:"archer-novice",portrait:"archer-novice",tagline:"Atirador \xE1gil com arco de ca\xE7a simples e bom controle de dist\xE2ncia.",bonusHp:0,bonusPm:0,bonusSpd:0,bonusJump:0,skills:["flecha_alta","tiro_repulsor","salto_acrobatico"],passiveId:"olho_altitude",ultimateId:void 0,evolvesTo:["hunter","druid"],recommendedStats:["dex","agi","luk"],statSynergyNote:"DES escala DIST e Cr\xEDtico; se evoluir para Druida, 75% de DIST vira ATK e MATK.",accent:"#4ade80"},hunter:{id:"hunter",heroId:"h2",tier:2,name:"Ca\xE7ador Real",shortName:"Ca\xE7ador",role:"Atirador \u2022 Vento",emblem:"\u{1F3F9}",emblemBg:"#15803d",sprite:"archer",portrait:"archer",tagline:"Mestre da altitude e de disparos perfurantes com grande mobilidade vertical.",bonusHp:18,bonusPm:0,bonusSpd:2,bonusJump:1,skills:["chuva_flechas","tiro_perfurante","marca_cacador"],passiveId:"mira_vento",ultimateId:"tempestade_plumas",parentClassId:"archer_novice",recommendedStats:["dex","agi","luk"],statSynergyNote:"Disparos escalam 100% com DIST (DES) e b\xF4nus de terreno alto.",accent:"#86efac"},druid:{id:"druid",heroId:"h2",tier:2,name:"Druida",shortName:"Druida",role:"Xam\xE3 \u2022 Metamorfose",emblem:"\u{1F43A}",emblemBg:"#065f46",sprite:"druid",portrait:"druid",tagline:"Alterna livremente entre Forma Humana, Lobo Espiritual e Urso Guardi\xE3o!",bonusHp:32,bonusPm:0,bonusSpd:1,bonusJump:1,skills:["forma_lobo","forma_urso","espinhos_juno","vigor_selvagem"],passiveId:"instinto_selvagem",ultimateId:"furia_fauna",parentClassId:"archer_novice",recommendedStats:["dex","int","str"],statSynergyNote:"Sintonia Selvagem: converte 75% de DIST (DES/Arco) em ATK e MATK; Feras usam o maior stat!",accent:"#34d399"},acolyte:{id:"acolyte",heroId:"h3",tier:1,name:"Novi\xE7a",shortName:"Novi\xE7a",role:"Recruta \u2022 F\xE9",emblem:"\u271A",emblemBg:"#0284c7",sprite:"acolyte",portrait:"acolyte",tagline:"Devota de luz simples que sustenta a equipe com curas e ondas sagradas.",bonusHp:0,bonusPm:0,bonusSpd:0,bonusJump:0,skills:["onda_solar","luz_curativa","bencao_celeste"],passiveId:"aura_celestial",ultimateId:void 0,evolvesTo:["priestess","monk"],recommendedStats:["int","vit"],statSynergyNote:"INT amplia curas e Luz; se evoluir para Monge, 75% de MATK converte em ATK.",accent:"#7dd3fc"},priestess:{id:"priestess",heroId:"h3",tier:2,name:"Sacerdotisa",shortName:"Sacerdotisa",role:"Celeste \u2022 Luz",emblem:"\u2726",emblemBg:"#a16207",sprite:"priestess",portrait:"priestess",tagline:"Or\xE1culo de Juno. Cura global, purifica\xE7\xE3o e feixes sagrados contra Harpias.",bonusHp:20,bonusPm:0,bonusSpd:1,bonusJump:0,skills:["julgamento_juno","prece_aurora","chama_sacra"],passiveId:"graca_juno",ultimateId:"halito_sol",parentClassId:"acolyte",recommendedStats:["int","vit","luk"],statSynergyNote:"INT potencializa todas as curas, feixes sagrados e dano elemental.",accent:"#fde047"},monk:{id:"monk",heroId:"h3",tier:2,name:"Monge Sagrado",shortName:"Monge",role:"Punho Sagrado \u2022 Combo",emblem:"\u270A",emblemBg:"#b45309",sprite:"monk",portrait:"monk",tagline:"Artista marcial veloz que atravessa o mapa e arremessa inimigos com palmas de luz.",bonusHp:38,bonusPm:1,bonusSpd:3,bonusJump:1,skills:["punho_vendaval","palma_espiritual","passo_relampago","meditacao_solar"],passiveId:"punho_zen",ultimateId:"cem_sois",parentClassId:"acolyte",recommendedStats:["str","int","agi"],statSynergyNote:"Ki Devoto: converte 75% de MATK (INT) em ATK; Punhos e Palmas escalam pelo maior stat!",accent:"#fb923c"},thief:{id:"thief",heroId:"h4",tier:1,name:"Gatuno",shortName:"Gatuno",role:"Recruta \u2022 Emboscada",emblem:"\u{1F5E1}",emblemBg:"#0f766e",sprite:"thief",portrait:"thief",tagline:"Batedor \xE1gil com salto alto, esquiva natural e adagas duplas fatais pelas costas.",bonusHp:0,bonusPm:0,bonusSpd:0,bonusJump:0,skills:["golpe_sombra","lanca_adaga","passo_fantasma"],passiveId:"instinto_ladino",ultimateId:void 0,evolvesTo:["assassin","corsair"],recommendedStats:["agi","dex","str"],statSynergyNote:"Dual Wield liberado; golpes usam o maior entre ATK/DIST (50% de DIST soma em ATK).",accent:"#2dd4bf"},assassin:{id:"assassin",heroId:"h4",tier:2,name:"Assassino",shortName:"Assassino",role:"Sombra \u2022 Cr\xEDtico & Veneno",emblem:"\u{1F977}",emblemBg:"#581c87",sprite:"assassin",portrait:"assassin",tagline:"Executa alvos isolados com l\xE2minas t\xF3xicas, fuma\xE7a t\xE1tica e b\xF4nus extremo nas costas.",bonusHp:16,bonusPm:1,bonusSpd:2,bonusJump:1,skills:["ataque_duplo","laminas_venenosas","bomba_fumaca"],passiveId:"olho_letal",ultimateId:"execucao_sombria",parentClassId:"thief",recommendedStats:["agi","str","luk"],statSynergyNote:"Skills Adaptativas aproveitam tanto FOR quanto DES + acertos cr\xEDticos pelas costas.",accent:"#c084fc"},corsair:{id:"corsair",heroId:"h4",tier:2,name:"Cors\xE1rio",shortName:"Cors\xE1rio",role:"Duelista \u2022 Arp\xE3o & P\xF3lvora",emblem:"\u2693",emblemBg:"#1e3a8a",sprite:"corsair",portrait:"corsair",tagline:"Usa Arp\xE3o dos C\xE9us para puxar Harpias da borda direto para barris explosivos e abismos!",bonusHp:28,bonusPm:0,bonusSpd:1,bonusJump:1,skills:["arpao_tatico","tiro_pistol","abordagem_audaz"],passiveId:"lei_corsario",ultimateId:"salva_canhao",parentClassId:"thief",recommendedStats:["str","dex","agi"],statSynergyNote:"Combina Pux\xE3o (Arp\xE3o) e Empurr\xE3o com escalamento Adaptativo de ATK/DIST.",accent:"#38bdf8"},mage:{id:"mage",heroId:"h5",tier:1,name:"Mago",shortName:"Mago",role:"Recruta \u2022 Arcano",emblem:"\u{1F52E}",emblemBg:"#3730a3",sprite:"mage",portrait:"mage",tagline:"Conjurador elemental de longo alcance com chamas cont\xEDnuas e rajadas que empurram.",bonusHp:0,bonusPm:0,bonusSpd:0,bonusJump:0,skills:["seta_ignea","rajada_arcana","escudo_runico"],passiveId:"manto_arcano",ultimateId:void 0,evolvesTo:["wizard","alchemist"],recommendedStats:["int","vit","luk"],statSynergyNote:"Todo arsenal escala 100% com INT (MATK) e Dano Elemental.",accent:"#818cf8"},wizard:{id:"wizard",heroId:"h5",tier:2,name:"Arcanista",shortName:"Arcanista",role:"Gr\xE3o-Mago \u2022 Trov\xE3o & Fogo",emblem:"\u26A1",emblemBg:"#4c1d95",sprite:"wizard",portrait:"wizard",tagline:"Devasta forma\xE7\xF5es inteiras com raios anti-a\xE9reos, meteoros e teleporte arcano.",bonusHp:16,bonusPm:0,bonusSpd:2,bonusJump:0,skills:["relampago_cadeia","meteoro_cinza","teleporte_arcano"],passiveId:"coracao_arcano",ultimateId:"cataclismo_juno",parentClassId:"mage",recommendedStats:["int","luk","vit"],statSynergyNote:"INT potencializa dano em \xE1rea, Cr\xEDtico m\xE1gico com SOR e b\xF4nus elemental.",accent:"#a78bfa"},alchemist:{id:"alchemist",heroId:"h5",tier:2,name:"Alquimista",shortName:"Alquimista",role:"Engenheiro \u2022 Barris & Elixires",emblem:"\u2697",emblemBg:"#065f46",sprite:"alchemist",portrait:"alchemist",tagline:"Planta Barris Explosivos no meio da arena para combos letais com toda a equipe!",bonusHp:26,bonusPm:0,bonusSpd:1,bonusJump:1,skills:["barril_alquimico","frasco_corrosivo","elixir_vital"],passiveId:"alquimia_viva",ultimateId:"grande_transmutacao",parentClassId:"mage",recommendedStats:["int","vit","dex"],statSynergyNote:"Frascos e Elixires escalam com MATK (INT); cria barris em qualquer tile vazio.",accent:"#10b981"}};function Da(r,e){if(e&&Ke[e]&&Ke[e].heroId===r)return Ke[e];let t=st[r]??"swordsman";return Ke[t]}function ro(r){let e=Ke[st[r]??"swordsman"],[t,a]=e.evolvesTo;return[Ke[t],Ke[a]]}var Pl={common:1,uncommon:1.25,rare:1.55,epic:1.9},Bl={common:0,uncommon:3,rare:6,epic:10},Dt={common:"Comum",uncommon:"Incomum",rare:"Raro",epic:"\xC9pico"},jt={common:"#cbd5e1",uncommon:"#4ade80",rare:"#60a5fa",epic:"#c084fc"},Al=new Set(["swordsman","knight","hunter","monk","thief","assassin","corsair"]);function on(r){return Al.has(r)}var ot={espada_curta:{id:"espada_curta",name:"Espada Curta de Ferro",icon:"\u2694",kind:"weapon1h",slot:"mainHand",allowedClasses:["swordsman","knight","templar"],desc:"L\xE2mina equilibrada padr\xE3o da guarda de Juno.",price:70,baseStats:{atk:8,def:1}},sabre_vento:{id:"sabre_vento",name:"Sabre dos Ventos",icon:"\u{1F5E1}",kind:"weapon1h",slot:"mainHand",allowedClasses:["swordsman","knight","hunter","monk","thief","corsair"],desc:"Sabre \xE1gil que impulsiona o in\xEDcio do combate (+1 PM no turno 1 e Esquiva).",price:115,baseStats:{atk:8,spd:1},specialStats:{evasionPct:4,turn1BonusPm:1}},adaga_falcao:{id:"adaga_falcao",name:"Adaga do Falc\xE3o",icon:"\u{1F52A}",kind:"weapon1h",slot:"mainHand",allowedClasses:["swordsman","knight","hunter","monk","thief","assassin","corsair"],desc:"L\xE2mina leve para m\xE3o secund\xE1ria, letal em flancos e costas.",price:120,baseStats:{atk:6,rangedAtk:4},specialStats:{critPct:6,backstabBonusPct:12}},adaga_sombra:{id:"adaga_sombra",name:"Adaga das Sombras",icon:"\u{1F5E1}",kind:"weapon1h",slot:"mainHand",allowedClasses:["thief","assassin","corsair"],desc:"L\xE2mina escura de batedor (+Cr\xEDtico e +15% Costas).",price:90,baseStats:{atk:7,rangedAtk:5},specialStats:{critPct:5,backstabBonusPct:15}},katar_carmesim:{id:"katar_carmesim",name:"Katar Carmesim",icon:"\u{1F977}",kind:"weapon1h",slot:"mainHand",allowedClasses:["thief","assassin"],desc:"Katar de assassinato (+10% Cr\xEDtico e +18% Costas).",price:165,baseStats:{atk:12,spd:1},specialStats:{critPct:10,backstabBonusPct:18}},orbe_alquimico:{id:"orbe_alquimico",name:"Orbe Arcano",icon:"\u{1F52E}",kind:"weapon1h",slot:"mainHand",allowedClasses:["mage","wizard","alchemist","acolyte","priestess"],desc:"Foco de cristal port\xE1til para empunhar com grim\xF3rio ou escudo.",price:85,baseStats:{matk:10},specialStats:{elemDmgPct:10}},clava_sol:{id:"clava_sol",name:"Ma\xE7a Solar",icon:"\u{1F528}",kind:"weapon1h",slot:"mainHand",allowedClasses:["swordsman","knight","templar","acolyte","priestess","monk"],desc:"Ma\xE7a consagrada (+15% Luz vs Voador e +1 KB corpo-a-corpo).",price:140,baseStats:{atk:8,matk:8},specialStats:{vsFlyingBonusPct:15,kbBonus:1}},cetro_juno:{id:"cetro_juno",name:"Cetro da Alvorada",icon:"\u{1FA84}",kind:"weapon1h",slot:"mainHand",allowedClasses:["acolyte","priestess","druid","mage","wizard","alchemist"],desc:"Cetro devoto que amplia curas e luz contra inimigos alados (+15% Luz vs Voador).",price:85,baseStats:{matk:10},specialStats:{healBonusPct:8,vsFlyingBonusPct:15}},punho_bronze:{id:"punho_bronze",name:"Manopla do Vendaval",icon:"\u{1F94A}",kind:"weapon1h",slot:"mainHand",allowedClasses:["monk","swordsman","knight"],desc:"Manopla marcial refor\xE7ada (+15% Colis\xE3o e +1 KB corpo-a-corpo).",price:135,baseStats:{atk:10},specialStats:{collisionBonusPct:15,kbBonus:1}},arco_caca:{id:"arco_caca",name:"Arco de Ca\xE7a",icon:"\u{1F3F9}",kind:"weapon2h",slot:"mainHand",allowedClasses:["archer_novice","hunter","druid"],desc:"Arco leve de madeira nobre para disparos precisos.",price:80,baseStats:{rangedAtk:10},specialStats:{critPct:2}},arco_vento:{id:"arco_vento",name:"Arco Recurvo dos Penhascos",icon:"\u{1F3F9}",kind:"weapon2h",slot:"mainHand",allowedClasses:["archer_novice","hunter"],desc:"Arco longo de precis\xE3o a\xE9rea (+15% vs Voador e +1 Salto).",price:155,baseStats:{rangedAtk:14},specialStats:{critPct:6,vsFlyingBonusPct:15,jump:1}},lanca_aurora:{id:"lanca_aurora",name:"Lan\xE7a da Aurora",icon:"\u{1F531}",kind:"weapon2h",slot:"mainHand",allowedClasses:["swordsman","knight","templar"],desc:"Lan\xE7a pesada sagrada (+15% Luz vs Voador e +15% Colis\xE3o).",price:165,baseStats:{atk:14,matk:8},specialStats:{vsFlyingBonusPct:15,collisionBonusPct:15}},montante_calcario:{id:"montante_calcario",name:"Montante de Calc\xE1rio",icon:"\u2694",kind:"weapon2h",slot:"mainHand",allowedClasses:["swordsman","knight","templar"],desc:"Espada pesada de duas m\xE3os (+1 KB corpo-a-corpo e +15% Colis\xE3o).",price:160,baseStats:{atk:16,maxHp:12},specialStats:{kbBonus:1,collisionBonusPct:15}},cajado_ancestral:{id:"cajado_ancestral",name:"Cajado Ancestral de Juno",icon:"\u2728",kind:"weapon2h",slot:"mainHand",allowedClasses:["acolyte","priestess","druid","mage","wizard","alchemist"],desc:"Cajado sagrado de duas m\xE3os (Regenera\xE7\xE3o +8 HP/t e +12% Dano Elemental/Cura).",price:170,baseStats:{matk:16,regenPerTurn:8},specialStats:{elemDmgPct:12,healBonusPct:12}},cajado_brasas:{id:"cajado_brasas",name:"Cajado das Brasas",icon:"\u{1F525}",kind:"weapon2h",slot:"mainHand",allowedClasses:["mage","wizard","alchemist"],desc:"Cajado de duas m\xE3os infundido com rubi (+MATK, +14% Dano Elemental e +F\xFAria).",price:110,baseStats:{matk:13},specialStats:{elemDmgPct:14,furyGainPct:8}},broquel_recruta:{id:"broquel_recruta",name:"Broquel de Recruta",icon:"\u{1F6E1}",kind:"shield",slot:"offHand",allowedClasses:["swordsman","knight","templar","acolyte","priestess","mage","alchemist","corsair"],desc:"Escudo leve que concede +12 Escudo inicial no combate.",price:65,baseStats:{def:4,startShield:12}},escudo_calcario:{id:"escudo_calcario",name:"Escudo de Calc\xE1rio",icon:"\u{1F6E1}",kind:"shield",slot:"offHand",allowedClasses:["swordsman","knight","templar","acolyte","priestess","mage","alchemist","corsair"],desc:"Escudo esculpido (+12 Escudo inicial e -15% dano de colis\xE3o).",price:110,baseStats:{def:6,mdef:4,startShield:12},specialStats:{collisionDmgRedPct:15}},egide_solar:{id:"egide_solar",name:"\xC9gide Solar",icon:"\u26E8",kind:"shield",slot:"offHand",allowedClasses:["knight","templar"],desc:"Escudo-torre dourado (+20 Escudo inicial e +15% Colis\xE3o).",price:160,baseStats:{def:8,mdef:6,maxHp:16,startShield:20},specialStats:{collisionBonusPct:15}},brigantina_ferro:{id:"brigantina_ferro",name:"Brigantina de Ferro",icon:"\u{1F9BA}",kind:"armor",slot:"armor",allowedClasses:["swordsman","knight","templar"],desc:"Armadura refor\xE7ada padr\xE3o da infantaria de Juno.",price:75,baseStats:{maxHp:12,def:4}},cota_alvorada:{id:"cota_alvorada",name:"Coura\xE7a da Alvorada",icon:"\u{1F9BA}",kind:"armor",slot:"armor",allowedClasses:["swordsman","knight","templar"],desc:"Placas solares consagradas (+12 Escudo inicial).",price:145,baseStats:{maxHp:20,def:6,mdef:4,startShield:12}},gibao_explorador:{id:"gibao_explorador",name:"Gib\xE3o do Explorador",icon:"\u{1F9E5}",kind:"armor",slot:"armor",allowedClasses:["archer_novice","hunter","druid","monk","thief","assassin","corsair"],desc:"Couro flex\xEDvel que favorece mobilidade e esquiva.",price:75,baseStats:{maxHp:8,def:2,spd:1},specialStats:{evasionPct:4}},manto_penhasco:{id:"manto_penhasco",name:"Manto dos Ventos",icon:"\u{1F9E3}",kind:"armor",slot:"armor",allowedClasses:["archer_novice","hunter","monk","thief","assassin","corsair"],desc:"Capa leve de batedor (+1 PM no turno 1, +1 Salto e +10% Terreno Alto).",price:145,baseStats:{maxHp:10,def:2},specialStats:{turn1BonusPm:1,jump:1,highGroundBonusPct:10}},tunica_novica:{id:"tunica_novica",name:"T\xFAnica Devota",icon:"\u{1F458}",kind:"armor",slot:"armor",allowedClasses:["acolyte","priestess","druid","monk","mage","wizard","alchemist"],desc:"Veste simples dos templos celestes.",price:75,baseStats:{maxHp:8,mdef:4},specialStats:{healBonusPct:6}},veste_oraculo:{id:"veste_oraculo",name:"Veste do Or\xE1culo Solar",icon:"\u{1F458}",kind:"armor",slot:"armor",allowedClasses:["acolyte","priestess","druid","mage","wizard","alchemist"],desc:"Manto cerimonial (Regenera\xE7\xE3o +8 HP/t e +10% ganho de F\xFAria).",price:150,baseStats:{maxHp:14,mdef:6,matk:4,regenPerTurn:8},specialStats:{furyGainPct:10}}},lo=new Set(["jump","maxPm","kbBonus","turn1BonusPm","spd"]);function la(r,e="common"){let t=ot[r];if(!t)return{};let a=Pl[e]??1,n=Bl[e]??0,i={};for(let[o,s]of Object.entries(t.baseStats))typeof s!="number"||s===0||(i[o]=lo.has(o)?s:Math.round(s*a));if(t.specialStats)for(let[o,s]of Object.entries(t.specialStats))typeof s!="number"||s===0||(lo.has(o)?i[o]=(i[o]??0)+s:i[o]=(i[o]??0)+s+n);return i}function ht(r,e){if(!r)return null;let t;if(e&&(Array.isArray(e)?t=e.find(n=>n.instanceId===r):"ownedEquipment"in e&&Array.isArray(e.ownedEquipment)?t=e.ownedEquipment.find(n=>n.instanceId===r):t=e[r]),t){let n=ot[t.defId];return n?{def:n,rarity:t.rarity,owned:t}:null}if(ot[r])return{def:ot[r],rarity:"common"};let a=r.split("__");if(a.length>=2&&ot[a[0]]){let n=a[1],i=n==="uncommon"||n==="rare"||n==="epic"||n==="common"?n:"common";return{def:ot[a[0]],rarity:i}}return null}function yn(r,e,t){if(!e.allowedClasses.includes(r))return{ok:!1,reason:"Classe incompat\xEDvel com este equipamento."};if(e.kind==="armor")return t&&t!=="armor"?{ok:!1,reason:"Armadura s\xF3 pode ser equipada no slot de Armadura."}:{ok:!0};if(e.kind==="shield")return t&&t!=="offHand"?{ok:!1,reason:"Escudo s\xF3 pode ser equipado na M\xE3o Secund\xE1ria."}:{ok:!0};if(e.kind==="weapon2h")return t&&t!=="mainHand"?{ok:!1,reason:"Arma de duas m\xE3os s\xF3 pode ser equipada na M\xE3o Principal."}:{ok:!0};let a=t??"mainHand";return a==="armor"?{ok:!1,reason:"Arma n\xE3o pode ser equipada no slot de Armadura."}:a==="offHand"&&!on(r)?{ok:!1,reason:"Esta classe n\xE3o pode empunhar duas armas (Dual Wield)."}:{ok:!0}}var co=["card_harpy_wind","card_harpy_claw","card_harpy_storm","card_stone_sentinel","card_harpy_queen"],Xe={card_harpy_wind:{id:"card_harpy_wind",name:"Carta Harpia Vento",subtitle:"Asas da Brisa",icon:"\u{1FAB6}",rarity:"uncommon",accent:"#a78bfa",desc:"Infunde agilidade a\xE9rea: +1 Vel, +4% Esquiva e +5% dano de terreno alto.",effects:{spd:1,evasionPct:4,highGroundBonusPct:5}},card_harpy_claw:{id:"card_harpy_claw",name:"Carta Harpia Garra",subtitle:"Corte Rasante",icon:"\u{1FA78}",rarity:"uncommon",accent:"#fb923c",desc:"Afia golpes oportunistas: +3 ATK, +3% Cr\xEDtico e +8% dano pelas costas.",effects:{atk:3,critPct:3,backstabBonusPct:8}},card_harpy_storm:{id:"card_harpy_storm",name:"Carta Harpia Tempestade",subtitle:"Centelha Celeste",icon:"\u26A1",rarity:"rare",accent:"#38bdf8",desc:"Amplifica artes sagradas e elementais: +4 MATK, +8% Dano Elemental e +8% F\xFAria.",effects:{matk:4,elemDmgPct:8,furyGainPct:8}},card_stone_sentinel:{id:"card_stone_sentinel",name:"Carta Sentinela de Calc\xE1rio",subtitle:"Basti\xE3o Antigo",icon:"\u{1FAA8}",rarity:"common",accent:"#94a3b8",desc:"Estabiliza a postura em penhascos: +12 HP, +2 DEF e -10% dano de colis\xE3o.",effects:{maxHp:12,def:2,collisionDmgRedPct:10}},card_harpy_queen:{id:"card_harpy_queen",name:"Carta Harpia Rainha",subtitle:"Coroa do Abismo",icon:"\u{1F451}",rarity:"epic",accent:"#f43f5e",desc:"Rel\xEDquia real: +15 HP, +4 ATK/MATK/Dist, +10% Luz vs Voador e +10% Colis\xE3o.",effects:{maxHp:15,atk:4,matk:4,rangedAtk:4,vsFlyingBonusPct:10,collisionBonusPct:10}}};function ss(r,e,t){return[{id:"h1",name:"Cavaleiro Sagrado",lvl:1,team:"hero",role:"Guardi\xE3o \u2022 Luz",emblem:"\u{1F6E1}",emblemBg:"#0369a1",sprite:"knight",x:r[0],y:r[1],facing:"E",maxHp:145,maxPa:3,maxPm:4,spd:13,jump:1,flying:!1,skills:["estocada","impacto","investida_solar","bastiao"],passiveId:"baluarte_juno",ultimateId:"egide_aurora"},{id:"h2",name:"Arqueiro Real",lvl:1,team:"hero",role:"Atirador \u2022 Vento",emblem:"\u{1F3F9}",emblemBg:"#15803d",sprite:"archer",x:e[0],y:e[1],facing:"E",maxHp:105,maxPa:3,maxPm:4,spd:16,jump:2,flying:!1,skills:["flecha_alta","tiro_repulsor","chuva_flechas","salto_acrobatico"],passiveId:"olho_altitude",ultimateId:"tempestade_plumas"},{id:"h3",name:"Sacerdotisa",lvl:1,team:"hero",role:"Celeste \u2022 Luz",emblem:"\u271A",emblemBg:"#a16207",sprite:"priestess",x:t[0],y:t[1],facing:"E",maxHp:100,maxPa:3,maxPm:4,spd:14,jump:1,flying:!1,skills:["onda_solar","luz_curativa","julgamento_juno","bencao_celeste"],passiveId:"aura_celestial",ultimateId:"halito_sol"}]}var je=[{id:"cliff-of-harpies",number:1,name:"Penhasco das Harpias",subtitle:"Cen\xE1rio Ilustrado \u2022 Eleva\xE7\xE3o 3D",theme:"morning",turnLimit:15,gridSize:10,skyBackgroundUrl:"./assets/bg/sky-clouds-juno.jpg",paintedBackdrop:{imageUrl:"./assets/bg/stage1-penhasco-clean.jpg",imageAspect:16/9,originU:.4768,originV:.3178,vxU:.0412,vxV:.0282,vyU:-.0434,vyV:.0318,dzV:-.095,fitMode:"cover",floorScale:1,floorOffsetX:0,floorOffsetY:0,floorOpacity:1,elevOffsets:{},tileHeightOffsets:{},waterfallSpot:{u:.49,v:.91,widthU:.075}},blockedTiles:[],elevMap:[[-1,-1,-1,-1,-1,-1,0,0,-1,-1],[-1,2,2,-1,0,0,0,0,0,-1],[2,2,2,-1,0,0,0,0,0,-1],[2,2,2,-1,0,0,0,0,0,-1],[2,2,2,1,0,0,0,0,-1,-1],[2,2,1,1,0,0,0,0,-1,-1],[-1,-1,1,1,0,0,0,0,-1,-1],[-1,-1,-1,0,0,0,0,-1,-1,-1],[-1,-1,-1,-1,0,0,-1,-1,-1,-1],[-1,-1,-1,-1,-1,0,-1,-1,-1,-1]],waterTiles:[],bridges:[],stairs:[],walls:[],vines:[],waterfallEdges:[],props:{"3,7":"crate","4,7":"barrel","5,7":"crate","7,4":"barrel-explosive"},maxDeploy:3,deployTiles:[{x:2,y:5},{x:2,y:2},{x:4,y:2},{x:1,y:3},{x:1,y:4},{x:3,y:5}],spawns:[...ss([2,5],[2,2],[4,2]),{id:"e1",name:"Harpia Vento",lvl:1,team:"enemy",role:"Voador \u2022 Vento",emblem:"\u{1FAB6}",emblemBg:"#7e22ce",sprite:"harpy-wind",x:6,y:4,facing:"W",maxHp:82,maxPa:2,maxPm:3,spd:12,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e2",name:"Harpia Garra",lvl:2,team:"enemy",role:"Voador \u2022 Fera",emblem:"\u{1FAB6}",emblemBg:"#9a3412",sprite:"harpy-claw",x:7,y:2,facing:"W",maxHp:88,maxPa:2,maxPm:3,spd:15,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e3",name:"Harpia Rainha",lvl:3,team:"enemy",role:"Mini-Boss \u2022 Voador",emblem:"\u{1F451}",emblemBg:"#991b1b",sprite:"harpy-queen",x:8,y:1,facing:"W",maxHp:138,maxPa:2,maxPm:3,spd:10,jump:2,flying:!0,isBoss:!0,skills:["rajada_real","garras"]}]},{id:"broken-wind-bridge",number:2,name:"Ponte dos Ventos",subtitle:"Pontes G\xEAmeas \u2022 C\xE9u Nublado",theme:"breezy",turnLimit:20,gridSize:12,skyBackgroundUrl:"./assets/bg/sky-breezy-juno.jpg",paintedBackdrop:{imageUrl:"./assets/bg/stage2-ponte-clean.jpg",imageAspect:16/9,originU:.528,originV:.042,vxU:.056,vxV:.043,vyU:-.053,vyV:.046,dzV:-.046,fitMode:"cover",floorScale:1,floorOffsetX:0,floorOffsetY:0,floorOpacity:1,elevOffsets:{},tileHeightOffsets:{"5,5":-.012,"5,6":-.018,"5,7":-.01,"2,2":-.022},waterfallSpot:{u:.915,v:.62,widthU:.085}},blockedTiles:[],elevMap:[[-1,-1,2,2,2,-1,-1,-1,-1,-1,-1,-1],[-1,-1,2,2,2,-1,-1,-1,-1,-1,-1,-1],[-1,-1,1,1,1,1,-1,-1,-1,-1,-1,-1],[-1,-1,1,1,1,1,1,-1,-1,-1,-1,-1],[-1,-1,1,1,1,1,1,-1,-1,-1,-1,-1],[-1,-1,0,-1,-1,0,-1,-1,-1,-1,-1,-1],[-1,-1,0,-1,-1,0,-1,-1,-1,-1,-1,-1],[-1,-1,0,-1,-1,0,-1,-1,-1,-1,-1,-1],[-1,-1,0,0,-1,0,-1,-1,-1,-1,-1,-1],[-1,0,0,0,0,0,0,-1,-1,-1,-1,-1],[-1,0,0,0,0,0,0,-1,-1,-1,-1,-1],[-1,-1,0,0,0,0,0,-1,-1,-1,-1,-1]],waterTiles:[],bridges:[{x:2,y:5,axis:"y",style:"wood"},{x:2,y:6,axis:"y",style:"wood"},{x:2,y:7,axis:"y",style:"wood"},{x:5,y:5,axis:"y",style:"stone"},{x:5,y:6,axis:"y",style:"stone"},{x:5,y:7,axis:"y",style:"stone"}],stairs:[],walls:[],vines:[],waterfallEdges:[],props:{"2,4":"barrel-explosive","3,4":"barrel-explosive","5,4":"barrel-explosive","6,4":"barrel","3,9":"crate","4,9":"shrine"},maxDeploy:3,deployTiles:[{x:5,y:9},{x:2,y:10},{x:4,y:10},{x:3,y:10},{x:6,y:10},{x:2,y:9}],spawns:[...ss([5,9],[2,10],[4,10]),{id:"e1",name:"Harpia Vento",lvl:3,team:"enemy",role:"Voador \u2022 Vento",emblem:"\u{1FAB6}",emblemBg:"#7e22ce",sprite:"harpy-wind",x:2,y:3,facing:"S",maxHp:88,maxPa:2,maxPm:4,spd:15,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e2",name:"Harpia Garra",lvl:3,team:"enemy",role:"Voador \u2022 Fera",emblem:"\u{1FAB6}",emblemBg:"#9a3412",sprite:"harpy-claw",x:5,y:3,facing:"S",maxHp:94,maxPa:2,maxPm:4,spd:14,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e3",name:"Harpia Garra",lvl:3,team:"enemy",role:"Voador \u2022 Fera",emblem:"\u{1FAB6}",emblemBg:"#9a3412",sprite:"harpy-claw",x:4,y:3,facing:"S",maxHp:94,maxPa:2,maxPm:4,spd:12,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e4",name:"Harpia Vento",lvl:3,team:"enemy",role:"Voador \u2022 Vento",emblem:"\u{1FAB6}",emblemBg:"#7e22ce",sprite:"harpy-wind",x:6,y:3,facing:"S",maxHp:88,maxPa:2,maxPm:4,spd:11,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e5",name:"Harpia Tempestade",lvl:4,team:"enemy",role:"Elite \u2022 Raio",emblem:"\u26A1",emblemBg:"#1d4ed8",sprite:"harpy-storm",x:3,y:2,facing:"S",maxHp:116,maxPa:2,maxPm:3,spd:17,jump:2,flying:!0,skills:["raio_borrasca","garras"]},{id:"e6",name:"Soberana Tempestade",lvl:5,team:"enemy",role:"Mini-Boss \u2022 Raio",emblem:"\u{1F451}",emblemBg:"#1e3a8a",sprite:"harpy-storm",x:2,y:2,facing:"S",maxHp:146,maxPa:2,maxPm:3,spd:9,jump:2,flying:!0,isBoss:!0,skills:["raio_borrasca","rajada_real"]}]},{id:"shattered-sky-altar",number:3,name:"Altar do C\xE9u Partido",subtitle:"Zigurate Celestial \u2022 P\xF4r do Sol",theme:"sunset",turnLimit:22,gridSize:12,skyBackgroundUrl:"./assets/bg/sky-sunset-juno.jpg",paintedBackdrop:{imageUrl:"./assets/bg/stage3-altar-clean.jpg",imageAspect:16/9,originU:.595,originV:.315,vxU:.048,vxV:.0305,vyU:-.0415,vyV:.0335,dzV:-.072,fitMode:"cover",floorScale:1,floorOffsetX:0,floorOffsetY:0,floorOpacity:1,elevOffsets:{},tileHeightOffsets:{"2,4":-.036,"3,4":-.036,"4,4":-.036,"2,8":-.036,"3,8":-.036,"4,8":-.036},waterfallSpot:{u:.855,v:.72,widthU:.068}},blockedTiles:[{x:3,y:1}],elevMap:[[-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1],[-1,2,2,2,2,2,-1,-1,-1,-1,-1,-1],[-1,2,2,2,2,2,-1,-1,-1,-1,-1,-1],[-1,2,2,2,2,2,-1,-1,-1,-1,-1,-1],[-1,-1,1,1,1,-1,-1,-1,-1,-1,-1,-1],[-1,1,1,1,1,1,-1,-1,-1,-1,-1,-1],[-1,1,1,1,1,1,-1,-1,-1,-1,-1,-1],[-1,1,1,1,1,1,-1,-1,-1,-1,-1,-1],[-1,-1,0,0,0,-1,-1,-1,-1,-1,-1,-1],[-1,0,0,0,0,0,-1,-1,-1,-1,-1,-1],[-1,0,0,0,0,0,-1,-1,-1,-1,-1,-1],[-1,0,0,0,0,0,-1,-1,-1,-1,-1,-1]],waterTiles:[],bridges:[],stairs:[],walls:[],vines:[],waterfallEdges:[],props:{"3,5":"barrel-explosive","3,6":"barrel-explosive","1,6":"barrel-explosive","5,6":"barrel-explosive","2,9":"shrine","4,9":"crate","4,2":"barrel"},maxDeploy:3,deployTiles:[{x:3,y:9},{x:1,y:10},{x:5,y:10},{x:2,y:10},{x:4,y:10},{x:3,y:11}],spawns:[...ss([3,9],[1,10],[5,10]),{id:"e1",name:"Guarda Vento",lvl:4,team:"enemy",role:"Voador \u2022 Vento",emblem:"\u{1FAB6}",emblemBg:"#7e22ce",sprite:"harpy-wind",x:2,y:6,facing:"S",maxHp:96,maxPa:2,maxPm:4,spd:15,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e2",name:"Guarda Garra",lvl:4,team:"enemy",role:"Voador \u2022 Fera",emblem:"\u{1FAB6}",emblemBg:"#9a3412",sprite:"harpy-claw",x:4,y:6,facing:"S",maxHp:102,maxPa:2,maxPm:4,spd:14,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e3",name:"Guarda Tempestade",lvl:5,team:"enemy",role:"Elite \u2022 Raio",emblem:"\u26A1",emblemBg:"#1d4ed8",sprite:"harpy-storm",x:2,y:5,facing:"S",maxHp:118,maxPa:2,maxPm:3,spd:17,jump:2,flying:!0,skills:["raio_borrasca","garras"]},{id:"e4",name:"Guarda Tempestade",lvl:5,team:"enemy",role:"Elite \u2022 Raio",emblem:"\u26A1",emblemBg:"#1d4ed8",sprite:"harpy-storm",x:4,y:5,facing:"S",maxHp:118,maxPa:2,maxPm:3,spd:12,jump:2,flying:!0,skills:["raio_borrasca","garras"]},{id:"e5",name:"Guarda Vento",lvl:4,team:"enemy",role:"Voador \u2022 Vento",emblem:"\u{1FAB6}",emblemBg:"#7e22ce",sprite:"harpy-wind",x:1,y:3,facing:"S",maxHp:96,maxPa:2,maxPm:4,spd:11,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e6",name:"Guarda Garra",lvl:4,team:"enemy",role:"Voador \u2022 Fera",emblem:"\u{1FAB6}",emblemBg:"#9a3412",sprite:"harpy-claw",x:5,y:3,facing:"S",maxHp:102,maxPa:2,maxPm:4,spd:10,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e7",name:"Matriarca Rainha",lvl:6,team:"enemy",role:"BOSS \u2022 Soberana",emblem:"\u{1F451}",emblemBg:"#7f1d1d",sprite:"harpy-queen",x:3,y:2,facing:"S",maxHp:196,maxPa:3,maxPm:4,spd:9,jump:2,flying:!0,isBoss:!0,skills:["rajada_real","raio_borrasca","garras"]}]}];var Kt=["str","agi","vit","int","dex","luk"],po={str:{key:"str",label:"For\xE7a",short:"FOR",desc:"+2 ATK Melee, +1 HP, +1% Colis\xE3o por ponto"},agi:{key:"agi",label:"Agilidade",short:"AGI",desc:"+1.5% Esquiva por ponto, +1 Vel a cada 3 pts"},vit:{key:"vit",label:"Vitalidade",short:"VIT",desc:"+3 HP, +1 DEF por ponto, +1 DEFM a cada 2 pts"},int:{key:"int",label:"Intelig\xEAncia",short:"INT",desc:"+2 MATK, +1 DEFM, +1% Elem e +1% Cura por ponto"},dex:{key:"dex",label:"Destreza",short:"DES",desc:"+2 ATK Dist\xE2ncia, +0.5 ATK/Cr\xEDtico, +Vel a cada 4 pts"},luk:{key:"luk",label:"Sorte",short:"SOR",desc:"+1% Cr\xEDtico, +1% F\xFAria, +0.5% Esquiva, +1 ATK/MATK/Dist a cada 3 pts"}},jl={h1:{str:9,agi:4,vit:8,int:2,dex:3,luk:2},h2:{str:3,agi:8,vit:3,int:3,dex:9,luk:2},h3:{str:2,agi:4,vit:6,int:9,dex:4,luk:3},h4:{str:6,agi:9,vit:3,int:2,dex:6,luk:6},h5:{str:2,agi:4,vit:4,int:10,dex:4,luk:4}},xn={h1:{maxHp:145,maxPa:3,maxPm:4,spd:13,jump:1},h2:{maxHp:105,maxPa:3,maxPm:4,spd:16,jump:2},h3:{maxHp:100,maxPa:3,maxPm:4,spd:14,jump:1},h4:{maxHp:98,maxPa:3,maxPm:5,spd:17,jump:2},h5:{maxHp:94,maxPa:3,maxPm:4,spd:13,jump:1}};function wt(r){let e=jl[r];return e?{...e}:{str:5,agi:5,vit:5,int:5,dex:5,luk:5}}function Ll(r){let e=Math.max(0,Math.floor(r.str||0)),t=Math.max(0,Math.floor(r.agi||0)),a=Math.max(0,Math.floor(r.vit||0)),n=Math.max(0,Math.floor(r.int||0)),i=Math.max(0,Math.floor(r.dex||0)),o=Math.max(0,Math.floor(r.luk||0));return{maxHp:a*3+e,atk:e*2+Math.floor(i/2)+Math.floor(o/3),matk:n*2+Math.floor(o/3),rangedAtk:i*2+Math.floor(o/3),def:a,mdef:n+Math.floor(a/2),spd:Math.floor(t/3)+Math.floor(i/4),critPct:o+Math.floor(i/2),evasionPct:Math.floor(t*1.5)+Math.floor(o/2),collisionBonusPct:e,elemDmgPct:n,healBonusPct:n,furyGainPct:o}}function vn(r,e,t=1){r.maxHp+=e.maxHp??0,r.atk+=Math.round((e.atk??0)*t),r.matk+=Math.round((e.matk??0)*t),r.rangedAtk+=Math.round((e.rangedAtk??0)*t),r.def+=e.def??0,r.mdef+=e.mdef??0,r.spd+=e.spd??0,r.jump+=e.jump??0,r.maxPm+=e.maxPm??0,r.critPct+=e.critPct??0,r.evasionPct+=e.evasionPct??0,r.collisionBonusPct+=e.collisionBonusPct??0,r.vsFlyingBonusPct+=e.vsFlyingBonusPct??0,r.elemDmgPct+=e.elemDmgPct??0,r.healBonusPct+=e.healBonusPct??0,r.furyGainPct+=e.furyGainPct??0,r.startShield+=e.startShield??0,r.regenPerTurn+=e.regenPerTurn??0,r.kbBonus+=e.kbBonus??0,r.backstabBonusPct+=e.backstabBonusPct??0,r.highGroundBonusPct+=e.highGroundBonusPct??0,r.collisionDmgRedPct+=e.collisionDmgRedPct??0,r.turn1BonusPm+=e.turn1BonusPm??0}function Lt(r,e,t,a){let n=xn[r]??{maxHp:110,maxPa:3,maxPm:4,spd:13,jump:1},i=Da(r,e.classId),o=Math.max(0,(e.level??1)-1)*10,s={maxHp:(t?.maxHp??n.maxHp)+o+(i?.bonusHp??0),atk:0,matk:0,rangedAtk:0,def:0,mdef:0,spd:(t?.spd??n.spd)+(i?.bonusSpd??0),jump:(t?.jump??n.jump)+(i?.bonusJump??0),maxPm:(t?.maxPm??n.maxPm)+(i?.bonusPm??0),critPct:0,evasionPct:0,collisionBonusPct:0,vsFlyingBonusPct:0,elemDmgPct:0,healBonusPct:0,furyGainPct:0,startShield:0,regenPerTurn:0,kbBonus:0,backstabBonusPct:0,highGroundBonusPct:0,collisionDmgRedPct:0,turn1BonusPm:0},l=e.roStats??wt(r);vn(s,Ll(l));let c=ht(e.equipped?.mainHand,a),d=ht(e.equipped?.offHand,a),p=ht(e.equipped?.armor,a),m=c?.def.kind==="weapon1h"&&d?.def.kind==="weapon1h";c&&vn(s,la(c.def.id,c.rarity),1),d&&vn(s,la(d.def.id,d.rarity),m?.5:1),p&&vn(s,la(p.def.id,p.rarity),1);let h=(e.equippedCards??[]).slice(0,3);for(let f of h){if(!f)continue;let g=Xe[f];g&&vn(s,g.effects,1)}if(i.id==="druid"){let f=Math.round(s.rangedAtk*.75);s.atk+=f,s.matk+=f}else if(i.id==="monk"){let f=Math.round(s.matk*.75);s.atk+=f}else if(i.id==="thief"||i.id==="assassin"||i.id==="corsair"){let f=Math.round(s.rangedAtk*.5);s.atk+=f}return s.maxHp=Math.max(1,s.maxHp),s.maxPm=Math.max(1,s.maxPm),s.spd=Math.max(1,s.spd),s.jump=Math.max(1,s.jump),s.collisionDmgRedPct=Math.min(80,Math.max(0,s.collisionDmgRedPct)),s}function uo(r,e,t,a,n){let i=wt(r),o=e.roStats??i,s=Lt(r,e,a,n),l=Lt(r,{...e,roStats:t},a,n),c={};for(let h of Object.keys(s))c[h]=l[h]-s[h];let d=0,p=!0;for(let h of Kt){let f=t[h];(!Number.isFinite(f)||Math.floor(f)!==f||f<i[h])&&(p=!1),d+=(f||0)-(o[h]||0)}let m=(e.statPoints??0)-d;return m<0&&(p=!1),{current:s,next:l,deltas:c,pointsCost:d,remainingPoints:m,valid:p}}var os="cronicas-de-juno-save-v1",Sn=3,Fe=5,fo=5,go=3,Hl=150,rn="cliff-of-harpies",da={h1:"guardian",h2:"tactical",h3:"support",h4:"aggressive",h5:"tactical"},bo=new Set(["aggressive","tactical","guardian","support"]),$l={h1:{mainHand:"espada_curta__common__h1",offHand:"broquel_recruta__common__h1",armor:"brigantina_ferro__common__h1"},h2:{mainHand:"arco_caca__common__h2",offHand:null,armor:"gibao_explorador__common__h2"},h3:{mainHand:"cetro_juno__common__h3",offHand:null,armor:"tunica_novica__common__h3"},h4:{mainHand:"adaga_sombra__common__h4",offHand:"adaga_falcao__common__h4_off",armor:"gibao_explorador__common__h4"},h5:{mainHand:"cajado_brasas__common__h5",offHand:null,armor:"tunica_novica__common__h5"}};function yo(){return[{instanceId:"espada_curta__common__h1",defId:"espada_curta",rarity:"common"},{instanceId:"broquel_recruta__common__h1",defId:"broquel_recruta",rarity:"common"},{instanceId:"brigantina_ferro__common__h1",defId:"brigantina_ferro",rarity:"common"},{instanceId:"arco_caca__common__h2",defId:"arco_caca",rarity:"common"},{instanceId:"gibao_explorador__common__h2",defId:"gibao_explorador",rarity:"common"},{instanceId:"cetro_juno__common__h3",defId:"cetro_juno",rarity:"common"},{instanceId:"tunica_novica__common__h3",defId:"tunica_novica",rarity:"common"},{instanceId:"adaga_sombra__common__h4",defId:"adaga_sombra",rarity:"common"},{instanceId:"adaga_falcao__common__h4_off",defId:"adaga_falcao",rarity:"common"},{instanceId:"gibao_explorador__common__h4",defId:"gibao_explorador",rarity:"common"},{instanceId:"cajado_brasas__common__h5",defId:"cajado_brasas",rarity:"common"},{instanceId:"tunica_novica__common__h5",defId:"tunica_novica",rarity:"common"},{instanceId:"sabre_vento__uncommon__chest1",defId:"sabre_vento",rarity:"uncommon"},{instanceId:"escudo_calcario__common__chest2",defId:"escudo_calcario",rarity:"common"},{instanceId:"manto_penhasco__uncommon__chest3",defId:"manto_penhasco",rarity:"uncommon"}]}function ln(r){return 100+Math.max(0,r-1)*40}function Dl(r){let e=zn[r]??{};return Object.entries(e).filter(([,t])=>t>=1).map(([t])=>t).slice(0,Fe)}function Sa(){let r={};for(let e of Object.keys(zn)){let t=$l[e]??{mainHand:null,offHand:null,armor:null};r[e]={level:1,xp:0,statPoints:fo,roStats:wt(e),skillPoints:2,skills:{...zn[e]},equippedSkills:Dl(e),equipped:{...t},equippedCards:[null,null,null],aiRole:da[e]??"tactical",classId:st[e]}}return{version:1,gold:Hl,unlockedStages:[rn],completedStages:[],bestRanks:{},ownedEquipment:yo(),ownedCards:{card_stone_sentinel:1,card_harpy_wind:1},heroes:r}}function vo(r,e){let t=r.heroes[e];if(!t)return;let a=t.classId??st[e];t.equipped||(t.equipped={mainHand:null,offHand:null,armor:null});let n=["mainHand","offHand","armor"];for(let o of n){let s=t.equipped[o];if(!s)continue;let l=ht(s,r.ownedEquipment);(!l||!yn(a,l.def,o).ok)&&(t.equipped[o]=null)}ht(t.equipped.mainHand,r.ownedEquipment)?.def.kind==="weapon2h"&&(t.equipped.offHand=null)}function xo(){try{if(typeof localStorage>"u")return Sa();let r=localStorage.getItem(os);if(!r)return Sa();let e=JSON.parse(r);if(!e||e.version!==1||!e.heroes)return Sa();let t=Sa();if(typeof e.gold=="number"&&Number.isFinite(e.gold)&&(t.gold=Math.max(0,Math.floor(e.gold))),Array.isArray(e.ownedEquipment)){let n=e.ownedEquipment.filter(i=>!!(i&&typeof i.instanceId=="string"&&typeof i.defId=="string"&&ot[i.defId]&&(i.rarity==="common"||i.rarity==="uncommon"||i.rarity==="rare"||i.rarity==="epic")));n.length>0&&(t.ownedEquipment=n.map(i=>({...i})));for(let i of yo())(i.instanceId.endsWith("__h4")||i.instanceId.endsWith("__h4_off")||i.instanceId.endsWith("__h5"))&&!t.ownedEquipment.some(o=>o.instanceId===i.instanceId)&&t.ownedEquipment.push(i)}if(e.ownedCards&&typeof e.ownedCards=="object"){t.ownedCards={};for(let[n,i]of Object.entries(e.ownedCards))Xe[n]&&typeof i=="number"&&i>0&&(t.ownedCards[n]=Math.floor(i))}for(let n of Object.keys(t.heroes)){let i=e.heroes[n];if(!i)continue;let o=wt(n),s={...o};if(i.roStats&&typeof i.roStats=="object")for(let h of Kt){let f=i.roStats[h];typeof f=="number"&&Number.isFinite(f)&&(s[h]=Math.max(o[h],Math.floor(f)))}let l={...t.heroes[n].skills};if(i.skills&&typeof i.skills=="object")for(let[h,f]of Object.entries(i.skills))typeof f=="number"&&(l[h]=Math.max(0,Math.min(Sn,Math.floor(f))));let c=Object.entries(l).filter(([h,f])=>f>=1&&be[h]&&!be[h].isUltimate).map(([h])=>h).slice(0,Fe),d=Array.isArray(i.equippedSkills)?Array.from(new Set(i.equippedSkills.filter(h=>typeof h=="string"&&!!be[h]&&!be[h].isUltimate&&(l[h]??0)>=1))).slice(0,Fe):c,p=i.equipped?{mainHand:typeof i.equipped.mainHand=="string"?i.equipped.mainHand:null,offHand:typeof i.equipped.offHand=="string"?i.equipped.offHand:null,armor:typeof i.equipped.armor=="string"?i.equipped.armor:null}:{...t.heroes[n].equipped},m=Array.isArray(i.equippedCards)?[typeof i.equippedCards[0]=="string"&&Xe[i.equippedCards[0]]?i.equippedCards[0]:null,typeof i.equippedCards[1]=="string"&&Xe[i.equippedCards[1]]?i.equippedCards[1]:null,typeof i.equippedCards[2]=="string"&&Xe[i.equippedCards[2]]?i.equippedCards[2]:null]:[null,null,null];t.heroes[n]={level:Math.max(1,Math.floor(i.level||1)),xp:Math.max(0,Math.floor(i.xp||0)),statPoints:typeof i.statPoints=="number"&&Number.isFinite(i.statPoints)?Math.max(0,Math.floor(i.statPoints)):fo+Math.max(0,Math.floor(i.level||1)-1)*go,roStats:s,skillPoints:Math.max(0,Math.floor(i.skillPoints||0)),skills:l,equippedSkills:d,equipped:p,equippedCards:m,aiRole:i.aiRole&&bo.has(i.aiRole)?i.aiRole:da[n]??"tactical",classId:i.classId&&Ke[i.classId]?.heroId===n?i.classId:st[n]},vo(t,n)}t.completedStages=Array.isArray(e.completedStages)?[...e.completedStages]:[],t.bestRanks=e.bestRanks&&typeof e.bestRanks=="object"?{...e.bestRanks}:{};let a=new Set([rn]);if(Array.isArray(e.unlockedStages))for(let n of e.unlockedStages)typeof n=="string"&&n.trim()&&a.add(n);for(let n of t.completedStages){a.add(n);let i=je.findIndex(o=>o.id===n);i>=0&&i+1<je.length&&a.add(je[i+1].id)}if(t.unlockedStages=Array.from(a),Array.isArray(e.lastDeployment)){let n=e.lastDeployment.filter(i=>!!(i&&typeof i.heroId=="string"&&t.heroes[i.heroId]&&typeof i.x=="number"&&Number.isFinite(i.x)&&typeof i.y=="number"&&Number.isFinite(i.y)));n.length>0&&(t.lastDeployment=n.map(i=>({heroId:i.heroId,x:Math.floor(i.x),y:Math.floor(i.y),...typeof i.layerId=="string"&&i.layerId?{layerId:i.layerId}:{}})))}return t}catch{return Sa()}}function ze(r){try{if(typeof localStorage>"u")return;localStorage.setItem(os,JSON.stringify(r))}catch{}}function So(){try{return typeof localStorage>"u"?!1:!!localStorage.getItem(os)}catch{return!1}}function ko(r,e){r.lastDeployment=e.map(t=>({heroId:t.heroId,x:t.x,y:t.y,...t.layerId?{layerId:t.layerId}:{}})),ze(r)}function wo(){let r=Sa();return ze(r),r}function To(r,e,t){let a=r.heroes[e];return!a||!bo.has(t)?!1:(a.aiRole=t,ze(r),!0)}function Mo(r,e,t){let a=r.heroes[e];if(!a)return{ok:!1,reason:"Her\xF3i n\xE3o encontrado."};let n=wt(e),i=a.roStats??n,o=0;for(let s of Kt){let l=t[s];if(!Number.isFinite(l)||Math.floor(l)!==l)return{ok:!1,reason:"Valor de atributo inv\xE1lido."};if(l<n[s])return{ok:!1,reason:`Atributo ${s.toUpperCase()} n\xE3o pode ficar abaixo do valor base (${n[s]}).`};o+=l-i[s]}return o>a.statPoints?{ok:!1,reason:"Pontos de atributo insuficientes."}:(a.roStats={...t},a.statPoints-=o,ze(r),{ok:!0})}function Eo(r,e){let t=r.heroes[e];if(!t)return!1;let a=wt(e),n=t.roStats??a,i=0;for(let o of Kt)i+=Math.max(0,(n[o]??a[o])-a[o]);return t.roStats={...a},t.statPoints=(t.statPoints??0)+i,ze(r),!0}function kn(r,e){for(let[t,a]of Object.entries(r.heroes))if(a.equipped){for(let n of["mainHand","offHand","armor"])if(a.equipped[n]===e)return{heroId:t,slot:n}}return null}function Co(r,e,t,a){let n=r.heroes[e];if(!n)return{ok:!1,reason:"Her\xF3i n\xE3o encontrado."};let i=r.ownedEquipment?.find(p=>p.instanceId===t);if(!i)return{ok:!1,reason:"Equipamento n\xE3o encontrado no invent\xE1rio."};let o=ot[i.defId];if(!o)return{ok:!1,reason:"Defini\xE7\xE3o de equipamento inv\xE1lida."};let s=n.classId??st[e],l=o.kind==="armor"?"armor":o.kind==="shield"?"offHand":o.kind==="weapon2h"?"mainHand":a??"mainHand",c=yn(s,o,a??l);if(!c.ok)return c;n.equipped||(n.equipped={mainHand:null,offHand:null,armor:null});let d=kn(r,t);return d&&(r.heroes[d.heroId].equipped[d.slot]=null),o.kind==="weapon2h"?(n.equipped.mainHand=t,n.equipped.offHand=null):l==="offHand"?(ht(n.equipped.mainHand,r.ownedEquipment)?.def.kind==="weapon2h"&&(n.equipped.mainHand=null),n.equipped.offHand=t):n.equipped[l]=t,ze(r),{ok:!0}}function Io(r,e,t){let a=r.heroes[e];return a?(a.equipped||(a.equipped={mainHand:null,offHand:null,armor:null}),a.equipped[t]=null,ze(r),!0):!1}function _a(r,e,t){let a=0;for(let[n,i]of Object.entries(r.heroes)){let o=i.equippedCards??[];for(let s=0;s<3;s++)t&&t.heroId===n&&t.slotIndex===s||o[s]===e&&a++}return a}function Ro(r,e,t,a,n){let i=r.heroes[e];if(!i)return{ok:!1,reason:"Her\xF3i n\xE3o encontrado."};if(t!==0&&t!==1&&t!==2)return{ok:!1,reason:"Slot de carta inv\xE1lido."};if(!Xe[a])return{ok:!1,reason:"Carta desconhecida."};i.equippedCards||(i.equippedCards=[null,null,null]);let o=r.ownedCards?.[a]??0;if(o<=0)return{ok:!1,reason:"Carta n\xE3o dispon\xEDvel no invent\xE1rio."};let s=_a(r,a,{heroId:e,slotIndex:t});if(o>=s+1)return i.equippedCards[t]=a,ze(r),{ok:!0};if(n?.allowTransfer)for(let[l,c]of Object.entries(r.heroes)){if(l===e||!c.equippedCards)continue;let d=c.equippedCards.indexOf(a);if(d!==-1)return c.equippedCards[d]=null,i.equippedCards[t]=a,ze(r),{ok:!0}}return{ok:!1,reason:"Todas as c\xF3pias desta carta j\xE1 est\xE3o equipadas."}}function Po(r,e,t){let a=r.heroes[e];return!a||t!==0&&t!==1&&t!==2?!1:(a.equippedCards||(a.equippedCards=[null,null,null]),a.equippedCards[t]=null,ze(r),!0)}function Bo(r,e){let t=r.heroes[e];if(!t)return[];let a=Ke[st[e]??"swordsman"],n=Ke[t.classId??st[e]],i=[],o=s=>{s&&be[s]&&!be[s].isUltimate&&!i.includes(s)&&i.push(s)};a&&(a.skills.forEach(o),o(a.passiveId)),n&&n.id!==a?.id&&(n.skills.forEach(o),o(n.passiveId));for(let[s,l]of Object.entries(t.skills??{}))l>=1&&o(s);return i}function Ao(r,e,t){let a=r.heroes[e];if(!a)return{ok:!1,reason:"Her\xF3i n\xE3o encontrado."};let n=be[t];return!n||n.isUltimate?{ok:!1,reason:"Habilidade inv\xE1lida para loadout."}:(a.skills[t]??0)<1?{ok:!1,reason:"Habilidade ainda n\xE3o aprendida."}:(a.equippedSkills||(a.equippedSkills=[]),a.equippedSkills.includes(t)?{ok:!0}:a.equippedSkills.length>=Fe?{ok:!1,reason:`Limite m\xE1ximo de ${Fe} habilidades equipadas atingido.`}:(a.equippedSkills.push(t),ze(r),{ok:!0}))}function jo(r,e,t){let a=r.heroes[e];if(!a||!a.equippedSkills)return!1;let n=a.equippedSkills.indexOf(t);return n===-1?!1:(a.equippedSkills.splice(n,1),ze(r),!0)}function Lo(r,e,t){let a=r.heroes[e];if(!a)return{ok:!1,reason:"Her\xF3i n\xE3o encontrado."};let n=Array.from(new Set(t));if(n.length>Fe)return{ok:!1,reason:`M\xE1ximo de ${Fe} habilidades permitidas.`};for(let i of n){let o=be[i];if(!o||o.isUltimate)return{ok:!1,reason:`Habilidade inv\xE1lida: ${i}`};if((a.skills[i]??0)<1)return{ok:!1,reason:`Habilidade n\xE3o desbloqueada: ${o.name}`}}return a.equippedSkills=n,ze(r),{ok:!0}}function Ho(r,e,t){let a=r.heroes[e];if(!a||a.skillPoints<=0)return!1;let n=a.skills[t]??0;return n>=Sn?!1:(a.skills[t]=n+1,a.skillPoints--,a.equippedSkills||(a.equippedSkills=[]),n===0&&be[t]&&!be[t].isUltimate&&!a.equippedSkills.includes(t)&&a.equippedSkills.length<Fe&&a.equippedSkills.push(t),ze(r),!0)}function $o(r,e){let t=r.heroes[e];if(!t)return!1;let a=Ke[t.classId??st[e]];return!a||a.tier>=2?!1:t.level>=6}function Do(r,e,t){let a=r.heroes[e],n=Ke[t];if(!a||!n||n.heroId!==e||n.tier!==2||a.level<6)return!1;let o=Ke[a.classId??st[e]]?.tier===1,s=!n.skills.some(c=>(a.skills[c]??0)>=1)&&(a.skills[n.passiveId]??0)===0;a.classId=t;let l=[];n.skills.forEach((c,d)=>{(a.skills[c]??0)===0&&d<2&&(a.skills[c]=1,l.push(c))}),(a.skills[n.passiveId]??0)===0&&(a.skills[n.passiveId]=1,l.unshift(n.passiveId)),o&&s&&(a.skillPoints+=1),a.equippedSkills||(a.equippedSkills=[]);for(let c of l){if(a.equippedSkills.length>=Fe)break;a.equippedSkills.includes(c)||a.equippedSkills.push(c)}return vo(r,e),ze(r),!0}function qo(r,e,t){if(t&&t.nodes.length>0){let a=t.nodes.find(n=>n.stageId===e);if(a)return!!(a.isStart||r.completedStages.includes(e)||Array.isArray(r.unlockedStages)&&r.unlockedStages.includes(e)||t.nodes.some(i=>i.nextIds.includes(e)&&r.completedStages.includes(i.stageId)))}return!!(e===rn||Array.isArray(r.unlockedStages)&&r.unlockedStages.includes(e)||r.completedStages.includes(e))}function _o(r,e,t=je,a){if(Array.isArray(r.unlockedStages)||(r.unlockedStages=[rn]),r.unlockedStages.includes(rn)||r.unlockedStages.push(rn),r.completedStages.includes(e)||r.completedStages.push(e),r.unlockedStages.includes(e)||r.unlockedStages.push(e),a&&a.nodes.length>0){let i=a.nodes.find(o=>o.stageId===e);if(i){let o=null;for(let s of i.nextIds)o||(o=s),r.unlockedStages.includes(s)||r.unlockedStages.push(s);return o}}let n=t.findIndex(i=>i.id===e);if(n>=0&&n+1<t.length){let i=t[n+1].id;return r.unlockedStages.includes(i)||r.unlockedStages.push(i),i}return null}var mo={B:1,A:2,S:3};function Oo(r,e,t){r.bestRanks||(r.bestRanks={});let a=r.bestRanks[e];(!a||mo[t]>mo[a])&&(r.bestRanks[e]=t,ze(r))}function No(r,e){let t=0;for(r.xp+=Math.max(0,Math.round(e));r.xp>=ln(r.level);)r.xp-=ln(r.level),r.level++,r.skillPoints++,r.statPoints=(r.statPoints??0)+go,t++;return{levelsGained:t,newLevel:r.level}}function Qn(r){let e=r.units.filter(m=>m.team==="hero"),t=Math.max(1,e.length),a=e.filter(m=>m.alive&&!m.falling).length,n=t-a,i=Math.max(1,r.stage.turnLimit),o=i-r.turnNumber,s=100;if(o>=0?s+=Math.min(36,o*6):s+=Math.max(-70,o*14),n===0?s+=25:s-=n*18,s+=r.fallKills*22,s+=r.barrelExplosions*14,s+=r.backstabsCount*10,s+=r.ultimatesUsed*16,s+=Math.min(28,Math.floor(r.collisionDamageTotal/14)*7),r.winner==="enemy"){let m=Math.max(0,Math.round(s-60)),h=Fo(r,a,t,n,i,!0);return{rank:"B",score:m,label:"Reagrupar e Avan\xE7ar",highlights:h}}let l=Math.max(0,Math.round(s)),c,d;l>=165?(c="S",d=l>=200?"Lenda de Juno":"Mestre de Juno"):l>=110?(c="A",d="Estrategista Celeste"):(c="B",d=l>=70?"Vit\xF3ria Honrosa":"Triunfo Resiliente");let p=Fo(r,a,t,n,i,!1);return{rank:c,score:l,label:d,highlights:p}}function Fo(r,e,t,a,n,i){let o=[];r.fallKills>0&&o.push({text:r.fallKills>1?`Ring-Out x${r.fallKills}`:"Ring-Out",priority:100+r.fallKills*5}),!i&&a===0&&e>0&&o.push({text:"Sem Baixas",priority:95}),r.ultimatesUsed>0&&o.push({text:r.ultimatesUsed>1?`F\xFAria de Juno x${r.ultimatesUsed}`:"F\xFAria de Juno",priority:90+r.ultimatesUsed*3}),r.barrelExplosions>0&&o.push({text:r.barrelExplosions>1?`Mestre dos Barris x${r.barrelExplosions}`:"Mestre dos Barris",priority:85+r.barrelExplosions*2}),r.backstabsCount>0&&o.push({text:r.backstabsCount>1?`Emboscada x${r.backstabsCount}`:"Ataque pelas Costas",priority:80+r.backstabsCount*2}),r.collisionDamageTotal>=14&&o.push({text:`Impacto Bruto (${r.collisionDamageTotal})`,priority:75}),!i&&r.turnNumber<=Math.ceil(n*.6)?o.push({text:"Ritmo Rel\xE2mpago",priority:72}):!i&&r.turnNumber<=n&&o.push({text:"No Limite Certo",priority:45}),o.sort((l,c)=>c.priority-l.priority);let s=o.slice(0,3).map(l=>l.text);return s.length<2&&(s.includes(`Turnos: ${r.turnNumber}/${n}`)||s.push(`Turnos: ${r.turnNumber}/${n}`)),s.length<2&&s.push(i?"Esp\xEDrito Indom\xE1vel":`${e}/${t} Her\xF3is de P\xE9`),s}var zo={"harpy-wind":{goldMin:14,goldMax:22,equipChance:.3,equipPool:[{defId:"sabre_vento",rarityWeights:[{rarity:"common",weight:65},{rarity:"uncommon",weight:35}]},{defId:"gibao_explorador",rarityWeights:[{rarity:"common",weight:65},{rarity:"uncommon",weight:35}]},{defId:"manto_penhasco",rarityWeights:[{rarity:"common",weight:70},{rarity:"uncommon",weight:30}]}],cardId:"card_harpy_wind",cardChance:.25},"harpy-claw":{goldMin:16,goldMax:26,equipChance:.32,equipPool:[{defId:"adaga_falcao",rarityWeights:[{rarity:"common",weight:60},{rarity:"uncommon",weight:35},{rarity:"rare",weight:5}]},{defId:"punho_bronze",rarityWeights:[{rarity:"common",weight:65},{rarity:"uncommon",weight:35}]},{defId:"escudo_calcario",rarityWeights:[{rarity:"common",weight:65},{rarity:"uncommon",weight:35}]}],cardId:"card_harpy_claw",cardChance:.25},"harpy-storm":{goldMin:24,goldMax:38,equipChance:.45,equipPool:[{defId:"arco_vento",rarityWeights:[{rarity:"uncommon",weight:65},{rarity:"rare",weight:35}]},{defId:"veste_oraculo",rarityWeights:[{rarity:"uncommon",weight:65},{rarity:"rare",weight:35}]},{defId:"clava_sol",rarityWeights:[{rarity:"uncommon",weight:65},{rarity:"rare",weight:35}]}],cardId:"card_harpy_storm",cardChance:.3},"harpy-queen":{goldMin:50,goldMax:75,equipChance:.85,equipPool:[{defId:"lanca_aurora",rarityWeights:[{rarity:"uncommon",weight:40},{rarity:"rare",weight:45},{rarity:"epic",weight:15}]},{defId:"cajado_ancestral",rarityWeights:[{rarity:"uncommon",weight:40},{rarity:"rare",weight:45},{rarity:"epic",weight:15}]},{defId:"egide_solar",rarityWeights:[{rarity:"uncommon",weight:40},{rarity:"rare",weight:45},{rarity:"epic",weight:15}]},{defId:"montante_calcario",rarityWeights:[{rarity:"uncommon",weight:45},{rarity:"rare",weight:40},{rarity:"epic",weight:15}]}],cardId:"card_harpy_queen",cardChance:.45},"stone-golem":{goldMin:28,goldMax:44,equipChance:.55,equipPool:[{defId:"montante_calcario",rarityWeights:[{rarity:"uncommon",weight:60},{rarity:"rare",weight:40}]},{defId:"escudo_calcario",rarityWeights:[{rarity:"uncommon",weight:55},{rarity:"rare",weight:45}]},{defId:"brigantina_ferro",rarityWeights:[{rarity:"uncommon",weight:65},{rarity:"rare",weight:35}]}],cardId:"card_stone_sentinel",cardChance:.35},"cloud-mage":{goldMin:26,goldMax:40,equipChance:.5,equipPool:[{defId:"orbe_alquimico",rarityWeights:[{rarity:"uncommon",weight:60},{rarity:"rare",weight:40}]},{defId:"cajado_brasas",rarityWeights:[{rarity:"uncommon",weight:55},{rarity:"rare",weight:45}]},{defId:"veste_oraculo",rarityWeights:[{rarity:"uncommon",weight:60},{rarity:"rare",weight:40}]}],cardId:"card_harpy_storm",cardChance:.3},"shield-warden":{goldMin:24,goldMax:38,equipChance:.48,equipPool:[{defId:"adaga_sombra",rarityWeights:[{rarity:"uncommon",weight:60},{rarity:"rare",weight:40}]},{defId:"katar_carmesim",rarityWeights:[{rarity:"uncommon",weight:55},{rarity:"rare",weight:45}]},{defId:"cota_alvorada",rarityWeights:[{rarity:"uncommon",weight:65},{rarity:"rare",weight:35}]}],cardId:"card_stone_sentinel",cardChance:.3}},Go={"cliff-of-harpies":{baseGold:60,rankGold:{S:45,A:25,B:10},sentinelCardChance:{S:.65,A:.35,B:0}},"broken-wind-bridge":{baseGold:95,rankGold:{S:60,A:35,B:15},sentinelCardChance:{S:.75,A:.4,B:0}},"shattered-sky-altar":{baseGold:140,rankGold:{S:85,A:45,B:20},sentinelCardChance:{S:.85,A:.5,B:0}}},Vo={baseGold:70,rankGold:{S:45,A:25,B:10},sentinelCardChance:{S:.65,A:.35,B:0}};var Uo=1;function dn(){return{gold:0,equipment:[],cards:[]}}function ei(r){return{gold:r.gold,equipment:r.equipment.map(e=>({...e})),cards:[...r.cards]}}function Wo(r,e,t){let a=new Set((t??[]).map(i=>i.instanceId)),n=`${r}__${e}__${Uo++}`;for(;a.has(n);)n=`${r}__${e}__${Uo++}`;return{instanceId:n,defId:r,rarity:e}}function ql(r,e){let t=r.reduce((n,i)=>n+Math.max(0,i.weight),0);if(t<=0)return"common";let a=e()*t;for(let n of r)if(a-=Math.max(0,n.weight),a<=0)return n.rarity;return r[r.length-1].rarity}function Ko(r,e,t=Math.random,a=[]){let n=zo[r];if(!n)return dn();let i=Math.max(0,n.goldMax-n.goldMin),o=n.goldMin+Math.floor(t()*(i+1)),s=[];if(n.equipPool.length>0&&t()<n.equipChance){let c=Math.min(n.equipPool.length-1,Math.floor(t()*n.equipPool.length)),d=n.equipPool[c],p=ql(d.rarityWeights,t),m=[...e?.ownedEquipment??[],...a];s.push(Wo(d.defId,p,m))}let l=[];return n.cardId&&t()<n.cardChance&&l.push(n.cardId),{gold:o,equipment:s,cards:l}}function Xo(r,e,t=Math.random){let a=Go[r]??Vo,n=a.baseGold+(a.rankGold[e]??0),i=[],o=a.sentinelCardChance[e]??0;return o>0&&t()<o&&i.push("card_stone_sentinel"),{gold:n,equipment:[],cards:i}}function rs(r,e){r.gold+=Math.max(0,e.gold||0);for(let t of e.equipment)r.equipment.push({...t});for(let t of e.cards)r.cards.push(t);return r}function Yo(r,e){r.gold=(r.gold??0)+Math.max(0,Math.round(e.gold||0)),Array.isArray(r.ownedEquipment)||(r.ownedEquipment=[]),(!r.ownedCards||typeof r.ownedCards!="object")&&(r.ownedCards={});for(let t of e.equipment)r.ownedEquipment.some(a=>a.instanceId===t.instanceId)?r.ownedEquipment.push(Wo(t.defId,t.rarity,r.ownedEquipment)):r.ownedEquipment.push({...t});for(let t of e.cards)r.ownedCards[t]=(r.ownedCards[t]??0)+1}function _l(r,e,t,a){let n=xn[r]??{maxHp:110,maxPa:3,maxPm:4,spd:13,jump:1},i=Ke[st[r]??"swordsman"];return{id:r,name:i.name,lvl:1,team:"hero",role:i.role,emblem:i.emblem,emblemBg:i.emblemBg,sprite:i.sprite,x:e,y:t,layerId:a,facing:"E",maxHp:n.maxHp,maxPa:n.maxPa,maxPm:n.maxPm,spd:n.spd,jump:n.jump,flying:!1,skills:[...i.skills],passiveId:i.passiveId,ultimateId:i.ultimateId}}function cn(r,e,t,a){r.layers&&r.layers.length>0&&Ee(r);let n=r.spawns;if(Array.isArray(t)&&t.length>0){let s=r.spawns.filter(c=>c.team==="enemy");n=[...t.map(c=>{let d=r.spawns.find(p=>p.id===c.heroId&&p.team==="hero");return d?{...d,x:c.x,y:c.y,layerId:c.layerId}:_l(c.heroId,c.x,c.y,c.layerId)}),...s]}let i=n.map(s=>{let l=s.team==="hero"?e?.heroes[s.id]:void 0,c=s.team==="hero"&&st[s.id]?Da(s.id,l?.classId):null,d=l?.level??s.lvl,p={},m,h,f,g;if(s.team==="hero"&&l){for(let[P,M]of Object.entries(l.skills))p[P]=M;let j=(Array.isArray(l.equippedSkills)?l.equippedSkills:[]).filter(P=>!!be[P]&&!be[P].isUltimate&&(p[P]??0)>=1).slice(0,Fe);if(j.length>0)m=j.filter(P=>!be[P].isPassive),h=j.filter(P=>be[P].isPassive);else{let P=c?c.skills:s.skills,M=P.filter(A=>(p[A]??0)>=1);M.length===0&&P.length>0?(P.slice(0,2).forEach(A=>{p[A]=1}),m=P.slice(0,2)):m=M,h=c?.passiveId&&(p[c.passiveId]??0)>=1?[c.passiveId]:[]}f=h[0],g=c?.ultimateId,g&&!p[g]&&(p[g]=1)}else{for(let j of s.skills)p[j]=1;s.passiveId&&(p[s.passiveId]=1),m=(c?c.skills:s.skills).filter(j=>(p[j]??0)>=1),f=c?c.passiveId:s.passiveId,h=f?[f]:[],g=c?c.ultimateId:s.ultimateId,g&&!p[g]&&(p[g]=1)}let x=Oe(r,s.x,s.y,s.layerId)?.layerId||void 0,y=s.team==="hero"&&l?Lt(s.id,l,s,e?.ownedEquipment):null,w=y?y.maxHp:s.maxHp+(c?.bonusHp??0),E=y?y.maxPm:s.maxPm+(c?.bonusPm??0),b=y?y.spd:s.spd+(c?.bonusSpd??0),I=y?y.jump:s.jump+(c?.bonusJump??0);return{id:s.id,name:c?c.name:s.name,lvl:d,xp:l?.xp??0,team:s.team,role:c?c.role:s.role,emblem:c?c.emblem:s.emblem,emblemBg:c?c.emblemBg:s.emblemBg,sprite:c?c.sprite:s.sprite,x:s.x,y:s.y,layerId:x,facing:s.facing,hp:w,maxHp:w,pa:s.maxPa,maxPa:s.maxPa,pm:E,maxPm:E,spd:b,jump:I,flying:s.flying,isBoss:s.isBoss,aiRole:s.team==="hero"?l?.aiRole??da[s.id]??"tactical":void 0,skills:m,equippedPassives:h,passiveId:f,ultimateId:g,classId:c?.id,druidForm:c?.id==="druid"?"human":void 0,baseSkills:c?.id==="druid"?[...m]:void 0,skillLevels:p,atk:y?.atk??s.atk??0,matk:y?.matk??s.matk??0,rangedAtk:y?.rangedAtk??s.rangedAtk??0,def:y?.def??s.def??0,mdef:y?.mdef??s.mdef??0,critPct:y?.critPct??0,evasionPct:y?.evasionPct??0,collisionBonusPct:y?.collisionBonusPct??0,vsFlyingBonusPct:y?.vsFlyingBonusPct??0,elemDmgPct:y?.elemDmgPct??0,healBonusPct:y?.healBonusPct??0,furyGainPct:y?.furyGainPct??0,startShield:y?.startShield??0,regenPerTurn:y?.regenPerTurn??0,kbBonus:y?.kbBonus??0,kbResist:s.kbResist??0,backstabBonusPct:y?.backstabBonusPct??0,highGroundBonusPct:y?.highGroundBonusPct??0,collisionDmgRedPct:y?.collisionDmgRedPct??0,turn1BonusPm:y?.turn1BonusPm??0,alive:!0,falling:!1,statuses:{burn:0,vulnerable:0,shield:0,bonusPm:0}}}),o=i.slice().sort((s,l)=>l.spd-s.spd||(s.team==="hero"?-1:1)).map(s=>s.id);return{stage:r,gridSize:r.gridSize,elevMap:r.elevMap.map(s=>s.slice()),props:{...r.props},units:i,turnOrder:o,activeIdx:0,turnNumber:1,fallKills:0,collisionDamageTotal:0,barrelExplosions:0,fury:35,ultimatesUsed:0,backstabsCount:0,xpEarnedThisBattle:{},levelsGainedThisBattle:{},undoStack:[],pendingLoot:dn(),lastBattleLoot:void 0,lootApplied:!1,campaignGraph:a,ended:!1,winner:null}}function Xt(r,e,t,a,n){if(e<=0||r.ended)return;let i=n?.furyGainPct??0,o=i>0?Math.round(e*(1+i/100)):Math.round(e),s=r.fury;r.fury=Math.min(100,s+o);let l=r.fury-s;l>0&&t.push({type:"fury",amount:l,total:r.fury,ready:s<100&&r.fury>=100,reason:a})}function qt(r,e,t,a,n){if(!(!e||e.team!=="hero"||t<=0))if(r.xpEarnedThisBattle[e.id]=(r.xpEarnedThisBattle[e.id]??0)+t,n?.heroes[e.id]){let i=n.heroes[e.id],o=No(i,t);e.lvl=o.newLevel,e.xp=i.xp,o.levelsGained>0&&(e.maxHp+=o.levelsGained*10,e.hp=Math.min(e.maxHp,e.hp+o.levelsGained*10),r.levelsGainedThisBattle[e.id]=(r.levelsGainedThisBattle[e.id]??0)+o.levelsGained),ze(n),a.push({type:"xp",unitId:e.id,amount:t,newLevel:e.lvl,leveledUp:o.levelsGained>0,at:{x:e.x,y:e.y,layerId:e.layerId}})}else a.push({type:"xp",unitId:e.id,amount:t,newLevel:e.lvl,leveledUp:!1,at:{x:e.x,y:e.y,layerId:e.layerId}})}function Jo(r,e,t,a,n,i){if(e.team!=="enemy")return;let o=Ko(e.sprite,n,Math.random,r.pendingLoot.equipment);rs(r.pendingLoot,o),t&&t.team==="hero"&&qt(r,t,i,a,n)}function ka(r,e,t,a,n,i,o,s){if(!e.alive||e.falling)return!1;let l=Math.max(0,Math.round(t)),c=0;return e.statuses.shield>0&&(c=Math.min(e.statuses.shield,l),e.statuses.shield-=c,l-=c),e.hp=Math.max(0,e.hp-l),n.push({type:"damage",unitId:e.id,amount:l,absorbed:c,at:{x:e.x,y:e.y,layerId:e.layerId},color:a,tag:i}),l>0&&e.team==="hero"&&Xt(r,7,n,"dano",e),e.hp<=0?(e.alive=!1,n.push({type:"death",unitId:e.id,at:{x:e.x,y:e.y,layerId:e.layerId},ringout:!1}),Jo(r,e,o,n,s,e.isBoss?68:42),!0):!1}function ai(r,e,t){if(r.ended)return r.winner;let a=r.units.some(i=>i.team==="hero"&&i.alive&&!i.falling);if(!r.units.some(i=>i.team==="enemy"&&i.alive&&!i.falling)){r.ended=!0,r.winner="hero";let i=Qn(r),o=Xo(r.stage.id,i.rank);rs(r.pendingLoot,o),r.lastBattleLoot=ei(r.pendingLoot),t&&(_o(t,r.stage.id,void 0,r.campaignGraph),Oo(t,r.stage.id,i.rank),Yo(t,r.pendingLoot),r.lootApplied=!0);for(let s of r.units.filter(l=>l.team==="hero"))qt(r,s,90,e,t);return t&&ze(t),e.push({type:"end",winner:"hero"}),"hero"}return a?null:(r.ended=!0,r.winner="enemy",r.lastBattleLoot=dn(),r.lootApplied=!1,e.push({type:"end",winner:"enemy"}),"enemy")}function ls(r,e){let t=[];if(ai(r,t,e))return t;for(let o=0;o<r.turnOrder.length;o++){let s=La(r);if(s&&s.alive&&!s.falling)break;r.activeIdx=(r.activeIdx+1)%r.turnOrder.length,r.activeIdx===0&&r.turnNumber++}let a=La(r);if(!a||!a.alive)return t;if(a.pa=a.maxPa,a.pm=a.maxPm+a.statuses.bonusPm,a.statuses.bonusPm=0,a.statuses.shield=0,r.undoStack=[],t.push({type:"turn-start",unitId:a.id,turnNumber:r.turnNumber}),r.turnNumber===1&&((a.startShield??0)>0&&(a.statuses.shield+=a.startShield,t.push({type:"shield",unitId:a.id,amount:a.startShield,at:{x:a.x,y:a.y,layerId:a.layerId}})),(a.turn1BonusPm??0)>0&&(a.pm+=a.turn1BonusPm,t.push({type:"status",unitId:a.id,status:"pm",label:`+${a.turn1BonusPm} PM`,at:{x:a.x,y:a.y,layerId:a.layerId}}))),(a.regenPerTurn??0)>0&&a.hp<a.maxHp){let o=Math.min(a.regenPerTurn,a.maxHp-a.hp);a.hp+=o,t.push({type:"heal",unitId:a.id,amount:o,at:{x:a.x,y:a.y,layerId:a.layerId}})}for(let{def:o,spec:s}of xa(a)){let l=!1,c="";if(s.turnStartShield&&(a.statuses.shield+=s.turnStartShield,t.push({type:"shield",unitId:a.id,amount:s.turnStartShield,at:{x:a.x,y:a.y,layerId:a.layerId}}),l=!0,c=`+${s.turnStartShield} Esc`),o.selfCastOnly){if(s.auraHeal&&a.hp<a.maxHp){let d=Math.min(s.auraHeal,a.maxHp-a.hp);a.hp+=d,t.push({type:"heal",unitId:a.id,amount:d,at:{x:a.x,y:a.y,layerId:a.layerId}}),l=!0,c=c||"Regenera\xE7\xE3o"}l&&t.push({type:"passive-trigger",unitId:a.id,name:o.name,label:c||"Regenera\xE7\xE3o",at:{x:a.x,y:a.y,layerId:a.layerId}});continue}if(s.auraHeal||s.auraShield){let d=!1;for(let p of r.units)if(!(!p.alive||p.falling||p.team!==a.team)&&Ne(a.x,a.y,p.x,p.y)<=2){if(s.auraHeal&&p.hp<p.maxHp){let m=Math.min(s.auraHeal,p.maxHp-p.hp);p.hp+=m,t.push({type:"heal",unitId:p.id,amount:m,at:{x:p.x,y:p.y,layerId:p.layerId}}),d=!0}s.auraShield&&(p.statuses.shield+=s.auraShield,t.push({type:"shield",unitId:p.id,amount:s.auraShield,at:{x:p.x,y:p.y,layerId:p.layerId}}),d=!0)}d&&(l=!0,c=c||"B\xEAn\xE7\xE3o")}l&&t.push({type:"passive-trigger",unitId:a.id,name:o.name,label:c,at:{x:a.x,y:a.y,layerId:a.layerId}})}if(a.statuses.burn>0&&(a.statuses.burn--,ka(r,a,8,"#fb923c",t,"QUEIMADURA",null,e),ai(r,t,e)))return t;a.statuses.vulnerable>0&&a.statuses.vulnerable--;let n=Ze(r,a);if((_e(r,a.x,a.y,a.layerId)==="shrine"||Ha(r,{x:a.x,y:a.y}).some(o=>{let s=mt(r,o.x,o.y,n?.elev??0,a.layerId);return s?_e(r,s.x,s.y,s.layerId||void 0)==="shrine":!1}))&&a.alive&&a.hp<a.maxHp){let o=Math.min(12,a.maxHp-a.hp);a.hp+=o,t.push({type:"heal",unitId:a.id,amount:o,at:{x:a.x,y:a.y,layerId:a.layerId}})}return t}function Zo(r,e){return r.ended?[]:(r.undoStack=[],r.activeIdx=(r.activeIdx+1)%r.turnOrder.length,r.activeIdx===0&&r.turnNumber++,ls(r,e))}function Qo(r,e){let t=[],a=La(r);if(!a||!a.alive||r.ended)return t;let n=sn(r,a).find(o=>o.x===e.x&&o.y===e.y&&(!e.layerId||o.layerId===e.layerId));if(!n)return t;r.undoStack.push({x:a.x,y:a.y,layerId:a.layerId,pm:a.pm,facing:a.facing});let i=n.path[n.path.length-2]??{x:a.x,y:a.y};return a.facing=as(e.x-i.x,e.y-i.y,a.facing),a.x=n.x,a.y=n.y,a.layerId=n.layerId,a.pm=Math.max(0,a.pm-n.cost),t.push({type:"move",unitId:a.id,path:n.path,facing:a.facing}),t}function er(r){let e=[],t=La(r);if(!t||!t.alive||r.ended)return e;let a=r.undoStack.pop();return a&&(t.x=a.x,t.y=a.y,t.layerId=a.layerId,t.pm=a.pm,t.facing=a.facing,e.push({type:"undo",unitId:t.id,to:{x:t.x,y:t.y,layerId:t.layerId},facing:t.facing})),e}function ds(r,e,t,a,n,i,o){let s=kt(r.props,r.stage,e.x,e.y,e.layerId);if(!s||s.prop!=="barrel-explosive"||n.has(s.key))return;n.add(s.key);let l=We(r,e.x,e.y,e.layerId),c={x:e.x,y:e.y,layerId:(l?.layerId??e.layerId)||void 0};delete r.props[s.key],r.barrelExplosions++,t.push({type:"barrel-explode",at:{...c}}),t.push({type:"prop-destroy",at:{...c},prop:"barrel-explosive"}),a==="hero"&&Xt(r,15,t,"barril",i),i&&a==="hero"&&qt(r,i,18,t,o);let d=[c];for(let m of Ha(r,c)){let h=mt(r,m.x,m.y,l?.elev??0,c.layerId);h&&d.push({x:h.x,y:h.y,layerId:h.layerId||void 0})}let p=[];for(let m of d){let h=kt(r.props,r.stage,m.x,m.y,m.layerId);if(h?.prop==="barrel-explosive"&&!n.has(h.key)){ds(r,m,t,a,n,i,o);continue}h&&so.has(h.prop)&&(delete r.props[h.key],t.push({type:"prop-destroy",at:{...m},prop:h.prop}));let f=Ie(r,m.x,m.y,m.layerId);f&&(ka(r,f,28,"#fb923c",t,"EXPLOS\xC3O",i,o),f.alive&&(f.statuses.burn=Math.max(f.statuses.burn,2),t.push({type:"status",unitId:f.id,status:"burn",label:"QUEIMANDO",at:{x:f.x,y:f.y,layerId:f.layerId}}),p.push(f)))}for(let m of p)!m.alive||m.falling||m.x===c.x&&m.y===c.y&&(!c.layerId||m.layerId===c.layerId)||ti(r,c,m,1,t,a,n,i,o)}function ti(r,e,t,a,n,i,o=new Set,s,l,c=!1){if(!t.alive||t.falling)return!1;let d=At(r,e,t,a,s,c),p=Bt(e.x,e.y,t.x,t.y),m=c?{x:-p.x,y:-p.y}:p;if(d.outcome==="ringout")return t.x=d.to.x,t.y=d.to.y,t.hp=0,t.falling=!0,t.alive=!1,r.fallKills++,n.push({type:"ringout",unitId:t.id,at:{...d.to}}),n.push({type:"death",unitId:t.id,at:{...d.to},ringout:!0}),i==="hero"&&t.team==="enemy"&&Xt(r,28,n,"ringout",s),Jo(r,t,s,n,l,t.isBoss?90:65),!0;if(d.outcome==="barrel-boom"){let f=m,g=d.to.x-f.x,u=d.to.y-f.y,x=mt(r,g,u,d.destElev>=0?d.destElev:0,t.layerId);return(g!==t.x||u!==t.y)&&x&&(t.x=g,t.y=u,t.layerId=x.layerId||void 0),ds(r,d.to,n,i,o,s,l),t.alive&&(ka(r,t,d.collisionDmg,"#fde047",n,"COLIS\xC3O",s,l),r.collisionDamageTotal+=d.collisionDmg),!1}if(d.outcome==="collision-unit"){let f=m,g=d.to.x-f.x,u=d.to.y-f.y,x=mt(r,g,u,d.destElev>=0?d.destElev:0,t.layerId),y=x?.layerId||void 0;if((g!==t.x||u!==t.y)&&x&&!Ie(r,g,u,y)){let E={x:t.x,y:t.y,layerId:t.layerId};t.x=g,t.y=u,t.layerId=y,n.push({type:"push",unitId:t.id,from:E,to:{x:g,y:u,layerId:y},kind:"slide"})}let w=d.blockerId?Yn(r,d.blockerId):null;return n.push({type:"collision",unitId:t.id,blockerId:d.blockerId,amount:d.collisionDmg,at:{...d.to}}),ka(r,t,d.collisionDmg,"#fde047",n,"COLIS\xC3O",s,l),r.collisionDamageTotal+=d.collisionDmg,w&&w.alive&&(ka(r,w,d.collisionDmg,"#fde047",n,"COLIS\xC3O",s,l),r.collisionDamageTotal+=d.collisionDmg),s&&i==="hero"&&(Xt(r,12,n,"colisao",s),qt(r,s,12,n,l)),!1}if(d.outcome==="collision-prop"){let f=m,g=d.to.x-f.x,u=d.to.y-f.y,x=mt(r,g,u,d.destElev>=0?d.destElev:0,t.layerId),y=x?.layerId||void 0;if((g!==t.x||u!==t.y)&&x&&!Ie(r,g,u,y)){let w={x:t.x,y:t.y,layerId:t.layerId};t.x=g,t.y=u,t.layerId=y,n.push({type:"push",unitId:t.id,from:w,to:{x:g,y:u,layerId:y},kind:"slide"})}if(n.push({type:"collision",unitId:t.id,amount:d.collisionDmg,at:{...d.to}}),ka(r,t,d.collisionDmg,"#fde047",n,"COLIS\xC3O",s,l),r.collisionDamageTotal+=d.collisionDmg,d.propType==="crate"||d.propType==="barrel"){let w=kt(r.props,r.stage,d.to.x,d.to.y,d.to.layerId);w&&(delete r.props[w.key],n.push({type:"prop-destroy",at:{...d.to},prop:d.propType}))}return s&&i==="hero"&&(Xt(r,12,n,"colisao",s),qt(r,s,12,n,l)),!1}let h={x:t.x,y:t.y,layerId:t.layerId};return t.x=d.to.x,t.y=d.to.y,t.layerId=d.to.layerId,d.outcome==="fall-drop"?(n.push({type:"push",unitId:t.id,from:h,to:{...d.to},kind:"drop"}),ka(r,t,d.fallDmg,"#fb923c",n,"QUEDA",s,l),s&&i==="hero"&&(Xt(r,12,n,"queda",s),qt(r,s,12,n,l)),!1):(n.push({type:"push",unitId:t.id,from:h,to:{...d.to},kind:"slide"}),!1)}function tr(r,e,t,a,n,i){let o=i?.rng??Math.random,s=[];if(r.ended||!e.alive||e.falling)return s;let c=ra(r,e,t).find(A=>A.x===a.x&&A.y===a.y&&(!a.layerId||A.layerId===a.layerId));if(!c)return s;let d=!!t.isUltimate;if(d){if(r.fury<100)return s;r.fury=0,r.ultimatesUsed++,s.push({type:"fury",amount:-100,total:0,ready:!1,reason:"ultimate"}),s.push({type:"ultimate",casterId:e.id,skillId:t.id,name:t.name,color:t.color})}else{if(e.pa<t.pa)return s;e.pa-=t.pa}let p={x:c.x,y:c.y,layerId:c.layerId},m=Ze(r,e);if(r.undoStack=[],t.selfCastOnly||(e.facing=as(p.x-e.x,p.y-e.y,e.facing)),s.push({type:"attack",casterId:e.id,skillId:t.id,targetCoord:{...p},color:t.color}),t.kind==="transform"&&t.transformsTo){let A=t.transformsTo;e.baseSkills||(e.baseSkills=[...e.skills]);let B=Math.max(1,t.level||1);if(e.druidForm=A,A==="wolf"?(e.sprite="druid-wolf",e.skills=["mordida_voraz","bote_lobo","forma_urso","forma_humana"],e.skillLevels.mordida_voraz=Math.max(e.skillLevels.mordida_voraz??0,B),e.skillLevels.bote_lobo=Math.max(e.skillLevels.bote_lobo??0,B),e.skillLevels.forma_humana=Math.max(e.skillLevels.forma_humana??0,B),(e.skillLevels.forma_urso??0)===0&&(e.skillLevels.forma_urso=1)):A==="bear"?(e.sprite="druid-bear",e.skills=["patada_sismica","rugido_protetor","forma_lobo","forma_humana"],e.skillLevels.patada_sismica=Math.max(e.skillLevels.patada_sismica??0,B),e.skillLevels.rugido_protetor=Math.max(e.skillLevels.rugido_protetor??0,B),e.skillLevels.forma_humana=Math.max(e.skillLevels.forma_humana??0,B),(e.skillLevels.forma_lobo??0)===0&&(e.skillLevels.forma_lobo=1)):(e.sprite="druid",e.skills=e.baseSkills.length>0?[...e.baseSkills]:["forma_lobo","forma_urso","espinhos_juno","vigor_selvagem"]),s.push({type:"transform",unitId:e.id,form:A,sprite:e.sprite,at:{x:e.x,y:e.y,layerId:e.layerId}}),t.heal){let _=Jn(e,t.heal),L=Math.min(_,e.maxHp-e.hp);e.hp=Math.min(e.maxHp,e.hp+_),s.push({type:"heal",unitId:e.id,amount:L||_,at:{x:e.x,y:e.y,layerId:e.layerId}})}return t.cleanseBurn&&e.statuses.burn>0&&(e.statuses.burn=0,s.push({type:"status",unitId:e.id,status:"cleanse",label:"PURIFICADO",at:{x:e.x,y:e.y,layerId:e.layerId}})),t.shield&&(e.statuses.shield+=t.shield,s.push({type:"shield",unitId:e.id,amount:t.shield,at:{x:e.x,y:e.y,layerId:e.layerId}})),t.grantPm&&(e.pm+=t.grantPm,s.push({type:"status",unitId:e.id,status:"pm",label:`+${t.grantPm} PM`,at:{x:e.x,y:e.y,layerId:e.layerId}})),e.team==="hero"&&Xt(r,5,s,"metamorfose",e),qt(r,e,12,s,n),s}if(t.kind==="summon"&&t.summonProp){let A=ve(p.x,p.y,p.layerId);return r.props[A]=t.summonProp,s.push({type:"status",unitId:e.id,status:"pm",label:t.summonProp==="barrel-explosive"?"BARRIL!":"ROCHA!",at:{...p}}),e.team==="hero"&&Xt(r,5,s,"alquimia",e),qt(r,e,14,s,n),s}if(t.kind==="leap"){let A=[{x:e.x,y:e.y,layerId:e.layerId},{...p}];return e.x=p.x,e.y=p.y,e.layerId=p.layerId,s.push({type:"move",unitId:e.id,path:A,facing:e.facing}),t.shield&&(e.statuses.shield+=t.shield,s.push({type:"shield",unitId:e.id,amount:t.shield,at:{x:e.x,y:e.y,layerId:e.layerId}})),t.grantPm&&(e.pm+=t.grantPm,s.push({type:"status",unitId:e.id,status:"pm",label:`+${t.grantPm} PM`,at:{x:e.x,y:e.y,layerId:e.layerId}})),qt(r,e,12,s,n),s}let h={x:e.x,y:e.y,layerId:m?.layerId||void 0};if(t.kind==="dash"){let A=Bt(e.x,e.y,p.x,p.y),B=p.x-A.x,_=p.y-A.y;if(B!==e.x||_!==e.y){let N=mt(r,B,_,m?.elev??0,e.layerId)?.layerId||void 0,X=[{x:e.x,y:e.y,layerId:e.layerId},{x:B,y:_,layerId:N}];e.x=B,e.y=_,e.layerId=N,s.push({type:"move",unitId:e.id,path:X,facing:e.facing})}h={x:e.x,y:e.y,layerId:e.layerId}}let f=bn(r,t,p);if(t.kind==="heal"||t.kind==="buff"){let A=!1,B=t.heal?Jn(e,t.heal):0;for(let L of f){let N=Ie(r,L.x,L.y,L.layerId);if(!(!N||N.team!==e.team)){if(A=!0,B>0){let X=Math.min(B,N.maxHp-N.hp);N.hp=Math.min(N.maxHp,N.hp+B),s.push({type:"heal",unitId:N.id,amount:X||B,at:{x:N.x,y:N.y,layerId:N.layerId}})}t.cleanseBurn&&N.statuses.burn>0&&(N.statuses.burn=0,s.push({type:"status",unitId:N.id,status:"cleanse",label:"PURIFICADO",at:{x:N.x,y:N.y,layerId:N.layerId}})),t.shield&&(N.statuses.shield+=t.shield,s.push({type:"shield",unitId:N.id,amount:t.shield,at:{x:N.x,y:N.y,layerId:N.layerId}})),t.grantPm&&(N.pm+=t.grantPm,s.push({type:"status",unitId:N.id,status:"pm",label:`+${t.grantPm} PM`,at:{x:N.x,y:N.y,layerId:N.layerId}}))}}A&&(!d&&e.team==="hero"&&Xt(r,6,s,"suporte",e),qt(r,e,d?28:18,s,n));let _=oa(e,t);if(_>0&&t.aoe==="global"){let L={x:e.x,y:e.y,layerId:e.layerId},N=r.units.filter(X=>X.alive&&!X.falling&&X.team!==e.team&&Ne(e.x,e.y,X.x,X.y)<=2);for(let X of N)!X.alive||X.falling||ti(r,L,X,_,s,e.team,new Set,e,n);ai(r,s,n)}return s}let g=new Set,u=[],x=!1,y=0;if((t.shield||t.grantPm)&&d)for(let A of f){let B=Ie(r,A.x,A.y,A.layerId);B&&B.team===e.team&&(t.shield&&(B.statuses.shield+=t.shield,s.push({type:"shield",unitId:B.id,amount:t.shield,at:{x:B.x,y:B.y,layerId:B.layerId}})),t.grantPm&&B.id===e.id&&(B.pm+=t.grantPm,s.push({type:"status",unitId:B.id,status:"pm",label:`+${t.grantPm} PM`,at:{x:B.x,y:B.y,layerId:B.layerId}})))}let w=new Map,E=xa(e),b=0,I=oa(e,t);for(let A of f){let B=Ie(r,A.x,A.y,A.layerId);if(B&&B.id!==e.id&&B.team!==e.team){if((B.evasionPct??0)>0&&o()*100<B.evasionPct){s.push({type:"damage",unitId:B.id,amount:0,absorbed:0,at:{x:B.x,y:B.y,layerId:B.layerId},color:"#94a3b8",tag:"ESQUIVA!"});continue}x=!0;let _=$a(r,e,B,t,h),L=[],N=_.dmg;if((e.critPct??0)>0&&o()*100<e.critPct&&(N=Math.round(N*1.5),L.push("CR\xCDTICO!")),_.elevModPct>0){L.push("ALTURA\u2191"),y+=5;for(let{id:X,def:ee,spec:U}of E)U.extraElevPct&&w.set(X,{name:ee.name,label:"Vantagem!"})}if(_.facingTag==="backstab"){L.push("COSTAS!"),y+=10,r.backstabsCount++,b++;for(let{id:X,def:ee,spec:U}of E)U.extraBackstabPct&&w.set(X,{name:ee.name,label:"Golpe Letal!"})}else _.facingTag==="flank"&&(L.push("FLANCO"),y+=4);if(_.lightBonus&&L.push("LUZ\u2605"),e.druidForm==="wolf"||e.druidForm==="bear")for(let{id:X,def:ee,spec:U}of E)U.beastBonusDmgPct&&w.set(X,{name:ee.name,label:"F\xFAria Bestial!"});ka(r,B,N,t.color,s,L.join(" "),e,n),B.alive&&t.appliesVulnerable&&(B.statuses.vulnerable=Math.max(B.statuses.vulnerable,t.appliesVulnerable),s.push({type:"status",unitId:B.id,status:"vulnerable",label:"VULNER\xC1VEL",at:{x:B.x,y:B.y,layerId:B.layerId}})),B.alive&&t.appliesBurn&&(B.statuses.burn=Math.max(B.statuses.burn,t.appliesBurn),s.push({type:"status",unitId:B.id,status:"burn",label:"QUEIMANDO",at:{x:B.x,y:B.y,layerId:B.layerId}})),B.alive&&(I>0||t.pull&&t.pull>0)&&u.push(B)}}x&&(t.grantPm&&(e.pm+=t.grantPm,s.push({type:"status",unitId:e.id,status:"pm",label:`+${t.grantPm} PM`,at:{x:e.x,y:e.y,layerId:e.layerId}})),!d&&e.team==="hero"&&Xt(r,9+Math.min(18,y),s,"golpe",e),qt(r,e,d?32:18,s,n));for(let A of f){let B=kt(r.props,r.stage,A.x,A.y,A.layerId);B&&(B.prop==="barrel-explosive"?ds(r,A,s,e.team,g,e,n):(B.prop==="crate"||B.prop==="barrel")&&(delete r.props[B.key],s.push({type:"prop-destroy",at:{...A},prop:B.prop})))}for(let{name:A,label:B}of w.values())s.push({type:"passive-trigger",unitId:e.id,name:A,label:B,at:{x:e.x,y:e.y,layerId:e.layerId}});for(let A of u)!A.alive||A.falling||(I>0?ti(r,h,A,I,s,e.team,g,e,n,!1):t.pull&&t.pull>0&&ti(r,h,A,t.pull,s,e.team,g,e,n,!0));let S=s.filter(A=>A.type==="ringout").length,j=s.filter(A=>A.type==="barrel-explode").length,P=s.filter(A=>A.type==="collision").length,M={x:p.x,y:p.y,layerId:p.layerId};return S>=2?s.push({type:"combo",label:"RING-OUT DUPLO!",sub:`${S} inimigos arremessados`,color:"#fb7185",at:M}):j>=2?s.push({type:"combo",label:"REA\xC7\xC3O EM CADEIA!",sub:`${j} barris detonados`,color:"#fb923c",at:M}):P>=2?s.push({type:"combo",label:"COMBO DE COLIS\xC3O!",sub:`${P} impactos seguidos`,color:"#fde047",at:M}):b>=1&&(S>=1||P>=1||j>=1)&&s.push({type:"combo",label:"EMBOSCADA PERFEITA!",sub:"Costas + Rea\xE7\xE3o T\xE1tica",color:"#a78bfa",at:M}),ai(r,s,n),s}function ar(r,e){let t=Yn(r,e);t&&(t.falling=!1)}function nr(r){return r.units.find(e=>e.alive&&!e.falling&&e.team==="enemy"&&e.isBoss)??null}function ir(r,e=6){let t=[];if(r.turnOrder.length===0)return t;let a=r.activeIdx,n=0;for(;t.length<e&&n<r.turnOrder.length*e;){n++;let i=Yn(r,r.turnOrder[a]);i&&i.alive&&!i.falling&&t.push(i),a=(a+1)%r.turnOrder.length}return t}var Ol={aggressive:{elevWeight:2,distPull:3.8,allyProximity:0,dmgMult:1.55,killBonus:78,backstabBonus:20,highGroundDmgBonus:12,ringoutBonus:190,barrelBonus:42,healThreshold:.35,healMult:.95,healCritBonus:20,buffHpThreshold:.4,buffScore:16,peelKbBonus:0},tactical:{elevWeight:6.5,distPull:2.2,preferRangeBand:[2,4],allyProximity:1,dmgMult:1.2,killBonus:60,backstabBonus:26,highGroundDmgBonus:22,ringoutBonus:185,barrelBonus:44,healThreshold:.72,healMult:1.5,healCritBonus:35,buffHpThreshold:.65,buffScore:26,peelKbBonus:8},guardian:{elevWeight:2.5,distPull:2.8,allyProximity:4.5,dmgMult:1.05,killBonus:50,backstabBonus:12,highGroundDmgBonus:10,ringoutBonus:165,barrelBonus:26,healThreshold:.7,healMult:1.4,healCritBonus:30,buffHpThreshold:.98,buffScore:58,peelKbBonus:22},support:{elevWeight:4.2,distPull:.4,preferRangeBand:[3,5],allyProximity:3.6,dmgMult:.85,killBonus:40,backstabBonus:10,highGroundDmgBonus:10,ringoutBonus:145,barrelBonus:22,healThreshold:.92,healMult:2.35,healCritBonus:72,buffHpThreshold:.95,buffScore:48,peelKbBonus:14}};function Nl(r,e){let t=Ze(r,e);return _e(r,e.x,e.y,e.layerId)==="shrine"?!0:Ha(r,{x:e.x,y:e.y}).some(a=>{let n=mt(r,a.x,a.y,t?.elev??0,e.layerId);return n?_e(r,n.x,n.y,n.layerId||void 0)==="shrine":!1})}function sr(r,e,t){if(e.length===0)return{count:0,lethalCount:0};let a=new Set,n=new Set,i=[],o=[...e];for(;o.length>0;){let c=o.shift(),d=kt(r.props,r.stage,c.x,c.y,c.layerId);if(!d||d.prop!=="barrel-explosive"||a.has(d.key))continue;a.add(d.key);let p=We(r,c.x,c.y,c.layerId),m={x:c.x,y:c.y,layerId:(p?.layerId??c.layerId)||void 0},h=[m];for(let f of Ha(r,m)){let g=mt(r,f.x,f.y,p?.elev??0,m.layerId);g&&h.push({x:g.x,y:g.y,layerId:g.layerId||void 0})}for(let f of h){let g=ve(f.x,f.y,f.layerId);n.has(g)||(n.add(g),i.push(f));let u=kt(r.props,r.stage,f.x,f.y,f.layerId);u?.prop==="barrel-explosive"&&!a.has(u.key)&&o.push(f)}}let s=0,l=0;for(let c of i){let d=Ie(r,c.x,c.y,c.layerId);d&&d.team===t&&(s++,d.hp-d.statuses.shield<=28&&l++)}return{count:s,lethalCount:l}}function or(r,e,t){let a=r.units.filter(h=>h.team!==e.team&&h.alive&&!h.falling);if(a.length===0)return{};let n=r.units.filter(h=>h.team===e.team&&h.id!==e.id&&h.alive&&!h.falling),i=e.team==="hero"?e.aiRole??"tactical":"aggressive",o=Ol[i],s=[null,...sn(r,e).map(h=>({x:h.x,y:h.y,layerId:h.layerId}))],l=e.skills.map(h=>sa(e,h,t)).filter(h=>h!==null).filter(h=>!h.isPassive&&h.pa<=e.pa&&h.kind!=="leap");if(e.team==="hero"&&r.fury>=100&&e.ultimateId){let h=sa(e,e.ultimateId,t);h&&!h.isPassive&&!l.some(f=>f.id===h.id)&&l.push(h)}let c=l.some(h=>h.kind==="damage"&&!h.isUltimate&&h.maxRange>=3),d=n.some(h=>h.hp<h.maxHp*.65),p=-99999,m={};for(let h of s){let f=e.x,g=e.y,u=e.layerId;h&&(e.x=h.x,e.y=h.y,e.layerId=h.layerId);let x=Aa(r,e),y=Math.min(...a.map(S=>Ne(e.x,e.y,S.x,S.y))),w=-y*o.distPull;if(o.preferRangeBand&&(c||i==="support")){let[S,j]=o.preferRangeBand;y<S?w=-(S-y)*5.2:y>j?w=-(y-j)*2.4:w=6}let E=0;if(n.length>0&&o.allyProximity>0){let S=Math.min(...n.map(j=>Ne(e.x,e.y,j.x,j.y)));if(E=S<=2?o.allyProximity*2.2:S<=3?o.allyProximity:0,i==="guardian"&&d){let j=n.filter(M=>M.hp<M.maxHp*.65),P=Math.min(...j.map(M=>Ne(e.x,e.y,M.x,M.y)));E+=Math.max(0,4-P)*3.5}}let b=e.hp<e.maxHp*.85&&Nl(r,e)?8+(1-e.hp/e.maxHp)*14:0,I=x*o.elevWeight+w+E+b;I>p&&(p=I,m=h?{moveTo:h}:{});for(let S of l){let j=ra(r,e,S);for(let P of j){let M=Zn(r,e,S,P);if(!M.valid)continue;let A=I;if(S.isUltimate&&S.kind==="heal"&&S.aoe==="global"){let B=[e,...n],_=0,L=0,N=0,X=0;for(let he of B){let Ce=he.maxHp-he.hp;he.hp<he.maxHp*.85&&_++,he.hp<he.maxHp*.55&&L++,S.cleanseBurn&&he.statuses.burn>0&&N++,X+=Math.min(Ce,S.heal??0)}let ee=0,U=0,re=[],oe=S.kb?a.filter(he=>Ne(e.x,e.y,he.x,he.y)<=2):[];if(S.kb&&oe.length>0){let he={x:e.x,y:e.y,layerId:e.layerId};for(let Ce of oe){let ae=At(r,he,Ce,S.kb,e);ae.outcome==="ringout"?(ee++,U+=o.ringoutBonus):ae.outcome==="barrel-boom"?re.push(ae.to):ae.outcome==="collision-unit"||ae.outcome==="collision-prop"?U+=26+o.peelKbBonus:ae.outcome==="fall-drop"?U+=28+o.peelKbBonus:ae.outcome==="slide"&&_>0&&(U+=10+o.peelKbBonus)}}let te=sr(r,re,e.team);te.count>0?U-=te.count*125+te.lethalCount*55:re.length>0&&(U+=78*re.length);let fe=L>=1||_>=2||N>=1||X>=55,pe=ee>=1||oe.length>=2&&_>=1;if(!fe&&!pe)continue;A+=X*1.45+L*65+N*35+n.length*10+U+45}else if(S.kind==="heal"){let B=Ie(r,P.x,P.y,P.layerId);if(B&&B.team===e.team&&B.hp<B.maxHp*o.healThreshold){let _=B.maxHp-B.hp;A+=Math.min(_,S.heal??0)*o.healMult+(B.hp<B.maxHp*.5?o.healCritBonus:0)}else continue}else if(S.kind==="buff"){let B=M.affectedTiles.some(L=>{let N=Ie(r,L.x,L.y,L.layerId);return N&&N.team===e.team&&N.id!==e.id});if((e.hp<e.maxHp*o.buffHpThreshold||i==="guardian"&&e.statuses.shield<12||i==="support"&&B)&&S.shield)A+=o.buffScore+(B?18:0);else continue}else if(S.kind==="summon")if(S.summonProp==="barrel-explosive"){let B=0,_=0;for(let L of a)Ne(P.x,P.y,L.x,L.y)<=1&&B++;for(let L of[e,...n])Ne(P.x,P.y,L.x,L.y)<=1&&_++;if(B>0&&_===0)A+=36+B*24;else continue}else continue;else{let B=!1,_=0,L=0,N=!1,X=0,ee=!1,U=0;for(let te of M.affectedTiles){let fe=Ie(r,te.x,te.y,te.layerId);if(fe)if(fe.team!==e.team){B=!0,_++,fe.isBoss&&(N=!0);let pe=S.isUltimate?$a(r,e,fe,S).dmg:M.dmg??S.dmg??0;A+=pe*o.dmgMult,pe>=fe.hp&&(L++,A+=o.killBonus),M.facingTag==="backstab"&&(A+=o.backstabBonus),M.elevModPct>0&&(A+=o.highGroundDmgBonus),(M.lightBonus||S.isUltimate&&S.bonusVsFlying&&fe.flying)&&(A+=14)}else if(S.isUltimate&&S.shield){let pe=fe.hp<fe.maxHp*.85;fe.id===e.id?(A+=pe?18:6,pe&&(ee=!0)):(X++,A+=pe?30:16,pe&&(ee=!0))}else S.isUltimate||(A-=55)}let re=[];if(M.triggersBarrel)for(let te of M.affectedTiles)_e(r,te.x,te.y,te.layerId)==="barrel-explosive"&&re.push(te);for(let te of M.knockbacks)te.outcome==="ringout"?(U++,A+=o.ringoutBonus):te.outcome==="barrel-boom"?re.push(te.to):te.outcome==="collision-unit"||te.outcome==="collision-prop"?A+=26+o.peelKbBonus:te.outcome==="fall-drop"?A+=28+o.peelKbBonus:te.outcome==="slide"&&d&&(A+=o.peelKbBonus);let oe=sr(r,re,e.team);if(oe.count>0)A-=oe.count*125+oe.lethalCount*55;else{M.triggersBarrel&&(A+=o.barrelBonus);for(let te of M.knockbacks)te.outcome==="barrel-boom"&&(A+=78)}if(!B&&!M.triggersBarrel)continue;if(S.isUltimate){let te=M.triggersBarrel&&oe.count===0;if(!(_>=2||U>=1||te||_>=1&&(L>=1||N||a.length===1||X>=2||X>=1&&ee)))continue;A+=55+Math.max(0,_-1)*20}}A>p&&(p=A,m={moveTo:h??void 0,skill:S,targetCoord:P})}}e.x=f,e.y=g,e.layerId=u}return m}var ni=class{constructor(e,t,a,n,i){T(this,"state");T(this,"save");T(this,"campaignGraph");T(this,"skills");this.skills=t,this.save=a??Sa(),this.campaignGraph=i,this.state=cn(e,this.save,n,i)}setCampaignGraph(e){this.campaignGraph=e,this.state.campaignGraph=e}loadStage(e,t){return this.state=cn(e,this.save,t,this.campaignGraph),ls(this.state,this.save)}getLastBattleLoot(){return this.state.ended&&this.state.winner==="hero"&&this.state.lastBattleLoot?ei(this.state.lastBattleLoot):dn()}replaceSave(e){this.save=e}getHeroDerivedStats(e){let t=this.save.heroes[e];if(!t)return null;let a=this.state.stage.spawns.find(n=>n.id===e);return Lt(e,t,a,this.save.ownedEquipment)}previewHeroRoStats(e,t){let a=this.save.heroes[e];if(!a)return null;let n=this.state.stage.spawns.find(i=>i.id===e);return uo(e,a,t,n,this.save.ownedEquipment)}applyHeroRoStats(e,t){return Mo(this.save,e,t)}resetHeroRoStats(e){return Eo(this.save,e)}equipHeroItem(e,t,a){return Co(this.save,e,t,a)}unequipHeroSlot(e,t){return Io(this.save,e,t)}equipHeroCard(e,t,a,n=!1){return Ro(this.save,e,t,a,{allowTransfer:n})}unequipHeroCard(e,t){return Po(this.save,e,t)}equipHeroSkill(e,t){return Ao(this.save,e,t)}unequipHeroSkill(e,t){return jo(this.save,e,t)}setHeroEquippedSkills(e,t){return Lo(this.save,e,t)}getHeroSkillPool(e){return Bo(this.save,e)}isStageUnlocked(e){return qo(this.save,e,this.campaignGraph)}upgradeSkill(e,t){return Ho(this.save,e,t)}canEvolve(e){return $o(this.save,e)}getHeroClass(e){return Da(e,this.save.heroes[e]?.classId)}evolveClass(e,t){let a=Do(this.save,e,t);if(a){let n=this.state.units.find(s=>s.id===e),i=Da(e,t),o=this.save.heroes[e];if(n&&o){let s=n.maxHp,l=this.state.stage.spawns.find(h=>h.id===e),c=Lt(e,o,l,this.save.ownedEquipment),d=(o.equippedSkills??[]).filter(h=>!!be[h]&&!be[h].isUltimate&&(o.skills[h]??0)>=1).slice(0,Fe),p=d.filter(h=>!be[h].isPassive),m=d.filter(h=>be[h].isPassive);n.classId=i.id,n.name=i.name,n.role=i.role,n.emblem=i.emblem,n.emblemBg=i.emblemBg,n.sprite=i.sprite,n.equippedPassives=m,n.passiveId=m[0],n.ultimateId=i.ultimateId,n.druidForm=i.id==="druid"?"human":void 0,n.baseSkills=i.id==="druid"?[...p]:void 0,n.skillLevels={...o.skills,...i.ultimateId?{[i.ultimateId]:1}:{}},n.skills=p,n.maxHp=c.maxHp,n.hp=Math.min(n.maxHp,n.hp+Math.max(0,n.maxHp-s)),n.maxPm=c.maxPm,n.pm=Math.max(n.pm,n.maxPm),n.spd=c.spd,n.jump=c.jump,n.atk=c.atk,n.matk=c.matk,n.rangedAtk=c.rangedAtk,n.def=c.def,n.mdef=c.mdef,n.critPct=c.critPct,n.evasionPct=c.evasionPct,n.collisionBonusPct=c.collisionBonusPct,n.vsFlyingBonusPct=c.vsFlyingBonusPct,n.elemDmgPct=c.elemDmgPct,n.healBonusPct=c.healBonusPct,n.furyGainPct=c.furyGainPct,n.startShield=c.startShield,n.regenPerTurn=c.regenPerTurn,n.kbBonus=c.kbBonus,n.backstabBonusPct=c.backstabBonusPct,n.highGroundBonusPct=c.highGroundBonusPct,n.collisionDmgRedPct=c.collisionDmgRedPct,n.turn1BonusPm=c.turn1BonusPm}}return a}setFury(e){this.state.fury=Math.max(0,Math.min(100,Math.round(e)))}setAIRole(e,t){let a=To(this.save,e,t);if(a){let n=this.state.units.find(i=>i.id===e);n&&(n.aiRole=t)}return a}getActive(){return La(this.state)}getUnitAt(e,t,a){return Ie(this.state,e,t,a)}getElev(e,t,a){return Wt(this.state,e,t,a)}getTerrain(e,t,a){return Xn(this.state,e,t,a)}getProp(e,t,a){return _e(this.state,e,t,a)}getSkillDef(e){return this.skills[e]??null}getActiveSkill(e){let t=this.getActive();return t?sa(t,e,this.skills):null}getActiveUltimate(){let e=this.getActive();return!e||!e.ultimateId?null:sa(e,e.ultimateId,this.skills)}getFury(){return this.state.fury}canCastUltimate(){let e=this.getActive();return!!(e&&e.team==="hero"&&e.ultimateId&&this.state.fury>=100&&!this.state.ended)}getReachableForActive(){let e=this.getActive();return!e||!e.alive||this.state.ended?[]:sn(this.state,e)}getSkillTilesForActive(e){let t=this.getActive();if(!t||this.state.ended)return[];let a=sa(t,e,this.skills);return a?ra(this.state,t,a):[]}preview(e,t){let a=this.getActive();if(!a)return null;let n=sa(a,e,this.skills);return n?Zn(this.state,a,n,t):null}canUndoMove(){return this.state.undoStack.length>0&&!this.state.ended}moveActive(e){return Qo(this.state,e)}undoMove(){return er(this.state)}castSkill(e,t){let a=this.getActive();if(!a)return[];let n=sa(a,e,this.skills);return n?tr(this.state,a,n,t,this.save):[]}endTurn(){return Zo(this.state,this.save)}decideAI(){let e=this.getActive();return!e||!e.alive||this.state.ended?{}:or(this.state,e,this.skills)}completeFall(e){ar(this.state,e)}getBoss(){return nr(this.state)}getTurnRibbon(e=6){return ir(this.state,e)}getBattleXpSummaries(){return this.state.units.filter(e=>e.team==="hero").map(e=>{let t=this.state.levelsGainedThisBattle[e.id]??0;return{unitId:e.id,name:e.name,sprite:e.sprite,xpGained:this.state.xpEarnedThisBattle[e.id]??0,levelsGained:t,newLevel:this.save.heroes[e.id]?.level??e.lvl,skillPointsEarned:t}})}};function cs(){return typeof window<"u"&&(window.location.protocol==="http:"||window.location.protocol==="https:")}async function wn(){if(!cs())return{stages:[],diskAvailable:!1};try{let r=await fetch("/api/stages",{cache:"no-store"});if(r.ok){let e=await r.json();if(Array.isArray(e?.stages))return{stages:e.stages.map(a=>aa(JSON.stringify(a)).stage).filter(a=>!!a),diskAvailable:!0}}}catch{}try{let r=await fetch("./assets/stages/index.json",{cache:"no-store"});if(!r.ok)return{stages:[],diskAvailable:!1};let e=await r.json(),t=Array.isArray(e?.files)?e.files:[],a=[];for(let n of t)if(!(!n.fileName||typeof n.fileName!="string")&&!(n.fileName.includes("/")||n.fileName.includes("\\")||n.fileName.includes("..")))try{let i=await fetch(`./assets/stages/${encodeURIComponent(n.fileName)}`,{cache:"no-store"});if(!i.ok)continue;let o=aa(await i.text()).stage;o&&a.push(o)}catch{}return{stages:a,diskAvailable:!1}}catch{return{stages:[],diskAvailable:!1}}}async function rr(r){if(cs())try{let t=await fetch("/api/stages/save",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({stage:r})});if(t.ok){let a=await t.json();if(a?.ok)return Ba(r),{ok:!0,savedTo:"disk",fileName:a.fileName}}}catch{}let e=Ba(r);return e.ok?{ok:!0,savedTo:"local"}:{ok:!1,savedTo:"local",error:e.error}}async function lr(r){if(cs())try{if((await fetch(`/api/stages/${encodeURIComponent(r)}`,{method:"DELETE"})).ok)return{ok:!0,deletedFrom:"disk"}}catch{}return{ok:!0,deletedFrom:"local"}}var Jt={"cliff-of-harpies":{mapX:20,mapY:62,flowX:70,flowY:165,region:"Borda Sul \u2022 Manh\xE3",nextIds:["broken-wind-bridge"],isStart:!0},"broken-wind-bridge":{mapX:50,mapY:31,flowX:370,flowY:165,region:"Desfiladeiro \u2022 Vento",nextIds:["shattered-sky-altar"]},"shattered-sky-altar":{mapX:78,mapY:40,flowX:670,flowY:165,region:"Cume Solar \u2022 Ocaso",nextIds:[]}};function ii(r){let e=Math.max(1,Math.floor(r)),t=[[100,"C"],[90,"XC"],[50,"L"],[40,"XL"],[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]],a=e,n="";for(let[i,o]of t)for(;a>=i;)n+=o,a-=i;return n}function Yt(r,e,t){return Math.max(e,Math.min(t,r))}function Tt(r){return{version:1,nodes:r.nodes.map(e=>({...e,nextIds:[...e.nextIds]}))}}function Ht(r=je){let e=r.filter(n=>n.number!==99||!!Jt[n.id]),t=e.length>0?e:je;return{version:1,nodes:t.map((n,i)=>{let o=Jt[n.id],s=i+1<t.length?t[i+1].id:null;return{stageId:n.id,flowX:o?.flowX??70+i*300,flowY:o?.flowY??165,mapX:o?.mapX??Yt(18+i*24,8,92),mapY:o?.mapY??Yt(58-i%2*22,12,86),nextIds:o?o.nextIds.filter(l=>t.some(c=>c.id===l)):s?[s]:[],...i===0||o?.isStart?{isStart:!0}:{},...o?.region?{region:o.region}:{}}})}}function Tn(r,e){if(!r||typeof r!="object")return Ht(e??je);let t=r;if(!Array.isArray(t.nodes))return Ht(e??je);let a=e?new Set(e.map(s=>s.id)):null,n=new Set,i=[];for(let s=0;s<t.nodes.length;s++){let l=t.nodes[s];if(!l||typeof l!="object")continue;let c=l,d=typeof c.stageId=="string"?c.stageId.trim():"";if(!d||n.has(d)||a&&!a.has(d))continue;n.add(d);let p=Jt[d],m=typeof c.flowX=="number"&&Number.isFinite(c.flowX)?Yt(Math.round(c.flowX),16,4e3):p?.flowX??70+i.length*300,h=typeof c.flowY=="number"&&Number.isFinite(c.flowY)?Yt(Math.round(c.flowY),16,2400):p?.flowY??165,f=typeof c.mapX=="number"&&Number.isFinite(c.mapX)?Yt(Math.round(c.mapX*10)/10,4,96):p?.mapX??50,g=typeof c.mapY=="number"&&Number.isFinite(c.mapY)?Yt(Math.round(c.mapY*10)/10,8,90):p?.mapY??50,u=Array.isArray(c.nextIds)?c.nextIds:[],x=[];for(let w of u){if(typeof w!="string")continue;let E=w.trim();!E||E===d||x.includes(E)||x.push(E)}let y=typeof c.region=="string"&&c.region.trim()?c.region.trim():p?.region;i.push({stageId:d,flowX:m,flowY:h,mapX:f,mapY:g,nextIds:x,...c.isStart===!0?{isStart:!0}:{},...y?{region:y}:{}})}let o=new Set(i.map(s=>s.stageId));for(let s of i)s.nextIds=s.nextIds.filter(l=>o.has(l));if(i.length>0&&!i.some(s=>s.isStart)){let s=new Map;for(let c of i)s.set(c.stageId,0);for(let c of i)for(let d of c.nextIds)s.set(d,(s.get(d)??0)+1);let l=i.find(c=>(s.get(c.stageId)??0)===0)??i[0];l.isStart=!0}return{version:1,nodes:i}}function dr(r,e){return r.nodes.filter(t=>t.nextIds.includes(e)).map(t=>t.stageId)}function cr(r,e){let t=r.nodes.find(a=>a.stageId===e);return t?[...t.nextIds]:[]}function ca(r){if(r.nodes.length===0)return[];let e=new Map,t=new Map;for(let s of r.nodes)e.set(s.stageId,s),t.set(s.stageId,0);for(let s of r.nodes)for(let l of s.nextIds)e.has(l)&&t.set(l,(t.get(l)??0)+1);let a=s=>{s.sort((l,c)=>{let d=l.isStart?0:1,p=c.isStart?0:1;return d!==p?d-p:Math.abs(l.flowX-c.flowX)>24?l.flowX-c.flowX:l.flowY-c.flowY})},n=r.nodes.filter(s=>(t.get(s.stageId)??0)===0);a(n);let i=[],o=new Set;for(;n.length>0;){let s=n.shift();if(!o.has(s.stageId)){o.add(s.stageId),i.push(s);for(let l of s.nextIds){let c=e.get(l);if(!c||o.has(l))continue;let d=(t.get(l)??1)-1;t.set(l,d),d<=0&&(n.push(c),a(n))}}}if(i.length<r.nodes.length){let s=r.nodes.filter(l=>!o.has(l.stageId));a(s),i.push(...s)}return i}function pr(r,e){let t=new Map;for(let i of e)t.set(i.id,i);let a=ca(r),n=[];for(let i of a){let o=t.get(i.stageId);if(!o)continue;let s=n.length;n.push({stage:o,node:i,order:s,roman:ii(s+1)})}return n}function Mn(r,e,t){if(e===t)return!0;let a=new Map(r.nodes.map(o=>[o.stageId,o])),n=[t],i=new Set;for(;n.length>0;){let o=n.pop();if(o===e)return!0;if(i.has(o))continue;i.add(o);let s=a.get(o);if(s)for(let l of s.nextIds)i.has(l)||n.push(l)}return!1}function si(r,e,t){let a=Tt(r),n=a.nodes.find(o=>o.stageId===e),i=a.nodes.find(o=>o.stageId===t);return!n||!i?{graph:a,ok:!1,reason:"N\xF3 n\xE3o encontrado no fluxograma."}:e===t?{graph:a,ok:!1,reason:"Uma fase n\xE3o pode apontar para si mesma."}:n.nextIds.includes(t)?{graph:a,ok:!0}:Mn(a,e,t)?{graph:a,ok:!1,reason:"Liga\xE7\xE3o recusada: formaria um ciclo no fluxograma da campanha."}:(n.nextIds.push(t),{graph:a,ok:!0})}function ps(r,e,t){let a=Tt(r),n=a.nodes.find(i=>i.stageId===e);return n&&(n.nextIds=n.nextIds.filter(i=>i!==t)),a}function oi(r,e,t){let a=Tt(r);if(a.nodes.some(g=>g.stageId===e.id))return a;let n=ca(a),i=Jt[e.id],o;t?.afterStageId?o=a.nodes.find(g=>g.stageId===t.afterStageId):n.length>0&&(o=[...n].reverse().find(u=>u.nextIds.length===0)??n[n.length-1]);let s=a.nodes.length,l=o?o.nextIds.length*165:0,c=i?.flowX??(o?o.flowX+300:70+s*280),d=i?.flowY??(o?Yt(o.flowY+l,60,700):165),p=t?.mapX??i?.mapX??Yt(o?o.mapX+16:22+s*18,8,92),m=t?.mapY??i?.mapY??(o?Yt(o.mapY+(s%2===0?12:-12),12,86):50),h=t?.asStart??(a.nodes.length===0||!!i?.isStart),f={stageId:e.id,flowX:c,flowY:d,mapX:p,mapY:m,nextIds:[],...h?{isStart:!0}:{},...i?.region?{region:i.region}:{}};return a.nodes.push(f),o&&!t?.asStart&&!Mn(a,o.stageId,f.stageId)&&o.nextIds.push(f.stageId),a}function ri(r,e){let t=Tt(r);return t.nodes=t.nodes.filter(a=>a.stageId!==e).map(a=>({...a,nextIds:a.nextIds.filter(n=>n!==e)})),t.nodes.length>0&&!t.nodes.some(a=>a.isStart)&&(t.nodes[0].isStart=!0),t}function ur(r){let e=Tt(r);if(e.nodes.length===0)return e;let t=ca(e),a=new Map,n=new Map(e.nodes.map(o=>[o.stageId,o]));for(let o of t){a.has(o.stageId)||a.set(o.stageId,0);let s=a.get(o.stageId)??0;for(let l of o.nextIds){let c=a.get(l)??0;s+1>c&&a.set(l,s+1)}}let i=new Map;for(let o of t){let s=a.get(o.stageId)??0,l=i.get(s)??[];l.push(n.get(o.stageId)),i.set(s,l)}for(let[o,s]of i.entries()){let l=(s.length-1)*168,c=Math.max(70,Math.round(230-l/2));s.forEach((d,p)=>{d.flowX=70+o*290,d.flowY=c+p*168})}return e}var us="cronicas_juno_campaign_graph_v1";function mr(){try{let r=window.localStorage.getItem(us);if(!r)return null;let e=JSON.parse(r);return!e||!Array.isArray(e.nodes)?null:e}catch{return null}}function hr(r){try{return window.localStorage.setItem(us,JSON.stringify(r)),!0}catch{return!1}}function fr(){try{window.localStorage.removeItem(us)}catch{}}async function gr(r){try{if((await fetch("/api/health",{cache:"no-store"})).ok){let a=await fetch("/api/campaign",{cache:"no-store"});if(a.ok){let i=await a.json();if(i.ok&&i.graph){let o=Tn(i.graph,r);return hr(o),{graph:o,source:"disk",diskWritable:!0}}}let n=mr();return n?{graph:Tn(n,r),source:"local",diskWritable:!0}:{graph:Ht(r),source:"default",diskWritable:!0}}}catch{}if(typeof window<"u"&&window.location.protocol!=="file:")try{let t=await fetch("./assets/stages/campaign.json",{cache:"no-store"});if(t.ok){let a=await t.json();if(a&&Array.isArray(a.nodes))return{graph:Tn(a,r),source:"disk",diskWritable:!1}}}catch{}let e=mr();return e?{graph:Tn(e,r),source:"local",diskWritable:!1}:{graph:Ht(r),source:"default",diskWritable:!1}}async function br(r){let e=hr(r);try{let t=await fetch("/api/campaign/save",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({graph:r})}),a=await t.json();return t.ok&&a.ok?{ok:!0,savedToDisk:!0,savedToLocal:e,path:a.path??"assets/stages/campaign.json"}:{ok:e,savedToDisk:!1,savedToLocal:e,error:a.error??`HTTP ${t.status}`}}catch{return{ok:e,savedToDisk:!1,savedToLocal:e,error:"Servidor local n\xE3o ativo (npm run dev). Fluxo salvo no navegador."}}}var yr={"cliff-of-harpies":{chapter:"Cap\xEDtulo I",title:"Penhasco das Harpias",objective:"Derrote a Harpia Rainha e sua revoada",lines:[{speaker:"Espadachim",role:"Recruta \u2022 A\xE7o",sprite:"swordsman",side:"left",text:"O vento do abismo corta fundo... Mantenham o broquel firme e empurrem as harpias para a borda!"},{speaker:"Arqueiro",role:"Recruta \u2022 Arco",sprite:"archer-novice",side:"left",text:"J\xE1 tomei o plat\xF4 elevado. De l\xE1 de cima, nenhuma asa escapa da minha mira."},{speaker:"Novi\xE7a",role:"Recruta \u2022 F\xE9",sprite:"acolyte",side:"left",text:"A luz de Juno brilha sobre o penhasco. Aqueles barris no flanco podem decidir o combate."},{speaker:"Harpia Rainha",role:"Mini-Boss \u2022 Voador",sprite:"harpy-queen",side:"right",text:"Invasores tolos! O c\xE9u pertence \xE0 minha coroa \u2014 hoje seus passos acabam no abismo!"}]},"broken-wind-bridge":{chapter:"Cap\xEDtulo II",title:"Ponte dos Ventos",objective:"Atravesse as pontes e ven\xE7a a Soberana Tempestade",lines:[{speaker:"Arqueiro Real",role:"Atirador \u2022 Vento",sprite:"archer",side:"left",text:"Tr\xEAs pontes estreitas sobre o vazio... Um tiro bem dado e elas despencam antes de reagir."},{speaker:"Cavaleiro Sagrado",role:"Guardi\xE3o \u2022 Luz",sprite:"knight",side:"left",text:"Aten\xE7\xE3o aos barris nas cabeceiras! O estrondo pode varrer toda a vanguarda inimiga."},{speaker:"Sacerdotisa",role:"Celeste \u2022 Luz",sprite:"priestess",side:"left",text:"Ou\xE7o trov\xF5es entre as nuvens. A Soberana Tempestade vigia cada passo do outro lado."},{speaker:"Soberana Tempestade",role:"Mini-Boss \u2022 Raio",sprite:"harpy-storm",side:"right",text:"Atravessam meus c\xE9us de p\xE9s presos \xE0 terra? Venham \u2014 o raio e o abismo os aguardam!"}]},"shattered-sky-altar":{chapter:"Cap\xEDtulo III",title:"Altar do C\xE9u Partido",objective:"Conquiste o zigurate e derrote a Matriarca Rainha",lines:[{speaker:"Sacerdotisa",role:"Celeste \u2022 Luz",sprite:"priestess",side:"left",text:"O crep\xFAsculo arde sobre o Altar de Juno... \xC9 aqui que a tirania das asas termina."},{speaker:"Cavaleiro Sagrado",role:"Guardi\xE3o \u2022 Luz",sprite:"knight",side:"left",text:"Tomemos as escadarias degrau por degrau. Nenhuma rajada vai quebrar a nossa forma\xE7\xE3o."},{speaker:"Arqueiro Real",role:"Atirador \u2022 Vento",sprite:"archer",side:"left",text:"Barris nas encostas e quedas nos flancos. Um disparo preciso no topo muda o destino de Juno."},{speaker:"Matriarca Rainha",role:"BOSS \u2022 Soberana",sprite:"harpy-queen",side:"right",text:"Ousaram escalar o trono do c\xE9u partido? Curvem-se \xE0 borrasca final \u2014 ou despenquem para sempre!"}]}},vr={egide_aurora:{title:"\xC9gide da Aurora",quote:"Pela luz de Juno, nenhum mal cruzar\xE1 meu escudo!",accent:"#fde047"},tempestade_plumas:{title:"Tempestade de Plumas",quote:"O c\xE9u responde ao arco \u2014 caiam com o vendaval!",accent:"#6ee7b7"},halito_sol:{title:"H\xE1lito do Sol",quote:"Que a alvorada cure as feridas e varra as sombras!",accent:"#fef08a"},juizo_egide:{title:"Ju\xEDzo da \xC9gide",quote:"Muralha sagrada de Juno \u2014 que a luz proteja cada aliado!",accent:"#f59e0b"},furia_fauna:{title:"F\xFAria da Fauna",quote:"Esp\xEDritos da mata, atendam ao chamado da floresta!",accent:"#34d399"},cem_sois:{title:"F\xFAria dos Cem S\xF3is",quote:"Um cent\xE9simo golpe pela alvorada \u2014 sintam a palma celeste!",accent:"#fb923c"}};function ms(r,e,t){return Math.max(e,Math.min(t,r))}var li=class{constructor(){T(this,"ctx",null);T(this,"dryBus",null);T(this,"echoSend",null);T(this,"masterGain",null);T(this,"noiseBuffer",null);T(this,"canPan",!1);T(this,"muted",!1)}unlock(){try{if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.buildBusGraph(this.ctx)}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}catch{}}buildBusGraph(e){this.canPan=typeof e.createStereoPanner=="function";let t=e.currentTime,a=e.createDynamicsCompressor();a.threshold.setValueAtTime(-12,t),a.knee.setValueAtTime(18,t),a.ratio.setValueAtTime(5,t),a.attack.setValueAtTime(.005,t),a.release.setValueAtTime(.18,t);let n=e.createGain();n.gain.setValueAtTime(1,t);let i=e.createGain();i.gain.setValueAtTime(1,t);let o=e.createGain();o.gain.setValueAtTime(.65,t);let s=e.createDelay(.5);s.delayTime.setValueAtTime(.085,t);let l=e.createDelay(.5);l.delayTime.setValueAtTime(.132,t);let c=e.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(2400,t);let d=e.createBiquadFilter();d.type="lowpass",d.frequency.setValueAtTime(2150,t);let p=e.createGain();p.gain.setValueAtTime(.24,t);let m=e.createGain();m.gain.setValueAtTime(.22,t);let h=e.createGain();h.gain.setValueAtTime(.26,t);let f=e.createGain();if(f.gain.setValueAtTime(.24,t),o.connect(s),o.connect(l),s.connect(c),l.connect(d),c.connect(p),p.connect(l),d.connect(m),m.connect(s),this.canPan){let g=e.createStereoPanner();g.pan.setValueAtTime(-.55,t);let u=e.createStereoPanner();u.pan.setValueAtTime(.55,t),c.connect(h),h.connect(g),g.connect(n),d.connect(f),f.connect(u),u.connect(n)}else c.connect(h),h.connect(n),d.connect(f),f.connect(n);i.connect(n),n.connect(a),a.connect(e.destination),this.dryBus=i,this.echoSend=o,this.masterGain=n,this.noiseBuffer=this.createNoiseBuffer(e,1.5)}createNoiseBuffer(e,t){let a=Math.max(1,Math.floor(e.sampleRate*t)),n=e.createBuffer(1,a,e.sampleRate),i=n.getChannelData(0);for(let o=0;o<a;o++)i[o]=Math.random()*2-1;return n}isReady(){return!this.muted&&!!this.ctx&&!!this.dryBus&&!!this.echoSend&&this.ctx.state!=="closed"}pitchRand(e=.06){return e<=0?1:1+(Math.random()*2-1)*e}route(e,t=0,a=.16){if(!this.ctx||!this.dryBus||!this.echoSend)return;let n=e;if(this.canPan&&t!==0){let i=this.ctx.createStereoPanner();i.pan.setValueAtTime(ms(t,-1,1),this.ctx.currentTime),e.connect(i),n=i}if(n.connect(this.dryBus),a>.001){let i=this.ctx.createGain();i.gain.setValueAtTime(ms(a,0,1),this.ctx.currentTime),n.connect(i),i.connect(this.echoSend)}}tone(e,t,a,n="triangle",i=.08,o=0,s={}){if(!this.isReady()||!this.ctx)return;let l=this.ctx,c=Math.max(.015,a),d=l.currentTime+Math.max(0,o),p=this.pitchRand(s.jitter??.06),m=Math.max(20,e*p),h=Math.max(20,t*p),f=l.createOscillator();f.type=s.type??n,f.frequency.setValueAtTime(m,d),Math.abs(h-m)>.5&&f.frequency.exponentialRampToValueAtTime(h,d+c);let g=f;if(s.filterFreq){let y=l.createBiquadFilter();y.type="lowpass",y.frequency.setValueAtTime(Math.max(80,s.filterFreq),d),f.connect(y),g=y}let u=l.createGain(),x=Math.min(s.attack??.01,c*.45);u.gain.setValueAtTime(1e-4,d),u.gain.linearRampToValueAtTime(Math.max(2e-4,s.peak??i),d+x),u.gain.exponentialRampToValueAtTime(1e-4,d+c),g.connect(u),this.route(u,s.pan??0,s.send??.16),f.start(d),f.stop(d+c+.03)}noise(e=.16,t=.08,a=0,n=1200,i=260,o={}){if(!this.isReady()||!this.ctx||!this.noiseBuffer)return;let s=this.ctx,l=Math.max(.02,e),c=s.currentTime+Math.max(0,a),d=this.pitchRand(o.jitter??.06),p=s.createBufferSource();p.buffer=this.noiseBuffer,p.loop=l>1.2;let m=s.createBiquadFilter();m.type=o.filterType??"bandpass",m.Q.setValueAtTime(o.q??1.1,c),m.frequency.setValueAtTime(Math.max(40,n*d),c),m.frequency.exponentialRampToValueAtTime(Math.max(40,i*d),c+l);let h=s.createGain(),f=o.attack??.006;f>.008?(h.gain.setValueAtTime(1e-4,c),h.gain.linearRampToValueAtTime(Math.max(2e-4,o.peak??t),c+Math.min(f,l*.5)),h.gain.exponentialRampToValueAtTime(1e-4,c+l)):(h.gain.setValueAtTime(Math.max(2e-4,o.peak??t),c),h.gain.exponentialRampToValueAtTime(1e-4,c+l)),p.connect(m),m.connect(h),this.route(h,o.pan??0,o.send??.18);let g=Math.max(0,this.noiseBuffer.duration-Math.min(l,this.noiseBuffer.duration-.05));p.start(c,Math.random()*g),p.stop(c+l+.03)}click(){this.tone(620,820,.055,"triangle",.05,0,{send:.1,jitter:.05}),this.tone(1240,980,.03,"sine",.018,.004,{send:.08,jitter:.05})}rotate(){this.tone(320,480,.085,"sine",.048,0,{send:.14,pan:(Math.random()-.5)*.25}),this.noise(.06,.018,0,1400,2200,{q:2,send:.1})}step(){let e=(Math.random()-.5)*.22;this.noise(.065,.045,0,720,210,{q:1,pan:e,send:.12}),this.tone(160,92,.055,"triangle",.038,0,{pan:e,send:.08})}undo(){this.tone(480,320,.085,"sine",.048,0,{send:.14}),this.tone(360,240,.075,"triangle",.025,.02,{send:.14})}slash(){let e=(Math.random()-.5)*.35;this.noise(.12,.13,0,2400,320,{q:.9,pan:e,send:.22}),this.tone(260,68,.14,"sawtooth",.072,0,{filterFreq:1350,pan:e,send:.2}),this.tone(1180,420,.07,"triangle",.032,.01,{pan:e,send:.24})}shieldSlam(){this.noise(.15,.15,0,960,150,{q:.8,send:.28}),this.tone(155,48,.2,"square",.068,0,{filterFreq:680,send:.22}),this.tone(420,180,.11,"triangle",.042,.01,{send:.25})}arrow(){let e=(Math.random()-.5)*.4;this.noise(.11,.09,0,2800,820,{q:1.5,pan:e,send:.2}),this.tone(960,290,.13,"triangle",.068,0,{pan:e,send:.18})}solar(){this.tone(440,880,.24,"sine",.072,0,{send:.38,jitter:.03}),this.tone(660,1320,.26,"triangle",.052,.04,{send:.42,pan:.2,jitter:.03}),this.noise(.18,.065,.02,2400,620,{send:.36})}wind(){this.noise(.3,.115,0,1200,260,{q:1.4,send:.34,attack:.03}),this.tone(390,145,.26,"sine",.062,0,{send:.32})}heal(){let e=this.pitchRand(.015);this.tone(523*e,659*e,.2,"sine",.068,0,{send:.38,pan:-.15,jitter:0}),this.tone(659*e,784*e,.24,"sine",.066,.07,{send:.42,pan:.05,jitter:0}),this.tone(784*e,1046*e,.32,"sine",.058,.14,{send:.48,pan:.2,jitter:0})}shield(){let e=this.pitchRand(.015);this.tone(392*e,587*e,.2,"triangle",.066,0,{send:.32,jitter:0}),this.tone(587*e,784*e,.18,"sine",.054,.055,{send:.36,jitter:0})}collision(){this.noise(.16,.14,0,620,110,{q:.9,send:.26}),this.tone(114,44,.2,"sawtooth",.082,0,{filterFreq:520,send:.22})}explosion(){this.noise(.46,.19,0,1020,82,{filterType:"lowpass",send:.42}),this.tone(124,30,.46,"sawtooth",.115,0,{filterFreq:380,send:.36}),this.tone(240,52,.28,"triangle",.078,.025,{send:.3}),this.noise(.24,.1,.05,2200,320,{pan:.25,send:.38})}fall(){this.tone(860,100,.8,"sine",.085,0,{send:.32,jitter:.04}),this.noise(.28,.09,.56,1280,160,{send:.35})}ultimate(){let e=this.pitchRand(.01);[392,523,659,784,1046].forEach((t,a)=>{this.tone(t*e,t*1.015*e,.36,"triangle",.072,a*.055,{pan:(a-2)*.22,send:.44,jitter:0})}),this.noise(.34,.095,.12,2400,420,{send:.42})}turnChime(){let e=this.pitchRand(.01);this.tone(659*e,659*e,.12,"sine",.044,0,{send:.26,pan:-.1,jitter:0}),this.tone(880*e,880*e,.16,"sine",.04,.06,{send:.32,pan:.1,jitter:0})}victory(){let e=this.pitchRand(.01);[523,659,784,1046,1318].forEach((t,a)=>{this.tone(t*e,t*1.004*e,.34,"triangle",.075,a*.105,{pan:(a-2)*.18,send:.42,jitter:0})})}defeat(){let e=this.pitchRand(.01);[392,349,311,220].forEach((t,a)=>{this.tone(t*e,t*.96*e,.38,"sawtooth",.058,a*.155,{filterFreq:860,send:.4,jitter:0})})}hoverTick(){let e=(Math.random()-.5)*.2;this.tone(1180,1420,.028,"sine",.024,0,{send:.05,pan:e,jitter:.06})}skillOpen(){this.tone(440,660,.085,"triangle",.042,0,{send:.22,pan:-.14,jitter:.03}),this.tone(660,990,.11,"sine",.036,.038,{send:.28,pan:.16,jitter:.03}),this.noise(.07,.024,.01,2600,1400,{q:1.8,send:.18})}critical(){this.tone(160,38,.28,"sawtooth",.11,0,{filterFreq:480,send:.28,jitter:.03}),this.noise(.18,.16,0,3600,420,{q:.9,send:.42}),this.tone(1480,1120,.22,"triangle",.068,.012,{send:.48,pan:-.25,jitter:.02}),this.tone(1975,1680,.34,"sine",.055,.022,{send:.56,pan:.28,jitter:.02})}thunder(){this.noise(.14,.19,0,4200,680,{q:.7,pan:-.25,send:.45}),this.noise(1.15,.17,.04,420,65,{filterType:"lowpass",pan:.1,send:.55,attack:.04}),this.noise(.75,.11,.38,290,58,{filterType:"lowpass",pan:-.35,send:.5,attack:.08}),this.tone(92,30,.72,"sawtooth",.095,.02,{filterFreq:190,send:.44})}windGust(){this.noise(.72,.13,0,320,1480,{q:2.2,pan:-.45,send:.46,attack:.16}),this.noise(.68,.1,.22,1380,280,{q:2.4,pan:.45,send:.48,attack:.12}),this.tone(280,520,.45,"sine",.028,.06,{pan:-.2,send:.42})}shrineHeal(){let e=this.pitchRand(.01),t=[523,659,784,988,1175,1568];t.forEach((a,n)=>{this.tone(a*e,a*1.003*e,.62-n*.03,"sine",.046,n*.065,{pan:(n/(t.length-1)-.5)*.7,send:.6,attack:.04,jitter:0})}),this.tone(262*e,523*e,.72,"triangle",.036,0,{send:.52,attack:.12,jitter:0})}crateBreak(){this.tone(185,72,.12,"triangle",.088,0,{send:.18}),this.noise(.11,.13,0,1500,340,{q:1.4,pan:-.15,send:.22}),this.noise(.09,.11,.045,2200,620,{q:2,pan:.25,send:.24}),this.noise(.08,.085,.095,1850,480,{q:2.2,pan:-.22,send:.24}),this.tone(420,210,.07,"square",.032,.035,{filterFreq:950,pan:.2,send:.16})}furyGain(e){let t=ms(e>1?e/100:e,0,1),a=280+t*360;this.tone(a,a*1.48,.22,"triangle",.042+t*.032,0,{send:.34,jitter:.02}),this.tone(a*1.5,a*2,.18,"sine",.028+t*.026,.04,{send:.4,jitter:.02})}furyReady(){let e=this.pitchRand(.008);this.tone(147*e,220*e,.34,"sawtooth",.055,0,{filterFreq:720,send:.34,jitter:0}),[440,554,659,880,1318].forEach((t,a)=>{this.tone(t*e,t*1.008*e,.48,a<2?"triangle":"sine",.054,a*.042,{pan:(a-2)*.22,send:.52,jitter:0})}),this.noise(.28,.075,.06,2600,900,{q:1.4,send:.44})}ultimateCutIn(){this.noise(.24,.15,0,4600,380,{q:1.2,pan:-.5,send:.48}),this.tone(135,34,.56,"sawtooth",.12,.03,{filterFreq:320,send:.4}),this.tone(220,880,.28,"triangle",.058,0,{send:.46,jitter:.01}),[523,659,784,1046,1568].forEach((e,t)=>{this.tone(e,e*1.005,.68,t%2===0?"triangle":"sine",.056,.12+t*.025,{pan:(t-2)*.26,send:.62,attack:.018,jitter:0})})}levelUp(){let e=[523,659,784,988,1046,1175,1318,1568];e.forEach((t,a)=>{let n=a*.068;this.tone(t,t*1.002,a===e.length-1?.85:.36,"triangle",a===e.length-1?.07:.055,n,{pan:(a/(e.length-1)-.5)*.72,send:.5,jitter:0})}),[523,659,784,1175].forEach(t=>{this.tone(t,t,.95,"sine",.036,.48,{send:.58,attack:.06,jitter:0})})}bossRoar(){this.tone(108,42,.92,"sawtooth",.105,0,{filterFreq:360,send:.48,jitter:.04}),this.tone(116,46,.9,"sawtooth",.088,.02,{filterFreq:420,pan:-.25,send:.52,jitter:.04}),this.tone(72,28,1.05,"triangle",.11,.04,{send:.42,jitter:.03}),this.noise(.95,.16,.03,920,160,{q:1.9,pan:.12,send:.56,attack:.09}),this.noise(.75,.11,.18,420,95,{filterType:"lowpass",pan:-.18,send:.55,attack:.12})}victoryFanfare(){let e=[{t:0,notes:[523,659,784],dur:.18,peak:.056,kick:!0},{t:.15,notes:[587,740,880],dur:.18,peak:.056},{t:.3,notes:[659,784,988],dur:.22,peak:.06},{t:.5,notes:[784,988,1175],dur:.38,peak:.064,kick:!0},{t:.86,notes:[698,880,1046],dur:.34,peak:.06},{t:1.18,notes:[784,1046,1318,1568],dur:1.15,peak:.066,kick:!0}];for(let t of e)t.kick&&this.tone(118,42,.24,"sine",.095,t.t,{send:.3,jitter:0}),t.notes.forEach((a,n)=>{this.tone(a,a*1.003,t.dur,n===0?"sawtooth":"triangle",t.peak*.8,t.t,{filterFreq:n===0?1550:void 0,pan:(n-(t.notes.length-1)/2)*.22,send:.48,jitter:0})});this.noise(.32,.055,1.18,3600,1200,{q:1.2,send:.56})}dialogueBlip(){let e=(Math.random()-.5)*.12,t=360+Math.random()*60;this.tone(t,t*.94,.038,"triangle",.028,0,{send:.06,pan:e,filterFreq:1400,jitter:.06})}};function Oa(r){return 440*Math.pow(2,(r-69)/12)}function di(r,e,t){return Math.max(e,Math.min(t,r))}var Fl=[{root:41,notes:[53,60,64,67,69]},{root:41,notes:[53,62,67,71,76]},{root:40,notes:[52,59,62,67,71]},{root:45,notes:[57,60,64,67,71]},{root:38,notes:[50,57,60,64,65]},{root:47,notes:[59,62,67,69,74]},{root:48,notes:[55,60,64,67,71]},{root:41,notes:[53,60,64,69,71]}],zl=[{step:2,midi:81,durSteps:6,gain:.032},{step:11,midi:83,durSteps:5,gain:.03},{step:20,midi:79,durSteps:6,gain:.028},{step:28,midi:76,durSteps:4,gain:.026},{step:34,midi:81,durSteps:6,gain:.032},{step:42,midi:86,durSteps:6,gain:.028},{step:50,midi:84,durSteps:6,gain:.03},{step:58,midi:83,durSteps:6,gain:.034}],Gl=[{root:43,notes:[55,62,66,69,71]},{root:42,notes:[54,62,66,69,74]},{root:40,notes:[52,59,62,67,71]},{root:48,notes:[55,60,64,67,71]},{root:47,notes:[55,59,62,67,74]},{root:45,notes:[57,60,64,67,71]},{root:48,notes:[55,60,64,67,74]},{root:38,notes:[50,57,62,66,69]}],Vl=[{step:0,midi:74,durSteps:3,gain:.072},{step:3,midi:78,durSteps:1,gain:.056},{step:4,midi:79,durSteps:4,gain:.075},{step:8,midi:78,durSteps:2,gain:.068},{step:10,midi:74,durSteps:2,gain:.064},{step:12,midi:71,durSteps:4,gain:.068},{step:16,midi:72,durSteps:2,gain:.068},{step:18,midi:74,durSteps:2,gain:.07},{step:20,midi:76,durSteps:4,gain:.074},{step:26,midi:74,durSteps:2,gain:.062},{step:28,midi:71,durSteps:4,gain:.065},{step:32,midi:74,durSteps:3,gain:.074},{step:35,midi:79,durSteps:1,gain:.06},{step:36,midi:81,durSteps:4,gain:.078},{step:40,midi:79,durSteps:2,gain:.07},{step:42,midi:76,durSteps:2,gain:.065},{step:44,midi:72,durSteps:4,gain:.066},{step:48,midi:74,durSteps:2,gain:.066},{step:50,midi:76,durSteps:2,gain:.07},{step:52,midi:79,durSteps:3,gain:.074},{step:56,midi:78,durSteps:4,gain:.07},{step:60,midi:74,durSteps:4,gain:.06}],Ul=[{root:38,notes:[50,57,60,64,65]},{root:38,notes:[50,55,59,62,67]},{root:40,notes:[52,55,59,62,67]},{root:41,notes:[53,57,60,64,69]},{root:38,notes:[50,57,60,62,65]},{root:45,notes:[57,60,64,67,69]},{root:43,notes:[55,59,62,64,67]},{root:45,notes:[57,62,64,67,69]}],Wl=[{step:0,midi:69,durSteps:2,gain:.062},{step:2,midi:72,durSteps:1,gain:.05},{step:3,midi:74,durSteps:2,gain:.064},{step:6,midi:71,durSteps:2,gain:.052},{step:8,midi:69,durSteps:3,gain:.058},{step:11,midi:67,durSteps:2,gain:.048},{step:14,midi:64,durSteps:2,gain:.05},{step:16,midi:67,durSteps:2,gain:.058},{step:19,midi:71,durSteps:2,gain:.056},{step:22,midi:69,durSteps:2,gain:.052},{step:24,midi:65,durSteps:3,gain:.06},{step:27,midi:69,durSteps:2,gain:.052},{step:30,midi:72,durSteps:2,gain:.054},{step:32,midi:74,durSteps:2,gain:.064},{step:34,midi:72,durSteps:1,gain:.048},{step:35,midi:71,durSteps:2,gain:.056},{step:38,midi:67,durSteps:2,gain:.052},{step:40,midi:69,durSteps:3,gain:.06},{step:43,midi:64,durSteps:2,gain:.048},{step:46,midi:62,durSteps:2,gain:.05},{step:48,midi:67,durSteps:2,gain:.056},{step:51,midi:69,durSteps:2,gain:.056},{step:54,midi:71,durSteps:2,gain:.058},{step:56,midi:69,durSteps:3,gain:.058},{step:60,midi:64,durSteps:4,gain:.048}],Kl=[{step:12,midi:76,durSteps:5,gain:.038},{step:28,midi:74,durSteps:5,gain:.035},{step:44,midi:79,durSteps:5,gain:.036},{step:58,midi:76,durSteps:6,gain:.034}],Xl=[{root:33,notes:[57,60,64,69]},{root:29,notes:[53,57,60,64]},{root:38,notes:[50,53,57,60]},{root:40,notes:[52,56,59,62]},{root:33,notes:[57,60,64,72]},{root:31,notes:[55,59,62,67]},{root:29,notes:[53,57,60,64]},{root:40,notes:[52,56,59,64]}],Yl=[{step:0,midi:69,durSteps:6,gain:.068},{step:6,midi:72,durSteps:2,gain:.062},{step:8,midi:71,durSteps:4,gain:.064},{step:12,midi:69,durSteps:4,gain:.06},{step:16,midi:72,durSteps:6,gain:.072},{step:22,midi:74,durSteps:2,gain:.066},{step:24,midi:76,durSteps:4,gain:.076},{step:28,midi:71,durSteps:4,gain:.068},{step:32,midi:76,durSteps:6,gain:.074},{step:38,midi:74,durSteps:2,gain:.066},{step:40,midi:72,durSteps:4,gain:.066},{step:44,midi:71,durSteps:4,gain:.064},{step:48,midi:69,durSteps:4,gain:.066},{step:52,midi:72,durSteps:4,gain:.068},{step:56,midi:76,durSteps:4,gain:.078},{step:60,midi:75,durSteps:2,gain:.064},{step:62,midi:76,durSteps:2,gain:.072}],ci=class{constructor(){T(this,"ctx",null);T(this,"masterGain",null);T(this,"duckGain",null);T(this,"muteGain",null);T(this,"dryBus",null);T(this,"reverbSend",null);T(this,"noiseBuffer",null);T(this,"canPan",!1);T(this,"muted",!1);T(this,"volume",.55);T(this,"currentTrack",null);T(this,"activeSession",null);T(this,"sessionSeq",0)}unlock(){try{if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.buildMasterGraph(this.ctx)}this.ctx.state==="suspended"?this.ctx.resume().then(()=>{this.currentTrack&&!this.activeSession&&this.startTrack(this.currentTrack)}).catch(()=>{}):this.currentTrack&&!this.activeSession&&this.startTrack(this.currentTrack)}catch{}}buildMasterGraph(e){this.canPan=typeof e.createStereoPanner=="function";let t=e.createDynamicsCompressor();t.threshold.setValueAtTime(-16,e.currentTime),t.knee.setValueAtTime(22,e.currentTime),t.ratio.setValueAtTime(4,e.currentTime),t.attack.setValueAtTime(.015,e.currentTime),t.release.setValueAtTime(.25,e.currentTime);let a=e.createGain();a.gain.setValueAtTime(this.muted?1e-4:1,e.currentTime);let n=e.createGain();n.gain.setValueAtTime(1,e.currentTime);let i=e.createGain();i.gain.setValueAtTime(this.volume,e.currentTime);let o=e.createGain();o.gain.setValueAtTime(1,e.currentTime);let s=e.createGain();s.gain.setValueAtTime(.85,e.currentTime);let l=e.createBiquadFilter();l.type="highpass",l.frequency.setValueAtTime(150,e.currentTime);let c=e.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(2900,e.currentTime);let d=e.createDelay(1);d.delayTime.setValueAtTime(.29,e.currentTime);let p=e.createDelay(1);p.delayTime.setValueAtTime(.43,e.currentTime);let m=e.createDelay(1);m.delayTime.setValueAtTime(.17,e.currentTime);let h=e.createBiquadFilter();h.type="lowpass",h.frequency.setValueAtTime(2100,e.currentTime);let f=e.createBiquadFilter();f.type="lowpass",f.frequency.setValueAtTime(1950,e.currentTime);let g=e.createGain();g.gain.setValueAtTime(.4,e.currentTime);let u=e.createGain();u.gain.setValueAtTime(.36,e.currentTime);let x=e.createGain();x.gain.setValueAtTime(.22,e.currentTime);let y=e.createGain();y.gain.setValueAtTime(.44,e.currentTime);let w=e.createGain();w.gain.setValueAtTime(.44,e.currentTime);let E=e.createGain();if(E.gain.setValueAtTime(.24,e.currentTime),s.connect(l),l.connect(c),c.connect(d),c.connect(p),c.connect(m),d.connect(h),p.connect(f),h.connect(g),g.connect(p),f.connect(u),u.connect(d),m.connect(x),x.connect(m),this.canPan){let b=e.createStereoPanner();b.pan.setValueAtTime(-.68,e.currentTime);let I=e.createStereoPanner();I.pan.setValueAtTime(.68,e.currentTime),h.connect(y),y.connect(b),b.connect(i),f.connect(w),w.connect(I),I.connect(i)}else h.connect(y),y.connect(i),f.connect(w),w.connect(i);m.connect(E),E.connect(i),o.connect(i),i.connect(n),n.connect(a),a.connect(t),t.connect(e.destination),this.dryBus=o,this.reverbSend=s,this.masterGain=i,this.duckGain=n,this.muteGain=a,this.noiseBuffer=this.createNoiseBuffer(e,4)}createNoiseBuffer(e,t){let a=Math.max(1,Math.floor(e.sampleRate*t)),n=e.createBuffer(1,a,e.sampleRate),i=n.getChannelData(0),o=0,s=0,l=0;for(let d=0;d<a;d++){let p=Math.random()*2-1;o=.997*o+p*.029,s=.985*s+p*.032,l=.95*l+p*.048,i[d]=di((o+s+l+p*.18)*1.4,-1,1)}let c=Math.min(2048,Math.floor(a/8));for(let d=0;d<c;d++){let p=d/c,m=i[a-c+d];i[d]=i[d]*p+m*(1-p)}return n}play(e){if(this.currentTrack=e,!(!this.ctx&&(this.unlock(),!this.ctx))&&this.ctx.state!=="closed"){if(this.ctx.state==="suspended"){this.ctx.resume().then(()=>{this.currentTrack===e&&(!this.activeSession||this.activeSession.track!==e)&&this.startTrack(e)}).catch(()=>{});return}this.activeSession&&!this.activeSession.stopped&&this.activeSession.track===e||this.startTrack(e)}}stop(){this.currentTrack=null,this.fadeOutSession(this.activeSession,.24),this.activeSession=null}setMuted(e){if(this.muted=e,!this.ctx||!this.muteGain||this.ctx.state==="closed")return;let t=this.ctx.currentTime;this.muteGain.gain.cancelScheduledValues(t),this.muteGain.gain.setValueAtTime(Math.max(1e-4,this.muteGain.gain.value),t),this.muteGain.gain.exponentialRampToValueAtTime(e?1e-4:1,t+.06)}setVolume(e){if(this.volume=di(e,0,1),!this.ctx||!this.masterGain||this.ctx.state==="closed")return;let t=this.ctx.currentTime;this.masterGain.gain.cancelScheduledValues(t),this.masterGain.gain.setValueAtTime(Math.max(1e-4,this.masterGain.gain.value),t),this.masterGain.gain.linearRampToValueAtTime(this.volume,t+.08)}duckFor(e,t=.25){if(!this.ctx||!this.duckGain||this.ctx.state==="closed")return;let a=Math.max(.15,e),n=di(t,.02,1),i=this.ctx.currentTime,o=this.duckGain.gain;o.cancelScheduledValues(i),o.setValueAtTime(Math.max(1e-4,o.value),i),o.exponentialRampToValueAtTime(n,i+.08),o.setValueAtTime(n,i+a),o.exponentialRampToValueAtTime(1,i+a+.45)}getCurrentTrack(){return this.currentTrack}startTrack(e){if(!this.ctx||!this.dryBus||!this.reverbSend||this.ctx.state==="closed")return;this.activeSession&&(this.fadeOutSession(this.activeSession,.35),this.activeSession=null);let t=this.ctx,a=t.currentTime,n=t.createGain();n.gain.setValueAtTime(1e-4,a),n.gain.linearRampToValueAtTime(1,a+(e==="victory"?.08:.45));let i=t.createGain();i.gain.setValueAtTime(e==="sunset"?.34:.52,a),n.connect(this.dryBus),n.connect(i),i.connect(this.reverbSend);let o={id:++this.sessionSeq,track:e,bus:n,sources:new Set,schedulerTimer:null,ambientTimers:[],cleanupTimer:null,stopped:!1};switch(this.activeSession=o,e){case"title":this.runTitle(o);break;case"morning":this.runMorning(o);break;case"breezy":this.runBreezy(o);break;case"sunset":this.runSunset(o);break;case"victory":this.runVictory(o);break;case"defeat":this.runDefeat(o);break}}fadeOutSession(e,t){if(!e||e.stopped)return;e.stopped=!0,e.schedulerTimer!==null&&(window.clearInterval(e.schedulerTimer),e.schedulerTimer=null);for(let n of e.ambientTimers)window.clearTimeout(n);if(e.ambientTimers.length=0,!this.ctx||this.ctx.state==="closed"){e.sources.clear();return}let a=this.ctx.currentTime;try{e.bus.gain.cancelScheduledValues(a),e.bus.gain.setValueAtTime(Math.max(1e-4,e.bus.gain.value),a),e.bus.gain.linearRampToValueAtTime(1e-4,a+t)}catch{}e.cleanupTimer=window.setTimeout(()=>{for(let n of e.sources){try{n.stop()}catch{}try{n.disconnect()}catch{}}e.sources.clear();try{e.bus.disconnect()}catch{}e.cleanupTimer=null},Math.ceil((t+.08)*1e3))}isSessionActive(e){return!e.stopped&&this.activeSession===e&&!!this.ctx&&this.ctx.state==="running"}trackSource(e,t){e.sources.add(t),t.onended=()=>{e.sources.delete(t);try{t.disconnect()}catch{}}}connectWithPan(e,t,a=0){if(!this.ctx||!this.canPan||a===0)return t.connect(e.bus),t;let n=this.ctx.createStereoPanner();return n.pan.setValueAtTime(di(a,-1,1),this.ctx.currentTime),t.connect(n),n.connect(e.bus),n}startLookahead(e,t,a,n){if(!this.ctx)return;let i=0,o=this.ctx.currentTime+.06,s=.28,l=()=>{if(!this.isSessionActive(e)||!this.ctx)return;let c=this.ctx.currentTime;for(o<c-.15&&(o=c+.05);o<c+s;)n(i,o),i=(i+1)%a,o+=t};l(),e.schedulerTimer=window.setInterval(l,90)}playHarp(e,t,a,n,i=.065,o=0){if(!this.ctx||e.stopped)return;let s=this.ctx,l=Oa(t),c=s.createOscillator();c.type="triangle",c.frequency.setValueAtTime(l,a);let d=s.createOscillator();d.type="sine",d.frequency.setValueAtTime(l*2,a);let p=s.createGain();p.gain.setValueAtTime(.24,a),p.gain.exponentialRampToValueAtTime(.01,a+Math.min(n*.45,.55));let m=s.createBiquadFilter();m.type="lowpass",m.frequency.setValueAtTime(Math.min(5200,l*6.5),a),m.frequency.exponentialRampToValueAtTime(Math.max(480,l*1.6),a+n*.85);let h=s.createGain();h.gain.setValueAtTime(1e-4,a),h.gain.linearRampToValueAtTime(i,a+.012),h.gain.exponentialRampToValueAtTime(i*.32,a+Math.min(.28,n*.4)),h.gain.exponentialRampToValueAtTime(1e-4,a+n),c.connect(m),d.connect(p),p.connect(m),m.connect(h),this.connectWithPan(e,h,o),this.trackSource(e,c),this.trackSource(e,d),c.start(a),d.start(a),c.stop(a+n+.06),d.stop(a+n+.06)}playPadChord(e,t,a,n,i=.032,o=720,s=.55,l=!1){if(!this.ctx||e.stopped)return;let c=this.ctx,d=c.createBiquadFilter();d.type="lowpass",d.Q.setValueAtTime(l?1.8:.7,a),d.frequency.setValueAtTime(Math.max(240,o*.65),a),d.frequency.linearRampToValueAtTime(o,a+Math.min(n*.45,1.4)),d.frequency.linearRampToValueAtTime(Math.max(240,o*.72),a+n);let p=c.createGain();p.gain.setValueAtTime(1e-4,a),p.gain.linearRampToValueAtTime(i,a+Math.min(s,n*.4)),p.gain.setValueAtTime(i*.9,a+Math.max(s,n*.65)),p.gain.exponentialRampToValueAtTime(1e-4,a+n+.25),d.connect(p),p.connect(e.bus),t.forEach((m,h)=>{let f=Oa(m),g=l?[-8,8]:[-4,4];for(let u of g){let x=c.createOscillator();x.type=l?"sawtooth":h===0?"sine":"triangle",x.frequency.setValueAtTime(f,a),x.detune.setValueAtTime(u,a);let y=c.createGain();y.gain.setValueAtTime(1/(t.length*1.6),a),x.connect(y),y.connect(d),this.trackSource(e,x),x.start(a),x.stop(a+n+.35)}})}playFlute(e,t,a,n,i=.068,o=.08){if(!this.ctx||e.stopped)return;let s=this.ctx,l=Oa(t),c=s.createOscillator();c.type="triangle",c.frequency.setValueAtTime(l*.992,a),c.frequency.exponentialRampToValueAtTime(l,a+.045);let d=s.createOscillator();d.type="sine",d.frequency.setValueAtTime(l,a);let p=s.createGain();p.gain.setValueAtTime(.42,a);let m=s.createOscillator();m.type="sine",m.frequency.setValueAtTime(5.1,a);let h=s.createGain();h.gain.setValueAtTime(1e-4,a),h.gain.linearRampToValueAtTime(Math.min(7,l*.008),a+Math.min(.28,n*.5)),m.connect(h),h.connect(c.frequency),h.connect(d.frequency);let f=s.createBiquadFilter();f.type="lowpass",f.frequency.setValueAtTime(Math.min(2600,l*3.1),a);let g=s.createGain();if(g.gain.setValueAtTime(1e-4,a),g.gain.linearRampToValueAtTime(i,a+.065),g.gain.setValueAtTime(i*.85,a+Math.max(.08,n*.72)),g.gain.exponentialRampToValueAtTime(1e-4,a+n+.08),c.connect(f),d.connect(p),p.connect(f),f.connect(g),this.connectWithPan(e,g,o),this.noiseBuffer){let u=s.createBufferSource();u.buffer=this.noiseBuffer;let x=s.createBiquadFilter();x.type="bandpass",x.frequency.setValueAtTime(Math.min(3200,l*2.2),a),x.Q.setValueAtTime(3.2,a);let y=s.createGain();y.gain.setValueAtTime(1e-4,a),y.gain.linearRampToValueAtTime(i*.22,a+.02),y.gain.exponentialRampToValueAtTime(1e-4,a+.09),u.connect(x),x.connect(y),this.connectWithPan(e,y,o),this.trackSource(e,u),u.start(a,Math.random()*2,.11)}this.trackSource(e,c),this.trackSource(e,d),this.trackSource(e,m),c.start(a),d.start(a),m.start(a),c.stop(a+n+.14),d.stop(a+n+.14),m.stop(a+n+.14)}playBell(e,t,a,n,i=.036,o=0){if(!this.ctx||e.stopped)return;let s=this.ctx,l=Oa(t),c=s.createOscillator();c.type="sine",c.frequency.setValueAtTime(l,a);let d=s.createOscillator();d.type="sine",d.frequency.setValueAtTime(l*2,a);let p=s.createGain();p.gain.setValueAtTime(1e-4,a),p.gain.linearRampToValueAtTime(i,a+.008),p.gain.exponentialRampToValueAtTime(1e-4,a+n);let m=s.createGain();m.gain.setValueAtTime(1e-4,a),m.gain.linearRampToValueAtTime(i*.28,a+.006),m.gain.exponentialRampToValueAtTime(1e-4,a+n*.45),c.connect(p),d.connect(m),this.connectWithPan(e,p,o),this.connectWithPan(e,m,o),this.trackSource(e,c),this.trackSource(e,d),c.start(a),d.start(a),c.stop(a+n+.06),d.stop(a+n+.06)}playPluck(e,t,a,n,i=.056,o=0,s=2400){if(!this.ctx||e.stopped)return;let l=this.ctx,c=Oa(t),d=l.createOscillator();d.type="sawtooth",d.frequency.setValueAtTime(c,a);let p=l.createOscillator();p.type="triangle",p.frequency.setValueAtTime(c,a);let m=l.createGain();m.gain.setValueAtTime(.6,a);let h=l.createBiquadFilter();h.type="lowpass",h.Q.setValueAtTime(1.4,a),h.frequency.setValueAtTime(Math.min(4800,s),a),h.frequency.exponentialRampToValueAtTime(Math.max(240,c*1.25),a+n*.72);let f=l.createGain();f.gain.setValueAtTime(1e-4,a),f.gain.linearRampToValueAtTime(i,a+.007),f.gain.exponentialRampToValueAtTime(1e-4,a+n),d.connect(h),p.connect(m),m.connect(h),h.connect(f),this.connectWithPan(e,f,o),this.trackSource(e,d),this.trackSource(e,p),d.start(a),p.start(a),d.stop(a+n+.05),p.stop(a+n+.05)}playBass(e,t,a,n,i=.075,o=!1){if(!this.ctx||e.stopped)return;let s=this.ctx,l=Oa(t),c=s.createOscillator();c.type=o?"sawtooth":"triangle",c.frequency.setValueAtTime(l,a);let d=s.createBiquadFilter();d.type="lowpass",d.frequency.setValueAtTime(o?620:280,a),o&&d.frequency.exponentialRampToValueAtTime(190,a+n*.85);let p=s.createGain();p.gain.setValueAtTime(1e-4,a),p.gain.linearRampToValueAtTime(i,a+.015),p.gain.exponentialRampToValueAtTime(1e-4,a+n),c.connect(d),d.connect(p),p.connect(e.bus),this.trackSource(e,c),c.start(a),c.stop(a+n+.06)}playBrassLead(e,t,a,n,i=.068,o=0){if(!this.ctx||e.stopped)return;let s=this.ctx,l=Oa(t),c=s.createBiquadFilter();c.type="lowpass",c.Q.setValueAtTime(1.5,a),c.frequency.setValueAtTime(Math.max(520,l*1.4),a),c.frequency.linearRampToValueAtTime(Math.min(3400,l*4.2),a+.09),c.frequency.exponentialRampToValueAtTime(Math.max(460,l*1.9),a+n);let d=s.createGain();d.gain.setValueAtTime(1e-4,a),d.gain.linearRampToValueAtTime(i,a+.055),d.gain.setValueAtTime(i*.84,a+Math.max(.08,n*.72)),d.gain.exponentialRampToValueAtTime(1e-4,a+n+.09),c.connect(d),this.connectWithPan(e,d,o);for(let p of[-6,6]){let m=s.createOscillator();m.type="sawtooth",m.frequency.setValueAtTime(l,a),m.detune.setValueAtTime(p,a);let h=s.createGain();h.gain.setValueAtTime(.45,a),m.connect(h),h.connect(c),this.trackSource(e,m),m.start(a),m.stop(a+n+.14)}}playDrum(e,t,a,n=.08){if(!this.ctx||e.stopped)return;let i=this.ctx;if(a==="kick"){let o=i.createOscillator();o.type="sine",o.frequency.setValueAtTime(118,t),o.frequency.exponentialRampToValueAtTime(42,t+.19);let s=i.createGain();s.gain.setValueAtTime(1e-4,t),s.gain.linearRampToValueAtTime(n,t+.008),s.gain.exponentialRampToValueAtTime(1e-4,t+.24),o.connect(s),s.connect(e.bus),this.trackSource(e,o),o.start(t),o.stop(t+.26)}else if(this.noiseBuffer){let o=i.createBufferSource();o.buffer=this.noiseBuffer;let s=i.createBiquadFilter();s.type="bandpass",s.frequency.setValueAtTime(1600,t),s.Q.setValueAtTime(1.1,t);let l=i.createGain();l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime(n,t+.006),l.gain.exponentialRampToValueAtTime(1e-4,t+.11),o.connect(s),s.connect(l),l.connect(e.bus),this.trackSource(e,o),o.start(t,Math.random()*2.5,.13)}}startWindBed(e,t,a,n,i=0){if(!this.ctx||!this.noiseBuffer||e.stopped)return;let o=this.ctx,s=o.currentTime,l=o.createBufferSource();l.buffer=this.noiseBuffer,l.loop=!0;let c=o.createBiquadFilter();c.type="bandpass",c.frequency.setValueAtTime((a+n)*.5,s),c.Q.setValueAtTime(1.8,s);let d=o.createOscillator();d.type="sine",d.frequency.setValueAtTime(.11+Math.random()*.06,s);let p=o.createGain();p.gain.setValueAtTime((n-a)*.5,s),d.connect(p),p.connect(c.frequency);let m=o.createGain();m.gain.setValueAtTime(1e-4,s),m.gain.linearRampToValueAtTime(t,s+1.8);let h=o.createOscillator();h.type="sine",h.frequency.setValueAtTime(.075+Math.random()*.04,s);let f=o.createGain();f.gain.setValueAtTime(t*.42,s),h.connect(f),f.connect(m.gain),l.connect(c),c.connect(m),this.connectWithPan(e,m,i),this.trackSource(e,l),this.trackSource(e,d),this.trackSource(e,h),l.start(s,Math.random()*2.5),d.start(s),h.start(s)}scheduleDistantThunder(e){let t=()=>{let a=13500+Math.random()*11e3,n=window.setTimeout(()=>{if(!this.isSessionActive(e)||!this.ctx||!this.noiseBuffer)return;let i=this.ctx,o=i.currentTime,s=3.8+Math.random()*1.6,l=(Math.random()-.5)*.9,c=i.createBufferSource();c.buffer=this.noiseBuffer;let d=i.createBiquadFilter();d.type="lowpass",d.frequency.setValueAtTime(210,o),d.frequency.exponentialRampToValueAtTime(72,o+s);let p=i.createOscillator();p.type="sine",p.frequency.setValueAtTime(54+Math.random()*10,o),p.frequency.exponentialRampToValueAtTime(34,o+s*.9);let m=i.createGain();m.gain.setValueAtTime(1e-4,o),m.gain.linearRampToValueAtTime(.036,o+.55),m.gain.exponentialRampToValueAtTime(1e-4,o+s);let h=i.createGain();h.gain.setValueAtTime(1e-4,o),h.gain.linearRampToValueAtTime(.075,o+.48),h.gain.linearRampToValueAtTime(.032,o+1.35),h.gain.linearRampToValueAtTime(.052,o+1.9),h.gain.exponentialRampToValueAtTime(1e-4,o+s),c.connect(d),d.connect(h),p.connect(m),this.connectWithPan(e,h,l),this.connectWithPan(e,m,l),this.trackSource(e,c),this.trackSource(e,p),c.start(o,Math.random()*1.5,s+.1),p.start(o),p.stop(o+s+.1),t()},a);e.ambientTimers.push(n)};t()}runTitle(e){let t=.39473684210526316,a=t*8,n=[0,2,1,3,4,2,3,1];this.startWindBed(e,.012,320,680,0),this.startLookahead(e,t,64,(i,o)=>{let s=Math.floor(i/8),l=i%8,c=Fl[s];l===0&&(this.playPadChord(e,c.notes.slice(0,4),o,a*1.08,.052,680,.72,!1),this.playBass(e,c.root,o,a*.92,.058,!1));let d=n[l]%c.notes.length,p=c.notes[d]+(l===4?12:0),m=(d-2)*.24,h=l===0?.068:l===4?.062:.046;this.playHarp(e,p,o,t*3.8,h,m);let f=zl.find(g=>g.step===i);f&&this.playBell(e,f.midi,o,f.durSteps*t*1.2,f.gain??.03,s%2?.35:-.35)})}runMorning(e){let n=[0,1,2,4,3,2,1,2];this.startWindBed(e,.022,380,920,-.2),this.startLookahead(e,.3125,64,(i,o)=>{let s=Math.floor(i/8),l=i%8,c=Gl[s];l===0?(this.playPadChord(e,c.notes.slice(0,4),o,2.5*1.04,.034,860,.48,!1),this.playBass(e,c.root,o,.3125*3.6,.065,!1)):l===4&&this.playBass(e,c.root+7,o,.3125*3.2,.044,!1);let d=n[l]%c.notes.length,p=c.notes[d]+(l===3||l===7?12:0),m=-.32+d*.16,h=l===0?.06:l===4?.052:.04;this.playHarp(e,p,o,.3125*3.1,h,m);let f=Vl.find(g=>g.step===i);f&&this.playFlute(e,f.midi,o,f.durSteps*.3125*.96,f.gain??.07,.1)})}runBreezy(e){let t=.3409090909090909,a=t*8;this.startWindBed(e,.042,240,780,-.35),this.startWindBed(e,.024,620,1420,.35),this.scheduleDistantThunder(e),this.startLookahead(e,t,64,(n,i)=>{let o=Math.floor(n/8),s=n%8,l=Ul[o];s===0&&(this.playPadChord(e,l.notes.slice(0,4),i,a*1.12,.04,610,.68,!1),this.playBass(e,l.root,i,a*.88,.062,!1));let c=Wl.find(p=>p.step===n);if(c)this.playPluck(e,c.midi,i,c.durSteps*t*1.45,c.gain??.056,(n%4-1.5)*.22,2300);else if(s===4){let p=l.notes[1]+12;this.playHarp(e,p,i,t*4,.028,.26)}let d=Kl.find(p=>p.step===n);d&&this.playFlute(e,d.midi,i,d.durSteps*t*1.05,d.gain??.036,-.22)})}runSunset(e){let t=.2542372881355932,a=t*8,n=[0,2,1,3,2,0,3,2];this.startWindBed(e,.015,220,560,0),this.startLookahead(e,t,64,(i,o)=>{let s=Math.floor(i/8),l=i%8,c=Xl[s];l===0&&this.playPadChord(e,c.notes,o,a*1.02,s===3||s===7?.062:.05,s===3||s===7?1280:960,.32,!0);let d=l%2===1?12:0,p=l===0||l===4?.095:.062;this.playBass(e,c.root+d,o,t*.88,p,!0);let m=n[l]%c.notes.length,h=c.notes[m]+(l===3||l===6?12:0),f=l===0||l===3||l===6?.054:.036;this.playPluck(e,h,o,t*1.65,f,(m-1.5)*.28,3100),(l===0||l===4||s%2===1&&l===6)&&this.playDrum(e,o,"kick",l===0?.095:.062),(l===2||l===6)&&this.playDrum(e,o,"brush",.034);let g=Yl.find(u=>u.step===i);g&&this.playBrassLead(e,g.midi,o,g.durSteps*t*.94,g.gain??.068,.04)})}runVictory(e){if(!this.ctx)return;let t=this.ctx.currentTime+.04,a=[{t:0,notes:[60,65,69],dur:.22,peak:.062},{t:.16,notes:[65,69,72],dur:.24,peak:.068},{t:.34,notes:[69,72,77],dur:.52,peak:.074},{t:.88,notes:[62,65,70,74],dur:.42,peak:.066},{t:1.28,notes:[64,67,72,76],dur:.48,peak:.07},{t:1.78,notes:[62,65,69,74],dur:.46,peak:.068},{t:2.24,notes:[62,67,70,74],dur:.44,peak:.068},{t:2.68,notes:[64,67,72,79],dur:.56,peak:.072},{t:3.24,notes:[53,60,65,69,76,77],dur:4.8,peak:.078}];for(let o of a)if(this.playPadChord(e,o.notes,t+o.t,o.dur,o.peak,1650,.06,o.t<3.2),(o.t===.34||o.t===3.24)&&this.playDrum(e,t+o.t,"kick",.085),o.t>=.34){let s=o.notes[o.notes.length-1];this.playBrassLead(e,s,t+o.t,Math.min(o.dur,1.4),.058,.06)}let n=[53,60,64,65,69,72,76,77,81,84];n.forEach((o,s)=>{this.playHarp(e,o,t+3.26+s*.075,2.2,.052,(s/n.length-.5)*.8)});let i=window.setTimeout(()=>{if(!this.isSessionActive(e)||!this.ctx)return;let o=[{root:41,notes:[53,60,64,69,72]},{root:41,notes:[53,62,67,71,76]},{root:48,notes:[55,60,64,67,71]},{root:41,notes:[53,60,64,69,71]}];this.startLookahead(e,1.25,16,(s,l)=>{let c=Math.floor(s/4),d=s%4,p=o[c];d===0&&(this.playPadChord(e,p.notes.slice(0,4),l,5.4,.044,760,.9,!1),this.playBass(e,p.root,l,4.6,.045,!1));let m=p.notes[(d+c)%p.notes.length]+12;this.playBell(e,m,l+.12,2.4,.024,d%2===0?-.35:.35)})},5200);e.ambientTimers.push(i)}runDefeat(e){if(!this.ctx)return;let t=this.ctx.currentTime+.06;this.startWindBed(e,.02,180,460,0),[{t:0,notes:[50,53,57,62],bass:38,top:74,dur:2.3},{t:2.1,notes:[48,53,57,60],bass:36,top:72,dur:2.3},{t:4.2,notes:[46,53,57,62],bass:34,top:70,dur:2.3},{t:6.3,notes:[45,52,57,62],bass:33,top:69,dur:2.1},{t:8.2,notes:[45,52,55,61],bass:33,top:67,dur:2.1},{t:10.1,notes:[43,50,53,58],bass:31,top:65,dur:2.3},{t:12.2,notes:[40,50,55,58],bass:28,top:64,dur:2.2},{t:14.2,notes:[50,53,57,64],bass:38,top:62,dur:5.5}].forEach((i,o)=>{this.playPadChord(e,i.notes,t+i.t,i.dur,.048,490,.52,!1),this.playBass(e,i.bass,t+i.t,i.dur*.92,.06,!1),this.playFlute(e,i.top,t+i.t+.14,i.dur*.85,.052,o%2===0?-.15:.15),this.playHarp(e,i.notes[2]+12,t+i.t+.55,2.4,.032,.25)});let n=window.setTimeout(()=>{this.isSessionActive(e)&&this.startLookahead(e,2.6,8,(i,o)=>{(i===0||i===4)&&(this.playPadChord(e,[50,57,62],o,10.8,.03,380,1.4,!1),this.playBass(e,38,o,9.6,.042,!1));let s=[69,65,64,62];i%2===0&&this.playHarp(e,s[i/2%s.length],o+.4,3,.024,i%4===0?-.25:.25)})},18200);e.ambientTimers.push(n)}};var pi="./assets/bg/sky-clouds-juno.jpg",xr=["./assets/bg/title-mural-juno.jpg","./assets/bg/world-map-juno.jpg"],hs=["./assets/bg/stage1-penhasco-clean.jpg","./assets/bg/stage2-ponte-clean.jpg","./assets/bg/stage3-altar-clean.jpg"],gs={stone:"./assets/textures/stone-top.png",grass:"./assets/textures/grass-top.png",sand:"./assets/textures/sand-top.png",water:"./assets/textures/water-top.png",cliff:"./assets/textures/cliff-side.png"},Sr=["stone","grass","cliff"],Fa={knight:"./assets/sprites/knight.png",archer:"./assets/sprites/archer.png",priestess:"./assets/sprites/priestess.png",swordsman:"./assets/sprites/swordsman.png","archer-novice":"./assets/sprites/archer-novice.png",acolyte:"./assets/sprites/acolyte.png",templar:"./assets/sprites/templar.png",monk:"./assets/sprites/monk.png",druid:"./assets/sprites/druid.png","druid-wolf":"./assets/sprites/druid-wolf.png","druid-bear":"./assets/sprites/druid-bear.png",thief:"./assets/sprites/thief.png",assassin:"./assets/sprites/assassin.png",corsair:"./assets/sprites/corsair.png",mage:"./assets/sprites/mage.png",wizard:"./assets/sprites/wizard.png",alchemist:"./assets/sprites/alchemist.png","harpy-wind":"./assets/sprites/harpy-wind.png","harpy-claw":"./assets/sprites/harpy-claw.png","harpy-storm":"./assets/sprites/harpy-storm.png","harpy-queen":"./assets/sprites/harpy-queen.png","stone-golem":"./assets/sprites/stone-golem.png","cloud-mage":"./assets/sprites/cloud-mage.png","shield-warden":"./assets/sprites/shield-warden.png"},bs=Fa,kr=["swordsman","archer-novice","acolyte","thief","mage"],ys={pillar:"./assets/props/pillar.png","pillar-broken":"./assets/props/pillar-broken.png",crate:"./assets/props/crate.png",barrel:"./assets/props/barrel.png","barrel-explosive":"./assets/props/barrel-explosive.png","grass-tuft":"./assets/props/grass-tuft.png",boulder:"./assets/props/boulder.png",shrine:"./assets/props/shrine.png"},wr=["crate","barrel","barrel-explosive","shrine"],bt={knight:"./assets/portraits/knight.png",archer:"./assets/portraits/archer.png",priestess:"./assets/portraits/priestess.png",swordsman:"./assets/portraits/swordsman.png","archer-novice":"./assets/portraits/archer-novice.png",acolyte:"./assets/portraits/acolyte.png",templar:"./assets/portraits/templar.png",monk:"./assets/portraits/monk.png",druid:"./assets/portraits/druid.png","druid-wolf":"./assets/portraits/druid-wolf.png","druid-bear":"./assets/portraits/druid-bear.png",thief:"./assets/portraits/thief.png",assassin:"./assets/portraits/assassin.png",corsair:"./assets/portraits/corsair.png",mage:"./assets/portraits/mage.png",wizard:"./assets/portraits/wizard.png",alchemist:"./assets/portraits/alchemist.png","harpy-wind":"./assets/portraits/harpy-wind.png","harpy-claw":"./assets/portraits/harpy-claw.png","harpy-storm":"./assets/portraits/harpy-storm.png","harpy-queen":"./assets/portraits/harpy-queen.png","stone-golem":"./assets/portraits/stone-golem.png","cloud-mage":"./assets/portraits/cloud-mage.png","shield-warden":"./assets/portraits/shield-warden.png"},Tr=new WeakMap;function za(r){let e=Tr.get(r);return e||(e={stageInFlight:new Map,spriteInFlight:new Map,textureInFlight:new Map,propInFlight:new Map,essentialInFlight:null,remainingInFlight:null,attemptedStages:new Set,attemptedSprites:new Set,attemptedTextures:new Set,attemptedProps:new Set,countedKeys:new Set},Tr.set(r,e)),e}function Na(r){return!!(r&&r.complete&&r.naturalWidth>0)}function fs(r){let e=document.createElement("canvas");e.width=r.naturalWidth||256,e.height=r.naturalHeight||256;let t=e.getContext("2d");return!t||r.naturalWidth===0||r.naturalHeight===0||(t.drawImage(r,0,0),t.globalCompositeOperation="source-in",t.fillStyle="#fff9eb",t.fillRect(0,0,e.width,e.height),t.globalCompositeOperation="source-over"),e}function Jl(r){return new Promise(e=>{let t=new Image;t.onload=()=>e(t),t.onerror=()=>e(t),t.src=r})}function gt(r,e,t,a){e.countedKeys.has(t)||(e.countedKeys.add(t),r.loadedCount++,r.totalCount<r.loadedCount&&(r.totalCount=r.loadedCount),a?.(r.loadedCount,r.totalCount))}function ui(r,e,t,a,n,i){let o=r[a];if(Na(o))return i?.(o,!0),Promise.resolve(o);let s=e.get(a);if(s)return s;let l=Jl(n).then(c=>(r[a]=c,i?.(c,!1),t.add(a),c)).finally(()=>{e.delete(a)});return e.set(a,l),l}function vs(r,e){let t=za(r);return ui(r.textures,t.textureInFlight,t.attemptedTextures,e,gs[e])}function xs(r,e){let t=za(r);return ui(r.props,t.propInFlight,t.attemptedProps,e,ys[e])}async function Mr(r){if(Na(r.bg))return r.bg;let e=await Zt(r,pi);return e&&(r.bg=e),r.bg}function Er(){return{bg:new Image,stageBgs:{},textures:{},sprites:{},spriteFlashes:{},props:{},portraits:{...bt},ready:!1,loadedCount:0,totalCount:0}}async function En(r,e){let t=bs[e];if(!t){let n=new Image;return r.sprites[e]=n,r.spriteFlashes[e]=fs(n),n}let a=za(r);return ui(r.sprites,a.spriteInFlight,a.attemptedSprites,e,t,(n,i)=>{(!i||!r.spriteFlashes[e])&&(r.spriteFlashes[e]=fs(n))})}async function Zt(r,e){if(!e)return null;let t=za(r);return ui(r.stageBgs,t.stageInFlight,t.attemptedStages,e,e)}async function Cr(r,e){let t=r??Er(),a=za(t);if(a.essentialInFlight)return a.essentialInFlight;let n=xr.length+kr.length+Sr.length+wr.length;t.totalCount=Math.max(t.totalCount,n);let i=(async()=>{let o=[];for(let s of xr)o.push(Zt(t,s).then(()=>{gt(t,a,`stage:${s}`,e)}));for(let s of kr)o.push(En(t,s).then(()=>{gt(t,a,`sprite:${s}`,e)}));for(let s of Sr)o.push(vs(t,s).then(()=>{gt(t,a,`tex:${s}`,e)}));for(let s of wr)o.push(xs(t,s).then(()=>{gt(t,a,`prop:${s}`,e)}));return await Promise.all(o),t.ready=!0,t})().finally(()=>{a.essentialInFlight=null});return a.essentialInFlight=i,i}async function Ss(r,e){let t=za(r);if(t.remainingInFlight)return t.remainingInFlight;let a=(async()=>{let n=Object.keys(gs),i=Object.keys(ys),o=Object.keys(bs),s=n.filter(f=>!Na(r.textures[f])&&!t.attemptedTextures.has(f)),l=i.filter(f=>!Na(r.props[f])&&!t.attemptedProps.has(f)),c=o.filter(f=>{let g=Na(r.sprites[f]);return g&&!r.spriteFlashes[f]&&(r.spriteFlashes[f]=fs(r.sprites[f])),!g&&!t.attemptedSprites.has(f)}),d=!Na(r.bg)&&!t.attemptedStages.has(pi),p=hs.filter(f=>!Na(r.stageBgs[f])&&!t.attemptedStages.has(f)),m=s.length+l.length+c.length+(d?1:0)+p.length;if(m===0){r.ready=!0;return}r.totalCount=Math.max(r.totalCount,t.countedKeys.size+m);let h=[];for(let f of c)h.push(En(r,f).then(()=>{gt(r,t,`sprite:${f}`,e)}));for(let f of s)h.push(vs(r,f).then(()=>{gt(r,t,`tex:${f}`,e)}));for(let f of l)h.push(xs(r,f).then(()=>{gt(r,t,`prop:${f}`,e)}));d&&h.push(Mr(r).then(()=>{gt(r,t,`bg:${pi}`,e)})),await Promise.all(h),p.length>0&&await Promise.all(p.map(f=>Zt(r,f).then(()=>{gt(r,t,`stage:${f}`,e)}))),r.ready=!0})().finally(()=>{t.remainingInFlight=null});return t.remainingInFlight=a,a}async function Ir(r){let e=Er(),t=Object.keys(gs),a=Object.keys(bs),n=Object.keys(ys);e.totalCount=1+hs.length+t.length+a.length+n.length;let i=za(e),o=[];o.push(Mr(e).then(()=>{gt(e,i,`bg:${pi}`,r)}));for(let s of hs)o.push(Zt(e,s).then(()=>{gt(e,i,`stage:${s}`,r)}));for(let s of t)o.push(vs(e,s).then(()=>{gt(e,i,`tex:${s}`,r)}));for(let s of a)o.push(En(e,s).then(()=>{gt(e,i,`sprite:${s}`,r)}));for(let s of n)o.push(xs(e,s).then(()=>{gt(e,i,`prop:${s}`,r)}));return await Promise.all(o),e.ready=!0,e}var Cn={morning:{skyWashTop:"rgba(255, 246, 214, 0.08)",skyWashMid:"rgba(214, 234, 255, 0.02)",skyWashBot:"rgba(186, 214, 242, 0.07)",horizonGlow:"rgba(255, 241, 192, 0.24)",horizonY:.56,horizonSpan:.34,rimGlowColor:"rgba(255, 238, 178, 0.16)",cloudFarRGB:[255,250,238],cloudMidTopRGB:[255,248,226],cloudMidBotRGB:[176,194,220],fogRGB:[248,246,236],rayColorStart:"rgba(255, 240, 186, 0.42)",rayColorMid:"rgba(255, 228, 152, 0.14)",rayColorEnd:"rgba(255, 224, 148, 0)",sunBloomInner:"rgba(255, 246, 206, 0.30)",sunBloomMid:"rgba(255, 228, 156, 0.09)",moteRGB:[255,248,214],moteAltRGB:[255,222,134],featherPrimary:"#fcf7ea",featherSecondary:"#f7dfa0",featherQuill:"rgba(168, 144, 102, 0.48)",petalColors:["#fff6d6","#fae0a2","#f7f2e6"],filmicTopLeft:"rgba(255, 236, 176, 0.055)",filmicBotRight:"rgba(34, 58, 92, 0.065)",vignetteColor:"rgba(16, 26, 44, 0.28)",vignetteInner:.34,vignetteOuter:.78,birdColor:"rgba(54, 70, 96, 0.62)",waterCausticColor:"rgba(202, 250, 255, 0.42)",waterHighlightColor:"rgba(255, 252, 230, 0.66)",sprayTintRGB:[244,252,255]},breezy:{skyWashTop:"rgba(72, 114, 162, 0.18)",skyWashMid:"rgba(116, 160, 204, 0.08)",skyWashBot:"rgba(64, 98, 140, 0.16)",horizonGlow:"rgba(168, 216, 244, 0.20)",horizonY:.58,horizonSpan:.32,rimGlowColor:"rgba(176, 226, 252, 0.12)",cloudFarRGB:[204,226,246],cloudMidTopRGB:[226,242,255],cloudMidBotRGB:[92,122,160],fogRGB:[212,230,244],rayColorStart:"rgba(206, 240, 255, 0.38)",rayColorMid:"rgba(144, 210, 244, 0.12)",rayColorEnd:"rgba(128, 198, 236, 0)",sunBloomInner:"rgba(206, 242, 255, 0.22)",sunBloomMid:"rgba(142, 202, 238, 0.07)",moteRGB:[222,244,255],moteAltRGB:[152,214,246],featherPrimary:"#e6f3fc",featherSecondary:"#b9daf0",featherQuill:"rgba(76, 108, 138, 0.45)",petalColors:["#e0f2fe","#bae6fd","#cbd5e1"],filmicTopLeft:"rgba(182, 226, 252, 0.045)",filmicBotRight:"rgba(18, 36, 68, 0.11)",vignetteColor:"rgba(12, 22, 42, 0.38)",vignetteInner:.31,vignetteOuter:.76,birdColor:"rgba(42, 62, 88, 0.52)",waterCausticColor:"rgba(196, 244, 255, 0.46)",waterHighlightColor:"rgba(232, 250, 255, 0.68)",sprayTintRGB:[224,244,255]},sunset:{skyWashTop:"rgba(98, 46, 92, 0.16)",skyWashMid:"rgba(228, 118, 76, 0.11)",skyWashBot:"rgba(74, 34, 72, 0.18)",horizonGlow:"rgba(255, 168, 92, 0.32)",horizonY:.54,horizonSpan:.38,rimGlowColor:"rgba(255, 164, 96, 0.24)",cloudFarRGB:[255,198,164],cloudMidTopRGB:[255,206,128],cloudMidBotRGB:[122,58,104],fogRGB:[255,208,180],rayColorStart:"rgba(255, 192, 104, 0.50)",rayColorMid:"rgba(248, 116, 86, 0.18)",rayColorEnd:"rgba(194, 72, 92, 0)",sunBloomInner:"rgba(255, 194, 102, 0.36)",sunBloomMid:"rgba(244, 112, 76, 0.13)",moteRGB:[255,226,138],moteAltRGB:[255,146,82],featherPrimary:"#ffe3bc",featherSecondary:"#fca88a",featherQuill:"rgba(128, 62, 58, 0.45)",petalColors:["#ffda85","#ff9f72","#ffb89e"],filmicTopLeft:"rgba(255, 182, 98, 0.085)",filmicBotRight:"rgba(42, 16, 56, 0.13)",vignetteColor:"rgba(28, 12, 34, 0.42)",vignetteInner:.3,vignetteOuter:.75,birdColor:"rgba(72, 32, 58, 0.58)",waterCausticColor:"rgba(255, 222, 178, 0.42)",waterHighlightColor:"rgba(255, 240, 192, 0.70)",sprayTintRGB:[255,232,214]}},_t=Math.PI*2,Zl=32,Rr=96;function pn(r,e,t){return r<e?e:r>t?t:r}function J(r){let e=Math.imul(r^2654435769,2246822507);return e=Math.imul(e^e>>>13,3266489909),((e^e>>>16)>>>0)/4294967296}function mi(r,e,t){let a=Math.imul(r|0,374761393)+Math.imul(e|0,668265263)+Math.imul(t|0,1442695041);return a=Math.imul(a^a>>>13,1274126177),((a^a>>>16)>>>0)/4294967296}function pa(r,e,t,a,n){let i=document.createElement("canvas");i.width=r,i.height=r;let o=i.getContext("2d");if(o){let s=r*.5,l=o.createRadialGradient(s,s,r*.02,s,s,s);l.addColorStop(0,`rgba(${e[0]}, ${e[1]}, ${e[2]}, ${t})`),l.addColorStop(a,`rgba(${e[0]}, ${e[1]}, ${e[2]}, ${n})`),l.addColorStop(1,`rgba(${e[0]}, ${e[1]}, ${e[2]}, 0)`),o.fillStyle=l,o.fillRect(0,0,r,r)}return i}function Ql(r){let e=document.createElement("canvas");e.width=r,e.height=r;let t=e.getContext("2d");if(t){let a=r*.5,n=t.createRadialGradient(a,a,0,a,a,a*.8);n.addColorStop(0,"rgba(255, 255, 255, 0.95)"),n.addColorStop(.28,"rgba(255, 255, 255, 0.42)"),n.addColorStop(1,"rgba(255, 255, 255, 0)"),t.fillStyle=n,t.fillRect(0,0,r,r),t.fillStyle="rgba(255, 255, 255, 0.95)",t.beginPath();let i=a*.92,o=a*.14;for(let s=0;s<8;s++){let l=s*Math.PI/4,c=s%2===0?i:o,d=a+Math.cos(l)*c,p=a+Math.sin(l)*c;s===0?t.moveTo(d,p):t.lineTo(d,p)}t.closePath(),t.fill()}return e}function ed(r,e,t,a,n){let i=document.createElement("canvas");i.width=r,i.height=e;let o=i.getContext("2d");if(!o)return i;let s=o.createLinearGradient(0,0,0,e);s.addColorStop(0,t),s.addColorStop(.45,a),s.addColorStop(1,n),o.fillStyle=s;let l=12,c=r*.5;for(let d=0;d<l;d++){let p=1-d/l,m=r*(.04+.17*p),h=r*(.08+.42*p);o.globalAlpha=.16*(.55+.45*(1-p)),o.beginPath(),o.moveTo(c-m,0),o.lineTo(c+m,0),o.lineTo(c+h,e),o.lineTo(c-h,e),o.closePath(),o.fill()}return o.globalAlpha=1,i}function Pr(r,e){let t=[];return e?(t.push({ox:.03,oy:.16,rx:.42,ry:.28,isHighlight:!1}),t.push({ox:-.22+(J(r+1)-.5)*.06,oy:.14,rx:.28,ry:.23,isHighlight:!1}),t.push({ox:.24+(J(r+2)-.5)*.06,oy:.17,rx:.26,ry:.21,isHighlight:!1}),t.push({ox:-.1+(J(r+3)-.5)*.08,oy:-.09,rx:.3,ry:.26,isHighlight:!0}),t.push({ox:.14+(J(r+4)-.5)*.08,oy:-.03,rx:.26,ry:.22,isHighlight:!0})):(t.push({ox:0,oy:0,rx:.48,ry:.26,isHighlight:!0}),t.push({ox:-.28,oy:.04,rx:.28,ry:.18,isHighlight:!0}),t.push({ox:.28,oy:-.03,rx:.3,ry:.19,isHighlight:!0})),t}var hi=class{constructor(){T(this,"width",1280);T(this,"height",720);T(this,"lastTheme","morning");T(this,"hasDOM",typeof document<"u");T(this,"farClouds",[]);T(this,"midClouds",[]);T(this,"fogBands",[]);T(this,"godRays",[]);T(this,"birds",[]);T(this,"windStreaks",[]);T(this,"bgParticles",[]);T(this,"fgParticles",[]);T(this,"wfPuffs",[]);T(this,"wfDrops",[]);T(this,"lightningCooldown",4.6);T(this,"lightningT",-1);T(this,"lightningDur",.72);T(this,"lightningX",.35);T(this,"lightningY",.22);T(this,"lightningIntensity",0);T(this,"themeStamps",new Map);T(this,"sparkleStamp",null);T(this,"whiteSprayStamp",null);T(this,"cachedGrads",null);T(this,"lightningGradCache",null);this.initPools()}initPools(){for(let t=0;t<8;t++)this.farClouds.push({x:-.25+t/8*1.48+(J(t*11+3)-.5)*.12,y:.06+J(t*17+5)*.52,w:.32+J(t*23+7)*.26,h:.09+J(t*29+11)*.07,speed:.0045+J(t*31+13)*.0055,alpha:.14+J(t*37+17)*.12,phase:J(t*41+19)*_t,lobes:Pr(100+t*13,!1)});for(let t=0;t<10;t++){let a=t>=5;this.midClouds.push({x:-.28+t%5/5*1.45+(J(t*19+43)-.5)*.14,y:a?.62+J(t*23+47)*.28:.14+J(t*29+53)*.34,w:a?.3+J(t*31+59)*.22:.22+J(t*37+61)*.18,h:a?.16+J(t*41+67)*.1:.11+J(t*43+71)*.08,speed:.009+J(t*47+73)*.011,alpha:a?.26+J(t*53+79)*.14:.2+J(t*59+83)*.12,phase:J(t*61+89)*_t,lobes:Pr(300+t*17,!0)})}for(let t=0;t<9;t++)this.fogBands.push({x:-.2+t/9*1.35+(J(t*13+97)-.5)*.12,y:.78+J(t*19+101)*.24,w:.36+J(t*23+103)*.26,h:.14+J(t*29+107)*.1,speed:.011+J(t*31+109)*.012,alpha:.18+J(t*37+113)*.14,bobAmp:.006+J(t*41+127)*.008,phase:J(t*43+131)*_t});let e=[[-.08,.16,.56,.16,0],[.08,.11,.58,.22,1.3],[.24,.2,.54,.15,2.7],[.42,.09,.6,.18,4],[.57,.13,.57,.11,5.2]];for(let t=0;t<e.length;t++){let[a,n,i,o,s]=e[t];this.godRays.push({xFrac:a,widthFrac:n,angle:i,baseAlpha:o,driftSpeed:.14+t*.035,driftAmp:.016+t%3*.008,pulseSpeed:.38+t*.09,phase:s})}for(let t=0;t<7;t++){let a=t<4?0:.42;this.birds.push({x:(.18+a+t%4*.042)%1.05,y:(t<4?.16:.27)+(J(t*17+211)-.5)*.08,scale:.65+J(t*23+223)*.55,speed:.016+J(t*29+227)*.011,flapSpeed:3.1+J(t*31+229)*1.1,glideFreq:.35+J(t*37+233)*.22,phase:J(t*41+239)*_t,depthAlpha:.42+J(t*43+241)*.35,bobAmp:.004+J(t*47+251)*.004})}for(let t=0;t<16;t++){let a=2.4+J(t*19+307)*2.2;this.windStreaks.push({x:J(t*23+311)*1.3-.2,y:.06+J(t*29+313)*.86,len:.11+J(t*31+317)*.14,speed:.16+J(t*37+331)*.18,curveAmp:.008+J(t*41+337)*.018,curveFreq:1.4+J(t*43+347)*1.4,thickness:.9+J(t*47+349)*1.3,life:J(t*53+353)*a,maxLife:a,phase:J(t*59+359)*_t})}for(let t=0;t<42;t++){let a=t%5===0;this.bgParticles.push({x:J(t*11+401),y:J(t*13+409),size:a?2.4+J(t*17+419)*1.8:1+J(t*19+421)*1.8,vx:.004+J(t*23+431)*.012,vy:-.005-J(t*29+433)*.012,alpha:.22+J(t*31+439)*.44,phase:J(t*37+443)*_t,spinSpeed:.6+J(t*41+449)*1.1,kind:a?"ember":"mote",tintVariant:t%3})}for(let t=0;t<16;t++){let a=t<7?"feather":t<12?"petal":"bokeh";this.fgParticles.push({x:J(t*17+503),y:J(t*19+509),size:a==="bokeh"?14+J(t*23+521)*16:a==="feather"?9+J(t*29+523)*7:6+J(t*31+541)*5,vx:a==="bokeh"?.016+J(t*37+547)*.018:.018+J(t*37+547)*.024,vy:a==="feather"?.014+J(t*41+557)*.014:-.009-J(t*41+557)*.016,alpha:a==="bokeh"?.14+J(t*43+563)*.12:.42+J(t*43+563)*.3,phase:J(t*47+569)*_t,spinSpeed:.9+J(t*53+571)*1.2,kind:a,tintVariant:t%3})}for(let t=0;t<10;t++)this.wfPuffs.push({ox:(J(t*13+601)-.5)*.92,speed:.42+J(t*17+607)*.34,phase:t/10+J(t*19+613)*.08,sizeMin:.24+J(t*23+617)*.16,sizeMax:.58+J(t*29+619)*.28,riseFrac:.18+J(t*31+631)*.32,driftAmp:.08+J(t*37+641)*.12,alpha:.28+J(t*41+643)*.22});for(let t=0;t<18;t++)this.wfDrops.push({ox:(J(t*11+701)-.5)*.88,speed:.85+J(t*13+709)*.72,phase:J(t*17+719),vx:(J(t*19+727)-.5)*.34,dropLen:.55+J(t*23+733)*.78,size:1.4+J(t*29+739)*2.2,glint:t%4===0})}ensureStamps(e){if(!this.hasDOM)return null;this.sparkleStamp||(this.sparkleStamp=Ql(Zl)),this.whiteSprayStamp||(this.whiteSprayStamp=pa(Rr,[246,252,255],.78,.45,.26));let t=this.themeStamps.get(e);if(!t){let a=Cn[e];t={cloudFar:pa(128,a.cloudFarRGB,.58,.46,.24),cloudMidTop:pa(128,a.cloudMidTopRGB,.72,.5,.28),cloudMidBot:pa(128,a.cloudMidBotRGB,.54,.52,.2),fog:pa(128,a.fogRGB,.56,.54,.2),mote:pa(48,a.moteRGB,.96,.34,.36),moteAlt:pa(48,a.moteAltRGB,.92,.36,.32),bokeh:pa(64,a.moteRGB,.48,.68,.26),spray:pa(Rr,a.sprayTintRGB,.78,.48,.26),godRay:ed(160,256,a.rayColorStart,a.rayColorMid,a.rayColorEnd)},this.themeStamps.set(e,t)}return t}ensureGradients(e,t,a,n){if(this.cachedGrads&&this.cachedGrads.w===t&&this.cachedGrads.h===a&&this.cachedGrads.theme===n)return this.cachedGrads;let i=Cn[n],o=e.createLinearGradient(0,0,0,a);o.addColorStop(0,i.skyWashTop),o.addColorStop(.5,i.skyWashMid),o.addColorStop(1,i.skyWashBot);let s=e.createLinearGradient(0,0,t,a);s.addColorStop(0,i.rimGlowColor.replace(/[\d.]+\)$/,"0.07)")),s.addColorStop(.55,"rgba(0,0,0,0)"),s.addColorStop(1,i.skyWashBot.replace(/[\d.]+\)$/,"0.05)"));let l=a*i.horizonY,c=a*i.horizonSpan,d=e.createLinearGradient(0,l-c,0,l+c);d.addColorStop(0,"rgba(0,0,0,0)"),d.addColorStop(.5,i.horizonGlow),d.addColorStop(1,"rgba(0,0,0,0)");let p=e.createRadialGradient(-t*.04,a*.42,t*.02,-t*.04,a*.42,t*.56);p.addColorStop(0,i.rimGlowColor),p.addColorStop(.55,i.rimGlowColor.replace(/[\d.]+\)$/,"0.05)")),p.addColorStop(1,"rgba(0,0,0,0)");let m=e.createRadialGradient(t*.04,a*.02,8,t*.04,a*.02,Math.max(t,a)*.62);m.addColorStop(0,i.sunBloomInner),m.addColorStop(.38,i.sunBloomMid),m.addColorStop(1,"rgba(0,0,0,0)");let h=e.createLinearGradient(0,0,t,a);h.addColorStop(0,i.filmicTopLeft),h.addColorStop(.48,"rgba(0,0,0,0)"),h.addColorStop(1,i.filmicBotRight);let f=e.createRadialGradient(t*.5,a*.47,Math.max(t,a)*i.vignetteInner,t*.5,a*.5,Math.max(t,a)*i.vignetteOuter);return f.addColorStop(0,"rgba(0,0,0,0)"),f.addColorStop(1,i.vignetteColor),this.cachedGrads={w:t,h:a,theme:n,skyWash:o,skyWashPainted:s,horizon:d,rimGlow:p,sunBloom:m,filmic:h,vignette:f},this.cachedGrads}resize(e,t){let a=Math.max(1,e),n=Math.max(1,t);(a!==this.width||n!==this.height)&&(this.width=a,this.height=n,this.cachedGrads=null,this.lightningGradCache=null)}update(e,t,a){let n=pn(e,0,.1);a!==this.lastTheme&&(this.lastTheme=a,this.lightningT=-1,this.lightningIntensity=0,this.lightningCooldown=4.6);let i=a==="breezy"?2.1:a==="sunset"?.92:1;for(let o=0;o<this.farClouds.length;o++){let s=this.farClouds[o];s.x+=s.speed*i*n,s.x-s.w*.6>1.25&&(s.x=-.25-s.w*.6)}for(let o=0;o<this.midClouds.length;o++){let s=this.midClouds[o];s.x+=s.speed*i*n,s.x-s.w*.6>1.25&&(s.x=-.25-s.w*.6)}for(let o=0;o<this.fogBands.length;o++){let s=this.fogBands[o];s.x+=s.speed*i*n,s.x-s.w*.6>1.22&&(s.x=-.22-s.w*.6)}if(a==="morning")for(let o=0;o<this.birds.length;o++){let s=this.birds[o];s.x+=s.speed*n,s.x>1.12&&(s.x=-.1-o%3*.035)}if(a==="breezy"){for(let o=0;o<this.windStreaks.length;o++){let s=this.windStreaks[o];s.x+=s.speed*n,s.life+=n,(s.life>=s.maxLife||s.x-s.len>1.2)&&(s.life=0,s.x=-s.len-.08,s.y=.06+J(o*37+Math.floor(t*10)|0)*.86)}if(this.lightningT>=0)if(this.lightningT+=n,this.lightningT>=this.lightningDur)this.lightningT=-1,this.lightningIntensity=0,this.lightningCooldown=7.5+Math.random()*6;else{let o=this.lightningT/this.lightningDur,s=Math.exp(-Math.pow((o-.14)/.1,2)),l=.56*Math.exp(-Math.pow((o-.42)/.14,2));this.lightningIntensity=Math.min(1,s+l)}else this.lightningCooldown-=n,this.lightningCooldown<=0&&(this.lightningT=0,this.lightningX=.18+Math.random()*.64,this.lightningY=.08+Math.random()*.28)}else this.lightningIntensity=0;for(let o=0;o<this.bgParticles.length;o++){let s=this.bgParticles[o];a==="sunset"?(s.x+=(s.vx*.55+Math.sin(t*.9+s.phase)*.008)*n,s.y+=(s.vy*1.45-.008)*n):a==="breezy"?(s.x+=s.vx*3.1*n,s.y+=(s.vy*.35+Math.sin(t*2.2+s.phase)*.008)*n):(s.x+=(s.vx*.8+Math.sin(t*.7+s.phase)*.005)*n,s.y+=s.vy*.65*n),s.x>1.05?s.x=-.05:s.x<-.05&&(s.x=1.05),s.y>1.05?s.y=-.05:s.y<-.05&&(s.y=1.05)}for(let o=0;o<this.fgParticles.length;o++){let s=this.fgParticles[o];a==="sunset"?(s.x+=(s.vx*.55+Math.sin(t*1.15+s.phase)*.012)*n,s.y+=(s.kind==="feather"?-.018:-.022)*n):a==="breezy"?(s.x+=s.vx*2.8*n,s.y+=(Math.sin(t*2.3+s.phase)*.018+.008)*n):(s.x+=(s.vx*.85+Math.sin(t*1.45+s.phase)*.014)*n,s.y+=(s.kind==="bokeh"?-.008:.016)*n),s.x>1.08?s.x=-.08:s.x<-.08&&(s.x=1.08),s.y>1.08?s.y=-.08:s.y<-.08&&(s.y=1.08)}}drawBehindBoard(e,t,a,n,i,o,s,l){this.resize(t,a),this.lastTheme=i;let c=Cn[i],d=this.ensureGradients(e,t,a,i),p=this.ensureStamps(i),m=l?.36:1;if(e.save(),e.fillStyle=l?d.skyWashPainted:d.skyWash,e.fillRect(0,0,t,a),(i==="sunset"||!l)&&(e.globalAlpha=l?.42:1,e.fillStyle=d.horizon,e.fillRect(0,0,t,a),e.globalAlpha=1),i==="breezy"&&this.lightningIntensity>.005){let h=this.lightningX*t+o*.05,f=this.lightningY*a+s*.04,g=Math.max(t,a)*.42;if(!this.lightningGradCache||this.lightningGradCache.w!==t||this.lightningGradCache.h!==a){let u=e.createRadialGradient(0,0,g*.04,0,0,g);u.addColorStop(0,"rgba(220, 242, 255, 0.92)"),u.addColorStop(.36,"rgba(154, 206, 248, 0.42)"),u.addColorStop(1,"rgba(110, 168, 224, 0)"),this.lightningGradCache={w:t,h:a,grad:u}}e.save(),e.globalCompositeOperation="screen",e.globalAlpha=this.lightningIntensity*(l?.16:.25),e.translate(h,f),e.scale(1.35,.85),e.fillStyle=this.lightningGradCache.grad,e.beginPath(),e.arc(0,0,g,0,_t),e.fill(),e.restore()}if(p){let h=o*.05,f=s*.04;for(let g=0;g<this.farClouds.length;g++){let u=this.farClouds[g],x=u.x*t+h,y=u.y*a+f+Math.sin(n*.25+u.phase)*a*.006,w=u.w*t,E=u.h*a;e.globalAlpha=u.alpha*(l?.42:1);for(let b=0;b<u.lobes.length;b++){let I=u.lobes[b],S=I.rx*2*w,j=I.ry*2*E;e.drawImage(p.cloudFar,x+I.ox*w-S*.5,y+I.oy*E-j*.5,S,j)}}}if(i==="morning"){let h=o*.07,f=s*.05;e.save(),e.strokeStyle=c.birdColor,e.lineCap="round",e.lineJoin="round";for(let g=0;g<this.birds.length;g++){let u=this.birds[g],y=Math.sin(n*u.glideFreq+u.phase)>.15?.18:1,w=Math.sin(n*u.flapSpeed+u.phase)*y,E=u.x*t+h,b=u.y*a+f+Math.sin(n*.7+u.phase)*a*u.bobAmp,I=(5.8+u.scale*4.5)*(Math.min(t,a)/720);e.globalAlpha=u.depthAlpha*(l?.78:.92),e.lineWidth=Math.max(1,I*.16),this.traceBirdWings(e,E,b,I,w),e.stroke()}e.restore()}if(p){let h=o*.13,f=s*.1,g=i==="breezy"?this.lightningIntensity*.14:0;for(let u=0;u<this.midClouds.length;u++){let x=this.midClouds[u],y=x.x*t+h,w=x.y*a+f+Math.sin(n*.34+x.phase)*a*.008,E=x.w*t,b=x.h*a,I=pn(x.alpha*m+g*(1-x.y),0,.8);for(let S=0;S<x.lobes.length;S++){let j=x.lobes[S],P=j.rx*2*E,M=j.ry*2*b;e.globalAlpha=j.isHighlight?I:I*.78,e.drawImage(j.isHighlight?p.cloudMidTop:p.cloudMidBot,y+j.ox*E-P*.5,w+j.oy*b-M*.5,P,M)}}}if(p){let h=o*.18,f=s*.14;for(let g=0;g<this.fogBands.length;g++){let u=this.fogBands[g],x=u.x*t+h,y=u.y*a+f+Math.sin(n*.42+u.phase)*a*u.bobAmp,w=u.w*t,E=u.h*a;e.globalAlpha=u.alpha*(l?.52:1),e.drawImage(p.fog,x-w*.5,y-E*.5,w,E)}}if(p){let h=o*.1,f=s*.08;e.globalCompositeOperation=i==="sunset"?"screen":"source-over";for(let g=0;g<this.bgParticles.length;g++){let u=this.bgParticles[g],x=u.x*t+h,y=u.y*a+f,w=.62+.38*Math.sin(n*(i==="sunset"?2.6:1.9)+u.phase),E=u.alpha*w*(i==="breezy"?.72:1),b=i==="sunset"&&u.kind==="ember"?u.size*5.2:u.size*4;e.globalAlpha=E;let I=u.tintVariant===0?p.moteAlt:p.mote;e.drawImage(I,x-b*.5,y-b*.5,b,b)}}i==="sunset"&&(e.globalCompositeOperation="screen",e.globalAlpha=l?.55:.85,e.fillStyle=d.rimGlow,e.fillRect(0,0,t,a)),e.restore()}drawInFrontOfBoard(e,t,a,n,i){this.resize(t,a),this.lastTheme=i;let o=Cn[i],s=this.ensureGradients(e,t,a,i),l=this.ensureStamps(i);e.save(),e.save(),e.globalCompositeOperation="screen";let c=.9+Math.sin(n*.55)*.1;if(e.globalAlpha=c,e.fillStyle=s.sunBloom,e.fillRect(0,0,t,a),l){let d=Math.hypot(t,a)*1.18,p=i==="sunset"?1.55:i==="breezy"?1.15:1.32,m=i==="breezy"?this.lightningIntensity*.34:0;for(let h=0;h<this.godRays.length;h++){let f=this.godRays[h],g=Math.sin(n*f.driftSpeed+f.phase)*f.driftAmp,u=.65+.35*Math.sin(n*f.pulseSpeed+f.phase),x=(f.xFrac+g)*t,y=-a*.14,w=f.widthFrac*t*2.55;e.save(),e.translate(x,y),e.rotate(-f.angle+g*.15),e.globalAlpha=pn(f.baseAlpha*u*p+m,0,.58),e.drawImage(l.godRay,-w*.5,0,w,d),e.restore()}}if(e.restore(),i==="breezy"){e.save(),e.lineCap="round";for(let d=0;d<this.windStreaks.length;d++){let p=this.windStreaks[d],m=p.life/p.maxLife,h=Math.sin(pn(m,0,1)*Math.PI);if(h<=.02)continue;let f=p.x*t,g=f+p.len*t,u=p.y*a+Math.sin(n*1.2+p.phase)*a*.014,x=p.curveAmp*a,y=Math.sin(n*p.curveFreq+p.phase)*x,w=Math.cos(n*p.curveFreq*.8+p.phase)*x,E=-p.len*a*.08;e.strokeStyle=d%3===0?"rgba(226, 246, 255, 0.9)":"rgba(182, 224, 248, 0.82)",e.lineWidth=p.thickness,e.globalAlpha=h*(d%4===0?.24:.14),e.beginPath(),e.moveTo(f,u),e.bezierCurveTo(f+(g-f)*.34,u+y+E*.3,f+(g-f)*.68,u-w+E*.7,g,u+E),e.stroke()}e.restore()}else i==="sunset"&&(e.save(),e.globalCompositeOperation="screen",e.globalAlpha=.28+Math.sin(n*.6)*.05,e.fillStyle=s.rimGlow,e.fillRect(0,0,t,a),e.restore());for(let d=0;d<this.fgParticles.length;d++){let p=this.fgParticles[d],m=p.x*t,h=p.y*a,f=.78+.22*Math.sin(n*1.8+p.phase);if(p.kind==="bokeh"){if(l){e.save(),e.globalCompositeOperation="screen",e.globalAlpha=p.alpha*f*(i==="sunset"?1.25:.95);let g=p.size*(i==="sunset"?2.5:2.1);e.drawImage(l.bokeh,m-g*.5,h-g*.5,g,g),e.restore()}}else if(p.kind==="feather")if(i==="sunset")this.drawSunPetal(e,m,h,p.size*.85,n*p.spinSpeed+p.phase,o.petalColors[p.tintVariant],p.alpha*f,l);else{let g=Math.sin(n*p.spinSpeed+p.phase)*.68+(i==="breezy"?-.18:.34),u=p.tintVariant===1?o.featherSecondary:o.featherPrimary;e.save(),e.globalAlpha=p.alpha*f*(i==="breezy"?.78:1),e.translate(m,h),e.rotate(g),this.traceFeather(e,p.size,u,o.featherQuill),e.restore()}else if(i==="sunset")this.drawSunPetal(e,m,h,p.size,n*p.spinSpeed*1.2+p.phase,o.petalColors[p.tintVariant],p.alpha*f,l);else if(i==="morning"&&l){e.save(),e.globalCompositeOperation="screen",e.globalAlpha=p.alpha*f*.85;let g=p.size*2.2;e.drawImage(p.tintVariant===0?l.moteAlt:l.mote,m-g*.5,h-g*.5,g,g),e.restore()}else if(i==="breezy"&&l){e.save(),e.globalCompositeOperation="screen",e.globalAlpha=p.alpha*f*.55;let g=p.size*2;e.drawImage(l.bokeh,m-g*.5,h-g*.5,g,g),e.restore()}}e.fillStyle=s.filmic,e.fillRect(0,0,t,a),e.fillStyle=s.vignette,e.fillRect(0,0,t,a),e.restore()}drawWaterShimmer(e,t,a,n,i,o,s,l){let c=n*.5,d=i*.5,p=Cn[this.lastTheme];this.ensureStamps(this.lastTheme),e.save(),e.beginPath(),e.moveTo(t,a-d),e.lineTo(t+c,a),e.lineTo(t,a+d),e.lineTo(t-c,a),e.closePath(),e.clip();let m=.12+Math.sin(o*2.3+s*1.15+l*.92)*.06;e.fillStyle=this.lastTheme==="sunset"?`rgba(255, 224, 184, ${m*.85})`:`rgba(176, 240, 250, ${m})`,e.fill(),e.strokeStyle=p.waterCausticColor,e.lineCap="round";for(let h=0;h<3;h++){let f=(o*(.28+h*.07)+s*.31+l*.19+h*.34)%1,g=(f-.5)*i*1.05,u=Math.sin(o*2.6+s*1.7+l*1.3+h*2.1)*d*.18,x=Math.sin(f*Math.PI)*.72;e.globalAlpha=x,e.lineWidth=Math.max(1,i*(.048+(h===1?.022:0))),e.beginPath(),e.moveTo(t-c*.85,a+g+u),e.quadraticCurveTo(t,a+g-u*1.35,t+c*.85,a+g+u*.45),e.stroke()}if(e.globalAlpha=.45,e.strokeStyle=p.waterHighlightColor,e.lineWidth=Math.max(1,i*.04),e.beginPath(),e.moveTo(t-c*.86,a-d*.06),e.lineTo(t,a-d*.9),e.stroke(),this.sparkleStamp)for(let h=0;h<3;h++){let f=(mi(s,l,h*11+3)-.5)*n*.58,g=(mi(s,l,h*17+7)-.5)*i*.52,u=2.1+mi(s,l,h*23+13)*2.2,x=mi(s,l,h*29+19)*_t,y=Math.sin(o*u+x);if(y>.35){let w=(y-.35)/.65,E=w*w*w,b=Math.max(5,i*(.28+E*.24));e.globalAlpha=E*.92,e.drawImage(this.sparkleStamp,t+f-b*.5,a+g-b*.5,b,b)}}e.restore()}drawPaintedWaterfallFX(e,t,a,n,i){let o=this.ensureStamps(this.lastTheme),s=o?o.spray:this.whiteSprayStamp,l=n*1.42;e.save();let c=5;for(let d=0;d<c;d++){let p=d/(c-1)-.5,m=t+p*n*.78+Math.sin(i*1.6+d*1.4)*n*.04,h=(i*n*1.45+d*l*.27)%l,f=a-n*.06+h*.85,g=n*(.42+d%2*.18),u=Math.sin(pn(h/l,0,1)*Math.PI),x=Math.min(a+l,f+g),y=pn(1-(x-a)/(l*1.12),.12,1);e.strokeStyle=d%2===0?"rgba(244, 252, 255, 0.55)":"rgba(182, 232, 246, 0.42)",e.lineWidth=Math.max(1.2,n*(.045+(d===2?.025:0))),e.lineCap="round",e.globalAlpha=u*y*.85,e.beginPath(),e.moveTo(m,f),e.lineTo(m+Math.sin(i*2.1+d)*n*.025,x),e.stroke()}if(s){e.globalAlpha=.22+Math.sin(i*1.4)*.04;let d=n*1.38,p=n*1.35;e.drawImage(s,t-d*.5,a-n*.14,d,p)}if(e.globalAlpha=.58+Math.sin(i*4.5)*.14,e.strokeStyle="rgba(246, 254, 255, 0.92)",e.lineWidth=Math.max(1.5,n*.075),e.lineCap="round",e.beginPath(),e.moveTo(t-n*.46,a+Math.sin(i*3.8)*n*.02),e.quadraticCurveTo(t,a-n*.05+Math.cos(i*4.2)*n*.025,t+n*.46,a+Math.sin(i*3.4+1.2)*n*.02),e.stroke(),s)for(let d=0;d<this.wfPuffs.length;d++){let p=this.wfPuffs[d],m=(i*p.speed+p.phase)%1,h=Math.sin(m*Math.PI),f=n*(p.sizeMin+(p.sizeMax-p.sizeMin)*m),g=t+p.ox*n+Math.sin(i*1.3+p.phase*_t)*n*p.driftAmp,u=a-Math.sin(m*Math.PI)*p.riseFrac*n*.42+m*n*.56;e.globalAlpha=p.alpha*h,e.drawImage(s,g-f,u-f,f*2,f*2)}for(let d=0;d<this.wfDrops.length;d++){let p=this.wfDrops[d],m=(i*p.speed+p.phase)%1,h=Math.sin(m*Math.PI),f=t+p.ox*n+p.vx*n*m,g=a-n*.08*Math.sin(m*Math.PI)+m*m*n*p.dropLen;if(p.glint&&this.sparkleStamp&&m<.78){let u=Math.max(5,n*.16*h);e.globalAlpha=h*.85,e.drawImage(this.sparkleStamp,f-u*.5,g-u*.5,u,u)}else{let u=Math.max(1.2,p.size*(n/88));e.globalAlpha=h*.72,e.fillStyle="#f2fcff",e.beginPath(),e.arc(f,g,u,0,_t),e.fill()}}e.restore()}traceBirdWings(e,t,a,n,i){let o=-n*.58*i,s=o+n*.18*(i>=0?-.4:.9);e.beginPath(),e.moveTo(t-n*1.15,a+s),e.quadraticCurveTo(t-n*.52,a+o-n*.24,t,a),e.quadraticCurveTo(t+n*.52,a+o-n*.24,t+n*1.15,a+s)}traceFeather(e,t,a,n){let i=t*.26;e.fillStyle=a,e.beginPath(),e.moveTo(-t*.9,0),e.quadraticCurveTo(-t*.15,-i*1.45,t*.88,-i*.1),e.quadraticCurveTo(-t*.08,i*1.15,-t*.9,0),e.closePath(),e.fill(),e.strokeStyle=n,e.lineWidth=Math.max(.65,t*.065),e.beginPath(),e.moveTo(-t*1.12,i*.08),e.quadraticCurveTo(0,-i*.18,t*.78,-i*.08),e.stroke()}drawSunPetal(e,t,a,n,i,o,s,l){if(e.save(),l){e.globalCompositeOperation="screen",e.globalAlpha=s*.58;let c=n*3.8;e.drawImage(l.moteAlt,t-c*.5,a-c*.5,c,c)}e.globalCompositeOperation="source-over",e.globalAlpha=s,e.translate(t,a),e.rotate(i),e.fillStyle=o,e.beginPath(),e.moveTo(-n*.9,0),e.quadraticCurveTo(0,-n*.72,n*.92,-n*.08),e.quadraticCurveTo(n*.12,n*.62,-n*.9,0),e.closePath(),e.fill(),e.restore()}};function ua(r,e,t){return r<e?e:r>t?t:r}function Br(r){let e=1-r;return 1-e*e*e}function td(r){return r<.5?2*r*r:1-Math.pow(-2*r+2,2)/2}function Ar(r,e,t,a,n,i,o){let s=1-o;return{x:s*s*r+2*s*o*t+o*o*n,y:s*s*e+2*s*o*a+o*o*i,dx:2*s*(t-r)+2*o*(n-t),dy:2*s*(a-e)+2*o*(i-a)}}function jr(){return{hopStartX:0,hopStartY:0,hopStartZ:0,hopStartOffZ:0,hopEndZ:0,hopEndOffZ:0,hopInitialized:!1,hopSpeed:5.8,scaleVx:0,scaleVy:0,tiltV:0,windupT:0,windupMax:0,lungeDirX:0,lungeDirY:0,lungeMag:0,lungeHeavy:!1,lungePending:!1,castMax:.58,castColor:"#fde68a",pushKind:null,victoryHopT:0,victoryCooldown:.15}}var fi=class{constructor(){T(this,"states",new Map);T(this,"motion",new Map);T(this,"tintCanvas",null);T(this,"tintCtx",null)}clear(){this.states.clear(),this.motion.clear()}get(e){return this.states.get(e)}ensure(e,t,a,n,i=0,o){let s=this.states.get(e);return s||(s={x:t,y:a,z:n,offZ:i,pathQueue:[],hopT:0,hopHeight:15,isLeaping:!1,isPushed:!1,lungeX:0,lungeY:0,recoilX:0,recoilY:0,tilt:0,scaleX:1,scaleY:1,flash:0,flashColor:"#fff9eb",bobSeed:o!==void 0?o:Math.random()*Math.PI*2,fallT:0,fallVx:0,fallVy:0,deathT:0,castT:0,victorious:!1,afterimages:[]},this.states.set(e,s),this.motion.set(e,jr())),s}ensureMotion(e){let t=this.motion.get(e);return t||(t=jr(),this.motion.set(e,t)),t}queueMove(e,t,a=!1){if(t.length===0)return;let n=this.states.get(e);n||(n=this.ensure(e,t[0].x,t[0].y,0,0));let i=this.ensureMotion(e),o=t.length>1&&Math.round(n.x)===t[0].x&&Math.round(n.y)===t[0].y?t.slice(1):t.slice();o.length!==0&&(n.pathQueue=o,n.hopT=0,n.isLeaping=a,n.isPushed=!1,i.pushKind=null,i.hopInitialized=!1,a?(n.hopHeight=52,i.hopSpeed=2.55,n.scaleX=1.18,n.scaleY=.8,i.scaleVx=-1.6,i.scaleVy=2.8):(n.hopHeight=15,i.hopSpeed=o.length>3?6.8:5.6))}queuePush(e,t,a){let n=this.states.get(e);n||(n=this.ensure(e,t.x,t.y,0,0));let i=this.ensureMotion(e),o=t.x-n.x,s=t.y-n.y,l=o-s>=0?1:-1;n.pathQueue=[t],n.hopT=0,n.isLeaping=!1,n.isPushed=!0,n.hopHeight=a==="drop"?24:5,i.pushKind=a,i.hopInitialized=!1,i.hopSpeed=a==="drop"?4.2:6.4,n.scaleX=1.2,n.scaleY=.82,n.tilt=-l*(a==="drop"?.24:.16),i.tiltV=l*.4}snap(e,t,a,n,i=0){let o=this.ensure(e,t,a,n,i),s=this.ensureMotion(e);o.x=t,o.y=a,o.z=n,o.offZ=i,o.pathQueue=[],o.hopT=0,o.hopHeight=15,o.isLeaping=!1,o.isPushed=!1,o.lungeX=0,o.lungeY=0,o.recoilX=0,o.recoilY=0,o.tilt=0,o.scaleX=1,o.scaleY=1,o.flash=0,o.fallT=0,o.fallVx=0,o.fallVy=0,o.deathT=0,o.castT=0,o.afterimages=[],s.hopInitialized=!1,s.scaleVx=0,s.scaleVy=0,s.tiltV=0,s.windupT=0,s.windupMax=0,s.lungePending=!1,s.pushKind=null}triggerAttack(e,t,a,n=!1){let i=this.states.get(e);if(!i)return;let o=this.ensureMotion(e),s=Math.hypot(t,a),l=s>.001?t/s:1,c=s>.001?a/s:0;o.lungeDirX=l,o.lungeDirY=c,o.lungeMag=n?26:16,o.lungeHeavy=n,o.windupMax=n?.085:.055,o.windupT=o.windupMax,o.lungePending=!0,i.scaleX=n?1.24:1.16,i.scaleY=n?.76:.84,o.scaleVx=-.5,o.scaleVy=.6,i.tilt=-l*(n?.17:.11),o.tiltV=-l*.4,n&&(i.flash=Math.max(i.flash,.09),i.flashColor="#fef08a")}triggerHurt(e,t,a,n=!1){let i=this.states.get(e);if(!i)return;let o=this.ensureMotion(e),s=Math.hypot(t,a),l=s>.001?t/s:.85,c=s>.001?a/s:-.45,d=n?19:11;i.recoilX+=l*d,i.recoilY+=c*d*.72,i.tilt+=l*(n?.28:.17),o.tiltV+=l*(n?1.2:.6),i.scaleX=n?1.32:1.22,i.scaleY=n?.7:.79,o.scaleVx=-1.2,o.scaleVy=1.6,i.flash=n?.28:.21,i.flashColor=n?"#ffedd5":"#fff9eb"}triggerCast(e,t="#fde68a"){let a=this.states.get(e);if(!a)return;let n=this.ensureMotion(e);n.castMax=.58,n.castColor=t,a.castT=n.castMax,a.scaleX=.89,a.scaleY=1.15,n.scaleVx=.6,n.scaleVy=-.7,a.flash=Math.max(a.flash,.14),a.flashColor=t}triggerRingOut(e,t,a){let n=this.states.get(e);if(!n)return;let i=this.ensureMotion(e),o=Math.hypot(t,a),s=o>.001?t/o:.8,l=o>.001?a/o:.3;n.pathQueue=[],n.isLeaping=!1,n.isPushed=!1,n.fallT=.001,n.fallVx=s*138,n.fallVy=l*48-195,n.flash=Math.max(n.flash,.18),n.flashColor="#fed7aa",n.scaleX=1.16,n.scaleY=.84,i.lungePending=!1,i.windupT=0}triggerDeath(e){let t=this.states.get(e);if(!t||t.fallT>0)return;let a=this.ensureMotion(e);t.pathQueue=[],t.deathT=.001,t.flash=.24,t.flashColor="#f8fafc",t.scaleX=1.2,t.scaleY=.82,t.tilt=.16,a.lungePending=!1,a.windupT=0}setVictory(e){let t=new Set(e),a=0;for(let[n,i]of this.states){let o=this.ensureMotion(n);t.has(n)?(i.victorious||(i.victorious=!0,o.victoryHopT=0,o.victoryCooldown=.06+a*.14),a++):i.victorious=!1}}pushAfterimage(e,t,a,n,i,o){let s=this.states.get(e);s&&(s.afterimages.push({sx:t,sy:a,size:n,flipX:i,alpha:.48,color:o,life:.24,max:.24}),s.afterimages.length>8&&s.afterimages.splice(0,s.afterimages.length-8))}step(e,t,a,n,i,o,s,l,c){let d=this.ensure(e,t,a,n,i),p=this.ensureMotion(e),m=ua(o,0,.05),h=0,f=!1,g=0,u=0,x=1;if(d.fallT===0&&d.deathT===0)if(d.pathQueue.length>0){let S=d.pathQueue[0];if(!p.hopInitialized){let L=d.pathQueue.length;p.hopStartX=d.x,p.hopStartY=d.y,p.hopStartZ=d.z,p.hopStartOffZ=d.offZ,p.hopEndZ=L===1?n:d.z+(n-d.z)/L,p.hopEndOffZ=L===1?i:d.offZ+(i-d.offZ)/L,p.hopInitialized=!0}let j=d.pathQueue.length,P=j===1?n:p.hopEndZ,M=j===1?i:p.hopEndOffZ;d.hopT+=m*p.hopSpeed;let A=ua(d.hopT,0,1),B=d.isPushed?Br(A):td(A);d.x=p.hopStartX+(S.x-p.hopStartX)*B,d.y=p.hopStartY+(S.y-p.hopStartY)*B,d.z=p.hopStartZ+(P-p.hopStartZ)*B,d.offZ=p.hopStartOffZ+(M-p.hopStartOffZ)*B,c&&c(d.x,d.y,d.z,d.offZ,d.isLeaping,d.isPushed);let _=l&&!d.isLeaping&&!d.isPushed?d.hopHeight*.42:d.hopHeight;if(h=Math.sin(A*Math.PI)*_,!d.isPushed){let L=S.x-S.y>=p.hopStartX-p.hopStartY?1:-1,N=Math.sin(A*Math.PI)*(d.isLeaping?.14:.06)*L;d.tilt+=(N-d.tilt)*Math.min(1,m*12)}if(d.hopT>=1){let L=d.isLeaping,N=d.isPushed,X=p.pushKind==="drop";d.x=S.x,d.y=S.y,j===1?(d.z=n,d.offZ=i):(d.z=P,d.offZ=M),d.hopT=0,d.pathQueue.shift(),p.hopInitialized=!1,d.pathQueue.length===0&&(d.isLeaping=!1,d.isPushed=!1,p.pushKind=null),L?(d.scaleX=1.32,d.scaleY=.72,p.scaleVx=-1.4,p.scaleVy=1.8,f=!0):N?(d.scaleX=X?1.26:1.16,d.scaleY=X?.76:.86,f=X):l?(d.scaleX=1.06,d.scaleY=.95):(d.scaleX=1.14,d.scaleY=.88,f=!0)}}else{let S=Math.min(1,m*15);d.x+=(t-d.x)*S,d.y+=(a-d.y)*S,d.z+=(n-d.z)*S,d.offZ+=(i-d.offZ)*S}if(p.windupT>0){p.windupT-=m;let S=1-ua(p.windupT/Math.max(.001,p.windupMax),0,1),j=Math.sin(S*Math.PI*.5)*(p.lungeHeavy?8.5:5);d.lungeX=-p.lungeDirX*j,d.lungeY=-p.lungeDirY*j*.72,p.windupT<=0&&p.lungePending&&(p.lungePending=!1,d.lungeX=p.lungeDirX*p.lungeMag,d.lungeY=p.lungeDirY*p.lungeMag*.72,d.tilt=p.lungeDirX*(p.lungeHeavy?.25:.17),p.tiltV=p.lungeDirX*.8,d.scaleX=p.lungeHeavy?1.28:1.18,d.scaleY=p.lungeHeavy?.78:.86,p.scaleVx=-1.6,p.scaleVy=1.4)}else{let S=Math.pow(.0015,m);d.lungeX*=S,d.lungeY*=S}let y=Math.pow(.0025,m);if(d.recoilX*=y,d.recoilY*=y,d.fallT===0){let S=(1-d.scaleX)*240-p.scaleVx*19,j=(1-d.scaleY)*240-p.scaleVy*19;p.scaleVx+=S*m,p.scaleVy+=j*m,d.scaleX=ua(d.scaleX+p.scaleVx*m,.55,1.55),d.scaleY=ua(d.scaleY+p.scaleVy*m,.55,1.55);let P=(0-d.tilt)*210-p.tiltV*17;p.tiltV+=P*m,d.tilt=ua(d.tilt+p.tiltV*m,-.55,.55)}d.flash>0&&(d.flash=Math.max(0,d.flash-m));let w=0;if(d.castT>0){d.castT=Math.max(0,d.castT-m);let S=1-d.castT/Math.max(.001,p.castMax),j=Math.sin(S*Math.PI);w=j,h+=j*(l?9:7)}if(d.victorious&&d.pathQueue.length===0&&d.fallT===0&&d.deathT===0)if(p.victoryCooldown>0)p.victoryCooldown-=m;else if(p.victoryHopT+=m*3.1,p.victoryHopT>=1)p.victoryHopT=0,p.victoryCooldown=.28+Math.random()*.22,d.scaleX=1.19,d.scaleY=.83,f=!0;else{let S=p.victoryHopT;h+=Math.sin(S*Math.PI)*14,d.tilt+=Math.sin(S*Math.PI*2)*.04}if(d.fallT>0){d.fallT+=m;let S=d.fallT;g=d.fallVx*S,u=d.fallVy*S+.5*820*S*S,d.tilt=S*(d.fallVx>=0?9.2:-9.2);let j=Math.max(.06,1-Math.pow(Math.max(0,S-.08),1.12)*1.05);d.scaleX=j,d.scaleY=j,x=ua(1-Math.max(0,S-.22)*1.45,0,1),h=0}else if(d.deathT>0){d.deathT+=m;let S=ua(d.deathT/.68,0,1),j=Br(S);u=-j*24,d.tilt=j*.14*(Math.sin(S*18)*(1-S)+.5),d.scaleX=1+j*.14,d.scaleY=Math.max(.28,1-j*.62),x=Math.pow(1-S,1.45),h=0}else g=d.lungeX+d.recoilX,u=d.lungeY+d.recoilY;let b=d.fallT===0&&d.deathT===0&&d.pathQueue.length===0?Math.sin(s*(l?4.4:2.9)+d.bobSeed):0,I=l?.022:.018;return{x:d.x,y:d.y,z:d.z,offZ:d.offZ,offsetX:g,offsetY:u,tilt:d.tilt,scaleX:d.scaleX*(1-b*I*.8),scaleY:d.scaleY*(1+b*I),alpha:x,flash:d.flash,flashColor:d.flashColor,hopArc:h,landingImpact:f,castGlow:w,castColor:p.castColor}}drawStatusAuras(e,t,a,n,i,o,s,l,c){if(!t.alive||t.falling)return;let d=Math.max(.35,c),p=Math.max(.32,Math.min(.75,o/Math.max(1,i)));if(t.isBoss){let m=.5+Math.sin(l*3.4)*.5;e.save(),e.translate(a,n+2*d),e.scale(1,p);let h=i*(.56+m*.05),f=e.createRadialGradient(0,0,i*.08,0,0,h);f.addColorStop(0,"rgba(62, 10, 24, 0.52)"),f.addColorStop(.55,`rgba(185, 28, 48, ${.26+m*.1})`),f.addColorStop(.84,`rgba(245, 190, 72, ${.2+m*.1})`),f.addColorStop(1,"rgba(185, 28, 48, 0)"),e.fillStyle=f,e.beginPath(),e.arc(0,0,h,0,Math.PI*2),e.fill(),e.rotate(l*.35),e.strokeStyle=`rgba(250, 204, 102, ${.42+m*.22})`,e.lineWidth=1.6*d,e.setLineDash([7*d,5*d]),e.beginPath(),e.arc(0,0,i*.44,0,Math.PI*2),e.stroke(),e.restore(),e.save();for(let g=0;g<6;g++){let u=(l*.65+g/6)%1,x=g*1.15+l*.9,y=a+Math.cos(x)*i*.36,w=n-u*s*.55+Math.sin(x)*o*.22,E=(1.6+(1-u)*2.1)*d;e.globalAlpha=Math.sin(u*Math.PI)*.72,e.fillStyle=g%2===0?"#fbbf24":"#f43f5e",e.beginPath(),e.arc(y,w,E,0,Math.PI*2),e.fill()}e.restore()}if(t.passiveId==="aura_celestial"&&(t.skillLevels.aura_celestial??0)>0){let m=.5+Math.sin(l*2.8)*.5;e.save(),e.translate(a,n+1*d),e.scale(1,p);let h=i*.5,f=i*.34,g=e.createRadialGradient(0,0,f*.2,0,0,h*1.15);g.addColorStop(0,`rgba(254, 240, 138, ${.14+m*.08})`),g.addColorStop(.7,`rgba(250, 204, 21, ${.09+m*.05})`),g.addColorStop(1,"rgba(250, 204, 21, 0)"),e.fillStyle=g,e.beginPath(),e.arc(0,0,h*1.15,0,Math.PI*2),e.fill(),e.rotate(l*.55),e.strokeStyle=`rgba(253, 224, 102, ${.5+m*.2})`,e.lineWidth=1.4*d,e.beginPath(),e.arc(0,0,h,0,Math.PI*2),e.stroke(),e.strokeStyle=`rgba(255, 250, 210, ${.38+m*.16})`,e.lineWidth=1*d,e.beginPath(),e.arc(0,0,f,0,Math.PI*2),e.stroke();let u=8;e.strokeStyle=`rgba(253, 224, 102, ${.36+m*.18})`,e.lineWidth=1.05*d;for(let x=0;x<u;x++){let y=x/u*Math.PI*2,w=(x+1)/u*Math.PI*2,E=(y+w)*.5;e.beginPath(),e.moveTo(Math.cos(y)*f,Math.sin(y)*f),e.lineTo(Math.cos(E)*h,Math.sin(E)*h),e.lineTo(Math.cos(w)*f,Math.sin(w)*f),e.stroke(),e.fillStyle=`rgba(254, 249, 195, ${.65+m*.25})`,e.beginPath(),e.arc(Math.cos(y)*h,Math.sin(y)*h,1.9*d,0,Math.PI*2),e.fill()}e.restore()}if(t.statuses.vulnerable>0){let m=.5+Math.sin(l*7.2)*.5,h=1+m*.08,f=i*.44*h,g=o*.42*h;e.save(),e.translate(a,n+1*d),e.fillStyle=`rgba(236, 72, 153, ${.12+m*.1})`,e.beginPath(),e.moveTo(0,-g),e.lineTo(f,0),e.lineTo(0,g),e.lineTo(-f,0),e.closePath(),e.fill(),e.strokeStyle=`rgba(244, 114, 182, ${.78+m*.2})`,e.lineWidth=2*d,e.setLineDash([9*d,4*d,5*d,3*d]),e.beginPath(),e.moveTo(0,-g),e.lineTo(f,0),e.lineTo(0,g),e.lineTo(-f,0),e.closePath(),e.stroke(),e.setLineDash([]),e.strokeStyle="#fbcfe8",e.lineWidth=1.4*d;let u=4.5*d;e.beginPath(),e.moveTo(-u*.5,-g-u*.6),e.lineTo(0,-g+u*.35),e.lineTo(u*.45,-g-u*.55),e.moveTo(f-u*.35,-u*.45),e.lineTo(f+u*.55,0),e.lineTo(f-u*.3,u*.45),e.moveTo(-u*.45,g+u*.6),e.lineTo(0,g-u*.35),e.lineTo(u*.5,g+u*.55),e.moveTo(-f+u*.35,-u*.45),e.lineTo(-f-u*.55,0),e.lineTo(-f+u*.3,u*.45),e.stroke(),e.restore()}if(t.statuses.burn>0){e.save();let m=n-s*(t.flying?.58:.44),h=5;for(let f=0;f<h;f++){let g=f%2===0?-1:1,u=(l*1.45+f*.37)%1,x=(f===2?0:g)*i*(.2+Math.sin(u*5+f)*.05),y=a+x+Math.sin(l*9+f*2.3)*2.8*d,w=m-u*s*.34,E=(4.2+(1-u)*2.8)*d,b=(8.5+(1-u)*5.2)*d,I=Math.sin(u*Math.PI)*.88;e.globalAlpha=I,e.fillStyle=f%2===0?"#f97316":"#ef4444",e.beginPath(),e.moveTo(y,w-b),e.quadraticCurveTo(y+E,w-b*.15,y,w+b*.25),e.quadraticCurveTo(y-E,w-b*.15,y,w-b),e.fill(),e.fillStyle="#fef08a",e.beginPath(),e.moveTo(y,w-b*.62),e.quadraticCurveTo(y+E*.48,w-b*.08,y,w+b*.12),e.quadraticCurveTo(y-E*.48,w-b*.08,y,w-b*.62),e.fill()}e.restore()}if(t.statuses.shield>0){let m=n-s*(t.flying?.56:.44),h=i*.41,f=s*.49,g=.5+Math.sin(l*4.1)*.5;e.save(),e.translate(a,m);let u=e.createRadialGradient(-h*.25,-f*.28,f*.08,0,0,Math.max(h,f));u.addColorStop(0,`rgba(224, 252, 255, ${.22+g*.1})`),u.addColorStop(.62,`rgba(125, 211, 252, ${.14+g*.06})`),u.addColorStop(.92,`rgba(253, 224, 128, ${.22+g*.1})`),u.addColorStop(1,"rgba(125, 211, 252, 0.04)");let x=(b,I)=>{e.beginPath();for(let S=0;S<6;S++){let j=S/6*Math.PI*2-Math.PI/2,P=Math.cos(j)*h*b,M=Math.sin(j)*f*I;S===0?e.moveTo(P,M):e.lineTo(P,M)}e.closePath()};x(1,1),e.fillStyle=u,e.fill();let y=e.createLinearGradient(-h,-f,h,f);y.addColorStop(0,`rgba(224, 252, 255, ${.72+g*.22})`),y.addColorStop(.5,`rgba(125, 211, 252, ${.58+g*.18})`),y.addColorStop(1,`rgba(253, 224, 118, ${.76+g*.2})`),e.strokeStyle=y,e.lineWidth=1.9*d,e.stroke(),e.strokeStyle=`rgba(186, 230, 253, ${.24+g*.12})`,e.lineWidth=.9*d,x(.76,.78),e.stroke(),e.save(),e.beginPath(),e.ellipse(0,0,h*.92,f*.95,0,0,Math.PI*2),e.clip();let w=(l*.65%2.4-1.2)*(h+f*.6),E=e.createLinearGradient(w-14*d,-f,w+14*d,f);E.addColorStop(0,"rgba(255,255,255,0)"),E.addColorStop(.5,"rgba(255,252,228,0.28)"),E.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=E,e.fillRect(-h,-f,h*2,f*2),e.restore();for(let b=0;b<2;b++){let I=l*2.1+b*Math.PI,S=Math.cos(I)*h*1.02,j=Math.sin(I)*f*.28;e.fillStyle=b===0?"#e0f2fe":"#fef08a",e.beginPath(),e.arc(S,j,2.2*d,0,Math.PI*2),e.fill()}e.restore()}}getTintedSprite(e,t){let a=Math.min(256,Math.max(16,e.naturalWidth||128)),n=Math.min(256,Math.max(16,e.naturalHeight||128));this.tintCanvas||(this.tintCanvas=document.createElement("canvas"),this.tintCtx=this.tintCanvas.getContext("2d"));let i=this.tintCanvas,o=this.tintCtx;return o?(i.width!==a||i.height!==n?(i.width=a,i.height=n):o.clearRect(0,0,a,n),o.globalCompositeOperation="source-over",o.drawImage(e,0,0,a,n),o.globalCompositeOperation="source-in",o.fillStyle=t,o.fillRect(0,0,a,n),o.globalCompositeOperation="source-over",i):null}drawAfterimages(e,t,a,n,i){let o=this.states.get(t);if(!o||o.afterimages.length===0||!a.complete||a.naturalWidth===0)return;let s=ua(i,0,.05);for(let l=o.afterimages.length-1;l>=0;l--){let c=o.afterimages[l];if(c.life-=s,c.life<=0){o.afterimages.splice(l,1);continue}let d=c.life/Math.max(.001,c.max),m=this.getTintedSprite(a,c.color)??n??a;e.save(),e.globalAlpha=c.alpha*d*d,e.translate(c.sx,c.sy),c.flipX&&e.scale(-1,1);let h=c.size*(.94+d*.06);e.drawImage(m,-h/2,-h/2,h,h),e.restore()}}};function Lr(r,e,t,a){if(e.length===0)return;let n=Math.max(.4,a),i=.5+Math.sin(t*5.2)*.5,o=e[e.length-1];if(r.save(),e.length>=2){let c=()=>{if(r.beginPath(),r.moveTo(e[0].sx,e[0].sy),e.length===2)r.lineTo(e[1].sx,e[1].sy);else{for(let p=1;p<e.length-1;p++){let m=(e[p].sx+e[p+1].sx)*.5,h=(e[p].sy+e[p+1].sy)*.5;r.quadraticCurveTo(e[p].sx,e[p].sy,m,h)}r.lineTo(o.sx,o.sy)}};c(),r.strokeStyle="rgba(12, 24, 38, 0.42)",r.lineWidth=6.2*n,r.lineCap="round",r.lineJoin="round",r.stroke();let d=r.createLinearGradient(e[0].sx,e[0].sy,o.sx,o.sy);d.addColorStop(0,"rgba(125, 211, 252, 0.88)"),d.addColorStop(.55,"rgba(186, 230, 253, 0.94)"),d.addColorStop(1,"rgba(254, 240, 138, 0.98)"),c(),r.strokeStyle="rgba(125, 211, 252, 0.28)",r.lineWidth=8.5*n,r.stroke(),c(),r.strokeStyle=d,r.lineWidth=3*n,r.setLineDash([8*n,7*n]),r.lineDashOffset=-t*38*n,r.stroke(),r.setLineDash([]);for(let p=0;p<e.length-1;p++){let m=e[p],h=e[p+1],f=h.sx-m.sx,g=h.sy-m.sy;if(Math.hypot(f,g)<2)continue;let x=Math.atan2(g,f),y=(t*1.35+p*.35)%1,w=m.sx+f*y,E=m.sy+g*y;r.save(),r.translate(w,E),r.rotate(x),r.fillStyle=p===e.length-2?"#fef08a":"#e0f2fe",r.strokeStyle="rgba(15, 23, 42, 0.65)",r.lineWidth=1*n,r.beginPath(),r.moveTo(5.2*n,0),r.lineTo(-3.2*n,-3.6*n),r.lineTo(-1.4*n,0),r.lineTo(-3.2*n,3.6*n),r.closePath(),r.fill(),r.stroke(),r.restore(),p>0&&(r.fillStyle="rgba(224, 242, 254, 0.85)",r.beginPath(),r.arc(m.sx,m.sy,2.3*n,0,Math.PI*2),r.fill())}}let s=(15+i*4.5)*n,l=(8+i*2.3)*n;r.strokeStyle=`rgba(254, 240, 138, ${.42+i*.36})`,r.lineWidth=2*n,r.beginPath(),r.ellipse(o.sx,o.sy,s,l,0,0,Math.PI*2),r.stroke(),r.fillStyle=`rgba(125, 211, 252, ${.22+i*.14})`,r.beginPath(),r.ellipse(o.sx,o.sy,11.5*n,6.2*n,0,0,Math.PI*2),r.fill(),r.strokeStyle="#fef08a",r.lineWidth=1.8*n,r.beginPath(),r.ellipse(o.sx,o.sy,10.5*n,5.6*n,0,0,Math.PI*2),r.stroke(),r.fillStyle="#fffdf2",r.beginPath(),r.moveTo(o.sx,o.sy-3.6*n),r.lineTo(o.sx+4.2*n,o.sy),r.lineTo(o.sx,o.sy+3.6*n),r.lineTo(o.sx-4.2*n,o.sy),r.closePath(),r.fill(),r.restore()}function In(r,e,t,a,n,i,o){let s=Math.max(.45,o);r.font=`800 ${Math.round(10.5*s)}px Inter, system-ui, sans-serif`,r.textAlign="center",r.textBaseline="middle";let l=7*s,c=16.5*s,d=r.measureText(a).width+l*2,p=5.5*s;r.fillStyle="rgba(18, 16, 26, 0.9)",r.strokeStyle=i,r.lineWidth=1.4*s,r.beginPath(),r.roundRect(e-d/2,t-c/2,d,c,p),r.fill(),r.stroke(),r.fillStyle=n,r.fillText(a,e,t+.5*s)}function ad(r,e,t,a,n){let i=Math.max(.45,n),s=1+Math.sin(a*10.5)*.12;r.save(),r.translate(e,t);let l=(16+a*26%14)*i;r.strokeStyle=`rgba(248, 113, 113, ${Math.max(0,.65-(l/i-16)/14*.65)})`,r.lineWidth=1.8*i,r.beginPath(),r.arc(0,0,l,0,Math.PI*2),r.stroke(),r.scale(s,s),r.shadowColor="#ef4444",r.shadowBlur=10*i,r.fillStyle="rgba(153, 27, 27, 0.96)",r.strokeStyle="#fef08a",r.lineWidth=2*i,r.beginPath(),r.arc(0,0,12.5*i,0,Math.PI*2),r.fill(),r.stroke(),r.shadowBlur=0,r.fillStyle="#fff7ed",r.beginPath(),r.arc(0,-1.6*i,6.2*i,Math.PI*.85,Math.PI*.15,!1),r.lineTo(4*i,4.6*i),r.lineTo(2*i,4.6*i),r.lineTo(2*i,6.8*i),r.lineTo(-2*i,6.8*i),r.lineTo(-2*i,4.6*i),r.lineTo(-4*i,4.6*i),r.closePath(),r.fill(),r.fillStyle="#7f1d1d",r.beginPath(),r.arc(-2.4*i,-1.4*i,1.55*i,0,Math.PI*2),r.arc(2.4*i,-1.4*i,1.55*i,0,Math.PI*2),r.fill(),r.beginPath(),r.moveTo(0,.3*i),r.lineTo(1.2*i,2.3*i),r.lineTo(-1.2*i,2.3*i),r.closePath(),r.fill(),r.restore()}function gi(r,e,t,a,n,i,o){let s=Math.max(.45,o),l=.5+Math.sin(i*9)*.5,c=a==="ringout",d=a==="barrel-boom",p=a==="collision-unit"||a==="collision-prop",m=a==="fall-drop",h=c?"#ef4444":d?"#facc15":p?"#fb923c":m?"#f59e0b":"#fbbf24",f=c?"rgba(239, 68, 68, 0.38)":d?"rgba(250, 204, 21, 0.38)":"rgba(251, 146, 60, 0.34)",g=c?"#fef08a":d?"#fff7ed":"#fde68a",u=12*s,x=e.sx,y=e.sy-u,w=t.sx,E=t.sy-u,b=Math.hypot(w-x,E-y),I=Math.max(24*s,Math.min(54*s,b*.34)),S=(x+w)*.5,j=Math.min(y,E)-I;r.save(),r.strokeStyle=h,r.lineWidth=1.8*s,r.globalAlpha=.65+l*.3,r.beginPath(),r.ellipse(t.sx,t.sy,(11+l*4)*s,(6+l*2.2)*s,0,0,Math.PI*2),r.stroke(),r.globalAlpha=1,r.lineCap="round",r.beginPath(),r.moveTo(x,y),r.quadraticCurveTo(S,j,w,E),r.strokeStyle="rgba(18, 12, 20, 0.62)",r.lineWidth=6.4*s,r.stroke(),r.beginPath(),r.moveTo(x,y),r.quadraticCurveTo(S,j,w,E),r.strokeStyle=f,r.lineWidth=9*s,r.stroke(),r.beginPath(),r.moveTo(x,y),r.quadraticCurveTo(S,j,w,E),r.strokeStyle=h,r.lineWidth=3.2*s,r.setLineDash([7*s,5*s]),r.lineDashOffset=-i*48*s,r.stroke(),r.setLineDash([]);let P=i*1.65%1,M=Ar(x,y,S,j,w,E,P);r.fillStyle=g,r.beginPath(),r.arc(M.x,M.y,3.2*s,0,Math.PI*2),r.fill();let A=Ar(x,y,S,j,w,E,.99),B=Math.atan2(A.dy,A.dx),_=11.5*s;if(r.fillStyle=h,r.strokeStyle="#1f161b",r.lineWidth=1.4*s,r.beginPath(),r.moveTo(w,E),r.lineTo(w-Math.cos(B-.52)*_,E-Math.sin(B-.52)*_),r.lineTo(w-Math.cos(B)*_*.58,E-Math.sin(B)*_*.58),r.lineTo(w-Math.cos(B+.52)*_,E-Math.sin(B+.52)*_),r.closePath(),r.fill(),r.stroke(),c)ad(r,t.sx,t.sy-29*s,i,s),n&&In(r,t.sx,t.sy-51*s,n,"#fef08a","#ef4444",s);else if(d){r.save(),r.translate(t.sx,t.sy-27*s),r.rotate(i*1.4);let L=1+l*.14;r.scale(L,L),r.fillStyle="rgba(249, 115, 22, 0.92)",r.strokeStyle="#fef08a",r.lineWidth=1.4*s,r.beginPath();for(let N=0;N<16;N++){let X=N/16*Math.PI*2,ee=(N%2===0?15:8.5)*s;N===0?r.moveTo(Math.cos(X)*ee,Math.sin(X)*ee):r.lineTo(Math.cos(X)*ee,Math.sin(X)*ee)}r.closePath(),r.fill(),r.stroke(),r.restore(),In(r,t.sx,t.sy-27*s,n||"BOOM!","#fef08a","#f97316",s)}else if(p){r.save(),r.translate(t.sx,t.sy-24*s);let L=1+l*.1;r.scale(L,L),r.fillStyle="rgba(251, 146, 60, 0.85)",r.beginPath(),r.moveTo(0,-13*s),r.lineTo(4*s,-4*s),r.lineTo(13*s,0),r.lineTo(4*s,4*s),r.lineTo(0,13*s),r.lineTo(-4*s,4*s),r.lineTo(-13*s,0),r.lineTo(-4*s,-4*s),r.closePath(),r.fill(),r.restore(),n&&In(r,t.sx,t.sy-26*s,n,"#fef08a","#fb923c",s)}else if(m){let L=Math.sin(i*7.5)*2.5*s;r.save(),r.strokeStyle="#fdba74",r.lineWidth=2.4*s,r.lineCap="round",r.lineJoin="round",r.beginPath(),r.moveTo(t.sx-6*s,t.sy-38*s+L),r.lineTo(t.sx,t.sy-31*s+L),r.lineTo(t.sx+6*s,t.sy-38*s+L),r.stroke(),r.restore(),n&&In(r,t.sx,t.sy-22*s,n,"#fed7aa","#f59e0b",s)}else n&&In(r,t.sx,t.sy-23*s,n,"#fef08a","#fbbf24",s);r.restore()}var ge=Math.PI*2,bi=Math.PI*.5,nd=[255,232,168],Hr={white:[255,255,255],gold:[253,224,71],orange:[251,146,60],red:[248,113,113],crimson:[220,38,38],cyan:[103,232,249],emerald:[110,231,183],violet:[192,132,252],yellow:[254,240,138]};function ce(r,e,t){return r<e?e:r>t?t:r}function Re(r,e,t){return r+(e-r)*t}function Mt(r){let e=1-r;return 1-e*e*e}function id(r){let e=1-r;return 1-e*e*e*e}function sd(r){return r>=1?1:1-Math.pow(2,-10*r)}function Ga(r){return r*r}function $r(r){let a=r-1;return 1+2.70158*a*a*a+1.70158*a*a}function G(r,e){let t=e<0?0:e>1?1:e;return`rgba(${r[0]},${r[1]},${r[2]},${t.toFixed(3)})`}function yi(r,e,t){return[Math.round(Re(r[0],e[0],t)),Math.round(Re(r[1],e[1],t)),Math.round(Re(r[2],e[2],t))]}function od(r,e,t,a,n,i){let o=Math.min(i,a*.5,n*.5);r.beginPath(),r.moveTo(e+o,t),r.arcTo(e+a,t,e+a,t+n,o),r.arcTo(e+a,t+n,e,t+n,o),r.arcTo(e,t+n,e,t,o),r.arcTo(e,t,e+a,t,o),r.closePath()}function Be(r,e,t){r.length>=t&&r.shift(),r.push(e)}var ks=class{constructor(){T(this,"colorCache",new Map);T(this,"softGlows",new Map);T(this,"hotGlows",new Map);T(this,"starFlares",new Map);T(this,"smokeDark");T(this,"smokeWarm");T(this,"smokeDust");this.smokeDark=this.createSmokeSprite([38,32,34],[20,18,22]),this.smokeWarm=this.createSmokeSprite([86,58,42],[44,30,26]),this.smokeDust=this.createSmokeSprite([198,174,134],[134,112,84]);let e=["#ffffff","#fef08a","#fde047","#fbbf24","#fb923c","#f97316","#ef4444","#dc2626","#6ee7b7","#a7f3d0","#7dd3fc","#38bdf8","#818cf8","#c084fc","#e9d5ff","#f472b6"];for(let t of e)this.getSoftGlow(t),this.getHotGlow(t);this.getStarFlare("#ffffff"),this.getStarFlare("#fef08a"),this.getStarFlare("#7dd3fc"),this.getStarFlare("#6ee7b7"),this.getStarFlare("#c084fc"),this.getStarFlare("#fb923c")}parseRgb(e){let t=this.colorCache.get(e);if(t)return t;let a=nd,n=e.trim().toLowerCase();if(n in Hr)a=Hr[n];else if(n.startsWith("#")){let i=n.slice(1);if(i.length===3){let o=parseInt(i[0]+i[0],16),s=parseInt(i[1]+i[1],16),l=parseInt(i[2]+i[2],16);!Number.isNaN(o)&&!Number.isNaN(s)&&!Number.isNaN(l)&&(a=[o,s,l])}else if(i.length>=6){let o=parseInt(i.slice(0,2),16),s=parseInt(i.slice(2,4),16),l=parseInt(i.slice(4,6),16);!Number.isNaN(o)&&!Number.isNaN(s)&&!Number.isNaN(l)&&(a=[o,s,l])}}else if(n.startsWith("rgb")){let i=n.match(/[\d.]+/g);i&&i.length>=3&&(a=[ce(Math.round(Number(i[0])),0,255),ce(Math.round(Number(i[1])),0,255),ce(Math.round(Number(i[2])),0,255)])}return this.colorCache.size<256&&this.colorCache.set(e,a),a}evictIfFull(e){if(e.size>=56){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}getSoftGlow(e){let t=this.parseRgb(e),a=`${t[0]},${t[1]},${t[2]}`,n=this.softGlows.get(a);if(n)return n;this.evictIfFull(this.softGlows);let i=96,o=i*.5,s=document.createElement("canvas");s.width=i,s.height=i;let l=s.getContext("2d");if(l){let c=l.createRadialGradient(o,o,0,o,o,o);c.addColorStop(0,G(t,1)),c.addColorStop(.22,G(t,.72)),c.addColorStop(.5,G(t,.24)),c.addColorStop(.8,G(t,.05)),c.addColorStop(1,G(t,0)),l.fillStyle=c,l.fillRect(0,0,i,i)}return this.softGlows.set(a,s),s}getHotGlow(e){let t=this.parseRgb(e),a=`${t[0]},${t[1]},${t[2]}`,n=this.hotGlows.get(a);if(n)return n;this.evictIfFull(this.hotGlows);let i=96,o=i*.5,s=yi(t,[255,255,255],.88),l=yi(t,[255,255,255],.35),c=document.createElement("canvas");c.width=i,c.height=i;let d=c.getContext("2d");if(d){let p=d.createRadialGradient(o,o,0,o,o,o);p.addColorStop(0,G(s,1)),p.addColorStop(.16,G(l,.92)),p.addColorStop(.38,G(t,.5)),p.addColorStop(.7,G(t,.12)),p.addColorStop(1,G(t,0)),d.fillStyle=p,d.fillRect(0,0,i,i)}return this.hotGlows.set(a,c),c}getStarFlare(e){let t=this.parseRgb(e),a=`${t[0]},${t[1]},${t[2]}`,n=this.starFlares.get(a);if(n)return n;this.evictIfFull(this.starFlares);let i=128,o=i*.5,s=yi(t,[255,255,255],.85),l=document.createElement("canvas");l.width=i,l.height=i;let c=l.getContext("2d");if(c){let d=c.createRadialGradient(o,o,0,o,o,o*.72);d.addColorStop(0,G(s,1)),d.addColorStop(.22,G(t,.55)),d.addColorStop(.6,G(t,.1)),d.addColorStop(1,G(t,0)),c.fillStyle=d,c.fillRect(0,0,i,i),c.save(),c.translate(o,o),c.globalCompositeOperation="lighter";for(let p=0;p<4;p++){let m=p%2===0?o*.96:o*.76,h=p%2===0?5.2:3.6,f=c.createLinearGradient(-m,0,m,0);f.addColorStop(0,G(t,0)),f.addColorStop(.35,G(t,.45)),f.addColorStop(.5,G(s,1)),f.addColorStop(.65,G(t,.45)),f.addColorStop(1,G(t,0)),c.fillStyle=f,c.beginPath(),c.moveTo(-m,0),c.quadraticCurveTo(0,-h,m,0),c.quadraticCurveTo(0,h,-m,0),c.closePath(),c.fill(),c.rotate(Math.PI*.5)}c.rotate(Math.PI*.25);for(let p=0;p<2;p++){let m=o*.46,h=c.createLinearGradient(-m,0,m,0);h.addColorStop(0,G(t,0)),h.addColorStop(.5,G(s,.72)),h.addColorStop(1,G(t,0)),c.fillStyle=h,c.beginPath(),c.moveTo(-m,0),c.quadraticCurveTo(0,-2.2,m,0),c.quadraticCurveTo(0,2.2,-m,0),c.closePath(),c.fill(),c.rotate(Math.PI*.5)}c.restore()}return this.starFlares.set(a,l),l}getSmokeSprite(e){return e==="dust"?this.smokeDust:e==="warm"?this.smokeWarm:this.smokeDark}createSmokeSprite(e,t){let i=document.createElement("canvas");i.width=96,i.height=96;let o=i.getContext("2d");if(o){let s=[{x:0,y:0,r:.76},{x:-.22,y:-.1,r:.52},{x:.22,y:-.06,r:.5},{x:-.1,y:.2,r:.48},{x:.16,y:.18,r:.46}];for(let l of s){let c=48+l.x*48,d=48+l.y*48,p=l.r*48,m=o.createRadialGradient(c,d,p*.08,c,d,p);m.addColorStop(0,G(e,.56)),m.addColorStop(.5,G(t,.34)),m.addColorStop(1,G(t,0)),o.fillStyle=m,o.beginPath(),o.arc(c,d,p,0,ge),o.fill()}}return i}},vi=class{constructor(){T(this,"sprites");T(this,"time",0);T(this,"particles",[]);T(this,"particleCursor",0);T(this,"shockwaves",[]);T(this,"decals",[]);T(this,"runes",[]);T(this,"slashes",[]);T(this,"cones",[]);T(this,"dashes",[]);T(this,"domes",[]);T(this,"arrows",[]);T(this,"beams",[]);T(this,"pillars",[]);T(this,"helixes",[]);T(this,"vortexes",[]);T(this,"bolts",[]);T(this,"fireballs",[]);T(this,"starbursts",[]);T(this,"auroras",[]);T(this,"sunrays",[]);T(this,"flashes",[]);T(this,"speedlines",[]);T(this,"floats",[]);this.sprites=new ks;for(let e=0;e<450;e++)this.particles.push({active:!1,x:0,y:0,vx:0,vy:0,size:1,scaleEnd:0,color:"#ffffff",rgb:[255,255,255],life:0,max:1,delay:0,gravity:0,drag:1,kind:"spark",rot:0,vrot:0,additive:!0,glowScale:2,swayAmp:0,swayFreq:0,phase:0,floorY:Number.POSITIVE_INFINITY,bounced:!1})}allocParticle(){let e=this.particles.length,t=Math.min(48,e);for(let i=0;i<t;i++){let o=(this.particleCursor+i)%e,s=this.particles[o];if(!s.active)return this.particleCursor=(o+1)%e,s}let a=this.particleCursor,n=2;for(let i=0;i<24;i++){let o=(this.particleCursor+i)%e,s=this.particles[o],l=s.max>0?s.life/s.max:0;l<n&&(n=l,a=o)}return this.particleCursor=(a+1)%e,this.particles[a]}emitParticle(e){let t=this.allocParticle();t.active=!0,t.x=e.x,t.y=e.y,t.vx=e.vx,t.vy=e.vy,t.size=e.size,t.scaleEnd=e.scaleEnd??(e.kind==="smoke"?2.1:.15),t.color=e.color,t.rgb=this.sprites.parseRgb(e.color),t.life=e.life,t.max=Math.max(.01,e.life),t.delay=e.delay??0,t.gravity=e.gravity??0,t.drag=e.drag??.96,t.kind=e.kind,t.rot=e.rot??Math.random()*ge,t.vrot=e.vrot??0,t.additive=e.additive??(e.kind!=="smoke"&&e.kind!=="wood_splinter"),t.glowScale=e.glowScale??2.6,t.swayAmp=e.swayAmp??0,t.swayFreq=e.swayFreq??0,t.phase=e.phase??Math.random()*ge,t.floorY=e.floorY??Number.POSITIVE_INFINITY,t.bounced=!1}addShockwave(e){Be(this.shockwaves,{x:e.x,y:e.y,rx0:e.rx0,rx1:e.rx1,ratio:e.ratio??.5,color:e.color,rgb:this.sprites.parseRgb(e.color),width:e.width,life:e.life,max:Math.max(.01,e.life),delay:e.delay??0,innerGlow:e.innerGlow??.45,angle:e.angle??0,frontOnly:e.frontOnly??!1},40)}addFireball(e){Be(this.fireballs,{x:e.x,y:e.y,r0:e.r0,r1:e.r1,color:e.color,rgb:this.sprites.parseRgb(e.color),life:e.life,max:Math.max(.01,e.life),delay:e.delay??0,hotCore:e.hotCore??!0,driftY:e.driftY??-14},36)}addStarBurst(e){Be(this.starbursts,{x:e.x,y:e.y,r0:e.r0,r1:e.r1,points:e.points,rot:Math.random()*ge,spin:e.spin??0,color:e.color,rgb:this.sprites.parseRgb(e.color),life:e.life,max:Math.max(.01,e.life),delay:e.delay??0,jagged:e.jagged??!0},22)}drawGlow(e,t,a,n,i,o,s=!1){if(o<=.005||n<=.5)return;let l=s?this.sprites.getHotGlow(i):this.sprites.getSoftGlow(i),c=e.globalAlpha;e.globalAlpha=c*Math.min(1,o),e.drawImage(l,t-n,a-n,n*2,n*2),e.globalAlpha=c}drawStarFlare(e,t,a,n,i,o,s=0){if(o<=.005||n<=1)return;let l=this.sprites.getStarFlare(i);e.save(),e.translate(t,a),s!==0&&e.rotate(s),e.globalAlpha*=Math.min(1,o),e.drawImage(l,-n,-n,n*2,n*2),e.restore()}spawnSparkBurst(e,t,a,n,i,o,s){let l=s?.angleCenter??0,c=s?.spread??ge,d=s?.kind??"spark";for(let p=0;p<n;p++){let m=l+(Math.random()-.5)*c,h=i*(.4+Math.random()*.8)*o,f=Re(s?.lifeMin??.24,s?.lifeMax??.52,Math.random()),g=Re(s?.sizeMin??2.2,s?.sizeMax??4.8,Math.random())*o;this.emitParticle({x:e+(Math.random()-.5)*6*o,y:t+(Math.random()-.5)*6*o,vx:Math.cos(m)*h,vy:Math.sin(m)*h,size:g,color:p%4===0&&d==="spark"?"#ffffff":a,life:f,delay:s?.delayMax?Math.random()*s.delayMax:0,gravity:(s?.gravity??120)*o,drag:d==="spark"?.92:.95,kind:d,rot:m,vrot:d==="spark"?0:(Math.random()-.5)*8,glowScale:d==="spark"?2.4:2.8})}}spawnFeatherBurst(e,t,a,n,i,o,s=-70){for(let l=0;l<n;l++){let c=Math.random()*ge,d=i*(.35+Math.random()*.95)*o,p=a[l%a.length];this.emitParticle({x:e+(Math.random()-.5)*14*o,y:t+(Math.random()-.5)*10*o,vx:Math.cos(c)*d,vy:Math.sin(c)*d*.72+s*o,size:(5.2+Math.random()*5.2)*o,scaleEnd:.75,color:p,life:.85+Math.random()*.85,gravity:56*o,drag:.94,kind:"feather",rot:Math.random()*ge,vrot:(Math.random()-.5)*5.5,additive:!1,glowScale:1.5,swayAmp:(24+Math.random()*28)*o,swayFreq:3.4+Math.random()*2.8})}}spawnSmokePuffs(e,t,a,n,i,o,s=14,l=28,c=.14){let d=o==="dust"?"#d4be96":o==="warm"?"#6b4736":"#2c2528";for(let p=0;p<a;p++){let m=Math.random()*ge,h=n*(.25+Math.random()*.85)*i;this.emitParticle({x:e+(Math.random()-.5)*14*i,y:t+(Math.random()-.5)*8*i,vx:Math.cos(m)*h,vy:Math.sin(m)*h*.48-(18+Math.random()*34)*i,size:Re(s,l,Math.random())*i,scaleEnd:o==="dust"?1.85:2.35,color:d,life:.65+Math.random()*.75,delay:Math.random()*c,gravity:-24*i,drag:.93,kind:"smoke",rot:Math.random()*ge,vrot:(Math.random()-.5)*.85,additive:!1})}}spawnWoodSplinters(e,t,a,n,i,o){let s=["#b8834a","#9c6838","#cfa064","#6f4824"];for(let l=0;l<a;l++){let c=-Math.PI*.15-Math.random()*Math.PI*.7,d=Math.random()<.5?-1:1,p=n*(.45+Math.random()*.85)*i;this.emitParticle({x:e+(Math.random()-.5)*12*i,y:t+(Math.random()-.5)*10*i,vx:Math.cos(c)*p*.85+d*(24+Math.random()*48)*i,vy:Math.sin(c)*p-(38+Math.random()*55)*i,size:(5+Math.random()*7)*i,scaleEnd:.85,color:s[l%s.length],life:.62+Math.random()*.52,gravity:430*i,drag:.98,kind:"wood_splinter",rot:Math.random()*ge,vrot:(Math.random()-.5)*18,additive:!1,floorY:o})}}addScorchDecal(e,t,a,n){let i=Math.random()*1e3,o=[],s=9;for(let d=0;d<s;d++)o.push({angle:d/s*ge+(Math.random()-.5)*.42,len:.72+Math.random()*.62,w:.14+Math.random()*.16});let l=[],c=6;for(let d=0;d<c;d++){let p=d/c*ge+(Math.random()-.5)*.5,m=[{x:0,y:0}],h=0;for(let f=0;f<3;f++){h+=.22+Math.random()*.16;let g=p+(Math.random()-.5)*.48;m.push({x:Math.cos(g)*a*h,y:Math.sin(g)*n*h})}l.push(m)}Be(this.decals,{x:e,y:t,rx:a,ry:n,rot:(Math.random()-.5)*.28,seed:i,tendrils:o,cracks:l,emberLife:5.5,emberMax:5.5,alpha:.92},24)}addGroundRune(e,t,a,n,i){Be(this.runes,{x:e,y:t,r:a,color:n,rgb:this.sprites.parseRgb(n),life:i,max:Math.max(.1,i),delay:0,rot:Math.random()*ge,spin:.75+Math.random()*.45,sides:6,ratio:.5},18)}triggerFlash(e,t,a){let n=Math.max(.05,a);Be(this.flashes,{color:e,rgb:this.sprites.parseRgb(e),alpha:ce(t,0,1),life:n,max:n,additive:!0,vignette:t>=.22},8)}triggerSpeedlines(e,t,a){let n=Math.max(.06,t);Be(this.speedlines,{color:e,rgb:this.sprites.parseRgb(e),intensity:ce(a,.1,1.5),life:n,max:n,seed:Math.random()*1e3,chromatic:a>=.55},4)}pushFloat(e,t,a,n,i,o,s){let l=e,c=t;for(let h=0;h<3;h++){let f=!1;for(let g of this.floats)Math.abs(g.x-l)<108&&Math.abs(g.y-c)<42&&(c-=38,f=!0);if(!f)break}let d=s?s.toUpperCase():"",p=a.toUpperCase(),m=i>=20||d.includes("COSTAS")||d.includes("CR\xCDT")||d.includes("CRIT")||d.includes("EXPLOS")||d.includes("ALTURA")||d.includes("RING")||p.includes("BOOM")||p.includes("LEVEL")||p.includes("ABISMO");Be(this.floats,{x:l,y:c,text:a,color:n,rgb:this.sprites.parseRgb(n),size:i,life:o,max:Math.max(.1,o),sub:s,glow:m},48)}playSlash(e,t,a,n,i=!1){let o=(Math.random()-.5)*.8-.45,s=(i?54:40)*n;Be(this.slashes,{x:e,y:t,r:s,angle:o,sweep:i?2.55:2.15,width:(i?18:12)*n,color:a,rgb:this.sprites.parseRgb(a),life:i?.34:.25,max:i?.34:.25,delay:0,double:!0,claw:!1,curve:.72},28),i&&(Be(this.slashes,{x:e,y:t,r:s*1.12,angle:o+Math.PI*.58,sweep:2.35,width:14*n,color:"#fef08a",rgb:this.sprites.parseRgb("#fef08a"),life:.32,max:.32,delay:.055,double:!0,claw:!1,curve:.68},28),this.addShockwave({x:e,y:t+18*n,rx0:10*n,rx1:58*n,color:a,width:4.5*n,life:.34,innerGlow:.35}),this.addStarBurst({x:e,y:t,r0:8*n,r1:42*n,points:4,color:"#ffffff",life:.18,spin:2.2,jagged:!1}),this.triggerFlash(a,.12,.12)),this.spawnSparkBurst(e,t,a,i?20:12,i?235:175,n,{angleCenter:o+.6,spread:1.5,gravity:140,sizeMin:2.4,sizeMax:i?5.2:4,lifeMin:.18,lifeMax:.42})}playShieldSlam(e,t,a,n,i){let o=Math.hypot(a,n),s=o>.001?a/o:1,l=o>.001?n/o:0;for(let c=0;c<3;c++)Be(this.cones,{x:e+s*(c*12)*i,y:t+l*(c*8)*i,dirX:s,dirY:l,r0:(14+c*6)*i,r1:(62+c*24)*i,spread:1.32-c*.12,color:c===0?"#fef08a":"#7dd3fc",rgb:this.sprites.parseRgb(c===0?"#fef08a":"#7dd3fc"),life:.34,max:.34,delay:c*.045},14);this.addShockwave({x:e+s*12*i,y:t+18*i+l*6*i,rx0:10*i,rx1:68*i,color:"#f6e7be",width:5.5*i,life:.38,innerGlow:.42}),this.addStarBurst({x:e+s*8*i,y:t,r0:10*i,r1:48*i,points:8,color:"#fef08a",life:.22,spin:1.6,jagged:!0}),this.spawnSmokePuffs(e+s*14*i,t+18*i,7,75,i,"dust",11,20,.06),this.spawnSparkBurst(e,t,"#fef08a",16,220,i,{angleCenter:Math.atan2(l,s),spread:1.35,gravity:160,sizeMin:2.6,sizeMax:5,lifeMin:.22,lifeMax:.46})}playSolarDash(e,t,a,n,i){let o=[];for(let d=0;d<8;d++)o.push({t:(d+.5)/8,off:(Math.random()-.5)*18*i,r:(5+Math.random()*6)*i,phase:Math.random()*ge});Be(this.dashes,{x1:e,y1:t,x2:a,y2:n,color:"#fde047",rgb:this.sprites.parseRgb("#fde047"),zoom:i,life:.48,max:.48,orbs:o},12);let s=a-e,l=n-t,c=Math.atan2(l,s);for(let d=0;d<16;d++){let p=d/15,m=Re(e,a,p),h=Re(t,n,p);this.emitParticle({x:m+(Math.random()-.5)*10*i,y:h+(Math.random()-.5)*10*i,vx:-Math.cos(c)*(40+Math.random()*90)*i,vy:-Math.sin(c)*(40+Math.random()*90)*i-15*i,size:(3+Math.random()*3.5)*i,color:d%3===0?"#ffffff":"#fde047",life:.34+Math.random()*.28,delay:p*.08,gravity:-25*i,drag:.92,kind:"ember",glowScale:3})}this.addStarBurst({x:a,y:n,r0:10*i,r1:52*i,points:6,color:"#fef08a",life:.26,delay:.05,spin:2,jagged:!1}),this.addShockwave({x:a,y:n+16*i,rx0:10*i,rx1:52*i,color:"#fde047",width:4*i,life:.36,delay:.04,innerGlow:.4})}playBastion(e,t,a){Be(this.domes,{x:e,y:t,r:42*a,h:64*a,zoom:a,life:.92,max:.92,rot:0},10),this.addGroundRune(e,t+6*a,44*a,"#7dd3fc",.95),this.addShockwave({x:e,y:t+6*a,rx0:12*a,rx1:58*a,color:"#fde047",width:4*a,life:.45,innerGlow:.38});for(let n=0;n<16;n++){let i=n/16*ge;this.emitParticle({x:e+Math.cos(i)*32*a,y:t+6*a+Math.sin(i)*14*a,vx:Math.cos(i)*12*a,vy:-(52+Math.random()*68)*a,size:(3+Math.random()*2.5)*a,color:n%2===0?"#7dd3fc":"#fef08a",life:.55+Math.random()*.35,delay:Math.random()*.16,gravity:-18*a,drag:.95,kind:n%4===0?"ring_spark":"spark",glowScale:2.8})}}playArrow(e,t,a,n,i,o,s,l=!1){let c=Math.hypot(a-e,n-t),d=ce(.18+c/(1600*Math.max(.5,s)),.18,.42);Be(this.arrows,{x1:e,y1:t,x2:a,y2:n,arc:i,color:o,rgb:this.sprites.parseRgb(o),zoom:s,heavy:l,rain:!1,life:d,max:d,delay:0,impacted:!1},56)}playArrowRain(e,t,a,n,i){let o=a.length>0?a:[{x:0,y:0}],s=14;for(let l=0;l<s;l++){let c=o[l%o.length],d=(Math.random()-.5)*24*i,p=(Math.random()-.5)*12*i,m=e+c.x+d,h=t+c.y+p,f=(110+(Math.random()-.5)*34)*i,g=(430+Math.random()*90)*i,u=l*.038+Math.random()*.025;Be(this.arrows,{x1:m-f,y1:h-g,x2:m,y2:h,arc:22*i,color:n,rgb:this.sprites.parseRgb(n),zoom:i,heavy:l%5===0,rain:!0,life:.24,max:.24,delay:u,impacted:!1},56)}this.addGroundRune(e,t+4*i,62*i,n,.85),this.addShockwave({x:e,y:t+4*i,rx0:18*i,rx1:86*i,color:n,width:3.5*i,life:.52,delay:.2,innerGlow:.3})}playSolarBeam(e,t,a,n,i){Be(this.beams,{x1:e,y1:t,x2:a,y2:n,color:"#fde047",rgb:this.sprites.parseRgb("#fde047"),zoom:i,width:18*i,life:.52,max:.52,phase:Math.random()*ge},12),this.addShockwave({x:a,y:n+16*i,rx0:10*i,rx1:64*i,color:"#fef08a",width:5*i,life:.42,innerGlow:.5}),this.addStarBurst({x:a,y:n,r0:12*i,r1:54*i,points:6,color:"#fef08a",life:.34,spin:1.8,jagged:!1}),this.triggerFlash("#fef08a",.14,.16);for(let o=0;o<18;o++){let s=Math.random(),l=Re(e,a,s),c=Re(t,n,s);this.emitParticle({x:l,y:c,vx:(Math.random()-.5)*90*i,vy:(Math.random()-.5)*90*i-25*i,size:(2.6+Math.random()*3.4)*i,color:o%3===0?"#ffffff":o%2===0?"#fde047":"#fb923c",life:.28+Math.random()*.34,gravity:-20*i,drag:.94,kind:o%2===0?"ember":"spark",glowScale:2.8})}}playLightPillar(e,t,a,n,i=!1){let o=(i?86:48)*n,s=(i?580:440)*n;Be(this.pillars,{x:e,y:t,w:o,h:s,color:a,rgb:this.sprites.parseRgb(a),life:i?.85:.62,max:i?.85:.62,delay:0,big:i,soft:!1,rise:!1},18),this.addGroundRune(e,t+6*n,(i?74:44)*n,a,i?1.15:.82),this.addShockwave({x:e,y:t+6*n,rx0:10*n,rx1:(i?112:66)*n,color:a,width:(i?7:4.5)*n,life:i?.58:.42,innerGlow:.55}),i&&(this.addShockwave({x:e,y:t+6*n,rx0:18*n,rx1:148*n,color:"#fef08a",width:3.5*n,life:.66,delay:.09,innerGlow:.28}),this.triggerFlash(a,.2,.22));let l=i?28:16;for(let c=0;c<l;c++){let d=Math.random()*ge,p=Math.random()*(i?48:26)*n;this.emitParticle({x:e+Math.cos(d)*p,y:t+Math.sin(d)*p*.42,vx:(Math.random()-.5)*28*n,vy:-(85+Math.random()*(i?150:95))*n,size:(2.8+Math.random()*3.8)*n,color:c%3===0?"#ffffff":a,life:.55+Math.random()*.55,delay:Math.random()*.16,gravity:-35*n,drag:.96,kind:c%4===0?"ring_spark":"ember",glowScale:3,swayAmp:12*n,swayFreq:4+Math.random()*2})}}playHealSpiral(e,t,a){Be(this.pillars,{x:e,y:t,w:44*a,h:195*a,color:"#6ee7b7",rgb:this.sprites.parseRgb("#6ee7b7"),life:.78,max:.78,delay:0,big:!1,soft:!0,rise:!0},18),Be(this.helixes,{x:e,y:t,r:30*a,h:88*a,color:"#6ee7b7",rgb:this.sprites.parseRgb("#6ee7b7"),life:.88,max:.88,zoom:a,phase:Math.random()*ge},12),this.addGroundRune(e,t+6*a,38*a,"#6ee7b7",1.05),this.addShockwave({x:e,y:t+6*a,rx0:10*a,rx1:54*a,color:"#a7f3d0",width:3.5*a,life:.52,innerGlow:.35});for(let n=0;n<14;n++){let i=n/14*ge,o=(12+Math.random()*22)*a;this.emitParticle({x:e+Math.cos(i)*o,y:t+Math.sin(i)*o*.45-Math.random()*14*a,vx:Math.cos(i)*14*a,vy:-(52+Math.random()*58)*a,size:(4.6+Math.random()*3.8)*a,scaleEnd:.35,color:n%3===0?"#fef08a":"#a7f3d0",life:.7+Math.random()*.48,delay:Math.random()*.24,gravity:-16*a,drag:.96,kind:n%3===2?"petal":"cross_plus",glowScale:2.4,swayAmp:12*a,swayFreq:3.5+Math.random()*2})}}playClawSlash(e,t,a){let i=11.5*a,o=-Math.sin(-.68),s=Math.cos(-.68);for(let l=-1;l<=1;l++)Be(this.slashes,{x:e+o*l*i,y:t+s*l*i,r:(42-Math.abs(l)*4)*a,angle:-.68+l*.04,sweep:1.72,width:(8.5-Math.abs(l)*1.1)*a,color:"#dc2626",rgb:this.sprites.parseRgb("#dc2626"),life:.29,max:.29,delay:(l+1)*.042,double:!1,claw:!0,curve:.42},28);this.spawnFeatherBurst(e,t,["#dc2626","#7f1d1d","#fca5a5","#f5e6d3"],10,125,a,-48),this.spawnSparkBurst(e,t,"#f87171",12,195,a,{angleCenter:-.68+Math.PI*.45,spread:1.25,gravity:160,sizeMin:2.2,sizeMax:4.2})}playWindVortex(e,t,a,n=1){Be(this.vortexes,{x:e,y:t,rBottom:22*a*n,rTop:62*a*n,h:96*a*n,color:"#c4b5fd",rgb:this.sprites.parseRgb("#c4b5fd"),life:.72,max:.72,delay:0,rot:Math.random()*ge,spin:9.2,ribbons:4,zoom:a*n},18),this.addShockwave({x:e,y:t+8*a,rx0:14*a*n,rx1:76*a*n,color:"#e0f2fe",width:3.6*a,life:.48,innerGlow:.28}),this.spawnFeatherBurst(e,t-12*a,["#f8fafc","#e9d5ff","#bae6fd","#fde68a"],Math.round(14*ce(n,.7,1.8)),155*n,a,-88*n),this.spawnSparkBurst(e,t-10*a,"#bae6fd",12,150*n,a,{gravity:-40,sizeMin:2,sizeMax:3.8,lifeMin:.3,lifeMax:.58})}playLightningBolt(e,t,a){let n=e+(Math.random()-.5)*90*a,i=t-470*a,o=this.buildFractalBolt(n,i,e,t,5,48*a),s=[{pts:o,width:1,alpha:1}],l=5;for(let c=0;c<l;c++){let d=ce(Math.floor(o.length*(.14+c/l*.62)),1,o.length-2),p=o[d],m=c%2===0?-1:1,h=p.x+m*(36+Math.random()*88)*a,f=p.y+(55+Math.random()*115)*a,g=this.buildFractalBolt(p.x,p.y,h,f,3,22*a);s.push({pts:g,width:.42+Math.random()*.25,alpha:.78})}Be(this.bolts,{x:e,y:t,zoom:a,color:"#818cf8",rgb:this.sprites.parseRgb("#818cf8"),coreRgb:[224,242,254],life:.44,max:.44,delay:0,branches:s,flickerSeed:Math.random()*100},14),this.addFireball({x:e,y:t-4*a,r0:14*a,r1:72*a,color:"#93c5fd",life:.24,hotCore:!0,driftY:-4}),this.addShockwave({x:e,y:t+4*a,rx0:10*a,rx1:82*a,color:"#bae6fd",width:5*a,life:.42,innerGlow:.55}),this.addGroundRune(e,t+4*a,42*a,"#a5b4fc",.65),this.triggerFlash("#e0e7ff",.22,.16),this.spawnSparkBurst(e,t-6*a,"#bae6fd",22,245,a,{gravity:110,sizeMin:2.5,sizeMax:5.5,lifeMin:.22,lifeMax:.52,kind:"lightning_mote"})}buildFractalBolt(e,t,a,n,i,o){let s=[{x:e,y:t},{x:a,y:n}],l=o;for(let c=0;c<i;c++){let d=[s[0]];for(let p=0;p<s.length-1;p++){let m=s[p],h=s[p+1],f=(m.x+h.x)*.5,g=(m.y+h.y)*.5,u=h.x-m.x,x=h.y-m.y,y=Math.hypot(u,x)||1,w=-x/y,E=u/y,b=(Math.random()-.5)*2*l;d.push({x:f+w*b,y:g+E*b}),d.push(h)}s=d,l*=.54}return s}playBarrelExplosion(e,t,a){this.addScorchDecal(e,t+6*a,52*a,26*a),this.addFireball({x:e,y:t-10*a,r0:18*a,r1:96*a,color:"#fef08a",life:.28,hotCore:!0,driftY:-10*a});let n=[{ox:-18,oy:-6,r0:14,r1:68,c:"#fb923c",delay:.03,life:.42},{ox:20,oy:-8,r0:14,r1:66,c:"#f97316",delay:.04,life:.44},{ox:0,oy:-26,r0:16,r1:76,c:"#fbbf24",delay:.05,life:.46},{ox:-10,oy:-34,r0:14,r1:64,c:"#ef4444",delay:.09,life:.5},{ox:14,oy:-22,r0:12,r1:58,c:"#ea580c",delay:.11,life:.48}];for(let i of n)this.addFireball({x:e+i.ox*a,y:t+i.oy*a,r0:i.r0*a,r1:i.r1*a,color:i.c,life:i.life,delay:i.delay,hotCore:i.delay<.06,driftY:-28*a});this.addShockwave({x:e,y:t+6*a,rx0:12*a,rx1:124*a,color:"#fef08a",width:9*a,life:.42,innerGlow:.65}),this.addShockwave({x:e,y:t+6*a,rx0:20*a,rx1:158*a,color:"#fb923c",width:5*a,life:.58,delay:.08,innerGlow:.34}),this.triggerFlash("#ffedd5",.34,.24),this.triggerSpeedlines("#fbbf24",.28,.62),this.spawnSparkBurst(e,t-10*a,"#fef08a",26,290,a,{gravity:190,sizeMin:2.6,sizeMax:5.8,lifeMin:.28,lifeMax:.58});for(let i=0;i<24;i++){let o=-Math.PI*(.12+Math.random()*.76),s=(45+Math.random()*145)*a;this.emitParticle({x:e+(Math.random()-.5)*44*a,y:t+(Math.random()-.5)*18*a,vx:Math.cos(o)*s,vy:Math.sin(o)*s-30*a,size:(2.4+Math.random()*3.4)*a,color:i%3===0?"#fde047":i%2===0?"#fb923c":"#ef4444",life:.85+Math.random()*.85,delay:.06+Math.random()*.24,gravity:-42*a,drag:.96,kind:"ember",glowScale:3.2,swayAmp:18*a,swayFreq:3.2+Math.random()*2.5})}this.spawnSmokePuffs(e,t-12*a,11,95,a,"dark",18,36,.2),this.spawnSmokePuffs(e,t-6*a,7,75,a,"warm",16,28,.14),this.spawnWoodSplinters(e,t-8*a,14,240,a,t+10*a)}playCrateBreak(e,t,a){this.spawnWoodSplinters(e,t-8*a,16,175,a,t+8*a),this.spawnSmokePuffs(e,t-4*a,9,68,a,"dust",12,22,.06),this.addStarBurst({x:e,y:t-8*a,r0:8*a,r1:34*a,points:6,color:"#fde68a",life:.18,spin:1.5,jagged:!0}),this.spawnSparkBurst(e,t-6*a,"#fde68a",8,130,a,{gravity:210,sizeMin:2,sizeMax:3.4,lifeMin:.2,lifeMax:.36})}playCollisionImpact(e,t,a){this.addStarBurst({x:e,y:t,r0:14*a,r1:68*a,points:10,color:"#fef08a",life:.26,spin:.8,jagged:!0}),this.addStarBurst({x:e,y:t,r0:8*a,r1:42*a,points:6,color:"#fb923c",life:.22,delay:.03,spin:-1.6,jagged:!0}),this.addShockwave({x:e,y:t+10*a,rx0:10*a,rx1:62*a,color:"#fde047",width:5*a,life:.34,innerGlow:.45}),this.spawnSparkBurst(e,t,"#fde047",18,250,a,{gravity:190,sizeMin:2.4,sizeMax:5}),this.spawnWoodSplinters(e,t,6,155,a,t+20*a),this.spawnSmokePuffs(e,t+6*a,5,65,a,"dust",10,18,.04),this.triggerFlash("#fef3c7",.14,.12)}playRingOutBurst(e,t,a){this.addFireball({x:e,y:t,r0:16*a,r1:86*a,color:"#fb923c",life:.36,hotCore:!0,driftY:-22*a}),this.addShockwave({x:e,y:t+6*a,rx0:12*a,rx1:112*a,color:"#ef4444",width:6.5*a,life:.54,innerGlow:.5}),this.addShockwave({x:e,y:t+6*a,rx0:8*a,rx1:82*a,color:"#fde047",width:4*a,life:.42,delay:.06,innerGlow:.38}),this.playWindVortex(e,t,a*.9,1),this.spawnFeatherBurst(e,t,["#ffffff","#fef08a","#fca5a5","#fdba74"],24,195,a,-130),this.spawnSparkBurst(e,t,"#fb923c",18,220,a,{angleCenter:-bi,spread:1.65,gravity:95,sizeMin:2.5,sizeMax:5}),this.triggerFlash("#ef4444",.22,.24),this.triggerSpeedlines("#fdba74",.34,.65)}playLevelUp(e,t,a){Be(this.pillars,{x:e,y:t,w:62*a,h:480*a,color:"#fef08a",rgb:this.sprites.parseRgb("#fef08a"),life:1.15,max:1.15,delay:0,big:!0,soft:!1,rise:!0},18),this.addGroundRune(e,t+6*a,56*a,"#fde047",1.45),this.addGroundRune(e,t+6*a,36*a,"#ffffff",1.25);for(let n=0;n<3;n++)this.addShockwave({x:e,y:t+6*a-n*16*a,rx0:12*a,rx1:(76+n*24)*a,color:n===0?"#ffffff":"#fde047",width:(5-n)*a,life:.65,delay:n*.12,innerGlow:.45});this.addStarBurst({x:e,y:t-24*a,r0:14*a,r1:88*a,points:8,color:"#fef08a",life:.56,spin:1.4,jagged:!1});for(let n=0;n<30;n++){let i=Math.random()*ge,o=Math.random()*34*a;this.emitParticle({x:e+Math.cos(i)*o,y:t+Math.sin(i)*o*.4,vx:Math.cos(i)*32*a,vy:-(80+Math.random()*145)*a,size:(3.4+Math.random()*4.2)*a,scaleEnd:.25,color:n%3===0?"#ffffff":n%2===0?"#fef08a":"#fbbf24",life:.78+Math.random()*.72,delay:Math.random()*.28,gravity:-28*a,drag:.96,kind:n%5===0?"cross_plus":n%3===0?"ring_spark":"ember",glowScale:3,swayAmp:14*a,swayFreq:3.4+Math.random()*2})}this.triggerFlash("#fef08a",.24,.28)}playUltimateEffect(e,t,a,n,i,o){let s=Math.max(.6,o);if(e==="aurora"){let l=[[[110,231,183],[125,211,252],-i*.24,0],[[125,211,252],[192,132,252],-i*.14,.12],[[254,240,138],[110,231,183],-i*.05,.22],[[167,243,208],[244,114,182],i*.06,.3]];for(let[d,p,m,h]of l)Be(this.auroras,{cx:t,cy:a,w:n*1.18,h:Math.max(120,i*.24),yOffset:m,rgbA:d,rgbB:p,phase:Math.random()*ge,speed:2.2+Math.random()*1.1,life:1.55,max:1.55,delay:h},12);Be(this.pillars,{x:t,y:a,w:112*s,h:Math.max(i*.95,580*s),color:"#6ee7b7",rgb:this.sprites.parseRgb("#6ee7b7"),life:1.3,max:1.3,delay:0,big:!0,soft:!0,rise:!0},18),this.addGroundRune(t,a+12*s,128*s,"#6ee7b7",1.65),this.addGroundRune(t,a+12*s,86*s,"#fef08a",1.45),this.addShockwave({x:t,y:a+12*s,rx0:24*s,rx1:Math.min(n*.45,290*s),color:"#a7f3d0",width:7*s,life:.95,innerGlow:.5}),this.addShockwave({x:t,y:a+12*s,rx0:18*s,rx1:Math.min(n*.36,220*s),color:"#fef08a",width:5*s,life:.85,delay:.14,innerGlow:.38});let c=["#6ee7b7","#7dd3fc","#fef08a","#e9d5ff","#f9a8d4"];for(let d=0;d<64;d++){let p=Math.random()*n,m=Math.random()*i*.85;this.emitParticle({x:p,y:m,vx:(Math.random()-.5)*48,vy:-(35+Math.random()*88),size:(4.4+Math.random()*5.2)*Math.min(1.3,s),scaleEnd:.3,color:c[d%c.length],life:.95+Math.random()*.9,delay:Math.random()*.55,gravity:-18,drag:.96,kind:d%3===0?"cross_plus":d%3===1?"petal":"ember",glowScale:2.8,swayAmp:26,swayFreq:2.8+Math.random()*2.2})}this.triggerFlash("#a7f3d0",.34,.42),this.triggerSpeedlines("#7dd3fc",.52,.55);return}if(e==="feathers"){this.playWindVortex(t,a,s,1.85),Be(this.vortexes,{x:t,y:a,rBottom:56*s,rTop:158*s,h:210*s,color:"#fde047",rgb:this.sprites.parseRgb("#fde047"),life:1.05,max:1.05,delay:.12,rot:1.4,spin:-11.5,ribbons:5,zoom:s*1.4},18),this.addGroundRune(t,a+12*s,120*s,"#c084fc",1.35);for(let l=0;l<3;l++)this.addShockwave({x:t,y:a+10*s,rx0:22*s,rx1:Math.min(n*.46,(210+l*75)*s),color:l===1?"#fde047":"#c084fc",width:(8-l*1.6)*s,life:.68,delay:l*.1,innerGlow:.42});this.spawnFeatherBurst(t,a,["#ffffff","#e9d5ff","#c084fc","#fde68a","#bae6fd"],82,360,s,-120),this.spawnSparkBurst(t,a,"#fde047",28,340,s,{gravity:65,sizeMin:2.6,sizeMax:5.5,lifeMin:.36,lifeMax:.72}),this.triggerFlash("#e9d5ff",.38,.36),this.triggerSpeedlines("#c084fc",.72,1.05);return}Be(this.sunrays,{cx:t,cy:a,r:Math.hypot(n,i)*.78,rays:16,rot:Math.random()*ge,spin:.42,rgb:[254,240,138],life:1.55,max:1.55},6),this.playLightPillar(t,a,"#fef08a",s*1.45,!0),this.addFireball({x:t,y:a-14*s,r0:28*s,r1:Math.min(n*.34,240*s),color:"#fde047",life:.65,hotCore:!0,driftY:-12*s}),this.addGroundRune(t,a+12*s,146*s,"#fb923c",1.6),this.addGroundRune(t,a+12*s,96*s,"#fef08a",1.4);for(let l=0;l<3;l++)this.addShockwave({x:t,y:a+12*s,rx0:20*s,rx1:Math.min(n*.5,(220+l*95)*s),color:l===0?"#ffffff":l===1?"#fde047":"#fb923c",width:(10-l*2)*s,life:.85,delay:l*.12,innerGlow:.58});for(let l=0;l<72;l++){let c=Math.random()*ge,d=Math.random()*Math.min(n*.38,280),p=80+Math.random()*280;this.emitParticle({x:t+Math.cos(c)*d*.32,y:a+Math.sin(c)*d*.22,vx:Math.cos(c)*p,vy:Math.sin(c)*p*.62-65,size:(3.2+Math.random()*5)*Math.min(1.25,s),color:l%3===0?"#ffffff":l%2===0?"#fef08a":"#fb923c",life:.68+Math.random()*.82,delay:Math.random()*.32,gravity:-32,drag:.95,kind:l%3===0?"spark":"ember",glowScale:3.1,swayAmp:16,swayFreq:3.6+Math.random()*2})}this.triggerFlash("#fff7ed",.48,.44),this.triggerSpeedlines("#fde047",.72,1.15)}playAmbientBarrelSpark(e,t,a){this.emitParticle({x:e+(Math.random()-.5)*6*a,y:t+(Math.random()-.5)*4*a,vx:(Math.random()-.5)*28*a,vy:-(28+Math.random()*38)*a,size:(1.9+Math.random()*2)*a,color:Math.random()<.4?"#fef08a":"#fb923c",life:.34+Math.random()*.26,gravity:40*a,drag:.95,kind:"ember",glowScale:2.8,swayAmp:6*a,swayFreq:5}),Math.random()<.35&&this.emitParticle({x:e,y:t-2*a,vx:(Math.random()-.5)*10*a,vy:-(16+Math.random()*14)*a,size:(5+Math.random()*4)*a,scaleEnd:2,color:"#3c3234",life:.65,gravity:-8*a,drag:.96,kind:"smoke",additive:!1})}playShrineSpark(e,t,a){let n=Math.random()<.35;this.emitParticle({x:e+(Math.random()-.5)*26*a,y:t+(Math.random()-.5)*10*a,vx:(Math.random()-.5)*12*a,vy:-(22+Math.random()*28)*a,size:(n?4+Math.random()*2.2:2.2+Math.random()*2.2)*a,scaleEnd:.25,color:Math.random()<.5?"#6ee7b7":"#fef08a",life:.9+Math.random()*.75,gravity:-8*a,drag:.98,kind:n?"cross_plus":"ember",glowScale:2.7,swayAmp:10*a,swayFreq:2.4+Math.random()*1.4})}clear(){for(let e=0;e<this.particles.length;e++)this.particles[e].active=!1;this.particleCursor=0,this.shockwaves.length=0,this.decals.length=0,this.runes.length=0,this.slashes.length=0,this.cones.length=0,this.dashes.length=0,this.domes.length=0,this.arrows.length=0,this.beams.length=0,this.pillars.length=0,this.helixes.length=0,this.vortexes.length=0,this.bolts.length=0,this.fireballs.length=0,this.starbursts.length=0,this.auroras.length=0,this.sunrays.length=0,this.flashes.length=0,this.speedlines.length=0,this.floats.length=0}update(e){let t=ce(e,0,.05);this.time+=t;let a=t*60;for(let n=0;n<this.particles.length;n++){let i=this.particles[n];if(!i.active)continue;if(i.delay>0){i.delay-=t;continue}if(i.life-=t,i.life<=0){i.active=!1;continue}let o=Math.pow(i.drag,a);i.vx*=o,i.vy*=o,i.vy+=i.gravity*t,i.swayAmp>0&&(i.x+=Math.sin(this.time*i.swayFreq+i.phase)*i.swayAmp*t),i.x+=i.vx*t,i.y+=i.vy*t,i.rot+=i.vrot*t,i.kind==="spark"?i.rot=Math.atan2(i.vy,i.vx):i.y>i.floorY&&i.vy>0&&!i.bounced&&(i.y=i.floorY,i.vy=-i.vy*.36,i.vx*=.62,i.vrot*=.55,i.bounced=!0)}this.stepTimed(this.shockwaves,t),this.stepTimed(this.slashes,t),this.stepTimed(this.cones,t),this.stepTimed(this.fireballs,t),this.stepTimed(this.starbursts,t),this.stepTimed(this.pillars,t),this.stepTimed(this.bolts,t),this.stepTimed(this.auroras,t);for(let n=this.decals.length-1;n>=0;n--)this.decals[n].emberLife>0&&(this.decals[n].emberLife=Math.max(0,this.decals[n].emberLife-t));for(let n=this.runes.length-1;n>=0;n--){let i=this.runes[n];if(i.delay>0){i.delay-=t;continue}i.life-=t,i.rot+=i.spin*t,i.life<=0&&this.runes.splice(n,1)}for(let n=this.dashes.length-1;n>=0;n--)this.dashes[n].life-=t,this.dashes[n].life<=0&&this.dashes.splice(n,1);for(let n=this.domes.length-1;n>=0;n--){let i=this.domes[n];i.life-=t,i.rot+=1.45*t,i.life<=0&&this.domes.splice(n,1)}for(let n=this.beams.length-1;n>=0;n--){let i=this.beams[n];i.life-=t,i.phase+=14*t,i.life<=0&&this.beams.splice(n,1)}for(let n=this.helixes.length-1;n>=0;n--){let i=this.helixes[n];i.life-=t,i.phase+=7.2*t,i.life<=0&&this.helixes.splice(n,1)}for(let n=this.vortexes.length-1;n>=0;n--){let i=this.vortexes[n];if(i.delay>0){i.delay-=t;continue}i.life-=t,i.rot+=i.spin*t,i.life<=0&&this.vortexes.splice(n,1)}for(let n=this.sunrays.length-1;n>=0;n--){let i=this.sunrays[n];i.life-=t,i.rot+=i.spin*t,i.life<=0&&this.sunrays.splice(n,1)}for(let n=this.flashes.length-1;n>=0;n--)this.flashes[n].life-=t,this.flashes[n].life<=0&&this.flashes.splice(n,1);for(let n=this.speedlines.length-1;n>=0;n--)this.speedlines[n].life-=t,this.speedlines[n].life<=0&&this.speedlines.splice(n,1);for(let n=this.arrows.length-1;n>=0;n--){let i=this.arrows[n];if(i.delay>0){i.delay-=t;continue}i.life-=t,i.life<=0&&(i.impacted||(i.impacted=!0,this.onArrowImpact(i)),this.arrows.splice(n,1))}for(let n=this.floats.length-1;n>=0;n--){let i=this.floats[n];i.life-=t;let o=ce(1-i.life/i.max,0,1),s=(1-Mt(o))*48+8;i.y-=s*t,i.life<=0&&this.floats.splice(n,1)}}stepTimed(e,t){for(let a=e.length-1;a>=0;a--){let n=e[a];if(n.delay>0){n.delay-=t;continue}n.life-=t,n.life<=0&&e.splice(a,1)}}onArrowImpact(e){let t=e.zoom,a=e.x2,n=e.y2;if(e.rain){this.addShockwave({x:a,y:n+3*t,rx0:4*t,rx1:(e.heavy?36:24)*t,color:e.color,width:(e.heavy?3.4:2.2)*t,life:.28,innerGlow:.35}),this.spawnSparkBurst(a,n,e.color,e.heavy?7:4,110,t,{angleCenter:-bi,spread:1.5,gravity:220,sizeMin:1.8,sizeMax:3.2,lifeMin:.16,lifeMax:.3}),Math.random()<.65&&this.spawnSmokePuffs(a,n+2*t,1,24,t,"dust",7,12,.02);return}this.addStarBurst({x:a,y:n,r0:5*t,r1:(e.heavy?38:24)*t,points:6,color:e.heavy?"#fef08a":e.color,life:.16,spin:2,jagged:!1}),this.spawnSmokePuffs(a,n+2*t,e.heavy?4:2,42,t,"dust",8,15,.03),this.spawnSparkBurst(a,n,e.color,e.heavy?12:7,e.heavy?185:135,t,{gravity:160,sizeMin:2,sizeMax:e.heavy?4.4:3.2,lifeMin:.16,lifeMax:.36})}drawDecals(e){if(!(this.decals.length===0&&this.runes.length===0)){for(let t of this.decals){e.save(),e.translate(t.x,t.y),e.rotate(t.rot),e.scale(1,t.ry/Math.max(1,t.rx));let a=e.createRadialGradient(0,0,t.rx*.08,0,0,t.rx*1.32);a.addColorStop(0,`rgba(12, 9, 10, ${(.78*t.alpha).toFixed(3)})`),a.addColorStop(.45,`rgba(24, 18, 16, ${(.62*t.alpha).toFixed(3)})`),a.addColorStop(.76,`rgba(38, 28, 22, ${(.28*t.alpha).toFixed(3)})`),a.addColorStop(1,"rgba(20, 14, 12, 0)"),e.fillStyle=a,e.beginPath(),e.arc(0,0,t.rx*1.32,0,ge),e.fill(),e.fillStyle=`rgba(16, 12, 12, ${(.52*t.alpha).toFixed(3)})`;for(let n of t.tendrils)e.save(),e.rotate(n.angle),e.beginPath(),e.moveTo(0,-t.rx*n.w*.5),e.quadraticCurveTo(t.rx*n.len*.6,-t.rx*n.w*.35,t.rx*n.len,0),e.quadraticCurveTo(t.rx*n.len*.6,t.rx*n.w*.35,0,t.rx*n.w*.5),e.closePath(),e.fill(),e.restore();if(e.restore(),t.emberLife>0){let n=Mt(t.emberLife/t.emberMax),i=.8+.2*Math.sin(this.time*7+t.seed);e.save(),e.translate(t.x,t.y),e.rotate(t.rot),e.globalCompositeOperation="lighter",e.lineCap="round",e.lineJoin="round";for(let o of t.cracks){e.beginPath();for(let s=0;s<o.length;s++)s===0?e.moveTo(o[s].x,o[s].y):e.lineTo(o[s].x,o[s].y);e.strokeStyle=G([251,146,60],n*.55*i),e.lineWidth=3.2,e.stroke(),e.strokeStyle=G([254,240,138],n*.42*i),e.lineWidth=1.2,e.stroke()}e.scale(1,t.ry/Math.max(1,t.rx)),this.drawGlow(e,0,0,t.rx*.72,"#fb923c",n*.3*i,!1),e.restore()}}for(let t of this.runes){if(t.delay>0)continue;let a=ce(1-t.life/t.max,0,1),n=ce(a/.16,0,1),i=ce((1-a)/.28,0,1),o=n*i;if(o<=.01)continue;let s=t.r*(.72+.28*Mt(n))*(1+(1-i)*.08);e.save(),e.translate(t.x,t.y),e.globalCompositeOperation="lighter",e.scale(1,t.ratio),this.drawGlow(e,0,0,s*1.38,t.color,o*.34,!1),e.save(),e.rotate(t.rot),e.strokeStyle=G(t.rgb,o*.85),e.lineWidth=2.4,e.beginPath(),e.arc(0,0,s,0,ge),e.stroke(),e.strokeStyle=G([255,255,255],o*.65),e.lineWidth=1.1,e.beginPath(),e.arc(0,0,s*.88,0,ge),e.stroke(),e.strokeStyle=G(t.rgb,o*.72),e.lineWidth=2;for(let c=0;c<12;c++){let d=c/12*ge,p=c%2===0?s*.79:s*.86;e.beginPath(),e.moveTo(Math.cos(d)*p,Math.sin(d)*p),e.lineTo(Math.cos(d)*s*.99,Math.sin(d)*s*.99),e.stroke()}e.restore(),e.save(),e.rotate(-t.rot*1.35);let l=t.sides;e.strokeStyle=G(t.rgb,o*.78),e.lineWidth=1.8;for(let c=0;c<2;c++){e.beginPath();for(let d=0;d<=3;d++){let p=c*(Math.PI/3)+d/3*ge,m=Math.cos(p)*s*.76,h=Math.sin(p)*s*.76;d===0?e.moveTo(m,h):e.lineTo(m,h)}e.stroke()}e.fillStyle=G([255,255,255],o*.85);for(let c=0;c<l;c++){let d=c/l*ge;e.beginPath(),e.arc(Math.cos(d)*s*.76,Math.sin(d)*s*.76,2.4,0,ge),e.fill()}e.restore(),e.restore()}}}drawBack(e){this.drawSunRays(e),this.drawAuroras(e),this.drawShockwaves(e,!1),this.drawPillars(e,!0),this.drawDomes(e,!1),this.drawHelixes(e,!1),this.drawVortexes(e,!1)}drawFront(e){this.drawShockwaves(e,!0),this.drawPillars(e,!1),this.drawDomes(e,!0),this.drawHelixes(e,!0),this.drawVortexes(e,!0),this.drawDashes(e),this.drawCones(e),this.drawBeams(e),this.drawSlashes(e),this.drawArrows(e),this.drawBolts(e),this.drawFireballs(e),this.drawStarBursts(e),this.drawParticles(e),this.drawFloats(e)}drawScreenOverlay(e,t,a){for(let n of this.flashes){let i=ce(1-n.life/n.max,0,1),o=n.alpha*(1-id(i));if(!(o<=.004)){if(e.save(),n.additive&&(e.globalCompositeOperation="lighter"),n.vignette){let s=t*.5,l=a*.5,c=Math.hypot(t,a)*.62,d=e.createRadialGradient(s,l,c*.14,s,l,c);d.addColorStop(0,G(n.rgb,o*.42)),d.addColorStop(.6,G(n.rgb,o*.72)),d.addColorStop(1,G(n.rgb,o)),e.fillStyle=d}else e.fillStyle=G(n.rgb,o);e.fillRect(0,0,t,a),e.restore()}}for(let n of this.speedlines){let i=ce(1-n.life/n.max,0,1),s=(i<.12?i/.12:1)*(1-Ga(i))*ce(n.intensity,.1,1.4);if(s<=.01)continue;let l=t*.5,c=a*.5,d=Math.hypot(l,c)*1.15,p=Math.round(42+n.intensity*26),m=Math.floor(this.time*24);e.save(),e.translate(l,c),e.globalCompositeOperation="lighter";for(let h=0;h<p;h++){let f=Math.sin(h*127.1+n.seed+m*19.7)*43758.5453,g=f-Math.floor(f),u=Math.sin(h*269.5+n.seed*.7+m*7.3)*19191.234,x=u-Math.floor(u),y=h/p*ge+(g-.5)*.14,w=d*(.28+x*.24),E=d,b=(1.6+g*4.8)*(.75+n.intensity*.35);e.save(),e.rotate(y);let I=s*(.18+g*.34);n.chromatic&&h%4===0&&(e.fillStyle=G([103,232,249],I*.65),e.beginPath(),e.moveTo(w,-b*.6),e.lineTo(E,-b*1.85),e.lineTo(E,b*.3),e.closePath(),e.fill(),e.fillStyle=G([244,114,182],I*.5),e.beginPath(),e.moveTo(w,b*.6),e.lineTo(E,-b*.3),e.lineTo(E,b*1.85),e.closePath(),e.fill());let S=e.createLinearGradient(w,0,E,0);S.addColorStop(0,G(n.rgb,0)),S.addColorStop(.28,G(n.rgb,I*.55)),S.addColorStop(1,G([255,255,255],I)),e.fillStyle=S,e.beginPath(),e.moveTo(w,0),e.lineTo(E,-b),e.lineTo(E,b),e.closePath(),e.fill(),e.restore()}e.restore()}}drawShockwaves(e,t){for(let a of this.shockwaves){if(a.delay>0||a.frontOnly!==t)continue;let n=ce(1-a.life/a.max,0,1),i=Mt(n),o=Re(a.rx0,a.rx1,i),s=o*a.ratio,l=1-Ga(n),c=Math.max(.8,a.width*(1-n*.72));if(e.save(),e.translate(a.x,a.y),a.angle!==0&&e.rotate(a.angle),e.globalCompositeOperation="lighter",e.scale(1,a.ratio),a.innerGlow>.01){let d=Math.max(.5,o-c*3.8),p=e.createRadialGradient(0,0,d,0,0,o+c*1.4);p.addColorStop(0,G(a.rgb,0)),p.addColorStop(.68,G(a.rgb,l*a.innerGlow*.42)),p.addColorStop(.92,G([255,255,255],l*a.innerGlow*.55)),p.addColorStop(1,G(a.rgb,0)),e.fillStyle=p,e.beginPath(),e.arc(0,0,o+c*1.4,0,ge),e.fill()}e.strokeStyle=G(a.rgb,l*.9),e.lineWidth=c,e.beginPath(),e.arc(0,0,o,0,ge),e.stroke(),e.strokeStyle=G([255,255,255],l*.75),e.lineWidth=Math.max(.8,c*.36),e.beginPath(),e.arc(0,0,Math.max(1,o-c*.12),0,ge),e.stroke(),e.restore()}}drawSunRays(e){for(let t of this.sunrays){let a=ce(1-t.life/t.max,0,1),n=(a<.1?a/.1:1)*(1-Ga(a));if(!(n<=.01)){e.save(),e.translate(t.cx,t.cy),e.rotate(t.rot),e.globalCompositeOperation="lighter";for(let i=0;i<t.rays;i++){let o=i/t.rays*ge,s=i%2===0?.095:.048,l=n*(i%2===0?.24:.14);e.save(),e.rotate(o);let c=e.createLinearGradient(0,0,t.r,0);c.addColorStop(0,G([255,255,255],l*1.4)),c.addColorStop(.28,G(t.rgb,l)),c.addColorStop(.8,G([251,146,60],l*.28)),c.addColorStop(1,G(t.rgb,0)),e.fillStyle=c,e.beginPath(),e.moveTo(0,0),e.lineTo(t.r,-Math.sin(s)*t.r),e.lineTo(t.r,Math.sin(s)*t.r),e.closePath(),e.fill(),e.restore()}this.drawGlow(e,0,0,Math.min(280,t.r*.28),"#fef08a",n*.52,!0),e.restore()}}}drawAuroras(e){for(let t of this.auroras){if(t.delay>0)continue;let a=ce(1-t.life/t.max,0,1),n=ce(a/.16,0,1)*ce((1-a)/.34,0,1);if(n<=.01)continue;let i=t.cx-t.w*.5,o=t.cy+t.yOffset,s=18;e.save(),e.globalCompositeOperation="lighter",e.beginPath();for(let d=0;d<=s;d++){let p=d/s,m=i+p*t.w,h=Math.sin(p*5.2+this.time*t.speed+t.phase)*24,f=o+h-t.h*.45;d===0?e.moveTo(m,f):e.lineTo(m,f)}for(let d=s;d>=0;d--){let p=d/s,m=i+p*t.w,h=Math.sin(p*5.2+this.time*t.speed+t.phase+.6)*20,f=o+h+t.h*.55;e.lineTo(m,f)}e.closePath();let l=e.createLinearGradient(i,o-t.h*.5,i+t.w,o+t.h*.5);l.addColorStop(0,G(t.rgbA,0)),l.addColorStop(.22,G(t.rgbA,n*.24)),l.addColorStop(.5,G(t.rgbB,n*.32)),l.addColorStop(.78,G(t.rgbA,n*.22)),l.addColorStop(1,G(t.rgbB,0)),e.fillStyle=l,e.fill(),e.beginPath();for(let d=0;d<=s;d++){let p=d/s,m=i+p*t.w,h=Math.sin(p*5.2+this.time*t.speed+t.phase+.6)*20,f=o+h+t.h*.36;d===0?e.moveTo(m,f):e.lineTo(m,f)}let c=e.createLinearGradient(i,0,i+t.w,0);c.addColorStop(0,G(t.rgbA,0)),c.addColorStop(.5,G([255,255,255],n*.36)),c.addColorStop(1,G(t.rgbB,0)),e.strokeStyle=c,e.lineWidth=3.2,e.stroke(),e.restore()}}drawPillars(e,t){for(let a of this.pillars){if(a.delay>0||a.soft!==t)continue;let n=ce(1-a.life/a.max,0,1),i=ce(n/.12,0,1),o=ce((1-n)/.42,0,1),s=i*o;if(s<=.01)continue;let l=a.w*(.45+.55*Mt(i))*(.55+.45*o),c=a.y-a.h*(a.rise?Mt(Math.min(1,n*2.2)):1);if(e.save(),e.globalCompositeOperation="lighter",a.soft){let d=[{wMul:1.5,rgb:a.rgb,alpha:.16},{wMul:.95,rgb:a.rgb,alpha:.28},{wMul:.44,rgb:[255,255,255],alpha:.34}];for(let p of d){let m=l*p.wMul*.5,h=e.createLinearGradient(0,c,0,a.y+8);h.addColorStop(0,G(p.rgb,0)),h.addColorStop(.35,G(p.rgb,s*p.alpha*.62)),h.addColorStop(.84,G(p.rgb,s*p.alpha)),h.addColorStop(1,G(p.rgb,0)),e.fillStyle=h,e.fillRect(a.x-m,c,m*2,a.y+8-c)}}else{let d=e.createLinearGradient(a.x-l*.9,0,a.x+l*.9,0);d.addColorStop(0,G(a.rgb,0)),d.addColorStop(.28,G(a.rgb,s*.34)),d.addColorStop(.5,G([255,255,255],s*.72)),d.addColorStop(.72,G(a.rgb,s*.34)),d.addColorStop(1,G(a.rgb,0)),e.fillStyle=d,e.fillRect(a.x-l*.9,c,l*1.8,a.y+8-c);for(let h=0;h<3;h++){let f=(n*1.8+h*.33)%1,g=Re(a.y,c+a.h*.1,f);e.fillStyle=G([255,255,255],s*(1-f)*.42),e.fillRect(a.x-l*.42,g,l*.84,8)}let p=l*(a.big?.36:.26),m=e.createLinearGradient(0,c,0,a.y+10);m.addColorStop(0,G([255,255,255],0)),m.addColorStop(.18,G([255,255,255],s*.85)),m.addColorStop(.9,G([255,255,255],s*.9)),m.addColorStop(1,G(a.rgb,0)),e.fillStyle=m,e.fillRect(a.x-p*.5,c,p,a.y+10-c)}this.drawGlow(e,a.x,a.y+4,l*1.35,a.color,s*(a.soft?.46:.88),!a.soft),a.soft||this.drawStarFlare(e,a.x,a.y+2,l*1.15,a.color,s*.82,n*.8),e.restore()}}drawDomes(e,t){for(let a of this.domes){let n=ce(1-a.life/a.max,0,1),i=$r(ce(n/.26,0,1)),s=ce((1-n)/.3,0,1)*ce(n/.08,0,1);if(s<=.01)continue;let l=a.h*Math.max(.15,i),c=ce(n*1.7%1,0,1),d=a.y+4*a.zoom-c*l;if(e.save(),e.globalCompositeOperation="lighter",!t){let g=e.createRadialGradient(a.x,a.y-l*.35,a.r*.1,a.x,a.y-l*.35,a.r*1.15);g.addColorStop(0,G([125,211,252],s*.18)),g.addColorStop(.65,G([253,224,71],s*.12)),g.addColorStop(1,G([125,211,252],0)),e.fillStyle=g,e.beginPath(),e.ellipse(a.x,a.y+4*a.zoom,a.r,l,0,Math.PI,ge),e.closePath(),e.fill()}let p=t?0:Math.PI,m=t?Math.PI:ge,h=6;for(let g=0;g<3;g++){let u=g/2,x=a.y+4*a.zoom-u*l*.88,y=a.r*(1-u*.28),w=y*.42,E=g===1;e.strokeStyle=G(E?[254,240,138]:[125,211,252],s*(t?.88:.45)),e.lineWidth=(t?2.4:1.5)*a.zoom,e.beginPath();for(let b=0;b<=h;b++){let I=a.rot+b/h*ge,S=Math.sin(I),j=t?S>=-.08:S<=.08,P=a.x+Math.cos(I)*y,M=x+S*w;b===0?e.moveTo(P,M):j?e.lineTo(P,M):e.moveTo(P,M)}if(e.stroke(),g<2){let b=(g+1)/2,I=a.y+4*a.zoom-b*l*.88,S=a.r*(1-b*.28),j=S*.42;e.strokeStyle=G([125,211,252],s*(t?.56:.24)),e.lineWidth=1.4*a.zoom;for(let P=0;P<h;P++){let M=a.rot+P/h*ge,A=a.rot+(P+.5)/h*ge;Math.sin(M)>=0===t&&(e.beginPath(),e.moveTo(a.x+Math.cos(M)*y,x+Math.sin(M)*w),e.lineTo(a.x+Math.cos(A)*S,I+Math.sin(A)*j),e.stroke())}}}let f=a.r*(1-c*.28);e.strokeStyle=G([254,240,138],s*(1-c)*(t?.92:.45)),e.lineWidth=(t?3.2:1.8)*a.zoom,e.beginPath(),e.ellipse(a.x,d,f,f*.42,0,p,m),e.stroke(),t&&this.drawStarFlare(e,a.x,a.y-l*.86,22*a.zoom,"#fef08a",s*.72,a.rot),e.restore()}}drawHelixes(e,t){for(let a of this.helixes){let n=ce(1-a.life/a.max,0,1),i=ce(n/.14,0,1)*ce((1-n)/.3,0,1);if(i<=.01)continue;let o=28;e.save(),e.globalCompositeOperation="lighter",e.lineCap="round";for(let s=0;s<2;s++){let l=s*Math.PI,c=s===0?a.rgb:[254,240,138];for(let d=0;d<o;d++){let p=d/o,m=(d+1)/o,h=a.phase+l+p*ge*2.1,f=a.phase+l+m*ge*2.1;if(Math.sin((h+f)*.5)>=0!==t)continue;let u=ce(n*1.45,0,1);if(p>u)continue;let x=ce((p+m)*.5/Math.max(.01,u),0,1),y=Math.sin(x*Math.PI);if(y<=.02)continue;let w=a.x+Math.cos(h)*a.r*(1-p*.2),E=a.y+4*a.zoom+Math.sin(h)*a.r*.36-p*a.h,b=a.x+Math.cos(f)*a.r*(1-m*.2),I=a.y+4*a.zoom+Math.sin(f)*a.r*.36-m*a.h;e.strokeStyle=G(c,i*y*(t?.85:.4)),e.lineWidth=Math.max(.8,(t?4.8:3.2)*y*a.zoom),e.beginPath(),e.moveTo(w,E),e.lineTo(b,I),e.stroke(),t&&(e.strokeStyle=G([255,255,255],i*y*.72),e.lineWidth=Math.max(.8,1.8*y*a.zoom),e.stroke())}}e.restore()}}drawVortexes(e,t){for(let a of this.vortexes){if(a.delay>0)continue;let n=ce(1-a.life/a.max,0,1),i=ce(n/.14,0,1)*ce((1-n)/.34,0,1);if(i<=.01)continue;let o=.7+.55*Mt(n);e.save(),e.globalCompositeOperation="lighter",e.lineCap="round";let s=a.ribbons;for(let l=0;l<s;l++){let c=l/Math.max(1,s-1),d=a.y+4*a.zoom-c*a.h*(.75+n*.35),p=Re(a.rBottom,a.rTop,c)*o,m=p*.4,h=a.rot+l*1.45,f=1.9+c*.85,g=14;for(let u=0;u<g;u++){let x=u/g,y=(u+1)/g,w=h+x*f,E=h+y*f;if(Math.sin((w+E)*.5)>=0!==t)continue;let I=Math.sin((x+y)*.5*Math.PI);if(I<=.02)continue;let S=a.x+Math.cos(w)*p,j=d+Math.sin(w)*m,P=a.x+Math.cos(E)*p,M=d+Math.sin(E)*m;e.strokeStyle=G(a.rgb,i*I*(t?.72:.34)),e.lineWidth=Math.max(.8,(t?6.5:4.2)*I*a.zoom),e.beginPath(),e.moveTo(S,j),e.lineTo(P,M),e.stroke(),e.strokeStyle=G([255,255,255],i*I*(t?.78:.35)),e.lineWidth=Math.max(.8,(t?2.2:1.4)*I*a.zoom),e.stroke()}}e.restore()}}drawDashes(e){for(let t of this.dashes){let a=ce(1-t.life/t.max,0,1),n=1-Mt(a);if(n<=.01)continue;let i=t.x2-t.x1,o=t.y2-t.y1,s=Math.hypot(i,o)||1,l=-o/s,c=i/s,d=24*t.zoom*(.4+.6*n);e.save(),e.globalCompositeOperation="lighter";let p=e.createLinearGradient(t.x1,t.y1,t.x2,t.y2);p.addColorStop(0,G(t.rgb,0)),p.addColorStop(.55,G(t.rgb,n*.56)),p.addColorStop(1,G([255,255,255],n*.92)),e.fillStyle=p,e.beginPath(),e.moveTo(t.x1,t.y1),e.lineTo(t.x2+l*d*.5,t.y2+c*d*.5),e.lineTo(t.x2-l*d*.5,t.y2-c*d*.5),e.closePath(),e.fill(),e.strokeStyle=G([255,255,255],n*.85),e.lineWidth=Math.max(1,3.8*t.zoom*n),e.lineCap="round",e.beginPath(),e.moveTo(Re(t.x1,t.x2,.25),Re(t.y1,t.y2,.25)),e.lineTo(t.x2,t.y2),e.stroke();for(let m of t.orbs){let h=Re(t.x1,t.x2,m.t)+l*m.off*(.6+a*.8),f=Re(t.y1,t.y2,m.t)+c*m.off*(.6+a*.8)-a*18*t.zoom,g=.75+.25*Math.sin(this.time*16+m.phase);this.drawGlow(e,h,f,m.r*2.4*n*g,"#fde047",n*.88,!0)}e.restore()}}drawCones(e){for(let t of this.cones){if(t.delay>0)continue;let a=ce(1-t.life/t.max,0,1),n=Mt(a),i=Re(t.r0,t.r1,n),o=1-Ga(a),s=Math.atan2(t.dirY,t.dirX),l=t.spread*.5;e.save(),e.translate(t.x,t.y),e.globalCompositeOperation="lighter",e.lineCap="round",e.strokeStyle=G(t.rgb,o*.88),e.lineWidth=Math.max(1.2,9*(1-a*.65)),e.beginPath(),e.arc(0,0,i,s-l,s+l),e.stroke(),e.strokeStyle=G([255,255,255],o*.9),e.lineWidth=Math.max(.8,3.2*(1-a*.65)),e.beginPath(),e.arc(0,0,i,s-l*.85,s+l*.85),e.stroke(),e.restore()}}drawBeams(e){for(let t of this.beams){let a=ce(1-t.life/t.max,0,1),n=ce(a/.1,0,1),i=ce((1-a)/.45,0,1),o=n*i;if(o<=.01)continue;let s=t.x2-t.x1,l=t.y2-t.y1,c=Math.hypot(s,l)||1,d=-l/c,p=s/c,m=.86+.14*Math.sin(t.phase*2.2),h=t.width*(.4+.6*i)*m;e.save(),e.globalCompositeOperation="lighter",e.lineCap="round",e.strokeStyle=G([251,146,60],o*.36),e.lineWidth=h*2.4,e.beginPath(),e.moveTo(t.x1,t.y1),e.lineTo(t.x2,t.y2),e.stroke(),e.strokeStyle=G(t.rgb,o*.82),e.lineWidth=h,e.stroke(),e.strokeStyle=G([255,255,255],o*.96),e.lineWidth=Math.max(1.5,h*.38),e.stroke();let f=24;for(let g=0;g<2;g++){e.beginPath();for(let u=0;u<=f;u++){let x=u/f,y=Math.sin(x*Math.PI),w=Math.sin(x*14-t.phase+g*Math.PI)*h*.95*(.35+.65*y),E=Re(t.x1,t.x2,x)+d*w,b=Re(t.y1,t.y2,x)+p*w;u===0?e.moveTo(E,b):e.lineTo(E,b)}e.strokeStyle=G(g===0?[254,240,138]:[255,255,255],o*.72),e.lineWidth=Math.max(1,2.4*t.zoom*i),e.stroke()}this.drawStarFlare(e,t.x1,t.y1,34*t.zoom*(.6+.4*i),"#fef08a",o*.92,t.phase*.14),this.drawGlow(e,t.x2,t.y2,56*t.zoom*m,"#fde047",o*.88,!0),this.drawStarFlare(e,t.x2,t.y2,62*t.zoom*m,"#fef08a",o,-t.phase*.18),e.restore()}}drawSlashes(e){for(let t of this.slashes){if(t.delay>0)continue;let a=ce(1-t.life/t.max,0,1),n=1-Mt(a);if(n<=.01)continue;let i=(o,s,l,c)=>{let p=t.claw?-bi:t.angle,m=p-t.sweep*.5,h=p+t.sweep*(.28+.22*sd(Math.min(1,a*2.2))),f=[],g=[],u=t.claw?o*t.curve*.78:0;for(let x=0;x<=16;x++){let y=x/16,w=Re(m,h,y),E=Math.pow(Math.sin(y*Math.PI),t.claw?.55:.72),b=s*E*(1-a*.45),I=o,S=o*t.curve,j=Math.cos(w)*I,P=Math.sin(w)*S+u,M=Math.cos(w),A=Math.sin(w)*(1/Math.max(.2,t.curve)),B=Math.hypot(M,A)||1;f.push({x:j+M/B*b*.65,y:P+A/B*b*.65}),g.push({x:j-M/B*b*.35,y:P-A/B*b*.35})}e.beginPath();for(let x=0;x<f.length;x++)x===0?e.moveTo(f[x].x,f[x].y):e.lineTo(f[x].x,f[x].y);for(let x=g.length-1;x>=0;x--)e.lineTo(g[x].x,g[x].y);e.closePath(),e.fillStyle=G(l,c),e.fill()};if(e.save(),e.translate(t.x,t.y),t.claw&&e.rotate(t.angle),e.globalCompositeOperation="lighter",i(t.r,t.width*1.15,t.rgb,n*.85),i(t.r*1.02,t.width*.42,[255,255,255],n*.96),t.double&&i(t.r*.78,t.width*.64,yi(t.rgb,[255,255,255],.4),n*.66),t.claw){let o=-bi+t.sweep*.42;this.drawGlow(e,Math.cos(o)*t.r,Math.sin(o)*t.r*t.curve+t.r*t.curve*.78,t.width*2.1,"#fb923c",n*.56,!0)}e.restore()}}drawArrows(e){let t=(a,n)=>{let i=(a.x1+a.x2)*.5,o=(a.y1+a.y2)*.5-a.arc,s=1-n;return{x:s*s*a.x1+2*s*n*i+n*n*a.x2,y:s*s*a.y1+2*s*n*o+n*n*a.y2}};for(let a of this.arrows){if(a.delay>0)continue;let n=ce(1-a.life/a.max,0,1),i=t(a,n),o=t(a,Math.max(0,n-.04)),s=Math.atan2(i.y-o.y,i.x-o.x),l=a.zoom;e.save(),e.globalCompositeOperation="lighter",e.lineCap="round";let c=Math.max(0,n-(a.rain?.48:.34)),d=10;for(let g=0;g<d;g++){let u=g/d,x=(g+1)/d,y=t(a,Re(c,n,u)),w=t(a,Re(c,n,x)),E=x*(a.heavy?.85:.68);e.strokeStyle=G(a.rgb,E),e.lineWidth=Math.max(.8,(a.heavy?7.5:4.2)*x*l),e.beginPath(),e.moveTo(y.x,y.y),e.lineTo(w.x,w.y),e.stroke(),e.strokeStyle=G([255,255,255],E*.8),e.lineWidth=Math.max(.6,(a.heavy?2.6:1.5)*x*l),e.stroke()}e.translate(i.x,i.y),e.rotate(s),e.globalCompositeOperation="source-over";let p=(a.heavy?32:24)*l,m=(a.heavy?2.8:1.9)*l;e.strokeStyle="#1c1512",e.lineWidth=m+1.4,e.beginPath(),e.moveTo(-p*.62,0),e.lineTo(p*.38,0),e.stroke(),e.strokeStyle=a.heavy?"#fde68a":"#d6b286",e.lineWidth=m,e.beginPath(),e.moveTo(-p*.62,0),e.lineTo(p*.38,0),e.stroke();let h=8.5*l,f=(a.heavy?5.6:4.2)*l;e.fillStyle=a.heavy?"#fef08a":"#f8f4ea",e.beginPath(),e.moveTo(-p*.64,0),e.lineTo(-p*.64-h*.4,-f),e.lineTo(-p*.64+h*.6,-f*.25),e.lineTo(-p*.64+h*.45,0),e.closePath(),e.fill(),e.beginPath(),e.moveTo(-p*.64,0),e.lineTo(-p*.64-h*.4,f),e.lineTo(-p*.64+h*.6,f*.25),e.lineTo(-p*.64+h*.45,0),e.closePath(),e.fill(),e.fillStyle="#f8fafc",e.beginPath(),e.moveTo(p*.56,0),e.lineTo(p*.22,-4.4*l),e.lineTo(p*.28,0),e.lineTo(p*.22,4.4*l),e.closePath(),e.fill(),e.globalCompositeOperation="lighter",this.drawGlow(e,p*.46,0,(a.heavy?18:11)*l,a.color,.9,!0),e.restore()}}drawBolts(e){for(let t of this.bolts){if(t.delay>0)continue;let a=ce(1-t.life/t.max,0,1),n=a<.16?1:a<.28?.42:a<.42?.92:Math.pow(1-(a-.42)/.58,1.5);if(n<=.02)continue;e.save(),e.globalCompositeOperation="lighter",e.lineCap="round",e.lineJoin="round";let i=[{scale:18*t.zoom,rgb:[99,102,241],alpha:.34*n},{scale:8.5*t.zoom,rgb:t.rgb,alpha:.72*n},{scale:3.1*t.zoom,rgb:[255,255,255],alpha:.98*n}];for(let o of i)for(let s of t.branches)if(!(s.pts.length<2)){e.strokeStyle=G(o.rgb,o.alpha*s.alpha),e.lineWidth=Math.max(.8,o.scale*s.width),e.beginPath();for(let l=0;l<s.pts.length;l++){let c=s.pts[l];l===0?e.moveTo(c.x,c.y):e.lineTo(c.x,c.y)}e.stroke()}this.drawGlow(e,t.x,t.y,76*t.zoom*(.7+.3*n),"#93c5fd",n*.92,!0),this.drawStarFlare(e,t.x,t.y-2*t.zoom,68*t.zoom*n,"#c7d2fe",n,a*.5),e.restore()}}drawFireballs(e){for(let t of this.fireballs){if(t.delay>0)continue;let a=ce(1-t.life/t.max,0,1),n=Re(t.r0,t.r1,Mt(a)),i=1-Ga(a);if(i<=.01)continue;let o=t.y+t.driftY*a;e.save(),e.globalCompositeOperation="lighter",this.drawGlow(e,t.x,o,n,t.color,i*.92,t.hotCore),t.hotCore&&a<.45&&this.drawGlow(e,t.x,o,n*.52,"#ffffff",(1-a/.45)*.78,!0),e.restore()}}drawStarBursts(e){for(let t of this.starbursts){if(t.delay>0)continue;let a=ce(1-t.life/t.max,0,1),n=Re(t.r0,t.r1,Mt(a)),i=n*(t.jagged?.36:.24),o=1-Mt(a);if(o<=.01)continue;e.save(),e.translate(t.x,t.y),e.rotate(t.rot+t.spin*a),e.globalCompositeOperation="lighter",this.drawGlow(e,0,0,n*.92,t.color,o*.65,!0);let s=t.points*2;e.beginPath();for(let l=0;l<s;l++){let c=l/s*ge,d=t.jagged&&l%2===0?.8+.32*Math.sin(l*4.3+t.rot):1,p=(l%2===0?n:i)*d,m=Math.cos(c)*p,h=Math.sin(c)*p;l===0?e.moveTo(m,h):e.lineTo(m,h)}e.closePath(),e.fillStyle=G(t.rgb,o*.86),e.fill(),e.strokeStyle=G([255,255,255],o*.95),e.lineWidth=2,e.stroke(),e.restore()}}drawParticles(e){for(let t=0;t<this.particles.length;t++){let a=this.particles[t];!a.active||a.delay>0||a.additive||this.drawSingleParticle(e,a)}e.save(),e.globalCompositeOperation="lighter";for(let t=0;t<this.particles.length;t++){let a=this.particles[t];!a.active||a.delay>0||!a.additive||this.drawSingleParticle(e,a)}e.restore()}drawSingleParticle(e,t){let a=ce(1-t.life/t.max,0,1),n=t.kind==="smoke"?ce(a/.16,0,1)*(1-Ga(a)):1-Ga(a);if(n<=.01)return;let i=t.size*Re(1,t.scaleEnd,a);switch(t.kind){case"spark":{let o=Math.hypot(t.vx,t.vy),s=ce(o*.048,i*1.4,i*5.8);this.drawGlow(e,t.x,t.y,i*t.glowScale,t.color,n*.64,!0),e.save(),e.translate(t.x,t.y),e.rotate(t.rot),e.strokeStyle=G(t.rgb,n*.92),e.lineWidth=Math.max(1,i*.7),e.lineCap="round",e.beginPath(),e.moveTo(-s*.75,0),e.lineTo(s*.45,0),e.stroke(),e.strokeStyle=G([255,255,255],n),e.lineWidth=Math.max(.7,i*.32),e.stroke(),e.restore();break}case"ember":{let o=.72+.28*Math.sin(this.time*22+t.phase);this.drawGlow(e,t.x,t.y,i*t.glowScale,t.color,n*o*.88,!0);break}case"smoke":{let o=t.rgb[0]>140?"dust":t.rgb[0]>70?"warm":"dark",s=this.sprites.getSmokeSprite(o);e.save(),e.translate(t.x,t.y),e.rotate(t.rot),e.globalAlpha=n*(o==="dust"?.56:.68),e.drawImage(s,-i,-i,i*2,i*2),e.restore();break}case"feather":{let o=Math.cos(t.rot*1.5+t.phase),s=.28+Math.abs(o)*.72;e.save(),e.translate(t.x,t.y),e.rotate(t.rot),e.scale(1,s),e.globalAlpha=n*.94,e.fillStyle=t.color,e.beginPath(),e.moveTo(-i*1.25,0),e.quadraticCurveTo(-i*.2,-i*.62,i*1.15,-i*.14),e.quadraticCurveTo(i*.35,i*.52,-i*1.25,0),e.closePath(),e.fill(),e.strokeStyle="rgba(255,255,255,0.68)",e.lineWidth=Math.max(.6,i*.12),e.beginPath(),e.moveTo(-i*1.35,.05*i),e.lineTo(i*.98,-i*.08),e.stroke(),e.restore();break}case"petal":{let o=.32+Math.abs(Math.sin(t.rot*1.4+t.phase))*.68;this.drawGlow(e,t.x,t.y,i*1.9,t.color,n*.35,!1),e.save(),e.translate(t.x,t.y),e.rotate(t.rot),e.scale(1,o),e.fillStyle=G(t.rgb,n*.85),e.beginPath(),e.moveTo(-i*.8,0),e.quadraticCurveTo(0,-i*.92,i*.9,0),e.quadraticCurveTo(0,i*.72,-i*.8,0),e.closePath(),e.fill(),e.restore();break}case"ring_spark":{this.drawGlow(e,t.x,t.y,i*2.5,t.color,n*.7,!0),e.save(),e.translate(t.x,t.y),e.rotate(t.rot),e.fillStyle=G([255,255,255],n*.94),e.beginPath(),e.moveTo(0,-i*1.2),e.lineTo(i*.62,0),e.lineTo(0,i*1.2),e.lineTo(-i*.62,0),e.closePath(),e.fill(),e.restore();break}case"wood_splinter":{e.save(),e.translate(t.x,t.y),e.rotate(t.rot),e.globalAlpha=n,e.fillStyle=t.color,e.strokeStyle="#3b2412",e.lineWidth=1,e.beginPath(),e.moveTo(-i*1.1,-i*.28),e.lineTo(i*1.05,-i*.12),e.lineTo(i*.72,i*.3),e.lineTo(-i*.95,i*.24),e.closePath(),e.fill(),e.stroke(),e.restore();break}case"lightning_mote":{let o=.55+.45*Math.sin(this.time*40+t.phase);this.drawGlow(e,t.x,t.y,i*2.6,t.color,n*o*.85,!0),e.save(),e.translate(t.x,t.y),e.rotate(t.rot+Math.floor(this.time*24)*.8),e.strokeStyle=G([255,255,255],n*o),e.lineWidth=Math.max(1,i*.34),e.beginPath(),e.moveTo(-i*1.3,-i*.3),e.lineTo(-i*.2,i*.4),e.lineTo(i*.35,-i*.35),e.lineTo(i*1.25,i*.25),e.stroke(),e.restore();break}case"cross_plus":{this.drawGlow(e,t.x,t.y,i*2.5,t.color,n*.65,!0),e.save(),e.translate(t.x,t.y);let o=i*.92,s=Math.max(1.2,i*.34);e.fillStyle=G(t.rgb,n*.92),e.fillRect(-s*.5,-o,s,o*2),e.fillRect(-o,-s*.5,o*2,s),e.fillStyle=G([255,255,255],n*.92),e.fillRect(-s*.26,-o*.8,s*.52,o*1.6),e.fillRect(-o*.8,-s*.26,o*1.6,s*.52),e.restore();break}}}drawFloats(e){if(this.floats.length!==0){e.save(),e.textAlign="center",e.textBaseline="middle";for(let t of this.floats){let a=ce(1-t.life/t.max,0,1),n=a<.16?Re(.35,1.24,$r(a/.16)):a<.28?Re(1.24,1,(a-.16)/.12):1,i=a>.68?1-(a-.68)/.32:1;if(!(i<=.01)){if(e.save(),e.translate(t.x,t.y),e.scale(n,n),e.globalAlpha=i,t.glow){e.save(),e.globalCompositeOperation="lighter";let o=Math.max(46,t.text.length*t.size*.52);this.drawGlow(e,0,0,o,t.color,.42*i,!1),e.restore()}if(e.font=`900 ${Math.round(t.size)}px Inter, system-ui, sans-serif`,e.lineJoin="round",e.miterLimit=2,e.fillStyle="rgba(8, 6, 14, 0.72)",e.fillText(t.text,0,2.5),e.strokeStyle="#0c0a14",e.lineWidth=Math.max(4.5,t.size*.24),e.strokeText(t.text,0,0),e.fillStyle=t.color,e.fillText(t.text,0,0),t.sub){e.font="800 10.5px Inter, system-ui, sans-serif";let o=7,s=16,c=e.measureText(t.sub).width+o*2,d=t.size*.58;od(e,-c*.5,d-s*.5,c,s,5),e.fillStyle="rgba(12, 10, 20, 0.88)",e.fill(),e.strokeStyle=G(t.rgb,.82),e.lineWidth=1.25,e.stroke(),e.fillStyle="#fef9c3",e.fillText(t.sub,0,d+.5)}e.restore()}}e.restore()}}};function ws(r,e,t,a){let n=r*e.dzV,i=e.elevOffsets?.[r]??0,o=t!==void 0&&a!==void 0?e.tileHeightOffsets?.[`${Math.round(t)},${Math.round(a)}`]??0:0;return n+i+o}function Et(r,e,t,a){let i=(r.fitMode??"cover")==="contain"?Math.min(a,t/r.imageAspect):Math.max(t/r.imageAspect,a),o=r.floorScale??1,s=i*r.imageAspect*o*e.zoom,l=i*o*e.zoom,c=(r.floorOffsetX??0)*t,d=(r.floorOffsetY??0)*a;return{x:(t-s)/2+c+e.panX,y:(a-l)/2+d+e.panY,w:s,h:l}}function yt(r,e,t,a,n,i=!0,o){let s=a.originU+r*a.vxU+e*a.vyU,l=o!==void 0?t*a.dzV+o:i?ws(t,a,r,e):ws(t,a),c=a.originV+r*a.vxV+e*a.vyV+l,d=a.vxU*n.w,p=a.vxV*n.h,m=a.vyU*n.w,h=a.vyV*n.h,f=Math.abs(d-m),g=Math.abs(p+h),u=Math.abs(a.dzV*n.h);return{sx:n.x+s*n.w,sy:n.y+c*n.h,tw:f,th:g,eh:u}}function ma(r,e,t,a,n,i){let o=i!==void 0?t*a.dzV+i:ws(t,a,r,e),s=(l,c)=>{let d=a.originU+l*a.vxU+c*a.vyU,p=a.originV+l*a.vxV+c*a.vyV+o;return{x:n.x+d*n.w,y:n.y+p*n.h}};return[s(r-.5,e-.5),s(r+.5,e-.5),s(r+.5,e+.5),s(r-.5,e+.5)]}function Dr(r,e,t){let a=0,n=0;for(let i=0;i<4;i++){let o=t[i],s=t[(i+1)%4],l=(s.x-o.x)*(e-o.y)-(s.y-o.y)*(r-o.x);l>=0&&a++,l<=0&&n++}return a===4||n===4}function xi(r,e,t,a,n,i){for(let o=(t-1)*2;o>=0;o--)for(let s=t-1;s>=0;s--){let l=o-s;if(l<0||l>=t)continue;let c=i(s,l);if(c<0)continue;let d=ma(s,l,c,a,n);if(Dr(r,e,d))return{x:s,y:l}}return null}function qr(r,e,t,a,n,i){let o=new Map;for(let s of i){let l=s.x+s.y,c=o.get(l);c||(c=[],o.set(l,c)),c.push(s)}for(let s=(t-1)*2;s>=0;s--){let l=o.get(s);if(l){l.sort((c,d)=>d.score-c.score);for(let c of l){let d=ma(c.x,c.y,c.elev,a,n,c.offsetZ);if(Dr(r,e,d))return c.layerId?{x:c.x,y:c.y,layerId:c.layerId}:{x:c.x,y:c.y}}}}return null}function Ts(r,e,t,a){let n=t-1;switch(a){case 0:return{x:r,y:e};case 1:return{x:n-e,y:r};case 2:return{x:n-r,y:n-e};case 3:return{x:e,y:n-r}}}function rd(r,e,t,a){let n=t-1;switch(a){case 0:return{x:r,y:e};case 1:return{x:e,y:n-r};case 2:return{x:n-r,y:n-e};case 3:return{x:n-e,y:r}}}function _r(r,e){let t=["N","E","S","W"],a=(t.indexOf(r)+e)%4,n=t[a];return n==="E"||n==="N"}function Ge(r,e,t,a,n,i,o){let s=Ts(r,e,a,n.rotation),l=n.tileW*n.zoom,c=n.tileH*n.zoom,d=n.elevH*n.zoom,p=i/2+n.panX,m=o/2+n.panY-a*c*.36;return{sx:p+(s.x-s.y)*(l/2),sy:m+(s.x+s.y)*(c/2)-t*d,tw:l,th:c,eh:d}}function Rn(r,e,t,a,n,i,o){for(let s=(t-1)*2;s>=0;s--)for(let l=0;l<t;l++){let c=s-l;if(c<0||c>=t)continue;let d=rd(l,c,t,a.rotation),p=o(d.x,d.y);if(p<0)continue;let m=Ge(d.x,d.y,p,t,a,n,i);if(Math.abs(r-m.sx)/(m.tw/2)+Math.abs(e-m.sy)/(m.th/2)<=1.02)return d}return null}function Or(r,e){let t=["N","E","S","W"];switch(t[(t.indexOf(r)+e)%4]){case"E":return{dx:.72,dy:.36};case"S":return{dx:-.72,dy:.36};case"W":return{dx:-.72,dy:-.36};case"N":return{dx:.72,dy:-.36}}}var Nr={morning:{skyOverlay:"rgba(255, 240, 206, 0.04)",rayStart:"rgba(255, 238, 186, 0.16)",rayMid:"rgba(255, 232, 168, 0.05)",leftTint:["rgba(255, 240, 200, 0.16)","rgba(62, 52, 42, 0.24)"],rightTint:["rgba(44, 54, 78, 0.34)","rgba(28, 34, 52, 0.56)"],warmTop:"rgba(255, 244, 208, 0.04)",mistTint:"rgba(248, 246, 238, 0.36)",vigColor:"rgba(18, 24, 38, 0.30)",dustColor:"#fff0be"},breezy:{skyOverlay:"rgba(84, 128, 178, 0.22)",rayStart:"rgba(216, 238, 255, 0.13)",rayMid:"rgba(180, 214, 245, 0.04)",leftTint:["rgba(214, 236, 255, 0.12)","rgba(42, 58, 82, 0.28)"],rightTint:["rgba(28, 46, 74, 0.42)","rgba(18, 28, 48, 0.62)"],warmTop:"rgba(206, 230, 250, 0.03)",mistTint:"rgba(224, 238, 248, 0.38)",vigColor:"rgba(14, 24, 42, 0.38)",dustColor:"#dceeff"},sunset:{skyOverlay:"rgba(226, 114, 78, 0.24)",rayStart:"rgba(255, 196, 116, 0.24)",rayMid:"rgba(246, 134, 96, 0.08)",leftTint:["rgba(255, 198, 132, 0.22)","rgba(88, 46, 56, 0.28)"],rightTint:["rgba(68, 42, 76, 0.42)","rgba(34, 22, 48, 0.64)"],warmTop:"rgba(255, 192, 132, 0.06)",mistTint:"rgba(255, 220, 196, 0.34)",vigColor:"rgba(30, 16, 36, 0.42)",dustColor:"#ffd99e"}},Pn=class Pn{constructor(e,t){T(this,"canvas");T(this,"ctx");T(this,"bank");T(this,"dpr",1);T(this,"width",1280);T(this,"height",720);T(this,"gridSize",14);T(this,"cam",{zoom:1,panX:0,panY:18,rotation:0,tileW:64,tileH:32,elevH:18});T(this,"visuals",new Map);T(this,"vfx",new vi);T(this,"animator",new fi);T(this,"atmosphere",new hi);T(this,"ambientSparkAcc",0);T(this,"lastCasterId",null);T(this,"lastCasterSkillId",null);T(this,"camFxZoom",0);T(this,"camFxX",0);T(this,"camFxY",0);T(this,"speedScale",1);T(this,"shakeT",0);T(this,"shakeMag",0);T(this,"hitstopT",0);T(this,"cachedStageRef",null);T(this,"cachedElevMapRef",null);T(this,"cachedStageTiles",[]);T(this,"cachedStageBuckets",new Map);T(this,"cachedReachSig","");T(this,"cachedReachNodes",[]);T(this,"cachedMoveSet",new Set);T(this,"cachedSkillTilesSig","");T(this,"cachedAtkSet",new Set);T(this,"lastHoverPreviewKey","");T(this,"cachedHoverPreview",null);T(this,"cachedPreviewAffectedKeys",new Set);this.canvas=e;let a=e.getContext("2d");if(!a)throw new Error("Canvas 2D unavailable");this.ctx=a,this.bank=t,this.resize()}setSpeedScale(e){this.speedScale=Math.max(.5,Math.min(3,e))}triggerCameraPulse(e,t,a){this.camFxZoom=Math.max(this.camFxZoom,a);let n=Math.min(48,this.camFxZoom*this.width*.4),i=Math.min(34,this.camFxZoom*this.height*.36),o=e-this.width/2,s=t-this.height/2;this.camFxX=Math.max(-n,Math.min(n,-o*.14)),this.camFxY=Math.max(-i,Math.min(i,-s*.12))}playUltimateVFX(e,t,a){let n=e.state.units.find(s=>s.id===t),i=n?this.projectRef(e,{x:n.x,y:n.y,layerId:n.layerId}):{sx:this.width/2,sy:this.height/2,tw:64,th:32,eh:18},o=a==="tempestade_plumas"||a==="furia_fauna"?"feathers":a==="halito_sol"?"sunbreath":"aurora";this.vfx.playUltimateEffect(o,i.sx,i.sy,this.width,this.height,this.cam.zoom),this.triggerCameraPulse(i.sx,i.sy,.055),this.shake(11,.42),this.hitstopT=Math.max(this.hitstopT,.07),n&&this.animator.triggerCast(n.id,a==="furia_fauna"||a==="tempestade_plumas"?"#6ee7b7":a==="cem_sois"?"#fb923c":"#fde047")}resize(){this.dpr=Math.min(2,window.devicePixelRatio||1),this.width=window.innerWidth,this.height=window.innerHeight,this.canvas.width=Math.floor(this.width*this.dpr),this.canvas.height=Math.floor(this.height*this.dpr),this.ctx.setTransform(this.dpr,0,0,this.dpr,0,0),this.atmosphere.resize(this.width,this.height),this.recomputeTileSize()}recomputeTileSize(){let e=this.width/(this.gridSize*1.12),t=this.height*.92/(this.gridSize*.62);this.cam.tileW=Math.max(38,Math.min(82,Math.floor(Math.min(e,t)))),this.cam.tileH=Math.floor(this.cam.tileW/2),this.cam.elevH=Math.floor(this.cam.tileH*.56)}getDefaultPanX(e){if(!e)return 0;let t=this.width/Math.max(1,this.height);return t<1.52?-Math.round((1.52-t)*this.width*.24):0}getDefaultPanY(e){return e?0:-Math.round(this.height*.04)}resetVisuals(e){this.gridSize=e.state.gridSize,this.recomputeTileSize(),this.visuals.clear(),this.animator.clear(),this.vfx.clear(),this.camFxZoom=0,this.camFxX=0,this.camFxY=0,this.shakeT=0,this.hitstopT=0,this.lastCasterId=null,this.lastCasterSkillId=null,this.invalidateCaches();let t=!!e.state.stage.paintedBackdrop;this.cam.panX=this.getDefaultPanX(t),this.cam.panY=this.getDefaultPanY(t),this.cam.zoom=1,this.cam.rotation=0,e.state.units.forEach((a,n)=>{this.ensureVisual(e,a,n*.85)})}ensureVisual(e,t,a=0){let n=Ze(e.state,t),i=Math.max(0,n?.elev??e.getElev(t.x,t.y)),o=n?.offsetZ??0;this.animator.ensure(t.id,t.x,t.y,i,o,a||void 0);let s=this.visuals.get(t.id);return s||(s={x:t.x,y:t.y,z:i,offZ:o,pathQueue:[],hopT:0,lungeX:0,lungeY:0,flash:0,bobSeed:a||Math.random()*Math.PI*2,fallT:0},this.visuals.set(t.id,s)),s}invalidateCaches(){this.cachedStageRef=null,this.cachedElevMapRef=null,this.cachedStageTiles=[],this.cachedStageBuckets.clear(),this.cachedReachSig="",this.cachedReachNodes=[],this.cachedMoveSet=new Set,this.cachedSkillTilesSig="",this.cachedAtkSet=new Set,this.lastHoverPreviewKey="",this.cachedHoverPreview=null,this.cachedPreviewAffectedKeys=new Set}getStageTilesCached(e){let{stage:t,elevMap:a}=e.state;if(this.cachedStageRef!==t||this.cachedElevMapRef!==a){this.cachedStageRef=t,this.cachedElevMapRef=a;let n=Pa(t,a);this.cachedStageTiles=n;let i=new Map;for(let o of n){let s=o.x+o.y,l=i.get(s);l||(l=[],i.set(s,l)),l.push(o)}for(let o of i.values())o.sort((s,l)=>s.score-l.score);this.cachedStageBuckets=i,this.cachedReachSig="",this.cachedSkillTilesSig="",this.lastHoverPreviewKey=""}return{tiles:this.cachedStageTiles,buckets:this.cachedStageBuckets}}buildBattleStateSig(e,t){let a=e.state,n=0;for(let o in a.props)n++;let i="";for(let o of a.units)!o.alive||o.falling?i+=";0":i+=`;${o.id}:${o.x},${o.y},${o.layerId??""},${o.facing},${o.hp},${o.statuses.shield},${o.statuses.vulnerable},${o.druidForm??""}`;return`${a.stage.id}|${a.turnNumber}|${a.ended?1:0}|${a.fury}|${t.id}:${t.x},${t.y},${t.layerId??""}:${t.pa}:${t.pm}:${t.jump}:${t.flying?1:0}:${t.facing}:${t.druidForm??""}|${n}|${i}`}pickTile(e,t,a){let n=e.state.stage.paintedBackdrop;if(n){let i=Et(n,this.cam,this.width,this.height);if(Pt(e.state.stage)){let o=this.getStageTilesCached(e).tiles;return qr(t,a,e.state.gridSize,n,i,o)}return xi(t,a,e.state.gridSize,n,i,(o,s)=>e.getElev(o,s))}return Rn(t,a,e.state.gridSize,this.cam,this.width,this.height,(i,o)=>e.getElev(i,o))}project(e,t,a,n,i){let o=e.state.stage.paintedBackdrop;if(o){let s=Et(o,this.cam,this.width,this.height);return yt(t,a,n,o,s,i===void 0,i)}return Ge(t,a,n,e.state.gridSize,this.cam,this.width,this.height)}projectRef(e,t,a=0){let n=We(e.state,t.x,t.y,t.layerId),i=n?n.elev:Math.max(0,a),o=e.state.stage.paintedBackdrop?n?.offsetZ??0:void 0;return this.project(e,t.x,t.y,i,o)}shake(e=6,t=.2){this.shakeMag=Math.max(this.shakeMag,e),this.shakeT=Math.max(this.shakeT,t)}pushFloat(e,t,a,n,i,o,s){this.vfx.pushFloat(e,t,a,n,i,o,s)}handleEvents(e,t,a){let n=this.cam.zoom;for(let i of t)switch(i.type){case"ultimate":{this.playUltimateVFX(e,i.casterId,i.skillId);break}case"move":{let o=e.state.units.find(m=>m.id===i.unitId);if(!o)break;this.ensureVisual(e,o);let s=this.lastCasterId===o.id&&(this.lastCasterSkillId==="salto_acrobatico"||this.lastCasterSkillId==="investida_solar"||this.lastCasterSkillId==="passo_relampago"||this.lastCasterSkillId==="bote_lobo");this.animator.queueMove(o.id,i.path,s);let l=i.path[0],c=i.path[i.path.length-1],d=this.projectRef(e,l),p=this.projectRef(e,c);this.lastCasterId===o.id&&(this.lastCasterSkillId==="investida_solar"||this.lastCasterSkillId==="bote_lobo")?this.vfx.playSolarDash(d.sx,d.sy-d.tw*.28,p.sx,p.sy-p.tw*.28,n):this.lastCasterId===o.id&&(this.lastCasterSkillId==="salto_acrobatico"||this.lastCasterSkillId==="passo_relampago")?this.vfx.playWindVortex(d.sx,d.sy,n,.58):this.spawnSparks(p.sx,p.sy,"#f6e7be",5,45);break}case"undo":{let o=e.state.units.find(p=>p.id===i.unitId);if(!o)break;let s=this.ensureVisual(e,o),l=We(e.state,i.to.x,i.to.y,i.to.layerId),c=Math.max(0,l?.elev??e.getElev(i.to.x,i.to.y)),d=l?.offsetZ??0;s.x=i.to.x,s.y=i.to.y,s.z=c,s.offZ=d,s.pathQueue=[],this.animator.snap(o.id,i.to.x,i.to.y,c,d),this.vfx.playWindVortex(this.projectRef(e,i.to).sx,this.projectRef(e,i.to).sy,n,.48);break}case"attack":{let o=e.state.units.find(u=>u.id===i.casterId);if(!o)break;this.lastCasterId=i.casterId,this.lastCasterSkillId=i.skillId,this.ensureVisual(e,o);let s=this.projectRef(e,{x:o.x,y:o.y,layerId:o.layerId}),l=this.projectRef(e,i.targetCoord),c=l.sx-s.sx,d=l.sy-s.sy,p=Math.hypot(c,d)||1,m=c/p,h=d/p,f=e.getSkillDef(i.skillId),g=!!(f&&(f.isUltimate||f.id==="impacto"||f.id==="rajada_real"||f.id==="julgamento_juno"));if(f?.kind==="heal"||f?.kind==="buff"?this.animator.triggerCast(o.id,f.color):this.animator.triggerAttack(o.id,m,h,g),!f){this.vfx.playSlash(l.sx,l.sy-l.tw*.36,i.color,n,!1);break}switch(f.id){case"estocada":this.vfx.playSlash(l.sx,l.sy-l.tw*.38,"#e0f2fe",n,!1);break;case"impacto":this.vfx.playShieldSlam(l.sx,l.sy-l.tw*.25,m,h,n),this.triggerCameraPulse(l.sx,l.sy,.025);break;case"investida_solar":this.vfx.playSolarDash(s.sx,s.sy-s.tw*.28,l.sx,l.sy-l.tw*.28,n),this.vfx.playLightPillar(l.sx,l.sy,"#fde047",n,!1);break;case"bastiao":this.vfx.playBastion(s.sx,s.sy,n);break;case"flecha_alta":case"tiro_repulsor":this.vfx.playArrow(s.sx,s.sy-s.tw*.42,l.sx,l.sy-l.tw*.34,f.arcShot?88*n:18*n,f.color,n,f.id==="tiro_repulsor");break;case"chuva_flechas":{let u=[{x:0,y:0},{x:l.tw*.5,y:-l.th*.5},{x:-l.tw*.5,y:l.th*.5},{x:l.tw*.5,y:l.th*.5},{x:-l.tw*.5,y:-l.th*.5}];this.vfx.playArrowRain(l.sx,l.sy,u,f.color,n);break}case"salto_acrobatico":this.vfx.playWindVortex(s.sx,s.sy,n,.55);break;case"onda_solar":this.vfx.playSolarBeam(s.sx,s.sy-s.tw*.52,l.sx,l.sy-l.tw*.34,n);break;case"julgamento_juno":this.vfx.playLightPillar(l.sx,l.sy,"#fef08a",n,!0),this.vfx.addGroundRune(l.sx,l.sy,l.tw*.92,"#fde047",1.1),this.triggerCameraPulse(l.sx,l.sy,.03);break;case"luz_curativa":this.vfx.playHealSpiral(l.sx,l.sy,n);break;case"bencao_celeste":this.vfx.playBastion(l.sx,l.sy,n),this.vfx.addGroundRune(l.sx,l.sy,l.tw*.58,"#bae6fd",.9);break;case"garras":this.vfx.playClawSlash(l.sx,l.sy-l.tw*.34,n);break;case"rajada_vento":this.vfx.playWindVortex(l.sx,l.sy,n,.95);break;case"rajada_real":this.vfx.playWindVortex(l.sx,l.sy,n,1.45),this.triggerCameraPulse(l.sx,l.sy,.032);break;case"raio_borrasca":this.vfx.playLightningBolt(l.sx,l.sy,n),this.shake(8,.25);break;case"tempestade_plumas":{let u=[{x:0,y:0},{x:l.tw*.52,y:-l.th*.52},{x:-l.tw*.52,y:l.th*.52},{x:l.tw*.52,y:l.th*.52},{x:-l.tw*.52,y:-l.th*.52}];this.vfx.playArrowRain(l.sx,l.sy,u,"#fde68a",n*1.15),this.vfx.playWindVortex(l.sx,l.sy,n,1.5);break}case"egide_aurora":this.vfx.playLightPillar(s.sx,s.sy,"#fde047",n*1.2,!0),this.vfx.addGroundRune(s.sx,s.sy,s.tw*1.45,"#fef08a",1.5);break;case"halito_sol":this.vfx.playHealSpiral(s.sx,s.sy,n*1.2),this.vfx.addGroundRune(s.sx,s.sy,s.tw*1.6,"#fde68a",1.6);break;case"lanca_celeste":this.vfx.playSolarBeam(s.sx,s.sy-s.tw*.38,l.sx,l.sy-l.tw*.32,n);break;case"escudo_juizo":this.vfx.playShieldSlam(l.sx,l.sy-l.tw*.26,m,h,n*1.15),this.vfx.playBastion(s.sx,s.sy,n*.72),this.triggerCameraPulse(l.sx,l.sy,.028);break;case"consagracao":this.vfx.playLightPillar(l.sx,l.sy,"#fef08a",n*1.05,!0),this.vfx.addGroundRune(l.sx,l.sy,l.tw*.9,"#fbbf24",1.1);break;case"protecao_real":case"rugido_protetor":this.vfx.playBastion(s.sx,s.sy,n*1.18),this.vfx.addGroundRune(s.sx,s.sy,s.tw*1.05,i.color,1);break;case"juizo_egide":this.vfx.playLightPillar(s.sx,s.sy,"#f59e0b",n*1.25,!0),this.vfx.addGroundRune(s.sx,s.sy,s.tw*1.55,"#fbbf24",1.5);break;case"mordida_voraz":this.vfx.playClawSlash(l.sx,l.sy-l.tw*.34,n*1.05);break;case"bote_lobo":this.vfx.playSolarDash(s.sx,s.sy-s.tw*.26,l.sx,l.sy-l.tw*.26,n),this.vfx.playClawSlash(l.sx,l.sy-l.tw*.32,n*1.15);break;case"patada_sismica":this.vfx.playShieldSlam(l.sx,l.sy-l.tw*.2,m,h,n*1.28),this.vfx.addGroundRune(l.sx,l.sy,l.tw*.85,"#f59e0b",.9),this.triggerCameraPulse(l.sx,l.sy,.036);break;case"espinhos_juno":this.vfx.playWindVortex(l.sx,l.sy,n*1.15,1.1),this.vfx.addGroundRune(l.sx,l.sy,l.tw*.88,"#4ade80",1);break;case"vigor_selvagem":case"meditacao_solar":this.vfx.playHealSpiral(l.sx,l.sy,n*.95),this.vfx.playBastion(l.sx,l.sy,n*.72);break;case"furia_fauna":this.vfx.playWindVortex(s.sx,s.sy,n*1.3,1.65),this.vfx.addGroundRune(s.sx,s.sy,s.tw*1.5,"#34d399",1.45);break;case"punho_vendaval":this.vfx.playShieldSlam(l.sx,l.sy-l.tw*.3,m,h,n*.95);break;case"palma_espiritual":this.vfx.playSolarBeam(s.sx,s.sy-s.tw*.34,l.sx,l.sy-l.tw*.34,n*1.1),this.vfx.playShieldSlam(l.sx,l.sy-l.tw*.25,m,h,n*1.08);break;case"passo_relampago":this.vfx.playWindVortex(s.sx,s.sy,n,.7);break;case"cem_sois":this.vfx.playLightPillar(s.sx,s.sy,"#fb923c",n*1.3,!0),this.vfx.addGroundRune(s.sx,s.sy,s.tw*1.6,"#fde047",1.6);break;default:this.vfx.playSlash(l.sx,l.sy-l.tw*.36,i.color,n,g);break}break}case"damage":{let o=e.state.units.find(c=>c.id===i.unitId),s=this.projectRef(e,i.at),l=!!(i.tag?.includes("COSTAS")||i.tag?.includes("EXPLOS\xC3O")||i.tag?.includes("QUEDA"));if(o){let c=this.ensureVisual(e,o);c.flash=.22;let d=this.lastCasterId?e.state.units.find(g=>g.id===this.lastCasterId):null,p=d?this.projectRef(e,{x:d.x,y:d.y,layerId:d.layerId}):s,m=Math.hypot(s.sx-p.sx,s.sy-p.sy)||1,h=d?(s.sx-p.sx)/m:o.team==="enemy"?1:-1,f=d?(s.sy-p.sy)/m:0;this.animator.triggerHurt(o.id,h,f,l||i.amount>=32)}this.pushFloat(s.sx,s.sy-s.tw*.84,i.amount>0?`-${i.amount}`:`ESC ${i.absorbed}`,i.amount>0?i.tag?.includes("COSTAS")?"#fde047":i.color:"#7dd3fc",l?23:19,1.18,i.tag||(i.absorbed>0&&i.amount>0?`(-${i.absorbed} esc)`:void 0)),o?.flying&&this.spawnFeathers(s.sx,s.sy-s.tw*.42,o.sprite==="harpy-wind"?"#c49ef0":o.sprite==="harpy-claw"?"#dfa26f":o.sprite==="harpy-storm"?"#a6cde8":"#e4c177",9),this.spawnSparks(s.sx,s.sy-s.tw*.4,i.color,l?14:9,l?145:115),this.hitstopT=Math.max(this.hitstopT,l?.058:.04),this.shake(l?8:5,l?.22:.16),l&&this.triggerCameraPulse(s.sx,s.sy,.025);break}case"heal":{let o=this.projectRef(e,i.at);this.pushFloat(o.sx,o.sy-o.tw*.82,`+${i.amount}`,"#6ee7b7",20,1.12),this.vfx.playHealSpiral(o.sx,o.sy,n*.85);break}case"shield":{let o=this.projectRef(e,i.at);this.pushFloat(o.sx,o.sy-o.tw*.78,`+${i.amount} ESC`,"#7dd3fc",16,1),this.vfx.playBastion(o.sx,o.sy,n*.82);break}case"status":{let o=this.projectRef(e,i.at);this.pushFloat(o.sx,o.sy-o.tw*.98,i.label,i.status==="burn"?"#fb923c":i.status==="vulnerable"?"#f472b6":i.status==="cleanse"?"#a7f3d0":"#7dd3fc",12,.95);break}case"xp":{if(i.leveledUp){let o=this.projectRef(e,i.at);this.pushFloat(o.sx,o.sy-o.tw*1.18,`LEVEL UP! Nvl ${i.newLevel}`,"#fef08a",18,1.65,"+1 Ponto de Skill"),this.vfx.playLevelUp(o.sx,o.sy,n)}break}case"push":{let o=e.state.units.find(l=>l.id===i.unitId);if(!o)break;this.ensureVisual(e,o),this.animator.queuePush(o.id,i.to,i.kind);let s=this.projectRef(e,i.to);this.pushFloat(s.sx,s.sy-s.tw*.92,i.kind==="drop"?"QUEDA!":"EMPURRADO!","#fdba74",14,.9),this.spawnSparks(s.sx,s.sy-8,"#fde68a",9,95);break}case"collision":{let o=this.projectRef(e,i.at);this.vfx.playCollisionImpact(o.sx,o.sy-o.tw*.25,n),this.shake(9,.24),this.triggerCameraPulse(o.sx,o.sy,.024);break}case"barrel-explode":{let o=this.projectRef(e,i.at);this.vfx.playBarrelExplosion(o.sx,o.sy-6,n),this.pushFloat(o.sx,o.sy-o.tw*.82,"BOOM!","#fde047",26,1.1,"EXPLOS\xC3O"),this.shake(15,.45),this.hitstopT=Math.max(this.hitstopT,.072),this.triggerCameraPulse(o.sx,o.sy,.05);break}case"prop-destroy":{if(i.prop!=="barrel-explosive"){let o=this.projectRef(e,i.at);this.vfx.playCrateBreak(o.sx,o.sy-10,n)}break}case"death":{if(!i.ringout){let o=e.state.units.find(l=>l.id===i.unitId),s=this.projectRef(e,i.at);this.animator.triggerDeath(i.unitId),o?.flying&&this.spawnFeathers(s.sx,s.sy-s.tw*.4,"#f8e9cb",18),this.spawnSparks(s.sx,s.sy-s.tw*.35,"#fef08a",14,120)}break}case"ringout":{let o=e.state.units.find(l=>l.id===i.unitId),s=this.projectRef(e,i.at,0);if(o){let l=this.ensureVisual(e,o);l.fallT=.001,l.pathQueue=[];let c=this.lastCasterId?e.state.units.find(m=>m.id===this.lastCasterId):null,d=c?this.projectRef(e,{x:c.x,y:c.y,layerId:c.layerId}):{sx:s.sx-1,sy:s.sy},p=Math.hypot(s.sx-d.sx,s.sy-d.sy)||1;this.animator.triggerRingOut(o.id,(s.sx-d.sx)/p,(s.sy-d.sy)/p)}this.pushFloat(s.sx,s.sy-48,"QUEDA NO ABISMO!","#fb923c",23,1.55,"RING-OUT!"),this.vfx.playRingOutBurst(s.sx,s.sy-16,n),this.shake(14,.5),this.hitstopT=Math.max(this.hitstopT,.075),this.triggerCameraPulse(s.sx,s.sy,.055),window.setTimeout(()=>a(i.unitId),920);break}case"end":{if(i.winner==="hero"){let o=e.state.units.filter(s=>s.team==="hero"&&s.alive).map(s=>s.id);this.animator.setVictory(o),this.vfx.triggerFlash("#fef3c7",.34,.55)}break}case"transform":{let o=this.projectRef(e,i.at),s=i.form==="wolf"?"#34d399":i.form==="bear"?"#f59e0b":"#a7f3d0",l=i.form==="wolf"?"FORMA DE LOBO!":i.form==="bear"?"FORMA DE URSO!":"FORMA HUMANA";this.animator.triggerCast(i.unitId,s),this.vfx.playWindVortex(o.sx,o.sy,n*1.25,1.3),this.vfx.addGroundRune(o.sx,o.sy,o.tw*1.05,s,1.15),this.vfx.triggerFlash(s,.22,.28),this.triggerCameraPulse(o.sx,o.sy,.04),this.shake(6,.22),this.pushFloat(o.sx,o.sy-o.tw*1.08,l,s,18,1.4,"Metamorfose");break}case"passive-trigger":{let o=this.projectRef(e,i.at);this.pushFloat(o.sx,o.sy-o.tw*1.14,`\u2726 ${i.label}`,"#fef3c7",12,1.05,i.name);break}case"combo":{let o=this.projectRef(e,i.at);this.pushFloat(o.sx,o.sy-o.tw*1.28,i.label,i.color,25,1.75,i.sub),this.triggerCameraPulse(o.sx,o.sy,.058),this.shake(12,.38),this.hitstopT=Math.max(this.hitstopT,.11),this.vfx.triggerFlash(i.color,.2,.26);break}}}spawnSparks(e,t,a,n,i){if(n<=6&&a==="#f6e7be"){this.vfx.playCrateBreak(e,t,.38);return}this.vfx.playSlash(e,t,a,Math.max(.55,i/150),!1)}spawnFeathers(e,t,a,n){n>=12?this.vfx.playRingOutBurst(e,t,.72):this.vfx.playWindVortex(e,t,.52,.65)}drawIslandUnderbelly(e,t){let a=this.ctx,n=e.state.gridSize,i=this.project(e,(n-1)/2,(n-1)/2,0),o=this.project(e,0,n-1,0),s=this.project(e,n-1,0,0),l=this.project(e,n-1,n-1,0),c=Math.abs(s.sx-o.sx)*.54,d=l.sy+i.eh*.9;a.save();let p=a.createRadialGradient(i.sx,d-i.eh*1.6,12,i.sx,d-i.eh*1.6,c*1.05);p.addColorStop(0,"rgba(32, 38, 56, 0.30)"),p.addColorStop(.58,"rgba(38, 44, 62, 0.10)"),p.addColorStop(1,"rgba(38, 44, 62, 0)"),a.save(),a.translate(i.sx,d-i.eh*1.6),a.scale(1.05,.36),a.fillStyle=p,a.beginPath(),a.arc(0,0,c*1.05,0,Math.PI*2),a.fill(),a.restore();let m=[{ox:-c*.42,oy:-i.eh*.6,r:c*.44},{ox:c*.4,oy:-i.eh*.8,r:c*.42},{ox:0,oy:i.eh*.2,r:c*.52}];for(let h of m){let f=a.createRadialGradient(i.sx+h.ox,d+h.oy,4,i.sx+h.ox,d+h.oy,h.r);f.addColorStop(0,t.mistTint.replace(/[\d.]+\)$/,"0.32)")),f.addColorStop(.6,t.mistTint.replace(/[\d.]+\)$/,"0.10)")),f.addColorStop(1,"rgba(240, 240, 240, 0)"),a.save(),a.translate(i.sx+h.ox,d+h.oy),a.scale(1.18,.32),a.fillStyle=f,a.beginPath(),a.arc(0,0,h.r,0,Math.PI*2),a.fill(),a.restore()}a.restore()}drawTexturedDiamond(e,t,a,n,i,o,s){let l=this.ctx,c=this.bank.textures[i],d=a/2,p=n/2;if(l.save(),l.beginPath(),l.moveTo(e,t-p),l.lineTo(e+d,t),l.lineTo(e,t+p),l.lineTo(e-d,t),l.closePath(),l.clip(),c&&c.complete&&c.naturalWidth>0){let h=Math.max(1,c.naturalWidth-112),f=((o*53+s*29)%h+h)%h,g=((o*19+s*67)%h+h)%h,u=1/112;l.transform(d*u,p*u,-d*u,p*u,e,t-p),l.drawImage(c,f,g,112,112,0,0,112,112)}else l.fillStyle=i==="grass"?"#92a452":i==="water"?"#4b9fb5":i==="stone"?"#dfd6be":"#d8c59e",l.fill();l.restore()}drawTexturedFace(e,t,a,n,i,o,s,l,c){let d=this.ctx,p=a/2,m=n/2,h=this.bank.textures.cliff;if(d.save(),d.beginPath(),o==="left"?(d.moveTo(e-p,t),d.lineTo(e,t+m),d.lineTo(e,t+m+i),d.lineTo(e-p,t+i)):(d.moveTo(e+p,t),d.lineTo(e,t+m),d.lineTo(e,t+m+i),d.lineTo(e+p,t+i)),d.closePath(),d.clip(),h&&h.complete&&h.naturalWidth>0){let g=Math.min(h.naturalHeight,Math.max(64,Math.floor(i/Math.max(1,p)*128))),u=Math.max(1,h.naturalWidth-128),x=Math.max(1,h.naturalHeight-g),y=((s*41+l*73)%u+u)%u,w=((s*17+l*37)%x+x)%x;o==="left"?d.transform(p/128,m/128,0,i/g,e-p,t):d.transform(-p/128,m/128,0,i/g,e+p,t),d.drawImage(h,y,w,128,g,0,0,128,g)}else d.fillStyle=o==="left"?"#b5a486":"#736c63",d.fill();if(d.restore(),d.save(),d.beginPath(),o==="left"){d.moveTo(e-p,t),d.lineTo(e,t+m),d.lineTo(e,t+m+i),d.lineTo(e-p,t+i),d.closePath();let f=d.createLinearGradient(e-p,t,e,t+i);f.addColorStop(0,c.leftTint[0]),f.addColorStop(1,c.leftTint[1]),d.fillStyle=f,d.fill()}else{d.moveTo(e+p,t),d.lineTo(e,t+m),d.lineTo(e,t+m+i),d.lineTo(e+p,t+i),d.closePath();let f=d.createLinearGradient(e,t,e+p,t+i);f.addColorStop(0,c.rightTint[0]),f.addColorStop(1,c.rightTint[1]),d.fillStyle=f,d.fill()}d.restore()}drawBridgeDeck(e,t,a,n,i,o,s,l){let c=this.ctx,d=o/2,p=s/2,m=l.style==="wood",h=m?"#9e6b3f":"#dcd2bb",f=m?"#5b391e":"#857b6c",g=m?"#6e4524":"#e8dfc9",u=this.cam.rotation%2===0?l.axis==="y":l.axis==="x";c.save(),c.fillStyle=m?"rgba(66, 40, 22, 0.78)":"rgba(98, 92, 84, 0.85)",c.beginPath(),c.moveTo(n-d,i),c.lineTo(n,i+p),c.lineTo(n,i+p+10*this.cam.zoom),c.lineTo(n-d,i+10*this.cam.zoom),c.closePath(),c.fill(),c.beginPath(),c.moveTo(n+d,i),c.lineTo(n,i+p),c.lineTo(n,i+p+10*this.cam.zoom),c.lineTo(n+d,i+10*this.cam.zoom),c.closePath(),c.fill(),c.beginPath(),c.moveTo(n,i-p*.96),c.lineTo(n+d*.96,i),c.lineTo(n,i+p*.96),c.lineTo(n-d*.96,i),c.closePath(),c.fillStyle=h,c.fill(),c.strokeStyle=f,c.lineWidth=1.4*this.cam.zoom,c.stroke(),c.strokeStyle=m?"rgba(54, 30, 14, 0.45)":"rgba(84, 76, 66, 0.28)",c.lineWidth=1*this.cam.zoom;for(let y=-2;y<=2;y++){let w=y*.28;u?(c.beginPath(),c.moveTo(n-d*.46+w*d*.46,i-p*.46+w*p*.46),c.lineTo(n+d*.46+w*d*.46,i+p*.46-w*p*.46),c.stroke()):(c.beginPath(),c.moveTo(n-d*.46-w*d*.46,i+p*.46+w*p*.46),c.lineTo(n+d*.46-w*d*.46,i-p*.46+w*p*.46),c.stroke())}let x=y=>{let w=["NW","NE","SE","SW"],E=w[(w.indexOf(y)+this.cam.rotation)%4],b=0,I=0,S=0,j=0;E==="NW"?(b=n-d,I=i,S=n,j=i-p):E==="NE"?(b=n,I=i-p,S=n+d,j=i):E==="SE"?(b=n+d,I=i,S=n,j=i+p):(b=n-d,I=i,S=n,j=i+p),c.strokeStyle=g,c.lineWidth=(m?3.2:4.2)*this.cam.zoom,c.beginPath(),c.moveTo(b,I-3*this.cam.zoom),c.lineTo(S,j-3*this.cam.zoom),c.stroke(),c.strokeStyle=f,c.lineWidth=1.1,c.beginPath(),c.moveTo(b,I-4.5*this.cam.zoom),c.lineTo(S,j-4.5*this.cam.zoom),c.stroke()};l.axis==="y"?(ja(e.state,t-1,a)||x("NW"),ja(e.state,t+1,a)||x("SE")):(ja(e.state,t,a-1)||x("NE"),ja(e.state,t,a+1)||x("SW")),c.restore()}drawStaircase(e,t,a,n,i,o){let s=this.ctx,l=a/2,c=n/2,d=["N","E","S","W"],p=d[(d.indexOf(o)+this.cam.rotation)%4],m=4;s.save();for(let h=0;h<m;h++){let f=h/m,g=(f+1/m)*i*.92,u=l*.72,x=c*.72,y=0,w=0,E=f-.38;switch(p){case"N":y=E*l*.65,w=-E*c*.65;break;case"E":y=E*l*.65,w=E*c*.65;break;case"S":y=-E*l*.65,w=E*c*.65;break;case"W":y=-E*l*.65,w=-E*c*.65;break}let b=e+y,I=t+w-g*.45;s.beginPath(),s.moveTo(b,I-x*.36),s.lineTo(b+u*.48,I),s.lineTo(b,I+x*.36),s.lineTo(b-u*.48,I),s.closePath(),s.fillStyle=h%2===0?"#e5dbc2":"#d5c7a8",s.fill(),s.strokeStyle="rgba(58, 46, 36, 0.42)",s.lineWidth=.9,s.stroke(),s.fillStyle="#8b8070",s.fillRect(b-u*.32,I+x*.12,u*.64,3.2*this.cam.zoom)}s.restore()}drawLowWall(e,t,a,n,i){let o=this.ctx,s=a/2,l=n/2,c=11*this.cam.zoom,d=["NW","NE","SE","SW"],p=d[(d.indexOf(i.side)+this.cam.rotation)%4],m=0,h=0,f=0,g=0;switch(p){case"NW":m=e-s,h=t,f=e,g=t-l;break;case"NE":m=e,h=t-l,f=e+s,g=t;break;case"SE":m=e+s,h=t,f=e,g=t+l;break;case"SW":m=e-s,h=t,f=e,g=t+l;break}o.save(),o.beginPath(),o.moveTo(m,h),o.lineTo(f,g),o.lineTo(f,g-c),o.lineTo(m,h-c),o.closePath(),o.fillStyle=p==="NW"||p==="SW"?"#cfc2a6":"#968c7c",o.fill(),o.strokeStyle="rgba(46, 36, 32, 0.55)",o.lineWidth=1.1,o.stroke(),o.strokeStyle="#efe5ca",o.lineWidth=2.6*this.cam.zoom,o.beginPath(),o.moveTo(m,h-c),o.lineTo(f,g-c),o.stroke(),o.restore()}drawCliffVines(e,t,a,n,i,o,s){let l=this.ctx,c=a/2,d=n/2;l.save();for(let p=0;p<3;p++){let m=.2+p*.28,h=p%2===0?-1:1,f=e+h*c*m,g=t+d*(1-m),u=Math.min(i*.78,(18+(s*13+p*19)%24)*this.cam.zoom),x=Math.sin(o*1.9+s+p)*2.4*this.cam.zoom;l.strokeStyle="#4e6331",l.lineWidth=2*this.cam.zoom,l.beginPath(),l.moveTo(f,g+1),l.quadraticCurveTo(f+x,g+u*.5,f+x*1.4,g+u),l.stroke(),l.fillStyle=p===1?"#8fa14e":"#6f873c";for(let y=5;y<u;y+=7*this.cam.zoom){let w=f+x*(y/u)+(y%2===0?-2.5:2.5)*this.cam.zoom;l.beginPath(),l.ellipse(w,g+y,3.2*this.cam.zoom,2*this.cam.zoom,.3,0,Math.PI*2),l.fill()}}l.restore()}drawBlock(e,t,a,n,i,o){let s=this.ctx,{sx:l,sy:c,tw:d,th:p,eh:m}=this.project(e,t,a,n),h=d/2,f=p/2,g=e.getTerrain(t,a),u=ja(e.state,t,a);if(u&&e.state.stage.waterTiles.every(S=>S.x!==t||S.y!==a)&&u){this.drawBridgeDeck(e,t,a,l,c,d,p,u);return}let y=(n+2.6)*m;this.drawTexturedFace(l,c,d,p,y,"left",t,a,o),this.drawTexturedFace(l,c,d,p,y,"right",t+3,a+7,o),g==="grass"&&(s.fillStyle="rgba(104, 126, 56, 0.86)",s.beginPath(),s.moveTo(l-h,c),s.lineTo(l,c+f),s.lineTo(l,c+f+5*this.cam.zoom),s.lineTo(l-h,c+5*this.cam.zoom),s.closePath(),s.fill(),s.fillStyle="rgba(64, 82, 36, 0.84)",s.beginPath(),s.moveTo(l+h,c),s.lineTo(l,c+f),s.lineTo(l,c+f+4.5*this.cam.zoom),s.lineTo(l+h,c+4.5*this.cam.zoom),s.closePath(),s.fill()),e.state.stage.vines.some(S=>S.x===t&&S.y===a)&&this.drawCliffVines(l,c,d,p,y,i,t*7+a*13);let w=u?"water":g==="abyss"||g==="bridge"?"stone":g;if(this.drawTexturedDiamond(l,c,d+.6,p+.6,w,t,a),w==="water"?this.atmosphere.drawWaterShimmer(s,l,c,d,p,i,t,a):(s.save(),s.beginPath(),s.moveTo(l,c-f),s.lineTo(l+h,c),s.lineTo(l,c+f),s.lineTo(l-h,c),s.closePath(),s.fillStyle=o.warmTop,s.fill(),(t+a)%2===1&&(s.fillStyle="rgba(40, 34, 28, 0.05)",s.fill()),s.restore()),Wt(e.state,t-1,a)>n||Wt(e.state,t,a-1)>n){s.save(),s.beginPath(),s.moveTo(l,c-f),s.lineTo(l+h,c),s.lineTo(l,c+f),s.lineTo(l-h,c),s.closePath();let S=s.createLinearGradient(l-h*.5,c-f*.5,l+h*.4,c+f*.4);S.addColorStop(0,"rgba(22, 28, 46, 0.24)"),S.addColorStop(1,"rgba(22, 28, 46, 0.02)"),s.fillStyle=S,s.fill(),s.restore()}s.strokeStyle="rgba(62, 50, 38, 0.24)",s.lineWidth=.95,this.traceRoundedPoly([{x:l,y:c-f*.94},{x:l+h*.94,y:c},{x:l,y:c+f*.94},{x:l-h*.94,y:c}],.14),s.stroke(),n>=1&&(s.strokeStyle="rgba(255, 245, 206, 0.34)",s.lineWidth=1.2*this.cam.zoom,s.beginPath(),s.moveTo(l-h+1,c),s.lineTo(l,c-f+1),s.stroke()),u&&this.drawBridgeDeck(e,t,a,l,c-2*this.cam.zoom,d,p,u);let E=e.state.stage.stairs.find(S=>S.x===t&&S.y===a);E&&this.drawStaircase(l,c,d,p,m,E.dir);let b=e.state.stage.walls.filter(S=>S.x===t&&S.y===a);for(let S of b)this.drawLowWall(l,c,d,p,S);let I=e.state.stage.waterfallEdges.find(S=>S.x===t&&S.y===a);if(I&&w==="water"&&this.cam.rotation===0){let S=I.side==="right"?{x:t+1,y:a}:{x:t,y:a+1};Wt(e.state,S.x,S.y)<0&&this.drawWaterfall(l,c,d,p,y+150*this.cam.zoom,I.side,i,o)}}drawWaterfall(e,t,a,n,i,o,s,l){let c=this.ctx,d=a/2,p=n/2;c.save(),c.beginPath(),o==="left"?(c.moveTo(e-d*.92,t+1),c.lineTo(e-d*.06,t+p-1),c.lineTo(e-d*.06,t+p+i),c.lineTo(e-d*.92,t+i)):(c.moveTo(e+d*.92,t+1),c.lineTo(e+d*.06,t+p-1),c.lineTo(e+d*.06,t+p+i),c.lineTo(e+d*.92,t+i)),c.closePath();let m=c.createLinearGradient(0,t,0,t+p+i);m.addColorStop(0,"rgba(132, 224, 236, 0.92)"),m.addColorStop(.28,"rgba(66, 158, 182, 0.78)"),m.addColorStop(.58,"rgba(164, 226, 238, 0.36)"),m.addColorStop(.84,"rgba(244, 242, 234, 0.08)"),m.addColorStop(1,"rgba(244, 242, 234, 0)"),c.fillStyle=m,c.fill(),c.clip(),c.strokeStyle="rgba(246, 252, 255, 0.56)",c.lineWidth=2*this.cam.zoom;let h=o==="left"?-1:1;for(let y=0;y<6;y++){let w=(y+.5)/6,E=e+h*d*w*.86,b=t+p*(1-w),I=(s*90+y*37)%(i*.9);c.globalAlpha=Math.max(0,1-I/(i*.85)),c.beginPath(),c.moveTo(E,b+I-22),c.lineTo(E,b+I+14),c.stroke()}c.globalAlpha=1,c.restore();let f=e+(o==="left"?-d*.46:d*.46),g=t+p+i*.55;for(let y=0;y<3;y++){let w=Math.sin(s*1.4+y*2.1)*9*this.cam.zoom,E=(32+y*15)*this.cam.zoom,b=c.createRadialGradient(f+w+(y-1)*12*this.cam.zoom,g+y*12*this.cam.zoom,2,f+w+(y-1)*12*this.cam.zoom,g+y*12*this.cam.zoom,E);b.addColorStop(0,l.mistTint),b.addColorStop(.55,l.mistTint.replace(/[\d.]+\)$/,"0.14)")),b.addColorStop(1,"rgba(232, 238, 242, 0)"),c.fillStyle=b,c.beginPath(),c.arc(f+w+(y-1)*12*this.cam.zoom,g+y*12*this.cam.zoom,E,0,Math.PI*2),c.fill()}let u=o==="left"?e-d*.9:e+d*.9,x=o==="left"?e-d*.08:e+d*.08;c.strokeStyle="rgba(245, 253, 255, 0.85)",c.lineWidth=3.2*this.cam.zoom,c.beginPath(),c.moveTo(u,t+2),c.lineTo(x,t+p),c.stroke()}traceRoundedPoly(e,t=.14){let a=this.ctx,n=e.length;a.beginPath();for(let i=0;i<n;i++){let o=e[(i+n-1)%n],s=e[i],l=e[(i+1)%n],c=s.x+(o.x-s.x)*t,d=s.y+(o.y-s.y)*t,p=s.x+(l.x-s.x)*t,m=s.y+(l.y-s.y)*t;i===0?a.moveTo(c,d):a.lineTo(c,d),a.quadraticCurveTo(s.x,s.y,p,m)}a.closePath()}drawPaintedTileQuad(e,t,a,n,i,o,s=1.4,l=1,c=!1,d,p,m){let h=e.state.stage.paintedBackdrop;if(!h)return;let f=Et(h,this.cam,this.width,this.height),g=ma(t,a,n,h,f,d),u=yt(t,a,n,h,f,d===void 0,d),x=l===1?g:g.map(w=>({x:u.sx+(w.x-u.sx)*l,y:u.sy+(w.y-u.sy)*l})),y=this.ctx;if(y.save(),c&&n>0){let w=Math.min(18,8*this.cam.zoom),E=(j,P,M)=>{y.beginPath(),y.moveTo(j.x,j.y),y.lineTo(P.x,P.y),y.lineTo(P.x,P.y+w),y.lineTo(j.x,j.y+w),y.closePath(),y.fillStyle=M,y.fill()},b=m??((j,P,M)=>e.getElev(j,P)>=M),I=p?`rgba(${Math.round(p[0]*.62)}, ${Math.round(p[1]*.62)}, ${Math.round(p[2]*.62)}, 0.28)`:"rgba(220, 195, 130, 0.24)",S=p?`rgba(${Math.round(p[0]*.36)}, ${Math.round(p[1]*.36)}, ${Math.round(p[2]*.36)}, 0.34)`:"rgba(54, 62, 82, 0.34)";b(t,a+1,n)||E(x[3],x[2],I),b(t+1,a,n)||E(x[2],x[1],S)}this.traceRoundedPoly(x,.15),i&&(y.fillStyle=i,y.fill()),o&&(y.strokeStyle=o,y.lineWidth=s,y.stroke()),y.restore()}drawTileHighlight(e,t,a,n,i,o,s=0){let l=this.ctx,c=.85+s*.025,d=a/2*c,p=n/2*c;l.save(),this.traceRoundedPoly([{x:e,y:t-p},{x:e+d,y:t},{x:e,y:t+p},{x:e-d,y:t}],.16),l.fillStyle=i,l.fill(),l.strokeStyle=o,l.lineWidth=2.1*this.cam.zoom,l.stroke(),l.restore()}drawProp(e,t,a,n,i,o,s){let l=this.ctx,{sx:c,sy:d,tw:p,th:m}=this.project(e,t,a,n,s),h=this.bank.props[i];if(!(!h||!h.complete||h.naturalWidth===0)){if(l.save(),i==="grass-tuft"){let f=p*.72,g=f*.66,u=Math.sin(o*2.1+t*1.3+a*.7)*.06;l.translate(c,d+m*.14),l.transform(1,0,u,1,0,0),l.drawImage(h,-f/2,-g*.92,f,g),l.restore();return}if(l.fillStyle="rgba(26, 30, 44, 0.30)",l.beginPath(),l.ellipse(c+5*this.cam.zoom,d+2*this.cam.zoom,p*.3,m*.27,.18,0,Math.PI*2),l.fill(),i==="pillar"||i==="pillar-broken"){let f=p*(i==="pillar"?1.56:1.24),g=f*.68;l.drawImage(h,c-g/2,d-f*.92+m*.16,g,f)}else if(i==="shrine"){let f=p*1.24,g=f,u=.5+Math.sin(o*3.1+t)*.5,x=l.createRadialGradient(c,d-p*.42,4,c,d-p*.42,p*.72);x.addColorStop(0,`rgba(140, 232, 255, ${.3+u*.18})`),x.addColorStop(.55,`rgba(250, 224, 130, ${.14+u*.1})`),x.addColorStop(1,"rgba(140, 232, 255, 0)"),l.fillStyle=x,l.beginPath(),l.arc(c,d-p*.42,p*.72,0,Math.PI*2),l.fill(),l.strokeStyle=`rgba(125, 224, 248, ${.34+u*.28})`,l.lineWidth=2*this.cam.zoom,l.beginPath(),l.ellipse(c,d,p*(.5+u*.05),m*(.46+u*.04),0,0,Math.PI*2),l.stroke(),l.drawImage(h,c-g/2,d-f*.9+m*.18+Math.sin(o*2.4+t)*1.8*this.cam.zoom,g,f)}else if(i==="barrel-explosive"){let f=.5+Math.sin(o*4.5+t)*.5,g=l.createRadialGradient(c,d-p*.28,3,c,d-p*.28,p*.58);g.addColorStop(0,`rgba(255, 148, 48, ${.3+f*.2})`),g.addColorStop(1,"rgba(255, 100, 30, 0)"),l.fillStyle=g,l.beginPath(),l.arc(c,d-p*.28,p*.58,0,Math.PI*2),l.fill();let u=p*.82;l.drawImage(h,c-u/2,d-u*.88+m*.18,u,u)}else if(i==="barrel"||i==="crate"){let f=p*.76;l.drawImage(h,c-f/2,d-f*.9+m*.16,f,f)}else if(i==="boulder"){let f=p*.94,g=f*.92;l.drawImage(h,c-f/2,d-g*.84+m*.2,f,g)}l.restore()}}matchesTileRef(e,t,a,n){return!e||e.x!==t||e.y!==a?!1:!e.layerId||e.layerId===n}drawDeployTileOverlay(e,t,a,n,i,o,s,l){let c=this.ctx,d=this.cam.zoom,p=.5+Math.sin(l*5.2)*.5;if(c.save(),s){let m=a/2*.94,h=n/2*.94;this.traceRoundedPoly([{x:e,y:t-h},{x:e+m,y:t},{x:e,y:t+h},{x:e-m,y:t}],.16),c.strokeStyle="rgba(254, 240, 138, 0.95)",c.lineWidth=1.8*d,c.stroke()}if(i&&i.team==="hero"){let m=o?"253, 224, 71":"125, 211, 252",h=c.createRadialGradient(e,t,2,e,t,a*(o?.58:.46));h.addColorStop(0,`rgba(${m}, ${o?.44+p*.18:.28+p*.1})`),h.addColorStop(1,`rgba(${m}, 0)`),c.fillStyle=h,c.beginPath(),c.ellipse(e,t+1,a*.52,n*.48,0,0,Math.PI*2),c.fill(),c.strokeStyle=o?`rgba(255, 251, 235, ${.85+p*.15})`:`rgba(186, 230, 253, ${.72+p*.22})`,c.lineWidth=(o?2.8:2)*d,c.beginPath(),c.ellipse(e,t+1,a*(.37+p*.03),n*(.33+p*.03),0,0,Math.PI*2),c.stroke(),o&&(c.strokeStyle=`rgba(253, 224, 71, ${.62+p*.32})`,c.lineWidth=1.8*d,c.beginPath(),c.ellipse(e,t+1,a*(.47+p*.05),n*(.42+p*.05),0,0,Math.PI*2),c.stroke())}else{let m=(s?1.18:1)+p*.1,h=a*.17*m,f=n*.17*m;c.fillStyle=s?"rgba(255, 251, 235, 0.92)":"rgba(56, 189, 248, 0.45)",c.strokeStyle=s?"#ffffff":"#fef08a",c.lineWidth=1.6*d,c.beginPath(),c.moveTo(e,t-f),c.lineTo(e+h,t),c.lineTo(e,t+f),c.lineTo(e-h,t),c.closePath(),c.fill(),c.stroke(),c.fillStyle="#fffdf2",c.beginPath(),c.arc(e,t,2.2*d,0,Math.PI*2),c.fill()}c.restore()}drawPendingTargetReticle(e,t,a){let n=We(e.state,t.x,t.y,t.layerId),i=Math.max(0,n?.elev??e.getElev(t.x,t.y,t.layerId)),o=e.state.stage.paintedBackdrop?n?.offsetZ??0:void 0,s=this.project(e,t.x,t.y,i,o),l=this.ctx,c=this.cam.zoom,d=.5+Math.sin(a*6.8)*.5;l.save();let p=l.createRadialGradient(s.sx,s.sy,2,s.sx,s.sy,s.tw*.65);p.addColorStop(0,`rgba(253, 224, 71, ${.3+d*.18})`),p.addColorStop(.65,`rgba(251, 191, 36, ${.14+d*.08})`),p.addColorStop(1,"rgba(251, 191, 36, 0)"),l.fillStyle=p,l.beginPath(),l.ellipse(s.sx,s.sy,s.tw*.62,s.th*.56,0,0,Math.PI*2),l.fill(),l.strokeStyle=`rgba(254, 240, 138, ${.72+d*.28})`,l.lineWidth=2.6*c,l.beginPath(),l.ellipse(s.sx,s.sy,s.tw*(.48+d*.05),s.th*(.44+d*.05),0,0,Math.PI*2),l.stroke(),l.strokeStyle="#fffbeb",l.lineWidth=1.6*c,l.setLineDash([5*c,4*c]),l.lineDashOffset=-a*24*c,l.beginPath(),l.ellipse(s.sx,s.sy,s.tw*.36,s.th*.32,0,0,Math.PI*2),l.stroke(),l.setLineDash([]);let m=(3.5+d*2.5)*c,h=s.tw*.5,f=s.th*.46,g=[[s.sx,s.sy-f-5*c,s.sx,s.sy-f+m],[s.sx,s.sy+f+5*c,s.sx,s.sy+f-m],[s.sx-h-6*c,s.sy,s.sx-h+m,s.sy],[s.sx+h+6*c,s.sy,s.sx+h-m,s.sy]];l.lineCap="round";for(let[y,w,E,b]of g)l.strokeStyle="rgba(20, 16, 12, 0.75)",l.lineWidth=4.2*c,l.beginPath(),l.moveTo(y,w),l.lineTo(E,b),l.stroke(),l.strokeStyle="#fde047",l.lineWidth=2.2*c,l.beginPath(),l.moveTo(y,w),l.lineTo(E,b),l.stroke();let u=s.sy-s.tw*.92+Math.sin(a*5.6)*3*c,x=5.6*c;l.fillStyle="#fde047",l.strokeStyle="#1f1610",l.lineWidth=1.4*c,l.beginPath(),l.moveTo(s.sx,u-x*1.25),l.lineTo(s.sx+x,u),l.lineTo(s.sx,u+x*1.25),l.lineTo(s.sx-x,u),l.closePath(),l.fill(),l.stroke(),l.restore()}drawUnit(e,t,a,n,i=!0,o=!1){let s=this.ctx,l=this.ensureVisual(e,t),c=Ze(e.state,t),d=Math.max(0,c?.elev??e.getElev(t.x,t.y)),p=c?.offsetZ??0,m=_r(t.facing,this.cam.rotation),h=t.team==="hero",f=m!==h,g=this.animator.step(t.id,t.x,t.y,d,p,n,a,t.flying,(pe,he,Ce,ae,xe,pt)=>{if((xe||pt)&&Math.random()<n*24){let Ve=this.project(e,pe,he,Ce,e.state.stage.paintedBackdrop?ae:void 0),Le=Ve.tw*(t.isBoss?1.24:t.flying?1.12:1.02);this.animator.pushAfterimage(t.id,Ve.sx,Ve.sy-Le*.38,Le,f,pt?"#fb923c":"#fde68a")}});l.x=g.x,l.y=g.y,l.z=g.z,l.offZ=g.offZ;let u=this.project(e,g.x,g.y,g.z,e.state.stage.paintedBackdrop?g.offZ:void 0);g.landingImpact&&this.spawnSparks(u.sx,u.sy,"#f6e7be",5,42);let x=t.flying?5.4:3,y=t.flying?5.6:1.5,w=Math.sin(a*x+l.bobSeed)*y*this.cam.zoom,E=t.flying?12*this.cam.zoom:0,b=u.tw*(t.isBoss?1.28:t.flying?1.14:1.06),I=this.bank.sprites[t.sprite];if(!I||!I.complete||I.naturalWidth===0)return;let S=this.bank.spriteFlashes[t.sprite];if(this.animator.drawAfterimages(s,t.id,I,S,n),g.alpha<=.01)return;let j=this.animator.get(t.id),P=t.falling||!!(j&&j.fallT>0),M=u.sx+g.offsetX*this.cam.zoom,A=u.sy+g.offsetY*this.cam.zoom;if(s.save(),s.globalAlpha=Math.max(0,Math.min(1,g.alpha)),!P){let pe=t.flying?.24:.32,he=Math.max(.45,1-g.hopArc/90);s.fillStyle=t.flying?"rgba(22, 26, 40, 0.24)":"rgba(22, 26, 40, 0.40)",s.beginPath(),s.ellipse(u.sx+4*this.cam.zoom,u.sy+3*this.cam.zoom,u.tw*pe*he,u.th*.27*he,.16,0,Math.PI*2),s.fill()}let B=e.getActive(),_=!!(i&&B&&B.id===t.id&&t.alive&&!t.falling);if(_&&!P){let pe=.5+Math.sin(a*4.8)*.5,Ce=t.team==="hero"?"254, 224, 102":"251, 130, 102",ae=s.createRadialGradient(u.sx,u.sy,2,u.sx,u.sy,u.tw*.62);ae.addColorStop(0,`rgba(${Ce}, ${.4+pe*.16})`),ae.addColorStop(1,`rgba(${Ce}, 0)`),s.fillStyle=ae,s.beginPath(),s.ellipse(u.sx,u.sy+1,u.tw*.58,u.th*.52,0,0,Math.PI*2),s.fill();let xe=s.createLinearGradient(u.sx,u.sy-b*1.18,u.sx,u.sy+6);xe.addColorStop(0,`rgba(${Ce}, 0)`),xe.addColorStop(.65,`rgba(${Ce}, ${.15+pe*.08})`),xe.addColorStop(1,`rgba(${Ce}, 0.26)`),s.fillStyle=xe,s.fillRect(u.sx-u.tw*.3,u.sy-b*1.18,u.tw*.6,b*1.18+6),s.strokeStyle=`rgba(${Ce}, ${.42+pe*.3})`,s.lineWidth=1.6*this.cam.zoom,s.beginPath(),s.ellipse(u.sx,u.sy+1,u.tw*(.48+pe*.06),u.th*(.43+pe*.05),0,0,Math.PI*2),s.stroke(),s.strokeStyle=`rgba(${Ce}, ${.88+pe*.12})`,s.lineWidth=3*this.cam.zoom,s.beginPath(),s.ellipse(u.sx,u.sy+1,u.tw*(.37+pe*.025),u.th*(.33+pe*.025),0,0,Math.PI*2),s.stroke()}if(!P&&i){let pe=Or(t.facing,this.cam.rotation);s.fillStyle=t.team==="hero"?"rgba(254, 240, 138, 0.92)":"rgba(251, 146, 146, 0.85)",s.beginPath(),s.arc(u.sx+pe.dx*u.tw*.42,u.sy+pe.dy*u.tw*.42,2.8*this.cam.zoom,0,Math.PI*2),s.fill()}P||this.animator.drawStatusAuras(s,t,M,A,u.tw,u.th,b,a,this.cam.zoom);let L=A-b*.88+w-g.hopArc*this.cam.zoom-E+u.th*.14,N=L+b*.88,X=t.flying&&!P?Math.sin(a*5.4+l.bobSeed)*.045:0;if(s.save(),s.translate(M,N),s.rotate(g.tilt+X),s.scale((f?-1:1)*g.scaleX,g.scaleY),s.drawImage(I,-b/2,-b*.88,b,b),g.flash>0&&S&&(s.globalAlpha=Math.min(.92,g.flash*4.2)*g.alpha,s.drawImage(S,-b/2,-b*.88,b,b)),s.restore(),o&&!P&&t.alive){let pe=Math.sin(a*5.8)*3.5*this.cam.zoom,he=L-10*this.cam.zoom+pe,Ce=7.5*this.cam.zoom,ae=8.5*this.cam.zoom;s.save(),s.fillStyle="#fef08a",s.strokeStyle="#1e1b24",s.lineWidth=1.6*this.cam.zoom,s.beginPath(),s.moveTo(M,he+ae),s.lineTo(M-Ce,he),s.lineTo(M+Ce,he),s.closePath(),s.fill(),s.stroke(),s.restore()}if(P||!t.alive||!i){s.restore();return}let ee=u.tw*(t.isBoss?.8:.66),U=4.8*this.cam.zoom,re=M-ee/2,oe=L-4*this.cam.zoom;s.fillStyle="rgba(16, 22, 36, 0.92)",s.fillRect(re-1.1,oe-1.1,ee+2.2,U+2.2),s.strokeStyle="rgba(224, 198, 130, 0.60)",s.lineWidth=.8,s.strokeRect(re-1.1,oe-1.1,ee+2.2,U+2.2);let te=Math.max(0,t.hp/t.maxHp);s.fillStyle=t.team==="hero"?"#63c5ea":t.isBoss?"#d94848":"#e0635a",s.fillRect(re,oe,ee*te,U),t.statuses.shield>0&&(s.fillStyle="rgba(224, 248, 255, 0.94)",s.fillRect(re,oe,ee*Math.min(1,t.statuses.shield/t.maxHp),U*.48)),s.save(),s.translate(re-5*this.cam.zoom,oe+U/2),s.rotate(Math.PI/4),s.fillStyle=t.emblemBg,s.fillRect(-4.6*this.cam.zoom,-4.6*this.cam.zoom,9.2*this.cam.zoom,9.2*this.cam.zoom),s.strokeStyle="#f3d98c",s.lineWidth=1,s.strokeRect(-4.6*this.cam.zoom,-4.6*this.cam.zoom,9.2*this.cam.zoom,9.2*this.cam.zoom),s.restore();let fe=re;if(t.statuses.burn>0&&(s.font=`bold ${Math.round(10*this.cam.zoom)}px sans-serif`,s.fillText("\u{1F525}",fe,oe-3*this.cam.zoom),fe+=13*this.cam.zoom),t.statuses.vulnerable>0&&(s.font=`bold ${Math.round(10*this.cam.zoom)}px sans-serif`,s.fillText("\u26A0",fe,oe-3*this.cam.zoom)),_){let pe=Math.sin(a*5.8)*3.5*this.cam.zoom,he=oe-12*this.cam.zoom+pe,Ce=7.5*this.cam.zoom,ae=8.5*this.cam.zoom;s.save(),s.fillStyle=t.team==="hero"?"#fef08a":"#fca5a5",s.strokeStyle="#1e1b24",s.lineWidth=1.6*this.cam.zoom,s.beginPath(),s.moveTo(M,he+ae),s.lineTo(M-Ce,he),s.lineTo(M+Ce,he),s.closePath(),s.fill(),s.stroke(),s.restore()}s.restore()}drawKnockbackAndPreview(e,t,a,n,i){let o=this.ctx;for(let p of n.affectedTiles){let m=We(e.state,p.x,p.y,p.layerId);if(!m)continue;let h=m.elev,f=e.state.stage.paintedBackdrop?m.offsetZ:void 0,g=this.project(e,p.x,p.y,h,f),u=a.kind==="heal"||a.kind==="buff"||a.kind==="transform";e.state.stage.paintedBackdrop?this.drawPaintedTileQuad(e,p.x,p.y,h,u?"rgba(74, 222, 128, 0.34)":"rgba(249, 115, 22, 0.36)",u?"rgba(187, 247, 208, 0.96)":"rgba(254, 215, 170, 0.96)",2.2*this.cam.zoom,.9+Math.sin(i*8)*.025,!1,f):this.drawTileHighlight(g.sx,g.sy,g.tw,g.th,u?"rgba(74, 222, 128, 0.34)":"rgba(249, 115, 22, 0.34)",u?"rgba(187, 247, 208, 0.95)":"rgba(254, 215, 170, 0.95)",Math.sin(i*8)),_e(e.state,p.x,p.y,p.layerId)==="barrel-explosive"&&(o.save(),o.font=`800 ${Math.round(11*this.cam.zoom)}px sans-serif`,o.textAlign="center",o.strokeStyle="#1c120d",o.lineWidth=3,o.strokeText("BOOM!",g.sx,g.sy-24*this.cam.zoom),o.fillStyle="#fde047",o.fillText("BOOM!",g.sx,g.sy-24*this.cam.zoom),o.restore())}if(n.chainBlastTiles&&n.chainBlastTiles.length>0){let p=new Set(n.affectedTiles.map(h=>ve(h.x,h.y,h.layerId))),m=new Set((n.chainBarrelTiles??[]).map(h=>ve(h.x,h.y,h.layerId)));for(let h of n.chainBlastTiles){let f=ve(h.x,h.y,h.layerId);if(p.has(f)&&!m.has(f))continue;let g=We(e.state,h.x,h.y,h.layerId);if(!g)continue;let u=e.state.stage.paintedBackdrop?g.offsetZ:void 0,x=this.project(e,h.x,h.y,g.elev,u);e.state.stage.paintedBackdrop?this.drawPaintedTileQuad(e,h.x,h.y,g.elev,"rgba(251, 146, 60, 0.24)","rgba(254, 240, 138, 0.92)",1.8*this.cam.zoom,.84+Math.sin(i*10)*.04,!1,u):this.drawTileHighlight(x.sx,x.sy,x.tw,x.th,"rgba(251, 146, 60, 0.24)","rgba(254, 240, 138, 0.92)",Math.sin(i*10)),m.has(f)&&!p.has(f)&&(o.save(),o.font=`800 ${Math.round(10*this.cam.zoom)}px sans-serif`,o.textAlign="center",o.strokeStyle="#1c120d",o.lineWidth=3,o.strokeText("CADEIA!",x.sx,x.sy-26*this.cam.zoom),o.fillStyle="#fb923c",o.fillText("CADEIA!",x.sx,x.sy-26*this.cam.zoom),o.restore())}}for(let p of n.knockbacks){let m=We(e.state,p.from.x,p.from.y,p.from.layerId),h=Math.max(0,m?.elev??e.getElev(p.from.x,p.from.y)),f=this.project(e,p.from.x,p.from.y,h,e.state.stage.paintedBackdrop?m?.offsetZ??0:void 0),g=p.destElev<0?this.project(e,p.to.x,p.to.y,Math.max(0,h-1),e.state.stage.paintedBackdrop?0:void 0):this.projectRef(e,p.to,p.destElev),u=p.outcome==="ringout"?"QUEDA!":p.outcome==="barrel-boom"?"BOOM!":p.outcome==="collision-unit"||p.outcome==="collision-prop"?`-${p.collisionDmg}`:p.outcome==="fall-drop"?`\u2193 -${p.fallDmg}`:null;gi(o,{sx:f.sx,sy:f.sy-10*this.cam.zoom},{sx:g.sx,sy:g.sy-10*this.cam.zoom},p.outcome,u,i,this.cam.zoom)}let s=new Map;if(n.chainHitTargets)for(let p of n.chainHitTargets)s.set(p.unitId,{dmg:p.dmg,at:p.at});let l=n.affectedTiles[0],c=l?Ie(e.state,l.x,l.y,l.layerId):null,d=new Set;if(n.valid)for(let p of n.affectedTiles){let m=Ie(e.state,p.x,p.y,p.layerId);if(!m||d.has(m.id))continue;let h=this.projectRef(e,{x:m.x,y:m.y,layerId:m.layerId}),f=h.tw*(m.isBoss?1.62:m.flying?1.48:1.24),g=h.sy-f;if(m.team!==t.team&&(a.kind==="damage"||a.kind==="dash")&&a.dmg){d.add(m.id);let u=!!(c&&m.id===c.id&&n.dmg!==void 0),x=u?null:$a(e.state,t,m,a),y=u?n.dmg:x.dmg,w=u?n.facingTag:x.facingTag,E=u?n.elevModPct:x.elevModPct,b=u?n.lightBonus:x.lightBonus,I=[];w==="backstab"?I.push("\u2605COSTAS"):w==="flank"&&I.push("FLANCO"),E>0&&I.push("\u2191ALT"),b&&I.push("\u2726VOA");let S=s.get(m.id),j=S?`-${y} \u{1F525}-${S.dmg}`:`-${y}`,P=I.join(" ");this.drawConsolidatedDamagePill(h.sx,g,j,P)}else if(m.team===t.team&&(n.heal||n.shield)&&(a.kind==="heal"||a.kind==="buff"||a.kind==="transform"||a.isUltimate&&n.shield)){let u=[];n.heal&&u.push(`+${n.heal} \u2764`),n.shield&&u.push(`+${n.shield} \u{1F6E1}`),u.length>0&&(d.add(m.id),this.drawSinglePreviewPill(h.sx,g,u.join(" "),"rgba(12, 26, 32, 0.90)",n.heal?"rgba(110, 231, 183, 0.92)":"rgba(125, 211, 252, 0.92)",n.heal?"#a7f3d0":"#bae6fd",18))}}for(let[p,m]of s){if(d.has(p))continue;let h=Ie(e.state,m.at.x,m.at.y,m.at.layerId),f=this.projectRef(e,m.at),g=f.tw*(h?.isBoss?1.62:h?.flying?1.48:1.24);this.drawSinglePreviewPill(f.sx,f.sy-g,`\u{1F525} -${m.dmg}`,"rgba(28, 14, 10, 0.90)","rgba(251, 146, 60, 0.92)","#fed7aa",17)}}drawSinglePreviewPill(e,t,a,n,i,o,s){let l=this.ctx,c=this.cam.zoom,d=Math.round(s*c),p=7*c,m=Math.round(6*c);l.save(),l.font=`800 ${Math.round(10.5*c)}px Inter, sans-serif`,l.textAlign="center",l.textBaseline="middle";let h=l.measureText(a).width+p*2;l.fillStyle=n,l.strokeStyle=i,l.lineWidth=1.2,l.beginPath(),l.roundRect(e-h/2,t,h,d,m),l.fill(),l.stroke(),l.fillStyle=o,l.fillText(a,e,t+d/2+.5),l.restore()}drawConsolidatedDamagePill(e,t,a,n){if(!n){this.drawSinglePreviewPill(e,t,`\u2694 ${a}`,"rgba(26, 14, 18, 0.90)","rgba(252, 165, 165, 0.92)","#fecaca",18);return}let i=this.ctx,o=this.cam.zoom,s=Math.round(18*o),l=7*o,c=Math.round(6*o);i.save(),i.font=`800 ${Math.round(10.5*o)}px Inter, sans-serif`,i.textBaseline="middle";let d=`${a} `,p=i.measureText(d).width,m=i.measureText(n).width,h=p+m,f=h+l*2,g=e-h/2;i.fillStyle="rgba(20, 16, 26, 0.92)",i.strokeStyle="rgba(250, 204, 21, 0.90)",i.lineWidth=1.2,i.beginPath(),i.roundRect(e-f/2,t,f,s,c),i.fill(),i.stroke(),i.textAlign="left",i.fillStyle="#fecaca",i.fillText(d,g,t+s/2+.5),i.fillStyle="#fde047",i.fillText(n,g+p,t+s/2+.5),i.restore()}render(e,t,a,n){let i=a*this.speedScale,o=i;this.hitstopT>0&&(this.hitstopT-=i,o=i*.14);let s=e.state.stage.theme,l=this.ctx,c=Nr[s]??Nr.morning,d=e.state.stage.paintedBackdrop;l.clearRect(0,0,this.width,this.height),this.atmosphere.update(i,n,s),this.vfx.update(o),this.camFxZoom*=Math.pow(.03,i),this.camFxX*=Math.pow(.04,i),this.camFxY*=Math.pow(.04,i),this.camFxZoom<5e-4&&(this.camFxZoom=0);let p=e.state.stage.skyBackgroundUrl,m=p&&this.bank.stageBgs[p]||this.bank.bg;if(m&&m.complete&&m.naturalWidth>0){let P=m.naturalWidth,M=m.naturalHeight,A=Math.max(this.width/P,this.height/M)*1.08,B=P*A,_=M*A,L=(this.width-B)/2+this.cam.panX*.08,N=(this.height-_)/2+this.cam.panY*.06;l.drawImage(m,L,N,B,_)}if(this.atmosphere.drawBehindBoard(l,this.width,this.height,n,s,this.cam.panX,this.cam.panY,!!d),l.save(),this.camFxZoom>5e-4&&(l.translate(this.width/2+this.camFxX,this.height/2+this.camFxY),l.scale(1+this.camFxZoom,1+this.camFxZoom),l.translate(-this.width/2,-this.height/2)),this.shakeT>0&&(this.shakeT-=i,l.translate((Math.random()-.5)*this.shakeMag*2,(Math.random()-.5)*this.shakeMag*2)),d){let P=d.imageUrl?this.bank.stageBgs[d.imageUrl]:null,M=Et(d,this.cam,this.width,this.height);if(P&&P.complete&&P.naturalWidth>0&&(l.save(),l.globalAlpha=d.floorOpacity??1,l.drawImage(P,M.x,M.y,M.w,M.h),l.restore()),d.waterfallSpot){let A=M.x+d.waterfallSpot.u*M.w,B=M.y+d.waterfallSpot.v*M.h,_=d.waterfallSpot.widthU*M.w;this.atmosphere.drawPaintedWaterfallFX(l,A,B,_,n)}}if(this.ambientSparkAcc+=i,this.ambientSparkAcc>=.22){this.ambientSparkAcc=0;let P=this.getStageTilesCached(e).tiles;for(let M of P){let A=_e(e.state,M.x,M.y,M.layerId||void 0);if(A==="barrel-explosive"&&Math.random()<.45){let B=this.project(e,M.x,M.y,M.elev,d?M.offsetZ:void 0);this.vfx.playAmbientBarrelSpark(B.sx+B.tw*.14,B.sy-B.tw*.56,this.cam.zoom)}else if(A==="shrine"&&Math.random()<.55){let B=this.project(e,M.x,M.y,M.elev,d?M.offsetZ:void 0);this.vfx.playShrineSpark(B.sx,B.sy-B.tw*.52,this.cam.zoom)}}}d||this.drawIslandUnderbelly(e,c);let h=e.getActive(),f=Pn.EMPTY_TILE_SET,g=Pn.EMPTY_TILE_SET,u=new Set,x=t.selectedSkillId?e.getActiveSkill(t.selectedSkillId):null;if(t.deployMode&&t.deployTiles)for(let P of t.deployTiles){let A=(We(e.state,P.x,P.y,P.layerId)?.layerId??P.layerId)||void 0;u.add(ve(P.x,P.y,A))}let y=!t.deployMode&&t.started&&!e.state.ended&&h&&h.team==="hero"&&!t.busy&&!t.autoMode,w="";if(y&&h){if(w=this.buildBattleStateSig(e,h),t.mode==="move"&&h.pm>0){if(w!==this.cachedReachSig){this.cachedReachSig=w;let P=e.getReachableForActive();this.cachedReachNodes=P;let M=new Set;for(let A of P)M.add(ve(A.x,A.y,A.layerId));this.cachedMoveSet=M}f=this.cachedMoveSet}else if(t.mode==="skill"&&x){let P=`${w}|${x.id}:${x.level}`;if(P!==this.cachedSkillTilesSig){this.cachedSkillTilesSig=P;let M=new Set;for(let A of e.getSkillTilesForActive(x.id))M.add(ve(A.x,A.y,A.layerId));this.cachedAtkSet=M}g=this.cachedAtkSet}}let E=y&&t.mode==="skill"&&x?t.pendingTargetTile??t.hoverTile:null,b=null;if(y&&t.mode==="skill"&&x&&E){let P=`${w}|${x.id}:${x.level}|${E.x},${E.y},${E.layerId??""}`;if(P!==this.lastHoverPreviewKey){this.lastHoverPreviewKey=P;let M=e.preview(x.id,E);this.cachedHoverPreview=M;let A=new Set;if(M?.valid)for(let B of M.affectedTiles)A.add(ve(B.x,B.y,B.layerId));this.cachedPreviewAffectedKeys=A}b=this.cachedHoverPreview}let I=e.state.gridSize,S=Math.sin(n*4.2),j=.5+Math.sin(n*4.6)*.5;if(d&&(this.vfx.drawDecals(l),this.vfx.drawBack(l)),d){let{buckets:P}=this.getStageTilesCached(e);for(let M=0;M<=(I-1)*2;M++){let A=P.get(M);if(A){for(let _ of A){let{x:L,y:N,elev:X,offsetZ:ee}=_,U=_.layerId||void 0,re=ve(L,N,U);if(f.has(re)&&this.drawPaintedTileQuad(e,L,N,X,"rgba(56, 152, 248, 0.34)","rgba(186, 230, 253, 0.96)",2.2*this.cam.zoom,.88+S*.025,!1,ee),g.has(re)&&x){let fe=x.kind==="heal"||x.kind==="buff"||x.kind==="transform",pe=x.kind==="leap";if(this.drawPaintedTileQuad(e,L,N,X,fe?"rgba(74, 222, 128, 0.32)":pe?"rgba(56, 189, 248, 0.32)":"rgba(220, 74, 68, 0.36)",fe?"rgba(187, 247, 208, 0.96)":pe?"rgba(186, 230, 253, 0.96)":"rgba(254, 202, 202, 0.96)",2.2*this.cam.zoom,.88+S*.025,!1,ee),h&&(x.kind==="damage"||x.kind==="dash")&&!(b?.valid&&this.cachedPreviewAffectedKeys.has(re))){let he=Ie(e.state,L,N,U);if(he&&he.team!==h.team){let Ce=ns({x:h.x,y:h.y},{x:he.x,y:he.y},he.facing),ae=Aa(e.state,h)>Aa(e.state,he);if(Ce.tag==="backstab"||ae){let xe=this.project(e,L,N,X,ee),pt=Ce.tag==="backstab"?"\u2605 COSTAS":"\u2191 ALT+";l.save(),l.font=`800 ${Math.round(9.5*this.cam.zoom)}px Inter, sans-serif`,l.textAlign="center",l.strokeStyle="rgba(16, 20, 32, 0.92)",l.lineWidth=3,l.strokeText(pt,xe.sx,xe.sy+xe.th*.34),l.fillStyle=Ce.tag==="backstab"?"#fde047":"#86efac",l.fillText(pt,xe.sx,xe.sy+xe.th*.34),l.restore()}}}}let oe=this.matchesTileRef(t.hoverTile,L,N,U),te=t.deployMode&&u.has(re);if(te){let fe=Ie(e.state,L,N,U),pe=!!(fe&&fe.team==="hero"&&t.selectedDeployHeroId===fe.id);this.drawPaintedTileQuad(e,L,N,X,oe?"rgba(254, 243, 199, 0.50)":"rgba(56, 189, 248, 0.34)",oe?"#ffffff":`rgba(254, 240, 138, ${.8+j*.2})`,(oe?2.8:2.2)*this.cam.zoom,.9+S*.02,!1,ee);let he=this.project(e,L,N,X,ee);this.drawDeployTileOverlay(he.sx,he.sy,he.tw,he.th,fe,pe,oe,n)}oe&&!te&&this.drawPaintedTileQuad(e,L,N,X,"rgba(255, 252, 224, 0.36)","#ffffff",2.4*this.cam.zoom,.92,!1,ee)}for(let _ of A){let L=_.layerId||void 0,N=_e(e.state,_.x,_.y,L);N&&this.drawProp(e,_.x,_.y,_.elev,N,n,_.offsetZ)}}let B=[];for(let _ of e.state.units){if(!_.alive&&!_.falling)continue;let L=this.ensureVisual(e,_);if(L.fallT>0){M===(I-1)*2&&B.push({u:_,sy:1/0});continue}if(Math.round(L.x)+Math.round(L.y)===M){let N=this.project(e,L.x,L.y,L.z,L.offZ);B.push({u:_,sy:N.sy})}}B.sort((_,L)=>_.sy-L.sy);for(let _ of B){let L=!!(t.deployMode&&t.selectedDeployHeroId===_.u.id);this.drawUnit(e,_.u,n,o,t.started,L)}}}else{for(let P=0;P<=(I-1)*2;P++)for(let M=0;M<I;M++){let A=P-M;if(A<0||A>=I)continue;let B=M,_=A,L=I-1;switch(this.cam.rotation){case 0:B=M,_=A;break;case 1:B=A,_=L-M;break;case 2:B=L-M,_=L-A;break;case 3:B=L-A,_=M;break}let N=e.getElev(B,_);if(N<0)continue;let X=`${B},${_}`;this.drawBlock(e,B,_,N,n,c);let ee=this.project(e,B,_,N);if(f.has(X)&&this.drawTileHighlight(ee.sx,ee.sy,ee.tw,ee.th,"rgba(56, 152, 248, 0.34)","rgba(186, 230, 253, 0.96)",S),g.has(X)&&x){let oe=x.kind==="heal"||x.kind==="buff"||x.kind==="transform",te=x.kind==="leap";this.drawTileHighlight(ee.sx,ee.sy,ee.tw,ee.th,oe?"rgba(74, 222, 128, 0.30)":te?"rgba(56, 189, 248, 0.30)":"rgba(220, 74, 68, 0.32)",oe?"rgba(187, 247, 208, 0.92)":te?"rgba(186, 230, 253, 0.92)":"rgba(254, 202, 202, 0.94)",S)}let U=!!(t.hoverTile&&t.hoverTile.x===B&&t.hoverTile.y===_),re=!!(t.deployMode&&u.has(X));if(re){let oe=Ie(e.state,B,_),te=!!(oe&&oe.team==="hero"&&t.selectedDeployHeroId===oe.id);this.drawTileHighlight(ee.sx,ee.sy,ee.tw,ee.th,U?"rgba(254, 243, 199, 0.50)":"rgba(56, 189, 248, 0.34)",U?"#ffffff":`rgba(254, 240, 138, ${.8+j*.2})`,S),this.drawDeployTileOverlay(ee.sx,ee.sy,ee.tw,ee.th,oe,te,U,n)}U&&!re&&this.drawTileHighlight(ee.sx,ee.sy,ee.tw,ee.th,"rgba(255, 250, 214, 0.38)","#ffffff",.4)}this.vfx.drawDecals(l),this.vfx.drawBack(l);for(let P=0;P<=(I-1)*2;P++){for(let M=0;M<I;M++){let A=P-M;if(A<0||A>=I)continue;let B=M,_=A,L=I-1;switch(this.cam.rotation){case 0:B=M,_=A;break;case 1:B=A,_=L-M;break;case 2:B=L-M,_=L-A;break;case 3:B=L-A,_=M;break}let N=e.getElev(B,_);if(N<0)continue;let X=_e(e.state,B,_);X&&this.drawProp(e,B,_,N,X,n)}for(let M of e.state.units){if(!M.alive&&!M.falling)continue;let A=this.ensureVisual(e,M),B=!!(t.deployMode&&t.selectedDeployHeroId===M.id);if(A.fallT>0){P===(I-1)*2&&this.drawUnit(e,M,n,o,t.started,B);continue}let _=Ts(Math.round(A.x),Math.round(A.y),I,this.cam.rotation);_.x+_.y===P&&this.drawUnit(e,M,n,o,t.started,B)}}}if(y&&t.mode==="move"&&h.pm>0&&t.hoverTile){let P=this.cachedReachNodes.find(M=>M.x===t.hoverTile.x&&M.y===t.hoverTile.y&&(!t.hoverTile.layerId||M.layerId===t.hoverTile.layerId));if(P&&P.path.length>1){let M=P.path.map(A=>{let B=this.projectRef(e,A);return{sx:B.sx,sy:B.sy}});Lr(l,M,n,this.cam.zoom)}}if(y&&t.mode==="skill"&&x&&h&&E&&(b&&this.drawKnockbackAndPreview(e,h,x,b,n),t.pendingTargetTile&&this.drawPendingTargetReticle(e,t.pendingTargetTile,n)),(t.started||t.deployMode)&&t.hoverTile&&e.getElev(t.hoverTile.x,t.hoverTile.y,t.hoverTile.layerId)>=0&&!t.busy){let P=this.projectRef(e,t.hoverTile),M=P.sy-12*this.cam.zoom+Math.sin(n*6)*2.5;l.fillStyle="#fffdf2",l.strokeStyle="#3b2e26",l.lineWidth=1,l.beginPath(),l.moveTo(P.sx,M),l.lineTo(P.sx-6*this.cam.zoom,M-7.5*this.cam.zoom),l.lineTo(P.sx+6*this.cam.zoom,M-7.5*this.cam.zoom),l.closePath(),l.fill(),l.stroke()}this.vfx.drawFront(l),l.restore(),this.atmosphere.drawInFrontOfBoard(l,this.width,this.height,n,s),this.vfx.drawScreenOverlay(l,this.width,this.height)}};T(Pn,"EMPTY_TILE_SET",new Set);var Si=Pn;var Fr="juno-shared-ui-css",ld=`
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
`;function rt(){if(typeof document>"u"||document.getElementById(Fr))return;let r=document.createElement("style");r.id=Fr,r.textContent=ld,document.head.appendChild(r)}function lt(r){let e=String(r??"").trim();return e?e.replace(/^(?:Fase|Stage)\s+\d+\s*[-:•]\s*/i,"").replace(/\s+v\d+(?:\.\d+)?$/i,"").trim()||e:""}function F(r){return String(r??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Va(r){if(r.setAttribute("closedby","any"),!("closedBy"in HTMLDialogElement.prototype)){let e=!1,t=a=>{let n=r.getBoundingClientRect();return a.clientX<n.left||a.clientX>n.right||a.clientY<n.top||a.clientY>n.bottom};r.addEventListener("pointerdown",a=>{e=t(a)}),r.addEventListener("pointerup",a=>{e&&t(a)&&r.close(),e=!1})}r.addEventListener("close",()=>{r.returnValue=""})}var zr="juno-skill-tooltip-css",Qe="junoSkillTooltip",Gr={physical:{label:"F\xEDsico",color:"#e2e8f0",bg:"rgba(100, 116, 139, 0.28)",border:"rgba(148, 163, 184, 0.45)"},light:{label:"Luz",color:"#fef08a",bg:"rgba(202, 138, 4, 0.26)",border:"rgba(250, 204, 21, 0.55)"},wind:{label:"Vento",color:"#86efac",bg:"rgba(22, 163, 74, 0.25)",border:"rgba(74, 222, 128, 0.5)"},fire:{label:"Fogo",color:"#fdba74",bg:"rgba(234, 88, 12, 0.28)",border:"rgba(251, 146, 60, 0.55)"},storm:{label:"Raio",color:"#93c5fd",bg:"rgba(37, 99, 235, 0.28)",border:"rgba(96, 165, 250, 0.55)"}},dd={single:"Alvo \xDAnico",cross:"Cruz",cross2:"Grande Cruz",global:"Global"},cd={human:"Humana",wolf:"Lobo",bear:"Urso"},pd=`
/* \u2500\u2500 Cr\xF4nicas de Juno: Hover Skill Tooltip \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
#${Qe} {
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
#${Qe}.compact {
  width: min(256px, calc(100vw - 16px));
  padding: 8px 10px;
  border-radius: 10px;
  box-shadow:
    0 12px 28px rgba(0, 0, 0, 0.74),
    inset 0 1px 0 rgba(255, 246, 214, 0.14);
}
#${Qe}.visible {
  opacity: 1;
  transform: translateY(0) scale(1);
}
#${Qe}.hidden {
  display: none;
}
.jst-head {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding-bottom: 8px;
  border-bottom: 1px solid rgba(223, 195, 125, 0.24);
}
#${Qe}.compact .jst-head {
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
#${Qe}.compact .jst-icon {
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
#${Qe}.compact .jst-name {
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
#${Qe}.compact .jst-lvl {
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
#${Qe}.compact .jst-badges {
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
#${Qe}.compact .jst-pill {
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
#${Qe}.compact .jst-specs {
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
#${Qe}.compact .jst-spec {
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
#${Qe}.compact .jst-desc {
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
#${Qe}.compact .jst-note {
  margin-top: 6px;
  padding: 4px 7px;
  font-size: 10px;
}

@media (prefers-reduced-motion: reduce) {
  #${Qe} {
    transition: none;
  }
}
`,ha=null,Bn=null,un=null,Vr=!1;function Ur(){if(typeof document>"u"||(rt(),document.getElementById(zr)))return;let r=document.createElement("style");r.id=zr,r.textContent=pd,document.head.appendChild(r)}function ud(){if(Ur(),ha&&ha.isConnected)return ha;let r=document.getElementById(Qe);if(r)return ha=r,r;let e=document.createElement("div");return e.id=Qe,e.className="hidden",e.setAttribute("role","tooltip"),e.setAttribute("aria-hidden","true"),document.body.appendChild(e),ha=e,Vr||(Vr=!0,window.addEventListener("blur",dt),window.addEventListener("scroll",dt,!0),window.addEventListener("keydown",t=>{t.key==="Escape"&&dt()},!0)),e}function md(r,e="#dfc37d"){let t=r.trim();return/^#[0-9a-fA-F]{3,8}$/.test(t)||/^(rgba?|hsla?)\(\s*[\d.,\s/%+-]+\)$/.test(t)?t:e}function hd(r,e){return r.isPassive?"Passiva":r.selfCastOnly&&e.maxRange===0?"Pr\xF3prio":e.minRange===e.maxRange?`Alc ${e.minRange}`:`Alc ${e.minRange}\u2013${e.maxRange}`}function fd(r,e,t){let a=[];r.isUltimate?a.push({text:"\u26A1 0 PA \u2022 100% F\xFAria",cls:"pa"}):r.isPassive?a.push({text:t?"\u25C8 Passiva":"\u25C8 Passiva (0 PA)",cls:"pa"}):a.push({text:`\u25C6 ${e.pa} PA`,cls:"pa"}),a.push({text:hd(r,e),cls:""});let n=dd[e.aoe??"single"];if(a.push({text:`\u25CE ${n}`,cls:""}),t||(r.requiresLine&&a.push({text:"Linha Reta",cls:""}),r.requiresLoS&&a.push({text:"Linha de Vis\xE3o",cls:""}),r.arcShot&&a.push({text:"Tiro em Arco",cls:""})),e.dmg&&a.push({text:`\u2694 ${e.dmg} Dano`,cls:"dmg"}),e.heal&&a.push({text:`\u271A +${e.heal} Cura`,cls:"heal"}),e.shield&&a.push({text:`\u{1F6E1} +${e.shield} Escudo`,cls:"shield"}),e.kb&&a.push({text:`\u21C4 Empurr\xE3o ${e.kb}`,cls:"kb"}),e.pull&&a.push({text:`\u{1FA9D} Puxa ${e.pull} tile${e.pull>1?"s":""}`,cls:"kb"}),e.summonProp==="barrel-explosive"&&a.push({text:"\u{1F6E2} Planta Barril",cls:"extra"}),e.grantPm&&a.push({text:`\xBB +${e.grantPm} PM`,cls:"extra"}),e.dmg||e.heal){let i=r.statType??(r.arcShot&&r.element==="wind"?"rangedAtk":r.element==="physical"?"atk":"matk"),o=i==="atk"?"\u2694 Escala: ATK (FOR)":i==="rangedAtk"?"\u{1F3F9} Escala: DIST (DES)":i==="adaptive"?"\u2726 Adaptativo (Maior ATK/MATK/DIST)":i==="hybrid"?"\u2726 H\xEDbrido (70% Maior ATK/MATK)":"\u2726 Escala: MATK (INT)";a.push({text:o,cls:"extra"})}return e.appliesVulnerable&&a.push({text:`\u26A0 Vulner\xE1vel (${e.appliesVulnerable}t)`,cls:"extra"}),e.appliesBurn&&a.push({text:`\u{1F525} Queimadura (${e.appliesBurn}t)`,cls:"kb"}),e.cleanseBurn&&a.push({text:"\u2728 Purifica",cls:"heal"}),e.bonusVsFlying&&a.push({text:`\u2726 +${Math.round(e.bonusVsFlying*100)}% vs Voador`,cls:"extra"}),e.transformsTo&&a.push({text:`Forma ${cd[e.transformsTo]}`,cls:"extra"}),e.dmgReductionPct&&a.push({text:`\u{1F6E1} -${e.dmgReductionPct}% Dano`,cls:"shield"}),e.turnStartShield&&a.push({text:`\u{1F6E1} +${e.turnStartShield} Esc/t`,cls:"shield"}),e.collisionBonusPct&&a.push({text:`\u{1F4A5} +${e.collisionBonusPct}% Colis\xE3o`,cls:"kb"}),e.extraElevPct&&a.push({text:`\u26F0 +${e.extraElevPct}% Terreno Alto`,cls:"extra"}),e.extraBackstabPct&&a.push({text:`\u{1F5E1} +${e.extraBackstabPct}% Costas`,cls:"extra"}),e.extraRangeHigh&&a.push({text:`\u{1F3AF} +${e.extraRangeHigh} Alc Alto`,cls:"extra"}),e.auraHeal&&a.push({text:`\u2740 Aura +${e.auraHeal} HP`,cls:"heal"}),e.auraShield&&a.push({text:`\u2740 Aura +${e.auraShield} Esc`,cls:"shield"}),e.auraVsFlyingPct&&a.push({text:`\u2726 +${e.auraVsFlyingPct}% vs Voador`,cls:"extra"}),e.beastBonusDmgPct&&a.push({text:`\u{1F43A} +${e.beastBonusDmgPct}% Bestial`,cls:"extra"}),a}function gd(r,e){return r.context?r.context:e?.closest("#skillMenu, #bottomRightHud")?"battle":"sheet"}function bd(r,e,t){let{skill:a,level:n,equipped:i,note:o}=e,s=t==="battle",l=n>=1?Math.min(3,Math.floor(n)):0,c=l>=1?l-1:0,d=a.levels[c],p=Gr[a.element]??Gr.physical;r.classList.toggle("compact",s),r.textContent="",r.style.setProperty("--jst-accent",md(a.color));let m=document.createElement("div");m.className="jst-head";let h=document.createElement("div");h.className="jst-icon",h.textContent=a.icon;let f=document.createElement("div");f.className="jst-head-meta";let g=document.createElement("div");g.className="jst-title-row";let u=document.createElement("div");u.className="jst-name",u.textContent=a.name;let x=document.createElement("span");x.className=`jst-lvl ${l===0?"unlearned":""}`,x.textContent=s?`Lv ${Math.max(1,l)}`:l>0?`Lv ${l}/3`:"Lv 0/3",g.append(u,x);let y=document.createElement("div");y.className="jst-badges";let w=document.createElement("span");a.isUltimate?(w.className="jst-pill kind-ult",w.textContent="Arte Suprema"):a.isPassive?(w.className="jst-pill kind-passive",w.textContent="Passiva"):(w.className="jst-pill kind-active",w.textContent="Ativa");let E=document.createElement("span");if(E.className="jst-pill",E.textContent=p.label,E.style.color=p.color,E.style.background=p.bg,E.style.borderColor=p.border,y.append(w,E),!s&&i){let S=document.createElement("span");S.className="jst-pill equipped",S.textContent="\u2713 Equipada",y.appendChild(S)}f.append(g,y),m.append(h,f),r.appendChild(m);let b=document.createElement("div");b.className="jst-specs";for(let S of fd(a,d,s)){let j=document.createElement("span");j.className=`jst-spec ${S.cls}`.trim(),j.textContent=S.text,b.appendChild(j)}r.appendChild(b);let I=document.createElement("p");if(I.className="jst-desc",I.textContent=a.desc,r.appendChild(I),!s){let S=document.createElement("div");S.className="jst-levels",a.levels.forEach((j,P)=>{let M=P+1,A=document.createElement("div");A.className=`jst-lvl-row ${l===M?"current":""}`;let B=document.createElement("span");B.className="jst-lvl-tag",B.textContent=`Lv ${M}`;let _=document.createElement("span");_.textContent=j.summary,A.append(B,_),S.appendChild(A)}),r.appendChild(S)}if(o){let S=document.createElement("div");S.className="jst-note",S.textContent=o,r.appendChild(S)}}function yd(r,e){let t=e.getBoundingClientRect(),a=window.innerWidth,n=window.innerHeight,i=8,o=10;r.style.left="0px",r.style.top="0px";let s=r.getBoundingClientRect(),l=s.width,c=s.height,d=t.left+(t.width-l)/2,p=t.top-c-o;if(p<i){let m=t.bottom+o;m+c<=n-i?p=m:t.left-l-o>=i?(d=t.left-l-o,p=t.top+(t.height-c)/2):t.right+o+l<=a-i?(d=t.right+o,p=t.top+(t.height-c)/2):p=m}d=Math.max(i,Math.min(a-l-i,d)),p=Math.max(i,Math.min(n-c-i,p)),r.style.left=`${Math.round(d)}px`,r.style.top=`${Math.round(p)}px`}function Wr(){Bn!==null&&(window.clearTimeout(Bn),Bn=null)}function dt(){Wr(),un=null,ha&&(ha.classList.remove("visible","compact"),ha.classList.add("hidden"),ha.setAttribute("aria-hidden","true"))}function An(r,e,t=1e3){Ur();let a=()=>{dt(),un=r;let i=Math.max(0,t);Bn=window.setTimeout(()=>{if(Bn=null,un!==r||!r.isConnected)return;let o=e();if(!o)return;let s=ud(),l=gd(o,r);bd(s,o,l),s.classList.remove("hidden"),s.setAttribute("aria-hidden","false"),yd(s,r),requestAnimationFrame(()=>{un===r&&!s.classList.contains("hidden")&&s.classList.add("visible")})},i)},n=()=>{un===r?dt():Wr()};return r.addEventListener("mouseenter",a),r.addEventListener("mouseleave",n),r.addEventListener("pointerdown",n),r.addEventListener("click",n),()=>{r.removeEventListener("mouseenter",a),r.removeEventListener("mouseleave",n),r.removeEventListener("pointerdown",n),r.removeEventListener("click",n),un===r&&dt()}}var vd=[{id:"aggressive",icon:"\u2694",label:"Agressivo \u2014 foco total em dano e finaliza\xE7\xF5es"},{id:"tactical",icon:"\u{1F3AF}",label:"T\xE1tico \u2014 busca altitude, flanqueamento e abismo"},{id:"guardian",icon:"\u{1F6E1}",label:"Guardi\xE3o \u2014 protege aliados e usa escudos"},{id:"support",icon:"\u271A",label:"Suporte \u2014 prioriza cura, buffs e dist\xE2ncia segura"}],xd={stone:"Calc\xE1rio",grass:"Grama Dourada",sand:"Lajota Antiga",water:"Riacho (2 PM)",bridge:"Ponte (1 PM)",abyss:"Abismo"};function V(r){return document.getElementById(r)}var ki=class{constructor(e){T(this,"toastTimer",null);T(this,"lastCardUnitId",null);T(this,"lastCardHp",-1);T(this,"lastTargetUnitId",null);T(this,"lastTargetHp",-1);T(this,"lastTurnRibbonSig","");T(this,"lastSkillMenuSig","");T(this,"lastAutoRoleSig","");T(this,"skillTooltipDisposers",[]);T(this,"ultTooltipData",null);T(this,"cb");this.cb=e,V("openTreeEndBtn").onclick=()=>this.cb.onOpenSquadFromEnd(),V("openMapEndBtn").onclick=()=>this.cb.onOpenWorldMap(),V("restartBtn").onclick=()=>this.cb.onResetStage(),V("nextStageBtn").onclick=()=>this.cb.onNextStage();let t=V("hudMenuBtn"),a=V("hudMenuPopover"),n=V("hudMenuWrap");t.onclick=i=>{i.stopPropagation();let o=a.classList.contains("hidden");a.classList.toggle("hidden",!o),t.classList.toggle("open",o),t.setAttribute("aria-expanded",String(o))},V("menuResetBtn").onclick=()=>{this.closeHudMenu(),this.cb.onResetStage()},V("musicBtn").onclick=()=>this.cb.onToggleMusic(),V("muteBtn").onclick=()=>this.cb.onToggleMute(),V("autoRolesBtn").onclick=()=>{this.closeHudMenu(),this.cb.onToggleRolePanel()},V("helpBtn").onclick=()=>{this.closeHudMenu(),this.cb.onToggleHelp()},V("menuMapBtn").onclick=()=>{this.closeHudMenu(),this.cb.onOpenWorldMap()},V("autoBtn").onclick=()=>this.cb.onToggleAuto(),V("autoRoleCloseBtn").onclick=()=>this.cb.onToggleRolePanel(),V("speedBtn").onclick=()=>this.cb.onToggleSpeed(),V("rotLeftBtn").onclick=()=>this.cb.onRotate(-1),V("rotRightBtn").onclick=()=>this.cb.onRotate(1),V("actionBtn").onclick=()=>this.cb.onToggleSkills(),V("ultBtn").onclick=()=>this.cb.onTriggerUltimate(),V("ultConfirmBtn").onclick=()=>this.cb.onConfirmUltimate(),V("ultCancelBtn").onclick=()=>this.cb.onCancelUltimate(),V("returnBtn").onclick=()=>this.cb.onReturnOrPass(),An(V("ultBtn"),()=>this.ultTooltipData,1e3),document.addEventListener("click",i=>{if(!a.classList.contains("hidden")){let o=i.target;n.contains(o)||this.closeHudMenu()}}),window.addEventListener("keydown",i=>{i.key==="Escape"&&!a.classList.contains("hidden")&&(i.preventDefault(),i.stopPropagation(),this.closeHudMenu())},!0)}closeHudMenu(){let e=document.getElementById("hudMenuPopover"),t=document.getElementById("hudMenuBtn");e?.classList.add("hidden"),t?.classList.remove("open"),t?.setAttribute("aria-expanded","false")}updateTitlePointsBadge(e){let t=document.getElementById("endPtsBadge");if(!t)return;let a=Object.values(e.save.heroes).reduce((n,i)=>n+i.skillPoints+(i.statPoints??0),0);a>0?(t.textContent=`${a} pts`,t.classList.remove("hidden")):t.classList.add("hidden")}setDialogueHidden(e){document.body.classList.toggle("dialogue-active",e)}hideTargetHUD(){let e=document.getElementById("targetHud");e&&(e.classList.add("hidden"),e.classList.remove("preview-docked")),this.lastTargetUnitId=null,this.lastTargetHp=-1}showBattleHUD(e){V("topLeftHud").classList.toggle("hidden",!e),V("turnRibbon").classList.toggle("hidden",!e),V("bottomLeftHud").classList.toggle("hidden",!e),V("bottomRightHud").classList.toggle("hidden",!e),e||(this.closeHudMenu(),this.clearSkillMenuTooltips(),this.ultTooltipData=null,this.lastTurnRibbonSig="",this.lastSkillMenuSig="",this.lastAutoRoleSig="",this.lastCardUnitId=null,this.lastCardHp=-1,dt(),V("skillMenu").classList.add("hidden"),V("skillMenu").innerHTML="",V("ultConfirmBar").classList.add("hidden"),V("autoRolePanel").classList.add("hidden"),this.hideTargetHUD())}renderAutoRolePanel(e,t){let a=V("autoRolePanel");if(!t.started||!t.showRolePanel){a.classList.add("hidden");return}a.classList.remove("hidden");let n=Object.keys(e.save.heroes??{}),i=n.map(s=>{let l=e.getHeroClass(s),c=e.save.heroes[s]?.aiRole??da[s]??"tactical";return`${s}:${l.portrait}:${l.shortName}:${c}`}).join("|");if(i===this.lastAutoRoleSig)return;this.lastAutoRoleSig=i;let o=V("autoRoleRows");o.innerHTML="";for(let s of n){let l=e.getHeroClass(s),c=e.save.heroes[s]?.aiRole??da[s]??"tactical",d=document.createElement("div");d.className="ar-row",d.innerHTML=`
        <div class="ar-hero">
          <img src="${bt[l.portrait]}" alt="${l.name}" />
          <span>${l.shortName}</span>
        </div>
        <div class="ar-roles"></div>
      `;let p=d.querySelector(".ar-roles");for(let m of vd){let h=document.createElement("button");h.type="button",h.className=`ar-chip ${c===m.id?"active":""}`,h.textContent=m.icon,h.title=m.label,h.onclick=()=>this.cb.onSetHeroAIRole(s,m.id),p.appendChild(h)}o.appendChild(d)}}hideEndModal(){dt(),V("endModal").classList.add("hidden")}showEndModal(e,t,a,n=!1){dt(),V("ultConfirmBar").classList.add("hidden");let i=e.state.winner==="hero";V("endIcon").textContent=i?"\u{1F3C6}":"\u{1F480}",V("endTitle").textContent=i?"Vit\xF3ria em Juno!":"Derrota no Penhasco",V("endSubtitle").textContent=i?n?`Fase customizada "${e.state.stage.name}" conclu\xEDda!`:t+1<a?`Fase ${t+1} conclu\xEDda! Distribua pontos antes do pr\xF3ximo plat\xF4.`:"Voc\xEA conquistou os c\xE9us de Juno e derrotou a Matriarca!":"Use altitude, pontes, barris explosivos e o abismo a seu favor.",V("statTurns").textContent=String(e.state.turnNumber),V("statFalls").textContent=String(e.state.fallKills),V("statColl").textContent=String(e.state.collisionDamageTotal),V("statBarrels").textContent=String(e.state.barrelExplosions);let o=Qn(e.state),s=V("endRankWrap");if(i){s.classList.remove("hidden");let p=V("endRankMedal");p.textContent=o.rank,p.className=`rank-medal ${o.rank}`,V("endRankLabel").textContent=o.label;let m=V("endRankBadges");m.innerHTML="";for(let h of o.highlights){let f=document.createElement("span");f.className="rank-badge",f.textContent=h,m.appendChild(f)}}else s.classList.add("hidden");let l=V("xpSummaryList");l.innerHTML="";for(let p of e.getBattleXpSummaries()){let m=document.createElement("div");m.className="xp-row",m.innerHTML=`
        <img src="${bt[p.sprite]}" alt="${p.name}" />
        <div class="xp-row-meta">
          <div class="xp-row-name">${p.name} <span>Nvl ${p.newLevel}</span></div>
          <div class="xp-row-gain">+${p.xpGained} XP ${p.levelsGained>0?`<strong class="lvl-pill">\u2191 +${p.levelsGained} pt</strong>`:""}</div>
        </div>
      `,l.appendChild(m)}let c=V("lootSummaryList");if(c.innerHTML="",i){let p=e.getLastBattleLoot();if(p.gold>0||p.equipment.length>0||p.cards.length>0){let h=document.createElement("div");if(h.className="loot-head",h.innerHTML=`
          <span>Esp\xF3lios da Vit\xF3ria</span>
          ${p.gold>0?`<span class="loot-gold-pill">\u{1FA99} +${p.gold} Ouro</span>`:""}
        `,c.appendChild(h),p.equipment.length>0||p.cards.length>0){let f=document.createElement("div");f.className="loot-items";for(let g of p.equipment){let u=ot[g.defId],x=jt[g.rarity],y=Dt[g.rarity],w=document.createElement("span");w.className="loot-chip",w.style.setProperty("--loot-col",x),w.innerHTML=`<span>${u?`${u.icon} ${u.name}`:g.defId}</span><span class="loot-chip-rarity">(${y})</span>`,f.appendChild(w)}for(let g of p.cards){let u=Xe[g],x=document.createElement("span");x.className="loot-chip",x.style.setProperty("--loot-col",u?.accent??"#e9d5ff"),x.innerHTML=`<span>\u{1F0CF} ${u?u.name:g}</span>`,f.appendChild(x)}c.appendChild(f)}c.classList.remove("hidden")}else c.classList.add("hidden")}else c.classList.add("hidden");this.updateTitlePointsBadge(e),V("nextStageBtn").classList.toggle("hidden",!(i&&!n&&t+1<a)),V("endModal").classList.remove("hidden")}toast(e,t=2100){let a=V("combatToast");a.textContent=e,a.classList.remove("hidden"),this.toastTimer!==null&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>a.classList.add("hidden"),t)}update(e,t){if(!t.started)return;V("turnNum").textContent=`${String(e.state.turnNumber).padStart(2,"0")}/${e.state.stage.turnLimit}`;let a=lt(e.state.stage.name);V("stageBadge").textContent=e.state.stage.number===99?`\u2605 ${a||e.state.stage.name}`:a||`Fase ${t.stageIndex+1}`,V("autoLabel").textContent=t.autoMode?"Auto":"Manual",V("autoBtn").classList.toggle("auto-on",t.autoMode),this.renderAutoRolePanel(e,t),V("musicIcon").textContent=t.musicMuted?"\u{1F507}":"\u266B";let n=V("musicState");n.textContent=t.musicMuted?"Mutada":"Ligada",n.classList.toggle("muted",t.musicMuted),V("muteIcon").textContent=t.muted?"\u{1F507}":"\u{1F50A}";let i=V("muteState");i.textContent=t.muted?"Mudo":"Ligado",i.classList.toggle("muted",t.muted),V("speedBtn").textContent=t.fastMode?"2\xD7":"1\xD7",V("speedBtn").classList.toggle("speed-on",t.fastMode);let o=!!e.state.stage.paintedBackdrop,s=V("rotLeftBtn"),l=V("rotRightBtn");s.classList.toggle("hidden",o),l.classList.toggle("hidden",o),s.disabled=o,l.disabled=o,this.updateTileInfo(e,t);let c=V("turnRibbon"),d=e.getTurnRibbon(6),p=d.map((M,A)=>`${M.id}:${M.sprite}:${A===0?1:0}`).join("|");p!==this.lastTurnRibbonSig&&(this.lastTurnRibbonSig=p,c.innerHTML="",d.forEach((M,A)=>{let B=document.createElement("div");B.className=`ct-chip ${M.team} ${A===0?"active":""}`,B.title=`${M.name} (Vel ${M.spd})`,B.innerHTML=`<img src="${bt[M.sprite]}" alt="${M.name}" />`,c.appendChild(B)}));let m=e.getActive();if(!m)return;let h=V("cardPortrait");h.src=bt[m.sprite],h.alt=m.name,V("cardEmblem").style.background=m.emblemBg,V("cardEmblemIcon").textContent=m.emblem;let f=m.classId==="druid"?m.druidForm==="wolf"?" \u2022 \u{1F43A} Lobo":m.druidForm==="bear"?" \u2022 \u{1F43B} Urso":" \u2022 \u{1F33F}":"";V("cardName").textContent=`${m.name}${f}`,V("cardLvl").textContent=`Nvl ${m.lvl}`,V("cardHpText").textContent=`${m.hp}/${m.maxHp}`,V("cardShieldText").textContent=m.statuses.shield>0?`+${m.statuses.shield}`:"",V("cardPmText").textContent=`PM ${m.pm} \u2022 Salto ${m.jump}`;let g=Math.max(0,m.hp/m.maxHp*100);V("cardHpBar").style.width=`${g}%`;let u=V("cardHpGhost");if(this.lastCardUnitId!==m.id)u.style.transition="none",u.style.width=`${g}%`,u.offsetWidth,u.style.transition="";else if(u.style.width=`${g}%`,m.hp<this.lastCardHp){let M=document.querySelector(".unit-card");M&&(M.classList.remove("hud-shake"),M.offsetWidth,M.classList.add("hud-shake"))}this.lastCardUnitId=m.id,this.lastCardHp=m.hp,V("cardShieldBar").style.width=`${Math.min(100,m.statuses.shield/m.maxHp*100)}%`,this.renderStatusRow(V("cardStatusRow"),m);let x=V("cardPaDiamonds");x.innerHTML="";for(let M=0;M<m.maxPa;M++){let A=document.createElement("span");A.className=`pa-gem ${M<m.pa?"on":""}`,x.appendChild(A)}let y=m.team==="hero"&&!t.busy&&!t.autoMode&&!e.state.ended,w=y&&e.canUndoMove()&&t.mode==="move"&&!t.showSkills;V("actionBtn").disabled=!y,V("actionBtn").classList.toggle("active",y&&(t.showSkills||t.mode==="skill"));let E=Math.max(0,Math.min(100,Math.round(e.getFury()))),b=V("ultBtn"),I=e.getActiveUltimate(),S=m.team==="hero"&&!!I;if(b.classList.toggle("hidden",!S),S&&I){let M=y&&E>=100;b.style.setProperty("--fury",`${E}%`),b.classList.toggle("ready",M),b.classList.toggle("enemy-wait",!y&&!M),b.disabled=!1,b.setAttribute("aria-disabled",String(!M)),V("ultPct").textContent=M?"PRONTA!":`${E}%`;let A=e.getSkillDef(I.id);this.ultTooltipData=A?{skill:A,level:I.level,equipped:!0,context:"battle",note:E>=100?"F\xFAria 100% \u2014 clique ou aperte U para abrir o preview da Suprema":`F\xFAria: ${E}/100% (Atalho U)`}:null,b.removeAttribute("title")}else this.ultTooltipData=null,b.classList.remove("ready","enemy-wait");V("returnBtn").disabled=!y,t.mode==="skill"||t.showSkills?(V("returnLabel").textContent="Voltar",V("returnIcon").textContent="\u21A9"):w?(V("returnLabel").textContent="Desfazer",V("returnIcon").textContent="\u21B6"):(V("returnLabel").textContent="Passar",V("returnIcon").textContent="\u23ED");let j=V("skillMenu"),P=!j.classList.contains("hidden");if(y&&t.showSkills){j.classList.remove("hidden");let M=m.skills.map(B=>({sid:B,sk:e.getActiveSkill(B)})),A=`${m.id}|form=${m.druidForm??""}|pa=${m.pa}|sel=${t.selectedSkillId??""}|sk=${M.map(({sid:B,sk:_})=>_?`${_.id}:${_.level}:${_.pa}`:`${B}:-`).join(",")}`;if(A!==this.lastSkillMenuSig){this.lastSkillMenuSig=A,this.clearSkillMenuTooltips(),j.innerHTML="";let B=0;if(M.forEach(({sid:_,sk:L},N)=>{if(!L)return;B++;let X=this.makeSkillButton(L,m,t.selectedSkillId===_,N+1),ee=e.getSkillDef(L.id);if(ee){let U=m.pa<L.pa?`PA insuficiente (${m.pa}/${L.pa} PA)`:void 0,re=An(X,()=>({skill:ee,level:L.level,equipped:!0,context:"battle",note:U}),1e3);this.skillTooltipDisposers.push(re)}j.appendChild(X)}),B===0){let _=document.createElement("div");_.className="soc-glass",_.style.cssText="padding:8px 14px;border-radius:10px;font-size:12px;",_.textContent="Nenhuma habilidade ativa desbloqueada.",j.appendChild(_)}}}else P&&dt(),j.classList.add("hidden"),(this.lastSkillMenuSig!==""||this.skillTooltipDisposers.length>0)&&(this.lastSkillMenuSig="",this.clearSkillMenuTooltips(),j.innerHTML="");this.updateTargetHUD(e,t),this.updateUltConfirmBar(e,t)}clearSkillMenuTooltips(){for(let e of this.skillTooltipDisposers)e();this.skillTooltipDisposers=[]}updateTileInfo(e,t){let a=V("tileInfo");if(t.hoverTile){let{x:n,y:i,layerId:o}=t.hoverTile,s=e.getElev(n,i,o);if(s>=0){let l=ts(e.state,n,i,o),c=xd[e.getTerrain(n,i,o)]??"Pedra",d=e.getProp(n,i,o),p=l?" \u2022 Bloqueado":d==="barrel-explosive"?" \u2022 Barril Explosivo":d==="shrine"?" \u2022 Santu\xE1rio (+12 HP)":d==="crate"?" \u2022 Caixa Destrut\xEDvel":"";a.textContent=`${c} \u2022 Elev ${s}${p}`}else a.textContent="Abismo (Ring-Out!)"}else{let n=!!e.getActiveUltimate();a.textContent=n?"A: Skills \u2022 U: Suprema \u2022 Z: Desfazer \u2022 H: Guia":"A: Skills \u2022 Espa\xE7o: Passar \u2022 Z: Desfazer \u2022 H: Guia"}}renderStatusRow(e,t){let a=[];t.statuses.shield>0&&a.push(`<span class="st-pill shd">\u{1F6E1} ${t.statuses.shield}</span>`),t.statuses.burn>0&&a.push(`<span class="st-pill burn">\u{1F525} Queima ${t.statuses.burn}t</span>`),t.statuses.vulnerable>0&&a.push(`<span class="st-pill vuln">\u26A0 Vuln ${t.statuses.vulnerable}t</span>`),t.flying&&a.push('<span class="st-pill fly">\u2726 Voador</span>'),e.innerHTML=a.join("")}makeSkillButton(e,t,a,n){let i=document.createElement("button");i.type="button",i.className=`soc-skill-pill ${a?"active":""}`;let o=t.pa<e.pa;i.disabled=!1,i.setAttribute("aria-disabled",String(o));let s=[];return e.kb&&s.push(`<span class="badge kb">\u21C4 KB${e.kb}</span>`),(e.aoe==="cross"||e.aoe==="cross2"||e.aoe==="global")&&s.push('<span class="badge aoe">AoE</span>'),e.element==="light"&&s.push('<span class="badge light">Luz</span>'),i.innerHTML=`
      <span class="sk-icon">${e.icon}</span>
      <span class="sk-meta">
        <span class="sk-name">[${n}] ${e.name} <em class="sk-lvl-em">Lv${e.level}</em></span>
        <span class="sk-sub">${e.pa} PA \u2022 Alc ${e.minRange}\u2013${e.maxRange}</span>
      </span>
      <span class="sk-badges">${s.join("")}</span>
    `,i.onclick=()=>{t.pa<e.pa||this.cb.onSelectSkill(e.id)},i}updateTargetHUD(e,t,a=!1){let n=V("targetHud");if(!t.started&&!a){this.hideTargetHUD();return}let i=!t.started&&a,o=null;if(t.hoverTile){let m=e.getUnitAt(t.hoverTile.x,t.hoverTile.y,t.hoverTile.layerId);m&&m.alive&&m.team==="enemy"&&(o=m)}if(!o&&!i&&(o=e.getBoss()),!o){this.hideTargetHUD();return}n.classList.toggle("preview-docked",i),V("targetLvl").textContent=`Nvl ${o.lvl}`,V("targetName").textContent=o.name,V("targetHpText").textContent=`${o.hp}/${o.maxHp} HP`;let s=Math.max(0,o.hp/o.maxHp*100);V("targetHpBar").style.width=`${s}%`;let l=V("targetHpGhost");if(this.lastTargetUnitId!==o.id)l.style.transition="none",l.style.width=`${s}%`,l.offsetWidth,l.style.transition="";else if(l.style.width=`${s}%`,o.hp<this.lastTargetHp){let m=n.querySelector(".target-inner");m&&(m.classList.remove("hud-shake"),m.offsetWidth,m.classList.add("hud-shake"))}this.lastTargetUnitId=o.id,this.lastTargetHp=o.hp,this.renderStatusRow(V("targetStatusRow"),o),V("targetType").textContent=`${o.role} \u2022 Salto ${o.jump}`,V("targetPortrait").src=bt[o.sprite];let c="",d=e.getActive(),p=t.pendingTargetTile??t.hoverTile;if(d&&d.team==="hero"&&t.mode==="skill"&&t.selectedSkillId&&p){let m=e.preview(t.selectedSkillId,p);if(m&&m.valid){let h=m.knockbacks.find(u=>u.targetId===o.id&&u.outcome==="ringout"),f=m.triggersBarrel,g=m.chainBarrelTiles?.length??0;if(h)c="\u{1F480} QUEDA NO ABISMO!";else if(f)c=g>1?`\u{1F525} CADEIA x${g} + ~${m.dmg??0}`:`\u{1F525} EXPLOS\xC3O + ~${m.dmg??0}`;else if(m.dmg){let u=[];m.facingTag==="backstab"?u.push("COSTAS!"):m.facingTag==="flank"&&u.push("FLANCO"),m.elevModPct>0&&u.push(`ALT+${m.elevModPct}%`),m.lightBonus&&u.push("LUZ\u2605"),c=`Prev: -${m.dmg}${u.length?" \u2022 "+u.join(" "):""}`}}}V("targetPreview").textContent=c,n.classList.remove("hidden")}updateUltConfirmBar(e,t){let a=V("ultConfirmBar"),n=e.getActive(),i=!!(n&&n.team==="hero"&&!t.busy&&!t.autoMode&&!e.state.ended),o=i&&t.mode==="skill"&&t.selectedSkillId?e.getActiveSkill(t.selectedSkillId):null;if(!i||!n||!o?.isUltimate){a.classList.add("hidden");return}let s=V("ultConfirmText"),l=V("ultConfirmStats"),c=V("ultConfirmBtn"),d=V("ultCancelBtn");if(!t.pendingTargetTile){s.textContent=`${o.icon} ${o.name} \u2014 Selecionar Alvo`,l.innerHTML='<span class="ucb-chip warn">\u2600 Escolha o tile alvo no mapa para visualizar o alcance/dano da Suprema</span>',c.classList.add("hidden"),d.textContent="\u2715 Cancelar (Esc)",a.classList.remove("hidden");return}let p=e.preview(o.id,t.pendingTargetTile),m=p?.affectedTiles??[t.pendingTargetTile],h=new Set,f=new Set;for(let I of m){let S=e.getUnitAt(I.x,I.y,I.layerId);!S||!S.alive||(S.team==="enemy"?h.add(S.id):S.team==="hero"&&f.add(S.id))}let g=o.kind==="heal"||o.kind==="buff";if(!g&&p?.chainHitTargets)for(let I of p.chainHitTargets){let S=e.state.units.find(j=>j.id===I.unitId&&j.alive);S&&S.team==="enemy"&&h.add(S.id)}let u=p?p.knockbacks.filter(I=>I.outcome==="ringout").length:0,x=!!(p&&(p.triggersBarrel||p.knockbacks.some(I=>I.outcome==="barrel-boom"))),y=0;if(g&&o.kb){let I=oa(n,o),S={x:n.x,y:n.y,layerId:n.layerId};for(let j of e.state.units)if(!(!j.alive||j.team!=="enemy")&&Ne(n.x,n.y,j.x,j.y)<=2){y++;let P=At(e.state,S,j,I,n);P.outcome==="ringout"&&u++,P.outcome==="barrel-boom"&&(x=!0)}}let w=g?y:h.size,E=g||(o.shield||o.heal)?f.size:0;s.textContent=`${o.icon} ${o.name}`;let b=[];if(w>0&&b.push(`<span class="ucb-chip enemy">\u2694 ${w} inimigo${w>1?"s":""}</span>`),E>0){let I=o.heal&&o.shield?"\u{1F49A}\u{1F6E1}":o.shield?"\u{1F6E1}":"\u{1F49A}",S=o.heal?"curado":"escudado";b.push(`<span class="ucb-chip ally">${I} ${E} aliado${E>1?"s":""} ${S}${E>1?"s":""}</span>`)}u>0&&b.push(`<span class="ucb-chip warn">\u{1F480} RING-OUT!${u>1?` \xD7${u}`:""}</span>`),x&&b.push('<span class="ucb-chip warn">\u{1F525} EXPLOS\xC3O!</span>'),b.length===0&&b.push(`<span class="ucb-chip">\xC1rea: ${m.length} tiles (0 alvos no alcance)</span>`),l.innerHTML=b.join(""),c.classList.remove("hidden"),d.textContent="\u2715 Cancelar",a.classList.remove("hidden")}};var Kr="juno-title-screen-css",wi="titleScreenOverlay",Sd=[{left:"12%",top:"76%",size:4,delay:"0s",dur:"7.5s",dx:"18px"},{left:"22%",top:"84%",size:3,delay:"1.2s",dur:"8.8s",dx:"-14px"},{left:"31%",top:"70%",size:5,delay:"2.6s",dur:"7.2s",dx:"22px"},{left:"39%",top:"88%",size:3,delay:"0.7s",dur:"9.4s",dx:"-10px"},{left:"46%",top:"78%",size:4,delay:"3.1s",dur:"8.1s",dx:"16px"},{left:"54%",top:"82%",size:3,delay:"1.8s",dur:"7.9s",dx:"-18px"},{left:"61%",top:"73%",size:5,delay:"0.4s",dur:"8.5s",dx:"14px"},{left:"68%",top:"86%",size:4,delay:"2.9s",dur:"9.1s",dx:"-20px"},{left:"77%",top:"74%",size:3,delay:"1.5s",dur:"7.6s",dx:"12px"},{left:"85%",top:"82%",size:4,delay:"3.7s",dur:"8.4s",dx:"-16px"},{left:"18%",top:"52%",size:3,delay:"4.1s",dur:"9.6s",dx:"14px"},{left:"73%",top:"54%",size:3,delay:"2.2s",dur:"8.9s",dx:"-12px"}],kd=`
/* \u2500\u2500 Cr\xF4nicas de Juno: Title Screen (Tactics Ogre Reborn inspired) \u2500\u2500\u2500\u2500\u2500 */
#${wi} {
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
#${wi}.hidden {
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
`,Ti=class{constructor(e){T(this,"cb");T(this,"overlay");T(this,"visible",!1);T(this,"hasSave",!1);T(this,"audioOpts",{muted:!1,musicMuted:!1,fastMode:!1});T(this,"focusedIdx",0);T(this,"confirmOpen",!1);T(this,"adminOpen",!1);T(this,"menuButtons",new Map);T(this,"confirmBox");T(this,"cancelConfirmBtn");T(this,"doConfirmBtn");T(this,"adminBtn");T(this,"adminDrop");T(this,"importInput");T(this,"optionsDialog");T(this,"optMusicBtn");T(this,"optSfxBtn");T(this,"optSpeedBtn");T(this,"creditsDialog");T(this,"orderedActions",["continue","newgame","options","credits"]);T(this,"keyBound",!1);T(this,"onWindowKeyDown",e=>{if(this.visible&&!document.querySelector(".jc-help-backdrop")){if(this.adminOpen&&e.key==="Escape"){e.preventDefault(),e.stopPropagation(),this.setAdminOpen(!1),this.adminBtn.focus();return}if(!(this.optionsDialog.open||this.creditsDialog.open)){if(this.confirmOpen){e.key==="Escape"&&(e.preventDefault(),e.stopPropagation(),this.closeNewGameConfirm());return}if(e.key==="ArrowDown"||e.key==="ArrowUp"||e.key==="Home"||e.key==="End"){e.preventDefault(),e.stopPropagation();let t=this.getEnabledActions();if(t.length===0)return;let a=this.orderedActions[this.focusedIdx],n=t.indexOf(a);n===-1||e.key==="Home"?n=0:e.key==="End"?n=t.length-1:e.key==="ArrowDown"?n=(n+1)%t.length:n=(n-1+t.length)%t.length;let i=t[n];this.setFocusedAction(i,!0);return}if(e.key==="Enter"||e.key===" "){let t=e.target;if(t&&(!this.overlay.contains(t)||t.closest(".jts-admin-wrap")||t.closest(".jts-confirm-box")))return;e.preventDefault(),e.stopPropagation();let a=this.orderedActions[this.focusedIdx];this.activateAction(a)}}}});T(this,"onDocumentClick",e=>{if(!this.visible||!this.adminOpen)return;let t=e.target;t&&!this.adminDrop.contains(t)&&!this.adminBtn.contains(t)&&this.setAdminOpen(!1)});this.cb=e,this.ensureStyles(),this.overlay=this.buildOverlay(),document.body.appendChild(this.overlay)}ensureStyles(){if(rt(),document.getElementById(Kr))return;let e=document.createElement("style");e.id=Kr,e.textContent=kd,document.head.appendChild(e)}buildOverlay(){let e=document.getElementById(wi);e&&e.remove();let t=document.createElement("div");t.id=wi,t.className="hidden";let a=document.createElement("div");a.className="jts-bg";let n=document.createElement("div");n.className="jts-vignette";let i=document.createElement("div");i.className="jts-particles",i.setAttribute("aria-hidden","true");for(let P of Sd){let M=document.createElement("span");M.className="jts-mote",M.style.left=P.left,M.style.top=P.top,M.style.width=`${P.size}px`,M.style.height=`${P.size}px`,M.style.setProperty("--jts-delay",P.delay),M.style.setProperty("--jts-dur",P.dur),M.style.setProperty("--jts-dx",P.dx),i.appendChild(M)}let o=document.createElement("div");o.className="jts-admin-wrap",this.adminBtn=document.createElement("button"),this.adminBtn.type="button",this.adminBtn.className="jts-admin-btn",this.adminBtn.setAttribute("aria-haspopup","menu"),this.adminBtn.setAttribute("aria-expanded","false"),this.adminBtn.title="Ferramentas de Administra\xE7\xE3o e Editor",this.adminBtn.innerHTML="<span>\u2699</span><span>Admin</span>",this.adminBtn.addEventListener("click",P=>{P.stopPropagation(),this.setAdminOpen(!this.adminOpen)}),this.adminDrop=document.createElement("div"),this.adminDrop.className="jts-admin-drop hidden",this.adminDrop.setAttribute("role","menu");let s=document.createElement("div");s.className="jts-admin-meta",s.textContent="Ferramentas";let l=document.createElement(this.cb.onOpenEditor?"button":"a");l instanceof HTMLAnchorElement?l.href="./editor.html":(l.type="button",l.addEventListener("click",()=>{this.setAdminOpen(!1),this.cb.onOpenEditor?.()})),l.className="jts-admin-item",l.setAttribute("role","menuitem"),l.innerHTML="<span>\u{1F6E0}</span><span>Editor de Fases</span>";let c=document.createElement("button");c.type="button",c.className="jts-admin-item",c.setAttribute("role","menuitem"),c.innerHTML="<span>\u25C8</span><span>Fluxograma &amp; Mapa</span>",c.addEventListener("click",()=>{this.setAdminOpen(!1),this.cb.onOpenCampaignFlow?.()});let d=document.createElement("button");d.type="button",d.className="jts-admin-item",d.setAttribute("role","menuitem"),d.innerHTML="<span>\u{1F4C2}</span><span>Importar Fase (JSON)</span>",this.importInput=document.createElement("input"),this.importInput.type="file",this.importInput.accept=".json,application/json",this.importInput.className="hidden",this.importInput.style.display="none",d.addEventListener("click",()=>{this.setAdminOpen(!1),this.importInput.value="",this.importInput.click()}),this.importInput.addEventListener("change",()=>{let P=this.importInput.files?.[0];P&&this.cb.onImportStageJson(P)});let p=document.createElement("div");p.className="jts-admin-sep";let m=document.createElement("button");m.type="button",m.className="jts-admin-item danger",m.setAttribute("role","menuitem"),m.innerHTML="<span>\u{1F5D1}</span><span>Limpar Fases Custom</span>",m.addEventListener("click",()=>{this.setAdminOpen(!1),this.cb.onClearCustomStages()}),this.adminDrop.append(s,l,c,d,this.importInput,p,m),o.append(this.adminBtn,this.adminDrop);let h=document.createElement("main");h.className="jts-center";let f=document.createElement("div");f.className="jts-logo-block";let g=document.createElement("h1");g.className="jts-title font-title",g.textContent="CR\xD4NICAS DE JUNO";let u=document.createElement("div");u.className="jts-ornament",u.setAttribute("aria-hidden","true"),u.append(document.createElement("span"),document.createElement("i"),document.createElement("span"));let x=document.createElement("p");x.className="jts-subtitle font-title",x.textContent="Arquip\xE9lago dos Ventos",f.append(g,u,x);let y=document.createElement("nav");y.className="jts-menu-nav",y.setAttribute("aria-label","Menu Principal");let w=document.createElement("div");w.className="jts-menu-list";let E=[{id:"continue",label:"Continuar"},{id:"newgame",label:"Novo Jogo"},{id:"options",label:"Op\xE7\xF5es"},{id:"credits",label:"Cr\xE9ditos"}];for(let P of E){let M=document.createElement("button");M.type="button",M.className="jts-menu-btn",M.dataset.action=P.id;let A=document.createElement("span");A.className="jts-menu-inner";let B=document.createElement("span");B.className="jts-cursor",B.setAttribute("aria-hidden","true"),B.textContent="\u25C8";let _=document.createElement("span");_.className="jts-menu-label",_.textContent=P.label,A.append(B,_),M.appendChild(A),M.addEventListener("mouseenter",()=>{this.isActionDisabled(P.id)||this.setFocusedAction(P.id,!1)}),M.addEventListener("focus",()=>{this.isActionDisabled(P.id)||this.setFocusedAction(P.id,!1)}),M.addEventListener("click",()=>{this.isActionDisabled(P.id)||(this.setFocusedAction(P.id,!1),this.activateAction(P.id))}),this.menuButtons.set(P.id,M),w.appendChild(M)}this.confirmBox=document.createElement("div"),this.confirmBox.className="jts-confirm-box hidden",this.confirmBox.setAttribute("role","region"),this.confirmBox.setAttribute("aria-label","Confirmar Novo Jogo");let b=document.createElement("p");b.className="jts-confirm-msg",b.textContent="H\xE1 um progresso salvo. Iniciar um Novo Jogo apagar\xE1 a campanha atual. Deseja continuar?";let I=document.createElement("div");I.className="jts-confirm-actions",this.cancelConfirmBtn=document.createElement("button"),this.cancelConfirmBtn.type="button",this.cancelConfirmBtn.className="jts-inline-btn",this.cancelConfirmBtn.textContent="Cancelar",this.cancelConfirmBtn.addEventListener("click",()=>this.closeNewGameConfirm()),this.doConfirmBtn=document.createElement("button"),this.doConfirmBtn.type="button",this.doConfirmBtn.className="jts-inline-btn danger",this.doConfirmBtn.textContent="Confirmar Novo Jogo",this.doConfirmBtn.addEventListener("click",()=>{this.closeNewGameConfirm(),this.cb.onNewGame()}),I.append(this.cancelConfirmBtn,this.doConfirmBtn),this.confirmBox.append(b,I);let S=document.createElement("div");S.className="jts-kbd-tip",S.textContent="\u2191 \u2193 Navegar \u2022 Enter Confirmar",y.append(w,this.confirmBox,S),h.append(f,y);let j=document.createElement("div");return j.className="jts-footer-ver",j.textContent="Cr\xF4nicas de Juno \u2022 Edi\xE7\xE3o HD-2D",this.optionsDialog=this.buildOptionsDialog(),this.creditsDialog=this.buildCreditsDialog(),t.append(a,n,i,o,h,j,this.optionsDialog,this.creditsDialog),t}buildOptionsDialog(){let e=document.createElement("dialog");e.className="jts-dialog",e.setAttribute("aria-labelledby","jtsOptionsTitle");let t=document.createElement("div");t.className="jts-dlg-body juno-scroll";let a=document.createElement("div");a.className="jts-dlg-head";let n=document.createElement("h1");n.id="jtsOptionsTitle",n.className="jts-dlg-title",n.textContent="Op\xE7\xF5es";let i=document.createElement("button");i.type="button",i.className="jts-dlg-close",i.setAttribute("aria-label","Fechar op\xE7\xF5es"),i.textContent="\xD7",i.addEventListener("click",()=>e.close()),a.append(n,i);let o=document.createElement("div");o.className="jts-opt-list";let s=document.createElement("div");s.className="jts-opt-row";let l=document.createElement("div");l.className="jts-opt-info",l.innerHTML="<strong>\u266B M\xFAsica Ambiente</strong><span>Trilha atmosf\xE9rica sintetizada de Juno</span>",this.optMusicBtn=document.createElement("button"),this.optMusicBtn.type="button",this.optMusicBtn.className="jts-dlg-btn",this.optMusicBtn.addEventListener("click",()=>this.cb.onToggleMusic()),s.append(l,this.optMusicBtn);let c=document.createElement("div");c.className="jts-opt-row";let d=document.createElement("div");d.className="jts-opt-info",d.innerHTML="<strong>\u{1F50A} Efeitos Sonoros (SFX)</strong><span>Golpes, eleva\xE7\xE3o, passos e UI t\xE1tica</span>",this.optSfxBtn=document.createElement("button"),this.optSfxBtn.type="button",this.optSfxBtn.className="jts-dlg-btn",this.optSfxBtn.addEventListener("click",()=>this.cb.onToggleMute()),c.append(d,this.optSfxBtn);let p=document.createElement("div");p.className="jts-opt-row";let m=document.createElement("div");m.className="jts-opt-info",m.innerHTML="<strong>\u26A1 Velocidade de Batalha</strong><span>Ritmo das anima\xE7\xF5es e turnos da IA</span>",this.optSpeedBtn=document.createElement("button"),this.optSpeedBtn.type="button",this.optSpeedBtn.className="jts-dlg-btn",this.optSpeedBtn.addEventListener("click",()=>this.cb.onToggleSpeed()),p.append(m,this.optSpeedBtn);let h=document.createElement("div");h.className="jts-opt-row";let f=document.createElement("div");f.className="jts-opt-info",f.innerHTML="<strong>? Guia T\xE1tico & Atalhos</strong><span>Eleva\xE7\xE3o, Ring-Out, F\xFAria e teclas de batalha</span>";let g=document.createElement("button");g.type="button",g.className="jts-dlg-btn",g.textContent="Abrir Guia",g.addEventListener("click",()=>{e.close(),this.cb.onOpenGuide()}),h.append(f,g),o.append(s,c,p,h);let u=document.createElement("div");u.className="jts-dlg-foot";let x=document.createElement("button");return x.type="button",x.className="jts-dlg-btn primary",x.textContent="Fechar",x.addEventListener("click",()=>e.close()),u.appendChild(x),t.append(a,o,u),e.appendChild(t),Va(e),e}buildCreditsDialog(){let e=document.createElement("dialog");e.className="jts-dialog",e.setAttribute("aria-labelledby","jtsCreditsTitle");let t=document.createElement("div");t.className="jts-dlg-body juno-scroll";let a=document.createElement("div");a.className="jts-dlg-head";let n=document.createElement("h1");n.id="jtsCreditsTitle",n.className="jts-dlg-title",n.textContent="Cr\xE9ditos & Refer\xEAncias";let i=document.createElement("button");i.type="button",i.className="jts-dlg-close",i.setAttribute("aria-label","Fechar cr\xE9ditos"),i.textContent="\xD7",i.addEventListener("click",()=>e.close()),a.append(n,i);let o=document.createElement("div");o.className="jts-credits-block",o.innerHTML=`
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
    `;let s=document.createElement("div");s.className="jts-dlg-foot";let l=document.createElement("button");return l.type="button",l.className="jts-dlg-btn primary",l.textContent="Fechar",l.addEventListener("click",()=>e.close()),s.appendChild(l),t.append(a,o,s),e.appendChild(t),Va(e),e}setAdminOpen(e){this.adminOpen=e,this.adminDrop.classList.toggle("hidden",!e),this.adminBtn.classList.toggle("open",e),this.adminBtn.setAttribute("aria-expanded",String(e))}isActionDisabled(e){return e==="continue"&&!this.hasSave}getEnabledActions(){return this.orderedActions.filter(e=>!this.isActionDisabled(e))}setFocusedAction(e,t){let a=this.orderedActions.indexOf(e);a<0||(this.focusedIdx=a,this.orderedActions.forEach(n=>{let i=this.menuButtons.get(n);i&&i.classList.toggle("focused",n===e)}),t&&this.menuButtons.get(e)?.focus({preventScroll:!0}))}openNewGameConfirm(){this.confirmOpen=!0,this.confirmBox.classList.remove("hidden"),this.cancelConfirmBtn.focus({preventScroll:!0})}closeNewGameConfirm(){this.confirmOpen=!1,this.confirmBox.classList.add("hidden"),this.menuButtons.get("newgame")?.focus({preventScroll:!0})}activateAction(e){if(!this.isActionDisabled(e))switch(e){case"continue":this.cb.onContinue();break;case"newgame":this.hasSave?this.openNewGameConfirm():this.cb.onNewGame();break;case"options":this.syncOptionsButtons(),this.optionsDialog.open||this.optionsDialog.showModal();break;case"credits":this.creditsDialog.open||this.creditsDialog.showModal();break}}syncOptionsButtons(){let e=!this.audioOpts.musicMuted,t=!this.audioOpts.muted,a=this.audioOpts.fastMode;this.optMusicBtn.textContent=e?"\u266B Ligada":"\u{1F507} Desligada",this.optMusicBtn.classList.toggle("on",e),this.optMusicBtn.setAttribute("aria-pressed",String(e)),this.optSfxBtn.textContent=t?"\u{1F50A} Ligado":"\u{1F507} Mudo",this.optSfxBtn.classList.toggle("on",t),this.optSfxBtn.setAttribute("aria-pressed",String(t)),this.optSpeedBtn.textContent=a?"2\xD7 R\xE1pido":"1\xD7 Normal",this.optSpeedBtn.classList.toggle("on",a),this.optSpeedBtn.setAttribute("aria-pressed",String(a))}bindListeners(e){e&&!this.keyBound?(window.addEventListener("keydown",this.onWindowKeyDown,!0),document.addEventListener("click",this.onDocumentClick),this.keyBound=!0):!e&&this.keyBound&&(window.removeEventListener("keydown",this.onWindowKeyDown,!0),document.removeEventListener("click",this.onDocumentClick),this.keyBound=!1)}show(e){this.hasSave=e.hasSave,this.audioOpts={muted:e.muted,musicMuted:e.musicMuted,fastMode:e.fastMode};let t=this.menuButtons.get("continue");t&&(t.setAttribute("aria-disabled",String(!this.hasSave)),t.removeAttribute("title")),this.confirmOpen=!1,this.confirmBox.classList.add("hidden"),this.setAdminOpen(!1),this.syncOptionsButtons(),this.visible=!0,this.overlay.classList.remove("hidden"),this.bindListeners(!0);let a=this.hasSave?"continue":"newgame";this.setFocusedAction(a,!1),requestAnimationFrame(()=>{this.visible&&this.menuButtons.get(a)?.focus({preventScroll:!0})})}hide(){this.visible=!1,this.confirmOpen=!1,this.confirmBox.classList.add("hidden"),this.setAdminOpen(!1),this.optionsDialog.open&&this.optionsDialog.close(),this.creditsDialog.open&&this.creditsDialog.close(),this.overlay.classList.add("hidden"),this.bindListeners(!1)}updateOptionsState(e){this.audioOpts={muted:e.muted,musicMuted:e.musicMuted,fastMode:e.fastMode},this.syncOptionsButtons()}isVisible(){return this.visible}};var Xr="juno-world-map-css",Mi="worldMapHub",wd={"cliff-of-harpies":"./assets/bg/stage1-penhasco-clean.jpg","broken-wind-bridge":"./assets/bg/stage2-ponte-clean.jpg","shattered-sky-altar":"./assets/bg/stage3-altar-clean.jpg"},Td={weapon1h:"Arma 1M",weapon2h:"Arma 2M",shield:"Escudo",armor:"Armadura"};function Yr(r){let e=[];return r.maxHp&&e.push(`+${r.maxHp} HP`),r.atk&&e.push(`+${r.atk} ATK`),r.matk&&e.push(`+${r.matk} MATK`),r.rangedAtk&&e.push(`+${r.rangedAtk} DIST`),r.def&&e.push(`+${r.def} DEF`),r.mdef&&e.push(`+${r.mdef} DEFM`),r.spd&&e.push(`+${r.spd} Vel`),r.jump&&e.push(`+${r.jump} Salto`),r.maxPm&&e.push(`+${r.maxPm} PM`),r.critPct&&e.push(`+${r.critPct}% Cr\xEDt`),r.evasionPct&&e.push(`+${r.evasionPct}% Esq`),r.collisionBonusPct&&e.push(`+${r.collisionBonusPct}% Colis\xE3o`),r.vsFlyingBonusPct&&e.push(`+${r.vsFlyingBonusPct}% vs Voador`),r.elemDmgPct&&e.push(`+${r.elemDmgPct}% Elem`),r.healBonusPct&&e.push(`+${r.healBonusPct}% Cura`),r.furyGainPct&&e.push(`+${r.furyGainPct}% F\xFAria`),r.startShield&&e.push(`+${r.startShield} Escudo inicial`),r.regenPerTurn&&e.push(`+${r.regenPerTurn} Regen/t`),r.kbBonus&&e.push(`+${r.kbBonus} KB`),r.backstabBonusPct&&e.push(`+${r.backstabBonusPct}% Costas`),r.highGroundBonusPct&&e.push(`+${r.highGroundBonusPct}% Terreno Alto`),r.collisionDmgRedPct&&e.push(`-${r.collisionDmgRedPct}% Colis\xE3o receb.`),r.turn1BonusPm&&e.push(`+${r.turn1BonusPm} PM Turno 1`),e}var Md=`
/* \u2500\u2500 Cr\xF4nicas de Juno: World Map Hub \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
#${Mi} {
  position: fixed;
  inset: 0;
  z-index: 46;
  overflow: hidden;
  font-family: var(--juno-font-sans, "Segoe UI", "Inter", system-ui, -apple-system, sans-serif);
  color: var(--juno-text, #f8f5ec);
  background: #131c2e;
  pointer-events: auto;
}
#${Mi}.hidden {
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
@media (prefers-reduced-motion: reduce) {
  .wmh-node.active .wmh-node-ring,
  .wmh-gold-dot {
    animation: none !important;
  }
}
`,Ei=class{constructor(e){T(this,"hub");T(this,"stageLayer");T(this,"cb");T(this,"selectedIdx",0);T(this,"visible",!1);T(this,"lastStages",[]);T(this,"lastEngine",null);T(this,"lastCustomFlags",[]);T(this,"lastGraph");T(this,"optionsState",{muted:!1,musicMuted:!1,fastMode:!1});T(this,"warnTimer",null);T(this,"bagDialog",null);T(this,"customDialog",null);T(this,"optionsDialog",null);this.cb=e,this.ensureStyles();let t=document.getElementById(Mi);t&&t.remove();let a=document.createElement("div");a.id=Mi;let n=document.createElement("div");n.className="wmh-stage-layer",a.appendChild(n);let i=document.getElementById("worldMapLayer");i?(i.innerHTML="",i.appendChild(a)):(a.classList.add("hidden"),document.body.appendChild(a)),this.hub=a,this.stageLayer=n}ensureStyles(){if(rt(),document.getElementById(Xr))return;let e=document.createElement("style");e.id=Xr,e.textContent=Md,document.head.appendChild(e)}hasHiddenAncestor(){let e=this.hub.parentElement;for(;e&&e!==document.body;){if(e.classList.contains("hidden"))return!0;e=e.parentElement}return!1}show(){this.visible=!0,this.hub.parentElement!==document.body&&document.body.appendChild(this.hub),this.hub.classList.remove("hidden"),this.lastEngine&&this.lastStages.length>0&&this.render(this.lastStages,this.selectedIdx,this.lastEngine,this.lastCustomFlags,this.lastGraph)}hide(){this.visible=!1,this.closeAllDialogs(),this.hub.classList.add("hidden")}isVisible(){return this.visible&&!this.hub.classList.contains("hidden")&&!this.hasHiddenAncestor()}setOptionsState(e){this.optionsState={...e},this.syncOptionsDialogButtons()}closeAllDialogs(){this.bagDialog?.open&&this.bagDialog.close(),this.customDialog?.open&&this.customDialog.close(),this.optionsDialog?.open&&this.optionsDialog.close()}showLockWarning(e="\u{1F512} Conclua a fase anterior para liberar"){let t=this.stageLayer.querySelector(".wmh-warn-banner");t&&(t.textContent=e,t.classList.add("visible"),this.warnTimer!==null&&window.clearTimeout(this.warnTimer),this.warnTimer=window.setTimeout(()=>{t.classList.remove("visible")},2400))}getCustomStages(){return this.lastStages.map((e,t)=>({st:e,idx:t,isCustom:!!this.lastCustomFlags[t]})).filter(e=>e.isCustom)}openBagModal(){this.lastEngine&&(this.bagDialog||(this.bagDialog=document.createElement("dialog"),this.bagDialog.className="wmh-dialog",this.bagDialog.setAttribute("aria-labelledby","wmhBagTitle"),Va(this.bagDialog),this.hub.appendChild(this.bagDialog)),this.populateBagDialog(this.bagDialog,this.lastEngine),this.bagDialog.open||this.bagDialog.showModal())}openCustomModal(){this.customDialog||(this.customDialog=document.createElement("dialog"),this.customDialog.className="wmh-dialog narrow",this.customDialog.setAttribute("aria-labelledby","wmhCustomTitle"),Va(this.customDialog),this.hub.appendChild(this.customDialog)),this.populateCustomDialog(this.customDialog,this.getCustomStages()),this.customDialog.open||this.customDialog.showModal()}openOptionsModal(){this.optionsDialog||(this.optionsDialog=this.buildOptionsDialog(),this.hub.appendChild(this.optionsDialog)),this.syncOptionsDialogButtons(),this.optionsDialog.open||this.optionsDialog.showModal()}render(e,t,a,n,i){this.lastStages=e,this.lastEngine=a,this.lastCustomFlags=n,this.lastGraph=i??a.campaignGraph??this.lastGraph,this.selectedIdx=Math.max(0,Math.min(e.length-1,t));let o=a.save,s=e[this.selectedIdx];if(!s)return;let l=lt(s.name),c=this.lastGraph??Ht(e),d=pr(c,e),m=new Map(d.map(L=>[L.stage.id,L])).get(s.id),h=!!n[this.selectedIdx]&&!m,f=h||a.isStageUnlocked(s.id),g=o.completedStages.includes(s.id),u=o.bestRanks?.[s.id],x=s.spawns.filter(L=>L.team==="enemy").length,y=s.spawns.find(L=>L.isBoss)??s.spawns.find(L=>L.team==="enemy"),w=Object.keys(o.heroes),E=w.length>0?Math.round(w.reduce((L,N)=>L+(o.heroes[N]?.level??1),0)/w.length):1,b=w.some(L=>{let N=o.heroes[L];return N?(N.statPoints??0)>0||(N.skillPoints??0)>0||a.canEvolve(L):!1}),I=new Map;e.forEach((L,N)=>I.set(L.id,N));let S=d.map(L=>{let N=I.get(L.stage.id)??0,X=L.stage,ee=a.isStageUnlocked(X.id),U=o.completedStages.includes(X.id),re=o.bestRanks?.[X.id],oe=L.node.region||Jt[X.id]?.region||X.subtitle,te=X.paintedBackdrop?.imageUrl||wd[X.id]||"./assets/bg/stage1-penhasco-clean.jpg";return{idx:N,st:X,node:L.node,roman:L.roman,displayName:lt(X.name),x:L.node.mapX,y:L.node.mapY,thumb:te,region:oe,unlocked:ee,done:U,rank:re}}),j=new Map(S.map(L=>[L.st.id,L])),P=this.getCustomStages(),M="";for(let L of S)for(let N of L.node.nextIds){let X=j.get(N);if(!X)continue;let ee=(L.x+X.x)/2,U=Math.min(L.y,X.y)-9,re=L.done&&X.unlocked;M+=`
          <path d="M ${L.x} ${L.y} Q ${ee} ${U} ${X.x} ${X.y}" class="wmh-route-shadow" />
          <path d="M ${L.x} ${L.y} Q ${ee} ${U} ${X.x} ${X.y}" class="wmh-route-line ${re?"lit":"locked"}" />
        `}let A=m?.node.region||Jt[s.id]?.region||s.subtitle,B=h?"Fase Customizada":`Cap\xEDtulo ${m?.roman??s.number}${A?` \u2022 ${A}`:""}`,_=f?g?`<span class="wmh-status-pill done">\u2713 Conclu\xEDda${u?` \u2022 Rank ${F(u)}`:""}</span>`:'<span class="wmh-status-pill open">\u2726 Liberada</span>':'<span class="wmh-status-pill locked">\u{1F512} Bloqueada</span>';this.stageLayer.innerHTML=`
      <div class="wmh-bg" aria-hidden="true"></div>
      <div class="wmh-vignette" aria-hidden="true"></div>

      <svg class="wmh-routes" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        ${M}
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
              ${P.length>0?'<span class="wmh-custom-dot" aria-hidden="true"></span>':""}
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

      <div class="wmh-nodes">
        ${S.map(L=>{let N=L.idx===this.selectedIdx,X=L.unlocked?L.rank?`<span class="wmh-pin ${F(L.rank)}" title="Melhor Rank: ${F(L.rank)}">${F(L.rank)}</span>`:L.done?'<span class="wmh-pin done" title="Conclu\xEDda">\u2713</span>':"":'<span class="wmh-pin lock" aria-hidden="true">\u{1F512}</span>',ee=N?'<span class="wmh-banner-pin" aria-hidden="true">\u2694</span>':"",U=L.unlocked?`${L.displayName} (${L.region})`:"Conclua a fase anterior para liberar";return`
              <button
                type="button"
                class="wmh-node ${N?"active":""} ${L.done?"done":""} ${L.unlocked?"":"locked"}"
                style="left:${L.x}%;top:${L.y}%"
                data-stage-idx="${L.idx}"
                data-unlocked="${L.unlocked?"1":"0"}"
                title="${F(U)}"
                aria-label="${F(L.displayName)}${L.unlocked?"":" \u2014 Bloqueada: conclua a fase anterior para liberar"}"
              >
                <div class="wmh-node-ring">
                  <img src="${F(L.thumb)}" alt="${F(L.displayName)}" />
                  ${ee}
                  ${X}
                </div>
                <div class="wmh-node-label">
                  <span class="wmh-node-roman">${F(L.roman)}</span>
                  <span>${F(L.displayName)}</span>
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
              class="wmh-dock-btn juno-btn-glass ${b?"attention":""}"
              title="${b?"Pontos de atributo, habilidade ou evolu\xE7\xE3o dispon\xEDveis":"Gerenciar Equipe"}"
            >
              <span>\u2694</span>
              <span>Equipe</span>
              ${b?'<span class="wmh-squad-alert"><span class="wmh-gold-dot" aria-hidden="true"></span><span>\u2726 Pontos</span></span>':""}
            </button>
            <button id="wmBagBtn" type="button" class="wmh-dock-btn juno-btn-glass">
              <span>\u2756</span>
              <span>Ba\xFA</span>
            </button>
          </div>

          <div class="wmh-dock-right">
            <section class="wmh-briefing" aria-label="Briefing da fase selecionada">
              <div class="wmh-brief-head">
                <span class="wmh-brief-chap">${F(B)}</span>
                <div class="wmh-brief-title-row">
                  <h2 class="wmh-brief-title">${F(l)}</h2>
                  ${_}
                </div>
              </div>
              <div class="wmh-brief-meta">
                <span>${x} Inimigos</span>
                ${y?`<span>\u2022 Alvo: <strong>${F(y.name)}</strong> (Nvl ${y.lvl})</span>`:""}
                <span>\u2022 Limite ${s.turnLimit} turnos</span>
                ${f?"":'<span class="wmh-brief-lock">\u2022 \u{1F512} Conclua a fase anterior</span>'}
              </div>
            </section>

            <button
              id="wmPrepBattleBtn"
              type="button"
              class="wmh-prep-btn juno-btn-gold"
              ${f?"":'disabled title="Conclua a fase anterior para liberar"'}
            >
              \u25B6 PREPARAR BATALHA
            </button>
          </div>
        </nav>
      </div>
    `,this.stageLayer.querySelectorAll(".wmh-node").forEach(L=>{let N=Number(L.dataset.stageIdx),X=L.dataset.unlocked==="1";L.addEventListener("mouseenter",()=>{X||this.showLockWarning("\u{1F512} Conclua a fase anterior para liberar")}),L.addEventListener("click",()=>{Number.isFinite(N)&&(this.cb.onSelectStage(N),this.lastEngine&&this.lastStages.length>0&&this.render(this.lastStages,N,this.lastEngine,this.lastCustomFlags),X||this.showLockWarning("\u{1F512} Conclua a fase anterior para liberar"))}),L.addEventListener("dblclick",()=>{if(Number.isFinite(N)){if(!X){this.showLockWarning("\u{1F512} Conclua a fase anterior para liberar");return}this.cb.onStartStage(N)}})}),this.stageLayer.querySelector("#wmHelpBtn")?.addEventListener("click",()=>{this.cb.onOpenGuide?.()}),this.stageLayer.querySelector("#wmSquadBtn")?.addEventListener("click",()=>{this.cb.onOpenSquad?this.cb.onOpenSquad():this.cb.onOpenClasses?.()}),this.stageLayer.querySelector("#wmBagBtn")?.addEventListener("click",()=>{this.openBagModal()}),this.stageLayer.querySelector("#wmFlowBtn")?.addEventListener("click",()=>{this.cb.onOpenCampaignFlow?.()}),this.stageLayer.querySelector("#wmEditorBtn")?.addEventListener("click",()=>{this.cb.onOpenEditor?.(s.id)}),this.stageLayer.querySelector("#wmCustomBtn")?.addEventListener("click",()=>{this.openCustomModal()}),this.stageLayer.querySelector("#wmOptionsBtn")?.addEventListener("click",()=>{this.openOptionsModal()}),this.stageLayer.querySelector("#wmTitleBtn")?.addEventListener("click",()=>{this.cb.onOpenTitle?.()}),this.stageLayer.querySelector("#wmPrepBattleBtn")?.addEventListener("click",()=>{if(!f){this.showLockWarning("\u{1F512} Conclua a fase anterior para liberar");return}this.cb.onStartStage(this.selectedIdx)}),this.bagDialog?.open&&this.populateBagDialog(this.bagDialog,a),this.customDialog?.open&&this.populateCustomDialog(this.customDialog,P),this.optionsDialog?.open&&this.syncOptionsDialogButtons()}populateBagDialog(e,t){let a=t.save,n=a.ownedEquipment.length===0?'<div class="wmh-empty">Nenhum equipamento no ba\xFA.</div>':`<div class="wmh-inv-grid">${a.ownedEquipment.map(s=>{let l=ot[s.defId];if(!l)return"";let c=s.rarity,d=jt[c]??"#cbd5e1",p=Dt[c]??"Comum",m=kn(a,s.instanceId),h=m?t.getHeroClass(m.heroId).shortName:null,f=h?`<span class="wmh-owner-tag">Com: ${F(h)}</span>`:'<span class="wmh-owner-tag free">No Ba\xFA</span>',g=Yr(la(l.id,c));return`
                <div class="wmh-inv-card" style="--rarity-col:${d}">
                  <div class="wmh-inv-ico">${F(l.icon)}</div>
                  <div class="wmh-inv-meta">
                    <div class="wmh-inv-name">${F(l.name)}</div>
                    <div class="wmh-inv-sub">
                      <span>${F(p)} \u2022 ${F(Td[l.kind]??l.slot)}</span>
                      ${f}
                    </div>
                    <div class="wmh-inv-stats">${F(g.join(" \u2022 ")||l.desc)}</div>
                  </div>
                </div>
              `}).join("")}</div>`,i=Object.entries(a.ownedCards??{}).filter(([s,l])=>l>0&&!!Xe[s]),o=i.length===0?'<div class="wmh-empty">Nenhuma carta de monstro encontrada ainda.</div>':`<div class="wmh-inv-grid">${i.map(([s,l])=>{let c=Xe[s],d=jt[c.rarity]??c.accent,p=_a(a,s),m=Yr(c.effects);return`
                <div class="wmh-inv-card" style="--rarity-col:${d}">
                  <div class="wmh-inv-ico">${F(c.icon)}</div>
                  <div class="wmh-inv-meta">
                    <div class="wmh-inv-name">${F(c.name)} <span style="color:#fef08a">\xD7${l}</span></div>
                    <div class="wmh-inv-sub">
                      <span>${F(Dt[c.rarity])} \u2022 ${F(c.subtitle)}</span>
                      <span class="wmh-owner-tag ${p===0?"free":""}">Em uso: ${p}/${l}</span>
                    </div>
                    <div class="wmh-inv-stats">${F(m.join(" \u2022 ")||c.desc)}</div>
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
                    <strong>${F(lt(n.name))}</strong>
                    <span>${F(n.subtitle)} \u2022 ${n.gridSize}\xD7${n.gridSize} \u2022 ${o} inimigos</span>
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
    `,e.querySelector(".wmh-dlg-close")?.addEventListener("click",()=>e.close()),e.querySelector("[data-close]")?.addEventListener("click",()=>e.close()),e.querySelector("#wmhOptMusic")?.addEventListener("click",()=>{this.optionsState.musicMuted=!this.optionsState.musicMuted,this.syncOptionsDialogButtons(),this.cb.onToggleMusic?.()}),e.querySelector("#wmhOptSfx")?.addEventListener("click",()=>{this.optionsState.muted=!this.optionsState.muted,this.syncOptionsDialogButtons(),this.cb.onToggleMute?.()}),e.querySelector("#wmhOptSpeed")?.addEventListener("click",()=>{this.optionsState.fastMode=!this.optionsState.fastMode,this.syncOptionsDialogButtons(),this.cb.onToggleSpeed?.()}),e.querySelector("#wmhOptGuide")?.addEventListener("click",()=>{e.close(),this.cb.onOpenGuide?.()}),Va(e),e}syncOptionsDialogButtons(){if(!this.optionsDialog)return;let e=this.optionsDialog.querySelector("#wmhOptMusic"),t=this.optionsDialog.querySelector("#wmhOptSfx"),a=this.optionsDialog.querySelector("#wmhOptSpeed");if(e){let n=!this.optionsState.musicMuted;e.textContent=n?"\u266B Ligada":"\u{1F507} Desligada",e.classList.toggle("on",n),e.setAttribute("aria-pressed",String(n))}if(t){let n=!this.optionsState.muted;t.textContent=n?"\u{1F50A} Ligado":"\u{1F507} Mudo",t.classList.toggle("on",n),t.setAttribute("aria-pressed",String(n))}if(a){let n=this.optionsState.fastMode;a.textContent=n?"2\xD7 R\xE1pido":"1\xD7 Normal",a.classList.toggle("on",n),a.setAttribute("aria-pressed",String(n))}}};var Jr="juno-squad-css",jn="squadScreenOverlay",Ed=[{id:"all",label:"Todos"},{id:"vanguard",label:"Vanguarda"},{id:"ranged",label:"Atirador"},{id:"support",label:"Suporte"}],Cd=[{id:"guardian",label:"\u{1F6E1} Guardi\xE3o"},{id:"tactical",label:"\u{1F3AF} T\xE1tico"},{id:"aggressive",label:"\u2694 Agressivo"},{id:"support",label:"\u271A Suporte"}],Id=[{slot:"mainHand",label:"M\xE3o 1"},{slot:"offHand",label:"M\xE3o 2"},{slot:"armor",label:"Armadura"}];function Rd(r,e){return r==="swordsman"||r==="knight"||r==="templar"||r==="monk"||r==="thief"||r==="assassin"||r==="corsair"?"vanguard":r==="archer_novice"||r==="hunter"||r==="druid"?"ranged":r==="acolyte"||r==="priestess"||r==="mage"||r==="wizard"||r==="alchemist"?"support":e.rangedAtk>=e.atk&&e.rangedAtk>=e.matk?"ranged":e.matk>e.atk?"support":"vanguard"}function Pd(r,e){return r==="archer_novice"||r==="hunter"?{label:"DIST",value:e.rangedAtk}:r==="acolyte"||r==="priestess"||r==="druid"||r==="mage"||r==="wizard"||r==="alchemist"?{label:"MATK",value:e.matk}:{label:"ATK",value:e.atk}}var Bd=new Set(["de","da","do","das","dos","e"]);function Ad(r){let e=r.trim();if(e.length<=16)return e;let t=e.split(/\s+/).filter(a=>!Bd.has(a.toLowerCase()));if(t.length>=2){let a=`${t[0]} ${t[1]}`;if(a.length<=17)return a}return`${e.slice(0,15)}\u2026`}var jd=`
/* \u2500\u2500 Cr\xF4nicas de Juno: Squad Screen (Unicorn Overlord / FE inspired) \u2500\u2500\u2500 */
#${jn} {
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
#${jn}.hidden {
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
  #${jn} { padding: 12px; }
  .jsq-grid { grid-template-columns: 1fr; }
}
`,Ci=class{constructor(e){T(this,"cb");T(this,"overlay");T(this,"visible",!1);T(this,"filter","all");T(this,"engineRef",null);T(this,"keyBound",!1);T(this,"onWindowKeyDown",e=>{if(!this.visible||document.querySelector(".jc-help-backdrop, dialog[open]"))return;let t=document.getElementById("junoCharacterSheetOverlay");t&&!t.classList.contains("hidden")||e.key==="Escape"&&(e.preventDefault(),e.stopPropagation(),this.cb.onBackToMap())});this.cb=e,this.ensureStyles(),this.overlay=this.createOverlay(),document.body.appendChild(this.overlay)}ensureStyles(){if(rt(),document.getElementById(Jr))return;let e=document.createElement("style");e.id=Jr,e.textContent=jd,document.head.appendChild(e)}createOverlay(){let e=document.getElementById(jn);e&&e.remove();let t=document.createElement("div");return t.id=jn,t.className="hidden",t}bindKeys(e){e&&!this.keyBound?(window.addEventListener("keydown",this.onWindowKeyDown,!0),this.keyBound=!0):!e&&this.keyBound&&(window.removeEventListener("keydown",this.onWindowKeyDown,!0),this.keyBound=!1)}show(e){this.engineRef=e,this.visible=!0,this.overlay.classList.remove("hidden"),this.bindKeys(!0),this.render(e)}hide(){this.visible=!1,this.overlay.classList.add("hidden"),this.bindKeys(!1)}isVisible(){return this.visible}render(e){let t=e.save,n=Object.keys(t.heroes).map(d=>{let p=t.heroes[d],m=e.getHeroClass(d),h=e.state.stage.spawns.find(u=>u.id===d),f=Lt(d,p,h,t.ownedEquipment),g=Rd(m.id,f);return{hid:d,prog:p,cls:m,derived:f,category:g}}),i=n.length>4;!i&&this.filter!=="all"&&(this.filter="all");let o={all:n.length,vanguard:n.filter(d=>d.category==="vanguard").length,ranged:n.filter(d=>d.category==="ranged").length,support:n.filter(d=>d.category==="support").length},s=this.filter==="all"?n:n.filter(d=>d.category===this.filter),l=s.length===0?'<div class="jsq-empty">Nenhum personagem corresponde a este filtro no momento.</div>':`<div class="jsq-grid">${s.map(({hid:d,prog:p,cls:m,derived:h})=>{let f=ln(p.level),g=Math.min(100,Math.round(p.xp/f*100)),u=e.canEvolve(d),x=(p.statPoints??0)>0||(p.skillPoints??0)>0,y=Pd(m.id,h),w=p.aiRole??da[d]??"tactical",E=Id.map(({slot:M,label:A})=>{let B=ht(p.equipped?.[M],t.ownedEquipment);if(!B)return null;let _=B.rarity,L=jt[_]??"#e2e8f0",N=Dt[_]??"Comum";return{icon:B.def.icon,shortName:Ad(B.def.name),title:`${A}: ${B.def.name} (${N})`,color:L}}).filter(M=>M!==null),b=E.length===0?'<span class="jsq-gear-empty" title="Nenhum equipamento equipado">Sem equip.</span>':E.map((M,A)=>{let B=A===0||E.length<=2?`${F(M.icon)} ${F(M.shortName)}`:F(M.icon);return`<span class="jsq-gear-chip" style="--gear-col:${M.color}" title="${F(M.title)}">${B}</span>`}).join('<span class="jsq-gear-sep" aria-hidden="true">\u2022</span>'),I=[0,1,2].filter(M=>{let A=p.equippedCards?.[M]??null;return!!(A&&Xe[A])}).length,S=(p.equippedSkills??[]).filter(M=>!!be[M]&&!be[M].isUltimate&&(p.skills[M]??0)>=1).length,j=u?'<span class="jsq-pending evo">\u2726 Evoluir!</span>':x?'<span class="jsq-pending points">\u2726 Pontos dispon\xEDveis</span>':'<span class="jsq-pending ready">Pronto para combate</span>',P=Cd.map(M=>`<option value="${M.id}" ${w===M.id?"selected":""}>${F(M.label)}</option>`).join("");return`
                <article class="jsq-card ${u?"evo-ready":""}" style="--cls-accent:${F(m.accent)}">
                  <button type="button" class="jsq-card-main" data-hero-id="${F(d)}" aria-label="Abrir ficha de ${F(m.name)}">
                    <div class="jsq-card-top">
                      <div class="jsq-portrait-frame">
                        <img class="jsq-portrait" src="${F(bt[m.portrait])}" alt="${F(m.name)}" />
                      </div>
                      <div class="jsq-identity">
                        <div class="jsq-name-row">
                          <span class="jsq-name">${F(m.emblem)} ${F(m.name)}</span>
                        </div>
                        <div class="jsq-subline">
                          <span>${F(m.role)}</span>
                          <span class="jsq-lvl-text">Tier ${m.tier} \u2022 Nvl ${p.level}</span>
                        </div>
                        <div class="jsq-xp-row">
                          <div class="jsq-xp-track"><div class="jsq-xp-fill" style="width:${g}%"></div></div>
                          <span>${p.xp}/${f} XP</span>
                        </div>
                      </div>
                    </div>

                    <div class="jsq-pending-row">${j}</div>

                    <div class="jsq-card-lower">
                      <div class="jsq-stats-bar">
                        <div class="jsq-stat-item">
                          <span class="jsq-stat-lbl">HP</span>
                          <span class="jsq-stat-val">${h.maxHp}</span>
                        </div>
                        <div class="jsq-stat-item">
                          <span class="jsq-stat-lbl">${F(y.label)}</span>
                          <span class="jsq-stat-val">${y.value}</span>
                        </div>
                        <div class="jsq-stat-item">
                          <span class="jsq-stat-lbl">DEF</span>
                          <span class="jsq-stat-val">${h.def}</span>
                        </div>
                        <div class="jsq-stat-item">
                          <span class="jsq-stat-lbl">VEL</span>
                          <span class="jsq-stat-val">${h.spd}</span>
                        </div>
                      </div>

                      <div class="jsq-loadout-line">
                        <div class="jsq-gear-summary">${b}</div>
                        <div class="jsq-loadout-meta">
                          <span class="jsq-meta-cards" title="Cartas equipadas (${I}/3)">\u{1F0CF} ${I}/3</span>
                          <span class="jsq-meta-sep" aria-hidden="true">\u2022</span>
                          <span class="jsq-meta-skills" title="Skills ativas equipadas">Skills ${S}/${Fe}</span>
                        </div>
                      </div>
                    </div>
                  </button>

                  <div class="jsq-card-footer">
                    <label class="jsq-ai-wrap">
                      <span>IA:</span>
                      <select
                        class="jsq-ai-select"
                        data-ai-hero="${F(d)}"
                        aria-label="Papel de IA para ${F(m.name)}"
                      >
                        ${P}
                      </select>
                    </label>
                    <span class="jsq-open-hint">Abrir Ficha \u2192</span>
                  </div>
                </article>
              `}).join("")}</div>`,c=i?`<div class="jsq-filters" role="group" aria-label="Filtrar her\xF3is por fun\xE7\xE3o">
           ${Ed.map(d=>`
               <button
                 type="button"
                 class="jsq-filter-btn ${this.filter===d.id?"active":""}"
                 data-filter="${d.id}"
                 aria-pressed="${this.filter===d.id?"true":"false"}"
               >
                 ${F(d.label)} (${o[d.id]})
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
    `,this.overlay.querySelector("#jsqBackBtn")?.addEventListener("click",()=>{this.cb.onBackToMap()}),this.overlay.querySelectorAll("[data-filter]").forEach(d=>{d.addEventListener("click",()=>{let p=d.dataset.filter;p&&this.filter!==p&&(this.filter=p,this.engineRef&&this.render(this.engineRef))})}),this.overlay.querySelectorAll(".jsq-card-main").forEach(d=>{d.addEventListener("click",()=>{let p=d.dataset.heroId;p&&this.cb.onSelectHero(p)})}),this.overlay.querySelectorAll(".jsq-ai-select").forEach(d=>{d.addEventListener("click",p=>p.stopPropagation()),d.addEventListener("pointerdown",p=>p.stopPropagation()),d.addEventListener("change",p=>{p.stopPropagation();let m=d.dataset.aiHero,h=d.value;m&&h&&this.cb.onSetHeroAIRole(m,h)})})}};var Zr="juno-skill-preview-css",we=7,ye={x:3,y:3},Qt={x:6,y:3},ct={x:3,y:5},Qr=[{x:1,y:3},{x:2,y:3}],Ld=`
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
`;function Hd(){if(typeof document>"u"||document.getElementById(Zr))return;let r=document.createElement("style");r.id=Zr,r.textContent=Ld,document.head.appendChild(r)}function Ot(r,e){return`${r},${e}`}function el(r){switch(r.aoe){case"cross":return"Cruz (5)";case"cross2":return"Cruz++ (13)";case"global":return"Global";default:return r.selfCastOnly?"Pr\xF3prio":"1 Tile"}}function tl(r){return r.isPassive?"Passiva":r.selfCastOnly||r.minRange===0&&r.maxRange===0?"Pr\xF3prio":r.minRange===r.maxRange?`${r.minRange}`:`${r.minRange}\u2013${r.maxRange}`}var al=new Map,mn=null;function Ms(r,e){if(typeof Image>"u")return null;let t=al.get(r);return t||(t=new Image,t.src=Fa[r]??Fa.knight,al.set(r,t)),t.complete||t.addEventListener("load",e,{once:!0}),t}function $d(r){return typeof Image>"u"?null:(mn||(mn=new Image,mn.src="./assets/props/pillar.png"),mn.complete||mn.addEventListener("load",r,{once:!0}),mn)}var Ii=class{constructor(e){T(this,"container");T(this,"rootEl");T(this,"headerTitleEl");T(this,"headerIconEl");T(this,"headerBadgesEl");T(this,"canvasWrapEl");T(this,"canvas");T(this,"ctx");T(this,"levelBtns",[]);T(this,"simBtn");T(this,"metricsEl");T(this,"summaryEl");T(this,"hintEl");T(this,"legRangeDotEl");T(this,"legRangeLblEl");T(this,"legAoeDotEl");T(this,"legAoeLblEl");T(this,"skill",null);T(this,"level",1);T(this,"heroSpriteId","knight");T(this,"resolved",null);T(this,"dummyCoord",{x:5,y:3});T(this,"simState",null);T(this,"validTiles",[]);T(this,"validSet",new Set);T(this,"hoverTile",null);T(this,"hoverBlockedLoS",!1);T(this,"hoverOutOfRange",!1);T(this,"width",340);T(this,"height",212);T(this,"dpr",1);T(this,"cam",{zoom:1,panX:0,panY:16,rotation:0,tileW:40,tileH:20,elevH:11});T(this,"rafId",null);T(this,"lastTs",0);T(this,"simTime",0);T(this,"pulseRemaining",0);T(this,"pulseDuration",.95);T(this,"sparks",[]);T(this,"resizeObserver",null);T(this,"onWindowResize",()=>this.resizeCanvas());T(this,"onAssetReady",()=>{this.destroyed||this.drawFrame()});T(this,"destroyed",!1);T(this,"heroImg",null);T(this,"harpyImg",null);T(this,"pillarImg",null);T(this,"handlePointerMove",e=>{let t=this.canvas.getBoundingClientRect(),a=e.clientX-t.left,n=e.clientY-t.top,i=Rn(a,n,we,this.cam,this.width,this.height,(c,d)=>this.getSimElev(c,d)),o=this.hoverTile;if(!o&&!i||o&&i&&o.x===i.x&&o.y===i.y)return;if(!i){this.hoverTile=null,this.hoverBlockedLoS=!1,this.hoverOutOfRange=!1,this.updateHoverHint(),this.drawFrame();return}this.hoverTile=i;let l=this.validSet.has(Ot(i.x,i.y));if(this.hoverBlockedLoS=!1,this.hoverOutOfRange=!1,!l&&this.resolved&&this.simState){let c=Ne(ye.x,ye.y,i.x,i.y);c>=this.resolved.minRange&&c<=this.resolved.maxRange&&(this.resolved.requiresLoS||this.resolved.requiresLine)&&(this.resolved.requiresLoS&&!is(this.simState,ye,i)?this.hoverBlockedLoS=!0:this.resolved.requiresLine&&(this.hoverBlockedLoS=i.x===ye.x||i.y===ye.y)),this.hoverBlockedLoS||(this.hoverOutOfRange=!0)}this.updateHoverHint(),this.drawFrame()});T(this,"handlePointerLeave",()=>{this.hoverTile===null&&!this.hoverBlockedLoS&&!this.hoverOutOfRange||(this.hoverTile=null,this.hoverBlockedLoS=!1,this.hoverOutOfRange=!1,this.updateHoverHint(),this.drawFrame())});T(this,"handleCanvasClick",e=>{let t=this.canvas.getBoundingClientRect(),a=e.clientX-t.left,n=e.clientY-t.top,i=Rn(a,n,we,this.cam,this.width,this.height,(o,s)=>this.getSimElev(o,s));i&&this.validSet.has(Ot(i.x,i.y))&&(this.hoverTile=i,this.updateHoverHint(),this.playPulse())});this.container=e,Hd(),this.buildDom(),this.heroImg=Ms(this.heroSpriteId,this.onAssetReady),this.harpyImg=Ms("harpy-wind",this.onAssetReady),this.pillarImg=$d(this.onAssetReady),this.bindEvents(),this.resizeCanvas()}buildDom(){this.container.innerHTML="";let e=document.createElement("div");e.className="jsp-root",e.innerHTML=`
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
    `,this.container.appendChild(e),this.rootEl=e,this.headerIconEl=e.querySelector(".jsp-icon"),this.headerTitleEl=e.querySelector(".jsp-title"),this.headerBadgesEl=e.querySelector(".jsp-badges"),this.canvasWrapEl=e.querySelector(".jsp-canvas-wrap"),this.canvas=e.querySelector(".jsp-canvas");let t=this.canvas.getContext("2d");if(!t)throw new Error("Canvas 2D unavailable");this.ctx=t,this.levelBtns=Array.from(e.querySelectorAll("[data-level]")),this.simBtn=e.querySelector(".jsp-sim-btn"),this.metricsEl=e.querySelector(".jsp-metrics"),this.summaryEl=e.querySelector(".jsp-summary-text"),this.hintEl=e.querySelector(".jsp-hover-hint"),this.legRangeDotEl=e.querySelector(".jsp-dot.range"),this.legRangeLblEl=e.querySelector(".jsp-leg-range"),this.legAoeDotEl=e.querySelector(".jsp-dot.aoe"),this.legAoeLblEl=e.querySelector(".jsp-leg-aoe")}bindEvents(){this.levelBtns.forEach(t=>{t.addEventListener("click",()=>{let a=Number(t.dataset.level);(a===1||a===2||a===3)&&this.setLevel(a)})});let e=this.rootEl.querySelector('[role="toolbar"]');if(e&&!("focusGroup"in HTMLElement.prototype)){let t=[...this.levelBtns,this.simBtn];t.forEach((a,n)=>{a.tabIndex=n===0?0:-1}),e.addEventListener("focusin",a=>{let n=a.target;t.includes(n)&&t.forEach(i=>{i.tabIndex=i===n?0:-1})}),e.addEventListener("keydown",a=>{let n=t.indexOf(document.activeElement);if(n<0)return;let i=getComputedStyle(e).direction==="rtl",o=-1;a.key==="ArrowRight"?o=(n+(i?-1:1)+t.length)%t.length:a.key==="ArrowLeft"?o=(n+(i?1:-1)+t.length)%t.length:a.key==="Home"?o=0:a.key==="End"&&(o=t.length-1),o>=0&&(a.preventDefault(),t[o].focus())})}this.simBtn.addEventListener("click",()=>{this.playPulse()}),this.canvas.addEventListener("pointermove",this.handlePointerMove),this.canvas.addEventListener("pointerleave",this.handlePointerLeave),this.canvas.addEventListener("click",this.handleCanvasClick),typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(()=>this.resizeCanvas()),this.resizeObserver.observe(this.canvasWrapEl)),window.addEventListener("resize",this.onWindowResize)}resizeCanvas(){if(this.destroyed)return;let e=this.canvasWrapEl.getBoundingClientRect(),t=Math.max(220,Math.floor(e.width||340)),a=Math.max(150,Math.floor(e.height||212));this.dpr=Math.min(2,window.devicePixelRatio||1),this.width=t,this.height=a,this.canvas.width=Math.floor(t*this.dpr),this.canvas.height=Math.floor(a*this.dpr),this.ctx.setTransform(this.dpr,0,0,this.dpr,0,0);let n=t/(we*1.15),i=a*.88/(we*.65);this.cam.tileW=Math.max(24,Math.min(54,Math.floor(Math.min(n,i)))),this.cam.tileH=Math.floor(this.cam.tileW/2),this.cam.elevH=Math.max(6,Math.floor(this.cam.tileH*.56)),this.cam.panX=0,this.cam.panY=Math.round(a*.04),this.drawFrame()}setSkill(e,t=1,a){if(this.destroyed)return;this.skill=e;let n=Math.max(1,Math.min(3,Math.floor(t||1)));this.level=n,a&&a!==this.heroSpriteId&&(this.heroSpriteId=a,this.heroImg=Ms(a,this.onAssetReady)),this.hoverTile=null,this.hoverBlockedLoS=!1,this.hoverOutOfRange=!1,this.pulseRemaining=0,this.sparks=[],this.stopLoop(),this.rebuildSimulation(),this.syncUi(),this.drawFrame()}setLevel(e){this.level!==e&&(this.level=e,this.rebuildSimulation(),this.syncUi(),this.playPulse())}playPulse(){if(this.destroyed)return;this.pulseRemaining=this.pulseDuration,this.sparks=[];let e=this.getActivePreviewTarget();if(this.resolved){let t=this.getPreviewAffectedTiles(e),a=this.isSupportSkill(this.resolved)?"#6ee7b7":this.resolved.color||"#fb923c";for(let n of t){let i=Math.max(0,this.getSimElev(n.x,n.y)),o=Ge(n.x,n.y,i,we,this.cam,this.width,this.height);for(let s=0;s<4;s++){let l=Math.PI*2*s/4+Math.random()*.9,c=22+Math.random()*44;this.sparks.push({x:o.sx,y:o.sy-4,vx:Math.cos(l)*c,vy:Math.sin(l)*c*.65-18,life:.55+Math.random()*.25,max:.75,color:a,size:2+Math.random()*1.6})}}}this.drawFrame(),this.ensureLoop()}destroy(){this.destroyed||(this.destroyed=!0,this.stopLoop(),this.heroImg?.removeEventListener("load",this.onAssetReady),this.harpyImg?.removeEventListener("load",this.onAssetReady),this.pillarImg?.removeEventListener("load",this.onAssetReady),this.resizeObserver&&(this.resizeObserver.disconnect(),this.resizeObserver=null),window.removeEventListener("resize",this.onWindowResize),this.canvas.removeEventListener("pointermove",this.handlePointerMove),this.canvas.removeEventListener("pointerleave",this.handlePointerLeave),this.canvas.removeEventListener("click",this.handleCanvasClick),this.container.innerHTML="")}getSimElev(e,t){return e<0||t<0||e>=we||t>=we||e===Qt.x&&t===Qt.y?-1:Qr.some(a=>a.x===e&&a.y===t)?2:0}isSupportSkill(e){return e.kind==="heal"||e.kind==="buff"||e.kind==="transform"||e.isPassive}rebuildSimulation(){if(!this.skill)return;this.resolved=Gn(this.skill,this.level);let e=this.skill.levels[0];this.dummyCoord=e.maxRange<=1?{x:4,y:3}:{x:5,y:3};let t=[];for(let o=0;o<we;o++){let s=[];for(let l=0;l<we;l++)s.push(this.getSimElev(l,o));t.push(s)}let a={id:"skill-preview-7x7",number:0,name:"Simula\xE7\xE3o 7\xD77",subtitle:"Preview T\xE1tico",theme:"morning",turnLimit:10,gridSize:we,elevMap:t,waterTiles:[],stairs:[],bridges:[],walls:[],vines:[],waterfallEdges:[],props:{[Ot(ct.x,ct.y)]:"pillar"},spawns:[]},n=this.makeSimUnit("sim-hero","Her\xF3i de Juno","hero",this.heroSpriteId,ye,"E",!1),i=this.makeSimUnit("sim-dummy","Harpia Alvo","enemy","harpy-wind",this.dummyCoord,"W",!0);this.simState={stage:a,gridSize:we,elevMap:t,props:{...a.props},units:[n,i],turnOrder:[n.id,i.id],activeIdx:0,turnNumber:1,fallKills:0,collisionDamageTotal:0,barrelExplosions:0,fury:100,ultimatesUsed:0,backstabsCount:0,xpEarnedThisBattle:{},levelsGainedThisBattle:{},undoStack:[],pendingLoot:{gold:0,equipment:[],cards:[]},ended:!1,winner:null},this.resolved.isPassive?this.validTiles=[{x:ye.x,y:ye.y}]:this.validTiles=ra(this.simState,n,this.resolved),this.validSet=new Set(this.validTiles.map(o=>Ot(o.x,o.y)))}makeSimUnit(e,t,a,n,i,o,s){return{id:e,name:t,lvl:1,xp:0,team:a,role:a==="hero"?"Simula\xE7\xE3o":"Alvo",emblem:a==="hero"?"\u{1F6E1}":"\u{1FAB6}",emblemBg:a==="hero"?"#0369a1":"#7e22ce",sprite:n,x:i.x,y:i.y,facing:o,hp:100,maxHp:100,pa:3,maxPa:3,pm:4,maxPm:4,spd:14,jump:2,flying:s,skills:[],equippedPassives:[],skillLevels:{},atk:16,matk:16,rangedAtk:16,def:8,mdef:8,alive:!0,falling:!1,statuses:{burn:0,vulnerable:0,shield:0,bonusPm:0}}}getDefaultPreviewTarget(){if(!this.resolved)return this.dummyCoord;if(this.resolved.isPassive||this.resolved.selfCastOnly||(this.resolved.kind==="heal"||this.resolved.kind==="buff")&&this.validSet.has(Ot(ye.x,ye.y)))return ye;if((this.resolved.kind==="leap"||this.resolved.kind==="summon")&&this.validSet.has(Ot(2,3)))return{x:2,y:3};if(this.validSet.has(Ot(this.dummyCoord.x,this.dummyCoord.y)))return this.dummyCoord;if(this.validTiles.length>0){let e=this.validTiles[0],t=Ne(e.x,e.y,this.dummyCoord.x,this.dummyCoord.y);for(let a of this.validTiles){let n=Ne(a.x,a.y,this.dummyCoord.x,this.dummyCoord.y);n<t&&(e=a,t=n)}return{x:e.x,y:e.y}}return ye}getActivePreviewTarget(){return this.hoverTile&&this.validSet.has(Ot(this.hoverTile.x,this.hoverTile.y))?this.hoverTile:this.getDefaultPreviewTarget()}getPreviewAffectedTiles(e){if(!this.resolved||!this.simState)return[];if(this.resolved.isPassive&&this.skill){let t=this.skill.levels[this.level-1];if(t.auraHeal||t.auraShield){let a=[];for(let n=0;n<we;n++)for(let i=0;i<we;i++)this.getSimElev(i,n)>=0&&Ne(ye.x,ye.y,i,n)<=2&&a.push({x:i,y:n});return a}return[{x:ye.x,y:ye.y}]}return bn(this.simState,this.resolved,e)}computePreviewKnockbacks(e,t){if(!this.resolved||!this.simState||this.resolved.isPassive)return[];let a=this.simState.units[0],n=oa(a,this.resolved),i=this.resolved.pull??0;if(n<=0&&i<=0)return[];let o=this.resolved.kind==="dash"?{x:e.x-Bt(ye.x,ye.y,e.x,e.y).x,y:e.y-Bt(ye.x,ye.y,e.x,e.y).y}:{x:ye.x,y:ye.y},s=[],l=this.simState.units[1],c=t.some(p=>p.x===l.x&&p.y===l.y),d=this.resolved.aoe==="global"&&Ne(ye.x,ye.y,l.x,l.y)<=2;if(c||d)n>0?s.push(At(this.simState,o,l,n,a)):i>0&&s.push(At(this.simState,o,l,i,a,!0));else if(!this.isSupportSkill(this.resolved)&&this.resolved.kind!=="leap"&&!(e.x===ye.x&&e.y===ye.y)&&!(e.x===ct.x&&e.y===ct.y)){let p=this.makeSimUnit("sim-phantom","Alvo Simulado","enemy","harpy-wind",e,"W",!0);s.push(At(this.simState,o,p,n,a))}return s}syncUi(){let e=this.resolved,t=this.skill;if(!e||!t)return;this.headerIconEl.textContent=e.icon,this.headerTitleEl.textContent=e.name,this.headerIconEl.style.borderColor=e.color;let a=[];e.isPassive?a.push('<span class="jsp-badge passive">Passiva</span>'):e.isUltimate?a.push('<span class="jsp-badge ult">Suprema</span>'):a.push(`<span class="jsp-badge cost">${e.pa} PA</span>`),e.kind==="leap"?a.push('<span class="jsp-badge">Salto (\u0394\u22642)</span>'):e.requiresLine?a.push('<span class="jsp-badge">Linha Reta</span>'):e.arcShot?a.push('<span class="jsp-badge">Tiro em Arco</span>'):e.requiresLoS&&a.push('<span class="jsp-badge">Requer LoS</span>'),this.headerBadgesEl.innerHTML=a.join(""),this.levelBtns.forEach(o=>{let s=Number(o.dataset.level);o.setAttribute("aria-pressed",s===this.level?"true":"false")});let n=this.isSupportSkill(e);this.legRangeDotEl.className=`jsp-dot ${n?"heal":"range"}`,this.legRangeLblEl.textContent=n?"Alcance / Aura":"Alcance",this.legAoeDotEl.className=`jsp-dot ${n?"heal":"aoe"}`,this.legAoeLblEl.textContent=n?"Cura / Buff":"Impacto / AoE";let i=[];if(e.isPassive){let o=t.levels[this.level-1],s=!!(o?.auraHeal||o?.auraShield);i.push(`<span class="jsp-metric">Efeito: <strong>${s?"Aura (2 tiles)":"Pessoal"}</strong></span>`)}else e.selfCastOnly?(i.push('<span class="jsp-metric">Alvo: <strong>Pr\xF3prio</strong></span>'),e.aoe&&e.aoe!=="single"&&i.push(`<span class="jsp-metric">AoE: <strong>${el(e)}</strong></span>`)):(i.push(`<span class="jsp-metric">Alcance: <strong>${tl(e)}</strong></span>`),i.push(`<span class="jsp-metric">AoE: <strong>${el(e)}</strong></span>`));e.kb&&e.kb>0&&!e.summary.includes("KB")&&i.push(`<span class="jsp-metric">Empurr\xE3o: <strong>KB ${e.kb}</strong></span>`),this.metricsEl.innerHTML=i.join(""),this.metricsEl.style.display=i.length>0?"":"none",this.summaryEl.textContent=`Nvl ${this.level}: ${e.summary}`,this.updateHoverHint()}updateHoverHint(){if(!this.resolved)return;if(this.hoverBlockedLoS&&this.hoverTile){this.hintEl.textContent=`\u{1F9F1} (${this.hoverTile.x},${this.hoverTile.y}) bloqueado pelo Pilar de Pedra (${ct.x},${ct.y}).`;return}if(this.hoverTile&&this.hoverTile.x===ct.x&&this.hoverTile.y===ct.y){this.hintEl.textContent=`\u{1F9F1} Pilar de Pedra (${ct.x},${ct.y}) \u2014 bloqueia LoS e causa COLIS\xC3O!`;return}if(this.hoverOutOfRange&&this.hoverTile){this.hintEl.textContent=`\u2715 (${this.hoverTile.x},${this.hoverTile.y}) fora do alcance v\xE1lido (${tl(this.resolved)}).`;return}let e=this.getActivePreviewTarget(),t=this.getPreviewAffectedTiles(e),a=this.computePreviewKnockbacks(e,t),n=a.find(s=>s.outcome==="ringout"),i=a.find(s=>s.outcome==="collision-prop"||s.outcome==="collision-unit"),o=Qr.some(s=>s.x===e.x&&s.y===e.y);n?this.hintEl.textContent=`\u{1F480} RING-OUT! Empurra at\xE9 o Abismo (${Qt.x},${Qt.y}) \u2014 queda fatal imediata!`:i?this.hintEl.textContent=`\u{1F4A5} COLIS\xC3O! Alvo bate contra o obst\xE1culo em (${i.to.x},${i.to.y}) e sofre dano extra!`:o&&this.hoverTile?this.hintEl.textContent=`\u25B2 Degrau Elevado (${e.x},${e.y}) \u2022 Elev +2 garante b\xF4nus de terreno alto!`:this.hoverTile?this.hintEl.textContent=`Alvo em (${e.x},${e.y}) \u2022 Clique no tile ou em "\u25B6 Simular" para animar o impacto.`:this.resolved&&!this.resolved.kb&&this.resolved.maxRange<=1?this.hintEl.textContent=`Alvo adjacente em (${e.x},${e.y}) \u2022 Clique em "\u25B6 Simular" para animar o golpe.`:this.hintEl.textContent=`Alvo padr\xE3o: (${e.x},${e.y}) \u2022 Passe o mouse em (${ct.x},${ct.y-1}) ou (${Qt.x-1},${Qt.y}) para testar Colis\xE3o/Abismo.`}hasActiveEffects(){return this.pulseRemaining>0||this.sparks.length>0}stopLoop(){this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.lastTs=0}ensureLoop(){if(this.destroyed||this.rafId!==null||!this.hasActiveEffects())return;this.lastTs=0;let e=t=>{if(this.destroyed){this.rafId=null;return}let a=this.lastTs?Math.min(.05,(t-this.lastTs)/1e3):.016;this.lastTs=t,this.simTime+=a,this.pulseRemaining>0&&(this.pulseRemaining=Math.max(0,this.pulseRemaining-a));for(let n=this.sparks.length-1;n>=0;n--){let i=this.sparks[n];i.life-=a,i.x+=i.vx*a,i.y+=i.vy*a,i.vy+=68*a,i.life<=0&&this.sparks.splice(n,1)}this.width>0&&this.height>0&&this.canvas.offsetParent!==null&&this.drawFrame(),this.hasActiveEffects()?this.rafId=requestAnimationFrame(e):(this.rafId=null,this.lastTs=0)};this.rafId=requestAnimationFrame(e)}drawDiamond(e,t,a,n,i,o,s=1.2){let l=this.ctx,c=a/2,d=n/2;l.beginPath(),l.moveTo(e,t-d),l.lineTo(e+c,t),l.lineTo(e,t+d),l.lineTo(e-c,t),l.closePath(),l.fillStyle=i,l.fill(),o&&(l.strokeStyle=o,l.lineWidth=s,l.stroke())}drawTerrainTile(e,t,a){let n=this.ctx,i=Ge(e,t,Math.max(0,a),we,this.cam,this.width,this.height),{sx:o,sy:s,tw:l,th:c,eh:d}=i,p=l/2,m=c/2;if(a<0){let u=n.createRadialGradient(o,s+4,2,o,s+4,l*.62);u.addColorStop(0,"rgba(6, 12, 24, 0.94)"),u.addColorStop(.75,"rgba(15, 28, 52, 0.72)"),u.addColorStop(1,"rgba(30, 58, 92, 0)"),n.fillStyle=u,n.beginPath(),n.ellipse(o,s+4,l*.56,c*.56,0,0,Math.PI*2),n.fill();return}let h=(a+1.5)*d;n.beginPath(),n.moveTo(o-p,s),n.lineTo(o,s+m),n.lineTo(o,s+m+h),n.lineTo(o-p,s+h),n.closePath(),n.fillStyle=a>=2?"#cbb78d":"#b7a47e",n.fill(),n.strokeStyle="rgba(42, 34, 28, 0.42)",n.lineWidth=.8,n.stroke(),n.beginPath(),n.moveTo(o+p,s),n.lineTo(o,s+m),n.lineTo(o,s+m+h),n.lineTo(o+p,s+h),n.closePath(),n.fillStyle=a>=2?"#606d86":"#505c74",n.fill(),n.stroke();let f=(e+t)%2===0,g=a>=2?f?"#ebe0c4":"#dfd2b1":f?"#cbd3a6":"#bec796";this.drawDiamond(o,s,l,c,g,"rgba(62, 50, 38, 0.36)",.9),a>=2&&(n.strokeStyle="rgba(255, 248, 220, 0.55)",n.lineWidth=1.2,n.beginPath(),n.moveTo(o-p+1,s),n.lineTo(o,s-m+1),n.stroke(),n.font="800 8px Inter, sans-serif",n.textAlign="center",n.fillStyle="rgba(54, 42, 24, 0.72)",n.fillText("\u25B2+2",o,s+3))}drawPillar(e,t){let a=this.ctx,n=Ge(e,t,Math.max(0,this.getSimElev(e,t)),we,this.cam,this.width,this.height),{sx:i,sy:o,tw:s,th:l}=n;if(a.save(),a.fillStyle="rgba(18, 24, 40, 0.42)",a.beginPath(),a.ellipse(i+3,o+2,s*.28,l*.24,.15,0,Math.PI*2),a.fill(),this.pillarImg&&this.pillarImg.complete&&this.pillarImg.naturalWidth>0){let m=s*1.48,h=m*.68;a.drawImage(this.pillarImg,i-h/2,o-m*.9+l*.15,h,m),a.restore();return}let c=s*.38,d=s*.92,p=a.createLinearGradient(i-c/2,o-d,i+c/2,o);p.addColorStop(0,"#f3ebd4"),p.addColorStop(.55,"#cfc3a6"),p.addColorStop(1,"#798199"),a.fillStyle=p,a.strokeStyle="#3b332b",a.lineWidth=1.1,a.beginPath(),a.roundRect(i-c/2,o-d,c,d,3),a.fill(),a.stroke(),a.fillStyle="#fae6b1",a.beginPath(),a.roundRect(i-c*.65,o-d-3,c*1.3,6,2),a.fill(),a.stroke(),a.restore()}drawHero(e,t){let a=this.ctx,n=Math.max(0,this.getSimElev(e,t)),i=Ge(e,t,n,we,this.cam,this.width,this.height),{sx:o,sy:s,tw:l,th:c}=i,d=.5+Math.sin(this.simTime*4.2)*.5;a.save();let p=a.createRadialGradient(o,s,2,o,s,l*.58);p.addColorStop(0,`rgba(56, 189, 248, ${.38+d*.16})`),p.addColorStop(1,"rgba(56, 189, 248, 0)"),a.fillStyle=p,a.beginPath(),a.ellipse(o,s+1,l*.52,c*.46,0,0,Math.PI*2),a.fill(),a.strokeStyle="#fde047",a.lineWidth=2,a.beginPath(),a.ellipse(o,s+1,l*.36,c*.32,0,0,Math.PI*2),a.stroke();let m=o+l*.31,h=s+c*.31;a.fillStyle="#fde047",a.strokeStyle="#1e293b",a.lineWidth=1,a.beginPath(),a.moveTo(m+5,h+2),a.lineTo(m-2,h-3),a.lineTo(m-3,h+4),a.closePath(),a.fill(),a.stroke();let f=Math.sin(this.simTime*3.1)*1.4;if(this.heroImg&&this.heroImg.complete&&this.heroImg.naturalWidth>0){let g=l*1.08;a.drawImage(this.heroImg,o-g/2,s-g*.86+c*.14+f,g,g)}else{let g=l*.24,u=s-g*1.35+f;a.fillStyle="#1d4ed8",a.strokeStyle="#fef08a",a.lineWidth=1.8,a.beginPath(),a.moveTo(o,u-g*1.25),a.lineTo(o+g,u+g*.75),a.lineTo(o-g,u+g*.75),a.closePath(),a.fill(),a.stroke(),a.fillStyle="#38bdf8",a.beginPath(),a.arc(o,u-g*1.05,g*.55,0,Math.PI*2),a.fill(),a.stroke()}a.restore()}drawDummy(e,t,a,n){let i=this.ctx,o=Math.max(0,this.getSimElev(e,t)),s=Ge(e,t,o,we,this.cam,this.width,this.height),l=s.sx+a,{sy:c,tw:d,th:p}=s;i.save(),i.fillStyle="rgba(22, 26, 40, 0.30)",i.beginPath(),i.ellipse(s.sx+2,c+2,d*.24,p*.22,.15,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(248, 113, 113, 0.78)",i.lineWidth=1.6,i.beginPath(),i.ellipse(s.sx,c+1,d*.34,p*.3,0,0,Math.PI*2),i.stroke();let m=7,h=Math.sin(this.simTime*5.2)*3.2;if(this.harpyImg&&this.harpyImg.complete&&this.harpyImg.naturalWidth>0){let b=d*1.1;i.save(),i.translate(l,c-m+h+p*.14),i.scale(-1,1),i.drawImage(this.harpyImg,-b/2,-b*.86,b,b),i.restore()}else{let b=d*.24,I=c-b*1.5-m+h;i.fillStyle="#9333ea",i.strokeStyle="#fda4af",i.lineWidth=1.6,i.beginPath(),i.arc(l,I,b*.75,0,Math.PI*2),i.fill(),i.stroke()}n>.02&&(i.fillStyle=`rgba(255, 251, 235, ${n})`,i.beginPath(),i.arc(l,c-d*.44,d*.34,0,Math.PI*2),i.fill());let f=Ge(ye.x,ye.y,Math.max(0,this.getSimElev(ye.x,ye.y)),we,this.cam,this.width,this.height);i.font="800 8.5px Inter, sans-serif",i.textAlign="center";let g="Harpia Alvo",u=i.measureText(g).width+10,x=14,y=f.sx+d*.54+u/2,w=Math.min(this.width-u/2-6,Math.max(s.sx+d*.24,y)),E=Math.max(6,c-d*1.16-m+h-x);i.fillStyle="rgba(28, 16, 28, 0.90)",i.strokeStyle="rgba(253, 164, 175, 0.80)",i.lineWidth=1,i.beginPath(),i.roundRect(w-u/2,E,u,x,4),i.fill(),i.stroke(),i.fillStyle="#ffe4e6",i.fillText(g,w,E+10),i.restore()}drawFrame(){if(this.destroyed)return;let e=this.ctx;e.clearRect(0,0,this.width,this.height);let t=e.createRadialGradient(this.width*.16,this.height*.1,4,this.width*.16,this.height*.1,this.width*.75);t.addColorStop(0,"rgba(255, 232, 168, 0.18)"),t.addColorStop(1,"rgba(255, 232, 168, 0)"),e.fillStyle=t,e.fillRect(0,0,this.width,this.height);let a=this.resolved,n=a?this.isSupportSkill(a):!1,i=this.getActivePreviewTarget(),o=a?this.getPreviewAffectedTiles(i):[],s=new Set(o.map(g=>Ot(g.x,g.y))),l=a?this.computePreviewKnockbacks(i,o):[],c=Math.sin(this.simTime*5.2);this.drawTerrainTile(Qt.x,Qt.y,-1);for(let g=0;g<=(we-1)*2;g++)for(let u=0;u<we;u++){let x=g-u;if(x<0||x>=we)continue;let y=this.getSimElev(u,x);if(y<0||(this.drawTerrainTile(u,x,y),!a))continue;let w=Ge(u,x,y,we,this.cam,this.width,this.height),E=Ot(u,x),b=this.validSet.has(E),I=s.has(E);if(b&&this.drawDiamond(w.sx,w.sy,w.tw*.86,w.th*.86,n?"rgba(74, 222, 128, 0.30)":"rgba(56, 189, 248, 0.32)",n?"rgba(187, 247, 208, 0.92)":"rgba(186, 230, 253, 0.92)",1.4),I){let S=.88+c*.03;this.drawDiamond(w.sx,w.sy,w.tw*S,w.th*S,n?"rgba(52, 211, 153, 0.44)":"rgba(249, 115, 22, 0.44)",n?"#a7f3d0":"#fef08a",2)}this.hoverTile&&this.hoverTile.x===u&&this.hoverTile.y===x&&this.drawDiamond(w.sx,w.sy,w.tw*.92,w.th*.92,b?"rgba(255, 251, 235, 0.34)":"rgba(248, 113, 113, 0.22)",b?"#ffffff":"rgba(252, 165, 165, 0.88)",2)}{let g=Ge(Qt.x,Qt.y,-1,we,this.cam,this.width,this.height),u=.5+Math.sin(this.simTime*4.5)*.5;e.save(),e.setLineDash([4,3]),this.drawDiamond(g.sx,g.sy,g.tw*.84,g.th*.84,"rgba(15, 23, 42, 0.32)",`rgba(248, 113, 113, ${.65+u*.3})`,1.5),e.setLineDash([]),e.font="800 8.5px Inter, sans-serif",e.textAlign="center",e.strokeStyle="rgba(10, 14, 24, 0.9)",e.lineWidth=2.5,e.strokeText("ABISMO",g.sx,g.sy+4),e.fillStyle="#fecaca",e.fillText("ABISMO",g.sx,g.sy+4),e.restore()}let d=this.pulseRemaining>0?1-this.pulseRemaining/this.pulseDuration:0,p=s.has(Ot(this.dummyCoord.x,this.dummyCoord.y)),m=p&&d>.25&&d<.72?Math.sin(d*58)*3.5*(1-d):0,h=p&&d>.22&&d<.48?Math.sin((d-.22)/.26*Math.PI)*.72:0;for(let g=0;g<=(we-1)*2;g++)for(let u=0;u<we;u++){let x=g-u;x<0||x>=we||(u===ct.x&&x===ct.y&&this.drawPillar(u,x),u===ye.x&&x===ye.y&&this.drawHero(u,x),u===this.dummyCoord.x&&x===this.dummyCoord.y&&this.drawDummy(u,x,m,h))}if(this.hoverBlockedLoS&&this.hoverTile){let g=Ge(ye.x,ye.y,Math.max(0,this.getSimElev(ye.x,ye.y)),we,this.cam,this.width,this.height),u=Ge(ct.x,ct.y,0,we,this.cam,this.width,this.height),x=Ge(this.hoverTile.x,this.hoverTile.y,Math.max(0,this.getSimElev(this.hoverTile.x,this.hoverTile.y)),we,this.cam,this.width,this.height);e.save(),e.strokeStyle="rgba(248, 113, 113, 0.85)",e.lineWidth=2,e.setLineDash([5,4]),e.beginPath(),e.moveTo(g.sx,g.sy-8),e.lineTo(u.sx,u.sy-14),e.stroke(),e.strokeStyle="rgba(148, 163, 184, 0.45)",e.beginPath(),e.moveTo(u.sx,u.sy-14),e.lineTo(x.sx,x.sy-6),e.stroke(),e.setLineDash([]),e.font="800 9.5px Inter, sans-serif",e.textAlign="center";let y="BLOQUEADO!",w=e.measureText(y).width+10;e.fillStyle="rgba(36, 14, 18, 0.92)",e.strokeStyle="#f87171",e.lineWidth=1.2,e.beginPath(),e.roundRect(u.sx-w/2,u.sy-u.tw*1.15,w,16,5),e.fill(),e.stroke(),e.fillStyle="#fecaca",e.fillText(y,u.sx,u.sy-u.tw*1.15+11.2),e.restore()}let f=Math.max(.58,this.cam.tileW/54);for(let g of l){let u=Math.max(0,this.getSimElev(g.from.x,g.from.y)),x=Ge(g.from.x,g.from.y,u,we,this.cam,this.width,this.height),y=g.destElev<0?Ge(g.to.x,g.to.y,Math.max(0,u-1),we,this.cam,this.width,this.height):Ge(g.to.x,g.to.y,Math.max(0,g.destElev),we,this.cam,this.width,this.height),w=a?oa(this.simState.units[0],a):1,E=g.outcome==="ringout"?"RING-OUT!":g.outcome==="collision-prop"||g.outcome==="collision-unit"?"COLIS\xC3O!":g.outcome==="fall-drop"?`KB ${w} \u2022 \u2193`:`KB ${w}`;gi(e,{sx:x.sx,sy:x.sy-6},{sx:y.sx,sy:y.sy-6},g.outcome,E,this.simTime,f)}if(this.pulseRemaining>0&&a&&this.drawSimulationPulse(d,a,i,o,n),this.sparks.length>0){e.save();for(let g of this.sparks)e.globalAlpha=Math.max(0,g.life/g.max),e.fillStyle=g.color,e.beginPath(),e.arc(g.x,g.y,g.size,0,Math.PI*2),e.fill();e.restore()}}drawSimulationPulse(e,t,a,n,i){let o=this.ctx,s=Ge(ye.x,ye.y,0,we,this.cam,this.width,this.height),l=Ge(a.x,a.y,Math.max(0,this.getSimElev(a.x,a.y)),we,this.cam,this.width,this.height),c=i?"#6ee7b7":t.color||"#fde047";if(o.save(),(a.x!==ye.x||a.y!==ye.y)&&e<.42){let p=Math.min(1,e/.32),m=t.arcShot?Math.sin(p*Math.PI)*38:0,h=s.sx+(l.sx-s.sx)*p,f=s.sy-10+(l.sy-s.sy)*p-m;o.strokeStyle=c,o.lineWidth=3,o.globalAlpha=.85*(1-e/.42),o.beginPath(),o.moveTo(s.sx,s.sy-10),t.arcShot?o.quadraticCurveTo((s.sx+l.sx)/2,Math.min(s.sy,l.sy)-44,h,f):o.lineTo(h,f),o.stroke(),o.fillStyle="#fffbeb",o.beginPath(),o.arc(h,f,4.2,0,Math.PI*2),o.fill()}let d=Math.max(0,Math.min(1,(e-.14)/.86));if(d>0){let p=(1-d)*.9;for(let m of n){let h=Math.max(0,this.getSimElev(m.x,m.y)),f=Ge(m.x,m.y,h,we,this.cam,this.width,this.height),g=f.tw*(.18+d*.44),u=f.th*(.18+d*.44);o.globalAlpha=p,o.strokeStyle=c,o.lineWidth=2.4*(1-d*.5),o.beginPath(),o.ellipse(f.sx,f.sy,g,u,0,0,Math.PI*2),o.stroke()}}o.restore()}};var nl="juno-charsheet-css",Ta="junoCharacterSheetOverlay",wa=[{id:"overview",icon:"\u{1F464}",short:"Retrato",label:"Vis\xE3o Geral"},{id:"equipment",icon:"\u2694",short:"Itens",label:"Itens & Equipamentos"},{id:"cards",icon:"\u{1F0CF}",short:"Cartas",label:"Cartas (3 Slots)"},{id:"skills",icon:"\u2726",short:"Skills",label:"Skills & Evolu\xE7\xF5es"},{id:"preview",icon:"\u{1F441}",short:"Tiles",label:"Preview de Tiles"}],Es=["mainHand","offHand","armor"],fa={mainHand:"M\xE3o Principal",offHand:"M\xE3o Secund\xE1ria",armor:"Armadura"},Dd={weapon1h:"Arma 1M",weapon2h:"Arma 2M",shield:"Escudo",armor:"Armadura"},qd={guardian:"\u{1F6E1} Guardi\xE3o",tactical:"\u{1F3AF} T\xE1tico",aggressive:"\u2694 Agressivo",support:"\u271A Suporte"},il={epic:4,rare:3,uncommon:2,common:1},_d=[{key:"maxHp",label:"HP"},{key:"atk",label:"ATK"},{key:"matk",label:"MATK"},{key:"rangedAtk",label:"DIST"},{key:"def",label:"DEF"},{key:"mdef",label:"DEFM"},{key:"spd",label:"Vel"},{key:"maxPm",label:"PM"},{key:"jump",label:"Salto"},{key:"critPct",label:"CRIT",suffix:"%"},{key:"evasionPct",label:"ESQ",suffix:"%"},{key:"vsFlyingBonusPct",label:"Luz vs Voador",format:r=>`+${r}% Luz vs Voador`},{key:"turn1BonusPm",label:"PM Turno 1",format:r=>`+${r} PM Turno 1`},{key:"regenPerTurn",label:"Regen",format:r=>`Regen +${r} HP/t`},{key:"startShield",label:"Escudo Inicial",format:r=>`Escudo Inicial +${r}`},{key:"collisionBonusPct",label:"Colis\xE3o",format:r=>`+${r}% Colis\xE3o`},{key:"collisionDmgRedPct",label:"Res. Colis\xE3o",format:r=>`-${r}% Dano Colis\xE3o`},{key:"kbBonus",label:"Empurr\xE3o",format:r=>`+${r} KB Melee`},{key:"backstabBonusPct",label:"Costas",format:r=>`+${r}% Costas`},{key:"highGroundBonusPct",label:"Terreno Alto",format:r=>`+${r}% Terreno Alto`},{key:"healBonusPct",label:"Cura",format:r=>`+${r}% Cura`},{key:"elemDmgPct",label:"Elemental",format:r=>`+${r}% Elemental`},{key:"furyGainPct",label:"F\xFAria",format:r=>`+${r}% F\xFAria`}],sl=[{key:"maxHp",label:"HP"},{key:"atk",label:"ATK"},{key:"matk",label:"MATK"},{key:"rangedAtk",label:"DIST"},{key:"def",label:"DEF"},{key:"mdef",label:"DEFM"},{key:"spd",label:"VEL"},{key:"critPct",label:"CRIT%",suffix:"%"},{key:"evasionPct",label:"ESQ%",suffix:"%"}],Od=[{key:"maxHp",label:"HP"},{key:"atk",label:"ATK"},{key:"matk",label:"MATK"},{key:"rangedAtk",label:"DIST"},{key:"def",label:"DEF"},{key:"mdef",label:"DEFM"},{key:"spd",label:"VEL"},{key:"maxPm",label:"PM"},{key:"jump",label:"Salto"},{key:"critPct",label:"CRIT",suffix:"%"},{key:"evasionPct",label:"ESQ",suffix:"%"},{key:"startShield",label:"Esc.Inic"},{key:"regenPerTurn",label:"Regen"},{key:"vsFlyingBonusPct",label:"vs Voador",suffix:"%"},{key:"collisionBonusPct",label:"Colis\xE3o",suffix:"%"},{key:"collisionDmgRedPct",label:"Res.Col",suffix:"%"},{key:"kbBonus",label:"KB"},{key:"backstabBonusPct",label:"Costas",suffix:"%"},{key:"highGroundBonusPct",label:"Alt",suffix:"%"},{key:"healBonusPct",label:"Cura",suffix:"%"},{key:"elemDmgPct",label:"Elem",suffix:"%"},{key:"furyGainPct",label:"F\xFAria",suffix:"%"},{key:"turn1BonusPm",label:"PM T1"}];function Nd(r){return{str:r.str,agi:r.agi,vit:r.vit,int:r.int,dex:r.dex,luk:r.luk}}function Fd(r,e){return Kt.every(t=>r[t]===e[t])}function Ln(r){let e=Object.keys(r.save.heroes),t=["h1","h2","h3","h4","h5"];return[...t.filter(a=>e.includes(a)),...e.filter(a=>!t.includes(a))]}function zd(r,e){let t=r.indexOf(e),a=t>=0?t+1:1;return`N\xBA ${String(a).padStart(2,"0")}`}function Ri(r,e=6){let t=[];for(let a of _d){let n=r[a.key];if(!(typeof n!="number"||n===0)){if(a.format)t.push(a.format(n));else{let i=n>0?"+":"";t.push(`${i}${n}${a.suffix??""} ${a.label}`)}if(t.length>=e)break}}return t}function ol(r,e){if(r.isPassive)return"\u25C8 Passiva (0 PA)";let t=r.selfCastOnly&&e.maxRange===0?"Pr\xF3prio":e.minRange===e.maxRange?`Alc ${e.minRange}`:`Alc ${e.minRange}\u2013${e.maxRange}`;return`\u25C6 ${r.isUltimate?"100% F\xFAria":`${e.pa} PA`} \u2022 ${t}`}function Gd(r,e,t,a){let n=r.save.heroes[e],i=ot[t.defId];if(!n||!i)return null;let o=r.state.stage.spawns.find(p=>p.id===e),s=Lt(e,n,o,r.save.ownedEquipment),l={mainHand:n.equipped?.mainHand??null,offHand:n.equipped?.offHand??null,armor:n.equipped?.armor??null};i.kind==="weapon2h"?(l.mainHand=t.instanceId,l.offHand=null):a==="offHand"?(ht(l.mainHand,r.save.ownedEquipment)?.def.kind==="weapon2h"&&(l.mainHand=null),l.mainHand===t.instanceId&&(l.mainHand=null),l.offHand=t.instanceId):a==="mainHand"?(l.offHand===t.instanceId&&(l.offHand=null),l.mainHand=t.instanceId):l.armor=t.instanceId;let c=Lt(e,{...n,equipped:l},o,r.save.ownedEquipment),d={};for(let p of Object.keys(s))d[p]=c[p]-s[p];return d}function rl(r,e){if(!r.save.heroes[e])return[];let a=st[e]??"swordsman",n=Ke[a],i=r.getHeroClass(e),o=new Set,s=[],l=(c,d)=>{if(!c||o.has(c))return;let p=r.getSkillDef(c)??be[c];!p||p.isUltimate||(o.add(c),s.push({id:c,source:d}))};n&&(n.skills.forEach(c=>l(c,"tier1")),l(n.passiveId,"tier1")),i&&i.id!==n?.id&&(i.skills.forEach(c=>l(c,"tier2")),l(i.passiveId,"tier2"));for(let c of r.getHeroSkillPool(e))l(c,"learned");return s}var Vd=`
/* \u2500\u2500 Cr\xF4nicas de Juno: Tela 4 \u2014 Ficha & Invent\xE1rio (Tactics Ogre \xD7 RO) \u2500\u2500 */
#${Ta} {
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

#${Ta}.hidden {
  display: none !important;
}

#${Ta} *,
#${Ta} *::before,
#${Ta} *::after {
  box-sizing: border-box;
}

#${Ta} :where(button, [tabindex]):focus-visible {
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
`,Pi=class{constructor(e){T(this,"cb");T(this,"engine",null);T(this,"selectedHeroId","h1");T(this,"activeTab","overview");T(this,"equipSlotFilter","all");T(this,"equipCompatOnly",!0);T(this,"selectedCardSlot",0);T(this,"selectedPreviewSkillId","");T(this,"draftRoStats",wt("h1"));T(this,"previewWidget",null);T(this,"tooltipDisposers",[]);T(this,"visible",!1);T(this,"root");T(this,"toastEl");T(this,"toastTimer",null);T(this,"previousFocus",null);T(this,"keyHandler");this.cb=e,this.ensureStyles(),this.root=this.ensureRoot(),this.toastEl=this.ensureToastEl(),this.keyHandler=t=>{this.visible&&t.key==="Escape"&&(t.preventDefault(),this.cb.onPlaySfx?.("click"),this.cb.onBackToSquad())},window.addEventListener("keydown",this.keyHandler)}show(e,t){this.engine=e;let a=Ln(e);this.selectedHeroId=e.save.heroes[t]?t:a[0]??"h1",this.syncDraftFromSaved(),this.ensureValidPreviewSkill(),this.visible||(this.previousFocus=document.activeElement instanceof HTMLElement?document.activeElement:null),this.visible=!0,this.root.classList.remove("hidden"),this.render(!1),this.root.querySelector("#jcsBackBtn")?.focus()}refresh(e){if(this.engine=e,e.save.heroes[this.selectedHeroId]){let t=e.previewHeroRoStats(this.selectedHeroId,this.draftRoStats);(!t||!t.valid)&&this.syncDraftFromSaved()}else{let t=Ln(e);this.selectedHeroId=t[0]??"h1",this.syncDraftFromSaved()}this.ensureValidPreviewSkill(),this.visible&&this.render(!0)}hide(){this.visible=!1,this.disposeTooltips(),dt(),this.destroyPreviewWidget(),this.root.classList.add("hidden"),this.toastTimer!==null&&(window.clearTimeout(this.toastTimer),this.toastTimer=null),this.toastEl.classList.add("hidden"),this.previousFocus&&document.contains(this.previousFocus)&&this.previousFocus.focus(),this.previousFocus=null}isVisible(){return this.visible}getSelectedHeroId(){return this.selectedHeroId}ensureStyles(){if(rt(),document.getElementById(nl))return;let e=document.createElement("style");e.id=nl,e.textContent=Vd,document.head.appendChild(e)}ensureRoot(){let e=document.getElementById(Ta);if(e)return e;let t=document.createElement("div");return t.id=Ta,t.className="hidden",t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),t.setAttribute("aria-labelledby","jcsHeroNameHeading"),document.body.appendChild(t),t}ensureToastEl(){let e=this.root.querySelector(".jcs-toast");if(e)return e;let t=document.createElement("div");return t.className="jcs-toast hidden",t.setAttribute("role","status"),t.setAttribute("aria-live","polite"),t}notifyToast(e){this.toastEl.textContent=e,this.toastEl.classList.remove("hidden"),this.toastTimer!==null&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.toastEl.classList.add("hidden"),this.toastTimer=null},2400)}destroyPreviewWidget(){this.previewWidget&&(this.previewWidget.destroy(),this.previewWidget=null)}disposeTooltips(){for(let e of this.tooltipDisposers)e();this.tooltipDisposers=[]}registerTooltip(e,t){this.tooltipDisposers.push(An(e,()=>{let a=t();return a?{...a,context:"sheet"}:null},1e3))}syncDraftFromSaved(){if(!this.engine)return;let e=this.engine.save.heroes[this.selectedHeroId],t=wt(this.selectedHeroId);this.draftRoStats=Nd(e?.roStats??t)}hasUnsavedRoDraft(){if(!this.engine)return!1;let e=this.engine.save.heroes[this.selectedHeroId];if(!e)return!1;let t=e.roStats??wt(this.selectedHeroId);return!Fd(this.draftRoStats,t)}ensureValidPreviewSkill(){if(!this.engine)return;let e=this.getPreviewableSkillIds(this.selectedHeroId);if(e.length===0){this.selectedPreviewSkillId="";return}if(!this.selectedPreviewSkillId||!e.includes(this.selectedPreviewSkillId)){let a=this.engine.save.heroes[this.selectedHeroId]?.equippedSkills?.[0];this.selectedPreviewSkillId=a&&e.includes(a)?a:e[0]}}getPreviewableSkillIds(e){if(!this.engine)return[];let t=this.engine.getHeroClass(e),a=rl(this.engine,e).map(n=>n.id);return t.ultimateId&&(this.engine.getSkillDef(t.ultimateId)??be[t.ultimateId])&&a.push(t.ultimateId),a}switchHero(e){!this.engine||e===this.selectedHeroId||(this.hasUnsavedRoDraft()&&this.notifyToast("Rascunho de atributos n\xE3o salvo descartado."),this.cb.onPlaySfx?.("click"),this.selectedHeroId=e,this.syncDraftFromSaved(),this.selectedPreviewSkillId="",this.ensureValidPreviewSkill(),this.render(!1))}switchTab(e){this.activeTab!==e&&(this.cb.onPlaySfx?.("click"),this.activeTab=e,e==="preview"&&this.ensureValidPreviewSkill(),this.render(!1))}render(e=!0){if(!this.engine)return;let t=this.engine,a=this.selectedHeroId,n=t.save.heroes[a];if(!n)return;let i=e?this.root.querySelector(".jcs-center-scroll")?.scrollTop??0:0,o=e?this.root.querySelector(".jcs-right-inner")?.scrollTop??0:0;this.disposeTooltips(),dt(),this.destroyPreviewWidget(),this.root.innerHTML="";let s=document.createElement("div");s.className="jcs-shell",s.appendChild(this.buildHeader(t,a,n));let l=document.createElement("div");if(l.className="jcs-body",l.appendChild(this.buildTabRail(t,a,n)),l.appendChild(this.buildCenterColumn(t,a,n)),l.appendChild(this.buildRightColumn(t,a,n)),s.appendChild(l),s.appendChild(this.buildFooterCarousel(t,a)),s.appendChild(this.toastEl),this.root.appendChild(s),e){let c=this.root.querySelector(".jcs-center-scroll"),d=this.root.querySelector(".jcs-right-inner");c&&(c.scrollTop=i),d&&(d.scrollTop=o)}}buildHeader(e,t,a){let n=e.getHeroClass(t),i=Ln(e),o=zd(i,t),s=ln(a.level),l=Math.min(100,Math.round(a.xp/Math.max(1,s)*100)),c=e.getHeroDerivedStats(t),d=xn[t]?.maxPa??3,p=document.createElement("header");return p.className="jcs-header",p.innerHTML=`
      <div class="jcs-head-hero">
        <div class="jcs-sprite-pedestal">
          <img src="${Fa[n.sprite]}" alt="${F(n.name)}" />
        </div>
        <div class="jcs-head-titles">
          <div class="jcs-head-title-row">
            <span class="jcs-hero-num">${o}</span>
            <h1 id="jcsHeroNameHeading" class="jcs-font-title jcs-hero-name">${F(n.emblem)} ${F(n.name)}</h1>
            <span class="jcs-tier-badge ${n.tier===2?"t2":"t1"}">Tier ${n.tier}</span>
          </div>
          <div class="jcs-head-sub-row">
            <span style="color:${n.accent};font-weight:700">${F(n.role)}</span>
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
        <div class="jcs-stat-chip"><span>PA</span><strong>${d}</strong></div>
        <div class="jcs-stat-chip"><span>PM</span><strong>${c?.maxPm??4}</strong></div>
        <div class="jcs-stat-chip"><span>Salto</span><strong>${c?.jump??1}</strong></div>
      </div>

      <div class="jcs-head-right">
        <div class="jcs-gold-pill" title="Tesouro do esquadr\xE3o">\u{1FA99} ${e.save.gold} Ouro</div>
        <button id="jcsBackBtn" type="button" class="juno-btn-glass jcs-back-btn">\u2190 Voltar \xE0 Equipe</button>
      </div>
    `,p.querySelector("#jcsBackBtn").onclick=()=>{this.cb.onPlaySfx?.("click"),this.cb.onBackToSquad()},p}buildTabRail(e,t,a){let n=document.createElement("aside");n.className="jcs-card jcs-rail",n.setAttribute("aria-label","Navega\xE7\xE3o da ficha");let i=document.createElement("div");i.className="jcs-tablist",i.setAttribute("role","tablist"),i.setAttribute("aria-orientation","vertical"),i.setAttribute("aria-label","Se\xE7\xF5es da ficha");let o=e.canEvolve(t),s=Es.filter(c=>!!a.equipped?.[c]).length,l=(a.equippedCards??[]).filter(Boolean).length;return wa.forEach((c,d)=>{let p=document.createElement("button");p.type="button",p.id=`jcs-tab-${c.id}`,p.className="jcs-tab-btn",p.setAttribute("role","tab");let m=this.activeTab===c.id;p.setAttribute("aria-selected",String(m)),p.tabIndex=m?0:-1;let h="";c.id==="skills"?o?h='<span class="jcs-rail-badge evo" title="Evolu\xE7\xE3o Tier 2 dispon\xEDvel">EVO</span>':a.skillPoints>0&&(h=`<span class="jcs-rail-badge pts" title="${a.skillPoints} ponto(s) de skill">${a.skillPoints}</span>`):c.id==="cards"?h=`<span class="jcs-rail-badge">${l}/3</span>`:c.id==="equipment"&&(h=`<span class="jcs-rail-badge">${s}/3</span>`),p.innerHTML=`
        ${h}
        <span class="jcs-tab-ico" aria-hidden="true">${c.icon}</span>
        <span class="jcs-tab-lbl">${F(c.short)}</span>
      `,p.onclick=()=>this.switchTab(c.id),p.onkeydown=f=>{let g=-1;if(f.key==="ArrowDown"||f.key==="ArrowRight"?g=(d+1)%wa.length:f.key==="ArrowUp"||f.key==="ArrowLeft"?g=(d-1+wa.length)%wa.length:f.key==="Home"?g=0:f.key==="End"&&(g=wa.length-1),g>=0){f.preventDefault();let u=wa[g];this.switchTab(u.id),this.root.querySelector(`#jcs-tab-${u.id}`)?.focus()}},i.appendChild(p)}),n.appendChild(i),n}buildCenterColumn(e,t,a){let n=document.createElement("main");n.className="jcs-card jcs-col jcs-col-center",n.setAttribute("role","tabpanel"),n.setAttribute("aria-labelledby",`jcs-tab-${this.activeTab}`);let i=wa.find(c=>c.id===this.activeTab)??wa[0],o=e.getHeroClass(t),s=document.createElement("div");s.className="jcs-center-head",s.innerHTML=`
      <h2 class="jcs-font-title jcs-center-title">${i.icon} ${F(i.label)}</h2>
      <span class="jcs-center-sub">${F(o.name)} \u2022 Passe o mouse 1s sobre skills para detalhes completos</span>
    `,n.appendChild(s);let l=document.createElement("div");switch(l.className="jcs-center-scroll jcs-scroll juno-scroll",this.activeTab){case"overview":this.renderOverviewPanel(l,e,t,a);break;case"equipment":this.renderEquipmentPanel(l,e,t,a);break;case"cards":this.renderCardsPanel(l,e,t,a);break;case"skills":this.renderSkillsPanel(l,e,t,a);break;case"preview":this.renderPreviewPanel(l,e,t,a);break}return n.appendChild(l),n}buildEquipSlotsContainer(e,t,a,n){let i=e.getHeroClass(t),o=ht(a.equipped?.mainHand,e.save.ownedEquipment),s=o?.def.kind==="weapon2h",l=document.createElement("div");l.className=n==="overview"?"jcs-slots-stack":"jcs-slots-grid-3";for(let c of Es){let d=a.equipped?.[c]??null,p=ht(d,e.save.ownedEquipment),m=c==="offHand"&&s,h=n==="panel"&&this.equipSlotFilter===c,f=document.createElement("div");f.className=`jcs-slot-card ${h?"focused":""} ${m?"locked-2h":""}`;let g=document.createElement("button");if(g.type="button",g.className="jcs-slot-main-btn",m)g.innerHTML=`
          <span class="jcs-slot-ico" aria-hidden="true">\u{1F512}</span>
          <span class="jcs-slot-body">
            <span class="jcs-slot-kicker">${fa[c]}</span>
            <span class="jcs-slot-name" style="color:#94a3b8">Travado por Arma 2M</span>
            <span class="jcs-slot-sub">${F(o.def.name)}</span>
          </span>
        `;else if(p){let u=la(p.def.id,p.rarity),x=Ri(u,3).join(" \u2022 "),y=jt[p.rarity],w=Dt[p.rarity];g.innerHTML=`
          <span class="jcs-slot-ico" style="border-color:${y}">${p.def.icon}</span>
          <span class="jcs-slot-body">
            <span class="jcs-slot-kicker">
              <span>${fa[c]}</span>
              <span class="jcs-rarity-tag" style="color:${y}">${w}</span>
            </span>
            <span class="jcs-slot-name" style="color:${y}">${F(p.def.name)}</span>
            <span class="jcs-slot-sub">${F(x||p.def.desc)}</span>
          </span>
        `}else{let u=c==="offHand"?on(i.id)?"Escudo ou 2\xAA Arma 1M":"Escudo ou Vazio":"Clique para equipar";g.innerHTML=`
          <span class="jcs-slot-ico" style="opacity:0.45">+</span>
          <span class="jcs-slot-body">
            <span class="jcs-slot-kicker">${fa[c]}</span>
            <span class="jcs-slot-name" style="color:#94a3b8">\u2014 Vazio \u2014</span>
            <span class="jcs-slot-sub">${u}</span>
          </span>
        `}if(g.onclick=()=>{this.cb.onPlaySfx?.("click"),this.equipSlotFilter=c,this.activeTab!=="equipment"&&(this.activeTab="equipment"),this.render(!1)},f.appendChild(g),p&&!m){let u=document.createElement("button");u.type="button",u.className="jcs-clear-btn",u.textContent="\xD7",u.setAttribute("aria-label",`Desequipar ${fa[c]}`),u.title=`Remover ${p.def.name}`,u.onclick=x=>{x.stopPropagation(),e.unequipHeroSlot(t,c)&&(this.cb.onPlaySfx?.("undo"),this.notifyToast(`${p.def.name} removido de ${fa[c]}.`),this.cb.onDataChanged(),this.render(!0))},f.appendChild(u)}l.appendChild(f)}return l}buildCardSlotsContainer(e,t,a,n){let i=document.createElement("div");return i.className=n==="overview"?"jcs-slots-stack":"jcs-slots-grid-3",[0,1,2].forEach(o=>{let s=a.equippedCards?.[o]??null,l=s?Xe[s]:void 0,c=n==="panel"&&this.selectedCardSlot===o,d=document.createElement("div");d.className=`jcs-slot-card ${c?"focused":""}`;let p=document.createElement("button");if(p.type="button",p.className="jcs-slot-main-btn",n==="panel"&&p.setAttribute("aria-pressed",String(c)),l){let m=e.save.ownedCards?.[l.id]??0,h=_a(e.save,l.id),f=jt[l.rarity],g=Ri(l.effects,3).join(" \u2022 ");p.innerHTML=`
          <span class="jcs-slot-ico" style="border-color:${f}">${l.icon}</span>
          <span class="jcs-slot-body">
            <span class="jcs-slot-kicker">
              <span>Slot ${o+1}</span>
              <span style="color:#fde68a">(${h}/${m} uso)</span>
            </span>
            <span class="jcs-slot-name" style="color:${f}">${F(l.name)}</span>
            <span class="jcs-slot-sub">${F(g)}</span>
          </span>
        `}else p.innerHTML=`
          <span class="jcs-slot-ico" style="opacity:0.45">\u{1F0CF}</span>
          <span class="jcs-slot-body">
            <span class="jcs-slot-kicker">Slot ${o+1}</span>
            <span class="jcs-slot-name" style="color:#94a3b8">\u2014 Vazio \u2014</span>
            <span class="jcs-slot-sub">Clique para escolher carta</span>
          </span>
        `;if(p.onclick=()=>{this.cb.onPlaySfx?.("click"),this.selectedCardSlot=o,this.activeTab!=="cards"&&(this.activeTab="cards"),this.render(!1)},d.appendChild(p),l){let m=document.createElement("button");m.type="button",m.className="jcs-clear-btn",m.textContent="\xD7",m.setAttribute("aria-label",`Remover carta do Slot ${o+1}`),m.title=`Remover ${l.name}`,m.onclick=h=>{h.stopPropagation(),e.unequipHeroCard(t,o)&&(this.cb.onPlaySfx?.("undo"),this.notifyToast(`${l.name} removida do Slot ${o+1}.`),this.cb.onDataChanged(),this.render(!0))},d.appendChild(m)}i.appendChild(d)}),i}renderOverviewPanel(e,t,a,n){let i=t.getHeroClass(a),o=on(i.id),s=Es.filter(S=>!!n.equipped?.[S]).length,l=(n.equippedCards??[]).filter(Boolean).length,c=t.canEvolve(a),d=document.createElement("div");d.className="jcs-ov-hero",d.innerHTML=`
      <div class="jcs-portrait-frame">
        <img src="${bt[i.portrait]}" alt="Retrato de ${F(i.name)}" />
        <span class="jcs-portrait-emblem">${F(i.emblem)} Tier ${i.tier}</span>
      </div>
      <div class="jcs-ov-identity">
        <div class="jcs-ov-head-row">
          <div>
            <div style="font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:0.08em;color:${i.accent}">
              ${F(i.role)}
            </div>
            <h3 class="jcs-font-title" style="margin:2px 0 0;font-size:20px;font-weight:700;color:#fff8e7">
              ${F(i.name)}
            </h3>
          </div>
          <span class="jcs-style-badge">${o?"\u2694 Dual Wield (1M + 1M)":"\u{1F6E1} Arma + Escudo"}</span>
        </div>

        <div class="jcs-parchment-note">${F(i.tagline)}</div>

        <div>
          <div style="font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:0.06em;color:#dfc37d;margin-bottom:5px">
            Postura no Modo Autom\xE1tico
          </div>
          <div class="jcs-role-pills" id="jcsOverviewRoles"></div>
        </div>

        ${c?`
          <button type="button" id="jcsOverviewEvoCta" class="jcs-action-btn emerald">
            \u2605 Evolu\xE7\xE3o Tier 2 Dispon\xEDvel! Abrir Skills &amp; Evolu\xE7\xF5es \u2192
          </button>
        `:""}
      </div>
    `;let p=d.querySelector("#jcsOverviewRoles"),m=n.aiRole??"tactical";for(let S of["guardian","tactical","aggressive","support"]){let j=document.createElement("button");j.type="button",j.className=`jcs-pill-btn ${m===S?"active":""}`,j.textContent=qd[S],j.onclick=()=>{t.setAIRole(a,S)&&(this.cb.onPlaySfx?.("click"),this.cb.onDataChanged(),this.render(!0))},p.appendChild(j)}let h=d.querySelector("#jcsOverviewEvoCta");h&&(h.onclick=()=>this.switchTab("skills")),e.appendChild(d);let f=document.createElement("div");f.className="jcs-ov-dashboard";let g=document.createElement("div");g.className="jcs-ov-box";let u=document.createElement("div");u.className="jcs-sec-head",u.innerHTML=`
      <h3 class="jcs-sec-title">\u2694 Equipamentos (${s}/3)</h3>
      <button type="button" class="jcs-link-btn" data-ov-jump="equipment">Gerenciar \u2192</button>
    `,g.appendChild(u),g.appendChild(this.buildEquipSlotsContainer(t,a,n,"overview"));let x=document.createElement("div");x.className="jcs-sec-head",x.style.marginTop="4px",x.innerHTML=`
      <h3 class="jcs-sec-title">\u{1F0CF} Cartas (${l}/3)</h3>
      <button type="button" class="jcs-link-btn" data-ov-jump="cards">Gerenciar \u2192</button>
    `,g.appendChild(x),g.appendChild(this.buildCardSlotsContainer(t,a,n,"overview"));let y=document.createElement("div");y.className="jcs-ov-box";let w=document.createElement("div");w.className="jcs-sec-head",w.innerHTML=`
      <h3 class="jcs-sec-title">\u2726 Loadout de Batalha (${n.equippedSkills.length}/${Fe})</h3>
      <button type="button" class="jcs-link-btn" data-ov-jump="skills">Editar Skills \u2192</button>
    `,y.appendChild(w);let E=document.createElement("div");E.className="jcs-loadout-list";for(let S=0;S<Fe;S++){let j=n.equippedSkills[S],P=j?t.getSkillDef(j)??be[j]:null,M=document.createElement("div");if(M.className=`jcs-loadout-row ${P?"":"empty"}`,P){let A=n.skills[P.id]??1,B=document.createElement("button");B.type="button",B.className="jcs-loadout-main",B.innerHTML=`
          <span class="jcs-slot-idx">[${S+1}]</span>
          <span>${P.icon}</span>
          <span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:700;color:#fff8e7">${F(P.name)}</span>
          <span class="jcs-tag ${P.isPassive?"pas":"act"}">${P.isPassive?"Pas":"Atv"}</span>
          <span style="font-size:10px;color:#fde68a;font-weight:800">Lv${A}</span>
        `,B.onclick=()=>this.switchTab("skills"),this.registerTooltip(B,()=>({skill:P,level:A,equipped:!0})),M.appendChild(B);let _=document.createElement("button");_.type="button",_.className="jcs-mini-icon-btn",_.textContent="\u{1F441}",_.setAttribute("aria-label",`Pr\xE9-visualizar tiles de ${P.name}`),_.title="Pr\xE9-visualizar Tiles 7\xD77",_.onclick=N=>{N.stopPropagation(),this.cb.onPlaySfx?.("click"),this.selectedPreviewSkillId=P.id,this.activeTab="preview",this.render(!1)},M.appendChild(_);let L=document.createElement("button");L.type="button",L.className="jcs-clear-btn",L.textContent="\xD7",L.setAttribute("aria-label",`Desequipar ${P.name} do slot ${S+1}`),L.title=`Desequipar ${P.name}`,L.onclick=N=>{N.stopPropagation(),t.unequipHeroSkill(a,P.id)&&(this.cb.onPlaySfx?.("undo"),this.notifyToast(`${P.name} removida do loadout.`),this.cb.onDataChanged(),this.render(!0))},M.appendChild(L)}else{let A=document.createElement("button");A.type="button",A.className="jcs-loadout-main",A.innerHTML=`
          <span class="jcs-slot-idx">[${S+1}]</span>
          <span>Slot livre \u2014 clique para escolher skill</span>
        `,A.onclick=()=>this.switchTab("skills"),M.appendChild(A)}E.appendChild(M)}let b=i.ultimateId?t.getSkillDef(i.ultimateId)??be[i.ultimateId]:null,I=document.createElement("div");if(I.className=`jcs-loadout-row ult ${b?"":"locked"}`,b){let S=document.createElement("button");S.type="button",S.className="jcs-loadout-main",S.innerHTML=`
        <span>${b.icon}</span>
        <span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:800;color:#fef08a">${F(b.name)}</span>
        <span class="jcs-tag ult">Suprema</span>
      `,S.onclick=()=>this.switchTab("skills"),this.registerTooltip(S,()=>({skill:b,level:1,equipped:!0})),I.appendChild(S);let j=document.createElement("button");j.type="button",j.className="jcs-mini-icon-btn",j.textContent="\u{1F441}",j.setAttribute("aria-label",`Pr\xE9-visualizar tiles de ${b.name}`),j.title="Pr\xE9-visualizar Tiles 7\xD77",j.onclick=P=>{P.stopPropagation(),this.cb.onPlaySfx?.("click"),this.selectedPreviewSkillId=b.id,this.activeTab="preview",this.render(!1)},I.appendChild(j)}else{let S=document.createElement("button");S.type="button",S.className="jcs-loadout-main",S.innerHTML=`<span>\u{1F512} Arte Suprema \u2022 Tier 2 (Nvl ${6})</span>`,S.onclick=()=>this.switchTab("skills"),I.appendChild(S)}E.appendChild(I),y.appendChild(E),f.appendChild(g),f.appendChild(y),f.querySelectorAll("[data-ov-jump]").forEach(S=>{S.onclick=()=>{let j=S.dataset.ovJump;j&&this.switchTab(j)}}),e.appendChild(f)}renderEquipmentPanel(e,t,a,n){let i=t.getHeroClass(a),o=on(i.id),s=t.save.ownedEquipment??[],l=ht(n.equipped?.mainHand,t.save.ownedEquipment),c=l?.def.kind==="weapon2h";e.appendChild(this.buildEquipSlotsContainer(t,a,n,"panel"));let d=document.createElement("div");d.className=`jcs-rule-banner ${c?"warn":""}`,d.textContent=c?`\u{1F512} Arma 2M ativa ("${l.def.name}") trava a M\xE3o Secund\xE1ria. Equipar um Escudo ou Arma 1M na M\xE3o Secund\xE1ria substituir\xE1 a arma de 2 M\xE3os.`:o?`\u2694 Dual Wield (${i.shortName}): M\xE3o Secund\xE1ria aceita Escudo, 2\xAA Arma 1M (50% ATK/MATK/DIST; b\xF4nus especiais 100%) ou pode ficar Vazia.`:`\u{1F6E1} Postura Padr\xE3o (${i.shortName}): M\xE3o Secund\xE1ria aceita Escudo ou pode ficar Vazia.`,e.appendChild(d);let p=document.createElement("div");p.className="jcs-filter-bar";let m=document.createElement("div");m.className="jcs-filter-group";let h=[{id:"all",label:"Todos"},{id:"mainHand",label:"M\xE3o Principal"},{id:"offHand",label:"M\xE3o Secund\xE1ria"},{id:"armor",label:"Armadura"}];for(let b of h){let I=document.createElement("button");I.type="button",I.className=`jcs-pill-btn ${this.equipSlotFilter===b.id?"active":""}`,I.textContent=b.label,I.onclick=()=>{this.cb.onPlaySfx?.("click"),this.equipSlotFilter=b.id,this.render(!1)},m.appendChild(I)}p.appendChild(m);let f=document.createElement("div");f.className="jcs-filter-group";let g=document.createElement("button");g.type="button",g.className=`jcs-pill-btn ${this.equipCompatOnly?"active":""}`,g.textContent=this.equipCompatOnly?`\u2713 Compat\xEDveis (${i.shortName})`:"Mostrar Todos",g.onclick=()=>{this.cb.onPlaySfx?.("click"),this.equipCompatOnly=!this.equipCompatOnly,this.render(!1)},f.appendChild(g),p.appendChild(f),e.appendChild(p);let u=b=>b.kind==="armor"?"armor":b.kind==="shield"?"offHand":b.kind==="weapon2h"?"mainHand":this.equipSlotFilter==="offHand"?"offHand":"mainHand",x=b=>this.equipSlotFilter==="all"?!0:this.equipSlotFilter==="mainHand"?b.kind==="weapon1h"||b.kind==="weapon2h":this.equipSlotFilter==="offHand"?b.kind==="shield"||b.kind==="weapon1h":b.kind==="armor",y=s.map(b=>{let I=ot[b.defId];if(!I||!x(I))return null;let S=u(I),j=yn(i.id,I,S),P=kn(t.save,b.instanceId),M=P?.heroId===a&&P.slot===S;return{item:b,def:I,targetSlot:S,compat:j,owner:P,equippedHere:M}}).filter(b=>!!b).filter(b=>this.equipCompatOnly?b.compat.ok||b.equippedHere:!0).sort((b,I)=>{if(b.equippedHere!==I.equippedHere)return b.equippedHere?-1:1;if(b.compat.ok!==I.compat.ok)return b.compat.ok?-1:1;let S=il[I.item.rarity]-il[b.item.rarity];return S!==0?S:b.def.name.localeCompare(I.def.name,"pt-BR")}),w=document.createElement("span");w.className="jcs-sec-meta",w.textContent=`${y.length} ite(m)`,f.appendChild(w);let E=document.createElement("div");if(E.className="jcs-item-list",y.length===0){let b=document.createElement("div");b.className="jcs-rule-banner",b.textContent="Nenhum equipamento encontrado no ba\xFA para este filtro.",E.appendChild(b),e.appendChild(E);return}for(let b of y){let{item:I,def:S,targetSlot:j,compat:P,owner:M,equippedHere:A}=b,B=jt[I.rarity],_=Dt[I.rarity],L=la(S.id,I.rarity),N=Ri(L,8),X=P.ok&&!A?Gd(t,a,I,j):null,ee=[];if(X)for(let te of Od){let fe=X[te.key];if(!fe)continue;let pe=fe>0?"+":"";ee.push(`<span class="jcs-stat-pill ${fe>0?"jcs-delta-pos":"jcs-delta-neg"}">${pe}${fe}${te.suffix??""} ${te.label}</span>`)}let U="";if(M&&M.heroId!==a){let te=t.getHeroClass(M.heroId);U=`<span class="jcs-owner-warn">\u26A0 Em uso por ${F(te.shortName)} (${fa[M.slot]})</span>`}else M&&M.heroId===a&&M.slot!==j&&(U=`<span class="jcs-stat-pill">Equipado na ${fa[M.slot]}</span>`);let re=document.createElement("div");re.className=`jcs-item-row ${A?"equipped":""} ${P.ok?"":"incompat"}`,re.innerHTML=`
        <div class="jcs-item-top">
          <div class="jcs-item-ident">
            <span class="jcs-item-ico" style="border-color:${B}">${S.icon}</span>
            <div style="min-width:0">
              <div class="jcs-item-title">
                <span style="color:${B}">${F(S.name)}</span>
                <span class="jcs-rarity-tag" style="color:${B}">${_}</span>
                <span class="jcs-stat-pill">${Dd[S.kind]}</span>
              </div>
              <div class="jcs-item-desc">${F(S.desc)}</div>
            </div>
          </div>
          <div class="jcs-filter-group" style="flex-shrink:0"></div>
        </div>
        <div class="jcs-chips-row">
          ${N.map(te=>`<span class="jcs-stat-pill">${F(te)}</span>`).join("")}
          ${U}
        </div>
        ${ee.length>0?`
          <div class="jcs-chips-row">
            <span style="font-size:10px;color:#9eb0c9;font-weight:700;align-self:center">Ao equipar (${fa[j]}):</span>
            ${ee.join("")}
          </div>
        `:P.ok?"":`
          <div style="font-size:10.5px;color:#fca5a5">\u2715 ${F(P.reason??"Incompat\xEDvel")}</div>
        `}
      `;let oe=re.querySelector(".jcs-filter-group");if(A){let te=document.createElement("button");te.type="button",te.className="jcs-action-btn danger",te.textContent="Desequipar",te.onclick=()=>{t.unequipHeroSlot(a,j)&&(this.cb.onPlaySfx?.("undo"),this.notifyToast(`${S.name} desequipado.`),this.cb.onDataChanged(),this.render(!0))},oe.appendChild(te)}else if(P.ok){let te=document.createElement("button");if(te.type="button",te.className=`jcs-action-btn ${M&&M.heroId!==a?"":"primary"}`,te.textContent=M&&M.heroId!==a?"Transferir & Equipar":M&&M.heroId===a&&M.slot!==j?`Mover p/ ${j==="offHand"?"M\xE3o 2":"M\xE3o 1"}`:this.equipSlotFilter==="all"&&S.kind==="weapon1h"?"Equipar M\xE3o 1":"Equipar",te.onclick=()=>{let fe=t.equipHeroItem(a,I.instanceId,j);fe.ok?(this.cb.onPlaySfx?.("equip"),this.notifyToast(`${S.name} equipado em ${fa[j]}!`),this.cb.onDataChanged(),this.render(!0)):this.notifyToast(fe.reason??"N\xE3o foi poss\xEDvel equipar.")},oe.appendChild(te),this.equipSlotFilter==="all"&&S.kind==="weapon1h"&&o&&!(M?.heroId===a&&M.slot==="offHand")){let fe=document.createElement("button");fe.type="button",fe.className="jcs-action-btn",fe.textContent="M\xE3o 2 (50%)",fe.title="Equipar como 2\xAA Arma na M\xE3o Secund\xE1ria (50% ATK/MATK/DIST)",fe.onclick=()=>{let pe=t.equipHeroItem(a,I.instanceId,"offHand");pe.ok?(this.cb.onPlaySfx?.("equip"),this.notifyToast(`${S.name} equipado na M\xE3o Secund\xE1ria!`),this.cb.onDataChanged(),this.render(!0)):this.notifyToast(pe.reason??"N\xE3o foi poss\xEDvel equipar.")},oe.appendChild(fe)}}E.appendChild(re)}e.appendChild(E)}renderCardsPanel(e,t,a,n){e.appendChild(this.buildCardSlotsContainer(t,a,n,"panel"));let i=document.createElement("div");i.className="jcs-rule-banner",i.innerHTML=`Editando <strong>Slot ${this.selectedCardSlot+1}</strong> \u2014 clique em um dos 3 slots acima para trocar o alvo. Cartas repetidas podem ser empilhadas se houver c\xF3pias livres!`,e.appendChild(i);let o=n.equippedCards?.[this.selectedCardSlot]??null,s=document.createElement("div");s.className="jcs-cards-grid";for(let l of co){let c=Xe[l];if(!c)continue;let d=t.save.ownedCards?.[l]??0,p=_a(t.save,l),m=_a(t.save,l,{heroId:a,slotIndex:this.selectedCardSlot}),h=Math.max(0,d-m),f=o===l,g=jt[c.rarity],u=Dt[c.rarity],x=[];for(let b of Ln(t)){let S=(t.save.heroes[b]?.equippedCards??[]).filter(j=>j===l).length;S>0&&x.push({hid:b,name:t.getHeroClass(b).shortName,count:S})}let y=x.find(b=>b.hid!==a),w=document.createElement("div");w.className=`jcs-item-row ${f?"equipped":""} ${d===0?"incompat":""}`,w.innerHTML=`
        <div class="jcs-item-top">
          <div class="jcs-item-ident">
            <span class="jcs-item-ico" style="border-color:${g}">${c.icon}</span>
            <div style="min-width:0">
              <div class="jcs-item-title">
                <span style="color:${g}">${F(c.name)}</span>
                <span class="jcs-rarity-tag" style="color:${g}">${u}</span>
              </div>
              <div style="font-size:10px;color:#fde68a;font-weight:700;margin-top:2px">
                Estoque: ${d} \u2022 Em uso: ${p} \u2022 Livres: ${Math.max(0,d-p)}
              </div>
            </div>
          </div>
          <div class="jcs-filter-group" style="flex-shrink:0"></div>
        </div>
        <div class="jcs-item-desc">${F(c.subtitle)} \u2014 ${F(c.desc)}</div>
        <div class="jcs-chips-row" style="margin-top:auto">
          ${Ri(c.effects,6).map(b=>`<span class="jcs-stat-pill">${F(b)}</span>`).join("")}
          ${x.map(b=>`<span class="jcs-owner-warn">Em ${F(b.name)} \xD7${b.count}</span>`).join("")}
        </div>
      `;let E=w.querySelector(".jcs-filter-group");if(f){let b=document.createElement("button");b.type="button",b.className="jcs-action-btn danger",b.textContent="Remover",b.onclick=()=>{t.unequipHeroCard(a,this.selectedCardSlot)&&(this.cb.onPlaySfx?.("undo"),this.notifyToast(`${c.name} removida do Slot ${this.selectedCardSlot+1}.`),this.cb.onDataChanged(),this.render(!0))},E.appendChild(b)}else if(d===0){let b=document.createElement("button");b.type="button",b.className="jcs-action-btn",b.disabled=!0,b.textContent="0 C\xF3pias",E.appendChild(b)}else if(h>0){let b=document.createElement("button");b.type="button",b.className="jcs-action-btn primary",b.textContent=`Equipar Slot ${this.selectedCardSlot+1}`,b.onclick=()=>{let I=t.equipHeroCard(a,this.selectedCardSlot,l,!1);I.ok?(this.cb.onPlaySfx?.("equip"),this.notifyToast(`${c.name} equipada no Slot ${this.selectedCardSlot+1}!`),this.cb.onDataChanged(),this.render(!0)):this.notifyToast(I.reason??"N\xE3o foi poss\xEDvel equipar carta.")},E.appendChild(b)}else if(y){let b=document.createElement("button");b.type="button",b.className="jcs-action-btn",b.textContent=`Transferir (${y.name})`,b.onclick=()=>{let I=t.equipHeroCard(a,this.selectedCardSlot,l,!0);I.ok?(this.cb.onPlaySfx?.("equip"),this.notifyToast(`${c.name} transferida de ${y.name} para Slot ${this.selectedCardSlot+1}!`),this.cb.onDataChanged(),this.render(!0)):this.notifyToast(I.reason??"N\xE3o foi poss\xEDvel transferir.")},E.appendChild(b)}else{let b=document.createElement("button");b.type="button",b.className="jcs-action-btn",b.disabled=!0,b.textContent="Em uso aqui",E.appendChild(b)}s.appendChild(w)}e.appendChild(s)}renderSkillsPanel(e,t,a,n){let i=t.getHeroClass(a),o=ro(a),s=n.level>=6,l=document.createElement("div");l.className="jcs-sec-head",l.innerHTML=`
      <h3 class="jcs-sec-title">\u26A1 Evolu\xE7\xF5es Tier 2 ${i.tier===1?"(Escolha um Caminho)":"(Ramo Ativo \u2022 Pode alternar)"}</h3>
      <span class="jcs-sec-meta">Demo: Nvl ${6} \u2022 Campanha: Nvl ${10}</span>
    `,e.appendChild(l);let c=document.createElement("div");c.className="jcs-evo-grid";for(let f of o)c.appendChild(this.buildEvolutionCard(t,a,n,i,f,s));e.appendChild(c);let d=document.createElement("div");d.className="jcs-sec-head",d.innerHTML=`
      <h3 class="jcs-sec-title">\u2726 Loadout de Batalha (${n.equippedSkills.length}/${Fe} Slots Livres)</h3>
      <span class="jcs-sec-meta">Pontos de Skill: <strong style="color:#fde047">${n.skillPoints}</strong></span>
    `,e.appendChild(d);let p=document.createElement("div");p.className="jcs-skill-bar-strip";for(let f=0;f<Fe;f++){let g=n.equippedSkills[f],u=g?t.getSkillDef(g)??be[g]:null,x=document.createElement("div");if(x.className=`jcs-skill-bar-slot ${u?"":"empty"}`,u){let y=n.skills[u.id]??1;x.innerHTML=`
          <span style="color:#dfc37d;font-weight:800">[${f+1}]</span>
          <span>${u.icon}</span>
          <span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#fff8e7;font-weight:700">${F(u.name)}</span>
        `,this.registerTooltip(x,()=>({skill:u,level:y,equipped:!0}));let w=document.createElement("button");w.type="button",w.className="jcs-clear-btn",w.style.width="20px",w.style.height="20px",w.style.minWidth="20px",w.style.minHeight="20px",w.textContent="\xD7",w.setAttribute("aria-label",`Desequipar ${u.name}`),w.onclick=()=>{t.unequipHeroSkill(a,u.id)&&(this.cb.onPlaySfx?.("undo"),this.notifyToast(`${u.name} removida do loadout.`),this.cb.onDataChanged(),this.render(!0))},x.appendChild(w)}else x.innerHTML=`<span style="color:#dfc37d;font-weight:800">[${f+1}]</span><span>Livre</span>`;p.appendChild(x)}e.appendChild(p);let m=document.createElement("div");m.className="jcs-skill-grid";let h=rl(t,a);for(let{id:f,source:g}of h){let u=t.getSkillDef(f)??be[f];u&&m.appendChild(this.buildSkillTreeCard(t,a,n,u,g))}if(i.ultimateId){let f=t.getSkillDef(i.ultimateId)??be[i.ultimateId];f&&m.appendChild(this.buildUltimateTreeCard(f))}e.appendChild(m)}buildEvolutionCard(e,t,a,n,i,o){let s=n.id===i.id,l=[];i.bonusHp&&l.push(`+${i.bonusHp} HP`),i.bonusPm&&l.push(`+${i.bonusPm} PM`),i.bonusSpd&&l.push(`+${i.bonusSpd} Vel`),i.bonusJump&&l.push(`+${i.bonusJump} Salto`);let c=document.createElement("div");c.className=`jcs-evo-card ${s?"current":""} ${o&&!s?"ready":""}`,c.style.setProperty("--evo-accent",i.accent),c.innerHTML=`
      <div class="jcs-evo-top">
        <img src="${bt[i.portrait]}" alt="${F(i.name)}" />
        <div style="flex:1;min-width:0">
          <div style="font-size:14px;font-weight:800;color:#fff8e7">${F(i.emblem)} ${F(i.name)}</div>
          <div style="font-size:10.5px;font-weight:700;color:${i.accent}">${F(i.role)}</div>
          <div style="font-size:10px;color:#fde68a;font-weight:700;margin-top:2px">${F(l.join(" \u2022 "))}</div>
        </div>
      </div>
      <div class="jcs-evo-tagline">${F(i.tagline)}</div>
      ${i.statSynergyNote?`<div class="jcs-syn-banner">\u2726 ${F(i.statSynergyNote)}</div>`:""}
      <div style="font-size:9.5px;font-weight:800;color:#9eb0c9;text-transform:uppercase;letter-spacing:0.04em">Desbloqueia:</div>
      <div class="jcs-evo-skills-box"></div>
      <button type="button" class="jcs-action-btn ${!s&&o?"emerald":""}" ${!o||s?"disabled":""}>
        ${s?"\u2713 Classe Ativa":o?n.tier===1?"\u2726 Evoluir!":"\u21C4 Trocar Ramo":`\u{1F512} Requer Nvl ${6}`}
      </button>
    `;let d=c.querySelector(".jcs-evo-skills-box");for(let m of[...i.skills,i.passiveId]){let h=e.getSkillDef(m)??be[m];if(!h)continue;let f=document.createElement("span");f.className="jcs-evo-skill-chip",f.textContent=`${h.icon} ${h.name}`,this.registerTooltip(f,()=>({skill:h,level:a.skills[m]??0,equipped:a.equippedSkills.includes(m)})),d.appendChild(f)}if(i.ultimateId){let m=e.getSkillDef(i.ultimateId)??be[i.ultimateId];if(m){let h=document.createElement("span");h.className="jcs-evo-skill-chip ult",h.textContent=`\u2600 Suprema: ${m.name}`,this.registerTooltip(h,()=>({skill:m,level:1,equipped:n.id===i.id})),d.appendChild(h)}}let p=c.querySelector("button");return p.onclick=()=>{e.evolveClass(t,i.id)&&(this.cb.onPlaySfx?.("levelup"),this.notifyToast(`${n.name} evoluiu para ${i.name}!`),this.cb.onDataChanged(),this.render(!0))},c}buildSkillTreeCard(e,t,a,n,i){let o=a.skills[n.id]??0,s=o>=Sn,l=a.equippedSkills.indexOf(n.id),c=l!==-1,d=a.skillPoints>0&&!s,p=a.equippedSkills.length>=Fe,m=n.levels[Math.max(0,o-1)],h="";for(let w=0;w<Sn;w++)h+=`<span class="jcs-pip ${w<o?"on":""}"></span>`;let f=document.createElement("div");f.className=`jcs-skill-card ${o>0?"unlocked":""} ${c?"equipped":""} ${n.isPassive?"passive":""}`,f.innerHTML=`
      <div class="jcs-sk-head">
        <div class="jcs-sk-ico">${n.icon}</div>
        <div style="flex:1;min-width:0">
          <div style="font-size:12.5px;font-weight:800;color:#fff8e7;line-height:1.18">${F(n.name)}</div>
          <div style="display:flex;align-items:center;gap:4px;flex-wrap:wrap;margin-top:3px">
            <span class="jcs-tag ${n.isPassive?"pas":"act"}">${n.isPassive?"Passiva":"Ativa"}</span>
            <span class="jcs-tag tier">${i==="tier1"?"Tier 1":i==="tier2"?"Tier 2":"Extra"}</span>
            <span class="jcs-pips">${h}</span>
            <span style="font-size:9.5px;color:#fde68a;font-weight:800">Lv ${o}/3</span>
          </div>
        </div>
      </div>
      <div class="jcs-sk-meta-line">
        <span>${F(ol(n,m))}</span>
        <span style="color:${c?"#86efac":o===0?"#94a3b8":"#fde68a"};font-weight:800">
          ${c?`\u2713 Slot #${l+1}`:o===0?"Bloqueada":"Dispon\xEDvel"}
        </span>
      </div>
      <div class="jcs-sk-actions"></div>
    `,this.registerTooltip(f,()=>({skill:n,level:o,equipped:c}));let g=f.querySelector(".jcs-sk-actions"),u=document.createElement("button");u.type="button",u.className=`jcs-action-btn ${d?"primary":""}`,u.disabled=!d,u.textContent=s?"MAX":o===0?"Desbloquear":"+ Evoluir",u.onclick=()=>{e.upgradeSkill(t,n.id)&&(this.cb.onPlaySfx?.("levelup"),this.notifyToast(`${n.name} evoluiu para N\xEDvel ${o+1}!`),this.cb.onDataChanged(),this.render(!0))},g.appendChild(u);let x=document.createElement("button");x.type="button",o===0?(x.className="jcs-action-btn",x.disabled=!0,x.textContent="Bloqueada"):c?(x.className="jcs-action-btn danger",x.textContent=`Remover #${l+1}`,x.onclick=()=>{e.unequipHeroSkill(t,n.id)&&(this.cb.onPlaySfx?.("undo"),this.notifyToast(`${n.name} removida do loadout.`),this.cb.onDataChanged(),this.render(!0))}):(x.className=`jcs-action-btn ${p?"":"emerald"}`,x.disabled=p,x.textContent=p?"Cheio (5/5)":"Equipar",x.onclick=()=>{let w=e.equipHeroSkill(t,n.id);w.ok?(this.cb.onPlaySfx?.("equip"),this.notifyToast(`${n.name} equipada no loadout!`),this.cb.onDataChanged(),this.render(!0)):this.notifyToast(w.reason??"Loadout cheio.")}),g.appendChild(x);let y=document.createElement("button");return y.type="button",y.className="jcs-action-btn",y.style.flex="0 0 auto",y.setAttribute("aria-label",`Pr\xE9-visualizar tiles de ${n.name}`),y.textContent="\u{1F441} Tiles",y.onclick=()=>{this.cb.onPlaySfx?.("click"),this.selectedPreviewSkillId=n.id,this.activeTab="preview",this.render(!1)},g.appendChild(y),f}buildUltimateTreeCard(e){let t=e.levels[0],a=document.createElement("div");return a.className="jcs-skill-card ultimate",a.innerHTML=`
      <div class="jcs-sk-head">
        <div class="jcs-sk-ico" style="border-color:#fde047">${e.icon}</div>
        <div style="flex:1;min-width:0">
          <div style="font-size:12.5px;font-weight:800;color:#fef08a">${F(e.name)}</div>
          <div style="display:flex;align-items:center;gap:4px;margin-top:3px">
            <span class="jcs-tag ult">Arte Suprema</span>
            <span class="jcs-tag tier">100% F\xFAria</span>
          </div>
        </div>
      </div>
      <div class="jcs-sk-meta-line">
        <span>${F(ol(e,t))}</span>
        <span style="color:#fef08a;font-weight:800">Fixa</span>
      </div>
      <div class="jcs-sk-actions">
        <button type="button" class="jcs-action-btn" data-preview-ult="1">\u{1F441} Tiles</button>
      </div>
    `,this.registerTooltip(a,()=>({skill:e,level:1,equipped:!0})),a.querySelector("[data-preview-ult]").onclick=()=>{this.cb.onPlaySfx?.("click"),this.selectedPreviewSkillId=e.id,this.activeTab="preview",this.render(!1)},a}renderPreviewPanel(e,t,a,n){this.ensureValidPreviewSkill();let i=t.getHeroClass(a),o=this.getPreviewableSkillIds(a),s=document.createElement("div");s.className="jcs-preview-pills";let l=h=>{let f=h.isUltimate?1:n.skills[h.id]??1;return Math.max(1,Math.min(3,f))},c=new Map;for(let h of o){let f=t.getSkillDef(h)??be[h];if(!f)continue;let g=this.selectedPreviewSkillId===h,u=document.createElement("button");u.type="button",u.className=`jcs-pill-btn ${g?"active":""}`,u.textContent=`${f.icon} ${f.name}${f.isUltimate?" (Suprema)":""}`,u.onclick=()=>{this.cb.onPlaySfx?.("click"),this.selectedPreviewSkillId=h,c.forEach((x,y)=>x.classList.toggle("active",y===h)),this.previewWidget?(this.previewWidget.setSkill(f,l(f),i.sprite),this.previewWidget.playPulse()):this.render(!1)},c.set(h,u),s.appendChild(u)}e.appendChild(s);let d=this.selectedPreviewSkillId&&(t.getSkillDef(this.selectedPreviewSkillId)??be[this.selectedPreviewSkillId])||null;if(!d){let h=document.createElement("div");h.className="jcs-rule-banner",h.textContent="Nenhuma habilidade dispon\xEDvel para pr\xE9-visualiza\xE7\xE3o.",e.appendChild(h);return}let p=document.createElement("div");p.className="jcs-preview-stage";let m=document.createElement("div");m.className="jcs-preview-widget-host",p.appendChild(m),e.appendChild(p),this.previewWidget=new Ii(m),this.previewWidget.setSkill(d,l(d),i.sprite),this.previewWidget.playPulse()}buildRightColumn(e,t,a){let n=document.createElement("aside");n.className="jcs-card jcs-col jcs-right-col",n.setAttribute("aria-label","Atributos derivados e distribui\xE7\xE3o RO");let i=document.createElement("div");i.className="jcs-right-inner juno-scroll";let o=wt(t),s=document.createElement("div");s.className="jcs-sec-head",s.innerHTML=`
      <h2 class="jcs-sec-title">Atributos Derivados</h2>
      <span class="jcs-sec-meta" data-ro-preview-badge style="color:#4ade80">Pr\xE9via RO</span>
    `,i.appendChild(s);let l=document.createElement("div");l.className="jcs-derived-grid";for(let g of sl){let u=document.createElement("div");u.className="jcs-derived-cell",u.setAttribute("data-derived-key",g.key),u.innerHTML=`
        <span class="jcs-derived-lbl">${g.label}</span>
        <span class="jcs-derived-val">
          <span data-derived-num>0</span>
          <span data-derived-delta></span>
        </span>
      `,l.appendChild(u)}i.appendChild(l);let c=document.createElement("div");c.className="jcs-sec-head",c.style.marginTop="2px",c.innerHTML=`
      <h2 class="jcs-sec-title">Atributos (RO)</h2>
      <span class="jcs-sec-meta" data-ro-points>Pontos Livres: <strong>${a.statPoints}</strong></span>
    `,i.appendChild(c);let d=e.getHeroClass(t);if(d.statSynergyNote){let g=document.createElement("div");g.className="jcs-syn-banner",g.textContent=`\u2726 ${d.statSynergyNote}`,i.appendChild(g)}let p=document.createElement("div");p.className="jcs-ro-list";for(let g of Kt){let u=po[g],x=d.recommendedStats?.includes(g),y=document.createElement("div");y.className="jcs-ro-row",y.title=`${u.label}: ${u.desc}`,y.innerHTML=`
        <div class="jcs-ro-meta">
          <span class="jcs-ro-short">${u.short}</span>
          <span class="jcs-ro-name">${F(u.label)}${x?'<span class="jcs-ro-star" title="Atributo principal desta classe">\u2605 Principal</span>':""}</span>
        </div>
        <div class="jcs-ro-ctrl">
          <button type="button" class="jcs-step-btn" data-ro-dec="${g}" aria-label="Diminuir ${u.label}">\u2212</button>
          <span class="jcs-ro-val" data-ro-val="${g}">
            <span data-ro-num>0</span><small class="jcs-ro-diff" data-ro-diff></small>
          </span>
          <button type="button" class="jcs-step-btn" data-ro-inc="${g}" aria-label="Aumentar ${u.label}">+</button>
        </div>
      `;let w=y.querySelector(`[data-ro-dec="${g}"]`),E=y.querySelector(`[data-ro-inc="${g}"]`);w.onclick=()=>{this.draftRoStats[g]>o[g]&&(this.draftRoStats={...this.draftRoStats,[g]:this.draftRoStats[g]-1},this.cb.onPlaySfx?.("click"),this.updateRoDraftUI(e))},E.onclick=()=>{(e.previewHeroRoStats(t,this.draftRoStats)?.remainingPoints??0)>0&&(this.draftRoStats={...this.draftRoStats,[g]:this.draftRoStats[g]+1},this.cb.onPlaySfx?.("click"),this.updateRoDraftUI(e))},p.appendChild(y)}i.appendChild(p);let m=document.createElement("div");m.className="jcs-ro-actions";let h=document.createElement("button");h.type="button",h.className="jcs-action-btn",h.setAttribute("data-ro-confirm","1"),h.textContent="Confirmar Pontos",h.onclick=()=>{let g=e.applyHeroRoStats(t,this.draftRoStats);g.ok?(this.syncDraftFromSaved(),this.cb.onPlaySfx?.("levelup"),this.notifyToast("Atributos confirmados!"),this.cb.onDataChanged(),this.updateRoDraftUI(e),this.updateFooterRosterPoints(e,t)):this.notifyToast(g.reason??"N\xE3o foi poss\xEDvel aplicar atributos.")},m.appendChild(h);let f=document.createElement("button");return f.type="button",f.className="jcs-action-btn danger",f.setAttribute("data-ro-reset","1"),f.textContent="Resetar",f.onclick=()=>{e.resetHeroRoStats(t)&&(this.syncDraftFromSaved(),this.cb.onPlaySfx?.("undo"),this.notifyToast("Atributos resetados \u2014 pontos devolvidos!"),this.cb.onDataChanged(),this.updateRoDraftUI(e),this.updateFooterRosterPoints(e,t))},m.appendChild(f),i.appendChild(m),n.appendChild(i),this.updateRoDraftUI(e,n),n}updateRoDraftUI(e,t=this.root){let a=this.selectedHeroId,n=e.save.heroes[a];if(!n)return;let i=wt(a),o=n.roStats??i,s=e.previewHeroRoStats(a,this.draftRoStats),l=s?.next??e.getHeroDerivedStats(a),c=s?.deltas,d=s?.remainingPoints??n.statPoints,p=this.hasUnsavedRoDraft(),m=Kt.some(x=>o[x]>i[x])||p,h=t.querySelector("[data-ro-preview-badge]");h&&(h.style.visibility=p?"visible":"hidden");for(let x of sl){let y=t.querySelector(`[data-derived-key="${x.key}"]`);if(!y)continue;let w=y.querySelector("[data-derived-num]"),E=y.querySelector("[data-derived-delta]"),b=l?.[x.key]??0,I=c?.[x.key]??0;w&&(w.textContent=`${b}${x.suffix??""}`),E&&(I!==0?(E.textContent=`${I>0?"+":""}${I}${x.suffix??""}`,E.className=I>0?"jcs-d-pos":"jcs-d-neg"):(E.textContent="",E.className=""))}let f=t.querySelector("[data-ro-points]");if(f){f.style.color=d>0?"#fde047":"#cbd5e1";let x=f.querySelector("strong");x&&(x.textContent=String(d))}let g=t.querySelector("[data-ro-confirm]"),u=t.querySelector("[data-ro-reset]");for(let x of Kt){let y=this.draftRoStats[x],w=o[x],E=y-w,b=y>i[x],I=d>0,S=t.querySelector(`[data-ro-val="${x}"]`);if(S){S.classList.toggle("changed",E>0),S.classList.toggle("lowered",E<0);let M=S.querySelector("[data-ro-num]"),A=S.querySelector("[data-ro-diff]");M&&(M.textContent=String(y)),A&&(A.textContent=E!==0?` (${E>0?"+":""}${E})`:"")}let j=t.querySelector(`[data-ro-dec="${x}"]`);if(j){let M=document.activeElement===j&&j.matches(":focus-visible");j.disabled=!b,!b&&M&&t.querySelector(`[data-ro-inc="${x}"]`)?.focus()}let P=t.querySelector(`[data-ro-inc="${x}"]`);if(P){let M=document.activeElement===P&&P.matches(":focus-visible");P.disabled=!I,!I&&M&&(g&&p&&s?.valid?g.focus():t.querySelector(`[data-ro-dec="${x}"]`)?.focus())}}g&&(g.disabled=!p||!s?.valid,g.classList.toggle("primary",p&&!!s?.valid)),u&&(u.disabled=!m)}updateFooterRosterPoints(e,t){let a=e.save.heroes[t],n=this.root.querySelector(`[data-roster-pts="${t}"]`);if(!a||!n)return;let i=(a.skillPoints??0)+(a.statPoints??0);i>0?(n.textContent=`+${i} pt`,n.style.display=""):(n.textContent="",n.style.display="none")}buildFooterCarousel(e,t){let a=Ln(e),n=Math.max(0,a.indexOf(t)),i=document.createElement("footer");i.className="jcs-footer",i.setAttribute("aria-label","Carrossel de personagens da equipe");let o=document.createElement("button");o.type="button",o.className="jcs-nav-arrow",o.textContent="\u2190",o.setAttribute("aria-label","Personagem anterior"),o.onclick=()=>{if(a.length<=1)return;let c=(n-1+a.length)%a.length;this.switchHero(a[c])},i.appendChild(o);let s=document.createElement("div");s.className="jcs-roster-strip juno-scroll",a.forEach((c,d)=>{let p=e.getHeroClass(c),m=e.save.heroes[c],h=e.canEvolve(c),f=(m?.skillPoints??0)+(m?.statPoints??0),g=c===t,u=document.createElement("button");u.type="button",u.className=`jcs-roster-chip ${g?"active":""}`,u.setAttribute("aria-current",g?"true":"false"),u.innerHTML=`
        <img src="${Fa[p.sprite]}" alt="${F(p.name)}" />
        <div class="jcs-roster-meta">
          <span class="jcs-roster-name">
            <span style="color:#dfc37d;font-size:10px">${String(d+1).padStart(2,"0")}</span>
            <span>${F(p.shortName)}</span>
          </span>
          <span class="jcs-roster-sub">
            <span>Nvl ${m?.level??1}</span>
            ${h?'<span class="jcs-dot-evo">\u2605 EVO</span>':""}
            <span class="jcs-dot-pts" data-roster-pts="${c}" style="${f>0?"":"display:none"}">${f>0?`+${f} pt`:""}</span>
          </span>
        </div>
      `,u.onclick=()=>this.switchHero(c),s.appendChild(u)}),i.appendChild(s);let l=document.createElement("button");return l.type="button",l.className="jcs-nav-arrow",l.textContent="\u2192",l.setAttribute("aria-label","Pr\xF3ximo personagem"),l.onclick=()=>{if(a.length<=1)return;let c=(n+1)%a.length;this.switchHero(a[c])},i.appendChild(l),i}};var ll="juno-stage-preview-css",Ua="stagePreviewOverlay";function Cs(r){let e=Object.keys(r),t=["h1","h2","h3","h4","h5"];return[...t.filter(a=>e.includes(a)),...e.filter(a=>!t.includes(a))]}function Bi(r,e){return r.x!==e.x||r.y!==e.y?!1:r.layerId&&e.layerId?r.layerId===e.layerId:!0}var Ud=`
/* \u2500\u2500 Cr\xF4nicas de Juno: Tela 5 \u2014 Preview da Fase & Respawn \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
#${Ua} {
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
#${Ua}.hidden {
  display: none !important;
}
#${Ua} * {
  box-sizing: border-box;
}
#${Ua} :where(button):focus-visible {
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
  #${Ua} { padding: 8px 10px 10px; }
  .jsp-dock-body { flex-direction: column; align-items: stretch; }
  .jsp-play-btn { width: 100%; height: 44px; }
}
`,Ai=class{constructor(e){T(this,"cb");T(this,"overlay");T(this,"visible",!1);T(this,"engine",null);T(this,"stage",null);T(this,"maxDeploy",3);T(this,"deployTiles",[]);T(this,"deployment",[]);T(this,"lastDeployment",[]);T(this,"selectedHeroId",null);T(this,"draggedHeroId",null);T(this,"keyBound",!1);T(this,"onWindowKeyDown",e=>{this.visible&&(document.querySelector(".jc-help-backdrop, dialog[open]")||e.key==="Escape"&&(e.preventDefault(),e.stopPropagation(),this.cb.onPlaySfx?.("click"),this.cb.onBackToMap()))});this.cb=e,this.ensureStyles(),this.overlay=this.buildOverlay(),document.body.appendChild(this.overlay)}ensureStyles(){if(rt(),document.getElementById(ll))return;let e=document.createElement("style");e.id=ll,e.textContent=Ud,document.head.appendChild(e)}buildOverlay(){let e=document.getElementById(Ua);e&&e.remove();let t=document.createElement("div");return t.id=Ua,t.className="hidden",t}bindKeys(e){e&&!this.keyBound?(window.addEventListener("keydown",this.onWindowKeyDown,!0),this.keyBound=!0):!e&&this.keyBound&&(window.removeEventListener("keydown",this.onWindowKeyDown,!0),this.keyBound=!1)}resolveStageDeployTiles(e,t){let a=Array.isArray(t.deployTiles)&&t.deployTiles.length>0?t.deployTiles:t.spawns.filter(o=>o.team==="hero").map(o=>({x:o.x,y:o.y,layerId:o.layerId})),n=[],i=new Set;for(let o of a){let s=Oe(t,o.x,o.y,o.layerId,e.state.elevMap);if(!s||s.blocked)continue;let l=s.layerId||void 0,c=ve(s.x,s.y,l);i.has(c)||(i.add(c),n.push(l?{x:s.x,y:s.y,layerId:l}:{x:s.x,y:s.y}))}return n}findDeployTile(e){return this.deployTiles.find(t=>Bi(t,e))??null}filterValidLastDeployment(e){if(!this.engine||!Array.isArray(e)||e.length===0)return[];let t=this.engine.save.heroes,a=new Set,n=new Set,i=[];for(let o of e){if(!o||!t[o.heroId]||a.has(o.heroId))continue;let s=this.findDeployTile({x:o.x,y:o.y,layerId:o.layerId});if(!s)continue;let l=ve(s.x,s.y,s.layerId);if(!n.has(l)&&(a.add(o.heroId),n.add(l),i.push({heroId:o.heroId,x:s.x,y:s.y,...s.layerId?{layerId:s.layerId}:{}}),i.length>=this.maxDeploy))break}return i}pickFirstUnplacedHeroId(){return this.engine?Cs(this.engine.save.heroes).find(t=>!this.deployment.some(a=>a.heroId===t))??null:null}notifySelectionChanged(){this.cb.onSelectHeroChanged?.(this.selectedHeroId)}notifyDeploymentChanged(){this.cb.onDeploymentChanged?.(this.getDeployment())}syncCardSelectionClasses(){this.overlay.querySelectorAll(".jsp-hero-card").forEach(e=>{let t=e.dataset.heroId??null,a=!!(t&&this.selectedHeroId===t);e.classList.toggle("selected",a),e.classList.toggle("dragging",!!(t&&this.draggedHeroId===t))})}show(e,t,a){this.engine=e,this.stage=t,this.maxDeploy=Math.max(1,t.maxDeploy??3),this.deployTiles=this.resolveStageDeployTiles(e,t),this.lastDeployment=(a??e.save.lastDeployment??[]).map(i=>({...i}));let n=this.filterValidLastDeployment(this.lastDeployment);this.deployment=n,this.deployment.length===0&&this.populateAutoDeployment(!1),this.draggedHeroId=null,this.selectedHeroId=this.deployment.length<this.maxDeploy?this.pickFirstUnplacedHeroId():null,this.visible=!0,this.overlay.classList.remove("hidden"),this.bindKeys(!0),this.render()}hide(){this.visible=!1,this.draggedHeroId=null,this.overlay.classList.add("hidden"),this.bindKeys(!1)}isVisible(){return this.visible}getDeployment(){return this.deployment.map(e=>({...e}))}getDeployTiles(){return this.deployTiles.map(e=>({...e}))}getSelectedHeroId(){return this.selectedHeroId}removeHero(e){let t=this.deployment.findIndex(a=>a.heroId===e);return t===-1?!1:(this.deployment.splice(t,1),this.selectedHeroId=e,this.cb.onPlaySfx?.("undo"),this.notifyDeploymentChanged(),this.notifySelectionChanged(),this.render(),!0)}populateAutoDeployment(e){if(!this.engine||!this.stage)return;if(e){let i=this.filterValidLastDeployment(this.lastDeployment);this.deployment.length===0&&i.length>0&&(this.deployment=i)}let t=new Set(this.deployment.map(i=>i.heroId)),a=new Set(this.deployment.map(i=>ve(i.x,i.y,i.layerId))),n=Cs(this.engine.save.heroes);if(this.deployment.length===0)for(let i of n){if(this.deployment.length>=this.maxDeploy)break;let o=this.stage.spawns.find(c=>c.team==="hero"&&c.id===i);if(!o)continue;let s=this.findDeployTile({x:o.x,y:o.y,layerId:o.layerId});if(!s)continue;let l=ve(s.x,s.y,s.layerId);a.has(l)||(t.add(i),a.add(l),this.deployment.push({heroId:i,x:s.x,y:s.y,...s.layerId?{layerId:s.layerId}:{}}))}for(let i of n){if(this.deployment.length>=this.maxDeploy)break;if(t.has(i))continue;let o=this.deployTiles.find(s=>!a.has(ve(s.x,s.y,s.layerId)));if(!o)break;t.add(i),a.add(ve(o.x,o.y,o.layerId)),this.deployment.push({heroId:i,x:o.x,y:o.y,...o.layerId?{layerId:o.layerId}:{}})}}applyAutoDeployment(){!this.engine||!this.stage||(this.populateAutoDeployment(!0),this.selectedHeroId=this.deployment.length<this.maxDeploy?this.pickFirstUnplacedHeroId():null,this.cb.onPlaySfx?.("equip"),this.notifyDeploymentChanged(),this.notifySelectionChanged(),this.render())}clearDeployment(){!this.engine||this.deployment.length===0||(this.deployment=[],this.selectedHeroId=this.pickFirstUnplacedHeroId(),this.cb.onPlaySfx?.("undo"),this.notifyDeploymentChanged(),this.notifySelectionChanged(),this.render())}placeOrSwapHeroOnTile(e,t){if(!this.engine||!this.engine.save.heroes[e])return!1;let a=this.deployment.find(i=>i.heroId===e)??null,n=this.deployment.find(i=>Bi({x:i.x,y:i.y,layerId:i.layerId},t))??null;if(n&&a&&n.heroId===a.heroId)return this.selectedHeroId=null,this.cb.onPlaySfx?.("click"),this.notifySelectionChanged(),this.render(),!0;if(n&&a){let i=a.x,o=a.y,s=a.layerId;a.x=n.x,a.y=n.y,a.layerId=n.layerId,n.x=i,n.y=o,n.layerId=s,this.selectedHeroId=null}else if(n&&!a)n.heroId=e,this.selectedHeroId=this.deployment.length<this.maxDeploy?this.pickFirstUnplacedHeroId():null;else if(!n&&a)a.x=t.x,a.y=t.y,a.layerId=t.layerId,this.selectedHeroId=null;else{if(this.deployment.length>=this.maxDeploy)return this.cb.onToast?.(`Limite de ${this.maxDeploy} her\xF3is atingido! Clique num her\xF3i em campo para trocar ou remova com bot\xE3o direito.`),!1;this.deployment.push({heroId:e,x:t.x,y:t.y,...t.layerId?{layerId:t.layerId}:{}}),this.selectedHeroId=this.deployment.length<this.maxDeploy?this.pickFirstUnplacedHeroId():null}return this.cb.onPlaySfx?.("equip"),this.notifyDeploymentChanged(),this.notifySelectionChanged(),this.render(),!0}handleCanvasClick(e){if(!this.visible||!e||!this.engine)return!1;let t=this.deployment.find(n=>Bi({x:n.x,y:n.y,layerId:n.layerId},e))??null;if(t&&!this.selectedHeroId)return this.selectedHeroId=t.heroId,this.cb.onPlaySfx?.("click"),this.notifySelectionChanged(),this.render(),!0;let a=this.findDeployTile(e);return a?this.selectedHeroId?this.placeOrSwapHeroOnTile(this.selectedHeroId,a):(this.cb.onToast?.("Selecione um her\xF3i na barra inferior (ou arraste at\xE9 um tile azul)."),!1):(this.selectedHeroId&&this.cb.onToast?.("Posicione nos tiles azuis de respawn."),!1)}handleCanvasRightClick(e){if(!this.visible||!e)return!1;let t=this.deployment.find(a=>Bi({x:a.x,y:a.y,layerId:a.layerId},e));return t?this.removeHero(t.heroId):!1}handleCanvasDrop(e,t){let a=t||this.draggedHeroId||this.selectedHeroId;if(this.draggedHeroId=null,!this.visible||!e||!a)return this.syncCardSelectionClasses(),!1;let n=this.findDeployTile(e);return n?this.placeOrSwapHeroOnTile(a,n):(this.cb.onToast?.("Solte o her\xF3i em um tile azul de respawn."),this.syncCardSelectionClasses(),!1)}render(){if(!this.engine||!this.stage)return;let e=this.engine,t=this.stage,a=e.save,n=this.deployment.length,i=lt(t.name)||t.name,o=Cs(a.heroes),s=n===0?"empty":n>=this.maxDeploy?"full":"",l=o.map(c=>{let d=a.heroes[c],p=e.getHeroClass(c),m=this.deployment.some(g=>g.heroId===c),h=this.selectedHeroId===c,f=m?h?"Em campo, selecionado":"Em campo":h?"Selecionado":"Dispon\xEDvel";return`
          <div
            class="jsp-hero-card ${m?"placed":""} ${h?"selected":""}"
            data-hero-id="${F(c)}"
            draggable="true"
            role="button"
            tabindex="0"
            aria-pressed="${h?"true":"false"}"
            aria-label="${F(`${p.name} LV ${d.level} \u2014 ${f}`)}"
            title="${F(`${p.name} \u2022 LV ${d.level}`)}"
            style="--cls-accent:${F(p.accent)}"
          >
            <div class="jsp-card-visual">
              <img class="jsp-portrait" src="${F(bt[p.portrait])}" alt="${F(p.name)}" draggable="false" />
              <span class="jsp-card-lvl">LV ${d.level}</span>
            </div>
            ${m?`<button type="button" class="jsp-remove-btn" data-remove-hero="${F(c)}" aria-label="Remover ${F(p.name)} do campo" title="Remover do campo">\xD7</button>`:""}
          </div>
        `}).join("");this.overlay.innerHTML=`
      <header class="jsp-top">
        <div class="jsp-top-left">
          <button id="jspBackBtn" type="button" class="jsp-back-btn">
            <span>\u2190</span>
            <span>Mapa</span>
          </button>
          <div class="jsp-stage-info">
            <h1 class="jsp-stage-title">${F(i)}</h1>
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
    `,this.overlay.querySelector("#jspBackBtn")?.addEventListener("click",()=>{this.cb.onPlaySfx?.("click"),this.cb.onBackToMap()}),this.overlay.querySelector("#jspClearBtn")?.addEventListener("click",()=>{this.clearDeployment()}),this.overlay.querySelector("#jspAutoBtn")?.addEventListener("click",()=>{this.applyAutoDeployment()}),this.overlay.querySelector("#jspPlayBtn")?.addEventListener("click",()=>{this.deployment.length!==0&&(this.cb.onPlaySfx?.("click"),this.cb.onPlayBattle(this.getDeployment()))}),this.overlay.querySelectorAll("[data-remove-hero]").forEach(c=>{c.addEventListener("click",d=>{d.stopPropagation();let p=c.dataset.removeHero;p&&this.removeHero(p)})}),this.overlay.querySelectorAll(".jsp-hero-card").forEach(c=>{let d=c.dataset.heroId;if(!d)return;let p=()=>{this.selectedHeroId=this.selectedHeroId===d?null:d,this.cb.onPlaySfx?.("click"),this.notifySelectionChanged(),this.render()};c.addEventListener("click",()=>{p()}),c.addEventListener("keydown",m=>{if(m.key==="Enter"||m.key===" "){if(m.target!==c)return;m.preventDefault(),p()}}),c.addEventListener("dragstart",m=>{this.draggedHeroId=d,this.selectedHeroId=d,m.dataTransfer&&(m.dataTransfer.setData("text/plain",d),m.dataTransfer.effectAllowed="move"),this.syncCardSelectionClasses(),this.notifySelectionChanged()}),c.addEventListener("dragend",()=>{this.draggedHeroId=null,this.syncCardSelectionClasses()})})}};var dl="juno-campaign-flow-css",Hi="campaignFlowOverlay",ji=224,cl=128,Li=72,Wd=`
/* \u2500\u2500 Tactics Ogre: Reborn Inspired Warren Report & Cartography Studio \u2500\u2500 */
#${Hi} {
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
#${Hi}.hidden {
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
  width: ${ji}px;
  height: ${cl}px;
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
  top: ${Li-9}px;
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
`,$i=class{constructor(e){T(this,"cb");T(this,"root");T(this,"visible",!1);T(this,"stages",[]);T(this,"projectStageIds",new Set);T(this,"graph",Ht());T(this,"viewMode","flow");T(this,"selectedId",null);T(this,"linkingFromId",null);T(this,"dirty",!1);T(this,"saving",!1);T(this,"dragNodeId",null);T(this,"dragStartMouseX",0);T(this,"dragStartMouseY",0);T(this,"dragOrigX",0);T(this,"dragOrigY",0);T(this,"dragMoved",!1);T(this,"wireStartId",null);T(this,"wirePointerX",0);T(this,"wirePointerY",0);T(this,"mapDragId",null);T(this,"mapDragMoved",!1);T(this,"onGlobalPointerMove",e=>{if(this.visible){if(this.dragNodeId){let t=e.clientX-this.dragStartMouseX,a=e.clientY-this.dragStartMouseY;(Math.abs(t)>4||Math.abs(a)>4)&&(this.dragMoved=!0);let n=this.graph.nodes.find(i=>i.stageId===this.dragNodeId);if(n){n.flowX=Math.max(16,Math.min(1520-ji-16,Math.round(this.dragOrigX+t))),n.flowY=Math.max(16,Math.min(760-cl-16,Math.round(this.dragOrigY+a)));let i=this.root.querySelector(`.cfs-node-card[data-node-id="${CSS.escape(n.stageId)}"]`);i&&(i.style.left=`${n.flowX}px`,i.style.top=`${n.flowY}px`,i.classList.add("dragging")),this.updateFlowEdgesInDom()}return}if(this.wireStartId){let t=this.root.querySelector("#cfsFlowBoard");if(t){let a=t.getBoundingClientRect();this.wirePointerX=e.clientX-a.left,this.wirePointerY=e.clientY-a.top,this.updateFlowEdgesInDom()}return}if(this.mapDragId){let t=this.root.querySelector("#cfsMapStage"),a=this.graph.nodes.find(n=>n.stageId===this.mapDragId);if(t&&a){let n=t.getBoundingClientRect(),i=(e.clientX-n.left)/Math.max(1,n.width)*100,o=(e.clientY-n.top)/Math.max(1,n.height)*100;a.mapX=Math.max(4,Math.min(96,Math.round(i*10)/10)),a.mapY=Math.max(8,Math.min(90,Math.round(o*10)/10)),this.mapDragMoved=!0;let s=this.root.querySelector(`.cfs-map-pin[data-map-id="${CSS.escape(a.stageId)}"]`);s&&(s.style.left=`${a.mapX}%`,s.style.top=`${a.mapY}%`,s.classList.add("dragging")),this.updateMapRoutesInDom();let l=this.root.querySelector("#cfsCoordsReadout");l&&(l.textContent=`X ${a.mapX.toFixed(1)}% \u2022 Y ${a.mapY.toFixed(1)}%`)}}}});T(this,"onGlobalPointerUp",e=>{if(this.visible){if(this.dragNodeId){let t=this.dragMoved,a=this.dragNodeId;this.dragNodeId=null,this.dragMoved=!1,this.root.querySelectorAll(".cfs-node-card.dragging").forEach(n=>n.classList.remove("dragging")),t&&(this.markDirty(!0),this.render(),this.announce(`N\xF3 ${a} reposicionado.`));return}if(this.wireStartId){let t=this.wireStartId;this.wireStartId=null;let i=document.elementFromPoint(e.clientX,e.clientY)?.closest("[data-node-id]")?.dataset.nodeId??null;if(i&&i!==t){let o=si(this.graph,t,i);o.ok?(this.graph=o.graph,this.cb.onPlaySfx?.("equip"),this.markDirty(),this.announce("Rota conectada.")):(this.cb.onToast?.(o.reason??"N\xE3o foi poss\xEDvel ligar estas fases.",2800),this.render())}else this.updateFlowEdgesInDom();return}if(this.mapDragId){let t=this.mapDragMoved,a=this.mapDragId;this.mapDragId=null,this.mapDragMoved=!1,this.root.querySelectorAll(".cfs-map-pin.dragging").forEach(n=>n.classList.remove("dragging")),t&&(this.markDirty(!0),this.render(),this.announce(`Posi\xE7\xE3o no mapa de ${a} atualizada.`))}}});this.cb=e,this.ensureStyles(),this.root=this.buildRoot(),document.body.appendChild(this.root),window.addEventListener("pointermove",this.onGlobalPointerMove),window.addEventListener("pointerup",this.onGlobalPointerUp),window.addEventListener("pointercancel",this.onGlobalPointerUp)}ensureStyles(){if(rt(),document.getElementById(dl))return;let e=document.createElement("style");e.id=dl,e.textContent=Wd,document.head.appendChild(e)}buildRoot(){let e=document.getElementById(Hi);e&&e.remove();let t=document.createElement("div");return t.id=Hi,t.className="hidden",t}show(e){if(this.stages=[...e.stages],this.projectStageIds=new Set(e.projectStageIds??[]),this.graph=Tt(e.graph),this.viewMode=e.initialView??this.viewMode,e.focusStageId&&this.graph.nodes.some(t=>t.stageId===e.focusStageId))this.selectedId=e.focusStageId;else if(!this.selectedId||!this.graph.nodes.some(t=>t.stageId===this.selectedId)){let t=ca(this.graph);this.selectedId=t[0]?.stageId??null}this.linkingFromId=null,this.dirty=!1,this.visible=!0,this.root.classList.remove("hidden"),this.render()}updateData(e){this.stages=[...e.stages],e.projectStageIds&&(this.projectStageIds=new Set(e.projectStageIds)),e.graph&&(this.graph=Tt(e.graph)),e.focusStageId&&(this.selectedId=e.focusStageId),this.visible&&this.render()}hide(){this.visible=!1,this.linkingFromId=null,this.dragNodeId=null,this.wireStartId=null,this.mapDragId=null,this.root.classList.add("hidden")}isVisible(){return this.visible}getStageById(e){return this.stages.find(t=>t.id===e)}getThumb(e){if(e?.paintedBackdrop?.imageUrl)return e.paintedBackdrop.imageUrl;if(e&&Jt[e.id]){if(e.id==="cliff-of-harpies")return"./assets/bg/stage1-penhasco-clean.jpg";if(e.id==="broken-wind-bridge")return"./assets/bg/stage2-ponte-clean.jpg";if(e.id==="shattered-sky-altar")return"./assets/bg/stage3-altar-clean.jpg"}return"./assets/bg/stage1-penhasco-clean.jpg"}announce(e){let t=this.root.querySelector(".cfs-sr-live");t&&(t.textContent=e)}markDirty(e=!1){this.dirty=!0;let t=this.root.querySelector("#cfsDirtyPill");t&&(t.textContent="\u25CF Altera\xE7\xF5es n\xE3o salvas",t.classList.add("dirty")),e||this.render()}async handleSave(){if(this.saving)return;this.saving=!0,this.cb.onPlaySfx?.("equip");let e=await br(this.graph);this.saving=!1,e.ok?(this.dirty=!1,this.cb.onGraphSaved(Tt(this.graph)),this.cb.onToast?.(e.savedToDisk?"\u{1F4BE} Fluxograma e mapa salvos em assets/stages/campaign.json!":"\u{1F4BE} Fluxograma salvo localmente no navegador!",3200),this.render()):this.cb.onToast?.(`Falha ao salvar campanha: ${e.error??"erro desconhecido"}`,3500)}buildBezier(e,t,a,n){let i=Math.max(55,Math.abs(a-e)*.45);return{d:`M ${e} ${t} C ${e+i} ${t}, ${a-i} ${n}, ${a} ${n}`,mx:(e+a)/2,my:(t+n)/2}}updateFlowEdgesInDom(){let e=this.root.querySelector("#cfsEdgesSvg");if(!e)return;let t=new Map(this.graph.nodes.map(n=>[n.stageId,n])),a=`
      <defs>
        <marker id="cfsArrow" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#f7d98b" />
        </marker>
      </defs>
    `;for(let n of this.graph.nodes)for(let i of n.nextIds){let o=t.get(i);if(!o)continue;let s=n.flowX+ji,l=n.flowY+Li,c=o.flowX,d=o.flowY+Li,{d:p,mx:m,my:h}=this.buildBezier(s,l,c,d);a+=`
          <g class="cfs-edge-group" data-edge-from="${F(n.stageId)}" data-edge-to="${F(i)}">
            <path d="${p}" class="cfs-edge-hit" />
            <path d="${p}" class="cfs-edge-shadow" />
            <path d="${p}" class="cfs-edge-path" marker-end="url(#cfsArrow)" />
            <circle cx="${m}" cy="${h}" r="9.5" class="cfs-edge-del-bg" />
            <text x="${m}" y="${h}" class="cfs-edge-del-txt">\xD7</text>
          </g>
        `}if(this.wireStartId){let n=t.get(this.wireStartId);if(n){let{d:i}=this.buildBezier(n.flowX+ji,n.flowY+Li,this.wirePointerX,this.wirePointerY);a+=`<path d="${i}" class="cfs-wire-draft" />`}}e.innerHTML=a,e.querySelectorAll(".cfs-edge-group").forEach(n=>{n.addEventListener("click",i=>{i.stopPropagation();let o=n.dataset.edgeFrom,s=n.dataset.edgeTo;!o||!s||(this.cb.onPlaySfx?.("undo"),this.graph=ps(this.graph,o,s),this.markDirty())})})}updateMapRoutesInDom(){let e=this.root.querySelector("#cfsMapRoutesSvg");if(!e)return;let t=new Map(this.graph.nodes.map(n=>[n.stageId,n])),a="";for(let n of this.graph.nodes)for(let i of n.nextIds){let o=t.get(i);if(!o)continue;let s=(n.mapX+o.mapX)/2,l=Math.min(n.mapY,o.mapY)-9;a+=`
          <path d="M ${n.mapX} ${n.mapY} Q ${s} ${l} ${o.mapX} ${o.mapY}" class="cfs-map-line-bg" />
          <path d="M ${n.mapX} ${n.mapY} Q ${s} ${l} ${o.mapX} ${o.mapY}" class="cfs-map-line" />
        `}e.innerHTML=a}render(){let e=ca(this.graph),t=new Map;e.forEach((c,d)=>{t.set(c.stageId,{order:d+1,roman:ii(d+1)})});let a=new Set(this.graph.nodes.map(c=>c.stageId)),n=this.selectedId?this.graph.nodes.find(c=>c.stageId===this.selectedId)??null:null,i=n?this.getStageById(n.stageId):void 0,o=this.stages.map(c=>{let d=a.has(c.id),p=t.get(c.id),m=!!Jt[c.id],f=this.projectStageIds.has(c.id)?"Pasta":m?"Oficial":"Custom",g=c.spawns.filter(x=>x.team==="enemy").length;return`
          <div class="cfs-lib-card ${this.selectedId===c.id?"selected":""}">
            <div class="cfs-lib-top">
              <img class="cfs-lib-thumb" src="${F(this.getThumb(c))}" alt="" />
              <div class="cfs-lib-meta">
                <span class="cfs-lib-name">${F(lt(c.name))}</span>
                <div class="cfs-lib-sub">
                  <span>${c.gridSize}\xD7${c.gridSize} \u2022 ${g} in.</span>
                  <span class="cfs-badge ${d?"in-flow":"off-flow"}">${d&&p?`Cap. ${p.roman}`:f}</span>
                </div>
              </div>
            </div>
            <div class="cfs-lib-actions">
              ${d?`<button type="button" class="cfs-btn small" data-lib-select="${F(c.id)}">Focar</button>`:`<button type="button" class="cfs-btn small primary" data-lib-add="${F(c.id)}">+ No Mapa</button>`}
              <button type="button" class="cfs-btn small" data-lib-edit="${F(c.id)}">\u270E Editar</button>
            </div>
          </div>
        `}).join(""),s="";if(this.viewMode==="flow"){let c=this.graph.nodes.map(d=>{let p=this.getStageById(d.stageId),m=t.get(d.stageId),h=p?lt(p.name):d.stageId,f=p?p.spawns.filter(w=>w.team==="enemy").length:0,g=p?.maxDeploy??3,u=this.selectedId===d.stageId,x=!!this.linkingFromId&&this.linkingFromId!==d.stageId&&!Mn(this.graph,this.linkingFromId,d.stageId),y=this.linkingFromId===d.stageId;return`
            <article
              class="cfs-node-card ${u?"selected":""} ${x?"linking-target":""}"
              style="left:${d.flowX}px;top:${d.flowY}px"
              data-node-id="${F(d.stageId)}"
              tabindex="0"
              aria-label="Cap\xEDtulo ${m?.roman??"?"} ${F(h)}"
            >
              <button
                type="button"
                class="cfs-port in"
                data-port-in="${F(d.stageId)}"
                title="Entrada de rota"
                aria-label="Entrada de rota de ${F(h)}"
              ></button>
              <button
                type="button"
                class="cfs-port out"
                data-port-out="${F(d.stageId)}"
                title="Arraste at\xE9 outra fase para criar liga\xE7\xE3o"
                aria-label="Sa\xEDda de rota de ${F(h)}"
              ></button>

              <div class="cfs-node-ribbon">
                <span class="cfs-node-roman">CAP. ${m?.roman??"?"}</span>
                <div class="cfs-node-tags">
                  ${d.isStart?'<span class="cfs-start-seal">In\xEDcio</span>':""}
                </div>
              </div>

              <div class="cfs-node-mid">
                <img class="cfs-node-thumb" src="${F(this.getThumb(p))}" alt="" draggable="false" />
                <div class="cfs-node-text">
                  <div class="cfs-node-title">${F(h)}</div>
                  <div class="cfs-node-sub">${p?`${p.gridSize}\xD7${p.gridSize} \u2022 ${f} in. \u2022 M\xE1x ${g}`:"JSON ausente"}</div>
                </div>
              </div>

              <div class="cfs-node-foot">
                <button type="button" class="cfs-micro-btn" data-node-edit="${F(d.stageId)}">\u270E Editar</button>
                <button type="button" class="cfs-micro-btn ${y?"active":""}" data-node-link="${F(d.stageId)}">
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
      `}else{let c=e.map((d,p)=>{let m=this.getStageById(d.stageId),h=m?lt(m.name):d.stageId;return`
            <button
              type="button"
              class="cfs-map-pin ${this.selectedId===d.stageId?"selected":""}"
              style="left:${d.mapX}%;top:${d.mapY}%"
              data-map-id="${F(d.stageId)}"
              aria-label="Mover ${F(h)} no mapa"
            >
              <div class="cfs-map-ring">
                <img src="${F(this.getThumb(m))}" alt="" draggable="false" />
              </div>
              <div class="cfs-map-label">
                <strong>${ii(p+1)}</strong>
                <span>${F(h)}</span>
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
      `;else{let c=t.get(n.stageId),d=dr(this.graph,n.stageId),p=this.graph.nodes.filter(m=>m.stageId!==n.stageId&&!n.nextIds.includes(m.stageId)&&!Mn(this.graph,n.stageId,m.stageId));l=`
        <div class="cfs-field">
          <span class="cfs-label">Cap\xEDtulo ${c?.roman??"?"}</span>
          <strong style="font-family:Georgia,serif;font-size:14.5px;color:#fff8e6">${F(i?lt(i.name):n.stageId)}</strong>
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
            value="${F(n.region??i?.subtitle??"")}"
          />
        </div>

        <div class="cfs-field">
          <span class="cfs-label">Entradas (Desbloqueada por)</span>
          ${d.length===0?'<span style="font-size:11px;color:#94a3b8">Nenhuma fase anterior (raiz).</span>':d.map(m=>{let h=this.getStageById(m),f=t.get(m);return`<div class="cfs-route-chip"><span>${f?`Cap. ${f.roman} \u2014 `:""}${F(h?lt(h.name):m)}</span></div>`}).join("")}
        </div>

        <div class="cfs-field">
          <span class="cfs-label">Sa\xEDdas (Libera ao vencer)</span>
          ${n.nextIds.length===0?'<span style="font-size:11px;color:#94a3b8">Fim de rota. Escolha abaixo ou puxe a linha no fluxograma.</span>':n.nextIds.map(m=>{let h=this.getStageById(m),f=t.get(m);return`
                      <div class="cfs-route-chip">
                        <span>\u2192 ${f?`Cap. ${f.roman} \u2014 `:""}${F(h?lt(h.name):m)}</span>
                        <button type="button" data-unlink-to="${F(m)}" title="Remover liga\xE7\xE3o">\xD7</button>
                      </div>
                    `}).join("")}
          ${p.length>0?`<div style="display:flex;gap:6px;margin-top:4px">
                   <select id="cfsAddNextSelect" class="cfs-select">
                     ${p.map(m=>{let h=this.getStageById(m.stageId),f=t.get(m.stageId);return`<option value="${F(m.stageId)}">${f?`Cap. ${f.roman}: `:""}${F(h?lt(h.name):m.stageId)}</option>`}).join("")}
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
    `,this.updateFlowEdgesInDom(),this.updateMapRoutesInDom(),this.bindEvents()}bindEvents(){this.root.querySelector("#cfsBackBtn")?.addEventListener("click",()=>{this.cb.onPlaySfx?.("click"),this.dirty&&this.cb.onGraphSaved(Tt(this.graph)),this.cb.onBack()}),this.root.querySelectorAll("[data-view]").forEach(e=>{e.addEventListener("click",()=>{let t=e.dataset.view;t&&t!==this.viewMode&&(this.cb.onPlaySfx?.("click"),this.viewMode=t,this.linkingFromId=null,this.render())})}),this.root.querySelector("#cfsAutoLayoutBtn")?.addEventListener("click",()=>{this.cb.onPlaySfx?.("click"),this.graph=ur(this.graph),this.markDirty()}),this.root.querySelector("#cfsResetGraphBtn")?.addEventListener("click",()=>{this.cb.onPlaySfx?.("undo"),this.graph=Ht(this.stages),this.selectedId=this.graph.nodes[0]?.stageId??null,this.linkingFromId=null,this.markDirty()}),this.root.querySelector("#cfsOpenEditorBtn")?.addEventListener("click",()=>{this.cb.onPlaySfx?.("click"),this.cb.onOpenEditor(this.selectedId??void 0)}),this.root.querySelector("#cfsNewStageBtn")?.addEventListener("click",()=>{this.cb.onPlaySfx?.("click"),this.cb.onCreateNewStage()}),this.root.querySelector("#cfsSaveBtn")?.addEventListener("click",()=>{this.handleSave()}),this.root.querySelectorAll("[data-lib-select]").forEach(e=>{e.addEventListener("click",()=>{this.selectedId=e.dataset.libSelect??null,this.cb.onPlaySfx?.("click"),this.render()})}),this.root.querySelectorAll("[data-lib-add]").forEach(e=>{e.addEventListener("click",()=>{let t=e.dataset.libAdd,a=t?this.getStageById(t):void 0;a&&(this.cb.onPlaySfx?.("equip"),this.graph=oi(this.graph,a,{afterStageId:this.selectedId??void 0}),this.selectedId=a.id,this.markDirty())})}),this.root.querySelectorAll("[data-lib-edit]").forEach(e=>{e.addEventListener("click",()=>{let t=e.dataset.libEdit;this.cb.onPlaySfx?.("click"),this.cb.onOpenEditor(t)})}),this.root.querySelectorAll(".cfs-node-card").forEach(e=>{let t=e.dataset.nodeId;e.addEventListener("pointerdown",a=>{if(a.button!==0||a.target.closest("button"))return;if(this.linkingFromId&&this.linkingFromId!==t){let o=si(this.graph,this.linkingFromId,t);this.linkingFromId=null,o.ok?(this.graph=o.graph,this.cb.onPlaySfx?.("equip"),this.markDirty()):(this.cb.onToast?.(o.reason??"Liga\xE7\xE3o recusada.",2600),this.render());return}let i=this.graph.nodes.find(o=>o.stageId===t);i&&(this.selectedId=t,this.dragNodeId=t,this.dragStartMouseX=a.clientX,this.dragStartMouseY=a.clientY,this.dragOrigX=i.flowX,this.dragOrigY=i.flowY,this.dragMoved=!1,this.root.querySelectorAll(".cfs-node-card").forEach(o=>{o.classList.toggle("selected",o.dataset.nodeId===t)}))}),e.addEventListener("click",a=>{a.target.closest("button")||this.dragMoved||(this.selectedId=t,this.render())})}),this.root.querySelectorAll("[data-port-out]").forEach(e=>{e.addEventListener("pointerdown",t=>{if(t.button!==0)return;t.stopPropagation();let a=e.dataset.portOut;this.wireStartId=a,this.selectedId=a;let n=this.root.querySelector("#cfsFlowBoard");if(n){let i=n.getBoundingClientRect();this.wirePointerX=t.clientX-i.left,this.wirePointerY=t.clientY-i.top,this.updateFlowEdgesInDom()}})}),this.root.querySelectorAll("[data-node-edit]").forEach(e=>{e.addEventListener("click",t=>{t.stopPropagation(),this.cb.onPlaySfx?.("click"),this.cb.onOpenEditor(e.dataset.nodeEdit)})}),this.root.querySelectorAll("[data-node-link]").forEach(e=>{e.addEventListener("click",t=>{t.stopPropagation();let a=e.dataset.nodeLink;this.linkingFromId=this.linkingFromId===a?null:a,this.selectedId=a,this.cb.onPlaySfx?.("click"),this.render()})}),this.root.querySelectorAll(".cfs-map-pin").forEach(e=>{let t=e.dataset.mapId;e.addEventListener("pointerdown",a=>{a.button===0&&(this.selectedId=t,this.mapDragId=t,this.mapDragMoved=!1,this.root.querySelectorAll(".cfs-map-pin").forEach(n=>{n.classList.toggle("selected",n.dataset.mapId===t)}))}),e.addEventListener("keydown",a=>{let n=this.graph.nodes.find(s=>s.stageId===t);if(!n)return;let i=0,o=0;a.key==="ArrowLeft"?i=-1.5:a.key==="ArrowRight"?i=1.5:a.key==="ArrowUp"?o=-1.5:a.key==="ArrowDown"&&(o=1.5),!(i===0&&o===0)&&(a.preventDefault(),n.mapX=Math.max(4,Math.min(96,Math.round((n.mapX+i)*10)/10)),n.mapY=Math.max(8,Math.min(90,Math.round((n.mapY+o)*10)/10)),this.markDirty())})}),this.root.querySelector("#cfsInspEditBtn")?.addEventListener("click",()=>{this.selectedId&&this.cb.onOpenEditor(this.selectedId)}),this.root.querySelector("#cfsInspPreviewBtn")?.addEventListener("click",()=>{this.selectedId&&(this.dirty&&this.cb.onGraphSaved(Tt(this.graph)),this.cb.onOpenStagePreview(this.selectedId))}),this.root.querySelector("#cfsInspStartCheck")?.addEventListener("change",e=>{let t=this.graph.nodes.find(a=>a.stageId===this.selectedId);t&&(t.isStart=e.target.checked||void 0,!t.isStart&&!this.graph.nodes.some(a=>a.isStart)&&(t.isStart=!0,e.target.checked=!0,this.cb.onToast?.("Pelo menos uma fase precisa ser Ponto Inicial.",2200)),this.markDirty())}),this.root.querySelector("#cfsInspRegionInput")?.addEventListener("change",e=>{let t=this.graph.nodes.find(n=>n.stageId===this.selectedId);if(!t)return;let a=e.target.value.trim();t.region=a||void 0,this.markDirty(!0)}),this.root.querySelectorAll("[data-unlink-to]").forEach(e=>{e.addEventListener("click",()=>{!this.selectedId||!e.dataset.unlinkTo||(this.cb.onPlaySfx?.("undo"),this.graph=ps(this.graph,this.selectedId,e.dataset.unlinkTo),this.markDirty())})}),this.root.querySelector("#cfsAddNextBtn")?.addEventListener("click",()=>{let e=this.root.querySelector("#cfsAddNextSelect");if(!this.selectedId||!e?.value)return;let t=si(this.graph,this.selectedId,e.value);t.ok?(this.graph=t.graph,this.cb.onPlaySfx?.("equip"),this.markDirty()):this.cb.onToast?.(t.reason??"N\xE3o foi poss\xEDvel ligar.",2500)}),this.root.querySelectorAll("[data-nudge]").forEach(e=>{e.addEventListener("click",()=>{let t=this.graph.nodes.find(i=>i.stageId===this.selectedId);if(!t||!e.dataset.nudge)return;let[a,n]=e.dataset.nudge.split(",").map(Number);t.mapX=Math.max(4,Math.min(96,Math.round((t.mapX+a)*10)/10)),t.mapY=Math.max(8,Math.min(90,Math.round((t.mapY+n)*10)/10)),this.markDirty()})}),this.root.querySelector("#cfsShowOnMapBtn")?.addEventListener("click",()=>{this.viewMode="map",this.render()}),this.root.querySelector("#cfsRemoveNodeBtn")?.addEventListener("click",()=>{if(!this.selectedId)return;if(this.graph.nodes.length<=1){this.cb.onToast?.("Mantenha pelo menos 1 fase na campanha.",2200);return}this.cb.onPlaySfx?.("undo"),this.graph=ri(this.graph,this.selectedId);let e=ca(this.graph);this.selectedId=e[0]?.stageId??null,this.markDirty()})}};var Kd="juno-stage-editor-css-";function pl(r){rt();let e=`${Kd}${r}`;if(document.getElementById(e))return;let t=`#${r}`,a=`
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
`,n=document.createElement("style");n.id=e,n.textContent=a,document.head.appendChild(n)}function ul(r){return`
  <div class="app">
    <header class="topbar">
      <div class="tb-group">
        ${r?'<button id="editorBackBtn" type="button" class="btn btn-sm">\u2190 Voltar ao Jogo</button>':'<a id="editorBackLink" href="./index.html" class="btn btn-sm">\u2190 Jogo</a>'}
        <div class="brand">
          <span class="brand-mark">J</span>
          <h1>Editor de Fases</h1>
        </div>
        <select id="stagePicker" class="sel-inp" title="Carregar fase" style="max-width:195px"></select>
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
        ${r?'<button id="sendToFlowBtn" type="button" class="btn btn-flow btn-sm" title="Salvar fase e posicionar no Fluxograma / Mapa">\u25C8 Fluxograma &amp; Mapa</button>':""}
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
  `}var Di=15,Bs=[[248,206,76],[76,204,250],[108,232,134],[244,152,86],[224,124,240],[248,113,133],[129,140,248],[45,212,191]];function Xd(r,e,t){let a=(1-Math.abs(2*t-1))*e,n=(r%360+360)%360/60,i=a*(1-Math.abs(n%2-1)),o=0,s=0,l=0;n<1?(o=a,s=i):n<2?(o=i,s=a):n<3?(s=a,l=i):n<4?(s=i,l=a):n<5?(o=i,l=a):(o=a,l=i);let c=t-a/2;return[Math.round((o+c)*255),Math.round((s+c)*255),Math.round((l+c)*255)]}function Yd(r){return r>=0&&r<Bs.length?Bs[r]:Xd(r*137.5,.78,.64)}function Is(r,e=1){return`rgba(${r[0]}, ${r[1]}, ${r[2]}, ${e})`}function ml(r,e,t){let a=0,n=0;for(let i=0;i<4;i++){let o=t[i],s=t[(i+1)%4],l=(s.x-o.x)*(e-o.y)-(s.y-o.y)*(r-o.x);l>=0&&a++,l<=0&&n++}return a===4||n===4}function Jd(r,e,t=.14){r.beginPath();for(let a=0;a<4;a++){let n=e[(a+3)%4],i=e[a],o=e[(a+1)%4],s=i.x+(n.x-i.x)*t,l=i.y+(n.y-i.y)*t,c=i.x+(o.x-i.x)*t,d=i.y+(o.y-i.y)*t;a===0?r.moveTo(s,l):r.lineTo(s,l),r.quadraticCurveTo(i.x,i.y,c,d)}r.closePath()}function qi(r){return String(r??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Rs(r){let e=De(r);return e.paintedBackdrop&&!e.paintedBackdrop.imageUrl?.trim()&&delete e.paintedBackdrop,e}function Ct(r,e,t){document.activeElement!==r&&(r.value=String(Number(e.toFixed(t))))}function Nt(r){r.paintedBackdrop?(r.paintedBackdrop.elevOffsets=r.paintedBackdrop.elevOffsets??{},r.paintedBackdrop.tileHeightOffsets=r.paintedBackdrop.tileHeightOffsets??{},r.paintedBackdrop.fitMode=r.paintedBackdrop.fitMode??"cover",r.paintedBackdrop.floorScale=r.paintedBackdrop.floorScale??1,r.paintedBackdrop.floorOffsetX=r.paintedBackdrop.floorOffsetX??0,r.paintedBackdrop.floorOffsetY=r.paintedBackdrop.floorOffsetY??0,r.paintedBackdrop.floorOpacity=r.paintedBackdrop.floorOpacity??1):r.paintedBackdrop={imageUrl:"",imageAspect:16/9,originU:.5,originV:.25,vxU:.042,vxV:.028,vyU:-.042,vyV:.028,dzV:-.075,fitMode:"contain",floorScale:.92,floorOffsetX:0,floorOffsetY:0,floorOpacity:1,elevOffsets:{},tileHeightOffsets:{}},r.skyBackgroundUrl||(r.skyBackgroundUrl="./assets/bg/sky-clouds-juno.jpg"),r.blockedTiles||(r.blockedTiles=[]),r.floorNames||(r.floorNames={}),an(r),Js(r),Ee(r)}function hl(r,e=1600,t=!0){return new Promise((a,n)=>{let i=new FileReader;i.onerror=()=>n(new Error("Falha ao ler arquivo.")),i.onload=()=>{let o=new Image;o.onerror=()=>n(new Error("Imagem inv\xE1lida.")),o.onload=()=>{let s=Math.min(1,e/Math.max(o.naturalWidth,o.naturalHeight)),l=Math.max(1,Math.round(o.naturalWidth*s)),c=Math.max(1,Math.round(o.naturalHeight*s)),d=document.createElement("canvas");d.width=l,d.height=c;let p=d.getContext("2d");if(!p){a({dataUrl:String(i.result),aspect:o.naturalWidth/o.naturalHeight});return}p.drawImage(o,0,0,l,c);let h=(t||r.type==="image/png"?"image/png":"image/jpeg")==="image/png"?d.toDataURL("image/png"):d.toDataURL("image/jpeg",.88);a({dataUrl:h,aspect:l/c})},o.src=String(i.result)},i.readAsDataURL(r)})}var Ps=[{key:"originU",label:"Origem U",min:-.2,max:1.2,step:5e-4,digits:4},{key:"originV",label:"Origem V",min:-.2,max:1.2,step:5e-4,digits:4},{key:"vxU",label:"Eixo X.u",min:.005,max:.16,step:2e-4,digits:4},{key:"vxV",label:"Eixo X.v",min:-.1,max:.1,step:2e-4,digits:4},{key:"vyU",label:"Eixo Y.u",min:-.16,max:.04,step:2e-4,digits:4},{key:"vyV",label:"Eixo Y.v",min:-.1,max:.1,step:2e-4,digits:4},{key:"dzV",label:"Altura Z",min:-.3,max:-.005,step:5e-4,digits:4},{key:"imageAspect",label:"Aspect",min:.4,max:3.2,step:.001,digits:3}],Zd={images:"\u{1F5BC} Modo Imagens",calibrate:"\u{1F4D0} Modo Calibra\xE7\xE3o 3D",tiles:"\u{1F9F1} Modo Layers Independentes",terrain:"\u26F0 Modo Terreno",entities:"\u2694 Modo Entidades"},Qd={calibrate:"tile-select",tiles:"tile-add",terrain:"terr-stone",entities:"prop-crate"};async function As(r){let e=r?.root??document.body,t=r?.hostId||e.id||"junoStageEditorRoot";e.id||(e.id=t),pl(t),e.innerHTML=ul(!!r?.onBack);let a=v=>e.querySelector(`#${v}`)??document.getElementById(v),n=v=>e.querySelectorAll(v),i=!0,o=!1,s=!1,l=0,c=a("editorCanvas"),d=c.getContext("2d"),p=await Ir(),m=[],h=!1,f=await wn();m=f.stages,h=f.diskAvailable;let g="builtin:0",u=De(je[0]);function x(){let v=a("diskBadge");h?(v.className="disk-pill online",v.textContent="\u25CF Projeto",v.title='Conectado ao servidor local \u2014 "Salvar" grava diretamente em assets/stages/*.json'):(v.className="disk-pill local",v.textContent="\u25CF Local",v.title='Modo navegador (localStorage). Rode "npm run dev" para gravar direto em assets/stages/*.json')}x();function y(){let v=no();if(v){if(v.startsWith("project:")){let C=v.slice(8),H=m.find(D=>D.id===C);if(H)return{stage:De(H),ref:v}}else if(v.startsWith("custom:")){let C=v.slice(7),H=na().find(D=>D.id===C);if(H)return{stage:De(H),ref:v}}else if(v.startsWith("builtin:")){let C=Number(v.slice(8));if(je[C])return{stage:De(je[C]),ref:v}}else if(v==="draft"){let C=nn();if(C)return{stage:De(C),ref:"draft"}}}let k=nn();return k?{stage:De(k),ref:"draft"}:m.length>0?{stage:De(m[0]),ref:`project:${m[0].id}`}:{stage:De(je[0]),ref:"builtin:0"}}let w=y();u=w.stage,g=w.ref,Nt(u);let E=[],b=[],I="images",S="tile-add",j=u.layers[u.layers.length-1]?.id??u.layers[0].id,P=1,M="square",A=.001,B="N",_="W",L=2,N=2,X=!1,ee="exact",U=null,re=null,oe=null,te=null,fe=0,pe=null,he=null,Ce=!1,ae={wireframe:!0,elevColors:!0,skirts3D:!0,showBg:!0,showEntities:!0,showHandles:!1,ghostGrid:!0,soloFloor:!1,dimInactive:!0,gridOpacity:.78,axisSpan:4},xe={zoom:1,panX:0,panY:0,rotation:0,tileW:64,tileH:32,elevH:20},pt=1,Ve=900,Le=600,ga=null;function ue(v,k=!1){let C=a("editorToast");C.textContent=v,C.classList.toggle("err",k),C.classList.remove("hidden"),ga!==null&&window.clearTimeout(ga),ga=window.setTimeout(()=>C.classList.add("hidden"),2800)}function Ae(v){let k=performance.now();k-fe<900||(fe=k,ue(`"${v}" est\xE1 travada \u{1F512}`,!0))}function Ue(){return an(u)}function qe(){let v=Ue(),k=v.find(C=>C.id===j);return k||(k=v[0],j=k.id),k}function et(v){return Ue().find(k=>k.id===v)}function vt(v){let k=Math.max(0,Ue().indexOf(v));return Yd(v.elev>=0&&k<Bs.length?v.elev:k)}function Ma(v,k,C){return en(Je(v,k),ta(v,k),u.paintedBackdrop?.dzV,C)}function ba(){let v=a("canvasWrap");pt=Math.min(2,window.devicePixelRatio||1),Ve=v.clientWidth||800,Le=v.clientHeight||600,c.width=Math.floor(Ve*pt),c.height=Math.floor(Le*pt),d.setTransform(pt,0,0,pt,0,0)}function Se(){E.push(JSON.stringify(u)),E.length>50&&E.shift(),b=[]}function le(){s=!0,Ee(u);let v=Qi(u);a("autosaveStatus").textContent=v.ok?"Rascunho salvo":"\u26A0 Exporte ou salve em disco"}async function tt(){u.skyBackgroundUrl&&await Zt(p,u.skyBackgroundUrl).catch(()=>null),u.paintedBackdrop?.imageUrl&&await Zt(p,u.paintedBackdrop.imageUrl).catch(()=>null)}function Ea(){let v=a("stagePicker");v.innerHTML="";let k=(O,q)=>{if(q.length===0)return;let Q=document.createElement("optgroup");Q.label=O;for(let ie of q){let Y=document.createElement("option");Y.value=ie.value,Y.textContent=ie.text,Q.appendChild(Y)}v.appendChild(Q)};k("Salvas no Projeto (assets/stages/)",m.map(O=>({value:`project:${O.id}`,text:`\u{1F4BE} ${O.name}`})));let C=new Set(m.map(O=>O.id)),H=na().filter(O=>!C.has(O.id));k("Salvas no Navegador",H.map(O=>({value:`custom:${O.id}`,text:`\u2605 ${O.name}`}))),k("Fases do Jogo",je.map((O,q)=>({value:`builtin:${q}`,text:`Fase ${O.number}: ${O.name}`}))),k("Rascunho",[{value:"draft",text:"\u{1F4DD} Rascunho Atual"}]),Array.from(v.options).some(O=>O.value===g)&&(v.value=g);let D=g.startsWith("project:")||g.startsWith("custom:");a("delStageBtn").classList.toggle("hidden",!D)}function Ft(v,k){return v<0||k<0||v>=u.gridSize||k>=u.gridSize?-1:u.elevMap[k]?.[v]??-1}function Wa(v){return ae.soloFloor?v.id===j:v.visible!==!1}function Ka(v,k){let C=u.gridSize,H=[];if(P===1)return v>=0&&k>=0&&v<C&&k<C&&H.push({x:v,y:k}),H;if(P===2){for(let O=0;O<=1;O++)for(let q=0;q<=1;q++){let Q=v+q,ie=k+O;Q>=0&&ie>=0&&Q<C&&ie<C&&H.push({x:Q,y:ie})}return H}let D=Math.floor(P/2);for(let O=-D;O<=D;O++)for(let q=-D;q<=D;q++){if(M==="diamond"&&Math.abs(q)+Math.abs(O)>D)continue;let Q=v+q,ie=k+O;Q>=0&&ie>=0&&Q<C&&ie<C&&H.push({x:Q,y:ie})}return H}function $t(v,k,C){let H=u.paintedBackdrop,D=Et(H,xe,Ve,Le),O=Ue(),q=u.gridSize,Q=new Map;O.forEach((ie,Y)=>{if(C){if(ie.id!==C)return}else if(!Wa(ie))return;for(let se of Object.values(ie.tiles)){let me=se.x+se.y;Q.has(me)||Q.set(me,[]),Q.get(me).push({layer:ie,tile:se,score:Ma(ie,se,Y)})}});for(let ie=(q-1)*2;ie>=0;ie--){let Y=Q.get(ie);if(Y){Y.sort((se,me)=>me.score-se.score);for(let se of Y){let me=Je(se.layer,se.tile),ne=ta(se.layer,se.tile),Z=ma(se.tile.x,se.tile.y,me,H,D,ne);if(ml(v,k,Z))return{layerId:se.layer.id,x:se.tile.x,y:se.tile.y}}}}return null}function Xa(v,k){let C=qe(),H=$t(v,k,C.id);if(H)return{x:H.x,y:H.y};let D=u.paintedBackdrop,O=Et(D,xe,Ve,Le),q=C.offsetZ??0,Q=u.gridSize;for(let ie=(Q-1)*2;ie>=0;ie--)for(let Y=Q-1;Y>=0;Y--){let se=ie-Y;if(se<0||se>=Q)continue;let me=ma(Y,se,C.elev,D,O,q);if(ml(v,k,me))return{x:Y,y:se}}return null}function Ya(v,k){if(I==="entities"&&(S.startsWith("prop-")||S.startsWith("spawn-")||S.startsWith("deploy-"))){if(ee==="active-layer"){let ie=$t(v,k,qe().id);return{coord:ie?{x:ie.x,y:ie.y}:null,ref:ie}}let Q=$t(v,k);return{coord:Q?{x:Q.x,y:Q.y}:null,ref:Q}}if(I==="tiles"&&S!=="tile-select"){let Q=Xa(v,k),ie=qe(),Y=Q&&ie.tiles[`${Q.x},${Q.y}`]?{layerId:ie.id,x:Q.x,y:Q.y}:null;return{coord:Q,ref:Y}}let H=$t(v,k);if(H)return{coord:{x:H.x,y:H.y},ref:H};let D=u.paintedBackdrop,O=Et(D,xe,Ve,Le);return{coord:xi(v,k,u.gridSize,D,O,Ft),ref:null}}function $n(){let v=a("calControlsContainer");v.innerHTML="";for(let k of Ps){let C=document.createElement("div");C.className="cal-row",C.innerHTML=`
        <span class="cal-lbl">${k.label}</span>
        <input id="calR_${k.key}" type="range" min="${k.min}" max="${k.max}" step="${k.step}" />
        <input id="calN_${k.key}" type="number" min="${k.min-.5}" max="${k.max+.5}" step="${k.step}" class="num-inp" />
        <div class="nudge-pair">
          <button type="button" class="nudge-btn" data-dir="-1">\u2212</button>
          <button type="button" class="nudge-btn" data-dir="1">+</button>
        </div>
      `;let H=C.querySelector(`#calR_${k.key}`),D=C.querySelector(`#calN_${k.key}`),O=q=>{if(!Number.isFinite(q))return;let Q=k.key==="imageAspect"?Math.max(.2,Math.min(5,q)):q;u.paintedBackdrop[k.key]=Q,H.value=String(Math.max(k.min,Math.min(k.max,Q))),Ct(D,Q,k.digits),Pe(),le()};H.oninput=()=>O(Number(H.value)),D.oninput=()=>{let q=Number(D.value);Number.isFinite(q)&&O(q)},C.querySelectorAll(".nudge-btn").forEach(q=>{q.onclick=()=>{Se(),O(u.paintedBackdrop[k.key]+Number(q.dataset.dir)*A),ya()}}),v.appendChild(C)}}function ya(){let v=u.paintedBackdrop;for(let k of Ps){let C=e.querySelector(`#calR_${k.key}`),H=e.querySelector(`#calN_${k.key}`);C&&(C.value=String(Math.max(k.min,Math.min(k.max,v[k.key])))),H&&Ct(H,v[k.key],k.digits)}Pe()}function Pe(){let v=u.paintedBackdrop,k=Et(v,xe,Ve,Le),C=yt(0,0,0,v,k,!1,0);a("roTileW").textContent=`${C.tw.toFixed(1)}px`,a("roTileH").textContent=`${C.th.toFixed(1)}px`,a("roElevH").textContent=`${C.eh.toFixed(1)}px`,a("roRatio").textContent=C.th>.1?(C.tw/C.th).toFixed(2):"\u2014"}function W(){let v=a("elevOffsetsContainer");v.innerHTML="";for(let k of Ue()){let C=vt(k),H=k.offsetZ??0,D=document.createElement("div");D.className="elev-off-row",D.innerHTML=`
        <span class="elev-badge" title="${qi(k.name)}"><i class="swatch" style="background:${Is(C)}"></i>Z${k.elev}</span>
        <input type="range" min="-0.3" max="0.3" step="0.001" value="${H}" />
        <input type="number" min="-0.6" max="0.6" step="0.001" value="${Number(H.toFixed(3))}" class="num-inp" />
      `;let[O,q]=Array.from(D.querySelectorAll("input")),Q=ie=>{Number.isFinite(ie)&&(k.offsetZ=ie,O.value=String(Math.max(-.3,Math.min(.3,ie))),Ct(q,ie,3),k.id===j&&Ct(a("activeLayerZNum"),ie,3),le())};O.oninput=()=>Q(Number(O.value)),q.oninput=()=>Q(Number(q.value)),v.appendChild(D)}}function He(){let v=a("layersList");v.innerHTML="";let k=Ue(),C=qe(),H=new Map;for(let q of k)for(let Q of Object.keys(q.tiles))H.set(Q,(H.get(Q)??0)+1);let D=[...k].reverse();for(let q of D){let Q=vt(q),ie=Object.keys(q.tiles).length,Y=Object.keys(q.tiles).filter(de=>(H.get(de)??0)>1).length,se=q.id===C.id,me=q.visible===!1,ne=!!q.locked,Z=document.createElement("div");Z.className=`layer-item ${se?"active":""} ${ne?"locked":""} ${me?"hidden-layer":""} ${Y>0?"overlapping-hint":""}`,Z.draggable=!0,Z.dataset.layerId=q.id,Z.innerHTML=`
        <span class="drag-grip" title="Arraste para reordenar andar">\u22EE\u22EE</span>
        <div class="layer-color" style="background:${Is(Q)}"></div>
        <div class="layer-mid">
          <div class="layer-top">
            <span class="layer-lvl">Z${q.elev}</span>
            <input type="text" class="layer-name-inp" value="${qi(q.name)}" />
          </div>
          <span class="layer-sub">${ie} tile${ie===1?"":"s"}${Y>0?` \u2022 ${Y} sobrep.`:""}${ne?" \u2022 travada":""}${me?" \u2022 oculta":""}</span>
        </div>
        <div class="layer-actions">
          <button type="button" class="icon-btn eye-btn ${me?"off":"on"}" title="${me?"Mostrar layer":"Ocultar layer"}">${me?"\u{1F6AB}":"\u{1F441}"}</button>
          <button type="button" class="icon-btn lock-btn ${ne?"on":""}" title="${ne?"Destravar layer":"Travar layer"}">${ne?"\u{1F512}":"\u{1F513}"}</button>
          <button type="button" class="icon-btn del del-btn" title="Excluir layer">${he===q.id?"?":"\u{1F5D1}"}</button>
        </div>
      `,Z.addEventListener("dragstart",de=>{te=q.id,Z.classList.add("dragging"),de.dataTransfer&&(de.dataTransfer.effectAllowed="move",de.dataTransfer.setData("text/plain",q.id))}),Z.addEventListener("dragend",()=>{te=null,v.querySelectorAll(".layer-item").forEach(de=>{de.classList.remove("dragging","drop-above","drop-below")})}),Z.addEventListener("dragover",de=>{if(de.preventDefault(),!te||te===q.id)return;let Me=Z.getBoundingClientRect(),Ye=de.clientY<Me.top+Me.height/2;Z.classList.toggle("drop-above",Ye),Z.classList.toggle("drop-below",!Ye)}),Z.addEventListener("dragleave",()=>{Z.classList.remove("drop-above","drop-below")}),Z.addEventListener("drop",de=>{de.preventDefault();let Me=te||de.dataTransfer?.getData("text/plain");if(Z.classList.remove("drop-above","drop-below"),!Me||Me===q.id)return;let Ye=Z.getBoundingClientRect(),Ra=de.clientY<Ye.top+Ye.height/2;Se();let nt=Ue(),xt=nt.findIndex(Gt=>Gt.id===Me),St=nt.findIndex(Gt=>Gt.id===q.id);if(xt<0||St<0)return;let[zt]=nt.splice(xt,1),Ji=nt.findIndex(Gt=>Gt.id===q.id),ft=Ra?Ji+1:Ji;nt.splice(ft,0,zt),gn(u),j=zt.id,He(),W(),$(),z(),K(),le(),ue(`"${zt.name}" movida para o Andar Z${zt.elev}!`)});let ke=Z.querySelector(".layer-name-inp");ke.onclick=de=>de.stopPropagation(),ke.oninput=()=>{q.name=ke.value,q.id===j&&(a("activeLayerTitle").textContent=`${q.name} ativa`),le()},Z.querySelector(".eye-btn").onclick=de=>{de.stopPropagation(),q.visible=me,He(),le()},Z.querySelector(".lock-btn").onclick=de=>{de.stopPropagation(),q.locked=!ne,He(),le()},Z.querySelector(".del-btn").onclick=de=>{if(de.stopPropagation(),k.length<=1){ue("Mantenha pelo menos 1 layer.",!0);return}if(ne){Ae(q.name);return}if(he!==q.id){he=q.id,He(),ue(`Clique novamente para excluir "${q.name}".`),window.setTimeout(()=>{he===q.id&&(he=null,He())},3e3);return}he=null,Se(),u.layers=k.filter(Me=>Me.id!==q.id);for(let Me of Object.keys(u.props))tn(Me)?.layerId===q.id&&delete u.props[Me];for(let Me of u.spawns)Me.layerId===q.id&&(Me.layerId=void 0);gn(u),U?.layerId===q.id&&(U=null),j===q.id&&(j=u.layers[0].id),He(),W(),$(),z(),K(),le(),ue(`Layer "${q.name}" removida \u2014 andares reindexados.`)},Z.onclick=()=>{j=q.id,He()},v.appendChild(Z)}a("activeLayerTitle").textContent=`${C.name} ativa`;let O=e.querySelector("#entActiveLayerInfo");O&&(O.textContent=ee==="active-layer"?`Colocando exclusivamente em "${C.name}" (Z${C.elev}).`:"Colocando no tile exato sob o mouse (qualquer andar vis\xEDvel)."),Ct(a("activeLayerElevNum"),C.elev,0),Ct(a("activeLayerZNum"),C.offsetZ??0,3),a("valFloors").textContent=`${k.length} layer${k.length===1?"":"s"}`}function R(){Nt(u);let v=u.paintedBackdrop;a("metaName").value=u.name,a("metaSub").value=u.subtitle,a("metaId").value=u.id,a("metaTheme").value=u.theme,a("metaTurnLimit").value=String(u.turnLimit),a("metaMaxDeploy").value=String(u.maxDeploy??3),a("gridSizeInput").value=String(u.gridSize);let k=a("bgThumb");u.skyBackgroundUrl?(k.src=u.skyBackgroundUrl,k.style.visibility="visible"):(k.removeAttribute("src"),k.style.visibility="hidden"),a("bgUrlInp").value=u.skyBackgroundUrl?.startsWith("data:")?"(upload local)":u.skyBackgroundUrl??"";let C=a("floorThumb");v.imageUrl?(C.src=v.imageUrl,C.style.visibility="visible"):(C.removeAttribute("src"),C.style.visibility="hidden"),a("floorUrlInp").value=v.imageUrl?.startsWith("data:")?"(upload local)":v.imageUrl??"",a("floorFit").value=v.fitMode??"cover";let H=v.floorScale??1,D=v.floorOffsetX??0,O=v.floorOffsetY??0,q=v.floorOpacity??1;a("floorScale").value=String(Math.max(.2,Math.min(2.2,H))),Ct(a("floorScaleNum"),H*100,1),a("floorOffX").value=String(Math.max(-.5,Math.min(.5,D))),Ct(a("floorOffXNum"),D,3),a("floorOffY").value=String(Math.max(-.5,Math.min(.5,O))),Ct(a("floorOffYNum"),O,3),a("floorOpacity").value=String(q),Ct(a("floorOpacityNum"),q*100,0),n("[data-grid-preset]").forEach(Q=>{Q.classList.toggle("active",Number(Q.dataset.gridPreset)===u.gridSize)}),ya(),He(),W(),$(),z(),K(),Ea()}function $(){let v=a("calSelectedTileBox"),k=a("tileInspBody"),C=U?et(U.layerId):void 0,H=U&&C?C.tiles[`${U.x},${U.y}`]:void 0;if(!U||!C||!H){a("calSelTileTitle").textContent="Nenhum tile selecionado",a("calSelTileOff").disabled=!0,a("calSelTileOffNum").disabled=!0,a("calSelTileReset").disabled=!0,v.classList.remove("highlight"),a("tileInspTitle").textContent='Clique com "\u2316 Selecionar" no mapa',k.classList.add("hidden");return}let D=Je(C,H),O=H.offsetZ??0,q=`(${H.x}, ${H.y}) \u2022 Z${D}`;a("calSelTileTitle").textContent=`${C.name} \u2014 ${q}`;let Q=a("calSelTileOff"),ie=a("calSelTileOffNum");Q.disabled=!1,ie.disabled=!1,Q.value=String(Math.max(-.3,Math.min(.3,O))),Ct(ie,O,3),a("calSelTileReset").disabled=!1,v.classList.add("highlight"),a("tileInspTitle").textContent=q,a("inspLayerBadge").textContent=`Layer: ${C.name} (Z${C.elev})`,a("inspActivateLayerBtn").classList.toggle("hidden",C.id===j),k.classList.remove("hidden"),a("inspOffRange").disabled=!1,a("inspOffNum").disabled=!1,a("inspOffRange").value=String(Math.max(-.4,Math.min(.4,O))),Ct(a("inspOffNum"),O,3),a("inspBlocked").checked=!!H.blocked,a("inspBlocked").disabled=!1}function z(){let v=a("spawnsList");v.innerHTML="";for(let k of u.spawns){let C=Oe(u,k.x,k.y,k.layerId),H=C?C.elev:Ft(k.x,k.y),D=C?.layerName?` \u2022 ${C.layerName}`:"",O=document.createElement("div");O.className=`spawn-row ${k.team}`,O.innerHTML=`
        <img src="./assets/portraits/${k.sprite}.png" alt="${qi(k.name)}" />
        <div class="sr-meta">
          <strong>${qi(k.name)}${k.isBoss?" \u{1F451}":""}</strong>
          <span>(${k.x}, ${k.y}) \u2022 Z${H}${D} \u2022 Salto ${k.jump} \u2022 ${k.facing}</span>
        </div>
        <button type="button" class="sr-del" title="Remover">\u2715</button>
      `,O.onclick=()=>{C?.layerId&&(U={layerId:C.layerId,x:k.x,y:k.y}),$()},O.querySelector(".sr-del").onclick=q=>{q.stopPropagation(),Se(),u.spawns=u.spawns.filter(Q=>Q.id!==k.id),z(),K(),le()},v.appendChild(O)}}function K(){Ee(u);let v=Wn(u);a("valTiles").textContent=`${v.walkableTiles} tiles`,a("valFloors").textContent=`${Ue().length} layer${Ue().length===1?"":"s"}`,a("valRing").textContent=`${v.ringoutEdgeTiles} bordas`,a("valHeroes").textContent=`${v.heroCount} her\xF3is`,a("valEnemies").textContent=`${v.enemyCount} inimigos`,a("valBarrels").textContent=`${v.barrelCount} ${v.barrelCount===1?"barril":"barris"}`;let k=a("valStatus"),C=[...v.errors.map(H=>`\u26D4 ${H}`),...v.warnings.map(H=>`\u26A0 ${H}`)];C.length===0?(k.className="val-pill ok",k.textContent="\u2713 Mapa v\xE1lido",k.title="Sem erros ou avisos."):(k.className=v.errors.length>0?"val-pill err":"val-pill warn",k.textContent=`${v.errors.length>0?"\u26D4":"\u26A0"} ${C.length} aviso(s)`,k.title=C.join(`
`))}function Te(){let v=u.paintedBackdrop,k=Et(v,xe,Ve,Le),C=ae.axisSpan,H=yt(0,0,0,v,k,!1,0),D=yt(C,0,0,v,k,!1,0),O=yt(0,C,0,v,k,!1,0),q=yt(0,0,1,v,k,!1,0);return{origin:{x:H.sx,y:H.sy},x:{x:D.sx,y:D.sy},y:{x:O.sx,y:O.sy},z:{x:q.sx,y:q.sy}}}function at(v,k,C){let H=`${v},${k}`,D=(C?et(C):void 0)??qe();if(S==="tile-add")return D.locked?(Ae(D.name),!1):D.tiles[H]?!1:(D.tiles[H]={x:v,y:k},!0);if(S==="tile-erase")return D.locked?(Ae(D.name),!1):D.tiles[H]?(delete D.tiles[H],Vn(u,v,k,D.id),U?.layerId===D.id&&U.x===v&&U.y===k&&(U=null),!0):!1;if(S==="elev-up"){if(D.locked)return Ae(D.name),!1;let O=D.tiles[H];if(!O)return D.tiles[H]={x:v,y:k,elev:D.elev},!0;let q=Math.min(Di,Je(D,O)+1);return q===Je(D,O)?!1:(O.elev=q,!0)}if(S==="elev-down"){if(D.locked)return Ae(D.name),!1;let O=D.tiles[H];if(!O)return!1;let q=Je(D,O);return q<=0?!1:(O.elev=q-1,!0)}if(S==="terr-stone"||S==="terr-grass"||S==="terr-sand"||S==="terr-water"){if(D.locked)return Ae(D.name),!1;D.tiles[H]||(D.tiles[H]={x:v,y:k});let O=D.tiles[H];return delete O.bridge,O.terrain=S==="terr-water"?"water":S==="terr-stone"?"stone":S==="terr-grass"?"grass":"sand",!0}if(S==="bridge-wood"||S==="bridge-stone")return D.locked?(Ae(D.name),!1):(D.tiles[H]||(D.tiles[H]={x:v,y:k}),D.tiles[H].bridge={axis:"y",style:S==="bridge-wood"?"wood":"stone"},!0);if(S==="stair")return D.locked?(Ae(D.name),!1):(D.tiles[H]||(D.tiles[H]={x:v,y:k}),D.tiles[H].stair=B,!0);if(S==="blocked")return D.locked?(Ae(D.name),!1):(D.tiles[H]||(D.tiles[H]={x:v,y:k}),D.tiles[H].blocked=!0,!0);if(S==="clear-meta"){if(D.locked)return Ae(D.name),!1;let O=D.tiles[H];return O?(O.blocked=!1,delete O.terrain,delete O.bridge,delete O.stair,!0):!1}if(S.startsWith("prop-"))return D.locked?(Ae(D.name),!1):S==="prop-erase"?Vn(u,v,k,D.id):(D.tiles[H]||(D.tiles[H]={x:v,y:k}),Ys(u,v,k,D.id,S.replace("prop-","")),!0);if(S==="deploy-tile"||S==="deploy-erase"){if(!D.tiles[H]){if(S==="deploy-erase")return!1;D.tiles[H]={x:v,y:k}}u.deployTiles||(u.deployTiles=[]);let O=u.deployTiles.findIndex(q=>q.x===v&&q.y===k&&(!q.layerId||q.layerId===D.id));return S==="deploy-erase"?O<0?!1:(u.deployTiles.splice(O,1),!0):O>=0?!1:(u.deployTiles.push({x:v,y:k,layerId:D.id}),!0)}if(S==="spawn-erase"){let O=u.spawns.length;return u.spawns=u.spawns.filter(q=>!ut(q,v,k,D.id)),z(),u.spawns.length!==O}return S.startsWith("spawn-")?D.locked?(Ae(D.name),!1):(D.tiles[H]||(D.tiles[H]={x:v,y:k}),Ni(S,v,k,D.id),z(),!0):!1}function $e(v,k){let C=qe();if(C.locked){Ae(C.name);return}if(C.tiles[`${v},${k}`])return;let H=u.gridSize,D=[{x:v,y:k}],O=new Set([`${v},${k}`]),q=0;for(;D.length>0;){let Q=D.shift(),ie=`${Q.x},${Q.y}`;C.tiles[ie]||(C.tiles[ie]={x:Q.x,y:Q.y},q++);for(let[Y,se]of[[1,0],[-1,0],[0,1],[0,-1]]){let me=Q.x+Y,ne=Q.y+se;if(me<0||ne<0||me>=H||ne>=H)continue;let Z=`${me},${ne}`;O.has(Z)||C.tiles[Z]||(O.add(Z),D.push({x:me,y:ne}))}}q>0&&ue(`${q} tile(s) preenchidos em "${C.name}".`)}function Ja(v,k,C,H){if(S==="tile-select"){let Y=C!==void 0&&H!==void 0?$t(C,H):null;if(Y)U=Y;else{let se=qe();U=se.tiles[`${v},${k}`]?{layerId:se.id,x:v,y:k}:null}$();return}if(S==="tile-fill"){$e(v,k),He(),K(),le();return}let D=S.startsWith("prop-")||S.startsWith("spawn-")||S.startsWith("deploy-"),O;if(D){if(ee==="active-layer")O=qe().id;else if(C!==void 0&&H!==void 0){let Y=Ya(C,H);O=Y.ref?.layerId??qe().id,Y.ref&&(v=Y.ref.x,k=Y.ref.y)}}let Q=S==="tile-add"||S==="tile-erase"||S==="elev-up"||S==="elev-down"||S.startsWith("terr-")||S.startsWith("bridge-")||S==="blocked"||S==="clear-meta"?Ka(v,k):[{x:v,y:k}],ie=!1;for(let Y of Q)at(Y.x,Y.y,O)&&(ie=!0);if(ie){Ee(u),He(),$(),K();let Y=O?et(O):qe(),se=Y?.tiles[`${v},${k}`],me=se&&Y?Je(Y,se):Ft(v,k);a("cursorCoord").textContent=`(${v}, ${k}) \u2022 ${me<0?"Vazio":`Z${me}`}`,le()}}function ut(v,k,C,H){return v.x!==k||v.y!==C?!1:H?(Oe(u,v.x,v.y,v.layerId)?.layerId??v.layerId)===H:!0}function Ni(v,k,C,H){let D={"spawn-h1":{id:"h1",name:"Cavaleiro Sagrado",lvl:1,team:"hero",role:"Guardi\xE3o \u2022 Luz",emblem:"\u{1F6E1}",emblemBg:"#0369a1",sprite:"knight",x:k,y:C,facing:_,maxHp:145,maxPa:3,maxPm:4,spd:13,jump:Math.max(1,N),flying:!1,layerId:H,skills:["estocada","impacto","investida_solar","bastiao"],passiveId:"baluarte_juno",ultimateId:"egide_aurora"},"spawn-h2":{id:"h2",name:"Arqueiro Real",lvl:1,team:"hero",role:"Atirador \u2022 Vento",emblem:"\u{1F3F9}",emblemBg:"#15803d",sprite:"archer",x:k,y:C,facing:_,maxHp:105,maxPa:3,maxPm:4,spd:16,jump:Math.max(1,N),flying:!1,layerId:H,skills:["flecha_alta","tiro_repulsor","chuva_flechas","salto_acrobatico"],passiveId:"olho_altitude",ultimateId:"tempestade_plumas"},"spawn-h3":{id:"h3",name:"Sacerdotisa",lvl:1,team:"hero",role:"Celeste \u2022 Luz",emblem:"\u271A",emblemBg:"#a16207",sprite:"priestess",x:k,y:C,facing:_,maxHp:100,maxPa:3,maxPm:4,spd:14,jump:Math.max(1,N),flying:!1,layerId:H,skills:["onda_solar","luz_curativa","julgamento_juno","bencao_celeste"],passiveId:"aura_celestial",ultimateId:"halito_sol"},"spawn-h4":{id:"h4",name:"Gatuno",lvl:1,team:"hero",role:"Recruta \u2022 Emboscada",emblem:"\u{1F5E1}",emblemBg:"#0f766e",sprite:"thief",x:k,y:C,facing:_,maxHp:112,maxPa:3,maxPm:5,spd:18,jump:Math.max(2,N),flying:!1,layerId:H,skills:["golpe_sombra","lanca_adaga","passo_fantasma"],passiveId:"instinto_ladino"},"spawn-h5":{id:"h5",name:"Mago",lvl:1,team:"hero",role:"Recruta \u2022 Arcano",emblem:"\u{1F52E}",emblemBg:"#3730a3",sprite:"mage",x:k,y:C,facing:_,maxHp:96,maxPa:3,maxPm:4,spd:13,jump:Math.max(1,N),flying:!1,layerId:H,skills:["seta_ignea","rajada_arcana","escudo_runico"],passiveId:"manto_arcano"}};if(D[v]){u.spawns=u.spawns.filter(ie=>ie.id!==D[v].id&&!ut(ie,k,C,H)),u.spawns.push(D[v]);return}let q={"spawn-harpy-wind":{name:"Harpia Vento",sprite:"harpy-wind",role:"Voador \u2022 Vento",hp:82,bg:"#7e22ce",spd:12,skills:["garras","rajada_vento"],flying:!0,emblem:"\u{1FAB6}"},"spawn-harpy-claw":{name:"Harpia Garra",sprite:"harpy-claw",role:"Voador \u2022 Fera",hp:88,bg:"#9a3412",spd:15,skills:["garras","rajada_vento"],flying:!0,emblem:"\u{1FAB6}"},"spawn-harpy-storm":{name:"Harpia Tempestade",sprite:"harpy-storm",role:"Elite \u2022 Raio",hp:112,bg:"#1d4ed8",spd:16,skills:["raio_borrasca","garras"],flying:!0,emblem:"\u{1FAB6}"},"spawn-harpy-queen":{name:"Harpia Rainha",sprite:"harpy-queen",role:"Mini-Boss \u2022 Voador",hp:138,bg:"#991b1b",spd:10,skills:["rajada_real","garras"],flying:!0,emblem:"\u{1F451}",boss:!0},"spawn-stone-golem":{name:"Golem de Pedra",sprite:"stone-golem",role:"Terrestre \u2022 Tanque",hp:175,bg:"#475569",spd:8,skills:["esmagamento_sismico"],flying:!1,emblem:"\u{1FAA8}",atk:24,def:16,mdef:8,kbResist:1},"spawn-cloud-mage":{name:"Mago das Nuvens",sprite:"cloud-mage",role:"Flutuante \u2022 Raio",hp:96,bg:"#0284c7",spd:14,skills:["relampago_nuvem","rajada_vento"],flying:!0,emblem:"\u26A1",matk:26,def:7,mdef:14},"spawn-shield-warden":{name:"Sentinela Blindado",sprite:"shield-warden",role:"Elite \u2022 Escudo",hp:148,bg:"#991b1b",spd:10,skills:["investida_escudo","garras"],flying:!1,emblem:"\u{1F6E1}",atk:22,def:15,mdef:10,kbResist:1}}[v];if(!q)return;u.spawns=u.spawns.filter(ie=>!ut(ie,k,C,H));let Q=1;for(;u.spawns.some(ie=>ie.id===`e${Q}`);)Q++;u.spawns.push({id:`e${Q}`,name:q.name,lvl:L,team:"enemy",role:q.role,emblem:X||q.boss?"\u{1F451}":q.emblem??"\u{1FAB6}",emblemBg:q.bg,sprite:q.sprite,x:k,y:C,facing:_,maxHp:q.hp,maxPa:2,maxPm:q.sprite==="stone-golem"?2:3,spd:q.spd,jump:q.flying?Math.max(2,N):Math.max(1,N),flying:q.flying??!1,atk:q.atk,matk:q.matk,def:q.def,mdef:q.mdef,kbResist:q.kbResist,isBoss:X||q.boss,layerId:H,skills:[...q.skills]})}function Za(v){let k=Math.max(4,Math.min(24,Math.floor(v)));if(k===u.gridSize)return;Se();let C=D=>D.x>=0&&D.y>=0&&D.x<k&&D.y<k;u.gridSize=k;for(let D of Ue()){let O={};for(let[q,Q]of Object.entries(D.tiles))C(Q)&&(O[q]=Q);D.tiles=O}u.waterTiles=u.waterTiles.filter(C),u.stoneTiles=(u.stoneTiles??[]).filter(C),u.grassTiles=(u.grassTiles??[]).filter(C),u.sandTiles=(u.sandTiles??[]).filter(C),u.stairs=u.stairs.filter(C),u.bridges=u.bridges.filter(C),u.walls=u.walls.filter(C),u.vines=u.vines.filter(C),u.waterfallEdges=u.waterfallEdges.filter(C),u.blockedTiles=(u.blockedTiles??[]).filter(C),u.deployTiles=(u.deployTiles??[]).filter(C),u.spawns=u.spawns.filter(D=>C(D));let H={};for(let[D,O]of Object.entries(u.props)){let q=tn(D);q&&q.x>=0&&q.y>=0&&q.x<k&&q.y<k&&(H[D]=O)}u.props=H,Ee(u),R(),le(),ue(`Malha redimensionada para ${k}\xD7${k}.`)}async function Fi(){Ee(u),u.name=u.name.trim()||"Fase Customizada",u.id=u.id.toLowerCase().trim().replace(/[^a-z0-9_-]+/g,"-").replace(/^-+|-+$/g,"")||`fase-${Date.now().toString(36)}`;let v=await rr(u);if(!v.ok)return ue(v.error??"Erro ao salvar fase.",!0),!1;if(v.savedTo==="disk"){h=!0,x();let k=m.findIndex(C=>C.id===u.id);k>=0?m[k]=De(u):m.push(De(u)),g=`project:${u.id}`,ia(g),Ea(),ue(`\u{1F4BE} Salvo em assets/stages/${v.fileName}!`)}else g=`custom:${u.id}`,ia(g),Ea(),ue('\u{1F4BE} Salvo no navegador (rode "npm run dev" para gravar em assets/stages/).');return le(),s=!1,r?.onStageSaved?.(De(u),v.savedTo==="disk"),!0}function zi(){let v=u.paintedBackdrop;d.clearRect(0,0,Ve,Le);let k=20;for(let Y=0;Y<Le;Y+=k)for(let se=0;se<Ve;se+=k)d.fillStyle=(se/k+Y/k)%2===0?"#182132":"#202b40",d.fillRect(se,Y,k,k);if(ae.showBg&&u.skyBackgroundUrl){let Y=p.stageBgs[u.skyBackgroundUrl]??p.bg;if(Y&&Y.complete&&Y.naturalWidth>0){let se=Math.max(Ve/Y.naturalWidth,Le/Y.naturalHeight)*1.06,me=Y.naturalWidth*se,ne=Y.naturalHeight*se;d.drawImage(Y,(Ve-me)/2+xe.panX*.08,(Le-ne)/2+xe.panY*.06,me,ne)}}let C=Et(v,xe,Ve,Le),H=v.imageUrl?p.stageBgs[v.imageUrl]:null;H&&H.complete&&H.naturalWidth>0&&(d.save(),d.globalAlpha=v.floorOpacity??1,d.drawImage(H,C.x,C.y,C.w,C.h),d.restore());let D=u.gridSize,O=Ue(),q=qe(),Q=new Set;if(re&&S!=="pan"&&S!=="tile-select"&&S!=="tile-fill"&&!S.startsWith("prop-")&&!S.startsWith("spawn-"))for(let Y of Ka(re.x,re.y))Q.add(`${Y.x},${Y.y}`);if(I==="tiles"&&ae.ghostGrid){let Y=q.offsetZ??0;d.save();for(let se=0;se<D;se++)for(let me=0;me<D;me++){let ne=`${me},${se}`;if(q.tiles[ne])continue;let Z=ma(me,se,q.elev,v,C,Y);d.beginPath(),d.moveTo(Z[0].x,Z[0].y),d.lineTo(Z[1].x,Z[1].y),d.lineTo(Z[2].x,Z[2].y),d.lineTo(Z[3].x,Z[3].y),d.closePath(),Q.has(ne)?(d.fillStyle=Is(vt(q),.28),d.fill(),d.strokeStyle=q.locked?"#fca5a5":"#fef08a",d.lineWidth=1.6,d.stroke()):(d.strokeStyle="rgba(220, 232, 248, 0.20)",d.lineWidth=.85,d.stroke())}d.restore()}let ie=new Map;O.forEach((Y,se)=>{if(Wa(Y))for(let me of Object.values(Y.tiles)){let ne=me.x+me.y;ie.has(ne)||ie.set(ne,[]),ie.get(ne).push({layer:Y,tile:me,layerIdx:se,score:Ma(Y,me,se)})}});for(let Y=0;Y<=(D-1)*2;Y++){let se=ie.get(Y);if(se){se.sort((me,ne)=>me.score-ne.score);for(let me of se){let{layer:ne,tile:Z}=me,{x:ke,y:de}=Z,Me=`${ke},${de}`,Ye=Je(ne,Z),Ra=ta(ne,Z),nt=ma(ke,de,Ye,v,C,Ra),xt=yt(ke,de,Ye,v,C,!1,Ra),St=vt(ne),zt=!!ne.locked,ft=I==="tiles"&&ae.dimInactive&&ne.id!==q.id&&!ae.soloFloor?.36:1,Gt=Z.blocked===!0,Us=U?.layerId===ne.id&&U.x===ke&&U.y===de,Nn=Z.terrain,vl=Nn==="water",Ws=!!Z.bridge,xl=!!Z.stair;if(ae.skirts3D&&(Ye>0||Math.abs(Ra)>.01)){let it=Math.min(26,12*xe.zoom),Vt=(It,Rt,Ks)=>{d.beginPath(),d.moveTo(It.x,It.y),d.lineTo(Rt.x,Rt.y),d.lineTo(Rt.x,Rt.y+it),d.lineTo(It.x,It.y+it),d.closePath(),d.fillStyle=Ks,d.fill()};Vt(nt[3],nt[2],`rgba(${Math.round(St[0]*.58)}, ${Math.round(St[1]*.58)}, ${Math.round(St[2]*.58)}, ${.42*ae.gridOpacity*ft})`),Vt(nt[2],nt[1],`rgba(${Math.round(St[0]*.34)}, ${Math.round(St[1]*.34)}, ${Math.round(St[2]*.34)}, ${.5*ae.gridOpacity*ft})`)}if(Jd(d,nt,.14),ae.elevColors){let it=.32*ae.gridOpacity*ft,Vt=St[0],It=St[1],Rt=St[2];I==="terrain"&&(Nn==="stone"&&(Vt=203,It=213,Rt=225,it=.42*ae.gridOpacity),Nn==="grass"&&(Vt=132,It=204,Rt=22,it=.42*ae.gridOpacity),Nn==="sand"&&(Vt=234,It=197,Rt=132,it=.42*ae.gridOpacity)),vl&&!Ws&&(Vt=56,It=189,Rt=248,it=.44*ae.gridOpacity*ft),Ws&&(Vt=217,It=152,Rt=78,it=.44*ae.gridOpacity*ft),Gt&&(Vt=239,It=68,Rt=68,it=.48*ae.gridOpacity*ft),d.fillStyle=`rgba(${Vt}, ${It}, ${Rt}, ${it})`,d.fill(),(u.deployTiles??[]).some(Fn=>Fn.x===ke&&Fn.y===de&&(!Fn.layerId||Fn.layerId===ne.id))&&(d.fillStyle=`rgba(56, 189, 248, ${.42*ae.gridOpacity*ft})`,d.fill(),d.strokeStyle=`rgba(125, 211, 252, ${.95*ft})`,d.lineWidth=2,d.stroke())}ae.wireframe&&(d.save(),zt&&I==="tiles"&&d.setLineDash([4,3]),d.strokeStyle=Us?"#fef08a":Gt?`rgba(254, 150, 150, ${.9*ae.gridOpacity*ft})`:zt&&I==="tiles"?`rgba(248, 250, 252, ${.58*ae.gridOpacity})`:`rgba(255, 250, 224, ${.8*ae.gridOpacity*ft})`,d.lineWidth=Us?2.9:1.15,d.stroke(),d.restore());let Sl=oe?.layerId===ne.id&&oe.x===ke&&oe.y===de;if(Q.has(Me)&&ne.id===q.id)d.fillStyle=zt?"rgba(239, 68, 68, 0.34)":"rgba(255, 250, 200, 0.30)",d.fill(),d.strokeStyle=zt?"#fca5a5":"#ffffff",d.lineWidth=2,d.stroke();else if(Sl||re?.x===ke&&re?.y===de&&I==="tiles"&&ne.id===q.id){let it=I==="entities";d.fillStyle=it?"rgba(52, 211, 153, 0.34)":"rgba(255, 255, 220, 0.24)",d.fill(),d.strokeStyle=it?"#6ee7b7":"#fef08a",d.lineWidth=2.6,d.stroke()}if(ae.gridOpacity>.3&&xt.tw>38){d.font="700 9.5px Inter, sans-serif",d.textAlign="center";let it=zt&&I==="tiles"?`\u{1F512}${Ye}`:Gt?"BLK":xl?`\u2195${Ye}`:Math.abs(Z.offsetZ??0)>5e-4||Z.elev!==void 0?`${Ye}*`:`${Ye}`;d.fillStyle=`rgba(10, 14, 24, ${.76*ft})`,d.fillText(it,xt.sx+.7,xt.sy+3.7),d.fillStyle=Gt?"#fecaca":`rgba(255, 253, 244, ${ft})`,d.fillText(it,xt.sx,xt.sy+3)}}}if(ae.showEntities){if(se)for(let ne of se){let{layer:Z,tile:ke}=ne,de=kt(u.props,u,ke.x,ke.y,Z.id);if(!de||!p.props[de.prop])continue;let Me=Je(Z,ke),Ye=ta(Z,ke),Ra=p.props[de.prop],nt=yt(ke.x,ke.y,Me,v,C,!1,Ye),xt=nt.tw*(de.prop==="pillar"?1:de.prop==="pillar-broken"?.9:.72),St=I==="tiles"&&ae.dimInactive&&Z.id!==q.id&&!ae.soloFloor;d.save(),St&&(d.globalAlpha=.42),d.drawImage(Ra,nt.sx-xt/2,nt.sy-xt*.88+nt.th*.14,xt,xt),d.restore()}let me=[];for(let ne of u.spawns){if(ne.x+ne.y!==Y)continue;let Z=Oe(u,ne.x,ne.y,ne.layerId),ke=Z?.layerId?et(Z.layerId):void 0;if(ke&&!Wa(ke))continue;let de=Z?yt(ne.x,ne.y,Z.elev,v,C,!1,Z.offsetZ):yt(ne.x,ne.y,Math.max(0,Ft(ne.x,ne.y)),v,C,!0);me.push({u:ne,c:de,layer:ke})}me.sort((ne,Z)=>ne.c.sy-Z.c.sy);for(let{u:ne,c:Z,layer:ke}of me){let de=p.sprites[ne.sprite];if(!de)continue;let Me=Z.tw*(ne.isBoss?1.15:ne.flying?1.06:.95),Ye=ke&&I==="tiles"&&ae.dimInactive&&ke.id!==q.id&&!ae.soloFloor;d.save(),Ye&&(d.globalAlpha=.42),d.fillStyle="rgba(16, 22, 36, 0.32)",d.beginPath(),d.ellipse(Z.sx,Z.sy+2,Z.tw*.25,Z.th*.2,0,0,Math.PI*2),d.fill(),d.drawImage(de,Z.sx-Me/2,Z.sy-Me*.88+Z.th*.12-(ne.flying?8*xe.zoom:0),Me,Me),d.restore()}}}if(I==="entities"&&oe&&(S.startsWith("prop-")||S.startsWith("spawn-"))&&S!=="prop-erase"&&S!=="spawn-erase"){let Y=et(oe.layerId),se=Y?.tiles[`${oe.x},${oe.y}`];if(Y&&se){let me=Je(Y,se),ne=ta(Y,se),Z=yt(se.x,se.y,me,v,C,!1,ne);if(d.save(),d.globalAlpha=.62,S.startsWith("prop-")){let ke=S.replace("prop-",""),de=p.props[ke];if(de){let Me=Z.tw*(ke==="pillar"?1:ke==="pillar-broken"?.9:.72);d.drawImage(de,Z.sx-Me/2,Z.sy-Me*.88+Z.th*.14,Me,Me)}}else{let ke={"spawn-h1":"knight","spawn-h2":"archer","spawn-h3":"priestess","spawn-h4":"thief","spawn-h5":"mage","spawn-harpy-wind":"harpy-wind","spawn-harpy-claw":"harpy-claw","spawn-harpy-storm":"harpy-storm","spawn-harpy-queen":"harpy-queen","spawn-stone-golem":"stone-golem","spawn-cloud-mage":"cloud-mage","spawn-shield-warden":"shield-warden"},de=p.sprites[ke[S]];if(de){let Me=Z.tw*1;d.drawImage(de,Z.sx-Me/2,Z.sy-Me*.88+Z.th*.12,Me,Me)}}d.restore()}}if(ae.showHandles){let Y=Te(),se=[[Y.origin,Y.x,"#f87171"],[Y.origin,Y.y,"#60a5fa"],[Y.origin,Y.z,"#4ade80"]];d.save();for(let[ne,Z,ke]of se)d.strokeStyle=ke,d.lineWidth=2.6,d.beginPath(),d.moveTo(ne.x,ne.y),d.lineTo(Z.x,Z.y),d.stroke();let me=[["origin","#facc15","O"],["x","#ef4444","X"],["y","#3b82f6","Y"],["z","#22c55e","Z"]];for(let[ne,Z,ke]of me){let de=Y[ne];d.fillStyle=Z,d.strokeStyle="#0f172a",d.lineWidth=2.5,d.beginPath(),d.arc(de.x,de.y,11.5,0,Math.PI*2),d.fill(),d.stroke(),d.font="800 11px Inter, sans-serif",d.textAlign="center",d.fillStyle="#0f172a",d.fillText(ke,de.x,de.y+4)}d.restore()}i&&!o&&(l=requestAnimationFrame(zi))}function Ca(v){S=v,n(".tool-btn").forEach(C=>{C.classList.toggle("active",C.dataset.tool===v)});let k={"spawn-h1":1,"spawn-h2":2,"spawn-h3":1,"spawn-h4":2,"spawn-h5":1,"spawn-harpy-wind":2,"spawn-harpy-claw":2,"spawn-harpy-storm":2,"spawn-harpy-queen":2,"spawn-stone-golem":1,"spawn-cloud-mage":2,"spawn-shield-warden":1};if(k[v]!==void 0){N=k[v];let C=e.querySelector("#spawnJump");C&&(C.value=String(N))}}function Dn(v){P=v,n("[data-brush-size]").forEach(C=>{C.classList.toggle("active",Number(C.dataset.brushSize)===v)});let k=`${v}\xD7${v}${v>=3&&M==="diamond"?" \u25C6":""}`;a("brushBadge").textContent=k,a("terrainBrushBadge").textContent=k}function hn(v){I=v,n(".tab-btn").forEach(C=>C.classList.toggle("active",C.dataset.tab===v)),n(".tab-panel").forEach(C=>C.classList.toggle("hidden",C.id!==`panel-${v}`)),ae.showHandles=v==="calibrate",a("togHandles").checked=ae.showHandles,a("canvasModeBadge").textContent=Zd[v];let k=Qd[v];k&&Ca(k),v==="calibrate"&&(ya(),W()),v==="tiles"&&He()}n(".tab-btn").forEach(v=>{v.onclick=()=>hn(v.dataset.tab)}),n(".tool-btn").forEach(v=>{v.onclick=()=>Ca(v.dataset.tool)}),n("[data-brush-size]").forEach(v=>{v.onclick=()=>Dn(Number(v.dataset.brushSize))}),n("[data-brush-shape]").forEach(v=>{v.onclick=()=>{M=v.dataset.brushShape,n("[data-brush-shape]").forEach(k=>k.classList.toggle("active",k===v)),Dn(P)}}),a("stagePicker").onchange=async v=>{let k=v.target.value;if(Se(),k==="draft")u=De(nn()??je[0]);else if(k.startsWith("project:")){let C=k.slice(8),H=m.find(D=>D.id===C);H&&(u=De(H))}else if(k.startsWith("builtin:"))u=De(je[Number(k.slice(8))]);else if(k.startsWith("custom:")){let C=k.slice(7),H=na().find(D=>D.id===C);H&&(u=De(H))}g=k,ia(k),U=null,Nt(u),j=u.layers[u.layers.length-1]?.id??u.layers[0].id,await tt(),R(),le(),s=!1,ue(`Carregado: ${u.name}`)},a("newStageBtn").onclick=async()=>{Se(),u=Un(10),Nt(u),g="draft",ia("draft"),U=null,j=u.layers[0].id,await tt(),R(),le(),ue("Nova fase em branco criada!")},a("saveStageBtn").onclick=()=>{Fi()},a("delStageBtn").onclick=async()=>{if(!g.startsWith("project:")&&!g.startsWith("custom:"))return;let v=g.slice(g.indexOf(":")+1);if(!Ce){Ce=!0,ue(`Clique novamente na lixeira para excluir "${u.name}".`),window.setTimeout(()=>{Ce=!1},3e3);return}Ce=!1,await lr(v),m=m.filter(C=>C.id!==v);let k=na().filter(C=>C.id!==v);localStorage.setItem(fn,JSON.stringify(k)),r?.onStageDeleted?.(v),m.length>0?(u=De(m[0]),g=`project:${m[0].id}`):(u=De(je[0]),g="builtin:0"),Nt(u),ia(g),j=u.layers[u.layers.length-1]?.id??u.layers[0].id,await tt(),R(),s=!1,ue("Fase salva removida.")};let Ls=()=>{let v=E.pop();v&&(b.push(JSON.stringify(u)),u=JSON.parse(v),Nt(u),R(),le())},Hs=()=>{let v=b.pop();v&&(E.push(JSON.stringify(u)),u=JSON.parse(v),Nt(u),R(),le())};a("undoBtn").onclick=Ls,a("redoBtn").onclick=Hs,a("exportJsonBtn").onclick=()=>{Ee(u),eo(Rs(u)),ue(`JSON exportado: ${u.id}.json`)},a("copyTsBtn").onclick=async()=>{Ee(u);try{await navigator.clipboard.writeText(Qs(Rs(u))),ue("TypeScript copiado!")}catch{ue("N\xE3o foi poss\xEDvel copiar \u2014 use Exportar.",!0)}},a("importJsonBtn").onclick=()=>{let v=a("importJsonInput");v.value="",v.click()},a("importJsonInput").onchange=async v=>{let k=v.target,C=k.files?.[0];if(k.value="",!C)return;let H=aa(await C.text());if(!H.stage){ue(H.error??"JSON inv\xE1lido.",!0);return}Se(),u=H.stage,Nt(u),j=u.layers[0].id,g="draft",ia("draft"),await tt(),R(),le(),ue(`Fase importada: ${u.name}`)};let $s=v=>{Ee(u);let k=Rs(u),C=Qi(k);if(Ba(k),!C.ok){ue(C.error??"Erro ao salvar rascunho.",!0);return}if(r?.onTestStage){r.onTestStage(k,v);return}window.location.href=v?"./index.html?stage=draft&fury=100":"./index.html?stage=draft"};a("saveAndTestBtn").onclick=()=>$s(!1),a("saveAndTestFuryBtn").onclick=()=>$s(!0);let Ds=e.querySelector("#editorBackBtn");Ds&&(Ds.onclick=()=>{r?.onBack?.()});let qs=e.querySelector("#sendToFlowBtn");qs&&(qs.onclick=async()=>{if(s){if(!await Fi())return}else Ee(u);r?.onOpenCampaignFlow?.(De(u))}),a("clearDeployTilesBtn").onclick=()=>{Se(),u.deployTiles=[],le(),ue("Tiles azuis de respawn limpos.")},a("bgUploadBtn").onclick=()=>a("bgFileInput").click(),a("bgFileInput").onchange=async v=>{let k=v.target.files?.[0];if(!k)return;let{dataUrl:C}=await hl(k,1600,!1);Se(),u.skyBackgroundUrl=C,await tt(),R(),le(),ue("Fundo em tela inteira carregado!")},a("bgPresetBtn").onclick=async()=>{Se();let v=["./assets/bg/sky-clouds-juno.jpg","./assets/bg/sky-breezy-juno.jpg","./assets/bg/sky-sunset-juno.jpg"],k=v.indexOf(u.skyBackgroundUrl??""),C=v[(k+1)%v.length];u.skyBackgroundUrl=C,await tt(),R(),le(),ue(["C\xE9u: Manh\xE3 Solar","C\xE9u: Ventos Nublados","C\xE9u: P\xF4r do Sol"][(k+1)%v.length])},a("bgUrlInp").onchange=async v=>{let k=v.target.value.trim();if(k==="(upload local)")return;Se(),u.skyBackgroundUrl=k,await tt();let C=a("bgThumb");k?(C.src=k,C.style.visibility="visible"):(C.removeAttribute("src"),C.style.visibility="hidden"),le()},a("floorUploadBtn").onclick=()=>a("floorFileInput").click(),a("floorFileInput").onchange=async v=>{let k=v.target.files?.[0];if(!k)return;let{dataUrl:C,aspect:H}=await hl(k,1500,!0);Se(),u.paintedBackdrop.imageUrl=C,u.paintedBackdrop.imageAspect=H,u.paintedBackdrop.fitMode="contain",await tt(),R(),le(),ue("PNG / Imagem do ch\xE3o carregada!")},a("floorPresetBtn").onclick=async()=>{Se();let v=[{url:"./assets/bg/stage1-penhasco-clean.jpg",label:"Fase 1: Penhasco das Harpias"},{url:"./assets/bg/stage2-ponte-clean.jpg",label:"Fase 2: Ponte dos Ventos"},{url:"./assets/bg/stage3-altar-clean.jpg",label:"Fase 3: Altar do C\xE9u Partido"}],k=v.findIndex(H=>H.url===u.paintedBackdrop.imageUrl),C=v[(k+1)%v.length];u.paintedBackdrop.imageUrl=C.url,u.paintedBackdrop.imageAspect=16/9,u.paintedBackdrop.fitMode="cover",await tt(),R(),le(),ue(C.label)},a("floorClearBtn").onclick=()=>{Se(),u.paintedBackdrop.imageUrl="",R(),le(),ue("Imagem do ch\xE3o removida (modo grade pura).")},a("floorUrlInp").onchange=async v=>{let k=v.target.value.trim();if(k==="(upload local)")return;Se(),u.paintedBackdrop.imageUrl=k,await tt();let C=k?p.stageBgs[k]:null;C&&C.naturalWidth>0&&C.naturalHeight>0&&(u.paintedBackdrop.imageAspect=C.naturalWidth/C.naturalHeight);let H=a("floorThumb");k?(H.src=k,H.style.visibility="visible"):(H.removeAttribute("src"),H.style.visibility="hidden"),Pe(),le()},a("floorFit").onchange=v=>{u.paintedBackdrop.fitMode=v.target.value,Pe(),le()};let qn=(v,k,C,H,D)=>{let O=a(v),q=a(k),Q=Number(O.min),ie=Number(O.max);O.oninput=()=>{let Y=Number(O.value);u.paintedBackdrop[C]=Y,Ct(q,Y*H,D),Pe(),le()},q.oninput=()=>{let Y=Number(q.value);if(!Number.isFinite(Y))return;let se=Math.max(Q,Math.min(ie,Y/H));u.paintedBackdrop[C]=se,O.value=String(se),Pe(),le()}};qn("floorScale","floorScaleNum","floorScale",100,1),qn("floorOffX","floorOffXNum","floorOffsetX",1,3),qn("floorOffY","floorOffYNum","floorOffsetY",1,3),qn("floorOpacity","floorOpacityNum","floorOpacity",100,0),a("metaName").oninput=v=>{u.name=v.target.value,le()},a("metaSub").oninput=v=>{u.subtitle=v.target.value,le()},a("metaId").oninput=v=>{u.id=v.target.value.trim()||"custom-stage",le()},a("metaTheme").onchange=v=>{u.theme=v.target.value,le()},a("metaTurnLimit").onchange=v=>{u.turnLimit=Math.max(5,Number(v.target.value)||15),le()},a("metaMaxDeploy").onchange=v=>{u.maxDeploy=Math.max(1,Math.min(6,Number(v.target.value)||3)),le()},a("axisSpanSel").onchange=v=>{ae.axisSpan=Number(v.target.value)||4},a("calStepSel").onchange=v=>{A=Number(v.target.value)||.001},a("snapIsoBtn").onclick=()=>{Se();let v=u.paintedBackdrop,k=Math.max(.015,Math.abs(v.vxU));v.vxU=k,v.vxV=k*.5,v.vyU=-k,v.vyV=k*.5,ya(),le(),ue("Eixos alinhados em propor\xE7\xE3o isom\xE9trica 2:1 exata!")},a("copyCalBtn").onclick=async()=>{let v=u.paintedBackdrop,k=JSON.stringify({originU:v.originU,originV:v.originV,vxU:v.vxU,vxV:v.vxV,vyU:v.vyU,vyV:v.vyV,dzV:v.dzV,imageAspect:v.imageAspect,floorScale:v.floorScale,floorOffsetX:v.floorOffsetX,floorOffsetY:v.floorOffsetY},null,2);pe=k;try{await navigator.clipboard.writeText(k)}catch{}ue("Calibra\xE7\xE3o copiada!")},a("pasteCalBtn").onclick=async()=>{let v=pe;try{v=await navigator.clipboard.readText()||v}catch{}if(!v){ue("Nenhuma calibra\xE7\xE3o copiada.",!0);return}try{let k=JSON.parse(v);Se();for(let C of Ps)typeof k[C.key]=="number"&&(u.paintedBackdrop[C.key]=k[C.key]);R(),le(),ue("Calibra\xE7\xE3o colada!")}catch{ue("Formato inv\xE1lido.",!0)}},a("resetCalBtn").onclick=()=>{Se(),Object.assign(u.paintedBackdrop,{originU:.5,originV:.25,vxU:.04,vxV:.028,vyU:-.04,vyV:.028,dzV:-.075}),R(),le()},a("resetAllElevOffBtn").onclick=()=>{Se();for(let v of Ue())v.offsetZ=0;W(),He(),le()};let Qa=v=>{if(!U||!Number.isFinite(v))return;let k=et(U.layerId),C=k?.tiles[`${U.x},${U.y}`];if(!(!k||!C)){if(k.locked){Ae(k.name);return}Math.abs(v)<4e-4?delete C.offsetZ:C.offsetZ=v,Ee(u),$(),le()}};a("calSelTileOff").oninput=v=>Qa(Number(v.target.value)),a("calSelTileOffNum").oninput=v=>Qa(Number(v.target.value)),a("inspOffRange").oninput=v=>Qa(Number(v.target.value)),a("inspOffNum").oninput=v=>Qa(Number(v.target.value)),a("calSelTileReset").onclick=()=>Qa(0),a("inspResetOff").onclick=()=>Qa(0),a("clearAllTileOffBtn").onclick=()=>{Se();for(let v of Ue())for(let k of Object.values(v.tiles))delete k.offsetZ;Ee(u),$(),le(),ue("Offsets individuais zerados.")},a("inspActivateLayerBtn").onclick=()=>{U&&(j=U.layerId,He(),$())},a("inspElevUp").onclick=()=>{if(!U)return;let v=et(U.layerId),k=v?.tiles[`${U.x},${U.y}`];if(!(!v||!k)){if(v.locked){Ae(v.name);return}Se(),k.elev=Math.min(Di,Je(v,k)+1),Ee(u),He(),$(),K(),le()}},a("inspElevDown").onclick=()=>{if(!U)return;let v=et(U.layerId),k=v?.tiles[`${U.x},${U.y}`];if(!(!v||!k)){if(v.locked){Ae(v.name);return}Se(),k.elev=Math.max(0,Je(v,k)-1),Ee(u),He(),$(),K(),le()}},a("inspAbyss").onclick=()=>{if(!U)return;let v=et(U.layerId);if(v){if(v.locked){Ae(v.name);return}Se(),delete v.tiles[`${U.x},${U.y}`],Vn(u,U.x,U.y,v.id),U=null,Ee(u),He(),$(),K(),le()}},a("inspBlocked").onchange=v=>{if(!U)return;let k=et(U.layerId),C=k?.tiles[`${U.x},${U.y}`];if(!k||!C)return;if(k.locked){Ae(k.name);return}let H=v.target.checked;Se(),C.blocked=H,Ee(u),K(),le()},a("applyGridSizeBtn").onclick=()=>Za(Number(a("gridSizeInput").value)||10),n("[data-grid-preset]").forEach(v=>{v.onclick=()=>Za(Number(v.dataset.gridPreset))}),a("makeIslandBtn").onclick=()=>{let v=qe();if(v.locked){Ae(v.name);return}Se(),v.tiles={};let k=u.gridSize;for(let C=0;C<k;C++)for(let H=0;H<k;H++)H===0||C===0||H===k-1||C===k-1||(v.tiles[`${H},${C}`]={x:H,y:C});Ee(u),R(),le(),ue(`Ilha base gerada em "${v.name}"!`)},a("clearAllTilesBtn").onclick=()=>{Se();for(let v of Ue())if(!v.locked){v.tiles={};for(let k of Object.keys(u.props))tn(k)?.layerId===v.id&&delete u.props[k]}U=null,Ee(u),R(),le(),ue("Tiles das layers destravadas limpos.")},a("addFloorBtn").onclick=()=>{let v=Ue();if(v.length>Di){ue(`Limite m\xE1ximo de ${Di+1} andares.`,!0);return}Se();let k=v.length,C=Zs(k,v,`Andar ${k}`);v.push(C),gn(u),j=C.id,He(),W(),K(),le(),ue(`Nova layer "${C.name}" criada no Andar Z${C.elev}!`)},a("showAllFloorsBtn").onclick=()=>{for(let v of Ue())v.visible=!0;ae.soloFloor=!1,a("togSoloFloor").checked=!1,He()},a("unlockAllFloorsBtn").onclick=()=>{for(let v of Ue())v.locked=!1;He()},a("togSoloFloor").onchange=v=>{ae.soloFloor=v.target.checked,He()},a("togDimInactive").onchange=v=>{ae.dimInactive=v.target.checked},a("togGhostGrid").onchange=v=>{ae.ghostGrid=v.target.checked},a("activeLayerElevNum").onchange=v=>{let k=Ue(),C=qe(),H=Math.max(0,Math.min(k.length-1,Math.floor(Number(v.target.value)||0))),D=k.indexOf(C);if(D===H||D<0)return;Se();let[O]=k.splice(D,1);k.splice(H,0,O),gn(u),j=O.id,He(),W(),z(),K(),le(),ue(`"${O.name}" movida para o Andar Z${O.elev}!`)},a("activeLayerZNum").oninput=v=>{let k=Number(v.target.value);Number.isFinite(k)&&(qe().offsetZ=k,Ee(u),W(),le())},a("fillActiveFloorBtn").onclick=()=>{let v=qe();if(v.locked){Ae(v.name);return}Se();for(let k=0;k<u.gridSize;k++)for(let C=0;C<u.gridSize;C++)v.tiles[`${C},${k}`]={x:C,y:k};Ee(u),R(),le(),ue(`Malha preenchida em "${v.name}".`)},a("clearActiveFloorBtn").onclick=()=>{let v=qe();if(v.locked){Ae(v.name);return}Se();let k=Object.keys(v.tiles).length;v.tiles={};for(let C of Object.keys(u.props))tn(C)?.layerId===v.id&&delete u.props[C];U?.layerId===v.id&&(U=null),Ee(u),R(),le(),ue(`${k} tile(s) removidos de "${v.name}".`)},a("stairDir").onchange=v=>{B=v.target.value},a("spawnFacing").onchange=v=>{_=v.target.value},a("spawnLvl").onchange=v=>{L=Math.max(1,Number(v.target.value)||1)},a("spawnJump").onchange=v=>{N=Math.max(1,Math.min(6,Number(v.target.value)||1))},a("spawnBoss").onchange=v=>{X=v.target.checked},a("entPlacementMode").onchange=v=>{ee=v.target.value,He()};let va="all",Gi="",_s=v=>v.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");function _n(){let v=_s(Gi.trim()),k=0;n("#entToolGrid .tool-btn").forEach(C=>{if(C.dataset.spawnKeep==="1"){C.classList.remove("hidden");return}let H=va==="all"||va==="hero"&&C.dataset.spawnTeam==="hero"||va==="enemy"&&C.dataset.spawnTeam==="enemy"||va==="ground"&&C.dataset.spawnMove==="ground"||va==="flying"&&C.dataset.spawnMove==="flying"||va==="boss"&&(C.dataset.spawnBoss==="boss"||C.dataset.spawnBoss==="elite"),D=_s(`${C.textContent??""} ${C.dataset.spawnKeywords??""}`),O=H&&(!v||D.includes(v));C.classList.toggle("hidden",!O),O&&k++}),a("entFilterEmpty").classList.toggle("hidden",k>0)}let Vi=a("entSearchInp");Vi.oninput=()=>{Gi=Vi.value,_n()},a("entSearchClear").onclick=()=>{Gi="",Vi.value="",va="all",n("[data-ent-filter]").forEach(v=>{v.classList.toggle("active",v.dataset.entFilter==="all")}),_n()},n("[data-ent-filter]").forEach(v=>{v.onclick=()=>{va=v.dataset.entFilter||"all",n("[data-ent-filter]").forEach(k=>{k.classList.toggle("active",k===v)}),_n()}}),_n(),a("togWire").onchange=v=>{ae.wireframe=v.target.checked},a("togColors").onchange=v=>{ae.elevColors=v.target.checked},a("togSkirts").onchange=v=>{ae.skirts3D=v.target.checked},a("togBg").onchange=v=>{ae.showBg=v.target.checked},a("togEnt").onchange=v=>{ae.showEntities=v.target.checked},a("togHandles").onchange=v=>{ae.showHandles=v.target.checked},a("gridOpacity").oninput=v=>{ae.gridOpacity=Number(v.target.value)},a("resetCamBtn").onclick=()=>{xe.zoom=1,xe.panX=0,xe.panY=0,Pe()};let Ia=null,Ui=!1,Wi=!1,On="",Ki=0,Xi=0,Yi=!1,Os=v=>{let k=c.getBoundingClientRect();return{x:v.clientX-k.left,y:v.clientY-k.top}};c.addEventListener("contextmenu",v=>v.preventDefault()),c.addEventListener("pointerdown",v=>{let k=Os(v);if(Ki=k.x,Xi=k.y,v.button===1||v.button===2||Yi||S==="pan"){Ui=!0;return}if(ae.showHandles){let H=Te();for(let D of["origin","x","y","z"])if(Math.hypot(k.x-H[D].x,k.y-H[D].y)<=15){Se(),Ia=D;return}}let C=Ya(k.x,k.y);if(!C.coord){S==="tile-select"&&(U=null,$());return}S!=="tile-select"&&Se(),Wi=S!=="tile-fill"&&S!=="tile-select",On=ve(C.coord.x,C.coord.y,C.ref?.layerId??qe().id),Ja(C.coord.x,C.coord.y,k.x,k.y)}),c.addEventListener("pointermove",v=>{let k=Os(v),C=u.paintedBackdrop,H=Et(C,xe,Ve,Le);if(Ui){xe.panX+=k.x-Ki,xe.panY+=k.y-Xi,Ki=k.x,Xi=k.y;return}if(Ia){let O=(k.x-H.x)/H.w,q=(k.y-H.y)/H.h,Q=ae.axisSpan;Ia==="origin"?(C.originU=O,C.originV=q):Ia==="x"?(C.vxU=(O-C.originU)/Q,C.vxV=(q-C.originV)/Q):Ia==="y"?(C.vyU=(O-C.originU)/Q,C.vyV=(q-C.originV)/Q):Ia==="z"&&(C.dzV=Math.min(-.005,q-C.originV)),ya(),le();return}let D=Ya(k.x,k.y);if(re=D.coord,oe=D.ref,oe){let O=et(oe.layerId),q=O?.tiles[`${oe.x},${oe.y}`],Q=O&&q?Je(O,q):Ft(oe.x,oe.y);a("cursorCoord").textContent=`(${oe.x}, ${oe.y}) \u2022 Z${Q} \u2022 ${O?.name??""}`}else if(re){let O=Ft(re.x,re.y);a("cursorCoord").textContent=`(${re.x}, ${re.y}) \u2022 ${O<0?"Vazio":`Z${O}`}`}else a("cursorCoord").textContent="\u2014";if(Wi&&re&&!S.startsWith("spawn-")&&S!=="elev-up"&&S!=="elev-down"){let O=ve(re.x,re.y,oe?.layerId??qe().id);O!==On&&(On=O,Ja(re.x,re.y,k.x,k.y))}});let Ns=()=>{Ui=!1,Ia=null,Wi=!1,On=""};window.addEventListener("pointerup",Ns),c.addEventListener("wheel",v=>{v.preventDefault(),xe.zoom=Math.max(.45,Math.min(2.8,xe.zoom-v.deltaY*.001)),Pe()},{passive:!1});let Fs=v=>{if(!i||o)return;let k=v.key.toLowerCase();if((v.ctrlKey||v.metaKey)&&k==="s"){v.preventDefault(),Fi();return}let C=v.target?.tagName;if(!(C==="INPUT"||C==="SELECT"||C==="TEXTAREA")){if(v.code==="Space"){Yi=!0;return}if((v.ctrlKey||v.metaKey)&&k==="z")v.preventDefault(),Ls();else if((v.ctrlKey||v.metaKey)&&k==="y")v.preventDefault(),Hs();else if(k==="b")I!=="tiles"&&hn("tiles"),Ca("tile-add");else if(k==="e")I!=="tiles"&&hn("tiles"),Ca("tile-erase");else if(k==="g")I!=="tiles"&&hn("tiles"),Ca("tile-fill");else if(k==="s")Ca("tile-select");else if(k==="v")Ca("pan");else if(v.key==="["){let H=[1,2,3,5];Dn(H[Math.max(0,H.indexOf(P)-1)])}else if(v.key==="]"){let H=[1,2,3,5];Dn(H[Math.min(H.length-1,H.indexOf(P)+1)])}}},zs=v=>{v.code==="Space"&&(Yi=!1)},Gs=()=>{i&&!o&&(ba(),Pe())};window.addEventListener("keydown",Fs),window.addEventListener("keyup",zs),window.addEventListener("resize",Gs);async function Vs(v){let k=await wn();m=k.stages,h=k.diskAvailable,x();let C=m.find(O=>O.id===v),H=na().find(O=>O.id===v),D=je.findIndex(O=>O.id===v);if(C)u=De(C),g=`project:${C.id}`;else if(D>=0)u=De(je[D]),g=`builtin:${D}`;else if(H)u=De(H),g=`custom:${H.id}`;else return;ia(g),U=null,Nt(u),j=u.layers[u.layers.length-1]?.id??u.layers[0].id,await tt(),R(),s=!1,ba()}async function yl(){u=Un(10),Nt(u),g="draft",ia("draft"),U=null,j=u.layers[0].id,await tt(),R(),le(),ba(),ue("Nova fase em branco criada!")}return r?.startBlank?(u=Un(10),Nt(u),g="draft",j=u.layers[0].id):r?.initialStageId&&await Vs(r.initialStageId),$n(),await tt(),ba(),R(),hn("images"),s=!!r?.startBlank,l=requestAnimationFrame(zi),{loadStageById:Vs,createBlankStageNow:yl,setVisible(v){i=v,v&&!o?(ba(),cancelAnimationFrame(l),l=requestAnimationFrame(zi)):cancelAnimationFrame(l)},resizeCanvas(){ba(),Pe()},dispose(){o=!0,cancelAnimationFrame(l),window.removeEventListener("pointerup",Ns),window.removeEventListener("keydown",Fs),window.removeEventListener("keyup",zs),window.removeEventListener("resize",Gs)}}}typeof document<"u"&&!document.getElementById("gameCanvas")&&window.addEventListener("DOMContentLoaded",()=>{document.body.id=document.body.id||"junoStandaloneEditorRoot",As({root:document.body,hostId:document.body.id})});var fl="juno-stage-editor-overlay-css",Hn="stageEditorOverlay",_i=class{constructor(e){T(this,"cb");T(this,"overlay");T(this,"controller",null);T(this,"mountingPromise",null);T(this,"visible",!1);this.cb=e,this.ensureStyles(),this.overlay=this.buildOverlay(),document.body.appendChild(this.overlay)}ensureStyles(){if(document.getElementById(fl))return;let e=document.createElement("style");e.id=fl,e.textContent=`
      #${Hn} {
        position: fixed;
        inset: 0;
        z-index: 66;
        overflow: hidden;
        background: #0b0f1b;
        pointer-events: auto;
      }
      #${Hn}.hidden {
        display: none !important;
      }
    `,document.head.appendChild(e)}buildOverlay(){let e=document.getElementById(Hn);e&&e.remove();let t=document.createElement("div");return t.id=Hn,t.className="hidden",t}async show(e){if(this.visible=!0,this.overlay.classList.remove("hidden"),!this.controller){this.mountingPromise||(this.mountingPromise=As({root:this.overlay,hostId:Hn,initialStageId:e?.stageId,startBlank:e?.startBlank,onBack:()=>this.cb.onBack(),onStageSaved:(t,a)=>this.cb.onStageSaved(t,a),onStageDeleted:t=>this.cb.onStageDeleted(t),onOpenCampaignFlow:t=>this.cb.onOpenCampaignFlow(t),onTestStage:(t,a)=>this.cb.onTestStage(t,a)})),this.controller=await this.mountingPromise,this.mountingPromise=null,this.controller.setVisible(this.visible);return}this.controller.setVisible(!0),e?.startBlank?await this.controller.createBlankStageNow():e?.stageId?await this.controller.loadStageById(e.stageId):this.controller.resizeCanvas()}hide(){this.visible=!1,this.overlay.classList.add("hidden"),this.controller?.setVisible(!1)}isVisible(){return this.visible}};var gl="juno-cinematic-css";function bl(r){return`./assets/portraits/${r}.png`}function ec(r,e="#fde047"){let t=r.trim();return/^#[0-9a-fA-F]{3,8}$/.test(t)||/^(rgba?|hsla?)\(\s*[\d.,\s/%+-]+\)$/.test(t)?t:e}var tc=`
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
`,ac=[{icon:"\u26F0",title:"Eleva\xE7\xE3o",desc:"Atacar do alto concede +15% de dano por n\xEDvel (at\xE9 +30%). De baixo, o dano cai 10%."},{icon:"\u2694",title:"Costas e Flanco",desc:"Golpear pelas costas d\xE1 +30% de dano e mais F\xFAria; pelo flanco, +15% b\xF4nus."},{icon:"\u{1F4A5}",title:"Barril Explosivo",desc:"Detona em cruz causando 28 de dano, Queimadura (2 turnos), empurr\xE3o e rea\xE7\xE3o em cadeia."},{icon:"\u{1F300}",title:"Ring-Out no Abismo",desc:"Empurrar qualquer inimigo para fora da borda causa abate imediato \u2014 inclusive Bosses!"},{icon:"\u{1F525}",title:"F\xFAria & Arte Suprema",desc:"Combates e jogadas t\xE1ticas enchem a F\xFAria. Em 100%, libere a Suprema sem gastar PA."},{icon:"\u2726",title:"Luz vs Voadores",desc:"Habilidades de Luz causam dano b\xF4nus contra Harpias e quebram a resist\xEAncia a\xE9rea."}],nc=[{key:"A",label:"A\xE7\xF5es"},{key:"1\u20134",label:"Skills"},{key:"U",label:"Suprema (100%)"},{key:"Z",label:"Desfazer"},{key:"Q / E",label:"Girar c\xE2mera"},{key:"R",label:"Centralizar"},{key:"Espa\xE7o",label:"Passar turno / Avan\xE7ar"},{key:"H / ?",label:"Guia T\xE1tico"},{key:"Esc",label:"Voltar / Fechar"}],Oi=class{constructor(){T(this,"chapterEl",null);T(this,"chapterTimer",null);T(this,"turnEl",null);T(this,"turnTimer",null);T(this,"bossEl",null);T(this,"bossTimer",null);T(this,"cutinEl",null);T(this,"cutinTimer",null);T(this,"cutinResolve",null);T(this,"dialogueEl",null);T(this,"typeTimer",null);T(this,"dialogueLines",[]);T(this,"dialogueIdx",0);T(this,"dialogueChars",0);T(this,"dialogueDoneCb",null);T(this,"dialogueBlipCb");T(this,"dialogueTextEl",null);T(this,"dialogueNextEl",null);T(this,"dialogueFullText","");T(this,"helpEl",null);T(this,"keyListenerAttached",!1);T(this,"onKeyDown",e=>{if(this.helpEl){e.key==="Escape"&&(e.preventDefault(),e.stopPropagation(),this.toggleHelpModal(!1));return}this.dialogueEl&&(e.key===" "||e.key==="Enter"?(e.preventDefault(),e.stopPropagation(),this.advanceDialogue()):e.key==="Escape"&&(e.preventDefault(),e.stopPropagation(),this.finishDialogue()))});this.ensureStyles()}ensureStyles(){if(document.getElementById(gl))return;let e=document.createElement("style");e.id=gl,e.textContent=tc,document.head.appendChild(e)}syncKeyListener(){let e=!!(this.dialogueEl||this.helpEl);e&&!this.keyListenerAttached?(window.addEventListener("keydown",this.onKeyDown,!0),this.keyListenerAttached=!0):!e&&this.keyListenerAttached&&(window.removeEventListener("keydown",this.onKeyDown,!0),this.keyListenerAttached=!1)}showChapterBanner(e,t,a){this.ensureStyles(),this.clearChapterBanner();let n=document.createElement("div");n.className="jc-chapter-wrap",n.setAttribute("role","status");let i=document.createElement("div");i.className="jc-chapter-band";let o=document.createElement("div");o.className="jc-chapter-sheen",i.appendChild(o);let s=document.createElement("div");s.className="jc-chapter-eyebrow",s.textContent=e,i.appendChild(s);let l=document.createElement("h2");l.className="jc-chapter-title",l.textContent=t,i.appendChild(l);let c=document.createElement("div");c.className="jc-chapter-ornament",c.append(document.createElement("span"),document.createElement("i"),document.createElement("span")),i.appendChild(c);let d=document.createElement("div");d.className="jc-chapter-obj",d.textContent=a,i.appendChild(d),n.appendChild(i),n.addEventListener("click",()=>this.clearChapterBanner()),document.body.appendChild(n),this.chapterEl=n,this.chapterTimer=window.setTimeout(()=>this.clearChapterBanner(),2600)}showTurnBanner(e,t){this.ensureStyles(),this.clearTurnBanner();let a=document.createElement("div");a.className="jc-turn-wrap",a.setAttribute("aria-live","polite");let n=document.createElement("div");n.className=t?"jc-turn-ribbon enemy":"jc-turn-ribbon";let i=document.createElement("span");i.className="jc-turn-gem";let o=document.createElement("span");o.textContent=e;let s=document.createElement("span");s.className="jc-turn-gem",n.append(i,o,s),a.appendChild(n),document.body.appendChild(a),this.turnEl=a,this.turnTimer=window.setTimeout(()=>this.clearTurnBanner(),1e3)}showDialogue(e,t,a){if(this.ensureStyles(),this.clearDialogueOnly(),e.length===0){t();return}this.dialogueLines=e,this.dialogueIdx=0,this.dialogueDoneCb=t,this.dialogueBlipCb=a;let n=document.createElement("div");n.className="jc-dialogue-scrim",document.body.appendChild(n),this.dialogueEl=n,this.syncKeyListener(),this.renderDialogueLine()}renderDialogueLine(){if(!this.dialogueEl)return;this.clearTypeTimer();let e=this.dialogueLines[this.dialogueIdx];if(!e){this.finishDialogue();return}this.dialogueEl.textContent="";let t=document.createElement("div");t.className=`jc-dialogue-box ${e.side==="right"?"side-right":"side-left"}`,t.setAttribute("role","dialog"),t.setAttribute("aria-label",e.speaker);let a=document.createElement("button");a.type="button",a.className="jc-dialogue-skip",a.textContent="Pular",a.addEventListener("click",g=>{g.stopPropagation(),this.finishDialogue()}),t.appendChild(a);let n=document.createElement("div");n.className="jc-dialogue-portrait";let i=document.createElement("img");i.src=bl(e.sprite),i.alt=e.speaker,i.draggable=!1,n.appendChild(i),t.appendChild(n);let o=document.createElement("div");o.className="jc-dialogue-body";let s=document.createElement("div");s.className="jc-dialogue-head";let l=document.createElement("span");l.className="jc-dialogue-speaker",l.textContent=e.speaker;let c=document.createElement("span");c.className="jc-dialogue-role",c.textContent=e.role,s.append(l,c);let d=document.createElement("p");d.className="jc-dialogue-text",d.textContent="";let p=document.createElement("div");p.className="jc-dialogue-foot";let m=document.createElement("span");m.className="jc-dialogue-next";let h=document.createElement("span");h.textContent=this.dialogueIdx<this.dialogueLines.length-1?"Avan\xE7ar":"Iniciar";let f=document.createElement("span");f.className="jc-dialogue-next-gem",m.append(h,f),p.appendChild(m),o.append(s,d,p),t.appendChild(o),t.addEventListener("click",()=>this.advanceDialogue()),this.dialogueEl.appendChild(t),this.dialogueTextEl=d,this.dialogueNextEl=m,this.dialogueFullText=e.text,this.dialogueChars=0,this.typeTimer=window.setInterval(()=>{if(!this.dialogueTextEl){this.clearTypeTimer();return}this.dialogueChars++;let g=this.dialogueFullText[this.dialogueChars-1];this.dialogueTextEl.textContent=this.dialogueFullText.slice(0,this.dialogueChars),g&&g.trim().length>0&&this.dialogueChars%3===1&&this.dialogueBlipCb?.(),this.dialogueChars>=this.dialogueFullText.length&&this.completeCurrentLine()},26)}completeCurrentLine(){this.clearTypeTimer(),this.dialogueChars=this.dialogueFullText.length,this.dialogueTextEl&&(this.dialogueTextEl.textContent=this.dialogueFullText),this.dialogueNextEl?.classList.add("ready")}advanceDialogue(){if(this.dialogueEl){if(this.dialogueChars<this.dialogueFullText.length){this.completeCurrentLine();return}this.dialogueIdx++,this.dialogueIdx>=this.dialogueLines.length?this.finishDialogue():this.renderDialogueLine()}}finishDialogue(){let e=this.dialogueDoneCb;this.clearDialogueOnly(),e?.()}playUltimateCutIn(e,t,a,n,i){this.ensureStyles(),this.clearCutIn();let o=ec(i),s=document.createElement("div");s.className="jc-cutin-root",s.style.setProperty("--jc-accent",o),s.setAttribute("aria-live","assertive");let l=document.createElement("div");l.className="jc-cutin-backdrop",s.appendChild(l);let c=document.createElement("div");c.className="jc-cutin-flash",s.appendChild(c);let d=document.createElement("div");d.className="jc-cutin-band";let p=document.createElement("div");p.className="jc-cutin-tint";let m=document.createElement("div");m.className="jc-cutin-speedlines";let h=document.createElement("div");h.className="jc-cutin-burst";let f=document.createElement("div");f.className="jc-cutin-sweep";let g=document.createElement("div");g.className="jc-cutin-content";let u=document.createElement("div");u.className="jc-cutin-portrait-shell";let x=document.createElement("div");x.className="jc-cutin-portrait-inner";let y=document.createElement("img");y.src=bl(e),y.alt=t,y.draggable=!1,x.appendChild(y),u.appendChild(x);let w=document.createElement("div");w.className="jc-cutin-text";let E=document.createElement("div");E.className="jc-cutin-eyebrow",E.textContent=`Arte Suprema \u2022 ${t}`;let b=document.createElement("h2");b.className="jc-cutin-skill",b.textContent=a;let I=document.createElement("p");return I.className="jc-cutin-quote",I.textContent=`\u201C${n}\u201D`,w.append(E,b,I),g.append(u,w),d.append(p,m,h,g,f),s.appendChild(d),document.body.appendChild(s),this.cutinEl=s,new Promise(S=>{this.cutinResolve=S,this.cutinTimer=window.setTimeout(()=>{this.clearCutIn()},1250)})}showBossKillBanner(e,t){this.ensureStyles(),this.clearBossKillBanner();let a=document.createElement("div");a.className="jc-boss-wrap",a.setAttribute("aria-live","assertive");let n=document.createElement("div");n.className=t?"jc-boss-banner ringout":"jc-boss-banner";let i=document.createElement("div");i.className="jc-boss-kicker",i.textContent=t?"\u2726 Golpe de Mestre \u2726":"\u2726 Vit\xF3ria Decisiva \u2726";let o=document.createElement("h2");o.className="jc-boss-title",o.textContent=t?"QUEDA REAL NO ABISMO!":"BOSS ABATIDO!";let s=document.createElement("div");s.className="jc-boss-name",s.textContent=e,n.append(i,o,s),a.appendChild(n),document.body.appendChild(a),this.bossEl=a,this.bossTimer=window.setTimeout(()=>this.clearBossKillBanner(),1700)}toggleHelpModal(e){if(this.ensureStyles(),!(e??!this.helpEl)){this.clearHelpModal();return}if(this.helpEl)return;let a=document.createElement("div");a.className="jc-help-backdrop",a.setAttribute("role","dialog"),a.setAttribute("aria-modal","true"),a.setAttribute("aria-label","Guia T\xE1tico"),a.addEventListener("click",f=>{f.target===a&&this.toggleHelpModal(!1)});let n=document.createElement("div");n.className="jc-help-card";let i=document.createElement("div");i.className="jc-help-head";let o=document.createElement("h3");o.className="jc-help-title",o.textContent="Guia T\xE1tico \u2014 Cr\xF4nicas de Juno";let s=document.createElement("button");s.type="button",s.className="jc-help-close",s.setAttribute("aria-label","Fechar guia"),s.textContent="\xD7",s.addEventListener("click",()=>this.toggleHelpModal(!1)),i.append(o,s);let l=document.createElement("div");l.className="jc-help-grid";for(let f of ac){let g=document.createElement("div");g.className="jc-help-item";let u=document.createElement("div");u.className="jc-help-item-head";let x=document.createElement("span");x.textContent=f.icon;let y=document.createElement("span");y.textContent=f.title,u.append(x,y);let w=document.createElement("p");w.textContent=f.desc,g.append(u,w),l.appendChild(g)}let c=document.createElement("div");c.className="jc-help-keys-wrap";let d=document.createElement("div");d.className="jc-help-keys-title",d.textContent="Atalhos de Batalha";let p=document.createElement("div");p.className="jc-help-keys";for(let f of nc){let g=document.createElement("span");g.className="jc-help-key";let u=document.createElement("kbd");u.textContent=f.key;let x=document.createElement("span");x.textContent=f.label,g.append(u,x),p.appendChild(g)}c.append(d,p);let m=document.createElement("div");m.className="jc-help-foot";let h=document.createElement("button");h.type="button",h.className="jc-help-ok",h.textContent="Entendi",h.addEventListener("click",()=>this.toggleHelpModal(!1)),m.appendChild(h),n.append(i,l,c,m),a.appendChild(n),document.body.appendChild(a),this.helpEl=a,this.syncKeyListener()}isBlocking(){return!!(this.dialogueEl||this.helpEl)}dismissAll(){this.clearChapterBanner(),this.clearTurnBanner(),this.clearBossKillBanner(),this.clearCutIn(),this.clearDialogueOnly(),this.clearHelpModal()}clearTypeTimer(){this.typeTimer!==null&&(window.clearInterval(this.typeTimer),this.typeTimer=null)}clearChapterBanner(){this.chapterTimer!==null&&(window.clearTimeout(this.chapterTimer),this.chapterTimer=null),this.chapterEl?.remove(),this.chapterEl=null}clearTurnBanner(){this.turnTimer!==null&&(window.clearTimeout(this.turnTimer),this.turnTimer=null),this.turnEl?.remove(),this.turnEl=null}clearBossKillBanner(){this.bossTimer!==null&&(window.clearTimeout(this.bossTimer),this.bossTimer=null),this.bossEl?.remove(),this.bossEl=null}clearCutIn(){if(this.cutinTimer!==null&&(window.clearTimeout(this.cutinTimer),this.cutinTimer=null),this.cutinEl?.remove(),this.cutinEl=null,this.cutinResolve){let e=this.cutinResolve;this.cutinResolve=null,e()}}clearDialogueOnly(){this.clearTypeTimer(),this.dialogueEl?.remove(),this.dialogueEl=null,this.dialogueLines=[],this.dialogueIdx=0,this.dialogueChars=0,this.dialogueDoneCb=null,this.dialogueBlipCb=void 0,this.dialogueTextEl=null,this.dialogueNextEl=null,this.dialogueFullText="",this.syncKeyListener()}clearHelpModal(){this.helpEl?.remove(),this.helpEl=null,this.syncKeyListener()}};function js(r,e){return r.x!==e.x||r.y!==e.y?!1:r.layerId&&e.layerId?r.layerId===e.layerId:!0}async function ic(){let r=document.getElementById("gameCanvas"),e=new li,t=new ci,a=new Oi,n=await wn(),i=new Set(je.map(R=>R.id)),o=je.map(R=>R),s=new Set;for(let R of n.stages){R.layers?.length&&Ee(R),s.add(R.id);let $=o.findIndex(z=>z.id===R.id);$>=0?o[$]=R:o.push(R)}for(let R of na())s.has(R.id)||i.has(R.id)||o.some($=>$.id===R.id)||(R.layers?.length&&Ee(R),o.push(R));let l=o,c=null,p=(await gr(l)).graph,m=new URLSearchParams(window.location.search),h=m.get("stage")==="draft",f=Number(m.get("fury")),g=Number.isFinite(f)&&m.get("fury")!==null?f:null;if(h){let R=nn();R&&(R.layers?.length&&Ee(R),c=R.id,l=[...l.filter($=>$.id!==R.id),R])}let u=h&&c?l.findIndex(R=>R.id===c):0;u<0&&(u=0);let x=xo(),y=new ni(l[u],be,x,void 0,p),w=await Cr(),E=new Si(r,w);E.resetVisuals(y);let b={started:!1,busy:!1,autoMode:!1,showRolePanel:!1,muted:!1,musicMuted:!1,fastMode:!1,mode:"move",showSkills:!1,selectedSkillId:null,pendingTargetTile:null,hoverTile:null,stageIndex:u,totalStages:l.length},I="title",S="map",j=[],P=0,M=null,A="",B=performance.now(),_=new Set;function L(R){return b.fastMode?Math.max(120,Math.round(R*.48)):R}function N(R){e.unlock(),t.unlock(),t.play(R)}function X(R){let $=l[R];return!!($&&(!i.has($.id)||$.id===c))}async function ee(R){let $=[];R.skyBackgroundUrl&&$.push(Zt(w,R.skyBackgroundUrl).catch(()=>null)),R.paintedBackdrop?.imageUrl&&$.push(Zt(w,R.paintedBackdrop.imageUrl).catch(()=>null));let z=new Set;for(let K of y.state.units)z.add(K.sprite);for(let K of R.spawns)z.add(K.sprite);for(let K of Object.keys(y.save.heroes)){let Te=y.getHeroClass(K);z.add(Te.sprite),Te.id==="druid"&&(z.add("druid-wolf"),z.add("druid-bear"))}for(let K of z)$.push(En(w,K).catch(()=>null));await Promise.all($)}function U(R){for(let $ of R)switch($.type){case"move":e.step();break;case"undo":e.undo();break;case"attack":{let z=y.getSkillDef($.skillId);z?.id.includes("flecha")||z?.id.includes("tiro")||z?.id.includes("chuva")?e.arrow():z?.id==="raio_borrasca"?e.thunder():z?.id==="rajada_real"?(e.windGust(),e.bossRoar()):z?.element==="light"&&z.kind==="damage"?e.solar():z?.id.includes("impacto")?e.shieldSlam():z?.element==="wind"||z?.element==="storm"?e.windGust():(z?.kind==="damage"||z?.kind==="dash")&&e.slash();break}case"damage":$.tag?.includes("COSTAS")&&e.critical();break;case"heal":e.heal();break;case"shield":e.shield();break;case"collision":e.collision();break;case"prop-destroy":$.prop!=="barrel-explosive"&&e.crateBreak();break;case"barrel-explode":e.explosion();break;case"ringout":e.fall(),t.duckFor(1.1,.35);break;case"fury":$.ready?(e.furyReady(),W.toast("\u2600 F\xDARIA DE JUNO 100%! Aperte U para Suprema!",2800)):$.amount>0&&e.furyGain($.total);break;case"ultimate":e.ultimate();break;case"xp":$.leveledUp&&e.levelUp();break;case"transform":e.heal(),W.toast($.form==="wolf"?"\u{1F43A} Forma de Lobo ativada!":$.form==="bear"?"\u{1F43B} Forma de Urso ativada!":"\u{1F33F} Forma Humana restaurada!",1800);break;case"combo":e.critical(),W.toast(`\u26A1 ${$.label}${$.sub?" \u2014 "+$.sub:""}`,2400);break;case"passive-trigger":break;case"death":{let z=y.state.units.find(K=>K.id===$.unitId);z?.isBoss&&(a.showBossKillBanner(z.name,$.ringout),t.duckFor(1.8,.25));break}case"end":$.winner==="hero"?(e.victoryFanfare(),t.play("victory")):(e.defeat(),t.play("defeat"));break}}function re(R){if(U(R),E.handleEvents(y,R,$=>{y.completeFall($),W.update(y,b)}),R.some($=>$.type==="end")){b.busy=!0;let $=R.some(z=>z.type!=="death"?!1:!!y.state.units.find(K=>K.id===z.unitId)?.isBoss);window.setTimeout(()=>{a.dismissAll(),W.setDialogueHidden(!1),W.showEndModal(y,u,l.length,X(u))},$?1550:920)}}async function oe(R,$,z){let K=y.getSkillDef($),Te=y.state.units.find($e=>$e.id===R);if(b.pendingTargetTile=null,K?.isUltimate&&Te){let $e=vr[$]??{title:K.name,quote:"Pela luz de Juno!",accent:K.color},Ja=b.busy;b.busy=!0,W.update(y,b),e.ultimateCutIn(),t.duckFor(1.8,.2),await a.playUltimateCutIn(Te.sprite,Te.name,$e.title,$e.quote,$e.accent),b.busy=Ja}let at=y.castSkill($,z);at.length>0&&(re(at),b.mode="move",b.selectedSkillId=null,b.pendingTargetTile=null,b.showSkills=!1,W.update(y,b))}function te(){b.totalStages=l.length,$t.render(l,u,y,l.map((R,$)=>X($)),p),W.updateTitlePointsBadge(y)}function fe(){te()}function pe(R){let $=R??[];if($.length>0&&re($),y.state.ended){b.pendingTargetTile=null,W.update(y,b);return}b.mode="move",b.selectedSkillId=null,b.pendingTargetTile=null,b.showSkills=!1;let z=y.getActive();if(!z){b.busy=!1;return}if(M!==z.team&&(M=z.team,b.started&&!a.isBlocking()&&a.showTurnBanner(z.team==="enemy"?"TURNO DAS HARPIAS":"SUA VEZ",z.team==="enemy")),z.team==="enemy"||b.autoMode){b.busy=!0,W.update(y,b),W.toast(`Vez de ${z.name}...`,L(1050));let K=++P;window.setTimeout(()=>he(K),L(520))}else b.busy=!1,W.update(y,b),e.turnChime(),W.toast(`${z.name} \u2014 ${z.pa} PA / ${z.pm} PM`)}function he(R){if(R!==P||y.state.ended||!b.started)return;let $=y.getActive();if(!$||!$.alive||$.falling){pe(y.endTurn());return}let z=y.decideAI();if(z.moveTo){let Te=y.moveActive(z.moveTo);re(Te),W.update(y,b)}let K=z.moveTo?L(520):L(180);window.setTimeout(()=>{(async()=>R!==P||y.state.ended||(z.skill&&z.targetCoord&&await oe($.id,z.skill.id,z.targetCoord),window.setTimeout(()=>{if(R!==P||y.state.ended)return;let Te=y.endTurn();pe(Te)},L(z.skill?.isUltimate?880:580))))()},K)}function Ce(){let R={muted:b.muted,musicMuted:b.musicMuted,fastMode:b.fastMode};Ka.updateOptionsState(R),$t.setOptionsState(R),b.started&&W.update(y,b)}function ae(){e.unlock(),e.muted=!e.muted,b.muted=e.muted,Ce()}function xe(){t.unlock(),t.setMuted(!t.muted),b.musicMuted=t.muted,t.muted||(I==="battle"&&b.started?t.play(y.state.ended?y.state.winner==="hero"?"victory":"defeat":y.state.stage.theme):t.play("title")),Ce()}function pt(){e.unlock(),e.click(),b.fastMode=!b.fastMode,E.setSpeedScale(b.fastMode?2:1),W.toast(b.fastMode?"Velocidade 2\xD7 ativada!":"Velocidade normal (1\xD7)",1200),Ce()}function Ve(R,$,z=!1){if($.length>0)y.state=cn(R,y.save,$);else{let K=cn(R,y.save);K.units=K.units.filter(Te=>Te.team!=="hero"),K.turnOrder=K.turnOrder.filter(Te=>K.units.some(at=>at.id===Te)),y.state=K}if(z){let K=!!R.paintedBackdrop;E.cam.panX=E.getDefaultPanX(K),E.cam.panY=E.getDefaultPanY(K),E.cam.zoom=1}E.resetVisuals(y)}function Le(){Ka.hide(),$t.hide(),$n.hide(),ya.hide(),Pe.hide(),Xa.hide(),Ya.hide(),W.hideEndModal(),W.hideTargetHUD(),dt(),b.hoverTile=null,A=""}function ga(){P++,a.dismissAll(),W.setDialogueHidden(!1),b.started=!1,b.busy=!1,b.autoMode=!1,b.mode="move",b.selectedSkillId=null,b.pendingTargetTile=null,b.showSkills=!1,b.hoverTile=null,Le(),W.showBattleHUD(!1),I="title",Ka.show({hasSave:So(),muted:b.muted,musicMuted:b.musicMuted,fastMode:b.fastMode}),t.play("title")}function ue(R=!0){P++,a.dismissAll(),W.setDialogueHidden(!1),b.started=!1,b.busy=!1,b.autoMode=!1,b.mode="move",b.selectedSkillId=null,b.pendingTargetTile=null,b.showSkills=!1,b.hoverTile=null,Le(),W.showBattleHUD(!1),I="map",te(),$t.setOptionsState({muted:b.muted,musicMuted:b.musicMuted,fastMode:b.fastMode}),$t.show(),R&&t.play("title")}function Ae(){Le(),W.showBattleHUD(!1),I="squad",$n.show(y)}function Ue(R){Le(),W.showBattleHUD(!1),I="sheet",ya.show(y,R)}function qe(R,$){I!=="flow"&&I!=="editor"&&(S=I==="title"?"title":"map"),Le(),W.showBattleHUD(!1),I="flow",Xa.show({stages:l,graph:p,projectStageIds:s,focusStageId:R??l[u]?.id,initialView:$})}function et(R,$=!1){(I==="title"||I==="map"||I==="flow")&&(S=I),Le(),W.showBattleHUD(!1),I="editor",Ya.show({stageId:R,startBlank:$})}function vt(R){P++,a.dismissAll(),W.setDialogueHidden(!1),u=Math.max(0,Math.min(l.length-1,R));let $=l[u];b.started=!1,b.busy=!1,b.autoMode=!1,b.mode="move",b.selectedSkillId=null,b.pendingTargetTile=null,b.showSkills=!1,b.hoverTile=null,b.stageIndex=u,b.totalStages=l.length,Le(),W.showBattleHUD(!1),I="preview",B=performance.now(),Pe.show(y,$,y.save.lastDeployment),Ve($,Pe.getDeployment(),!0),ee($),t.play("title")}function Ma(R,$,z=!0){P++,a.dismissAll(),W.setDialogueHidden(!1),M=null,u=Math.max(0,Math.min(l.length-1,R));let K=l[u];$&&$.length>0?(j=$.map(ut=>({...ut})),z&&(ko(y.save,j),ze(y.save))):$&&$.length===0&&(j=[]),b.stageIndex=u,b.totalStages=l.length,b.busy=!1,b.autoMode=!1,b.mode="move",b.selectedSkillId=null,b.pendingTargetTile=null,b.showSkills=!1,b.hoverTile=null,Le(),I="battle",B=performance.now();let Te=j.length>0?j:void 0,at=y.loadStage(K,Te);g!==null&&y.setFury(g),E.resetVisuals(y),fe(),ee(K),N(K.theme),b.started=!0,W.showBattleHUD(!0);let $e=yr[K.id],Ja=$e?$e.lines.map(ut=>{if(ut.side!=="left")return ut;let Ni=ut.sprite==="knight"||ut.sprite==="swordsman"||ut.sprite==="templar"?"h1":ut.sprite==="archer"||ut.sprite==="archer-novice"||ut.sprite==="druid"?"h2":"h3",Za=y.getHeroClass(Ni);return{...ut,speaker:Za.name,role:Za.role,sprite:Za.portrait}}):[];$e&&!_.has(K.id)?(_.add(K.id),b.busy=!0,W.setDialogueHidden(!0),W.update(y,b),a.showChapterBanner($e.chapter,$e.title,$e.objective),window.setTimeout(()=>{!b.started||y.state.ended||a.showDialogue(Ja,()=>{W.setDialogueHidden(!1),pe(at)},()=>e.dialogueBlip())},1250)):($e&&a.showChapterBanner($e.chapter,$e.title,$e.objective),pe(at))}function ba(R){e.unlock();let $=new FileReader;$.onerror=()=>W.toast("Falha ao ler arquivo JSON.",2800),$.onload=()=>{let z=aa(String($.result??""));if(!z.stage){W.toast(`JSON inv\xE1lido: ${z.error??"verifique o arquivo."}`,3400);return}let K=z.stage;K.layers?.length&&Ee(K);let Te=Wn(K);if(Te.errors.length>0){W.toast(`Fase com erro: ${Te.errors[0]}`,3800);return}let at=Ba(K);l=[...l.filter($e=>$e.id!==K.id),K],u=l.findIndex($e=>$e.id===K.id),u<0&&(u=0),fe(),I==="title"?ue():I==="preview"&&vt(u),W.toast(at.ok?`Fase "${K.name}" importada e salva!`:`Fase "${K.name}" carregada (localStorage cheio).`,3e3)},$.readAsText(R)}function Se(){e.unlock(),e.undo(),ao(),to(),fr(),c=null,l=[...je],p=Ht(l),y.setCampaignGraph(p),u=0,fe(),I==="preview"&&vt(0),W.toast("Fases customizadas e rascunho removidos.",2400)}function le(){if(!b.started||b.busy||b.autoMode||y.state.ended||a.isBlocking())return;let R=y.getActive();!R||R.team!=="hero"||(e.unlock(),e.skillOpen(),b.showSkills=!b.showSkills,!b.showSkills&&b.mode==="skill"&&(b.mode="move",b.selectedSkillId=null,b.pendingTargetTile=null),W.update(y,b))}function tt(){!b.started||b.busy||b.autoMode||y.state.ended||(e.unlock(),e.undo(),b.mode="move",b.selectedSkillId=null,b.pendingTargetTile=null,b.showSkills=!1,W.update(y,b))}function Ea(){if(!b.started||b.busy||b.autoMode||y.state.ended||a.isBlocking())return;let R=y.getActive();if(!R||R.team!=="hero")return;if(b.mode!=="skill"||!b.selectedSkillId||!b.pendingTargetTile){W.toast("Escolha o tile alvo no mapa antes de confirmar a Suprema.",2e3);return}let $=y.getActiveSkill(b.selectedSkillId);if(!$?.isUltimate)return;if(y.getFury()<100){W.toast(`F\xFAria insuficiente (${Math.round(y.getFury())}%).`,2e3),tt();return}e.unlock(),e.click();let z={...b.pendingTargetTile};oe(R.id,$.id,z)}function Ft(R){if(!b.started||b.busy||b.autoMode||y.state.ended||a.isBlocking())return;e.unlock(),e.click();let $=y.getActiveSkill(R);if(!$)return;let z=y.getActive();if(z){if($.isUltimate){if(y.getFury()<100){W.toast(`F\xFAria em ${Math.round(y.getFury())}% \u2014 use combos, barris e Ring-Outs!`,2e3);return}b.mode="skill",b.selectedSkillId=$.id,b.showSkills=!1,$.selfCastOnly?(b.pendingTargetTile={x:z.x,y:z.y,layerId:z.layerId},W.toast(`\u2600 ${$.name}: confira os alvos no mapa e confirme (Enter)!`,2600)):(b.pendingTargetTile=null,W.toast(`\u2600 ${$.name}: clique num tile para pr\xE9-visualizar a AoE`,2600)),W.update(y,b);return}if($.selfCastOnly&&z.pa>=$.pa){b.pendingTargetTile=null,oe(z.id,R,{x:z.x,y:z.y,layerId:z.layerId});return}b.mode="skill",b.selectedSkillId=R,b.pendingTargetTile=null,W.toast(`${$.name} Lv${$.level}: ${$.summary}`,2400),W.update(y,b)}}function Wa(){if(!b.started||b.busy||b.autoMode||y.state.ended||a.isBlocking())return;let R=y.getActive(),$=y.getActiveUltimate();if(!(!R||R.team!=="hero")){if(!$){W.toast("Arte Suprema bloqueada \u2014 evolua este her\xF3i para Tier 2 (Nvl 6 na Demo)!",2400);return}if(y.getFury()<100){W.toast(`F\xFAria em ${Math.round(y.getFury())}% \u2014 use combos, barris e Ring-Outs!`,2e3);return}Ft($.id)}}let Ka=new Ti({onContinue:()=>{e.unlock(),e.click(),N("title"),ue()},onNewGame:()=>{e.unlock(),e.click(),y.replaceSave(wo()),_.clear(),j=[],u=0,N("title"),W.toast("Nova jornada iniciada!"),ue()},onToggleMusic:xe,onToggleMute:ae,onToggleSpeed:pt,onOpenGuide:()=>{e.unlock(),e.click(),a.toggleHelpModal()},onOpenEditor:()=>{e.unlock(),e.click(),et(l[u]?.id)},onOpenCampaignFlow:()=>{e.unlock(),e.click(),qe()},onImportStageJson:ba,onClearCustomStages:Se}),$t=new Ei({onSelectStage:R=>{e.unlock(),e.click(),u=Math.max(0,Math.min(l.length-1,R)),ee(l[u])},onStartStage:R=>{e.unlock(),e.click(),vt(R)},onOpenSquad:()=>{e.unlock(),e.click(),Ae()},onOpenCampaignFlow:()=>{e.unlock(),e.click(),qe()},onOpenEditor:R=>{e.unlock(),e.click(),et(R??l[u]?.id)},onOpenTitle:()=>{e.unlock(),e.click(),ga()},onOpenGuide:()=>{e.unlock(),e.click(),a.toggleHelpModal()},onToggleMusic:xe,onToggleMute:ae,onToggleSpeed:pt,onOpenClasses:()=>{e.unlock(),e.click(),Ae()}}),Xa=new $i({onBack:()=>{e.unlock(),e.click(),S==="title"?ga():ue()},onGraphSaved:R=>{p=Tt(R),y.setCampaignGraph(p),te()},onOpenEditor:R=>{e.unlock(),e.click(),et(R,!1)},onCreateNewStage:()=>{e.unlock(),e.click(),et(void 0,!0)},onOpenStagePreview:R=>{let $=l.findIndex(z=>z.id===R);$>=0&&(e.unlock(),e.click(),vt($))},onToast:(R,$)=>W.toast(R,$),onPlaySfx:R=>{e.unlock(),R==="click"?e.click():R==="equip"?e.heal():R==="undo"&&e.undo()}}),Ya=new _i({onBack:()=>{e.unlock(),e.click(),S==="flow"?qe():S==="title"?ga():ue()},onStageSaved:(R,$)=>{R.layers?.length&&Ee(R),$&&s.add(R.id);let z=l.findIndex(K=>K.id===R.id);z>=0?l[z]=R:l=[...l,R],u=Math.max(0,l.findIndex(K=>K.id===R.id)),Xa.updateData({stages:l,projectStageIds:s}),te()},onStageDeleted:R=>{s.delete(R),l=l.filter($=>$.id!==R),l.length===0&&(l=[...je]),u=0,p=ri(p,R),y.setCampaignGraph(p),Xa.updateData({stages:l,graph:p,projectStageIds:s}),te()},onOpenCampaignFlow:R=>{R.layers?.length&&Ee(R);let $=l.findIndex(z=>z.id===R.id);$>=0?l[$]=R:l=[...l,R],u=Math.max(0,l.findIndex(z=>z.id===R.id)),p.nodes.some(z=>z.stageId===R.id)||(p=oi(p,R),y.setCampaignGraph(p),W.toast(`"${R.name}" adicionada ao Fluxograma! Posicione e salve a campanha.`,3400)),qe(R.id,"flow")},onTestStage:(R,$)=>{R.layers?.length&&Ee(R);let z=l.findIndex(K=>K.id===R.id);z>=0?l[z]=R:l=[...l,R],u=Math.max(0,l.findIndex(K=>K.id===R.id)),ee(l[u]),$?(Ma(u,[],!1),y.setFury(100),W.update(y,b),W.toast(`Testando "${R.name}" com F\xFAria 100%!`,2600)):vt(u)}}),$n=new Ci({onBackToMap:()=>{e.unlock(),e.click(),ue()},onSelectHero:R=>{e.unlock(),e.click(),Ue(R)},onSetHeroAIRole:(R,$)=>{e.unlock(),e.click(),y.setAIRole(R,$);let z=y.getHeroClass(R),K={aggressive:"Agressivo",tactical:"T\xE1tico",guardian:"Guardi\xE3o",support:"Suporte"};W.toast(`${z.shortName}: papel ${K[$]??$}`)}}),ya=new Pi({onBackToSquad:()=>{e.unlock(),e.click(),Ae()},onDataChanged:()=>{te(),W.updateTitlePointsBadge(y),b.started&&W.update(y,b)},onToast:R=>W.toast(R),onPlaySfx:R=>{e.unlock(),R==="click"?e.click():R==="equip"?e.heal():R==="levelup"?e.levelUp():R==="undo"&&e.undo()}}),Pe=new Ai({onBackToMap:()=>{e.unlock(),e.click(),ue()},onPlayBattle:R=>{e.unlock(),e.click(),Ma(u,R,!0)},onDeploymentChanged:R=>{Ve(l[u],R,!1)},onToast:R=>W.toast(R),onPlaySfx:R=>{e.unlock(),R==="click"?e.click():R==="equip"?e.heal():R==="undo"&&e.undo()}}),W=new ki({onResetStage:()=>{y.state.ended?vt(u):Ma(u,j,!1)},onNextStage:()=>{let R=l[u]?.id;if(R){let z=cr(p,R).find(K=>l.some(Te=>Te.id===K))??(()=>{let K=ca(p),Te=K.findIndex(at=>at.stageId===R);return Te>=0&&Te+1<K.length?K[Te+1].stageId:void 0})();if(z){let K=l.findIndex(Te=>Te.id===z);if(K>=0){vt(K);return}}}u+1<l.length?vt(u+1):ue()},onOpenSquadFromEnd:()=>{e.unlock(),e.click(),Ae()},onOpenWorldMap:()=>{e.unlock(),e.click(),ue()},onToggleAuto:()=>{e.unlock(),e.click(),b.autoMode=!b.autoMode,b.autoMode&&(b.showRolePanel=!0,b.mode="move",b.selectedSkillId=null,b.pendingTargetTile=null,b.showSkills=!1);let R=y.getActive();if(b.autoMode&&R&&R.team==="hero"&&!b.busy&&!y.state.ended){b.busy=!0;let $=++P;he($)}W.update(y,b)},onToggleRolePanel:()=>{e.unlock(),e.click(),b.showRolePanel=!b.showRolePanel,W.renderAutoRolePanel(y,b)},onSetHeroAIRole:(R,$)=>{e.unlock(),e.click(),y.setAIRole(R,$);let z={aggressive:"Agressivo",tactical:"T\xE1tico",guardian:"Guardi\xE3o",support:"Suporte"},K=y.getHeroClass(R);W.toast(`${K.shortName}: modo ${z[$]??$}`),W.renderAutoRolePanel(y,b)},onToggleMute:ae,onToggleMusic:xe,onToggleSpeed:pt,onToggleHelp:()=>{e.unlock(),e.click(),a.toggleHelpModal()},onRotate:R=>{if(e.unlock(),y.state.stage.paintedBackdrop){W.toast("\xC2ngulo fixo no cen\xE1rio ilustrado.",1600);return}e.rotate(),E.cam.rotation=((E.cam.rotation+R)%4+4)%4},onToggleSkills:le,onSelectSkill:Ft,onTriggerUltimate:Wa,onConfirmUltimate:Ea,onCancelUltimate:tt,onReturnOrPass:()=>{if(!b.started||b.busy||b.autoMode||y.state.ended||a.isBlocking())return;let R=y.getActive();!R||R.team!=="hero"||(e.unlock(),e.click(),b.mode==="skill"||b.showSkills?(b.mode="move",b.selectedSkillId=null,b.pendingTargetTile=null,b.showSkills=!1,W.update(y,b)):y.canUndoMove()?(re(y.undoMove()),W.toast("Movimento desfeito!"),W.update(y,b)):pe(y.endTurn()))}});h&&c?(await ee(l[u]),Ss(w),Ma(u,[],!1),W.toast(`Testando rascunho: ${l[u].name}`,2600)):(fe(),ga(),Ss(w)),r.addEventListener("pointerdown",()=>{e.unlock()}),r.addEventListener("pointermove",R=>{let $=I==="preview"&&Pe.isVisible(),z=I==="battle"&&b.started&&!y.state.ended;if(!$&&!z)return;b.hoverTile=E.pickTile(y,R.clientX,R.clientY);let K=b.hoverTile?`${b.hoverTile.x},${b.hoverTile.y},${b.hoverTile.layerId??""}`:"";if(K!==A){if(A=K,$){W.updateTargetHUD(y,b,!0);return}K&&e.hoverTick(),W.updateTargetHUD(y,b),W.updateTileInfo(y,b)}}),r.addEventListener("pointerleave",()=>{!b.hoverTile&&!A||(b.hoverTile=null,A="",I==="preview"&&Pe.isVisible()?W.updateTargetHUD(y,b,!0):I==="battle"&&b.started&&!y.state.ended&&(W.updateTargetHUD(y,b),W.updateTileInfo(y,b)))}),r.addEventListener("pointerup",R=>{if(R.button!==0)return;if(I==="preview"&&Pe.isVisible()){e.unlock();let K=E.pickTile(y,R.clientX,R.clientY);Pe.handleCanvasClick(K);return}if(I!=="battle"||!b.started||y.state.ended||b.busy||b.autoMode||a.isBlocking())return;let $=y.getActive();if(!$||$.team!=="hero")return;let z=E.pickTile(y,R.clientX,R.clientY);if(z){if(b.mode==="move"&&z.x===$.x&&z.y===$.y&&(!z.layerId||!$.layerId||z.layerId===$.layerId)){le();return}if(b.mode==="move")y.getReachableForActive().some(Te=>js(Te,z))&&(re(y.moveActive(z)),W.update(y,b));else if(b.mode==="skill"&&b.selectedSkillId){let K=y.getActiveSkill(b.selectedSkillId),at=y.getSkillTilesForActive(b.selectedSkillId).some($e=>js($e,z));if(K?.isUltimate){if(!at){W.toast("Escolha um tile dentro do alcance da Arte Suprema.",1700);return}b.pendingTargetTile&&js(b.pendingTargetTile,z)?Ea():(e.click(),b.pendingTargetTile=z,W.update(y,b));return}at&&(b.pendingTargetTile=null,oe($.id,b.selectedSkillId,z))}}}),r.addEventListener("contextmenu",R=>{if(I==="preview"&&Pe.isVisible()){R.preventDefault(),e.unlock();let $=E.pickTile(y,R.clientX,R.clientY);Pe.handleCanvasRightClick($)}}),r.addEventListener("dragover",R=>{I!=="preview"||!Pe.isVisible()||(R.preventDefault(),R.dataTransfer&&(R.dataTransfer.dropEffect="move"),b.hoverTile=E.pickTile(y,R.clientX,R.clientY))}),r.addEventListener("dragleave",()=>{I==="preview"&&(b.hoverTile=null,A="")}),r.addEventListener("drop",R=>{if(I!=="preview"||!Pe.isVisible())return;R.preventDefault(),e.unlock();let $=R.dataTransfer?.getData("text/plain")||void 0,z=E.pickTile(y,R.clientX,R.clientY);b.hoverTile=z,Pe.handleCanvasDrop(z,$)}),r.addEventListener("wheel",R=>{R.preventDefault(),E.cam.zoom=Math.max(.68,Math.min(1.85,E.cam.zoom-R.deltaY*8e-4))},{passive:!1}),window.addEventListener("keydown",R=>{if(!(R.defaultPrevented||a.isBlocking())){if(I==="preview"&&Pe.isVisible()){if(R.key==="h"||R.key==="H"||R.key==="?")a.toggleHelpModal();else if(R.key==="r"||R.key==="R"){let $=!!y.state.stage.paintedBackdrop;E.cam.panX=E.getDefaultPanX($),E.cam.panY=E.getDefaultPanY($),E.cam.zoom=1,W.toast("C\xE2mera centralizada.",1100)}else R.key==="q"||R.key==="Q"?y.state.stage.paintedBackdrop?W.toast("\xC2ngulo fixo no cen\xE1rio ilustrado.",1500):(e.rotate(),E.cam.rotation=((E.cam.rotation-1)%4+4)%4):(R.key==="e"||R.key==="E")&&(y.state.stage.paintedBackdrop?W.toast("\xC2ngulo fixo no cen\xE1rio ilustrado.",1500):(e.rotate(),E.cam.rotation=(E.cam.rotation+1)%4));return}if(!(I!=="battle"||!b.started)){if(R.key==="h"||R.key==="H"||R.key==="?"){a.toggleHelpModal();return}if(R.key==="u"||R.key==="U"){Wa();return}if(R.key==="r"||R.key==="R"){let $=!!y.state.stage.paintedBackdrop;E.cam.panX=E.getDefaultPanX($),E.cam.panY=E.getDefaultPanY($),E.cam.zoom=1,W.toast("C\xE2mera centralizada.",1100);return}if(R.key==="q"||R.key==="Q")y.state.stage.paintedBackdrop?W.toast("\xC2ngulo fixo no cen\xE1rio ilustrado.",1500):(e.rotate(),E.cam.rotation=((E.cam.rotation-1)%4+4)%4);else if(R.key==="e"||R.key==="E")y.state.stage.paintedBackdrop?W.toast("\xC2ngulo fixo no cen\xE1rio ilustrado.",1500):(e.rotate(),E.cam.rotation=(E.cam.rotation+1)%4);else if(R.key==="a"||R.key==="A")le();else if(["1","2","3","4","5"].includes(R.key)&&!b.busy&&!b.autoMode){let $=y.getActive(),z=Number(R.key)-1;$&&$.team==="hero"&&$.skills[z]&&(b.showSkills=!0,Ft($.skills[z]))}else if(R.key==="Escape"&&(b.mode==="skill"||b.showSkills))b.mode="move",b.selectedSkillId=null,b.pendingTargetTile=null,b.showSkills=!1,W.update(y,b);else if((R.key==="z"||R.key==="Z")&&!b.busy&&!b.autoMode&&y.canUndoMove())re(y.undoMove()),W.toast("Movimento desfeito!"),W.update(y,b);else if(R.key==="Enter"&&!b.busy&&!b.autoMode&&!y.state.ended){let $=b.mode==="skill"&&b.selectedSkillId&&b.pendingTargetTile?y.getActiveSkill(b.selectedSkillId)?.isUltimate:!1;R.preventDefault(),$?Ea():pe(y.endTurn())}else if(R.key===" "&&!b.busy&&!b.autoMode&&!y.state.ended){if(b.mode==="skill"&&b.selectedSkillId?y.getActiveSkill(b.selectedSkillId)?.isUltimate:!1)return;R.preventDefault(),pe(y.endTurn())}}}}),window.addEventListener("resize",()=>E.resize());function He(R){let $=Math.min(.05,Math.max(0,(R-B)/1e3));if(B=R,I==="battle"||I==="preview"){let z=I==="preview"&&Pe.isVisible(),K={started:b.started,busy:b.busy,autoMode:b.autoMode,mode:b.mode,selectedSkillId:b.selectedSkillId,hoverTile:b.hoverTile,deployMode:z,deployTiles:z?Pe.getDeployTiles():void 0,selectedDeployHeroId:z?Pe.getSelectedHeroId():null,pendingTargetTile:b.started?b.pendingTargetTile:null};E.render(y,K,$,R/1e3)}requestAnimationFrame(He)}requestAnimationFrame(He)}window.addEventListener("DOMContentLoaded",()=>{ic()});})();
