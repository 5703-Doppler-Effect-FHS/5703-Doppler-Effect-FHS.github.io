// Lesson text, 3D models, calculators and awards pages. The words themselves are in guides.js.
const inline=s=>esc(s).replace(/`([^`]+)`/g,"<code>$1</code>").replace(/\*\*([^*]+)\*\*/g,"<b>$1</b>").replace(/\[([^\]]+)\]\(([^)\s]+)\)/g,(m,t,u)=>`<a class="under" href="${u}"${u[0]==="#"?"":` target="_blank" rel="noopener"`}>${t}</a>`);
function md(t){
  const out=[], L=t.trim().split("\n"); let i=0;
  while(i<L.length){const l=L[i];
    if(l.startsWith("```")){const c=[];i++;while(i<L.length&&!L[i].startsWith("```"))c.push(L[i++]);i++;out.push(`<pre class="code" tabindex="0" aria-label="Code example">${esc(c.join("\n"))}</pre>`);continue}
    if(l.startsWith("## ")){out.push(`<h3>${inline(l.slice(3))}</h3>`);i++;continue}
    if(l.startsWith("> ")){out.push(`<p class="tip">${inline(l.slice(2))}</p>`);i++;continue}
    if(l[0]==="|"){const r=[];while(i<L.length&&L[i][0]==="|")r.push(L[i++].slice(1,-1).split("|").map(c=>inline(c.trim())));out.push(`<div class="scroll"><table><thead><tr>${r[0].map(c=>`<th>${c}</th>`).join("")}</tr></thead><tbody>${r.slice(1).map(x=>`<tr>${x.map(c=>`<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`);continue}
    const li=/^(- |\d+\. )/; if(li.test(l)){const o=/^\d/.test(l),r=[];while(i<L.length&&li.test(L[i]))r.push(`<li>${inline(L[i++].replace(li,""))}</li>`);out.push(o?`<ol>${r.join("")}</ol>`:`<ul>${r.join("")}</ul>`);continue}
    if(l.trim())out.push(`<p>${inline(l)}</p>`); i++;
  } return out.join("");
}
/* pictures for key terms */
const cell=(s,k,alt)=>{const S=SHEETS[s],i=S.i[k][0];return `<div class="cell" role="img" aria-label="${esc(alt)}" style="background-image:url(${S.src});background-size:${S.cols*100}% ${S.rows*100}%;background-position:${100*(i%S.cols)/(S.cols-1)}% ${100*Math.floor(i/S.cols)/(S.rows-1)}%"></div>`};

/* ---------- 3D models ---------- */
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
const model3d=(id,big)=>{const m=MECHS[id];return `<figure class="m3${big?" big":""}" data-m="${id}"><div class="stage"><button type="button" class="open3d" aria-label="Open the ${esc(m.t.toLowerCase())} in 3D">${calm&&SHEETS.models.i[id]?cell("models",id,m.t):`<img src="m3d-${id}.webp" alt="${esc(m.t)}: ${esc(m.w)}"${big?"":` loading="lazy"`}>`}<span>Open in 3D</span></button></div><figcaption><b>${big?"":`<a class="under" href="#model-${id}">${esc(m.t)}</a>`}</b>${big?"":" "}<span class="dim">${big?"":esc(m.w)}</span></figcaption><div class="panel" hidden></div></figure>`};
let live=null, engine; const stop3d=()=>{if(typeof stopLab==="function")stopLab();if(live){const {api,fig}=live;live=null;api.destroy();if(fig.isConnected){const id=fig.dataset.m;fig.outerHTML=model3d(id,fig.classList.contains("big"))}}};
async function open3d(fig){
  stop3d(); const id=fig.dataset.m, stage=fig.querySelector(".stage"), panel=fig.querySelector(".panel"), tag=stage.querySelector("span");
  tag.textContent="Loading...";
  try{
    engine=engine||import("./mech3d.js").catch(e=>{engine=null;throw e}); const E=await engine, data=await E.readModel(`m3d-${MECHS[id].src||id}.bin`).then(d=>E.story(d,MECHS[id].v)); if(!fig.isConnected)return;
    stage.innerHTML=""; fig.classList.add("on");
    const h=data.h, moves=Object.keys(h.groups).length||h.paths.length, pulls=h.items.some(o=>o.x), out={};
    const steps=(typeof EXPLAIN!=="undefined"&&EXPLAIN[id])||[];
    panel.hidden=false; panel.innerHTML=`${steps.length?`<div class="how3d"><button type="button" data-s="-1">Back</button><div><b></b><p aria-live="polite"></p></div><button type="button" class="main" data-s="1">Next</button></div>`:""}<p class="cap" aria-live="off"></p><div class="ctl">${moves?`<button type="button" data-a="play">Pause</button><label>Speed <input type="range" min="0" max="2" step="0.05" value="1" data-a="speed"></label>`:""}${pulls?`<label>Pull apart <input type="range" min="0" max="1" step="0.01" value="0" data-a="pull"></label>`:""}<button type="button" data-a="home">Reset view</button><button type="button" data-a="close">Close 3D</button></div>
    ${h.read.length?`<div class="turns">${h.read.map((r,i)=>`<div><b data-r="${i}">0.0</b> turns<br><span class="dim">${esc(r.l)}</span></div>`).join("")}</div>`:""}<p class="dim small">Drag to turn it. ${matchMedia("(pointer:coarse)").matches?"Pinch to zoom, and use two fingers to move it.":"Click it once, then scroll to zoom. Right drag to move it."} Tap a part to see its name.</p><div class="chosen" aria-live="polite"></div><div class="chips"></div>`;
    const chosen=panel.querySelector(".chosen"), cap=panel.querySelector(".cap"), nums=[...panel.querySelectorAll("[data-r]")];
    const api=E.mount(stage,data,{paused:calm,onpart:p=>{chosen.innerHTML=p?`<b>${esc(p.label)}</b>${p.sku?` <span class="dim">${esc(p.sku)}</span>`:""}${p.info?`<br>${esc(p.info)}`:""}${p.url?`<br><a class="under" href="${esc(p.url)}" target="_blank" rel="noopener">See it at the store</a>`:""}`:"";panel.querySelectorAll(".chips button").forEach(b=>b.setAttribute("aria-pressed",!!p&&b.textContent===p.label))},ontick:tick});
    live={api,fig};
    if(steps.length){const box=panel.querySelector(".how3d"),num=box.querySelector("b"),say=box.querySelector("p"),[back,next]=box.querySelectorAll("button");let n=0;
      const show=()=>{const s=steps[n];if(s){num.textContent=`How it works, step ${n+1} of ${steps.length}`;say.textContent=s.t}else{num.textContent="Labels are off";say.textContent="Turn the model however you like."}
        api.explain(s);back.disabled=n===0;next.textContent=!s?"Start over":n===steps.length-1?"Hide labels":"Next"};
      box.onclick=e=>{const b=e.target.closest("[data-s]");if(!b)return;n=+b.dataset.s<0?Math.max(0,n-1):n>=steps.length?0:n+1;show()};
      api.unexplain=()=>{if(n<steps.length){n=steps.length;show()}};show()}
    function tick(){if(!live)return;const c=api.cap();if(cap.textContent!==c)cap.textContent=c;nums.forEach((n,i)=>{const v=Math.abs(api.turns(h.read[i]));n.textContent=v.toFixed(1)})} tick(); cap.hidden=!h.caps;
    panel.querySelector(".chips").innerHTML=api.labels().map(p=>`<button type="button" aria-pressed="false">${esc(p.label)}</button>`).join("");
    panel.querySelector(".chips").onclick=e=>{const b=e.target.closest("button");if(b){api.unexplain&&api.unexplain();api.lightLabel(b.getAttribute("aria-pressed")==="true"?null:b.textContent)}};
    const play=panel.querySelector('[data-a="play"]'); if(play&&calm)play.textContent="Play";
    panel.oninput=e=>{const a=e.target.dataset.a;if(a)api.set(a,+e.target.value)};
    panel.querySelector(".ctl").onclick=e=>{const a=e.target.dataset.a;if(a==="play"){const p=!api.st.play;api.set("play",p);play.textContent=p?"Pause":"Play"}else if(a==="home")api.home();else if(a==="close"){stop3d();}};
    if(h.pull){api.set("pull",h.pull);const r=panel.querySelector('[data-a="pull"]');if(r)r.value=h.pull}
  }catch(e){console.error(e);if(fig.isConnected){const s=stage.querySelector("span");if(s)s.textContent="3D could not load here";else stage.innerHTML=SHEETS.models.i[id]?cell("models",id,MECHS[id].t):`<img src="m3d-${id}.webp" alt="">`}}
}
document.addEventListener("click",e=>{const b=e.target.closest(".open3d");if(b)open3d(b.closest(".m3"))});
const modelGroups=[...new Set(Object.values(MECHS).map(m=>m.g))];
const lessonName=k=>{const [u,n]=k.split("-"),x=findUnit(u);return x?x.lessons[n].title:""};
function modelPage(id){
  const m=MECHS[id]; if(!m)return mechanisms(); const ids=Object.keys(MECHS), next=ids[ids.indexOf(id)+1];
  return `<div class="crumb"><a href="#mechanisms">Mechanisms</a> / ${esc(m.t)}</div>`+h1(m.t)+`<p>${esc(m.w)}</p>`+model3d(id,1)+`<div class="facts"><div><h3>How it works</h3><p>${esc(m.h)}</p></div><div><h3>Where we use it</h3><p>${esc(m.u)}</p></div><div><h3>Watch out</h3><p>${esc(m.c)}</p></div></div>
  <div class="list">${link("#lesson-"+m.l,"Go to the lesson",lessonName(m.l))}${next?link("#model-"+next,"Next model",MECHS[next].t):""}</div><p>${m.src==="hyperion"?"This is the Hyperion turret and launcher. Turn it or take it apart to see how the pieces sit together.":"We've made some components transparent so you can see how the mechanism fits together."}</p>
  <details class="more credits"><summary><b>Model Details and Credits</b></summary><p class="dim small">${m.src==="hyperion"?"Made from the Hyperion CAD file dated December 27, 2026. The file has the screw holes but not the screws, so the screws shown here are for illustration.":"Manufacturer parts come from CAD files shared by REV Robotics, goBILDA and FIRST. Clear plates, printed parts and cables are our own illustrations."} <a class="under" href="#credits">All credits</a></p></details>`;
}
function mechanisms(){
  const all=terms(), used=new Set();
  return `<div class="headic">${icon("mech",36)}${h1("Mechanisms")}</div>`+`<p>Real FTC parts, moving. Open one in 3D to turn it, slow it down or take it apart.</p>`+search("Search mechanisms")+modelGroups.map(g=>`<div data-group><h2 class="ich">${icon(headIcon(g),24)}${esc(g)}</h2><div class="cards">${Object.entries(MECHS).filter(([,m])=>m.g===g).map(([id,m])=>`<a class="card mc" href="#model-${id}" data-find="${esc((m.t+" "+m.w+" "+m.h).toLowerCase())}">${calm&&SHEETS.models.i[id]?cell("models",id,""):`<img src="m3d-${id}.webp" alt="" loading="lazy">`}<b>${esc(m.t)}</b><br><span class="dim">${esc(m.w)}</span></a>`).join("")}</div></div>`).join("")+`<div data-group><h2>Planetary gearbox</h2><div class="cards"><a class="card mc" href="#lesson-mech2-0" data-find="planetary gearbox explorer sun planets ring">${pic3d("Stacking"," ")}<b>Gearbox explorer</b><br><span class="dim">Stack cartridges and look inside.</span></a></div></div>
  <h2>Words</h2>`+SITE.mechanisms.map(([g,list])=>`<div data-group>${list.map(n=>{const x=all.find(t=>t.c[0]===n); if(!x||used.has(n))return ""; used.add(n);
    return `<a class="note" data-find="${esc(x.c.slice(0,3).join(" ").toLowerCase())}" href="#lesson-${x.u.id}-${x.i}"><b>${esc(n)}</b><span class="dim">${esc(x.c[1])}</span><span class="pg">${esc(g)}</span></a>`}).join("")}</div>`).join("");
}

/* ---------- calculators ---------- */
const CART={0:["None",1],3:["3 : 1",84/29],4:["4 : 1",76/21],5:["5 : 1",68/13]};
const sel=(id,v)=>`<select id="${id}">${Object.entries(CART).map(([k,c])=>`<option value="${k}"${+k===v?" selected":""}>${c[0]}</option>`).join("")}</select>`;
const num=(id,v,min=1,max=999)=>`<input id="${id}" type="number" min="${min}" max="${max}" value="${v}">`;
const gearCalc=()=>`<h2>Gear calculator</h2><p>Change the numbers to match your robot. It uses the real cartridge ratios.</p><div class="box calc" id="gcalc"><div class="fields"><label>Cartridge 1 ${sel("g1",4)}</label><label>Cartridge 2 ${sel("g2",5)}</label><label>Cartridge 3 ${sel("g3",0)}</label><label>Driver teeth ${num("g4",30)}</label><label>Driven teeth ${num("g5",30)}</label><label>Second driver ${num("g6",1)}</label><label>Second driven ${num("g7",1)}</label><label>Wheel or spool, mm across ${num("g8",104)}</label></div><div class="turns" id="gout" aria-live="polite"></div><p class="dim small">Based on the HD Hex motor: 6000 rpm and 0.105 N·m. Real speed under load is usually 70 to 85% of the top speed, and gears lose a little strength to rubbing.</p></div>`;
function runGear(){const b=$("#gcalc");if(!b)return;const f=()=>{const v=i=>Math.max(+$("#g"+i).value||0,0),c=[1,2,3].reduce((a,i)=>a*CART[$("#g"+i).value][1],1),r=c*(v(5)||1)/(v(4)||1)*(v(7)||1)/(v(6)||1),rpm=6000/r,row=(a,t)=>`<div><b>${a}</b><br><span class="dim">${t}</span></div>`;
  $("#gout").innerHTML=row(r>=1?r.toFixed(1)+" : 1":"1 : "+(1/r).toFixed(1),"total ratio")+row(Math.round(rpm)+" rpm","top speed")+row((.105*r).toFixed(2)+" N·m","stall torque")+row((rpm/60*Math.PI*v(8)/1000).toFixed(2)+" m/s","edge of the wheel")+row(Math.round(28*c),"encoder counts per gearbox turn")};b.oninput=f;f()}
const erfinv=y=>{let x=0;for(let i=0;i<60;i++){const t=1/(1+.3275911*Math.abs(x)),e=(x<0?-1:1)*(1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-.284496736)*t+.254829592)*t*Math.exp(-x*x));x-=(e-y)/(2/Math.sqrt(Math.PI)*Math.exp(-x*x))}return x};
const qualPts=(R,N,a=1.07)=>Math.ceil(erfinv((N-2*R+2)/(a*N))*(7/erfinv(1/a))+9-1e-6);
const ptsCalc=()=>`<h2>Points calculator</h2><p>Try a few endings to your event.</p><div class="box calc" id="pcalc"><div class="fields"><label>Teams at the event ${num("p1",28,4,64)}</label><label>Our rank ${num("p2",9,1,64)}</label><label>Alliance <select id="p3"><option value="0">Not in playoffs</option><option value="c">Captain</option><option value="p" selected>Picked</option></select></label><label>Alliance or pick number ${num("p4",4,1,16)}</label><label>Playoffs <select id="p5"><option value="0">None of these</option><option value="5">4th</option><option value="10">3rd</option><option value="20">Finalist</option><option value="40">Winner</option></select></label><label>Judged award <select id="p6">${[["None",0],["Inspire 1st",60],["Inspire 2nd",30],["Inspire 3rd",15],["Other award 1st",12],["Other award 2nd",6],["Other award 3rd",3]].map(([t,v])=>`<option value="${v}">${t}</option>`).join("")}</select></label></div><div class="turns" id="pout" aria-live="polite"></div></div>`;
function runPts(){const b=$("#pcalc");if(!b)return;const f=()=>{const v=i=>+$("#p"+i).value||0,N=Math.max(4,v(1)),R=Math.min(N,Math.max(1,v(2))),q=qualPts(R,N),s=$("#p3").value==="0"?0:Math.max(0,21-Math.max(1,v(4))),pl=$("#p3").value==="0"?0:v(5),t=q+s+pl+v(6);$("#pout").innerHTML=[[t,"total points"],[q,"ranking"],[s,"alliance"],[pl,"playoffs"],[v(6),"award"]].map(([a,l])=>`<div><b>${a}</b><br><span class="dim">${l}</span></div>`).join("")};b.oninput=f;f()}

/* ---------- awards and advancement ---------- */
const pageLink=p=>`<a class="under" href="#manual-p${p}">manual page ${p}</a>`;
const fcrumb=t=>`<div class="crumb"><a href="#ftc">FTC rules</a> / ${t}</div>`;
function awards(){
  return fcrumb("Awards")+h1("Awards and how to win them")+`<p>Judges give awards for the robot, the team and the story. You can win one even if your robot has a bad day.</p><p class="btns"><a class="btn main" href="#awardquiz">Take the awards quiz</a><a class="btn" href="#advance">How teams move on</a></p>
  <h2>How judging works</h2><div class="steps"><div><b>1. Portfolio</b><p>Hand in up to 15 pages and a cover.</p></div><div><b>2. Interview</b><p>At least 10 minutes. You may present for about 5, then judges ask questions.</p></div><div><b>3. Pit visits</b><p>Some judges come back with more questions.</p></div><div><b>4. Decision</b><p>Judges compare notes using only the published rules for each award.</p></div></div>
  <h2>Pick an award</h2>${["The big one","Portfolio","Robot award","Team award","Special"].map(k=>`<h3 style="margin-top:22px">${k==="Robot award"?"Robot awards":k==="Team award"?"Team awards":k}</h3>${AWARDS.filter(a=>a.k===k).map(a=>`<a class="note" href="#award-${a.id}"><b>${a.n}</b><span class="dim">${a.one}</span><span class="pg">${a.folio?"Portfolio needed":a.id==="judges"?"":"No portfolio needed"}</span></a>`).join("")}`).join("")}
  <h2>Rules that surprise people</h2><ul><li>No interview means no judged award. ${pageLink(49)}</li><li>One team can win only **one** judged award at an event. ${pageLink(52)}</li><li>Judges can only use this season, starting January 1, 2026.</li><li>They will not open links, watch videos or visit websites. Put it on the page. ${pageLink(48)}</li><li>Your match scores do not count, unless the award asks about the robot working.</li><li>In the portfolio, use first names and last initials only.</li><li>You may use AI to help write, but you must say so in a note.</li><li>You can win Inspire first place at only one qualifier or league tournament each season.</li></ul>`.replace(/\*\*(.+?)\*\*/g,"<b>$1</b>")+`
  <h2>Be ready for the interview</h2><ul><li>The first two questions come from a public question bank. One is about the robot and one is about the team. Practice with it.</li><li>Every student should answer at least one question.</li><li>One adult may watch but must stay quiet. No recording.</li><li>Ask for your feedback form. It tells you what to improve.</li></ul>
  <h2>Other awards</h2><p>These do not count toward moving on: the <b>FIRST Leadership Award</b> for students who lead, the <b>Compass Award</b> for a great mentor, and Judges' Choice. The winning and finalist alliances get awards too.</p>`;
}
function awardPage(id){
  const a=AWARDS.find(x=>x.id===id); if(!a)return awards(); const next=AWARDS[AWARDS.indexOf(a)+1], ul=l=>`<ul>${l.map(x=>`<li>${inline(x)}</li>`).join("")}</ul>`;
  return `<div class="crumb"><a href="#ftc">FTC rules</a> / <a href="#awards">Awards</a> / ${a.n}</div>`+h1(a.n)+`<p>${a.one}</p><p class="dim">${a.k}. ${a.folio?"A portfolio is required.":a.id==="judges"?"":"A portfolio is not required, but a good one helps."} Read it in the ${pageLink(a.p)}.</p>
  <div class="facts two"><div><h3>What judges must see</h3>${ul(a.need)}</div>${a.plus.length?`<div><h3>What makes you stronger</h3>${ul(a.plus)}</div>`:""}</div><h2>How to win it</h2>${ul(a.win)}${a.bring.length?`<h2>What to bring</h2>${ul(a.bring)}`:""}${a.id==="sustain"?`<p class="btns"><a class="btn main" href="#plan">Our plan</a></p>`:""}${a.us?`<h2>For our team</h2><p class="tip">${inline(a.us)}</p>`:""}
  <div class="list">${next?link("#award-"+next.id,"Next award",next.n):link("#awardquiz","Take the awards quiz","10 questions")}</div>`;
}
function advance(){
  return fcrumb("Moving on")+h1("How teams move on")+`<p>At each event you earn <b>advancement points</b>. The teams with the most points go to the next level. You do not have to win every match.</p>
  <h2>The path</h2><div class="ladder">${ADV.season.map(([t,d],i)=>`<div><span>${i+1}</span><p><b>${t}</b><br>${d}</p></div>`).join("")}</div>
  <h2>Where points come from</h2><table><thead><tr><th>What you did</th><th class="n">Points</th></tr></thead><tbody>${ADV.points.map(([a,b])=>`<tr><td>${a}</td><td class="n" style="white-space:normal">${b}</td></tr>`).join("")}</tbody></table><p>See ${pageLink(28)}.</p>
  ${ptsCalc()}
  <h2>What this means for us</h2><ul><li>First place Inspire gives 60 points. That is more than winning the event.</li><li>Any other first place award gives 12. That can move you past several teams.</li><li>Being picked early gives almost 20, so talk to other teams and show what your robot does.</li><li>Only your first three events in your home region count.</li></ul>
  <h2>If teams tie</h2><p>These are checked in order:</p><ol>${ADV.ties.map(t=>`<li>${t}</li>`).join("")}</ol>
  <h2>Good to know</h2><ul><li>How many teams move on is different at each event. It is posted on <a class="under" href="https://ftc-events.firstinspires.org/" target="_blank" rel="noopener">FTC Events</a> before alliance selection.</li><li>If a team already moved on, its spot goes to the next team on the list.</li><li>You may play at an event outside your region, but you cannot move on from it.</li></ul><p class="btns"><a class="btn main" href="#awardquiz">Take the awards quiz</a><a class="btn" href="#awards">Awards guide</a></p>`;
}
const awardQuizPage=()=>fcrumb("Awards quiz")+h1("Awards and moving on quiz")+`<p class="dim">10 questions picked at random from ${AWARDQUIZ.length}. 80% is a pass.</p><div class="box" id="quiz"></div>`;
function awardQuiz(){
  const box=$("#quiz"), qs=shuffle(AWARDQUIZ).slice(0,10).map(q=>({q,a:shuffle([q[1],...q[2]])})), pick=[]; let n=0;
  const draw=()=>{const {q,a}=qs[n];box.innerHTML=`<p class="dim">Question ${n+1} of 10</p><h3>${esc(q[0])}</h3>${a.map((x,j)=>`<button type="button" class="opt${pick[n]===x?" on":""}" data-j="${j}" aria-pressed="${pick[n]===x}">${esc(x)}</button>`).join("")}<div class="between"><button type="button" data-go="-1"${n?"":" disabled"}>Back</button><button type="button" class="main" data-go="1"${pick[n]?"":" disabled"}>${n===9?"Finish":"Next"}</button></div>`;
    $$(".opt").forEach(b=>b.onclick=()=>{pick[n]=a[b.dataset.j];$$(".opt").forEach(o=>{o.classList.toggle("on",o===b);o.setAttribute("aria-pressed",o===b)});box.querySelector('[data-go="1"]').disabled=false});
    $$("[data-go]").forEach(b=>b.onclick=()=>{n+=+b.dataset.go;n<10?draw():end()})};
  const end=()=>{const wrong=qs.filter((x,k)=>pick[k]!==x.q[1]),pct=100-10*wrong.length,d=load();d.awardquiz=Math.max(pct,d.awardquiz||0);save(d);Members.record("awardquiz","all",pct);
    box.innerHTML=`<div class="score">${pct}%</div><p>${10-wrong.length} of 10 right. ${pct>=80?"You passed.":"You need 80%. Look below and try again."}</p>${wrong.length?`<h3>Look at these again</h3><ul>${wrong.map(({q})=>`<li style="margin-bottom:10px">${esc(q[0])}<br><b>${esc(q[1])}</b>. ${esc(q[3])} ${pageLink(q[4])}</li>`).join("")}</ul>`:""}<div class="between"><button type="button" class="main" id="again">New set of 10</button><a class="btn" href="#awards">Awards guide</a></div>`;$("#again").onclick=awardQuiz;scrollTo(0,0)};
  draw();
}

/* ---------- photo credits ---------- */
const credits=()=>h1("Photo and model credits")+`<p>Photos come from Wikimedia Commons. They were cropped to fit. Thank you to the people who shared them.</p><div class="scroll"><table><thead><tr><th>Photo</th><th>By</th><th>License</th></tr></thead><tbody>${Object.values(SHEETS.photos.i).map(([,t,by,l,u])=>`<tr><td><a class="under" href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a></td><td>${esc(by)}</td><td>${esc(l)}</td></tr>`).join("")}</tbody></table></div><h2>Icons</h2><p>Most icons are from <a class="under" href="https://lucide.dev" target="_blank" rel="noopener">Lucide</a> (ISC license).</p><h2>3D models</h2><p>The parts are drawn from CAD files that <a class="under" href="https://www.revrobotics.com/" target="_blank" rel="noopener">REV Robotics</a>, <a class="under" href="https://www.gobilda.com/" target="_blank" rel="noopener">goBILDA</a> and <a class="under" href="https://www.firstinspires.org/" target="_blank" rel="noopener">FIRST</a> offer for teams to design with. Names and logos belong to their owners. This is a student site and is not run by any of them.</p>`;
