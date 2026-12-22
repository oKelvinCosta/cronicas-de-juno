"use strict";(()=>{var Ma={swordsman:{id:"swordsman",heroId:"h1",tier:1,name:"Espadachim",shortName:"Espadachim",role:"Recruta \u2022 A\xE7o",emblem:"\u2694",emblemBg:"#1e40af",sprite:"swordsman",portrait:"swordsman",tagline:"Vers\xE1til e corajoso. Espada curta, broquel e golpes de empurr\xE3o.",bonusHp:0,bonusPm:0,bonusSpd:0,bonusJump:0,skills:["estocada","impacto"],passiveId:void 0,ultimateId:void 0,evolvesTo:["knight","templar"],recommendedStats:["str","vit"],statSynergyNote:"FOR eleva ATK/Colis\xE3o; VIT refor\xE7a HP e defesa de linha de frente.",accent:"#60a5fa"},knight:{id:"knight",heroId:"h1",tier:2,name:"Cavaleiro Sagrado",shortName:"Cavaleiro",role:"Guardi\xE3o \u2022 Lan\xE7a & Luz",emblem:"\u{1F6E1}",emblemBg:"#0369a1",sprite:"knight",portrait:"knight",tagline:"Vanguarda m\xF3vel de armadura alada. Alcance, investidas e Ring-Outs precisos.",bonusHp:28,bonusPm:1,bonusSpd:1,bonusJump:0,skills:["lanca_celeste","investida_solar","golpe_alado"],passiveId:"voto_cavaleiro",ultimateId:"egide_aurora",parentClassId:"swordsman",recommendedStats:["str","vit","int"],statSynergyNote:"Golpes h\xEDbridos de Luz usam 70% do maior ATK/MATK.",accent:"#38bdf8"},templar:{id:"templar",heroId:"h1",tier:2,name:"Templ\xE1rio",shortName:"Templ\xE1rio",role:"Paladino \u2022 \xC9gide Solar",emblem:"\u26E8",emblemBg:"#991b1b",sprite:"templar",portrait:"templar",tagline:"Basti\xE3o dourado com escudo-torre. Protege o esquadr\xE3o e consagra o terreno.",bonusHp:46,bonusPm:0,bonusSpd:0,bonusJump:0,skills:["escudo_juizo","consagracao","protecao_real"],passiveId:"egide_divina",ultimateId:"juizo_egide",parentClassId:"swordsman",recommendedStats:["vit","str","int"],statSynergyNote:"VIT maximiza HP/DEF; skills solares usam 70% do maior ATK/MATK.",accent:"#f59e0b"},archer_novice:{id:"archer_novice",heroId:"h2",tier:1,name:"Arqueiro",shortName:"Arqueiro",role:"Recruta \u2022 Arco",emblem:"\u{1F3F9}",emblemBg:"#166534",sprite:"archer-novice",portrait:"archer-novice",tagline:"Atirador \xE1gil com arco de ca\xE7a simples e bom controle de dist\xE2ncia.",bonusHp:0,bonusPm:0,bonusSpd:0,bonusJump:0,skills:["flecha_alta"],passiveId:"olho_altitude",ultimateId:void 0,evolvesTo:["hunter","druid"],recommendedStats:["dex","agi","luk"],statSynergyNote:"DES escala DIST e Cr\xEDtico; se evoluir para Druida, 75% de DIST vira ATK e MATK.",accent:"#4ade80"},hunter:{id:"hunter",heroId:"h2",tier:2,name:"Ca\xE7ador Real",shortName:"Ca\xE7ador",role:"Atirador \u2022 Vento",emblem:"\u{1F3F9}",emblemBg:"#15803d",sprite:"archer",portrait:"archer",tagline:"Mestre da altitude e de disparos perfurantes com grande mobilidade vertical.",bonusHp:18,bonusPm:0,bonusSpd:2,bonusJump:0,skills:["chuva_flechas","tiro_perfurante","marca_cacador"],passiveId:"mira_vento",ultimateId:"tempestade_plumas",parentClassId:"archer_novice",recommendedStats:["dex","agi","luk"],statSynergyNote:"Disparos escalam 100% com DIST (DES) e b\xF4nus de terreno alto.",accent:"#86efac"},druid:{id:"druid",heroId:"h2",tier:2,name:"Druida",shortName:"Druida",role:"Xam\xE3 \u2022 Metamorfose",emblem:"\u{1F43A}",emblemBg:"#065f46",sprite:"druid",portrait:"druid",tagline:"Alterna livremente entre Forma Humana, Lobo Espiritual e Urso Guardi\xE3o!",bonusHp:32,bonusPm:0,bonusSpd:1,bonusJump:0,skills:["forma_lobo","forma_urso","espinhos_juno"],passiveId:"instinto_selvagem",ultimateId:"furia_fauna",parentClassId:"archer_novice",recommendedStats:["dex","int","str"],statSynergyNote:"Sintonia Selvagem: converte 75% de DIST (DES/Arco) em ATK e MATK; Feras usam o maior stat!",accent:"#34d399"},acolyte:{id:"acolyte",heroId:"h3",tier:1,name:"Novi\xE7a",shortName:"Novi\xE7a",role:"Recruta \u2022 F\xE9",emblem:"\u271A",emblemBg:"#0284c7",sprite:"acolyte",portrait:"acolyte",tagline:"Devota de luz simples que sustenta a equipe com curas e ondas sagradas.",bonusHp:0,bonusPm:0,bonusSpd:0,bonusJump:0,skills:["luz_curativa","onda_solar"],passiveId:void 0,ultimateId:void 0,evolvesTo:["priestess","monk"],recommendedStats:["int","vit"],statSynergyNote:"INT amplia curas e Luz; se evoluir para Monge, 75% de MATK converte em ATK.",accent:"#7dd3fc"},priestess:{id:"priestess",heroId:"h3",tier:2,name:"Sacerdotisa",shortName:"Sacerdotisa",role:"Celeste \u2022 Luz",emblem:"\u2726",emblemBg:"#a16207",sprite:"priestess",portrait:"priestess",tagline:"Or\xE1culo de Juno. Cura global, purifica\xE7\xE3o e feixes sagrados contra Harpias.",bonusHp:20,bonusPm:0,bonusSpd:1,bonusJump:0,skills:["julgamento_juno","prece_aurora","chama_sacra"],passiveId:"graca_juno",ultimateId:"halito_sol",parentClassId:"acolyte",recommendedStats:["int","vit","luk"],statSynergyNote:"INT potencializa todas as curas, feixes sagrados e dano elemental.",accent:"#fde047"},monk:{id:"monk",heroId:"h3",tier:2,name:"Monge Sagrado",shortName:"Monge",role:"Punho Sagrado \u2022 Combo",emblem:"\u270A",emblemBg:"#b45309",sprite:"monk",portrait:"monk",tagline:"Artista marcial veloz que atravessa o mapa e arremessa inimigos com palmas de luz.",bonusHp:38,bonusPm:1,bonusSpd:3,bonusJump:0,skills:["punho_vendaval","palma_espiritual","passo_relampago"],passiveId:"punho_zen",ultimateId:"cem_sois",parentClassId:"acolyte",recommendedStats:["str","int","agi"],statSynergyNote:"Ki Devoto: converte 75% de MATK (INT) em ATK; Punhos e Palmas escalam pelo maior stat!",accent:"#fb923c"},thief:{id:"thief",heroId:"h4",tier:1,name:"Gatuno",shortName:"Gatuno",role:"Recruta \u2022 Emboscada",emblem:"\u{1F5E1}",emblemBg:"#0f766e",sprite:"thief",portrait:"thief",tagline:"Batedor \xE1gil com salto alto, esquiva natural e adagas duplas fatais pelas costas.",bonusHp:0,bonusPm:0,bonusSpd:0,bonusJump:0,skills:["golpe_sombra"],passiveId:"instinto_ladino",ultimateId:void 0,evolvesTo:["assassin","corsair"],recommendedStats:["agi","dex","str"],statSynergyNote:"Dual Wield liberado; golpes usam o maior entre ATK/DIST (50% de DIST soma em ATK).",accent:"#2dd4bf"},assassin:{id:"assassin",heroId:"h4",tier:2,name:"Assassino",shortName:"Assassino",role:"Sombra \u2022 Cr\xEDtico & Veneno",emblem:"\u{1F977}",emblemBg:"#581c87",sprite:"assassin",portrait:"assassin",tagline:"Executa alvos isolados com l\xE2minas t\xF3xicas, fuma\xE7a t\xE1tica e b\xF4nus extremo nas costas.",bonusHp:16,bonusPm:1,bonusSpd:2,bonusJump:0,skills:["ataque_duplo","laminas_venenosas","bomba_fumaca"],passiveId:"olho_letal",ultimateId:"execucao_sombria",parentClassId:"thief",recommendedStats:["agi","str","luk"],statSynergyNote:"Skills Adaptativas aproveitam tanto FOR quanto DES + acertos cr\xEDticos pelas costas.",accent:"#c084fc"},corsair:{id:"corsair",heroId:"h4",tier:2,name:"Cors\xE1rio",shortName:"Cors\xE1rio",role:"Duelista \u2022 Arp\xE3o & P\xF3lvora",emblem:"\u2693",emblemBg:"#1e3a8a",sprite:"corsair",portrait:"corsair",tagline:"Usa Arp\xE3o dos C\xE9us para puxar Harpias da borda direto para barris explosivos e abismos!",bonusHp:28,bonusPm:0,bonusSpd:1,bonusJump:0,skills:["arpao_tatico","tiro_pistol","abordagem_audaz"],passiveId:"lei_corsario",ultimateId:"salva_canhao",parentClassId:"thief",recommendedStats:["str","dex","agi"],statSynergyNote:"Combina Pux\xE3o (Arp\xE3o) e Empurr\xE3o com escalamento Adaptativo de ATK/DIST.",accent:"#38bdf8"},mage:{id:"mage",heroId:"h5",tier:1,name:"Mago",shortName:"Mago",role:"Recruta \u2022 Arcano",emblem:"\u{1F52E}",emblemBg:"#3730a3",sprite:"mage",portrait:"mage",tagline:"Conjurador elemental de longo alcance com chamas cont\xEDnuas e rajadas que empurram.",bonusHp:0,bonusPm:0,bonusSpd:0,bonusJump:0,skills:["seta_ignea","escudo_runico"],passiveId:void 0,ultimateId:void 0,evolvesTo:["wizard","alchemist"],recommendedStats:["int","vit","luk"],statSynergyNote:"Todo arsenal escala 100% com INT (MATK) e Dano Elemental.",accent:"#818cf8"},wizard:{id:"wizard",heroId:"h5",tier:2,name:"Arcanista",shortName:"Arcanista",role:"Gr\xE3o-Mago \u2022 Trov\xE3o & Fogo",emblem:"\u26A1",emblemBg:"#4c1d95",sprite:"wizard",portrait:"wizard",tagline:"Devasta forma\xE7\xF5es inteiras com raios anti-a\xE9reos, meteoros e teleporte arcano.",bonusHp:16,bonusPm:0,bonusSpd:2,bonusJump:0,skills:["relampago_cadeia","meteoro_cinza","teleporte_arcano"],passiveId:"coracao_arcano",ultimateId:"cataclismo_juno",parentClassId:"mage",recommendedStats:["int","luk","vit"],statSynergyNote:"INT potencializa dano em \xE1rea, Cr\xEDtico m\xE1gico com SOR e b\xF4nus elemental.",accent:"#a78bfa"},alchemist:{id:"alchemist",heroId:"h5",tier:2,name:"Alquimista",shortName:"Alquimista",role:"Engenheiro \u2022 Barris & Elixires",emblem:"\u2697",emblemBg:"#065f46",sprite:"alchemist",portrait:"alchemist",tagline:"Planta Barris Explosivos no meio da arena para combos letais com toda a equipe!",bonusHp:26,bonusPm:0,bonusSpd:1,bonusJump:0,skills:["barril_alquimico","frasco_corrosivo","elixir_vital"],passiveId:"alquimia_viva",ultimateId:"grande_transmutacao",parentClassId:"mage",recommendedStats:["int","vit","dex"],statSynergyNote:"Frascos e Elixires escalam com MATK (INT); cria barris em qualquer tile vazio.",accent:"#10b981"}};var Ba={h1:{maxHp:135,maxPa:3,maxPm:3,spd:13,jump:1},h2:{maxHp:98,maxPa:3,maxPm:3,spd:16,jump:2},h3:{maxHp:95,maxPa:3,maxPm:3,spd:14,jump:1},h4:{maxHp:92,maxPa:3,maxPm:4,spd:17,jump:2},h5:{maxHp:88,maxPa:3,maxPm:3,spd:13,jump:1}};var La="cronicas-de-juno-editor-draft-v1",wt="cronicas-de-juno-custom-stages-v1",Ha="cronicas-de-juno-editor-selected-v1";function Ge(n){return Array.isArray(n.layers)&&n.layers.length>0}function pe(n,o,s){return s?`${s}:${n},${o}`:`${n},${o}`}function Je(n){let o=n.lastIndexOf(":"),a=(o>=0?n.slice(o+1):n).split(",");if(a.length!==2)return null;let c=Number(a[0]),g=Number(a[1]);return!Number.isFinite(c)||!Number.isFinite(g)?null:o>=0?{layerId:n.slice(0,o),x:c,y:g}:{x:c,y:g}}function Q(n,o){return o.elev??n.elev}function Le(n,o){return(n.offsetZ??0)+(o.offsetZ??0)}function We(n,o,s,a){let c=Math.abs(s??-.075)||.075;return n-o/c+a*1e-4}function je(n,o,s,a){let c=n.gridSize;if(o<0||s<0||o>=c||s>=c)return[];let g=`${o},${s}`,u=!!n.blockedTiles?.some(M=>M.x===o&&M.y===s);if(Ge(n)){let M=[],A=n.paintedBackdrop?.dzV;if(n.layers.forEach((j,S)=>{let B=j.tiles?.[g];if(!B)return;let i=Math.max(0,Math.round(Q(j,B))),Y=Le(j,B);M.push({x:o,y:s,layerId:j.id,layerName:j.name,layerIdx:S,elev:i,offsetZ:Y,score:We(i,Y,A,S),blocked:B.blocked===!0,terrain:B.terrain,bridge:B.bridge,stair:B.stair})}),M.length>1&&M.sort((j,S)=>j.score-S.score),M.length>0&&u){let j=M[M.length-1],B=n.layers[j.layerIdx]?.tiles?.[g];B&&B.blocked===void 0&&(j.blocked=!0)}return M}let h=(a??n.elevMap)[s]?.[o]??-1;if(h<0)return[];let w=n.paintedBackdrop,f=w?(w.elevOffsets?.[h]??0)+(w.tileHeightOffsets?.[g]??0):0;return[{x:o,y:s,layerId:"",layerName:n.floorNames?.[h]?.trim()||`Andar ${h}`,layerIdx:0,elev:h,offsetZ:f,score:We(h,f,w?.dzV,0),blocked:u}]}function mn(n,o){let s=n.gridSize,a=[];if(Ge(n)){let c=new Set((n.blockedTiles??[]).map(b=>`${b.x},${b.y}`)),g=n.paintedBackdrop?.dzV,u=new Map;if(n.layers.forEach((b,h)=>{if(b.tiles)for(let w of Object.values(b.tiles)){let{x:f,y:M}=w;if(f<0||M<0||f>=s||M>=s)continue;let A=Math.max(0,Math.round(Q(b,w))),j=Le(b,w),S={x:f,y:M,layerId:b.id,layerName:b.name,layerIdx:h,elev:A,offsetZ:j,score:We(A,j,g,h),blocked:w.blocked===!0,terrain:w.terrain,bridge:w.bridge,stair:w.stair};a.push(S);let B=`${f},${M}`,i=u.get(B);(!i||S.score>=i.score)&&u.set(B,S)}}),c.size>0)for(let b of c){let h=u.get(b);if(!h)continue;let w=n.layers[h.layerIdx]?.tiles?.[b];w&&w.blocked===void 0&&(h.blocked=!0)}return a}for(let c=0;c<s;c++)for(let g=0;g<s;g++){let u=je(n,g,c,o);u.length>0&&a.push(u[0])}return a}function ne(n,o,s,a,c){let g=je(n,o,s,c);if(g.length===0)return null;if(a){let u=g.find(b=>b.layerId===a);if(u)return u}return g[g.length-1]}function Gt(n,o,s,a,c){if(Ge(o)){let b=c||ne(o,s,a)?.layerId;if(b){let M=pe(s,a,b),A=n[M];if(A)return{key:M,prop:A}}let h=`${s},${a}`,w=n[h];if(!w)return null;if(!b)return{key:h,prop:w};let f=ne(o,s,a);return f&&f.layerId===b?{key:h,prop:w}:null}let g=`${s},${a}`,u=n[g];return u?{key:g,prop:u}:null}function Ca(n,o,s,a,c){let g=`${o},${s}`;if(Ge(n)){if(n.props[g]){let u=ne(n,o,s);if(u){if(u.layerId!==a){let b=pe(o,s,u.layerId);n.props[b]||(n.props[b]=n.props[g])}delete n.props[g]}}n.props[pe(o,s,a)]=c}else n.props[g]=c}function Tt(n,o,s,a){let c=`${o},${s}`;if(Ge(n)){let g=pe(o,s,a);if(n.props[g])return delete n.props[g],!0;if(n.props[c]){let u=ne(n,o,s);if(u&&u.layerId===a)return delete n.props[c],!0}return!1}return n.props[c]?(delete n.props[c],!0):!1}function $a(n){let o=Ye(n),s=new Set,a=new Map;for(let u=0;u<o.length;u++){let b=o[u],h=b.id&&b.id.trim()?b.id.trim():`layer-${u}`,w=h,f=1;for(;s.has(w);)w=`${h}-${f++}`;w!==b.id&&(a.set(b.id,w),b.id=w),s.add(w)}if(a.size>0)for(let u of n.spawns)u.layerId&&a.has(u.layerId)&&(u.layerId=a.get(u.layerId));let c={};for(let[u,b]of Object.entries(n.props??{})){let h=Je(u);if(!h){c[u]=b;continue}if(h.layerId){let w=a.get(h.layerId)??h.layerId;c[pe(h.x,h.y,w)]=b}else{let w=ne(n,h.x,h.y);if(w?.layerId){let f=pe(h.x,h.y,w.layerId);c[f]||(c[f]=b)}else c[u]=b}}n.props=c;for(let u of n.blockedTiles??[]){let b=ne(n,u.x,u.y);if(!b?.layerId)continue;let h=o[b.layerIdx]?.tiles?.[`${u.x},${u.y}`];h&&h.blocked===void 0&&(h.blocked=!0)}let g=(u,b)=>{for(let h of u??[]){let w=ne(n,h.x,h.y);if(!w?.layerId)continue;let f=o[w.layerIdx]?.tiles?.[`${h.x},${h.y}`];f&&f.terrain===void 0&&(f.terrain=b)}};g(n.waterTiles,"water"),g(n.stoneTiles,"stone"),g(n.grassTiles,"grass"),g(n.sandTiles,"sand");for(let u of n.bridges??[]){let b=ne(n,u.x,u.y);if(!b?.layerId)continue;let h=o[b.layerIdx]?.tiles?.[`${u.x},${u.y}`];h&&h.bridge===void 0&&(h.bridge={axis:u.axis,style:u.style})}for(let u of n.stairs??[]){let b=ne(n,u.x,u.y);if(!b?.layerId)continue;let h=o[b.layerIdx]?.tiles?.[`${u.x},${u.y}`];h&&h.stair===void 0&&(h.stair=u.dir)}}function Ye(n){if(Array.isArray(n.layers)&&n.layers.length>0){for(let c of n.layers)(!c.tiles||typeof c.tiles!="object")&&(c.tiles={}),c.visible===void 0&&(c.visible=!0),c.locked===void 0&&(c.locked=!1);return n.layers}let o=n.gridSize,s=new Map;s.set(0,{});for(let c=0;c<o;c++)for(let g=0;g<o;g++){let u=n.elevMap[c]?.[g]??-1;if(u<0)continue;s.has(u)||s.set(u,{});let b=`${g},${c}`,h=n.paintedBackdrop?.tileHeightOffsets?.[b];s.get(u)[b]={x:g,y:c,...h?{offsetZ:h}:{}}}let a=Array.from(s.entries()).sort(([c],[g])=>c-g).map(([c,g])=>{let u=n.paintedBackdrop?.elevOffsets?.[c];return{id:`layer-${c}`,name:n.floorNames?.[c]?.trim()||`Layer ${c}`,elev:c,...u?{offsetZ:u}:{},visible:!0,locked:!1,tiles:g}});return n.layers=a,a}function rt(n){Ye(n).forEach((s,a)=>{let c=s.elev,g=a-c;if(s.elev=a,g!==0){for(let u of Object.values(s.tiles))if(u.elev!==void 0){let b=Math.max(0,u.elev+g);b===a?delete u.elev:u.elev=b}}}),V(n)}function V(n){let o=Ye(n),s=n.gridSize,a=[],c={},g=[],u=[],b=[];for(let M=0;M<s;M++)a.push(Array(s).fill(-1)),g.push(Array(s).fill(-1)),u.push(Array(s).fill(-1/0)),b.push(Array(s).fill(void 0));let h=n.paintedBackdrop?.dzV;o.forEach((M,A)=>{for(let j of Object.values(M.tiles)){let{x:S,y:B}=j;if(S<0||B<0||S>=s||B>=s)continue;let i=Math.max(0,Math.round(Q(M,j))),Y=Le(M,j),Be=We(i,Y,h,A);if(Be>=u[B][S]){u[B][S]=Be,g[B][S]=i,a[B][S]=i,b[B][S]=j.blocked;let he=`${S},${B}`;Math.abs(Y)>=1e-4?c[he]=Y:delete c[he]}}}),n.elevMap=a,n.paintedBackdrop&&(n.paintedBackdrop.elevOffsets={},n.paintedBackdrop.tileHeightOffsets=c);let w=new Set((n.blockedTiles??[]).map(M=>`${M.x},${M.y}`)),f=[];for(let M=0;M<s;M++)for(let A=0;A<s;A++){if(a[M][A]<0)continue;let j=`${A},${M}`,S=b[M][A];(S===!0||S===void 0&&w.has(j))&&f.push({x:A,y:M})}n.blockedTiles=f}function Pa(n,o,s){let a=n,c=`layer-${a}`;for(;o.some(g=>g.id===c);)a++,c=`layer-${a}-${Date.now().toString(36).slice(-3)}`;return{id:c,name:s??`Layer ${n}`,elev:n,offsetZ:0,visible:!0,locked:!1,tiles:{}}}function F(n){return JSON.parse(JSON.stringify(n))}function Et(n=10){let o=Math.max(4,Math.min(24,Math.floor(n))),s=[];for(let a=0;a<o;a++){let c=[];for(let g=0;g<o;g++){let u=g===0||a===0||g===o-1||a===o-1;c.push(u?-1:0)}s.push(c)}return{id:`custom-stage-${Date.now().toString(36)}`,number:99,name:"Nova Fase",subtitle:"Cen\xE1rio Customizado",theme:"morning",turnLimit:15,gridSize:o,skyBackgroundUrl:"./assets/bg/sky-clouds-juno.jpg",paintedBackdrop:{imageUrl:"",imageAspect:16/9,originU:.5,originV:.25,vxU:.042,vxV:.028,vyU:-.042,vyV:.028,dzV:-.075,fitMode:"contain",floorScale:.92,floorOffsetX:0,floorOffsetY:0,floorOpacity:1,elevOffsets:{},tileHeightOffsets:{}},blockedTiles:[],elevMap:s,waterTiles:[],stoneTiles:[],grassTiles:[],sandTiles:[],stairs:[],bridges:[],walls:[],vines:[],waterfallEdges:[],props:{},spawns:[{id:"h1",name:"Cavaleiro Sagrado",lvl:1,team:"hero",role:"Guardi\xE3o \u2022 Luz",emblem:"\u{1F6E1}",emblemBg:"#0369a1",sprite:"knight",x:Math.min(o-2,2),y:Math.min(o-2,4),facing:"E",maxHp:145,maxPa:3,maxPm:4,spd:13,jump:1,flying:!1,skills:["estocada","impacto","investida_solar","bastiao"],passiveId:"baluarte_juno",ultimateId:"egide_aurora"},{id:"h2",name:"Arqueiro Real",lvl:1,team:"hero",role:"Atirador \u2022 Vento",emblem:"\u{1F3F9}",emblemBg:"#15803d",sprite:"archer",x:Math.min(o-2,2),y:Math.min(o-2,2),facing:"E",maxHp:105,maxPa:3,maxPm:4,spd:16,jump:2,flying:!1,skills:["flecha_alta","tiro_repulsor","chuva_flechas","salto_acrobatico"],passiveId:"olho_altitude",ultimateId:"tempestade_plumas"},{id:"h3",name:"Sacerdotisa",lvl:1,team:"hero",role:"Celeste \u2022 Luz",emblem:"\u271A",emblemBg:"#a16207",sprite:"priestess",x:Math.min(o-2,3),y:Math.min(o-2,3),facing:"E",maxHp:100,maxPa:3,maxPm:4,spd:14,jump:1,flying:!1,skills:["onda_solar","luz_curativa","julgamento_juno","bencao_celeste"],passiveId:"aura_celestial",ultimateId:"halito_sol"},{id:"e1",name:"Harpia Vento",lvl:1,team:"enemy",role:"Voador \u2022 Vento",emblem:"\u{1FAB6}",emblemBg:"#7e22ce",sprite:"harpy-wind",x:Math.max(1,o-3),y:Math.max(1,3),facing:"W",maxHp:82,maxPa:2,maxPm:3,spd:12,jump:2,flying:!0,skills:["garras","rajada_vento"]}]}}function Aa(n){let o=[],s=[],a=n.gridSize,c=new Set((n.waterTiles??[]).map(S=>`${S.x},${S.y}`)),g=new Set((n.bridges??[]).map(S=>`${S.x},${S.y}`)),u=Ge(n),b=0,h=0,w=mn(n);for(let S of w)S.blocked||(b++,(je(n,S.x+1,S.y).length===0||je(n,S.x-1,S.y).length===0||je(n,S.x,S.y+1).length===0||je(n,S.x,S.y-1).length===0)&&h++);let f=new Set,M=n.spawns.filter(S=>S.team==="hero"),A=n.spawns.filter(S=>S.team==="enemy");M.length===0&&o.push("Adicione pelo menos 1 her\xF3i."),A.length===0&&o.push("Adicione pelo menos 1 inimigo."),b===0&&o.push("Nenhum tile caminh\xE1vel (elev >= 0) definido.");for(let S of n.spawns){let B=`${S.x},${S.y}`,i=ne(n,S.x,S.y,S.layerId);S.layerId&&u&&i&&i.layerId!==S.layerId&&s.push(`${S.name} referencia layer "${S.layerId}" ausente em (${S.x},${S.y}); usando "${i.layerName}".`);let Y=pe(S.x,S.y,u?i?.layerId:void 0);f.has(Y)&&o.push(`Spawn duplicado em (${S.x},${S.y}) [${S.name}].`),f.add(Y),i?i.blocked?o.push(`${S.name} est\xE1 em tile bloqueado (${S.x},${S.y}).`):(i.terrain==="water"||!i.terrain&&c.has(B))&&!i.bridge&&!g.has(B)&&!S.flying&&s.push(`${S.name} inicia dentro da \xE1gua (${S.x},${S.y}).`):o.push(`${S.name} est\xE1 em abismo (${S.x},${S.y}).`);let he=Gt(n.props,n,S.x,S.y,i?.layerId)?.prop;he&&["pillar","pillar-broken","crate","barrel","barrel-explosive","boulder"].includes(he)&&o.push(`${S.name} est\xE1 sobre o prop "${he}" (${S.x},${S.y}).`)}if(M.length>0&&A.length>0){let S=M[0],B=ne(n,S.x,S.y,S.layerId);if(B){let i=pe(B.x,B.y,B.layerId),Y=new Set([i]),Be=[B],he=[[1,0],[-1,0],[0,1],[0,-1]];for(;Be.length>0;){let me=Be.shift();for(let[N,E]of he){let z=me.x+N,ve=me.y+E;if(!(z<0||ve<0||z>=a||ve>=a))for(let we of je(n,z,ve)){if(we.blocked||Math.abs(we.elev-me.elev)>1)continue;let Xe=pe(we.x,we.y,we.layerId);Y.has(Xe)||(Y.add(Xe),Be.push(we))}}}A.filter(me=>{let N=ne(n,me.x,me.y,me.layerId);return N?Y.has(pe(N.x,N.y,N.layerId)):!1}).length===0&&s.push("Nenhum inimigo \xE9 alcan\xE7\xE1vel a p\xE9 (\u0394\u22641) pelo 1\xBA her\xF3i (verifique escadas/desn\xEDveis).")}}let j=Object.values(n.props).filter(S=>S==="barrel-explosive").length;return{walkableTiles:b,ringoutEdgeTiles:h,heroCount:M.length,enemyCount:A.length,barrelCount:j,errors:o,warnings:s}}function Ne(n){try{let o=JSON.parse(n);return!o||typeof o!="object"?{error:"JSON inv\xE1lido."}:typeof o.gridSize!="number"||o.gridSize<4||o.gridSize>24?{error:'Campo "gridSize" ausente ou fora do intervalo (4\u201324).'}:!Array.isArray(o.elevMap)||o.elevMap.length!==o.gridSize?{error:'Campo "elevMap" precisa ser uma matriz gridSize \xD7 gridSize.'}:Array.isArray(o.spawns)?{stage:{id:typeof o.id=="string"&&o.id.trim()?o.id.trim():`import-${Date.now().toString(36)}`,number:typeof o.number=="number"?o.number:99,name:typeof o.name=="string"&&o.name.trim()?o.name.trim():"Fase Importada",subtitle:typeof o.subtitle=="string"?o.subtitle:"Importada via JSON",theme:o.theme==="breezy"||o.theme==="sunset"?o.theme:"morning",turnLimit:typeof o.turnLimit=="number"?Math.max(5,Math.floor(o.turnLimit)):15,gridSize:Math.floor(o.gridSize),skyBackgroundUrl:typeof o.skyBackgroundUrl=="string"?o.skyBackgroundUrl:"./assets/bg/sky-clouds-juno.jpg",paintedBackdrop:o.paintedBackdrop?{...o.paintedBackdrop}:void 0,blockedTiles:Array.isArray(o.blockedTiles)?o.blockedTiles:[],floorNames:o.floorNames&&typeof o.floorNames=="object"?{...o.floorNames}:{},layers:Array.isArray(o.layers)?o.layers.map(a=>{let c={};if(a.tiles&&typeof a.tiles=="object")for(let[g,u]of Object.entries(a.tiles))u&&typeof u=="object"&&(c[g]={...u});return{...a,tiles:c}}):void 0,elevMap:o.elevMap.map(a=>Array.isArray(a)?a.map(c=>typeof c=="number"?Math.floor(c):-1):[]),waterTiles:Array.isArray(o.waterTiles)?o.waterTiles:[],stoneTiles:Array.isArray(o.stoneTiles)?o.stoneTiles:[],grassTiles:Array.isArray(o.grassTiles)?o.grassTiles:[],sandTiles:Array.isArray(o.sandTiles)?o.sandTiles:[],stairs:Array.isArray(o.stairs)?o.stairs:[],bridges:Array.isArray(o.bridges)?o.bridges:[],walls:Array.isArray(o.walls)?o.walls:[],vines:Array.isArray(o.vines)?o.vines:[],waterfallEdges:Array.isArray(o.waterfallEdges)?o.waterfallEdges:[],props:o.props&&typeof o.props=="object"?{...o.props}:{},spawns:o.spawns.map(a=>({...a})),maxDeploy:typeof o.maxDeploy=="number"?Math.max(1,Math.floor(o.maxDeploy)):void 0,deployTiles:Array.isArray(o.deployTiles)?o.deployTiles.map(a=>({...a})):void 0}}:{error:'Campo "spawns" precisa ser uma lista de unidades.'}}catch(o){return{error:o instanceof Error?o.message:"Erro ao interpretar JSON."}}}function Oa(n){let o=F(n);return o.paintedBackdrop?.imageUrl?.startsWith("data:")&&(o.paintedBackdrop.imageUrl="./assets/bg/SEU_CHAO.png"),o.skyBackgroundUrl?.startsWith("data:")&&(o.skyBackgroundUrl="./assets/bg/SEU_FUNDO.jpg"),`// Cole dentro do array STAGES em src/data/stages.ts
${JSON.stringify(o,null,2)},`}function Ra(n){let o=new Blob([JSON.stringify(n,null,2)],{type:"application/json"}),s=URL.createObjectURL(o),a=document.createElement("a");a.href=s,a.download=`${n.id||"fase-juno"}.json`,document.body.appendChild(a),a.click(),a.remove(),window.setTimeout(()=>URL.revokeObjectURL(s),1e3)}function Jt(n){try{return typeof localStorage>"u"?{ok:!1,error:"localStorage indispon\xEDvel."}:(localStorage.setItem(La,JSON.stringify(n)),{ok:!0})}catch{return{ok:!1,error:"Imagem muito grande para o localStorage (~5 MB). Exporte o JSON ou use uma imagem menor."}}}function It(){try{if(typeof localStorage>"u")return null;let n=localStorage.getItem(La);return n?Ne(n).stage??null:null}catch{return null}}function ze(){try{if(typeof localStorage>"u")return[];let n=localStorage.getItem(wt);if(!n)return[];let o=JSON.parse(n);return Array.isArray(o)?o.map(s=>Ne(JSON.stringify(s)).stage).filter(s=>!!s):[]}catch{return[]}}function st(n){try{if(typeof localStorage>"u")return{ok:!1,error:"localStorage indispon\xEDvel."};let o=ze().filter(s=>s.id!==n.id);return o.push(n),localStorage.setItem(wt,JSON.stringify(o)),{ok:!0}}catch{return{ok:!1,error:"Limite do localStorage atingido (~5 MB). Exporte o JSON ou reduza a imagem."}}}function He(n){try{typeof localStorage<"u"&&localStorage.setItem(Ha,n)}catch{}}function Da(){try{return typeof localStorage>"u"?null:localStorage.getItem(Ha)}catch{return null}}function Yt(){return typeof window<"u"&&(window.location.protocol==="http:"||window.location.protocol==="https:")}async function Zt(){if(!Yt())return{stages:[],diskAvailable:!1};try{let n=await fetch("/api/stages",{cache:"no-store"});if(n.ok){let o=await n.json();if(Array.isArray(o?.stages))return{stages:o.stages.map(a=>Ne(JSON.stringify(a)).stage).filter(a=>!!a),diskAvailable:!0}}}catch{}try{let n=await fetch("./assets/stages/index.json",{cache:"no-store"});if(!n.ok)return{stages:[],diskAvailable:!1};let o=await n.json(),s=Array.isArray(o?.files)?o.files:[],a=[];for(let c of s)if(!(!c.fileName||typeof c.fileName!="string")&&!(c.fileName.includes("/")||c.fileName.includes("\\")||c.fileName.includes("..")))try{let g=await fetch(`./assets/stages/${encodeURIComponent(c.fileName)}`,{cache:"no-store"});if(!g.ok)continue;let u=Ne(await g.text()).stage;u&&a.push(u)}catch{}return{stages:a,diskAvailable:!1}}catch{return{stages:[],diskAvailable:!1}}}async function _a(n){if(Yt())try{let s=await fetch("/api/stages/save",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({stage:n})});if(s.ok){let a=await s.json();if(a?.ok)return st(n),{ok:!0,savedTo:"disk",fileName:a.fileName}}}catch{}let o=st(n);return o.ok?{ok:!0,savedTo:"local"}:{ok:!1,savedTo:"local",error:o.error}}async function ja(n){if(Yt())try{if((await fetch(`/api/stages/${encodeURIComponent(n)}`,{method:"DELETE"})).ok)return{ok:!0,deletedFrom:"disk"}}catch{}return{ok:!0,deletedFrom:"local"}}function Xt(n,o,s){return[{id:"h1",name:"Cavaleiro Sagrado",lvl:1,team:"hero",role:"Guardi\xE3o \u2022 Luz",emblem:"\u{1F6E1}",emblemBg:"#0369a1",sprite:"knight",x:n[0],y:n[1],facing:"E",maxHp:135,maxPa:3,maxPm:3,spd:13,jump:1,flying:!1,skills:["estocada","impacto"],passiveId:void 0,ultimateId:void 0},{id:"h2",name:"Arqueiro Real",lvl:1,team:"hero",role:"Atirador \u2022 Vento",emblem:"\u{1F3F9}",emblemBg:"#15803d",sprite:"archer",x:o[0],y:o[1],facing:"E",maxHp:98,maxPa:3,maxPm:3,spd:16,jump:2,flying:!1,skills:["flecha_alta"],passiveId:"olho_altitude",ultimateId:void 0},{id:"h3",name:"Sacerdotisa",lvl:1,team:"hero",role:"Celeste \u2022 Luz",emblem:"\u271A",emblemBg:"#a16207",sprite:"priestess",x:s[0],y:s[1],facing:"E",maxHp:95,maxPa:3,maxPm:3,spd:14,jump:1,flying:!1,skills:["luz_curativa","onda_solar"],passiveId:void 0,ultimateId:void 0}]}var ye=[{id:"cliff-of-harpies",number:1,name:"Penhasco das Harpias",subtitle:"Cen\xE1rio Ilustrado \u2022 Eleva\xE7\xE3o 3D",theme:"morning",turnLimit:15,gridSize:10,skyBackgroundUrl:"./assets/bg/sky-clouds-juno.jpg",paintedBackdrop:{imageUrl:"./assets/bg/stage1-penhasco-clean.jpg",imageAspect:16/9,originU:.4768,originV:.3178,vxU:.0412,vxV:.0282,vyU:-.0434,vyV:.0318,dzV:-.095,fitMode:"cover",floorScale:1,floorOffsetX:0,floorOffsetY:0,floorOpacity:1,elevOffsets:{},tileHeightOffsets:{},waterfallSpot:{u:.49,v:.91,widthU:.075}},blockedTiles:[],elevMap:[[-1,-1,-1,-1,-1,-1,0,0,-1,-1],[-1,2,2,-1,0,0,0,0,0,-1],[2,2,2,-1,0,0,0,0,0,-1],[2,2,2,-1,0,0,0,0,0,-1],[2,2,2,1,0,0,0,0,-1,-1],[2,2,1,1,0,0,0,0,-1,-1],[-1,-1,1,1,0,0,0,0,-1,-1],[-1,-1,-1,0,0,0,0,-1,-1,-1],[-1,-1,-1,-1,0,0,-1,-1,-1,-1],[-1,-1,-1,-1,-1,0,-1,-1,-1,-1]],waterTiles:[],bridges:[],stairs:[],walls:[],vines:[],waterfallEdges:[],props:{"3,7":"crate","4,7":"barrel","5,7":"crate","7,4":"barrel-explosive"},maxDeploy:3,deployTiles:[{x:2,y:5},{x:2,y:2},{x:4,y:2},{x:1,y:3},{x:1,y:4},{x:3,y:5}],spawns:[...Xt([2,5],[2,2],[4,2]),{id:"e1",name:"Harpia Vento",lvl:1,team:"enemy",role:"Voador \u2022 Vento",emblem:"\u{1FAB6}",emblemBg:"#7e22ce",sprite:"harpy-wind",x:6,y:4,facing:"W",maxHp:82,maxPa:2,maxPm:3,spd:12,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e2",name:"Harpia Garra",lvl:2,team:"enemy",role:"Voador \u2022 Fera",emblem:"\u{1FAB6}",emblemBg:"#9a3412",sprite:"harpy-claw",x:7,y:2,facing:"W",maxHp:88,maxPa:2,maxPm:3,spd:15,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e3",name:"Harpia Rainha",lvl:3,team:"enemy",role:"Mini-Boss \u2022 Voador",emblem:"\u{1F451}",emblemBg:"#991b1b",sprite:"harpy-queen",x:8,y:1,facing:"W",maxHp:138,maxPa:2,maxPm:3,spd:10,jump:2,flying:!0,isBoss:!0,skills:["rajada_real","garras"]}]},{id:"broken-wind-bridge",number:2,name:"Ponte dos Ventos",subtitle:"Pontes G\xEAmeas \u2022 C\xE9u Nublado",theme:"breezy",turnLimit:20,gridSize:12,skyBackgroundUrl:"./assets/bg/sky-breezy-juno.jpg",paintedBackdrop:{imageUrl:"./assets/bg/stage2-ponte-clean.jpg",imageAspect:16/9,originU:.528,originV:.042,vxU:.056,vxV:.043,vyU:-.053,vyV:.046,dzV:-.046,fitMode:"cover",floorScale:1,floorOffsetX:0,floorOffsetY:0,floorOpacity:1,elevOffsets:{},tileHeightOffsets:{"5,5":-.012,"5,6":-.018,"5,7":-.01,"2,2":-.022},waterfallSpot:{u:.915,v:.62,widthU:.085}},blockedTiles:[],elevMap:[[-1,-1,2,2,2,-1,-1,-1,-1,-1,-1,-1],[-1,-1,2,2,2,-1,-1,-1,-1,-1,-1,-1],[-1,-1,1,1,1,1,-1,-1,-1,-1,-1,-1],[-1,-1,1,1,1,1,1,-1,-1,-1,-1,-1],[-1,-1,1,1,1,1,1,-1,-1,-1,-1,-1],[-1,-1,0,-1,-1,0,-1,-1,-1,-1,-1,-1],[-1,-1,0,-1,-1,0,-1,-1,-1,-1,-1,-1],[-1,-1,0,-1,-1,0,-1,-1,-1,-1,-1,-1],[-1,-1,0,0,-1,0,-1,-1,-1,-1,-1,-1],[-1,0,0,0,0,0,0,-1,-1,-1,-1,-1],[-1,0,0,0,0,0,0,-1,-1,-1,-1,-1],[-1,-1,0,0,0,0,0,-1,-1,-1,-1,-1]],waterTiles:[],bridges:[{x:2,y:5,axis:"y",style:"wood"},{x:2,y:6,axis:"y",style:"wood"},{x:2,y:7,axis:"y",style:"wood"},{x:5,y:5,axis:"y",style:"stone"},{x:5,y:6,axis:"y",style:"stone"},{x:5,y:7,axis:"y",style:"stone"}],stairs:[],walls:[],vines:[],waterfallEdges:[],props:{"2,4":"barrel-explosive","3,4":"barrel-explosive","5,4":"barrel-explosive","6,4":"barrel","3,9":"crate","4,9":"shrine"},maxDeploy:3,deployTiles:[{x:5,y:9},{x:2,y:10},{x:4,y:10},{x:3,y:10},{x:6,y:10},{x:2,y:9}],spawns:[...Xt([5,9],[2,10],[4,10]),{id:"e1",name:"Harpia Vento",lvl:3,team:"enemy",role:"Voador \u2022 Vento",emblem:"\u{1FAB6}",emblemBg:"#7e22ce",sprite:"harpy-wind",x:2,y:3,facing:"S",maxHp:88,maxPa:2,maxPm:4,spd:15,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e2",name:"Harpia Garra",lvl:3,team:"enemy",role:"Voador \u2022 Fera",emblem:"\u{1FAB6}",emblemBg:"#9a3412",sprite:"harpy-claw",x:5,y:3,facing:"S",maxHp:94,maxPa:2,maxPm:4,spd:14,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e3",name:"Harpia Garra",lvl:3,team:"enemy",role:"Voador \u2022 Fera",emblem:"\u{1FAB6}",emblemBg:"#9a3412",sprite:"harpy-claw",x:4,y:3,facing:"S",maxHp:94,maxPa:2,maxPm:4,spd:12,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e4",name:"Harpia Vento",lvl:3,team:"enemy",role:"Voador \u2022 Vento",emblem:"\u{1FAB6}",emblemBg:"#7e22ce",sprite:"harpy-wind",x:6,y:3,facing:"S",maxHp:88,maxPa:2,maxPm:4,spd:11,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e5",name:"Harpia Tempestade",lvl:4,team:"enemy",role:"Elite \u2022 Raio",emblem:"\u26A1",emblemBg:"#1d4ed8",sprite:"harpy-storm",x:3,y:2,facing:"S",maxHp:116,maxPa:2,maxPm:3,spd:17,jump:2,flying:!0,skills:["raio_borrasca","garras"]},{id:"e6",name:"Soberana Tempestade",lvl:5,team:"enemy",role:"Mini-Boss \u2022 Raio",emblem:"\u{1F451}",emblemBg:"#1e3a8a",sprite:"harpy-storm",x:2,y:2,facing:"S",maxHp:146,maxPa:2,maxPm:3,spd:9,jump:2,flying:!0,isBoss:!0,skills:["raio_borrasca","rajada_real"]}]},{id:"shattered-sky-altar",number:3,name:"Altar do C\xE9u Partido",subtitle:"Zigurate Celestial \u2022 P\xF4r do Sol",theme:"sunset",turnLimit:22,gridSize:12,skyBackgroundUrl:"./assets/bg/sky-sunset-juno.jpg",paintedBackdrop:{imageUrl:"./assets/bg/stage3-altar-clean.jpg",imageAspect:16/9,originU:.595,originV:.315,vxU:.048,vxV:.0305,vyU:-.0415,vyV:.0335,dzV:-.072,fitMode:"cover",floorScale:1,floorOffsetX:0,floorOffsetY:0,floorOpacity:1,elevOffsets:{},tileHeightOffsets:{"2,4":-.036,"3,4":-.036,"4,4":-.036,"2,8":-.036,"3,8":-.036,"4,8":-.036},waterfallSpot:{u:.855,v:.72,widthU:.068}},blockedTiles:[{x:3,y:1}],elevMap:[[-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1],[-1,2,2,2,2,2,-1,-1,-1,-1,-1,-1],[-1,2,2,2,2,2,-1,-1,-1,-1,-1,-1],[-1,2,2,2,2,2,-1,-1,-1,-1,-1,-1],[-1,-1,1,1,1,-1,-1,-1,-1,-1,-1,-1],[-1,1,1,1,1,1,-1,-1,-1,-1,-1,-1],[-1,1,1,1,1,1,-1,-1,-1,-1,-1,-1],[-1,1,1,1,1,1,-1,-1,-1,-1,-1,-1],[-1,-1,0,0,0,-1,-1,-1,-1,-1,-1,-1],[-1,0,0,0,0,0,-1,-1,-1,-1,-1,-1],[-1,0,0,0,0,0,-1,-1,-1,-1,-1,-1],[-1,0,0,0,0,0,-1,-1,-1,-1,-1,-1]],waterTiles:[],bridges:[],stairs:[],walls:[],vines:[],waterfallEdges:[],props:{"3,5":"barrel-explosive","3,6":"barrel-explosive","1,6":"barrel-explosive","5,6":"barrel-explosive","2,9":"shrine","4,9":"crate","4,2":"barrel"},maxDeploy:3,deployTiles:[{x:3,y:9},{x:1,y:10},{x:5,y:10},{x:2,y:10},{x:4,y:10},{x:3,y:11}],spawns:[...Xt([3,9],[1,10],[5,10]),{id:"e1",name:"Guarda Vento",lvl:4,team:"enemy",role:"Voador \u2022 Vento",emblem:"\u{1FAB6}",emblemBg:"#7e22ce",sprite:"harpy-wind",x:2,y:6,facing:"S",maxHp:96,maxPa:2,maxPm:4,spd:15,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e2",name:"Guarda Garra",lvl:4,team:"enemy",role:"Voador \u2022 Fera",emblem:"\u{1FAB6}",emblemBg:"#9a3412",sprite:"harpy-claw",x:4,y:6,facing:"S",maxHp:102,maxPa:2,maxPm:4,spd:14,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e3",name:"Guarda Tempestade",lvl:5,team:"enemy",role:"Elite \u2022 Raio",emblem:"\u26A1",emblemBg:"#1d4ed8",sprite:"harpy-storm",x:2,y:5,facing:"S",maxHp:118,maxPa:2,maxPm:3,spd:17,jump:2,flying:!0,skills:["raio_borrasca","garras"]},{id:"e4",name:"Guarda Tempestade",lvl:5,team:"enemy",role:"Elite \u2022 Raio",emblem:"\u26A1",emblemBg:"#1d4ed8",sprite:"harpy-storm",x:4,y:5,facing:"S",maxHp:118,maxPa:2,maxPm:3,spd:12,jump:2,flying:!0,skills:["raio_borrasca","garras"]},{id:"e5",name:"Guarda Vento",lvl:4,team:"enemy",role:"Voador \u2022 Vento",emblem:"\u{1FAB6}",emblemBg:"#7e22ce",sprite:"harpy-wind",x:1,y:3,facing:"S",maxHp:96,maxPa:2,maxPm:4,spd:11,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e6",name:"Guarda Garra",lvl:4,team:"enemy",role:"Voador \u2022 Fera",emblem:"\u{1FAB6}",emblemBg:"#9a3412",sprite:"harpy-claw",x:5,y:3,facing:"S",maxHp:102,maxPa:2,maxPm:4,spd:10,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e7",name:"Matriarca Rainha",lvl:6,team:"enemy",role:"BOSS \u2022 Soberana",emblem:"\u{1F451}",emblemBg:"#7f1d1d",sprite:"harpy-queen",x:3,y:2,facing:"S",maxHp:196,maxPa:3,maxPm:4,spd:9,jump:2,flying:!0,isBoss:!0,skills:["rajada_real","raio_borrasca","garras"]}]}];var Ua="./assets/bg/sky-clouds-juno.jpg";var Na=["./assets/bg/stage1-penhasco-clean.jpg","./assets/bg/stage2-ponte-clean.jpg","./assets/bg/stage3-altar-clean.jpg","./assets/bg/stage4-cidadela-clean.jpg","./assets/bg/stage5-santuario-clean.jpg"],Va={stone:"./assets/textures/stone-top.png",grass:"./assets/textures/grass-top.png",sand:"./assets/textures/sand-top.png",water:"./assets/textures/water-top.png",cliff:"./assets/textures/cliff-side.png"};var fn={knight:"./assets/sprites/knight.png",archer:"./assets/sprites/archer.png",priestess:"./assets/sprites/priestess.png",swordsman:"./assets/sprites/swordsman.png","archer-novice":"./assets/sprites/archer-novice.png",acolyte:"./assets/sprites/acolyte.png",templar:"./assets/sprites/templar.png",monk:"./assets/sprites/monk.png",druid:"./assets/sprites/druid.png","druid-wolf":"./assets/sprites/druid-wolf.png","druid-bear":"./assets/sprites/druid-bear.png",thief:"./assets/sprites/thief.png",assassin:"./assets/sprites/assassin.png",corsair:"./assets/sprites/corsair.png",mage:"./assets/sprites/mage.png",wizard:"./assets/sprites/wizard.png",alchemist:"./assets/sprites/alchemist.png","harpy-wind":"./assets/sprites/harpy-wind.png","harpy-claw":"./assets/sprites/harpy-claw.png","harpy-storm":"./assets/sprites/harpy-storm.png","harpy-queen":"./assets/sprites/harpy-queen.png","stone-golem":"./assets/sprites/stone-golem.png","cloud-mage":"./assets/sprites/cloud-mage.png","shield-warden":"./assets/sprites/shield-warden.png"},qa=fn;var Ka={pillar:"./assets/props/pillar.png","pillar-broken":"./assets/props/pillar-broken.png",crate:"./assets/props/crate.png",barrel:"./assets/props/barrel.png","barrel-explosive":"./assets/props/barrel-explosive.png","grass-tuft":"./assets/props/grass-tuft.png",boulder:"./assets/props/boulder.png",shrine:"./assets/props/shrine.png"};var gn={knight:"./assets/portraits/knight.png",archer:"./assets/portraits/archer.png",priestess:"./assets/portraits/priestess.png",swordsman:"./assets/portraits/swordsman.png","archer-novice":"./assets/portraits/archer-novice.png",acolyte:"./assets/portraits/acolyte.png",templar:"./assets/portraits/templar.png",monk:"./assets/portraits/monk.png",druid:"./assets/portraits/druid.png","druid-wolf":"./assets/portraits/druid-wolf.png","druid-bear":"./assets/portraits/druid-bear.png",thief:"./assets/portraits/thief.png",assassin:"./assets/portraits/assassin.png",corsair:"./assets/portraits/corsair.png",mage:"./assets/portraits/mage.png",wizard:"./assets/portraits/wizard.png",alchemist:"./assets/portraits/alchemist.png","harpy-wind":"./assets/portraits/harpy-wind.png","harpy-claw":"./assets/portraits/harpy-claw.png","harpy-storm":"./assets/portraits/harpy-storm.png","harpy-queen":"./assets/portraits/harpy-queen.png","stone-golem":"./assets/portraits/stone-golem.png","cloud-mage":"./assets/portraits/cloud-mage.png","shield-warden":"./assets/portraits/shield-warden.png"},za=new WeakMap;function lt(n){let o=za.get(n);return o||(o={stageInFlight:new Map,spriteInFlight:new Map,textureInFlight:new Map,propInFlight:new Map,essentialInFlight:null,remainingInFlight:null,attemptedStages:new Set,attemptedSprites:new Set,attemptedTextures:new Set,attemptedProps:new Set,countedKeys:new Set},za.set(n,o)),o}function Wa(n){return!!(n&&n.complete&&n.naturalWidth>0)}function Fa(n){let o=document.createElement("canvas");o.width=n.naturalWidth||256,o.height=n.naturalHeight||256;let s=o.getContext("2d");return!s||n.naturalWidth===0||n.naturalHeight===0||(s.drawImage(n,0,0),s.globalCompositeOperation="source-in",s.fillStyle="#fff9eb",s.fillRect(0,0,o.width,o.height),s.globalCompositeOperation="source-over"),o}function bn(n){return new Promise(o=>{let s=new Image;s.onload=()=>o(s),s.onerror=()=>o(s),s.src=n})}function it(n,o,s,a){o.countedKeys.has(s)||(o.countedKeys.add(s),n.loadedCount++,n.totalCount<n.loadedCount&&(n.totalCount=n.loadedCount),a?.(n.loadedCount,n.totalCount))}function Mt(n,o,s,a,c,g){let u=n[a];if(Wa(u))return g?.(u,!0),Promise.resolve(u);let b=o.get(a);if(b)return b;let h=bn(c).then(w=>(n[a]=w,g?.(w,!1),s.add(a),w)).finally(()=>{o.delete(a)});return o.set(a,h),h}function yn(n,o){let s=lt(n);return Mt(n.textures,s.textureInFlight,s.attemptedTextures,o,Va[o])}function hn(n,o){let s=lt(n);return Mt(n.props,s.propInFlight,s.attemptedProps,o,Ka[o])}async function vn(n){if(Wa(n.bg))return n.bg;let o=await dt(n,Ua);return o&&(n.bg=o),n.bg}function xn(){return{bg:new Image,stageBgs:{},textures:{},sprites:{},spriteFlashes:{},props:{},portraits:{...gn},ready:!1,loadedCount:0,totalCount:0}}async function Sn(n,o){let s=qa[o];if(!s){let c=new Image;return n.sprites[o]=c,n.spriteFlashes[o]=Fa(c),c}let a=lt(n);return Mt(n.sprites,a.spriteInFlight,a.attemptedSprites,o,s,(c,g)=>{(!g||!n.spriteFlashes[o])&&(n.spriteFlashes[o]=Fa(c))})}async function dt(n,o){if(!o)return null;let s=lt(n);return Mt(n.stageBgs,s.stageInFlight,s.attemptedStages,o,o)}async function Ga(n){let o=xn(),s=Object.keys(Va),a=Object.keys(qa),c=Object.keys(Ka);o.totalCount=1+Na.length+s.length+a.length+c.length;let g=lt(o),u=[];u.push(vn(o).then(()=>{it(o,g,`bg:${Ua}`,n)}));for(let b of Na)u.push(dt(o,b).then(()=>{it(o,g,`stage:${b}`,n)}));for(let b of s)u.push(yn(o,b).then(()=>{it(o,g,`tex:${b}`,n)}));for(let b of a)u.push(Sn(o,b).then(()=>{it(o,g,`sprite:${b}`,n)}));for(let b of c)u.push(hn(o,b).then(()=>{it(o,g,`prop:${b}`,n)}));return await Promise.all(u),o.ready=!0,o}function Qt(n,o,s,a){let c=n*o.dzV,g=o.elevOffsets?.[n]??0,u=s!==void 0&&a!==void 0?o.tileHeightOffsets?.[`${Math.round(s)},${Math.round(a)}`]??0:0;return c+g+u}function Oe(n,o,s,a){let g=(n.fitMode??"cover")==="contain"?Math.min(a,s/n.imageAspect):Math.max(s/n.imageAspect,a),u=n.floorScale??1,b=g*n.imageAspect*u*o.zoom,h=g*u*o.zoom,w=(n.floorOffsetX??0)*s,f=(n.floorOffsetY??0)*a;return{x:(s-b)/2+w+o.panX,y:(a-h)/2+f+o.panY,w:b,h}}function Se(n,o,s,a,c,g=!0,u){let b=a.originU+n*a.vxU+o*a.vyU,h=u!==void 0?s*a.dzV+u:g?Qt(s,a,n,o):Qt(s,a),w=a.originV+n*a.vxV+o*a.vyV+h,f=a.vxU*c.w,M=a.vxV*c.h,A=a.vyU*c.w,j=a.vyV*c.h,S=Math.abs(f-A),B=Math.abs(M+j),i=Math.abs(a.dzV*c.h);return{sx:c.x+b*c.w,sy:c.y+w*c.h,tw:S,th:B,eh:i}}function Ze(n,o,s,a,c,g){let u=g!==void 0?s*a.dzV+g:Qt(s,a,n,o),b=(h,w)=>{let f=a.originU+h*a.vxU+w*a.vyU,M=a.originV+h*a.vxV+w*a.vyV+u;return{x:c.x+f*c.w,y:c.y+M*c.h}};return[b(n-.5,o-.5),b(n+.5,o-.5),b(n+.5,o+.5),b(n-.5,o+.5)]}function kn(n,o,s){let a=0,c=0;for(let g=0;g<4;g++){let u=s[g],b=s[(g+1)%4],h=(b.x-u.x)*(o-u.y)-(b.y-u.y)*(n-u.x);h>=0&&a++,h<=0&&c++}return a===4||c===4}function Ja(n,o,s,a,c,g){for(let u=(s-1)*2;u>=0;u--)for(let b=s-1;b>=0;b--){let h=u-b;if(h<0||h>=s)continue;let w=g(b,h);if(w<0)continue;let f=Ze(b,h,w,a,c);if(kn(n,o,f))return{x:b,y:h}}return null}var Ya="juno-shared-ui-css",wn=`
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
`;function Za(){if(typeof document>"u"||document.getElementById(Ya))return;let n=document.createElement("style");n.id=Ya,n.textContent=wn,document.head.appendChild(n)}var Tn="juno-stage-editor-css-";function Xa(n){Za();let o=`${Tn}${n}`;if(document.getElementById(o))return;let s=`#${n}`,a=`
${s} {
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
${s} * { box-sizing: border-box; }
${s} .hidden { display: none !important; }
${s} .app {
  display: grid;
  grid-template-rows: 54px minmax(0, 1fr) 32px;
  grid-template-columns: 356px minmax(0, 1fr);
  width: 100%;
  height: 100%;
  overflow: hidden;
  background: var(--bg);
}

/* Top Bar (Tactics Ogre: Reborn Bronze & Slate Ribbon) */
${s} .topbar {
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
${s} .tb-group { display: flex; align-items: center; gap: 4px; flex-wrap: nowrap; min-width: 0; }
${s} .brand { display: flex; align-items: center; gap: 7px; padding-right: 4px; }
${s} .brand-mark {
  width: 24px; height: 24px; border-radius: 6px;
  background: linear-gradient(135deg, #fde68a, #b45309);
  color: #151218;
  font-family: Georgia, "Cinzel", serif; font-weight: 900; font-size: 13px;
  display: grid; place-items: center;
  box-shadow: 0 2px 8px rgba(217, 119, 6, 0.35);
}
${s} .brand h1 {
  margin: 0;
  font-family: Georgia, "Cinzel", serif;
  font-size: 12px;
  color: #fbe9bb;
  letter-spacing: 0.03em;
  white-space: nowrap;
}

${s} .btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 5px;
  border-radius: 8px; border: 1px solid var(--border);
  background: linear-gradient(155deg, rgba(30, 39, 60, 0.95), rgba(15, 20, 34, 0.98));
  color: var(--text);
  font-family: inherit; font-weight: 600; font-size: 11.4px;
  padding: 5px 10px; cursor: pointer; white-space: nowrap; text-decoration: none;
  transition: filter 0.12s, border-color 0.12s, transform 0.08s;
}
${s} .btn:hover { filter: brightness(1.14); border-color: var(--gold-bright); }
${s} .btn:active { transform: translateY(1px); }
${s} .btn-sm { padding: 4px 7px; font-size: 10.5px; }
${s} .btn-xs { padding: 3px 6.5px; font-size: 10.4px; border-radius: 6px; }
${s} .btn-gold {
  background: linear-gradient(110deg, #fae094 0%, #dca133 48%, #fff3c2 55%, #b87a14 100%);
  color: #16121a; border-color: #fef3c7; font-weight: 800;
}
${s} .btn-flow {
  border-color: rgba(56, 189, 248, 0.72);
  background: linear-gradient(145deg, rgba(14, 72, 112, 0.9), rgba(12, 29, 50, 0.96));
  color: #e0f2fe;
}
${s} .btn-danger {
  border-color: rgba(248, 113, 113, 0.45); color: #fecaca;
  background: linear-gradient(145deg, rgba(127, 29, 29, 0.56), rgba(69, 14, 14, 0.8));
}

${s} .coord-pill {
  padding: 2px 7px; border-radius: 999px; background: #0c1220;
  border: 1px solid var(--border); font-size: 10.5px; font-weight: 700;
  color: #fde68a; font-variant-numeric: tabular-nums;
  min-width: 72px; text-align: center; flex-shrink: 0;
}
${s} .disk-pill {
  padding: 2px 7px; border-radius: 999px; font-size: 10px; font-weight: 700;
  border: 1px solid var(--border-soft); background: #0c1220; white-space: nowrap;
  flex-shrink: 0;
}
${s} .disk-pill.online {
  border-color: rgba(52, 211, 153, 0.65); background: rgba(16, 185, 129, 0.14); color: #a7f3d0;
}
${s} .disk-pill.local {
  border-color: rgba(251, 191, 36, 0.52); background: rgba(245, 158, 11, 0.12); color: #fde68a;
}

/* Left Sidebar */
${s} .sidebar {
  grid-row: 2; grid-column: 1;
  background: var(--panel);
  border-right: 1px solid var(--border);
  display: flex; flex-direction: column;
  min-height: 0; overflow: hidden;
}
${s} .tabs {
  display: grid; grid-template-columns: repeat(5, 1fr); gap: 3px;
  padding: 6px 7px; background: #0c111e; border-bottom: 1px solid var(--border);
  flex-shrink: 0;
}
${s} .tab-btn {
  display: flex; flex-direction: column; align-items: center; gap: 2px;
  padding: 6px 3px; border-radius: 8px;
  border: 1px solid transparent; background: transparent;
  color: var(--muted); font-size: 10px; font-weight: 700; cursor: pointer;
}
${s} .tab-btn .t-ico { font-size: 14px; line-height: 1; }
${s} .tab-btn:hover { background: rgba(255, 255, 255, 0.05); color: var(--text); }
${s} .tab-btn.active {
  background: linear-gradient(180deg, rgba(229, 195, 125, 0.2), rgba(229, 195, 125, 0.06));
  border-color: var(--gold); color: var(--gold-bright);
}

${s} .tab-scroll {
  flex: 1; min-height: 0; overflow-y: auto;
  padding: 9px; display: flex; flex-direction: column; gap: 9px;
}
${s} .tab-scroll::-webkit-scrollbar { width: 6px; }
${s} .tab-scroll::-webkit-scrollbar-thumb { background: rgba(223, 195, 125, 0.35); border-radius: 99px; }

${s} .card {
  background: var(--card); border: 1px solid var(--border-soft);
  border-radius: 10px; padding: 9px 10px; display: flex; flex-direction: column; gap: 7px;
}
${s} .card.highlight { border-color: var(--gold); background: var(--card-2); }
${s} .card-head { display: flex; align-items: center; justify-content: space-between; gap: 6px; }
${s} .card h3 {
  margin: 0; font-family: Georgia, serif; font-size: 10.6px; letter-spacing: 0.06em; text-transform: uppercase;
  color: #ebd091; font-weight: 800;
}
${s} .hint { font-size: 10.3px; color: var(--muted); line-height: 1.38; }

${s} .row { display: flex; align-items: center; gap: 6px; }
${s} .row-between { display: flex; align-items: center; justify-content: space-between; gap: 6px; }
${s} .field { display: flex; flex-direction: column; gap: 3px; flex: 1; min-width: 0; }
${s} .field label { font-size: 10.2px; color: var(--muted); font-weight: 600; }

${s} .txt-inp, ${s} .num-inp, ${s} .sel-inp {
  width: 100%; background: #0c1220; border: 1px solid var(--border-soft);
  border-radius: 6px; color: var(--text); padding: 5px 7px; font-size: 11.4px;
  font-family: inherit;
}
${s} .txt-inp:focus, ${s} .num-inp:focus, ${s} .sel-inp:focus { outline: none; border-color: var(--gold); }
${s} input[type="range"] { width: 100%; accent-color: #eab308; cursor: pointer; margin: 0; }

${s} .thumb-wrap {
  position: relative; height: 74px; border-radius: 8px; overflow: hidden;
  border: 1px solid var(--border-soft);
  background: repeating-conic-gradient(#1b2538 0% 25%, #121a28 0% 50%) 0 0 / 16px 16px;
}
${s} .thumb-wrap img { width: 100%; height: 100%; object-fit: contain; display: block; }
${s} .ro-grid {
  display: grid; grid-template-columns: repeat(4, 1fr); gap: 5px;
  background: #0d1322; border-radius: 7px; padding: 6px; text-align: center;
  font-size: 10.4px; font-variant-numeric: tabular-nums;
}
${s} .ro-grid span { display: block; font-size: 9.2px; color: var(--muted); }
${s} .ro-grid strong { color: #fef08a; font-size: 11.5px; }

/* Tools & Brush */
${s} .tool-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 5px; }
${s} .tool-grid-2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 5px; }
${s} .tool-btn {
  display: flex; align-items: center; justify-content: center; gap: 4px;
  padding: 6px 5px; border-radius: 7px; border: 1px solid var(--border-soft);
  background: #121a2a; color: #dbe7f5; font-size: 10.8px; font-weight: 600; cursor: pointer;
}
${s} .tool-btn:hover { border-color: var(--gold); }
${s} .tool-btn.active {
  background: linear-gradient(135deg, rgba(234, 179, 8, 0.25), rgba(180, 83, 9, 0.25));
  border-color: var(--gold-bright); color: #fef08a;
}

${s} .brush-chips { display: flex; gap: 4px; flex: 1; }
${s} .chip-btn {
  flex: 1; padding: 4px 4px; border-radius: 6px;
  border: 1px solid var(--border-soft); background: #121a2a; color: #cbd5e1;
  font-size: 10.5px; font-weight: 700; cursor: pointer; text-align: center;
}
${s} .chip-btn:hover { border-color: var(--gold); }
${s} .chip-btn.active { background: rgba(234, 179, 8, 0.22); border-color: #fef08a; color: #fef08a; }

/* Calibration Rows */
${s} .cal-row {
  display: grid; grid-template-columns: 72px minmax(0, 1fr) 74px 46px;
  align-items: center; gap: 5px; font-size: 10.6px;
}
${s} .cal-row .cal-lbl { color: #cbd5e1; font-weight: 600; }
${s} .cal-row .num-inp { padding: 3px 5px; font-size: 10.8px; font-variant-numeric: tabular-nums; }
${s} .nudge-pair { display: flex; gap: 2px; }
${s} .nudge-btn {
  width: 21px; height: 22px; padding: 0; border-radius: 5px;
  border: 1px solid var(--border-soft); background: #1c283e; color: var(--text);
  font-weight: 800; cursor: pointer; font-size: 11px;
}
${s} .nudge-btn:hover { border-color: var(--gold); color: var(--gold-bright); }

/* Layers */
${s} .layers-list { display: flex; flex-direction: column; gap: 5px; max-height: 230px; overflow-y: auto; }
${s} .layer-item {
  display: grid; grid-template-columns: 14px 12px minmax(0, 1fr) auto; align-items: center; gap: 6px;
  padding: 5px 6px; border-radius: 8px;
  border: 1px solid var(--border-soft); background: #121b2b; cursor: pointer;
  position: relative; transition: border-color 0.12s, background 0.12s, opacity 0.12s;
}
${s} .layer-item.dragging { opacity: 0.42; border-style: dashed; border-color: var(--gold-bright); }
${s} .layer-item.drop-above { box-shadow: 0 -2px 0 0 #fef08a; }
${s} .layer-item.drop-below { box-shadow: 0 2px 0 0 #fef08a; }
${s} .drag-grip { cursor: grab; color: rgba(236, 201, 116, 0.65); font-size: 12px; line-height: 1; text-align: center; user-select: none; }
${s} .layer-item.active { background: linear-gradient(90deg, rgba(236, 201, 116, 0.18), rgba(28, 40, 62, 0.96)); border-color: var(--gold-bright); }
${s} .layer-item.locked { opacity: 0.78; }
${s} .layer-item.hidden-layer { opacity: 0.50; }
${s} .layer-color { width: 12px; height: 28px; border-radius: 4px; border: 1px solid rgba(255, 255, 255, 0.28); }
${s} .layer-mid { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
${s} .layer-top { display: flex; align-items: center; gap: 5px; }
${s} .layer-lvl { font-size: 9.8px; font-weight: 800; color: #fde68a; background: rgba(15, 23, 42, 0.9); padding: 1px 5px; border-radius: 4px; flex-shrink: 0; }
${s} .layer-name-inp {
  background: transparent; border: 1px solid transparent; border-radius: 4px;
  color: var(--text); font-weight: 700; font-size: 11px; padding: 1px 3px; width: 100%; min-width: 0;
}
${s} .layer-name-inp:focus { outline: none; background: #0d1422; border-color: var(--gold); }
${s} .layer-sub { font-size: 9.8px; color: var(--muted); font-variant-numeric: tabular-nums; }
${s} .layer-actions { display: flex; align-items: center; gap: 3px; }
${s} .icon-btn {
  width: 24px; height: 24px; padding: 0; border-radius: 6px;
  border: 1px solid var(--border-soft); background: #192438;
  color: #dbe7f5; font-size: 11.5px; cursor: pointer;
  display: inline-flex; align-items: center; justify-content: center;
}
${s} .icon-btn.on { background: rgba(234, 179, 8, 0.26); border-color: #fde047; color: #fef08a; }
${s} .icon-btn.off { opacity: 0.45; }
${s} .icon-btn.del:hover { border-color: #f87171; color: #fecaca; }

${s} .active-layer-bar {
  background: #101827; border: 1px solid rgba(223, 195, 125, 0.26);
  border-radius: 8px; padding: 7px 8px; display: flex; flex-direction: column; gap: 6px;
}
${s} .toggle-inline { display: inline-flex; align-items: center; gap: 4px; font-size: 10.5px; color: #dbe7f5; cursor: pointer; }

/* Entity Filter & Search */
${s} .ent-search-row { display: flex; align-items: center; gap: 5px; }
${s} .ent-search-inp {
  flex: 1; min-width: 0; padding: 5px 8px; border-radius: 6px;
  border: 1px solid var(--border-soft); background: #0d1422; color: var(--text);
  font-size: 11px;
}
${s} .ent-search-inp:focus { outline: none; border-color: var(--gold); }
${s} .ent-filter-bar { display: flex; flex-wrap: wrap; gap: 4px; }
${s} .ent-chip {
  padding: 3px 7px; border-radius: 999px; border: 1px solid var(--border-soft);
  background: #121b2b; color: var(--muted); font-size: 10px; font-weight: 700; cursor: pointer;
  transition: border-color 0.12s, background 0.12s, color 0.12s;
}
${s} .ent-chip:hover { border-color: var(--gold); color: var(--text); }
${s} .ent-chip.active {
  background: rgba(236, 201, 116, 0.22); border-color: var(--gold-bright); color: #fef08a;
}
${s} .ent-filter-empty { font-size: 10.6px; color: var(--muted); margin: 4px 0 0; text-align: center; }

/* Spawns List */
${s} .spawns-list { display: flex; flex-direction: column; gap: 5px; max-height: 220px; overflow-y: auto; }
${s} .spawn-row {
  display: flex; align-items: center; gap: 7px; padding: 5px 7px;
  border-radius: 7px; background: #121b2b; border: 1px solid var(--border-soft); cursor: pointer;
}
${s} .spawn-row:hover { border-color: var(--gold); }
${s} .spawn-row.enemy { border-color: rgba(239, 68, 68, 0.36); }
${s} .spawn-row img { width: 26px; height: 26px; border-radius: 5px; object-fit: cover; }
${s} .sr-meta { flex: 1; display: flex; flex-direction: column; font-size: 10.4px; min-width: 0; }
${s} .sr-meta span { color: var(--muted); }
${s} .sr-del { border: none; background: transparent; color: #fca5a5; cursor: pointer; font-weight: 800; padding: 2px 5px; }

/* Canvas Center */
${s} .canvas-wrap { position: relative; overflow: hidden; background: #0c1220; grid-row: 2; grid-column: 2; }
${s} #editorCanvas { display: block; width: 100%; height: 100%; cursor: crosshair; touch-action: none; }
${s} .view-bar {
  position: absolute; bottom: 12px; left: 50%; transform: translateX(-50%);
  display: flex; align-items: center; gap: 9px; flex-wrap: nowrap;
  padding: 6px 13px; border-radius: 999px;
  background: rgba(14, 20, 34, 0.92); border: 1px solid var(--border);
  backdrop-filter: blur(8px); font-size: 10.8px; white-space: nowrap;
}
${s} .view-bar label { display: inline-flex; align-items: center; gap: 4px; cursor: pointer; color: #e2e8f0; }
${s} .canvas-badge {
  position: absolute; top: 12px; left: 12px;
  padding: 5px 11px; border-radius: 999px;
  background: rgba(14, 20, 34, 0.88); border: 1px solid var(--border);
  font-size: 10.8px; color: #fde68a; pointer-events: none;
}
${s} #editorToast {
  position: absolute; top: 12px; left: 50%; transform: translateX(-50%);
  padding: 6px 14px; border-radius: 999px; font-size: 11.4px; font-weight: 700;
  background: rgba(20, 29, 48, 0.96); border: 1px solid var(--gold); color: #fef08a;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.45); z-index: 10; pointer-events: none; white-space: nowrap;
}
${s} #editorToast.err { border-color: #ef4444; color: #fecaca; }

/* Validation Footer */
${s} .footer {
  grid-column: 1 / -1; grid-row: 3;
  display: flex; align-items: center; justify-content: space-between; gap: 10px;
  padding: 0 14px; background: #101626; border-top: 1px solid var(--border); font-size: 10.8px;
}
${s} .val-pills { display: flex; align-items: center; gap: 7px; flex-wrap: nowrap; overflow: hidden; }
${s} .val-pill { padding: 2px 9px; border-radius: 999px; background: #1e293b; color: #e2e8f0; border: 1px solid var(--border-soft); white-space: nowrap; }
${s} .val-pill.ok { background: rgba(16, 185, 129, 0.16); border-color: rgba(110, 231, 183, 0.6); color: #a7f3d0; }
${s} .val-pill.warn { background: rgba(245, 158, 11, 0.18); border-color: rgba(252, 211, 77, 0.65); color: #fde68a; }
${s} .val-pill.err { background: rgba(239, 68, 68, 0.2); border-color: rgba(248, 113, 113, 0.7); color: #fecaca; }
`,c=document.createElement("style");c.id=o,c.textContent=a,document.head.appendChild(c)}function Qa(n){return`
  <div class="app">
    <header class="topbar">
      <div class="tb-group">
        ${n?'<button id="editorBackBtn" type="button" class="btn btn-sm" title="Voltar ao Jogo">\u2190 Jogo</button>':'<a id="editorBackLink" href="./index.html" class="btn btn-sm">\u2190 Jogo</a>'}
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
        ${n?'<button id="sendToFlowBtn" type="button" class="btn btn-flow btn-sm" title="Salvar fase e posicionar no Fluxograma / Mapa">\u25C8 Fluxo</button>':""}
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
  `}var Bt=15,ta=[[248,206,76],[76,204,250],[108,232,134],[244,152,86],[224,124,240],[248,113,133],[129,140,248],[45,212,191]];function En(n,o,s){let a=(1-Math.abs(2*s-1))*o,c=(n%360+360)%360/60,g=a*(1-Math.abs(c%2-1)),u=0,b=0,h=0;c<1?(u=a,b=g):c<2?(u=g,b=a):c<3?(b=a,h=g):c<4?(b=g,h=a):c<5?(u=g,h=a):(u=a,h=g);let w=s-a/2;return[Math.round((u+w)*255),Math.round((b+w)*255),Math.round((h+w)*255)]}function In(n){return n>=0&&n<ta.length?ta[n]:En(n*137.5,.78,.64)}function ea(n,o=1){return`rgba(${n[0]}, ${n[1]}, ${n[2]}, ${o})`}function en(n,o,s){let a=0,c=0;for(let g=0;g<4;g++){let u=s[g],b=s[(g+1)%4],h=(b.x-u.x)*(o-u.y)-(b.y-u.y)*(n-u.x);h>=0&&a++,h<=0&&c++}return a===4||c===4}function Mn(n,o,s=.14){n.beginPath();for(let a=0;a<4;a++){let c=o[(a+3)%4],g=o[a],u=o[(a+1)%4],b=g.x+(c.x-g.x)*s,h=g.y+(c.y-g.y)*s,w=g.x+(u.x-g.x)*s,f=g.y+(u.y-g.y)*s;a===0?n.moveTo(b,h):n.lineTo(b,h),n.quadraticCurveTo(g.x,g.y,w,f)}n.closePath()}function Lt(n){return String(n??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Ht(n){let o=F(n);return o.paintedBackdrop&&!o.paintedBackdrop.imageUrl?.trim()&&delete o.paintedBackdrop,o}function ue(n,o,s){document.activeElement!==n&&(n.value=String(Number(o.toFixed(s))))}function ke(n){n.paintedBackdrop?(n.paintedBackdrop.elevOffsets=n.paintedBackdrop.elevOffsets??{},n.paintedBackdrop.tileHeightOffsets=n.paintedBackdrop.tileHeightOffsets??{},n.paintedBackdrop.fitMode=n.paintedBackdrop.fitMode??"cover",n.paintedBackdrop.floorScale=n.paintedBackdrop.floorScale??1,n.paintedBackdrop.floorOffsetX=n.paintedBackdrop.floorOffsetX??0,n.paintedBackdrop.floorOffsetY=n.paintedBackdrop.floorOffsetY??0,n.paintedBackdrop.floorOpacity=n.paintedBackdrop.floorOpacity??1):n.paintedBackdrop={imageUrl:"",imageAspect:16/9,originU:.5,originV:.25,vxU:.042,vxV:.028,vyU:-.042,vyV:.028,dzV:-.075,fitMode:"contain",floorScale:.92,floorOffsetX:0,floorOffsetY:0,floorOpacity:1,elevOffsets:{},tileHeightOffsets:{}},n.skyBackgroundUrl||(n.skyBackgroundUrl="./assets/bg/sky-clouds-juno.jpg"),n.blockedTiles||(n.blockedTiles=[]),n.floorNames||(n.floorNames={}),Ye(n),$a(n),V(n)}function tn(n,o=1600,s=!0){return new Promise((a,c)=>{let g=new FileReader;g.onerror=()=>c(new Error("Falha ao ler arquivo.")),g.onload=()=>{let u=new Image;u.onerror=()=>c(new Error("Imagem inv\xE1lida.")),u.onload=()=>{let b=Math.min(1,o/Math.max(u.naturalWidth,u.naturalHeight)),h=Math.max(1,Math.round(u.naturalWidth*b)),w=Math.max(1,Math.round(u.naturalHeight*b)),f=document.createElement("canvas");f.width=h,f.height=w;let M=f.getContext("2d");if(!M){a({dataUrl:String(g.result),aspect:u.naturalWidth/u.naturalHeight});return}M.drawImage(u,0,0,h,w);let j=(s||n.type==="image/png"?"image/png":"image/jpeg")==="image/png"?f.toDataURL("image/png"):f.toDataURL("image/jpeg",.88);a({dataUrl:j,aspect:h/w})},u.src=String(g.result)},g.readAsDataURL(n)})}var an=[{key:"originU",label:"Origem U",min:-.2,max:1.2,step:5e-4,digits:4},{key:"originV",label:"Origem V",min:-.2,max:1.2,step:5e-4,digits:4},{key:"vxU",label:"Eixo X.u",min:.005,max:.16,step:2e-4,digits:4},{key:"vxV",label:"Eixo X.v",min:-.1,max:.1,step:2e-4,digits:4},{key:"vyU",label:"Eixo Y.u",min:-.16,max:.04,step:2e-4,digits:4},{key:"vyV",label:"Eixo Y.v",min:-.1,max:.1,step:2e-4,digits:4},{key:"dzV",label:"Altura Z",min:-.3,max:-.005,step:5e-4,digits:4},{key:"imageAspect",label:"Aspect",min:.4,max:3.2,step:.001,digits:3}],Bn={images:"\u{1F5BC} Modo Imagens",calibrate:"\u{1F4D0} Modo Calibra\xE7\xE3o 3D",tiles:"\u{1F9F1} Modo Layers Independentes",terrain:"\u26F0 Modo Terreno",entities:"\u2694 Modo Entidades"},Ln={calibrate:"tile-select",tiles:"tile-add",terrain:"terr-stone",entities:"prop-crate"};async function Hn(n){let o=n?.root??document.body,s=n?.hostId||o.id||"junoStageEditorRoot";o.id||(o.id=s),Xa(s),o.innerHTML=Qa(!!n?.onBack);let a=e=>o.querySelector(`#${e}`)??document.getElementById(e),c=e=>o.querySelectorAll(e),g=!0,u=!1,b=!1,h=0,w=a("editorCanvas"),f=w.getContext("2d"),M=await Ga(),A=[],j=!1,S=await Zt();A=S.stages,j=S.diskAvailable;let B="builtin:0",i=F(ye[0]);function Y(){let e=a("diskBadge");j?(e.className="disk-pill online",e.textContent="\u25CF Projeto",e.title='Conectado ao servidor local \u2014 "Salvar" grava diretamente em assets/stages/*.json'):(e.className="disk-pill local",e.textContent="\u25CF Local",e.title='Modo navegador (localStorage). Rode "npm run dev" para gravar direto em assets/stages/*.json')}Y();function Be(){let e=Da();if(e){if(e.startsWith("project:")){let r=e.slice(8),l=A.find(d=>d.id===r);if(l)return{stage:F(l),ref:e}}else if(e.startsWith("custom:")){let r=e.slice(7),l=ze().find(d=>d.id===r);if(l)return{stage:F(l),ref:e}}else if(e.startsWith("builtin:")){let r=Number(e.slice(8));if(ye[r])return{stage:F(ye[r]),ref:e}}else if(e==="draft"){let r=It();if(r)return{stage:F(r),ref:"draft"}}}let t=It();return t?{stage:F(t),ref:"draft"}:A.length>0?{stage:F(A[0]),ref:`project:${A[0].id}`}:{stage:F(ye[0]),ref:"builtin:0"}}let he=Be();i=he.stage,B=he.ref,ke(i);let Re=[],me=[],N="images",E="tile-add",z=i.layers[i.layers.length-1]?.id??i.layers[0].id,ve=1,we="square",Xe=.001,aa="N",Ct="W",$t=2,Fe=2,Qe=!1,ct="exact",C=null,ee=null,Z=null,et=null,na=0,Pt="cronicas-de-juno-perspective-clipboard-v1",At=null;try{At=localStorage.getItem(Pt)}catch{}let pt=null,Ue=null,ut=!1,P={wireframe:!0,elevColors:!0,skirts3D:!0,showBg:!0,showEntities:!0,showHandles:!1,ghostGrid:!0,soloFloor:!1,dimInactive:!0,gridOpacity:.78,axisSpan:4},G={zoom:1,panX:0,panY:0,rotation:0,tileW:64,tileH:32,elevH:20},tt=1,re=900,se=600,Ot=null;function R(e,t=!1){let r=a("editorToast");r.textContent=e,r.classList.toggle("err",t),r.classList.remove("hidden"),Ot!==null&&window.clearTimeout(Ot),Ot=window.setTimeout(()=>r.classList.add("hidden"),2800)}function U(e){let t=performance.now();t-na<900||(na=t,R(`"${e}" est\xE1 travada \u{1F512}`,!0))}function W(){return Ye(i)}function J(){let e=W(),t=e.find(r=>r.id===z);return t||(t=e[0],z=t.id),t}function xe(e){return W().find(t=>t.id===e)}function mt(e){let t=Math.max(0,W().indexOf(e));return In(e.elev>=0&&t<ta.length?e.elev:t)}function oa(e,t,r){return We(Q(e,t),Le(e,t),i.paintedBackdrop?.dzV,r)}function Ve(){let e=a("canvasWrap");tt=Math.min(2,window.devicePixelRatio||1),re=e.clientWidth||800,se=e.clientHeight||600,w.width=Math.floor(re*tt),w.height=Math.floor(se*tt),f.setTransform(tt,0,0,tt,0,0)}function D(){Re.push(JSON.stringify(i)),Re.length>50&&Re.shift(),me=[]}function H(){b=!0,V(i);let e=Jt(i);a("autosaveStatus").textContent=e.ok?"Rascunho salvo":"\u26A0 Exporte ou salve em disco"}function ra(e=140){b=!0,pt!==null&&window.clearTimeout(pt),pt=window.setTimeout(()=>{pt=null,H()},e)}async function ie(){i.skyBackgroundUrl&&await dt(M,i.skyBackgroundUrl).catch(()=>null),i.paintedBackdrop?.imageUrl&&await dt(M,i.paintedBackdrop.imageUrl).catch(()=>null)}function Rt(){let e=a("stagePicker");e.innerHTML="";let t=(p,m)=>{if(m.length===0)return;let y=document.createElement("optgroup");y.label=p;for(let T of m){let v=document.createElement("option");v.value=T.value,v.textContent=T.text,y.appendChild(v)}e.appendChild(y)};t("Salvas no Projeto (assets/stages/)",A.map(p=>({value:`project:${p.id}`,text:`\u{1F4BE} ${p.name}`})));let r=new Set(A.map(p=>p.id)),l=ze().filter(p=>!r.has(p.id));t("Salvas no Navegador",l.map(p=>({value:`custom:${p.id}`,text:`\u2605 ${p.name}`}))),t("Fases do Jogo",ye.map((p,m)=>({value:`builtin:${m}`,text:`Fase ${p.number}: ${p.name}`}))),t("Rascunho",[{value:"draft",text:"\u{1F4DD} Rascunho Atual"}]),Array.from(e.options).some(p=>p.value===B)&&(e.value=B);let d=B.startsWith("project:")||B.startsWith("custom:");a("delStageBtn").classList.toggle("hidden",!d)}function qe(e,t){return e<0||t<0||e>=i.gridSize||t>=i.gridSize?-1:i.elevMap[t]?.[e]??-1}function Dt(e){return P.soloFloor?e.id===z:e.visible!==!1}function sa(e,t){let r=i.gridSize,l=[];if(ve===1)return e>=0&&t>=0&&e<r&&t<r&&l.push({x:e,y:t}),l;if(ve===2){for(let p=0;p<=1;p++)for(let m=0;m<=1;m++){let y=e+m,T=t+p;y>=0&&T>=0&&y<r&&T<r&&l.push({x:y,y:T})}return l}let d=Math.floor(ve/2);for(let p=-d;p<=d;p++)for(let m=-d;m<=d;m++){if(we==="diamond"&&Math.abs(m)+Math.abs(p)>d)continue;let y=e+m,T=t+p;y>=0&&T>=0&&y<r&&T<r&&l.push({x:y,y:T})}return l}function at(e,t,r){let l=i.paintedBackdrop,d=Oe(l,G,re,se),p=W(),m=i.gridSize,y=new Map;p.forEach((T,v)=>{if(r){if(T.id!==r)return}else if(!Dt(T))return;for(let I of Object.values(T.tiles)){let $=I.x+I.y;y.has($)||y.set($,[]),y.get($).push({layer:T,tile:I,score:oa(T,I,v)})}});for(let T=(m-1)*2;T>=0;T--){let v=y.get(T);if(v){v.sort((I,$)=>$.score-I.score);for(let I of v){let $=Q(I.layer,I.tile),k=Le(I.layer,I.tile),x=Ze(I.tile.x,I.tile.y,$,l,d,k);if(en(e,t,x))return{layerId:I.layer.id,x:I.tile.x,y:I.tile.y}}}}return null}function nn(e,t){let r=J(),l=at(e,t,r.id);if(l)return{x:l.x,y:l.y};let d=i.paintedBackdrop,p=Oe(d,G,re,se),m=r.offsetZ??0,y=i.gridSize;for(let T=(y-1)*2;T>=0;T--)for(let v=y-1;v>=0;v--){let I=T-v;if(I<0||I>=y)continue;let $=Ze(v,I,r.elev,d,p,m);if(en(e,t,$))return{x:v,y:I}}return null}function _t(e,t){if(N==="entities"&&(E.startsWith("prop-")||E.startsWith("spawn-")||E.startsWith("deploy-"))){if(ct==="active-layer"){let T=at(e,t,J().id);return{coord:T?{x:T.x,y:T.y}:null,ref:T}}let y=at(e,t);return{coord:y?{x:y.x,y:y.y}:null,ref:y}}if(N==="tiles"&&E!=="tile-select"){let y=nn(e,t),T=J(),v=y&&T.tiles[`${y.x},${y.y}`]?{layerId:T.id,x:y.x,y:y.y}:null;return{coord:y,ref:v}}let l=at(e,t);if(l)return{coord:{x:l.x,y:l.y},ref:l};let d=i.paintedBackdrop,p=Oe(d,G,re,se);return{coord:Ja(e,t,i.gridSize,d,p,qe),ref:null}}function on(){let e=a("calControlsContainer");e.innerHTML="";for(let t of an){let r=document.createElement("div");r.className="cal-row",r.innerHTML=`
        <span class="cal-lbl">${t.label}</span>
        <input id="calR_${t.key}" type="range" min="${t.min}" max="${t.max}" step="${t.step}" />
        <input id="calN_${t.key}" type="number" min="${t.min-.5}" max="${t.max+.5}" step="${t.step}" class="num-inp" />
        <div class="nudge-pair">
          <button type="button" class="nudge-btn" data-dir="-1">\u2212</button>
          <button type="button" class="nudge-btn" data-dir="1">+</button>
        </div>
      `;let l=r.querySelector(`#calR_${t.key}`),d=r.querySelector(`#calN_${t.key}`),p=m=>{if(!Number.isFinite(m))return;let y=t.key==="imageAspect"?Math.max(.2,Math.min(5,m)):m;i.paintedBackdrop[t.key]=y,l.value=String(Math.max(t.min,Math.min(t.max,y))),ue(d,y,t.digits),Te(),H()};l.oninput=()=>p(Number(l.value)),d.oninput=()=>{let m=Number(d.value);Number.isFinite(m)&&p(m)},r.querySelectorAll(".nudge-btn").forEach(m=>{m.onclick=()=>{D(),p(i.paintedBackdrop[t.key]+Number(m.dataset.dir)*Xe),nt()}}),e.appendChild(r)}}function nt(){let e=i.paintedBackdrop;for(let t of an){let r=o.querySelector(`#calR_${t.key}`),l=o.querySelector(`#calN_${t.key}`);r&&(r.value=String(Math.max(t.min,Math.min(t.max,e[t.key])))),l&&ue(l,e[t.key],t.digits)}Te()}function Te(){let e=i.paintedBackdrop,t=Oe(e,G,re,se),r=Se(0,0,0,e,t,!1,0);a("roTileW").textContent=`${r.tw.toFixed(1)}px`,a("roTileH").textContent=`${r.th.toFixed(1)}px`,a("roElevH").textContent=`${r.eh.toFixed(1)}px`,a("roRatio").textContent=r.th>.1?(r.tw/r.th).toFixed(2):"\u2014"}function Ce(){let e=a("elevOffsetsContainer");e.innerHTML="";for(let t of W()){let r=mt(t),l=t.offsetZ??0,d=document.createElement("div");d.className="elev-off-row",d.innerHTML=`
        <span class="elev-badge" title="${Lt(t.name)}"><i class="swatch" style="background:${ea(r)}"></i>Z${t.elev}</span>
        <input type="range" min="-0.3" max="0.3" step="0.001" value="${l}" />
        <input type="number" min="-0.6" max="0.6" step="0.001" value="${Number(l.toFixed(3))}" class="num-inp" />
      `;let[p,m]=Array.from(d.querySelectorAll("input")),y=T=>{Number.isFinite(T)&&(t.offsetZ=T,p.value=String(Math.max(-.3,Math.min(.3,T))),ue(m,T,3),t.id===z&&ue(a("activeLayerZNum"),T,3),H())};p.oninput=()=>y(Number(p.value)),m.oninput=()=>y(Number(m.value)),e.appendChild(d)}}function q(){let e=a("layersList");e.innerHTML="";let t=W(),r=J(),l=new Map;for(let m of t)for(let y of Object.keys(m.tiles))l.set(y,(l.get(y)??0)+1);let d=[...t].reverse();for(let m of d){let y=mt(m),T=Object.keys(m.tiles).length,v=Object.keys(m.tiles).filter(L=>(l.get(L)??0)>1).length,I=m.id===r.id,$=m.visible===!1,k=!!m.locked,x=document.createElement("div");x.className=`layer-item ${I?"active":""} ${k?"locked":""} ${$?"hidden-layer":""} ${v>0?"overlapping-hint":""}`,x.draggable=!0,x.dataset.layerId=m.id,x.innerHTML=`
        <span class="drag-grip" title="Arraste para reordenar andar">\u22EE\u22EE</span>
        <div class="layer-color" style="background:${ea(y)}"></div>
        <div class="layer-mid">
          <div class="layer-top">
            <span class="layer-lvl">Z${m.elev}</span>
            <input type="text" class="layer-name-inp" value="${Lt(m.name)}" />
          </div>
          <span class="layer-sub">${T} tile${T===1?"":"s"}${v>0?` \u2022 ${v} sobrep.`:""}${k?" \u2022 travada":""}${$?" \u2022 oculta":""}</span>
        </div>
        <div class="layer-actions">
          <button type="button" class="icon-btn eye-btn ${$?"off":"on"}" title="${$?"Mostrar layer":"Ocultar layer"}">${$?"\u{1F6AB}":"\u{1F441}"}</button>
          <button type="button" class="icon-btn lock-btn ${k?"on":""}" title="${k?"Destravar layer":"Travar layer"}">${k?"\u{1F512}":"\u{1F513}"}</button>
          <button type="button" class="icon-btn del del-btn" title="Excluir layer">${Ue===m.id?"?":"\u{1F5D1}"}</button>
        </div>
      `,x.addEventListener("dragstart",L=>{et=m.id,x.classList.add("dragging"),L.dataTransfer&&(L.dataTransfer.effectAllowed="move",L.dataTransfer.setData("text/plain",m.id))}),x.addEventListener("dragend",()=>{et=null,e.querySelectorAll(".layer-item").forEach(L=>{L.classList.remove("dragging","drop-above","drop-below")})}),x.addEventListener("dragover",L=>{if(L.preventDefault(),!et||et===m.id)return;let _=x.getBoundingClientRect(),X=L.clientY<_.top+_.height/2;x.classList.toggle("drop-above",X),x.classList.toggle("drop-below",!X)}),x.addEventListener("dragleave",()=>{x.classList.remove("drop-above","drop-below")}),x.addEventListener("drop",L=>{L.preventDefault();let _=et||L.dataTransfer?.getData("text/plain");if(x.classList.remove("drop-above","drop-below"),!_||_===m.id)return;let X=x.getBoundingClientRect(),_e=L.clientY<X.top+X.height/2;D();let te=W(),de=te.findIndex(Ie=>Ie.id===_),ce=te.findIndex(Ie=>Ie.id===m.id);if(de<0||ce<0)return;let[Ee]=te.splice(de,1),Wt=te.findIndex(Ie=>Ie.id===m.id),oe=_e?Wt+1:Wt;te.splice(oe,0,Ee),rt(i),z=Ee.id,q(),Ce(),le(),$e(),fe(),H(),R(`"${Ee.name}" movida para o Andar Z${Ee.elev}!`)});let O=x.querySelector(".layer-name-inp");O.onclick=L=>L.stopPropagation(),O.oninput=()=>{m.name=O.value,m.id===z&&(a("activeLayerTitle").textContent=`${m.name} ativa`),H()},x.querySelector(".eye-btn").onclick=L=>{L.stopPropagation(),m.visible=$,q(),H()},x.querySelector(".lock-btn").onclick=L=>{L.stopPropagation(),m.locked=!k,q(),H()},x.querySelector(".del-btn").onclick=L=>{if(L.stopPropagation(),t.length<=1){R("Mantenha pelo menos 1 layer.",!0);return}if(k){U(m.name);return}if(Ue!==m.id){Ue=m.id,q(),R(`Clique novamente para excluir "${m.name}".`),window.setTimeout(()=>{Ue===m.id&&(Ue=null,q())},3e3);return}Ue=null,D(),i.layers=t.filter(_=>_.id!==m.id);for(let _ of Object.keys(i.props))Je(_)?.layerId===m.id&&delete i.props[_];for(let _ of i.spawns)_.layerId===m.id&&(_.layerId=void 0);rt(i),C?.layerId===m.id&&(C=null),z===m.id&&(z=i.layers[0].id),q(),Ce(),le(),$e(),fe(),H(),R(`Layer "${m.name}" removida \u2014 andares reindexados.`)},x.onclick=()=>{z=m.id,q()},e.appendChild(x)}a("activeLayerTitle").textContent=`${r.name} ativa`;let p=o.querySelector("#entActiveLayerInfo");p&&(p.textContent=ct==="active-layer"?`Colocando exclusivamente em "${r.name}" (Z${r.elev}).`:"Colocando no tile exato sob o mouse (qualquer andar vis\xEDvel)."),ue(a("activeLayerElevNum"),r.elev,0),ue(a("activeLayerZNum"),r.offsetZ??0,3),a("valFloors").textContent=`${t.length} layer${t.length===1?"":"s"}`}function K(){ke(i);let e=i.paintedBackdrop;a("metaName").value=i.name,a("metaSub").value=i.subtitle,a("metaId").value=i.id,a("metaTheme").value=i.theme;let t=document.getElementById("metaMusicTrack");t&&(t.value=i.musicTrack??""),a("metaTurnLimit").value=String(i.turnLimit),a("metaMaxDeploy").value=String(i.maxDeploy??3),a("gridSizeInput").value=String(i.gridSize);let r=a("bgThumb");i.skyBackgroundUrl?(r.src=i.skyBackgroundUrl,r.style.visibility="visible"):(r.removeAttribute("src"),r.style.visibility="hidden"),a("bgUrlInp").value=i.skyBackgroundUrl?.startsWith("data:")?"(upload local)":i.skyBackgroundUrl??"";let l=a("floorThumb");e.imageUrl?(l.src=e.imageUrl,l.style.visibility="visible"):(l.removeAttribute("src"),l.style.visibility="hidden"),a("floorUrlInp").value=e.imageUrl?.startsWith("data:")?"(upload local)":e.imageUrl??"",a("floorFit").value=e.fitMode??"cover";let d=e.floorScale??1,p=e.floorOffsetX??0,m=e.floorOffsetY??0,y=e.floorOpacity??1;a("floorScale").value=String(Math.max(.2,Math.min(2.2,d))),ue(a("floorScaleNum"),d*100,1),a("floorOffX").value=String(Math.max(-.5,Math.min(.5,p))),ue(a("floorOffXNum"),p,3),a("floorOffY").value=String(Math.max(-.5,Math.min(.5,m))),ue(a("floorOffYNum"),m,3),a("floorOpacity").value=String(y),ue(a("floorOpacityNum"),y*100,0),c("[data-grid-preset]").forEach(T=>{T.classList.toggle("active",Number(T.dataset.gridPreset)===i.gridSize)}),nt(),q(),Ce(),le(),$e(),fe(),Rt()}function le(){let e=a("calSelectedTileBox"),t=a("tileInspBody"),r=C?xe(C.layerId):void 0,l=C&&r?r.tiles[`${C.x},${C.y}`]:void 0;if(!C||!r||!l){a("calSelTileTitle").textContent="Nenhum tile selecionado",a("calSelTileOff").disabled=!0,a("calSelTileOffNum").disabled=!0,a("calSelTileReset").disabled=!0,e.classList.remove("highlight"),a("tileInspTitle").textContent='Clique com "\u2316 Selecionar" no mapa',t.classList.add("hidden");return}let d=Q(r,l),p=l.offsetZ??0,m=`(${l.x}, ${l.y}) \u2022 Z${d}`;a("calSelTileTitle").textContent=`${r.name} \u2014 ${m}`;let y=a("calSelTileOff"),T=a("calSelTileOffNum");y.disabled=!1,T.disabled=!1,y.value=String(Math.max(-.3,Math.min(.3,p))),ue(T,p,3),a("calSelTileReset").disabled=!1,e.classList.add("highlight"),a("tileInspTitle").textContent=m,a("inspLayerBadge").textContent=`Layer: ${r.name} (Z${r.elev})`,a("inspActivateLayerBtn").classList.toggle("hidden",r.id===z),t.classList.remove("hidden"),a("inspOffRange").disabled=!1,a("inspOffNum").disabled=!1,a("inspOffRange").value=String(Math.max(-.4,Math.min(.4,p))),ue(a("inspOffNum"),p,3),a("inspBlocked").checked=!!l.blocked,a("inspBlocked").disabled=!1}function $e(){let e=a("spawnsList");e.innerHTML="";for(let t of i.spawns){let r=ne(i,t.x,t.y,t.layerId),l=r?r.elev:qe(t.x,t.y),d=r?.layerName?` \u2022 ${r.layerName}`:"",p=document.createElement("div");p.className=`spawn-row ${t.team}`,p.innerHTML=`
        <img src="./assets/portraits/${t.sprite}.png" alt="${Lt(t.name)}" />
        <div class="sr-meta">
          <strong>${Lt(t.name)}${t.isBoss?" \u{1F451}":""} <span style="font-size:9.5px;color:#fde047">Nv ${t.lvl}</span></strong>
          <span>(${t.x}, ${t.y}) \u2022 Z${l}${d} \u2022 Salto ${t.jump} \u2022 ${t.facing}</span>
        </div>
        <button type="button" class="sr-lvl" data-op="-" title="Diminuir n\xEDvel" style="background:#1c283e;border:1px solid rgba(223,195,125,0.3);color:#fae3a2;border-radius:4px;padding:1px 5px;cursor:pointer">\u2212</button>
        <button type="button" class="sr-lvl" data-op="+" title="Aumentar n\xEDvel" style="background:#1c283e;border:1px solid rgba(223,195,125,0.3);color:#fae3a2;border-radius:4px;padding:1px 5px;cursor:pointer">+</button>
        <button type="button" class="sr-del" title="Remover">\u2715</button>
      `,p.querySelectorAll(".sr-lvl").forEach(m=>{m.onclick=y=>{y.stopPropagation(),D();let T=m.dataset.op==="+"?1:-1;t.lvl=Math.max(1,Math.min(20,t.lvl+T)),t.team==="enemy"&&(t.maxHp=Math.max(30,t.maxHp+T*14),typeof t.atk=="number"&&(t.atk=Math.max(1,t.atk+T*2)),typeof t.matk=="number"&&(t.matk=Math.max(1,t.matk+T*2)),typeof t.def=="number"&&(t.def=Math.max(0,t.def+T)),typeof t.mdef=="number"&&(t.mdef=Math.max(0,t.mdef+T))),$e(),H()}}),p.onclick=()=>{r?.layerId&&(C={layerId:r.layerId,x:t.x,y:t.y}),le()},p.querySelector(".sr-del").onclick=m=>{m.stopPropagation(),D(),i.spawns=i.spawns.filter(y=>y.id!==t.id),$e(),fe(),H()},e.appendChild(p)}}function fe(){V(i);let e=Aa(i);a("valTiles").textContent=`${e.walkableTiles} tiles`,a("valFloors").textContent=`${W().length} layer${W().length===1?"":"s"}`,a("valRing").textContent=`${e.ringoutEdgeTiles} bordas`,a("valHeroes").textContent=`${e.heroCount} her\xF3is`,a("valEnemies").textContent=`${e.enemyCount} inimigos`,a("valBarrels").textContent=`${e.barrelCount} ${e.barrelCount===1?"barril":"barris"}`;let t=a("valStatus"),r=[...e.errors.map(l=>`\u26D4 ${l}`),...e.warnings.map(l=>`\u26A0 ${l}`)];r.length===0?(t.className="val-pill ok",t.textContent="\u2713 Mapa v\xE1lido",t.title="Sem erros ou avisos."):(t.className=e.errors.length>0?"val-pill err":"val-pill warn",t.textContent=`${e.errors.length>0?"\u26D4":"\u26A0"} ${r.length} aviso(s)`,t.title=r.join(`
`))}function ia(){let e=i.paintedBackdrop,t=Oe(e,G,re,se),r=P.axisSpan,l=Se(0,0,0,e,t,!1,0),d=Se(r,0,0,e,t,!1,0),p=Se(0,r,0,e,t,!1,0),m=Se(0,0,1,e,t,!1,0);return{origin:{x:l.sx,y:l.sy},x:{x:d.sx,y:d.sy},y:{x:p.sx,y:p.sy},z:{x:m.sx,y:m.sy}}}function rn(e,t,r){let l=`${e},${t}`,d=(r?xe(r):void 0)??J();if(E==="tile-add")return d.locked?(U(d.name),!1):d.tiles[l]?!1:(d.tiles[l]={x:e,y:t},!0);if(E==="tile-erase")return d.locked?(U(d.name),!1):d.tiles[l]?(delete d.tiles[l],Tt(i,e,t,d.id),C?.layerId===d.id&&C.x===e&&C.y===t&&(C=null),!0):!1;if(E==="elev-up"){if(d.locked)return U(d.name),!1;let p=d.tiles[l];if(!p)return d.tiles[l]={x:e,y:t,elev:d.elev},!0;let m=Math.min(Bt,Q(d,p)+1);return m===Q(d,p)?!1:(p.elev=m,!0)}if(E==="elev-down"){if(d.locked)return U(d.name),!1;let p=d.tiles[l];if(!p)return!1;let m=Q(d,p);return m<=0?!1:(p.elev=m-1,!0)}if(E==="terr-stone"||E==="terr-grass"||E==="terr-sand"||E==="terr-water"){if(d.locked)return U(d.name),!1;d.tiles[l]||(d.tiles[l]={x:e,y:t});let p=d.tiles[l];return delete p.bridge,p.terrain=E==="terr-water"?"water":E==="terr-stone"?"stone":E==="terr-grass"?"grass":"sand",!0}if(E==="bridge-wood"||E==="bridge-stone"){if(d.locked)return U(d.name),!1;d.tiles[l]||(d.tiles[l]={x:e,y:t});let m=document.getElementById("bridgeAxis")?.value==="x"?"x":"y";return d.tiles[l].bridge={axis:m,style:E==="bridge-wood"?"wood":"stone"},!0}if(E==="stair")return d.locked?(U(d.name),!1):(d.tiles[l]||(d.tiles[l]={x:e,y:t}),d.tiles[l].stair=aa,!0);if(E==="blocked")return d.locked?(U(d.name),!1):(d.tiles[l]||(d.tiles[l]={x:e,y:t}),d.tiles[l].blocked=!0,!0);if(E==="clear-meta"){if(d.locked)return U(d.name),!1;let p=d.tiles[l];return p?(p.blocked=!1,delete p.terrain,delete p.bridge,delete p.stair,!0):!1}if(E.startsWith("prop-"))return d.locked?(U(d.name),!1):E==="prop-erase"?Tt(i,e,t,d.id):(d.tiles[l]||(d.tiles[l]={x:e,y:t}),Ca(i,e,t,d.id,E.replace("prop-","")),!0);if(E==="deploy-tile"||E==="deploy-erase"){if(d.locked)return U(d.name),!1;if(!d.tiles[l]){if(E==="deploy-erase")return!1;d.tiles[l]={x:e,y:t}}i.deployTiles||(i.deployTiles=[]);let p=i.deployTiles.findIndex(m=>m.x===e&&m.y===t&&(!m.layerId||m.layerId===d.id));return E==="deploy-erase"?p<0?!1:(i.deployTiles.splice(p,1),!0):p>=0?!1:(i.deployTiles.push({x:e,y:t,layerId:d.id}),!0)}if(E==="spawn-erase"){if(d.locked)return U(d.name),!1;let p=i.spawns.length;return i.spawns=i.spawns.filter(m=>!jt(m,e,t,d.id)),$e(),i.spawns.length!==p}return E.startsWith("spawn-")?d.locked?(U(d.name),!1):(d.tiles[l]||(d.tiles[l]={x:e,y:t}),ln(E,e,t,d.id),$e(),!0):!1}function sn(e,t){let r=J();if(r.locked){U(r.name);return}if(r.tiles[`${e},${t}`])return;let l=i.gridSize,d=[{x:e,y:t}],p=new Set([`${e},${t}`]),m=0;for(;d.length>0;){let y=d.shift(),T=`${y.x},${y.y}`;r.tiles[T]||(r.tiles[T]={x:y.x,y:y.y},m++);for(let[v,I]of[[1,0],[-1,0],[0,1],[0,-1]]){let $=y.x+v,k=y.y+I;if($<0||k<0||$>=l||k>=l)continue;let x=`${$},${k}`;p.has(x)||r.tiles[x]||(p.add(x),d.push({x:$,y:k}))}}m>0&&R(`${m} tile(s) preenchidos em "${r.name}".`)}function la(e,t,r,l){if(E==="tile-select"){let v=r!==void 0&&l!==void 0?at(r,l):null;if(v)C=v;else{let I=J();C=I.tiles[`${e},${t}`]?{layerId:I.id,x:e,y:t}:null}le();return}if(E==="tile-fill"){sn(e,t),q(),fe(),H();return}let d=E.startsWith("prop-")||E.startsWith("spawn-")||E.startsWith("deploy-"),p;if(d){if(ct==="active-layer")p=J().id;else if(r!==void 0&&l!==void 0){let v=_t(r,l);p=v.ref?.layerId??J().id,v.ref&&(e=v.ref.x,t=v.ref.y)}}let y=E==="tile-add"||E==="tile-erase"||E==="elev-up"||E==="elev-down"||E.startsWith("terr-")||E.startsWith("bridge-")||E==="blocked"||E==="clear-meta"?sa(e,t):[{x:e,y:t}],T=!1;for(let v of y)rn(v.x,v.y,p)&&(T=!0);if(T){V(i),q(),le(),fe();let v=p?xe(p):J(),I=v?.tiles[`${e},${t}`],$=I&&v?Q(v,I):qe(e,t);a("cursorCoord").textContent=`(${e}, ${t}) \u2022 ${$<0?"Vazio":`Z${$}`}`,H()}}function jt(e,t,r,l){return e.x!==t||e.y!==r?!1:l?(ne(i,e.x,e.y,e.layerId)?.layerId??e.layerId)===l:!0}function ln(e,t,r,l){let d=(k,x)=>{let O=Ma[x],L=Ba[k];return{id:k,name:O.name,lvl:1,team:"hero",role:O.role,emblem:O.emblem,emblemBg:O.emblemBg,sprite:O.sprite,x:t,y:r,facing:Ct,maxHp:L.maxHp,maxPa:L.maxPa,maxPm:L.maxPm,spd:L.spd,jump:Math.max(L.jump,Fe),flying:!1,layerId:l,skills:[...O.skills],passiveId:O.passiveId,ultimateId:O.ultimateId}},p={"spawn-h1":d("h1","swordsman"),"spawn-h2":d("h2","archer_novice"),"spawn-h3":d("h3","acolyte"),"spawn-h4":d("h4","thief"),"spawn-h5":d("h5","mage")};if(p[e]){i.spawns=i.spawns.filter(k=>k.id!==p[e].id&&!jt(k,t,r,l)),i.spawns.push(p[e]);return}let y={"spawn-harpy-wind":{name:"Harpia Vento",sprite:"harpy-wind",role:"Voador \u2022 Vento",hp:82,bg:"#7e22ce",spd:12,skills:["garras","rajada_vento"],flying:!0,emblem:"\u{1FAB6}"},"spawn-harpy-claw":{name:"Harpia Garra",sprite:"harpy-claw",role:"Voador \u2022 Fera",hp:88,bg:"#9a3412",spd:15,skills:["garras","rajada_vento"],flying:!0,emblem:"\u{1FAB6}"},"spawn-harpy-storm":{name:"Harpia Tempestade",sprite:"harpy-storm",role:"Elite \u2022 Raio",hp:112,bg:"#1d4ed8",spd:16,skills:["raio_borrasca","garras"],flying:!0,emblem:"\u{1FAB6}"},"spawn-harpy-queen":{name:"Harpia Rainha",sprite:"harpy-queen",role:"Mini-Boss \u2022 Voador",hp:138,bg:"#991b1b",spd:10,skills:["rajada_real","garras"],flying:!0,emblem:"\u{1F451}",boss:!0},"spawn-stone-golem":{name:"Golem de Pedra",sprite:"stone-golem",role:"Terrestre \u2022 Tanque",hp:175,bg:"#475569",spd:8,skills:["esmagamento_sismico"],flying:!1,emblem:"\u{1FAA8}",atk:24,def:16,mdef:8,kbResist:1},"spawn-cloud-mage":{name:"Mago das Nuvens",sprite:"cloud-mage",role:"Flutuante \u2022 Raio",hp:96,bg:"#0284c7",spd:14,skills:["relampago_nuvem","rajada_vento"],flying:!0,emblem:"\u26A1",matk:26,def:7,mdef:14},"spawn-shield-warden":{name:"Sentinela Blindado",sprite:"shield-warden",role:"Elite \u2022 Escudo",hp:148,bg:"#991b1b",spd:10,skills:["investida_escudo","garras"],flying:!1,emblem:"\u{1F6E1}",atk:22,def:15,mdef:10,kbResist:1}}[e];if(!y)return;i.spawns=i.spawns.filter(k=>!jt(k,t,r,l));let T=1;for(;i.spawns.some(k=>k.id===`e${T}`);)T++;let v=Math.max(0,$t-1),I=!!(Qe||y.boss),$=Math.round((y.hp+v*14)*(Qe&&!y.boss?1.25:1));if(i.spawns.push({id:`e${T}`,name:y.name,lvl:$t,team:"enemy",role:y.role,emblem:I?"\u{1F451}":y.emblem??"\u{1FAB6}",emblemBg:y.bg,sprite:y.sprite,x:t,y:r,facing:Ct,maxHp:$,maxPa:2,maxPm:y.sprite==="stone-golem"?2:3,spd:y.spd,jump:y.flying?Math.max(2,Fe):Math.max(1,Fe),flying:y.flying??!1,atk:(y.atk??6)+v*2,matk:(y.matk??5)+v*2,def:(y.def??3)+v,mdef:(y.mdef??3)+v,kbResist:y.kbResist,isBoss:I,layerId:l,skills:[...y.skills]}),Qe&&!y.boss){Qe=!1;let k=document.getElementById("spawnBoss");k&&(k.checked=!1)}}function da(e){let t=Math.max(4,Math.min(24,Math.floor(e)));if(t===i.gridSize)return;D();let r=d=>d.x>=0&&d.y>=0&&d.x<t&&d.y<t;i.gridSize=t;for(let d of W()){let p={};for(let[m,y]of Object.entries(d.tiles))r(y)&&(p[m]=y);d.tiles=p}i.waterTiles=i.waterTiles.filter(r),i.stoneTiles=(i.stoneTiles??[]).filter(r),i.grassTiles=(i.grassTiles??[]).filter(r),i.sandTiles=(i.sandTiles??[]).filter(r),i.stairs=i.stairs.filter(r),i.bridges=i.bridges.filter(r),i.walls=i.walls.filter(r),i.vines=i.vines.filter(r),i.waterfallEdges=i.waterfallEdges.filter(r),i.blockedTiles=(i.blockedTiles??[]).filter(r),i.deployTiles=(i.deployTiles??[]).filter(r),i.spawns=i.spawns.filter(d=>r(d));let l={};for(let[d,p]of Object.entries(i.props)){let m=Je(d);m&&m.x>=0&&m.y>=0&&m.x<t&&m.y<t&&(l[d]=p)}i.props=l,V(i),K(),H(),R(`Malha redimensionada para ${t}\xD7${t}.`)}async function Nt(){V(i),i.name=i.name.trim()||"Fase Customizada",i.id=i.id.toLowerCase().trim().replace(/[^a-z0-9_-]+/g,"-").replace(/^-+|-+$/g,"")||`fase-${Date.now().toString(36)}`;let e=await _a(Ht(i));if(!e.ok)return R(e.error??"Erro ao salvar fase.",!0),!1;if(e.savedTo==="disk"){j=!0,Y();let t=A.findIndex(r=>r.id===i.id);t>=0?A[t]=F(i):A.push(F(i)),B=`project:${i.id}`,He(B),Rt(),R(`\u{1F4BE} Salvo em assets/stages/${e.fileName}!`)}else B=`custom:${i.id}`,He(B),Rt(),R('\u{1F4BE} Salvo no navegador (rode "npm run dev" para gravar em assets/stages/).');return H(),b=!1,n?.onStageSaved?.(F(i),e.savedTo==="disk"),!0}function zt(){let e=i.paintedBackdrop;f.clearRect(0,0,re,se);let t=20;for(let v=0;v<se;v+=t)for(let I=0;I<re;I+=t)f.fillStyle=(I/t+v/t)%2===0?"#182132":"#202b40",f.fillRect(I,v,t,t);if(P.showBg&&i.skyBackgroundUrl){let v=M.stageBgs[i.skyBackgroundUrl]??M.bg;if(v&&v.complete&&v.naturalWidth>0){let I=Math.max(re/v.naturalWidth,se/v.naturalHeight)*1.06,$=v.naturalWidth*I,k=v.naturalHeight*I;f.drawImage(v,(re-$)/2+G.panX*.08,(se-k)/2+G.panY*.06,$,k)}}let r=Oe(e,G,re,se),l=e.imageUrl?M.stageBgs[e.imageUrl]:null;l&&l.complete&&l.naturalWidth>0&&(f.save(),f.globalAlpha=e.floorOpacity??1,f.drawImage(l,r.x,r.y,r.w,r.h),f.restore());let d=i.gridSize,p=W(),m=J(),y=new Set;if(ee&&E!=="pan"&&E!=="tile-select"&&E!=="tile-fill"&&!E.startsWith("prop-")&&!E.startsWith("spawn-"))for(let v of sa(ee.x,ee.y))y.add(`${v.x},${v.y}`);if(N==="tiles"&&P.ghostGrid){let v=m.offsetZ??0;f.save();for(let I=0;I<d;I++)for(let $=0;$<d;$++){let k=`${$},${I}`;if(m.tiles[k])continue;let x=Ze($,I,m.elev,e,r,v);f.beginPath(),f.moveTo(x[0].x,x[0].y),f.lineTo(x[1].x,x[1].y),f.lineTo(x[2].x,x[2].y),f.lineTo(x[3].x,x[3].y),f.closePath(),y.has(k)?(f.fillStyle=ea(mt(m),.28),f.fill(),f.strokeStyle=m.locked?"#fca5a5":"#fef08a",f.lineWidth=1.6,f.stroke()):(f.strokeStyle="rgba(220, 232, 248, 0.20)",f.lineWidth=.85,f.stroke())}f.restore()}let T=new Map;p.forEach((v,I)=>{if(Dt(v))for(let $ of Object.values(v.tiles)){let k=$.x+$.y;T.has(k)||T.set(k,[]),T.get(k).push({layer:v,tile:$,layerIdx:I,score:oa(v,$,I)})}});for(let v=0;v<=(d-1)*2;v++){let I=T.get(v);if(I){I.sort(($,k)=>$.score-k.score);for(let $ of I){let{layer:k,tile:x}=$,{x:O,y:L}=x,_=`${O},${L}`,X=Q(k,x),_e=Le(k,x),te=Ze(O,L,X,e,r,_e),de=Se(O,L,X,e,r,!1,_e),ce=mt(k),Ee=!!k.locked,oe=N==="tiles"&&P.dimInactive&&k.id!==m.id&&!P.soloFloor?.36:1,Ie=x.blocked===!0,Ta=C?.layerId===k.id&&C.x===O&&C.y===L,St=x.terrain,cn=St==="water",Ea=!!x.bridge,pn=!!x.stair;if(P.skirts3D&&(X>0||Math.abs(_e)>.01)){let ae=Math.min(26,12*G.zoom),Me=(ge,be,Ia)=>{f.beginPath(),f.moveTo(ge.x,ge.y),f.lineTo(be.x,be.y),f.lineTo(be.x,be.y+ae),f.lineTo(ge.x,ge.y+ae),f.closePath(),f.fillStyle=Ia,f.fill()};Me(te[3],te[2],`rgba(${Math.round(ce[0]*.58)}, ${Math.round(ce[1]*.58)}, ${Math.round(ce[2]*.58)}, ${.42*P.gridOpacity*oe})`),Me(te[2],te[1],`rgba(${Math.round(ce[0]*.34)}, ${Math.round(ce[1]*.34)}, ${Math.round(ce[2]*.34)}, ${.5*P.gridOpacity*oe})`)}if(Mn(f,te,.14),P.elevColors){let ae=.32*P.gridOpacity*oe,Me=ce[0],ge=ce[1],be=ce[2];N==="terrain"&&(St==="stone"&&(Me=203,ge=213,be=225,ae=.42*P.gridOpacity),St==="grass"&&(Me=132,ge=204,be=22,ae=.42*P.gridOpacity),St==="sand"&&(Me=234,ge=197,be=132,ae=.42*P.gridOpacity)),cn&&!Ea&&(Me=56,ge=189,be=248,ae=.44*P.gridOpacity*oe),Ea&&(Me=217,ge=152,be=78,ae=.44*P.gridOpacity*oe),Ie&&(Me=239,ge=68,be=68,ae=.48*P.gridOpacity*oe),f.fillStyle=`rgba(${Me}, ${ge}, ${be}, ${ae})`,f.fill(),(i.deployTiles??[]).some(kt=>kt.x===O&&kt.y===L&&(!kt.layerId||kt.layerId===k.id))&&(f.fillStyle=`rgba(56, 189, 248, ${.42*P.gridOpacity*oe})`,f.fill(),f.strokeStyle=`rgba(125, 211, 252, ${.95*oe})`,f.lineWidth=2,f.stroke())}P.wireframe&&(f.save(),Ee&&N==="tiles"&&f.setLineDash([4,3]),f.strokeStyle=Ta?"#fef08a":Ie?`rgba(254, 150, 150, ${.9*P.gridOpacity*oe})`:Ee&&N==="tiles"?`rgba(248, 250, 252, ${.58*P.gridOpacity})`:`rgba(255, 250, 224, ${.8*P.gridOpacity*oe})`,f.lineWidth=Ta?2.9:1.15,f.stroke(),f.restore());let un=Z?.layerId===k.id&&Z.x===O&&Z.y===L;if(y.has(_)&&k.id===m.id)f.fillStyle=Ee?"rgba(239, 68, 68, 0.34)":"rgba(255, 250, 200, 0.30)",f.fill(),f.strokeStyle=Ee?"#fca5a5":"#ffffff",f.lineWidth=2,f.stroke();else if(un||ee?.x===O&&ee?.y===L&&N==="tiles"&&k.id===m.id){let ae=N==="entities";f.fillStyle=ae?"rgba(52, 211, 153, 0.34)":"rgba(255, 255, 220, 0.24)",f.fill(),f.strokeStyle=ae?"#6ee7b7":"#fef08a",f.lineWidth=2.6,f.stroke()}if(P.gridOpacity>.3&&de.tw>38){f.font="700 9.5px Inter, sans-serif",f.textAlign="center";let ae=Ee&&N==="tiles"?`\u{1F512}${X}`:Ie?"BLK":pn?`\u2195${X}`:Math.abs(x.offsetZ??0)>5e-4||x.elev!==void 0?`${X}*`:`${X}`;f.fillStyle=`rgba(10, 14, 24, ${.76*oe})`,f.fillText(ae,de.sx+.7,de.sy+3.7),f.fillStyle=Ie?"#fecaca":`rgba(255, 253, 244, ${oe})`,f.fillText(ae,de.sx,de.sy+3)}}}if(P.showEntities){if(I)for(let k of I){let{layer:x,tile:O}=k,L=Gt(i.props,i,O.x,O.y,x.id);if(!L||!M.props[L.prop])continue;let _=Q(x,O),X=Le(x,O),_e=M.props[L.prop],te=Se(O.x,O.y,_,e,r,!1,X),de=te.tw*(L.prop==="pillar"?1:L.prop==="pillar-broken"?.9:.72),ce=N==="tiles"&&P.dimInactive&&x.id!==m.id&&!P.soloFloor;f.save(),ce&&(f.globalAlpha=.42),f.drawImage(_e,te.sx-de/2,te.sy-de*.88+te.th*.14,de,de),f.restore()}let $=[];for(let k of i.spawns){if(k.x+k.y!==v)continue;let x=ne(i,k.x,k.y,k.layerId),O=x?.layerId?xe(x.layerId):void 0;if(O&&!Dt(O))continue;let L=x?Se(k.x,k.y,x.elev,e,r,!1,x.offsetZ):Se(k.x,k.y,Math.max(0,qe(k.x,k.y)),e,r,!0);$.push({u:k,c:L,layer:O})}$.sort((k,x)=>k.c.sy-x.c.sy);for(let{u:k,c:x,layer:O}of $){let L=M.sprites[k.sprite];if(!L)continue;let _=x.tw*(k.isBoss?1.15:k.flying?1.06:.95),X=O&&N==="tiles"&&P.dimInactive&&O.id!==m.id&&!P.soloFloor;f.save(),X&&(f.globalAlpha=.42),f.fillStyle="rgba(16, 22, 36, 0.32)",f.beginPath(),f.ellipse(x.sx,x.sy+2,x.tw*.25,x.th*.2,0,0,Math.PI*2),f.fill(),f.drawImage(L,x.sx-_/2,x.sy-_*.88+x.th*.12-(k.flying?8*G.zoom:0),_,_),f.restore()}}}if(N==="entities"&&Z&&(E.startsWith("prop-")||E.startsWith("spawn-"))&&E!=="prop-erase"&&E!=="spawn-erase"){let v=xe(Z.layerId),I=v?.tiles[`${Z.x},${Z.y}`];if(v&&I){let $=Q(v,I),k=Le(v,I),x=Se(I.x,I.y,$,e,r,!1,k);if(f.save(),f.globalAlpha=.62,E.startsWith("prop-")){let O=E.replace("prop-",""),L=M.props[O];if(L){let _=x.tw*(O==="pillar"?1:O==="pillar-broken"?.9:.72);f.drawImage(L,x.sx-_/2,x.sy-_*.88+x.th*.14,_,_)}}else{let O={"spawn-h1":"knight","spawn-h2":"archer","spawn-h3":"priestess","spawn-h4":"thief","spawn-h5":"mage","spawn-harpy-wind":"harpy-wind","spawn-harpy-claw":"harpy-claw","spawn-harpy-storm":"harpy-storm","spawn-harpy-queen":"harpy-queen","spawn-stone-golem":"stone-golem","spawn-cloud-mage":"cloud-mage","spawn-shield-warden":"shield-warden"},L=M.sprites[O[E]];if(L){let _=x.tw*1;f.drawImage(L,x.sx-_/2,x.sy-_*.88+x.th*.12,_,_)}}f.restore()}}if(P.showHandles){let v=ia(),I=[[v.origin,v.x,"#f87171"],[v.origin,v.y,"#60a5fa"],[v.origin,v.z,"#4ade80"]];f.save();for(let[k,x,O]of I)f.strokeStyle=O,f.lineWidth=2.6,f.beginPath(),f.moveTo(k.x,k.y),f.lineTo(x.x,x.y),f.stroke();let $=[["origin","#facc15","O"],["x","#ef4444","X"],["y","#3b82f6","Y"],["z","#22c55e","Z"]];for(let[k,x,O]of $){let L=v[k];f.fillStyle=x,f.strokeStyle="#0f172a",f.lineWidth=2.5,f.beginPath(),f.arc(L.x,L.y,11.5,0,Math.PI*2),f.fill(),f.stroke(),f.font="800 11px Inter, sans-serif",f.textAlign="center",f.fillStyle="#0f172a",f.fillText(O,L.x,L.y+4)}f.restore()}g&&!u&&(h=requestAnimationFrame(zt))}function De(e){E=e,c(".tool-btn").forEach(r=>{r.classList.toggle("active",r.dataset.tool===e)});let t={"spawn-h1":1,"spawn-h2":2,"spawn-h3":1,"spawn-h4":2,"spawn-h5":1,"spawn-harpy-wind":2,"spawn-harpy-claw":2,"spawn-harpy-storm":2,"spawn-harpy-queen":2,"spawn-stone-golem":1,"spawn-cloud-mage":2,"spawn-shield-warden":1};if(t[e]!==void 0){Fe=t[e];let r=o.querySelector("#spawnJump");r&&(r.value=String(Fe))}}function ft(e){ve=e,c("[data-brush-size]").forEach(r=>{r.classList.toggle("active",Number(r.dataset.brushSize)===e)});let t=`${e}\xD7${e}${e>=3&&we==="diamond"?" \u25C6":""}`;a("brushBadge").textContent=t,a("terrainBrushBadge").textContent=t}function ot(e){N=e,c(".tab-btn").forEach(r=>r.classList.toggle("active",r.dataset.tab===e)),c(".tab-panel").forEach(r=>r.classList.toggle("hidden",r.id!==`panel-${e}`)),P.showHandles=e==="calibrate",a("togHandles").checked=P.showHandles,a("canvasModeBadge").textContent=Bn[e];let t=Ln[e];t&&De(t),e==="calibrate"&&(nt(),Ce()),e==="tiles"&&q()}c(".tab-btn").forEach(e=>{e.onclick=()=>ot(e.dataset.tab)}),c(".tool-btn").forEach(e=>{e.onclick=()=>De(e.dataset.tool)}),c("[data-brush-size]").forEach(e=>{e.onclick=()=>ft(Number(e.dataset.brushSize))}),c("[data-brush-shape]").forEach(e=>{e.onclick=()=>{we=e.dataset.brushShape,c("[data-brush-shape]").forEach(t=>t.classList.toggle("active",t===e)),ft(ve)}}),a("stagePicker").onchange=async e=>{let t=e.target.value;if(Re=[],me=[],t==="draft")i=F(It()??ye[0]);else if(t.startsWith("project:")){let r=t.slice(8),l=A.find(d=>d.id===r);l&&(i=F(l))}else if(t.startsWith("builtin:"))i=F(ye[Number(t.slice(8))]);else if(t.startsWith("custom:")){let r=t.slice(7),l=ze().find(d=>d.id===r);l&&(i=F(l))}B=t,He(t),C=null,ke(i),z=i.layers[i.layers.length-1]?.id??i.layers[0].id,await ie(),K(),H(),b=!1,R(`Carregado: ${i.name}`)},a("newStageBtn").onclick=async()=>{D(),i=Et(10),ke(i),B="draft",He("draft"),C=null,z=i.layers[0].id,await ie(),K(),H(),R("Nova fase em branco criada!")},a("saveStageBtn").onclick=()=>{Nt()},a("delStageBtn").onclick=async()=>{if(!B.startsWith("project:")&&!B.startsWith("custom:"))return;let e=B.slice(B.indexOf(":")+1);if(!ut){ut=!0,R(`Clique novamente na lixeira para excluir "${i.name}".`),window.setTimeout(()=>{ut=!1},3e3);return}ut=!1,await ja(e),A=A.filter(r=>r.id!==e);let t=ze().filter(r=>r.id!==e);localStorage.setItem(wt,JSON.stringify(t)),n?.onStageDeleted?.(e),A.length>0?(i=F(A[0]),B=`project:${A[0].id}`):(i=F(ye[0]),B="builtin:0"),ke(i),He(B),z=i.layers[i.layers.length-1]?.id??i.layers[0].id,await ie(),K(),b=!1,R("Fase salva removida.")};let ca=()=>{let e=Re.pop();e&&(me.push(JSON.stringify(i)),i=JSON.parse(e),ke(i),K(),H())},pa=()=>{let e=me.pop();e&&(Re.push(JSON.stringify(i)),i=JSON.parse(e),ke(i),K(),H())};a("undoBtn").onclick=ca,a("redoBtn").onclick=pa,a("exportJsonBtn").onclick=()=>{V(i),Ra(Ht(i)),R(`JSON exportado: ${i.id}.json`)},a("copyTsBtn").onclick=async()=>{V(i);try{await navigator.clipboard.writeText(Oa(Ht(i))),R("TypeScript copiado!")}catch{R("N\xE3o foi poss\xEDvel copiar \u2014 use Exportar.",!0)}},a("importJsonBtn").onclick=()=>{let e=a("importJsonInput");e.value="",e.click()},a("importJsonInput").onchange=async e=>{let t=e.target,r=t.files?.[0];if(t.value="",!r)return;let l=Ne(await r.text());if(!l.stage){R(l.error??"JSON inv\xE1lido.",!0);return}D(),i=l.stage,ke(i),z=i.layers[0].id,B="draft",He("draft"),await ie(),K(),H(),R(`Fase importada: ${i.name}`)};let ua=e=>{V(i);let t=Ht(i),r=Jt(t);if(st(t),!r.ok){R(r.error??"Erro ao salvar rascunho.",!0);return}if(n?.onTestStage){n.onTestStage(t,e);return}window.location.href=e?"./index.html?stage=draft&fury=100":"./index.html?stage=draft"};a("saveAndTestBtn").onclick=()=>ua(!1),a("saveAndTestFuryBtn").onclick=()=>ua(!0);let ma=o.querySelector("#editorBackBtn");ma&&(ma.onclick=()=>{n?.onBack?.()});let fa=o.querySelector("#sendToFlowBtn");fa&&(fa.onclick=async()=>{if(b){if(!await Nt())return}else V(i);n?.onOpenCampaignFlow?.(F(i))}),a("clearDeployTilesBtn").onclick=()=>{D(),i.deployTiles=[],H(),R("Tiles azuis de respawn limpos.")},a("bgUploadBtn").onclick=()=>a("bgFileInput").click(),a("bgFileInput").onchange=async e=>{let t=e.target.files?.[0];if(!t)return;let{dataUrl:r}=await tn(t,1600,!1);D(),i.skyBackgroundUrl=r,await ie(),K(),H(),R("Fundo em tela inteira carregado!")},a("bgPresetBtn").onclick=async()=>{D();let e=["./assets/bg/sky-clouds-juno.jpg","./assets/bg/sky-breezy-juno.jpg","./assets/bg/sky-sunset-juno.jpg"],t=e.indexOf(i.skyBackgroundUrl??""),r=e[(t+1)%e.length];i.skyBackgroundUrl=r,await ie(),K(),H(),R(["C\xE9u: Manh\xE3 Solar","C\xE9u: Ventos Nublados","C\xE9u: P\xF4r do Sol"][(t+1)%e.length])},a("bgUrlInp").onchange=async e=>{let t=e.target.value.trim();if(t==="(upload local)")return;D(),i.skyBackgroundUrl=t,await ie();let r=a("bgThumb");t?(r.src=t,r.style.visibility="visible"):(r.removeAttribute("src"),r.style.visibility="hidden"),H()},a("floorUploadBtn").onclick=()=>a("floorFileInput").click(),a("floorFileInput").onchange=async e=>{let t=e.target.files?.[0];if(!t)return;let{dataUrl:r,aspect:l}=await tn(t,1500,!0);D(),i.paintedBackdrop.imageUrl=r,i.paintedBackdrop.imageAspect=l,i.paintedBackdrop.fitMode="contain",await ie(),K(),H(),R("PNG / Imagem do ch\xE3o carregada!")},a("floorPresetBtn").onclick=async()=>{D();let e=[{url:"./assets/bg/stage1-penhasco-clean.jpg",label:"Fase 1: Penhasco das Harpias"},{url:"./assets/bg/stage2-ponte-clean.jpg",label:"Fase 2: Ponte dos Ventos"},{url:"./assets/bg/stage3-altar-clean.jpg",label:"Fase 3: Altar do C\xE9u Partido"},{url:"./assets/bg/stage4-cidadela-clean.jpg",label:"Fase 4: Cidadela das Nuvens"},{url:"./assets/bg/stage5-santuario-clean.jpg",label:"Fase 5: Santu\xE1rio do Crep\xFAsculo"}],t=e.findIndex(l=>l.url===i.paintedBackdrop.imageUrl),r=e[(t+1)%e.length];i.paintedBackdrop.imageUrl=r.url,i.paintedBackdrop.imageAspect=16/9,i.paintedBackdrop.fitMode="cover",await ie(),K(),H(),R(r.label)},a("floorClearBtn").onclick=()=>{D(),i.paintedBackdrop.imageUrl="",K(),H(),R("Imagem do ch\xE3o removida (modo grade pura).")},a("floorUrlInp").onchange=async e=>{let t=e.target.value.trim();if(t==="(upload local)")return;D(),i.paintedBackdrop.imageUrl=t,await ie();let r=t?M.stageBgs[t]:null;r&&r.naturalWidth>0&&r.naturalHeight>0&&(i.paintedBackdrop.imageAspect=r.naturalWidth/r.naturalHeight);let l=a("floorThumb");t?(l.src=t,l.style.visibility="visible"):(l.removeAttribute("src"),l.style.visibility="hidden"),Te(),H()},a("floorFit").onchange=e=>{i.paintedBackdrop.fitMode=e.target.value,Te(),H()};let gt=(e,t,r,l,d)=>{let p=a(e),m=a(t),y=Number(p.min),T=Number(p.max);p.oninput=()=>{let v=Number(p.value);i.paintedBackdrop[r]=v,ue(m,v*l,d),Te(),H()},m.oninput=()=>{let v=Number(m.value);if(!Number.isFinite(v))return;let I=Math.max(y,Math.min(T,v/l));i.paintedBackdrop[r]=I,p.value=String(I),Te(),H()}};gt("floorScale","floorScaleNum","floorScale",100,1),gt("floorOffX","floorOffXNum","floorOffsetX",1,3),gt("floorOffY","floorOffYNum","floorOffsetY",1,3),gt("floorOpacity","floorOpacityNum","floorOpacity",100,0),a("metaName").oninput=e=>{i.name=e.target.value,H()},a("metaSub").oninput=e=>{i.subtitle=e.target.value,H()},a("metaId").oninput=e=>{i.id=e.target.value.trim()||"custom-stage",H()},a("metaTheme").onchange=e=>{i.theme=e.target.value,H()};let Ft=document.getElementById("metaMusicTrack");Ft&&(Ft.onchange=()=>{let e=Ft.value.trim();e?i.musicTrack=e:delete i.musicTrack,H()}),a("metaTurnLimit").onchange=e=>{i.turnLimit=Math.max(5,Number(e.target.value)||15),H()},a("metaMaxDeploy").onchange=e=>{i.maxDeploy=Math.max(1,Math.min(6,Number(e.target.value)||3)),H()},a("axisSpanSel").onchange=e=>{P.axisSpan=Number(e.target.value)||4},a("calStepSel").onchange=e=>{Xe=Number(e.target.value)||.001},a("snapIsoBtn").onclick=()=>{D();let e=i.paintedBackdrop,t=Number.isFinite(e.imageAspect)&&e.imageAspect>0?e.imageAspect:16/9,r=Math.max(.015,Math.abs(e.vxU));e.vxU=r,e.vxV=r*.5*t,e.vyU=-r,e.vyV=r*.5*t,nt(),H(),R("Eixos alinhados em propor\xE7\xE3o isom\xE9trica 2:1 exata!")};let ga=(e,t)=>{if(!e||typeof e!="object")return!1;let r=["originU","originV","vxU","vxV","vyU","vyV","dzV","imageAspect"];if(!r.slice(0,2).every(p=>typeof e[p]=="number"&&Number.isFinite(e[p])))return!1;D();let d=i.paintedBackdrop;for(let p of r){let m=e[p];if(typeof m=="number"&&Number.isFinite(m)){if(p==="imageAspect"&&m<=0)continue;d[p]=m}}if((e.fitMode==="cover"||e.fitMode==="contain")&&(d.fitMode=e.fitMode),typeof e.floorScale=="number"&&Number.isFinite(e.floorScale)&&(d.floorScale=Math.max(.2,Math.min(2.5,e.floorScale))),typeof e.floorOffsetX=="number"&&Number.isFinite(e.floorOffsetX)&&(d.floorOffsetX=e.floorOffsetX),typeof e.floorOffsetY=="number"&&Number.isFinite(e.floorOffsetY)&&(d.floorOffsetY=e.floorOffsetY),typeof e.floorOpacity=="number"&&Number.isFinite(e.floorOpacity)&&(d.floorOpacity=Math.max(.1,Math.min(1,e.floorOpacity))),e.elevOffsets&&typeof e.elevOffsets=="object"){let p={};for(let[m,y]of Object.entries(e.elevOffsets))typeof y=="number"&&Number.isFinite(y)&&(p[Number(m)]=y);d.elevOffsets=p}if(e.layerOffsets&&typeof e.layerOffsets=="object"){let p=e.layerOffsets;for(let m of W()){let y=p[String(m.elev)];typeof y=="number"&&Number.isFinite(y)&&(m.offsetZ=y)}}return K(),H(),R(t),!0};a("copyCalBtn").onclick=async()=>{let e=i.paintedBackdrop,t={};for(let l of W())typeof l.offsetZ=="number"&&Number.isFinite(l.offsetZ)&&(t[String(l.elev)]=l.offsetZ);let r=JSON.stringify({originU:e.originU,originV:e.originV,vxU:e.vxU,vxV:e.vxV,vyU:e.vyU,vyV:e.vyV,dzV:e.dzV,imageAspect:e.imageAspect,fitMode:e.fitMode??"cover",floorScale:e.floorScale??1,floorOffsetX:e.floorOffsetX??0,floorOffsetY:e.floorOffsetY??0,floorOpacity:e.floorOpacity??1,elevOffsets:e.elevOffsets??{},layerOffsets:t},null,2);At=r;try{localStorage.setItem(Pt,r)}catch{}try{await navigator.clipboard.writeText(r)}catch{}R("Perspectiva copiada (origem + eixos + escala + andares)!")},a("pasteCalBtn").onclick=async()=>{let e=null;try{let t=await navigator.clipboard.readText();if(t&&t.trim().startsWith("{")){let r=JSON.parse(t);typeof r.originU=="number"&&typeof r.vxU=="number"&&(e=r)}}catch{}if(!e){let t=At;if(!t)try{t=localStorage.getItem(Pt)}catch{}if(t)try{e=JSON.parse(t)}catch{}}(!e||!ga(e,"Perspectiva colada!"))&&R("Nenhuma perspectiva v\xE1lida copiada.",!0)},c("[data-persp-preset]").forEach(e=>{e.onclick=()=>{let t=e.dataset.perspPreset,r=A.find(d=>d.id===t)??ye.find(d=>d.id===t);if(!r?.paintedBackdrop){R("Preset n\xE3o encontrado.",!0);return}let l={};for(let d of r.layers??[])typeof d.offsetZ=="number"&&Number.isFinite(d.offsetZ)&&(l[String(d.elev)]=d.offsetZ);ga({...r.paintedBackdrop,layerOffsets:l},`Perspectiva copiada de "${r.name}"!`)}}),a("resetCalBtn").onclick=()=>{D(),Object.assign(i.paintedBackdrop,{originU:.5,originV:.25,vxU:.04,vxV:.028,vyU:-.04,vyV:.028,dzV:-.075}),K(),H()},a("resetAllElevOffBtn").onclick=()=>{D();for(let e of W())e.offsetZ=0;Ce(),q(),H()};let Ke=e=>{if(!C||!Number.isFinite(e))return;let t=xe(C.layerId),r=t?.tiles[`${C.x},${C.y}`];if(!(!t||!r)){if(t.locked){U(t.name);return}Math.abs(e)<4e-4?delete r.offsetZ:r.offsetZ=e,V(i),le(),H()}};a("calSelTileOff").oninput=e=>{Ke(Number(e.target.value)),ra()},a("calSelTileOffNum").oninput=e=>Ke(Number(e.target.value)),a("inspOffRange").oninput=e=>{Ke(Number(e.target.value)),ra()},a("inspOffNum").oninput=e=>Ke(Number(e.target.value)),a("calSelTileReset").onclick=()=>Ke(0),a("inspResetOff").onclick=()=>Ke(0),a("clearAllTileOffBtn").onclick=()=>{D();for(let e of W())for(let t of Object.values(e.tiles))delete t.offsetZ;V(i),le(),H(),R("Offsets individuais zerados.")},a("inspActivateLayerBtn").onclick=()=>{C&&(z=C.layerId,q(),le())},a("inspElevUp").onclick=()=>{if(!C)return;let e=xe(C.layerId),t=e?.tiles[`${C.x},${C.y}`];if(!(!e||!t)){if(e.locked){U(e.name);return}D(),t.elev=Math.min(Bt,Q(e,t)+1),V(i),q(),le(),fe(),H()}},a("inspElevDown").onclick=()=>{if(!C)return;let e=xe(C.layerId),t=e?.tiles[`${C.x},${C.y}`];if(!(!e||!t)){if(e.locked){U(e.name);return}D(),t.elev=Math.max(0,Q(e,t)-1),V(i),q(),le(),fe(),H()}},a("inspAbyss").onclick=()=>{if(!C)return;let e=xe(C.layerId);if(e){if(e.locked){U(e.name);return}D(),delete e.tiles[`${C.x},${C.y}`],Tt(i,C.x,C.y,e.id),C=null,V(i),q(),le(),fe(),H()}},a("inspBlocked").onchange=e=>{if(!C)return;let t=xe(C.layerId),r=t?.tiles[`${C.x},${C.y}`];if(!t||!r)return;if(t.locked){U(t.name);return}let l=e.target.checked;D(),r.blocked=l,V(i),fe(),H()},a("applyGridSizeBtn").onclick=()=>da(Number(a("gridSizeInput").value)||10),c("[data-grid-preset]").forEach(e=>{e.onclick=()=>da(Number(e.dataset.gridPreset))}),a("makeIslandBtn").onclick=()=>{let e=J();if(e.locked){U(e.name);return}D(),e.tiles={};let t=i.gridSize;for(let r=0;r<t;r++)for(let l=0;l<t;l++)l===0||r===0||l===t-1||r===t-1||(e.tiles[`${l},${r}`]={x:l,y:r});V(i),K(),H(),R(`Ilha base gerada em "${e.name}"!`)},a("clearAllTilesBtn").onclick=()=>{D();for(let e of W())if(!e.locked){e.tiles={};for(let t of Object.keys(i.props))Je(t)?.layerId===e.id&&delete i.props[t]}C=null,V(i),K(),H(),R("Tiles das layers destravadas limpos.")},a("addFloorBtn").onclick=()=>{let e=W();if(e.length>Bt){R(`Limite m\xE1ximo de ${Bt+1} andares.`,!0);return}D();let t=e.length,r=Pa(t,e,`Andar ${t}`);e.push(r),rt(i),z=r.id,q(),Ce(),fe(),H(),R(`Nova layer "${r.name}" criada no Andar Z${r.elev}!`)},a("showAllFloorsBtn").onclick=()=>{for(let e of W())e.visible=!0;P.soloFloor=!1,a("togSoloFloor").checked=!1,q()},a("unlockAllFloorsBtn").onclick=()=>{for(let e of W())e.locked=!1;q()},a("togSoloFloor").onchange=e=>{P.soloFloor=e.target.checked,q()},a("togDimInactive").onchange=e=>{P.dimInactive=e.target.checked},a("togGhostGrid").onchange=e=>{P.ghostGrid=e.target.checked},a("activeLayerElevNum").onchange=e=>{let t=W(),r=J(),l=Math.max(0,Math.min(t.length-1,Math.floor(Number(e.target.value)||0))),d=t.indexOf(r);if(d===l||d<0)return;D();let[p]=t.splice(d,1);t.splice(l,0,p),rt(i),z=p.id,q(),Ce(),$e(),fe(),H(),R(`"${p.name}" movida para o Andar Z${p.elev}!`)},a("activeLayerZNum").oninput=e=>{let t=Number(e.target.value);Number.isFinite(t)&&(J().offsetZ=t,V(i),Ce(),H())},a("fillActiveFloorBtn").onclick=()=>{let e=J();if(e.locked){U(e.name);return}D();for(let t=0;t<i.gridSize;t++)for(let r=0;r<i.gridSize;r++)e.tiles[`${r},${t}`]={x:r,y:t};V(i),K(),H(),R(`Malha preenchida em "${e.name}".`)},a("clearActiveFloorBtn").onclick=()=>{let e=J();if(e.locked){U(e.name);return}D();let t=Object.keys(e.tiles).length;e.tiles={};for(let r of Object.keys(i.props))Je(r)?.layerId===e.id&&delete i.props[r];C?.layerId===e.id&&(C=null),V(i),K(),H(),R(`${t} tile(s) removidos de "${e.name}".`)},a("stairDir").onchange=e=>{aa=e.target.value},a("spawnFacing").onchange=e=>{Ct=e.target.value},a("spawnLvl").onchange=e=>{$t=Math.max(1,Number(e.target.value)||1)},a("spawnJump").onchange=e=>{Fe=Math.max(1,Math.min(6,Number(e.target.value)||1))},a("spawnBoss").onchange=e=>{Qe=e.target.checked},a("entPlacementMode").onchange=e=>{ct=e.target.value,q()};let Pe="all",Ut="",ba=e=>e.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");function bt(){let e=ba(Ut.trim()),t=0;c("#entToolGrid .tool-btn").forEach(r=>{if(r.dataset.spawnKeep==="1"){r.classList.remove("hidden");return}let l=Pe==="all"||Pe==="hero"&&r.dataset.spawnTeam==="hero"||Pe==="enemy"&&r.dataset.spawnTeam==="enemy"||Pe==="ground"&&r.dataset.spawnMove==="ground"||Pe==="flying"&&r.dataset.spawnMove==="flying"||Pe==="boss"&&(r.dataset.spawnBoss==="boss"||r.dataset.spawnBoss==="elite"),d=ba(`${r.textContent??""} ${r.dataset.spawnKeywords??""}`),p=l&&(!e||d.includes(e));r.classList.toggle("hidden",!p),p&&t++}),a("entFilterEmpty").classList.toggle("hidden",t>0)}let Vt=a("entSearchInp");Vt.oninput=()=>{Ut=Vt.value,bt()},a("entSearchClear").onclick=()=>{Ut="",Vt.value="",Pe="all",c("[data-ent-filter]").forEach(e=>{e.classList.toggle("active",e.dataset.entFilter==="all")}),bt()},c("[data-ent-filter]").forEach(e=>{e.onclick=()=>{Pe=e.dataset.entFilter||"all",c("[data-ent-filter]").forEach(t=>{t.classList.toggle("active",t===e)}),bt()}}),bt(),a("togWire").onchange=e=>{P.wireframe=e.target.checked},a("togColors").onchange=e=>{P.elevColors=e.target.checked},a("togSkirts").onchange=e=>{P.skirts3D=e.target.checked},a("togBg").onchange=e=>{P.showBg=e.target.checked},a("togEnt").onchange=e=>{P.showEntities=e.target.checked},a("togHandles").onchange=e=>{P.showHandles=e.target.checked},a("gridOpacity").oninput=e=>{P.gridOpacity=Number(e.target.value)},a("resetCamBtn").onclick=()=>{G.zoom=1,G.panX=0,G.panY=0,Te()};let Ae=null,yt=!1,ht=!1,vt="",qt=0,Kt=0,xt=!1,ya=e=>{let t=w.getBoundingClientRect();return{x:e.clientX-t.left,y:e.clientY-t.top}};w.addEventListener("contextmenu",e=>e.preventDefault()),w.addEventListener("pointerdown",e=>{let t=ya(e);if(qt=t.x,Kt=t.y,e.button===1||e.button===2||xt||E==="pan"){yt=!0;return}if(P.showHandles){let l=ia();for(let d of["origin","x","y","z"])if(Math.hypot(t.x-l[d].x,t.y-l[d].y)<=15){D(),Ae=d;return}}let r=_t(t.x,t.y);if(!r.coord){E==="tile-select"&&(C=null,le());return}E!=="tile-select"&&D(),ht=E!=="tile-fill"&&E!=="tile-select",vt=pe(r.coord.x,r.coord.y,r.ref?.layerId??J().id),la(r.coord.x,r.coord.y,t.x,t.y)}),w.addEventListener("pointermove",e=>{let t=ya(e),r=i.paintedBackdrop,l=Oe(r,G,re,se);if(yt){G.panX+=t.x-qt,G.panY+=t.y-Kt,qt=t.x,Kt=t.y;return}if(Ae){let p=(t.x-l.x)/l.w,m=(t.y-l.y)/l.h,y=P.axisSpan;Ae==="origin"?(r.originU=p,r.originV=m):Ae==="x"?(r.vxU=(p-r.originU)/y,r.vxV=(m-r.originV)/y):Ae==="y"?(r.vyU=(p-r.originU)/y,r.vyV=(m-r.originV)/y):Ae==="z"&&(r.dzV=Math.min(-.005,m-r.originV)),nt(),H();return}let d=_t(t.x,t.y);if(ee=d.coord,Z=d.ref,Z){let p=xe(Z.layerId),m=p?.tiles[`${Z.x},${Z.y}`],y=p&&m?Q(p,m):qe(Z.x,Z.y);a("cursorCoord").textContent=`(${Z.x}, ${Z.y}) \u2022 Z${y} \u2022 ${p?.name??""}`}else if(ee){let p=qe(ee.x,ee.y);a("cursorCoord").textContent=`(${ee.x}, ${ee.y}) \u2022 ${p<0?"Vazio":`Z${p}`}`}else a("cursorCoord").textContent="\u2014";if(ht&&ee&&!E.startsWith("spawn-")&&E!=="elev-up"&&E!=="elev-down"){let p=pe(ee.x,ee.y,Z?.layerId??J().id);p!==vt&&(vt=p,la(ee.x,ee.y,t.x,t.y))}});let ha=()=>{yt=!1,Ae=null,ht=!1,vt=""};window.addEventListener("pointerup",ha),w.addEventListener("wheel",e=>{e.preventDefault(),G.zoom=Math.max(.45,Math.min(2.8,G.zoom-e.deltaY*.001)),Te()},{passive:!1});let va=e=>{if(!g||u)return;let t=e.key.toLowerCase();if((e.ctrlKey||e.metaKey)&&t==="s"){e.preventDefault(),Nt();return}let r=e.target?.tagName;if(!(r==="INPUT"||r==="SELECT"||r==="TEXTAREA")){if(e.code==="Space"){xt=!0;return}if((e.ctrlKey||e.metaKey)&&t==="z")e.preventDefault(),ca();else if((e.ctrlKey||e.metaKey)&&t==="y")e.preventDefault(),pa();else if(t==="b")N!=="tiles"&&ot("tiles"),De("tile-add");else if(t==="e")N!=="tiles"&&ot("tiles"),De("tile-erase");else if(t==="g")N!=="tiles"&&ot("tiles"),De("tile-fill");else if(t==="s")De("tile-select");else if(t==="v")De("pan");else if(e.key==="["){let l=[1,2,3,5];ft(l[Math.max(0,l.indexOf(ve)-1)])}else if(e.key==="]"){let l=[1,2,3,5];ft(l[Math.min(l.length-1,l.indexOf(ve)+1)])}}},xa=e=>{e.code==="Space"&&(xt=!1)},Sa=()=>{g&&!u&&(Ve(),Te())},ka=()=>{Ae=null,yt=!1,ht=!1,xt=!1};window.addEventListener("keydown",va),window.addEventListener("keyup",xa),window.addEventListener("resize",Sa),window.addEventListener("blur",ka);async function wa(e){let t=await Zt();A=t.stages,j=t.diskAvailable,Y();let r=A.find(p=>p.id===e),l=ze().find(p=>p.id===e),d=ye.findIndex(p=>p.id===e);if(r)i=F(r),B=`project:${r.id}`;else if(d>=0)i=F(ye[d]),B=`builtin:${d}`;else if(l)i=F(l),B=`custom:${l.id}`;else return;He(B),C=null,ke(i),z=i.layers[i.layers.length-1]?.id??i.layers[0].id,await ie(),K(),b=!1,Ve()}async function dn(){i=Et(10),ke(i),B="draft",He("draft"),C=null,z=i.layers[0].id,await ie(),K(),H(),Ve(),R("Nova fase em branco criada!")}return n?.startBlank?(i=Et(10),ke(i),B="draft",z=i.layers[0].id):n?.initialStageId&&await wa(n.initialStageId),on(),await ie(),Ve(),K(),ot("images"),b=!!n?.startBlank,h=requestAnimationFrame(zt),{loadStageById:wa,createBlankStageNow:dn,setVisible(e){g=e,e&&!u?(Ve(),cancelAnimationFrame(h),h=requestAnimationFrame(zt)):cancelAnimationFrame(h)},resizeCanvas(){Ve(),Te()},dispose(){u=!0,cancelAnimationFrame(h),window.removeEventListener("pointerup",ha),window.removeEventListener("keydown",va),window.removeEventListener("keyup",xa),window.removeEventListener("resize",Sa),window.removeEventListener("blur",ka)}}}typeof document<"u"&&!document.getElementById("gameCanvas")&&window.addEventListener("DOMContentLoaded",()=>{document.body.id=document.body.id||"junoStandaloneEditorRoot",Hn({root:document.body,hostId:document.body.id})});})();
