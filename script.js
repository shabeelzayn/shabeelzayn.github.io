/* =====================================================================
   SHABEEL P — PORTFOLIO INTERACTIONS & MOTION ENGINE
   All 19 verified individual Google Drive video links included
   ===================================================================== */

const CAPCUT_VIDEOS = [
  { group: "adcrox", title: "Adcrox Reel V4", tag: "FEATURED", size: "NEW EDIT", progress: 88, thumb: "assets/thumbs/cap_new_1.jpg", url: "https://drive.google.com/file/d/16sAbqh-WqWPxH3wU8r4-5EGdHwqtg8FS/view?usp=sharing" },
  { group: "adcrox", title: "Portfolio Reel V2", tag: "SHOWREEL", size: "NEW EDIT", progress: 92, thumb: "assets/thumbs/cap_new_2.jpg", url: "https://drive.google.com/file/d/1SvQF9ircphaUQ-U6Jp0Zwfe9MOT5sWGM/view?usp=drive_link" },
  { group: "adcrox", title: "Adcrox 1 Year", tag: "ANNIVERSARY", size: "489.5 MB", progress: 72, thumb: "assets/thumbs/cap_1.jpg", url: "https://drive.google.com/file/d/15TPnbSI4-U66dOVR4XiidI_LCyOgwbfj/view" },
  { group: "adcrox", title: "Anniversary Final", tag: "BRAND CUT", size: "97.2 MB", progress: 58, thumb: "assets/thumbs/cap_2.jpg", url: "https://drive.google.com/file/d/1dpKkpQCvDsVfHp5UclsdUFevrKlLRDWC/view" },
  { group: "adcrox", title: "Team Adcrox", tag: "CULTURE", size: "184.4 MB", progress: 84, thumb: "assets/thumbs/cap_3.jpg", url: "https://drive.google.com/file/d/1iM5Zi5V4FOtTxSb90ywcUfwDYbB7uGBT/view" },
  { group: "adcrox", title: "Day as an Intern", tag: "VLOG REEL", size: "90.4 MB", progress: 46, thumb: "assets/thumbs/cap_4.jpg", url: "https://drive.google.com/file/d/14doUEwDBh-N7WA0CFsbNvR5GodDdNJIy/view" },
  { group: "adcrox", title: "Internship Story", tag: "FEATURE", size: "192.5 MB", progress: 65, thumb: "assets/thumbs/cap_5.jpg", url: "https://drive.google.com/file/d/1nPiycYLhmpNdPd1ie7gG3bFv3yDfV33y/view" },
  { group: "scratchx", title: "ScratchX Reel 1", tag: "REEL 01", size: "26.9 MB", progress: 80, thumb: "assets/thumbs/cap_6.jpg", url: "https://drive.google.com/file/d/1S-ExaPyJfWqsrhgQSy_HrwEk0Q1G6Out/view" },
  { group: "scratchx", title: "ScratchX Reel 2", tag: "REEL 02", size: "48.3 MB", progress: 54, thumb: "assets/thumbs/cap_7.jpg", url: "https://drive.google.com/file/d/1L7IxCMDbC8aS2tCJYLnWP98lQ2WbqfE8/view" },
  { group: "scratchx", title: "ScratchX Reel 4", tag: "REEL 04", size: "21.1 MB", progress: 68, thumb: "assets/thumbs/cap_8.jpg", url: "https://drive.google.com/file/d/1DnGk8V0ooojThWCnUPUdtJJVJ-354Pgw/view" },
  { group: "scratchx", title: "ScratchX Reel 5", tag: "REEL 05", size: "41.8 MB", progress: 42, thumb: "assets/thumbs/cap_9.jpg", url: "https://drive.google.com/file/d/1qJgtUFmJ9ew7fuPYxnmrjoI7fm9i5d2v/view" },
  { group: "scratchx", title: "ScratchX Session", tag: "SESSION", size: "110.6 MB", progress: 76, thumb: "assets/thumbs/cap_10.jpg", url: "https://drive.google.com/file/d/1qHsSYP9txpbW-uR75A5pK1HTBWWtDGwI/view" }
];

const AI_VIDEOS = [
  { group: "flow", title: "AI Winter Ad (v1)", tool: "GOOGLE FLOW", tc: "#2563EB", tfg: "#FFFFFF", size: "70.4 MB", date: "28 Nov", thumb: "assets/thumbs/ai_1.jpg", url: "https://drive.google.com/file/d/1KxTujDWcFxryo-OfmN9JLs0braoaLlNG/view" },
  { group: "flow", title: "AI Winter Ad (v2)", tool: "GOOGLE FLOW", tc: "#2563EB", tfg: "#FFFFFF", size: "82.8 MB", date: "3 Dec", thumb: "assets/thumbs/ai_2.jpg", url: "https://drive.google.com/file/d/1DtKw_cU438-YkRz1hf-UuHM7-mK41eTl/view" },
  { group: "flow", title: "AI Ad With Caption", tool: "FLOW + CAPCUT", tc: "#D91E2A", tfg: "#FFFFFF", size: "69.7 MB", date: "4 Nov", thumb: "assets/thumbs/ai_3.jpg", url: "https://drive.google.com/file/d/1Z88M4l0AW-CjQN0SzNL6dczrs_p1K1Yg/view" },
  { group: "flow", title: "MSP Free Trial Class", tool: "META AD TEST", tc: "#10B981", tfg: "#0B0B0D", size: "73.5 MB", date: "2 Oct", thumb: "assets/thumbs/ai_4.jpg", url: "https://drive.google.com/file/d/1gnPS972W7FLPs3FaSCLAIW5lKHZbwptg/view" },
  { group: "special", title: "Campaign Reel 6 · W1", tool: "FULL AI CUT", tc: "#FAC72A", tfg: "#0B0B0D", size: "190.5 MB", date: "9 Oct", thumb: "assets/thumbs/ai_5.jpg", url: "https://drive.google.com/file/d/1fJ0ezSbGyqIpJPsIUeA8yeB7OOeoCflQ/view" },
  { group: "special", title: "Campaign Reel 6 · W2", tool: "FULL AI CUT", tc: "#FAC72A", tfg: "#0B0B0D", size: "97.8 MB", date: "3 Oct", thumb: "assets/thumbs/ai_6.jpg", url: "https://drive.google.com/file/d/1mREQ-vUWsfCgEmT0k_zBs9rPQhoBEd3X/view" },
  { group: "flow", title: "Campaign Reel 5 · W1", tool: "GOOGLE FLOW", tc: "#2563EB", tfg: "#FFFFFF", size: "62.1 MB", date: "9 Oct", thumb: "assets/thumbs/ai_7.jpg", url: "https://drive.google.com/file/d/1dnFczRq8AzBkYZDihOh9fEl26H_Rst-U/view" },
  { group: "special", title: "Reel AI Showcase", tool: "AI REEL", tc: "#14B8A6", tfg: "#0B0B0D", size: "48.3 MB", date: "16 Nov", thumb: "assets/thumbs/ai_8.jpg", url: "https://drive.google.com/file/d/18L3ANvfLyQweG2vfh3FKVjFAgEqqEo4k/view" },
  { group: "special", title: "Higgsfield Gen #01", tool: "HIGGSFIELD", tc: "#D91E2A", tfg: "#FFFFFF", size: "11.9 MB", date: "3 Oct", thumb: "assets/thumbs/ai_9.jpg", url: "https://drive.google.com/file/d/1hkUa2qaBmiMdxtgQeRccLhuWF999ho2u/view" }
];

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---- Render CapCut Grid ----
function renderCapCut(filter = "all") {
  const grid = document.getElementById("capGrid");
  const list = filter === "all" ? CAPCUT_VIDEOS : CAPCUT_VIDEOS.filter(v => v.group === filter);
  grid.innerHTML = list.map((v, i) => `
    <a href="${v.url}" target="_blank" rel="noopener noreferrer" class="cap-card reveal in-view" style="--delay:${i * 40}ms" aria-label="Watch ${v.title} on Google Drive">
      <div class="cap-thumb">
        <img src="${v.thumb}" alt="${v.title} video cover" loading="lazy" />
        <div class="cap-scrim"><span class="play-circle" aria-hidden="true">▶</span></div>
        <span class="cap-tag">${v.tag}</span>
        <div class="cap-progress"><i style="width:${v.progress}%"></i></div>
      </div>
      <div class="cap-info">
        <strong>${v.title}</strong>
        <div class="cap-meta">
          <span>${v.size} · CapCut</span>
          <span class="watch-label">WATCH ↗</span>
        </div>
      </div>
    </a>
  `).join("");
}

// ---- Render AI Video Grid ----
function renderAI(filter = "all") {
  const grid = document.getElementById("aiGrid");
  const list = filter === "all" ? AI_VIDEOS : AI_VIDEOS.filter(v => v.group === filter);
  grid.innerHTML = list.map((v, i) => `
    <a href="${v.url}" target="_blank" rel="noopener noreferrer" class="ai-card reveal in-view" style="--tc:${v.tc}; --tfg:${v.tfg}; --delay:${i * 45}ms" aria-label="Watch ${v.title} on Google Drive">
      <div class="ai-thumb">
        <img src="${v.thumb}" alt="${v.title} AI video cover" loading="lazy" />
        <div class="cap-scrim"><span class="play-circle" aria-hidden="true">▶</span></div>
      </div>
      <div class="ai-info">
        <span class="ai-tool">${v.tool}</span>
        <strong>${v.title}</strong>
        <span class="ai-meta">${v.size} · ${v.date} · Drive</span>
        <span class="ai-watch">▶ WATCH ON DRIVE ↗</span>
      </div>
    </a>
  `).join("");
}

// ---- Populate Skill Dots ----
document.querySelectorAll(".dots").forEach(el => {
  const rating = Number(el.dataset.rating || 0);
  const color = el.dataset.color || "crimson";
  el.innerHTML = Array.from({ length: 5 }, (_, i) =>
    `<span class="dot ${i < rating ? `fill-${color}` : ""}" style="transition-delay:${i * 70}ms"></span>`
  ).join("");
});

renderCapCut("all");
renderAI("all");

// ---- Filter Tabs ----
document.querySelectorAll("[data-cap-filter]").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-cap-filter]").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderCapCut(btn.dataset.capFilter);
  });
});

document.querySelectorAll("[data-ai-filter]").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-ai-filter]").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderAI(btn.dataset.aiFilter);
  });
});

// ---- Scroll Progress & Header State + Scroll Spy ----
const progressBar = document.getElementById("scrollProgress");
const header = document.getElementById("siteHeader");
const navAnchors = [...document.querySelectorAll(".nav-links a[data-nav]")];
const sections = navAnchors.map(a => document.getElementById(a.dataset.nav)).filter(Boolean);

function onScroll() {
  const sy = window.scrollY;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = `${max > 0 ? Math.min(100, (sy / max) * 100) : 0}%`;
  header.classList.toggle("scrolled", sy > 48);

  let activeId = "";
  for (const s of sections) {
    if (sy >= s.offsetTop - 220) activeId = s.id;
  }
  navAnchors.forEach(a => a.classList.toggle("active", a.dataset.nav === activeId));
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// ---- Mobile Drawer ----
const burger = document.getElementById("navBurger");
const drawer = document.getElementById("mobileDrawer");
function toggleDrawer(force) {
  const open = force ?? !drawer.classList.contains("open");
  drawer.classList.toggle("open", open);
  burger.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", String(open));
  drawer.setAttribute("aria-hidden", String(!open));
}
burger.addEventListener("click", () => toggleDrawer());
drawer.querySelectorAll("a").forEach(a => a.addEventListener("click", () => toggleDrawer(false)));

// ---- IntersectionObserver Scroll Reveals & Animated Counters ----
function animateCounter(el) {
  if (el.dataset.counted) return;
  el.dataset.counted = "1";
  const target = parseFloat(el.dataset.count);
  const decimals = Number(el.dataset.decimals || 0);
  const suffix = el.dataset.suffix || "";
  const pad = Number(el.dataset.pad || 0);
  if (reducedMotion) {
    el.textContent = `${pad ? String(Math.round(target)).padStart(pad, "0") : target.toFixed(decimals)}${suffix}`;
    return;
  }
  const dur = 1100;
  const start = performance.now();
  function tick(now) {
    const p = Math.min(1, (now - start) / dur);
    const eased = 1 - Math.pow(1 - p, 3);
    const val = target * eased;
    el.textContent = pad
      ? `${String(Math.round(val)).padStart(pad, "0")}${suffix}`
      : `${val.toFixed(decimals)}${suffix}`;
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("in-view");
    entry.target.querySelectorAll("[data-count]").forEach(animateCounter);
    if (entry.target.matches("[data-count]")) animateCounter(entry.target);
    observer.unobserve(entry.target);
  });
}, { threshold: 0.14 });

document.querySelectorAll(".reveal, .card").forEach(el => observer.observe(el));

// ---- Subtle Hero Mouse Parallax (Desktop only) ----
if (!reducedMotion && window.matchMedia("(pointer: fine)").matches) {
  const hero = document.getElementById("top");
  const parallaxEls = [...document.querySelectorAll("[data-parallax]")];
  const heroImg = document.querySelector(".hero-silhouette");

  hero.addEventListener("mousemove", e => {
    const rect = hero.getBoundingClientRect();
    const dx = (e.clientX - rect.width / 2) / (rect.width / 2);
    const dy = (e.clientY - rect.height / 2) / (rect.height / 2);
    if (heroImg) heroImg.style.transform = `scale(1.05) translate(${dx * -10}px, ${dy * -8}px)`;
    parallaxEls.forEach(el => {
      const f = Number(el.dataset.parallax) * 140;
      el.style.transform = `translate(${dx * f}px, ${dy * f}px)`;
    });
  });

  // 3D Magnetic Tilt on desktop hover cards
  document.querySelectorAll(".tilt-card").forEach(card => {
    card.addEventListener("mousemove", e => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${py * -6}deg) rotateY(${px * 6}deg) translateY(-4px)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}

// ---- Lightbox Modal (Posters + Meta Ads Charts) ----
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lightboxImg");
const lbCap = document.getElementById("lightboxCaption");
const lbClose = document.getElementById("lightboxClose");

function openLightbox(src, caption) {
  lbImg.src = src;
  lbImg.alt = caption;
  lbCap.textContent = caption;
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}
function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

document.querySelectorAll("[data-lightbox]").forEach(btn => {
  btn.addEventListener("click", () => openLightbox(btn.dataset.lightbox, btn.dataset.caption || ""));
});
lbClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", e => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && lightbox.classList.contains("open")) closeLightbox(); });
