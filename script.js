// ---- Microsoft Clarity: paste your Project ID between the quotes (Clarity > Settings > Overview) ----
const CLARITY_ID = "";
if (CLARITY_ID) (function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script",CLARITY_ID);

const USER = {name:"Muhammad Musa", id:"240303220", pass:"demo123"}; // demo credentials
const $ = (s,p=document)=>p.querySelector(s);
const isAuth = ()=>localStorage.getItem("auth")||sessionStorage.getItem("auth");
const page = document.body.dataset.page;
function toast(m){const t=document.createElement("div");t.className="toast";t.textContent=m;document.body.appendChild(t);setTimeout(()=>t.remove(),2200)}
function logout(){localStorage.removeItem("auth");sessionStorage.removeItem("auth");location.href="index.html?out=1"}
function profile(){const m=document.createElement("div");m.className="modal";m.id="profile-modal";
 m.innerHTML=`<div class="card"><h2>My Profile</h2><p><b>${USER.name}</b></p><p class="sub">Student ID: ${USER.id}</p><p class="sub">BS Computer Science · BCS 5th B</p><p class="sub">Institute of Management Sciences, Peshawar</p><br><button class="btn" id="profile-close">Close</button></div>`;
 document.body.appendChild(m);m.onclick=e=>{if(e.target===m||e.target.id==="profile-close")m.remove()}}

if (page==="login") {
  if (isAuth()) location.href="dashboard.html";
  const msg=$("#login-msg");
  if (location.search.includes("out=1")){msg.className="msg ok";msg.textContent="You have been logged out successfully."}
  $("#toggle-pass").onclick=()=>{const p=$("#password");p.type=p.type==="password"?"text":"password"};
  $("#login-form").onsubmit=e=>{e.preventDefault();
    const id=$("#student-id").value.trim(),pw=$("#password").value;
    if(!id||!pw){msg.className="msg err";msg.textContent="Please enter both Student ID and password.";return}
    if(id===USER.id&&pw===USER.pass){
      (($("#remember").checked)?localStorage:sessionStorage).setItem("auth","1");
      msg.className="msg ok";msg.textContent="Login successful! Redirecting...";setTimeout(()=>location.href="dashboard.html",800);
    } else {msg.className="msg err";msg.textContent="Invalid Student ID or password. Please try again."}
  };
} else {
  if (!isAuth()) location.href="index.html";
  const nav=[["dashboard","Dashboard","🏠"],["courses","Courses","📖"],["timetable","Timetable","📅"],["assignments","Assignments","📄"],["results","Results","📊"],["attendance","Attendance","📋"]];
  const active=page==="course-detail"?"courses":page;
  $("#sidebar").innerHTML=`<div class="logo"><i></i><i></i><i></i><div>Student Portal</div></div>`+
   nav.map(n=>`<a id="nav-${n[0]}" class="nav${n[0]===active?" active":""}" href="${n[0]}.html">${n[2]} ${n[1]}</a>`).join("")+
   `<button class="me" id="sidebar-profile"><span class="av">👤</span><div><b>${USER.name}</b><small>Student ID: ${USER.id}</small></div><span>›</span></button>`;
  $("#topbar").innerHTML=`<input id="search" type="search" placeholder="🔍 Search courses, results..."><div class="sp"></div>
   <button class="ib" id="bell-btn">🔔<i class="dot"></i></button>
   <button class="pm" id="profile-btn"><span class="av">👤</span>⌄</button>
   <div class="menu" id="bellmenu"><p><b>Notifications</b></p><a href="assignments.html">Assignment overdue: Technical report draft</a><a href="dashboard.html">Mid Term will commence from 1st Oct</a><a href="results.html">Spring 2026 Results Announced!</a></div>
   <div class="menu" id="pmenu"><p><b>${USER.name}</b><br>${USER.id}</p><button id="menu-profile">My Profile</button><button id="menu-logout">Logout</button></div>`;
  const toggle=id=>{const m=$(id),s=m.classList.contains("show");document.querySelectorAll(".menu").forEach(x=>x.classList.remove("show"));if(!s)m.classList.add("show")};
  $("#bell-btn").onclick=e=>{e.stopPropagation();toggle("#bellmenu")};
  $("#profile-btn").onclick=e=>{e.stopPropagation();toggle("#pmenu")};
  document.onclick=()=>document.querySelectorAll(".menu").forEach(x=>x.classList.remove("show"));
  $("#menu-profile").onclick=profile;$("#sidebar-profile").onclick=profile;$("#menu-logout").onclick=logout;
  $("#search").onkeydown=e=>{if(e.key==="Enter")location.href="courses.html?q="+encodeURIComponent(e.target.value)};
  document.addEventListener("click",e=>{
    if(e.target.dataset.toast)toast(e.target.dataset.toast);
    if(e.target.dataset.dl)toast("Downloading "+e.target.dataset.dl+" (demo)");
  });
  if(page==="courses"){const q=(new URLSearchParams(location.search).get("q")||"").toLowerCase();
    if(q){$("#search").value=q;document.querySelectorAll(".ccard").forEach(c=>{if(!c.textContent.toLowerCase().includes(q))c.style.display="none"})}}
  if(page==="assignments"){document.querySelectorAll(".tabs button").forEach(b=>b.onclick=()=>{
    document.querySelectorAll(".tabs button").forEach(x=>x.classList.remove("on"));b.classList.add("on");
    document.querySelectorAll("tbody tr[data-s]").forEach(r=>r.style.display=(b.dataset.f==="all"||r.dataset.s===b.dataset.f)?"":"none")})}
  if(page==="course-detail"){const k=new URLSearchParams(location.search).get("c")||"hci";
    const C={hci:["Human Computer Interaction","CS-101","Mr. Fahim Muhammad Khan"],automata:["Theory of Automata","CS-321","Dr. Afsheen Khalid"],networks:["Computer Networks","CS-324","Dr. Shaukat Ali | Lab: Mr. Kaisar Khan"],writing:["Technical and Business Writing","ENG-121","Mam. Uzma Rizwan"]}[k]||[];
    $("#cd-title").textContent=C[0];$("#cd-meta").textContent=C[1]+"   "+C[2];
    if(k!=="hci")$("#materials").innerHTML='<div class="card">No materials uploaded yet.</div>'}
}
