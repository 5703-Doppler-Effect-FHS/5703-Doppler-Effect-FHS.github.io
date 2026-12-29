// SKILL CHECKS, FIND THE PROBLEM, SHOP NOTES, SOURCES and extra lesson sections. Text only: safe to edit.
// To add your own video to a skill check or a problem, put its file name or YouTube id in VIDEOS below, then upload both files.
const VIDEOS={
  // "skill-bracket":"bracket-demo.mp4",
};
// role: the part of the team this belongs to. Each rubric line is scored 0 (not yet), 1 (with help) or 2 (alone).
const SKILLS={
bracket:{t:"Design a motor bracket that comes off",role:"cad",min:60,u:["cad5-5","cad6-0","cad3-1"],lab:"access",
 goal:"Model a bracket for an UltraPlanetary motor that one person can take off with one tool.",
 tools:["Fusion","FTC Parts Library add-in","Calipers","2.5 mm hex driver"],
 steps:["Bring in the real motor and the channel it bolts to.","Sketch the bracket around the motor's own hole pattern.","Use M3 screws only. Give every screw a clear path for the driver.","Run an interference check.","Take it apart on screen, in the same order you would at a match."],
 hand:"The Fusion file, a picture of the pull-apart view, and the number of screws to remove.",
 rub:["Holes come from the real motor, not from a guess","The driver reaches every screw without removing other parts","The motor can slide out","The walls and corners can take the load","Explains one thing to change after testing"],
 fail:["The wires were forgotten, so the motor comes out but the plug does not reach.","The bracket blocks the last screw of the gearbox."]},
ratio:{t:"Pick a gear ratio for a job",role:"mech",min:30,u:["mech6-1","mech6-0"],lab:"motor",
 goal:"Choose a gearbox for a lift, arm or intake, and show the math.",
 tools:["Calculator","Scale","Ruler"],
 steps:["Write down the weight, the distance and how fast it should move.","Work out the torque at the shaft or spool.","Pick a motor load between 15 and 50% of stall.","Choose a real cartridge stack or gear pair.","Check the speed and the gearbox load limit."],
 hand:"One page with the numbers, units and the gearbox you chose.",
 rub:["Uses the right units the whole way","Includes losses","Uses real ratios, not the rounded names","Lands in a safe motor load","Says what would change the answer"],
 fail:["Using the stall torque as if the motor could hold it.","Mixing millimeters and meters."]},
chain:{t:"Find out why a chain skips",role:"mech",min:30,u:["build4-1","build7-1"],lab:"chain",
 goal:"Find the real cause of a skipping chain and fix it.",
 tools:["Straight edge","2.5 mm hex driver","Chain breaker","Safety glasses"],
 steps:["Turn the robot off and unplug the battery.","Look along the chain. Do both sprockets line up?","Turn it by hand for a full turn. Feel for the tight spot.","Check the sprocket teeth and the screws on both hubs.","Fix one thing, then test again."],
 hand:"What you found, what you changed, and the slack before and after.",
 rub:["Made the robot safe first","Checked alignment before tension","Found the cause, not only the symptom","Set the slack at the tight spot","Tested again in both directions"],
 fail:["Tightening the chain without looking at the alignment.","Fingers near a chain while the battery is in."]},
fly:{t:"Tune a flywheel",role:"code",min:40,u:["mech4-1","code3-1","code10-1"],lab:"pid",
 goal:"Tune the simulated flywheel, then explain how you would do it on the robot.",
 tools:["The flywheel experiment on this site","Robot and laptop for the second part","Safety glasses"],
 steps:["Set P, I and D to 0. Find F.","Raise P until the speed comes back fast without swinging.","Fire three shots. Write down each time.","Drop the battery to 10.5 V and tune again.","With a mentor, repeat on the real robot with a guard on."],
 hand:"Two sets of numbers, the times for three shots, and your ready rule.",
 rub:["Changes one number at a time","Three shots leave inside 3% of the target","Knows when the motor is at 100%","Has a rule for when to shoot, with a time limit","Explains why robot numbers will be different"],
 fail:["Raising P when the battery is the problem.","Shooting on a timer instead of on speed."]},
boss:{t:"Design a post for a heat-set insert",role:"cad",min:40,u:["cad5-5","build1-1","cad4-1"],lab:"insert",
 goal:"Design, print and test a post for an insert the team really has.",
 tools:["Calipers","Fusion","Printer","Temperature-controlled iron","Mentor","Safety glasses"],
 steps:["Measure the insert, or find its drawing.","Look up the hole size its maker gives.","Model the post with the right depth, wall and floor.","Print two test posts in the real material.","With a mentor, set one insert. Let it cool, then pull on it."],
 hand:"The insert's name, your sizes, and the test posts.",
 rub:["Uses the size for that exact insert","Hole is deeper than the insert","Wall and floor are thick enough","Insert is straight and flush","Worked safely with heat and fresh air"],
 fail:["Copying our 4.6 mm hole for an insert that is 4.6 mm wide.","Pushing the insert below the surface."]},
assembly:{t:"Repair a bad assembly",role:"cad",min:45,u:["cad3-0","cad3-1","cad6-2"],lab:"holes",
 goal:"Take an assembly with mistakes and make it buildable.",
 tools:["Fusion","A practice assembly from this site"],
 steps:["Ask a teammate to break five things in a copy: a joint, a hole, a missing screw, two parts that overlap, a wrong part.","Run the interference check.","Move every joint through its full range.","Fix each problem in the timeline, not by moving parts by hand.","Write down each problem and its fix."],
 hand:"The fixed file and a list of the five problems.",
 rub:["Finds at least four of the five","Fixes the cause in the timeline","Joints move only the way they should","Every screw goes into something","Can explain each fix"],
 fail:["Dragging parts into place instead of joining them.","Checking the parts in only one position."]},
intake:{t:"Build an intake you can fix fast",role:"mech",min:120,u:["mech4-0","mech4-3","build7-1"],lab:"intake",
 goal:"Build or design an intake module that comes off in under a minute.",
 tools:["Fusion","Real rollers and game pieces","Stopwatch","2.5 mm hex driver"],
 steps:["Test three roller gaps by hand with ten game pieces each.","Choose the gap with the most catches.","Design the module so it lifts out in one piece.","Put the plug where you can reach it.","Time a teammate who has never seen it."],
 hand:"The test table, the design, and the swap time.",
 rub:["Chose the gap from test results","The module comes out in one piece","No sharp edges, no loose wires","Swap time is under 60 seconds","Shaft is held on both sides"],
 fail:["Testing with one perfect ball.","A module that needs two people."]},
encoder:{t:"Set up and calibrate an encoder",role:"code",min:40,u:["code4-0","wire1-1","code5-0"],lab:"encoder",
 goal:"Make the robot know how far it moved, within 1%.",
 tools:["Robot","Laptop","Tape measure","Blocks to lift the robot"],
 steps:["Lift the robot. Turn a wheel by hand and watch the count on the Driver Station.","Check that forward counts up.","Work out counts for each mm from the real gear ratio and wheel size.","Push the robot 1 meter and compare.","Correct the number and repeat three times."],
 hand:"Your math, the three test results, and the final number in the code.",
 rub:["Uses the real gear ratio","Forward counts up","Tests on the floor, not only on blocks","Three tests land within 1%","The number has a name and a unit in the code"],
 fail:["Fixing the direction by adding minus signs all over the code.","Changing the number until one test looks right."]},
drive:{t:"Fix a drivetrain that acts wrong",role:"wire",min:40,u:["wire3-0","build6-1","code2-0"],lab:"mecanum",
 goal:"Find a hidden fault that a teammate put in the drivetrain.",
 tools:["Robot on blocks","Laptop","2.5 mm hex driver","Multimeter"],
 steps:["Ask a teammate to add one fault: a reversed motor, a swapped wheel, a loose plug or a loose set screw.","Write down what the robot does wrong.","Test one wheel at a time.","Swap one part at a time to find the fault.","Fix it, then drive all directions."],
 hand:"The symptom, your tests in order, and the cause.",
 rub:["Says what it expects before each test","Changes one thing at a time","Finds the fault in under 15 minutes","Checks plugs and screws before code","Tests every direction afterward"],
 fail:["Changing the code to hide a wiring fault.","Swapping three things at once."]},
wiring:{t:"Wire a robot that survives a match",role:"wire",min:60,u:["wire2-0","wire2-1","wire1-3"],lab:"power",
 goal:"Wire a hub, a motor, an encoder and a servo, and make it survive a shake.",
 tools:["Hub","Cables","Cable ties","Labels","Multimeter"],
 steps:["Draw the ports first.","Run the wires away from wheels, chains and gears.","Leave a loop of spare wire at every part that moves.","Label both ends of each cable.","Tug every plug and move everything through its full range."],
 hand:"The port map and a photo of the wiring.",
 rub:["Matches the port map","Nothing gets pinched in any position","Each cable is held near its plug","Labels on both ends","A hub can be swapped in under 5 minutes"],
 fail:["Cable ties pulled so tight that they cut the wire.","Wires that are perfect until the lift goes up."]},
auto:{t:"Plan an auto",role:"code",min:45,u:["code7-1","code8-0","code8-1"],lab:"path",
 goal:"Plan a 30 second auto that still scores when something goes wrong.",
 tools:["Field drawing","Stopwatch","Laptop"],
 steps:["Draw the field and mark the start.","List every step with a time you measured.","Leave at least one second at the end.","Choose what happens if a step takes too long.","Draw it as states, then write the code."],
 hand:"The field drawing, the time table and the state drawing.",
 rub:["Times come from tests","Every wait has a time limit","The easiest points come first","The robot ends in a legal, safe place","A teammate can follow the drawing"],
 fail:["Planning for the best run, not the usual one.","One missed ball stops the whole routine."]},
strategy:{t:"Scout a match and make a plan",role:"comp",min:40,u:["comp1-0","comp1-1","comp3-1"],
 goal:"Watch a match, collect useful numbers and plan the next one.",
 tools:["A recorded match","Scouting sheet"],
 steps:["Pick one robot. Count what it scores, not what you think of it.","Note how long one cycle takes.","Do the same for two more matches.","Write a one minute plan for a match with that robot as your partner."],
 hand:"The filled in sheet and the one minute plan.",
 rub:["Counts match the video within one","Separates facts from opinions","Uses more than one match","The plan uses the partner's strength","Says it in under one minute"],
 fail:["Scouting only robots that win.","Collecting numbers that nobody uses."]},
teach:{t:"Teach a new teammate",role:"team",min:30,u:["team3-0","team3-1"],
 goal:"Explain one part of the robot so a new person can do it without you.",
 tools:["The robot","One new teammate"],
 steps:["Pick something you can do well.","Show it once while you explain why.","Let them do it while you keep your hands off.","Ask them to explain it back.","Ask what was confusing. Fix the lesson on this site or write a shop note."],
 hand:"What they could do alone, and what you changed in the lesson.",
 rub:["Uses plain words","The learner does the work, not the teacher","The learner explains it back","Finds one thing that was unclear","Writes that improvement down"],
 fail:["Taking the tool back when it gets slow.","Using words the learner does not know."]},
capstone:{t:"Final project: one mechanism, start to finish",role:"cad",min:600,u:["team4-0","cad7-0","build7-0"],lab:"launch",
 goal:"Take one mechanism from an idea to a tested part of the robot, and hand it over.",
 tools:["Everything you have learned","A mentor for the checks"],
 steps:["Write what it must do, with numbers.","Draw two ideas and compare them.","Do the math for motor, ratio and strength.","Model it with real parts and check for collisions.","Build it, test it ten times and write down the results.","Fix the biggest problem and test again.","Teach someone else to repair it."],
 hand:"The numbers, the CAD, the test table before and after, and the name of the person you taught.",
 rub:["The goal can be measured","Two real ideas were compared","The math matches the test, or the difference is explained","It can be repaired between matches","Test results before and after a change","Another person can take over"],
 fail:["Building the first idea.","Testing once and calling it done."]}
};
// Find the problem: pick tests, read the result, then name the cause. c: [test, what you see, minutes]
const CASES={
 left:{t:"The robot drifts left",u:"build6-1",s:"You drive straight forward. The robot slowly curves to the left. It is a mecanum robot.",
  c:[["Put it on blocks and drive forward","All four wheels turn the right way. The back left wheel is slower.",2],["Swap the back left motor cable to another port","The same wheel is still slow.",3],["Turn each wheel by hand with the power off","The back left wheel is hard to turn. The others spin freely.",1],["Read the code for the drive math","The math is right.",10]],
  a:["The back left wheel rubs or its bearing is tight","The back left motor is reversed in the code","The hub port is broken"],why:"The slow wheel stayed slow on another port, and it is hard to turn by hand. So the fault is in the metal, not in the wires or the code."},
 reset:{t:"The hub restarts in the middle of a match",u:"wire3-1",s:"The robot stops for a few seconds and then comes back. It happens when the robot pushes another robot.",
  c:[["Read the battery at rest","12.9 V. It looks fine.",1],["Read the battery while pushing a wall","It drops to 8.1 V.",3],["Wiggle the main power plug","One side feels loose and warm.",1],["Install the code again","Nothing changes.",10]],
  a:["A loose power plug makes the voltage collapse under load","The code has an endless loop","The gamepad battery is low"],why:"A battery can look fine at rest and still collapse when motors pull hard. A warm, loose plug wastes power exactly at that moment."},
 shot:{t:"The second shot falls short",u:"mech4-1",s:"The first ball goes in. The second one falls short every time.",
  c:[["Log the flywheel speed","It drops to 80% after shot one. Shot two fires at 88%.",4],["Wait two seconds between shots","Both shots go in.",2],["Change the battery","No change.",2],["Measure the squeeze","The same as before.",3]],
  a:["The robot shoots before the wheel is back at speed","The flywheel is too light to ever work","The second ball is heavier"],why:"With enough time, both shots go in. The robot must check the speed before it feeds the next ball."},
 percent:{t:"Every auto move goes too far",u:"code4-0",s:"A 600 mm move stops at 634 mm. A 1200 mm move stops at 1268 mm.",
  c:[["Work out both errors in percent","Both are 5.7% too far.",1],["Swap the battery","No change.",2],["Read the ratio in the code","It says 20 : 1. The robot has 4 : 1 and 5 : 1 cartridges.",1],["Mark a wheel and drive","The wheel does not slip.",5]],
  a:["The code uses the rounded ratio, not 18.93 : 1","The wheels slip","The battery is weak"],why:"An error that is always the same percent is a wrong number. The code waits for 20 motor turns, but the wheel only needs 18.93. That is about 5.6% too many."},
 stuck:{t:"The lift goes up but not down",u:"mech3-1",s:"The lift goes up fine. On the way down it stops halfway, and the string goes loose.",
  c:[["Push the lift down by hand","It moves, with a little rubbing.",1],["Look at the string path","There is one string. It pulls up only.",1],["Read the motor current","Very low on the way down.",3],["Add oil","It gets a bit farther and then stops again.",4]],
  a:["Nothing pulls the lift down","The motor is too weak","The spool is too big"],why:"A string can pull but not push. The motor just unwinds it. The lift needs a second string or a spring that pulls down."},
 zero:{t:"The encoder stays at zero",u:"wire3-0",s:"The motor turns, but its position always reads 0.",
  c:[["Plug the encoder cable into another motor's port","Still 0.",2],["Try another encoder cable","Now it counts.",2],["Check the name in the configuration","It matches the code.",2],["Swap the motor","It takes 10 minutes. No change.",10]],
  a:["The encoder cable is broken","The motor is broken","The configuration name is wrong"],why:"A new cable fixed it. Always swap the cheap, fast part first."},
 jam:{t:"Balls jam at the hand-off",u:"mech4-2",s:"One ball at a time works. With three balls in a row, the second and third stop where the intake meets the transfer.",
  c:[["Film it in slow motion","The balls touch and spin against each other.",3],["Measure both roller speeds","The intake edge is faster than the transfer edge.",3],["Try one ball","It works every time.",1],["Tighten the squeeze","It jams sooner.",5]],
  a:["The transfer is slower than the intake","The intake is too weak","The balls are too big"],why:"Balls arrive faster than they leave, so they bunch up and rub. Make each stage a little faster than the one before."},
 buzz:{t:"A servo buzzes and gets hot",u:"build5-1",s:"The gate servo closes the gate and then buzzes. After three matches it dies.",
  c:[["Unhook the rod","The buzzing stops.",1],["Move the target by 0.03","The gate still closes. The buzzing stops.",2],["Swap the servo","The new one buzzes too.",5],["Check the voltage","Normal.",2]],
  a:["The target is past where the gate can go","The servo is too small","The hub sends bad signals"],why:"The servo keeps pushing against the hard stop. Set the target just before the stop, and let the stop carry the load."},
 snap:{t:"A bracket keeps breaking",u:"cad4-1",s:"The same printed bracket has snapped three times. Each break is a flat, clean line.",
  c:[["Look at the broken face","You can see one flat layer.",1],["Check the slicer settings","4 walls, 30% infill. It was printed standing up.",1],["Print it with 100% infill","It breaks again, in the same place.",60],["Look at the load","It pulls straight up.",1]],
  a:["The pull goes across the layers. Turn the part on the bed","It needs more infill","The filament is old"],why:"A flat break between two layers means the load peels them apart. Turning the part fixes the direction. More infill does not."}
};
// k: rule = always true, maker = what the maker says, ftc = common in FTC, ours = what works for Team 5703, model = a rough guide
const CLAIM={rule:["Engineering rule","True everywhere"],maker:["Maker's advice","From the company that makes the part"],ftc:["FTC practice","Common in FTC"],ours:["Our experience","It worked for Team 5703. Test it on yours"],model:["Simplified","Only a rough guide"]};
const NOTES=[
 ["Fits and holes","A printed hole for a 5 mm hex shaft","ours","In Fusion, project the 6 edges of the real shaft and offset the whole shape outward by 0.125 mm. The hole becomes 5.250 mm flat to flat, because both sides move. This is our tested start. It changes with the printer and the plastic, so print a test strip first.","fit",["cad2-0","build3-1"]],
 ["Fits and holes","Loose hole, then tight hole","rule","Only the last part should have threads, a nut or an insert. If both parts have threads, they can never clamp.","holes",["build1-0","cad3-1"]],
 ["Fits and holes","Test strips beat guessing","ours","Before a long print, print one small strip with five hole sizes. Write the winner, the plastic and the date on it. Keep it in the drawer.","fit",["cad4-0"]],
 ["Heat-set inserts","What we did, and what the makers say","ours","We used a 4.6 mm hole, pockets 5.5 mm deep for 6 mm inserts and 9 mm deep for 10 mm inserts, and about 3.2 mm of extra plastic. Those parts held. But SPIROL asks for a hole deeper than the insert, by at least two threads. CNC Kitchen style M3 inserts are only 4.6 mm wide and want a 4.0 mm hole. In a 4.6 mm hole they would fall out.","insert",["cad5-5","build1-1"]],
 ["Heat-set inserts","Rule for new parts","maker","Look up your exact insert. Use its hole size. Make the hole at least 1 mm deeper than an M3 insert. Make the post 2 to 3 times as wide as the insert.","insert",["cad5-5"]],
 ["Heat-set inserts","Setting one safely","maker","Work with a mentor, glasses and fresh air. Set the iron 10 to 20 °C above the printing temperature: about 225 °C for PLA and 245 °C for PETG. Let it sink in slowly, stop at 90%, then press it flush with a flat piece of metal. Do not touch it for a minute.","insert",["build1-1"]],
 ["Easy to fix","Design so parts come off alone","ours","If you must remove part A to reach part B, change the design. Every motor, servo and hub on our robot should come out without taking the robot apart.","access",["build7-1","cad3-1"]],
 ["Easy to fix","One screw size","ours","We use only M3 screws. One driver fixes the whole robot, and nobody looks for the right bit during a 5 minute break.","screw",["build1-0"]],
 ["Easy to fix","Finish the CAD before you cut","ours","Model the whole mechanism with real parts first, screws and wires included. Update the file when you change the real robot, on the same day.","access",["cad7-0","cad3-1"]],
 ["Easy to fix","Leave a loop of wire","ftc","Give each part that moves or comes off some spare wire. Hold the wire near the plug, so the plug never feels the pull.","turret",["wire2-1"]],
 ["Big prints","Cut it where it bends least","rule","A part held at both ends bends most in the middle. Do not put the seam there.","split",["cad4-0","cad7-1"]],
 ["Big prints","Joints that work","ours","A dovetail or a tongue lines the pieces up. A screwed plate across the seam carries the load. Use both for parts that take hits. Leave about 0.2 mm of room on each side of the joint.","split",["cad4-0"]],
 ["Strong parts","Shape before infill","rule","A taller bar is much stiffer than a wider one. Twice as tall is about 8 times stiffer.","beam",["build8-1","cad7-1"]],
 ["Strong parts","Round the inside corners","rule","Cracks start at sharp inside corners and grow a little with every hit. A 2 to 3 mm fillet spreads the force. This matters most on parts that shake all match.","truss",["cad5-6","cad4-1"]],
 ["Strong parts","Hold shafts on both sides","rule","A wheel that hangs off one bearing bends the shaft. Put a bearing on each side and a collar on each end.","shaft",["build3-1","mech5-2"]],
 ["Repairs","A hole in the wrong place","ours","For a plain screw hole, you can drill it bigger and use a washer. Check how much plastic is left at the edge. Reprint anything that holds a bearing, a gear or a motor.","repair",["build2-1","cad4-1"]],
 ["Repairs","Joining broken prints with heat","ours","It can get you through a day. It is not a real repair, because the seam only joins at the surface. Bolt a plate across it, then print a new part. Heat and fumes: only with a mentor and fresh air.","joinp",["cad4-1"]],
 ["Shooting and moving","Wait for the speed","ftc","Do not shoot on a timer. Shoot when the flywheel has been within 3% of its target for 100 ms, and add a time limit so auto cannot freeze.","pid",["mech4-1","code10-1"]],
 ["Shooting and moving","Faster at every step","ours","Each roller should be a little faster than the one before. Then balls spread out and do not rub.","sync",["mech4-2"]]
];
const SOURCES=[
 ["Gearboxes and motors",[["REV UltraPlanetary guide","https://docs.revrobotics.com/rev-crossover-products/ultraplanetary/load-ratings","Real ratios, stacking order and load limits"],["REV HD Hex Motor","https://docs.revrobotics.com/duo-build/motion/motors/hd-hex-motor","6000 RPM, 0.105 N·m and 8.5 A at stall, 28 counts"]]],
 ["Lifts, chains and general FTC building",[["Game Manual 0","https://gm0.org","Lift stringing, chain, belts, wiring and materials. Written by FTC teams"]]],
 ["Linear motion and linkages",[["REV linear motion guide","https://docs.revrobotics.com/duo-build/motion/linear-motion","Slides, rails and how to build them"],["Carnegie Mellon: planar linkages","https://www.cs.cmu.edu/~rapidproto/mechanisms/chpt5.html","How four bar and other linkages move"]]],
 ["Shop safety and filament",[["CCOHS: drill press safety","https://www.ccohs.ca/oshanswers/safety_haz/metalworking/drillpresses.html","Clamping, speeds and what to wear"],["Prusa filament guide","https://help.prusa3d.com/filament-material-guide","What each filament is good and bad at"]]],
 ["Heat-set inserts",[["SPIROL: the right hole for a heat-set insert","https://www.spirol.com/resources/white-papers/how-to-design-the-proper-hole-for-heat-ultrasonic-inserts/","Hole depth, post size and setting"],["CNC Kitchen","https://www.cnckitchen.com","M3 insert sizes, hole sizes and iron temperature"]]],
 ["Control",[["WPILib documentation","https://docs.wpilib.org","Feedforward and PID, explained with flywheels"],["FTC documentation","https://ftc-docs.firstinspires.org","Encoders, velocity control, AprilTags and IMU"]]],
 ["Rules and awards",[["FTC game manual","https://ftc-resources.firstinspires.org/ftc/game/manual","Always read the newest version"]]]
];
/* ---------- extra lesson sections, for topics that were missing ---------- */
const ADD={
"build4-1":`
## Gears, chain or belt?
| | Gears | Chain | Belt |
| Distance | Short, and exact | Any | Medium |
| Direction | Flips | Stays the same | Stays the same |
| Can it slip? | Skips if the plates bend | Skips if it is loose | Skips with few teeth touching |
| Noise | Medium | Loud | Quiet |
| Care | Keep the spacing exact | Oil it and check the slack | Almost none |
| Best for | Gear reductions, tight spaces | Heavy loads, long distances | Rollers, fast and light things |

Most intakes use belts. Most strong arms use chain or gears for the last step.`,
"build3-1":`
## Sideways push and end push
A bearing handles two kinds of push. **Radial** means sideways, like a chain pulling on a shaft. **Axial** means along the shaft, like something pressing on its end.
- Normal ball bearings are great with radial push and only fair with axial push.
- A flange or a shaft collar stops the shaft from sliding.
- A turret or a heavy arm that sits on its bearing needs a thrust bearing or a big ring bearing.`,
"mech3-0":`
## Let a spring do the holding
A **counterbalance** is a rubber band, surgical tubing or gas spring that pulls the arm up. The motor then only moves the arm. It does not have to hold its weight.
- Aim to cancel about 80% of the weight when the arm is level.
- Check the top of the travel too. The spring must not throw the arm up.
- Springs store energy. Unhook them before you put your hands in.`,
"mech4-1":`
## Heavy or light flywheel?
**Inertia** means how hard it is to change a wheel's speed. Weight at the rim gives the most inertia.
- More inertia: the speed drops less with each shot, but the wheel needs longer to start.
- Less inertia: quick to start and quick to change speed, but every shot costs more speed.
- Three quick shots need inertia **or** good control. The best shooters have some of both.`,
"cad4-0":`
## Parts bigger than the printer
Cut the part into pieces and plan the joint before you print.
- **Dovetail:** slides together from one side and cannot pull apart the other way.
- **Tongue and slot** (also called mortise and tenon): lines the pieces up. Add screws to hold it.
- **Splice plate:** a flat plate across the seam with two screws on each side. The strongest choice, and it comes apart.

Leave about 0.2 mm of room on each side of a joint, and test it with a small piece.`,
"cad4-1":`
## Why parts break after many matches
A part can survive 100 hits and break on number 101. Small cracks grow a little each time. This is **fatigue**.
- Cracks start where the shape changes suddenly: sharp inside corners, small holes, thin necks. Force bunches up there.
- Add fillets, keep holes away from edges, and add a **gusset** (a small triangle) where two walls meet.
- Look at the important parts after every event. A white line in the plastic is a crack starting.`,
"code3-1":`
## When I goes wrong: windup
I adds up the error over time. If the motor is already at 100%, or something is stuck, I keeps growing. When the arm finally moves, it flies past the target. This is **windup**.
- Put a limit on the I part.
- Do not add to it when the motor is at full power.
- Set it back to 0 when you change the target.

Most FTC mechanisms do not need I at all. Try F and P first.
## When the motor has nothing left
Power stops at 100%. This is **saturation**. If your math asks for 160%, you still get 100%. Bigger gains will not help. Use a slower target, a better ratio or a fresh battery.`,
"code4-0":`
## Jumpy numbers
Every sensor has **noise**: small jumps that are not real. Smooth them with a low-pass filter. Mix a little of the new reading into the old one:
~~~
smooth = 0.8 * smooth + 0.2 * sensor.getDistance(DistanceUnit.MM);
~~~
A bigger first number is smoother but slower to react. Do not filter so much that your robot reacts late.`,
"code10-1":`
## Limits that protect the robot
A driver will push every button. The code should keep the robot safe.
- **Limits:** never let a lift or turret go past its safe range.
- **Interlocks:** one part waits for another. The arm does not swing until the lift is above 150 mm.
- **Time limits:** if a move takes longer than 2 seconds, stop the motor and tell the driver.

Use a hard stop in metal or plastic as well. Code cannot help when an encoder unplugs.`,
"code10-2":`
## Save the numbers
You cannot remember a whole match. Let the robot write it down.
- Save time, target, real value, power and battery voltage, about 20 times a second.
- FTC Dashboard draws them as a graph while you test.
- Compare the target with the real value. A gap that stays the same, a gap that grows and a wobble all mean different things.
- Keep one good log. When the robot acts strange, compare it with the good one.`,
"code8-0":`
## Plan for things going wrong
Ask "what if" for every step.
| What if | What the code does |
| The ball is not there | Give up after 1.5 seconds and drive on |
| The camera sees no tag | Keep using odometry |
| The lift does not reach its height | Skip this score and go to the next step |
| An encoder stops counting | Stop that motor and use a slower backup |

A simple auto that works 9 times out of 10 beats a great one that works 5 times out of 10.`,
"build8-1":`
## Where the power goes
Every gear, bearing and string rubs a little. That energy turns into heat.
| Part | You keep about |
| One pair of gears | 95% |
| One planetary stage | 90% |
| Chain or belt in good shape | 95% |
| A lift with strings | 70 to 85% |

Multiply them. Two gear pairs keep 0.95 x 0.95 = 90%. If your mechanism is much worse, something is rubbing. Take the motor off and turn it by hand.`
};
for(const k in ADD)if(GUIDE[k])GUIDE[k].b+=ADD[k].replace(/~~~/g,"```");
/* ---------- more test questions: choices, comparisons and math ---------- */
const MOREQ={
 build4:[["Your roller is 200 mm from the motor. It is light, fast and must be quiet. What do you use?","A timing belt",["Four gears in a row","A chain with no tensioner","A longer motor shaft"],"Belts are quiet and light, and they easily span 200 mm."],
  ["A 15 tooth gear drives a 45 tooth gear on the same shaft as a 20, which drives a 60. What is the total ratio?","9 : 1",["6 : 1","3 : 1","12 : 1"],"45 ÷ 15 = 3 and 60 ÷ 20 = 3. Multiply: 3 x 3 = 9."]],
 build3:[["A shaft keeps sliding out of its bearings. What do you add?","A shaft collar on each end",["A bigger motor","More grease","A longer shaft"],"Bearings let the shaft slide. Collars stop it."]],
 mech3:[["You add a rubber band that helps lift the arm. What must you check?","That the arm does not fly up at the top",["That the band is a bright color","That the motor is now smaller","Nothing"],"A band that is right at level can be too strong near the top."]],
 mech4:[["Shot one is good. Shot two is always short. What do you check first?","If the wheel is back at speed before the second shot",["If the ball is round","If the robot is level","If the target moved"],"Each shot takes speed from the wheel. It needs time to come back."]],
 cad4:[["A 420 mm part must fit on a 256 mm bed. Where do you cut it?","Away from the middle, with a plate across the seam",["Exactly in the middle, with glue","At a corner of the bed","Into five equal pieces"],"The middle bends the most. A plate carries the load past the seam."]],
 cad5:[["You project a 5 mm hex and offset it 0.125 mm outward. How wide is the hole, flat to flat?","5.250 mm",["5.125 mm","5.0625 mm","5.500 mm"],"Both sides move out by 0.125 mm."]],
 build1:[["An M3 insert is 5.7 mm long. How deep should its hole be?","At least 6.7 mm",["Exactly 5.7 mm","5 mm","As deep as possible, right through"],"Melted plastic and the screw tip need about 1 mm of room."],
  ["A cover comes off after every match. How should its screws hold?","In inserts or nuts",["In threads cut into the plastic","With glue","With tape"],"Metal threads last. Plastic threads wear out."]],
 code3:[["The arm got stuck. When it came free, it flew past the target. What happened?","I kept adding up while the arm was stuck",["P was zero","The battery was full","The encoder was too exact"],"This is windup. Limit I and reset it."],
  ["The motor is at 100% and the wheel is still slow. What helps?","A lower target, a better ratio or a fresh battery",["Double P","Add I","Send the power twice"],"At 100% there is nothing more to give."]],
 code4:[["The distance sensor jumps by 5 mm while the robot stands still. What do you do?","Smooth it with a small filter",["Buy a new hub","Ignore the sensor","Multiply it by 5"],"Small jumps are noise. A light filter removes them."]],
 code10:[["The arm hits the lift when a driver presses two buttons at once. What do you add?","A rule in the code: the arm waits until the lift is clear",["A louder warning","A faster arm","A second driver"],"This is an interlock. One part waits for the other."]],
 code8:[["Your auto freezes when a ball is missing. What do you add?","A time limit on that step",["A longer wait","A second camera","More speed"],"With a time limit, the robot gives up and goes on."]],
 wire3:[["Four motors at 9 A and a hub at 1 A share one 20 A fuse. What happens?","37 A. The fuse can blow",["10 A. All good","20 A exactly","9 A. All good"],"4 x 9 + 1 = 37 A, which is far over 20 A."]],
 code5:[["You spin the robot in place ten times and the code says it moved 60 mm. What do you fix?","The pod offsets",["The drive motors","The wheel color","The field"],"Turning in place should show no movement."]],
 build6:[["The lift is up and the robot tips when it stops. What is the best fix for today?","Limit the speed while the lift is up",["Add weight at the top","Take off a wheel","Drive only backward"],"A softer stop pushes less on the high weight."]]
};
for(const u in MOREQ)QX[u]=(QX[u]||[]).concat(MOREQ[u]);
