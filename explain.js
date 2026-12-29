// Words shown inside the 3D models. One list per model, one object per step.
// t: the sentence. tag: [part name or "part name@group", short label]. spin: groups that get a turning arrow.
// go: straight arrows, [from, to] in millimeters.
const M_="HD Hex motor + UltraPlanetary gearbox";
const EXPLAIN={
gears:[
 {t:"The motor turns the small 45 tooth gear. This is the input.",tag:[[M_,"Motor"],["45 tooth gear","Input: 45 teeth"]],spin:["g0"]},
 {t:"The teeth push on each other, so the 90 tooth gear turns the opposite way.",tag:[["45 tooth gear","Pushes"],["90 tooth gear","Gets pushed"]],spin:["g0","g1"]},
 {t:"90 ÷ 45 = 2. The big gear turns half as fast and twice as hard.",tag:[["45 tooth gear","2 turns in"],["90 tooth gear","1 turn out"]],spin:["g0","g1"]}],
idler:[
 {t:"The motor turns the first 60 tooth gear.",tag:[[M_,"Motor"],["60 tooth gear@g0","Input"]],spin:["g0"]},
 {t:"The middle gear is the idler. It turns the opposite way and passes the push along.",tag:[["45 tooth gear","Idler"]],spin:["g0","g1"]},
 {t:"The last gear turns the same way as the first, at the same speed. The idler's size does not matter.",tag:[["60 tooth gear@g0","Input"],["60 tooth gear@g2","Output"]],spin:["g0","g1","g2"]}],
compound:[
 {t:"The motor turns a 30 tooth gear, which drives a 90 tooth gear. That is 3 times slower.",tag:[[M_,"Motor"],["30 tooth gear@a","30 teeth"],["90 tooth gear@b","90 teeth"]],spin:["a","b"]},
 {t:"A second 30 tooth gear sits on that same shaft, so it turns at the slow speed.",tag:[["90 tooth gear@b","Same shaft"],["30 tooth gear@b","Same shaft"]],spin:["b"]},
 {t:"It drives another 90 tooth gear. 3 × 3 = 9 times slower and about 9 times stronger.",tag:[["30 tooth gear@b","30 teeth"],["90 tooth gear@c","Output: 90 teeth"]],spin:["b","c"]}],
bevel:[
 {t:"The motor lies flat and turns the small 14 tooth bevel gear.",tag:[[M_,"Motor"],["14 tooth bevel gear","Input: 14 teeth"]],spin:["p"]},
 {t:"The teeth are cut on a cone, so the two shafts can meet at a corner.",tag:[["14 tooth bevel gear","Flat shaft"],["28 tooth bevel gear","Upright shaft"]],spin:["p","r"]},
 {t:"28 ÷ 14 = 2. The upright shaft turns half as fast. The plates keep the teeth from pushing apart.",tag:[["28 tooth bevel gear","Output: 28 teeth"],["Polycarbonate side plate","Stiff mount"]],spin:["r"]}],
worm:[
 {t:"The motor turns the worm. A worm is a screw with a spiral tooth.",tag:[[M_,"Motor"],["Worm (1 start)","Worm (screw)"]],spin:["w"]},
 {t:"One full turn of the worm slides the gear forward by just one tooth.",tag:[["Worm (1 start)","1 turn"],["28 tooth worm gear","Moves 1 tooth"]],spin:["w","g"]},
 {t:"28 teeth means 28 worm turns for 1 gear turn. Very slow and very strong.",tag:[["28 tooth worm gear","28 teeth"]],spin:["w","g"]},
 {t:"The gear usually cannot turn the worm backward, so an arm stays up with the power off. Test yours before you trust it.",tag:[["28 tooth worm gear","Holds still"]],spin:[]}],
rack:[
 {t:"The motor turns the 20 tooth pinion gear.",tag:[[M_,"Motor"],["20 tooth pinion","Pinion"]],spin:[]},
 {t:"The rack is a gear rolled out flat. The pinion's teeth push it in a straight line.",tag:[["20 tooth pinion","Spins"],["Gear rack","Slides"]],go:[[[-60,-14,-24],[60,-14,-24]]]},
 {t:"One turn of this pinion moves the rack about 50 mm. Reverse the motor to pull it back.",tag:[["Gear rack","About 50 mm per turn"]],go:[[[60,-14,-24],[-60,-14,-24]]]}],
belt:[
 {t:"The motor turns the 16 tooth pulley.",tag:[[M_,"Motor"],["16 tooth 5 mm HTD pulley","Input: 16 teeth"]],spin:["a"]},
 {t:"The belt's teeth lock into both pulleys, so it cannot slip. Both pulleys turn the same way.",tag:[["16 tooth 5 mm HTD pulley","Drives"],["24 tooth 5 mm HTD pulley","Follows"]],spin:["a","b"]},
 {t:"24 ÷ 16 = 1.5. The big pulley turns 1.5 times slower and stronger.",tag:[["24 tooth 5 mm HTD pulley","Output: 24 teeth"]],spin:["b"]}],
chain:[
 {t:"The motor turns the 20 tooth sprocket.",tag:[[M_,"Motor"],["20 tooth #25 sprocket","Input: 20 teeth"]],spin:["a"]},
 {t:"Each link of the chain sits on a tooth and pulls the far sprocket. Both turn the same way.",tag:[["20 tooth #25 sprocket","Pulls"],["43 tooth #25 sprocket","Gets pulled"]],spin:["a","b"]},
 {t:"43 ÷ 20 is about 2.2. The big sprocket turns slower and stronger. Keep the chain snug, not tight.",tag:[["43 tooth #25 sprocket","Output: 43 teeth"]],spin:["b"]}],
arm:[
 {t:"The motor turns a small 15 tooth gear.",tag:[[M_,"Motor (behind)"],["15 tooth gear","15 teeth"]]},
 {t:"It drives a 125 tooth gear, so the arm moves over 8 times slower and stronger.",tag:[["15 tooth gear","Small"],["125 tooth gear","125 teeth"]]},
 {t:"The arm is bolted to the big gear. It is hardest to hold when it sticks straight out.",tag:[["45 mm C channel","Arm"],["125 tooth gear","Turns the arm"]]}],
fourbar:[
 {t:"The motor and gears swing the bottom bar.",tag:[[M_,"Motor"],["90 tooth gear","3 times slower"],["Bottom link","Driven bar"]]},
 {t:"The top bar is the same length and stays parallel to the bottom one.",tag:[["Bottom link","Bar 1"],["Top link","Bar 2"],["Fixed plate","Does not move"]]},
 {t:"So the end plate never tilts, and the piece stays on the tray.",tag:[["End plate (always level)","Stays level"],["Level tray","Tray"]]}],
slide:[
 {t:"The motor turns the spool, which winds up string.",tag:[[M_,"Motor"],["Winch spool","Spool"]]},
 {t:"The string goes over a pulley and pulls the first moving stage up.",tag:[["Fixed stage","Stays still"],["Moving stage","Pulled up"]],go:[[[-40,30,60],[-40,30,200]]]},
 {t:"That stage pulls the next one, so the slide reaches much farther than its starting height.",tag:[["Second moving stage","Goes highest"]],go:[[[-40,30,60],[-40,30,200]]]}],
claw:[
 {t:"The servo turns to an exact angle and holds it.",tag:[["REV Smart Robot Servo","Servo"],["Servo horn","Horn"]]},
 {t:"The horn moves the left finger. Its teeth turn the right finger the opposite way.",tag:[["Left finger (3D printed)","Driven"],["Right finger (3D printed)","Follows"]]},
 {t:"Both fingers close together and hold the pollen.",tag:[["Pollen (71 mm ball)","Held"]]}],
mecanum:[
 {t:"Each wheel has its own motor.",tag:[[M_+"@body","4 motors"]]},
 {t:"The small rollers sit at 45 degrees, so each wheel pushes at a slant.",tag:[["104 mm mecanum wheel, left type","Left type"],["104 mm mecanum wheel, right type","Right type"]]},
 {t:"Spinning the wheels in different directions makes the robot drive, slide or turn.",tag:[["Front of the robot","Front"]]}],
odometry:[
 {t:"The drive wheels move the robot, but they can slip.",tag:[["104 mm mecanum wheel, left type","Drive wheel"]]},
 {t:"Two free wheels touch the floor and only measure. One measures forward, one measures sideways.",tag:[["Forward odometry wheel","Forward"],["Sideways odometry wheel","Sideways"]]},
 {t:"The Pinpoint computer adds up the tiny movements to find where the robot is.",tag:[["Pinpoint odometry computer","Adds it up"]]}],
bands:[
 {t:"The motor spins the hex shaft.",tag:[[M_,"Motor"],["Hex shaft","Shaft"]],spin:["r"]},
 {t:"The bottom of the roller moves toward the robot. The stretchy bands grab the pollen.",tag:[["Rubber bands","Bend and grip"],["Pollen (71 mm ball)","Pulled in"]],spin:["r"]},
 {t:"The bands give way, so the pollen is squeezed gently and rides up the ramp.",tag:[["Ramp","Ramp"]],spin:["r"]}],
tubing:[
 {t:"The motor spins the roller core.",tag:[[M_,"Motor"],["Roller core","Core"]],spin:["r"]},
 {t:"Loops of soft tubing reach out and catch pieces, even ones that are off to the side.",tag:[["Surgical tubing","Soft loops"]],spin:["r"]},
 {t:"The tubing bends around the pollen and drags it up the ramp.",tag:[["Ramp","Ramp"],["Pollen (71 mm ball)","Dragged up"]],spin:["r"]}],
vector:[
 {t:"Two motors spin the back wheels. A belt on each side carries the spin to the front wheels.",tag:[[M_,"Motor"],["Belt","Belt"]],spin:["w0","w1","w2","w3"]},
 {t:"The two sides spin opposite ways, and their slanted rollers push pieces toward the middle.",tag:[["Outer side wheels@w0","Pushes in"],["Outer side wheels@w1","Pushes in"]],spin:["w0","w1"]},
 {t:"A wide opening becomes a single line into the robot.",tag:[["Back guide rails","Guides"]],go:[[[140,0,90],[-60,0,90]]]}],
intake:[
 {t:"One motor spins the front roller. Its soft wheels pull pollen in.",tag:[["HD Hex motor","Motors"],["3 inch compliant intake wheel","Soft intake wheel"],["Vector wheel hub","Centers the pollen"]],spin:["i"]},
 {t:"The other motor spins three transfer shafts that carry pollen up the printed ramp.",tag:[["2.5 inch soft transfer wheel","Transfer wheels"],["Printed ramp","Ramp"]],spin:["t1","t2","t3"]},
 {t:"A servo gate holds the pollen until the turret is ready for it.",tag:[["Gate servo","Servo"],["Pollen gate flap","Gate"]]}],
transwheels:[
 {t:"The motor spins the bottom wheel. Belts carry the spin to the other two.",tag:[[M_,"Motor"],["Belt","Belt"]],spin:["w0","w1","w2"]},
 {t:"Each soft wheel presses the pollen against the back wall and rolls it upward.",tag:[["Transfer wheels@w1","Grips"],["Back wall","Does not move"]],spin:["w0","w1","w2"]},
 {t:"The pollen rolls on the wall, so it climbs at about half the speed of the wheel's edge.",tag:[["Pollen (71 mm ball)","Climbs"]],go:[[[0,-60,60],[0,-60,220]]]}],
transbelt:[
 {t:"Two motors spin the two bottom pulleys in opposite directions.",tag:[[M_,"Motor"]],spin:["p-140","p140"]},
 {t:"The belts move upward on the inside and squeeze the pollen between them.",tag:[["Belt pulleys@p-140","Pulley"],["Belt pulleys@p140","Pulley"]],spin:["p-140","p140","p-1230","p1230"]},
 {t:"Both sides lift it, so it goes up at belt speed without spinning.",tag:[["Pollen (71 mm ball)","Lifted"]],go:[[[0,-70,50],[0,-70,220]]]}],
kicker:[
 {t:"One motor turns the windmill. Another spins the flywheel.",tag:[[M_,"Motor"],["Windmill kicker","Kicker"],["Flywheel","Flywheel"]],spin:["k","f"]},
 {t:"Each arm of the windmill lifts one pollen off the ramp. The next one waits.",tag:[["Waiting ramp","Waiting line"],["Windmill kicker","Feeds one at a time"]],spin:["k"]},
 {t:"The flywheel grabs it and throws it. The gap between shots lets the flywheel speed back up.",tag:[["Flywheel","Throws"],["Chute wall","Chute"]],spin:["f"]}],
spindexer:[
 {t:"A motor under the disc turns it.",tag:[[M_,"Motor (underneath)"],["Spinning disc","Disc"]]},
 {t:"Each pocket holds one pollen, and the outer wall keeps them in.",tag:[["Spinning disc","Pockets"],["Outer wall","Wall"]]},
 {t:"The disc turns one pocket at a time, so the shooter gets one piece per step.",tag:[["Pollen (71 mm ball)","One per pocket"]]}],
shooter:[
 {t:"The motor spins a heavy wheel very fast.",tag:[[M_,"Motor"],["90 mm grip wheel","Flywheel"]],spin:["f"]},
 {t:"The pollen is squeezed between the wheel and the curved hood.",tag:[["Curved hood","Hood (does not move)"],["Pollen (71 mm ball)","Squeezed"]],spin:["f"]},
 {t:"It rolls along the hood and leaves at about half the speed of the wheel's edge, spinning backward.",tag:[["Pollen (71 mm ball)","Launched"]],spin:["f"]}],
overunder:[
 {t:"Each wheel has a motor behind the plate. Compare the two styles.",tag:[[M_,"Motor"],["Underhand flywheel","Underhand"],["Overhand flywheel","Overhand"]],spin:["uw","ow"]},
 {t:"Underhand: the wheel is under the pollen and the hood is over it. The pollen leaves with backspin.",tag:[["Underhand flywheel","Wheel below"],["Hood on top","Hood above"]],spin:["uw"]},
 {t:"Overhand: the wheel is on top and the plate is underneath. The pollen leaves with forward spin.",tag:[["Overhand flywheel","Wheel above"],["Plate underneath","Plate below"]],spin:["ow"]}],
turret:[
 {t:"A servo turns a 63 tooth gear, which turns the 93 tooth ring. That aims the shooter.",tag:[["Turret servo","Servo"],["63 tooth servo gear","63 teeth"],["93 tooth ring gear","93 teeth"]]},
 {t:"Two motors spin the flywheel using sprockets and chain.",tag:[["HD Hex flywheel motor","2 motors"],["4 inch compliant flywheel","Flywheel"]]},
 {t:"Pollen comes up through the middle of the ring, rides up the plate and flies out.",tag:[["64 degree launch plate","Launch plate"],["Logitech C920 camera","Camera looks where we aim"]]}],
shaft:[
 {t:"Two pillow blocks hold the shaft, one near each end.",tag:[["Bearing pillow block","Support"],["5 mm hex shaft","Shaft"]],spin:["a"]},
 {t:"The bearings let it spin with very little rubbing.",tag:[["Bearing pillow block","Bearing inside"]],spin:["a"]},
 {t:"Spacers and collars stop the gear and shaft from sliding.",tag:[["Hex spacer","Spacer"],["Shaft collar","Collar"],["45 tooth gear","Gear"]],spin:["a"]}],
m3:[
 {t:"The screw goes through both parts.",tag:[["M3 x 10 socket head screw","Screw"],["U channel","Part 1"],["Flat metal bracket","Part 2"]]},
 {t:"The washer spreads the force so the head does not dig in.",tag:[["M3 washer","Washer"]]},
 {t:"The nylon ring in the nylock nut grips the thread so shaking cannot loosen it.",tag:[["M3 nylock nut","Nylock nut"]]}]
};
Object.assign(EXPLAIN,{
climb:[
 {t:"Slides push the hooks up, higher than the bar.",tag:[["Climb hook (3D printed)","Hooks"],["Moving stage","Slides"]]},
 {t:"The robot drives in and lowers the hooks onto the bar.",tag:[["Climb hook (3D printed)","Hooks on"],["Bar on the field","Bar"]]},
 {t:"The winch winds in string. That pulls the hooks and the robot together, so the robot goes up.",tag:[["Winch spool","Winds in"],["Hook bar (3D printed)","Pulled down"]],spin:["k"]},
 {t:"The motor turns off. The pawl sits in a tooth, so the robot stays up.",tag:[["Ratchet wheel (3D printed)","Ratchet"],["Pawl (3D printed)","Pawl"]]}],
ratchet:[
 {t:"The motor turns the ratchet wheel and winds in the string.",tag:[["Ratchet wheel (3D printed)","Ratchet"],["Spool","Spool"]],spin:["w"]},
 {t:"Each slanted tooth lifts the pawl. Then it drops into the next gap. That is the click.",tag:[["Pawl (3D printed)","Pawl"]]},
 {t:"With the motor off, the load pulls back. The steep side of the tooth hits the pawl and stops.",tag:[["Load (the robot's weight)","Pulls down"],["Pawl (3D printed)","Blocks"]]},
 {t:"To come down, lift the pawl on purpose.",tag:[["Pawl (3D printed)","Lift to release"]]}],
oneway:[
 {t:"The motor turns the gold gear. The rollers roll into the narrow end and jam, so the shaft turns too.",tag:[["Steel roller","Jammed"],["Pointer (shows what the shaft does)","Shaft turns"]],spin:["o"]},
 {t:"Now the motor goes backward. The rollers slip into the wide end and roll freely.",tag:[["Steel roller","Free"],["Motor gear","Reversed"]],spin:["o"]},
 {t:"Watch the red pointer. It goes forward and never comes back.",tag:[["Pointer (shows what the shaft does)","Stays still"]]}]
});
