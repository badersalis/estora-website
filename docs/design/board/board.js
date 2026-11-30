/* Estora design board: shared interactions. Mirrors motion-spec.md; no libraries. */
(function () {
  const root = document.documentElement;
  const params = new URLSearchParams(location.search);
  if (params.has("capture")) root.classList.add("capture");
  root.classList.add("js");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- header: transparent over hero, solid after ---------- */
  const header = document.querySelector(".site-header");
  const hero = document.querySelector(".hero");
  if (header && hero) {
    header.classList.add("is-transparent");
    const io = new IntersectionObserver(([e]) => header.classList.toggle("is-transparent", e.isIntersecting), { rootMargin: `-${header.offsetHeight}px 0px 0px 0px` });
    const sentinel = document.createElement("div");
    sentinel.style.cssText = "position:absolute;top:0;left:0;height:calc(100svh - 120px);width:1px;pointer-events:none";
    hero.prepend(sentinel); io.observe(sentinel);
  }

  /* ---------- mobile menu with focus trap ---------- */
  const menu = document.querySelector(".mobile-menu");
  const openBtn = document.querySelector(".menu-btn");
  if (menu && openBtn) {
    const closeBtn = menu.querySelector(".menu-close");
    const focusables = () => menu.querySelectorAll("a, button");
    const open = () => { menu.classList.add("is-open"); openBtn.setAttribute("aria-expanded", "true"); document.body.style.overflow = "hidden"; closeBtn.focus(); };
    const close = () => { menu.classList.remove("is-open"); openBtn.setAttribute("aria-expanded", "false"); document.body.style.overflow = ""; openBtn.focus(); };
    openBtn.addEventListener("click", open); closeBtn.addEventListener("click", close);
    menu.addEventListener("keydown", (e) => {
      if (e.key === "Escape") close();
      if (e.key === "Tab") { const f = focusables(); const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); } }
    });
  }

  /* ---------- reveals (one shared observer; once) ---------- */
  window.EstoraReveal = function (scope) {
    const els = (scope || document).querySelectorAll("[data-reveal]:not(.is-in), [data-arch-reveal]:not(.is-in)");
    if (reduce || root.classList.contains("capture") || !("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add("is-in")); return; }
    const io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -12% 0px", threshold: 0.12 });
    els.forEach((el) => io.observe(el));
  };

  /* ---------- formatting helpers ---------- */
  window.EstoraFormat = {
    price(p) { if (p.price == null) return "Price on request"; return new Intl.NumberFormat(p.currency === "EUR" ? "en-GB" : "en-US", { style: "currency", currency: p.currency, maximumFractionDigits: 0 }).format(p.price); },
    area(n, unit) { return unit === "m2" ? `${n.toLocaleString("en-GB")} m²` : `${n.toLocaleString("en-US")} sq ft`; },
  };

  /* ---------- lightbox ---------- */
  window.EstoraLightbox = function (images) {
    let lb = document.querySelector(".lightbox"); let i = 0; let lastFocus = null;
    if (!lb) {
      lb = document.createElement("div"); lb.className = "lightbox"; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-modal", "true"); lb.setAttribute("aria-label", "Photo gallery");
      lb.innerHTML = `<div class="bar"><span class="small count"></span><button class="round-btn close" aria-label="Close gallery"><svg class="icon"><use href="#i-x"/></svg></button></div>
        <figure><img alt=""><figcaption></figcaption></figure>
        <div class="nav-btns"><button class="round-btn prev" aria-label="Previous photo"><svg class="icon"><use href="#i-left"/></svg></button><button class="round-btn next" aria-label="Next photo"><svg class="icon"><use href="#i-right"/></svg></button></div>`;
      document.body.appendChild(lb);
    }
    const img = lb.querySelector("img"), cap = lb.querySelector("figcaption"), count = lb.querySelector(".count");
    const show = (n) => { i = (n + images.length) % images.length; img.src = images[i].src; img.alt = images[i].alt; cap.textContent = images[i].alt; count.textContent = `${i + 1} / ${images.length}`; };
    const close = () => { lb.classList.remove("is-open"); document.body.style.overflow = ""; lastFocus && lastFocus.focus(); };
    lb.querySelector(".close").onclick = close; lb.querySelector(".prev").onclick = () => show(i - 1); lb.querySelector(".next").onclick = () => show(i + 1);
    lb.onkeydown = (e) => { if (e.key === "Escape") close(); if (e.key === "ArrowLeft") show(i - 1); if (e.key === "ArrowRight") show(i + 1);
      if (e.key === "Tab") { const f = lb.querySelectorAll("button"); if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); } } };
    return (n) => { lastFocus = document.activeElement; show(n); lb.classList.add("is-open"); document.body.style.overflow = "hidden"; lb.querySelector(".close").focus(); };
  };

  /* ---------- contact form (front-end only: sends nothing, D-004) ---------- */
  window.EstoraForm = function (form) {
    const summary = form.querySelector(".error-summary");
    const success = document.querySelector(".success-panel");
    const rules = {
      name: (v) => v.trim().length >= 2 || "Please enter your full name.",
      email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || "Please enter a valid email address, e.g. name@example.com.",
      interest: (v) => !!v || "Please choose what you're interested in.",
    };
    const check = (input) => {
      const rule = rules[input.name]; if (!rule) return true;
      const res = rule(input.value); const field = input.closest(".field"); const err = field.querySelector(".error span");
      const ok = res === true; field.classList.toggle("has-error", !ok); input.setAttribute("aria-invalid", String(!ok)); if (!ok) err.textContent = res; return ok;
    };
    form.querySelectorAll("input, select").forEach((el) => el.addEventListener("blur", () => el.value && check(el)));
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const inputs = [...form.querySelectorAll("[name]")].filter((el) => rules[el.name]);
      const bad = inputs.filter((el) => !check(el));
      if (bad.length) { summary.textContent = `Please correct ${bad.length} field${bad.length > 1 ? "s" : ""} before sending.`; summary.classList.add("is-visible"); bad[0].focus(); return; }
      summary.classList.remove("is-visible");
      const btn = form.querySelector("button[type=submit]"); btn.classList.add("is-loading"); btn.disabled = true; btn.querySelector(".label").textContent = "Sending…";
      setTimeout(() => {
        const first = form.name.value.trim().split(/\s+/)[0];
        success.querySelector(".first-name").textContent = first;
        form.hidden = true; success.classList.add("is-visible"); success.setAttribute("tabindex", "-1"); success.focus();
      }, reduce ? 0 : 750);
    });
    const again = success && success.querySelector(".send-another");
    if (again) again.addEventListener("click", () => { form.reset(); form.hidden = false; success.classList.remove("is-visible"); const btn = form.querySelector("button[type=submit]"); btn.classList.remove("is-loading"); btn.disabled = false; btn.querySelector(".label").textContent = "Send enquiry"; form.name.focus(); });
  };

  /* board-only: force states via ?state= for design review (form-error, form-success, empty, menu, lightbox) */
  window.EstoraState = params.get("state");
})();
