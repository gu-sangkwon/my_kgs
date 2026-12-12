/* common.js — 모든 페이지 공통 동작
   1) 스크롤 시 .fu 요소를 아래에서 위로 나타내기 (fade-up)
      - 나타난 요소에서 'reveal' 이벤트가 발생합니다. 페이지별 추가 동작(막대 채우기 등)은 이 이벤트를 받아 처리합니다.
   2) 사진 파일이 없으면 .ph 안의 이미지를 자리표시 카드로 대체 */
(function () {
  "use strict";

  // 1) fade-up
  var seen = typeof WeakSet === "function" ? new WeakSet() : null;
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      var t = en.target;
      t.classList.add("in");
      io.unobserve(t);
      t.dispatchEvent(new CustomEvent("reveal", { bubbles: true }));
    });
  }, { threshold: 0.12 }) : null;

  function watch(el) {
    if (seen && seen.has(el)) return;
    if (seen) seen.add(el);
    if (io) io.observe(el);
    else { el.classList.add("in"); el.dispatchEvent(new CustomEvent("reveal", { bubbles: true })); }
  }
  function scan(root) {
    if (root.nodeType !== 1) return;
    if (root.classList.contains("fu")) watch(root);
    root.querySelectorAll(".fu").forEach(watch);
  }
  scan(document.body);
  // 나중에 추가되는 요소도 처리
  new MutationObserver(function (list) {
    list.forEach(function (m) { m.addedNodes.forEach(scan); });
  }).observe(document.body, { childList: true, subtree: true });

  // 2) 사진 자리표시
  document.querySelectorAll(".ph img").forEach(function (im) {
    function miss() { im.parentNode.classList.add("miss"); im.hidden = true; }
    im.addEventListener("error", miss);
    if (im.complete && im.naturalWidth === 0) miss();
  });
})();
