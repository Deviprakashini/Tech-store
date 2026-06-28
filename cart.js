let cart = loadCart();

updateCartCount();

function addToCart(id) {

    const product = products.find(item => item.id === id);

    cart.push(product);

    saveCart(cart);

    updateCartCount();

    showToast(`${product.name} added to cart!`);

}

function updateCartCount() {

    document.getElementById("cartCount").textContent = cart.length;

}
function clearCart() {

    cart = [];

    saveCart(cart);

    updateCartCount();

    showCart();

    showToast("Cart Cleared!");

}

function checkout() {

    alert("🎉 Thank you for shopping with TechStore!");

    cart = [];

    saveCart(cart);

    updateCartCount();

    location.hash = "#home";

}