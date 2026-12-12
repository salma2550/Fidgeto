// Filament Color Palette (Purple-First)
const FILAMENT_COLORS = [
  { name: "Royal Purple", hex: "#a855f7" },
  { name: "Neon Violet", hex: "#7c3aed" },
  { name: "Neon Pink", hex: "#ff2a85" },
  { name: "Electric Cyan", hex: "#00f0ff" },
  { name: "Radioactive Lime", hex: "#b8ff00" },
  { name: "Solar Orange", hex: "#ff7b00" }
];

// Products Across Categories with Multiple Types
const PRODUCTS = [
  // FIDGETS
  {
    id: 1,
    category: "fidgets",
    categoryLabel: "Fidgets",
    name: "Tri-Blade Spinner",
    type: "Type: High-Speed Bearing Spinner",
    icon: "🌀",
    price: 85
  },
  {
    id: 2,
    category: "fidgets",
    categoryLabel: "Fidgets",
    name: "Hex Infinity Gear Cube",
    type: "Type: Interlocking Mechanical Cube",
    icon: "🎲",
    price: 110
  },
  {
    id: 3,
    category: "fidgets",
    categoryLabel: "Fidgets",
    name: "Turbo Pocket Slider",
    type: "Type: Magnetic Snap Slider",
    icon: "🎚️",
    price: 90
  },

  // BRACELETS
  {
    id: 4,
    category: "bracelets",
    categoryLabel: "Bracelets",
    name: "Flexi Wave Bangle",
    type: "Type: Ribbed Stretch 3D Band",
    icon: "⭕",
    price: 60
  },
  {
    id: 5,
    category: "bracelets",
    categoryLabel: "Bracelets",
    name: "Cyber Chain Link Cuff",
    type: "Type: Articulated Print-in-Place Links",
    icon: "🔗",
    price: 75
  },

  // TOYS
  {
    id: 6,
    category: "toys",
    categoryLabel: "Toys",
    name: "3D Magic Puzzle Cube",
    type: "Type: Twist & Solve Block Toy",
    icon: "🧊",
    price: 120
  },
  {
    id: 7,
    category: "toys",
    categoryLabel: "Toys",
    name: "Mini Finger Skate Deck",
    type: "Type: Street Trick Mini Board",
    icon: "🛹",
    price: 95
  },

  // CHARMS
  {
    id: 8,
    category: "charms",
    categoryLabel: "Charms",
    name: "Glow Star Keychain",
    type: "Type: Backpack & Bag Clip Charm",
    icon: "⭐",
    price: 45
  },
  {
    id: 9,
    category: "charms",
    categoryLabel: "Charms",
    name: "Pixel Heart & Retro Key",
    type: "Type: Dual 3D Pendant Charm",
    icon: "💖",
    price: 50
  },

  // FLEXI ANIMALS
  {
    id: 10,
    category: "flexi-animals",
    categoryLabel: "Flexi Animals",
    name: "Articulated Crystal Dragon",
    type: "Type: Full-Body Flexible Joint Dragon",
    icon: "🐉",
    price: 160
  },
  {
    id: 11,
    category: "flexi-animals",
    categoryLabel: "Flexi Animals",
    name: "Cute Wiggle Axolotl",
    type: "Type: Print-in-Place Flexi Pet",
    icon: "🦎",
    price: 130
  },
  {
    id: 12,
    category: "flexi-animals",
    categoryLabel: "Flexi Animals",
    name: "Chomper T-Rex Dino",
    type: "Type: Movable Tail & Jaw Dino",
    icon: "🦖",
    price: 140
  },

  // CLICKERS
  {
    id: 13,
    category: "clickers",
    categoryLabel: "Clickers",
    name: "4-Key Clicker Bar",
    type: "Type: Mechanical Switch Keycap Bar",
    icon: "⌨️",
    price: 135
  },
  {
    id: 14,
    category: "clickers",
    categoryLabel: "Clickers",
    name: "Single Macro Pop Clicker",
    type: "Type: Keychain Mechanical Tactile Switch",
    icon: "🔘",
    price: 65
  }
];

// Track selected color for each product
const selectedColors = {};
PRODUCTS.forEach((p, idx) => {
  selectedColors[p.id] = FILAMENT_COLORS[idx % FILAMENT_COLORS.length];
});

let noteColor = FILAMENT_COLORS[0];
let cart = [];
let activeCategory = "all";

const productsGrid = document.getElementById("productsGrid");
const categoryTabs = document.getElementById("categoryTabs");
const specialTextPanel = document.getElementById("specialTextPanel");
const notePanelTitle = document.getElementById("notePanelTitle");
const notePanelDesc = document.getElementById("notePanelDesc");
const userNoteInput = document.getElementById("userNoteInput");
const noteColorSwatches = document.getElementById("noteColorSwatches");
const addNoteToCartBtn = document.getElementById("addNoteToCartBtn");
const cartCount = document.getElementById("cartCount");
const cartModal = document.getElementById("cartModal");
const cartItemsContainer = document.getElementById("cartItems");
const cartTotalEl = document.getElementById("cartTotal");

// Render Color Swatches Inside Special Ideas & Collabs Panel
function renderNoteSwatches() {
  noteColorSwatches.innerHTML = FILAMENT_COLORS.map(color => `
    <button
      type="button"
      class="swatch ${color.name === noteColor.name ? "active" : ""}"
      style="background-color: ${color.hex};"
      title="${color.name}"
      onclick="selectNoteColor('${color.name}', '${color.hex}', this)">
    </button>
  `).join("");
}

window.selectNoteColor = function(name, hex, btnEl) {
  noteColor = { name, hex };
  noteColorSwatches.querySelectorAll(".swatch").forEach(s => s.classList.remove("active"));
  btnEl.classList.add("active");
};

// Update Text Panel When "special" or "collabs" is Clicked
function updateNotePanel() {
  if (activeCategory === "special") {
    specialTextPanel.classList.remove("hidden");
    notePanelTitle.textContent = "✨ Special Ideas — Write What You Need";
    notePanelDesc.textContent = "Type what 3D fidget, toy, charm, or clicker you need and add it to your cart.";
    userNoteInput.placeholder = "Write what you need for your 3D idea...";
  } else if (activeCategory === "collabs") {
    specialTextPanel.classList.remove("hidden");
    notePanelTitle.textContent = "🤝 Collabs — Write What You Need";
    notePanelDesc.textContent = "Share your event, school, brand, or team collab details for Fidgeto.";
    userNoteInput.placeholder = "Write your collab details and what you need...";
  } else {
    specialTextPanel.classList.add("hidden");
  }
}

// Add Special Idea or Collab Note to Cart
addNoteToCartBtn.addEventListener("click", () => {
  const text = userNoteInput.value.trim();
  if (!text) {
    alert("Please write what you need in the text box first!");
    return;
  }

  const label = activeCategory === "collabs" ? "Collab Request" : "Special Idea";
  cart.push({
    id: Date.now(),
    categoryLabel: label,
    name: `${label}: ${text}`,
    chosenColor: noteColor,
    price: 150
  });

  userNoteInput.value = "";
  updateCartUI();
  alert("Added to cart!");
});

// Render Product Cards
function renderProducts() {
  productsGrid.innerHTML = "";

  const filtered = activeCategory === "all"
    ? PRODUCTS
    : PRODUCTS.filter(item => item.category === activeCategory);

  filtered.forEach(product => {
    const currentColor = selectedColors[product.id];

    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <div>
        <span class="cat-badge">${product.categoryLabel}</span>
        <div class="preview-stage" id="stage-${product.id}">
          <div class="model-3d-icon" id="icon-${product.id}" style="filter: drop-shadow(0 0 18px ${currentColor.hex});">
            ${product.icon}
          </div>
          <span class="selected-color-label" id="label-${product.id}" style="color: ${currentColor.hex}; border: 1px solid ${currentColor.hex};">
            ● ${currentColor.name}
          </span>
        </div>
        <h3 class="product-title">${product.name}</h3>
        <p class="product-type">${product.type}</p>

        <span class="color-picker-label">Choose 3D Filament Color:</span>
        <div class="color-swatches">
          ${FILAMENT_COLORS.map(color => `
            <button 
              class="swatch ${color.name === currentColor.name ? "active" : ""}" 
              style="background-color: ${color.hex};"
              title="${color.name}"
              onclick="selectProductColor(${product.id}, '${color.name}', '${color.hex}', this)">
            </button>
          `).join("")}
        </div>
      </div>

      <div class="card-bottom">
        <span class="price">${product.price} EGP</span>
        <button class="add-btn" onclick="addToCart(${product.id})">+ Add to Cart</button>
      </div>
    `;

    // Interactive 3D Tilt Effect on Mouse Move
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 14}deg) translateY(-4px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "rotateY(0deg) rotateX(0deg) translateY(0)";
    });

    productsGrid.appendChild(card);
  });
}

// Change Color Choice per Product
window.selectProductColor = function(productId, colorName, colorHex, btnElement) {
  selectedColors[productId] = { name: colorName, hex: colorHex };

  const parent = btnElement.parentElement;
  parent.querySelectorAll(".swatch").forEach(s => s.classList.remove("active"));
  btnElement.classList.add("active");

  const iconEl = document.getElementById(`icon-${productId}`);
  const labelEl = document.getElementById(`label-${productId}`);

  if (iconEl) {
    iconEl.style.filter = `drop-shadow(0 0 22px ${colorHex})`;
    iconEl.style.transform = "scale(1.22) rotate(12deg)";
    setTimeout(() => (iconEl.style.transform = ""), 250);
  }
  if (labelEl) {
    labelEl.textContent = `● ${colorName}`;
    labelEl.style.color = colorHex;
    labelEl.style.borderColor = colorHex;
  }
};

// Category Filter Clicks
categoryTabs.addEventListener("click", (e) => {
  if (!e.target.classList.contains("tab-btn")) return;

  document.querySelectorAll(".tab-btn").forEach(btn => btn.classList.remove("active"));
  e.target.classList.add("active");
  activeCategory = e.target.dataset.category;

  updateNotePanel();
  renderProducts();
});

// Cart Logic
window.addToCart = function(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  const chosenColor = selectedColors[productId];

  cart.push({
    ...product,
    chosenColor
  });

  updateCartUI();
};

window.removeFromCart = function(index) {
  cart.splice(index, 1);
  updateCartUI();
};

function updateCartUI() {
  cartCount.textContent = cart.length;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `<p class="empty-msg">Your cart is empty. Pick a 3D product and color!</p>`;
    cartTotalEl.textContent = "0 EGP";
    return;
  }

  let total = 0;
  cartItemsContainer.innerHTML = cart.map((item, idx) => {
    total += item.price;
    return `
      <div class="cart-item">
        <div>
          <strong>${item.name}</strong><br/>
          <small style="color: ${item.chosenColor.hex};">Color: ${item.chosenColor.name}</small> • 
          <small>${item.price} EGP</small>
        </div>
        <button class="remove-item" onclick="removeFromCart(${idx})">✕</button>
      </div>
    `;
  }).join("");

  cartTotalEl.textContent = `${total} EGP`;
}

// Modal Open/Close
document.getElementById("openCartBtn").addEventListener("click", () => {
  cartModal.classList.add("open");
});

document.getElementById("closeCartBtn").addEventListener("click", () => {
  cartModal.classList.remove("open");
});

// Send Cart via WhatsApp to Amin (0155 3010534)
document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Please add at least one 3D product first!");
    return;
  }

  let message = "Hi Amin! Here is my cart from FIDGETO 3D:\n\n";
  let total = 0;

  cart.forEach((item, i) => {
    message += `${i + 1}. ${item.name} (${item.chosenColor.name}) - ${item.price} EGP\n`;
    total += item.price;
  });

  message += `\nTotal: ${total} EGP`;
  const whatsappUrl = `https://wa.me/201553010534?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, "_blank");
});

// 3D Tilt on the 3 Hero Images
document.querySelectorAll("[data-tilt]").forEach(card => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `rotateY(${x * 18}deg) rotateX(${-y * 18}deg) scale(1.05)`;
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
});

// Initial Render
renderNoteSwatches();
renderProducts();