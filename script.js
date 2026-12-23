const ORDER_URL = "https://hady1.app.n8n.cloud/webhook/laith-order";

// كل سطر: الاسم ; السعر أو الأسعار ; الوصف (اختياري)
const MENU = [
{t:"الكريب",p:"كريب ",note:"اطلبه كونو بزيادة ٣٥ جنيه",d:`هوت دوج فرايز;95;هوت دوج، فرايز، صوص باربكيو، مايونيز
كرانشي فرايز;110;فراخ كرانشي، بطاطس، مايونيز حار
كرانشي;140;قطع استربس حار، مايونيز حار، رومي مدخن، موتزاريلا
سويت شيلي;140;كرانشي حار، سويت شيلي، موتزاريلا
فاهيتا فراخ;145;فراخ جريل، مايونيز وباربكيو، موتزاريلا، طماطم
تشيكن رانش;145;كرانشي، رانش، رومي مدخن، موتزاريلا
أوروز;145;صدور مقرمشة، رومي مدخن، بيف بيكون، صوص أوروز، موتزاريلا
برجر;150;سماش برجر، صوصات أوروز، موتزاريلا، شيدر
فرايداي;155;شيش مشوي، صوص أوروز المدخن، مشروم، موتزاريلا
شيش طاووق;155;شيش مشوي، موتزاريلا، مايونيز، خضار مشوي
كوردن بلو;160;كوردن بلو، موتزاريلا، مايونيز
ميكس لحوم;165;سماش برجر، كفتة مشوية، هوت دوج، صوص أوروز، موتزاريلا
ميكس فراخ;165;استربس، شيش مشوي، كوردن بلو، موتزاريلا، مايونيز
سوبر أوروز;170;فراخ جريل، بصل، فلفل، مشروم، ميكس جبن، شيدر
سي فود;295;سي فود مشوي، تومية، موتزاريلا
جمبري;320
إضافة كونو للكريب;35`},
{t:"البيتزا",p:"بيتزا ",s:["M","L"],d:`مارجريتا;135,160;صوص أوروز مع الموتزاريلا
خضروات;140,165;فلفل ألوان، زيتون، مشروم، بصل
بيبروني;160,195
مشكل جبن;170,200;شيدر، رومي، ريكفورد، موتزاريلا
سوسيس;175,190;سوسيس، مشروم
بسطرمة;190,220
مشكل لحوم;190,220;سجق، بيبروني، بسطرمة
تشيكن باربكيو;190,240;فراخ مشوية، مشروم، باربكيو
تشيكن رانش;190,240;فراخ كرسبي، تركي مدخن، رانش
تشيز برجر;225,280;سماش برجر، طماطم، بصل، شيدر
سي فود;295,330;كاليماري، جمبري، كابوريا، زعتر
جمبري;320,370;جمبري مقلي، زعتر`},
{t:"بيتزا بتوزة",p:"بيتزا بتوزة ",d:`مارجريتا;100
سوسيس;130;سوسيس، فلفل، زيتون
فراخ;140;فراخ جريل، مشروم، بصل، فلفل
ميكس لحوم;145;بيبروني، بسطرمة، سجق
سي فود;210;جمبري، كاليماري، أصابع كابوريا`},
{t:"الساندوتشات",p:"ساندوتش ",d:`هوت دوج تويستر;80
كرانشي تويستر;100
هوت دوج كلاسيك;125
هوت دوج بكيني;125
سجق;135;سجق بلدي، فلفل، بصل، صوص أوروز
سويت شيلي كرانشي;170
كفتة مشوية;175;طحينة، طماطم، بصل، بقدونس
رانش كرانشي;180
شيش طاووق;180;تومية، فلفل، بصل
كوردن بلو;185
شريمب سويت شيلي;255
شريمب جريل;275`},
{t:"البوكسات",note:"اكتب اختياراتك في الملاحظات",d:`دابل بوكس السندوتشات الجديدة;280;مع ٢ صوص وبطاطس
دابل بوكس;280;اختار ٢ من ٤: كفتة، سجق، هوت دوج، رانش
أوروز بوكس;280;٤ ساندوتشات صغيرة على مزاجك (من غير السي فود) وبطاطس`},
{t:"الطواجن",o:"صوص طماطم/وايت صوص",d:`نجرسكو فراخ;175
نجرسكو لحمة;185
طاجن سي فود;310;جمبري، كاليماري، كابوريا، موتزاريلا`},
{t:"الباستا",p:"باستا ",o:"بنا/فيتوتشيني",d:`تشيكن ريد;165
سجق ريد;170
تشيكن ألفريدو;190
كرسبي وايت;190
تشيكن باربكيو;190
شيش وايت;210
كرسبي تشيكن تشيز;220
سي فود وايت;300
شريمب ريد;320
كرسبي شريمب تشيز;325`},
{t:"ماك أند تشيز",d:`ماك أند تشيز;160;بنا، صوص شيدر، موتزاريلا`},
{t:"الوجبات",p:"وجبة ",d:`باربكيو;175;فراخ جريل، فلفل، مشروم، سلطة
شيش;190;أرز، شيش على الفحم، مايونيز، سلطة
كرانشي;190;مع سويت شيلي وفرايز
كفتة;205;أرز، كفتة على الفحم، طحينة، سلطة
شيش وكفتة;205
سموكد كرانشي;210;بيف مدخن، شيدر، فرايز
سموكد جريل;220;بيف مدخن، شيدر، فرايز`},
{t:"برجر فراخ",p:"برجر ",s:["S","M","L"],d:`بينك تشيكن;125,170,210
شيتوس تشيكن;125,175,210
جريلد تشيكن;130,185,230
سيراتشا تشيكن;130,220,245`},
{t:"برجر لحمة",p:"برجر ",d:`سينجل كلاسيك;125
هوت دوج;125
سموكد أوروز;160;قطعتين سماش
تكساس;165;قطعتين سماش`},
{t:"المقبلات",d:`سلطة خضراء;20
فرايز صغير;30
فرايز كبير;50
كلو سلو;45
تشيزي فرايز;75
كرانشي فرايز;90
تشيكن كاساديا;125`},
{t:"الإضافات",d:`إضافة هالبينو;15
إضافة خضار;15
إضافة صوص;20
إضافة مشروم;25
إضافة موتزاريلا;25
إضافة شيدر;25
إضافة كونو;25`},
{t:"الحلويات",d:`بامبوليني;50
إكلير;50
بروفيترول;75
تشيز كيك سادة;75
سينابون;75
تارت ريد فلفت;85
تشيز كيك بلوبيري/فراولة;85
تارت شوكليت;95
تشيز كيك كراميل/أوريو/لوتس/وايت شوكليت/نوتيلا;95
مولتن نوتيلا;95
تارت كيندر;100
بان بيردو;120
نوتيلا كوكيز;125`},
{t:"إسبريسو",s:["Single","Double"],d:`اسبريسو;40,55
أمريكانو;-,55
ميكاتو;60,75`},
{t:"القهوة",s:["Single","Double"],d:`تركي سادة;35,45
تركي محوج;40,50
فرنساوي كلاسيك;40,50
قهوة بندق/شوكليت;50,65
قهوة فراولة/فانيليا/كراميل;50,65`},
{t:"Hot & Ice",s:["Hot","Ice"],d:`كورتادو;75,70
كابتشينو;80,75
لاتيه;80,85
فلات وايت;80,85
موكا دارك/وايت;85,90
كراميل ميكاتو;90,90
سبانش لاتيه;95,95`},
{t:"مشروبات ساخنة",d:`شاي;25
شاي نكهات;35
شاي حليب;40
هوت سيدر;60
هوت شوكليت كلاسيك;75
هوت شوكليت مارشميلو;90
هوت شوكليت فراولة;90
هوت شوكليت برتقال;90`},
{t:"فرابيه وسموزي",d:`فرابيه كوفي;75
فرابيه لوتس;75
فرابيه وايت شوكليت;80
فرابيه كراميل;85
فرابيه موكا دارك/وايت;85
سموزي مانجو/فراولة;75
سموزي باشون فروت/كيوي;75
سموزي بلوبيري/ليمون نعناع;75
سموزي خوخ/أناناس;75`},
{t:"ميلك شيك وفريش",d:`ميلك شيك بلوبيري;75
ميلك شيك فراولة;85
ميلك شيك شوكليت;85
ميلك شيك لوتس;85
ميلك شيك أوريو;85
ميلك شيك كيندر;85
ميلك شيك مانجو;90
ميلك شيك تروبيكال;90
فريش جوافة;70
فريش فراولة;75
فريش مانجو;75
فريش أناناس;80
فريش أفوكادو;100`},
{t:"موخيتو وبوبا",d:`موخيتو كلاسيك;65
موخيتو باشون/فراولة/أناناس;75
موخيتو كيوي/بلوبيري/خوخ;75
بوبا شوكليت;85
بوبا كراميل/فراولة/بلوبيري;90
بوبا فليفر;90
بوبا سبانش لاتيه;95`},
{t:"المشروبات وإضافاتها",d:`مياه معدنية;12
كانز;30
بريل;35
لتر كولا;45
ريد بول;75
إضافة آيس كريم;20
إضافة حليب;20
إضافة صوص للمشروب;25`}
];

const items = [];
MENU.forEach(c => {
  c.rows = c.d.split("\n").map(line => {
    const [n, prices, info = ""] = line.split(";");
    // لو الاختيار مكتوب بشرطة مائلة في الاسم، العميل يحدده من السلة
    const slash = n.match(/^(.*?) (\S+(?: شوكليت| نعناع| فروت)?\/.+)$/);
    const base = (c.p || "") + n;
    const choices = c.o ? c.o.split("/") : slash ? slash[2].split("/") : /^(كرانشي|سموكد)/.test(n) && c.t === "الوجبات" ? ["أرز", "باستا"] : null;
    const vars = prices.split(",").map((price, i) => {
      if (price === "-") return null;
      const size = c.s ? c.s[i] : "";
      const item = { id: `${c.t}|${n}|${size}`, name: (slash ? (c.p || "") + slash[1] : base) + (size ? ` (${size})` : ""), price: +price, size, choices };
      items.push(item);
      return item;
    }).filter(Boolean);
    return { n, info, vars };
  });
});

const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
const norm = s => s.replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").trim();
let cart = {}, active = "الكل";
try { cart = JSON.parse(localStorage.getItem("oros-cart")) || {}; } catch {}
const save = () => { try { localStorage.setItem("oros-cart", JSON.stringify(cart)); } catch {} };
const chosen = () => items.filter(x => cart[x.id]).map(x => ({ ...x, ...cart[x.id] }));
const sum = l => l.reduce((t, x) => t + x.q * x.price, 0);

function render() {
  const q = norm($("search").value);
  $("menu").innerHTML = MENU.map(c => {
    if (active !== "الكل" && active !== c.t) return "";
    const rows = c.rows.filter(r => norm(`${c.t} ${r.n}`).includes(q));
    if (!rows.length) return "";
    return `<section><h2>${c.t}</h2>${c.note ? `<p class="note">${c.note}</p>` : ""}${rows.map(r => `<div class="item"><span>${r.n}<small>${r.info}</small></span><div class="opts">${r.vars.map(v => `<button class="${cart[v.id] ? "on" : ""}" data-id="${v.id}" aria-label="أضف ${v.name}">${v.size} ${v.price} ${cart[v.id] ? `×${cart[v.id].q}` : "+"}</button>`).join("")}</div></div>`).join("")}</section>`;
  }).join("") || "<p>مفيش صنف بالاسم ده، جرّب كلمة تانية.</p>";
  const list = chosen(), n = list.reduce((t, x) => t + x.q, 0);
  $("count").textContent = n || "";
  $("lines").innerHTML = list.map(x => `<li><span>${x.name}${x.choices ? `<select data-choice="${x.id}" aria-label="الاختيار">${x.choices.map(o => `<option ${o === x.choice ? "selected" : ""}>${o}</option>`).join("")}</select>` : ""}</span><button data-id="${x.id}" data-d="-1" aria-label="قلل">−</button><span>${x.q}</span><button data-id="${x.id}" data-d="1" aria-label="زود">+</button></li>`).join("") || "<li>سلتك فاضية لسه. اختار من المنيو اللي يعجبك.</li>";
  $("total").textContent = n ? `الإجمالي: ${sum(list)} جنيه (من غير التوصيل)` : "";
  $("go").hidden = !n;
}

let timer;
function toast(text, ok) {
  const t = $("toast");
  clearTimeout(timer);
  if (t.matches(":popover-open")) t.hidePopover();
  t.textContent = text;
  t.className = ok ? "ok" : "bad";
  t.showPopover();
  timer = setTimeout(() => t.hidePopover(), 4500);
}

$("tabs").innerHTML = ["الكل", ...MENU.map(c => c.t)].map((c, i) => `<button aria-pressed="${!i}">${c}</button>`).join("");
document.addEventListener("click", e => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.id) {
    const x = items.find(i => i.id === b.dataset.id);
    if (!x) return;
    const c = cart[x.id] || { q: 0, choice: x.choices?.[0] };
    c.q += +(b.dataset.d || 1);
    if (c.q > 0) cart[x.id] = c; else delete cart[x.id];
    save(); render();
  } else if (b.parentElement === $("tabs")) {
    active = b.textContent;
    [...$("tabs").children].forEach(t => t.setAttribute("aria-pressed", t === b));
    render();
    $("menu").scrollIntoView();
  } else if ("close" in b.dataset) b.closest("dialog").close();
  else if (b.id === "basket") $("cart").showModal();
  else if (b.id === "go") { $("cart").close(); $("checkout").showModal(); }
});
$("lines").onchange = e => { const id = e.target.dataset.choice; if (id) { cart[id].choice = e.target.value; save(); } };
$("search").oninput = render;

const form = $("form"), F = form.elements;
F.type.onchange = () => { const d = F.type.value === "delivery"; $("addr").hidden = !d; F.address.required = d; };
F.phone.oninput = () => F.phone.setCustomValidity("");
form.onsubmit = async e => {
  e.preventDefault();
  const phone = F.phone.value.replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/\s/g, "");
  if (!/^01[0125]\d{8}$/.test(phone)) { F.phone.setCustomValidity("اكتب رقم موبايل صحيح من 11 رقم"); form.reportValidity(); return; }
  const list = chosen();
  if (!list.length) return;
  const body = {
    order_id: `OR-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 5)}`.toUpperCase(),
    name: F.name.value.trim(),
    phone,
    delivery_method: F.type.value,
    address: F.type.value === "delivery" ? F.address.value.trim() : "استلام من المطعم",
    items: list.map(x => ({ name: x.name, quantity: x.q, price: x.price, bread: x.choice || "" }))
  };
  if (F.notes.value.trim()) body.notes = F.notes.value.trim();
  $("send").disabled = true;
  $("send").textContent = "جاري إرسال الطلب…";
  try {
    const res = await fetch(ORDER_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body), signal: AbortSignal.timeout(20000) });
    const data = await res.json();
    if (!res.ok || data.success !== true) { toast(data.message || "لم يتم تسجيل الأوردر، حاول مجددا", false); return; }
    const total = sum(list);
    cart = {}; save(); form.reset(); F.type.onchange(); render();
    $("checkout").close();
    $("done").innerHTML = `<h2>تم تسجيل الأوردر ✅</h2><p>رقم الأوردر: <b dir="ltr">${body.order_id}</b></p>
      <p>${list.map(x => esc(`${x.q} × ${x.name}${x.choice ? ` (${x.choice})` : ""}`)).join("<br>")}</p>
      <p><b>الإجمالي: ${total} جنيه (من غير التوصيل)</b></p>
      <p>هيتواصل معاك المطعم في أقرب وقت ممكن. نورتنا يا ${esc(body.name)}، وحكايتنا الجاية مستنياك ☕</p>
      <button class="btn" data-close>رجوع للمنيو</button>`;
    $("done").showModal();
    toast(data.message || "تم استلام الطلب بنجاح", true);
  } catch {
    toast("ما قدرناش نتأكد إن الطلب وصل. اتأكد من المطعم قبل ما تبعت تاني.", false);
  } finally {
    $("send").disabled = false;
    $("send").textContent = "تأكيد الطلب";
  }
};
render();
