
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        category: "electronics",
        price: 1499,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
        description: "Enjoy clear sound and comfortable wireless listening."
    },
    {
        id: 2,
        name: "Smart Watch",
        category: "electronics",
        price: 1999,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
        description: "A stylish smartwatch for your everyday activities."
    },
    {
        id: 3,
        name: "Casual Shoes",
        category: "fashion",
        price: 1299,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
        description: "Comfortable shoes for everyday use."
    },
    {
        id: 4,
        name: "Travel Backpack",
        category: "accessories",
        price: 899,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500",
        description: "A spacious backpack for travel and daily use."
    },
    {
        id: 5,
        name: "Sunglasses",
        category: "fashion",
        price: 699,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500",
        description: "Modern sunglasses with a stylish design."
    },
    {
        id: 6,
        name: "Wrist Watch",
        category: "accessories",
        price: 1599,
        image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500",
        description: "An elegant watch for every occasion."
    }
];

// Display products
function displayProducts(list) {
    const productList = document.getElementById("productList");

    if (!productList) return;

    if (list.length === 0) {
        productList.innerHTML = "<p>No products found.</p>";
        return;
    }

    productList.innerHTML = list.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>₹${product.price}</p>
            <a href="product.html?id=${product.id}">
                View Details
            </a>
        </div>
    `).join("");
}

// Search products
function searchProducts() {
    const searchInput = document.getElementById("searchInput");

    if (!searchInput) return;

    searchInput.addEventListener("input", filterProducts);
}

// Filter products
function filterProducts() {
    const search = document.getElementById("searchInput").value.toLowerCase();
    const category = document.getElementById("categoryFilter").value;

    const filtered = products.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(search);
        const matchesCategory = category === "all" || product.category === category;

        return matchesSearch && matchesCategory;
    });

    displayProducts(filtered);
}

// Product details page
function displayProductDetails() {
    const details = document.getElementById("productDetails");

    if (!details) return;

    const params = new URLSearchParams(window.location.search);
    const id = Number(params.get("id"));

    const product = products.find(item => item.id === id);

    if (!product) {
        details.innerHTML = "<h2>Product not found!</h2>";
        return;
    }

    details.innerHTML = `
        <div class="detail-card">
            <img src="${product.image}" alt="${product.name}">
            <div>
                <h1>${product.name}</h1>
                <h2>₹${product.price}</h2>
                <p>${product.description}</p>
                <p>Category: ${product.category}</p>
                <a href="products.html" class="shop-button">
                    Back to Products
                </a>
            </div>
        </div>
    `;
}

// Initialize application
document.addEventListener("DOMContentLoaded", () => {
    displayProducts(products);
    searchProducts();

    const categoryFilter = document.getElementById("categoryFilter");

    if (categoryFilter) {
        categoryFilter.addEventListener("change", filterProducts);
    }

    displayProductDetails();
});
