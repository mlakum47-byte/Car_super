/* ==========================================================================
   LAMBORGHINI TEMERARIO — SEAMLESS LUXURY EXPERIENCE
   Navigation · Hero · Design Philosophy · Featured Models Showcase · Performance · Interior Cockpit · Driving · Technology · Legacy Timeline · Gallery & Lightbox · Awards, Heritage & Ownership
   Vanilla JS + GSAP/ScrollTrigger + Three.js
   ========================================================================== */

"use strict";

(() => {
  /* ------------------------------------------------------------------
     1. CONFIG & ASSET MANIFEST
     ------------------------------------------------------------------ */
  const CONFIG = {
    heroFrames: 240,
    philosophyFrames: 42,
    mobileBreakpoint: 860,
    scrollMultiplierDesktop: 6.4,
    scrollMultiplierMobile: 5.2,
    maxDPR: 2,
  };

  const ASSET_MANIFEST = [
    {
      file: '1.jpg',
      title: 'Vettore',
      tagline: 'Pure Intent',
      signature: 'Every line drawn to a single purpose.',
      copy: 'A silhouette with nothing left to remove. Vettore carries its power low and its intentions plain — the shortest line between decision and motion.',
      specs: [
        { label: 'Power', value: 631, unit: 'CV' },
        { label: 'Engine', value: 'V10', isText: true },
        { label: 'Weight', value: 1454, unit: 'KG' },
        { label: '0–100', value: 2.9, unit: 'S', decimals: 1 }
      ],
      topSpeed: { value: 325, unit: 'KM/H' },
      accel: { value: 2.9, unit: 'S', decimals: 1 }
    },
    {
      file: '2.jpg',
      title: 'Furia',
      tagline: 'Uncontained',
      signature: 'Temper, given a body.',
      copy: 'Furia does not ask to be noticed — it simply arrives first. A naturally aspirated heart, tuned for the moment restraint becomes unnecessary.',
      specs: [
        { label: 'Power', value: 640, unit: 'CV' },
        { label: 'Engine', value: 'V12', isText: true },
        { label: 'Weight', value: 1525, unit: 'KG' },
        { label: '0–100', value: 2.8, unit: 'S', decimals: 1 }
      ],
      topSpeed: { value: 350, unit: 'KM/H' },
      accel: { value: 2.8, unit: 'S', decimals: 1 }
    },
    {
      file: '3.jpg',
      title: 'Ombra',
      tagline: 'Silent Threat',
      signature: 'Seen only once it has already passed.',
      copy: 'Matte surfaces absorb the light Ombra refuses to reflect. It is the quietest car in the exhibition, and the one every eye follows regardless.',
      specs: [
        { label: 'Power', value: 602, unit: 'CV' },
        { label: 'Engine', value: 'V10', isText: true },
        { label: 'Weight', value: 1422, unit: 'KG' },
        { label: '0–100', value: 3.0, unit: 'S', decimals: 1 }
      ],
      topSpeed: { value: 320, unit: 'KM/H' },
      accel: { value: 3.0, unit: 'S', decimals: 1 }
    },
    {
      file: '4.jpg',
      title: 'Tempesta',
      tagline: 'Elemental Force',
      signature: 'Weather, engineered.',
      copy: 'Tempesta treats the road like a system to be resolved — downforce and torque arriving in the same instant, always in proportion to the corner ahead.',
      specs: [
        { label: 'Power', value: 819, unit: 'CV' },
        { label: 'Engine', value: 'V12 Hybrid', isText: true },
        { label: 'Weight', value: 1595, unit: 'KG' },
        { label: '0–100', value: 2.5, unit: 'S', decimals: 1 }
      ],
      topSpeed: { value: 350, unit: 'KM/H' },
      accel: { value: 2.5, unit: 'S', decimals: 1 }
    },
    {
      file: '5.jpg',
      title: 'Aurea',
      tagline: 'Rarefied Form',
      signature: 'Gold, before it is spent.',
      copy: 'Aurea is built in numbers small enough to name each owner. Its proportions are the closest this workshop comes to jewellery you can drive.',
      specs: [
        { label: 'Power', value: 610, unit: 'CV' },
        { label: 'Engine', value: 'V10', isText: true },
        { label: 'Weight', value: 1460, unit: 'KG' },
        { label: '0–100', value: 2.9, unit: 'S', decimals: 1 }
      ],
      topSpeed: { value: 330, unit: 'KM/H' },
      accel: { value: 2.9, unit: 'S', decimals: 1 }
    },
    {
      file: '6.jpg',
      title: 'Spettro',
      tagline: 'Barely There',
      signature: 'A shape the wind forgets to notice.',
      copy: 'Spettro is tuned as much for what it removes as what it adds — mass shed everywhere it is not earning its place, air let through rather than fought.',
      specs: [
        { label: 'Power', value: 592, unit: 'CV' },
        { label: 'Engine', value: 'V10', isText: true },
        { label: 'Weight', value: 1395, unit: 'KG' },
        { label: '0–100', value: 3.1, unit: 'S', decimals: 1 }
      ],
      topSpeed: { value: 318, unit: 'KM/H' },
      accel: { value: 3.1, unit: 'S', decimals: 1 }
    },
    {
      file: '7.jpg',
      title: 'Zafferano',
      tagline: 'Rare Pigment',
      signature: 'A colour with its own harvest season.',
      copy: 'Named for a pigment as difficult to produce as the finish itself — hand-layered, cured, and polished until the colour reads three shades deep.',
      specs: [
        { label: 'Power', value: 620, unit: 'CV' },
        { label: 'Engine', value: 'V10', isText: true },
        { label: 'Weight', value: 1445, unit: 'KG' },
        { label: '0–100', value: 2.9, unit: 'S', decimals: 1 }
      ],
      topSpeed: { value: 328, unit: 'KM/H' },
      accel: { value: 2.9, unit: 'S', decimals: 1 }
    },
    {
      file: '8.jpg',
      title: 'Eclissi',
      tagline: 'Total Darkness',
      signature: 'The closing statement of the exhibition.',
      copy: 'Eclissi is deliberately the last car in the room — the darkest paint, the widest stance, the final word on what this workshop is capable of.',
      specs: [
        { label: 'Power', value: 780, unit: 'CV' },
        { label: 'Engine', value: 'V12', isText: true },
        { label: 'Weight', value: 1550, unit: 'KG' },
        { label: '0–100', value: 2.6, unit: 'S', decimals: 1 }
      ],
      topSpeed: { value: 349, unit: 'KM/H' },
      accel: { value: 2.6, unit: 'S', decimals: 1 }
    }
  ];

  const GALLERY_IMAGES = [
    { id: "1544636331-e26879cd4d9b", title: "Front 3/4",     cat: "Studio",   desc: "The definitive stance. Light rolls across the wedge silhouette that defined a marque." },
    { id: "1552519507-da3b142c6e3d", title: "Side Profile",  cat: "Editorial", desc: "One uninterrupted line from nose to tail — proportion sculpted by aerodynamics." },
    { id: "1592198084033-aade902d1aae", title: "The Cockpit", cat: "Interior", desc: "Driver-focused geometry. Every surface angled toward a single point of intent." },
    { id: "1503736334956-4c8f8e92946d", title: "Carbon Ceramic", cat: "Wheels", desc: "Forged alloy over carbon-ceramic discs — engineering rendered as jewellery." },
    { id: "1614162692292-7ac56d7f7f1e", title: "Rear 3/4",   cat: "Studio",   desc: "Hexagonal exhausts and diffuser fins — the view most drivers will ever offer." },
    { id: "1583121274602-3e2820c69888", title: "Headlight",  cat: "Detail",   desc: "Y-shaped signature lighting, a nod to the marque's fighter-jet heritage." },
    { id: "1621135802920-133df287f89c", title: "Carbon Weave", cat: "Material", desc: "Exposed carbon fibre — strength woven into a texture of pure obsession." },
    { id: "1502877338535-766e1452684a", title: "Nocturne",   cat: "Night",    desc: "After dark the silhouette becomes pure sculpture, edges traced in light." },
    { id: "1544829099-b9a0c07fad1a",   title: "In Motion",   cat: "Motion",   desc: "Frozen velocity. The moment where design surrenders entirely to physics." },
    { id: "1503376780353-7e6692767b70", title: "Track Day",  cat: "Track",    desc: "Where numbers become sensation — the machine in its natural habitat." },
    { id: "1517994112540-009c47ea476b", title: "The Engine", cat: "Powertrain", desc: "Naturally aspirated architecture — mechanical theatre under glass." },
    { id: "1580273916550-e323be2ae537", title: "Detail Study", cat: "Editorial", desc: "A closing meditation on surface, shadow and the discipline of restraint." }
  ];

  const unsplashSrc = (id, w, q) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=${q || 80}`;

  const isMobile = window.matchMedia(`(max-width: ${CONFIG.mobileBreakpoint}px)`).matches;
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasPrecisePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const gsapOK = typeof gsap !== "undefined";

  const heroFrameName = (i) => `f${String(i).padStart(4, "0")}.jpg`;
  const philosophyFrameName = (i) => `frame${String(i).padStart(3, "0")}.jpg`;

  const heroDirs = isMobile
    ? ["assets/frames-m/", "lamborghini-hero/assets/frames-m/", "../lamborghini-hero/assets/frames-m/"]
    : ["assets/frames-d/", "lamborghini-hero/assets/frames-d/", "../lamborghini-hero/assets/frames-d/"];

  const philosophyDirs = [
    "assets/frames/",
    "../Design Philosophy/assets/frames/",
    "Design Philosophy/assets/frames/",
    "lamborghini-hero/assets/frames/"
  ];

  const imageDirs = [
    "assets/images/",
    "../Featured Models Showcase/assets/images/",
    "Featured Models Showcase/assets/images/",
    "lamborghini-hero/assets/images/"
  ];

  async function resolveDir(candidateList, testFileName) {
    for (const dir of candidateList) {
      const ok = await new Promise((res) => {
        const img = new Image();
        img.onload = () => res(true);
        img.onerror = () => res(false);
        img.src = dir + testFileName;
      });
      if (ok) return dir;
    }
    return candidateList[0];
  }

  /* ------------------------------------------------------------------
     2. PERFORMANCE OPTIMIZER
     ------------------------------------------------------------------ */
  const PerformanceOptimizer = (() => {
    const listeners = new Set();
    let running = true;
    let rafId = null;

    function tick() {
      if (!running) return;
      listeners.forEach((fn) => fn());
      rafId = requestAnimationFrame(tick);
    }

    document.addEventListener("visibilitychange", () => {
      running = !document.hidden;
      if (running && !rafId) {
        rafId = requestAnimationFrame(tick);
      } else if (!running && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    });

    return {
      add(fn) { listeners.add(fn); },
      remove(fn) { listeners.delete(fn); },
      start() { if (!rafId) rafId = requestAnimationFrame(tick); },
      dpr() { return Math.min(window.devicePixelRatio || 1, CONFIG.maxDPR); }
    };
  })();

  /* ------------------------------------------------------------------
     3. LOADER (HERO FRAMES)
     ------------------------------------------------------------------ */
  const Loader = (() => {
    const el = document.getElementById("loader");
    const ringBar = document.getElementById("loader-ring-bar");
    const pctEl = document.getElementById("loader-pct");
    const wordmarkEl = document.getElementById("loader-wordmark");
    const CIRC = 2 * Math.PI * 48;

    function typeset() {
      if (!wordmarkEl) return;
      wordmarkEl.innerHTML = "";
      "LAMBORGHINI".split("").forEach((ch, i) => {
        const span = document.createElement("span");
        span.textContent = ch === " " ? "\u00A0" : ch;
        span.style.animationDelay = `${0.35 + i * 0.045}s`;
        wordmarkEl.appendChild(span);
      });
    }

    function setProgress(loaded, total) {
      const pct = Math.round((loaded / total) * 100);
      if (ringBar) ringBar.style.strokeDashoffset = String(CIRC * (1 - pct / 100));
      if (pctEl) pctEl.textContent = `${pct}%`;
    }

    async function preloadFrames() {
      typeset();
      const validDir = await resolveDir(heroDirs, heroFrameName(0));

      const images = new Array(CONFIG.heroFrames);
      let loaded = 0;

      return new Promise((resolve) => {
        for (let i = 0; i < CONFIG.heroFrames; i++) {
          const img = new Image();
          img.decoding = "async";

          const onSettled = () => {
            loaded++;
            setProgress(loaded, CONFIG.heroFrames);
            if (loaded === CONFIG.heroFrames) {
              Promise.all(
                images.map((im) => (im.decode ? im.decode().catch(() => {}) : Promise.resolve()))
              ).then(() => resolve(images));
            }
          };

          img.onload = onSettled;
          img.onerror = onSettled;
          img.src = validDir + heroFrameName(i);
          images[i] = img;
        }
      });
    }

    function hide() {
      if (el) el.classList.add("is-hidden");
    }

    return { preloadFrames, hide };
  })();

  /* ------------------------------------------------------------------
     4. HERO CANVAS RENDERER
     ------------------------------------------------------------------ */
  const CanvasRenderer = (() => {
    const canvas = document.getElementById("frame-canvas");
    if (!canvas) return { resize() {}, draw() {} };
    const ctx = canvas.getContext("2d", { alpha: false });
    let cssW = 0, cssH = 0;

    function resize() {
      const dpr = PerformanceOptimizer.dpr();
      cssW = window.innerWidth;
      cssH = window.innerHeight;
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function draw(img, index, progress) {
      if (!img || !img.complete || !img.naturalWidth) return;

      const iw = img.naturalWidth, ih = img.naturalHeight;
      const canvasRatio = cssW / cssH, imgRatio = iw / ih;

      let sx, sy, sw, sh;
      if (imgRatio > canvasRatio) {
        sh = ih; sw = ih * canvasRatio; sy = 0; sx = (iw - sw) / 2;
      } else {
        sw = iw; sh = iw / canvasRatio; sx = 0; sy = (ih - sh) / 2;
      }

      const zoom = prefersReduced ? 1 : 1 + progress * 0.07;
      const rotate = prefersReduced ? 0 : Math.sin(progress * Math.PI) * 0.0035;
      const brightness = prefersReduced ? 1 : 0.94 + progress * 0.1;

      ctx.save();
      ctx.filter = `brightness(${brightness.toFixed(3)})`;
      ctx.translate(cssW / 2, cssH / 2);
      ctx.rotate(rotate);
      ctx.scale(zoom, zoom);
      ctx.translate(-cssW / 2, -cssH / 2);
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, cssW, cssH);
      ctx.restore();
    }

    window.addEventListener("resize", resize);
    return { resize, draw };
  })();

  /* ------------------------------------------------------------------
     5. DESIGN PHILOSOPHY FRAMES MODULE
     ------------------------------------------------------------------ */
  const PhilosophyFrames = (() => {
    const canvas = document.getElementById("car-frame-canvas");
    if (!canvas) return { init() {}, setProgress() {} };
    const ctx = canvas.getContext("2d");
    const images = [];
    let currentFrame = 0;

    async function init() {
      const validDir = await resolveDir(philosophyDirs, philosophyFrameName(1));
      for (let i = 1; i <= CONFIG.philosophyFrames; i++) {
        const img = new Image();
        img.src = validDir + philosophyFrameName(i);
        img.onload = () => {
          if (i === 1) {
            resizeCanvas();
            draw(0);
          }
        };
        images.push(img);
      }
    }

    function resizeCanvas() {
      if (!canvas.parentElement) return;
      const displayWidth = canvas.clientWidth || canvas.parentElement.clientWidth || 600;
      const ratio = 500 / 800;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = displayWidth * dpr;
      canvas.height = displayWidth * ratio * dpr;
      canvas.style.height = `${displayWidth * ratio}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function draw(idx) {
      const img = images[idx];
      if (!img || !img.complete || img.naturalWidth === 0) return;
      const w = canvas.clientWidth, h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);
      ctx.drawImage(img, 0, 0, w, h);
    }

    window.addEventListener("resize", () => {
      resizeCanvas();
      draw(currentFrame);
    });

    return {
      init,
      setProgress(progress) {
        const idx = Math.round(gsap.utils.clamp(0, 1, progress) * (CONFIG.philosophyFrames - 1));
        if (idx !== currentFrame) {
          currentFrame = idx;
          draw(idx);
        }
      }
    };
  })();

  /* ------------------------------------------------------------------
     6. THREE.JS AMBIENT ATMOSPHERE
     ------------------------------------------------------------------ */
  const ThreeFX = (() => {
    let renderer, scene, camera, particles, rayMesh;
    let mouseX = 0, mouseY = 0, mouseTX = 0, mouseTY = 0;
    let enabled = !prefersReduced && typeof THREE !== "undefined";

    function init() {
      const canvas = document.getElementById("fx-canvas");
      if (!enabled || !canvas) return;

      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false });
      renderer.setPixelRatio(PerformanceOptimizer.dpr());
      renderer.setSize(window.innerWidth, window.innerHeight, false);

      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 100);
      camera.position.z = 10;

      const count = isMobile ? 90 : 200;
      const geo = new THREE.BufferGeometry();
      const positions = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 22;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
      }
      geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));

      const mat = new THREE.PointsMaterial({
        color: 0xe8ab6f,
        size: 0.035,
        transparent: true,
        opacity: 0.5,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      particles = new THREE.Points(geo, mat);
      scene.add(particles);

      const rayGeo = new THREE.PlaneGeometry(6, 16);
      const rayMat = new THREE.MeshBasicMaterial({
        color: 0xc98a4e,
        transparent: true,
        opacity: 0.05,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      rayMesh = new THREE.Mesh(rayGeo, rayMat);
      rayMesh.position.set(3.2, 1, -4);
      rayMesh.rotation.z = 0.35;
      scene.add(rayMesh);

      window.addEventListener("resize", onResize);
      window.addEventListener("mousemove", onMouseMove, { passive: true });
    }

    function onResize() {
      if (!enabled || !renderer) return;
      renderer.setSize(window.innerWidth, window.innerHeight, false);
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
    }

    function onMouseMove(e) {
      mouseTX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseTY = (e.clientY / window.innerHeight - 0.5) * 2;
    }

    function tick() {
      if (!enabled || !renderer) return;
      mouseX += (mouseTX - mouseX) * 0.04;
      mouseY += (mouseTY - mouseY) * 0.04;

      if (particles) particles.rotation.y += 0.0006;
      camera.position.x = mouseX * 0.4;
      camera.position.y = -mouseY * 0.25;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    }

    return { init, tick };
  })();

  /* ------------------------------------------------------------------
     7. TELEMETRY HUD GAUGE
     ------------------------------------------------------------------ */
  const HUD = (() => {
    const wrap = document.getElementById("hud");
    const svg = document.getElementById("hud-svg");
    const frameReadout = document.getElementById("hud-frame");
    const NUM_TICKS = 28;
    const cx = 48, cy = 140, radius = 40;
    const startAngle = 180, endAngle = 0;
    let ticks = [], needle;

    function polar(angle, r) {
      const rad = (angle * Math.PI) / 180;
      return [cx + r * Math.cos(rad), cy - r * Math.sin(rad)];
    }

    function build() {
      if (!svg) return;
      svg.innerHTML = "";
      ticks = [];

      const ns = "http://www.w3.org/2000/svg";
      for (let i = 0; i < NUM_TICKS; i++) {
        const t = i / (NUM_TICKS - 1);
        const angle = startAngle + (endAngle - startAngle) * t;
        const [x1, y1] = polar(angle, radius - 8);
        const [x2, y2] = polar(angle, radius);
        const line = document.createElementNS(ns, "line");
        line.setAttribute("x1", x1.toFixed(2));
        line.setAttribute("y1", y1.toFixed(2));
        line.setAttribute("x2", x2.toFixed(2));
        line.setAttribute("y2", y2.toFixed(2));
        line.setAttribute("class", "hud-tick");
        svg.appendChild(line);
        ticks.push(line);
      }
      needle = document.createElementNS(ns, "line");
      needle.setAttribute("x1", String(cx));
      needle.setAttribute("y1", String(cy));
      const [nx, ny] = polar(startAngle, radius - 14);
      needle.setAttribute("x2", nx.toFixed(2));
      needle.setAttribute("y2", ny.toFixed(2));
      needle.setAttribute("class", "hud-needle");
      svg.appendChild(needle);
    }

    function update(progress, frameIndex) {
      if (!wrap) return;
      const litCount = Math.round(progress * NUM_TICKS);
      ticks.forEach((tick, i) => tick.classList.toggle("is-lit", i < litCount));
      const angle = startAngle + (endAngle - startAngle) * progress;
      if (needle) needle.style.transform = `rotate(${(startAngle - angle).toFixed(2)}deg)`;
      if (frameReadout) frameReadout.textContent = String(frameIndex).padStart(3, "0");
    }

    function reveal() { if (wrap) wrap.classList.add("is-visible"); }
    return { build, update, reveal };
  })();

  /* ------------------------------------------------------------------
     8. HERO TIMELINE & SCROLL CONTROLLER (REGISTERED 1st IN DOM ORDER)
     ------------------------------------------------------------------ */
  const AnimationTimeline = (() => {
    let tl;
    function build() {
      if (!gsapOK) return null;
      tl = gsap.timeline({ paused: true });

      const veil = "#opening-veil";
      const logo = "#text-logo";
      const model = "#text-model";
      const cards = gsap.utils.toArray("#specs [data-card]");
      const headlineWords = gsap.utils.toArray("#text-headline .line span");
      const scrollCue = "#scroll-cue";

      gsap.set(headlineWords, { autoAlpha: 0, y: 22, filter: "blur(14px)" });

      tl.to(veil, { autoAlpha: 0, duration: 0.05, ease: "none" }, 0);
      tl.to(scrollCue, { autoAlpha: 1, duration: 0.02 }, 0.01);
      tl.to(scrollCue, { autoAlpha: 0, duration: 0.03 }, 0.05);

      tl.to(logo, { autoAlpha: 1, duration: 0.05, ease: "none" }, 0.03);
      tl.to(logo, { autoAlpha: 0, duration: 0.05, ease: "none" }, 0.16);

      tl.fromTo(model, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.06, ease: "none" }, 0.3);
      tl.to(model, { autoAlpha: 0, y: -12, duration: 0.05, ease: "none" }, 0.42);

      cards.forEach((card, i) => {
        const start = 0.46 + i * 0.028;
        tl.fromTo(card, { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, duration: 0.05, ease: "none" }, start);
      });
      tl.to(cards, { autoAlpha: 0, y: -16, duration: 0.05, stagger: 0.012, ease: "none" }, 0.68);

      tl.to(headlineWords, { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 0.07, stagger: 0.03, ease: "none" }, 0.72);
      tl.to(headlineWords, { autoAlpha: 0, filter: "blur(10px)", duration: 0.06, ease: "none" }, 0.9);

      return tl;
    }
    return { build, seek(p) { if (tl) tl.progress(p); } };
  })();

  const ScrollController = (() => {
    let images = [];
    function onProgress(progress) {
      const frameIndex = Math.min(CONFIG.heroFrames - 1, Math.round(progress * (CONFIG.heroFrames - 1)));
      CanvasRenderer.draw(images[frameIndex], frameIndex, progress);
      AnimationTimeline.seek(progress);
      HUD.update(progress, frameIndex + 1);
    }

    function init(loadedImages) {
      images = loadedImages;
      if (!gsapOK || typeof ScrollTrigger === "undefined") {
        onProgress(0);
        HUD.reveal();
        return;
      }

      gsap.registerPlugin(ScrollTrigger);
      const multiplier = isMobile ? CONFIG.scrollMultiplierMobile : CONFIG.scrollMultiplierDesktop;

      ScrollTrigger.create({
        trigger: "#hero",
        start: "top top",
        end: () => `+=${Math.round(window.innerHeight * multiplier)}`,
        pin: true,
        pinSpacing: true,
        scrub: true,
        anticipatePin: 1,
        onUpdate: (self) => onProgress(self.progress),
        onRefresh: (self) => onProgress(self.progress),
      });

      onProgress(0);
      HUD.reveal();
    }
    return { init };
  })();

  /* ------------------------------------------------------------------
     9. DESIGN PHILOSOPHY SCROLL TIMELINE (REGISTERED 2nd IN DOM ORDER)
     ------------------------------------------------------------------ */
  function initPhilosophySection() {
    if (!gsapOK || typeof ScrollTrigger === "undefined") return;
    const section = document.getElementById("philosophy");
    if (!section) return;

    PhilosophyFrames.init();

    const stage = section.querySelector(".philosophy__stage");
    const cards = gsap.utils.toArray("#philosophy .glass-card");

    gsap.set("#philosophy [data-reveal]", { opacity: 0, y: 24 });
    gsap.to("#philosophy [data-reveal]", {
      opacity: 1, y: 0, duration: 1.1, ease: "power3.out", stagger: 0.12,
      scrollTrigger: { trigger: section, start: "top 75%" }
    });

    gsap.set(cards, { opacity: 0, y: 30 });
    gsap.to(cards, {
      opacity: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.15,
      scrollTrigger: { trigger: section, start: "top 65%" }
    });

    if (prefersReduced) return;

    ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "+=120%",
      scrub: 1,
      pin: true,
      pinSpacing: true,
      anticipatePin: 1,
      onUpdate: (self) => {
        PhilosophyFrames.setProgress(self.progress);
        if (stage) gsap.set(stage, { y: -60 * self.progress, scale: 1 + self.progress * 0.05 });
      }
    });
  }

  /* ------------------------------------------------------------------
     10. FEATURED MODELS SHOWCASE TRACK (REGISTERED 3rd IN DOM ORDER)
     ------------------------------------------------------------------ */
  const ShowroomTrack = (() => {
    const showroom = document.getElementById("showroom");
    if (!showroom) return { init() {} };

    const viewport = showroom.querySelector(".showroom__viewport");
    const track = showroom.querySelector('[data-role="track"]');
    const template = document.getElementById("panel-template");
    const progressFill = showroom.querySelector('[data-role="progress-fill"]');
    const progressCurrent = showroom.querySelector('[data-role="progress-current"]');
    const progressTotal = showroom.querySelector('[data-role="progress-total"]');
    const wordmarkLine = showroom.querySelector('[data-role="wordmark-underline"]');

    function pad(n) { return String(n).padStart(2, "0"); }

    async function buildPanels() {
      const validImgDir = await resolveDir(imageDirs, ASSET_MANIFEST[0].file);
      const count = ASSET_MANIFEST.length;
      showroom.dataset.count = String(count);
      if (progressTotal) progressTotal.textContent = pad(count);

      const fragment = document.createDocumentFragment();

      ASSET_MANIFEST.forEach((model, i) => {
        const node = template.content.cloneNode(true);
        const li = node.querySelector(".panel");

        li.querySelector('[data-field="index"]').textContent = pad(i + 1);
        li.querySelector('[data-field="tagline"]').textContent = model.tagline;
        li.querySelector('[data-field="title"]').textContent = model.title;
        li.querySelector('[data-field="signature"]').textContent = model.signature;
        li.querySelector('[data-field="copy"]').textContent = model.copy;
        li.querySelector('[data-field="cta"] .panel__cta-label').textContent = `Configure the ${model.title}`;
        li.querySelector('[data-field="bgnumber"]').textContent = pad(i + 1);

        const img = li.querySelector('[data-field="image"]');
        img.src = validImgDir + model.file;
        img.alt = `The Lamborghini ${model.title}`;

        const specsRoot = li.querySelector('[data-field="specs"]');
        model.specs.forEach((spec) => {
          const dt = document.createElement("dt");
          dt.textContent = spec.label;
          const dd = document.createElement("dd");

          if (spec.isText) {
            dd.textContent = spec.value;
          } else {
            dd.setAttribute("data-count-to", spec.value);
            dd.setAttribute("data-decimals", spec.decimals || 0);
            dd.innerHTML = `<span data-count-target>0</span><span class="unit">${spec.unit || ""}</span>`;
          }
          specsRoot.appendChild(dt);
          specsRoot.appendChild(dd);
        });

        const floatA = li.querySelector('[data-field="topspeed"]');
        floatA.setAttribute("data-count-to", model.topSpeed.value);
        floatA.innerHTML = `<span data-count-target>0</span> <span class="unit">${model.topSpeed.unit}</span>`;

        const floatB = li.querySelector('[data-field="accel"]');
        floatB.setAttribute("data-count-to", model.accel.value);
        floatB.setAttribute("data-decimals", model.accel.decimals || 0);
        floatB.innerHTML = `<span data-count-target>0</span><span class="unit">${model.accel.unit}</span>`;

        fragment.appendChild(node);
      });

      track.appendChild(fragment);
    }

    function animateCount(panel) {
      if (panel.dataset.counted === "true") return;
      const targets = panel.querySelectorAll("[data-count-to]");
      targets.forEach((el) => {
        const to = parseFloat(el.getAttribute("data-count-to"));
        const decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);
        const span = el.querySelector("[data-count-target]");
        if (!span) return;
        const proxy = { val: 0 };
        gsap.to(proxy, {
          val: to, duration: prefersReduced ? 0 : 1.4, ease: "power2.out",
          onUpdate: () => {
            span.textContent = decimals > 0 ? proxy.val.toFixed(decimals) : Math.round(proxy.val);
          }
        });
      });
      panel.dataset.counted = "true";
    }

    function updateProgress(progress, count) {
      const clamped = Math.min(Math.max(progress, 0), 1);
      if (progressFill) progressFill.style.width = `${clamped * 100}%`;
      const current = Math.min(count, Math.max(1, Math.round(clamped * (count - 1)) + 1));
      if (progressCurrent) progressCurrent.textContent = pad(current);
    }

    function initHorizontal() {
      if (!gsapOK || typeof ScrollTrigger === "undefined") return;
      const panels = gsap.utils.toArray("#showroom .panel");

      const scrollTween = gsap.to(track, {
        x: () => -(track.scrollWidth - viewport.clientWidth),
        ease: "none",
        scrollTrigger: {
          trigger: showroom,
          start: "top top",
          end: () => "+=" + (track.scrollWidth - viewport.clientWidth + window.innerHeight * 0.6),
          pin: true,
          pinSpacing: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onEnter: () => showroom.classList.add("is-active"),
          onUpdate: (self) => updateProgress(self.progress, panels.length)
        }
      });

      panels.forEach((panel) => {
        const content = panel.querySelector(".panel__content");
        const frame = panel.querySelector(".panel__frame");
        const floatA = panel.querySelector(".panel__float--a");
        const floatB = panel.querySelector(".panel__float--b");

        gsap.timeline({
          scrollTrigger: {
            trigger: panel,
            containerAnimation: scrollTween,
            start: "left center",
            end: "right center",
            scrub: true,
            onUpdate: (self) => {
              if (self.progress > 0.3 && self.progress < 0.85) animateCount(panel);
            }
          }
        })
        .fromTo(content, { autoAlpha: 0, y: 34 }, { autoAlpha: 1, y: 0, duration: 0.28, ease: "power2.out" }, 0)
        .to(content, { autoAlpha: 0, y: -34, duration: 0.28, ease: "power2.in" }, 0.72)
        .fromTo(floatA, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.3 }, 0.18)
        .fromTo(floatB, { autoAlpha: 0, y: -24 }, { autoAlpha: 1, y: 0, duration: 0.3 }, 0.28);

        if (hasPrecisePointer && !prefersReduced) {
          panel.addEventListener("mousemove", (e) => {
            const rect = panel.getBoundingClientRect();
            const px = (e.clientX - rect.left) / rect.width - 0.5;
            const py = (e.clientY - rect.top) / rect.height - 0.5;
            if (frame) gsap.to(frame, { rotateY: px * 8, rotateX: -py * 8, duration: 0.6, ease: "power2.out" });
            if (floatA) gsap.to(floatA, { x: px * -14, y: py * -10, duration: 0.8, ease: "power2.out" });
            if (floatB) gsap.to(floatB, { x: px * 14, y: py * 10, duration: 0.8, ease: "power2.out" });
          });
          panel.addEventListener("mouseleave", () => {
            if (frame) gsap.to(frame, { rotateY: 0, rotateX: 0, duration: 0.8, ease: "power3.out" });
            if (floatA || floatB) gsap.to([floatA, floatB], { x: 0, y: 0, duration: 0.8, ease: "power3.out" });
          });
        }
      });

      if (wordmarkLine) gsap.to(wordmarkLine, { scaleX: 1, duration: 1, ease: "power3.out", delay: 0.2 });
    }

    async function init() {
      await buildPanels();
      initHorizontal();
    }

    return { init };
  })();

  /* ------------------------------------------------------------------
     11. PERFORMANCE ENGINEERING SECTION (REGISTERED 4th IN DOM ORDER)
     ------------------------------------------------------------------ */
  function initPerformanceSection() {
    if (!gsapOK || typeof ScrollTrigger === "undefined") return;
    const perfSection = document.getElementById("performance-engineering");
    if (!perfSection) return;

    const perfPin = perfSection.querySelector(".perf__pin");
    const frameInner = document.getElementById("perfFrameInner");
    const seqItems = gsap.utils.toArray("#performance-engineering [data-seq]");
    const seqImages = seqItems.map((item) => item.querySelector(".perf__image"));
    const perfCards = gsap.utils.toArray("#performance-engineering [data-card]");
    const countEls = gsap.utils.toArray("#performance-engineering [data-count]");
    const lines = gsap.utils.toArray("#performance-engineering [data-line]");
    const cta = document.getElementById("perfCta");

    function animatePerfCount(el, { duration = 1.4, delay = 0 } = {}) {
      const target = parseFloat(el.dataset.count);
      const decimals = parseInt(el.dataset.decimals || "0", 10);
      if (Number.isNaN(target)) return;
      const state = { v: 0 };
      gsap.to(state, {
        v: target, duration, delay, ease: "power2.out",
        onUpdate: () => { el.textContent = state.v.toFixed(decimals); }
      });
    }

    gsap.set(lines, { autoAlpha: 1 });
    gsap.timeline({
      scrollTrigger: { trigger: perfSection, start: "top 70%" },
      defaults: { ease: "power3.out" }
    })
    .fromTo("#performance-engineering .perf__eyebrow", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 })
    .fromTo("#performance-engineering .perf__eyebrow-line", { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: "power2.inOut" }, "<")
    .fromTo(lines, { yPercent: 120, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.9, stagger: 0.12 }, "-=0.2")
    .fromTo([".perf__copy", ".perf__highlights", ".perf__cta", ".perf__scroll-cue"], { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.1 }, "-=0.5")
    .fromTo(frameInner, { autoAlpha: 0, scale: 0.94 }, { autoAlpha: 1, scale: 1, duration: 1 }, "-=0.9")
    .add(() => {
      countEls.filter((el) => el.closest(".perf__highlights")).forEach((el) => animatePerfCount(el, { duration: 1.2 }));
    }, "-=0.6");

    let cardsPlayed = false;
    function playCardsIn() {
      if (cardsPlayed) return;
      cardsPlayed = true;
      gsap.to(perfCards, { autoAlpha: 1, y: 0, scale: 1, duration: 0.8, stagger: 0.12, ease: "back.out(1.6)" });
      countEls.filter((el) => el.closest(".perf__card")).forEach((el, i) => animatePerfCount(el, { duration: 1.1, delay: i * 0.08 }));
    }

    if (!prefersReduced && !isMobile) {
      ScrollTrigger.create({
        trigger: perfSection,
        start: "top top",
        end: "+=240%",
        pin: perfPin,
        pinSpacing: true,
        anticipatePin: 1,
      });

      const storyTl = gsap.timeline({
        scrollTrigger: {
          trigger: perfSection,
          start: "top top",
          end: "+=240%",
          scrub: 0.6,
        }
      });

      storyTl.to("#performance-engineering .perf__ghost-type", { yPercent: -8, autoAlpha: 0.6, duration: 1 }, 0);

      const segment = 1 / seqItems.length;
      const overlap = segment * 0.35;
      seqItems.forEach((item, i) => {
        const start = i * segment;
        const end = start + segment + (i < seqItems.length - 1 ? overlap : 0);
        const img = seqImages[i];
        if (img) storyTl.to(img, { scale: 1.22, duration: end - start, ease: "none" }, start);
        if (i > 0) {
          storyTl
            .set(item, { zIndex: 2 }, start - overlap)
            .to(item, { opacity: 1, duration: overlap, ease: "none" }, start - overlap)
            .to(seqItems[i - 1], { opacity: 0, duration: overlap, ease: "none" }, start - overlap);
        }
      });

      ScrollTrigger.create({
        trigger: perfSection,
        start: "top 40%",
        onEnter: playCardsIn,
        onEnterBack: playCardsIn
      });
    } else {
      if (seqImages[0]) gsap.set(seqImages[0], { scale: 1.1 });
      ScrollTrigger.create({
        trigger: perfSection,
        start: "top 60%",
        onEnter: playCardsIn,
        once: true
      });
    }

    if (hasPrecisePointer && !prefersReduced) {
      const perfFrame = document.getElementById("perfFrame");
      const perfGlow = document.getElementById("perfGlow");

      perfSection.addEventListener("mousemove", (e) => {
        if (perfGlow) gsap.to(perfGlow, { x: e.clientX - window.innerWidth / 2, y: e.clientY - window.innerHeight / 2, duration: 0.7, ease: "power3.out" });
        if (perfFrame) {
          const rect = perfFrame.getBoundingClientRect();
          const px = (e.clientX - rect.left) / rect.width - 0.5;
          const py = (e.clientY - rect.top) / rect.height - 0.5;
          gsap.to(frameInner, { rotateY: px * 10, rotateX: -py * 10, duration: 0.6, ease: "power3.out" });
        }
      });

      if (perfFrame) {
        perfFrame.addEventListener("mouseleave", () => {
          gsap.to(frameInner, { rotateY: 0, rotateX: 0, duration: 0.8, ease: "power3.out" });
        });
      }
    }

    if (cta) {
      cta.addEventListener("click", (e) => {
        const ripple = cta.querySelector(".perf__cta-ripple");
        if (!ripple) return;
        const rect = cta.getBoundingClientRect();
        gsap.set(ripple, { x: e.clientX - rect.left, y: e.clientY - rect.top, xPercent: -50, yPercent: -50, scale: 0, opacity: 0.6 });
        gsap.to(ripple, { scale: 26, opacity: 0, duration: 0.8, ease: "power2.out" });
      });
    }
  }

  /* ------------------------------------------------------------------
     12. EXTERIOR DETAILS / INTERIOR COCKPIT SECTION (REGISTERED 5th IN DOM ORDER)
     ------------------------------------------------------------------ */
  function initInteriorSection() {
    if (!gsapOK || typeof ScrollTrigger === "undefined") return;
    const section = document.getElementById("interior-experience");
    if (!section) return;

    const intImages = gsap.utils.toArray("#interior-experience .interior-img");
    const progressFill = section.querySelector(".interior-progress-fill");
    const progressLabels = gsap.utils.toArray("#interior-experience .interior-progress-labels li");
    const stageCount = intImages.length;
    const intCards = gsap.utils.toArray("#interior-experience .interior-card");

    function setActiveStage(index) {
      intImages.forEach((img, i) => img.classList.toggle("is-active", i === index));
      progressLabels.forEach((label, i) => label.classList.toggle("is-active", i === index));
    }

    if (!isMobile && !prefersReduced) {
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "+=260%",
        pin: true,
        pinSpacing: true,
        scrub: 1,
        anticipatePin: 1,
        onUpdate(self) {
          const raw = self.progress * (stageCount - 1);
          const index = Math.min(stageCount - 1, Math.round(raw));
          setActiveStage(index);
          if (progressFill) gsap.to(progressFill, { width: `${self.progress * 100}%`, duration: 0.2, overwrite: "auto" });
        }
      });

      intImages.forEach((img, i) => {
        const segment = 1 / stageCount;
        const start = i * segment;
        gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=260%",
            scrub: 1
          }
        }).fromTo(img,
          { scale: 1.16, filter: "blur(10px)" },
          { scale: 1.02, filter: "blur(0px)", ease: "none", duration: segment },
          start
        );
      });

      gsap.to("#interior-experience .interior-image-stage", {
        scale: 1.03,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=260%",
          scrub: 1
        }
      });
    } else {
      intImages.forEach((img, i) => {
        gsap.set(img, { opacity: i === 0 ? 1 : 0, scale: 1, filter: "blur(0px)" });
        if (i > 0) {
          ScrollTrigger.create({
            trigger: img,
            start: "top 70%",
            onEnter: () => setActiveStage(i)
          });
        }
      });
    }

    gsap.from("#interior-experience .interior-eyebrow, #interior-experience .interior-heading-row, #interior-experience .interior-copy, #interior-experience .interior-cta, #interior-experience .interior-progress", {
      y: 26,
      opacity: 0,
      duration: 0.9,
      ease: "power3.out",
      stagger: 0.08,
      scrollTrigger: {
        trigger: section,
        start: "top 75%"
      }
    });

    gsap.from(intCards, {
      opacity: 0,
      y: 30,
      scale: 0.94,
      duration: 0.8,
      ease: "power3.out",
      stagger: 0.1,
      scrollTrigger: {
        trigger: section,
        start: "top 70%"
      }
    });

    if (!prefersReduced) {
      intCards.forEach((card, i) => {
        gsap.to(card, {
          y: "+=10",
          duration: 3 + i * 0.4,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
          delay: i * 0.2
        });
      });
    }

    if (hasPrecisePointer && !prefersReduced) {
      const stage = section.querySelector("[data-tilt]");
      section.addEventListener("mousemove", (e) => {
        const rect = section.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        if (stage) gsap.to(stage, { rotateY: px * 8, rotateX: -py * 8, duration: 0.6, ease: "power2.out", overwrite: "auto" });
        intCards.forEach((card, i) => {
          const depth = 10 + i * 6;
          gsap.to(card, { x: px * depth, y: `+=${py * depth * 0.4}`, duration: 0.8, ease: "power2.out", overwrite: "auto" });
        });
      });
      section.addEventListener("mouseleave", () => {
        if (stage) gsap.to(stage, { rotateY: 0, rotateX: 0, duration: 0.8, ease: "power3.out" });
      });
    }

    const intCta = section.querySelector(".interior-cta");
    if (intCta) {
      intCta.addEventListener("click", (e) => {
        const rect = intCta.getBoundingClientRect();
        const ripple = intCta.querySelector(".interior-cta-ripple");
        if (ripple) {
          ripple.style.left = `${e.clientX - rect.left}px`;
          ripple.style.top = `${e.clientY - rect.top}px`;
          ripple.style.width = "10px";
          ripple.style.height = "10px";
          ripple.style.marginLeft = "-5px";
          ripple.style.marginTop = "-5px";
          ripple.classList.remove("is-active");
          void ripple.offsetWidth;
          ripple.classList.add("is-active");
        }
      });
    }

    (function initInteriorParticles() {
      const canvas = document.getElementById("interior-particles");
      if (!canvas || typeof THREE === "undefined" || prefersReduced) return;

      const count = isMobile ? 35 : 90;
      const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
      renderer.setPixelRatio(PerformanceOptimizer.dpr());

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
      camera.position.z = 10;

      const geo = new THREE.BufferGeometry();
      const pos = new Float32Array(count * 3);
      const speeds = new Float32Array(count);

      for (let i = 0; i < count; i++) {
        pos[i * 3] = (Math.random() - 0.5) * 20;
        pos[i * 3 + 1] = (Math.random() - 0.5) * 12;
        pos[i * 3 + 2] = (Math.random() - 0.5) * 8;
        speeds[i] = 0.04 + Math.random() * 0.07;
      }
      geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));

      const mat = new THREE.PointsMaterial({
        color: 0x2a724c,
        size: 0.035,
        transparent: true,
        opacity: 0.5,
        depthWrite: false
      });
      const points = new THREE.Points(geo, mat);
      scene.add(points);

      function resize() {
        const w = section.clientWidth || window.innerWidth;
        const h = section.clientHeight || window.innerHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      }
      resize();
      window.addEventListener("resize", resize);

      let raf;
      function animate() {
        raf = requestAnimationFrame(animate);
        const positionAttr = geo.attributes.position;
        for (let i = 0; i < count; i++) {
          positionAttr.array[i * 3 + 1] += speeds[i] * 0.01;
          if (positionAttr.array[i * 3 + 1] > 6) positionAttr.array[i * 3 + 1] = -6;
        }
        positionAttr.needsUpdate = true;
        points.rotation.y += 0.0006;
        renderer.render(scene, camera);
      }

      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (!raf) animate();
          } else {
            cancelAnimationFrame(raf);
            raf = null;
          }
        });
      }, { threshold: 0.05 });
      observer.observe(section);
    })();

    setActiveStage(0);
  }

  /* ------------------------------------------------------------------
     13. CINEMATIC TRANSITION BRIDGE (INTERIOR TO DRIVING)
     ------------------------------------------------------------------ */
  function initCinematicTransition() {
    if (!gsapOK || typeof ScrollTrigger === "undefined" || prefersReduced) return;
    const bridge = document.getElementById("cinematicBridge");
    const intSection = document.getElementById("interior-experience");
    const drvSection = document.getElementById("driving-experience");

    if (!bridge || !intSection || !drvSection) return;

    const beam = bridge.querySelector(".cinematic-bridge__beam");
    const glow = bridge.querySelector(".cinematic-bridge__glow");
    const drvStage0 = drvSection.querySelector('.driving-frame[data-stage="0"] .driving-img');

    gsap.timeline({
      scrollTrigger: {
        trigger: bridge,
        start: "top 80%",
        end: "bottom 20%",
        scrub: 0.8
      }
    })
    .fromTo(beam, { scaleY: 0, opacity: 0.2 }, { scaleY: 1, opacity: 1, ease: "power2.out" })
    .fromTo(glow, { scale: 0.6, opacity: 0 }, { scale: 1.2, opacity: 0.8, ease: "power2.out" }, 0)
    .fromTo(drvStage0, { scale: 1.24, filter: "blur(14px)" }, { scale: 1.02, filter: "blur(0px)", ease: "power2.out" }, 0.2);
  }

  /* ------------------------------------------------------------------
     14. DRIVING EXPERIENCE SECTION (REGISTERED 6th IN DOM ORDER)
     ------------------------------------------------------------------ */
  function initDrivingSection() {
    if (!gsapOK || typeof ScrollTrigger === "undefined") return;
    const section = document.getElementById("driving-experience");
    if (!section) return;

    const drvFrames = gsap.utils.toArray("#driving-experience .driving-frame");
    const progressFill = section.querySelector(".driving-progress-fill");
    const progressLabels = gsap.utils.toArray("#driving-experience .driving-progress-labels li");
    const speedlines = section.querySelector(".driving-speedlines");
    const speedValueEl = section.querySelector('[data-telemetry="speed"]');
    const gearValueEl = section.querySelector('[data-telemetry="gear"]');
    const frameCount = drvFrames.length;

    const telemetryCurve = [
      { speed: 0,   gear: "N" },
      { speed: 140, gear: "3" },
      { speed: 260, gear: "5" },
      { speed: 190, gear: "4" },
      { speed: 230, gear: "6" },
    ];

    function setActiveStage(index) {
      drvFrames.forEach((frame, i) => frame.classList.toggle("is-active", i === index));
      progressLabels.forEach((label, i) => label.classList.toggle("is-active", i === index));
    }

    function updateTelemetry(progress) {
      const raw = progress * (telemetryCurve.length - 1);
      const i = Math.min(telemetryCurve.length - 2, Math.floor(raw));
      const t = raw - i;
      const a = telemetryCurve[i];
      const b = telemetryCurve[i + 1];
      const speed = Math.round(a.speed + (b.speed - a.speed) * t);
      if (speedValueEl) speedValueEl.textContent = speed;
      if (gearValueEl) gearValueEl.textContent = t > 0.5 ? b.gear : a.gear;
    }

    if (!isMobile && !prefersReduced) {
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "+=280%",
        pin: true,
        pinSpacing: true,
        scrub: 1,
        anticipatePin: 1,
        onUpdate(self) {
          const raw = self.progress * (frameCount - 1);
          const index = Math.min(frameCount - 1, Math.round(raw));
          setActiveStage(index);
          updateTelemetry(self.progress);
          if (progressFill) gsap.to(progressFill, { width: `${self.progress * 100}%`, duration: 0.2, overwrite: "auto" });

          const intensity = Math.sin(Math.min(self.progress * 1.15, 1) * Math.PI);
          if (speedlines) gsap.to(speedlines, { opacity: intensity * 0.22, duration: 0.15, overwrite: "auto" });
        }
      });

      drvFrames.forEach((frame, i) => {
        const img = frame.querySelector(".driving-img");
        const segment = 1 / frameCount;
        const start = i * segment;
        gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=280%",
            scrub: 1
          }
        }).fromTo(img,
          { scale: 1.18, filter: "blur(11px)" },
          { scale: 1.02, filter: "blur(0px)", ease: "none", duration: segment },
          start
        );
      });

      gsap.to("#driving-experience .driving-image-stage", {
        scale: 1.03,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=280%",
          scrub: 1
        }
      });
    } else {
      drvFrames.forEach((frame, i) => {
        gsap.set(frame, { opacity: i === 0 ? 1 : 0 });
        const img = frame.querySelector(".driving-img");
        if (img) gsap.set(img, { scale: 1, filter: "blur(0px)" });
        if (i > 0) {
          ScrollTrigger.create({
            trigger: frame,
            start: "top 70%",
            onEnter: () => {
              setActiveStage(i);
              updateTelemetry(i / (frameCount - 1));
            }
          });
        }
      });
      updateTelemetry(0);
    }

    gsap.from("#driving-experience .driving-eyebrow, #driving-experience .driving-heading-row, #driving-experience .driving-copy, #driving-experience .driving-cta, #driving-experience .driving-progress, #driving-experience .driving-telemetry", {
      y: 26,
      opacity: 0,
      duration: 0.9,
      ease: "power3.out",
      stagger: 0.08,
      scrollTrigger: {
        trigger: section,
        start: "top 75%"
      }
    });

    drvFrames.forEach((frame) => {
      const card = frame.querySelector(".driving-card");
      if (!card) return;
      gsap.fromTo(card,
        { opacity: 0, y: 24, scale: 0.94 },
        {
          opacity: 1, y: 0, scale: 1,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 70%"
          }
        }
      );

      if (!prefersReduced) {
        gsap.to(card, {
          y: "+=8",
          duration: 3.2,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true
        });
      }
    });

    if (hasPrecisePointer && !prefersReduced) {
      const stage = section.querySelector("[data-tilt]");
      section.addEventListener("mousemove", (e) => {
        const rect = section.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        if (stage) gsap.to(stage, { rotateY: px * 7, rotateX: py * -7, duration: 0.6, ease: "power2.out", overwrite: "auto" });

        const activeCard = section.querySelector(".driving-frame.is-active .driving-card");
        if (activeCard) {
          gsap.to(activeCard, { x: px * 14, y: `+=${py * 6}`, duration: 0.8, ease: "power2.out", overwrite: "auto" });
        }
      });
      section.addEventListener("mouseleave", () => {
        if (stage) gsap.to(stage, { rotateY: 0, rotateX: 0, duration: 0.8, ease: "power3.out" });
      });
    }

    const drvCta = section.querySelector(".driving-cta");
    if (drvCta) {
      drvCta.addEventListener("click", (e) => {
        const rect = drvCta.getBoundingClientRect();
        const ripple = drvCta.querySelector(".driving-cta-ripple");
        if (ripple) {
          ripple.style.left = `${e.clientX - rect.left}px`;
          ripple.style.top = `${e.clientY - rect.top}px`;
          ripple.style.width = "10px";
          ripple.style.height = "10px";
          ripple.style.marginLeft = "-5px";
          ripple.style.marginTop = "-5px";
          ripple.classList.remove("is-active");
          void ripple.offsetWidth;
          ripple.classList.add("is-active");
        }
      });
    }

    (function initDrivingParticles() {
      const canvas = document.getElementById("driving-particles");
      if (!canvas || typeof THREE === "undefined" || prefersReduced) return;

      const count = isMobile ? 40 : 120;
      const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
      renderer.setPixelRatio(PerformanceOptimizer.dpr());

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
      camera.position.z = 10;

      const geo = new THREE.BufferGeometry();
      const pos = new Float32Array(count * 3);
      const speeds = new Float32Array(count);

      for (let i = 0; i < count; i++) {
        pos[i * 3] = (Math.random() - 0.5) * 22;
        pos[i * 3 + 1] = (Math.random() - 0.5) * 12;
        pos[i * 3 + 2] = (Math.random() - 0.5) * 8;
        speeds[i] = 0.06 + Math.random() * 0.12;
      }
      geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));

      const mat = new THREE.PointsMaterial({
        color: 0x2a724c,
        size: 0.03,
        transparent: true,
        opacity: 0.45,
        depthWrite: false
      });
      const points = new THREE.Points(geo, mat);
      scene.add(points);

      let windMultiplier = 1;
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "+=280%",
        onUpdate(self) { windMultiplier = 1 + self.progress * 3.5; }
      });

      function resize() {
        const w = section.clientWidth || window.innerWidth;
        const h = section.clientHeight || window.innerHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      }
      resize();
      window.addEventListener("resize", resize);

      let raf;
      function animate() {
        raf = requestAnimationFrame(animate);
        const posAttr = geo.attributes.position;
        for (let i = 0; i < count; i++) {
          posAttr.array[i * 3] -= speeds[i] * windMultiplier * 0.04;
          if (posAttr.array[i * 3] < -11) posAttr.array[i * 3] = 11;
        }
        posAttr.needsUpdate = true;
        renderer.render(scene, camera);
      }

      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (!raf) animate();
          } else {
            cancelAnimationFrame(raf);
            raf = null;
          }
        });
      }, { threshold: 0.05 });
      observer.observe(section);
    })();

    setActiveStage(0);
  }

  /* ------------------------------------------------------------------
     15. TECHNOLOGY & INNOVATION SECTION (REGISTERED 7th IN DOM ORDER)
     ------------------------------------------------------------------ */
  function initTechnologySection() {
    if (!gsapOK || typeof ScrollTrigger === "undefined") return;
    const section = document.getElementById("technology-innovation");
    if (!section) return;

    const frames = gsap.utils.toArray("#technology-innovation .tech-frame");
    const progressFill = section.querySelector(".tech-progress-fill");
    const progressLabels = gsap.utils.toArray("#technology-innovation .tech-progress-labels li");
    const frameCount = frames.length;

    function setActiveStage(index) {
      frames.forEach((frame, i) => frame.classList.toggle("is-active", i === index));
      progressLabels.forEach((label, i) => label.classList.toggle("is-active", i === index));
    }

    if (!isMobile && !prefersReduced) {
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "+=260%",
        pin: true,
        pinSpacing: true,
        scrub: 1,
        anticipatePin: 1,
        onUpdate(self) {
          const raw = self.progress * (frameCount - 1);
          const index = Math.min(frameCount - 1, Math.round(raw));
          setActiveStage(index);
          if (progressFill) gsap.to(progressFill, { width: `${self.progress * 100}%`, duration: 0.2, overwrite: "auto" });
        }
      });

      frames.forEach((frame, i) => {
        const img = frame.querySelector(".tech-img");
        const segment = 1 / frameCount;
        const start = i * segment;
        gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=260%",
            scrub: 1,
          }
        }).fromTo(img,
          { scale: 1.14 },
          { scale: 1.02, ease: "none", duration: segment },
          start
        );
      });

      gsap.to("#technology-innovation .tech-image-stage", {
        scale: 1.02,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=260%",
          scrub: 1,
        }
      });
    } else {
      frames.forEach((frame, i) => {
        gsap.set(frame, { opacity: i === 0 ? 1 : 0 });
        const img = frame.querySelector(".tech-img");
        if (img) gsap.set(img, { scale: 1 });
        if (i > 0) {
          ScrollTrigger.create({
            trigger: frame,
            start: "top 70%",
            onEnter: () => setActiveStage(i),
          });
        }
      });
    }

    gsap.from("#technology-innovation .tech-eyebrow, #technology-innovation .tech-heading-row, #technology-innovation .tech-copy, #technology-innovation .tech-cta, #technology-innovation .tech-progress", {
      y: 26,
      opacity: 0,
      duration: 0.9,
      ease: "power3.out",
      stagger: 0.08,
      scrollTrigger: { trigger: section, start: "top 75%" }
    });

    frames.forEach((frame) => {
      const card = frame.querySelector(".tech-card");
      if (!card) return;
      gsap.fromTo(card,
        { opacity: 0, y: 24, scale: 0.94 },
        {
          opacity: 1, y: 0, scale: 1,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: { trigger: section, start: "top 70%" }
        }
      );
      if (!prefersReduced) {
        gsap.to(card, {
          y: "+=8",
          duration: 3.2,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        });
      }
    });

    // Live HUD Data loopers
    (function driveGaugeCard() {
      const frame = frames[0];
      if (!frame) return;
      const speedEl = frame.querySelector('[data-live="speed"]');
      const rpmEl = frame.querySelector('[data-live="rpm"]');
      const rpmBar = frame.querySelector('[data-live="rpmbar"]');
      const state = { speed: 0, rpm: 0 };

      gsap.to(state, {
        speed: 312,
        rpm: 8.4,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        onUpdate() {
          if (speedEl) speedEl.textContent = Math.round(state.speed);
          if (rpmEl) rpmEl.textContent = state.rpm.toFixed(1);
          if (rpmBar) rpmBar.style.width = `${Math.min(100, (state.rpm / 8.7) * 100)}%`;
        }
      });
    })();

    (function driveModeCard() {
      const frame = frames[1];
      if (!frame) return;
      const pills = gsap.utils.toArray(".tech-mode-pill", frame);
      if (!pills.length) return;
      let i = 0;
      function cycle() {
        pills.forEach((p, idx) => p.classList.toggle("is-active", idx === i));
        i = (i + 1) % pills.length;
      }
      cycle();
      setInterval(cycle, 1800);
    })();

    (function connectivityCard() {
      const frame = frames[2];
      if (!frame) return;
      const bars = gsap.utils.toArray(".tech-card-signal i", frame);
      if (!bars.length) return;
      let level = 0;
      function pulse() {
        level = (level % bars.length) + 1;
        bars.forEach((bar, idx) => bar.classList.toggle("is-active", idx < level));
      }
      pulse();
      setInterval(pulse, 900);
    })();

    (function telemetryCard() {
      const frame = frames[3];
      if (!frame) return;
      const gForceEl = frame.querySelector('[data-live="gforce"]');
      const lapEl = frame.querySelector('[data-live="laptime"]');
      const state = { g: 0.2, lap: 102 };

      gsap.to(state, {
        g: 1.4,
        duration: 2.6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        onUpdate() {
          if (gForceEl) gForceEl.textContent = state.g.toFixed(1);
        }
      });

      setInterval(() => {
        state.lap += 0.1;
        if (state.lap > 105) state.lap = 100.8;
        const minutes = Math.floor(state.lap / 60);
        const seconds = (state.lap % 60).toFixed(1).padStart(4, "0");
        if (lapEl) lapEl.textContent = `${minutes}:${seconds}`;
      }, 150);
    })();

    (function powerDistributionCard() {
      const frame = frames[4];
      if (!frame) return;
      const frontBar = frame.querySelector('[data-live="front"]');
      const rearBar = frame.querySelector('[data-live="rear"]');
      const state = { front: 30, rear: 70 };

      gsap.to(state, {
        front: 42,
        rear: 58,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        onUpdate() {
          if (frontBar) frontBar.style.height = `${state.front}%`;
          if (rearBar) rearBar.style.height = `${state.rear}%`;
        }
      });
    })();

    if (hasPrecisePointer && !prefersReduced) {
      const stage = section.querySelector("[data-tilt]");
      section.addEventListener("mousemove", (e) => {
        const rect = section.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        if (stage) gsap.to(stage, { rotateY: px * 7, rotateX: -py * -7, duration: 0.6, ease: "power2.out", overwrite: "auto" });

        const activeCard = section.querySelector(".tech-frame.is-active .tech-card");
        if (activeCard) {
          gsap.to(activeCard, { x: px * 14, y: `+=${py * 6}`, duration: 0.8, ease: "power2.out", overwrite: "auto" });
        }
      });
      section.addEventListener("mouseleave", () => {
        if (stage) gsap.to(stage, { rotateY: 0, rotateX: 0, duration: 0.8, ease: "power3.out" });
      });
    }

    const techCta = section.querySelector(".tech-cta");
    if (techCta) {
      techCta.addEventListener("click", (e) => {
        const rect = techCta.getBoundingClientRect();
        const ripple = techCta.querySelector(".tech-cta-ripple");
        if (ripple) {
          ripple.style.left = `${e.clientX - rect.left}px`;
          ripple.style.top = `${e.clientY - rect.top}px`;
          ripple.style.width = "10px";
          ripple.style.height = "10px";
          ripple.style.marginLeft = "-5px";
          ripple.style.marginTop = "-5px";
          ripple.classList.remove("is-active");
          void ripple.offsetWidth;
          ripple.classList.add("is-active");
        }
      });
    }

    (function initTechParticles() {
      const canvas = document.getElementById("tech-particles");
      if (!canvas || typeof THREE === "undefined" || prefersReduced) return;

      const count = isMobile ? 35 : 95;
      const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
      renderer.setPixelRatio(PerformanceOptimizer.dpr());

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
      camera.position.z = 10;

      const geo = new THREE.BufferGeometry();
      const pos = new Float32Array(count * 3);
      const speeds = new Float32Array(count);

      for (let i = 0; i < count; i++) {
        pos[i * 3] = (Math.random() - 0.5) * 22;
        pos[i * 3 + 1] = (Math.random() - 0.5) * 12;
        pos[i * 3 + 2] = (Math.random() - 0.5) * 8;
        speeds[i] = 0.04 + Math.random() * 0.08;
      }
      geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));

      const mat = new THREE.PointsMaterial({
        color: 0x2a724c,
        size: 0.032,
        transparent: true,
        opacity: 0.5,
        depthWrite: false
      });
      const points = new THREE.Points(geo, mat);
      scene.add(points);

      function resize() {
        const w = section.clientWidth || window.innerWidth;
        const h = section.clientHeight || window.innerHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      }
      resize();
      window.addEventListener("resize", resize);

      let raf;
      function animate() {
        raf = requestAnimationFrame(animate);
        const posAttr = geo.attributes.position;
        for (let i = 0; i < count; i++) {
          posAttr.array[i * 3 + 1] += speeds[i] * 0.01;
          if (posAttr.array[i * 3 + 1] > 6) posAttr.array[i * 3 + 1] = -6;
        }
        posAttr.needsUpdate = true;
        points.rotation.y += 0.0005;
        renderer.render(scene, camera);
      }

      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (!raf) animate();
          } else {
            cancelAnimationFrame(raf);
            raf = null;
          }
        });
      }, { threshold: 0.05 });
      observer.observe(section);
    })();

    setActiveStage(0);
  }

  /* ------------------------------------------------------------------
     16. LAMBORGHINI LEGACY TIMELINE SECTION (REGISTERED 8th IN DOM ORDER)
     ------------------------------------------------------------------ */
  function initLegacySection() {
    if (!gsapOK || typeof ScrollTrigger === "undefined") return;
    const section = document.getElementById("legacy-timeline");
    if (!section) return;

    const stage = document.getElementById("legacy-stage");
    const track = document.getElementById("legacy-track");
    const panels = gsap.utils.toArray("#legacy-timeline .legacy__panel");
    const megaYear = document.getElementById("legacy-mega-year");
    const railFill = document.getElementById("legacy-rail-fill");
    const railMarks = gsap.utils.toArray("#legacy-timeline .legacy__rail-mark");
    const cursorGlow = document.getElementById("legacy-cursor-glow");
    const particleCanvas = document.getElementById("legacy-particles");

    const YEAR_LABELS = panels.map((p) => p.dataset.year || "1963");

    function setActiveIndex(index) {
      if (megaYear && YEAR_LABELS[index]) {
        megaYear.textContent = YEAR_LABELS[index];
      }
      railMarks.forEach((mark, i) => {
        mark.classList.remove("is-active", "is-past", "is-future");
        const btn = mark.querySelector("button");
        if (i === index) {
          mark.classList.add("is-active");
          if (btn) btn.setAttribute("aria-current", "true");
        } else {
          mark.classList.add(i < index ? "is-past" : "is-future");
          if (btn) btn.removeAttribute("aria-current");
        }
      });
      if (railFill && panels.length > 1) {
        const pct = (index / (panels.length - 1)) * 100;
        railFill.style.width = `${pct}%`;
      }
    }

    if (!isMobile && !prefersReduced && track && panels.length > 0) {
      const getScrollDistance = () => track.scrollWidth - window.innerWidth;

      const tween = gsap.to(track, {
        x: () => -getScrollDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: stage,
          start: "top top",
          end: () => "+=" + (getScrollDistance() * 1.15),
          scrub: 1,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const idx = Math.min(
              panels.length - 1,
              Math.round(self.progress * (panels.length - 1))
            );
            setActiveIndex(idx);
          }
        }
      });

      panels.forEach((panel) => {
        const media = panel.querySelector(".legacy__panel-media");
        const copyEls = panel.querySelectorAll(".legacy__panel-label, .legacy__panel-year, .legacy__panel-heading, .legacy__panel-story, .legacy__panel-final-line");
        const cards = panel.querySelectorAll(".legacy__card");

        gsap.fromTo(media,
          { scale: 1.18, opacity: 0.4 },
          {
            scale: 1, opacity: 1, ease: "power2.out",
            scrollTrigger: {
              trigger: panel,
              containerAnimation: tween,
              start: "left 85%",
              end: "left 35%",
              scrub: true
            }
          }
        );

        gsap.fromTo(copyEls,
          { y: 40, opacity: 0 },
          {
            y: 0, opacity: 1, stagger: 0.06, ease: "power2.out",
            scrollTrigger: {
              trigger: panel,
              containerAnimation: tween,
              start: "left 80%",
              end: "left 45%",
              scrub: true
            }
          }
        );

        gsap.fromTo(cards,
          { y: 30, opacity: 0 },
          {
            y: 0, opacity: 1, stagger: 0.08, ease: "power2.out",
            scrollTrigger: {
              trigger: panel,
              containerAnimation: tween,
              start: "left 65%",
              end: "left 30%",
              scrub: true
            }
          }
        );

        gsap.to(media, {
          scale: 1.06,
          ease: "none",
          scrollTrigger: {
            trigger: panel,
            containerAnimation: tween,
            start: "left 20%",
            end: "right 20%",
            scrub: true
          }
        });
      });

      gsap.fromTo(".legacy__rail", { opacity: 0, y: -12 }, {
        opacity: 1, y: 0, duration: 0.6, ease: "power2.out",
        scrollTrigger: { trigger: stage, start: "top 90%" }
      });
    } else {
      panels.forEach((panel, i) => {
        const media = panel.querySelector(".legacy__panel-media");
        const copyEls = panel.querySelectorAll(".legacy__panel-label, .legacy__panel-year, .legacy__panel-heading, .legacy__panel-story, .legacy__panel-final-line");
        const cards = panel.querySelectorAll(".legacy__card");

        if (media) {
          gsap.fromTo(media, { scale: 1.12, opacity: 0.3 }, {
            scale: 1, opacity: 1, duration: 1, ease: "power2.out",
            scrollTrigger: { trigger: panel, start: "top 75%" }
          });
        }

        gsap.fromTo(copyEls, { y: 24, opacity: 0 }, {
          y: 0, opacity: 1, stagger: 0.05, duration: 0.7, ease: "power2.out",
          scrollTrigger: { trigger: panel, start: "top 70%" }
        });

        gsap.fromTo(cards, { y: 20, opacity: 0 }, {
          y: 0, opacity: 1, stagger: 0.08, duration: 0.7, ease: "power2.out",
          scrollTrigger: { trigger: panel, start: "top 65%" }
        });
      });
    }

    gsap.from("#legacy-timeline .legacy__intro > *", {
      y: 28, opacity: 0, duration: 0.9, stagger: 0.1, ease: "power3.out",
      scrollTrigger: { trigger: "#legacy-timeline .legacy__intro", start: "top 80%" }
    });

    if (hasPrecisePointer && !prefersReduced && cursorGlow) {
      section.addEventListener("mousemove", (e) => {
        const rect = section.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        gsap.to(cursorGlow, { x, y, duration: 0.6, ease: "power2.out", overwrite: "auto" });
      });
    }

    (function initLegacyParticles() {
      if (!particleCanvas || typeof THREE === "undefined" || prefersReduced) return;

      const count = isMobile ? 40 : 120;
      const renderer = new THREE.WebGLRenderer({ canvas: particleCanvas, alpha: true, antialias: true });
      renderer.setPixelRatio(PerformanceOptimizer.dpr());

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
      camera.position.z = 12;

      const geo = new THREE.BufferGeometry();
      const pos = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        pos[i * 3] = (Math.random() - 0.5) * 24;
        pos[i * 3 + 1] = (Math.random() - 0.5) * 14;
        pos[i * 3 + 2] = (Math.random() - 0.5) * 10;
      }
      geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));

      const mat = new THREE.PointsMaterial({
        color: 0x2a724c,
        size: 0.038,
        transparent: true,
        opacity: 0.45,
        depthWrite: false
      });
      const points = new THREE.Points(geo, mat);
      scene.add(points);

      function resize() {
        const w = section.clientWidth || window.innerWidth;
        const h = section.clientHeight || window.innerHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      }
      resize();
      window.addEventListener("resize", resize);

      let raf;
      function animate() {
        raf = requestAnimationFrame(animate);
        points.rotation.y += 0.0004;
        renderer.render(scene, camera);
      }

      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (!raf) animate();
          } else {
            cancelAnimationFrame(raf);
            raf = null;
          }
        });
      }, { threshold: 0.05 });
      observer.observe(section);
    })();

    setActiveIndex(0);
  }

  /* ------------------------------------------------------------------
     17. GALLERY & CINEMATIC LIGHTBOX SECTION (REGISTERED 9th IN DOM ORDER)
     ------------------------------------------------------------------ */
  function initGallerySection() {
    if (!gsapOK) return;
    const gallerySection = document.getElementById("gallery");
    if (!gallerySection) return;

    // 1. Render Museum Grid Tiles
    const museumGrid = document.getElementById("museumGrid");
    if (museumGrid && museumGrid.children.length === 0) {
      GALLERY_IMAGES.forEach((img, i) => {
        const fig = document.createElement("figure");
        fig.className = `art art--${i + 1}`;
        fig.setAttribute("data-lightbox", String(i));
        fig.setAttribute("role", "button");
        fig.setAttribute("tabindex", "0");
        fig.setAttribute("aria-label", `Open ${img.title} — ${img.cat}`);
        fig.innerHTML = `
          <div class="art__inner">
            <img src="${unsplashSrc(img.id, 1200)}" alt="${img.title} — ${img.cat}" loading="lazy" decoding="async" />
          </div>
          <figcaption class="art__cap glass">
            <span class="num">${String(i + 1).padStart(2, "0")}</span> ${img.title}
          </figcaption>`;
        museumGrid.appendChild(fig);
      });
    }

    // 2. Lightbox Controller
    const lb = document.getElementById("lightbox");
    const lbImg = document.getElementById("lightboxImg");
    const lbWrap = document.getElementById("lightboxImgWrap");
    const lbTitle = document.getElementById("lightboxTitle");
    const lbDesc = document.getElementById("lightboxDesc");
    const lbCounter = document.getElementById("lightboxCounter");
    const backdrop = document.getElementById("lightboxBackdrop");
    const lbCloseBtn = document.getElementById("lightboxClose");
    const lbPrevBtn = document.getElementById("lightboxPrev");
    const lbNextBtn = document.getElementById("lightboxNext");

    let current = 0;
    let isOpen = false;

    // Preload high-res images on idle for instant lightbox navigation
    if (window.requestIdleCallback) {
      requestIdleCallback(() => {
        GALLERY_IMAGES.forEach((im) => {
          const img = new Image();
          img.src = unsplashSrc(im.id, 1800, 85);
        });
      });
    }

    function renderLightboxSlide(index, dir) {
      const data = GALLERY_IMAGES[index];
      if (!data) return;
      lbTitle.textContent = data.title;
      lbDesc.textContent = data.desc;
      lbCounter.textContent = `${String(index + 1).padStart(2, "0")} / ${String(GALLERY_IMAGES.length).padStart(2, "0")}`;

      if (prefersReduced) {
        lbImg.src = unsplashSrc(data.id, 1800, 85);
        lbImg.alt = `${data.title} — ${data.cat}`;
        return;
      }

      const offset = dir === undefined ? 0 : dir > 0 ? 40 : -40;
      gsap.to(lbImg, {
        opacity: 0, x: -offset, filter: "blur(12px)", duration: 0.25, ease: "power2.in",
        onComplete: () => {
          lbImg.src = unsplashSrc(data.id, 1800, 85);
          lbImg.alt = `${data.title} — ${data.cat}`;
          gsap.fromTo(lbImg,
            { opacity: 0, x: offset, filter: "blur(12px)" },
            { opacity: 1, x: 0, filter: "blur(0px)", duration: 0.55, ease: "power3.out" }
          );
        }
      });
    }

    function openLightbox(index) {
      current = index;
      isOpen = true;
      if (!lb) return;
      lb.classList.add("is-open");
      lb.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";

      const data = GALLERY_IMAGES[index];
      if (data && lbImg) {
        lbImg.src = unsplashSrc(data.id, 1800, 85);
        lbImg.alt = `${data.title} — ${data.cat}`;
      }
      if (data && lbTitle) lbTitle.textContent = data.title;
      if (data && lbDesc) lbDesc.textContent = data.desc;
      if (lbCounter) lbCounter.textContent = `${String(index + 1).padStart(2, "0")} / ${String(GALLERY_IMAGES.length).padStart(2, "0")}`;

      if (prefersReduced) return;
      if (backdrop) gsap.fromTo(backdrop, { opacity: 0 }, { opacity: 1, duration: 0.4 });
      if (lbWrap) gsap.fromTo(lbWrap, { scale: 0.85, opacity: 0, y: 30 }, { scale: 1, opacity: 1, y: 0, duration: 0.7, ease: "power3.out" });
      gsap.fromTo("#lightboxMeta", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, delay: 0.15 });
      gsap.fromTo(".lightbox__close, .lightbox__nav", { opacity: 0 }, { opacity: 1, duration: 0.5, delay: 0.2 });
    }

    function closeLightbox() {
      isOpen = false;
      if (!lb) return;
      lb.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";

      if (prefersReduced) {
        lb.classList.remove("is-open");
        return;
      }
      if (lbWrap) gsap.to(lbWrap, { scale: 0.9, opacity: 0, y: 20, duration: 0.4, ease: "power2.in" });
      gsap.to("#lightboxMeta, .lightbox__close, .lightbox__nav", { opacity: 0, duration: 0.3 });
      if (backdrop) {
        gsap.to(backdrop, { opacity: 0, duration: 0.45, onComplete: () => lb.classList.remove("is-open") });
      } else {
        lb.classList.remove("is-open");
      }
    }

    const nextLightbox = () => { current = (current + 1) % GALLERY_IMAGES.length; renderLightboxSlide(current, 1); };
    const prevLightbox = () => { current = (current - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length; renderLightboxSlide(current, -1); };

    // Attach click listeners to all elements with [data-lightbox]
    document.querySelectorAll("[data-lightbox]").forEach((el) => {
      el.addEventListener("click", () => openLightbox(parseInt(el.dataset.lightbox, 10)));
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLightbox(parseInt(el.dataset.lightbox, 10));
        }
      });
    });

    if (lbCloseBtn) lbCloseBtn.addEventListener("click", closeLightbox);
    if (lbNextBtn) lbNextBtn.addEventListener("click", nextLightbox);
    if (lbPrevBtn) lbPrevBtn.addEventListener("click", prevLightbox);
    if (backdrop) backdrop.addEventListener("click", closeLightbox);

    window.addEventListener("keydown", (e) => {
      if (!isOpen) return;
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowRight") nextLightbox();
      else if (e.key === "ArrowLeft") prevLightbox();
    });

    let touchX = 0;
    if (lb) {
      lb.addEventListener("touchstart", (e) => { touchX = e.changedTouches[0].clientX; }, { passive: true });
      lb.addEventListener("touchend", (e) => {
        const dx = e.changedTouches[0].clientX - touchX;
        if (Math.abs(dx) > 50) { dx < 0 ? nextLightbox() : prevLightbox(); }
      }, { passive: true });
    }

    // 3. Pinned Stage Scrubbing Timeline
    if (!prefersReduced && typeof ScrollTrigger !== "undefined") {
      const stage = document.getElementById("stage");
      const heroMask = document.querySelector(".stage__hero-mask");
      const heroImg = document.querySelector(".stage__hero-mask img");
      const hero = document.getElementById("stageHero");

      if (stage && heroMask && heroImg && hero) {
        const stageTl = gsap.timeline({
          scrollTrigger: {
            trigger: stage,
            start: "top top",
            end: "bottom bottom",
            scrub: 1
          }
        });

        stageTl.to(heroMask, { clipPath: "inset(0% 0 0 0)", duration: 0.9, ease: "power3.inOut" }, 0)
          .to(heroImg, { scale: 1.12, duration: 1.1, ease: "power2.out" }, 0)
          .to(".stage__float--a", { opacity: 1, x: 0, y: 0, rotate: -2, duration: 0.7 }, 0.35)
          .to(".stage__float--b", { opacity: 1, x: 0, y: 0, rotate: 2, duration: 0.7 }, 0.45)
          .to(".stage__float--c", { opacity: 1, x: 0, y: 0, rotate: -3, duration: 0.7 }, 0.55)
          .to("#stageType", { opacity: 1, y: 0, duration: 0.7 }, 0.6)
          .to(heroImg, { scale: 1.0, duration: 1.0, ease: "sine.inOut" }, 1.1)
          .to([".stage__float", "#stageType"], { opacity: 0, y: -30, duration: 0.6 }, 1.7)
          .to(hero, { width: "100vw", height: "100vh", duration: 1.0, ease: "power3.inOut" }, 1.9)
          .to(heroMask, { borderRadius: 0, duration: 1.0, ease: "power3.inOut" }, 1.9)
          .to(heroImg, { scale: 1.15, duration: 1.0, ease: "power2.out" }, 1.9)
          .to(".caption--hero", { opacity: 0, duration: 0.4 }, 1.9);

        gsap.set(".stage__float--a", { x: -60, y: 40 });
        gsap.set(".stage__float--b", { x: -50, y: 60 });
        gsap.set(".stage__float--c", { x: 60, y: 40 });
        gsap.set("#stageType", { y: 40 });
      }

      // Intro text reveal
      gsap.fromTo("[data-intro] [data-reveal-line]",
        { opacity: 0, y: 24 },
        {
          opacity: 1, y: 0, duration: 0.8, stagger: 0.12,
          scrollTrigger: { trigger: "[data-intro]", start: "top 80%" }
        }
      );

      // Museum grid items stagger in
      gsap.utils.toArray("#gallery .art").forEach((el) => {
        gsap.from(el, {
          scrollTrigger: { trigger: el, start: "top 88%" },
          y: 60, opacity: 0, filter: "blur(12px)", duration: 1.0, ease: "power3.out"
        });
      });

      // Outro text reveal
      gsap.fromTo(".gallery__outro [data-reveal-line]",
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 0.9, stagger: 0.14,
          scrollTrigger: { trigger: ".gallery__outro", start: "top 80%" }
        }
      );
    }

    // 4. Parallax & Mouse Tilt
    if (hasPrecisePointer && !prefersReduced) {
      const pin = document.getElementById("stagePin");
      const hero = document.getElementById("stageHero");
      if (pin && hero) {
        const heroX = gsap.quickTo(hero, "rotationY", { duration: 0.8, ease: "power3" });
        const heroY = gsap.quickTo(hero, "rotationX", { duration: 0.8, ease: "power3" });
        const floats = gsap.utils.toArray(".stage__float");

        gsap.set(hero, { transformPerspective: 900 });

        pin.addEventListener("mousemove", (e) => {
          const r = pin.getBoundingClientRect();
          const dx = (e.clientX - r.left) / r.width - 0.5;
          const dy = (e.clientY - r.top) / r.height - 0.5;
          heroX(dx * 8);
          heroY(-dy * 8);
          floats.forEach((f) => {
            const depth = parseFloat(f.dataset.parallax || "0.12");
            gsap.to(f, { x: dx * 80 * depth * 2.5, y: dy * 80 * depth * 2.5, duration: 1, ease: "power3", overwrite: "auto" });
          });
          gsap.to(".caption--hero", { x: dx * 22, y: dy * 14, duration: 1, ease: "power3", overwrite: "auto" });
        });
      }

      // Museum grid tile tilt
      gsap.utils.toArray("#gallery .art").forEach((el) => {
        const inner = el.querySelector(".art__inner");
        gsap.set(el, { transformPerspective: 800 });
        el.addEventListener("mousemove", (e) => {
          const r = el.getBoundingClientRect();
          const dx = (e.clientX - r.left) / r.width - 0.5;
          const dy = (e.clientY - r.top) / r.height - 0.5;
          gsap.to(el, { rotationY: dx * 8, rotationX: -dy * 8, duration: 0.6, ease: "power3", overwrite: "auto" });
          if (inner) gsap.to(inner, { x: dx * 14, y: dy * 14, duration: 0.6, ease: "power3", overwrite: "auto" });
        });
        el.addEventListener("mouseleave", () => {
          gsap.to(el, { rotationX: 0, rotationY: 0, duration: 0.8, ease: "power3" });
          if (inner) gsap.to(inner, { x: 0, y: 0, duration: 0.8, ease: "power3" });
        });
      });
    }
  }

  /* ------------------------------------------------------------------
     18. NAVIGATION MANAGER
     ------------------------------------------------------------------ */
  const NavigationManager = (() => {
    const navWrap = document.querySelector(".nav-wrap");
    const navbar = document.getElementById("navbar");
    if (!navbar) return { init() {} };

    const sheen = navbar.querySelector(".navbar__sheen");
    const brand = navbar.querySelector(".brand");
    const menuLinks = Array.from(navbar.querySelectorAll(".menu-link"));
    const actions = navbar.querySelectorAll(".actions .icon-btn, .actions .btn-explore");
    const hamburger = document.getElementById("hamburger");
    const mobileMenu = document.getElementById("mobileMenu");
    const searchOverlay = document.getElementById("searchOverlay");
    const searchToggle = document.getElementById("searchToggle");

    function runIntro() {
      if (!gsapOK || prefersReduced) {
        gsap.set(navbar, { opacity: 1, y: 0 });
        return;
      }

      gsap.timeline({ defaults: { ease: "power3.out" } })
        .set(navbar, { opacity: 0, y: -46 })
        .to(navbar, { opacity: 1, y: 0, duration: 0.9 }, 0.15)
        .fromTo(brand, { opacity: 0, y: -14 }, { opacity: 1, y: 0, duration: 0.7 }, 0.55)
        .fromTo(menuLinks, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.55, stagger: 0.06 }, 0.72)
        .fromTo(actions, { opacity: 0, y: 14, scale: 0.92 }, { opacity: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.08 }, 1.0)
        .fromTo(hamburger, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.45, ease: "back.out(1.8)" }, 1.15);
    }

    function initScrollState() {
      window.addEventListener("scroll", () => {
        navbar.classList.toggle("is-scrolled", window.scrollY > 80);
      }, { passive: true });
    }

    function initTilt() {
      if (!gsapOK || !navWrap) return;
      const rotateX = gsap.quickTo(navbar, "rotationX", { duration: 0.6, ease: "power3.out" });
      const rotateY = gsap.quickTo(navbar, "rotationY", { duration: 0.6, ease: "power3.out" });
      const sheenX = sheen ? gsap.quickTo(sheen, "xPercent", { duration: 0.9, ease: "power3.out" }) : null;

      navWrap.addEventListener("mousemove", (e) => {
        const r = navbar.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        rotateY(px * 4);
        rotateX(-py * 4);
        if (sheenX) sheenX(-110 + px * 220);
        if (sheen) gsap.to(sheen, { opacity: 0.9, duration: 0.4 });
      });

      navWrap.addEventListener("mouseleave", () => {
        rotateX(0); rotateY(0);
        if (sheen) gsap.to(sheen, { opacity: 0, duration: 0.6 });
      });
    }

    function initCursor() {
      if (!gsapOK || !hasPrecisePointer) return;
      const dot = document.getElementById("cursorDot");
      const ring = document.getElementById("cursorRing");
      if (!dot || !ring) return;

      const dotX = gsap.quickTo(dot, "x", { duration: 0.12, ease: "power2.out" });
      const dotY = gsap.quickTo(dot, "y", { duration: 0.12, ease: "power2.out" });
      const ringX = gsap.quickTo(ring, "x", { duration: 0.45, ease: "power3.out" });
      const ringY = gsap.quickTo(ring, "y", { duration: 0.45, ease: "power3.out" });

      window.addEventListener("mousemove", (e) => {
        dotX(e.clientX); dotY(e.clientY);
        ringX(e.clientX); ringY(e.clientY);
      });

      document.querySelectorAll("a, button, input, .menu-link, .btn-explore, .spec-card, .glass-card, .panel__cta, .perf__cta, .interior-cta, .interior-card, .driving-cta, .driving-card, .tech-cta, .tech-card, .legacy__card, .art, [data-card]")
        .forEach((el) => {
          el.addEventListener("mouseenter", () => ring.classList.add("is-hover"));
          el.addEventListener("mouseleave", () => ring.classList.remove("is-hover"));
        });
    }

    function initTheme() {
      const toggle = document.getElementById("themeToggle");
      if (!toggle) return;
      const applyTheme = (t) => {
        document.documentElement.dataset.theme = t;
        toggle.setAttribute("aria-label", t === "dark" ? "Switch to light theme" : "Switch to dark theme");
      };
      applyTheme("dark");
      toggle.addEventListener("click", () => {
        const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
        applyTheme(next);
      });
    }

    function initSearch() {
      if (!searchOverlay || !searchToggle) return;
      searchToggle.addEventListener("click", () => {
        searchOverlay.classList.toggle("is-open");
      });
    }

    function initMobileMenu() {
      if (!mobileMenu || !hamburger) return;
      hamburger.addEventListener("click", () => {
        navbar.classList.toggle("is-menu-open");
        mobileMenu.classList.toggle("is-open");
      });
    }

    function init() {
      initScrollState();
      initTheme();
      initSearch();
      initMobileMenu();
      initTilt();
      initCursor();
      runIntro();
    }
    return { init };
  })();

  /* ------------------------------------------------------------------
     19. AWARDS, HERITAGE & OWNERSHIP EXPERIENCE (REGISTERED 10th IN DOM ORDER)
     ------------------------------------------------------------------ */
  function initHeritageSection() {
    if (!gsapOK || typeof ScrollTrigger === "undefined") return;
    const section = document.getElementById("heritage-ownership");
    if (!section) return;

    const frames        = gsap.utils.toArray("#heritage-ownership .heritage__frame");
    const progressFill  = document.getElementById("heritageProgressFill");
    const progressLabels = gsap.utils.toArray("#heritage-ownership .heritage__progress-labels li");
    const cards         = gsap.utils.toArray("#heritage-ownership [data-hcard]");
    const countEls      = gsap.utils.toArray("#heritage-ownership .heritage__count");
    const achItems      = gsap.utils.toArray("#heritage-ownership [data-hach]");
    const frameCount    = frames.length;

    /* ── Animated stat counters ── */
    function runCounters() {
      countEls.forEach((el) => {
        const target   = parseFloat(el.dataset.count);
        const decimals = parseInt(el.dataset.decimals || "0", 10);
        if (Number.isNaN(target)) return;
        const proxy = { v: 0 };
        gsap.to(proxy, {
          v: target, duration: prefersReduced ? 0 : 2.0, ease: "power2.out",
          onUpdate: () => {
            el.textContent = decimals > 0 ? proxy.v.toFixed(decimals) : Math.round(proxy.v);
          }
        });
      });
    }

    let countersRun = false;
    ScrollTrigger.create({
      trigger: section,
      start: "top 70%",
      onEnter: () => { if (!countersRun) { countersRun = true; runCounters(); } },
      onEnterBack: () => { if (!countersRun) { countersRun = true; runCounters(); } }
    });

    /* ── Intro reveal ── */
    gsap.fromTo(
      "#heritage-ownership .heritage__chapter-label, #heritage-ownership .heritage__intro-headline, #heritage-ownership .heritage__intro-sub",
      { opacity: 0, y: 28, filter: "blur(14px)" },
      {
        opacity: 1, y: 0, filter: "blur(0px)",
        duration: 1.0, ease: "power3.out", stagger: 0.14,
        scrollTrigger: { trigger: "#heritage-ownership .heritage__intro", start: "top 78%" }
      }
    );

    /* ── Left column editorial reveal ── */
    gsap.fromTo(
      "#heritage-ownership .heritage__eyebrow, #heritage-ownership [data-hline], #heritage-ownership .heritage__copy, #heritage-ownership .heritage__stats, #heritage-ownership .heritage__cta, #heritage-ownership .heritage__progress",
      { opacity: 0, y: 26 },
      {
        opacity: 1, y: 0, duration: 0.85, ease: "power3.out", stagger: 0.1,
        scrollTrigger: { trigger: "#heritage-ownership .heritage__left", start: "top 78%" }
      }
    );

    /* ── Pinned storytelling with crossfade frames ── */
    function setActiveFrame(index) {
      frames.forEach((frame, i) => frame.classList.toggle("is-active", i === index));
      progressLabels.forEach((lbl, i)  => lbl.classList.toggle("is-active", i === index));
      if (progressFill) {
        gsap.to(progressFill, { width: `${(index / Math.max(frameCount - 1, 1)) * 100}%`, duration: 0.3, overwrite: "auto" });
      }
    }

    if (!isMobile && !prefersReduced) {
      ScrollTrigger.create({
        trigger: "#heritage-ownership .heritage__pin",
        start: "top top",
        end: "+=300%",
        pin: true,
        pinSpacing: true,
        scrub: 1,
        anticipatePin: 1,
        onUpdate(self) {
          const raw   = self.progress * (frameCount - 1);
          const index = Math.min(frameCount - 1, Math.round(raw));
          setActiveFrame(index);

          /* slow parallax watermark */
          const watermark = section.querySelector(".heritage__watermark");
          if (watermark) gsap.set(watermark, { y: self.progress * -60, overwrite: "auto" });
        }
      });

      /* Slow zoom per frame image */
      frames.forEach((frame) => {
        const img = frame.querySelector(".heritage__img");
        if (img) {
          gsap.fromTo(img,
            { scale: 1.14, filter: "blur(10px)" },
            {
              scale: 1.02, filter: "blur(0px)", ease: "none",
              scrollTrigger: {
                trigger: "#heritage-ownership .heritage__pin",
                start: "top top",
                end: "+=300%",
                scrub: 1,
              }
            }
          );
        }
      });
    } else {
      /* Mobile: simple sequential reveal */
      frames.forEach((frame, i) => {
        gsap.set(frame, { opacity: i === 0 ? 1 : 0 });
        if (i > 0) {
          ScrollTrigger.create({
            trigger: frame,
            start: "top 70%",
            onEnter: () => setActiveFrame(i),
          });
        }
      });
    }

    /* ── Ownership card stagger reveal ── */
    gsap.fromTo(cards,
      { opacity: 0, y: 28, scale: 0.92 },
      {
        opacity: 1, y: 0, scale: 1,
        duration: 0.75, ease: "power3.out", stagger: 0.12,
        scrollTrigger: { trigger: "#heritage-ownership .heritage__right", start: "top 72%" }
      }
    );

    /* ── Achievement items stagger ── */
    gsap.fromTo(achItems,
      { opacity: 0, y: 24 },
      {
        opacity: 1, y: 0, duration: 0.75, ease: "power3.out", stagger: 0.14,
        scrollTrigger: { trigger: "#heritage-ownership .heritage__achievements", start: "top 78%" }
      }
    );

    /* ── Outro text reveal ── */
    gsap.fromTo(
      "#heritage-ownership .heritage__outro .eyebrow, #heritage-ownership .heritage__outro-title",
      { opacity: 0, y: 30, filter: "blur(12px)" },
      {
        opacity: 1, y: 0, filter: "blur(0px)",
        duration: 1.0, ease: "power3.out", stagger: 0.16,
        scrollTrigger: { trigger: "#heritage-ownership .heritage__outro", start: "top 82%" }
      }
    );

    /* ── Mouse tilt on right image stage ── */
    if (hasPrecisePointer && !prefersReduced) {
      const right = section.querySelector(".heritage__right");
      if (right) {
        section.addEventListener("mousemove", (e) => {
          const rect = right.getBoundingClientRect();
          const px = (e.clientX - rect.left) / rect.width  - 0.5;
          const py = (e.clientY - rect.top)  / rect.height - 0.5;
          gsap.to(right, { rotateY: px * 6, rotateX: -py * 6, duration: 0.65, ease: "power2.out", overwrite: "auto" });

          /* Parallax the active card slightly */
          const activeCards = cards.slice(0, 2);
          activeCards.forEach((card, ci) => {
            const depth = 12 + ci * 6;
            gsap.to(card, { x: px * depth, y: py * depth * 0.5, duration: 0.85, ease: "power2.out", overwrite: "auto" });
          });
        });
        section.addEventListener("mouseleave", () => {
          gsap.to(right, { rotateY: 0, rotateX: 0, duration: 0.9, ease: "power3.out" });
          gsap.to(cards.slice(0, 2), { x: 0, y: 0, duration: 0.9, ease: "power3.out" });
        });
      }
    }

    /* ── CTA magnetic ripple ── */
    const cta = section.querySelector(".heritage__cta");
    if (cta) {
      cta.addEventListener("click", (e) => {
        const rect   = cta.getBoundingClientRect();
        const ripple = cta.querySelector(".heritage__cta-ripple");
        if (ripple) {
          ripple.style.left      = `${e.clientX - rect.left}px`;
          ripple.style.top       = `${e.clientY - rect.top}px`;
          ripple.style.marginLeft  = "-5px";
          ripple.style.marginTop   = "-5px";
          ripple.classList.remove("is-active");
          void ripple.offsetWidth;
          ripple.classList.add("is-active");
        }
      });
    }

    /* ── Three.js ambient dust particles ── */
    (function initHeritageParticles() {
      const canvas = document.getElementById("heritage-particles");
      if (!canvas || typeof THREE === "undefined" || prefersReduced) return;

      const count    = isMobile ? 45 : 130;
      const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
      renderer.setPixelRatio(PerformanceOptimizer.dpr());

      const scene  = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
      camera.position.z = 12;

      const geo = new THREE.BufferGeometry();
      const pos = new Float32Array(count * 3);
      const speeds = new Float32Array(count);

      for (let i = 0; i < count; i++) {
        pos[i * 3]     = (Math.random() - 0.5) * 26;
        pos[i * 3 + 1] = (Math.random() - 0.5) * 14;
        pos[i * 3 + 2] = (Math.random() - 0.5) * 10;
        speeds[i]      = 0.025 + Math.random() * 0.055;
      }
      geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));

      /* Reflective gold-tinted dust */
      const mat = new THREE.PointsMaterial({
        color: 0x3e9c68,
        size: 0.038,
        transparent: true,
        opacity: 0.48,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const points = new THREE.Points(geo, mat);
      scene.add(points);

      /* Soft volumetric glow plane */
      const glowGeo = new THREE.PlaneGeometry(8, 14);
      const glowMat = new THREE.MeshBasicMaterial({
        color: 0x2a724c,
        transparent: true,
        opacity: 0.03,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const glowMesh = new THREE.Mesh(glowGeo, glowMat);
      glowMesh.position.set(4, 1, -5);
      glowMesh.rotation.z = 0.28;
      scene.add(glowMesh);

      function resize() {
        const w = section.clientWidth  || window.innerWidth;
        const h = section.clientHeight || window.innerHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      }
      resize();
      window.addEventListener("resize", resize);

      let raf;
      let mouseXTarget = 0, mouseYTarget = 0, mouseX = 0, mouseY = 0;

      if (hasPrecisePointer) {
        section.addEventListener("mousemove", (e) => {
          mouseXTarget = (e.clientX / window.innerWidth  - 0.5) * 2;
          mouseYTarget = (e.clientY / window.innerHeight - 0.5) * 2;
        }, { passive: true });
      }

      function animate() {
        raf = requestAnimationFrame(animate);
        const posAttr = geo.attributes.position;

        /* Gentle upward drift — dust rising from the factory floor */
        for (let i = 0; i < count; i++) {
          posAttr.array[i * 3 + 1] += speeds[i] * 0.008;
          if (posAttr.array[i * 3 + 1] > 7) posAttr.array[i * 3 + 1] = -7;
          /* Slight horizontal drift */
          posAttr.array[i * 3] += Math.sin(Date.now() * 0.0003 + i) * 0.0004;
        }
        posAttr.needsUpdate = true;

        /* Smooth mouse parallax on particle field */
        mouseX += (mouseXTarget - mouseX) * 0.035;
        mouseY += (mouseYTarget - mouseY) * 0.035;
        points.rotation.y = mouseX * 0.12;
        points.rotation.x = -mouseY * 0.08;

        renderer.render(scene, camera);
      }

      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (!raf) animate();
          } else {
            cancelAnimationFrame(raf);
            raf = null;
          }
        });
      }, { threshold: 0.05 });
      observer.observe(section);
    })();

    /* Initialise first frame as active */
    setActiveFrame(0);
  }

  /* ------------------------------------------------------------------
     20. FINAL CINEMATIC CTA (REGISTERED LAST IN DOM ORDER)
     ------------------------------------------------------------------ */
  function initFinalCTA() {
    const section = document.getElementById("final-cta");
    if (!section) return;

    /* ── Slow Ken Burns on background image ── */
    const bgImg = section.querySelector(".fcta__bg-img");

    ScrollTrigger.create({
      trigger: section,
      start: "top 85%",
      once: true,
      onEnter: () => section.classList.add("is-visible")
    });

    /* ── Cinematic entrance timeline ── */
    const eyebrow    = section.querySelector(".fcta__eyebrow");
    const masks      = gsap.utils.toArray("#final-cta .fcta__hl-mask");
    const copy       = section.querySelector(".fcta__copy");
    const actions    = section.querySelector(".fcta__actions");
    const stats      = section.querySelector(".fcta__stats");
    const scrollTop  = section.querySelector(".fcta__scroll-top");
    const eyebrowLines = gsap.utils.toArray("#final-cta .fcta__eyebrow-line");

    if (!prefersReduced && gsapOK) {
      gsap.set(eyebrowLines, { scaleX: 0, transformOrigin: "left center" });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 72%",
          once: true,
        },
        defaults: { ease: "power3.out" }
      });

      tl
        /* Eyebrow fades + lines grow */
        .to(eyebrow, { opacity: 1, y: 0, duration: 0.8 }, 0)
        .to(eyebrowLines, { scaleX: 1, duration: 0.9, ease: "power2.inOut", stagger: 0 }, 0.15)

        /* Headline: each line mask slides up from below */
        .to(masks[0], { y: "0%", duration: 1.1, ease: "power4.out" }, 0.25)
        .to(masks[1], { y: "0%", duration: 1.1, ease: "power4.out" }, 0.42)
        .to(masks[2], { y: "0%", duration: 1.1, ease: "power4.out" }, 0.58)

        /* Copy slides up */
        .to(copy, { opacity: 1, y: 0, duration: 0.9 }, 0.70)

        /* Buttons */
        .to(actions, { opacity: 1, y: 0, duration: 0.85 }, 0.84)

        /* Stats glass card */
        .to(stats, { opacity: 1, y: 0, duration: 0.9 }, 0.96)

        /* Scroll-top pill */
        .to(scrollTop, { opacity: 1, duration: 0.6 }, 1.1);

    } else {
      /* prefers-reduced-motion: instant reveal */
      [eyebrow, copy, actions, stats, scrollTop].forEach((el) => {
        if (el) gsap.set(el, { opacity: 1, y: 0 });
      });
      masks.forEach((m) => gsap.set(m, { y: "0%" }));
    }

    /* ── Animated stat counters ── */
    const countEls = gsap.utils.toArray("#final-cta .fcta__stat-count");
    let countsDone = false;

    ScrollTrigger.create({
      trigger: stats,
      start: "top 80%",
      once: true,
      onEnter: () => {
        if (countsDone) return;
        countsDone = true;
        countEls.forEach((el) => {
          const target   = parseFloat(el.dataset.fctaCount);
          const decimals = parseInt(el.dataset.decimals || "0", 10);
          if (Number.isNaN(target)) return;
          const proxy = { v: 0 };
          gsap.to(proxy, {
            v: target, duration: prefersReduced ? 0 : 2.2, ease: "power2.out",
            onUpdate: () => {
              el.textContent = decimals > 0
                ? proxy.v.toFixed(decimals)
                : Math.round(proxy.v);
            }
          });
        });
      }
    });

    /* ── Button ripple + cursor hover registration ── */
    section.querySelectorAll(".fcta__btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const ripple = btn.querySelector(".fcta__btn-ripple");
        if (!ripple) return;
        const rect = btn.getBoundingClientRect();
        ripple.style.left = `${e.clientX - rect.left}px`;
        ripple.style.top  = `${e.clientY - rect.top}px`;
        ripple.classList.remove("is-active");
        void ripple.offsetWidth;
        ripple.classList.add("is-active");
      });

      /* register with luxury cursor */
      const dot  = document.getElementById("cursorDot");
      const ring = document.getElementById("cursorRing");
      if (ring) {
        btn.addEventListener("mouseenter", () => ring.classList.add("is-hover"));
        btn.addEventListener("mouseleave", () => ring.classList.remove("is-hover"));
      }
    });

    /* ── Three.js ambient particles ── */
    (function initFctaParticles() {
      const canvas = document.getElementById("fcta-particles");
      if (!canvas || typeof THREE === "undefined" || prefersReduced) return;

      const count    = isMobile ? 50 : 160;
      const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false });
      renderer.setPixelRatio(PerformanceOptimizer.dpr());

      const scene  = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
      camera.position.z = 14;

      const geo = new THREE.BufferGeometry();
      const pos = new Float32Array(count * 3);
      const spds = new Float32Array(count);
      const phases = new Float32Array(count);

      for (let i = 0; i < count; i++) {
        pos[i * 3]     = (Math.random() - 0.5) * 28;
        pos[i * 3 + 1] = (Math.random() - 0.5) * 16;
        pos[i * 3 + 2] = (Math.random() - 0.5) * 12;
        spds[i]   = 0.015 + Math.random() * 0.04;
        phases[i] = Math.random() * Math.PI * 2;
      }
      geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));

      /* Warm-gold additive blend */
      const mat = new THREE.PointsMaterial({
        color: 0x3e9c68,
        size: 0.042,
        transparent: true,
        opacity: 0.55,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        sizeAttenuation: true,
      });
      const points = new THREE.Points(geo, mat);
      scene.add(points);

      /* Soft accent glow plane */
      const glowGeo = new THREE.PlaneGeometry(10, 18);
      const glowMat = new THREE.MeshBasicMaterial({
        color: 0x2a724c,
        transparent: true,
        opacity: 0.025,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const glowMesh = new THREE.Mesh(glowGeo, glowMat);
      glowMesh.position.set(0, -1, -6);
      scene.add(glowMesh);

      function resize() {
        const w = section.clientWidth  || window.innerWidth;
        const h = section.clientHeight || window.innerHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      }
      resize();
      window.addEventListener("resize", resize);

      let mouseXTarget = 0, mouseYTarget = 0, mouseX = 0, mouseY = 0;
      if (hasPrecisePointer) {
        section.addEventListener("mousemove", (e) => {
          mouseXTarget = (e.clientX / window.innerWidth  - 0.5) * 2;
          mouseYTarget = (e.clientY / window.innerHeight - 0.5) * 2;
        }, { passive: true });
      }

      let raf, t = 0;
      function animate() {
        raf = requestAnimationFrame(animate);
        t += 0.006;
        const posAttr = geo.attributes.position;

        for (let i = 0; i < count; i++) {
          /* Gentle upward drift with sinusoidal sway */
          posAttr.array[i * 3]     += Math.sin(t + phases[i]) * 0.0012;
          posAttr.array[i * 3 + 1] += spds[i] * 0.008;
          if (posAttr.array[i * 3 + 1] > 8) posAttr.array[i * 3 + 1] = -8;
        }
        posAttr.needsUpdate = true;

        /* Mouse parallax */
        mouseX += (mouseXTarget - mouseX) * 0.03;
        mouseY += (mouseYTarget - mouseY) * 0.03;
        points.rotation.y = mouseX * 0.1;
        points.rotation.x = -mouseY * 0.06;

        /* Glow plane breathes */
        glowMesh.material.opacity = 0.02 + Math.sin(t * 0.4) * 0.008;

        renderer.render(scene, camera);
      }

      /* Only run when visible */
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (!raf) animate();
          } else {
            cancelAnimationFrame(raf);
            raf = null;
          }
        });
      }, { threshold: 0.05 });
      observer.observe(section);
    })();
  }

  /* ------------------------------------------------------------------
     21. FINALE — CINEMATIC GRAND FINALE & LUXURY FOOTER
     ------------------------------------------------------------------ */
  function initFinale() {
    if (!document.getElementById("finale")) return;

    const isTouch = !hasPrecisePointer;
    const isSmallScreen = window.innerWidth < 900;

    /* ── 1. FRAME SEQUENCE — preload ── */
    const FRAME_COUNT = 300;
    const FRAME_PAD   = (i) => "frames/frame_" + String(i).padStart(5, "0") + ".jpg";

    const frameImgs = new Array(FRAME_COUNT);
    let loadedCount = 0;
    const loaderEl     = document.getElementById("finaleLoader");
    const loaderFillEl = document.getElementById("finaleLoaderFill");

    function preloadFrames() {
      return new Promise((resolve) => {
        for (let i = 0; i < FRAME_COUNT; i++) {
          const img = new Image();
          img.decoding = "async";
          img.onload = img.onerror = () => {
            loadedCount++;
            const pct = Math.round((loadedCount / FRAME_COUNT) * 100);
            if (loaderFillEl) loaderFillEl.style.width = pct + "%";
            if (loadedCount === FRAME_COUNT) resolve();
          };
          img.src = FRAME_PAD(i);
          frameImgs[i] = img;
        }
      });
    }

    /* ── 2. FILM CANVAS — HiDPI cover-fit ── */
    const filmCanvas = document.getElementById("filmCanvas");
    if (!filmCanvas) return;
    const filmCtx = filmCanvas.getContext("2d");
    let dpr = Math.min(window.devicePixelRatio || 1, isSmallScreen ? 2 : 2.5);
    let currentFrameIndex = -1;
    let activeIndex = 0;

    function resizeFilmCanvas() {
      dpr = Math.min(window.devicePixelRatio || 1, isSmallScreen ? 2 : 2.5);
      const w = window.innerWidth, h = window.innerHeight;
      filmCanvas.width  = Math.round(w * dpr);
      filmCanvas.height = Math.round(h * dpr);
      filmCanvas.style.width  = w + "px";
      filmCanvas.style.height = h + "px";
      filmCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      currentFrameIndex = -2;
      drawFrame(Math.max(0, activeIndex), true);
    }

    function drawFrame(index, force) {
      if (!force && index === currentFrameIndex) return;
      const img = frameImgs[index];
      if (!img || !img.complete || img.naturalWidth === 0) return;
      const cw = filmCanvas.width / dpr, ch = filmCanvas.height / dpr;
      const iw = img.naturalWidth, ih = img.naturalHeight;
      const cr = cw / ch, ir = iw / ih;
      let sx, sy, sw, sh;
      if (ir > cr) { sh = ih; sw = ih * cr; sx = (iw - sw) / 2; sy = 0; }
      else { sw = iw; sh = iw / cr; sx = 0; sy = (ih - sh) / 2; }
      filmCtx.clearRect(0, 0, cw, ch);
      filmCtx.drawImage(img, sx, sy, sw, sh, 0, 0, cw, ch);
      currentFrameIndex = index;
    }

    let rafPending = false;
    function requestFrameDraw(index) {
      activeIndex = index;
      if (rafPending) return;
      rafPending = true;
      requestAnimationFrame(() => { drawFrame(Math.round(activeIndex)); rafPending = false; });
    }

    window.addEventListener("resize", resizeFilmCanvas);
    resizeFilmCanvas();

    /* ── 3 & 4. GSAP SCROLL CHOREOGRAPHY ── */
    function initScrollChoreography() {
      if (!gsapOK || typeof ScrollTrigger === "undefined") return;

      ScrollTrigger.create({
        trigger: "#finale",
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        pin: ".finale__stage",
        pinSpacing: false,
        onUpdate: (self) => {
          requestFrameDraw(Math.round(Math.min(self.progress / 0.70, 1) * (FRAME_COUNT - 1)));
        },
      });

      const tl = gsap.timeline({
        scrollTrigger: { trigger: "#finale", start: "top top", end: "bottom bottom", scrub: true },
        defaults: { ease: "none" },
      });

      tl.to(".finale__dim",              { opacity: 1,          duration: 0.14 }, 0.68);
      tl.to(".finale__eyebrow",          { opacity: 1, y: 0,    duration: 0.05, ease: "power2.out" }, 0.80);
      tl.to("[data-reveal='wordmark'] span", { opacity: 1, y: 0, duration: 0.1, ease: "power2.out", stagger: { each: 0.006, from: "start" } }, 0.82);
      tl.to(".finale__headline .word",   { opacity: 1, y: "0%", duration: 0.12, ease: "power3.out", stagger: { each: 0.012 } }, 0.90);
      tl.to(".finale__reveal",           { opacity: 0, y: -30,  duration: 0.06 }, 0.965);
      tl.to(".finale__footer",           { y: "0%", opacity: 1, duration: 0.1,  ease: "power3.out" }, 0.90);
      tl.to("[data-reveal='brand'], [data-reveal='utility']", { opacity: 1, y: 0, duration: 0.05 }, 0.94);
      tl.to("[data-reveal='nav'] a",     { opacity: 1,          duration: 0.05 }, 0.945);
      tl.to(".social-icon",              { opacity: 1, y: 0, scale: 1, duration: 0.05, stagger: { each: 0.008 } }, 0.96);
      tl.to("[data-reveal='newsletter']",{ opacity: 1, y: 0,    duration: 0.05 }, 0.975);
      tl.to("[data-reveal='copyright']", { opacity: 1, y: 0,    duration: 0.05 }, 0.99);
    }

    /* ── 5. THREE.JS ATMOSPHERE — dust + light rays + mouse parallax ── */
    function initAtmosphere() {
      const canvas = document.getElementById("atmoCanvas");
      if (!canvas || typeof THREE === "undefined" || prefersReduced) return;

      const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(window.innerWidth, window.innerHeight, false);

      const scene  = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
      camera.position.z = 12;

      const particleCount = isSmallScreen ? 90 : 220;
      const positions = new Float32Array(particleCount * 3);
      for (let i = 0; i < particleCount; i++) {
        positions[i * 3]     = (Math.random() - 0.5) * 26;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 14;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 14;
      }
      const particleGeo = new THREE.BufferGeometry();
      particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));

      const spriteCanvas = document.createElement("canvas");
      spriteCanvas.width = spriteCanvas.height = 64;
      const sctx = spriteCanvas.getContext("2d");
      const grad = sctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      grad.addColorStop(0, "rgba(230,205,154,0.9)");
      grad.addColorStop(1, "rgba(230,205,154,0)");
      sctx.fillStyle = grad; sctx.fillRect(0, 0, 64, 64);

      const particles = new THREE.Points(particleGeo, new THREE.PointsMaterial({
        size: 0.16, map: new THREE.CanvasTexture(spriteCanvas),
        transparent: true, depthWrite: false, opacity: 0.55, blending: THREE.AdditiveBlending,
      }));
      scene.add(particles);

      const rayGroup = new THREE.Group();
      const rayCount = isSmallScreen ? 2 : 4;
      for (let i = 0; i < rayCount; i++) {
        const ray = new THREE.Mesh(
          new THREE.PlaneGeometry(1.4, 18),
          new THREE.MeshBasicMaterial({ color: 0xc7a56b, transparent: true, opacity: 0.035, blending: THREE.AdditiveBlending, depthWrite: false })
        );
        ray.position.set((i - rayCount / 2) * 3.4, 4, -6);
        ray.rotation.z = (Math.random() - 0.5) * 0.4;
        rayGroup.add(ray);
      }
      scene.add(rayGroup);

      const mouse = { x: 0, y: 0 }, eased = { x: 0, y: 0 };
      if (!isTouch) {
        window.addEventListener("pointermove", (e) => {
          mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
          mouse.y = (e.clientY / window.innerHeight) * 2 - 1;
        }, { passive: true });
      }

      window.addEventListener("resize", () => {
        renderer.setSize(window.innerWidth, window.innerHeight, false);
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
      });

      const clock = new THREE.Clock();
      (function tick() {
        const t = clock.getElapsedTime();
        eased.x += (mouse.x - eased.x) * 0.03;
        eased.y += (mouse.y - eased.y) * 0.03;
        particles.rotation.y = t * 0.01 + eased.x * 0.05;
        particles.rotation.x = eased.y * 0.03;
        camera.position.x = eased.x * 0.4;
        camera.position.y = -eased.y * 0.25;
        camera.lookAt(0, 0, 0);
        rayGroup.rotation.z = Math.sin(t * 0.05) * 0.03;
        renderer.render(scene, camera);
        requestAnimationFrame(tick);
      })();
    }

    /* ── 6. MICRO-INTERACTIONS — magnetic hover + ripple ── */
    function initMicroInteractions() {
      if (isTouch) return;

      document.querySelectorAll(".finale-magnetic").forEach((el) => {
        let mRaf = null;
        el.addEventListener("mousemove", (e) => {
          const r = el.getBoundingClientRect();
          const rx = e.clientX - (r.left + r.width / 2);
          const ry = e.clientY - (r.top  + r.height / 2);
          if (mRaf) cancelAnimationFrame(mRaf);
          mRaf = requestAnimationFrame(() => { el.style.transform = `translate(${rx * 0.22}px,${ry * 0.28}px)`; });
        });
        el.addEventListener("mouseleave", () => { el.style.transform = "translate(0,0)"; });
      });

      const subscribeBtn = document.querySelector("#finale .btn-glass");
      if (subscribeBtn) {
        subscribeBtn.addEventListener("click", (e) => {
          const ripple = subscribeBtn.querySelector(".ripple");
          if (!ripple) return;
          const r = subscribeBtn.getBoundingClientRect();
          ripple.style.left = (e.clientX - r.left) + "px";
          ripple.style.top  = (e.clientY - r.top)  + "px";
          ripple.classList.remove("run");
          void ripple.offsetWidth;
          ripple.classList.add("run");
        });
      }

      const ring = document.getElementById("cursorRing");
      if (ring) {
        document.querySelectorAll("#finale .finale-magnetic, #finale .social-icon, #finale .footer__nav a").forEach((el) => {
          el.addEventListener("mouseenter", () => ring.classList.add("is-hover"));
          el.addEventListener("mouseleave", () => ring.classList.remove("is-hover"));
        });
      }
    }

    /* ── BOOT ── */
    const yearEl = document.getElementById("finaleYear");
    if (yearEl) yearEl.textContent = new Date().getFullYear();
    const nlForm = document.getElementById("finaleNewsletterForm");
    if (nlForm) nlForm.addEventListener("submit", (e) => e.preventDefault());

    preloadFrames().then(() => {
      drawFrame(0, true);
      if (loaderEl) { loaderEl.style.opacity = "0"; setTimeout(() => loaderEl.style.display = "none", 650); }
      initScrollChoreography();
      initAtmosphere();
      initMicroInteractions();
    });
  }

  /* ------------------------------------------------------------------
     22. SEQUENTIAL BOOT IN STRICT DOM ORDER
     ------------------------------------------------------------------ */
  async function boot() {
    CanvasRenderer.resize();
    HUD.build();
    AnimationTimeline.build();
    ThreeFX.init();
    PerformanceOptimizer.add(ThreeFX.tick);
    PerformanceOptimizer.start();

    // 1. Navigation setup
    NavigationManager.init();

    // 2. Preload frames
    const images = await Loader.preloadFrames();
    Loader.hide();

    // 3. REGISTER ALL SCROLLTRIGGERS IN STRICT TOP-TO-BOTTOM DOM ORDER:
    // Step A: Hero Section (#hero)
    ScrollController.init(images);

    // Step B: Design Philosophy Section (#philosophy)
    initPhilosophySection();

    // Step C: Featured Models Showcase Section (#showroom)
    await ShowroomTrack.init();

    // Step D: Performance Engineering Section (#performance-engineering)
    initPerformanceSection();

    // Step E: Exterior Details / Interior Cockpit Section (#interior-experience)
    initInteriorSection();

    // Step F: Cinematic Transition Bridge (Interior -> Driving)
    initCinematicTransition();

    // Step G: Driving Experience Section (#driving-experience)
    initDrivingSection();

    // Step H: Technology & Innovation Section (#technology-innovation)
    initTechnologySection();

    // Step I: Lamborghini Legacy Timeline Section (#legacy-timeline)
    initLegacySection();

    // Step J: Gallery & Cinematic Lightbox Section (#gallery)
    initGallerySection();

    // Step K: Awards, Heritage & Ownership Experience Section (#heritage-ownership)
    initHeritageSection();

    // Step L: Final Cinematic CTA Section (#final-cta)
    initFinalCTA();

    // Step M: Finale Cinematic Grand Finale & Luxury Footer (#finale)
    initFinale();

    // Step N: Sort and refresh all ScrollTriggers so pin spacing is 100% exact
    if (gsapOK && typeof ScrollTrigger !== "undefined") {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
