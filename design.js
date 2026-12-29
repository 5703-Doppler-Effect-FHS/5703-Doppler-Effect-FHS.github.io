// MODULAR AND SMART DESIGN: the unit about parts that come off, good design choices and strategy.
//
// HOW TO ADD TO THIS UNIT
// Copy one whole lesson below, from [" to "] and the comma, then change the words. Each lesson is:
//   ["Title", "B", [3D models], [words], `explanation`, "something to try", "one line to remember"],
//   "B" is Beginner, "I" is Intermediate, "A" is Advanced.
//   One word is ["The word", "What it means.", "An example."]. Its picture is chosen by name in PIC3D below.
//   In the explanation: ## makes a heading, - makes a list, 1. makes steps, | makes a table, > makes a tip, **bold** makes bold.
// Quiz questions are at the bottom of this file. Your own videos go in VIDEOS in skills.js.

/* ---------- Hyperion, taken apart: five short films from one 3D file ---------- */
Object.assign(MECHS,{
 hyperion:{t:"Hyperion, taken apart",g:"Hyperion",src:"hyperion",w:"Guards, panels, turret deck and transfer all come off.",h:"The guards unscrew. The side panels slide up with no screws at all. Four screws free the turret deck. Then the rear panel slides out and six slanted screws free the transfer.",u:"This is our BIOBUZZ robot. Every big part can come off without cutting or prying.",c:"Unplug the battery before you take anything off. Then unplug the wires that go to the part you are lifting.",l:"cad8-0"},
 hyguards:{t:"Outer guards",g:"Hyperion",src:"hyperion",v:"guards",w:"Three guards around the sides and the back.",h:"Each side guard has 4 screws. They go into threaded inserts inside printed spacers. The rear guard has 8 screws that go into the ends of the two U channels.",u:"Take them off to reach the wheels, the bearings and the drive shafts.",c:"The outer bearing block of each back wheel is held by the side guard. It comes off with it, so check that the shaft still turns freely when the guard goes back on.",l:"cad8-2"},
 hypanels:{t:"Slide-in panels",g:"Hyperion",src:"hyperion",v:"panels",w:"The side panels slide up. No screws.",h:"The edges of each panel sit in slots in the corner posts. The two side panels slide straight up. The rear panel sits under the turret deck, so the deck keeps it in place.",u:"Take them off to reach the hubs, the wires and the battery.",c:"Nothing locks the side panels at the top. Push them all the way down before a match.",l:"cad8-1"},
 hydeck:{t:"Turret deck",g:"Hyperion",src:"hyperion",v:"deck",w:"Four screws and the whole turret lifts off.",h:"The deck sits on four corner posts. One screw in each corner goes into a brass insert in the post. The turret is mounted on the deck, so both come off as one piece.",u:"Take it off to reach the transfer, the gate and the rear panel.",c:"Unplug the turret first. It carries a motor, a servo and the camera.",l:"cad8-1"},
 hytransfer:{t:"Transfer that lifts out",g:"Hyperion",src:"hyperion",v:"transfer",w:"Six slanted screws hold it to the belly pan.",h:"Two blocks on the belly pan have a slanted top that matches the ramp. Three inserts in each block point the same way as the ramp, so the screws pull it down flat.",u:"Take it out to fix a wheel, a chain or the pollen gate on a table.",c:"The transfer motor stays on the robot. Free its coupler and unplug the gate servo before you lift.",l:"cad8-2"}
});
const EXPLAIN_HY={
hyperion:[
 {t:"The guards take the hits. The parts behind them stay safe.",tag:[["Front guard plate","Front guard"],["Right side guard","Side guard"]]},
 {t:"The panels slide into slots in the side wall frame.",tag:[["Right side panel","Side panel, no screws"]]},
 {t:"The turret and its deck lift off as one piece. The transfer comes out under it.",tag:[["Turret deck","Turret deck"],["Printed ramp","Transfer"],["Belly pan","Belly pan"]]}],
hyguards:[
 {t:"Each side guard has 4 screws. The rear guard has 8.",tag:[["Right side guard","4 screws"],["Rear guard","8 screws"]]},
 {t:"The side screws go into inserts inside these spacers. The inserts stay on the robot.",tag:[["Guard spacer (threaded insert inside)","Spacer with inserts"]]},
 {t:"With the guards off you can reach every wheel.",tag:[["104 mm mecanum wheel","Wheel"],["U channel","U channel"]]}],
hypanels:[
 {t:"A side panel only sits in its slots. Pull it straight up.",tag:[["Right side panel","No screws"]]},
 {t:"The turret deck sits on top of the rear panel and keeps it in.",tag:[["Rear panel","Rear panel"],["Turret deck","Holds it down"]]},
 {t:"Behind the panels are the hubs and the battery.",tag:[["Control Hub","Control Hub"],["Expansion Hub","Expansion Hub"],["Battery","Battery"]]}],
hydeck:[
 {t:"One screw in each corner. That is all that holds the turret on.",tag:[["Turret deck","4 corner screws"]]},
 {t:"The motor, servo and camera ride on the deck, so they come off with it.",tag:[["Flywheel motor (HD Hex)","Motor"],["Turret servo","Servo"],["Logitech C920 camera","Camera"]]}],
hytransfer:[
 {t:"The blue blocks stay on the belly pan. The ramp is screwed to their slanted tops.",tag:[["Transfer holder (slanted inserts)","Slanted inserts"],["Printed ramp","Ramp"]]},
 {t:"The motor stays on the robot. The coupler is the only link between them.",tag:[["Transfer motor (HD Hex)","Motor stays"],["Motor coupler","Coupler"]]},
 {t:"The wheels, chains and gate come out with the ramp.",tag:[["2.5 inch soft transfer wheel","Wheels"],["Transfer chain (#25)","Chain"],["Pollen gate","Gate"]]}]};

/* ---------- pictures: where each one is on pics-hyper.webp ---------- */
PIC3D.hyper={"src":"pics-hyper.webp","cols":6,"rows":6,"i":{"Modular design":[0],"Swap":[1],"Slide-in panel":[2],"Held-down part":[3],"Slanted insert":[4],"Turret deck":[5],"Belly pan":[6],"Side guard":[7],"Single point of failure":[8],"Standard part":[9],"Design review":[10],"Take-apart test":[11],"hy-insert":[12],"hy-motor":[13],"hy-motor-chain":[14],"hy-motor-screws":[15],"hy-motor-out":[16],"hy-chain":[17],"hy-chain-line":[18],"hy-chain-off":[19],"hy-servo":[20],"hy-servo-panel":[21],"hy-servo-gate":[22],"hy-servo-off":[23],"hy-guard-screws":[24],"hy-rear-screws":[25],"hy-wheels":[26],"hy-hub":[27],"hy-battery":[28],"hy-transfer-screws":[29],"hy-coupler":[30],"hy-turret-wires":[31]}};
// words without a 3D picture get a small drawing
const DRAWN={
 "One screw size":S([50,100,150,200].map(x=>R(x-14,30,28,14,1)+R(x-6,44,12,50)).join("")+T(120,122,"all M3")),
 "Design goal":S(C(75,70,45)+C(75,70,27)+C(75,70,9)+A(200,30,88,64)+T(190,110,"under 1 s")),
 "Must have":S(["drive","score","lights"].map((t,i)=>R(30,18+i*38,22,22,i<2?1:0)+(i<2?P(`M35 ${29+i*38}l5 6 9 -12`):"")+T(i<2?120:140,34+i*38,i<2?t+": must have":t+": nice to have")).join("")),
 "Freeze date":S(R(40,25,160,95)+L(40,48,200,48)+[0,1,2].map(r=>[0,1,2,3,4].map(c=>R(50+c*30,56+r*21,20,14,r===1&&c===2?1:0)).join("")).join("")+T(120,41,"last change day"))};

/* ---------- the lessons ---------- */
const MOREUNITS=[["cad","cad8",8,"Modular and smart design","Intermediate",[

["What modular means","B",["hyperion"],[
  ["Modular design","A robot made of big pieces that each come off on their own.","The transfer lifts out of Hyperion in one piece. Nothing else has to be taken apart first except the deck above it."],
  ["Swap","Taking one piece off and putting a working one in its place.","A broken intake comes off and the spare goes on between matches."]],
`Things break at events. A modular robot is easy to fix, because you take off one piece and not the whole robot.
## Two ways to build the same robot
| | Not modular | Modular |
| To change one wheel | Take off five other parts first | Take off one guard |
| Who can work on it | One person at a time | Several people, one on each piece |
| A new idea | Build the robot again | Change one piece |
| Practice | Stops during repairs | Goes on with the spare |
## Three questions for every part
1. **What must come off first?** The best answer is "nothing".
2. **How many screws?** Count them. Fewer is faster, but keep enough to hold the load.
3. **What must be unplugged?** Wires need a plug near the part.
## Look at Hyperion
Press play and watch it come apart. The order matters:
1. The outer guards, so nothing blocks your hands.
2. The side panels. They have no screws.
3. The turret and its deck, with 4 screws.
4. The rear panel. The deck was holding it down.
5. The transfer, with 6 screws.
> Modular does not mean loose. Each piece still has to be solid when the robot gets hit.`,
"Open the model and pause it when the transfer is out. Click five parts and say their names out loud.",
"Take off one piece, not the whole robot."],

["Ways to make parts come off","B",["hydeck","hypanels"],[
  ["Slide-in panel","A flat cover that slides into slots and needs no screws.","The side panels on Hyperion pull straight up."],
  ["Held-down part","A part that another part keeps in place, so it needs no screws of its own.","The turret deck sits on top of the rear panel."],
  ["Slanted insert","A threaded insert set at an angle, so the screw is square to a sloped part.","The two blocks that hold the transfer ramp on Hyperion."],
  ["One screw size","Using the same screw everywhere, so one driver fits all of them.","We only use M3."]],
`There are many ways to hold a part. Pick the one that fits how often it comes off.
## Pick by how often it comes off
| How often | Good choice | On Hyperion |
| Every day | Slots, no screws | Side panels |
| Every event | A few screws into threaded inserts | Turret deck, transfer |
| After a hard hit | Screws into inserts or metal | Outer guards |
| Almost never | Screws and nylocks | Frame |
## Threaded inserts
A heat-set insert is a small brass ring with threads. You melt it into the plastic. The screw then turns in metal and not in plastic, so you can take it out again and again.
- Put the insert in the part that **stays on the robot**.
- Put a loose hole in the part that comes off.
- Leave room for the driver at every screw.
## Screws at an angle
A ramp is not flat, so a screw that points straight down would pull it sideways. On Hyperion the holder blocks have a slanted top. The inserts point the same way as the ramp. Each screw sits flat and pulls the ramp straight onto the block.
## Slots
A slot holds a panel on two edges. Slide it in from the top and it cannot fall out sideways. Something must still stop it from sliding back up. On the rear panel the turret deck does that job. The side panels only stay down by their own weight and the fit, so push them down before every match.
> Leave a small gap in a printed slot, about 0.2 mm on each side. Print a short test piece first.`,
"Find one cover on a robot, a printer or a laptop. Count its screws. How would you hold it with half as many?",
"Often off: slots. Sometimes off: inserts. Never off: nuts and bolts."],

["Hyperion, piece by piece","B",["hyguards","hypanels","hydeck","hytransfer"],[
  ["Side guard","A flat outer plate that takes the hits for the wheels behind it.","Each one on Hyperion comes off with 4 screws."],
  ["Turret deck","The flat plate the turret is mounted on.","Four corner screws hold it to the posts."],
  ["Belly pan","The flat plate under the robot that other parts are screwed to.","The transfer holder is screwed to it from above."]],
`Here is what each piece needs, taken from the CAD file. Open the four models at the top and watch each one come off.
| Piece | What holds it | Take off first | What you can reach |
| Side guards | 4 screws each | Nothing | Wheels, bearings, drive shafts |
| Rear guard | 8 screws | Nothing | Ends of the U channels |
| Side panels | Slots, no screws | Nothing | Hubs and wires |
| Turret and deck | 4 screws | Nothing, but unplug the turret | Transfer, gate, rear panel |
| Rear panel | Slots and the deck above it | Turret deck | Battery |
| Transfer | 6 slanted screws | Deck, gate servo plug, motor coupler | Ramp, wheels, chains |
## What works well
- **Nothing is glued.** Every piece in this table goes back on the same way it came off.
- **The heavy pieces need few screws.** The whole turret comes off with four.
- **The inserts stay on the robot.** If a cover breaks, print a new one. It only needs plain holes.
## What we could still improve
- The battery sits behind the rear panel, and that panel is under the deck. Can the battery come out another way? Look at the real robot and decide.
- The rear guard has 8 screws. Would 4 hold it just as well? Test before you change it.
- The side panels have nothing that locks them at the top.
- Two of the three transfer screws on each side only have about 8 cm of room above them. A long driver hits the first shaft, so you need a short hex key.
> No design is finished. Write down what annoys you each time you fix something. That list is next year's plan.`,
"With a mentor and the battery out, slide one side panel out of the real robot and put it back. Time yourself.",
"Know what comes off, in which order, and with how many screws."],

["Good design choices","I",["hyperion"],[
  ["Standard part","A part you can buy again tomorrow, with a known size.","A REV HD Hex motor. The spare fits the same holes."],
  ["Single point of failure","One small part that stops everything when it breaks.","If the coupler on the transfer motor slips, no pollen reaches the turret."]],
`A good design is not the fanciest one. It is the one that still works in the last match.
## Eight choices that almost always pay off
1. **Fewer parts.** A part you remove from the design can never break.
2. **Bought parts where it counts.** Motors, bearings, shafts and gears. Print the rest.
3. **One screw size.** One driver for the whole robot.
4. **Left and right the same.** One spare fits both sides.
5. **Short load paths.** Put the frame right behind the parts that get hit. On Hyperion a hit goes from the guard, to the spacers, to the U channel.
6. **Room for hands and tools.** If you cannot see the screw in CAD, you cannot reach it at an event.
7. **Easy to test alone.** Can you run the intake on a table?
8. **A backup for each single point of failure.** A second screw, a second motor or a spare in the box.
## Every choice costs something
| If you want | You give up | A good middle |
| Light | Some strength | Cut holes where the part is not loaded |
| Strong | Weight and print time | More walls first, then infill |
| Quick to remove | Some stiffness | Four screws, far apart |
| Closed and safe | Easy access | Panels that slide out |
| Your own custom part | Time, and a quick spare | Custom shape on bought hardware |
## How to decide as a team
- Write the choices next to each other.
- Say what matters most for **this** part. Is it speed, weight, or how fast you can fix it?
- Build the cheap version of the best two and test both.
- Write down **why** you picked one. Judges ask this, and so will next year's team.
> "It looks cool" is allowed as the last reason, not the first.`,
"Pick one part of the robot. Name its single point of failure and say what the backup is.",
"Fewer parts, bought parts where it counts, and a reason for every choice."],

["Strategy comes first","I",["hyperion"],[
  ["Design goal","One sentence with a number that says what a part must do.","The intake picks up a ball in under 1 second."],
  ["Must have","Something the robot cannot play without.","Driving, picking up and scoring. Lights are nice to have."],
  ["Freeze date","The day the design stops changing, so the drivers can practice.","Two weeks before the event. After that, only repairs."]],
`Decide how you want to win. Then design the robot that does it. Not the other way around.
## From points to parts
| Step | Question | Example |
| 1. Points | What scores the most per second? | Shooting from far away |
| 2. Job | What must the robot do for that? | Hold several balls and aim fast |
| 3. Goal | How good is good enough? | Aim in under half a second |
| 4. Part | What does that job? | A turret |
| 5. Test | Did it meet the goal? | Time 20 shots |
If a part does not help with step 1, leave it off.
## Say no early
Sort every idea into three boxes on the first day:
- **Must have.** We cannot play without it. Build these first.
- **Nice to have.** Only after the must haves work ten times in a row.
- **Not this year.** Write it down for later and stop talking about it.
## One robot, one main job
Hyperion is built for one thing: pollen. The intake, the transfer and the turret all handle the same ball. The ball only has a short way to go, and every part can be tuned for one shape.
## Strategy and modular design help each other
- A new idea in the middle of the season? Change one piece and keep the rest.
- Not sure which intake is better? Make both fit the same holes and test them on the same day.
- Something is not worth its points? Take it off. The robot gets lighter and simpler.
## Plan backward from the event
1. Write down the event date.
2. Go back two weeks. That is the **freeze date**.
3. Go back two more weeks. The whole robot must drive and score by then.
4. The time that is left is for building. It is always shorter than it feels.
> Practice wins more matches than one more mechanism.`,
"Take three ideas from this season. Put each one in a box: must have, nice to have, or not this year. Give a reason with a number.",
"Points first, then the job, then the part."],

["Check your own design","I",["hytransfer"],[
  ["Design review","A short meeting where others look for problems before you build.","Two people who did not draw the part ask questions for ten minutes."],
  ["Take-apart test","Timing how long it takes to remove a part and put it back.","Someone who did not design it takes the transfer out."]],
`It is easy to miss your own mistakes. Check on the screen first, then on the real robot.
## Before you print or cut
| Check | How |
| Does anything hit? | Run an interference check, with moving parts at both ends |
| Does the driver fit? | Draw a long cylinder on each screw head. It must not touch anything |
| Can the part move out? | Move the component along its way out and look for a crash |
| Where do the wires go? | Draw the plug, and room for fingers |
| Is one part doing all the work? | Look for a single point of failure |
| Can you say why it is there? | If not, take it off |
We checked Hyperion like this. We moved each piece the way it comes out and looked for crashes. The transfer cannot go straight up, because its ramp would hit the intake wheels. It has to go up and a little back at the same time.
## A ten minute design review
1. The designer says the **goal** in one sentence.
2. The designer stays quiet while the others look.
3. Each person says one thing that is good and asks one question.
4. Write down every problem. Do not fix them in the meeting.
5. Pick the two that matter most and give each one a name and a date.
## The take-apart test
1. Pick someone who did **not** design the part.
2. Give them the tools and no hints.
3. Time it: off, and back on.
4. Write down every time they stop and think. Fix those spots.
> You do not need one magic number. Pick a time you want, like 5 minutes, and try to beat it.`,
"Do the take-apart test with one part. Save the time with the clock on the repair guides page.",
"Ask someone else to take it apart. What confuses them is your next fix."]
]]];

MOREUNITS.forEach(u=>u[5].forEach(l=>l[3].forEach(w=>{if(w[3]==null)w[3]=DRAWN[w[0]]||S(T(120,74,w[0]))})));

/* ---------- quiz questions: [question, right answer, [wrong answers], why] ---------- */
QX.cad8=[
["You need to replace one wheel. Which robot is modular?","The one where you take off a single guard",["The one with the most screws","The one that is glued so it cannot shake loose","The one with the most motors"],"A modular robot lets you reach one part without taking the rest apart."],
["A cover comes off every single day. What holds it best?","Slots, so it slides out with no screws",["Eight screws and nylocks","Glue","Two long bolts through the whole robot"],"The more often it comes off, the faster it should be."],
["You use a heat-set insert to hold a cover. Where does the insert go?","In the part that stays on the robot",["In the cover","In the screw","In both parts"],"Then a broken cover is only a print with plain holes."],
["A ramp slopes at 25 degrees. How should its screws point?","Square to the ramp, so slant the inserts too",["Straight down","Sideways","It does not matter"],"A screw should pull the part flat onto its holder."],
["The rear panel on Hyperion has no screws. Why does it stay in?","The turret deck sits on top of it",["It is glued","The battery pushes on it","It is too heavy to move"],"One part can keep another one in place."],
["Which part should you buy, not print?","A bearing",["A side panel","A cable clip","A cover"],"It has to be exact, and a spare is one order away."],
["One small coupler drives the whole transfer. What do you do?","Check it before each match and pack a spare",["Paint it so it looks better","Nothing, because small parts do not break","Hide it under a cover"],"It is a single point of failure."],
["It is kickoff day. What do you decide first?","How you want to score points",["The color of the robot","Which motors to buy","How the turret looks"],"The strategy tells you what to build."],
["The freeze date was yesterday. A teammate has a new idea for the intake. What now?","Write it down for later and keep practicing",["Build it tonight","Take the old intake off","Change the code so it fits"],"New parts need testing time you no longer have."],
["Who should do the take-apart test?","Someone who did not design the part",["The designer, because they know it best","Nobody, CAD is enough","Only a mentor"],"A new person finds the confusing spots."]];
