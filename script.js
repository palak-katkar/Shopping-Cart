// Products
const products = [
    { id: 1, name: "Backpack", price: 899, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500" },
    { id: 2, name: "Headphones", price: 1499, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500" },
    { id: 3, name: "Smart Watch", price: 2199, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500" },
    { id: 4, name: "Sneakers", price: 1799, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500" },
    { id: 5, name: "Sunglasses", price: 699, image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500" },
    { id: 6, name: "Water Bottle", price: 399, image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500" },
    { id: 7, name: "Handbag", price: 1299, image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500" },
    { id: 8, name: "Desk Lamp", price: 799, image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500" }
];

let cart = [];

// Display Products
function displayProducts() {
    const list = document.getElementById("product-list");

    list.innerHTML = products.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}">

            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="price">₹${product.price}</p>
                <button class="add-btn" onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        </div>
    `).join("");
}

// Add Product
function addToCart(id) {
    let item = cart.find(product => product.id === id);

    if (item) {
        item.quantity++;
    } else {
        let product = products.find(product => product.id === id);
        cart.push({ ...product, quantity: 1 });
    }

    updateCart();
}

// Change Quantity
function changeQuantity(id, amount) {
    let item = cart.find(product => product.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        removeFromCart(id);
    } else {
        updateCart();
    }
}

// Remove Product
function removeFromCart(id) {
    cart = cart.filter(product => product.id !== id);
    updateCart();
}

// Update Cart
function updateCart() {
    const cartItems = document.getElementById("cart-items");

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">

                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>₹${item.price}</p>
                </div>

                <div class="quantity">
                    <button onclick="changeQuantity(${item.id}, -1)">−</button>
                    ${item.quantity}
                    <button onclick="changeQuantity(${item.id}, 1)">+</button>
                </div>

                <button class="remove-btn"
                    onclick="removeFromCart(${item.id})">
                    Remove
                </button>
            </div>
        `).join("");
    }

    calculateTotal();
}

// Calculate Total
function calculateTotal() {
    let count = cart.reduce((sum, item) => sum + item.quantity, 0);

    let total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    document.getElementById("cart-count").textContent = count;
    document.getElementById("total-items").textContent = count;
    document.getElementById("total-price").textContent =
        "₹" + total.toLocaleString("en-IN");
}

// Checkout
document.getElementById("checkout").addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Your cart is empty!");
    } else {
        alert("Thank you for shopping with BuyBee!");
    }
});

// Start Application
displayProducts();
updateCart();