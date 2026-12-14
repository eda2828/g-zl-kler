const products = [
    {
        id: 1,
        name: "Milano Classic Wayfarer",
        category: "gunes",
        categoryLabel: "Güneş Gözlüğü",
        price: 3450,
        color: "#1e293b",
        lensColor: "rgba(15, 23, 42, 0.75)",
        desc: "El yapımı İtalyan asetat çerçeve, polarize UV400 füme cam."
    },
    {
        id: 2,
        name: "Nordic Titanium Round",
        category: "optik",
        categoryLabel: "Optik Çerçeve",
        price: 4200,
        color: "#64748b",
        lensColor: "rgba(224, 242, 254, 0.4)",
        desc: "Sadece 11 gram ağırlığında hipoalerjenik Japon titanyum çerçeve."
    },
    {
        id: 3,
        name: "Digital Shield Pro",
        category: "mavi-isik",
        categoryLabel: "Mavi Işık Korumalı",
        price: 2150,
        color: "#0284c7",
        lensColor: "rgba(56, 189, 248, 0.25)",
        desc: "Ekran başında uzun saatler geçirenler için %95 mavi ışık filtreli."
    },
    {
        id: 4,
        name: "Riviera Aviator Gold",
        category: "gunes",
        categoryLabel: "Güneş Gözlüğü",
        price: 3890,
        color: "#b45309",
        lensColor: "rgba(120, 53, 15, 0.65)",
        desc: "Altın kaplama ince metal gövde ve degrade kahverengi mineral cam."
    },
    {
        id: 5,
        name: "Studio Architect Square",
        category: "optik",
        categoryLabel: "Optik Çerçeve",
        price: 2950,
        color: "#334155",
        lensColor: "rgba(241, 245, 249, 0.5)",
        desc: "Modern köşeli tasarım, yaylı menteşe sistemi ile ekstra konfor."
    },
    {
        id: 6,
        name: "CodeFocus Clear",
        category: "mavi-isik",
        categoryLabel: "Mavi Işık Korumalı",
        price: 1950,
        color: "#475569",
        lensColor: "rgba(186, 230, 253, 0.3)",
        desc: "Şeffaf kristal çerçeve, yansıma önleyici anti-refle kaplama."
    }
];

let cart = [];

const productsGrid = document.getElementById("productsGrid");
const filterBtns = document.querySelectorAll(".filter-btn");
const cartBtn = document.getElementById("cartBtn");
const cartModal = document.getElementById("cartModal");
const closeModal = document.getElementById("closeModal");
const cartItemsEl = document.getElementById("cartItems");
const cartCountEl = document.getElementById("cartCount");
const cartTotalEl = document.getElementById("cartTotal");

function createGlassesSVG(strokeColor, lensColor) {
    return `
        <svg viewBox="0 0 220 90" width="160">
            <rect x="15" y="20" width="75" height="50" rx="14" fill="${lensColor}" stroke="${strokeColor}" stroke-width="6"/>
            <rect x="130" y="20" width="75" height="50" rx="14" fill="${lensColor}" stroke="${strokeColor}" stroke-width="6"/>
            <path d="M90 36 Q110 26 130 36" fill="none" stroke="${strokeColor}" stroke-width="5"/>
            <line x1="4" y1="32" x2="15" y2="32" stroke="${strokeColor}" stroke-width="5"/>
            <line x1="205" y1="32" x2="216" y2="32" stroke="${strokeColor}" stroke-width="5"/>
        </svg>
    `;
}

function renderProducts(filter = "all") {
    const filtered = filter === "all" ? products : products.filter(p => p.category === filter);
    productsGrid.innerHTML = filtered.map(product => `
        <div class="product-card">
            <div>
                <div class="product-visual">
                    ${createGlassesSVG(product.color, product.lensColor)}
                </div>
                <span class="product-tag">${product.categoryLabel}</span>
                <h3>${product.name}</h3>
                <p class="product-desc">${product.desc}</p>
            </div>
            <div class="product-footer">
                <span class="price">${product.price.toLocaleString("tr-TR")} ₺</span>
                <button class="add-btn" onclick="addToCart(${product.id})">Sepete Ekle</button>
            </div>
        </div>
    `).join("");
}

filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        filterBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        renderProducts(btn.dataset.filter);
    });
});

function addToCart(id) {
    const item = products.find(p => p.id === id);
    if (item) {
        cart.push(item);
        updateCartUI();
    }
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

function updateCartUI() {
    cartCountEl.textContent = cart.length;
    if (cart.length === 0) {
        cartItemsEl.innerHTML = '<p class="empty-msg">Sepetiniz şu an boş.</p>';
        cartTotalEl.textContent = "0 ₺";
        return;
    }

    let total = 0;
    cartItemsEl.innerHTML = cart.map((item, idx) => {
        total += item.price;
        return `
            <div class="cart-item">
                <div>
                    <strong>${item.name}</strong><br>
                    <small>${item.price.toLocaleString("tr-TR")} ₺</small>
                </div>
                <button class="remove-item" onclick="removeFromCart(${idx})">Kaldır</button>
            </div>
        `;
    }).join("");

    cartTotalEl.textContent = `${total.toLocaleString("tr-TR")} ₺`;
}

cartBtn.addEventListener("click", () => cartModal.classList.add("open"));
closeModal.addEventListener("click", () => cartModal.classList.remove("open"));
window.addEventListener("click", (e) => {
    if (e.target === cartModal) cartModal.classList.remove("open");
});

document.getElementById("checkoutBtn").addEventListener("click", () => {
    if (cart.length === 0) return;
    alert("Siparişiniz başarıyla alındı! Teşekkür ederiz.");
    cart = [];
    updateCartUI();
    cartModal.classList.remove("open");
});

document.getElementById("contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    document.getElementById("formFeedback").textContent = "Randevu talebiniz alındı. Uzmanlarımız en kısa sürede dönüş yapacaktır.";
    e.target.reset();
});

renderProducts();
