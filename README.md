<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <title>StandBuy Cases</title>
  <script src="https://telegram.org"></script>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, sans-serif; user-select: none; }
    body { background: #0f1218; color: #fff; padding: 15px; padding-bottom: 40px; }
    .header { display: flex; justify-content: space-between; align-items: center; background: #1a1f2b; padding: 12px 16px; border-radius: 12px; margin-bottom: 16px; border: 1px solid #2a3142; }
    .title { font-weight: 800; font-size: 16px; color: #e2e8f0; }
    .balance-box { display: flex; align-items: center; gap: 8px; background: #11151c; padding: 6px 12px; border-radius: 8px; border: 1px solid #f59e0b55; }
    .gold-text { color: #fbbf24; font-weight: 800; font-size: 16px; }
    .add-gold { background: #fbbf24; color: #000; border: none; border-radius: 5px; width: 24px; height: 24px; font-weight: 900; font-size: 16px; }
    .roulette-wrapper { position: relative; width: 100%; height: 110px; background: #161b26; border-radius: 12px; overflow: hidden; border: 2px solid #2a3142; margin-bottom: 16px; }
    .roulette-line { position: absolute; top: 0; bottom: 0; left: 50%; width: 3px; background: #fbbf24; z-index: 10; transform: translateX(-50%); box-shadow: 0 0 10px #fbbf24; }
    .roulette-track { display: flex; height: 100%; align-items: center; }
    .slot-item { min-width: 100px; height: 90px; margin: 0 4px; background: #1f2636; border-radius: 8px; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 6px; text-align: center; border-bottom: 4px solid #fff; flex-shrink: 0; }
    .slot-icon { font-size: 26px; margin-bottom: 4px; }
    .slot-name { font-size: 10px; font-weight: 700; line-height: 1.1; }
    .uncommon { border-color: #60a5fa; background: linear-gradient(180deg, #1f2636 40%, #60a5fa22 100%); }
    .rare { border-color: #3b82f6; background: linear-gradient(180deg, #1f2636 40%, #3b82f633 100%); }
    .epic { border-color: #a855f7; background: linear-gradient(180deg, #1f2636 40%, #a855f733 100%); }
    .legendary { border-color: #ec4899; background: linear-gradient(180deg, #1f2636 40%, #ec489933 100%); }
    .arcane { border-color: #ef4444; background: linear-gradient(180deg, #1f2636 40%, #ef444444 100%); }
    .section-title { font-size: 13px; color: #94a3b8; margin-bottom: 10px; font-weight: 700; text-transform: uppercase; }
    .cases-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-bottom: 16px; }
    .case-card { background: #1a1f2b; border: 2px solid #2a3142; border-radius: 10px; padding: 10px 6px; text-align: center; }
    .case-card.active { border-color: #fbbf24; background: #232938; }
    .case-emoji { font-size: 30px; margin-bottom: 4px; }
    .case-name { font-size: 12px; font-weight: 700; margin-bottom: 4px; }
    .case-price { font-size: 12px; color: #fbbf24; font-weight: 800; }
    .open-btn { width: 100%; padding: 15px; background: linear-gradient(90deg, #f59e0b, #d97706); border: none; border-radius: 12px; color: #000; font-size: 15px; font-weight: 900; text-transform: uppercase; margin-bottom: 20px; }
    .open-btn:disabled { opacity: 0.5; }
    .inv-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; }
    .inv-item { background: #1a1f2b; border-radius: 10px; padding: 10px; display: flex; flex-direction: column; justify-content: space-between; border-left: 4px solid #fff; }
    .inv-top { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; }
    .inv-name { font-size: 12px; font-weight: 700; }
    .sell-btn { width: 100%; padding: 6px; background: #262e3f; border: 1px solid #3b465e; color: #fbbf24; border-radius: 6px; font-size: 11px; font-weight: 700; }
    .empty-inv { color: #64748b; font-size: 13px; text-align: center; grid-column: span 2; padding: 20px; background: #161b26; border-radius: 10px; }
    .modal { display: none; position: fixed; inset: 0; background: #000000cc; z-index: 100; align-items: center; justify-content: center; padding: 20px; }
    .modal-box { background: #1a1f2b; border-radius: 16px; padding: 24px; text-align: center; width: 100%; max-width: 300px; border: 2px solid #fbbf24; }
    .modal-icon { font-size: 50px; margin: 10px 0; }
    .modal-title { font-size: 18px; font-weight: 800; margin-bottom: 6px; }
    .modal-price { color: #fbbf24; font-weight: 700; margin-bottom: 18px; }
    .modal-btns { display: flex; gap: 8px; }
    .m-btn { flex: 1; padding: 10px; border-radius: 8px; border: none; font-weight: 800; }
    .m-keep { background: #3b82f6; color: #fff; }
    .m-sell { background: #fbbf24; color: #000; }
  </style>
</head>
<body>
  <div class="header">
    <div class="title">STANDBUY CASES</div>
    <div class="balance-box">
      <span class="gold-text"><span id="balance">500</span> G</span>
      <button class="add-gold" id="addBtn">+</button>
    </div>
  </div>

  <div class="roulette-wrapper">
    <div class="roulette-line"></div>
    <div class="roulette-track" id="track"></div>
  </div>

  <div class="section-title">Выбери кейс</div>
  <div class="cases-grid" id="casesList"></div>

  <button class="open-btn" id="openBtn">Открыть за 100 G</button>

  <div class="section-title">Твой инвентарь (<span id="invCount">0</span>)</div>
  <div class="inv-grid" id="inventory"></div>

  <div class="modal" id="winModal">
    <div class="modal-box">
      <div style="font-size: 12px; color: #94a3b8; font-weight: 700;">ТЕБЕ ВЫПАЛО:</div>
      <div class="modal-icon" id="winIcon"></div>
      <div class="modal-title" id="winName"></div>
      <div class="modal-price">Цена: <span id="winPrice">0</span> G</div>
      <div class="modal-btns">
        <button class="m-btn m-keep" id="keepBtn">В инвентарь</button>
        <button class="m-btn m-sell" id="sellModalBtn">Продать</button>
      </div>
    </div>
  </div>

<script>
window.onload = function() {
  if (window.Telegram && window.Telegram.WebApp) {
    window.Telegram.WebApp.expand();
  }

  let balance = Number(localStorage.getItem('sb_gold'));
  if (isNaN(balance) || localStorage.getItem('sb_gold') === null) balance = 500;
  let inventory = JSON.parse(localStorage.getItem('sb_inv') || '[]');
  let selectedCase = 0;
  let spinning = false;
  let winItem = null;

  const cases = [
    {
      name: "Fable Case", price: 100, emoji: "📦",
      items: [
        { name: "G22 Starfall", rarity: "uncommon", price: 15, icon: "🔫", chance: 40 },
        { name: "P350 Forest", rarity: "rare", price: 45, icon: "🔫", chance: 30 },
        { name: "AKR Worm", rarity: "epic", price: 120, icon: "💥", chance: 18 },
        { name: "M4 Lizard", rarity: "legendary", price: 350, icon: "🔥", chance: 9 },
        { name: "Butterfly Legacy", rarity: "arcane", price: 2400, icon: "🗡️", chance: 3 }
      ]
    },
    {
      name: "Rival Case", price: 250, emoji: "🧰",
      items: [
        { name: "UMP45 Cyberpunk", rarity: "rare", price: 60, icon: "🔫", chance: 45 },
        { name: "Deagle Red Dragon", rarity: "epic", price: 220, icon: "💥", chance: 30 },
        { name: "AWM Genesis", rarity: "legendary", price: 750, icon: "🎯", chance: 18 },
        { name: "AKR Treasure Hunter", rarity: "arcane", price: 4200, icon: "👑", chance: 5 },
        { name: "Karambit Gold", rarity: "arcane", price: 9500, icon: "🔪", chance: 2 }
      ]
    },
    {
      name: "Empire Case", price: 500, emoji: "👑",
      items: [
        { name: "M16 Triumphant", rarity: "epic", price: 320, icon: "💥", chance: 50 },
        { name: "FN FAL Leather", rarity: "legendary", price: 900, icon: "🔥", chance: 30 },
        { name: "AWM Sport V2", rarity: "arcane", price: 3500, icon: "🎯", chance: 14 },
        { name: "M9 Dragon Glass", rarity: "arcane", price: 8800, icon: "🗡️", chance: 6 }
      ]
    }
  ];

  function save() {
    localStorage.setItem('sb_gold', balance);
    localStorage.setItem('sb_inv', JSON.stringify(inventory));
    document.getElementById('balance').textContent = balance;
  }

  document.getElementById('addBtn').onclick = function() {
    balance += 500;
    save();
  };

  function drawCases() {
    const box = document.getElementById('casesList');
    box.innerHTML = '';
    cases.forEach((c, i) => {
      const div = document.createElement('div');
      div.className = 'case-card' + (i === selectedCase ? ' active' : '');
      div.innerHTML = '<div class="case-emoji">' + c.emoji + '</div><div class="case-name">' + c.name + '</div><div class="case-price">' + c.price + ' G</div>';
      div.onclick = function() {
        if (spinning) return;
        selectedCase = i;
        drawCases();
      };
      box.appendChild(div);
    });
    document.getElementById('openBtn').textContent = 'Открыть за ' + cases[selectedCase].price + ' G';
    resetTrack();
  }

  function resetTrack() {
    const track = document.getElementById('track');
    track.style.transition = 'none';
    track.style.transform = 'translateX(0px)';
    const items = cases[selectedCase].items;
    let html = '';
    for (let i = 0; i < 12; i++) {
      const it = items[i % items.length];
      html += '<div class="slot-item ' + it.rarity + '"><div class="slot-icon">' + it.icon + '</div><div class="slot-name">' + it.name + '</div></div>';
    }
    track.innerHTML = html;
  }

  function pickItem(items) {
    const r = Math.random() * 100;
    let s = 0;
    for (let i = 0; i < items.length; i++) {
      s += items[i].chance;
      if (r <= s) return items[i];
    }
    return items[0];
  }

  document.getElementById('openBtn').onclick = function() {
    if (spinning) return;
    const c = cases[selectedCase];
    if (balance < c.price) {
      alert('Не хватает голды! Нажми + сверху.');
      return;
    }
    balance -= c.price;
    save();
