/* ============================================================
   كارنيه العضوية — نسخة صفحة ملف العضو (malaf.html)
   بيقرا البيانات المعروضة أصلًا على الصفحة (اسم/رقم/صفة/تاريخ/صورة)
   ومش بيعمل أي قراءة جديدة من قاعدة البيانات، ومش بيغيّر أي وظيفة.
   ============================================================ */
(function () {
  "use strict";

  var SLOGAN = "يد تبني ويد تحمي";
  var LOGO = "logo-badge.webp";
  var SITE = "shababalwatan.vercel.app";

  var ICON = {
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="3.6"/><path d="M4.5 20c1.4-3.6 4.2-5.4 7.5-5.4s6.1 1.8 7.5 5.4"/></svg>',
    id: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M7 10h5M7 14h8"/></svg>',
    card: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2.5" y="5" width="19" height="14" rx="3"/><path d="M6.5 10h4M6.5 14h7"/><circle cx="17.5" cy="11" r="1.6"/></svg>'
  };

  var SILH = '<div class="silh"><svg viewBox="0 0 24 24" fill="#9fb2d4"><circle cx="12" cy="8.4" r="4"/><path d="M3.6 22c1.6-4.3 4.7-6.4 8.4-6.4s6.8 2.1 8.4 6.4z"/></svg></div>';

  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function row(icon, label, value) {
    var v = String(value == null ? "" : value);
    if (!v.trim()) return "";
    var n = v.length;
    var cls = n > 40 ? " c-v4" : n > 32 ? " c-v3" : n > 22 ? " c-v2" : "";
    return '<div class="c-row"><span class="c-ic">' + icon + '</span><span class="c-k">' +
      esc(label) + '</span><b class="c-val' + cls + '">' + esc(v) + '</b></div>';
  }

  function frontHtml(d) {
    var state = d.active ? "ساري" : "موقوف";
    return '' +
      '<div class="yon-card c-front' + (d.photo ? "" : " no-photo") + '">' +
        '<div class="c-scene"><svg viewBox="0 0 400 90" preserveAspectRatio="none" aria-hidden="true">' +
          '<path fill="#071227" d="M0 90V62c14-2 20-10 30-10s14 6 22 6 12-8 22-8 12 10 22 10 10-6 18-6 12 8 22 8 12-10 24-10 14 8 24 8 10-6 18-6 12 8 22 8 14-6 26-6 12 6 22 6 12-8 22-8 12 10 22 10 12-6 20-6 12 6 20 6 12-4 18-4v38z"/>' +
          '<path fill="#050d1c" d="M0 90V74c16-3 24 4 38 4s18-8 32-8 16 8 30 8 18-6 30-6 16 8 30 8 18-8 32-8 16 6 30 6 18-6 30-6 18 8 30 8 18-4 32-4 16 4 26 4v12z"/>' +
        '</svg></div>' +
        '<div class="c-top"><div class="c-ribbon">عضوية معتمدة من كيان شباب الوطن</div></div>' +
        '<div class="c-grid">' +
          '<div class="c-side">' +
            '<img class="c-logo" src="' + LOGO + '" alt="">' +
            '<span class="c-side-rule"></span>' +
            '<div class="c-qr"><div class="qr-slot" id="qr"></div><div class="c-scan">امسح الكود</div></div>' +
          '</div>' +
          '<div class="c-mid">' +
            '<div class="c-title">شباب الوطن</div>' +
            '<div class="c-tag">' + esc(SLOGAN) + '</div>' +
            '<div class="c-rows">' +
              row(ICON.user, "الاسم :", d.name) +
              row(ICON.id, "الرقم العضوي :", d.serial) +
              row(ICON.card, "الصفة :", d.rank) +
            '</div>' +
          '</div>' +
          (d.photo ? '<div class="c-photo"><img src="' + esc(d.photo) + '" alt=""></div>' : "") +
        '</div>' +
        '<div class="c-bottom"><div class="c-validwrap">' +
          '<span class="c-valid' + (d.active ? "" : " c-valid-off") + '">' + state + '</span>' +
        '</div></div>' +
      '</div>';
  }

  function backHtml(d) {
    return '' +
      '<div class="yon-card b-back">' +
        '<div class="b-head"><div class="b-terms-title">شروط العضوية</div></div>' +
        '<div class="b-body">' +
          '<ul class="b-terms">' +
            '<li><span class="st">★</span><span>هذه البطاقة خاصة بعضو كيان شباب الوطن فقط.</span></li>' +
            '<li><span class="st">★</span><span>يجب الحفاظ على البطاقة وعدم إساءة استخدامها.</span></li>' +
            '<li><span class="st">★</span><span>لا يجوز نقل البطاقة إلى أي شخص آخر.</span></li>' +
            '<li><span class="st">★</span><span>يتم إلغاء العضوية في حالة مخالفة شروط الكيان.</span></li>' +
            '<li><span class="st">★</span><span>للاستفسار يرجى التواصل مع إدارة الكيان.</span></li>' +
          '</ul>' +
          '<div class="b-side"><img class="b-logo" src="' + LOGO + '" alt=""><div class="b-tag">' + esc(SLOGAN) + '</div></div>' +
        '</div>' +
        ((d.type || d.joined) ? '<div class="b-info">' +
          (d.type ? '<span class="b-i"><i>نوع العضوية</i><b>' + esc(d.type) + '</b></span>' : "") +
          (d.joined ? '<span class="b-i"><i>تاريخ الانضمام</i><b>' + esc(d.joined) + '</b></span>' : "") +
        '</div>' : "") +
        '<div class="b-foot">' +
          '<div class="b-issue"><span>تاريخ الإصدار</span><b>' + esc(d.joined || "") + '</b></div>' +
          '<div class="b-sign">' +
            '<span class="b-sign-rot" style="width:19.86cqw;height:14.77cqw"><img class="b-sign-img" src="signature.png" alt="" style="height:19.86cqw"></span>' +
            '<span class="b-sign-line"></span>' +
          '</div>' +
          '<div class="b-barcode"><div class="b-bars" id="cardBars"></div><div class="b-site">' + SITE + '</div></div>' +
        '</div>' +
        '<div class="b-validity">البطاقة سارية ما دامت العضوية قائمة، وتُلغى عند مخالفة شروط الكيان.</div>' +
      '</div>';
  }

  function drawQr(el, text) {
    if (!el || !text) return;
    if (!window.qrcode) { el.innerHTML = ""; return; }
    try {
      var q = window.qrcode(0, "M");
      q.addData(text);
      q.make();
      el.innerHTML = q.createSvgTag({ cellSize: 3, margin: 0 });
    } catch (e) { el.innerHTML = ""; }
  }

  function drawBars(el, value) {
    if (!el) return;
    var s = String(value || "0"), seed = 7, i;
    for (i = 0; i < s.length; i++) seed = (seed * 31 + s.charCodeAt(i)) % 9973;
    var out = [];
    for (i = 0; i < 46; i++) {
      seed = (seed * 1103515245 + 12345) % 2147483648;
      var w = 0.06 + (seed % 3) * 0.05;
      out.push('<i style="width:' + w.toFixed(2) + 'em"></i>');
    }
    el.innerHTML = out.join("");
  }

  function fit() {
    var els = document.querySelectorAll(".card-block .yon-card");
    for (var i = 0; i < els.length; i++) {
      var w = els[i].getBoundingClientRect().width;
      if (w > 0) els[i].style.setProperty("--card-fs", Math.max(8.5, w * 0.0262) + "px");
    }
  }

  function txt(id) {
    var el = document.getElementById(id);
    return el ? (el.textContent || "").replace(/\s+/g, " ").trim() : "";
  }

  var roAttached = false;

  function buildFromData(d) {
    var holder = document.getElementById("cardHolder");
    if (!holder || !d) return false;
    var name = String(d.name || "").replace(/\s+/g, " ").trim();
    if (!name || name === "جاري التحميل..." || name === "عضو") return false;

    d.name = name;
    holder.innerHTML = frontHtml(d) + backHtml(d);

    var qr = document.getElementById("qr");
    var qrTarget = d.memberId || d.serial;
    if (qr && qrTarget) drawQr(qr, "https://" + SITE + "/malaf.html?id=" + encodeURIComponent(qrTarget));
    drawBars(document.getElementById("cardBars"), d.serial || d.memberId || "0");

    holder.dataset.done = "1";
    var block = document.getElementById("cardBlock");
    if (block) block.hidden = false;
    fit();
    if (window.ResizeObserver && !roAttached) {
      roAttached = true;
      var ro = new ResizeObserver(fit);
      window.addEventListener("resize", fit);
      var cards = holder.querySelectorAll(".yon-card");
      for (var i = 0; i < cards.length; i++) ro.observe(cards[i]);
    }
    return true;
  }

  function dataFromPage() {
    var serialEl = document.getElementById("memberIdDisplay");
    var serial = serialEl ? (serialEl.textContent || "").replace(/[^\d\u0660-\u0669]/g, "").trim() : "";
    var photoEl = document.getElementById("profileImage");
    var photo = photoEl && photoEl.style.display !== "none" && photoEl.getAttribute("src") ? photoEl.getAttribute("src") : "";
    var status = txt("memberStatus");
    return {
      name: txt("memberName"),
      serial: serial,
      rank: txt("memberTitle"),
      type: txt("memberType"),
      joined: txt("memberJoinDate"),
      photo: photo,
      active: !/موقوف|غير نشط|مرفوض/.test(status),
      memberId: ""
    };
  }

  function build() { return buildFromData(dataFromPage()); }

  window.KayanCard = {
    render: function (data) {
      var holder = document.getElementById("cardHolder");
      if (holder) holder.dataset.done = "";
      var ok = buildFromData(data);
      if (ok) window.__cardRendered = true;
      return ok;
    },
    dataFromPage: dataFromPage
  };

  function start() {
    var tries = 0;
    var t = setInterval(function () {
      tries++;
      // لو الصفحة رسمت الكارنيه ببيانات العضو نفسها، مانلمسوش
      if (window.__cardRendered) { clearInterval(t); return; }
      if (build() || tries > 120) clearInterval(t);
    }, 250);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
