// AURELINE SHOP ADMIN

let products = JSON.parse(
    localStorage.getItem("aurelineProducts") || "[]"
);

const form = document.getElementById("productForm");
const imageInput = document.getElementById("productImages");
const preview = document.getElementById("imagePreview");

// ŞƏKİLLƏRİ KİÇİLT VƏ HAZIRLA
function compressImage(file) {
    return new Promise((resolve, reject) => {
        const url = URL.createObjectURL(file);
        const img = new Image();

        img.onload = function() {
            const canvas = document.createElement("canvas");

            const maxSize = 1000;
            const scale = Math.min(
                1,
                maxSize / Math.max(img.width, img.height)
            );

            canvas.width = img.width * scale;
            canvas.height = img.height * scale;

            const ctx = canvas.getContext("2d");
            ctx.fillStyle = "#ffffff";
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

            const result = canvas.toDataURL("image/jpeg", 0.72);

            URL.revokeObjectURL(url);
            resolve(result);
        };

        img.onerror = function() {
            URL.revokeObjectURL(url);
            reject(new Error("Şəkil oxunmadı"));
        };

        img.src = url;
    });
}

// ŞƏKİLLƏRƏ BAXIŞ
imageInput.addEventListener("change", function() {
    const files = Array.from(this.files);

    preview.innerHTML = "";

    if (files.length > 10) {
        alert("Maksimum 10 şəkil seçə bilərsən!");
        this.value = "";
        return;
    }

    for (const file of files) {
        if (!file.type.startsWith("image/")) {
            alert("Yalnız şəkil seçə bilərsən!");
            this.value = "";
            preview.innerHTML = "";
            return;
        }

        if (file.size > 10 * 1024 * 1024) {
            alert("Bir şəkil maksimum 10 MB ola bilər!");
            this.value = "";
            preview.innerHTML = "";
            return;
        }
    }

    files.forEach(file => {
        const reader = new FileReader();

        reader.onload = function(e) {
            const img = document.createElement("img");
            img.src = e.target.result;
            img.style.width = "100px";
            img.style.height = "100px";
            img.style.objectFit = "cover";
            img.style.borderRadius = "12px";

            preview.appendChild(img);
        };

        reader.readAsDataURL(file);
    });
});

// MƏHSUL ƏLAVƏ ET
form.addEventListener("submit", async function(event) {
    event.preventDefault();

    const files = Array.from(imageInput.files);

    if (files.length === 0) {
        alert("Ən azı bir şəkil seç!");
        return;
    }

    if (files.length > 10) {
        alert("Maksimum 10 şəkil seçə bilərsən!");
        return;
    }

    const submitButton = form.querySelector(
        'button[type="submit"]'
    );

    submitButton.disabled = true;
    submitButton.textContent = "Şəkillər hazırlanır...";

    try {
        const images = await Promise.all(
            files.map(file => compressImage(file))
        );

        const product = {
            id: Date.now(),

            name: document.getElementById("productName").value,
            price: Number(document.getElementById("productPrice").value),
            category: document.getElementById("productCategory").value,

            // BÜTÜN ŞƏKİLLƏR
            images: images,

            // KÖHNƏ MAĞAZA KODU ÜÇÜN İLK ŞƏKİL
            image: images[0],

            size: document.getElementById("productSize").value,
            color: document.getElementById("productColor").value,
            age: document.getElementById("productAge").value,
            gender: document.getElementById("productGender").value,
            material: document.getElementById("productMaterial").value,
            description: document.getElementById("productDescription").value,
            stock: Number(document.getElementById("productStock").value)
        };

        products.push(product);

        localStorage.setItem(
            "aurelineProducts",
            JSON.stringify(products)
        );

        alert("Məhsul və bütün şəkilləri əlavə edildi! ❤️");

        form.reset();
        preview.innerHTML = "";

        showAdminProducts();
        updateDashboard();

    } catch (error) {
        console.error(error);
        alert("Yaddaş dolmuş ola bilər. Bəzi köhnə şəkilləri sil və yenidən yoxla.");
    }

    submitButton.disabled = false;
    submitButton.textContent = "+ MƏHSUL ƏLAVƏ ET";
});

// MƏHSULLARI GÖSTƏR
function showAdminProducts() {
    const area = document.getElementById("adminProducts");

    area.innerHTML = "";

    products.forEach(product => {
        const item = document.createElement("div");
        item.className = "admin-product";

        const gallery = document.createElement("div");
        gallery.style.display = "flex";
        gallery.style.flexWrap = "wrap";
        gallery.style.gap = "8px";

        const images = product.images || [product.image];

        images.forEach(src => {
            const img = document.createElement("img");
            img.src = src;
            img.style.width = "75px";
            img.style.height = "75px";
            img.style.objectFit = "cover";
            img.style.borderRadius = "10px";
            gallery.appendChild(img);
        });

        const info = document.createElement("div");

        const name = document.createElement("strong");
        name.textContent = product.name;

        const price = document.createElement("p");
        price.textContent = Number(product.price).toFixed(2) + " AZN";

        const category = document.createElement("small");
        category.textContent = product.category;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Sil";

        deleteButton.addEventListener("click", function() {
            products = products.filter(
                p => p.id !== product.id
            );

            localStorage.setItem(
                "aurelineProducts",
                JSON.stringify(products)
            );

            showAdminProducts();
            updateDashboard();
        });

        info.append(name, price, category, deleteButton);
        item.append(gallery, info);
        area.appendChild(item);
    });
}

// SİFARİŞLƏRİ GÖSTƏR
function showAdminOrders() {
    const area = document.getElementById("adminOrders");

    const orders = JSON.parse(
        localStorage.getItem("aurelineOrders") || "[]"
    );

    area.innerHTML = "";

    if (orders.length === 0) {
        area.innerHTML = "<p>Hələ sifariş yoxdur 📦</p>";
        return;
    }

    orders.forEach((order, index) => {
        const item = document.createElement("div");
        item.className = "admin-product";

        const info = document.createElement("div");

        const name = document.createElement("h3");
        name.textContent = order.name;

        const price = document.createElement("p");
        price.textContent =
            Number(order.price).toFixed(2) + " AZN";

        const quantity = document.createElement("p");
        quantity.textContent =
            "Miqdar: " + (order.quantity || 1);

        const date = document.createElement("p");
        date.textContent = "Tarix: " + (order.date || "—");

        const select = document.createElement("select");

        [
            "Hazırlanır",
            "Təsdiqləndi",
            "Kuryerə verildi",
            "Çatdırıldı"
        ].forEach(status => {
            const option = document.createElement("option");
            option.value = status;
            option.textContent = status;
            select.appendChild(option);
        });

        select.value = order.status || "Hazırlanır";

        select.addEventListener("change", function() {
            orders[index].status = select.value;

            localStorage.setItem(
                "aurelineOrders",
                JSON.stringify(orders)
            );

            alert("Sifariş statusu dəyişdirildi ❤️");
        });

        info.append(name, price, quantity, date, select);
        item.appendChild(info);
        area.appendChild(item);
    });
}

// ADMIN STATİSTİKASI
function updateDashboard() {
    const savedProducts = JSON.parse(
        localStorage.getItem("aurelineProducts") || "[]"
    );

    const savedOrders = JSON.parse(
        localStorage.getItem("aurelineOrders") || "[]"
    );

    document.getElementById("totalProducts").textContent =
        savedProducts.length;

    document.getElementById("totalOrders").textContent =
        savedOrders.length;

    const totalSales = savedOrders.reduce((sum, order) => {
        return sum + Number(order.price) * (order.quantity || 1);
    }, 0);

    document.getElementById("totalSales").textContent =
        totalSales.toFixed(2) + " AZN";
}

// MÜŞTƏRİLƏRİ GÖSTƏR
function showAdminCustomers() {
    const area = document.getElementById("adminCustomers");

    const savedCustomer = JSON.parse(
        localStorage.getItem("aurelineProfile") || "null"
    );

    const customers = savedCustomer ? [savedCustomer] : [];

    area.innerHTML = "";

    if (customers.length === 0) {
        area.innerHTML = "<p>Hələ müştəri yoxdur.</p>";
        return;
    }

    customers.forEach(customer => {
        const item = document.createElement("div");
        item.className = "admin-product";

        const name = document.createElement("h3");
        name.textContent = customer.name || "";

        const email = document.createElement("p");
        email.textContent = customer.email || "";

        const phone = document.createElement("p");
        phone.textContent = customer.phone || "";

        item.append(name, email, phone);
        area.appendChild(item);
    });
}

// BAŞLANĞIC
showAdminProducts();
showAdminOrders();
showAdminCustomers();
updateDashboard();