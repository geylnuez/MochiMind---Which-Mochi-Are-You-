const PHOTOS = [
  { src: "assets/image/1.jpg",  w: 960,  h: 720  },
  { src: "assets/image/2.jpg",  w: 540,  h: 324  },
  { src: "assets/image/3.jpg",  w: 540,  h: 452  },
  { src: "assets/image/4.jpg",  w: 1280, h: 792  },
  { src: "assets/image/5.jpg",  w: 960,  h: 551  },
  { src: "assets/image/6.jpg",  w: 1192, h: 765  },
  { src: "assets/image/7.jpg",  w: 1280, h: 959  },
  { src: "assets/image/8.jpg",  w: 1179, h: 884  },
  { src: "assets/image/9.jpg",  w: 1280, h: 960  },
  { src: "assets/image/10.jpg", w: 1062, h: 1062 },
  { src: "assets/image/11.jpg", w: 1280, h: 720  },
  { src: "assets/image/12.jpg", w: 1280, h: 960  },
  { src: "assets/image/13.jpg", w: 960,  h: 1280 },
  { src: "assets/image/14.jpg", w: 960,  h: 653  },
  { src: "assets/image/15.jpg", w: 1179, h: 884  },
  { src: "assets/image/16.jpg", w: 1280, h: 960  },
  { src: "assets/image/17.jpg", w: 960,  h: 803  },
  { src: "assets/image/18.jpg", w: 1280, h: 720  },
  { src: "assets/image/19.jpg", w: 1280, h: 960  },
  { src: "assets/image/20.jpg", w: 574,  h: 384  },
  { src: "assets/image/21.jpg", w: 665,  h: 1056 },
  { src: "assets/image/22.jpg", w: 960,  h: 1280 },
  { src: "assets/image/23.jpg", w: 1280, h: 1024 }
];

const MESSAGE_TITLE = "Happy 23rd Birthday!";
const MESSAGE_TEXT  = `happiest birthday to my love, my safe place, and one of the biggest blessings in my life! 🥹❤️

i just want you to know how grateful i am to have you. thank you for always being there for me, for listening to me, understanding me, and staying by my side through everything. you're more than just a friend to me, you're someone i can always count on, someone who feels like home.

i hope life gives you all the happiness, love, and blessings that your heart deserves. may all your silent prayers come true, and may you never lose the beautiful person that you are. i also hope you never lose that sparkle in you, that light that makes you you, not even for a guy or anyone who comes into your life. never dim your light just to make someone else comfortable. always choose yourself, your happiness, and the things that make you shine.

please know that i'll always be here for you, just as you've always been there for me. you deserve nothing but genuine love, happiness, and all the beautiful things life has to offer.

enjoy your special day! i love you so much, my love! always remember that you have me, no matter what. happy birthday! ❤️🥂`;
const MESSAGE_FROM  = "— from gracieeeeee";

const SONG_FILE  = "assets/song/song.mp3";
const SONG_START = 98;

const VIDEO_FILE  = "assets/video/video.mp4";
const VIDEO_DELAY = 12000; // milliseconds after mawala lahat ng candles for the pop up ad

const TOTAL_CANDLES = 23;
const TOTAL_ROUNDS = 3; // blow out -> relight -> blow out -> relight -> blow out (last)

const PALETTES = [
  ["#e88aa8", "#fff"],
  ["#a98bd1", "#fff"],
  ["#f0cf6b", "#fff"],
  ["#8fcb9d", "#fff"],
  ["#7fa6e6", "#fff"],
  ["#f0a56f", "#fff"]
];

const cakeTop = document.getElementById("top");
const prompt = document.getElementById("prompt");
const counter = document.getElementById("counter");
const topper = document.getElementById("topper");

let round = 1;
let lit = TOTAL_CANDLES;
let busy = false;
const candles = [];

for (let i = 0; i < TOTAL_CANDLES; i++) {
  const angle = (i / TOTAL_CANDLES) * Math.PI * 2 - Math.PI / 2;
  const x = 50 + 41 * Math.cos(angle);
  const y = 50 + 36 * Math.sin(angle);
  const [c1, c2] = PALETTES[i % PALETTES.length];

  const el = document.createElement("div");
  el.className = "candle";
  el.style.left = x + "%";
  el.style.top = y + "%";
  el.style.zIndex = Math.round(y * 10);
  el.style.setProperty("--c1", c1);
  el.style.setProperty("--c2", c2);
  el.innerHTML =
    '<span class="flame"></span><span class="smoke"></span><span class="stick"></span><span class="dollop"></span>';
  el.addEventListener("click", () => blow(el));
  cakeTop.appendChild(el);
  candles.push(el);
}

// icingg
for (let i = 0; i < 46; i++) {
  const a = (i / 46) * Math.PI * 2;
  const p = document.createElement("span");
  p.className = "pearl";
  const px = 50 + 46 * Math.cos(a);
  const py = 50 + 44 * Math.sin(a);
  p.style.left = px + "%";
  p.style.top = py + "%";
  p.style.zIndex = Math.round(py * 10) - 5;
  p.style.setProperty("--pc", i % 2 ? "#f1c0cf" : "#d9cdee");
  cakeTop.appendChild(p);
}

// cake layers
const LAYERS = [
  ["#f2b8c6", 0.045],  // dusty rose
  ["#fdf6f1", 0.059],  // cream
  ["#f6cdb4", 0.104],  // peach
  ["#fdf6f1", 0.118],
  ["#f3e2a9", 0.163],  // butter
  ["#fdf6f1", 0.177],
  ["#b9dcc6", 0.222],  // sage mint
  ["#fdf6f1", 0.236],
  ["#b4cde6", 0.281],  // powder blue
  ["#fdf6f1", 0.295],
  ["#cdbfe6", 0.340]   // lilac
];
const bodyEl = document.querySelector(".body");
const swooshEl = bodyEl.querySelector(".swoosh");
[...LAYERS].reverse().forEach(([color, y]) => {
  const l = document.createElement("div");
  l.className = "layer";
  l.style.background = color;
  l.style.height = "calc(var(--cw) * " + (y + 0.2) + ")";
  bodyEl.insertBefore(l, swooshEl);
});

// sprinkles
const SPRINKLE_COLORS = ["#e88aa8", "#f0cf6b", "#8fc7e0", "#8fcb9d", "#f0a56f", "#b79be0", "#fff"];
function scatter(containerId, count) {
  const box = document.getElementById(containerId);
  for (let i = 0; i < count; i++) {
    const s = document.createElement("i");
    s.style.left = Math.random() * 96 + "%";
    s.style.top = Math.random() * 90 + "%";
    s.style.background = SPRINKLE_COLORS[Math.floor(Math.random() * SPRINKLE_COLORS.length)];
    s.style.transform = "rotate(" + Math.floor(Math.random() * 180) + "deg)";
    box.appendChild(s);
  }
}

// sprinkles sa baba
(function () {
  const box = document.getElementById("sprinkles");
  for (let i = 0; i < 120; i++) {
    const x = 0.03 + Math.random() * 0.94;
    const u = 2 * x - 1;
    const bottom = 0.34 + 0.2 * Math.sqrt(1 - u * u);
    const y = bottom - 0.012 - Math.random() * 0.085;
    const s = document.createElement("i");
    s.style.left = x * 100 + "%";
    s.style.top = "calc(var(--cw) * " + y + ")";
    s.style.background = SPRINKLE_COLORS[Math.floor(Math.random() * SPRINKLE_COLORS.length)];
    s.style.transform = "rotate(" + Math.floor(Math.random() * 180) + "deg)";
    box.appendChild(s);
  }
})();
scatter("topSprinkles", 26);

// logic
function setPrompt(text) {
  prompt.textContent = text;
  prompt.classList.remove("pop");
  void prompt.offsetWidth;
  prompt.classList.add("pop");
}

function updateCounter() {
  counter.textContent = lit === 1 ? "1 candle left" : lit + " candles left";
}

// blow-out sound
let audioCtx = null;
let noiseBuf = null;

function blowSound() {
  try {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      audioCtx = new AC();
      const len = Math.floor(audioCtx.sampleRate * 1.0);
      noiseBuf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
      const d = noiseBuf.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0, peak = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + w * 0.0555179;
        b1 = 0.99332 * b1 + w * 0.0750759;
        b2 = 0.96900 * b2 + w * 0.1538520;
        b3 = 0.86650 * b3 + w * 0.3104856;
        b4 = 0.55000 * b4 + w * 0.5329522;
        b5 = -0.7616 * b5 - w * 0.0168980;
        d[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362;
        b6 = w * 0.115926;
        if (Math.abs(d[i]) > peak) peak = Math.abs(d[i]);
      }
      for (let i = 0; i < len; i++) d[i] /= peak;
    }
    if (audioCtx.state === "suspended") audioCtx.resume();

    const t = audioCtx.currentTime;
    const dur = 0.5 + Math.random() * 0.1;
    const src = audioCtx.createBufferSource();
    src.buffer = noiseBuf;

    const hp = audioCtx.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 250;

    const bp = audioCtx.createBiquadFilter();
    bp.type = "bandpass";
    bp.Q.value = 0.6;
    const f0 = 2400 + Math.random() * 500;
    bp.frequency.setValueAtTime(f0, t);
    bp.frequency.exponentialRampToValueAtTime(f0 * 0.4, t + dur);

    const air = audioCtx.createGain();
    air.gain.setValueAtTime(0.0001, t);
    air.gain.exponentialRampToValueAtTime(1.0, t + 0.06);
    air.gain.exponentialRampToValueAtTime(0.55, t + dur * 0.45);
    air.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    const lp = audioCtx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 700;

    const body = audioCtx.createGain();
    body.gain.setValueAtTime(0.0001, t);
    body.gain.exponentialRampToValueAtTime(0.5, t + 0.08);
    body.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    const flutter = audioCtx.createGain();
    const pts = new Float32Array(10);
    for (let i = 0; i < pts.length; i++) pts[i] = 0.65 + Math.random() * 0.35;
    flutter.gain.setValueCurveAtTime(pts, t, dur);

    const out = audioCtx.createGain();
    out.gain.value = 1.4;

    src.connect(hp);  hp.connect(bp);  bp.connect(air);  air.connect(flutter);
    src.connect(lp);  lp.connect(body); body.connect(flutter);
    flutter.connect(out);
    out.connect(audioCtx.destination);

    src.start(t, Math.random() * 0.4);
    src.stop(t + dur + 0.05);
  } catch (e) {}
}

// relight sound
function relightSound() {
  try {
    if (!audioCtx || !noiseBuf) return;
    if (audioCtx.state === "suspended") audioCtx.resume();

    const t = audioCtx.currentTime;
    const total = TOTAL_CANDLES * 0.045 + 0.3;

    const src = audioCtx.createBufferSource();
    src.buffer = noiseBuf;
    src.loop = true;
    const bp = audioCtx.createBiquadFilter();
    bp.type = "bandpass";
    bp.Q.value = 0.7;
    bp.frequency.setValueAtTime(500, t);
    bp.frequency.exponentialRampToValueAtTime(2600, t + total);
    const whoosh = audioCtx.createGain();
    whoosh.gain.setValueAtTime(0.0001, t);
    whoosh.gain.exponentialRampToValueAtTime(0.9, t + total * 0.7);
    whoosh.gain.exponentialRampToValueAtTime(0.0001, t + total + 0.25);
    src.connect(bp);
    bp.connect(whoosh);
    whoosh.connect(audioCtx.destination);
    src.start(t);
    src.stop(t + total + 0.3);

    const steps = [0, 2, 4, 7, 9];
    for (let k = 0; k < 12; k++) {
      const semis = steps[k % 5] + 12 * Math.floor(k / 5);
      const f = 440 * Math.pow(2, semis / 12);
      const st = t + k * 0.09;
      const osc = audioCtx.createOscillator();
      osc.type = "sine";
      osc.frequency.value = f;
      const g = audioCtx.createGain();
      g.gain.setValueAtTime(0.0001, st);
      g.gain.exponentialRampToValueAtTime(0.14, st + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, st + 0.28);
      osc.connect(g);
      g.connect(audioCtx.destination);
      osc.start(st);
      osc.stop(st + 0.3);
    }
  } catch (e) {}
}

function blow(el) {
  if (busy || el.classList.contains("out")) return;
  blowSound();
  el.classList.remove("igniting");
  el.classList.add("out");
  lit--;
  updateCounter();
  if (lit === 0) allOut();
}

function allOut() {
  if (round < TOTAL_ROUNDS) {
    busy = true;
    counter.textContent = "...";
    setTimeout(relight, 1200);
  } else {
    finish();
  }
}

function relight() {
  setPrompt(round === 1 ? "oh no, they lit up again! blow them out once more 🔥" : "oh no! blow them out again! 🎂");
  relightSound();
  candles.forEach((c, i) => {
    setTimeout(() => {
      c.classList.remove("out");
      c.classList.add("igniting");
    }, i * 45);
  });
  setTimeout(() => {
    round++;
    lit = TOTAL_CANDLES;
    busy = false;
    updateCounter();
  }, TOTAL_CANDLES * 45 + 450);
}

// song (indigo haze)
const song = new Audio(SONG_FILE);
song.preload = "auto";

// looppp
song.addEventListener("ended", () => {
  song.currentTime = SONG_START;
  song.play().catch(() => {});
});

function playSong() {
  const seek = () => { try { song.currentTime = SONG_START; } catch (e) {} };
  if (song.readyState >= 1) seek();
  else song.addEventListener("loadedmetadata", seek, { once: true });
  song.play().catch(() => {});
}

// jusko ad
const adPopup = document.getElementById("adPopup");
const adVideo = document.getElementById("adVideo");
const adClose = document.getElementById("adClose");
adVideo.src = VIDEO_FILE;
let adShown = false;

function showAd() {
  if (adShown) return;
  adShown = true;
  song.pause();                       // silence the song para sa ad
  adPopup.classList.add("show");
  adVideo.currentTime = 0;
  adVideo.play().catch(() => {});
}

adClose.addEventListener("click", () => {
  adVideo.pause();
  adPopup.classList.remove("show");
  song.play().catch(() => {});        // the song continues pag close kay ad
});

function finish() {
  playSong();
  setTimeout(showAd, VIDEO_DELAY);
  busy = true;
  counter.textContent = "all done! 🎉";
  setPrompt("now tap the happy birthday topper 💗");
  topper.disabled = false;
  topper.classList.remove("locked");
  topper.classList.add("ready");
  confetti();
}

function confetti() {
  const colors = ["#e88aa8", "#f5cbd8", "#f0cf6b", "#b79be0", "#8fc7e0", "#fff"];
  for (let i = 0; i < 50; i++) {
    const c = document.createElement("div");
    c.className = "confetti";
    c.style.left = Math.random() * 100 + "vw";
    c.style.background = colors[Math.floor(Math.random() * colors.length)];
    c.style.animationDuration = 2.5 + Math.random() * 2.5 + "s";
    c.style.animationDelay = Math.random() * 0.8 + "s";
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 6500);
  }
}

// money cake eme
function buildChain(chain, topperCw) {
  const t = document.createElement("div");
  t.className = "pull-topper";
  t.style.setProperty("--cw", topperCw + "px");
  t.innerHTML = '<span class="plaque">Happy<br />Birthday</span><span class="pole"></span>';
  chain.appendChild(t);

  PHOTOS.forEach((p, i) => {
    const card = document.createElement("div");
    card.className = "card";
    card.style.setProperty("--tilt", (i % 2 === 0 ? -1.5 : 1.5) + "deg");
    card.style.zIndex = String(i + 1);

    const photo = document.createElement("div");
    photo.className = "photo";
    if (p && p.src) {
      // give this card its photo's own real aspect ratio, so portraits stay
      // tall and landscapes stay wide instead of being cropped into one shape
      photo.style.aspectRatio = p.w + " / " + p.h;
      const img = document.createElement("img");
      img.src = p.src;
      img.alt = "Photo " + (i + 1);
      photo.appendChild(img);
    } else {
      photo.innerHTML = '<div><span class="ph-icon">🖼️</span>Photo ' + (i + 1) + "</div>";
    }

    card.innerHTML = '<span class="tab"></span>';
    card.appendChild(photo);
    chain.appendChild(card);
  });

  const msg = document.createElement("div");
  msg.className = "card message";
  msg.style.zIndex = String(PHOTOS.length + 1);
  msg.innerHTML =
    '<span class="tab"></span><h2></h2><p></p><div class="from"></div>';
  msg.querySelector("h2").textContent = MESSAGE_TITLE;
  msg.querySelector("p").textContent = MESSAGE_TEXT;
  msg.querySelector(".from").textContent = MESSAGE_FROM;
  chain.appendChild(msg);
}

function startPull(slotY, topperCw) {
  const scene = document.getElementById("scene-photos");
  const clip = document.getElementById("clip");
  const chain = document.getElementById("chain");
  const slot = document.getElementById("slot");
  const track = document.getElementById("track");
  const hint = document.getElementById("hint");

  clip.style.height = slotY + "px";
  chain.style.top = slotY + "px";
  slot.style.top = slotY + "px";

  buildChain(chain, topperCw);
  scene.classList.add("active");

  let maxPull = 0;
  function measure() {
    maxPull = chain.offsetHeight + 24;
    track.style.height = maxPull + window.innerHeight + "px";
    pull();
  }
  function pull() {
    const d = Math.min(scene.scrollTop, maxPull);
    chain.style.transform = "translateX(-50%) translateY(" + -d + "px)";
    hint.classList.toggle("hide", scene.scrollTop > 40);
  }

  scene.addEventListener("scroll", pull, { passive: true });
  window.addEventListener("resize", measure);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
  measure();
  hint.classList.remove("hide");
}

// zoom sa taas ng cake
function zoomToCakeTop() {
  const cake = document.getElementById("cake");
  const r = cakeTop.getBoundingClientRect();
  const cx = r.left + r.width / 2;
  const cy = r.top + r.height / 2;
  const cw = cake.getBoundingClientRect().width;
  const vw = window.innerWidth;
  const vh = window.innerHeight;

  const s = Math.min(1.9, Math.max(1.4, (vw * 1.25) / (0.88 * cw)));
  const need = cw * 0.31 * s + 12;
  const ty = Math.min(vh * 0.7, Math.max(vh * 0.58, need));

  document.getElementById("scene-cake").classList.add("zoomed");
  cake.style.transform =
    "translate(" + (vw / 2 - cx) + "px, " + (ty - cy) + "px) scale(" + s + ")";

  return {
    slotY: ty + cw * s * 0.024,
    topperCw: cw * s
  };
}

topper.addEventListener("click", () => {
  if (topper.disabled) return;
  topper.disabled = true;
  topper.classList.remove("ready");
  topper.classList.add("clicked");

  const { slotY, topperCw } = zoomToCakeTop();

  setTimeout(() => {
    topper.classList.add("swapped");
    startPull(slotY, topperCw);
  }, 1550);
});

updateCounter();

// surprise! confetti + a little "ta-da" chime right as the cake first appears
function tadaSound() {
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = new AC();
    if (ctx.state === "suspended") ctx.resume();
    const t = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5 E5 G5 C6 - bright little fanfare
    notes.forEach((f, i) => {
      const st = t + i * 0.1;
      const osc = ctx.createOscillator();
      osc.type = "triangle";
      osc.frequency.value = f;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, st);
      g.gain.exponentialRampToValueAtTime(0.22, st + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, st + (i === notes.length - 1 ? 0.6 : 0.22));
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(st);
      osc.stop(st + (i === notes.length - 1 ? 0.65 : 0.26));
    });
  } catch (e) {}
}

setTimeout(() => {
  confetti();
  tadaSound();
}, 400); // a small beat after the page loads, right as the cake is revealed
