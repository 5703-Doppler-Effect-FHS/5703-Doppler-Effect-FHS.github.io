// PARTS SHOP: search store parts and price a build. The part list is in shopdata.js (names, part numbers and prices only).
Object.assign(ICON,{cart:'<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.6 11.5a1.5 1.5 0 0 0 1.5 1.2h8.6a1.5 1.5 0 0 0 1.5-1.2L21 7H6"/>'});
TONE.shop="#0f766e";
const SHOPCART="t5703cart", cartGet=()=>{try{const c=JSON.parse(localStorage.getItem(SHOPCART));if(c&&c.items)return c}catch(e){}return {items:[],ship:{},tax:"",budget:""}};
const cartPut=c=>{try{localStorage.setItem(SHOPCART,JSON.stringify(c))}catch(e){}};
const money=n=>"$"+n.toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2});
const shopVendor=v=>SHOP.vendors[v];
/* ---------- a drawing for each kind of part, chosen from the name ---------- */
const PKINDS=(()=>{const SG=(x,y,r,n,d=3)=>{let p="";for(let i=0;i<n*4;i++){const a=i/(n*4)*Math.PI*2,k=(i%4<2)?r:r-d;p+=(i?"L":"M")+(x+Math.cos(a)*k).toFixed(1)+" "+(y+Math.sin(a)*k).toFixed(1)}return p+"Z"};
const C=(x,y,r,c="")=>`<circle cx="${x}" cy="${y}" r="${r}"${c?` class="${c}"`:""}/>`, R=(x,y,w,h,rx=0,c="")=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"${c?` class="${c}"`:""}/>`, P=(d,c="")=>`<path d="${d}"${c?` class="${c}"`:""}/>`;
// [key, label, name test, drawing]. The first test that matches wins, so the order matters.
return [
 ["kit","Kits",/\bkit\b|\bbundle\b|starter set/i, P("M7 18h34v22H7z","f")+P("M7 18l5-8h24l5 8M7 18h34M18 26h12M18 10v8M30 10v8")],
 ["tool","Tools",/wrench|driver set|screwdriver|\bhex key|allen|crimp|plier|cutter|\btool\b|gauge|drill|\btap set|lubric|grease|loctite|thread ?lock/i, P("M31 8a9 9 0 0 0-8 12L8 35a4 4 0 0 0 5.700 5.700l15-15a9 9 0 0 0 12-11l-6 6-6-2-2-6z","f")],
 ["battery","Battery and power",/battery|charger|power (switch|supply|distribution)|\bfuse/i, R(7,15,31,20,3,"f")+P("M38 21h4v8h-4M14 25h8M18 21v8M27 25h6")],
 ["switch","Switches and lights",/switch|\bled\b|\blight\b|button|indicator/i, C(24,20,10,"f")+P("M19 29v5h10v-5M20 38h8M24 4v3M8 20h3M37 20h3M12 8l2 2M36 8l-2 2")],
 ["cable","Cables and wires",/cable|\bwire\b|lead\b|extension|harness|connector|adapter cord|\bjst\b|\bxt30\b|\busb\b|\bplug\b/i, P("M13 14c22 0 0 20 22 20")+R(5,9,9,10,2,"f")+R(34,29,9,10,2,"f")],
 ["camera","Cameras",/camera|webcam|limelight|vision/i, R(6,14,36,24,4,"f")+P("M16 14l3-5h10l3 5")+C(24,26,8,"b")+C(24,26,3)],
 ["sensor","Sensors",/sensor|encoder|odometry|\bimu\b|pinpoint|potentiometer|limit switch|octoquad/i, R(9,26,30,13,2,"f")+C(18,32,3)+C(30,32,3)+P("M16 20a11 11 0 0 1 16 0M11 14a18 18 0 0 1 26 0")],
 ["brain","Control electronics",/control hub|expansion hub|driver hub|controller|servo hub|power module|programmer|raspberry|gamepad|\bphone\b|computer|driver\b|\bmodule\b|\bboard\b/i, R(10,10,28,28,3,"f")+R(17,17,14,14,1,"b")+P("M16 10V5M24 10V5M32 10V5M16 43v-5M24 43v-5M32 43v-5M10 16H5M10 24H5M10 32H5M43 16h-5M43 24h-5M43 32h-5")],
 ["mount","Mounts and brackets",/mount|bracket|gusset|pillow block|bearing block|clamp(ing)? block|\bangle\b|L-beam|servo stand/i, P("M9 8h11v21h19v11H9z","f")+C(14.500,15,2.500)+C(14.500,34.500,2.500)+C(32,34.500,2.500)],
 ["servo","Servos",/\bservos?\b(?!.*(gear|horn|arm|shaft|spline|hub))/i, R(9,17,28,22,3,"f")+P("M5 22h4M37 22h4")+C(28,13,4,"b")+P("M28 13l-13-5M9 30H4")],
 ["motor","Motors",/\bmotor\b(?!.*\b(pinion|gear)\b)|gear ?motor/i, R(6,14,24,22,4,"f")+P("M30 19h5v12h-5M35 25h8M11 14v22M17 14v22")],
 ["gearbox","Gearboxes",/gearbox|planetary|cartridge/i, R(9,9,30,30,5,"f")+P(SG(24,24,11,8),"b")+C(24,24,3)],
 ["mecanum","Mecanum and omni wheels",/mecanum|omni/i, C(24,24,18,"f")+C(24,24,5)+P("M11 15l8 8M16 9l9 9M26 8l13 13M8 27l13 13M23 30l9 9M30 24l8 8","t")],
 ["wheel","Wheels",/wheel|tire|flywheel|roller|compliant|surgical tubing/i, C(24,24,18,"f")+C(24,24,12,"b")+C(24,24,3)+P("M24 12v9M24 27v9M12 24h9M27 24h9")],
 ["sprocket","Sprockets",/sprocket/i, P(SG(24,24,20,12,6),"f")+C(24,24,6,"b")],
 ["chain","Chain",/\bchain\b|master link/i, R(5,18,19,12,6,"f")+R(24,18,19,12,6,"f")+C(11,24,2.500)+C(24,24,2.500)+C(37,24,2.500)],
 ["pulley","Pulleys",/pulley|sheave/i, C(24,24,18,"f")+C(24,24,13)+C(24,24,4,"b")+P("M24 6v5M24 37v5M6 24h5M37 24h5")],
 ["belt","Belts",/\bbelt\b/i, R(5,13,38,22,11,"f")+R(11,19,26,10,5,"b")+P("M16 13v6M24 13v6M32 13v6M16 29v6M24 29v6M32 29v6")],
 ["gear","Gears",/\bgear\b|pinion|\brack\b|worm/i, P(SG(24,24,20,10,5),"f")+C(24,24,6,"b")],
 ["slide","Slides",/slide|viper|linear (motion|rail|actuator)|lead ?screw|v-guide/i, R(5,27,30,10,2,"f")+R(13,11,30,10,2,"b")+P("M19 21v6M31 21v6")+C(10,32,2)+C(38,16,2)],
 ["bearing","Bearings and bushings",/bearing|bushing/i, C(24,24,18,"f")+C(24,24,8,"b")+[0,1,2,3,4,5,6,7].map(i=>C((24+13*Math.cos(i*Math.PI/4)).toFixed(1),(24+13*Math.sin(i*Math.PI/4)).toFixed(1),2.600)).join("")],
 ["spacer","Spacers and shims",/spacer|shim|washer/i, `<ellipse cx="24" cy="15" rx="13" ry="6" class="f"/>`+P("M11 15v18c0 8 26 8 26 0V15")+`<ellipse cx="24" cy="15" rx="5" ry="2.300"/>`],
 ["standoff","Standoffs",/standoff|hex pillar/i, P("M17 9h14l3 4v22l-3 4H17l-3-4V13z","f")+P("M20 9v30M28 9v30M24 39v5M24 4v5")],
 ["screw","Screws",/screw|\bbolt\b|set ?screw|rivet/i, R(14,6,20,10,3,"f")+P("M20 11h8M19 16v22l5 6 5-6V16M19 22l10 4M19 29l10 4M19 36l8 3")],
 ["nut","Nuts and inserts",/\bnut\b|nuts\b|insert|nutstrip/i, P("M24 5l17 10v18L24 43 7 33V15z","f")+C(24,24,8,"b")],
 ["shaft","Shafts",/shaft|\baxle|\brod\b|hex stock/i, P("M8 34l26-26 6 6-26 26z","f")+P("M8 34v6h6M30 12l6 6M13 29l6 6")],
 ["hub","Hubs, collars and couplers",/\bhub\b|collar|coupler|coupling|\bhorn\b|servo ?arm|adapter/i, C(24,24,18,"f")+C(24,24,6,"b")+C(24,12,2.500)+C(36,24,2.500)+C(24,36,2.500)+C(12,24,2.500)],
 ["channel","Channel",/channel|u-beam/i, P("M6 12h9v18h18V12h9v27H6z","f")+C(17,35,2)+C(24,35,2)+C(31,35,2)],
 ["tube","Extrusion, tube and beams",/extrusion|tube|tubing|\bbeam\b|goRAIL|rail\b/i, R(5,17,38,14,2,"f")+P("M5 24h38")+C(12,24,2)+C(21,24,2)+C(30,24,2)+C(38,24,2)],
 ["plate","Plates and panels",/plate|panel|sheet|polycarb|acetal|strip|disc\b|grid/i, R(7,9,34,30,3,"f")+[14,24,34].flatMap(x=>[17,31].map(y=>C(x,y,2.500))).join("")],
 ["spring","Springs, bands and cord",/spring|band\b|bands\b|cord|string|rope|zip tie|velcro|tape/i, P("M8 24c3-14 7-14 8 0s5 14 8 0 5-14 8 0 5 14 8 0")],
 ["other","Other parts",/./, P("M24 6l16 9v18l-16 9-16-9V15z","f")+P("M8 15l16 9 16-9M24 24v18")]
];})();
const pkindOf=name=>{const n=name.replace(/set-?screw(?= (collar|hub|sprocket|pinion|pulley|gear|coupler|timing))/gi," ").replace(/hub-?mount/gi," ").replace(/\([^()]*(\([^()]*\))?[^()]*\)/g," ").replace(/\b(for|with|without)\b.*$/i," ");return PKINDS.findIndex(k=>k[2].test(n.trim()||name))};
const pkind=(i,size=56)=>`<svg class="pk" width="${size}" height="${size}" viewBox="0 0 48 48" aria-hidden="true">${PKINDS[i][3]}</svg>`;

// one row in SHOP.items: [vendor, name, part number, price, category, out of stock, link]
const PARTS=SHOP.items.map(([v,name,sku,price,cat,out,link],n)=>({n,v,name,sku,price,cat,out,link,kind:pkindOf(name),key:v+":"+sku+":"+name,find:(name+" "+sku+" "+shopVendor(v).name+" "+SHOP.cats[cat]).toLowerCase()}));
const partLink=p=>shopVendor(p.v).base+p.link;
// Other stores we do not copy. The search goes to Google, limited to that store.
const SHOPOTHER=[["AndyMark","andymark.com","Wheels, gearboxes, field parts"],["Studica","studica.com","Metal parts and the Studica kit"],["Swyft","swyftrobotics.com","Slides, wheels and drivetrain parts"],["Axon","axon-robotics.com","Strong servos"]];
const otherUrl=(site,q)=>"https://www.google.com/search?q="+encodeURIComponent("site:"+site+" "+(q||"FTC"));
const PICKS=[["Drive motor","motor","build5"],["Servo","servo","swap"],["M3 screws","m3 screw","build1"],["Bearings","bearing","build3"],["Gears","gear","build4"],["Belts","belt","chain"],["Chain","chain","chain"],["Wheels","wheel","build6"],["Linear slides","slide","mech3"],["Battery","battery","wire"],["Sensors","sensor","code4"],["Cables","cable","wire2"],["Shafts","shaft","spin"],["Channel","channel","build"]];

/* ---------- "describe what you need": plain word matching, not AI ---------- */
const SAY=[[/measur\w* (a |the )?distance|how far|range finder/,"distance sensor"],[/see colou?rs?|detect colou?r/,"color sensor"],[/see april ?tags?|camera/,"camera"],[/count\w* (rotations?|turns)|track position|odometry/,"encoder"],[/brain|runs? (the |our )?code/,"control hub"],[/more motor ports?|second hub/,"expansion hub"],[/(touch|press) (switch|button)|limit switch/,"touch sensor"],[/drive sideways|strafe|strafing/,"mecanum"],[/spin the intake|grab(s|bing)? (balls?|game pieces?)/,"intake wheel"],[/go up and down|lift higher|extend/,"slide"],[/hold\w* (a |the )?shaft|support (a |the )?shaft/,"bearing"],[/controller|gamepad|joystick/,"gamepad"],[/power switch|on off/,"switch"],[/lock ?nut|not? come loose/,"nylock"]];
const STOP=new Set("a an the i we to of for and or that this with need want looking something thing part parts our my some can could it is are be on in at under over below above less than more cheap cheapest best good small big dollars each please find me help which what do does use used".split(" "));
function parseNeed(text){
  let t=" "+text.toLowerCase()+" ", max=null, min=null, cheap=/\bcheap(est)?\b|\bbudget\b|\blow cost\b/.test(t);
  t=t.replace(/(under|below|less than|max|up to)\s*\$?\s*(\d+(\.\d+)?)( dollars)?/,(m,a,n)=>{max=+n;return " "}).replace(/(over|above|more than|at least)\s*\$\s*(\d+(\.\d+)?)/,(m,a,n)=>{min=+n;return " "});
  const extra=[]; for(const [re,w] of SAY)if(re.test(t)){extra.push(...w.split(" "));t=t.replace(re," ")}
  const stem=w=>w.length>3?w.replace(/(es|s)$/,m=>m==="es"&&!/(ch|sh|x|ss)es$/.test(w)?"e":""):w;
  const words=[...new Set([...t.split(/[^a-z0-9.\-]+/).filter(w=>w&&!STOP.has(w)&&w!=="."),...extra].map(stem))];
  return {words,max,min,cheap};
}
function searchParts(f){
  const q=parseNeed(f.q||""), max=f.max!==""?+f.max:q.max, min=f.min!==""?+f.min:q.min;
  let list=PARTS.filter(p=>f.vendors.has(p.v)&&(f.cat<0||p.cat===f.cat)&&(f.kind<0||p.kind===f.kind)&&(!f.stock||!p.out)&&(max==null||p.price<=max)&&(min==null||p.price>=min));
  let loose=false;
  if(q.words.length){
    const score=p=>{const name=p.name.toLowerCase();let hit=0,s=0;for(const w of q.words){if(p.find.includes(w)){hit++;s+=name.includes(w)?3:1;if(new RegExp("\\b"+w.replace(/[.\-]/g,"\\$&")).test(name))s+=2}}if(p.cat===0&&q.words.some(w=>w==="motor"||w==="servo"))s+=4; return [hit,s-name.length/200]};
    const scored=list.map(p=>[p,...score(p)]).filter(x=>x[1]); let best=scored.filter(x=>x[1]===q.words.length);
    if(!best.length){const top=Math.max(0,...scored.map(x=>x[1]));best=scored.filter(x=>x[1]===top);loose=best.length>0}
    list=best.sort((a,b)=>b[2]-a[2]).map(x=>x[0]);
  }
  const sort=f.sort==="best"&&q.cheap?"low":f.sort;
  if(sort==="low"){const main=f.sort==="best"&&q.words.some(w=>w==="motor"||w==="servo"); list=[...list].sort((a,b)=>(main?(a.cat===0?0:1)-(b.cat===0?0:1):0)||a.price-b.price)} if(sort==="high")list=[...list].sort((a,b)=>b.price-a.price); if(sort==="name")list=[...list].sort((a,b)=>a.name.localeCompare(b.name,"en",{numeric:true}));
  return {list,loose};
}

/* ---------- the pages ---------- */
let shopF=null;
const shopReset=()=>shopF={q:"",vendors:new Set(SHOP.vendors.map((v,i)=>i)),cat:-1,kind:-1,min:"",max:"",stock:false,sort:"best",shown:40};
const shopTabs=on=>{const n=cartGet().items.reduce((a,x)=>a+x.qty,0);return `<nav class="tabs no-w" aria-label="Parts shop">${[["shop","","cart","Find parts"],["shop-list","list","calc",`Price list (${n})`],["shop-other","other","part","Other stores"]].map(([h,k,ic,t])=>`<a href="#${h}"${k===on?' aria-current="page"':""}>${icon(ic,18)}<span>${t}</span></a>`).join("")}</nav>`};
const shopHead=(on,title,sub)=>`<div class="headic">${icon("cart",36)}${h1(title)}</div><p>${sub}</p>${shopTabs(on)}`;
const findPage=()=>{const f=shopF||shopReset(); return shopHead("","Parts shop","Find a part, add it to the price list, then buy it at the store.")+`
  <div class="shopsearch"><label for="sq">What do you need?</label><input type="search" id="sq" value="${esc(f.q)}" placeholder="Try: sensor that measures distance under $50" autocomplete="off"></div>
  <details class="kindbox" open><summary>Browse by picture</summary><div class="kinds" role="group" aria-label="Kinds of parts">${PKINDS.map((k,i)=>{const n=PARTS.filter(p=>p.kind===i).length;return n?`<button type="button" data-kind="${i}" aria-pressed="${f.kind===i}">${pkind(i,44)}<span>${esc(k[1])}</span><small>${n}</small></button>`:""}).join("")}</div></details>
  <div class="shop"><form class="filters" onsubmit="return false">
    <details open><summary>Filters</summary>
    <fieldset><legend>Store</legend>${SHOP.vendors.map((v,i)=>`<label class="chk"><input type="checkbox" data-v="${i}"${f.vendors.has(i)?" checked":""}> ${esc(v.name)} <span class="dim">${PARTS.filter(p=>p.v===i).length}</span></label>`).join("")}</fieldset>
    <label>Type<select id="scat"><option value="-1">All types</option>${SHOP.cats.map((c,i)=>`<option value="${i}"${f.cat===i?" selected":""}>${esc(c)}</option>`).join("")}</select></label>
    <div class="range"><label>Lowest $<input type="number" id="smin" min="0" step="1" value="${f.min}"></label><label>Highest $<input type="number" id="smax" min="0" step="1" value="${f.max}"></label></div>
    <label class="chk"><input type="checkbox" id="sstock"${f.stock?" checked":""}> Hide out of stock</label>
    <button type="button" class="linkb" id="sclear">Clear everything</button></details></form>
  <section><div class="between"><p id="scount" aria-live="polite"></p><label class="sortl">Sort <select id="ssort">${[["best","Best match"],["low","Price: low first"],["high","Price: high first"],["name","Name"]].map(([k,t])=>`<option value="${k}"${f.sort===k?" selected":""}>${t}</option>`).join("")}</select></label></div>
    <ul class="parts" id="sres"></ul><p><button type="button" id="smore">Show more</button></p></section></div>
  <p class="dim small">Prices were copied from the stores on ${esc(SHOP.date)}. They change, so check the store before you order. Shipping and tax are not included. The search box matches words; it is not an AI.</p>`};
const partRow=p=>{const have=cartGet().items.find(x=>x.key===p.key);return `<li><span class="ptile c${p.cat}" title="${esc(PKINDS[p.kind][1])}">${pkind(p.kind)}</span><div class="pi"><b>${esc(p.name)}</b><span class="dim small"><i class="vend v${p.v}">${esc(shopVendor(p.v).name)}</i> ${esc(p.sku)} · ${esc(SHOP.cats[p.cat])}${p.out?' · <span class="outs">Out of stock</span>':""}</span></div><b class="pr">${p.sku?"":'<small class="dim">from </small>'}${money(p.price)}</b><div class="pb"><button type="button" class="main" data-add="${p.n}">${have?`Add one more (${have.qty})`:"Add to list"}</button><a class="btn" href="${esc(partLink(p))}" target="_blank" rel="noopener" aria-label="Open ${esc(p.name)} at ${esc(shopVendor(p.v).name)}">Store</a></div></li>`};
function runFind(){
  const f=shopF, res=$("#sres");
  const paint=()=>{const {list,loose}=searchParts(f); res.innerHTML=list.slice(0,f.shown).map(partRow).join("")||`<li class="none">No parts match. Try fewer words, clear the filters, or <a class="under" href="#shop-other">search another store</a>.</li>`;
    $("#scount").textContent=(loose?"Closest matches: ":"")+list.length.toLocaleString("en-US")+(list.length===1?" part":" parts"); $("#smore").hidden=list.length<=f.shown};
  const change=()=>{f.shown=40;paint()};
  if(innerWidth<760)$(".filters details").open=false;
  let t; $("#sq").oninput=e=>{clearTimeout(t);t=setTimeout(()=>{f.q=e.target.value;change()},150)};
  $$("[data-kind]").forEach(b=>b.onclick=()=>{const k=+b.dataset.kind;f.kind=f.kind===k?-1:k;f.q=$("#sq").value="";$$("[data-kind]").forEach(x=>x.setAttribute("aria-pressed",+x.dataset.kind===f.kind));change();if(f.kind>=0)$("#scount").scrollIntoView({behavior:"smooth",block:"start"})});
  $$("[data-v]").forEach(c=>c.onchange=()=>{c.checked?f.vendors.add(+c.dataset.v):f.vendors.delete(+c.dataset.v);change()});
  $("#scat").onchange=e=>{f.cat=+e.target.value;change()}; $("#ssort").onchange=e=>{f.sort=e.target.value;change()}; $("#sstock").onchange=e=>{f.stock=e.target.checked;change()};
  $("#smin").oninput=e=>{f.min=e.target.value;change()}; $("#smax").oninput=e=>{f.max=e.target.value;change()};
  $("#sclear").onclick=()=>{shopReset();route()};
  $("#smore").onclick=()=>{f.shown+=40;paint()};
  res.onclick=e=>{const b=e.target.closest("[data-add]"); if(!b)return; const p=PARTS[+b.dataset.add], c=cartGet(), x=c.items.find(y=>y.key===p.key); if(x)x.qty++; else c.items.push({key:p.key,store:shopVendor(p.v).name,name:p.name,sku:p.sku,price:p.price,url:partLink(p),qty:1}); cartPut(c);
    const q=c.items.find(y=>y.key===p.key).qty; b.textContent=`Add one more (${q})`; $(".tabs a[href='#shop-list'] span").textContent=`Price list (${c.items.reduce((a,y)=>a+y.qty,0)})`};
  paint();
}

const shopTotals=c=>{const stores={}; for(const x of c.items)(stores[x.store]=stores[x.store]||[]).push(x); let sub=0,ship=0; for(const [s,l] of Object.entries(stores)){sub+=l.reduce((a,x)=>a+x.price*x.qty,0);ship+=Math.max(0,+c.ship[s]||0)} const tax=sub*Math.max(0,+c.tax||0)/100; return {stores,sub,ship,tax,total:sub+ship+tax}};
const listPage=()=>shopHead("list","Price list","See what a build costs across stores before you buy.")+`<div id="pl"></div>
  <details class="more no-w"><summary>Add a part by hand</summary><div class="clip"><form class="fields" id="byhand"><label>Part name<input type="text" name="name" required maxlength="80"></label><label>Store<input type="text" name="store" required maxlength="30" list="stores"></label><label>Price for one ($)<input type="number" name="price" required min="0" step="0.01"></label><label>How many<input type="number" name="qty" required min="1" step="1" value="1"></label><label>Link (optional)<input type="text" name="url" maxlength="300" placeholder="https://"></label><button class="main">Add it</button></form><datalist id="stores">${[...SHOP.vendors.map(v=>v.name),...SHOPOTHER.map(o=>o[0])].map(n=>`<option value="${esc(n)}">`).join("")}</datalist></div></details>
  <p class="dim small">The list is saved on this device only. Listed prices are from ${esc(SHOP.date)}. Type the real shipping price from each store's checkout.</p>`;
function runList(){
  const box=$("#pl");
  const sums=()=>{const c=cartGet(),t=shopTotals(c),left=c.budget===""?null:+c.budget-t.total; $("#tsum").innerHTML=`<div><dt>Parts</dt><dd>${money(t.sub)}</dd></div><div><dt>Shipping</dt><dd>${money(t.ship)}</dd></div><div><dt>Tax</dt><dd>${money(t.tax)}</dd></div><div class="grand"><dt>Total</dt><dd>${money(t.total)}</dd></div>${left==null?"":`<div class="${left<0?"bad":"good"}"><dt>${left<0?"Over budget by":"Left in budget"}</dt><dd>${money(Math.abs(left))}</dd></div>`}`;
    for(const [s,l] of Object.entries(t.stores)){const e=box.querySelector(`[data-sub="${CSS.escape(s)}"]`);if(e)e.textContent=money(l.reduce((a,x)=>a+x.price*x.qty,0))} const n=c.items.reduce((a,x)=>a+x.qty,0); $(".tabs a[href='#shop-list'] span").textContent=`Price list (${n})`};
  const paint=()=>{const c=cartGet(),t=shopTotals(c); if(!c.items.length){box.innerHTML=`<div class="box"><p><b>Your price list is empty.</b> Add parts from the shop, or add one by hand below.</p><a class="btn main" href="#shop">Find parts</a></div>`;$(".tabs a[href='#shop-list'] span").textContent="Price list (0)";return}
    box.innerHTML=Object.entries(t.stores).map(([s,l])=>`<section class="store"><div class="between"><h2>${esc(s)}</h2><b data-sub="${esc(s)}"></b></div><ul class="parts cart">${l.map(x=>`<li data-key="${esc(x.key)}"><span class="ptile">${pkind(pkindOf(x.name))}</span><div class="pi"><b>${esc(x.name)}</b><span class="dim small">${x.key.startsWith("hand:")?"Added by hand":esc(x.sku||"Pick a size at the store")} · ${x.sku||x.key.startsWith("hand:")?"":"from "}${money(x.price)} each</span></div><label class="qty"><span class="vh">How many ${esc(x.name)}</span><input type="number" min="1" step="1" value="${x.qty}" data-qty></label><b class="pr" data-line>${money(x.price*x.qty)}</b><div class="pb no-w">${/^https?:/.test(x.url||"")?`<a class="btn" href="${esc(x.url)}" target="_blank" rel="noopener">Store</a>`:""}<button type="button" data-del>Remove</button></div></li>`).join("")}</ul><label class="ship">Shipping from ${esc(s)} ($)<input type="number" min="0" step="0.01" data-ship="${esc(s)}" value="${esc(c.ship[s]||"")}"></label></section>`).join("")
    +`<div class="box sumbox"><div class="fields"><label>Sales tax (%)<input type="number" id="ptax" min="0" step="0.01" value="${esc(c.tax)}"></label><label>Budget ($)<input type="number" id="pbud" min="0" step="1" value="${esc(c.budget)}"></label></div><dl id="tsum" class="tsum" aria-live="polite"></dl></div><p class="btns no-w"><button type="button" class="main" id="pcsv">Save as a spreadsheet file</button><button type="button" id="pprint">Print or save as PDF</button><button type="button" id="pclear">Empty the list</button></p>`; sums();
    $("#pprint").onclick=()=>print();
    $("#pclear").onclick=e=>{const b=e.target; if(!b.dataset.sure){b.dataset.sure=1;b.textContent="Press again to empty it";return} const c=cartGet();c.items=[];cartPut(c);paint()};
    $("#pcsv").onclick=()=>{const c=cartGet(),t=shopTotals(c),q=v=>{let s=String(v);if(/^[=+\-@]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"'}; const rows=[["Store","Part","Part number","Price for one","How many","Line total","Link"],...c.items.map(x=>[x.store,x.name,x.sku||"",x.price.toFixed(2),x.qty,(x.price*x.qty).toFixed(2),x.url||""]),[],["Parts",t.sub.toFixed(2)],["Shipping",t.ship.toFixed(2)],["Tax",t.tax.toFixed(2)],["Total",t.total.toFixed(2)]]; saveBlob(new Blob([rows.map(r=>r.map(q).join(",")).join("\r\n")],{type:"text/csv"}),"ftc-price-list.csv")};
  };
  box.oninput=e=>{const c=cartGet(),i=e.target,li=i.closest("[data-key]"); if(i.matches("[data-qty]")){const x=c.items.find(y=>y.key===li.dataset.key);x.qty=Math.max(1,Math.floor(+i.value)||1);li.querySelector("[data-line]").textContent=money(x.price*x.qty)} else if(i.dataset.ship!==undefined)c.ship[i.dataset.ship]=i.value; else if(i.id==="ptax")c.tax=i.value; else if(i.id==="pbud")c.budget=i.value; else return; cartPut(c);sums()};
  box.onclick=e=>{const b=e.target.closest("[data-del]"); if(!b)return; const c=cartGet();c.items=c.items.filter(x=>x.key!==b.closest("[data-key]").dataset.key);cartPut(c);paint()};
  $("#byhand").onsubmit=e=>{e.preventDefault(); const d=Object.fromEntries(new FormData(e.target)), c=cartGet(), name=d.name.trim(), store=d.store.trim(); if(!name||!store)return; c.items.push({key:"hand:"+Date.now(),store,name,sku:"",price:Math.max(0,+d.price||0),qty:Math.max(1,Math.floor(+d.qty)||1),url:/^https?:\/\//i.test(d.url.trim())?d.url.trim():""}); cartPut(c); e.target.reset(); paint()};
  paint();
}

const otherPage=()=>shopHead("other","Other stores","These stores are not in our search. Their rules do not allow copying their lists, or we have not added them.")+`
  <div class="shopsearch"><label for="oq">Search for</label><input type="search" id="oq" value="${esc((shopF&&shopF.q)||"")}" placeholder="Example: linear slide"></div>
  <div class="list">${SHOPOTHER.map(([n,site,what])=>`<a data-site="${site}" href="${esc(otherUrl(site,shopF&&shopF.q))}" target="_blank" rel="noopener"><span><b>${icon("part",22)}${esc(n)}</b><br><span class="dim">${esc(what)}</span></span><span>${chev}</span></a>`).join("")}</div>
  <p>Found something? <a class="under" href="#shop-list">Add it to the price list by hand</a>.</p>`;
function runOther(){$("#oq").oninput=e=>$$("[data-site]").forEach(a=>a.href=otherUrl(a.dataset.site,e.target.value.trim()))}
NEWPAGES.shop=[id=>id==="list"?listPage():id==="other"?otherPage():findPage(),id=>id==="list"?runList():id==="other"?runOther():runFind()];
