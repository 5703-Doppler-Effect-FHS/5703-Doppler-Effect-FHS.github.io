// The home page box that picks up where a student left off, plus lesson bookmarks. Uses only this student's saved data.
const lessonRef=k=>{const i=k.lastIndexOf("-"),u=findUnit(k.slice(0,i)),n=+k.slice(i+1);return u&&u.lessons[n]?{k,u,n,l:u.lessons[n]}:null};
const newest=o=>Object.entries(o||{}).filter(([k,t])=>t&&lessonRef(k)).sort((a,b)=>a[1]<b[1]?1:-1).map(([k])=>lessonRef(k));
const dashItem=(x,note)=>`<li><a href="#lesson-${x.k}"><b>${esc(x.l.title)}</b><span class="dim small">${esc(note||x.u.title)}</span></a></li>`;
function dashboard(){
  const d=load(), recent=newest(d.recent), marks=newest(d.marks);
  const all=units().flatMap(u=>u.lessons.map((l,n)=>({k:u.id+"-"+n,u,n,l,s:lessonState(u.id,n,d)}))), done=all.filter(x=>x.s>=3).length;
  if(!recent.length&&!marks.length&&!done&&!(d.log||[]).length)
    return `<section class="dash" aria-label="New here"><h2>New Here?</h2><ol class="starts"><li><a class="under" href="#welcome-survey">Pick your team role</a> to get a learning path.</li><li>Start with <a class="under" href="#lesson-start1-0">your first lesson</a>. It takes a few minutes.</li><li>Use Search, or press Ctrl+K, to find any part, word or lesson.</li></ol></section>`;
  const path=learnPath(), order=path.length?[...path.flatMap(id=>all.filter(x=>x.u.id===id)),...all.filter(x=>!path.includes(x.u.id))]:all;
  const cont=recent.find(x=>lessonState(x.u.id,x.n,d)<3), next=order.find(x=>x.s<3&&(!cont||x.k!==cont.k));
  const review=all.filter(x=>x.s===2).slice(0,3), words=Object.keys(d.hard||{}).length;
  const skill=Object.entries(SKILLS).find(([k,s])=>!((d.skills||{})[k]||{l:[]}).l.some(t=>t.p&&t.w!=="self")&&(s.u||[]).some(u=>(all.find(x=>x.k===u)||{}).s>=3));
  const cad=SITE.practice.find(p=>!((d.parts||{})[p.id]>=90));
  const card=(t,body)=>body?`<div><h3>${t}</h3>${body}</div>`:"", list=a=>a.length?`<ul>${a.join("")}</ul>`:"";
  return `<section class="dash" aria-label="Your progress"><h2>Pick Up Where You Left Off</h2><div class="dgrid">
  ${card("Continue Learning",cont&&list([dashItem(cont)]))}${card("Recommended Next",next&&list([dashItem(next)]))}
  ${card("Progress Overview",`<p><b>${done}</b> of ${all.length} lessons completed</p><div class="meter" role="progressbar" aria-label="Lessons completed" aria-valuemin="0" aria-valuemax="${all.length}" aria-valuenow="${done}"><i style="width:${100*done/all.length}%"></i></div><p><a class="under" href="#progress">See all my progress</a></p>`)}
  ${card("Skills to Review",list(review.map(x=>dashItem(x,"Quick check not passed yet")))+(words?`<p><a class="under" href="#cards-review">${words} missed ${words===1?"word":"words"} to review</a></p>`:""))}
  ${card("Recommended Practice",list([cad?`<li><a href="#practice-${cad.id}"><b>${esc(cad.name)}</b><span class="dim small">CAD practice</span></a></li>`:"",skill?`<li><a href="#skill-${skill[0]}"><b>${esc(skill[1].t)}</b><span class="dim small">Skill check with a mentor</span></a></li>`:""].filter(Boolean)))}
  ${card("Recently Viewed",list(recent.slice(0,4).map(x=>dashItem(x))))}${card("Bookmarks",list(marks.slice(0,6).map(x=>dashItem(x))))}
  </div></section>`;
}
const decorateBase=decorate;
decorate=function(page,id,extra){
  decorateBase(page,id,extra);
  if(!page||page==="home"){
    main.querySelectorAll(".dash").forEach(e=>e.remove());
    const at=main.querySelector(":scope > .pathbox")||(main.querySelector(".tile.subject")||{}).parentElement, box=document.createElement("template"); box.innerHTML=dashboard();
    if(at){const h=at.previousElementSibling; (h&&h.tagName==="H2"?h:at).before(box.content)}
  }
  if(page==="lesson"){
    const k=id+"-"+extra, x=lessonRef(k); if(!x)return;
    const d=load(); (d.recent=d.recent||{})[k]=new Date().toISOString(); save(d);
    const line=main.querySelector(".lvline"); if(!line||$("#markbtn"))return;
    line.insertAdjacentHTML("beforeend",` <button type="button" class="linkb" id="markbtn"></button>`);
    const b=$("#markbtn"), paint=()=>{const on=!!(load().marks||{})[k];b.textContent=on?"Bookmarked ✓":"Bookmark";b.setAttribute("aria-pressed",on)};
    b.onclick=()=>{const d=load();(d.marks=d.marks||{})[k]=d.marks[k]?0:new Date().toISOString();save(d);paint()}; paint();
  }
};
