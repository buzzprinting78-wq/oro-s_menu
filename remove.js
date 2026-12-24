// إلغاء الصنف من الكارت， وشريط أقسام بيتسحب
document.head.insertAdjacentHTML("beforeend", `<style>
body main .item em .cancel{order:3;margin-inline-start:4px;width:36px;height:36px;border-radius:50%;background:#8c2f22;color:#fff;font:700 1rem Tajawal,sans-serif}
#tabs{overflow-x:auto;scrollbar-width:thin;scrollbar-color:var(--green) transparent;cursor:grab}
#tabs button{flex:none}
</style>`);

function addCancel() {
  $("menu").querySelectorAll(".item.on").forEach(item => {
    const name = item.querySelector(":scope > span").firstChild.textContent;
    item.querySelector("em").insertAdjacentHTML("beforeend", `<button class="cancel" data-cancel="${item.dataset.open}" aria-label="إلغاء ${name}" title="إلغاء الصنف">✕</button>`);
  });
}
const renderBeforeCancel = render;
render = () => { renderBeforeCancel(); addCancel(); };
$("search").oninput = render;

// يشيل كل أحجام الصنف من السلة؛ المستمع بمرحلة capture عشان نافذة التفاصيل ما تفتحش
function cancel(e) {
  const b = e.target.closest("[data-cancel]");
  if (!b) return;
  e.stopPropagation();
  if (e.type === "keydown") { if (e.key !== "Enter") return; e.preventDefault(); }
  rowOf(b.dataset.cancel).vars.forEach(v => delete cart[v.id]);
  save();
  render();
}
$("menu").addEventListener("click", cancel, true);
$("menu").addEventListener("keydown", cancel, true);

// عجلة الماوس والسحب يحركوا شريط الأقسام
const bar = $("tabs");
bar.addEventListener("wheel", e => {
  if (bar.scrollWidth <= bar.clientWidth || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
  e.preventDefault();
  bar.scrollLeft -= e.deltaY;
}, { passive: false });
let startX = null, startScroll = 0, dragged = false;
bar.addEventListener("pointerdown", e => {
  if (e.pointerType !== "mouse") return;
  startX = e.clientX; startScroll = bar.scrollLeft; dragged = false;
});
addEventListener("pointermove", e => {
  if (startX === null) return;
  if (Math.abs(e.clientX - startX) > 5) dragged = true;
  if (dragged) bar.scrollLeft = startScroll - (e.clientX - startX);
});
addEventListener("pointerup", () => { startX = null; });
// بعد السحب ما نعتبرش إفلات الماوس ضغطة على قسم
bar.addEventListener("click", e => { if (dragged) { e.stopPropagation(); dragged = false; } }, true);
render();
