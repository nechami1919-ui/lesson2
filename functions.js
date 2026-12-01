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
