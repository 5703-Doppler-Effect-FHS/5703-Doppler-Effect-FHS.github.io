// Title case for names and headings. Changes what is shown only: ids, saved progress and links are untouched.
const TitleCase=(()=>{
  const SMALL=new Set("a an the and or but nor of to in on for at by from with vs per as".split(" "));
  const cap=w=>w.replace(/[a-z]/i,c=>c.toUpperCase());
  function tc(s){
    const t=String(s); if(!/[a-z]/.test(t))return t; const parts=t.split(/(\s+)/), words=parts.map((w,i)=>/\S/.test(w)?i:-1).filter(i=>i>=0);
    if(words.length>10||/[.!]$/.test(t.trim())&&words.length>3)return t;           // a sentence, not a title
    words.forEach((i,n)=>{const w=parts[i], bare=w.replace(/^[^A-Za-z0-9]+|[^A-Za-z0-9]+$/g,""), prev=n?parts[words[n-1]]:"";
      if(!bare||/[A-Z]/.test(bare.slice(1))||/\d/.test(bare)||/\w\.\w/.test(bare))return;   // TeleOp, goBILDA, M3, shop.js
      if(/^\d[\d.]*$/.test(prev)&&/^(mm|cm|m|rpm|in|lb|kg|g|v|a|s|x)$/i.test(bare))return;
      const first=n===0||/[:.?]$/.test(prev)||/^[^A-Za-z0-9&]+$/.test(prev), last=n===words.length-1;
      if(SMALL.has(bare.toLowerCase())&&!first&&!last){parts[i]=w.toLowerCase();return}
      parts[i]=w.split("-").map((p,k)=>k&&SMALL.has(p.toLowerCase())?p:cap(p)).join("-")});
    return parts.join("");
  }
  // names that come from the site's data, so lists, menus and search all agree
  const each=(o,key)=>{try{for(const x of Array.isArray(o)?o:Object.values(o))if(x&&x[key])x[key]=tc(x[key])}catch(e){}};
  for(const c of SITE.categories){c.name=tc(c.name);for(const u of c.units){u.title=tc(u.title);each(u.lessons,"title")}}
  each(MECHS,"t"); each(LABS,"t"); each(SKILLS,"t"); each(CASES,"t"); each(REPAIRS,"t"); each(SITE.practice,"name"); each(SITE.assemblies,"name"); each(BUILDS,"t"); each(CHALLENGES,"t"); each(CADFILES,1); each(AWARDS,"n");
  // headings written into pages
  const PICK="h1,h2,h3,summary,summary>b,legend,th,.crumb,.crumb a,.rail span,.list a b,.alist b,.dgrid a b,.card>b,.tile b,.path a,#gs-res a b,.pn b";
  const SKIP="#quiz,.game,.askq,.flip,#tip,#sres,.parts,#manual,.book";
  const fix=el=>{if(el.closest(SKIP))return; for(const n of el.childNodes)if(n.nodeType===3&&n.nodeValue.trim()){const v=tc(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v}};
  const scan=root=>{if(root.nodeType!==1)root=root.parentElement;if(!root)return;const e=root.closest(PICK);if(e)fix(e);root.querySelectorAll(PICK).forEach(fix)};
  new MutationObserver(list=>{let h=false;for(const m of list)for(const n of m.addedNodes){scan(n);h=true}
    const t=document.querySelector("main h1"); if(h&&t){const v=t.textContent+" | "+SITE.team;if(document.title!==v)document.title=v}}).observe(document.body,{childList:true,subtree:true});
  scan(document.body);
  return tc;
})();
