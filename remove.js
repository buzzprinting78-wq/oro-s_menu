// إلغاء اختيار الصنف من المنيو نفسه
document.head.insertAdjacentHTML("beforeend", `<style>
.minus-row{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end}
.minus-row button{min-height:36px;padding:2px 16px;border:1px solid var(--green);border-radius:30px;font-weight:700;font-size:.9rem}
.minus-row button:hover{background:var(--green);color:var(--cream)}
</style>`);

function addMinus() {
  $("menu").querySelectorAll(".item").forEach(item => {
    const picked = rowOf(item.dataset.open).vars.filter(v => cart[v.id]);
    if (!picked.length) return;
    const row = document.createElement("div");
    row.className = "minus-row";
    // زرار لكل حجم مختار، عشان العميل يشيل الحجم اللي يقصده
    picked.forEach(v => {
      const b = document.createElement("button");
      b.textContent = `− شيل واحد${v.size ? ` ${v.size}` : ""} (${cart[v.id].q})`;
      b.onclick = e => {
        e.stopPropagation(); // عشان تفاصيل الصنف ما تفتحش
        if (--cart[v.id].q < 1) delete cart[v.id];
        save();
        render();
      };
      b.onkeydown = e => e.stopPropagation();
      row.append(b);
    });
    item.append(row);
  });
}
const renderWithoutMinus = render;
render = () => { renderWithoutMinus(); addMinus(); };
$("search").oninput = render;
addMinus();
