// Intake, transfer, shooter and soft-part lessons, plus their 3D models.
Object.assign(MECHS,{
 vector:{t:"Centering intake",g:"Intakes",w:"Flat side wheels that pull balls to the middle.",h:"Soft wheels lie flat on each side. Their inside edges both move toward the robot, so a ball that arrives off to one side is pushed in and centered.",u:"Feeding a narrow transfer from a wide pickup.",c:"Leave a gap slightly smaller than the ball, or it spins in place.",l:"mech4-0"},
 bands:{t:"Rubber band intake",g:"Intakes",w:"Bands stretched along a roller.",h:"The bands bend around the ball and drag it in. They give a lot, so the height does not have to be perfect.",u:"Cheap first prototypes and odd shaped pieces.",c:"Bands snap and stretch out. Carry spares.",l:"mech4-0"},
 tubing:{t:"Surgical tubing intake",g:"Intakes",w:"Short rubber tubes that flick pieces in.",h:"The tubes stick out from a roller and whip the ball inward. They reach far and forgive bad aim.",u:"Wide pickups and pieces sitting against a wall.",c:"Long tubing can tangle. Keep it short enough to miss the frame.",l:"mech4-0"},
 transwheels:{t:"Wheel transfer",g:"Transfers",w:"Soft wheels push balls up a wall.",h:"The ball is squeezed between the wheels and the wall. Turning wheels roll it up, and stopped wheels hold it there.",u:"Short, simple paths to a shooter.",c:"Wheels spaced too far apart leave a dead spot where a ball stops.",l:"mech4-2"},
 transbelt:{t:"Belt transfer",g:"Transfers",w:"Two belts carry balls between them.",h:"Both inside faces move the same way. The belts touch each ball over a long distance, so it stays under control.",u:"Holding and lining up several balls.",c:"Belts need tension. A loose one slips.",l:"mech4-2"},
 kicker:{t:"Kicker wheel",g:"Transfers",w:"An arm that feeds one ball at a time.",h:"A waiting ball is lifted into the flywheel by one arm. The next ball rolls down and waits.",u:"Controlling exactly when you shoot.",c:"Do not fire until the flywheel is up to speed.",l:"mech4-2"},
 spindexer:{t:"Spinning indexer",g:"Transfers",w:"A disc with pockets that sorts and feeds.",h:"Each pocket holds one ball. The disc turns a third of a turn to bring the next ball to the opening.",u:"Keeping balls apart, or choosing which color to shoot.",c:"It takes more space and needs a sensor or encoder to stop in the right place.",l:"mech4-2"},
 overunder:{t:"Underhand vs overhand",g:"Shooters",w:"Where the wheel sits changes how the ball spins.",h:"Underhand puts the wheel under the ball and gives backspin. Overhand puts the wheel over the ball and gives topspin.",u:"Choosing a shooter layout before you build it.",c:"Changing sides also changes the arc, so tune your speed again.",l:"mech4-1"}
});
Object.assign(MECHS.intake,{g:"Intakes",t:"Hyperion intake and transfer",w:"Pulls pollen in and carries it up to the turret.",h:"A front roller of soft wheels pulls pollen in while vector wheels on the sides center it. Three shafts of soft wheels carry it up a printed ramp. A servo gate holds it there, then lets it into the turret. One motor drives the intake and another drives the transfer, both through #25 chain.",u:"Our BIOBUZZ robot.",c:"Squeeze the ball about 1 cm. Too little slips, too much jams. Check chain tension after every few matches."});
Object.assign(MECHS.claw,{g:"Arms and lifts"});
Object.assign(MECHS.shooter,{g:"Shooters",t:"Hooded flywheel (underhand)",h:"The wheel sits under the ball and the hood sits over it. The ball rolls along the hood and flies out with backspin, at about half the speed of the wheel's edge."});
Object.assign(MECHS.turret,{g:"Shooters",t:"Hyperion turret",w:"Aims by itself and shoots overhand.",h:"A servo turns a 63 tooth gear, which turns a 93 tooth ring. The pollen comes up through the middle of the ring, then a 4 inch soft flywheel pushes it up a 64 degree plate and out with forward spin.",u:"On Hyperion, for BIOBUZZ. The camera rides on top, so it looks where we aim.",c:"Limit how far it turns, or the wires will twist."});
(()=>{const order=["gears","idler","compound","bevel","worm","rack","belt","chain","mecanum","wheels","odometry","arm","fourbar","slide","claw","climb","ratchet","oneway","intake","vector","bands","tubing","transwheels","transbelt","kicker","spindexer","turret","shooter","overunder"];
  const all={...MECHS},keys=Object.keys(all);keys.forEach(k=>delete MECHS[k]);[...order,...keys].forEach(k=>{if(all[k])MECHS[k]=all[k]})})();

/* ---------- two new lessons ---------- */
(()=>{const u=SITE.categories.flatMap(c=>c.units).find(u=>u.id==="mech4"); u.title="Intakes, transfers and shooters";
  const bar=(x)=>L(20,75,220,75)+[20,86,153,220].map(v=>L(v,66,v,84)).join("")+C(x,75,9,1);
  u.lessons.push(
   lesson("Moving pieces",[
    ["Wheel transfer","Spinning wheels on one side push a piece along a wall.","Three wheels roll a ball up into the shooter.",S(L(150,15,150,125)+[30,70,110].map(y=>C(100,y,20)).join("")+C(132,90,18,1))],
    ["Belt transfer","Belts that carry a piece over a long distance.","Two belts hold three balls in a line.",S(P("M70 20V120M170 20V120")+[35,70,105].map(y=>C(120,y,17,1)).join("")+A(55,110,55,30)+A(185,110,185,30))],
    ["Kicker","An arm that pushes one piece into the shooter on command.","One third of a turn feeds one shot.",S(C(110,85,8,1)+L(110,85,110,35)+L(110,85,153,110)+L(110,85,67,110)+C(155,48,18))],
    ["Indexer","A part that keeps pieces separate and releases them one at a time.","A disc with three pockets.",S(C(120,70,55)+C(120,70,8,1)+[0,1,2].map(i=>C(120+33*Math.cos(i*2.094),70+33*Math.sin(i*2.094),15,i?0:1)).join(""))]]),
   lesson("Soft parts: rubber and silicone",[
    ["Compliant","Able to bend or squash and then spring back.","A soft wheel wraps around a ball.",S(P("M75 75Q75 30 120 30T165 75Q150 95 120 92T75 75")+C(120,112,22,1))],
    ["Shore hardness","A number for how hard a soft material is. Higher is harder.","A 30A wheel is softer than a 60A wheel.",S(bar(110)+T(20,110,"soft")+T(196,110,"hard"))],
    ["Durometer","The tool that measures shore hardness, and also a nickname for the number.","Press it on a wheel and read the dial.",S(C(120,55,38)+L(120,55,140,35)+R(112,93,16,22,1)+L(120,115,120,132))],
    ["Silicone","A soft, grippy material that can be poured into a mold.","Our cast intake wheels.",S(P("M60 60H180L165 115H75Z")+P("M120 15Q135 38 120 48Q105 38 120 15",1))]]));
})();

const hbar=`<figure class="hard" aria-label="Shore hardness scales"><div class="scale"><b>Shore 00</b><span>very soft: gel, foam, sponge</span></div><div class="scale a"><b>Shore A</b><span>rubber, silicone, most wheels</span></div><div class="scale d"><b>Shore D</b><span>hard plastic, hard hats</span></div>
<div class="ruler"><i style="left:14%"><b>25A</b>rubber band</i><i style="left:30%"><b>30A</b>intake wheel</i><i style="left:47%"><b>50A</b>firm wheel</i><i style="left:66%"><b>70A</b>tire tread</i><i style="left:86%"><b>98A</b>skate wheel</i></div></figure>`;
const geoCard=(name,note,best,draw)=>`<div class="geo">${S(draw)}<h4>${name}</h4><p>${note}</p><p class="dim small"><b>Use for:</b> ${best}</p></div>`;
const spokes=(curve)=>[0,1,2,3,4,5,6,7].map(i=>{const a=i*.785,p=(r,d)=>`${120+r*Math.cos(a+d)} ${70+r*Math.sin(a+d)}`;return P(`M${p(14,0)}Q${p(36,curve)} ${p(52,curve*.5)}`)}).join("");
const geos=`<h3>Shape matters as much as hardness</h3><div class="geos">
${geoCard("Solid","Barely squashes. Grips well but jams easily.","rollers that need an exact size.",C(120,70,52,0)+C(120,70,42,0)+C(120,70,9,1))}
${geoCard("Curved spoke","Spokes fold as the ball passes. Put them so the tips trail behind the spin.","most intakes.",C(120,70,13,1)+spokes(.6))}
${geoCard("Straight spoke or star","Bends the same in both directions.","rollers that reverse often.",C(120,70,13,1)+spokes(0))}
${geoCard("Flap or tubing","Very floppy and reaches far. Wears out sooner.","picking up from odd angles.",C(120,70,13,1)+[0,1,2,3,4].map(i=>{const a=i*1.257;return P(`M${120+13*Math.cos(a)} ${70+13*Math.sin(a)}q${34*Math.cos(a)} ${34*Math.sin(a)+6} ${46*Math.cos(a+.5)} ${46*Math.sin(a+.5)}`)}).join(""))}
${geoCard("Rubber bands","Stretch around the piece. Cheap and quick to replace.","first prototypes.",C(70,70,26)+C(170,70,26)+L(70,44,170,44)+L(70,96,170,96))}
${geoCard("Tread and grip tape","Ridges or tape add grip to a hard part.","belts, ramps and claw fingers.",R(45,55,150,30)+[0,1,2,3,4,5,6].map(i=>L(55+i*20,55,67+i*20,85)).join(""))}
</div>`;

GUIDE["mech4-0"].m=["intake","vector","bands","tubing"];
GUIDE["mech4-0"].b+=`
## Four styles of intake
| Style | Good at | Weak at |
| Roller with soft wheels | Fast, even, easy to tune | Needs the ball lined up |
| Centering side wheels | Pulls balls to the middle | More motors or belts |
| Rubber bands | Cheap, forgiving on height | Bands snap |
| Surgical tubing | Long reach, odd angles | Floppy and less exact |`;
GUIDE["mech4-1"].m=["overunder","shooter","turret","field"];
GUIDE["mech4-1"].b+=`
## Underhand vs overhand
| | Underhand | Overhand |
| Wheel is | under the ball | over the ball |
| Guide is | a hood on top | a plate underneath |
| Spin | backspin | topspin |
| In the air | floats and drops softly | dives down faster |
| Feeding | ball enters over the wheel | ball rolls up the plate from below |
The Hyperion turret is **overhand**: the pollen comes up through the middle and the flywheel pushes it up the plate.
> Words differ between teams. Always check where the wheel sits and which way the ball spins.`;
GUIDE["mech4-2"]={m:["transwheels","transbelt","kicker","spindexer"],b:`
A **transfer** carries pieces from the intake to the scorer. Most jams happen here.
## Which one to pick
| Style | Parts | Best when |
| Wheels and a wall | Few | The path is short |
| Two belts | More | You hold several pieces in a line |
| Kicker | One servo or motor | You need to choose the exact moment of each shot |
| Spinning indexer | Disc and sensor | You want to sort or keep pieces apart |
## Rules that stop jams
1. Keep the same small squeeze along the whole path.
2. Never leave a gap longer than the ball without a wheel or belt touching it.
3. Round every corner the ball goes around.
4. Put a sensor where the ball waits, so code knows it is there.`,
t:"Build the path out of cardboard first. Push a ball through by hand and mark every spot where it catches."};
GUIDE["mech4-3"]={b:`
Soft parts grip pieces without crushing them. Two things decide how they act: **the material** and **the shape**.
## Shore hardness
The number comes with a letter. The letter is the scale, and a number on one scale cannot be swapped for another.`,
get h(){return hbar+md(`
## Soft wheels you can buy
| Hardness | Feel | Try it for |
| 30A to 35A | Soft, like a rubber band | Intakes |
| 40A | Like a pencil eraser | Intakes and transfers |
| 50A to 60A | Firm | Flywheels, which hold their shape better at high speed |
Colors are not the same between stores. AndyMark and REV each use their own, so read the number.
## Material
| Material | Good | Watch out |
| Silicone | Very grippy and soft, easy to cast | Tears if it has a sharp corner |
| Rubber | Tough, wears slowly | Harder to make yourself |
| TPU (printed) | Any shape you can draw | Usually firmer, around 85A to 95A, so give it thin spokes |`)+geos+md(`
## Casting your own wheels
1. Print a two part mold and a hex core for the shaft.
2. Mix the two parts exactly as the bottle says.
3. Pour slowly in one corner so bubbles can escape.
4. Wait the full cure time before you open it.
## Intake or transfer?
- **Intake:** softer and longer spokes, so it forgives bad aim.
- **Transfer:** a bit firmer, so each ball moves the same way every time.
- Dust kills grip. Wipe soft wheels before matches.`)},
t:"Test two hardnesses on the same intake at the same height. Count how many of 20 balls each one picks up."};
Object.assign(REMEMBER,{"mech4-2":"A ball should always be touched by something that moves it.","mech4-3":"Softer and longer spokes forgive more. Firmer keeps its shape."});
