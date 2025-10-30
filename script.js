const products = [
  { id: 1, name: "Yoga Mats", price: 15000, img: "https://th.bing.com/th/id/OIP.HN440VGaIZmNUepkE1GH5AHaG-?w=195&h=184&c=7&r=0&o=7&pid=1.7&rm=3" },
  { id: 2, name: "Yoga Leggings", price: 9500, img: "https://th.bing.com/th/id/OIP.aui6nRjpS5G3R6IE0Rk5RQHaHa?w=192&h=192&c=7&r=0&o=7&pid=1.7&rm=3" },
  { id: 3, name: "Yoga Blocks", price: 7000, img: "https://th.bing.com/th/id/OIP.6GYY1wu8DBI0bOYiaOsUKAHaHa?w=184&h=184&c=7&r=0&o=7&pid=1.7&rm=3" },
  { id: 4, name: "Stretch Strap", price: 4500, img: "https://th.bing.com/th/id/OIP.kg53S-WCcG3ZygNXXKU2EwHaHZ?w=196&h=195&c=7&r=0&o=7&pid=1.7&rm=3" },
];

const productContainer = document.getElementById("products-list");
const cartBtn = document.getElementById("cartBtn");
const cartPanel = document.getElementById("cartPanel");
const closeCart = document.getElementById("closeCart");
const cartCount = document.getElementById("cart-count");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const checkoutBtn = document.getElementById("checkoutBtn");
const modal = document.getElementById("checkoutModal");
const closeModal = document.getElementById("closeModal");
const year = document.getElementById("year");
const themeToggle = document.getElementById("themeToggle");
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

// ===== Render Products =====
products.forEach(p => {
  const div = document.createElement("div");
  div.className = "product-card";
  div.innerHTML = `
    <img src="${p.img}" alt="${p.name}">
    <h3>${p.name}</h3>
    <p>₦${p.price.toLocaleString()}</p>
    <button class="btn small" data-id="${p.id}">Add to Cart</button>
  `;
  productContainer.appendChild(div);
});

// ===== Cart Logic =====
let cart = [];

productContainer.addEventListener("click", e => {
  if (e.target.tagName === "BUTTON") {
    const id = parseInt(e.target.dataset.id);
    const item = products.find(p => p.id === id);
    const existing = cart.find(p => p.id === id);
    if (existing) existing.qty++;
    else cart.push({ ...item, qty: 1 });
    updateCart();
  }
});

function updateCart() {
  cartItems.innerHTML = "";
  let total = 0;
  cart.forEach(item => {
    total += item.price * item.qty;
    const div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `
      <span>${item.name} x${item.qty}</span>
      <div>
        <button class="btn tiny" onclick="editQty(${item.id}, -1)">-</button>
        <button class="btn tiny" onclick="editQty(${item.id}, 1)">+</button>
        <button class="btn tiny" onclick="removeItem(${item.id})">x</button>
      </div>
    `;
    cartItems.appendChild(div);
  });
  cartCount.textContent = cart.reduce((sum, i) => sum + i.qty, 0);
  cartTotal.textContent = "₦" + total.toLocaleString();
}

function editQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
  updateCart();
}

function removeItem(id) {
  cart = cart.filter(i => i.id !== id);
  updateCart();
}

// ===== Checkout =====
checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) return alert("Your cart is empty.");
  modal.classList.add("show");
  document.getElementById("checkoutSummary").textContent =
    `You have ${cart.length} item(s) in your cart. This is a mock checkout.`;
});

closeModal.addEventListener("click", () => modal.classList.remove("show"));

document.getElementById("checkoutForm").addEventListener("submit", e => {
  e.preventDefault();
  document.getElementById("checkoutResult").textContent =
    "Your request was sent successfully! Temmy will contact you soon.";
  e.target.reset();
});

// ===== Contact Form Validation =====
document.getElementById("contactForm").addEventListener("submit", e => {
  e.preventDefault();
  const name = e.target.name.value.trim();
  const email = e.target.email.value.trim();
  const message = e.target.message.value.trim();
  const status = document.getElementById("form-status");
  if (!name || !email || !message || !email.includes("@")) {
    status.textContent = "Please fill all fields correctly.";
    status.style.color = "red";
    return;
  }
  status.textContent = "Message sent successfully!";
  status.style.color = "green";
  e.target.reset();
});

// ===== Cart Toggle =====
cartBtn.addEventListener("click", () => cartPanel.classList.toggle("open"));
closeCart.addEventListener("click", () => cartPanel.classList.remove("open"));

// ===== Mobile Menu =====
menuToggle.addEventListener("click", () => nav.classList.toggle("show"));

// ===== Theme Toggle =====
const currentTheme = localStorage.getItem("theme");
if (currentTheme === "dark") document.documentElement.setAttribute("data-theme", "dark");

themeToggle.addEventListener("click", () => {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  document.documentElement.setAttribute("data-theme", isDark ? "light" : "dark");
  localStorage.setItem("theme", isDark ? "light" : "dark");
  themeToggle.textContent = isDark ? "Dark" : "Light";
});

// ===== Footer Year =====
year.textContent = new Date().getFullYear();
