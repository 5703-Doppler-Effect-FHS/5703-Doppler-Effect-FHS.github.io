// EXTRA LESSON TEXT. Each block is "unit-lesson number". m = 3D models to show, b = the explanation, t = something to try.
// Simple formatting: "## " heading, "- " bullet, "1. " step, "| a | b |" table row, "> " tip box, ``` for code, **bold**, [link](url).
const GUIDE={};
GUIDE["start1-0"]={m:["field"],b:`
Think of a match like a short soccer game for robots. Two teams join up as an **alliance** and play against two other teams. Every match you get a new partner, so today's rival can be tomorrow's teammate.
## What happens, minute by minute
| Part | Time | Who is in control |
| Auto | 30 seconds | Only your code. Hands off! |
| Gap | 8 seconds | Drivers pick up their controllers |
| TeleOp | 2 minutes | Drivers |
| Endgame | Last 60 seconds of TeleOp | Drivers. The flowers open for scoring |
## How you score in BIOBUZZ
| What you do | What you get |
| **Tip your hive:** launch pieces into the cell that faces up until it tips | 20 points, the main way to score |
| **Leave:** drive off the wall | 3 points |
| **Park:** end at least partly in your loading zone | 5 points |
| **Garden:** pollen or nectar left there | 1 point each |
| **Left in a hive cell** at the end | 2 points each |
| **Inside a flower you own** | 2 points each |
| **Own a flower:** your nectar is on top | That flower's points |

Pollen is small and yellow. Nectar is bigger and red or blue, and can only go in a flower during the last 60 seconds. The full table is in the [game manual](#manual).

## How to win
- Score more points than the other alliance.
- Playing well also earns **ranking points**, which decide your place at the event.
- Breaking rules gives points to the other side, so learn the rules early.
> Turn the 3D field around. Find the two hives in the middle, the four flowers on the walls and the yellow pollen.`,
t:"Watch one match video with a friend. Say out loud when auto ends and when the last minute starts."};
GUIDE["start1-1"]={b:`
A season is about seven months long. It always follows the same order.
| When | What happens | What new members can do |
| September | Kickoff. The game is announced | Read the rules and share ideas |
| Sept to Nov | Design, build, code, test | Pick a group and learn a tool |
| Nov to Feb | Local events | Help in the pit, scout, talk to judges |
| Feb to April | Regional championship | Fix, practice, improve |
| April | World championship | Cheer or compete |
Dates change a little each year and by region. Check yours on [FTC Events](https://ftc-events.firstinspires.org/).
## Two things that make FTC different
- **Gracious Professionalism** means you try your best to win and still treat everyone kindly.
- **Coopertition** means helping other teams even while you compete with them.
Judges notice both, and so do other teams when they pick partners.`,
t:"Open the FTC rules page and find the table of contents. Look up one rule number."};
GUIDE["start2-0"]={b:`
Most shop injuries are small, quick and easy to prevent. Do this check every time you walk in.
## The 20 second check
1. Safety glasses on. Regular glasses do not count.
2. Long hair tied back. Hoodie strings tucked in. No loose sleeves or lanyards.
3. Shoes that cover your whole foot.
4. Table clear of drinks, loose screws and other people's work.
5. If you have never used the tool, get a trained person first.
> At events you must wear them in the pit and near the field, and teams bring their own. Keep spare pairs in the kit.
## If something goes wrong
- Tell a mentor right away, even if it seems small.
- Turn the machine off before you help someone.
- Know where the first aid kit and fire extinguisher are.`,
t:"Find the first aid kit, the fire extinguisher and the main power switch in your shop."};
GUIDE["start2-1"]={b:`
A robot can move without warning. Code can start a motor, and a lift can fall when the power goes off. Treat it like a tool, not a toy.
## Before your hands go in
1. Turn the main switch off.
2. Lower or prop up any arm or lift. Gravity still works with the power off.
3. Tell the driver you are working on it.
## Before anyone turns it on
1. Say "clear!" loudly.
2. Wait until every hand is out.
3. Press start.
## Battery rules
- Unplug it when you store the robot.
- Only use the correct NiMH charger and never leave it charging overnight.
- Stop using a pack that is hot, swollen, wet or has cut wires.
> A robot battery can push out enough current to melt a wire. Never let the red and black wires touch.`,
t:"Practice the shutdown out loud with a partner: switch off, arm down, tell the driver."};

GUIDE["cad1-0"]={b:`
CAD means drawing parts on a computer. Every 3D part starts as a flat drawing called a **sketch**, just like cutting a cookie shape before baking it.
## Your first sketch
1. Click **Create Sketch** and pick a flat plane.
2. Draw a rough shape. Do not worry about size yet.
3. Add **constraints** so lines stay straight, equal or lined up.
4. Add **dimensions** to set the real sizes.
5. Keep going until every line turns black. Black means fully defined.
| Line color in Fusion | Meaning |
| Blue | It can still move. Something is missing |
| Black | Locked. Nothing can move by accident |
| Green | Pinned in place with the Fix tool |
> Start at the origin, the little point in the middle. Parts built around it are much easier to mirror and assemble.
## Common mistakes
- Tiny gaps between lines, so the shape will not fill in.
- Typing sizes before constraints. Constrain first, then dimension.
- One giant sketch with everything in it. Several simple ones are easier to fix.
- Adding a rule that fights another one. Fusion warns you, so undo it.`,
t:"Sketch a 40 x 20 mm rectangle with a 3.4 mm hole in the exact middle. Make every line black."};
GUIDE["cad1-1"]={b:`
Now give the sketch some thickness. Most robot parts are only four moves: extrude, hole, fillet, chamfer.
## The four moves
| Tool | Key | Use it for |
| Extrude | E | Turn a flat shape into a solid, or cut through one |
| Hole | H | Screw holes, with the right size already known |
| Fillet | F | Round an inside corner so it does not crack |
| Chamfer | (menu) | Slant an edge so parts slide together |
## Good habits
- Add holes with the **Hole** tool, not by cutting circles. It is easier to change later.
- Leave fillets and chamfers for last. They break easily when you edit the shape.
- Name your bodies. "Body 14" helps nobody.
> Sharp inside corners are where parts snap. Even a 2 mm fillet makes a plate much stronger.`,
t:"Open CAD practice and model the first beginner part. Upload it and try for 90."};
GUIDE["cad2-0"]={b:`
A printer is not perfect. If you draw a 5 mm hole for a 5 mm shaft, it will not fit. You have to leave a little room.
## Good starting numbers for our printer
| What you want | Add this much room |
| Slides or spins easily | 0.3 to 0.4 mm |
| Snug, pushes in by hand | 0.15 to 0.2 mm |
| Tight, needs a press | 0 to 0.1 mm |
| M3 screw passes through | Draw 3.4 mm |
| M3 heat-set insert | Check the insert's data sheet, often about 4 mm |
These are starting points. Every printer and plastic is a bit different, so print a small test first.
## Make it strong
- Walls of at least 3 mm for parts that hold load.
- Layers are like a stack of paper. They peel apart easily, so do not pull them away from each other.
- A slope that leans out up to 45 degrees from straight up prints fine. Flatter ones need support.
> Lay a hook on its side to print it. Then the layers run along the hook instead of across it.`,
t:"Print a block with holes at 3.0, 3.2, 3.4 and 3.6 mm. See which one lets an M3 screw drop through."};
GUIDE["cad2-1"]={b:`
Robots change every week. These tools let you change a part in seconds instead of drawing it again.
## User parameters
1. Open **Modify > Change Parameters**.
2. Click the plus and add a name, like \`wall\` with the value 3 mm.
3. Type \`wall\` instead of 3 in your sketches.
Now change it once and every wall updates.
## Which file do I send?
| File | Use it for |
| F3D | Our own Fusion file, with full history |
| STEP | Sharing exact shapes with any CAD program |
| STL or 3MF | Printing. It is only triangles, so it is hard to edit |
| DXF | Flat shapes for a laser cutter or router |
> Need the same hole eight times? Draw one and use Pattern. Need a left and a right? Draw one and use Mirror.`,
t:"Make a plate with a parameter for its length. Change the number and check that the holes stay in the right place."};
GUIDE["cad4-0"]={b:`
Printing is like a hot glue gun moved by a robot. It draws one thin layer, then the next on top.
## From model to part
1. In Fusion, right click the body and choose **Save As Mesh**.
2. Open it in **Bambu Studio**.
3. Turn the part so its flattest side is down.
4. Pick the filament and a 0.2 mm layer height.
5. Click **Slice**, then look through the layers before you print.
6. Watch the first layer finish.
| Filament | Good for | Watch out |
| PLA | Quick test parts | Softens in a hot car, snaps |
| PETG | Most robot parts | Sticks very hard to some plates |
| TPU | Soft, grippy parts | Prints slowly |
> If the first layer looks bad, stop the print. It will not fix itself.`,
t:"Slice a part twice, standing up and lying down. Compare the time and the plastic used."};
GUIDE["cad4-1"]={b:`
A strong print is about **where** the plastic goes, not only how much.
## Settings to start with
| Part | Walls | Infill |
| Test fit | 2 | 10 to 15% |
| Normal bracket | 4 | 25% |
| Gear, hub or arm | 5 or 6 | 40% or more |
Adding walls usually helps more than adding infill, because bending pulls hardest on the outside skin.
## Fixing common problems
| You see | Try this |
| Corners lift | Wash the plate, add a brim, keep the room warm |
| Thin hairs | Dry the filament |
| Layers split | Print hotter, use less fan |
| Holes too small | Make them 0.2 mm bigger in CAD |
> Print a small test of the tricky corner before a 6 hour print.`,
t:"Print two small hooks, one lying down and one standing up. Pull on both until they break."};
GUIDE["cad3-0"]={m:["shaft"],b:`
An assembly is your whole robot built on the screen. **Joints** tell Fusion how the parts are allowed to move.
## Pick the right joint
| Joint | Moves like | Robot example |
| Rigid | Not at all | A bracket bolted to the frame |
| Revolute | A door hinge | An arm, a wheel, a gear |
| Slider | A drawer | A linear slide |
| Cylindrical | A drawer that also spins | A shaft before the collars are on |
## Order that works
1. Insert the frame first and **ground** it so it cannot move.
2. Turn each part into a **component** before you joint it.
3. Joint parts by the centers of their holes.
4. Drag things to check that they move the right way.
> Get motors, gears and channel from the vendor's STEP files. They are already the right size, down to every hole.`,
t:"Joint a wheel to a shaft with a revolute joint, then spin it with your mouse."};
GUIDE["cad3-1"]={b:`
Finding a mistake on the screen costs a minute. Finding it after cutting metal costs a day.
## Check these before you make anything
1. **Inspect > Interference.** Does anything overlap?
2. Move every joint from end to end. Does the arm hit the frame?
3. Can a hex key actually reach each screw?
4. Will it fit in the 18 inch starting box?
5. Is the center of mass low and near the middle?
> Add real screws to the model. You will notice right away when a nut has no room.
## Bearing pockets
Draw the pocket close to the bearing's outside size, then print a thin ring to test it. If the bearing falls out, make it 0.1 mm smaller. If you need a hammer, make it 0.1 mm bigger.`,
t:"Run an interference check on any assembly and fix one overlap."};

GUIDE["build1-0"]={m:["m3"]};
GUIDE["build1-1"]={m:["m3"]};
GUIDE["build2-0"]={b:`
You only need a few tools for almost every job on Hyperion.
| Tool | What it does | Our size |
| Hex key or hex driver | Turns the screw head | 2.5 mm socket head, 2 mm button head |
| Wrench or nut driver | Holds the nut still | 5.5 mm |
| 1.5 mm hex key | Turns set screws | M3 set screws |
| Calipers | Measures to 0.01 mm | |
| Flush cutters | Trims zip ties and prints | |
## Using calipers
1. Close them and press **zero**.
2. Check that the screen says mm, not inches.
3. Close the big jaws gently around the outside of the part.
4. Use the small jaws for holes, and the thin rod at the end for depth.
> Two hands, two tools. One holds the nut, the other turns the screw.
Never use a hex key with a rounded tip. It will ruin the screw head.`,
t:"Measure a 5 mm hex shaft, an M3 screw and the wall of a channel. Write down all three."};
GUIDE["build2-1"]={b:`
These tools cut, squeeze or shape metal. Ask a trained person the first time.
## Drilling and tapping an M3 hole
1. Mark the spot and dent it with a center punch so the bit will not wander.
2. Clamp the part. Never hold it with your hand.
3. Drill 2.5 mm if you will cut threads, or 3.4 mm if the screw should slide through.
4. Add a drop of cutting oil.
5. Turn the tap in half a turn, then back a quarter turn to break the chip.
6. Deburr the edge so nobody gets cut.
> If the tap gets hard to turn, back it out. Taps are brittle and snap off inside the hole.
## Crimping
Strip about 3 mm of wire, slide it into the metal pin, then squeeze with the crimper that matches that pin. Tug it. A good crimp does not move.`,
t:"Drill and tap one hole in a scrap plate, then thread an M3 screw in by hand."};
GUIDE["build3-0"]={m:["structure","m3"],b:`
Things come loose for two reasons: they shake, or they were only held in one place.
## Choose how to join two parts
| Way | Best for | Can you take it apart? |
| Screw and nylock nut | Almost everything | Yes, many times |
| Screw into a tapped hole | Metal at least 3 mm thick | Yes, some times |
| Screw into a heat-set insert | Printed parts | Yes, many times |
| Screw into bare plastic | Quick tests only | The threads wear out |
| Zip tie | Wires | Cut it |
## Rules that work
- Use at least two screws per joint. One screw is a hinge.
- Spread the screws apart. Wide is stronger than close together.
- Add a **gusset** to any corner that carries load.
- Put a nut or an insert in plastic, never only the screw.
## Putting in a heat-set insert
1. Set the iron to about 225 °C for PLA or 245 °C for PETG, which is 10 to 20 °C above the printing temperature.
2. Rest the insert on the hole with the narrow side down.
3. Let the heat pull it in. Push gently, about 5 seconds.
4. Stop just below the surface and press it flat with a cold metal block.`,
t:"Bolt two bars together with one screw, then with two. Try to twist each one."};
GUIDE["build3-1"]={m:["shaft"],b:`
A shaft carries the spin from the motor to the wheel, gear or arm. Three things must be true.
1. It is held up in **two** places, so it cannot wobble.
2. It cannot slide sideways, thanks to collars or clamps.
3. It cannot spin inside the gear or hub, thanks to its hex shape.
## The parts on a REV shaft
| Part | Job |
| 5 mm hex shaft | Carries the spin. Gears cannot slip on a hex |
| Pillow block or bearing | Lets the shaft spin smoothly |
| Spacer | Fills the gap so the gear stays put |
| Shaft collar | Clamps on the end so nothing slides off |
> Slide the **Pull apart** control on the model to see the order. Then build it in the same order.
## Common mistakes
- Only one bearing. The shaft tips and the gears skip.
- Collar pushed too hard against the bearing. Leave a paper-thin gap.
- Set screw on a round shaft with no flat spot. It will slip.`,
t:"Build the shaft from the model with a gear in the middle. Spin it. It should turn for at least two seconds."};
GUIDE["build5-0"]={m:["compound"],b:`
A motor turns electricity into spin. Ours is the **REV HD Hex**. It is very fast and quite weak, so we always put gears after it.
| HD Hex motor | Number |
| Speed with no load | 6000 rpm |
| Stall torque | 0.105 N·m |
| Encoder | 28 counts per turn of the motor |
## Speed or strength
You can trade one for the other, but you cannot have more of both. Gears that make it 4 times slower also make it about 4 times stronger.
- **Fast and light:** flywheels, intakes. Use a small reduction.
- **Slow and strong:** arms, lifts, climbing. Use a big reduction.
## Do not stall it
When a motor is pushed so hard that it stops, all the power turns into heat. A few seconds can ruin it. If a motor smells or feels too hot to hold, stop and find out why.
> Motors work best at about half to three quarters of their top speed. If yours is crawling at full power, add more reduction.`,
t:"Hold a wheel gently while a motor runs at 30% power. Feel it get weaker as it speeds up and stronger as it slows."};
GUIDE["build5-1"]={m:["claw"],b:`
A servo is a small motor with gears and a brain inside. You tell it an angle and it goes there and holds.
| Mode | You send | It does |
| Angle (normal) | A position from 0 to 1 | Moves there and holds |
| Continuous | A power from -1 to 1 | Spins like a motor |
## Setting one up
1. Use the REV programmer to pick the mode.
2. Send position 0.5 so it sits in the middle.
3. Now push the horn on, with the claw half open.
4. Find the two safe end positions and write them in your code.
> Always center the servo **before** you attach the horn. Otherwise it may slam into the frame.
## Keep servos alive
- Do not make it push against a hard stop all match.
- Carry the weight with a bearing, not with the servo's shaft.
- Match the spline. REV servos use 25 teeth.`,
t:"Program a servo to move between 0.3 and 0.7 when you press a button."};
GUIDE["build6-0"]={m:["mecanum","wheels"],b:`
The drivetrain is the robot's legs. If it is bad, nothing else matters.
| Type | Slides sideways? | Pushing | Notes |
| Tank (traction wheels) | No | Strong | Simple and tough |
| Mecanum | Yes | Medium | What most FTC teams use, ours too |
| X-drive (omni wheels) | Yes | Medium | Fast, harder to build |
| Swerve | Yes | Strong | Eight motors or servos. Advanced |
## Why mecanum can slide
Each wheel has rollers set at 45 degrees. A spinning wheel pushes partly forward and partly sideways. When the four wheels work together, the parts you do not want cancel out.
| Move | Front left | Front right | Back left | Back right |
| Forward | + | + | + | + |
| Slide right | + | - | - | + |
| Turn right | + | - | + | - |
> Seen from above, the rollers must make an **X**. If they make a diamond, swap the wheels.`,
t:"Watch the mecanum model. Pause it while it slides right and check each wheel with the table."};
GUIDE["build6-1"]={m:["chain","mecanum"],b:`
A smooth drivetrain comes from careful building more than fancy parts.
## Build checklist
1. Measure both diagonals of the frame. They should match within 1 mm.
2. Every wheel shaft has two supports.
3. Spin each wheel by hand. It should coast, not grind.
4. All four wheels touch a flat table.
5. The battery sits low and near the middle.
## Direct drive or chain?
| | Direct drive | Chain or belt |
| Parts | Few | More |
| Space | Motor sits next to the wheel | Motor can go anywhere |
| Problems | A hit bends the gearbox shaft | Needs the right tension |
## How fast should it be?
Speed = wheel distance per turn x turns per second. Our 104 mm wheels travel about 327 mm each turn. At 300 rpm that is 5 turns a second, or about 1.6 m/s. That is a good, controllable speed.`,
t:"Roll the robot forward 5 floor tiles without steering it. How far did it drift to one side?"};
GUIDE["build7-0"]={b:`
Good teams do not guess. They try cheap versions first, then build the best one.
## From idea to robot
1. **List what it must do.** "Pick up a ball in under 1 second."
2. **Brainstorm.** Everyone draws ideas. No idea is bad yet.
3. **Prototype.** Cardboard, wood, zip ties. One afternoon, not one week.
4. **Test and write down numbers.**
5. **Choose** with a decision matrix.
6. **CAD, build, test again.**
## Decision matrix example
Score each idea from 1 to 5, multiply by how important it is, then add up.
| | Speed (x3) | Easy to build (x2) | Reliable (x3) | Total |
| Claw | 2 | 4 | 3 | 23 |
| Roller intake | 5 | 3 | 4 | 33 |
> Save every prototype photo and number. They are exactly what judges want to see.`,
t:"Make a decision matrix for two ways to pick up a ball. Use at least three things to score."};
GUIDE["build7-1"]={b:`
Something will break at an event. The winning team is the one that fixes it in five minutes.
## Make it easy to fix
- Build in **modules**. The intake should come off with four screws.
- Leave room for tools. If a hex key cannot reach it, move it.
- Use one screw size everywhere. Ours is M3.
- Bring spares of anything that broke once.
## Make it hard to break
- **Triangles** do not fold. Add a diagonal brace to tall frames.
- Hard stops protect motors and wires.
- Keep important parts inside the frame, not sticking out.
## Before every event
1. Check every screw with a hex key.
2. Tug every wire.
3. Run each mechanism 50 times in a row.
4. Pack the spare parts box.
> Mark tightened screws with a paint pen line across the head and the plate. If the line breaks, the screw moved.`,
t:"Time how long it takes to swap one drive motor. Then make a change that cuts the time in half."};

GUIDE["wire1-0"]={m:["wiring","hubs"],b:`
The Control Hub is the brain. Everything else either gives it power, tells it something, or does what it says.
| Part | Like a body part | Job |
| Battery | Heart | Gives 12 V of power |
| Main power switch | | Turns the whole robot on and off |
| Control Hub | Brain | Runs your code |
| Expansion Hub | Extra hands | 4 more motors, 6 more servos |
| Motors and servos | Muscles | Move things |
| Sensors and camera | Eyes and touch | Report what is going on |
| Driver Hub | Ears | Receives what drivers press, over Wi-Fi |
## How the signal travels
Controller, then Driver Hub, then Wi-Fi, then Control Hub, then motor. This happens many times each second.
> Click any cable in the 3D model to see its name and its job.
## This season's limits
- One 12 V battery and one main power switch.
- At most 8 motors and 8 servos on the robot.`,
t:"Follow one wire on the real robot from end to end. Say what it carries."};
GUIDE["wire1-1"]={m:["wiring"],b:`
Every plug has one correct home. The hub has labels printed beside each port.
## The left side: power and motors
| Port | How many | Plug | What goes here |
| Battery | 2 | XT30, yellow | Power in, and power out to an Expansion Hub |
| Motor 0 to 3 | 4 | JST VH, 2 wires | Motor power |
| Encoder 0 to 3 | 4 | JST PH, 4 wires | The encoder of the **same** motor |
## The front: servos
| Port | How many | Plug | What goes here |
| Servo 0 to 5 | 6 | 3 pins | Servos |
| +5V power | 2 | 3 pins | Extra 5 V for lights or a USB hub |
## The right side: sensors
| Port | How many | Plug | What goes here |
| I2C 0 to 3 | 4 | JST PH, 4 wires | Color and distance sensors, Pinpoint |
| Digital 0 to 7 | 4 plugs, 2 channels each | JST PH, 4 wires | Touch and magnetic sensors |
| Analog 0 to 3 | 2 plugs, 2 channels each | JST PH, 4 wires | Potentiometers, some absolute encoders |
| RS485 | 2 | JST PH, 3 wires | Link to the Expansion Hub |
| UART | 2 | JST PH, 3 wires | Debugging only. Leave it empty |
## The back: computer plugs
USB for a webcam, USB-C for a laptop, and HDMI for a screen.
> I2C port 0 already holds the hub's built-in motion sensor. Put the Pinpoint on port 1, 2 or 3.`,
t:"Cover the labels on a hub photo and name each port from memory. Then check."};
GUIDE["wire1-2"]={m:["plugs","wiring"],b:`
There are only seven kinds of cable on Hyperion. Learn the colors and you can fix almost anything.
| Cable | Wires | What each wire does |
| **Battery (XT30)** | Red, black | Red is +12 V. Black is ground, the way back |
| **Motor power (JST VH)** | Red, black | Up to 12 V. The hub flips it to reverse the motor |
| **Encoder (JST PH)** | Black, red, white, blue | Ground, 3.3 V, two count signals |
| **I2C sensor (JST PH)** | Black, red, white, blue | Ground, 3.3 V, data (SDA), clock (SCL) |
| **Digital sensor (JST PH)** | Black, red, white, blue | Ground, 3.3 V, two on or off signals |
| **Servo extension (PWM)** | Black, red, white | Ground, 5 V, signal |
| **REV Smart Servo's own cable** | Black, black, white | Power and ground are both black, white is signal |
| **RS485** | Black, white, blue | Ground, B, A. Hub to hub messages |
## Why some wires are thick
More current needs a thicker wire, like a wider hose for more water. The rules set a smallest size:
| Wire | Smallest allowed |
| Main battery power and our motors | 18 AWG |
| Servos | 22 AWG |
| Sensors and encoders | 28 AWG |
A **smaller** AWG number means a **thicker** wire. Wires that come attached to a legal part are fine as they are.
## Why encoders need two signals
The two signals (channel A and channel B) switch on and off as the motor turns. The hub counts the clicks to know how far it went. It checks which one clicked first to know the direction.
## Servo plugs can go in backward
They have no lock. Line up the white wire with the S on the hub. A backward servo will not move, but it usually survives.
> Encoder, I2C, digital and analog cables all use the same plug. They will fit in the wrong port, so read the label every time.`,
t:"Lay out one of each cable. Mix them up and sort them by what they do in under a minute."};
GUIDE["wire1-3"]={m:["wiring","hubs"],b:`
Wire the robot in this order. Then a mistake is easy to find because you only added one thing.
## Step by step
1. Switch **off**. Battery unplugged.
2. Mount the hub where you can see its light and reach its ports.
3. Battery to switch, switch to the hub's battery port.
4. Drive motors to motor ports 0, 1, 2, 3. Write down which is which.
5. Each encoder cable goes next to its own motor's plug.
6. Servos, white wire to the S on the hub.
7. Sensors.
8. Expansion Hub: one XT30 cable for power and one 3 wire RS485 cable for data.
9. Webcam to USB.
10. Tug every plug. Then power on.
## Our port map
Copy this table into the notebook and fill it in for your robot. The names must match the code exactly.
| Port | Name in code |
| Motor 0 | frontLeft |
| Motor 1 | frontRight |
| Motor 2 | backLeft |
| Motor 3 | backRight |
| I2C 1 | pinpoint |
## Read the hub's light
| Light | Meaning |
| Solid blue | On, waiting for the Driver Hub or a program |
| Solid green | Running and connected. An Expansion Hub also blinks blue to show its number |
| Blinking blue | It lost the connection. It clears by itself when it is back |
| Blinking orange | Battery under 7 V. Change it |
| Off | No power. Check the switch, the battery and the fuse |
> Test each motor alone at 20% power before you drive. Fix a wrong direction in code, not by swapping wires.`,
t:"Fill in a port map for our current robot. Check it against the configuration on the Driver Hub."};
GUIDE["wire2-0"]={m:["plugs"],b:`
Most "the code is broken" problems are really a loose plug.
## Three checks for every connector
1. **Right way round.** Red to red, black to black. XT30 and JST plugs only fit one way, so never force them.
2. **All the way in.** You should feel or hear a click.
3. **Tug test.** Pull gently on each wire. Nothing should move.
## Short circuits
If red touches black, all the battery's current rushes through at once. The wire gets hot enough to burn, and the fuse should pop.
- Cover bare metal with heat shrink or tape.
- Never cut both battery wires at the same time with one snip.
- Keep loose screws and metal chips away from the hubs.
> A popped fuse is a clue, not the problem. Find the short before you put in a new one. Always use the same size. Rule R604 does not allow a bigger one.`,
t:"Have a friend loosen one plug on a robot. Find it using only the tug test."};
GUIDE["wire2-1"]={m:["slide"],b:`
Neat wiring is faster to fix and harder to break. It also makes inspectors and judges smile.
## Five habits
1. **Label both ends.** Tape that says "LF motor" saves ten minutes in the pit.
2. **Plan a path** along the frame, away from wheels, gears and chains.
3. **Tie it down** every 5 to 8 cm. Snug, not crushing.
4. **Leave a service loop**, a little extra wire, by each plug.
5. **Give moving parts slack.** Move the arm all the way both ways and watch the wire.
## Wires on moving parts
| Where | What works |
| Linear slide | A coiled cable or a cable chain |
| Arm joint | Run the wire close to the pivot, with a loose loop |
| Turret | A loose wrap, and a turn limit in the code |
## Static shocks
Driving on foam tiles builds up static, which can make a hub disconnect. Keep plugs away from the metal frame, and use an approved grounding strap. Only one approved strap may connect the frame.
> Take a photo of the finished wiring. It helps you fix it, and it looks great in the portfolio.`,
t:"Pick the messiest 20 cm of wire on the robot. Label it, route it and tie it down."};

GUIDE["build4-0"]={m:["gears","idler","compound","bevel","worm"],calc:1,b:`
Gears pass spin from one shaft to another. They can also trade speed for strength.
## The one rule to remember
**Big gear on the output = slower and stronger. Small gear on the output = faster and weaker.**
Gear ratio = teeth on the driven gear ÷ teeth on the driver gear.
| Driver | Driven | Ratio | Speed | Strength |
| 45 teeth | 90 teeth | 2 : 1 | Half | Double |
| 60 teeth | 60 teeth | 1 : 1 | Same | Same |
| 90 teeth | 30 teeth | 1 : 3 | Triple | One third |
## Gears that touch spin opposite ways
Add an **idler** in the middle and the outside gears spin the same way. The idler does not change the ratio at all, no matter how many teeth it has.
## Compound trains: big ratios in a small space
Put two gears on the same shaft. Then **multiply** the ratios. In the model, 30 to 90 is 3 : 1, and it happens twice, so 3 x 3 = **9 : 1**.
> Mistake to avoid: do not add the ratios. Multiply them.
## Turning a corner
| Gear | Turns the spin 90 degrees | Special |
| Bevel gears | Yes | Efficient. Needs a stiff mount |
| Worm gear | Yes | Huge ratio. It usually cannot be pushed backward, so an arm stays up |
## Spacing REV gears
Our REV gears have a 0.75 mm module. Distance between shafts = (teeth + teeth) x 0.375 mm. A 45 and a 90 need 50.6 mm. Too close and they bind. Too far and they skip.`,
t:"Guess the ratio of a 15 tooth gear driving a 72 tooth gear. Then check it with the calculator."};
GUIDE["build4-1"]={m:["belt","chain","rack","slide","turret"],b:`
When two shafts are far apart, gears will not reach. Use a belt or a chain.
| | Belt | Chain | Gears |
| Noise | Quiet | Louder | Medium |
| Distance | Far | Far | Close only |
| Strength | Good | Very strong | Strong |
| Needs | The exact belt length | A master link, some slack | Exact spacing |
| Direction | Same way | Same way | Opposite |
The ratio works just like gears. Count teeth on the pulleys or sprockets.
## Chain tips
- We use **#25 chain** with REV sprockets. Links are 6.35 mm apart.
- Use an even number of links so the ends join.
- Push the middle with a finger. It should move about 5 mm. Too loose and it jumps teeth.
- Keep both sprockets in a perfectly straight line.
## Belt tips
- At least 6 teeth should touch the small pulley.
- The belt must match the pulley. A 5 mm HTD belt does not fit a GT2 pulley.
## Turning spin into a straight line
- **Rack and pinion:** a gear rolls along a flat toothed bar.
- **String and spool:** a motor winds a string to pull a slide.
Distance moved each turn = the distance around the gear or spool.`,
t:"Push on the chain or belt of any robot nearby. Is it too tight, too loose or just right?"};
GUIDE["mech2-0"]={b:`
A planetary gearbox looks like a tiny solar system. The **sun** gear is in the middle, **planets** roll around it, and a **ring** wraps around the outside.
## How it slows things down
1. The motor spins the sun gear.
2. The planets are squeezed between the sun and the ring, which cannot move.
3. So they have to walk around in a circle.
4. The **carrier** holds the planets. It turns slowly, and that is the output.
Ratio = 1 + (ring teeth ÷ sun teeth).
## Why robots love them
- Several planets share the load, so a small gearbox is very strong.
- The output lines up with the motor, which saves space.
- You can stack them to get a bigger ratio.
> In the 3D explorer above, slow it down and follow just one planet with your eyes.`,
t:"Use the explorer to build a gearbox close to 20 : 1. How many ways can you do it?"};
GUIDE["mech2-1"]={m:["compound"],b:`
The REV **UltraPlanetary** snaps onto the HD Hex motor. You pick up to three cartridges and stack them.
| Cartridge name | Real ratio | Speed after it, alone |
| 3 : 1 | 2.89 : 1 | about 2070 rpm |
| 4 : 1 | 3.61 : 1 | about 1660 rpm |
| 5 : 1 | 5.23 : 1 | about 1150 rpm |
Multiply the **real** numbers in your code, not the names.
## Good stacks to start with
| Job | Stack | Real ratio | Free speed |
| Flywheel | 3 | 2.9 | 2071 rpm |
| Mecanum drive | 4 and 5 | 18.9 | 317 rpm |
| Lift | 4 and 5 | 18.9 | 317 rpm |
| Arm | 3, 4 and 5 or more, plus gears | 54.8 | 109 rpm |
## Building one
1. Clean parts, thin layer of grease.
2. Put the pinion on the motor shaft.
3. Stack the cartridges. The one with the **highest** ratio goes closest to the motor.
4. Add the output stage.
5. Use long M3 screws that go through all of it. Tighten in a star pattern.
> Encoder counts for one output turn = 28 x the real ratio. For a 4 and 5 stack that is about 530.`,
t:"Work out the free speed of a 5 : 1 cartridge alone using the real number. Check it with the calculator in the gears lesson."};
GUIDE["mech3-0"]={m:["arm","fourbar","claw"],b:`
An arm is a lever. The longer it is and the heavier the end, the harder it is to lift.
## How much torque do I need?
Torque = weight x distance from the pivot.
**Example:** a 1 kg claw, 0.4 m from the pivot. 1 kg weighs about 9.8 N. So 9.8 x 0.4 = **3.9 N·m**.
Now pick a motor and gears that can give at least **twice** that.
> The worst spot is when the arm is level with the floor. Straight up needs almost no torque.
## Make it easier for the motor
- Build the end light. Print it or use thin plate.
- Add a **counterbalance**, like rubber tubing or a spring, that pulls up.
- Use a big gear on the arm. In the model, 15 to 125 gives over 8 : 1.
## Arm or four-bar?
| | Simple arm | Four-bar |
| What the claw does | Tilts as it goes up | Stays level |
| Parts | Few | Two equal links and two plates |
| Best for | Flipping things over | Setting things down gently |
## Claws
Use one servo and a pair of gears so both fingers close together. Wrap the fingers around the ball, because grip pads alone let it slip.`,
t:"Hold a water bottle close to your body, then at arm's length. That is torque."};
GUIDE["mech3-1"]={m:["slide","rack"],b:`
A lift is a stack of slides that push out like a telescope.
## Two ways to run the string
| | Continuous | Cascade |
| Which stage moves first | The easiest one | All together |
| Speed | Slower | Faster. The top moves 2 or 3 times as far as the string |
| Load on the motor | Lower | Higher |
| Strings | One long one | One for each stage |
## Build tips
1. Mount both sides exactly parallel, or they will jam.
2. Use strong braided string and tie a knot that cannot slip.
3. Pull it back down with a second string. Do not trust gravity.
4. Put a magnetic switch at the bottom so the robot always knows where zero is.
5. Stop in code **before** the slide hits its end.
## How fast will it go?
Height per second = distance around the spool x turns per second.
**Example:** a spool that is 112 mm around at 300 rpm (5 turns each second) pulls 560 mm of string every second.
> A bigger spool is faster but weaker, just like a bigger gear.`,
t:"In the slide model, pause at the top. Which string pulls the middle stage, and which pulls the last one?"};
GUIDE["mech4-0"]={m:["intake","wheels"],b:`
An intake grabs game pieces off the floor. The best ones work even when the driver is a little bit off.
**Touch it, own it.** If a ball touches the intake, it should go in.
## Parts of a roller intake
1. A motor spins the rollers so the bottom moves **toward** the robot.
2. Soft wheels squeeze the ball a little. That is **compression**.
3. A ramp or second roller carries it up.
4. A sensor tells the code that it is inside.
## How much squeeze?
| Squeeze | What happens |
| None | The wheels slip and the ball stays put |
| About 5 to 10 mm | Usually just right for soft wheels |
| Too much | The motor stalls or the ball jams |
The pollen ball is about 71 mm wide. In our model the gap under the roller is 61 mm.
## Make it better
- Wider is better. It forgives bad aim.
- Run it faster than the robot drives, or it will push balls away.
- Add a reverse button to spit out jams.
- Let it float up and down a little on the floor.`,
t:"Prototype with a drill, a shaft and two soft wheels. Try three different gaps and write down which one grabs best."};
GUIDE["mech4-1"]={m:["shooter","turret","field"],b:`
A flywheel shooter works like a pitching machine. A heavy wheel stores spin, then hands some of it to the ball.
## What decides where the ball goes
| Thing | What it changes |
| Wheel speed | How far |
| Hood angle | How high |
| Squeeze | How well the ball grabs |
| Same speed every time | How accurate |
With one wheel and a hood, the ball leaves at about **half** the speed of the wheel's edge.
**Example:** a 90 mm wheel at 2071 rpm. Its edge moves at 9.8 m/s, so the ball leaves near 4.9 m/s. Real shots are a bit slower.
## Get the same shot every time
1. Set the wheel's **speed** in code with \`setVelocity\`, not just power. A tired battery changes power, not your target speed.
2. Wait until it is up to speed before you feed the ball.
3. Add weight to the wheel so it slows down less with each shot.
4. Keep the squeeze the same on the left and right.
## Turrets
A turret aims without turning the whole robot. Limit how far it turns so the wires do not wrap up. The camera or odometry tells it where to point.
> Never stand in front of a shooter, and always wear glasses when it is on.`,
t:"Shoot ten balls at one speed. Measure how spread out they land. Change one thing and try again."};

GUIDE["code0-0"]={b:`
You need three things: a laptop, a USB-C cable and about an hour for the first setup.
## Three ways to write code
| Tool | Looks like | Best for |
| Blocks | Puzzle pieces in a web browser | Your very first program |
| OnBot Java | Real Java in a web browser | Quick fixes, no install |
| Android Studio | A full program on your laptop | Our team code, Road Runner and Pedro Pathing |
## Set up Android Studio
1. Install Android Studio from Google's site.
2. Get our team's copy of the **FtcRobotController** project from GitHub.
3. Open it and wait for the first **Gradle sync**. It can take 10 minutes.
4. Our files live in **TeamCode > java > org.firstinspires.ftc.teamcode**.
5. Plug in the Control Hub, or join its Wi-Fi, and press the green play button.
## The configuration
On the Driver Hub, open **Configure Robot** and give every device a name. The name in code must match exactly, even capital letters.
> \`frontLeft\` and \`FrontLeft\` are two different names. This is the most common first day error.`,
t:"Open the project and find the TeamCode folder. Make a new Java class with your name in it."};
GUIDE["code0-1"]={b:`
Every programmer makes mistakes all day. The skill is finding them quickly.
## Two kinds of problems
| Kind | What you see | What to do |
| Build error | Red text, will not send to the robot | Click the first error. Often a missing ; or } |
| Bug | It runs but does the wrong thing | Print values with telemetry until you find where it goes wrong |
## Fix a bug in five steps
1. Say what should happen and what did happen.
2. Make it happen again on purpose.
3. Print the numbers you think are wrong.
4. Change **one** thing.
5. Test again.
## Git: a time machine for code
- **Commit:** save a snapshot with a short note, like "claw opens on X".
- **Push:** send it to GitHub so the team has it.
- **Pull:** get what others changed. Do this first, every day.
- **Branch:** a safe copy to try ideas.
> Commit every time something works. At an event you can always go back to the last version that did.`,
t:"Delete one semicolon on purpose. Read the error, then fix it."};
GUIDE["code1-0"]={b:`
A robot program is called an **OpMode**. It has a part that runs once and a part that repeats very fast.
\`\`\`
@TeleOp(name = "My First")
public class MyFirst extends LinearOpMode {
  @Override
  public void runOpMode() {
    telemetry.addLine("Ready");      // runs once
    telemetry.update();
    waitForStart();                  // waits for the play button
    while (opModeIsActive()) {       // repeats until stop
      telemetry.addData("Time", getRuntime());
      telemetry.update();
    }
  }
}
\`\`\`
## Read it like a story
1. \`@TeleOp\` puts it in the driver list. \`@Autonomous\` puts it in the auto list.
2. Everything before \`waitForStart()\` happens when you press INIT.
3. The \`while\` loop is where the driving happens, many times each second.
> The robot must stay still until the match starts. During INIT, only set things up.
## Variables are labeled boxes
| Type | Holds | Example |
| \`int\` | Whole numbers | \`int ticks = 530;\` |
| \`double\` | Decimals | \`double power = 0.5;\` |
| \`boolean\` | True or false | \`boolean open = true;\` |
| \`String\` | Words | \`String side = "red";\` |`,
t:"Copy this program, run it, and change it so it shows your name."};
GUIDE["code1-1"]={b:`
Three steps to move anything: **find it, set it up, tell it what to do.**
\`\`\`
DcMotor left = hardwareMap.get(DcMotor.class, "left");
left.setDirection(DcMotor.Direction.REVERSE);
Servo claw = hardwareMap.get(Servo.class, "claw");
waitForStart();
while (opModeIsActive()) {
  left.setPower(-gamepad1.left_stick_y);
  if (gamepad1.a) claw.setPosition(0.7);   // open
  if (gamepad1.b) claw.setPosition(0.3);   // close
}
\`\`\`
## Numbers to know
| Command | Range | Meaning |
| \`setPower\` | -1 to 1 | Full backward to full forward |
| \`setPosition\` | 0 to 1 | One end of a servo to the other |
## Motor directions
Motors on the left and right are mirror images. Give both the same power and one spins backward. Reverse one side with \`setDirection\`.
> What should it do when the power is zero? \`BRAKE\` stops quickly. \`FLOAT\` lets it coast. Use BRAKE for arms and driving.`,
t:"Make one button run a motor forward and another run it backward. No button means stop."};
GUIDE["code2-0"]={m:["mecanum"],b:`
The code reads the sticks and turns them into wheel powers.
> Pushing a stick **up** gives a **negative** number. Put a minus sign in front of every \`stick_y\`.
## Mecanum drive
\`\`\`
double y  = -gamepad1.left_stick_y;   // forward
double x  =  gamepad1.left_stick_x;   // slide
double rx =  gamepad1.right_stick_x;  // turn
double max = Math.max(Math.abs(y) + Math.abs(x) + Math.abs(rx), 1);
frontLeft.setPower((y + x + rx) / max);
backLeft.setPower((y - x + rx) / max);
frontRight.setPower((y - x - rx) / max);
backRight.setPower((y + x - rx) / max);
\`\`\`
Dividing by \`max\` keeps every power at 1 or less, so the robot still goes the way you aimed.
## Robot-centric or field-centric?
| | Robot-centric | Field-centric |
| Stick up means | The way the robot faces | Away from the driver, always |
| Needs | Nothing extra | The hub's motion sensor (IMU) |
| Feels like | Driving a car | A character in a video game |
Most teams like field-centric. Add a button that resets the heading, in case it drifts.`,
t:"Drive a square while the robot always faces the same way. Then try it while it slowly spins."};
GUIDE["code2-1"]={b:`
Small touches make a robot much easier to drive.
## Slow mode
\`\`\`
double speed = gamepad1.right_bumper ? 0.35 : 1.0;
\`\`\`
Multiply every wheel power by \`speed\`. Hold the bumper to line up carefully.
## A toggle: press once for on, again for off
\`\`\`
if (gamepad1.xWasPressed()) clawOpen = !clawOpen;
claw.setPosition(clawOpen ? 0.7 : 0.3);
\`\`\`
\`xWasPressed()\` is true only at the moment you press, so holding the button does not flip it over and over.
## Good control choices
- Driver 1 drives. Driver 2 runs the arm, intake and shooter.
- Put the most used action under the strongest finger.
- One button should do a whole job, like "raise the lift to the top".
- Rumble the controller when a ball is inside or 30 seconds are left.
> Use a small **dead zone**. Ignore stick values under 0.05, so a worn controller cannot make the robot creep.`,
t:"Ask your driver which button is annoying. Move it, then let them test again."};
GUIDE["code3-0"]={b:`
In auto, the robot has to do everything alone for 30 seconds. Start simple and make it work every time.
## Three ways to know how far you went
| Way | How good | Why |
| Time | Poor | A full battery drives farther in the same time |
| Motor encoders | Good | Wrong if the wheels slip |
| Odometry | Best | Separate wheels measure the real movement |
## Drive with encoders
\`\`\`
int target = (int) (24 * TICKS_PER_INCH);   // 24 inches
motor.setTargetPosition(target);
motor.setMode(DcMotor.RunMode.RUN_TO_POSITION);
motor.setPower(0.5);
while (opModeIsActive() && motor.isBusy()) { telemetry.update(); }
\`\`\`
TICKS_PER_INCH = (28 x real gear ratio) ÷ (wheel diameter x 3.14).
For our 104 mm (4.09 in) wheels and an 18.9 gearbox: 530 ÷ 12.86 = **41.2 ticks per inch**.
## Turn with the IMU
The hub has a motion sensor that knows which way the robot faces. Turn until the heading is right, and slow down as you get close.
> Always put \`opModeIsActive()\` in your loops. Without it, the robot may not stop when the match does.`,
t:"Write an auto that only drives forward off the wall. Run it ten times. Did it work ten times?"};
GUIDE["code3-1"]={b:`
## State machine: a to-do list for the robot
The robot is always in one step. When that step is finished, it moves to the next.
\`\`\`
switch (state) {
  case DRIVE: if (atTarget())        { startShooting(); state = State.SHOOT; } break;
  case SHOOT: if (timer.seconds() > 2) { startParking(); state = State.PARK; } break;
  case PARK:  break;
}
updateDrive();   // keeps running every loop
\`\`\`
Nothing ever waits, so the arm can move while the robot drives.
## PID: slow down as you arrive
Think about a car stopping at a line. You do not hold the gas and slam the brakes. You ease off as you get closer.
| Letter | Looks at | Fixes |
| P | How far away am I? | Does most of the work |
| I | How long have I been off? | The last tiny bit. Often left at 0 |
| D | How fast am I closing in? | Stops it from overshooting |
| F | What push is always needed? | Gravity on a lift, or the speed of a flywheel |
\`\`\`
double error = target - position;
double power = kP * error + kD * (error - lastError) / dt + kF;
\`\`\`
## Tune it
1. Set everything to 0. For a lift, raise **F** until it just holds itself up.
2. Raise **P** until it gets there fast and wobbles a little.
3. Raise **D** until the wobble stops.
4. Only add **I** if it always stops a little short.`,
t:"Draw the states for tying your shoes. Then draw the states for one scoring cycle."};
GUIDE["code8-0"]={m:["field"],b:`
The best autos are not the fanciest. They are the ones that work every single time.
## Build it one piece at a time
1. **Leave the wall.** Easy points.
2. **Score the preload**, the pieces you start with.
3. **Park.**
4. Then add one more cycle. Then another.
Test each step ten times before you add the next. If it works 8 out of 10 times, it is not ready.
## Start in exactly the same spot
The robot only knows where it is if you place it correctly. Line it up with a tile seam or the wall, and write the start position down.
## One auto for red and blue
The field is mirrored, so do not write everything twice. Use one path and flip it.
\`\`\`
double side = red ? 1 : -1;
double scoreY       = side * 24;    // works when (0, 0) is the middle of the field
double scoreHeading = side * 45;
\`\`\`
Check which way this season's field is mirrored before you copy this. Pedro Pathing and Road Runner can both flip paths for you.
## Have a backup plan
- Put a **time limit** on every step. If the ball never arrives, move on.
- In the last 3 seconds, stop everything and park.
- Before the match, let the driver pick the side, the start spot and a delay with the controller.
> Ask your partner what their auto does. Two perfect autos that crash into each other score nothing.`,
t:"List every step of our auto. Beside each one, write what the robot should do if that step fails."};
GUIDE["code8-1"]={b:`
These tricks turn a slow auto into a fast one.
## Do two things at once
Raise the lift **while** you drive, and spin up the flywheel before you arrive. This saves more time than driving faster.
## Fast autos use these ideas
| Idea | Simple meaning |
| Feedforward | Start with the power you already know you need, then fix small errors |
| Motion profile | Speed up smoothly, cruise, slow down smoothly |
| Heading hold | Keep pointing one way while driving |
| Curved paths | Round the corner instead of stopping to turn |
| Relocalizing | Use a wall or an AprilTag to correct your position |
| Bulk read | Ask the hub for all its sensor values in one go, so the loop runs faster |
\`\`\`
for (LynxModule hub : hardwareMap.getAll(LynxModule.class))
  hub.setBulkCachingMode(LynxModule.BulkCachingMode.AUTO);
\`\`\`
## When it is off by a little
1. Check the start position first.
2. Is the battery full? Is a wheel loose?
3. Check odometry by pushing the robot by hand.
4. Only then change the tuning numbers.
> Record every test on video. You will see the wheel that slips or the arm that is late.
## Which path tool should we use?
| | Road Runner 1.0 | Pedro Pathing 3 |
| Style | Plans a timed path, then follows it | Always steers back toward the path |
| If bumped | Tries to catch up in time | Heads back to the path |
| Drive types | Mecanum, tank | Mecanum, swerve |
| Tuning | A set of tuning programs | AutoTune web page |
Both work well. Pick one and learn it deeply. Do not switch in the middle of the season.`,
t:"Watch a video of our auto. Find every moment when only one thing is moving."};
GUIDE["code5-0"]={m:["odometry"],b:`
**Localization** means the robot knows where it is on the field, like the blue dot on a phone map.
A position has three numbers, together called a **pose**:
- **x:** how far one way
- **y:** how far the other way
- **heading:** which way it faces
## How odometry works
Small free-rolling wheels touch the floor. They do not have motors, so they do not slip. Each has an encoder that counts how far it rolled. Many times each second, the code adds that tiny movement to the last position.
> In the 3D model, watch the forward wheel roll only when the robot goes forward, and the sideways wheel only when it slides.
## Three choices
| Setup | Parts | Notes |
| Drive encoders | None extra | Wheels slip, so it drifts a lot |
| Two pods and a gyro | 2 pods, Pinpoint or IMU | Simple and very accurate. Our pick |
| Three pods | 3 pods | Works without a gyro |
## Drift
Every tiny mistake adds up. After a long match, the robot may think it is a few inches from where it really is. Fix it by reading an AprilTag or by touching a wall you know.`,
t:"Close your eyes and take ten equal steps in a square. Did you end where you started? That is drift."};
GUIDE["code5-1"]={m:["odometry","sensors"],b:`
## Mounting the pods
1. One pod points **forward**. The other points **sideways**.
2. Press them to the floor with a spring so they never lift.
3. Keep them straight. A pod tilted by 2 degrees gives a wrong answer every time.
4. Put them near the middle of the robot, away from the drive wheels.
## The goBILDA Pinpoint
It reads both pods and its own gyro all the time and does the math, so your code does not have to.
- The **forward** pod plugs into the **X** port. The **sideways** pod plugs into the **Y** port.
- The Pinpoint plugs into I2C port **1, 2 or 3**. Port 0 is used by the hub's own sensor.
\`\`\`
GoBildaPinpointDriver odo = hardwareMap.get(GoBildaPinpointDriver.class, "pinpoint");
odo.setEncoderResolution(GoBildaPinpointDriver.GoBildaOdometryPods.goBILDA_4_BAR_POD);
odo.setOffsets(-84.0, -168.0, DistanceUnit.MM);      // measure yours!
odo.resetPosAndIMU();                                // robot must be still
// in the loop
odo.update();
Pose2D pos = odo.getPosition();
\`\`\`
## Offsets
The offsets tell the code how far each pod is from the center of the robot. Measure to the spot where the wheel touches the floor.
- X offset: how far left (+) or right (-) of center the forward pod is.
- Y offset: how far forward (+) or back (-) of center the sideways pod is.
## Test before you trust
1. Push the robot forward 48 inches. Does x say 48?
2. Push it left 48 inches. Does y go **up** by 48?
3. Spin it ten full turns on one spot. Does it still say it is near the same place?
If test 3 fails, the offsets are wrong. If 1 or 2 has the wrong sign, reverse that pod.`,
t:"Do the three push tests on Hyperion and write the results in the notebook."};
GUIDE["code6-0"]={b:`
**Road Runner** is a free library that drives smooth, planned paths. You need Android Studio and a tank or mecanum robot.
## Install the quickstart
1. Copy the [road-runner-quickstart](https://github.com/acmerobotics/road-runner-quickstart) project from GitHub.
2. Open \`MecanumDrive.java\`. Type in your four motor names and reverse the ones that need it.
3. Set which way the hub's logo and USB port face.
4. Pick how it knows its position: drive encoders, two or three pods, OTOS or Pinpoint.
## Tune it, in this order
| Program | What it finds |
| \`MecanumDirectionDebugger\` | Are all four motors going the right way? |
| \`ForwardPushTest\` | \`inPerTick\`: inches for each encoder tick |
| \`LateralPushTest\` | The same for sideways (drive encoders only) |
| \`ForwardRampLogger\` | \`kS\` and \`kV\`: the push needed to start and to keep going (pods only) |
| \`LateralRampLogger\` | Sideways movement (pods only) |
| \`AngularRampLogger\` | Track width and where the pods are |
| \`ManualFeedforwardTuner\` | \`kA\`: the push needed to speed up |
| \`ManualFeedbackTuner\` | How hard it corrects mistakes |
| \`SplineTest\` | The final check. It drives a smooth S curve |
> Do not skip steps. Each one uses the number from the step before. Tune with a charged battery on real field tiles.
**FTC Dashboard** shows live graphs in a web browser. Join the robot's Wi-Fi and open \`192.168.43.1:8080/dash\`. It is for practice only. Rule R704 does not allow it during matches.`,
t:"Run ForwardPushTest three times. Are the three answers close to each other?"};
GUIDE["code6-1"]={b:`
Road Runner uses **inches** and **radians**, with (0, 0) in the middle of the field.
\`\`\`
Pose2d start = new Pose2d(-60, 24, 0);
MecanumDrive drive = new MecanumDrive(hardwareMap, start);

Action toGoal = drive.actionBuilder(start)
    .splineTo(new Vector2d(-24, 40), Math.PI / 4)   // smooth curve
    .waitSeconds(0.2)
    .strafeTo(new Vector2d(-24, 12))                // slide
    .build();

waitForStart();
Actions.runBlocking(new SequentialAction(
    toGoal,
    shooter.fire(),                                 // your own action
    park));
\`\`\`
## Moves you will use most
| Command | What it does |
| \`lineToX(30)\` | Straight until x is 30 |
| \`strafeTo(vec)\` | Slide straight to a point |
| \`strafeToLinearHeading(vec, heading)\` | Slide and turn at the same time |
| \`splineTo(vec, direction)\` | Smooth curve |
| \`turn(Math.toRadians(90))\` | Turn on the spot |
| \`afterTime(0.5, action)\` | Start something half a second in |
## Do things together
- \`SequentialAction\`: one after another.
- \`ParallelAction\`: at the same time.
> Build all your paths **before** \`waitForStart()\`. Making a path takes time, and auto is only 30 seconds.
**MeepMeep** draws your path on a picture of the field on your laptop, so you can test ideas without the robot.`,
t:"Write a path that drives in a square and ends where it began. How far off is it?"};
GUIDE["code7-0"]={b:`
**Pedro Pathing** follows smooth curves and keeps steering back to the path, even if something bumps the robot. FTC team 10158 started it. Version 3 came out in fall 2026.
## What you need
- Mecanum or swerve drive
- Odometry: Pinpoint, two or three pods, OTOS or OctoQuad
- Android Studio. It does not work with Blocks or OnBot Java
## Install
1. In Android Studio choose **File > New > Project from Version Control**.
2. Paste \`https://github.com/Pedro-Pathing/Quickstart.git\`.
3. Let Gradle finish.
## Tune it with AutoTune
AutoTune is a web page that lives on the robot. Join the robot's Wi-Fi and open \`192.168.43.1:10158\`.
| Step | What you do | What it finds |
| 1. Drivetrain | Type the motor names and watch each wheel spin | Names and directions |
| 2. Localizer | Push it forward, push it left, then turn it 180 degrees | Pod directions and offsets |
| 3. Foresight | Let it drive | How it speeds up, brakes and follows a path |
After each step, open the **Java** tab, copy the numbers and paste them into \`Constants.java\`. Then do the drive tests.
> Older videos use Pedro 1 or 2. The code looks different there, with \`PathChain\` and lots of PID numbers. Check that a video says version 3.`,
t:"Open Constants.java and explain what each part is for: drivetrain, localizer and algorithm."};
GUIDE["code7-1"]={m:["field"],b:`
Pedro uses **inches**. (0, 0) is the **bottom left corner** of the field, and the field is 144 inches wide. A heading of 0 faces right, and 90 faces up.
\`\`\`
@Autonomous
public class MyAuto extends OpMode {
  private Follower follower;
  private final PoseFactory p = PoseFactory.degrees();
  private final Pose start = p.of(24, 24, 0);
  private final Pose score = p.of(48, 48, 90);
  private final Pose parkSpot = p.of(72, 48, 90);

  private Path toScore() { return line(start, score).linear(start, score); }
  private Path toPark()  { return line(score, parkSpot).linear(score, parkSpot); }

  @Override public void init() {
    Scheduler.reset();
    follower = Constants.create(hardwareMap);
    follower.setPose(start);
  }
  @Override public void start() {
    schedule(sequential(
        follow(follower, toScore()),
        shooter.fire(),                 // your own command
        follow(follower, toPark())));
  }
  @Override public void loop() {
    follower.update();                  // must run every loop
    Scheduler.execute();
  }
}
\`\`\`
\`sequential\`, \`parallel\` and \`follow\` come from **Ivy**, a small add-on made by the same people.
## Shaping the path
| Code | What it does |
| \`line(a, b)\` | Straight from a to b |
| \`curve(a, control, b)\` | Bends toward the control point without touching it |
| \`.linear(a, b)\` | Turns smoothly from a's heading to b's |
| nothing added | Faces the way it is driving |
## Use it in TeleOp too
\`follower.manual(forward, sideways, turn)\` lets the driver steer while Pedro keeps track of the position. Save the last auto pose so TeleOp starts out knowing where it is.
> Road Runner puts (0, 0) in the middle and Pedro puts it in the corner. Never copy numbers from one to the other.`,
t:"Change the line to a curve with one control point. Move that point and watch what happens."};
GUIDE["code4-0"]={m:["sensors"],b:`
Sensors let the robot check instead of guess.
| Sensor | Port | Tells you | Use it for |
| Touch | Digital | Pressed or not | Arm is all the way down |
| Magnetic switch | Digital | Magnet is near | Bottom of a lift |
| Distance | I2C | How far, up to 2 m | Finding a wall |
| Color | I2C | Color, and very close distance | Is a ball inside? |
| Potentiometer | Analog | An angle | Where an arm is at startup |
| Encoder | Encoder | How far something turned | Wheels, arms, lifts |
| IMU | Inside the hub | Which way it faces | Straight driving, field-centric |
## Read a color sensor
\`\`\`
NormalizedColorSensor eye = hardwareMap.get(NormalizedColorSensor.class, "eye");
double cm = ((DistanceSensor) eye).getDistance(DistanceUnit.CM);
boolean haveBall = cm < 3;
\`\`\`
## Pick a good threshold
Print the number with a ball and without one. Choose a value in the **middle**. Test it again under bright event lights.
> Touch sensors from REV read \`true\` when they are **not** pressed if you use them as a plain digital input. Test it before you trust it.`,
t:"Find the sensor value with and without a ball. Write both down and pick the middle."};
GUIDE["code4-1"]={m:["field"],b:`
A camera can find an **AprilTag**, a square code like a simple QR code. Because we know where each tag is on the field, the robot can work out where **it** is.
## What the camera tells you
| Value | Meaning |
| \`range\` | Distance to the tag, in inches |
| \`bearing\` | How far left or right the tag is |
| \`yaw\` | How tilted the tag looks |
| \`id\` | Which tag it is |
## Basic code
\`\`\`
AprilTagProcessor tags = AprilTagProcessor.easyCreateWithDefaults();
VisionPortal portal = VisionPortal.easyCreateWithDefaults(
    hardwareMap.get(WebcamName.class, "Webcam 1"), tags);
// in the loop
for (AprilTagDetection d : tags.getDetections())
  if (d.metadata != null) telemetry.addData("Tag " + d.id, d.ftcPose.range);
\`\`\`
## Make it work better
- Mount the camera firmly. Any wobble ruins the numbers.
- Lower the **exposure** so the picture does not blur when you move.
- **Calibrate** your camera, or use a common one that is already in the SDK, like the Logitech C270 or C920.
- Only trust a tag when the robot is moving slowly.
> Aim with \`bearing\`: turn until it reads zero. That alone makes a great auto-aim button.`,
t:"Print range and bearing on the Driver Hub. Walk a tag around and watch the numbers change."};
GUIDE["comp1-0"]={b:`
A strategy is a plan for scoring the most points in the time you have. A simple robot with a good plan often beats a fancy one.
## Find the best points
1. List every way to score.
2. Guess how many seconds each one takes.
3. Divide points by seconds. That is your **points per second**.
4. Build for the best one that you can do **reliably**.
| Way to score | Points | Seconds | Points per second |
| Example A | 20 | 16 | 1.25 |
| Example B | 5 | 3 | 1.67 |
## Count cycles
A cycle is one trip: pick up, drive, score. Two minutes is 120 seconds. At 12 seconds a cycle, you get 10. Save 2 seconds and you get 12.
> Penalties give points to the **other** side. One careless foul can undo a whole cycle.
## Before each match, agree on
- Who does what in auto, and where each robot starts
- Who scores where in TeleOp
- When to stop and get ready for the end`,
t:"Watch one match and time three cycles for one robot. What slows it down most?"};
GUIDE["comp1-1"]={b:`
**Scouting** means watching other teams and writing down facts. It helps you plan matches and pick partners.
## What to write down
| Look for | Example |
| Auto | "Scores 2, parks. Worked 4 out of 5 times" |
| Cycles | "9 in TeleOp" |
| End | "Always parks" |
| Problems | "Tipped once. Disconnected once" |
Write numbers, not feelings. "Scores 9" helps. "Pretty good" does not.
## How ranking works
You are ranked by your average **ranking points**, not only by wins. The top teams become captains and choose partners.
## If you are a captain
1. Make your list before the last match.
2. Look for a robot that does what yours cannot.
3. Pick reliable over flashy.
## If you hope to be picked
- Visit the pits of the top teams with a one page sheet about your robot.
- Be honest about what works.
- Send someone who knows your robot to the field, ready to answer.`,
t:"Scout three robots in one match video. Compare notes with a friend. Did you see the same things?"};
GUIDE["comp2-0"]={b:`
Most lost matches are lost before they begin: a dead battery, the wrong program, a loose wire. Use a checklist every time.
## Pre-match checklist
1. Fresh battery, above 12.5 volts, strapped down
2. Main switch on, lights normal
3. Right **alliance color** signs on the robot
4. Controllers plugged in and charged
5. Correct auto picked, robot in the start spot
6. Arm and slides in their start position
7. Robot fits the size limit
8. Press **INIT** and look for errors
9. Everyone has safety glasses
> One person reads it out loud and another person touches each thing. Do not do it from memory.
## Batteries
- Number them and write down when each was charged.
- Do not use one that just came off the charger while it is still warm.
- Swap after every match, even if it seems fine.`,
t:"Turn this list into a laminated card for our pit. Add anything special about Hyperion."};
GUIDE["comp2-1"]={b:`
Good drivers come from practice time more than talent.
## Practice that works
1. Put tape on the floor where the real field parts go.
2. Do timed runs of 2 minutes, with someone counting cycles.
3. Write down the score of every run.
4. Practice the last 30 seconds by itself.
5. Practice when something is broken, like one slow motor.
## Talking during a match
The coach watches the clock and the field. The drivers watch the robot. Keep words short.
| Say | Not |
| "Thirty seconds" | "I think we should maybe start to..." |
| "Left hive" | "Go over there!" |
| "Park now" | |
## Between matches
1. Talk for one minute: what went well, what broke?
2. Fix the most important thing first.
3. Test it before you go back.
> Never change code or wiring right before a match unless you have time to test it.`,
t:"Run three timed cycles. Change one thing and run three more. Did the average improve?"};
GUIDE["team1-0"]={b:`
The portfolio tells judges your story in 15 pages. It is the first thing they see, and some awards need it.
## What to put in it
| Page | What it shows |
| 1. Team | Who you are and your goals |
| 2 to 3. Strategy | What you decided to do and why |
| 4 to 9. Robot | Problems, choices, tests and fixes |
| 10 to 11. Code | How the robot thinks, sensors, auto |
| 12 to 13. Outreach | Who you helped and how many |
| 14 to 15. The plan | Money, training, next season |
This is one good order, not a rule. The limit is 15 pages plus a cover. Only show work from January 1, 2026 onward.
## Show the process, not just the result
Weak: "We built an intake."
Strong: "Our first intake dropped 6 of 10 balls. We tested three gaps. A 10 mm squeeze picked up 10 of 10."
> Keep an **engineering notebook** all season. Then the portfolio is only choosing the best parts, not remembering.
Read the exact rules for size, fonts and links on the [awards page](#awards).`,
t:"Write three sentences about something we changed. Include one number."};
GUIDE["team1-1"]={b:`
Judges read many portfolios in a short time. Help them find the good parts fast.
## Every page should have
1. A title that says the point: "A wider intake is twice as fast"
2. One main picture with labels
3. A few short bullets
4. One number or graph
5. Empty space around things
## Easy fixes
| Problem | Fix |
| A wall of text | Cut it in half, then cut it again |
| Dark, blurry photo | Bright light, plain background, retake it |
| Tiny words | Use 10 point or bigger. The manual says to avoid smaller |
| Fancy fonts | One simple font for everything |
> Give it to someone who is not on the team. If they cannot explain your robot after 3 minutes, make it simpler.
Every picture needs a caption that says what to notice.`,
t:"Take one page and cut half the words. Ask a friend which version is better."};
GUIDE["team2-0"]={b:`
In the interview you get up to 5 minutes to present, and then judges ask questions. The whole talk is at least 10 minutes.
## A simple 5 minute plan
| Time | Who talks | About |
| 0:00 | Two people | Who we are and our goal |
| 0:45 | Builders | One problem, what we tried, what worked |
| 2:15 | Coders | Auto, sensors, one hard bug |
| 3:15 | Outreach | Who we helped, with numbers |
| 4:15 | Everyone | What we learned and what is next |
Bring the robot and point at real parts.
## Answering questions
1. Listen to the end.
2. Give the answer first, then a short example.
3. Show it on the robot or in the portfolio.
4. If you do not know, say so: "I am not sure, but Maya built that part."
> Everyone should talk, but nobody should read from a card. Practice until it feels like telling a friend.
## Practice questions
- What would you do differently?
- How did you choose between two ideas?
- How do new members learn?
- What was your biggest failure?`,
t:"Pair up and ask each other all four questions. Time the answers. Aim for 30 seconds."};
GUIDE["team2-1"]={b:`
Judged awards celebrate more than winning matches. They also give points that help you move on.
See the [awards guide](#awards) for every award, what judges look for and how to win it.
## The short version
| Award | In one line |
| Inspire | Great at everything, and a model for other teams |
| Think | Shows the journey: problems, choices, lessons |
| Connect | Learns from experts and has a plan to grow skills |
| Reach | Brings new people into FIRST |
| Sustain | Will still be here in five years |
| Innovate | One creative idea that really works |
| Control | Smart code and sensors |
| Design | A robot that is both useful and well made |
## How to choose
Pick two or three that fit your real strengths. Then collect proof for them all season.
> A judge can only give credit for what you show or say. If it is not in the portfolio or the interview, it did not happen.`,
t:"Pick one award. List three things we already have that prove we deserve it."};
GUIDE["team3-0"]={b:`
Outreach means sharing science and robotics with people outside the team.
## Good first projects
- Show the robot at a library or an elementary school
- Run a build night for younger kids
- Help a new FTC or FLL team for a whole season
- Visit an engineer at work and ask for advice
Judges care about what **changed**, not how many people walked past.
| Weak | Strong |
| "500 people saw our robot" | "12 kids joined FLL, and we coach them each week" |
| "We met an engineer" | "An engineer showed us how to test beams, and we made the arm 30% lighter" |
## Finding sponsors
1. Make a one page sheet: who we are, what we need, what they get.
2. Start with people you know and places your families work.
3. Ask a real person, not a form.
4. Say thank you with photos, and send an update every season.
> Write down the date, place, people and result the same day. It is very hard to remember in January.`,
t:"Plan one small outreach event. Who, where, when, and what will they do with their hands?"};
GUIDE["team3-1"]={b:`
People graduate. A strong team keeps going because the knowledge stays. That is what the **Sustain Award** is about, and it is why this website exists.
## Four parts of a plan
| Part | Question to answer | Example |
| Money | Can we pay for next season? | A budget, and three sponsors asked by May |
| People | Who replaces our seniors? | Every job has a leader and a learner |
| Knowledge | Where is it written down? | This site, the shared drive, the notebook |
| Goals | Where will we be in 3 years? | Start a second team by 2028 |
## Then measure it
A plan without a number is only a wish. Track things like how many new members passed each unit here, money raised, and how many members came back.
## Handoff checklist for seniors
1. Share every password with a mentor.
2. Move your files into the team drive.
3. Record a 5 minute video about your job.
4. Teach your job to two people.
> Update one page of this site every month. Small and steady beats one huge weekend in May.`,
t:"Pick one job on the team that only one person can do. Make a plan so two people can do it by next month."};

// 3D MECHS: title, what it is, how it works, where we use it, what to watch out for, lesson to open.
const MECHS={
 gears:{t:"Gear pair",g:"Gears",w:"Two gears that turn each other.",h:"The 45 tooth gear turns the 90 tooth gear. The big one goes half as fast and twice as strong. They always spin opposite ways.",u:"Slowing a motor down, or speeding up a flywheel.",c:"If the shafts are too far apart, the teeth skip.",l:"build4-0"},
 idler:{t:"Idler gear",g:"Gears",w:"A gear in the middle that only passes the spin along.",h:"The outside gears both have 60 teeth, so they turn at the same speed. The middle gear makes them spin the same way.",u:"Two intake rollers that must spin the same way.",c:"It does not change the ratio, no matter its size.",l:"build4-0"},
 compound:{t:"Compound gear train",g:"Gears",w:"Two gear pairs in a row, sharing the middle shaft.",h:"30 to 90 teeth makes it 3 times slower. That happens twice, so 3 x 3 = 9. The motor shaft turns 9 times for 1 turn at the end.",u:"Arms and climbers that need lots of force in a small space.",c:"The last shaft gets the most force, so support it well.",l:"build4-0"},
 bevel:{t:"Bevel gears",g:"Gears",w:"Cone shaped gears that turn a corner.",h:"The 14 tooth gear turns the 28 tooth gear, so it also slows down by 2. The two shafts meet at 90 degrees.",u:"When the motor has to lie flat but the wheel stands up.",c:"They push each other apart, so the mounts must be stiff.",l:"build4-0"},
 worm:{t:"Worm gear",g:"Gears",w:"A screw that turns a gear.",h:"One full turn of the worm moves the gear by just one tooth. With 28 teeth, that is 28 times slower.",u:"Arms or hooks that must stay put when the power is off.",c:"The rubbing wastes power and makes heat. Add grease.",l:"build4-0"},
 rack:{t:"Rack and pinion",g:"Gears",w:"A gear that rolls along a flat toothed bar.",h:"Spinning the small gear slides the bar left and right. One turn of this 20 tooth gear moves it about 50 mm.",u:"Extending arms and pushers.",c:"Hold the bar tightly against the gear so it cannot jump.",l:"build4-1"},
 belt:{t:"Timing belt",g:"Belts and chains",w:"A rubber belt with teeth that joins two pulleys.",h:"The teeth lock into the pulley, so it never slips. 16 teeth to 24 teeth makes it 1.5 times slower. Both pulleys turn the same way.",u:"Quiet, light drives for intakes and shooters.",c:"You must buy the exact length for the distance you have.",l:"build4-1"},
 chain:{t:"Chain and sprockets",g:"Belts and chains",w:"A metal chain that joins two sprockets, like on a bike.",h:"Each link grabs one tooth. 20 teeth to 43 teeth makes it about 2.2 times slower and stronger.",u:"Arms and drivetrains with heavy loads.",c:"Too loose and it jumps off. Too tight and it grinds.",l:"build4-1"},
 mecanum:{t:"Mecanum drive",g:"Drivetrains",w:"Four special wheels that let the robot slide sideways.",h:"The rollers sit at 45 degrees. By spinning the wheels different ways, the pushes add up to forward, sideways or turning.",u:"Most FTC robots, including ours.",c:"From above, the rollers must make an X.",l:"build6-0"},
 wheels:{t:"Wheel lineup",g:"Drivetrains",w:"The wheels you will see on FTC robots.",h:"Soft wheels grip game pieces. Hard wheels with tread grip the floor. Wheels with rollers can slide sideways.",u:"Click a wheel to see what it is for.",c:"More grip also means more drag when you turn.",l:"build6-0"},
 odometry:{t:"Odometry robot",g:"Drivetrains",w:"A robot that measures its own movement.",h:"Two small free wheels touch the floor. One rolls when the robot goes forward and the other rolls when it slides. The Pinpoint adds it all up.",u:"Accurate autos and automatic aiming.",c:"The small wheels must always touch the floor.",l:"code5-0"},
 arm:{t:"Geared arm",g:"Arms and lifts",w:"A motor and a big gear that swing an arm.",h:"15 teeth drive 125 teeth, which gives over 8 times the force. The arm is bolted straight to the big gear.",u:"Reaching up, reaching out and flipping things over.",c:"It is hardest to lift when the arm is level.",l:"mech3-0"},
 fourbar:{t:"Four-bar linkage",g:"Arms and lifts",w:"Two equal bars that keep the end level.",h:"The two bars are the same length and always parallel, so the plate at the end never tilts.",u:"Carrying a ball without dropping it.",c:"Both bars must be exactly the same length between holes.",l:"mech3-0"},
 slide:{t:"Linear slide",g:"Arms and lifts",w:"Stages that push out like a telescope.",h:"A motor winds string onto the spool. The string goes over a pulley at the top and pulls the next stage up. That stage pulls the one after it.",u:"Reaching high places or lifting the robot.",c:"The string must never go slack, or it falls off the pulley.",l:"mech3-1"},
 claw:{t:"Servo claw",g:"Grabbing and launching",w:"One servo that closes two fingers.",h:"The servo turns the left finger. Its gear teeth turn the right finger the opposite way, so they close together.",u:"Holding one piece firmly and placing it exactly.",c:"The driver has to line it up well, so it can be slow.",l:"mech3-0"},
 intake:{t:"Roller intake",g:"Grabbing and launching",w:"Soft spinning wheels that pull a ball in.",h:"The bottom of the roller moves toward the robot. It squeezes the ball a little and rolls it up the ramp. A belt spins the second roller.",u:"Picking up lots of pieces fast.",c:"Too much squeeze jams it. Test the gap first.",l:"mech4-0"},
 shooter:{t:"Flywheel shooter",g:"Grabbing and launching",w:"A fast, heavy wheel that throws a ball.",h:"The ball is squeezed between the wheel and the curved hood. It rolls along the hood and flies out at about half the speed of the wheel's edge.",u:"Launching pollen and nectar into the hive.",c:"Wait for the wheel to reach full speed before each shot.",l:"mech4-1"},
 turret:{t:"Turret",g:"Grabbing and launching",w:"A turning base that aims without moving the robot.",h:"A 30 tooth gear turns a 125 tooth ring, so it is slow, strong and exact.",u:"Shooting while driving.",c:"Limit the turn, or the wires will twist and break.",l:"mech4-1"},
 m3:{t:"M3 screw joint",g:"Building basics",w:"How a screw, washer and nylock nut hold two parts.",h:"The screw goes through both parts and the nut pulls them together. The nylon ring in the nut stops it from shaking loose.",u:"Everywhere. M3 is the only size we use.",c:"Use pull apart to see the order.",l:"build1-0"},
 shaft:{t:"How a shaft is held",g:"Building basics",w:"The parts that keep a spinning shaft in place.",h:"Two pillow blocks hold it up. Spacers stop the gear from sliding. Collars clamp on the ends.",u:"Every wheel, gear and roller.",c:"One support is never enough.",l:"build3-1"},
 structure:{t:"Structure parts",g:"Building basics",w:"Channel, extrusion and brackets.",h:"Channel is stiff and full of holes. Extrusion has slots, so you can slide parts to the right spot. Brackets join them.",u:"The frame of the robot.",c:"Click a part to learn what it is for.",l:"build3-0"},
 wiring:{t:"Control Hub wiring",g:"Wiring and sensors",w:"Every main cable, plugged into the right port.",h:"Click a cable to see what it carries. Power and motors go on the left, servos on the front, sensors on the right and USB on the back.",u:"Wiring or fixing the robot.",c:"The four wire plugs all look the same. Read the label.",l:"wire1-1"},
 hubs:{t:"Adding an Expansion Hub",g:"Wiring and sensors",w:"Two cables join the two hubs.",h:"The XT30 cable shares power. The thin 3 wire cable carries messages.",u:"When you need more than 4 motors or 6 servos.",c:"Both cables are needed. One is not enough.",l:"wire1-0"},
 plugs:{t:"Robot plugs",g:"Wiring and sensors",w:"The seven plugs on an FTC robot.",h:"Thick wires carry power. Thin wires carry messages. Click a plug to see what it does.",u:"Finding the right cable quickly.",c:"Servo plugs have no lock and can go in backward.",l:"wire1-2"},
 sensors:{t:"FTC sensors",g:"Wiring and sensors",w:"The sensors we use most.",h:"Touch and magnetic sensors say yes or no. Color and distance sensors send numbers. Odometry parts tell the robot where it is.",u:"Letting the robot check instead of guess.",c:"Yes or no sensors go in digital ports. Number sensors go in I2C.",l:"code4-0"},
 field:{t:"BIOBUZZ field",g:"The game",w:"The full field from FIRST's official CAD.",h:"The two hives tip on a frame in the middle. Four flowers stand on the walls. Pollen is yellow and nectar is red or blue.",u:"Planning paths and strategy.",c:"The field is 12 feet by 12 feet, with 36 foam tiles.",l:"start1-0"}
};
// Pictures for key terms: "p:name" is a photo, "c:name" is a picture of the real CAD part.
const PICS={"Safety glasses":"p:glasses","Match":"p:match","Gracious Professionalism":"p:cheer","Drive team":"p:gamepad","Hot tool":"p:iron","Battery care":"c:battery",
"Slicer":"p:printer","Filament":"p:filament","Build plate":"p:nozzle","Infill":"p:infill",
"Thread size":"c:screws","Socket head":"c:screws","Countersunk":"p:countersunk","Hex nut":"p:boltnut","Nylock":"p:nylock","Washer":"p:washers","Hex key":"p:hexkeys","Wrench":"p:wrenches","Nut driver":"p:nutdriver","Calipers":"p:calipers","Flush cutters":"p:cutters","Pliers":"p:pliers","Crimper":"p:crimper","Deburring tool":"p:deburr","Drill bit":"p:drillbits","Thread tap":"p:tap",
"Heat-set insert":"p:insert","Standoff":"p:standoffs","Gusset":"c:corner","Shaft":"c:hexshaft","Bearing":"c:bearing","Set screw":"c:setscrew","Clamping hub":"c:clamphub","Spacer":"c:spacer",
"HD Hex Motor":"c:motor","Servo":"c:servo","Spline":"c:spline","Servo horn":"c:horn","Traction wheel":"c:traction","Mecanum wheel":"p:mecanum","Omni wheel":"p:omni","Drivetrain":"p:robot","Module":"p:teamwork",
"Control Hub":"p:controlhub","Expansion Hub":"p:exphub","Driver Station":"c:driverhub","Battery":"c:battery","Main power switch":"c:switch","XT30":"c:xt30","JST VH":"c:jstvh","Fuse":"p:fuses","Strain relief":"p:zipties","Polarity":"p:multimeter",
"Motor power cable":"c:jstvh","Encoder cable":"c:jstph","Servo cable":"c:servoplug","I2C cable":"c:jstph","RS485 cable":"c:rs485","USB port":"p:webcam","Encoder port":"c:jstph","Servo port":"c:servoplug","Digital port":"c:touch","I2C port":"c:color","Motor port":"c:jstvh",
"Driver gear":"c:gear","Idler":"m:idler","Compound train":"m:compound","Gear ratio":"m:gears","Planetary":"p:planetarycut","Timing belt":"p:timing","Pulley":"c:pulley","Chain and sprocket":"p:bikechain","Linear slide":"m:slide","Turret":"m:turret",
"UltraPlanetary":"c:motor","Cartridge":"c:cartridge","Stacking":"c:upexploded","Pivot":"m:arm","Four-bar linkage":"m:fourbar","Counterbalance":"p:crane","End effector":"m:claw","Stage":"c:slides","Spool":"c:spool","Continuous rigging":"m:slide",
"Intake":"m:intake","Compliant wheel":"c:gecko","Flywheel":"c:rhino","Hood":"m:shooter","Compression":"m:intake",
"Joystick axis":"p:gamepad","Touch sensor":"c:touch","Color sensor":"c:color","Distance sensor":"c:distance","AprilTag":"p:tag","VisionPortal":"p:webcam","Odometry pod":"c:pod","Pinpoint":"c:pinpoint","Mecanum drive":"m:mecanum","Direct drive":"m:mecanum","Chain drive":"m:chain","Rigid joint":"c:plate","Revolute joint":"m:shaft","Slider joint":"m:slide","Component":"c:uchannel","Assembly":"m:compound",
"Inspire Award":"p:awardcup","Alliance selection":"p:match","Outreach":"p:teamwork","Hole feature":"c:plate","Forward pod":"m:odometry","Sideways pod":"m:odometry","Extrude":"c:extrusion","Two-point mount":"c:plate","Practice field":"m:field","Cable label":"p:zipties","Gyro":"c:pinpoint","Start position":"m:field"};
// Extra videos: lesson -> [YouTube ID, title, channel]
const MOREVIDEOS={
"start1-0":[["FzDAVe-6azk","Every way to score in BIOBUZZ","Brogan M. Pratt"]],"start2-0":[["F_7IoGSdW6w","Workshop safety for FTC","The A-Team, FTC 8395"]],"cad3-1":[["wy6chd2hP24","Checking interference in Fusion","Product Design Online"]],
"build1-0":[["78R1QXL9ijM","How to measure screws","Albany County Fasteners"]],"build6-1":[["vi2FfGqCeGI","How to put a chain on","Ultro Robotics 10539"]],"build7-1":[["F-lum7kN43M","How to build a reliable robot (long)","FTC Quality Control"]],
"code1-1":[["K9x85yBHjpk","How to program servos","Brogan M. Pratt"]],"code2-1":[["gXegsVvXLd0","How to program a gamepad","Brogan M. Pratt"]],"code4-0":[["pyIeknIcT8M","How to program REV color sensors","Brogan M. Pratt"]],"comp1-0":[["ITIsy1B5IYc","BIOBUZZ strategy: auto, TeleOp and flowers","Brogan M. Pratt"]],
"start1-1":[["hjvmFY8eAU8","Advice for rookie FTC teams","Minerva's Mechanics"]],
"cad1-1":[["fLZiqjWYoMI","Full course: CAD a mecanum drivetrain (long)","Brogan M. Pratt"]],"cad2-0":[["Re4tKegVfqs","Fit and tolerance in Fusion","Practical Alchemy"]],"cad2-1":[["nHsff9BRVgs","User parameters in Fusion","Product Design Online"]],
"build2-0":[["oOZjbbe6YZk","How to use digital calipers","What Make Art"]],"build2-1":[["06oDaoxaL_4","Drill and tap a hole in 3 minutes","Cars&Engineering"]],"build1-1":[["pDZ8PezMzzY","Lock washer against nylon locknut, shake test","Hacks by Dad"]],
"build5-0":[["pxtRlKs0pAg","The motor speed and torque curve","Northwestern Robotics"]],"build5-1":[["PJjFdsnw0uY","Smart Robot Servo demo","REV Robotics"]],
"build6-0":[["noqBUEgyQ8A","How mecanum wheels work","Sabin Civil Engineering"],["xBapr5MHcQM","FTC drivetrains: the basics","Mr. RedBuilder"]],
"build7-0":[["ZhiYPZ4qH0Y","Building an intake step by step","Brogan M. Pratt"]],
"wire1-0":[["XOtzRAZ5HyM","Connecting a Driver Hub to a Control Hub","REV Robotics"]],"wire2-1":[["vTWrPpdZegQ","Guide to wiring robots","Brogan M. Pratt"]],"wire2-0":[["A8TIqNG7Yfk","Crimping JST and servo plugs","Fugatech 3D Printing"]],
"build4-0":[["n1Nid9yb8OE","Why worm gears are special","3D Printer Academy"]],"build4-1":[["F7o3LOtKEA8","Sprockets and chains","INTEGRAL PHYSICS"]],
"mech2-0":[["ARd-Om2VyiE","Understanding planetary gears","Sabin Civil Engineering"]],"mech2-1":[["tmB8c-cCHd8","UltraPlanetary gearbox system","REV Robotics"]],
"mech3-0":[["v4RJZ327OUE","Guide to four-bar linkages","Brogan M. Pratt"],["ZfpEmcegHww","Gear driven claw","Brogan M. Pratt"]],"mech3-1":[["Qyfs6OcRtGQ","Understanding linear slide rigging","Lawton Skaling"]],
"mech4-0":[["ZhiYPZ4qH0Y","Compliant wheel intake, step by step","Brogan M. Pratt"]],"mech4-1":[["Q_BKq6YykDY","How to make flywheel shooters","Brogan M. Pratt"],["cr2IYoCxTVI","How much squeeze does a shooter need?","Brogan M. Pratt"]],
"code0-1":[["PrdPzIkhltA","Android Studio and GitHub for FTC","Pretty Smart Robotics"]],"code1-0":[["F24X8Ut83os","Your first FTC program","Brogan M. Pratt"]],"code3-0":[["q35mTF3xIxg","Motor encoders","Artemis Robotics"]],
"code3-1":[["0pelyeiNw4w","State machines in FTC","First Try Robotics"]],"code4-1":[["OZt33z-lyYo","AprilTag distance and angle with a webcam","Brogan M. Pratt"]],
"comp1-1":[["pVeUJ-VxTkc","Scouting and alliance selection","Leviathan Robotics"]],"comp2-0":[["VmhugyB7sRs","Preparing for your first event","FTC Iron Isopods"]],"comp2-1":[["JIDopjSqD-o","Practice driving tips","LIGHTSABERS FTC 4250"]],
"team1-0":[["w4jvYll8vpg","Writing a portfolio for BIOBUZZ","Brogan M. Pratt"]],"team2-0":[["QPu7hNunwNM","How FTC judging really works","FIRST Chesapeake"]],"team2-1":[["8t9_XO97ukE","How to prepare for FTC judging","Red Beard Pandas"]],"team3-0":[["SWjB-duGBkE","Getting a sponsor for your FTC team","Dapper Ducks"]]};

// "What would you do?" questions, mixed into the posttests. [question, right answer, [3 wrong answers], why]
const QX={
start1:[["The referee starts the first 30 seconds. What should the drivers do?","Keep their hands off the controllers",["Hold the sticks and wait for the robot to stop on its own","Press INIT again","Drive to the nearest ball"],"Auto is run by code only."],["Another team asks to borrow a wrench during an event. What fits FTC best?","Lend it and help if you can",["Say no, they are a rival","Charge them for it","Pretend you do not have one"],"Gracious Professionalism means competing hard and still helping."]],
start2:[["A teammate reaches into the robot to fix a chain. What must happen first?","The main switch is turned off",["The driver lets go of the sticks and says it is safe","The laptop screen is closed","Someone stands by to watch"],"Stopping a program does not cut the power."],["A battery feels hot and looks swollen. What do you do?","Stop using it and tell a mentor",["Let it cool, then charge it more slowly than usual","Use it only for practice","Wrap it in tape"],"A swollen pack is damaged and unsafe."]],
cad1:[["Your sketch lines are blue and slide when you drag them. What is missing?","Dimensions or constraints",["A material","A fillet","A saved file"],"Black lines are fully defined and cannot move."],["You want a screw hole you can change later. What is the best way?","Use the Hole tool",["Draw a circle and cut it by eye","Drill it after printing","Add a fillet"],"The Hole tool knows screw sizes and is easy to edit."]],
cad2:[["You drew a 5 mm hole and the 5 mm shaft will not go in. What should you change?","Make the hole a little bigger",["Make the shaft longer","Add more infill so the hole holds its shape while you push","Print it faster"],"Printed holes need extra room."],["A hook keeps snapping between layers. What helps most?","Print it lying on its side",["Print it in another color of the same plastic","Use fewer walls","Make it hollow"],"Then the layers run along the hook."]],
cad4:[["A long part curls up at the corners while printing. What is a good first fix?","Clean the plate and add a brim",["Turn off the heated bed so the plastic cools sooner","Print it upside down","Use less infill"],"Better grip on the plate stops the corners from lifting."],["A bracket needs to be stronger but not much heavier. What do you change first?","Add walls",["Double the infill","Make the layers thicker","Print it slower"],"Bending pulls hardest on the outside."]],
cad3:[["Which joint fits an arm that swings on a shaft?","Revolute",["Rigid","Slider","None"],"It turns like a door hinge."],["You find that two parts overlap by 2 mm in CAD. When should you fix it?","Now, before you make anything",["After the first event, once you know it matters","Only if it squeaks","Never, printed plastic bends enough"],"Fixing it on the screen takes a minute."]],
build1:[["A printed plate keeps cracking under a screw head. What should you add?","A washer",["A longer screw","Red threadlocker","A second nut on top"],"It spreads the force."],["A screw came loose after three matches. Which nut would have helped?","Nylock nut",["Plain hex nut","Wing nut","No nut"],"The nylon ring grips the threads."]],
build2:[["The nut spins every time you turn the screw. What do you do?","Hold the nut with a 5.5 mm wrench",["Turn the screw much faster so the nut cannot keep up","Add a drop of oil","Use a bigger hex key"],"One tool holds and the other turns."],["You want to cut M3 threads in a plate. What size do you drill first?","2.5 mm",["3.0 mm","3.4 mm","4.0 mm"],"The tap needs metal left to cut."]],
build3:[["A bracket held by one screw keeps rotating. What is the best fix?","Add a second screw",["Tighten it much harder","Use a longer screw","Add tape"],"One screw acts like a hinge."],["A shaft wobbles when it spins. What is most likely missing?","A second support",["A heavier gear","More grease","A brighter color"],"A shaft needs two supports."]],
build5:[["An arm motor buzzes, does not move and gets hot. What is happening?","It is stalled",["It is charging","It is in continuous mode","It is up to speed"],"Turn it off and add more gear reduction."],["You attached a horn before centering the servo. What could go wrong?","It may hit the frame when it moves",["It will spin forever until the battery runs out","The horn will melt","Nothing, horns center themselves"],"Center it first, then attach the horn."]],
build6:[["A mecanum robot drives fine but will not slide sideways. What do you check first?","The rollers make an X from above",["The battery color","The size of the screws","The camera"],"Swapped wheels cancel the sideways push."],["Your robot tips when it stops quickly. What helps?","Move heavy parts lower",["Raise the battery so the weight presses down harder","Use taller wheels","Drive faster"],"A low center of mass is stable."]],
build7:[["You have two intake ideas and the team cannot agree. What is a fair next step?","Test both and score them",["Pick the loudest person's idea","Flip a coin","Build neither"],"Numbers settle it, and judges like to see them."],["Swapping a motor takes 25 minutes. What would improve that most?","Make it a module with a few easy screws",["Buy a more expensive motor that will never need swapping","Paint the frame","Add more zip ties"],"Fast repairs save matches."]],
wire1:[["The Pinpoint is plugged into I2C port 0 and acts strangely. What should you do?","Move it to port 1, 2 or 3",["Plug it into a servo port","Swap the red and black wires on the sensor","Add a second battery"],"Port 0 already has the hub's own sensor."],["Which wire in an encoder cable is ground?","Black",["Red","White","Blue"],"Black is ground, red is 3.3 V, white and blue are signals."],["A motor spins the wrong way. What is the best fix?","Reverse it in the code",["Swap the battery wires","Turn the robot around","Use a servo port"],"Then every motor cable stays the same."],["Two hubs have power but the second one does not show up. Which cable do you check?","The 3 wire RS485 cable",["The servo extension cable","The webcam cable","The motor power cable"],"It carries the messages between hubs."]],
wire2:[["The robot turns off whenever it hits a wall. What is most likely?","A loose power plug or switch",["The code is too long","The wheels are too big","The field is uneven"],"Do a tug test on the power path."],["A 20 amp fuse pops. What should you do?","Find the short, then use a new 20 amp fuse",["Put in a 40 amp fuse so it stops popping at matches","Wrap the old fuse in foil","Run without a fuse for now"],"A fuse protects the wires. Never use a bigger one."]],
build4:[["A 15 tooth gear drives a 60 tooth gear. What happens at the output?","4 times slower and stronger",["4 times faster but with much less twisting force","The same speed","2 times slower"],"60 ÷ 15 = 4."],["You need two rollers to spin the same way using gears. What do you add between them?","An idler gear",["A worm","A second motor","A spring"],"Gears that touch spin opposite ways, so add one in the middle."],["Two 3 : 1 stages share the middle shaft. What is the total?","9 : 1",["6 : 1","3 : 1","1.5 : 1"],"Multiply the stages."]],
mech2:[["You stack a 4 : 1 and a 5 : 1 cartridge. About how much slower is the output?","About 19 times",["About 9 times","Exactly 20 times","About 5 times"],"3.61 x 5.23 = 18.9. The real ratios are a bit lower than the names suggest."],["A flywheel needs lots of speed. How many cartridges should it have?","One, or as few as you can",["Three","As many as fit","It does not matter"],"Each cartridge makes it slower."]],
mech3:[["When is an arm hardest to lift?","When it is level with the floor",["When it points straight up and is farthest from the floor","When it points straight down","It is always the same"],"The weight is farthest from the pivot sideways."],["You want a tray to stay flat while it rises. What do you build?","A four-bar linkage",["A worm gear","A flywheel","A single arm"],"Two equal, parallel bars keep it level."]],
mech4:[["A ball sits under the spinning roller and does not move. What do you try?","A little more squeeze",["A slower motor","Harder wheels","A taller robot"],"With no squeeze, the wheels just slip."],["Your second shot always falls short. What is the likely cause?","The wheel has not sped back up yet",["The ball got rounder and flies differently","The hood has nothing stuck in it","The battery is too full after charging"],"Wait for full speed, or add weight to the wheel."]],
code0:[["The app says it cannot find a device named FrontLeft. The configuration says frontLeft. What is wrong?","The capital letter does not match",["The motor is broken","The battery is low","Java is too old"],"Names must match exactly."],["You are about to try a risky change. What should you do first?","Commit the working version",["Delete the old code so it cannot get mixed up","Restart the laptop","Make the change at an event"],"Then you can always go back."]],
code1:[["The robot moves only once and then stops reading the sticks. What is missing?","A loop that repeats until stop",["A second gamepad","A comment","A longer name"],"Code outside the loop runs only one time."],["You set the same power on both sides and the robot spins. What do you do?","Reverse one side",["Double the power","Use Blocks","Remove a wheel"],"The motors are mirror images."]],
code2:[["You push the stick forward and the robot goes backward. Why?","Stick up gives a negative number",["The battery was plugged in backward","The wheels are too small","The Wi-Fi is delaying the sticks"],"Put a minus sign in front of stick_y."],["The robot creeps when nobody touches the controller. What helps?","A small dead zone",["More speed","A bigger battery","Removing slow mode"],"Ignore very small stick values."]],
code3:[["Your auto uses only timers. It works in the morning but stops short later. Why?","The battery is weaker, so it goes less far",["The code slows down after it has run many times","The tiles grew","The timer counts slower in the day"],"Use encoders or odometry instead of time."],["An arm swings past its target and bounces. Which part of PID calms it?","D",["P","I","None"],"D slows it down as it gets close."]],
code8:[["Your 5 piece auto works 5 times out of 10. Your 2 piece auto works 10 out of 10. Which do you run?","The 2 piece auto",["The 5 piece auto","Neither one","Switch every match"],"Points you can count on are worth more."],["The ball never reaches the sensor and auto waits forever. What was missing?","A timeout",["A faster motor","A second camera","A longer path"],"Give every wait a time limit."]],
code4:[["The sensor reads 2 cm with a ball and 10 cm without. What is a good threshold?","6 cm",["2 cm","10 cm","50 cm"],"Pick the middle."],["Camera pictures blur when the robot moves. What do you change?","Lower the exposure",["Raise the exposure","Unplug the hub","Use a bigger tag"],"A shorter exposure freezes the motion."]],
code5:[["You push the robot left and y goes down. What do you do?","Reverse the sideways pod",["Turn the pod's battery connector around","Change the wheel size in the code","Ignore it, auto will correct it"],"Left should make y go up."],["You spin the robot in place and x and y change a lot. What is wrong?","The pod offsets",["The motor power","The Wi-Fi name","The servo"],"Offsets tell the code where the pods sit."]],
code6:[["Which Road Runner test comes first?","ForwardPushTest, after checking directions",["SplineTest","ManualFeedbackTuner","A full auto"],"Later steps use the number it finds."],["Where is (0, 0) in Road Runner?","The middle of the field",["The bottom left corner","The robot's front wheel","The red wall"],"Pedro uses the corner instead."]],
code7:[["Your Pedro robot never moves in auto. What might be missing from loop()?","follower.update()",["waitForStart()","A second gamepad","telemetry"],"The follower only works when it is updated every loop."],["You copy numbers from a Road Runner path into Pedro and the robot goes the wrong way. Why?","They put (0, 0) in different places",["Pedro uses feet","The motors are reversed","Road Runner is older"],"Road Runner uses the center and Pedro uses the corner."]],
comp1:[["Which scouting note is the most useful?","\"Scored 9 in TeleOp and always parked\"",["\"Really good robot, drivers seem nice\"","\"Cool colors and a big team that cheered a lot\"","\"They did well\""],"Numbers help you compare."],["One way to score takes 3 seconds for 5 points. Another takes 16 seconds for 20. Which is faster per second?","The 5 point one",["The 20 point one","They are equal","You cannot tell"],"5 ÷ 3 = 1.67, and 20 ÷ 16 = 1.25."]],
comp2:[["Two minutes before your match, a coder wants to try new code. What do you say?","Not now. Test it after the match",["Sure, as long as the change is small and you are confident","Only if it is short","Turn off the robot"],"Untested changes lose matches."],["What should you do with the battery after each match?","Swap it for a fresh one",["Leave it in","Flip it over","Let it rest in the robot"],"A weak battery changes how the robot drives."]],
team1:[["Which sentence is best for a portfolio?","\"A 10 mm squeeze picked up 10 of 10 balls\"",["\"Our intake is awesome and works better than any other\"","\"We worked very hard\"","\"We built an intake\""],"It has a test and a number."],["You put a link to your video in the portfolio. What will judges do?","Not click it",["Watch it twice","Give extra points","Email you"],"Judges only use what is on the page."]],
team2:[["A judge asks something you do not know. What is best?","Say who on the team knows and let them answer",["Give your best guess and sound sure so the team looks ready","Stay silent","Change the subject"],"Honesty and teamwork look great."],["How should your team share the talking?","Everyone speaks about what they did",["Only the captain talks","The mentor explains","Read from a script"],"Judges want to hear from students."]],
team3:[["Which plan is strongest for the Sustain Award?","\"Every job has a leader and a learner, and we check each month\"",["\"We hope more people join, and we will teach them when they do\"","\"Our seniors know everything, so members can just ask them\"","\"We will figure it out\""],"It has a plan and a way to measure it."],["Only one senior knows how to charge and test batteries. What should you do?","Have them teach two others and write it down",["Wait until the senior graduates, then work it out from videos","Buy fewer batteries","Keep the steps private"],"Knowledge has to stay when people leave."]]
};

// AWARDS AND ADVANCEMENT. Facts come from Sections 4 and 6 of the Competition Manual. p = manual page.
const AWARDS=[
{id:"inspire",n:"Inspire Award",k:"The big one",p:53,folio:1,one:"For a team that is strong in everything and helps others be better too.",
 need:["A portfolio","Be a top choice for at least one robot award, one team award and the Think Award","Be positive and inclusive, with every member doing their part","Share what you know with the judges"],
 plus:[],win:["Do not aim only for Inspire. Aim to be great in one robot award, one team award and Think, and Inspire can follow.","Make sure every student can talk about the robot **and** the outreach.","Help other teams at the event, because people notice."],
 bring:["A portfolio that covers robot, team and lessons","One strong story for each area","Proof that you helped another team this season"]},
{id:"think",n:"Think Award",k:"Portfolio",p:54,folio:1,one:"For the best record of your journey: what you tried, what failed and what you learned.",
 need:["A portfolio with at least one of these: your engineering process, lessons you learned and used, how you compared ideas, or math you used to decide"],
 plus:["Easy to read and easy to find things"],win:["Show failures. \"Version 1 dropped 6 of 10 balls\" is better than a perfect photo.","Put two ideas side by side and say why you picked one.","Show one real calculation, like the gear ratio for your arm."],
 bring:["Photos of version 1, 2 and 3","A decision matrix","A test table with numbers"]},
{id:"connect",n:"Connect Award",k:"Team award",p:54,folio:0,one:"For learning from engineers and having a real plan to grow your skills.",
 need:["A plan to build your members' skills, with clear goals and the steps to reach them"],
 plus:["Real, ongoing contact with people who work in STEM","Working with engineers by learning from them, teaching or building together"],
 win:["Talk to the same expert more than once. A friendship beats a single visit.","Say what changed on the robot because of their advice.","Show your skills plan as a table: who, what skill, by when, done or not."],
 bring:["The skills plan","Names and jobs of your experts","One robot part that got better because of them"]},
{id:"reach",n:"Reach Award",k:"Team award",p:55,folio:0,one:"For bringing new people into FIRST.",
 need:["Explain your outreach goals, your plan, and how it helps FIRST grow","Show that you brought in new teams, coaches, mentors or volunteers who were not in FIRST before"],
 plus:["Speaking up for FIRST in public","Creative materials that explain your team and FIRST, and that keep getting better"],
 win:["Count people who **joined**, not people who walked past.","Go back to the same school or library. Ongoing work counts more than one big day.","Read FIRST's outreach terms before you say you \"started\" or \"mentored\" a team."],
 bring:["A list of new people and what they do now","Dates, places and numbers","Your flyer, video or activity"]},
{id:"sustain",n:"Sustain Award",k:"Team award",p:55,folio:0,one:"For a team that is set up to keep going long after today's members leave.",
 need:["Explain a plan for the long run: money, season planning, or long-term team goals (at least one)","Explain how you measure and check your progress on that plan"],
 plus:["Clear roles, and a way to train the next leaders","Knowing what could go wrong, and having a plan for it"],
 win:["A plan with no numbers is only a wish. Pick 4 or 5 things to track and show them over time.","Show who takes over each job next year.","Tell a true story of a problem, like a lost sponsor, and how you changed the plan."],
 bring:["A one page plan for 3 years","A budget with real numbers","A chart of training progress. This website can give you that","Your list of risks and backups"],
 us:"This website is great evidence, but judges **cannot open links or look at websites**. Print screenshots into the portfolio. Show how many members finished each unit, and their pretest and posttest scores. Use the [progress page](#progress) to collect them."},
{id:"innovate",n:"Innovate Award",k:"Robot award",p:56,folio:0,one:"For one creative idea on the robot that really works.",
 need:["Show examples of the engineering work behind it","The design is creative, unique or both","It is steady and helps you score most of the time"],
 plus:["Explain the risks you took and how you made them smaller"],
 win:["Choose **one** mechanism and go deep.","Say what most teams do, and why you did something different.","Bring the old versions so judges can hold them."],
 bring:["The mechanism, ready to show","Earlier versions","A count, like \"works 47 times out of 50\""]},
{id:"control",n:"Control Award",k:"Robot award",p:56,folio:1,one:"For smart use of sensors and software.",
 need:["A portfolio that lists your control parts, the problem each one solves and what each one does","At least one solution that uses feedback from the outside world, like a camera, encoder or distance sensor"],
 plus:["It works in most matches","You can explain how reliable it is","You can say what you learned while making it"],
 win:["Use a simple table: part, problem it solves, how it works.","Draw how your code decides things. Do not paste pages of code.","Show before and after: \"Auto-aim raised our shots from 60% to 90%.\""],
 bring:["The table and a state diagram","A graph from testing","A live demo in the pit"]},
{id:"design",n:"Design Award",k:"Robot award",p:57,folio:0,one:"For a whole robot that looks good, works well and is easy to take care of.",
 need:["Show that the robot is elegant, simple to build and use, or easy to fix","Talk about the **whole** robot or the process, not only one part"],
 plus:["It stands out by how it looks and works","You can explain the reasons behind your choices","It fits your game plan and works every time"],
 win:["Show the CAD next to the real robot.","Time a repair: \"We can swap the intake in 90 seconds.\"","Neat wires, matching colors and covered edges say a lot without words."],
 bring:["CAD pictures","A list of choices and reasons","A module you can remove in front of the judges"]},
{id:"judges",n:"Judges' Choice Award",k:"Special",p:57,folio:0,one:"For a team that did something special that does not fit any other award.",
 need:["Nothing to apply for. Not every event gives it"],plus:[],win:["Be yourselves, be kind and tell your true story. It does not give advancement points."],bring:[]}
];
const ADV={season:[["League or qualifier","Your first events. Only your first three in your home region can move you on."],["Super qualifier","An extra step that some big regions use. You can go to only one."],["Regional championship","Also called the state or region championship."],["FIRST Championship","Teams from around the world. Some teams also go to a Premier Event."]],
points:[["How you ranked in qualification matches","2 to 16"],["Being an alliance captain","21 minus your alliance number. Captain 1 gets 20"],["Being picked","21 minus your pick number. First pick gets 20"],["Playoffs: winner, finalist, third, fourth","40, 20, 10, 5"],["Inspire Award: first, second, third","60, 30, 15"],["Any other judged award: first, second, third","12, 6, 3"]],
ties:["Judged award points","Playoff points","Alliance selection points","Qualification points","Average match score, without fouls","Average auto score","Highest match score","Second highest match score","Random"]};
const AWARDQUIZ=[
["Which award needs a team to be strong in robot, team and portfolio all at once?","Inspire Award",["Design Award","Reach Award","Judges' Choice"],"It is the all-around award.",53],
["Which three awards require a portfolio?","Inspire, Think and Control",["Design, Reach and Sustain","Innovate, Connect and Reach","All of them"],"The others do not require one, but one still helps.",53],
["How many judged awards can one team win at one event?","One",["Two","Three","As many as it earns"],"Rule A215.",52],
["Your team recruited two new FLL teams and three new mentors. Which award fits best?","Reach Award",["Control Award","Design Award","Think Award"],"It is about bringing new people into FIRST.",55],
["Your team has a three year plan, a budget and a way to track it. Which award fits best?","Sustain Award",["Innovate Award","Control Award","Reach Award"],"It is about keeping the team going.",55],
["A camera and code aim your shooter by themselves. Which award fits best?","Control Award",["Connect Award","Reach Award","Sustain Award"],"It is about sensors and software.",56],
["You meet an engineer every month and have a plan to learn new skills. Which award fits best?","Connect Award",["Design Award","Control Award","Innovate Award"],"It is about learning from the STEM community.",54],
["You invented an unusual intake that works almost every time. Which award fits best?","Innovate Award",["Sustain Award","Reach Award","Think Award"],"It rewards one creative design that works.",56],
["What must the Sustain Award plan include besides goals?","How you measure and track progress",["A video","A trophy case","A new robot"],"Tracking is required.",55],
["Will judges open a link in your portfolio?","No",["Yes, always","Only at championships","Only videos"],"Put everything on the page.",48],
["How many pages of content can a portfolio have, not counting the cover?","15",["10","20","30"],"Extra pages are not read.",48],
["How long can your team present without being interrupted?","About 5 minutes",["1 minute","15 minutes","30 minutes"],"Judges ask questions after that.",46],
["How many points does a first place Inspire Award give toward moving on?","60",["12","20","40"],"More than winning the event, which gives 40.",28],
["How many points does the winning alliance give each team?","40",["10","21","60"],"Finalists get 20.",28],
["How many points does first place in the Sustain Award give?","12",["3","30","60"],"Second place gives 6 and third gives 3.",28],
["You are captain of alliance 3. How many points is that?","18",["3","12","24"],"21 minus 3.",28],
["Two teams tie on total points. What is checked first?","Judged award points",["Team age","Robot weight","A coin flip"],"Awards break the tie first.",29],
["Can you move on from an event outside your home region?","No",["Yes","Only if you win","Only with a mentor"],"You can play there, but not advance.",27],
["How many of your first events can move you on?","Three",["One","Two","All of them"],"Only the first three, in date order.",27],
["What do the first two judge questions cover?","One about the robot and one about the team",["Both about money","Both about code","Your grades"],"They come from a public question bank.",47],
["Can judges use how well your robot did in matches?","No, unless an award says so",["Yes, always","Only the final score","Only penalties"],"They judge what you show and tell them.",45],
["What must you do to be able to win a judged award?","Take part in the initial interview",["Win a match","Have a website","Bring a banner"],"No interview, no judged award.",43]
];

// Which picture is where in photos.jpg
const SHEETS={"photos":{"cols":6,"rows":8,"src":"photos.jpg","i":{"calipers":[0,"2020 Suwmiarka cyfrowa","Jacek Halicki","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:2020_Suwmiarka_cyfrowa.jpg"],"hexkeys":[1,"Имбусовые Г-образные ключи","Schekinov Alexey Victorovich","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:%D0%98%D0%BC%D0%B1%D1%83%D1%81%D0%BE%D0%B2%D1%8B%D0%B5_%D0%93-%D0%BE%D0%B1%D1%80%D0%B0%D0%B7%D0%BD%D1%8B%D0%B5_%D0%BA%D0%BB%D1%8E%D1%87%D0%B8.jpg"],"nylock":[2,"Nylon Lock Nut","Original uploader was Btarski at en.wikipedia.","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Nylon_Lock_Nut.png"],"wrenches":[3,"Combination wrenches","Ocdp","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Combination_wrenches.jpg"],"nutdriver":[4,"Xcelite Nut driver","Steve Rider","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Xcelite_Nut_driver.jpg"],"cutters":[5,"Seitenschneider","CSonic at German Wikipedia (Later version(s) were uploaded b","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Seitenschneider.JPG"],"pliers":[6,"Long-nosePliers","Raysonho @ Open Grid Scheduler / Grid Engine","CC0","https://commons.wikimedia.org/wiki/File:Long-nosePliers.jpg"],"crimper":[7,"JST PA hand crimper tool","4300streetcar","CC BY 4.0","https://commons.wikimedia.org/wiki/File:JST_PA_hand_crimper_tool.jpg"],"deburr":[8,"Deburring tool","Wizard191","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Deburring_tool.jpg"],"drillbits":[9,"Drill bits 2017 G1","George Chernilevsky","Public domain","https://commons.wikimedia.org/wiki/File:Drill_bits_2017_G1.jpg"],"tap":[10,"Gewindebohrer","Michael Häckel","Public domain","https://commons.wikimedia.org/wiki/File:Gewindebohrer.jpg"],"iron":[11,"Soldering iron (UK Plug)","Soldering_iron_and_accessories.jpg: oomlout\nderivative work:","CC BY-SA 2.0","https://commons.wikimedia.org/wiki/File:Soldering_iron_(UK_Plug).jpg"],"insert":[12,"Press-in Insert","Dhruvvasoya91","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Press-in_Insert.png"],"glasses":[13,"2023 Okulary ochronne (1)","Jacek Halicki","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:2023_Okulary_ochronne_(1).jpg"],"printer":[14,"Bambu Lab X1 Carbon with AMS module","Benlisquare","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Bambu_Lab_X1_Carbon_with_AMS_module.jpg"],"filament":[15,"Split filament spool holder for MakerBot Replicator 3D printer - 8640984986","Creative Tools","CC BY 2.0","https://commons.wikimedia.org/wiki/File:Split_filament_spool_holder_for_MakerBot_Replicator_3D_printer_-_8640984986.jpg"],"nozzle":[16,"3D printing in progress","MakerTobey","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:3D_printing_in_progress.jpg"],"infill":[17,"Stampa 3d riempimento a doppio filo e stering interno","A7N8X","CC0","https://commons.wikimedia.org/wiki/File:Stampa_3d_riempimento_a_doppio_filo_e_stering_interno.jpg"],"controlhub":[18,"FIRST Tech Challenge – Parts – REV Control Hub","Stilfehler","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:FIRST_Tech_Challenge_%E2%80%93_Parts_%E2%80%93_REV_Control_Hub.jpg"],"exphub":[19,"FIRST Tech Challenge – Parts – REV Expansion Hub","Stilfehler","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:FIRST_Tech_Challenge_%E2%80%93_Parts_%E2%80%93_REV_Expansion_Hub.jpg"],"mecanum":[20,"FIRST Tech Challenge – Parts – Mecanum wheels","Stilfehler","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:FIRST_Tech_Challenge_%E2%80%93_Parts_%E2%80%93_Mecanum_wheels.jpg"],"omni":[21,"FIRST Tech Challenge – Parts – Omni wheels","Stilfehler","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:FIRST_Tech_Challenge_%E2%80%93_Parts_%E2%80%93_Omni_wheels.jpg"],"robot":[22,"FIRST Tech Challenge – Parts – Demo bot 3","Stilfehler","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:FIRST_Tech_Challenge_%E2%80%93_Parts_%E2%80%93_Demo_bot_3.jpg"],"match":[23,"FIRST Finals- Lego League and Tech Challenge (32379141604)","U.S. Embassy Tel Aviv","CC BY 2.0","https://commons.wikimedia.org/wiki/File:FIRST_Finals-_Lego_League_and_Tech_Challenge_(32379141604).jpg"],"awardcup":[24,"FIRST Finals- Lego League and Tech Challenge (32379138934)","U.S. Embassy Tel Aviv","CC BY 2.0","https://commons.wikimedia.org/wiki/File:FIRST_Finals-_Lego_League_and_Tech_Challenge_(32379138934).jpg"],"cheer":[25,"Nathan gomes FTC","Otavio Neto2","CC0","https://commons.wikimedia.org/wiki/File:Nathan_gomes_FTC.jpg"],"teamwork":[26,"FIRST Finals- Lego League and Tech Challenge (33066745072)","U.S. Embassy Tel Aviv","CC BY 2.0","https://commons.wikimedia.org/wiki/File:FIRST_Finals-_Lego_League_and_Tech_Challenge_(33066745072).jpg"],"timing":[27,"Zahnriemenantriebe","Walther Flender","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Zahnriemenantriebe.jpg"],"worm":[28,"Worm Gear and Pinion","Arthur Clarke at English Wikipedia","Public domain","https://commons.wikimedia.org/wiki/File:Worm_Gear_and_Pinion.jpg"],"bevel":[29,"Wooden Pattern for Bevel Gear Wheel - 54798155851","Tim Sheerman-Chase","CC BY 4.0","https://commons.wikimedia.org/wiki/File:Wooden_Pattern_for_Bevel_Gear_Wheel_-_54798155851.jpg"],"crane":[30,"Liebherr tower crane at reconstruction of the GES-2 in Moscow","Dmitry Ivanov.","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Liebherr_tower_crane_at_reconstruction_of_the_GES-2_in_Moscow.jpg"],"fuses":[31,"Fuse255","Illusive255","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Fuse255.jpg"],"tag":[32,"AprilTag 36h11 ID 0","AprilRobotics","BSD","https://commons.wikimedia.org/wiki/File:AprilTag_36h11_ID_0.png"],"webcam":[33,"Webcam 01","Pmwiki1","CC0","https://commons.wikimedia.org/wiki/File:Webcam_01.jpg"],"gamepad":[34,"Trust GM-1500 gamepad controller 2","Multicherry","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Trust_GM-1500_gamepad_controller_2.jpg"],"boltnut":[35,"Groß und klein 003 2022 07 15","Friedrich Haag","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Gro%C3%9F_und_klein_003_2022_07_15.jpg"],"washers":[36,"Many washers of different sizes","Taylor 49","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Many_washers_of_different_sizes.png"],"countersunk":[37,"M3x8 countersunk screws","4300streetcar","CC BY 4.0","https://commons.wikimedia.org/wiki/File:M3x8_countersunk_screws.jpg"],"standoffs":[38,"Hex Spacers and Standoffs","Dhruvvasoya91","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Hex_Spacers_and_Standoffs.png"],"multimeter":[39,"Testing voltage of a battery using a digital multimeter","Jiazheng0609","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Testing_voltage_of_a_battery_using_a_digital_multimeter.jpg"],"zipties":[40,"Cable ties","Silverxxx (talk)\n\nOriginal uploader was Silverxxx at en.wiki","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Cable_ties.jpg"],"bikechain":[41,"Bicycle Chain TW 20050802 161550 35095","Tony Webster","CC BY 3.0","https://commons.wikimedia.org/wiki/File:Bicycle_Chain_TW_20050802_161550_35095.jpg"],"planetarycut":[42,"Ricardo, Professional MotorSport World Expo 2024, Cologne (P1031230)","Matti Blume","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Ricardo,_Professional_MotorSport_World_Expo_2024,_Cologne_(P1031230).jpg"]}},"models":{"cols":5,"rows":6,"src":"models.jpg","i":{"arm":[0],"belt":[1],"bevel":[2],"chain":[3],"claw":[4],"compound":[5],"field":[6],"fourbar":[7],"gears":[8],"hubs":[9],"idler":[10],"intake":[11],"m3":[12],"mecanum":[13],"odometry":[14],"plugs":[15],"rack":[16],"sensors":[17],"shaft":[18],"shooter":[19],"slide":[20],"structure":[21],"turret":[22],"wheels":[23],"wiring":[24],"worm":[25]}}};

// One or two lines to remember from each lesson.
const REMEMBER={
"start1-0": "Two teams against two. 30 seconds of code only, then 2 minutes of driving. Tipping your hive is the main way to score.",
"start1-1": "The game comes out in September. Build in fall, compete in winter, and treat other teams well.",
"start2-0": "Safety glasses on, loose things tied back, table clear, and ask before using a new tool.",
"start2-1": "Power off and arms down before hands go in. Shout \"clear\" before power on.",
"cad1-0": "Sketch, constrain, then dimension. Black lines mean nothing can move by accident.",
"cad1-1": "Extrude, hole, fillet and chamfer make most robot parts.",
"cad2-0": "Printed holes and slots need extra room. Print a small test first.",
"cad2-1": "Use named parameters so one change updates the whole part.",
"cad4-0": "Flat side down, check the sliced layers, and watch the first layer.",
"cad4-1": "For strength, add walls before infill.",
"cad3-0": "Rigid does not move, revolute turns, slider slides. Ground the frame first.",
"cad3-1": "Check for overlaps, full joint travel and room for tools before making anything.",
"build1-0": "M3 means 3 mm wide. Screw length = everything it goes through, then the next size up.",
"build1-1": "Start by hand, tighten until flat and snug, and use nylock nuts so shaking cannot loosen them.",
"build2-0": "Use the exact size of tool. One tool holds the nut, the other turns the screw.",
"build2-1": "Clamp the part, punch a dent, drill, and back the tap off often.",
"build3-0": "At least two screws per joint, spread apart.",
"build3-1": "A shaft needs two supports, must not slide, and must not spin inside its hub.",
"build5-0": "Gears trade speed for strength. Never leave a motor stalled.",
"build5-1": "Center the servo before you attach the horn. Do not let it push on a hard stop.",
"build6-0": "Mecanum rollers slide sideways. Seen from above they must make an X.",
"build6-1": "Square frame, two supports on every shaft, all wheels touching, battery low.",
"build7-0": "Write what it must do, try cheap versions, then choose using test numbers.",
"build7-1": "Build in modules that come off fast, and brace tall frames with triangles.",
"wire1-0": "The battery powers it, the Control Hub decides, motors and servos move, sensors report.",
"wire1-1": "Each plug has one port. Read the label, because many plugs look the same.",
"wire1-2": "Red and black carry power on most cables. The REV Smart Servo's own cable is black, black, white.",
"wire1-3": "Wire one thing at a time with the power off, and write down each port.",
"wire2-0": "Right way round, pushed in, then a gentle tug on each wire.",
"wire2-1": "Label both ends, tie wires down, and leave slack on moving parts.",
"build4-0": "Ratio = driven teeth ÷ driver teeth. Bigger output gear means slower and stronger. Multiply stacked ratios.",
"build4-1": "Use belts or chains when shafts are far apart.",
"mech2-0": "Sun drives, ring stays still, carrier turns slowly.",
"mech2-1": "Use the real ratios, not the names, in your code.",
"mech3-0": "Torque = weight × distance. Choose at least twice what you need.",
"mech3-1": "Keep both slides parallel and pull the lift down with a string too.",
"mech4-0": "Touch it, own it: a wide intake with a little squeeze.",
"mech4-1": "Same wheel speed and same squeeze give the same shot.",
"code0-0": "Names in code must match the robot's configuration exactly.",
"code0-1": "Read the first error, change one thing at a time, and commit when it works.",
"code1-0": "Code before waitForStart() runs at INIT. The loop runs until stop.",
"code1-1": "Power is -1 to 1 for motors. Position is 0 to 1 for servos.",
"code2-0": "Flip the sign of stick_y. Field-centric means forward is always away from the driver.",
"code2-1": "Add slow mode, a dead zone and one button for each whole job.",
"code3-0": "Measure movement with encoders or odometry, not time.",
"code3-1": "A state machine does steps without waiting. PID eases off near the target.",
"code4-0": "Sensors check instead of guess. Test each one before you trust it.",
"code4-1": "An AprilTag tells the camera how far away it is and which way to turn.",
"code8-0": "A simple auto that works every time beats a fancy one that sometimes works.",
"code8-1": "Do two things at once, and check position and battery before changing numbers.",
"code5-0": "Odometry adds up tiny movements. Fix drift with a tag or a wall.",
"code5-1": "Mount pods straight and springy, then push-test them before trusting them.",
"code6-0": "Tune in order. Each step uses the number from the one before.",
"code6-1": "Build paths before the start, and run actions together to save time.",
"code7-0": "Tune with AutoTune, then copy the numbers into Constants.java.",
"code7-1": "Pedro's (0, 0) is a corner. Road Runner's is the middle. Never mix them.",
"comp1-0": "Count points per second and pick what you can do reliably.",
"comp1-1": "Write down numbers, not feelings.",
"comp2-0": "Read the checklist aloud every match, with a fresh battery.",
"comp2-1": "Practice timed runs, talk in short words, and test every fix.",
"team1-0": "Show problems, tests and fixes, with numbers.",
"team1-1": "One point, one picture and one number per page.",
"team2-0": "Answer first, then show an example on the robot. Everyone talks.",
"team2-1": "Pick two or three awards that fit and collect proof all season.",
"team3-0": "Report what changed for people, not how many walked past.",
"team3-1": "Money, people, knowledge and goals, each with a number."
};
