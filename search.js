// Site search (Ctrl+K or Cmd+K) and the All Lessons page. The index is built from the site's own data the first time it is needed.
const Search=(()=>{
  const TYPES={lesson:["Lessons",10],unit:["Units",8],subject:["Subjects",6],word:["Words and Definitions",6],video:["Videos",4],model:["3D Models",5],lab:["Experiments and Calculators",5],fix:["Troubleshooting",4],repair:["Hyperion Repair Guides",4],cad:["CAD Practice",4],skill:["Skill Checks",3],download:["Downloads",2],page:["Guides, Rules and Pages",3],part:["Shop Parts",-30]};
  // words students type, and other words that mean the same thing on this site
  const SYN={pid:["pidf"],pidf:["pid"],gearbox:["planetary","ultraplanetary","gear"],planetary:["gearbox","ultraplanetary"],odometry:["odometry","encoder","pods","localization"],odo:["odometry"],auto:["autonomous"],autonomous:["auto"],teleop:["driver control"],"3d":["3d"],print:["printing","printer"],printing:["print","slicer"],wiring:["wire","cable"],wire:["wiring","cable"],screw:["screws","m3"],nut:["nylock"],imu:["yaw","heading","gyro"],gyro:["imu","heading"],cam:["camera"],apriltag:["april tag","camera"],dt:["drivetrain"],drive:["drivetrain","drive"],mecanum:["mecanum","strafe"],battery:["power","voltage"],brownout:["voltage","battery"],flywheel:["shooter","launcher"],shooter:["flywheel","launcher"],slides:["slide","lift"],lift:["slide","arm"],insert:["heat-set","heat set"],heatset:["heat-set","heat set"],rules:["rule","inspection","manual"],inspection:["rules","inspect"],fusion:["cad","sketch"],motors:["motor"],gears:["gear"],belts:["belt"],servos:["servo"]};
  const norm=s=>String(s||"").toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9.]+/g," ").trim();
  const strip=s=>String(s||"").replace(/<[^>]*>/g," ").replace(/\[([^\]]*)\]\([^)]*\)/g,"$1").replace(/[*_#`>]/g," ").replace(/&amp;/g,"&").replace(/&[a-z]+;/g," ").replace(/\s+/g," ").trim();
  let INDEX=null, VOCAB=null;
  function build(){
    const out=[], add=(type,title,url,text="",kw="",more={})=>{const t=strip(title); if(!t)return; out.push({type,title:t,url,text:strip(text),nt:norm(t),nk:norm(kw),nb:norm(strip(text)),...more})};
    for(const c of SITE.categories){ add("subject",c.name,"#cat-"+c.id,c.units.map(u=>u.title).join(", "),"",{cat:c.id});
      for(const u of c.units){ add("unit",u.title,"#unit-"+u.id,u.lessons.map(l=>l.title).join(", "),c.name,{cat:c.id});
        u.lessons.forEach((l,i)=>{const k=u.id+"-"+i, g=(typeof GUIDE!=="undefined"&&GUIDE[k])||{}, lv=lessonLevel(u,i), url="#lesson-"+k;
          add("lesson",l.title,url,[g.b,g.t,...l.concepts.flatMap(x=>[x[1],x[2]])].join(" "),[u.title,c.name,...l.concepts.map(x=>x[0])].join(" "),{cat:c.id,lv});
          for(const w of l.concepts)add("word",w[0],url,w[1]+" Example: "+w[2],l.title,{cat:c.id,lv,sub:"Defined in "+l.title});
          for(const v of (typeof CLIPS!=="undefined"&&CLIPS[k])||[])add("video",v[3],url,"Video in "+l.title,l.title+" "+u.title,{cat:c.id,lv,sub:"In "+l.title});
          (l.videos||[]).forEach(v=>v&&v.title&&add("video",v.title,url,"Video in "+l.title,u.title,{cat:c.id,lv,sub:"In "+l.title}));
        })}}
    for(const [g,list] of SITE.cadVideos||[])for(const v of list)add("video",v.title,"#videos",v.points.join(" "),g+" fusion tutorial",{cat:"cad",sub:"Fusion topic",find:v.title});
    if(typeof MECHS!=="undefined")for(const [k,m] of Object.entries(MECHS))add("model",m.t,"#model-"+k,[m.w,m.h,m.u,m.c].join(" "),m.g+" 3d model",{cat:"mech",sub:m.w});
    for(const [k,l] of Object.entries(LABS))add("lab",l.t,"#lab-"+k,[l.w,l.how,...(l.try||[])].join(" "),l.g+" experiment calculator",{lv:LEVELKEY[l.lv],sub:l.w,cat:l.u&&l.u[0]&&(findUnit(l.u[0].split("-")[0])||{cat:{}}).cat.id});
    for(const [k,f] of Object.entries(CASES))add("fix",f.t,"#fix-"+k,f.s+" "+f.c.flat().join(" "),"troubleshooting problem broken",{sub:f.s});
    if(typeof REPAIRS!=="undefined")for(const [k,r] of Object.entries(REPAIRS))add("repair",r.t,"#repair-"+k,[r.w,...r.tools,...r.s.map(x=>x[0])].join(" "),"hyperion repair fix swap "+r.g,{sub:r.w});
    for(const p of SITE.practice)add("cad",p.name,"#practice-"+p.id,[p.tip,...p.steps].join(" "),"cad practice drawing "+p.skills.join(" "),{cat:"cad",lv:p.level[0],sub:p.tip});
    for(const a of SITE.assemblies)add("cad",a.name,"#practice-"+a.id,a.tip,"assembly cad "+a.skills.join(" "),{cat:"cad",lv:a.level==="Expert"?"A":a.level[0],sub:a.tip});
    for(const b of BUILDS)add("cad",b.t,"#build-"+b.id,b.w+" "+b.s.join(" "),"fusion tutorial build assembly",{cat:"cad",lv:b.lv[0],sub:b.w});
    for(const c of CHALLENGES)add("cad",c.t,"#challenge-"+c.id,[c.w,...c.must].join(" "),"design challenge",{cat:"cad",lv:c.lv[0],sub:c.w});
    for(const [k,s] of Object.entries(SKILLS))add("skill",s.t,"#skill-"+k,s.goal+" "+s.steps.join(" "),"skill check mentor",{cat:s.role,sub:s.goal});
    for(const [id,t,w] of CADFILES)add("download",t,"#cad",w,"download cad file stl step print",{cat:"cad",sub:w,find:t});
    for(const a of AWARDS)add("page",a.n,"#award-"+a.id,[a.k,a.one,...a.need,...a.win].join(" "),"award judging rules",{sub:a.one});
    // guide and rules pages: one entry per page and one per heading, read from what the page actually shows
    const PAGES=[["ftc","How FTC Works",ftc,"rules game match inspection season"],["howto","Modeling Notes",howtoPage,"cad fusion"],["videos","Fusion Topics",videosPage,"tutorial video"],["printer","3D Printing",printerPage,"slicer filament"],["tips","Shop Notes",notesPage,"build"],["addin","FTC Parts Library",addinPage,"fusion add-in download"],["cad","CAD Downloads",cadPage,"files stl step"],["week","First Week",weekPage,"new member start"],["season","Season Handover",seasonPage,"next year"],["plan","Our Plan",planPage,"sustainability"],["advance","Advancing to the Next Event",advance,"rules points"],["shop","Parts Shop",null,"buy price list rev gobilda"],["progress","My Progress",null,"scores"],["skills","Skill Checks",null,"mentor verified"],["lessons","All Lessons",null,"directory browse"],["practice","CAD Practice",null,"drawings grader"],["labs","Experiments",null,"calculators"],["mechanisms","3D Models",null,"mechanisms"],["fix","Find the Problem",null,"troubleshooting"],["repair","Hyperion Repair Guides",null,"swap motor servo chain"],["glossary","Glossary",null,"words definitions"],["team","Team Statistics",null,"impact"],["coach","Mentor Page",null,"mentor"],["credits","Credits",null,"model licenses attribution"]];
    for(const [h,title,fn,kw] of PAGES){let body="";const heads=[];
      if(fn)try{const box=document.createElement("template");box.innerHTML=fn();let cur=null;
        const walk=el=>{for(const x of el.children){if(x.matches("details.rec,dialog,script,style"))continue; if(x.matches("h2,h3,summary")){cur={t:x.textContent,b:""};heads.push(cur)}else if(x.querySelector("h2,h3,summary"))walk(x);else{const s=" "+x.textContent;body+=s;if(cur)cur.b+=s}}};
        walk(box.content)}catch(e){}
      add("page",title,"#"+h,body.slice(0,4000),kw);
      for(const s of heads)if(s.t.length>3&&s.b.length>20)add("page",s.t.replace(/^\d+\.\s*/,""),"#"+h,s.b.slice(0,1500),title,{sub:"In "+title,find:s.t})}
    for(const p of PARTS)add("part",p.name,"#shop","",p.sku+" "+shopVendor(p.v).name+" "+SHOP.cats[p.cat],{sub:shopVendor(p.v).name+" "+p.sku+" · $"+p.price.toFixed(2),part:p});
    // the same word taught in two lessons only needs one line
    const seen=new Set(); INDEX=out.filter(e=>{const k=e.type+"|"+e.nt+"|"+(e.type==="word"?e.text:e.url+(e.part?e.part.key:""));return !seen.has(k)&&seen.add(k)});
    VOCAB=[...new Set(INDEX.filter(e=>e.type!=="part").flatMap(e=>(e.nt+" "+e.nk).split(" ")).filter(w=>w.length>3))];
    return INDEX;
  }
  function dist(a,b,max){ if(Math.abs(a.length-b.length)>max)return max+1; let p2=[],p=Array.from({length:b.length+1},(_,i)=>i);
    for(let i=1;i<=a.length;i++){const c=[i];let low=i;for(let j=1;j<=b.length;j++){let v=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])v=Math.min(v,p2[j-2]+1);c[j]=v;low=Math.min(low,v)}if(low>max)return max+1;p2=p;p=c}
    return p[b.length]}
  // each typed word becomes itself, its synonyms and, if nothing has it, the closest real words
  function expand(q){
    const all=norm(q).split(" ").filter(Boolean), real=all.filter(w=>!/^(a|an|the|of|to|is|my|how|do|i)$/.test(w));
    return (real.length?real:all).map(w=>{const alts=[[w,1]]; const stem=w.length>3?w.replace(/s$/,""):w; if(stem!==w)alts.push([stem,.95]);
      for(const s of SYN[w]||[])alts.push([norm(s),.6]);
      let fixed=""; if(w.length>3&&!SYN[w]&&!VOCAB.some(v=>v.includes(stem))){const max=w.length>7?2:1;let best=max+1;for(const v of VOCAB){const k=dist(w,v,max);if(k<best){best=k;fixed=v}}if(fixed)alts.push([fixed,.8])}
      return {w,alts,fixed}});
  }
  const has=(hay,w)=>{const i=(" "+hay+" ").indexOf(" "+w); if(i>=0)return (" "+hay+" ").indexOf(" "+w+" ")>=0?3:2; return w.length>3&&hay.includes(w)?1:0};
  function score(e,words,full){
    let total=0,hit=0;
    for(const x of words){let best=0;for(const [a,m] of x.alts){const t=has(e.nt,a),k=has(e.nk,a),b=has(e.nb,a);const v=m*((t?[0,18,32,40][t]:0)+(k?[0,4,9,12][k]:0)+(b?[0,1,3,4][b]:0));best=Math.max(best,v)}if(best){hit++;total+=best}}
    if(!hit)return null; if(e.nt===full)total+=200; else if(full.length>2&&e.nt.startsWith(full))total+=30; else if(full.length>3&&e.nt.includes(full))total+=20;
    return {e,hit,s:total+TYPES[e.type][1]-e.nt.length/40};
  }
  function run(q,f={}){
    if(!INDEX)build(); const words=expand(q), full=norm(q); if(!words.length)return {words,groups:[],total:0};
    let all=INDEX.filter(e=>(!f.type||e.type===f.type)&&(!f.cat||e.cat===f.cat)&&(!f.lv||e.lv===f.lv)).map(e=>score(e,words,full)).filter(Boolean);
    let list=all.filter(x=>x.hit===words.length), loose=false; if(!list.length&&all.length){const top=Math.max(...all.map(x=>x.hit));list=all.filter(x=>x.hit===top);loose=true}
    list.sort((a,b)=>b.s-a.s);
    const by={}; for(const x of list)(by[x.e.type]=by[x.e.type]||[]).push(x);
    const groups=Object.entries(by).sort((a,b)=>(a[0]==="part")-(b[0]==="part")||b[1][0].s-a[1][0].s).map(([type,l])=>({type,name:TYPES[type][0],list:l.map(x=>x.e)}));
    return {words,groups,total:list.length,loose};
  }

  /* ---------- the window ---------- */
  const RKEY="t5703recent", recent=()=>{try{return JSON.parse(localStorage.getItem(RKEY))||[]}catch(e){return []}}, remember=q=>{q=q.trim();if(q.length<2)return;try{localStorage.setItem(RKEY,JSON.stringify([q,...recent().filter(x=>x!==q)].slice(0,6)))}catch(e){}};
  const TRY=["gears","odometry","motor","PIDF","gearbox","heat-set insert","wiring","inspection"];
  let dlg, cur=-1, more={}, countTimer;
  const mark=(s,terms)=>{let h=esc(s); const t=terms.filter(w=>w.length>1).map(w=>w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")); return t.length?h.replace(new RegExp("("+t.join("|")+")(?![^&;]*;)","gi"),"<mark>$1</mark>"):h};
  const snip=(e,terms)=>{if(e.sub)return e.sub.length>110?e.sub.slice(0,107)+"…":e.sub; const low=e.text.toLowerCase(); let i=-1; for(const w of terms){i=low.indexOf(w);if(i>=0)break} const from=Math.max(0,i-40); return (from?"…":"")+e.text.slice(from,from+110)+(e.text.length>from+110?"…":"")};
  function filters(){return {type:dlg.querySelector("#gs-type").value,cat:dlg.querySelector("#gs-cat").value,lv:dlg.querySelector("#gs-lv").value}}
  function paint(){
    const q=dlg.querySelector("#gs-q").value, box=dlg.querySelector("#gs-res"), say=dlg.querySelector("#gs-say"); cur=-1; dlg.querySelector("#gs-q").removeAttribute("aria-activedescendant");
    if(!q.trim()){const r=recent(); say.textContent=""; box.innerHTML=(r.length?`<h3>Recent Searches</h3><div class="gs-chips">${r.map(x=>`<button type="button" data-q="${esc(x)}">${esc(x)}</button>`).join("")}<button type="button" class="linkb" data-clear>Clear</button></div>`:"")+`<h3>Try Searching For</h3><div class="gs-chips">${TRY.map(x=>`<button type="button" data-q="${x}">${x}</button>`).join("")}</div>`;return}
    const res=run(q,filters()); clearTimeout(countTimer); countTimer=setTimeout(()=>{if(typeof Stats==="undefined")return; Stats.track("search"); if(!res.total){const w=q.trim().toLowerCase(); Stats.track("search_none",/^[a-z0-9 .\-]{2,30}$/.test(w)&&w.split(/\s+/).length<=3?w:"")}},1200); const terms=[...new Set(res.words.flatMap(x=>x.alts.map(a=>a[0])))]; let n=0;
    const fixed=res.words.filter(x=>x.fixed);
    say.textContent=res.total?`${res.total} result${res.total===1?"":"s"}`+(fixed.length?`. Also showing: ${fixed.map(x=>x.fixed).join(", ")}`:"")+(res.loose?". No page has every word, so these are the closest":""):"";
    box.innerHTML=res.groups.map(g=>{const cap=more[g.type]||(g.type==="part"?3:5);return `<h3 id="gs-h-${g.type}">${g.name}</h3><ul role="group" aria-labelledby="gs-h-${g.type}">${g.list.slice(0,cap).map(e=>`<li><a role="option" id="gs-o${n++}" href="${e.url}" data-i="${INDEX.indexOf(e)}"><b>${mark(e.title,terms)}</b><span>${mark(snip(e,terms),terms)}</span></a></li>`).join("")}</ul>${g.list.length>cap?`<button type="button" class="linkb" data-more="${g.type}">Show more ${g.name.toLowerCase()} (${g.list.length-cap})</button>`:""}`}).join("")
      ||`<p class="gs-none">Nothing matches “${esc(q)}”. Check the spelling, use fewer words, or clear the filters. You can also <a class="under" href="#lessons">browse all lessons</a>.</p>`;
  }
  function go(a){
    const e=INDEX[+a.dataset.i]; remember(dlg.querySelector("#gs-q").value); close();
    if(e.part){shopReset().q=e.part.name}
    const scroll=()=>{if(!e.find)return;const h=[...document.querySelectorAll("main h2,main h3,main summary,main b")].find(x=>x.textContent.toLowerCase().includes(e.find.toLowerCase()));if(h){const d=h.closest("details");if(d)d.open=true;h.scrollIntoView({block:"start"})}};
    if(location.hash===e.url){if(e.part)route();scroll()}else{location.hash=e.url;setTimeout(scroll,150)}
  }
  function move(d){const o=[...dlg.querySelectorAll("[role=option]")];if(!o.length)return;o[cur]&&o[cur].removeAttribute("aria-selected");cur=cur<0?(d>0?0:o.length-1):(cur+d+o.length)%o.length;o[cur].setAttribute("aria-selected","true");o[cur].scrollIntoView({block:"nearest"});dlg.querySelector("#gs-q").setAttribute("aria-activedescendant",o[cur].id)}
  function close(){if(dlg&&dlg.open)dlg.close()}
  function open(q){
    if(!INDEX)build();
    if(!dlg){dlg=document.createElement("dialog");dlg.id="gs";dlg.className="no-w";dlg.setAttribute("aria-label","Search the site");
      const opt=(l,list)=>`<option value="">${l}</option>`+list.map(([v,t])=>`<option value="${v}">${esc(t)}</option>`).join("");
      dlg.innerHTML=`<div class="gs-top">${icon("search",20)}<input id="gs-q" type="text" inputmode="search" enterkeyhint="search" role="combobox" aria-expanded="true" aria-controls="gs-res" aria-autocomplete="list" aria-label="Search lessons, words, models, parts and more" placeholder="Search lessons, words, models, parts…" autocomplete="off" spellcheck="false"><button type="button" id="gs-x">Close</button></div>
        <div class="gs-filters"><select id="gs-type" aria-label="Content type">${opt("All types",Object.entries(TYPES).map(([k,v])=>[k,v[0]]))}</select><select id="gs-cat" aria-label="Subject">${opt("All subjects",SITE.categories.map(c=>[c.id,c.name]))}</select><select id="gs-lv" aria-label="Difficulty">${opt("Any difficulty",[["B","Beginner"],["I","Intermediate"],["A","Advanced"]])}</select></div>
        <p id="gs-say" class="dim small" aria-live="polite"></p><div id="gs-res" role="listbox" aria-label="Results"></div><p class="gs-keys dim small">Up and Down to move, Enter to open, Esc to close</p>`;
      document.body.append(dlg);
      const input=dlg.querySelector("#gs-q"); let t; input.oninput=()=>{more={};clearTimeout(t);t=setTimeout(paint,60)};
      dlg.querySelectorAll("select").forEach(s=>s.onchange=()=>{more={};paint()});
      input.onkeydown=ev=>{if(ev.key==="ArrowDown"){ev.preventDefault();move(1)}else if(ev.key==="ArrowUp"){ev.preventDefault();move(-1)}else if(ev.key==="Enter"){ev.preventDefault();clearTimeout(t);if(cur<0){paint();move(1)}const a=dlg.querySelector("[aria-selected=true]");if(a)go(a)}};
      dlg.onclick=ev=>{if(ev.target===dlg)return close(); const a=ev.target.closest("a[data-i]"); if(a){if(ev.ctrlKey||ev.metaKey||ev.shiftKey)return;ev.preventDefault();return go(a)}
        if(ev.target.closest("#gs-x,.gs-none a"))return close(); const b=ev.target.closest("button"); if(!b)return;
        if(b.dataset.q){input.value=b.dataset.q;paint();input.focus()} else if(b.dataset.more){more[b.dataset.more]=(more[b.dataset.more]||(b.dataset.more==="part"?3:5))+15;paint()} else if("clear" in b.dataset){try{localStorage.removeItem(RKEY)}catch(e){}paint();input.focus()}};
    }
    if(!dlg.open)dlg.showModal(); const i=dlg.querySelector("#gs-q"); if(q!=null)i.value=q; paint(); i.focus(); i.select();
  }
  const btn=document.getElementById("searchbtn");
  if(btn){btn.innerHTML=icon("search",19)+`<span>Search</span><kbd aria-hidden="true">${/Mac|iPhone|iPad/.test(navigator.platform)?"⌘K":"Ctrl K"}</kbd>`; btn.onclick=()=>open()}
  addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();dlg&&dlg.open?close():open()}});
  return {open,run,build};
})();

/* ---------- All Lessons: every lesson in one list, with filters ---------- */
const lessonMinutes=(u,i)=>{const k=u.id+"-"+i,g=(typeof GUIDE!=="undefined"&&GUIDE[k])||{},l=u.lessons[i];const words=((g.b||"")+" "+(g.t||"")+" "+l.concepts.map(c=>c[1]+" "+c[2]).join(" ")).split(/\s+/).length;
  const secs=((typeof CLIPS!=="undefined"&&CLIPS[k])||[]).reduce((a,c)=>a+c[2]-c[1],0);return Math.max(4,Math.round(words/120+secs/60)+3)};
function allLessonsPage(){
  const d=load(), sel=(id,label,list)=>`<label>${label}<select id="${id}"><option value="">All</option>${list.map(([v,t])=>`<option value="${v}">${esc(t)}</option>`).join("")}</select></label>`;
  return `<div class="headic">${icon("lessons",36)}${h1("All Lessons")}</div><p>Every lesson on the site. Filter by subject, level, team role, progress or length.</p>
  <form class="alf" id="alf" onsubmit="return false"><label class="wide">Find in this list<input type="text" id="al-q" inputmode="search" autocomplete="off" placeholder="Lesson, unit or word"></label>${sel("al-cat","Subject",SITE.categories.map(c=>[c.id,c.name]))}${sel("al-lv","Level",[["B","Beginner"],["I","Intermediate"],["A","Advanced"]])}${sel("al-role","Team role",ROLES.filter(r=>r[3].length).map(r=>[r[0],r[1]]))}${sel("al-st","My progress",PROGRESSNAMES.map((t,i)=>[i,t]))}${sel("al-min","Length",[["6","6 minutes or less"],["10","10 minutes or less"],["11","Over 10 minutes"]])}<label>Order<select id="al-sort"><option value="">Course order</option><option value="short">Shortest first</option><option value="name">A to Z</option></select></label></form>
  <p id="al-count" class="dim" aria-live="polite"></p><div id="al-list">${SITE.categories.map(c=>`<section data-cat="${c.id}"><h2 class="ich">${icon(c.id,24)}${esc(c.name)}</h2>${c.units.map(u=>`<div data-unit="${u.id}"><h3><a href="#unit-${u.id}">${esc(u.title)}</a></h3><ul class="alist">${u.lessons.map((l,i)=>{const lv=lessonLevel(u,i),m=lessonMinutes(u,i),s=lessonState(u.id,i,d);return `<li data-cat="${c.id}" data-unit="${u.id}" data-lv="${lv}" data-min="${m}" data-st="${s}" data-name="${esc(l.title)}" data-find="${esc((l.title+" "+u.title+" "+c.name+" "+l.concepts.map(x=>x[0]).join(" ")).toLowerCase())}"><a href="#lesson-${u.id}-${i}"><span><b>${esc(l.title)}</b><span class="dim small alu">${esc(u.title)} · about ${m} min</span></span><span class="alr">${levelTag(lv)}${stateTag(s)}</span></a></li>`}).join("")}</ul></div>`).join("")}</section>`).join("")}</div>
  <div id="al-flat" hidden><ul class="alist"></ul></div><p id="al-none" hidden>No lessons match these filters. <button type="button" class="linkb" id="al-clear">Clear the filters</button></p>`;
}
let alState={};
function runAllLessons(){
  const form=$("#alf"), list=$("#al-list"), flat=$("#al-flat"), rows=[...list.querySelectorAll("li")];
  for(const [id,v] of Object.entries(alState)){const e=$("#"+id);if(e)e.value=v}
  const apply=()=>{
    const v=id=>$("#"+id).value; form.querySelectorAll("input,select").forEach(e=>alState[e.id]=e.value);
    const q=v("al-q").toLowerCase().trim(), role=ROLES.find(r=>r[0]===v("al-role")), sort=v("al-sort"); let n=0; const shown=[];
    for(const r of rows){const d=r.dataset, m=+d.min; const on=(!q||q.split(/\s+/).every(w=>d.find.includes(w)))&&(!v("al-cat")||d.cat===v("al-cat"))&&(!v("al-lv")||d.lv===v("al-lv"))&&(!role||role[3].includes(d.unit))&&(v("al-st")===""||d.st===v("al-st"))&&(!v("al-min")||(v("al-min")==="11"?m>10:m<=+v("al-min"))); r.hidden=!on; if(on){n++;shown.push(r)}}
    list.querySelectorAll("[data-unit]:not(li),section").forEach(g=>g.hidden=!g.querySelector("li:not([hidden])"));
    list.hidden=!!sort; flat.hidden=!sort; if(sort){shown.sort((a,b)=>sort==="name"?a.dataset.name.localeCompare(b.dataset.name):a.dataset.min-b.dataset.min); flat.firstElementChild.replaceChildren(...shown.map(r=>r.cloneNode(true)))}
    $("#al-count").textContent=`${n} of ${rows.length} lessons`; $("#al-none").hidden=n>0;
  };
  form.oninput=apply; form.onchange=apply; $("#al-clear").onclick=()=>{form.reset();apply()}; apply();
}
NEWPAGES.lessons=[allLessonsPage,runAllLessons];
