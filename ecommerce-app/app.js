/*
 * ZAYAH ATELIER — assignment storefront
 * Data hierarchy: allProducts -> department -> category -> brand -> product
 * Product photos and source links point to the respective brand websites.
 * Prices are illustrative catalogue values for this frontend assignment.
 */
"use strict";

const IMAGE_FALLBACK = "https://placehold.co/800x900/f3ece0/134639?text=Product+Image+Unavailable";
const CART_STORAGE_KEY = "zayahAtelierCart_v3";
const FREE_DELIVERY_THRESHOLD = 5000;
const STANDARD_DELIVERY_FEE = 250;

const allProducts = {
  couture: {
    label: "Couture & Apparel",
    categories: {
      unstitched: {
        label: "Unstitched & Festive Wear",
        brands: {
          "ALKARAM STUDIO": {
            alkaram_velvet: {
              id: "alkaram_velvet",
              name: "Green Embroidered Velvet 3-Piece Suit",
              price: 18990,
              tag: "Official Brand Product",
              spec: "Embroidered Velvet Shirt • Viscose Trouser • Velvet Shawl",
              description: "A green embroidered velvet three-piece suit with a matching velvet shawl, listed by Alkaram Studio.",
              src: "https://www.alkaramstudio.com/cdn/shop/files/V2-Green-1_a75dc6d8-3e78-4c8e-bcb9-644e7f1b9e72.jpg?v=1795597875&width=933",
              source: "https://www.alkaramstudio.com/products/rts-shirt-trouser-dupatta-v2-green"
            },
            alkaram_maroon: {
              id: "alkaram_maroon",
              name: "Maroon Embroidered Velvet 3-Piece Suit",
              price: 15490,
              tag: "Official Brand Product",
              spec: "Embroidered Velvet Shirt • Viscose Trouser • Mesuri Net Dupatta",
              description: "An unstitched maroon velvet three-piece suit with an embroidered mesuri net dupatta, listed by Alkaram Studio.",
              src: "https://www.alkaramstudio.com/cdn/shop/files/V10-Maroon-1_d4b1a2bd-2266-4395-8c3e-6d2b38185d7e.jpg?v=1795597896&width=933",
              source: "https://www.alkaramstudio.com/products/rts-shirt-trouser-dupatta-v10-maroon"
            }
          }
        }
      },
      shawls: {
        label: "Shawls & Wraps",
        brands: {
          "SAPPHIRE": {
            sapphire_shawl: {
              id: "sapphire_shawl",
              name: "Solid Dark Blue Poly Viscose Shawl",
              price: 2990,
              tag: "Official Brand Product",
              spec: "Poly Viscose Shawl • Dark Blue • SKU 3PCCRCSV964D",
              description: "A solid dark-blue poly-viscose shawl from Sapphire's ready-to-wear collection.",
              src: "https://pk.sapphireonline.pk/dw/image/v2/BKSB_PRD/on/demandware.static/-/Sites-sapphire-master-catalog/default/dweb7e1a87/images/oct26/2OctRTW/3PCCRCSV964D_2.JPG?sh=1200&sw=1000",
              source: "https://pk.sapphireonline.pk/collections/ready-to-wear/products/3PCCRCSV964D.html"
            }
          }
        }
      }
    }
  },

  beauty: {
    label: "Beauty & Care",
    categories: {
      skincare: {
        label: "Skincare",
        brands: {
          "SAEED GHANI": {
            sg_vitamin_facewash: {
              id: "sg_vitamin_facewash",
              name: "Vitamin C Brightening Face Wash",
              price: 500,
              tag: "Daily Cleanser",
              spec: "Vitamin C • 50ml / 100ml / 150ml options",
              description: "A Vitamin C face wash listed by Saeed Ghani for everyday cleansing and a refreshed feel.",
              src: "https://saeedghani.pk/cdn/shop/files/4x5_Vit_C_FW_compact.webp?v=1791791757",
              source: "https://saeedghani.pk/products/vitamin-c-brightening-anti-aging-face-wash"
            },
            sg_tea_tree_facewash: {
              id: "sg_tea_tree_facewash",
              name: "Tea Tree & Neem Face Wash",
              price: 500,
              tag: "Herbal Care",
              spec: "Tea Tree & Neem • 50ml / 100ml / 150ml options",
              description: "A Tea Tree and Neem face wash from Saeed Ghani's official skincare range.",
              src: "https://saeedghani.pk/cdn/shop/files/4x5_Tea_Tree_FW_66c92681-7523-4e21-ad01-9dc670d2d8bb_compact.webp?v=1791791890",
              source: "https://saeedghani.pk/products/tea-tree-neem-acne-control-pimple-clear-face-wash"
            },
            sg_vitamin_cream: {
              id: "sg_vitamin_cream",
              name: "Vitamin C Brightening Face Cream",
              price: 450,
              tag: "Moisturising Care",
              spec: "Vitamin C • 60g",
              description: "A lightweight Vitamin C face cream from Saeed Ghani's official skincare range.",
              src: "https://saeedghani.pk/cdn/shop/files/0019_Vit_C_3_compact.jpg?v=1791973993",
              source: "https://saeedghani.pk/products/brightening-anti-aging-vitamin-c-face-cream"
            }
          }
        }
      },
      haircare: {
        label: "Haircare",
        brands: {
          "SAEED GHANI": {
            sg_neem_shampoo: {
              id: "sg_neem_shampoo",
              name: "Neem & Mint Refresh Shampoo",
              price: 450,
              tag: "Haircare",
              spec: "Neem & Mint • 185ml",
              description: "A refreshing shampoo from Saeed Ghani's official haircare collection.",
              src: "https://saeedghani.pk/cdn/shop/files/Neem_Mint_Refresh_Shampoo_compact.webp?v=1792048620",
              source: "https://saeedghani.pk/collections/shampoo/products/neem-mint-refresh-shampoo"
            },
            sg_mughziat_shampoo: {
              id: "sg_mughziat_shampoo",
              name: "Mughziat Extra Nourishment Shampoo",
              price: 450,
              tag: "Nourishing Formula",
              spec: "Mughziat Range • 185ml",
              description: "A botanical shampoo from Saeed Ghani's Mughziat haircare range.",
              src: "https://saeedghani.pk/cdn/shop/files/Mughziat_Extra_Nourishment_Shampoo_9b9a21e6-091c-47c0-bd50-4fed5e015fde_compact.webp?v=1792060819",
              source: "https://saeedghani.pk/collections/shampoo/products/mughziat-shampoo-200ml"
            },
            sg_hair_oil: {
              id: "sg_hair_oil",
              name: "Mughziat Herbal Blend Hair Oil",
              price: 480,
              tag: "Herbal Haircare",
              spec: "22-Herb & Natural Oil Blend • 140ml",
              description: "A herbal hair oil blend from Saeed Ghani's official Mughziat range.",
              src: "https://saeedghani.pk/cdn/shop/files/0041_Mughziat_Oil_3_copy_compact.jpg?v=1791973993",
              source: "https://saeedghani.pk/collections/mughziat/products/mughziat-herbal-blend-hair-oil"
            }
          }
        }
      },
      nailcare: {
        label: "Nail Colour",
        brands: {
          "MEDORA OF LONDON": {
            medora_10ml: {
              id: "medora_10ml",
              name: "Medora 10ml Nail Colour — Shade 123",
              price: 320,
              tag: "Made in Pakistan",
              spec: "10ml • High-Gloss Nail Colour",
              description: "A 10ml nail colour from Medora's official product gallery. Shade shown is 123.",
              src: "https://www.medora.com.pk/Images/Product/ProductGallery/123-1-zoom937119510.png",
              source: "https://www.medora.com.pk/product/10ml-nail-colour/42"
            },
            medora_16ml: {
              id: "medora_16ml",
              name: "Medora 16ml Nail Enamel — Shade 309",
              price: 450,
              tag: "Classic Collection",
              spec: "16ml • High-Gloss Nail Enamel",
              description: "A 16ml nail enamel from Medora's official product gallery. Shade shown is 309.",
              src: "https://www.medora.com.pk/images/product/16ml/Brown/309-1-zoom.png",
              source: "https://www.medora.com.pk/product/16ml-nail-enamel/43"
            }
          }
        }
      }
    }
  },

  accessories: {
    label: "Jewelry & Accessories",
    categories: {
      jewelry: {
        label: "Jewelry",
        brands: {
          "AVENOR JEWELRY": {
            avenor_black_onyx: {
              id: "avenor_black_onyx",
              name: "Black Onyx Pearl Drop Earrings",
              price: 850,
              tag: "Pakistani Jewelry",
              spec: "Antique Gold Finish • Black Stone • Pearl Drops",
              description: "Black rectangular stones, kundan-style crystals and pearl fringe in an antique-gold finish from Avenor Jewelry.",
              src: "https://avenor.pk/uploads/2026/p-1007-9a0b0b34de.jpg",
              source: "https://avenor.pk/product/black-onyx-pearl-drop-earrings-6"
            },
            avenor_pink_ring: {
              id: "avenor_pink_ring",
              name: "Pink Zircon Twin Leaf Ring",
              price: 1230,
              tag: "Pakistani Jewelry",
              spec: "Rose-Gold Finish • Pink Zircon Stones • Adjustable Design",
              description: "An adjustable rose-gold-finish ring with two petal-shaped tops set with pink zircon stones from Avenor Jewelry.",
              src: "https://avenor.pk/uploads/2026/p-1017-b6b28bf0bb.jpg",
              source: "https://avenor.pk/product/pink-zircon-twin-leaf-ring-1"
            }
          }
        }
      },
      bags: {
        label: "Bags & Leather Goods",
        brands: {
          "SAHELIYAN": {
            saheliyan_potli: {
              id: "saheliyan_potli",
              name: "Humal Hand-Embroidered Potli Bag",
              price: 4800,
              tag: "Handcrafted in Pakistan",
              spec: "Traditional Embroidery • Drawstring Potli",
              description: "A handcrafted embroidered potli bag from Saheliyan's Zouq collection.",
              src: "https://saheliyan.pk/cdn/shop/files/saheliyan-default-title-humal-72460249694494.png?v=1794220875&width=720",
              source: "https://saheliyan.pk/products/humal"
            }
          },
          "JAFFERJEES": {
            jafferjees_camellia: {
              id: "jafferjees_camellia",
              name: "Camellia Leather Handbag",
              price: 25000,
              tag: "Pakistani Leather Craft",
              spec: "Structured Silhouette • Double Handles • Green Colour",
              description: "A structured leather handbag with a crocodile-embossed texture and gold-tone accents from Jafferjees.",
              src: "https://jafferjees.com/cdn/shop/files/DSC01560copy.jpg?v=1751452749&width=360",
              source: "https://jafferjees.com/products/camellia-handbag"
            }
          }
        }
      }
    }
  },

  appliances: {
    label: "Home & Appliances",
    categories: {
      kitchen: {
        label: "Kitchen Appliances",
        brands: {
          "DAWLANCE": {
            dawlance_blender: {
              id: "dawlance_blender",
              name: "Dawlance DWTB-620 I Blender",
              price: 14999,
              tag: "Official Appliance",
              spec: "500W • 1.7L Glass Jug • Dry Mill",
              description: "A Dawlance blender with a glass jug, two speed settings and a dry mill attachment.",
              src: "https://www.dawlance.com.pk/media/resize/F01000030200_MDM2_LOW_1.png/1000Wx1000H/image.webp",
              source: "https://www.dawlance.com.pk/blender/dwtb-620-i-small-kitchen-appliances"
            }
          },
          "WESTPOINT": {
            westpoint_toaster: {
              id: "westpoint_toaster",
              name: "Westpoint Deluxe Pop-Up Toaster WF-2542",
              price: 10030,
              tag: "2-Year Warranty",
              spec: "2-Slice • Browning Control • 860W",
              description: "A two-slice pop-up toaster with adjustable browning, reheat and defrost functions from Westpoint Pakistan.",
              src: "https://www.westpoint.pk/cdn/shop/products/WF2542-01_x80.jpg?v=1756725029",
              source: "https://www.westpoint.pk/products/wf-2542"
            }
          }
        }
      },
      laundry: {
        label: "Laundry Appliances",
        brands: {
          "DAWLANCE": {
            dawlance_washer: {
              id: "dawlance_washer",
              name: "Dawlance DWT 1016 INV Prima Washing Machine",
              price: 106700,
              tag: "Automatic Washing",
              spec: "Top Load • Inverter Motor • Hygiene Wash",
              description: "A Dawlance top-load automatic washing machine with inverter technology and hygiene wash features.",
              src: "https://www.dawlance.com.pk/media/resize/F01000048700_MDM2_LOW_1.png/1000Wx1000H/image.webp",
              source: "https://www.dawlance.com.pk/top-load-washing-machine/dwt-1016-inv-prima-automatic-washing-machines"
            }
          }
        }
      }
    }
  }
};
let selectedDept = "";
let selectedCategory = "";
let selectedBrand = "";
let currentModalProduct = null;
let cart = loadCart();

const $ = (id) => document.getElementById(id);
const money = (amount) => `Rs. ${Number(amount).toLocaleString("en-PK")}`;

function flattenProducts() {
  const products = [];
  for (const [deptKey, dept] of Object.entries(allProducts)) {
    for (const [categoryKey, category] of Object.entries(dept.categories)) {
      for (const [brandName, items] of Object.entries(category.brands)) {
        for (const [itemKey, item] of Object.entries(items)) {
          products.push({ deptKey, categoryKey, brandName, itemKey, item, categoryLabel: category.label, deptLabel: dept.label });
        }
      }
    }
  }
  return products;
}

const productIndex = flattenProducts();
const productById = new Map(productIndex.map(entry => [entry.item.id, entry]));

function loadCart() {
  try {
    const stored = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || "[]");
    if (!Array.isArray(stored)) return [];
    return stored
      .filter(row => row && productById.has(row.id) && Number.isInteger(Number(row.qty)) && Number(row.qty) > 0)
      .map(row => {
        const product = productById.get(row.id);
        return { id: product.item.id, qty: Math.min(99, Number(row.qty)) };
      });
  } catch (error) {
    console.warn("Saved cart could not be read.", error);
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch (error) {
    console.warn("Cart persistence is unavailable in this browser.", error);
  }
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function initDepartmentDropdown() {
  const select = $("department-select");
  select.replaceChildren(new Option("All Departments", ""));
  for (const [key, department] of Object.entries(allProducts)) {
    select.add(new Option(department.label, key));
  }
  updateCategoryDropdown();
}

function updateCategoryDropdown() {
  const select = $("category-select");
  select.replaceChildren(new Option("All Categories", ""));
  select.disabled = !selectedDept;
  if (!selectedDept) return;
  for (const [key, category] of Object.entries(allProducts[selectedDept].categories)) {
    select.add(new Option(category.label, key));
  }
  select.value = selectedCategory;
}

function syncNav() {
  document.querySelectorAll(".atelier-nav [data-department]").forEach(link => {
    link.classList.toggle("active", link.dataset.department === selectedDept);
  });
  const home = document.querySelector('.atelier-nav [data-action="home"]');
  if (home) home.classList.toggle("active", !selectedDept);
}

function setDepartment(deptKey) {
  selectedDept = allProducts[deptKey] ? deptKey : "";
  selectedCategory = "";
  selectedBrand = "";
  $("department-select").value = selectedDept;
  updateCategoryDropdown();
  syncNav();
  renderCatalog();
  closeMobileNav();
}

function resetFilters() {
  selectedDept = "";
  selectedCategory = "";
  selectedBrand = "";
  $("department-select").value = "";
  $("search-input").value = "";
  updateCategoryDropdown();
  syncNav();
  renderCatalog();
}

function closeMobileNav() {
  const nav = $("atelierNavbar");
  if (nav && nav.classList.contains("show") && window.bootstrap) {
    bootstrap.Collapse.getOrCreateInstance(nav).hide();
  }
}

function selectBrand(brandName) {
  selectedBrand = selectedBrand === brandName ? "" : brandName;
  renderCatalog();
}

function getVisibleProducts() {
  const query = $("search-input").value.trim().toLocaleLowerCase();
  return productIndex.filter(entry => {
    if (selectedDept && entry.deptKey !== selectedDept) return false;
    if (selectedCategory && entry.categoryKey !== selectedCategory) return false;
    if (selectedBrand && entry.brandName !== selectedBrand) return false;
    if (!query) return true;
    const searchable = [
      entry.item.name, entry.item.description, entry.item.spec, entry.item.tag,
      entry.brandName, entry.categoryLabel, entry.deptLabel
    ].join(" ").toLocaleLowerCase();
    return searchable.includes(query);
  });
}

function updateBreadcrumb() {
  const trail = $("breadcrumb-trail");
  const parts = ['<li class="breadcrumb-item"><a href="#" data-action="home">Home</a></li>'];
  if (selectedDept) {
    const dept = allProducts[selectedDept];
    if (selectedCategory && dept.categories[selectedCategory]) {
      parts.push(`<li class="breadcrumb-item"><a href="#" data-action="department-crumb" data-department="${escapeHTML(selectedDept)}">${escapeHTML(dept.label)}</a></li>`);
      parts.push(`<li class="breadcrumb-item active" aria-current="page">${escapeHTML(dept.categories[selectedCategory].label)}</li>`);
    } else {
      parts.push(`<li class="breadcrumb-item active" aria-current="page">${escapeHTML(dept.label)}</li>`);
    }
  } else {
    parts.push('<li class="breadcrumb-item active" aria-current="page">All Departments</li>');
  }
  if (selectedBrand) parts.push(`<li class="breadcrumb-item active" aria-current="page">${escapeHTML(selectedBrand)}</li>`);
  trail.innerHTML = parts.join("");
  const hasFilters = Boolean(selectedDept || selectedCategory || selectedBrand || $("search-input").value.trim());
  $("clear-filter-btn").classList.toggle("d-none", !hasFilters);
}

function makeProductCard(entry) {
  const { deptKey, categoryKey, brandName, itemKey, item, categoryLabel } = entry;
  const col = document.createElement("div");
  col.className = "col";
  col.innerHTML = `
    <article class="product-card">
      <div class="card-brand-header">
        <span>${escapeHTML(brandName)}</span>
        <span class="cat-chip">${escapeHTML(categoryLabel)}</span>
      </div>
      <button type="button" class="card-img-wrap" data-action="view" data-dept="${escapeHTML(deptKey)}" data-category="${escapeHTML(categoryKey)}" data-brand="${escapeHTML(brandName)}" data-item="${escapeHTML(itemKey)}" aria-label="View ${escapeHTML(item.name)}">
        <img src="${escapeHTML(item.src)}" alt="${escapeHTML(item.name)}" loading="lazy" decoding="async" referrerpolicy="no-referrer">
        <span class="badge-tag">${escapeHTML(item.tag)}</span>
      </button>
      <div class="product-body">
        <h2 class="product-title">${escapeHTML(item.name)}</h2>
        <p class="product-desc">${escapeHTML(item.description)}</p>
        <p class="product-meta">${escapeHTML(item.spec)}</p>
        <div class="product-actions">
          <span class="price-text">${money(item.price)}</span>
          <div class="d-flex gap-2">
            <button type="button" class="btn btn-outline-emerald" data-action="view" data-dept="${escapeHTML(deptKey)}" data-category="${escapeHTML(categoryKey)}" data-brand="${escapeHTML(brandName)}" data-item="${escapeHTML(itemKey)}">Quick View</button>
            <button type="button" class="btn btn-emerald" data-action="add" data-dept="${escapeHTML(deptKey)}" data-category="${escapeHTML(categoryKey)}" data-brand="${escapeHTML(brandName)}" data-item="${escapeHTML(itemKey)}">Add to Bag</button>
          </div>
        </div>
        <a class="brand-source-link" href="${escapeHTML(item.source)}" target="_blank" rel="noopener noreferrer">View on Brand Website ↗</a>
      </div>
    </article>`;
  attachImageFallback(col.querySelector("img"));
  return col;
}

function attachImageFallback(img) {
  if (!img) return;
  img.onerror = () => {
    if (img.dataset.fallbackApplied === "true") return;
    img.dataset.fallbackApplied = "true";
    img.src = IMAGE_FALLBACK;
  };
}
function makeBrandDirectory(products) {
  const counts = {};
  products.forEach(entry => {
    counts[entry.brandName] = (counts[entry.brandName] || 0) + 1;
  });

  const col = document.createElement("div");
  col.className = "col";

  const buttons = Object.entries(counts).map(([brand, count]) => `
    <button type="button" class="brand-dir-btn ${selectedBrand === brand ? "active-brand" : ""}" data-action="brand" data-brand="${escapeHTML(brand)}">
      <span>${escapeHTML(brand)}</span>
      <span class="count-chip">${count}</span>
    </button>`).join("");

  col.innerHTML = `
    <section class="brands-directory-card">
      <div class="card-brand-header">
        <span>BRAND DIRECTORY</span>
        <span class="cat-chip">FILTER BY BRAND</span>
      </div>
      <div class="brands-list-group">${buttons}</div>
    </section>`;

  return col;
}

function renderCatalog() {
  const container = $("productsContainer");
  container.replaceChildren();

  const visible = getVisibleProducts();

  visible.forEach(entry => {
    container.appendChild(makeProductCard(entry));
  });

  if (visible.length) {
    container.appendChild(makeBrandDirectory(visible));
  }

  $("result-counter").textContent =
    `${visible.length} ${visible.length === 1 ? "Product" : "Products"}`;

  if (!visible.length) {
    const empty = document.createElement("div");
    empty.className = "col-12";

    empty.innerHTML = `
      <div class="empty-state text-center">
        <h2 class="h5">No matching products found</h2>
        <p class="text-muted mb-3">
          Try another keyword or clear your filters.
        </p>
        <button class="btn btn-emerald" type="button" data-action="home">
          Show All Products
        </button>
      </div>`;

    container.appendChild(empty);
  }

  updateBreadcrumb();
}

function openQuickView(deptKey, categoryKey, brandName, itemKey) {
  const item =
    allProducts[deptKey]?.categories?.[categoryKey]?.brands?.[brandName]?.[itemKey];

  if (!item) return;

  currentModalProduct = {
    deptKey,
    categoryKey,
    brandName,
    itemKey
  };

  const department = allProducts[deptKey];
  const category = department.categories[categoryKey];

  $("modal-brand-tag").textContent = brandName;
  $("modal-product-title").textContent = item.name;
  $("modal-breadcrumb-label").textContent =
    `${department.label} • ${category.label}`;
  $("modal-product-desc").textContent = item.description;
  $("modal-product-specs").textContent = item.spec;
  $("modal-product-price").textContent = money(item.price);

  const image = $("modal-product-img");
  image.dataset.fallbackApplied = "";
  image.src = item.src;
  image.alt = item.name;

  attachImageFallback(image);

  $("modal-source-link").href = item.source;
  $("modal-source-link").textContent =
    `View ${brandName} product page ↗`;

  bootstrap.Modal.getOrCreateInstance($("productModal")).show();
}

function addToCart(deptKey, categoryKey, brandName, itemKey) {
  const item =
    allProducts[deptKey]?.categories?.[categoryKey]?.brands?.[brandName]?.[itemKey];

  if (!item) return;

  const existing = cart.find(row => row.id === item.id);

  if (existing) {
    existing.qty = Math.min(99, existing.qty + 1);
  } else {
    cart.push({
      id: item.id,
      qty: 1
    });
  }

  $("checkout-msg").textContent = "";

  saveCart();
  renderCart();
}

function changeQuantity(productId, delta) {
  const row = cart.find(entry => entry.id === productId);

  if (!row) return;

  row.qty += delta;

  if (row.qty <= 0) {
    cart = cart.filter(entry => entry.id !== productId);
  }

  row.qty = Math.min(99, row.qty);

  saveCart();
  renderCart();
}

function removeFromCart(productId) {
  cart = cart.filter(entry => entry.id !== productId);

  saveCart();
  renderCart();
}

function renderCart() {
  const list = $("cart-items-list");

  list.replaceChildren();

  let quantity = 0;
  let subtotal = 0;

  if (!cart.length) {
    list.innerHTML = `
      <p class="text-muted text-center py-4">
        Your shopping bag is currently empty.
      </p>`;
  } else {
    cart.forEach(row => {
      const entry = productById.get(row.id);

      if (!entry) return;

      const { item, brandName } = entry;

      quantity += row.qty;
      subtotal += item.price * row.qty;

      const cartRow = document.createElement("article");
      cartRow.className = "cart-row";

      cartRow.innerHTML = `
        <div class="cart-row-main">
          <small class="text-uppercase fw-bold text-emerald">
            ${escapeHTML(brandName)}
          </small>

          <strong class="cart-row-name">
            ${escapeHTML(item.name)}
          </strong>

          <span class="text-muted small">
            ${money(item.price * row.qty)}
          </span>
        </div>

        <div class="cart-row-controls">
          <div class="quantity-control">
            <button
              type="button"
              data-action="qty"
              data-id="${escapeHTML(item.id)}"
              data-delta="-1"
              aria-label="Decrease ${escapeHTML(item.name)} quantity">
              −
            </button>

            <span>${row.qty}</span>

            <button
              type="button"
              data-action="qty"
              data-id="${escapeHTML(item.id)}"
              data-delta="1"
              aria-label="Increase ${escapeHTML(item.name)} quantity">
              +
            </button>
          </div>

          <button
            type="button"
            class="remove-link"
            data-action="remove"
            data-id="${escapeHTML(item.id)}">
            Remove
          </button>
        </div>`;

      list.appendChild(cartRow);
    });
  }

  const delivery =
    subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD
      ? 0
      : STANDARD_DELIVERY_FEE;

  $("cart-count").textContent = quantity;
  $("cart-subtotal").textContent = money(subtotal);

  $("cart-shipping").textContent =
    subtotal === 0
      ? money(0)
      : delivery === 0
        ? "FREE"
        : money(delivery);

  $("cart-total").textContent = money(subtotal + delivery);

  $("delivery-hint").textContent =
    subtotal >= FREE_DELIVERY_THRESHOLD
      ? "You qualify for complimentary delivery."
      : subtotal > 0
        ? `${money(FREE_DELIVERY_THRESHOLD - subtotal)} away from complimentary delivery.`
        : `Complimentary delivery on orders of ${money(FREE_DELIVERY_THRESHOLD)} or more.`;
}

function checkoutOrder() {
  if (!cart.length) {
    $("checkout-msg").textContent =
      "Your bag is empty. Add a product before continuing.";

    return;
  }

  $("checkout-msg").textContent =
    "Assignment demo only — no order is submitted and no payment is collected.";
}

function handleClick(event) {
  const target = event.target.closest("[data-action], [data-department]");

  if (!target) return;

  if (
    target.tagName === "A" &&
    (target.dataset.action || target.dataset.department)
  ) {
    event.preventDefault();
  }

  if (target.dataset.department) {
    setDepartment(target.dataset.department);
    return;
  }

  const action = target.dataset.action;

  if (action === "home") {
    resetFilters();
  } else if (action === "department-crumb") {
    setDepartment(target.dataset.department);
  } else if (action === "brand") {
    selectBrand(target.dataset.brand);
  } else if (action === "view") {
    openQuickView(
      target.dataset.dept,
      target.dataset.category,
      target.dataset.brand,
      target.dataset.item
    );
  } else if (action === "add") {
    addToCart(
      target.dataset.dept,
      target.dataset.category,
      target.dataset.brand,
      target.dataset.item
    );
  } else if (action === "qty") {
    changeQuantity(
      target.dataset.id,
      Number(target.dataset.delta)
    );
  } else if (action === "remove") {
    removeFromCart(target.dataset.id);
  }
}

function bindEvents() {
  document.addEventListener("click", handleClick);

  $("department-select").addEventListener("change", () => {
    selectedDept = $("department-select").value;
    selectedCategory = "";
    selectedBrand = "";

    updateCategoryDropdown();
    syncNav();
    renderCatalog();
  });

  $("category-select").addEventListener("change", () => {
    selectedCategory = $("category-select").value;
    selectedBrand = "";

    renderCatalog();
  });

  $("search-input").addEventListener("input", renderCatalog);

  $("search-button").addEventListener("click", renderCatalog);

  $("clear-filter-btn").addEventListener("click", resetFilters);

  $("checkout-button").addEventListener("click", checkoutOrder);

  $("modal-add-btn").addEventListener("click", () => {
    if (!currentModalProduct) return;

    const product = currentModalProduct;

    addToCart(
      product.deptKey,
      product.categoryKey,
      product.brandName,
      product.itemKey
    );

    bootstrap.Modal.getOrCreateInstance($("productModal")).hide();
  });

  window.addEventListener("storage", event => {
    if (event.key === CART_STORAGE_KEY) {
      cart = loadCart();
      renderCart();
    }
  });
}

/* =========================================================
   INITIALISE WEBSITE
   ========================================================= */

initDepartmentDropdown();
bindEvents();
syncNav();
renderCatalog();
renderCart();