// التحكم في الكمية والإلغاء من الكارت， وشريط أقسام بيتسحب
document.head.insertAdjacentHTML("beforeend", `<style>
body main .item.on em i{display:none}
body main .item em .step{order:2;display:flex;align-items:center;margin-inline-start:8px;border:1px solid var(--green);border-radius:30px;font:700 1rem Tajawal,sans-serif}
.step button{width:36px;height:36px;border-radius:50%;background:var(--green);color:var(--cream);font-size:1.2rem}
.step b{min-width:32px;text-align:center}
body main .item em .cancel{order:3;margin-inline-start:4px;width:36px;height:36px;border-radius:50%;background:#8c2f22;color:#fff;font:700 1rem Tajawal,sans-serif}
@media(max-width:600px){body main .item.on{grid-template-columns:1fr;gap:8px}body main .item.on em .step{margin-inline-start:auto}}
#sheet .sizes .less{flex:0;min-width:52px}
#tabs{overflow-x:auto;scrollbar-width:thin;scrollbar-color:var(--green) transparent;cursor:grab}
#tabs button{flex:none}
</style>`);

function addControls() {
  $("menu").querySelectorAll(".item.on").forEach(item => {
    const id = item.dataset.open;
    const qty = rowOf(id).vars.reduce((t, v) => t + (cart[v.id]?.q || 0), 0);
    const name = item.querySelector(":scope > span").firstChild.textContent;
    item.querySelector("em").insertAdjacentHTML("beforeend", `<span class="step">
      <button data-row="${id}" data-step="-1" aria-label="قلل ${name}">−</button><b>${qty}</b>
      <button data-row="${id}" data-step="1" aria-label="زود ${name}">+</button></span>
      <button class="cancel" data-row="${id}" aria-label="إلغاء ${name}" title="إلغاء الصنف">✕</button>`);
  });
}
const renderBeforeControls = render;
render = () => { renderBeforeControls(); addControls(); };
$("search").oninput = render;

// نافذة التفاصيل: زرار تقليل جنب كل حجم متضاف
const sheetBeforeControls = fillSheet;
fillSheet = () => {
  sheetBeforeControls();
  $("sheet").querySelectorAll(".sizes button.on").forEach(b => {
    b.insertAdjacentHTML("afterend", `<button class="less" data-id="${b.dataset.id}" data-d="-1" aria-label="قلل">−</button>`);
  });
};

// الضغط على الخلفية الغامقة يقفل النافذة
["sheet", "cart", "done"].forEach(id => {
  const box = $(id);
  const isOutside = e => {
    const r = box.getBoundingClientRect();
    return e.target === box && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom);
  };
  let startedOutside = false;
  box.addEventListener("pointerdown", e => { startedOutside = isOutside(e); });
  box.addEventListener("click", e => { if (startedOutside && isOutside(e)) box.close(); });
});

// المستمع بمرحلة capture عشان ضغط الأزرار ما يفتحش نافذة التفاصيل
$("menu").addEventListener("click", e => {
  const b = e.target.closest("[data-row]");
  if (!b) return;
  e.stopPropagation();
  const vars = rowOf(b.dataset.row).vars;
  const inCart = vars.filter(v => cart[v.id]);
  if (!b.dataset.step) inCart.forEach(v => delete cart[v.id]);
  else if (inCart.length === 1) {
    const id = inCart[0].id;
    cart[id].q += +b.dataset.step;
    if (cart[id].q < 1) delete cart[id];
  } else {
    // أكتر من حجم متضاف: العميل يحدد أنهي حجم
    openId = b.dataset.row;
    fillSheet();
    $("sheet").showModal();
    return;
  }
  save();
  render();
}, true);
$("menu").addEventListener("keydown", e => { if (e.target.closest("[data-row]")) e.stopPropagation(); }, true);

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
