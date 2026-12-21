"use strict";(()=>{var Sa="cronicas-de-juno-editor-draft-v1",vt="cronicas-de-juno-custom-stages-v1",ka="cronicas-de-juno-editor-selected-v1";function Ye(n){return Array.isArray(n.layers)&&n.layers.length>0}function pe(n,o,r){return r?`${r}:${n},${o}`:`${n},${o}`}function Ke(n){let o=n.lastIndexOf(":"),a=(o>=0?n.slice(o+1):n).split(",");if(a.length!==2)return null;let d=Number(a[0]),g=Number(a[1]);return!Number.isFinite(d)||!Number.isFinite(g)?null:o>=0?{layerId:n.slice(0,o),x:d,y:g}:{x:d,y:g}}function Q(n,o){return o.elev??n.elev}function Be(n,o){return(n.offsetZ??0)+(o.offsetZ??0)}function Ze(n,o,r,a){let d=Math.abs(r??-.075)||.075;return n-o/d+a*1e-4}function De(n,o,r,a){let d=n.gridSize;if(o<0||r<0||o>=d||r>=d)return[];let g=`${o},${r}`,u=!!n.blockedTiles?.some(L=>L.x===o&&L.y===r);if(Ye(n)){let L=[],A=n.paintedBackdrop?.dzV;if(n.layers.forEach((N,v)=>{let M=N.tiles?.[g];if(!M)return;let i=Math.max(0,Math.round(Q(N,M))),K=Be(N,M);L.push({x:o,y:r,layerId:N.id,layerName:N.name,layerIdx:v,elev:i,offsetZ:K,score:Ze(i,K,A,v),blocked:M.blocked===!0,terrain:M.terrain,bridge:M.bridge,stair:M.stair})}),L.length>1&&L.sort((N,v)=>N.score-v.score),L.length>0&&u){let N=L[L.length-1],M=n.layers[N.layerIdx]?.tiles?.[g];M&&M.blocked===void 0&&(N.blocked=!0)}return L}let y=(a??n.elevMap)[r]?.[o]??-1;if(y<0)return[];let S=n.paintedBackdrop,f=S?(S.elevOffsets?.[y]??0)+(S.tileHeightOffsets?.[g]??0):0;return[{x:o,y:r,layerId:"",layerName:n.floorNames?.[y]?.trim()||`Andar ${y}`,layerIdx:0,elev:y,offsetZ:f,score:Ze(y,f,S?.dzV,0),blocked:u}]}function on(n,o){let r=n.gridSize,a=[];if(Ye(n)){let d=new Set((n.blockedTiles??[]).map(b=>`${b.x},${b.y}`)),g=n.paintedBackdrop?.dzV,u=new Map;if(n.layers.forEach((b,y)=>{if(b.tiles)for(let S of Object.values(b.tiles)){let{x:f,y:L}=S;if(f<0||L<0||f>=r||L>=r)continue;let A=Math.max(0,Math.round(Q(b,S))),N=Be(b,S),v={x:f,y:L,layerId:b.id,layerName:b.name,layerIdx:y,elev:A,offsetZ:N,score:Ze(A,N,g,y),blocked:S.blocked===!0,terrain:S.terrain,bridge:S.bridge,stair:S.stair};a.push(v);let M=`${f},${L}`,i=u.get(M);(!i||v.score>=i.score)&&u.set(M,v)}}),d.size>0)for(let b of d){let y=u.get(b);if(!y)continue;let S=n.layers[y.layerIdx]?.tiles?.[b];S&&S.blocked===void 0&&(y.blocked=!0)}return a}for(let d=0;d<r;d++)for(let g=0;g<r;g++){let u=De(n,g,d,o);u.length>0&&a.push(u[0])}return a}function ne(n,o,r,a,d){let g=De(n,o,r,d);if(g.length===0)return null;if(a){let u=g.find(b=>b.layerId===a);if(u)return u}return g[g.length-1]}function Ut(n,o,r,a,d){if(Ye(o)){let b=d||ne(o,r,a)?.layerId;if(b){let L=pe(r,a,b),A=n[L];if(A)return{key:L,prop:A}}let y=`${r},${a}`,S=n[y];if(!S)return null;if(!b)return{key:y,prop:S};let f=ne(o,r,a);return f&&f.layerId===b?{key:y,prop:S}:null}let g=`${r},${a}`,u=n[g];return u?{key:g,prop:u}:null}function Ta(n,o,r,a,d){let g=`${o},${r}`;if(Ye(n)){if(n.props[g]){let u=ne(n,o,r);if(u){if(u.layerId!==a){let b=pe(o,r,u.layerId);n.props[b]||(n.props[b]=n.props[g])}delete n.props[g]}}n.props[pe(o,r,a)]=d}else n.props[g]=d}function xt(n,o,r,a){let d=`${o},${r}`;if(Ye(n)){let g=pe(o,r,a);if(n.props[g])return delete n.props[g],!0;if(n.props[d]){let u=ne(n,o,r);if(u&&u.layerId===a)return delete n.props[d],!0}return!1}return n.props[d]?(delete n.props[d],!0):!1}function Ia(n){let o=Je(n),r=new Set,a=new Map;for(let u=0;u<o.length;u++){let b=o[u],y=b.id&&b.id.trim()?b.id.trim():`layer-${u}`,S=y,f=1;for(;r.has(S);)S=`${y}-${f++}`;S!==b.id&&(a.set(b.id,S),b.id=S),r.add(S)}if(a.size>0)for(let u of n.spawns)u.layerId&&a.has(u.layerId)&&(u.layerId=a.get(u.layerId));let d={};for(let[u,b]of Object.entries(n.props??{})){let y=Ke(u);if(!y){d[u]=b;continue}if(y.layerId){let S=a.get(y.layerId)??y.layerId;d[pe(y.x,y.y,S)]=b}else{let S=ne(n,y.x,y.y);if(S?.layerId){let f=pe(y.x,y.y,S.layerId);d[f]||(d[f]=b)}else d[u]=b}}n.props=d;for(let u of n.blockedTiles??[]){let b=ne(n,u.x,u.y);if(!b?.layerId)continue;let y=o[b.layerIdx]?.tiles?.[`${u.x},${u.y}`];y&&y.blocked===void 0&&(y.blocked=!0)}let g=(u,b)=>{for(let y of u??[]){let S=ne(n,y.x,y.y);if(!S?.layerId)continue;let f=o[S.layerIdx]?.tiles?.[`${y.x},${y.y}`];f&&f.terrain===void 0&&(f.terrain=b)}};g(n.waterTiles,"water"),g(n.stoneTiles,"stone"),g(n.grassTiles,"grass"),g(n.sandTiles,"sand");for(let u of n.bridges??[]){let b=ne(n,u.x,u.y);if(!b?.layerId)continue;let y=o[b.layerIdx]?.tiles?.[`${u.x},${u.y}`];y&&y.bridge===void 0&&(y.bridge={axis:u.axis,style:u.style})}for(let u of n.stairs??[]){let b=ne(n,u.x,u.y);if(!b?.layerId)continue;let y=o[b.layerIdx]?.tiles?.[`${u.x},${u.y}`];y&&y.stair===void 0&&(y.stair=u.dir)}}function Je(n){if(Array.isArray(n.layers)&&n.layers.length>0){for(let d of n.layers)(!d.tiles||typeof d.tiles!="object")&&(d.tiles={}),d.visible===void 0&&(d.visible=!0),d.locked===void 0&&(d.locked=!1);return n.layers}let o=n.gridSize,r=new Map;r.set(0,{});for(let d=0;d<o;d++)for(let g=0;g<o;g++){let u=n.elevMap[d]?.[g]??-1;if(u<0)continue;r.has(u)||r.set(u,{});let b=`${g},${d}`,y=n.paintedBackdrop?.tileHeightOffsets?.[b];r.get(u)[b]={x:g,y:d,...y?{offsetZ:y}:{}}}let a=Array.from(r.entries()).sort(([d],[g])=>d-g).map(([d,g])=>{let u=n.paintedBackdrop?.elevOffsets?.[d];return{id:`layer-${d}`,name:n.floorNames?.[d]?.trim()||`Layer ${d}`,elev:d,...u?{offsetZ:u}:{},visible:!0,locked:!1,tiles:g}});return n.layers=a,a}function rt(n){Je(n).forEach((r,a)=>{let d=r.elev,g=a-d;if(r.elev=a,g!==0){for(let u of Object.values(r.tiles))if(u.elev!==void 0){let b=Math.max(0,u.elev+g);b===a?delete u.elev:u.elev=b}}}),V(n)}function V(n){let o=Je(n),r=n.gridSize,a=[],d={},g=[],u=[],b=[];for(let L=0;L<r;L++)a.push(Array(r).fill(-1)),g.push(Array(r).fill(-1)),u.push(Array(r).fill(-1/0)),b.push(Array(r).fill(void 0));let y=n.paintedBackdrop?.dzV;o.forEach((L,A)=>{for(let N of Object.values(L.tiles)){let{x:v,y:M}=N;if(v<0||M<0||v>=r||M>=r)continue;let i=Math.max(0,Math.round(Q(L,N))),K=Be(L,N),$e=Ze(i,K,y,A);if($e>=u[M][v]){u[M][v]=$e,g[M][v]=i,a[M][v]=i,b[M][v]=N.blocked;let be=`${v},${M}`;Math.abs(K)>=1e-4?d[be]=K:delete d[be]}}}),n.elevMap=a,n.paintedBackdrop&&(n.paintedBackdrop.elevOffsets={},n.paintedBackdrop.tileHeightOffsets=d);let S=new Set((n.blockedTiles??[]).map(L=>`${L.x},${L.y}`)),f=[];for(let L=0;L<r;L++)for(let A=0;A<r;A++){if(a[L][A]<0)continue;let N=`${A},${L}`,v=b[L][A];(v===!0||v===void 0&&S.has(N))&&f.push({x:A,y:L})}n.blockedTiles=f}function Ea(n,o,r){let a=n,d=`layer-${a}`;for(;o.some(g=>g.id===d);)a++,d=`layer-${a}-${Date.now().toString(36).slice(-3)}`;return{id:d,name:r??`Layer ${n}`,elev:n,offsetZ:0,visible:!0,locked:!1,tiles:{}}}function U(n){return JSON.parse(JSON.stringify(n))}function wt(n=10){let o=Math.max(4,Math.min(24,Math.floor(n))),r=[];for(let a=0;a<o;a++){let d=[];for(let g=0;g<o;g++){let u=g===0||a===0||g===o-1||a===o-1;d.push(u?-1:0)}r.push(d)}return{id:`custom-stage-${Date.now().toString(36)}`,number:99,name:"Nova Fase",subtitle:"Cen\xE1rio Customizado",theme:"morning",turnLimit:15,gridSize:o,skyBackgroundUrl:"./assets/bg/sky-clouds-juno.jpg",paintedBackdrop:{imageUrl:"",imageAspect:16/9,originU:.5,originV:.25,vxU:.042,vxV:.028,vyU:-.042,vyV:.028,dzV:-.075,fitMode:"contain",floorScale:.92,floorOffsetX:0,floorOffsetY:0,floorOpacity:1,elevOffsets:{},tileHeightOffsets:{}},blockedTiles:[],elevMap:r,waterTiles:[],stoneTiles:[],grassTiles:[],sandTiles:[],stairs:[],bridges:[],walls:[],vines:[],waterfallEdges:[],props:{},spawns:[{id:"h1",name:"Cavaleiro Sagrado",lvl:1,team:"hero",role:"Guardi\xE3o \u2022 Luz",emblem:"\u{1F6E1}",emblemBg:"#0369a1",sprite:"knight",x:Math.min(o-2,2),y:Math.min(o-2,4),facing:"E",maxHp:145,maxPa:3,maxPm:4,spd:13,jump:1,flying:!1,skills:["estocada","impacto","investida_solar","bastiao"],passiveId:"baluarte_juno",ultimateId:"egide_aurora"},{id:"h2",name:"Arqueiro Real",lvl:1,team:"hero",role:"Atirador \u2022 Vento",emblem:"\u{1F3F9}",emblemBg:"#15803d",sprite:"archer",x:Math.min(o-2,2),y:Math.min(o-2,2),facing:"E",maxHp:105,maxPa:3,maxPm:4,spd:16,jump:2,flying:!1,skills:["flecha_alta","tiro_repulsor","chuva_flechas","salto_acrobatico"],passiveId:"olho_altitude",ultimateId:"tempestade_plumas"},{id:"h3",name:"Sacerdotisa",lvl:1,team:"hero",role:"Celeste \u2022 Luz",emblem:"\u271A",emblemBg:"#a16207",sprite:"priestess",x:Math.min(o-2,3),y:Math.min(o-2,3),facing:"E",maxHp:100,maxPa:3,maxPm:4,spd:14,jump:1,flying:!1,skills:["onda_solar","luz_curativa","julgamento_juno","bencao_celeste"],passiveId:"aura_celestial",ultimateId:"halito_sol"},{id:"e1",name:"Harpia Vento",lvl:1,team:"enemy",role:"Voador \u2022 Vento",emblem:"\u{1FAB6}",emblemBg:"#7e22ce",sprite:"harpy-wind",x:Math.max(1,o-3),y:Math.max(1,3),facing:"W",maxHp:82,maxPa:2,maxPm:3,spd:12,jump:2,flying:!0,skills:["garras","rajada_vento"]}]}}function La(n){let o=[],r=[],a=n.gridSize,d=new Set((n.waterTiles??[]).map(v=>`${v.x},${v.y}`)),g=new Set((n.bridges??[]).map(v=>`${v.x},${v.y}`)),u=Ye(n),b=0,y=0,S=on(n);for(let v of S)v.blocked||(b++,(De(n,v.x+1,v.y).length===0||De(n,v.x-1,v.y).length===0||De(n,v.x,v.y+1).length===0||De(n,v.x,v.y-1).length===0)&&y++);let f=new Set,L=n.spawns.filter(v=>v.team==="hero"),A=n.spawns.filter(v=>v.team==="enemy");L.length===0&&o.push("Adicione pelo menos 1 her\xF3i."),A.length===0&&o.push("Adicione pelo menos 1 inimigo."),b===0&&o.push("Nenhum tile caminh\xE1vel (elev >= 0) definido.");for(let v of n.spawns){let M=`${v.x},${v.y}`,i=ne(n,v.x,v.y,v.layerId);v.layerId&&u&&i&&i.layerId!==v.layerId&&r.push(`${v.name} referencia layer "${v.layerId}" ausente em (${v.x},${v.y}); usando "${i.layerName}".`);let K=pe(v.x,v.y,u?i?.layerId:void 0);f.has(K)&&o.push(`Spawn duplicado em (${v.x},${v.y}) [${v.name}].`),f.add(K),i?i.blocked?o.push(`${v.name} est\xE1 em tile bloqueado (${v.x},${v.y}).`):(i.terrain==="water"||!i.terrain&&d.has(M))&&!i.bridge&&!g.has(M)&&!v.flying&&r.push(`${v.name} inicia dentro da \xE1gua (${v.x},${v.y}).`):o.push(`${v.name} est\xE1 em abismo (${v.x},${v.y}).`);let be=Ut(n.props,n,v.x,v.y,i?.layerId)?.prop;be&&["pillar","pillar-broken","crate","barrel","barrel-explosive","boulder"].includes(be)&&o.push(`${v.name} est\xE1 sobre o prop "${be}" (${v.x},${v.y}).`)}if(L.length>0&&A.length>0){let v=L[0],M=ne(n,v.x,v.y,v.layerId);if(M){let i=pe(M.x,M.y,M.layerId),K=new Set([i]),$e=[M],be=[[1,0],[-1,0],[0,1],[0,-1]];for(;$e.length>0;){let ye=$e.shift();for(let[D,k]of be){let F=ye.x+D,he=ye.y+k;if(!(F<0||he<0||F>=a||he>=a))for(let ke of De(n,F,he)){if(ke.blocked||Math.abs(ke.elev-ye.elev)>1)continue;let Qe=pe(ke.x,ke.y,ke.layerId);K.has(Qe)||(K.add(Qe),$e.push(ke))}}}A.filter(ye=>{let D=ne(n,ye.x,ye.y,ye.layerId);return D?K.has(pe(D.x,D.y,D.layerId)):!1}).length===0&&r.push("Nenhum inimigo \xE9 alcan\xE7\xE1vel a p\xE9 (\u0394\u22641) pelo 1\xBA her\xF3i (verifique escadas/desn\xEDveis).")}}let N=Object.values(n.props).filter(v=>v==="barrel-explosive").length;return{walkableTiles:b,ringoutEdgeTiles:y,heroCount:L.length,enemyCount:A.length,barrelCount:N,errors:o,warnings:r}}function Fe(n){try{let o=JSON.parse(n);return!o||typeof o!="object"?{error:"JSON inv\xE1lido."}:typeof o.gridSize!="number"||o.gridSize<4||o.gridSize>24?{error:'Campo "gridSize" ausente ou fora do intervalo (4\u201324).'}:!Array.isArray(o.elevMap)||o.elevMap.length!==o.gridSize?{error:'Campo "elevMap" precisa ser uma matriz gridSize \xD7 gridSize.'}:Array.isArray(o.spawns)?{stage:{id:typeof o.id=="string"&&o.id.trim()?o.id.trim():`import-${Date.now().toString(36)}`,number:typeof o.number=="number"?o.number:99,name:typeof o.name=="string"&&o.name.trim()?o.name.trim():"Fase Importada",subtitle:typeof o.subtitle=="string"?o.subtitle:"Importada via JSON",theme:o.theme==="breezy"||o.theme==="sunset"?o.theme:"morning",turnLimit:typeof o.turnLimit=="number"?Math.max(5,Math.floor(o.turnLimit)):15,gridSize:Math.floor(o.gridSize),skyBackgroundUrl:typeof o.skyBackgroundUrl=="string"?o.skyBackgroundUrl:"./assets/bg/sky-clouds-juno.jpg",paintedBackdrop:o.paintedBackdrop?{...o.paintedBackdrop}:void 0,blockedTiles:Array.isArray(o.blockedTiles)?o.blockedTiles:[],floorNames:o.floorNames&&typeof o.floorNames=="object"?{...o.floorNames}:{},layers:Array.isArray(o.layers)?o.layers.map(a=>{let d={};if(a.tiles&&typeof a.tiles=="object")for(let[g,u]of Object.entries(a.tiles))u&&typeof u=="object"&&(d[g]={...u});return{...a,tiles:d}}):void 0,elevMap:o.elevMap.map(a=>Array.isArray(a)?a.map(d=>typeof d=="number"?Math.floor(d):-1):[]),waterTiles:Array.isArray(o.waterTiles)?o.waterTiles:[],stoneTiles:Array.isArray(o.stoneTiles)?o.stoneTiles:[],grassTiles:Array.isArray(o.grassTiles)?o.grassTiles:[],sandTiles:Array.isArray(o.sandTiles)?o.sandTiles:[],stairs:Array.isArray(o.stairs)?o.stairs:[],bridges:Array.isArray(o.bridges)?o.bridges:[],walls:Array.isArray(o.walls)?o.walls:[],vines:Array.isArray(o.vines)?o.vines:[],waterfallEdges:Array.isArray(o.waterfallEdges)?o.waterfallEdges:[],props:o.props&&typeof o.props=="object"?{...o.props}:{},spawns:o.spawns.map(a=>({...a})),maxDeploy:typeof o.maxDeploy=="number"?Math.max(1,Math.floor(o.maxDeploy)):void 0,deployTiles:Array.isArray(o.deployTiles)?o.deployTiles.map(a=>({...a})):void 0}}:{error:'Campo "spawns" precisa ser uma lista de unidades.'}}catch(o){return{error:o instanceof Error?o.message:"Erro ao interpretar JSON."}}}function Ma(n){let o=U(n);return o.paintedBackdrop?.imageUrl?.startsWith("data:")&&(o.paintedBackdrop.imageUrl="./assets/bg/SEU_CHAO.png"),o.skyBackgroundUrl?.startsWith("data:")&&(o.skyBackgroundUrl="./assets/bg/SEU_FUNDO.jpg"),`// Cole dentro do array STAGES em src/data/stages.ts
${JSON.stringify(o,null,2)},`}function $a(n){let o=new Blob([JSON.stringify(n,null,2)],{type:"application/json"}),r=URL.createObjectURL(o),a=document.createElement("a");a.href=r,a.download=`${n.id||"fase-juno"}.json`,document.body.appendChild(a),a.click(),a.remove(),window.setTimeout(()=>URL.revokeObjectURL(r),1e3)}function Vt(n){try{return typeof localStorage>"u"?{ok:!1,error:"localStorage indispon\xEDvel."}:(localStorage.setItem(Sa,JSON.stringify(n)),{ok:!0})}catch{return{ok:!1,error:"Imagem muito grande para o localStorage (~5 MB). Exporte o JSON ou use uma imagem menor."}}}function St(){try{if(typeof localStorage>"u")return null;let n=localStorage.getItem(Sa);return n?Fe(n).stage??null:null}catch{return null}}function Ue(){try{if(typeof localStorage>"u")return[];let n=localStorage.getItem(vt);if(!n)return[];let o=JSON.parse(n);return Array.isArray(o)?o.map(r=>Fe(JSON.stringify(r)).stage).filter(r=>!!r):[]}catch{return[]}}function st(n){try{if(typeof localStorage>"u")return{ok:!1,error:"localStorage indispon\xEDvel."};let o=Ue().filter(r=>r.id!==n.id);return o.push(n),localStorage.setItem(vt,JSON.stringify(o)),{ok:!0}}catch{return{ok:!1,error:"Limite do localStorage atingido (~5 MB). Exporte o JSON ou reduza a imagem."}}}function He(n){try{typeof localStorage<"u"&&localStorage.setItem(ka,n)}catch{}}function Ba(){try{return typeof localStorage>"u"?null:localStorage.getItem(ka)}catch{return null}}function _t(){return typeof window<"u"&&(window.location.protocol==="http:"||window.location.protocol==="https:")}async function Wt(){if(!_t())return{stages:[],diskAvailable:!1};try{let n=await fetch("/api/stages",{cache:"no-store"});if(n.ok){let o=await n.json();if(Array.isArray(o?.stages))return{stages:o.stages.map(a=>Fe(JSON.stringify(a)).stage).filter(a=>!!a),diskAvailable:!0}}}catch{}try{let n=await fetch("./assets/stages/index.json",{cache:"no-store"});if(!n.ok)return{stages:[],diskAvailable:!1};let o=await n.json(),r=Array.isArray(o?.files)?o.files:[],a=[];for(let d of r)if(!(!d.fileName||typeof d.fileName!="string")&&!(d.fileName.includes("/")||d.fileName.includes("\\")||d.fileName.includes("..")))try{let g=await fetch(`./assets/stages/${encodeURIComponent(d.fileName)}`,{cache:"no-store"});if(!g.ok)continue;let u=Fe(await g.text()).stage;u&&a.push(u)}catch{}return{stages:a,diskAvailable:!1}}catch{return{stages:[],diskAvailable:!1}}}async function Ha(n){if(_t())try{let r=await fetch("/api/stages/save",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({stage:n})});if(r.ok){let a=await r.json();if(a?.ok)return st(n),{ok:!0,savedTo:"disk",fileName:a.fileName}}}catch{}let o=st(n);return o.ok?{ok:!0,savedTo:"local"}:{ok:!1,savedTo:"local",error:o.error}}async function Ca(n){if(_t())try{if((await fetch(`/api/stages/${encodeURIComponent(n)}`,{method:"DELETE"})).ok)return{ok:!0,deletedFrom:"disk"}}catch{}return{ok:!0,deletedFrom:"local"}}function qt(n,o,r){return[{id:"h1",name:"Cavaleiro Sagrado",lvl:1,team:"hero",role:"Guardi\xE3o \u2022 Luz",emblem:"\u{1F6E1}",emblemBg:"#0369a1",sprite:"knight",x:n[0],y:n[1],facing:"E",maxHp:145,maxPa:3,maxPm:4,spd:13,jump:1,flying:!1,skills:["estocada","impacto","investida_solar","bastiao"],passiveId:"baluarte_juno",ultimateId:"egide_aurora"},{id:"h2",name:"Arqueiro Real",lvl:1,team:"hero",role:"Atirador \u2022 Vento",emblem:"\u{1F3F9}",emblemBg:"#15803d",sprite:"archer",x:o[0],y:o[1],facing:"E",maxHp:105,maxPa:3,maxPm:4,spd:16,jump:2,flying:!1,skills:["flecha_alta","tiro_repulsor","chuva_flechas","salto_acrobatico"],passiveId:"olho_altitude",ultimateId:"tempestade_plumas"},{id:"h3",name:"Sacerdotisa",lvl:1,team:"hero",role:"Celeste \u2022 Luz",emblem:"\u271A",emblemBg:"#a16207",sprite:"priestess",x:r[0],y:r[1],facing:"E",maxHp:100,maxPa:3,maxPm:4,spd:14,jump:1,flying:!1,skills:["onda_solar","luz_curativa","julgamento_juno","bencao_celeste"],passiveId:"aura_celestial",ultimateId:"halito_sol"}]}var xe=[{id:"cliff-of-harpies",number:1,name:"Penhasco das Harpias",subtitle:"Cen\xE1rio Ilustrado \u2022 Eleva\xE7\xE3o 3D",theme:"morning",turnLimit:15,gridSize:10,skyBackgroundUrl:"./assets/bg/sky-clouds-juno.jpg",paintedBackdrop:{imageUrl:"./assets/bg/stage1-penhasco-clean.jpg",imageAspect:16/9,originU:.4768,originV:.3178,vxU:.0412,vxV:.0282,vyU:-.0434,vyV:.0318,dzV:-.095,fitMode:"cover",floorScale:1,floorOffsetX:0,floorOffsetY:0,floorOpacity:1,elevOffsets:{},tileHeightOffsets:{},waterfallSpot:{u:.49,v:.91,widthU:.075}},blockedTiles:[],elevMap:[[-1,-1,-1,-1,-1,-1,0,0,-1,-1],[-1,2,2,-1,0,0,0,0,0,-1],[2,2,2,-1,0,0,0,0,0,-1],[2,2,2,-1,0,0,0,0,0,-1],[2,2,2,1,0,0,0,0,-1,-1],[2,2,1,1,0,0,0,0,-1,-1],[-1,-1,1,1,0,0,0,0,-1,-1],[-1,-1,-1,0,0,0,0,-1,-1,-1],[-1,-1,-1,-1,0,0,-1,-1,-1,-1],[-1,-1,-1,-1,-1,0,-1,-1,-1,-1]],waterTiles:[],bridges:[],stairs:[],walls:[],vines:[],waterfallEdges:[],props:{"3,7":"crate","4,7":"barrel","5,7":"crate","7,4":"barrel-explosive"},maxDeploy:3,deployTiles:[{x:2,y:5},{x:2,y:2},{x:4,y:2},{x:1,y:3},{x:1,y:4},{x:3,y:5}],spawns:[...qt([2,5],[2,2],[4,2]),{id:"e1",name:"Harpia Vento",lvl:1,team:"enemy",role:"Voador \u2022 Vento",emblem:"\u{1FAB6}",emblemBg:"#7e22ce",sprite:"harpy-wind",x:6,y:4,facing:"W",maxHp:82,maxPa:2,maxPm:3,spd:12,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e2",name:"Harpia Garra",lvl:2,team:"enemy",role:"Voador \u2022 Fera",emblem:"\u{1FAB6}",emblemBg:"#9a3412",sprite:"harpy-claw",x:7,y:2,facing:"W",maxHp:88,maxPa:2,maxPm:3,spd:15,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e3",name:"Harpia Rainha",lvl:3,team:"enemy",role:"Mini-Boss \u2022 Voador",emblem:"\u{1F451}",emblemBg:"#991b1b",sprite:"harpy-queen",x:8,y:1,facing:"W",maxHp:138,maxPa:2,maxPm:3,spd:10,jump:2,flying:!0,isBoss:!0,skills:["rajada_real","garras"]}]},{id:"broken-wind-bridge",number:2,name:"Ponte dos Ventos",subtitle:"Pontes G\xEAmeas \u2022 C\xE9u Nublado",theme:"breezy",turnLimit:20,gridSize:12,skyBackgroundUrl:"./assets/bg/sky-breezy-juno.jpg",paintedBackdrop:{imageUrl:"./assets/bg/stage2-ponte-clean.jpg",imageAspect:16/9,originU:.528,originV:.042,vxU:.056,vxV:.043,vyU:-.053,vyV:.046,dzV:-.046,fitMode:"cover",floorScale:1,floorOffsetX:0,floorOffsetY:0,floorOpacity:1,elevOffsets:{},tileHeightOffsets:{"5,5":-.012,"5,6":-.018,"5,7":-.01,"2,2":-.022},waterfallSpot:{u:.915,v:.62,widthU:.085}},blockedTiles:[],elevMap:[[-1,-1,2,2,2,-1,-1,-1,-1,-1,-1,-1],[-1,-1,2,2,2,-1,-1,-1,-1,-1,-1,-1],[-1,-1,1,1,1,1,-1,-1,-1,-1,-1,-1],[-1,-1,1,1,1,1,1,-1,-1,-1,-1,-1],[-1,-1,1,1,1,1,1,-1,-1,-1,-1,-1],[-1,-1,0,-1,-1,0,-1,-1,-1,-1,-1,-1],[-1,-1,0,-1,-1,0,-1,-1,-1,-1,-1,-1],[-1,-1,0,-1,-1,0,-1,-1,-1,-1,-1,-1],[-1,-1,0,0,-1,0,-1,-1,-1,-1,-1,-1],[-1,0,0,0,0,0,0,-1,-1,-1,-1,-1],[-1,0,0,0,0,0,0,-1,-1,-1,-1,-1],[-1,-1,0,0,0,0,0,-1,-1,-1,-1,-1]],waterTiles:[],bridges:[{x:2,y:5,axis:"y",style:"wood"},{x:2,y:6,axis:"y",style:"wood"},{x:2,y:7,axis:"y",style:"wood"},{x:5,y:5,axis:"y",style:"stone"},{x:5,y:6,axis:"y",style:"stone"},{x:5,y:7,axis:"y",style:"stone"}],stairs:[],walls:[],vines:[],waterfallEdges:[],props:{"2,4":"barrel-explosive","3,4":"barrel-explosive","5,4":"barrel-explosive","6,4":"barrel","3,9":"crate","4,9":"shrine"},maxDeploy:3,deployTiles:[{x:5,y:9},{x:2,y:10},{x:4,y:10},{x:3,y:10},{x:6,y:10},{x:2,y:9}],spawns:[...qt([5,9],[2,10],[4,10]),{id:"e1",name:"Harpia Vento",lvl:3,team:"enemy",role:"Voador \u2022 Vento",emblem:"\u{1FAB6}",emblemBg:"#7e22ce",sprite:"harpy-wind",x:2,y:3,facing:"S",maxHp:88,maxPa:2,maxPm:4,spd:15,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e2",name:"Harpia Garra",lvl:3,team:"enemy",role:"Voador \u2022 Fera",emblem:"\u{1FAB6}",emblemBg:"#9a3412",sprite:"harpy-claw",x:5,y:3,facing:"S",maxHp:94,maxPa:2,maxPm:4,spd:14,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e3",name:"Harpia Garra",lvl:3,team:"enemy",role:"Voador \u2022 Fera",emblem:"\u{1FAB6}",emblemBg:"#9a3412",sprite:"harpy-claw",x:4,y:3,facing:"S",maxHp:94,maxPa:2,maxPm:4,spd:12,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e4",name:"Harpia Vento",lvl:3,team:"enemy",role:"Voador \u2022 Vento",emblem:"\u{1FAB6}",emblemBg:"#7e22ce",sprite:"harpy-wind",x:6,y:3,facing:"S",maxHp:88,maxPa:2,maxPm:4,spd:11,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e5",name:"Harpia Tempestade",lvl:4,team:"enemy",role:"Elite \u2022 Raio",emblem:"\u26A1",emblemBg:"#1d4ed8",sprite:"harpy-storm",x:3,y:2,facing:"S",maxHp:116,maxPa:2,maxPm:3,spd:17,jump:2,flying:!0,skills:["raio_borrasca","garras"]},{id:"e6",name:"Soberana Tempestade",lvl:5,team:"enemy",role:"Mini-Boss \u2022 Raio",emblem:"\u{1F451}",emblemBg:"#1e3a8a",sprite:"harpy-storm",x:2,y:2,facing:"S",maxHp:146,maxPa:2,maxPm:3,spd:9,jump:2,flying:!0,isBoss:!0,skills:["raio_borrasca","rajada_real"]}]},{id:"shattered-sky-altar",number:3,name:"Altar do C\xE9u Partido",subtitle:"Zigurate Celestial \u2022 P\xF4r do Sol",theme:"sunset",turnLimit:22,gridSize:12,skyBackgroundUrl:"./assets/bg/sky-sunset-juno.jpg",paintedBackdrop:{imageUrl:"./assets/bg/stage3-altar-clean.jpg",imageAspect:16/9,originU:.595,originV:.315,vxU:.048,vxV:.0305,vyU:-.0415,vyV:.0335,dzV:-.072,fitMode:"cover",floorScale:1,floorOffsetX:0,floorOffsetY:0,floorOpacity:1,elevOffsets:{},tileHeightOffsets:{"2,4":-.036,"3,4":-.036,"4,4":-.036,"2,8":-.036,"3,8":-.036,"4,8":-.036},waterfallSpot:{u:.855,v:.72,widthU:.068}},blockedTiles:[{x:3,y:1}],elevMap:[[-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1],[-1,2,2,2,2,2,-1,-1,-1,-1,-1,-1],[-1,2,2,2,2,2,-1,-1,-1,-1,-1,-1],[-1,2,2,2,2,2,-1,-1,-1,-1,-1,-1],[-1,-1,1,1,1,-1,-1,-1,-1,-1,-1,-1],[-1,1,1,1,1,1,-1,-1,-1,-1,-1,-1],[-1,1,1,1,1,1,-1,-1,-1,-1,-1,-1],[-1,1,1,1,1,1,-1,-1,-1,-1,-1,-1],[-1,-1,0,0,0,-1,-1,-1,-1,-1,-1,-1],[-1,0,0,0,0,0,-1,-1,-1,-1,-1,-1],[-1,0,0,0,0,0,-1,-1,-1,-1,-1,-1],[-1,0,0,0,0,0,-1,-1,-1,-1,-1,-1]],waterTiles:[],bridges:[],stairs:[],walls:[],vines:[],waterfallEdges:[],props:{"3,5":"barrel-explosive","3,6":"barrel-explosive","1,6":"barrel-explosive","5,6":"barrel-explosive","2,9":"shrine","4,9":"crate","4,2":"barrel"},maxDeploy:3,deployTiles:[{x:3,y:9},{x:1,y:10},{x:5,y:10},{x:2,y:10},{x:4,y:10},{x:3,y:11}],spawns:[...qt([3,9],[1,10],[5,10]),{id:"e1",name:"Guarda Vento",lvl:4,team:"enemy",role:"Voador \u2022 Vento",emblem:"\u{1FAB6}",emblemBg:"#7e22ce",sprite:"harpy-wind",x:2,y:6,facing:"S",maxHp:96,maxPa:2,maxPm:4,spd:15,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e2",name:"Guarda Garra",lvl:4,team:"enemy",role:"Voador \u2022 Fera",emblem:"\u{1FAB6}",emblemBg:"#9a3412",sprite:"harpy-claw",x:4,y:6,facing:"S",maxHp:102,maxPa:2,maxPm:4,spd:14,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e3",name:"Guarda Tempestade",lvl:5,team:"enemy",role:"Elite \u2022 Raio",emblem:"\u26A1",emblemBg:"#1d4ed8",sprite:"harpy-storm",x:2,y:5,facing:"S",maxHp:118,maxPa:2,maxPm:3,spd:17,jump:2,flying:!0,skills:["raio_borrasca","garras"]},{id:"e4",name:"Guarda Tempestade",lvl:5,team:"enemy",role:"Elite \u2022 Raio",emblem:"\u26A1",emblemBg:"#1d4ed8",sprite:"harpy-storm",x:4,y:5,facing:"S",maxHp:118,maxPa:2,maxPm:3,spd:12,jump:2,flying:!0,skills:["raio_borrasca","garras"]},{id:"e5",name:"Guarda Vento",lvl:4,team:"enemy",role:"Voador \u2022 Vento",emblem:"\u{1FAB6}",emblemBg:"#7e22ce",sprite:"harpy-wind",x:1,y:3,facing:"S",maxHp:96,maxPa:2,maxPm:4,spd:11,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e6",name:"Guarda Garra",lvl:4,team:"enemy",role:"Voador \u2022 Fera",emblem:"\u{1FAB6}",emblemBg:"#9a3412",sprite:"harpy-claw",x:5,y:3,facing:"S",maxHp:102,maxPa:2,maxPm:4,spd:10,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e7",name:"Matriarca Rainha",lvl:6,team:"enemy",role:"BOSS \u2022 Soberana",emblem:"\u{1F451}",emblemBg:"#7f1d1d",sprite:"harpy-queen",x:3,y:2,facing:"S",maxHp:196,maxPa:3,maxPm:4,spd:9,jump:2,flying:!0,isBoss:!0,skills:["rajada_real","raio_borrasca","garras"]}]}];var Oa="./assets/bg/sky-clouds-juno.jpg";var Pa=["./assets/bg/stage1-penhasco-clean.jpg","./assets/bg/stage2-ponte-clean.jpg","./assets/bg/stage3-altar-clean.jpg"],za={stone:"./assets/textures/stone-top.png",grass:"./assets/textures/grass-top.png",sand:"./assets/textures/sand-top.png",water:"./assets/textures/water-top.png",cliff:"./assets/textures/cliff-side.png"};var rn={knight:"./assets/sprites/knight.png",archer:"./assets/sprites/archer.png",priestess:"./assets/sprites/priestess.png",swordsman:"./assets/sprites/swordsman.png","archer-novice":"./assets/sprites/archer-novice.png",acolyte:"./assets/sprites/acolyte.png",templar:"./assets/sprites/templar.png",monk:"./assets/sprites/monk.png",druid:"./assets/sprites/druid.png","druid-wolf":"./assets/sprites/druid-wolf.png","druid-bear":"./assets/sprites/druid-bear.png",thief:"./assets/sprites/thief.png",assassin:"./assets/sprites/assassin.png",corsair:"./assets/sprites/corsair.png",mage:"./assets/sprites/mage.png",wizard:"./assets/sprites/wizard.png",alchemist:"./assets/sprites/alchemist.png","harpy-wind":"./assets/sprites/harpy-wind.png","harpy-claw":"./assets/sprites/harpy-claw.png","harpy-storm":"./assets/sprites/harpy-storm.png","harpy-queen":"./assets/sprites/harpy-queen.png","stone-golem":"./assets/sprites/stone-golem.png","cloud-mage":"./assets/sprites/cloud-mage.png","shield-warden":"./assets/sprites/shield-warden.png"},Ra=rn;var Na={pillar:"./assets/props/pillar.png","pillar-broken":"./assets/props/pillar-broken.png",crate:"./assets/props/crate.png",barrel:"./assets/props/barrel.png","barrel-explosive":"./assets/props/barrel-explosive.png","grass-tuft":"./assets/props/grass-tuft.png",boulder:"./assets/props/boulder.png",shrine:"./assets/props/shrine.png"};var sn={knight:"./assets/portraits/knight.png",archer:"./assets/portraits/archer.png",priestess:"./assets/portraits/priestess.png",swordsman:"./assets/portraits/swordsman.png","archer-novice":"./assets/portraits/archer-novice.png",acolyte:"./assets/portraits/acolyte.png",templar:"./assets/portraits/templar.png",monk:"./assets/portraits/monk.png",druid:"./assets/portraits/druid.png","druid-wolf":"./assets/portraits/druid-wolf.png","druid-bear":"./assets/portraits/druid-bear.png",thief:"./assets/portraits/thief.png",assassin:"./assets/portraits/assassin.png",corsair:"./assets/portraits/corsair.png",mage:"./assets/portraits/mage.png",wizard:"./assets/portraits/wizard.png",alchemist:"./assets/portraits/alchemist.png","harpy-wind":"./assets/portraits/harpy-wind.png","harpy-claw":"./assets/portraits/harpy-claw.png","harpy-storm":"./assets/portraits/harpy-storm.png","harpy-queen":"./assets/portraits/harpy-queen.png","stone-golem":"./assets/portraits/stone-golem.png","cloud-mage":"./assets/portraits/cloud-mage.png","shield-warden":"./assets/portraits/shield-warden.png"},Aa=new WeakMap;function lt(n){let o=Aa.get(n);return o||(o={stageInFlight:new Map,spriteInFlight:new Map,textureInFlight:new Map,propInFlight:new Map,essentialInFlight:null,remainingInFlight:null,attemptedStages:new Set,attemptedSprites:new Set,attemptedTextures:new Set,attemptedProps:new Set,countedKeys:new Set},Aa.set(n,o)),o}function Da(n){return!!(n&&n.complete&&n.naturalWidth>0)}function ja(n){let o=document.createElement("canvas");o.width=n.naturalWidth||256,o.height=n.naturalHeight||256;let r=o.getContext("2d");return!r||n.naturalWidth===0||n.naturalHeight===0||(r.drawImage(n,0,0),r.globalCompositeOperation="source-in",r.fillStyle="#fff9eb",r.fillRect(0,0,o.width,o.height),r.globalCompositeOperation="source-over"),o}function ln(n){return new Promise(o=>{let r=new Image;r.onload=()=>o(r),r.onerror=()=>o(r),r.src=n})}function it(n,o,r,a){o.countedKeys.has(r)||(o.countedKeys.add(r),n.loadedCount++,n.totalCount<n.loadedCount&&(n.totalCount=n.loadedCount),a?.(n.loadedCount,n.totalCount))}function kt(n,o,r,a,d,g){let u=n[a];if(Da(u))return g?.(u,!0),Promise.resolve(u);let b=o.get(a);if(b)return b;let y=ln(d).then(S=>(n[a]=S,g?.(S,!1),r.add(a),S)).finally(()=>{o.delete(a)});return o.set(a,y),y}function dn(n,o){let r=lt(n);return kt(n.textures,r.textureInFlight,r.attemptedTextures,o,za[o])}function cn(n,o){let r=lt(n);return kt(n.props,r.propInFlight,r.attemptedProps,o,Na[o])}async function pn(n){if(Da(n.bg))return n.bg;let o=await dt(n,Oa);return o&&(n.bg=o),n.bg}function un(){return{bg:new Image,stageBgs:{},textures:{},sprites:{},spriteFlashes:{},props:{},portraits:{...sn},ready:!1,loadedCount:0,totalCount:0}}async function fn(n,o){let r=Ra[o];if(!r){let d=new Image;return n.sprites[o]=d,n.spriteFlashes[o]=ja(d),d}let a=lt(n);return kt(n.sprites,a.spriteInFlight,a.attemptedSprites,o,r,(d,g)=>{(!g||!n.spriteFlashes[o])&&(n.spriteFlashes[o]=ja(d))})}async function dt(n,o){if(!o)return null;let r=lt(n);return kt(n.stageBgs,r.stageInFlight,r.attemptedStages,o,o)}async function Fa(n){let o=un(),r=Object.keys(za),a=Object.keys(Ra),d=Object.keys(Na);o.totalCount=1+Pa.length+r.length+a.length+d.length;let g=lt(o),u=[];u.push(pn(o).then(()=>{it(o,g,`bg:${Oa}`,n)}));for(let b of Pa)u.push(dt(o,b).then(()=>{it(o,g,`stage:${b}`,n)}));for(let b of r)u.push(dn(o,b).then(()=>{it(o,g,`tex:${b}`,n)}));for(let b of a)u.push(fn(o,b).then(()=>{it(o,g,`sprite:${b}`,n)}));for(let b of d)u.push(cn(o,b).then(()=>{it(o,g,`prop:${b}`,n)}));return await Promise.all(u),o.ready=!0,o}function Gt(n,o,r,a){let d=n*o.dzV,g=o.elevOffsets?.[n]??0,u=r!==void 0&&a!==void 0?o.tileHeightOffsets?.[`${Math.round(r)},${Math.round(a)}`]??0:0;return d+g+u}function Ae(n,o,r,a){let g=(n.fitMode??"cover")==="contain"?Math.min(a,r/n.imageAspect):Math.max(r/n.imageAspect,a),u=n.floorScale??1,b=g*n.imageAspect*u*o.zoom,y=g*u*o.zoom,S=(n.floorOffsetX??0)*r,f=(n.floorOffsetY??0)*a;return{x:(r-b)/2+S+o.panX,y:(a-y)/2+f+o.panY,w:b,h:y}}function we(n,o,r,a,d,g=!0,u){let b=a.originU+n*a.vxU+o*a.vyU,y=u!==void 0?r*a.dzV+u:g?Gt(r,a,n,o):Gt(r,a),S=a.originV+n*a.vxV+o*a.vyV+y,f=a.vxU*d.w,L=a.vxV*d.h,A=a.vyU*d.w,N=a.vyV*d.h,v=Math.abs(f-A),M=Math.abs(L+N),i=Math.abs(a.dzV*d.h);return{sx:d.x+b*d.w,sy:d.y+S*d.h,tw:v,th:M,eh:i}}function Xe(n,o,r,a,d,g){let u=g!==void 0?r*a.dzV+g:Gt(r,a,n,o),b=(y,S)=>{let f=a.originU+y*a.vxU+S*a.vyU,L=a.originV+y*a.vxV+S*a.vyV+u;return{x:d.x+f*d.w,y:d.y+L*d.h}};return[b(n-.5,o-.5),b(n+.5,o-.5),b(n+.5,o+.5),b(n-.5,o+.5)]}function mn(n,o,r){let a=0,d=0;for(let g=0;g<4;g++){let u=r[g],b=r[(g+1)%4],y=(b.x-u.x)*(o-u.y)-(b.y-u.y)*(n-u.x);y>=0&&a++,y<=0&&d++}return a===4||d===4}function Ua(n,o,r,a,d,g){for(let u=(r-1)*2;u>=0;u--)for(let b=r-1;b>=0;b--){let y=u-b;if(y<0||y>=r)continue;let S=g(b,y);if(S<0)continue;let f=Xe(b,y,S,a,d);if(mn(n,o,f))return{x:b,y}}return null}var Va="juno-shared-ui-css",gn=`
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
`;function _a(){if(typeof document>"u"||document.getElementById(Va))return;let n=document.createElement("style");n.id=Va,n.textContent=gn,document.head.appendChild(n)}var bn="juno-stage-editor-css-";function Wa(n){_a();let o=`${bn}${n}`;if(document.getElementById(o))return;let r=`#${n}`,a=`
${r} {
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
${r} * { box-sizing: border-box; }
${r} .hidden { display: none !important; }
${r} .app {
  display: grid;
  grid-template-rows: 54px minmax(0, 1fr) 32px;
  grid-template-columns: 356px minmax(0, 1fr);
  width: 100%;
  height: 100%;
  overflow: hidden;
  background: var(--bg);
}

/* Top Bar (Tactics Ogre: Reborn Bronze & Slate Ribbon) */
${r} .topbar {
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
${r} .tb-group { display: flex; align-items: center; gap: 6px; flex-wrap: nowrap; min-width: 0; }
${r} .brand { display: flex; align-items: center; gap: 7px; padding-right: 4px; }
${r} .brand-mark {
  width: 24px; height: 24px; border-radius: 6px;
  background: linear-gradient(135deg, #fde68a, #b45309);
  color: #151218;
  font-family: Georgia, "Cinzel", serif; font-weight: 900; font-size: 13px;
  display: grid; place-items: center;
  box-shadow: 0 2px 8px rgba(217, 119, 6, 0.35);
}
${r} .brand h1 {
  margin: 0;
  font-family: Georgia, "Cinzel", serif;
  font-size: 13.5px;
  color: #fbe9bb;
  letter-spacing: 0.05em;
  white-space: nowrap;
}

${r} .btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 5px;
  border-radius: 8px; border: 1px solid var(--border);
  background: linear-gradient(155deg, rgba(30, 39, 60, 0.95), rgba(15, 20, 34, 0.98));
  color: var(--text);
  font-family: inherit; font-weight: 600; font-size: 11.4px;
  padding: 5px 10px; cursor: pointer; white-space: nowrap; text-decoration: none;
  transition: filter 0.12s, border-color 0.12s, transform 0.08s;
}
${r} .btn:hover { filter: brightness(1.14); border-color: var(--gold-bright); }
${r} .btn:active { transform: translateY(1px); }
${r} .btn-sm { padding: 4px 8.5px; font-size: 11px; }
${r} .btn-xs { padding: 3px 6.5px; font-size: 10.4px; border-radius: 6px; }
${r} .btn-gold {
  background: linear-gradient(110deg, #fae094 0%, #dca133 48%, #fff3c2 55%, #b87a14 100%);
  color: #16121a; border-color: #fef3c7; font-weight: 800;
}
${r} .btn-flow {
  border-color: rgba(56, 189, 248, 0.72);
  background: linear-gradient(145deg, rgba(14, 72, 112, 0.9), rgba(12, 29, 50, 0.96));
  color: #e0f2fe;
}
${r} .btn-danger {
  border-color: rgba(248, 113, 113, 0.45); color: #fecaca;
  background: linear-gradient(145deg, rgba(127, 29, 29, 0.56), rgba(69, 14, 14, 0.8));
}

${r} .coord-pill {
  padding: 3px 9px; border-radius: 999px; background: #0c1220;
  border: 1px solid var(--border); font-size: 11px; font-weight: 700;
  color: #fde68a; font-variant-numeric: tabular-nums;
  min-width: 96px; text-align: center;
}
${r} .disk-pill {
  padding: 3px 9px; border-radius: 999px; font-size: 10.5px; font-weight: 700;
  border: 1px solid var(--border-soft); background: #0c1220; white-space: nowrap;
}
${r} .disk-pill.online {
  border-color: rgba(52, 211, 153, 0.65); background: rgba(16, 185, 129, 0.14); color: #a7f3d0;
}
${r} .disk-pill.local {
  border-color: rgba(251, 191, 36, 0.52); background: rgba(245, 158, 11, 0.12); color: #fde68a;
}

/* Left Sidebar */
${r} .sidebar {
  grid-row: 2; grid-column: 1;
  background: var(--panel);
  border-right: 1px solid var(--border);
  display: flex; flex-direction: column;
  min-height: 0; overflow: hidden;
}
${r} .tabs {
  display: grid; grid-template-columns: repeat(5, 1fr); gap: 3px;
  padding: 6px 7px; background: #0c111e; border-bottom: 1px solid var(--border);
  flex-shrink: 0;
}
${r} .tab-btn {
  display: flex; flex-direction: column; align-items: center; gap: 2px;
  padding: 6px 3px; border-radius: 8px;
  border: 1px solid transparent; background: transparent;
  color: var(--muted); font-size: 10px; font-weight: 700; cursor: pointer;
}
${r} .tab-btn .t-ico { font-size: 14px; line-height: 1; }
${r} .tab-btn:hover { background: rgba(255, 255, 255, 0.05); color: var(--text); }
${r} .tab-btn.active {
  background: linear-gradient(180deg, rgba(229, 195, 125, 0.2), rgba(229, 195, 125, 0.06));
  border-color: var(--gold); color: var(--gold-bright);
}

${r} .tab-scroll {
  flex: 1; min-height: 0; overflow-y: auto;
  padding: 9px; display: flex; flex-direction: column; gap: 9px;
}
${r} .tab-scroll::-webkit-scrollbar { width: 6px; }
${r} .tab-scroll::-webkit-scrollbar-thumb { background: rgba(223, 195, 125, 0.35); border-radius: 99px; }

${r} .card {
  background: var(--card); border: 1px solid var(--border-soft);
  border-radius: 10px; padding: 9px 10px; display: flex; flex-direction: column; gap: 7px;
}
${r} .card.highlight { border-color: var(--gold); background: var(--card-2); }
${r} .card-head { display: flex; align-items: center; justify-content: space-between; gap: 6px; }
${r} .card h3 {
  margin: 0; font-family: Georgia, serif; font-size: 10.6px; letter-spacing: 0.06em; text-transform: uppercase;
  color: #ebd091; font-weight: 800;
}
${r} .hint { font-size: 10.3px; color: var(--muted); line-height: 1.38; }

${r} .row { display: flex; align-items: center; gap: 6px; }
${r} .row-between { display: flex; align-items: center; justify-content: space-between; gap: 6px; }
${r} .field { display: flex; flex-direction: column; gap: 3px; flex: 1; min-width: 0; }
${r} .field label { font-size: 10.2px; color: var(--muted); font-weight: 600; }

${r} .txt-inp, ${r} .num-inp, ${r} .sel-inp {
  width: 100%; background: #0c1220; border: 1px solid var(--border-soft);
  border-radius: 6px; color: var(--text); padding: 5px 7px; font-size: 11.4px;
  font-family: inherit;
}
${r} .txt-inp:focus, ${r} .num-inp:focus, ${r} .sel-inp:focus { outline: none; border-color: var(--gold); }
${r} input[type="range"] { width: 100%; accent-color: #eab308; cursor: pointer; margin: 0; }

${r} .thumb-wrap {
  position: relative; height: 74px; border-radius: 8px; overflow: hidden;
  border: 1px solid var(--border-soft);
  background: repeating-conic-gradient(#1b2538 0% 25%, #121a28 0% 50%) 0 0 / 16px 16px;
}
${r} .thumb-wrap img { width: 100%; height: 100%; object-fit: contain; display: block; }
${r} .ro-grid {
  display: grid; grid-template-columns: repeat(4, 1fr); gap: 5px;
  background: #0d1322; border-radius: 7px; padding: 6px; text-align: center;
  font-size: 10.4px; font-variant-numeric: tabular-nums;
}
${r} .ro-grid span { display: block; font-size: 9.2px; color: var(--muted); }
${r} .ro-grid strong { color: #fef08a; font-size: 11.5px; }

/* Tools & Brush */
${r} .tool-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 5px; }
${r} .tool-grid-2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 5px; }
${r} .tool-btn {
  display: flex; align-items: center; justify-content: center; gap: 4px;
  padding: 6px 5px; border-radius: 7px; border: 1px solid var(--border-soft);
  background: #121a2a; color: #dbe7f5; font-size: 10.8px; font-weight: 600; cursor: pointer;
}
${r} .tool-btn:hover { border-color: var(--gold); }
${r} .tool-btn.active {
  background: linear-gradient(135deg, rgba(234, 179, 8, 0.25), rgba(180, 83, 9, 0.25));
  border-color: var(--gold-bright); color: #fef08a;
}

${r} .brush-chips { display: flex; gap: 4px; flex: 1; }
${r} .chip-btn {
  flex: 1; padding: 4px 4px; border-radius: 6px;
  border: 1px solid var(--border-soft); background: #121a2a; color: #cbd5e1;
  font-size: 10.5px; font-weight: 700; cursor: pointer; text-align: center;
}
${r} .chip-btn:hover { border-color: var(--gold); }
${r} .chip-btn.active { background: rgba(234, 179, 8, 0.22); border-color: #fef08a; color: #fef08a; }

/* Calibration Rows */
${r} .cal-row {
  display: grid; grid-template-columns: 72px minmax(0, 1fr) 74px 46px;
  align-items: center; gap: 5px; font-size: 10.6px;
}
${r} .cal-row .cal-lbl { color: #cbd5e1; font-weight: 600; }
${r} .cal-row .num-inp { padding: 3px 5px; font-size: 10.8px; font-variant-numeric: tabular-nums; }
${r} .nudge-pair { display: flex; gap: 2px; }
${r} .nudge-btn {
  width: 21px; height: 22px; padding: 0; border-radius: 5px;
  border: 1px solid var(--border-soft); background: #1c283e; color: var(--text);
  font-weight: 800; cursor: pointer; font-size: 11px;
}
${r} .nudge-btn:hover { border-color: var(--gold); color: var(--gold-bright); }

/* Layers */
${r} .layers-list { display: flex; flex-direction: column; gap: 5px; max-height: 230px; overflow-y: auto; }
${r} .layer-item {
  display: grid; grid-template-columns: 14px 12px minmax(0, 1fr) auto; align-items: center; gap: 6px;
  padding: 5px 6px; border-radius: 8px;
  border: 1px solid var(--border-soft); background: #121b2b; cursor: pointer;
  position: relative; transition: border-color 0.12s, background 0.12s, opacity 0.12s;
}
${r} .layer-item.dragging { opacity: 0.42; border-style: dashed; border-color: var(--gold-bright); }
${r} .layer-item.drop-above { box-shadow: 0 -2px 0 0 #fef08a; }
${r} .layer-item.drop-below { box-shadow: 0 2px 0 0 #fef08a; }
${r} .drag-grip { cursor: grab; color: rgba(236, 201, 116, 0.65); font-size: 12px; line-height: 1; text-align: center; user-select: none; }
${r} .layer-item.active { background: linear-gradient(90deg, rgba(236, 201, 116, 0.18), rgba(28, 40, 62, 0.96)); border-color: var(--gold-bright); }
${r} .layer-item.locked { opacity: 0.78; }
${r} .layer-item.hidden-layer { opacity: 0.50; }
${r} .layer-color { width: 12px; height: 28px; border-radius: 4px; border: 1px solid rgba(255, 255, 255, 0.28); }
${r} .layer-mid { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
${r} .layer-top { display: flex; align-items: center; gap: 5px; }
${r} .layer-lvl { font-size: 9.8px; font-weight: 800; color: #fde68a; background: rgba(15, 23, 42, 0.9); padding: 1px 5px; border-radius: 4px; flex-shrink: 0; }
${r} .layer-name-inp {
  background: transparent; border: 1px solid transparent; border-radius: 4px;
  color: var(--text); font-weight: 700; font-size: 11px; padding: 1px 3px; width: 100%; min-width: 0;
}
${r} .layer-name-inp:focus { outline: none; background: #0d1422; border-color: var(--gold); }
${r} .layer-sub { font-size: 9.8px; color: var(--muted); font-variant-numeric: tabular-nums; }
${r} .layer-actions { display: flex; align-items: center; gap: 3px; }
${r} .icon-btn {
  width: 24px; height: 24px; padding: 0; border-radius: 6px;
  border: 1px solid var(--border-soft); background: #192438;
  color: #dbe7f5; font-size: 11.5px; cursor: pointer;
  display: inline-flex; align-items: center; justify-content: center;
}
${r} .icon-btn.on { background: rgba(234, 179, 8, 0.26); border-color: #fde047; color: #fef08a; }
${r} .icon-btn.off { opacity: 0.45; }
${r} .icon-btn.del:hover { border-color: #f87171; color: #fecaca; }

${r} .active-layer-bar {
  background: #101827; border: 1px solid rgba(223, 195, 125, 0.26);
  border-radius: 8px; padding: 7px 8px; display: flex; flex-direction: column; gap: 6px;
}
${r} .toggle-inline { display: inline-flex; align-items: center; gap: 4px; font-size: 10.5px; color: #dbe7f5; cursor: pointer; }

/* Entity Filter & Search */
${r} .ent-search-row { display: flex; align-items: center; gap: 5px; }
${r} .ent-search-inp {
  flex: 1; min-width: 0; padding: 5px 8px; border-radius: 6px;
  border: 1px solid var(--border-soft); background: #0d1422; color: var(--text);
  font-size: 11px;
}
${r} .ent-search-inp:focus { outline: none; border-color: var(--gold); }
${r} .ent-filter-bar { display: flex; flex-wrap: wrap; gap: 4px; }
${r} .ent-chip {
  padding: 3px 7px; border-radius: 999px; border: 1px solid var(--border-soft);
  background: #121b2b; color: var(--muted); font-size: 10px; font-weight: 700; cursor: pointer;
  transition: border-color 0.12s, background 0.12s, color 0.12s;
}
${r} .ent-chip:hover { border-color: var(--gold); color: var(--text); }
${r} .ent-chip.active {
  background: rgba(236, 201, 116, 0.22); border-color: var(--gold-bright); color: #fef08a;
}
${r} .ent-filter-empty { font-size: 10.6px; color: var(--muted); margin: 4px 0 0; text-align: center; }

/* Spawns List */
${r} .spawns-list { display: flex; flex-direction: column; gap: 5px; max-height: 220px; overflow-y: auto; }
${r} .spawn-row {
  display: flex; align-items: center; gap: 7px; padding: 5px 7px;
  border-radius: 7px; background: #121b2b; border: 1px solid var(--border-soft); cursor: pointer;
}
${r} .spawn-row:hover { border-color: var(--gold); }
${r} .spawn-row.enemy { border-color: rgba(239, 68, 68, 0.36); }
${r} .spawn-row img { width: 26px; height: 26px; border-radius: 5px; object-fit: cover; }
${r} .sr-meta { flex: 1; display: flex; flex-direction: column; font-size: 10.4px; min-width: 0; }
${r} .sr-meta span { color: var(--muted); }
${r} .sr-del { border: none; background: transparent; color: #fca5a5; cursor: pointer; font-weight: 800; padding: 2px 5px; }

/* Canvas Center */
${r} .canvas-wrap { position: relative; overflow: hidden; background: #0c1220; grid-row: 2; grid-column: 2; }
${r} #editorCanvas { display: block; width: 100%; height: 100%; cursor: crosshair; touch-action: none; }
${r} .view-bar {
  position: absolute; bottom: 12px; left: 50%; transform: translateX(-50%);
  display: flex; align-items: center; gap: 9px; flex-wrap: nowrap;
  padding: 6px 13px; border-radius: 999px;
  background: rgba(14, 20, 34, 0.92); border: 1px solid var(--border);
  backdrop-filter: blur(8px); font-size: 10.8px; white-space: nowrap;
}
${r} .view-bar label { display: inline-flex; align-items: center; gap: 4px; cursor: pointer; color: #e2e8f0; }
${r} .canvas-badge {
  position: absolute; top: 12px; left: 12px;
  padding: 5px 11px; border-radius: 999px;
  background: rgba(14, 20, 34, 0.88); border: 1px solid var(--border);
  font-size: 10.8px; color: #fde68a; pointer-events: none;
}
${r} #editorToast {
  position: absolute; top: 12px; left: 50%; transform: translateX(-50%);
  padding: 6px 14px; border-radius: 999px; font-size: 11.4px; font-weight: 700;
  background: rgba(20, 29, 48, 0.96); border: 1px solid var(--gold); color: #fef08a;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.45); z-index: 10; pointer-events: none; white-space: nowrap;
}
${r} #editorToast.err { border-color: #ef4444; color: #fecaca; }

/* Validation Footer */
${r} .footer {
  grid-column: 1 / -1; grid-row: 3;
  display: flex; align-items: center; justify-content: space-between; gap: 10px;
  padding: 0 14px; background: #101626; border-top: 1px solid var(--border); font-size: 10.8px;
}
${r} .val-pills { display: flex; align-items: center; gap: 7px; flex-wrap: nowrap; overflow: hidden; }
${r} .val-pill { padding: 2px 9px; border-radius: 999px; background: #1e293b; color: #e2e8f0; border: 1px solid var(--border-soft); white-space: nowrap; }
${r} .val-pill.ok { background: rgba(16, 185, 129, 0.16); border-color: rgba(110, 231, 183, 0.6); color: #a7f3d0; }
${r} .val-pill.warn { background: rgba(245, 158, 11, 0.18); border-color: rgba(252, 211, 77, 0.65); color: #fde68a; }
${r} .val-pill.err { background: rgba(239, 68, 68, 0.2); border-color: rgba(248, 113, 113, 0.7); color: #fecaca; }
`,d=document.createElement("style");d.id=o,d.textContent=a,document.head.appendChild(d)}function qa(n){return`
  <div class="app">
    <header class="topbar">
      <div class="tb-group">
        ${n?'<button id="editorBackBtn" type="button" class="btn btn-sm">\u2190 Voltar ao Jogo</button>':'<a id="editorBackLink" href="./index.html" class="btn btn-sm">\u2190 Jogo</a>'}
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
        ${n?'<button id="sendToFlowBtn" type="button" class="btn btn-flow btn-sm" title="Salvar fase e posicionar no Fluxograma / Mapa">\u25C8 Fluxograma &amp; Mapa</button>':""}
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
  `}var Tt=15,Jt=[[248,206,76],[76,204,250],[108,232,134],[244,152,86],[224,124,240],[248,113,133],[129,140,248],[45,212,191]];function yn(n,o,r){let a=(1-Math.abs(2*r-1))*o,d=(n%360+360)%360/60,g=a*(1-Math.abs(d%2-1)),u=0,b=0,y=0;d<1?(u=a,b=g):d<2?(u=g,b=a):d<3?(b=a,y=g):d<4?(b=g,y=a):d<5?(u=g,y=a):(u=a,y=g);let S=r-a/2;return[Math.round((u+S)*255),Math.round((b+S)*255),Math.round((y+S)*255)]}function hn(n){return n>=0&&n<Jt.length?Jt[n]:yn(n*137.5,.78,.64)}function Zt(n,o=1){return`rgba(${n[0]}, ${n[1]}, ${n[2]}, ${o})`}function Ga(n,o,r){let a=0,d=0;for(let g=0;g<4;g++){let u=r[g],b=r[(g+1)%4],y=(b.x-u.x)*(o-u.y)-(b.y-u.y)*(n-u.x);y>=0&&a++,y<=0&&d++}return a===4||d===4}function vn(n,o,r=.14){n.beginPath();for(let a=0;a<4;a++){let d=o[(a+3)%4],g=o[a],u=o[(a+1)%4],b=g.x+(d.x-g.x)*r,y=g.y+(d.y-g.y)*r,S=g.x+(u.x-g.x)*r,f=g.y+(u.y-g.y)*r;a===0?n.moveTo(b,y):n.lineTo(b,y),n.quadraticCurveTo(g.x,g.y,S,f)}n.closePath()}function It(n){return String(n??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Yt(n){let o=U(n);return o.paintedBackdrop&&!o.paintedBackdrop.imageUrl?.trim()&&delete o.paintedBackdrop,o}function ue(n,o,r){document.activeElement!==n&&(n.value=String(Number(o.toFixed(r))))}function Se(n){n.paintedBackdrop?(n.paintedBackdrop.elevOffsets=n.paintedBackdrop.elevOffsets??{},n.paintedBackdrop.tileHeightOffsets=n.paintedBackdrop.tileHeightOffsets??{},n.paintedBackdrop.fitMode=n.paintedBackdrop.fitMode??"cover",n.paintedBackdrop.floorScale=n.paintedBackdrop.floorScale??1,n.paintedBackdrop.floorOffsetX=n.paintedBackdrop.floorOffsetX??0,n.paintedBackdrop.floorOffsetY=n.paintedBackdrop.floorOffsetY??0,n.paintedBackdrop.floorOpacity=n.paintedBackdrop.floorOpacity??1):n.paintedBackdrop={imageUrl:"",imageAspect:16/9,originU:.5,originV:.25,vxU:.042,vxV:.028,vyU:-.042,vyV:.028,dzV:-.075,fitMode:"contain",floorScale:.92,floorOffsetX:0,floorOffsetY:0,floorOpacity:1,elevOffsets:{},tileHeightOffsets:{}},n.skyBackgroundUrl||(n.skyBackgroundUrl="./assets/bg/sky-clouds-juno.jpg"),n.blockedTiles||(n.blockedTiles=[]),n.floorNames||(n.floorNames={}),Je(n),Ia(n),V(n)}function Za(n,o=1600,r=!0){return new Promise((a,d)=>{let g=new FileReader;g.onerror=()=>d(new Error("Falha ao ler arquivo.")),g.onload=()=>{let u=new Image;u.onerror=()=>d(new Error("Imagem inv\xE1lida.")),u.onload=()=>{let b=Math.min(1,o/Math.max(u.naturalWidth,u.naturalHeight)),y=Math.max(1,Math.round(u.naturalWidth*b)),S=Math.max(1,Math.round(u.naturalHeight*b)),f=document.createElement("canvas");f.width=y,f.height=S;let L=f.getContext("2d");if(!L){a({dataUrl:String(g.result),aspect:u.naturalWidth/u.naturalHeight});return}L.drawImage(u,0,0,y,S);let N=(r||n.type==="image/png"?"image/png":"image/jpeg")==="image/png"?f.toDataURL("image/png"):f.toDataURL("image/jpeg",.88);a({dataUrl:N,aspect:y/S})},u.src=String(g.result)},g.readAsDataURL(n)})}var Kt=[{key:"originU",label:"Origem U",min:-.2,max:1.2,step:5e-4,digits:4},{key:"originV",label:"Origem V",min:-.2,max:1.2,step:5e-4,digits:4},{key:"vxU",label:"Eixo X.u",min:.005,max:.16,step:2e-4,digits:4},{key:"vxV",label:"Eixo X.v",min:-.1,max:.1,step:2e-4,digits:4},{key:"vyU",label:"Eixo Y.u",min:-.16,max:.04,step:2e-4,digits:4},{key:"vyV",label:"Eixo Y.v",min:-.1,max:.1,step:2e-4,digits:4},{key:"dzV",label:"Altura Z",min:-.3,max:-.005,step:5e-4,digits:4},{key:"imageAspect",label:"Aspect",min:.4,max:3.2,step:.001,digits:3}],xn={images:"\u{1F5BC} Modo Imagens",calibrate:"\u{1F4D0} Modo Calibra\xE7\xE3o 3D",tiles:"\u{1F9F1} Modo Layers Independentes",terrain:"\u26F0 Modo Terreno",entities:"\u2694 Modo Entidades"},wn={calibrate:"tile-select",tiles:"tile-add",terrain:"terr-stone",entities:"prop-crate"};async function Sn(n){let o=n?.root??document.body,r=n?.hostId||o.id||"junoStageEditorRoot";o.id||(o.id=r),Wa(r),o.innerHTML=qa(!!n?.onBack);let a=e=>o.querySelector(`#${e}`)??document.getElementById(e),d=e=>o.querySelectorAll(e),g=!0,u=!1,b=!1,y=0,S=a("editorCanvas"),f=S.getContext("2d"),L=await Fa(),A=[],N=!1,v=await Wt();A=v.stages,N=v.diskAvailable;let M="builtin:0",i=U(xe[0]);function K(){let e=a("diskBadge");N?(e.className="disk-pill online",e.textContent="\u25CF Projeto",e.title='Conectado ao servidor local \u2014 "Salvar" grava diretamente em assets/stages/*.json'):(e.className="disk-pill local",e.textContent="\u25CF Local",e.title='Modo navegador (localStorage). Rode "npm run dev" para gravar direto em assets/stages/*.json')}K();function $e(){let e=Ba();if(e){if(e.startsWith("project:")){let s=e.slice(8),l=A.find(c=>c.id===s);if(l)return{stage:U(l),ref:e}}else if(e.startsWith("custom:")){let s=e.slice(7),l=Ue().find(c=>c.id===s);if(l)return{stage:U(l),ref:e}}else if(e.startsWith("builtin:")){let s=Number(e.slice(8));if(xe[s])return{stage:U(xe[s]),ref:e}}else if(e==="draft"){let s=St();if(s)return{stage:U(s),ref:"draft"}}}let t=St();return t?{stage:U(t),ref:"draft"}:A.length>0?{stage:U(A[0]),ref:`project:${A[0].id}`}:{stage:U(xe[0]),ref:"builtin:0"}}let be=$e();i=be.stage,M=be.ref,Se(i);let Ve=[],ye=[],D="images",k="tile-add",F=i.layers[i.layers.length-1]?.id??i.layers[0].id,he=1,ke="square",Qe=.001,Xt="N",je="W",Qt=2,Te=2,Et=!1,ct="exact",H=null,ee=null,J=null,et=null,ea=0,ta=null,_e=null,pt=!1,P={wireframe:!0,elevColors:!0,skirts3D:!0,showBg:!0,showEntities:!0,showHandles:!1,ghostGrid:!0,soloFloor:!1,dimInactive:!0,gridOpacity:.78,axisSpan:4},G={zoom:1,panX:0,panY:0,rotation:0,tileW:64,tileH:32,elevH:20},tt=1,re=900,se=600,Lt=null;function j(e,t=!1){let s=a("editorToast");s.textContent=e,s.classList.toggle("err",t),s.classList.remove("hidden"),Lt!==null&&window.clearTimeout(Lt),Lt=window.setTimeout(()=>s.classList.add("hidden"),2800)}function W(e){let t=performance.now();t-ea<900||(ea=t,j(`"${e}" est\xE1 travada \u{1F512}`,!0))}function Z(){return Je(i)}function Y(){let e=Z(),t=e.find(s=>s.id===F);return t||(t=e[0],F=t.id),t}function ve(e){return Z().find(t=>t.id===e)}function ut(e){let t=Math.max(0,Z().indexOf(e));return hn(e.elev>=0&&t<Jt.length?e.elev:t)}function aa(e,t,s){return Ze(Q(e,t),Be(e,t),i.paintedBackdrop?.dzV,s)}function We(){let e=a("canvasWrap");tt=Math.min(2,window.devicePixelRatio||1),re=e.clientWidth||800,se=e.clientHeight||600,S.width=Math.floor(re*tt),S.height=Math.floor(se*tt),f.setTransform(tt,0,0,tt,0,0)}function z(){Ve.push(JSON.stringify(i)),Ve.length>50&&Ve.shift(),ye=[]}function $(){b=!0,V(i);let e=Vt(i);a("autosaveStatus").textContent=e.ok?"Rascunho salvo":"\u26A0 Exporte ou salve em disco"}async function ie(){i.skyBackgroundUrl&&await dt(L,i.skyBackgroundUrl).catch(()=>null),i.paintedBackdrop?.imageUrl&&await dt(L,i.paintedBackdrop.imageUrl).catch(()=>null)}function Mt(){let e=a("stagePicker");e.innerHTML="";let t=(m,p)=>{if(p.length===0)return;let w=document.createElement("optgroup");w.label=m;for(let I of p){let h=document.createElement("option");h.value=I.value,h.textContent=I.text,w.appendChild(h)}e.appendChild(w)};t("Salvas no Projeto (assets/stages/)",A.map(m=>({value:`project:${m.id}`,text:`\u{1F4BE} ${m.name}`})));let s=new Set(A.map(m=>m.id)),l=Ue().filter(m=>!s.has(m.id));t("Salvas no Navegador",l.map(m=>({value:`custom:${m.id}`,text:`\u2605 ${m.name}`}))),t("Fases do Jogo",xe.map((m,p)=>({value:`builtin:${p}`,text:`Fase ${m.number}: ${m.name}`}))),t("Rascunho",[{value:"draft",text:"\u{1F4DD} Rascunho Atual"}]),Array.from(e.options).some(m=>m.value===M)&&(e.value=M);let c=M.startsWith("project:")||M.startsWith("custom:");a("delStageBtn").classList.toggle("hidden",!c)}function qe(e,t){return e<0||t<0||e>=i.gridSize||t>=i.gridSize?-1:i.elevMap[t]?.[e]??-1}function $t(e){return P.soloFloor?e.id===F:e.visible!==!1}function na(e,t){let s=i.gridSize,l=[];if(he===1)return e>=0&&t>=0&&e<s&&t<s&&l.push({x:e,y:t}),l;if(he===2){for(let m=0;m<=1;m++)for(let p=0;p<=1;p++){let w=e+p,I=t+m;w>=0&&I>=0&&w<s&&I<s&&l.push({x:w,y:I})}return l}let c=Math.floor(he/2);for(let m=-c;m<=c;m++)for(let p=-c;p<=c;p++){if(ke==="diamond"&&Math.abs(p)+Math.abs(m)>c)continue;let w=e+p,I=t+m;w>=0&&I>=0&&w<s&&I<s&&l.push({x:w,y:I})}return l}function at(e,t,s){let l=i.paintedBackdrop,c=Ae(l,G,re,se),m=Z(),p=i.gridSize,w=new Map;m.forEach((I,h)=>{if(s){if(I.id!==s)return}else if(!$t(I))return;for(let E of Object.values(I.tiles)){let C=E.x+E.y;w.has(C)||w.set(C,[]),w.get(C).push({layer:I,tile:E,score:aa(I,E,h)})}});for(let I=(p-1)*2;I>=0;I--){let h=w.get(I);if(h){h.sort((E,C)=>C.score-E.score);for(let E of h){let C=Q(E.layer,E.tile),T=Be(E.layer,E.tile),x=Xe(E.tile.x,E.tile.y,C,l,c,T);if(Ga(e,t,x))return{layerId:E.layer.id,x:E.tile.x,y:E.tile.y}}}}return null}function Ya(e,t){let s=Y(),l=at(e,t,s.id);if(l)return{x:l.x,y:l.y};let c=i.paintedBackdrop,m=Ae(c,G,re,se),p=s.offsetZ??0,w=i.gridSize;for(let I=(w-1)*2;I>=0;I--)for(let h=w-1;h>=0;h--){let E=I-h;if(E<0||E>=w)continue;let C=Xe(h,E,s.elev,c,m,p);if(Ga(e,t,C))return{x:h,y:E}}return null}function Bt(e,t){if(D==="entities"&&(k.startsWith("prop-")||k.startsWith("spawn-")||k.startsWith("deploy-"))){if(ct==="active-layer"){let I=at(e,t,Y().id);return{coord:I?{x:I.x,y:I.y}:null,ref:I}}let w=at(e,t);return{coord:w?{x:w.x,y:w.y}:null,ref:w}}if(D==="tiles"&&k!=="tile-select"){let w=Ya(e,t),I=Y(),h=w&&I.tiles[`${w.x},${w.y}`]?{layerId:I.id,x:w.x,y:w.y}:null;return{coord:w,ref:h}}let l=at(e,t);if(l)return{coord:{x:l.x,y:l.y},ref:l};let c=i.paintedBackdrop,m=Ae(c,G,re,se);return{coord:Ua(e,t,i.gridSize,c,m,qe),ref:null}}function Ka(){let e=a("calControlsContainer");e.innerHTML="";for(let t of Kt){let s=document.createElement("div");s.className="cal-row",s.innerHTML=`
        <span class="cal-lbl">${t.label}</span>
        <input id="calR_${t.key}" type="range" min="${t.min}" max="${t.max}" step="${t.step}" />
        <input id="calN_${t.key}" type="number" min="${t.min-.5}" max="${t.max+.5}" step="${t.step}" class="num-inp" />
        <div class="nudge-pair">
          <button type="button" class="nudge-btn" data-dir="-1">\u2212</button>
          <button type="button" class="nudge-btn" data-dir="1">+</button>
        </div>
      `;let l=s.querySelector(`#calR_${t.key}`),c=s.querySelector(`#calN_${t.key}`),m=p=>{if(!Number.isFinite(p))return;let w=t.key==="imageAspect"?Math.max(.2,Math.min(5,p)):p;i.paintedBackdrop[t.key]=w,l.value=String(Math.max(t.min,Math.min(t.max,w))),ue(c,w,t.digits),Ie(),$()};l.oninput=()=>m(Number(l.value)),c.oninput=()=>{let p=Number(c.value);Number.isFinite(p)&&m(p)},s.querySelectorAll(".nudge-btn").forEach(p=>{p.onclick=()=>{z(),m(i.paintedBackdrop[t.key]+Number(p.dataset.dir)*Qe),nt()}}),e.appendChild(s)}}function nt(){let e=i.paintedBackdrop;for(let t of Kt){let s=o.querySelector(`#calR_${t.key}`),l=o.querySelector(`#calN_${t.key}`);s&&(s.value=String(Math.max(t.min,Math.min(t.max,e[t.key])))),l&&ue(l,e[t.key],t.digits)}Ie()}function Ie(){let e=i.paintedBackdrop,t=Ae(e,G,re,se),s=we(0,0,0,e,t,!1,0);a("roTileW").textContent=`${s.tw.toFixed(1)}px`,a("roTileH").textContent=`${s.th.toFixed(1)}px`,a("roElevH").textContent=`${s.eh.toFixed(1)}px`,a("roRatio").textContent=s.th>.1?(s.tw/s.th).toFixed(2):"\u2014"}function Ce(){let e=a("elevOffsetsContainer");e.innerHTML="";for(let t of Z()){let s=ut(t),l=t.offsetZ??0,c=document.createElement("div");c.className="elev-off-row",c.innerHTML=`
        <span class="elev-badge" title="${It(t.name)}"><i class="swatch" style="background:${Zt(s)}"></i>Z${t.elev}</span>
        <input type="range" min="-0.3" max="0.3" step="0.001" value="${l}" />
        <input type="number" min="-0.6" max="0.6" step="0.001" value="${Number(l.toFixed(3))}" class="num-inp" />
      `;let[m,p]=Array.from(c.querySelectorAll("input")),w=I=>{Number.isFinite(I)&&(t.offsetZ=I,m.value=String(Math.max(-.3,Math.min(.3,I))),ue(p,I,3),t.id===F&&ue(a("activeLayerZNum"),I,3),$())};m.oninput=()=>w(Number(m.value)),p.oninput=()=>w(Number(p.value)),e.appendChild(c)}}function _(){let e=a("layersList");e.innerHTML="";let t=Z(),s=Y(),l=new Map;for(let p of t)for(let w of Object.keys(p.tiles))l.set(w,(l.get(w)??0)+1);let c=[...t].reverse();for(let p of c){let w=ut(p),I=Object.keys(p.tiles).length,h=Object.keys(p.tiles).filter(B=>(l.get(B)??0)>1).length,E=p.id===s.id,C=p.visible===!1,T=!!p.locked,x=document.createElement("div");x.className=`layer-item ${E?"active":""} ${T?"locked":""} ${C?"hidden-layer":""} ${h>0?"overlapping-hint":""}`,x.draggable=!0,x.dataset.layerId=p.id,x.innerHTML=`
        <span class="drag-grip" title="Arraste para reordenar andar">\u22EE\u22EE</span>
        <div class="layer-color" style="background:${Zt(w)}"></div>
        <div class="layer-mid">
          <div class="layer-top">
            <span class="layer-lvl">Z${p.elev}</span>
            <input type="text" class="layer-name-inp" value="${It(p.name)}" />
          </div>
          <span class="layer-sub">${I} tile${I===1?"":"s"}${h>0?` \u2022 ${h} sobrep.`:""}${T?" \u2022 travada":""}${C?" \u2022 oculta":""}</span>
        </div>
        <div class="layer-actions">
          <button type="button" class="icon-btn eye-btn ${C?"off":"on"}" title="${C?"Mostrar layer":"Ocultar layer"}">${C?"\u{1F6AB}":"\u{1F441}"}</button>
          <button type="button" class="icon-btn lock-btn ${T?"on":""}" title="${T?"Destravar layer":"Travar layer"}">${T?"\u{1F512}":"\u{1F513}"}</button>
          <button type="button" class="icon-btn del del-btn" title="Excluir layer">${_e===p.id?"?":"\u{1F5D1}"}</button>
        </div>
      `,x.addEventListener("dragstart",B=>{et=p.id,x.classList.add("dragging"),B.dataTransfer&&(B.dataTransfer.effectAllowed="move",B.dataTransfer.setData("text/plain",p.id))}),x.addEventListener("dragend",()=>{et=null,e.querySelectorAll(".layer-item").forEach(B=>{B.classList.remove("dragging","drop-above","drop-below")})}),x.addEventListener("dragover",B=>{if(B.preventDefault(),!et||et===p.id)return;let R=x.getBoundingClientRect(),X=B.clientY<R.top+R.height/2;x.classList.toggle("drop-above",X),x.classList.toggle("drop-below",!X)}),x.addEventListener("dragleave",()=>{x.classList.remove("drop-above","drop-below")}),x.addEventListener("drop",B=>{B.preventDefault();let R=et||B.dataTransfer?.getData("text/plain");if(x.classList.remove("drop-above","drop-below"),!R||R===p.id)return;let X=x.getBoundingClientRect(),Ne=B.clientY<X.top+X.height/2;z();let te=Z(),de=te.findIndex(Le=>Le.id===R),ce=te.findIndex(Le=>Le.id===p.id);if(de<0||ce<0)return;let[Ee]=te.splice(de,1),Ft=te.findIndex(Le=>Le.id===p.id),oe=Ne?Ft+1:Ft;te.splice(oe,0,Ee),rt(i),F=Ee.id,_(),Ce(),le(),Oe(),fe(),$(),j(`"${Ee.name}" movida para o Andar Z${Ee.elev}!`)});let O=x.querySelector(".layer-name-inp");O.onclick=B=>B.stopPropagation(),O.oninput=()=>{p.name=O.value,p.id===F&&(a("activeLayerTitle").textContent=`${p.name} ativa`),$()},x.querySelector(".eye-btn").onclick=B=>{B.stopPropagation(),p.visible=C,_(),$()},x.querySelector(".lock-btn").onclick=B=>{B.stopPropagation(),p.locked=!T,_(),$()},x.querySelector(".del-btn").onclick=B=>{if(B.stopPropagation(),t.length<=1){j("Mantenha pelo menos 1 layer.",!0);return}if(T){W(p.name);return}if(_e!==p.id){_e=p.id,_(),j(`Clique novamente para excluir "${p.name}".`),window.setTimeout(()=>{_e===p.id&&(_e=null,_())},3e3);return}_e=null,z(),i.layers=t.filter(R=>R.id!==p.id);for(let R of Object.keys(i.props))Ke(R)?.layerId===p.id&&delete i.props[R];for(let R of i.spawns)R.layerId===p.id&&(R.layerId=void 0);rt(i),H?.layerId===p.id&&(H=null),F===p.id&&(F=i.layers[0].id),_(),Ce(),le(),Oe(),fe(),$(),j(`Layer "${p.name}" removida \u2014 andares reindexados.`)},x.onclick=()=>{F=p.id,_()},e.appendChild(x)}a("activeLayerTitle").textContent=`${s.name} ativa`;let m=o.querySelector("#entActiveLayerInfo");m&&(m.textContent=ct==="active-layer"?`Colocando exclusivamente em "${s.name}" (Z${s.elev}).`:"Colocando no tile exato sob o mouse (qualquer andar vis\xEDvel)."),ue(a("activeLayerElevNum"),s.elev,0),ue(a("activeLayerZNum"),s.offsetZ??0,3),a("valFloors").textContent=`${t.length} layer${t.length===1?"":"s"}`}function q(){Se(i);let e=i.paintedBackdrop;a("metaName").value=i.name,a("metaSub").value=i.subtitle,a("metaId").value=i.id,a("metaTheme").value=i.theme,a("metaTurnLimit").value=String(i.turnLimit),a("metaMaxDeploy").value=String(i.maxDeploy??3),a("gridSizeInput").value=String(i.gridSize);let t=a("bgThumb");i.skyBackgroundUrl?(t.src=i.skyBackgroundUrl,t.style.visibility="visible"):(t.removeAttribute("src"),t.style.visibility="hidden"),a("bgUrlInp").value=i.skyBackgroundUrl?.startsWith("data:")?"(upload local)":i.skyBackgroundUrl??"";let s=a("floorThumb");e.imageUrl?(s.src=e.imageUrl,s.style.visibility="visible"):(s.removeAttribute("src"),s.style.visibility="hidden"),a("floorUrlInp").value=e.imageUrl?.startsWith("data:")?"(upload local)":e.imageUrl??"",a("floorFit").value=e.fitMode??"cover";let l=e.floorScale??1,c=e.floorOffsetX??0,m=e.floorOffsetY??0,p=e.floorOpacity??1;a("floorScale").value=String(Math.max(.2,Math.min(2.2,l))),ue(a("floorScaleNum"),l*100,1),a("floorOffX").value=String(Math.max(-.5,Math.min(.5,c))),ue(a("floorOffXNum"),c,3),a("floorOffY").value=String(Math.max(-.5,Math.min(.5,m))),ue(a("floorOffYNum"),m,3),a("floorOpacity").value=String(p),ue(a("floorOpacityNum"),p*100,0),d("[data-grid-preset]").forEach(w=>{w.classList.toggle("active",Number(w.dataset.gridPreset)===i.gridSize)}),nt(),_(),Ce(),le(),Oe(),fe(),Mt()}function le(){let e=a("calSelectedTileBox"),t=a("tileInspBody"),s=H?ve(H.layerId):void 0,l=H&&s?s.tiles[`${H.x},${H.y}`]:void 0;if(!H||!s||!l){a("calSelTileTitle").textContent="Nenhum tile selecionado",a("calSelTileOff").disabled=!0,a("calSelTileOffNum").disabled=!0,a("calSelTileReset").disabled=!0,e.classList.remove("highlight"),a("tileInspTitle").textContent='Clique com "\u2316 Selecionar" no mapa',t.classList.add("hidden");return}let c=Q(s,l),m=l.offsetZ??0,p=`(${l.x}, ${l.y}) \u2022 Z${c}`;a("calSelTileTitle").textContent=`${s.name} \u2014 ${p}`;let w=a("calSelTileOff"),I=a("calSelTileOffNum");w.disabled=!1,I.disabled=!1,w.value=String(Math.max(-.3,Math.min(.3,m))),ue(I,m,3),a("calSelTileReset").disabled=!1,e.classList.add("highlight"),a("tileInspTitle").textContent=p,a("inspLayerBadge").textContent=`Layer: ${s.name} (Z${s.elev})`,a("inspActivateLayerBtn").classList.toggle("hidden",s.id===F),t.classList.remove("hidden"),a("inspOffRange").disabled=!1,a("inspOffNum").disabled=!1,a("inspOffRange").value=String(Math.max(-.4,Math.min(.4,m))),ue(a("inspOffNum"),m,3),a("inspBlocked").checked=!!l.blocked,a("inspBlocked").disabled=!1}function Oe(){let e=a("spawnsList");e.innerHTML="";for(let t of i.spawns){let s=ne(i,t.x,t.y,t.layerId),l=s?s.elev:qe(t.x,t.y),c=s?.layerName?` \u2022 ${s.layerName}`:"",m=document.createElement("div");m.className=`spawn-row ${t.team}`,m.innerHTML=`
        <img src="./assets/portraits/${t.sprite}.png" alt="${It(t.name)}" />
        <div class="sr-meta">
          <strong>${It(t.name)}${t.isBoss?" \u{1F451}":""}</strong>
          <span>(${t.x}, ${t.y}) \u2022 Z${l}${c} \u2022 Salto ${t.jump} \u2022 ${t.facing}</span>
        </div>
        <button type="button" class="sr-del" title="Remover">\u2715</button>
      `,m.onclick=()=>{s?.layerId&&(H={layerId:s.layerId,x:t.x,y:t.y}),le()},m.querySelector(".sr-del").onclick=p=>{p.stopPropagation(),z(),i.spawns=i.spawns.filter(w=>w.id!==t.id),Oe(),fe(),$()},e.appendChild(m)}}function fe(){V(i);let e=La(i);a("valTiles").textContent=`${e.walkableTiles} tiles`,a("valFloors").textContent=`${Z().length} layer${Z().length===1?"":"s"}`,a("valRing").textContent=`${e.ringoutEdgeTiles} bordas`,a("valHeroes").textContent=`${e.heroCount} her\xF3is`,a("valEnemies").textContent=`${e.enemyCount} inimigos`,a("valBarrels").textContent=`${e.barrelCount} ${e.barrelCount===1?"barril":"barris"}`;let t=a("valStatus"),s=[...e.errors.map(l=>`\u26D4 ${l}`),...e.warnings.map(l=>`\u26A0 ${l}`)];s.length===0?(t.className="val-pill ok",t.textContent="\u2713 Mapa v\xE1lido",t.title="Sem erros ou avisos."):(t.className=e.errors.length>0?"val-pill err":"val-pill warn",t.textContent=`${e.errors.length>0?"\u26D4":"\u26A0"} ${s.length} aviso(s)`,t.title=s.join(`
`))}function oa(){let e=i.paintedBackdrop,t=Ae(e,G,re,se),s=P.axisSpan,l=we(0,0,0,e,t,!1,0),c=we(s,0,0,e,t,!1,0),m=we(0,s,0,e,t,!1,0),p=we(0,0,1,e,t,!1,0);return{origin:{x:l.sx,y:l.sy},x:{x:c.sx,y:c.sy},y:{x:m.sx,y:m.sy},z:{x:p.sx,y:p.sy}}}function Ja(e,t,s){let l=`${e},${t}`,c=(s?ve(s):void 0)??Y();if(k==="tile-add")return c.locked?(W(c.name),!1):c.tiles[l]?!1:(c.tiles[l]={x:e,y:t},!0);if(k==="tile-erase")return c.locked?(W(c.name),!1):c.tiles[l]?(delete c.tiles[l],xt(i,e,t,c.id),H?.layerId===c.id&&H.x===e&&H.y===t&&(H=null),!0):!1;if(k==="elev-up"){if(c.locked)return W(c.name),!1;let m=c.tiles[l];if(!m)return c.tiles[l]={x:e,y:t,elev:c.elev},!0;let p=Math.min(Tt,Q(c,m)+1);return p===Q(c,m)?!1:(m.elev=p,!0)}if(k==="elev-down"){if(c.locked)return W(c.name),!1;let m=c.tiles[l];if(!m)return!1;let p=Q(c,m);return p<=0?!1:(m.elev=p-1,!0)}if(k==="terr-stone"||k==="terr-grass"||k==="terr-sand"||k==="terr-water"){if(c.locked)return W(c.name),!1;c.tiles[l]||(c.tiles[l]={x:e,y:t});let m=c.tiles[l];return delete m.bridge,m.terrain=k==="terr-water"?"water":k==="terr-stone"?"stone":k==="terr-grass"?"grass":"sand",!0}if(k==="bridge-wood"||k==="bridge-stone")return c.locked?(W(c.name),!1):(c.tiles[l]||(c.tiles[l]={x:e,y:t}),c.tiles[l].bridge={axis:"y",style:k==="bridge-wood"?"wood":"stone"},!0);if(k==="stair")return c.locked?(W(c.name),!1):(c.tiles[l]||(c.tiles[l]={x:e,y:t}),c.tiles[l].stair=Xt,!0);if(k==="blocked")return c.locked?(W(c.name),!1):(c.tiles[l]||(c.tiles[l]={x:e,y:t}),c.tiles[l].blocked=!0,!0);if(k==="clear-meta"){if(c.locked)return W(c.name),!1;let m=c.tiles[l];return m?(m.blocked=!1,delete m.terrain,delete m.bridge,delete m.stair,!0):!1}if(k.startsWith("prop-"))return c.locked?(W(c.name),!1):k==="prop-erase"?xt(i,e,t,c.id):(c.tiles[l]||(c.tiles[l]={x:e,y:t}),Ta(i,e,t,c.id,k.replace("prop-","")),!0);if(k==="deploy-tile"||k==="deploy-erase"){if(!c.tiles[l]){if(k==="deploy-erase")return!1;c.tiles[l]={x:e,y:t}}i.deployTiles||(i.deployTiles=[]);let m=i.deployTiles.findIndex(p=>p.x===e&&p.y===t&&(!p.layerId||p.layerId===c.id));return k==="deploy-erase"?m<0?!1:(i.deployTiles.splice(m,1),!0):m>=0?!1:(i.deployTiles.push({x:e,y:t,layerId:c.id}),!0)}if(k==="spawn-erase"){let m=i.spawns.length;return i.spawns=i.spawns.filter(p=>!Ht(p,e,t,c.id)),Oe(),i.spawns.length!==m}return k.startsWith("spawn-")?c.locked?(W(c.name),!1):(c.tiles[l]||(c.tiles[l]={x:e,y:t}),Qa(k,e,t,c.id),Oe(),!0):!1}function Xa(e,t){let s=Y();if(s.locked){W(s.name);return}if(s.tiles[`${e},${t}`])return;let l=i.gridSize,c=[{x:e,y:t}],m=new Set([`${e},${t}`]),p=0;for(;c.length>0;){let w=c.shift(),I=`${w.x},${w.y}`;s.tiles[I]||(s.tiles[I]={x:w.x,y:w.y},p++);for(let[h,E]of[[1,0],[-1,0],[0,1],[0,-1]]){let C=w.x+h,T=w.y+E;if(C<0||T<0||C>=l||T>=l)continue;let x=`${C},${T}`;m.has(x)||s.tiles[x]||(m.add(x),c.push({x:C,y:T}))}}p>0&&j(`${p} tile(s) preenchidos em "${s.name}".`)}function ra(e,t,s,l){if(k==="tile-select"){let h=s!==void 0&&l!==void 0?at(s,l):null;if(h)H=h;else{let E=Y();H=E.tiles[`${e},${t}`]?{layerId:E.id,x:e,y:t}:null}le();return}if(k==="tile-fill"){Xa(e,t),_(),fe(),$();return}let c=k.startsWith("prop-")||k.startsWith("spawn-")||k.startsWith("deploy-"),m;if(c){if(ct==="active-layer")m=Y().id;else if(s!==void 0&&l!==void 0){let h=Bt(s,l);m=h.ref?.layerId??Y().id,h.ref&&(e=h.ref.x,t=h.ref.y)}}let w=k==="tile-add"||k==="tile-erase"||k==="elev-up"||k==="elev-down"||k.startsWith("terr-")||k.startsWith("bridge-")||k==="blocked"||k==="clear-meta"?na(e,t):[{x:e,y:t}],I=!1;for(let h of w)Ja(h.x,h.y,m)&&(I=!0);if(I){V(i),_(),le(),fe();let h=m?ve(m):Y(),E=h?.tiles[`${e},${t}`],C=E&&h?Q(h,E):qe(e,t);a("cursorCoord").textContent=`(${e}, ${t}) \u2022 ${C<0?"Vazio":`Z${C}`}`,$()}}function Ht(e,t,s,l){return e.x!==t||e.y!==s?!1:l?(ne(i,e.x,e.y,e.layerId)?.layerId??e.layerId)===l:!0}function Qa(e,t,s,l){let c={"spawn-h1":{id:"h1",name:"Cavaleiro Sagrado",lvl:1,team:"hero",role:"Guardi\xE3o \u2022 Luz",emblem:"\u{1F6E1}",emblemBg:"#0369a1",sprite:"knight",x:t,y:s,facing:je,maxHp:145,maxPa:3,maxPm:4,spd:13,jump:Math.max(1,Te),flying:!1,layerId:l,skills:["estocada","impacto","investida_solar","bastiao"],passiveId:"baluarte_juno",ultimateId:"egide_aurora"},"spawn-h2":{id:"h2",name:"Arqueiro Real",lvl:1,team:"hero",role:"Atirador \u2022 Vento",emblem:"\u{1F3F9}",emblemBg:"#15803d",sprite:"archer",x:t,y:s,facing:je,maxHp:105,maxPa:3,maxPm:4,spd:16,jump:Math.max(1,Te),flying:!1,layerId:l,skills:["flecha_alta","tiro_repulsor","chuva_flechas","salto_acrobatico"],passiveId:"olho_altitude",ultimateId:"tempestade_plumas"},"spawn-h3":{id:"h3",name:"Sacerdotisa",lvl:1,team:"hero",role:"Celeste \u2022 Luz",emblem:"\u271A",emblemBg:"#a16207",sprite:"priestess",x:t,y:s,facing:je,maxHp:100,maxPa:3,maxPm:4,spd:14,jump:Math.max(1,Te),flying:!1,layerId:l,skills:["onda_solar","luz_curativa","julgamento_juno","bencao_celeste"],passiveId:"aura_celestial",ultimateId:"halito_sol"},"spawn-h4":{id:"h4",name:"Gatuno",lvl:1,team:"hero",role:"Recruta \u2022 Emboscada",emblem:"\u{1F5E1}",emblemBg:"#0f766e",sprite:"thief",x:t,y:s,facing:je,maxHp:112,maxPa:3,maxPm:5,spd:18,jump:Math.max(2,Te),flying:!1,layerId:l,skills:["golpe_sombra","lanca_adaga","passo_fantasma"],passiveId:"instinto_ladino"},"spawn-h5":{id:"h5",name:"Mago",lvl:1,team:"hero",role:"Recruta \u2022 Arcano",emblem:"\u{1F52E}",emblemBg:"#3730a3",sprite:"mage",x:t,y:s,facing:je,maxHp:96,maxPa:3,maxPm:4,spd:13,jump:Math.max(1,Te),flying:!1,layerId:l,skills:["seta_ignea","rajada_arcana","escudo_runico"],passiveId:"manto_arcano"}};if(c[e]){i.spawns=i.spawns.filter(I=>I.id!==c[e].id&&!Ht(I,t,s,l)),i.spawns.push(c[e]);return}let p={"spawn-harpy-wind":{name:"Harpia Vento",sprite:"harpy-wind",role:"Voador \u2022 Vento",hp:82,bg:"#7e22ce",spd:12,skills:["garras","rajada_vento"],flying:!0,emblem:"\u{1FAB6}"},"spawn-harpy-claw":{name:"Harpia Garra",sprite:"harpy-claw",role:"Voador \u2022 Fera",hp:88,bg:"#9a3412",spd:15,skills:["garras","rajada_vento"],flying:!0,emblem:"\u{1FAB6}"},"spawn-harpy-storm":{name:"Harpia Tempestade",sprite:"harpy-storm",role:"Elite \u2022 Raio",hp:112,bg:"#1d4ed8",spd:16,skills:["raio_borrasca","garras"],flying:!0,emblem:"\u{1FAB6}"},"spawn-harpy-queen":{name:"Harpia Rainha",sprite:"harpy-queen",role:"Mini-Boss \u2022 Voador",hp:138,bg:"#991b1b",spd:10,skills:["rajada_real","garras"],flying:!0,emblem:"\u{1F451}",boss:!0},"spawn-stone-golem":{name:"Golem de Pedra",sprite:"stone-golem",role:"Terrestre \u2022 Tanque",hp:175,bg:"#475569",spd:8,skills:["esmagamento_sismico"],flying:!1,emblem:"\u{1FAA8}",atk:24,def:16,mdef:8,kbResist:1},"spawn-cloud-mage":{name:"Mago das Nuvens",sprite:"cloud-mage",role:"Flutuante \u2022 Raio",hp:96,bg:"#0284c7",spd:14,skills:["relampago_nuvem","rajada_vento"],flying:!0,emblem:"\u26A1",matk:26,def:7,mdef:14},"spawn-shield-warden":{name:"Sentinela Blindado",sprite:"shield-warden",role:"Elite \u2022 Escudo",hp:148,bg:"#991b1b",spd:10,skills:["investida_escudo","garras"],flying:!1,emblem:"\u{1F6E1}",atk:22,def:15,mdef:10,kbResist:1}}[e];if(!p)return;i.spawns=i.spawns.filter(I=>!Ht(I,t,s,l));let w=1;for(;i.spawns.some(I=>I.id===`e${w}`);)w++;i.spawns.push({id:`e${w}`,name:p.name,lvl:Qt,team:"enemy",role:p.role,emblem:Et||p.boss?"\u{1F451}":p.emblem??"\u{1FAB6}",emblemBg:p.bg,sprite:p.sprite,x:t,y:s,facing:je,maxHp:p.hp,maxPa:2,maxPm:p.sprite==="stone-golem"?2:3,spd:p.spd,jump:p.flying?Math.max(2,Te):Math.max(1,Te),flying:p.flying??!1,atk:p.atk,matk:p.matk,def:p.def,mdef:p.mdef,kbResist:p.kbResist,isBoss:Et||p.boss,layerId:l,skills:[...p.skills]})}function sa(e){let t=Math.max(4,Math.min(24,Math.floor(e)));if(t===i.gridSize)return;z();let s=c=>c.x>=0&&c.y>=0&&c.x<t&&c.y<t;i.gridSize=t;for(let c of Z()){let m={};for(let[p,w]of Object.entries(c.tiles))s(w)&&(m[p]=w);c.tiles=m}i.waterTiles=i.waterTiles.filter(s),i.stoneTiles=(i.stoneTiles??[]).filter(s),i.grassTiles=(i.grassTiles??[]).filter(s),i.sandTiles=(i.sandTiles??[]).filter(s),i.stairs=i.stairs.filter(s),i.bridges=i.bridges.filter(s),i.walls=i.walls.filter(s),i.vines=i.vines.filter(s),i.waterfallEdges=i.waterfallEdges.filter(s),i.blockedTiles=(i.blockedTiles??[]).filter(s),i.deployTiles=(i.deployTiles??[]).filter(s),i.spawns=i.spawns.filter(c=>s(c));let l={};for(let[c,m]of Object.entries(i.props)){let p=Ke(c);p&&p.x>=0&&p.y>=0&&p.x<t&&p.y<t&&(l[c]=m)}i.props=l,V(i),q(),$(),j(`Malha redimensionada para ${t}\xD7${t}.`)}async function Ct(){V(i),i.name=i.name.trim()||"Fase Customizada",i.id=i.id.toLowerCase().trim().replace(/[^a-z0-9_-]+/g,"-").replace(/^-+|-+$/g,"")||`fase-${Date.now().toString(36)}`;let e=await Ha(i);if(!e.ok)return j(e.error??"Erro ao salvar fase.",!0),!1;if(e.savedTo==="disk"){N=!0,K();let t=A.findIndex(s=>s.id===i.id);t>=0?A[t]=U(i):A.push(U(i)),M=`project:${i.id}`,He(M),Mt(),j(`\u{1F4BE} Salvo em assets/stages/${e.fileName}!`)}else M=`custom:${i.id}`,He(M),Mt(),j('\u{1F4BE} Salvo no navegador (rode "npm run dev" para gravar em assets/stages/).');return $(),b=!1,n?.onStageSaved?.(U(i),e.savedTo==="disk"),!0}function Pt(){let e=i.paintedBackdrop;f.clearRect(0,0,re,se);let t=20;for(let h=0;h<se;h+=t)for(let E=0;E<re;E+=t)f.fillStyle=(E/t+h/t)%2===0?"#182132":"#202b40",f.fillRect(E,h,t,t);if(P.showBg&&i.skyBackgroundUrl){let h=L.stageBgs[i.skyBackgroundUrl]??L.bg;if(h&&h.complete&&h.naturalWidth>0){let E=Math.max(re/h.naturalWidth,se/h.naturalHeight)*1.06,C=h.naturalWidth*E,T=h.naturalHeight*E;f.drawImage(h,(re-C)/2+G.panX*.08,(se-T)/2+G.panY*.06,C,T)}}let s=Ae(e,G,re,se),l=e.imageUrl?L.stageBgs[e.imageUrl]:null;l&&l.complete&&l.naturalWidth>0&&(f.save(),f.globalAlpha=e.floorOpacity??1,f.drawImage(l,s.x,s.y,s.w,s.h),f.restore());let c=i.gridSize,m=Z(),p=Y(),w=new Set;if(ee&&k!=="pan"&&k!=="tile-select"&&k!=="tile-fill"&&!k.startsWith("prop-")&&!k.startsWith("spawn-"))for(let h of na(ee.x,ee.y))w.add(`${h.x},${h.y}`);if(D==="tiles"&&P.ghostGrid){let h=p.offsetZ??0;f.save();for(let E=0;E<c;E++)for(let C=0;C<c;C++){let T=`${C},${E}`;if(p.tiles[T])continue;let x=Xe(C,E,p.elev,e,s,h);f.beginPath(),f.moveTo(x[0].x,x[0].y),f.lineTo(x[1].x,x[1].y),f.lineTo(x[2].x,x[2].y),f.lineTo(x[3].x,x[3].y),f.closePath(),w.has(T)?(f.fillStyle=Zt(ut(p),.28),f.fill(),f.strokeStyle=p.locked?"#fca5a5":"#fef08a",f.lineWidth=1.6,f.stroke()):(f.strokeStyle="rgba(220, 232, 248, 0.20)",f.lineWidth=.85,f.stroke())}f.restore()}let I=new Map;m.forEach((h,E)=>{if($t(h))for(let C of Object.values(h.tiles)){let T=C.x+C.y;I.has(T)||I.set(T,[]),I.get(T).push({layer:h,tile:C,layerIdx:E,score:aa(h,C,E)})}});for(let h=0;h<=(c-1)*2;h++){let E=I.get(h);if(E){E.sort((C,T)=>C.score-T.score);for(let C of E){let{layer:T,tile:x}=C,{x:O,y:B}=x,R=`${O},${B}`,X=Q(T,x),Ne=Be(T,x),te=Xe(O,B,X,e,s,Ne),de=we(O,B,X,e,s,!1,Ne),ce=ut(T),Ee=!!T.locked,oe=D==="tiles"&&P.dimInactive&&T.id!==p.id&&!P.soloFloor?.36:1,Le=x.blocked===!0,va=H?.layerId===T.id&&H.x===O&&H.y===B,yt=x.terrain,tn=yt==="water",xa=!!x.bridge,an=!!x.stair;if(P.skirts3D&&(X>0||Math.abs(Ne)>.01)){let ae=Math.min(26,12*G.zoom),Me=(me,ge,wa)=>{f.beginPath(),f.moveTo(me.x,me.y),f.lineTo(ge.x,ge.y),f.lineTo(ge.x,ge.y+ae),f.lineTo(me.x,me.y+ae),f.closePath(),f.fillStyle=wa,f.fill()};Me(te[3],te[2],`rgba(${Math.round(ce[0]*.58)}, ${Math.round(ce[1]*.58)}, ${Math.round(ce[2]*.58)}, ${.42*P.gridOpacity*oe})`),Me(te[2],te[1],`rgba(${Math.round(ce[0]*.34)}, ${Math.round(ce[1]*.34)}, ${Math.round(ce[2]*.34)}, ${.5*P.gridOpacity*oe})`)}if(vn(f,te,.14),P.elevColors){let ae=.32*P.gridOpacity*oe,Me=ce[0],me=ce[1],ge=ce[2];D==="terrain"&&(yt==="stone"&&(Me=203,me=213,ge=225,ae=.42*P.gridOpacity),yt==="grass"&&(Me=132,me=204,ge=22,ae=.42*P.gridOpacity),yt==="sand"&&(Me=234,me=197,ge=132,ae=.42*P.gridOpacity)),tn&&!xa&&(Me=56,me=189,ge=248,ae=.44*P.gridOpacity*oe),xa&&(Me=217,me=152,ge=78,ae=.44*P.gridOpacity*oe),Le&&(Me=239,me=68,ge=68,ae=.48*P.gridOpacity*oe),f.fillStyle=`rgba(${Me}, ${me}, ${ge}, ${ae})`,f.fill(),(i.deployTiles??[]).some(ht=>ht.x===O&&ht.y===B&&(!ht.layerId||ht.layerId===T.id))&&(f.fillStyle=`rgba(56, 189, 248, ${.42*P.gridOpacity*oe})`,f.fill(),f.strokeStyle=`rgba(125, 211, 252, ${.95*oe})`,f.lineWidth=2,f.stroke())}P.wireframe&&(f.save(),Ee&&D==="tiles"&&f.setLineDash([4,3]),f.strokeStyle=va?"#fef08a":Le?`rgba(254, 150, 150, ${.9*P.gridOpacity*oe})`:Ee&&D==="tiles"?`rgba(248, 250, 252, ${.58*P.gridOpacity})`:`rgba(255, 250, 224, ${.8*P.gridOpacity*oe})`,f.lineWidth=va?2.9:1.15,f.stroke(),f.restore());let nn=J?.layerId===T.id&&J.x===O&&J.y===B;if(w.has(R)&&T.id===p.id)f.fillStyle=Ee?"rgba(239, 68, 68, 0.34)":"rgba(255, 250, 200, 0.30)",f.fill(),f.strokeStyle=Ee?"#fca5a5":"#ffffff",f.lineWidth=2,f.stroke();else if(nn||ee?.x===O&&ee?.y===B&&D==="tiles"&&T.id===p.id){let ae=D==="entities";f.fillStyle=ae?"rgba(52, 211, 153, 0.34)":"rgba(255, 255, 220, 0.24)",f.fill(),f.strokeStyle=ae?"#6ee7b7":"#fef08a",f.lineWidth=2.6,f.stroke()}if(P.gridOpacity>.3&&de.tw>38){f.font="700 9.5px Inter, sans-serif",f.textAlign="center";let ae=Ee&&D==="tiles"?`\u{1F512}${X}`:Le?"BLK":an?`\u2195${X}`:Math.abs(x.offsetZ??0)>5e-4||x.elev!==void 0?`${X}*`:`${X}`;f.fillStyle=`rgba(10, 14, 24, ${.76*oe})`,f.fillText(ae,de.sx+.7,de.sy+3.7),f.fillStyle=Le?"#fecaca":`rgba(255, 253, 244, ${oe})`,f.fillText(ae,de.sx,de.sy+3)}}}if(P.showEntities){if(E)for(let T of E){let{layer:x,tile:O}=T,B=Ut(i.props,i,O.x,O.y,x.id);if(!B||!L.props[B.prop])continue;let R=Q(x,O),X=Be(x,O),Ne=L.props[B.prop],te=we(O.x,O.y,R,e,s,!1,X),de=te.tw*(B.prop==="pillar"?1:B.prop==="pillar-broken"?.9:.72),ce=D==="tiles"&&P.dimInactive&&x.id!==p.id&&!P.soloFloor;f.save(),ce&&(f.globalAlpha=.42),f.drawImage(Ne,te.sx-de/2,te.sy-de*.88+te.th*.14,de,de),f.restore()}let C=[];for(let T of i.spawns){if(T.x+T.y!==h)continue;let x=ne(i,T.x,T.y,T.layerId),O=x?.layerId?ve(x.layerId):void 0;if(O&&!$t(O))continue;let B=x?we(T.x,T.y,x.elev,e,s,!1,x.offsetZ):we(T.x,T.y,Math.max(0,qe(T.x,T.y)),e,s,!0);C.push({u:T,c:B,layer:O})}C.sort((T,x)=>T.c.sy-x.c.sy);for(let{u:T,c:x,layer:O}of C){let B=L.sprites[T.sprite];if(!B)continue;let R=x.tw*(T.isBoss?1.15:T.flying?1.06:.95),X=O&&D==="tiles"&&P.dimInactive&&O.id!==p.id&&!P.soloFloor;f.save(),X&&(f.globalAlpha=.42),f.fillStyle="rgba(16, 22, 36, 0.32)",f.beginPath(),f.ellipse(x.sx,x.sy+2,x.tw*.25,x.th*.2,0,0,Math.PI*2),f.fill(),f.drawImage(B,x.sx-R/2,x.sy-R*.88+x.th*.12-(T.flying?8*G.zoom:0),R,R),f.restore()}}}if(D==="entities"&&J&&(k.startsWith("prop-")||k.startsWith("spawn-"))&&k!=="prop-erase"&&k!=="spawn-erase"){let h=ve(J.layerId),E=h?.tiles[`${J.x},${J.y}`];if(h&&E){let C=Q(h,E),T=Be(h,E),x=we(E.x,E.y,C,e,s,!1,T);if(f.save(),f.globalAlpha=.62,k.startsWith("prop-")){let O=k.replace("prop-",""),B=L.props[O];if(B){let R=x.tw*(O==="pillar"?1:O==="pillar-broken"?.9:.72);f.drawImage(B,x.sx-R/2,x.sy-R*.88+x.th*.14,R,R)}}else{let O={"spawn-h1":"knight","spawn-h2":"archer","spawn-h3":"priestess","spawn-h4":"thief","spawn-h5":"mage","spawn-harpy-wind":"harpy-wind","spawn-harpy-claw":"harpy-claw","spawn-harpy-storm":"harpy-storm","spawn-harpy-queen":"harpy-queen","spawn-stone-golem":"stone-golem","spawn-cloud-mage":"cloud-mage","spawn-shield-warden":"shield-warden"},B=L.sprites[O[k]];if(B){let R=x.tw*1;f.drawImage(B,x.sx-R/2,x.sy-R*.88+x.th*.12,R,R)}}f.restore()}}if(P.showHandles){let h=oa(),E=[[h.origin,h.x,"#f87171"],[h.origin,h.y,"#60a5fa"],[h.origin,h.z,"#4ade80"]];f.save();for(let[T,x,O]of E)f.strokeStyle=O,f.lineWidth=2.6,f.beginPath(),f.moveTo(T.x,T.y),f.lineTo(x.x,x.y),f.stroke();let C=[["origin","#facc15","O"],["x","#ef4444","X"],["y","#3b82f6","Y"],["z","#22c55e","Z"]];for(let[T,x,O]of C){let B=h[T];f.fillStyle=x,f.strokeStyle="#0f172a",f.lineWidth=2.5,f.beginPath(),f.arc(B.x,B.y,11.5,0,Math.PI*2),f.fill(),f.stroke(),f.font="800 11px Inter, sans-serif",f.textAlign="center",f.fillStyle="#0f172a",f.fillText(O,B.x,B.y+4)}f.restore()}g&&!u&&(y=requestAnimationFrame(Pt))}function ze(e){k=e,d(".tool-btn").forEach(s=>{s.classList.toggle("active",s.dataset.tool===e)});let t={"spawn-h1":1,"spawn-h2":2,"spawn-h3":1,"spawn-h4":2,"spawn-h5":1,"spawn-harpy-wind":2,"spawn-harpy-claw":2,"spawn-harpy-storm":2,"spawn-harpy-queen":2,"spawn-stone-golem":1,"spawn-cloud-mage":2,"spawn-shield-warden":1};if(t[e]!==void 0){Te=t[e];let s=o.querySelector("#spawnJump");s&&(s.value=String(Te))}}function ft(e){he=e,d("[data-brush-size]").forEach(s=>{s.classList.toggle("active",Number(s.dataset.brushSize)===e)});let t=`${e}\xD7${e}${e>=3&&ke==="diamond"?" \u25C6":""}`;a("brushBadge").textContent=t,a("terrainBrushBadge").textContent=t}function ot(e){D=e,d(".tab-btn").forEach(s=>s.classList.toggle("active",s.dataset.tab===e)),d(".tab-panel").forEach(s=>s.classList.toggle("hidden",s.id!==`panel-${e}`)),P.showHandles=e==="calibrate",a("togHandles").checked=P.showHandles,a("canvasModeBadge").textContent=xn[e];let t=wn[e];t&&ze(t),e==="calibrate"&&(nt(),Ce()),e==="tiles"&&_()}d(".tab-btn").forEach(e=>{e.onclick=()=>ot(e.dataset.tab)}),d(".tool-btn").forEach(e=>{e.onclick=()=>ze(e.dataset.tool)}),d("[data-brush-size]").forEach(e=>{e.onclick=()=>ft(Number(e.dataset.brushSize))}),d("[data-brush-shape]").forEach(e=>{e.onclick=()=>{ke=e.dataset.brushShape,d("[data-brush-shape]").forEach(t=>t.classList.toggle("active",t===e)),ft(he)}}),a("stagePicker").onchange=async e=>{let t=e.target.value;if(z(),t==="draft")i=U(St()??xe[0]);else if(t.startsWith("project:")){let s=t.slice(8),l=A.find(c=>c.id===s);l&&(i=U(l))}else if(t.startsWith("builtin:"))i=U(xe[Number(t.slice(8))]);else if(t.startsWith("custom:")){let s=t.slice(7),l=Ue().find(c=>c.id===s);l&&(i=U(l))}M=t,He(t),H=null,Se(i),F=i.layers[i.layers.length-1]?.id??i.layers[0].id,await ie(),q(),$(),b=!1,j(`Carregado: ${i.name}`)},a("newStageBtn").onclick=async()=>{z(),i=wt(10),Se(i),M="draft",He("draft"),H=null,F=i.layers[0].id,await ie(),q(),$(),j("Nova fase em branco criada!")},a("saveStageBtn").onclick=()=>{Ct()},a("delStageBtn").onclick=async()=>{if(!M.startsWith("project:")&&!M.startsWith("custom:"))return;let e=M.slice(M.indexOf(":")+1);if(!pt){pt=!0,j(`Clique novamente na lixeira para excluir "${i.name}".`),window.setTimeout(()=>{pt=!1},3e3);return}pt=!1,await Ca(e),A=A.filter(s=>s.id!==e);let t=Ue().filter(s=>s.id!==e);localStorage.setItem(vt,JSON.stringify(t)),n?.onStageDeleted?.(e),A.length>0?(i=U(A[0]),M=`project:${A[0].id}`):(i=U(xe[0]),M="builtin:0"),Se(i),He(M),F=i.layers[i.layers.length-1]?.id??i.layers[0].id,await ie(),q(),b=!1,j("Fase salva removida.")};let ia=()=>{let e=Ve.pop();e&&(ye.push(JSON.stringify(i)),i=JSON.parse(e),Se(i),q(),$())},la=()=>{let e=ye.pop();e&&(Ve.push(JSON.stringify(i)),i=JSON.parse(e),Se(i),q(),$())};a("undoBtn").onclick=ia,a("redoBtn").onclick=la,a("exportJsonBtn").onclick=()=>{V(i),$a(Yt(i)),j(`JSON exportado: ${i.id}.json`)},a("copyTsBtn").onclick=async()=>{V(i);try{await navigator.clipboard.writeText(Ma(Yt(i))),j("TypeScript copiado!")}catch{j("N\xE3o foi poss\xEDvel copiar \u2014 use Exportar.",!0)}},a("importJsonBtn").onclick=()=>{let e=a("importJsonInput");e.value="",e.click()},a("importJsonInput").onchange=async e=>{let t=e.target,s=t.files?.[0];if(t.value="",!s)return;let l=Fe(await s.text());if(!l.stage){j(l.error??"JSON inv\xE1lido.",!0);return}z(),i=l.stage,Se(i),F=i.layers[0].id,M="draft",He("draft"),await ie(),q(),$(),j(`Fase importada: ${i.name}`)};let da=e=>{V(i);let t=Yt(i),s=Vt(t);if(st(t),!s.ok){j(s.error??"Erro ao salvar rascunho.",!0);return}if(n?.onTestStage){n.onTestStage(t,e);return}window.location.href=e?"./index.html?stage=draft&fury=100":"./index.html?stage=draft"};a("saveAndTestBtn").onclick=()=>da(!1),a("saveAndTestFuryBtn").onclick=()=>da(!0);let ca=o.querySelector("#editorBackBtn");ca&&(ca.onclick=()=>{n?.onBack?.()});let pa=o.querySelector("#sendToFlowBtn");pa&&(pa.onclick=async()=>{if(b){if(!await Ct())return}else V(i);n?.onOpenCampaignFlow?.(U(i))}),a("clearDeployTilesBtn").onclick=()=>{z(),i.deployTiles=[],$(),j("Tiles azuis de respawn limpos.")},a("bgUploadBtn").onclick=()=>a("bgFileInput").click(),a("bgFileInput").onchange=async e=>{let t=e.target.files?.[0];if(!t)return;let{dataUrl:s}=await Za(t,1600,!1);z(),i.skyBackgroundUrl=s,await ie(),q(),$(),j("Fundo em tela inteira carregado!")},a("bgPresetBtn").onclick=async()=>{z();let e=["./assets/bg/sky-clouds-juno.jpg","./assets/bg/sky-breezy-juno.jpg","./assets/bg/sky-sunset-juno.jpg"],t=e.indexOf(i.skyBackgroundUrl??""),s=e[(t+1)%e.length];i.skyBackgroundUrl=s,await ie(),q(),$(),j(["C\xE9u: Manh\xE3 Solar","C\xE9u: Ventos Nublados","C\xE9u: P\xF4r do Sol"][(t+1)%e.length])},a("bgUrlInp").onchange=async e=>{let t=e.target.value.trim();if(t==="(upload local)")return;z(),i.skyBackgroundUrl=t,await ie();let s=a("bgThumb");t?(s.src=t,s.style.visibility="visible"):(s.removeAttribute("src"),s.style.visibility="hidden"),$()},a("floorUploadBtn").onclick=()=>a("floorFileInput").click(),a("floorFileInput").onchange=async e=>{let t=e.target.files?.[0];if(!t)return;let{dataUrl:s,aspect:l}=await Za(t,1500,!0);z(),i.paintedBackdrop.imageUrl=s,i.paintedBackdrop.imageAspect=l,i.paintedBackdrop.fitMode="contain",await ie(),q(),$(),j("PNG / Imagem do ch\xE3o carregada!")},a("floorPresetBtn").onclick=async()=>{z();let e=[{url:"./assets/bg/stage1-penhasco-clean.jpg",label:"Fase 1: Penhasco das Harpias"},{url:"./assets/bg/stage2-ponte-clean.jpg",label:"Fase 2: Ponte dos Ventos"},{url:"./assets/bg/stage3-altar-clean.jpg",label:"Fase 3: Altar do C\xE9u Partido"}],t=e.findIndex(l=>l.url===i.paintedBackdrop.imageUrl),s=e[(t+1)%e.length];i.paintedBackdrop.imageUrl=s.url,i.paintedBackdrop.imageAspect=16/9,i.paintedBackdrop.fitMode="cover",await ie(),q(),$(),j(s.label)},a("floorClearBtn").onclick=()=>{z(),i.paintedBackdrop.imageUrl="",q(),$(),j("Imagem do ch\xE3o removida (modo grade pura).")},a("floorUrlInp").onchange=async e=>{let t=e.target.value.trim();if(t==="(upload local)")return;z(),i.paintedBackdrop.imageUrl=t,await ie();let s=t?L.stageBgs[t]:null;s&&s.naturalWidth>0&&s.naturalHeight>0&&(i.paintedBackdrop.imageAspect=s.naturalWidth/s.naturalHeight);let l=a("floorThumb");t?(l.src=t,l.style.visibility="visible"):(l.removeAttribute("src"),l.style.visibility="hidden"),Ie(),$()},a("floorFit").onchange=e=>{i.paintedBackdrop.fitMode=e.target.value,Ie(),$()};let mt=(e,t,s,l,c)=>{let m=a(e),p=a(t),w=Number(m.min),I=Number(m.max);m.oninput=()=>{let h=Number(m.value);i.paintedBackdrop[s]=h,ue(p,h*l,c),Ie(),$()},p.oninput=()=>{let h=Number(p.value);if(!Number.isFinite(h))return;let E=Math.max(w,Math.min(I,h/l));i.paintedBackdrop[s]=E,m.value=String(E),Ie(),$()}};mt("floorScale","floorScaleNum","floorScale",100,1),mt("floorOffX","floorOffXNum","floorOffsetX",1,3),mt("floorOffY","floorOffYNum","floorOffsetY",1,3),mt("floorOpacity","floorOpacityNum","floorOpacity",100,0),a("metaName").oninput=e=>{i.name=e.target.value,$()},a("metaSub").oninput=e=>{i.subtitle=e.target.value,$()},a("metaId").oninput=e=>{i.id=e.target.value.trim()||"custom-stage",$()},a("metaTheme").onchange=e=>{i.theme=e.target.value,$()},a("metaTurnLimit").onchange=e=>{i.turnLimit=Math.max(5,Number(e.target.value)||15),$()},a("metaMaxDeploy").onchange=e=>{i.maxDeploy=Math.max(1,Math.min(6,Number(e.target.value)||3)),$()},a("axisSpanSel").onchange=e=>{P.axisSpan=Number(e.target.value)||4},a("calStepSel").onchange=e=>{Qe=Number(e.target.value)||.001},a("snapIsoBtn").onclick=()=>{z();let e=i.paintedBackdrop,t=Math.max(.015,Math.abs(e.vxU));e.vxU=t,e.vxV=t*.5,e.vyU=-t,e.vyV=t*.5,nt(),$(),j("Eixos alinhados em propor\xE7\xE3o isom\xE9trica 2:1 exata!")},a("copyCalBtn").onclick=async()=>{let e=i.paintedBackdrop,t=JSON.stringify({originU:e.originU,originV:e.originV,vxU:e.vxU,vxV:e.vxV,vyU:e.vyU,vyV:e.vyV,dzV:e.dzV,imageAspect:e.imageAspect,floorScale:e.floorScale,floorOffsetX:e.floorOffsetX,floorOffsetY:e.floorOffsetY},null,2);ta=t;try{await navigator.clipboard.writeText(t)}catch{}j("Calibra\xE7\xE3o copiada!")},a("pasteCalBtn").onclick=async()=>{let e=ta;try{e=await navigator.clipboard.readText()||e}catch{}if(!e){j("Nenhuma calibra\xE7\xE3o copiada.",!0);return}try{let t=JSON.parse(e);z();for(let s of Kt)typeof t[s.key]=="number"&&(i.paintedBackdrop[s.key]=t[s.key]);q(),$(),j("Calibra\xE7\xE3o colada!")}catch{j("Formato inv\xE1lido.",!0)}},a("resetCalBtn").onclick=()=>{z(),Object.assign(i.paintedBackdrop,{originU:.5,originV:.25,vxU:.04,vxV:.028,vyU:-.04,vyV:.028,dzV:-.075}),q(),$()},a("resetAllElevOffBtn").onclick=()=>{z();for(let e of Z())e.offsetZ=0;Ce(),_(),$()};let Ge=e=>{if(!H||!Number.isFinite(e))return;let t=ve(H.layerId),s=t?.tiles[`${H.x},${H.y}`];if(!(!t||!s)){if(t.locked){W(t.name);return}Math.abs(e)<4e-4?delete s.offsetZ:s.offsetZ=e,V(i),le(),$()}};a("calSelTileOff").oninput=e=>Ge(Number(e.target.value)),a("calSelTileOffNum").oninput=e=>Ge(Number(e.target.value)),a("inspOffRange").oninput=e=>Ge(Number(e.target.value)),a("inspOffNum").oninput=e=>Ge(Number(e.target.value)),a("calSelTileReset").onclick=()=>Ge(0),a("inspResetOff").onclick=()=>Ge(0),a("clearAllTileOffBtn").onclick=()=>{z();for(let e of Z())for(let t of Object.values(e.tiles))delete t.offsetZ;V(i),le(),$(),j("Offsets individuais zerados.")},a("inspActivateLayerBtn").onclick=()=>{H&&(F=H.layerId,_(),le())},a("inspElevUp").onclick=()=>{if(!H)return;let e=ve(H.layerId),t=e?.tiles[`${H.x},${H.y}`];if(!(!e||!t)){if(e.locked){W(e.name);return}z(),t.elev=Math.min(Tt,Q(e,t)+1),V(i),_(),le(),fe(),$()}},a("inspElevDown").onclick=()=>{if(!H)return;let e=ve(H.layerId),t=e?.tiles[`${H.x},${H.y}`];if(!(!e||!t)){if(e.locked){W(e.name);return}z(),t.elev=Math.max(0,Q(e,t)-1),V(i),_(),le(),fe(),$()}},a("inspAbyss").onclick=()=>{if(!H)return;let e=ve(H.layerId);if(e){if(e.locked){W(e.name);return}z(),delete e.tiles[`${H.x},${H.y}`],xt(i,H.x,H.y,e.id),H=null,V(i),_(),le(),fe(),$()}},a("inspBlocked").onchange=e=>{if(!H)return;let t=ve(H.layerId),s=t?.tiles[`${H.x},${H.y}`];if(!t||!s)return;if(t.locked){W(t.name);return}let l=e.target.checked;z(),s.blocked=l,V(i),fe(),$()},a("applyGridSizeBtn").onclick=()=>sa(Number(a("gridSizeInput").value)||10),d("[data-grid-preset]").forEach(e=>{e.onclick=()=>sa(Number(e.dataset.gridPreset))}),a("makeIslandBtn").onclick=()=>{let e=Y();if(e.locked){W(e.name);return}z(),e.tiles={};let t=i.gridSize;for(let s=0;s<t;s++)for(let l=0;l<t;l++)l===0||s===0||l===t-1||s===t-1||(e.tiles[`${l},${s}`]={x:l,y:s});V(i),q(),$(),j(`Ilha base gerada em "${e.name}"!`)},a("clearAllTilesBtn").onclick=()=>{z();for(let e of Z())if(!e.locked){e.tiles={};for(let t of Object.keys(i.props))Ke(t)?.layerId===e.id&&delete i.props[t]}H=null,V(i),q(),$(),j("Tiles das layers destravadas limpos.")},a("addFloorBtn").onclick=()=>{let e=Z();if(e.length>Tt){j(`Limite m\xE1ximo de ${Tt+1} andares.`,!0);return}z();let t=e.length,s=Ea(t,e,`Andar ${t}`);e.push(s),rt(i),F=s.id,_(),Ce(),fe(),$(),j(`Nova layer "${s.name}" criada no Andar Z${s.elev}!`)},a("showAllFloorsBtn").onclick=()=>{for(let e of Z())e.visible=!0;P.soloFloor=!1,a("togSoloFloor").checked=!1,_()},a("unlockAllFloorsBtn").onclick=()=>{for(let e of Z())e.locked=!1;_()},a("togSoloFloor").onchange=e=>{P.soloFloor=e.target.checked,_()},a("togDimInactive").onchange=e=>{P.dimInactive=e.target.checked},a("togGhostGrid").onchange=e=>{P.ghostGrid=e.target.checked},a("activeLayerElevNum").onchange=e=>{let t=Z(),s=Y(),l=Math.max(0,Math.min(t.length-1,Math.floor(Number(e.target.value)||0))),c=t.indexOf(s);if(c===l||c<0)return;z();let[m]=t.splice(c,1);t.splice(l,0,m),rt(i),F=m.id,_(),Ce(),Oe(),fe(),$(),j(`"${m.name}" movida para o Andar Z${m.elev}!`)},a("activeLayerZNum").oninput=e=>{let t=Number(e.target.value);Number.isFinite(t)&&(Y().offsetZ=t,V(i),Ce(),$())},a("fillActiveFloorBtn").onclick=()=>{let e=Y();if(e.locked){W(e.name);return}z();for(let t=0;t<i.gridSize;t++)for(let s=0;s<i.gridSize;s++)e.tiles[`${s},${t}`]={x:s,y:t};V(i),q(),$(),j(`Malha preenchida em "${e.name}".`)},a("clearActiveFloorBtn").onclick=()=>{let e=Y();if(e.locked){W(e.name);return}z();let t=Object.keys(e.tiles).length;e.tiles={};for(let s of Object.keys(i.props))Ke(s)?.layerId===e.id&&delete i.props[s];H?.layerId===e.id&&(H=null),V(i),q(),$(),j(`${t} tile(s) removidos de "${e.name}".`)},a("stairDir").onchange=e=>{Xt=e.target.value},a("spawnFacing").onchange=e=>{je=e.target.value},a("spawnLvl").onchange=e=>{Qt=Math.max(1,Number(e.target.value)||1)},a("spawnJump").onchange=e=>{Te=Math.max(1,Math.min(6,Number(e.target.value)||1))},a("spawnBoss").onchange=e=>{Et=e.target.checked},a("entPlacementMode").onchange=e=>{ct=e.target.value,_()};let Pe="all",At="",ua=e=>e.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");function gt(){let e=ua(At.trim()),t=0;d("#entToolGrid .tool-btn").forEach(s=>{if(s.dataset.spawnKeep==="1"){s.classList.remove("hidden");return}let l=Pe==="all"||Pe==="hero"&&s.dataset.spawnTeam==="hero"||Pe==="enemy"&&s.dataset.spawnTeam==="enemy"||Pe==="ground"&&s.dataset.spawnMove==="ground"||Pe==="flying"&&s.dataset.spawnMove==="flying"||Pe==="boss"&&(s.dataset.spawnBoss==="boss"||s.dataset.spawnBoss==="elite"),c=ua(`${s.textContent??""} ${s.dataset.spawnKeywords??""}`),m=l&&(!e||c.includes(e));s.classList.toggle("hidden",!m),m&&t++}),a("entFilterEmpty").classList.toggle("hidden",t>0)}let jt=a("entSearchInp");jt.oninput=()=>{At=jt.value,gt()},a("entSearchClear").onclick=()=>{At="",jt.value="",Pe="all",d("[data-ent-filter]").forEach(e=>{e.classList.toggle("active",e.dataset.entFilter==="all")}),gt()},d("[data-ent-filter]").forEach(e=>{e.onclick=()=>{Pe=e.dataset.entFilter||"all",d("[data-ent-filter]").forEach(t=>{t.classList.toggle("active",t===e)}),gt()}}),gt(),a("togWire").onchange=e=>{P.wireframe=e.target.checked},a("togColors").onchange=e=>{P.elevColors=e.target.checked},a("togSkirts").onchange=e=>{P.skirts3D=e.target.checked},a("togBg").onchange=e=>{P.showBg=e.target.checked},a("togEnt").onchange=e=>{P.showEntities=e.target.checked},a("togHandles").onchange=e=>{P.showHandles=e.target.checked},a("gridOpacity").oninput=e=>{P.gridOpacity=Number(e.target.value)},a("resetCamBtn").onclick=()=>{G.zoom=1,G.panX=0,G.panY=0,Ie()};let Re=null,Ot=!1,zt=!1,bt="",Rt=0,Nt=0,Dt=!1,fa=e=>{let t=S.getBoundingClientRect();return{x:e.clientX-t.left,y:e.clientY-t.top}};S.addEventListener("contextmenu",e=>e.preventDefault()),S.addEventListener("pointerdown",e=>{let t=fa(e);if(Rt=t.x,Nt=t.y,e.button===1||e.button===2||Dt||k==="pan"){Ot=!0;return}if(P.showHandles){let l=oa();for(let c of["origin","x","y","z"])if(Math.hypot(t.x-l[c].x,t.y-l[c].y)<=15){z(),Re=c;return}}let s=Bt(t.x,t.y);if(!s.coord){k==="tile-select"&&(H=null,le());return}k!=="tile-select"&&z(),zt=k!=="tile-fill"&&k!=="tile-select",bt=pe(s.coord.x,s.coord.y,s.ref?.layerId??Y().id),ra(s.coord.x,s.coord.y,t.x,t.y)}),S.addEventListener("pointermove",e=>{let t=fa(e),s=i.paintedBackdrop,l=Ae(s,G,re,se);if(Ot){G.panX+=t.x-Rt,G.panY+=t.y-Nt,Rt=t.x,Nt=t.y;return}if(Re){let m=(t.x-l.x)/l.w,p=(t.y-l.y)/l.h,w=P.axisSpan;Re==="origin"?(s.originU=m,s.originV=p):Re==="x"?(s.vxU=(m-s.originU)/w,s.vxV=(p-s.originV)/w):Re==="y"?(s.vyU=(m-s.originU)/w,s.vyV=(p-s.originV)/w):Re==="z"&&(s.dzV=Math.min(-.005,p-s.originV)),nt(),$();return}let c=Bt(t.x,t.y);if(ee=c.coord,J=c.ref,J){let m=ve(J.layerId),p=m?.tiles[`${J.x},${J.y}`],w=m&&p?Q(m,p):qe(J.x,J.y);a("cursorCoord").textContent=`(${J.x}, ${J.y}) \u2022 Z${w} \u2022 ${m?.name??""}`}else if(ee){let m=qe(ee.x,ee.y);a("cursorCoord").textContent=`(${ee.x}, ${ee.y}) \u2022 ${m<0?"Vazio":`Z${m}`}`}else a("cursorCoord").textContent="\u2014";if(zt&&ee&&!k.startsWith("spawn-")&&k!=="elev-up"&&k!=="elev-down"){let m=pe(ee.x,ee.y,J?.layerId??Y().id);m!==bt&&(bt=m,ra(ee.x,ee.y,t.x,t.y))}});let ma=()=>{Ot=!1,Re=null,zt=!1,bt=""};window.addEventListener("pointerup",ma),S.addEventListener("wheel",e=>{e.preventDefault(),G.zoom=Math.max(.45,Math.min(2.8,G.zoom-e.deltaY*.001)),Ie()},{passive:!1});let ga=e=>{if(!g||u)return;let t=e.key.toLowerCase();if((e.ctrlKey||e.metaKey)&&t==="s"){e.preventDefault(),Ct();return}let s=e.target?.tagName;if(!(s==="INPUT"||s==="SELECT"||s==="TEXTAREA")){if(e.code==="Space"){Dt=!0;return}if((e.ctrlKey||e.metaKey)&&t==="z")e.preventDefault(),ia();else if((e.ctrlKey||e.metaKey)&&t==="y")e.preventDefault(),la();else if(t==="b")D!=="tiles"&&ot("tiles"),ze("tile-add");else if(t==="e")D!=="tiles"&&ot("tiles"),ze("tile-erase");else if(t==="g")D!=="tiles"&&ot("tiles"),ze("tile-fill");else if(t==="s")ze("tile-select");else if(t==="v")ze("pan");else if(e.key==="["){let l=[1,2,3,5];ft(l[Math.max(0,l.indexOf(he)-1)])}else if(e.key==="]"){let l=[1,2,3,5];ft(l[Math.min(l.length-1,l.indexOf(he)+1)])}}},ba=e=>{e.code==="Space"&&(Dt=!1)},ya=()=>{g&&!u&&(We(),Ie())};window.addEventListener("keydown",ga),window.addEventListener("keyup",ba),window.addEventListener("resize",ya);async function ha(e){let t=await Wt();A=t.stages,N=t.diskAvailable,K();let s=A.find(m=>m.id===e),l=Ue().find(m=>m.id===e),c=xe.findIndex(m=>m.id===e);if(s)i=U(s),M=`project:${s.id}`;else if(c>=0)i=U(xe[c]),M=`builtin:${c}`;else if(l)i=U(l),M=`custom:${l.id}`;else return;He(M),H=null,Se(i),F=i.layers[i.layers.length-1]?.id??i.layers[0].id,await ie(),q(),b=!1,We()}async function en(){i=wt(10),Se(i),M="draft",He("draft"),H=null,F=i.layers[0].id,await ie(),q(),$(),We(),j("Nova fase em branco criada!")}return n?.startBlank?(i=wt(10),Se(i),M="draft",F=i.layers[0].id):n?.initialStageId&&await ha(n.initialStageId),Ka(),await ie(),We(),q(),ot("images"),b=!!n?.startBlank,y=requestAnimationFrame(Pt),{loadStageById:ha,createBlankStageNow:en,setVisible(e){g=e,e&&!u?(We(),cancelAnimationFrame(y),y=requestAnimationFrame(Pt)):cancelAnimationFrame(y)},resizeCanvas(){We(),Ie()},dispose(){u=!0,cancelAnimationFrame(y),window.removeEventListener("pointerup",ma),window.removeEventListener("keydown",ga),window.removeEventListener("keyup",ba),window.removeEventListener("resize",ya)}}}typeof document<"u"&&!document.getElementById("gameCanvas")&&window.addEventListener("DOMContentLoaded",()=>{document.body.id=document.body.id||"junoStandaloneEditorRoot",Sn({root:document.body,hostId:document.body.id})});})();
