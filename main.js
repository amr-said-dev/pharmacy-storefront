const container = document.getElementById("product-container");
const loading = document.getElementById("loading");
const error = document.getElementById("error");
const searchInput = document.getElementById("search-input");

const cartModal = document.getElementById("cart-modal");
const openCartBtn = document.getElementById("open-cart-btn");
const closeCartBtn = document.getElementById("close-cart-btn");
const cartItemsList = document.getElementById("cart-items-list");
const cartCount = document.getElementById("cart-count");
const cartTotalPrice = document.getElementById("cart-total-price");

// قائمة الأدوية والعلاجات الخاصة بصيدلية إسلام / دكتورة ولاء
const medicines = [
    {
        id: 1,
        title: "Panadol Extra (بنادول إكسترا)",
        price: 4.50,
        thumbnail: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&auto=format&fit=crop&q=80"
    },
    {
        id: 2,
        title: "Brufen 400mg (بروفين مسكن)",
        price: 5.20,
        thumbnail: "https://images.unsplash.com/photo-1550572017-edd951b55104?w=400&auto=format&fit=crop&q=80"
    },
    {
        id: 3,
        title: "Cataflam 50mg (كاتافلام)",
        price: 6.00,
        thumbnail: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=400&auto=format&fit=crop&q=80"
    },
    {
        id: 4,
        title: "Vitamin C 1000mg (فوار فيتامين سي)",
        price: 3.75,
        thumbnail: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?w=400&auto=format&fit=crop&q=80"
    },
    {
        id: 5,
        title: "Omega 3 Fish Oil (أوميجا 3)",
        price: 12.50,
        thumbnail: "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=400&auto=format&fit=crop&q=80"
    },
    {
        id: 6,
        title: "Strepsils Honey (استرستلس للحلق)",
        price: 3.00,
        thumbnail: "https://images.unsplash.com/photo-1563178406-4cdc2923acbc?w=400&auto=format&fit=crop&q=80"
    },
    {
        id: 7,
        title: "Augmentin 1g (أوجمنتين مضاد حيوي)",
        price: 15.00,
        thumbnail: "https://images.unsplash.com/photo-1585435557343-3b092031a831?w=400&auto=format&fit=crop&q=80"
    },
    {
        id: 8,
        title: "Antinal (أنتينال مطهر معوي)",
        price: 2.50,
        thumbnail: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&auto=format&fit=crop&q=80"
    }
];

let cart = [];

function displayProducts(productsToDisplay) {
    if (loading) loading.textContent = "";
    if (error) error.textContent = "";

    if (productsToDisplay.length === 0) {
        container.innerHTML = `<p class="message">No products found matching your search.</p>`;
        return;
    }

    container.innerHTML = productsToDisplay.map(product => `
        <div class="product-card" style="background:white; border-radius:10px; overflow:hidden; box-shadow:0 4px 6px rgba(0,0,0,0.05); display:flex; flex-direction:column; justify-content:space-between; padding:15px;">
            <a href="product.html?id=${product.id}" style="text-decoration:none; color:inherit;">
                <img src="${product.thumbnail}" alt="${product.title}" loading="lazy" style="width:100%; height:160px; object-fit:cover; border-radius:6px;">
                <h3 style="font-size:1rem; margin:10px 0; color:#333;">${product.title}</h3>
            </a>
            <div>
                <p style="color:#00796b; font-weight:bold; margin-bottom:10px;">$${product.price.toFixed(2)}</p>
                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <a href="product.html?id=${product.id}" style="font-size:0.85rem; color:#555; text-decoration:none;">View Details →</a>
                    <button onclick="addToCart(${product.id})" style="background:#00796b; color:white; border:none; padding:5px 10px; border-radius:4px; cursor:pointer; font-size:0.85rem;">Add to Cart</button>
                </div>
            </div>
        </div>
    `).join("");
}

// دالة إضافة المنتج للسلة
function addToCart(id) {
    const product = medicines.find(m => m.id === id);
    if (product) {
        cart.push(product);
        updateCartUI();
        cartModal.style.display = "flex";
    }
}

// دالة إزالة منتج من السلة
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

// تحديث واجهة السلة
function updateCartUI() {
    cartCount.textContent = cart.length;
    
    if (cart.length === 0) {
        cartItemsList.innerHTML = `<li style="text-align:center; color:#777; padding:10px;">Cart is empty</li>`;
        cartTotalPrice.textContent = "0.00";
        return;
    }

    let total = 0;
    cartItemsList.innerHTML = cart.map((item, index) => {
        total += item.price;
        return `
            <li style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; border-bottom:1px solid #eee; padding-bottom:5px;">
                <div>
                    <span style="font-size:0.9rem; font-weight:bold;">${item.title}</span><br>
                    <span style="color:#00796b; font-size:0.85rem;">$${item.price.toFixed(2)}</span>
                </div>
                <button onclick="removeFromCart(${index})" style="background:#ffebee; color:#c62828; border:none; padding:3px 6px; border-radius:3px; cursor:pointer; font-size:0.75rem;">Remove</button>
            </li>
        `;
    }).join("");

    cartTotalPrice.textContent = total.toFixed(2);
}

// تفعيل شريط البحث
if (searchInput) {
    searchInput.addEventListener("input", (e) => {
        const term = e.target.value.toLowerCase().trim();
        const filtered = medicines.filter(m => m.title.toLowerCase().includes(term));
        displayProducts(filtered);
    });
}

// أحداث فتح وإغلاق السلة
if (openCartBtn) openCartBtn.addEventListener("click", () => cartModal.style.display = "flex");
if (closeCartBtn) closeCartBtn.addEventListener("click", () => cartModal.style.display = "none");
window.addEventListener("click", (e) => {
    if (e.target === cartModal) cartModal.style.display = "none";
});

// تشغيل عرض المنتجات عند تحميل الصفحة
displayProducts(medicines);
