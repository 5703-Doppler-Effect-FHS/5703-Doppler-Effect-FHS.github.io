// Lesson text, reminders, quiz questions and levels for the Fusion tools unit. Loads after guides.js and path.js.
FUSION.forEach((x,i)=>{GUIDE["cad5-"+i]={b:x.guide};REMEMBER["cad5-"+i]=x.remember});
LESSONLEVEL.cad5="BBBBBBBBBBBIIIII";
{const r=ROLES.find(r=>r[0]==="cad"); r[3].splice(1,0,"cad5")}
QX.cad5=[
 ["You changed one side of a plate and the corners stopped being square. What was missing?","A perpendicular constraint",["A fillet","A shell","A thread"],"The rule keeps the corner square when sizes change."],
 ["You need the same hole on the left and right sides of a plate. What is fastest?","Mirror it",["Draw it again by eye","Loft it","Shell the plate"],"Mirror makes an exact flipped copy."],
 ["You need six screw holes evenly around a hub. Which tool?","Circular pattern",["Rectangular pattern","Sweep","Chamfer"],"It spaces copies around an axis."],
 ["A printed peg will not start into its hole. What helps most?","A chamfer on the tip",["A longer peg","A shell","A thread"],"The slant guides the peg in."],
 ["A bracket keeps cracking where the two legs meet. What should you add?","A fillet in the inside corner",["A hole in the corner","A chamfer on the far end","A mirror"],"A curve spreads the force."],
 ["You want a light box with 2 mm walls and an open top. Which tool?","Shell",["Revolve","Offset plane","Trim"],"Shell hollows the solid and keeps walls."],
 ["You want to make a round spacer from a side view. Which tool?","Revolve",["Mirror","Rectangular pattern","Project"],"It spins the shape around a line."],
 ["Your Extrude made a hole but you wanted a post. What do you change?","Change the operation to Join",["Change the color","Add a constraint","Delete the sketch"],"Cut removes material, Join adds it."]];
