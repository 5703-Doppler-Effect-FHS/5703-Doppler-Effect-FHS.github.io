// Color per subject, the home page pictures, and the 3D printing, recording notes and Extra tips pages.
const TONE={start:"#b7791f",cad:"#2563eb",build:"#d9641e",wire:"#d03c3c",mech:"#7c4ddb",code:"#168a5b",comp:"#c23d7f",ai:"#4f46e5",team:"#0f8796",tips:"#64748b"};
const TILEPIC={start:"wheels",cad:"gears",build:"m3",wire:"hubs",mech:"turret",code:"odometry",comp:"field",ai:"aiwalls",team:"arm"};
const toneFor=hash=>{const [page,id]=hash.replace("#","").split("-");
  if(page==="cat")return id; if(["unit","lesson","test","cards","pairs"].includes(page)){const u=findUnit(id);return u?u.cat.id:""}
  if(page==="lab"){const u=LABS[id]&&findUnit(LABS[id].u[0].split("-")[0]);return u?u.cat.id:"mech"}
  if(page==="model"){const m=MECHS[id],u=m&&findUnit(m.l.split("-")[0]);return u?u.cat.id:"mech"}
  return {mechanisms:"mech",practice:"cad",build:"cad",challenge:"cad",addin:"cad",videos:"cad",cad:"cad",howto:"cad",printer:"cad",ftc:"comp",ftcquiz:"comp",manual:"comp",awards:"comp",award:"comp",advance:"comp",awardquiz:"comp",glossary:"code",team:"team",progress:"team",plan:"team",tips:"mech",sources:"mech",labs:"mech",fix:"mech",repair:"mech",week:"start",coach:"team",season:"team",skills:"team",skill:"team",review:"team"}[page]||""};
const stillOrMoving=id=>calm&&SHEETS.models.i[id]?cell("models",id,""):`<img src="m3d-${id}.webp" alt="" loading="lazy">`;
const subjectTile=(c,done,all)=>`<a class="tile subject" style="--c:${TONE[c.id]}" href="#cat-${c.id}"><span class="tpic">${stillOrMoving(TILEPIC[c.id])}</span><b>${icon(c.id,24)}${esc(c.name)}</b><span class="dim">${esc(c.blurb)}</span>${done?`<span class="mini"><i style="width:${100*done/all}%"></i></span>`:""}<span class="small count">${done?`${done} of ${all} units done`:`${all} units`}</span></a>`;
// The opening picture: the Hyperion turret with sound waves bunched up ahead of it, the Doppler effect.
const waves=()=>`<svg class="waves" viewBox="0 0 900 520" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${[1,2,3,4,5,6,7,8].map(n=>`<circle cx="${560-n*34}" cy="270" r="${n*76}"/>`).join("")}</svg>`;
const waveHero=t=>`<section class="wave"><div class="wavein"><div class="wavetext">${t}</div><figure>${waves()}<a href="#model-turret"><img src="turret-clear.webp" data-clear alt="Hyperion turret, turning" width="960" height="640"></a></figure></div></section>`;
const heroPics=()=>`<div class="heropics" aria-hidden="true">${["turret","mecanum","transwheels"].map(stillOrMoving).join("")}</div>`;

Object.assign(ICON,{printer:'<path d="M4 4h16v16H4zM4 9h16M10 9v3h4V9M8 17h8"/>',tips:'<path d="M9 18h6M10 21h4M12 3a6 6 0 00-3.500 10.900c.6.500 1 1.200 1 2.100h5c0-.9.400-1.600 1-2.100A6 6 0 0012 3z"/>'});

const vids=list=>`<div class="shots">${list.map(([v,t,by])=>`<figure><button type="button" class="vid" data-yt="${v}" aria-label="Play ${esc(t)}">${shot(v)}${play}</button><figcaption><b>${esc(t)}</b><br><span class="dim">${esc(by)}, <a class="under" href="https://www.youtube.com/watch?v=${v}" target="_blank" rel="noopener">open on YouTube</a></span></figcaption></figure>`).join("")}</div>`;
function printerPage(){
  return crumb(["Design and CAD","#cat-cad"],["3D printing"])+`<div class="headic">${icon("printer",36)}${h1("3D printing")}</div>`+`<p>Our printer is a Bambu P2S. Learn the slicer, choose a filament and keep the printer clean.</p>
  <div class="btns"><a class="btn" href="#unit-cad4">Take the 3D printing unit</a><a class="btn" href="#practice">Model something to print</a></div>
  <section class="band" style="--c:#2563eb"><h2>1. Slicers</h2><p>A slicer turns your model into layers and tool paths. We use Bambu Studio.</p>
  <ol><li>Export the part from Fusion as STL or 3MF.</li><li>Lay the biggest flat face on the plate.</li><li>Pick the printer, plate and filament.</li><li>Set walls, infill and supports. More walls add more strength than more infill.</li><li>Slice, then drag through the layer preview before you print.</li></ol>
  ${vids([["Tc6xLuijLBg","The only Bambu Studio tutorial you need","3D Print Dood"],["nFRblzA0zdQ","Bambu Studio slicer basics","The 3D Print Zone"]])}</section>
  <section class="band" style="--c:#7c4ddb"><h2>2. Filaments</h2>
  <div class="scroll"><table><thead><tr><th>Filament</th><th>Like</th><th>Good for</th><th>Watch out</th></tr></thead><tbody>
  <tr><td><b>PLA</b></td><td>Stiff and easy</td><td>Prototypes and test fits</td><td>Goes soft in a hot car</td></tr>
  <tr><td><b>PETG</b></td><td>Tough, bends a little</td><td>Most robot parts</td><td>Strings if it is damp</td></tr>
  <tr><td><b>PETG-CF</b></td><td>Stiffer, matte</td><td>Plates and mounts, like the Hyperion turret sides</td><td>Use a hardened steel nozzle</td></tr>
  <tr><td><b>TPU</b></td><td>Rubbery</td><td>Soft wheels, bumpers and grips</td><td>Print slowly. Most TPU cannot go through the AMS</td></tr>
  <tr><td><b>ABS or ASA</b></td><td>Handles heat</td><td>Parts near hot motors</td><td>Warps, and needs air flowing out of the room</td></tr></tbody></table></div>
  ${vids([["lQQbcur7RDw","Every 3D printing filament explained","Black Arrow 3D"],["995fgTsbDhQ","Filament guide in 2 minutes","PROTO PRINT"]])}</section>
  <section class="band" style="--c:#168a5b"><h2>3. Basic maintenance</h2>
  <div class="steps"><div><h3>Every print</h3><p>Check the plate is clean and the first layer sticks. Do not touch the print surface with fingers.</p></div><div><h3>When prints stop sticking</h3><p>Wash the plate with dish soap and water, then dry it fully.</p></div><div><h3>Now and then</h3><p>Clear scraps out of the bottom, wipe the rods and check the belts. Follow Bambu's guide for which parts get oil or grease.</p></div><div><h3>Clogs</h3><p>Dry the filament first. Then follow the nozzle steps on the printer screen.</p></div></div>
  <p class="tip">The nozzle and bed stay hot after a print. Let them cool, or ask a mentor, before you reach in.</p>
  ${vids([["fApCEW2RZb8","Clean and lubricate the P2S axes","3D Print Duo"],["aPPXNnhhICY","P2S maintenance, every fix","Planet 3DP"],["nU5jIOvjgNI","Clear a nozzle clog","MetaMachining"],["NDMuAzrokIw","Looking after the belts","3D Musketeers"]])}</section>`;
}
const howBox=p=>{const h=HOWTO[p.id];return h?`<details class="howto"><summary>Detailed steps, with every click and size <span class="dim small">(try it yourself first)</span></summary><ol>${h.s.map(x=>`<li>${esc(x)}</li>`).join("")}</ol><p class="tip"><b>Common mistake:</b> ${esc(h.m)}</p></details>`:""};
function howtoPage(){
  return crumb(["Design and CAD","#cat-cad"],["CAD practice","#practice"],["Modeling notes"])+h1("Modeling Notes")+`<p>Steps for every practice part, with the mistake people make most. Try the part on your own before you open its notes.</p><div class="btns"><button type="button" onclick="document.querySelectorAll('.howto').forEach(d=>d.open=true);print()">Print all</button></div>`
  +["Beginner","Intermediate","Advanced","Expert"].map(l=>`<h2>${l}</h2>`+exList().filter(p=>p.level===l).map(p=>`<details class="howto"><summary>${esc(exName(p.id,p.name))}</summary><ol>${HOWTO[p.id].s.map(x=>`<li>${esc(x)}</li>`).join("")}</ol><p class="tip"><b>Common mistake:</b> ${esc(HOWTO[p.id].m)}</p><p><a class="under" href="#practice-${p.id}">Open the drawing and checker</a></p></details>`).join("")).join("");
}
