// Câu 1
function Product(id, name, price, quantity, category, isAvailable) {
  this.id = id;
  this.name = name;
  this.price = price;
  this.quantity = quantity;
  this.category = category;
  this.isAvailable = isAvailable;
}

// Câu 2
const products = [
  new Product(1, "iPhone 15 Pro Max", 35000000, 5, "Phone", true),
  new Product(2, "Samsung Galaxy S24", 28000000, 0, "Phone", true),
  new Product(3, "MacBook Air M2", 32000000, 3, "Laptop", true),
  new Product(4, "AirPods Pro", 6500000, 10, "Accessories", true),
  new Product(5, "Apple Watch S9", 12000000, 2, "Accessories", false),
  new Product(6, "Asus Gaming", 40000000, 1, "Laptop", true)
];

// Câu 3
const nameAndPrice = products.map(p => ({
  name: p.name,
  price: p.price
}));
console.log("Câu 3:", nameAndPrice);

// Câu 4
const inStock = products.filter(p => p.quantity > 0);
console.log("Câu 4:", inStock);

// Câu 5
const hasPriceOver30M = products.some(p => p.price > 30000000);
console.log("Câu 5:", hasPriceOver30M);

// Câu 6
const accessoriesAvailable = products
  .filter(p => p.category === "Accessories")
  .every(p => p.isAvailable);
console.log("Câu 6:", accessoriesAvailable);

// Câu 7
const totalValue = products.reduce(
  (sum, p) => sum + p.price * p.quantity,
  0
);
console.log("Câu 7:", totalValue);

// Câu 8
console.log("Câu 8:");
for (const p of products) {
  console.log(
    `${p.name} - ${p.category} - ${p.isAvailable ? "Đang bán" : "Ngừng bán"}`
  );
}

// Câu 9
console.log("Câu 9:");
for (const key in products[0]) {
  console.log(`${key}: ${products[0][key]}`);
}

// Câu 10
const sellingAndInStock = products
  .filter(p => p.isAvailable && p.quantity > 0)
  .map(p => p.name);

console.log("Câu 10:", sellingAndInStock);