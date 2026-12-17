/* =====================================================
   EDIT YOUR CONTENT HERE (the data arrays below).
   The page builds its cards from these lists.
   Placeholders are marked "SAMPLE" - replace or delete.
   ===================================================== */

// Skills: level is 0-100. Delete any skill you have not started.
const defaultSkills = {
  "Programming Languages": [["C",40],["Python",40],["Java",20],["JavaScript",30]],
  "Web Development": [["HTML",60],["CSS",50],["JavaScript (web)",30]],
  "CS Fundamentals": [["Data Structures & Algorithms",20],["Object-Oriented Programming",20],["Database Management",20],["Computer Networks",10],["Operating Systems",10]],
  "Tools & Platforms": [["Git & GitHub",30],["VS Code",60],["MySQL",20],["Linux basics",20]]
};

// Achievements: category must match one of the names used here.
const achievements = [
  {title:"Sample: Academic Excellence", cat:"Academic", year:"2026-27", desc:"Replace with a real result, e.g. a good semester score or a subject topper mention.", link:""},
  {title:"Sample: HackerRank Practice", cat:"Programming", year:"2026-27", desc:"Replace with the number of problems you solved or a badge you earned.", link:"https://www.hackerrank.com/"},
  {title:"Sample: Personal Portfolio Website", cat:"Project", year:"2026-27", desc:"Built this site with HTML, CSS and JavaScript. You can keep this one.", link:""},
  {title:"Sample: Hackathon / Workshop", cat:"Technical Event", year:"2026-27", desc:"Replace with an event you really attended or took part in.", link:""},
  {title:"Sample: Online Course Completed", cat:"Learning", year:"2026-27", desc:"Replace with an NPTEL or other course you finished.", link:""},
  {title:"Sample: Volunteer at Tech Event", cat:"Leadership", year:"2026-27", desc:"Replace with a club role, a workshop you helped organise, or a peer-learning session.", link:""}
];

const projects = [
  {title:"Personal Portfolio Website", tech:["HTML","CSS","JavaScript"], desc:"A responsive website that shows my skills, projects and achievements."},
  {title:"Simple Calculator", tech:["HTML","CSS","JavaScript"], desc:"A calculator that handles basic arithmetic with a clean keypad."},
  {title:"Student Record Management System", tech:["Python"], desc:"Add, search, update and delete student records from the terminal."},
  {title:"To-Do List Application", tech:["JavaScript"], desc:"Add and tick off tasks, with the list saved in the browser."},
  {title:"Library Management System", tech:["Python","MySQL"], desc:"Track books and members in a MySQL database."},
  {title:"Number Guessing Game", tech:["Python"], desc:"The computer picks a number and gives hints until you guess it."},
  {title:"Tic-Tac-Toe Game", tech:["HTML","CSS","JavaScript"], desc:"A two-player game with win and draw detection."}
]; // Add repo/demo links below in the "github" and "demo" fields if you want them.

const certificates = [
  {title:"Sample: Programming Fundamentals", org:"Issuing organisation", date:"Month Year", link:""},
  {title:"Sample: Python Certification", org:"Issuing organisation", date:"Month Year", link:""},
  {title:"Sample: Web Development Certificate", org:"Issuing organisation", date:"Month Year", link:""},
  {title:"Sample: Database Certificate", org:"Issuing organisation", date:"Month Year", link:""},
  {title:"Sample: Technical Workshop", org:"JAIN University, Kochi", date:"Month Year", link:""},
  {title:"Sample: Online Course Completion", org:"NPTEL / Coursera / other", date:"Month Year", link:""}
];

const activities = [
  {date:"[Date]", title:"Sample: College Workshop", text:"Replace with a workshop you attended."},
  {date:"[Date]", title:"Sample: Technical Seminar", text:"Replace with a seminar or guest lecture."},
  {date:"[Date]", title:"Sample: Hackathon or Coding Bootcamp", text:"Replace or delete."},
  {date:"[Date]", title:"Sample: Tech Fest / Department Activity", text:"Replace or delete."},
  {date:"[Date]", title:"Sample: Volunteering / Peer Learning", text:"Replace or delete."}
];

/* ===================== CODE BELOW ===================== */
const $ = (id) => document.getElementById(id);

/* ---- Small helper: save/load in the browser (safe if blocked) ---- */
function save(key, value){ try{ localStorage.setItem(key, JSON.stringify(value)); }catch(e){} }
function load(key, fallback){ try{ return JSON.parse(localStorage.getItem(key)) || fallback; }catch(e){ return fallback; } }

/* ---- Navigation: hamburger, active link ---- */
const nav = $("nav-menu"), burger = $("hamburger");
burger.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  burger.setAttribute("aria-expanded", open);
});
nav.addEventListener("click", (e) => { if(e.target.tagName === "A") nav.classList.remove("open"); });

const sections = document.querySelectorAll("main section");
const links = document.querySelectorAll("nav a");
function onScroll(){
  let current = "home";
  sections.forEach(s => { if(window.scrollY >= s.offsetTop - 120) current = s.id; });
  links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + current));
  $("to-top").classList.toggle("show", window.scrollY > 500);   // back-to-top button
}
window.addEventListener("scroll", onScroll);
$("to-top").addEventListener("click", () => window.scrollTo({top:0, behavior:"smooth"}));

/* ---- Dark / light mode ---- */
const root = document.documentElement;
function setTheme(t){ root.setAttribute("data-theme", t); $("theme-toggle").textContent = t === "dark" ? "\u263E" : "\u2600"; save("theme", t); }
setTheme(load("theme", "dark"));
$("theme-toggle").addEventListener("click", () => setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark"));

/* ---- Typing animation ---- */
const words = ["Aspiring Developer", "Problem Solver", "Lifelong Learner"];
let w = 0, c = 0, deleting = false;
function type(){
  const word = words[w];
  c += deleting ? -1 : 1;
  $("typing").textContent = word.slice(0, c);
  let delay = deleting ? 50 : 100;
  if(!deleting && c === word.length){ deleting = true; delay = 1400; }
  else if(deleting && c === 0){ deleting = false; w = (w + 1) % words.length; delay = 400; }
  setTimeout(type, delay);
}
type();

/* ---- Skills (can remove and add; saved in your browser) ---- */
let skills = load("skills", defaultSkills);
function renderSkills(){
  $("skills-grid").innerHTML = Object.entries(skills).map(([group, list]) => `
    <article class="card skill-group"><h3>${group}</h3>
    ${list.map(([name, level], i) => `
      <div class="skill"><div class="skill-top"><span>${name}</span>
        <button data-group="${group}" data-i="${i}" aria-label="Remove ${name}">&times;</button></div>
        <div class="bar"><i style="width:${level}%"></i></div></div>`).join("")}
    </article>`).join("");
  $("skill-group").innerHTML = Object.keys(skills).map(g => `<option>${g}</option>`).join("");
}
$("skills-grid").addEventListener("click", (e) => {
  if(e.target.dataset.group){ skills[e.target.dataset.group].splice(e.target.dataset.i, 1); save("skills", skills); renderSkills(); }
});
$("skill-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = $("skill-name").value.trim();
  if(!name) return;
  skills[$("skill-group").value].push([name, Number($("skill-level").value)]);
  save("skills", skills); renderSkills(); $("skill-name").value = "";
});
renderSkills();

/* ---- Achievements with category filter ---- */
const cats = ["All", ...new Set(achievements.map(a => a.cat))];
$("ach-filters").innerHTML = cats.map((c, i) => `<button class="${i === 0 ? "active" : ""}" data-cat="${c}">${c}</button>`).join("");
$("ach-grid").innerHTML = achievements.map(a => `
  <article class="card ach" data-cat="${a.cat}">
    <span class="sample">${a.title.startsWith("Sample") ? "SAMPLE PLACEHOLDER" : ""}</span>
    <h3>${a.title}</h3><span class="tag">${a.cat}</span><span class="tag">${a.year}</span>
    <p>${a.desc}</p>
    <div class="proof" role="img" aria-label="Certificate or proof image placeholder">Proof image</div>
    ${a.link ? `<a href="${a.link}" target="_blank" rel="noopener">View link</a>` : ""}
  </article>`).join("");
$("ach-filters").addEventListener("click", (e) => {
  if(e.target.tagName !== "BUTTON") return;
  document.querySelectorAll("#ach-filters button").forEach(b => b.classList.toggle("active", b === e.target));
  document.querySelectorAll(".ach").forEach(card => card.classList.toggle("hide", e.target.dataset.cat !== "All" && card.dataset.cat !== e.target.dataset.cat));
});

/* ---- Projects: click a card to open or close its details ---- */
$("project-grid").innerHTML = projects.map(p => `
  <article class="card project" tabindex="0" aria-expanded="false">
    <div class="proof" role="img" aria-label="${p.title} preview placeholder">Preview image</div>
    <h3>${p.title}</h3><p class="desc">${p.desc}</p>
    <div>${p.tech.map(t => `<span class="tag">${t}</span>`).join("")}</div>
    <div class="links">
      <a class="btn small" href="${p.github || "https://github.com/your-username"}" target="_blank" rel="noopener">GitHub</a>
      <a class="btn small" href="${p.demo || "#projects"}">Live Demo</a>
    </div>
  </article>`).join("");
function toggleProject(card){ card.classList.toggle("open"); card.setAttribute("aria-expanded", card.classList.contains("open")); }
$("project-grid").addEventListener("click", (e) => { if(!e.target.closest("a")) toggleProject(e.target.closest(".project")); });
$("project-grid").addEventListener("keydown", (e) => { if(e.key === "Enter" && e.target.classList.contains("project")) toggleProject(e.target); });

/* ---- Certificates with preview window ---- */
$("cert-grid").innerHTML = certificates.map((c, i) => `
  <article class="card"><span class="sample">SAMPLE PLACEHOLDER</span>
    <h3>${c.title}</h3><p>${c.org}</p><p>${c.date}</p>
    <button class="btn small" data-i="${i}">View Certificate</button></article>`).join("");
const modal = $("modal");
function closeModal(){ modal.hidden = true; }
$("cert-grid").addEventListener("click", (e) => {
  if(e.target.dataset.i === undefined) return;
  const c = certificates[e.target.dataset.i];
  $("modal-title").textContent = c.title; $("modal-org").textContent = c.org + " - " + c.date;
  modal.hidden = false; $("modal-close").focus();
});
$("modal-close").addEventListener("click", closeModal);
modal.addEventListener("click", (e) => { if(e.target === modal) closeModal(); });
document.addEventListener("keydown", (e) => { if(e.key === "Escape") closeModal(); });

/* ---- Activities timeline ---- */
$("activity-timeline").innerHTML = activities.map(a => `<li><time>${a.date}</time><h3>${a.title}</h3><p>${a.text}</p></li>`).join("");

/* ---- Contact form validation (no server: opens your email app instead) ---- */
$("contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = { name:$("c-name"), email:$("c-email"), subject:$("c-subject"), message:$("c-message") };
  const rules = {
    name: v => v.length >= 2 ? "" : "Enter your name (at least 2 letters).",
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "" : "Enter a valid email address.",
    subject: v => v.length >= 3 ? "" : "Enter a subject (at least 3 letters).",
    message: v => v.length >= 10 ? "" : "Write a message of at least 10 characters."
  };
  let ok = true;
  for(const key in f){
    const msg = rules[key](f[key].value.trim());
    $("e-" + key).textContent = msg;
    f[key].classList.toggle("bad", msg !== "");
    if(msg) ok = false;
  }
  if(!ok){ $("form-status").textContent = ""; return; }
  const body = encodeURIComponent(f.message.value + "\n\nFrom: " + f.name.value + " (" + f.email.value + ")");
  window.location.href = "mailto:your.email@example.com?subject=" + encodeURIComponent(f.subject.value) + "&body=" + body;
  $("form-status").textContent = "Your email app should open with the message ready to send.";
});

/* ---- Scroll reveal ---- */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(en => { if(en.isIntersecting){ en.target.classList.add("show"); observer.unobserve(en.target); } });
}, {threshold:.1});
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

$("year").textContent = new Date().getFullYear();
onScroll();
