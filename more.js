// Icons, hover words, memory games, CAD pages, my progress and the team page.

/* ---------- icons ---------- */
// Most drawings are from Lucide (lucide.dev, ISC license). Motor, drivetrain, gears and planetary are ours.
const ICON={
 ai:'<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>', ai1:'<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>', "AI examples":'<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
 lv1:'<path d="M4 20V16"/><path d="M9 20V12" opacity=".28"/><path d="M14 20V8" opacity=".28"/><path d="M19 20V4" opacity=".28"/>',
 lv2:'<path d="M4 20V16"/><path d="M9 20V12"/><path d="M14 20V8" opacity=".28"/><path d="M19 20V4" opacity=".28"/>',
 lv3:'<path d="M4 20V16"/><path d="M9 20V12"/><path d="M14 20V8"/><path d="M19 20V4" opacity=".28"/>',
 lv4:'<path d="M4 20V16"/><path d="M9 20V12"/><path d="M14 20V8"/><path d="M19 20V4"/>',

 start:'<path d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528"/>',
 cad:'<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
 build:'<path d="m15 12-9.373 9.373a1 1 0 0 1-3.001-3L12 9"/><path d="m18 15 4-4"/><path d="m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172v-.344a2 2 0 0 0-.586-1.414l-1.657-1.657A6 6 0 0 0 12.516 3H9l1.243 1.243A6 6 0 0 1 12 8.485V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5"/>',
 wire:'<path d="M12 22v-5"/><path d="M15 8V2"/><path d="M17 8a1 1 0 0 1 1 1v4a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1z"/><path d="M9 8V2"/>',
 mech:'<path d="M11 10.27 7 3.34"/><path d="m11 13.73-4 6.93"/><path d="M12 22v-2"/><path d="M12 2v2"/><path d="M14 12h8"/><path d="m17 20.66-1-1.73"/><path d="m17 3.34-1 1.73"/><path d="M2 12h2"/><path d="m20.66 17-1.73-1"/><path d="m20.66 7-1.73 1"/><path d="m3.34 17 1.73-1"/><path d="m3.34 7 1.73 1"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="12" r="8"/>',
 code:'<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/>',
 comp:'<path d="M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2"/><path d="M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2"/><path d="M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3"/><path d="M4 22h16"/><path d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z"/><path d="M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3"/>',
 team:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><path d="M16 3.128a4 4 0 0 1 0 7.744"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><circle cx="9" cy="7" r="4"/>',
 new:'<circle cx="12" cy="12" r="10"/><path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"/>',
 start1:'<circle cx="12" cy="12" r="10"/><path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"/>',
 start2:'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
 cad1:'<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',
 cad5:'<path d="m18 13-.654-4.736a4 4 0 0 0-2.756-3.266l-9.163-2.9a2 2 0 0 0-2.017.493l-.82.819a2 2 0 0 0-.492 2.017l2.9 9.163a4 4 0 0 0 3.266 2.756L13 18"/><path d="M18.648 12.352a1.205 1.205 0 0 1 1.704 0l1.296 1.296a1.205 1.205 0 0 1 0 1.704l-6.296 6.296a1.205 1.205 0 0 1-1.704 0l-1.296-1.296a1.205 1.205 0 0 1 0-1.704z"/><path d="m3 3 6.586 6.586"/><circle cx="11" cy="11" r="2"/>',
 cad2:'<path d="m12.99 6.74 1.93 3.44"/><path d="M19.136 12a10 10 0 0 1-14.271 0"/><path d="m21 21-2.16-3.84"/><path d="m3 21 8.02-14.26"/><circle cx="12" cy="5" r="2"/>',
 cad4:'<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/>',
 cad3:'<path d="M10 22V7a1 1 0 0 0-1-1H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5a1 1 0 0 0-1-1H2"/><rect x="14" y="2" width="8" height="8" rx="1"/>',
 build1:'<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16"/><circle cx="12" cy="12" r="4"/>',
 build2:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"/>',
 build3:'<path d="m11 6 1.5-1.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5L18 13"/><path d="m13 18-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11"/><path d="m9 15 6-6"/>',
 build7:'<path d="M7 10H6a4 4 0 0 1-4-4 1 1 0 0 1 1-1h4"/><path d="M7 5a1 1 0 0 1 1-1h13a1 1 0 0 1 1 1 7 7 0 0 1-7 7H8a1 1 0 0 1-1-1z"/><path d="M9 12v5"/><path d="M15 12v5"/><path d="M5 20a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3 1 1 0 0 1-1 1H6a1 1 0 0 1-1-1"/>',
 wire1:'<path d="M12 20v2"/><path d="M12 2v2"/><path d="M17 20v2"/><path d="M17 2v2"/><path d="M2 12h2"/><path d="M2 17h2"/><path d="M2 7h2"/><path d="M20 12h2"/><path d="M20 17h2"/><path d="M20 7h2"/><path d="M7 20v2"/><path d="M7 2v2"/><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="8" y="8" width="8" height="8" rx="1"/>',
 wire2:'<path d="M17 19a1 1 0 0 1-1-1v-2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a1 1 0 0 1-1 1z"/><path d="M17 21v-2"/><path d="M19 14V6.5a1 1 0 0 0-7 0v11a1 1 0 0 1-7 0V10"/><path d="M21 21v-2"/><path d="M3 5V3"/><path d="M4 10a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2z"/><path d="M7 5V3"/>',
 mech3:'<path d="M12 12H5a2 2 0 0 0-2 2v5"/><path d="M15 19h7"/><path d="M16 19V2"/><path d="M6 12V7a2 2 0 0 1 2-2h2.172a2 2 0 0 1 1.414.586l3.828 3.828A2 2 0 0 1 16 10.828"/><path d="M7 19h4"/><circle cx="13" cy="19" r="2"/><circle cx="5" cy="19" r="2"/>',
 mech4:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
 code0:'<path d="M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z"/><path d="M20.054 15.987H3.946"/>',
 code1:'<path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/>',
 code2:'<line x1="6" x2="10" y1="11" y2="11"/><line x1="8" x2="8" y1="9" y2="13"/><line x1="15" x2="15.01" y1="12" y2="12"/><line x1="18" x2="18.01" y1="10" y2="10"/><path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59l-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258q-.01-.075-.017-.151A4 4 0 0 0 17.32 5"/>',
 code3:'<line x1="10" x2="14" y1="2" y2="2"/><line x1="12" x2="15" y1="14" y2="11"/><circle cx="12" cy="14" r="8"/>',
 code4:'<path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"/><circle cx="12" cy="13" r="3"/>',
 code8:'<path d="M13 5h8"/><path d="M13 12h8"/><path d="M13 19h8"/><path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/>',
 code5:'<line x1="2" x2="5" y1="12" y2="12"/><line x1="19" x2="22" y1="12" y2="12"/><line x1="12" x2="12" y1="2" y2="5"/><line x1="12" x2="12" y1="19" y2="22"/><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="3"/>',
 code6:'<path d="M9 5h8.5a1 1 0 0 1 0 7h-11a1 1 0 0 0 0 7H15"/><circle cx="18" cy="19" r="3"/><circle cx="6" cy="5" r="3"/>',
 code7:'<circle cx="19" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><path d="M5 17A12 12 0 0 1 17 5"/>',
 comp1:'<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/>',
 comp2:'<path d="M8 2v3"/><path d="M16 2v3"/><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="m9 15 2 2 4-4"/>',
 team1:'<path d="M2 6h4"/><path d="M2 10h4"/><path d="M2 14h4"/><path d="M2 18h4"/><rect width="16" height="20" x="4" y="2" rx="2"/><path d="M9.5 8h5"/><path d="M9.5 12H16"/><path d="M9.5 16H14"/>',
 team2:'<path d="M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15"/><path d="M11 12 5.12 2.2"/><path d="m13 12 5.88-9.8"/><path d="M8 7h8"/><circle cx="12" cy="17" r="5"/><path d="M12 18v-2h-.5"/>',
 team3:'<path d="M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4 4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3"/><path d="M4 9a5 5 0 0 1 8 4 5 5 0 0 1-8-4"/><path d="M5 21h14"/>',
 lessons:'<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
 rules:'<path d="M12 5v16"/><path d="M16 13h2"/><path d="M16 9h2"/><path d="M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z"/><path d="M6 13h2"/><path d="M6 9h2"/>',
 ruler:'<path d="M13 7 8.7 2.7a2.41 2.41 0 0 0-3.4 0L2.7 5.3a2.41 2.41 0 0 0 0 3.4L7 13"/><path d="m8 6 2-2"/><path d="m18 16 2-2"/><path d="m17 11 4.3 4.3c.94.94.94 2.46 0 3.4l-2.6 2.6c-.94.94-2.46.94-3.4 0L11 17"/><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',
 file:'<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/><path d="M12 10v6"/><path d="m15 13-3 3-3-3"/>',
 printer:'<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/>',
 words:'<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/><path d="m8 13 4-7 4 7"/><path d="M9.1 11h5.7"/>',
 chart:'<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
 trend:'<path d="M16 7h6v6"/><path d="m22 7-8.5 8.5-5-5L2 17"/>',
 plan:'<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
 tips:'<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',
 person:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
 topics:'<path d="M11 5h10"/><path d="M11 12h10"/><path d="M11 19h10"/><path d="M4 4h1v5"/><path d="M4 9h2"/><path d="M6.5 20H3.4c0-1 2.6-1.925 2.6-3.5a1.5 1.5 0 0 0-2.6-1.02"/>',
 pre:'<path d="M16 4h2a2 2 0 0 1 2 2v2"/><path d="M21.34 15.664a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"/><path d="M8 22H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/>',
 post:'<path d="M21.801 10A10 10 0 1 1 17 3.335"/><path d="m9 11 3 3L22 4"/>',
 cards:'<path d="M7 2h10"/><path d="M5 6h14"/><rect width="18" height="12" x="3" y="10" rx="2"/>',
 pairs:'<path d="M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z"/>',
 watch:'<path d="M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z"/><circle cx="12" cy="12" r="10"/>',
 spin:'<path d="m15.194 13.707 3.814 1.86-1.86 3.814"/><path d="M16.472 7.528A5 10 0 1 0 13 21.798"/><path d="M21.798 11A10 5 0 1 0 19 15.57"/>',
 check:'<circle cx="12" cy="12" r="10"/><path d="m16 9-5.5 5.5L8 12"/>',
 photo:'<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
 flask:'<path d="M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2"/><path d="M6.453 15h11.094"/><path d="M8.5 2h7"/>',
 calc:'<rect width="16" height="20" x="4" y="2" rx="2"/><line x1="8" x2="16" y1="6" y2="6"/><line x1="16" x2="16" y1="14" y2="18"/><path d="M16 10h.01"/><path d="M12 10h.01"/><path d="M8 10h.01"/><path d="M12 14h.01"/><path d="M8 14h.01"/><path d="M12 18h.01"/><path d="M8 18h.01"/>',
 into:'<path d="m10 17 5-5-5-5"/><path d="M15 12H3"/><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/>',
 up:'<path d="m18 9-6-6-6 6"/><path d="M12 3v14"/><path d="M5 21h14"/>',
 chain:'<path d="M9 17H7A5 5 0 0 1 7 7h2"/><path d="M15 7h2a5 5 0 1 1 0 10h-2"/><line x1="8" x2="16" y1="12" y2="12"/>',
 award:'<path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"/><circle cx="12" cy="8" r="6"/>',
 money:'<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
 risk:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
 change:'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
 down:'<path d="m6 9 6 6 6-6"/>',
 search:'<path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/>',
 star:'<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z"/>',
 steps:'<path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0"/><path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0"/><path d="M16 17h4"/><path d="M4 13h4"/>',
 field:'<line x1="6" x2="10" y1="11" y2="11"/><line x1="8" x2="8" y1="9" y2="13"/><line x1="15" x2="15.01" y1="12" y2="12"/><line x1="18" x2="18.01" y1="10" y2="10"/><path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59l-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258q-.01-.075-.017-.151A4 4 0 0 0 17.32 5"/>',
 dot:'<circle cx="12" cy="12" r="6"/>',
 swap:'<path d="M8 3 4 7l4 4"/><path d="M4 7h16"/><path d="m16 21 4-4-4-4"/><path d="M20 17H4"/>',
 build5:'<rect x="6" y="7" width="11" height="10" rx="2"/><path d="M17 12h5M10 7v10M6 10H3M6 14H3"/>',
 build6:'<rect x="8" y="4.500" width="8" height="15" rx="1.500"/><rect x="3" y="3" width="3" height="6" rx="1"/><rect x="18" y="3" width="3" height="6" rx="1"/><rect x="3" y="15" width="3" height="6" rx="1"/><rect x="18" y="15" width="3" height="6" rx="1"/><path d="M12 13V8.500M10 10.300l2-2 2 2"/>',
 build4:'<path d="M13.3 13.6L15.1 13.8L15.1 15.4L13.3 15.6L12.9 16.9L14.1 18.2L13.1 19.4L11.6 18.4L10.4 19.1L10.5 20.9L9.0 21.1L8.4 19.4L7.1 19.2L6.0 20.6L4.7 19.8L5.4 18.2L4.5 17.2L2.8 17.6L2.2 16.1L3.8 15.3L3.8 13.9L2.2 13.1L2.8 11.6L4.5 12.0L5.4 11.0L4.7 9.4L6.0 8.6L7.1 10.0L8.4 9.8L9.0 8.1L10.5 8.3L10.4 10.1L11.6 10.8L13.1 9.8L14.1 11.0L12.9 12.3z"/><circle cx="8.600" cy="14.600" r="1.700"/><path d="M20.7 6.4L22.3 6.9L21.9 8.6L20.2 8.3L19.3 9.2L19.7 10.8L18.0 11.3L17.5 9.7L16.2 9.4L15.0 10.5L13.8 9.3L14.9 8.0L14.5 6.8L12.9 6.3L13.3 4.6L15.0 4.9L15.9 4.0L15.5 2.4L17.2 1.9L17.7 3.5L19.0 3.8L20.2 2.7L21.4 3.9L20.3 5.2z"/><circle cx="17.600" cy="6.600" r=".9"/>',
 mech2:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="2.600"/><circle cx="12.0" cy="6.0" r="2.400"/><circle cx="17.2" cy="15.0" r="2.400"/><circle cx="6.8" cy="15.0" r="2.400"/>'
};
const icon=(k,s=26)=>`<svg class="icon" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k]||""}</svg>`;

/* ---------- 3D pictures of every key word ---------- */
const where3d={}; for(const [k,s] of Object.entries(PIC3D))for(const t in s.i)where3d[(k.startsWith("cad3d")?"part:":"")+t]=[k,s.i[t][0]];
const pic3d=(t,alt,cls="")=>{const w=where3d[t];if(!w)return "";const S=PIC3D[w[0]],i=w[1];return `<div class="cell ${cls}" ${alt===" "?'aria-hidden="true"':`role="img" aria-label="${esc(alt||t)}"`} style="background-image:url(${S.src});background-size:${S.cols*100}% ${S.rows*100}%;background-position:${100*(i%S.cols)/(S.cols-1)}% ${S.rows>1?100*Math.floor(i/S.cols)/(S.rows-1):0}%"></div>`};
const realPhoto=t=>(PICS[t]||"").startsWith("p:")?cell("photos",PICS[t].slice(2),t+", photo"):"";

/* ---------- words you can point at ---------- */
// Words that are not key terms of a lesson but still need an explanation: [word, other spellings, meaning, picture, lesson]
const MORE_WORDS=[
 ["screw",["screws"],"A metal stick with a ramp (the thread) wrapped around it. Turn the head and it pulls itself in.","Socket head","build1-0"],
 ["bolt",["bolts"],"A screw that goes all the way through and gets a nut on the other end.","Screw length","build1-0"],
 ["nut",["nuts"],"A small six sided piece with threads inside. It screws onto the end of a screw and squeezes the parts together.","Hex nut","build1-1"],
 ["thread",["threads"],"The spiral ridge around a screw or inside a nut.","Thread size","build1-0"],
 ["M3",[],"A screw that is 3 mm wide. It is the only size our team uses.","Thread size","build1-0"],
 ["gear",["gears"],"A wheel with teeth. Two of them locked together change speed and strength.","Driver gear","build4-0"],
 ["gearbox",["gearboxes"],"Gears in a case that make a motor slower but stronger.","UltraPlanetary","mech2-1"],
 ["motor",["motors"],"Turns electricity into spin. Ours is the REV HD Hex.","HD Hex Motor","build5-0"],
 ["sensor",["sensors"],"A part that lets the robot feel or see something, like distance or color.","Distance sensor","code4-0"],
 ["hub",["hubs"],"The box with the ports. The Control Hub is also the robot's computer.","Control Hub","wire1-0"],
 ["chassis",[],"The frame the rest of the robot is built on.","Drivetrain","build6-0"],
 ["channel",["U channel"],"A metal beam shaped like a U, full of holes for M3 screws.","Component","build3-0"],
 ["zip tie",["zip ties"],"A plastic strap that pulls tight around wires and cannot slide back.","Strain relief","wire2-1"],
 ["pollen",[],"The small yellow balls in this season's game, BIOBUZZ.","Preload","start1-0"],
 ["encoder ticks",["ticks","encoder counts"],"The small steps an encoder counts as a motor turns.","Encoder","code3-0"],
 ["autonomous",[],"The part of the match where the robot drives itself with code.","Autonomous","code3-0"],
 ["voltage",["volts"],"How hard electricity is pushed. A robot battery pushes with about 12 volts.","Battery","wire1-0"],
 ["amps",["current"],"How much electricity is flowing. A stuck motor pulls a lot.","Current sensing","code4-0"],
 ["rpm",["RPM"],"Turns per minute. How fast something spins.","Speed","build5-0"],
 ["CAD",[],"Drawing parts in 3D on a computer. We use Fusion.","Extrude","cad1-0"],
 ["3D print",["3D printed","3D prints"],"A plastic part made layer by layer by a printer.","Build plate","cad4-0"]
];
// Everyday words that would light up in the wrong places
const SKIP_WORDS=new Set("Match,Body,Speed,Support,Walls,Pitch,Heading,Risk,Pattern,Mirror,Stage,Action,Command,Transfer,Recovery,Evidence,Training,Defense,Module,Method,Spare,Comment,Follower,Cycle,Component,Pit,Jam,Climb,Loop,STEP,Sketch,Dimension,Java,Bug,Drift,Trigger,Strategy,Ask first,Power off,Hands clear,Cut away,Budget,Portfolio".split(","));
const OTHER={"Fillet":["fillets"],"Chamfer":["chamfers"],"Hex key":["hex keys"],"Standoff":["standoffs"],"Heat-set insert":["heat-set inserts","insert","inserts"],"Alliance":["alliances"],"Nylock":["nylock nut","nylock nuts","nylocks"],"Gyro":["gyroscope"],"Clearance hole":["clearance holes"],"Tapped hole":["tapped holes"]};
const WORDS=(()=>{
  const m=new Map(), put=(k,v)=>{const l=/^[A-Z0-9+]{2,}/.test(k)?k:k.toLowerCase();if(!m.has(l))m.set(l,v)};
  for(const [w,o,d,p,l] of MORE_WORDS)for(const x of [w,...o])put(x,{t:w,d,p,l});
  for(const {c,u,i} of terms()){const t=c[0]; if(SKIP_WORDS.has(t))continue; const v={t,d:c[1],p:t,l:u.id+"-"+i,k:1}; put(t,v);
    if(/[a-z]$/.test(t)&&!/(ing|ed|s|ed)$/.test(t))put(t+"s",v); if(/[^s]ch$|sh$/.test(t))put(t+"es",v); for(const o of OTHER[t]||[])put(o,v)}
  return m})();
const wordRe=new RegExp("(?<![\\w-])("+[...WORDS.keys()].sort((a,b)=>b.length-a.length).map(w=>w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&").replace(/ /g,"[ -]")).map(w=>/^[A-Z0-9+]{2,}/.test(w)?w:w.replace(/^[a-z]/,c=>`[${c}${c.toUpperCase()}]`)).join("|")+")(?![\\w-])","g");
const findWord=s=>WORDS.get(s)||WORDS.get(s.toLowerCase())||WORDS.get(s.toLowerCase().replace(/-/g," "));
function lightWords(root){
  const seen=new Set(); const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const p=n.parentElement;return !n.data.trim()||p.closest("a,button,code,pre,h1,h2,h3,label,.w,.crumb,.stage,.panel,.opt,#quiz,.game,figcaption,th,.no-w,svg,textarea")?2:1}}), L=[]; while(w.nextNode())L.push(w.currentNode);
  for(const n of L){ const own=n.parentElement.closest("[data-own]"), skip=own?own.dataset.own.toLowerCase():""; let last=0, f=null, m; wordRe.lastIndex=0;
    while(m=wordRe.exec(n.data)){const v=findWord(m[0]);if(!v||v.t.toLowerCase()===skip||seen.has(v.t))continue; seen.add(v.t); f=f||document.createDocumentFragment(); f.append(n.data.slice(last,m.index)); const s=document.createElement("span"); s.className="w"; s.tabIndex=0; s.textContent=m[0]; f.append(s); last=m.index+m[0].length}
    if(f){f.append(n.data.slice(last));n.replaceWith(f)} }
}
const tip=document.createElement("div"); tip.id="tip"; tip.setAttribute("role","tooltip"); tip.hidden=true; document.body.append(tip);
let tipFor=null, tipT; const hideTip=()=>{if(tipFor)tipFor.removeAttribute("aria-describedby");tipFor=null;tip.hidden=true};
function showTip(el){
  clearTimeout(tipT); if(tipFor===el)return; const v=findWord(el.textContent); if(!v)return; hideTip(); tipFor=el; el.setAttribute("aria-describedby","tip");
  tip.innerHTML=pic3d(v.p)+`<div><b>${esc(v.t)}</b><p>${esc(v.d)}</p><a class="under" href="#lesson-${v.l}">Go to the lesson</a></div>`; tip.hidden=false;
  const r=el.getClientRects()[0]||el.getBoundingClientRect(), W=tip.offsetWidth, H=tip.offsetHeight, x=Math.max(10,Math.min(innerWidth-W-10,r.left+r.width/2-W/2)), up=r.top>H+14||r.top>innerHeight-r.bottom;
  tip.style.left=x+scrollX+"px"; tip.style.top=(up?r.top-H-8:r.bottom+8)+scrollY+"px";
}
document.addEventListener("pointerover",e=>{if(e.pointerType==="touch")return;const w=e.target.closest&&e.target.closest(".w");if(w){clearTimeout(tipT);tipT=setTimeout(()=>showTip(w),120)}else if(!tip.contains(e.target)&&tipFor){clearTimeout(tipT);tipT=setTimeout(hideTip,220)}else if(tip.contains(e.target))clearTimeout(tipT)});
document.addEventListener("focusin",e=>{const w=e.target.closest(".w");w?showTip(w):!tip.contains(e.target)&&hideTip()});
document.addEventListener("click",e=>{const w=e.target.closest(".w");if(w)showTip(w);else if(!tip.contains(e.target)||e.target.closest("a"))hideTip()});
addEventListener("keydown",e=>{if(e.key==="Escape")hideTip()}); addEventListener("hashchange",hideTip);

/* ---------- quick check at the end of a lesson ---------- */
const hard=()=>load().hard||{};
const markWord=(t,ok)=>{const d=load(),h=d.hard||(d.hard={}); if(ok){if(h[t]&&--h[t]<=0)delete h[t]}else h[t]=2; save(d)};
const quickBox=()=>`<h2>Quick Check</h2><div class="box game" id="quick"></div>`;
/* A picture for a word: the 3D render, else its drawing (unless the drawing spells the word out), else "". */
const qart=(c,alt)=>{const p=pic3d(c[0],alt); if(p)return p; const a=[].concat(c[3]||"").join("");
  if(!a.startsWith("<svg")||a.length<200)return ""; const words=(a.match(/>[^<]+</g)||[]).join(" ").toLowerCase(); if(words.includes(c[0].toLowerCase()))return "";
  return `<div class="cell qsvg" role="img" aria-label="${esc(alt)}">${a}</div>`};
/* The meaning with the word itself blanked, so a text question does not give its own answer away. */
const qmean=c=>c[1].replace(new RegExp(c[0].replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),"gi"),"_____");
function quickCheck(id,n){
  const box=$("#quick"); if(!box)return; const L=findUnit(id).lessons[n].concepts;
  const pool=[...new Map([...findUnit(id).lessons.flatMap(l=>l.concepts),...L].map(c=>[c[0],c])).values()];
  const others=(c,k,f=()=>1)=>shuffle(pool.filter(x=>x[0]!==c[0]&&f(x))).slice(0,k);
  const asText=c=>({text:1,c,q:"Which word matches this meaning?",names:shuffle([c,...others(c,3)].map(x=>x[0]))});
  const qs=shuffle(L).slice(0,4).map((c,k)=>{ if(!qart(c,"x"))return asText(c);
    if(k%2){const o=others(c,2,x=>qart(x,"x")); return o.length<2?asText(c):{pick:1,c,q:`Which picture shows <b>${esc(c[0])}</b>?`,pics:shuffle([c,...o])}}
    return {show:1,c,q:"What is this?",names:shuffle([c,...others(c,3)].map(x=>x[0]))}});
  let i=0, ok=0;
  const opt=x=>`<button type="button" class="opt" data-v="${esc(x)}">${esc(x)}</button>`;
  const draw=()=>{const q=qs[i]; box.innerHTML=`<p class="dim">${i+1} of ${qs.length}. Just for practice.</p><h3 tabindex="-1">${q.q}</h3>`
      +(q.pick?`<div class="qchoices">${q.pics.map((x,k)=>`<button type="button" class="pick" data-v="${esc(x[0])}" aria-label="Picture ${k+1}">${qart(x,"Picture "+(k+1))}</button>`).join("")}</div>`
        :(q.show?`<div class="qpic">${qart(q.c,"Picture to name")}</div>`:`<p class="qmean">${esc(qmean(q.c))}</p>`)+`<div class="answers">${q.names.map(opt).join("")}</div>`)
      +(q.text?"":`<p><button type="button" class="qwords under">Can't see the ${q.pick?"pictures":"picture"}? Use words instead</button></p>`)+`<div class="say" aria-live="polite"></div>`;
    const w=box.querySelector(".qwords"); if(w)w.onclick=()=>{qs[i]=asText(q.c); draw(); box.querySelector("h3").focus({preventScroll:true})};
    box.querySelectorAll("[data-v]").forEach(b=>b.onclick=()=>{const y=b.dataset.v===q.c[0]; ok+=y; markWord(q.c[0],y); if(w)w.remove();
      box.querySelectorAll("[data-v]").forEach(x=>{x.disabled=true; const right=x.dataset.v===q.c[0]; if(right)x.classList.add("right"); else if(x===b)x.classList.add("wrong");
        if(right||x===b){x.insertAdjacentHTML("beforeend",`<span class="qmark">${right?"✓ Correct":"✗ Your answer"}</span>`); if(q.pick)x.setAttribute("aria-label",x.getAttribute("aria-label")+(right?", correct":", not correct"))}});
      box.querySelector(".say").innerHTML=`<p><b>${y?"Yes!":"Not quite."}</b> ${esc(q.c[0])}: ${esc(q.c[1])}</p><button type="button" class="main">${i===qs.length-1?"Done":"Next"}</button>`; const nx=box.querySelector(".say button"); nx.focus({preventScroll:true}); nx.onclick=()=>{if(++i<qs.length){draw();box.querySelector("h3").focus({preventScroll:true})}else end()}})};
  const end=()=>{const s=Math.round(100*ok/qs.length); Members.record("check",id+"-"+n,s); setTimeout(()=>dispatchEvent(new Event("check-done"))); box.innerHTML=`<div class="score">${ok} of ${qs.length}</div><p>${ok===qs.length?"You know these words.":"Words you missed are saved in your review cards."}</p><div class="btns"><button type="button" class="main" id="qa">Go again</button><a class="btn" href="#cards-${id}">Flash cards</a><a class="btn" href="#pairs-${id}">Match the pairs</a></div>`; $("#qa").onclick=()=>quickCheck(id,n)};
  draw();
}

/* ---------- flash cards and match the pairs ---------- */
const deckOf=id=>id==="review"?terms().filter(x=>hard()[x.c[0]]).map(x=>x.c):(findUnit(id)||{lessons:[]}).lessons.flatMap(l=>l.concepts);
const gameTop=(id,t)=>id==="review"?`<div class="crumb"><a href="#home">Lessons</a> / Review</div>`+h1("Words to review"):(u=>crumb([u.cat.name,"#cat-"+u.cat.id],[u.title,"#unit-"+id],[t])+h1(t+": "+u.title))(findUnit(id));
const cardsPage=id=>id!=="review"&&!findUnit(id)?home():gameTop(id,"Flash cards")+`<p class="dim">${id==="review"?"These are words you missed before. Get one right twice and it leaves the pile.":"Say the answer out loud, then flip the card. Cards you miss come back."}</p><div class="game" id="cards"></div>`;
function cardsGame(id){
  let pile=shuffle(deckOf(id)), total=pile.length, first=0, seen=new Set(); const box=$("#cards");
  if(!total){box.innerHTML=`<div class="box"><h3>Nothing to review</h3><p>Words you miss in a quick check or a card game show up here.</p><a class="btn main" href="#home">Pick a lesson</a></div>`;return}
  const draw=()=>{ if(!pile.length)return end(); const c=pile[0]; box.innerHTML=`<div class="dtop"><i style="width:${100*(total-new Set(pile.map(x=>x[0])).size)/total}%"></i></div><button type="button" class="flip" aria-label="Flip the card"><span class="face front">${qart(c,"Picture on the card")?qart(c,"Picture on the card")+"<b>What is this?</b>":`<b class="fmean">${esc(qmean(c))}</b><span class="dim">Which word is this?</span>`}</span><span class="face back"><b>${esc(c[0])}</b><span>${esc(c[1])}</span><span class="dim">Example: ${esc(c[2])}</span></span></button><div class="btns mid" id="ab"><button type="button" class="main" id="fl">Flip</button></div>`;
    const f=box.querySelector(".flip"), turn=()=>{f.classList.add("on");$("#ab").innerHTML=`<button type="button" id="no">Missed it</button><button type="button" class="main" id="yes">Got it</button>`;$("#yes").focus({preventScroll:true});$("#yes").onclick=()=>next(true);$("#no").onclick=()=>next(false)};
    f.onclick=()=>{if(!f.classList.contains("on"))turn()}; $("#fl").onclick=turn};
  const next=y=>{const c=pile.shift(); if(!seen.has(c[0])){seen.add(c[0]);first+=y} markWord(c[0],y); if(!y)pile.splice(Math.min(3,pile.length),0,c); draw()};
  const end=()=>{const s=Math.round(100*first/total); Members.record("cards",id,s); box.innerHTML=`<div class="box"><div class="score">${first} of ${total}</div><p>right the first time.</p><div class="btns"><button type="button" class="main" id="ca">Go again</button>${id==="review"?`<a class="btn" href="#home">Lessons</a>`:`<a class="btn" href="#pairs-${id}">Match the pairs</a><a class="btn" href="#unit-${id}">Back to the unit</a>`}</div></div>`; $("#ca").onclick=()=>cardsGame(id)};
  draw();
}
const pairsPage=id=>!findUnit(id)?home():gameTop(id,"Match the pairs")+`<p class="dim">Tap a picture, then the word that goes with it.</p><div class="game" id="pairs"></div>`;
function pairsGame(id){
  const box=$("#pairs"), chosen=shuffle(deckOf(id)).slice(0,6), by=Object.fromEntries(chosen.map(c=>[c[0],c])), set=chosen.map(c=>c[0]), t0=Date.now(); let a=null,b=null,left=set.length,miss=0;
  box.innerHTML=`<div class="pairs"><div class="ppics">${shuffle(set).map((t,i)=>`<button type="button" class="pick" data-p="${esc(t)}" aria-label="${qart(by[t],"x")?"Picture "+(i+1):esc(qmean(by[t]))}" aria-pressed="false">${qart(by[t],"Picture "+(i+1))||`<span class="pmean">${esc(qmean(by[t]))}</span>`}</button>`).join("")}</div><div class="pwords">${shuffle(set).map(t=>`<button type="button" class="opt" data-w="${esc(t)}" aria-pressed="false">${esc(t)}</button>`).join("")}</div></div><p class="say" aria-live="polite"></p>`;
  const say=box.querySelector(".say"), press=(l,x)=>l.forEach(y=>y.setAttribute("aria-pressed",y===x)), P=[...box.querySelectorAll("[data-p]")], W=[...box.querySelectorAll("[data-w]")];
  const test=()=>{ if(!a||!b)return; const t=a.dataset.p, y=t===b.dataset.w; markWord(t,y); const x=[a,b]; a=b=null; press(P);press(W);
    if(y){x.forEach(e=>{e.disabled=true;e.classList.add("right")});left--;say.textContent=t+". Yes!"}else{miss++;x.forEach(e=>{e.classList.add("wrong");setTimeout(()=>e.classList.remove("wrong"),500)});say.textContent="Not a pair. Try again."}
    if(!left){const s=Math.round((Date.now()-t0)/1000), sc=Math.max(0,Math.round(100*set.length/(set.length+miss))), d=load(); d.pairs=d.pairs||{}; const best=d.pairs[id]; if(!miss&&(best==null||s<best))d.pairs[id]=s; save(d); Members.record("pairs",id,sc,s+" s"); say.innerHTML=`<b>All matched in ${s} ${s===1?"second":"seconds"}</b> with ${miss} ${miss===1?"miss":"misses"}.${best!=null?` Your best with no misses is ${Math.min(best,miss?best:s)} seconds.`:""}<span class="btns" style="margin-top:12px"><button type="button" class="main" id="pa">New set</button><a class="btn" href="#cards-${id}">Flash cards</a><a class="btn" href="#unit-${id}">Back to the unit</a></span>`; $("#pa").onclick=()=>pairsGame(id)} };
  P.forEach(e=>e.onclick=()=>{a=e;press(P,e);test()}); W.forEach(e=>e.onclick=()=>{b=e;press(W,e);test()});
}

/* ---------- put the steps in order ---------- */
const ORDER={
 "start1-0":["A match, start to finish",["Set the robot on the field","Auto: the code drives","Drivers pick up the controllers","TeleOp: drivers score","Endgame: the last points","Refs post the score"]],
 "start1-1":["A season",["Kickoff: the game comes out","Read the manual","Design and build","Pass inspection at an event","Play matches and meet judges","Move on to the next level"]],
 "build1-1":["Bolting two parts together",["Pick a screw that is long enough","Slide a washer on","Push the screw through both parts","Start the nylock nut by hand","Hold the nut with a wrench","Turn the head until it is snug"]],
 "build3-0":["Using blue threadlocker",["Clean the threads","Shake the bottle","Add one small drop","Tighten the screw","Leave it alone for 10 minutes","Wait 24 hours for full strength"]],
 "build2-1":["Drilling and tapping an M3 hole",["Mark the spot","Clamp the part","Drill a 2.5 mm hole","Turn the tap in slowly","Back the tap out to clear chips","Test it with a screw"]],
 "cad1-1":["From an idea to a part",["Start a sketch","Draw the outline","Add dimensions","Extrude it","Add holes","Fillet the corners"]],
 "cad4-0":["Printing a part",["Export the part from Fusion","Open it in the slicer","Pick PETG and the settings","Slice it","Watch the first layer","Take the part off the plate"]],
 "code0-1":["Getting code on the robot",["Write the code","Build it and fix errors","Connect to the robot's Wi-Fi","Deploy it","Pick the OpMode on the Driver Station","Press INIT, then play"]],
 "code5-1":["Setting up odometry",["Bolt the pods on so they touch the floor","Plug them into the Pinpoint","Measure the pod offsets","Type the offsets into the code","Push the robot by hand","Check that the numbers match"]],
 "team1-0":["The design process",["Find the problem","List ideas","Pick one","Build a quick version","Test it","Improve it and test again"]]
};
const orderBox=k=>ORDER[k]?`<h2>Put It Together</h2><div class="box game" id="order"></div>`:"";
function orderGame(k){
  const box=$("#order"); if(!box)return; const [t,steps]=ORDER[k]; let done=0,miss=0; const mix=shuffle(steps);
  box.innerHTML=`<h3>${esc(t)}</h3><p class="dim">Tap the steps from first to last.</p><div class="steps6">${mix.map(s=>`<button type="button" class="opt" data-s="${steps.indexOf(s)}"><i></i>${esc(s)}</button>`).join("")}</div><p class="say" aria-live="polite"></p>`; const say=box.querySelector(".say");
  box.querySelectorAll("[data-s]").forEach(b=>b.onclick=()=>{ if(+b.dataset.s===done){done++;b.classList.add("right");b.disabled=true;b.querySelector("i").textContent=done;say.textContent="";b.style.order=done-20;
    if(done===steps.length){Members.record("order",k,Math.round(100*steps.length/(steps.length+miss)));say.innerHTML=`<b>That is the right order.</b> ${miss?`${miss} wrong ${miss===1?"tap":"taps"}. `:"No mistakes. "}<button type="button" id="og">Mix them up again</button>`;$("#og").onclick=()=>orderGame(k)}}
    else{miss++;b.classList.add("wrong");setTimeout(()=>b.classList.remove("wrong"),450);say.textContent=`That is not step ${done+1}. Try another one.`} });
}

/* ---------- things to play with ---------- */
const slider=(id,l,a,b,s,v,u)=>`<label class="sl">${l} <b id="${id}v">${v}${u}</b><input type="range" id="${id}" min="${a}" max="${b}" step="${s}" value="${v}" data-u="${u}"></label>`;
const PLAY={
 "build1-0":{t:"Find the right screw length",h:()=>`<div class="play"><div>${slider("sa","Part 1",1,12,.5,4," mm")}${slider("sb","Part 2",1,12,.5,4," mm")}<label class="ck"><input type="checkbox" id="sw" checked> Washer (0.5 mm)</label><p class="big" id="so" aria-live="polite"></p></div><svg id="ss" viewBox="0 0 220 240" role="img" aria-label="Cut view of the screw, both parts and the nut"></svg></div>`,
  run(){const L=[5,6,8,10,12,14,16,18,20,25,30,35], f=()=>{const a=+$("#sa").value,b=+$("#sb").value,w=$("#sw").checked?.5:0,need=a+b+w+4,l=L.find(x=>x>=need), k=6.2, y0=44, yw=y0+w*k, ya=yw+a*k, yb=ya+b*k, yn=yb+4*k; $("#sav").textContent=a+" mm";$("#sbv").textContent=b+" mm";
    $("#so").innerHTML=`${a} + ${b}${w?" + 0.5":""} + 4 (nylock) = <b>${need} mm</b><br>Use <b>M3 x ${l||"40"}</b>`;
    $("#ss").setAttribute("viewBox",`0 0 220 ${Math.max(150,y0+(l||35)*k+24)}`);
    $("#ss").innerHTML=`<rect x="20" y="${yw}" width="180" height="${a*k}" fill="#e58a55"/><rect x="20" y="${ya}" width="180" height="${b*k}" fill="#b9bdc2"/><rect x="99" y="${yw}" width="22" height="${(a+b)*k}" fill="var(--bg)"/>${w?`<rect x="88" y="${y0}" width="44" height="${w*k}" fill="#8b9096"/>`:""}<rect x="93" y="${yb}" width="34" height="${4*k}" fill="#8b9096"/><rect x="93" y="${yn-9}" width="34" height="7" fill="#3f78cf"/><rect x="101" y="${y0}" width="18" height="${(l||35)*k}" fill="#26282c"/><rect x="93" y="${y0-18.600}" width="34" height="18.600" rx="2" fill="#26282c"/><text x="190" y="${yw+a*k/2+5}" text-anchor="end" font-size="13" fill="#111">part 1</text><text x="190" y="${ya+b*k/2+5}" text-anchor="end" font-size="13" fill="#111">part 2</text><text x="136" y="${yb+17}" font-size="13" fill="currentColor">nylock</text>`}; ["sa","sb","sw"].forEach(i=>$("#"+i).oninput=f); f()}},
 "build6-0":{t:"Drive a mecanum robot",h:()=>`<div class="play"><div><p>Pick a move. Watch which way each wheel spins.</p><div class="pad">${[["↖","-1,1,0"],["↑","0,1,0"],["↗","1,1,0"],["←","-1,0,0"],["■","0,0,0"],["→","1,0,0"],["↺","0,0,-1"],["↓","0,-1,0"],["↻","0,0,1"]].map(([a,v])=>`<button type="button" data-mv="${v}" aria-label="${{"↖":"Forward and left","↑":"Forward","↗":"Forward and right","←":"Slide left","■":"Stop","→":"Slide right","↺":"Turn left","↓":"Back","↻":"Turn right"}[a]}">${a}</button>`).join("")}</div><p class="big" id="mo" aria-live="polite"></p></div><svg id="ms" viewBox="-130 -130 260 260" role="img" aria-label="Robot seen from above"></svg></div>`,
  run(){let x=0,y=1,r=0,t=0,px=0,py=0,ro=0,raf; const W=[[-46,-50,-1],[46,-50,1],[-46,50,1],[46,50,-1]], N=["Front left","Front right","Back left","Back right"], calmNow=calm;
    const pw=()=>{const q=[y+x+r,y-x-r,y-x+r,y+x-r],m=Math.max(1,...q.map(Math.abs));return q.map(v=>v/m)};
    const paint=()=>{const p=pw();$("#ms").innerHTML=`<g transform="translate(${px} ${py}) rotate(${ro})"><rect x="-36" y="-66" width="72" height="132" rx="8" fill="none" stroke="currentColor" stroke-width="3"/><path d="M-12 -44L0 -58L12 -44Z" fill="currentColor"/>${W.map(([a,b,s],i)=>`<g transform="translate(${a} ${b})"><rect x="-10" y="-24" width="20" height="48" rx="4" fill="${Math.abs(p[i])<.05?"#9a9ea4":p[i]>0?"#3f9c4a":"#d2443a"}"/>${[-2,-1,0,1,2].map(k=>{const o=((k*12-t*p[i]*30)%60+90)%60-30;return Math.abs(o)<22?`<path d="M-9 ${o+s*6}L9 ${o-s*6}" stroke="#fff" stroke-width="2.500"/>`:""}).join("")}</g>`).join("")}</g>`};
    const loop=n=>{if(!$("#ms"))return; raf=requestAnimationFrame(loop); if(x||y||r){t+=.016; const c=Math.cos(ro*Math.PI/180),s=Math.sin(ro*Math.PI/180); px+=(x*c+y*s)*.6; py+=(-y*c+x*s)*.6; ro+=r*.9; if(Math.hypot(px,py)>48){px=-px*.95;py=-py*.95} paint()}};
    const set=v=>{[x,y,r]=v.split(",").map(Number);if(!r)ro=0;px=py=0;const p=pw();$("#mo").innerHTML=N.map((n,i)=>`${n}: <b>${Math.abs(p[i])<.05?"stopped":p[i]>0?"forward":"backward"}</b>`).join("<br>");document.querySelectorAll("[data-mv]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.mv===v));paint()};
    document.querySelectorAll("[data-mv]").forEach(b=>b.onclick=()=>set(b.dataset.mv)); set("0,1,0"); if(!calmNow)loop()}},
 "code3-1":{t:"Tune a P and D controller",h:()=>`<div class="play"><div>${slider("kp","kP (push toward the target)",0,.3,.005,.05,"")}${slider("kd","kD (slow down as you arrive)",0,.06,.001,0,"")}<p class="big" id="po" aria-live="polite"></p><p class="dim small">Goal: get to the line fast without going far past it.</p></div><svg id="ps" viewBox="0 0 340 220" role="img" aria-label="Graph of position over time"></svg></div>`,
  run(){const f=()=>{const kp=+$("#kp").value,kd=+$("#kd").value,dt=.02,T=3; $("#kpv").textContent=kp.toFixed(3);$("#kdv").textContent=kd.toFixed(3); let x=0,v=0,pk=0,set=null,pts=[],last=100; for(let t=0;t<=T;t+=dt){const e=100-x,pw=Math.max(-1,Math.min(1,kp*e+kd*(e-last)/dt)); last=e; v+=(pw*700-3*v)*dt; x+=v*dt; pk=Math.max(pk,x); if(Math.abs(100-x)>3)set=null;else if(set==null)set=t; pts.push([t,x])}
    const X=t=>34+t/T*296,Y=p=>196-p/170*180, over=Math.round(pk-100); $("#ps").innerHTML=`<path d="M34 10V196H334" fill="none" stroke="currentColor" stroke-width="2"/><path d="M34 ${Y(100)}H334" stroke="#d2443a" stroke-width="2" stroke-dasharray="6 5"/><text x="332" y="${Y(100)-6}" text-anchor="end" font-size="13" fill="#d2443a">target</text><path d="M${pts.map(([t,p])=>X(t).toFixed(1)+" "+Y(Math.max(-6,Math.min(168,p))).toFixed(1)).join("L")}" fill="none" stroke="#3f78cf" stroke-width="3.500"/><text x="184" y="214" text-anchor="middle" font-size="13" fill="currentColor">3 seconds</text>`;
    $("#po").innerHTML=kp===0?"No push, so it never moves.":over>45?`<b>Way past the target.</b> It overshoots by ${over}%. Lower kP or raise kD.`:set==null?(over>5?"<b>It keeps swinging.</b> Raise kD a little.":"<b>Too gentle.</b> It has not arrived yet. Raise kP."):over>8?`Arrives in ${set.toFixed(1)} s but goes ${over}% too far. Try more kD.`:set>1.2?`Smooth, but slow: ${set.toFixed(1)} s. Raise kP.`:`<b>Nice tuning.</b> It arrives in ${set.toFixed(1)} s and barely overshoots.`}; $("#kp").oninput=$("#kd").oninput=f; f()}}
};
PLAY["code2-0"]=PLAY["build6-0"];
const playBox=k=>PLAY[k]?`<h2>${PLAY[k].t}</h2><div class="box game">${PLAY[k].h()}</div>`:"";

/* ---------- our own videos, opened at the right spot ---------- */
// lesson: [file, start second, end second, what this part shows]
const CLIPS={
 "mech4-0":[["compliant_wheels.mp4", 41.22, 79.9, "Compression: too little, too much and the right amount"],["compliant_wheels.mp4", 110.58, 126.9, "Why an intake is soft"]],
 "mech4-1":[["turret_and_launcher.mp4", 0, 85.65, "The parts that turn a turret"],["turret_and_launcher.mp4", 85.75, 282, "How the launcher works: angle, RPM, weight, PIDF and the gate"],["compliant_wheels.mp4", 160.21, 185.4, "Why a flywheel is firm"]],
 "mech4-2":[["compliant_wheels.mp4", 127.02, 160.1, "Why transfer wheels are stiffer"]],
 "mech4-3":[["compliant_wheels.mp4", 0, 199, "Compliant wheels: bending, compression, hardness and shape"]],
 "code3-1":[["turret_and_launcher.mp4", 210.38, 259.52, "How PIDF holds the flywheel speed"]],
 "code4-1":[["turret_and_launcher.mp4", 67.04, 79.11, "How the camera and AprilTags aim the turret"]],
 "build1-0":[["screws.mp4",0,114,"What a screw is, thread size, holes and heads"]],
 "build1-1":[["screws.mp4",114,182,"Washers, nylock nuts and picking a length"]],
 "build2-0":[["screws.mp4",183,245,"Hex keys, wrenches and which way to turn"]],
 "build3-0":[["screws.mp4",245,372,"Why screws come loose, threadlocker and how tight"]],
 "build3-1":[["screws.mp4",153,173,"Set screws and shaft collars"]],
 "build5-0":[["motor_and_servo.mp4", 0, 93.02, "How a DC motor works"],["screws.mp4",144,164,"The screws in our motor and gearbox"]],
 "mech2-0":[["ultraplanetary.mp4", 0, 76.52, "The parts of a cartridge and how they move"]],
 "mech2-1":[["ultraplanetary.mp4", 76.92, 163, "Ratios, stacking cartridges and the output stage"]],
 "build4-0":[["gear_trains.mp4", 0, 71.77, "Simple gear trains, ratios and idlers"],["gear_trains.mp4", 72.17, 157, "Compound gear trains and gear spacing"]],
 "build5-1":[["motor_and_servo.mp4", 93.42, 175, "How a servo works"]],
 "build6-0":[["mecanum_drive.mp4", 0, 119.47, "How a mecanum drive moves"]],
 "code5-0":[["odometry.mp4", 0, 50.4, "What odometry is and how pods measure"]],
 "code5-1":[["odometry.mp4", 50.4, 113.09, "Plugging in, offsets and testing"]],
 "wire1-0":[["robot_wiring.mp4", 0, 33.25, "Power and the two hubs"]],
 "wire1-1":[["robot_wiring.mp4", 33.85, 74.37, "Motor, encoder, servo and sensor ports"]],
 "wire1-2":[["robot_wiring.mp4", 74.97, 88.26, "Plugs that look alike, and your port list"]],
 "wire1-3":[["robot_wiring.mp4", 0, 116.99, "How the whole robot is wired"]],
 "wire2-1":[["robot_wiring.mp4", 88.86, 116.99, "Labels, safe routing, slack and testing"]]
};
const mmss=s=>Math.floor(s/60)+":"+String(Math.floor(s%60)).padStart(2,"0");
const clip=k=>{const L=CLIPS[k];return L?`<h2>Watch</h2>`+L.map((c,i)=>(i?`<details class="more"><summary><b>${esc(c[3])}</b> <span class="dim">${mmss(c[2]-c[1])}</span></summary>`:"")+`<figure class="clip"><video controls preload="metadata" playsinline src="${c[0]}#t=${c[1]},${c[2]}" data-from="${c[1]}"></video><figcaption><b>${esc(c[3])}</b><br><span class="dim">Our team's video, ${mmss(c[1])} to ${mmss(c[2])}. </span><button type="button" class="linkb" data-full>Play the whole video from the start</button></figcaption></figure>`+(i?"</details>":"")).join(""):""};
document.addEventListener("toggle",e=>{if(e.target.matches("details.more")&&!e.target.open)e.target.querySelectorAll("video").forEach(v=>v.pause())},true);
document.addEventListener("loadedmetadata",e=>{const v=e.target,t=+v.dataset.from;if(t&&v.getAttribute("src").includes("#")&&v.currentTime<t-1)v.currentTime=t},true);
document.addEventListener("click",e=>{const b=e.target.closest("[data-full]");if(b){const v=b.closest("figure").querySelector("video");v.src=v.getAttribute("src").split("#")[0];v.play().catch(()=>{})}});

/* ---------- a picture next to each part of a lesson ---------- */
const GUIDEPIC={}; // heading: word whose picture goes next to it
function guidePics(k){
  const g=$(".guide"); if(!g||k.startsWith("ai"))return; const used=new Set();
  const heads=[...g.querySelectorAll("h3")]; const secs=heads.length?heads.map(h=>{const l=[];for(let n=h.nextElementSibling;n&&n.tagName!=="H3";n=n.nextElementSibling)l.push(n);return [h,l]}):[];
  for(const [h,l] of secs){ if(GUIDEPIC[h.textContent]===0)continue; if(l.some(n=>n.matches(".code,.scroll")))continue; const txt=h.textContent+" "+l.map(n=>n.textContent).join(" "); let m,t=null; wordRe.lastIndex=0; const c=[]; while(m=wordRe.exec(txt)){const v=findWord(m[0]);if(v&&!used.has(v.p)&&where3d[v.p])c.push(v)}
    t=GUIDEPIC[h.textContent]?{p:GUIDEPIC[h.textContent]}:c.find(v=>v.k)||c[0]; if(!t)continue; used.add(t.p); const f=document.createElement("figure"); f.className="side3d"; f.innerHTML=pic3d(t.p)+`<figcaption>${esc(t.p)}</figcaption>`; h.after(f) }
}

/* ---------- CAD practice and CAD files ---------- */
const CADFILES=[
 ["fit-test","Fit test plate","Print this one first. It has round holes from 3.0 to 3.6 mm and hex holes from 5.0 to 5.6 mm, so you can see which size fits on your printer."],
 ["grid-plate","Grid plate","80 x 40 x 4 mm with an M3 hole every 8 mm. Good for mounting almost anything."],
 ["corner-gusset","Corner gusset","Stiffens a frame corner. M3 holes every 8 mm along both sides."],
 ["l-bracket","L bracket with a rib","Joins two parts at a right angle. The rib stops it from bending."],
 ["hex-spacers","Hex spacers","For the 5 mm hex shaft: 3, 5, 8, 12 and 16 mm long. The hole is 5.3 mm so it slides on."],
 ["slotted-bar","Slotted bar","Slides 40 mm before you tighten it. Good for setting chain or belt tension."],
 ["cable-clip","Cable clip","Holds a bundle of motor wires against the frame. Two M3 screws, 24 mm apart."],
 ["hand-knob","M3 hand knob","A nut presses into the top, so you can loosen it without a tool."]
];
async function getFile(url,name){ // saves a file on the real site and in the Claude preview
  const r=await fetch(url); if(!r.ok)throw Error("missing"); const b=await r.blob(); await saveBlob(b,name) }
async function saveBlob(b,name){ if(window.claude&&claude.use){const d=await Promise.race([claude.use("downloads"),new Promise(r=>setTimeout(()=>r(null),6000))]); if(d){await d.save({filename:name,data:b});return}}
  const a=document.createElement("a"); a.href=URL.createObjectURL(b); a.download=name; document.body.append(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(a.href),5000) }
document.addEventListener("click",async e=>{const b=e.target.closest("[data-file]");if(!b)return;const t=b.textContent;b.disabled=true;b.textContent="Getting it...";try{await getFile(b.dataset.file,b.dataset.file.replace(/^cad-/,""));b.textContent="Saved"}catch(x){b.textContent=/missing/.test(x.message)?"File not found":"Not saved"}setTimeout(()=>{b.disabled=false;b.textContent=t},2200)});
const turnBox=(id,name)=>`<div class="m3 solid" data-solid="${id}"><div class="stage">${id.startsWith("lib-")?pic3d("part:"+id,name):pic3d("part:fin-"+id,name)}<button type="button" class="turnb" data-open>Turn it in 3D</button></div></div>`;
const cadPage=()=>`<div class="headic">${icon("file",36)}${h1("CAD files")}</div>`+`<p>Ready-made parts you can print, change or put in your design. Everything uses M3 holes.</p><a class="box addrow" href="#addin">${icon("part",30)}<span><b>FTC Parts Library</b><br><span class="dim">Our Fusion add-in. Search 2,978 real REV and goBILDA parts and insert them.</span></span>${chev}</a>
  <div class="cards wide">${CADFILES.map(([id,n,d])=>`<div class="card still">${turnBox("lib-"+id,n)}<h3>${esc(n)}</h3><p class="dim">${esc(d)}</p><div class="btns"><button type="button" class="main" data-file="cad-${id}.step">STEP for Fusion</button><button type="button" data-file="cad-${id}.stl">STL to print</button></div></div>`).join("")}</div>
  <h2>How to open a STEP file in Fusion</h2><ol><li>Tap <b>STEP for Fusion</b> and save the file.</li><li>In Fusion, choose <b>File &gt; Open &gt; Open from my computer</b>.</li><li>Pick the file. Now you can change it like any other part.</li></ol><p>To print one as it is, open the STL in your slicer.</p><p class="tip">These were drawn for this site and have not been printed yet. Print the fit test plate before you print the rest.</p>
  ${SITE.cad.some(c=>c.file)?`<h2>Hyperion</h2><p class="dim">Past versions, so new members can see how it changed.</p><div class="list">${SITE.cad.filter(c=>c.file).map(c=>`<div class="row"><span><b>${esc(c.name)}</b><br><span class="dim">${esc(c.note)}</span></span>${c.file?`<button type="button" data-file="${esc(c.file)}">Download</button>`:`<span class="dim">No file yet</span>`}</div>`).join("")}</div>`:""}
  <h2>CAD for store parts</h2><div class="list">${[["REV parts","Each product page has a CAD or STEP link.","https://www.revrobotics.com/ftc/"],["goBILDA parts","Look for the STEP file on each product page.","https://www.gobilda.com/"],["FTC field and game pieces","Shared by FIRST with the game.","https://ftc-resources.firstinspires.org/"]].map(([t,s,h])=>`<a href="${h}" target="_blank" rel="noopener"><span><b>${t}</b><br><span class="dim">${s}</span></span><span>↗</span></a>`).join("")}</div>`;
const skillTags=l=>l&&l.length?`<span class="skills">${l.map(s=>`<i>${esc(s)}</i>`).join("")}</span>`:"";
// Every CAD exercise has a number, easiest first. An assembly's parts are numbered like 23.1, 23.2.
let cadNums;
function cadNum(id){
  if(!cadNums){cadNums={};let n=0;const lv=["Beginner","Intermediate","Advanced","Expert"],at=i=>lv.indexOf(SITE.practice.find(p=>p.id===i).level);
    for(const v of lv){for(const p of SITE.practice.filter(p=>p.level===v&&!p.asm&&!p.ftc))cadNums[p.id]=String(++n);
      for(const a of (SITE.assemblies||[]).filter(a=>a.level===v)){cadNums[a.id]=String(++n);[...a.parts].sort((x,y)=>at(x)-at(y)).forEach((i,k)=>cadNums[i]=`${n}.${k+1}`)}}}
  if(!cadNums.motor_plate)SITE.practice.filter(p=>p.ftc).forEach((p,i)=>cadNums[p.id]="F"+(i+1));
  return cadNums[id]||"";
}
const exName=(id,name)=>`${cadNum(id)}. ${name}`;
const exList=()=>[...SITE.practice].sort((a,b)=>cadNum(a.id).localeCompare(cadNum(b.id),undefined,{numeric:true}));
const practiceCard=p=>partCard(p);
function practiceBody(p){
  const pr=!!where3d["part:fin-"+p.id];
  return (pr?`<h2>The finished part</h2><p class="dim">Turn it in 3D, then use Cut open to see inside.</p><div class="two">${turnBox(p.id,p.name)}<div class="m3"><div class="stage">${pic3d("part:alt-"+p.id,p.name+" from another side")}</div></div></div>`:"")+
  `<h2>The drawing</h2>${DRAWINGS[p.id]?`<div class="sheet draw" role="img" aria-label="Drawing of the ${esc(p.name.toLowerCase())} with sizes, from the top, front and in 3D">${DRAWINGS[p.id]}</div>`:drawingsState<2?(needDrawings(),`<div class="sheet wait" role="status">Loading the drawing...</div>`):`<img class="sheet" src="${esc(p.drawing)}" alt="Drawing of the ${esc(p.name.toLowerCase())}">`}
  <div class="between"><span class="dim">Sizes are in millimeters. ⌀ is diameter and R is radius. Dashed lines are hidden edges.</span><span class="btns"><button type="button" class="main" id="bigdraw">Open large drawing</button> <button type="button" id="savedraw">Save the drawing</button></span></div>
  <h2>How to model it</h2><ol class="stepcards">${p.steps.map((s,i)=>`<li>${pr?pic3d(`part:st-${p.id}-${i}`,"Step "+(i+1)):""}<span><b>${i+1}.</b> ${esc(s)}</span></li>`).join("")}</ol>
  ${p.video?`<h2>Tutorial Video</h2><figure class="clip">${ownVideo(p.video)}</figure>`:""}`;
}
document.addEventListener("click",e=>{if(e.target.id==="savedraw"){const id=location.hash.split("-")[1];if(DRAWINGS[id])saveBlob(new Blob([DRAWINGS[id]],{type:"image/svg+xml"}),id+"-drawing.svg").catch(()=>{})}});
// the drawing full screen, with zoom: tap the drawing or the button
function openDrawing(svg,name){
  const d=document.createElement("dialog"); d.className="bigdraw"; d.setAttribute("aria-label",name);
  d.innerHTML=`<div class="dtop"><b>${esc(name)}</b><span><button type="button" data-z="-1" aria-label="Zoom out">−</button> <button type="button" data-z="1" aria-label="Zoom in">+</button> <button type="button" data-z="0">Fit</button> <button type="button" class="main" data-close>Close</button></span></div><div class="pane"><div class="draw">${svg}</div></div>`;
  document.body.append(d); d.showModal(); const pane=d.querySelector(".pane"), sheet=pane.firstChild, v=sheet.querySelector("svg").viewBox.baseVal; let z=1;
  const fit=()=>Math.min(pane.clientWidth-24,(pane.clientHeight-24)*v.width/v.height), size=()=>{sheet.style.width=fit()*z+"px"};
  const zoom=k=>{const cx=(pane.scrollLeft+pane.clientWidth/2)/pane.scrollWidth, cy=(pane.scrollTop+pane.clientHeight/2)/pane.scrollHeight; z=k?Math.max(1,Math.min(6,z*(k>0?1.4:1/1.4))):1; size(); pane.scrollLeft=cx*pane.scrollWidth-pane.clientWidth/2; pane.scrollTop=cy*pane.scrollHeight-pane.clientHeight/2};
  size();
  d.onclick=e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.z!=null)zoom(+b.dataset.z);else d.close()};
  let drag=null; pane.onpointerdown=e=>{if(e.pointerType!=="mouse")return;drag=[e.clientX+pane.scrollLeft,e.clientY+pane.scrollTop];pane.setPointerCapture(e.pointerId)}; pane.onpointermove=e=>{if(drag){pane.scrollLeft=drag[0]-e.clientX;pane.scrollTop=drag[1]-e.clientY}}; pane.onpointerup=()=>drag=null;
  d.onclose=()=>d.remove(); addEventListener("hashchange",()=>d.close(),{once:true});
}
document.addEventListener("click",e=>{if(e.target.id!=="bigdraw"&&!e.target.closest(".sheet.draw"))return;const id=location.hash.split("-")[1],p=SITE.practice.find(x=>x.id===id);if(p&&DRAWINGS[id])openDrawing(DRAWINGS[id],p.name)});
// spin plain parts: each triangle list becomes one part of a model for the 3D viewer
// list = [{tri, label, color, x}], x = how far that part moves when the assembly is pulled apart
function meshData(tri){
  const n=tri.length/9, N=new Float32Array(n*3), A=new Float32Array(n), V=new Map(), key=i=>Math.round(tri[i]*200)+"_"+Math.round(tri[i+1]*200)+"_"+Math.round(tri[i+2]*200);
  for(let f=0;f<n;f++){const o=f*9,u=[0,1,2].map(k=>tri[o+3+k]-tri[o+k]),v=[0,1,2].map(k=>tri[o+6+k]-tri[o+k]),c=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...c)||1;A[f]=l;for(let k=0;k<3;k++){N[f*3+k]=c[k]/l;const q=key(o+k*3);V.has(q)?V.get(q).push(f):V.set(q,[f])}}
  const lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9]; for(let i=0;i<tri.length;i++){const k=i%3;lo[k]=Math.min(lo[k],tri[i]);hi[k]=Math.max(hi[k],tri[i])} const sc=Math.max(...hi.map((h,k)=>h-lo[k]))/65535, nv=n*3, buf=new ArrayBuffer(nv*16), P=new Uint16Array(buf,0,nv*4), M=new Int8Array(buf,nv*8,nv*4), I=new Uint32Array(buf,nv*12,nv);
  for(let i=0;i<nv;i++){const f=Math.floor(i/3); let s=[0,0,0]; for(const g of V.get(key(i*3)))if(N[f*3]*N[g*3]+N[f*3+1]*N[g*3+1]+N[f*3+2]*N[g*3+2]>.85)for(let k=0;k<3;k++)s[k]+=N[g*3+k]*A[g]; const l=Math.hypot(...s)||1; for(let k=0;k<3;k++){P[i*4+k]=Math.round((tri[i*3+k]-lo[k])/sc);M[i*4+k]=Math.round(s[k]/l*127)} I[i]=i}
  return {buf,nv,lo,sc};
}
function solidModel(list,cam){
  const d=list.map(p=>meshData(p.tri)), all=new Uint8Array(d.reduce((a,m)=>a+m.buf.byteLength,0)); let at=0;
  const parts=d.map((m,i)=>{const o=at;all.set(new Uint8Array(m.buf),o);at+=m.buf.byteLength;return {l:list[i].label,k:"",u:"",q:[[i,o,o+m.nv*8,m.nv,o+m.nv*12,m.nv,1,m.lo,m.sc]]}});
  return {h:{solid:1,mats:list.map(p=>[p.color||"#c4501a",0,.5,1]),parts,items:list.map((p,i)=>({p:i,m:[1,0,0,0,0,1,0,0,0,0,1,0],x:p.x})),groups:{},paths:[],read:[],cords:[],cam:cam||[.6,-1.2,.95],loop:4,fit:1},buf:all.buffer,base:0};
}
const ASMLOOK={piston:["#c4501a",[0,0,34]],pin:["#4a4d52",[0,-62,34]],rod:["#b4b8be",[0,0,0]],rod_cap:["#d69a3c",[0,0,-30]]};
const CAMS={angle_bracket:[-1,-.8,.8],geneva:[.4,-.9,1.2],impeller:[.5,-1,1],piston:[.6,-1.2,-.7],rod:[.45,-1,.45]};
let live2=null;
const closeSolid=()=>{if(!live2)return;const L=live2;live2=null;L.api.destroy();L.st.innerHTML=L.back;L.extra.remove()};
document.addEventListener("click",async e=>{const b=e.target.closest(".turnb[data-open]");if(!b)return;const fig=b.closest(".solid"),st=fig.querySelector(".stage"),id=fig.dataset.solid,back=st.innerHTML;b.textContent="Loading...";
  try{engine=engine||import("./mech3d.js").catch(x=>{engine=null;throw x});const E=await engine;
    const asm=(SITE.assemblies||[]).find(a=>a.id===id), name=i=>(SITE.practice.find(p=>p.id===i)||{}).name||i; let list;
    if(asm){const M=await getModels();list=asm.parts.map(i=>({tri:Grader.fromModel(M[i]),label:name(i),color:ASMLOOK[i][0],x:ASMLOOK[i][1]}))}
    else list=[{tri:id.startsWith("lib-")?Grader.readSTL(await (await fetch("cad-"+id.slice(4)+".stl")).arrayBuffer()):Grader.fromModel((await getModels())[id]),label:id.startsWith("lib-")?"":name(id)}];
    if(!fig.isConnected)return; stop3d(); closeSolid(); st.innerHTML="";
    const extra=document.createElement("div"); extra.innerHTML=`<div class="ctl">${asm?`<label>Pull apart<input type="range" min="0" max="100" value="0" data-v3="pull"></label>`:""}<label>Cut open<input type="range" min="0" max="90" value="0" data-v3="cut"></label><button type="button" data-v3="home">Reset view</button></div>${asm?`<div class="chips">${list.map(p=>`<button type="button" aria-pressed="false" data-part="${esc(p.label)}"><span class="dot" style="background:${p.color}"></span>${esc(p.label)}</button>`).join("")}</div>`:""}<p class="dim hint3">Drag to turn. Right drag or use two fingers to move. Scroll or pinch to zoom.</p>`;
    const press=l=>extra.querySelectorAll("[data-part]").forEach(c=>c.setAttribute("aria-pressed",c.dataset.part===l));
    const api=E.mount(st,solidModel(list,CAMS[id]),{onpart:p=>press(p&&p.label)}); fig.append(extra); live2={api,st,back,extra};
    extra.oninput=v=>{const k=v.target.dataset.v3;if(k)api.set(k,v.target.value/100)};
    extra.onclick=v=>{const c=v.target.closest("button");if(!c)return;if(c.dataset.v3==="home")api.home();else if(c.dataset.part){const on=c.getAttribute("aria-pressed")!=="true";api.lightLabel(on?c.dataset.part:null);press(on?c.dataset.part:null)}};
    const x=document.createElement("button");x.type="button";x.className="turnb";x.textContent="Close";x.onclick=v=>{v.stopPropagation();closeSolid()};st.append(x)}
  catch(x){console.error(x);b.textContent="3D could not load here"}});

/* ---------- sign in ---------- */
const who=()=>Members.me;
const paintWho=()=>{const b=$("#whob");if(b){b.innerHTML=icon("person",20)+`<span>${who()?esc(who().name):"Sign in"}</span>`;b.href=who()?"#progress":"#signin"}};
const signinPage=()=>h1("Sign in")+`<p>Your scores are saved under your name, so you can see how much you improve.</p><div class="two forms"><form class="box" id="fin"><h3>Sign in</h3><label>Name<input type="text" name="n" autocomplete="username" placeholder="Sam R" required maxlength="30"></label><label>PIN<input type="password" name="p" inputmode="numeric" autocomplete="current-password" required></label><button class="main">Sign in</button><p class="err" role="alert"></p></form>
  <form class="box" id="fup"><h3>Join for the first time</h3><label>First name and last initial<input type="text" name="n" autocomplete="off" placeholder="Sam R" required maxlength="30"></label><label>Make a PIN (4 to 8 numbers)<input type="password" name="p" inputmode="numeric" pattern="[0-9]{4,8}" autocomplete="new-password" required></label>${Members.online()?`<label>Team code<input type="text" name="c" autocomplete="off" required></label>`:""}<button class="main">Join</button><p class="err" role="alert"></p></form></div>
  <p class="dim">We only save your name, your scores, your survey answers and the lessons you read. Do not type your full last name, email or birthday. ${Members.online()?"Coaches can see your scores.":"Right now scores are saved only on this computer. A coach can connect the team sheet to share them."}</p>`;
function runSignin(){ const go=(f,fn)=>f.onsubmit=async e=>{e.preventDefault();const er=f.querySelector(".err"),b=f.querySelector("button"),v=k=>f.elements[k]?f.elements[k].value:"";er.textContent="";b.disabled=true;try{await fn(v("n"),v("p").trim(),v("c"));location.hash=profile()?"progress":"welcome-survey";flag.set("welcomed","1")}catch(x){er.textContent=x.message}b.disabled=false}; go($("#fin"),Members.signin); go($("#fup"),Members.join) }

/* ---------- charts and numbers ---------- */
const avg=l=>l.length?l.reduce((a,b)=>a+b,0)/l.length:null, r0=v=>v==null?"-":Math.round(v)+"%";
const itemName=(k,i)=>{if(k==="ftcquiz")return "FTC rules quiz";if(k==="awardquiz")return "Awards quiz";if(k==="lab")return (LABS[i]||{}).t||i;if(k==="skill")return (SKILLS[i]||{}).t||i;if(k==="fix")return (CASES[i]||{}).t||i;if(k==="review")return "Things learned before";if(k==="cad")return "CAD "+exName(i,(SITE.practice.find(p=>p.id===i)||{}).name||i);if(i==="review")return "Review words";if(k==="check"||k==="order"){const [u,n]=i.split("-"),x=findUnit(u);return x&&x.lessons[n]?x.lessons[n].title:i}return (findUnit(i)||{}).title||i};
const KIND={pre:"Pretest",post:"Posttest",ftcquiz:"Quiz",awardquiz:"Quiz",cad:"CAD check",check:"Quick check",cards:"Flash cards",pairs:"Match the pairs",order:"Put in order",lab:"Experiment",skill:"Skill check",review:"Review",fix:"Find the problem"};
// before and after: each person's first pretest and first posttest in a unit, so retries do not make it look better
function gains(rows){ const m=new Map(); for(const r of [...rows].sort((a,b)=>a.t<b.t?-1:1)){if(r.k!=="pre"&&r.k!=="post")continue;const k=(r.m||"me")+"|"+r.i,x=m.get(k)||m.set(k,{m:r.m||"me",u:r.i}).get(k); if(r.k==="pre"){if(x.a==null&&x.b==null)x.a=r.s}else{if(x.b==null)x.b=r.s;x.best=Math.max(x.best||0,r.s)}} return [...m.values()] }
const barPair=(name,a,b,n)=>`<div class="ba"><span>${name}${n?` <i class="dim">${n}</i>`:""}</span><div><i class="b0" style="width:${a||0}%"></i><em>${r0(a)}</em></div><div><i class="b1" style="width:${b||0}%"></i><em>${r0(b)}</em></div></div>`;
const legend=`<p class="keyb dim"><i class="b0"></i>before the lessons <i class="b1"></i>after the lessons</p>`;
function lineChart(pts,label){ if(pts.length<2)return `<p class="dim">Take a few more tests to see a line here.</p>`; const X=i=>44+i/(pts.length-1)*540,Y=s=>170-s*1.5; return `<div class="scroll"><svg class="line" viewBox="0 0 600 205" role="img" aria-label="${esc(label)}">${[0,50,80,100].map(v=>`<path d="M44 ${Y(v)}H592" stroke="var(--line)"${v===80?' stroke-dasharray="5 5"':""}/><text x="36" y="${Y(v)+5}" text-anchor="end">${v}</text>`).join("")}<path d="M${pts.map((p,i)=>X(i).toFixed(1)+" "+Y(p[1])).join("L")}" fill="none" stroke="currentColor" stroke-width="2.500"/>${pts.map((p,i)=>`<circle cx="${X(i)}" cy="${Y(p[1])}" r="4.500" fill="${p[2]?"currentColor":"var(--bg)"}" stroke="currentColor" stroke-width="2"><title>${esc(p[0])}: ${p[1]}%</title></circle>`).join("")}</svg></div><p class="keyb dim"><i class="dot0"></i>pretest <i class="dot1"></i>posttest. The dashed line is 80%, a pass.</p>`}
const day=t=>new Date(t).toLocaleDateString(undefined,{month:"short",day:"numeric",year:"numeric"});
const stat=(v,l)=>`<div><b>${v}</b><span>${l}</span></div>`;

function progressPage(){
  const d=load(), list=units(), done=list.filter(u=>isDone(d,u)).length, log=d.log||[], g=gains(log).filter(x=>x.a!=null&&x.b!=null), parts=d.parts||{}, nh=Object.keys(d.hard||{}).length, tests=log.filter(r=>r.k==="pre"||r.k==="post");
  const lastOf={}; const hist=log.map(r=>{const k=r.k+r.i,p=lastOf[k];lastOf[k]=r.s;return {...r,up:p==null?null:r.s-p}}).reverse();
  return `<div class="crumb"><a href="#home">Lessons</a> / My progress</div>`+h1(who()?who().name+"'s progress":"My progress")+(who()?`<p class="btns"><span id="syn" class="dim"></span><button type="button" id="out">Sign out</button></p>`:`<div class="box signbox"><p><b>You are not signed in.</b> Sign in so your scores are saved under your name.</p><a class="btn main" href="#signin">Sign in or join</a></div>`)+
  `<div class="stats">${stat(`${done} of ${list.length}`,"units finished")}${stat(g.length?`${r0(avg(g.map(x=>x.a)))} → ${r0(avg(g.map(x=>x.b)))}`:"-","average before → after")}${stat(g.length?`+${Math.round(avg(g.map(x=>x.b)))-Math.round(avg(g.map(x=>x.a)))}`.replace("+-","-"):"-","points gained per unit")}${stat(Object.values(parts).filter(v=>v>=90).length,"CAD parts passed")}</div>
  ${nh?`<p><a class="btn" href="#cards-review">Review ${nh} ${nh===1?"word":"words"} you missed</a></p>`:""}
  <h2>Before and after</h2>${g.length?legend+g.map(x=>barPair(esc(itemName("post",x.u)),x.a,x.b)).join(""):`<p class="dim">Take a pretest, do the lessons, then take the posttest. Your improvement shows up here.</p>`}
  ${tests.length>1?`<h2>Every test, oldest first</h2>`+lineChart(tests.map(r=>[KIND[r.k]+", "+itemName(r.k,r.i),r.s,r.k==="post"]),"Test scores over time"):""}
  <h2>Units</h2><div class="scroll"><table><thead><tr><th>Unit</th><th class="n">Lessons completed</th><th class="n">Before</th><th class="n">Best after</th></tr></thead><tbody>${list.map(u=>{const r=d[u.id]||{};return `<tr><td><a class="under" href="#unit-${u.id}">${esc(u.title)}</a></td><td class="n">${u.lessons.filter((l,i)=>lessonState(u.id,i,d)>=3).length} / ${u.lessons.length}<br><span class="dim small">${u.lessons.filter((l,i)=>lessonState(u.id,i,d)>=1).length} opened</span></td><td class="n">${r0(r.pre)}</td><td class="n">${r0(r.post)}${r.done?" ✓":""}</td></tr>`}).join("")}</tbody></table></div>
  <h2>Other scores</h2><table><tbody><tr><td><a class="under" href="#ftcquiz">FTC rules quiz</a></td><td class="n">${r0(d.ftcquiz)}</td></tr><tr><td><a class="under" href="#awardquiz">Awards quiz</a></td><td class="n">${r0(d.awardquiz)}</td></tr>${SITE.practice.filter(p=>parts[p.id]!=null).map(p=>`<tr><td><a class="under" href="#practice-${p.id}">${esc(p.name)}</a></td><td class="n">${parts[p.id]} / 100</td></tr>`).join("")}</tbody></table>
  ${hist.length?`<h2>History</h2><div class="scroll hist"><table><thead><tr><th>When</th><th>What</th><th class="n">Score</th><th class="n">Change</th></tr></thead><tbody>${hist.slice(0,100).map(r=>`<tr><td>${day(r.t)}</td><td>${KIND[r.k]||""}: ${esc(itemName(r.k,r.i))}</td><td class="n">${r.s}%</td><td class="n">${r.up==null?"first try":r.up>0?"+"+r.up:r.up}</td></tr>`).join("")}</tbody></table></div>`:""}
  <p class="btns" style="margin-top:28px"><a class="btn" href="#team">Team stats</a><button type="button" id="wipe">Erase my progress</button></p>`;
}
function runProgressPage(){ const s=$("#syn"), p=()=>{if(s&&s.isConnected)s.textContent=Members.online()?(Members.pending()?Members.note||"Saving...":"Saved to the team sheet."):"Saved on this computer."}; p(); if(s)addEventListener("members",p); const o=$("#out"); if(o)o.onclick=async()=>{o.disabled=true;o.textContent="Signing out...";await Members.signout();location.hash="home"};
  const w=$("#wipe"); w.onclick=()=>{if(w.dataset.sure){Members.wipe();location.hash="home"}else{w.dataset.sure=1;w.textContent="Tap again to erase everything"}} }

/* ---------- team stats, for coaches and the Sustain Award ---------- */
const teamPage=()=>`<div class="crumb"><a href="#progress">My progress</a> / Team stats</div>`+`<div class="headic">${icon("chart",36)}${h1("Team stats")}</div>`+`<p>Who has joined, what they scored and how much they improved. <a class="under" href="#plan">Our plan</a></p><div id="teamb">${Members.online()?`<form class="box" id="tf"><label>Coach code<input type="password" name="c" autocomplete="off" required></label><button class="main">Show stats</button><p class="err" role="alert"></p></form>`:""}</div>`;
const SAMPLE=()=>{let s=7;const R=()=>(s=s*16807%2147483647)/2147483647, names=["Ana B","Ben C","Dee F","Eli G","Kai M","Mia R"], us=units().slice(0,9), rows=[]; names.forEach((n,k)=>us.forEach((u,j)=>{if(R()<.25)return;const t=(d,h)=>new Date(Date.UTC(2026,8+Math.floor(j/2.3),4+j%2*12+d,16+h)).toISOString(),a=Math.round((.2+R()*.4)*10)*10,b=Math.min(100,a+Math.round((.2+R()*.3)*10)*10);rows.push({m:"s"+k,k:"pre",i:u.id,s:a,t:t(0,0)});if(k!==4||j<3)rows.push({m:"s"+k,k:"post",i:u.id,s:b,t:t(6,1)})}));["plate","spacer","slotbar"].forEach((p,j)=>rows.push({m:"s"+j,k:"cad",i:p,s:92+j*3,t:"2026-11-0"+(j+2)+"T20:00:00Z"}));[["bracket",0],["bracket",2],["ratio",1],["chain",1],["chain",3],["encoder",4],["wiring",5],["boss",0]].forEach(([i,k],j)=>rows.push({m:"s"+k,k:"skill",i,s:85+j,t:"2026-11-1"+j+"T21:00:00Z"}));["gears","fit","arm","pid"].forEach((i,j)=>rows.push({m:"s"+j,k:"lab",i,s:100,t:"2026-10-1"+j+"T21:00:00Z"}));return {members:names.map((name,k)=>({id:"s"+k,name,joined:"2026-09-04T16:00:00Z"})),rows,sample:true}};
const signed=v=>v==null?"-":(Math.round(v)>0?"+":"")+Math.round(v);
// share of the points a person could still gain that they did gain (0% before and 50% after is the same as 80% before and 90% after)
const growth=(a,b)=>a==null||a>=100?null:100*(b-a)/(100-a);
function teamStats(T,now=Date.now()){
  const rows=T.rows.filter(r=>r&&r.t&&Number.isFinite(+r.s)).map(r=>({...r,s:+r.s}));
  const all=gains(rows), pairs=all.filter(x=>x.a!=null&&x.b!=null), recent=t=>now-new Date(t)<14*864e5;
  const people=T.members.map(m=>{
    const mine=rows.filter(r=>r.m===m.id), p=pairs.filter(x=>x.m===m.id), times=mine.map(r=>r.t).sort(), a=avg(p.map(x=>x.a)), b=avg(p.map(x=>x.b));
    const open=all.filter(x=>x.m===m.id&&x.a!=null&&x.b==null);
    return {id:m.id,name:m.name,joined:m.joined,pre:mine.filter(r=>r.k==="pre").length,post:mine.filter(r=>r.k==="post").length,a,b,gain:p.length?b-a:null,growth:p.length?growth(a,b):null,pairs:p.length,
      passed:all.filter(x=>x.m===m.id&&x.best>=80).length,cad:new Set(mine.filter(r=>r.k==="cad"&&r.s>=90).map(r=>r.i)).size,last:times[times.length-1]||null,open,rows:mine}});
  const A=avg(pairs.map(x=>x.a)), B=avg(pairs.map(x=>x.b));
  return {rows,all,pairs,people,A,B,
    tests:rows.filter(r=>r.k==="pre"||r.k==="post").length,
    active:people.filter(p=>p.last&&recent(p.last)).length,
    tested:new Set(pairs.map(x=>x.m)).size,
    improved:people.filter(p=>p.gain>0).length,
    up:pairs.filter(x=>x.b>x.a).length,
    growth:pairs.length?growth(A,B):null,
    passed:all.filter(x=>x.best>=80).length,
    cad:people.reduce((n,p)=>n+p.cad,0),
    byU:units().map(u=>[u,pairs.filter(x=>x.u===u.id)]).filter(x=>x[1].length).map(([u,l])=>({u,n:l.length,a:avg(l.map(x=>x.a)),b:avg(l.map(x=>x.b))}))}
}
const COLS=[["name","Name"],["pre","Pretests"],["post","Posttests"],["a","Before"],["b","After"],["gain","Change"],["growth","Growth"],["passed","Passed"],["cad","CAD"],["last","Last active"]];
const cell1=(p,k)=>k==="name"?`<button type="button" class="linkb" data-who="${esc(p.id)}">${esc(p.name)}</button>`:k==="a"||k==="b"?r0(p[k]):k==="gain"?signed(p.gain):k==="growth"?r0(p.growth):k==="last"?(p.last?new Date(p.last).toLocaleDateString(undefined,{month:"short",day:"numeric"}):"-"):p[k];
function personDetail(p){
  const us=units().map(u=>{const pre=p.rows.filter(r=>r.k==="pre"&&r.i===u.id), post=p.rows.filter(r=>r.k==="post"&&r.i===u.id).sort((a,b)=>a.t<b.t?-1:1); if(!pre.length&&!post.length)return "";
    const g=gains([...pre,...post])[0]; return `<tr><td>${esc(u.title)}</td><td class="n">${r0(g.a)}</td><td class="n">${r0(g.b)}</td><td class="n">${g.a!=null&&g.b!=null?signed(g.b-g.a):"-"}</td><td class="n">${r0(g.best)}</td><td class="n">${post.length}</td></tr>`}).join("");
  const other=p.rows.filter(r=>r.k==="cad"||r.k==="ftcquiz"||r.k==="awardquiz"), best={}; for(const r of other){const k=r.k+"|"+r.i;best[k]=Math.max(best[k]||0,r.s)}
  return `<div class="box"><h3>${esc(p.name)}</h3><p class="dim">Joined ${p.joined?day(p.joined):"-"}. Last active ${p.last?day(p.last):"never"}.</p>
  ${us?`<div class="scroll"><table><thead><tr><th>Unit</th><th class="n">Before</th><th class="n">After</th><th class="n">Change</th><th class="n">Best</th><th class="n">Tries</th></tr></thead><tbody>${us}</tbody></table></div>`:`<p>No unit tests yet.</p>`}
  ${Object.keys(best).length?`<div class="scroll"><table><thead><tr><th>Other</th><th class="n">Best</th></tr></thead><tbody>${Object.entries(best).map(([k,v])=>{const [a,i]=k.split("|");return `<tr><td>${esc(itemName(a,i))}</td><td class="n">${v}%</td></tr>`}).join("")}</tbody></table></div>`:""}</div>`;
}
const csv=(table,file)=>{const q=v=>{v=String(v??"");if(/^[=+\-@]/.test(v)&&!/^[+-]?\d+(\.\d+)?$/.test(v))v="'"+v;return `"${v.replace(/"/g,'""')}"`};saveBlob(new Blob(["\ufeff"+table.map(r=>r.map(q).join(",")).join("\r\n")],{type:"text/csv"}),file).catch(()=>{})};
function showTeam(T){
  const box=$("#teamb"); if(!box)return; const S=teamStats(T), nm=Object.fromEntries(T.members.map(m=>[m.id,m.name])), ex=T.sample?"example-":"";
  const {A,B,pairs,byU,people}=S, n=x=>x===1?"":"s";
  const text=pairs.length?`${S.tested} ${S.tested===1?"member":"members"} took a pretest and then a posttest in ${byU.length} unit${n(byU.length)} (${pairs.length} before-and-after pair${n(pairs.length)}). The average went from ${Math.round(A)}% before the lessons to ${Math.round(B)}% on the first try after them, a change of ${signed(Math.round(B)-Math.round(A))} points. ${S.up} of ${pairs.length} scores went up. The team also passed ${S.cad} CAD practice part${n(S.cad)}. Both tests ask about the same words.`:"";
  const low=byU.filter(x=>x.n>=1).slice().sort((x,y)=>(x.b-x.a)-(y.b-y.a)).slice(0,3);
  const waiting=people.filter(p=>p.open.length), quiet=people.filter(p=>!p.last||Date.now()-new Date(p.last)>=14*864e5), mon={};
  for(const r of S.rows){const k=String(r.t).slice(0,7);(mon[k]=mon[k]||[]).push(r)} const mk=Object.keys(mon).sort();
  const coach=Members.online()||T.sample?"":`<details class="more"><summary>For coaches: collect everyone's scores in one place</summary><p class="clip">This page only counts people who signed in on this computer. Follow the steps in SETUP-SCORES.txt. It takes about 10 minutes and is free.</p></details>`;
  const empty=!T.members.length&&!T.sample&&!(T.reviews||[]).length;
  box.innerHTML=empty?`<div class="box"><p><b>No scores yet.</b></p><p>Scores show up here after someone signs in, takes a pretest, reads the lessons and takes the posttest.</p></div><p><button type="button" id="demo">Preview with example numbers</button></p>${coach}`:`${T.sample?`<p class="tip"><b>These are made-up example numbers</b> so you can see how the page looks. Do not use them in the portfolio. <button type="button" id="real">Hide the example</button></p>`:""}
  <div class="stats">${stat(T.members.length,"members")}${stat(S.active,"active in the last 14 days")}${stat(S.tests,"tests taken")}${stat(pairs.length?`${r0(A)} → ${r0(B)}`:"-","average before → after")}${stat(pairs.length?signed(Math.round(B)-Math.round(A)):"-","points gained on average")}${stat(S.tested?`${S.improved} of ${S.tested}`:"-","members who improved")}${stat(S.passed,"units passed, all together")}${stat(S.cad,"CAD parts passed")}</div>
  ${T.members.length?`<p class="btns"><button type="button" id="refresh">Refresh</button><button type="button" id="psum">Save member summary (CSV)</button><button type="button" id="pcsv">Save every score (CSV)</button></p>
  <h2>Everyone</h2><p class="dim small">Tap a name for that person's units. Tap a column title to sort.</p><div class="scroll"><table id="ppl"></table></div>
  <p class="dim small">Before and After use only units where the person took the pretest first and then the posttest. After is the first try. Growth is how much of the missing score they made up: 40% to 70% is 50% growth.</p><div id="who1"></div>`:""}
  ${pairs.length?`<h2>For the portfolio and interview</h2><div class="box"><p id="ptext">${text}</p><button type="button" class="main" id="pcopy">Copy this</button></div>
  <h2>Before and after, by unit</h2><div id="chart">${legend}${byU.map(x=>barPair(esc(x.u.title),x.a,x.b,x.n+(x.n===1?" person":" people"))).join("")}</div>
  ${byU.length>3?`<h2>Lessons to fix first</h2><p class="dim">The units with the smallest change.</p><ul>${low.map(x=>`<li><a class="under" href="#unit-${x.u.id}">${esc(x.u.title)}</a>: ${signed(x.b-x.a)} points (${x.n} ${x.n===1?"person":"people"})</li>`).join("")}</ul>`:""}`:`<p class="dim">No before and after scores yet. Ask members to sign in, take a pretest, do the lessons, then take the posttest.</p>`}
  ${waiting.length?`<h2>Still to take a posttest</h2><ul>${waiting.map(p=>`<li><b>${esc(p.name)}</b>: ${p.open.map(x=>esc(itemName("post",x.u))).join(", ")}</li>`).join("")}</ul>`:""}
  ${quiet.length?`<h2>Not active for 14 days</h2><p>${quiet.map(p=>esc(p.name)).join(", ")}</p>`:""}
  ${mk.length?`<h2>Month by month</h2><div class="scroll"><table><thead><tr><th>Month</th><th class="n">Members active</th><th class="n">Tests taken</th><th class="n">Average posttest</th></tr></thead><tbody>${mk.map(k=>{const l=mon[k];return `<tr><td>${new Date(k+"-15T12:00:00Z").toLocaleDateString(undefined,{month:"long",year:"numeric"})}</td><td class="n">${new Set(l.map(r=>r.m)).size}</td><td class="n">${l.filter(r=>r.k==="pre"||r.k==="post").length}</td><td class="n">${r0(avg(l.filter(r=>r.k==="post").map(r=>r.s)))}</td></tr>`}).join("")}</tbody></table></div>`:""}
  ${!pairs.length&&!T.sample?`<p><button type="button" id="demo">Show an example with made-up numbers</button></p>`:""}
  ${coach}`;
  let sort="name", dir=1, open="";
  const table=()=>{const t=$("#ppl"); if(!t)return; const list=[...people].sort((x,y)=>{const a=x[sort],b=y[sort]; if(a==null||b==null)return (a==null)-(b==null); return dir*(typeof a==="string"?a.localeCompare(b):a-b)});
    t.innerHTML=`<thead><tr>${COLS.map(([k,l])=>`<th class="${k==="name"?"":"n"}" aria-sort="${sort===k?(dir>0?"ascending":"descending"):"none"}"><button type="button" class="linkb" data-sort="${k}">${l}${sort===k?(dir>0?" ↑":" ↓"):""}</button></th>`).join("")}</tr></thead><tbody>${list.map(p=>`<tr>${COLS.map(([k])=>`<td class="${k==="name"?"":"n"}">${cell1(p,k)}</td>`).join("")}</tr>`).join("")}</tbody>`;
    t.querySelectorAll("[data-sort]").forEach(b=>b.onclick=()=>{const k=b.dataset.sort; dir=sort===k?-dir:(k==="name"?1:-1); sort=k; table()});
    t.querySelectorAll("[data-who]").forEach(b=>b.onclick=()=>{open=open===b.dataset.who?"":b.dataset.who; $("#who1").innerHTML=open?personDetail(people.find(p=>p.id===open)):""; if(open)$("#who1").scrollIntoView({block:"nearest"})})};
  table();
  if(!empty){teamSkills(T,box);teamExtra(T,box)}
  const on=(i,f)=>{const b=$("#"+i);if(b)b.onclick=()=>f(b)}; on("demo",()=>showTeam(SAMPLE())); on("real",()=>runTeam());
  on("refresh",async b=>{if(T.sample)return; b.disabled=true;b.textContent="Loading...";try{showTeam(await Members.team(T.code))}catch(e){b.disabled=false;b.textContent=e.message}});
  on("pcopy",async b=>{try{await navigator.clipboard.writeText((T.sample?"EXAMPLE NUMBERS, NOT REAL. ":"")+text);b.textContent="Copied"}catch(e){const r=document.createRange();r.selectNodeContents($("#ptext"));getSelection().removeAllRanges();getSelection().addRange(r);b.textContent="Selected. Press Ctrl+C"}});
  const num=v=>v==null?"":Math.round(v);
  on("psum",()=>csv([["Name","Joined","Pretests","Posttests","Before %","After %","Change","Growth %","Units passed","CAD passed","Last active"],...people.map(p=>[p.name,(p.joined||"").slice(0,10),p.pre,p.post,num(p.a),num(p.b),num(p.gain),num(p.growth),p.passed,p.cad,(p.last||"").slice(0,10)])],ex+"team-members.csv"));
  on("pcsv",()=>csv([["Time","Name","Type","What","Score"],...S.rows.map(r=>[r.t,nm[r.m]||r.m,KIND[r.k]||r.k,itemName(r.k,r.i),r.s])],ex+"team-scores.csv"));
}
function runTeam(){ main.innerHTML=teamPage(); if(!Members.online()){Members.team().then(showTeam);return} const f=$("#tf"); if(f)f.onsubmit=async e=>{e.preventDefault();const b=f.querySelector("button"),er=f.querySelector(".err"),code=f.elements.c.value;b.disabled=true;b.textContent="Loading...";er.textContent="";try{showTeam({...await Members.team(code),code})}catch(x){er.textContent=x.message;b.disabled=false;b.textContent="Show stats"}} }

/* the counter on the home page: totals only, no names */
let totalsCache;
async function paintCounter(){
  const el=$("#counter"); if(!el)return;
  try{ if(!Members.online()||!totalsCache||Date.now()-totalsCache.at>60000){
      let t; if(Members.online())t=await Members.totals(); else{const S=teamStats(await Members.team());t={members:S.people.length,tests:S.tests,before:S.A,after:S.B}}
      totalsCache={at:Date.now(),t} }
    const t=totalsCache.t; if(!el.isConnected||!t.members)return;
    el.innerHTML=`<h2>Team so far</h2><div class="stats">${stat(+t.members,t.members===1?"member":"members")}${stat(+t.tests,"tests taken")}${t.before!=null?stat(`${r0(+t.before)} → ${r0(+t.after)}`,"average before → after"):""}</div>${Members.online()?"":`<p class="dim small">Counted on this computer only.</p>`}`;
  }catch(e){}
}


/* ---------- our plan, for the Sustain Award ---------- */
function planPage(){
  const back=`<div class="crumb"><a href="#award-sustain">Sustain Award</a> / Our plan</div>`+`<div class="headic">${icon("plan",36)}${h1("Our plan")}</div>`;
  if(typeof PLAN==="undefined")return back+`<p>The plan is missing from settings.js.</p>`;
  const has=x=>String(x??"").trim(), P=PLAN;
  // Only what has been filled in is shown: empty rows, columns and sections stay hidden until settings.js has them.
  const part=(title,cols,rows,need)=>{rows=(rows||[]).filter(r=>need.some(k=>has(r[k]))); if(!rows.length)return ""; cols=cols.filter(([,k])=>rows.some(r=>has(r[k])));
    return `<h2>${title}</h2><div class="scroll"><table class="stack"><thead><tr>${cols.map(([h])=>`<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map(r=>`<tr>${cols.map(([h,k])=>`<td data-label="${h}">${has(r[k])?esc(r[k]):"-"}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`};
  return back+`<p>How the team keeps going after today's members graduate.</p>${P.draft?`<p class="tip"><b>Draft.</b> The team is still agreeing on this plan.</p>`:""}
  <p class="btns"><button type="button" id="print">Print or save as PDF</button><a class="btn" href="#team">Team stats</a></p>
  ${part("Goals for 3 years",[["Goal","goal"],["How we measure it","measure"],["Now","now"],["Target","target"],["By","by"]],P.goals,["goal"])}
  ${has(P.check)?`<h2>How we check progress</h2><p>${esc(P.check)}</p>`:""}${part("What we found",[["Date","date"],["What we found","note"]],P.checks,["note"])}
  <div id="counter"></div>
  ${part("Jobs and who learns them",[["Job","job"],["Lead","lead"],["Learning it","next"]],P.roles,["lead","next"])}
  ${part("Risks and backups",[["What could go wrong","risk"],["What we will do","backup"]],P.risks,["risk"])}
  ${part("Changes we made",[["Problem","problem"],["What we changed","change"]],P.changes,["problem"])}
  ${part("Budget",[["What we pay for","item"],["Cost","cost"]],P.budget,["cost"])}
  ${part("Money coming in",[["From","from"],["Amount","amount"]],P.income,["amount"])}`;
}
