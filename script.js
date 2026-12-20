// =====================================
// خيوط الروح - KHYOOT AL ROOH
// =====================================

// بيانات المنتجات التجريبية
const products = [
    {
        id: 1,
        name: "تعليقة حائط مكرمية",
        category: "تعليقات حائط",
        price: 450,
        image: "images/product-1.jpg"
    },
    {
        id: 2,
        name: "حامل نباتات مكرمية",
        category: "ديكورات",
        price: 350,
        image: "images/product-2.jpg"
    },
    {
        id: 3,
        name: "شنطة مكرمية يدوية " ,
        category: "ديكورات",
        price: 550,
        image: "images/product-3.jpg"
    },
    {
        id: 4,
        name: "ديكور مكرمية فاخر",
        category: "إكسسوارات",
        price: 600,
        image: "images/product-4.jpg"
    },
    {
        id: 5,
        name: "تعليقة حائط صغيرة",
        category: "تعليقات حائط",
        price: 250,
        image: "images/product-5.jpg"
    },
    {
        id: 6,
        name: "حامل أصيص مكرمية",
        category: "ديكورات",
        price: 300,
        image: "images/product-6.jpg"
    },
    {
        id: 7,
        name: "إكسسوار مكرمية",
        category: "إكسسوارات",
        price: 180,
        image: "images/product-7.jpg"
    },
    {
        id: 8,
        name: "ديكور مفارش فاخر",
        category: "تعليقات حائط",
        price: 700,
        image: "images/product-9.jpg"
    }

];

// عناصر الصفحة
const productsGrid = document.getElementById("productsGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

const cartButton = document.getElementById("cartButton");
const cartDrawer = document.getElementById("cartDrawer");
const closeCart = document.getElementById("closeCart");
const overlay = document.getElementById("overlay");

const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");

const checkoutButton = document.getElementById("checkoutButton");
const checkoutModal = document.getElementById("checkoutModal");
const closeCheckout = document.getElementById("closeCheckout");
const checkoutForm = document.getElementById("checkoutForm");
const checkoutTotal = document.getElementById("checkoutTotal");
const orderMessage = document.getElementById("orderMessage");

const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");

// السلة
let cart = [];

try {
    const savedCart = JSON.parse(localStorage.getItem("khyootCart"));
    if (Array.isArray(savedCart)) {
        cart = savedCart.filter(item =>
            products.some(product =>
                product.id === item.id
            ) &&
            Number.isInteger(item.quantity) &&
            item.quantity > 0 &&
            item.quantity <= 99
        );
    }
} catch {
    cart = [];
}

// تنسيق السعر
function formatPrice(price) {
    return price.toLocaleString("ar-EG") + " ج.م";
}

// عرض المنتجات
function displayProducts(list) {

    productsGrid.innerHTML = "";

    if (list.length === 0) {
        productsGrid.innerHTML =
            '<p class="empty-products">لا توجد منتجات مطابقة لبحثك.</p>';
        return;
    }

    list.forEach(product => {

        const card = document.createElement("article");
        card.className = "product-card";

        card.innerHTML = `
            <div class="product-image">
                <img src="${product.image}"
                     alt="${product.name}"
                     loading="lazy">
            </div>

            <div class="product-info">
                <span class="product-category">
                    ${product.category}
                </span>

                <h3>${product.name}</h3>

                <span class="product-price">
                    ${formatPrice(product.price)}
                </span>

                <button class="add-button" data-id="${product.id}">
                    أضف إلى السلة
                </button>
            </div>
        `;

        productsGrid.appendChild(card);
    });
}

// البحث والفلترة
function filterProducts() {

    const search = searchInput.value.trim().toLowerCase();
    const category = categoryFilter.value;

    const filtered = products.filter(product => {

        const matchesSearch =
            product.name.toLowerCase().includes(search);

        const matchesCategory =
            category === "الكل" ||
            product.category === category;

        return matchesSearch && matchesCategory;
    });

    displayProducts(filtered);
}

searchInput.addEventListener("input", filterProducts);
categoryFilter.addEventListener("change", filterProducts);

// اختيار تصنيف من الصفحة الرئيسية
document.querySelectorAll(".category-card").forEach(button => {

    button.addEventListener("click", () => {

        categoryFilter.value = button.dataset.category;

        filterProducts();

        document.getElementById("products").scrollIntoView({
            behavior: "smooth"
        });
    });

});

// إضافة منتج للسلة
productsGrid.addEventListener("click", event => {

    const button = event.target.closest(".add-button");

    if (!button) return;

    const id = Number(button.dataset.id);

    addToCart(id);
});

function addToCart(id) {

    const product = products.find(item => item.id === id);

    if (!product) return;

    const existing = cart.find(item => item.id === id);

    if (existing) {

        if (existing.quantity >= 99) {
            alert("وصلت للحد الأقصى للكمية.");
            return;
        }

        existing.quantity++;

    } else {

        cart.push({
            id: id,
            quantity: 1
        });

    }

    saveCart();
    renderCart();
    openCart();

}

// حفظ السلة
function saveCart() {
    localStorage.setItem("khyootCart", JSON.stringify(cart));
}

// حساب الإجمالي
function calculateTotal() {

    return cart.reduce((total, item) => {

        const product = products.find(p => p.id === item.id);

        return total + product.price * item.quantity;

    }, 0);

}

// عرض السلة
function renderCart() {

    cartItems.innerHTML = "";

    let totalQuantity = 0;

    cart.forEach(item => {

        const product = products.find(p => p.id === item.id);

        if (!product) return;

        totalQuantity += item.quantity;

        const div = document.createElement("div");

        div.className = "cart-item";

        div.innerHTML = `
            <img src="${product.image}" alt="${product.name}">

            <div class="cart-item-info">

                <h4>${product.name}</h4>

                <p>${formatPrice(product.price * item.quantity)}</p>

                <div class="quantity-controls">

                    <button data-action="increase" data-id="${item.id}">+</button>

                    <span>${item.quantity}</span>

                    <button data-action="decrease" data-id="${item.id}">-</button>

                </div>

            </div>

            <button class="remove-item"
                    data-action="remove"
                    data-id="${item.id}">
                حذف
            </button>
        `;

        cartItems.appendChild(div);

    });

    cartCount.textContent = totalQuantity;

    cartTotal.textContent = formatPrice(calculateTotal());

    checkoutTotal.textContent = formatPrice(calculateTotal());

    if (cart.length === 0) {
        cartItems.innerHTML =
            '<p class="empty-products">سلتك فارغة حالياً.</p>';
    }

    checkoutButton.disabled = cart.length === 0;
    checkoutButton.style.opacity = cart.length === 0 ? ".5" : "1";

}

// تعديل الكميات والحذف
cartItems.addEventListener("click", event => {

    const button = event.target.closest("[data-action]");

    if (!button) return;

    const id = Number(button.dataset.id);
    const action = button.dataset.action;

    const item = cart.find(p => p.id === id);

    if (!item) return;

    if (action === "increase" && item.quantity < 99) {
        item.quantity++;
    }

    if (action === "decrease") {
        item.quantity--;

        if (item.quantity <= 0) {
            cart = cart.filter(p => p.id !== id);
        }
    }

    if (action === "remove") {
        cart = cart.filter(p => p.id !== id);
    }

    saveCart();
    renderCart();

});

// فتح السلة
function openCart() {
    cartDrawer.classList.add("active");
    overlay.classList.add("active");
}

function hideCart() {
    cartDrawer.classList.remove("active");
    overlay.classList.remove("active");
}

cartButton.addEventListener("click", openCart);
closeCart.addEventListener("click", hideCart);
overlay.addEventListener("click", hideCart);

// قائمة الموبايل
menuButton.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});

// فتح صفحة إتمام الطلب
checkoutButton.addEventListener("click", () => {

    if (cart.length === 0) return;

    checkoutTotal.textContent = formatPrice(calculateTotal());

    orderMessage.textContent = "";

    checkoutForm.reset();

    hideCart();

    checkoutModal.classList.add("active");

});

closeCheckout.addEventListener("click", () => {
    checkoutModal.classList.remove("active");
});

checkoutModal.addEventListener("click", event => {
    if (event.target === checkoutModal) {
        checkoutModal.classList.remove("active");
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        checkoutModal.classList.remove("active");
        hideCart();
        navLinks.classList.remove("active");
    }
});

// تأكيد الطلب التجريبي
checkoutForm.addEventListener("submit", event => {

    event.preventDefault();

    if (cart.length === 0) return;

    if (!checkoutForm.reportValidity()) return;

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const address = document.getElementById("customerAddress").value.trim();

    if (name.length < 3 || !/^[0-9+\s()-]{8,20}$/.test(phone) || address.length < 5) {
        orderMessage.textContent = "من فضلك راجع بياناتك وحاول مرة أخرى.";
        return;
    }

    const orderNumber = "KR-" + Date.now().toString().slice(-8);

    // نسخة تجريبية فقط، لا يتم إرسال الطلب لسيرفر
    orderMessage.textContent =
        "تم تسجيل طلب تجريبي بنجاح. رقم الطلب: " + orderNumber +
        ". هذا الطلب لم يتم إرساله للمتجر فعلياً.";

    cart = [];

    saveCart();
    renderCart();

    checkoutForm.reset();

    checkoutButton.disabled = true;

});

// تشغيل المتجر
displayProducts(products);
renderCart();