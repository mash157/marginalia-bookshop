import { BOOKS } from "@/data/books";

const $ = <T extends Element = HTMLElement>(selector: string, root: ParentNode = document) => root.querySelector<T>(selector);
const $$ = <T extends Element = HTMLElement>(selector: string, root: ParentNode = document) => Array.from(root.querySelectorAll<T>(selector));
const clamp = (value: number, min = 0, max = 1) => Math.max(min, Math.min(max, value));
const ease = (t: number) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const pad = (n: number) => String(n).padStart(2, "0");
const HTML_ESCAPES: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" };
const esc = (value: unknown) => String(value ?? "").replace(/[&<>"']/g, (char) => HTML_ESCAPES[char] || char);
const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const surname = (author: string) => author.trim().split(/\s+/).pop() || "";
const moneyValue = (price: string) => Number(price.replace(/[^0-9.]/g, "")) || 0;

type BookItem = (typeof BOOKS)[number];
type CartApi = { add: (id: number) => void };
type WindowWithMarginalia = Window & { MarginaliaCart?: CartApi; Marginalia?: { openBag: () => void } };

function notify(message: string) {
  let toast = $(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    toast.setAttribute("role", "status");
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  requestAnimationFrame(() => toast?.classList.add("is-in"));
  window.setTimeout(() => toast?.classList.remove("is-in"), 2600);
}

function makeBookMarkup(book: BookItem) {
  return `
    <div class="shadow" aria-hidden="true"></div>
    <div class="face-back">${book.back ? `<img src="${esc(book.back)}" alt="" loading="lazy" decoding="async" crossorigin="anonymous">` : ""}</div>
    <div class="face-pages"></div><div class="face-top"></div>
    <div class="face-spine"><span class="sm">M</span><span class="st">${esc(book.title)}</span><span class="sa">${esc(surname(book.author))}</span></div>
    <div class="face-front"><img src="${esc(book.cover)}" alt="${esc(book.title)} cover" loading="eager" decoding="async" crossorigin="anonymous"></div>`;
}

const spineCache = new Map<string, { color: string; ink: string } | null>();
function getSpineColor(img: HTMLImageElement) {
  const key = img.currentSrc || img.src;
  if (spineCache.has(key)) return spineCache.get(key) || null;
  let result: { color: string; ink: string } | null = null;
  try {
    const canvas = document.createElement("canvas");
    canvas.width = 8; canvas.height = 40;
    const context = canvas.getContext("2d", { willReadFrequently: true });
    if (!context || !img.naturalWidth) throw new Error("Cover image not ready");
    context.drawImage(img, 0, 0, img.naturalWidth * 0.18, img.naturalHeight, 0, 0, 8, 40);
    const pixels = context.getImageData(0, 0, 8, 40).data;
    let r = 0, g = 0, b = 0, count = 0;
    for (let index = 0; index < pixels.length; index += 4) { r += pixels[index]; g += pixels[index + 1]; b += pixels[index + 2]; count++; }
    r = r / count * 0.86; g = g / count * 0.86; b = b / count * 0.86;
    result = { color: `rgb(${r | 0},${g | 0},${b | 0})`, ink: 0.299 * r + 0.587 * g + 0.114 * b > 150 ? "#2a2521" : "#f6efe2" };
  } catch { result = null; }
  spineCache.set(key, result);
  return result;
}
function paintSpine(bookEl: HTMLElement) {
  const img = $(".face-front img", bookEl);
  if (!img) return;
  const apply = () => {
    const color = getSpineColor(img as HTMLImageElement);
    if (color) {
      bookEl.style.setProperty("--spine", color.color);
      bookEl.style.setProperty("--spine-ink", color.ink);
    }
  };
  if ((img as HTMLImageElement).complete) apply();
  else img.addEventListener("load", apply, { once: true });
}
function createBook(book: BookItem, index: number) {
  const element = document.createElement("div");
  element.className = "book";
  element.style.setProperty("--r", String(book.ratio || 0.6667));
  element.style.setProperty("--th", String(0.105 + (index % 11) / 220));
  element.innerHTML = makeBookMarkup(book);
  element.tabIndex = 0;
  element.setAttribute("role", "listitem");
  element.setAttribute("aria-label", `${book.title}, by ${book.author}`);
  paintSpine(element);
  return element;
}

function flyToBag(src: string, from?: DOMRect) {
  const target = $<HTMLElement>("[data-bag-target]");
  if (!target || !from || !src || reduced()) return;
  const to = target.getBoundingClientRect();
  const flyer = document.createElement("img");
  flyer.src = src; flyer.alt = ""; flyer.className = "flyer";
  Object.assign(flyer.style, { left: `${from.left}px`, top: `${from.top}px`, width: `${from.width}px`, height: `${from.height}px` });
  document.body.appendChild(flyer);
  const dx = to.left + to.width / 2 - (from.left + from.width / 2);
  const dy = to.top + to.height / 2 - (from.top + from.height / 2);
  const scale = Math.max(0.04, Math.min(to.width / from.width, to.height / from.height) * 0.5);
  flyer.animate([
    { transform: "translate(0,0) scale(1) rotate(0)" },
    { transform: `translate(${dx * 0.45}px, ${dy * 0.45 - Math.max(60, Math.abs(dx) * 0.12)}px) scale(${0.3 + scale}) rotate(-10deg)`, offset: 0.55 },
    { transform: `translate(${dx}px, ${dy}px) scale(${scale}) rotate(-18deg)`, opacity: 0.5 }
  ], { duration: 850, easing: "cubic-bezier(.5,0,.3,1)", fill: "forwards" }).finished.finally(() => flyer.remove());
}

function openBookReader(book: BookItem, sourceBook: HTMLElement, index = 0) {
  const reader = $<HTMLElement>("#reader");
  if (!reader || reader.dataset.open === "true") return;
  const overlay = $(".reader-bg", reader) as HTMLElement;
  const ob = $(".ob", reader) as HTMLElement;
  const line = $(".ob-line", reader) as HTMLElement;
  const title = $(".ob-title", reader) as HTMLElement;
  const author = $(".ob-author", reader) as HTMLElement;
  const price = $(".ob-price", reader) as HTMLElement;
  const front = $(".ob-front", reader) as HTMLElement;
  const cover = $(".ob-front img", reader) as HTMLImageElement;
  const formats = $(".ob-formats", reader) as HTMLElement;
  const add = $(".ob-add", reader) as HTMLButtonElement;
  const link = $(".ob-link", reader) as HTMLAnchorElement;
  const box = $(".face-front", sourceBook) as HTMLElement;
  const sourceRect = box.getBoundingClientRect();
  reader.hidden = false;
  const bookRect = ob.getBoundingClientRect();
  const oh = Math.min(window.innerHeight * (window.innerWidth < 760 ? 0.78 : 0.72), 640, window.innerWidth * (window.innerWidth < 760 ? 0.9 : 0.46) / (window.innerWidth < 760 ? 0.6 : 0.6667));
  reader.style.setProperty("--oh", `${Math.round(oh)}px`);
  reader.style.setProperty("--ow", `${Math.round(oh * (book.ratio || 0.6667))}px`);
  line.textContent = book.line;
  title.textContent = book.title;
  author.textContent = `by ${book.author}`;
  price.textContent = book.price;
  cover.src = book.cover;
  front.style.setProperty("--spine", getComputedStyle(sourceBook).getPropertyValue("--spine") || "#b9a68a");
  link.hidden = true;
  formats.hidden = book.variants.length < 2;
  formats.innerHTML = book.variants.length > 1 ? book.variants.map((variant, i) => `<button type="button" data-variant="${variant.id}" aria-pressed="${i === 0}" ${variant.available ? "" : "disabled"}>${esc(variant.title)}</button>`).join("") : "";
  let chosen = book.variants.find((variant) => variant.available) || null;
  const updateChoice = (variantId: number) => {
    chosen = book.variants.find((variant) => variant.id === variantId) || chosen;
    if (!chosen) return;
    price.textContent = chosen.price;
    $$<HTMLButtonElement>("[data-variant]", formats).forEach((button) => button.setAttribute("aria-pressed", String(Number(button.dataset.variant) === variantId)));
    add.hidden = false;
  };
  $$<HTMLButtonElement>("[data-variant]", formats).forEach((button) => button.addEventListener("click", () => updateChoice(Number(button.dataset.variant))));
  if (chosen) updateChoice(chosen.id);
  add.hidden = !chosen;
  reader.classList.toggle("has-formats", book.variants.length > 1);
  reader.hidden = false;
  reader.dataset.open = "true";
  sourceBook.style.visibility = "hidden";
  document.documentElement.classList.add("is-locked");
  const dx = sourceRect.left + sourceRect.width / 2 - (bookRect.left + bookRect.width * 0.75);
  const dy = sourceRect.top + sourceRect.height / 2 - (bookRect.top + bookRect.height / 2);
  ob.style.transition = "none";
  ob.style.transform = `translate(${dx}px,${dy}px) scale(${sourceRect.height / Math.max(1, bookRect.height)})`;
  ob.getBoundingClientRect();
  requestAnimationFrame(() => {
    reader.classList.add("is-on");
    ob.style.transition = "transform .9s cubic-bezier(.6,0,.2,1)";
    ob.style.transform = "none";
    window.setTimeout(() => reader.classList.add("is-open"), 650);
  });

  const close = () => {
    reader.classList.remove("is-open");
    window.setTimeout(() => {
      const currentBox = ob.getBoundingClientRect();
      const source = box.getBoundingClientRect();
      if (!reduced() && source.width && source.height) {
        const centerX = currentBox.left + currentBox.width * 0.75;
        const centerY = currentBox.top + currentBox.height / 2;
        const dxBack = source.left + source.width / 2 - centerX;
        const dyBack = source.top + source.height / 2 - centerY;
        ob.style.transition = "transform .9s cubic-bezier(.6,0,.2,1)";
        ob.style.transform = `translate(${dxBack}px,${dyBack}px) scale(${source.height / Math.max(1, currentBox.height)})`;
      }
      reader.classList.remove("is-on");
      window.setTimeout(() => {
        reader.hidden = true;
        reader.dataset.open = "false";
        sourceBook.style.visibility = "";
        ob.style.transition = "none";
        ob.style.transform = "none";
        document.documentElement.classList.remove("is-locked");
      }, reduced() ? 0 : 900);
    }, reduced() ? 0 : 850);
  };
  reader.onkeydown = (event) => { if (event.key === "Escape") close(); };

  $$<HTMLButtonElement>("[data-reader-close]", reader).forEach((button) => button.onclick = close);
  add.onclick = () => {
    if (!chosen) return;
    const cart = (window as WindowWithMarginalia).MarginaliaCart;
    try {
      cart?.add(chosen.id);
      const coverRect = front.getBoundingClientRect();
      close();
      window.setTimeout(() => {
        flyToBag(book.cover, coverRect);
        notify(`${book.title} is in your bag`);
      }, 300);
    } catch (error) {
      notify(error instanceof Error ? error.message : "Couldn't add that to the bag.");
    }
  };
  void overlay;
  void index;
}

function Arc(section: HTMLElement) {
  if (section.dataset.arcStarted === "true") return;
  section.dataset.arcStarted = "true";
  const ring = $(".ah-ring", section) as HTMLElement;
  const cap = $(".ah-cap", section) as HTMLElement;
  const ticks = $(".ah-ticks", section) as HTMLElement;
  const dot = $(".ah-dot", section) as HTMLElement;
  const books = BOOKS;
  const count = books.length;
  if (!ring || !count) return;

  const info = books.map((book, index) => {
    const hash = [...book.handle].reduce((value, char) => (value * 31 + char.charCodeAt(0)) % 997, index * 7);
    return { scale: 0.93 + (hash % 5) / 70, thickness: 0.105 + (index % 11) / 220, ratio: clamp(book.ratio || 0.6667, 0.55, 0.85) };
  });
  let current = Math.floor((count - 1) / 2);
  let position = current;
  let shown = -1;
  let hoverCentre = false;
  const badge = document.createElement("span");
  badge.className = "ah-open";
  badge.setAttribute("aria-hidden", "true");
  badge.innerHTML = "Open<br>the book";
  ring.appendChild(badge);

  const elements = books.map((book, index) => {
    const element = createBook(book, index);
    element.addEventListener("click", () => {
      if (dragged) return;
      if (Math.round(position) === index && Math.abs(position - index) < 0.2) openBookReader(book, element, index);
      else { current = index; poke(); }
    });
    element.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") { event.preventDefault(); if (Math.round(position) === index) openBookReader(book, element, index); else { current = index; poke(); } }
    });
    element.addEventListener("pointerenter", () => { if (index === Math.round(current)) { hoverCentre = true; ring.classList.add("is-hover-centre"); } });
    element.addEventListener("pointerleave", () => { hoverCentre = false; ring.classList.remove("is-hover-centre"); });
    ring.appendChild(element);
    return element;
  });
  const everyLabel = Math.max(1, Math.ceil(count / 8));
  const yearsDiffer = new Set(books.map((book) => book.year)).size > count / 3;
  ticks.innerHTML = books.map((book, index) => `<button type="button" class="ah-tick${index % everyLabel === 0 ? " is-label" : ""}" data-index="${index}" aria-label="${esc(book.title)}"><span>${yearsDiffer ? esc(book.year) : pad(index + 1)}</span></button>`).join("");
  const tickElements = $$(".ah-tick", ticks) as HTMLButtonElement[];
  tickElements.forEach((tick) => tick.addEventListener("click", () => { current = Number(tick.dataset.index); poke(); }));

  let bookHeight = 320;
  let radius = 800;
  const resize = () => {
    const narrow = window.innerWidth < 760;
    bookHeight = Math.round(clamp(window.innerHeight * (narrow ? 0.34 : 0.43), 200, 420));
    radius = Math.max(380, Math.min(window.innerWidth * (narrow ? 0.75 : 0.5), 1000));
    section.style.setProperty("--bh", `${bookHeight}px`);
    elements.forEach((element, index) => element.style.setProperty("--bh", `${(bookHeight * info[index].scale).toFixed(1)}px`));
  };
  resize();
  window.addEventListener("resize", resize);

  let lastPoke = performance.now();
  const poke = () => { current = clamp(current, 0, count - 1); lastPoke = performance.now(); };
  const step = (direction: number) => { current = clamp(Math.round(current) + direction, 0, count - 1); poke(); };
  $$(".ah-arrow", section).forEach((button) => button.addEventListener("click", () => step(Number((button as HTMLElement).dataset.dir))));
  section.addEventListener("keydown", (event) => {
    if ((event.target as HTMLElement).closest("button, a")) return;
    if (event.key === "ArrowRight") { event.preventDefault(); step(1); }
    if (event.key === "ArrowLeft") { event.preventDefault(); step(-1); }
  });

  let drag: { x: number; y: number; current: number; active: boolean; id: number } | null = null;
  let dragged = false;
  const unit = () => bookHeight * 0.15;
  ring.addEventListener("pointerdown", (event) => {
    if (event.button !== 0) return;
    drag = { x: event.clientX, y: event.clientY, current, active: false, id: event.pointerId };
    dragged = false;
  });
  window.addEventListener("pointermove", (event) => {
    if (!drag || event.pointerId !== drag.id) return;
    const dx = event.clientX - drag.x;
    if (!drag.active && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(event.clientY - drag.y)) {
      drag.active = true; dragged = true;
      try { ring.setPointerCapture(event.pointerId); } catch { /* pointer capture is optional */ }
    }
    if (drag.active) { current = clamp(drag.current - dx / (unit() * 1.6), 0, count - 1); lastPoke = performance.now(); }
  }, { passive: true });
  const endDrag = () => {
    if (drag?.active) { current = Math.round(current); poke(); window.setTimeout(() => { dragged = false; }, 0); }
    drag = null;
  };
  window.addEventListener("pointerup", endDrag);
  window.addEventListener("pointercancel", endDrag);

  let wheelAccumulator = 0;
  let wheelTimer = 0;
  ring.addEventListener("wheel", (event) => {
    if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
    event.preventDefault();
    wheelAccumulator += event.deltaX;
    window.clearTimeout(wheelTimer);
    if (Math.abs(wheelAccumulator) > 40) { step(Math.sign(wheelAccumulator)); wheelAccumulator = 0; }
    wheelTimer = window.setTimeout(() => { wheelAccumulator = 0; }, 160);
  }, { passive: false });

  const lineFromX = (x: number) => clamp(Math.floor(((x - ticks.getBoundingClientRect().left) / ticks.getBoundingClientRect().width) * count), 0, count - 1);
  let lineDrag = false;
  ticks.addEventListener("pointerdown", (event) => { lineDrag = true; current = lineFromX(event.clientX); poke(); });
  window.addEventListener("pointermove", (event) => { if (lineDrag) { current = lineFromX(event.clientX); poke(); } }, { passive: true });
  window.addEventListener("pointerup", () => { lineDrag = false; });

  const showCaption = (index: number) => {
    const book = books[index];
    cap.innerHTML = `<div class="c-in"><h2>${esc(book.title)}</h2><p class="c-sub">${esc(book.author)}</p><span class="c-rule"></span><p class="c-meta">${esc([book.year, book.price].filter(Boolean).join(" — "))}</p></div>`;
    tickElements.forEach((tick, tickIndex) => tick.classList.toggle("on", tickIndex === index));
  };

  const canvas = $(".dust", section) as HTMLCanvasElement | null;
  const context = canvas?.getContext("2d");
  const motes = Array.from({ length: window.innerWidth < 760 ? 26 : 54 }, () => ({ x: Math.random(), y: Math.random(), r: 0.6 + Math.random() * 1.7, vx: (Math.random() - 0.5) * 0.006, vy: -0.002 - Math.random() * 0.006, phase: Math.random() * Math.PI * 2 }));
  const sizeDust = () => {
    if (!canvas || !context) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = section.clientWidth * dpr; canvas.height = section.clientHeight * dpr; canvas.dataset.dpr = String(dpr);
  };
  sizeDust(); window.addEventListener("resize", sizeDust);
  const drawDust = (dt: number, now: number) => {
    if (!canvas || !context || reduced()) return;
    const dpr = Number(canvas.dataset.dpr || 1);
    const width = section.clientWidth, height = section.clientHeight;
    context.setTransform(dpr, 0, 0, dpr, 0, 0); context.clearRect(0, 0, width, height);
    const time = now / 1000;
    for (const mote of motes) {
      mote.x += (mote.vx + Math.sin(time * 0.3 + mote.phase) * 0.002) * dt;
      mote.y += mote.vy * dt;
      if (mote.y < -0.02) { mote.y = 1.02; mote.x = Math.random(); }
      const light = Math.max(0, 1 - Math.abs((mote.x * width + mote.y * height * 0.33) - width * 0.28) / (width * 0.22));
      context.globalAlpha = (0.15 + 0.6 * light) * (0.6 + 0.4 * Math.sin(time * 1.5 + mote.phase));
      context.fillStyle = "#fffaf0"; context.beginPath(); context.arc(mote.x * width, mote.y * height, mote.r, 0, Math.PI * 2); context.fill();
    }
  };

  // The reading-room artwork stays fixed. Only the books move when visitors
  // browse the arc; moving the background with the pointer made the room feel unstable.

  let frame = 0;
  let lastTime = 0;
  const autoSeconds = Number(getComputedStyle(section).getPropertyValue("--auto")) || 0;
  const animate = (now: number) => {
    if (!section.isConnected) { cancelAnimationFrame(frame); return; }
    const dt = Math.min(0.05, (now - (lastTime || now)) / 1000);
    lastTime = now;
    const readerOpen = $("#reader")?.getAttribute("data-open") === "true";
    if (autoSeconds && !drag && !hoverCentre && !readerOpen && !reduced() && now - lastPoke > autoSeconds * 1000) {
      current = (Math.round(current) + 1) % count; lastPoke = now;
    }
    position = reduced() ? current : position + (current - position) * (1 - Math.exp(-dt * 6));
    if (Math.abs(current - position) < 0.0005) position = current;
    const turn = elements.map((_, index) => ease(clamp(1 - Math.abs(index - position))));
    const gap = bookHeight * 0.022;
    const widths = elements.map((_, index) => {
      const thickness = bookHeight * info[index].scale * info[index].thickness;
      return thickness + gap + (bookHeight * info[index].scale * info[index].ratio * 1.12 - thickness) * turn[index];
    });
    const centers: number[] = [];
    let x = 0;
    for (let index = 0; index < count; index++) { centers.push(x + widths[index] / 2); x += widths[index]; }
    const lower = clamp(Math.floor(position), 0, count - 1);
    const upper = Math.min(count - 1, lower + 1);
    const middle = centers[lower] + (centers[upper] - centers[lower]) * (position - lower);
    elements.forEach((element, index) => {
      const turned = turn[index];
      const offset = centers[index] - middle;
      const angle = clamp(offset / radius, -1.5, 1.5);
      const px = radius * Math.sin(angle);
      const pz = radius * (Math.cos(angle) - 1) - Math.abs(angle) * bookHeight * 0.9 + turned * bookHeight * 0.36;
      const rotation = (1 - turned) * 90 + (angle * 180 / Math.PI) * (1 - turned * 0.85);
      element.style.transform = `translate3d(${px.toFixed(1)}px,${(-turned * bookHeight * 0.02).toFixed(1)}px,${pz.toFixed(1)}px) rotateY(${rotation.toFixed(2)}deg)`;
      element.style.zIndex = String(Math.round(200 - Math.abs(index - position) * 6));
    });
    const activeIndex = clamp(Math.round(position), 0, count - 1);
    if (activeIndex !== shown) { shown = activeIndex; showCaption(activeIndex); }
    if (dot) dot.style.left = `${(((position + 0.5) / count) * 100).toFixed(3)}%`;
    drawDust(dt, now);
    frame = requestAnimationFrame(animate);
  };

  const observer = new IntersectionObserver((entries) => {
    if (entries[0]?.isIntersecting) {
      if (!frame) { lastTime = 0; frame = requestAnimationFrame(animate); }
    } else if (frame) { cancelAnimationFrame(frame); frame = 0; }
  }, { rootMargin: "0px" });
  observer.observe(section);
  showCaption(current);

  const cleanup = () => {
    observer.disconnect();
    cancelAnimationFrame(frame);
    window.removeEventListener("resize", resize);
    window.removeEventListener("resize", sizeDust);
  };
  window.addEventListener("pagehide", cleanup, { once: true });
}

function Visit(section: HTMLElement) {
  const frame = $(".visit-frame", section) as HTMLElement | null;
  if (!frame || section.dataset.visitStarted === "true") return;
  section.dataset.visitStarted = "true";
  let progress = 0;
  let frameId = 0;
  let last = 0;
  const through = () => {
    const rect = section.getBoundingClientRect();
    return clamp((window.innerHeight - rect.top) / (window.innerHeight + rect.height * 0.55));
  };
  const animate = (now: number) => {
    const dt = Math.min(0.05, (now - (last || now)) / 1000);
    last = now;
    const target = through();
    progress = reduced() ? target : progress + (target - progress) * (1 - Math.exp(-dt * 6));
    frame.style.setProperty("--p", progress.toFixed(4));
    frameId = requestAnimationFrame(animate);
  };
  const observer = new IntersectionObserver((entries) => {
    if (entries[0]?.isIntersecting) {
      if (!frameId) { last = 0; frameId = requestAnimationFrame(animate); }
    } else if (frameId) { cancelAnimationFrame(frameId); frameId = 0; }
  }, { rootMargin: "0px" });
  observer.observe(section);
  window.addEventListener("pagehide", () => { observer.disconnect(); cancelAnimationFrame(frameId); }, { once: true });
}

/* ───────────────────────── Genre shelves: oak planks and sliding books ───────────────────────── */
function Shelves(row: HTMLElement) {
  if (row.dataset.shelvesStarted === "true") return;
  row.dataset.shelvesStarted = "true";
  const data = $("script[data-books]", row);
  const list = $(".gs-books", row) as HTMLElement | null;
  const shelf = $(".gs-shelf", row) as HTMLElement | null;
  const tip = $(".gs-tip", row) as HTMLElement | null;
  let books: BookItem[] = [];
  try { books = JSON.parse(data?.textContent || "[]") as BookItem[]; } catch { books = []; }
  if (!books.length || !list || !shelf) return;

  books.forEach((book, index) => {
    const slot = document.createElement("div");
    slot.className = "gs-slot";
    slot.setAttribute("role", "listitem");
    const hash = [...book.handle].reduce((value, char) => (value * 31 + char.charCodeAt(0)) % 997, index * 7);
    slot.style.setProperty("--i", String(index));
    slot.style.setProperty("--s", (0.84 + (hash % 9) / 50).toFixed(3));
    slot.style.setProperty("--th", (0.105 + (index % 11) / 220).toFixed(3));
    slot.style.setProperty("--r", String(book.ratio || 0.6667));
    const bookEl = createBook(book, index);
    bookEl.style.setProperty("--bh", "var(--bhs)");
    bookEl.setAttribute("role", "button");
    bookEl.setAttribute("aria-label", `${book.title}, by ${book.author}. Open the book`);
    bookEl.tabIndex = 0;
    slot.appendChild(bookEl);
    if (index === books.length - 1 && books.length > 3) slot.classList.add("is-leaning");

    const showTip = () => {
      slot.classList.add("is-out");
      slot.style.zIndex = "5";
      if (!tip) return;
      const slotRect = slot.getBoundingClientRect();
      const shelfRect = shelf.getBoundingClientRect();
      tip.innerHTML = `<b>${esc(book.title)}</b><span>${esc(book.author)} · ${esc(book.price)}</span>`;
      tip.style.left = `${clamp(slotRect.left + slotRect.width / 2 - shelfRect.left, 120, shelfRect.width - 120)}px`;
      tip.classList.add("is-on");
    };
    const hideTip = () => {
      slot.classList.remove("is-out");
      slot.style.zIndex = "";
      tip?.classList.remove("is-on");
    };
    slot.addEventListener("pointerenter", (event) => { if (event.pointerType === "mouse") showTip(); });
    slot.addEventListener("pointerleave", (event) => { if (event.pointerType === "mouse") hideTip(); });
    bookEl.addEventListener("focus", showTip);
    bookEl.addEventListener("blur", hideTip);
    const open = () => { hideTip(); openBookReader(book, bookEl, index); };
    bookEl.addEventListener("click", open);
    bookEl.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") { event.preventDefault(); open(); }
    });
    list.appendChild(slot);
  });

  list.addEventListener("scroll", () => tip?.classList.remove("is-on"), { passive: true });
  const observer = new IntersectionObserver((entries) => {
    if (entries[0]?.isIntersecting) { row.classList.add("is-in"); observer.disconnect(); }
  }, { rootMargin: "0px 0px -12% 0px" });
  observer.observe(row);
}

/* ───────────────────────── Bookseller's pick: scroll turns spine → cover → back ───────────────────────── */
function Pick(section: HTMLElement) {
  if (section.dataset.pickStarted === "true") return;
  section.dataset.pickStarted = "true";
  const spin = $(".pick-spin", section) as HTMLElement | null;
  const stage = $(".pick-stage", section) as HTMLElement | null;
  const note = $<HTMLElement>("[data-words]", section);
  const sign = $<HTMLElement>("[data-sign]", section);
  const buy = $<HTMLElement>("[data-buy]", section);
  const room = $(".pick-room", section) as HTMLElement | null;
  const book = BOOKS.find((item) => item.handle === "the-salt-orchard") || BOOKS[0];
  if (!spin || !stage || !book) return;

  const bookEl = createBook(book, 0);
  bookEl.classList.add("is-pick");
  spin.appendChild(bookEl);

  const words = note ? note.textContent?.trim().split(/\s+/) || [] : [];
  if (note && !note.dataset.split) {
    note.dataset.split = "1";
    note.innerHTML = words.map((word) => `<span class="w">${esc(word)}</span>`).join(" ");
  }
  const wordEls = note ? $$(".w", note) : [];
  const hasBack = !!book.back;
  let angle = 90;
  let shownWords = -1;
  let frame = 0;
  let last = 0;

  // A sticky stage's travel is section height minus the stage's own height.
  // Measuring the real stage avoids progress jumps when mobile height is constrained.
  const through = () => {
    const rect = section.getBoundingClientRect();
    const travel = Math.max(1, section.offsetHeight - stage.offsetHeight);
    return clamp(-rect.top / travel);
  };

  const animate = (now: number) => {
    if (!section.isConnected) { cancelAnimationFrame(frame); return; }
    const dt = Math.min(0.05, (now - (last || now)) / 1000);
    last = now;
    const progress = through();

    // Show the spine briefly, bring the front cover squarely toward the visitor,
    // hold that front view through the note, then reveal the back near the end.
    let target: number;
    if (progress < 0.12) {
      // Settle from the spine to a straight-on front cover early in the sequence.
      target = 90 * (1 - ease(progress / 0.12));
    } else if (progress < 0.88) {
      // Keep the front cover facing the visitor for most of the reading sequence.
      target = 0;
    } else {
      // Reveal the back only in the final part of the sticky scroll section.
      const backProgress = clamp((progress - 0.88) / 0.12);
      target = hasBack ? 180 * ease(backProgress) : 24 * ease(backProgress);
    }

    // A slightly softer follow keeps the turn smooth even during a fast wheel/trackpad scroll.
    angle = reduced() ? target : angle + (target - angle) * (1 - Math.exp(-dt * 4.8));
    const bob = reduced() ? 0 : Math.sin(now / 1600) * 4;
    spin.style.transform = `translateY(${bob.toFixed(1)}px) rotateX(2deg) rotateY(${angle.toFixed(2)}deg)`;
    section.style.setProperty("--show", String(clamp((progress - 0.045) / 0.2)));
    section.style.setProperty("--p", String(progress));
    if (room) room.style.opacity = String(clamp(1 - Math.max(0, progress - 0.02) / 0.34));

    const wordCount = Math.round(clamp((progress - 0.2) / 0.42) * wordEls.length);
    if (wordCount !== shownWords) {
      shownWords = wordCount;
      wordEls.forEach((word, index) => word.classList.toggle("on", index < wordCount));
    }
    if (sign) sign.classList.toggle("on", progress > 0.66);
    if (buy) buy.classList.toggle("on", progress > 0.72);
    frame = requestAnimationFrame(animate);
  };

  const observer = new IntersectionObserver((entries) => {
    if (entries[0]?.isIntersecting) {
      if (!frame) { last = 0; frame = requestAnimationFrame(animate); }
    } else if (frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
  }, { rootMargin: "0px" });
  observer.observe(section);
  window.addEventListener("pagehide", () => { observer.disconnect(); cancelAnimationFrame(frame); }, { once: true });
}

/* ───────────────────────── book cards and scroll reveals ───────────────────────── */
function Cards() {
  $$(".bc .book").forEach((book) => paintSpine(book as HTMLElement));
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const card = entry.target as HTMLElement;
      const siblings = card.parentElement ? Array.from(card.parentElement.children) : [];
      card.style.setProperty("--k", String(Math.max(0, siblings.indexOf(card) % 4)));
      card.classList.add("is-in");
      revealObserver.unobserve(card);
    });
  }, { rootMargin: "0px 0px -10% 0px" });
  $$<HTMLElement>("[data-reveal]").forEach((element) => revealObserver.observe(element));

  if (document.documentElement.dataset.cardEvents === "true") return;
  document.documentElement.dataset.cardEvents = "true";
  document.addEventListener("click", (event) => {
    const target = event.target as HTMLElement | null;
    if (!target) return;
    const read = target.closest<HTMLElement>("[data-read]");
    if (read) {
      const card = read.closest<HTMLElement>(".bc");
      if (card) {
        event.preventDefault();
        let book: BookItem | undefined;
        try { book = JSON.parse(card.dataset.book || "null") as BookItem; } catch { book = undefined; }
        const model = card.querySelector<HTMLElement>(".book");
        if (book && model) openBookReader(book, model);
        return;
      }
    }
    const pickRead = target.closest<HTMLElement>("[data-pick-read]");
    if (pickRead) {
      const model = pickRead.closest<HTMLElement>("[data-pick]")?.querySelector<HTMLElement>(".book");
      const book = BOOKS.find((item) => item.handle === "the-salt-orchard");
      if (book && model) openBookReader(book, model);
      return;
    }
    const add = target.closest<HTMLButtonElement>("[data-add-id]");
    if (add) {
      event.preventDefault();
      if (add.disabled) return;
      const id = Number(add.dataset.addId);
      const book = BOOKS.find((item) => item.variants.some((variant) => variant.id === id));
      const model = add.closest<HTMLElement>(".bc")?.querySelector<HTMLElement>(".book")
        || add.closest<HTMLElement>("[data-pick]")?.querySelector<HTMLElement>(".book");
      const face = model?.querySelector<HTMLElement>(".face-front");
      const rect = face?.getBoundingClientRect() || add.getBoundingClientRect();
      const cart = (window as WindowWithMarginalia).MarginaliaCart;
      if (!book || !cart) { notify("The bag is not ready yet. Please try again."); return; }
      add.disabled = true;
      try {
        cart.add(id);
        if (face) void flyToBag(book.cover, rect);
        notify(`${book.title} is in your bag`);
      } catch (error) {
        notify(error instanceof Error ? error.message : "Couldn't add that to the bag.");
      } finally {
        window.setTimeout(() => { add.disabled = false; }, 500);
      }
    }
  });
}

function FooterMotion() {
  const word = $<HTMLElement>("[data-foot-word]");
  if (!word) return;
  const observer = new IntersectionObserver((entries) => word.classList.toggle("in", !!entries[0]?.isIntersecting), { threshold: 0.3 });
  observer.observe(word);
}

export function bootMarginalia() {
  if (typeof window === "undefined" || (window as Window & { __marginalia?: boolean }).__marginalia) return;
  (window as Window & { __marginalia?: boolean }).__marginalia = true;
  const section = $<HTMLElement>("[data-arc]");
  if (section) Arc(section);
  const visitSection = $<HTMLElement>("[data-visit]");
  if (visitSection) Visit(visitSection);
  $$<HTMLElement>("[data-genre]").forEach((row) => Shelves(row));
  const pickSection = $<HTMLElement>("[data-pick]");
  if (pickSection) Pick(pickSection);
  Cards();
  FooterMotion();
  const nav = $("#nav");
  if (nav) {
    const updateNav = () => nav.classList.toggle("is-past", window.scrollY > 40);
    updateNav(); window.addEventListener("scroll", updateNav, { passive: true });
  }
  // Let a script or a future component open the bag without coupling the animation layer to React.
  (window as WindowWithMarginalia).Marginalia = { openBag: () => window.dispatchEvent(new Event("marginalia:bag-open")) };
}
