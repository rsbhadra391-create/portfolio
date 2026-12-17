/* ===== EDIT YOUR CONTENT HERE ===== */

// Delete any skill you have not learned. Format: "Name:Level"
const skills = {
  "Programming": ["C:Beginner", "Python:Beginner", "Java:Learning", "JavaScript:Learning"],
  "Web development": ["HTML:Beginner", "CSS:Beginner", "JavaScript:Learning"],
  "CS fundamentals": ["Data Structures and Algorithms:Learning", "OOP:Learning", "DBMS:Learning", "Computer Networks:Learning", "Operating Systems:Learning"],
  "Tools": ["Git and GitHub:Beginner", "VS Code:Beginner", "MySQL:Learning", "Linux basics:Learning"]
};

// [category, title, description, year, link, proof image path]  (leave link/image "" if none)
const achievements = [
  ["Academic", "[Sample] Semester result", "Your SGPA, subject topper or department award.", "[Year]", "", ""],
  ["Programming", "[Sample] Coding challenges", "Problems solved or a contest you joined, e.g. on HackerRank.", "[Year]", "", ""],
  ["Project", "[Sample] First project", "Portfolio, calculator, student system or database app you built.", "[Year]", "", ""],
  ["Technical Events", "[Sample] Hackathon or paper", "Event name, your role and what you presented.", "[Year]", "", ""],
  ["Learning", "[Sample] Online course", "NPTEL or other course, or a new language you learned.", "[Year]", "", ""],
  ["Leadership", "[Sample] Volunteering", "Event, coding club or peer-learning session you supported.", "[Year]", "", ""]
];

// [title, description, technologies, GitHub link, live demo link]
const projects = [
  ["Personal Portfolio", "A website showing my learning journey.", "HTML, CSS, JavaScript", "", ""],
  ["Simple Calculator", "Basic arithmetic in the browser.", "HTML, CSS, JavaScript", "", ""],
  ["Student Record System", "Add, search and update student records.", "Python", "", ""],
  ["To-Do List", "Add and complete daily tasks.", "JavaScript", "", ""],
  ["Library Management", "Track books and borrowers.", "Python, MySQL", "", ""],
  ["Number Guessing Game", "Guess a random number with hints.", "Python", "", ""],
  ["Tic-Tac-Toe", "A two-player game.", "HTML, CSS, JavaScript", "", ""]
];

// [title, organisation, date, certificate image path]
const certificates = ["Programming", "Python", "Web development", "Database", "Technical workshop", "Online course"]
  .map(name => [`[Sample] ${name} certificate`, "[Organisation]", "[Date]", ""]);

// [activity, details]
const activities = ["College workshop", "Technical seminar", "Coding bootcamp", "Hackathon", "Department activity", "Tech fest", "Volunteering", "Peer-learning session"]
  .map(name => [name, "[Date] Event name and what you did or learned."]);

/* ===== CODE ===== */
const $ = selector => document.querySelector(selector);
document.documentElement.classList.add("js");

// Creates a placeholder picture as an SVG
const placeholder = text => "data:image/svg+xml," + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="220"><rect width="100%" height="100%" fill="#FFFFFF"/><text x="50%" y="50%" text-anchor="middle" font-family="sans-serif" font-size="20" fill="#111111">${text}</text></svg>`);
document.querySelectorAll("[data-ph]").forEach(img => img.src = placeholder(img.dataset.ph));

// A link if we have one, otherwise a button that explains what to add
const linkOr = (url, label) => url
  ? `<a href="${url}" target="_blank" rel="noopener">${label}</a>`
  : `<button class="x" data-missing="${label}">${label}</button>`;

$("#skillList").innerHTML = Object.entries(skills).map(([group, list]) =>
  `<article class="card"><h3>${group}</h3>${list.map(item => {
    const [name, level] = item.split(":");
    return `<p>${name} (${level})</p>`;
  }).join("")}</article>`).join("");

function showAchievements(filter) {
  $("#achievementList").innerHTML = achievements
    .filter(a => filter === "All" || a[0] === filter)
    .map(([category, title, text, year, link, image]) => `<article class="card">
      <img src="${image || placeholder("Proof image")}" alt="Proof for ${title}">
      <h3>${title}</h3><p>${text}</p><p>${category}, ${year}</p>${linkOr(link, "View link")}</article>`).join("");
}
showAchievements("All");

["All", ...achievements.map(a => a[0])].forEach((name, index) => {
  const button = document.createElement("button");
  button.className = "btn ghost" + (index === 0 ? " active" : "");
  button.textContent = name;
  button.onclick = () => {
    document.querySelectorAll("#filters .btn").forEach(b => b.classList.remove("active"));
    button.classList.add("active");
    showAchievements(name);
  };
  $("#filters").append(button);
});

$("#projectList").innerHTML = projects.map(([title, text, tech, git, demo]) => `<article class="card">
  <img src="${placeholder(title)}" alt="Preview of ${title}">
  <h3>${title}</h3><p>${text}</p><p>${tech}</p>
  <div class="row">${linkOr(git, "GitHub")}${linkOr(demo, "Live Demo")}</div></article>`).join("");

$("#certList").innerHTML = certificates.map(([title, org, date], i) => `<article class="card">
  <h3>${title}</h3><p>${org}<br>${date}</p><button class="btn" data-cert="${i}">View Certificate</button></article>`).join("");

$("#activityList").innerHTML = activities.map(([name, details]) => `<li><h3>${name}</h3><p>${details}</p></li>`).join("");

// Clicks on certificate and missing-link buttons
document.addEventListener("click", event => {
  const { cert, missing } = event.target.dataset;
  if (missing) alert(`Add your "${missing}" address in js/script.js`);
  if (cert) {
    const [title, , , image] = certificates[cert];
    $("#previewTitle").textContent = title;
    $("#previewImg").src = image || placeholder("Certificate image");
    $("#previewImg").alt = title;
    $("#preview").showModal();
  }
});

// Mobile menu
function setMenu(open) {
  $("#menu").classList.toggle("open", open);
  $("#menuBtn").setAttribute("aria-expanded", open);
}
$("#menuBtn").onclick = () => setMenu(!$("#menu").classList.contains("open"));
$("#menu").onclick = () => setMenu(false);

// Dark / light mode
$("#themeBtn").onclick = () => document.body.classList.toggle("light");

// Reveal on scroll
const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) entry.target.classList.add("visible");
}), { threshold: 0.05 });
document.querySelectorAll(".reveal").forEach(section => observer.observe(section));

// Active nav link and back-to-top button
function onScroll() {
  let current = "home";
  document.querySelectorAll("main section").forEach(s => {
    if (s.getBoundingClientRect().top < 150) current = s.id;
  });
  document.querySelectorAll("#menu a").forEach(a => a.classList.toggle("active", a.hash === "#" + current));
  $("#topBtn").classList.toggle("show", window.scrollY > 500);
}
window.addEventListener("scroll", onScroll);
onScroll();

// Typing animation
const words = ["learning to code", "building projects", "solving problems"];
let word = 0, letter = 0, step = 1;
function type() {
  letter += step;
  $("#typing").textContent = words[word].slice(0, letter);
  let delay = step > 0 ? 100 : 50;
  if (letter === words[word].length) { step = -1; delay = 1500; }
  if (letter === 0) { step = 1; word = (word + 1) % words.length; }
  setTimeout(type, delay);
}
type();

// Contact form: validates, then opens the visitor's email app (no server)
$("#form").onsubmit = event => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.target));
  const status = $("#status");
  if (Object.values(data).some(value => !value.trim())) return status.textContent = "Please fill in every field.";
  if (!/^\S+@\S+\.\S+$/.test(data.email)) return status.textContent = "Please enter a valid email address.";
  status.textContent = "Your email app should open. Press Send there to deliver the message.";
  location.href = `mailto:you@example.com?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(data.message + "\n\nFrom: " + data.name + " (" + data.email + ")")}`;
};

// Jellyfish rising from the bottom to the top
const tentacles = [34, 46, 58, 70, 82].map(x =>
  `<path d="M${x} 62q-12 18 0 36t0 36q-10 16 2 32"/>`).join("");
const jellyfish = `<defs><radialGradient id="glow" cx="50%" cy="35%" r="70%">
    <stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".5" stop-color="#d7a8ff" stop-opacity=".6"/><stop offset="1" stop-color="#8a4fd0" stop-opacity=".35"/></radialGradient></defs>
  <g fill="none" stroke="#b88ae8" stroke-width="1.5" stroke-linecap="round" class="tail">${tentacles}</g>
  <path d="M46 62q-14 22 2 40t-4 40M68 62q14 20-2 40t6 34" fill="none" stroke="#dcb8ff" stroke-width="6" stroke-linecap="round" opacity=".5" class="tail"/>
  <g class="bell"><path d="M12 62C12 0 108 0 108 62q-8-8-16 0t-16 0-16 0-16 0-16 0-16 0z" fill="url(#glow)" stroke="#e6ccff"/>
  <path d="M36 48q4-24 24-28M84 48q-4-24-24-28" fill="none" stroke="#fff" stroke-opacity=".5"/></g>`;
// [left %, size in px, seconds to reach the top, start delay]
[[4,100,24,6], [86,120,30,18]].forEach(([left, size, time, delay]) =>
  document.body.insertAdjacentHTML("beforeend",
    `<svg class="jelly" aria-hidden="true" viewBox="0 0 120 180" style="left:${left}%;width:${size}px;animation-duration:${time}s;animation-delay:-${delay}s">${jellyfish}</svg>`));
