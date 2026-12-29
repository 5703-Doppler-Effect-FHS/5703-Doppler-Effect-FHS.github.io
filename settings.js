// TEAM SETTINGS. You can change anything between the quotes.
const SETTINGS={
 // Paste the web app link from your Google Sheet here (see SETUP-SCORES.txt).
 // While this is empty, sign in still works, but scores stay on each computer.
 scoresLink:"https://script.google.com/macros/s/AKfycbx5OLkL2T506nPaL-K70c4kJfCmSgeDPQtX_5Eop-3g_jbbbyHVMk69yV6a37CJiju1VQ/exec",
 season:"2026-27"
};

// OUR PLAN (the "Our plan" page, for the Sustain Award). Type between the quotes, then upload this file.
// The lines below are suggestions. Change or delete anything that is not true for our team.
// Anyone can read this website: use first name and last initial only.
const PLAN={
 draft:true,   // change to false when the team has agreed on the plan
 // Goals for 3 years. "now" is today's number, "target" is where you want to be.
 goals:[
  {goal:"New members finish the basics",      measure:"Members who passed the safety and screws units", now:"", target:"", by:""},
  {goal:"Members come back next season",      measure:"Members who returned",                          now:"", target:"", by:""},
  {goal:"Pay for each season",                measure:"Money raised",                                  now:"", target:"", by:""},
  {goal:"Every job has two people",           measure:"Jobs with a lead and a learner",                now:"", target:"", by:""}
 ],
 // When and how the team checks these numbers, for example "First Monday of each month, at the team meeting".
 check:"",
 // What you found at each check: {date:"2027-01-04", note:"..."},
 checks:[],
 // Who does each job now, and who is learning it.
 roles:[
  {job:"Design and CAD",       lead:"", next:""},
  {job:"Building",             lead:"", next:""},
  {job:"Code",                 lead:"", next:""},
  {job:"Drive team",           lead:"", next:""},
  {job:"Outreach",             lead:"", next:""},
  {job:"Money and sponsors",   lead:"", next:""},
  {job:"Portfolio",            lead:"", next:""}
 ],
 // What could go wrong, and what we will do.
 risks:[
  {risk:"Seniors graduate",                backup:"Each senior teaches their job to a younger member and writes it down"},
  {risk:"We lose a sponsor",               backup:"Keep a list of other sponsors to ask"},
  {risk:"Only one person knows the code",  backup:"A second coder reads every change"},
  {risk:"A part breaks at an event",       backup:"Pack spares and the CAD files"}
 ],
 // A true story of a problem and how we changed the plan: {problem:"...", change:"..."},
 changes:[],
 // Season budget: {item:"Registration", cost:""},  and money coming in: {from:"School", amount:""},
 budget:[ {item:"Registration",cost:""}, {item:"Robot parts",cost:""}, {item:"Travel and events",cost:""} ],
 income:[]
};
