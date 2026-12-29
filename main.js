/* ===== Fill these in before the site goes live ===== */
const CONTACT = {
  email: "",      // e.g. "name@example.com"
  whatsapp: "201067176775",   // international number, digits only
  linkedin: "https://www.linkedin.com/in/ahmed-m-nasr-47b69a317/"
};

/* ===== Work list (files in /media) ===== */
const WORK = [
  { slug: "moharb-game-trailer", brand: "Moharb", title: "Game Trailer", meta: "Gaming · Trailer", type: "ai", wide: true },
  { slug: "thil-aljazeera-hyundai-accent", brand: "Thil Aljazeera", title: "Hyundai Accent", meta: "Automotive · AI film", type: "ai" },
  { slug: "three-pillars-teaser", brand: "Three Pillars", title: "Teaser", meta: "Business · AI film", type: "ai" },
  { slug: "najdi-scents-tra-volta", brand: "Najdi Scents", title: "Tra Volta", meta: "Perfume · AI film", type: "ai" },
  { slug: "atyab-al-noman-my-story", brand: "Atyab Al Noman", title: "My Story", meta: "Perfume · Brand film", type: "ai" },
  { slug: "lusario-matcha", brand: "Lusario", title: "Matcha", meta: "Food & drink · AI film", type: "ai" },
  { slug: "rise-gaming-store", brand: "Rise", title: "Gaming Store", meta: "Retail · AI film", type: "ai" },
  { slug: "makeen-packages", brand: "Makeen", title: "Packages", meta: "Brand film", type: "ai" },
  { slug: "forsah-com-online-store", brand: "Forsah.com", title: "Online Store", meta: "E-commerce · AI film", type: "ai" },
  { slug: "atyab-al-noman-f2", brand: "Atyab Al Noman", title: "F2", meta: "Perfume · AI film", type: "ai" },
  { slug: "my-doctor-call-center", brand: "My Doctor", title: "Call Center", meta: "Healthcare · Motion design", type: "motion" },
  { slug: "hawk-agency-brand-film", brand: "Hawk Agency", title: "Brand Film", meta: "Agency · AI film", type: "ai", wide: true },
  { slug: "rust-valley-corvette", brand: "Rust Valley", title: "Corvette", meta: "Car care · Edit", type: "edit" },
  { slug: "lathaa-spicy-sauce", brand: "Lathaa", title: "Spicy Sauce", meta: "Food · AI film", type: "ai" },
  { slug: "tj4cars-showroom", brand: "TJ4Cars", title: "Showroom", meta: "Automotive · Edit", type: "edit" },
  { slug: "escape-puzzle-blood-room", brand: "Escape Puzzle", title: "Blood Room", meta: "Entertainment · Motion design", type: "motion" },
  { slug: "drovox-launch", brand: "Drovox", title: "Launch", meta: "Mobility · AI film", type: "ai" },
  { slug: "mango-brand-story", brand: "Mango", title: "Brand Story", meta: "Agency · Edit", type: "edit" },
  { slug: "al-qadisiyah-bakeries", brand: "Al Qadisiyah Bakeries", title: "Brand Story", meta: "Food · AI film", type: "ai" },
  { slug: "rust-valley-detailing", brand: "Rust Valley", title: "Detailing", meta: "Car care · Edit", type: "edit" },
  { slug: "rust-valley-ppf", brand: "Rust Valley", title: "PPF", meta: "Car care · AI film", type: "ai" },
  { slug: "armi-agency-collage", brand: "Armi Agency", title: "Collage", meta: "Agency · Motion design", type: "motion" },
  { slug: "al-insaf-al-adel-motion", brand: "Al Insaf Al Adel", title: "Explainer", meta: "Legal · Motion design", type: "motion" },
  { slug: "al-insaf-al-adel-ai", brand: "Al Insaf Al Adel", title: "Brand Film", meta: "Legal · AI film", type: "ai" },
  { slug: "well-way", brand: "Well Way", title: "The Difference", meta: "Marketing · Motion design", type: "motion" },
  { slug: "codez-area", brand: "Codez Area", title: "Work Smart", meta: "Education · Edit", type: "edit" },
  { slug: "escape-puzzle-newspaper", brand: "Escape Puzzle", title: "The Case File", meta: "Entertainment · Motion design", type: "motion" },
  { slug: "dalhath", brand: "Dalhath", title: "Promo Code", meta: "Fashion · Motion design", type: "motion" },
  { slug: "zawaya", brand: "Zawaya", title: "Investment", meta: "Real estate · Edit", type: "edit" },
  { slug: "seven-gates", brand: "Seven Gates", title: "Brand Story", meta: "Retail · Motion design", type: "motion" },
  { slug: "escape-puzzle-doors", brand: "Escape Puzzle", title: "The Doors", meta: "Entertainment · Edit", type: "edit" }
];


const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

/* ----- build the grid ----- */
function buildGrid(grid, list, prefix) { list.forEach((w, i) => {
  const b = document.createElement("button");
  b.className = "card" + (w.wide ? " card--wide" : "");
  if (w.type) b.dataset.type = w.type;
  b.dataset.play = w.slug;
  b.dataset.title = `${w.brand} · ${w.title}`;
  b.setAttribute("aria-label", `Play ${w.brand}, ${w.title}`);
  b.innerHTML = `
    <img src="media/${w.slug}.jpg" alt="" loading="lazy">
    <video muted loop playsinline preload="none" data-src="media/${w.slug}-preview.mp4"></video>
    <span class="card__n">${prefix}${String(i + 1).padStart(2, "0")}</span>
    <span class="card__info"><span class="card__brand">${w.brand}</span><span class="card__meta">${w.title} · ${w.meta}</span></span>`;
  grid.appendChild(b);
}); }
buildGrid($("#grid"), WORK, "N°");

/* ----- hover previews ----- */
$$(".card").forEach(card => {
  const v = $("video", card);
  const start = () => {
    if (reduce.matches) return;
    if (!v.src) v.src = v.dataset.src;
    v.play().then(() => card.classList.add("is-playing")).catch(() => {});
  };
  const stop = () => { card.classList.remove("is-playing"); v.pause(); };
  card.addEventListener("mouseenter", start);
  card.addEventListener("mouseleave", stop);
  card.addEventListener("focus", start);
  card.addEventListener("blur", stop);
});

/* ----- filters ----- */
$$(".filter").forEach(f => f.addEventListener("click", () => {
  $$(".filter").forEach(x => { x.classList.toggle("is-on", x === f); x.setAttribute("aria-pressed", x === f); });
  $$("#grid .card").forEach(c => c.classList.toggle("is-hidden", f.dataset.filter !== "all" && !(c.dataset.type || "").split(" ").includes(f.dataset.filter)));
}));

/* ----- modal player ----- */
const modal = $("#modal"), mv = $(".modal__video"), mt = $(".modal__title");
function openVideo(slug, title) {
  mv.src = `media/${slug}.mp4`;
  mt.textContent = title || "";
  modal.showModal();
  mv.play().catch(() => {});
}
document.addEventListener("click", e => {
  const t = e.target.closest("[data-play]");
  if (t) openVideo(t.dataset.play, t.dataset.title);
});
$(".phone").addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openVideo("showreel-2026", "Showreel 2026"); } });
$(".modal__close").addEventListener("click", () => modal.close());
modal.addEventListener("click", e => { if (e.target === modal) modal.close(); });
modal.addEventListener("close", () => { mv.pause(); mv.removeAttribute("src"); mv.load(); });

/* ----- contact buttons ----- */
const links = [];
if (CONTACT.whatsapp) links.push(`<a class="btn btn--sky magnetic" href="https://wa.me/${CONTACT.whatsapp}" target="_blank" rel="noopener">WhatsApp</a>`);
if (CONTACT.email) links.push(`<a class="btn btn--white magnetic" href="mailto:${CONTACT.email}">${CONTACT.email}</a>`);
if (CONTACT.linkedin) links.push(`<a class="btn btn--ghost magnetic" href="${CONTACT.linkedin}" target="_blank" rel="noopener">LinkedIn</a>`);
$("#contact-links").innerHTML = links.join("");

/* ----- reveal on scroll ----- */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
}), { threshold: 0.15 });
$$(".reveal, .card, .contact__title, .section-title").forEach(el => io.observe(el));
setTimeout(() => $(".hero__title").classList.add("is-in"), reduce.matches ? 0 : 1700);

/* ----- count-up ----- */
const co = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  co.unobserve(e.target);
  const end = +e.target.dataset.count, fmt = n => n.toLocaleString("en-US");
  if (reduce.matches) { e.target.textContent = fmt(end); return; }
  const t0 = performance.now(), d = 1400;
  const tick = t => { const p = Math.min(1, (t - t0) / d); e.target.textContent = fmt(Math.round(end * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
}), { threshold: 0.5 });
$$("[data-count]").forEach(el => co.observe(el));

/* ----- nav, progress, chapter counter ----- */
const nav = $(".nav"), bar = $(".progress span"), chap = $(".nav__chapter b");
const chapters = $$("[data-chapter]");
function onScroll() {
  const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
  nav.classList.toggle("is-solid", y > 40);
  bar.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
  let cur = "01";
  chapters.forEach(c => { if (c.getBoundingClientRect().top < innerHeight * 0.4) cur = c.dataset.chapter; });
  chap.textContent = cur;
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ----- cursor + magnetic buttons (mouse only) ----- */
const cursor = $(".cursor");
if (matchMedia("(hover: hover)").matches && !reduce.matches) {
  addEventListener("mousemove", e => {
    cursor.style.left = e.clientX + "px"; cursor.style.top = e.clientY + "px";
    cursor.classList.toggle("is-on", !!e.target.closest(".card, .phone"));
  });
  $$(".magnetic").forEach(m => {
    m.addEventListener("mousemove", e => {
      const r = m.getBoundingClientRect();
      m.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.2}px, ${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
    });
    m.addEventListener("mouseleave", () => { m.style.transform = ""; });
  });
}

/* ----- keep the hero reel quiet when reduced motion is on ----- */
const heroVid = $(".phone video");
function syncMotion() { if (reduce.matches) heroVid.pause(); else heroVid.play().catch(() => {}); }
reduce.addEventListener("change", syncMotion);
syncMotion();
