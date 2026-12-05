const C = [
  {n:"Origin Case",p:100,e:"📦",i:[{n:"Deagle Predator",r:"r2",p:12,c:"🔫"},{n:"P350 Neon",r:"r3",p:45,c:"🔫"},{n:"M4 Necromancer",r:"r4",p:280,c:"🔥"},{n:"M9 Dragon Glass",r:"r5",p:8800,c:"🗡️"}]},
  {n:"Fable Case",p:100,e:"📘",i:[{n:"TEC-9 Fable",r:"r2",p:11,c:"🔫"},{n:"G22 Starfall",r:"r3",p:50,c:"🔫"},{n:"M4 Lizard",r:"r4",p:350,c:"🔥"},{n:"Butterfly Legacy",r:"r5",p:2400,c:"🗡️"}]},
  {n:"Rival Case",p:100,e:"🧰",i:[{n:"P350 Forest",r:"r2",p:12,c:"🔫"},{n:"AKR Carbon",r:"r3",p:68,c:"💥"},{n:"Deagle Red Dragon",r:"r4",p:320,c:"🔥"},{n:"Karambit Gold",r:"r5",p:9500,c:"🔪"}]},
  {n:"Empire Case",p:100,e:"👑",i:[{n:"MAC10 Argo",r:"r2",p:12,c:"🔫"},{n:"AKR12 Roar",r:"r3",p:58,c:"💥"},{n:"AWM Boom",r:"r4",p:350,c:"🎯"},{n:"Tanto Dojo",r:"r5",p:2600,c:"🗡️"}]}
];

let g = +(localStorage.getItem("sb_g") ?? 500);
let iv = JSON.parse(localStorage.getItem("sb_iv") || "[]");
let oc = +(localStorage.getItem("sb_oc") || 0);
let sc = 0, sp = 0, wi = null;

function sv() {
  localStorage.setItem("sb_g", g);
  localStorage.setItem("sb_iv", JSON.stringify(iv));
  localStorage.setItem("sb_oc", oc);
  document.getElementById("g").textContent = g;
}

function addG() { g += 500; sv(); }

function openProf() {
  document.getElementById("pGold").textContent = g + " G";
  document.getElementById("pCases").textContent = oc;
  document.getElementById("pSkins").textContent = iv.length;
  document.getElementById("pInv").innerHTML = iv.length
    ? iv.map((x, k) => '<div class="item ' + x.r + '">' + x.c + ' ' + x.n + '<button class="sbtn" onclick="sell(' + k + ');openProf()">Продать ' + x.p + ' G</button></div>').join("")
    : '<div style="grid-column:span 2;text-align:center;color:#64748b;padding:15px">Пока пусто</div>';
  document.getElementById("profMod").style.display = "flex";
}

function rnd() {
  document.getElementById("cs").innerHTML = C.map((x, k) => '<div class="card ' + (k == sc ? "act" : "") + '" onclick="sel(' + k + ')"><div style="font-size:26px">' + x.e + '</div>' + x.n + '<div style="color:#fbbf24;margin-top:2px">' + x.p + ' G</div></div>').join("");
  document.getElementById("ob").textContent = "ОТКРЫТЬ ЗА " + C[sc].p + " G";
  document.getElementById("ch").innerHTML = C[sc].i.map(x => {
    let cnt = C[sc].i.filter(z => z.r == x.r).length;
    let pr = ({r2: 53, r3: 30, r4: 15, r5: 2}[x.r] / cnt).toFixed(2);
    return '<div class="item ' + x.r + '" style="display:flex;justify-content:space-between;padding:8px"><span>' + x.c + ' ' + x.n + '</span><span style="color:#fbbf24">' + pr + '%</span></div>';
  }).join("");
  const t = document.getElementById("tr");
  t.style.transition = "none";
  t.style.transform = "translateX(0)";
  t.innerHTML = Array.from({length: 12}, (_, k) => {
    let it = C[sc].i[k % C[sc].i.length];
    return '<div class="slot ' + it.r + '"><div style="font-size:24px">' + it.c + '</div>' + it.n + '</div>';
  }).join("");
}

function sel(k) { if (!sp) { sc = k; rnd(); } }

function pk(a) {
  let r = Math.random() * 100;
  let rar = r < 53 ? "r2" : r < 83 ? "r3" : r < 98 ? "r4" : "r5";
  let pool = a.filter(x => x.r == rar);
  if (!pool.length) pool = a;
  return pool[Math.floor(Math.random() * pool.length)];
}

function spin() {
  if (sp) return;
  let c = C[sc];
  if (g < c.p) return alert("Мало голды! Нажми +");
  g -= c.p; oc++; sv(); sp = 1;
  document.getElementById("ob").disabled = 1;
  const t = document.getElementById("tr");
  t.style.transition = "none";
  t.style.transform = "translateX(0)";
  wi = pk(c.i);
  t.innerHTML = Array.from({length: 36}, (_, k) => {
    let it = k == 28 ? wi : pk(c.i);
    return '<div class="slot ' + it.r + '"><div style="font-size:24px">' + it.c + '</div>' + it.n + '</div>';
  }).join("");
  setTimeout(() => {
    let pos = 28 * 104 + 52 - document.querySelector(".box").offsetWidth / 2 + (Math.random() * 40 - 20);
    t.style.transition = "transform 3.5s cubic-bezier(.1,.8,.15,1)";
    t.style.transform = "translateX(-" + pos + "px)";
  }, 50);
  setTimeout(() => {
    sp = 0;
    document.getElementById("ob").disabled = 0;
    document.getElementById("wi").textContent = wi.c;
    document.getElementById("wn").textContent = wi.n;
    document.getElementById("wp").textContent = wi.p + " G";
    document.getElementById("md").style.display = "flex";
  }, 3700);
}

function cls(s) {
  document.getElementById("md").style.display = "none";
  if (s) g += wi.p; else iv.unshift(wi);
  sv(); riv();
}

function sell(k) { g += iv[k].p; iv.splice(k, 1); sv(); riv(); }

function riv() {
  document.getElementById("cnt").textContent = iv.length;
  document.getElementById("iv").innerHTML = iv.length
    ? iv.map((x, k) => '<div class="item ' + x.r + '">' + x.c + ' ' + x.n + '<button class="sbtn" onclick="sell(' + k + ')">Продать ' + x.p + ' G</button></div>').join("")
    : '<div style="grid-column:span 2;text-align:center;color:#64748b;padding:15px">Пусто</div>';
}

function swTab(t) {
  document.getElementById("tabCases").style.display = t == 0 ? "block" : "none";
  document.getElementById("tabMines").style.display = t == 1 ? "block" : "none";
  document.getElementById("tabUpg").style.display = t == 2 ? "block" : "none";
  document.getElementById("nc").className = "nbtn" + (t == 0 ? " act" : "");
  document.getElementById("nm").className = "nbtn" + (t == 1 ? " act" : "");
  document.getElementById("nu").className = "nbtn" + (t == 2 ? " act" : "");
  if (t == 2) drawUpg();
}

let bet = 50, bCnt = 3, mPlay = 0, mArr = [], mOpen = [], mCoef = 1;

function drawMUI() {
  document.getElementById("bets").innerHTML = [10, 50, 100, 250].map(x => '<div class="chip ' + (bet == x ? "act" : "") + '" onclick="if(!mPlay){bet=' + x + ';drawMUI()}">' + x + ' G</div>').join("");
  document.getElementById("bombs").innerHTML = [3, 5, 10, 15].map(x => '<div class="chip ' + (bCnt == x ? "act" : "") + '" onclick="if(!mPlay){bCnt=' + x + ';drawMUI()}">' + x + ' 💣</div>').join("");
  document.getElementById("mult").textContent = mCoef.toFixed(2) + "x";
  document.getElementById("winEst").textContent = Math.floor(bet * mCoef) + " G";
  document.getElementById("mbtn").textContent = mPlay ? (mOpen.length ? "ЗАБРАТЬ " + Math.floor(bet * mCoef) + " G" : "ВЫБЕРИ ЯЧЕЙКУ") : "ИГРАТЬ (" + bet + " G)";
  document.getElementById("mgrid").innerHTML = Array.from({length: 25}, (_, k) => {
    let o = mOpen.includes(k), b = mArr[k] == 1;
    if (!mPlay && mArr.length) return '<div class="cell ' + (b ? "bomb" : o ? "open" : "") + '">' + (b ? "💣" : o ? "💎" : "") + '</div>';
    return '<div class="cell ' + (o ? "open" : "") + '" onclick="tapCell(' + k + ')">' + (o ? "💎" : "") + '</div>';
  }).join("");
}

function mAction() {
  if (mPlay) {
    if (!mOpen.length) return;
    g += Math.floor(bet * mCoef); sv(); mPlay = 0; drawMUI(); return;
  }
  if (g < bet) return alert("Мало голды! Нажми +");
  g -= bet; sv(); mPlay = 1; mOpen = []; mCoef = 1; mArr = Array(25).fill(0);
  let p = 0;
  while (p < bCnt) { let r = Math.floor(Math.random() * 25); if (!mArr[r]) { mArr[r] = 1; p++; } }
  drawMUI();
}

function tapCell(k) {
  if (!mPlay || mOpen.includes(k)) return;
  if (mArr[k] == 1) { mPlay = 0; drawMUI(); return; }
  mOpen.push(k);
  let rem = 25 - mOpen.length + 1, safe = rem - bCnt;
  mCoef *= (rem / safe) * 0.96;
  drawMUI();
}

let uMyIdx = -1, uTarObj = null, uSpin = 0;
const GOALS = [
  {n:"AKR Worm",r:"r3",p:120,c:"💥"},{n:"Deagle Dragon",r:"r3",p:220,c:"💥"},{n:"M4 Lizard",r:"r4",p:350,c:"🔥"},
  {n:"AWM Genesis",r:"r4",p:750,c:"🎯"},{n:"Scorpion Veil",r:"r5",p:1800,c:"🗡️"},{n:"Butterfly Legacy",r:"r5",p:2400,c:"🗡️"},
  {n:"AWM Sport V2",r:"r5",p:3500,c:"🎯"},{n:"M9 Dragon Glass",r:"r5",p:8800,c:"🗡️"},{n:"Karambit Gold",r:"r5",p:9500,c:"🔪"}
];

function drawUpg() {
  let my = uMyIdx >= 0 ? iv[uMyIdx] : null;
  document.getElementById("uMy").innerHTML = my ? '<div style="font-size:26px">' + my.c + '</div>' + my.n + '<div style="color:#fbbf24">' + my.p + ' G</div>' : "1. Выбери свой скин";
  document.getElementById("uTar").innerHTML = uTarObj ? '<div style="font-size:26px">' + uTarObj.c + '</div>' + uTarObj.n + '<div style="color:#fbbf24">' + uTarObj.p + ' G</div>' : "2. Выбери цель";
  let ch = (my && uTarObj && uTarObj.p > my.p) ? Math.min(80, Math.max(1, +(my.p / uTarObj.p * 90).toFixed(1))) : 0;
  document.getElementById("uCh").textContent = ch + "%";
  document.getElementById("uWheel").style.background = ch ? "conic-gradient(#22c55e 0% " + ch + "%, #ef4444 " + ch + "% 100%)" : "#1f2636";
  document.getElementById("uInv").innerHTML = iv.length
    ? iv.map((x, k) => '<div class="item ' + x.r + '" style="border:' + (k == uMyIdx ? "2px solid #fbbf24" : "") + '" onclick="if(!uSpin){uMyIdx=' + k + ';drawUpg()}">' + x.c + ' ' + x.n + ' (' + x.p + ' G)</div>').join("")
    : '<div style="grid-column:span 2;color:#64748b;text-align:center">Инвентарь пуст</div>';
  document.getElementById("uGoals").innerHTML = GOALS.map((x, k) => '<div class="item ' + x.r + '" style="border:' + (uTarObj && uTarObj.n == x.n ? "2px solid #22c55e" : "") + '" onclick="if(!uSpin){uTarObj=GOALS[' + k + '];drawUpg()}">' + x.c + ' ' + x.n + ' (' + x.p + ' G)</div>').join("");
}

function doUpg() {
  if (uSpin || uMyIdx < 0 || !uTarObj) return;
  let my = iv[uMyIdx];
  if (uTarObj.p <= my.p) return alert("Цель должна быть дороже твоего скина!");
  let ch = Math.min(80, Math.max(1, +(my.p / uTarObj.p * 90).toFixed(1)));
  uSpin = 1;
  document.getElementById("ubtn").disabled = 1;
  let win = Math.random() * 100 <= ch;
  let deg = 1440 + (win ? Math.random() * (ch * 3.6 - 4) + 2 : (ch * 3.6) + Math.random() * ((100 - ch) * 3.6 - 4) + 2);
  let ptr = document.getElementById("uPtr");
  ptr.style.transition = "none";
  ptr.style.transform = "translateX(-50%) rotate(0deg)";
  setTimeout(() => {
    ptr.style.transition = "transform 3.5s cubic-bezier(.1,.8,.15,1)";
    ptr.style.transform = "translateX(-50%) rotate(" + deg + "deg)";
  }, 50);
  setTimeout(() => {
    uSpin = 0;
    document.getElementById("ubtn").disabled = 0;
    iv.splice(uMyIdx, 1);
    if (win) { iv.unshift({...uTarObj}); alert("УСПЕХ! Ты выбил " + uTarObj.n); }
    else { alert("Не повезло! Скин сгорел."); }
    uMyIdx = -1; sv(); riv(); drawUpg();
  }, 3700);
}

sv(); rnd(); riv(); drawMUI();
