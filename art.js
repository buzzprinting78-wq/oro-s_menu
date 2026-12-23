// رسومات خطية مرسومة بالكود， من غير صور
const draw = d => `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const p = d => `<path d="${d}"/>`;
const ART = {
  coffee: draw(p("M22 46h48v16c0 15-10 24-24 24S22 77 22 62zM70 52h5c13 0 11 20-7 20M12 90h70M30 54v10c0 7 3 12 8 15") + '<path class="steam" d="M34 38c-8-9 8-13 0-24M47 38c-8-10 8-15 0-28M60 38c-8-9 8-13 0-24"/>'),
  pizza: draw('<circle cx="50" cy="50" r="40"/><circle cx="50" cy="50" r="33"/>' + p("M50 17v66M21 33l58 34M79 33L21 67") + '<circle cx="37" cy="32" r="5"/><circle cx="66" cy="50" r="5"/><circle cx="40" cy="68" r="5"/>'),
  burger: draw(p("M16 42c3-34 65-34 68 0zM14 50q6-6 12 0t12 0 12 0 12 0 12 0 12 0M18 58h64v10H18zM18 75h64c0 8-6 12-14 12H32c-8 0-14-4-14-12M38 27l3 1M52 23h3M63 31l3 1")),
  crepe: draw(p("M22 34L50 92l28-58M18 34c4-16 14-10 18-8 6-18 18-14 20-4 10-10 24 0 26 12zM30 52h40M36 64l28-8M42 76l20-14")),
  pasta: draw(p("M10 56h80c-4 20-20 30-40 30S14 76 10 56zM22 56c4-22 28-26 40-12M30 56c2-12 22-18 32 0M42 56c4-8 20-12 30 0M70 40l18-30M76 40l16-27M64 40l18-32")),
  sandwich: draw(p("M10 52c0-30 80-30 80 0zM10 60q8 8 16 0t16 0 16 0 16 0 16 0M12 68h76c0 12-10 16-20 16H32c-10 0-20-4-20-16M30 40l8 6M48 35l8 7M66 39l7 6")),
  cake: draw(p("M16 48l52-22 18 22v34H16zM16 48h70M16 62q9 8 17 0t18 0 18 0 17 0M68 26c-2-14 14-16 12-2-1 8-10 8-12 2")),
  drink: draw(p("M28 30h44l-8 60H36zM26 30h48M33 46q9 6 17 0t17 0M54 30l10-24h14") + '<circle cx="44" cy="64" r="4"/><circle cx="55" cy="76" r="4"/><circle cx="57" cy="59" r="3"/>'),
  meal: draw(p("M8 70h84M14 70c0-48 72-48 72 0M50 34v-8M44 26h12M16 80h68M28 56c4-9 10-13 18-14")),
  pot: draw(p("M20 46h60l-6 36c-2 8-46 8-48 0zM14 46h72M26 46c4-20 44-20 48 0M46 30v-7h8v7M10 56h10M80 56h10")),
  box: draw(p("M14 42h72v44H14zM14 42l12-18h48l12 18M50 24v62M38 24c-8-14 10-16 12 0 2-16 20-14 12 0"))
};
const KIND = [[/كريب/, "crepe"], [/بيتزا/, "pizza"], [/ساندوتش/, "sandwich"], [/البوكس/, "box"], [/طواجن/, "pot"], [/باستا|ماك/, "pasta"], [/برجر/, "burger"], [/الحلويات/, "cake"], [/إسبريسو|القهوة|Hot|ساخنة/, "coffee"], [/فرابيه|ميلك|موخيتو|المشروبات/, "drink"]];

document.querySelector("header").insertAdjacentHTML("afterbegin", `<div class="hero-art">${ART.pizza}${ART.coffee}${ART.burger}</div>`);

function decorate() {
  $("menu").querySelectorAll("section > h2").forEach(h => {
    const kind = (KIND.find(([re]) => re.test(h.textContent)) || [0, "meal"])[1];
    h.insertAdjacentHTML("beforebegin", `<span class="medal">${ART[kind]}</span>`);
  });
}
const plainRender = render;
render = () => { plainRender(); decorate(); };
$("search").oninput = render;
decorate();
