// EDIT THIS FILE to change lessons. Keep every file in the main folder of the repo, not in folders.
// Everything between quotes is text people see.
//
// A key term looks like this:   ["Term","What it means.","A real example.",picture or code,"my-photo.jpg"]
//   The photo at the end is optional. Leave it out until you have one.
//   The pretests and posttests are made from these terms automatically.
//
// A lesson can also have extras, after its list of terms:
//   lesson("Name",[ ...terms... ],{video:"abc123XYZ",photos:[["drill.jpg","Our drill press"]],videos:[["YouTubeID","Title","Channel"]]})
//   video  = your team's own video: a YouTube ID, or a file such as "gears.mp4"
//   photos = your own pictures with a caption
//   videos = helpful videos from other people

/* ---------- small drawing helpers ---------- */
const S=b=>`<svg viewBox="0 0 240 140" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${b}</svg>`;
const R=(x,y,w,h,f)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}"${f?' fill="currentColor" fill-opacity=".16"':''}/>`;
const C=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}"${f?' fill="currentColor" fill-opacity=".16"':''}/>`;
const L=(a,b,c,d,dash)=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}"${dash?' stroke-dasharray="5 5"':''}/>`;
const P=(d,f)=>`<path d="${d}"${f?' fill="currentColor" fill-opacity=".16"':''}/>`;
const T=(x,y,s)=>`<text x="${x}" y="${y}" fill="currentColor" stroke="none" font-size="12" text-anchor="middle">${s}</text>`;
const A=(a,b,c,d)=>{const t=Math.atan2(d-b,c-a),h=k=>`${c-8*Math.cos(t+k)} ${d-8*Math.sin(t+k)}`;return L(a,b,c,d)+P(`M${h(.5)}L${c} ${d}L${h(-.5)}`)};
const G=(x,y,r,n)=>{let p="";for(let k=0;k<n;k++)for(const [f,q] of [[-.32,r-4],[-.16,r+4],[.16,r+4],[.32,r-4]]){const a=(k+f)*2*Math.PI/n;p+=(p?"L":"M")+(x+q*Math.cos(a)).toFixed(1)+" "+(y+q*Math.sin(a)).toFixed(1)}return P(p+"Z",1)+C(x,y,3)};
const threads=(x,y,len)=>R(x,y,len,16)+Array.from({length:Math.floor(len/8)},(_,i)=>L(x+4+i*8,y,x+i*8,y+16)).join("");
const hex=(x,y,r)=>P("M"+[0,1,2,3,4,5].map(i=>`${(x+r*Math.cos(i*Math.PI/3)).toFixed(1)} ${(y+r*Math.sin(i*Math.PI/3)).toFixed(1)}`).join("L")+"Z",1);

const B=(x,y,w,h,t)=>R(x,y,w,h,1)+T(x+w/2,y+h/2+4,t);                       // box with a word in it
const F=(...a)=>{const g=22,w=(228-g*(a.length-1))/a.length;return S(a.map((t,i)=>B(6+i*(w+g),50,w,40,t)+(i?A(6+i*(w+g)-g+3,70,6+i*(w+g)-3,70):"")).join(""))}; // steps with arrows
const BOT=(x,y)=>R(x,y,44,26,1)+C(x+9,y+30,7)+C(x+35,y+30,7);               // little robot
const MAN=(x,y)=>C(x,y,7)+L(x,y+7,x,y+28)+L(x-10,y+15,x+10,y+15)+L(x,y+28,x-8,y+42)+L(x,y+28,x+8,y+42); // person
const BAT=(x,y)=>R(x,y,50,26,1)+R(x+50,y+8,5,10,1)+T(x+25,y+17,"12 V");      // battery
const YES=(x,y)=>P(`M${x-8} ${y}l6 7l12 -15`), NO=(x,y)=>L(x-7,y-7,x+7,y+7)+L(x-7,y+7,x+7,y-7);

/* ---------- lessons ---------- */
const lesson=(title,concepts,more={})=>({title,concepts,video:"",photos:[],videos:[],...more});
const unit=(id,title,level,lessons)=>({id,title,level,lessons,preForm:"",form:""}); // Google Form links

const SCREW_GUIDE=[
 [
  "What is a screw?",
  "A screw is a metal stick with a ramp wrapped around it. The ramp is called the thread and the top is called the head. When you turn the head, the ramp pulls the screw in."
 ],
 [
  "Nail, screw or bolt?",
  "A nail is hammered in and only the squeeze on its sides holds it, so it pulls out more easily. A screw is turned in and its threads hook into the material. A bolt goes all the way through and a nut on the other end squeezes the parts together like a sandwich."
 ],
 [
  "Sizes and threads",
  "Our team only uses M3 screws. M3 means 3 mm wide. The threads are 0.5 mm apart. Coarse threads are far apart and are the normal choice. Fine threads are closer together. A screw and nut must have the same size and thread. If they will not turn by hand at the start, back out and try again."
 ],
 [
  "Holes",
  "A clearance hole lets the screw slide through. For M3 it is 3.4 mm. A tapped hole has threads cut inside. For M3, drill 2.5 mm first, then tap. A heat-set insert is a brass nut you melt into a 3D print with a soldering iron."
 ],
 [
  "Which screw, and when",
  "Socket head: strong, good for most jobs. Button head: low and rounded, for tight spaces. Countersunk: sits flat, needs a cone-shaped hole. Set screw: no head, locks a gear or hub onto a shaft. Wood screw: pointed, cuts its own threads."
 ],
 [
  "How long?",
  "Add up everything the screw goes through: both parts, any washer and the nut. Pick the next length up. Example: 4 + 4 + 0.5 + 4 = 12.5 mm, so use M3 x 14. Length is measured under the head, except countersunk screws, where it includes the head."
 ],
 [
  "Washers and nylock nuts",
  "A washer spreads the push so the head or nut does not dig in. A nylock nut has a nylon ring inside that squeezes the threads, so shaking cannot spin it off easily. The screw must reach all the way through the ring."
 ],
 [
  "Tools",
  "Hex key (Allen key) or hex driver turns the head: 2.5 mm for M3 socket heads, 2 mm for M3 button and countersunk heads. A wrench or nut driver holds the nut: 5.5 mm for M3. Pliers grab small parts and a Phillips screwdriver turns cross-shaped heads, such as many servo screws."
 ],
 [
  "How to tighten",
  "Start every screw with your fingers. Clockwise goes in, the other way comes out. Hold the nut with one tool and turn the head with the other, or the nut just spins. With several screws, put them all in loosely and then tighten in a criss-cross. Push the key all the way in and use the exact size so the hole does not round out. Long end of the key in the screw spins fast. The short end gives more force."
 ],
 [
  "Why screws come loose",
  "A tight screw is stretched a tiny bit, like a rubber band, and that pull holds the parts together. A shaking robot can make a plain nut slip a little at a time until the joint is loose. Use nylock nuts, or blue threadlocker on metal-to-metal threads only (it can crack some plastics such as polycarbonate), and check your robot before every match."
 ],
 [
  "How tight is tight enough?",
  "Stop when the head sits flat, the washer will not spin and nothing wiggles. Too loose and it shakes apart. Too tight and plastic cracks, the hex hole rounds out or the screw snaps. An electric screwdriver with a clutch helps: it clicks and stops at the tightness you set. Start on a low number."
 ],
 [
  "Using blue threadlocker",
  "We use blue (Loctite 243) on metal screws. Clean the threads, shake the bottle, put one small drop where the nut will sit, then tighten. It holds after about 10 minutes and reaches full strength in 24 hours. Normal tools can still undo it. Do not use red, which needs heat to remove, and keep it off plastic because it can crack it."
 ]
];

const SITE={
 team:"5703 Doppler Effect",
 categories:[
 {id:"start",name:"Start here",blurb:"How FTC works and how to stay safe in the shop.",units:[
  unit("start1","How FTC works","Beginner",[
   lesson("A match",[
    ["Match","One game on the field, about two and a half minutes long.","Two robots per side play, then everyone resets the field.",S(R(60,10,120,120)+BOT(72,20)+BOT(124,20)+BOT(72,80)+BOT(124,80))],
    ["Alliance","Two teams working together on the same side.","Red has your robot and another school's robot.",S(BOT(40,35)+BOT(156,35)+T(120,52,"+")+T(62,95,"your robot")+T(178,95,"partner"))],
    ["Auto","The first 30 seconds, when robots run by themselves.","Nobody touches a controller while the robot scores.",S(R(20,60,200,20)+R(20,60,42,20,1)+T(41,50,"30 s")+T(41,100,"code only"))],
    ["TeleOp","The two minutes when drivers control the robot.","It starts 8 seconds after the self-driving part ends.",S(R(20,60,200,20)+R(74,60,146,20,1)+T(147,50,"2 min")+T(147,100,"drivers"))],
    ["Drive team","The students and coach who work at the field during play.","Up to four people, with no more than one coach.",S([45,95,145,195].map(x=>MAN(x,40)).join("")+T(120,110,"drivers, human player, coach"))]],
    {videos:[["sUH3z5a5S9I","This season's game: BIOBUZZ","FIRST Tech Challenge"]]}),
   lesson("A season",[
    ["Kickoff","The day in September when the new game is announced.","The whole team watches the reveal and starts listing ideas.",S(P("M40 40L95 25V95L40 80Z",1)+L(105,60,130,60)+L(102,40,125,28)+L(102,80,125,92)+T(175,64,"new game!"))],
    ["Competition Manual","The official rule book for the season.","You look up R102 to check the 18 inch starting size. Open it from the FTC rules page.",S(R(70,15,100,110,1)+[40,58,76,94].map(y=>L(84,y,156,y)).join(""))],
    ["Inspection","The check a robot must pass before it can play.","A volunteer makes sure it fits the size limit and is wired safely.",S(BOT(50,50)+R(140,25,60,85)+YES(158,50)+YES(158,72)+YES(158,94))],
    ["Qualifier","An event where teams play, get judged and try to move on.","Doing well here can send you to the state championship.",F("event","do well","state")],
    ["Gracious Professionalism","Competing hard while being kind and helping others.","Lending a spare motor to a team you play next.",S(MAN(70,45)+MAN(170,45)+L(80,60,160,60)+T(120,50,"help"))]])]),
  unit("start2","Staying safe","Beginner",[
   lesson("Before you start",[
    ["Safety glasses","Eye protection you wear any time tools or robots are running.","A snapped zip tie bounces off the lens, not your eye.",S(R(45,50,60,40,1)+R(135,50,60,40,1)+L(105,62,135,62)+L(45,60,25,50)+L(195,60,215,50))],
    ["Tie back","Keeping hair, strings and sleeves away from spinning parts.","Hoodie strings go inside your shirt before drilling.",S(C(120,50,28)+P("M95 38Q120 10 145 38")+P("M147 45Q175 55 165 85")+R(145,42,10,8,1))],
    ["Closed-toe shoes","Footwear that covers your whole foot.","A dropped battery lands on a sneaker, not on a bare foot.",S(P("M50 40H95V75Q150 75 175 95V110H50Z",1)+L(50,102,175,102))],
    ["Clear workspace","A table with only the tools and parts you need.","No loose screws where the wheels are about to spin.",S(L(20,95,220,95)+L(40,95,40,125)+L(200,95,200,125)+BOT(98,57))],
    ["Ask first","Checking with a trained person before using a new tool.","A mentor shows you the drill press before you touch it.",S(MAN(80,45)+MAN(160,45)+P("M95 20H145V38H120L112 46V38H95Z")+T(120,33,"how?"))]]),
   lesson("While you work",[
    ["Power off","Switching the robot fully down before your hands go inside it.","You flip the switch, then fix the chain.",S(R(90,30,60,80,1)+R(105,70,30,30,1)+T(120,55,"OFF"))],
    ["Hands clear","Calling out a warning before the robot moves.","You say \"clear!\" and wait until everyone steps back.",S(BOT(98,55)+C(120,72,52)+T(120,135,"stay outside"))],
    ["Cut away","Pointing the blade so a slip moves outward, not into you.","The knife travels toward the empty side of the table.",S(MAN(50,45)+R(80,70,40,8,1)+P("M120 70L150 74L120 78Z")+A(155,74,205,74))],
    ["Hot tool","Something that burns, like a soldering iron or printer nozzle.","You put the iron back in its stand after every insert.",S(R(30,60,90,20,1)+P("M120 64L165 70L120 76Z")+[175,190,205].map(x=>P(`M${x} 90q8 -12 0 -24q-8 -12 0 -24`)).join(""))],
    ["Battery care","Handling packs so they never short, crush or overheat.","A pack with a torn wrap goes to a mentor, not the robot.",S(BAT(35,55)+YES(65,110)+R(145,55,50,26,1)+P("M155 55l8 10l-6 6l10 10")+NO(170,110))]])])]},
 {id:"cad",name:"Design and CAD",blurb:"Draw parts in Fusion, print them and fit them together.",units:[
  unit("cad1","Sketches and solid shapes","Beginner",[
   lesson("Sketching",[
    ["Sketch","A flat 2D drawing that a 3D shape is made from.","Drawing a 40 x 20 rectangle on the top plane.",S(P("M40 100L90 40H200L150 100Z")+R(95,58,60,24,1))],
    ["Dimension","A number that fixes the size of something in a drawing.","Typing 24 mm between two hole centers.",S(C(70,60,10)+C(170,60,10)+L(70,75,70,105)+L(170,75,170,105)+A(120,98,72,98)+A(120,98,168,98)+T(120,118,"24 mm"))],
    ["Constraint","A rule that controls how lines relate to each other.","Forcing two lines to stay parallel.",S(L(40,50,200,50)+L(40,95,200,95)+L(112,42,104,58)+L(124,42,116,58)+L(112,87,104,103)+L(124,87,116,103)+T(120,130,"parallel"))],
    ["Fully defined","A drawing where every size and position is locked.","No line can be dragged, and Fusion shows them all in black.",S(R(60,35,120,60,1)+C(60,95,5)+T(120,115,"120 x 60, pinned at corner")+T(120,27,"nothing can move"))],
    ["Construction line","A dashed helper for layout that does not become a solid edge.","Drawn through the middle to space two holes evenly.",S(R(40,35,160,70)+L(120,20,120,125,1)+C(80,70,9)+C(160,70,9))]],{videos:[["iXxghtBnWaY","Learn Fusion, day 1: your first 3D model","DBA Design Studio"]]}),
   lesson("Making it 3D",[
    ["Extrude","Pulls a flat shape into a solid with thickness.","Turning a rectangle into a 4 mm thick plate.",S(P("M30 110L60 85H120L90 110Z",1)+A(130,90,130,45)+P("M140 70L170 45H230L200 70Z",1)+P("M140 70V95H200V70M200 95L230 70V45"))],
    ["Body","A single solid piece of shape inside a design.","One block in the browser list that you can show or hide.",S(P("M70 50L100 30H180L150 50Z",1)+P("M70 50V105H150V50M150 105L180 85V30")+T(120,130,"one solid"))],
    ["Fillet","Rounds off a sharp edge.","Making the corner of a bracket curved so it is less likely to crack.",S(P("M40 30H90V75Q90 90 105 90H200V115H40Z",1)+A(160,45,100,80)+T(170,38,"rounded"))],
    ["Chamfer","Cuts a sharp edge off at a flat angle.","A 45 degree bevel on a shaft end so it slides into a bearing.",S(P("M30 50H170L195 65V80L170 95H30Z",1)+A(200,35,186,56)+T(195,28,"45°"))],
    ["Hole feature","A tool that cuts a round opening to a set size and depth.","Adding a 3.4 mm opening through a plate for a screw.",S(P("M30 50H100V95H30ZM140 50H210V95H140Z",1)+L(100,50,140,50,1)+L(120,20,120,125,1)+A(120,120,101,120)+A(120,120,139,120)+T(120,137,"3.4 mm"))]])]),
  unit("cad2","Designing parts to print","Intermediate",[
   lesson("Fit and strength",[
    ["Clearance","A planned gap so two parts can fit or move.","Leaving 0.2 mm on each side so a lid slides on.",S(P("M50 30H190V120H170V50H70V120H50Z",1)+R(78,55,84,60,1)+T(120,135,"gap on each side"))],
    ["Tolerance","How far a real size may differ from the drawn size.","A 10 mm peg that prints anywhere from 9.8 to 10.2 mm.",S(R(70,40,100,45,1)+A(120,105,72,105)+A(120,105,168,105)+T(120,125,"10 ± 0.2 mm"))],
    ["Wall thickness","How much material lies between the inside and outside of a part.","A printed box with 2 mm sides instead of 0.8 mm.",S(R(50,25,140,90,1)+R(70,45,100,50)+A(30,70,50,70)+A(90,70,70,70)+T(120,132,"sides of a box"))],
    ["Layer direction","The way a print is stacked, which sets where it is weakest.","A hook that snaps between the lines because it was printed standing up.",S(R(60,25,50,90,1)+[40,55,70,85,100].map(y=>L(60,y,110,y)).join("")+A(150,70,200,70)+T(175,95,"splits here"))],
    ["Overhang","A part of a print that sticks out with nothing under it.","The flat top arm of a T shape that needs support.",S(P("M95 115V55H45V30H195V55H145V115Z",1)+L(45,115,195,115)+T(52,85,"no support"))]]),
   lesson("Working smarter",[
    ["STL","A mesh file made of triangles, commonly sent to a slicer.","Exporting a bracket so Bambu Studio can slice it.",S(P("M60 110L120 25L180 110Z",1)+L(90,68,150,68)+L(90,68,120,110)+L(150,68,120,110)+T(120,132,"triangles"))],
    ["STEP","A CAD file that keeps exact faces and curves for editing elsewhere.","Sending a motor mount to a teammate who uses Onshape.",S(R(30,45,60,60,1)+A(100,75,140,75)+R(150,45,60,60,1)+C(60,75,14)+C(180,75,14)+T(120,128,"exact geometry"))],
    ["User parameter","A named value you can reuse and change in one place.","Setting hole = 3.4 mm so every opening updates together.",S(R(45,20,150,30)+T(120,40,"hole = 3.4")+A(100,55,60,95)+A(120,55,120,95)+A(140,55,180,95)+C(60,110,10)+C(120,110,10)+C(180,110,10))],
    ["Pattern","Repeats a feature at even spacing.","Making a row of eight openings 8 mm apart from just one.",S(R(20,45,200,50,1)+[40,72,104,136,168,200].map(x=>C(x,70,8)).join("")+A(40,115,200,115))],
    ["Mirror","Copies a shape to the other side of a line or plane.","Designing the left side plate and getting the right one free.",S(P("M40 110V40H70L95 110Z",1)+L(120,15,120,130,1)+P("M200 110V40H170L145 110Z",1))]])]),
  unit("cad4","3D printing","Intermediate",[
   lesson("Getting ready to print",[
    ["Slicer","A program that turns a 3D model into printer instructions.","Bambu Studio cuts your bracket into thin layers.",F("model","slice","print")],
    ["Filament","The plastic string a printer melts.","A 1.75 mm roll of black PETG.",S(C(85,70,50,1)+C(85,70,16)+P("M85 20Q160 10 175 60V120"))],
    ["PETG","A tough plastic that bends a little before it breaks.","We print robot parts with it because it takes hits well.",S(P("M40 90Q120 40 200 90")+P("M40 102Q120 52 200 102")+A(120,25,120,55)+T(120,125,"bends, does not snap"))],
    ["Build plate","The flat surface a print sticks to.","Wipe it clean so corners do not lift.",S(P("M30 100L70 70H210L170 100Z",1)+P("M95 85V55H145V85"))],
    ["First layer","The bottom slice, which holds everything above it.","Watch it finish before you walk away.",S(R(50,95,140,8,1)+R(70,80,100,15)+R(70,65,100,15)+L(20,103,220,103))]],
    {videos:[["f05hmVVJJ-E","Bambu Studio basics","The 3D Print Zone"]]}),
   lesson("Making prints strong",[
    ["Walls","The solid outlines around the outside of a print.","Going from 2 to 4 makes a bracket much stiffer.",S(R(50,20,140,100)+R(58,28,124,84)+R(66,36,108,68)+T(120,74,"4 lines thick"))],
    ["Infill","The pattern that fills the inside of a print.","A grid at 25 percent saves plastic but still holds.",S(R(50,20,140,100)+[70,90,110,130,150,170].map(x=>L(x,20,x,120)).join("")+[40,60,80,100].map(y=>L(50,y,190,y)).join(""))],
    ["Support","Extra plastic printed under parts that would hang in the air.","You peel it off after the print cools.",S(P("M60 120V25H190V45H85V120Z",1)+[105,120,135,150,165,180].map(x=>L(x,47,x,120,1)).join(""))],
    ["Warping","Corners curling up as plastic cools.","A long plate rocks on the table because its ends lifted.",S(P("M30 75Q120 110 210 75V60Q120 95 30 60Z",1)+L(20,103,220,103)+A(35,55,35,30)+A(205,55,205,30))],
    ["Test print","A small, quick print that checks one thing.","Printing only the bearing pocket before the whole side plate.",S(R(20,30,110,80)+C(55,70,15)+R(160,45,50,50,1)+C(185,70,15))]],
    {videos:[["uMcwERACHTg","Infill and walls for stronger prints","James_Engine"]]})]),
  unit("cad3","Assemblies and motion","Advanced",[
   lesson("Joints",[
    ["Component","A separate part with its own place in the design tree.","A wheel saved as its own item so it can be copied four times.",S(R(95,15,50,26)+T(120,33,"robot")+L(120,41,120,70)+L(50,70,190,70)+[50,120,190].map(x=>L(x,70,x,90)+R(x-28,90,56,26,1)).join("")+T(50,108,"wheel")+T(120,108,"plate")+T(190,108,"motor"))],
    ["Assembly","Several parts put together as they would be on the robot.","A motor, plate, gear and screws shown as one gearbox.",S(R(30,40,30,70,1)+R(60,60,70,30)+G(155,75,22,10)+C(45,55,4)+C(45,95,4))],
    ["Rigid joint","Locks two parts so they cannot move relative to each other.","Fixing a motor to its mounting plate in the model.",S(R(40,45,75,55,1)+R(115,45,75,55,1)+C(105,72,4)+C(125,72,4)+T(120,125,"no movement"))],
    ["Revolute joint","Lets a part spin around one axis.","An arm swinging on a pivot point.",S(R(30,90,70,25,1)+C(65,85,7)+L(65,85,175,45)+P("M165 85A60 60 0 0 0 140 25")+A(148,32,138,24))],
    ["Slider joint","Lets a part travel in a straight line.","A carriage moving up and down a rail.",S(L(30,85,210,85)+L(30,100,210,100)+R(90,55,55,30,1)+A(85,40,40,40)+A(150,40,195,40))]],{videos:[["geGE_hc4Kt4","Fusion joints, step by step","CADADDA Design Academy"],["HiSOCPizpCo","A full assembly from scratch","Antalz"]]}),
   lesson("Checking the design",[
    ["Interference","Two parts in the model that overlap and could not both exist.","A gear tooth that passes through the side plate on screen.",S(R(50,35,85,70,1)+R(105,55,85,70,1)+C(120,80,30)+T(120,18,"overlap"))],
    ["Motion limit","The furthest a moving connection is allowed to go.","Stopping an arm at 110 degrees so it cannot hit the frame.",S(C(60,110,6)+L(60,110,170,110)+L(60,110,30,30,1)+P("M115 110A55 55 0 0 0 42 58")+T(130,60,"max 110°"))],
    ["Center of mass","The single point where the weight of something balances.","Keeping the battery low so the robot does not tip over.",S(R(50,30,140,70)+C(120,80,9,1)+L(105,80,135,80)+L(120,65,120,95)+C(70,112,10)+C(170,112,10))],
    ["Iteration","A new version improved from what the last one taught you.","Version 2 of an intake with wider spacing after version 1 jammed.",S(R(10,55,55,35)+T(37,77,"v1")+A(70,72,90,72)+R(95,55,55,35)+T(122,77,"v2")+A(155,72,175,72)+R(180,55,55,35,1)+T(207,77,"v3"))],
    ["Bearing fit","The hole size chosen so a ball bearing sits snugly without cracking the part.","Test printing 13.0, 13.1 and 13.2 mm pockets to see which holds a 13 mm ring.",S(C(120,70,48)+C(120,70,42,1)+C(120,70,20)+[0,1,2,3,4,5,6,7].map(i=>C(120+31*Math.cos(i*.785),70+31*Math.sin(i*.785),7)).join(""))]])])]},
 {id:"build",name:"Building",blurb:"Screws, tools, motors, drivetrains and strong parts.",units:[
  unit("build1","Screws and nuts","Beginner",[
   Object.assign(lesson("Screws",[
    ["Thread size","The outside diameter of a screw's spiral, such as M3.","An M3 is about 3 mm across.",S(threads(50,55,140)+L(50,55,30,55)+L(50,71,30,71)+A(35,25,35,53)+A(35,101,35,73)+T(120,105,"M3 = 3 mm across"))],
    ["Screw length","How long a screw is, usually measured from under the head.","The 10 in M3 x 10.",S(R(40,35,28,56,1)+threads(68,55,120)+L(68,92,68,112)+L(188,71,188,112)+A(128,108,70,108)+A(128,108,186,108)+T(128,126,"10 mm"))],
    ["Socket head","A tall round head with a six sided hole in the top.","The most common cap screw on FTC kits, tightened from above.",S(R(30,40,45,50,1)+threads(75,57,90)+C(195,65,28,1)+hex(195,65,13))],
    ["Button head","A low domed head for places with little room.","A rounded top that keeps a moving slide from catching.",S(P("M75 40Q35 45 35 65Q35 85 75 90Z",1)+threads(75,57,100))],
    ["Countersunk","A cone shaped head that sits flush with the surface.","A screw in a wheel plate that nothing can snag on.",S(P("M30 50H90L105 72H125L140 50H210V115H30Z",1)+P("M90 50H140L122 68V105H108V68Z",1))]]), {guide:SCREW_GUIDE.slice(0,6),video:""}),
   lesson("Nuts, holes and tightening",[
    ["Hex nut","A six sided piece with inside threads that goes on the end of a screw.","The plain metal piece you hold with a wrench while turning.",S(hex(80,70,42)+C(80,70,16)+R(160,48,28,45,1)+T(174,115,"side view"))],
    ["Nylock","A locking nut with a plastic ring that resists vibration.","The kind you use on a drivetrain so it does not shake loose.",S(R(70,60,100,40,1)+R(82,40,76,20)+L(100,40,100,100,1)+L(140,40,140,100,1)+T(120,28,"nylon ring")+T(120,120,"metal"))],
    ["Washer","A flat ring that spreads pressure under a head.","Protecting a printed plate so the screw does not sink in.",S(C(70,70,38,1)+C(70,70,15)+P("M150 80H220V90H150Z",1)+R(170,55,30,25)+L(185,90,185,120))],
    ["Clearance hole","An opening big enough for a screw to pass through freely.","3.4 mm for an M3.",S(P("M30 55H92V95H30ZM148 55H210V95H148Z",1)+R(108,20,24,105)+T(65,120,"gap"))],
    ["Tapped hole","An opening with threads cut into it so a screw grips the material.","Screwing straight into an aluminum block with no nut.",S(P("M30 45H105V110H30ZM135 45H210V110H135Z",1)+[55,67,79,91,103].map(y=>L(105,y,112,y-5)+L(135,y,128,y-5)).join(""))]],{guide:SCREW_GUIDE.slice(6)})]),
  unit("build2","Tools and measuring","Beginner",[
   lesson("Hand tools",[
    ["Hex key","An L shaped six sided bar that turns screws with inside sockets.","The 2.5 mm one used on M3 cap screws.",S(P("M60 25H76V100H200V116H60Z",1)+hex(68,18,9))],
    ["Wrench","A flat tool with an open jaw or ring that grips the outside of a nut.","Holding the back side still while you tighten the front.",S(P("M30 65H165Q175 40 205 45L190 62V78L205 95Q175 100 165 75H30Z",1))],
    ["Nut driver","A screwdriver style handle with a deep six sided socket.","Spinning a 5.5 mm hex down a long stud inside a frame.",S(R(25,52,75,36,1)+R(100,64,75,12)+R(175,56,40,28)+hex(225,70,9))],
    ["Calipers","A sliding tool that measures sizes to a fraction of a millimeter.","Checking that a shaft is 7.98 mm wide.",S(R(20,45,200,18,1)+P("M30 63V115L45 63")+P("M110 63V115L95 63")+R(85,38,65,32)+T(117,59,"8.0"))],
    ["Flush cutters","Small snips that trim close to a surface.","Cutting the tail off a zip tie with no sharp stub.",S(P("M30 40L130 70L30 100M130 70L200 45M130 70L200 95")+C(130,70,5,1)+L(215,25,215,115))]]),
   lesson("Shop tools",[
    ["Pliers","Two hinged jaws for gripping and bending.","Pulling a stubborn connector by its housing.",S(P("M20 55L120 65V75L20 85Z",1)+C(125,70,8)+P("M132 65Q180 30 220 40M132 75Q180 110 220 100"))],
    ["Crimper","Squeezes a metal terminal tightly onto a wire.","Making a new battery lead connector without solder.",S(P("M20 70H95")+R(95,58,55,24,1)+L(110,58,110,82)+L(130,58,130,82)+A(122,15,122,52)+A(122,125,122,88))],
    ["Deburring tool","A small swivel blade that removes sharp leftover edges.","Smoothing a freshly cut aluminum channel so it does not slice fingers.",S(R(25,55,95,30,1)+P("M120 70H155Q185 70 180 100Q175 110 165 100"))],
    ["Drill bit","A spinning cutter that makes or enlarges round openings.","Using a 3.4 mm one to open up a tight print.",S(P("M30 55H80V85H30Z",1)+P("M80 58H180L205 70L180 82H80Z")+[100,125,150,175].map(x=>L(x,82,x-18,58)).join(""))],
    ["Thread tap","A hardened screw shaped cutter that makes inside threads.","Turning it into a 2.5 mm pilot so an M3 can grip.",S(R(30,55,35,30,1)+threads(65,62,120)+P("M185 62L210 70L185 78")+L(75,70,175,70,1))]])]),
  unit("build3","Strong connections","Intermediate",[
   lesson("Holding parts together",[
    ["Heat-set insert","A brass threaded sleeve melted into plastic with a soldering iron.","Giving a printed mount metal threads you can reuse.",S(P("M30 60H95V115H30ZM145 60H210V115H145Z",1)+R(95,60,50,35)+[68,76,84].map(y=>L(95,y,145,y)).join("")+P("M112 15H128V45L120 55L112 45Z",1))],
    ["Standoff","A threaded post that holds two plates a set distance apart.","Keeping the two sides of a gearbox 24 mm from each other.",S(R(30,20,180,14,1)+R(30,106,180,14,1)+R(58,34,18,72)+R(164,34,18,72))],
    ["Gusset","A triangle shaped brace that stiffens a corner.","Adding a diagonal plate where an upright meets the base.",S(R(40,15,22,105)+R(62,98,150,22)+P("M62 45L135 98H62Z",1))],
    ["Two-point mount","Fastening at both ends so a part cannot swing.","Using a pair of screws on a sensor so it cannot twist.",S(R(40,45,160,50,1)+C(75,70,11)+C(165,70,11)+L(68,70,82,70)+L(158,70,172,70))],
    ["Threadlocker","A liquid that hardens in threads to stop loosening.","A drop of blue on a metal motor screw.",S(threads(40,62,150)+P("M110 15Q126 40 110 48Q94 40 110 15Z",1)+R(130,52,40,36))]],{videos:[["eVNfVQTYIz4","Installing heat-set inserts","PTSolns"]]}),
   lesson("Shafts and hubs",[
    ["Shaft","A rod that carries spinning parts and passes power along.","The hex rod that runs through your intake rollers.",S(R(20,62,200,16,1)+R(60,30,22,80)+R(150,42,22,56))],
    ["Bearing","A ring with balls inside that lets a rod spin with little friction.","Pressed into each side plate so an axle turns freely.",S(C(120,70,55)+C(120,70,25,1)+[0,1,2,3,4,5,6,7].map(i=>C(120+40*Math.cos(i*.785),70+40*Math.sin(i*.785),10)).join(""))],
    ["Set screw","A headless screw that presses on a rod to hold a part in place.","Tightened onto the flat of a D axle so a gear cannot slip.",S(C(120,75,48)+P("M108 93A22 22 0 1 1 132 93Z",1)+R(113,95,14,28))],
    ["Clamping hub","A split collar that squeezes around a rod when tightened.","Holding a wheel firmly without digging a mark into the axle.",S(C(120,75,48,1)+C(120,75,22)+L(116,27,116,53)+L(124,27,124,53)+R(95,32,50,10))],
    ["Spacer","A plain sleeve that fills a gap so parts stay in position.","A 3 mm ring that stops a wheel rubbing the frame.",S(R(20,64,200,12)+R(40,25,20,90,1)+R(60,50,40,40,1)+R(100,30,30,80))]])]),
  unit("build5","Motors and servos","Intermediate",[
   lesson("Motors",[
    ["HD Hex Motor","The REV spinner that powers our wheels and arm.","It spins about 6000 times a minute with nothing attached.",S(R(60,40,110,60,1)+R(170,62,30,16,1)+R(40,48,20,44)+T(115,74,"motor"))],
    ["Speed","How many turns something makes each minute.","A flywheel at 3000 rpm.",S(C(110,70,40,1)+P("M110 18A52 52 0 0 1 162 70")+A(161,60,162,72)+T(205,75,"rpm"))],
    ["Torque","Twisting strength.","An arm with a heavy claw needs a lot of it.",S(C(60,70,10,1)+R(60,64,120,12,1)+A(172,30,172,60)+T(120,110,"push x distance"))],
    ["Stall","When a motor is powered but cannot turn.","An arm jammed on the frame, getting hot fast.",S(R(30,45,70,50,1)+R(100,62,40,16,1)+R(140,30,20,80,1)+NO(195,70))],
    ["Back-driving","A load turning the motor when the power is off.","A lift that slowly slides down after the match.",S(R(90,20,60,30,1)+A(120,55,120,100)+C(185,100,16,1)+A(150,100,166,100))]]),
   lesson("Servos",[
    ["Servo","A small motor that can move to an angle and hold it.","It opens and closes a claw.",S(R(65,50,100,55,1)+C(95,42,9)+R(95,34,70,14,1))],
    ["Spline","The tiny teeth on a servo shaft that grip the horn.","A 25 tooth one will not fit a 24 tooth horn.",S(G(120,70,34,25))],
    ["Servo horn","The arm or disk that bolts onto a servo.","You screw a claw finger to it.",S(C(70,70,24,1)+P("M75 47L195 60V80L75 93Z",1)+C(70,70,7)+C(170,70,5)+C(140,70,5))],
    ["Continuous mode","A servo setting where it spins nonstop instead of going to an angle.","Two of them turn the rollers on a small intake.",S(R(80,65,80,50,1)+C(120,50,14,1)+P("M95 50A25 25 0 1 1 120 75")+A(128,75,116,75))],
    ["Travel limit","The farthest angles a servo should be allowed to reach.","Setting 0.2 and 0.8 so the claw never hits the frame.",S(C(120,105,7,1)+L(120,105,60,45,1)+L(120,105,180,45,1)+L(120,105,120,30)+P("M70 55A70 70 0 0 1 170 55")+T(45,40,"0.2")+T(196,40,"0.8"))]])]),
  unit("build6","Drivetrains","Intermediate",[
   lesson("Wheels and frames",[
    ["Drivetrain","The frame, wheels and motors that move the robot.","It is usually the first thing we build.",S(R(70,25,100,90)+[[52,30],[170,30],[52,80],[170,80]].map(([x,y])=>R(x,y,18,30,1)).join(""))],
    ["Traction wheel","A rubber wheel that grips and only rolls forward and back.","Good for pushing, but it cannot slide sideways.",S(C(120,70,48,1)+C(120,70,10)+[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>L(120+48*Math.cos(i*.524),70+48*Math.sin(i*.524),120+54*Math.cos(i*.524),70+54*Math.sin(i*.524))).join(""))],
    ["Mecanum wheel","A wheel with rollers set at 45 degrees.","Four of these let the robot move in any direction.",S(R(90,20,60,100)+[30,50,70,90].map(y=>L(94,y+18,146,y,0)).join(""))],
    ["Omni wheel","A wheel with small rollers that let it slip sideways.","It works well as a small wheel that measures movement.",S(C(120,70,48)+[0,1,2,3,4,5,6,7].map(i=>C(120+48*Math.cos(i*.785),70+48*Math.sin(i*.785),8,1)).join("")+C(120,70,9))],
    ["Wheelbase","The distance between the front and back wheels.","A longer one makes the robot harder to tip forward.",S(R(50,40,140,30,1)+C(70,82,18)+C(170,82,18)+A(120,118,70,118)+A(120,118,170,118))]]),
   lesson("Making it drive well",[
    ["Direct drive","The motor shaft turns the wheel with nothing in between.","Fewer parts to break, but the motor sits right at the wheel.",S(R(30,50,90,40,1)+R(120,64,35,12,1)+R(155,30,30,80,1))],
    ["Chain drive","A chain carries power from the motor to a wheel farther away.","The motors sit in the middle and turn the front wheels.",S(C(60,70,18,1)+C(180,70,28,1)+L(60,52,180,42,1)+L(60,88,180,98,1))],
    ["Square frame","A frame where all corners are exactly 90 degrees.","Measure both diagonals. If they match, you are good.",S(R(60,20,120,100)+L(60,20,180,120,1)+L(180,20,60,120,1))],
    ["Ground clearance","The gap between the floor and the lowest part of the robot.","Too little and it gets stuck on game pieces.",S(R(50,40,140,35,1)+C(70,90,18)+C(170,90,18)+L(20,108,220,108)+A(120,92,120,76)+A(120,92,120,107))],
    ["Low weight","Putting heavy parts near the floor so the robot does not tip.","The battery goes between the wheels, not on the arm.",S(R(70,20,100,80)+BAT(94,70)+C(85,110,10)+C(155,110,10))]])]),
  unit("build7","Building it to last","Advanced",[
   lesson("Plan and test",[
    ["Prototype","A quick, rough version built to learn something.","Cardboard and tape to see if a claw shape works.",F("rough","test","improve")],
    ["Brainstorm","Listing many ideas before picking one.","Everyone draws three intakes and nobody says no yet.",S([50,120,190].map(x=>C(x,50,22,1)+L(x,72,x,82)).join("")+T(120,115,"many ideas first"))],
    ["Decision matrix","A table that scores ideas so the choice is fair.","The roller intake scores 33 and the claw scores 23.",S(R(30,25,180,90)+L(30,55,210,55)+L(30,85,210,85)+L(100,25,100,115)+L(155,25,155,115)+T(127,45,"fast")+T(182,45,"easy")+T(65,75,"roller")+T(65,105,"claw")+T(127,75,"5")+T(182,75,"4")+T(127,105,"3")+T(182,105,"3"))],
    ["Cycle test","Running something many times to find weak spots.","Opening the claw 100 times and counting the misses.",S(P("M120 25A45 45 0 1 1 78 55")+A(80,62,77,50)+T(120,75,"x 100"))],
    ["Bill of materials","A list of every part you need and how many.","24 screws, 24 nuts, 4 bearings, 2 plates.",S(R(60,15,120,110)+T(105,40,"screws")+T(160,40,"24")+T(105,65,"nuts")+T(160,65,"24")+T(105,90,"plates")+T(160,90,"2"))]]),
   lesson("Easy to fix, hard to break",[
    ["Module","A section you can take off in one piece.","The whole intake comes off with four screws.",S(R(30,40,80,60,1)+R(140,40,70,60,1)+A(132,70,114,70)+C(150,50,3)+C(150,90,3))],
    ["Tool access","Leaving room for a key or wrench to reach each screw.","A hole in the plate lets your hex key through.",S(R(60,85,120,20,1)+R(108,70,24,15,1)+L(120,20,120,70)+L(120,20,165,20))],
    ["Backlash","A little free play between moving parts.","The arm wiggles before its gears push back.",S(G(80,75,36,12)+G(166,75,40,13)+P("M112 25A60 60 0 0 1 135 25")+A(118,24,108,28))],
    ["Bracing","Extra pieces that stop a frame from bending.","A diagonal bar between two tall posts.",S(R(50,20,14,100,1)+R(176,20,14,100,1)+L(64,110,176,30)+L(64,118,176,38))],
    ["Spare","An extra part kept ready for repairs.","Two servos already wired and labeled in the pit box.",S(R(40,60,160,60)+P("M40 60L60 40H180L200 60")+C(80,90,14,1)+C(120,90,14,1)+C(160,90,14,1))]])])]},
 {id:"wire",name:"Wiring",blurb:"Hubs, batteries, cables and keeping it all neat.",units:[
  unit("wire1","Robot electronics","Beginner",[
   lesson("The main parts",[
    ["Control Hub","The robot's computer. It runs your code.","Our drive motors plug straight into it.",S(R(55,30,130,80,1)+[70,95,120,145].map(x=>R(x,95,15,10)).join("")+T(120,65,"runs code"))],
    ["Expansion Hub","A second box that adds more ports.","We plug in the launcher and intake here.",S(R(20,45,85,55,1)+R(135,45,85,55,1)+L(105,72,135,72)+T(62,77,"main")+T(177,77,"more"))],
    ["Driver Station","The handheld screen that connects to the robot by Wi-Fi.","You pick a program and press INIT, then play.",S(R(30,40,90,60,1)+P("M85 60L100 70L85 80Z",1)+P("M140 50Q152 70 140 90M155 40Q172 70 155 100M170 30Q192 70 170 110"))],
    ["Battery","The 12 volt pack that powers everything.","A full one reads about 13 volts.",S(BAT(92,55)+T(120,110,"powers the robot"))],
    ["Main power switch","One switch that turns off the whole robot.","It sits where anyone can reach it quickly.",S(BAT(20,57)+L(75,70,105,70)+R(105,52,34,36,1)+L(139,70,170,70)+R(170,50,50,40,1)+T(122,45,"on/off")+T(195,74,"hub"))]],
    {videos:[["9yTXpZ_AJBk","The Control and Expansion Hubs","Edwin Yazbec"]]}),
   lesson("Ports",[
    ["Motor port","Where the thick two-wire power cables plug in. Each hub has four.","Front left goes in port 0.",S(R(40,45,160,50,1)+[0,1,2,3].map(i=>R(54+i*36,60,22,20)+T(65+i*36,115,i)).join(""))],
    ["Encoder port","Where the cable that counts motor turns plugs in.","Motor 2 needs its count cable in number 2 as well.",S(R(30,45,55,50,1)+L(85,60,150,60)+L(85,80,150,80,1)+R(150,45,60,50,1)+T(118,50,"power")+T(118,100,"counts"))],
    ["Servo port","Where servo cables plug in. Each hub has six.","The white signal wire goes to the S on the hub.",S(R(20,50,200,40,1)+[0,1,2,3,4,5].map(i=>R(31+i*31,62,20,16)+T(41+i*31,110,i)).join(""))],
    ["I2C port","Where smart sensors send numbers to the hub.","A color or distance sensor plugs in here.",S(R(30,50,55,40,1)+A(85,70,150,70)+R(150,45,60,50,1)+T(57,74,"sensor")+T(180,74,"hub"))],
    ["Digital port","Where simple on or off sensors plug in.","A touch sensor reads pressed or not pressed.",S(P("M30 95H75V45H120V95H165V45H210")+T(52,115,"off")+T(98,35,"on"))]],
    {videos:[["Hx5LLxSHOMc","Wiring a robot, start to finish","Edwin Yazbec"]]}),
   lesson("Every cable explained",[
    ["Motor power cable","Two thick wires that carry up to 12 volts to make a shaft spin.","The hub swaps plus and minus to make it go backward.",S(R(20,50,50,40,1)+R(170,50,50,40,1)+L(70,62,170,62)+L(70,78,170,78)+T(45,74,"hub")+T(195,74,"motor")+T(120,55,"red")+T(120,95,"black"))],
    ["Encoder cable","Four thin wires that report how far a motor has turned.","Black is ground, red is 3.3 V, white and blue carry the counts.",S(R(20,40,50,60,1)+R(170,40,50,60,1)+[50,63,77,90].map(y=>L(70,y,170,y)).join("")+T(45,74,"hub")+T(195,74,"count"))],
    ["Servo cable","Three wires: ground, 5 volts and a signal that says which angle.","Black goes to the ground mark. This plug can go in backward.",S(R(20,45,50,50,1)+R(170,45,50,50,1)+[55,70,85].map(y=>L(70,y,170,y)).join("")+T(45,74,"hub")+T(195,74,"servo")+T(120,50,"ground")+T(120,115,"signal"))],
    ["I2C cable","Four wires that let smart sensors send numbers to the hub.","White carries the data and blue keeps the beat.",S(R(20,40,50,60,1)+R(170,40,50,60,1)+[50,63].map(y=>L(70,y,170,y)).join("")+P("M70 80H90V72H105V80H120V72H150V80H170")+P("M70 95H80V87H90V95H100V87H110V95H120V87H130V95H140V87H150V95H170")+T(45,74,"hub")+T(195,74,"sensor"))],
    ["RS485 cable","Three thin wires that let two hubs talk to each other.","It runs from the Control Hub to the Expansion Hub, next to a power cable.",S(R(15,40,80,60,1)+R(145,40,80,60,1)+[58,70,82].map(y=>L(95,y,145,y)).join("")+T(55,74,"Control")+T(185,74,"Expansion"))]],
    {videos:[["jHfYzrSF4pY","Crimping a JST connector","enph twofivethree"]]}),
   lesson("Where everything plugs in",[
    ["Port map","A list of what is plugged into each numbered port.","Motor 0 is frontLeft, motor 1 is frontRight.",S(R(50,20,140,100)+L(50,45,190,45)+L(110,20,110,120)+T(80,37,"port")+T(150,37,"name")+T(80,65,"0")+T(150,65,"frontLeft")+T(80,90,"1")+T(150,90,"frontRight"))],
    ["Analog port","Where sensors that send a changing voltage plug in.","A potentiometer on an arm sends 0 to 3.3 volts.",S(P("M30 100Q60 100 80 70T130 45T210 40")+L(30,115,215,115)+T(120,132,"voltage goes up and down"))],
    ["+5V power port","Extra 5 volt supply for small things that are not servos.","It feeds an LED strip or a powered USB hub.",S(R(30,50,60,40,1)+A(90,70,150,70)+R(150,50,60,40,1)+T(60,74,"5 V")+T(180,74,"lights"))],
    ["USB port","Where a webcam plugs into the hub.","The camera sends video through one cable.",S(R(30,45,70,50,1)+C(65,70,14)+C(65,70,5,1)+L(100,70,160,70)+R(160,58,40,24,1)+T(65,115,"camera"))],
    ["Status light","The colored light on a hub that shows how it is doing.","Solid green means it is running and connected.",S(R(60,40,120,60,1)+C(150,70,10)+P("M150 48V40M166 58l6-5M166 82l6 5M150 92v8")+T(105,74,"hub"))]],
    {videos:[["YdgaknRQvKQ","Control Hub: getting started","REV Robotics"],["mUgn_jmI3U0","Why robots disconnect, and the fix","Brogan M. Pratt"]]})]),  unit("wire2","Clean, reliable wiring","Intermediate",[
   lesson("Connectors",[
    ["XT30","The yellow plug used for robot battery power.","It only fits one way, so plus and minus cannot swap.",S(P("M80 40H160V100H95L80 85Z",1)+C(105,70,9)+C(138,70,9)+T(105,118,"+")+T(138,118,"-"))],
    ["JST VH","The two pin plug that carries motor power.","It clicks when it is all the way in.",S(R(85,45,70,45,1)+R(98,58,16,18)+R(126,58,16,18)+L(106,90,106,120)+L(134,90,134,120))],
    ["Polarity","Which side is plus and which is minus.","Red to red and black to black.",S(R(40,45,160,18,1)+R(40,80,160,18,1)+T(120,58,"+ red")+T(120,93,"- black"))],
    ["Tug test","Gently pulling a cable to see if it is really connected.","A loose crimp slides out on the table, not in a match.",S(R(40,50,60,40,1)+L(100,70,160,70)+A(165,70,215,70)+T(120,115,"pull gently"))],
    ["Short circuit","Plus and minus touching where they should not.","A bare wire rubs on metal and blows the fuse.",S(BAT(92,85)+P("M100 85V40H140V85")+P("M120 20l-8 16h14l-8 18"))]]),
   lesson("Neat and safe",[
    ["Cable label","A tag that says what a wire is for.","\"intake\" written on tape at both ends.",S(P("M20 70H70M170 70H220")+R(70,52,100,36,1)+T(120,75,"intake"))],
    ["Strain relief","Fixing a cable so pulls never reach the plug.","A zip tie holds the wire to the frame near the hub.",S(R(20,45,50,50,1)+P("M70 70Q95 70 105 85H220")+R(130,76,10,18,1)+L(120,95,220,95))],
    ["Service loop","A little extra wire so moving parts do not pull it tight.","The turret can turn all the way without tugging.",S(P("M20 90H85C140 90 140 30 110 30S80 90 135 90H220"))],
    ["Wire routing","Choosing a safe path for each cable.","Along the frame, away from gears and wheels.",S(R(30,20,180,100)+P("M45 105V35H195V105")+G(120,85,18,10))],
    ["Fuse","A part that breaks the circuit when too much current flows.","A 20 amp one pops and protects the wires.",S(L(20,70,70,70)+R(70,50,100,40)+P("M70 70Q95 50 115 68M125 72Q145 90 170 70")+L(170,70,220,70))]])])]},
 {id:"mech",name:"Gears and mechanisms",blurb:"How robots turn, lift, grab and launch.",units:[
  unit("build4","Gears and motion","Beginner",[
   lesson("Gears",[
    ["Driver gear","The toothed wheel connected to the motor.","The 12 tooth one on the motor output that turns everything else.",S(G(80,70,30,12)+G(159,70,45,18)+T(80,125,"motor"))],
    ["Gear ratio","Output teeth divided by input teeth, which sets speed against torque.","48 teeth turned by 16 gives 3 to 1.",S(G(65,70,22,8)+G(156,70,65,24)+T(65,115,"16T")+T(156,52,"48T"))],
    ["Idler","A middle wheel that changes direction without changing the overall ratio.","Added between two others so the output spins the same way as the motor.",S(G(48,75,25,10)+G(110,75,30,12)+G(185,75,38,15)+T(110,125,"middle"))],
    ["Compound train","Two gears locked on one rod so reductions multiply.","A 3 to 1 stage feeding another 3 to 1 stage to make 9 to 1.",S(G(40,70,18,8)+G(105,70,45,18)+G(105,70,16,8)+G(175,70,45,18))],
    ["Planetary","A center sun, orbiting planets and an outer ring sharing one axis.","The compact stacked gearbox on the front of many FTC motors.",S(C(120,70,66)+G(120,70,18,10)+G(120,32,14,8)+G(87,89,14,8)+G(153,89,14,8))]],{videos:[["txQs3x-UN34","Gear ratios, shown visually","driving 4 answers"],["5IjG4iSJYQ4","Speed and torque","Kelsey Ed Learning Technology"]]}),
   lesson("Moving things",[
    ["Timing belt","A toothed loop that carries motion between wheels without slipping.","Powering an intake roller that sits far from its motor.",S(C(55,70,28)+C(190,70,28)+L(55,42,190,42)+L(55,98,190,98)+[75,95,115,135,155,175].map(x=>L(x,42,x,49)+L(x,98,x,91)).join(""))],
    ["Pulley","A grooved or toothed wheel that a belt or string wraps around.","The wheel at the top of a lift that the string passes over.",S(C(120,50,32,1)+C(120,50,5)+L(88,50,88,125)+L(152,50,152,125)+A(152,95,152,125))],
    ["Chain and sprocket","Metal links running on pointed wheels to move heavy loads.","Like a bicycle drive, used on a heavy arm.",S(G(60,70,26,9)+G(185,70,38,13)+L(60,40,185,28,1)+L(60,100,185,112,1))],
    ["Linear slide","Nested rails that extend to reach far from a compact start.","Lifting a scoring bucket high up from inside the size limit.",S(R(40,70,70,55)+R(55,42,40,55)+R(65,12,20,55,1)+A(150,110,150,20)+T(185,70,"extends"))],
    ["Turret","A rotating platform that aims a mechanism without turning the drivetrain.","Swinging a shooter toward the goal while driving straight.",S(R(40,95,160,25)+P("M75 95A45 12 0 0 1 165 95",1)+R(100,55,40,30,1)+R(140,60,50,12)+A(170,35,75,35))]],{videos:[["z8gWUxX0_qA","Belt-driven linear slides","Brogan M. Pratt"]]})]),
  unit("mech2","Planetary gearboxes","Intermediate",[
   lesson("Inside a planetary gearbox",[
    ["Sun gear","The small gear in the middle. The motor turns it.","A 13 tooth one gives more torque than a 29 tooth one.",S(C(120,70,64)+G(120,70,20,10)+A(200,30,140,60)+T(205,24,"here"))],
    ["Planet gears","The small ones that roll around the middle one.","REV cartridges have several that share the load.",S(C(120,70,64)+C(120,70,17)+G(120,30,16,9)+G(120,110,16,9)+G(80,70,16,9)+G(160,70,16,9))],
    ["Ring gear","The outer gear with teeth on the inside. It stays still.","It is the black case of each cartridge.",S(C(120,70,64,1)+C(120,70,52)+Array.from({length:24},(_,i)=>L(120+52*Math.cos(i*.262),70+52*Math.sin(i*.262),120+46*Math.cos(i*.262),70+46*Math.sin(i*.262))).join(""))],
    ["Carrier","The plate that holds the rolling gears. It is the output.","It turns slower but much stronger than the motor.",S(C(120,70,58)+C(120,70,40,1)+[[120,38],[120,102],[88,70],[152,70]].map(([x,y])=>C(x,y,6)).join("")+C(120,70,10))],
    ["In-line output","A shaft that sits on the same center as the motor.","That is why this gearbox is so compact.",S(R(30,45,70,50,1)+R(100,40,70,60,1)+R(170,62,45,16,1)+L(10,70,230,70,1))]],
    {app:"planetary-gearbox-explorer.html",videos:[["5piYEX-jRt4","Planetary gear set operation","WeberAuto"]]}),
   lesson("Using the UltraPlanetary",[
    ["UltraPlanetary","REV's gearbox made of cartridges you stack on a motor.","We use one on every HD Hex Motor.",S(R(20,45,70,50,1)+R(95,40,30,60,1)+R(130,40,30,60,1)+R(165,40,20,60)+R(185,63,35,14,1))],
    ["Cartridge","One gear stage in its own case. They come in 3:1, 4:1 and 5:1.","The real numbers are 2.89, 3.61 and 5.23.",S([["3:1",30],["4:1",95],["5:1",160]].map(([t,x])=>R(x,40,50,60,1)+T(x+25,75,t)).join(""))],
    ["Stacking","Putting stages together so their ratios multiply.","4:1 and 3:1 give 3.61 x 2.89, about 10.4 to 1.",F("3.61","x 2.89","= 10.4")],
    ["High reduction first","Putting the biggest ratio closest to the motor.","The 5:1 goes on before the 3:1.",F("motor","5:1","3:1")],
    ["Load limit","The most force a gearbox can take before parts break.","REV's chart shows which stacks are safe for an arm.",S(P("M60 105A60 60 0 0 1 180 105")+L(120,105,160,65)+C(120,105,5,1)+T(50,122,"safe")+T(190,122,"too much"))]])]),
  unit("mech3","Arms and lifts","Intermediate",[
   lesson("Arms",[
    ["Pivot","The point an arm turns around.","A shaft in two bearings, one on each side plate.",S(R(40,90,60,30,1)+C(70,85,8,1)+L(70,85,195,35)+P("M165 90A95 95 0 0 0 155 48"))],
    ["Four-bar linkage","Pairs of pinned arms that keep the end level while lifting.","A cup stays upright all the way up.",S(L(50,110,150,60)+L(50,80,150,30)+L(50,80,50,110)+L(150,30,150,60)+[[50,110],[150,60],[50,80],[150,30]].map(([x,y])=>C(x,y,5,1)).join("")+R(150,38,45,14,1))],
    ["Counterbalance","A spring, band or weight that helps carry the arm.","Surgical tubing pulls up so the motor works less.",S(L(50,30,50,120)+L(50,90,190,70)+P("M50 35l20 6l8 -4l10 12l8 -4l10 12l8 -2l18 22"))],
    ["End effector","The tool on the tip of an arm.","A claw, a hook or a small roller.",S(L(20,70,130,70)+P("M130 70L165 40H200V55H172L148 75M130 70L165 100H200V85H172L148 65"))],
    ["Hard stop","A solid block that ends motion at a safe point.","The arm rests on a bolt instead of hitting the battery.",S(C(50,100,7,1)+L(50,100,190,75)+R(150,84,24,36,1))]]),
   lesson("Lifts",[
    ["Stage","One moving section of a lift.","A lift with three sections reaches higher than one.",S(R(60,60,40,70,1)+R(100,35,40,70,1)+R(140,10,40,70,1))],
    ["Continuous rigging","One long string that raises the sections one after another.","The motor turns fast but does not work as hard.",S(R(50,20,20,100,1)+R(110,20,20,100,1)+R(170,20,20,100,1)+P("M40 110V15H90V120H150V15H200V60"))],
    ["Cascade rigging","Each section pulls the next, so all of them move together.","Quicker to extend, but it needs more torque.",S(R(50,70,30,50,1)+R(105,45,30,50,1)+R(160,20,30,50,1)+A(92,75,92,45)+A(147,50,147,20))],
    ["Spool","A drum on the motor shaft that winds string.","A bigger one lifts faster but with less force.",S(R(60,30,14,80,1)+R(166,30,14,80,1)+R(74,50,92,40)+[84,96,108,120,132,144,156].map(x=>L(x,50,x,90)).join("")+L(156,90,156,130))],
    ["Climb","Lifting the whole robot off the floor.","Hooks grab a bar in the last seconds.",S(L(50,20,190,20)+P("M120 20V60")+BOT(98,60)+L(20,125,220,125))]],
    {videos:[["Qyfs6OcRtGQ","Linear slide rigging","Lawton Skaling"],["rZ3q-MQK5pw","Comparing lift types","Brainstormers 8644"]]})]),
  unit("mech4","Intakes and shooters","Advanced",[
   lesson("Picking up",[
    ["Intake","The part that brings game pieces into the robot.","Spinning wheels pull a ball in from the floor.",S(C(150,45,20,1)+C(75,85,22)+L(20,108,220,108)+A(100,85,140,85))],
    ["Compression","How much a roller squeezes a game piece.","A 71 mm ball in a 62 mm gap gets 9 mm.",S(L(30,110,210,110)+C(120,30,26,1)+P("M75 82Q75 56 120 56T165 82T120 110T75 82",1)+A(30,70,30,108)+A(30,70,30,57))],
    ["Compliant wheel","A soft wheel that bends around a game piece.","It grips without crushing.",S(C(120,70,50)+C(120,70,12,1)+[0,1,2,3,4,5].map(i=>P(`M${120+12*Math.cos(i*1.047)} ${70+12*Math.sin(i*1.047)}Q${120+36*Math.cos(i*1.047+.5)} ${70+36*Math.sin(i*1.047+.5)} ${120+50*Math.cos(i*1.047+.3)} ${70+50*Math.sin(i*1.047+.3)}`)).join(""))],
    ["Transfer","The path that moves pieces from the pickup to the scorer.","A row of rollers carries balls up a ramp.",S(L(30,115,200,45)+[60,105,150].map(x=>C(x+5,103-(x-30)*.41-24,11,1)).join("")+A(170,95,210,78))],
    ["Jam","A piece stuck where it should be moving.","Run the rollers backwards for a second to free it.",S(L(40,40,130,55)+L(40,110,130,95)+C(115,75,19,1)+C(75,75,19)+NO(190,75))]]),
   lesson("Shooting",[
    ["Flywheel","A heavy spinning wheel that stores energy.","It throws a ball without slowing down much.",S(C(110,70,45,1)+C(110,70,33)+C(110,70,7,1)+A(160,30,205,18))],
    ["Hood","The curved wall that guides a ball and sets its launch angle.","A steeper one makes a higher, shorter shot.",S(C(105,85,28,1)+P("M50 85A55 55 0 0 1 130 36")+A(130,36,175,22))],
    ["Spin-up time","How long a shooter takes to reach its set speed.","Keep it idling so the first shot is ready in about a second.",S(L(30,115,30,20)+L(30,115,215,115)+P("M30 110Q70 40 120 35H210")+L(120,35,120,115,1)+T(120,132,"ready"))],
    ["Recovery","Getting back to full speed after each shot.","The speed dips, then climbs before the next ball.",S(P("M25 45H70L80 85Q95 48 120 45H140L150 85Q165 48 215 45")+T(80,108,"shot")+T(150,108,"shot"))],
    ["Backspin","A ball spinning backwards as it flies.","It helps the ball stay up a little longer.",S(C(120,70,34,1)+P("M100 25A50 50 0 0 0 72 60")+A(73,52,71,64)+A(170,70,215,70))]])])]},
 {id:"code",name:"Coding",blurb:"Write Java that makes the robot move.",units:[
  unit("code0","Setting up","Beginner",[
   lesson("Your tools",[
    ["Android Studio","The free program we write robot code in.","Open the FtcRobotController project and wait for it to load.",F("write","build","send")],
    ["SDK","The code FIRST gives every team to start from.","It knows how to talk to motors, servos and cameras.",S(R(40,75,160,45,1)+R(60,25,120,45)+T(120,102,"from FIRST")+T(120,52,"your code"))],
    ["TeamCode folder","The place where all of your own files go.","Drive.java lives here. Do not edit the other folders.",S(P("M50 35H100L112 50H190V115H50Z",1)+T(120,88,"your files"))],
    ["Java","The programming language our robot code uses.","Most lines end with a semicolon.",`int teamNumber = 5703;`],
    ["Robot configuration","The list on the Driver Station that names each device.","Motor port 0 is named front_left_drive.",S(R(35,20,170,100)+T(75,48,"port 0")+T(150,48,"front left")+T(75,76,"port 1")+T(150,76,"back left")+T(75,104,"port 2")+T(150,104,"front right"))]],
    {videos:[["JFLJtiYCcDg","Java for FTC, day 1","Vortex Robotics"],["7v5zwCTpw1Q","Java programming guide","goBILDA"]]}),
   lesson("Writing and fixing",[
    ["Comment","A note in the code that the robot ignores.","Explaining why the claw waits half a second.",`// wait for the claw to close\nsleep(500);`],
    ["Build error","A message that the code cannot be turned into a program.","You forgot a semicolon, so Android Studio marks the line red.",`motor.setPower(0.5)\n//                 ^ missing ;`],
    ["Bug","A mistake that makes a program do the wrong thing.","The robot turns left when you push right.",S(BOT(98,60)+A(120,50,60,25)+A(120,50,180,25)+T(50,20,"does this")+T(192,20,"want this"))],
    ["Deploy","Sending your program to the robot.","Press the green play button while on the robot's Wi-Fi.",S(R(20,45,75,50,1)+A(100,70,140,70)+R(145,45,75,50,1)+T(57,75,"laptop")+T(182,75,"robot"))],
    ["Git","A tool that saves every version of your code.","The new auto breaks, so you go back to yesterday's.",S(L(30,70,210,70)+[50,100,150,200].map(x=>C(x,70,9,1)).join("")+T(50,100,"Mon")+T(100,100,"Tue")+T(150,100,"Wed")+T(200,100,"Thu"))]])]),
  unit("code1","First programs","Beginner",[
   lesson("How a program runs",[
    ["OpMode","One program you can pick and run on the Driver Station.","The entry called Drive in the Driver Station menu.",`@TeleOp(name = "Drive")\npublic class Drive extends LinearOpMode {\n  public void runOpMode() {\n    // your code\n  }\n}`],
    ["waitForStart","The line that pauses the program until the play button is pressed.","Nothing moves after INIT until the driver hits play.",`// setup goes above\nwaitForStart();\n// movement goes below`],
    ["Loop","Code that repeats while a condition stays true.","Reading the joysticks over and over until the match stops.",`while (opModeIsActive()) {\n  // runs many times a second\n}`],
    ["Variable","A named box that stores a value.","Saving 0.5 under the name speed.",`double speed = 0.5;\nmotor.setPower(speed);`],
    ["Telemetry","Text the robot sends to the driver screen.","Showing the arm position while you test.",`telemetry.addData("Arm", position);\ntelemetry.update();`]]),
   lesson("Moving things",[
    ["Hardware map","Connects a name in the robot configuration to an object in code.","Finding the device you called leftFront on the hub.",`DcMotor leftFront = hardwareMap.get(\n    DcMotor.class, "leftFront");`],
    ["Motor power","A value from -1 to 1 that sets how hard the wheels are driven.","Half effort forward is written as 0.5.",`leftFront.setPower(0.5);  // half\nleftFront.setPower(0);    // stop`],
    ["Motor direction","A setting that flips which way counts as forward.","Fixing one side of the drivetrain that spins backwards.",`leftFront.setDirection(\n  DcMotorSimple.Direction.REVERSE);`],
    ["Servo position","A value from 0 to 1 that sends a small actuator to an angle.","Setting 0.8 to close a claw.",`Servo claw = hardwareMap.get(\n    Servo.class, "claw");\nclaw.setPosition(0.8);`],
    ["If statement","Runs code only when something is true.","Closing the claw only when A is pressed.",`if (gamepad1.a) {\n  claw.setPosition(0.8);\n}`]])]),
  unit("code2","Driver control","Intermediate",[
   lesson("Drive styles",[
    ["Joystick axis","A number from -1 to 1 showing how far a stick is pushed.","Pushing the left stick fully up reads -1.",`double drive = -gamepad1.left_stick_y;`],
    ["Trigger","A pressure sensitive button that reads from 0 to 1.","Squeezing lightly to run the intake slowly.",`intake.setPower(\n    gamepad1.right_trigger);`],
    ["Tank drive","Each stick controls one side of the robot.","Left stick up and right stick down spins in place.",`left.setPower(-gamepad1.left_stick_y);\nright.setPower(-gamepad1.right_stick_y);`],
    ["Arcade drive","One axis goes forward and another turns.","Push up to go, push sideways to steer.",`left.setPower(drive + turn);\nright.setPower(drive - turn);`],
    ["Mecanum drive","Angled rollers on four wheels that let a robot slide sideways.","Strafing right to line up without turning.",[S(R(70,20,100,100)+[[50,25],[170,25],[50,85],[170,85]].map(([x,y],i)=>R(x,y,20,30,1)+L(x,i==0||i==3?y:y+30,x+20,i==0||i==3?y+30:y)).join("")+A(90,70,150,70)),`lf = drive + strafe + turn;\nlb = drive - strafe + turn;\nrf = drive - strafe - turn;\nrb = drive + strafe - turn;`]]],{videos:[["sFCO4du5IZk","Program a mecanum drivetrain","Brogan M. Pratt"]]}),
   lesson("Better controls",[
    ["Dead zone","A small range of stick movement that is ignored.","A worn stick resting at 0.03 no longer makes the robot creep.",`if (Math.abs(drive) < 0.05) {\n  drive = 0;\n}`],
    ["Slow mode","A multiplier that lowers top speed for careful moves.","Holding a bumper to line up at 40 percent.",`double scale =\n  gamepad1.left_bumper ? 0.4 : 1.0;\nmotor.setPower(drive * scale);`],
    ["Toggle","One press switches something on and the next switches it off.","Tapping B to start the intake and tapping again to stop.",`if (gamepad1.b && !wasB) {\n  intakeOn = !intakeOn;\n}\nwasB = gamepad1.b;`],
    ["Normalizing","Scaling several values together so none goes past 1.","Dividing all four wheel values by 1.6 so their ratios stay the same.",`double max = Math.max(1,\n  Math.abs(drive) + Math.abs(strafe)\n  + Math.abs(turn));\nlf /= max;`],
    ["Method","A named block of code you can call again.","Writing openClaw() once and using it in five places.",`void openClaw() {\n  claw.setPosition(0.2);\n}`]])]),
  unit("code3","Autonomous","Advanced",[
   lesson("Moving without a driver",[
    ["Autonomous","The part of a match where the robot acts with no human input.","The first 30 seconds, when the program scores by itself.",`@Autonomous(name = "Park")\npublic class Park\n    extends LinearOpMode { }`],
    ["Encoder","A sensor in a motor that counts how far the shaft has turned.","Reading 530 ticks after a wheel turns once.",`int ticks =\n  leftFront.getCurrentPosition();`],
    ["Run to position","A motor mode that drives until it reaches a target count.","Sending a slide to the same height every time.",`slide.setTargetPosition(1500);\nslide.setMode(\n  DcMotor.RunMode.RUN_TO_POSITION);\nslide.setPower(0.6);`],
    ["Elapsed timer","An object that measures time since it was reset.","Running an intake for exactly two seconds.",`ElapsedTime t = new ElapsedTime();\nwhile (opModeIsActive()\n    && t.seconds() < 2) {\n  intake.setPower(1);\n}`],
    ["IMU heading","The angle the robot faces, measured by a sensor inside the hub.","Turning until the reading says 90 degrees.",`double yaw = imu\n  .getRobotYawPitchRollAngles()\n  .getYaw(AngleUnit.DEGREES);`]]),
   lesson("Smarter control",[
    ["State machine","Splits a task into named steps and moves between them.","DRIVE, then SCORE, then PARK.",`switch (state) {\n  case DRIVE:\n    if (arrived) state = State.SCORE;\n    break;\n}`],
    ["P control","Sets effort in proportion to the distance left to the target.","A turn that slows down as it gets close.",`double error = target - current;\nmotor.setPower(error * kP);`],
    ["PID","A controller using present, accumulated and changing error.","Holding a heavy arm steady without sagging or bouncing.",`power = kP * error\n      + kI * errorSum\n      + kD * errorRate;`],
    ["Distance sensor","A device that reports how far away an object is.","Stopping 10 cm before the wall.",`double cm = range.getDistance(\n    DistanceUnit.CM);`],
    ["Odometry","Tracking where the robot is on the field from wheel or pod movement.","Knowing it is 60 cm forward and 20 cm left of the start.",S(R(40,10,160,115)+P("M60 110Q70 50 120 70T180 30")+C(60,110,5,1)+C(180,30,9,1)+T(148,100,"x, y, angle"))]],{videos:[["zrMFEw8qxLc","PID control in FTC","Thermal Equilibrium"],["E6H6Nqe6qJo","PIDF arm control","KookyBotz"]]})]),
  unit("code4","Sensors and cameras","Advanced",[
   lesson("Sensors",[
    ["Touch sensor","A button that tells the robot something is pressed.","The lift stops when it reaches the bottom.",`if (bottom.isPressed()) {\n  lift.setPower(0);\n}`],
    ["Color sensor","A sensor that measures red, green and blue light.","Checking if a game piece is purple or yellow.",`int red = sensor.red();\nint blue = sensor.blue();`],
    ["Current sensing","Reading how many amps a motor is using.","A sudden jump means the intake is full or jammed.",`double amps = intake.getCurrent(\n    CurrentUnit.AMPS);`],
    ["Bulk read","Getting many sensor values in one trip so loops run faster.","All four drive counts arrive together.",`for (LynxModule hub : hubs) {\n  hub.setBulkCachingMode(\n    LynxModule.BulkCachingMode.AUTO);\n}`],
    ["Threshold","A set number that decides between yes and no.","Closer than 5 cm counts as \"we have a ball\".",`boolean hasBall = cm < 5;`]]),
   lesson("Cameras",[
    ["AprilTag","A square black and white marker a camera can recognize.","The robot sees one on the field and knows where it is.",S(R(75,25,90,90,1)+R(90,40,60,60)+R(90,40,20,20,1)+R(130,60,20,20,1)+R(110,80,20,20,1))],
    ["VisionPortal","The part of the SDK that runs the camera.","You give it a webcam and what to look for.",`VisionPortal portal =\n  VisionPortal.easyCreateWithDefaults(\n    hardwareMap.get(WebcamName.class,\n      "Webcam 1"), tags);`],
    ["Bearing to target","How far left or right the camera must turn to face something.","A reading of 10 means turn ten degrees.",S(R(30,58,34,24,1)+L(64,70,210,70,1)+L(64,70,200,25)+P("M120 70A56 56 0 0 0 117 53")+T(145,62,"10°"))],
    ["Exposure","How long the camera takes in light for each picture.","A short one keeps moving tags sharp.",S(R(25,40,85,60,1)+R(130,40,85,60)+T(67,75,"short: sharp")+T(172,75,"long: blur"))],
    ["Calibration","Teaching the code the exact shape of your camera's picture.","Without it, distances to the goal come out wrong.",S(Array.from({length:20},(_,i)=>R(70+(i%5)*20,30+Math.floor(i/5)*20,20,20,(i+Math.floor(i/5))%2)).join(""))]],
    {videos:[["CjoXoygzXzI","AprilTag quickstart (recorded for SDK 8)","FTC Team 7588"]]})]),
  unit("code8","Auto techniques","Advanced",[
   lesson("Autos that always work",[
    ["Preload","The game pieces your robot holds before the match starts.","Scoring them first is the easiest way to begin auto.",S(BOT(98,62)+C(112,50,8,1)+C(130,50,8,1)+T(120,125,"already loaded"))],
    ["Start position","The exact spot where you place the robot before a match.","Lined up with a tile seam, touching the wall.",S(R(40,20,160,100)+L(40,70,200,70,1)+L(120,20,120,120,1)+BOT(45,55)+A(110,100,75,90))],
    ["Mirrored path","One route flipped so it works for both red and blue.","Change the sign of y instead of writing it all twice.",S(L(120,10,120,130,1)+P("M30 115Q40 40 100 35")+P("M210 115Q200 40 140 35")+T(55,130,"red")+T(185,130,"blue"))],
    ["Timeout","A time limit that keeps code from waiting forever.","If the ball never arrives in 2 seconds, drive on.",`while (!hasBall()\n    && timer.seconds() < 2) {\n  intake.setPower(1);\n}`],
    ["Auto selector","A menu that lets drivers choose a plan before the match.","Press X for blue and B for red during INIT.",`if (gamepad1.x) alliance = "blue";\nif (gamepad1.b) alliance = "red";\ntelemetry.addData("Side", alliance);`]],
    {videos:[["RweqIqouYqM","Building reliable autos","Brogan M. Pratt"]]}),
   lesson("Faster and smoother",[
    ["Parallel action","Doing two jobs at the same time.","The lift goes up while the robot is still driving.",S(R(20,35,200,18,1)+R(60,62,120,18,1)+T(120,49,"drive")+T(120,76,"lift")+A(20,105,215,105)+T(120,125,"time"))],
    ["Feedforward","Power you already know you need, before looking at any mistake.","A little push that just holds a lift up against gravity.",`power = kG              // known push\n      + kP * error;     // small fix`],
    ["Motion profile","A plan that speeds up, cruises, then slows down smoothly.","Less wheel slip than jumping straight to full speed.",S(L(25,115,215,115)+P("M30 115L80 45H160L210 115")+T(120,38,"cruise")+T(30,75,"faster")+T(205,75,"slower"))],
    ["Overshoot","Going past the target before coming back.","The arm swings to 95 degrees, then settles at 90.",S(L(25,50,215,50,1)+P("M25 115Q70 10 100 30T150 58T215 50")+T(195,38,"target"))],
    ["Relocalize","Correcting the robot's position using something you know for sure.","Touching a wall or seeing an AprilTag resets the error.",S(R(40,20,160,100)+BOT(60,60)+C(170,45,8,1)+L(100,62,160,48,1)+T(170,75,"known"))]],
    {videos:[["p6g8CbNj0eM","Doing several things at once in auto","Brogan M. Pratt"]]})]),
  unit("code5","Odometry","Advanced",[
   lesson("Knowing where you are",[
    ["Pose","The robot's x, y and heading together.","12 inches right, 40 up, facing 90 degrees.",S(R(50,10,140,120)+BOT(100,60)+A(122,60,122,25)+T(120,122,"x, y, heading"))],
    ["Odometry pod","A small unpowered wheel that measures movement.","It keeps counting correctly when the drive wheels slip.",S(R(85,20,70,45,1)+C(120,85,28)+C(120,85,6,1)+L(30,113,210,113))],
    ["Localization","Working out where the robot is on the field.","Wheel counts plus a camera check fix the position.",S(R(50,10,140,120)+C(120,70,8,1)+C(120,70,24)+L(120,30,120,110)+L(80,70,160,70))],
    ["Drift","Small errors that add up over time.","After five laps the code thinks it is 3 inches off.",S(P("M30 110Q90 40 205 35")+P("M30 110Q95 60 205 75")+A(205,55,205,38)+A(205,55,205,72))],
    ["Gyro","A chip that measures how fast something is turning.","It is inside the hub and inside the Pinpoint.",S(BOT(98,58)+P("M75 40A60 60 0 0 1 165 40")+A(160,36,168,44))]],
    {videos:[["RoDBoqOMc5A","Guide to dead wheel odometry","Brogan M. Pratt"]]}),
   lesson("Setting up pods",[
    ["Pinpoint","A goBILDA board that reads the pods and tracks position.","The hub just asks it, \"Where am I?\"",F("pods","board","x, y")],
    ["Pod offset","How far a tracking wheel sits from the robot's center.","The forward one is 84 mm to the right, so we type -84.",S(R(60,15,120,110)+C(120,70,4,1)+R(150,60,10,22,1)+L(120,70,155,70,1)+T(138,62,"offset"))],
    ["Forward pod","The tracking wheel that rolls when the robot drives ahead.","It goes into the X port.",S(R(70,20,100,90)+R(115,50,10,30,1)+A(120,45,120,8))],
    ["Sideways pod","The tracking wheel that rolls when the robot slides left or right.","It goes into the Y port.",S(R(70,20,100,90)+R(105,60,30,10,1)+A(140,65,205,65))],
    ["Push test","Moving the robot by hand and checking the numbers.","Pushed 48 inches, and x says 47.9.",S(MAN(45,45)+BOT(75,65)+A(125,75,200,75)+T(160,65,"48 in"))]],
    {videos:[["zsgJBK6KkV4","Learning odometry for FTC, part 1","Ansh Gupta"]]})]),
  unit("code6","Road Runner","Advanced",[
   lesson("Setup and tuning",[
    ["Road Runner","A free FTC library that plans a timed route and follows it.","Many FTC teams use it for their autos.",F("plan","follow","fix")],
    ["Quickstart","A ready-made project you copy instead of starting from nothing.","You download it from GitHub and type in your motor names.",F("copy","edit","run")],
    ["inPerTick","How many inches the robot moves for one encoder count.","Push 90 inches, read 30,000 counts, divide.",`inPerTick = 90.0 / 30000;\n// 0.003 inches per tick`],
    ["Feedforward gains","The numbers kS, kV and kA that turn a speed into motor power.","kS gets it moving, kV keeps it moving, kA speeds it up.",`power = kS\n      + kV * velocity\n      + kA * acceleration;`],
    ["FTC Dashboard","A web page that shows live graphs and lets you change numbers.","Watch the real speed line sit on top of the target line. Practice only.",S(R(40,15,160,105)+L(55,105,190,105)+P("M55 100Q90 35 125 50T190 40")+P("M55 103Q95 45 125 55T190 45")+T(120,30,"target / real"))]],
    {videos:[["-Ts-JpeDwU4","Road Runner tuning","Chase Crawford"]]}),
   lesson("Writing a path",[
    ["Trajectory","A route with a speed planned for every moment.","Where to be at 1.0 s, 1.1 s, 1.2 s and so on.",S(P("M30 110Q70 20 130 70T215 30")+[[30,110],[62,62],[100,55],[140,78],[185,55],[215,30]].map(([x,y])=>C(x,y,4,1)).join(""))],
    ["Spline path","A smooth curve that joins two points without a sharp corner.","The robot flows through it instead of stopping to turn.",S(P("M30 110C100 110 130 30 210 30")+C(30,110,6,1)+C(210,30,6,1))],
    ["Action","One job your auto can run, like a drive or a claw move.","\"open claw\" and \"drive to goal\" are both one.",`Actions.runBlocking(\n  new SequentialAction(\n    driveToGoal,\n    claw.open()));`],
    ["Tangent","The direction a curve is heading at one point.","Leaving at 0 degrees means starting off to the right.",S(P("M30 110Q120 110 150 50T215 25")+C(120,95,5,1)+A(120,95,165,55))],
    ["MeepMeep","A program that draws your route on a field picture on your laptop.","You spot a crash with the wall before the robot does it.",S(R(60,15,120,100,1)+P("M75 100Q90 40 165 35")+BOT(140,30)+L(40,122,200,122))]],
    {videos:[["_rFzSFqK8KU","Your first Road Runner auto","Chase Crawford"]]})]),
  unit("code7","Pedro Pathing","Advanced",[
   lesson("Setup and tuning",[
    ["Pedro Pathing","A free library that keeps steering the robot back onto a curve.","If another robot bumps us, it heads back to the line.",S(P("M30 115C60 20 150 140 205 25")+C(30,115,6,1)+C(205,25,6,1))],
    ["Follower","The object in the code that drives the robot along the route.","You must update it in every loop.",`follower = Constants.create(hardwareMap);\nfollower.setPose(start);\n// in loop()\nfollower.update();`],
    ["AutoTune","A web page on the robot that finds the right numbers for you.","You push the robot when it asks, then copy the result.",F("push","measure","copy")],
    ["Constants file","One place that stores the motor names and tuned numbers.","Every auto reads the same settings from it.",S(R(75,12,90,110,1)+[34,52,70,88,106].map(y=>L(88,y,152,y)).join(""))],
    ["Foresight","Pedro 3's method for braking at the right moment.","It learns how far your robot slides before it stops.",S(L(20,95,220,95)+BOT(40,55)+A(90,70,150,70)+L(175,45,175,95)+T(130,60,"brake")+T(178,38,"stop"))]],
    {videos:[["YSukggRAsm4","Setting up and tuning Pedro Pathing 3","Pedro Pathing"]]}),
   lesson("Writing an auto",[
    ["Bezier curve","A smooth line shaped by control points.","Drag a point and the route bends toward it.",S(P("M35 110Q120 -10 205 110")+L(35,110,120,25,1)+L(120,25,205,110,1)+C(120,25,5,1)+C(35,110,5,1)+C(205,110,5,1))],
    ["Control point","A spot that pulls a curve toward it without being touched.","Move it up and the route swings wider.",S(P("M35 110Q120 10 205 110")+C(120,20,7,1)+A(120,45,120,30)+T(120,130,"never reaches it"))],
    ["Heading interpolation","The rule for which way the robot faces along a path.","It can turn slowly from 0 to 90 degrees while driving.",S(P("M30 105Q120 105 210 35")+A(40,102,70,102)+A(115,90,137,72)+A(195,48,197,20))],
    ["Pose factory","A helper that makes positions in degrees and can flip them for you.","p.of(48, 48, 90) means x 48, y 48, facing up.",`PoseFactory p = PoseFactory.degrees();\nPose score = p.of(48, 48, 90);`],
    ["Command","One robot job that can be lined up with others.","Follow a path, then shoot, then park.",`schedule(sequential(\n  follow(follower, toScore()),\n  shooter.fire(),\n  follow(follower, toPark())));`]],
    {videos:[["5kZFd3xaNjU","Pedro 3: tuning and pathing","Luminary FTC 36633"],["gdkefs_VL-w","How to write a Pedro auto (older version, same ideas)","Brogan M. Pratt"]]})])]},
 {id:"comp",name:"Competition",blurb:"Strategy, driving and what to do on match day.",units:[
  unit("comp1","Strategy and scouting","Beginner",[
   lesson("Planning",[
    ["Strategy","A plan for scoring the most points.","Tip your own hive first, then help your partner.",F("read","choose","practice")],
    ["Cycle","One full trip: pick up, drive, score, go back.","Eight seconds each means about 15 in two minutes.",S(C(120,70,45)+A(160,48,166,62)+A(80,92,74,78)+T(120,20,"pick up")+T(120,132,"score"))],
    ["Endgame","The last part of a match, with its own points.","Park or climb before time runs out.",S(R(20,60,200,20)+R(180,60,40,20,1)+T(200,50,"last")+T(200,100,"seconds"))],
    ["Penalty","Points given to the other side when you break a rule.","Holding too many game pieces costs you.",S(R(95,20,60,45,1)+L(95,20,95,120)+T(125,47,"foul"))],
    ["Risk","The chance that a plan goes wrong.","A fancy auto that works half the time may not be worth it.",S(L(40,60,200,60)+P("M120 60L105 120H135Z",1)+T(65,50,"points")+T(178,50,"chance"))]]),
   lesson("Learning about other teams",[
    ["Scouting","Watching robots and writing down what they can do.","Team 1234 scores six times and always parks.",S(MAN(60,50)+R(75,60,30,38,1)+BOT(155,60))],
    ["Alliance selection","When top teams pick partners for the playoffs.","You choose a robot that is good at what yours is not.",S(BOT(30,50)+A(82,65,130,35)+A(82,65,130,95)+BOT(145,15)+BOT(145,85))],
    ["Ranking points","Extra credit from matches that sets your place in the standings.","Winning gives you more, and so do bonus goals.",S(R(40,80,40,40,1)+R(100,40,40,80,1)+R(160,95,40,25,1)+T(120,30,"1")+T(60,70,"2")+T(180,85,"3"))],
    ["Pit","Your team's table where you fix and show the robot.","Judges and other teams stop by to talk.",S(P("M40 40L120 15L200 40",1)+L(50,40,50,120)+L(190,40,190,120)+R(75,85,90,12,1)+T(120,70,"5703"))],
    ["Queueing","Lining up near the field before your match.","Leave your table two matches early.",S([30,95,160].map(x=>BOT(x,50)).join("")+A(20,110,215,110))]])]),
  unit("comp2","Match day","Intermediate",[
   lesson("Getting ready",[
    ["Pre-match checklist","The same quick checks before every match.","Battery, screws, cables, correct auto.",S(R(60,15,120,110)+[40,65,90,115].map((y,i)=>YES(80,y-4)+T(135,y,["battery","screws","cables","auto"][i])).join(""))],
    ["Fresh battery","A fully charged pack put in for each match.","The old one goes straight to the charger.",S(BAT(30,55)+A(95,68,140,68)+BOT(155,50))],
    ["INIT","The button that gets a program ready without moving.","Press it, then hands off until the match starts.",F("choose","INIT","play")],
    ["Alliance color","Red or blue, which can change where your robot drives.","Pick the auto that matches your side.",S(R(40,45,65,50,1)+R(135,45,65,50)+T(72,75,"red")+T(167,75,"blue"))],
    ["Practice field","A place to test before your turn.","Run the auto once after any repair.",S(R(50,15,140,110)+[78,106,134,162].map(x=>L(x,15,x,125,1)).join("")+[43,70,98].map(y=>L(50,y,190,y,1)).join("")+BOT(60,75))]]),
   lesson("Driving and fixing",[
    ["Driver practice","Hours on the controls before the event.","Ten full practice matches a week.",S(P("M60 55Q60 40 80 40H160Q180 40 180 55L195 100Q185 115 165 95H75Q55 115 45 100Z",1)+C(90,65,10)+C(150,65,10))],
    ["Call-out","Short words the drive team uses to share information.","The coach says \"thirty left, go park\".",S(MAN(60,55)+MAN(180,55)+P("M75 15H165V38H95L82 48V38H75Z")+T(120,31,"go park!"))],
    ["Defense","Getting in the way of the other side, within the rules.","Sitting in their path, but never pinning them too long.",S(BOT(40,50)+A(90,65,120,65)+BOT(130,50)+L(190,30,190,110,1))],
    ["Quick fix","A fast repair that is good enough for the next match.","Zip ties now, a new bracket tonight.",S(R(40,55,70,30,1)+R(120,55,80,30,1)+R(104,45,8,50,1)+R(118,45,8,50,1))],
    ["Debrief","A short talk after a match about what to change.","One thing that worked and one thing to fix.",S(MAN(60,50)+MAN(120,50)+MAN(180,50)+T(90,30,"+")+T(150,30,"fix"))]])])]},
 {id:"team",name:"Portfolio and outreach",blurb:"Judging, awards and keeping the team going.",units:[
  unit("team1","The engineering portfolio","Beginner",[
   lesson("What goes in it",[
    ["Portfolio","A short booklet that shows judges your season.","One cover plus up to 15 pages.",S(R(80,30,80,95,1)+R(88,22,80,95)+R(96,14,80,95)+T(136,60,"5703"))],
    ["Engineering notebook","Your daily record of what you did and learned.","\"Oct 4: the claw dropped 3 of 10. Adding rubber.\"",S(R(65,15,110,110,1)+L(80,15,80,125)+[40,58,76,94].map(y=>L(92,y,165,y)).join(""))],
    ["Design process","The steps from problem to finished part.","Find the problem, try ideas, test, then improve.",F("ask","build","test")],
    ["Test data","Numbers that prove something works.","19 of 20 shots scored from the back wall.",S(L(40,115,210,115)+L(40,115,40,20)+R(60,80,28,35,1)+R(105,55,28,60,1)+R(150,30,28,85,1))],
    ["Trade-off","Giving up one good thing to get another.","We chose a lighter arm that lifts a little less.",S(L(50,60,190,60)+L(120,60,120,115)+R(40,60,40,20,1)+R(160,60,40,20,1)+T(60,50,"light")+T(180,50,"strong"))]],
    {videos:[["JdFP0lxH3rE","How to write a portfolio","GreenAms Robotics Team"]]}),
   lesson("Making it easy to read",[
    ["Captioned photo","A picture with one line saying what to notice.","\"Version 3: wider opening, fewer jams.\"",S(R(60,15,120,80,1)+P("M60 85L95 50L120 75L145 45L180 80")+L(70,112,170,112))],
    ["Heading","A short title that tells readers what a page is about.","\"Why we changed our intake\"",S(R(55,10,130,120)+R(68,24,90,10,1)+[52,66,80,94,108].map(y=>L(68,y,172,y)).join(""))],
    ["White space","Empty areas that make a page calm and clear.","Two photos on a page instead of nine.",S(R(25,20,80,100)+R(135,20,80,100)+[30,50,70,90].map(y=>R(32,y,30,15,1)+R(68,y,30,15,1)).join("")+R(150,40,50,30,1)+L(150,85,200,85))],
    ["Proofread","Reading carefully to catch mistakes before printing.","Someone outside the team reads it out loud.",S(R(40,20,90,100)+[42,60,78,96].map(y=>L(52,y,118,y)).join("")+C(160,65,24)+L(177,82,205,110))],
    ["Page limit","The most content judges will read.","Sheet 16 will not count, so choose your best work.",S(R(40,25,60,80,1)+T(70,70,"15")+YES(70,125)+R(140,25,60,80)+T(170,70,"16")+NO(170,122))]],
    {videos:[["x9LPjs6KLDE","Portfolio workshop, fall 2026","TARDIS 5356"]]})]),
  unit("team2","Judging and awards","Intermediate",[
   lesson("Talking to judges",[
    ["Judged interview","A private talk with judges that lasts at least 10 minutes.","You may present for about 5 minutes, then they ask questions.",S(MAN(45,50)+MAN(80,50)+MAN(160,50)+MAN(195,50)+R(100,80,40,10,1))],
    ["Pitch","A short, practiced talk about your robot and team.","Problem, idea, result, in under a minute.",F("problem","idea","result")],
    ["Follow-up question","Something a judge asks to learn more.","\"How do you know the new gear is better?\"",S(MAN(60,55)+P("M85 20H190V60H115L95 75V60H85Z")+T(137,45,"how? why?"))],
    ["Evidence","Proof that backs up what you say.","A graph, a broken part or a page in your notebook.",S(R(40,30,70,80,1)+L(50,95,70,70)+L(70,70,85,80)+L(85,80,100,45)+YES(160,70))],
    ["Everyone speaks","Making sure each member shares part of the story.","The builder explains the lift, the coder explains auto.",S([50,97,143,190].map(x=>MAN(x,60)+R(x-14,28,28,14)).join(""))]],
    {videos:[["QPu7hNunwNM","How FTC judging really works","FIRST Chesapeake"]]}),
   lesson("The awards",[
    ["Inspire Award","The top judged award, for a team strong in everything.","Great robot, great teamwork and a great notebook.",S(P("M80 25H160V60Q160 90 120 92Q80 90 80 60Z",1)+L(120,92,120,112)+L(95,115,145,115)+T(120,60,"1"))],
    ["Think Award","For the best record of your engineering journey.","The one that depends most on your booklet.",S(R(60,25,55,85,1)+R(125,25,55,85,1)+[45,60,75,90].map(y=>L(70,y,105,y)+L(135,y,170,y)).join(""))],
    ["Control Award","For smart use of sensors and code.","A turret that aims itself with a camera.",S(R(35,50,60,40,1)+A(95,70,145,70)+C(175,70,26)+C(175,70,6,1)+T(65,75,"code"))],
    ["Design Award","For a robot that balances looks, function and simplicity.","Clean lines, and every part has a job.",S(P("M45 105L70 40H170L195 105Z",1)+C(75,112,10)+C(165,112,10)+L(85,70,155,70))],
    ["Sustain Award","For a team that is set up to keep going for years.","This site and your training plan are part of ours.",S(L(30,110,210,110)+[60,100,140,180].map((x,i)=>P(`M${x} 110V${90-i*18}`)+C(x,82-i*18,9,1)).join(""))]])]),
  unit("team3","A team that lasts","Intermediate",[
   lesson("Sharing what you do",[
    ["Outreach","Going out to share robotics with other people.","A demo at an elementary school science night.",S(BOT(35,60)+[120,155,190].map(x=>MAN(x,55)).join(""))],
    ["Mentoring","Helping another team or student learn.","You teach a rookie team how to wire a hub.",S(MAN(70,45)+MAN(170,45)+A(88,60,150,60))],
    ["Sponsor","A business or person who supports the team.","A local shop pays for motors and gets a logo on the robot.",S(R(30,45,75,50,1)+A(110,70,140,70)+BOT(155,52)+T(67,75,"support"))],
    ["Reach Award","For bringing new people into FIRST.","You helped two schools start teams.",S(C(120,70,12,1)+[0,1,2,3,4,5].map(i=>L(120+14*Math.cos(i*1.047),70+14*Math.sin(i*1.047),120+42*Math.cos(i*1.047),70+42*Math.sin(i*1.047))+C(120+52*Math.cos(i*1.047),70+52*Math.sin(i*1.047),9)).join(""))],
    ["Connect Award","For learning from people who work in science and engineering.","An engineer reviews your gearbox and you improve it.",S(MAN(60,50)+MAN(180,50)+R(98,55,44,30,1)+L(72,68,98,68)+L(142,68,168,68))]]),
   lesson("Planning ahead",[
    ["Season plan","A calendar of what must be done and when.","Drivetrain by October, first event in December.",S(R(45,20,150,100)+L(45,45,195,45)+[82,120,158].map(x=>L(x,45,x,120)).join("")+L(45,82,195,82)+YES(64,65))],
    ["Budget","A plan for what you will spend.","Motors 300, event fees 400, spares 150.",S(C(120,70,50,1)+L(120,70,120,20)+L(120,70,165,92)+L(120,70,75,92))],
    ["Handoff","Passing your job and knowledge to the next person.","A senior teaches two younger members the CAD files.",S(MAN(60,50)+MAN(180,50)+R(95,55,50,24,1)+A(82,100,160,100))],
    ["Training","Lessons that get new members ready to help.","Take the pretest, do the unit, build a real part.",F("learn","practice","do it")],
    ["Shared drive","One place online where the team keeps its files.","Every CAD version stays there after people graduate.",S(P("M70 95Q40 95 45 70Q50 50 75 55Q85 25 120 30Q155 30 160 58Q195 58 192 80Q190 95 170 95Z",1)+A(120,120,120,98))]])])]}
 ],
 // Mechanisms page: names of key terms to show, in groups
 mechanisms:[
  ["Gears",["Driver gear","Gear ratio","Idler","Compound train","Planetary"]],
  ["Belts, chains and shafts",["Timing belt","Pulley","Chain and sprocket","Bearing","Clamping hub"]],
  ["Drivetrains",["Traction wheel","Mecanum wheel","Omni wheel","Direct drive","Chain drive"]],
  ["Arms and lifts",["Linear slide","Continuous rigging","Cascade rigging","Four-bar linkage","Counterbalance"]],
  ["Intakes and shooters",["Intake","Compliant wheel","Transfer","Flywheel","Hood","Turret"]]
 ],
 // CAD practice. To add your own part, upload a drawing picture and an STL, then add a line like this:
 // {id:"mypart",name:"My part",level:"Beginner",tip:"...",steps:["..."],drawing:"mypart.png",model:"mypart.stl",video:""}
 // video = your tutorial: a YouTube ID or a file such as "plate.mp4". It works on every part, so add video:"..." to any line below.
 practice:[
  {id:"plate",name:"Mounting plate",level:"Beginner",skills:["Extrude","Fillet","Pattern"],tip:"A flat plate with four M3 holes. The best place to start.",steps:["Sketch a 64 x 40 rectangle centered on the origin.","Extrude it 4 mm.","Round the four corners with a 4 mm fillet.","Add one 3.4 mm hole, then copy it with a rectangular pattern."]},
  {id:"spacer",name:"Shaft spacer",level:"Beginner",skills:["Extrude"],tip:"A tube that keeps a wheel away from the frame.",steps:["Sketch two circles with the same center: 14 and 8.2 mm.","Extrude only the ring between them, 12 mm."]},
  {id:"slotbar",name:"Slotted bar",level:"Beginner",skills:["Extrude"],tip:"The slot lets you slide a part before you tighten it.",steps:["Sketch an 80 x 16 slot shape, which has round ends.","Extrude it 5 mm.","Add two holes. The first one is 8 mm from the left end.","Cut the long slot. It is 3.4 wide with 28 between the centers of its ends."]},
  {id:"gusset",name:"Corner gusset",level:"Beginner",skills:["Extrude"],tip:"A brace that stops a frame corner from bending.",steps:["Sketch the outline. Start at the corner and draw the 56 mm sides first.","Extrude it 4 mm.","Add three 3.4 mm holes, 8 mm from the edges.","Cut the 14 mm hole to save weight."]},
  {id:"bracket",name:"L bracket",level:"Beginner",skills:["Extrude","Fillet"],tip:"Joins two parts at a right angle.",steps:["Sketch the L shape from the side view.","Extrude it 40 mm.","Add the 5 mm fillet inside the corner.","Add two holes in each leg."]},
  {id:"channel",name:"Channel",level:"Beginner",skills:["Extrude"],tip:"A short piece of U channel, like the ones in our kit.",steps:["Sketch the U from the right side view. The walls and base are 3 mm.","Extrude it 64 mm.","Cut three 8 mm holes in the base.","Cut three 3.4 mm holes through both walls at once."]},
  {id:"servo",name:"Servo plate",level:"Beginner",skills:["Extrude","Fillet"],tip:"Practice size only. Measure your own servo before printing one for the robot.",steps:["Sketch and extrude the 72 x 36 plate, 4 mm thick.","Round the corners with a 3 mm fillet.","Cut the 41 x 21 window in the middle.","Add four 4.4 mm holes beside the window and four 3.4 mm holes in the corners."]},
  {id:"bearing",name:"Bearing block",level:"Beginner",skills:["Extrude"],tip:"Holds a bearing so a shaft can spin above a plate.",steps:["Make the 56 x 20 x 6 base.","Sketch the tower on the front: straight sides, then a 16 mm radius top.","Extrude it 20 mm and join it to the base.","Cut the 13 mm hole and the two screw holes."]},
  {id:"hub",name:"Hex hub",level:"Intermediate",skills:["Extrude","Pattern"],tip:"Slides on a 5 mm hex shaft and bolts to a gear or wheel.",steps:["Extrude a 32 mm circle 5 mm tall.","Add a 16 mm circle on top so the total height is 17.","Cut the hex hole with the polygon tool.","Add one 3.4 mm hole and copy it with a circular pattern."]},
  {id:"sideplate",name:"Side plate with pockets",level:"Intermediate",skills:["Extrude","Mirror"],tip:"Cut away what you do not need, and keep the triangles.",steps:["Make the 120 x 48 x 5 plate with 6 mm corners.","Sketch the two triangles on the left half.","Cut them, then mirror the cut to the right half.","Add the four screw holes."]},
  {id:"wheel",name:"Roller wheel",level:"Intermediate",skills:["Revolve","Pattern"],tip:"A light wheel: hub, thin web and rim.",steps:["Sketch half of the cross-section and use Revolve.","The web is 4 mm thick and sits in the middle of the 16 mm width.","Cut the hex hole.","Cut one 8 mm hole and pattern it five times."]},
  {id:"camera",name:"Angled camera mount",level:"Intermediate",skills:["Extrude","Angles"],tip:"Holds a camera on a plate that leans at 60 degrees.",steps:["Sketch the whole side shape, with the 60 degree angle.","Extrude it 36 mm.","Add the two base holes, 8 mm from the edge.","Sketch on the sloped face and cut the 8 mm hole straight through it."]},
  {id:"pulley",name:"Grooved pulley",level:"Intermediate",skills:["Revolve","Fillet","Chamfer","Pattern"],tip:"A belt pulley with a web, six holes and a keyway. Almost all of it is one revolve.",steps:["Sketch half of the cross-section on the XZ plane, groove and hub pockets included, then Revolve it.","Fillet the four edges where the web meets the hub and rim, R2.","Chamfer both rim edges and both ends of the bore, 1 mm.","Cut one 5 mm hole through the web, on a 39 mm circle.","Circular Pattern that hole feature, 6 copies around the axis.","Cut the keyway: a 3 mm wide rectangle reaching 6.4 mm from the center."]},
  {id:"housing",name:"Flanged bearing housing",level:"Intermediate",skills:["Revolve","Pattern","Fillet","Chamfer"],tip:"A stepped bore, four ribs and four counterbored holes. Draw one of each and pattern it.",steps:["Revolve one profile: the 90 mm flange, the 52 mm boss and both bore steps.","Fillet where the boss meets the flange, R3.","Sketch one triangle rib on the XZ plane and extrude it 6 mm, symmetric.","Circular Pattern the rib, 4 copies.","Cut one hole with its counterbore at 45 degrees, on a 72 mm circle.","Circular Pattern both hole features together, 4 copies.","Trim the two flats so the flange is 82 mm across.","Finish with the 1 mm chamfers."]},
  {id:"clevis",name:"Clevis mount",level:"Intermediate",skills:["Extrude","Mirror","Fillet","Chamfer"],tip:"Two ears that hold a pivot. Model one side and mirror it.",steps:["Extrude the 90 x 50 base with 8 mm corners.","Sketch one ear on a plane 12 mm from the center and extrude it 10 mm.","Add the 24 mm boss on the outer face, then cut the 12 mm bore through boss and ear.","Add the 6 mm rib, symmetric about the middle plane.","Mirror the ear, boss, bore and rib across the YZ plane.","Fillet the inside corners at the base of the ears, R4.","Chamfer the outer edge of both bosses, 1.5 mm.","Add the four counterbored holes.","Cut the center slot."]},
  {id:"geneva",name:"Geneva wheel",level:"Advanced",skills:["Pattern","Fillet","Chamfer"],tip:"Turns steady spin into six steps. The slots and scallops have to sit at the right angles.",steps:["Extrude a 104 mm circle 8 mm.","Cut one slot with a round end.","Circular Pattern the slot, 6 copies.","Cut one 22 mm radius scallop between two slots, then pattern it 6 times.","Cut one 9 mm hole and pattern it 6 times.","Add the 24 mm hub, 10 mm tall.","Fillet the hub base and chamfer its top.","Cut the D-shaped bore, then the small radial hole into the flat."]},
  {id:"handwheel",name:"Spoked handwheel",level:"Advanced",skills:["Revolve","Loft","Pattern","Chamfer"],tip:"A round rim on five spokes that change shape from hub to rim.",steps:["Sketch a 14 mm circle 70 mm from the axis and Revolve it into the rim.","Revolve the hub below the rim, with its bore.","On two offset planes sketch the two ellipses, then Loft one spoke.","Circular Pattern the spoke, 5 copies.","Extrude the handle boss on the rim.","Cut the 5 mm hole in the boss.","Chamfer the bore and the boss.","Cut the keyway in the hub."]},
  {id:"duct",name:"Square to round duct",level:"Advanced",skills:["Loft","Shell","Pattern","Chamfer"],tip:"A square opening that turns into a round one, with a flange on both ends.",steps:["Sketch the square and the circle on two planes, then Loft between them.","Shell the loft 3 mm, picking both flat ends so they stay open.","Add the square flange, round its corners and cut its opening.","Extrude the round top flange as a ring.","Cut the four bottom holes.","Cut one top hole and Circular Pattern it 6 times.","Chamfer the top outer edge."]},
  {id:"elbow",name:"Flanged sensor elbow",level:"Advanced",skills:["Sweep","Revolve","Pattern"],tip:"A bent tube with two flanges and an angled boss for a sensor.",steps:["Draw the path (20, a 50 radius bend, 20), sketch the ring at one end and Sweep.","Extrude the two flanges, one on each end.","Cut one hole in the bottom flange and pattern it 4 times.","Do the same four holes on the side flange.","Draw the 45 degree axis and Revolve the boss around it.","Revolve a cut around the same axis for the sensor hole."]},
  {id:"angle_bracket",name:"Compound angle bracket",level:"Expert",skills:["Angles","Revolve","Mirror","Pattern"],tip:"A wall that leans at 60 degrees with a boss square to its face. Read view B with care.",steps:["Extrude the base and fillet its corners, R10.","On the XZ plane sketch the leaning wall at 60 degrees and extrude it 50 mm, symmetric.","Revolve the boss around an axis square to the sloped face, 32 mm up the slope.","Cut the bore, cut one small hole, then pattern it around the bore.","Add one rib behind the wall and Mirror it.","Add the four counterbored base holes."]},
  {id:"impeller",name:"Centrifugal impeller",level:"Expert",skills:["Revolve","Loft","Pattern","Chamfer"],tip:"Seven curved blades on a cone. The blades are lofted between two outlines.",steps:["Revolve the disc and the cone-shaped hub from one profile.","Sketch the blade outline on a low plane and on the top plane, then Loft them.","Circular Pattern the blade, 7 copies.","Cut the D-shaped bore.","Add the radial hole and chamfer the bottom edge."]},
  {id:"gearbox",name:"Two bearing gearbox housing",level:"Expert",skills:["Shell","Mirror","Fillet","Pattern"],tip:"A thin case with bearing seats, ribs, bosses, ears and a side port. Plan your order before you start.",steps:["Extrude the 120 x 80 x 36 box and round the upright corners, R12.","Shell it 4 mm with the top face removed.","Add one screw boss in a corner with its pilot hole.","Mirror it across both middle planes to make four.","Add the two bearing seats and their ribs.","Cut each bearing pocket and shaft hole.","Add one mounting ear with its slot and Mirror it.","Cut the port through the side wall and add its collar."]},
  {id:"piston",name:"Piston",level:"Expert",skills:["Revolve","Mirror","Extrude"],tip:"Grooves, a hollow inside and two pin bosses hidden under the crown.",steps:["Revolve the outside, the three ring grooves and the hollow inside from one sketch.","Add one pin boss inside.","Join the boss to the crown with a web.","Mirror the boss and web.","Cut the pin hole straight through both bosses."],asm:"engine"},
  {id:"rod",name:"Connecting rod",level:"Advanced",skills:["Extrude","Mirror"],tip:"Tapered shank with pockets on both faces and a split big end.",steps:["Extrude the big end, the tapered shank and the small end, each symmetric.","Add the two bolt ears.","Cut one tapered pocket and Mirror it to the other face.","Cut away everything below the split line.","Bore both ends.","Cut the two bolt holes."],asm:"engine"},
  {id:"rod_cap",name:"Rod cap",level:"Intermediate",skills:["Extrude","Chamfer"],tip:"The bottom half of the big end. Its holes must line up with the rod.",steps:["Extrude the big end circle, 16 wide.","Add the two bolt ears.","Cut away everything above the split line.","Bore it 24 mm.","Cut the bolt holes and counterbore them from below."],asm:"engine"},
  {id:"pin",name:"Wrist pin",level:"Beginner",skills:["Extrude","Chamfer"],tip:"The hollow pin that joins the piston to the rod.",steps:["Extrude a ring, 40 mm long, symmetric.","Chamfer both outer edges, 0.8 mm."],asm:"engine"}
 ],
 // Assemblies: parts with asm:"id" are listed on the assembly page, not under a level
 assemblies:[
  {id:"engine",name:"Engine piston assembly",level:"Expert",skills:["Assembly","Revolve","Mirror"],tip:"Four parts that fit together: piston, pin, rod and cap. Model all four, then check each one.",parts:["piston","rod","rod_cap","pin"]}
 ],
 // Which part to model to practice each tool: [tool, what it does, parts]
 techniques:[
  ["Extrude","Pulls a flat sketch into a solid, or cuts with it.",["plate","bracket","clevis"]],
  ["Revolve","Spins half a cross-section around an axis. Use it for anything round.",["wheel","pulley","housing"]],
  ["Loft","Blends one outline into another.",["handwheel","duct","impeller"]],
  ["Sweep","Drags an outline along a path, such as a bent tube.",["elbow"]],
  ["Shell","Hollows a solid and leaves a wall.",["duct","gearbox"]],
  ["Fillet","Rounds an edge.",["pulley","geneva","gearbox"]],
  ["Chamfer","Cuts a small flat on an edge.",["pulley","housing","handwheel"]],
  ["Pattern","Copies a feature around a circle or along a line.",["hub","geneva","impeller"]],
  ["Mirror","Copies a feature across a plane.",["sideplate","clevis","gearbox"]]
 ],
 // CAD video tutorials page (#videos). Upload each video to YouTube as Unlisted, then paste its link between the quotes: video:"https://youtu.be/..."
 // A small .mp4 next to index.html also works, but GitHub refuses files over 25 MB.
 cadVideos:[
  ["Getting started",[
   {id:"fusion",title:"Getting around Fusion",video:"",try:[],points:["Pan, orbit and zoom with the mouse, and the ViewCube", "New design, set units to mm, name it, save versions", "Where things are: toolbar, browser, timeline, data panel", "Bodies and components, and the difference between them", "Show, hide and select things"]},
   {id:"keys",title:"Keyboard shortcuts",video:"",try:[],points:["S: search for any tool. This one matters most", "Sketch: L line, R rectangle, C circle, D dimension, T trim, O offset, P project, X construction", "Solid: E extrude, H hole, F fillet, Q press pull, M move", "Assembly: J joint, Shift+J as-built joint", "Other: I measure, A appearance, V show or hide, Shift+S add-ins, Ctrl+S save"]}
  ]],
  ["Sketches",[
   {id:"sketch",title:"Sketching basics",video:"",try:["plate", "gusset"],points:["Pick a plane and start at the origin", "Lines, rectangles, circles, arcs, slots and polygons", "Dimension everything with D", "Trim, offset and sketch fillet", "Closed profiles: how to find a gap"]},
   {id:"smart",title:"Sketches that do not break",video:"",try:["sideplate", "camera"],points:["Constraints: horizontal, vertical, coincident, tangent, equal, midpoint, symmetric", "Fully defined sketches: blue lines can move, black lines are locked", "Construction lines and center lines", "Project edges from a part you already have", "Change Parameters: name a size once and reuse it"]}
  ]],
  ["Solid tools",[
   {id:"solid1",title:"Extrude, revolve, holes and edges",video:"",try:["wheel", "pulley", "housing"],points:["Extrude: new body, join, cut, symmetric, to object, through all", "Revolve half a cross-section around an axis", "Hole tool: M3 clearance 3.4 mm, counterbore", "Fillet and chamfer, and why they go near the end", "Press pull for quick size changes"]},
   {id:"solid2",title:"Loft, sweep and shell",video:"",try:["handwheel", "duct", "elbow"],points:["Loft between two sketches on offset planes", "Sweep a profile along a path", "Shell: choose the open faces and the wall thickness", "Offset planes and planes at an angle", "Ribs, combine and split body"]},
   {id:"copy",title:"Mirror and patterns",video:"",try:["clevis", "geneva", "impeller"],points:["Mirror features, faces and bodies", "Rectangular pattern", "Circular pattern around an axis", "Model one side or one spoke, then copy it", "Edit the original and watch the copies change"]},
   {id:"fix",title:"Editing and fixing mistakes",video:"",try:["gearbox"],points:["Drag the timeline back and edit an old step", "Edit a sketch or a feature", "What yellow and red timeline icons mean and how to fix them", "Plan the order: base shape, cuts, patterns, then fillets", "Model one hard part from a drawing, mistakes included"]}
  ]],
  ["Assemblies and movement",[
   {id:"parts",title:"Components and assemblies",video:"",try:[],points:["Make a new component before you model each part", "Ground the base part", "Insert your other designs, and STEP files from REV or goBILDA", "Insert McMaster-Carr parts", "Use only M3 screws and nuts"]},
   {id:"joints",title:"Joints and movement",video:"",try:["engine"],points:["Joint and as-built joint, and when to use each", "Rigid, revolute, slider, cylindrical, pin-slot, planar and ball", "Set limits so parts stop where the real ones would", "Drive joints and drag parts to test them", "Motion link, then check for parts that hit each other (Inspect, Interference)", "Put the engine piston together as the example"]},
   {id:"gears",title:"Gears",video:"",try:["gearbox"],points:["Driver, driven and gear ratio", "Run the SpurGear script (Shift+S)", "Module, number of teeth and pressure angle. Meshing gears need the same module", "Center distance = module x (teeth A + teeth B) / 2", "Add joints and a motion link so both gears turn", "Leave a little gap between teeth so printed gears do not bind"]},
   {id:"addins",title:"Add-ins and scripts",video:"",try:[],points:["Open Scripts and Add-Ins (Shift+S), run one, and set it to run at start", "SpurGear, which comes with Fusion", "Getting more from the Autodesk app store", "Any add-ins our team uses", "Only install from people you trust: add-ins can change your files"]}
  ]],
  ["Drawings",[
   {id:"drawings",title:"Reading and making drawings",video:"",try:["angle_bracket"],points:["Top, front and side views, and how they line up", "Hidden lines, center lines, diameter and radius marks", "Section views: what the hatching means", "Auxiliary views for slanted faces", "Make your own drawing from a design and dimension it"]}
  ]],
  ["3D printing",[
   {id:"design3d",title:"Designing parts that print",video:"",try:["bracket", "bearing"],points:["Which way up to print: parts are weakest between layers", "Overhangs past about 45 degrees and when supports are needed", "Wall loops and infill for strength", "Hole and fit clearance. Print a fit test first", "M3 nut pockets and heat-set inserts", "Fillet inside corners so they do not crack"]},
   {id:"slice",title:"Exporting and printing",video:"",try:["spacer", "hub"],points:["Save As Mesh (STL, mm, High), and when to send STEP instead", "Slice in Bambu Studio for the P2S with a PETG profile", "Keep PETG dry", "Orientation, supports, and checking the layer preview", "Watch the first layer", "Remove the part, clean the supports and check sizes with calipers"]}
  ]]
 ],
 // More places to practice (these are not graded here)
 practiceLinks:[
  ["Too Tall Toby practice models","Timed drawings with an answer check. Free account.","https://www.tootalltoby.com/practice/"],
  ["StudyCadCam","A large collection of 2D and 3D practice drawings.","https://studycadcam.com"],
  ["Onshape Learning Center","Free courses with short videos and exercises.","https://learn.onshape.com/"],
  ["Game Manual 0","A student-written guide to FTC robot design.","https://gm0.org/en/latest/"]
 ],
 // Past robots. Upload the file next to this one and set file, e.g. file:"robot-1.step"
 cad:[
  {name:"Servo mount",note:"Reusable part",file:""},
  {name:"Motor plate",note:"Reusable part",file:""},
  {name:"Bearing block",note:"Reusable part",file:""},
  {name:"Robot version 1",note:"What we built and what we learned",file:""}
 ]
};
