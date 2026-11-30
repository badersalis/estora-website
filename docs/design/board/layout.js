/* Estora design board: shared chrome (icons, header, mobile menu, footer). Runs before board.js. */
(function () {
  const page = document.body.dataset.page || "";
  const B = "/docs/brand/";
  const sprite = `<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <symbol id="i-arrow" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></symbol>
  <symbol id="i-left" viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></symbol>
  <symbol id="i-right" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></symbol>
  <symbol id="i-x" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></symbol>
  <symbol id="i-menu" viewBox="0 0 24 24"><path d="M4 8h16M4 16h16"/></symbol>
  <symbol id="i-bed" viewBox="0 0 24 24"><path d="M3 18v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6M3 18h18M3 14h18M6 10V7a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3M12 10V7a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3"/></symbol>
  <symbol id="i-bath" viewBox="0 0 24 24"><path d="M4 12h16v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-3zM6 12V5a2 2 0 0 1 3.5-1.3M7 19l-1 2M17 19l1 2"/></symbol>
  <symbol id="i-ruler" viewBox="0 0 24 24"><path d="M3 15 15 3l6 6L9 21zM7 11l2 2M10 8l2 2M13 5l2 2"/></symbol>
  <symbol id="i-trees" viewBox="0 0 24 24"><path d="M10 10V7a3 3 0 0 0-6 0v3a3 3 0 0 0 6 0zM7 13v8M17 8l-4 7h8zM17 15v6M3 21h18"/></symbol>
  <symbol id="i-cal" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="1"/><path d="M3 10h18M8 3v4M16 3v4"/></symbol>
  <symbol id="i-home" viewBox="0 0 24 24"><path d="M3 11 12 4l9 7M5 10v10h14V10M10 20v-5h4v5"/></symbol>
  <symbol id="i-pin" viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></symbol>
  <symbol id="i-grid" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></symbol>
  <symbol id="i-check" viewBox="0 0 24 24"><path d="m5 12 4.5 4.5L19 7"/></symbol>
  <symbol id="i-alert" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16.5v.5"/></symbol>
  <symbol id="i-lock" viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="1"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></symbol>
  <symbol id="i-plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></symbol>
  <symbol id="i-phone" viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></symbol>
  <symbol id="i-mail" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="1"/><path d="m3 7 9 6 9-6"/></symbol>
</svg>`;
  const nav = [["properties.html", "Properties", "properties"], ["about.html", "About", "about"], ["contact.html", "Contact", "contact"]];
  const navLinks = nav.map(([h, t, k]) => `<a href="${h}"${k === page ? ' aria-current="page"' : ""}>${t}</a>`).join("");
  const header = `<a class="skip" href="#main">Skip to content</a>
  <header class="site-header"><div class="container">
    <a class="brand-logo" href="home.html" aria-label="Estora, home"><img class="logo-navy" src="${B}estora-lockup-navy.svg" alt="Estora" width="150" height="30"><img class="logo-white" src="${B}estora-lockup-white.svg" alt="Estora" width="150" height="30"></a>
    <nav class="nav" aria-label="Main">${navLinks}</nav>
    <a class="btn btn-primary header-cta" href="contact.html">Speak with an advisor</a>
    <button class="menu-btn" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu"><svg class="icon"><use href="#i-menu"/></svg></button>
  </div></header>
  <div class="mobile-menu" id="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu">
    <div class="top"><a class="brand-logo" href="home.html"><img src="${B}estora-lockup-white.svg" alt="Estora" width="150" height="30" style="display:block"></a>
    <button class="round-btn menu-close" aria-label="Close menu"><svg class="icon"><use href="#i-x"/></svg></button></div>
    <nav aria-label="Mobile"><a href="home.html">Home</a>${nav.map(([h, t]) => `<a href="${h}">${t}</a>`).join("")}</nav>
    <div class="foot small"><p>London · New York · Marbella</p><p>Estora is a fictional agency. Portfolio concept.</p></div>
  </div>`;
  const footer = `<footer class="site-footer inverse"><div class="container">
    <div class="footer-grid">
      <div><p class="h3" style="max-width:16ch">Exceptional homes in the places you love.</p>
        <a class="link" href="contact.html" style="margin-top:24px;color:#fff">Begin a conversation <svg class="icon"><use href="#i-arrow"/></svg></a></div>
      <div><h2 class="overline">Explore</h2><ul><li><a href="properties.html">Properties</a></li><li><a href="properties.html?region=europe">Europe</a></li><li><a href="properties.html?region=us">United States</a></li><li><a href="about.html">About Estora</a></li></ul></div>
      <div><h2 class="overline">Offices</h2><ul><li>London, Mayfair</li><li>New York, Upper East Side</li><li>Marbella, Golden Mile</li></ul></div>
      <div><h2 class="overline">Contact</h2><ul><li><a href="contact.html">Enquiries</a></li><li>+1 212 555 0148</li><li>hello@estora.example</li><li><a href="privacy.html">Privacy</a></li></ul></div>
    </div>
    <div class="footer-mark" aria-hidden="true"><div class="mono"><img src="${B}estora-monogram-white.svg" alt=""></div><div class="word"><img src="${B}estora-wordmark-white.svg" alt=""></div></div>
    <div class="footer-legal"><span>© 2026 Estora (fictional). Estora is a fictional agency: properties, prices and people are invented. Portfolio concept designed &amp; built by bader.salis.</span><span><a href="privacy.html">Privacy</a></span></div>
  </div></footer>`;
  document.body.insertAdjacentHTML("afterbegin", sprite + header);
  const f = document.getElementById("footer"); if (f) f.outerHTML = footer;
})();
