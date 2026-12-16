// ==UserScript==
// @name        Auto Presser
// @namespace   Violentmonkey Scripts
// @version     2.1.0
// @match       https://fitgirl-repacks.site/*
// @match       https://paste.fitgirl-repacks.site/*
// @match       https://filekeeper.net/*
// @grant       none
// @author      MaouNour
// @description Download All button + sequential auto-download
// ==/UserScript==

(function () {
  'use strict';

  const DELAY_MS = 5000;

if (window.location.hostname === 'fitgirl-repacks.site') {
  const pasteLinks = [...document.querySelectorAll('a')]
    .filter(a => a.href.includes('paste.fitgirl-repacks.site'));

  if (!pasteLinks.length) return;

  pasteLinks.forEach(pasteLink => {
    const btn = document.createElement('a');
    btn.href = pasteLink.href;
    btn.target = '_blank';
    btn.textContent = '⬇ Download All';
    btn.style.cssText = 'display:inline-block;margin-left:10px;padding:4px 14px;background:#2563eb;color:#fff;font-weight:600;font-size:13px;border-radius:6px;text-decoration:none;vertical-align:middle;cursor:pointer;transition:background .2s;';
    btn.addEventListener('mouseenter', () => btn.style.background = '#1d4ed8');
    btn.addEventListener('mouseleave', () => btn.style.background = '#2563eb');
    pasteLink.parentNode.insertBefore(btn, pasteLink.nextSibling);
  });
  return;
}

if (window.location.hostname === 'paste.fitgirl-repacks.site') {
  let attempts = 0;

  const check = setInterval(() => {
    attempts++;
    const text = document.body.innerText;
    const urls = [...text.matchAll(/https:\/\/filekeeper\.net\/[a-z0-9]+\/[^\s]+/gi)]
      .map(m => m[0]);

    if (urls.length) {
      clearInterval(check);
      console.log('[FK] Opening', urls.length, 'downloads');

      urls.forEach((url, i) => {
        setTimeout(() => {
          window.open(url, '_blank');
        }, i * 5000);
      });
    } else if (attempts > 40) {
      clearInterval(check);
      console.warn('[FK] Gave up');
    }
  }, 500);
  return;
}

if (window.location.hostname === 'filekeeper.net') {
  const el = document.getElementById('download-countdown');
  if (!el) return;

  const code = el.getAttribute('data-code');
  const rand = el.getAttribute('data-rand');
  const referer = el.getAttribute('data-referer') || '';

  const form = document.createElement('form');
  form.method = 'POST';
  form.target = '_blank';
  form.action = window.location.href;
  form.style.display = 'none';

  const fields = {
    op: 'download2', id: code, rand: rand,
    referer: referer, method_free: 'Free download', down_direct: '1'
  };

  for (const [k, v] of Object.entries(fields)) {
    const input = document.createElement('input');
    input.type = 'hidden';
    input.name = k;
    input.value = v;
    form.appendChild(input);
  }

  document.body.appendChild(form);
  form.submit();
   setTimeout(() => window.close(), 5000);
}
})();
