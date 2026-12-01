// חלק ד - הגינה שלי
let plant;
let log;
let day;

// ד1. הצמח והכרטיס
function createPlant(choice) {
  if (choice === 1) {
    return { name: "חמניה", emoji: "🌻", height: 0, goal: 100, health: 120, maxHealth: 120, power: 10, fertilizer: 2 };
  }
  if (choice === 2) {
    return { name: "עגבנייה", emoji: "🍅", height: 0, goal: 100, health: 90, maxHealth: 90, power: 14, fertilizer: 2 };
  }
  return { name: "גזר", emoji: "🥕", height: 0, goal: 100, health: 100, maxHealth: 100, power: 12, fertilizer: 2 };
}

function progressBar(value, max, color) {
  const percent = Math.round(Math.min(value, max) / max * 100);
  return `<div style="background:#ddd;border-radius:8px;height:16px;width:200px;margin:6px auto">
    <div style="background:${color};width:${percent}%;height:16px;border-radius:8px"></div>
  </div>`;
}

// אתגר: הצמח משתנה לפי הגובה
function plantEmoji(p) {
  if (p.height < 33) return "🌱";
  if (p.height < 66) return "🌿";
  return p.emoji;
}

function plantCard(p) {
  return `<div style="border:1px solid #999;border-radius:12px;padding:12px;width:240px;margin:auto">
    <div style="font-size:64px">${plantEmoji(p)}</div>
    <h3>${p.name}</h3>
    <div>📏 ${p.height} / ${p.goal} ס״מ</div>
    ${progressBar(p.height, p.goal, "green")}
    <div>💚 ${p.health} / ${p.maxHealth}</div>
    ${progressBar(p.health, p.maxHealth, "orange")}
  </div>`;
}

// ד2. הטיפולים והבעיות
const roll = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

function grow(p, amount) {
  const before = p.height;
  p.height = Math.min(p.height + amount, p.goal);
  return p.height - before;
}

function water(p) {
  const added = grow(p, roll(p.power - 3, p.power + 3));
  return `💧 ${p.name}: השקיה, הצמח גבה ב-${added} ס״מ`;
}

function sun(p) {
  if (Math.random() < 0.3) {
    return `☁️ ${p.name}: ענן הסתיר את השמש, אין צמיחה`;
  }
  const added = grow(p, roll(p.power + 5, p.power * 2));
  return `☀️ ${p.name}: יום שמשי, הצמח גבה ב-${added} ס״מ!`;
}

function fertilize(p, amount = 30) {
  if (p.fertilizer === 0) {
    return "🧪 נגמר הדשן";
  }
  p.fertilizer = Math.max(p.fertilizer - 1, 0);
  const before = p.health;
  p.health = Math.min(p.health + amount, p.maxHealth);
  return `🧪 ${p.name}: דשן, הבריאות עלתה ב-${p.health - before}`;
}

function heatWave(p) {
  const damage = roll(10, 18);
  p.health = Math.max(p.health - damage, 0);
  return `🔥 גל חום: ירדו ${damage} נקודות בריאות`;
}

function caterpillars(p) {
  const damage = roll(12, 22);
  p.health = Math.max(p.health - damage, 0);
  return `🐛 זחלים אכלו מהעלים: ${damage} נקודות בריאות`;
}

// ד3. היום הבא
function nextDay(careAction) {
  if (getResult()) return;
  log = careAction(plant);
  if (plant.height < plant.goal) {
    const problem = Math.random() < 0.7 ? caterpillars : heatWave;
    log = log + "<br>" + problem(plant);
  }
  day++;
  render();
}

// ד4. סוף המשחק
function getResult() {
  if (plant.height >= plant.goal) return "grown";
  if (plant.health <= 0) return "wilted";
  return null;
}

function render() {
  const result = getResult();
  let title = `יום ${day}`;
  let controls = `<button onclick="nextDay(water)">💧 השקיה</button>
    <button onclick="nextDay(sun)">☀️ שמש</button>
    <button onclick="nextDay(fertilize)">🧪 דשן (${plant.fertilizer})</button>`;
  if (result) {
    title = result === "grown" ? "🌻 הצמח גדל! כל הכבוד" : "🥀 הצמח נבל";
    controls = `<button onclick="startGame()">🔄 משחק חדש</button>`;
  }
  document.body.innerHTML = `<div style="text-align:center;font-family:Arial">
    <h2>${title}</h2>
    ${plantCard(plant)}
    <p style="min-height:50px">${log}</p>
    <div>${controls}</div>
  </div>`;
}

function startGame() {
  plant = createPlant(roll(1, 3));
  log = "הצמח נזרע! בחרי איך לטפל בו";
  day = 1;
  render();
}

startGame();
