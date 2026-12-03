// Deeply Nested E-Commerce Catalog Object:
// atelierCatalog -> categoryKey -> brandKey -> itemKey
var atelierCatalog = {
    couture: {
        categoryTitle: "Unstitched Couture",
        brands: {
            "Alkaram Studio": {
                origin: "Karachi Textile Mill",
                items: {
                    alkaram_velvet: {
                        id: "alkaram_velvet",
                        title: "Emerald Zari Micro-Velvet 3-Piece",
                        price: 8950,
                        tag: "Festive Edit",
                        spec: "Fabric: Micro-Velvet Shirt • Organza Dupatta • Raw Silk Trouser",
                        description: "Rich emerald velvet shirt paired with antique gold tilla embroidery on the neckline and a scalloped organza dupatta.",
                        image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80"
                    },
                    alkaram_jacquard: {
                        id: "alkaram_jacquard",
                        title: "Ivory & Gold Self-Jacquard Suit",
                        price: 6450,
                        tag: "Bestseller",
                        spec: "Fabric: Woven Cotton Jacquard • Chiffon Stole • Dyed Cambric",
                        description: "Breathable woven jacquard suit in warm ivory featuring delicate floral motifs and contrast gold border detailing.",
                        image: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=800&q=80"
                    }
                }
            },
            "Sapphire": {
                origin: "Lahore Design House",
                items: {
                    sapphire_khaddar: {
                        id: "sapphire_khaddar",
                        title: "Rust Printed Khaddar & Shawl Set",
                        price: 5790,
                        tag: "Winter '26",
                        spec: "Fabric: Slub Khaddar • Woven Wool Blend Shawl",
                        description: "Artisanal block-inspired print in terracotta rust completed with a warm geometric woven winter shawl.",
                        image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=80"
                    },
                    sapphire_silk: {
                        id: "sapphire_silk",
                        title: "Midnight Raw Silk Tunic Set",
                        price: 9490,
                        tag: "Signature",
                        spec: "Fabric: Pure Raw Silk • Hand-Embellished Cuffs",
                        description: "Tailored silhouette in deep midnight green with subtle resham threadwork along the sleeves and hem.",
                        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80"
                    }
                }
            }
        }
    },

    accessories: {
        categoryTitle: "Jewelry & Bags",
        brands: {
            "Zaverat Heritage": {
                origin: "Handcrafted Brass & Pearls",
                items: {
                    zaverat_jhumka: {
                        id: "zaverat_jhumka",
                        title: "Noorani Kundan & Pearl Jhumkas",
                        price: 3200,
                        tag: "Handcrafted",
                        spec: "Material: 22k Gold-Plated Brass • Freshwater Seed Pearls",
                        description: "Lightweight heritage dome jhumkas set with uncut mirror kundan stones and cascading pearl drops.",
                        image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80"
                    },
                    zaverat_choker: {
                        id: "zaverat_choker",
                        title: "Afsaneh Emerald Meenakari Choker",
                        price: 4850,
                        tag: "Limited",
                        spec: "Material: Hand-Painted Enamel • Adjustable Dori Cord",
                        description: "Traditional green and ivory meenakari collar necklace crafted by artisans for festive evenings.",
                        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80"
                    }
                }
            },
            "Nakhsh Studio": {
                origin: "Artisanal Leather & Embroidery",
                items: {
                    nakhsh_potli: {
                        id: "nakhsh_potli",
                        title: "Zardozi Velvet Evening Potli Bag",
                        price: 3950,
                        tag: "New Arrival",
                        spec: "Dimensions: 8 x 7 in • Pearl Wrist Handle • Satin Lining",
                        description: "Plush forest-green velvet drawstring potli embroidered with metallic dabka and braided pearl handle.",
                        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80"
                    }
                }
            }
        }
    },

    living: {
        categoryTitle: "Home & Scent",
        brands: {
            "Khaas Living": {
                origin: "Multan & Hala Craft Collective",
                items: {
                    khaas_throw: {
                        id: "khaas_throw",
                        title: "Hand-Loomed Cotton Tassel Throw",
                        price: 4200,
                        tag: "Artisan Made",
                        spec: "Size: 60 x 80 in • 100% Organic Hand-Spun Cotton",
                        description: "Textured ivory and sage woven throw blanket finished with hand-knotted fringe tassels.",
                        image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80"
                    }
                }
            },
            "Ruh Perfumery": {
                origin: "Botanical Attar House",
                items: {
                    ruh_attar: {
                        id: "ruh_attar",
                        title: "Sandalwood & White Oud Extrait (30ml)",
                        price: 3650,
                        tag: "Alcohol-Free",
                        spec: "Notes: Mysore Sandalwood • White Oud • Warm Amber",
                        description: "Long-lasting concentrated botanical perfume oil presented in a faceted vintage glass flacon.",
                        image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=800&q=80"
                    }
                }
            }
        }
    }
};

// State
var activeCategory = "all";
var activeBrand = "all";
var searchQuery = "";
var cart = [];

// Populate Brand Dropdown from Nested Object
function populateBrandDropdown() {
    var menu = document.getElementById("brand-dropdown-menu");
    menu.innerHTML = '<li><a class="dropdown-item" href="#" onclick="filterByBrand(\'all\'); return false;">All Brands</a></li><li><hr class="dropdown-divider"></li>';

    for (var catKey in atelierCatalog) {
        var brandsObj = atelierCatalog[catKey].brands;
        for (var brandName in brandsObj) {
            var li = document.createElement("li");
            li.innerHTML = '<a class="dropdown-item" href="#" onclick="filterByBrand(\'' + brandName + '\'); return false;">' + brandName + '</a>';
            menu.appendChild(li);
        }
    }
}

// Update Breadcrumb Trail
function updateBreadcrumb() {
    var trail = document.getElementById("breadcrumb-trail");
    var html = '<li class="breadcrumb-item"><a href="#" onclick="resetFilters(); return false;">Home</a></li>';

    if (activeCategory !== "all" && atelierCatalog[activeCategory]) {
        html += '<li class="breadcrumb-item active">' + atelierCatalog[activeCategory].categoryTitle + '</li>';
    } else if (activeBrand !== "all") {
        html += '<li class="breadcrumb-item active">' + activeBrand + '</li>';
    } else {
        html += '<li class="breadcrumb-item active">All Collections</li>';
    }

    trail.innerHTML = html;

    var clearBtn = document.getElementById("clear-filter-btn");
    if (activeCategory !== "all" || activeBrand !== "all" || searchQuery !== "") {
        clearBtn.classList.remove("d-none");
    } else {
        clearBtn.classList.add("d-none");
    }
}

// Render Products by Traversing the Nested Object
function renderProducts() {
    var container = document.getElementById("productsContainer");
    container.innerHTML = "";
    var visibleCount = 0;

    for (var catKey in atelierCatalog) {
        if (activeCategory !== "all" && activeCategory !== catKey) {
            continue;
        }

        var categoryObj = atelierCatalog[catKey];
        var brandsObj = categoryObj.brands;

        for (var brandName in brandsObj) {
            if (activeBrand !== "all" && activeBrand !== brandName) {
                continue;
            }

            var itemsObj = brandsObj[brandName].items;

            for (var itemKey in itemsObj) {
                var product = itemsObj[itemKey];

                // Search filter check
                if (searchQuery !== "") {
                    var hay = (product.title + " " + brandName + " " + categoryObj.categoryTitle).toLowerCase();
                    if (hay.indexOf(searchQuery) === -1) {
                        continue;
                    }
                }

                visibleCount++;

                var col = document.createElement("div");
                col.className = "col";

                col.innerHTML =
                    '<div class="product-card">' +
                        // Brand Name Banner at Top of Card Box
                        '<div class="card-brand-header">' +
                            '<span>' + brandName + '</span>' +
                            '<span class="cat-chip">' + categoryObj.categoryTitle + '</span>' +
                        '</div>' +

                        '<div class="card-img-wrap" onclick="openQuickView(\'' + catKey + '\', \'' + brandName + '\', \'' + itemKey + '\')">' +
                            '<img src="' + product.image + '" alt="' + product.title + '">' +
                            '<span class="badge-tag">' + product.tag + '</span>' +
                        '</div>' +

                        '<div class="product-body">' +
                            '<h5 class="product-title">' + product.title + '</h5>' +
                            '<p class="product-desc">' + product.description + '</p>' +
                            '<div class="product-meta">' + product.spec + '</div>' +
                            '<div class="d-flex justify-content-between align-items-center mt-auto">' +
                                '<span class="price-text">Rs. ' + product.price.toLocaleString() + '</span>' +
                                '<div class="d-flex gap-2">' +
                                    '<button type="button" class="btn btn-outline-emerald" onclick="openQuickView(\'' + catKey + '\', \'' + brandName + '\', \'' + itemKey + '\')">Details</button>' +
                                    '<button type="button" class="btn btn-emerald" onclick="addToCart(\'' + catKey + '\', \'' + brandName + '\', \'' + itemKey + '\')">Add to Bag</button>' +
                                '</div>' +
                            '</div>' +
                        '</div>' +
                    '</div>';

                container.appendChild(col);
            }
        }
    }

    document.getElementById("result-counter").innerText = visibleCount + (visibleCount === 1 ? " Piece" : " Pieces");

    if (visibleCount === 0) {
        container.innerHTML =
            '<div class="col-12 text-center py-5">' +
                '<h5>No matching pieces found</h5>' +
                '<p class="text-muted">Try clearing your search or switching collections.</p>' +
                '<button type="button" class="btn btn-emerald" onclick="resetFilters()">View All Pieces</button>' +
            '</div>';
    }

    updateBreadcrumb();
}

function filterByCategory(catKey, linkEl) {
    activeCategory = catKey;
    activeBrand = "all";

    var links = document.querySelectorAll(".atelier-nav .nav-link");
    for (var i = 0; i < links.length; i++) {
        links[i].classList.remove("active");
    }
    if (linkEl) {
        linkEl.classList.add("active");
    }

    renderProducts();
}

function filterByBrand(brandName) {
    activeBrand = brandName;
    activeCategory = "all";
    renderProducts();
}

function handleSearch() {
    searchQuery = document.getElementById("search-input").value.trim().toLowerCase();
    renderProducts();
}

function resetFilters() {
    activeCategory = "all";
    activeBrand = "all";
    searchQuery = "";
    document.getElementById("search-input").value = "";
    renderProducts();
}

// Quick View Modal Lookup from Nested Object
function openQuickView(catKey, brandName, itemKey) {
    var categoryObj = atelierCatalog[catKey];
    var product = categoryObj.brands[brandName].items[itemKey];

    document.getElementById("modal-brand-tag").innerText = brandName;
    document.getElementById("modal-product-title").innerText = product.title;
    document.getElementById("modal-category-label").innerText = categoryObj.categoryTitle + " • " + categoryObj.brands[brandName].origin;
    document.getElementById("modal-product-desc").innerText = product.description;
    document.getElementById("modal-product-specs").innerText = product.spec;
    document.getElementById("modal-product-price").innerText = "Rs. " + product.price.toLocaleString();
    document.getElementById("modal-product-img").src = product.image;

    var modalAddBtn = document.getElementById("modal-add-btn");
    modalAddBtn.onclick = function () {
        addToCart(catKey, brandName, itemKey);
    };

    var modal = new bootstrap.Modal(document.getElementById("productModal"));
    modal.show();
}

// Shopping Bag Logic
function addToCart(catKey, brandName, itemKey) {
    var product = atelierCatalog[catKey].brands[brandName].items[itemKey];

    var found = false;
    for (var i = 0; i < cart.length; i++) {
        if (cart[i].id === product.id) {
            cart[i].qty += 1;
            found = true;
            break;
        }
    }

    if (!found) {
        cart.push({
            id: product.id,
            brand: brandName,
            title: product.title,
            price: product.price,
            image: product.image,
            qty: 1
        });
    }

    document.getElementById("checkout-msg").innerText = "";
    renderCart();
}

function changeQty(index, delta) {
    cart[index].qty += delta;
    if (cart[index].qty <= 0) {
        cart.splice(index, 1);
    }
    renderCart();
}

function renderCart() {
    var listEl = document.getElementById("cart-items-list");
    var countEl = document.getElementById("cart-count");
    listEl.innerHTML = "";

    var totalQty = 0;
    var subtotal = 0;

    for (var i = 0; i < cart.length; i++) {
        var entry = cart[i];
        totalQty += entry.qty;
        subtotal += entry.price * entry.qty;

        var row = document.createElement("div");
        row.className = "cart-row d-flex justify-content-between align-items-center gap-2";
        row.innerHTML =
            '<div>' +
                '<small class="text-uppercase fw-bold text-emerald d-block">' + entry.brand + '</small>' +
                '<strong class="d-block small">' + entry.title + '</strong>' +
                '<span class="text-muted small">Rs. ' + (entry.price * entry.qty).toLocaleString() + '</span>' +
            '</div>' +
            '<div class="d-flex align-items-center gap-1">' +
                '<button type="button" class="btn btn-sm btn-outline-secondary" onclick="changeQty(' + i + ', -1)">-</button>' +
                '<span class="px-2 fw-bold">' + entry.qty + '</span>' +
                '<button type="button" class="btn btn-sm btn-outline-secondary" onclick="changeQty(' + i + ', 1)">+</button>' +
            '</div>';
        listEl.appendChild(row);
    }

    countEl.innerText = totalQty;

    if (cart.length === 0) {
        listEl.innerHTML = '<p class="text-muted text-center py-4">Your shopping bag is currently empty.</p>';
        document.getElementById("cart-subtotal").innerText = "Rs. 0";
        document.getElementById("cart-shipping").innerText = "Rs. 0";
        document.getElementById("cart-total").innerText = "Rs. 0";
        return;
    }

    var shipping = subtotal >= 5000 ? 0 : 250;
    document.getElementById("cart-subtotal").innerText = "Rs. " + subtotal.toLocaleString();
    document.getElementById("cart-shipping").innerText = shipping === 0 ? "FREE" : "Rs. " + shipping;
    document.getElementById("cart-total").innerText = "Rs. " + (subtotal + shipping).toLocaleString();
}

function checkoutOrder() {
    if (cart.length === 0) {
        document.getElementById("checkout-msg").innerText = "Please add at least one piece to your bag first.";
        return;
    }
    cart = [];
    renderCart();
    document.getElementById("checkout-msg").innerText = "Thank you! Your order has been confirmed.";
}

// Initialize Page
populateBrandDropdown();
renderProducts();
renderCart();