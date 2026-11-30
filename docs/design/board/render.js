/* Estora design board: templates + page logic. Needs data.js, photos.js, board.js. */
(function () {
  const E = window.ESTORA, F = window.EstoraFormat, PH = window.ESTORA_PHOTOS || {};
  const $ = (s, el = document) => el.querySelector(s);
  const imgs = (slug) => PH[slug] || [];
  const cover = (slug) => imgs(slug)[0] || { src: "", alt: "" };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const loc = (p) => `${p.area}, ${p.city}`;
  const country = (p) => (p.region === "us" ? `${p.city}, ${p.country}` : `${p.city}, ${p.country}`);

  E.card = function (p, opts = {}) {
    const c = cover(p.slug);
    const specs = [`${p.beds} beds`, `${p.baths} baths`, F.area(p.interior, p.unit)];
    return `<a class="residence-card" href="property.html?slug=${p.slug}" data-reveal style="--d:${opts.delay || 0}ms" aria-label="${esc(p.name)}, ${esc(country(p))}, ${esc(F.price(p))}">
      <div class="media">${c.src ? `<img src="${c.src}" alt="" loading="lazy" decoding="async">` : ""}${p.status ? `<span class="tag overline">${p.status}</span>` : ""}
        <span class="round-btn go" aria-hidden="true"><svg class="icon"><use href="#i-arrow"/></svg></span></div>
      <div class="meta">
        <span class="overline muted">${esc(p.area)} · ${esc(p.region === "us" ? p.country : p.country)}</span>
        <div class="row"><h3 class="h3"><span class="name">${esc(p.name)}</span></h3></div>
        <div class="row"><span class="price">${F.price(p)}</span></div>
        <div class="specs"><span>${specs.join("</span><span>")}</span></div>
      </div></a>`;
  };

  /* ---------- HOME ---------- */
  E.home = function () {
    const feat = E.properties.filter((p) => p.featured);
    $("#featured").innerHTML = feat.map((p, i) => E.card(p, { delay: (i % 2) * 120 })).join("");
    $("#stats").innerHTML = E.stats.map(([n, l], i) => `<div class="stat" data-reveal style="--d:${i * 80}ms"><span class="num">${n}</span><span class="small muted">${l}</span></div>`).join("");
    const mk = window.ESTORA_MARKETS || {};
    $("#markets").innerHTML = E.markets.slice(0, 4).concat(E.markets.slice(4)).map(([name, ctry, region], i) => `<a class="market" href="properties.html?region=${region}">
        <div class="arch-frame arch" data-arch-reveal style="--d:${(i % 4) * 90}ms">${mk[name] ? `<img src="${mk[name].src}" alt="" loading="lazy">` : ""}</div>
        <span class="label"><span class="overline" style="color:var(--color-text-accent-inverse)">${ctry}</span><span class="h3">${name}</span></span></a>`).join("");
    window.EstoraReveal();
  };

  /* ---------- PROPERTIES ---------- */
  E.portfolio = function () {
    const q = new URLSearchParams(location.search);
    let region = q.get("region") || "all", type = q.get("type") || "all";
    if (window.EstoraState === "empty") { region = "europe"; type = "penthouse"; }
    const types = [...new Set(E.properties.map((p) => p.type))];
    const chips = (group, items, active) => items.map(([v, t]) => `<button class="chip" data-group="${group}" data-value="${v}" aria-pressed="${v === active}">${t}</button>`).join("");
    const draw = () => {
      $("#filters").innerHTML = `<div class="group" role="group" aria-label="Region">${chips("region", [["all", "All"], ["europe", "Europe"], ["us", "United States"]], region)}</div>
        <span class="divider" aria-hidden="true"></span>
        <div class="group" role="group" aria-label="Property type">${chips("type", [["all", "All types"], ...types.map((t) => [t, E.typeLabel[t]])], type)}</div>
        <span class="result-count" aria-live="polite"></span>`;
      const list = E.properties.filter((p) => (region === "all" || p.region === region) && (type === "all" || p.type === type));
      $(".result-count").textContent = `${list.length} ${list.length === 1 ? "residence" : "residences"}`;
      $("#grid").innerHTML = list.length ? list.map((p, i) => E.card(p, { delay: (i % 3) * 100 })).join("")
        : `<div class="empty-state" style="grid-column:1/-1"><svg class="icon" style="width:32px;height:32px"><use href="#i-home"/></svg><p class="h3">No residences match these filters</p><p class="muted">Our portfolio changes often. Try another combination, or ask an advisor about homes not yet listed.</p><button class="btn btn-primary" id="clear">Clear filters</button></div>`;
      const clear = $("#clear"); if (clear) clear.onclick = () => { region = "all"; type = "all"; sync(); };
      $("#filters").querySelectorAll(".chip").forEach((b) => b.onclick = () => { if (b.dataset.group === "region") region = b.dataset.value; else type = b.dataset.value; sync(); });
      window.EstoraReveal($("#grid"));
    };
    const sync = () => { const u = new URL(location); region === "all" ? u.searchParams.delete("region") : u.searchParams.set("region", region); type === "all" ? u.searchParams.delete("type") : u.searchParams.set("type", type); history.replaceState(null, "", u); draw(); };
    draw();
  };

  /* ---------- PROPERTY DETAIL ---------- */
  E.detail = function () {
    const slug = new URLSearchParams(location.search).get("slug") || "villa-serena";
    const p = E.properties.find((x) => x.slug === slug); if (!p) { location.href = "404.html"; return; }
    const a = E.advisors[p.advisorId], ph = imgs(p.slug);
    document.title = `${p.name}, ${p.city} | Estora`;
    $("#crumb-name").textContent = p.name;
    $("#p-overline").textContent = `${E.typeLabel[p.type]} · ${loc(p)}, ${p.country}`;
    $("#p-name").textContent = p.name;
    $("#p-summary").textContent = p.summary;
    $("#p-status").innerHTML = p.status ? `<span class="overline accent">${p.status}</span>` : "";
    const open = window.EstoraLightbox(ph);
    const g = ph.slice(0, 5);
    $("#gallery").innerHTML = g.map((im, i) => `<button type="button" data-i="${i}" aria-label="Open photo ${i + 1} of ${ph.length}: ${esc(im.alt)}"><img src="${im.src}" alt="${esc(im.alt)}" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}></button>`).join("");
    $("#gallery-ctrl").innerHTML = `<span class="counter">${ph.length} photos</span><button class="all-photos" type="button"><svg class="icon"><use href="#i-grid"/></svg>View all ${ph.length} photos</button>`;
    $("#gallery").querySelectorAll("button[data-i]").forEach((b) => b.onclick = () => open(+b.dataset.i));
    $(".all-photos").onclick = () => open(0);
    const specs = [["i-bed", "Bedrooms", p.beds], ["i-bath", "Bathrooms", p.baths], ["i-ruler", "Interior", F.area(p.interior, p.unit)],
      p.plot ? ["i-trees", "Plot", F.area(p.plot, p.unit)] : ["i-home", "Type", E.typeLabel[p.type]], ["i-cal", p.renovated ? "Built / renovated" : "Built", p.renovated ? `${p.yearBuilt} / ${p.renovated}` : p.yearBuilt], ["i-pin", "Location", p.area]];
    $("#specs").innerHTML = specs.map(([ic, l, v]) => `<div class="spec"><svg class="icon"><use href="#${ic}"/></svg><dl style="margin:0"><dt>${l}</dt><dd>${v}</dd></dl></div>`).join("");
    $("#desc").innerHTML = p.description.map((t) => `<p>${esc(t)}</p>`).join("");
    $("#features").innerHTML = p.features.map((f) => `<li>${esc(f)}</li>`).join("");
    $("#loc-summary").textContent = p.location.summary;
    $("#distances").innerHTML = p.location.distances.map(([l, v]) => `<li><span class="secondary">${l}</span><span>${v}</span></li>`).join("");
    const enquire = `contact.html?property=${p.slug}`;
    $("#enquiry").innerHTML = `<div><span class="overline muted">${p.price == null ? "Guide price" : "Price"}</span><p class="h2" style="margin-top:6px">${F.price(p)}</p></div>
      <hr class="rule"><div class="advisor"><span class="monogram-avatar" aria-hidden="true">${a.initials[0]}</span><div><p class="h4">${a.name}</p><p class="small muted" style="margin:2px 0 0">${a.role} · ${a.office}</p></div></div>
      <a class="btn btn-primary" href="${enquire}">Enquire about this residence <svg class="icon arrow"><use href="#i-arrow"/></svg></a>
      <p class="small muted" style="margin:0">Private viewings by appointment. Reference ES-${(E.properties.indexOf(p) + 101)}.</p>`;
    $("#mobile-bar").innerHTML = `<div><span class="small muted">${p.price == null ? "Guide price" : "Price"}</span><p class="price" style="margin:0">${F.price(p)}</p></div><a class="btn btn-primary" href="${enquire}">Enquire</a>`;
    const more = E.properties.filter((x) => x.slug !== p.slug).sort((x, y) => (y.region === p.region) - (x.region === p.region)).slice(0, 3);
    $("#more").innerHTML = more.map((x, i) => E.card(x, { delay: i * 100 })).join("");
    $("#cta-img").src = (window.ESTORA_MISC || {}).cta || cover(p.slug).src;
    window.EstoraReveal();
    if (window.EstoraState === "lightbox") open(1);
  };

  /* ---------- CONTACT ---------- */
  E.contact = function () {
    const sel = $("#property");
    sel.innerHTML = `<option value="">No specific residence</option>` + E.properties.map((p) => `<option value="${p.slug}">${p.name}, ${p.city}</option>`).join("");
    const slug = new URLSearchParams(location.search).get("property");
    const p = E.properties.find((x) => x.slug === slug);
    if (p) { sel.value = p.slug; $("#interest").value = "buying"; $("#message").value = `I'd like to know more about ${p.name} in ${p.city}.`; $("#context").hidden = false; $("#context-name").textContent = p.name; }
    const form = $("#enquiry-form"); window.EstoraForm(form);
    if (window.EstoraState === "form-error") form.requestSubmit();
    if (window.EstoraState === "form-success") { form.name.value = "Alexandra Moreau"; form.email.value = "alexandra@example.com"; form.interest.value = "buying"; form.requestSubmit(); }
  };
})();
