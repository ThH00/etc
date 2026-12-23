// Shared header/footer
document.querySelector("header").innerHTML=`<div class="bar"><a class="logo" href="index.html">ETC <span>Engineering Tutoring Center</span></a>
<nav><a href="courses.html">Courses</a><a href="team.html">Meet the Team</a><a href="apply.html">Become a Tutor</a><a href="feedback.html">Feedback</a></nav></div>`;
document.querySelector("footer").innerHTML="Engineering Tutoring Center · Bechtel Design Hall (BdH), Yellow Room · AUB MSFEA<br>Affiliated with The Institute at MSFEA · Supported by MSFEA · sample website";

const $=s=>document.querySelector(s);

// Courses list
if($("#course-list")){
  $("#course-list").innerHTML=COURSES.map(c=>
    `<a class="card dept" style="--dept:${deptOf(c).color}" href="course.html?c=${c.id}"><strong>${c.name}</strong><br><small>${c.code} · ${deptOf(c).name}</small><br>${termTags(c)}</a>`).join("");
  $("#course-list").insertAdjacentHTML("beforebegin",`<div class="legend">`+Object.values(DEPTS).map(d=>
    `<span style="--dept:${d.color}">${d.name}</span>`).join("")+"</div>");
  $("#course-list").insertAdjacentHTML("beforebegin","<p><small>Fall / Spring labels show the usual term in AUB suggested study plans.</small></p>");
}

// Course schedule page
if($("#schedule")){
  const c=COURSES.find(x=>x.id===new URLSearchParams(location.search).get("c"))||COURSES[1];
  document.title=c.name+" — ETC";
  $("#course-title").textContent=c.name+" ("+c.code+")";
  $("#course-title").insertAdjacentHTML("afterend",`<p>${termTags(c)} <small>Usual term in AUB study plans</small></p>`);
  $("#course-title").className="dept";
  $("#course-title").style.cssText=`--dept:${deptOf(c).color};padding-left:12px`;
  let t="<tr><th>Time</th>"+DAYS.map(d=>`<th>${d}</th>`).join("")+"</tr>";
  HOURS.forEach(h=>{
    t+=`<tr><th>${hourLabel(h)}</th>`+DAYS.map(d=>{
      const n=SCHEDULE[c.id][d][h];
      return n?`<td>${n}</td>`:`<td class="open">—</td>`}).join("")+"</tr>";
  });
  $("#schedule").innerHTML=t;
}

// Course advice
if($("#advice-list")){
  const id=(COURSES.find(x=>x.id===new URLSearchParams(location.search).get("c"))||COURSES[1]).id;
  $("#advice-list").innerHTML=ADVICE[id].map(a=>`<div class="card" style="margin-bottom:10px">${a.text}<br><small>— ${a.who}, ${a.term}</small></div>`).join("");
}

// Team page
if($("#team")) $("#team").innerHTML=Object.entries(TEAM).map(([g,ms])=>
  `<h2>${g}</h2><div class="grid">`+ms.map(m=>`<div class="card"><div class="avatar"></div>${m}</div>`).join("")+"</div>").join("");

// Apply form
if($("#course-picks")){
  $("#course-picks").innerHTML=COURSES.map(c=>`<div class="row">
    <label><input type="checkbox" name="course" value="${c.code} ${c.name}"> ${c.code} — ${c.name}</label>
    <select name="grade_${c.id}"><option value="">Grade</option>${["A","A-","B+","B","B-","C+","C"].map(g=>`<option>${g}</option>`).join("")}</select></div>`).join("");
  $("#avail").innerHTML=DAYS.map(d=>`<div class="days"><strong style="width:40px">${d}</strong>`+HOURS.map(h=>
    `<label><input type="checkbox" name="avail" value="${d} ${hourLabel(h)}">${hourLabel(h)}</label>`).join("")+"</div>").join("");
}

// Placeholder form handling (no backend yet)
document.querySelectorAll("form[data-demo]").forEach(f=>f.addEventListener("submit",e=>{
  e.preventDefault();
  $("#done").hidden=false; f.reset(); window.scrollTo(0,0);
}));
