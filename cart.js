const cartIds = JSON.parse(
    localStorage.getItem("aurelineCart") || "[]"
);

const products = [
    {
        id: 1,
        name: "Elegant Qadın Çantası",
        price: 12.25,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500"
    },
    {
        id: 2,
        name: "Luxury Saat",
        price: 50.00,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    {
        id: 3,
        name: "Qızılı Aksesuar",
        price: 15.57,
        image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=500"
    },
    {
        id: 4,
        name: "Classic Eynək",
        price: 19.90,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500"
    },
    {
        id: 5,
        name: "Elegant Ayaqqabı",
        price: 30.00,
        image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500"
    },
    {
        id: 6,
        name: "Qadın Çantası",
        price: 50.99,
        image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=500"
    }
];

const container = document.getElementById("cart-items");
const totalElement = document.getElementById("total");

let total = 0;

if (cartIds.length === 0) {
    container.innerHTML = "<h3>Səbətiniz boşdur 🛒</h3>";
}

cartIds.forEach(id => {
    const item = products.find(p => p.id === id);

    if (!item) return;

    total += item.price;

    container.innerHTML += `
        <div class="product-card">
            <img src="${item.image}" width="150">
            <h3>${item.name}</h3>
            <p>${item.price.toFixed(2)} AZN</p>
        </div>
    `;
});

totalElement.innerText = "Cəmi: " + total.toFixed(2) + " AZN";