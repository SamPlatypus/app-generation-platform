import{a as e,c as t,i as n,l as r,n as i,o as a,r as o,s,t as c}from"./index-CGUh_9Kc.js";function l(e){if(Array.isArray(e))return e.flatMap(e=>l(e));if(typeof e!=`string`)return[];let t=[],n=0,r,i,a,o,s,c=()=>{for(;n<e.length&&/\s/.test(e.charAt(n));)n+=1;return n<e.length},u=()=>(i=e.charAt(n),i!==`=`&&i!==`;`&&i!==`,`);for(;n<e.length;){for(r=n,s=!1;c();)if(i=e.charAt(n),i===`,`){for(a=n,n+=1,c(),o=n;n<e.length&&u();)n+=1;n<e.length&&e.charAt(n)===`=`?(s=!0,n=o,t.push(e.slice(r,a)),r=n):n=a+1}else n+=1;(!s||n>=e.length)&&t.push(e.slice(r))}return t}function u(e){return e instanceof Headers?e:Array.isArray(e)||typeof e==`object`?new Headers(e):null}function d(...e){return e.reduce((e,t)=>{let n=u(t);if(!n)return e;for(let[t,r]of n.entries())t===`set-cookie`?l(r).forEach(t=>e.append(`set-cookie`,t)):e.set(t,r);return e},new Headers)}var f=c(`archive`,[[`rect`,{width:`20`,height:`5`,x:`2`,y:`3`,rx:`1`,key:`1wp1u1`}],[`path`,{d:`M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8`,key:`1s80jp`}],[`path`,{d:`M10 12h4`,key:`a56b0p`}]]),p=c(`arrow-right`,[[`path`,{d:`M5 12h14`,key:`1ays0h`}],[`path`,{d:`m12 5 7 7-7 7`,key:`xquz4c`}]]),m=c(`check`,[[`path`,{d:`M20 6 9 17l-5-5`,key:`1gmf2c`}]]),h=c(`chevron-down`,[[`path`,{d:`m6 9 6 6 6-6`,key:`qrunsl`}]]),g=c(`chevron-up`,[[`path`,{d:`m18 15-6-6-6 6`,key:`153udz`}]]),ee=c(`copy`,[[`rect`,{width:`14`,height:`14`,x:`8`,y:`8`,rx:`2`,ry:`2`,key:`17jyea`}],[`path`,{d:`M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2`,key:`zix9uf`}]]),_=c(`download`,[[`path`,{d:`M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`,key:`ih7n3h`}],[`polyline`,{points:`7 10 12 15 17 10`,key:`2ggqvy`}],[`line`,{x1:`12`,x2:`12`,y1:`15`,y2:`3`,key:`1vk2je`}]]),v=c(`monitor`,[[`rect`,{width:`20`,height:`14`,x:`2`,y:`3`,rx:`2`,key:`48i651`}],[`line`,{x1:`8`,x2:`16`,y1:`21`,y2:`21`,key:`1svkeh`}],[`line`,{x1:`12`,x2:`12`,y1:`17`,y2:`21`,key:`vw1qmm`}]]),y=c(`plus`,[[`path`,{d:`M5 12h14`,key:`1ays0h`}],[`path`,{d:`M12 5v14`,key:`s699le`}]]),b=c(`smartphone`,[[`rect`,{width:`14`,height:`20`,x:`5`,y:`2`,rx:`2`,ry:`2`,key:`1yt0o3`}],[`path`,{d:`M12 18h.01`,key:`mhygvu`}]]),x=c(`trash-2`,[[`path`,{d:`M3 6h18`,key:`d0wm0j`}],[`path`,{d:`M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6`,key:`4alrt4`}],[`path`,{d:`M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2`,key:`v07s0e`}],[`line`,{x1:`10`,x2:`10`,y1:`11`,y2:`17`,key:`1uufr5`}],[`line`,{x1:`14`,x2:`14`,y1:`11`,y2:`17`,key:`xtxkd`}]]),S=c(`x`,[[`path`,{d:`M18 6 6 18`,key:`1bl5f8`}],[`path`,{d:`m6 6 12 12`,key:`d8bk6v`}]]),C=r(t(),1),te=[`press`,`night`,`tide`,`bloom`,`field`,`slate`],w=[{id:`press`,name:`Press`,paper:`#f6f1e7`,ink:`#1c1612`,accent:`#c2412d`,onAccent:`#fff7f4`,mute:`#7d6a5c`,line:`#e4d8c8`,lift:`#fffaf3`},{id:`night`,name:`Night desk`,paper:`#12141a`,ink:`#ece7df`,accent:`#e7a23a`,onAccent:`#1a1408`,mute:`#9aa0ad`,line:`#2c313c`,lift:`#1c2029`},{id:`tide`,name:`Tide`,paper:`#eef3f1`,ink:`#10211e`,accent:`#0f766e`,onAccent:`#f3fffc`,mute:`#5c726c`,line:`#d4e3dd`,lift:`#f7fbf9`},{id:`bloom`,name:`Bloom`,paper:`#fbf6f7`,ink:`#2a1520`,accent:`#be3a6a`,onAccent:`#fff7f8`,mute:`#8a6874`,line:`#f0dde3`,lift:`#fffafb`},{id:`field`,name:`Field`,paper:`#f3f5ea`,ink:`#1a2314`,accent:`#3f6b12`,onAccent:`#f7ffef`,mute:`#66725a`,line:`#e0e4d0`,lift:`#fafbf4`},{id:`slate`,name:`Slate`,paper:`#f4f6f8`,ink:`#101820`,accent:`#1d4ed8`,onAccent:`#f8fafc`,mute:`#64748b`,line:`#e2e8ee`,lift:`#ffffff`}],T={sharp:`4px`,soft:`14px`,pill:`22px`},E={hero:`Hero`,stats:`Stats`,checklist:`Checklist`,board:`Board`,catalog:`Catalog`,notes:`Notes`,schedule:`Schedule`,table:`Table`},ne=[`hero`,`stats`,`checklist`,`board`,`catalog`,`notes`,`schedule`,`table`],D=0;function O(e){return D+=1,`${e}-${D.toString(36)}-${Math.random().toString(36).slice(2,7)}`}function re(e){return w.find(t=>t.id===e)??w[0]}function k(e){return!!e&&typeof e==`object`&&!Array.isArray(e)}function A(e,t,n){if(typeof e!=`string`)return t;let r=e.replace(/\s+/g,` `).trim();return r?r.slice(0,n):t}function j(e){return Array.isArray(e)?e:[]}function M(e,t){return typeof e==`string`&&/^[a-zA-Z0-9_-]{1,48}$/.test(e)?e:O(t)}function N(e,t,n){return typeof e==`string`&&t.includes(e)?e:n}function P(e){switch(e){case`hero`:return{id:O(`b`),type:e,eyebrow:`New`,title:`A clear promise.`,body:`Say what this screen is for, in one or two sentences.`,cta:`Continue`};case`stats`:return{id:O(`b`),type:e,items:[{label:`Open`,value:`12`,hint:`this week`},{label:`Done`,value:`7`,hint:`kept`},{label:`Waiting`,value:`3`,hint:`still`}]};case`checklist`:return{id:O(`b`),type:e,title:`To do`,items:[{id:O(`i`),title:`First thing`,meta:`Start here`,done:!1},{id:O(`i`),title:`Second thing`,meta:`Then this`,done:!1},{id:O(`i`),title:`Third thing`,meta:`If there is time`,done:!0}]};case`board`:return{id:O(`b`),type:e,title:`Board`,columns:[{id:O(`c`),title:`Ready`,cards:[{id:O(`k`),title:`First card`,meta:`Just in`}]},{id:O(`c`),title:`Doing`,cards:[{id:O(`k`),title:`In motion`,meta:`Now`}]},{id:O(`c`),title:`Done`,cards:[]}]};case`catalog`:return{id:O(`b`),type:e,title:`Catalog`,items:[{id:O(`i`),title:`First piece`,meta:`A short note`,tag:`New`},{id:O(`i`),title:`Second piece`,meta:`Where it came from`,tag:`Kept`},{id:O(`i`),title:`Third piece`,meta:`Why it matters`,tag:`New`},{id:O(`i`),title:`Fourth piece`,meta:`A detail to remember`,tag:`Rare`}]};case`notes`:return{id:O(`b`),type:e,title:`Notes`,items:[{id:O(`i`),title:`First note`,body:`Write the thing you do not want to lose.`},{id:O(`i`),title:`Second note`,body:`A line worth keeping nearby.`}]};case`schedule`:return{id:O(`b`),type:e,title:`Plan`,items:[{id:O(`i`),when:`08:00`,title:`Open`,detail:`Set the day`},{id:O(`i`),when:`12:30`,title:`Middle`,detail:`A short pause`},{id:O(`i`),when:`16:00`,title:`Close`,detail:`Leave it tidy`}]};case`table`:return{id:O(`b`),type:e,title:`Register`,columns:[`Name`,`Detail`,`Status`],rows:[[`First row`,`A detail`,`Open`],[`Second row`,`Another`,`Held`],[`Third row`,`Last one`,`Done`]]}}}function ie(e,t){return{id:t,type:`hero`,eyebrow:A(e.eyebrow,`Overview`,32),title:A(e.title,`Untitled`,80),body:A(e.body,`Describe what this screen is for.`,320),cta:A(e.cta,`Continue`,28)}}function ae(e,t){let n=j(e.items).slice(0,4).map(e=>{let t=k(e)?e:{};return{label:A(t.label,`Label`,22),value:A(t.value,`—`,12),hint:A(t.hint,``,28)}}).filter(e=>e.label);for(;n.length<2;)n.push({label:`Open`,value:`0`,hint:``});return{id:t,type:`stats`,items:n}}function oe(e,t){let n=j(e.items).slice(0,8).map(e=>{let t=k(e)?e:{};return{id:M(t.id,`i`),title:A(t.title,`Item`,60),meta:A(t.meta,``,48),done:t.done===!0}});return n.length||n.push({id:O(`i`),title:`First item`,meta:``,done:!1}),{id:t,type:`checklist`,title:A(e.title,`List`,40),items:n}}function se(e,t){let n=j(e.columns).slice(0,4).map(e=>{let t=k(e)?e:{},n=j(t.cards).slice(0,6).map(e=>{let t=k(e)?e:{};return{id:M(t.id,`k`),title:A(t.title,`Card`,48),meta:A(t.meta,``,40)}});return{id:M(t.id,`c`),title:A(t.title,`Column`,22),cards:n}});if(n.length<2){let e=P(`board`);e.type===`board`&&(n=e.columns)}return{id:t,type:`board`,title:A(e.title,`Board`,40),columns:n}}function ce(e,t){let n=j(e.items).slice(0,8).map(e=>{let t=k(e)?e:{};return{id:M(t.id,`i`),title:A(t.title,`Piece`,48),meta:A(t.meta,``,72),tag:A(t.tag,`Note`,16)}});if(!n.length){let n=P(`catalog`);if(n.type===`catalog`)return{...n,id:t,title:A(e.title,n.title,40)}}return{id:t,type:`catalog`,title:A(e.title,`Catalog`,40),items:n}}function le(e,t){let n=j(e.items).slice(0,6).map(e=>{let t=k(e)?e:{};return{id:M(t.id,`i`),title:A(t.title,`Note`,48),body:A(t.body,`A line worth keeping.`,280)}});return n.length||n.push({id:O(`i`),title:`Note`,body:`A line worth keeping.`}),{id:t,type:`notes`,title:A(e.title,`Notes`,40),items:n}}function ue(e,t){let n=j(e.items).slice(0,8).map(e=>{let t=k(e)?e:{};return{id:M(t.id,`i`),when:A(t.when,`09:00`,16),title:A(t.title,`Block`,48),detail:A(t.detail,``,80)}});return n.length||n.push({id:O(`i`),when:`09:00`,title:`Start`,detail:``}),{id:t,type:`schedule`,title:A(e.title,`Plan`,40),items:n}}function de(e,t){let n=j(e.columns).map(e=>A(e,``,22)).filter(Boolean).slice(0,4);n.length<2&&(n=[`Name`,`Detail`]);let r=n.length,i=j(e.rows).slice(0,8).map(e=>{let t=Array.isArray(e)?e:[];return n.map((e,n)=>A(t[n],`—`,40))});return i.length||i.push(n.map(()=>`—`)),{id:t,type:`table`,title:A(e.title,`Register`,40),columns:n,rows:i.map(e=>e.slice(0,r))}}function fe(e){if(!k(e))return null;let t=N(e.type,ne,`hero`),n=M(e.id,`b`);switch(t){case`hero`:return ie(e,n);case`stats`:return ae(e,n);case`checklist`:return oe(e,n);case`board`:return se(e,n);case`catalog`:return ce(e,n);case`notes`:return le(e,n);case`schedule`:return ue(e,n);case`table`:return de(e,n)}}function pe(e,t){let n=k(e)?e:{},r=k(n.theme)?n.theme:{},i=j(n.screens).slice(0,3).map(e=>{let t=k(e)?e:{},n=j(t.blocks).slice(0,6).map(fe).filter(e=>e!==null);return{id:M(t.id,`s`),label:A(t.label,`Home`,18),blocks:n}}).filter(e=>e.blocks.length>0);if(!i.length)throw Error(`The composer returned an empty app.`);let a=A(t.brief,A(n.brief,``,1200),1200);return{id:t.id??M(n.id,`app`),name:A(n.name,`Untitled app`,32),tagline:A(n.tagline,a.slice(0,90)||`A working proof.`,100),brief:a,source:t.source,revised:typeof n.revised==`number`&&n.revised>=0?Math.floor(n.revised):0,theme:{palette:N(r.palette,te,`press`),font:N(r.font,[`serif`,`sans`,`mono`],`serif`),radius:N(r.radius,[`sharp`,`soft`,`pill`],`soft`),density:N(r.density,[`cozy`,`compact`],`cozy`)},screens:i}}function me(e){switch(e.type){case`hero`:return e.title;case`stats`:return e.items.map(e=>e.label).join(` · `);case`checklist`:return`${e.items.length} items`;case`board`:return e.columns.map(e=>e.title).join(` · `);case`catalog`:return`${e.items.length} pieces`;case`notes`:return`${e.items.length} notes`;case`schedule`:return`${e.items.length} times`;case`table`:return e.columns.join(` · `)}}function he(e,t,n){return{...e,screens:e.screens.map(e=>e.id===t?n(e):e)}}function ge(e,t,n){let r=t+n;if(r<0||r>=e.length)return e;let i=e.slice(),[a]=i.splice(t,1);return i.splice(r,0,a),i}function _e(e){return e.toLowerCase().replace(/[^a-z0-9]+/g,`-`).replace(/^-|-$/g,``).slice(0,40)||`folio-app`}function F(e){switch(e){case`grok`:return`Composed with Grok`;case`device`:return`Composed on this device`;case`specimen`:return`Specimen`}}var ve=[{id:`board`,keys:[`kanban`,`order board`,`pipeline`,`column`,`bakery`,`ticket`,`oven`]},{id:`catalog`,keys:[`catalog`,`collection`,`inventory`,`directory`,`shop`,`mineral`,`rock`,`product`,`library`]},{id:`dashboard`,keys:[`dashboard`,`metric`,`analytics`,`kpi`,`revenue`,`admin`]},{id:`schedule`,keys:[`schedule`,`planner`,`timetable`,`calendar`,`appointment`,`class`]},{id:`journal`,keys:[`journal`,`diary`,`notebook`,`quote`,`reading`,`notes`]},{id:`landing`,keys:[`landing`,`marketing`,`homepage`,`portfolio`,`website`,`studio site`]},{id:`tracker`,keys:[`todo`,`to-do`,`habit`,`tracker`,`checklist`,`task`,`packing`,`routine`]}],ye={board:`Order board`,catalog:`Field catalog`,dashboard:`Floor`,schedule:`Week plan`,journal:`Day book`,landing:`Studio`,tracker:`Day ledger`};function I(e){return e.replace(/\w\S*/g,e=>e.charAt(0).toUpperCase()+e.slice(1).toLowerCase())}function be(e){let t=e.toLowerCase(),n=`tracker`,r=0;for(let e of ve){let i=e.keys.reduce((e,n)=>e+ +!!t.includes(n),0);i>r&&(r=i,n=e.id)}return n}function xe(e,t){let n=e.match(/\b(?:called|named)\s+["“']?([A-Za-z][\w'’\- ]{1,32})/);if(n){let e=n[1].replace(/["”'].*$/,``).trim();if(e)return I(e).slice(0,32)}let r=e.match(/\bfor\s+(?:a|an|my|the|our)?\s*([^.,]{3,60})/i);if(r){let e=r[1].replace(/\b(with|including)\b[\s\S]*$/i,``).replace(/^(a|an|the|my|our)\s+/i,``).trim().split(/\s+/).slice(0,4).join(` `);if(e.length>=3)return I(e).slice(0,32)}return t}function L(e,t){let n=e.toLowerCase();return/dawn|night|dark|midnight|star/.test(n)?`night`:/mineral|forest|plant|garden|trail|rock|field|wood/.test(n)?`field`:/sea|ocean|tide|calm|river|swim|coast/.test(n)?`tide`:/book|read|poem|flower|journal|wedding|letter/.test(n)?`bloom`:/metric|analytics|revenue|dashboard|finance|admin/.test(n)||t===`dashboard`?`slate`:t===`journal`?`bloom`:`press`}function R(e){let t=e.split(/,| and /i).map(e=>e.replace(/^.*\b(with|including)\b/i,``).replace(/^(a|an|the|my|our)\s+/i,``).replace(/[.]+$/g,``).trim()).filter(e=>e.length>1&&e.length<32&&e.split(/\s+/).length<=4);return t.length<3?null:t.slice(0,6).map(e=>I(e))}function Se(e,t){let n=e.split(/(?<=[.!?])\s/)[0]?.trim()||e.trim();return n.length<=t?n:`${n.slice(0,t-1).trimEnd()}…`}function z(e,t){return{type:`checklist`,title:`In play`,items:(R(e)??[`Open ${t}`,`Do the next small thing`,`Leave a note`,`Close the loop`]).map((e,t)=>({title:e,meta:t===0?`Start here`:`When you can`,done:!1}))}}function Ce(e,t,n){let r=Se(t,90),i={type:`hero`,eyebrow:`Proof`,title:n,body:t.trim().slice(0,280),cta:e===`landing`?`See the work`:`Open the list`};if(e===`board`){let a=(R(t)??[`First order`,`Second order`,`Third order`,`Fourth order`]).slice(0,4);return{name:n,tagline:r,theme:{palette:L(t,e),font:`serif`,radius:`sharp`,density:`compact`},screens:[{label:`Board`,blocks:[{...i,cta:`See the register`},{type:`board`,title:`Moving`,columns:[{title:`Ready`,cards:a.slice(0,2).map(e=>({title:e,meta:`Waiting`}))},{title:`Doing`,cards:a.slice(2,3).map(e=>({title:e,meta:`Now`}))},{title:`Done`,cards:a.slice(3,4).map(e=>({title:e,meta:`Out`}))}]}]},{label:`Register`,blocks:[{type:`table`,title:`Tickets`,columns:[`Item`,`Note`,`State`],rows:a.map((e,t)=>[e,`From the brief`,t===0?`Ready`:`Held`])}]}]}}if(e===`catalog`){let a=R(t)??[`First piece`,`Second piece`,`Third piece`,`Fourth piece`];return{name:n,tagline:r,theme:{palette:L(t,e),font:`sans`,radius:`soft`,density:`cozy`},screens:[{label:`Catalog`,blocks:[i,{type:`catalog`,title:`Held here`,items:a.map((e,t)=>({title:e,meta:`Noted from the brief`,tag:t%2==0?`New`:`Kept`}))}]},{label:`Log`,blocks:[{type:`table`,title:`Register`,columns:[`Name`,`Note`,`Tag`],rows:a.map((e,t)=>[e,`From the brief`,t%2==0?`New`:`Kept`])}]}]}}if(e===`dashboard`)return{name:n,tagline:r,theme:{palette:L(t,e),font:`sans`,radius:`sharp`,density:`compact`},screens:[{label:`Floor`,blocks:[i,{type:`stats`,items:[{label:`Open`,value:`18`,hint:`now`},{label:`Done`,value:`42`,hint:`week`},{label:`Wait`,value:`6`,hint:`held`}]},{type:`table`,title:`Latest`,columns:[`Name`,`Owner`,`State`],rows:[[`North queue`,`Floor`,`Open`],[`Afternoon run`,`Desk`,`Moving`],[`Closeout`,`You`,`Held`]]}]}]};if(e===`schedule`)return{name:n,tagline:r,theme:{palette:L(t,e),font:`sans`,radius:`soft`,density:`cozy`},screens:[{label:`Week`,blocks:[i,{type:`schedule`,title:`The plan`,items:[{when:`Mon`,title:`Set the week`,detail:`One look, no reshuffle yet`},{when:`Wed`,title:`Middle check`,detail:`Move what slipped`},{when:`Fri`,title:`Close`,detail:`Leave Monday a clear first block`}]}]},{label:`List`,blocks:[z(t,n)]}]};if(e===`journal`)return{name:n,tagline:r,theme:{palette:L(t,e),font:`serif`,radius:`soft`,density:`cozy`},screens:[{label:`Today`,blocks:[i,{type:`notes`,title:`Kept`,items:[{title:`Just now`,body:t.trim().slice(0,180)},{title:`Earlier`,body:`A line from before this proof existed. Replace it.`}]}]},{label:`Practice`,blocks:[z(t,n)]}]};if(e===`landing`){let a=R(t)??[`First offer`,`Second offer`,`Third offer`];return{name:n,tagline:r,theme:{palette:L(t,e),font:`serif`,radius:`soft`,density:`cozy`},screens:[{label:`Home`,blocks:[{...i,cta:`Start`},{type:`stats`,items:[{label:`Since`,value:`2019`,hint:`working`},{label:`Seats`,value:`1`,hint:`studio`},{label:`Wait`,value:`Short`,hint:`books`}]},{type:`catalog`,title:`What we do`,items:a.slice(0,4).map(e=>({title:e,meta:`Named in the brief`,tag:`Offer`}))}]}]}}return{name:n,tagline:r,theme:{palette:L(t,e),font:`serif`,radius:`soft`,density:`cozy`},screens:[{label:`Today`,blocks:[i,{type:`stats`,items:[{label:`Open`,value:String(R(t)?.length??4),hint:`items`},{label:`Done`,value:`0`,hint:`so far`},{label:`Streak`,value:`1`,hint:`day`}]},z(t,n)]},{label:`Note`,blocks:[{type:`notes`,title:`Margin`,items:[{title:`Why this exists`,body:t.trim().slice(0,220)}]}]}]}}function B(e){let t=e.trim(),n=be(t);return pe(Ce(n,t,xe(t,ye[n])),{brief:t,source:`device`})}function V(e){return e!==`__proto__`&&e!==`constructor`&&e!==`prototype`}function H(e,t){let n=Object.create(null);if(e)for(let t of Object.keys(e))V(t)&&(n[t]=e[t]);if(t&&typeof t==`object`)for(let e of Object.keys(t))V(e)&&(n[e]=t[e]);return n}function we(e){if(!e)return Object.create(null);let t=Object.create(null);for(let n of Object.keys(e))V(n)&&(t[n]=e[n]);return t}var Te=()=>{throw Error(`createServerOnlyFn() functions can only be called on the server!`)},U=(t,n)=>{let r=n||t||{};r.method===void 0&&(r.method=`GET`);let i=e=>U(void 0,{...r,validator:e,inputValidator:e});return Object.assign(e=>U(void 0,{...r,...e}),{options:r,middleware:e=>{let t=[...r.middleware||[]];e.forEach(e=>{s in e?e.options.middleware&&t.push(...e.options.middleware):t.push(e)});let n=U(void 0,{...r,middleware:t});return n[s]=!0,n},validator:i,inputValidator:i,handler:(...t)=>{let[n,i]=t,a={...r,extractedFn:n,serverFn:i},o=[...a.middleware||[],ke(a)];return n.method=r.method,Object.assign(async t=>{let r=await Ee(o,`client`,{...n,...a,data:t?.data,headers:t?.headers,signal:t?.signal,fetch:t?.fetch,context:we()}),i=e(r.error);if(i)throw i;if(r.error)throw r.error;return r.result},{...n,method:r.method,__executeServer:async e=>{let t=Te(),i=t.contextAfterGlobalMiddlewares;return await Ee(o,`server`,{...n,data:e.data,method:e.method??r.method,serverFnMeta:n.serverFnMeta,context:H(e.context,i),request:t.request}).then(e=>({result:e.result,error:e.error,context:e.sendContext}))}})}})};async function Ee(e,t,r){let i=De([...a()?.functionMiddleware||[],...e]);if(t===`server`){let e=Te({throwIfNotFound:!1});e?.executedRequestMiddlewares&&(i=i.filter(t=>!e.executedRequestMiddlewares.has(t)))}let o=async e=>{let r=i.shift();if(!r)return e;try{let i=`validator`in r.options?r.options.validator:void 0;!i&&`inputValidator`in r.options&&(i=r.options.inputValidator),i&&t===`server`&&(e.data=await Oe(i,e.data));let a;if(t===`client`?`client`in r.options&&(a=r.options.client):`server`in r.options&&(a=r.options.server),a){let t=async(t={})=>{let n=await o({...e,...t,context:H(e.context,t.context),sendContext:H(e.sendContext,t.sendContext),headers:d(e.headers,t.headers),_callSiteFetch:e._callSiteFetch,fetch:e._callSiteFetch??t.fetch??e.fetch,result:t.result===void 0?t instanceof Response?t:e.result:t.result,error:t.error??e.error});if(n.error)throw n.error;return n},r=await a({...e,next:t});if(n(r))return{...e,error:r};if(r instanceof Response)return{...e,result:r};if(!r)throw Error(`User middleware returned undefined. You must call next() or return a result in your middlewares.`);return r}return o(e)}catch(t){return{...e,error:t}}};return o({...r,headers:r.headers||{},sendContext:r.sendContext||{},context:r.context||we(),_callSiteFetch:r.fetch})}function De(e,t=100){let n=new Set,r=[],i=(e,a)=>{if(a>t)throw Error(`Middleware nesting depth exceeded maximum of ${t}. Check for circular references.`);e.forEach(e=>{e.options.middleware&&i(e.options.middleware,a+1),n.has(e)||(n.add(e),r.push(e))})};return i(e,0),r}async function Oe(e,t){if(e==null)return{};if(`~standard`in e){let n=await e[`~standard`].validate(t);if(n.issues)throw Error(JSON.stringify(n.issues,void 0,2));return n.value}if(`parse`in e)return e.parse(t);if(typeof e==`function`)return e(t);throw Error(`Invalid validator type!`)}function ke(e){return{"~types":void 0,options:{inputValidator:e.validator??e.inputValidator,client:async({next:t,sendContext:n,fetch:r,...i})=>{let a={...i,context:n,fetch:r};return t(await e.extractedFn?.(a))},server:async({next:t,...n})=>{let r=await e.serverFn?.(n);return t({...n,result:r})}}}}var Ae=U({method:`POST`}).handler(o(`a477855cd469020e9159b895b67fc17767db848c859c579ec086f80d089b6014`)),W=[{id:`dawn`,name:`Dawn ledger`,line:`Three quiet practices before the day starts.`,brief:`A calm pre-dawn habit tracker. Three quiet practices, a streak, and a short note before the day starts.`,palette:`night`},{id:`field`,name:`Field kit`,line:`A pocket catalog of minerals from the track.`,brief:`A pocket catalog of minerals and rocks I find on walks, with tags and the place I picked them up.`,palette:`field`},{id:`oven`,name:`Saturday oven`,line:`Mix, bake, and pack for the market.`,brief:`An order board for a small bakery at the Saturday market. Columns for mix, bake, and packed.`,palette:`press`},{id:`desk`,name:`Reading desk`,line:`The book, the lines, the week's sittings.`,brief:`A reading desk: the book I'm in, lines I want to keep, and the week's sitting times.`,palette:`bloom`}];function je(e){return e===`dawn`?{name:`Dawn ledger`,tagline:`Three quiet things before the day asks.`,theme:{palette:`night`,font:`serif`,radius:`soft`,density:`cozy`},screens:[{id:O(`s`),label:`Today`,blocks:[{id:O(`b`),type:`hero`,eyebrow:`Before sunrise`,title:`Three quiet things.`,body:`A short ledger for the hour before the day asks for anything. Keep it small enough to finish.`,cta:`Read the note`},{id:O(`b`),type:`stats`,items:[{label:`Streak`,value:`12`,hint:`mornings`},{label:`Kept`,value:`3/3`,hint:`today`},{label:`Window`,value:`4:40`,hint:`started`}]},{id:O(`b`),type:`checklist`,title:`The three`,items:[{id:O(`i`),title:`Sit`,meta:`Ten quiet minutes`,done:!0},{id:O(`i`),title:`Water`,meta:`Before coffee`,done:!0},{id:O(`i`),title:`Walk the track`,meta:`Out and back`,done:!1}]}]},{id:O(`s`),label:`Note`,blocks:[{id:O(`b`),type:`notes`,title:`What the morning was`,items:[{id:O(`i`),title:`Thursday`,body:`Cold air, no wind. The track was still dark at the far fence. Left the phone inside.`},{id:O(`i`),title:`Yesterday`,body:`Sat longer than planned. The kettle clicked off on its own. That was enough.`}]}]}]}:e===`field`?{name:`Field kit`,tagline:`What the ground gave up.`,theme:{palette:`field`,font:`sans`,radius:`soft`,density:`cozy`},screens:[{id:O(`s`),label:`Finds`,blocks:[{id:O(`b`),type:`hero`,eyebrow:`Field kit`,title:`Pocket catalog.`,body:`Minerals and rocks from the walks. Tag them by where they turned up, not by how rare they look.`,cta:`Open the log`},{id:O(`b`),type:`catalog`,title:`In the tin`,items:[{id:O(`i`),title:`Milky quartz`,meta:`Creek bed, south bend`,tag:`Quartz`},{id:O(`i`),title:`Basalt chip`,meta:`Old cutting, grey and pitted`,tag:`Igneous`},{id:O(`i`),title:`Ochre pebble`,meta:`Warm red, fits the thumb`,tag:`Earth`},{id:O(`i`),title:`Mica flake`,meta:`Caught the low sun`,tag:`Spark`}]}]},{id:O(`s`),label:`Log`,blocks:[{id:O(`b`),type:`table`,title:`Where they were`,columns:[`Specimen`,`Place`,`When`],rows:[[`Milky quartz`,`South bend`,`Tue`],[`Basalt chip`,`Old cutting`,`Tue`],[`Ochre pebble`,`Track junction`,`Sun`],[`Mica flake`,`Granite shelf`,`Sun`]]}]}]}:e===`oven`?{name:`Saturday oven`,tagline:`Mix, bake, pack. Then the market.`,theme:{palette:`press`,font:`serif`,radius:`sharp`,density:`compact`},screens:[{id:O(`s`),label:`Bench`,blocks:[{id:O(`b`),type:`hero`,eyebrow:`Saturday market`,title:`What's in the oven.`,body:`Tap a card to send it down the bench. Mix, bake, then pack before the first stall opens.`,cta:`See tickets`},{id:O(`b`),type:`board`,title:`This morning`,columns:[{id:O(`c`),title:`Mix`,cards:[{id:O(`k`),title:`Olive loaf`,meta:`Two tins`},{id:O(`k`),title:`Seed tin`,meta:`Rye and fennel`}]},{id:O(`c`),title:`Bake`,cards:[{id:O(`k`),title:`Honey bun`,meta:`Tray of eight`}]},{id:O(`c`),title:`Packed`,cards:[{id:O(`k`),title:`Country rye`,meta:`Stall A`}]}]}]},{id:O(`s`),label:`Tickets`,blocks:[{id:O(`b`),type:`table`,title:`Pickup`,columns:[`Order`,`Who`,`When`],rows:[[`Country rye`,`Mara`,`8:30`],[`Honey buns`,`Depot`,`9:00`],[`Olive loaf`,`Walk-up`,`Open`],[`Seed tin`,`Jonah`,`10:15`]]}]}]}:{name:`Reading desk`,tagline:`One book, a few lines, the week's sittings.`,theme:{palette:`bloom`,font:`serif`,radius:`pill`,density:`cozy`},screens:[{id:O(`s`),label:`Shelf`,blocks:[{id:O(`b`),type:`hero`,eyebrow:`On the desk`,title:`The book I'm in.`,body:`Keep the current read close, and a short stack of what comes after. No scores. Just place.`,cta:`Kept lines`},{id:O(`b`),type:`catalog`,title:`Stack`,items:[{id:O(`i`),title:`The Living Mountain`,meta:`Nan Shepherd · in hand`,tag:`Now`},{id:O(`i`),title:`Bluets`,meta:`Maggie Nelson · next`,tag:`Next`},{id:O(`i`),title:`Upstream`,meta:`Mary Oliver · essays`,tag:`Next`},{id:O(`i`),title:`Arctic Dreams`,meta:`Barry Lopez · winter`,tag:`Later`}]}]},{id:O(`s`),label:`Lines`,blocks:[{id:O(`b`),type:`notes`,title:`Worth keeping`,items:[{id:O(`i`),title:`Shepherd`,body:`The eye sees what it didn't look for.`},{id:O(`i`),title:`Oliver`,body:`Attention is the beginning of devotion.`}]}]},{id:O(`s`),label:`Week`,blocks:[{id:O(`b`),type:`schedule`,title:`Sittings`,items:[{id:O(`i`),when:`Mon`,title:`Dawn`,detail:`Twenty pages, lamp on`},{id:O(`i`),when:`Wed`,title:`Lunch`,detail:`One essay, no phone`},{id:O(`i`),when:`Sat`,title:`Long`,detail:`The chair by the window`},{id:O(`i`),when:`Sun`,title:`Copy`,detail:`Write one line by hand`}]}]}]}}function Me(e){let t=W.find(t=>t.id===e)??W[0],n=pe(je(t.id),{brief:t.brief,source:`specimen`});return n.screens[0]?.blocks.some(e=>e.type===`hero`)||n.screens[0]?.blocks.unshift(P(`hero`)),n}var G=i();function K(...e){return e.filter(Boolean).join(` `)}var Ne={accent:`bg-accent text-accent-ink`,ghost:`border border-line bg-transparent text-paper`,quiet:`bg-panel text-paper`,ink:`border border-ink/20 bg-transparent text-ink`};function q({tone:e=`accent`,className:t,type:n=`button`,...r}){return(0,G.jsx)(`button`,{type:n,className:K(`inline-flex min-h-11 items-center justify-center gap-2 rounded-card px-4 font-medium`,`transition-transform duration-150 ease-out active:scale-[0.96] disabled:opacity-50`,Ne[e],t),...r})}function J({label:e,children:t}){return(0,G.jsxs)(`label`,{className:`block`,children:[(0,G.jsx)(`span`,{className:`mb-1.5 block text-xs uppercase tracking-widest text-mute`,children:e}),t]})}var Y=`w-full min-h-11 rounded-lg border border-line bg-ink px-3 text-base text-paper placeholder:text-mute`;function Pe(e){let t=Math.max(0,Math.round((Date.now()-e)/1e3));if(t<45)return`just now`;let n=Math.round(t/60);if(n<60)return`${n}m ago`;let r=Math.round(n/60);return r<24?`${r}h ago`:`${Math.round(r/24)}d ago`}var Fe=[`Describe`,`Preview`,`Shape`,`Export`],Ie=[`A packing list for a camper trip, with water, stove, blankets, and maps`,`Inventory for a one-person pottery studio called Clayroom`,`A weekly schedule for a small chemistry bench`];function Le({brief:e,busy:t,error:n,savedCount:r,onBrief:i,onGenerate:a,onDevice:o,onSpecimen:s,onOpenShelf:c}){let l=e.trim().length>0&&e.trim().length<8;return(0,G.jsxs)(`div`,{className:`min-h-dvh`,children:[(0,G.jsxs)(`header`,{className:`flex items-center gap-3 px-5 py-5 sm:px-8`,children:[(0,G.jsx)(`p`,{className:`font-display text-2xl tracking-tight`,children:`Folio`}),(0,G.jsx)(`p`,{className:`hidden text-xs uppercase tracking-widest text-mute sm:block`,children:`App foundry`}),r>0?(0,G.jsxs)(`button`,{type:`button`,onClick:c,className:`ml-auto inline-flex min-h-11 items-center gap-2 rounded-card px-3 text-sm text-paper`,children:[(0,G.jsx)(f,{className:`size-4`,"aria-hidden":`true`}),`Saved`,(0,G.jsx)(`span`,{className:`tabular-nums text-mute`,children:r})]}):null]}),(0,G.jsxs)(`main`,{className:`mx-auto grid max-w-6xl gap-10 px-5 pb-16 sm:px-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]`,children:[(0,G.jsxs)(`section`,{children:[(0,G.jsx)(`p`,{className:`text-xs uppercase tracking-widest text-accent`,children:`From a sentence`}),(0,G.jsx)(`h1`,{className:`mt-3 max-w-xl font-display text-4xl leading-none text-balance sm:text-5xl`,children:`Describe the app. Leave with the source.`}),(0,G.jsx)(`p`,{className:`mt-4 max-w-xl text-pretty text-mute`,children:`Write what it should do. Folio sets a working proof — screens, sample data, and a visual editor — then exports the files.`}),(0,G.jsx)(`ol`,{className:`mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-paper`,children:Fe.map((e,t)=>(0,G.jsxs)(`li`,{className:`flex items-center gap-2`,children:[(0,G.jsxs)(`span`,{className:`tabular-nums text-accent`,children:[`0`,t+1]}),e]},e))}),(0,G.jsxs)(`form`,{className:`mt-6 rounded-card bg-paper p-2 text-ink shadow-lift sm:mt-8`,onSubmit:e=>{e.preventDefault(),t||a()},children:[(0,G.jsxs)(`label`,{className:`block`,htmlFor:`brief`,children:[(0,G.jsx)(`span`,{className:`block px-3 pt-3 text-xs uppercase tracking-widest text-ink/60`,children:`Brief`}),(0,G.jsx)(`textarea`,{id:`brief`,value:e,maxLength:1200,placeholder:`A Saturday order board for a small bakery. Columns for mix, bake, and packed, plus a ticket list.`,className:`min-h-24 w-full resize-y bg-transparent px-3 py-3 text-lg leading-relaxed text-ink outline-none placeholder:text-ink/40 sm:min-h-48`,onChange:e=>i(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.metaKey||e.ctrlKey)&&(e.preventDefault(),t||a())}})]}),(0,G.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2 px-3 pb-3`,children:[(0,G.jsxs)(`span`,{className:`text-xs tabular-nums text-ink/60`,children:[e.length,`/1200`]}),(0,G.jsxs)(`div`,{className:`ml-auto flex flex-wrap gap-2`,children:[(0,G.jsx)(q,{tone:`ink`,onClick:o,disabled:t,children:`On this device`}),(0,G.jsxs)(q,{type:`submit`,disabled:t||e.trim().length<8,children:[t?`Composing with Grok`:`Generate proof`,t?null:(0,G.jsx)(p,{className:`size-4`,"aria-hidden":`true`})]})]})]})]}),(0,G.jsx)(`p`,{className:`mt-3 text-sm text-mute`,"aria-live":`polite`,children:n||(l?`Add a little more so Folio knows what to make.`:`Generate asks the server to compose with Grok. On this device never leaves the browser.`)}),(0,G.jsx)(`div`,{className:`mt-4 flex flex-wrap gap-2`,children:Ie.map(e=>(0,G.jsx)(`button`,{type:`button`,className:`min-h-11 rounded-full border border-line px-3 text-left text-sm text-paper`,onClick:()=>i(e),children:e},e))})]}),(0,G.jsxs)(`section`,{"aria-label":`Specimens`,children:[(0,G.jsx)(`h2`,{className:`text-xs uppercase tracking-widest text-mute`,children:`Specimens`}),(0,G.jsx)(`p`,{className:`mt-2 text-sm text-mute`,children:`Open a finished proof and start shaping it.`}),(0,G.jsx)(`ul`,{className:`mt-4 space-y-3`,children:W.map(e=>(0,G.jsx)(`li`,{children:(0,G.jsx)(Re,{item:e,onOpen:()=>s(e.id)})},e.id))})]})]})]})}function Re({item:e,onOpen:t}){let n=re(e.palette);return(0,G.jsxs)(`button`,{type:`button`,onClick:t,className:`flex w-full min-h-11 items-center gap-4 rounded-card border border-line bg-panel p-3 text-left transition-transform duration-150 ease-out active:scale-[0.96]`,children:[(0,G.jsx)(`span`,{"aria-hidden":`true`,className:`grid size-11 shrink-0 place-items-center rounded-lg font-display text-lg`,style:{background:n.accent,color:n.onAccent},children:e.name.slice(0,1)}),(0,G.jsxs)(`span`,{className:`min-w-0`,children:[(0,G.jsx)(`span`,{className:`block font-medium`,children:e.name}),(0,G.jsx)(`span`,{className:`block truncate text-sm text-mute`,children:e.line})]})]})}function ze({items:e,onOpen:t,onRemove:n,onClose:r}){return(0,G.jsxs)(`div`,{className:`fixed inset-0 z-30`,children:[(0,G.jsx)(`button`,{type:`button`,"aria-label":`Close saved proofs`,className:`absolute inset-0 bg-ink/80`,onClick:r}),(0,G.jsxs)(`div`,{role:`dialog`,"aria-modal":`true`,"aria-label":`Saved proofs`,className:`absolute inset-y-0 right-0 flex w-full max-w-md flex-col border-l border-line bg-ink-2`,children:[(0,G.jsxs)(`div`,{className:`flex items-center justify-between px-5 py-4`,children:[(0,G.jsx)(`h2`,{className:`font-display text-2xl`,children:`Saved proofs`}),(0,G.jsx)(`button`,{type:`button`,"aria-label":`Close`,className:`grid size-11 place-items-center`,onClick:r,children:(0,G.jsx)(S,{className:`size-5`})})]}),e.length===0?(0,G.jsx)(`p`,{className:`px-5 text-sm text-mute`,children:`Proofs you compose stay on this device.`}):(0,G.jsx)(`ul`,{className:`min-h-0 flex-1 space-y-2 overflow-y-auto px-4 pb-6`,children:e.map(e=>(0,G.jsxs)(`li`,{className:`rounded-card border border-line p-3`,children:[(0,G.jsx)(`p`,{className:`font-medium`,children:e.spec.name}),(0,G.jsxs)(`p`,{className:`mt-1 text-sm text-mute`,children:[F(e.spec.source),` · `,(0,G.jsx)(`span`,{className:`tabular-nums`,children:Pe(e.savedAt)})]}),(0,G.jsxs)(`div`,{className:`mt-3 flex gap-2`,children:[(0,G.jsx)(`button`,{type:`button`,className:`min-h-11 rounded-lg bg-paper px-3 text-sm font-medium text-ink`,onClick:()=>t(e.spec),children:`Open`}),(0,G.jsx)(`button`,{type:`button`,className:`min-h-11 rounded-lg px-3 text-sm text-mute`,onClick:()=>n(e.spec.id),children:`Remove`})]})]},e.spec.id))})]})]})}var Be=[{id:`serif`,label:`Serif`},{id:`sans`,label:`Sans`},{id:`mono`,label:`Mono`}],Ve=[{id:`sharp`,label:`Sharp`},{id:`soft`,label:`Soft`},{id:`pill`,label:`Round`}],He=[{id:`cozy`,label:`Cozy`},{id:`compact`,label:`Compact`}],Ue=[`hero`,`stats`,`checklist`,`board`,`catalog`,`notes`,`schedule`,`table`];function We({spec:e,screenId:t,blockId:n,onScreen:r,onBlock:i,onChange:a}){let o=e.screens.find(e=>e.id===t)??e.screens[0];function s(e){a(e)}function c(t){s(he(e,o.id,e=>({...e,blocks:t})))}return(0,G.jsxs)(`div`,{className:`space-y-6 p-4 safe-bottom`,children:[(0,G.jsxs)(`div`,{children:[(0,G.jsx)(`h2`,{className:`text-xs uppercase tracking-widest text-mute`,children:`Shape`}),(0,G.jsxs)(`div`,{className:`mt-3 space-y-3`,children:[(0,G.jsx)(J,{label:`Name`,children:(0,G.jsx)(`input`,{className:Y,value:e.name,maxLength:32,onChange:t=>s({...e,name:t.target.value})})}),(0,G.jsx)(J,{label:`Tagline`,children:(0,G.jsx)(`input`,{className:Y,value:e.tagline,maxLength:100,onChange:t=>s({...e,tagline:t.target.value})})})]})]}),(0,G.jsxs)(`div`,{children:[(0,G.jsx)(`h3`,{className:`text-xs uppercase tracking-widest text-mute`,children:`Palette`}),(0,G.jsx)(`div`,{className:`mt-3 grid grid-cols-3 gap-2`,children:w.map(t=>{let n=e.theme.palette===t.id;return(0,G.jsxs)(`button`,{type:`button`,"aria-pressed":n,onClick:()=>s({...e,theme:{...e.theme,palette:t.id}}),className:K(`min-h-11 rounded-lg border px-2 py-2 text-left text-xs`,n?`border-accent`:`border-line`),children:[(0,G.jsxs)(`span`,{className:`mb-1.5 flex gap-1`,"aria-hidden":`true`,children:[(0,G.jsx)(`span`,{className:`size-4 rounded-sm`,style:{background:t.paper}}),(0,G.jsx)(`span`,{className:`size-4 rounded-sm`,style:{background:t.ink}}),(0,G.jsx)(`span`,{className:`size-4 rounded-sm`,style:{background:t.accent}})]}),t.name]},t.id)})}),(0,G.jsxs)(`div`,{className:`mt-3 space-y-2`,children:[(0,G.jsx)(Z,{label:`Type`,value:e.theme.font,options:Be,onChange:t=>s({...e,theme:{...e.theme,font:t}})}),(0,G.jsx)(Z,{label:`Corners`,value:e.theme.radius,options:Ve,onChange:t=>s({...e,theme:{...e.theme,radius:t}})}),(0,G.jsx)(Z,{label:`Density`,value:e.theme.density,options:He,onChange:t=>s({...e,theme:{...e.theme,density:t}})})]})]}),(0,G.jsxs)(`div`,{children:[(0,G.jsxs)(`div`,{className:`flex items-center justify-between gap-2`,children:[(0,G.jsx)(`h3`,{className:`text-xs uppercase tracking-widest text-mute`,children:`Screens`}),(0,G.jsxs)(`button`,{type:`button`,className:`inline-flex min-h-11 items-center gap-1 px-2 text-sm disabled:opacity-40`,disabled:e.screens.length>=3,onClick:()=>{let t={id:O(`s`),label:`Notes`,blocks:[P(`notes`)]};s({...e,screens:[...e.screens,t]}),r(t.id),i(t.blocks[0].id)},children:[(0,G.jsx)(y,{className:`size-4`,"aria-hidden":`true`}),`Add`]})]}),(0,G.jsx)(`div`,{className:`mt-2 flex flex-wrap gap-2`,children:e.screens.map(e=>(0,G.jsx)(`button`,{type:`button`,"aria-pressed":e.id===o.id,className:K(`min-h-11 rounded-full border px-3 text-sm`,e.id===o.id?`border-accent bg-accent text-accent-ink`:`border-line`),onClick:()=>{r(e.id),i(e.blocks[0]?.id??``)},children:e.label},e.id))}),(0,G.jsx)(`div`,{className:`mt-3`,children:(0,G.jsx)(J,{label:`Screen name`,children:(0,G.jsx)(`input`,{className:Y,value:o.label,maxLength:18,onChange:t=>s(he(e,o.id,e=>({...e,label:t.target.value})))})})})]}),(0,G.jsxs)(`div`,{children:[(0,G.jsx)(`h3`,{className:`text-xs uppercase tracking-widest text-mute`,children:`Blocks`}),(0,G.jsx)(`ul`,{className:`mt-3 space-y-2`,children:o.blocks.map((e,t)=>{let r=e.id===n;return(0,G.jsxs)(`li`,{className:K(`rounded-lg border`,r?`border-accent`:`border-line`),children:[(0,G.jsxs)(`div`,{className:`flex items-stretch`,children:[(0,G.jsxs)(`button`,{type:`button`,className:`min-h-11 min-w-0 flex-1 px-3 py-2 text-left`,"aria-expanded":r,onClick:()=>i(e.id),children:[(0,G.jsx)(`span`,{className:`block text-xs uppercase tracking-widest text-mute`,children:E[e.type]}),(0,G.jsx)(`span`,{className:`block truncate text-sm`,children:me(e)})]}),(0,G.jsx)(X,{label:`Move block up`,disabled:t===0,onClick:()=>c(ge(o.blocks,t,-1)),children:(0,G.jsx)(g,{className:`size-4`})}),(0,G.jsx)(X,{label:`Move block down`,disabled:t===o.blocks.length-1,onClick:()=>c(ge(o.blocks,t,1)),children:(0,G.jsx)(h,{className:`size-4`})}),(0,G.jsx)(X,{label:`Remove block`,disabled:o.blocks.length<2,onClick:()=>{let t=o.blocks.filter(t=>t.id!==e.id);c(t),r&&i(t[0]?.id??``)},children:(0,G.jsx)(x,{className:`size-4`})})]}),r?(0,G.jsx)(`div`,{className:`space-y-3 border-t border-line px-3 py-3`,children:(0,G.jsx)(Ge,{block:e,onPatch:e=>c(o.blocks.map(t=>t.id===e.id?e:t))})}):null]},e.id)})}),(0,G.jsx)(`div`,{className:`mt-3 flex flex-wrap gap-2`,children:Ue.map(e=>(0,G.jsx)(`button`,{type:`button`,className:`min-h-11 rounded-full border border-line px-3 text-sm disabled:opacity-40`,disabled:o.blocks.length>=6,onClick:()=>{let t=P(e);c([...o.blocks,t]),i(t.id)},children:E[e]},e))})]})]})}function X({label:e,disabled:t,onClick:n,children:r}){return(0,G.jsx)(`button`,{type:`button`,"aria-label":e,disabled:t,onClick:n,className:`grid w-11 shrink-0 place-items-center text-mute disabled:opacity-30`,children:r})}function Z({label:e,value:t,options:n,onChange:r}){return(0,G.jsxs)(`div`,{children:[(0,G.jsx)(`p`,{className:`mb-1.5 text-xs uppercase tracking-widest text-mute`,children:e}),(0,G.jsx)(`div`,{className:`grid grid-cols-3 gap-1 rounded-lg border border-line p-1`,children:n.map(e=>(0,G.jsx)(`button`,{type:`button`,"aria-pressed":e.id===t,className:K(`min-h-11 rounded-md text-sm`,e.id===t?`bg-paper text-ink`:`text-paper`),onClick:()=>r(e.id),children:e.label},e.id))})]})}function Ge({block:e,onPatch:t}){switch(e.type){case`hero`:return(0,G.jsxs)(`div`,{className:`space-y-3`,children:[(0,G.jsx)(J,{label:`Eyebrow`,children:(0,G.jsx)(`input`,{className:Y,value:e.eyebrow,maxLength:32,onChange:n=>t({...e,eyebrow:n.target.value})})}),(0,G.jsx)(J,{label:`Title`,children:(0,G.jsx)(`input`,{className:Y,value:e.title,maxLength:80,onChange:n=>t({...e,title:n.target.value})})}),(0,G.jsx)(J,{label:`Body`,children:(0,G.jsx)(`textarea`,{className:K(Y,`min-h-24 py-2`),value:e.body,maxLength:320,onChange:n=>t({...e,body:n.target.value})})}),(0,G.jsx)(J,{label:`Button`,children:(0,G.jsx)(`input`,{className:Y,value:e.cta,maxLength:28,onChange:n=>t({...e,cta:n.target.value})})})]});case`stats`:return(0,G.jsx)(`div`,{className:`space-y-3`,children:e.items.map((n,r)=>(0,G.jsxs)(`div`,{className:`grid grid-cols-3 gap-2`,children:[(0,G.jsx)(`input`,{"aria-label":`Stat ${r+1} value`,className:Y,value:n.value,maxLength:12,onChange:i=>{let a=e.items.slice();a[r]={...n,value:i.target.value},t({...e,items:a})}}),(0,G.jsx)(`input`,{"aria-label":`Stat ${r+1} label`,className:Y,value:n.label,maxLength:22,onChange:i=>{let a=e.items.slice();a[r]={...n,label:i.target.value},t({...e,items:a})}}),(0,G.jsx)(`input`,{"aria-label":`Stat ${r+1} hint`,className:Y,value:n.hint,maxLength:28,onChange:i=>{let a=e.items.slice();a[r]={...n,hint:i.target.value},t({...e,items:a})}})]},`${e.id}-${r}`))});case`checklist`:return(0,G.jsx)(Q,{title:e.title,onTitle:n=>t({...e,title:n}),onAdd:()=>t({...e,items:[...e.items,{id:O(`i`),title:`New item`,meta:``,done:!1}].slice(0,8)}),children:e.items.map(n=>(0,G.jsx)(qe,{primary:n.title,secondary:n.meta,primaryLabel:`Item`,secondaryLabel:`Note`,onPrimary:r=>t({...e,items:Ke(e.items,n.id,{title:r})}),onSecondary:r=>t({...e,items:Ke(e.items,n.id,{meta:r})}),onRemove:()=>t({...e,items:e.items.filter(e=>e.id!==n.id)}),canRemove:e.items.length>1},n.id))});case`board`:return(0,G.jsxs)(`div`,{className:`space-y-3`,children:[(0,G.jsx)(J,{label:`Title`,children:(0,G.jsx)(`input`,{className:Y,value:e.title,maxLength:40,onChange:n=>t({...e,title:n.target.value})})}),e.columns.map(n=>(0,G.jsxs)(`div`,{className:`rounded-lg border border-line p-2`,children:[(0,G.jsx)(`input`,{"aria-label":`Column name`,className:Y,value:n.title,maxLength:22,onChange:r=>t({...e,columns:e.columns.map(e=>e.id===n.id?{...e,title:r.target.value}:e)})}),(0,G.jsxs)(`div`,{className:`mt-2 space-y-2`,children:[n.cards.map(r=>(0,G.jsx)(qe,{primary:r.title,secondary:r.meta,primaryLabel:`Card`,secondaryLabel:`Note`,onPrimary:i=>t({...e,columns:e.columns.map(e=>e.id===n.id?{...e,cards:e.cards.map(e=>e.id===r.id?{...e,title:i}:e)}:e)}),onSecondary:i=>t({...e,columns:e.columns.map(e=>e.id===n.id?{...e,cards:e.cards.map(e=>e.id===r.id?{...e,meta:i}:e)}:e)}),onRemove:()=>t({...e,columns:e.columns.map(e=>e.id===n.id?{...e,cards:e.cards.filter(e=>e.id!==r.id)}:e)}),canRemove:!0},r.id)),(0,G.jsx)(`button`,{type:`button`,className:`min-h-11 px-1 text-sm text-mute`,onClick:()=>t({...e,columns:e.columns.map(e=>e.id===n.id?{...e,cards:[...e.cards,{id:O(`k`),title:`New card`,meta:``}].slice(0,6)}:e)}),children:`Add card`})]})]},n.id))]});case`catalog`:return(0,G.jsx)(Q,{title:e.title,onTitle:n=>t({...e,title:n}),onAdd:()=>t({...e,items:[...e.items,{id:O(`i`),title:`New piece`,meta:``,tag:`New`}].slice(0,8)}),children:e.items.map(n=>(0,G.jsxs)(`div`,{className:`space-y-2 rounded-lg border border-line p-2`,children:[(0,G.jsx)(`input`,{"aria-label":`Piece`,className:Y,value:n.title,maxLength:48,onChange:r=>t({...e,items:e.items.map(e=>e.id===n.id?{...e,title:r.target.value}:e)})}),(0,G.jsx)(`input`,{"aria-label":`Detail`,className:Y,value:n.meta,maxLength:72,onChange:r=>t({...e,items:e.items.map(e=>e.id===n.id?{...e,meta:r.target.value}:e)})}),(0,G.jsx)(`input`,{"aria-label":`Tag`,className:Y,value:n.tag,maxLength:16,onChange:r=>t({...e,items:e.items.map(e=>e.id===n.id?{...e,tag:r.target.value}:e)})})]},n.id))});case`notes`:return(0,G.jsx)(Q,{title:e.title,onTitle:n=>t({...e,title:n}),onAdd:()=>t({...e,items:[...e.items,{id:O(`i`),title:`New note`,body:`Write it here.`}].slice(0,6)}),children:e.items.map(n=>(0,G.jsxs)(`div`,{className:`space-y-2`,children:[(0,G.jsx)(`input`,{"aria-label":`Note title`,className:Y,value:n.title,maxLength:48,onChange:r=>t({...e,items:e.items.map(e=>e.id===n.id?{...e,title:r.target.value}:e)})}),(0,G.jsx)(`textarea`,{"aria-label":`Note body`,className:K(Y,`min-h-20 py-2`),value:n.body,maxLength:280,onChange:r=>t({...e,items:e.items.map(e=>e.id===n.id?{...e,body:r.target.value}:e)})})]},n.id))});case`schedule`:return(0,G.jsx)(Q,{title:e.title,onTitle:n=>t({...e,title:n}),onAdd:()=>t({...e,items:[...e.items,{id:O(`i`),when:`18:00`,title:`New block`,detail:``}].slice(0,8)}),children:e.items.map(n=>(0,G.jsxs)(`div`,{className:`grid grid-cols-[5rem_minmax(0,1fr)] gap-2`,children:[(0,G.jsx)(`input`,{"aria-label":`When`,className:Y,value:n.when,maxLength:16,onChange:r=>t({...e,items:e.items.map(e=>e.id===n.id?{...e,when:r.target.value}:e)})}),(0,G.jsx)(`input`,{"aria-label":`Plan title`,className:Y,value:n.title,maxLength:48,onChange:r=>t({...e,items:e.items.map(e=>e.id===n.id?{...e,title:r.target.value}:e)})}),(0,G.jsx)(`input`,{"aria-label":`Plan detail`,className:K(Y,`col-span-2`),value:n.detail,maxLength:80,onChange:r=>t({...e,items:e.items.map(e=>e.id===n.id?{...e,detail:r.target.value}:e)})})]},n.id))});case`table`:return(0,G.jsxs)(`div`,{className:`space-y-3`,children:[(0,G.jsx)(J,{label:`Title`,children:(0,G.jsx)(`input`,{className:Y,value:e.title,maxLength:40,onChange:n=>t({...e,title:n.target.value})})}),(0,G.jsx)(J,{label:`Columns, separated by commas`,children:(0,G.jsx)(`input`,{className:Y,value:e.columns.join(`, `),onChange:n=>{let r=n.target.value.split(`,`).map(e=>e.trim()).filter(Boolean).slice(0,4);r.length<2||t({...e,columns:r,rows:e.rows.map(e=>r.map((t,n)=>e[n]??`—`))})}})}),(0,G.jsx)(J,{label:`Rows, cells separated by |`,children:(0,G.jsx)(`textarea`,{className:K(Y,`min-h-28 py-2 font-mono text-sm`),value:e.rows.map(e=>e.join(` | `)).join(`
`),onChange:n=>{let r=n.target.value.split(`
`).filter(e=>e.trim()).slice(0,8).map(t=>{let n=t.split(`|`).map(e=>e.trim());return e.columns.map((e,t)=>(n[t]??`—`).slice(0,40))});r.length&&t({...e,rows:r})}})})]});default:return e}}function Ke(e,t,n){return e.map(e=>e.id===t?{...e,...n}:e)}function Q({title:e,onTitle:t,onAdd:n,children:r}){return(0,G.jsxs)(`div`,{className:`space-y-3`,children:[(0,G.jsx)(J,{label:`Title`,children:(0,G.jsx)(`input`,{className:Y,value:e,maxLength:40,onChange:e=>t(e.target.value)})}),r,(0,G.jsx)(`button`,{type:`button`,className:`min-h-11 px-1 text-sm text-mute`,onClick:n,children:`Add another`})]})}function qe({primary:e,secondary:t,primaryLabel:n,secondaryLabel:r,onPrimary:i,onSecondary:a,onRemove:o,canRemove:s}){return(0,G.jsxs)(`div`,{className:`flex items-start gap-2`,children:[(0,G.jsxs)(`div`,{className:`min-w-0 flex-1 space-y-2`,children:[(0,G.jsx)(`input`,{"aria-label":n,className:Y,value:e,maxLength:60,onChange:e=>i(e.target.value)}),(0,G.jsx)(`input`,{"aria-label":r,className:Y,value:t,maxLength:48,onChange:e=>a(e.target.value)})]}),(0,G.jsx)(`button`,{type:`button`,"aria-label":`Remove ${n.toLowerCase()}`,disabled:!s,onClick:o,className:`grid size-11 shrink-0 place-items-center text-mute disabled:opacity-30`,children:(0,G.jsx)(x,{className:`size-4`})})]})}var Je=`
:root { color-scheme: light; }
* { box-sizing: border-box; }
html, body { margin: 0; min-height: 100%; }
body { background: #1c1915; color: #f4efe6; }
button, input { font: inherit; color: inherit; }
button { cursor: pointer; }
button:focus-visible, input:focus-visible { outline: 2px solid var(--p-accent); outline-offset: 2px; }
.proof {
  min-height: 100%;
  background: var(--p-paper, #1c1915);
  color: var(--p-ink, #f4efe6);
  font-family: Georgia, serif;
}
.proof[data-font="serif"] { font-family: "Fraunces", Georgia, serif; }
.proof[data-font="sans"] { font-family: "Outfit", ui-sans-serif, system-ui, sans-serif; }
.proof[data-font="mono"] { font-family: ui-monospace, monospace; }
.proof[data-palette="night"] { color-scheme: dark; }
.proof-wait {
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-items: center;
  color: #a89884;
  font-family: "Outfit", ui-sans-serif, system-ui, sans-serif;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  font-size: 0.75rem;
}
.proof-head { display: flex; gap: 12px; align-items: center; padding: 22px 20px 6px; }
.proof-mark {
  width: 44px; height: 44px; display: grid; place-items: center; flex: none;
  background: var(--p-accent); color: var(--p-on);
  border-radius: var(--p-radius);
  font-weight: 620; letter-spacing: -0.04em; font-size: 1.15rem;
}
.proof-name { margin: 0; font-size: 1.2rem; line-height: 1.15; letter-spacing: -0.03em; font-weight: 620; }
.proof-tag { margin: 3px 0 0; color: var(--p-mute); font-size: 0.9rem; line-height: 1.4; }
.proof-nav { display: flex; gap: 8px; padding: 12px 16px 0; overflow-x: auto; }
.proof-nav button {
  border: 1px solid var(--p-line);
  background: transparent;
  border-radius: 999px;
  padding: 0 14px;
  min-height: 44px;
  font-size: 0.9rem;
  white-space: nowrap;
}
.proof-nav button[aria-current="page"] {
  background: var(--p-ink);
  color: var(--p-paper);
  border-color: var(--p-ink);
}
.proof-main { display: flex; flex-direction: column; gap: 12px; padding: 14px 16px 28px; }
.proof-block {
  background: var(--p-lift);
  border: 1px solid var(--p-line);
  border-radius: var(--p-radius);
  padding: 16px;
  text-align: left;
}
.proof-block.is-selected { outline: 2px solid var(--p-accent); outline-offset: 3px; }
.proof-hero { background: transparent; border-color: transparent; padding: 6px 4px 2px; }
.proof-kicker {
  margin: 0;
  font-size: 0.72rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--p-accent);
  font-weight: 600;
}
.proof-hero h2 {
  margin: 8px 0;
  font-size: 2rem;
  line-height: 1.02;
  letter-spacing: -0.03em;
  font-weight: 620;
  text-wrap: balance;
}
.proof-hero p { margin: 0; color: var(--p-mute); line-height: 1.5; text-wrap: pretty; }
.proof-cta, .proof-add-btn {
  margin-top: 14px;
  background: var(--p-accent);
  color: var(--p-on);
  border: none;
  border-radius: var(--p-radius);
  min-height: 44px;
  padding: 0 16px;
  font-weight: 600;
}
.proof-add-btn { margin-top: 0; }
.proof-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(92px, 1fr));
  gap: 8px;
  background: transparent;
  border: none;
  padding: 0;
}
.proof-stat {
  background: var(--p-lift);
  border: 1px solid var(--p-line);
  border-radius: var(--p-radius);
  padding: 12px;
}
.proof-stat b {
  display: block;
  font-size: 1.35rem;
  letter-spacing: -0.03em;
  font-variant-numeric: tabular-nums;
  font-weight: 620;
}
.proof-stat span, .proof-hint, .proof-meta { color: var(--p-mute); }
.proof-stat span { display: block; font-size: 0.78rem; }
.proof-hint { margin: 0 0 8px; font-size: 0.8rem; }
.proof h3 { margin: 0 0 8px; font-size: 1rem; letter-spacing: -0.02em; }
.proof-row {
  display: flex;
  gap: 10px;
  align-items: flex-start;
  width: 100%;
  padding: 10px 0;
  border: none;
  border-top: 1px solid var(--p-line);
  background: transparent;
  text-align: left;
  min-height: 44px;
}
.proof-check {
  width: 22px; height: 22px; margin-top: 1px; border-radius: 6px; flex: none;
  border: 1.5px solid var(--p-mute); background: transparent; display: grid; place-items: center;
}
.proof-check[data-on="true"] { background: var(--p-accent); border-color: var(--p-accent); }
.proof-check[data-on="true"]::after {
  content: "";
  width: 5px; height: 9px;
  border: solid var(--p-on);
  border-width: 0 2px 2px 0;
  transform: rotate(45deg) translate(-1px, -1px);
}
.proof-row[data-on="true"] .proof-item-title { text-decoration: line-through; color: var(--p-mute); }
.proof-item-title { display: block; font-weight: 600; }
.proof-meta { display: block; font-size: 0.8rem; }
.proof-add { display: flex; gap: 8px; margin-top: 10px; }
.proof-add input {
  flex: 1; min-height: 44px; min-width: 0;
  border-radius: var(--p-radius);
  border: 1px solid var(--p-line);
  background: var(--p-paper);
  padding: 0 12px;
}
.proof-board { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 8px; }
.proof-col {
  background: color-mix(in srgb, var(--p-ink) 5%, var(--p-paper));
  border-radius: max(4px, calc(var(--p-radius) - 6px));
  padding: 8px;
  min-height: 108px;
}
.proof-col h4 {
  margin: 2px 4px 0;
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--p-mute);
}
.proof-card {
  display: block;
  width: 100%;
  margin-top: 8px;
  background: var(--p-lift);
  border: 1px solid var(--p-line);
  border-radius: 10px;
  padding: 10px;
  text-align: left;
  min-height: 44px;
}
.proof-piece b, .proof-card b { display: block; font-weight: 600; }
.proof-empty { margin: 12px 4px; font-size: 0.8rem; color: var(--p-mute); }
.proof-chips { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 10px; }
.proof-chip {
  border: 1px solid var(--p-line);
  background: transparent;
  border-radius: 999px;
  padding: 0 12px;
  min-height: 40px;
  font-size: 0.82rem;
}
.proof-chip[data-on="true"] { background: var(--p-ink); color: var(--p-paper); border-color: var(--p-ink); }
.proof-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.proof-piece {
  text-align: left;
  background: var(--p-paper);
  border: 1px solid var(--p-line);
  border-radius: max(8px, calc(var(--p-radius) - 4px));
  padding: 12px;
  min-height: 92px;
}
.proof-piece[data-on="true"] { outline: 2px solid var(--p-accent); outline-offset: 1px; }
.proof-tagchip {
  display: inline-block;
  margin-bottom: 6px;
  font-size: 0.68rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--p-accent);
  font-weight: 600;
}
.proof-note {
  width: 100%;
  text-align: left;
  border: none;
  border-top: 1px solid var(--p-line);
  background: transparent;
  padding: 12px 0;
  min-height: 44px;
}
.proof-note p { margin: 6px 0 0; color: var(--p-mute); line-height: 1.45; }
.proof-when {
  color: var(--p-accent);
  font-variant-numeric: tabular-nums;
  font-size: 0.82rem;
  min-width: 3.2rem;
  font-weight: 600;
}
.proof-slot {
  display: flex;
  gap: 12px;
  width: 100%;
  text-align: left;
  border: none;
  border-top: 1px solid var(--p-line);
  background: transparent;
  padding: 10px 0;
  min-height: 44px;
}
.proof-slot[data-on="true"] { background: color-mix(in srgb, var(--p-accent) 12%, transparent); }
.proof-table-wrap { overflow-x: auto; }
table { width: 100%; border-collapse: collapse; font-size: 0.9rem; }
th {
  text-align: left;
  color: var(--p-mute);
  font-weight: 600;
  font-size: 0.72rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  padding: 4px;
}
td { padding: 10px 4px; border-top: 1px solid var(--p-line); vertical-align: top; }
.proof[data-density="compact"] .proof-main { gap: 8px; padding-top: 10px; }
.proof[data-density="compact"] .proof-hero h2 { font-size: 1.7rem; }
.proof[data-device="desk"] .proof-head, .proof[data-device="desk"] .proof-main { padding-left: 28px; padding-right: 28px; }
.proof[data-device="desk"] .proof-hero h2 { font-size: 2.7rem; }
.proof[data-device="desk"] .proof-grid { grid-template-columns: repeat(3, 1fr); }
.proof[data-device="desk"] .proof-nav { padding-left: 24px; }
@media (max-width: 420px) {
  .proof-grid { grid-template-columns: 1fr; }
}
`,Ye=`
function start(BOOT) {
  var root = document.getElementById("app");
  var spec = null;
  var currentKey = "";
  var stamp = 0;
  var screenIndex = 0;
  var tag = "All";
  var openNote = 0;
  var focusSlot = -1;
  var picked = "";
  var selected = "";

  function keyOf(value) {
    if (!value) return "";
    var copy = JSON.parse(JSON.stringify(value));
    delete copy.revised;
    return JSON.stringify(copy);
  }

  function paletteOf(id) {
    var list = BOOT.palettes;
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return list[0];
  }

  function post(msg) {
    if (window.parent && window.parent !== window) {
      var payload = { source: "folio-child" };
      for (var key in msg) payload[key] = msg[key];
      window.parent.postMessage(payload, "*");
    }
  }

  function applyTheme(next) {
    var tone = paletteOf(next.theme.palette);
    var style = root.style;
    style.setProperty("--p-paper", tone.paper);
    style.setProperty("--p-ink", tone.ink);
    style.setProperty("--p-accent", tone.accent);
    style.setProperty("--p-on", tone.onAccent);
    style.setProperty("--p-mute", tone.mute);
    style.setProperty("--p-line", tone.line);
    style.setProperty("--p-lift", tone.lift);
    style.setProperty("--p-radius", BOOT.radius[next.theme.radius] || "14px");
    root.dataset.font = next.theme.font;
    root.dataset.density = next.theme.density;
    root.dataset.palette = next.theme.palette;
    document.body.style.background = tone.paper;
    if (next.name) document.title = next.name;
  }

  function h(tag, props, kids) {
    var node = document.createElement(tag);
    props = props || {};
    Object.keys(props).forEach(function (key) {
      var value = props[key];
      if (value == null || value === false) return;
      if (key === "class") node.className = value;
      else if (typeof value === "function") node.addEventListener(key, value);
      else node.setAttribute(key, String(value));
    });
    (kids || []).forEach(function (kid) {
      if (kid == null || kid === false) return;
      node.append(kid instanceof Node ? kid : document.createTextNode(String(kid)));
    });
    return node;
  }

  function screen() {
    return spec.screens[Math.min(screenIndex, spec.screens.length - 1)];
  }

  function findBlock(id) {
    var blocks = screen().blocks;
    for (var i = 0; i < blocks.length; i++) if (blocks[i].id === id) return blocks[i];
    return null;
  }

  function paintSelection() {
    var nodes = root.querySelectorAll("[data-block]");
    for (var i = 0; i < nodes.length; i++) {
      nodes[i].classList.toggle("is-selected", nodes[i].getAttribute("data-block") === selected);
    }
  }

  function commit() {
    stamp += 1;
    currentKey = keyOf(spec);
    render();
    post({ event: "change", spec: spec, stamp: stamp });
  }

  function accept(data) {
    if (!data || data.source !== "folio-parent" || !data.spec) return;
    var next = data.spec;
    var switched = !spec || spec.id !== next.id;
    if (!switched && typeof data.stamp === "number" && data.stamp < stamp) return;
    if (switched) stamp = data.stamp || 0;
    if (data.device) root.dataset.device = data.device;
    selected = data.selectedBlockId || "";
    applyTheme(next);
    var key = keyOf(next);
    spec = next;
    if (switched || key !== currentKey) {
      currentKey = key;
      if (screenIndex >= spec.screens.length) screenIndex = 0;
      tag = "All";
      render();
    } else {
      paintSelection();
    }
  }

  window.addEventListener("message", function (event) { accept(event.data); });

  function go(index) {
    screenIndex = index;
    tag = "All";
    openNote = 0;
    focusSlot = -1;
    picked = "";
    render();
  }

  function wrap(block, className, kids) {
    return h("section", {
      class: "proof-block " + className + (selected === block.id ? " is-selected" : ""),
      "data-block": block.id,
      click: function (event) {
        var target = event.target;
        if (target.closest && target.closest("button, input, textarea, a, select, label, form")) return;
        post({ event: "select", blockId: block.id, screenId: screen().id });
      }
    }, kids);
  }

  function renderHero(block) {
    return wrap(block, "proof-hero", [
      h("p", { class: "proof-kicker" }, [block.eyebrow]),
      h("h2", null, [block.title]),
      h("p", null, [block.body]),
      h("button", {
        type: "button",
        class: "proof-cta",
        click: function () {
          if (spec.screens.length > 1) go((screenIndex + 1) % spec.screens.length);
          else {
            var next = root.querySelectorAll(".proof-block")[1];
            if (next && next.scrollIntoView) next.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }
      }, [block.cta])
    ]);
  }

  function renderStats(block) {
    return wrap(block, "proof-stats", block.items.map(function (item) {
      return h("div", { class: "proof-stat" }, [
        h("b", null, [item.value]),
        h("span", null, [item.hint ? item.label + " · " + item.hint : item.label])
      ]);
    }));
  }

  function renderChecklist(block) {
    var rows = block.items.map(function (item, index) {
      return h("button", {
        type: "button",
        class: "proof-row",
        "data-on": item.done ? "true" : "false",
        "aria-pressed": item.done ? "true" : "false",
        click: function () {
          var live = findBlock(block.id);
          live.items[index].done = !live.items[index].done;
          commit();
        }
      }, [
        h("span", { class: "proof-check", "data-on": item.done ? "true" : "false", "aria-hidden": "true" }),
        h("span", null, [
          h("span", { class: "proof-item-title" }, [item.title]),
          item.meta ? h("span", { class: "proof-meta" }, [item.meta]) : null
        ])
      ]);
    });
    return wrap(block, "", [
      h("h3", null, [block.title]),
      h("div", null, rows),
      h("form", {
        class: "proof-add",
        submit: function (event) {
          event.preventDefault();
          var input = event.target.querySelector("input");
          var title = input.value.trim();
          if (!title) return;
          var live = findBlock(block.id);
          live.items.push({
            id: "i-" + Math.random().toString(36).slice(2, 8),
            title: title.slice(0, 60),
            meta: "Added just now",
            done: false
          });
          if (live.items.length > 8) live.items.shift();
          commit();
        }
      }, [
        h("input", { type: "text", maxlength: "60", placeholder: "Add an item", "aria-label": "New item" }),
        h("button", { class: "proof-add-btn", type: "submit" }, ["Add"])
      ])
    ]);
  }

  function renderBoard(block) {
    return wrap(block, "", [
      h("h3", null, [block.title]),
      h("p", { class: "proof-hint" }, ["Tap a card to send it forward."]),
      h("div", { class: "proof-board" }, block.columns.map(function (column, colIndex) {
        var cards = column.cards.map(function (card, cardIndex) {
          return h("button", {
            type: "button",
            class: "proof-card",
            click: function () {
              var live = findBlock(block.id);
              var from = live.columns[colIndex];
              var moving = from.cards.splice(cardIndex, 1)[0];
              var dest = live.columns[(colIndex + 1) % live.columns.length];
              dest.cards.push(moving);
              commit();
            }
          }, [
            h("b", null, [card.title]),
            card.meta ? h("span", { class: "proof-meta" }, [card.meta]) : null
          ]);
        });
        return h("div", { class: "proof-col" }, [
          h("h4", null, [column.title]),
          cards.length ? h("div", null, cards) : h("p", { class: "proof-empty" }, ["Empty"])
        ]);
      }))
    ]);
  }

  function renderCatalog(block) {
    var tags = ["All"];
    block.items.forEach(function (item) {
      if (tags.indexOf(item.tag) === -1) tags.push(item.tag);
    });
    if (tags.indexOf(tag) === -1) tag = "All";
    var visible = block.items.filter(function (item) { return tag === "All" || item.tag === tag; });
    return wrap(block, "", [
      h("h3", null, [block.title]),
      h("div", { class: "proof-chips" }, tags.map(function (name) {
        return h("button", {
          type: "button",
          class: "proof-chip",
          "data-on": tag === name ? "true" : "false",
          click: function () { tag = name; render(); }
        }, [name]);
      })),
      visible.length
        ? h("div", { class: "proof-grid" }, visible.map(function (item) {
            return h("button", {
              type: "button",
              class: "proof-piece",
              "data-on": picked === item.id ? "true" : "false",
              click: function () { picked = picked === item.id ? "" : item.id; render(); }
            }, [
              h("span", { class: "proof-tagchip" }, [item.tag]),
              h("b", null, [item.title]),
              item.meta ? h("span", { class: "proof-meta" }, [item.meta]) : null
            ]);
          }))
        : h("p", { class: "proof-hint" }, ["Nothing under that tag."])
    ]);
  }

  function renderNotes(block) {
    return wrap(block, "", [
      h("h3", null, [block.title]),
      h("div", null, block.items.map(function (item, index) {
        var open = openNote === index;
        return h("button", {
          type: "button",
          class: "proof-note",
          "aria-expanded": open ? "true" : "false",
          click: function () { openNote = open ? -1 : index; render(); }
        }, [
          h("b", null, [item.title]),
          open ? h("p", null, [item.body]) : null
        ]);
      }))
    ]);
  }

  function renderSchedule(block) {
    return wrap(block, "", [
      h("h3", null, [block.title]),
      h("div", null, block.items.map(function (item, index) {
        return h("button", {
          type: "button",
          class: "proof-slot",
          "data-on": focusSlot === index ? "true" : "false",
          click: function () { focusSlot = focusSlot === index ? -1 : index; render(); }
        }, [
          h("span", { class: "proof-when" }, [item.when]),
          h("span", null, [
            h("span", { class: "proof-item-title" }, [item.title]),
            item.detail ? h("span", { class: "proof-meta" }, [item.detail]) : null
          ])
        ]);
      }))
    ]);
  }

  function renderTable(block) {
    return wrap(block, "", [
      h("h3", null, [block.title]),
      h("div", { class: "proof-table-wrap" }, [
        h("table", null, [
          h("thead", null, [h("tr", null, block.columns.map(function (column) { return h("th", null, [column]); }))]),
          h("tbody", null, block.rows.map(function (row) {
            return h("tr", null, row.map(function (cell) { return h("td", null, [cell]); }));
          }))
        ])
      ])
    ]);
  }

  function renderBlock(block) {
    if (block.type === "hero") return renderHero(block);
    if (block.type === "stats") return renderStats(block);
    if (block.type === "checklist") return renderChecklist(block);
    if (block.type === "board") return renderBoard(block);
    if (block.type === "catalog") return renderCatalog(block);
    if (block.type === "notes") return renderNotes(block);
    if (block.type === "schedule") return renderSchedule(block);
    return renderTable(block);
  }

  function render() {
    if (!spec) return;
    var active = screen();
    var mark = (spec.name || "F").trim().charAt(0).toUpperCase() || "F";
    var parts = [
      h("header", { class: "proof-head" }, [
        h("div", { class: "proof-mark", "aria-hidden": "true" }, [mark]),
        h("div", null, [
          h("h1", { class: "proof-name" }, [spec.name]),
          h("p", { class: "proof-tag" }, [spec.tagline])
        ])
      ])
    ];
    if (spec.screens.length > 1) {
      parts.push(h("nav", { class: "proof-nav", "aria-label": "Screens" }, spec.screens.map(function (item, index) {
        return h("button", {
          type: "button",
          "aria-current": index === screenIndex ? "page" : "false",
          click: function () { go(index); }
        }, [item.label]);
      })));
    }
    parts.push(h("main", { class: "proof-main" }, active.blocks.map(renderBlock)));
    root.replaceChildren.apply(root, parts);
  }

  if (BOOT.mode === "embed" && BOOT.spec) {
    spec = BOOT.spec;
    currentKey = keyOf(spec);
    applyTheme(spec);
    var fit = function () {
      root.dataset.device = window.innerWidth < 760 ? "phone" : "desk";
    };
    fit();
    window.addEventListener("resize", fit);
    render();
  } else {
    post({ event: "ready" });
  }
}
`;function Xe(e,t){let n=JSON.stringify({mode:e,spec:t??null,palettes:w,radius:T}).replace(/</g,`\\u003c`);return`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${Ze(t?.name??`Folio proof`)}</title>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,620&family=Outfit:wght@400;500;600&display=swap" />
<style>${Je}</style>
</head>
<body>
<div id="app" class="proof" data-device="phone" data-font="serif" data-density="cozy">
<p class="proof-wait">Waiting for a proof</p>
</div>
<script>
${Ye}
start(${n});
<\/script>
</body>
</html>
`}function Ze(e){let t={"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`};return e.replace(/[&<>"']/g,e=>t[e]??e)}function Qe(){return Xe(`studio`)}function $e(e){return Xe(`embed`,e)}function et(e){let t=re(e.theme.palette);return[`# ${e.name}`,``,e.tagline,``,`Composed in Folio — ${F(e.source)}.`,``,`## Brief`,``,e.brief||`(no brief recorded)`,``,`## Run`,``,"Open `index.html` in a browser. It is the whole app: no install, no build, no server.",``,`## Files`,``,"- `index.html` — self-contained app","- `spec.json` — name, screens, copy, and theme","- `README.md` — this note",``,`## Theme`,``,`${t.name} · ${e.theme.font} · ${e.theme.radius} corners · ${e.theme.density}`,``,"Change copy in the Folio editor and export again, or edit `spec.json` and rebuild the page from it.",``].join(`
`)}function tt(e){return[{path:`README.md`,contents:et(e)},{path:`index.html`,contents:$e(e)},{path:`spec.json`,contents:`${JSON.stringify(e,null,2)}\n`}]}function nt(e){return _e(e.name)}function rt({spec:e,device:t,selectedBlockId:n,onChange:r,onSelect:i}){let a=(0,C.useRef)(null),o=(0,C.useRef)(0),s=(0,C.useRef)(e),c=(0,C.useRef)(t),l=(0,C.useRef)(n),u=(0,C.useRef)(r),d=(0,C.useRef)(i);s.current=e,c.current=t,l.current=n,u.current=r,d.current=i;let f=(0,C.useMemo)(()=>Qe(),[]),p=(0,C.useCallback)(()=>{a.current?.contentWindow?.postMessage({source:`folio-parent`,spec:s.current,device:c.current,selectedBlockId:l.current??``,stamp:o.current},`*`)},[]);return(0,C.useEffect)(()=>{function e(e){if(e.source!==a.current?.contentWindow)return;let t=e.data;t&&t.source===`folio-child`&&(t.event===`ready`&&p(),t.event===`change`&&t.spec&&(o.current=typeof t.stamp==`number`?t.stamp:o.current,u.current(t.spec)),t.event===`select`&&t.screenId&&t.blockId&&d.current(t.screenId,t.blockId))}return window.addEventListener(`message`,e),()=>window.removeEventListener(`message`,e)},[p]),(0,C.useEffect)(()=>{p()},[e,t,n,p]),(0,G.jsx)(`iframe`,{ref:a,title:`${e.name} preview`,className:`proof-frame w-full border-0 bg-ink`,sandbox:`allow-scripts allow-same-origin`,srcDoc:f,onLoad:p})}var it=new Uint32Array(256);for(let e=0;e<256;e+=1){let t=e;for(let e=0;e<8;e+=1)t=t&1?3988292384^t>>>1:t>>>1;it[e]=t>>>0}function at(e){let t=4294967295;for(let n=0;n<e.length;n+=1)t=it[(t^e[n])&255]^t>>>8;return(t^4294967295)>>>0}function ot(e){return{time:(e.getHours()&31)<<11|(e.getMinutes()&63)<<5|e.getSeconds()>>1&31,day:(e.getFullYear()-1980&127)<<9|(e.getMonth()+1&15)<<5|e.getDate()&31}}function st(e){let t=new TextEncoder,n=ot(new Date),r=[],i=[],a=0;for(let o of e){let e=t.encode(o.path),s=t.encode(o.contents),c=at(s),l=new Uint8Array(30+e.length+s.length),u=new DataView(l.buffer);u.setUint32(0,67324752,!0),u.setUint16(4,20,!0),u.setUint16(8,0,!0),u.setUint16(10,n.time,!0),u.setUint16(12,n.day,!0),u.setUint32(14,c,!0),u.setUint32(18,s.length,!0),u.setUint32(22,s.length,!0),u.setUint16(26,e.length,!0),l.set(e,30),l.set(s,30+e.length),r.push(l);let d=new Uint8Array(46+e.length),f=new DataView(d.buffer);f.setUint32(0,33639248,!0),f.setUint16(4,20,!0),f.setUint16(6,20,!0),f.setUint16(12,n.time,!0),f.setUint16(14,n.day,!0),f.setUint32(16,c,!0),f.setUint32(20,s.length,!0),f.setUint32(24,s.length,!0),f.setUint16(28,e.length,!0),f.setUint32(42,a,!0),d.set(e,46),i.push(d),a+=l.length}let o=i.reduce((e,t)=>e+t.length,0),s=new Uint8Array(22),c=new DataView(s.buffer);c.setUint32(0,101010256,!0),c.setUint16(8,e.length,!0),c.setUint16(10,e.length,!0),c.setUint32(12,o,!0),c.setUint32(16,a,!0);let l=a+o+s.length,u=new Uint8Array(l),d=0;for(let e of r)u.set(e,d),d+=e.length;for(let e of i)u.set(e,d),d+=e.length;return u.set(s,d),u}function ct({spec:e}){let t=(0,C.useMemo)(()=>tt(e),[e]),[n,r]=(0,C.useState)(t[0]?.path??`index.html`),i=t.find(e=>e.path===n)??t[0],[a,o]=(0,C.useState)(!1);async function s(e){await dt(e.contents)&&(o(!0),window.setTimeout(()=>o(!1),1600))}function c(e,t){ft(e.path.split(`/`).pop()??e.path,new Blob([e.contents],{type:t}))}function l(){let n=st(t);ft(`${nt(e)}.zip`,new Blob([ut(n)],{type:`application/zip`}))}return(0,G.jsxs)(`div`,{className:`flex h-full min-h-0 flex-col`,children:[(0,G.jsxs)(`div`,{className:`border-b border-line px-4 py-4`,children:[(0,G.jsx)(`h2`,{className:`text-xs uppercase tracking-widest text-mute`,children:`Source`}),(0,G.jsx)(`p`,{className:`mt-2 text-sm text-pretty text-mute`,children:`The preview is this file. Export it and open it anywhere — no Folio required.`}),(0,G.jsxs)(`div`,{className:`mt-3 flex flex-wrap gap-2`,children:[(0,G.jsxs)(q,{tone:`quiet`,onClick:()=>i&&void s(i),children:[a?(0,G.jsx)(m,{className:`size-4`,"aria-hidden":`true`}):(0,G.jsx)(ee,{className:`size-4`,"aria-hidden":`true`}),a?`Copied`:`Copy`]}),(0,G.jsxs)(q,{tone:`ghost`,onClick:()=>i&&c(i,i.path.endsWith(`.html`)?`text/html`:`text/plain`),children:[(0,G.jsx)(_,{className:`size-4`,"aria-hidden":`true`}),`File`]}),(0,G.jsxs)(q,{onClick:l,children:[(0,G.jsx)(_,{className:`size-4`,"aria-hidden":`true`}),`Zip`]})]})]}),(0,G.jsx)(`div`,{className:`flex gap-1 overflow-x-auto border-b border-line px-2 py-2`,role:`tablist`,"aria-label":`Project files`,children:t.map(e=>(0,G.jsxs)(`button`,{type:`button`,role:`tab`,"aria-selected":e.path===i?.path,className:K(`min-h-11 shrink-0 rounded-lg px-3 text-sm`,e.path===i?.path?`bg-paper text-ink`:`text-mute`),onClick:()=>{r(e.path),o(!1)},children:[e.path,(0,G.jsx)(`span`,{className:`ml-2 tabular-nums text-xs opacity-70`,children:lt(e.contents.length)})]},e.path))}),(0,G.jsx)(`pre`,{className:`min-h-0 min-w-0 flex-1 overflow-auto p-4 text-xs leading-relaxed text-paper-dim`,children:(0,G.jsx)(`code`,{children:i?.contents})})]})}function lt(e){return e<1024?`${e} B`:`${(e/1024).toFixed(1)} KB`}function ut(e){return e.buffer.slice(e.byteOffset,e.byteOffset+e.byteLength)}async function dt(e){try{return await navigator.clipboard.writeText(e),!0}catch{let t=document.createElement(`textarea`);t.value=e,t.setAttribute(`readonly`,`true`),t.style.position=`fixed`,t.style.left=`-9999px`,document.body.append(t),t.select();let n=document.execCommand(`copy`);return t.remove(),n}}function ft(e,t){let n=URL.createObjectURL(t),r=document.createElement(`a`);r.href=n,r.download=e,document.body.append(r),r.click(),r.remove(),URL.revokeObjectURL(n)}var pt=[{id:`proof`,label:`Preview`},{id:`edit`,label:`Shape`},{id:`code`,label:`Source`}];function mt({spec:e,device:t,panel:n,screenId:r,blockId:i,notice:a,savedCount:o,onDevice:s,onPanel:c,onScreen:l,onBlock:u,onChange:d,onNew:p,onOpenShelf:m}){let h=e.screens.find(e=>e.id===r)??e.screens[0],g=h.blocks.find(e=>e.id===i)??h.blocks[0];return(0,G.jsxs)(`div`,{className:`flex h-dvh flex-col`,children:[(0,G.jsxs)(`header`,{className:`flex shrink-0 items-center gap-2 border-b border-line px-3 sm:px-4`,children:[(0,G.jsx)(`p`,{className:`font-display text-xl tracking-tight`,children:`Folio`}),(0,G.jsx)(`p`,{className:`hidden min-w-0 truncate text-sm text-mute sm:block`,children:e.name}),(0,G.jsxs)(`div`,{className:`ml-auto flex items-center`,children:[(0,G.jsxs)(`button`,{type:`button`,className:`inline-flex min-h-11 items-center gap-2 px-2 text-sm`,"aria-label":`Saved proofs, ${o}`,onClick:m,children:[(0,G.jsx)(f,{className:`size-4`,"aria-hidden":`true`}),(0,G.jsx)(`span`,{children:`Saved`}),(0,G.jsx)(`span`,{className:`tabular-nums text-mute`,children:o})]}),(0,G.jsxs)(`button`,{type:`button`,className:`inline-flex min-h-11 items-center gap-1 px-2 text-sm`,onClick:p,children:[(0,G.jsx)(y,{className:`size-4`,"aria-hidden":`true`}),`New`]})]})]}),(0,G.jsx)(`div`,{className:`flex gap-1 px-3 py-2 xl:hidden`,role:`tablist`,"aria-label":`Studio`,children:pt.map(e=>(0,G.jsx)(`button`,{type:`button`,role:`tab`,"aria-selected":n===e.id,className:K(`min-h-11 flex-1 rounded-lg text-sm`,n===e.id?`bg-paper text-ink`:`text-mute`),onClick:()=>c(e.id),children:e.label},e.id))}),a?(0,G.jsx)(`p`,{className:`mx-3 mb-1 rounded-card border border-line bg-panel px-3 py-2 text-sm text-paper-dim`,children:a}):null,(0,G.jsxs)(`div`,{className:`grid min-h-0 min-w-0 flex-1 xl:grid-cols-[20rem_minmax(0,1fr)_22rem]`,children:[(0,G.jsx)(`section`,{className:K(`min-h-0 min-w-0 overflow-y-auto border-line xl:border-r`,n===`edit`?`block`:`hidden xl:block`),children:(0,G.jsx)(We,{spec:e,screenId:h.id,blockId:g?.id??null,onScreen:l,onBlock:u,onChange:d})}),(0,G.jsxs)(`section`,{className:K(`min-h-0 min-w-0 flex-col overflow-y-auto bg-ink-2`,n===`proof`?`flex`:`hidden xl:flex`),children:[(0,G.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2 px-4 pt-4`,children:[(0,G.jsx)(`p`,{className:`text-xs uppercase tracking-widest text-mute`,children:`Live preview`}),(0,G.jsxs)(`p`,{className:`text-sm text-mute`,children:[F(e.source),e.revised>0?(0,G.jsxs)(G.Fragment,{children:[` `,`· `,(0,G.jsx)(`span`,{className:`tabular-nums`,children:e.revised}),` `,e.revised===1?`edit`:`edits`]}):null]}),(0,G.jsxs)(`div`,{className:`ml-auto flex rounded-lg border border-line p-1`,children:[(0,G.jsx)(ht,{label:`Phone preview`,pressed:t===`phone`,onClick:()=>s(`phone`),children:(0,G.jsx)(b,{className:`size-4`})}),(0,G.jsx)(ht,{label:`Desk preview`,pressed:t===`desk`,onClick:()=>s(`desk`),children:(0,G.jsx)(v,{className:`size-4`})})]})]}),(0,G.jsx)(`div`,{className:`p-4`,children:(0,G.jsx)(`div`,{className:K(`overflow-hidden rounded-card shadow-lift`,t===`phone`?`mx-auto max-w-sm`:`mx-auto max-w-5xl`),children:(0,G.jsx)(rt,{spec:e,device:t,selectedBlockId:g?.id??null,onChange:d,onSelect:(e,t)=>{l(e),u(t)}})})})]}),(0,G.jsx)(`section`,{className:K(`min-h-0 min-w-0 border-line xl:border-l`,n===`code`?`flex flex-col`:`hidden xl:flex xl:flex-col`),children:(0,G.jsx)(ct,{spec:e})})]})]})}function ht({label:e,pressed:t,onClick:n,children:r}){return(0,G.jsx)(`button`,{type:`button`,"aria-label":e,"aria-pressed":t,onClick:n,className:K(`grid size-11 place-items-center rounded-md`,t?`bg-paper text-ink`:`text-mute`),children:r})}var $=`folio.v1`;function gt(){try{let e=localStorage.getItem($);if(!e)return null;let t=JSON.parse(e);return!t||!Array.isArray(t.shelf)?null:{current:t.current??null,shelf:t.shelf.slice(0,16)}}catch{return null}}function _t(e,t){return[{savedAt:Date.now(),spec:t},...e.filter(e=>e.spec.id!==t.id)].slice(0,16)}function vt(){let[e,t]=(0,C.useState)(!1),[n,r]=(0,C.useState)(`compose`),[i,a]=(0,C.useState)(``),[o,s]=(0,C.useState)(null),[c,l]=(0,C.useState)([]),[u,d]=(0,C.useState)(!1),[f,p]=(0,C.useState)(null),[m,h]=(0,C.useState)(null),[g,ee]=(0,C.useState)(`phone`),[_,v]=(0,C.useState)(`proof`),[y,b]=(0,C.useState)(null),[x,S]=(0,C.useState)(null),[te,w]=(0,C.useState)(!1);(0,C.useEffect)(()=>{let e=gt();e&&(l(e.shelf),e.current&&(s(e.current),a(e.current.brief),r(`studio`),b(e.current.screens[0]?.id??null),S(e.current.screens[0]?.blocks[0]?.id??null))),t(!0)},[]),(0,C.useEffect)(()=>{if(!e)return;let t={current:n===`studio`?o:null,shelf:c};localStorage.setItem($,JSON.stringify(t))},[e,n,o,c]),(0,C.useEffect)(()=>{e&&n===`studio`&&o&&l(e=>_t(e,o))},[e,n,o]);function T(e,t){s(e),a(e.brief),r(`studio`),b(e.screens[0]?.id??null),S(e.screens[0]?.blocks[0]?.id??null),v(`proof`),h(t),p(null),w(!1)}function E(e){s(t=>t?{...e,id:t.id,brief:t.brief,source:t.source,revised:t.revised+1}:e)}async function ne(){let e=i.trim();if(e.length<8)p(`Write a little more about the app.`);else{d(!0),p(null);try{let t=await Ae({data:{brief:e}});if(t.ok){T(t.spec,null);return}if(t.code===`unavailable`){T(B(e),`Grok is not available here, so this proof was composed on this device.`);return}p(`${t.error} You can still compose on this device.`)}catch{p(`The composer did not answer. You can still compose on this device.`)}finally{d(!1)}}}function D(){let e=i.trim();e.length<8?p(`Write a little more about the app.`):T(B(e),null)}let O=te?(0,G.jsx)(ze,{items:c,onClose:()=>w(!1),onOpen:e=>T(e,null),onRemove:e=>{l(t=>t.filter(t=>t.spec.id!==e)),o?.id===e&&(s(null),r(`compose`))}}):null;return n===`studio`&&o?(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(mt,{spec:o,device:g,panel:_,screenId:y??o.screens[0].id,blockId:x,notice:m,savedCount:c.filter(e=>e.spec.id!==o.id).length+1,onDevice:ee,onPanel:v,onScreen:b,onBlock:S,onChange:E,onNew:()=>{r(`compose`),h(null)},onOpenShelf:()=>w(!0)}),O]}):(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(Le,{brief:i,busy:u,error:f,savedCount:c.length,onBrief:a,onGenerate:()=>void ne(),onDevice:D,onSpecimen:e=>T(Me(e),null),onOpenShelf:()=>w(!0)}),O]})}var yt=vt;export{yt as component};