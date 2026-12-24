// الهيرو، الفلترة، وعرض الأصناف
const draw = d => `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
// [نمط القسم, الاسم الإنجليزي, الرسمة]
const KIND = [
  [/كريب/, "Crepe", "M22 34L50 92l28-58M18 34c4-16 14-10 18-8 6-18 18-14 20-4 10-10 24 0 26 12zM32 54h36"],
  [/بيتزا/, "Pizza", "M12 28q38-22 76 0L50 90zM16 36q34-18 68 0M38 46h.1M60 46h.1M50 66h.1"],
  [/ساندوتش/, "Sandwich", "M10 52c0-30 80-30 80 0zM10 62q8 8 16 0t16 0 16 0 16 0 16 0M12 72h76c0 10-10 14-20 14H32c-10 0-20-4-20-14"],
  [/البوكس/, "Box", "M14 42h72v44H14zM14 42l12-18h48l12 18M50 24v62"],
  [/طواجن/, "Tagen", "M20 46h60l-6 36c-2 8-46 8-48 0zM14 46h72M26 46c4-20 44-20 48 0M46 30v-7h8v7"],
  [/باستا|ماك/, "Pasta", "M10 56h80c-4 20-20 30-40 30S14 76 10 56zM22 56c4-22 28-26 40-12M38 56c4-12 22-12 30 0M72 40l16-26"],
  [/برجر/, "Burger", "M16 42c3-34 65-34 68 0zM14 50q6-6 12 0t12 0 12 0 12 0 12 0 12 0M18 60h64M18 74h64c0 8-6 12-14 12H32c-8 0-14-4-14-12"],
  [/الحلويات/, "Desserts", "M16 48l52-22 18 22v34H16zM16 48h70M16 64q9 8 17 0t18 0 18 0 17 0"],
  [/إسبريسو|القهوة|Hot|ساخنة/, "Coffee", "M22 46h48v16c0 15-10 24-24 24S22 77 22 62zM70 52h5c13 0 11 20-7 20M34 34c-8-9 8-13 0-24M54 34c-8-9 8-13 0-24"],
  [/فرابيه|ميلك|موخيتو|المشروبات/, "Drinks", "M28 30h44l-8 60H36zM26 30h48M33 50q9 6 17 0t17 0M54 30l10-22h14"],
  [/./, "Menu", "M8 70h84M14 70c0-48 72-48 72 0M50 34v-8M44 26h12M16 82h68"]
];
const kind = t => KIND.find(([re]) => re.test(t));
const groupOf = t => /الحلويات/.test(t) ? "حلو" : ["Coffee", "Drinks"].includes(kind(t)[1]) ? "مشروبات" : "أكل";
let group = "الكل", openId = null;

document.head.insertAdjacentHTML("beforeend", `<style>
header{background:var(--cream);color:var(--green);min-height:92svh;padding:34px 20px 28px}
header h1{font-size:clamp(3.4rem,17vw,6rem)}
header .tag{margin:8px 0 18px}
#show{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;width:min(74vw,300px);aspect-ratio:4/5;background:var(--green);color:var(--cream);border-radius:999px 999px 6px 6px;outline:1px solid var(--green);outline-offset:8px}
#show svg{width:56%;stroke-width:1.6}
#show b{font:600 2.4rem 'Dancing Script',cursive}
#show span{font-size:.9rem;opacity:.8}
#show>*{animation:swap .6s}
header .btn{margin-top:28px;background:var(--green);color:var(--cream);border-color:var(--green)}
@keyframes swap{from{opacity:0;transform:translateY(14px)}}
main section{position:relative;display:grid;grid-template-columns:repeat(auto-fill,minmax(135px,1fr));gap:10px;align-content:start;background:none;padding:0;padding-inline-start:54px;margin-top:48px}
main section[hidden]{display:none}
main section>.note{grid-column:1/-1;margin:0}
main section>h2{position:absolute;top:0;bottom:0;inset-inline-start:0;width:44px;display:block;padding:14px 0;margin:0}
h2 div{position:sticky;top:70px;display:flex;flex-direction:column;align-items:center;gap:12px}
h2 div svg{width:30px;height:30px}
h2 div span{writing-mode:vertical-rl;rotate:180deg;white-space:nowrap;font-size:1.15rem}
main .item{flex-direction:column;justify-content:space-between;gap:14px;min-height:128px;padding:14px 12px;background:var(--paper);border:1px solid var(--line);border-radius:4px;cursor:pointer}
main .item.on{border:2px solid var(--green)}
main .item>span{flex:none;font-size:1.02rem}
main .item small,main .item .opts{display:none}
.item em{display:flex;justify-content:space-between;align-items:center;font:400 1.5rem Marcellus,serif}
.item em i{display:grid;place-items:center;width:32px;height:32px;border-radius:50%;background:var(--green);color:var(--cream);font:700 1rem Tajawal,sans-serif}
#sheet{text-align:center}
#sheet>svg{width:96px;height:96px;stroke-width:1.8}
#sheet h3{font-size:1.5rem}
#sheet p{opacity:.8}
#sheet .sizes{display:flex;flex-wrap:wrap;gap:8px;margin:18px 0 6px}
#sheet .sizes button{flex:1;min-width:90px;padding:12px;border:1px solid var(--green);font-weight:700}
#sheet .sizes button.on{background:var(--green);color:var(--cream)}
@media(prefers-reduced-motion:reduce){#show>*{animation:none}}
</style>`);

// الهيرو: قوس بيعرض الأقسام بالتناوب， والضغط عليه بيودي للقسم
const header = document.querySelector("header");
header.innerHTML = `<h1 lang="en" dir="ltr">ORO’S<small>CAFE &amp; RESTAURANT</small></h1><p class="tag" lang="en" dir="ltr">where every flavor tells a story</p><button id="show"></button><a class="btn" href="#menu">اطلب دلوقتي</a>`;
const slides = ["الكريب", "البيتزا", "برجر فراخ", "الباستا", "القهوة", "الحلويات"];
let slide = 0;
function showSlide() {
  const title = slides[slide], [, english, path] = kind(title);
  $("show").dataset.go = title;
  $("show").innerHTML = `${draw(path)}<b lang="en">${english}</b><span>${title} · اضغط للعرض</span>`;
}
showSlide();
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setInterval(() => { slide = (slide + 1) % slides.length; showSlide(); }, 3200);
$("show").onclick = () => [...$("tabs").children].find(t => t.textContent === $("show").dataset.go)?.click();

const tools = document.createElement("div");
tools.className = "tools";
tools.innerHTML = `<div id="groups">${["الكل", "أكل", "حلو", "مشروبات"].map((g, i) => `<button aria-pressed="${!i}">${g}</button>`).join("")}</div>`;
tools.prepend($("search"));
document.querySelector("nav").before(tools);
$("basket").innerHTML = '<span id="count"></span><span>السلة</span><span id="sumtxt"></span>';
document.body.insertAdjacentHTML("beforeend", '<dialog id="sheet"></dialog>');

const rowOf = id => MENU.flatMap(c => c.rows.map(r => ({ ...r, cat: c.t }))).find(r => r.vars.some(v => v.id === id));
function fillSheet() {
  const r = rowOf(openId);
  $("sheet").innerHTML = `${draw(kind(r.cat)[2])}<h3>${r.n}</h3><p>${r.info || r.cat}</p>
    <div class="sizes">${r.vars.map(v => `<button data-id="${v.id}" class="${cart[v.id] ? "on" : ""}">${v.size || "أضف للسلة"} · ${v.price} ج${cart[v.id] ? ` (${cart[v.id].q})` : ""}</button>`).join("")}</div>
    <button class="btn" data-close>تمام</button>`;
}
function open(e) {
  const item = e.target.closest(".item");
  if (!item) return;
  openId = item.dataset.open;
  fillSheet();
  $("sheet").showModal();
}
$("menu").addEventListener("click", open);
$("menu").addEventListener("keydown", e => { if (e.key === "Enter") open(e); });

function decorate() {
  $("menu").querySelectorAll("section").forEach(s => {
    const h = s.querySelector("h2"), title = h.textContent;
    s.hidden = group !== "الكل" && groupOf(title) !== group;
    h.innerHTML = `<div>${draw(kind(title)[2])}<span>${title}</span></div>`;
    s.querySelectorAll(".item").forEach(item => {
      const r = rowOf(item.querySelector("[data-id]").dataset.id);
      const qty = r.vars.reduce((t, v) => t + (cart[v.id]?.q || 0), 0);
      item.dataset.open = r.vars[0].id;
      item.tabIndex = 0;
      item.setAttribute("role", "button");
      item.classList.toggle("on", !!qty);
      item.insertAdjacentHTML("beforeend", `<em>${Math.min(...r.vars.map(v => v.price))}${r.vars.length > 1 ? "+" : ""}<i>${qty || "+"}</i></em>`);
    });
  });
  const total = sum(chosen());
  $("sumtxt").textContent = total ? `${total} جنيه` : "";
}
const plainRender = render;
render = () => { plainRender(); decorate(); if ($("sheet").open) fillSheet(); };
$("search").oninput = render;

$("groups").onclick = e => {
  const b = e.target.closest("button");
  if (!b) return;
  group = b.textContent;
  active = "الكل";
  [...$("groups").children].forEach(x => x.setAttribute("aria-pressed", x === b));
  [...$("tabs").children].forEach((x, i) => {
    x.hidden = i > 0 && group !== "الكل" && groupOf(x.textContent) !== group;
    x.setAttribute("aria-pressed", !i);
  });
  render();
};
render();
