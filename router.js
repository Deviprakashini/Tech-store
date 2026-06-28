window.addEventListener("hashchange", router);

function router() {

    const page = location.hash || "#home";

    switch (page) {

        case "#home":
        case "#products":
            displayProducts(filteredProducts);
            break;

        case "#cart":

            showCart();

            break;

        default:

            displayProducts(filteredProducts);

    }

}

function showCart() {

    app.innerHTML = "";

    if (cart.length === 0) {
        app.innerHTML = `
            <h2 style="text-align:center;margin-top:50px;">
                🛒 Your Cart is Empty
            </h2>
        `;
        return;
    }

    let total = 0;

    cart.forEach(item => {

        total += item.price;

        app.innerHTML += `
            <div class="card">

                <img src="${item.image}" alt="${item.name}" loading="lazy">

                <div class="card-body">

                    <h3>${item.name}</h3>

                    <p class="price">₹${item.price.toLocaleString()}</p>

                </div>

            </div>
        `;
    });

    app.innerHTML += `
        <div class="cart-summary">

            <h2>🛒 Cart Summary</h2>

            <p><strong>Total Items:</strong> ${cart.length}</p>

            <p><strong>Total Price:</strong> ₹${total.toLocaleString()}</p>

            <button onclick="checkout()">
                Checkout
            </button>

            <button onclick="clearCart()" style="background:red;margin-left:10px;">
                Clear Cart
            </button>

        </div>
    `;
}

router();