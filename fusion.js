// Unit "Fusion tools" (cad5): one lesson per Fusion tool, shown as Unit 2 of Design and CAD.
// To add your video for a lesson: upload the file, then type its name between the quotes for that lesson, for example "extrude":"cad-extrude.mp4".
const FUSIONVIDEOS={
 "drawing-shapes":"",
 "dimensions":"",
 "constraints":"",
 "trim-offset-project":"",
 "extrude":"",
 "holes":"",
 "fillet":"",
 "chamfer":"",
 "mirror":"",
 "rectangular-pattern":"",
 "circular-pattern":"",
 "revolve":"",
 "shell":"",
 "sweep-loft":"",
 "combine-split":"",
 "construction-planes":""};
PIC3D.fusion={src:"pics-fusion.webp",cols:6,rows:9,i:{"Line":[0],"Rectangle":[1],"Circle":[2],"Length":[3],"Diameter":[4],"Angle":[5],"Parallel":[6],"Perpendicular":[7],"Tangent line":[8],"Coincident":[9],"Trim":[10],"Offset":[11],"Project":[12],"Join":[13],"Cut":[14],"Symmetric":[15],"Loose fit hole":[16],"Counterbore":[17],"Countersink":[18],"Thread":[19],"Radius":[20],"Inside corner":[21],"Outside edge":[22],"Bevel":[23],"Lead-in":[24],"Elephant foot":[25],"Mirror plane":[26],"Symmetry":[27],"Half model":[28],"Quantity":[29],"Spacing":[30],"Grid":[31],"Axis":[32],"Total angle":[33],"Bolt circle":[34],"Profile":[35],"Spin line":[36],"Groove":[37],"Shell wall":[38],"Open face":[39],"Hollow part":[40],"Sweep":[41],"Path":[42],"Loft":[43],"Merge":[44],"Subtract":[45],"Split":[46],"Offset plane":[47],"Midplane":[48],"Angled plane":[49]}};
(function(){
const art=`<svg viewBox="0 0 240 140" aria-hidden="true"></svg>`;
const T=(title,slug,concepts,guide,remember)=>({l:lesson(title,concepts.map(c=>[...c,art]),{slot:slug,video:FUSIONVIDEOS[slug]}),guide,remember});
const L=[
T("Drawing shapes","drawing-shapes",[
 ["Line","A straight stroke between two clicked points.","Clicking four corners to draw the side view of a bracket."],
 ["Rectangle","A four sided shape made from two opposite corners.","The outline of a flat mounting plate."],
 ["Circle","A round shape made from a center point and a width.","Marking where a shaft goes through."]],
`Every part starts as a flat drawing. Pick a plane, then draw on it.
## Do it in Fusion
1. Press **Create Sketch** and click a flat plane or a flat face.
2. Press **L** for line, **R** for rectangle or **C** for circle.
3. Click to place points. Start at the origin (the center dot) when you can.
4. Press **Finish Sketch** when you are done.
> Make sure the shape is closed. A closed shape turns light blue inside and can be made solid.`,
"Start at the origin and close your shapes."),
T("Dimensions","dimensions",[
 ["Length","How long a straight edge is, typed as a number.","Setting the long side of a plate to 64 mm."],
 ["Diameter","The distance straight across a round shape.","Typing 3.4 mm for an M3 screw hole."],
 ["Angle","How far one edge is tilted from another, in degrees.","Setting a brace at 45 degrees."]],
`Dimensions are the numbers that set the size.
## Do it in Fusion
1. Press **D**.
2. Click a line, a circle, or two lines.
3. Move the mouse to where the number should sit and click.
4. Type the number and press **Enter**.
## Good habits
- Draw roughly first, then add exact numbers.
- To change a size later, double click the number.
> For our M3 screws, a loose fit hole is 3.4 mm across.`,
"Press D, click, type the number."),
T("Constraints","constraints",[
 ["Parallel","Two lines that always point the same way and never meet.","Keeping the two long sides of a slot lined up."],
 ["Perpendicular","Two lines that meet at a square corner.","The two legs of an L bracket."],
 ["Tangent line","A straight stroke that touches a curve smoothly without crossing it.","The straight side of a belt leaving a pulley."],
 ["Coincident","A point stuck onto another point or line.","Pinning the corner of a rectangle to the origin."]],
`Constraints are rules that your lines must follow. They keep the shape right when sizes change.
## Do it in Fusion
1. Open your sketch.
2. In the **Constraints** section of the toolbar, click the rule you want.
3. Click the two things it should apply to.
4. Small symbols appear to show the rules. Click a symbol and press **Delete** to remove it.
> Blue lines can still move. Black lines are locked in place.`,
"Blue can move, black is locked."),
T("Trim, offset and project","trim-offset-project",[
 ["Trim","Cuts away the extra piece of a line up to where it crosses another.","Removing the overlap between two circles."],
 ["Offset","Copies an outline a set distance inside or outside itself.","Making a 2 mm wide rim around a plate."],
 ["Project","Brings edges from a finished part into your current drawing.","Copying hole positions from a motor onto a new mount."]],
`Three tools that save you from drawing things twice.
## Do it in Fusion
- **Trim (T):** hover over the extra piece. It turns red. Click to remove it.
- **Offset (O):** click the outline, type the distance, press Enter.
- **Project (P):** click edges or faces of a part. They show up in your sketch in purple.
> Project is the easiest way to make two parts line up.`,
"T trims, O offsets, P projects."),
T("Extrude","extrude",[
 ["Join","Adds the new shape onto a part you already have.","Growing a round post up from a plate."],
 ["Cut","Takes the new shape away from a part.","Making a square window through a panel."],
 ["Symmetric","Grows the same amount to both sides of the drawing.","A wheel spacer centered on its sketch."]],
`Extrude pulls a flat shape into a solid. It is the tool you will use most.
## Do it in Fusion
1. Press **E**.
2. Click inside the closed shape.
3. Drag the arrow or type the thickness.
4. Pick what it does: **New Body**, **Join**, **Cut** or **Intersect**.
5. Press **OK**.
> If Fusion cuts when you wanted to add, check the Operation box.`,
"Press E, then check if it says Join or Cut."),
T("Holes and threads","holes",[
 ["Loose fit hole","A hole a bit wider than the screw, so it slides through.","3.4 mm for one of our M3 screws."],
 ["Counterbore","A flat bottomed pocket that hides a round screw head.","Sinking a socket head screw so a wheel does not hit it."],
 ["Countersink","A cone shaped pocket for a screw with a slanted head.","A flat head screw sitting level with a panel."],
 ["Thread","The spiral ridge that lets a screw grip.","The inside of a tapped M3 hole."]],
`The Hole tool makes screw holes with the right shape and size.
## Do it in Fusion
1. Press **H**.
2. Click the face, then click two edges and type the distances from them. You can also place it on a sketch point.
3. Pick the hole type: **Simple**, **Counterbore** or **Countersink**.
4. Type the size and depth. For a through hole, set the extent to **All**.
- For real screw threads, use **Create > Thread** and tick **Modeled** if you will 3D print it.
> We only use M3 screws, so learn the M3 sizes first.`,
"Press H. We only use M3."),
T("Fillet","fillet",[
 ["Radius","The size of the round curve, measured from its center.","A 3 mm value gives a gentle corner."],
 ["Inside corner","A corner that points into the part, where cracks like to start.","Where the upright of a bracket meets its base."],
 ["Outside edge","A corner that points away from the part and can scratch.","The rim of a plate you pick up by hand."]],
`Fillet rounds off a sharp edge.
## Do it in Fusion
1. Press **F**.
2. Click one or more edges.
3. Type the radius and press **OK**.
## When to use it
- Inside corners: makes the part much harder to snap.
- Outside edges: nicer to hold and easier on wires.
> Do fillets near the end. Changing the shape later can break them.`,
"Round inside corners to make parts stronger."),
T("Chamfer","chamfer",[
 ["Bevel","The slanted flat face left where a sharp edge was cut off.","The flat slanted strip around the top of a block."],
 ["Lead-in","A small slant that guides one part into another.","The opening of a bearing pocket."],
 ["Elephant foot","A small lip that spreads out on the first printed layer.","A print that will not sit in its slot until the bottom edge is slanted."]],
`Chamfer cuts an edge off at a flat angle.
## Do it in Fusion
1. Choose **Modify > Chamfer**.
2. Click the edges.
3. Type the distance and press **OK**.
## Fillet or chamfer?
| Use a chamfer | Use a fillet |
| Helping parts slide together | Stopping cracks |
| Bottom edges of a 3D print | Edges you touch |
> A 0.5 mm chamfer on bottom edges helps printed parts fit.`,
"Chamfers help parts slide in."),
T("Mirror","mirror",[
 ["Mirror plane","The flat surface that acts like the looking glass.","The middle of a robot, between left and right."],
 ["Symmetry","When one half matches the other half flipped over.","The two side plates of an intake."],
 ["Half model","Drawing one side only and letting Fusion make the other.","Designing the left of a drivetrain first."]],
`Mirror copies something to the other side, flipped.
## Do it in Fusion
1. Choose **Create > Mirror**.
2. Pick the type: features, bodies, faces or components.
3. Click what you want to copy.
4. Click **Mirror Plane**, then click a flat face or a middle plane.
5. Press **OK**.
> Draw your part centered on the origin, so the middle planes are ready to use.`,
"Model one half, mirror the other."),
T("Rectangular pattern","rectangular-pattern",[
 ["Quantity","How many copies there are, counting the first one.","Typing 4 to get a row of four holes."],
 ["Spacing","The gap from one copy to the next, center to center.","8 mm between holes, like a goBILDA grid."],
 ["Grid","Copies going in two directions, in rows and columns.","A plate full of mounting holes."]],
`Rectangular pattern repeats something in straight rows.
## Do it in Fusion
1. Choose **Create > Pattern > Rectangular Pattern**.
2. Pick the type, then click what to repeat.
3. Click **Axes** and click an edge for the direction.
4. Type the quantity and the distance. Choose **Spacing** to set the gap between copies.
5. Add a second direction to make a grid.
> goBILDA parts use an 8 mm grid. Match it and your parts bolt right on.`,
"Model one hole, then pattern it."),
T("Circular pattern","circular-pattern",[
 ["Axis","The line that copies go around, like an axle.","The center of a wheel."],
 ["Total angle","How far around the circle the copies spread, in degrees.","360 for a full ring of screw holes."],
 ["Bolt circle","A ring of holes that are all the same distance from the middle.","The screw holes on a servo horn or hub."]],
`Circular pattern repeats something around a center.
## Do it in Fusion
1. Choose **Create > Pattern > Circular Pattern**.
2. Pick the type, then click what to repeat.
3. Click **Axis**, then click a round face or an axis.
4. Type the quantity. Leave it on **Full** for all the way around.
5. Press **OK**.
> Great for wheel spokes, gear teeth and screw rings.`,
"One copy, one axis, one number."),
T("Revolve","revolve",[
 ["Profile","The flat outline that a tool turns into a solid.","Half the side view of a pulley."],
 ["Spin line","The straight line the outline turns around to make a round part.","The middle of a spacer."],
 ["Groove","A channel running all the way around a round part.","Where a round belt sits on a pulley."]],
`Revolve spins a flat shape around a line to make a round part.
## Do it in Fusion
1. Draw half of the side view, and a line down the middle.
2. Choose **Create > Revolve**.
3. Click the shape, then click **Axis** and click the middle line.
4. Press **OK**.
> Pulleys, spacers, rollers and knobs are all easy with Revolve.`,
"Draw half, spin it."),
T("Shell","shell",[
 ["Shell wall","The side left standing after the inside is scooped out.","2 mm walls on an electronics box."],
 ["Open face","The side that gets removed so you can reach inside.","The top of a battery holder."],
 ["Hollow part","A solid with its inside scooped out to save weight and plastic.","A light cover for a control hub."]],
`Shell hollows out a solid and keeps the walls.
## Do it in Fusion
1. Choose **Modify > Shell**.
2. Click the face you want open.
3. Type the wall thickness and press **OK**.
> Fillet the outside first, then shell. The inside follows the curve.`,
"Pick the open side, then the wall."),
T("Sweep and loft","sweep-loft",[
 ["Sweep","Drags one outline along a curve to make a solid.","A bent wire guide."],
 ["Path","The curve that the outline travels along.","The route a tube takes around a motor."],
 ["Loft","Blends smoothly from one outline to a different one.","A funnel that goes from square to round."]],
`Two tools for curvy shapes.
## Sweep
1. Draw the outline on one plane and the curve on another.
2. Choose **Create > Sweep**.
3. Click the outline, then the curve.
## Loft
1. Draw two outlines on two planes.
2. Choose **Create > Loft**.
3. Click the first outline, then the second.
> Use these for intake ramps, funnels and guides.`,
"Sweep follows a path, loft joins shapes."),
T("Combine and split","combine-split",[
 ["Merge","Turns two touching solids into one.","Gluing a tab onto a plate in the design."],
 ["Subtract","Uses one solid to carve its shape out of another.","Cutting a motor shaped pocket into a mount."],
 ["Split","Slices one solid into two pieces.","Halving a big part so it fits the printer."]],
`Combine and Split Body work with whole solids.
## Do it in Fusion
- **Modify > Combine:** click the target body, then the tool bodies. Pick Join, Cut or Intersect. Tick **Keep Tools** to keep the second body.
- **Modify > Split Body:** click the body, then the plane or face to cut with.
> A big print that does not fit can be split and screwed back together.`,
"Combine joins or carves. Split slices."),
T("Construction planes","construction-planes",[
 ["Offset plane","A new drawing surface floating a set distance from a face.","A plane 20 mm above the base."],
 ["Midplane","A new surface exactly halfway between two faces.","The center of a block, ready for mirroring."],
 ["Angled plane","A new surface tilted around an edge.","Drawing on a 30 degree slant for a camera mount."]],
`Sometimes there is no flat face where you need to draw. Make your own plane.
## Do it in Fusion
1. Open the **Construct** menu.
2. **Offset Plane:** click a face and type the distance.
3. **Midplane:** click two faces.
4. **Plane at Angle:** click a straight edge and type the angle.
5. Create a sketch on the new plane.
> Loft needs outlines on two planes, so Offset Plane helps a lot.`,
"No face there? Make a plane.")];

const u=unit("cad5","Fusion tools, one by one","Beginner",L.map(x=>x.l));
const cat=SITE.categories.find(c=>c.id==="cad"); cat.units.splice(1,0,u);
window.FUSION=L;



})();
