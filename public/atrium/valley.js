let night = false;
function draw(c, mode = 0) {
  let w = 360,
    h = 220;
  c.width = w;
  c.height = h;
  let ctx = c.getContext("2d"),
    seed = 234,
    rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647,
    night = mode === 1;
  let sky = night ? "#222952" : "#faf8ef",
    sun = night ? "#fce8b9" : "#ff9655",
    ink = night ? "#100f32" : "#162f42",
    p = night
      ? [
          "#514977",
          "#68578d",
          "#504583",
          "#433873",
          "#352d60",
          "#272452",
          "#161839",
          "#10152b",
          "#9577a9",
          "#e990a2",
        ]
      : [
          "#ffe7b8",
          "#ffdaa2",
          "#edb18a",
          "#b6b3ab",
          "#80a3a0",
          "#427986",
          "#225066",
          "#163446",
          "#799a62",
          "#ecab4e",
        ];
  function r(x, y, a, b, col) {
    ctx.fillStyle = col;
    ctx.fillRect(Math.floor(x), Math.floor(y), Math.ceil(a), Math.ceil(b));
  }
  function line(x, y, u, v, col, b = 1) {
    let n = Math.max(1, Math.abs(x - u), Math.abs(y - v));
    for (let i = 0; i <= n; i++)
      r(x + ((u - x) * i) / n, y + ((v - y) * i) / n, b, b, col);
  }
  function circle(x, y, a, col) {
    for (let j = -a; j <= a; j++) {
      let z = Math.round(Math.sqrt(a * a - j * j));
      r(x - z, y + j, z * 2 + 1, 1, col);
    }
  }
  r(0, 0, w, h, sky);
  for (let i = 0; i < 150; i++) {
    let x = rand() * w,
      y = rand() * 100;
    if (night) r(x, y, 1, 1, "#eddcb3");
  }
  for (let i = 0; i < 52; i++)
    r(
      0,
      50 + i * 2,
      w,
      2,
      night
        ? "rgba(169,108,191," + i / 78 + ")"
        : "rgba(255,205,128," + i / 60 + ")",
    );
  circle(211, 69, 31, sun);
  if (night) circle(201, 62, 25, sky);
  for (let j = 0; j < 24; j++) {
    let x = rand() * 380,
      y = 22 + rand() * 81;
    for (let i = 0; i < 10; i++) {
      let a = 1 + rand() * 4;
      r(
        x + rand() * 43 - 21,
        y - a,
        rand() * 24,
        a,
        night ? "#72609266" : "#fff9e5aa",
      );
    }
  }
  for (let [x, y] of [
    [154, 41],
    [167, 36],
    [145, 47],
    [233, 61],
    [181, 47],
  ]) {
    line(x - 3, y - 1, x, y + 1, ink);
    line(x, y + 1, x + 3, y - 2, ink);
  }
  function pine(x, y, H, col, lit) {
    r(x, y - H, 1, H, col);
    for (let i = 2; i < H * 0.88; i++) {
      let a = Math.floor(
        i *
          0.21 *
          (0.55 + ((i % Math.ceil(H * 0.17)) / Math.ceil(H * 0.17)) * 0.54) +
          rand() * 1.4,
      );
      r(x - a, y - H + i, a * 2 + 1, 1, col);
      if (lit && rand() > 0.26)
        r(x - a, y - H + i, 1 + rand() * a * 0.6, 1, lit);
    }
  }
  for (let k = 0; k < 5; k++) {
    let f = 0,
      prev = 0;
    for (let x = 0; x < w; x++) {
      f = f * 0.89 + rand() * 2 - 1;
      let y = Math.round(
        81 +
          k * 13 +
          Math.sin(x * 0.041 + k * 1.5) * 12 +
          Math.sin(x * 0.089 + k) * 4 +
          f +
          Math.max(0, 40 - Math.abs(x - 201)) * 0.49,
      );
      r(x, y, 1, 166 - y, p[k + 2]);
      if (y < prev) r(x, y, 1, rand() * 6, p[k + 1]);
      prev = y;
      if (k >= 2 && rand() < 0.48) pine(x, y + 2, 3 + rand() * k * 2, p[k + 2]);
    }
  }
  for (let j = 0; j < 50; j++) {
    let x = rand() * 360,
      y = 139 + rand() * 25;
    r(x, y, rand() * 25, 1, "#ffdd9b40");
  }
  r(0, 165, 360, 55, p[6]);
  for (let y = 151; y < 220; y++) {
    let a = (y - 150) * 1.12 + 16,
      x = 184 + Math.sin(y * 0.135) * 13;
    r(x - a, y, 2 * a, 1, night ? "#635889" : "#9ec4bf");
    for (let i = 0; i < 8; i++)
      r(x - a + rand() * a * 2, y, rand() * 11, 1, rand() < 0.5 ? p[5] : p[1]);
    r(205 - rand() * 21, y, rand() * 22, 1, p[0]);
  }
  function cliff(x, y, a) {
    let f = 0;
    for (let i = 0; i < a; i++) {
      f = 0.85 * f + rand() * 2 - 1;
      let v = y + f + Math.pow(Math.abs(i / a - 0.5) * 2, 4) * 18;
      r(x + i, v, 1, 220 - v, p[7]);
      r(x + i, v, 1, rand() * 19, p[6]);
      r(x + i, v, 1, rand() * 4, p[8]);
      r(x + i, v, 1, 1, p[9]);
    }
  }
  cliff(227, 119, 138);
  for (let i = 0; i < 28; i++)
    pine(235 + rand() * 130, 128, 8 + rand() * 30, p[6], p[8]);
  function tower(x, y, H, a) {
    r(x - a, y - H, a * 2, H, ink);
    r(x - a + 1, y - H, a, H, night ? p[4] : "#fbd299");
    r(x + 1, y - H, a - 2, H, p[5]);
    for (let i = 0; i < H * 0.7; i++)
      r(x - a + 1 + rand() * (a - 2), y - rand() * H, 2, 1, p[3]);
    for (let i = 0; i < a * 2; i++) {
      let b = Math.floor(i * 0.66);
      r(x - b, y - H + i - a * 2, b * 2 + 1, 1, ink);
      r(x - b + 1, y - H + i - a * 2, b * 0.76, 1, p[5]);
    }
    r(x - a - 3, y - H, 2 * a + 6, 3, ink);
    r(x - a - 1, y - H + 3, a * 2 + 2, 1, p[9]);
    for (let j = 0; j < H - 9; j += 12)
      for (let t of [-a * 0.6, a * 0.32]) {
        r(x + t, y - H + j + 7, 3, 6, ink);
        r(x + t, y - H + j + 8, 2, 4, "#ffb44d");
      }
  }
  tower(309, 124, 46, 8);
  tower(271, 123, 34, 7);
  tower(290, 123, 63, 11);
  r(290, 21, 1, 22, ink);
  for (let i = 0; i < 21; i++)
    r(290 - i, 22 + Math.sin(i / 4) * 1.6, 1, 7 - i * 0.14, "#ef5936");
  for (let i = 0; i < 17; i++)
    pine(313 + rand() * 54, 149 + rand() * 30, 33 + rand() * 64, ink, p[6]);
  for (let i = 0; i < 19; i++)
    pine(14 + rand() * 98, 186, 15 + rand() * 48, p[6], p[5]);
  cliff(0, 178, 164);
  cliff(257, 181, 155);
  for (let i = 0; i < 28; i++)
    pine(266 + rand() * 100, 214, 24 + rand() * 69, ink, p[6]);
  for (let i = 0; i < 28; i++)
    pine(rand() * 103, 213, 28 + rand() * 65, ink, p[6]);
  for (let i = 0; i < 320; i++) {
    let x = rand() * 360,
      y = 189 + rand() * 31;
    if (x < 157 || x > 283) {
      r(x, y, 1, 3, ink);
      if (rand() < 0.35) r(x, y, 2, 2, rand() < 0.5 ? p[9] : p[8]);
    }
  }
  let x = 131,
    y = 180;
  r(x - 5, y - 12, 4, 13, ink);
  r(x + 2, y - 12, 4, 13, ink);
  r(x - 7, y - 21, 14, 14, ink);
  r(x - 5, y - 28, 10, 10, ink);
  r(x - 3, y - 30, 7, 4, ink);
  r(x + 3, y - 25, 3, 5, "#ffc581");
  r(x - 6, y - 20, 13, 3, "#ff6a32");
  r(x - 9, y - 16, 8, 9, "#9d5436");
  r(x - 9, y - 16, 8, 2, "#de8d43");
  line(x + 9, y - 18, x + 12, y, ink, 2);
  for (let i = 0; i < 26; i++)
    r(x - 5 - i, y - 20 + Math.sin(i * 0.29) * 2 - i * 0.16, 1, 3, "#ff6532");
}
