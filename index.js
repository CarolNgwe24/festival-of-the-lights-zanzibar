var W = "#f2f2f4",
  B = "#17181c";
var P = {
  ps: '<ellipse cx="60" cy="94" rx="30" ry="4" fill="#000" opacity=".25"/><path d="M38 90V30Q38 8 52 8H56V90z" fill="' + W + '"/><path d="M82 90V30Q82 8 68 8H64V90z" fill="#e3e4e8"/><rect x="54" y="8" width="12" height="82" fill="' + B + '"/><rect x="59" y="16" width="2" height="60" fill="#3b82f6"/><rect x="34" y="88" width="52" height="6" rx="3" fill="#2a2b30"/>',
  ph: function(c, bar) {
    return '<rect x="38" y="6" width="44" height="86" rx="11" fill="' + c + '"/><rect x="40" y="8" width="40" height="82" rx="9" fill="none" stroke="#fff" stroke-opacity=".5"/>' + (bar ? '<rect x="44" y="14" width="32" height="14" rx="5" fill="#1d1d1f"/><circle cx="52" cy="21" r="4.5" fill="#333"/><circle cx="64" cy="21" r="4.5" fill="#333"/><circle cx="72" cy="21" r="2.5" fill="#333"/>' : '<rect x="43" y="11" width="24" height="24" rx="7" fill="#1d1d1f" opacity=".85"/><circle cx="51" cy="19" r="5" fill="#2c2c30"/><circle cx="59" cy="29" r="5" fill="#2c2c30"/><circle cx="51" cy="29" r="0" /><circle cx="72" cy="14" r="2" fill="#ffd"/>') + '<path d="M60 52q-6 0-6 6t6 10q6-4 6-10t-6-6z" fill="#fff" opacity=".6"/>'
  },
  mx: '<ellipse cx="60" cy="94" rx="40" ry="4" fill="#000" opacity=".25"/><rect x="26" y="84" width="68" height="8" rx="4" fill="#c9345c"/><path d="M34 84V40Q34 22 56 22H98V40H70V84z" fill="#d9527a"/><rect x="40" y="14" width="56" height="20" rx="9" fill="#e8668a"/><rect x="58" y="34" width="4" height="12" fill="#999"/><path d="M52 46h24l-4 14h-16z" fill="#b9bcc4"/><path d="M40 62h60q0 24-30 24t-30-24z" fill="#d5d8de"/><path d="M44 64h52" stroke="#fff" stroke-width="3" opacity=".7"/><circle cx="30" cy="30" r="4" fill="#f4f4f4"/>',
  sh: function(c, t) {
    return '<path d="M42 10q8 8 18 8t18-8l24 12l-10 22l-12-4v50H40V40l-12 4L18 22z" fill="' + c + '"/><path d="M42 10q8 10 18 10t18-10" fill="none" stroke="' + t + '" stroke-width="4"/><path d="M18 22l10 22M102 22l-10 22" stroke="' + t + '" stroke-width="5"/><path d="M40 40V90h40V40" fill="url(#sh)" opacity=".4"/><circle cx="68" cy="34" r="5" fill="' + t + '"/>'
  },
  zr: '<rect x="14" y="40" width="70" height="46" rx="3" fill="#f1ece0"/><rect x="14" y="40" width="70" height="12" fill="#d9d0bd"/><text x="49" y="72" font-size="14" text-anchor="middle" fill="#222" font-family="Georgia" letter-spacing="3">ZARA</text><path d="M56 40q4-24 30-22q8 2 14 12q6 8 12 8q4 8-6 12H56z" fill="#fff" stroke="#bbb"/><path d="M56 40h56" stroke="#333" stroke-width="3"/><rect x="40" y="86" width="70" height="4" fill="#000" opacity=".2"/>'
};
var G = [
  ["PlayStation 5", "1 of 2", "#2f6fd1", P.ps],
  ["PlayStation 5", "2 of 2", "#1f55b0", P.ps],
  ["iPhone 15", "1 of 2", '#7a4bd0', P.ph("#f3b6c9", 0)],
  ["iPhone 15", "2 of 2", "#5a3aa8", P.ph("#9cc0e6", 0)],
  ["iPhone 17", "new", '#e0a526', P.ph("#f08a3c", 1)],
  ["Baking mixer", "1 of 2", "#d9527a", P.mx],
  ["Baking mixer", "2 of 2", "#b83a64", P.mx],
  ["Orlando Pirates t-shirt", "", "#222", P.sh("#16171a", "#fff")],
  ["Mamelodi Sundowns t-shirt", "", "#e8c11c", P.sh("#f2cd1d", "#1d5fb4")],
  ["Zara shoes", "4 pairs in one big box", "#2f9b6a", P.zr]
];
var C = [
    ["Ruby red", "#c8372d"],
    ["Royal blue", "#2f6fd1"],
    ["Gold", "#d9a521"],
    ["Emerald", "#1f9d6b"],
    ["Violet", "#7a4bd0"],
    ["Rose pink", "#e0679a"],
    ["Teal", "#18a3a8"],
    ["Silver", "#aeb4bd"],
    ["Orange", "#ea7a2a"],
    ["Midnight", "#23263a"]
  ],
  cur = -1,
  opened = {},
  Q = '<text x="60" y="72" font-size="70" text-anchor="middle" fill="currentColor" opacity=".45" font-family="Georgia">?</text>';
var NS = "http://www.w3.org/2000/svg",
  gs = document.getElementById("gifts"),
  ch = document.getElementById("chips"),
  un = document.getElementById("un"),
  cs = document.getElementById("cs"),
  gi = document.getElementById("gs"),
  gb = document.getElementById("gb");

function el(t, a, p) {
  var e = document.createElementNS(NS, t);
  for (var k in a) e.setAttribute(k, a[k]);
  p && p.appendChild(e);
  return e
}

function show() {
  var i = cur,
    g = G[i],
    o = opened[i];
  document.getElementById("pv").innerHTML = o ? g[3] : Q;
  document.getElementById("tx").innerHTML = o ? "<b>" + C[i][0] + " gift</b><br>" + g[0] + (g[1] ? " (" + g[1] + ")" : "") : "<b>" + C[i][0] + " gift</b><br>Something is hidden inside. Want to take a guess?";
  un.disabled = !!o;
  un.textContent = o ? "Unwrapped" : "Unwrap";
  gi.disabled = gb.disabled = !!o
}

function sel(i) {
  cur = i;
  cs.value = i;
  gi.value = "";
  [].forEach.call(ch.children, function(c, j) {
    c.className = "chip sw" + (j == i ? " on" : "")
  });
  [].forEach.call(gs.children, function(e, j) {
    e.setAttribute("class", "g" + (j == i ? " sel" : ""))
  });
  show()
}
un.onclick = function() {
  if (cur >= 0) {
    opened[cur] = 1;
    show()
  }
};

// Guess game: pick a colour from the dropdown, then type a guess
var PHONE = "Warm! It is a phone. Check the model number.",
  SHIRT = "Warm! It is a football shirt. Which team?",
  tries = {};
// Keywords (k) that count as correct, and optional partial hints (t, m), in the same order as G
var GU = [{
  k: ["playstation", "ps5", "ps 5", "console"]
}, {
  k: ["playstation", "ps5", "ps 5", "console"]
}, {
  k: ["iphone 15", "iphone15"],
  t: ["phone"],
  m: PHONE
}, {
  k: ["iphone 15", "iphone15"],
  t: ["phone"],
  m: PHONE
}, {
  k: ["iphone 17", "iphone17"],
  t: ["phone"],
  m: PHONE
}, {
  k: ["mixer", "baking", "kitchenaid"]
}, {
  k: ["mixer", "baking", "kitchenaid"]
}, {
  k: ["pirates", "orlando"],
  t: ["shirt", "jersey", "football", "soccer"],
  m: SHIRT
}, {
  k: ["sundowns", "mamelodi"],
  t: ["shirt", "jersey", "football", "soccer"],
  m: SHIRT
}, {
  k: ["shoe", "zara", "sneaker", "trainer"]
}];

function has(text, list) {
  return list.some(function(w) {
    return text.indexOf(w) >= 0
  })
}

function guess() {
  if (cur < 0 || opened[cur]) return;
  var text = gi.value.trim().toLowerCase(),
    g = GU[cur],
    tx = document.getElementById("tx");
  if (!text) return;
  if (has(text, g.k)) {
    opened[cur] = 1;
    show();
    tx.innerHTML = "<b>Correct!</b><br>" + tx.innerHTML;
    return
  }
  tries[cur] = (tries[cur] || 0) + 1;
  tx.innerHTML = "<b>" + C[cur][0] + " gift</b><br>" + ((g.t && has(text, g.t)) ? g.m : "Not quite, try again.") + " (Guess " + tries[cur] + ")";
}
C.forEach(function(c, i) {
  var o = mk("option", "", c[0]);
  o.value = i;
  cs.appendChild(o)
});
cs.onchange = function() {
  if (cs.value !== "") sel(+cs.value)
};
gb.onclick = guess;
gi.onkeydown = function(e) {
  if (e.key === "Enter") guess()
};
G.forEach(function(g, i) {
  var r = i < 5 ? 0 : 1,
    c = i % 5,
    x = 330 + c * 86 + (r ? 38 : 0),
    y = r ? 420 : 384,
    s = r ? 56 : 48,
    rot = ((i * 37) % 7) - 3;
  var gr = el("g", {
    "class": "g",
    "aria-label": C[i][0] + " wrapped gift"
  }, gs);
  var in_ = el("g", {
    transform: "rotate(" + rot + " " + (x + s / 2) + " " + (y + s) + ")"
  }, gr);
  el("ellipse", {
    cx: x + s / 2 + 4,
    cy: y + s + 2,
    rx: s * .62,
    ry: 7,
    fill: "#000",
    opacity: .4,
    filter: "url(#bl)"
  }, in_);
  el("rect", {
    x: x,
    y: y,
    width: s,
    height: s,
    rx: 3,
    fill: C[i][1]
  }, in_);
  el("path", {
    d: "M" + x + " " + y + "h" + s + "l-5 -7h-" + (s - 10) + "z",
    fill: "#fff",
    opacity: .18
  }, in_);
  el("rect", {
    x: x,
    y: y,
    width: s,
    height: s,
    rx: 3,
    fill: "url(#sh)"
  }, in_);
  el("rect", {
    x: x + s / 2 - 4,
    y: y,
    width: 8,
    height: s,
    fill: "#f6e7b8"
  }, in_);
  el("rect", {
    x: x,
    y: y + s / 2 - 4,
    width: s,
    height: 8,
    fill: "#f6e7b8"
  }, in_);
  el("rect", {
    x: x + s / 2 - 1,
    y: y,
    width: 2,
    height: s,
    fill: "#000",
    opacity: .12
  }, in_);
  el("path", {
    d: "M" + (x + s / 2) + " " + y + "q-22 -22 -16 -4q6 8 16 4q10 4 16 -4q6 -18 -16 4z",
    fill: "#e9c46a",
    stroke: "#b78b2d"
  }, in_);
  el("circle", {
    cx: x + s / 2,
    cy: y - 1,
    r: 4,
    fill: "#c99a2e"
  }, in_);
  var b = document.createElement("button");
  b.className = "chip sw";
  b.style.background = C[i][1];
  b.title = C[i][0];
  b.setAttribute("aria-label", C[i][0] + " gift");
  b.onclick = function() {
    sel(i)
  };
  ch.appendChild(b)
});
var L = document.getElementById("lights"),
  cols = ["#ff5a5a", "#f5b700", "#5aff9a", "#f5b700", "#5ab8ff"];
el("path", {
  d: "M0 30Q200 100 400 52Q600 100 800 30",
  stroke: "#1f3d27",
  fill: "none",
  "stroke-width": 2
}, L);
for (var i = 0; i <= 30; i++) {
  var t = i / 30,
    s = t < .5 ? t * 2 : t * 2 - 1,
    a = t < .5 ? [0, 30, 200, 100, 400, 52] : [400, 52, 600, 100, 800, 30],
    x = (1 - s) * (1 - s) * a[0] + 2 * (1 - s) * s * a[2] + s * s * a[4],
    y = (1 - s) * (1 - s) * a[1] + 2 * (1 - s) * s * a[3] + s * s * a[5];
  var h = el("circle", {
    cx: x,
    cy: y + 7,
    r: 11,
    fill: cols[i % 5],
    opacity: .18,
    "class": "bulb"
  }, L);
  var b = el("circle", {
    cx: x,
    cy: y + 6,
    r: 5,
    fill: cols[i % 5],
    "class": "bulb"
  }, L);
  b.style.animationDelay = h.style.animationDelay = (i % 5) * .3 + "s"
}
var on = true,
  tl = document.getElementById("tl");
tl.onclick = function() {
  on = !on;
  document.getElementById("s").classList.toggle("off", !on);
  tl.textContent = on ? "Turn lights off" : "Turn lights on"
};

var BUD = [{
  title: "Trip",
  rows: [
    ["Return flights (per person)", 3500, 10],
    ["Accommodation (per night)", 9000, 5],
    ["Transfers and activities (per person)", 1500, 10]
  ]
}, {
  title: "Food",
  rows: [
    ["Meals (per person per day)", 450, 50],
    ["Finger foods table", 1200, 1],
    ["S'mores kit", 350, 1],
    ["Drinks", 1500, 1]
  ]
}, {
  title: "Gifts",
  rows: [
    ["Mystery gifts (10 in total)", 79400, 1]
  ]
}];
var bd = document.getElementById("bd");

function money(n) {
  return "R" + Math.round(n).toLocaleString("en-ZA")
}

function mk(tag, cls, text) {
  var e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text) e.textContent = text;
  return e
}

function numInput(value, label) {
  var i = mk("input");
  i.type = "number";
  i.min = 0;
  i.value = value;
  i.setAttribute("aria-label", label);
  i.oninput = recalc;
  return i
}

// Build every section and row once
BUD.forEach(function(sec) {
  var head = mk("h3", "", sec.title);
  sec.sub = mk("span");
  head.appendChild(sec.sub);
  bd.appendChild(head);
  sec.items = sec.rows.map(function(d) {
    var row = mk("div", "row");
    var item = {
      price: numInput(d[1], d[0] + " price"),
      qty: numInput(d[2], d[0] + " quantity"),
      total: mk("span", "amt")
    };
    row.appendChild(mk("span", "lbl", d[0]));
    row.appendChild(item.price);
    row.appendChild(item.qty);
    row.appendChild(item.total);
    bd.appendChild(row);
    return item;
  });
});

function recalc() {
  var grand = 0;
  BUD.forEach(function(sec) {
    var sum = 0;
    sec.items.forEach(function(it) {
      var t = (it.price.valueAsNumber || 0) * (it.qty.valueAsNumber || 0);
      it.total.textContent = money(t);
      sum += t;
    });
    sec.sub.textContent = money(sum);
    grand += sum;
  });
  document.getElementById("gt").textContent = money(grand);
  document.getElementById("pp").textContent = money(grand / 10);
}
recalc();