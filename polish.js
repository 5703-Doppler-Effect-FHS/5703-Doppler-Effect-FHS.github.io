// Small touches for polish.css: page name for layout, quiz progress bar, back to top.
(function(){
const main=document.querySelector("main"), head=document.querySelector("header");
const size=()=>document.documentElement.style.setProperty("--head",head.offsetHeight+"px");
addEventListener("resize",size);
function page(){
  document.body.dataset.page=location.hash.slice(1).split("-")[0];
  dress(); size();
}
function dress(){
  // home: the survey line belongs beside the main button
  const hero=main.querySelector(".wavetext"), ask=main.querySelector(".pathbox>.ask");
  if(hero&&ask){const box=ask.parentElement; hero.querySelector(".ask")?.remove(); hero.append(ask); box.remove()}
  // quiz: a bar that fills as you go
  const quiz=main.querySelector("#quiz");
  if(quiz){const m=/Question (\d+) of (\d+)/.exec(quiz.textContent);
    if(m&&!quiz.querySelector(".qbar"))quiz.insertAdjacentHTML("afterbegin",`<div class="qbar" aria-hidden="true"><i style="transform:scaleX(${m[1]/m[2]})"></i></div>`)}
}
new MutationObserver(()=>dress()).observe(main,{childList:true,subtree:true});
addEventListener("hashchange",page); page();
// long pages: one button back to the top
const up=document.createElement("button"); up.type="button"; up.className="totop no-w"; up.textContent="Top"; up.setAttribute("aria-label","Back to the top"); up.hidden=true;
up.onclick=()=>scrollTo({top:0,behavior:"smooth"}); document.body.append(up);
addEventListener("scroll",()=>{up.hidden=scrollY<innerHeight*1.5},{passive:true});
})();

/* ---------- smooth moving pictures ----------
   Every m3d-NAME.webp is a still. When it is on screen, the matching 30 fps video plays in its place.
   People who ask their computer for less motion only see the still. */
(function(){
const calmer=matchMedia("(prefers-reduced-motion:reduce)").matches, ua=navigator.userAgent;
const seeThrough=!(/safari/i.test(ua)&&!/chrome|chromium|android|crios|fxios|edg/i.test(ua));   // Safari cannot play see-through webm
const main=document.querySelector("main"); if(calmer)return;
const io=new IntersectionObserver(l=>l.forEach(({target:v,isIntersecting:on})=>{if(on){if(!v.src)v.src=v.dataset.src;v.play().catch(()=>{})}else v.pause()}),{rootMargin:"150px"});
function swap(img){
  const src=img.getAttribute("src"), clear=img.hasAttribute("data-clear"); img.dataset.seen=1; if(clear&&!seeThrough)return;
  const v=document.createElement("video"); v.muted=v.loop=v.playsInline=true; v.preload="none"; v.poster=src; v.dataset.src=src.replace(".webp",clear?".webm":".mp4");
  v.className="loop"; v.width=960; v.height=640; v.disablePictureInPicture=true; v.tabIndex=-1;
  if(img.alt){v.setAttribute("role","img");v.setAttribute("aria-label",img.alt)}else v.setAttribute("aria-hidden","true");
  v.addEventListener("error",()=>{if(v.src&&v.isConnected)v.replaceWith(img)}); img.replaceWith(v); io.observe(v);
}
const scan=()=>main.querySelectorAll('img[src^="m3d-"]:not([data-seen]),img[data-clear]:not([data-seen])').forEach(swap);
new MutationObserver(scan).observe(main,{childList:true,subtree:true}); scan();
})();
