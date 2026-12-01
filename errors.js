// חלק ג - מצאי את השגיאות (מתוקן)
function add(a, b) {
  return a + b; // תיקון 1: היה חסר return
}
console.log("סכום:", add(2, 3));

function greeting(name) {
  return "שלום " + name; // תיקון 2: היה כתוב nam
}
console.log(greeting("דנה"));

const player = { name: "דנה", points: 10 };
function addPoints(p, amount) {
  p.points = p.points + amount;
}
addPoints(player, 1); // תיקון 3: לא נשלח amount, ולכן התקבל NaN
console.log(player.points);

const double = x => x * 2;
console.log(double(4)); // תיקון 4: הודפסה הפונקציה עצמה במקום לקרוא לה

const quantity = "3";
console.log(Number(quantity) + 10); // תיקון 5: מחרוזת + מספר נתן "310"
