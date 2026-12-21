/* ============================================================
   ANANYA BAKERY — app.js
   ------------------------------------------------------------
   EVERYTHING YOU MAY WANT TO CHANGE IS IN THE TWO BLOCKS BELOW:
   1) SITE     -> bakery name, city, phone, Instagram, address, map
   2) PRODUCTS -> cakes, weights, prices, photos
   ============================================================ */

const SITE = {
  bakery: "Ananya Bakery",
  city: "Coimbatore",
  phoneDisplay: "+91 95803 67662",
  phoneDial: "+919580367662",
  whatsapp: "919580367662", // country code + number, digits only
  instagram: "https://www.instagram.com/your_arjun_7x._/",
  instaHandle: "@your_arjun_7x._",
  address: "12, Race Course Road, Coimbatore, Tamil Nadu 641018",
  timing: "9 AM – 9 PM",
  mapQuery: "Race Course Road, Coimbatore, Tamil Nadu",
  deliveryCharge: 60, // default shown in the builder, customer can edit it
};

/* Prices are in INR. Add, remove or rename items freely. */
const PRODUCTS = [
  { id: "truffle", name: "Chocolate Truffle Cake", desc: "Rich Belgian-style chocolate ganache with soft chocolate sponge.", img: "assets/img/truffle.jpg", tag: "100% Eggless", fav: "Bestseller", prices: { "500g": 549, "1kg": 1049, "2kg": 1999 } },
  { id: "redvelvet", name: "Red Velvet Cake", desc: "Velvety red sponge layered with creamy cream-cheese frosting.", img: "assets/img/redvelvet.jpg", tag: "100% Eggless", fav: "Loved", prices: { "500g": 599, "1kg": 1149, "2kg": 2199 } },
  { id: "butterscotch", name: "Butterscotch Cake", desc: "Caramel cream, golden praline crunch and buttery sponge.", img: "assets/img/butterscotch.jpg", tag: "100% Eggless", fav: "", prices: { "500g": 499, "1kg": 949, "2kg": 1799 } },
  { id: "blackforest", name: "Black Forest Cake", desc: "Whipped cream, chocolate flakes and juicy cherries.", img: "assets/img/blackforest.jpg", tag: "100% Eggless", fav: "Classic", prices: { "500g": 549, "1kg": 1049, "2kg": 1999 } },
  { id: "pineapple", name: "Pineapple Cake", desc: "Light vanilla sponge with cream and fresh pineapple chunks.", img: "assets/img/pineapple.jpg", tag: "100% Eggless", fav: "", prices: { "500g": 449, "1kg": 849, "2kg": 1599 } },
  { id: "cupcakes", name: "Cupcakes", desc: "Assorted cupcakes with swirled buttercream frosting.", img: "assets/img/cupcakes.jpg", tag: "100% Eggless", fav: "Party Pick", prices: { "500g": 399, "1kg": 749, "2kg": 1399 } },
  { id: "brownies", name: "Brownies", desc: "Fudgy, gooey chocolate brownies with walnuts.", img: "assets/img/brownies.jpg", tag: "100% Eggless", fav: "", prices: { "500g": 449, "1kg": 849, "2kg": 1599 } },
  { id: "breads", name: "Breads", desc: "Freshly baked artisan loaves and soft sandwich breads.", img: "assets/img/breads.jpg", tag: "Fresh Daily", fav: "", prices: { "500g": 199, "1kg": 379, "2kg": 699 } },
];

const SIZES = ["500g", "1kg", "2kg"];
const FLAVOURS = ["Chocolate Truffle", "Red Velvet", "Butterscotch", "Black Forest", "Pineapple", "Vanilla", "Blueberry", "Photo Cake", "Other"];
const BUILDER_SIZES = ["500g", "1kg", "2kg", "3kg", "Custom"];
const SIZE_SERVES = { "500g": "Serves approx. 4–6 people", "1kg": "Serves approx. 8–12 people", "2kg": "Serves approx. 16–24 people", "3kg": "Serves approx. 25–35 people", "Custom": "Tell us your guest count in the design notes" };

/* ============================================================
   HELPERS
   ============================================================ */
const WA_BASE = "https://wa.me/" + SITE.whatsapp + "?text=";
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function waLink(message) {
  return WA_BASE + encodeURIComponent(message);
}

function openWhatsApp(message) {
  window.open(waLink(message), "_blank", "noopener");
}

function formatINR(n) {
  return "₹" + Number(n).toLocaleString("en-IN");
}

function formatDate(iso) {
  if (!iso) return "";
  const d = new Date(iso + "T00:00:00");
  if (isNaN(d)) return iso;
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

function formatTime(hhmm) {
  if (!hhmm) return "";
  const [h, m] = hhmm.split(":").map(Number);
  const d = new Date();
  d.setHours(h, m, 0, 0);
  return d.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit", hour12: true });
}

/* ============================================================
   APPLY SITE SETTINGS TO THE PAGE
   ============================================================ */
function applySite() {
  $$("[data-site]").forEach((el) => {
    const key = el.dataset.site;
    if (key === "phone") { el.textContent = SITE.phoneDisplay; return; }
    if (SITE[key] !== undefined) el.textContent = SITE[key];
  });
  const tel = "tel:" + SITE.phoneDial;
  const map = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(SITE.mapQuery);
  $$('[data-site-link="tel"]').forEach((a) => (a.href = tel));
  $$('[data-site-link="map"]').forEach((a) => (a.href = map));
  $$('[data-site-link="instagram"]').forEach((a) => (a.href = SITE.instagram));
  const frame = $(".footer__map iframe");
  if (frame) frame.src = "https://www.google.com/maps?q=" + encodeURIComponent(SITE.mapQuery) + "&output=embed";
  document.title = SITE.bakery + " - Best Cake Shop in " + SITE.city + " | Order Online";
  const yr = $("#year");
  if (yr) yr.textContent = new Date().getFullYear();
}

/* ============================================================
   WHATSAPP BUTTONS
   ============================================================ */
function bindWhatsApp() {
  $$("[data-wa]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      openWhatsApp(el.dataset.waMsg || "Hi! I want to order.");
    });
  });
}

/* ============================================================
   BESTSELLER GRID
   ============================================================ */
function renderProducts() {
  const grid = $("#productGrid");
  if (!grid) return;

  grid.innerHTML = PRODUCTS.map((p) => {
    const first = SIZES[0];
    const isEgg = /eggless/i.test(p.tag);
    return `
      <article class="product" data-id="${p.id}">
        <div class="product__media">
          <img src="${p.img}" alt="${p.name} baked fresh at ${SITE.bakery}" width="700" height="644" loading="lazy" />
          <span class="product__tag ${isEgg ? "" : "product__tag--egg"}">${p.tag}</span>
          ${p.fav ? `<span class="product__fav">${p.fav}</span>` : ""}
        </div>
        <div class="product__body">
          <h3 class="product__name">${p.name}</h3>
          <p class="product__desc">${p.desc}</p>
          <div class="sizes" role="radiogroup" aria-label="Choose size for ${p.name}">
            ${SIZES.map((s, i) => `<button type="button" class="size-btn ${i === 0 ? "is-active" : ""}" data-size="${s}" role="radio" aria-checked="${i === 0}">${s}</button>`).join("")}
          </div>
          <div class="product__foot">
            <div class="product__price" data-price>${formatINR(p.prices[first])}<small>incl. of all taxes</small></div>
          </div>
          <button type="button" class="btn btn--dark" data-add>
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M17.5 14.4c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.7.2s-.8 1-1 1.2c-.2.2-.4.3-.7.1s-1.3-.5-2.5-1.6c-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5s-.7-1.7-1-2.3c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.2-.3-.3-.6-.4zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"/></svg>
            Add to Order
          </button>
        </div>
      </article>`;
  }).join("");

  // size switch + order click
  grid.addEventListener("click", (e) => {
    const card = e.target.closest(".product");
    if (!card) return;
    const product = PRODUCTS.find((p) => p.id === card.dataset.id);
    if (!product) return;

    const sizeBtn = e.target.closest(".size-btn");
    if (sizeBtn) {
      $$(".size-btn", card).forEach((b) => {
        const on = b === sizeBtn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-checked", on);
      });
      const priceEl = $("[data-price]", card);
      priceEl.innerHTML = formatINR(product.prices[sizeBtn.dataset.size]) + "<small>incl. of all taxes</small>";
      // tiny price pop
      if (window.gsap) gsap.fromTo(priceEl, { scale: 0.92 }, { scale: 1, duration: 0.35, ease: "back.out(2)" });
      return;
    }

    const addBtn = e.target.closest("[data-add]");
    if (addBtn) {
      const size = $(".size-btn.is-active", card).dataset.size;
      const date = $("#cakeDate") && $("#cakeDate").value ? formatDate($("#cakeDate").value) : formatDate(todayISO());
      const msg = `Hi! I want to order ${product.name} - ${size} - Delivery Date: ${date}`;
      addBtn.classList.add("is-added");
      openWhatsApp(msg);
    }
  });
}

function todayISO(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().slice(0, 10);
}

/* ============================================================
   CUSTOM CAKE BUILDER
   ============================================================ */
const builderState = {
  flavour: FLAVOURS[0],
  size: "1kg",
  mode: "delivery",
};

function renderBuilderChips() {
  const flavourWrap = $("#flavourChips");
  const sizeWrap = $("#sizeChips");
  if (!flavourWrap || !sizeWrap) return;

  flavourWrap.innerHTML = FLAVOURS.map(
    (f, i) => `<button type="button" class="chip ${i === 0 ? "is-active" : ""}" data-flavour="${f}" role="radio" aria-checked="${i === 0}">${f}</button>`
  ).join("");
  sizeWrap.innerHTML = BUILDER_SIZES.map(
    (s) => `<button type="button" class="chip ${s === "1kg" ? "is-active" : ""}" data-bsize="${s}" role="radio" aria-checked="${s === "1kg"}">${s}</button>`
  ).join("");

  flavourWrap.addEventListener("click", (e) => {
    const chip = e.target.closest("[data-flavour]");
    if (!chip) return;
    builderState.flavour = chip.dataset.flavour;
    $$("[data-flavour]", flavourWrap).forEach((c) => {
      const on = c === chip;
      c.classList.toggle("is-active", on);
      c.setAttribute("aria-checked", on);
    });
  });

  sizeWrap.addEventListener("click", (e) => {
    const chip = e.target.closest("[data-bsize]");
    if (!chip) return;
    builderState.size = chip.dataset.bsize;
    $$("[data-bsize]", sizeWrap).forEach((c) => {
      const on = c === chip;
      c.classList.toggle("is-active", on);
      c.setAttribute("aria-checked", on);
    });
    const hint = $("#sizeHint");
    if (hint) hint.textContent = SIZE_SERVES[builderState.size] || "";
  });
}

function bindBuilder() {
  const form = $("#cakeForm");
  if (!form) return;

  // date defaults: tomorrow; min: today
  const dateInput = $("#cakeDate");
  dateInput.min = todayISO();
  dateInput.value = todayISO(1);
  const chargeInput = $("#deliveryCharge");
  if (chargeInput) chargeInput.value = SITE.deliveryCharge;

  // delivery / pickup toggle
  const toggleBtns = $$(".toggle__btn", form);
  const panelDelivery = $("#panelDelivery");
  const panelPickup = $("#panelPickup");
  toggleBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      builderState.mode = btn.dataset.mode;
      toggleBtns.forEach((b) => {
        const on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-checked", on);
      });
      const isDelivery = builderState.mode === "delivery";
      panelDelivery.classList.toggle("is-hidden", !isDelivery);
      panelPickup.classList.toggle("is-hidden", isDelivery);
    });
  });

  // photo name preview
  const photoInput = $("#cakePhoto");
  const uploadName = $("#uploadName");
  photoInput.addEventListener("change", () => {
    const file = photoInput.files && photoInput.files[0];
    if (file) {
      uploadName.textContent = file.name;
      uploadName.hidden = false;
    } else {
      uploadName.hidden = true;
    }
  });

  // submit -> WhatsApp
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const errEl = $("#formError");
    const name = $("#custName").value.trim();
    const phone = $("#custPhone").value.trim();
    const date = dateInput.value;
    const time = $("#cakeTime").value;

    const errors = [];
    if (!name) errors.push("your name");
    if (!/^[0-9+\-\s]{10,15}$/.test(phone)) errors.push("a valid phone number");
    if (!date) errors.push("a delivery / pickup date");
    if (!time) errors.push("a preferred time");

    if (errors.length) {
      errEl.textContent = "Please add " + errors.join(", ") + ".";
      errEl.hidden = false;
      const firstBad = !name ? $("#custName") : !/^[0-9+\-\s]{10,15}$/.test(phone) ? $("#custPhone") : !date ? dateInput : $("#cakeTime");
      firstBad.focus();
      return;
    }
    errEl.hidden = true;

    const design = $("#cakeDesign").value.trim();
    const message = $("#cakeMessage").value.trim();
    const photo = photoInput.files && photoInput.files[0];
    const isDelivery = builderState.mode === "delivery";

    const lines = [];
    lines.push(`Hi ${SITE.bakery}! I want to order a CUSTOM CAKE.`);
    lines.push("");
    lines.push(`Flavour: ${builderState.flavour}`);
    lines.push(`Size: ${builderState.size}`);
    if (message) lines.push(`Cake message: "${message}"`);
    if (design) lines.push(`Design: ${design}`);
    lines.push(`Reference photo: ${photo ? "Yes - I will attach it in this chat (" + photo.name + ")" : "No"}`);
    lines.push("");
    if (isDelivery) {
      lines.push(`Order type: Delivery`);
      lines.push(`Delivery Area: ${$("#deliveryArea").value.trim() || "Please confirm"}`);
      lines.push(`Delivery Charge agreed: ${formatINR($("#deliveryCharge").value || 0)} (please confirm)`);
      lines.push(`Delivery Date: ${formatDate(date)}`);
      lines.push(`Delivery Time: ${formatTime(time)}`);
    } else {
      lines.push(`Order type: Pickup from shop`);
      lines.push(`Pickup Date: ${formatDate(date)}`);
      lines.push(`Pickup Time: ${formatTime(time)}`);
      lines.push(`Shop: ${SITE.address} (${SITE.timing})`);
    }
    lines.push("");
    lines.push(`Name: ${name}`);
    lines.push(`Phone: ${phone}`);
    lines.push("");
    lines.push("Please confirm availability and the final price. Thank you!");

    openWhatsApp(lines.join("\n"));
  });
}

/* ============================================================
   NAVBAR (scroll state, mobile menu, active link)
   ============================================================ */
function bindNav() {
  const nav = $("#nav");
  const burger = $("#navBurger");
  const links = $("#navLinks");

  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 24);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const closeMenu = () => {
    links.classList.remove("is-open");
    burger.setAttribute("aria-expanded", "false");
    burger.setAttribute("aria-label", "Open menu");
  };
  burger.addEventListener("click", () => {
    const open = !links.classList.contains("is-open");
    links.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  $$(".nav__link, .nav__links .nav__cta", links).forEach((a) => a.addEventListener("click", closeMenu));
  document.addEventListener("click", (e) => {
    if (links.classList.contains("is-open") && !links.contains(e.target) && !burger.contains(e.target)) closeMenu();
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeMenu(); });

  // active link on scroll
  const sections = ["home", "menu", "custom", "reviews", "contact"].map((id) => document.getElementById(id)).filter(Boolean);
  const setActive = () => {
    const y = window.scrollY + window.innerHeight * 0.35;
    let current = "home";
    sections.forEach((sec) => { if (sec.offsetTop <= y) current = sec.id; });
    $$(".nav__link").forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + current));
  };
  setActive();
  window.addEventListener("scroll", setActive, { passive: true });
}

/* ============================================================
   SMOOTH SCROLL (Lenis) + GSAP REVEALS
   ============================================================ */
function initMotion() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasGSAP = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
  const hasLenis = typeof window.Lenis !== "undefined";
  let lenis = null;

  if (hasLenis && !reduce) {
    lenis = new Lenis({ duration: 1.1, smoothWheel: true, wheelMultiplier: 0.95, touchMultiplier: 1.4 });
    if (hasGSAP) {
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((time) => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
  }

  // anchor links -> smooth scroll (works with or without Lenis)
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute("href");
    if (!id || id === "#") return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    const offset = id === "#home" ? 0 : -(document.querySelector(".nav").offsetHeight - 6);
    if (lenis) {
      lenis.scrollTo(target, { offset, duration: 1.25 });
    } else {
      const top = target.getBoundingClientRect().top + window.scrollY + offset;
      window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
    }
    history.replaceState(null, "", id);
  });

  if (!hasGSAP || reduce) {
    document.documentElement.classList.add("no-gsap");
    const els = $$("[data-reveal]");
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); } });
      }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
      els.forEach((el) => io.observe(el));
    } else {
      els.forEach((el) => el.classList.add("is-visible"));
    }
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  // hero intro
  const heroItems = $$(".hero__copy [data-reveal]");
  gsap.set(heroItems, { opacity: 0, y: 34 });
  gsap.to(heroItems, { opacity: 1, y: 0, duration: 0.95, ease: "power3.out", stagger: 0.11, delay: 0.12 });
  gsap.from(".hero__visual", { opacity: 0, y: 40, scale: 0.96, duration: 1.15, ease: "power3.out", delay: 0.2 });
  gsap.from(".hero__chip", { opacity: 0, scale: 0.85, duration: 0.7, ease: "back.out(1.8)", stagger: 0.15, delay: 0.8 });

  const GRIDS = [".products", ".why__grid", ".steps__grid", ".reviews__grid", ".gallery__grid"];

  // soft fade-up on scroll for everything else
  $$("[data-reveal]").forEach((el) => {
    if (el.closest(".hero__copy") || el.classList.contains("hero__visual")) return;
    if (GRIDS.some((g) => el.parentElement && el.parentElement.matches(g))) return;
    const dir = el.dataset.reveal;
    const from = { opacity: 0, duration: 0.95, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } };
    if (dir === "left") from.x = -40;
    else if (dir === "right") from.x = 40;
    else if (dir === "scale") { from.scale = 0.94; from.y = 24; }
    else from.y = 34;
    gsap.from(el, from);
  });

  // stagger cards inside grids
  GRIDS.forEach((sel) => {
    const wrap = $(sel);
    if (!wrap) return;
    const kids = Array.from(wrap.children);
    kids.forEach((k) => k.removeAttribute("data-reveal")); // let the group animation handle them
    gsap.set(kids, { opacity: 0, y: 34 });
    ScrollTrigger.create({
      trigger: wrap,
      start: "top 86%",
      once: true,
      onEnter: () => gsap.to(kids, { opacity: 1, y: 0, duration: 0.85, ease: "power3.out", stagger: 0.08 }),
    });
  });

  // subtle hero image parallax
  gsap.to(".hero__frame img", {
    yPercent: 6,
    ease: "none",
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
  });

  window.addEventListener("load", () => ScrollTrigger.refresh());
}

/* ============================================================
   INIT
   ============================================================ */
function init() {
  applySite();
  renderProducts();
  renderBuilderChips();
  bindBuilder();
  bindWhatsApp();
  bindNav();
  initMotion();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
