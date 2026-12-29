// CAD practice: cards that keep their description, search, sort and filter, and a plain explanation of the grading.
const CADTIME={Beginner:15,Intermediate:30,Advanced:45,Expert:75};
const cadStats=id=>{const d=load(),best=(d.parts||{})[id],tries=(d.log||[]).filter(r=>r.k==="cad"&&r.i===id).length;return {best,tries:Math.max(tries,best==null?0:1)}};
const STATUSNAME={new:"Not Started",need:"Needs Improvement",done:"Passed"};
function cadCardHtml({href,pic,name,num,level,desc,tools,min,status,best,tries,extra,cls="pc",statusText,go}){
  return `<a class="card ${cls} ex" href="${href}" data-name="${esc(name)}" data-num="${esc(num||"")}" data-level="${level}" data-tools="${esc((tools||[]).join("|"))}" data-min="${min||0}" data-status="${status||""}" data-best="${best==null?-1:best}" data-tries="${tries||0}">
  ${pic}<b>${num?esc(num)+". ":""}${esc(name)}</b><span class="dim desc">${esc(desc)}</span>
  <span class="cardrow">${levelTag(level[0])}${min?`<span class="dim small">about ${min>=60?Math.round(min/15)/4+" hr":min+" min"}</span>`:""}</span>
  ${tools&&tools.length?`<span class="dim small">Tools: ${esc(tools.join(", "))}</span>`:""}
  ${status?`<span class="cardrow"><span class="small st-${status}">${esc(statusText||STATUSNAME[status])}${best!=null?`, best ${best}`:""}${tries>1?`, ${tries} tries`:""}</span><span class="go small">${go||(status==="new"?"Start":status==="done"?"Do Again":"Continue")}</span></span>`:extra||""}</a>`;
}
function partCard(p){
  const {best,tries}=cadStats(p.id), status=best==null?"new":best>=90?"done":"need";
  return cadCardHtml({href:"#practice-"+p.id,pic:pic3d("part:fin-"+p.id,p.name)||`<img src="${esc(p.drawing||"")}" alt="Drawing of ${esc(p.name)}" loading="lazy">`,name:p.name,num:cadNum(p.id),level:p.level,desc:p.tip,tools:p.skills,min:CADTIME[p.level],status,best,tries});
}
function asmCardHtml(a){
  const best=load().parts||{}, n=a.parts.filter(i=>best[i]>=90).length, any=a.parts.some(i=>best[i]!=null), status=n===a.parts.length?"done":any?"need":"new";
  return cadCardHtml({href:"#practice-"+a.id,pic:pic3d("part:fin-"+a.id,a.name),name:a.name,num:cadNum(a.id),level:a.level,desc:a.tip,tools:a.skills,min:a.parts.length*CADTIME[a.level],status,statusText:status==="new"?"Not Started":`${n} of ${a.parts.length} parts passed`});
}
const LVFULL={B:"Beginner",I:"Intermediate",A:"Advanced",E:"Expert"};
function buildCardHtml(b){
  const done=(load().builds||{})[b.id];
  return cadCardHtml({href:"#build-"+b.id,pic:bpic(b.id,b.one?0:1,b.t),name:b.t,level:b.lv,desc:b.w,min:b.min,status:done?"done":"new",statusText:done?"Done":"Not Started"});
}
function chCardHtml(c){
  return cadCardHtml({href:"#challenge-"+c.id,pic:`<span class="chic">${icon(c.ic,30)}</span>`,name:c.t,level:c.lv,desc:c.w,cls:"ch",extra:`<span class="cardrow"><span class="dim small">No score</span><span class="go small">Open</span></span>`});
}
const exerciseHtml=()=>[...exList().map(partCard),...(SITE.assemblies||[]).map(asmCardHtml),...BUILDS.map(buildCardHtml),...CHALLENGES.map(chCardHtml)].join("");

function cadBar(all){
  const tools=[...new Set(SITE.practice.flatMap(p=>p.skills||[]))].sort();
  const sel=(n,label,opts)=>`<select name="${n}" aria-label="${label}">${opts.map(([v,t])=>`<option value="${v}">${t}</option>`).join("")}</select>`;
  return `<form class="cadbar" role="search" onsubmit="return false"><input type="search" name="q" placeholder="${all?"Search all exercises":"Search by name or number"}" aria-label="Search exercises">
  ${sel("level","Difficulty",[["","Any difficulty"],...Object.values(LVFULL).map(v=>[v,v])])}
  ${sel("tool","Fusion tool",[["","Any Fusion tool"],...tools.map(t=>[esc(t),esc(t)])])}
  ${sel("status","Progress",[["","Any progress"],["new","Not started"],["need","Needs improvement"],["done","Passed or done"]])}
  ${sel("time","Time",[["","Any length"],["20","20 minutes or less"],["40","40 minutes or less"],["60","1 hour or less"]])}
  ${sel("sort","Sort",[["","Suggested order"],["num","Number"],["name","Name"],["level","Difficulty"],["time","Shortest first"],["best","Lowest best score"],["tries","Most attempts"]])}
  <button type="reset">Clear</button></form><p class="dim small" id="cadcount" role="status"></p>`;
}
function runCadBar(home){
  const f=main.querySelector(".cadbar"); if(!f)return;
  const flat=document.createElement("div"); flat.className="cards"; flat.hidden=true; f.parentNode.insertBefore(flat,$("#cadcount").nextSibling);
  let cards=null, spots=null;
  const rank=l=>Object.values(LVFULL).indexOf(l), num=c=>parseFloat(String(c.dataset.num).replace(/^F/,"100"))||999;
  const apply=()=>{
    const v=Object.fromEntries(new FormData(f)), on=Object.values(v).some(Boolean);
    if(!cards){ if(!on)return; if(home){flat.innerHTML=exerciseHtml(); cards=[...flat.children]} else {cards=[...main.querySelectorAll(".card.ex")]; spots=cards.map(c=>[c,c.parentNode])} }
    const q=v.q.trim().toLowerCase();
    let list=cards.filter(c=>{const d=c.dataset; return (!q||(d.num+" "+d.name+" "+c.querySelector(".desc").textContent).toLowerCase().includes(q))&&(!v.level||d.level===v.level)&&(!v.tool||d.tools.split("|").includes(v.tool))&&(!v.status||d.status===v.status)&&(!v.time||(+d.min>0&&+d.min<=+v.time))});
    const by={num:(a,b)=>num(a)-num(b),name:(a,b)=>a.dataset.name.localeCompare(b.dataset.name),level:(a,b)=>rank(a.dataset.level)-rank(b.dataset.level),time:(a,b)=>(+a.dataset.min||999)-(+b.dataset.min||999),best:(a,b)=>(+a.dataset.best<0?101:+a.dataset.best)-(+b.dataset.best<0?101:+b.dataset.best),tries:(a,b)=>b.dataset.tries-a.dataset.tries}[v.sort];
    if(by)list=[...list].sort(by);
    const rest=[...main.querySelectorAll(home?".tiles,.path4,.path4head":".cadgroup")];
    rest.forEach(e=>e.hidden=on); flat.hidden=!on;
    if(on){cards.forEach(c=>c.hidden=true); list.forEach(c=>{c.hidden=false;flat.append(c)}); $("#cadcount").textContent=list.length?`${list.length} ${list.length===1?"exercise":"exercises"}`:"No exercises match. Clear a filter and try again."}
    else {(spots||[]).forEach(([c,p])=>{c.hidden=false;p.append(c)}); $("#cadcount").textContent=""}
  };
  f.oninput=apply; f.onreset=()=>setTimeout(apply);
}
const GRADING=`<details class="more grading" open><summary><b>How Your File Is Graded</b></summary>
<ul><li><b>Format:</b> an STL file, binary or text, under 40 MB.</li><li><b>Units:</b> millimeters. A file saved in centimeters, inches or meters is converted and you get a note.</li><li><b>Position:</b> the part can be moved or turned any way on the plate.</li>
<li><b>Score:</b> overall shape 30, outside size 25, amount of material 10, holes and round edges 35. Extra or missing features take points away.</li>
<li><b>Pass:</b> 90 out of 100. A wrong size, a missing or extra hole, a missing cut, a second body or a mirrored part keeps the score under 90.</li>
<li><b>Limits:</b> very small differences, such as a tiny chamfer or fillet, may not be detected. Check them against the drawing yourself.</li></ul></details>`;
