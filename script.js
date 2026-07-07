/* =========================
   ZENTRA X1 — MAIN JS (FINAL UPGRADED)
   ========================= */

/* ===== NAVBAR SCROLL ===== */
const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 40);
});

/* ===== MOBILE MENU ===== */
const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobileMenu");

hamburger.addEventListener("click", () => {
  mobileMenu.classList.toggle("open");
});

document.querySelectorAll(".mobile-menu a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.remove("open");
  });
});

/* =========================
   CAROUSEL (FIXED + SWIPE + LOOP)
   ========================= */

const track = document.getElementById("carouselTrack");
const viewport = document.getElementById("carouselViewport");
const prevBtn = document.getElementById("arrowPrev");
const nextBtn = document.getElementById("arrowNext");
const dotsContainer = document.getElementById("cprogDots");
const counter = document.getElementById("cprogCounter");

const cards = Array.from(document.querySelectorAll(".gcard"));

let currentSlide = 0;
let cardsPerView = 3;

/* responsive */
function getCardsPerView() {
  if (window.innerWidth <= 768) return 1;
  if (window.innerWidth <= 1100) return 2;
  return 3;
}

/* total pages */
function getTotalSlides() {
  return Math.ceil(cards.length / cardsPerView);
}

/* MAIN UPDATE */
function updateCarousel() {
  cardsPerView = getCardsPerView();
  const totalSlides = getTotalSlides();

  if (currentSlide >= totalSlides) currentSlide = totalSlides - 1;
  if (currentSlide < 0) currentSlide = 0;

  const slideWidth = viewport.offsetWidth;

  /* smooth snap movement */
  track.style.transform = `translateX(-${currentSlide * slideWidth}px)`;

  prevBtn.disabled = false;
  nextBtn.disabled = false;

  counter.textContent = `${currentSlide + 1} / ${totalSlides}`;

  createDots();
}

/* DOTS */
function createDots() {
  const totalSlides = getTotalSlides();
  dotsContainer.innerHTML = "";

  for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement("button");
    dot.className = "cprog-dot";
    if (i === currentSlide) dot.classList.add("active");

    dot.onclick = () => {
      currentSlide = i;
      updateCarousel();
    };

    dotsContainer.appendChild(dot);
  }
}

/* NEXT (LOOP ENABLED) */
nextBtn.addEventListener("click", () => {
  const total = getTotalSlides();
  currentSlide = (currentSlide + 1) % total;
  updateCarousel();
});

/* PREV (LOOP ENABLED) */
prevBtn.addEventListener("click", () => {
  const total = getTotalSlides();
  currentSlide = (currentSlide - 1 + total) % total;
  updateCarousel();
});

/* RESIZE FIX */
window.addEventListener("resize", updateCarousel);

/* =========================
   SWIPE (MOBILE DRAG)
   ========================= */

let startX = 0;
let isDragging = false;

viewport.addEventListener("touchstart", (e) => {
  startX = e.touches[0].clientX;
  isDragging = true;
});

viewport.addEventListener("touchend", (e) => {
  if (!isDragging) return;

  let endX = e.changedTouches[0].clientX;
  let diff = startX - endX;

  const threshold = 50;

  if (diff > threshold) {
    nextBtn.click();
  } else if (diff < -threshold) {
    prevBtn.click();
  }

  isDragging = false;
});

/* =========================
   DRAG (DESKTOP SWIPE)
   ========================= */

let mouseDown = false;
let startMouseX = 0;

viewport.addEventListener("mousedown", (e) => {
  mouseDown = true;
  startMouseX = e.clientX;
});

viewport.addEventListener("mouseup", (e) => {
  if (!mouseDown) return;

  let diff = startMouseX - e.clientX;
  const threshold = 80;

  if (diff > threshold) nextBtn.click();
  else if (diff < -threshold) prevBtn.click();

  mouseDown = false;
});

/* =========================
   LAZY LOADING ENHANCEMENT
   ========================= */

const lazyImages = document.querySelectorAll("img");

const imgObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target;

        if (img.dataset.src) {
          img.src = img.dataset.src;
        }

        img.classList.add("loaded");
        imgObserver.unobserve(img);
      }
    });
  },
  { threshold: 0.1 }
);

lazyImages.forEach((img) => imgObserver.observe(img));

/* =========================
   COLOR SWITCHER (UNCHANGED FIXED)
   ========================= */

const colorButtons = document.querySelectorAll(".cps-btn");

const phone = document.getElementById("cpf");
const glow = document.getElementById("cpfGlow");
const wallpaper = document.getElementById("cpfWp");

const colorName = document.getElementById("cpsColorName");
const colorDesc = document.getElementById("cpsColorDesc");
const chip = document.getElementById("cpsChip");

const phoneColors = {
  midnight: {
    name: "Midnight Black",
    desc: "الأناقة في أبهى صورها — لون يجسد القوة والتطور بكل تفصيلة.",
    body: "linear-gradient(160deg,#0a0a14,#1a1d2e)",
    glow: "rgba(0,0,0,0.5)",
    wallpaper: "linear-gradient(135deg,#050510,#0d1020,#10192e)",
    chip: "#0a0a14",
  },
  titanium: {
    name: "Titanium Silver",
    desc: "تصميم فاخر بلمسة معدنية مستقبلية وأناقة احترافية.",
    body: "linear-gradient(160deg,#8a8d91,#555)",
    glow: "rgba(180,180,180,0.4)",
    wallpaper: "linear-gradient(135deg,#d7d7d7,#8d8d8d,#5c5c5c)",
    chip: "#8a8d91",
  },
  aurora: {
    name: "Aurora Green",
    desc: "لون مستوحى من الطبيعة والطاقة مع لمسة عصرية مميزة.",
    body: "linear-gradient(160deg,#1a6b4a,#0f2d22)",
    glow: "rgba(26,107,74,0.45)",
    wallpaper: "linear-gradient(135deg,#143c2d,#1a6b4a,#3ab37c)",
    chip: "#1a6b4a",
  },
  cosmic: {
    name: "Cosmic Purple",
    desc: "لون جريء مستوحى من الفضاء يمنح الهاتف حضوراً استثنائياً.",
    body: "linear-gradient(160deg,#2a1458,#120821)",
    glow: "rgba(123,47,255,0.45)",
    wallpaper: "linear-gradient(135deg,#18082f,#34126b,#7b2fff)",
    chip: "#2a1458",
  },
};

colorButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    colorButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const data = phoneColors[btn.dataset.color];

    phone.style.background = data.body;
    glow.style.background = data.glow;
    wallpaper.style.background = data.wallpaper;

    colorName.textContent = data.name;
    colorDesc.textContent = data.desc;
    chip.style.background = data.chip;
  });
});

/* =========================
   REVEAL ANIMATION
   ========================= */

const revealElements = document.querySelectorAll(
  ".spec-card, .price-card, .gcard"
);

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.15 }
);

revealElements.forEach((el) => {
  el.classList.add("reveal");
  observer.observe(el);
});

/* INIT */
updateCarousel();