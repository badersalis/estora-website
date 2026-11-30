/* Inline <head> script, runs before first paint (motion-spec §3):
   - adds html.js so the start states of reveals apply only when JS runs;
   - adds html.capture for deterministic screenshots (?capture=1);
   - failsafe: if the app hasn't marked itself ready within 3 s, drop html.js so nothing stays hidden. */
export const HEAD_SCRIPT =
  '(function(){var d=document.documentElement;d.classList.add("js");' +
  'if(/[?&]capture(=|&|$)/.test(location.search))d.classList.add("capture");' +
  'setTimeout(function(){if(!window.__fxReady)d.classList.remove("js")},3000)})();';
