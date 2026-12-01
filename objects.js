// חלק ב

// ב1. אובייקט
const book = {
  title: "מבוך הבדולח",
  author: "מיה קינן",
  pages: 320,
  price: 60
};
console.log(`${book.title} - ${book.pages} עמודים`);
book.inStock = true;
book.price = 55;

// ב2. פונקציה שמחזירה HTML
function bookCard(b) {
  return `<div style="border:1px solid #999;border-radius:8px;padding:12px;width:200px">
    <h3>📘 ${b.title}</h3>
    <p>${b.author}</p>
    <p>${b.pages} עמודים</p>
    <p>💰 ${b.price} ש"ח</p>
  </div>`;
}

// ב3. פונקציה שמחזירה אובייקט
function createBook(title, author, pages, price = 50) {
  return { title, author, pages, price };
}
const secondBook = createBook("סוד הגן", "נועה לוי", 210);

function showBooks() {
  document.body.innerHTML = `<div style="display:flex;gap:16px">
    ${bookCard(book)}
    ${bookCard(secondBook)}
  </div>
  <button onclick="giveDiscount()">10% הנחה על הספר הראשון</button>`;
}

// ב4. אובייקט עובר להפניה
function discount(b, percent) {
  b.price = Math.round(b.price * (1 - percent / 100));
}

function giveDiscount() {
  discount(book, 10);
  showBooks();
}

function addOne(n) {
  n = n + 1;
}
let x = 5;
addOne(x);
console.log(x); // 5

// הסבר: מספר מועבר לפונקציה כהעתק, ולכן x לא משתנה.
// באובייקט מועברת הפניה לאותו אובייקט, ולכן שינוי המחיר בפונקציה משנה את הספר עצמו.

showBooks();
