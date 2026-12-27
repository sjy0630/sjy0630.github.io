const clamp = (x) => Math.min(1, Math.max(0, x));
const ease = (x, a, b) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const px = (x) => x.toFixed(4) + "px";
const move = (x, y = 0) => "translate3d(" + px(x) + "," + px(y) + ",0)";
const zoom = (s) => " scale(" + s.toFixed(6) + ")";

// Each pose is a pure function of progress. All of the layout measurements
// are made together on mount or resize, never while interpolating poses.
function pose(m, p) {
  const scale = 1 - (1 - 32 / m.w) * (0.24 * p + 0.76 * ease(p, 0, 0.9));
  const tuck = 0.26 * (1 - (1 - p) ** 2) + 0.74 * ease(p, 0.34, 1) ** 1.65;
  const y = m.start + (m.dock - m.start) * tuck;
  const crop = (m.h - m.w) * 0.5 * ease(p, 0.44, 1);
  const space = 44 * ease(p, 0.46, 0.76);
  const x = -m.shift * ease(p, 0.2, 1);
  // Round only the small portrait layer. A single continuous outline
  // avoids the clipped corners of two intersecting shapes.
  const round = 12 + (m.w / 2 - 12) * ease(p, 0.28, 0.91);
  const face = 1 + 0.54 * ease(p, 0.5, 0.98);
  const lift = y + (m.h - 2 * crop) * scale - m.start - m.h;
  return {
    main: { transform: move(x) },
    footer: { transform: move(x) },
    name: { transform: move(space) },
    photo: {
      transform: move(-space, y - m.anchor - crop * scale) + zoom(scale),
      opacity: 1 - 0.24 * Math.sin(Math.PI * p) ** 2,
    },
    mask: { clipPath: "inset(" + px(crop) + " 0px round " + px(round) + ")" },
    image: { transform: "scale(" + face.toFixed(6) + ")" },
    rail: { transform: move(0, lift), opacity: 1 - ease(p, 0.035, 0.5) },
    links: { transform: move(space), opacity: ease(p, 0.38, 0.79) },
  };
}

function attach(root, motion) {
  const compact = matchMedia("(max-width:569px)");
  const nav = root.querySelector("[data-nav]");
  const name = nav.querySelector(".page-shell > a");
  const rail = root.querySelector(".profile");
  const grid = rail.parentElement;
  const original = rail.querySelector(".portrait");
  const photo = document.createElement("span"),
    mask = document.createElement("span");
  const image = original.querySelector("img").cloneNode();
  photo.className = "fold-photo";
  mask.className = "fold-mask";
  photo.setAttribute("aria-hidden", "true");
  image.alt = "";
  image.removeAttribute("data-asset");
  mask.append(image);
  photo.append(mask);
  name.prepend(photo);
  const links = document.createElement("div");
  links.className = "fold-links";
  for (const [sel, label] of [
    [".email", "邮箱"],
    [".profile-cv", "简历"],
  ]) {
    const a = rail.querySelector(sel);
    if (!a) continue;
    const copy = a.cloneNode(false);
    copy.className = "";
    copy.textContent = root.lang === "zh-CN" ? label : sel === ".email" ? "Email" : "CV";
    links.append(copy);
  }
  name.after(links);
  const targets = {
    name,
    photo,
    mask,
    image,
    links,
    rail,
    main: root.querySelector("main"),
    footer: root.querySelector("footer"),
  };
  const canTimeline =
    typeof ScrollTimeline === "function" &&
    typeof Animation !== "undefined" &&
    "rangeEnd" in Animation.prototype &&
    CSS.supports("animation-range-end", "200px");
  let tracks = [],
    metrics,
    previous = "",
    fallback = false,
    progress = 0,
    raf = 0,
    lastTime = 0,
    measureId = 0,
    flags = -1;
  function clearTracks() {
    cancelAnimationFrame(raf);
    lastTime = raf = 0;
    for (const item of tracks) item.cancel();
    tracks = [];
    for (const el of Object.values(targets)) {
      el.style.removeProperty("transform");
      el.style.removeProperty("opacity");
    }
  }
  function switchTargets(p) {
    const next = (p >= 0.5 ? 1 : 0) + (p > 0.38 ? 2 : 0) + (p > 0.95 ? 4 : 0);
    if (next === flags) return;
    flags = next;
    rail.classList.toggle("fold-hidden", !!(next & 1));
    links.classList.toggle("fold-visible", !!(next & 2));
    photo.classList.toggle("docked", !!(next & 4));
  }
  function animateNative() {
    if (!canTimeline) return false;
    try {
      const timeline = new ScrollTimeline({ source: document.scrollingElement, axis: "block" });
      const poses = Array.from({ length: 65 }, (_, i) => pose(metrics, i / 64));
      for (const key of metrics.keys) {
        const animation = targets[key].animate(
          poses.map((frame) => frame[key]),
          {
            timeline,
            rangeStart: "0px",
            rangeEnd: px(metrics.distance),
            fill: "both",
            duration: "auto",
          },
        );
        tracks.push(animation);
        if (animation.timeline !== timeline || animation.rangeEnd === "normal")
          throw Error("Scroll range unavailable");
      }
      return true;
    } catch {
      clearTracks();
      return false;
    }
  }
  function paint(p) {
    const current = pose(metrics, p);
    for (const key of metrics.keys) Object.assign(targets[key].style, current[key]);
    switchTargets(p);
  }
  // On older browsers only, use direct writes to each animated element.
  // No inherited per-frame custom properties and no reads after writes.
  function follow(now) {
    const goal = clamp(scrollY / metrics.distance);
    const dt = lastTime ? Math.min(64, Math.max(1, now - lastTime)) : 16;
    const next = goal + (progress - goal) * Math.exp(-dt / (metrics.small ? 20 : 42));
    progress = Math.abs(goal - next) < 0.0005 ? goal : next;
    paint(progress);
    if (progress === goal) {
      raf = lastTime = 0;
      return;
    }
    lastTime = now;
    raf = requestAnimationFrame(follow);
  }
  function scroll() {
    if (!metrics) return;
    const p = clamp(scrollY / metrics.distance);
    if (!fallback) switchTargets(p);
    else if (!raf && p !== progress) raf = requestAnimationFrame(follow);
  }
  function measure() {
    measureId = 0;
    if (!motion.matches || !root.isConnected) return;
    const small = compact.matches;
    const w = original.offsetWidth,
      h = original.offsetHeight;
    if (!w || !h) return;
    const y = scrollY,
      bar = nav.getBoundingClientRect(),
      b = name.getBoundingClientRect();
    const start = small
      ? original.getBoundingClientRect().top + y
      : grid.getBoundingClientRect().top + y + parseFloat(getComputedStyle(grid).paddingTop);
    const shift = small
      ? 0
      : (grid.getBoundingClientRect().width - targets.main.getBoundingClientRect().width) / 2;
    const dock = (bar.height - 32) / 2,
      anchor = b.top - bar.top;
    const distance = ((small ? h * 0.92 : h + (start - bar.height) + 18) * 4) / 3;
    const sig = [small, w, h, Math.round(start), shift, dock, anchor].join("/");
    if (previous === sig) return;
    previous = sig;
    clearTracks();
    const keys = small ? ["name", "photo", "mask", "image"] : Object.keys(targets);
    metrics = { w, h, start, shift, dock, anchor, distance, small, keys };
    rail.style.setProperty("--rail-top", px(start));
    photo.style.width = px(w);
    photo.style.height = image.style.height = px(h);
    progress = clamp(y / distance);
    flags = -1;
    fallback = !animateNative();
    if (fallback) paint(progress);
    else switchTargets(progress);
  }
  function resize() {
    if (!measureId) measureId = requestAnimationFrame(measure);
  }
  root.classList.add("folding");
  const observer = new ResizeObserver(resize);
  for (const el of [nav, original, grid]) observer.observe(el);
  window.addEventListener("scroll", scroll, { passive: true });
  window.addEventListener("resize", resize);
  window.addEventListener("pageshow", resize);
  measure();
  return () => {
    observer.disconnect();
    window.removeEventListener("scroll", scroll);
    window.removeEventListener("resize", resize);
    window.removeEventListener("pageshow", resize);
    cancelAnimationFrame(measureId);
    clearTracks();
    root.classList.remove("folding");
    rail.style.removeProperty("--rail-top");
    rail.classList.remove("fold-hidden");
    links.remove();
    photo.remove();
  };
}

export function enableProfileMotion(root) {
  if (!root || !window.ResizeObserver) return;
  const motion = window.matchMedia("screen and (prefers-reduced-motion:no-preference)");
  let detach;
  function update() {
    detach?.();
    detach = motion.matches ? attach(root, motion) : undefined;
  }
  update();
  motion.addEventListener("change", update);
  return () => {
    motion.removeEventListener("change", update);
    detach?.();
  };
}
