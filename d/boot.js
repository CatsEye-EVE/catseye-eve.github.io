/* The D-scan page (catseye-eve.github.io/d/): a bookmark for players who only need the d-scan reader. It runs the
   Cat's Eye app's own files from /CatsEye/app/ (repository CatsEye-EVE/CatsEye, app/dscan-page.js), so the page
   changes with each Cat's Eye release and this repository keeps only this shell. When those files cannot load,
   or come from a release without the page, the full app opens with the same link (#<token> becomes #ds=<token>). */
(function () {
  'use strict';
  var APP = '/CatsEye/', FILES = ['app/net.js', 'app/intelmodel.js', 'app/util.js', 'app/dscan-page.js'];
  var gone = false;
  function full() {
    if (gone) return;
    gone = true;
    if (location.hash === '#opi') return location.replace(APP + '#utab-opi');
    // The full app opens a share code before it knows whether it holds a scan, local or an analysis.
    if (/^#[ac-ikm-yA-HJ-NP-Z2-9]{6}$/.test(location.hash)) return location.replace(APP + '#op=' + location.hash.slice(1));
    var m = /^#(?:(ds|lc|op)=)?([zjb][A-Za-z0-9_-]{4,})$/.exec(location.hash);
    location.replace(APP + (m ? '#' + (m[1] || 'ds') + '=' + m[2] : ''));
  }
  // fetched together, run in order (async = false)
  var left = FILES.length;
  FILES.forEach(function (f) {
    var el = document.createElement('script');
    el.src = APP + f;
    el.async = false;
    el.onerror = full;
    el.onload = function () {
      if (--left || gone) return;
      var page = window.WCDscanPage, util = window.WCUtil;
      if (!page || !util || !util.initDscan) { full(); return; }
      page.start().catch(full);
    };
    document.head.appendChild(el);
  });
})();
