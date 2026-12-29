// What a student has done with each lesson. Opening a page only counts as "Viewed".
const PROGRESSNAMES=["Not Started","Viewed","In Progress","Completed","Mastered","Mentor Verified"];
const PASSCHECK=75, PASSUNIT=80;
function lessonState(id,n,d=load()){
  const r=d[id]||{}, key=id+"-"+n, checks=(d.log||[]).filter(x=>x.k==="check"&&x.i===key), best=Math.max(-1,...checks.map(x=>x.s));
  const skill=typeof SKILLS!=="undefined"&&Object.entries(SKILLS).some(([k,s])=>(s.u||[]).includes(key)&&((d.skills||{})[k]||{l:[]}).l.some(t=>t.p&&t.w==="mentor"));
  if(skill)return 5;
  const done=(r.marked&&r.marked[n])||best>=PASSCHECK;
  if(done)return best===100&&(r.post||0)>=PASSUNIT?4:3;
  if(best>=0)return 2;
  return r.read&&r.read[n]?1:0;
}
const stateTag=s=>`<span class="st st${s}">${PROGRESSNAMES[s]}</span>`;
