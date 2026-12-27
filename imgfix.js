/* تنظيف روابط الصور: بعض المقالات فيها أكتر من رابط ملزوق ورا بعضه،
   فالصورة بتفشل وتطلع مساحة فاضية. الدالة دي بتاخد أول رابط سليم بس. */
(function () {
  "use strict";
  window.cleanImg = function (u) {
    if (!u) return "";
    var s = String(u).trim();
    if (!s) return "";
    var m = s.match(/https?:\/\/[^\s"'<>]+?\.(?:png|jpe?g|webp|gif|svg)(?:\?[^\s"'<>]*)?/i);
    if (m) return m[0];
    if (/^https?:\/\/[^\s"'<>]+$/i.test(s)) return s;
    if (/^(assets\/)?[\w.-]+\.(png|jpe?g|webp|gif|svg)$/i.test(s)) return s;
    return "";
  };
})();
