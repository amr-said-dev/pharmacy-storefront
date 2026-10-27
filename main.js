const container = document.getElementById("product-container");
const loading = document.getElementById("loading");
const error = document.getElementById("error");

// قائمة أدوية وعلاجات جاهزة بصور حقيقية ومضمونة (من Unsplash ومصادر طبية)
const medicines = [
    {
        id: 1,
        title: "Panadol Extra (بنادول إكسترا)",
        price: 4.50,
        thumbnail: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&auto=format&fit=crop&q=80"
    },
    {
        id: 2,
        title: "Brufen 400mg (بروفين مسكن للآلام)",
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
        title: "Strepsils Honey & Lemon (استرستప్س للحلق)",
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
        title: "Antinal (أنينال مطهر معوي)",
        price: 2.50,
        thumbnail: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&auto=format&fit=crop&q=80"
    },
    {
        id: 9,
        title: "Concor 5mg (كونكور لعلاج الضغط)",
        price: 8.00,
        thumbnail: "https://images.unsplash.com/photo-1550572017-edd951b55104?w=400&auto=format&fit=crop&q=80"
    },
    {
        id: 10,
        title: "Panadol Cold & Flu (بنادول نزلات البرد)",
        price: 5.00,
        thumbnail: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?w=400&auto=format&fit=crop&q=80"
    },
    {
        id: 11,
        title: "Gaviscon Syrup (جافيسكون للحموضة)",
        price: 7.25,
        thumbnail: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=400&auto=format&fit=crop&q=80"
    },
    {
        id: 12,
        title: "Panadol Joint (بنادول للمفاصل)",
        price: 6.50,
        thumbnail: "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=400&auto=format&fit=crop&q=80"
    }
];

function getProducts() {
    try {
        loading.textContent = "";
        error.textContent = "";

        const products = medicines;

        if (products.length === 0) {
            error.textContent = "No products available.";
            return;
        }

        container.innerHTML = products.map(product => `
            <a href="product.html?id=${product.id}" class="product-card">
                <img
                    src="${product.thumbnail}"
                    alt="${product.title}"
                    loading="lazy"
                >

                <div class="product-info">
                    <h3>${product.title}</h3>
                    <p class="price">$${product.price.toFixed(2)}</p>
                    <span class="details-btn">View Details →</span>
                </div>
            </a>
        `).join("");

    } catch (err) {
        loading.textContent = "";
        error.textContent = "Failed to load products. Please check your internet connection.";
        console.error(err);
    }
}

getProducts();