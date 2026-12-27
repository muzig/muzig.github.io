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
    "游戏研发工作台",
    "游戏研发",
    "让多个 AI Agent 分工开发、测试和审查。",
    "以给 RPC 框架增加超时重试为例，看看不同 Agent 怎么交接任务，以及审查时需要哪些证据。",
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
function filter(v) {
  filters.innerHTML = ["全部", "游戏研发", "个人工具"]
    .map(
      (s) =>
        '<button class="' +
        (s === v ? "active" : "") +
        '" onclick="filter(this.textContent)">' +
        s +
        "</button>",
    )
    .join("");
  cards.innerHTML = projects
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
        '<div class=row><a class=cta href="https://muzig.github.io/" target=_blank>阅读博客 ↗</a><a href="https://github.com/muzig" target=_blank>GitHub ↗</a></div>',
        "<details open><summary>01　明确边界</summary>只允许标记为幂等的请求在超时后重试，所有尝试共用同一个截止时间。</details><details><summary>02　分工实现与测试</summary>开发 Agent 修改调用逻辑，测试 Agent 模拟响应丢失，记录请求次数和总耗时。</details><details><summary>03　独立审查</summary>审查 Agent 对照任务书检查代码和测试记录。若缺少非幂等请求的验证，退回补测。</details>",
        "<button class=cta onclick=\"this.textContent='已加入演示日程 ✓';this.disabled=true;eventline.hidden=false\">明天下午三点，整理开发手记 ＋</button><p id=eventline hidden>明天 · 15:00　整理开发手记</p>",
      ][i],
  );
}
const workspace = document.querySelector('header a.entry');
if (workspace) {
  const params = new URLSearchParams(location.search);
  for (const key of ['debug', 'lang']) {
    if (params.has(key)) {
      const target = new URL(workspace.href);
      target.searchParams.set(key, params.get(key));
      workspace.href = target.href;
    }
  }
}
function now() {
  show(
    "NOW / 2026.12",
    "最近在做什么",
    '<h3>木白的数字主页</h3><p>在「木白手记」整理 Go 服务端框架的设计经验，记录 AI Agent 如何参与游戏研发。</p><h3>独立开发实验</h3><p>先把想法做成小演示，收集试用反馈，再决定哪些功能值得继续做。</p><p><a href="https://x.com/muzig012046" target="_blank" rel="noopener">在 X 看开发记录 ↗</a></p><button class=cta onclick="modal.close()">返回主页 →</button>',
  );
}
articles.innerHTML = [
  [
    "2026/02/27",
    "AI 编程进入第三阶段，从写代码到建工厂",
    "ai-编程进入第三阶段从写代码到建工厂",
  ],
  [
    "2026/02/05",
    "从 Go 语言视角理解 Unity 程序集",
    "unity-程序集系统详解从-go-语言视角理解-asmdef/asmref",
  ],
  ["2025/08/15", "Go 版本升级检查指南", "go-版本升级检查指南"],
]
  .map(
    ([d, t, u]) =>
      '<a class=article target=_blank href="https://github.com/muzig/muzig.github.io/blob/HEAD/legacy-pages/' +
      d +
      "/" +
      u +
      '/index.html"><small class=mono>' +
      d +
      "</small>" +
      t +
      "<span>↗</span></a>",
  )
  .join("");
