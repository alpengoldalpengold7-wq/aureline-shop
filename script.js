// ==========================================
// AURELINE SHOP - MAIN JAVASCRIPT
// ==========================================


// ==========================================
// 1. MƏHSULLAR
// ==========================================

const products = [
    {
        id: 1,
        name: "Elegant Qadın Çantası",
        price: 12.25,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500",
        category: "Çanta"
    },
    {
        id: 2,
        name: "Luxury Saat",
        price: 50.00,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
        category: "Aksesuar"
    },
    {
        id: 3,
        name: "Qızılı Aksesuar",
        price: 15.57,
        image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=500",
        category: "Aksesuar"
    },
    {
        id: 4,
        name: "Classic Eynək",
        price: 19.90,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500",
        category: "Aksesuar"
    },
    {
        id: 5,
        name: "Elegant Ayaqqabı",
        price: 30.00,
        image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500",
        category: "Ayaqqabı"
    },
    {
        id: 6,
        name: "Qadın Çantası",
        price: 50.99,
        image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=500",
        category: "Çanta"
    }
];


// ==========================================
// 2. LOCAL STORAGE
// ==========================================

let adminProducts = JSON.parse(
    localStorage.getItem("aurelineProducts") || "[]"
);

products.push(...adminProducts);

let cart = JSON.parse(
    localStorage.getItem("aurelineCart") || "[]"
);

let favorites = JSON.parse(
    localStorage.getItem("aurelineFavorites") || "[]"
);

localStorage.setItem(
    "aurelineAllProducts",
    JSON.stringify(products)
);


// ==========================================
// 3. ELEMENTLƏR
// ==========================================

const productsArea = document.getElementById("products");
const searchInput = document.querySelector(".search input");

let visibleProducts = products;


// ==========================================
// 4. MƏHSULLARI GÖSTƏR
// ==========================================

function showProducts(items) {

    if (!productsArea) return;

    visibleProducts = items;
    productsArea.innerHTML = "";

    if (items.length === 0) {
        productsArea.innerHTML = "<p>Məhsul tapılmadı.</p>";
        return;
    }

    items.forEach(product => {

        const card = document.createElement("div");
        card.className = "product-card";

        card.innerHTML = `
            <button class="favorite-btn"
                data-id="${product.id}">
                ${favorites.includes(product.id) ? "♥" : "♡"}
            </button>

            <div class="product-info"
                onclick="window.location.href='product.html?id=${product.id}'">

                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>

            </div>

            <p class="price">
                ${Number(product.price).toFixed(2)} AZN
            </p>

            <button class="add-cart" data-id="${product.id}">
                Səbətə əlavə et
            </button>
        `;

        productsArea.appendChild(card);
    });
}


// ==========================================
// 5. SƏBƏT VƏ FAVORİTLƏR
// ==========================================

if (productsArea) {

    productsArea.addEventListener("click", function(event) {

        const cartButton = event.target.closest(".add-cart");
        const favoriteButton = event.target.closest(".favorite-btn");

        // SƏBƏTƏ ƏLAVƏ ET

        if (cartButton) {

            const id = Number(cartButton.dataset.id);

            const product = products.find(item => item.id === id);

            if (!product) return;

            const existing = cart.find(item => item.id === id);

            if (existing) {

                existing.quantity++;

            } else {

                cart.push({
                    id: product.id,
                    name: product.name,
                    price: Number(product.price),
                    image: product.image,
                    quantity: 1
                });

            }

            localStorage.setItem(
                "aurelineCart",
                JSON.stringify(cart)
            );

            alert("Məhsul səbətə əlavə edildi! 🛒");
        }


        // FAVORİTLƏR

        if (favoriteButton) {

            const id = Number(favoriteButton.dataset.id);

            if (favorites.includes(id)) {

                favorites = favorites.filter(item => item !== id);

            } else {

                favorites.push(id);

            }

            localStorage.setItem(
                "aurelineFavorites",
                JSON.stringify(favorites)
            );

            showProducts(visibleProducts);
        }

    });

}


// ==========================================
// 6. AXTARIŞ
// ==========================================

if (searchInput) {

    searchInput.addEventListener("input", function() {

        const value = this.value.toLowerCase();

        const filtered = products.filter(product =>
            product.name.toLowerCase().includes(value)
        );

        showProducts(filtered);

    });

}


// ==========================================
// 7. KATEQORİYALAR
// ==========================================

document.querySelectorAll(".categories button").forEach(button => {

    button.addEventListener("click", function() {

        document.querySelectorAll(".categories button")
            .forEach(btn => btn.classList.remove("active"));

        this.classList.add("active");

        const category = this.textContent.trim();

        if (category === "Hamısı") {

            showProducts(products);

        } else {

            const filtered = products.filter(product => {

                const name = product.name.toLowerCase();
                const cat = product.category.toLowerCase();

                if (category === "Qadın") {
                    return name.includes("qadın") || cat === "qadın";
                }

                if (category === "Kişi") {
                    return name.includes("kişi") || cat === "kişi";
                }

                if (category === "Çanta") {
                    return cat === "çanta" || name.includes("çanta");
                }

                if (category === "Aksesuar") {
                    return cat === "aksesuar" ||
                           name.includes("saat") ||
                           name.includes("eynək");
                }

                if (category === "Gözəllik") {
                    return cat === "gözəllik" ||
                           cat === "kosmetika";
                }

                return false;

            });

            showProducts(filtered);
        }

        if (searchInput) searchInput.value = "";

    });

});


// ==========================================
// 8. AVTOMATİK BANNER
// ==========================================

const banners = [
    {
        title: "DISCOVER YOUR STYLE",
        subtitle: "AURELINE SHOP COLLECTION"
    },
    {
        title: "LUXURY IS A CHOICE",
        subtitle: "NEW COLLECTION"
    },
    {
        title: "YOUR STYLE, YOUR STORY",
        subtitle: "ELEGANCE EVERY DAY"
    }
];

let bannerIndex = 0;

setInterval(() => {

    const title = document.querySelector(".banner h2");
    const subtitle = document.querySelector(".banner p");

    if (!title || !subtitle) return;

    bannerIndex = (bannerIndex + 1) % banners.length;

    title.textContent = banners[bannerIndex].title;
    subtitle.textContent = banners[bannerIndex].subtitle;

}, 3500);


// BANNER DÜYMƏSİ

const bannerButton = document.querySelector(".banner button");

if (bannerButton) {

    bannerButton.addEventListener("click", () => {

        document.querySelector(".section")?.scrollIntoView({
            behavior: "smooth"
        });

    });

}


// ==========================================
// 9. FAVORİT DÜYMƏSİ
// ==========================================

function openFavorites() {

    const favoriteProducts = products.filter(product =>
        favorites.includes(product.id)
    );

    showProducts(favoriteProducts);

    document.querySelector(".section")?.scrollIntoView({
        behavior: "smooth"
    });

}

document.getElementById("favoriteBtn")
    ?.addEventListener("click", openFavorites);


// ==========================================
// 10. SƏBƏT PANELİ
// ==========================================

const cartPanel = document.getElementById("cartPanel");
const cartItemsArea = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");

function renderCart() {

    if (!cartItemsArea || !cartTotal) return;

    cartItemsArea.innerHTML = "";

    if (cart.length === 0) {

        cartItemsArea.innerHTML = "<p>Səbət hələ boşdur ❤️</p>";
        cartTotal.textContent = "0.00 ₼";

        return;
    }

    let total = 0;

    cart.forEach(item => {

        total += Number(item.price) * item.quantity;

        const product = document.createElement("div");

        product.className = "cart-product";

        product.innerHTML = `
            <img src="${item.image}" alt="">
            <div>
                <h4>${item.name}</h4>
                <p>${Number(item.price).toFixed(2)} AZN</p>
                <p>Miqdar: ${item.quantity}</p>

                <button class="remove-cart" data-id="${item.id}">
                    Sil ✕
                </button>
            </div>
        `;

        cartItemsArea.appendChild(product);

    });

    cartTotal.textContent = total.toFixed(2) + " ₼";

}


// SƏBƏTİ AÇ

document.getElementById("cartBtn")
    ?.addEventListener("click", () => {

        renderCart();
        cartPanel?.classList.add("active");

    });


// SƏBƏTİ BAĞLA

document.getElementById("closeCartBtn")
    ?.addEventListener("click", () => {

        cartPanel?.classList.remove("active");

    });


// SƏBƏTDƏN SİL

cartItemsArea?.addEventListener("click", event => {

    const button = event.target.closest(".remove-cart");

    if (!button) return;

    const id = Number(button.dataset.id);

    cart = cart.filter(item => item.id !== id);

    localStorage.setItem(
        "aurelineCart",
        JSON.stringify(cart)
    );

    renderCart();

});


// ==========================================
// 11. MENYU
// ==========================================

const menuBtn = document.getElementById("menuBtn");
const menuPanel = document.getElementById("menuPanel");

menuBtn?.addEventListener("click", () => {

    menuPanel?.classList.toggle("active");

});


// ==========================================
// 12. FOOTER SƏBƏT
// ==========================================

function openCart() {

    window.location.href = "cart.html";

}


// ==========================================
// 13. PREMIUM SİSTEMİ
// ==========================================

const premiumOpen = document.getElementById("premiumOpen");
const premiumModal = document.getElementById("premiumModal");
const premiumClose = document.getElementById("premiumClose");
const premiumJoin = document.getElementById("premiumJoin");
const premiumMessage = document.getElementById("premiumMessage");


// PREMIUM AÇ

premiumOpen?.addEventListener("click", () => {

    premiumModal?.classList.add("active");

});


// PREMIUM BAĞLA

premiumClose?.addEventListener("click", () => {

    premiumModal?.classList.remove("active");

});

premiumModal?.addEventListener("click", event => {

    if (event.target === premiumModal) {

        premiumModal.classList.remove("active");

    }

});


// PREMIUM AKTİVLƏŞDİR
// QEYD: BU TEST REJİMİDİR, REAL ÖDƏNİŞ DEYİL.

premiumJoin?.addEventListener("click", () => {

    const expiresAt = Date.now() + 30 * 24 * 60 * 60 * 1000;

    const premium = {

        active: true,
        price: 4.99,
        expiresAt: expiresAt,
        mode: "test"

    };

    localStorage.setItem(
        "aurelinePremium",
        JSON.stringify(premium)
    );

    if (premiumMessage) {

        premiumMessage.textContent =
            "👑 TEST PREMIUM AKTİV OLDU!";

    }

    updatePremiumProfile();

});


// ==========================================
// 14. PREMIUM PROFİL STATUSU
// ==========================================

function updatePremiumProfile() {

    let premium = JSON.parse(
        localStorage.getItem("aurelinePremium") || "null"
    );

    const status = document.getElementById("vipStatus");
    const expiry = document.getElementById("vipExpiry");

    if (!premium || !premium.active ||
        !premium.expiresAt ||
        premium.expiresAt <= Date.now()) {

        localStorage.removeItem("aurelinePremium");

        if (status) {
            status.textContent = "PREMIUM ÜZVLÜYÜ YOXDUR";
        }

        if (expiry) {
            expiry.textContent = "Üzvlük aktiv deyil";
        }

        return;
    }

    if (status) {
        status.textContent = "👑 PREMIUM AKTİVDİR";
    }

    if (expiry) {

        expiry.textContent =
            "Bitmə tarixi: " +
            new Date(premium.expiresAt).toLocaleDateString("az-AZ");

    }

}


// ==========================================
// 15. SAYT BAŞLADI
// ==========================================

showProducts(products);
updatePremiumProfile();

console.log("AURELINE SHOP hazırdır! ✨");