// Sign in, saved scores and the team results page.
// Scores go to the team's own Google Sheet when settings.js has a link. Without one they stay in this browser.
const Members=(()=>{
  const LS={get(k,f){try{const v=JSON.parse(localStorage.getItem(k));return v==null?f:v}catch(e){return k in ram?ram[k]:f}},set(k,v){ram[k]=v;try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},del(k){delete ram[k];try{localStorage.removeItem(k)}catch(e){}}}, ram={};
  const link=()=>SETTINGS.scoresLink.trim(), online=()=>!!link();
  let me=LS.get("me",null), note="";                                   // me = {id,name,token}
  if(me&&online()&&!me.token)me=null;                                // signed in before the team sheet was connected: join again
  const key=()=>me?"guide:"+me.id:"guide";
  const load=()=>LS.get(key(),{}), save=d=>{LS.set(key(),d);sync()};
  const hash=async s=>{try{return [...new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s)))].map(b=>b.toString(16).padStart(2,"0")).join("")}catch(e){let h=5381;for(const c of s)h=(h*33^c.charCodeAt())>>>0;return "x"+h}};
  const slug=n=>n.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g," ").trim().replace(/ /g,"_");
  const cleanName=n=>n.replace(/\s+/g," ").trim().slice(0,30);
  async function call(body,wait=20000){
    const c=new AbortController(),t=setTimeout(()=>c.abort(),wait);
    try{const r=await fetch(link(),{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(body),signal:c.signal}); const j=await r.json(); if(!j.ok){const e=Error(j.error||"That did not work. Try again.");e.said=1;throw e} return j}
    catch(e){if(e.said)throw e;throw Error("The team sheet did not answer. Check your internet and try again.")}finally{clearTimeout(t)}
  }
  // every finished test, quiz and CAD check is one line in the log
  function record(kind,item,score,extra){
    const d=load(), row={t:new Date().toISOString(),k:kind,i:item,s:Math.round(score)}; if(extra)row.x=extra;
    d.log=[...(d.log||[]),row].slice(-600); if(online()&&me)d.queue=[...(d.queue||[]),row]; save(d);
  }
  let timer,busy=false;
  function sync(now){ if(!online()||!me)return; clearTimeout(timer); timer=setTimeout(push,now?0:2500) }
  async function push(){
    if(busy){sync();return} const who=me,k=key(),d=LS.get(k,{}),q=d.queue||[]; busy=true;
    try{const {queue,...data}=d; await call({a:"sync",id:who.id,token:who.token,rows:q,data});
      const e=LS.get(k,{}); e.queue=(e.queue||[]).slice(q.length); LS.set(k,e); note="Saved to the team sheet"}
    catch(e){note=e.said?e.message:"Not sent yet. It will try again."; if(!e.said)setTimeout(()=>sync(),30000)}
    busy=false; dispatchEvent(new Event("members"));
  }
  const merge=(a,b)=>{ // keep the best of both when the same person used two computers
    const o={...a}; for(const [k,v] of Object.entries(b||{})){const w=o[k];
      if(w==null)o[k]=v; else if(k==="log"){const s=new Map([...w,...v].map(r=>[r.t+r.k+r.i,r]));o.log=[...s.values()].sort((x,y)=>x.t<y.t?-1:1)}
      else if(k==="queue")continue; else if(k==="labs"||k==="rev"||k==="fix"){o[k]={...w};for(const i in v)if(!w[i]||(v[i].t||"")>(w[i].t||""))o[k][i]=k==="labs"?{...w[i],...v[i],s:Math.max(v[i].s||0,(w[i]||{}).s||0)}:v[i]} else if(k==="skills"){o[k]={...w};for(const i in v){const s=new Map([...((w[i]||{}).l||[]),...(v[i].l||[])].map(x=>[x.t,x]));o[k][i]={l:[...s.values()].sort((x,y)=>x.t<y.t?-1:1).slice(-8)}}} else if(k==="builds")o[k]={...v,...w}; else if(k==="profile"){const [p,q]=(v.at||0)>(w.at||0)?[v,w]:[w,v];o[k]={...q,...p,end:{...q.end,...p.end}}} else if(k==="parts"||k==="hard"||k==="pairs"){o[k]={...v,...w};if(k==="parts")for(const p in v)o[k][p]=Math.max(v[p],w[p]||0)}
      else if(typeof v==="number"&&typeof w==="number")o[k]=Math.max(v,w);
      else if(v&&w&&typeof v==="object"&&!Array.isArray(v))o[k]={...v,...w,...(v.read||w.read?{read:{...v.read,...w.read}}:{}),...(v.marked||w.marked?{marked:{...v.marked,...w.marked}}:{}),...(v.pre!=null?{pre:v.pre}:{}),...(v.post!=null||w.post!=null?{post:Math.max(v.post||0,w.post||0)}:{}),...(v.done||w.done?{done:true}:{})}}
    return o};
  const guest=()=>LS.get("guide",{}), isEmpty=d=>!Object.keys(d).length;
  function enter(m,data,keepGuest){ me=m; LS.set("me",me); let d=merge(LS.get(key(),{}),data||{}); if(keepGuest){const g=guest();if(!isEmpty(g)){d=merge(d,g);LS.del("guide")} if(online())d.queue=[...(d.log||[])]} if(!d.profile&&guest().profile)d.profile=guest().profile; LS.set(key(),d); sync(true); dispatchEvent(new Event("members")) }
  // lesson reviews carry no name: they are kept apart from the person's saved data
  async function sendReviews(){
    if(!online()||sending)return; sending=true;
    try{for(const r of LS.get("reviewq",[])){await call({a:"review",...r});LS.set("reviewq",LS.get("reviewq",[]).filter(x=>x.rid!==r.rid))}}catch(e){}
    sending=false;
  }
  function review(r){
    const row={rid:Math.random().toString(36).slice(2,12),t:new Date().toISOString().slice(0,10),...r};
    LS.set("reviews",[...LS.get("reviews",[]),row].slice(-500)); if(online()){LS.set("reviewq",[...LS.get("reviewq",[]),row]);sendReviews()}
  }
  let sending=false;
  async function join(name,pin,code){
    name=cleanName(name); if(name.length<2)throw Error("Type your first name and last initial, like Sam R."); if(!/^\d{4,8}$/.test(pin))throw Error("Pick a PIN with 4 to 8 numbers.");
    if(online()){const r=await call({a:"join",name,pin,code});enter({id:r.id,name:r.name,token:r.token},{},true);return}
    const all=LS.get("members",{}), id=slug(name); if(!id)throw Error("Please use letters in your name."); if(all[id])throw Error("That name is taken on this computer. Sign in instead, or add another letter.");
    all[id]={name,pin:await hash(id+":"+pin),joined:new Date().toISOString()}; LS.set("members",all); enter({id,name},{},true);
  }
  async function signin(name,pin){
    name=cleanName(name); if(!name||!pin)throw Error("Type your name and PIN.");
    if(online()){const r=await call({a:"signin",name,pin});enter({id:r.id,name:r.name,token:r.token},r.data);return}
    const id=slug(name), m=LS.get("members",{})[id]; if(!m||m.pin!==await hash(id+":"+pin))throw Error("That name and PIN do not match."); enter({id,name:m.name});
  }
  const signout=async()=>{ if(online()&&me)await push(); me=null; LS.del("me"); note=""; dispatchEvent(new Event("members")) };
  // everyone's results, for the team page
  async function team(code){
    if(online()){const r=await call({a:"team",code});return r}
    const all=LS.get("members",{}); return {reviews:LS.get("reviews",[]),members:Object.entries(all).map(([id,m])=>({id,name:m.name,joined:m.joined,profile:LS.get("guide:"+id,{}).profile})),rows:Object.keys(all).flatMap(id=>(LS.get("guide:"+id,{}).log||[]).map(r=>({m:id,...r})))};
  }
  const totals=()=>call({a:"totals"});
  addEventListener("online",()=>{sync(true);sendReviews()}); setTimeout(sendReviews,1500);
  return {call,load,save,record,review,join,signin,signout,team,totals,sync,online,get me(){return me},get note(){return note},pending:()=>(load().queue||[]).length,wipe(){save({})}};
})();
const load=Members.load, save=Members.save;
