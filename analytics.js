// Anonymous site counts, the public Impact page, the private mentor dashboard, problem reports and the privacy note.
// Nothing is sent unless settings.js has the team's Apps Script link, and never from a test copy on localhost.
const Stats=(()=>{
  const get=(k,f)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?f:v}catch(e){return f}}, put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
  const rand=()=>Math.random().toString(36).slice(2,12).padEnd(10,"0");
  const local=/^(localhost|127\.0\.0\.1|\[::1\]|)$/.test(location.hostname);
  const on=()=>Members.online()&&SETTINGS.analytics!==false&&!get("t5703optout",0)&&navigator.doNotTrack!=="1"&&(!local||window.STATS_TEST===true);
  let anon=get("t5703anon",""); const session=()=>{let s=get("t5703session",null); if(!s||Date.now()-s.at>18e5)s={id:rand(),at:Date.now(),fresh:1}; const fresh=s.fresh; delete s.fresh; s.at=Date.now(); put("t5703session",s); return {id:s.id,fresh}};
  let queue=get("t5703events",[]), sending=false;
  const seen=new Map();
  function track(type,item="",value){
    try{
      if(!on())return; if(!anon){anon=rand();put("t5703anon",anon)}
      // the same thing twice within half a minute is one event
      const key=type+"|"+item+"|"+(value==null?"":value), now=Date.now(); if(type!=="time"&&now-(seen.get(key)||0)<30000)return; seen.set(key,now);
      const s=session(), row=(ty,it,v)=>queue.push({id:rand(),t:new Date().toISOString(),e:ty,k:String(it).slice(0,60),v:v==null?"":Math.round(v),s:s.id});
      if(s.fresh)row("session",""); row(type,item,value); queue=queue.slice(-400); put("t5703events",queue);
      if(queue.length>=20)flush();
    }catch(e){} // counting must never break the site
  }
  async function flush(){
    if(sending||!on()||!queue.length)return; sending=true; const rows=queue.slice(0,100);
    try{const r=await fetch(SETTINGS.scoresLink.trim(),{method:"POST",keepalive:true,headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({a:"events",anon,rows})}); const j=await r.json(); if(j.ok){const ids=new Set(rows.map(x=>x.id));queue=queue.filter(x=>!ids.has(x.id));put("t5703events",queue)}}catch(e){}
    sending=false;
  }
  setInterval(flush,30000); addEventListener("pagehide",flush);

  /* what counts as an event */
  let page="", since=0, hidden=false;
  const close=()=>{if(page&&since){const s=Math.min(900,(Date.now()-since)/1000); if(s>=5)track("time",page,s)}since=0};
  function view(){
    close(); page=(location.hash.slice(1)||"home").slice(0,60); since=document.hidden?0:Date.now(); track("view",page);
    const [p,a,b]=page.split("-"); if(p==="lesson")track("lesson",a+"-"+b); if(p==="model")track("model",a); if(p==="lab")track("lab",a); if(p==="practice"&&a)track("cad_open",a);
  }
  document.addEventListener("visibilitychange",()=>{if(document.hidden){close();flush()}else since=Date.now()});
  addEventListener("hashchange",view);
  document.addEventListener("play",e=>{const v=e.target;if(v.tagName==="VIDEO"&&!v.loop&&!v.autoplay)track("video_start",(v.getAttribute("src")||"").split("#")[0].split("/").pop())},true);
  document.addEventListener("ended",e=>{const v=e.target;if(v.tagName==="VIDEO"&&!v.loop)track("video_done",(v.getAttribute("src")||"").split("#")[0].split("/").pop())},true);
  document.addEventListener("click",e=>{const yt=e.target.closest("[data-yt]"); if(yt)track("video_start","yt-"+yt.dataset.yt); const a=e.target.closest("a[download],a[href$='.stl'],a[href$='.step'],a[href$='.zip']"); if(a)track("download",(a.getAttribute("download")||a.getAttribute("href")||"").split("/").pop())},true);
  addEventListener("error",e=>{const t=e.target; if(t&&(t.tagName==="IMG"||t.tagName==="VIDEO"||t.tagName==="SCRIPT"||t.tagName==="SOURCE"))track("error",t.tagName.toLowerCase()+":"+String(t.getAttribute("src")||"").split("/").pop().split("#")[0])},true);
  // finished work, taken from the same place the scores come from
  const record=Members.record;
  Members.record=(kind,item,score,extra)=>{record(kind,item,score,extra); track(kind,item,score)};
  /* problem reports: kept on this device until the team sheet takes them */
  async function sendReports(){ if(!Members.online())return; for(const r of get("t5703reportq",[])){try{await Members.call({a:"report",...r});put("t5703reportq",get("t5703reportq",[]).filter(x=>x.rid!==r.rid))}catch(e){break}} }
  function report(r){const row={rid:rand(),t:new Date().toISOString(),...r}; put("t5703reports",[...get("t5703reports",[]),row].slice(-100)); if(Members.online()){put("t5703reportq",[...get("t5703reportq",[]),row]);sendReports()} track("report",r.page)}
  setTimeout(sendReports,2000);
  return {track,flush,view,report,on,optedOut:()=>!!get("t5703optout",0),optOut:v=>{put("t5703optout",v?1:0);if(v){queue=[];put("t5703events",[])}},queued:()=>queue.length,reports:()=>get("t5703reports",[])};
})();

/* ---------- Report a Problem ---------- */
function reportPop(pageId){
  const d=openPop(`<form novalidate><h2>Report a Problem</h2><p class="dim small">Page: <b>${esc(pageId)}</b>. Your name is not attached. Only team leaders can read reports.</p>
    <label>What is wrong?<select name="kind">${["Something is broken","A video or model will not load","The information is wrong","Something is confusing","Other"].map(x=>`<option>${x}</option>`).join("")}</select></label>
    <label>Describe it<textarea name="text" rows="3" maxlength="600" required></textarea></label><p class="err" role="alert"></p><div class="between"><button type="button" data-x>Cancel</button><button class="main">Send Report</button></div></form>`);
  d.querySelector("[data-x]").onclick=closePop;
  d.querySelector("form").onsubmit=e=>{e.preventDefault(); const f=e.target,text=f.elements.text.value.trim(); if(text.length<5){d.querySelector(".err").textContent="Add a short description of the problem.";return}
    Stats.report({page:pageId,kind:f.elements.kind.value,text}); closePop(); toast(Members.online()?"Report sent. Thank you.":"Saved on this device. The team sheet is not connected, so also tell a team lead.")};
}
const decorateStats=decorate;
decorate=function(page,id,extra){
  decorateStats(page,id,extra);
  main.querySelectorAll(".reportline").forEach(e=>e.remove());
  if(["lesson","model","lab","fix","repair","practice","build","challenge","skill","ftc","videos","printer","tips","howto","cad","addin","shop","mechanisms","glossary"].includes(page)){
    main.insertAdjacentHTML("beforeend",`<p class="reportline no-w"><button type="button" class="linkb">Report a Problem</button></p>`);
    main.querySelector(".reportline button").onclick=()=>reportPop(location.hash.slice(1)||"home");
  }
  if(page==="progress"&&!main.querySelector(".statekey"))main.insertAdjacentHTML("beforeend",`<details class="more statekey"><summary><b>What the Progress Labels Mean</b></summary><dl>${[["Not Started","You have not opened the lesson."],["Viewed","You opened it. Older records that only show a lesson was read stay here."],["In Progress","You tried the Quick Check and scored under 75%."],["Completed","You scored 75% or more on the Quick Check, or you marked the lesson complete."],["Mastered","You got every Quick Check question right and scored 80% or more on the unit posttest."],["Mentor Verified","A mentor watched you pass a skill check that uses this lesson."]].map(([t,d])=>`<dt><b>${t}</b></dt><dd>${d}</dd>`).join("")}</dl></details>`);
  if(page==="lesson"){
    const k=id+"-"+extra, box=()=>{const s=lessonState(id,+extra), el=main.querySelector(".donebox"); if(!el)return; el.innerHTML=`<p><b>${PROGRESSNAMES[s]}</b> ${s<3?"Pass the Quick Check with 75% or more, or mark it yourself when you have done the lesson.":"This lesson counts as completed."}</p>${s<3?`<button type="button" class="main">Mark as Complete</button>`:""}`;
      const b=el.querySelector("button"); if(b)b.onclick=()=>{const d=load(),r=d[id]||(d[id]={});(r.marked=r.marked||{})[extra]=1;save(d);Stats.track("complete",k);box();const t=main.querySelector(".lvline .st");if(t)t.outerHTML=stateTag(lessonState(id,+extra))}};
    const at=main.querySelector(".pn"); if(at&&!main.querySelector(".donebox")){const rate=main.querySelector("p.rate"); (rate||at).insertAdjacentHTML("beforebegin",`<div class="box donebox"></div>`); box()}
    main.querySelector("#quick")&&(main.querySelector("#quick").dataset.watch="1");
  }
};
addEventListener("check-done",()=>{const [p,a,b]=location.hash.slice(1).split("-"); if(p==="lesson")decorate(p,a,b)});

/* ---------- public impact numbers ---------- */
const statTile=(n,l)=>`<div class="stat"><b>${n==null?"-":typeof n==="number"?n.toLocaleString("en-US"):n}</b><span>${l}</span></div>`;
function impactPage(){
  return `<div class="headic">${icon("chart",36)}${h1("Team Impact")}</div><p>How much the site is used, as totals only. No names, scores or comments appear here.</p><div id="imp" aria-live="polite">${Members.online()?"<p>Loading...</p>":`<div class="box"><p><b>Site-wide numbers are not being collected yet.</b></p><p>The team sheet is not connected, so there is nothing to total. No numbers are estimated or filled in.</p></div>`}</div><p class="small"><a class="under" href="#privacy">What we count and what we do not</a></p>`;
}
async function runImpact(){
  const box=$("#imp"); if(!box||!Members.online())return;
  try{const s=(await Members.call({a:"stats",range:"all"})).public;
    box.innerHTML=`<div class="stats">${[["views","page views"],["sessions","visits"],["people","anonymous browsers"],["lessonsDone","lessons completed"],["units","units finished"],["assessments","tests taken"],["cadPassed","CAD parts passed"],["downloads","downloads"],["skills","skills signed off"],["reviews","lesson reviews"]].map(([k,l])=>statTile(s[k],l)).join("")}${statTile(s.rating?s.rating.toFixed(1)+" / 5":"-","average rating")}</div><p class="dim small">${s.since?"Counting started "+esc(s.since)+". Nothing before that date is included.":"No visits have been counted yet."} An anonymous browser is one browser on one device, so one person on two devices counts twice.</p>`}
  catch(e){box.innerHTML=`<p>The numbers could not be loaded. ${esc(e.message)}</p>`}
}

/* ---------- private mentor dashboard ---------- */
const RANGES=[["today","Today"],["7","Last 7 Days"],["30","Last 30 Days"],["season","Current Season"],["all","All Time"],["custom","Custom"]];
const DEFS=[["Page view","A page opened. Reopening it within 30 seconds is not counted again."],["Session","A visit. A new one starts after 30 minutes with no activity."],["Unique browser","A random id kept in one browser. It is not a person's name."],["Lesson view","A lesson opened. Opening is not completing."],["Completion","Quick Check of 75% or more, or the student marked the lesson complete."],["Active time","Time a page was visible, at most 15 minutes per visit to a page."],["Matched improvement","Average of posttest minus pretest, only for students with both on the same unit."],["Confidence improvement","Change from the starting rating to the rating after finishing a subject. N/A is left out."],["High abandonment","Lessons opened by five or more browsers where under one in five completed."]];
function dashboardPage(){
  const local=Stats.reports();
  return `<div class="headic">${icon("coach",36)}${h1("Mentor Dashboard")}</div><p>Private numbers for team leaders. The coach code is checked by the team sheet, not by this page.</p>
  ${Members.online()?`<form class="alf" id="dform"><label>Coach code<input type="password" name="code" autocomplete="off" required></label><label>Dates<select name="range">${RANGES.map(([v,t])=>`<option value="${v}"${v==="30"?" selected":""}>${t}</option>`).join("")}</select></label><label class="cus" hidden>From<input type="date" name="from"></label><label class="cus" hidden>To<input type="date" name="to"></label><button class="main">Show</button></form><p class="err" role="alert" id="derr"></p><div id="dout"></div>`
   :`<div class="box"><p><b>Not connected.</b> The dashboard needs the team's Google Sheet. Follow SETUP-ANALYTICS.txt, then paste the web app link into settings.js.</p></div>`}
  ${local.length?`<h2>Problem Reports Saved on This Device</h2><ul>${local.slice().reverse().map(r=>`<li><b>${esc(r.kind)}</b> <span class="dim small">${esc(r.page)}, ${esc(r.t.slice(0,10))}</span><br>${esc(r.text)}</li>`).join("")}</ul>`:""}
  <details class="more"><summary><b>What Each Number Means</b></summary><dl>${DEFS.map(([t,d])=>`<dt><b>${t}</b></dt><dd>${d}</dd>`).join("")}</dl></details>`;
}
function dayList(rows){const max=Math.max(1,...rows.map(r=>r[1]));return `<div class="days" role="img" aria-label="Page views per day">${rows.map(([d,n])=>`<i style="height:${Math.max(2,100*n/max)}%" title="${esc(d)}: ${n}"></i>`).join("")}</div><p class="dim small">${rows.length?`${esc(rows[0][0])} to ${esc(rows[rows.length-1][0])}. Tallest bar: ${max} views.`:""}</p>`}
function runDashboard(){
  const f=$("#dform"); if(!f)return; const out=$("#dout"), er=$("#derr"); let data=null;
  f.elements.range.onchange=()=>f.querySelectorAll(".cus").forEach(e=>e.hidden=f.elements.range.value!=="custom");
  const table=(t,head,rows)=>`<h2>${t}</h2>${rows.length?`<div class="scroll"><table><thead><tr>${head.map((h,i)=>`<th${i?' class="n"':""}>${h}</th>`).join("")}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map((c,i)=>`<td${i?' class="n"':""}>${esc(c==null?"-":c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`:`<p class="dim">Nothing in these dates.</p>`}`;
  const delta=(a,b)=>b?` <span class="dim small">${a>=b?"+":""}${Math.round(100*(a-b)/b)}% vs the period before</span>`:"";
  f.onsubmit=async e=>{e.preventDefault(); er.textContent=""; out.innerHTML="<p>Loading...</p>";
    try{data=(await Members.call({a:"stats",code:f.elements.code.value,range:f.elements.range.value,from:f.elements.from.value,to:f.elements.to.value},60000)).mentor}catch(x){out.innerHTML="";er.textContent=x.message;return}
    const m=data, lessonName=k=>{const x=lessonOf(String(k));return x?x.u.title+": "+x.l.title:k}, unitName=u=>(findUnit(u)||{}).title||u, nm=(rows,f)=>rows.map(r=>[f(r[0]),...r.slice(1)]);
    m.lessons=nm(m.lessons,lessonName); m.abandoned=nm(m.abandoned,lessonName); m.lowRated=nm(m.lowRated,lessonName); m.comments=m.comments.map(r=>[r[0],lessonName(r[1]),r[2],r[3]]); m.tests=nm(m.tests,unitName); m.confidence=nm(m.confidence,c=>{const x=SITE.categories.find(y=>y.id===c);return x?confName(x):c}); m.cad=nm(m.cad,i=>(SITE.practice.find(p=>p.id===i)||{}).name||i); m.skills=nm(m.skills,i=>(SKILLS[i]||{}).t||i);
    out.innerHTML=`<p class="dim small">${m.since?"Collection started "+esc(m.since)+".":"Nothing has been collected yet."} Showing ${esc(m.from)} to ${esc(m.to)}.</p>
    <div class="stats">${statTile(m.dau,"active today")}${statTile(m.wau,"active in 7 days")}${statTile(m.mau,"active in 30 days")}${statTile(m.returning,"returning browsers")}</div>
    <div class="stats">${statTile(m.views,"page views"+delta(m.views,m.prev.views))}${statTile(m.sessions,"sessions"+delta(m.sessions,m.prev.sessions))}${statTile(m.people,"unique browsers"+delta(m.people,m.prev.people))}${statTile(m.minutes,"active minutes"+delta(m.minutes,m.prev.minutes))}</div>
    <h2>Views by Day</h2>${dayList(m.byDay)}
    ${table("Top Pages",["Page","Views","Minutes"],m.pages)}${table("Lessons",["Lesson","Opened","Completed","Rating","Reviews"],m.lessons)}${table("Videos",["Video","Started","Finished"],m.videos)}${table("3D Models and Experiments",["Item","Opens"],m.models)}
    ${table("Tests",["Unit","Pretest Average","Posttest Average","Matched Gain","Students Matched","Pass Rate %"],m.tests)}${table("Confidence",["Subject","Start","After","People"],m.confidence)}${table("CAD Practice",["Part","Attempts","Passed","Attempts per Student"],m.cad)}
    ${table("Skills Signed Off",["Skill","Students"],m.skills)}${table("Most Missed Words",["Word","Students Still Missing It"],m.missed)}
    ${table("Searches",["Measure","Count"],[["Searches",m.searches],["With no results",m.noResultCount]])}${table("Searches With No Results",["Words Typed","Times"],m.noResult)}
    ${table("Broken Loads and Grading Failures",["What","Times"],m.errors)}${table("High Abandonment Lessons",["Lesson","Opened By","Completed By"],m.abandoned)}${table("Low Rated Lessons",["Lesson","Rating","Reviews"],m.lowRated)}${table("Feedback Tags",["Tag","Times"],m.tags)}
    ${table("Recent Comments",["Date","Lesson","Stars","Comment"],m.comments)}${table("Problem Reports",["Date","Page","Kind","Description"],m.reports)}
    <p><button type="button" id="dcsv">Download CSV</button></p>`;
    $("#dcsv").onclick=()=>{const q=v=>{let s=String(v==null?"":v);if(/^[=+\-@]/.test(s))s="'"+s;return `"${s.replace(/"/g,'""')}"`}, lines=[];
      for(const [k,v] of Object.entries(data)){if(Array.isArray(v)){lines.push("",q(k));v.forEach(r=>lines.push(r.map(q).join(",")))}else if(typeof v!=="object")lines.push(q(k)+","+q(v))}
      saveBlob(new Blob([lines.join("\r\n")],{type:"text/csv"}),"site-statistics.csv")};
  };
}

/* ---------- privacy ---------- */
function privacyPage(){
  return h1("Privacy")+`<p>What this site keeps, in plain words.</p>
  <h2>On Your Device</h2><p>Your progress, scores, bookmarks and recent searches are saved in this browser. Signing out does not erase them. You can erase your progress from My Progress.</p>
  <h2>If You Sign In</h2><p>${Members.online()?"Your name, a scrambled copy of your PIN and your scores are kept in the team's Google Sheet. Team leaders with the coach code can see them.":"The team sheet is not connected, so sign-in stays in this browser."}</p>
  <h2>Anonymous Counts</h2><p>${Members.online()?"The site counts pages opened, lessons and tests finished, videos played, downloads and broken loads. Each browser gets a random id. No name, score link to your account, IP address or device fingerprint is stored with these counts. A search that finds nothing is saved only if it is three words or fewer.":"Nothing is counted or sent right now, because the team sheet is not connected."}</p>
  <h2>Reviews and Reports</h2><p>They are saved without your name and only team leaders read them. Do not type names or contact details into them.</p>
  <h2>Other Services</h2><p>Fonts come from Google Fonts, 3D and PDF code from jsDelivr and cdnjs, and some videos from YouTube. Those services receive a normal web request when a page uses them.</p>
  <p><label class="chk"><input type="checkbox" id="optout"${Stats.optedOut()?" checked":""}> Do not count my visits from this browser</label></p>`;
}
NEWPAGES.impact=[impactPage,runImpact];
NEWPAGES.dashboard=[dashboardPage,runDashboard];
NEWPAGES.privacy=[privacyPage,()=>{const c=$("#optout");if(c)c.onchange=()=>Stats.optOut(c.checked)}];
Stats.view();
