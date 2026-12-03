// Add repo/demo URLs here; a button with data-link="key" appears only when its URL is set.
const LINKS = {
  honeypot: "",   // e.g. "https://github.com/Parthbadgujar1/<honeypot-repo>"
  concrete: "",   // e.g. "https://github.com/Parthbadgujar1/<concrete-repo>"
  solarRepo: ""
};
document.querySelectorAll("[data-link]").forEach(a => {
  const u = LINKS[a.dataset.link];
  if (u) { a.href = u; a.hidden = false; }
});
// theme
const root = document.documentElement;
try { const t = localStorage.getItem("theme"); if (t) root.dataset.theme = t; } catch (e) {}
const tb = document.getElementById("theme");
if (tb) tb.onclick = () => {
  const n = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = n;
  try { localStorage.setItem("theme", n); } catch (e) {}
};
// mobile menu
const menu = document.getElementById("menu"), ul = document.querySelector("nav ul");
if (menu) { menu.onclick = () => ul.classList.toggle("open"); ul.onclick = () => ul.classList.remove("open"); }
// typing effect
const el = document.querySelector(".typed");
if (el) {
  const words = ["Machine Learning Engineer in the making", "Data Science student", "Full-stack builder", "Security-minded problem solver"];
  let w = 0, c = 0, del = false;
  (function tick() {
    const s = words[w];
    el.textContent = s.slice(0, c += del ? -1 : 1);
    if (!del && c === s.length) { del = true; return setTimeout(tick, 1400); }
    if (del && c === 0) { del = false; w = (w + 1) % words.length; }
    setTimeout(tick, del ? 35 : 70);
  })();
}
// reveal + counters
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add("in");
  e.target.querySelectorAll("[data-n]").forEach(n => {
    const to = +n.dataset.n, dec = n.dataset.d | 0; let v = 0;
    const st = setInterval(() => { v += to / 40; if (v >= to) { v = to; clearInterval(st); } n.textContent = v.toFixed(dec); }, 30);
  });
  io.unobserve(e.target);
}), { threshold: .15 });
document.querySelectorAll(".rv").forEach(x => io.observe(x));
// project filters
document.querySelectorAll(".filters .btn").forEach(b => b.onclick = () => {
  document.querySelectorAll(".filters .btn").forEach(x => x.classList.remove("on"));
  b.classList.add("on");
  document.querySelectorAll("#projects .card[data-t]").forEach(c => {
    c.style.display = b.dataset.f === "all" || c.dataset.t.includes(b.dataset.f) ? "" : "none";
  });
});
// active nav link
const secs = [...document.querySelectorAll("section[id]")], links = [...document.querySelectorAll("nav ul a")];
addEventListener("scroll", () => {
  const y = scrollY + 120;
  const cur = secs.filter(s => s.offsetTop <= y).pop();
  links.forEach(a => a.classList.toggle("on", cur && a.getAttribute("href") === "#" + cur.id));
});

// hackathon cards: click / Enter toggles details (hover works on desktop via CSS)
document.querySelectorAll(".hk").forEach(c => {
  const t = () => { const o = c.classList.toggle("open"); c.setAttribute("aria-expanded", o); };
  c.addEventListener("click", e => { if (e.target.closest("a")) return; t(); });
  c.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); t(); } });
});
