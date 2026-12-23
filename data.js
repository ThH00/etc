// ===== PLACEHOLDER DATA — edit this file to update the whole site =====
const COURSES = [
  {id:"statics",name:"Statics",code:"CIVE 210"},
  {id:"dynamics",name:"Dynamics",code:"MECH 230"},
  {id:"thermo",name:"Thermodynamics I",code:"MECH 310"},
  {id:"fluids",name:"Introduction to Fluid Mechanics",code:"MECH 314"},
  {id:"mechmat",name:"Mechanics of Materials",code:"MECH 320"},
  {id:"materials",name:"Engineering Materials",code:"MECH 340"},
  {id:"heat",name:"Heat Transfer",code:"MECH 412"},
  {id:"controls",name:"Control Systems",code:"MECH 436"},
  {id:"cad",name:"Computer Aided Drawing and Design",code:"MECH 201"},
  {id:"circuits",name:"Electric Circuits",code:"EECE 210"},
  {id:"programming",name:"Introduction to Programming using C",code:"EECE 231"},
  {id:"electronics",name:"Electronics",code:"EECE 312"},
  {id:"econ",name:"Engineering Economy",code:"INDE 301"},
  {id:"cpp",name:"Chemical Process Principles",code:"CHEN 201"},
  {id:"chenthermo",name:"Thermodynamics I (Chemical)",code:"CHEN 214"},
  {id:"chenfluids",name:"Introduction to Fluids Engineering",code:"CHEN 311"},
  {id:"separation",name:"Separation Processes",code:"CHEN 312"},
  {id:"reaction",name:"Reaction Engineering and Reactor Design",code:"CHEN 417"}
];

const TEAM = {
  Leaders:["Leader Name 1 — Director","Leader Name 2 — Co-Director","Leader Name 3 — Treasurer"],
  Subcabinets:[
    "Name — Outreach","Name — Scheduling","Name — Tutor Training","Name — Events","Name — Marketing"],
  Tutors:["Tutor 1","Tutor 2","Tutor 3","Tutor 4","Tutor 5","Tutor 6","Tutor 7","Tutor 8"]
};

const DAYS=["Mon","Tue","Wed","Thu","Fri"];
const HOURS=[10,11,12,13,14,15,16,17];
const hourLabel=h=>(h>12?h-12:h)+":00 "+(h>=12?"PM":"AM");

// Weekly schedule: placeholder tutors rotate through slots. Replace with real
// assignments: SCHEDULE["dynamics"]["Mon"][10] = "Real Name"
const SCHEDULE={};
COURSES.forEach((c,ci)=>{
  SCHEDULE[c.id]={};
  DAYS.forEach((d,di)=>{
    SCHEDULE[c.id][d]={};
    HOURS.forEach((h,hi)=>{
      const n=ci*7+di*3+hi;
      // leave some slots open
      SCHEDULE[c.id][d][h]=(n%4===0)?null:TEAM.Tutors[n%TEAM.Tutors.length];
    });
  });
});

// Placeholder advice from past students. Add real entries per course id:
// ADVICE["dynamics"].push({who:"Name or Anonymous",term:"Fall 2025",text:"..."})
const ADVICE={};
COURSES.forEach(c=>{ADVICE[c.id]=[
  {who:"Anonymous",term:"Fall 2025",text:"Placeholder advice: start the problem sets early and go to tutoring before exams."},
  {who:"Student Name",term:"Spring 2025",text:"Placeholder advice: practice past exams and make a one-page formula sheet."}
];});

// Department colors, matched by course code prefix
const DEPTS={
  MECH:{name:"Mechanical",color:"#1f6fb2"},
  CHEN:{name:"Chemical",color:"#b02a4c"},
  CIVE:{name:"Civil & Environmental",color:"#2e7d4f"},
  EECE:{name:"Electrical & Computer",color:"#8a4fbf"},
  INDE:{name:"Industrial Engineering & Management",color:"#c2571a"}
};
const deptOf=c=>DEPTS[c.code.split(" ")[0]];

// Usual term, based on AUB suggested study plans (not the registrar's term schedule)
const TERMS={
  statics:["Fall","Spring"],dynamics:["Spring"],thermo:["Fall"],fluids:["Spring"],mechmat:["Spring"],
  materials:["Fall"],heat:["Spring"],controls:["Spring"],cad:["Spring"],circuits:["Fall","Spring"],
  programming:["Fall"],electronics:["Fall"],econ:["Fall","Spring"],cpp:["Spring"],chenthermo:["Spring"],
  chenfluids:["Fall"],separation:["Spring"],reaction:["Fall"]
};
const termTags=c=>(TERMS[c.id]||[]).map(t=>`<span class="term ${t.toLowerCase()}">${t}</span>`).join(" ");
