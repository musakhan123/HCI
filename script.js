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
  const nav=[["dashboard","Dashboard","home"],["courses","Courses","book"],["timetable","Timetable","calendar"],["assignments","Assignments","file"],["results","Results","chart"],["attendance","Attendance","clip"]];
  const active=page==="course-detail"?"courses":page;
  $("#sidebar").innerHTML=`<div class="logo"><img src="assets/logo-bars.png" alt="IMSciences logo"><div>Student Portal</div></div>`+
   nav.map(n=>`<a id="nav-${n[0]}" class="nav${n[0]===active?" active":""}" href="${n[0]}.html"><i data-i="${n[2]}"></i>${n[1]}</a>`).join("")+
   `<button class="me" id="sidebar-profile"><span class="av"><i data-i="user"></i></span><div><b>${USER.name}</b><small>Student ID: ${USER.id}</small></div><span><i data-i="chevr"></i></span></button>`;
  $("#topbar").innerHTML=`<div class="sb"><i data-i="search"></i><input id="search" type="search" placeholder="Search courses, results..."></div><div class="sp"></div>
   <button class="ib" id="bell-btn"><i data-i="bell"></i><i class="dot"></i></button>
   <button class="pm" id="profile-btn"><span class="av"><i data-i="user"></i></span><i data-i="chevd"></i></button>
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

// ---- Line icons (inline SVG, inherit colour via currentColor) ----
const P={home:'<path d="M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z"/>',book:'<path d="M3 5h7a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H3zM21 5h-7a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h7z"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/>',file:'<path d="M6 3h8l5 5v13H6z"/><path d="M14 3v5h5"/>',chart:'<rect x="4" y="10" width="4" height="11"/><rect x="10" y="3" width="4" height="18"/><rect x="16" y="8" width="4" height="13"/>',clip:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4h6v3H9zM9 14l2 2 4-4"/>',bell:'<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4zM10 21h4"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',search:'<circle cx="11" cy="11" r="6"/><path d="m20 20-4.5-4.5"/>',eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',headset:'<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="6" rx="1"/><rect x="17" y="14" width="4" height="6" rx="1"/>',laptop:'<rect x="5" y="5" width="14" height="10" rx="1"/><path d="M2 19h20"/>',flow:'<rect x="4" y="3" width="7" height="6"/><rect x="13" y="15" width="7" height="6"/><path d="M7.5 9v4h9v2"/>',network:'<rect x="9" y="3" width="6" height="5"/><rect x="3" y="16" width="6" height="5"/><rect x="15" y="16" width="6" height="5"/><path d="M12 8v4M6 16v-4h12v4"/>',edit:'<path d="M13 3H6v18h12v-8"/><path d="m11 16 8-8 2 2-8 8h-2z"/>',pdf:'<path d="M6 3h8l5 5v13H6z" stroke="#e53935"/><path d="M14 3v5h5" stroke="#e53935"/><text x="12" y="18" font-size="5.5" fill="#e53935" stroke="none" text-anchor="middle" font-weight="700">PDF</text>',word:'<path d="M6 3h8l5 5v13H6z" stroke="#1e88e5"/><path d="M14 3v5h5" stroke="#1e88e5"/><text x="12.5" y="18" font-size="9" fill="#1e88e5" stroke="none" text-anchor="middle" font-weight="700">W</text>',checkc:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',pin:'<path d="M12 21s7-6 7-12a7 7 0 0 0-14 0c0 6 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',chevd:'<path d="m6 9 6 6 6-6"/>',chevr:'<path d="m9 6 6 6-6 6"/>',back:'<path d="M19 12H5m6-6-6 6 6 6"/>',mega:'<path d="M3 10v4h4l8 5V5L7 10zM18 9a4 4 0 0 1 0 6"/>',pie:'<circle cx="12" cy="12" r="9"/><path d="M12 3v9h9"/>',ucheck:'<circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3-6 7-6s7 2 7 6M16 11l2 2 4-4"/>',ux:'<circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3-6 7-6M16 9l5 5m0-5-5 5"/>',teacher:'<circle cx="9" cy="8" r="3.5"/><path d="M2 21c0-4 3-6 7-6s7 2 7 6M17 4h4v5h-4"/>'};
document.querySelectorAll("i[data-i]").forEach(e=>{const n=document.createElement("span");n.className="ic";n.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${P[e.dataset.i]||""}</svg>`;e.replaceWith(n)});
