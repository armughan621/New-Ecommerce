
// Products Data

const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        category: "Electronics",
        price: 2500,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
        id: 2,
        name: "Smart Watch",
        category: "Electronics",
        price: 4500,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    {
        id: 3,
        name: "Men's T-Shirt",
        category: "Fashion",
        price: 1200,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
    },
    {
        id: 4,
        name: "Women's Bag",
        category: "Fashion",
        price: 3000,
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500"
    },
    {
        id: 5,
        name: "Coffee Mug",
        category: "Home",
        price: 800,
        image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=500"
    },
    {
        id: 6,
        name: "Table Lamp",
        category: "Home",
        price: 2200,
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500"
    },
    {
        id: 7,
        name: "Sneakers",
        category: "Fashion",
        price: 5000,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },
    {
        id: 8,
        name: "Bluetooth Speaker",
        category: "Electronics",
        price: 3500,
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500"
    }
];

// Cart Array

let cart = [];

// Get HTML Elements

const productGrid = document.getElementById("productGrid");

const searchInput = document.getElementById("searchInput");

const categoryFilter = document.getElementById("categoryFilter");

const cartCount = document.getElementById("cartCount");


// Display Products

function displayProducts(productList) {

    productGrid.innerHTML = "";

    if (productList.length === 0) {
        productGrid.innerHTML = "<p>No products found.</p>";
        return;
    }

    productList.forEach(function(product) {

        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">

            <h3>${product.name}</h3>

            <p>Rs. ${product.price}</p>

            <button onclick="addToCart(${product.id})">
                Add to Cart
            </button>
        `;

        productGrid.appendChild(card);

    });
}


// Add to Cart Function

function addToCart(productId) {

    const product = products.find(function(item) {
        return item.id === productId;
    });

    if (product) {

        cart.push(product);

        cartCount.textContent = cart.length;

        alert(product.name + " added to cart!");

    }

}


// Search and Category Filter

function filterProducts() {

    const searchValue = searchInput.value.toLowerCase();

    const categoryValue = categoryFilter.value;

    const filteredProducts = products.filter(function(product) {

        const matchesSearch = product.name.toLowerCase().includes(searchValue);

        const matchesCategory =
            categoryValue === "All" ||
            product.category === categoryValue;

        return matchesSearch && matchesCategory;

    });

    displayProducts(filteredProducts);

}


// Event Listeners

searchInput.addEventListener("input", filterProducts);

categoryFilter.addEventListener("change", filterProducts);


// Initial Display

displayProducts(products);
