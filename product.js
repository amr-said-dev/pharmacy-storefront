const params = new URLSearchParams(window.location.search);
const productId = Number(params.get("id"));

const loading = document.getElementById("loading");
const error = document.getElementById("error");
const details = document.getElementById("product-details");

// قائمة الأدوية الثابتة المتطابقة تماماً مع الصفحة الرئيسية
const medicines = [
    {
        id: 1,
        title: "Panadol Extra (بنادول إكسترا)",
        price: 4.50,
        thumbnail: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&auto=format&fit=crop&q=80",
        description: "بنادول إكسترا فعال لتخفيف الآلام الشديدة مثل الصداع، آلام المفاصل، وآلام الأسنان بسرعة وأمان.",
        rating: 4.8,
        category: "مسكنات وآلام",
        stock: 120
    },
    {
        id: 2,
        title: "Brufen 400mg (بروفين مسكن للآلام)",
        price: 5.20,
        thumbnail: "https://images.unsplash.com/photo-1550572017-edd951b55104?w=400&auto=format&fit=crop&q=80",
        description: "بروفين 400 ملغ مضاد للالتهابات ومسكن قوي للآلام وخافض للحرارة.",
        rating: 4.7,
        category: "مضادات الالتهاب",
        stock: 95
    },
    {
        id: 3,
        title: "Cataflam 50mg (كاتافلام)",
        price: 6.00,
        thumbnail: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=400&auto=format&fit=crop&q=80",
        description: "كاتافلام سريع المفعول لتسكين آلام الأسنان، الصداع، والتقلصات العضلية.",
        rating: 4.9,
        category: "مسكنات سريعة",
        stock: 80
    },
    {
        id: 4,
        title: "Vitamin C 1000mg (فوار فيتامين سي)",
        price: 3.75,
        thumbnail: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?w=400&auto=format&fit=crop&q=80",
        description: "فوار فيتامين سي لتقوية المناعة ومقاومة نزلات البرد والإنفلونزا بنكهة البرتقال المنعشة.",
        rating: 4.6,
        category: "فيتامينات ومقويات",
        stock: 150
    },
    {
        id: 5,
        title: "Omega 3 Fish Oil (أوميجا 3)",
        price: 12.50,
        thumbnail: "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=400&auto=format&fit=crop&q=80",
        description: "كبسولات زيت السمك أوميجا 3 لدعم صحة القلب، الدماغ، والذاكرة.",
        rating: 4.9,
        category: "مكملات غذائية",
        stock: 60
    },
    {
        id: 6,
        title: "Strepsils Honey & Lemon (استرستప్س للحلق)",
        price: 3.00,
        thumbnail: "https://images.unsplash.com/photo-1563178406-4cdc2923acbc?w=400&auto=format&fit=crop&q=80",
        description: "أقراص استحلاب استرستلس بالعسل والليمون لتخفيف آلام الحلق وتهيج التهابات الحنجرة.",
        rating: 4.5,
        category: "علاج نزلات البرد",
        stock: 200
    },
    {
        id: 7,
        title: "Augmentin 1g (أوجمنتين مضاد حيوي)",
        price: 15.00,
        thumbnail: "https://images.unsplash.com/photo-1585435557343-3b092031a831?w=400&auto=format&fit=crop&q=80",
        description: "مضاد حيوي واسع المجال لعلاج التهابات الجهاز التنفسي والعدوى البكتيرية (يُصرف بإشراف طبي).",
        rating: 4.9,
        category: "مضادات حيوية",
        stock: 40
    },
    {
        id: 8,
        title: "Antinal (أنتينال مطهر معوي)",
        price: 2.50,
        thumbnail: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&auto=format&fit=crop&q=80",
        description: "أنتينال مطهر معوي فعال لعلاج الإسهال والعدوى البكتيرية للجهاز الهضمي.",
        rating: 4.7,
        category: "أدوية الجهاز الهضمي",
        stock: 110
    },
    {
        id: 9,
        title: "Concor 5mg (كونكور لعلاج الضغط)",
        price: 8.00,
        thumbnail: "https://images.unsplash.com/photo-1550572017-edd951b55104?w=400&auto=format&fit=crop&q=80",
        description: "كونكور لانتظام ضربات القلب وخفض ضغط الدم المرتفع.",
        rating: 4.8,
        category: "أدوية القلب والضغط",
        stock: 75
    },
    {
        id: 10,
        title: "Panadol Cold & Flu (بنادول نزلات البرد)",
        price: 5.00,
        thumbnail: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?w=400&auto=format&fit=crop&q=80",
        description: "تركيبة متكاملة لتخفيف أعراض نزلات البرد، الاحتقان، الصداع، وارتفاع الحرارة.",
        rating: 4.8,
        category: "علاج نزلات البرد",
        stock: 130
    },
    {
        id: 11,
        title: "Gaviscon Syrup (جافيسكون للحموضة)",
        price: 7.25,
        thumbnail: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=400&auto=format&fit=crop&q=80",
        description: "شراب جافيسكون لتخفيف سريعة لحموضة المعدة وحرقة المريء.",
        rating: 4.9,
        category: "أدوية الجهاز الهضمي",
        stock: 85
    },
    {
        id: 12,
        title: "Panadol Joint (بنادول للمفاصل)",
        price: 6.50,
        thumbnail: "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=400&auto=format&fit=crop&q=80",
        description: "بنادول مخصص لآلام المفاصل المزمنة وخشونة الركبة لتسكين ممتد المفعول.",
        rating: 4.7,
        category: "مسكنات وآلام",
        stock: 90
    }
];

function getProductDetails() {
    try {
        if (!productId) {
            throw new Error("رقم المنتج غير صحيح");
        }

        const product = medicines.find(m => m.id === productId);

        if (!product) {
            throw new Error("المنتج غير موجود");
        }

        const images = [product.thumbnail, product.thumbnail, product.thumbnail];

        document.title = product.title + " | Care Pharmacy";
        loading.textContent = "";

        details.innerHTML = `
            <div class="product-details-layout">

                <div class="gallery">
                    <img
                        id="main-image"
                        class="main-product-image"
                        src="${images[0]}"
                        alt="${product.title}"
                    >

                    <div class="product-gallery">
                        ${images.map((image, index) => `
                            <img
                                src="${image}"
                                alt="صورة ${index + 1}"
                                class="thumbnail-image"
                                data-index="${index}"
                            >
                        `).join("")}
                    </div>
                </div>

                <div class="details-info">
                    <span class="subtitle">تفاصيل المنتج</span>
                    <h1>${product.title}</h1>

                    <p class="price">
                        السعر: $${product.price.toFixed(2)}
                    </p>

                    <p>${product.description}</p>

                    <p>
                        <strong>التقييم:</strong>
                        ⭐ ${product.rating}
                    </p>

                    <p>
                        <strong>التصنيف:</strong>
                        ${product.category}
                    </p>

                    <p>
                        <strong>المتاح في المخزون:</strong>
                        ${product.stock} علبة
                    </p>

                    <a href="index.html#products" class="btn">
                        متابعة تصفح المنتجات
                    </a>
                </div>

            </div>
        `;

        const mainImage = document.getElementById("main-image");
        const thumbnails = document.querySelectorAll(".thumbnail-image");

        thumbnails.forEach(thumbnail => {
            thumbnail.addEventListener("click", () => {
                mainImage.src = images[Number(thumbnail.dataset.index)];
            });
        });

    } catch (err) {
        loading.textContent = "";
        error.textContent = err.message.includes("رقم المنتج")
            ? err.message
            : "تعذر تحميل المنتج. تأكد من الإنترنت أو جرّب منتجًا آخر.";

        console.error(err);
    }
}

getProductDetails();