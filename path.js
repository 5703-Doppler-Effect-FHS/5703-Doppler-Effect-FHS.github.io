// Welcome survey, learning path, lesson levels, lesson reviews and the confidence check at the end of a section.

/* ---------- lesson levels: one letter per lesson, B, I or A ---------- */
const LESSONLEVEL={start1:"BB",start2:"BB",cad1:"BB",cad2:"IA",cad4:"BI",cad3:"IA",build1:"BB",build2:"BI",build3:"II",build5:"BI",build6:"BI",build7:"IA",wire1:"BBBI",wire2:"II",build4:"BI",mech2:"IA",mech3:"IA",mech4:"IIAA",code0:"BB",code1:"BB",code2:"BI",code3:"IA",code4:"IA",code8:"AA",code5:"IA",code6:"IA",code7:"IA",comp1:"BI",comp2:"BI",team1:"BI",team2:"II",team3:"IA"};
const LEVELNAME={B:"Beginner",I:"Intermediate",A:"Advanced"};
const lessonLevel=(u,n)=>(LESSONLEVEL[u.id]||"")[n]||u.level[0];
const levelTag=k=>`<i class="lv lv${k}">${LEVELNAME[k]}</i>`;
const levelRange=u=>{const k=[..."BIA"].filter(x=>u.lessons.some((l,i)=>lessonLevel(u,i)===x));return k.length>1?`${LEVELNAME[k[0]]} to ${LEVELNAME[k[k.length-1]]}`:LEVELNAME[k[0]]};

/* ---------- roles and the order to learn their units ---------- */
const ROLES=[
  ["build","Building","Screws, tools, frames and drivetrains",["build1","build2","build3","build4","build5","build6","build7"]],
  ["cad","Design and CAD","Drawing parts in Fusion and printing them",["cad1","cad2","cad4","cad3"]],
  ["wire","Wiring","Hubs, cables and neat electronics",["wire1","wire2"]],
  ["mech","Mechanisms","Gears, arms, intakes and shooters",["build4","mech2","mech3","mech4"]],
  ["code","Coding","TeleOp, auto and sensors",["code0","code1","code2","code3","code4","code8","code5","code6","code7"]],
  ["comp","Driving and strategy","Match day, scouting and game plans",["comp1","comp2"]],
  ["team","Portfolio, awards and outreach","Judging and keeping the team going",["team1","team2","team3"]],
  ["new","Not sure yet","Start with the basics",[]]];
const EXP=["Total beginner","Beginner","Intermediate","Advanced","Expert"];
const profile=()=>load().profile||null;
const learnPath=(p=profile())=>{if(!p||!p.roles||!p.roles.length)return [];
  return [...new Set(["start1","start2",...ROLES.filter(r=>p.roles.includes(r[0])).flatMap(r=>r[3])])].filter(id=>findUnit(id))};

/* What students see for each section. The ids (start, cad, build...) stay the same, so saved answers still line up. */
const CONFLABEL={ai:["AI in Engineering","Using AI to design and code, and checking its work."],start:["FTC Fundamentals","How a season and a match work, and the words teams use."],cad:["CAD & Fusion","Modeling parts and assemblies in Fusion and getting them ready to make."],build:["Fabrication","Hardware, tools, frames, materials and putting a robot together."],wire:["Electronics & Wiring","Hubs, motors, sensors, batteries and reliable cables."],mech:["Mechanical Design","Gears, belts, arms, intakes and shooters."],code:["Programming","TeleOp, autonomous, sensors and robot control."],comp:["Competition Preparation & Strategy","Match prep, competition procedures, field rules, alliance collaboration and strategy."],team:["Team Operations","The engineering portfolio, judging, awards, outreach and running the team."]};
const confName=c=>(CONFLABEL[c.id]||[c.name])[0];
const SCALE=[[1,"I've never done this before"],[2,"I understand the basics"],[3,"I can do this with some help"],[4,"I can do this independently"],[5,"I could teach someone else"],[0,"I haven't tried this yet"]];
const scaleKey=()=>`<ul class="scalekey">${SCALE.map(([v,t])=>`<li><b>${v||"N/A"}</b> ${t}</li>`).join("")}</ul>`;
const scaleChoices=(name,picked)=>choices(name,SCALE.map(([v,t])=>[v,`<span aria-hidden="true">${v||"N/A"}</span><span class="vh">${v?v+", ":""}${t}</span>`]),picked);

/* ---------- small pop up ---------- */
let pop;
function closePop(){if(pop){const d=pop;pop=null;d.close();d.remove()}}
function openPop(html,onclose){
  closePop(); const d=document.createElement("dialog"); d.className="pop"; d.innerHTML=html; document.body.append(d); pop=d;
  d.addEventListener("cancel",e=>{e.preventDefault();onclose&&onclose();closePop()});
  d.showModal(); return d;
}
const choices=(name,list,picked)=>`<div class="chs">${list.map(([v,t])=>`<label><input type="radio" name="${name}" value="${v}"${String(picked)===String(v)?" checked":""}><span>${t}</span></label>`).join("")}</div>`;

/* ---------- welcome and survey ---------- */
const flag={get:k=>{try{return localStorage.getItem(k)}catch(e){return flag[k]||null}},set:(k,v)=>{flag[k]=v;try{localStorage.setItem(k,v)}catch(e){}}};
const needsWelcome=()=>!flag.get("welcomed")&&!Members.me&&!profile();
function welcomePage(step){
  if(step==="survey")return `<div class="crumb"><a href="#home">Lessons</a> / Start survey</div>`+h1(profile()?"Change your answers":"Start survey")+`<p>About one minute. There are no wrong answers. We ask again later to see how much you grew.</p><form id="survey"></form>`;
  return waveHero(`${h1("The Beginner's Guide To Robotics")}<div class="btns"><a class="btn main" href="#welcome-survey">Take the one minute survey</a><a class="btn" id="skipw" href="#home">Browse all lessons</a></div><p class="small">Been here before? <a class="under" id="signw" href="#signin">Sign in</a></p>`);
}
function runWelcome(step){
  ["#skipw","#signw"].forEach(q=>{const a=$(q); if(a)a.onclick=()=>flag.set("welcomed","1")});
  const f=$("#survey"); if(!f)return;
  const old=profile()||{}, roles=new Set(old.roles||[]), conf=old.conf||{};
  const lock=old.conf&&Object.keys(old.conf).length;
  f.innerHTML=`<h2>What do you do, or want to do?</h2><p class="dim">Pick all that fit.</p><div class="roles">${ROLES.map(([id,t,s])=>`<label style="--c:${TONE[id]||TONE.tips}"><input type="checkbox" name="role" value="${id}"${roles.has(id)?" checked":""}><span><b>${icon(id,22)}${t}</b><br><span class="dim">${s}</span></span></label>`).join("")}</div>
  ${lock?`<p class="dim">Your starting answers are kept as they are, so we can compare later.</p>`:`<h2>How experienced are you overall?</h2>${choices("exp",EXP.map((t,i)=>[i+1,t]),old.exp)}
  <h2>Where Are You Now?</h2><p>Pick a number for each area. We ask again after you finish a subject, so you and the team can see what the lessons changed. It is not graded.</p>${scaleKey()}<div class="confs">${SITE.categories.map(c=>`<fieldset style="--c:${TONE[c.id]}"><legend>${esc(confName(c))}</legend><p class="dim small">${(CONFLABEL[c.id]||["",""])[1]}</p>${scaleChoices("c-"+c.id,conf[c.id])}</fieldset>`).join("")}</div>`}
  <p class="err" role="alert"></p><button class="main">Show my path</button>`;
  // "not sure" stands on its own
  f.onchange=e=>{f.querySelector(".err").textContent=""; if(e.target.name==="role"&&e.target.checked)f.querySelectorAll('[name="role"]').forEach(x=>{if(x!==e.target&&(e.target.value==="new"||x.value==="new"))x.checked=false})};
  f.onsubmit=e=>{e.preventDefault(); const er=f.querySelector(".err"), picked=[...f.querySelectorAll('[name="role"]:checked')].map(x=>x.value);
    if(!picked.length){er.textContent="Pick at least one thing you do. \"Not sure yet\" is fine.";return}
    const p={...old,roles:picked,at:Date.now()};
    if(!lock){const get=n=>{const x=f.querySelector(`[name="${n}"]:checked`);return x?+x.value:null};
      p.exp=get("exp"); p.conf={}; for(const c of SITE.categories)p.conf[c.id]=get("c-"+c.id); p.scale=2;
      if(!p.exp){er.textContent="Pick how experienced you are overall.";return}
      const miss=SITE.categories.find(c=>p.conf[c.id]==null); if(miss){er.textContent=`Pick a number, or N/A, for ${confName(miss)}.`;return}
      p.t=new Date().toISOString()}
    const d=load(); d.profile=p; save(d); flag.set("welcomed","1"); location.hash="home"};
}

/* ---------- confidence again, after a whole section ---------- */
const sectionDone=(c,d=load())=>c.units.every(u=>isDone(d,u));
const needsCheck=c=>{const d=load(),p=d.profile;return !!(p&&p.conf&&p.conf[c.id]&&!(p.end||{})[c.id]&&sectionDone(c,d))};
function confidenceCheck(cat){
  const c=SITE.categories.find(x=>x.id===cat); if(!c||!needsCheck(c))return;
  const start=profile().conf[cat];
  const d=openPop(`<form><h2>You finished ${esc(c.name)}</h2><p>Do you feel more confident than when you started?</p>${choices("more",[["yes","Yes"],["same","About the same"],["no","No"]])}
    <p>Rate yourself again for <b>${esc(confName(c))}</b>. You said <b>${start} of 5</b> at the start.</p>${scaleKey()}${scaleChoices("level")}
    <p class="err" role="alert"></p><div class="between"><button type="button" data-later>Ask me later</button><button class="main">Save</button></div></form>`);
  d.querySelector("[data-later]").onclick=closePop;
  d.querySelector("form").onsubmit=e=>{e.preventDefault(); const more=d.querySelector('[name="more"]:checked'), level=d.querySelector('[name="level"]:checked');
    if(!more||!level){d.querySelector(".err").textContent="Answer both questions, or pick Ask me later.";return}
    const x=load(); (x.profile.end=x.profile.end||{})[cat]={t:new Date().toISOString(),more:more.value,level:+level.value||null}; save(x); closePop(); decorate(...location.hash.slice(1).split("-"))};
}

/* ---------- lesson reviews, no name attached ---------- */
const who2=()=>Members.me?Members.me.id:"guest";
const rated=k=>(flag.get("rated:"+who2())||"").split(",").includes(k);
const setRated=k=>flag.set("rated:"+who2(),(flag.get("rated:"+who2())||"")+","+k);
const skipped=new Set();
const lessonOf=k=>{const [u,n]=k.split("-"),x=findUnit(u);return x&&x.lessons[n]?{u:x,l:x.lessons[n],n:+n}:null};
const starRow=()=>`<div class="stars" role="radiogroup" aria-label="Stars out of 5">${[1,2,3,4,5].map(n=>`<span class="star"><i></i>${[n-.5,n].map(v=>`<button type="button" role="radio" aria-checked="false" aria-label="${v} out of 5 stars" data-v="${v}"></button>`).join("")}</span>`).join("")}<b class="starn">Pick stars</b></div>`;
const REVIEWTAGS=["Easy to Follow","Helpful Video","Useful Example","Too Difficult","Too Easy","Needs More Examples","Confusing Explanation","Incorrect Information","Broken Feature","Other"];
function reviewPop(key){
  const x=lessonOf(key); if(!x)return;
  let stars=0;
  const skip=()=>{skipped.add(key)};
  const d=openPop(`<form novalidate><h2>How Was This Lesson?</h2><p><b>${esc(x.l.title)}</b> <span class="dim">(${esc(x.u.title)})</span></p><p class="dim small">Your name is not saved with it. Only team leaders can read it. Stars alone are enough.</p>
    ${starRow()}<fieldset class="tags"><legend>Anything that fits? (optional)</legend>${REVIEWTAGS.map(t=>`<label><input type="checkbox" name="tag" value="${t}"><span>${t}</span></label>`).join("")}</fieldset><label>Comments (optional)<textarea name="why" rows="2" maxlength="600"></textarea></label>
    <p class="err" role="alert"></p><div class="between"><button type="button" data-skip>Skip</button><button class="main">Send Review</button></div></form>`,skip);
  const row=d.querySelector(".stars"), paint=v=>{row.querySelectorAll(".star").forEach((s,i)=>s.firstChild.style.width=Math.max(0,Math.min(1,v-i))*100+"%");row.querySelector(".starn").textContent=v?`${v} of 5`:"Pick stars"};
  row.querySelectorAll("button").forEach(b=>{b.onclick=()=>{stars=+b.dataset.v;paint(stars);row.querySelectorAll("button").forEach(o=>o.setAttribute("aria-checked",o===b))};b.onmouseenter=()=>paint(+b.dataset.v)});
  row.onmouseleave=()=>paint(stars);
  d.querySelector("[data-skip]").onclick=()=>{skip();closePop()};
  d.querySelector("form").onsubmit=e=>{e.preventDefault(); const f=e.target, why=f.elements.why.value.trim(), tags=[...f.querySelectorAll('[name="tag"]:checked')].map(c=>c.value), er=d.querySelector(".err");
    if(!stars){er.textContent="Pick a number of stars, or press Skip.";return}
    Members.review({lesson:key,stars,why,better:"",tags}); setRated(key); closePop();
    const b=$("#ratebtn"); if(b&&b.dataset.k===key){b.disabled=true;b.textContent="Thanks for the review"}
    toast("Thanks for the review.")};
}
function toast(t){const e=document.createElement("div");e.className="toast";e.setAttribute("role","status");e.textContent=t;document.body.append(e);setTimeout(()=>e.remove(),2600)}
let openLesson=null, openedAt=Date.now();
// called on every page change: asks about the lesson you are leaving
function leftLesson(page,id,extra){
  const now=page==="lesson"&&lessonOf(id+"-"+extra)?id+"-"+extra:null, was=openLesson; openLesson=now;
  const stayed=Date.now()-openedAt; openedAt=Date.now();   // only ask people who spent a minute on the lesson
  closePop();
  if(was&&was!==now&&stayed>60000&&!rated(was)&&!skipped.has(was))reviewPop(was);
}

/* ---------- what gets added to each page ---------- */
const unitGroups=(u,row)=>[..."BIA"].map(k=>{const list=u.lessons.map((l,i)=>[l,i]).filter(([,i])=>lessonLevel(u,i)===k);return list.length?`<h3 class="lvh">${levelTag(k)}</h3>${list.map(([l,i])=>row(l,i)).join("")}`:""}).join("");
function decorate(page,id,extra){
  const d=load(), p=d.profile, path=learnPath(p), next=path.find(x=>!isDone(d,findUnit(x))), h=main.querySelector("h1");
  main.querySelectorAll(".pathbox,.credit,.confask").forEach(e=>e.remove());
  const chip=(x,i)=>{const u=findUnit(x);return `<li style="--c:${TONE[u.cat.id]}" class="${isDone(d,u)?"did":x===next?"now":""}"><a href="#unit-${x}"><i>${i+1}</i>${icon(x,20)}${esc(u.title)}${isDone(d,u)?" ✓":""}</a></li>`};
  if(!page||page==="home"){
    const box=document.createElement("section"); box.className="pathbox";
    box.innerHTML=path.length?`<h2>Your learning path</h2><p class="dim">${next?"Follow the numbers. The highlighted one is next.":"You finished your whole path."}</p><ol class="path">${path.map(chip).join("")}</ol><p class="small"><a class="under" href="#welcome-survey">Change what I do</a></p>`
      :p?"":`<p class="ask">Not sure where to start? <a class="under" href="#welcome-survey">Take the one minute survey</a></p>`;
    const tiles=main.querySelector(".tile.subject"); if(tiles&&box.innerHTML){const g=tiles.parentElement, before=g.previousElementSibling&&g.previousElementSibling.tagName==="H2"?g.previousElementSibling:g; before.before(box)}
    main.querySelectorAll(".tile.subject").forEach(a=>{const c=a.hash.replace("#cat-",""); a.classList.toggle("need",path.some(x=>!isDone(d,findUnit(x))&&findUnit(x).cat.id===c))});
    const credit=document.createElement("p"); credit.className="credit dim"; credit.textContent="Made by Ethan Jiang, December 2026"; main.append(credit);
  }
  if(page==="cat"){
    const c=SITE.categories.find(x=>x.id===id); if(!c)return;
    main.querySelectorAll(".list a.withpic").forEach(a=>{const u=a.hash.replace("#unit-",""), k=path.indexOf(u); a.classList.toggle("need",k>=0&&!isDone(d,findUnit(u))); if(k>=0&&!a.querySelector(".step")){const b=a.querySelector("span:not(.th) br"); if(b)b.insertAdjacentHTML("beforebegin",` <i class="step${u===next?" now":""}">${u===next?"Start here":"Step "+(k+1)}</i>`)}});
    const mine=path.filter(x=>findUnit(x).cat.id===id), list=main.querySelector(".list");
    if(mine.length&&list){const box=document.createElement("div"); box.className="pathbox"; box.innerHTML=`<p><b>Learn these in this order</b></p><ol class="path">${mine.map(x=>chip(x,path.indexOf(x))).join("")}</ol>`; list.before(box)}
    if(needsCheck(c)&&list){const b=document.createElement("div"); b.className="box confask"; b.innerHTML=`<p><b>You finished this section.</b> Do you feel more confident?</p><button type="button" class="main">Rate again</button>`; list.before(b); b.querySelector("button").onclick=()=>confidenceCheck(id)}
  }
  if(page==="unit"){
    // lessons with no word picture borrow their 3D model's picture
    main.querySelectorAll('.list a[href^="#lesson-"] .th:empty').forEach(t=>{const g=GUIDE[t.parentElement.hash.replace("#lesson-","")];if(g&&g.m)t.innerHTML=`<img src="m3d-${g.m[0]}.webp" alt="" loading="lazy" style="width:100%;display:block">`});
    const k=path.indexOf(id); if(k>=0&&h){const b=document.createElement("p"); b.className="pathbox small"; const nx=path[k+1]; b.innerHTML=`<i class="step${id===next?" now":""}">Step ${k+1} of ${path.length} on your path</i>${nx?` <span class="dim">then</span> <a class="under" href="#unit-${nx}">${esc(findUnit(nx).title)}</a>`:""}`; (h.closest(".headic")||h).after(b)}
  }
  if(page==="lesson"){
    const x=lessonOf(id+"-"+extra); if(!x)return; const k=id+"-"+extra;
    if(!main.querySelector(".lvline")){h.insertAdjacentHTML("afterend",`<p class="lvline">${levelTag(lessonLevel(x.u,x.n))}</p>`)}
    const list=[...main.querySelectorAll(":scope > .list")].pop();
    if(list&&!$("#ratebtn")){list.insertAdjacentHTML("beforebegin",`<p class="rate"><button type="button" id="ratebtn" data-k="${k}"${rated(k)?" disabled":""}>${rated(k)?"You reviewed this lesson":"Rate this lesson"}</button></p>`); $("#ratebtn").onclick=()=>reviewPop(k)}
  }
}

/* ---------- survey answers and reviews on the team stats page ---------- */
function teamExtra(T,box){
  const avg1=l=>l.length?(l.reduce((a,b)=>a+b,0)/l.length).toFixed(1):"-";
  const profs=T.members.map(m=>({name:m.name,p:m.profile})).filter(x=>x.p&&x.p.conf);
  const rows=SITE.categories.map(c=>{const start=profs.map(x=>x.p.conf[c.id]).filter(Boolean), pair=profs.filter(x=>x.p.conf[c.id]&&((x.p.end||{})[c.id]||{}).level);
    return {c,n:start.length,s:avg1(start),m:pair.length,a:avg1(pair.map(x=>x.p.conf[c.id])),b:avg1(pair.map(x=>x.p.end[c.id].level)),yes:pair.filter(x=>x.p.end[c.id].more==="yes").length}});
  const reviews=(T.reviews||[]).filter(r=>lessonOf(r.lesson)&&r.stars>0).sort((a,b)=>a.t<b.t?1:-1), by={};
  for(const r of reviews)(by[r.lesson]=by[r.lesson]||[]).push(r);
  const name=k=>{const x=lessonOf(k);return `${x.u.title}: ${x.l.title}`};
  const list=Object.entries(by).map(([k,l])=>({k,l,av:l.reduce((a,r)=>a+ +r.stars,0)/l.length})).sort((a,b)=>a.av-b.av);
  box.insertAdjacentHTML("beforeend",`<h2>Confidence, start and after</h2><p class="dim small">From the start survey (${profs.length} ${profs.length===1?"person":"people"}) and the question asked after finishing a section. Out of 5. "Start" and "After" compare the same people.</p>
  ${profs.length?`<div class="scroll"><table><thead><tr><th>Section</th><th class="n">All at start</th><th class="n">Finished</th><th class="n">Start</th><th class="n">After</th><th class="n">Feel more confident</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${esc(confName(r.c))}</td><td class="n">${r.s}</td><td class="n">${r.m}</td><td class="n">${r.a}</td><td class="n">${r.b}</td><td class="n">${r.m?`${r.yes} of ${r.m}`:"-"}</td></tr>`).join("")}</tbody></table></div><p class="btns"><button type="button" id="ccsv">Save survey answers (CSV)</button></p>`:`<p class="dim">No survey answers yet.</p>`}
  <h2>Lesson reviews</h2><p class="dim small">Anonymous. Lowest rated first.</p>
  ${list.length?list.map(({k,l,av})=>`<details class="rv"><summary><b>${av.toFixed(1)} ★</b> ${esc(name(k))} <span class="dim">(${l.length})</span></summary>${l.map(r=>`<div><b>${+r.stars} ★</b> <span class="dim">${esc(String(r.t).slice(0,10))}</span>${r.tags?`<p class="dim small">${esc([].concat(r.tags).join("; "))}</p>`:""}${r.why?`<p><b>Comment:</b> ${esc(r.why)}</p>`:""}${r.better?`<p><b>Improve:</b> ${esc(r.better)}</p>`:""}</div>`).join("")}</details>`).join("")+`<p class="btns"><button type="button" id="rcsv">Save reviews (CSV)</button></p>`:`<p class="dim">No reviews yet.</p>`}`);
  const ex=T.sample?"example-":"", on=(i,f)=>{const b=box.querySelector("#"+i);if(b)b.onclick=f};
  on("ccsv",()=>csv([["Name","Roles","Overall experience at start",...SITE.categories.flatMap(c=>[c.name+" start",c.name+" after",c.name+" more confident"])],...profs.map(({name,p})=>[name,(p.roles||[]).join(" "),EXP[p.exp-1]||"",...SITE.categories.flatMap(c=>{const e=(p.end||{})[c.id]||{};return [p.conf[c.id]||"",e.level||"",e.more||""]})])],ex+"team-survey.csv"));
  on("rcsv",()=>csv([["Date","Lesson","Stars","Comment","How to improve","Tags"],...reviews.map(r=>[String(r.t).slice(0,10),name(r.lesson),r.stars,r.why,r.better,[].concat(r.tags||[]).join("; ")])],ex+"lesson-reviews.csv"));
}
