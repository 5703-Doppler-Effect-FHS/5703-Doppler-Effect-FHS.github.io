// EDIT THIS FILE to add lessons, mechanisms and CAD files. index.html can stay as it is.
const SITE = {
  team: "5703 Doppler Effect",              // your team number / name
  accent: "#2f5bea",               // your team color
  levels: [
    { id:"beginner", name:"Beginner", blurb:"Tools, fasteners and building things that stay together.",
      lessons:[
        { id:"screws", title:"Screw sizes and holes", time:"10 min",
          video:"",                // paste a YouTube video ID here, e.g. "abc123XYZ"
          form:"",                 // optional Google Form link for official scores
          notes:[
            ["What M3, M4, M5 mean","The number is the thread's outer diameter in millimetres. M3 is about 3 mm across."],
            ["Clearance hole or tapped hole","A clearance hole lets the screw pass through. A tapped hole has threads that grip it."],
            ["Picking a length","Add the thickness you are clamping to the depth of thread you need in the nut or insert."]
          ],
          table:{ head:["Size","Clearance hole","Tap drill","Hex key (socket head)","Nut wrench"],
                  rows:[["M3","3.4 mm","2.5 mm","2.5 mm","5.5 mm"],["M4","4.5 mm","3.3 mm","3 mm","7 mm"],["M5","5.5 mm","4.2 mm","4 mm","8 mm"]] },
          pre:[
            {q:"What does the 4 in M4 describe?",a:["Thread diameter","Screw length","Head width"],c:0},
            {q:"Which hole lets an M3 screw pass straight through?",a:["2.5 mm","3.4 mm","5.5 mm"],c:1},
            {q:"What keeps a nylock nut from backing off?",a:["A nylon ring","Glue","A second head"],c:0}
          ],
          post:[
            {q:"How wide is the thread on an M5 screw?",a:["About 2.5 mm","About 5 mm","About 8 mm"],c:1},
            {q:"You plan to cut M3 threads into a part. Which drill?",a:["2.5 mm","3.4 mm","4.2 mm"],c:0},
            {q:"Which hex key fits an M4 socket head screw?",a:["2 mm","3 mm","5 mm"],c:1}
          ],
          challenge:"Model a 40 x 20 x 4 mm plate with two M3 clearance holes 24 mm apart, centred on the plate."
        },
        { id:"inserts", title:"Heat-set inserts", time:"Coming soon" },
        { id:"joints", title:"Building rigid joints", time:"Coming soon" }
      ]},
    { id:"intermediate", name:"Intermediate", blurb:"Motion: gears, belts, bearings, servos and motors.",
      lessons:[ {id:"gears",title:"Gear ratios",time:"Coming soon"}, {id:"belts",title:"Belts and pulleys",time:"Coming soon"}, {id:"shafts",title:"Shafts and bearings",time:"Coming soon"} ]},
    { id:"advanced", name:"Advanced", blurb:"Designing and tuning full mechanisms.",
      lessons:[ {id:"slides",title:"Linear slides",time:"Coming soon"}, {id:"turret",title:"Turrets",time:"Coming soon"}, {id:"planetary",title:"Planetary gearboxes",time:"Coming soon"} ]}
  ],
  mechanisms:[
    {name:"Gear trains",tag:"Power transmission",text:"Trade speed for torque between shafts.",video:""},
    {name:"Planetary gears",tag:"Power transmission",text:"A large reduction on one axis.",video:""},
    {name:"Belt drives",tag:"Power transmission",text:"Move power across a distance.",video:""},
    {name:"Linear slides",tag:"Extension",text:"Reach up or out from a compact start.",video:""},
    {name:"Intakes",tag:"Game pieces",text:"Pull game pieces into the robot.",video:""},
    {name:"Turrets",tag:"Aiming",text:"Rotate a mechanism independently of the drive.",video:""}
  ],
  // Put files in a folder called "cad" and set file, e.g. file:"cad/servo-mount.step"
  cad:[
    {name:"Servo mount",type:"Reusable part",note:"Add your file",file:""},
    {name:"Motor plate",type:"Reusable part",note:"Add your file",file:""},
    {name:"Bearing block",type:"Reusable part",note:"Add your file",file:""}
  ],
  iterations:[
    {name:"Version 1",changed:"What you built first.",learned:"What went wrong and why.",file:""},
    {name:"Version 2",changed:"What you changed.",learned:"What improved.",file:""}
  ]
};
