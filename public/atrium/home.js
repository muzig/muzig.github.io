const scene = document.getElementById("scene"),
  filters = document.getElementById("filters"),
  cards = document.getElementById("cards"),
  inside = document.getElementById("inside"),
  modal = document.getElementById("modal"),
  articles = document.getElementById("articles");

draw(scene);
const projects = [
  [
    "Atrium",
    "个人工具",
    "把常用设备、服务和今天的重心放在一屏。",
    "从手机打开一块磁贴，就能找到自己的服务。新版把个人介绍与作品放在公开首页，设备和日程留在独立的工作区。",
    '<g transform="translate(86 17) rotate(-6 110 90)"><rect width="226" height="180" fill="#152e40" rx="10"/><text x="15" y="26" font-size="14" fill="white">Start</text>' +
      ["#fa7340", "#499fbb", "#769b65", "#8665a3", "#f6ba50", "#418481"]
        .map(
          (v, i) =>
            '<rect x="' +
            (15 + (i % 3) * 67) +
            '" y="' +
            (36 + Math.floor(i / 3) * 67) +
            '" width="62" height="62" fill="' +
            v +
            '"/><text x="' +
            (46 + (i % 3) * 67) +
            '" y="' +
            (76 + Math.floor(i / 3) * 67) +
            '" text-anchor="middle" fill="white" font-size="26">' +
            ["⌂", "☁", "✉", "☀", "♫", "✦"][i] +
            "</text>",
        )
        .join("") +
      "</g>",
    "#eeb385",
  ],
  [
    "AI 协作工作台",
    "AI 实验",
    "让多个 AI Agent 分工拆解、实现与验收。",
    "以一次游戏活动功能迭代为例，看看不同 Agent 怎么拆解任务、交接验证记录，让最终交付可预期。",
    '<g stroke="#192e44" stroke-width="3" stroke-linejoin="round">' +
      Array.from({ length: 9 }, (_, i) => {
        let x = 195 + ((i % 3) - Math.floor(i / 3)) * 61,
          y = 55 + ((i % 3) + Math.floor(i / 3)) * 27;
        return (
          '<g transform="translate(' +
          x +
          " " +
          y +
          ')"><path fill="#487575" d="M-61 0L0 27 61 0V15L0 43 -61 15Z"/><path fill="' +
          [
            "#f0cd8b",
            "#8cb881",
            "#8cb881",
            "#77ac80",
            "#ffd26e",
            "#89b87e",
            "#6da5b2",
            "#81ac70",
            "#f3c589",
          ][i] +
          '" d="M-61 0L0 -27 61 0 0 27Z"/></g>'
        );
      }).join("") +
      '<path fill="#fff2cc" d="M167 108V64H217V108L192 120Z"/><path fill="#ea6540" d="M157 68L191 33 229 68 192 83Z"/><path d="M192 35V10L220 18 192 25" fill="#ff8847"/><path d="M186 115V94H198V115" fill="#254659"/></g>',
    "#a5cfc4",
  ],
  [
    "日历助手",
    "个人工具",
    "用一句话安排日程，在今天和本周之间切换。",
    "从一段自然语言中提取时间和事项，再在日历里确认。试试下面的本地示例，内容不会写入真实日历。",
    '<g transform="translate(102 32) rotate(8 90 76)" stroke="#22274c" stroke-width="4"><rect y="9" width="188" height="155" rx="12" fill="#64558e"/><rect width="188" height="155" rx="12" fill="#fff6df"/><path d="M0 42H188M38 -10V16M150 -10V16" stroke-width="8" stroke-linecap="round"/><text x="21" y="127" font-family="monospace" font-weight="bold" font-size="82" fill="#243451">27</text><circle cx="166" cy="119" r="44" fill="#ff9460"/><path d="M166 90V120L187 130" stroke-width="6" fill="none"/></g>',
    "#bfbae3",
  ],
];
// Use the original cover and a local playtest capture in the public portfolio.
const fogportCard = `
  <button class="fogport" onclick="showFogport()">
    <img src="/atrium/fogport.jpg" alt="拖轮带着三只小鸭驶向灯塔" />
    <span class="harbor-copy">
      <span class="harbor-tag">游戏作品　/　TapTap Play 社区版</span>
      <strong>雾港引航·归巢航线</strong>
      <span>开着小拖轮穿过礁石，接回落水的小鸭。集满六颗星，就能破浪冲刺，带它们平安回到灯塔。</span>
      <span class="harbor-more">查看游戏画面与玩法　↗</span>
    </span>
  </button>`;
function showFogport() {
  show("游戏作品 / TapTap Play · 尚未上线", "雾港引航·归巢航线", `
    <img class="harbor-shot" src="/atrium/gameplay.jpg" alt="橘灯湾实机画面，拖轮正沿星星航线驶向小鸭" />
    <p>三条航线，同一个目标：把小鸭带回家。沿途既要绕开礁石保住船身，又要判断什么时候值得偏离航线去捡星星。</p>
    <h3>怎么开船</h3>
    <p>左右拖动屏幕或按方向键操舵，靠近小鸭就能救起它。攒满六颗星后，点闪电按钮或按空格键，就能冲碎挡路的礁石。</p>
    <p class="muted">已通过 TapTap Play 本地预检。以上画面来自本地试玩，暂未开放在线试玩。</p>`);
}
function filter(v) {
  filters.innerHTML = ["全部", "游戏作品", "AI 实验", "个人工具"]
    .map(
      (s) =>
        '<button class="' +
        (s === v ? "active" : "") +
        '" onclick="filter(this.textContent)">' +
        s +
        "</button>",
    )
    .join("");
  cards.innerHTML = (v === "全部" || v === "游戏作品" ? fogportCard : "") + projects
    .map(([n, k, d, p, svg, bg], i) =>
      v === "全部" || v === k
        ? '<button class=card onclick="project(' +
          i +
          ')"><span class=cover style="background:' +
          bg +
          '"><svg viewBox="0 0 390 220"><defs><pattern id="dots' +
          i +
          '" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="5" cy="6" r="1" opacity=".18"/></pattern></defs><rect width="390" height="220" fill="url(#dots' +
          i +
          ')"/>' +
          svg +
          "</svg></span><h3><b>↗</b>" +
          n +
          "</h3><p>" +
          d +
          "</p></button>"
        : "",
    )
    .join("");
}
filter("全部");
function show(label, title, body) {
  inside.innerHTML =
    "<div class=eyebrow>" + label + "</div><h2>" + title + "</h2>" + body;
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
}
modal.onclick = (e) => {
  let b = modal.getBoundingClientRect();
  if (
    e.clientX < b.left ||
    e.clientX > b.right ||
    e.clientY < b.top ||
    e.clientY > b.bottom
  )
    modal.close();
};
function project(i) {
  let [n, k, d, p] = projects[i];
  show(
    k + " / " + (i ? "概念演示" : "个人主页"),
    n,
    "<p>" +
      p +
      "</p>" +
      [
        '<div class=row><a class=cta href="/#writing" onclick="modal.close()">阅读手记 ↓</a><a href="https://github.com/muzig" target=_blank>GitHub ↗</a></div>',
        "<details open><summary>01　明确目标与规则</summary>先界定一次限时活动的核心玩法、积分规则和预期体验边界。</details><details><summary>02　分工实现与验证</summary>不同 Agent 分别负责功能实现与边界场景测试，模拟断线重连、重复领取与跨日结算。</details><details><summary>03　独立审查</summary>审查 Agent 对照目标清单检查改动与测试记录，证据不全则退回补充。</details>",
        "<button class=cta onclick=\"this.textContent='已加入演示日程 ✓';this.disabled=true;eventline.hidden=false\">明天下午三点，整理开发手记 ＋</button><p id=eventline hidden>明天 · 15:00　整理开发手记</p>",
      ][i],
  );
}
function now() {
  show(
    "NOW / 2026.12",
    "最近在做什么",
    '<h3>主业与转型</h3><p>主业转向游戏产品运营，重点关注玩家体验、内容反馈和产品长期留存。</p><h3>AI 与独立实验</h3><p>继续用 AI 搭建提效工作流、做小工具和独立小游戏，先把想法做成能试用的原型，看真实反馈再决定下一步。</p><p><a href="https://x.com/muzig012046" target="_blank" rel="noopener">在 X 看近况记录 ↗</a></p><button class=cta onclick="modal.close()">返回主页 →</button>',
  );
}

const searchBox = document.querySelector('#search');
const topicBox = document.querySelector('#topic');
const moreNotes = document.querySelector('#more');
const stories = Array.from(articles.querySelectorAll('.story'));
let expanded = location.hash === '#writing';
function updateNotes() {
  const q = searchBox.value.trim().toLowerCase();
  let count = 0;
  const limit = 5;
  const showAll = expanded || q !== '' || topicBox.value !== '';
  for (const row of stories) {
    const match = (!topicBox.value || row.dataset.topic === topicBox.value)
      && (row.textContent + ' ' + row.dataset.description).toLowerCase().includes(q);
    if (match) count++;
    row.hidden = !match || (!showAll && count > limit);
  }
  document.querySelector('#note-count').textContent = count
    ? (showAll ? '共 ' + count + ' 篇' : '最近 ' + Math.min(count,limit) + ' 篇 · 共 ' + count + ' 篇')
    : '没有匹配的文章，试试其他关键词或主题。';
  moreNotes.hidden = !!q || !!topicBox.value || count <= limit;
  moreNotes.textContent = expanded ? '收起手记 ↑' : '查看全部手记 ↓';
  moreNotes.setAttribute('aria-expanded', String(showAll));
}
moreNotes.onclick = () => {
  expanded = !expanded;
  updateNotes();
  if (!expanded) document.querySelector('#notes').scrollIntoView();
};
searchBox.oninput = topicBox.onchange = updateNotes;
window.addEventListener('hashchange', () => {
  if (location.hash === '#writing') { expanded = true; updateNotes(); }
});
updateNotes();
