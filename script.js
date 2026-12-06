const CONFIG = {
  allowedName: "Nirali",
  allowedPassword: "birthday",
};

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const loader = document.querySelector("#loader");
const welcome = document.querySelector("#welcome");
const site = document.querySelector("#celebration");
const toast = document.querySelector("#toast");
let toastTimer;

window.addEventListener("load", () => {
  window.setTimeout(() => loader.classList.add("is-gone"), reducedMotion ? 0 : 650);
});

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2600);
}

function burstConfetti(count = 100) {
  const layer = document.querySelector("#confetti-layer");
  const colors = ["#f0a7c7", "#f0ce91", "#d9afe4", "#fff0d6", "#a9c4dd"];
  for (let i = 0; i < count; i += 1) {
    const piece = document.createElement("i");
    const duration = 1.9 + Math.random() * 2.1;
    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    piece.style.setProperty("--duration", `${duration}s`);
    piece.style.setProperty("--drift", `${(Math.random() - 0.5) * 260}px`);
    piece.style.setProperty("--spin", `${Math.random() * 1000 - 500}deg`);
    piece.style.animationDelay = `${Math.random() * 0.45}s`;
    if (Math.random() > 0.6) piece.style.borderRadius = "50%";
    layer.append(piece);
    window.setTimeout(() => piece.remove(), (duration + 0.6) * 1000);
  }
}

document.querySelector("#login-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.querySelector("#guest-name").value.trim();
  const password = document.querySelector("#guest-password").value;
  const error = document.querySelector("#login-error");

  if (name.toLocaleLowerCase() !== CONFIG.allowedName.toLocaleLowerCase() || password !== CONFIG.allowedPassword) {
    error.textContent = "That key didn't quite fit. Try again, lovely.";
    document.querySelector("#guest-password").value = "";
    document.querySelector("#guest-password").focus();
    return;
  }

  error.textContent = "";
  document.body.classList.remove("is-locked");
  site.setAttribute("aria-hidden", "false");
  site.classList.add("is-visible");
  welcome.classList.add("is-leaving");
  window.setTimeout(() => {
    welcome.hidden = true;
    document.querySelector("#hero").scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    animateIn();
    setupLetterAnimation();
    setupThreeBackground();
    setupFireworks();
    burstConfetti(65);
  }, reducedMotion ? 0 : 600);
});

document.querySelectorAll("[data-scroll]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(button.dataset.scroll)?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
  });
});
document.querySelectorAll(".topbar__nav a, .hero__scroll, .wordmark, .finale__bottom").forEach((link) => {
  link.addEventListener("click", () => {
    const target = document.querySelector(link.getAttribute("href"));
    if (target) target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
  });
});

document.querySelectorAll(".memory-card").forEach((card) => {
  const trigger = card.querySelector(".memory-card__image");
  const picker = card.querySelector(".photo-upload");
  const image = card.querySelector("img");
  const placeholder = card.querySelector(".memory-card__placeholder");
  trigger.addEventListener("click", () => picker.click());
  picker.addEventListener("change", () => {
    const file = picker.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      showToast("Please choose an image file.");
      picker.value = "";
      return;
    }
    if (file.size > 12 * 1024 * 1024) {
      showToast("That photo is a little large. Choose one under 12 MB.");
      picker.value = "";
      return;
    }
    const reader = new FileReader();
    reader.addEventListener("load", () => {
      if (typeof reader.result !== "string") {
        showToast("That photo couldn't be loaded. Please try another.");
        return;
      }
      image.src = reader.result;
      image.hidden = false;
      placeholder.hidden = true;
      trigger.setAttribute("aria-label", "Replace this memory photo");
      showToast("A lovely memory, saved for this visit.");
    });
    reader.addEventListener("error", () => showToast("That photo couldn't be loaded. Please try another."));
    reader.readAsDataURL(file);
  });

  card.addEventListener("pointermove", (event) => {
    if (reducedMotion || event.pointerType === "touch") return;
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    card.style.setProperty("--tilt", `${x * 9}deg`);
    card.style.setProperty("--tilt-x", `${-y * 8}deg`);
  });
  card.addEventListener("pointerleave", () => {
    card.style.setProperty("--tilt", "0deg");
    card.style.setProperty("--tilt-x", "0deg");
  });
});

const wishSection = document.querySelector("#wish");
let wished = false;
document.querySelector("#wish-button").addEventListener("click", () => {
  if (wished) {
    showToast("That wish is already on its way. ✨");
    return;
  }
  wished = true;
  wishSection.classList.add("is-wished");
  burstConfetti(150);
  document.querySelector("#wish-button").textContent = "Wish sent ✨";
});

const giftButton = document.querySelector("#gift-button");
const giftLetter = document.querySelector("#gift-letter");
function closeGift() {
  giftLetter.classList.remove("is-open");
  giftLetter.setAttribute("aria-hidden", "true");
  giftButton.setAttribute("aria-expanded", "false");
  giftButton.focus();
}
giftButton.addEventListener("click", () => {
  if (giftButton.classList.contains("is-open")) {
    closeGift();
    return;
  }
  giftButton.classList.add("is-open");
  giftButton.setAttribute("aria-expanded", "true");
  burstConfetti(48);
  window.setTimeout(() => {
    giftLetter.classList.add("is-open");
    giftLetter.setAttribute("aria-hidden", "false");
    document.querySelector(".gift-letter__close").focus();
  }, reducedMotion ? 0 : 600);
});
document.querySelector(".gift-letter__close").addEventListener("click", closeGift);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && giftLetter.classList.contains("is-open")) closeGift();
});

class BirthdayMusic {
  constructor() {
    this.context = null;
    this.master = null;
    this.timer = null;
    this.step = 0;
    this.playing = false;
    this.notes = [261.63, 329.63, 392, 329.63, 293.66, 349.23, 392, 349.23, 261.63, 329.63, 440, 392, 349.23, 329.63, 293.66, 261.63];
  }

  async start() {
    if (!this.context) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) {
        showToast("Background music isn't supported in this browser.");
        return;
      }
      this.context = new AudioContextClass();
      this.master = this.context.createGain();
      this.master.gain.value = Number(document.querySelector("#music-volume").value);
      this.master.connect(this.context.destination);
    }
    await this.context.resume();
    this.playing = true;
    this.playNote();
    this.timer = window.setInterval(() => this.playNote(), 430);
  }

  playNote() {
    if (!this.playing || !this.context || !this.master) return;
    const now = this.context.currentTime;
    const frequency = this.notes[this.step % this.notes.length];
    this.step += 1;
    [[frequency, 0.048], [frequency * 1.5, 0.016]].forEach(([hz, volume]) => {
      const oscillator = this.context.createOscillator();
      const gain = this.context.createGain();
      oscillator.type = "sine";
      oscillator.frequency.value = hz;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(volume, now + 0.035);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.72);
      oscillator.connect(gain);
      gain.connect(this.master);
      oscillator.start(now);
      oscillator.stop(now + 0.74);
    });
  }

  async stop() {
    this.playing = false;
    window.clearInterval(this.timer);
    this.timer = null;
    if (this.context?.state === "running") await this.context.suspend();
  }

  setVolume(value) {
    if (this.master && this.context) this.master.gain.setTargetAtTime(Number(value), this.context.currentTime, 0.06);
  }
}

const music = new BirthdayMusic();
const musicButton = document.querySelector("#music-toggle");
musicButton.addEventListener("click", async () => {
  if (music.playing) {
    await music.stop();
    musicButton.classList.remove("is-playing");
    musicButton.setAttribute("aria-pressed", "false");
    musicButton.setAttribute("aria-label", "Play birthday music");
    musicButton.querySelector(".music-toggle__label").textContent = "PLAY MUSIC";
  } else {
    try {
      await music.start();
      if (!music.playing) return;
      musicButton.classList.add("is-playing");
      musicButton.setAttribute("aria-pressed", "true");
      musicButton.setAttribute("aria-label", "Pause birthday music");
      musicButton.querySelector(".music-toggle__label").textContent = "PAUSE MUSIC";
    } catch (error) {
      showToast("Music couldn't start. Please try again.");
      console.error("Birthday music failed to start:", error);
    }
  }
});
document.querySelector("#music-volume").addEventListener("input", (event) => music.setVolume(event.target.value));

function animateIn() {
  if (window.gsap && !reducedMotion) {
    if (window.ScrollTrigger) window.gsap.registerPlugin(window.ScrollTrigger);
    window.gsap.from(".hero__content > *", { y: 22, opacity: 0, duration: 0.8, stagger: 0.12, ease: "power2.out", delay: 0.3 });
    window.gsap.from(".hero__cake", { scale: 0.78, opacity: 0, duration: 1.25, ease: "back.out(1.25)", delay: 0.45 });
    if (window.ScrollTrigger) {
      window.gsap.utils.toArray(".section").forEach((section) => {
        window.gsap.from(section.children, {
          y: 30, opacity: 0, duration: 0.8, stagger: 0.12, ease: "power2.out",
          scrollTrigger: { trigger: section, start: "top 78%" },
        });
      });
    }
  }
}

function setupLetterAnimation() {
  const message = document.querySelector("#birthday-message");
  if (!message || !("IntersectionObserver" in window)) return;
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    message.classList.add("is-typing");
    observer.disconnect();
  }, { threshold: 0.25 });
  observer.observe(message);
}

async function setupThreeBackground() {
  const canvas = document.querySelector("#hero-canvas");
  if (!canvas || canvas.dataset.initialized) return;
  canvas.dataset.initialized = "true";

  try {
    const THREE = await import("https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js");
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: "low-power" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, canvas.clientWidth / canvas.clientHeight, 0.1, 100);
    camera.position.z = 10;

    const ambient = new THREE.AmbientLight(0xffdfed, 2.2);
    scene.add(ambient);
    const moonlight = new THREE.PointLight(0xffc7a2, 22, 30);
    moonlight.position.set(1, 3, 5);
    scene.add(moonlight);

    const balloonColors = [0xe8a3c4, 0xd4b2e3, 0xf0ce91, 0xbba7e5, 0xf1b6ae, 0xd1a2c2];
    const balloons = [];
    const balloonGeometry = new THREE.SphereGeometry(0.35, 18, 14);
    balloonColors.forEach((color, index) => {
      const material = new THREE.MeshStandardMaterial({
        color, roughness: 0.35, metalness: 0.12, emissive: color, emissiveIntensity: 0.08,
      });
      const balloon = new THREE.Mesh(balloonGeometry, material);
      balloon.scale.set(0.8, 1.08, 0.76);
      balloon.position.set((Math.random() - 0.5) * 9.5, (Math.random() - 0.5) * 6.4, -1.5 + Math.random() * 2);
      balloon.userData = { phase: Math.random() * Math.PI * 2, baseY: balloon.position.y, speed: 0.35 + Math.random() * 0.4 };
      scene.add(balloon);
      balloons.push(balloon);

      const knot = new THREE.Mesh(
        new THREE.ConeGeometry(0.07, 0.12, 5),
        new THREE.MeshStandardMaterial({ color, roughness: 0.5 }),
      );
      knot.rotation.x = Math.PI;
      knot.position.set(balloon.position.x, balloon.position.y - 0.38, balloon.position.z);
      scene.add(knot);
      balloon.userData.knot = knot;

      const points = [new THREE.Vector3(0, -0.4, 0), new THREE.Vector3(0.06, -0.63, 0), new THREE.Vector3(-0.02, -0.86, 0)];
      const string = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(points),
        new THREE.LineBasicMaterial({ color: 0xf6d9e8, transparent: true, opacity: 0.3 }),
      );
      string.position.set(balloon.position.x, balloon.position.y, balloon.position.z);
      scene.add(string);
      balloon.userData.string = string;
      balloon.userData.originalX = balloon.position.x;
    });

    const starPositions = new Float32Array(180 * 3);
    for (let i = 0; i < starPositions.length; i += 3) {
      starPositions[i] = (Math.random() - 0.5) * 12;
      starPositions[i + 1] = (Math.random() - 0.5) * 8;
      starPositions[i + 2] = -3 - Math.random() * 5;
    }
    const starGeometry = new THREE.BufferGeometry();
    starGeometry.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
    const stars = new THREE.Points(
      starGeometry,
      new THREE.PointsMaterial({ color: 0xffe6da, size: 0.035, transparent: true, opacity: 0.8 }),
    );
    scene.add(stars);

    let pointerX = 0;
    let pointerY = 0;
    let frame = 0;
    let visible = false;
    let disposed = false;
    const started = performance.now();
    const hero = document.querySelector("#hero");
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame && !reducedMotion) frame = requestAnimationFrame(render);
    }, { threshold: 0.01 });
    observer.observe(hero);

    function resize() {
      if (!canvas.clientWidth || !canvas.clientHeight) return;
      camera.aspect = canvas.clientWidth / canvas.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
      if (visible && !frame && !reducedMotion) frame = requestAnimationFrame(render);
    }

    function movePointer(event) {
      if (event.pointerType === "touch") return;
      const bounds = hero.getBoundingClientRect();
      pointerX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 0.22;
      pointerY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 0.16;
    }

    function render(now) {
      frame = 0;
      if (disposed || !visible) return;
      const time = (now - started) / 1000;
      balloons.forEach((balloon) => {
        const { phase, baseY, speed, knot, string, originalX } = balloon.userData;
        const y = baseY + Math.sin(time * speed + phase) * 0.18;
        balloon.position.y = y;
        balloon.position.x = originalX + Math.sin(time * 0.3 + phase) * 0.13;
        balloon.rotation.z = Math.sin(time * 0.5 + phase) * 0.06;
        knot.position.set(balloon.position.x, y - 0.38, balloon.position.z);
        string.position.set(balloon.position.x, y, balloon.position.z);
      });
      scene.rotation.y += ((pointerX * 0.1) - scene.rotation.y) * 0.025;
      scene.rotation.x += ((pointerY * 0.1) - scene.rotation.x) * 0.025;
      stars.rotation.z = time * 0.004;
      renderer.render(scene, camera);
      if (!reducedMotion && visible) frame = requestAnimationFrame(render);
    }

    hero.addEventListener("pointermove", movePointer);
    window.addEventListener("resize", resize);
    window.addEventListener("pagehide", () => {
      disposed = true;
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
      renderer.dispose();
      balloonGeometry.dispose();
      starGeometry.dispose();
    }, { once: true });
    renderer.render(scene, camera);
  } catch (error) {
    canvas.dataset.initialized = "";
    console.warn("The optional 3D balloon background could not be loaded.", error);
    showToast("Your celebration is ready; the 3D background is unavailable offline.");
  }
}

function setupStarfield() {
  const canvas = document.querySelector("#starfield");
  const context = canvas.getContext("2d");
  if (!context) return;
  let width = 0;
  let height = 0;
  let stars = [];
  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    stars = Array.from({ length: Math.min(110, Math.floor(width * height / 8500)) }, () => ({
      x: Math.random() * width, y: Math.random() * height, radius: Math.random() * 1.5 + 0.3,
      alpha: Math.random() * 0.55 + 0.2, speed: Math.random() * 0.18 + 0.03,
    }));
  }
  function draw() {
    context.clearRect(0, 0, width, height);
    stars.forEach((star) => {
      context.beginPath();
      context.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      context.fillStyle = `rgba(255, 234, 239, ${star.alpha})`;
      context.fill();
      if (!reducedMotion) {
        star.y -= star.speed;
        if (star.y < 0) star.y = height;
      }
    });
    if (!reducedMotion && !welcome.hidden) window.requestAnimationFrame(draw);
  }
  resize();
  draw();
  window.addEventListener("resize", resize);
  window.addEventListener("resize", draw);
}
setupStarfield();

function setupFireworks() {
  const canvas = document.querySelector("#fireworks");
  if (canvas.dataset.initialized) return;
  canvas.dataset.initialized = "true";
  const context = canvas.getContext("2d");
  if (!context) return;
  let width = 0;
  let height = 0;
  const sparks = [];
  const colors = ["#f0a7c7", "#f0ce91", "#d9afe4", "#ffe4c1"];
  let visible = false;
  let frame = 0;
  let burstTimer;
  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
  }
  function burst() {
    if (!visible || document.visibilityState === "hidden" || reducedMotion) return;
    const x = Math.random() * width;
    const y = Math.random() * height * 0.62;
    const color = colors[Math.floor(Math.random() * colors.length)];
    for (let i = 0; i < 32; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 0.6 + Math.random() * 2.5;
      sparks.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, life: 45 + Math.random() * 25, maxLife: 70, color });
    }
  }
  function draw() {
    frame = 0;
    if (!visible) return;
    context.clearRect(0, 0, width, height);
    for (let i = sparks.length - 1; i >= 0; i -= 1) {
      const spark = sparks[i];
      spark.x += spark.vx;
      spark.y += spark.vy;
      spark.vy += 0.012;
      spark.life -= 1;
      context.globalAlpha = Math.max(0, spark.life / spark.maxLife);
      context.fillStyle = spark.color;
      context.beginPath();
      context.arc(spark.x, spark.y, 1.5, 0, Math.PI * 2);
      context.fill();
      if (spark.life <= 0) sparks.splice(i, 1);
    }
    context.globalAlpha = 1;
    if (!reducedMotion && visible) frame = window.requestAnimationFrame(draw);
  }
  resize();
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible && !frame && !reducedMotion) frame = window.requestAnimationFrame(draw);
    if (visible && !burstTimer) burstTimer = window.setInterval(burst, 1700);
    if (!visible && burstTimer) {
      window.clearInterval(burstTimer);
      burstTimer = null;
    }
  }, { threshold: 0.01 });
  observer.observe(canvas.parentElement);
  window.addEventListener("pagehide", () => {
    observer.disconnect();
    if (frame) window.cancelAnimationFrame(frame);
    if (burstTimer) window.clearInterval(burstTimer);
  }, { once: true });
  window.addEventListener("resize", resize);
}

document.body.classList.add("is-locked");
