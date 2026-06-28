const app = document.getElementById("app");
const search = document.getElementById("search");
const category = document.getElementById("category");
const themeBtn = document.getElementById("themeBtn");
const toast = document.getElementById("toast");

let filteredProducts = [...products];

// Display Products
function displayProducts(productList) {

    app.innerHTML = "";

    if (productList.length === 0) {
        app.innerHTML = "<h2>No Products Found</h2>";
        return;
    }

    productList.forEach(product => {

        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}" loading="lazy">

            <div class="card-body">

                <h3>${product.name}</h3>

                <p>${product.category}</p>

                <p class="price">₹${product.price.toLocaleString()}</p>

                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>

            </div>
        `;

        app.appendChild(card);

    });

}

// Search
search.addEventListener("input", () => {

    const value = search.value.toLowerCase();

    filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(value)
    );

    if (category.value !== "all") {
        filteredProducts = filteredProducts.filter(
            p => p.category === category.value
        );
    }

    displayProducts(filteredProducts);

});

// Category Filter
category.addEventListener("change", () => {

    const selected = category.value;

    filteredProducts = products.filter(product => {

        const searchMatch = product.name
            .toLowerCase()
            .includes(search.value.toLowerCase());

        const categoryMatch =
            selected === "all" || product.category === selected;

        return searchMatch && categoryMatch;

    });

    displayProducts(filteredProducts);

});

// Toast Message
function showToast(message) {

    toast.innerText = message;

    toast.style.display = "block";

    setTimeout(() => {

        toast.style.display = "none";

    }, 2000);

}

// Dark Mode
themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        themeBtn.textContent = "☀️";

    } else {

        themeBtn.textContent = "🌙";

    }

});

// Initial Load
displayProducts(products);