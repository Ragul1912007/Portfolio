// Add your profile URLs here; they update every LinkedIn and GitHub button.
const LINKS = { linkedin: "", github: "" };
// Replace with real projects. Empty github/demo values show a "coming soon" note.
const PROJECTS = [1, 2, 3].map(n => ({ title: `Project ${n} (placeholder)`, text: "Project description to be added.", stack: "Technology stack to be added", image: "", github: "", demo: "" }));

const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
document.documentElement.classList.add("js");

$("#work").innerHTML = PROJECTS.map(p => `<article class="card">
<div class="shot">${p.image ? `<img src="${p.image}" alt="${p.title} preview" width="100%" loading="lazy">` : "Preview image placeholder"}</div>
<h3>${p.title}</h3><p>${p.text}</p><p><small>${p.stack}</small></p>
<div class="row"><a class="btn" href="${p.github || "#"}">GitHub</a><a class="btn ghost" href="${p.demo || "#"}">Live Demo</a></div></article>`).join("");

$$("[data-link]").forEach(a => { const url = LINKS[a.dataset.link]; if (url) { a.href = url; a.target = "_blank"; a.rel = "noopener"; } });

let timer;
document.addEventListener("click", e => {
  if (!e.target.closest('a[href="#"]')) return;
  e.preventDefault();
  const t = $("#toast"); t.textContent = "This link will be added soon."; t.style.display = "block";
  clearTimeout(timer); timer = setTimeout(() => t.style.display = "none", 2500);
});

const menu = $("#menu"), nav = $("nav");
menu.onclick = () => menu.setAttribute("aria-expanded", nav.classList.toggle("open"));
nav.onclick = () => { nav.classList.remove("open"); menu.setAttribute("aria-expanded", false); };

const reveal = new IntersectionObserver(list => list.forEach(x => x.isIntersecting && x.target.classList.add("show")));
$$("section").forEach(s => reveal.observe(s));

function spy() {
  let id = "home";
  $$("section").forEach(s => { if (s.id !== "internship" && s.getBoundingClientRect().top < innerHeight * .4) id = s.id; });
  if (innerHeight + scrollY >= document.body.scrollHeight - 5) id = "contact";
  $$("nav a").forEach(a => a.classList.toggle("on", a.hash === "#" + id));
}
addEventListener("scroll", spy, { passive: true }); spy();

if (matchMedia("(pointer:fine)").matches) addEventListener("pointermove", e => $("#glow").style.translate = `${e.clientX}px ${e.clientY}px`);

const form = $("form"), status = $("#status");
form.onsubmit = async e => {
  e.preventDefault();
  const button = form.querySelector("button"); button.disabled = true; status.textContent = "Sending…";
  try {
    const r = await fetch(form.action.replace(".co/", ".co/ajax/"), { method: "POST", headers: { Accept: "application/json" }, body: new FormData(form) });
    const data = await r.json();
    if (!r.ok || String(data.success) !== "true") throw new Error();
    status.textContent = "Message sent. Thank you!"; form.reset();
  } catch { status.textContent = "Message not sent. Please email ragulr.it25@ifet.ac.in instead."; }
  button.disabled = false;
};
