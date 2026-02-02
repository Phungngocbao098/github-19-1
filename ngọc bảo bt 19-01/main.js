// Câu 1: Khai báo constructor function Product
function Product(id, name, price, quantity, category, isAvailable) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.quantity = quantity;
    this.category = category;
    this.isAvailable = isAvailable;
}

// Câu 2: Khởi tạo mảng products ít nhất 5 sản phẩm, thuộc 2 danh mục
const products = [
    new Product(1, "iPhone 15", 1000, 10, "Electronics", true),
    new Product(2, "Ốp lưng Silicon", 20, 50, "Accessories", true),
    new Product(3, "Macbook M3", 2500, 0, "Electronics", false),
    new Product(4, "Tai nghe Bluetooth", 150, 15, "Accessories", true),
    new Product(5, "Bộ vệ sinh máy", 15, 100, "Accessories", true)
];

// Câu 3: Mảng mới chỉ chứa name và price
console.log("Câu 3:", products.map(p => ({ name: p.name, price: p.price })));

// Câu 4: Lọc sản phẩm còn hàng (quantity > 0)
console.log("Câu 4:", products.filter(p => p.quantity > 0));

// Câu 5: Kiểm tra có sản phẩm nào giá trên 30 không
console.log("Câu 5:", products.some(p => p.price > 30));

// Câu 6: Kiểm tra tất cả sản phẩm "Accessories" có đang được bán không
const allAccAvailable = products
    .filter(p => p.category === "Accessories")
    .every(p => p.isAvailable === true);
console.log("Câu 6:", allAccAvailable);

// Câu 7: Tính tổng giá trị kho hàng (price * quantity)
const totalValue = products.reduce((total, p) => total + (p.price * p.quantity), 0);
console.log("Câu 7: Tổng giá trị kho =", totalValue);

// Câu 8: Duyệt mảng bằng for...of
console.log("Câu 8:");
for (const p of products) {
    console.log(`${p.name} - ${p.category} - ${p.isAvailable ? "Đang bán" : "Ngừng bán"}`);
}

// Câu 9: Dùng for...in in ra tên và giá trị thuộc tính (ví dụ sp 1)
console.log("Câu 9:");
for (const key in products[0]) {
    console.log(`${key}: ${products[0][key]}`);
}

// Câu 10: Tên các sản phẩm đang bán và còn hàng
const names = products.filter(p => p.isAvailable && p.quantity > 0).map(p => p.name);
console.log("Câu 10:", names);
