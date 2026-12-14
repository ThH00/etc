// ===== PLACEHOLDER DATA — edit this file to update the whole site =====
const COURSES = [
  {id:"statics",name:"Statics",code:"ENGR 201"},
  {id:"dynamics",name:"Dynamics",code:"ENGR 202"},
  {id:"thermo",name:"Thermodynamics",code:"ENGR 301"},
  {id:"fluids",name:"Fluid Mechanics",code:"ENGR 302"},
  {id:"mechmat",name:"Mechanics of Materials",code:"ENGR 210"},
  {id:"circuits",name:"Circuits I",code:"ECE 201"},
  {id:"digital",name:"Digital Logic",code:"ECE 210"},
  {id:"programming",name:"Intro Programming",code:"CS 101"},
  {id:"calc1",name:"Calculus I",code:"MATH 151"},
  {id:"calc2",name:"Calculus II",code:"MATH 152"},
  {id:"calc3",name:"Multivariable Calculus",code:"MATH 251"},
  {id:"diffeq",name:"Differential Equations",code:"MATH 261"},
  {id:"linalg",name:"Linear Algebra",code:"MATH 271"},
  {id:"phys1",name:"Physics I (Mechanics)",code:"PHYS 201"},
  {id:"phys2",name:"Physics II (E&M)",code:"PHYS 202"},
  {id:"chem",name:"General Chemistry",code:"CHEM 101"}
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
