/* ==========================================================
   1. YOUR DOGS: this is the only part you need to edit
   photo = picture on the card
   media = GIF / image / video shown in the popup
   ========================================================== */
const DOGS = [
  {
    name: "Dagul",
    photo: "img/Dagul.jpg",      // <-- replace, e.g. "img/biscuit.jpg"
    media: "img/biscuit-play.svg", // <-- replace, e.g. "img/biscuit.gif"
    short: "Professional snack inspector. Sits for cheese.",
    bio: "Biscuit can hear a wrapper from three rooms away. Hobbies include supervising dinner and looking underfed.",
    color: "#ffc43d"
  },
  {
    name: "Putol",
    photo: "img/Putol.jpg",        // <-- replace card photo
    media: "img/mochi-play.svg",   // <-- replace popup GIF
    short: "Small, fluffy, and fully in charge.",
    bio: "Mochi runs this household with one head tilt. Naps are scheduled hourly and belly rubs are mandatory.",
    color: "#4fc3b5"
  },
  {
    name: "Tisoy",
    photo: "img/Tisoy.jpg",       // <-- replace card photo
    media: "img/pepper-play.svg",  // <-- replace popup GIF
    short: "Zoomies champion, three years running.",
    bio: "Pepper's top speed is 'where did she go?'. Best enjoyed with a squeaky ball and a clear hallway.",
    color: "#e8604c"
  },
  {
    name: "Bulilit",
    photo: "img/pepper.svg",       // <-- replace card photo
    media: "img/pepper-play.svg",  // <-- replace popup GIF
    short: "Zoomies champion, three years running.",
    bio: "Pepper's top speed is 'where did she go?'. Best enjoyed with a squeaky ball and a clear hallway.",
    color: "#e8604c"
  },
  {
    name: "Dagulna",
    photo: "img/Dagulna.jpg",      // <-- replace card photo
    media: "img/waffles-play.svg", // <-- replace popup GIF
    short: "Collects sticks far bigger than himself.",
    bio: "Waffles believes every branch deserves a home. Doorways remain his greatest challenge.",
    color: "#9b8cf0"
  },
  {
    name: "Dos",
    photo: "img/luna.svg",         // <-- replace card photo
    media: "img/luna-play.svg",    // <-- replace popup GIF
    short: "Gentle soul who talks to the moon.",
    bio: "Luna loves quiet walks, warm blankets, and announcing the delivery rider to the entire street.",
    color: "#8cc152"
  },
  {
    name: "Puti",
    photo: "img/Puti.jpg",        // <-- replace card photo
    media: "img/nacho-play.svg",   // <-- replace popup GIF
    short: "Sock thief. No regrets whatsoever.",
    bio: "Nacho has never met a sock he didn't relocate. If one is missing, check under his bed.",
    color: "#f59e42"
  },
  {
    name: "Neggi",
    photo: "img/nacho.svg",        // <-- replace card photo
    media: "img/nacho-play.svg",   // <-- replace popup GIF
    short: "Sock thief. No regrets whatsoever.",
    bio: "Nacho has never met a sock he didn't relocate. If one is missing, check under his bed.",
    color: "#f59e42"
  },
  {
    name: "Coco",
    photo: "img/Coco.jpg",        // <-- replace card photo
    media: "img/nacho-play.svg",   // <-- replace popup GIF
    short: "Sock thief. No regrets whatsoever.",
    bio: "Nacho has never met a sock he didn't relocate. If one is missing, check under his bed.",
    color: "#f59e42"
  },
  {
    name: "Mao mao",
    photo: "img/Maomao.jpg",        // <-- replace card photo
    media: "img/nacho-play.svg",   // <-- replace popup GIF
    short: "Sock thief. No regrets whatsoever.",
    bio: "Nacho has never met a sock he didn't relocate. If one is missing, check under his bed.",
    color: "#f59e42"
  },
  {
    name: "Hotdog",
    photo: "img/hotdog.jpeg",        // <-- replace card photo
    media: "img/nacho-play.svg",   // <-- replace popup GIF
    short: "Sock thief. No regrets whatsoever.",
    bio: "Nacho has never met a sock he didn't relocate. If one is missing, check under his bed.",
    color: "#f59e42"
  },
];

/* 2. Swing feel: tweak to taste */
const SWING_DIRECTION = 1;  // 1 = swings toward your swipe, -1 = trails behind it
const STRENGTH = 0.045;     // how much a swipe pushes the cards
const STIFFNESS = 0.025;    // higher = snaps back faster
const DAMPING = 0.93;       // closer to 1 = swings longer
const MAX_ANGLE = 14;       // degrees

const $ = (selector) => document.querySelector(selector);
const track = $("#track");
const lineup = $("#lineup");
const popup = $("#popup");
const popupMedia = $("#popupMedia");
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Build the cards ---------- */
const cards = DOGS.map((dog) => {
  const el = document.createElement("article");
  el.className = "pin-card";
  el.style.setProperty("--accent", dog.color);
  el.innerHTML = `
    <span class="pin" aria-hidden="true"></span>
    <div class="swinger">
      <button class="card-btn" type="button" aria-haspopup="dialog">
        <img src="${dog.photo}" alt="${dog.name} the dog" draggable="false">
        <h3>Hello I'm ${dog.name}</h3>
        <p>${dog.short}</p>
      </button>
    </div>`;
  el.querySelector("button").addEventListener("click", () => openPopup(dog));
  lineup.appendChild(el);

  // Each card gets a slightly different weight so they don't move in lockstep
  return {
    el,
    swinger: el.querySelector(".swinger"),
    weight: 0.8 + Math.random() * 0.45,
    angle: 0,
    speed: 0
  };
});

/* ---------- Pendulum spring physics ---------- */
let frame = null;
let lastTime = 0;

// dx = horizontal finger/mouse movement in px (negative = leftward)
function push(dx) {
  if (reduceMotion || !dx) return;
  const force = Math.max(-60, Math.min(60, dx));
  cards.forEach((c) => {
    // Negative CSS rotation moves the bottom of a card to the right
    c.speed -= force * STRENGTH * c.weight * SWING_DIRECTION;
    c.speed = Math.max(-2.5, Math.min(2.5, c.speed));
  });
  if (!frame) {
    lastTime = performance.now();
    frame = requestAnimationFrame(animate);
  }
}

function animate(now) {
  // Same speed on 60Hz and 120Hz screens
  lastTime = Math.max(lastTime, now - 70);
  while (now - lastTime >= 16) {
    lastTime += 16;
    cards.forEach((c) => {
      c.speed = (c.speed - c.angle * STIFFNESS * c.weight) * DAMPING;
      c.angle = Math.max(-MAX_ANGLE, Math.min(MAX_ANGLE, c.angle + c.speed));
    });
  }

  let moving = false;
  cards.forEach((c) => {
    if (Math.abs(c.angle) > 0.05 || Math.abs(c.speed) > 0.05) moving = true;
    else c.angle = c.speed = 0;
    // rotation + slight sideways spring
    c.swinger.style.transform = `translateX(${-c.angle * 0.6}px) rotate(${c.angle}deg)`;
  });

  frame = moving ? requestAnimationFrame(animate) : null;
}

/* ---------- Mouse drag ---------- */
let mouse = null;
let dragged = false;

track.addEventListener("pointerdown", (e) => {
  if (e.pointerType === "touch" || e.button !== 0) return;
  mouse = { startX: e.clientX, lastX: e.clientX };
  dragged = false;
});

window.addEventListener("pointermove", (e) => {
  if (!mouse) return;
  const dx = e.clientX - mouse.lastX;
  mouse.lastX = e.clientX;
  if (Math.abs(e.clientX - mouse.startX) > 6) {
    dragged = true;
    track.classList.add("dragging");
  }
  if (dragged) {
    track.scrollLeft -= dx;
    push(dx);
  }
});

function endDrag() {
  mouse = null;
  track.classList.remove("dragging");
  setTimeout(() => (dragged = false), 0); // let the click check run first
}
window.addEventListener("pointerup", endDrag);
window.addEventListener("pointercancel", endDrag);

// A drag should not open the popup
track.addEventListener("click", (e) => {
  if (dragged) { e.preventDefault(); e.stopPropagation(); }
}, true);

/* ---------- Touch swipe (native scrolling stays smooth) ---------- */
let touchX = null;
track.addEventListener("touchstart", (e) => (touchX = e.touches[0].clientX), { passive: true });
track.addEventListener("touchmove", (e) => {
  const x = e.touches[0].clientX;
  push(x - touchX);
  touchX = x;
}, { passive: true });
const endTouch = () => (touchX = null);
track.addEventListener("touchend", endTouch);
track.addEventListener("touchcancel", endTouch);

/* ---------- Arrows, trackpad and momentum scrolling ---------- */
const prev = $(".prev");
const next = $(".next");
let lastScroll = track.scrollLeft;

track.addEventListener("scroll", () => {
  const delta = track.scrollLeft - lastScroll;
  lastScroll = track.scrollLeft;
  if (!mouse && touchX === null) push(-delta * 0.5);
  updateArrows();
}, { passive: true });

function updateArrows() {
  const max = track.scrollWidth - track.clientWidth;
  track.classList.toggle("no-scroll", max <= 2);
  // When every card fits, arrows stay visible and just give a playful swing
  prev.disabled = max > 2 && track.scrollLeft <= 2;
  next.disabled = max > 2 && track.scrollLeft >= max - 2;
}

function go(direction) {
  if (track.classList.contains("no-scroll")) return push(-direction * 40);
  const step = cards[0].el.offsetWidth + parseFloat(getComputedStyle(lineup).columnGap);
  track.scrollBy({ left: direction * step, behavior: reduceMotion ? "auto" : "smooth" });
}
prev.addEventListener("click", () => go(-1));
next.addEventListener("click", () => go(1));
window.addEventListener("resize", updateArrows);
window.addEventListener("load", updateArrows);
document.addEventListener("keydown", (e) => {
  if (popup.open || !document.body.classList.contains("started")) return;
  if (e.key === "ArrowLeft") go(-1);
  if (e.key === "ArrowRight") go(1);
});

/* ---------- Popup ---------- */
let closeTimer = null;

function openPopup(dog) {
  const isVideo = /\.(mp4|webm)$/i.test(dog.media);
  const media = document.createElement(isVideo ? "video" : "img");
  if (isVideo) {
    Object.assign(media, { autoplay: true, loop: true, muted: true, playsInline: true, controls: true });
  } else {
    media.alt = `${dog.name} playing`;
  }
  media.src = dog.media;
  popupMedia.replaceChildren(media);
  popup.style.setProperty("--accent", dog.color);
  $("#popupTitle").textContent = `Hello I'm ${dog.name} 🐾`;
  $("#popupBio").textContent = dog.bio;
  document.body.classList.add("locked");
  popup.showModal(); // built-in focus handling
}

function closePopup() {
  if (!popup.open || closeTimer) return;
  popup.classList.add("closing");
  closeTimer = setTimeout(() => popup.close(), reduceMotion ? 0 : 180);
}

$(".close-btn").addEventListener("click", closePopup);
popup.addEventListener("click", (e) => { if (e.target === popup) closePopup(); }); // backdrop
popup.addEventListener("cancel", (e) => { e.preventDefault(); closePopup(); });    // Esc key
popup.addEventListener("close", () => {
  clearTimeout(closeTimer);
  closeTimer = null;
  popup.classList.remove("closing");
  document.body.classList.remove("locked");
  popupMedia.replaceChildren(); // stops videos
});

updateArrows();

/* ---------- Start page ---------- */
const startScreen = $("#start");
const app = $("#app");

// START: the start page zooms toward you and the gallery zooms in
$("#startBtn").addEventListener("click", () => {
  startScreen.classList.add("leaving");
  app.inert = false;
  app.classList.remove("app-hidden");
  document.body.classList.add("started");
  setTimeout(() => push(30), reduceMotion ? 0 : 500);          // welcome swing
  setTimeout(() => (startScreen.hidden = true), reduceMotion ? 0 : 900);
});

// EXIT: browsers only let scripts close tabs that scripts opened.
// If the close is blocked, show a friendly goodbye instead.
$("#exitBtn").addEventListener("click", () => {
  window.close();
  setTimeout(() => {
    $("#menu").hidden = true;
    $("#bye").hidden = false;
  }, 250);
});
$("#backBtn").addEventListener("click", () => {
  $("#bye").hidden = true;
  $("#menu").hidden = false;
});
// BACK: return from the gallery to the start screen
$("#backToStart").addEventListener("click", () => {
  document.body.classList.remove("started");
  app.inert = true;
  app.classList.add("app-hidden");
  startScreen.hidden = false;
  startScreen.classList.remove("leaving");
});