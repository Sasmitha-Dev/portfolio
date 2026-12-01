/* ===== EDIT ME ===== */
const CONFIG = {
  email: "sasmithakalpa1@gmail.com",      // where order requests are sent
  whatsapp: "94787770406"                 // country code + number, no "+" or spaces
};

// Replace these sample projects with your own.
// img: path to your image (e.g. "assets/images/poster-1.png"). Leave "" to show a gradient placeholder.
const PROJECTS = [
  { title: "Study in Korea — Scholarship Flyer", category: "Graphic Design", img: "assets/images/flyer-1.png", desc: "Clean, high-converting recruitment flyer for a Korean March intake campaign featuring national motifs, clear eligibility cues, and strong visual hierarchy.", colors: ["#7c5cff", "#ff4d8d"] },
  { title: "Korea Higher Education — Campaign Flyer", category: "Graphic Design", img: "assets/images/flyer-2.png", desc: "Bold Sinhala promotional flyer targeting Sri Lankan students for bachelor's, master's, and PhD pathways in Korea with 100% scholarship messaging.", colors: ["#ff4d8d", "#f59e0b"] },
  { title: "Next Stop Korea — University Leaflet", category: "Graphic Design", img: "assets/images/leaflet-1.png", desc: "Travel-themed promotional leaflet framing a Korean palace through an aircraft window to highlight a 4-year Kosin University 100% scholarship program.", colors: ["#22d3ee", "#7c5cff"] },
  { title: "BMICH Study Seminar — Event Leaflet", category: "Graphic Design", img: "assets/images/leaflet-2.png", desc: "Bilingual event marketing leaflet for a Colombo BMICH education seminar, pairing cultural photography with scroll-style event schedule callouts.", colors: ["#ec4899", "#22d3ee"] },
  { title: "Kosin University Open Day — Poster", category: "Graphic Design", img: "assets/images/poster-1.png", desc: "Dynamic event announcement poster combining Korean architectural artwork, structured session badges, and clear counselling call-to-action blocks.", colors: ["#3b82f6", "#f59e0b"] },
  { title: "Visa Financial Support — Campaign Poster", category: "Graphic Design", img: "assets/images/poster-2.png", desc: "High-impact commercial poster for international visa financial services, featuring metallic display typography, world landmarks, and scannable checklists.", colors: ["#ef4444", "#f59e0b"] },
  { title: "Overseas Garment Recruitment — Poster", category: "Graphic Design", img: "assets/images/poster-3.png", desc: "Structured Sinhala recruitment poster for Russian apparel roles, clearly presenting salary ranges, age criteria, and accommodation benefits.", colors: ["#1e3a8a", "#ef4444"] },
  { title: "Commercial Advertisement Reel", category: "Video Editing", img: "", video: "assets/images/advertisement-reel.mp4", desc: "Fast-paced 54-second promotional advertisement reel built for social retention with rhythmic transitions, clean motion pacing, and crisp visual storytelling.", colors: ["#0ea5e9", "#22d3ee"] },
  { title: "Cinematic Storytelling Edit", category: "Video Editing", img: "https://i.ytimg.com/vi/QtGUPZP_30Y/mqdefault.jpg", url: "https://www.youtube.com/watch?v=QtGUPZP_30Y", cta: "Watch on YouTube", desc: "Mood-driven cinematic video edit featuring film-style colour grading, seamless pacing, and immersive sound design.", colors: ["#1e293b", "#7c5cff"] },
  { title: "GMV Commerce Day — Final Video", category: "Video Editing", img: "", video: "assets/images/GMV ELTORA Final 2.0.mov", desc: "High-energy Commerce Day promotional edit combining 3D motion shots, smooth camera transitions, and crisp 60fps visual pacing for GMV Eltora.", colors: ["#0ea5e9", "#7c5cff"] },
  { title: "Creative Portfolio — Web UI/UX", category: "UI/UX Design", img: "assets/images/Portfolio-website-1.png", desc: "Dark-mode creative portfolio web design and front-end build featuring floating skill cards, glassmorphic badges, and responsive layout architecture.", colors: ["#a855f7", "#ff4d8d"] },
  { title: "Style Villa — Web & UI/UX Design", category: "UI/UX Design", img: "", preview: "https://sasmitha-dev.github.io/style-villa/index.html", url: "https://sasmitha-dev.github.io/style-villa/index.html", cta: "Visit Live Website", label: "Style Villa", desc: "Responsive fashion and lifestyle web experience crafted from concept to code with refined visual hierarchy, clean components, and smooth user flows.", colors: ["#34d399", "#22d3ee"] }
];
/* ==================== */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
const reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;
const root = document.documentElement, body = document.body;

/* ---------- Page transition (works across the separate .html pages) ---------- */
const PAGE_NAMES = { "home.html": "Home", "about.html": "About", "services.html": "Services", "projects.html": "Projects", "contact.html": "Contact" };
const here = location.pathname.split("/").pop() || "home.html";
let leaving = false;

document.addEventListener("click", e => {
  const a = e.target.closest("a[href]");
  if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target === "_blank") return;
  const url = new URL(a.href, location.href);
  const file = url.pathname.split("/").pop();
  if (url.protocol !== location.protocol || !(file in PAGE_NAMES) || file === here) return;
  e.preventDefault();
  if (leaving) return;
  if (reduce) { location.href = a.href; return; }
  leaving = true;
  const x = e.clientX || innerWidth / 2, y = e.clientY || 60;
  $(".transit").style.setProperty("--cx", x + "px"); $(".transit").style.setProperty("--cy", y + "px");
  $("#t-name").textContent = PAGE_NAMES[file];
  try { sessionStorage.setItem("sk-arrive", JSON.stringify({ x, y, name: PAGE_NAMES[file] })); } catch (err) {}
  body.classList.add("in");                         // circle grows from the click point
  setTimeout(() => { location.href = a.href; }, 1000);
});
addEventListener("pageshow", e => { if (e.persisted) { body.classList.remove("in", "out"); leaving = false; } });

function runCounters() {
  $$("[data-count]").forEach(el => {
    const end = +el.dataset.count, suf = el.dataset.suffix || "", t0 = performance.now();
    (function tick(now) {
      const p = Math.min((now - t0) / 1400, 1);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + (p === 1 ? suf : "");
      if (p < 1) requestAnimationFrame(tick);
    })(t0);
  });
}
const start = () => { body.classList.add("ready"); runCounters(); };

let arrive = null;
try { arrive = JSON.parse(sessionStorage.getItem("sk-arrive")); sessionStorage.removeItem("sk-arrive"); } catch (err) {}
const loader = $(".loader");
if (arrive && !reduce) {                            // arriving from another page: shutter lifts away
  $(".transit").style.setProperty("--cx", arrive.x + "px"); $(".transit").style.setProperty("--cy", arrive.y + "px");
  $("#t-name").textContent = arrive.name;
  requestAnimationFrame(() => {
    body.classList.add("in", "out"); root.classList.remove("arriving"); start();
    setTimeout(() => body.classList.remove("in", "out"), 1100);
  });
} else if (loader && !root.classList.contains("seen") && !reduce) {   // first visit: intro counter
  try { sessionStorage.setItem("sk-seen", "1"); } catch (err) {}
  const pct = $("#pct"), bar = $("#bar"), t0 = performance.now();
  (function f(n) {
    const p = Math.min((n - t0) / 1300, 1);
    pct.textContent = Math.round(p * 100); bar.style.width = p * 100 + "%";
    if (p < 1) requestAnimationFrame(f); else { start(); loader.classList.add("done"); }
  })(t0);
} else { root.classList.remove("arriving"); if (loader) loader.remove(); start(); }

/* ---------- Split headline letters ---------- */
function split(el) {
  let n = 0;
  (function walk(node) {
    [...node.childNodes].forEach(ch => {
      if (ch.nodeType === 3) {
        const f = document.createDocumentFragment();
        ch.textContent.split(/(\s+)/).forEach(part => {
          if (!part.trim()) return f.append(part);
          const w = document.createElement("span"); w.className = "w";
          [...part].forEach(c => { const s = document.createElement("span"); s.className = "ch"; s.style.setProperty("--i", n++); s.textContent = c; w.append(s); });
          f.append(w);
        });
        ch.replaceWith(f);
      } else if (ch.nodeType === 1 && ch.tagName !== "BR") walk(ch);
    });
  })(el);
  el.classList.add("splitted");
}
$$(".hero h1, .title").forEach(split);
$$(".marquee > div").forEach(m => m.innerHTML = m.innerHTML.repeat(2));

/* ---------- Nav link text scramble ---------- */
const chars = "!<>-_/[]{}=+*^?#";
$$("#menu a").forEach(a => {
  const t = a.textContent;
  a.addEventListener("mouseenter", () => {
    let n = 0; clearInterval(a._t);
    a._t = setInterval(() => {
      a.textContent = [...t].map((c, i) => i < n ? c : chars[Math.random() * chars.length | 0]).join("");
      if (n++ >= t.length) { clearInterval(a._t); a.textContent = t; }
    }, 35);
  });
});

/* ---------- Typed text (home) ---------- */
const words = ["Graphic Design", "Video Edits", "UI/UX Design"];
let w = 0, c = 0, del = false;
(function type() {
  const el = $("#typed"); if (!el) return;
  const word = words[w];
  el.textContent = word.slice(0, c += del ? -1 : 1);
  let t = del ? 45 : 90;
  if (!del && c === word.length) { del = true; t = 1400; }
  else if (del && c === 0) { del = false; w = (w + 1) % words.length; t = 300; }
  setTimeout(type, t);
})();

/* ---------- Custom cursor: dot + lagging ring ---------- */
if (fine) {
  const dot = $(".cursor-dot"), ring = $(".cursor-ring");
  let mx = 0, my = 0, rx = 0, ry = 0, lastTrail = 0;
  addEventListener("mousemove", e => {
    mx = e.clientX; my = e.clientY;
    body.classList.add("has-cursor");
    dot.style.transform = `translate(${mx}px,${my}px)`;
    const now = performance.now();
    if (now - lastTrail > 45) {
      lastTrail = now;
      const s = document.createElement("i");
      s.className = "trail"; s.style.left = mx - 3 + "px"; s.style.top = my - 3 + "px";
      body.appendChild(s); setTimeout(() => s.remove(), 700);
    }
  });
  (function loop() {
    rx += (mx - rx) * .15; ry += (my - ry) * .15;
    ring.style.transform = `translate(${rx}px,${ry}px)`;
    requestAnimationFrame(loop);
  })();
  document.addEventListener("mouseover", e => {
    body.classList.toggle("hovering", !!e.target.closest("a,button,.proj,input,select,textarea"));
    body.classList.toggle("view", !!e.target.closest(".proj"));
  });
  addEventListener("mousedown", () => body.classList.add("pressed"));
  addEventListener("mouseup", () => body.classList.remove("pressed"));
  document.addEventListener("mouseleave", () => body.classList.remove("has-cursor"));
}

/* ---------- Card tilt, magnetic buttons ---------- */
document.addEventListener("mousemove", e => {
  const card = e.target.closest(".tilt");
  if (card) {
    const r = card.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    card.style.transform = `perspective(800px) rotateX(${(y / r.height - .5) * -10}deg) rotateY(${(x / r.width - .5) * 10}deg)`;
  }
  const m = e.target.closest(".magnetic");
  if (m) {
    const r = m.getBoundingClientRect();
    m.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .25}px,${(e.clientY - r.top - r.height / 2) * .35}px)`;
  }
});
document.addEventListener("mouseout", e => {
  const el = e.target.closest(".tilt, .magnetic");
  if (el && !el.contains(e.relatedTarget)) el.style.transform = "";
});

/* ---------- Home: headline letters react to the cursor ---------- */
const h1 = $(".hero h1");
if (h1) {
  h1.addEventListener("animationend", e => { if (e.target.classList.contains("ch")) e.target.parentElement.classList.add("free"); });
  h1.addEventListener("mousemove", e => $$(".ch", h1).forEach(c => {
    const r = c.getBoundingClientRect(), d = Math.hypot(e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2), k = Math.max(0, 1 - d / 130);
    c.style.translate = `0 ${-k * 12}px`; c.style.scale = 1 + k * .3; c.style.color = k > .45 ? "var(--b)" : "";
  }));
  h1.addEventListener("mouseleave", () => $$(".ch", h1).forEach(c => { c.style.translate = c.style.scale = c.style.color = ""; }));
}

/* ---------- Scroll reveals ---------- */
const io = new IntersectionObserver(es => es.forEach(en => en.isIntersecting && en.target.classList.add("in-view")), { threshold: .15 });
$$(".rv").forEach(el => io.observe(el));

/* ---------- Dark / light theme switch ---------- */
$("#theme").addEventListener("click", () => {
  const next = root.dataset.theme === "light" ? "dark" : "light";
  root.classList.add("theming"); root.dataset.theme = next;
  try { localStorage.setItem("theme", next); } catch (e) {}
  setTimeout(() => root.classList.remove("theming"), 600);
});

/* ---------- Hero parallax ---------- */
addEventListener("mousemove", e => {
  const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
  $$("[data-depth]").forEach(el => el.style.translate = `${x * el.dataset.depth}px ${y * el.dataset.depth}px`);
});

/* ---------- Particle network that reacts to the mouse ---------- */
(function () {
  if (reduce) return;
  const cv = $("#net"), x = cv.getContext("2d"), m = { x: -999, y: -999 };
  let W, H, P = [];
  const size = () => {
    W = cv.width = innerWidth; H = cv.height = innerHeight;
    P = Array.from({ length: Math.min(90, W * H / 16000 | 0) }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .4, vy: (Math.random() - .5) * .4 }));
  };
  size(); addEventListener("resize", size);
  addEventListener("mousemove", e => { m.x = e.clientX; m.y = e.clientY; });
  (function draw() {
    x.clearRect(0, 0, W, H);
    const L = root.dataset.theme === "light", rc = L ? "14,116,144" : "34,211,238";
    P.forEach((p, i) => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1;
      const dx = p.x - m.x, dy = p.y - m.y, d = Math.hypot(dx, dy);
      if (d < 140 && d > 0) { p.x += dx / d * 1.8; p.y += dy / d * 1.8; }
      x.fillStyle = L ? "rgba(20,21,42,.55)" : "rgba(236,235,246,.6)"; x.fillRect(p.x - 1, p.y - 1, 2, 2);
      for (let k = i + 1; k < P.length; k++) {
        const q = P[k], l = Math.hypot(p.x - q.x, p.y - q.y);
        if (l < 120) { x.strokeStyle = `rgba(124,92,255,${(1 - l / 120) * .5})`; x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(q.x, q.y); x.stroke(); }
      }
      if (d < 180) { x.strokeStyle = `rgba(${rc},${(1 - d / 180) * .6})`; x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(m.x, m.y); x.stroke(); }
    });
    requestAnimationFrame(draw);
  })();
})();

/* ---------- Projects (projects.html grid + home.html teaser) ---------- */
const bg = p => p.img ? `url('${p.img}'),linear-gradient(135deg,${p.colors[0]},${p.colors[1]})` : `linear-gradient(135deg,${p.colors[0]},${p.colors[1]})`;
const thumbMedia = p => {
  if (p.video) return `<video src="${encodeURI(p.video)}#t=0.5" muted loop playsinline preload="metadata" style="position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#000;display:block;pointer-events:none"></video>`;
  if (p.preview) return `<iframe src="${p.preview}" title="${p.title}" loading="lazy" tabindex="-1" style="position:absolute;top:0;left:0;width:400%;height:400%;transform:scale(0.25);transform-origin:0 0;border:0;pointer-events:none;background:#fff"></iframe>`;
  return p.img ? "" : (p.label || p.category.split(" ")[0]);
};
const cardHTML = (p, i) => {
  const isVid = p.category === "Video Editing";
  const thumbStyle = `position:relative;overflow:hidden;${isVid ? "aspect-ratio:16/9;background-color:#000;background-size:contain;background-repeat:no-repeat;" : ""}${p.video ? "" : `background-image:${bg(p)}`}`;
  return `
  <article class="card proj tilt" data-cat="${p.category}" data-i="${i}" tabindex="0">
    <div class="thumb" style="${thumbStyle}">${thumbMedia(p)}</div>
    <div class="info"><span class="tag">${p.category}</span><h3>${p.title}</h3><p>${p.desc}</p></div>
  </article>`;
};
const grid = $("#grid"), teaser = $("#teaser"), filters = $("#filters");
if (grid) {
  grid.innerHTML = PROJECTS.map(cardHTML).join("");
  const cats = ["All", ...new Set(PROJECTS.map(p => p.category))];
  filters.innerHTML = cats.map((c, i) => `<button class="${i ? "" : "on"}">${c}</button>`).join("");
  filters.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    $$("button", filters).forEach(x => x.classList.toggle("on", x === b));
    $$(".proj").forEach(p => p.classList.toggle("hide", b.textContent !== "All" && p.dataset.cat !== b.textContent));
  });
}
if (teaser) {                                        // one project per category first, then fill up to 3
  const pick = [];
  PROJECTS.forEach((p, i) => { if (pick.length < 3 && !pick.some(k => PROJECTS[k].category === p.category)) pick.push(i); });
  PROJECTS.forEach((p, i) => { if (pick.length < 3 && !pick.includes(i)) pick.push(i); });
  teaser.innerHTML = pick.map(i => cardHTML(PROJECTS[i], i)).join("");
}
$$(".page").forEach(p => $$(".card, .stats div", p).forEach((el, i) => el.style.setProperty("--n", i)));
document.addEventListener("mouseover", e => { const v = e.target.closest(".proj")?.querySelector(".thumb video"); if (v) v.play().catch(() => {}); });
document.addEventListener("mouseout", e => { const c = e.target.closest(".proj"); if (c && !c.contains(e.relatedTarget)) { const v = c.querySelector(".thumb video"); if (v) v.pause(); } });

const modal = $("#modal");
if (modal) {
  const box = $(".box", modal), shot = $("#m-shot"), orderBtn = $("#m-order");
  box.style.maxHeight = "90vh"; box.style.overflowY = "auto";
  const open = card => {
    const p = PROJECTS[card.dataset.i];
    shot.innerHTML = "";
    if (p.video) {
      shot.style.cssText = "position:relative;overflow:hidden;width:100%;aspect-ratio:16/9;max-height:46vh;background:#000";
      shot.innerHTML = `<video src="${encodeURI(p.video)}" controls autoplay playsinline style="width:100%;height:100%;max-height:46vh;object-fit:contain;border-radius:14px;display:block"></video>`;
    } else if (p.preview) {
      shot.style.cssText = `position:relative;overflow:hidden;height:min(320px,45vh);aspect-ratio:auto;background-image:${bg(p)}`;
      shot.innerHTML = `<iframe src="${p.preview}" title="${p.title}" style="position:absolute;top:0;left:0;width:250%;height:250%;transform:scale(0.4);transform-origin:0 0;border:0;background:#fff"></iframe>`;
    } else {
      const isVid = p.category === "Video Editing";
      shot.style.cssText = `background-image:${bg(p)};max-height:46vh;${isVid ? "aspect-ratio:16/9;background-color:#000;" : ""}${p.img && (!p.url || isVid) ? "background-size:contain;background-repeat:no-repeat" : ""}`;
      if (!p.img) shot.textContent = p.label || p.category;
    }
    $("#m-title").textContent = p.title; $("#m-desc").textContent = p.desc;
    orderBtn.href = "contact.html?service=" + encodeURIComponent(p.category);
    let ext = $("#m-link");
    if (p.url) {
      if (!ext) {
        ext = document.createElement("a");
        ext.id = "m-link"; ext.className = "btn small ghost"; ext.target = "_blank"; ext.rel = "noopener";
        ext.style.cssText = "margin-left:10px;margin-top:8px";
        orderBtn.after(ext);
      }
      ext.href = p.url;
      ext.textContent = p.cta || "View Project";
    } else if (ext) ext.remove();
    modal.classList.add("show");
  };
  const close = () => { modal.classList.remove("show"); shot.innerHTML = ""; };
  document.addEventListener("click", e => { const c = e.target.closest(".proj"); if (c) open(c); });
  document.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.classList.contains("proj")) open(e.target); });
  modal.addEventListener("click", e => { if (e.target === modal || e.target.closest("#close")) close(); });
  addEventListener("keydown", e => e.key === "Escape" && close());
}

/* ---------- Contact page ---------- */
if ($("#form")) {
  const svc = new URLSearchParams(location.search).get("service");   // from "Quick order" links
  if (svc) $("#service").value = svc;
  $("#c-mail").innerHTML = `Email: <a href="mailto:${CONFIG.email}" class="link">${CONFIG.email}</a>`;
  $("#c-wa").innerHTML = `WhatsApp: <a href="https://wa.me/${CONFIG.whatsapp}" target="_blank" rel="noopener" class="link">+${CONFIG.whatsapp}</a>`;
  $("#form").addEventListener("submit", e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target));
    const msg = `Service: ${d.service}\nName: ${d.name}\nWhatsApp: ${d.phone}\nEmail: ${d.email}\n\n${d.notes}`;
    location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent("New order: " + d.service)}&body=${encodeURIComponent(msg)}`;
    $("#note").textContent = "Your email app should open with the request ready to send.";
    e.target.reset();
  });
}
