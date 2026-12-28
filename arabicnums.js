/* arabicnums.js v2 â ÙØ­ÙÙÙ Ø§ÙØ£Ø±ÙØ§Ù Ø§ÙÙØ§ØªÙÙÙØ© Ø¥ÙÙ Ø¹Ø±Ø¨ÙØ©-ÙÙØ¯ÙØ© (Ù -Ù©) ÙÙ ÙØµ Ø§ÙØµÙØ­Ø©Ø
   ÙØ¹ Ø§Ø³ØªØ«ÙØ§Ø¡: Ø§ÙØ¥ÙÙÙÙØ Ø§ÙØ±ÙØ§Ø¨Ø·Ø Ø£Ø±ÙØ§Ù Ø§ÙØªÙÙÙÙÙØ Ø§ÙØ³ÙØ±ÙØ§ÙØ ÙØ£Ù Ø­ÙÙ Ø¥Ø¯Ø®Ø§Ù.
   Ø¥ÙÙØ§Ù ÙØ£Ù Ø¹ÙØµØ±: Ø£Ø¶Ù data-ar-keep Ø£Ù class="no-ar".
   v2: Ø§ÙØªØ­ÙÙÙ ÙØ¤Ø¬ÙÙÙ Ù£Ù¥Ù  ÙÙÙÙ Ø«Ø§ÙÙØ© Ø¨Ø¹Ø¯ Ø¢Ø®Ø± ØªØºÙÙØ± ÙÙ Ø§ÙÙØµØ Ø¹Ø´Ø§Ù Ø§ÙØ¹Ø¯ÙØ§Ø¯Ø§Øª
   Ø§ÙÙØªØ­Ø±ÙØ© ØªØ®ÙØµ Ø¹Ø¯ÙÙØ§ Ø§ÙØ£ÙÙØ ÙÙØ¹Ø§Ù ØªØµØ­ÙØ­ parseInt/parseFloat/Number. */
(function () {
  if (window.__arNums) return;
  window.__arNums = 1;
  var A = "\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669";
  function deAr(s) { return String(s).replace(/[\u0660-\u0669]/g, function (c) { return String(c.charCodeAt(0) - 0x0660); }); }
  var _pi = window.parseInt, _pf = window.parseFloat, _N = window.Number;
  window.parseInt = function (v, r) { return _pi(typeof v === "string" ? deAr(v) : v, r); };
  window.parseFloat = function (v) { return _pf(typeof v === "string" ? deAr(v) : v); };
  window.Number = function (v) { return arguments.length ? _N(typeof v === "string" ? deAr(v) : v) : _N(); };
  window.Number.prototype = _N.prototype;
  window.Number.MAX_SAFE_INTEGER = _N.MAX_SAFE_INTEGER;
  window.Number.isInteger = _N.isInteger;
  window.Number.isNaN = _N.isNaN;
  var SKIP = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEXTAREA: 1, INPUT: 1, SELECT: 1, OPTION: 1, CODE: 1, PRE: 1, KBD: 1, SAMP: 1, SVG: 1, MATH: 1, TEMPLATE: 1, CANVAS: 1 };
  var IDPAT = /(e-?mail|phone|tel\b|mobile|whatsapp|serial|member-?id|member-?no|member-?number|membership-?id|url|href|link-?url|qrcode|iban|account|card-?num|password|otp|token|ip-?addr)/i;
  var PROT = [
    "[^\\s@]+@[^\\s@]+\\.[^\\s@]+",
    "(?:https?:\\/\\/|www\\.)\\S+",
    "\\b[\\w.-]+\\.(?:com|net|org|eg|io|app|dev|me|info)(?:\\/\\S*)?\\b",
    "\\+\\d[\\d\\s\\-()]{7,}\\d",
    "\\b0\\d{2,}[\\s-]?\\d{3,}[\\s-]?\\d{3,}\\b",
    "\\b\\d{6,}\\b",
    "\\b(?=[A-Za-z0-9._-]{6,}\\b)(?=[A-Za-z0-9._-]*[A-Za-z])(?=[A-Za-z0-9._-]*\\d)[A-Za-z0-9._-]+\\b"
  ];
  var BIG = new RegExp("(" + PROT.join("|") + ")", "gi");
  function ar(s) { return s.replace(/[0-9]/g, function (d) { return A[+d]; }); }
  function conv(t) {
    if (!t || t.indexOf("0") < 0 && !/[1-9]/.test(t)) return t;
    var out = "", last = 0, m;
    BIG.lastIndex = 0;
    while ((m = BIG.exec(t))) {
      if (!m[0]) { BIG.lastIndex++; continue; }
      out += ar(t.slice(last, m.index)) + m[0];
      last = m.index + m[0].length;
    }
    return out + ar(t.slice(last));
  }
  function keepEl(el) {
    for (var n = el; n && n.nodeType === 1; n = n.parentElement) {
      if (SKIP[n.tagName]) return true;
      if (n.hasAttribute && (n.hasAttribute("data-ar-keep") || /(^|\s)no-ar(\s|$)/.test(n.className || ""))) return true;
      var k = (n.id || "") + " " + (typeof n.className === "string" ? n.className : "");
      if (k.trim() && IDPAT.test(k)) return true;
    }
    return false;
  }
  function fixText(node) {
    if (!node || node.nodeType !== 3) return;
    var p = node.parentElement;
    if (!p || keepEl(p)) return;
    var v = conv(node.nodeValue);
    if (v !== node.nodeValue) node.nodeValue = v;
  }
  var pending = [], timer = null;
  function queue(node) {
    if (!node || node.nodeType !== 3) return;
    var p = node.parentElement;
    if (!p || keepEl(p)) return;
    if (!/[0-9]/.test(node.nodeValue)) return;
    if (pending.indexOf(node) < 0) pending.push(node);
    if (!timer) timer = setTimeout(flush, 380);
  }
  function flush() {
    timer = null;
    var list = pending;
    pending = [];
    for (var i = 0; i < list.length; i++) fixText(list[i]);
  }
  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) return queue(root);
    if (root.nodeType !== 1 || SKIP[root.tagName]) return;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), list = [], t;
    while ((t = w.nextNode())) list.push(t);
    for (var i = 0; i < list.length; i++) queue(list[i]);
  }
  function start() {
    walk(document.body);
    try { if (/[0-9]/.test(document.title)) document.title = ar(document.title); } catch (e) {}
    var mo = new MutationObserver(function (ms) {
      for (var i = 0; i < ms.length; i++) {
        var m = ms[i];
        if (m.type === "characterData") queue(m.target);
        else for (var j = 0; j < m.addedNodes.length; j++) walk(m.addedNodes[j]);
      }
    });
    mo.observe(document.body, { childList: true, subtree: true, characterData: true });
    setTimeout(function () { walk(document.body); }, 2000);
    setTimeout(function () { walk(document.body); }, 5000);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();

/* v3-hideempty: hides the phone row when the number is empty or all zeros */
(function () {
  function isBlank(t) {
    t = (t || "").replace(/[\s\u00a0]/g, "");
    if (t === "") return true;
    return /^[+()\-0\u0660]*$/.test(t);
  }
  function apply() {
    var els = document.querySelectorAll("#contactPhone, #footerPhone, #footerTel, a[href^='tel:']");
    for (var i = 0; i < els.length; i++) {
      var e = els[i];
      var hide = isBlank(e.textContent);
      var box = e.closest(".contact-card") || e.closest("li") || e.parentElement || e;
      box.style.display = hide ? "none" : "";
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", apply);
  else apply();
  setTimeout(apply, 400);
  setTimeout(apply, 1500);
  setTimeout(apply, 4000);
  setTimeout(apply, 8000);
})();
