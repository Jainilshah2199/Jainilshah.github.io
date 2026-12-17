/* =========================================================
   Jainil Shah – Portfolio script (used by every page)
   ========================================================= */

/* ---------- EDIT: visitor statistics (Umami) ----------
   1. Create a free account at https://cloud.umami.is
   2. Add the website "jainilshah.github.io"
   3. Copy the "Website ID" and paste it between the quotes below.
   Leave it empty to switch statistics off. */
const UMAMI_WEBSITE_ID = "99e9c4ef-c09e-454c-b099-9eb41b76a570";

if (UMAMI_WEBSITE_ID) {
  const s = document.createElement("script");
  s.defer = true;
  s.src = "https://cloud.umami.is/script.js";
  s.dataset.websiteId = UMAMI_WEBSITE_ID;
  document.head.appendChild(s);
}

/* ---------- Language switch (English / Deutsch) ---------- */
function setLang(lang) {
  document.documentElement.lang = lang;
  try { localStorage.setItem("lang", lang); } catch (e) {}
  document.querySelectorAll(".lang button").forEach(b =>
    b.setAttribute("aria-pressed", b.dataset.set === lang));
  const t = document.querySelector('meta[name="title-' + lang + '"]');
  if (t) document.title = t.content;
  startRoles();
}
document.querySelectorAll(".lang button").forEach(b =>
  b.addEventListener("click", () => setLang(b.dataset.set)));

/* ---------- Mobile menu ---------- */
const menuBtn = document.querySelector(".menu-btn");
const menu = document.getElementById("menu");
if (menuBtn && menu) {
  menuBtn.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
  });
}

/* ---------- Rotating job titles on the home page ----------
   EDIT: change the titles in the data-roles-en / data-roles-de attributes in index.html */
let roleTimer;
function startRoles() {
  const el = document.getElementById("role");
  if (!el) return;
  clearInterval(roleTimer);
  const lang = document.documentElement.lang;
  const roles = (el.dataset["roles" + (lang === "de" ? "De" : "En")] || "").split("|");
  let i = 0;
  el.textContent = roles[0];
  el.style.opacity = 1;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || roles.length < 2) return;
  roleTimer = setInterval(() => {
    el.style.opacity = 0;
    setTimeout(() => { i = (i + 1) % roles.length; el.textContent = roles[i]; el.style.opacity = 1; }, 350);
  }, 2800);
}

/* ---------- Control chart on the home page ---------- */
(function drawChart() {
  const trace = document.getElementById("trace");
  const g = document.getElementById("pts");
  if (!trace || !g) return;
  const vals = [12,-18,25,6,-30,14,-8,33,-22,4,19,-12,-36,10,27,-5,16,-24,8,-14,30,-2,-19,11];
  const x0 = 30, dx = 560 / (vals.length - 1), cl = 110;
  const pts = vals.map((v, k) => [x0 + k * dx, cl - v * 1.9]);
  trace.setAttribute("points", pts.map(p => p.join(",")).join(" "));
  trace.style.setProperty("--len", Math.ceil(trace.getTotalLength()));
  pts.forEach((p, k) => {
    const c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    c.setAttribute("cx", p[0]); c.setAttribute("cy", p[1]); c.setAttribute("r", 3.6);
    c.style.animationDelay = (0.3 + k * 2.2 / vals.length) + "s";
    g.appendChild(c);
  });
})();

/* ---------- Contact form (Formspree) ---------- */
const form = document.getElementById("contact-form");
if (form) {
  const status = document.getElementById("form-status");
  const say = (key, cls) => {
    const de = document.documentElement.lang === "de";
    const msg = {
      sending: de ? "Wird gesendet …" : "Sending …",
      ok: de ? "Danke! Ihre Nachricht ist angekommen. Ich melde mich so schnell wie möglich."
             : "Thank you! Your message has arrived. I will get back to you as soon as possible.",
      err: de ? "Die Nachricht konnte nicht gesendet werden. Bitte schreiben Sie mir direkt per E-Mail."
              : "The message could not be sent. Please email me directly instead."
    }[key];
    status.textContent = msg;
    status.className = "form-status " + (cls || "");
  };
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = new FormData(form);
    // Until a Formspree ID is added, open the visitor's email program instead.
    if (form.action.includes("YOUR_FORM_ID")) {
      const body = `${data.get("message")}\n\n${data.get("name")}\n${data.get("company") || ""}\n${data.get("email")}`;
      location.href = "mailto:jainilshah397@gmail.com?subject=" +
        encodeURIComponent("Portfolio: " + data.get("name")) + "&body=" + encodeURIComponent(body);
      return;
    }
    say("sending");
    try {
      const r = await fetch(form.action, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (r.ok) { form.reset(); say("ok", "ok"); } else { say("err", "err"); }
    } catch (err) { say("err", "err"); }
  });
}

/* ---------- Footer year and start-up ---------- */
document.querySelectorAll(".year").forEach(y => y.textContent = new Date().getFullYear());
setLang(document.documentElement.lang || "en");
