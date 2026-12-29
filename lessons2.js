// LESSONS, PART 2. Units that fill the gaps between beginner and advanced.
// Each lesson: [title, level (B, I or A), 3D models, words [word, meaning, example, picture], explanation, something to try, remember].
Object.assign(MECHS,{
 climb:{t:"Climbing robot",g:"Climbing and one-way",w:"Hooks onto a bar and pulls itself off the floor.",h:"Slides push two hooks above a bar. The robot drives in and lowers them on. A motor winds in string, which pulls the hooks down toward the robot, so the robot goes up. A ratchet holds it there when the power goes off.",u:"Games with climbing levels at the end, like INTO THE DEEP. This one is an example we drew, not one of our robots.",c:"Weigh the robot first. The string, hooks and shaft all carry the full weight.",l:"mech5-0"},
 ratchet:{t:"Ratchet and pawl",g:"Climbing and one-way",w:"Winds in, but cannot unwind.",h:"Slanted teeth lift a small arm, the pawl, as the wheel turns. When the wheel tries to turn back, the steep side of a tooth hits the pawl and stops.",u:"Climbers, tie downs and anything that must hold with the power off.",c:"The pawl screw carries the whole load. Support both ends of it, and plan how you will release it.",l:"mech5-1"},
 oneway:{t:"One-way gear",g:"Climbing and one-way",w:"Drives the shaft forward and spins free backward.",h:"Steel rollers sit in pockets that get narrow at one end. Turning forward jams the rollers, so the gear grips the shaft. Turning back frees them, so the gear slips.",u:"Running two jobs from one motor, or keeping a flywheel spinning after the motor stops.",c:"Buy a one-way bearing for real use. It needs a smooth, round steel shaft, not a hex.",l:"mech5-1"}
});
(()=>{const order=["gears","idler","compound","bevel","worm","rack","belt","chain","mecanum","wheels","odometry","arm","fourbar","slide","claw","climb","ratchet","oneway"],all={...MECHS},keys=Object.keys(all);keys.forEach(k=>delete MECHS[k]);[...order,...keys].forEach(k=>{if(all[k])MECHS[k]=all[k]})})();
(()=>{
const D=(...x)=>S(x.join(""));                                  // small drawing
const box3=(x,y,w,h)=>P(`M${x} ${y+h*.25}L${x+w*.3} ${y}H${x+w}L${x+w*.7} ${y+h*.25}Z`,1)+P(`M${x} ${y+h*.25}V${y+h}H${x+w*.7}V${y+h*.25}M${x+w*.7} ${y+h}L${x+w} ${y+h*.75}V${y}`);
const slab=(x,y,w,t=10)=>R(x,y,w,t,1);
const wave=(x,y,w,h,n=3)=>P("M"+Array.from({length:41},(_,i)=>`${(x+w*i/40).toFixed(1)} ${(y-h*Math.sin(i/40*n*2*Math.PI)).toFixed(1)}`).join("L"));
const chart=(...c)=>L(40,20,40,115)+L(40,115,215,115)+c.join("");
const UNITS=[
/* ================= CAD ================= */
["cad","cad0",0,"Getting around Fusion","Beginner",[
 ["The Fusion screen","B",[],[
  ["Browser","The list on the left that shows every part, sketch and plane in your file.","Clicking the eye next to Bracket to hide it.",D(R(20,15,200,110),R(20,15,60,110,1),L(30,35,70,35),L(36,50,70,50),L(36,65,70,65),L(36,80,70,80),T(150,75,"model"))],
  ["Timeline","The row of small icons at the bottom. It saves every step you did, in order.","Double clicking the extrude icon to change 5 mm to 6 mm.",D(L(20,90,220,90),[40,75,110,145,180].map(x=>R(x-11,79,22,22,1)).join(""),P("M200 74v32l-8 -8h16z",1),T(110,55,"sketch, extrude, hole..."))],
  ["ViewCube","The cube in the top right corner. Click a side to look straight at it.","Clicking FRONT before you start a front sketch.",D(box3(80,30,80,80),T(108,90,"FRONT"))],
  ["Orbit","Turning your view around the model without moving the part itself.","Holding Shift and the scroll wheel, then dragging.",D(box3(95,50,50,45),P("M50 75A70 35 0 0 0 190 75"),A(184,88,190,74))],
  ["Workspace","The set of tools for one kind of job, picked at the top left.","Switching from Design to Render for a portfolio picture.",F("Design","Render","Simulate")]],
`Fusion looks busy at first. You only need five places on the screen to start.
## The five places
| Place | Where | What it does |
| Toolbar | Top | The tools: sketch, extrude, hole |
| Browser | Left | Every part and sketch. Show, hide and rename things here |
| Canvas | Middle | Your model |
| ViewCube | Top right | Look at one side |
| Timeline | Bottom | Every step you did. Double click one to change it |
## Move around with the mouse
| Do this | To |
| Roll the wheel | Zoom |
| Hold the wheel and drag | Slide the view |
| Hold Shift and the wheel, then drag | Turn around the part |
| Click the small house by the ViewCube | Go back to the start view |
## Keys worth learning first
| Key | Tool | Key | Tool |
| L | Line | E | Extrude |
| R | Rectangle | H | Hole |
| C | Circle | F | Fillet |
| D | Dimension | M | Move |
| I | Measure | J | Joint |
| S | Search for any tool | Esc | Stop the tool |
> Lost? Press **S** and type what you want, like "mirror". Fusion finds the tool for you.
## Set it up once
1. Click your name at the top right and open **Preferences**.
2. Under **Default Units**, pick **Design** and choose millimeters. FTC parts are drawn in mm.
3. Start a new design and save it right away with a clear name.`,
"Open any part. Zoom, slide and turn it for one minute using only the mouse. Then use the ViewCube to look at the top, the front and one corner.",
"Browser on the left, timeline at the bottom, tools on top. Press S to find any tool."],
 ["Saving, fixing and checking","B",[],[
  ["Version","A saved copy of your file from one moment. Every save makes a new one.","Going back to Tuesday's copy after a bad change.",F("v1","v2","v3")],
  ["New component","A real part that can move by itself, with its own sketches inside it.","The motor plate and the motor, each on its own in the list.",D(box3(30,45,70,60),box3(140,45,70,60),T(65,128,"plate"),T(175,128,"motor"))],
  ["Roll back","Dragging the marker in the history row to an earlier step, so you can add something before it.","Going back to add a hole before the mirror step.",D(L(20,80,220,80),[40,75,110,145,180].map((x,i)=>R(x-11,69,22,22,i<3?1:0)).join(""),A(190,40,128,40),P("M128 55v50"))],
  ["Section view","A pretend cut that lets you look inside without changing the part.","Checking that a screw does not touch the battery.",D(P("M40 40H120V110H40Z",1),P("M120 40H200V110H120Z"),R(70,60,50,30),L(120,20,120,130,1))],
  ["Measure","Clicking two things to see the distance, angle or size.","Clicking two hole centers and reading 48 mm.",D(C(60,70,12),C(180,70,12),L(60,95,60,110),L(180,95,180,110),A(120,104,62,104),A(120,104,178,104),T(120,125,"48.00 mm"))]],
`These habits save hours. Learn them before you draw anything big.
## Rule 1: make a component first
Right click the top name in the browser and pick **New Component**. Name it. The dot next to a name shows which one you are working in.
| | Body | Component |
| What it is | A shape | A real part |
| Can it move with a joint? | No | Yes |
| Can it be printed alone? | Yes | Yes |
| Use it for | Pieces of one part | Every part on the robot |
## Rule 2: fix the step, not the shape
Do not cover a mistake with more features. Find the step in the timeline, double click it and change the number. If a step turns yellow or red, something it needed is gone.
## Rule 3: save with a note
Press Ctrl + S and type what changed, like "moved motor 4 mm". Later you can open **File > Open Details** or the version number to get an old copy.
## Check before you print
1. **Inspect > Measure:** check three sizes against the real part.
2. **Inspect > Section Analysis:** slide the cut through the holes.
3. **Inspect > Interference:** pick the parts and look for overlaps.
> Undo with Ctrl + Z only goes back while the file is open. Versions are there next week.
## When something goes wrong
| You see | Likely reason | Fix |
| Extrude will not pick the shape | The sketch has a gap | Look for open ends and add a coincident constraint |
| Yellow or red step | It lost an edge or a face | Edit that step and pick the face again |
| Everything moved | A parameter changed | Check **Change Parameters** |
| Parts jump back | You moved without capturing | Press **Capture Position**, or use a joint |`,
"Take any practice part. Roll the timeline back to the first extrude, change the thickness, roll forward and watch the rest update.",
"One component per real part. Fix the step in the timeline, and save with a note."]]],

["cad","cad6",6,"Putting parts together","Intermediate",[
 ["Bringing in real parts","B",[],[
  ["Parts library","A searchable list of real store parts you can drop into your design.","Searching HD Hex and pressing Insert.",D(R(60,10,120,120),R(72,22,96,16),L(80,55,160,55),L(80,72,160,72),L(80,89,160,89),R(72,104,96,16,1),T(120,117,"Insert"))],
  ["Import","Bringing a file from somewhere else into your design.","Opening a goBILDA STEP file in Fusion.",D(R(25,40,60,60,1),T(55,75,"STEP"),A(95,70,140,70),R(150,30,70,80),T(185,75,"Fusion"))],
  ["Ground","Locking one part in place so everything else is built around it.","Fixing the frame before you add the motors.",D(R(60,45,120,40,1),L(50,95,190,95),[60,80,100,120,140,160,180].map(x=>L(x,95,x-10,108)).join(""))],
  ["Copy of a part","Using the same part again. Change one and they all change.","Four wheels that all come from one wheel.",D([50,95,140,185].map(x=>C(x,70,18,1)+C(x,70,4)).join(""))],
  ["Subassembly","A small group of parts that is put together first, then used as one piece.","A wheel, its shaft and two bearings saved as one file.",D(R(30,30,80,80),C(70,70,24,1),A(118,70,150,70),R(158,50,60,40,1),T(188,75,"robot"))]],
`Never draw a motor from scratch. The company that makes it shares a perfect model.
## Use the FTC Parts Library add-in
This is our team's add-in. It has REV and goBILDA parts.
1. [Download the FTC Parts Library](#addin). Unzip it and keep the folder somewhere permanent, like Documents.
2. In Fusion, open **Utilities > Add-Ins > Scripts and Add-Ins**.
3. On the **Add-Ins** tab press **+**, pick the **FTCPartsLibrary** folder, then press **Run**.
4. The panel opens on the right. If you close it, press **FTC Parts** in the toolbar.
5. Pick REV or goBILDA, then search. Try "HD Hex Motor", "M3 8mm" or a part number like REV-41-1291.
6. Set how many you want and press **Insert**.
> Use a **Hybrid** or **Assembly** design. A Part Design can only hold one part.
> Parts land near the middle of your design. They are not joined to anything yet. Moving them into place is the next lesson.
## No add-in? Use the store page
1. Open the part on the REV or goBILDA website and download the **STEP** file.
2. In Fusion, press **Upload** in the data panel and pick the file.
3. Open your robot, right click the uploaded part and pick **Insert into Current Design**.
Screws are quick to find with **Insert > Insert McMaster-Carr Component**.
## Keep the file fast
- Hide or delete tiny inside pieces, like gears inside a motor.
- Use one part many times instead of importing it four times.
- Build each mechanism in its own file, then insert it into the robot.
## Always do this first
Right click the frame and **ground** it (newer versions also call this Pin). Now it cannot slide away by accident.`,
"Insert one HD Hex Motor, one 90 mm hex shaft and four M3 screws into an empty design. Ground the motor.",
"Insert real parts, do not redraw them. Ground the frame first."],
 ["Moving a part to the right spot","B",[],[
  ["Move tool","Slides or turns a part. Press M to open it.","Lifting a motor 20 mm off the plate.",D(box3(85,45,60,55),A(115,40,115,12),A(150,80,205,80))],
  ["Point to Point","Picks a point on your part, then the point where it should land.","Shaft center first, then the center of the hole.",D(C(50,70,16,1),C(50,70,3,1),C(185,70,16),C(185,70,3,1),A(60,62,175,62))],
  ["Point to Position","Picks a point on your part, then you type exactly where it goes.","Shaft center, then X 0, Y 0, Z 34.",D(C(60,70,16,1),C(60,70,3,1),A(76,70,120,70),R(128,30,90,80),T(172,55,"X  0"),T(172,75,"Y  0"),T(172,95,"Z  34"))],
  ["Capture Position","Saves where a part is now, so it does not jump back.","Pressing it after you drag the motor.",D(R(90,40,60,60,1),P("M80 55V30H105M160 55V30H135M80 85V110H105M160 85V110H135"))],
  ["Align","Lines up a face, edge or hole on one part with one on another part.","Making the motor face sit flat on the plate.",D(R(40,30,50,80,1),R(150,50,50,60),L(90,20,90,125,1),A(148,80,96,80))]],
`You inserted a motor and it is floating in space. Here are three good ways to put it exactly in the middle of its bracket.
## Way 1: Point to Point (fastest)
1. Press **M** for Move. Set **Move Object** to **Components** and click the motor.
2. Set **Move Type** to **Point to Point**.
3. For **Origin Point**, hover over the round front of the motor until the center dot shows, then click it.
4. For **Target Point**, click the center of the big hole in the bracket.
5. Press **OK**, then **Capture Position**.
## Way 2: Point to Position (exact numbers)
Use this when you know the numbers, like a hole that is 34 mm up.
1. Press **I** for Measure and click the edge of the big hole. Write down its center: X, Y and Z.
2. Press **M**, choose **Components** and click the motor.
3. Set **Move Type** to **Point to Position**.
4. Click the center of the motor's front face.
5. Type the X, Y and Z you wrote down. The motor jumps there.
6. Press **OK**, then **Capture Position**.
> Point to Position is where the point **ends up**, not how far it moves. Typing 0, 0, 0 puts that point on the origin.
## Way 3: a joint (best for the final robot)
A joint moves the part and keeps it there, even if the bracket changes later. See the next lesson.
| | Point to Point | Point to Position | Joint |
| Speed | Fast | Medium | Medium |
| Exact | Yes | Yes | Yes |
| Follows if the bracket moves | No | No | **Yes** |
| Use it for | Trying ideas | Known numbers | The real robot |
## Facing the wrong way?
Turn it first. In Move, set **Move Type** to **Rotate**, click an edge to spin around and type 90. Then move it.`,
"Do the exercise [Center a motor with Point to Position](#build-position).",
"Point to Point picks where it lands. Point to Position types where it lands. A joint keeps it there."],
 ["Joints that move like the real thing","I",["shaft"],[
  ["Cylindrical joint","Lets a part both spin and slide on one line.","A shaft that turns and can slip out of its bearing.",D(R(90,50,60,40,1),R(30,62,180,16),A(180,45,215,45),P("M20 50A20 20 0 0 0 20 92"))],
  ["Joint limits","The smallest and largest amount a joint may move.","An arm that stops at 0 and 110 degrees.",D(L(70,110,190,110),L(70,110,110,20),P("M130 110A60 60 0 0 0 95 56"),T(160,70,"0 to 110°"))],
  ["Motion link","Ties two joints together, so moving one moves the other.","A 20 tooth gear turns twice for each turn of a 40 tooth gear.",D(G(75,70,24,10),G(155,70,44,18),T(75,130,"2 turns"),T(155,130,"1 turn"))],
  ["Contact set","Tells Fusion which parts are solid to each other, so they bump instead of passing through.","A pawl that stops when it hits a tooth.",D(R(40,50,60,40,1),R(100,50,60,40),A(30,30,95,30),NO(195,70))],
  ["As-built joint","A joint for parts that are already in the right place.","Adding a hinge to a file someone sent you.",D(R(50,60,70,24,1),R(110,60,70,24),C(115,72,6,1),YES(205,72))]],
`A joint does two jobs. It puts two parts together, and it says how they may move.
## Make a joint
1. Press **J**.
2. Click a snap point on the part that should **move**. Hover over a round edge to get its center.
3. Click the snap point on the part that **stays**.
4. Pick the motion type. Press **Animate** to see it.
5. If it is backward, press **Flip**.
## Which one do I need?
| Real thing | Joint |
| Bolted together | Rigid |
| Wheel, arm, gear | Revolute |
| Linear slide, elevator | Slider |
| Shaft loose in a bearing | Cylindrical |
| Pin in a long slot | Pin-slot |
| Ball end | Ball |
## Add limits
Right click the joint and pick **Edit Joint Limits**. Turn on Minimum and Maximum. Now drag the arm. It stops where the real one will.
## Make two joints move together
1. Pick **Assemble > Motion Link**.
2. Click the two joints.
3. Type how far each one moves. For a 20 tooth gear driving a 40 tooth gear, type 360 degrees and 180 degrees.
4. Turn on **Reverse** for gears that touch, because they spin opposite ways.
## Use contact only when you need it
Contact sets are slow on big files. Use them for ratchets, claws and hard stops, and turn them off when you are done.
> Join each part to its real neighbor. A wheel joins to its shaft, not to the frame.`,
"Do the exercise [Make gears turn together](#build-link), then drag the small gear with your mouse.",
"Pick the moving part first. Add limits so the model stops where the robot stops."],
 ["Drawing gears that fit","I",["gears","idler"],[
  ["Gear module","How big one tooth is. Gears only fit together if this number matches.","REV's black plastic gears are 0.75.",D(G(70,70,30,10),G(170,70,30,20),NO(120,70))],
  ["Pitch circle","The pretend circle where two gears touch.","A 0.75 module gear with 40 teeth has one that is 30 mm across.",D(G(75,70,34,14),`<circle cx="75" cy="70" r="34" stroke-dasharray="4 4"/>`,`<circle cx="152" cy="70" r="43" stroke-dasharray="4 4"/>`,C(109,70,3,1),G(152,70,43,18))],
  ["Center distance","How far apart two gear shafts must be.","45 mm for a 30 and a 90 tooth REV gear.",D(C(70,60,5,1),C(170,60,5,1),L(70,70,70,100),L(170,70,170,100),A(120,92,72,92),A(120,92,168,92),T(120,115,"45 mm"))],
  ["Pressure angle","The slant of the tooth sides. Most robot gears use 20 degrees.","Picking 20 deg in the gear tool.",D(P("M70 110L95 30H145L170 110"),L(95,30,95,110,1),T(80,60,"20°"))],
  ["Gear play","A tiny gap between teeth so gears can turn without binding.","Moving the shafts 0.1 mm farther apart for printed gears.",D(P("M40 100L70 40H90L120 100"),P("M124 100L154 40H174L204 100"),T(122,125,"small gap"))]],
`Four small formulas are all the gear math you need.
## The formulas
| You want | Formula |
| Pitch diameter | module x teeth |
| Outside diameter | module x (teeth + 2) |
| Center distance | module x (teeth of gear 1 + teeth of gear 2) ÷ 2 |
| Ratio | driven teeth ÷ driving teeth |
Example with REV plastic gears, module 0.75, 30 and 90 teeth:
- Center distance = 0.75 x (30 + 90) ÷ 2 = **45 mm**
- Ratio = 90 ÷ 30 = **3 : 1**
## Make a gear in Fusion
1. Open **Utilities > Add-Ins > Scripts and Add-Ins**.
2. Find **SpurGear** in the list and press **Run**.
3. Set the standard to **Metric**. Type the module, the number of teeth, the thickness and the hole size.
4. Press **OK**. Fusion makes a new component.
5. The add-in makes a round hole. Sketch a 5.3 mm hexagon in the middle and cut it for our 5 mm hex shaft.
## Put two together
1. Draw one line as long as the center distance.
2. Join one gear to each end with a **Revolute** joint.
3. If the teeth overlap, turn one gear by half a tooth: 180 ÷ its number of teeth, in degrees.
4. Add a **Motion Link** so they turn together.
## For printed gears
- Use module 1 or bigger. Small teeth print badly.
- Print them flat, with 4 or more walls.
- Add 0.1 to 0.2 mm to the center distance so they do not bind.
- Make them at least 8 mm thick.
> Buying a gear? Insert its real CAD instead. Draw your own only when the store does not have the size.`,
"Work out the center distance for a 15 and a 60 tooth gear, module 0.75. Then check it: 28.125 mm.",
"Same module, or they will not fit. Center distance = module x (teeth 1 + teeth 2) ÷ 2."]]],

["cad","cad7",7,"Designing a whole robot","Advanced",[
 ["Start with a layout","I",[],[
  ["Layout sketch","One simple drawing that sets where everything goes before any part is made.","Boxes for wheels, battery, intake and turret.",D(R(50,20,140,100),R(55,25,18,34,1),R(167,25,18,34,1),R(55,81,18,34,1),R(167,81,18,34,1),R(90,55,60,24,1),T(120,71,"battery"))],
  ["Size limit","The biggest box the robot is allowed to start in.","18 x 18 x 18 inches at the start of a match.",D(box3(60,20,120,100),T(100,85,"18 in"))],
  ["Packaging","Fitting everything in without parts fighting for the same space.","Turning a motor sideways to make room for the battery.",D(R(50,25,140,95),R(56,31,60,40,1),R(122,31,62,28,1),R(56,77,128,37,1))],
  ["Mechanism path","The space a moving part sweeps through, plus the path of the game piece.","Shading everywhere the arm can reach.",D(C(80,100,6,1),L(80,100,180,100),L(80,100,130,20),P("M180 100A100 100 0 0 0 130 14"),P("M80 100L180 100A100 100 0 0 0 130 14Z",1))],
  ["Interface","The agreed holes where one group's part bolts to another group's part.","Four M3 holes, 48 mm apart, that never change.",D(R(30,30,70,80,1),R(140,30,70,80),[[88,45],[88,95],[152,45],[152,95]].map(([x,y])=>C(x,y,4)).join(""),A(105,70,135,70))]],
`Good robots are planned from the outside in. Small parts come last.
## The order that works
1. **Read the rules** for size and weight. Draw the starting box first.
2. **Follow the game piece.** Draw its path from the floor to the goal.
3. **Place the big, heavy things:** wheels, battery, hubs, motors.
4. **Draw moving parts at both ends of their travel.** Shade the space between.
5. **Leave room** for wires, tools and hands.
6. **Agree on interfaces.** Write down the bolt holes between groups.
7. Now draw the real parts.
## How to do it in Fusion
1. Make a component called **Layout** and ground it.
2. Draw one top view sketch and one side view sketch. Use plain boxes and circles.
3. Set key numbers in **Modify > Change Parameters**: wheelbase, track width, shaft height.
4. Give each mechanism its own component or file.
5. Use **Project** (P) to pull lines from the layout into each part.
When you change the layout, the parts follow.
## Split the work
| File | Who |
| Robot (main) | CAD lead |
| Drivetrain | Group 1 |
| Intake | Group 2 |
| Launcher or lift | Group 3 |
> Put heavy things low and near the middle. A battery up high can tip the robot.
## Before you cut or print anything
- Does it fit the starting box?
- Can you reach every screw with a tool?
- Can the battery come out in 10 seconds?
- Does the game piece touch something the whole way?`,
"Pick a robot you like from a match video. Draw its layout with only boxes and circles in ten minutes.",
"Rules, game piece path, heavy parts, moving parts, then details."],
 ["Strong and light","A",["structure"],[
  ["Load path","The way a push travels through the robot to the floor.","Hook, slide, frame, wheels.",F("hook","slide","frame","floor")],
  ["Truss","A pattern of triangles that stays stiff with little material.","Triangle holes cut in a side plate.",D(L(30,110,210,110),L(50,30,190,30),P("M30 110L50 30L85 110L120 30L155 110L190 30L210 110"))],
  ["Rib","A thin wall that stops a flat part from bending.","A triangle between the two sides of an L bracket.",D(P("M60 20H75V100H180V115H60Z",1),P("M75 45L140 100H75Z"))],
  ["Safety factor","How many times stronger a part is than it needs to be.","A hook that holds 450 N when it needs 150 N has 3.",D(R(50,85,40,30,1),R(140,25,40,90,1),T(70,130,"needs"),T(160,130,"holds"),T(210,70,"x 3"))],
  ["Stress test","A computer check that shows where a part will bend or break.","Red near an inside corner means trouble.",D(P("M40 40H70V95H190V115H40Z",1),C(70,95,12),T(120,75,"hot spot"))]],
`Every gram you save lets the robot move faster. But a broken part scores nothing.
## Follow the load
Ask, "If I push here, how does the force get to the floor?" Put material along that path. Remove it everywhere else.
## What makes a part stiff
| Change | What happens |
| Make it 2 times taller in the direction it bends | About 8 times stiffer |
| Make it 2 times wider | 2 times stiffer |
| Make it 2 times longer | About 8 times floppier |
| Add a rib | Much stiffer for a few grams |
So turn plates on edge, keep arms short, and add ribs before you add thickness.
## Cutting holes in a plate
1. Keep 5 mm or more of material around every screw and bearing hole.
2. Draw lines between the holes that carry load. Keep those.
3. Cut triangles or rounded shapes in between. Leave bars at least 5 mm wide.
4. Round every inside corner by 2 mm or more. Sharp corners start cracks.
5. Compare the weight before and after with **Inspect > Properties**.
Our **TrussForge** add-in can make these patterns for you.
## Test it on the computer
1. Switch to the **Simulation** workspace and pick **Static Stress**.
2. Set the material.
3. Fix the screw holes. Push on the part where the real force is.
4. Solve. Look for a safety factor of **3 or more** for printed parts.
> A printed part is weaker between layers than the computer thinks. Always test a real one by hand too.
## Good targets
| Part | Safety factor |
| Cover or wire clip | 1.5 |
| Bracket or side plate | 3 |
| Anything that holds the robot off the floor | 4 or more |`,
"Take the Side plate practice part. Remove 20% of its weight and keep every screw hole. Write down both weights.",
"Short, tall and ribbed beats thick. Aim for 3 times stronger than you need."],
 ["Flat parts: laser, router and metal","A",["structure"],[
  ["DXF","A flat outline file that cutting machines read.","Exporting the plate's top face for the laser cutter.",D(R(50,25,140,90),C(80,50,8),C(160,50,8),C(80,90,8),C(160,90,8),T(120,75,"DXF"))],
  ["Kerf","The thin strip of material a cutter burns or cuts away.","A 0.2 mm wide laser cut makes a hole a little bigger.",D(slab(30,60,82,24),slab(126,60,84,24),L(119,20,119,120,1),T(119,135,"0.2 mm"))],
  ["Tab and slot","A bump on one plate that fits a hole in another, so they line up.","Box sides that click together before you add screws.",D(P("M30 70H80V50H110V70H160V90H30Z",1),R(180,50,30,40),A(150,40,178,52))],
  ["Bend allowance","Extra length needed because metal stretches when it is folded.","A sheet metal tool working out the flat size.",D(P("M40 40H120V110",0),P("M40 50H110V110"),P("M160 110H220",0),T(80,30,"fold"),T(190,100,"flat"))],
  ["Tool diameter","How wide the spinning cutter is. Inside corners cannot be sharper than half of it.","A 4 mm bit leaves 2 mm round corners.",D(R(40,25,160,90),C(62,47,20,1),T(140,75,"4 mm bit"))]],
`Printing is not the only way. Flat plates are faster to cut, and often stronger.
## Choose how to make it
| Way | Good for | Watch out |
| 3D print | Odd shapes, small parts | Weak between layers, slow when big |
| Laser cut | Wood and acrylic plates | **Never laser polycarbonate or PVC.** They make bad fumes |
| CNC router | Polycarbonate and aluminum plates | Round inside corners, clamps needed |
| Sheet metal | Brackets with folds | Minimum bend size |
| Store parts | Channel, shafts, gears | Fixed sizes |
## Design a plate for cutting
1. Draw everything in **one** sketch. Same thickness everywhere.
2. Keep holes at least one thickness away from the edge.
3. Round inside corners to more than half the cutter size.
4. Add tabs and slots so plates line up by themselves.
5. Label left and right parts with a small notch.
## Send it out
1. In the browser, right click the sketch and pick **Save As DXF**. Or make a sketch on the finished face, project the edges and save that.
2. Check the units. Measure one known size in the file.
3. Tell the shop the material, the thickness and how many.
> Fit matters. Cut one small test piece with your slot and hole sizes before the full plate.
## Which plastic or metal?
See [Choosing a material](#lesson-build8-0).`,
"Export the Motor plate practice part as a DXF. Open it again in Fusion and measure the big hole.",
"One flat sketch, rounded inside corners, a test piece first. Never laser cut polycarbonate or PVC."]]],

/* ================= BUILD ================= */
["build","build8",3,"Materials and forces","Intermediate",[
 ["Choosing a material","B",["structure"],[
  ["Aluminum","A light metal that is stiff and easy to drill.","The channel our frame is made from.",D(P("M50 40L80 25H200L170 40ZM50 40H170V110H50Z",1),C(80,75,8),C(110,75,8),C(140,75,8))],
  ["Polycarbonate","A clear plastic that bends instead of cracking.","A side panel that survives a hard hit.",D(R(60,20,14,100),P("M150 20Q190 70 150 120L164 120Q206 70 164 20Z",1),A(90,70,130,70))],
  ["Acetal","A slippery white or black plastic, also called Delrin. Good for sliding and gears.","Blocks that slide along a rail.",D(R(30,85,180,16),R(80,55,60,30,1),A(150,70,205,70))],
  ["TPU","A rubbery 3D printing plastic.","A soft bumper or a grippy wheel tread.",D(P("M60 40Q60 100 120 100Q180 100 180 40",0),P("M75 40Q75 86 120 86Q165 86 165 40",0),T(120,65,"bends"))],
  ["Carbon fiber","Very stiff and light sheets or tubes.","A long arm that hardly bends.",D(R(25,60,190,18,1),[40,60,80,100,120,140,160,180,200].map(x=>L(x-8,78,x+8,60)).join(""))]],
`The best material depends on the job. Ask three questions: Does it need to be stiff? Will it get hit? Does it slide?
## Quick guide
| Material | Stiff | Survives hits | Easy to make | Use it for |
| Aluminum | High | Bends, then stays bent | Drill, saw, CNC | Frames, shafts |
| Steel | Very high | Yes | Hard | Shafts, screws |
| Polycarbonate | Low | **Best** | Drill, router, bend | Side panels, ramps, guards |
| Acrylic | Medium | **Cracks** | Laser | Signs, not load bearing parts |
| PETG print | Medium | Good | Printer | Brackets, spacers |
| PLA print | Medium | Snaps, softens in heat | Easiest print | Quick tests |
| Acetal | Medium | Good | Router | Sliders, gears |
| TPU print | Soft | Great | Slow print | Bumpers, grips |
| Carbon fiber | Very high | Splinters | Special tools | Long, light arms |
## Rules of thumb
- Put polycarbonate where robots crash into you.
- Never use acrylic for a part that holds weight. It breaks into sharp pieces.
- PLA left in a hot car can sag. Use PETG for the robot.
- Two different metals or plastics slide better than two of the same.
> Carbon fiber dust is bad to breathe. Only cut or sand it wet, outside or with a vacuum, wearing a mask, gloves and glasses, and with a mentor.
## Check the rules
The game manual lists what you may not use. Look at the robot rules before you buy something new.`,
"Find five parts on the robot. Name each material and say why it was picked, or what would be better.",
"Aluminum for stiff, polycarbonate for hits, PETG for shapes, acetal for sliding."],
 ["Forces in a robot","I",["arm"],[
  ["Tension","A pull that tries to stretch something.","The string that lifts a slide.",D(A(90,70,30,70),A(150,70,210,70),R(90,60,60,20,1))],
  ["Compression force","A push that tries to squash something.","A standoff between two plates.",D(A(30,70,86,70),A(210,70,154,70),R(90,55,60,30,1))],
  ["Bending","One side stretches while the other side squeezes.","A long arm with a heavy claw.",D(P("M30 60Q120 100 210 60L210 75Q120 116 30 75Z",1),A(120,25,120,72))],
  ["Shear","Two forces sliding past each other, like scissors.","A screw between two plates that pull apart.",D(slab(30,45,120,22),slab(90,70,120,22),R(113,38,14,62),A(28,56,8,56),A(212,81,234,81))],
  ["Cantilever","A part held at only one end.","A wheel on a shaft with one bearing.",D(R(30,30,20,90,1),R(50,65,140,14,1),A(182,25,182,60))]],
`Parts break in only a few ways. If you can name the force, you know the fix.
## Name it, then fix it
| Force | Looks like | Fix |
| Tension | A string or bolt being pulled | Thicker line, more screws |
| Compression | A tall post being pushed down | Shorter or fatter post |
| Bending | An arm sagging | Shorter, taller shape, or a second support |
| Shear | A screw being cut sideways | More screws, screw threads kept out of the joint |
| Twisting | A frame turning like a wet towel | Triangles or a closed box |
## Hold it at both ends
A shaft held at one end bends much more than one held at both ends. Give every wheel, roller and gear shaft **two** supports, with the load between them.
## Triangles do not fold
Push on the corner of a square made of four bars. It folds flat. Add one bar across it and it cannot.
## Printed parts have a grain
Think of a printed part like wood. It is strong along the layers and weak between them. Turn it on the plate so the force runs **along** the layers.
> Listen to the robot. Creaks and clicks come from something that is moving when it should not.
## Find the weak spot by hand
1. Turn the power off.
2. Push and twist each mechanism about as hard as a robot hit.
3. Watch for the first thing that moves. Fix that one.
4. Do it again. The next weak spot will show up.`,
"Push on the corner of your robot's frame. Name the force in each part that moves.",
"Name the force first. Two supports, short arms and triangles fix most problems."]]],

/* ================= MECH ================= */
["mech","mech5",4,"Climbing and one-way parts","Advanced",[
 ["How robots climb","I",["climb"],[
  ["Climb hook","The part that grabs the bar and holds the robot.","Two printed hooks joined by a crossbar.",D(L(20,40,220,40),P("M120 120V50Q120 22 140 22Q160 22 160 46"),C(140,40,8,1))],
  ["Winch","A motor and spool that winds in string to pull something.","Pulling the hooks down so the robot goes up.",D(C(80,85,28),C(80,85,16,1),L(96,85,200,20),A(150,48,190,26))],
  ["Reach","How high the hook can get before you climb.","Slides that lift the hook 5 cm above the bar.",D(L(30,30,210,30),BOT(100,88),L(122,88,122,24),A(140,88,140,28))],
  ["Climb level","How far off the floor the rules want you. Higher usually earns more points.","Hanging from the second bar instead of the first.",D(L(40,100,200,100),L(40,60,200,60),L(40,20,200,20),T(215,104,"1"),T(215,64,"2"),T(215,24,"3"))],
  ["Two-point hang","Holding on in two places so the robot cannot swing or tip.","One hook on each side of the center of mass.",D(L(30,25,210,25),L(85,25,85,70),L(155,25,155,70),R(70,70,100,36,1),C(120,88,4,1))]],
`Not every game has climbing, but it comes back often. In INTO THE DEEP (2024-25), a level 1 ascent was worth 3 points, level 2 was 15 and level 3 was 30. That is a lot for the last few seconds.
## Every climb has five steps
1. **Reach:** get the hook above the bar.
2. **Hook:** drive in and lower it on.
3. **Pull:** wind in and lift the whole robot.
4. **Hold:** stay up when the motors turn off.
5. **Release:** come down safely after the match.
Watch all five in the model above.
## Ways to do it
| Type | How it works | Good | Hard |
| Slides pull down | The lift you already have pulls itself down on the bar | One mechanism, two jobs | Slides must take the whole weight |
| Winch and hook | A light arm places the hook. A strong winch pulls | Strong and simple | Needs its own motor or a shifter |
| Arm that folds | A strong arm swings down on the bar | Fast | Very high torque |
| Screw jack | A long threaded rod pushes the robot up | Holds itself | Slow |
## Climbing more than one level
You need to hold on with one set of hooks while another set lets go and reaches higher.
1. Main hooks pull the robot up to bar 1.
2. A second set of small spring hooks clicks over bar 1 and holds.
3. The main hooks let go, reach for bar 2 and pull again.
> Hang above the center of mass. If the hooks are too far forward, the robot swings and hits the bar.
## When is it worth it?
Count the points per second. If climbing takes 15 seconds, what could you score in 15 seconds instead? Then think about how often it works.`,
"Watch a level 3 ascent from the 2024-25 season. Write down what the robot did for each of the five steps.",
"Reach, hook, pull, hold, release. Plan the hold before anything else."],
 ["Parts that turn only one way","I",["ratchet","oneway","worm"],[
  ["Ratchet","A wheel with slanted teeth that can turn one way but not the other.","The clicking wheel inside a zip tie or a socket wrench.",D(P("M"+Array.from({length:12},(_,i)=>{const a=i*Math.PI/6,b=(i+1)*Math.PI/6;return `${(120+34*Math.cos(a)).toFixed(1)} ${(75+34*Math.sin(a)).toFixed(1)}L${(120+48*Math.cos(b)).toFixed(1)} ${(75+48*Math.sin(b)).toFixed(1)}`}).join("L")+"Z",1),C(120,75,8))],
  ["Pawl","The small arm that drops into the teeth and blocks them.","A printed finger held down by a rubber band.",D(P("M40 45L55 32L150 60L146 72L50 58Z",1),C(56,46,4),P("M146 72L150 100L180 88L184 116"))],
  ["One-way bearing","A bearing that grips the shaft in one direction and spins freely in the other.","A pull start on a lawn mower.",D(C(120,70,48),C(120,70,24,1),[0,1,2,3,4,5].map(i=>C(120+36*Math.cos(i*1.047),70+36*Math.sin(i*1.047),8)).join(""))],
  ["Self-locking","A drive that cannot be pushed backward from the output side.","A worm gear that stays put when the motor stops.",D(R(40,85,160,20,1),[50,70,90,110,130,150,170,190].map(x=>L(x-6,105,x+6,85)).join(""),G(120,48,26,12))],
  ["Release","The way you let the load down on purpose.","A servo that lifts the finger out of the teeth.",D(P("M50 80L150 50L148 40L46 70Z",1),A(150,95,150,58),T(170,110,"lift"))]],
`When the match ends, power goes off. A plain motor then lets go and the robot drops. You need something that holds without power.
## Ways to hold a load
| Way | How it holds | Can it back up? | Best for |
| Motor brake mode | Shorts the motor so it resists | Creeps down slowly | Light loads only |
| Ratchet and pawl | A tooth hits a finger | Only if you lift the pawl | Climbing |
| One-way bearing | Rollers jam between two rings | Never, on its own | Freewheels, feeding one way |
| Worm gear | Teeth slide, so the wheel cannot push the worm | Yes, with the motor | Arms and slow lifts |
| Hard stop or latch | Sits on a solid block | When you open it | End positions |
## How a ratchet works
1. The motor turns the wheel. The gentle slope of each tooth lifts the pawl.
2. The pawl snaps into the next gap. That is the click.
3. The load tries to turn the wheel back. The steep face hits the pawl and stops.
## Design a ratchet that does not slip
- **Aim the pawl.** Its tip should push straight at its pivot screw, almost along the edge of the wheel.
- **Add a spring or rubber band** so it always drops in.
- **More teeth** means less drop between clicks. **Fewer teeth** are bigger and stronger. 12 to 20 works well.
- **Thick teeth:** 8 mm or more when printed, with 100% infill or 6 walls.
- **Hold the pivot screw at both ends.** It carries the whole load.
Force on the pawl = pull on the string x spool radius ÷ ratchet radius. A bigger ratchet wheel means less force on the tooth.
## How a one-way gear works
Look at the second model. Each roller sits in a pocket that gets narrow at one end.
- Gear turns forward: the rollers roll into the narrow end and jam. The shaft turns too.
- Gear turns back: the rollers roll into the wide end. The gear spins and the shaft stays still.
You can buy these as small **one-way needle bearings**. They need a smooth, hard, round shaft, so use a steel sleeve over a hex shaft.
## Use one motor for two jobs
Put a one-way gear on the shaft. Forward runs the intake. Backward runs something else through a second one-way gear facing the other way.
> Test the hold with a spring scale or a bucket of weights first, never with a person under it.`,
"Find a zip tie. Look closely at the teeth and the tiny finger inside the head. That is a ratchet and pawl.",
"Slope lets it pass, steep face stops it. Always plan how you will release it."],
 ["Making a climber strong enough","A",["climb"],[
  ["Pull force","How hard the string must pull to lift the robot.","A 14 kg robot needs about 137 newtons.",D(BOT(98,85),L(120,85,120,30),A(120,60,120,18),A(120,120,120,138),T(170,50,"137 N"))],
  ["Spool radius","Half the width of the drum, measured to the middle of the string.","15 mm. A smaller one pulls harder.",D(C(120,70,40),C(120,70,4,1),A(120,70,157,70),T(140,60,"r"),L(160,70,160,130))],
  ["Breaking strength","The load that snaps a string or cable.","Buying line rated for 5 times the robot's weight.",D(L(20,70,100,70),L(140,70,220,70),P("M100 70l8 -8l4 12M140 70l-8 8l-4 -12"),A(60,50,20,50),A(180,50,220,50))],
  ["Shock load","A sudden jerk that is much bigger than the steady weight.","The robot drops 2 cm and the string snaps tight.",D(chart(P("M40 100H90V30L110 70L130 64L150 68H210")),T(110,22,"jerk"))],
  ["Climb time","How long the pull takes.","25 cm in 2 seconds.",D(C(120,70,45),L(120,70,120,40),L(120,70,142,82),T(120,135,"2 s"))]],
`Do this math before you print a single hook. It takes five minutes.
## Step by step example
Robot: 14 kg. Spool radius: 15 mm. Lift: 250 mm.
| Step | Math | Answer |
| 1. Weight in newtons | 14 x 9.8 | 137 N |
| 2. Torque at the spool | 137 N x 0.015 m | 2.1 N·m |
| 3. Add extra for friction | 2.1 x 1.3 | 2.7 N·m |
| 4. Motor torque after a 5, 3 and 3 cartridge | 0.105 x 43.7 | 4.6 N·m at stall |
| 5. How hard is it working? | 2.7 ÷ 4.6 | 59% of stall |
Working at more than half of stall is slow and hot. So use **two motors**, or a smaller spool, or both. With two motors it is about 29%, which is good.
Now the speed. The motor turns about 6,000 times a minute with no load.
- Spool speed with no load: 6000 ÷ 43.7 = 137 turns per minute
- With the load (29% of stall): about 137 x 0.71 = 97 turns per minute
- String speed: 97 ÷ 60 x 2 x 3.14 x 15 = **about 150 mm each second**
- Time to lift 250 mm: **less than 2 seconds**
## Strong parts
- **String:** rated for at least 5 times the robot's weight. Knots cut strength about in half.
- **Hooks:** 12 mm thick or more, printed flat on their side, safety factor of 4.
- **Shafts:** a bearing on both sides of the spool.
- **Screws:** at least two per hook, through the full part, with nylock nuts.
- **Frame:** follow the load path from hook to frame. No thin plate in the middle.
## Test in this order
1. Hang the hook alone and pull with a scale.
2. Lift half the robot's weight.
3. Lift the whole robot 5 cm over a soft mat.
4. Turn the power off while it hangs. Wait 30 seconds.
5. Do the full climb 10 times in a row.
> Nobody puts hands under a hanging robot. Put a strong box or two people ready beside it, and keep faces back from tight string.`,
"Weigh your robot. Fill in the five steps with your own numbers.",
"Weight x spool radius = torque. Use less than half of stall, and test the hold with the power off."]]],

["mech","mech6",5,"Picking motors with math","Advanced",[
 ["Force, torque and speed","I",["arm","gears"],[
  ["Lever arm","The distance from the pivot to where the force pushes.","30 cm from the shaft to the claw.",D(C(40,80,7,1),L(40,80,200,80),A(200,40,200,76),A(120,105,42,105),A(120,105,198,105),T(120,125,"30 cm"))],
  ["Newton","The unit for a push or a pull. 1 kg weighs about 10 of them.","A 500 g claw pulls down with about 5.",D(R(95,30,50,40,1),T(120,55,"1 kg"),A(120,72,120,118),T(165,105,"9.8 N"))],
  ["Free speed","How fast a motor spins with nothing attached.","About 6,000 turns a minute for an HD Hex with no gearbox.",D(chart(L(40,30,200,112)),C(40,30,5,1),T(85,28,"no load"))],
  ["Stall torque","The most twist a motor can give, just as it stops turning.","0.105 newton meters for an HD Hex with no gearbox.",D(chart(L(40,30,200,112)),C(200,112,5,1),T(175,95,"stopped"))],
  ["Efficiency","The part of the motor's work that is not lost to rubbing.","A three stage gearbox may lose 10 to 25%.",D(R(40,50,60,40,1),A(100,62,170,62),A(100,80,130,115),T(200,66,"useful"),T(165,125,"lost"))]],
`You do not need hard math to pick a motor. You need three ideas.
## Idea 1: torque is force times distance
**Torque = force x distance from the pivot**
A 0.5 kg claw at the end of a 0.3 m arm:
- Force: 0.5 x 9.8 = 4.9 N
- Torque: 4.9 x 0.3 = **1.5 N·m** when the arm is level
The arm itself weighs something too. Count its weight at its middle.
## Idea 2: gears trade speed for torque
| Gear ratio | Speed | Torque |
| 1 : 1 | 6000 rpm | 0.105 N·m |
| 5 : 1 (really 5.23) | about 1150 | about 0.55 |
| 20 : 1 (really 18.9) | about 317 | about 2.0 |
| 60 : 1 (really 54.6) | about 110 | about 5.7 |
Those torque numbers are at stall, before losses.
## Idea 3: do not work at stall
A motor gives the most torque when it is not moving. It also gets the hottest there. Plan to use **a quarter to a half** of stall torque.
| Load, % of stall | What happens |
| 10 to 25% | Fast and cool. Good for drivetrains and flywheels |
| 25 to 50% | Strong. Good for arms and lifts |
| Over 50% | Slow and hot. Add gearing or another motor |
> Speed and torque are on one straight line. At half of stall torque, the motor runs at about half of its free speed.`,
"Measure one arm on your robot. Work out the torque when it is level.",
"Torque = force x distance. Use a quarter to a half of stall."],
 ["Three worked examples","A",["arm","slide","shooter"],[
  ["Reduction","How much the gears slow the motor down in total.","20 : 1 for an arm.",F("motor","20 : 1","arm")],
  ["Duty","How long and how often a motor works.","A flywheel that runs the whole match.",D(chart(P("M40 100H70V40H110V100H140V40H180V100H210")))],
  ["Surface speed","How fast the edge of a wheel moves.","A 100 mm wheel at 2000 turns a minute moves about 10 meters each second.",D(C(110,75,42),C(110,75,5,1),A(110,33,185,33),T(195,55,"10 m/s"))],
  ["Margin","The extra you leave so it still works on a bad day.","Planning for a weak battery and a dirty chain.",D(R(40,60,110,26,1),R(150,60,50,26),T(95,105,"need"),T(175,105,"extra"))],
  ["Trade-off table","A chart that compares choices with numbers side by side.","Three gear ratios, with speed and load for each.",D([0,1,2,3].map(i=>L(40,30+i*28,200,30+i*28)).join(""),[0,1,2,3].map(i=>L(40+i*53.3,30,40+i*53.3,114)).join(""))]],
`Copy these and put in your own numbers.
## Example 1: an arm
Claw and game piece: 0.6 kg at 0.35 m. Arm: 0.3 kg, middle at 0.17 m.
1. Torque: 0.6 x 9.8 x 0.35 + 0.3 x 9.8 x 0.17 = 2.06 + 0.50 = **2.56 N·m**
2. Want 30% of stall, so stall should be 2.56 ÷ 0.3 = **8.5 N·m**
3. Reduction: 8.5 ÷ 0.105 = **81 : 1**
4. Get there with a 5 and a 4 cartridge (18.9) and a 15 to 60 tooth gear pair (4) = **75.6 : 1**. Close enough.
5. Speed: 6000 ÷ 75.6 = 79 rpm free, about 55 rpm with the load. A quarter turn takes about **0.3 seconds**, plus time to speed up and slow down.
## Example 2: a lift
Carriage and piece: 1.2 kg. Spool: 40 mm wide, so radius 20 mm. Continuous string.
1. Force: 1.2 x 9.8 = 11.8 N. Double it for friction = **24 N**
2. Torque: 24 x 0.02 = **0.47 N·m**
3. One 5 and one 3 cartridge = 15.1 : 1. Stall is 0.105 x 15.1 = 1.59 N·m
4. Load: 0.47 ÷ 1.59 = **30%**. Good.
5. Speed: 6000 ÷ 15.1 x 0.7 = 278 rpm. String: 278 ÷ 60 x 3.14 x 40 = **580 mm each second**
## Example 3: a flywheel
You want the wheel edge to move 10 m each second with a 100 mm wheel.
1. Distance around the wheel: 3.14 x 0.1 = 0.314 m
2. Turns needed: 10 ÷ 0.314 = 31.8 each second = **1910 rpm**
3. Reduction: 6000 ÷ 1910 = 3.1. But a motor under load does not reach free speed. Use about **2.5 : 1** and let code hold the speed.
4. Heavier wheels recover better between shots.
## Then test it
Numbers get you close. A quick test on the real robot tells you the truth. Write both numbers in the notebook. Judges like that.`,
"Do example 1 again with a claw that weighs half as much. How much faster can the arm be?",
"Find the load, pick 30% of stall, work out the ratio, then check the speed."]]],

/* ================= WIRE ================= */
["wire","wire3",2,"Finding electrical problems","Intermediate",[
 ["Test it step by step","I",["wiring"],[
  ["Multimeter","A tool that measures voltage and checks if a wire is connected.","Touching the red and black tips to the battery plug.",D(R(80,15,80,110,1),R(92,25,56,28),T(120,45,"12.9"),C(120,85,18),L(120,85,130,72))],
  ["Continuity","Whether electricity can get from one end of a wire to the other.","The meter beeps, so the wire is not broken.",D(C(40,70,6,1),C(200,70,6,1),L(46,70,194,70),T(120,55,"beep"))],
  ["Swap test","Trading one part with a known good one to see if the problem moves.","Moving the motor to another port.",D(R(40,30,50,30,1),R(150,30,50,30),R(40,85,50,30),R(150,85,50,30,1),A(92,60,148,86),A(148,60,92,86))],
  ["Intermittent fault","A problem that comes and goes.","The camera drops out only when the robot turns.",D(P("M20 70H70M85 70H130M150 70H165M185 70H220"),T(120,110,"on, off, on"))],
  ["Known good part","A spare you have already tested, kept for checking others.","A labeled motor cable in the pit box.",D(R(70,40,100,60,1),YES(120,72))]],
`Do not guess and swap everything. Good fixers split the problem in half, again and again.
## The five step method
1. **See it.** Make the problem happen while you watch. Write down exactly what you did.
2. **Split it.** Is it power, wiring, the part, or code?
3. **Swap one thing.** Move the motor cable to a port that works.
4. **Did the problem move?** If it followed the motor, the motor or cable is bad. If it stayed, look at the port or code.
5. **Fix it, then test it ten times.** Shake the wires while it runs.
## Using a multimeter
| Check | Dial | Good result |
| Battery | DC volts, 20 V | About 13 V after charging. Under 12 V, charge it |
| Wire or fuse | Beep symbol, power off | Beeps |
| Short circuit | Beep symbol, battery unplugged | **No** beep between red and black |
| Sensor power | DC volts, 20 V | About 3.3 V on I2C and encoder ports |
## What the clues mean
| Clue | Look at |
| Everything is off | Battery, main switch, fuse |
| One motor is dead | Its cable, then its port, then its name in the code |
| Motor spins, encoder reads 0 | The small 4 wire cable |
| Only drops out when moving | Loose plug or stretched wire |
| Everything restarts at full power | Weak battery or loose power plug |
| Works on the bench, not in a match | Heat, shaking or battery |
> Unplug the battery before you move a plug. Never put meter tips across the battery with the dial on amps.
## Keep a log
The Driver Station and Control Hub save a log. After a bad match, download it before you turn the robot off for long. Search for "disconnect", "voltage" and the name of the device.`,
"Have a teammate unplug one thing while you look away. Find it using only the five steps.",
"See it, split it, swap one thing. If the problem moves, you found the part."],
 ["Power budget","A",["hubs"],[
  ["Current draw","How much electricity a part is using right now.","A stalled motor pulls about 8.5 amps.",D(BAT(25,57),A(85,70,150,70),G(180,70,26,10),T(118,58,"8.5 A"))],
  ["Voltage sag","The battery's voltage drops while a lot of current flows.","12.6 falls to 9 when all wheels start at once.",D(chart(P("M40 40H80L90 85H130L140 45H210")),T(110,102,"sag"))],
  ["Brownout","The voltage gets so low that the hub turns off or restarts.","The robot freezes in a pushing match.",D(chart(P("M40 40H80L110 110H150"),L(40,95,210,95,1)),T(185,88,"too low"))],
  ["Current limit","Code that turns a motor down when it pulls too much.","Stopping the claw when it squeezes hard enough.",D(chart(P("M40 100L100 50H210"),L(40,48,210,48,1)),T(170,38,"limit"))],
  ["Static shock","A tiny spark that can confuse or damage electronics.","The robot disconnects after driving on dry foam tiles.",D(P("M110 20L85 75H115L95 125L155 60H122L145 20Z",1))]],
`A 12 V battery can only give so much at once. Spend it well.
## Add it up
| Part | About how much |
| HD Hex motor, light load | 1 to 2 A |
| HD Hex motor, working hard | 4 to 5 A |
| HD Hex motor, stalled | 8.5 A |
| Smart servo, moving | under 1 A |
| Smart servo, stuck | about 2 A |
| Hubs, camera, sensors | about 1 A |
Eight motors all stalled would want about 68 A. The main fuse is 20 A. It can handle a short burst, but not for long.
## Signs you are over budget
- Lights dim when you start driving.
- The flywheel slows down when you drive.
- The robot restarts in a pushing match.
- Auto works on a fresh battery and misses on an old one.
## Fixes, best first
1. **Fresh battery every match.** Label them and test them.
2. **Fix friction.** Spin each wheel by hand. A tight chain wastes power all match.
3. **Gear for less load.** A motor at 25% of stall uses about a quarter of the stall current.
4. **Do not start everything at once.** Spin up the flywheel before you drive.
5. **Limit current in code.**
\`\`\`
if (claw.getCurrent(CurrentUnit.AMPS) > 4) claw.setPower(0.1);
\`\`\`
6. **Correct for voltage** so auto drives the same on any battery.
\`\`\`
double fix = 12.5 / voltageSensor.getVoltage();
motor.setPower(power * fix);
\`\`\`
## Stop static
- Bolt the hubs to plastic, not straight to the metal frame.
- Use the grounding strap the rules allow. Check the manual first.
- Keep wires away from bare metal edges.
- Spray for foam tiles is up to the event, so do not count on it.
> Reading motor current takes time. Read it a few times a second, not every loop on every motor.`,
"Show battery voltage in telemetry. Drive hard for 30 seconds and write down the lowest number.",
"Fresh battery, low friction, and do not start everything at once."]]],

/* ================= CODE ================= */
["code","code9",2,"Java for robots","Beginner",[
 ["Values and decisions","B",[],[
  ["Data type","What kind of value a variable holds.","double for 0.75, int for 12, boolean for true.","int balls = 3;\ndouble power = 0.75;\nboolean hasBall = true;\nString name = \"frontLeft\";"],
  ["Constant","A value with a name that never changes while the code runs.","The arm's up position, written once at the top.","static final int ARM_UP = 1450;\n\narm.setTargetPosition(ARM_UP);"],
  ["Comparison","A question with a true or false answer.","Is the distance less than 5?","if (distance < 5) {\n  intake.setPower(0);\n}"],
  ["And, or, not","Words that join true or false questions. In Java: &&, || and !","Shoot only if ready and the button is held.","if (atSpeed && gamepad1.a) shoot();\nif (left || right) turn();\nif (!hasBall) intakeOn();"],
  ["Array","A numbered list of values. The first one is number 0.","All four drive motors in one list.","DcMotor[] wheels = {fl, fr, bl, br};\nfor (DcMotor m : wheels) {\n  m.setPower(0);\n}"]],
`Java is the language we write robot code in. You only need a small part of it.
## Four kinds of values
| Type | Holds | Example |
| int | Whole numbers | 1450 |
| double | Numbers with a decimal point | 0.75 |
| boolean | true or false | true |
| String | Words | "frontLeft" |
## Dividing whole numbers is a trap
\`\`\`
double a = 1 / 2;     // 0.0  (whole number math)
double b = 1.0 / 2;   // 0.5
\`\`\`
Put a decimal point in at least one of the numbers.
## Making choices
\`\`\`
if (gamepad1.right_trigger > 0.2) {
  intake.setPower(1);
} else if (gamepad1.left_trigger > 0.2) {
  intake.setPower(-1);
} else {
  intake.setPower(0);
}
\`\`\`
Java checks from the top and does the **first** one that is true. Always end with an else that stops the motor.
## One = or two?
| Sign | Means |
| = | Put this value in |
| == | Are they the same? |
| != | Are they different? |
For words, use name.equals("red"), not ==.
> Never write a number twice. If 1450 shows up in three places, make it a constant. Then you only fix it once.`,
"Write an if and else that turns a motor on when a distance is under 10 cm and off when it is not.",
"Pick the right type, name your numbers, and end each if with a safe else."],
 ["Methods and classes","I",[],[
  ["Method call","Running a named block of code.","Typing intakeOn(); instead of three lines.","void intakeOn() {\n  roller.setPower(1);\n  gate.setPosition(0.2);\n}\n\nintakeOn();"],
  ["Parameter","A value you hand to a block of code when you run it.","The 24 in driveInches(24).","void driveInches(double inches) {\n  int ticks = (int)(inches * TICKS_PER_INCH);\n  ...\n}"],
  ["Return value","The answer a block of code gives back.","A block that gives you the robot's heading.","double heading() {\n  return imu.getRobotYawPitchRollAngles()\n    .getYaw(AngleUnit.DEGREES);\n}"],
  ["Class","A blueprint that keeps related values and code together.","One file named Lift with everything about the lift.","public class Lift {\n  private DcMotorEx motor;\n  public Lift(HardwareMap map) {\n    motor = map.get(DcMotorEx.class, \"lift\");\n  }\n}"],
  ["Object","One real thing made from a blueprint.","The lift you use in your OpMode.","Lift lift = new Lift(hardwareMap);\nlift.goTo(Lift.HIGH);"]],
`When one file gets longer than about 200 lines, it is hard to fix. Split it up.
## One class for each mechanism
\`\`\`
public class Lift {
  public static final int LOW = 0, HIGH = 1450;
  private final DcMotorEx motor;

  public Lift(HardwareMap map) {
    motor = map.get(DcMotorEx.class, "lift");
    motor.setMode(DcMotor.RunMode.STOP_AND_RESET_ENCODER);
    motor.setZeroPowerBehavior(DcMotor.ZeroPowerBehavior.BRAKE);
  }
  public void goTo(int ticks) {
    motor.setTargetPosition(ticks);
    motor.setMode(DcMotor.RunMode.RUN_TO_POSITION);
    motor.setPower(1);
  }
  public boolean ready() {
    return Math.abs(motor.getCurrentPosition() - motor.getTargetPosition()) < 20;
  }
}
\`\`\`
Now TeleOp and auto are short, and they use the same tested code:
\`\`\`
Lift lift = new Lift(hardwareMap);
waitForStart();
while (opModeIsActive()) {
  if (gamepad2.y) lift.goTo(Lift.HIGH);
  if (gamepad2.a) lift.goTo(Lift.LOW);
  telemetry.addData("lift ready", lift.ready());
  telemetry.update();
}
\`\`\`
## Good names
| Hard to read | Easy to read |
| m1 | liftMotor |
| go() | goToHighBasket() |
| x2 | targetInches |
## public or private?
- **private:** only this class can touch it. Use it for motors.
- **public:** everyone can use it. Use it for actions like goTo.
> A method should do one thing. If its name needs the word "and", split it.`,
"Take one mechanism in your TeleOp and move its code into its own class. Nothing on the robot should change.",
"One class for each mechanism. TeleOp and auto share it."]]],

["code","code10",4,"Smarter TeleOp","Advanced",[
 ["Field-centric driving","I",["mecanum"],[
  ["Field-centric","Pushing the stick away from you always moves the robot away from you.","The robot faces left, you push up, and it still goes away from you.",D(R(40,15,160,110),P("M120 80L105 95H135Z",1),A(120,72,120,28),MAN(215,85))],
  ["Robot-centric","Pushing the stick up always moves the robot toward its own front.","It faces you, so pushing up makes it come at you.",D(R(98,50,44,34,1),P("M142 58L156 67L142 76Z",1),A(160,67,205,67))],
  ["Yaw","Which way the robot is turned, as an angle.","0 degrees facing away, 90 degrees after turning left.",D(C(120,75,42),L(120,75,120,30),L(120,75,82,55),P("M120 50A25 25 0 0 0 98 63"),T(96,40,"yaw"))],
  ["Reset heading","Telling the robot that the way it faces now is forward.","Pressing Options after someone bumps the robot.",D(C(120,75,40),A(120,75,120,38),T(120,132,"now = 0°"))],
  ["Hub orientation","Telling the code how the Control Hub is mounted.","Logo facing up, USB ports facing forward.","new RevHubOrientationOnRobot(\n  LogoFacingDirection.UP,\n  UsbFacingDirection.FORWARD)"]],
`With field-centric driving, the driver never has to think about which way the robot faces. Most drivers score faster after a day of practice.
## How it works
1. Read the robot's heading from the IMU.
2. Turn the stick direction by the same angle, the other way.
3. Drive like normal.
## Set up the IMU (once, in init)
\`\`\`
imu = hardwareMap.get(IMU.class, "imu");
imu.initialize(new IMU.Parameters(new RevHubOrientationOnRobot(
    RevHubOrientationOnRobot.LogoFacingDirection.UP,
    RevHubOrientationOnRobot.UsbFacingDirection.FORWARD)));
\`\`\`
## In the loop
\`\`\`
double y  = -gamepad1.left_stick_y;
double x  =  gamepad1.left_stick_x;
double rx =  gamepad1.right_stick_x;

if (gamepad1.options) imu.resetYaw();
double h = imu.getRobotYawPitchRollAngles().getYaw(AngleUnit.RADIANS);

double rotX = x * Math.cos(-h) - y * Math.sin(-h);
double rotY = x * Math.sin(-h) + y * Math.cos(-h);
rotX *= 1.1;   // strafing is weaker, so help it a little

double max = Math.max(Math.abs(rotY) + Math.abs(rotX) + Math.abs(rx), 1);
fl.setPower((rotY + rotX + rx) / max);
bl.setPower((rotY - rotX + rx) / max);
fr.setPower((rotY - rotX - rx) / max);
br.setPower((rotY + rotX - rx) / max);
\`\`\`
## If it drives strangely
| Problem | Check |
| Only right at the start, wrong after turning | Hub orientation does not match the robot |
| Turning makes it spiral | cos and sin signs, or the minus on h |
| Off by a fixed angle | Reset heading while facing away from you |
| Slowly gets worse | Normal gyro drift. Reset between cycles |
> Keep a button that switches back to robot-centric. If the IMU ever fails in a match, you can still drive.`,
"Drive a square around a cone without turning the robot. Then do it while the robot spins slowly.",
"Turn the sticks by the robot's heading. Always have a reset button and a backup mode."],
 ["Lifts, arms and flywheels","A",["arm","slide","shooter"],[
  ["Gravity feedforward","A small extra power that holds a load up before any error happens.","0.12 power so the lift does not sink.","double hold = 0.12;\nmotor.setPower(pid + hold);"],
  ["Velocity control","Holding a set speed instead of a set power.","Keeping the flywheel at 2,000 ticks a second.","flywheel.setVelocityPIDFCoefficients(p, i, d, f);\nflywheel.setVelocity(2000);"],
  ["Soft limit","A stop in code that comes before the real, hard stop.","The lift will not go above 2,900 ticks.","target = Range.clip(target, 0, 2900);"],
  ["Homing","Moving to a known spot to find zero.","Lowering the lift until it touches a switch, then resetting the encoder.","while (!limit.isPressed()) lift.setPower(-0.3);\nlift.setMode(STOP_AND_RESET_ENCODER);"],
  ["Ready check","Making sure a mechanism is where it should be before the next step.","Shoot only when the wheel is within 40 ticks a second.","boolean ready =\n  Math.abs(target - flywheel.getVelocity()) < 40;"]],
`Good mechanism code has three jobs: get there fast, stay there, and never break itself.
## A lift
\`\`\`
double error = target - lift.getCurrentPosition();
double power = kP * error + kG;            // kG holds it up
if (target < 20 && error > -30) power = 0; // rest at the bottom
lift.setPower(Range.clip(power, -0.7, 1));
\`\`\`
Tune it in this order:
1. Set kP to 0. Raise **kG** until the lift just stays where you put it.
2. Raise **kP** until it moves fast, then lower it if it bounces.
3. Add **kD** only if it still bounces.
## An arm
Gravity pulls hardest when the arm is level, so the extra power must change with the angle.
\`\`\`
double angle = ticksToRadians(arm.getCurrentPosition()); // 0 = level
double power = kP * error + kCos * Math.cos(angle);
\`\`\`
## A flywheel
Use speed, not power. As the battery gets weaker, the hub adds power by itself.
1. Start with P, I and D at 0. Raise **F** until the real speed is close to the target.
2. Raise **P** until it recovers fast after each shot.
\`\`\`
if (Math.abs(target - wheel.getVelocity()) < 40) feed();
\`\`\`
## Protect the robot
- **Soft limits** on every arm and lift.
- **Timeouts:** if it is not there in 2 seconds, stop and show a message.
- **Homing** at the start of auto, so zero is always right.
- **Current check:** if the current is high and it is not moving, it is stuck.
> Test new mechanism code at half power, with a hand near the stop button and nobody near the arm.`,
"Turn off the lift's holding power and time how long it takes to sink. Add kG and time it again.",
"kG or kCos holds it, kP moves it, soft limits save it."],
 ["Finding bugs faster","A",[],[
  ["Log","A saved list of what the robot did, with times.","Seeing that the sensor read 0 at 12.4 seconds.","RobotLog.dd(\"Lift\", \"pos=%d target=%d\", pos, target);"],
  ["Loop time","How long one trip through the loop takes.","18 milliseconds, or about 55 trips each second.","double ms = timer.milliseconds();\ntimer.reset();\ntelemetry.addData(\"loop ms\", ms);"],
  ["Test OpMode","A tiny program that checks one part only.","One that spins each motor in turn and shows its name.","if (gamepad1.a) fl.setPower(0.3);\nelse fl.setPower(0);"],
  ["Null error","A crash because something was never set up.","Using a motor before hardwareMap.get.","java.lang.NullPointerException\n  at Lift.goTo(Lift.java:24)"],
  ["Code review","A teammate reads your change before it goes on the robot.","Catching a missing minus sign.",F("write","review","test","commit")]],
`Coders spend more time finding bugs than writing code. These habits cut that time in half.
## Read the crash
\`\`\`
java.lang.NullPointerException: Attempt to invoke 'setPower' on a null object
    at org.firstinspires.ftc.teamcode.Lift.goTo(Lift.java:24)
    at org.firstinspires.ftc.teamcode.Main.runOpMode(Main.java:51)
\`\`\`
Read it from the top: **what** went wrong, then the first line with **teamcode** in it. Here, look at line 24 of Lift.java.
## Shrink the problem
1. Can you make it happen every time?
2. Turn off half of the code. Is it still broken?
3. Keep the half that is broken. Do it again.
## Write a hardware test
Make one OpMode called **Test Everything**. Each button runs one motor or servo at low power, and telemetry shows every sensor. Run it before every event. It finds loose cables in two minutes.
## Keep the loop fast
A slow loop makes PID shaky. Aim for under 20 ms.
- Turn on **bulk reads**: one message gets every encoder.
\`\`\`
for (LynxModule hub : hardwareMap.getAll(LynxModule.class))
  hub.setBulkCachingMode(LynxModule.BulkCachingMode.AUTO);
\`\`\`
- Do not read I2C sensors more often than you need.
- Never use sleep() in TeleOp.
## Work as a team
- One branch for each change. Merge it only after it works on the robot.
- Write what you changed: "Lift: add soft limit at 2900".
- Before an event, tag the version that works.
> Change one thing, test, write it down. Changing three things at once tells you nothing.`,
"Add loop time to your telemetry. Turn on bulk reads and compare the two numbers.",
"Read the first teamcode line of a crash, cut the problem in half, and change one thing at a time."]]],

/* ================= COMP ================= */
["comp","comp3",2,"Reading a new game","Intermediate",[
 ["Kickoff day","I",["field"],[
  ["Game analysis","Working out how points are scored before you design anything.","A table of every way to score and how long each takes.",D([0,1,2,3].map(i=>L(30,25+i*28,210,25+i*28)).join(""),L(120,25,120,109),L(30,25,30,109),L(210,25,210,109),T(75,43,"action"),T(165,43,"points"))],
  ["Cycle time","How long it takes to get a piece, score it and come back.","9 seconds for one trip.",D(P("M60 100A55 45 0 1 1 180 100"),A(176,88,181,102),R(45,100,30,18,1),R(165,100,30,18,1),T(120,60,"9 s"))],
  ["Priority list","What the robot must do, in order of importance.","1. Drive well. 2. Score low. 3. Climb.",D([0,1,2].map(i=>C(60,35+i*35,11)+T(60,39+i*35,i+1)+L(85,35+i*35,190-i*20,35+i*35)).join(""))],
  ["Robot type","A simple idea of what kind of robot fits the plan.","A fast short robot that only scores low.",D(BOT(30,70),BOT(140,40),L(162,40,162,15))],
  ["Constraint list","The rules and limits you cannot change.","Size, weight, eight motors, and the money you have.",D(R(70,15,100,110),[35,55,75,95].map(y=>R(80,y-6,10,10)+L(98,y,160,y)).join(""))]],
`The first weekend decides a lot. Spend it reading and thinking, not building.
## Day 1: read
1. Everyone watches the game video twice.
2. Split up the manual. Each person reads one section and explains it to the group.
3. Make a list of **every** way to score, with points.
4. Make a list of every penalty and limit.
## Day 1: count
| Action | Points | Seconds | Points per second | How hard, 1 to 5 |
| Tip a hive | 20 | ? | ? | ? |
| Park | 5 | 3 | 1.7 | 1 |
Walk through each action on a taped floor. Use a stopwatch and pretend to be the robot. It is silly, and it works.
## Day 2: decide
- What do the best alliances need? What can you do that others cannot?
- Write a priority list. The top three get built first.
- **Must have, nice to have, not this year.** Put every idea in one box.
## Pick one robot type
| Type | Good | Risk |
| Does one thing very well | Easy to build, reliable | Needs the right partner |
| Does everything | Flexible | Often does nothing well |
| Fast and simple | Lots of driver practice time | Lower top score |
> Most teams do better with a simple robot finished early than with a complex one finished late.
## Read the Q&A
Teams ask questions and FIRST answers them all season. Team Updates change the manual. Give one person the job of checking every week.`,
"Take this season's game. Fill in the points per second table for five actions.",
"Read, count points per second, then choose. Must have, nice to have, not this year."],
 ["Using scouting data","A",[],[
  ["Average","Add the scores and divide by how many there are.","12, 18 and 15 give 15.",D(chart([60,95,130].map((x,i)=>R(x,[70,40,55][i],24,115-[70,40,55][i],1)).join(""),L(40,55,200,55,1)))],
  ["Consistency","How close the scores are to each other, match after match.","14, 15, 15 beats 0, 15, 30.",D(chart([[60,62],[90,58],[120,60],[150,59],[180,61]].map(([x,y])=>C(x,y,4,1)).join("")))],
  ["Pick list","Teams you want as partners, in order, ready before selection starts.","Ten names on one sheet, best fit first.",D(R(75,12,90,116),[30,48,66,84,102].map((y,i)=>T(90,y+4,i+1)+L(102,y,155,y)).join(""))],
  ["Complement","A partner that is good at what you are not.","You score, they climb.",D(P("M50 45H110V60A12 12 0 0 1 110 84V100H50Z",1),P("M125 45H190V100H125V84A12 12 0 0 0 125 60Z"))],
  ["Opponent plan","What you will do because of who you play against.","Guard the far side because they are fast there.",D(R(40,20,160,100),C(80,45,6,1),C(80,95,6,1),P("M150 40l12 12m0 -12l-12 12M150 88l12 12m0 -12l-12 12"),A(90,48,140,46))]],
`Data is only useful if it changes what you do.
## What to write down for each team, each match
| Item | Why |
| Auto points | Usually the same every match |
| Pieces scored in TeleOp | The biggest difference between teams |
| Endgame result | Yes or no |
| Broke or stopped? | Reliability |
| One short note | Fast, slow, tips over, good defense |
Six people can watch six robots... but there are only four robots in an FTC match. Four scouts and one checker is perfect.
## Turn it into numbers
1. **Average** each column.
2. Also write the **lowest** score. A steady 15 is better in playoffs than a wild 20.
3. Sort the list. Now look at the notes.
A shared Google Sheet does this for you. Use one row for each team in each match.
## Make a pick list
1. Remove robots that break often.
2. Ask: "What do we need?" A great climber? A strong auto on the other side?
3. Rank ten teams by fit, not only by score.
4. Talk to your top three before selection. Ask if your autos can run together without hitting.
> Be kind when you scout. Never write anything you would not show that team.
## Plan each match
Two minutes before you queue, agree on:
- Who starts where in auto
- Who goes to which side
- What to do if one robot stops
- When to start the endgame`,
"Watch three matches of one team online. Write down their average, their lowest score and one weakness.",
"Average, lowest score, then fit. Bring a pick list before selection starts."]]],

/* ================= TEAM ================= */
["team","team4",3,"Running a project","Intermediate",[
 ["Building on time","B",[],[
  ["Milestone","A date when something big must work.","Robot drives by October 15.",D(L(30,80,210,80),[60,120,180].map(x=>P(`M${x} 80V45L${x+22} 54L${x} 63`,1)).join(""),T(120,115,"Oct, Nov, Dec"))],
  ["Task owner","The one person who makes sure a job gets done.","Sam owns the intake, even if five people help.",D(MAN(70,40),A(95,60,140,60),R(148,40,64,40,1),T(180,65,"intake"))],
  ["Scope","How much you have decided to do.","Taking out the second arm so the first one gets finished.",D(R(50,25,140,90),R(65,40,60,60,1),T(158,75,"later"))],
  ["Blocker","Something that stops you from going on.","Waiting for screws that are still in the mail.",D(A(20,70,95,70),R(105,40,14,60,1),L(130,70,215,70,1))],
  ["Task board","A list of jobs in three columns: to do, doing, done.","Sticky notes on the shop wall.",D([30,95,160].map(x=>R(x,20,52,100)).join(""),T(56,35,"to do"),T(121,35,"doing"),T(186,35,"done"),R(36,45,40,16,1),R(101,45,40,16,1),R(166,45,40,16,1),R(36,68,40,16,1))]],
`Most robots are not finished because of time, not skill. Plan it like a game.
## Plan backward from the event
| Weeks before the event | Goal |
| 10 | Game read, plan chosen |
| 8 | Drivetrain drives, prototypes tested |
| 6 | Main mechanism works on the bench |
| 4 | Whole robot built and wired |
| 3 | Auto parks and scores one piece |
| 2 | Only driving practice and small fixes |
| 1 | Nothing new. Pack, clean, rest |
## Run each meeting the same way
1. **First 5 minutes:** each group says what they did, what is next, and what is blocking them.
2. **Work.** One owner for each job. New members pair with someone who knows it.
3. **Last 10 minutes:** clean up, update the board, take photos, write in the notebook.
## Keep the board honest
- A job should fit in one meeting. Split bigger ones.
- "Done" means it was tested, not only built.
- If a job sits in "doing" for three meetings, ask for help.
## When you fall behind
Cut scope, not testing. Look at the priority list and drop the last item. A robot that does two things well beats one that almost does four.
> Order spares early. Shipping can take two weeks in December.`,
"Write your next event at the bottom of a page. Work upward and put a goal on each week.",
"Plan backward, one owner for each job, and stop adding things two weeks before."],
 ["Fixing problems for good","I",[],[
  ["Root cause","The real reason something failed, under the first thing you see.","The chain fell off because the shaft bent, because it had one support.",F("chain off","shaft bent","1 support")],
  ["Five whys","Asking why again and again until you reach the real reason.","Why did it stop? Why was it loose? Why was there no nylock?",D([0,1,2,3,4].map(i=>T(45+i*38,110-i*20,"why?")).join(""),L(25,120,215,20,1))],
  ["Test plan","How you will check something, written before you try it.","20 shots from two spots, count the hits.",D(R(60,15,120,110),T(120,40,"20 shots"),T(120,65,"2 spots"),T(120,90,"count hits"))],
  ["Change log","A dated list of what you changed and why.","Dec 3: moved the intake 4 mm down. Pickup went from 6 to 9 out of 10.",D([30,55,80,105].map(y=>T(55,y+4,"date")+L(80,y,205,y)).join(""),L(75,18,75,122))],
  ["Look back","A short talk after an event about what to keep and what to change.","Three keeps, three changes, one name for each.",D(T(65,30,"keep"),T(175,30,"change"),L(120,15,120,125),[50,75,100].map(y=>L(35,y,95,y)+L(145,y,205,y)).join(""))]],
`Taping it back together gets you through a match. Finding the reason gets you through the season.
## Ask why five times
**The intake stopped working.**
1. Why? The chain came off.
2. Why? The sprockets were not lined up.
3. Why? One sprocket slid on its shaft.
4. Why? The collar was loose.
5. Why? Nobody checks collars before matches.
**Fix for good:** add collars to the pre-match checklist.
## Test like a scientist
1. Write the question: "Does a lower roller pick up better?"
2. Change **one** thing.
3. Do at least 10 tries each way.
4. Write the numbers in a table.
5. Decide, and say why.
| Roller height | Picked up out of 10 |
| 60 mm | 6 |
| 56 mm | 9 |
| 52 mm | 7 |
That small table is perfect for the portfolio.
## Look back after every event
Spend 20 minutes within two days, while you still remember.
- **Keep:** three things that worked.
- **Change:** three things that did not.
- **Do:** one name and one date for each change.
> Talk about the problem, not the person. "The checklist missed the collar" fixes more than "you forgot the collar".`,
"Pick the last thing that broke. Ask why five times and write down each answer.",
"Find the real reason, change one thing, test it ten times and write it down."]]]
];
const LV={B:"Beginner",I:"Intermediate",A:"Advanced"};
const catOf=id=>SITE.categories.find(c=>c.id===id);
window.NEWLEVELS={}; window.NEWROLES={};
for(const [cat,id,at,title,level,lessons] of UNITS.concat(typeof MOREUNITS==="undefined"?[]:MOREUNITS)){
  const u=unit(id,title,level,lessons.map(l=>lesson(l[0],l[3])));
  catOf(cat).units.splice(at,0,u);
  NEWLEVELS[id]=lessons.map(l=>l[1]).join(""); (NEWROLES[cat]=NEWROLES[cat]||[]).push(id);
  lessons.forEach((l,i)=>{const g={b:"\n"+l[4],t:l[5]};if(l[2].length)g.m=l[2];GUIDE[id+"-"+i]=g;REMEMBER[id+"-"+i]=l[6]});
}
Object.assign(QX,{
cad0:[["You typed 5 mm but need 6 mm, and you already added ten more steps. What is the best fix?","Double click that step in the timeline and change it",["Add another 1 mm extrude on top so the total is right","Start the part over","Scale the whole part"],"The later steps update by themselves."],["You want the plate and the motor to move separately. What must each one be?","A component",["A body","A sketch","A version"],"Joints only work between components."],["You need to see if a screw hits the battery inside a closed box. What do you use?","Section Analysis",["Fillet","A new sketch","The render workspace"],"It shows the inside without changing anything."]],
cad6:[["The motor must land with its shaft at exactly X 0, Y 0, Z 34. Which move type do you use?","Point to Position",["Free Move, dragging the arrows until it looks right","Rotate","Mirror"],"You type where the point ends up."],["You moved the motor, then the bracket changed, and now they do not line up. What should you have used?","A joint",["A bigger bracket","Point to Point again after every change","A new version"],"A joint keeps the two parts together."],["Two gears have modules 0.75 and 1. What happens?","They do not mesh",["They work if they are far enough apart","The smaller one spins faster but they work","They only work in one direction"],"The teeth are different sizes."]],
cad7:[["Two groups finish their parts and the bolt holes do not match. What was skipped?","Agreeing on the interface",["Rendering the parts","Picking a color","Saving as STL"],"Decide the shared holes first and do not change them."],["A flat arm sags. You can add the same amount of plastic anywhere. What helps most?","Make it taller in the direction it bends",["Make it wider to the sides","Make it longer","Add color"],"Twice as tall is about eight times stiffer."],["A shop asks you to laser cut a polycarbonate plate. What do you say?","Use a router or a different material",["Go ahead, but use more power","Cut it twice as slowly","Wet it first"],"Polycarbonate burns badly in a laser and gives off bad fumes."]],
build8:[["A clear side panel cracked into sharp pieces after a hit. What was it probably made of?","Acrylic",["Polycarbonate","PETG","Aluminum"],"Polycarbonate bends instead."],["A roller shaft is held at one end and keeps bending. What is the best fix?","Add a support at the other end",["Turn it slower","Add grease","Use a heavier roller"],"Two supports with the load between them."]],
mech5:[["Your robot climbs well, then drops when the match ends. What is missing?","A part that holds without power, like a ratchet",["A faster motor","A longer string","More speed in the code at the end"],"Power goes off at the end, so the motor lets go."],["The pawl keeps bouncing out of the teeth. What do you check first?","The spring or rubber band that pushes it in",["The battery","The color of the filament","The number of drive wheels"],"It has to be pushed into the teeth."],["You want the roller to turn only forward, even when the motor reverses. What do you use?","A one-way bearing",["An idler","A longer shaft","A second battery"],"It slips when the motor goes backward."]],
mech6:[["An arm motor works at 80% of its stall torque. What should you do?","Add more gear reduction or a second motor",["Leave it, 80% is efficient","Use a smaller battery","Make the arm longer"],"Over half of stall is slow and hot."],["You double the length of an arm but keep the same weight at the end. What happens to the torque?","It doubles",["It stays the same","It is cut in half","It is four times as much"],"Torque is force times distance."]],
wire3:[["You move a dead motor's cable to a port that works, and the motor runs. What is the problem?","The first port, or its name in the code",["The motor","The motor's gearbox","The wheel"],"The problem stayed with the port."],["The robot restarts when all wheels push against a wall. What is happening?","The voltage drops too low",["The code has too many lines","The Wi-Fi is too fast","The wheels are too soft"],"Many stalled motors pull too much current."]],
code9:[["double x = 1 / 4; gives 0.0. Why?","Both numbers are whole, so Java drops the decimals",["1 / 4 is too small for a double to hold","double cannot hold fractions","The robot must be on first"],"Write 1.0 / 4."],["TeleOp and auto both need the lift. What is the cleanest way?","Put the lift in its own class and use it in both",["Copy the code into both files","Only use the lift in TeleOp","Write one very long file"],"Fix it once and both get better."]],
code10:[["Field-centric works until the robot is hit, then forward is wrong. What should the driver do?","Face the robot away and press the reset heading button",["Restart the Control Hub","Drive only in straight lines","Swap the sticks"],"That sets the new zero."],["A lift sinks slowly when it should stay up. What do you add?","A small constant holding power",["A bigger dead zone","A longer sleep","More telemetry"],"It balances gravity."]],
comp3:[["It is kickoff day and someone wants to start building an arm. What should happen first?","Read the rules and count points per second",["Build the arm quickly before the parts sell out","Pick a team color","Order extra motors"],"You do not know yet if you need an arm."],["Team A scores 14, 15, 16. Team B scores 0, 15, 33. Who is the safer partner?","Team A",["Team B","They are equal because the averages are close","Neither can be picked"],"They do it every match."]],
team4:[["It is two weeks before the event and the second mechanism is half done. What is best?","Stop it and practice with what works",["Work all night to finish it before inspection","Skip testing to save time","Remove the first mechanism"],"Practice wins more points than a new, untested part."],["The same screw has come loose three times. What do you do?","Find out why and change the design or the checklist",["Tighten it harder each time","Give the job to someone else","Use tape"],"A repeated problem has a cause you have not fixed."]]
});
Object.assign(ORDER_NEW={},{
 "cad6-1":["Center a motor with Point to Position",["Measure the center of the hole","Press M and choose Components","Click the motor","Choose Point to Position","Click the center of the motor's face","Type the X, Y and Z"]],
 "mech5-0":["A climb, start to finish",["Raise the hook above the bar","Drive in","Lower the hook onto the bar","Wind in the string","The ratchet holds with the power off","Lift the pawl to come down"]],
 "wire3-0":["Finding a dead motor",["Make it fail while you watch","Check that others still work","Move its cable to a good port","See if the problem moved","Replace the bad piece","Test it ten times"]],
 "team4-1":["Testing an idea",["Write the question","Change one thing","Try it 10 times","Write the numbers down","Decide what to do"]]});
})();
var ORDER_NEW;
