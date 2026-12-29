// AI IN ENGINEERING: a subject of its own. To add a lesson, copy one from [" to "] (same shape as design.js).
(()=>{
SITE.categories.splice(SITE.categories.findIndex(c=>c.id==="comp"),0,
  {id:"ai",name:"AI in Engineering",blurb:"Use AI to design parts and write code, and check what it gives you.",units:[]});

Object.assign(MECHS,{
 aiwalls:{t:"Three walls",g:"AI examples",w:"Solid, cut through and ribbed.",h:"These are simple example plates. They are not Hyperion parts. The top one is solid. The middle one has holes cut through it. The bottom one is thin, with ribs standing out.",u:"Seeing what a truss cutout changes before you ask for one.",c:"A part that looks strong in a picture may not be. Test it.",l:"ai1-2"}
});

const word=(w,m,e)=>[w,m,e,S(T(120,74,w))];

MOREUNITS.push(["ai","ai1",0,"Working With AI","Beginner",[

["What AI Is Good For","B",[],[
  word("AI assistant","A computer program you type or talk to, that writes answers, code or designs.","Claude and ChatGPT are two of them."),
  word("First draft","A first try that you expect to check and change.","Code that AI wrote and nobody has run yet.")],
`AI can save a team many hours, **if you use it correctly**. It is a fast helper. You are still the engineer.
## What the team has used it for
| Job | What AI did | What a person still had to do |
| Truss cutouts | Drew cut patterns on side plates and tested them on the computer | Set how strong the part must stay |
| Better geometry | Moved and resized parts, such as the turret gear | Say what was wrong with the old one |
| Concepts | Turned an idea into a shape that could be built | Choose the look and reject weak ones |
| Code | Wrote TeleOp code for Hyperion | Run it on the real robot and report what broke |
## Where it goes wrong
- It can sound sure and still be wrong.
- It cannot feel your part, hear your motor or see your robot.
- It does not know your rules, tools or parts unless you tell it.
- It may solve a different problem than the one you meant.
> Use AI to do more engineering, not to skip it. If you cannot explain the part or the code, you are not done.
## Stay safe and honest
- Never paste passwords, team codes or anyone's personal details into an AI.
- Say where AI helped. FTC lets teams use AI on the portfolio (rule A201), but check this season's manual.`,
"Write one job on your robot that AI could help with, and how you would check its work.",
"AI helps you work faster. You still check the work."],

["Tell It What It Needs","B",[],[
  word("Prompt","What you type to ask the AI for something.","\"Make this wall lighter but keep it 80% as strong.\""),
  word("Parameter","A number or rule the answer must follow.","Holes are for M3 screws."),
  word("Constraint","Something that is not allowed to change.","The access hole for the intake axle must stay.")],
`The AI only knows what you give it. A short, vague request gets a guess.
## Weak and strong requests
| Weak | Strong |
| "Make my side plate better." | "Cut triangle trusses in this PETG side plate. Keep at least 80% of its strength. Nothing thinner than 5 mm. Keep every screw hole solid." |
| "Make me a gear." | "Make a module 1.25 gear that meshes with my 93 tooth ring. I need the turret to turn further than 90 degrees. The bore is for a 5 mm hex shaft." |
| "Write shooting code." | "When I hold the right trigger, spin the flywheel, open the gate when it is near speed, then run the transfer. These are my motor names." |
## The checklist
1. **Goal.** What should be better when it is done?
2. **Numbers.** Sizes, speeds, weight, how strong.
3. **Parts you own.** Motors, gears, screws, shafts.
4. **How you make it.** For example: PETG, a 0.6 mm nozzle, the printer's size.
5. **What must not change.** Holes, mounts, the space around it.
6. **Files.** Give it the CAD model, a photo or your old code.
7. **How you will judge it.** A test, a number or a picture.
## Real rules used on Hyperion
- Only M3 screws.
- Printed fits get 0.125 mm of extra room.
- A camera clip that cannot be removed from the camera.
- A hole in the side guard so the intake axle can still be reached.
The AI could not have known any of these. Someone had to say them.
> If the answer is wrong, do not just say "no". Say what is wrong, with a number or a picture.`,
"Take a weak request, like \"make my intake better\", and rewrite it using the checklist.",
"Say the goal, the numbers, the parts and what must not change."],

["Truss Cutouts and Stronger Shapes","I",["aiwalls","hyguards"],[
  word("Truss","A pattern of triangles that carries force with little material.","Triangle cutouts in a side plate."),
  word("Raised rib","A thin ridge that stands out from a wall to make it stiffer.","A grid of ribs on a thin side wall."),
  word("Simulation","A computer test that estimates how a part will bend or break.","Pressing on a model of a wall at five spots.")],
`AI is good at trying many shapes and scoring each one. You decide what counts as good enough.
## The side walls on Hyperion
The first idea was flat triangles cut right through the wall. A computer test said **no**: with 81% of the plastic left, it kept only about 50% of the strength. A hit from the side had too little plastic to go through.
So the AI tried ribs that stand out from a thinner wall. These are the computer results for the side walls, compared with solid walls:
| Pattern | Strength | Stiffness | Weight |
| Triangle grid | 85% | 1.7 times | 97% |
| Chevron grid | 86% | 1.9 times | 94% |
| Honeycomb | 85% | 2.0 times | 108% |
Look at the last row. A cool pattern can end up **heavier** than the plain wall.
> Our experience, from a computer test. These numbers compare one design with another. They were not measured by breaking printed parts.
## The side guards
A concept drawing was traced exactly. In the computer test, the two guard pieces had only 46% and 61% of the old guards' strength. The holes in the drawing were made a little smaller and lines were raised. Then they reached 95% and 107%, but weighed about 21 to 23% more. That is a trade a person has to choose.
## What to tell it
- The smallest strength you will accept.
- The smallest thickness, and a border that is never cut.
- Every screw hole, shaft hole and tool access hole.
- Where hits come from.
## TrussForge
The team has been building **TrussForge**, a Fusion add-in that tests parts and cuts trusses. It is still being worked on. Always look at its result before you print.
[Download the three example walls (STL)](ai-wall-examples.stl)`,
"Open the three walls. Say which one you would use for a side that gets hit, and what test would prove it.",
"Give a strength limit, then test the shape before you trust it."],

["Concepts and Gears","I",["turret","gears"],[
  word("Concept","A quick idea of how something could look or work.","Three looks for a side guard."),
  word("Gear ratio","The teeth on the driven gear divided by the teeth on the driving gear.","93 and 63 teeth give about 1.5 to 1."),
  word("Clash check","A CAD check that finds parts in the same space.","A servo ear hitting a ramp.")],
`## Cool looking concepts
AI can make many ideas fast. Ask for a few that are really different. Tell it the colors and the style you like, such as sharp shapes instead of curves. Then pick one and check it: does it fit, can it be printed, is it strong enough?
> A pretty picture is not a design. A design has real sizes, holes and a way to put it together.
## Gears: the Hyperion turret
A 31 tooth gear drove the 93 tooth turret ring. That is 3 to 1, so a 270 degree servo turned the turret only **90 degrees**. That was too little.
The fix was a **63 tooth** gear. Now the turret turns about **183 degrees**.
| | Before | After |
| Servo gear | 31 teeth | 63 teeth |
| Turret travel | 90 degrees | 183 degrees |
| Gear center | start | 20 mm farther back |
| Trade | more force | less force, more travel |
The bigger gear needed more than new teeth: a new hole in the deck, a new turret base and a new check for clashes.
## What to give it for a gear
- Module (tooth size). Both gears must match.
- Tooth count, or the motion you want.
- Center distance, if the holes already exist.
- Bore shape and how thick the gear can be.
- What is around it.
Open the turret and find the 63 tooth servo gear. Simple engineering rule to check any answer: center distance = module x (teeth + teeth) / 2.`,
"Check the new center distance yourself with module 1.25, 63 teeth and 93 teeth.",
"Check ratio, center distance and clashes yourself."],

["Writing Code With AI","I",["hytransfer","turret"],[
  word("Compile","To turn code into a program the robot can run. It finds typing mistakes.","Android Studio builds with no errors."),
  word("Field-centric","Driving where the stick points across the field, whichever way the robot faces.","Needs a correct gyro heading."),
  word("Test on the robot","Running the code on real hardware and watching what happens.","Finding that a motor turns the wrong way.")],
`AI can write a lot of code quickly. Code that compiles is **not** the same as code that works.
## Give it the facts
- The names and ports in your robot configuration.
- Which way each motor should turn.
- Which button does what, on which gamepad.
- Your old code that already works.
- What happens now and what should happen.
## Say what the code should do
This is a **simplified example** of a shooting trigger. It is not the whole Hyperion file and it has not been run on a robot.
\`\`\`
boolean trigger = gamepad2.right_trigger > 0.5;
if (!trigger) {                     // let go: stop and close
    feeding = false;
    gateOpening = false;
    gate.setPosition(GATE_CLOSED);
    transfer.setPower(0);
} else {
    flywheel.setVelocity(TARGET);
    double speed = flywheel.getVelocity() / TARGET;
    if (!gateOpening && speed > 0.92) {
        gateOpening = true;
        gate.setPosition(GATE_OPEN);
        gateTimer.reset();
    }
    if (gateOpening && speed > 0.975 && gateTimer.seconds() > 0.2) {
        feeding = true;
    }
    if (feeding) transfer.setPower(FEED_POWER);
}
\`\`\`
The 3D models here show the parts this code moves: the flywheel, the gate and the transfer.
## What happened on the real robot
The Hyperion TeleOp compiled and passed a computer simulation. Then robot testing found problems:
- The intake and flywheel had to be turned the other way.
- Half speed did not lift the pollen, so the transfer needed more power.
- Forward and back did not work right. The code was field-centric, and the hub's direction had never been confirmed. The code was changed to robot-centric driving.
Each problem was described to the AI, and the code was changed. That loop is the real work.
> Lift the wheels off the ground the first time you run new code. Keep a copy of the last code that worked.
## Ask it to explain
Ask "what does each line do?" and "what could go wrong?". If you cannot explain it to a judge, learn it first.`,
"Read the example and say out loud what happens if you let go of the trigger.",
"Compiling is not testing. Run it, watch it, and report what happened."]
]]);

QX.ai1=[
["AI wrote new drive code and it compiles. What do you do next?","Test it with the wheels off the ground",["Use it in your next match","Delete the old code","Add more features first"],"Compiling only finds typing mistakes."],
["You ask AI to lighten a plate and it cuts through a screw hole. What was most likely missing?","A rule saying which holes must stay solid",["A brighter picture","A longer file name","A faster computer"],"It cannot keep what it was not told about."],
["AI says a new pattern is 85% as strong, from a computer test. What does that mean?","It is an estimate that still needs checking",["It was proven on the real robot","It cannot break","It is 85% lighter"],"A simulation is a model of the part, not the part."],
["Which request will get the best gear?","One with module, teeth or travel, bore and space",["Make a cool gear","Make a strong gear","Make a gear like last time"],"Numbers leave less to guess."],
["Code from AI does something odd. What is the most useful reply?","Say what you did, what happened and what you expected",["Say it is wrong","Ask the same thing again","Change random numbers"],"Facts let it find the cause."],
["What should you never paste into an AI chat?","Passwords and team codes",["A gear's tooth count","An error message","Your screw size"],"Keep private things private."]];
})();
