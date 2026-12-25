"use strict";(()=>{var to=Object.defineProperty;var ao=(n,o,t)=>o in n?to(n,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[o]=t;var Me=(n,o,t)=>ao(n,typeof o!="symbol"?o+"":o,t);var sn={swordsman:{id:"swordsman",heroId:"h1",tier:1,name:"Espadachim",shortName:"Espadachim",role:"Recruta \u2022 A\xE7o",emblem:"\u2694",emblemBg:"#1e40af",sprite:"swordsman",portrait:"swordsman",tagline:"Vers\xE1til e corajoso. Espada curta, broquel e golpes de empurr\xE3o.",bonusHp:0,bonusPm:0,bonusSpd:0,bonusJump:0,skills:["estocada","impacto"],passiveId:void 0,ultimateId:void 0,evolvesTo:["knight","templar"],recommendedStats:["str","vit"],statSynergyNote:"FOR eleva ATK/Colis\xE3o; VIT refor\xE7a HP e defesa de linha de frente.",accent:"#60a5fa"},knight:{id:"knight",heroId:"h1",tier:2,name:"Cavaleiro Sagrado",shortName:"Cavaleiro",role:"Guardi\xE3o \u2022 Lan\xE7a & Luz",emblem:"\u{1F6E1}",emblemBg:"#0369a1",sprite:"knight",portrait:"knight",tagline:"Vanguarda m\xF3vel de armadura alada. Alcance, investidas e Ring-Outs precisos.",bonusHp:28,bonusPm:1,bonusSpd:1,bonusJump:0,skills:["lanca_celeste","investida_solar","golpe_alado"],passiveId:"voto_cavaleiro",ultimateId:"egide_aurora",parentClassId:"swordsman",recommendedStats:["str","vit","int"],statSynergyNote:"Golpes h\xEDbridos de Luz usam 70% do maior ATK/MATK.",accent:"#38bdf8"},templar:{id:"templar",heroId:"h1",tier:2,name:"Templ\xE1rio",shortName:"Templ\xE1rio",role:"Paladino \u2022 \xC9gide Solar",emblem:"\u26E8",emblemBg:"#991b1b",sprite:"templar",portrait:"templar",tagline:"Basti\xE3o dourado com escudo-torre. Protege o esquadr\xE3o e consagra o terreno.",bonusHp:46,bonusPm:0,bonusSpd:0,bonusJump:0,skills:["escudo_juizo","consagracao","protecao_real"],passiveId:"egide_divina",ultimateId:"juizo_egide",parentClassId:"swordsman",recommendedStats:["vit","str","int"],statSynergyNote:"VIT maximiza HP/DEF; skills solares usam 70% do maior ATK/MATK.",accent:"#f59e0b"},archer_novice:{id:"archer_novice",heroId:"h2",tier:1,name:"Arqueiro",shortName:"Arqueiro",role:"Recruta \u2022 Arco",emblem:"\u{1F3F9}",emblemBg:"#166534",sprite:"archer-novice",portrait:"archer-novice",tagline:"Atirador \xE1gil com arco de ca\xE7a simples e bom controle de dist\xE2ncia.",bonusHp:0,bonusPm:0,bonusSpd:0,bonusJump:0,skills:["flecha_alta"],passiveId:"olho_altitude",ultimateId:void 0,evolvesTo:["hunter","druid"],recommendedStats:["dex","agi","luk"],statSynergyNote:"DES escala DIST e Cr\xEDtico; se evoluir para Druida, 75% de DIST vira ATK e MATK.",accent:"#4ade80"},hunter:{id:"hunter",heroId:"h2",tier:2,name:"Ca\xE7ador Real",shortName:"Ca\xE7ador",role:"Atirador \u2022 Vento",emblem:"\u{1F3F9}",emblemBg:"#15803d",sprite:"archer",portrait:"archer",tagline:"Mestre da altitude e de disparos perfurantes com grande mobilidade vertical.",bonusHp:18,bonusPm:0,bonusSpd:2,bonusJump:0,skills:["chuva_flechas","tiro_perfurante","marca_cacador"],passiveId:"mira_vento",ultimateId:"tempestade_plumas",parentClassId:"archer_novice",recommendedStats:["dex","agi","luk"],statSynergyNote:"Disparos escalam 100% com DIST (DES) e b\xF4nus de terreno alto.",accent:"#86efac"},druid:{id:"druid",heroId:"h2",tier:2,name:"Druida",shortName:"Druida",role:"Xam\xE3 \u2022 Metamorfose",emblem:"\u{1F43A}",emblemBg:"#065f46",sprite:"druid",portrait:"druid",tagline:"Alterna livremente entre Forma Humana, Lobo Espiritual e Urso Guardi\xE3o!",bonusHp:32,bonusPm:0,bonusSpd:1,bonusJump:0,skills:["forma_lobo","forma_urso","espinhos_juno"],passiveId:"instinto_selvagem",ultimateId:"furia_fauna",parentClassId:"archer_novice",recommendedStats:["dex","int","str"],statSynergyNote:"Sintonia Selvagem: converte 75% de DIST (DES/Arco) em ATK e MATK; Feras usam o maior stat!",accent:"#34d399"},acolyte:{id:"acolyte",heroId:"h3",tier:1,name:"Novi\xE7a",shortName:"Novi\xE7a",role:"Recruta \u2022 F\xE9",emblem:"\u271A",emblemBg:"#0284c7",sprite:"acolyte",portrait:"acolyte",tagline:"Devota de luz simples que sustenta a equipe com curas e ondas sagradas.",bonusHp:0,bonusPm:0,bonusSpd:0,bonusJump:0,skills:["luz_curativa","onda_solar"],passiveId:void 0,ultimateId:void 0,evolvesTo:["priestess","monk"],recommendedStats:["int","vit"],statSynergyNote:"INT amplia curas e Luz; se evoluir para Monge, 75% de MATK converte em ATK.",accent:"#7dd3fc"},priestess:{id:"priestess",heroId:"h3",tier:2,name:"Sacerdotisa",shortName:"Sacerdotisa",role:"Celeste \u2022 Luz",emblem:"\u2726",emblemBg:"#a16207",sprite:"priestess",portrait:"priestess",tagline:"Or\xE1culo de Juno. Cura global, purifica\xE7\xE3o e feixes sagrados contra Harpias.",bonusHp:20,bonusPm:0,bonusSpd:1,bonusJump:0,skills:["julgamento_juno","prece_aurora","chama_sacra"],passiveId:"graca_juno",ultimateId:"halito_sol",parentClassId:"acolyte",recommendedStats:["int","vit","luk"],statSynergyNote:"INT potencializa todas as curas, feixes sagrados e dano elemental.",accent:"#fde047"},monk:{id:"monk",heroId:"h3",tier:2,name:"Monge Sagrado",shortName:"Monge",role:"Punho Sagrado \u2022 Combo",emblem:"\u270A",emblemBg:"#b45309",sprite:"monk",portrait:"monk",tagline:"Artista marcial veloz que atravessa o mapa e arremessa inimigos com palmas de luz.",bonusHp:38,bonusPm:1,bonusSpd:3,bonusJump:0,skills:["punho_vendaval","palma_espiritual","passo_relampago"],passiveId:"punho_zen",ultimateId:"cem_sois",parentClassId:"acolyte",recommendedStats:["str","int","agi"],statSynergyNote:"Ki Devoto: converte 75% de MATK (INT) em ATK; Punhos e Palmas escalam pelo maior stat!",accent:"#fb923c"},thief:{id:"thief",heroId:"h4",tier:1,name:"Gatuno",shortName:"Gatuno",role:"Recruta \u2022 Emboscada",emblem:"\u{1F5E1}",emblemBg:"#0f766e",sprite:"thief",portrait:"thief",tagline:"Batedor \xE1gil com salto alto, esquiva natural e adagas duplas fatais pelas costas.",bonusHp:0,bonusPm:0,bonusSpd:0,bonusJump:0,skills:["golpe_sombra"],passiveId:"instinto_ladino",ultimateId:void 0,evolvesTo:["assassin","corsair"],recommendedStats:["agi","dex","str"],statSynergyNote:"Dual Wield liberado; golpes usam o maior entre ATK/DIST (50% de DIST soma em ATK).",accent:"#2dd4bf"},assassin:{id:"assassin",heroId:"h4",tier:2,name:"Assassino",shortName:"Assassino",role:"Sombra \u2022 Cr\xEDtico & Veneno",emblem:"\u{1F977}",emblemBg:"#581c87",sprite:"assassin",portrait:"assassin",tagline:"Executa alvos isolados com l\xE2minas t\xF3xicas, fuma\xE7a t\xE1tica e b\xF4nus extremo nas costas.",bonusHp:16,bonusPm:1,bonusSpd:2,bonusJump:0,skills:["ataque_duplo","laminas_venenosas","bomba_fumaca"],passiveId:"olho_letal",ultimateId:"execucao_sombria",parentClassId:"thief",recommendedStats:["agi","str","luk"],statSynergyNote:"Skills Adaptativas aproveitam tanto FOR quanto DES + acertos cr\xEDticos pelas costas.",accent:"#c084fc"},corsair:{id:"corsair",heroId:"h4",tier:2,name:"Cors\xE1rio",shortName:"Cors\xE1rio",role:"Duelista \u2022 Arp\xE3o & P\xF3lvora",emblem:"\u2693",emblemBg:"#1e3a8a",sprite:"corsair",portrait:"corsair",tagline:"Usa Arp\xE3o dos C\xE9us para puxar Harpias da borda direto para barris explosivos e abismos!",bonusHp:28,bonusPm:0,bonusSpd:1,bonusJump:0,skills:["arpao_tatico","tiro_pistol","abordagem_audaz"],passiveId:"lei_corsario",ultimateId:"salva_canhao",parentClassId:"thief",recommendedStats:["str","dex","agi"],statSynergyNote:"Combina Pux\xE3o (Arp\xE3o) e Empurr\xE3o com escalamento Adaptativo de ATK/DIST.",accent:"#38bdf8"},mage:{id:"mage",heroId:"h5",tier:1,name:"Mago",shortName:"Mago",role:"Recruta \u2022 Arcano",emblem:"\u{1F52E}",emblemBg:"#3730a3",sprite:"mage",portrait:"mage",tagline:"Conjurador elemental de longo alcance com chamas cont\xEDnuas e rajadas que empurram.",bonusHp:0,bonusPm:0,bonusSpd:0,bonusJump:0,skills:["seta_ignea","escudo_runico"],passiveId:void 0,ultimateId:void 0,evolvesTo:["wizard","alchemist"],recommendedStats:["int","vit","luk"],statSynergyNote:"Todo arsenal escala 100% com INT (MATK) e Dano Elemental.",accent:"#818cf8"},wizard:{id:"wizard",heroId:"h5",tier:2,name:"Arcanista",shortName:"Arcanista",role:"Gr\xE3o-Mago \u2022 Trov\xE3o & Fogo",emblem:"\u26A1",emblemBg:"#4c1d95",sprite:"wizard",portrait:"wizard",tagline:"Devasta forma\xE7\xF5es inteiras com raios anti-a\xE9reos, meteoros e teleporte arcano.",bonusHp:16,bonusPm:0,bonusSpd:2,bonusJump:0,skills:["relampago_cadeia","meteoro_cinza","teleporte_arcano"],passiveId:"coracao_arcano",ultimateId:"cataclismo_juno",parentClassId:"mage",recommendedStats:["int","luk","vit"],statSynergyNote:"INT potencializa dano em \xE1rea, Cr\xEDtico m\xE1gico com SOR e b\xF4nus elemental.",accent:"#a78bfa"},alchemist:{id:"alchemist",heroId:"h5",tier:2,name:"Alquimista",shortName:"Alquimista",role:"Engenheiro \u2022 Barris & Elixires",emblem:"\u2697",emblemBg:"#065f46",sprite:"alchemist",portrait:"alchemist",tagline:"Planta Barris Explosivos no meio da arena para combos letais com toda a equipe!",bonusHp:26,bonusPm:0,bonusSpd:1,bonusJump:0,skills:["barril_alquimico","frasco_corrosivo","elixir_vital"],passiveId:"alquimia_viva",ultimateId:"grande_transmutacao",parentClassId:"mage",recommendedStats:["int","vit","dex"],statSynergyNote:"Frascos e Elixires escalam com MATK (INT); cria barris em qualquer tile vazio.",accent:"#10b981"}};var ln={h1:{maxHp:135,maxPa:2,maxPm:3,spd:13,jump:1},h2:{maxHp:98,maxPa:2,maxPm:3,spd:16,jump:2},h3:{maxHp:95,maxPa:2,maxPm:3,spd:14,jump:1},h4:{maxHp:92,maxPa:2,maxPm:4,spd:17,jump:2},h5:{maxHp:88,maxPa:2,maxPm:3,spd:13,jump:1}};var dn="cronicas-de-juno-editor-draft-v1",Ft="cronicas-de-juno-custom-stages-v1",cn="cronicas-de-juno-editor-selected-v1";function dt(n){return Array.isArray(n.layers)&&n.layers.length>0}function ce(n,o,t){return t?`${t}:${n},${o}`:`${n},${o}`}function ct(n){let o=n.lastIndexOf(":"),r=(o>=0?n.slice(o+1):n).split(",");if(r.length!==2)return null;let c=Number(r[0]),p=Number(r[1]);return!Number.isFinite(c)||!Number.isFinite(p)?null:o>=0?{layerId:n.slice(0,o),x:c,y:p}:{x:c,y:p}}function te(n,o){return o.elev??n.elev}function He(n,o){return(n.offsetZ??0)+(o.offsetZ??0)}function lt(n,o,t,r){let c=Math.abs(t??-.075)||.075;return n-o/c+r*1e-4}function We(n,o,t,r){let c=n.gridSize;if(o<0||t<0||o>=c||t>=c)return[];let p=`${o},${t}`,u=!!n.blockedTiles?.some(m=>m.x===o&&m.y===t);if(dt(n)){let m=[],_=n.paintedBackdrop?.dzV;if(n.layers.forEach((M,v)=>{let N=M.tiles?.[p];if(!N)return;let P=Math.max(0,Math.round(te(M,N))),i=He(M,N);m.push({x:o,y:t,layerId:M.id,layerName:M.name,layerIdx:v,elev:P,offsetZ:i,score:lt(P,i,_,v),blocked:N.blocked===!0,terrain:N.terrain,bridge:N.bridge,stair:N.stair})}),m.length>1&&m.sort((M,v)=>M.score-v.score),m.length>0&&u){let M=m[m.length-1],N=n.layers[M.layerIdx]?.tiles?.[p];N&&N.blocked===void 0&&(M.blocked=!0)}return m}let y=(r??n.elevMap)[t]?.[o]??-1;if(y<0)return[];let T=n.paintedBackdrop,L=T?(T.elevOffsets?.[y]??0)+(T.tileHeightOffsets?.[p]??0):0;return[{x:o,y:t,layerId:"",layerName:n.floorNames?.[y]?.trim()||`Andar ${y}`,layerIdx:0,elev:y,offsetZ:L,score:lt(y,L,T?.dzV,0),blocked:u}]}function no(n,o){let t=n.gridSize,r=[];if(dt(n)){let c=new Set((n.blockedTiles??[]).map(g=>`${g.x},${g.y}`)),p=n.paintedBackdrop?.dzV,u=new Map;if(n.layers.forEach((g,y)=>{if(g.tiles)for(let T of Object.values(g.tiles)){let{x:L,y:m}=T;if(L<0||m<0||L>=t||m>=t)continue;let _=Math.max(0,Math.round(te(g,T))),M=He(g,T),v={x:L,y:m,layerId:g.id,layerName:g.name,layerIdx:y,elev:_,offsetZ:M,score:lt(_,M,p,y),blocked:T.blocked===!0,terrain:T.terrain,bridge:T.bridge,stair:T.stair};r.push(v);let N=`${L},${m}`,P=u.get(N);(!P||v.score>=P.score)&&u.set(N,v)}}),c.size>0)for(let g of c){let y=u.get(g);if(!y)continue;let T=n.layers[y.layerIdx]?.tiles?.[g];T&&T.blocked===void 0&&(y.blocked=!0)}return r}for(let c=0;c<t;c++)for(let p=0;p<t;p++){let u=We(n,p,c,o);u.length>0&&r.push(u[0])}return r}function se(n,o,t,r,c){let p=We(n,o,t,c);if(p.length===0)return null;if(r){let u=p.find(g=>g.layerId===r);if(u)return u}return p[p.length-1]}function xa(n,o,t,r,c){if(dt(o)){let g=c||se(o,t,r)?.layerId;if(g){let m=ce(t,r,g),_=n[m];if(_)return{key:m,prop:_}}let y=`${t},${r}`,T=n[y];if(!T)return null;if(!g)return{key:y,prop:T};let L=se(o,t,r);return L&&L.layerId===g?{key:y,prop:T}:null}let p=`${t},${r}`,u=n[p];return u?{key:p,prop:u}:null}function pn(n,o,t,r,c){let p=`${o},${t}`;if(dt(n)){if(n.props[p]){let u=se(n,o,t);if(u){if(u.layerId!==r){let g=ce(o,t,u.layerId);n.props[g]||(n.props[g]=n.props[p])}delete n.props[p]}}n.props[ce(o,t,r)]=c}else n.props[p]=c}function Ut(n,o,t,r){let c=`${o},${t}`;if(dt(n)){let p=ce(o,t,r);if(n.props[p])return delete n.props[p],!0;if(n.props[c]){let u=se(n,o,t);if(u&&u.layerId===r)return delete n.props[c],!0}return!1}return n.props[c]?(delete n.props[c],!0):!1}function un(n){let o=pt(n),t=new Set,r=new Map;for(let u=0;u<o.length;u++){let g=o[u],y=g.id&&g.id.trim()?g.id.trim():`layer-${u}`,T=y,L=1;for(;t.has(T);)T=`${y}-${L++}`;T!==g.id&&(r.set(g.id,T),g.id=T),t.add(T)}if(r.size>0)for(let u of n.spawns)u.layerId&&r.has(u.layerId)&&(u.layerId=r.get(u.layerId));let c={};for(let[u,g]of Object.entries(n.props??{})){let y=ct(u);if(!y){c[u]=g;continue}if(y.layerId){let T=r.get(y.layerId)??y.layerId;c[ce(y.x,y.y,T)]=g}else{let T=se(n,y.x,y.y);if(T?.layerId){let L=ce(y.x,y.y,T.layerId);c[L]||(c[L]=g)}else c[u]=g}}n.props=c;for(let u of n.blockedTiles??[]){let g=se(n,u.x,u.y);if(!g?.layerId)continue;let y=o[g.layerIdx]?.tiles?.[`${u.x},${u.y}`];y&&y.blocked===void 0&&(y.blocked=!0)}let p=(u,g)=>{for(let y of u??[]){let T=se(n,y.x,y.y);if(!T?.layerId)continue;let L=o[T.layerIdx]?.tiles?.[`${y.x},${y.y}`];L&&L.terrain===void 0&&(L.terrain=g)}};p(n.waterTiles,"water"),p(n.stoneTiles,"stone"),p(n.grassTiles,"grass"),p(n.sandTiles,"sand");for(let u of n.bridges??[]){let g=se(n,u.x,u.y);if(!g?.layerId)continue;let y=o[g.layerIdx]?.tiles?.[`${u.x},${u.y}`];y&&y.bridge===void 0&&(y.bridge={axis:u.axis,style:u.style})}for(let u of n.stairs??[]){let g=se(n,u.x,u.y);if(!g?.layerId)continue;let y=o[g.layerIdx]?.tiles?.[`${u.x},${u.y}`];y&&y.stair===void 0&&(y.stair=u.dir)}}function pt(n){if(Array.isArray(n.layers)&&n.layers.length>0){for(let c of n.layers)(!c.tiles||typeof c.tiles!="object")&&(c.tiles={}),c.visible===void 0&&(c.visible=!0),c.locked===void 0&&(c.locked=!1);return n.layers}let o=n.gridSize,t=new Map;t.set(0,{});for(let c=0;c<o;c++)for(let p=0;p<o;p++){let u=n.elevMap[c]?.[p]??-1;if(u<0)continue;t.has(u)||t.set(u,{});let g=`${p},${c}`,y=n.paintedBackdrop?.tileHeightOffsets?.[g];t.get(u)[g]={x:p,y:c,...y?{offsetZ:y}:{}}}let r=Array.from(t.entries()).sort(([c],[p])=>c-p).map(([c,p])=>{let u=n.paintedBackdrop?.elevOffsets?.[c];return{id:`layer-${c}`,name:n.floorNames?.[c]?.trim()||`Layer ${c}`,elev:c,...u?{offsetZ:u}:{},visible:!0,locked:!1,tiles:p}});return n.layers=r,r}function ut(n){pt(n).forEach((t,r)=>{let c=t.elev,p=r-c;if(t.elev=r,p!==0){for(let u of Object.values(t.tiles))if(u.elev!==void 0){let g=Math.max(0,u.elev+p);g===r?delete u.elev:u.elev=g}}}),Y(n)}function Y(n){let o=pt(n),t=n.gridSize,r=[],c={},p=[],u=[],g=[];for(let m=0;m<t;m++)r.push(Array(t).fill(-1)),p.push(Array(t).fill(-1)),u.push(Array(t).fill(-1/0)),g.push(Array(t).fill(void 0));let y=n.paintedBackdrop?.dzV;o.forEach((m,_)=>{for(let M of Object.values(m.tiles)){let{x:v,y:N}=M;if(v<0||N<0||v>=t||N>=t)continue;let P=Math.max(0,Math.round(te(m,M))),i=He(m,M),Te=lt(P,i,y,_);if(Te>=u[N][v]){u[N][v]=Te,p[N][v]=P,r[N][v]=P,g[N][v]=M.blocked;let Be=`${v},${N}`;Math.abs(i)>=1e-4?c[Be]=i:delete c[Be]}}}),n.elevMap=r,n.paintedBackdrop&&(n.paintedBackdrop.elevOffsets={},n.paintedBackdrop.tileHeightOffsets=c);let T=new Set((n.blockedTiles??[]).map(m=>`${m.x},${m.y}`)),L=[];for(let m=0;m<t;m++)for(let _=0;_<t;_++){if(r[m][_]<0)continue;let M=`${_},${m}`,v=g[m][_];(v===!0||v===void 0&&T.has(M))&&L.push({x:_,y:m})}n.blockedTiles=L}function mn(n,o,t){let r=n,c=`layer-${r}`;for(;o.some(p=>p.id===c);)r++,c=`layer-${r}-${Date.now().toString(36).slice(-3)}`;return{id:c,name:t??`Layer ${n}`,elev:n,offsetZ:0,visible:!0,locked:!1,tiles:{}}}function K(n){return JSON.parse(JSON.stringify(n))}function qt(n=10){let o=Math.max(4,Math.min(24,Math.floor(n))),t=[];for(let r=0;r<o;r++){let c=[];for(let p=0;p<o;p++){let u=p===0||r===0||p===o-1||r===o-1;c.push(u?-1:0)}t.push(c)}return{id:`custom-stage-${Date.now().toString(36)}`,number:99,name:"Nova Fase",subtitle:"Cen\xE1rio Customizado",theme:"morning",turnLimit:15,gridSize:o,skyBackgroundUrl:"./assets/bg/sky-clouds-juno.jpg",paintedBackdrop:{imageUrl:"",imageAspect:16/9,originU:.5,originV:.25,vxU:.042,vxV:.028,vyU:-.042,vyV:.028,dzV:-.075,fitMode:"contain",floorScale:.92,floorOffsetX:0,floorOffsetY:0,floorOpacity:1,elevOffsets:{},tileHeightOffsets:{}},blockedTiles:[],elevMap:t,waterTiles:[],stoneTiles:[],grassTiles:[],sandTiles:[],stairs:[],bridges:[],walls:[],vines:[],waterfallEdges:[],props:{},spawns:[{id:"h1",name:"Cavaleiro Sagrado",lvl:1,team:"hero",role:"Guardi\xE3o \u2022 Luz",emblem:"\u{1F6E1}",emblemBg:"#0369a1",sprite:"knight",x:Math.min(o-2,2),y:Math.min(o-2,4),facing:"E",maxHp:145,maxPa:3,maxPm:4,spd:13,jump:1,flying:!1,skills:["estocada","impacto","investida_solar","bastiao"],passiveId:"baluarte_juno",ultimateId:"egide_aurora"},{id:"h2",name:"Arqueiro Real",lvl:1,team:"hero",role:"Atirador \u2022 Vento",emblem:"\u{1F3F9}",emblemBg:"#15803d",sprite:"archer",x:Math.min(o-2,2),y:Math.min(o-2,2),facing:"E",maxHp:105,maxPa:3,maxPm:4,spd:16,jump:2,flying:!1,skills:["flecha_alta","tiro_repulsor","chuva_flechas","salto_acrobatico"],passiveId:"olho_altitude",ultimateId:"tempestade_plumas"},{id:"h3",name:"Sacerdotisa",lvl:1,team:"hero",role:"Celeste \u2022 Luz",emblem:"\u271A",emblemBg:"#a16207",sprite:"priestess",x:Math.min(o-2,3),y:Math.min(o-2,3),facing:"E",maxHp:100,maxPa:3,maxPm:4,spd:14,jump:1,flying:!1,skills:["onda_solar","luz_curativa","julgamento_juno","bencao_celeste"],passiveId:"aura_celestial",ultimateId:"halito_sol"},{id:"e1",name:"Harpia Vento",lvl:1,team:"enemy",role:"Voador \u2022 Vento",emblem:"\u{1FAB6}",emblemBg:"#7e22ce",sprite:"harpy-wind",x:Math.max(1,o-3),y:Math.max(1,3),facing:"W",maxHp:82,maxPa:2,maxPm:3,spd:12,jump:2,flying:!0,skills:["garras","rajada_vento"]}]}}function fn(n){let o=[],t=[],r=n.gridSize,c=new Set((n.waterTiles??[]).map(v=>`${v.x},${v.y}`)),p=new Set((n.bridges??[]).map(v=>`${v.x},${v.y}`)),u=dt(n),g=0,y=0,T=no(n);for(let v of T)v.blocked||(g++,(We(n,v.x+1,v.y).length===0||We(n,v.x-1,v.y).length===0||We(n,v.x,v.y+1).length===0||We(n,v.x,v.y-1).length===0)&&y++);let L=new Set,m=n.spawns.filter(v=>v.team==="hero"),_=n.spawns.filter(v=>v.team==="enemy");m.length===0&&o.push("Adicione pelo menos 1 her\xF3i."),_.length===0&&o.push("Adicione pelo menos 1 inimigo."),g===0&&o.push("Nenhum tile caminh\xE1vel (elev >= 0) definido.");for(let v of n.spawns){let N=`${v.x},${v.y}`,P=se(n,v.x,v.y,v.layerId);v.layerId&&u&&P&&P.layerId!==v.layerId&&t.push(`${v.name} referencia layer "${v.layerId}" ausente em (${v.x},${v.y}); usando "${P.layerName}".`);let i=ce(v.x,v.y,u?P?.layerId:void 0);L.has(i)&&o.push(`Spawn duplicado em (${v.x},${v.y}) [${v.name}].`),L.add(i),P?P.blocked?o.push(`${v.name} est\xE1 em tile bloqueado (${v.x},${v.y}).`):(P.terrain==="water"||!P.terrain&&c.has(N))&&!P.bridge&&!p.has(N)&&!v.flying&&t.push(`${v.name} inicia dentro da \xE1gua (${v.x},${v.y}).`):o.push(`${v.name} est\xE1 em abismo (${v.x},${v.y}).`);let Be=xa(n.props,n,v.x,v.y,P?.layerId)?.prop;Be&&["pillar","pillar-broken","crate","barrel","barrel-explosive","boulder"].includes(Be)&&o.push(`${v.name} est\xE1 sobre o prop "${Be}" (${v.x},${v.y}).`)}if(m.length>0&&_.length>0){let v=m[0],N=se(n,v.x,v.y,v.layerId);if(N){let P=ce(N.x,N.y,N.layerId),i=new Set([P]),Te=[N],Be=[[1,0],[-1,0],[0,1],[0,-1]];for(;Te.length>0;){let ie=Te.shift();for(let[Ee,Q]of Be){let w=ie.x+Ee,U=ie.y+Q;if(!(w<0||U<0||w>=r||U>=r))for(let pe of We(n,w,U)){if(pe.blocked||Math.abs(pe.elev-ie.elev)>1)continue;let Xe=ce(pe.x,pe.y,pe.layerId);i.has(Xe)||(i.add(Xe),Te.push(pe))}}}_.filter(ie=>{let Ee=se(n,ie.x,ie.y,ie.layerId);return Ee?i.has(ce(Ee.x,Ee.y,Ee.layerId)):!1}).length===0&&t.push("Nenhum inimigo \xE9 alcan\xE7\xE1vel a p\xE9 (\u0394\u22641) pelo 1\xBA her\xF3i (verifique escadas/desn\xEDveis).")}}let M=Object.values(n.props).filter(v=>v==="barrel-explosive").length;return{walkableTiles:g,ringoutEdgeTiles:y,heroCount:m.length,enemyCount:_.length,barrelCount:M,errors:o,warnings:t}}function Ye(n){try{let o=JSON.parse(n);return!o||typeof o!="object"?{error:"JSON inv\xE1lido."}:typeof o.gridSize!="number"||o.gridSize<4||o.gridSize>24?{error:'Campo "gridSize" ausente ou fora do intervalo (4\u201324).'}:!Array.isArray(o.elevMap)||o.elevMap.length!==o.gridSize?{error:'Campo "elevMap" precisa ser uma matriz gridSize \xD7 gridSize.'}:Array.isArray(o.spawns)?{stage:{id:typeof o.id=="string"&&o.id.trim()?o.id.trim():`import-${Date.now().toString(36)}`,number:typeof o.number=="number"?o.number:99,name:typeof o.name=="string"&&o.name.trim()?o.name.trim():"Fase Importada",subtitle:typeof o.subtitle=="string"?o.subtitle:"Importada via JSON",theme:o.theme==="breezy"||o.theme==="sunset"?o.theme:"morning",turnLimit:typeof o.turnLimit=="number"?Math.max(5,Math.floor(o.turnLimit)):15,gridSize:Math.floor(o.gridSize),skyBackgroundUrl:typeof o.skyBackgroundUrl=="string"?o.skyBackgroundUrl:"./assets/bg/sky-clouds-juno.jpg",paintedBackdrop:o.paintedBackdrop?{...o.paintedBackdrop}:void 0,blockedTiles:Array.isArray(o.blockedTiles)?o.blockedTiles:[],floorNames:o.floorNames&&typeof o.floorNames=="object"?{...o.floorNames}:{},layers:Array.isArray(o.layers)?o.layers.map(r=>{let c={};if(r.tiles&&typeof r.tiles=="object")for(let[p,u]of Object.entries(r.tiles))u&&typeof u=="object"&&(c[p]={...u});return{...r,tiles:c}}):void 0,elevMap:o.elevMap.map(r=>Array.isArray(r)?r.map(c=>typeof c=="number"?Math.floor(c):-1):[]),waterTiles:Array.isArray(o.waterTiles)?o.waterTiles:[],stoneTiles:Array.isArray(o.stoneTiles)?o.stoneTiles:[],grassTiles:Array.isArray(o.grassTiles)?o.grassTiles:[],sandTiles:Array.isArray(o.sandTiles)?o.sandTiles:[],stairs:Array.isArray(o.stairs)?o.stairs:[],bridges:Array.isArray(o.bridges)?o.bridges:[],walls:Array.isArray(o.walls)?o.walls:[],vines:Array.isArray(o.vines)?o.vines:[],waterfallEdges:Array.isArray(o.waterfallEdges)?o.waterfallEdges:[],props:o.props&&typeof o.props=="object"?{...o.props}:{},spawns:o.spawns.map(r=>({...r})),maxDeploy:typeof o.maxDeploy=="number"?Math.max(1,Math.floor(o.maxDeploy)):void 0,deployTiles:Array.isArray(o.deployTiles)?o.deployTiles.map(r=>({...r})):void 0}}:{error:'Campo "spawns" precisa ser uma lista de unidades.'}}catch(o){return{error:o instanceof Error?o.message:"Erro ao interpretar JSON."}}}function bn(n){let o=K(n);return o.paintedBackdrop?.imageUrl?.startsWith("data:")&&(o.paintedBackdrop.imageUrl="./assets/bg/SEU_CHAO.png"),o.skyBackgroundUrl?.startsWith("data:")&&(o.skyBackgroundUrl="./assets/bg/SEU_FUNDO.jpg"),`// Cole dentro do array STAGES em src/data/stages.ts
${JSON.stringify(o,null,2)},`}function gn(n){let o=new Blob([JSON.stringify(n,null,2)],{type:"application/json"}),t=URL.createObjectURL(o),r=document.createElement("a");r.href=t,r.download=`${n.id||"fase-juno"}.json`,document.body.appendChild(r),r.click(),r.remove(),window.setTimeout(()=>URL.revokeObjectURL(t),1e3)}function wa(n){try{return typeof localStorage>"u"?{ok:!1,error:"localStorage indispon\xEDvel."}:(localStorage.setItem(dn,JSON.stringify(n)),{ok:!0})}catch{return{ok:!1,error:"Imagem muito grande para o localStorage (~5 MB). Exporte o JSON ou use uma imagem menor."}}}function Vt(){try{if(typeof localStorage>"u")return null;let n=localStorage.getItem(dn);return n?Ye(n).stage??null:null}catch{return null}}function Je(){try{if(typeof localStorage>"u")return[];let n=localStorage.getItem(Ft);if(!n)return[];let o=JSON.parse(n);return Array.isArray(o)?o.map(t=>Ye(JSON.stringify(t)).stage).filter(t=>!!t):[]}catch{return[]}}function wt(n){try{if(typeof localStorage>"u")return{ok:!1,error:"localStorage indispon\xEDvel."};let o=Je().filter(t=>t.id!==n.id);return o.push(n),localStorage.setItem(Ft,JSON.stringify(o)),{ok:!0}}catch{return{ok:!1,error:"Limite do localStorage atingido (~5 MB). Exporte o JSON ou reduza a imagem."}}}function Ce(n){try{typeof localStorage<"u"&&localStorage.setItem(cn,n)}catch{}}function hn(){try{return typeof localStorage>"u"?null:localStorage.getItem(cn)}catch{return null}}function Sa(){return typeof window<"u"&&(window.location.protocol==="http:"||window.location.protocol==="https:")}async function ka(){if(!Sa())return{stages:[],diskAvailable:!1};try{let n=await fetch("/api/stages",{cache:"no-store"});if(n.ok){let o=await n.json();if(Array.isArray(o?.stages))return{stages:o.stages.map(r=>Ye(JSON.stringify(r)).stage).filter(r=>!!r),diskAvailable:!0}}}catch{}try{let n=await fetch("./assets/stages/index.json",{cache:"no-store"});if(!n.ok)return{stages:[],diskAvailable:!1};let o=await n.json(),t=Array.isArray(o?.files)?o.files:[],r=[];for(let c of t)if(!(!c.fileName||typeof c.fileName!="string")&&!(c.fileName.includes("/")||c.fileName.includes("\\")||c.fileName.includes("..")))try{let p=await fetch(`./assets/stages/${encodeURIComponent(c.fileName)}`,{cache:"no-store"});if(!p.ok)continue;let u=Ye(await p.text()).stage;u&&r.push(u)}catch{}return{stages:r,diskAvailable:!1}}catch{return{stages:[],diskAvailable:!1}}}async function yn(n){if(Sa())try{let t=await fetch("/api/stages/save",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({stage:n})});if(t.ok){let r=await t.json();if(r?.ok)return wt(n),{ok:!0,savedTo:"disk",fileName:r.fileName}}}catch{}let o=wt(n);return o.ok?{ok:!0,savedTo:"local"}:{ok:!1,savedTo:"local",error:o.error}}async function vn(n){if(Sa())try{if((await fetch(`/api/stages/${encodeURIComponent(n)}`,{method:"DELETE"})).ok)return{ok:!0,deletedFrom:"disk"}}catch{}return{ok:!0,deletedFrom:"local"}}function Ta(n,o,t){return[{id:"h1",name:"Cavaleiro Sagrado",lvl:1,team:"hero",role:"Guardi\xE3o \u2022 Luz",emblem:"\u{1F6E1}",emblemBg:"#0369a1",sprite:"knight",x:n[0],y:n[1],facing:"E",maxHp:135,maxPa:2,maxPm:3,spd:13,jump:1,flying:!1,skills:["estocada","impacto"],passiveId:void 0,ultimateId:void 0},{id:"h2",name:"Arqueiro Real",lvl:1,team:"hero",role:"Atirador \u2022 Vento",emblem:"\u{1F3F9}",emblemBg:"#15803d",sprite:"archer",x:o[0],y:o[1],facing:"E",maxHp:98,maxPa:2,maxPm:3,spd:16,jump:2,flying:!1,skills:["flecha_alta"],passiveId:"olho_altitude",ultimateId:void 0},{id:"h3",name:"Sacerdotisa",lvl:1,team:"hero",role:"Celeste \u2022 Luz",emblem:"\u271A",emblemBg:"#a16207",sprite:"priestess",x:t[0],y:t[1],facing:"E",maxHp:95,maxPa:2,maxPm:3,spd:14,jump:1,flying:!1,skills:["luz_curativa","onda_solar"],passiveId:void 0,ultimateId:void 0}]}var we=[{id:"cliff-of-harpies",number:1,name:"Penhasco das Harpias",subtitle:"Cen\xE1rio Ilustrado \u2022 Eleva\xE7\xE3o 3D",theme:"morning",turnLimit:15,gridSize:10,skyBackgroundUrl:"./assets/bg/sky-clouds-juno.jpg",paintedBackdrop:{imageUrl:"./assets/bg/stage1-penhasco-clean.jpg",imageAspect:16/9,originU:.4768,originV:.3178,vxU:.0412,vxV:.0282,vyU:-.0434,vyV:.0318,dzV:-.095,fitMode:"cover",floorScale:1,floorOffsetX:0,floorOffsetY:0,floorOpacity:1,elevOffsets:{},tileHeightOffsets:{},waterfallSpot:{u:.49,v:.91,widthU:.075}},blockedTiles:[],elevMap:[[-1,-1,-1,-1,-1,-1,0,0,-1,-1],[-1,2,2,-1,0,0,0,0,0,-1],[2,2,2,-1,0,0,0,0,0,-1],[2,2,2,-1,0,0,0,0,0,-1],[2,2,2,1,0,0,0,0,-1,-1],[2,2,1,1,0,0,0,0,-1,-1],[-1,-1,1,1,0,0,0,0,-1,-1],[-1,-1,-1,0,0,0,0,-1,-1,-1],[-1,-1,-1,-1,0,0,-1,-1,-1,-1],[-1,-1,-1,-1,-1,0,-1,-1,-1,-1]],waterTiles:[],bridges:[],stairs:[],walls:[],vines:[],waterfallEdges:[],props:{"3,7":"crate","4,7":"barrel","5,7":"crate","7,4":"barrel-explosive"},maxDeploy:3,deployTiles:[{x:2,y:5},{x:2,y:2},{x:4,y:2},{x:1,y:3},{x:1,y:4},{x:3,y:5}],spawns:[...Ta([2,5],[2,2],[4,2]),{id:"e1",name:"Harpia Vento",lvl:1,team:"enemy",role:"Voador \u2022 Vento",emblem:"\u{1FAB6}",emblemBg:"#7e22ce",sprite:"harpy-wind",x:6,y:4,facing:"W",maxHp:82,maxPa:2,maxPm:3,spd:12,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e2",name:"Harpia Garra",lvl:2,team:"enemy",role:"Voador \u2022 Fera",emblem:"\u{1FAB6}",emblemBg:"#9a3412",sprite:"harpy-claw",x:7,y:2,facing:"W",maxHp:88,maxPa:2,maxPm:3,spd:15,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e3",name:"Harpia Rainha",lvl:3,team:"enemy",role:"Mini-Boss \u2022 Voador",emblem:"\u{1F451}",emblemBg:"#991b1b",sprite:"harpy-queen",x:8,y:1,facing:"W",maxHp:138,maxPa:2,maxPm:3,spd:10,jump:2,flying:!0,isBoss:!0,skills:["rajada_real","garras"]}]},{id:"broken-wind-bridge",number:2,name:"Ponte dos Ventos",subtitle:"Pontes G\xEAmeas \u2022 C\xE9u Nublado",theme:"breezy",turnLimit:20,gridSize:12,skyBackgroundUrl:"./assets/bg/sky-breezy-juno.jpg",paintedBackdrop:{imageUrl:"./assets/bg/stage2-ponte-clean.jpg",imageAspect:16/9,originU:.528,originV:.042,vxU:.056,vxV:.043,vyU:-.053,vyV:.046,dzV:-.046,fitMode:"cover",floorScale:1,floorOffsetX:0,floorOffsetY:0,floorOpacity:1,elevOffsets:{},tileHeightOffsets:{"5,5":-.012,"5,6":-.018,"5,7":-.01,"2,2":-.022},waterfallSpot:{u:.915,v:.62,widthU:.085}},blockedTiles:[],elevMap:[[-1,-1,2,2,2,-1,-1,-1,-1,-1,-1,-1],[-1,-1,2,2,2,-1,-1,-1,-1,-1,-1,-1],[-1,-1,1,1,1,1,-1,-1,-1,-1,-1,-1],[-1,-1,1,1,1,1,1,-1,-1,-1,-1,-1],[-1,-1,1,1,1,1,1,-1,-1,-1,-1,-1],[-1,-1,0,-1,-1,0,-1,-1,-1,-1,-1,-1],[-1,-1,0,-1,-1,0,-1,-1,-1,-1,-1,-1],[-1,-1,0,-1,-1,0,-1,-1,-1,-1,-1,-1],[-1,-1,0,0,-1,0,-1,-1,-1,-1,-1,-1],[-1,0,0,0,0,0,0,-1,-1,-1,-1,-1],[-1,0,0,0,0,0,0,-1,-1,-1,-1,-1],[-1,-1,0,0,0,0,0,-1,-1,-1,-1,-1]],waterTiles:[],bridges:[{x:2,y:5,axis:"y",style:"wood"},{x:2,y:6,axis:"y",style:"wood"},{x:2,y:7,axis:"y",style:"wood"},{x:5,y:5,axis:"y",style:"stone"},{x:5,y:6,axis:"y",style:"stone"},{x:5,y:7,axis:"y",style:"stone"}],stairs:[],walls:[],vines:[],waterfallEdges:[],props:{"2,4":"barrel-explosive","3,4":"barrel-explosive","5,4":"barrel-explosive","6,4":"barrel","3,9":"crate","4,9":"shrine"},maxDeploy:3,deployTiles:[{x:5,y:9},{x:2,y:10},{x:4,y:10},{x:3,y:10},{x:6,y:10},{x:2,y:9}],spawns:[...Ta([5,9],[2,10],[4,10]),{id:"e1",name:"Harpia Vento",lvl:3,team:"enemy",role:"Voador \u2022 Vento",emblem:"\u{1FAB6}",emblemBg:"#7e22ce",sprite:"harpy-wind",x:2,y:3,facing:"S",maxHp:88,maxPa:2,maxPm:4,spd:15,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e2",name:"Harpia Garra",lvl:3,team:"enemy",role:"Voador \u2022 Fera",emblem:"\u{1FAB6}",emblemBg:"#9a3412",sprite:"harpy-claw",x:5,y:3,facing:"S",maxHp:94,maxPa:2,maxPm:4,spd:14,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e3",name:"Harpia Garra",lvl:3,team:"enemy",role:"Voador \u2022 Fera",emblem:"\u{1FAB6}",emblemBg:"#9a3412",sprite:"harpy-claw",x:4,y:3,facing:"S",maxHp:94,maxPa:2,maxPm:4,spd:12,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e4",name:"Harpia Vento",lvl:3,team:"enemy",role:"Voador \u2022 Vento",emblem:"\u{1FAB6}",emblemBg:"#7e22ce",sprite:"harpy-wind",x:6,y:3,facing:"S",maxHp:88,maxPa:2,maxPm:4,spd:11,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e5",name:"Harpia Tempestade",lvl:4,team:"enemy",role:"Elite \u2022 Raio",emblem:"\u26A1",emblemBg:"#1d4ed8",sprite:"harpy-storm",x:3,y:2,facing:"S",maxHp:116,maxPa:2,maxPm:3,spd:17,jump:2,flying:!0,skills:["raio_borrasca","garras"]},{id:"e6",name:"Soberana Tempestade",lvl:5,team:"enemy",role:"Mini-Boss \u2022 Raio",emblem:"\u{1F451}",emblemBg:"#1e3a8a",sprite:"harpy-storm",x:2,y:2,facing:"S",maxHp:146,maxPa:2,maxPm:3,spd:9,jump:2,flying:!0,isBoss:!0,skills:["raio_borrasca","rajada_real"]}]},{id:"shattered-sky-altar",number:3,name:"Altar do C\xE9u Partido",subtitle:"Zigurate Celestial \u2022 P\xF4r do Sol",theme:"sunset",turnLimit:22,gridSize:12,skyBackgroundUrl:"./assets/bg/sky-sunset-juno.jpg",paintedBackdrop:{imageUrl:"./assets/bg/stage3-altar-clean.jpg",imageAspect:16/9,originU:.595,originV:.315,vxU:.048,vxV:.0305,vyU:-.0415,vyV:.0335,dzV:-.072,fitMode:"cover",floorScale:1,floorOffsetX:0,floorOffsetY:0,floorOpacity:1,elevOffsets:{},tileHeightOffsets:{"2,4":-.036,"3,4":-.036,"4,4":-.036,"2,8":-.036,"3,8":-.036,"4,8":-.036},waterfallSpot:{u:.855,v:.72,widthU:.068}},blockedTiles:[{x:3,y:1}],elevMap:[[-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1],[-1,2,2,2,2,2,-1,-1,-1,-1,-1,-1],[-1,2,2,2,2,2,-1,-1,-1,-1,-1,-1],[-1,2,2,2,2,2,-1,-1,-1,-1,-1,-1],[-1,-1,1,1,1,-1,-1,-1,-1,-1,-1,-1],[-1,1,1,1,1,1,-1,-1,-1,-1,-1,-1],[-1,1,1,1,1,1,-1,-1,-1,-1,-1,-1],[-1,1,1,1,1,1,-1,-1,-1,-1,-1,-1],[-1,-1,0,0,0,-1,-1,-1,-1,-1,-1,-1],[-1,0,0,0,0,0,-1,-1,-1,-1,-1,-1],[-1,0,0,0,0,0,-1,-1,-1,-1,-1,-1],[-1,0,0,0,0,0,-1,-1,-1,-1,-1,-1]],waterTiles:[],bridges:[],stairs:[],walls:[],vines:[],waterfallEdges:[],props:{"3,5":"barrel-explosive","3,6":"barrel-explosive","1,6":"barrel-explosive","5,6":"barrel-explosive","2,9":"shrine","4,9":"crate","4,2":"barrel"},maxDeploy:3,deployTiles:[{x:3,y:9},{x:1,y:10},{x:5,y:10},{x:2,y:10},{x:4,y:10},{x:3,y:11}],spawns:[...Ta([3,9],[1,10],[5,10]),{id:"e1",name:"Guarda Vento",lvl:4,team:"enemy",role:"Voador \u2022 Vento",emblem:"\u{1FAB6}",emblemBg:"#7e22ce",sprite:"harpy-wind",x:2,y:6,facing:"S",maxHp:96,maxPa:2,maxPm:4,spd:15,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e2",name:"Guarda Garra",lvl:4,team:"enemy",role:"Voador \u2022 Fera",emblem:"\u{1FAB6}",emblemBg:"#9a3412",sprite:"harpy-claw",x:4,y:6,facing:"S",maxHp:102,maxPa:2,maxPm:4,spd:14,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e3",name:"Guarda Tempestade",lvl:5,team:"enemy",role:"Elite \u2022 Raio",emblem:"\u26A1",emblemBg:"#1d4ed8",sprite:"harpy-storm",x:2,y:5,facing:"S",maxHp:118,maxPa:2,maxPm:3,spd:17,jump:2,flying:!0,skills:["raio_borrasca","garras"]},{id:"e4",name:"Guarda Tempestade",lvl:5,team:"enemy",role:"Elite \u2022 Raio",emblem:"\u26A1",emblemBg:"#1d4ed8",sprite:"harpy-storm",x:4,y:5,facing:"S",maxHp:118,maxPa:2,maxPm:3,spd:12,jump:2,flying:!0,skills:["raio_borrasca","garras"]},{id:"e5",name:"Guarda Vento",lvl:4,team:"enemy",role:"Voador \u2022 Vento",emblem:"\u{1FAB6}",emblemBg:"#7e22ce",sprite:"harpy-wind",x:1,y:3,facing:"S",maxHp:96,maxPa:2,maxPm:4,spd:11,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e6",name:"Guarda Garra",lvl:4,team:"enemy",role:"Voador \u2022 Fera",emblem:"\u{1FAB6}",emblemBg:"#9a3412",sprite:"harpy-claw",x:5,y:3,facing:"S",maxHp:102,maxPa:2,maxPm:4,spd:10,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e7",name:"Matriarca Rainha",lvl:6,team:"enemy",role:"BOSS \u2022 Soberana",emblem:"\u{1F451}",emblemBg:"#7f1d1d",sprite:"harpy-queen",x:3,y:2,facing:"S",maxHp:196,maxPa:3,maxPm:4,spd:9,jump:2,flying:!0,isBoss:!0,skills:["rajada_real","raio_borrasca","garras"]}]}];var kn="./assets/bg/sky-clouds-juno.jpg";var xn=["./assets/bg/stage1-penhasco-clean.jpg","./assets/bg/stage2-ponte-clean.jpg","./assets/bg/stage3-altar-clean.jpg","./assets/bg/stage4-cidadela-clean.jpg","./assets/bg/stage5-santuario-clean.jpg"],Tn={stone:"./assets/textures/stone-top.png",grass:"./assets/textures/grass-top.png",sand:"./assets/textures/sand-top.png",water:"./assets/textures/water-top.png",cliff:"./assets/textures/cliff-side.png"};var oo={knight:"./assets/sprites/knight.png",archer:"./assets/sprites/archer.png",priestess:"./assets/sprites/priestess.png",swordsman:"./assets/sprites/swordsman.png","archer-novice":"./assets/sprites/archer-novice.png",acolyte:"./assets/sprites/acolyte.png",templar:"./assets/sprites/templar.png",monk:"./assets/sprites/monk.png",druid:"./assets/sprites/druid.png","druid-wolf":"./assets/sprites/druid-wolf.png","druid-bear":"./assets/sprites/druid-bear.png",thief:"./assets/sprites/thief.png",assassin:"./assets/sprites/assassin.png",corsair:"./assets/sprites/corsair.png",mage:"./assets/sprites/mage.png",wizard:"./assets/sprites/wizard.png",alchemist:"./assets/sprites/alchemist.png","harpy-wind":"./assets/sprites/harpy-wind.png","harpy-claw":"./assets/sprites/harpy-claw.png","harpy-storm":"./assets/sprites/harpy-storm.png","harpy-queen":"./assets/sprites/harpy-queen.png","stone-golem":"./assets/sprites/stone-golem.png","cloud-mage":"./assets/sprites/cloud-mage.png","shield-warden":"./assets/sprites/shield-warden.png"},En=oo;var Mn={pillar:"./assets/props/pillar.png","pillar-broken":"./assets/props/pillar-broken.png",crate:"./assets/props/crate.png",barrel:"./assets/props/barrel.png","barrel-explosive":"./assets/props/barrel-explosive.png","grass-tuft":"./assets/props/grass-tuft.png",boulder:"./assets/props/boulder.png",shrine:"./assets/props/shrine.png"};var ro={knight:"./assets/portraits/knight.png",archer:"./assets/portraits/archer.png",priestess:"./assets/portraits/priestess.png",swordsman:"./assets/portraits/swordsman.png","archer-novice":"./assets/portraits/archer-novice.png",acolyte:"./assets/portraits/acolyte.png",templar:"./assets/portraits/templar.png",monk:"./assets/portraits/monk.png",druid:"./assets/portraits/druid.png","druid-wolf":"./assets/portraits/druid-wolf.png","druid-bear":"./assets/portraits/druid-bear.png",thief:"./assets/portraits/thief.png",assassin:"./assets/portraits/assassin.png",corsair:"./assets/portraits/corsair.png",mage:"./assets/portraits/mage.png",wizard:"./assets/portraits/wizard.png",alchemist:"./assets/portraits/alchemist.png","harpy-wind":"./assets/portraits/harpy-wind.png","harpy-claw":"./assets/portraits/harpy-claw.png","harpy-storm":"./assets/portraits/harpy-storm.png","harpy-queen":"./assets/portraits/harpy-queen.png","stone-golem":"./assets/portraits/stone-golem.png","cloud-mage":"./assets/portraits/cloud-mage.png","shield-warden":"./assets/portraits/shield-warden.png"},wn=new WeakMap;function kt(n){let o=wn.get(n);return o||(o={stageInFlight:new Map,spriteInFlight:new Map,textureInFlight:new Map,propInFlight:new Map,essentialInFlight:null,remainingInFlight:null,attemptedStages:new Set,attemptedSprites:new Set,attemptedTextures:new Set,attemptedProps:new Set,countedKeys:new Set},wn.set(n,o)),o}function In(n){return!!(n&&n.complete&&n.naturalWidth>0)}function Sn(n){let o=document.createElement("canvas");o.width=n.naturalWidth||256,o.height=n.naturalHeight||256;let t=o.getContext("2d");return!t||n.naturalWidth===0||n.naturalHeight===0||(t.drawImage(n,0,0),t.globalCompositeOperation="source-in",t.fillStyle="#fff9eb",t.fillRect(0,0,o.width,o.height),t.globalCompositeOperation="source-over"),o}function so(n){return new Promise(o=>{let t=new Image;t.onload=()=>o(t),t.onerror=()=>o(t),t.src=n})}function St(n,o,t,r){o.countedKeys.has(t)||(o.countedKeys.add(t),n.loadedCount++,n.totalCount<n.loadedCount&&(n.totalCount=n.loadedCount),r?.(n.loadedCount,n.totalCount))}function Kt(n,o,t,r,c,p){let u=n[r];if(In(u))return p?.(u,!0),Promise.resolve(u);let g=o.get(r);if(g)return g;let y=so(c).then(T=>(n[r]=T,p?.(T,!1),t.add(r),T)).finally(()=>{o.delete(r)});return o.set(r,y),y}function io(n,o){let t=kt(n);return Kt(n.textures,t.textureInFlight,t.attemptedTextures,o,Tn[o])}function lo(n,o){let t=kt(n);return Kt(n.props,t.propInFlight,t.attemptedProps,o,Mn[o])}async function co(n){if(In(n.bg))return n.bg;let o=await Tt(n,kn);return o&&(n.bg=o),n.bg}function po(){return{bg:new Image,stageBgs:{},textures:{},sprites:{},spriteFlashes:{},props:{},portraits:{...ro},ready:!1,loadedCount:0,totalCount:0}}async function uo(n,o){let t=En[o];if(!t){let c=new Image;return n.sprites[o]=c,n.spriteFlashes[o]=Sn(c),c}let r=kt(n);return Kt(n.sprites,r.spriteInFlight,r.attemptedSprites,o,t,(c,p)=>{(!p||!n.spriteFlashes[o])&&(n.spriteFlashes[o]=Sn(c))})}async function Tt(n,o){if(!o)return null;let t=kt(n);return Kt(n.stageBgs,t.stageInFlight,t.attemptedStages,o,o)}async function Bn(n){let o=po(),t=Object.keys(Tn),r=Object.keys(En),c=Object.keys(Mn);o.totalCount=1+xn.length+t.length+r.length+c.length;let p=kt(o),u=[];u.push(co(o).then(()=>{St(o,p,`bg:${kn}`,n)}));for(let g of xn)u.push(Tt(o,g).then(()=>{St(o,p,`stage:${g}`,n)}));for(let g of t)u.push(io(o,g).then(()=>{St(o,p,`tex:${g}`,n)}));for(let g of r)u.push(uo(o,g).then(()=>{St(o,p,`sprite:${g}`,n)}));for(let g of c)u.push(lo(o,g).then(()=>{St(o,p,`prop:${g}`,n)}));return await Promise.all(u),o.ready=!0,o}var Ma=1.7777777777777777;function Ea(n,o,t,r){let c=n*o.dzV,p=o.elevOffsets?.[n]??0,u=t!==void 0&&r!==void 0?o.tileHeightOffsets?.[`${Math.round(t)},${Math.round(r)}`]??0:0;return c+p+u}function mo(n){return n.imageAspect>0&&Number.isFinite(n.imageAspect)?n.imageAspect:Ma}function ze(n,o,t,r){let c=mo(n),u=(n.fitMode??"cover")==="contain"?Math.min(r,t/c):Math.max(t/c,r),g=n.floorScale??1,y=u*c*g*o.zoom,T=u*g*o.zoom,L=(n.floorOffsetX??0)*t,m=(n.floorOffsetY??0)*r;return{x:(t-y)/2+L+o.panX,y:(r-T)/2+m+o.panY,w:y,h:T}}function Ie(n,o,t,r,c,p=!0,u){let g=r.originU+n*r.vxU+o*r.vyU,y=u!==void 0?t*r.dzV+u:p?Ea(t,r,n,o):Ea(t,r),T=r.originV+n*r.vxV+o*r.vyV+y,L=r.vxU*c.w,m=r.vxV*c.h,_=r.vyU*c.w,M=r.vyV*c.h,v=Math.abs(L-_),N=Math.abs(m+M),P=Math.abs(r.dzV*c.h);return{sx:c.x+g*c.w,sy:c.y+T*c.h,tw:v,th:N,eh:P}}function mt(n,o,t,r,c,p){let u=p!==void 0?t*r.dzV+p:Ea(t,r,n,o),g=(y,T)=>{let L=r.originU+y*r.vxU+T*r.vyU,m=r.originV+y*r.vxV+T*r.vyV+u;return{x:c.x+L*c.w,y:c.y+m*c.h}};return[g(n-.5,o-.5),g(n+.5,o-.5),g(n+.5,o+.5),g(n-.5,o+.5)]}function fo(n,o,t){let r=0,c=0;for(let p=0;p<4;p++){let u=t[p],g=t[(p+1)%4],y=(g.x-u.x)*(o-u.y)-(g.y-u.y)*(n-u.x);y>=0&&r++,y<=0&&c++}return r===4||c===4}function $n(n,o,t,r,c,p){for(let u=(t-1)*2;u>=0;u--)for(let g=t-1;g>=0;g--){let y=u-g;if(y<0||y>=t)continue;let T=p(g,y);if(T<0)continue;let L=mt(g,y,T,r,c);if(fo(n,o,L))return{x:g,y}}return null}var Ia=class{constructor(o,t={}){Me(this,"tracks",new Map);Me(this,"phase","idle");Me(this,"tapSlop");Me(this,"longPressMs");Me(this,"longPressEnabled");Me(this,"pinchStartDist",0);Me(this,"pinchPrevDist",0);Me(this,"pinchPrevCx",0);Me(this,"pinchPrevCy",0);Me(this,"cb");this.cb=o,this.tapSlop=t.tapSlop??10,this.longPressMs=t.longPressMs??480,this.longPressEnabled=t.longPress??!0}get state(){return this.phase}get activePointers(){return this.tracks.size}down(o,t,r,c,p="touch"){if(this.tracks.set(o,{id:o,x0:t,y0:r,x:t,y:r,t0:c,pointerType:p}),this.tracks.size===1){this.phase="pending",this.cb.press?.({x:t,y:r,pointerType:p});return}this.tracks.size===2&&(this.phase==="dragging"&&this.cb.dragCancel?.(),this.beginPinch())}move(o,t,r,c){let p=this.tracks.get(o);if(!p)return;let u=p.x,g=p.y;if(p.x=t,p.y=r,this.phase==="pending"){if(Math.hypot(t-p.x0,r-p.y0)>this.tapSlop){this.phase="dragging";let y={x:p.x0,y:p.y0,pointerType:p.pointerType};this.cb.dragStart?.(y),this.cb.dragMove?.({x:t,y:r,pointerType:p.pointerType},t-p.x0,r-p.y0)}return}if(this.phase==="dragging"){this.cb.dragMove?.({x:t,y:r,pointerType:p.pointerType},t-u,r-g);return}this.phase==="pinching"&&this.emitPinch()}up(o,t,r,c){let p=this.tracks.get(o);if(!p)return;p.x=t,p.y=r;let u={x:t,y:r,pointerType:p.pointerType};if(this.phase==="pending"){this.tracks.delete(o),this.phase="idle";let g=c-p.t0;!this.longPressEnabled||g<this.longPressMs?this.cb.tap?.(u):this.cb.longPress?.(u);return}if(this.phase==="dragging"){this.tracks.delete(o),this.phase="idle",this.cb.dragEnd?.(u);return}if(this.phase==="longpressed"){this.tracks.delete(o),this.phase="idle";return}if(this.phase==="pinching"){this.tracks.delete(o),this.tracks.size<2?(this.cb.pinchEnd?.(),this.phase=this.tracks.size===0?"idle":"settling"):this.beginPinch();return}this.tracks.delete(o),this.tracks.size===0&&(this.phase="idle")}cancel(o){this.tracks.has(o)&&(this.tracks.delete(o),this.phase==="dragging"&&this.cb.dragCancel?.(),this.phase==="pinching"&&this.tracks.size<2&&this.cb.pinchEnd?.(),this.phase=this.tracks.size===0?"idle":"settling")}poll(o){if(!this.longPressEnabled||this.phase!=="pending"||this.tracks.size!==1)return;let t=this.tracks.values().next().value;o-t.t0>=this.longPressMs&&(this.phase="longpressed",this.cb.longPress?.({x:t.x,y:t.y,pointerType:t.pointerType}))}reset(){this.phase==="dragging"&&this.cb.dragCancel?.(),this.phase==="pinching"&&this.cb.pinchEnd?.(),this.tracks.clear(),this.phase="idle"}pair(){let o=this.tracks.values();return[o.next().value,o.next().value]}beginPinch(){let[o,t]=this.pair();this.phase="pinching",this.pinchStartDist=Math.max(1,Math.hypot(t.x-o.x,t.y-o.y)),this.pinchPrevDist=this.pinchStartDist,this.pinchPrevCx=(o.x+t.x)/2,this.pinchPrevCy=(o.y+t.y)/2,this.cb.pinchStart?.({scale:1,dScale:1,cx:this.pinchPrevCx,cy:this.pinchPrevCy,dx:0,dy:0})}emitPinch(){let[o,t]=this.pair(),r=Math.max(1,Math.hypot(t.x-o.x,t.y-o.y)),c=(o.x+t.x)/2,p=(o.y+t.y)/2,u={scale:r/this.pinchStartDist,dScale:r/this.pinchPrevDist,cx:c,cy:p,dx:c-this.pinchPrevCx,dy:p-this.pinchPrevCy};this.pinchPrevDist=r,this.pinchPrevCx=c,this.pinchPrevCy=p,this.cb.pinch?.(u)}};function Ln(n,o,t={}){let r=new Set(t.pointerTypes??["touch","pen"]),c=new Ia(o,t),p=0,u=M=>{if(!t.local)return{x:M.clientX,y:M.clientY};let v=n.getBoundingClientRect();return{x:M.clientX-v.left,y:M.clientY-v.top}},g=()=>{window.clearTimeout(p),t.longPress!==!1&&(p=window.setTimeout(()=>c.poll(performance.now()),(t.longPressMs??480)+10))},y=M=>{if(!r.has(M.pointerType))return;try{n.setPointerCapture(M.pointerId)}catch{}let v=u(M);c.down(M.pointerId,v.x,v.y,performance.now(),M.pointerType),c.activePointers===1?g():window.clearTimeout(p)},T=M=>{if(!r.has(M.pointerType))return;let v=u(M);c.move(M.pointerId,v.x,v.y,performance.now()),c.state!=="pending"&&window.clearTimeout(p)},L=M=>{if(!r.has(M.pointerType))return;let v=u(M);c.up(M.pointerId,v.x,v.y,performance.now()),c.activePointers===0&&window.clearTimeout(p)},m=M=>{r.has(M.pointerType)&&(c.cancel(M.pointerId),window.clearTimeout(p))},_=M=>{(M.pointerType==="touch"||c.activePointers>0)&&M.preventDefault()};return n.addEventListener("pointerdown",y),n.addEventListener("pointermove",T),n.addEventListener("pointerup",L),n.addEventListener("pointercancel",m),n.addEventListener("lostpointercapture",m),n.addEventListener("contextmenu",_),()=>{window.clearTimeout(p),n.removeEventListener("pointerdown",y),n.removeEventListener("pointermove",T),n.removeEventListener("pointerup",L),n.removeEventListener("pointercancel",m),n.removeEventListener("lostpointercapture",m),n.removeEventListener("contextmenu",_)}}function Pn(n,o,t,r,c,p){let u=n.zoom;if(u<=0||o===u){n.zoom=o;return}let g=o/u,y=c/2+n.panX,T=p/2+n.panY;n.panX=t-c/2-(t-y)*g,n.panY=r-p/2-(r-T)*g,n.zoom=o}var Hn=!1,je=!1;function bo(){return typeof matchMedia=="function"?matchMedia("(pointer: coarse)"):null}function La(){return je}function Cn(){let n=window.innerWidth,o=window.innerHeight;return{width:n,height:o,portrait:o>n,short:o<=500,narrow:n<=600,touch:je}}function go(){return typeof matchMedia=="function"&&matchMedia("(display-mode: standalone), (display-mode: fullscreen)").matches||navigator.standalone===!0}function Ba(n){je!==n&&(je=n,document.documentElement.classList.toggle("is-touch",n),window.dispatchEvent(new CustomEvent("juno:viewport",{detail:Cn()})))}function $a(){let n=Cn(),o=document.documentElement;o.classList.toggle("is-short",n.short),o.classList.toggle("is-narrow",n.narrow),o.classList.toggle("is-portrait",n.portrait),o.classList.toggle("is-landscape",!n.portrait),o.classList.toggle("is-standalone",go()),o.style.setProperty("--app-h",`${n.height}px`),o.style.setProperty("--app-w",`${n.width}px`),window.dispatchEvent(new CustomEvent("juno:viewport",{detail:n}))}function Pa(){if(Hn)return;Hn=!0;let n=bo();je=!!n?.matches,document.documentElement.classList.toggle("is-touch",je),n?.addEventListener?.("change",r=>Ba(r.matches)),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"?Ba(!0):r.pointerType==="mouse"&&!n?.matches&&Ba(!1)},{capture:!0,passive:!0});let o=0,t=()=>{cancelAnimationFrame(o),o=requestAnimationFrame($a)};window.addEventListener("resize",t),window.addEventListener("orientationchange",()=>setTimeout($a,120)),window.visualViewport?.addEventListener("resize",t),document.addEventListener("gesturestart",r=>r.preventDefault(),{passive:!1}),document.addEventListener("dblclick",r=>{je&&r.preventDefault()}),$a()}async function An(){let n=document.documentElement;try{document.fullscreenElement||(n.requestFullscreen?await n.requestFullscreen({navigationUI:"hide"}):n.webkitRequestFullscreen&&await n.webkitRequestFullscreen())}catch{}try{let o=screen.orientation;o?.lock&&await o.lock("landscape")}catch{}return!!document.fullscreenElement}async function On(){try{document.fullscreenElement&&await document.exitFullscreen()}catch{}}function Se(n=8){if(je)try{navigator.vibrate?.(n)}catch{}}var Dn="juno-shared-ui-css",ho=`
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
`;function Rn(){if(typeof document>"u"||document.getElementById(Dn))return;let n=document.createElement("style");n.id=Dn,n.textContent=ho,document.head.appendChild(n)}var yo="juno-stage-editor-css-";function _n(n){Rn();let o=`${yo}${n}`;if(document.getElementById(o))return;let t=`#${n}`,r=`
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
`,c=document.createElement("style");c.id=o,c.textContent=r,document.head.appendChild(c)}function zn(n){return`
  <div class="app">
    <header class="topbar">
      <div class="tb-group tb-group-left">
        ${n?'<button id="editorBackBtn" type="button" class="btn btn-sm" title="Voltar ao Jogo" aria-label="Voltar ao Jogo">\u2190 <span class="tb-label">Jogo</span></button>':'<a id="editorBackLink" href="./index.html" class="btn btn-sm" aria-label="Voltar ao Jogo">\u2190 <span class="tb-label">Jogo</span></a>'}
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
        ${n?'<button id="sendToFlowBtn" type="button" class="btn btn-flow btn-sm" title="Salvar fase e posicionar no Fluxograma / Mapa">\u25C8 Fluxo</button>':""}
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
        ${n?'<button id="mSendToFlowBtn" type="button" class="btn btn-flow btn-sm">\u25C8 Fluxo</button>':""}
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
  `}var Gt=15,Ca=[[248,206,76],[76,204,250],[108,232,134],[244,152,86],[224,124,240],[248,113,133],[129,140,248],[45,212,191]];function xo(n,o,t){let r=(1-Math.abs(2*t-1))*o,c=(n%360+360)%360/60,p=r*(1-Math.abs(c%2-1)),u=0,g=0,y=0;c<1?(u=r,g=p):c<2?(u=p,g=r):c<3?(g=r,y=p):c<4?(g=p,y=r):c<5?(u=p,y=r):(u=r,y=p);let T=t-r/2;return[Math.round((u+T)*255),Math.round((g+T)*255),Math.round((y+T)*255)]}function wo(n){return n>=0&&n<Ca.length?Ca[n]:xo(n*137.5,.78,.64)}function Ha(n,o=1){return`rgba(${n[0]}, ${n[1]}, ${n[2]}, ${o})`}function Nn(n,o,t){let r=0,c=0;for(let p=0;p<4;p++){let u=t[p],g=t[(p+1)%4],y=(g.x-u.x)*(o-u.y)-(g.y-u.y)*(n-u.x);y>=0&&r++,y<=0&&c++}return r===4||c===4}function So(n,o,t=.14){n.beginPath();for(let r=0;r<4;r++){let c=o[(r+3)%4],p=o[r],u=o[(r+1)%4],g=p.x+(c.x-p.x)*t,y=p.y+(c.y-p.y)*t,T=p.x+(u.x-p.x)*t,L=p.y+(u.y-p.y)*t;r===0?n.moveTo(g,y):n.lineTo(g,y),n.quadraticCurveTo(p.x,p.y,T,L)}n.closePath()}function Wt(n){return String(n??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Yt(n){let o=K(n);return o.paintedBackdrop&&!o.paintedBackdrop.imageUrl?.trim()&&delete o.paintedBackdrop,o}function he(n,o,t){document.activeElement!==n&&(n.value=String(Number(o.toFixed(t))))}function ke(n){n.paintedBackdrop?(n.paintedBackdrop.elevOffsets=n.paintedBackdrop.elevOffsets??{},n.paintedBackdrop.tileHeightOffsets=n.paintedBackdrop.tileHeightOffsets??{},n.paintedBackdrop.fitMode=n.paintedBackdrop.fitMode??"cover",n.paintedBackdrop.floorScale=n.paintedBackdrop.floorScale??1,n.paintedBackdrop.floorOffsetX=n.paintedBackdrop.floorOffsetX??0,n.paintedBackdrop.floorOffsetY=n.paintedBackdrop.floorOffsetY??0,n.paintedBackdrop.floorOpacity=n.paintedBackdrop.floorOpacity??1):n.paintedBackdrop={imageUrl:"",imageAspect:16/9,originU:.5,originV:.25,vxU:.042,vxV:.028,vyU:-.042,vyV:.028,dzV:-.075,fitMode:"contain",floorScale:.92,floorOffsetX:0,floorOffsetY:0,floorOpacity:1,elevOffsets:{},tileHeightOffsets:{}},n.skyBackgroundUrl||(n.skyBackgroundUrl="./assets/bg/sky-clouds-juno.jpg"),n.blockedTiles||(n.blockedTiles=[]),n.floorNames||(n.floorNames={}),pt(n),un(n),Y(n)}function Fn(n,o=1600,t=!0){return new Promise((r,c)=>{let p=new FileReader;p.onerror=()=>c(new Error("Falha ao ler arquivo.")),p.onload=()=>{let u=new Image;u.onerror=()=>c(new Error("Imagem inv\xE1lida.")),u.onload=()=>{let g=Math.min(1,o/Math.max(u.naturalWidth,u.naturalHeight)),y=Math.max(1,Math.round(u.naturalWidth*g)),T=Math.max(1,Math.round(u.naturalHeight*g)),L=document.createElement("canvas");L.width=y,L.height=T;let m=L.getContext("2d");if(!m){r({dataUrl:String(p.result),aspect:u.naturalWidth/u.naturalHeight});return}m.drawImage(u,0,0,y,T);let M=(t||n.type==="image/png"?"image/png":"image/jpeg")==="image/png"?L.toDataURL("image/png"):L.toDataURL("image/jpeg",.88);r({dataUrl:M,aspect:y/T})},u.src=String(p.result)},p.readAsDataURL(n)})}var Un=[{key:"originU",label:"Origem U",min:-.2,max:1.2,step:5e-4,digits:4},{key:"originV",label:"Origem V",min:-.2,max:1.2,step:5e-4,digits:4},{key:"vxU",label:"Eixo X.u",min:.005,max:.16,step:2e-4,digits:4},{key:"vxV",label:"Eixo X.v",min:-.1,max:.1,step:2e-4,digits:4},{key:"vyU",label:"Eixo Y.u",min:-.16,max:.04,step:2e-4,digits:4},{key:"vyV",label:"Eixo Y.v",min:-.1,max:.1,step:2e-4,digits:4},{key:"dzV",label:"Altura Z",min:-.3,max:-.005,step:5e-4,digits:4},{key:"imageAspect",label:"Aspect",min:.4,max:3.2,step:.001,digits:3}],ko={images:"\u{1F5BC} Modo Imagens",calibrate:"\u{1F4D0} Modo Calibra\xE7\xE3o 3D",tiles:"\u{1F9F1} Modo Layers Independentes",terrain:"\u26F0 Modo Terreno",entities:"\u2694 Modo Entidades"},To={calibrate:"tile-select",tiles:"tile-add",terrain:"terr-stone",entities:"prop-crate"};async function Eo(n){Pa();let o=n?.root??document.body,t=n?.hostId||o.id||"junoStageEditorRoot";o.id||(o.id=t),_n(t),o.innerHTML=zn(!!n?.onBack);let r=e=>o.querySelector(`#${e}`)??document.getElementById(e),c=e=>o.querySelectorAll(e),p=e=>{r("cursorCoord").textContent=e;let a=o.querySelector("#mobileCoordPill");a&&(a.textContent=e)},u=!0,g=!1,y=!1,T=0,L=r("editorCanvas"),m=L.getContext("2d"),_=await Bn(),M=[],v=!1,N=await ka();M=N.stages,v=N.diskAvailable;let P="builtin:0",i=K(we[0]);function Te(){let e=r("diskBadge"),a=o.querySelector("#mDiskBadge");v?(e.className="disk-pill online",e.textContent="\u25CF Projeto",e.title='Conectado ao servidor local \u2014 "Salvar" grava diretamente em assets/stages/*.json',a&&(a.className="disk-pill online",a.textContent="\u25CF Projeto")):(e.className="disk-pill local",e.textContent="\u25CF Local",e.title='Modo navegador (localStorage). Rode "npm run dev" para gravar direto em assets/stages/*.json',a&&(a.className="disk-pill local",a.textContent="\u25CF Local"))}Te();function Be(){let e=hn();if(e){if(e.startsWith("project:")){let s=e.slice(8),l=M.find(d=>d.id===s);if(l)return{stage:K(l),ref:e}}else if(e.startsWith("custom:")){let s=e.slice(7),l=Je().find(d=>d.id===s);if(l)return{stage:K(l),ref:e}}else if(e.startsWith("builtin:")){let s=Number(e.slice(8));if(we[s])return{stage:K(we[s]),ref:e}}else if(e==="draft"){let s=Vt();if(s)return{stage:K(s),ref:"draft"}}}let a=Vt();return a?{stage:K(a),ref:"draft"}:M.length>0?{stage:K(M[0]),ref:`project:${M[0].id}`}:{stage:K(we[0]),ref:"builtin:0"}}let Jt=Be();i=Jt.stage,P=Jt.ref,ke(i);let ie=[],Ee=[],Q="images",w="tile-add",U=i.layers[i.layers.length-1]?.id??i.layers[0].id,pe=1,Xe="square",Aa=.001,Oa="N",Xt="W",Zt=2,Ze=2,ft=!1,Et="exact",$=null,oe=null,ae=null,bt=null,Da=0,Qt="cronicas-de-juno-perspective-clipboard-v1",ea=null;try{ea=localStorage.getItem(Qt)}catch{}let Mt=null,Qe=null,It=!1,et=null,Ae=null,C={wireframe:!0,elevColors:!0,skirts3D:!0,showBg:!0,showEntities:!0,showHandles:!1,ghostGrid:!0,soloFloor:!1,dimInactive:!0,gridOpacity:.78,axisSpan:4},V={zoom:1,panX:0,panY:0,rotation:0,tileW:64,tileH:32,elevH:20},gt=1,ue=900,me=600,ta=null;function D(e,a=!1){let s=r("editorToast");s.textContent=e,s.classList.toggle("err",a),s.classList.remove("hidden"),ta!==null&&window.clearTimeout(ta),ta=window.setTimeout(()=>s.classList.add("hidden"),2800)}function G(e){let a=performance.now();a-Da<900||(Da=a,D(`"${e}" est\xE1 travada \u{1F512}`,!0))}function X(){return pt(i)}function Z(){let e=X(),a=e.find(s=>s.id===U);return a||(a=e[0],U=a.id),a}function ye(e){return X().find(a=>a.id===e)}function Bt(e){let a=Math.max(0,X().indexOf(e));return wo(e.elev>=0&&a<Ca.length?e.elev:a)}function Ra(e,a,s){return lt(te(e,a),He(e,a),i.paintedBackdrop?.dzV,s)}function Oe(){let e=r("canvasWrap");gt=Math.min(2,window.devicePixelRatio||1),ue=e.clientWidth||800,me=e.clientHeight||600,L.width=Math.floor(ue*gt),L.height=Math.floor(me*gt),m.setTransform(gt,0,0,gt,0,0)}function z(){ie.push(JSON.stringify(i)),ie.length>50&&ie.shift(),Ee=[]}function B(){y=!0,Y(i);let e=wa(i);r("autosaveStatus").textContent=e.ok?"Rascunho salvo":"\u26A0 Exporte ou salve em disco"}function _a(e=140){y=!0,Mt!==null&&window.clearTimeout(Mt),Mt=window.setTimeout(()=>{Mt=null,B()},e)}async function fe(){i.skyBackgroundUrl&&await Tt(_,i.skyBackgroundUrl).catch(()=>null),i.paintedBackdrop?.imageUrl&&await Tt(_,i.paintedBackdrop.imageUrl).catch(()=>null)}function aa(){let e=r("stagePicker");e.innerHTML="";let a=(h,f)=>{if(f.length===0)return;let k=document.createElement("optgroup");k.label=h;for(let x of f){let E=document.createElement("option");E.value=x.value,E.textContent=x.text,k.appendChild(E)}e.appendChild(k)};a("Salvas no Projeto (assets/stages/)",M.map(h=>({value:`project:${h.id}`,text:`\u{1F4BE} ${h.name}`})));let s=new Set(M.map(h=>h.id)),l=Je().filter(h=>!s.has(h.id));a("Salvas no Navegador",l.map(h=>({value:`custom:${h.id}`,text:`\u2605 ${h.name}`}))),a("Fases do Jogo",we.map((h,f)=>({value:`builtin:${f}`,text:`Fase ${h.number}: ${h.name}`}))),a("Rascunho",[{value:"draft",text:"\u{1F4DD} Rascunho Atual"}]),Array.from(e.options).some(h=>h.value===P)&&(e.value=P);let d=P.startsWith("project:")||P.startsWith("custom:");r("delStageBtn").classList.toggle("hidden",!d);let b=o.querySelector("#mDelStageBtn");b&&b.classList.toggle("hidden",!d)}function Ne(e,a){return e<0||a<0||e>=i.gridSize||a>=i.gridSize?-1:i.elevMap[a]?.[e]??-1}function na(e){return C.soloFloor?e.id===U:e.visible!==!1}function za(e,a){let s=i.gridSize,l=[];if(pe===1)return e>=0&&a>=0&&e<s&&a<s&&l.push({x:e,y:a}),l;if(pe===2){for(let b=0;b<=1;b++)for(let h=0;h<=1;h++){let f=e+h,k=a+b;f>=0&&k>=0&&f<s&&k<s&&l.push({x:f,y:k})}return l}let d=Math.floor(pe/2);for(let b=-d;b<=d;b++)for(let h=-d;h<=d;h++){if(Xe==="diamond"&&Math.abs(h)+Math.abs(b)>d)continue;let f=e+h,k=a+b;f>=0&&k>=0&&f<s&&k<s&&l.push({x:f,y:k})}return l}function tt(e,a,s){let l=i.paintedBackdrop,d=ze(l,V,ue,me),b=X(),h=i.gridSize,f=new Map;b.forEach((k,x)=>{if(s){if(k.id!==s)return}else if(!na(k))return;for(let E of Object.values(k.tiles)){let H=E.x+E.y;f.has(H)||f.set(H,[]),f.get(H).push({layer:k,tile:E,score:Ra(k,E,x)})}});for(let k=(h-1)*2;k>=0;k--){let x=f.get(k);if(x){x.sort((E,H)=>H.score-E.score);for(let E of x){let H=te(E.layer,E.tile),S=He(E.layer,E.tile),I=mt(E.tile.x,E.tile.y,H,l,d,S);if(Nn(e,a,I))return{layerId:E.layer.id,x:E.tile.x,y:E.tile.y}}}}return null}function qn(e,a){let s=Z(),l=tt(e,a,s.id);if(l)return{x:l.x,y:l.y};let d=i.paintedBackdrop,b=ze(d,V,ue,me),h=s.offsetZ??0,f=i.gridSize;for(let k=(f-1)*2;k>=0;k--)for(let x=f-1;x>=0;x--){let E=k-x;if(E<0||E>=f)continue;let H=mt(x,E,s.elev,d,b,h);if(Nn(e,a,H))return{x,y:E}}return null}function oa(e,a){if(Q==="entities"&&(w.startsWith("prop-")||w.startsWith("spawn-")||w.startsWith("deploy-"))){if(Et==="active-layer"){let k=tt(e,a,Z().id);return{coord:k?{x:k.x,y:k.y}:null,ref:k}}let f=tt(e,a);return{coord:f?{x:f.x,y:f.y}:null,ref:f}}if(Q==="tiles"&&w!=="tile-select"){let f=qn(e,a),k=Z(),x=f&&k.tiles[`${f.x},${f.y}`]?{layerId:k.id,x:f.x,y:f.y}:null;return{coord:f,ref:x}}let l=tt(e,a);if(l)return{coord:{x:l.x,y:l.y},ref:l};let d=i.paintedBackdrop,b=ze(d,V,ue,me);return{coord:$n(e,a,i.gridSize,d,b,Ne),ref:null}}function Vn(){let e=r("calControlsContainer");e.innerHTML="";for(let a of Un){let s=document.createElement("div");s.className="cal-row",s.innerHTML=`
        <span class="cal-lbl">${a.label}</span>
        <input id="calR_${a.key}" type="range" min="${a.min}" max="${a.max}" step="${a.step}" />
        <input id="calN_${a.key}" type="number" min="${a.min-.5}" max="${a.max+.5}" step="${a.step}" class="num-inp" />
        <div class="nudge-pair">
          <button type="button" class="nudge-btn" data-dir="-1">\u2212</button>
          <button type="button" class="nudge-btn" data-dir="1">+</button>
        </div>
      `;let l=s.querySelector(`#calR_${a.key}`),d=s.querySelector(`#calN_${a.key}`),b=h=>{if(!Number.isFinite(h))return;let f=a.key==="imageAspect"?Math.max(.2,Math.min(5,h)):h;i.paintedBackdrop[a.key]=f,l.value=String(Math.max(a.min,Math.min(a.max,f))),he(d,f,a.digits),be(),B()};l.oninput=()=>b(Number(l.value)),d.oninput=()=>{let h=Number(d.value);Number.isFinite(h)&&b(h)},s.querySelectorAll(".nudge-btn").forEach(h=>{h.onclick=()=>{z(),b(i.paintedBackdrop[a.key]+Number(h.dataset.dir)*Aa),ht()}}),e.appendChild(s)}}function ht(){let e=i.paintedBackdrop;for(let a of Un){let s=o.querySelector(`#calR_${a.key}`),l=o.querySelector(`#calN_${a.key}`);s&&(s.value=String(Math.max(a.min,Math.min(a.max,e[a.key])))),l&&he(l,e[a.key],a.digits)}be()}function be(){let e=i.paintedBackdrop,a=ze(e,V,ue,me),s=Ie(0,0,0,e,a,!1,0);r("roTileW").textContent=`${s.tw.toFixed(1)}px`,r("roTileH").textContent=`${s.th.toFixed(1)}px`,r("roElevH").textContent=`${s.eh.toFixed(1)}px`,r("roRatio").textContent=s.th>.1?(s.tw/s.th).toFixed(2):"\u2014"}function Le(){let e=r("elevOffsetsContainer");e.innerHTML="";for(let a of X()){let s=Bt(a),l=a.offsetZ??0,d=document.createElement("div");d.className="elev-off-row",d.innerHTML=`
        <span class="elev-badge" title="${Wt(a.name)}"><i class="swatch" style="background:${Ha(s)}"></i>Z${a.elev}</span>
        <input type="range" min="-0.3" max="0.3" step="0.001" value="${l}" />
        <input type="number" min="-0.6" max="0.6" step="0.001" value="${Number(l.toFixed(3))}" class="num-inp" />
      `;let[b,h]=Array.from(d.querySelectorAll("input")),f=k=>{Number.isFinite(k)&&(a.offsetZ=k,b.value=String(Math.max(-.3,Math.min(.3,k))),he(h,k,3),a.id===U&&he(r("activeLayerZNum"),k,3),B())};b.oninput=()=>f(Number(b.value)),h.oninput=()=>f(Number(h.value)),e.appendChild(d)}}function W(){let e=r("layersList");e.innerHTML="";let a=X(),s=Z(),l=new Map;for(let f of a)for(let k of Object.keys(f.tiles))l.set(k,(l.get(k)??0)+1);let d=(f,k)=>{let x=X(),E=x.findIndex(I=>I.id===f);if(E<0)return;let H=E+k;if(H<0||H>=x.length)return;z();let[S]=x.splice(E,1);x.splice(H,0,S),ut(i),U=S.id,W(),Le(),ee(),Pe(),ge(),B(),Se(8),D(`"${S.name}" movida para o Andar Z${S.elev}!`)},b=[...a].reverse();for(let f of b){let k=a.indexOf(f),x=k<a.length-1,E=k>0,H=Bt(f),S=Object.keys(f.tiles).length,I=Object.keys(f.tiles).filter(j=>(l.get(j)??0)>1).length,A=f.id===s.id,O=f.visible===!1,F=!!f.locked,R=document.createElement("div");R.className=`layer-item ${A?"active":""} ${F?"locked":""} ${O?"hidden-layer":""} ${I>0?"overlapping-hint":""}`,R.draggable=!0,R.dataset.layerId=f.id,R.innerHTML=`
        <span class="drag-grip" title="Arraste para reordenar andar">\u22EE\u22EE</span>
        <div class="layer-color" style="background:${Ha(H)}"></div>
        <div class="layer-mid">
          <div class="layer-top">
            <span class="layer-lvl">Z${f.elev}</span>
            <input type="text" class="layer-name-inp" value="${Wt(f.name)}" />
          </div>
          <span class="layer-sub">${S} tile${S===1?"":"s"}${I>0?` \u2022 ${I} sobrep.`:""}${F?" \u2022 travada":""}${O?" \u2022 oculta":""}</span>
        </div>
        <div class="layer-actions">
          <button type="button" class="icon-btn move-btn move-up-btn" title="Subir andar" aria-label="Subir andar" ${x?"":"disabled"}>\u25B2</button>
          <button type="button" class="icon-btn move-btn move-down-btn" title="Descer andar" aria-label="Descer andar" ${E?"":"disabled"}>\u25BC</button>
          <button type="button" class="icon-btn eye-btn ${O?"off":"on"}" title="${O?"Mostrar layer":"Ocultar layer"}" aria-label="${O?"Mostrar layer":"Ocultar layer"}">${O?"\u{1F6AB}":"\u{1F441}"}</button>
          <button type="button" class="icon-btn lock-btn ${F?"on":""}" title="${F?"Destravar layer":"Travar layer"}" aria-label="${F?"Destravar layer":"Travar layer"}">${F?"\u{1F512}":"\u{1F513}"}</button>
          <button type="button" class="icon-btn del del-btn" title="Excluir layer" aria-label="Excluir layer">${Qe===f.id?"?":"\u{1F5D1}"}</button>
        </div>
      `,R.querySelector(".move-up-btn").onclick=j=>{j.stopPropagation(),d(f.id,1)},R.querySelector(".move-down-btn").onclick=j=>{j.stopPropagation(),d(f.id,-1)},R.addEventListener("dragstart",j=>{bt=f.id,R.classList.add("dragging"),j.dataTransfer&&(j.dataTransfer.effectAllowed="move",j.dataTransfer.setData("text/plain",f.id))}),R.addEventListener("dragend",()=>{bt=null,e.querySelectorAll(".layer-item").forEach(j=>{j.classList.remove("dragging","drop-above","drop-below")})}),R.addEventListener("dragover",j=>{if(j.preventDefault(),!bt||bt===f.id)return;let q=R.getBoundingClientRect(),ne=j.clientY<q.top+q.height/2;R.classList.toggle("drop-above",ne),R.classList.toggle("drop-below",!ne)}),R.addEventListener("dragleave",()=>{R.classList.remove("drop-above","drop-below")}),R.addEventListener("drop",j=>{j.preventDefault();let q=bt||j.dataTransfer?.getData("text/plain");if(R.classList.remove("drop-above","drop-below"),!q||q===f.id)return;let ne=R.getBoundingClientRect(),Ve=j.clientY<ne.top+ne.height/2;z();let st=X(),de=st.findIndex(_e=>_e.id===q),it=st.findIndex(_e=>_e.id===f.id);if(de<0||it<0)return;let[Ke]=st.splice(de,1),Ge=st.findIndex(_e=>_e.id===f.id),va=Ve?Ge+1:Ge;st.splice(va,0,Ke),ut(i),U=Ke.id,W(),Le(),ee(),Pe(),ge(),B(),D(`"${Ke.name}" movida para o Andar Z${Ke.elev}!`)});let le=R.querySelector(".layer-name-inp");le.onclick=j=>j.stopPropagation(),le.oninput=()=>{f.name=le.value,f.id===U&&(r("activeLayerTitle").textContent=`${f.name} ativa`),B()},R.querySelector(".eye-btn").onclick=j=>{j.stopPropagation(),f.visible=O,W(),B()},R.querySelector(".lock-btn").onclick=j=>{j.stopPropagation(),f.locked=!F,W(),B()},R.querySelector(".del-btn").onclick=j=>{if(j.stopPropagation(),a.length<=1){D("Mantenha pelo menos 1 layer.",!0);return}if(F){G(f.name);return}if(Qe!==f.id){Qe=f.id,W(),D(`Clique novamente para excluir "${f.name}".`),window.setTimeout(()=>{Qe===f.id&&(Qe=null,W())},3e3);return}Qe=null,z(),i.layers=a.filter(q=>q.id!==f.id);for(let q of Object.keys(i.props))ct(q)?.layerId===f.id&&delete i.props[q];for(let q of i.spawns)q.layerId===f.id&&(q.layerId=void 0);ut(i),$?.layerId===f.id&&($=null),U===f.id&&(U=i.layers[0].id),W(),Le(),ee(),Pe(),ge(),B(),D(`Layer "${f.name}" removida \u2014 andares reindexados.`)},R.onclick=()=>{U=f.id,W()},e.appendChild(R)}r("activeLayerTitle").textContent=`${s.name} ativa`;let h=o.querySelector("#entActiveLayerInfo");h&&(h.textContent=Et==="active-layer"?`Colocando exclusivamente em "${s.name}" (Z${s.elev}).`:"Colocando no tile exato sob o mouse (qualquer andar vis\xEDvel)."),he(r("activeLayerElevNum"),s.elev,0),he(r("activeLayerZNum"),s.offsetZ??0,3),r("valFloors").textContent=`${a.length} layer${a.length===1?"":"s"}`}function J(){ke(i);let e=i.paintedBackdrop;r("metaName").value=i.name,r("metaSub").value=i.subtitle,r("metaId").value=i.id,r("metaTheme").value=i.theme;let a=document.getElementById("metaMusicTrack");a&&(a.value=i.musicTrack??""),r("metaTurnLimit").value=String(i.turnLimit),r("metaMaxDeploy").value=String(i.maxDeploy??3),r("gridSizeInput").value=String(i.gridSize);let s=r("bgThumb");i.skyBackgroundUrl?(s.src=i.skyBackgroundUrl,s.style.visibility="visible"):(s.removeAttribute("src"),s.style.visibility="hidden"),r("bgUrlInp").value=i.skyBackgroundUrl?.startsWith("data:")?"(upload local)":i.skyBackgroundUrl??"";let l=r("floorThumb");e.imageUrl?(l.src=e.imageUrl,l.style.visibility="visible"):(l.removeAttribute("src"),l.style.visibility="hidden"),r("floorUrlInp").value=e.imageUrl?.startsWith("data:")?"(upload local)":e.imageUrl??"",r("floorFit").value=e.fitMode??"cover";let d=e.floorScale??1,b=e.floorOffsetX??0,h=e.floorOffsetY??0,f=e.floorOpacity??1;r("floorScale").value=String(Math.max(.2,Math.min(2.2,d))),he(r("floorScaleNum"),d*100,1),r("floorOffX").value=String(Math.max(-.5,Math.min(.5,b))),he(r("floorOffXNum"),b,3),r("floorOffY").value=String(Math.max(-.5,Math.min(.5,h))),he(r("floorOffYNum"),h,3),r("floorOpacity").value=String(f),he(r("floorOpacityNum"),f*100,0),c("[data-grid-preset]").forEach(k=>{k.classList.toggle("active",Number(k.dataset.gridPreset)===i.gridSize)}),ht(),W(),Le(),ee(),Pe(),ge(),aa()}function ee(){let e=r("calSelectedTileBox"),a=r("tileInspBody"),s=$?ye($.layerId):void 0,l=$&&s?s.tiles[`${$.x},${$.y}`]:void 0;if(!$||!s||!l){r("calSelTileTitle").textContent="Nenhum tile selecionado",r("calSelTileOff").disabled=!0,r("calSelTileOffNum").disabled=!0,r("calSelTileReset").disabled=!0,e.classList.remove("highlight"),r("tileInspTitle").textContent='Clique com "\u2316 Selecionar" no mapa',a.classList.add("hidden");return}let d=te(s,l),b=l.offsetZ??0,h=`(${l.x}, ${l.y}) \u2022 Z${d}`;r("calSelTileTitle").textContent=`${s.name} \u2014 ${h}`;let f=r("calSelTileOff"),k=r("calSelTileOffNum");f.disabled=!1,k.disabled=!1,f.value=String(Math.max(-.3,Math.min(.3,b))),he(k,b,3),r("calSelTileReset").disabled=!1,e.classList.add("highlight"),r("tileInspTitle").textContent=h,r("inspLayerBadge").textContent=`Layer: ${s.name} (Z${s.elev})`,r("inspActivateLayerBtn").classList.toggle("hidden",s.id===U),a.classList.remove("hidden"),r("inspOffRange").disabled=!1,r("inspOffNum").disabled=!1,r("inspOffRange").value=String(Math.max(-.4,Math.min(.4,b))),he(r("inspOffNum"),b,3),r("inspBlocked").checked=!!l.blocked,r("inspBlocked").disabled=!1}function Pe(){let e=r("spawnsList");e.innerHTML="";for(let a of i.spawns){let s=se(i,a.x,a.y,a.layerId),l=s?s.elev:Ne(a.x,a.y),d=s?.layerName?` \u2022 ${s.layerName}`:"",b=document.createElement("div");b.className=`spawn-row ${a.team}`,b.innerHTML=`
        <img src="./assets/portraits/${a.sprite}.png" alt="${Wt(a.name)}" />
        <div class="sr-meta">
          <strong>${Wt(a.name)}${a.isBoss?" \u{1F451}":""} <span style="font-size:9.5px;color:#fde047">Nv ${a.lvl}</span></strong>
          <span>(${a.x}, ${a.y}) \u2022 Z${l}${d} \u2022 Salto ${a.jump} \u2022 ${a.facing}</span>
        </div>
        <button type="button" class="sr-lvl" data-op="-" title="Diminuir n\xEDvel" style="background:#1c283e;border:1px solid rgba(223,195,125,0.3);color:#fae3a2;border-radius:4px;padding:1px 5px;cursor:pointer">\u2212</button>
        <button type="button" class="sr-lvl" data-op="+" title="Aumentar n\xEDvel" style="background:#1c283e;border:1px solid rgba(223,195,125,0.3);color:#fae3a2;border-radius:4px;padding:1px 5px;cursor:pointer">+</button>
        <button type="button" class="sr-del" title="Remover">\u2715</button>
      `,b.querySelectorAll(".sr-lvl").forEach(h=>{h.onclick=f=>{f.stopPropagation(),z();let k=h.dataset.op==="+"?1:-1;a.lvl=Math.max(1,Math.min(20,a.lvl+k)),a.team==="enemy"&&(a.maxHp=Math.max(30,a.maxHp+k*14),typeof a.atk=="number"&&(a.atk=Math.max(1,a.atk+k*2)),typeof a.matk=="number"&&(a.matk=Math.max(1,a.matk+k*2)),typeof a.def=="number"&&(a.def=Math.max(0,a.def+k)),typeof a.mdef=="number"&&(a.mdef=Math.max(0,a.mdef+k))),Pe(),B()}}),b.onclick=()=>{s?.layerId&&($={layerId:s.layerId,x:a.x,y:a.y}),ee()},b.querySelector(".sr-del").onclick=h=>{h.stopPropagation(),z(),i.spawns=i.spawns.filter(f=>f.id!==a.id),Pe(),ge(),B()},e.appendChild(b)}}function ge(){Y(i);let e=fn(i);r("valTiles").textContent=`${e.walkableTiles} tiles`,r("valFloors").textContent=`${X().length} layer${X().length===1?"":"s"}`,r("valRing").textContent=`${e.ringoutEdgeTiles} bordas`,r("valHeroes").textContent=`${e.heroCount} her\xF3is`,r("valEnemies").textContent=`${e.enemyCount} inimigos`,r("valBarrels").textContent=`${e.barrelCount} ${e.barrelCount===1?"barril":"barris"}`;let a=r("valStatus"),s=[...e.errors.map(l=>`\u26D4 ${l}`),...e.warnings.map(l=>`\u26A0 ${l}`)];s.length===0?(a.className="val-pill ok",a.textContent="\u2713 Mapa v\xE1lido",a.title="Sem erros ou avisos."):(a.className=e.errors.length>0?"val-pill err":"val-pill warn",a.textContent=`${e.errors.length>0?"\u26D4":"\u26A0"} ${s.length} aviso(s)`,a.title=s.join(`
`))}function ja(){let e=i.paintedBackdrop,a=ze(e,V,ue,me),s=C.axisSpan,l=Ie(0,0,0,e,a,!1,0),d=Ie(s,0,0,e,a,!1,0),b=Ie(0,s,0,e,a,!1,0),h=Ie(0,0,1,e,a,!1,0);return{origin:{x:l.sx,y:l.sy},x:{x:d.sx,y:d.sy},y:{x:b.sx,y:b.sy},z:{x:h.sx,y:h.sy}}}function Kn(e,a,s){let l=`${e},${a}`,d=(s?ye(s):void 0)??Z();if(w==="tile-add")return d.locked?(G(d.name),!1):d.tiles[l]?!1:(d.tiles[l]={x:e,y:a},!0);if(w==="tile-erase")return d.locked?(G(d.name),!1):d.tiles[l]?(delete d.tiles[l],Ut(i,e,a,d.id),$?.layerId===d.id&&$.x===e&&$.y===a&&($=null),!0):!1;if(w==="elev-up"){if(d.locked)return G(d.name),!1;let b=d.tiles[l];if(!b)return d.tiles[l]={x:e,y:a,elev:d.elev},!0;let h=Math.min(Gt,te(d,b)+1);return h===te(d,b)?!1:(b.elev=h,!0)}if(w==="elev-down"){if(d.locked)return G(d.name),!1;let b=d.tiles[l];if(!b)return!1;let h=te(d,b);return h<=0?!1:(b.elev=h-1,!0)}if(w==="terr-stone"||w==="terr-grass"||w==="terr-sand"||w==="terr-water"){if(d.locked)return G(d.name),!1;d.tiles[l]||(d.tiles[l]={x:e,y:a});let b=d.tiles[l];return delete b.bridge,b.terrain=w==="terr-water"?"water":w==="terr-stone"?"stone":w==="terr-grass"?"grass":"sand",!0}if(w==="bridge-wood"||w==="bridge-stone"){if(d.locked)return G(d.name),!1;d.tiles[l]||(d.tiles[l]={x:e,y:a});let h=document.getElementById("bridgeAxis")?.value==="x"?"x":"y";return d.tiles[l].bridge={axis:h,style:w==="bridge-wood"?"wood":"stone"},!0}if(w==="stair")return d.locked?(G(d.name),!1):(d.tiles[l]||(d.tiles[l]={x:e,y:a}),d.tiles[l].stair=Oa,!0);if(w==="blocked")return d.locked?(G(d.name),!1):(d.tiles[l]||(d.tiles[l]={x:e,y:a}),d.tiles[l].blocked=!0,!0);if(w==="clear-meta"){if(d.locked)return G(d.name),!1;let b=d.tiles[l];return b?(b.blocked=!1,delete b.terrain,delete b.bridge,delete b.stair,!0):!1}if(w.startsWith("prop-"))return d.locked?(G(d.name),!1):w==="prop-erase"?Ut(i,e,a,d.id):(d.tiles[l]||(d.tiles[l]={x:e,y:a}),pn(i,e,a,d.id,w.replace("prop-","")),!0);if(w==="deploy-tile"||w==="deploy-erase"){if(d.locked)return G(d.name),!1;if(!d.tiles[l]){if(w==="deploy-erase")return!1;d.tiles[l]={x:e,y:a}}i.deployTiles||(i.deployTiles=[]);let b=i.deployTiles.findIndex(h=>h.x===e&&h.y===a&&(!h.layerId||h.layerId===d.id));return w==="deploy-erase"?b<0?!1:(i.deployTiles.splice(b,1),!0):b>=0?!1:(i.deployTiles.push({x:e,y:a,layerId:d.id}),!0)}if(w==="spawn-erase"){if(d.locked)return G(d.name),!1;let b=i.spawns.length;return i.spawns=i.spawns.filter(h=>!ra(h,e,a,d.id)),Pe(),i.spawns.length!==b}return w.startsWith("spawn-")?d.locked?(G(d.name),!1):(d.tiles[l]||(d.tiles[l]={x:e,y:a}),Wn(w,e,a,d.id),Pe(),!0):!1}function Gn(e,a){let s=Z();if(s.locked){G(s.name);return}if(s.tiles[`${e},${a}`])return;let l=i.gridSize,d=[{x:e,y:a}],b=new Set([`${e},${a}`]),h=0;for(;d.length>0;){let f=d.shift(),k=`${f.x},${f.y}`;s.tiles[k]||(s.tiles[k]={x:f.x,y:f.y},h++);for(let[x,E]of[[1,0],[-1,0],[0,1],[0,-1]]){let H=f.x+x,S=f.y+E;if(H<0||S<0||H>=l||S>=l)continue;let I=`${H},${S}`;b.has(I)||s.tiles[I]||(b.add(I),d.push({x:H,y:S}))}}h>0&&D(`${h} tile(s) preenchidos em "${s.name}".`)}function yt(e,a,s,l){if(w==="tile-select"){let x=s!==void 0&&l!==void 0?tt(s,l):null;if(x)$=x;else{let E=Z();$=E.tiles[`${e},${a}`]?{layerId:E.id,x:e,y:a}:null}ee();return}if(w==="tile-fill"){Gn(e,a),W(),ge(),B();return}let d=w.startsWith("prop-")||w.startsWith("spawn-")||w.startsWith("deploy-"),b;if(d){if(Et==="active-layer")b=Z().id;else if(s!==void 0&&l!==void 0){let x=oa(s,l);b=x.ref?.layerId??Z().id,x.ref&&(e=x.ref.x,a=x.ref.y)}}let f=w==="tile-add"||w==="tile-erase"||w==="elev-up"||w==="elev-down"||w.startsWith("terr-")||w.startsWith("bridge-")||w==="blocked"||w==="clear-meta"?za(e,a):[{x:e,y:a}],k=!1;for(let x of f)Kn(x.x,x.y,b)&&(k=!0);if(k){Y(i),W(),ee(),ge();let x=b?ye(b):Z(),E=x?.tiles[`${e},${a}`],H=E&&x?te(x,E):Ne(e,a);p(`(${e}, ${a}) \u2022 ${H<0?"Vazio":`Z${H}`}`),B()}}function ra(e,a,s,l){return e.x!==a||e.y!==s?!1:l?(se(i,e.x,e.y,e.layerId)?.layerId??e.layerId)===l:!0}function Wn(e,a,s,l){let d=(S,I)=>{let A=sn[I],O=ln[S];return{id:S,name:A.name,lvl:1,team:"hero",role:A.role,emblem:A.emblem,emblemBg:A.emblemBg,sprite:A.sprite,x:a,y:s,facing:Xt,maxHp:O.maxHp,maxPa:O.maxPa,maxPm:O.maxPm,spd:O.spd,jump:Math.max(O.jump,Ze),flying:!1,layerId:l,skills:[...A.skills],passiveId:A.passiveId,ultimateId:A.ultimateId}},b={"spawn-h1":d("h1","swordsman"),"spawn-h2":d("h2","archer_novice"),"spawn-h3":d("h3","acolyte"),"spawn-h4":d("h4","thief"),"spawn-h5":d("h5","mage")};if(b[e]){i.spawns=i.spawns.filter(S=>S.id!==b[e].id&&!ra(S,a,s,l)),i.spawns.push(b[e]);return}let f={"spawn-harpy-wind":{name:"Harpia Vento",sprite:"harpy-wind",role:"Voador \u2022 Vento",hp:82,bg:"#7e22ce",spd:12,skills:["garras","rajada_vento"],flying:!0,emblem:"\u{1FAB6}"},"spawn-harpy-claw":{name:"Harpia Garra",sprite:"harpy-claw",role:"Voador \u2022 Fera",hp:88,bg:"#9a3412",spd:15,skills:["garras","rajada_vento"],flying:!0,emblem:"\u{1FAB6}"},"spawn-harpy-storm":{name:"Harpia Tempestade",sprite:"harpy-storm",role:"Elite \u2022 Raio",hp:112,bg:"#1d4ed8",spd:16,skills:["raio_borrasca","garras"],flying:!0,emblem:"\u{1FAB6}"},"spawn-harpy-queen":{name:"Harpia Rainha",sprite:"harpy-queen",role:"Mini-Boss \u2022 Voador",hp:138,bg:"#991b1b",spd:10,skills:["rajada_real","garras"],flying:!0,emblem:"\u{1F451}",boss:!0},"spawn-stone-golem":{name:"Golem de Pedra",sprite:"stone-golem",role:"Terrestre \u2022 Tanque",hp:175,bg:"#475569",spd:8,skills:["esmagamento_sismico"],flying:!1,emblem:"\u{1FAA8}",atk:24,def:16,mdef:8,kbResist:1},"spawn-cloud-mage":{name:"Mago das Nuvens",sprite:"cloud-mage",role:"Flutuante \u2022 Raio",hp:96,bg:"#0284c7",spd:14,skills:["relampago_nuvem","rajada_vento"],flying:!0,emblem:"\u26A1",matk:26,def:7,mdef:14},"spawn-shield-warden":{name:"Sentinela Blindado",sprite:"shield-warden",role:"Elite \u2022 Escudo",hp:148,bg:"#991b1b",spd:10,skills:["investida_escudo","garras"],flying:!1,emblem:"\u{1F6E1}",atk:22,def:15,mdef:10,kbResist:1}}[e];if(!f)return;i.spawns=i.spawns.filter(S=>!ra(S,a,s,l));let k=1;for(;i.spawns.some(S=>S.id===`e${k}`);)k++;let x=Math.max(0,Zt-1),E=!!(ft||f.boss),H=Math.round((f.hp+x*14)*(ft&&!f.boss?1.25:1));if(i.spawns.push({id:`e${k}`,name:f.name,lvl:Zt,team:"enemy",role:f.role,emblem:E?"\u{1F451}":f.emblem??"\u{1FAB6}",emblemBg:f.bg,sprite:f.sprite,x:a,y:s,facing:Xt,maxHp:H,maxPa:2,maxPm:f.sprite==="stone-golem"?2:3,spd:f.spd,jump:f.flying?Math.max(2,Ze):Math.max(1,Ze),flying:f.flying??!1,atk:(f.atk??6)+x*2,matk:(f.matk??5)+x*2,def:(f.def??3)+x,mdef:(f.mdef??3)+x,kbResist:f.kbResist,isBoss:E,layerId:l,skills:[...f.skills]}),ft&&!f.boss){ft=!1;let S=document.getElementById("spawnBoss");S&&(S.checked=!1)}}function Na(e){let a=Math.max(4,Math.min(24,Math.floor(e)));if(a===i.gridSize)return;z();let s=d=>d.x>=0&&d.y>=0&&d.x<a&&d.y<a;i.gridSize=a;for(let d of X()){let b={};for(let[h,f]of Object.entries(d.tiles))s(f)&&(b[h]=f);d.tiles=b}i.waterTiles=i.waterTiles.filter(s),i.stoneTiles=(i.stoneTiles??[]).filter(s),i.grassTiles=(i.grassTiles??[]).filter(s),i.sandTiles=(i.sandTiles??[]).filter(s),i.stairs=i.stairs.filter(s),i.bridges=i.bridges.filter(s),i.walls=i.walls.filter(s),i.vines=i.vines.filter(s),i.waterfallEdges=i.waterfallEdges.filter(s),i.blockedTiles=(i.blockedTiles??[]).filter(s),i.deployTiles=(i.deployTiles??[]).filter(s),i.spawns=i.spawns.filter(d=>s(d));let l={};for(let[d,b]of Object.entries(i.props)){let h=ct(d);h&&h.x>=0&&h.y>=0&&h.x<a&&h.y<a&&(l[d]=b)}i.props=l,Y(i),J(),B(),D(`Malha redimensionada para ${a}\xD7${a}.`)}async function sa(){Y(i),i.name=i.name.trim()||"Fase Customizada",i.id=i.id.toLowerCase().trim().replace(/[^a-z0-9_-]+/g,"-").replace(/^-+|-+$/g,"")||`fase-${Date.now().toString(36)}`;let e=await yn(Yt(i));if(!e.ok)return D(e.error??"Erro ao salvar fase.",!0),!1;if(e.savedTo==="disk"){v=!0,Te();let a=M.findIndex(s=>s.id===i.id);a>=0?M[a]=K(i):M.push(K(i)),P=`project:${i.id}`,Ce(P),aa(),D(`\u{1F4BE} Salvo em assets/stages/${e.fileName}!`)}else P=`custom:${i.id}`,Ce(P),aa(),D('\u{1F4BE} Salvo no navegador (rode "npm run dev" para gravar em assets/stages/).');return B(),y=!1,n?.onStageSaved?.(K(i),e.savedTo==="disk"),!0}function ia(){let e=i.paintedBackdrop;m.clearRect(0,0,ue,me);let a=20;for(let x=0;x<me;x+=a)for(let E=0;E<ue;E+=a)m.fillStyle=(E/a+x/a)%2===0?"#182132":"#202b40",m.fillRect(E,x,a,a);if(C.showBg&&i.skyBackgroundUrl){let x=_.stageBgs[i.skyBackgroundUrl]??_.bg;if(x&&x.complete&&x.naturalWidth>0){let E=Math.max(ue/x.naturalWidth,me/x.naturalHeight)*1.06,H=x.naturalWidth*E,S=x.naturalHeight*E;m.drawImage(x,(ue-H)/2+V.panX*.08,(me-S)/2+V.panY*.06,H,S)}}let s=ze(e,V,ue,me),l=e.imageUrl?_.stageBgs[e.imageUrl]:null;l&&l.complete&&l.naturalWidth>0&&(m.save(),m.globalAlpha=e.floorOpacity??1,m.drawImage(l,s.x,s.y,s.w,s.h),m.restore());let d=i.gridSize,b=X(),h=Z(),f=new Set;if(oe&&w!=="pan"&&w!=="tile-select"&&w!=="tile-fill"&&!w.startsWith("prop-")&&!w.startsWith("spawn-"))for(let x of za(oe.x,oe.y))f.add(`${x.x},${x.y}`);if(Q==="tiles"&&C.ghostGrid){let x=h.offsetZ??0;m.save();for(let E=0;E<d;E++)for(let H=0;H<d;H++){let S=`${H},${E}`;if(h.tiles[S])continue;let I=mt(H,E,h.elev,e,s,x);m.beginPath(),m.moveTo(I[0].x,I[0].y),m.lineTo(I[1].x,I[1].y),m.lineTo(I[2].x,I[2].y),m.lineTo(I[3].x,I[3].y),m.closePath(),f.has(S)?(m.fillStyle=Ha(Bt(h),.28),m.fill(),m.strokeStyle=h.locked?"#fca5a5":"#fef08a",m.lineWidth=1.6,m.stroke()):(m.strokeStyle="rgba(220, 232, 248, 0.20)",m.lineWidth=.85,m.stroke())}m.restore()}let k=new Map;b.forEach((x,E)=>{if(na(x))for(let H of Object.values(x.tiles)){let S=H.x+H.y;k.has(S)||k.set(S,[]),k.get(S).push({layer:x,tile:H,layerIdx:E,score:Ra(x,H,E)})}});for(let x=0;x<=(d-1)*2;x++){let E=k.get(x);if(E){E.sort((H,S)=>H.score-S.score);for(let H of E){let{layer:S,tile:I}=H,{x:A,y:O}=I,F=`${A},${O}`,R=te(S,I),le=He(S,I),j=mt(A,O,R,e,s,le),q=Ie(A,O,R,e,s,!1,le),ne=Bt(S),Ve=!!S.locked,de=Q==="tiles"&&C.dimInactive&&S.id!==h.id&&!C.soloFloor?.36:1,it=I.blocked===!0,Ke=$?.layerId===S.id&&$.x===A&&$.y===O,Ge=I.terrain,va=Ge==="water",_e=!!I.bridge,Qn=!!I.stair;if(C.skirts3D&&(R>0||Math.abs(le)>.01)){let re=Math.min(26,12*V.zoom),$e=(ve,xe,rn)=>{m.beginPath(),m.moveTo(ve.x,ve.y),m.lineTo(xe.x,xe.y),m.lineTo(xe.x,xe.y+re),m.lineTo(ve.x,ve.y+re),m.closePath(),m.fillStyle=rn,m.fill()};$e(j[3],j[2],`rgba(${Math.round(ne[0]*.58)}, ${Math.round(ne[1]*.58)}, ${Math.round(ne[2]*.58)}, ${.42*C.gridOpacity*de})`),$e(j[2],j[1],`rgba(${Math.round(ne[0]*.34)}, ${Math.round(ne[1]*.34)}, ${Math.round(ne[2]*.34)}, ${.5*C.gridOpacity*de})`)}if(So(m,j,.14),C.elevColors){let re=.32*C.gridOpacity*de,$e=ne[0],ve=ne[1],xe=ne[2];Q==="terrain"&&(Ge==="stone"&&($e=203,ve=213,xe=225,re=.42*C.gridOpacity),Ge==="grass"&&($e=132,ve=204,xe=22,re=.42*C.gridOpacity),Ge==="sand"&&($e=234,ve=197,xe=132,re=.42*C.gridOpacity)),va&&!_e&&($e=56,ve=189,xe=248,re=.44*C.gridOpacity*de),_e&&($e=217,ve=152,xe=78,re=.44*C.gridOpacity*de),it&&($e=239,ve=68,xe=68,re=.48*C.gridOpacity*de),m.fillStyle=`rgba(${$e}, ${ve}, ${xe}, ${re})`,m.fill(),(i.deployTiles??[]).some(Nt=>Nt.x===A&&Nt.y===O&&(!Nt.layerId||Nt.layerId===S.id))&&(m.fillStyle=`rgba(56, 189, 248, ${.42*C.gridOpacity*de})`,m.fill(),m.strokeStyle=`rgba(125, 211, 252, ${.95*de})`,m.lineWidth=2,m.stroke())}C.wireframe&&(m.save(),Ve&&Q==="tiles"&&m.setLineDash([4,3]),m.strokeStyle=Ke?"#fef08a":it?`rgba(254, 150, 150, ${.9*C.gridOpacity*de})`:Ve&&Q==="tiles"?`rgba(248, 250, 252, ${.58*C.gridOpacity})`:`rgba(255, 250, 224, ${.8*C.gridOpacity*de})`,m.lineWidth=Ke?2.9:1.15,m.stroke(),m.restore());let eo=ae?.layerId===S.id&&ae.x===A&&ae.y===O;if(f.has(F)&&S.id===h.id)m.fillStyle=Ve?"rgba(239, 68, 68, 0.34)":"rgba(255, 250, 200, 0.30)",m.fill(),m.strokeStyle=Ve?"#fca5a5":"#ffffff",m.lineWidth=2,m.stroke();else if(eo||oe?.x===A&&oe?.y===O&&Q==="tiles"&&S.id===h.id){let re=Q==="entities";m.fillStyle=re?"rgba(52, 211, 153, 0.34)":"rgba(255, 255, 220, 0.24)",m.fill(),m.strokeStyle=re?"#6ee7b7":"#fef08a",m.lineWidth=2.6,m.stroke()}if(C.gridOpacity>.3&&q.tw>38){m.font="700 9.5px Inter, sans-serif",m.textAlign="center";let re=Ve&&Q==="tiles"?`\u{1F512}${R}`:it?"BLK":Qn?`\u2195${R}`:Math.abs(I.offsetZ??0)>5e-4||I.elev!==void 0?`${R}*`:`${R}`;m.fillStyle=`rgba(10, 14, 24, ${.76*de})`,m.fillText(re,q.sx+.7,q.sy+3.7),m.fillStyle=it?"#fecaca":`rgba(255, 253, 244, ${de})`,m.fillText(re,q.sx,q.sy+3)}}}if(C.showEntities){if(E)for(let S of E){let{layer:I,tile:A}=S,O=xa(i.props,i,A.x,A.y,I.id);if(!O||!_.props[O.prop])continue;let F=te(I,A),R=He(I,A),le=_.props[O.prop],j=Ie(A.x,A.y,F,e,s,!1,R),q=j.tw*(O.prop==="pillar"?1:O.prop==="pillar-broken"?.9:.72),ne=Q==="tiles"&&C.dimInactive&&I.id!==h.id&&!C.soloFloor;m.save(),ne&&(m.globalAlpha=.42),m.drawImage(le,j.sx-q/2,j.sy-q*.88+j.th*.14,q,q),m.restore()}let H=[];for(let S of i.spawns){if(S.x+S.y!==x)continue;let I=se(i,S.x,S.y,S.layerId),A=I?.layerId?ye(I.layerId):void 0;if(A&&!na(A))continue;let O=I?Ie(S.x,S.y,I.elev,e,s,!1,I.offsetZ):Ie(S.x,S.y,Math.max(0,Ne(S.x,S.y)),e,s,!0);H.push({u:S,c:O,layer:A})}H.sort((S,I)=>S.c.sy-I.c.sy);for(let{u:S,c:I,layer:A}of H){let O=_.sprites[S.sprite];if(!O)continue;let F=I.tw*(S.isBoss?1.15:S.flying?1.06:.95),R=A&&Q==="tiles"&&C.dimInactive&&A.id!==h.id&&!C.soloFloor;m.save(),R&&(m.globalAlpha=.42),m.fillStyle="rgba(16, 22, 36, 0.32)",m.beginPath(),m.ellipse(I.sx,I.sy+2,I.tw*.25,I.th*.2,0,0,Math.PI*2),m.fill(),m.drawImage(O,I.sx-F/2,I.sy-F*.88+I.th*.12-(S.flying?8*V.zoom:0),F,F),m.restore()}}}if(Q==="entities"&&ae&&(w.startsWith("prop-")||w.startsWith("spawn-"))&&w!=="prop-erase"&&w!=="spawn-erase"){let x=ye(ae.layerId),E=x?.tiles[`${ae.x},${ae.y}`];if(x&&E){let H=te(x,E),S=He(x,E),I=Ie(E.x,E.y,H,e,s,!1,S);if(m.save(),m.globalAlpha=.62,w.startsWith("prop-")){let A=w.replace("prop-",""),O=_.props[A];if(O){let F=I.tw*(A==="pillar"?1:A==="pillar-broken"?.9:.72);m.drawImage(O,I.sx-F/2,I.sy-F*.88+I.th*.14,F,F)}}else{let A={"spawn-h1":"knight","spawn-h2":"archer","spawn-h3":"priestess","spawn-h4":"thief","spawn-h5":"mage","spawn-harpy-wind":"harpy-wind","spawn-harpy-claw":"harpy-claw","spawn-harpy-storm":"harpy-storm","spawn-harpy-queen":"harpy-queen","spawn-stone-golem":"stone-golem","spawn-cloud-mage":"cloud-mage","spawn-shield-warden":"shield-warden"},O=_.sprites[A[w]];if(O){let F=I.tw*1;m.drawImage(O,I.sx-F/2,I.sy-F*.88+I.th*.12,F,F)}}m.restore()}}if(C.showHandles){let x=ja(),E=[[x.origin,x.x,"#f87171"],[x.origin,x.y,"#60a5fa"],[x.origin,x.z,"#4ade80"]];m.save();for(let[A,O,F]of E)m.strokeStyle=F,m.lineWidth=2.6,m.beginPath(),m.moveTo(A.x,A.y),m.lineTo(O.x,O.y),m.stroke();let H=[["origin","#facc15","O"],["x","#ef4444","X"],["y","#3b82f6","Y"],["z","#22c55e","Z"]],S=La(),I=S?15.5:11.5;for(let[A,O,F]of H){let R=x[A],le=et===A||Ae===A;(S||le)&&(m.save(),m.strokeStyle=le?O:"rgba(255, 255, 255, 0.32)",m.lineWidth=le?2.5:1.5,m.setLineDash(le?[]:[4,3]),m.beginPath(),m.arc(R.x,R.y,28,0,Math.PI*2),m.stroke(),m.restore()),m.fillStyle=O,m.strokeStyle="#0f172a",m.lineWidth=2.5,m.beginPath(),m.arc(R.x,R.y,le?I+2:I,0,Math.PI*2),m.fill(),m.stroke(),m.font=S?"800 13px Inter, sans-serif":"800 11px Inter, sans-serif",m.textAlign="center",m.fillStyle="#0f172a",m.fillText(F,R.x,R.y+(S?4.5:4))}m.restore()}u&&!g&&(T=requestAnimationFrame(ia))}function Fe(e){w=e,c(".tool-btn").forEach(s=>{s.classList.toggle("active",s.dataset.tool===e)});let a={"spawn-h1":1,"spawn-h2":2,"spawn-h3":1,"spawn-h4":2,"spawn-h5":1,"spawn-harpy-wind":2,"spawn-harpy-claw":2,"spawn-harpy-storm":2,"spawn-harpy-queen":2,"spawn-stone-golem":1,"spawn-cloud-mage":2,"spawn-shield-warden":1};if(a[e]!==void 0){Ze=a[e];let s=o.querySelector("#spawnJump");s&&(s.value=String(Ze))}}function $t(e){pe=e,c("[data-brush-size]").forEach(s=>{s.classList.toggle("active",Number(s.dataset.brushSize)===e)});let a=`${e}\xD7${e}${e>=3&&Xe==="diamond"?" \u25C6":""}`;r("brushBadge").textContent=a,r("terrainBrushBadge").textContent=a}function vt(e){Q=e,c(".tab-btn").forEach(s=>s.classList.toggle("active",s.dataset.tab===e)),c(".tab-panel").forEach(s=>s.classList.toggle("hidden",s.id!==`panel-${e}`)),C.showHandles=e==="calibrate",r("togHandles").checked=C.showHandles,r("canvasModeBadge").textContent=ko[e];let a=To[e];a&&Fe(a),e==="calibrate"&&(ht(),Le()),e==="tiles"&&W()}let la=o.querySelector("#editorSidebar"),Lt=o.querySelector("#drawerBackdrop"),Pt=o.querySelector("#drawerToggleBtn"),Fa=o.querySelector("#drawerCloseBtn"),Ht=o.querySelector("#viewToggleBtn"),da=o.querySelector("#editorViewBar"),at=e=>{la?.classList.toggle("open",e),Lt?.classList.toggle("open",e),Pt?.classList.toggle("active",e),Pt?.setAttribute("aria-expanded",e?"true":"false"),Lt?.setAttribute("aria-hidden",e?"false":"true")},ca=e=>{da?.classList.toggle("open",e),Ht?.classList.toggle("active",e),Ht?.setAttribute("aria-expanded",e?"true":"false")};Pt&&(Pt.onclick=()=>{let e=!la?.classList.contains("open");e&&ca(!1),at(e),Se(6)}),Fa&&(Fa.onclick=()=>at(!1)),Lt&&(Lt.onclick=()=>at(!1)),Ht&&(Ht.onclick=()=>{let e=!da?.classList.contains("open");e&&at(!1),ca(e),Se(6)}),c(".tab-btn").forEach(e=>{e.onclick=()=>vt(e.dataset.tab)}),c(".tool-btn").forEach(e=>{e.onclick=()=>{Fe(e.dataset.tool),Se(6),La()&&la?.contains(e)&&at(!1)}}),c("[data-brush-size]").forEach(e=>{e.onclick=()=>{$t(Number(e.dataset.brushSize)),Se(4)}}),c("[data-brush-shape]").forEach(e=>{e.onclick=()=>{Xe=e.dataset.brushShape,c("[data-brush-shape]").forEach(a=>a.classList.toggle("active",a===e)),$t(pe)}}),r("stagePicker").onchange=async e=>{let a=e.target.value;if(ie=[],Ee=[],a==="draft")i=K(Vt()??we[0]);else if(a.startsWith("project:")){let s=a.slice(8),l=M.find(d=>d.id===s);l&&(i=K(l))}else if(a.startsWith("builtin:"))i=K(we[Number(a.slice(8))]);else if(a.startsWith("custom:")){let s=a.slice(7),l=Je().find(d=>d.id===s);l&&(i=K(l))}P=a,Ce(a),$=null,ke(i),U=i.layers[i.layers.length-1]?.id??i.layers[0].id,await fe(),J(),B(),y=!1,D(`Carregado: ${i.name}`)},r("newStageBtn").onclick=async()=>{z(),i=qt(10),ke(i),P="draft",Ce("draft"),$=null,U=i.layers[0].id,await fe(),J(),B(),D("Nova fase em branco criada!")},r("saveStageBtn").onclick=()=>{sa()},r("delStageBtn").onclick=async()=>{if(!P.startsWith("project:")&&!P.startsWith("custom:"))return;let e=P.slice(P.indexOf(":")+1);if(!It){It=!0,D(`Clique novamente na lixeira para excluir "${i.name}".`),window.setTimeout(()=>{It=!1},3e3);return}It=!1,await vn(e),M=M.filter(s=>s.id!==e);let a=Je().filter(s=>s.id!==e);localStorage.setItem(Ft,JSON.stringify(a)),n?.onStageDeleted?.(e),M.length>0?(i=K(M[0]),P=`project:${M[0].id}`):(i=K(we[0]),P="builtin:0"),ke(i),Ce(P),U=i.layers[i.layers.length-1]?.id??i.layers[0].id,await fe(),J(),y=!1,D("Fase salva removida.")};let pa=()=>{let e=ie.pop();e&&(Ee.push(JSON.stringify(i)),i=JSON.parse(e),ke(i),J(),B())},ua=()=>{let e=Ee.pop();e&&(ie.push(JSON.stringify(i)),i=JSON.parse(e),ke(i),J(),B())};r("undoBtn").onclick=pa,r("redoBtn").onclick=ua;let Ua=o.querySelector("#mobileUndoBtn"),qa=o.querySelector("#mobileRedoBtn");Ua&&(Ua.onclick=()=>{pa(),Se(6)}),qa&&(qa.onclick=()=>{ua(),Se(6)});let nt=o.querySelector("#fullscreenBtn"),ma=()=>{if(!nt)return;let e=!!document.fullscreenElement;nt.classList.toggle("active",e),nt.setAttribute("aria-pressed",e?"true":"false"),nt.title=e?"Sair da tela cheia":"Tela cheia"};nt&&(nt.onclick=async()=>{document.fullscreenElement?await On():await An(),ma(),Oe(),be()});let Va=()=>{ma(),u&&!g&&(Oe(),be())};document.addEventListener("fullscreenchange",Va),ma();let De=(e,a,s=!1)=>{let l=o.querySelector(`#${e}`);l&&(l.onclick=()=>{s&&at(!1),o.querySelector(`#${a}`)?.click()})};De("mNewStageBtn","newStageBtn",!0),De("mDelStageBtn","delStageBtn"),De("mImportJsonBtn","importJsonBtn",!0),De("mExportJsonBtn","exportJsonBtn"),De("mCopyTsBtn","copyTsBtn"),De("mSaveAndTestBtn","saveAndTestBtn",!0),De("mSaveAndTestFuryBtn","saveAndTestFuryBtn",!0),De("mSendToFlowBtn","sendToFlowBtn",!0),r("exportJsonBtn").onclick=()=>{Y(i),gn(Yt(i)),D(`JSON exportado: ${i.id}.json`)},r("copyTsBtn").onclick=async()=>{Y(i);try{await navigator.clipboard.writeText(bn(Yt(i))),D("TypeScript copiado!")}catch{D("N\xE3o foi poss\xEDvel copiar \u2014 use Exportar.",!0)}},r("importJsonBtn").onclick=()=>{let e=r("importJsonInput");e.value="",e.click()},r("importJsonInput").onchange=async e=>{let a=e.target,s=a.files?.[0];if(a.value="",!s)return;let l=Ye(await s.text());if(!l.stage){D(l.error??"JSON inv\xE1lido.",!0);return}z(),i=l.stage,ke(i),U=i.layers[0].id,P="draft",Ce("draft"),await fe(),J(),B(),D(`Fase importada: ${i.name}`)};let Ka=e=>{Y(i);let a=Yt(i),s=wa(a);if(wt(a),!s.ok){D(s.error??"Erro ao salvar rascunho.",!0);return}if(n?.onTestStage){n.onTestStage(a,e);return}window.location.href=e?"./index.html?stage=draft&fury=100":"./index.html?stage=draft"};r("saveAndTestBtn").onclick=()=>Ka(!1),r("saveAndTestFuryBtn").onclick=()=>Ka(!0);let Ga=o.querySelector("#editorBackBtn");Ga&&(Ga.onclick=()=>{n?.onBack?.()});let Wa=o.querySelector("#sendToFlowBtn");Wa&&(Wa.onclick=async()=>{if(y){if(!await sa())return}else Y(i);n?.onOpenCampaignFlow?.(K(i))}),r("clearDeployTilesBtn").onclick=()=>{z(),i.deployTiles=[],B(),D("Tiles azuis de respawn limpos.")},r("bgUploadBtn").onclick=()=>r("bgFileInput").click(),r("bgFileInput").onchange=async e=>{let a=e.target.files?.[0];if(!a)return;let{dataUrl:s}=await Fn(a,1600,!1);z(),i.skyBackgroundUrl=s,await fe(),J(),B(),D("Fundo em tela inteira carregado!")},r("bgPresetBtn").onclick=async()=>{z();let e=["./assets/bg/sky-clouds-juno.jpg","./assets/bg/sky-breezy-juno.jpg","./assets/bg/sky-sunset-juno.jpg"],a=e.indexOf(i.skyBackgroundUrl??""),s=e[(a+1)%e.length];i.skyBackgroundUrl=s,await fe(),J(),B(),D(["C\xE9u: Manh\xE3 Solar","C\xE9u: Ventos Nublados","C\xE9u: P\xF4r do Sol"][(a+1)%e.length])},r("bgUrlInp").onchange=async e=>{let a=e.target.value.trim();if(a==="(upload local)")return;z(),i.skyBackgroundUrl=a,await fe();let s=r("bgThumb");a?(s.src=a,s.style.visibility="visible"):(s.removeAttribute("src"),s.style.visibility="hidden"),B()},r("floorUploadBtn").onclick=()=>r("floorFileInput").click(),r("floorFileInput").onchange=async e=>{let a=e.target.files?.[0];if(!a)return;let{dataUrl:s,aspect:l}=await Fn(a,2688,!0);z(),i.paintedBackdrop.imageUrl=s,i.paintedBackdrop.imageAspect=l,i.paintedBackdrop.fitMode="cover",await fe(),J(),B(),D(`Imagem do tabuleiro carregada! Padr\xE3o: ${2688}\xD7${1512} (16:9).`)},r("floorPresetBtn").onclick=async()=>{z();let e=[{url:"./assets/bg/stage1-penhasco-clean.jpg",label:"Fase 1: Penhasco das Harpias"},{url:"./assets/bg/stage2-ponte-clean.jpg",label:"Fase 2: Ponte dos Ventos"},{url:"./assets/bg/stage3-altar-clean.jpg",label:"Fase 3: Altar do C\xE9u Partido"},{url:"./assets/bg/stage4-cidadela-clean.jpg",label:"Fase 4: Cidadela das Nuvens"},{url:"./assets/bg/stage5-santuario-clean.jpg",label:"Fase 5: Santu\xE1rio do Crep\xFAsculo"}],a=e.findIndex(l=>l.url===i.paintedBackdrop.imageUrl),s=e[(a+1)%e.length];i.paintedBackdrop.imageUrl=s.url,i.paintedBackdrop.imageAspect=Ma,i.paintedBackdrop.fitMode="cover",await fe(),J(),B(),D(s.label)},r("floorClearBtn").onclick=()=>{z(),i.paintedBackdrop.imageUrl="",J(),B(),D("Imagem do ch\xE3o removida (modo grade pura).")},r("floorUrlInp").onchange=async e=>{let a=e.target.value.trim();if(a==="(upload local)")return;z(),i.paintedBackdrop.imageUrl=a,await fe();let s=a?_.stageBgs[a]:null;s&&s.naturalWidth>0&&s.naturalHeight>0&&(i.paintedBackdrop.imageAspect=s.naturalWidth/s.naturalHeight);let l=r("floorThumb");a?(l.src=a,l.style.visibility="visible"):(l.removeAttribute("src"),l.style.visibility="hidden"),be(),B()},r("floorFit").onchange=e=>{i.paintedBackdrop.fitMode=e.target.value,be(),B()};let Ct=(e,a,s,l,d)=>{let b=r(e),h=r(a),f=Number(b.min),k=Number(b.max);b.oninput=()=>{let x=Number(b.value);i.paintedBackdrop[s]=x,he(h,x*l,d),be(),B()},h.oninput=()=>{let x=Number(h.value);if(!Number.isFinite(x))return;let E=Math.max(f,Math.min(k,x/l));i.paintedBackdrop[s]=E,b.value=String(E),be(),B()}};Ct("floorScale","floorScaleNum","floorScale",100,1),Ct("floorOffX","floorOffXNum","floorOffsetX",1,3),Ct("floorOffY","floorOffYNum","floorOffsetY",1,3),Ct("floorOpacity","floorOpacityNum","floorOpacity",100,0),r("metaName").oninput=e=>{i.name=e.target.value,B()},r("metaSub").oninput=e=>{i.subtitle=e.target.value,B()},r("metaId").oninput=e=>{i.id=e.target.value.trim()||"custom-stage",B()},r("metaTheme").onchange=e=>{i.theme=e.target.value,B()};let fa=document.getElementById("metaMusicTrack");fa&&(fa.onchange=()=>{let e=fa.value.trim();e?i.musicTrack=e:delete i.musicTrack,B()}),r("metaTurnLimit").onchange=e=>{i.turnLimit=Math.max(5,Number(e.target.value)||15),B()},r("metaMaxDeploy").onchange=e=>{i.maxDeploy=Math.max(1,Math.min(6,Number(e.target.value)||3)),B()},r("axisSpanSel").onchange=e=>{C.axisSpan=Number(e.target.value)||4},r("calStepSel").onchange=e=>{Aa=Number(e.target.value)||.001},r("snapIsoBtn").onclick=()=>{z();let e=i.paintedBackdrop,a=Number.isFinite(e.imageAspect)&&e.imageAspect>0?e.imageAspect:16/9,s=Math.max(.015,Math.abs(e.vxU));e.vxU=s,e.vxV=s*.5*a,e.vyU=-s,e.vyV=s*.5*a,ht(),B(),D("Eixos alinhados em propor\xE7\xE3o isom\xE9trica 2:1 exata!")};let Ya=(e,a)=>{if(!e||typeof e!="object")return!1;let s=["originU","originV","vxU","vxV","vyU","vyV","dzV","imageAspect"];if(!s.slice(0,2).every(b=>typeof e[b]=="number"&&Number.isFinite(e[b])))return!1;z();let d=i.paintedBackdrop;for(let b of s){let h=e[b];if(typeof h=="number"&&Number.isFinite(h)){if(b==="imageAspect"&&h<=0)continue;d[b]=h}}if((e.fitMode==="cover"||e.fitMode==="contain")&&(d.fitMode=e.fitMode),typeof e.floorScale=="number"&&Number.isFinite(e.floorScale)&&(d.floorScale=Math.max(.2,Math.min(2.5,e.floorScale))),typeof e.floorOffsetX=="number"&&Number.isFinite(e.floorOffsetX)&&(d.floorOffsetX=e.floorOffsetX),typeof e.floorOffsetY=="number"&&Number.isFinite(e.floorOffsetY)&&(d.floorOffsetY=e.floorOffsetY),typeof e.floorOpacity=="number"&&Number.isFinite(e.floorOpacity)&&(d.floorOpacity=Math.max(.1,Math.min(1,e.floorOpacity))),e.elevOffsets&&typeof e.elevOffsets=="object"){let b={};for(let[h,f]of Object.entries(e.elevOffsets))typeof f=="number"&&Number.isFinite(f)&&(b[Number(h)]=f);d.elevOffsets=b}if(e.layerOffsets&&typeof e.layerOffsets=="object"){let b=e.layerOffsets;for(let h of X()){let f=b[String(h.elev)];typeof f=="number"&&Number.isFinite(f)&&(h.offsetZ=f)}}return J(),B(),D(a),!0};r("copyCalBtn").onclick=async()=>{let e=i.paintedBackdrop,a={};for(let l of X())typeof l.offsetZ=="number"&&Number.isFinite(l.offsetZ)&&(a[String(l.elev)]=l.offsetZ);let s=JSON.stringify({originU:e.originU,originV:e.originV,vxU:e.vxU,vxV:e.vxV,vyU:e.vyU,vyV:e.vyV,dzV:e.dzV,imageAspect:e.imageAspect,fitMode:e.fitMode??"cover",floorScale:e.floorScale??1,floorOffsetX:e.floorOffsetX??0,floorOffsetY:e.floorOffsetY??0,floorOpacity:e.floorOpacity??1,elevOffsets:e.elevOffsets??{},layerOffsets:a},null,2);ea=s;try{localStorage.setItem(Qt,s)}catch{}try{await navigator.clipboard.writeText(s)}catch{}D("Perspectiva copiada (origem + eixos + escala + andares)!")},r("pasteCalBtn").onclick=async()=>{let e=null;try{let a=await navigator.clipboard.readText();if(a&&a.trim().startsWith("{")){let s=JSON.parse(a);typeof s.originU=="number"&&typeof s.vxU=="number"&&(e=s)}}catch{}if(!e){let a=ea;if(!a)try{a=localStorage.getItem(Qt)}catch{}if(a)try{e=JSON.parse(a)}catch{}}(!e||!Ya(e,"Perspectiva colada!"))&&D("Nenhuma perspectiva v\xE1lida copiada.",!0)},c("[data-persp-preset]").forEach(e=>{e.onclick=()=>{let a=e.dataset.perspPreset,s=M.find(d=>d.id===a)??we.find(d=>d.id===a);if(!s?.paintedBackdrop){D("Preset n\xE3o encontrado.",!0);return}let l={};for(let d of s.layers??[])typeof d.offsetZ=="number"&&Number.isFinite(d.offsetZ)&&(l[String(d.elev)]=d.offsetZ);Ya({...s.paintedBackdrop,layerOffsets:l},`Perspectiva copiada de "${s.name}"!`)}}),r("resetCalBtn").onclick=()=>{z(),Object.assign(i.paintedBackdrop,{originU:.5,originV:.25,vxU:.04,vxV:.028,vyU:-.04,vyV:.028,dzV:-.075}),J(),B()},r("resetAllElevOffBtn").onclick=()=>{z();for(let e of X())e.offsetZ=0;Le(),W(),B()};let ot=e=>{if(!$||!Number.isFinite(e))return;let a=ye($.layerId),s=a?.tiles[`${$.x},${$.y}`];if(!(!a||!s)){if(a.locked){G(a.name);return}Math.abs(e)<4e-4?delete s.offsetZ:s.offsetZ=e,Y(i),ee(),B()}};r("calSelTileOff").oninput=e=>{ot(Number(e.target.value)),_a()},r("calSelTileOffNum").oninput=e=>ot(Number(e.target.value)),r("inspOffRange").oninput=e=>{ot(Number(e.target.value)),_a()},r("inspOffNum").oninput=e=>ot(Number(e.target.value)),r("calSelTileReset").onclick=()=>ot(0),r("inspResetOff").onclick=()=>ot(0),r("clearAllTileOffBtn").onclick=()=>{z();for(let e of X())for(let a of Object.values(e.tiles))delete a.offsetZ;Y(i),ee(),B(),D("Offsets individuais zerados.")},r("inspActivateLayerBtn").onclick=()=>{$&&(U=$.layerId,W(),ee())},r("inspElevUp").onclick=()=>{if(!$)return;let e=ye($.layerId),a=e?.tiles[`${$.x},${$.y}`];if(!(!e||!a)){if(e.locked){G(e.name);return}z(),a.elev=Math.min(Gt,te(e,a)+1),Y(i),W(),ee(),ge(),B()}},r("inspElevDown").onclick=()=>{if(!$)return;let e=ye($.layerId),a=e?.tiles[`${$.x},${$.y}`];if(!(!e||!a)){if(e.locked){G(e.name);return}z(),a.elev=Math.max(0,te(e,a)-1),Y(i),W(),ee(),ge(),B()}},r("inspAbyss").onclick=()=>{if(!$)return;let e=ye($.layerId);if(e){if(e.locked){G(e.name);return}z(),delete e.tiles[`${$.x},${$.y}`],Ut(i,$.x,$.y,e.id),$=null,Y(i),W(),ee(),ge(),B()}},r("inspBlocked").onchange=e=>{if(!$)return;let a=ye($.layerId),s=a?.tiles[`${$.x},${$.y}`];if(!a||!s)return;if(a.locked){G(a.name);return}let l=e.target.checked;z(),s.blocked=l,Y(i),ge(),B()},r("applyGridSizeBtn").onclick=()=>Na(Number(r("gridSizeInput").value)||10),c("[data-grid-preset]").forEach(e=>{e.onclick=()=>Na(Number(e.dataset.gridPreset))}),r("makeIslandBtn").onclick=()=>{let e=Z();if(e.locked){G(e.name);return}z(),e.tiles={};let a=i.gridSize;for(let s=0;s<a;s++)for(let l=0;l<a;l++)l===0||s===0||l===a-1||s===a-1||(e.tiles[`${l},${s}`]={x:l,y:s});Y(i),J(),B(),D(`Ilha base gerada em "${e.name}"!`)},r("clearAllTilesBtn").onclick=()=>{z();for(let e of X())if(!e.locked){e.tiles={};for(let a of Object.keys(i.props))ct(a)?.layerId===e.id&&delete i.props[a]}$=null,Y(i),J(),B(),D("Tiles das layers destravadas limpos.")},r("addFloorBtn").onclick=()=>{let e=X();if(e.length>Gt){D(`Limite m\xE1ximo de ${Gt+1} andares.`,!0);return}z();let a=e.length,s=mn(a,e,`Andar ${a}`);e.push(s),ut(i),U=s.id,W(),Le(),ge(),B(),D(`Nova layer "${s.name}" criada no Andar Z${s.elev}!`)},r("showAllFloorsBtn").onclick=()=>{for(let e of X())e.visible=!0;C.soloFloor=!1,r("togSoloFloor").checked=!1,W()},r("unlockAllFloorsBtn").onclick=()=>{for(let e of X())e.locked=!1;W()},r("togSoloFloor").onchange=e=>{C.soloFloor=e.target.checked,W()},r("togDimInactive").onchange=e=>{C.dimInactive=e.target.checked},r("togGhostGrid").onchange=e=>{C.ghostGrid=e.target.checked},r("activeLayerElevNum").onchange=e=>{let a=X(),s=Z(),l=Math.max(0,Math.min(a.length-1,Math.floor(Number(e.target.value)||0))),d=a.indexOf(s);if(d===l||d<0)return;z();let[b]=a.splice(d,1);a.splice(l,0,b),ut(i),U=b.id,W(),Le(),Pe(),ge(),B(),D(`"${b.name}" movida para o Andar Z${b.elev}!`)},r("activeLayerZNum").oninput=e=>{let a=Number(e.target.value);Number.isFinite(a)&&(Z().offsetZ=a,Y(i),Le(),B())},r("fillActiveFloorBtn").onclick=()=>{let e=Z();if(e.locked){G(e.name);return}z();for(let a=0;a<i.gridSize;a++)for(let s=0;s<i.gridSize;s++)e.tiles[`${s},${a}`]={x:s,y:a};Y(i),J(),B(),D(`Malha preenchida em "${e.name}".`)},r("clearActiveFloorBtn").onclick=()=>{let e=Z();if(e.locked){G(e.name);return}z();let a=Object.keys(e.tiles).length;e.tiles={};for(let s of Object.keys(i.props))ct(s)?.layerId===e.id&&delete i.props[s];$?.layerId===e.id&&($=null),Y(i),J(),B(),D(`${a} tile(s) removidos de "${e.name}".`)},r("stairDir").onchange=e=>{Oa=e.target.value},r("spawnFacing").onchange=e=>{Xt=e.target.value},r("spawnLvl").onchange=e=>{Zt=Math.max(1,Number(e.target.value)||1)},r("spawnJump").onchange=e=>{Ze=Math.max(1,Math.min(6,Number(e.target.value)||1))},r("spawnBoss").onchange=e=>{ft=e.target.checked},r("entPlacementMode").onchange=e=>{Et=e.target.value,W()};let Re="all",ba="",Ja=e=>e.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");function At(){let e=Ja(ba.trim()),a=0;c("#entToolGrid .tool-btn").forEach(s=>{if(s.dataset.spawnKeep==="1"){s.classList.remove("hidden");return}let l=Re==="all"||Re==="hero"&&s.dataset.spawnTeam==="hero"||Re==="enemy"&&s.dataset.spawnTeam==="enemy"||Re==="ground"&&s.dataset.spawnMove==="ground"||Re==="flying"&&s.dataset.spawnMove==="flying"||Re==="boss"&&(s.dataset.spawnBoss==="boss"||s.dataset.spawnBoss==="elite"),d=Ja(`${s.textContent??""} ${s.dataset.spawnKeywords??""}`),b=l&&(!e||d.includes(e));s.classList.toggle("hidden",!b),b&&a++}),r("entFilterEmpty").classList.toggle("hidden",a>0)}let ga=r("entSearchInp");ga.oninput=()=>{ba=ga.value,At()},r("entSearchClear").onclick=()=>{ba="",ga.value="",Re="all",c("[data-ent-filter]").forEach(e=>{e.classList.toggle("active",e.dataset.entFilter==="all")}),At()},c("[data-ent-filter]").forEach(e=>{e.onclick=()=>{Re=e.dataset.entFilter||"all",c("[data-ent-filter]").forEach(a=>{a.classList.toggle("active",a===e)}),At()}}),At(),r("togWire").onchange=e=>{C.wireframe=e.target.checked},r("togColors").onchange=e=>{C.elevColors=e.target.checked},r("togSkirts").onchange=e=>{C.skirts3D=e.target.checked},r("togBg").onchange=e=>{C.showBg=e.target.checked},r("togEnt").onchange=e=>{C.showEntities=e.target.checked},r("togHandles").onchange=e=>{C.showHandles=e.target.checked},r("gridOpacity").oninput=e=>{C.gridOpacity=Number(e.target.value)},r("resetCamBtn").onclick=()=>{V.zoom=1,V.panX=0,V.panY=0,be()};let Ot=!1,Dt=!1,Rt="",ha=0,ya=0,_t=!1,rt=!1,Ue=!1,zt="",Xa=e=>{let a=L.getBoundingClientRect();return{x:e.clientX-a.left,y:e.clientY-a.top}},Za=(e,a,s)=>{if(!C.showHandles)return null;let l=ja();for(let d of["origin","x","y","z"])if(Math.hypot(e-l[d].x,a-l[d].y)<=s)return d;return null},Qa=(e,a,s)=>{let l=i.paintedBackdrop,d=ze(l,V,ue,me),b=(a-d.x)/d.w,h=(s-d.y)/d.h,f=C.axisSpan;e==="origin"?(l.originU=b,l.originV=h):e==="x"?(l.vxU=(b-l.originU)/f,l.vxV=(h-l.originV)/f):e==="y"?(l.vyU=(b-l.originU)/f,l.vyV=(h-l.originV)/f):e==="z"&&(l.dzV=Math.min(-.005,h-l.originV)),ht(),B()},qe=(e,a)=>{let s=oa(e,a);if(oe=s.coord,ae=s.ref,ae){let l=ye(ae.layerId),d=l?.tiles[`${ae.x},${ae.y}`],b=l&&d?te(l,d):Ne(ae.x,ae.y);p(`(${ae.x}, ${ae.y}) \u2022 Z${b} \u2022 ${l?.name??""}`)}else if(oe){let l=Ne(oe.x,oe.y);p(`(${oe.x}, ${oe.y}) \u2022 ${l<0?"Vazio":`Z${l}`}`)}else p("\u2014");return s},Yn=()=>w!=="tile-fill"&&w!=="tile-select"&&!w.startsWith("spawn-")&&w!=="elev-up"&&w!=="elev-down",xt=()=>{Ae=null,rt=!1,Ue=!1,zt=""},Jn=()=>{if(!Ue)return;let e=ie.pop();e&&(i=JSON.parse(e),ke(i),J(),B()),Ue=!1};L.addEventListener("contextmenu",e=>e.preventDefault()),L.addEventListener("pointerdown",e=>{if(e.pointerType==="touch"||e.pointerType==="pen")return;let a=Xa(e);if(ha=a.x,ya=a.y,e.button===1||e.button===2||_t||w==="pan"){Ot=!0;return}let s=Za(a.x,a.y,15);if(s){z(),et=s;return}let l=oa(a.x,a.y);if(!l.coord){w==="tile-select"&&($=null,ee());return}w!=="tile-select"&&z(),Dt=w!=="tile-fill"&&w!=="tile-select",Rt=ce(l.coord.x,l.coord.y,l.ref?.layerId??Z().id),yt(l.coord.x,l.coord.y,a.x,a.y)}),L.addEventListener("pointermove",e=>{if(e.pointerType==="touch"||e.pointerType==="pen")return;let a=Xa(e);if(Ot){V.panX+=a.x-ha,V.panY+=a.y-ya,ha=a.x,ya=a.y;return}if(et){Qa(et,a.x,a.y);return}if(qe(a.x,a.y),Dt&&oe&&!w.startsWith("spawn-")&&w!=="elev-up"&&w!=="elev-down"){let s=ce(oe.x,oe.y,ae?.layerId??Z().id);s!==Rt&&(Rt=s,yt(oe.x,oe.y,a.x,a.y))}});let en=e=>{e.pointerType==="touch"||e.pointerType==="pen"||(Ot=!1,et=null,Dt=!1,Rt="")};window.addEventListener("pointerup",en);let Xn=Ln(L,{press(e){da?.classList.contains("open")&&ca(!1),xt(),qe(e.x,e.y);let a=Za(e.x,e.y,28);if(a){Ae=a,Se(10);return}w==="pan"&&(rt=!0)},tap(e){if(Ae||rt){xt();return}let a=qe(e.x,e.y);if(!a.coord){w==="tile-select"&&($=null,ee());return}w!=="tile-select"&&z(),yt(a.coord.x,a.coord.y,e.x,e.y),Se(6)},longPress(e){if(Ae||rt)return;let a=qe(e.x,e.y),s=tt(e.x,e.y);if(s){$=s,ee();let l=ye(s.layerId),d=l?.tiles[`${s.x},${s.y}`],b=l&&d?te(l,d):Ne(s.x,s.y),h=`(${s.x}, ${s.y}) \u2022 Z${b} \u2022 ${l?.name??""}`;p(h),D(`\u2316 Selecionado: ${h}`),Se(18)}else if(a.coord){let l=Z();l.tiles[`${a.coord.x},${a.coord.y}`]?($={layerId:l.id,x:a.coord.x,y:a.coord.y},ee(),D(`\u2316 Selecionado: (${a.coord.x}, ${a.coord.y}) \u2022 ${l.name}`),Se(18)):($=null,ee())}},dragStart(e){if(Ae){z(),Ue=!0;return}if(rt||w==="tile-fill"||w==="tile-select")return;let a=qe(e.x,e.y);a.coord&&(z(),Ue=!0,zt=ce(a.coord.x,a.coord.y,a.ref?.layerId??Z().id),yt(a.coord.x,a.coord.y,e.x,e.y))},dragMove(e,a,s){if(Ae){Qa(Ae,e.x,e.y);return}if(rt){V.panX+=a,V.panY+=s;return}if(w==="tile-fill"||w==="tile-select"){qe(e.x,e.y);return}let l=qe(e.x,e.y);if(!Yn()||!l.coord)return;let d=ce(l.coord.x,l.coord.y,l.ref?.layerId??Z().id);d!==zt&&(Ue||(z(),Ue=!0),zt=d,yt(l.coord.x,l.coord.y,e.x,e.y))},dragEnd(){xt()},dragCancel(){Jn(),xt()},pinch(e){V.panX+=e.dx,V.panY+=e.dy;let a=Math.max(.45,Math.min(2.8,V.zoom*e.dScale));Pn(V,a,e.cx,e.cy,ue,me),be()},pinchEnd(){xt()}},{pointerTypes:["touch","pen"],local:!0,longPress:!0});L.addEventListener("wheel",e=>{e.preventDefault(),V.zoom=Math.max(.45,Math.min(2.8,V.zoom-e.deltaY*.001)),be()},{passive:!1});let tn=e=>{if(!u||g)return;let a=e.key.toLowerCase();if((e.ctrlKey||e.metaKey)&&a==="s"){e.preventDefault(),sa();return}let s=e.target?.tagName;if(!(s==="INPUT"||s==="SELECT"||s==="TEXTAREA")){if(e.code==="Space"){_t=!0;return}if((e.ctrlKey||e.metaKey)&&a==="z")e.preventDefault(),pa();else if((e.ctrlKey||e.metaKey)&&a==="y")e.preventDefault(),ua();else if(a==="b")Q!=="tiles"&&vt("tiles"),Fe("tile-add");else if(a==="e")Q!=="tiles"&&vt("tiles"),Fe("tile-erase");else if(a==="g")Q!=="tiles"&&vt("tiles"),Fe("tile-fill");else if(a==="s")Fe("tile-select");else if(a==="v")Fe("pan");else if(e.key==="["){let l=[1,2,3,5];$t(l[Math.max(0,l.indexOf(pe)-1)])}else if(e.key==="]"){let l=[1,2,3,5];$t(l[Math.min(l.length-1,l.indexOf(pe)+1)])}}},an=e=>{e.code==="Space"&&(_t=!1)},jt=()=>{u&&!g&&(Oe(),be())},nn=()=>{et=null,Ot=!1,Dt=!1,_t=!1};window.addEventListener("keydown",tn),window.addEventListener("keyup",an),window.addEventListener("resize",jt),window.addEventListener("blur",nn),window.addEventListener("juno:viewport",jt);async function on(e){let a=await ka();M=a.stages,v=a.diskAvailable,Te();let s=M.find(b=>b.id===e),l=Je().find(b=>b.id===e),d=we.findIndex(b=>b.id===e);if(s)i=K(s),P=`project:${s.id}`;else if(d>=0)i=K(we[d]),P=`builtin:${d}`;else if(l)i=K(l),P=`custom:${l.id}`;else return;Ce(P),$=null,ke(i),U=i.layers[i.layers.length-1]?.id??i.layers[0].id,await fe(),J(),y=!1,Oe()}async function Zn(){i=qt(10),ke(i),P="draft",Ce("draft"),$=null,U=i.layers[0].id,await fe(),J(),B(),Oe(),D("Nova fase em branco criada!")}return n?.startBlank?(i=qt(10),ke(i),P="draft",U=i.layers[0].id):n?.initialStageId&&await on(n.initialStageId),Vn(),await fe(),Oe(),J(),vt("images"),y=!!n?.startBlank,T=requestAnimationFrame(ia),{loadStageById:on,createBlankStageNow:Zn,setVisible(e){u=e,e&&!g?(Oe(),cancelAnimationFrame(T),T=requestAnimationFrame(ia)):cancelAnimationFrame(T)},resizeCanvas(){Oe(),be()},dispose(){g=!0,cancelAnimationFrame(T),Xn(),document.removeEventListener("fullscreenchange",Va),window.removeEventListener("pointerup",en),window.removeEventListener("keydown",tn),window.removeEventListener("keyup",an),window.removeEventListener("resize",jt),window.removeEventListener("blur",nn),window.removeEventListener("juno:viewport",jt)}}}typeof document<"u"&&!document.getElementById("gameCanvas")&&window.addEventListener("DOMContentLoaded",()=>{Pa(),document.body.id=document.body.id||"junoStandaloneEditorRoot",Eo({root:document.body,hostId:document.body.id})});})();
