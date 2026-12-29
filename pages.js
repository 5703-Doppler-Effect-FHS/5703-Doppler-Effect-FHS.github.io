// FIRST WEEK, MENTOR PAGE, HYPERION REPAIR GUIDES and SEASON HANDOVER. The words are at the top of each part and safe to edit.
Object.assign(ICON,{
 week:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/><path d="m9 16 2 2 4-4"/>',
 coach:'<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c0 1.700 2.700 3 6 3s6-1.300 6-3v-5"/>',
 repair:ICON.build2, season:'<path d="M8 7h12l-4-4M16 17H4l4 4"/>',
 cad8:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><path d="M17.500 10V3M14.500 6l3-3 3 3"/>',
 clock:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.500 2M9 2h6"/>'});
HEADS.unshift([/^hyperion$/i,"cad8"],[/what (worked|broke)|what to buy/i,"season"],[/stuck/i,"fix"],[/ready for/i,"skill"],[/each meeting|meetings/i,"week"],[/swap/i,"swap"],[/take .* off|open up/i,"cad8"],[/time yourself/i,"clock"],[/day \d/i,"week"]);
LESSONICONS.unshift([/modular/i,"cad8"],[/come off/i,"swap"],[/piece by piece/i,"spin"],[/design choices/i,"bulb"],[/strategy comes/i,"comp1"],[/check your own/i,"check"]);
Object.assign(EXPLAIN,EXPLAIN_HY);
Object.assign(GUIDEPIC,{"Screws at an angle":"Slanted insert","Slots":"Slide-in panel","One robot, one main job":0,"Strategy and modular design help each other":0,"Look at Hyperion":0,"The take-apart test":0,"What works well":0,"What we could still improve":0});
ALIKE.push(["Swap","Modular design"],["Must have","Priority list","Design goal"],["Take-apart test","Cycle test"],["Held-down part","Slide-in panel"],["Freeze date","Milestone"],["Side guard","Slide-in panel"]);

/* ================= first week ================= */
// One day: title, minutes, [page, what it is], things to tick, the small win.
const WEEK=[
 {t:"Meet the robot",min:25,go:["lesson-start1-0","model-hyperion"],do:["Read how a match works.","Open Hyperion in 3D and turn it around.","Click parts until you know five names."],win:"Name five parts of Hyperion without looking."},
 {t:"Stay safe and hold the tools",min:30,go:["lesson-start2-0","lesson-build1-0"],do:["Read the safety lesson.","Get your own safety glasses and wear them.","Learn what an M3 screw is."],win:"With a mentor next to you, take one M3 screw out and put it back."},
 {t:"Make your first part",min:40,go:["lesson-cad0-0","practice"],do:["Find the five places on the Fusion screen.","Pick the easiest beginner part and draw it.","Let the site check your numbers."],win:"Get any score on one part. It does not have to be perfect."},
 {t:"Follow the wires",min:30,go:["lesson-wire1-0","fix-reset"],do:["Learn the main electronic parts.","Solve one broken robot on the screen."],win:"On the real robot, point at the battery, the Control Hub and one motor. Say how they connect."},
 {t:"Pick your job",min:30,go:["welcome-survey","lab-gears"],do:["Try one experiment and move every slider.","Choose what you want to do on the team.","Ask someone who does that job what they are working on."],win:"Help with one real job today, then tell someone what you did."}];
const PAGENAMES={"model-hyperion":["Hyperion, taken apart","3D model"],practice:["CAD practice","Beginner parts"],"fix-reset":["The hub restarts in the middle of a match","Find the problem"],"welcome-survey":["Choose what you want to do","One minute survey"],"lab-gears":["Gear pair","Experiment"]};
const goLink=h=>{const m=h.match(/^lesson-(.+)$/), x=m&&lessonOf(m[1]); const [a,b]=x?[x.l.title,"Lesson"]:PAGENAMES[h]||(h.startsWith("lab-")?[LABS[h.slice(4)].t,"Experiment"]:h.startsWith("skill-")?[SKILLS[h.slice(6)].t,"Skill check"]:[h,""]); return link("#"+h,a,b)};
const weekState=()=>load().week||{}, dayDone=n=>{const s=weekState()[n]||{};return !!s.win};
function weekPage(){
  const now=[0,1,2,3,4].find(n=>!dayDone(n)), left=now==null;
  return `<div class="headic">${icon("week",36)}${h1("Your first week")}</div><p>Five short days. Each one ends with a small win. Skip a day if you need to, and go at your own speed.</p>
  <ol class="days">${WEEK.map((d,n)=>`<li class="${dayDone(n)?"did":n===now?"now":""}"><a href="#week" data-day="${n}"><i>${dayDone(n)?"✓":n+1}</i>${esc(d.t)}</a></li>`).join("")}</ol>
  ${left?`<div class="box"><p><b>You finished your first week.</b> You are part of the team now.</p><p class="btns"><a class="btn main" href="#home">Go to your lessons</a><a class="btn" href="#skills">See the skill checks</a></p></div>`:""}
  ${WEEK.map((d,n)=>{const s=weekState()[n]||{}; return `<section class="day" id="day${n}"><h2>Day ${n+1}: ${esc(d.t)}</h2><p class="dim">About ${d.min} minutes</p><div class="cols2"><div>${d.do.map((x,i)=>`<label class="tick"><input type="checkbox" data-n="${n}" data-i="${i}"${(s.d||[])[i]?" checked":""}> <span>${esc(x)}</span></label>`).join("")}</div><div class="list">${d.go.map(goLink).join("")}</div></div>
  <label class="tick win"><input type="checkbox" data-n="${n}" data-i="win"${s.win?" checked":""}> <span><b>Today's win:</b> ${esc(d.win)}</span></label></section>`}).join("")}
  <p class="dim">Your ticks are saved on this device${load().week?"":" when you make the first one"}. Stuck for more than ten minutes? Ask. Everyone on the team did.</p>`;
}
function runWeek(){
  main.querySelectorAll("[data-day]").forEach(a=>a.onclick=e=>{e.preventDefault();$("#day"+a.dataset.day).scrollIntoView({behavior:calm?"auto":"smooth"})});
  main.querySelectorAll(".day input").forEach(b=>b.onchange=()=>{const {n,i}=b.dataset; keep("week",n,o=>{const d=[...(o.d||[])]; if(i==="win")return {...o,win:b.checked,t:now()}; d[i]=b.checked; return {...o,d}});
    if(i==="win"){const y=scrollY; main.innerHTML=weekPage(); runWeek(); scrollTo(0,y); const x=main.querySelector(`input[data-n="${n}"][data-i="win"]`); if(x)x.focus({preventScroll:true})}});
}

/* ================= mentor page ================= */
// One meeting: title, what to read before, hands-on work, skill check that fits (or "").
const MEETINGS=[
 ["Welcome and safety",["start1-0","start2-0"],"Walk around the shop. Everyone gets glasses and finds the first aid kit.",""],
 ["Screws and tools",["build1-0","build1-1","build2-0"],"Each person builds one joint with M3 screws and nylocks, then takes it apart.",""],
 ["First CAD part",["cad0-0","cad1-0"],"Draw one beginner practice part together. Then each person does one alone.",""],
 ["Print it",["cad4-0","cad2-0"],"Slice and print a small part from the last meeting. Measure it.",""],
 ["Threaded inserts",["cad5-5","cad8-1"],"With a mentor, set one insert in a scrap print. Break it to see what failed.","boss"],
 ["Wires and hubs",["wire1-0","wire2-0"],"Wire one motor on the table. Pull gently on every plug.","wiring"],
 ["Gears, chain and motors",["build4-0","build4-1"],"Find the worst chain on the robot. Say why it is the worst.","chain"],
 ["First program",["code0-0","code1-0"],"Make one motor turn when a button is held.",""],
 ["Take the robot apart",["cad8-0","cad8-2"],"Take off one side panel and one guard on Hyperion. Time it.",""],
 ["Plan and practice",["comp1-0","comp2-1"],"Drive five practice matches. Each person tries a different job.","strategy"]];
const coachPage=()=>`<div class="crumb"><a href="#skills">Skill checks</a> / Mentor page</div><div class="headic">${icon("coach",36)}${h1("Mentor page")}</div><p>What to teach at each meeting, who is ready for a skill check and who needs help.</p>
  <h2>Before each meeting</h2><ol class="steps3"><li>Look at who is stuck below. Sit with one of them first.</li><li>Pick one meeting plan. Open its lesson, so you know what they read.</li><li>Put the parts and tools on the table before people arrive.</li><li>End ten minutes early. Clean up and ask each person what they learned.</li></ol>
  <h2>Who is ready for a skill check</h2><div id="ready"><p class="dim">Loading...</p></div>
  <h2>What to teach at each meeting</h2><p>Ten plans in a good order for new members. Change the order if you want. Tick a plan when you have done it.</p>
  <div class="scroll"><table class="stack meet"><thead><tr><th>Done</th><th>Meeting</th><th>Read before</th><th>Do together</th><th>Then</th></tr></thead><tbody>${MEETINGS.map(([t,l,d,s],i)=>`<tr><td data-label="Done"><input type="checkbox" data-m="${i}" aria-label="Done: ${esc(t)}"${(load().meet||{})[i]?" checked":""}></td><td data-label="Meeting"><b>${i+1}. ${esc(t)}</b></td><td data-label="Read before">${l.map(lessonLink).join("<br>")}</td><td data-label="Do together">${esc(d)}</td><td data-label="Then">${s?`<a class="under" href="#skill-${s}">${esc(SKILLS[s].t)}</a>`:"Quick check in the lesson"}</td></tr>`).join("")}</tbody></table></div>
  <h2>Final team challenge</h2><p>For a pair who have passed their skill checks. Another pair hands them the CAD, the wiring map, the code version and the test log. Nothing else.</p>
  <ol class="steps3"><li>A mentor unplugs one encoder cable while the robot is off. The pair finds the fault from the log and their own tests.</li><li>Change a worn roller on a rig with no power.</li><li>Say out loud the safe steps before the robot is turned on again, then do them.</li><li>Hand the robot and notes back so the first pair could carry on.</li></ol>
  <p>To pass: the right cause, nothing unsafe, measurements someone else can repeat, and clear notes. If a step is missed, try that step again with a different fault.</p>
  <div class="scroll"><table class="stack"><thead><tr><th>Role</th><th>Their part</th></tr></thead><tbody><tr><td data-label="Role">CAD</td><td data-label="Their part">Finish one bracket drawing with a version number. Someone else prints and checks it.</td></tr><tr><td data-label="Role">Build</td><td data-label="Their part">Follow the power from motor to load, find what is binding and swap one module.</td></tr><tr><td data-label="Role">Electrical</td><td data-label="Their part">Draw the port map, guess which way each motor will turn, log a sensor fault and show a safe stop.</td></tr><tr><td data-label="Role">Leadership</td><td data-label="Their part">Run a mock inspection with the current manual, pack labeled spares, name a backup for each job and have a new member teach the repair back.</td></tr></tbody></table></div>
  <h2>How to run a skill check</h2><ul><li>Ask first: "Show me, and tell me why." Then stay quiet.</li><li>Help only with safety. Each time you help, mark that line "With help".</li><li>"Not yet" is fine. Say one thing to work on, and pick a day to try again.</li><li>A teammate who passed can also watch and sign. That is how the team teaches itself.</li></ul>
  <div class="list">${link("#skills","All skill checks","What to look for, with a scoring sheet")}${link("#team","Team stats","Scores before and after, and who can do what")}${link("#week","First week","Give this to a brand new member")}</div>`;
// ready: passed every unit a skill check needs, and not signed off yet. stuck: two low scores in one unit, a skill marked "not yet", or quiet for 14 days.
function whoNeedsWhat(T,at=Date.now()){
  const S=teamStats(T,at); return S.people.map(p=>{
    const best={}, tries={}; for(const r of p.rows)if(r.k==="post"){best[r.i]=Math.max(best[r.i]||0,r.s);(tries[r.i]=tries[r.i]||[]).push(r.s)}
    const okSkill=i=>p.rows.some(r=>r.k==="skill"&&r.i===i&&r.s>=80);
    const ready=Object.keys(SKILLS).filter(i=>!okSkill(i)&&[...new Set(SKILLS[i].u.map(k=>k.split("-")[0]))].every(u=>best[u]>=80));
    const why=[]; for(const u in tries)if(best[u]<80&&tries[u].length>1&&findUnit(u))why.push([`${tries[u].length} tries at ${findUnit(u).title}, best ${best[u]}%`,"#unit-"+u]);
    for(const i of new Set(p.rows.filter(r=>r.k==="skill").map(r=>r.i)))if(SKILLS[i]&&!okSkill(i))why.push([`Not yet: ${SKILLS[i].t}`,"#skill-"+i]);
    if(!p.last)why.push(["Joined, but has not started","#week"]); else if(at-new Date(p.last)>=14*864e5)why.push([`Quiet since ${day(p.last)}`,""]);
    return {name:p.name,ready,why}});
}
function showNeeds(T){
  const box=$("#ready"); if(!box)return; const L=whoNeedsWhat(T), R=L.filter(p=>p.ready.length), W=L.filter(p=>p.why.length);
  box.innerHTML=(T.sample?`<p class="tip"><b>These are made-up example names</b> so you can see how the page looks. <button type="button" id="cprev">Hide the example</button></p>`:"")+
  (!L.length?`<div class="box"><p><b>Nobody has signed in yet.</b></p><p>Names show up here after members sign in and take a posttest.</p><p><button type="button" id="cprev">Preview with example names</button></p></div>`:
  (R.length?`<div class="scroll"><table class="stack"><thead><tr><th>Name</th><th>Ready for</th></tr></thead><tbody>${R.map(p=>`<tr><td data-label="Name"><b>${esc(p.name)}</b></td><td data-label="Ready for">${p.ready.map(i=>`<a class="under" href="#skill-${i}">${esc(SKILLS[i].t)}</a>`).join("<br>")}</td></tr>`).join("")}</tbody></table></div>`:`<p>Nobody yet. A person is ready after they pass every unit the skill check needs, with 80% or more.</p>`)+
  `<h2>Who is stuck</h2>${W.length?`<div class="scroll"><table class="stack"><thead><tr><th>Name</th><th>What is going on</th></tr></thead><tbody>${W.map(p=>`<tr><td data-label="Name"><b>${esc(p.name)}</b></td><td data-label="What is going on">${p.why.map(([t,h])=>h?`<a class="under" href="${h}">${esc(t)}</a>`:esc(t)).join("<br>")}</td></tr>`).join("")}</tbody></table></div><p class="dim small">Ask before you assume. A quiet member may only be busy.</p>`:"<p>Nobody right now.</p>"}`)+
  (Members.online()||T.sample?"":`<p class="dim small">This only counts people who signed in on this computer.</p>`);
  const b=$("#cprev"); if(b)b.onclick=()=>T.sample?runCoach():showNeeds(coachSample());
}
const coachSample=()=>{const T=SAMPLE(), t=new Date().toISOString(), add=(m,u,s)=>T.rows.push({m,k:"post",i:u,s,t}); for(const u of ["cad5","build1","cad4"])add("s1",u,90); for(const u of ["build4","build7"])add("s2",u,90); add("s3","mech3",50); add("s3","mech3",60); return T};
function runCoach(){
  main.querySelectorAll("[data-m]").forEach(b=>b.onchange=()=>{const d=load(); d.meet={...(d.meet||{}),[b.dataset.m]:b.checked}; save(d)});
  if(!Members.online()){Members.team().then(showNeeds);return}
  const box=$("#ready"); box.innerHTML=`<form class="box" id="cf"><label>Coach code<input type="password" name="c" autocomplete="off" required></label><button class="main">Show names</button> <button type="button" id="cprev">Preview with example names</button><p class="err" role="alert"></p></form>`;
  $("#cprev").onclick=()=>showNeeds(coachSample());
  $("#cf").onsubmit=async e=>{e.preventDefault(); const f=e.target,b=f.querySelector(".main"),er=f.querySelector(".err"); b.disabled=true; b.textContent="Loading..."; er.textContent=""; try{showNeeds(await Members.team(f.elements.c.value))}catch(x){er.textContent=x.message; b.disabled=false; b.textContent="Show names"}};
}

/* ================= repair guides ================= */
// One guide: title, short line, 3D model, tools, [step, picture], checks at the end, what often goes wrong.
const UNPLUG=["Turn the robot off and unplug the battery.","Power off"];
const REPAIRS={
motor:{g:"Swap a part",t:"Swap a motor",w:"The intake motor. The transfer motor works the same way.",m:"hytransfer",tools:["2.5 mm hex driver","Spare motor with the same gearbox","Safety glasses"],
 s:[UNPLUG,["Find the motor. The intake motor is on the right side of the front, next to the transfer.","hy-motor"],["Unplug its power cable and encoder cable. Take a picture first, so you know where they go.","Motor power cable"],["Loosen the sprocket on the motor shaft and slide the chain off.","hy-motor-chain"],["Hold the motor with one hand. Take out the 4 screws that go through the bracket into the gearbox.","hy-motor-screws"],["Pull the motor away from the robot. Check that the new one has the same gearbox.","hy-motor-out"],["Put the new motor in. Start all 4 screws by hand, then tighten them in an X.","hy-motor-screws"],["Put the chain back on, line up the sprockets and plug both cables in.","hy-chain-line"]],
 end:["Turn the shaft by hand for one full turn. Nothing rubs.","The motor turns the right way at low power.","Both cables are tied down and away from the chain."],
 bad:["The new motor has a different gearbox, so the intake runs at the wrong speed.","The encoder cable is forgotten, so the code reads zero."],les:"build5-0",sk:""},
chain:{g:"Swap a part",t:"Swap a chain",w:"All chains on Hyperion are #25 chain.",m:"hytransfer",tools:["#25 chain tool","2.5 mm hex driver","Spare chain and master links","Safety glasses"],
 s:[UNPLUG,["Find the chain that skips or came off. Turn it slowly by hand and look at every link.","hy-chain"],["Look along the chain. Both sprockets must be in one straight line.","hy-chain-line"],["Loosen one sprocket and take the old chain off. If it will not come off, open it with the chain tool.","hy-chain-off"],["Lay the new chain next to the old one. Count the links and cut the new one to match.","hy-chain"],["Put it on both sprockets and close it. Slide the sprockets back in line and tighten them.","hy-chain-line"]],
 end:["The chain moves a little when you push it in the middle, but it is not floppy.","It runs a full turn by hand with no tight spot.","It does not touch a wire or a wall."],
 bad:["Making the chain tighter when the real problem is a crooked sprocket.","One link too many, so it jumps under load."],les:"build4-1",sk:"chain"},
servo:{g:"Swap a part",t:"Swap a servo",w:"The gate servo. The picker and turret servos follow the same steps.",m:"hypanels",tools:["2.5 mm hex driver","Spare servo of the same kind","Marker","Safety glasses"],
 s:[UNPLUG,["Slide the right side panel up and out. It has no screws.","hy-servo-panel"],["Find the servo and follow its wire to the hub. Unplug it.","hy-servo"],["Mark how the gate sits right now. The new servo has to end up in the same place.","hy-servo-gate"],["Take the horn or coupler off the servo, then take out its 4 screws.","hy-servo"],["Before the new servo goes in, plug it in on the table and send it to its middle position.","Servo"],["Mount it with the gate at your mark. Tighten the 4 screws, then the horn.","hy-servo-off"],["Plug it in and slide the panel back down until it stops.","hy-servo-panel"]],
 end:["Move the gate by hand with the power off. It does not hit anything.","With power on, move it slowly from one end to the other. It does not buzz.","The wire has a loop, so the plug is never pulled."],
 bad:["The new servo starts at another angle and pushes against the wall until it gets hot.","A different servo model turns less far or the other way."],les:"build5-1",sk:""},
panels:{g:"Open up Hyperion",t:"Take the side panels off",w:"No tools. Fastest way to the hubs.",m:"hypanels",tools:["None"],
 s:[UNPLUG,["Hold the panel at both ends and pull it straight up.","Slide-in panel"],["Put it on a table with the outside facing up.","hy-hub"],["To put it back, start both edges in the slots, then push it down until it stops.","hy-servo-panel"]],
 end:["The panel sits all the way down on both sides.","No wire is stuck behind it."],bad:["Pulling on one end only. The panel jams in the slot."],les:"cad8-1",sk:""},
guards:{g:"Open up Hyperion",t:"Take a guard off",w:"To reach a wheel or a bearing.",m:"hyguards",tools:["2.5 mm hex driver","Small box for the screws"],
 s:[UNPLUG,["Side guard: take out its 4 screws. Rear guard: take out its 8 screws.","hy-guard-screws"],["Pull the guard straight away from the robot. A side guard brings the outer bearing with it.","hy-wheels"],["Do your repair. Turn the wheel by hand to check it.","hy-wheels"],["Slide the guard back over the shaft. Start all the screws by hand before you tighten any.","hy-rear-screws"]],
 end:["The wheel still turns freely.","Every screw is back. Count them."],bad:["Tightening the first screw all the way. Then the other holes do not line up."],les:"build7-1",sk:""},
deck:{g:"Open up Hyperion",t:"Lift the turret off",w:"Four screws. Needs two people.",m:"hydeck",tools:["2.5 mm hex driver","A second person","A soft place to put the turret"],
 s:[UNPLUG,["Unplug the flywheel motor, the turret servo and the camera. Take a picture first.","hy-turret-wires"],["Take out the 4 screws, one in each corner of the deck.","Take-apart test"],["Two people lift the deck straight up by its edges. Do not lift by the turret.","Turret deck"],["To put it back, line up the corners and set it down. Start all 4 screws, then tighten them in an X.","hy-insert"]],
 end:["The rear panel is in its slots before the deck goes on.","Turn the turret by hand. No wire gets caught.","The camera and both motor cables are plugged in."],bad:["Lifting before the camera cable is unplugged.","Forgetting the rear panel. It cannot go in when the deck is on."],les:"cad8-1",sk:""},
transfer:{g:"Open up Hyperion",t:"Take the transfer out",w:"Six slanted screws, after the turret is off.",m:"hytransfer",tools:["Short 2.5 mm hex key","A second person","Small box for the screws"],
 s:[["Lift the turret off first. Use the guide for that.","Turret deck"],["Unplug the gate servo and free the coupler between the transfer motor and the first shaft.","hy-coupler"],["Take out the 6 screws at the bottom of the ramp, 3 on each side. They are slanted, so hold the key square to the ramp. Use a short key: a long driver hits the first shaft.","hy-transfer-screws"],["Lift the ramp, then move it up and a little toward the back. The bottom edge has to clear the intake wheels.","Swap"],["To put it back, lower it the same way. Let the ramp sit flat on the two blocks before you start the screws.","Slanted insert"]],
 end:["The transfer wheels turn by hand.","The coupler is tight on both shafts.","The gate servo is plugged in."],bad:["Pulling straight up. The ramp catches on the intake wheels.","A key at the wrong angle, which rounds off the screw head."],les:"cad8-2",sk:"intake"}};
const secs=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,"0")}`;
function repairPage(id){
  const G=REPAIRS[id], best=load().fast||{};
  if(!G)return `<div class="headic">${icon("repair",36)}${h1("Hyperion repair guides")}</div><p>Steps with pictures for fixing Hyperion between matches. Practice them at home first.</p>${[...new Set(Object.values(REPAIRS).map(x=>x.g))].map(g=>`<h2 class="ich">${icon(headIcon(g),24)}${esc(g)}</h2><div class="cards">${Object.keys(REPAIRS).filter(i=>REPAIRS[i].g===g).map(i=>`<a class="card mc" href="#repair-${i}">${pic3d(REPAIRS[i].s[Math.min(3,REPAIRS[i].s.length-1)][1]," ")}<b>${esc(REPAIRS[i].t)}</b><br><span class="dim">${esc(REPAIRS[i].w)}${best[i]?` Your best: ${secs(best[i].s)}`:""}</span></a>`).join("")}</div>`).join("")}
  <h2>Before you start any repair</h2><ol class="steps3"><li>Tell the drive team how long you need. If it takes longer than you have, play the match without that part.</li><li>Turn the robot off and unplug the battery.</li><li>Put on safety glasses.</li><li>Put every screw in one box. Count them when you are done.</li></ol>
  <p>Parts on the built Hyperion can differ a little from the pictures. If a step does not match, tell the CAD lead.</p><details class="more credits"><summary><b>Model Details and Credits</b></summary><p class="dim small">Pictures are made from the Hyperion CAD file dated December 27, 2026. Screws shown are for illustration.</p></details>
  <div class="list">${link("#fix","Find the problem","Not sure what broke? Practice finding out",chev,"fix")}${link("#model-hyperion","Hyperion, taken apart","See every piece come off in 3D",chev,"spin")}</div>`;
  const ids=Object.keys(REPAIRS), next=ids[(ids.indexOf(id)+1)%ids.length];
  return `<div class="crumb"><a href="#repair">Hyperion repair guides</a> / ${esc(G.t)}</div>`+h1(G.t)+`<p class="lead2">${esc(G.w)}</p><p class="tip"><b>Battery out first.</b> A motor or a chain can take a finger. Wear safety glasses.</p><h2>You need</h2><ul>${G.tools.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>
  <h2>Steps</h2><ol class="stepcards fixsteps">${G.s.map(([t,p],i)=>`<li>${pic3d(p," ")}<span><b>${i+1}.</b> ${esc(t)}</span></li>`).join("")}</ol>
  <div class="cols2"><section><h2>Check before you drive</h2>${G.end.map((x,i)=>`<label class="tick"><input type="checkbox"> <span>${esc(x)}</span></label>`).join("")}</section><section><h2>What often goes wrong</h2><ul>${G.bad.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></section></div>
  <h2>In 3D</h2>${model3d(G.m,1)}
  <h2>Time yourself</h2><div class="box clock"><p><b id="ct">0:00</b></p><p class="btns"><button type="button" class="main" id="cgo">Start the clock</button><button type="button" id="cno" hidden>Cancel</button></p><p id="cbest" class="dim" aria-live="polite">${best[id]?`Your best: ${secs(best[id].s)} on ${day(best[id].t)}.`:"Practice with the battery out. Safe first, then fast."}</p></div>
  ${videoSlot("repair-"+id,G.t)}
  <div class="list">${link("#lesson-"+G.les,"Lesson: "+lessonOf(G.les).l.title,lessonOf(G.les).u.title)}${G.sk?link("#skill-"+G.sk,"Skill check: "+SKILLS[G.sk].t,"With a mentor watching"):""}${link("#repair-"+next,"Next guide",REPAIRS[next].t)}</div>`;
}
let clockT=0; function runRepair(id){
  clearInterval(clockT); const go=$("#cgo"); if(!go)return; const out=$("#ct"), no=$("#cno"); let t0=0; const el=()=>(performance.now()-t0)/1000;
  const stop=()=>{clearInterval(clockT);t0=0;go.textContent="Start the clock";no.hidden=true};
  go.onclick=()=>{ if(!t0){t0=performance.now();out.textContent="0:00";go.textContent="Done, stop";no.hidden=false;clockT=setInterval(()=>{if(!out.isConnected){clearInterval(clockT);return}out.textContent=secs(el())},250);return}
    const s=Math.round(el()), b=(load().fast||{})[id]; stop(); out.textContent=secs(s); if(s<3){$("#cbest").textContent="That was too quick to count.";return} const top=!b||s<b.s; if(top)keep("fast",id,()=>({s,t:now()})); $("#cbest").textContent=top?`${secs(s)}. ${b?"A new best. The old one was "+secs(b.s)+".":"Saved as your first time."}`:`${secs(s)}. Your best is still ${secs(b.s)}.`};
  no.onclick=()=>{stop();out.textContent="0:00"};
}

/* ================= season handover ================= */
// key, heading, the columns [key, label, example]
const HAND=[
 ["worked","What worked",[["what","What","One screw size on the whole robot"],["why","Why it worked","One driver, no wrong screws"]]],
 ["broke","What broke",[["what","What broke","Intake chain came off"],["times","How often","3 times at one event"],["fix","What fixed it","Lined up the sprockets"]]],
 ["buy","What to buy",[["what","Item","#25 chain, 1 meter"],["n","How many","2"],["when","Buy before","September"]]],
 ["who","Who knows what",[["job","Job","Wiring"],["who","Who does it now","First name"],["next","Who takes over","First name"]]],
 ["where","Where things are",[["what","What","Robot CAD file"],["where","Where","Team Fusion folder"]]],
 ["next","Do this first next season",[["what","What","Teach safety before anything else"],["who","Who","Build lead"]]]];
const handData=()=>load().hand||{};
const seasonPage=()=>`<div class="crumb"><a href="#plan">Our plan</a> / Season handover</div><div class="headic">${icon("season",36)}${h1("Season handover")}</div><p>What this year's members leave for the next ones. Fill it in together at the last meeting.</p>
  <p class="btns no-w"><button type="button" class="main" id="hprint">Print or save as PDF</button><button type="button" id="hfile">Make the file for the website</button><a class="btn" href="#team">Who can do what</a></p>
  <div class="fields handtop"><label>Season <input type="text" data-top="season" maxlength="40" placeholder="Example: 2026-27 BIOBUZZ"></label><label>Filled in by <input type="text" data-top="by" maxlength="60" placeholder="First names"></label></div>
  ${HAND.map(([k,t,c])=>`<section class="hand" data-k="${k}"><h2>${esc(t)}</h2><div class="rows"></div><p class="no-w"><button type="button" data-add="${k}">Add a line</button></p></section>`).join("")}
  <p class="tip no-w">Never write a password here. Write who has it.</p><p class="dim small no-w" id="hsay" aria-live="polite">Saved on this device as you type. To keep it on the site for everyone, make the file and upload season.js to GitHub.</p>
  ${SEASONS.length?`<h2>Earlier seasons</h2>${SEASONS.map(s=>`<details class="more"><summary>${esc(s.season||"Season")}${s.by?` <span class="dim">by ${esc(s.by)}</span>`:""}</summary><div class="clip">${HAND.map(([k,t,c])=>{const r=(s[k]||[]).filter(x=>c.some(([i])=>x[i])); return r.length?`<h3>${esc(t)}</h3><div class="scroll"><table class="stack"><thead><tr>${c.map(x=>`<th>${esc(x[1])}</th>`).join("")}</tr></thead><tbody>${r.map(x=>`<tr>${c.map(([i,l])=>`<td data-label="${esc(l)}">${esc(x[i]||"-")}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`:""}).join("")}</div></details>`).join("")}`:""}`;
function runSeason(){
  const rowHtml=(k,c,r,i)=>`<div class="hrow" data-i="${i}">${c.map(([f,l,ex])=>`<label>${esc(l)}<textarea rows="1" data-f="${f}" maxlength="200" placeholder="${i?"":"Example: "+esc(ex)}">${esc(r[f]||"")}</textarea></label>`).join("")}<button type="button" class="linkb no-w" data-del aria-label="Remove this line">Remove</button></div>`;
  const fit=t=>{t.style.height="auto";t.style.height=t.scrollHeight+2+"px"};
  const paint=k=>{const [,,c]=HAND.find(h=>h[0]===k), d=handData()[k]||[], rows=d.length?d:[{}]; const box=main.querySelector(`[data-k="${k}"] .rows`); box.innerHTML=rows.map((r,i)=>rowHtml(k,c,r,i)).join(""); box.querySelectorAll("textarea").forEach(fit)};
  const read=k=>[...main.querySelectorAll(`[data-k="${k}"] .hrow`)].map(r=>Object.fromEntries([...r.querySelectorAll("[data-f]")].map(t=>[t.dataset.f,t.value.trim()]).filter(x=>x[1])));
  const put=(k,v)=>{const d=load(); d.hand={...(d.hand||{}),[k]:v}; save(d)};
  HAND.forEach(h=>paint(h[0])); main.querySelectorAll("[data-top]").forEach(i=>{i.value=handData()[i.dataset.top]||"";i.oninput=()=>put(i.dataset.top,i.value)});
  main.querySelectorAll(".hand").forEach(s=>{const k=s.dataset.k; s.oninput=e=>{fit(e.target);put(k,read(k))};
    s.onclick=e=>{const b=e.target.closest("button"); if(!b)return; const v=read(k); if(b.dataset.add){put(k,[...v,{}]);paint(k);const l=s.querySelectorAll(".hrow");l[l.length-1].querySelector("textarea").focus()} else {v.splice(+b.closest(".hrow").dataset.i,1);put(k,v);paint(k)}}});
  $("#hprint").onclick=()=>print();
  $("#hfile").onclick=()=>{const d=handData(), o={season:d.season||"",by:d.by||""}; for(const [k,,c] of HAND){const r=(d[k]||[]).filter(x=>c.some(([i])=>x[i])); if(r.length)o[k]=r} const say=$("#hsay"); if(!o.season){say.innerHTML="<b>Type the season name at the top first.</b>";main.querySelector("[data-top]").focus();return}
    const all=[o,...SEASONS.filter(s=>s.season!==o.season)]; saveBlob(new Blob(["// SEASON HANDOVER: one block per finished season. Made by the Season handover page.\nconst SEASONS="+JSON.stringify(all,null,1).replace(/</g,"\\u003c")+";\n"],{type:"text/javascript"}),"season.js").then(()=>{say.textContent="season.js is saved. Upload it to GitHub in place of the old one. Everyone will see it under Earlier seasons."}).catch(()=>{say.textContent="The file could not be saved here. Try it on the real website."})};
}

/* ---------- turn the pages on ---------- */
const NEWPAGES={week:[weekPage,runWeek],coach:[coachPage,runCoach],repair:[repairPage,runRepair],season:[seasonPage,runSeason]};
