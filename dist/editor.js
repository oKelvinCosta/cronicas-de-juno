"use strict";(()=>{var qa=Object.defineProperty;var Wa=(a,o,t)=>o in a?qa(a,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[o]=t;var Te=(a,o,t)=>Wa(a,typeof o!="symbol"?o+"":o,t);var ta="cronicas-de-juno-editor-draft-v1",Dt="cronicas-de-juno-custom-stages-v1",na="cronicas-de-juno-editor-selected-v1";function dt(a){return Array.isArray(a.layers)&&a.layers.length>0}function de(a,o,t){return t?`${t}:${a},${o}`:`${a},${o}`}function ct(a){let o=a.lastIndexOf(":"),r=(o>=0?a.slice(o+1):a).split(",");if(r.length!==2)return null;let d=Number(r[0]),c=Number(r[1]);return!Number.isFinite(d)||!Number.isFinite(c)?null:o>=0?{layerId:a.slice(0,o),x:d,y:c}:{x:d,y:c}}function te(a,o){return o.elev??a.elev}function Pe(a,o){return(a.offsetZ??0)+(o.offsetZ??0)}function lt(a,o,t,r){let d=Math.abs(t??-.075)||.075;return a-o/d+r*1e-4}function Je(a,o,t,r){let d=a.gridSize;if(o<0||t<0||o>=d||t>=d)return[];let c=`${o},${t}`,u=!!a.blockedTiles?.some(m=>m.x===o&&m.y===t);if(dt(a)){let m=[],j=a.paintedBackdrop?.dzV;if(a.layers.forEach((T,v)=>{let F=T.tiles?.[c];if(!F)return;let H=Math.max(0,Math.round(te(T,F))),s=Pe(T,F);m.push({x:o,y:t,layerId:T.id,layerName:T.name,layerIdx:v,elev:H,offsetZ:s,score:lt(H,s,j,v),blocked:F.blocked===!0,terrain:F.terrain,bridge:F.bridge,stair:F.stair})}),m.length>1&&m.sort((T,v)=>T.score-v.score),m.length>0&&u){let T=m[m.length-1],F=a.layers[T.layerIdx]?.tiles?.[c];F&&F.blocked===void 0&&(T.blocked=!0)}return m}let y=(r??a.elevMap)[t]?.[o]??-1;if(y<0)return[];let k=a.paintedBackdrop,I=k?(k.elevOffsets?.[y]??0)+(k.tileHeightOffsets?.[c]??0):0;return[{x:o,y:t,layerId:"",layerName:a.floorNames?.[y]?.trim()||`Andar ${y}`,layerIdx:0,elev:y,offsetZ:I,score:lt(y,I,k?.dzV,0),blocked:u}]}function Ga(a,o){let t=a.gridSize,r=[];if(dt(a)){let d=new Set((a.blockedTiles??[]).map(b=>`${b.x},${b.y}`)),c=a.paintedBackdrop?.dzV,u=new Map;if(a.layers.forEach((b,y)=>{if(b.tiles)for(let k of Object.values(b.tiles)){let{x:I,y:m}=k;if(I<0||m<0||I>=t||m>=t)continue;let j=Math.max(0,Math.round(te(b,k))),T=Pe(b,k),v={x:I,y:m,layerId:b.id,layerName:b.name,layerIdx:y,elev:j,offsetZ:T,score:lt(j,T,c,y),blocked:k.blocked===!0,terrain:k.terrain,bridge:k.bridge,stair:k.stair};r.push(v);let F=`${I},${m}`,H=u.get(F);(!H||v.score>=H.score)&&u.set(F,v)}}),d.size>0)for(let b of d){let y=u.get(b);if(!y)continue;let k=a.layers[y.layerIdx]?.tiles?.[b];k&&k.blocked===void 0&&(y.blocked=!0)}return r}for(let d=0;d<t;d++)for(let c=0;c<t;c++){let u=Je(a,c,d,o);u.length>0&&r.push(u[0])}return r}function ie(a,o,t,r,d){let c=Je(a,o,t,d);if(c.length===0)return null;if(r){let u=c.find(b=>b.layerId===r);if(u)return u}return c[c.length-1]}function bn(a,o,t,r,d){if(dt(o)){let b=d||ie(o,t,r)?.layerId;if(b){let m=de(t,r,b),j=a[m];if(j)return{key:m,prop:j}}let y=`${t},${r}`,k=a[y];if(!k)return null;if(!b)return{key:y,prop:k};let I=ie(o,t,r);return I&&I.layerId===b?{key:y,prop:k}:null}let c=`${t},${r}`,u=a[c];return u?{key:c,prop:u}:null}function aa(a,o,t,r,d){let c=`${o},${t}`;if(dt(a)){if(a.props[c]){let u=ie(a,o,t);if(u){if(u.layerId!==r){let b=de(o,t,u.layerId);a.props[b]||(a.props[b]=a.props[c])}delete a.props[c]}}a.props[de(o,t,r)]=d}else a.props[c]=d}function Rt(a,o,t,r){let d=`${o},${t}`;if(dt(a)){let c=de(o,t,r);if(a.props[c])return delete a.props[c],!0;if(a.props[d]){let u=ie(a,o,t);if(u&&u.layerId===r)return delete a.props[d],!0}return!1}return a.props[d]?(delete a.props[d],!0):!1}function oa(a){let o=pt(a),t=new Set,r=new Map;for(let u=0;u<o.length;u++){let b=o[u],y=b.id&&b.id.trim()?b.id.trim():`layer-${u}`,k=y,I=1;for(;t.has(k);)k=`${y}-${I++}`;k!==b.id&&(r.set(b.id,k),b.id=k),t.add(k)}if(r.size>0)for(let u of a.spawns)u.layerId&&r.has(u.layerId)&&(u.layerId=r.get(u.layerId));let d={};for(let[u,b]of Object.entries(a.props??{})){let y=ct(u);if(!y){d[u]=b;continue}if(y.layerId){let k=r.get(y.layerId)??y.layerId;d[de(y.x,y.y,k)]=b}else{let k=ie(a,y.x,y.y);if(k?.layerId){let I=de(y.x,y.y,k.layerId);d[I]||(d[I]=b)}else d[u]=b}}a.props=d;for(let u of a.blockedTiles??[]){let b=ie(a,u.x,u.y);if(!b?.layerId)continue;let y=o[b.layerIdx]?.tiles?.[`${u.x},${u.y}`];y&&y.blocked===void 0&&(y.blocked=!0)}let c=(u,b)=>{for(let y of u??[]){let k=ie(a,y.x,y.y);if(!k?.layerId)continue;let I=o[k.layerIdx]?.tiles?.[`${y.x},${y.y}`];I&&I.terrain===void 0&&(I.terrain=b)}};c(a.waterTiles,"water"),c(a.stoneTiles,"stone"),c(a.grassTiles,"grass"),c(a.sandTiles,"sand");for(let u of a.bridges??[]){let b=ie(a,u.x,u.y);if(!b?.layerId)continue;let y=o[b.layerIdx]?.tiles?.[`${u.x},${u.y}`];y&&y.bridge===void 0&&(y.bridge={axis:u.axis,style:u.style})}for(let u of a.stairs??[]){let b=ie(a,u.x,u.y);if(!b?.layerId)continue;let y=o[b.layerIdx]?.tiles?.[`${u.x},${u.y}`];y&&y.stair===void 0&&(y.stair=u.dir)}}function pt(a){if(Array.isArray(a.layers)&&a.layers.length>0){for(let d of a.layers)(!d.tiles||typeof d.tiles!="object")&&(d.tiles={}),d.visible===void 0&&(d.visible=!0),d.locked===void 0&&(d.locked=!1);return a.layers}let o=a.gridSize,t=new Map;t.set(0,{});for(let d=0;d<o;d++)for(let c=0;c<o;c++){let u=a.elevMap[d]?.[c]??-1;if(u<0)continue;t.has(u)||t.set(u,{});let b=`${c},${d}`,y=a.paintedBackdrop?.tileHeightOffsets?.[b];t.get(u)[b]={x:c,y:d,...y?{offsetZ:y}:{}}}let r=Array.from(t.entries()).sort(([d],[c])=>d-c).map(([d,c])=>{let u=a.paintedBackdrop?.elevOffsets?.[d];return{id:`layer-${d}`,name:a.floorNames?.[d]?.trim()||`Layer ${d}`,elev:d,...u?{offsetZ:u}:{},visible:!0,locked:!1,tiles:c}});return a.layers=r,r}function ut(a){pt(a).forEach((t,r)=>{let d=t.elev,c=r-d;if(t.elev=r,c!==0){for(let u of Object.values(t.tiles))if(u.elev!==void 0){let b=Math.max(0,u.elev+c);b===r?delete u.elev:u.elev=b}}}),Y(a)}function Y(a){let o=pt(a),t=a.gridSize,r=[],d={},c=[],u=[],b=[];for(let m=0;m<t;m++)r.push(Array(t).fill(-1)),c.push(Array(t).fill(-1)),u.push(Array(t).fill(-1/0)),b.push(Array(t).fill(void 0));let y=a.paintedBackdrop?.dzV;o.forEach((m,j)=>{for(let T of Object.values(m.tiles)){let{x:v,y:F}=T;if(v<0||F<0||v>=t||F>=t)continue;let H=Math.max(0,Math.round(te(m,T))),s=Pe(m,T),Se=lt(H,s,y,j);if(Se>=u[F][v]){u[F][v]=Se,c[F][v]=H,r[F][v]=H,b[F][v]=T.blocked;let Le=`${v},${F}`;Math.abs(s)>=1e-4?d[Le]=s:delete d[Le]}}}),a.elevMap=r,a.paintedBackdrop&&(a.paintedBackdrop.elevOffsets={},a.paintedBackdrop.tileHeightOffsets=d);let k=new Set((a.blockedTiles??[]).map(m=>`${m.x},${m.y}`)),I=[];for(let m=0;m<t;m++)for(let j=0;j<t;j++){if(r[m][j]<0)continue;let T=`${j},${m}`,v=b[m][j];(v===!0||v===void 0&&k.has(T))&&I.push({x:j,y:m})}a.blockedTiles=I}function ra(a,o,t){let r=a,d=`layer-${r}`;for(;o.some(c=>c.id===d);)r++,d=`layer-${r}-${Date.now().toString(36).slice(-3)}`;return{id:d,name:t??`Layer ${a}`,elev:a,offsetZ:0,visible:!0,locked:!1,tiles:{}}}function W(a){return JSON.parse(JSON.stringify(a))}function Ft(a=10){let o=Math.max(4,Math.min(24,Math.floor(a))),t=[];for(let r=0;r<o;r++){let d=[];for(let c=0;c<o;c++){let u=c===0||r===0||c===o-1||r===o-1;d.push(u?-1:0)}t.push(d)}return{id:`custom-stage-${Date.now().toString(36)}`,number:99,name:"Nova Fase",subtitle:"Cen\xE1rio Customizado",theme:"morning",turnLimit:15,gridSize:o,skyBackgroundUrl:"./assets/bg/sky-clouds-juno.jpg",paintedBackdrop:{imageUrl:"",imageAspect:16/9,originU:.5,originV:.25,vxU:.042,vxV:.028,vyU:-.042,vyV:.028,dzV:-.075,fitMode:"contain",floorScale:.92,floorOffsetX:0,floorOffsetY:0,floorOpacity:1,elevOffsets:{},tileHeightOffsets:{}},blockedTiles:[],elevMap:t,waterTiles:[],stoneTiles:[],grassTiles:[],sandTiles:[],stairs:[],bridges:[],walls:[],vines:[],waterfallEdges:[],props:{},spawns:[{id:"h1",name:"Cavaleiro Sagrado",lvl:1,team:"hero",role:"Guardi\xE3o \u2022 Luz",emblem:"\u{1F6E1}",emblemBg:"#0369a1",sprite:"knight",x:Math.min(o-2,2),y:Math.min(o-2,4),facing:"E",maxHp:145,maxPa:3,maxPm:4,spd:13,jump:1,flying:!1,skills:["estocada","impacto","investida_solar","bastiao"],passiveId:"baluarte_juno",ultimateId:"egide_aurora"},{id:"h2",name:"Arqueiro Real",lvl:1,team:"hero",role:"Atirador \u2022 Vento",emblem:"\u{1F3F9}",emblemBg:"#15803d",sprite:"archer",x:Math.min(o-2,2),y:Math.min(o-2,2),facing:"E",maxHp:105,maxPa:3,maxPm:4,spd:16,jump:2,flying:!1,skills:["flecha_alta","tiro_repulsor","chuva_flechas","salto_acrobatico"],passiveId:"olho_altitude",ultimateId:"tempestade_plumas"},{id:"h3",name:"Sacerdotisa",lvl:1,team:"hero",role:"Celeste \u2022 Luz",emblem:"\u271A",emblemBg:"#a16207",sprite:"priestess",x:Math.min(o-2,3),y:Math.min(o-2,3),facing:"E",maxHp:100,maxPa:3,maxPm:4,spd:14,jump:1,flying:!1,skills:["onda_solar","luz_curativa","julgamento_juno","bencao_celeste"],passiveId:"aura_celestial",ultimateId:"halito_sol"},{id:"e1",name:"Harpia Vento",lvl:1,team:"enemy",role:"Voador \u2022 Vento",emblem:"\u{1FAB6}",emblemBg:"#7e22ce",sprite:"harpy-wind",x:Math.max(1,o-3),y:Math.max(1,3),facing:"W",maxHp:82,maxPa:2,maxPm:3,spd:12,jump:2,flying:!0,skills:["garras","rajada_vento"]}]}}function ia(a){let o=[],t=[],r=a.gridSize,d=new Set((a.waterTiles??[]).map(v=>`${v.x},${v.y}`)),c=new Set((a.bridges??[]).map(v=>`${v.x},${v.y}`)),u=dt(a),b=0,y=0,k=Ga(a);for(let v of k)v.blocked||(b++,(Je(a,v.x+1,v.y).length===0||Je(a,v.x-1,v.y).length===0||Je(a,v.x,v.y+1).length===0||Je(a,v.x,v.y-1).length===0)&&y++);let I=new Set,m=a.spawns.filter(v=>v.team==="hero"),j=a.spawns.filter(v=>v.team==="enemy");m.length===0&&o.push("Adicione pelo menos 1 her\xF3i."),j.length===0&&o.push("Adicione pelo menos 1 inimigo."),b===0&&o.push("Nenhum tile caminh\xE1vel (elev >= 0) definido.");for(let v of a.spawns){let F=`${v.x},${v.y}`,H=ie(a,v.x,v.y,v.layerId);v.layerId&&u&&H&&H.layerId!==v.layerId&&t.push(`${v.name} referencia layer "${v.layerId}" ausente em (${v.x},${v.y}); usando "${H.layerName}".`);let s=de(v.x,v.y,u?H?.layerId:void 0);I.has(s)&&o.push(`Spawn duplicado em (${v.x},${v.y}) [${v.name}].`),I.add(s),H?H.blocked?o.push(`${v.name} est\xE1 em tile bloqueado (${v.x},${v.y}).`):(H.terrain==="water"||!H.terrain&&d.has(F))&&!H.bridge&&!c.has(F)&&!v.flying&&t.push(`${v.name} inicia dentro da \xE1gua (${v.x},${v.y}).`):o.push(`${v.name} est\xE1 em abismo (${v.x},${v.y}).`);let Le=bn(a.props,a,v.x,v.y,H?.layerId)?.prop;Le&&["pillar","pillar-broken","crate","barrel","barrel-explosive","boulder"].includes(Le)&&o.push(`${v.name} est\xE1 sobre o prop "${Le}" (${v.x},${v.y}).`)}if(m.length>0&&j.length>0){let v=m[0],F=ie(a,v.x,v.y,v.layerId);if(F){let H=de(F.x,F.y,F.layerId),s=new Set([H]),Se=[F],Le=[[1,0],[-1,0],[0,1],[0,-1]];for(;Se.length>0;){let ce=Se.shift();for(let[Me,K]of Le){let w=ce.x+Me,V=ce.y+K;if(!(w<0||V<0||w>=r||V>=r))for(let pe of Je(a,w,V)){if(pe.blocked||Math.abs(pe.elev-ce.elev)>1)continue;let Qe=de(pe.x,pe.y,pe.layerId);s.has(Qe)||(s.add(Qe),Se.push(pe))}}}j.filter(ce=>{let Me=ie(a,ce.x,ce.y,ce.layerId);return Me?s.has(de(Me.x,Me.y,Me.layerId)):!1}).length===0&&t.push("Nenhum inimigo \xE9 alcan\xE7\xE1vel a p\xE9 (\u0394\u22641) pelo 1\xBA her\xF3i (verifique escadas/desn\xEDveis).")}}let T=Object.values(a.props).filter(v=>v==="barrel-explosive").length;return{walkableTiles:b,ringoutEdgeTiles:y,heroCount:m.length,enemyCount:j.length,barrelCount:T,errors:o,warnings:t}}function Xe(a){try{let o=JSON.parse(a);return!o||typeof o!="object"?{error:"JSON inv\xE1lido."}:typeof o.gridSize!="number"||o.gridSize<4||o.gridSize>24?{error:'Campo "gridSize" ausente ou fora do intervalo (4\u201324).'}:!Array.isArray(o.elevMap)||o.elevMap.length!==o.gridSize?{error:'Campo "elevMap" precisa ser uma matriz gridSize \xD7 gridSize.'}:Array.isArray(o.spawns)?{stage:{id:typeof o.id=="string"&&o.id.trim()?o.id.trim():`import-${Date.now().toString(36)}`,number:typeof o.number=="number"?o.number:99,name:typeof o.name=="string"&&o.name.trim()?o.name.trim():"Fase Importada",subtitle:typeof o.subtitle=="string"?o.subtitle:"Importada via JSON",theme:o.theme==="breezy"||o.theme==="sunset"?o.theme:"morning",turnLimit:typeof o.turnLimit=="number"?Math.max(5,Math.floor(o.turnLimit)):15,gridSize:Math.floor(o.gridSize),skyBackgroundUrl:typeof o.skyBackgroundUrl=="string"?o.skyBackgroundUrl:"./assets/bg/sky-clouds-juno.jpg",paintedBackdrop:o.paintedBackdrop?{...o.paintedBackdrop}:void 0,blockedTiles:Array.isArray(o.blockedTiles)?o.blockedTiles:[],floorNames:o.floorNames&&typeof o.floorNames=="object"?{...o.floorNames}:{},layers:Array.isArray(o.layers)?o.layers.map(r=>{let d={};if(r.tiles&&typeof r.tiles=="object")for(let[c,u]of Object.entries(r.tiles))u&&typeof u=="object"&&(d[c]={...u});return{...r,tiles:d}}):void 0,elevMap:o.elevMap.map(r=>Array.isArray(r)?r.map(d=>typeof d=="number"?Math.floor(d):-1):[]),waterTiles:Array.isArray(o.waterTiles)?o.waterTiles:[],stoneTiles:Array.isArray(o.stoneTiles)?o.stoneTiles:[],grassTiles:Array.isArray(o.grassTiles)?o.grassTiles:[],sandTiles:Array.isArray(o.sandTiles)?o.sandTiles:[],stairs:Array.isArray(o.stairs)?o.stairs:[],bridges:Array.isArray(o.bridges)?o.bridges:[],walls:Array.isArray(o.walls)?o.walls:[],vines:Array.isArray(o.vines)?o.vines:[],waterfallEdges:Array.isArray(o.waterfallEdges)?o.waterfallEdges:[],props:o.props&&typeof o.props=="object"?{...o.props}:{},spawns:o.spawns.map(r=>({...r})),maxDeploy:typeof o.maxDeploy=="number"?Math.max(1,Math.floor(o.maxDeploy)):void 0,deployTiles:Array.isArray(o.deployTiles)?o.deployTiles.map(r=>({...r})):void 0}}:{error:'Campo "spawns" precisa ser uma lista de unidades.'}}catch(o){return{error:o instanceof Error?o.message:"Erro ao interpretar JSON."}}}function sa(a){let o=W(a);return o.paintedBackdrop?.imageUrl?.startsWith("data:")&&(o.paintedBackdrop.imageUrl="./assets/bg/SEU_CHAO.png"),o.skyBackgroundUrl?.startsWith("data:")&&(o.skyBackgroundUrl="./assets/bg/SEU_FUNDO.jpg"),`// Cole dentro do array STAGES em src/data/stages.ts
${JSON.stringify(o,null,2)},`}function la(a){let o=new Blob([JSON.stringify(a,null,2)],{type:"application/json"}),t=URL.createObjectURL(o),r=document.createElement("a");r.href=t,r.download=`${a.id||"fase-juno"}.json`,document.body.appendChild(r),r.click(),r.remove(),window.setTimeout(()=>URL.revokeObjectURL(t),1e3)}function gn(a){try{return typeof localStorage>"u"?{ok:!1,error:"localStorage indispon\xEDvel."}:(localStorage.setItem(ta,JSON.stringify(a)),{ok:!0})}catch{return{ok:!1,error:"Imagem muito grande para o localStorage (~5 MB). Exporte o JSON ou use uma imagem menor."}}}function Nt(){try{if(typeof localStorage>"u")return null;let a=localStorage.getItem(ta);return a?Xe(a).stage??null:null}catch{return null}}function Ke(){try{if(typeof localStorage>"u")return[];let a=localStorage.getItem(Dt);if(!a)return[];let o=JSON.parse(a);return Array.isArray(o)?o.map(t=>Xe(JSON.stringify(t)).stage).filter(t=>!!t):[]}catch{return[]}}function wt(a){try{if(typeof localStorage>"u")return{ok:!1,error:"localStorage indispon\xEDvel."};let o=Ke().filter(t=>t.id!==a.id);return o.push(a),localStorage.setItem(Dt,JSON.stringify(o)),{ok:!0}}catch{return{ok:!1,error:"Limite do localStorage atingido (~5 MB). Exporte o JSON ou reduza a imagem."}}}function Ce(a){try{typeof localStorage<"u"&&localStorage.setItem(na,a)}catch{}}function da(){try{return typeof localStorage>"u"?null:localStorage.getItem(na)}catch{return null}}function hn(){return typeof window<"u"&&(window.location.protocol==="http:"||window.location.protocol==="https:")}async function yn(){if(!hn())return{stages:[],diskAvailable:!1};try{let a=await fetch("/api/stages",{cache:"no-store"});if(a.ok){let o=await a.json();if(Array.isArray(o?.stages))return{stages:o.stages.map(r=>Xe(JSON.stringify(r)).stage).filter(r=>!!r),diskAvailable:!0}}}catch{}try{let a=await fetch("./assets/stages/index.json",{cache:"no-store"});if(!a.ok)return{stages:[],diskAvailable:!1};let o=await a.json(),t=Array.isArray(o?.files)?o.files:[],r=[];for(let d of t)if(!(!d.fileName||typeof d.fileName!="string")&&!(d.fileName.includes("/")||d.fileName.includes("\\")||d.fileName.includes("..")))try{let c=await fetch(`./assets/stages/${encodeURIComponent(d.fileName)}`,{cache:"no-store"});if(!c.ok)continue;let u=Xe(await c.text()).stage;u&&r.push(u)}catch{}return{stages:r,diskAvailable:!1}}catch{return{stages:[],diskAvailable:!1}}}async function ca(a){if(hn())try{let t=await fetch("/api/stages/save",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({stage:a})});if(t.ok){let r=await t.json();if(r?.ok)return wt(a),{ok:!0,savedTo:"disk",fileName:r.fileName}}}catch{}let o=wt(a);return o.ok?{ok:!0,savedTo:"local"}:{ok:!1,savedTo:"local",error:o.error}}async function pa(a){if(hn())try{if((await fetch(`/api/stages/${encodeURIComponent(a)}`,{method:"DELETE"})).ok)return{ok:!0,deletedFrom:"disk"}}catch{}return{ok:!0,deletedFrom:"local"}}function vn(a,o,t){return[{id:"h1",name:"Cavaleiro Sagrado",lvl:1,team:"hero",role:"Guardi\xE3o \u2022 Luz",emblem:"\u{1F6E1}",emblemBg:"#0369a1",sprite:"knight",x:a[0],y:a[1],facing:"E",maxHp:145,maxPa:3,maxPm:4,spd:13,jump:1,flying:!1,skills:["estocada","impacto","investida_solar","bastiao"],passiveId:"baluarte_juno",ultimateId:"egide_aurora"},{id:"h2",name:"Arqueiro Real",lvl:1,team:"hero",role:"Atirador \u2022 Vento",emblem:"\u{1F3F9}",emblemBg:"#15803d",sprite:"archer",x:o[0],y:o[1],facing:"E",maxHp:105,maxPa:3,maxPm:4,spd:16,jump:2,flying:!1,skills:["flecha_alta","tiro_repulsor","chuva_flechas","salto_acrobatico"],passiveId:"olho_altitude",ultimateId:"tempestade_plumas"},{id:"h3",name:"Sacerdotisa",lvl:1,team:"hero",role:"Celeste \u2022 Luz",emblem:"\u271A",emblemBg:"#a16207",sprite:"priestess",x:t[0],y:t[1],facing:"E",maxHp:100,maxPa:3,maxPm:4,spd:14,jump:1,flying:!1,skills:["onda_solar","luz_curativa","julgamento_juno","bencao_celeste"],passiveId:"aura_celestial",ultimateId:"halito_sol"}]}var $e=[{id:"cliff-of-harpies",number:1,name:"Penhasco das Harpias",subtitle:"Cen\xE1rio Ilustrado \u2022 Eleva\xE7\xE3o 3D",theme:"morning",turnLimit:15,gridSize:10,skyBackgroundUrl:"./assets/bg/sky-clouds-juno.jpg",paintedBackdrop:{imageUrl:"./assets/bg/stage1-penhasco-clean.jpg",imageAspect:16/9,originU:.4768,originV:.3178,vxU:.0412,vxV:.0282,vyU:-.0434,vyV:.0318,dzV:-.095,fitMode:"cover",floorScale:1,floorOffsetX:0,floorOffsetY:0,floorOpacity:1,elevOffsets:{},tileHeightOffsets:{},waterfallSpot:{u:.49,v:.91,widthU:.075}},blockedTiles:[],elevMap:[[-1,-1,-1,-1,-1,-1,0,0,-1,-1],[-1,2,2,-1,0,0,0,0,0,-1],[2,2,2,-1,0,0,0,0,0,-1],[2,2,2,-1,0,0,0,0,0,-1],[2,2,2,1,0,0,0,0,-1,-1],[2,2,1,1,0,0,0,0,-1,-1],[-1,-1,1,1,0,0,0,0,-1,-1],[-1,-1,-1,0,0,0,0,-1,-1,-1],[-1,-1,-1,-1,0,0,-1,-1,-1,-1],[-1,-1,-1,-1,-1,0,-1,-1,-1,-1]],waterTiles:[],bridges:[],stairs:[],walls:[],vines:[],waterfallEdges:[],props:{"3,7":"crate","4,7":"barrel","5,7":"crate","7,4":"barrel-explosive"},maxDeploy:3,deployTiles:[{x:2,y:5},{x:2,y:2},{x:4,y:2},{x:1,y:3},{x:1,y:4},{x:3,y:5}],spawns:[...vn([2,5],[2,2],[4,2]),{id:"e1",name:"Harpia Vento",lvl:1,team:"enemy",role:"Voador \u2022 Vento",emblem:"\u{1FAB6}",emblemBg:"#7e22ce",sprite:"harpy-wind",x:6,y:4,facing:"W",maxHp:82,maxPa:2,maxPm:3,spd:12,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e2",name:"Harpia Garra",lvl:2,team:"enemy",role:"Voador \u2022 Fera",emblem:"\u{1FAB6}",emblemBg:"#9a3412",sprite:"harpy-claw",x:7,y:2,facing:"W",maxHp:88,maxPa:2,maxPm:3,spd:15,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e3",name:"Harpia Rainha",lvl:3,team:"enemy",role:"Mini-Boss \u2022 Voador",emblem:"\u{1F451}",emblemBg:"#991b1b",sprite:"harpy-queen",x:8,y:1,facing:"W",maxHp:138,maxPa:2,maxPm:3,spd:10,jump:2,flying:!0,isBoss:!0,skills:["rajada_real","garras"]}]},{id:"broken-wind-bridge",number:2,name:"Ponte dos Ventos",subtitle:"Pontes G\xEAmeas \u2022 C\xE9u Nublado",theme:"breezy",turnLimit:20,gridSize:12,skyBackgroundUrl:"./assets/bg/sky-breezy-juno.jpg",paintedBackdrop:{imageUrl:"./assets/bg/stage2-ponte-clean.jpg",imageAspect:16/9,originU:.528,originV:.042,vxU:.056,vxV:.043,vyU:-.053,vyV:.046,dzV:-.046,fitMode:"cover",floorScale:1,floorOffsetX:0,floorOffsetY:0,floorOpacity:1,elevOffsets:{},tileHeightOffsets:{"5,5":-.012,"5,6":-.018,"5,7":-.01,"2,2":-.022},waterfallSpot:{u:.915,v:.62,widthU:.085}},blockedTiles:[],elevMap:[[-1,-1,2,2,2,-1,-1,-1,-1,-1,-1,-1],[-1,-1,2,2,2,-1,-1,-1,-1,-1,-1,-1],[-1,-1,1,1,1,1,-1,-1,-1,-1,-1,-1],[-1,-1,1,1,1,1,1,-1,-1,-1,-1,-1],[-1,-1,1,1,1,1,1,-1,-1,-1,-1,-1],[-1,-1,0,-1,-1,0,-1,-1,-1,-1,-1,-1],[-1,-1,0,-1,-1,0,-1,-1,-1,-1,-1,-1],[-1,-1,0,-1,-1,0,-1,-1,-1,-1,-1,-1],[-1,-1,0,0,-1,0,-1,-1,-1,-1,-1,-1],[-1,0,0,0,0,0,0,-1,-1,-1,-1,-1],[-1,0,0,0,0,0,0,-1,-1,-1,-1,-1],[-1,-1,0,0,0,0,0,-1,-1,-1,-1,-1]],waterTiles:[],bridges:[{x:2,y:5,axis:"y",style:"wood"},{x:2,y:6,axis:"y",style:"wood"},{x:2,y:7,axis:"y",style:"wood"},{x:5,y:5,axis:"y",style:"stone"},{x:5,y:6,axis:"y",style:"stone"},{x:5,y:7,axis:"y",style:"stone"}],stairs:[],walls:[],vines:[],waterfallEdges:[],props:{"2,4":"barrel-explosive","3,4":"barrel-explosive","5,4":"barrel-explosive","6,4":"barrel","3,9":"crate","4,9":"shrine"},maxDeploy:3,deployTiles:[{x:5,y:9},{x:2,y:10},{x:4,y:10},{x:3,y:10},{x:6,y:10},{x:2,y:9}],spawns:[...vn([5,9],[2,10],[4,10]),{id:"e1",name:"Harpia Vento",lvl:3,team:"enemy",role:"Voador \u2022 Vento",emblem:"\u{1FAB6}",emblemBg:"#7e22ce",sprite:"harpy-wind",x:2,y:3,facing:"S",maxHp:88,maxPa:2,maxPm:4,spd:15,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e2",name:"Harpia Garra",lvl:3,team:"enemy",role:"Voador \u2022 Fera",emblem:"\u{1FAB6}",emblemBg:"#9a3412",sprite:"harpy-claw",x:5,y:3,facing:"S",maxHp:94,maxPa:2,maxPm:4,spd:14,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e3",name:"Harpia Garra",lvl:3,team:"enemy",role:"Voador \u2022 Fera",emblem:"\u{1FAB6}",emblemBg:"#9a3412",sprite:"harpy-claw",x:4,y:3,facing:"S",maxHp:94,maxPa:2,maxPm:4,spd:12,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e4",name:"Harpia Vento",lvl:3,team:"enemy",role:"Voador \u2022 Vento",emblem:"\u{1FAB6}",emblemBg:"#7e22ce",sprite:"harpy-wind",x:6,y:3,facing:"S",maxHp:88,maxPa:2,maxPm:4,spd:11,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e5",name:"Harpia Tempestade",lvl:4,team:"enemy",role:"Elite \u2022 Raio",emblem:"\u26A1",emblemBg:"#1d4ed8",sprite:"harpy-storm",x:3,y:2,facing:"S",maxHp:116,maxPa:2,maxPm:3,spd:17,jump:2,flying:!0,skills:["raio_borrasca","garras"]},{id:"e6",name:"Soberana Tempestade",lvl:5,team:"enemy",role:"Mini-Boss \u2022 Raio",emblem:"\u{1F451}",emblemBg:"#1e3a8a",sprite:"harpy-storm",x:2,y:2,facing:"S",maxHp:146,maxPa:2,maxPm:3,spd:9,jump:2,flying:!0,isBoss:!0,skills:["raio_borrasca","rajada_real"]}]},{id:"shattered-sky-altar",number:3,name:"Altar do C\xE9u Partido",subtitle:"Zigurate Celestial \u2022 P\xF4r do Sol",theme:"sunset",turnLimit:22,gridSize:12,skyBackgroundUrl:"./assets/bg/sky-sunset-juno.jpg",paintedBackdrop:{imageUrl:"./assets/bg/stage3-altar-clean.jpg",imageAspect:16/9,originU:.595,originV:.315,vxU:.048,vxV:.0305,vyU:-.0415,vyV:.0335,dzV:-.072,fitMode:"cover",floorScale:1,floorOffsetX:0,floorOffsetY:0,floorOpacity:1,elevOffsets:{},tileHeightOffsets:{"2,4":-.036,"3,4":-.036,"4,4":-.036,"2,8":-.036,"3,8":-.036,"4,8":-.036},waterfallSpot:{u:.855,v:.72,widthU:.068}},blockedTiles:[{x:3,y:1}],elevMap:[[-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1],[-1,2,2,2,2,2,-1,-1,-1,-1,-1,-1],[-1,2,2,2,2,2,-1,-1,-1,-1,-1,-1],[-1,2,2,2,2,2,-1,-1,-1,-1,-1,-1],[-1,-1,1,1,1,-1,-1,-1,-1,-1,-1,-1],[-1,1,1,1,1,1,-1,-1,-1,-1,-1,-1],[-1,1,1,1,1,1,-1,-1,-1,-1,-1,-1],[-1,1,1,1,1,1,-1,-1,-1,-1,-1,-1],[-1,-1,0,0,0,-1,-1,-1,-1,-1,-1,-1],[-1,0,0,0,0,0,-1,-1,-1,-1,-1,-1],[-1,0,0,0,0,0,-1,-1,-1,-1,-1,-1],[-1,0,0,0,0,0,-1,-1,-1,-1,-1,-1]],waterTiles:[],bridges:[],stairs:[],walls:[],vines:[],waterfallEdges:[],props:{"3,5":"barrel-explosive","3,6":"barrel-explosive","1,6":"barrel-explosive","5,6":"barrel-explosive","2,9":"shrine","4,9":"crate","4,2":"barrel"},maxDeploy:3,deployTiles:[{x:3,y:9},{x:1,y:10},{x:5,y:10},{x:2,y:10},{x:4,y:10},{x:3,y:11}],spawns:[...vn([3,9],[1,10],[5,10]),{id:"e1",name:"Guarda Vento",lvl:4,team:"enemy",role:"Voador \u2022 Vento",emblem:"\u{1FAB6}",emblemBg:"#7e22ce",sprite:"harpy-wind",x:2,y:6,facing:"S",maxHp:96,maxPa:2,maxPm:4,spd:15,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e2",name:"Guarda Garra",lvl:4,team:"enemy",role:"Voador \u2022 Fera",emblem:"\u{1FAB6}",emblemBg:"#9a3412",sprite:"harpy-claw",x:4,y:6,facing:"S",maxHp:102,maxPa:2,maxPm:4,spd:14,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e3",name:"Guarda Tempestade",lvl:5,team:"enemy",role:"Elite \u2022 Raio",emblem:"\u26A1",emblemBg:"#1d4ed8",sprite:"harpy-storm",x:2,y:5,facing:"S",maxHp:118,maxPa:2,maxPm:3,spd:17,jump:2,flying:!0,skills:["raio_borrasca","garras"]},{id:"e4",name:"Guarda Tempestade",lvl:5,team:"enemy",role:"Elite \u2022 Raio",emblem:"\u26A1",emblemBg:"#1d4ed8",sprite:"harpy-storm",x:4,y:5,facing:"S",maxHp:118,maxPa:2,maxPm:3,spd:12,jump:2,flying:!0,skills:["raio_borrasca","garras"]},{id:"e5",name:"Guarda Vento",lvl:4,team:"enemy",role:"Voador \u2022 Vento",emblem:"\u{1FAB6}",emblemBg:"#7e22ce",sprite:"harpy-wind",x:1,y:3,facing:"S",maxHp:96,maxPa:2,maxPm:4,spd:11,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e6",name:"Guarda Garra",lvl:4,team:"enemy",role:"Voador \u2022 Fera",emblem:"\u{1FAB6}",emblemBg:"#9a3412",sprite:"harpy-claw",x:5,y:3,facing:"S",maxHp:102,maxPa:2,maxPm:4,spd:10,jump:2,flying:!0,skills:["garras","rajada_vento"]},{id:"e7",name:"Matriarca Rainha",lvl:6,team:"enemy",role:"BOSS \u2022 Soberana",emblem:"\u{1F451}",emblemBg:"#7f1d1d",sprite:"harpy-queen",x:3,y:2,facing:"S",maxHp:196,maxPa:3,maxPm:4,spd:9,jump:2,flying:!0,isBoss:!0,skills:["rajada_real","raio_borrasca","garras"]}]}];var ba="./assets/bg/sky-clouds-juno.jpg";var ua=["./assets/bg/stage1-penhasco-clean.jpg","./assets/bg/stage2-ponte-clean.jpg","./assets/bg/stage3-altar-clean.jpg"],ga={stone:"./assets/textures/stone-top.png",grass:"./assets/textures/grass-top.png",sand:"./assets/textures/sand-top.png",water:"./assets/textures/water-top.png",cliff:"./assets/textures/cliff-side.png"};var Ya={knight:"./assets/sprites/knight.png",archer:"./assets/sprites/archer.png",priestess:"./assets/sprites/priestess.png",swordsman:"./assets/sprites/swordsman.png","archer-novice":"./assets/sprites/archer-novice.png",acolyte:"./assets/sprites/acolyte.png",templar:"./assets/sprites/templar.png",monk:"./assets/sprites/monk.png",druid:"./assets/sprites/druid.png","druid-wolf":"./assets/sprites/druid-wolf.png","druid-bear":"./assets/sprites/druid-bear.png",thief:"./assets/sprites/thief.png",assassin:"./assets/sprites/assassin.png",corsair:"./assets/sprites/corsair.png",mage:"./assets/sprites/mage.png",wizard:"./assets/sprites/wizard.png",alchemist:"./assets/sprites/alchemist.png","harpy-wind":"./assets/sprites/harpy-wind.png","harpy-claw":"./assets/sprites/harpy-claw.png","harpy-storm":"./assets/sprites/harpy-storm.png","harpy-queen":"./assets/sprites/harpy-queen.png","stone-golem":"./assets/sprites/stone-golem.png","cloud-mage":"./assets/sprites/cloud-mage.png","shield-warden":"./assets/sprites/shield-warden.png"},ha=Ya;var ya={pillar:"./assets/props/pillar.png","pillar-broken":"./assets/props/pillar-broken.png",crate:"./assets/props/crate.png",barrel:"./assets/props/barrel.png","barrel-explosive":"./assets/props/barrel-explosive.png","grass-tuft":"./assets/props/grass-tuft.png",boulder:"./assets/props/boulder.png",shrine:"./assets/props/shrine.png"};var Za={knight:"./assets/portraits/knight.png",archer:"./assets/portraits/archer.png",priestess:"./assets/portraits/priestess.png",swordsman:"./assets/portraits/swordsman.png","archer-novice":"./assets/portraits/archer-novice.png",acolyte:"./assets/portraits/acolyte.png",templar:"./assets/portraits/templar.png",monk:"./assets/portraits/monk.png",druid:"./assets/portraits/druid.png","druid-wolf":"./assets/portraits/druid-wolf.png","druid-bear":"./assets/portraits/druid-bear.png",thief:"./assets/portraits/thief.png",assassin:"./assets/portraits/assassin.png",corsair:"./assets/portraits/corsair.png",mage:"./assets/portraits/mage.png",wizard:"./assets/portraits/wizard.png",alchemist:"./assets/portraits/alchemist.png","harpy-wind":"./assets/portraits/harpy-wind.png","harpy-claw":"./assets/portraits/harpy-claw.png","harpy-storm":"./assets/portraits/harpy-storm.png","harpy-queen":"./assets/portraits/harpy-queen.png","stone-golem":"./assets/portraits/stone-golem.png","cloud-mage":"./assets/portraits/cloud-mage.png","shield-warden":"./assets/portraits/shield-warden.png"},ma=new WeakMap;function St(a){let o=ma.get(a);return o||(o={stageInFlight:new Map,spriteInFlight:new Map,textureInFlight:new Map,propInFlight:new Map,essentialInFlight:null,remainingInFlight:null,attemptedStages:new Set,attemptedSprites:new Set,attemptedTextures:new Set,attemptedProps:new Set,countedKeys:new Set},ma.set(a,o)),o}function va(a){return!!(a&&a.complete&&a.naturalWidth>0)}function fa(a){let o=document.createElement("canvas");o.width=a.naturalWidth||256,o.height=a.naturalHeight||256;let t=o.getContext("2d");return!t||a.naturalWidth===0||a.naturalHeight===0||(t.drawImage(a,0,0),t.globalCompositeOperation="source-in",t.fillStyle="#fff9eb",t.fillRect(0,0,o.width,o.height),t.globalCompositeOperation="source-over"),o}function Ja(a){return new Promise(o=>{let t=new Image;t.onload=()=>o(t),t.onerror=()=>o(t),t.src=a})}function kt(a,o,t,r){o.countedKeys.has(t)||(o.countedKeys.add(t),a.loadedCount++,a.totalCount<a.loadedCount&&(a.totalCount=a.loadedCount),r?.(a.loadedCount,a.totalCount))}function Ut(a,o,t,r,d,c){let u=a[r];if(va(u))return c?.(u,!0),Promise.resolve(u);let b=o.get(r);if(b)return b;let y=Ja(d).then(k=>(a[r]=k,c?.(k,!1),t.add(r),k)).finally(()=>{o.delete(r)});return o.set(r,y),y}function Xa(a,o){let t=St(a);return Ut(a.textures,t.textureInFlight,t.attemptedTextures,o,ga[o])}function Ka(a,o){let t=St(a);return Ut(a.props,t.propInFlight,t.attemptedProps,o,ya[o])}async function Qa(a){if(va(a.bg))return a.bg;let o=await Tt(a,ba);return o&&(a.bg=o),a.bg}function eo(){return{bg:new Image,stageBgs:{},textures:{},sprites:{},spriteFlashes:{},props:{},portraits:{...Za},ready:!1,loadedCount:0,totalCount:0}}async function to(a,o){let t=ha[o];if(!t){let d=new Image;return a.sprites[o]=d,a.spriteFlashes[o]=fa(d),d}let r=St(a);return Ut(a.sprites,r.spriteInFlight,r.attemptedSprites,o,t,(d,c)=>{(!c||!a.spriteFlashes[o])&&(a.spriteFlashes[o]=fa(d))})}async function Tt(a,o){if(!o)return null;let t=St(a);return Ut(a.stageBgs,t.stageInFlight,t.attemptedStages,o,o)}async function xa(a){let o=eo(),t=Object.keys(ga),r=Object.keys(ha),d=Object.keys(ya);o.totalCount=1+ua.length+t.length+r.length+d.length;let c=St(o),u=[];u.push(Qa(o).then(()=>{kt(o,c,`bg:${ba}`,a)}));for(let b of ua)u.push(Tt(o,b).then(()=>{kt(o,c,`stage:${b}`,a)}));for(let b of t)u.push(Xa(o,b).then(()=>{kt(o,c,`tex:${b}`,a)}));for(let b of r)u.push(to(o,b).then(()=>{kt(o,c,`sprite:${b}`,a)}));for(let b of d)u.push(Ka(o,b).then(()=>{kt(o,c,`prop:${b}`,a)}));return await Promise.all(u),o.ready=!0,o}function xn(a,o,t,r){let d=a*o.dzV,c=o.elevOffsets?.[a]??0,u=t!==void 0&&r!==void 0?o.tileHeightOffsets?.[`${Math.round(t)},${Math.round(r)}`]??0:0;return d+c+u}function Fe(a,o,t,r){let c=(a.fitMode??"cover")==="contain"?Math.min(r,t/a.imageAspect):Math.max(t/a.imageAspect,r),u=a.floorScale??1,b=c*a.imageAspect*u*o.zoom,y=c*u*o.zoom,k=(a.floorOffsetX??0)*t,I=(a.floorOffsetY??0)*r;return{x:(t-b)/2+k+o.panX,y:(r-y)/2+I+o.panY,w:b,h:y}}function Ee(a,o,t,r,d,c=!0,u){let b=r.originU+a*r.vxU+o*r.vyU,y=u!==void 0?t*r.dzV+u:c?xn(t,r,a,o):xn(t,r),k=r.originV+a*r.vxV+o*r.vyV+y,I=r.vxU*d.w,m=r.vxV*d.h,j=r.vyU*d.w,T=r.vyV*d.h,v=Math.abs(I-j),F=Math.abs(m+T),H=Math.abs(r.dzV*d.h);return{sx:d.x+b*d.w,sy:d.y+k*d.h,tw:v,th:F,eh:H}}function mt(a,o,t,r,d,c){let u=c!==void 0?t*r.dzV+c:xn(t,r,a,o),b=(y,k)=>{let I=r.originU+y*r.vxU+k*r.vyU,m=r.originV+y*r.vxV+k*r.vyV+u;return{x:d.x+I*d.w,y:d.y+m*d.h}};return[b(a-.5,o-.5),b(a+.5,o-.5),b(a+.5,o+.5),b(a-.5,o+.5)]}function no(a,o,t){let r=0,d=0;for(let c=0;c<4;c++){let u=t[c],b=t[(c+1)%4],y=(b.x-u.x)*(o-u.y)-(b.y-u.y)*(a-u.x);y>=0&&r++,y<=0&&d++}return r===4||d===4}function wa(a,o,t,r,d,c){for(let u=(t-1)*2;u>=0;u--)for(let b=t-1;b>=0;b--){let y=u-b;if(y<0||y>=t)continue;let k=c(b,y);if(k<0)continue;let I=mt(b,y,k,r,d);if(no(a,o,I))return{x:b,y}}return null}var wn=class{constructor(o,t={}){Te(this,"tracks",new Map);Te(this,"phase","idle");Te(this,"tapSlop");Te(this,"longPressMs");Te(this,"longPressEnabled");Te(this,"pinchStartDist",0);Te(this,"pinchPrevDist",0);Te(this,"pinchPrevCx",0);Te(this,"pinchPrevCy",0);Te(this,"cb");this.cb=o,this.tapSlop=t.tapSlop??10,this.longPressMs=t.longPressMs??480,this.longPressEnabled=t.longPress??!0}get state(){return this.phase}get activePointers(){return this.tracks.size}down(o,t,r,d,c="touch"){if(this.tracks.set(o,{id:o,x0:t,y0:r,x:t,y:r,t0:d,pointerType:c}),this.tracks.size===1){this.phase="pending",this.cb.press?.({x:t,y:r,pointerType:c});return}this.tracks.size===2&&(this.phase==="dragging"&&this.cb.dragCancel?.(),this.beginPinch())}move(o,t,r,d){let c=this.tracks.get(o);if(!c)return;let u=c.x,b=c.y;if(c.x=t,c.y=r,this.phase==="pending"){if(Math.hypot(t-c.x0,r-c.y0)>this.tapSlop){this.phase="dragging";let y={x:c.x0,y:c.y0,pointerType:c.pointerType};this.cb.dragStart?.(y),this.cb.dragMove?.({x:t,y:r,pointerType:c.pointerType},t-c.x0,r-c.y0)}return}if(this.phase==="dragging"){this.cb.dragMove?.({x:t,y:r,pointerType:c.pointerType},t-u,r-b);return}this.phase==="pinching"&&this.emitPinch()}up(o,t,r,d){let c=this.tracks.get(o);if(!c)return;c.x=t,c.y=r;let u={x:t,y:r,pointerType:c.pointerType};if(this.phase==="pending"){this.tracks.delete(o),this.phase="idle";let b=d-c.t0;!this.longPressEnabled||b<this.longPressMs?this.cb.tap?.(u):this.cb.longPress?.(u);return}if(this.phase==="dragging"){this.tracks.delete(o),this.phase="idle",this.cb.dragEnd?.(u);return}if(this.phase==="longpressed"){this.tracks.delete(o),this.phase="idle";return}if(this.phase==="pinching"){this.tracks.delete(o),this.tracks.size<2?(this.cb.pinchEnd?.(),this.phase=this.tracks.size===0?"idle":"settling"):this.beginPinch();return}this.tracks.delete(o),this.tracks.size===0&&(this.phase="idle")}cancel(o){this.tracks.has(o)&&(this.tracks.delete(o),this.phase==="dragging"&&this.cb.dragCancel?.(),this.phase==="pinching"&&this.tracks.size<2&&this.cb.pinchEnd?.(),this.phase=this.tracks.size===0?"idle":"settling")}poll(o){if(!this.longPressEnabled||this.phase!=="pending"||this.tracks.size!==1)return;let t=this.tracks.values().next().value;o-t.t0>=this.longPressMs&&(this.phase="longpressed",this.cb.longPress?.({x:t.x,y:t.y,pointerType:t.pointerType}))}reset(){this.phase==="dragging"&&this.cb.dragCancel?.(),this.phase==="pinching"&&this.cb.pinchEnd?.(),this.tracks.clear(),this.phase="idle"}pair(){let o=this.tracks.values();return[o.next().value,o.next().value]}beginPinch(){let[o,t]=this.pair();this.phase="pinching",this.pinchStartDist=Math.max(1,Math.hypot(t.x-o.x,t.y-o.y)),this.pinchPrevDist=this.pinchStartDist,this.pinchPrevCx=(o.x+t.x)/2,this.pinchPrevCy=(o.y+t.y)/2,this.cb.pinchStart?.({scale:1,dScale:1,cx:this.pinchPrevCx,cy:this.pinchPrevCy,dx:0,dy:0})}emitPinch(){let[o,t]=this.pair(),r=Math.max(1,Math.hypot(t.x-o.x,t.y-o.y)),d=(o.x+t.x)/2,c=(o.y+t.y)/2,u={scale:r/this.pinchStartDist,dScale:r/this.pinchPrevDist,cx:d,cy:c,dx:d-this.pinchPrevCx,dy:c-this.pinchPrevCy};this.pinchPrevDist=r,this.pinchPrevCx=d,this.pinchPrevCy=c,this.cb.pinch?.(u)}};function ka(a,o,t={}){let r=new Set(t.pointerTypes??["touch","pen"]),d=new wn(o,t),c=0,u=T=>{if(!t.local)return{x:T.clientX,y:T.clientY};let v=a.getBoundingClientRect();return{x:T.clientX-v.left,y:T.clientY-v.top}},b=()=>{window.clearTimeout(c),t.longPress!==!1&&(c=window.setTimeout(()=>d.poll(performance.now()),(t.longPressMs??480)+10))},y=T=>{if(!r.has(T.pointerType))return;try{a.setPointerCapture(T.pointerId)}catch{}let v=u(T);d.down(T.pointerId,v.x,v.y,performance.now(),T.pointerType),d.activePointers===1?b():window.clearTimeout(c)},k=T=>{if(!r.has(T.pointerType))return;let v=u(T);d.move(T.pointerId,v.x,v.y,performance.now()),d.state!=="pending"&&window.clearTimeout(c)},I=T=>{if(!r.has(T.pointerType))return;let v=u(T);d.up(T.pointerId,v.x,v.y,performance.now()),d.activePointers===0&&window.clearTimeout(c)},m=T=>{r.has(T.pointerType)&&(d.cancel(T.pointerId),window.clearTimeout(c))},j=T=>{(T.pointerType==="touch"||d.activePointers>0)&&T.preventDefault()};return a.addEventListener("pointerdown",y),a.addEventListener("pointermove",k),a.addEventListener("pointerup",I),a.addEventListener("pointercancel",m),a.addEventListener("lostpointercapture",m),a.addEventListener("contextmenu",j),()=>{window.clearTimeout(c),a.removeEventListener("pointerdown",y),a.removeEventListener("pointermove",k),a.removeEventListener("pointerup",I),a.removeEventListener("pointercancel",m),a.removeEventListener("lostpointercapture",m),a.removeEventListener("contextmenu",j)}}function Sa(a,o,t,r,d,c){let u=a.zoom;if(u<=0||o===u){a.zoom=o;return}let b=o/u,y=d/2+a.panX,k=c/2+a.panY;a.panX=t-d/2-(t-y)*b,a.panY=r-c/2-(r-k)*b,a.zoom=o}var Ta=!1,Ne=!1;function ao(){return typeof matchMedia=="function"?matchMedia("(pointer: coarse)"):null}function Tn(){return Ne}function $a(){let a=window.innerWidth,o=window.innerHeight;return{width:a,height:o,portrait:o>a,short:o<=500,narrow:a<=600,touch:Ne}}function oo(){return typeof matchMedia=="function"&&matchMedia("(display-mode: standalone), (display-mode: fullscreen)").matches||navigator.standalone===!0}function kn(a){Ne!==a&&(Ne=a,document.documentElement.classList.toggle("is-touch",a),window.dispatchEvent(new CustomEvent("juno:viewport",{detail:$a()})))}function Sn(){let a=$a(),o=document.documentElement;o.classList.toggle("is-short",a.short),o.classList.toggle("is-narrow",a.narrow),o.classList.toggle("is-portrait",a.portrait),o.classList.toggle("is-landscape",!a.portrait),o.classList.toggle("is-standalone",oo()),o.style.setProperty("--app-h",`${a.height}px`),o.style.setProperty("--app-w",`${a.width}px`),window.dispatchEvent(new CustomEvent("juno:viewport",{detail:a}))}function $n(){if(Ta)return;Ta=!0;let a=ao();Ne=!!a?.matches,document.documentElement.classList.toggle("is-touch",Ne),a?.addEventListener?.("change",r=>kn(r.matches)),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"?kn(!0):r.pointerType==="mouse"&&!a?.matches&&kn(!1)},{capture:!0,passive:!0});let o=0,t=()=>{cancelAnimationFrame(o),o=requestAnimationFrame(Sn)};window.addEventListener("resize",t),window.addEventListener("orientationchange",()=>setTimeout(Sn,120)),window.visualViewport?.addEventListener("resize",t),document.addEventListener("gesturestart",r=>r.preventDefault(),{passive:!1}),document.addEventListener("dblclick",r=>{Ne&&r.preventDefault()}),Sn()}async function Ea(){let a=document.documentElement;try{document.fullscreenElement||(a.requestFullscreen?await a.requestFullscreen({navigationUI:"hide"}):a.webkitRequestFullscreen&&await a.webkitRequestFullscreen())}catch{}try{let o=screen.orientation;o?.lock&&await o.lock("landscape")}catch{}return!!document.fullscreenElement}async function La(){try{document.fullscreenElement&&await document.exitFullscreen()}catch{}}function we(a=8){if(Ne)try{navigator.vibrate?.(a)}catch{}}var Ma="juno-shared-ui-css",ro=`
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
`;function Ba(){if(typeof document>"u"||document.getElementById(Ma))return;let a=document.createElement("style");a.id=Ma,a.textContent=ro,document.head.appendChild(a)}var io="juno-stage-editor-css-";function Ia(a){Ba();let o=`${io}${a}`;if(document.getElementById(o))return;let t=`#${a}`,r=`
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
`,d=document.createElement("style");d.id=o,d.textContent=r,document.head.appendChild(d)}function Ha(a){return`
  <div class="app">
    <header class="topbar">
      <div class="tb-group tb-group-left">
        ${a?'<button id="editorBackBtn" type="button" class="btn btn-sm" aria-label="Voltar ao Jogo">\u2190 <span class="tb-label">Voltar ao Jogo</span></button>':'<a id="editorBackLink" href="./index.html" class="btn btn-sm" aria-label="Voltar ao Jogo">\u2190 <span class="tb-label">Jogo</span></a>'}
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
        ${a?'<button id="sendToFlowBtn" type="button" class="btn btn-flow btn-sm" title="Salvar fase e posicionar no Fluxograma / Mapa">\u25C8 Fluxograma &amp; Mapa</button>':""}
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
        ${a?'<button id="mSendToFlowBtn" type="button" class="btn btn-flow btn-sm">\u25C8 Fluxo</button>':""}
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
  `}var Vt=15,Bn=[[248,206,76],[76,204,250],[108,232,134],[244,152,86],[224,124,240],[248,113,133],[129,140,248],[45,212,191]];function so(a,o,t){let r=(1-Math.abs(2*t-1))*o,d=(a%360+360)%360/60,c=r*(1-Math.abs(d%2-1)),u=0,b=0,y=0;d<1?(u=r,b=c):d<2?(u=c,b=r):d<3?(b=r,y=c):d<4?(b=c,y=r):d<5?(u=c,y=r):(u=r,y=c);let k=t-r/2;return[Math.round((u+k)*255),Math.round((b+k)*255),Math.round((y+k)*255)]}function lo(a){return a>=0&&a<Bn.length?Bn[a]:so(a*137.5,.78,.64)}function En(a,o=1){return`rgba(${a[0]}, ${a[1]}, ${a[2]}, ${o})`}function Pa(a,o,t){let r=0,d=0;for(let c=0;c<4;c++){let u=t[c],b=t[(c+1)%4],y=(b.x-u.x)*(o-u.y)-(b.y-u.y)*(a-u.x);y>=0&&r++,y<=0&&d++}return r===4||d===4}function co(a,o,t=.14){a.beginPath();for(let r=0;r<4;r++){let d=o[(r+3)%4],c=o[r],u=o[(r+1)%4],b=c.x+(d.x-c.x)*t,y=c.y+(d.y-c.y)*t,k=c.x+(u.x-c.x)*t,I=c.y+(u.y-c.y)*t;r===0?a.moveTo(b,y):a.lineTo(b,y),a.quadraticCurveTo(c.x,c.y,k,I)}a.closePath()}function _t(a){return String(a??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Ln(a){let o=W(a);return o.paintedBackdrop&&!o.paintedBackdrop.imageUrl?.trim()&&delete o.paintedBackdrop,o}function he(a,o,t){document.activeElement!==a&&(a.value=String(Number(o.toFixed(t))))}function ke(a){a.paintedBackdrop?(a.paintedBackdrop.elevOffsets=a.paintedBackdrop.elevOffsets??{},a.paintedBackdrop.tileHeightOffsets=a.paintedBackdrop.tileHeightOffsets??{},a.paintedBackdrop.fitMode=a.paintedBackdrop.fitMode??"cover",a.paintedBackdrop.floorScale=a.paintedBackdrop.floorScale??1,a.paintedBackdrop.floorOffsetX=a.paintedBackdrop.floorOffsetX??0,a.paintedBackdrop.floorOffsetY=a.paintedBackdrop.floorOffsetY??0,a.paintedBackdrop.floorOpacity=a.paintedBackdrop.floorOpacity??1):a.paintedBackdrop={imageUrl:"",imageAspect:16/9,originU:.5,originV:.25,vxU:.042,vxV:.028,vyU:-.042,vyV:.028,dzV:-.075,fitMode:"contain",floorScale:.92,floorOffsetX:0,floorOffsetY:0,floorOpacity:1,elevOffsets:{},tileHeightOffsets:{}},a.skyBackgroundUrl||(a.skyBackgroundUrl="./assets/bg/sky-clouds-juno.jpg"),a.blockedTiles||(a.blockedTiles=[]),a.floorNames||(a.floorNames={}),pt(a),oa(a),Y(a)}function Ca(a,o=1600,t=!0){return new Promise((r,d)=>{let c=new FileReader;c.onerror=()=>d(new Error("Falha ao ler arquivo.")),c.onload=()=>{let u=new Image;u.onerror=()=>d(new Error("Imagem inv\xE1lida.")),u.onload=()=>{let b=Math.min(1,o/Math.max(u.naturalWidth,u.naturalHeight)),y=Math.max(1,Math.round(u.naturalWidth*b)),k=Math.max(1,Math.round(u.naturalHeight*b)),I=document.createElement("canvas");I.width=y,I.height=k;let m=I.getContext("2d");if(!m){r({dataUrl:String(c.result),aspect:u.naturalWidth/u.naturalHeight});return}m.drawImage(u,0,0,y,k);let T=(t||a.type==="image/png"?"image/png":"image/jpeg")==="image/png"?I.toDataURL("image/png"):I.toDataURL("image/jpeg",.88);r({dataUrl:T,aspect:y/k})},u.src=String(c.result)},c.readAsDataURL(a)})}var Mn=[{key:"originU",label:"Origem U",min:-.2,max:1.2,step:5e-4,digits:4},{key:"originV",label:"Origem V",min:-.2,max:1.2,step:5e-4,digits:4},{key:"vxU",label:"Eixo X.u",min:.005,max:.16,step:2e-4,digits:4},{key:"vxV",label:"Eixo X.v",min:-.1,max:.1,step:2e-4,digits:4},{key:"vyU",label:"Eixo Y.u",min:-.16,max:.04,step:2e-4,digits:4},{key:"vyV",label:"Eixo Y.v",min:-.1,max:.1,step:2e-4,digits:4},{key:"dzV",label:"Altura Z",min:-.3,max:-.005,step:5e-4,digits:4},{key:"imageAspect",label:"Aspect",min:.4,max:3.2,step:.001,digits:3}],po={images:"\u{1F5BC} Modo Imagens",calibrate:"\u{1F4D0} Modo Calibra\xE7\xE3o 3D",tiles:"\u{1F9F1} Modo Layers Independentes",terrain:"\u26F0 Modo Terreno",entities:"\u2694 Modo Entidades"},uo={calibrate:"tile-select",tiles:"tile-add",terrain:"terr-stone",entities:"prop-crate"};async function mo(a){$n();let o=a?.root??document.body,t=a?.hostId||o.id||"junoStageEditorRoot";o.id||(o.id=t),Ia(t),o.innerHTML=Ha(!!a?.onBack);let r=e=>o.querySelector(`#${e}`)??document.getElementById(e),d=e=>o.querySelectorAll(e),c=e=>{r("cursorCoord").textContent=e;let n=o.querySelector("#mobileCoordPill");n&&(n.textContent=e)},u=!0,b=!1,y=!1,k=0,I=r("editorCanvas"),m=I.getContext("2d"),j=await xa(),T=[],v=!1,F=await yn();T=F.stages,v=F.diskAvailable;let H="builtin:0",s=W($e[0]);function Se(){let e=r("diskBadge"),n=o.querySelector("#mDiskBadge");v?(e.className="disk-pill online",e.textContent="\u25CF Projeto",e.title='Conectado ao servidor local \u2014 "Salvar" grava diretamente em assets/stages/*.json',n&&(n.className="disk-pill online",n.textContent="\u25CF Projeto")):(e.className="disk-pill local",e.textContent="\u25CF Local",e.title='Modo navegador (localStorage). Rode "npm run dev" para gravar direto em assets/stages/*.json',n&&(n.className="disk-pill local",n.textContent="\u25CF Local"))}Se();function Le(){let e=da();if(e){if(e.startsWith("project:")){let i=e.slice(8),l=T.find(p=>p.id===i);if(l)return{stage:W(l),ref:e}}else if(e.startsWith("custom:")){let i=e.slice(7),l=Ke().find(p=>p.id===i);if(l)return{stage:W(l),ref:e}}else if(e.startsWith("builtin:")){let i=Number(e.slice(8));if($e[i])return{stage:W($e[i]),ref:e}}else if(e==="draft"){let i=Nt();if(i)return{stage:W(i),ref:"draft"}}}let n=Nt();return n?{stage:W(n),ref:"draft"}:T.length>0?{stage:W(T[0]),ref:`project:${T[0].id}`}:{stage:W($e[0]),ref:"builtin:0"}}let qt=Le();s=qt.stage,H=qt.ref,ke(s);let ce=[],Me=[],K="images",w="tile-add",V=s.layers[s.layers.length-1]?.id??s.layers[0].id,pe=1,Qe="square",In=.001,Hn="N",Ue="W",Pn=2,Be=2,Wt=!1,$t="exact",M=null,oe=null,ne=null,ft=null,Cn=0,An=null,et=null,Et=!1,bt=null,Ae=null,C={wireframe:!0,elevColors:!0,skirts3D:!0,showBg:!0,showEntities:!0,showHandles:!1,ghostGrid:!0,soloFloor:!1,dimInactive:!0,gridOpacity:.78,axisSpan:4},q={zoom:1,panX:0,panY:0,rotation:0,tileW:64,tileH:32,elevH:20},gt=1,ue=900,me=600,Gt=null;function A(e,n=!1){let i=r("editorToast");i.textContent=e,i.classList.toggle("err",n),i.classList.remove("hidden"),Gt!==null&&window.clearTimeout(Gt),Gt=window.setTimeout(()=>i.classList.add("hidden"),2800)}function J(e){let n=performance.now();n-Cn<900||(Cn=n,A(`"${e}" est\xE1 travada \u{1F512}`,!0))}function Q(){return pt(s)}function X(){let e=Q(),n=e.find(i=>i.id===V);return n||(n=e[0],V=n.id),n}function ye(e){return Q().find(n=>n.id===e)}function Lt(e){let n=Math.max(0,Q().indexOf(e));return lo(e.elev>=0&&n<Bn.length?e.elev:n)}function zn(e,n,i){return lt(te(e,n),Pe(e,n),s.paintedBackdrop?.dzV,i)}function ze(){let e=r("canvasWrap");gt=Math.min(2,window.devicePixelRatio||1),ue=e.clientWidth||800,me=e.clientHeight||600,I.width=Math.floor(ue*gt),I.height=Math.floor(me*gt),m.setTransform(gt,0,0,gt,0,0)}function O(){ce.push(JSON.stringify(s)),ce.length>50&&ce.shift(),Me=[]}function B(){y=!0,Y(s);let e=gn(s);r("autosaveStatus").textContent=e.ok?"Rascunho salvo":"\u26A0 Exporte ou salve em disco"}async function fe(){s.skyBackgroundUrl&&await Tt(j,s.skyBackgroundUrl).catch(()=>null),s.paintedBackdrop?.imageUrl&&await Tt(j,s.paintedBackdrop.imageUrl).catch(()=>null)}function Yt(){let e=r("stagePicker");e.innerHTML="";let n=(f,g)=>{if(g.length===0)return;let $=document.createElement("optgroup");$.label=f;for(let x of g){let S=document.createElement("option");S.value=x.value,S.textContent=x.text,$.appendChild(S)}e.appendChild($)};n("Salvas no Projeto (assets/stages/)",T.map(f=>({value:`project:${f.id}`,text:`\u{1F4BE} ${f.name}`})));let i=new Set(T.map(f=>f.id)),l=Ke().filter(f=>!i.has(f.id));n("Salvas no Navegador",l.map(f=>({value:`custom:${f.id}`,text:`\u2605 ${f.name}`}))),n("Fases do Jogo",$e.map((f,g)=>({value:`builtin:${g}`,text:`Fase ${f.number}: ${f.name}`}))),n("Rascunho",[{value:"draft",text:"\u{1F4DD} Rascunho Atual"}]),Array.from(e.options).some(f=>f.value===H)&&(e.value=H);let p=H.startsWith("project:")||H.startsWith("custom:");r("delStageBtn").classList.toggle("hidden",!p);let h=o.querySelector("#mDelStageBtn");h&&h.classList.toggle("hidden",!p)}function Ve(e,n){return e<0||n<0||e>=s.gridSize||n>=s.gridSize?-1:s.elevMap[n]?.[e]??-1}function Zt(e){return C.soloFloor?e.id===V:e.visible!==!1}function jn(e,n){let i=s.gridSize,l=[];if(pe===1)return e>=0&&n>=0&&e<i&&n<i&&l.push({x:e,y:n}),l;if(pe===2){for(let h=0;h<=1;h++)for(let f=0;f<=1;f++){let g=e+f,$=n+h;g>=0&&$>=0&&g<i&&$<i&&l.push({x:g,y:$})}return l}let p=Math.floor(pe/2);for(let h=-p;h<=p;h++)for(let f=-p;f<=p;f++){if(Qe==="diamond"&&Math.abs(f)+Math.abs(h)>p)continue;let g=e+f,$=n+h;g>=0&&$>=0&&g<i&&$<i&&l.push({x:g,y:$})}return l}function tt(e,n,i){let l=s.paintedBackdrop,p=Fe(l,q,ue,me),h=Q(),f=s.gridSize,g=new Map;h.forEach(($,x)=>{if(i){if($.id!==i)return}else if(!Zt($))return;for(let S of Object.values($.tiles)){let P=S.x+S.y;g.has(P)||g.set(P,[]),g.get(P).push({layer:$,tile:S,score:zn($,S,x)})}});for(let $=(f-1)*2;$>=0;$--){let x=g.get($);if(x){x.sort((S,P)=>P.score-S.score);for(let S of x){let P=te(S.layer,S.tile),E=Pe(S.layer,S.tile),L=mt(S.tile.x,S.tile.y,P,l,p,E);if(Pa(e,n,L))return{layerId:S.layer.id,x:S.tile.x,y:S.tile.y}}}}return null}function Aa(e,n){let i=X(),l=tt(e,n,i.id);if(l)return{x:l.x,y:l.y};let p=s.paintedBackdrop,h=Fe(p,q,ue,me),f=i.offsetZ??0,g=s.gridSize;for(let $=(g-1)*2;$>=0;$--)for(let x=g-1;x>=0;x--){let S=$-x;if(S<0||S>=g)continue;let P=mt(x,S,i.elev,p,h,f);if(Pa(e,n,P))return{x,y:S}}return null}function Jt(e,n){if(K==="entities"&&(w.startsWith("prop-")||w.startsWith("spawn-")||w.startsWith("deploy-"))){if($t==="active-layer"){let $=tt(e,n,X().id);return{coord:$?{x:$.x,y:$.y}:null,ref:$}}let g=tt(e,n);return{coord:g?{x:g.x,y:g.y}:null,ref:g}}if(K==="tiles"&&w!=="tile-select"){let g=Aa(e,n),$=X(),x=g&&$.tiles[`${g.x},${g.y}`]?{layerId:$.id,x:g.x,y:g.y}:null;return{coord:g,ref:x}}let l=tt(e,n);if(l)return{coord:{x:l.x,y:l.y},ref:l};let p=s.paintedBackdrop,h=Fe(p,q,ue,me);return{coord:wa(e,n,s.gridSize,p,h,Ve),ref:null}}function za(){let e=r("calControlsContainer");e.innerHTML="";for(let n of Mn){let i=document.createElement("div");i.className="cal-row",i.innerHTML=`
        <span class="cal-lbl">${n.label}</span>
        <input id="calR_${n.key}" type="range" min="${n.min}" max="${n.max}" step="${n.step}" />
        <input id="calN_${n.key}" type="number" min="${n.min-.5}" max="${n.max+.5}" step="${n.step}" class="num-inp" />
        <div class="nudge-pair">
          <button type="button" class="nudge-btn" data-dir="-1">\u2212</button>
          <button type="button" class="nudge-btn" data-dir="1">+</button>
        </div>
      `;let l=i.querySelector(`#calR_${n.key}`),p=i.querySelector(`#calN_${n.key}`),h=f=>{if(!Number.isFinite(f))return;let g=n.key==="imageAspect"?Math.max(.2,Math.min(5,f)):f;s.paintedBackdrop[n.key]=g,l.value=String(Math.max(n.min,Math.min(n.max,g))),he(p,g,n.digits),be(),B()};l.oninput=()=>h(Number(l.value)),p.oninput=()=>{let f=Number(p.value);Number.isFinite(f)&&h(f)},i.querySelectorAll(".nudge-btn").forEach(f=>{f.onclick=()=>{O(),h(s.paintedBackdrop[n.key]+Number(f.dataset.dir)*In),ht()}}),e.appendChild(i)}}function ht(){let e=s.paintedBackdrop;for(let n of Mn){let i=o.querySelector(`#calR_${n.key}`),l=o.querySelector(`#calN_${n.key}`);i&&(i.value=String(Math.max(n.min,Math.min(n.max,e[n.key])))),l&&he(l,e[n.key],n.digits)}be()}function be(){let e=s.paintedBackdrop,n=Fe(e,q,ue,me),i=Ee(0,0,0,e,n,!1,0);r("roTileW").textContent=`${i.tw.toFixed(1)}px`,r("roTileH").textContent=`${i.th.toFixed(1)}px`,r("roElevH").textContent=`${i.eh.toFixed(1)}px`,r("roRatio").textContent=i.th>.1?(i.tw/i.th).toFixed(2):"\u2014"}function He(){let e=r("elevOffsetsContainer");e.innerHTML="";for(let n of Q()){let i=Lt(n),l=n.offsetZ??0,p=document.createElement("div");p.className="elev-off-row",p.innerHTML=`
        <span class="elev-badge" title="${_t(n.name)}"><i class="swatch" style="background:${En(i)}"></i>Z${n.elev}</span>
        <input type="range" min="-0.3" max="0.3" step="0.001" value="${l}" />
        <input type="number" min="-0.6" max="0.6" step="0.001" value="${Number(l.toFixed(3))}" class="num-inp" />
      `;let[h,f]=Array.from(p.querySelectorAll("input")),g=$=>{Number.isFinite($)&&(n.offsetZ=$,h.value=String(Math.max(-.3,Math.min(.3,$))),he(f,$,3),n.id===V&&he(r("activeLayerZNum"),$,3),B())};h.oninput=()=>g(Number(h.value)),f.oninput=()=>g(Number(f.value)),e.appendChild(p)}}function G(){let e=r("layersList");e.innerHTML="";let n=Q(),i=X(),l=new Map;for(let g of n)for(let $ of Object.keys(g.tiles))l.set($,(l.get($)??0)+1);let p=(g,$)=>{let x=Q(),S=x.findIndex(L=>L.id===g);if(S<0)return;let P=S+$;if(P<0||P>=x.length)return;O();let[E]=x.splice(S,1);x.splice(P,0,E),ut(s),V=E.id,G(),He(),ee(),je(),ge(),B(),we(8),A(`"${E.name}" movida para o Andar Z${E.elev}!`)},h=[...n].reverse();for(let g of h){let $=n.indexOf(g),x=$<n.length-1,S=$>0,P=Lt(g),E=Object.keys(g.tiles).length,L=Object.keys(g.tiles).filter(R=>(l.get(R)??0)>1).length,N=g.id===i.id,D=g.visible===!1,U=!!g.locked,z=document.createElement("div");z.className=`layer-item ${N?"active":""} ${U?"locked":""} ${D?"hidden-layer":""} ${L>0?"overlapping-hint":""}`,z.draggable=!0,z.dataset.layerId=g.id,z.innerHTML=`
        <span class="drag-grip" title="Arraste para reordenar andar">\u22EE\u22EE</span>
        <div class="layer-color" style="background:${En(P)}"></div>
        <div class="layer-mid">
          <div class="layer-top">
            <span class="layer-lvl">Z${g.elev}</span>
            <input type="text" class="layer-name-inp" value="${_t(g.name)}" />
          </div>
          <span class="layer-sub">${E} tile${E===1?"":"s"}${L>0?` \u2022 ${L} sobrep.`:""}${U?" \u2022 travada":""}${D?" \u2022 oculta":""}</span>
        </div>
        <div class="layer-actions">
          <button type="button" class="icon-btn move-btn move-up-btn" title="Subir andar" aria-label="Subir andar" ${x?"":"disabled"}>\u25B2</button>
          <button type="button" class="icon-btn move-btn move-down-btn" title="Descer andar" aria-label="Descer andar" ${S?"":"disabled"}>\u25BC</button>
          <button type="button" class="icon-btn eye-btn ${D?"off":"on"}" title="${D?"Mostrar layer":"Ocultar layer"}" aria-label="${D?"Mostrar layer":"Ocultar layer"}">${D?"\u{1F6AB}":"\u{1F441}"}</button>
          <button type="button" class="icon-btn lock-btn ${U?"on":""}" title="${U?"Destravar layer":"Travar layer"}" aria-label="${U?"Destravar layer":"Travar layer"}">${U?"\u{1F512}":"\u{1F513}"}</button>
          <button type="button" class="icon-btn del del-btn" title="Excluir layer" aria-label="Excluir layer">${et===g.id?"?":"\u{1F5D1}"}</button>
        </div>
      `,z.querySelector(".move-up-btn").onclick=R=>{R.stopPropagation(),p(g.id,1)},z.querySelector(".move-down-btn").onclick=R=>{R.stopPropagation(),p(g.id,-1)},z.addEventListener("dragstart",R=>{ft=g.id,z.classList.add("dragging"),R.dataTransfer&&(R.dataTransfer.effectAllowed="move",R.dataTransfer.setData("text/plain",g.id))}),z.addEventListener("dragend",()=>{ft=null,e.querySelectorAll(".layer-item").forEach(R=>{R.classList.remove("dragging","drop-above","drop-below")})}),z.addEventListener("dragover",R=>{if(R.preventDefault(),!ft||ft===g.id)return;let _=z.getBoundingClientRect(),ae=R.clientY<_.top+_.height/2;z.classList.toggle("drop-above",ae),z.classList.toggle("drop-below",!ae)}),z.addEventListener("dragleave",()=>{z.classList.remove("drop-above","drop-below")}),z.addEventListener("drop",R=>{R.preventDefault();let _=ft||R.dataTransfer?.getData("text/plain");if(z.classList.remove("drop-above","drop-below"),!_||_===g.id)return;let ae=z.getBoundingClientRect(),Ge=R.clientY<ae.top+ae.height/2;O();let it=Q(),le=it.findIndex(Re=>Re.id===_),st=it.findIndex(Re=>Re.id===g.id);if(le<0||st<0)return;let[Ye]=it.splice(le,1),Ze=it.findIndex(Re=>Re.id===g.id),fn=Ge?Ze+1:Ze;it.splice(fn,0,Ye),ut(s),V=Ye.id,G(),He(),ee(),je(),ge(),B(),A(`"${Ye.name}" movida para o Andar Z${Ye.elev}!`)});let se=z.querySelector(".layer-name-inp");se.onclick=R=>R.stopPropagation(),se.oninput=()=>{g.name=se.value,g.id===V&&(r("activeLayerTitle").textContent=`${g.name} ativa`),B()},z.querySelector(".eye-btn").onclick=R=>{R.stopPropagation(),g.visible=D,G(),B()},z.querySelector(".lock-btn").onclick=R=>{R.stopPropagation(),g.locked=!U,G(),B()},z.querySelector(".del-btn").onclick=R=>{if(R.stopPropagation(),n.length<=1){A("Mantenha pelo menos 1 layer.",!0);return}if(U){J(g.name);return}if(et!==g.id){et=g.id,G(),A(`Clique novamente para excluir "${g.name}".`),window.setTimeout(()=>{et===g.id&&(et=null,G())},3e3);return}et=null,O(),s.layers=n.filter(_=>_.id!==g.id);for(let _ of Object.keys(s.props))ct(_)?.layerId===g.id&&delete s.props[_];for(let _ of s.spawns)_.layerId===g.id&&(_.layerId=void 0);ut(s),M?.layerId===g.id&&(M=null),V===g.id&&(V=s.layers[0].id),G(),He(),ee(),je(),ge(),B(),A(`Layer "${g.name}" removida \u2014 andares reindexados.`)},z.onclick=()=>{V=g.id,G()},e.appendChild(z)}r("activeLayerTitle").textContent=`${i.name} ativa`;let f=o.querySelector("#entActiveLayerInfo");f&&(f.textContent=$t==="active-layer"?`Colocando exclusivamente em "${i.name}" (Z${i.elev}).`:"Colocando no tile exato sob o mouse (qualquer andar vis\xEDvel)."),he(r("activeLayerElevNum"),i.elev,0),he(r("activeLayerZNum"),i.offsetZ??0,3),r("valFloors").textContent=`${n.length} layer${n.length===1?"":"s"}`}function Z(){ke(s);let e=s.paintedBackdrop;r("metaName").value=s.name,r("metaSub").value=s.subtitle,r("metaId").value=s.id,r("metaTheme").value=s.theme,r("metaTurnLimit").value=String(s.turnLimit),r("metaMaxDeploy").value=String(s.maxDeploy??3),r("gridSizeInput").value=String(s.gridSize);let n=r("bgThumb");s.skyBackgroundUrl?(n.src=s.skyBackgroundUrl,n.style.visibility="visible"):(n.removeAttribute("src"),n.style.visibility="hidden"),r("bgUrlInp").value=s.skyBackgroundUrl?.startsWith("data:")?"(upload local)":s.skyBackgroundUrl??"";let i=r("floorThumb");e.imageUrl?(i.src=e.imageUrl,i.style.visibility="visible"):(i.removeAttribute("src"),i.style.visibility="hidden"),r("floorUrlInp").value=e.imageUrl?.startsWith("data:")?"(upload local)":e.imageUrl??"",r("floorFit").value=e.fitMode??"cover";let l=e.floorScale??1,p=e.floorOffsetX??0,h=e.floorOffsetY??0,f=e.floorOpacity??1;r("floorScale").value=String(Math.max(.2,Math.min(2.2,l))),he(r("floorScaleNum"),l*100,1),r("floorOffX").value=String(Math.max(-.5,Math.min(.5,p))),he(r("floorOffXNum"),p,3),r("floorOffY").value=String(Math.max(-.5,Math.min(.5,h))),he(r("floorOffYNum"),h,3),r("floorOpacity").value=String(f),he(r("floorOpacityNum"),f*100,0),d("[data-grid-preset]").forEach(g=>{g.classList.toggle("active",Number(g.dataset.gridPreset)===s.gridSize)}),ht(),G(),He(),ee(),je(),ge(),Yt()}function ee(){let e=r("calSelectedTileBox"),n=r("tileInspBody"),i=M?ye(M.layerId):void 0,l=M&&i?i.tiles[`${M.x},${M.y}`]:void 0;if(!M||!i||!l){r("calSelTileTitle").textContent="Nenhum tile selecionado",r("calSelTileOff").disabled=!0,r("calSelTileOffNum").disabled=!0,r("calSelTileReset").disabled=!0,e.classList.remove("highlight"),r("tileInspTitle").textContent='Clique com "\u2316 Selecionar" no mapa',n.classList.add("hidden");return}let p=te(i,l),h=l.offsetZ??0,f=`(${l.x}, ${l.y}) \u2022 Z${p}`;r("calSelTileTitle").textContent=`${i.name} \u2014 ${f}`;let g=r("calSelTileOff"),$=r("calSelTileOffNum");g.disabled=!1,$.disabled=!1,g.value=String(Math.max(-.3,Math.min(.3,h))),he($,h,3),r("calSelTileReset").disabled=!1,e.classList.add("highlight"),r("tileInspTitle").textContent=f,r("inspLayerBadge").textContent=`Layer: ${i.name} (Z${i.elev})`,r("inspActivateLayerBtn").classList.toggle("hidden",i.id===V),n.classList.remove("hidden"),r("inspOffRange").disabled=!1,r("inspOffNum").disabled=!1,r("inspOffRange").value=String(Math.max(-.4,Math.min(.4,h))),he(r("inspOffNum"),h,3),r("inspBlocked").checked=!!l.blocked,r("inspBlocked").disabled=!1}function je(){let e=r("spawnsList");e.innerHTML="";for(let n of s.spawns){let i=ie(s,n.x,n.y,n.layerId),l=i?i.elev:Ve(n.x,n.y),p=i?.layerName?` \u2022 ${i.layerName}`:"",h=document.createElement("div");h.className=`spawn-row ${n.team}`,h.innerHTML=`
        <img src="./assets/portraits/${n.sprite}.png" alt="${_t(n.name)}" />
        <div class="sr-meta">
          <strong>${_t(n.name)}${n.isBoss?" \u{1F451}":""}</strong>
          <span>(${n.x}, ${n.y}) \u2022 Z${l}${p} \u2022 Salto ${n.jump} \u2022 ${n.facing}</span>
        </div>
        <button type="button" class="sr-del" title="Remover">\u2715</button>
      `,h.onclick=()=>{i?.layerId&&(M={layerId:i.layerId,x:n.x,y:n.y}),ee()},h.querySelector(".sr-del").onclick=f=>{f.stopPropagation(),O(),s.spawns=s.spawns.filter(g=>g.id!==n.id),je(),ge(),B()},e.appendChild(h)}}function ge(){Y(s);let e=ia(s);r("valTiles").textContent=`${e.walkableTiles} tiles`,r("valFloors").textContent=`${Q().length} layer${Q().length===1?"":"s"}`,r("valRing").textContent=`${e.ringoutEdgeTiles} bordas`,r("valHeroes").textContent=`${e.heroCount} her\xF3is`,r("valEnemies").textContent=`${e.enemyCount} inimigos`,r("valBarrels").textContent=`${e.barrelCount} ${e.barrelCount===1?"barril":"barris"}`;let n=r("valStatus"),i=[...e.errors.map(l=>`\u26D4 ${l}`),...e.warnings.map(l=>`\u26A0 ${l}`)];i.length===0?(n.className="val-pill ok",n.textContent="\u2713 Mapa v\xE1lido",n.title="Sem erros ou avisos."):(n.className=e.errors.length>0?"val-pill err":"val-pill warn",n.textContent=`${e.errors.length>0?"\u26D4":"\u26A0"} ${i.length} aviso(s)`,n.title=i.join(`
`))}function On(){let e=s.paintedBackdrop,n=Fe(e,q,ue,me),i=C.axisSpan,l=Ee(0,0,0,e,n,!1,0),p=Ee(i,0,0,e,n,!1,0),h=Ee(0,i,0,e,n,!1,0),f=Ee(0,0,1,e,n,!1,0);return{origin:{x:l.sx,y:l.sy},x:{x:p.sx,y:p.sy},y:{x:h.sx,y:h.sy},z:{x:f.sx,y:f.sy}}}function ja(e,n,i){let l=`${e},${n}`,p=(i?ye(i):void 0)??X();if(w==="tile-add")return p.locked?(J(p.name),!1):p.tiles[l]?!1:(p.tiles[l]={x:e,y:n},!0);if(w==="tile-erase")return p.locked?(J(p.name),!1):p.tiles[l]?(delete p.tiles[l],Rt(s,e,n,p.id),M?.layerId===p.id&&M.x===e&&M.y===n&&(M=null),!0):!1;if(w==="elev-up"){if(p.locked)return J(p.name),!1;let h=p.tiles[l];if(!h)return p.tiles[l]={x:e,y:n,elev:p.elev},!0;let f=Math.min(Vt,te(p,h)+1);return f===te(p,h)?!1:(h.elev=f,!0)}if(w==="elev-down"){if(p.locked)return J(p.name),!1;let h=p.tiles[l];if(!h)return!1;let f=te(p,h);return f<=0?!1:(h.elev=f-1,!0)}if(w==="terr-stone"||w==="terr-grass"||w==="terr-sand"||w==="terr-water"){if(p.locked)return J(p.name),!1;p.tiles[l]||(p.tiles[l]={x:e,y:n});let h=p.tiles[l];return delete h.bridge,h.terrain=w==="terr-water"?"water":w==="terr-stone"?"stone":w==="terr-grass"?"grass":"sand",!0}if(w==="bridge-wood"||w==="bridge-stone")return p.locked?(J(p.name),!1):(p.tiles[l]||(p.tiles[l]={x:e,y:n}),p.tiles[l].bridge={axis:"y",style:w==="bridge-wood"?"wood":"stone"},!0);if(w==="stair")return p.locked?(J(p.name),!1):(p.tiles[l]||(p.tiles[l]={x:e,y:n}),p.tiles[l].stair=Hn,!0);if(w==="blocked")return p.locked?(J(p.name),!1):(p.tiles[l]||(p.tiles[l]={x:e,y:n}),p.tiles[l].blocked=!0,!0);if(w==="clear-meta"){if(p.locked)return J(p.name),!1;let h=p.tiles[l];return h?(h.blocked=!1,delete h.terrain,delete h.bridge,delete h.stair,!0):!1}if(w.startsWith("prop-"))return p.locked?(J(p.name),!1):w==="prop-erase"?Rt(s,e,n,p.id):(p.tiles[l]||(p.tiles[l]={x:e,y:n}),aa(s,e,n,p.id,w.replace("prop-","")),!0);if(w==="deploy-tile"||w==="deploy-erase"){if(!p.tiles[l]){if(w==="deploy-erase")return!1;p.tiles[l]={x:e,y:n}}s.deployTiles||(s.deployTiles=[]);let h=s.deployTiles.findIndex(f=>f.x===e&&f.y===n&&(!f.layerId||f.layerId===p.id));return w==="deploy-erase"?h<0?!1:(s.deployTiles.splice(h,1),!0):h>=0?!1:(s.deployTiles.push({x:e,y:n,layerId:p.id}),!0)}if(w==="spawn-erase"){let h=s.spawns.length;return s.spawns=s.spawns.filter(f=>!Xt(f,e,n,p.id)),je(),s.spawns.length!==h}return w.startsWith("spawn-")?p.locked?(J(p.name),!1):(p.tiles[l]||(p.tiles[l]={x:e,y:n}),Da(w,e,n,p.id),je(),!0):!1}function Oa(e,n){let i=X();if(i.locked){J(i.name);return}if(i.tiles[`${e},${n}`])return;let l=s.gridSize,p=[{x:e,y:n}],h=new Set([`${e},${n}`]),f=0;for(;p.length>0;){let g=p.shift(),$=`${g.x},${g.y}`;i.tiles[$]||(i.tiles[$]={x:g.x,y:g.y},f++);for(let[x,S]of[[1,0],[-1,0],[0,1],[0,-1]]){let P=g.x+x,E=g.y+S;if(P<0||E<0||P>=l||E>=l)continue;let L=`${P},${E}`;h.has(L)||i.tiles[L]||(h.add(L),p.push({x:P,y:E}))}}f>0&&A(`${f} tile(s) preenchidos em "${i.name}".`)}function yt(e,n,i,l){if(w==="tile-select"){let x=i!==void 0&&l!==void 0?tt(i,l):null;if(x)M=x;else{let S=X();M=S.tiles[`${e},${n}`]?{layerId:S.id,x:e,y:n}:null}ee();return}if(w==="tile-fill"){Oa(e,n),G(),ge(),B();return}let p=w.startsWith("prop-")||w.startsWith("spawn-")||w.startsWith("deploy-"),h;if(p){if($t==="active-layer")h=X().id;else if(i!==void 0&&l!==void 0){let x=Jt(i,l);h=x.ref?.layerId??X().id,x.ref&&(e=x.ref.x,n=x.ref.y)}}let g=w==="tile-add"||w==="tile-erase"||w==="elev-up"||w==="elev-down"||w.startsWith("terr-")||w.startsWith("bridge-")||w==="blocked"||w==="clear-meta"?jn(e,n):[{x:e,y:n}],$=!1;for(let x of g)ja(x.x,x.y,h)&&($=!0);if($){Y(s),G(),ee(),ge();let x=h?ye(h):X(),S=x?.tiles[`${e},${n}`],P=S&&x?te(x,S):Ve(e,n);c(`(${e}, ${n}) \u2022 ${P<0?"Vazio":`Z${P}`}`),B()}}function Xt(e,n,i,l){return e.x!==n||e.y!==i?!1:l?(ie(s,e.x,e.y,e.layerId)?.layerId??e.layerId)===l:!0}function Da(e,n,i,l){let p={"spawn-h1":{id:"h1",name:"Cavaleiro Sagrado",lvl:1,team:"hero",role:"Guardi\xE3o \u2022 Luz",emblem:"\u{1F6E1}",emblemBg:"#0369a1",sprite:"knight",x:n,y:i,facing:Ue,maxHp:145,maxPa:3,maxPm:4,spd:13,jump:Math.max(1,Be),flying:!1,layerId:l,skills:["estocada","impacto","investida_solar","bastiao"],passiveId:"baluarte_juno",ultimateId:"egide_aurora"},"spawn-h2":{id:"h2",name:"Arqueiro Real",lvl:1,team:"hero",role:"Atirador \u2022 Vento",emblem:"\u{1F3F9}",emblemBg:"#15803d",sprite:"archer",x:n,y:i,facing:Ue,maxHp:105,maxPa:3,maxPm:4,spd:16,jump:Math.max(1,Be),flying:!1,layerId:l,skills:["flecha_alta","tiro_repulsor","chuva_flechas","salto_acrobatico"],passiveId:"olho_altitude",ultimateId:"tempestade_plumas"},"spawn-h3":{id:"h3",name:"Sacerdotisa",lvl:1,team:"hero",role:"Celeste \u2022 Luz",emblem:"\u271A",emblemBg:"#a16207",sprite:"priestess",x:n,y:i,facing:Ue,maxHp:100,maxPa:3,maxPm:4,spd:14,jump:Math.max(1,Be),flying:!1,layerId:l,skills:["onda_solar","luz_curativa","julgamento_juno","bencao_celeste"],passiveId:"aura_celestial",ultimateId:"halito_sol"},"spawn-h4":{id:"h4",name:"Gatuno",lvl:1,team:"hero",role:"Recruta \u2022 Emboscada",emblem:"\u{1F5E1}",emblemBg:"#0f766e",sprite:"thief",x:n,y:i,facing:Ue,maxHp:112,maxPa:3,maxPm:5,spd:18,jump:Math.max(2,Be),flying:!1,layerId:l,skills:["golpe_sombra","lanca_adaga","passo_fantasma"],passiveId:"instinto_ladino"},"spawn-h5":{id:"h5",name:"Mago",lvl:1,team:"hero",role:"Recruta \u2022 Arcano",emblem:"\u{1F52E}",emblemBg:"#3730a3",sprite:"mage",x:n,y:i,facing:Ue,maxHp:96,maxPa:3,maxPm:4,spd:13,jump:Math.max(1,Be),flying:!1,layerId:l,skills:["seta_ignea","rajada_arcana","escudo_runico"],passiveId:"manto_arcano"}};if(p[e]){s.spawns=s.spawns.filter($=>$.id!==p[e].id&&!Xt($,n,i,l)),s.spawns.push(p[e]);return}let f={"spawn-harpy-wind":{name:"Harpia Vento",sprite:"harpy-wind",role:"Voador \u2022 Vento",hp:82,bg:"#7e22ce",spd:12,skills:["garras","rajada_vento"],flying:!0,emblem:"\u{1FAB6}"},"spawn-harpy-claw":{name:"Harpia Garra",sprite:"harpy-claw",role:"Voador \u2022 Fera",hp:88,bg:"#9a3412",spd:15,skills:["garras","rajada_vento"],flying:!0,emblem:"\u{1FAB6}"},"spawn-harpy-storm":{name:"Harpia Tempestade",sprite:"harpy-storm",role:"Elite \u2022 Raio",hp:112,bg:"#1d4ed8",spd:16,skills:["raio_borrasca","garras"],flying:!0,emblem:"\u{1FAB6}"},"spawn-harpy-queen":{name:"Harpia Rainha",sprite:"harpy-queen",role:"Mini-Boss \u2022 Voador",hp:138,bg:"#991b1b",spd:10,skills:["rajada_real","garras"],flying:!0,emblem:"\u{1F451}",boss:!0},"spawn-stone-golem":{name:"Golem de Pedra",sprite:"stone-golem",role:"Terrestre \u2022 Tanque",hp:175,bg:"#475569",spd:8,skills:["esmagamento_sismico"],flying:!1,emblem:"\u{1FAA8}",atk:24,def:16,mdef:8,kbResist:1},"spawn-cloud-mage":{name:"Mago das Nuvens",sprite:"cloud-mage",role:"Flutuante \u2022 Raio",hp:96,bg:"#0284c7",spd:14,skills:["relampago_nuvem","rajada_vento"],flying:!0,emblem:"\u26A1",matk:26,def:7,mdef:14},"spawn-shield-warden":{name:"Sentinela Blindado",sprite:"shield-warden",role:"Elite \u2022 Escudo",hp:148,bg:"#991b1b",spd:10,skills:["investida_escudo","garras"],flying:!1,emblem:"\u{1F6E1}",atk:22,def:15,mdef:10,kbResist:1}}[e];if(!f)return;s.spawns=s.spawns.filter($=>!Xt($,n,i,l));let g=1;for(;s.spawns.some($=>$.id===`e${g}`);)g++;s.spawns.push({id:`e${g}`,name:f.name,lvl:Pn,team:"enemy",role:f.role,emblem:Wt||f.boss?"\u{1F451}":f.emblem??"\u{1FAB6}",emblemBg:f.bg,sprite:f.sprite,x:n,y:i,facing:Ue,maxHp:f.hp,maxPa:2,maxPm:f.sprite==="stone-golem"?2:3,spd:f.spd,jump:f.flying?Math.max(2,Be):Math.max(1,Be),flying:f.flying??!1,atk:f.atk,matk:f.matk,def:f.def,mdef:f.mdef,kbResist:f.kbResist,isBoss:Wt||f.boss,layerId:l,skills:[...f.skills]})}function Dn(e){let n=Math.max(4,Math.min(24,Math.floor(e)));if(n===s.gridSize)return;O();let i=p=>p.x>=0&&p.y>=0&&p.x<n&&p.y<n;s.gridSize=n;for(let p of Q()){let h={};for(let[f,g]of Object.entries(p.tiles))i(g)&&(h[f]=g);p.tiles=h}s.waterTiles=s.waterTiles.filter(i),s.stoneTiles=(s.stoneTiles??[]).filter(i),s.grassTiles=(s.grassTiles??[]).filter(i),s.sandTiles=(s.sandTiles??[]).filter(i),s.stairs=s.stairs.filter(i),s.bridges=s.bridges.filter(i),s.walls=s.walls.filter(i),s.vines=s.vines.filter(i),s.waterfallEdges=s.waterfallEdges.filter(i),s.blockedTiles=(s.blockedTiles??[]).filter(i),s.deployTiles=(s.deployTiles??[]).filter(i),s.spawns=s.spawns.filter(p=>i(p));let l={};for(let[p,h]of Object.entries(s.props)){let f=ct(p);f&&f.x>=0&&f.y>=0&&f.x<n&&f.y<n&&(l[p]=h)}s.props=l,Y(s),Z(),B(),A(`Malha redimensionada para ${n}\xD7${n}.`)}async function Kt(){Y(s),s.name=s.name.trim()||"Fase Customizada",s.id=s.id.toLowerCase().trim().replace(/[^a-z0-9_-]+/g,"-").replace(/^-+|-+$/g,"")||`fase-${Date.now().toString(36)}`;let e=await ca(s);if(!e.ok)return A(e.error??"Erro ao salvar fase.",!0),!1;if(e.savedTo==="disk"){v=!0,Se();let n=T.findIndex(i=>i.id===s.id);n>=0?T[n]=W(s):T.push(W(s)),H=`project:${s.id}`,Ce(H),Yt(),A(`\u{1F4BE} Salvo em assets/stages/${e.fileName}!`)}else H=`custom:${s.id}`,Ce(H),Yt(),A('\u{1F4BE} Salvo no navegador (rode "npm run dev" para gravar em assets/stages/).');return B(),y=!1,a?.onStageSaved?.(W(s),e.savedTo==="disk"),!0}function Qt(){let e=s.paintedBackdrop;m.clearRect(0,0,ue,me);let n=20;for(let x=0;x<me;x+=n)for(let S=0;S<ue;S+=n)m.fillStyle=(S/n+x/n)%2===0?"#182132":"#202b40",m.fillRect(S,x,n,n);if(C.showBg&&s.skyBackgroundUrl){let x=j.stageBgs[s.skyBackgroundUrl]??j.bg;if(x&&x.complete&&x.naturalWidth>0){let S=Math.max(ue/x.naturalWidth,me/x.naturalHeight)*1.06,P=x.naturalWidth*S,E=x.naturalHeight*S;m.drawImage(x,(ue-P)/2+q.panX*.08,(me-E)/2+q.panY*.06,P,E)}}let i=Fe(e,q,ue,me),l=e.imageUrl?j.stageBgs[e.imageUrl]:null;l&&l.complete&&l.naturalWidth>0&&(m.save(),m.globalAlpha=e.floorOpacity??1,m.drawImage(l,i.x,i.y,i.w,i.h),m.restore());let p=s.gridSize,h=Q(),f=X(),g=new Set;if(oe&&w!=="pan"&&w!=="tile-select"&&w!=="tile-fill"&&!w.startsWith("prop-")&&!w.startsWith("spawn-"))for(let x of jn(oe.x,oe.y))g.add(`${x.x},${x.y}`);if(K==="tiles"&&C.ghostGrid){let x=f.offsetZ??0;m.save();for(let S=0;S<p;S++)for(let P=0;P<p;P++){let E=`${P},${S}`;if(f.tiles[E])continue;let L=mt(P,S,f.elev,e,i,x);m.beginPath(),m.moveTo(L[0].x,L[0].y),m.lineTo(L[1].x,L[1].y),m.lineTo(L[2].x,L[2].y),m.lineTo(L[3].x,L[3].y),m.closePath(),g.has(E)?(m.fillStyle=En(Lt(f),.28),m.fill(),m.strokeStyle=f.locked?"#fca5a5":"#fef08a",m.lineWidth=1.6,m.stroke()):(m.strokeStyle="rgba(220, 232, 248, 0.20)",m.lineWidth=.85,m.stroke())}m.restore()}let $=new Map;h.forEach((x,S)=>{if(Zt(x))for(let P of Object.values(x.tiles)){let E=P.x+P.y;$.has(E)||$.set(E,[]),$.get(E).push({layer:x,tile:P,layerIdx:S,score:zn(x,P,S)})}});for(let x=0;x<=(p-1)*2;x++){let S=$.get(x);if(S){S.sort((P,E)=>P.score-E.score);for(let P of S){let{layer:E,tile:L}=P,{x:N,y:D}=L,U=`${N},${D}`,z=te(E,L),se=Pe(E,L),R=mt(N,D,z,e,i,se),_=Ee(N,D,z,e,i,!1,se),ae=Lt(E),Ge=!!E.locked,le=K==="tiles"&&C.dimInactive&&E.id!==f.id&&!C.soloFloor?.36:1,st=L.blocked===!0,Ye=M?.layerId===E.id&&M.x===N&&M.y===D,Ze=L.terrain,fn=Ze==="water",Re=!!L.bridge,Va=!!L.stair;if(C.skirts3D&&(z>0||Math.abs(se)>.01)){let re=Math.min(26,12*q.zoom),Ie=(ve,xe,ea)=>{m.beginPath(),m.moveTo(ve.x,ve.y),m.lineTo(xe.x,xe.y),m.lineTo(xe.x,xe.y+re),m.lineTo(ve.x,ve.y+re),m.closePath(),m.fillStyle=ea,m.fill()};Ie(R[3],R[2],`rgba(${Math.round(ae[0]*.58)}, ${Math.round(ae[1]*.58)}, ${Math.round(ae[2]*.58)}, ${.42*C.gridOpacity*le})`),Ie(R[2],R[1],`rgba(${Math.round(ae[0]*.34)}, ${Math.round(ae[1]*.34)}, ${Math.round(ae[2]*.34)}, ${.5*C.gridOpacity*le})`)}if(co(m,R,.14),C.elevColors){let re=.32*C.gridOpacity*le,Ie=ae[0],ve=ae[1],xe=ae[2];K==="terrain"&&(Ze==="stone"&&(Ie=203,ve=213,xe=225,re=.42*C.gridOpacity),Ze==="grass"&&(Ie=132,ve=204,xe=22,re=.42*C.gridOpacity),Ze==="sand"&&(Ie=234,ve=197,xe=132,re=.42*C.gridOpacity)),fn&&!Re&&(Ie=56,ve=189,xe=248,re=.44*C.gridOpacity*le),Re&&(Ie=217,ve=152,xe=78,re=.44*C.gridOpacity*le),st&&(Ie=239,ve=68,xe=68,re=.48*C.gridOpacity*le),m.fillStyle=`rgba(${Ie}, ${ve}, ${xe}, ${re})`,m.fill(),(s.deployTiles??[]).some(Ot=>Ot.x===N&&Ot.y===D&&(!Ot.layerId||Ot.layerId===E.id))&&(m.fillStyle=`rgba(56, 189, 248, ${.42*C.gridOpacity*le})`,m.fill(),m.strokeStyle=`rgba(125, 211, 252, ${.95*le})`,m.lineWidth=2,m.stroke())}C.wireframe&&(m.save(),Ge&&K==="tiles"&&m.setLineDash([4,3]),m.strokeStyle=Ye?"#fef08a":st?`rgba(254, 150, 150, ${.9*C.gridOpacity*le})`:Ge&&K==="tiles"?`rgba(248, 250, 252, ${.58*C.gridOpacity})`:`rgba(255, 250, 224, ${.8*C.gridOpacity*le})`,m.lineWidth=Ye?2.9:1.15,m.stroke(),m.restore());let _a=ne?.layerId===E.id&&ne.x===N&&ne.y===D;if(g.has(U)&&E.id===f.id)m.fillStyle=Ge?"rgba(239, 68, 68, 0.34)":"rgba(255, 250, 200, 0.30)",m.fill(),m.strokeStyle=Ge?"#fca5a5":"#ffffff",m.lineWidth=2,m.stroke();else if(_a||oe?.x===N&&oe?.y===D&&K==="tiles"&&E.id===f.id){let re=K==="entities";m.fillStyle=re?"rgba(52, 211, 153, 0.34)":"rgba(255, 255, 220, 0.24)",m.fill(),m.strokeStyle=re?"#6ee7b7":"#fef08a",m.lineWidth=2.6,m.stroke()}if(C.gridOpacity>.3&&_.tw>38){m.font="700 9.5px Inter, sans-serif",m.textAlign="center";let re=Ge&&K==="tiles"?`\u{1F512}${z}`:st?"BLK":Va?`\u2195${z}`:Math.abs(L.offsetZ??0)>5e-4||L.elev!==void 0?`${z}*`:`${z}`;m.fillStyle=`rgba(10, 14, 24, ${.76*le})`,m.fillText(re,_.sx+.7,_.sy+3.7),m.fillStyle=st?"#fecaca":`rgba(255, 253, 244, ${le})`,m.fillText(re,_.sx,_.sy+3)}}}if(C.showEntities){if(S)for(let E of S){let{layer:L,tile:N}=E,D=bn(s.props,s,N.x,N.y,L.id);if(!D||!j.props[D.prop])continue;let U=te(L,N),z=Pe(L,N),se=j.props[D.prop],R=Ee(N.x,N.y,U,e,i,!1,z),_=R.tw*(D.prop==="pillar"?1:D.prop==="pillar-broken"?.9:.72),ae=K==="tiles"&&C.dimInactive&&L.id!==f.id&&!C.soloFloor;m.save(),ae&&(m.globalAlpha=.42),m.drawImage(se,R.sx-_/2,R.sy-_*.88+R.th*.14,_,_),m.restore()}let P=[];for(let E of s.spawns){if(E.x+E.y!==x)continue;let L=ie(s,E.x,E.y,E.layerId),N=L?.layerId?ye(L.layerId):void 0;if(N&&!Zt(N))continue;let D=L?Ee(E.x,E.y,L.elev,e,i,!1,L.offsetZ):Ee(E.x,E.y,Math.max(0,Ve(E.x,E.y)),e,i,!0);P.push({u:E,c:D,layer:N})}P.sort((E,L)=>E.c.sy-L.c.sy);for(let{u:E,c:L,layer:N}of P){let D=j.sprites[E.sprite];if(!D)continue;let U=L.tw*(E.isBoss?1.15:E.flying?1.06:.95),z=N&&K==="tiles"&&C.dimInactive&&N.id!==f.id&&!C.soloFloor;m.save(),z&&(m.globalAlpha=.42),m.fillStyle="rgba(16, 22, 36, 0.32)",m.beginPath(),m.ellipse(L.sx,L.sy+2,L.tw*.25,L.th*.2,0,0,Math.PI*2),m.fill(),m.drawImage(D,L.sx-U/2,L.sy-U*.88+L.th*.12-(E.flying?8*q.zoom:0),U,U),m.restore()}}}if(K==="entities"&&ne&&(w.startsWith("prop-")||w.startsWith("spawn-"))&&w!=="prop-erase"&&w!=="spawn-erase"){let x=ye(ne.layerId),S=x?.tiles[`${ne.x},${ne.y}`];if(x&&S){let P=te(x,S),E=Pe(x,S),L=Ee(S.x,S.y,P,e,i,!1,E);if(m.save(),m.globalAlpha=.62,w.startsWith("prop-")){let N=w.replace("prop-",""),D=j.props[N];if(D){let U=L.tw*(N==="pillar"?1:N==="pillar-broken"?.9:.72);m.drawImage(D,L.sx-U/2,L.sy-U*.88+L.th*.14,U,U)}}else{let N={"spawn-h1":"knight","spawn-h2":"archer","spawn-h3":"priestess","spawn-h4":"thief","spawn-h5":"mage","spawn-harpy-wind":"harpy-wind","spawn-harpy-claw":"harpy-claw","spawn-harpy-storm":"harpy-storm","spawn-harpy-queen":"harpy-queen","spawn-stone-golem":"stone-golem","spawn-cloud-mage":"cloud-mage","spawn-shield-warden":"shield-warden"},D=j.sprites[N[w]];if(D){let U=L.tw*1;m.drawImage(D,L.sx-U/2,L.sy-U*.88+L.th*.12,U,U)}}m.restore()}}if(C.showHandles){let x=On(),S=[[x.origin,x.x,"#f87171"],[x.origin,x.y,"#60a5fa"],[x.origin,x.z,"#4ade80"]];m.save();for(let[N,D,U]of S)m.strokeStyle=U,m.lineWidth=2.6,m.beginPath(),m.moveTo(N.x,N.y),m.lineTo(D.x,D.y),m.stroke();let P=[["origin","#facc15","O"],["x","#ef4444","X"],["y","#3b82f6","Y"],["z","#22c55e","Z"]],E=Tn(),L=E?15.5:11.5;for(let[N,D,U]of P){let z=x[N],se=bt===N||Ae===N;(E||se)&&(m.save(),m.strokeStyle=se?D:"rgba(255, 255, 255, 0.32)",m.lineWidth=se?2.5:1.5,m.setLineDash(se?[]:[4,3]),m.beginPath(),m.arc(z.x,z.y,28,0,Math.PI*2),m.stroke(),m.restore()),m.fillStyle=D,m.strokeStyle="#0f172a",m.lineWidth=2.5,m.beginPath(),m.arc(z.x,z.y,se?L+2:L,0,Math.PI*2),m.fill(),m.stroke(),m.font=E?"800 13px Inter, sans-serif":"800 11px Inter, sans-serif",m.textAlign="center",m.fillStyle="#0f172a",m.fillText(U,z.x,z.y+(E?4.5:4))}m.restore()}u&&!b&&(k=requestAnimationFrame(Qt))}function _e(e){w=e,d(".tool-btn").forEach(i=>{i.classList.toggle("active",i.dataset.tool===e)});let n={"spawn-h1":1,"spawn-h2":2,"spawn-h3":1,"spawn-h4":2,"spawn-h5":1,"spawn-harpy-wind":2,"spawn-harpy-claw":2,"spawn-harpy-storm":2,"spawn-harpy-queen":2,"spawn-stone-golem":1,"spawn-cloud-mage":2,"spawn-shield-warden":1};if(n[e]!==void 0){Be=n[e];let i=o.querySelector("#spawnJump");i&&(i.value=String(Be))}}function Mt(e){pe=e,d("[data-brush-size]").forEach(i=>{i.classList.toggle("active",Number(i.dataset.brushSize)===e)});let n=`${e}\xD7${e}${e>=3&&Qe==="diamond"?" \u25C6":""}`;r("brushBadge").textContent=n,r("terrainBrushBadge").textContent=n}function vt(e){K=e,d(".tab-btn").forEach(i=>i.classList.toggle("active",i.dataset.tab===e)),d(".tab-panel").forEach(i=>i.classList.toggle("hidden",i.id!==`panel-${e}`)),C.showHandles=e==="calibrate",r("togHandles").checked=C.showHandles,r("canvasModeBadge").textContent=po[e];let n=uo[e];n&&_e(n),e==="calibrate"&&(ht(),He()),e==="tiles"&&G()}let en=o.querySelector("#editorSidebar"),Bt=o.querySelector("#drawerBackdrop"),It=o.querySelector("#drawerToggleBtn"),Rn=o.querySelector("#drawerCloseBtn"),Ht=o.querySelector("#viewToggleBtn"),tn=o.querySelector("#editorViewBar"),nt=e=>{en?.classList.toggle("open",e),Bt?.classList.toggle("open",e),It?.classList.toggle("active",e),It?.setAttribute("aria-expanded",e?"true":"false"),Bt?.setAttribute("aria-hidden",e?"false":"true")},nn=e=>{tn?.classList.toggle("open",e),Ht?.classList.toggle("active",e),Ht?.setAttribute("aria-expanded",e?"true":"false")};It&&(It.onclick=()=>{let e=!en?.classList.contains("open");e&&nn(!1),nt(e),we(6)}),Rn&&(Rn.onclick=()=>nt(!1)),Bt&&(Bt.onclick=()=>nt(!1)),Ht&&(Ht.onclick=()=>{let e=!tn?.classList.contains("open");e&&nt(!1),nn(e),we(6)}),d(".tab-btn").forEach(e=>{e.onclick=()=>vt(e.dataset.tab)}),d(".tool-btn").forEach(e=>{e.onclick=()=>{_e(e.dataset.tool),we(6),Tn()&&en?.contains(e)&&nt(!1)}}),d("[data-brush-size]").forEach(e=>{e.onclick=()=>{Mt(Number(e.dataset.brushSize)),we(4)}}),d("[data-brush-shape]").forEach(e=>{e.onclick=()=>{Qe=e.dataset.brushShape,d("[data-brush-shape]").forEach(n=>n.classList.toggle("active",n===e)),Mt(pe)}}),r("stagePicker").onchange=async e=>{let n=e.target.value;if(O(),n==="draft")s=W(Nt()??$e[0]);else if(n.startsWith("project:")){let i=n.slice(8),l=T.find(p=>p.id===i);l&&(s=W(l))}else if(n.startsWith("builtin:"))s=W($e[Number(n.slice(8))]);else if(n.startsWith("custom:")){let i=n.slice(7),l=Ke().find(p=>p.id===i);l&&(s=W(l))}H=n,Ce(n),M=null,ke(s),V=s.layers[s.layers.length-1]?.id??s.layers[0].id,await fe(),Z(),B(),y=!1,A(`Carregado: ${s.name}`)},r("newStageBtn").onclick=async()=>{O(),s=Ft(10),ke(s),H="draft",Ce("draft"),M=null,V=s.layers[0].id,await fe(),Z(),B(),A("Nova fase em branco criada!")},r("saveStageBtn").onclick=()=>{Kt()},r("delStageBtn").onclick=async()=>{if(!H.startsWith("project:")&&!H.startsWith("custom:"))return;let e=H.slice(H.indexOf(":")+1);if(!Et){Et=!0,A(`Clique novamente na lixeira para excluir "${s.name}".`),window.setTimeout(()=>{Et=!1},3e3);return}Et=!1,await pa(e),T=T.filter(i=>i.id!==e);let n=Ke().filter(i=>i.id!==e);localStorage.setItem(Dt,JSON.stringify(n)),a?.onStageDeleted?.(e),T.length>0?(s=W(T[0]),H=`project:${T[0].id}`):(s=W($e[0]),H="builtin:0"),ke(s),Ce(H),V=s.layers[s.layers.length-1]?.id??s.layers[0].id,await fe(),Z(),y=!1,A("Fase salva removida.")};let an=()=>{let e=ce.pop();e&&(Me.push(JSON.stringify(s)),s=JSON.parse(e),ke(s),Z(),B())},on=()=>{let e=Me.pop();e&&(ce.push(JSON.stringify(s)),s=JSON.parse(e),ke(s),Z(),B())};r("undoBtn").onclick=an,r("redoBtn").onclick=on;let Fn=o.querySelector("#mobileUndoBtn"),Nn=o.querySelector("#mobileRedoBtn");Fn&&(Fn.onclick=()=>{an(),we(6)}),Nn&&(Nn.onclick=()=>{on(),we(6)});let at=o.querySelector("#fullscreenBtn"),rn=()=>{if(!at)return;let e=!!document.fullscreenElement;at.classList.toggle("active",e),at.setAttribute("aria-pressed",e?"true":"false"),at.title=e?"Sair da tela cheia":"Tela cheia"};at&&(at.onclick=async()=>{document.fullscreenElement?await La():await Ea(),rn(),ze(),be()});let Un=()=>{rn(),u&&!b&&(ze(),be())};document.addEventListener("fullscreenchange",Un),rn();let Oe=(e,n,i=!1)=>{let l=o.querySelector(`#${e}`);l&&(l.onclick=()=>{i&&nt(!1),o.querySelector(`#${n}`)?.click()})};Oe("mNewStageBtn","newStageBtn",!0),Oe("mDelStageBtn","delStageBtn"),Oe("mImportJsonBtn","importJsonBtn",!0),Oe("mExportJsonBtn","exportJsonBtn"),Oe("mCopyTsBtn","copyTsBtn"),Oe("mSaveAndTestBtn","saveAndTestBtn",!0),Oe("mSaveAndTestFuryBtn","saveAndTestFuryBtn",!0),Oe("mSendToFlowBtn","sendToFlowBtn",!0),r("exportJsonBtn").onclick=()=>{Y(s),la(Ln(s)),A(`JSON exportado: ${s.id}.json`)},r("copyTsBtn").onclick=async()=>{Y(s);try{await navigator.clipboard.writeText(sa(Ln(s))),A("TypeScript copiado!")}catch{A("N\xE3o foi poss\xEDvel copiar \u2014 use Exportar.",!0)}},r("importJsonBtn").onclick=()=>{let e=r("importJsonInput");e.value="",e.click()},r("importJsonInput").onchange=async e=>{let n=e.target,i=n.files?.[0];if(n.value="",!i)return;let l=Xe(await i.text());if(!l.stage){A(l.error??"JSON inv\xE1lido.",!0);return}O(),s=l.stage,ke(s),V=s.layers[0].id,H="draft",Ce("draft"),await fe(),Z(),B(),A(`Fase importada: ${s.name}`)};let Vn=e=>{Y(s);let n=Ln(s),i=gn(n);if(wt(n),!i.ok){A(i.error??"Erro ao salvar rascunho.",!0);return}if(a?.onTestStage){a.onTestStage(n,e);return}window.location.href=e?"./index.html?stage=draft&fury=100":"./index.html?stage=draft"};r("saveAndTestBtn").onclick=()=>Vn(!1),r("saveAndTestFuryBtn").onclick=()=>Vn(!0);let _n=o.querySelector("#editorBackBtn");_n&&(_n.onclick=()=>{a?.onBack?.()});let qn=o.querySelector("#sendToFlowBtn");qn&&(qn.onclick=async()=>{if(y){if(!await Kt())return}else Y(s);a?.onOpenCampaignFlow?.(W(s))}),r("clearDeployTilesBtn").onclick=()=>{O(),s.deployTiles=[],B(),A("Tiles azuis de respawn limpos.")},r("bgUploadBtn").onclick=()=>r("bgFileInput").click(),r("bgFileInput").onchange=async e=>{let n=e.target.files?.[0];if(!n)return;let{dataUrl:i}=await Ca(n,1600,!1);O(),s.skyBackgroundUrl=i,await fe(),Z(),B(),A("Fundo em tela inteira carregado!")},r("bgPresetBtn").onclick=async()=>{O();let e=["./assets/bg/sky-clouds-juno.jpg","./assets/bg/sky-breezy-juno.jpg","./assets/bg/sky-sunset-juno.jpg"],n=e.indexOf(s.skyBackgroundUrl??""),i=e[(n+1)%e.length];s.skyBackgroundUrl=i,await fe(),Z(),B(),A(["C\xE9u: Manh\xE3 Solar","C\xE9u: Ventos Nublados","C\xE9u: P\xF4r do Sol"][(n+1)%e.length])},r("bgUrlInp").onchange=async e=>{let n=e.target.value.trim();if(n==="(upload local)")return;O(),s.skyBackgroundUrl=n,await fe();let i=r("bgThumb");n?(i.src=n,i.style.visibility="visible"):(i.removeAttribute("src"),i.style.visibility="hidden"),B()},r("floorUploadBtn").onclick=()=>r("floorFileInput").click(),r("floorFileInput").onchange=async e=>{let n=e.target.files?.[0];if(!n)return;let{dataUrl:i,aspect:l}=await Ca(n,1500,!0);O(),s.paintedBackdrop.imageUrl=i,s.paintedBackdrop.imageAspect=l,s.paintedBackdrop.fitMode="contain",await fe(),Z(),B(),A("PNG / Imagem do ch\xE3o carregada!")},r("floorPresetBtn").onclick=async()=>{O();let e=[{url:"./assets/bg/stage1-penhasco-clean.jpg",label:"Fase 1: Penhasco das Harpias"},{url:"./assets/bg/stage2-ponte-clean.jpg",label:"Fase 2: Ponte dos Ventos"},{url:"./assets/bg/stage3-altar-clean.jpg",label:"Fase 3: Altar do C\xE9u Partido"}],n=e.findIndex(l=>l.url===s.paintedBackdrop.imageUrl),i=e[(n+1)%e.length];s.paintedBackdrop.imageUrl=i.url,s.paintedBackdrop.imageAspect=16/9,s.paintedBackdrop.fitMode="cover",await fe(),Z(),B(),A(i.label)},r("floorClearBtn").onclick=()=>{O(),s.paintedBackdrop.imageUrl="",Z(),B(),A("Imagem do ch\xE3o removida (modo grade pura).")},r("floorUrlInp").onchange=async e=>{let n=e.target.value.trim();if(n==="(upload local)")return;O(),s.paintedBackdrop.imageUrl=n,await fe();let i=n?j.stageBgs[n]:null;i&&i.naturalWidth>0&&i.naturalHeight>0&&(s.paintedBackdrop.imageAspect=i.naturalWidth/i.naturalHeight);let l=r("floorThumb");n?(l.src=n,l.style.visibility="visible"):(l.removeAttribute("src"),l.style.visibility="hidden"),be(),B()},r("floorFit").onchange=e=>{s.paintedBackdrop.fitMode=e.target.value,be(),B()};let Pt=(e,n,i,l,p)=>{let h=r(e),f=r(n),g=Number(h.min),$=Number(h.max);h.oninput=()=>{let x=Number(h.value);s.paintedBackdrop[i]=x,he(f,x*l,p),be(),B()},f.oninput=()=>{let x=Number(f.value);if(!Number.isFinite(x))return;let S=Math.max(g,Math.min($,x/l));s.paintedBackdrop[i]=S,h.value=String(S),be(),B()}};Pt("floorScale","floorScaleNum","floorScale",100,1),Pt("floorOffX","floorOffXNum","floorOffsetX",1,3),Pt("floorOffY","floorOffYNum","floorOffsetY",1,3),Pt("floorOpacity","floorOpacityNum","floorOpacity",100,0),r("metaName").oninput=e=>{s.name=e.target.value,B()},r("metaSub").oninput=e=>{s.subtitle=e.target.value,B()},r("metaId").oninput=e=>{s.id=e.target.value.trim()||"custom-stage",B()},r("metaTheme").onchange=e=>{s.theme=e.target.value,B()},r("metaTurnLimit").onchange=e=>{s.turnLimit=Math.max(5,Number(e.target.value)||15),B()},r("metaMaxDeploy").onchange=e=>{s.maxDeploy=Math.max(1,Math.min(6,Number(e.target.value)||3)),B()},r("axisSpanSel").onchange=e=>{C.axisSpan=Number(e.target.value)||4},r("calStepSel").onchange=e=>{In=Number(e.target.value)||.001},r("snapIsoBtn").onclick=()=>{O();let e=s.paintedBackdrop,n=Math.max(.015,Math.abs(e.vxU));e.vxU=n,e.vxV=n*.5,e.vyU=-n,e.vyV=n*.5,ht(),B(),A("Eixos alinhados em propor\xE7\xE3o isom\xE9trica 2:1 exata!")},r("copyCalBtn").onclick=async()=>{let e=s.paintedBackdrop,n=JSON.stringify({originU:e.originU,originV:e.originV,vxU:e.vxU,vxV:e.vxV,vyU:e.vyU,vyV:e.vyV,dzV:e.dzV,imageAspect:e.imageAspect,floorScale:e.floorScale,floorOffsetX:e.floorOffsetX,floorOffsetY:e.floorOffsetY},null,2);An=n;try{await navigator.clipboard.writeText(n)}catch{}A("Calibra\xE7\xE3o copiada!")},r("pasteCalBtn").onclick=async()=>{let e=An;try{e=await navigator.clipboard.readText()||e}catch{}if(!e){A("Nenhuma calibra\xE7\xE3o copiada.",!0);return}try{let n=JSON.parse(e);O();for(let i of Mn)typeof n[i.key]=="number"&&(s.paintedBackdrop[i.key]=n[i.key]);Z(),B(),A("Calibra\xE7\xE3o colada!")}catch{A("Formato inv\xE1lido.",!0)}},r("resetCalBtn").onclick=()=>{O(),Object.assign(s.paintedBackdrop,{originU:.5,originV:.25,vxU:.04,vxV:.028,vyU:-.04,vyV:.028,dzV:-.075}),Z(),B()},r("resetAllElevOffBtn").onclick=()=>{O();for(let e of Q())e.offsetZ=0;He(),G(),B()};let ot=e=>{if(!M||!Number.isFinite(e))return;let n=ye(M.layerId),i=n?.tiles[`${M.x},${M.y}`];if(!(!n||!i)){if(n.locked){J(n.name);return}Math.abs(e)<4e-4?delete i.offsetZ:i.offsetZ=e,Y(s),ee(),B()}};r("calSelTileOff").oninput=e=>ot(Number(e.target.value)),r("calSelTileOffNum").oninput=e=>ot(Number(e.target.value)),r("inspOffRange").oninput=e=>ot(Number(e.target.value)),r("inspOffNum").oninput=e=>ot(Number(e.target.value)),r("calSelTileReset").onclick=()=>ot(0),r("inspResetOff").onclick=()=>ot(0),r("clearAllTileOffBtn").onclick=()=>{O();for(let e of Q())for(let n of Object.values(e.tiles))delete n.offsetZ;Y(s),ee(),B(),A("Offsets individuais zerados.")},r("inspActivateLayerBtn").onclick=()=>{M&&(V=M.layerId,G(),ee())},r("inspElevUp").onclick=()=>{if(!M)return;let e=ye(M.layerId),n=e?.tiles[`${M.x},${M.y}`];if(!(!e||!n)){if(e.locked){J(e.name);return}O(),n.elev=Math.min(Vt,te(e,n)+1),Y(s),G(),ee(),ge(),B()}},r("inspElevDown").onclick=()=>{if(!M)return;let e=ye(M.layerId),n=e?.tiles[`${M.x},${M.y}`];if(!(!e||!n)){if(e.locked){J(e.name);return}O(),n.elev=Math.max(0,te(e,n)-1),Y(s),G(),ee(),ge(),B()}},r("inspAbyss").onclick=()=>{if(!M)return;let e=ye(M.layerId);if(e){if(e.locked){J(e.name);return}O(),delete e.tiles[`${M.x},${M.y}`],Rt(s,M.x,M.y,e.id),M=null,Y(s),G(),ee(),ge(),B()}},r("inspBlocked").onchange=e=>{if(!M)return;let n=ye(M.layerId),i=n?.tiles[`${M.x},${M.y}`];if(!n||!i)return;if(n.locked){J(n.name);return}let l=e.target.checked;O(),i.blocked=l,Y(s),ge(),B()},r("applyGridSizeBtn").onclick=()=>Dn(Number(r("gridSizeInput").value)||10),d("[data-grid-preset]").forEach(e=>{e.onclick=()=>Dn(Number(e.dataset.gridPreset))}),r("makeIslandBtn").onclick=()=>{let e=X();if(e.locked){J(e.name);return}O(),e.tiles={};let n=s.gridSize;for(let i=0;i<n;i++)for(let l=0;l<n;l++)l===0||i===0||l===n-1||i===n-1||(e.tiles[`${l},${i}`]={x:l,y:i});Y(s),Z(),B(),A(`Ilha base gerada em "${e.name}"!`)},r("clearAllTilesBtn").onclick=()=>{O();for(let e of Q())if(!e.locked){e.tiles={};for(let n of Object.keys(s.props))ct(n)?.layerId===e.id&&delete s.props[n]}M=null,Y(s),Z(),B(),A("Tiles das layers destravadas limpos.")},r("addFloorBtn").onclick=()=>{let e=Q();if(e.length>Vt){A(`Limite m\xE1ximo de ${Vt+1} andares.`,!0);return}O();let n=e.length,i=ra(n,e,`Andar ${n}`);e.push(i),ut(s),V=i.id,G(),He(),ge(),B(),A(`Nova layer "${i.name}" criada no Andar Z${i.elev}!`)},r("showAllFloorsBtn").onclick=()=>{for(let e of Q())e.visible=!0;C.soloFloor=!1,r("togSoloFloor").checked=!1,G()},r("unlockAllFloorsBtn").onclick=()=>{for(let e of Q())e.locked=!1;G()},r("togSoloFloor").onchange=e=>{C.soloFloor=e.target.checked,G()},r("togDimInactive").onchange=e=>{C.dimInactive=e.target.checked},r("togGhostGrid").onchange=e=>{C.ghostGrid=e.target.checked},r("activeLayerElevNum").onchange=e=>{let n=Q(),i=X(),l=Math.max(0,Math.min(n.length-1,Math.floor(Number(e.target.value)||0))),p=n.indexOf(i);if(p===l||p<0)return;O();let[h]=n.splice(p,1);n.splice(l,0,h),ut(s),V=h.id,G(),He(),je(),ge(),B(),A(`"${h.name}" movida para o Andar Z${h.elev}!`)},r("activeLayerZNum").oninput=e=>{let n=Number(e.target.value);Number.isFinite(n)&&(X().offsetZ=n,Y(s),He(),B())},r("fillActiveFloorBtn").onclick=()=>{let e=X();if(e.locked){J(e.name);return}O();for(let n=0;n<s.gridSize;n++)for(let i=0;i<s.gridSize;i++)e.tiles[`${i},${n}`]={x:i,y:n};Y(s),Z(),B(),A(`Malha preenchida em "${e.name}".`)},r("clearActiveFloorBtn").onclick=()=>{let e=X();if(e.locked){J(e.name);return}O();let n=Object.keys(e.tiles).length;e.tiles={};for(let i of Object.keys(s.props))ct(i)?.layerId===e.id&&delete s.props[i];M?.layerId===e.id&&(M=null),Y(s),Z(),B(),A(`${n} tile(s) removidos de "${e.name}".`)},r("stairDir").onchange=e=>{Hn=e.target.value},r("spawnFacing").onchange=e=>{Ue=e.target.value},r("spawnLvl").onchange=e=>{Pn=Math.max(1,Number(e.target.value)||1)},r("spawnJump").onchange=e=>{Be=Math.max(1,Math.min(6,Number(e.target.value)||1))},r("spawnBoss").onchange=e=>{Wt=e.target.checked},r("entPlacementMode").onchange=e=>{$t=e.target.value,G()};let De="all",sn="",Wn=e=>e.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");function Ct(){let e=Wn(sn.trim()),n=0;d("#entToolGrid .tool-btn").forEach(i=>{if(i.dataset.spawnKeep==="1"){i.classList.remove("hidden");return}let l=De==="all"||De==="hero"&&i.dataset.spawnTeam==="hero"||De==="enemy"&&i.dataset.spawnTeam==="enemy"||De==="ground"&&i.dataset.spawnMove==="ground"||De==="flying"&&i.dataset.spawnMove==="flying"||De==="boss"&&(i.dataset.spawnBoss==="boss"||i.dataset.spawnBoss==="elite"),p=Wn(`${i.textContent??""} ${i.dataset.spawnKeywords??""}`),h=l&&(!e||p.includes(e));i.classList.toggle("hidden",!h),h&&n++}),r("entFilterEmpty").classList.toggle("hidden",n>0)}let ln=r("entSearchInp");ln.oninput=()=>{sn=ln.value,Ct()},r("entSearchClear").onclick=()=>{sn="",ln.value="",De="all",d("[data-ent-filter]").forEach(e=>{e.classList.toggle("active",e.dataset.entFilter==="all")}),Ct()},d("[data-ent-filter]").forEach(e=>{e.onclick=()=>{De=e.dataset.entFilter||"all",d("[data-ent-filter]").forEach(n=>{n.classList.toggle("active",n===e)}),Ct()}}),Ct(),r("togWire").onchange=e=>{C.wireframe=e.target.checked},r("togColors").onchange=e=>{C.elevColors=e.target.checked},r("togSkirts").onchange=e=>{C.skirts3D=e.target.checked},r("togBg").onchange=e=>{C.showBg=e.target.checked},r("togEnt").onchange=e=>{C.showEntities=e.target.checked},r("togHandles").onchange=e=>{C.showHandles=e.target.checked},r("gridOpacity").oninput=e=>{C.gridOpacity=Number(e.target.value)},r("resetCamBtn").onclick=()=>{q.zoom=1,q.panX=0,q.panY=0,be()};let dn=!1,cn=!1,At="",pn=0,un=0,mn=!1,rt=!1,qe=!1,zt="",Gn=e=>{let n=I.getBoundingClientRect();return{x:e.clientX-n.left,y:e.clientY-n.top}},Yn=(e,n,i)=>{if(!C.showHandles)return null;let l=On();for(let p of["origin","x","y","z"])if(Math.hypot(e-l[p].x,n-l[p].y)<=i)return p;return null},Zn=(e,n,i)=>{let l=s.paintedBackdrop,p=Fe(l,q,ue,me),h=(n-p.x)/p.w,f=(i-p.y)/p.h,g=C.axisSpan;e==="origin"?(l.originU=h,l.originV=f):e==="x"?(l.vxU=(h-l.originU)/g,l.vxV=(f-l.originV)/g):e==="y"?(l.vyU=(h-l.originU)/g,l.vyV=(f-l.originV)/g):e==="z"&&(l.dzV=Math.min(-.005,f-l.originV)),ht(),B()},We=(e,n)=>{let i=Jt(e,n);if(oe=i.coord,ne=i.ref,ne){let l=ye(ne.layerId),p=l?.tiles[`${ne.x},${ne.y}`],h=l&&p?te(l,p):Ve(ne.x,ne.y);c(`(${ne.x}, ${ne.y}) \u2022 Z${h} \u2022 ${l?.name??""}`)}else if(oe){let l=Ve(oe.x,oe.y);c(`(${oe.x}, ${oe.y}) \u2022 ${l<0?"Vazio":`Z${l}`}`)}else c("\u2014");return i},Ra=()=>w!=="tile-fill"&&w!=="tile-select"&&!w.startsWith("spawn-")&&w!=="elev-up"&&w!=="elev-down",xt=()=>{Ae=null,rt=!1,qe=!1,zt=""},Fa=()=>{if(!qe)return;let e=ce.pop();e&&(s=JSON.parse(e),ke(s),Z(),B()),qe=!1};I.addEventListener("contextmenu",e=>e.preventDefault()),I.addEventListener("pointerdown",e=>{if(e.pointerType==="touch"||e.pointerType==="pen")return;let n=Gn(e);if(pn=n.x,un=n.y,e.button===1||e.button===2||mn||w==="pan"){dn=!0;return}let i=Yn(n.x,n.y,15);if(i){O(),bt=i;return}let l=Jt(n.x,n.y);if(!l.coord){w==="tile-select"&&(M=null,ee());return}w!=="tile-select"&&O(),cn=w!=="tile-fill"&&w!=="tile-select",At=de(l.coord.x,l.coord.y,l.ref?.layerId??X().id),yt(l.coord.x,l.coord.y,n.x,n.y)}),I.addEventListener("pointermove",e=>{if(e.pointerType==="touch"||e.pointerType==="pen")return;let n=Gn(e);if(dn){q.panX+=n.x-pn,q.panY+=n.y-un,pn=n.x,un=n.y;return}if(bt){Zn(bt,n.x,n.y);return}if(We(n.x,n.y),cn&&oe&&!w.startsWith("spawn-")&&w!=="elev-up"&&w!=="elev-down"){let i=de(oe.x,oe.y,ne?.layerId??X().id);i!==At&&(At=i,yt(oe.x,oe.y,n.x,n.y))}});let Jn=e=>{e.pointerType==="touch"||e.pointerType==="pen"||(dn=!1,bt=null,cn=!1,At="")};window.addEventListener("pointerup",Jn);let Na=ka(I,{press(e){tn?.classList.contains("open")&&nn(!1),xt(),We(e.x,e.y);let n=Yn(e.x,e.y,28);if(n){Ae=n,we(10);return}w==="pan"&&(rt=!0)},tap(e){if(Ae||rt){xt();return}let n=We(e.x,e.y);if(!n.coord){w==="tile-select"&&(M=null,ee());return}w!=="tile-select"&&O(),yt(n.coord.x,n.coord.y,e.x,e.y),we(6)},longPress(e){if(Ae||rt)return;let n=We(e.x,e.y),i=tt(e.x,e.y);if(i){M=i,ee();let l=ye(i.layerId),p=l?.tiles[`${i.x},${i.y}`],h=l&&p?te(l,p):Ve(i.x,i.y),f=`(${i.x}, ${i.y}) \u2022 Z${h} \u2022 ${l?.name??""}`;c(f),A(`\u2316 Selecionado: ${f}`),we(18)}else if(n.coord){let l=X();l.tiles[`${n.coord.x},${n.coord.y}`]?(M={layerId:l.id,x:n.coord.x,y:n.coord.y},ee(),A(`\u2316 Selecionado: (${n.coord.x}, ${n.coord.y}) \u2022 ${l.name}`),we(18)):(M=null,ee())}},dragStart(e){if(Ae){O(),qe=!0;return}if(rt||w==="tile-fill"||w==="tile-select")return;let n=We(e.x,e.y);n.coord&&(O(),qe=!0,zt=de(n.coord.x,n.coord.y,n.ref?.layerId??X().id),yt(n.coord.x,n.coord.y,e.x,e.y))},dragMove(e,n,i){if(Ae){Zn(Ae,e.x,e.y);return}if(rt){q.panX+=n,q.panY+=i;return}if(w==="tile-fill"||w==="tile-select"){We(e.x,e.y);return}let l=We(e.x,e.y);if(!Ra()||!l.coord)return;let p=de(l.coord.x,l.coord.y,l.ref?.layerId??X().id);p!==zt&&(qe||(O(),qe=!0),zt=p,yt(l.coord.x,l.coord.y,e.x,e.y))},dragEnd(){xt()},dragCancel(){Fa(),xt()},pinch(e){q.panX+=e.dx,q.panY+=e.dy;let n=Math.max(.45,Math.min(2.8,q.zoom*e.dScale));Sa(q,n,e.cx,e.cy,ue,me),be()},pinchEnd(){xt()}},{pointerTypes:["touch","pen"],local:!0,longPress:!0});I.addEventListener("wheel",e=>{e.preventDefault(),q.zoom=Math.max(.45,Math.min(2.8,q.zoom-e.deltaY*.001)),be()},{passive:!1});let Xn=e=>{if(!u||b)return;let n=e.key.toLowerCase();if((e.ctrlKey||e.metaKey)&&n==="s"){e.preventDefault(),Kt();return}let i=e.target?.tagName;if(!(i==="INPUT"||i==="SELECT"||i==="TEXTAREA")){if(e.code==="Space"){mn=!0;return}if((e.ctrlKey||e.metaKey)&&n==="z")e.preventDefault(),an();else if((e.ctrlKey||e.metaKey)&&n==="y")e.preventDefault(),on();else if(n==="b")K!=="tiles"&&vt("tiles"),_e("tile-add");else if(n==="e")K!=="tiles"&&vt("tiles"),_e("tile-erase");else if(n==="g")K!=="tiles"&&vt("tiles"),_e("tile-fill");else if(n==="s")_e("tile-select");else if(n==="v")_e("pan");else if(e.key==="["){let l=[1,2,3,5];Mt(l[Math.max(0,l.indexOf(pe)-1)])}else if(e.key==="]"){let l=[1,2,3,5];Mt(l[Math.min(l.length-1,l.indexOf(pe)+1)])}}},Kn=e=>{e.code==="Space"&&(mn=!1)},jt=()=>{u&&!b&&(ze(),be())};window.addEventListener("keydown",Xn),window.addEventListener("keyup",Kn),window.addEventListener("resize",jt),window.addEventListener("juno:viewport",jt);async function Qn(e){let n=await yn();T=n.stages,v=n.diskAvailable,Se();let i=T.find(h=>h.id===e),l=Ke().find(h=>h.id===e),p=$e.findIndex(h=>h.id===e);if(i)s=W(i),H=`project:${i.id}`;else if(p>=0)s=W($e[p]),H=`builtin:${p}`;else if(l)s=W(l),H=`custom:${l.id}`;else return;Ce(H),M=null,ke(s),V=s.layers[s.layers.length-1]?.id??s.layers[0].id,await fe(),Z(),y=!1,ze()}async function Ua(){s=Ft(10),ke(s),H="draft",Ce("draft"),M=null,V=s.layers[0].id,await fe(),Z(),B(),ze(),A("Nova fase em branco criada!")}return a?.startBlank?(s=Ft(10),ke(s),H="draft",V=s.layers[0].id):a?.initialStageId&&await Qn(a.initialStageId),za(),await fe(),ze(),Z(),vt("images"),y=!!a?.startBlank,k=requestAnimationFrame(Qt),{loadStageById:Qn,createBlankStageNow:Ua,setVisible(e){u=e,e&&!b?(ze(),cancelAnimationFrame(k),k=requestAnimationFrame(Qt)):cancelAnimationFrame(k)},resizeCanvas(){ze(),be()},dispose(){b=!0,cancelAnimationFrame(k),Na(),document.removeEventListener("fullscreenchange",Un),window.removeEventListener("pointerup",Jn),window.removeEventListener("keydown",Xn),window.removeEventListener("keyup",Kn),window.removeEventListener("resize",jt),window.removeEventListener("juno:viewport",jt)}}}typeof document<"u"&&!document.getElementById("gameCanvas")&&window.addEventListener("DOMContentLoaded",()=>{$n(),document.body.id=document.body.id||"junoStandaloneEditorRoot",mo({root:document.body,hostId:document.body.id})});})();
