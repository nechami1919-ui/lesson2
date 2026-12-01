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

function plantCard(p) {
  return `<div style="border:1px solid #999;border-radius:12px;padding:12px;width:240px;margin:auto">
    <div style="font-size:64px">${p.emoji}</div>
    <h3>${p.name}</h3>
    <div>📏 ${p.height} / ${p.goal} ס״מ</div>
    ${progressBar(p.height, p.goal, "green")}
    <div>💚 ${p.health} / ${p.maxHealth}</div>
    ${progressBar(p.health, p.maxHealth, "orange")}
  </div>`;
}

function render() {
  document.body.innerHTML = `<div style="text-align:center;font-family:Arial">
    ${plantCard(plant)}
  </div>`;
}

function startGame() {
  plant = createPlant(Math.floor(Math.random() * 3) + 1);
  log = "הצמח נזרע! בחרי איך לטפל בו";
  day = 1;
  render();
}

startGame();
