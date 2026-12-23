// تصميم الواجهة والفلترة والأيقونات
const draw = d => `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const ART = {
  all: draw("M16 16h26v26H16zM58 16h26v26H58zM16 58h26v26H16zM58 58h26v26H58z"),
  coffee: draw("M22 46h48v16c0 15-10 24-24 24S22 77 22 62zM70 52h5c13 0 11 20-7 20M34 34c-8-9 8-13 0-24M54 34c-8-9 8-13 0-24"),
  pizza: draw("M12 28q38-22 76 0L50 90zM16 36q34-18 68 0M38 46h.1M60 46h.1M50 66h.1"),
  burger: draw("M16 42c3-34 65-34 68 0zM14 50q6-6 12 0t12 0 12 0 12 0 12 0 12 0M18 60h64M18 74h64c0 8-6 12-14 12H32c-8 0-14-4-14-12"),
  crepe: draw("M22 34L50 92l28-58M18 34c4-16 14-10 18-8 6-18 18-14 20-4 10-10 24 0 26 12zM32 54h36"),
  pasta: draw("M10 56h80c-4 20-20 30-40 30S14 76 10 56zM22 56c4-22 28-26 40-12M38 56c4-12 22-12 30 0M72 40l16-26"),
  sandwich: draw("M10 52c0-30 80-30 80 0zM10 62q8 8 16 0t16 0 16 0 16 0 16 0M12 72h76c0 10-10 14-20 14H32c-10 0-20-4-20-14"),
  cake: draw("M16 48l52-22 18 22v34H16zM16 48h70M16 64q9 8 17 0t18 0 18 0 17 0"),
  drink: draw("M28 30h44l-8 60H36zM26 30h48M33 50q9 6 17 0t17 0M54 30l10-22h14"),
  meal: draw("M8 70h84M14 70c0-48 72-48 72 0M50 34v-8M44 26h12M16 82h68"),
  pot: draw("M20 46h60l-6 36c-2 8-46 8-48 0zM14 46h72M26 46c4-20 44-20 48 0M46 30v-7h8v7"),
  box: draw("M14 42h72v44H14zM14 42l12-18h48l12 18M50 24v62")
};
const KIND = [[/كريب/, "crepe"], [/بيتزا/, "pizza"], [/ساندوتش/, "sandwich"], [/البوكس/, "box"], [/طواجن/, "pot"], [/باستا|ماك/, "pasta"], [/برجر/, "burger"], [/الحلويات/, "cake"], [/إسبريسو|القهوة|Hot|ساخنة/, "coffee"], [/فرابيه|ميلك|موخيتو|المشروبات/, "drink"]];
const icon = t => ART[t === "الكل" ? "all" : (KIND.find(([re]) => re.test(t)) || [0, "meal"])[1]];
const groupOf = t => /الحلويات/.test(t) ? "حلو" : /إسبريسو|القهوة|Hot|ساخنة|فرابيه|ميلك|موخيتو|المشروبات/.test(t) ? "مشروبات" : "أكل";
let group = "الكل";

document.querySelector("header").innerHTML = `<h1 lang="en" dir="ltr">ORO’S</h1><h2>جعان؟ اختار حكايتك</h2>
<div class="row"><svg class="sticker" viewBox="0 0 120 120" aria-label="where every flavor tells a story"><circle cx="60" cy="60" r="57"/><path id="ring" fill="none" d="M60 18a42 42 0 1 1-.1 0"/><text><textPath href="#ring" textLength="258">WHERE EVERY FLAVOR TELLS A STORY •</textPath></text><text x="60" y="70" text-anchor="middle" style="font-size:30px">✦</text></svg><a class="btn" href="#menu">اطلب دلوقتي</a></div>
<div class="strip" aria-hidden="true"><div>${"كريب ✦ بيتزا ✦ برجر ✦ باستا ✦ قهوة ✦ حلويات ✦ ".repeat(6)}</div></div>`;

// البحث والمجموعات فوق، والأقسام بس هي اللي بتفضل ثابتة
const tools = document.createElement("div");
tools.className = "tools";
tools.innerHTML = `<div id="groups">${["الكل", "أكل", "حلو", "مشروبات"].map((g, i) => `<button aria-pressed="${!i}">${g}</button>`).join("")}</div>`;
tools.prepend($("search"));
document.querySelector("nav").before(tools);
$("tabs").innerHTML = ["الكل", ...MENU.map(c => c.t)].map((t, i) => `<button aria-pressed="${!i}">${icon(t)}<span>${t}</span></button>`).join("");
$("basket").innerHTML = '<span id="count"></span><span>السلة</span><span id="sumtxt"></span>';

function decorate() {
  $("menu").querySelectorAll("section").forEach(s => {
    const h = s.querySelector("h2"), title = h.textContent;
    s.hidden = group !== "الكل" && groupOf(title) !== group;
    h.insertAdjacentHTML("afterbegin", icon(title));
  });
  const total = sum(chosen());
  $("sumtxt").textContent = total ? `${total} جنيه` : "فاضية";
}
const plainRender = render;
render = () => { plainRender(); decorate(); };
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
