// Experiments, skill checks, find the problem, shop notes, review and the team skill map. Data is in labs.js and skills.js.
Object.assign(ICON,{skill:'<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',fix:'<circle cx="11" cy="11" r="7"/><path d="m21 21-4.300-4.300M11 8v3.500M11 14.200v.1"/>',again:'<path d="M3 12a9 9 0 1 0 3-6.700L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l3 2"/>'});
SHEETS.labs={"cols":6,"rows":7,"src":"labs.webp","i":{"gears":[0],"idler":[1],"compound":[2],"planet":[3],"motor":[4],"chain":[5],"belt":[6],"backlash":[7],"arm":[8],"four":[9],"slide":[10],"servo":[11],"intake":[12],"sync":[13],"flywheel":[14],"pid":[15],"launch":[16],"dual":[17],"turret":[18],"mecanum":[19],"encoder":[20],"odo":[21],"tag":[22],"path":[23],"power":[24],"fit":[25],"holes":[26],"insert":[27],"access":[28],"split":[29],"repair":[30],"joinp":[31],"beam":[32],"truss":[33],"material":[34],"layers":[35],"shaft":[36],"tip":[37],"screw":[38]}};
const LEVELKEY={Beginner:"B",Intermediate:"I",Advanced:"A"}, labIds=Object.keys(LABS), labGroups=[...new Set(labIds.map(i=>LABS[i].g))];
const labState=id=>(load().labs||{})[id]||{}, labDone=id=>(labState(id).s||0)>=100;
const labPic=id=>cell("labs",id,LABS[id].t);
const lessonLink=k=>{const x=lessonOf(k);return x?`<a class="under" href="#lesson-${k}">${esc(x.l.title)}</a>`:""};
const mechTabs=on=>`<nav class="tabs" aria-label="Mechanisms">${[["mechanisms","spin","3D models"],["labs","flask","Experiments"],["fix","fix","Find the problem"],["tips","tips","Shop notes"]].map(([h,i,t])=>`<a href="#${h}"${on===h?' aria-current="page"':""}>${icon(i,19)}${t}</a>`).join("")}</nav>`;
const claimTag=k=>`<i class="claim c-${k}" title="${esc(CLAIM[k][1])}">${esc(CLAIM[k][0])}</i>`;
const videoSlot=(key,what)=>{const v=VIDEOS[key];return `<h2>Video</h2><figure class="clip">${v?ownVideo(v)+"<figcaption>Our team's video</figcaption>":`<div class="slot short no-w">${play}<span>${esc(what)}<br><span class="small">Our video goes here</span></span></div>`}</figure>`};
const keep=(k,id,f)=>{const d=load(),o=d[k]=d[k]||{};o[id]=f(o[id]||{});save(d)};
const now=()=>new Date().toISOString();

/* ---------- one experiment: the same block in lessons and on its own page ---------- */
const ctlRow=(c,v)=>{const [k,l,a,b,,s,u]=c, id="x"+k; return Array.isArray(a)?`<label class="xr">${esc(l)}<select data-k="${k}">${a.map(([x,t])=>`<option value="${x}"${x===v?" selected":""}>${esc(t)}</option>`).join("")}</select></label>`
  :`<label class="xr"><span>${esc(l)}<output>${xval(c,v)}</output></span><input type="range" data-k="${k}" min="${a}" max="${b}" step="${s}" value="${v}" aria-valuetext="${xval(c,v)}"></label>`};
const xval=(c,v)=>{const s=String(c[5]),n=s.includes(".")?s.split(".")[1].length:0;return Number(v).toFixed(n)+(c[6]?(c[6][0]===":"||c[6]==="°"||c[6]==="%"?(c[6][0]===":"?" ":"")+c[6]:" "+c[6]):"")};
const labBox=(id,o={})=>{const L=LABS[id], v=labDefaults(id); return `<figure class="lab" data-lab="${id}"><div class="labgrid"><div class="labview"><div class="stage"><button type="button" class="openlab" aria-label="Start the ${esc(L.t.toLowerCase())} experiment in 3D">${labPic(id)}<span>Start in 3D</span></button></div><div class="labbar"></div></div>
  <div class="labside"><div class="xc">${L.c.map(c=>ctlRow(c,v[c[0]])).join("")}<button type="button" class="linkb xreset">Reset the numbers</button></div><div class="xo"><dl></dl><p class="verdict" aria-live="polite"></p><div class="xplot"></div></div></div></div>${o.link?`<figcaption><a class="under" href="#lab-${id}">Open the full experiment</a> <span class="dim">with things to try, the math and a quick check</span></figcaption>`:""}</figure>`};
let liveLab=null, labEngine;
const stopLab=()=>{if(!liveLab)return; const {api,fig}=liveLab; liveLab=null; api.destroy(); if(fig.isConnected){const id=fig.dataset.lab; fig.querySelector(".stage").innerHTML=`<button type="button" class="openlab" aria-label="Start in 3D">${labPic(id)}<span>Start in 3D</span></button>`; fig.querySelector(".labbar").innerHTML=""}};
const labVals=fig=>{const v=labDefaults(fig.dataset.lab); fig.querySelectorAll("[data-k]").forEach(e=>v[e.dataset.k]=+e.value); return v};
function labPaint(fig){
  const id=fig.dataset.lab, L=LABS[id], v=labVals(fig);
  fig.querySelectorAll("input[data-k]").forEach(e=>{const t=xval(L.c.find(c=>c[0]===e.dataset.k),+e.value); e.parentElement.querySelector("output").textContent=t; e.setAttribute("aria-valuetext",t)});
  fig.querySelector("dl").innerHTML=L.out(v).map(([a,b,k])=>`<div${k?` class="${k}"`:""}><dt>${esc(a)}</dt><dd>${esc(b)}${k?`<span class="vh"> (${k==="bad"?"problem":"good"})</span>`:""}</dd></div>`).join("");
  const s=L.say(v), p=fig.querySelector(".verdict"); if(p.textContent!==s)p.textContent=s;
  fig.querySelector(".xplot").innerHTML=L.plot?L.plot(v):""; return v;
}
async function startLab(fig){
  if(liveLab&&liveLab.fig===fig)return; stop3d(); stopLab(); const id=fig.dataset.lab, stage=fig.querySelector(".stage"), tag=stage.querySelector("span"); if(fig.busy)return; fig.busy=1; if(tag)tag.textContent="Loading...";
  try{
    labEngine=labEngine||import("./lab3d.js").catch(e=>{labEngine=null;throw e}); const E=await labEngine; if(!fig.isConnected)return;
    const hold=document.createElement("div"); hold.className="hold"; stage.append(hold);
    const bar=fig.querySelector(".labbar"), api=await E.mount(hold,id,labVals(fig),LABM,{paused:calm,ontick:p=>{const n=fig.querySelector(".xplot .now");if(n)n.setAttribute("transform",`translate(${(284*p).toFixed(1)} 0)`)},onpart:n=>pick(n)});
    if(!fig.isConnected){api.destroy();return} stage.querySelector(".openlab")?.remove(); liveLab={api,fig}; let only=false;
    const moves=!api.still();
    bar.innerHTML=`<p class="dim small xnote"></p><div class="ctl">${moves?`<button type="button" data-a="play">${calm?"Play":"Pause"}</button><label>Speed <input type="range" min="0" max="2" step="0.05" value="1" data-a="speed"></label>`:""}<label>Pull apart <input type="range" min="0" max="1" step="0.01" value="0" data-a="pull"></label><button type="button" data-a="home">Reset view</button></div><details class="xparts"><summary>Parts</summary><div class="chips"></div><p><button type="button" data-a="only" aria-pressed="false" disabled>Show only this part</button></p></details><p class="chosen" aria-live="polite"></p>`;
    const say=()=>{const n=bar.querySelector(".xnote"); n.textContent=[api.note(),matchMedia("(pointer:coarse)").matches?"Drag to turn it. Tap a part to see its name.":"Drag to turn it. Click a part to see its name. Click once, then scroll to zoom."].filter(Boolean).join(" ")};
    const chips=()=>{bar.querySelector(".chips").innerHTML=api.parts().map(p=>`<button type="button" aria-pressed="${p===api.st.lit}">${esc(p)}</button>`).join("")};
    function pick(n){if(!liveLab)return; bar.querySelector(".chosen").innerHTML=n?`<b>${esc(n)}</b>`:""; const o=bar.querySelector('[data-a="only"]'); o.disabled=!n; if(!n||only){only=!!n&&only; api.only(only?n:null)} o.setAttribute("aria-pressed",only); o.textContent=only?"Show everything":"Show only this part"; chips()}
    fig.fresh=()=>{api.set(labVals(fig)); say(); if(bar.querySelector(".xparts").open)chips()};
    bar.oninput=e=>{const a=e.target.dataset.a,v=+e.target.value; if(a==="speed")api.st.speed=v; if(a==="pull")api.pull(v)};
    bar.onclick=e=>{const b=e.target.closest("button"); if(!b)return; const a=b.dataset.a; if(a==="play"){api.st.play=!api.st.play;b.textContent=api.st.play?"Pause":"Play"} else if(a==="home"){api.home();api.reset();const r=bar.querySelector('[data-a="pull"]');r.value=0;api.pull(0);api.light(null)} else if(a==="only"){only=!only;pick(api.st.lit)} else if(!a)api.light(b.getAttribute("aria-pressed")==="true"?null:b.textContent)};
    bar.querySelector(".xparts").ontoggle=chips; say(); chips();
  }catch(e){console.error(e); const t=stage.querySelector(".openlab span"); if(t)t.textContent="3D could not load here. The numbers still work."}
  finally{fig.busy=0}
}
document.addEventListener("click",e=>{const b=e.target.closest(".openlab"); if(b)startLab(b.closest(".lab")); const r=e.target.closest(".xreset"); if(r){const f=r.closest(".lab"),v=labDefaults(f.dataset.lab); f.querySelectorAll("[data-k]").forEach(x=>x.value=v[x.dataset.k]); labPaint(f); if(liveLab&&liveLab.fig===f)f.fresh()}});
let labFrame=0; document.addEventListener("input",e=>{const f=e.target.dataset.k&&e.target.closest(".lab"); if(!f)return; labPaint(f); if(!liveLab||liveLab.fig!==f){if(!f.failed)startLab(f);return} cancelAnimationFrame(labFrame); labFrame=requestAnimationFrame(()=>liveLab&&liveLab.fig===f&&f.fresh())});

/* ---------- a small question block: answers are shuffled, and every answer explains itself ---------- */
function askBox(box,qs,done){               // qs: [{q, right, bad, why, go}]
  const res=[]; box.innerHTML=qs.map((q,i)=>`<div class="askq" data-i="${i}"><h3>${esc(q.q)}</h3>${shuffle([q.right,...q.bad]).map(a=>`<button type="button" class="opt">${esc(a)}</button>`).join("")}<p class="say" aria-live="polite"></p></div>`).join("");
  box.querySelectorAll(".askq").forEach(el=>{const i=+el.dataset.i,q=qs[i]; el.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{const ok=b.textContent===q.right; el.querySelectorAll(".opt").forEach(o=>{o.disabled=true;if(o.textContent===q.right)o.classList.add("right")}); if(!ok)b.classList.add("wrong"); el.querySelector(".say").innerHTML=`<b>${ok?"Right.":"Not quite."}</b> ${esc(q.why)}${!ok&&q.go?` Go over it again: ${lessonLink(q.go)}`:""}`; res[i]=ok; if(res.filter(x=>x!=null).length===qs.length)done(res)})});
}
function runLab(id){
  const fig=main.querySelector(`.lab[data-lab="${id}"]`), L=LABS[id]; if(fig&&!calm)startLab(fig);
  const box=$("#labask"); if(!box)return; let num=null, rest=null;
  const deal=()=>{ num=rest=null;
    const v={}; for(const c of L.c)if(Array.isArray(c[2])){const o=c[2].filter(x=>!(id==="planet"&&c[0]==="s2"&&x[0]===0));v[c[0]]=o[Math.floor(Math.random()*o.length)][0]}else{const n=Math.round((c[3]-c[2])/c[5]),k=Math.round(n*(.15+.7*Math.random()));v[c[0]]=+(c[2]+k*c[5]).toFixed(4)}
    const ans=L.ask[2](v), used=L.c.filter(c=>{const o=Array.isArray(c[2])?c[2].map(x=>x[0]):[c[2],c[3]];return o.some(x=>Math.abs(L.ask[2]({...v,[c[0]]:x})-ans)>1e-9)});
    box.innerHTML=`<div class="askq predict"><h3>${esc(L.ask[0])}</h3><p>${used.map(c=>`<span class="given">${esc(c[1])}: <b>${esc(Array.isArray(c[2])?c[2].find(x=>x[0]===v[c[0]])[1]:xval(c,v[c[0]]))}</b></span>`).join(" ")}</p><form class="predictf"><label>Your answer <input type="text" inputmode="decimal" autocomplete="off" required></label><span>${esc(L.ask[1])}</span><button class="main">Check</button></form><p class="say" aria-live="polite"></p></div><div id="labmc"></div><p class="btns"><button type="button" id="labagain" hidden>New numbers</button></p><p id="labend" aria-live="polite"></p>`;
    box.querySelector("form").onsubmit=e=>{e.preventDefault(); const i=box.querySelector("form input"), g=parseFloat(i.value.replace(",",".").replace(/−/g,"-")); if(!isFinite(g)){box.querySelector(".predict .say").textContent="Type a number.";return} const ok=Math.abs(g-ans)<=Math.max(Math.abs(ans)*.03,Math.abs(ans)<1?.02:.06); i.disabled=true; box.querySelector("form button").disabled=true; box.querySelector(".predict .say").innerHTML=`<b>${ok?"Right.":"Not quite."}</b> The answer is ${esc(fmtNum(ans))} ${esc(L.ask[1])}. ${ok?"":esc(L.how)}`; num=ok; $("#labagain").hidden=false; end()};
    askBox($("#labmc"),L.q.map(([q,right,bad,why])=>({q,right,bad,why,go:L.u[0]})),r=>{rest=r;$("#labagain").hidden=false;end()});
    $("#labagain").onclick=deal };
  const end=()=>{ if(num==null||!rest)return; const n=[num,...rest].filter(Boolean).length, s=Math.round(n/3*100); Members.record("lab",id,s); keep("labs",id,o=>({...o,s:Math.max(o.s||0,s),t:now()})); if(s===100&&!((load().rev||{})["lab:"+id]))keep("rev","lab:"+id,()=>({n:0,t:now()}));
    $("#labend").innerHTML=`<b>${n} of 3.</b> ${n===3?"You got this one. It comes back in a few days on the <a class=\"under\" href=\"#review\">review page</a>.":`Read ${lessonLink(L.u[0])} and try new numbers.`}` };
  deal();
  const sf=$("#showf"); if(sf){const paint=()=>{const s=labState(id).show; $("#showed").textContent=s?`Checked by ${s.by} on ${day(s.t)}.`:""}; paint(); sf.onsubmit=e=>{e.preventDefault(); const by=sf.elements.by.value.trim(); if(sf.querySelectorAll('[type="checkbox"]:not(:checked)').length||by.length<2){$("#showed").textContent="Tick all three and add the name of the person who watched.";return} keep("labs",id,o=>({...o,show:{by:by.slice(0,30),t:now()}})); paint()}}
}
const fmtNum=x=>{const a=Math.abs(x);return a>=1000?x.toFixed(0):a>=100?x.toFixed(0):a>=10?x.toFixed(1):x.toFixed(a<.1?3:2)};
function labPage(id){
  const L=LABS[id]; if(!L)return labsPage(); const i=labIds.indexOf(id), next=labIds[(i+1)%labIds.length], sk=Object.keys(SKILLS).filter(k=>SKILLS[k].lab===id);
  return `<div class="crumb"><a href="#mechanisms">Mechanisms</a> / <a href="#labs">Experiments</a> / ${esc(L.t)}</div>`+h1(L.t)+`<p class="lvline">${levelTag(LEVELKEY[L.lv])} <span class="dim">${esc(L.w)}</span></p>`+labBox(id)+
  `<div class="cols2"><section><h2>Try this</h2><ul class="try3">${L.try.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></section><section><h2>How it works</h2><p>${esc(L.how)}</p><p class="ex"><b>Example:</b> ${esc(L.ex)}</p></section></div>
  <h2>Check yourself</h2><p class="dim">Three questions. The numbers change every time.</p><div class="box" id="labask"></div>
  <div class="cols2"><section><h2>Common mistakes</h2><ul>${L.bad.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></section><section><h2>Go deeper</h2><p>${esc(L.more)}</p></section></div>
  <h2>Show it for real</h2><form class="box" id="showf"><p><b>${esc(L.show[0])}</b></p>${L.show[1].map((x,n)=>`<label class="tick"><input type="checkbox" name="c${n}"> <span>${esc(x)}</span></label>`).join("")}<div class="between"><label class="inl">Who watched? <input type="text" name="by" maxlength="30" autocomplete="off"></label><button class="main">Save</button></div><p id="showed" class="dim" aria-live="polite"></p></form>
  <h2>Where this comes from</h2><ul class="claims">${L.k.map(([k,t])=>`<li>${claimTag(k)} <span>${esc(t)}</span></li>`).join("")}</ul><p class="small"><a class="under" href="#sources">All sources</a></p>
  <div class="list">${L.u.slice(0,3).map(k=>lessonOf(k)?link("#lesson-"+k,"Lesson: "+lessonOf(k).l.title,lessonOf(k).u.title):"").join("")}${sk.map(k=>link("#skill-"+k,"Skill check: "+SKILLS[k].t,"Do it for real, with a mentor")).join("")}${link("#lab-"+next,"Next experiment",LABS[next].t)}</div>`;
}
function labsPage(){
  const n=labIds.filter(labDone).length;
  return mechTabs("labs")+`<div class="headic">${icon("flask",36)}${h1("Experiments")}</div><p>Change a number and watch the mechanism change. ${n?`You finished ${n} of ${labIds.length}.`:`There are ${labIds.length}.`}</p>`+search("Search experiments")+`<div class="chips lvpick" role="group" aria-label="Level">${["All","Beginner","Intermediate","Advanced"].map((l,i)=>`<button type="button" data-lv="${l}" aria-pressed="${!i}">${l}</button>`).join("")}</div>`+
  labGroups.map(g=>`<div data-group><h2 class="ich">${icon(LABICON[g],24)}${esc(g)}</h2><div class="cards">${labIds.filter(i=>LABS[i].g===g).map(i=>`<a class="card mc" href="#lab-${i}" data-lv="${LABS[i].lv}" data-find="${esc((LABS[i].t+" "+LABS[i].w+" "+LABS[i].c.map(c=>c[1]).join(" ")).toLowerCase())}">${labPic(i)}<b>${esc(LABS[i].t)}${labDone(i)?" ✓":""}</b><br><span class="dim">${esc(LABS[i].w)}</span><br>${levelTag(LEVELKEY[LABS[i].lv])}</a>`).join("")}</div></div>`).join("")+`<p id="none" hidden>Nothing found. Try a shorter word.</p>`;
}
const LABICON={"Power and gears":"build4","Moving parts":"mech3","Shooting":"mech4","Driving and sensing":"build6","Fits and printing":"printer","Strength and stability":"build"};
function runLabs(){const s=main.querySelector("input[type=search]"); let lv="All"; const f=()=>{const q=s.value.toLowerCase().trim(); let n=0; main.querySelectorAll("a[data-lv]").forEach(c=>{const on=c.dataset.find.includes(q)&&(lv==="All"||c.dataset.lv===lv); c.style.display=on?"":"none"; n+=on}); main.querySelectorAll("[data-group]").forEach(g=>g.style.display=[...g.querySelectorAll("a[data-lv]")].some(c=>c.style.display!=="none")?"":"none"); const z=$("#none"); if(z)z.hidden=n>0}; s.oninput=f; main.querySelector(".lvpick").onclick=e=>{const b=e.target.closest("button"); if(!b)return; lv=b.dataset.lv; main.querySelectorAll(".lvpick button").forEach(x=>x.setAttribute("aria-pressed",x===b)); f()}}
const labsFor=k=>labIds.filter(i=>LABS[i].u.includes(k)).sort((a,b)=>LABS[a].u.indexOf(k)-LABS[b].u.indexOf(k));
const labCard=i=>`<a class="card mc" href="#lab-${i}">${labPic(i)}<b>${esc(LABS[i].t)}</b><br><span class="dim">${esc(LABS[i].w)}</span></a>`;
const lessonExtras=k=>{const l=labsFor(k), sk=Object.keys(SKILLS).filter(i=>SKILLS[i].u.includes(k)), fx1=Object.keys(CASES).filter(i=>CASES[i].u===k), nt=NOTES.filter(n=>n[5].includes(k));
  return (l.length?`<h2>Experiment</h2><p class="exname"><b>${esc(LABS[l[0]].t)}.</b> ${esc(LABS[l[0]].w)}</p>`+labBox(l[0],{link:1})+(l.length>1?`<div class="cards minis">${l.slice(1).map(labCard).join("")}</div>`:""):"")
  +(nt.length?`<h2>Shop notes</h2>${nt.map(noteBox).join("")}`:"")
  +(sk.length||fx1.length?`<h2>Use it for real</h2><div class="list">${fx1.map(i=>link("#fix-"+i,"Find the problem: "+CASES[i].t,"Pick your tests and name the cause",chev,"fix")).join("")}${sk.map(i=>link("#skill-"+i,"Skill check: "+SKILLS[i].t,"With a mentor watching",skillBadge(i)||chev,"skill")).join("")}</div>`:"")};

/* ---------- shop notes and sources ---------- */
const noteBox=([,t,k,x,lab])=>`<div class="snote">${claimTag(k)}<h3>${esc(t)}</h3><p>${esc(x)}</p>${lab?`<p class="small"><a class="under" href="#lab-${lab}">Try it: ${esc(LABS[lab].t)}</a></p>`:""}</div>`;
function notesPage(){
  return mechTabs("tips")+`<div class="headic">${icon("tips",36)}${h1("Shop notes")}</div><p>What we learned by building. Each note says how sure we are.</p><ul class="claims ckey">${Object.keys(CLAIM).map(k=>`<li>${claimTag(k)} <span>${esc(CLAIM[k][1])}</span></li>`).join("")}</ul>`+
  [...new Set(NOTES.map(n=>n[0]))].map(g=>`<h2>${esc(g)}</h2><div class="snotes">${NOTES.filter(n=>n[0]===g).map(noteBox).join("")}</div>`).join("")+
  `<h2>Test pieces to print</h2><p>Small parts for trying things out. Open the STL in Bambu Studio.</p><div class="list">${[["fit","Hex shaft fit strip","Holes of 5.000, 5.075, 5.125, 5.175 and 5.250 mm, flat to flat"],["holes","Screw hole strip","Loose holes for M3 screws: 3.0, 3.2, 3.4, 3.6 and 3.8 mm"],["truss","Truss and solid bars","Break both and compare"],["material","Three material test bars","Print each in a different filament, hang the same weight, compare the bend"],["repair","Practice repair plate","A plate with screw holes and two big openings. Measure how much edge is left around each"]].map(([f,t,s])=>`<a href="coupon-${f}.stl" download><span><b>${icon("file",22)}${t}</b><br><span class="dim">${s}</span></span><span>Download</span></a>`).join("")}</div>`+
  (TIPS.length?`<h2>From members</h2><div class="snotes">${TIPS.map(([t,x,by])=>`<div class="snote">${claimTag("ours")}<h3>${esc(t)}</h3><p>${esc(x)}</p>${by?`<p class="dim small">${esc(by)}</p>`:""}</div>`).join("")}</div>`:"")+
  `<details class="more"><summary>For coaches: add a note</summary><p class="clip">Open the file tips.js, add one line and upload it.</p></details><p><a class="under" href="#sources">Where the facts come from</a></p>`;
}
const sourcesPage=()=>`<div class="crumb"><a href="#tips">Shop notes</a> / Sources</div>`+h1("Where the facts come from")+`<p>We checked these in December 2026. Makers change their parts, so open the page before you order or build.</p><ul class="claims ckey">${Object.keys(CLAIM).map(k=>`<li>${claimTag(k)} <span>${esc(CLAIM[k][1])}</span></li>`).join("")}</ul>`+SOURCES.map(([g,l])=>`<h2>${esc(g)}</h2><ul>${l.map(([t,u,w])=>`<li><a class="under" href="${u}" target="_blank" rel="noopener">${esc(t)}</a>. ${esc(w)}.</li>`).join("")}</ul>`).join("");

/* ---------- find the problem ---------- */
function fixPage(id){
  const C=CASES[id], d=load().fix||{}; if(!C)return mechTabs("fix")+`<div class="headic">${icon("fix",36)}${h1("Find the problem")}</div><p>A robot acts strange. Pick your tests, read what happens and name the cause. Fewer minutes is better.</p><div class="list">${Object.keys(CASES).map(i=>link("#fix-"+i,CASES[i].t,CASES[i].s,d[i]?`${d[i].m} min ✓`:chev,"fix")).join("")}</div>`;
  return `<div class="crumb"><a href="#mechanisms">Mechanisms</a> / <a href="#fix">Find the problem</a> / ${esc(C.t)}</div>`+h1(C.t)+`<p class="lead2">${esc(C.s)}</p><p class="fixtime"><b id="fixm">0 minutes</b> used</p><h2>Pick a test</h2><div id="fixt">${C.c.map(([t,,m],i)=>`<div class="ftest"><button type="button" class="opt" data-i="${i}"><span>${esc(t)}</span><span class="dim">${m} min</span></button><p hidden></p></div>`).join("")}</div><h2>What is wrong?</h2><div id="fixa">${shuffle(C.a.map((x,i)=>[x,i])).map(([x,i])=>`<button type="button" class="opt" data-a="${i}" disabled>${esc(x)}</button>`).join("")}</div><p class="say" id="fixs" aria-live="polite">Do at least one test first.</p>${videoSlot("fix-"+id,C.t)}<div class="list">${link("#lesson-"+C.u,"Go to the lesson",lessonName(C.u))}${link("#fix","More problems","")}</div>`;
}
function runFix(id){
  const C=CASES[id]; if(!C)return; let m=0,bad=0;
  $("#fixt").onclick=e=>{const b=e.target.closest(".opt"); if(!b||b.disabled)return; const [,r,t]=C.c[b.dataset.i]; m+=t; b.disabled=true; b.classList.add("on"); const p=b.nextElementSibling; p.hidden=false; p.innerHTML=`<b>You see:</b> ${esc(r)}`; $("#fixm").textContent=m+(m===1?" minute":" minutes"); $$("#fixa .opt").forEach(x=>{if(!x.classList.contains("wrong"))x.disabled=false}); if(!bad)$("#fixs").textContent="Do more tests, or name the cause."};
  $("#fixa").onclick=e=>{const b=e.target.closest(".opt"); if(!b||b.disabled)return; if(b.dataset.a==="0"){b.classList.add("right"); $$("#fixa .opt,#fixt .opt").forEach(x=>x.disabled=true); const best=Math.min(...C.c.map(c=>c[2])); $("#fixs").innerHTML=`<b>Yes.</b> ${esc(C.why)} You used ${m} ${m===1?"minute":"minutes"}.`; Members.record("fix",id,Math.max(0,100-bad*40)); keep("fix",id,o=>({m:o.m?Math.min(o.m,m):m,t:now()}))} else {bad++; m+=10; b.classList.add("wrong"); b.disabled=true; $("#fixm").textContent=m+" minutes"; $("#fixs").innerHTML="<b>Not that.</b> You lost 10 minutes on the wrong fix. Read your test results again."}};
}

/* ---------- skill checks with a mentor ---------- */
const skillTries=id=>((load().skills||{})[id]||{}).l||[], skillPass=id=>skillTries(id).some(x=>x.p&&x.w!=="self");
const skillBadge=id=>skillPass(id)?"Signed off ✓":skillTries(id).length?"Keep going":"";
const roleName=r=>(ROLES.find(x=>x[0]===r)||[0,"Everyone"])[1];
function skillsPage(){
  const p=profile(), mine=new Set((p&&p.roles)||[]), n=Object.keys(SKILLS).filter(skillPass).length, due=dueList().length;
  const row=i=>link("#skill-"+i,SKILLS[i].t,SKILLS[i].goal,skillBadge(i)||`${SKILLS[i].min>=600?"A few weeks":SKILLS[i].min+" min"}`,"skill");
  const order=[...new Set(Object.values(SKILLS).map(s=>s.role))].sort((a,b)=>mine.has(b)-mine.has(a));
  return `<div class="headic">${icon("skill",36)}${h1("Skill checks")}</div><p>Show that you can do it for real. A mentor or a trained teammate watches and signs.</p><div class="stats">${stat(`${n} of ${Object.keys(SKILLS).length}`,"signed off")}${stat(labIds.filter(labDone).length+" of "+labIds.length,"experiments finished")}${stat(due,"things to review")}</div>${due?`<p><a class="btn main" href="#review">Review now</a></p>`:""}`+
  order.map(r=>`<h2>${esc(roleName(r))}${mine.has(r)?` <i class="step now">Your role</i>`:""}</h2><div class="list">${Object.keys(SKILLS).filter(i=>SKILLS[i].role===r).map(row).join("")}</div>`).join("");
}
function skillPage(id){
  const S=SKILLS[id]; if(!S)return skillsPage();
  return `<div class="crumb"><a href="#skills">Skill checks</a> / ${esc(S.t)}</div>`+h1(S.t)+`<p class="lead2">${esc(S.goal)}</p><p class="dim">${S.min>=600?"Takes a few weeks.":`About ${S.min} minutes.`} ${esc(roleName(S.role))}.</p>
  <div class="cols2"><section><h2>Know this first</h2><ul>${S.u.map(k=>`<li>${lessonLink(k)}</li>`).join("")}${S.lab?`<li><a class="under" href="#lab-${S.lab}">Experiment: ${esc(LABS[S.lab].t)}</a></li>`:""}</ul></section><section><h2>You need</h2><ul>${S.tools.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></section></div>
  <h2>What to do</h2><ol class="steps3">${S.steps.map(x=>`<li>${esc(x)}</li>`).join("")}</ol><h2>Hand in</h2><p>${esc(S.hand)}</p>
  <h2>What often goes wrong</h2><ul>${S.fail.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>${videoSlot("skill-"+id,S.t)}
  <h2>Mentor sign-off</h2><form class="box" id="signf"><p>The person who watched fills this in. You pass with 80% and no "Not yet".</p>${S.rub.map((x,i)=>`<fieldset class="rub"><legend>${esc(x)}</legend>${choices("r"+i,[[0,"Not yet"],[1,"With help"],[2,"Alone"]])}</fieldset>`).join("")}
  <div class="fields"><label>Who watched? <input type="text" name="by" maxlength="30" autocomplete="off"></label><label>They are <select name="w"><option value="mentor">a mentor</option><option value="mate">a trained teammate</option><option value="self">nobody, I am practicing</option></select></label></div><label>What to do better next time <textarea name="note" rows="2" maxlength="300"></textarea></label><p class="err" role="alert"></p><button class="main">Save this try</button></form><div id="tries"></div>
  <div class="list">${link("#skills","All skill checks","")}</div>`;
}
function runSkill(id){
  const S=SKILLS[id]; if(!S)return; const f=$("#signf"), show=()=>{const l=skillTries(id); $("#tries").innerHTML=l.length?`<h2>Your tries</h2>${l.slice().reverse().map(x=>`<div class="snote"><b>${x.w==="self"?"Practice":x.p?"Passed":"Not yet"}, ${x.s}%</b> <span class="dim">${day(x.t)}${x.w==="self"?"":`, watched by ${esc(x.by)}`}</span>${x.n?`<p>${esc(x.n)}</p>`:""}${x.z&&x.z.length?`<p class="small">Work on: ${x.z.map(i=>esc(S.rub[i])).join("; ")}</p>`:""}</div>`).join("")}<p class="dim">You can try again as often as you like.</p>`:""}; show();
  f.onsubmit=e=>{e.preventDefault(); const er=f.querySelector(".err"), r=S.rub.map((_,i)=>{const x=f.querySelector(`[name="r${i}"]:checked`);return x?+x.value:null}), w=f.elements.w.value, by=f.elements.by.value.trim(); if(r.includes(null)){er.textContent="Rate every line.";return} if(w!=="self"&&by.length<2){er.textContent="Add the name of the person who watched.";return} er.textContent="";
    const s=Math.round(r.reduce((a,b)=>a+b,0)/r.length*50), p=s>=80&&!r.includes(0), z=r.map((x,i)=>x<2?i:-1).filter(i=>i>=0); keep("skills",id,o=>({l:[...(o.l||[]),{t:now(),s,p,w,by:by.slice(0,30),n:f.elements.note.value.trim().slice(0,300),z}].slice(-8)})); if(w!=="self")Members.record("skill",id,p?s:Math.min(79,s)); f.reset(); show(); $("#tries").scrollIntoView({block:"nearest",behavior:calm?"auto":"smooth"})};
}

/* ---------- review: old things come back after 3, 14, 45 and 90 days ---------- */
const GAPS=[3,14,45,90];
function dueList(at=Date.now()){
  const d=load(), rev=d.rev||{}, out=[]; const add=(key,t0)=>{const r=rev[key]||{n:0,t:t0}; if(r.t&&at-new Date(r.t)>=GAPS[Math.min(r.n,3)]*864e5)out.push(key)};
  for(const k in rev)if(k.startsWith("lab:")&&LABS[k.slice(4)])add(k); const passed={}; for(const r of d.log||[])if(r.k==="post"&&r.s>=80&&!passed[r.i])passed[r.i]=r.t; for(const u in passed)if((QX[u]||[]).length)add("unit:"+u,passed[u]); return out;
}
const reviewPage=()=>`<div class="crumb"><a href="#progress">My progress</a> / Review</div><div class="headic">${icon("again",36)}${h1("Review")}</div><p>Things you learned before come back after 3, 14, 45 and 90 days. This shows what really stuck.</p><div id="rev"></div>`;
function runReview(){
  const box=$("#rev"), due=shuffle(dueList()).slice(0,8); if(!due.length){const n=Object.keys(load().rev||{}).length; box.innerHTML=`<div class="box"><p><b>Nothing to review today.</b></p><p>${n?"Come back in a few days.":"Finish a unit or an experiment first. It shows up here 3 days later."}</p><a class="btn" href="#labs">Go to the experiments</a></div>`;return}
  const qs=due.map(k=>{const [t,i]=k.split(":"), pool=t==="lab"?LABS[i].q:QX[i], [q,right,bad,why]=pool[Math.floor(Math.random()*pool.length)]; return {k,q,right,bad,why,go:t==="lab"?LABS[i].u[0]:i+"-0"}});
  box.innerHTML=`<div class="box" id="revq"></div><p id="revend" aria-live="polite"></p>`;
  askBox($("#revq"),qs,r=>{const d=load(); d.rev=d.rev||{}; qs.forEach((q,i)=>{const o=d.rev[q.k]||{n:0}; d.rev[q.k]={n:r[i]?Math.min(3,o.n+1):0,t:now()}}); save(d); const n=r.filter(Boolean).length; Members.record("review","all",n/r.length*100); $("#revend").innerHTML=`<b>You still knew ${n} of ${r.length}.</b> ${n<r.length?"The ones you missed come back in 3 days.":"They come back later, after a longer break."}`});
}

/* ---------- team page: who can do what, and who is the backup ---------- */
function teamSkills(T,box){
  const S=teamStats(T), rows=S.rows, name=Object.fromEntries(T.members.map(m=>[m.id,m.name])), ok={}; for(const r of rows)if(r.k==="skill"&&r.s>=80&&SKILLS[r.i])(ok[r.i]=ok[r.i]||new Set()).add(r.m);
  const list=Object.keys(SKILLS).map(i=>({i,n:[...(ok[i]||[])].filter(m=>name[m])})), rev=rows.filter(r=>r.k==="review"), labs=new Set(rows.filter(r=>r.k==="lab"&&r.s===100).map(r=>r.m+r.i)).size, has=rows.some(r=>["skill","lab","review","fix"].includes(r.k));
  const html=`<h2 id="skillmap">Who can do what</h2><p class="dim">Signed off by a mentor or a trained teammate. A skill with one name needs a backup before that person graduates.</p>${has?`<div class="stats">${stat(list.filter(x=>x.n.length>1).length+" of "+list.length,"skills with a backup")}${stat(labs,"experiments finished, all together")}${stat(rev.length?r0(avg(rev.map(r=>r.s))):"-","still remembered in reviews")}</div>`:""}<div class="scroll"><table class="stack"><thead><tr><th>Skill</th><th>Signed off</th><th>Next step</th></tr></thead><tbody>${list.map(x=>`<tr><td data-label="Skill"><a class="under" href="#skill-${x.i}">${esc(SKILLS[x.i].t)}</a></td><td data-label="Signed off">${x.n.length?x.n.map(m=>esc(name[m])).join(", "):"-"}</td><td data-label="Next step">${x.n.length>1?"Covered":x.n.length?`<b>Train a backup</b>`:"Nobody yet"}</td></tr>`).join("")}</tbody></table></div><p class="btns"><button type="button" id="evi">Save evidence without names (CSV)</button></p>`;
  const h=[...box.querySelectorAll("h2")].find(x=>x.textContent==="Month by month"); h?h.insertAdjacentHTML("beforebegin",html):box.insertAdjacentHTML("beforeend",html);
  $("#evi").onclick=()=>csv([["What","Item","People","Before %","After %","Note"],...S.byU.map(x=>["Unit",x.u.title,x.n,Math.round(x.a),Math.round(x.b),"First pretest and first posttest, same people"]),...list.map(x=>["Skill check",SKILLS[x.i].t,x.n.length,"","","Signed off by a mentor or trained teammate"]),["Experiments","Finished, all together",labs,"","",""],["Review","Average on delayed questions",new Set(rev.map(r=>r.m)).size,"",rev.length?Math.round(avg(rev.map(r=>r.s))):"","Asked again after 3 to 90 days"],["Team","Members",T.members.length,"","","Saved "+now().slice(0,10)]],(T.sample?"example-":"")+"team-evidence-no-names.csv");
}

/* ---------- after every page change ---------- */
function runLabPages(page,id,extra){
  main.querySelectorAll(".lab").forEach(labPaint);
  if(page==="lab")runLab(id); if(page==="labs")runLabs(); if(page==="fix")runFix(id); if(page==="skill")runSkill(id); if(page==="review")runReview();
  if(page==="mechanisms")main.insertAdjacentHTML("afterbegin",mechTabs("mechanisms"));
  if(page==="progress"){const n=dueList().length, a=main.querySelector(".stats"); if(a)a.insertAdjacentHTML("afterend",`<p class="btns"><a class="btn${n?" main":""}" href="#review">${n?`Review ${n} ${n===1?"thing":"things"} you learned`:"Review"}</a><a class="btn" href="#skills">Skill checks</a></p>`)}
}
