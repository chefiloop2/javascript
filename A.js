// ==UserScript==
// @name         PandaPainter Auto-Loader
// @namespace    https://panda-painter.local/
// @version      1.0.0
// @match        *://garticphone.com/*
// @match        *://*.garticphone.com/*
// @run-at       document-start
// @grant        GM_xmlhttpRequest
// @connect      raw.githubusercontent.com
// ==/UserScript==

GM_xmlhttpRequest({
  method: 'GET',
  url: 'https://raw.githubusercontent.com/chefiloop2/javascript/main/javascript.js?t=' + Date.now(),
  onload: r => {
    if (r.status !== 200) return console.error('[Loader] فشل التحميل:', r.status);
    const s = document.createElement('script');
    s.textContent = r.responseText;          // حقن بصفحة السياق عشان يشوف window
    (document.head || document.documentElement).appendChild(s);
    s.remove();
  },
  onerror: e => console.error('[Loader] خطأ شبكة', e)
});
