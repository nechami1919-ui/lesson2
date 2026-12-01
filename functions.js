// חלק א

// א1. פונקציה שמחזירה ערך
function square(n) {
  return n * n;
}
console.log(square(5)); // 25

// א2. ערך ברירת מחדל
function greet(name, greeting = "שלום") {
  return `${greeting} ${name}`;
}
console.log(greet("דנה")); // שלום דנה
console.log(greet("דנה", "בוקר טוב")); // בוקר טוב דנה

// א3. callback ופונקציית חץ
const calculate = (a, b, operation) => operation(a, b);
console.log(calculate(6, 3, (x, y) => x + y)); // 9
console.log(calculate(6, 3, (x, y) => x - y)); // 3
console.log(calculate(6, 3, (x, y) => x * y)); // 18
