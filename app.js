/**
 * Pinterest Clone - Core Application Logic
 * Features: Masonry Grid, Interactive Likes with LocalStorage, Category Filters,
 *           Dark/Light Theme Toggle, Live Search, and Light-Dismiss Pin Detail Modal.
 */

// --- Curated Pin Dataset with diverse aspect ratios & categories ---
const PINS_DATA = [
  // FLOWERS
  {
    id: "fl-1",
    title: "Moody Botanical Dahlia Bloom",
    description: "Deep burgundy dahlia with morning dew drops captured in dramatic moody lighting.",
    category: "Flowers",
    imageUrl: "https://images.unsplash.com/photo-1508615039623-a25605d2b022?auto=format&fit=crop&w=700&q=80",
    fullImageUrl: "https://images.unsplash.com/photo-1508615039623-a25605d2b022?auto=format&fit=crop&w=1400&q=85",
    author: "Flora Wilde",
    authorHandle: "@florawilde",
    authorAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80",
    likes: 1243,
    tags: ["botanical", "dahlia", "moody", "floral", "macro"]
  },
  {
    id: "fl-2",
    title: "Spring Cherry Blossom Canopy in Kyoto",
    description: "Pastel pink sakura trees blooming above the tranquil Philosopher's Walk in spring.",
    category: "Flowers",
    imageUrl: "https://images.unsplash.com/photo-1522383225653-ed111181a951?auto=format&fit=crop&w=700&q=80",
    fullImageUrl: "https://images.unsplash.com/photo-1522383225653-ed111181a951?auto=format&fit=crop&w=1400&q=85",
    author: "Kenji Sato",
    authorHandle: "@kenjisato",
    authorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80",
    likes: 2890,
    tags: ["sakura", "cherryblossom", "japan", "spring", "aesthetic"]
  },
  {
    id: "fl-3",
    title: "Minimalist Dried Pampas Grass & Ceramics",
    description: "Sunlit warm interior corner featuring neutral pampas grass in artisanal stoneware.",
    category: "Flowers",
    imageUrl: "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=700&q=80",
    fullImageUrl: "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=1400&q=85",
    author: "Celine Laurent",
    authorHandle: "@celinelaurent",
    authorAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80",
    likes: 854,
    tags: ["driedflowers", "minimalist", "warm", "boho", "neutral"]
  },

  // ANIMALS
  {
    id: "an-1",
    title: "Majestic Red Fox in Winter Snow",
    description: "Wild red fox with snow-dusted fur gazing across a quiet alpine pine forest.",
    category: "Animals",
    imageUrl: "https://images.unsplash.com/photo-1516934024742-b461fba47600?auto=format&fit=crop&w=700&q=80",
    fullImageUrl: "https://images.unsplash.com/photo-1516934024742-b461fba47600?auto=format&fit=crop&w=1400&q=85",
    author: "Erik Vance",
    authorHandle: "@erikvance",
    authorAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80",
    likes: 3410,
    tags: ["wildlife", "fox", "winter", "snow", "naturephotography"]
  },
  {
    id: "an-2",
    title: "Golden Hour Retriever on the Coast",
    description: "Joyful golden retriever running through ocean spray under a soft sunset sky.",
    category: "Animals",
    imageUrl: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=700&q=80",
    fullImageUrl: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=1400&q=85",
    author: "Maya Lin",
    authorHandle: "@mayapets",
    authorAvatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&q=80",
    likes: 4120,
    tags: ["dog", "goldenretriever", "beach", "sunset", "cute"]
  },
  {
    id: "an-3",
    title: "Curious Highland Cow in Scottish Mist",
    description: "Iconic shaggy highland cow framed by foggy green hills and morning light.",
    category: "Animals",
    imageUrl: "https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?auto=format&fit=crop&w=700&q=80",
    fullImageUrl: "https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?auto=format&fit=crop&w=1400&q=85",
    author: "Callum Bruce",
    authorHandle: "@callumbruce",
    authorAvatar: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=100&q=80",
    likes: 1980,
    tags: ["highlandcow", "scotland", "animals", "farm", "countryside"]
  },

  // FURNITURE
  {
    id: "fu-1",
    title: "Mid-Century Modern Teak Lounge Chair",
    description: "Handcrafted curved wooden armchair with warm oat boucle upholstery in a modern living space.",
    category: "Furniture",
    imageUrl: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=700&q=80",
    fullImageUrl: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1400&q=85",
    author: "Studio Nord",
    authorHandle: "@studionord",
    authorAvatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80",
    likes: 1720,
    tags: ["furniture", "interiordesign", "midcentury", "chair", "minimal"]
  },
  {
    id: "fu-2",
    title: "Scandi Oak Dining Table & Pendant Lamp",
    description: "Solid oak dining table surrounded by sculptural wooden chairs under a fluted ceramic pendant.",
    category: "Furniture",
    imageUrl: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=700&q=80",
    fullImageUrl: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=85",
    author: "Astrid Lind",
    authorHandle: "@astridhome",
    authorAvatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=100&q=80",
    likes: 2150,
    tags: ["diningroom", "scandi", "woodenfurniture", "lighting", "homedecor"]
  },

  // BUILDINGS
  {
    id: "bu-1",
    title: "Minimalist Concrete Architecture in Porto",
    description: "Clean geometric curves and subtle shadows playing across brutalist smooth concrete facade.",
    category: "Buildings",
    imageUrl: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=700&q=80",
    fullImageUrl: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1400&q=85",
    author: "Lucas Silva",
    authorHandle: "@lucassilva",
    authorAvatar: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=100&q=80",
    likes: 2315,
    tags: ["architecture", "minimalism", "concrete", "brutalism", "design"]
  },
  {
    id: "bu-2",
    title: "Neo-Classical Parisian Haussmann Balconies",
    description: "Intricate wrought-iron balconies against cream limestone facades in central Paris.",
    category: "Buildings",
    imageUrl: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=700&q=80",
    fullImageUrl: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1400&q=85",
    author: "Juliette Moreaux",
    authorHandle: "@juliette_paris",
    authorAvatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=100&q=80",
    likes: 5410,
    tags: ["paris", "haussmann", "architecture", "europe", "historic"]
  },
  {
    id: "bu-3",
    title: "Modern Glass Pavilion Surrounded by Pines",
    description: "Floor-to-ceiling glass sanctuary blending seamlessly into a secluded Nordic pine forest.",
    category: "Buildings",
    imageUrl: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=700&q=80",
    fullImageUrl: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1400&q=85",
    author: "Henrik Olsen",
    authorHandle: "@henrikolsen",
    authorAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=100&q=80",
    likes: 3120,
    tags: ["cabin", "glasshouse", "nordic", "modernarchitecture", "retreat"]
  },

  // FOOD
  {
    id: "fo-1",
    title: "Golden Crust Artisan Sourdough Loaf",
    description: "Freshly baked country sourdough bread showing deep golden caramelization and airy crumb structure.",
    category: "Food",
    imageUrl: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=700&q=80",
    fullImageUrl: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1400&q=85",
    author: "Bakehouse Craft",
    authorHandle: "@bakehousecraft",
    authorAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80",
    likes: 2940,
    tags: ["sourdough", "baking", "bread", "artisan", "foodie"]
  },
  {
    id: "fo-2",
    title: "Whipped Iced Matcha & Pistachio Cream",
    description: "Vibrant emerald green ceremonial matcha poured over velvety oat milk in a ribbed glassware cup.",
    category: "Food",
    imageUrl: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=700&q=80",
    fullImageUrl: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=1400&q=85",
    author: "Sora Takahashi",
    authorHandle: "@soramatcha",
    authorAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80",
    likes: 3880,
    tags: ["matcha", "icedlatte", "aesthetic", "cafe", "beverage"]
  },
  {
    id: "fo-3",
    title: "Rustic Fig, Honey & Ricotta Tart",
    description: "Flaky puff pastry tart layered with whipped whole milk ricotta, black mission figs, and thyme.",
    category: "Food",
    imageUrl: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=700&q=80",
    fullImageUrl: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=1400&q=85",
    author: "Camilla Rossi",
    authorHandle: "@camillarossi",
    authorAvatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&q=80",
    likes: 1670,
    tags: ["pastry", "dessert", "figs", "baking", "culinary"]
  },

  // PLACES
  {
    id: "pl-1",
    title: "Sunset over Amalfi Coast Cliffside",
    description: "Pastel colored houses cascading into the sparkling Tyrrhenian Sea during dusk in Positano.",
    category: "Places",
    imageUrl: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=700&q=80",
    fullImageUrl: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1400&q=85",
    author: "Matteo V.",
    authorHandle: "@matteoventures",
    authorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80",
    likes: 6730,
    tags: ["italy", "amalfi", "positano", "travel", "wanderlust"]
  },
  {
    id: "pl-2",
    title: "Ethereal Morning Fog in the Swiss Alps",
    description: "Snow-capped jagged peaks piercing through soft blanket clouds in Lauterbrunnen valley.",
    category: "Places",
    imageUrl: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=700&q=80",
    fullImageUrl: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=85",
    author: "Hans Gruber",
    authorHandle: "@hansgruber",
    authorAvatar: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=100&q=80",
    likes: 4980,
    tags: ["mountains", "alps", "switzerland", "nature", "landscape"]
  },

  // ART & NATURE
  {
    id: "ar-1",
    title: "Abstract Earthy Textured Canvas",
    description: "Heavy plaster strokes and terracotta mineral pigments combining organic tactile depth.",
    category: "Art",
    imageUrl: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=700&q=80",
    fullImageUrl: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1400&q=85",
    author: "Nadia Sol",
    authorHandle: "@nadiasol_art",
    authorAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80",
    likes: 2190,
    tags: ["abstractart", "texture", "contemporary", "canvas", "earthtones"]
  },
  {
    id: "ar-2",
    title: "Emerald Aurora Borealis over Lofoten",
    description: "Vibrant ribbons of dancing green northern lights reflected on icy Arctic shoreline.",
    category: "Nature",
    imageUrl: "https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?auto=format&fit=crop&w=700&q=80",
    fullImageUrl: "https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?auto=format&fit=crop&w=1400&q=85",
    author: "Sven Nygard",
    authorHandle: "@svenarctic",
    authorAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80",
    likes: 7890,
    tags: ["aurora", "northernlights", "norway", "nightsky", "astrophotography"]
  }
];

// Available Filter Categories
const CATEGORIES = [
  "All",
  "Flowers",
  "Animals",
  "Furniture",
  "Buildings",
  "Food",
  "Places",
  "Art",
  "Nature"
];

// --- State Management ---
const AppState = {
  activeCategory: "All",
  searchQuery: "",
  likedPins: new Set(),
  currentModalPin: null
};

// --- LocalStorage Persistence Helpers ---
function loadLikesFromStorage() {
  try {
    const stored = localStorage.getItem("pinterest_liked_pins");
    if (stored) {
      const ids = JSON.parse(stored);
      AppState.likedPins = new Set(ids);
    }
  } catch (err) {
    console.warn("Could not read likes from localStorage", err);
  }
}

function saveLikesToStorage() {
  try {
    const arr = Array.from(AppState.likedPins);
    localStorage.setItem("pinterest_liked_pins", JSON.stringify(arr));
  } catch (err) {
    console.warn("Could not save likes to localStorage", err);
  }
}

// --- DOM Elements ---
const pinsGrid = document.getElementById("pinsGrid");
const categoriesContainer = document.getElementById("categoriesContainer");
const searchInput = document.getElementById("searchInput");
const clearSearchBtn = document.getElementById("clearSearchBtn");
const noResults = document.getElementById("noResults");
const resetFilterBtn = document.getElementById("resetFilterBtn");
const themeToggleBtn = document.getElementById("themeToggleBtn");
const homeTab = document.getElementById("homeTab");
const exploreTab = document.getElementById("exploreTab");

// Modal Elements
const pinModal = document.getElementById("pinModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalCategory = document.getElementById("modalCategory");
const modalCreatorName = document.getElementById("modalCreatorName");
const modalCreatorHandle = document.getElementById("modalCreatorHandle");
const modalCreatorAvatar = document.getElementById("modalCreatorAvatar");
const modalTags = document.getElementById("modalTags");
const modalLikeBtn = document.getElementById("modalLikeBtn");
const modalLikeCount = document.getElementById("modalLikeCount");
const modalSaveBtn = document.getElementById("modalSaveBtn");
const modalDownloadBtn = document.getElementById("modalDownloadBtn");
const modalShareBtn = document.getElementById("modalShareBtn");

// --- Initialization ---
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  loadLikesFromStorage();
  renderCategories();
  renderPins();
  bindEvents();
});

// --- Theme Management (Light / Dark) ---
function initTheme() {
  const savedTheme = localStorage.getItem("pinterest_theme");
  if (savedTheme) {
    document.documentElement.setAttribute("data-theme", savedTheme);
  } else {
    // Respect system preference
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initialTheme = prefersDark ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", initialTheme);
  }
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme") || "light";
  const newTheme = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", newTheme);
  localStorage.setItem("pinterest_theme", newTheme);
}

// --- Categories Rendering ---
function renderCategories() {
  categoriesContainer.innerHTML = "";
  CATEGORIES.forEach(cat => {
    const btn = document.createElement("button");
    btn.className = `category-pill ${cat === AppState.activeCategory ? "active" : ""}`;
    btn.textContent = cat;
    btn.addEventListener("click", () => {
      AppState.activeCategory = cat;
      updateCategoryUI();
      renderPins();
    });
    categoriesContainer.appendChild(btn);
  });
}

function updateCategoryUI() {
  const pills = categoriesContainer.querySelectorAll(".category-pill");
  pills.forEach(pill => {
    if (pill.textContent.trim() === AppState.activeCategory) {
      pill.classList.add("active");
    } else {
      pill.classList.remove("active");
    }
  });
}

// --- Pins Filtering & Rendering ---
function getFilteredPins() {
  return PINS_DATA.filter(pin => {
    const matchesCategory = (AppState.activeCategory === "All") || (pin.category.toLowerCase() === AppState.activeCategory.toLowerCase());
    
    if (!AppState.searchQuery) {
      return matchesCategory;
    }

    const query = AppState.searchQuery.toLowerCase();
    const matchesSearch =
      pin.title.toLowerCase().includes(query) ||
      pin.description.toLowerCase().includes(query) ||
      pin.category.toLowerCase().includes(query) ||
      pin.tags.some(tag => tag.toLowerCase().includes(query));

    return matchesCategory && matchesSearch;
  });
}

function renderPins() {
  const pins = getFilteredPins();
  pinsGrid.innerHTML = "";

  if (pins.length === 0) {
    noResults.style.display = "block";
    pinsGrid.style.display = "none";
    return;
  }

  noResults.style.display = "none";
  pinsGrid.style.display = "block";

  pins.forEach(pin => {
    const isLiked = AppState.likedPins.has(pin.id);
    const displayedLikes = pin.likes + (isLiked ? 1 : 0);

    const card = document.createElement("article");
    card.className = "pin-card";
    card.dataset.id = pin.id;

    card.innerHTML = `
      <div class="pin-image-wrapper">
        <img src="${pin.imageUrl}" alt="${pin.title}" loading="lazy">
        
        <!-- Hover Overlay -->
        <div class="pin-overlay">
          <div class="overlay-top">
            <button class="save-btn" data-action="save">Save</button>
          </div>
          <div class="overlay-bottom">
            <div class="overlay-actions-left">
              <button class="pin-like-btn ${isLiked ? "liked" : ""}" data-action="like">
                <svg class="heart-icon" viewBox="0 0 24 24" width="16" height="16">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                </svg>
                <span class="like-counter">${displayedLikes}</span>
              </button>
            </div>
            <div class="overlay-actions-right">
              <button class="overlay-btn" title="Share" data-action="share">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                  <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92c0-1.61-1.31-2.92-2.92-2.92z"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div class="pin-meta">
        <h3 class="pin-title">${pin.title}</h3>
        <div class="pin-author">
          <img src="${pin.authorAvatar}" alt="${pin.author}" class="author-avatar">
          <span class="author-name">${pin.author}</span>
        </div>
      </div>
    `;

    // Click handler for card and actions
    card.addEventListener("click", (e) => {
      const targetBtn = e.target.closest("button");
      if (targetBtn) {
        const action = targetBtn.dataset.action;
        if (action === "like") {
          e.stopPropagation();
          toggleLike(pin.id, targetBtn);
          return;
        } else if (action === "save") {
          e.stopPropagation();
          showToast(`Saved "${pin.title}" to your profile!`);
          return;
        } else if (action === "share") {
          e.stopPropagation();
          sharePin(pin);
          return;
        }
      }
      openPinModal(pin);
    });

    pinsGrid.appendChild(card);
  });
}

// --- Like Interaction ---
function toggleLike(pinId, buttonElement) {
  const pin = PINS_DATA.find(p => p.id === pinId);
  if (!pin) return;

  const isLiked = AppState.likedPins.has(pinId);
  if (isLiked) {
    AppState.likedPins.delete(pinId);
  } else {
    AppState.likedPins.add(pinId);
  }

  saveLikesToStorage();

  // Update button in card if visible
  if (buttonElement) {
    const hasLikedNow = AppState.likedPins.has(pinId);
    buttonElement.classList.toggle("liked", hasLikedNow);
    const counter = buttonElement.querySelector(".like-counter");
    if (counter) {
      counter.textContent = pin.likes + (hasLikedNow ? 1 : 0);
    }
  }

  // If modal is open for this pin, sync modal button
  if (AppState.currentModalPin && AppState.currentModalPin.id === pinId) {
    updateModalLikeState();
  }
}

// --- Modal Details & Modern Light-Dismiss Dialog ---
function openPinModal(pin) {
  AppState.currentModalPin = pin;

  modalImage.src = pin.fullImageUrl || pin.imageUrl;
  modalImage.alt = pin.title;
  modalTitle.textContent = pin.title;
  modalDesc.textContent = pin.description;
  modalCategory.textContent = pin.category;
  modalCreatorName.textContent = pin.author;
  modalCreatorHandle.textContent = pin.authorHandle;
  modalCreatorAvatar.src = pin.authorAvatar;

  // Render Tags
  modalTags.innerHTML = "";
  pin.tags.forEach(tag => {
    const tagSpan = document.createElement("span");
    tagSpan.className = "tag-badge";
    tagSpan.textContent = `#${tag}`;
    modalTags.appendChild(tagSpan);
  });

  updateModalLikeState();

  // Show modal using native dialog
  if (typeof pinModal.showModal === "function") {
    pinModal.showModal();
  } else {
    pinModal.setAttribute("open", "");
  }
}

function updateModalLikeState() {
  if (!AppState.currentModalPin) return;
  const pin = AppState.currentModalPin;
  const isLiked = AppState.likedPins.has(pin.id);
  
  modalLikeBtn.classList.toggle("liked", isLiked);
  modalLikeCount.textContent = (pin.likes + (isLiked ? 1 : 0)).toLocaleString();
}

function closePinModal() {
  if (typeof pinModal.close === "function") {
    pinModal.close();
  } else {
    pinModal.removeAttribute("open");
  }
  AppState.currentModalPin = null;
  // Re-render pins in background so like count syncs
  renderPins();
}

// --- Light-Dismiss Fallback (Modern Web Best Practice) ---
// For browsers that do not yet support `closedby="any"` attribute natively
if (!('closedBy' in HTMLDialogElement.prototype)) {
  pinModal.addEventListener('click', (event) => {
    if (event.target !== pinModal) return;
    const rect = pinModal.getBoundingClientRect();
    const isDialogContent = (
      rect.top <= event.clientY &&
      event.clientY <= rect.top + rect.height &&
      rect.left <= event.clientX &&
      event.clientX <= rect.left + rect.width
    );
    if (isDialogContent) return;
    closePinModal();
  });
}

// --- Feedback Toast ---
function showToast(message) {
  let toast = document.getElementById("appToast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "appToast";
    toast.style.position = "fixed";
    toast.style.bottom = "24px";
    toast.style.left = "50%";
    toast.style.transform = "translateX(-50%) translateY(20px)";
    toast.style.backgroundColor = "#111111";
    toast.style.color = "#ffffff";
    toast.style.padding = "12px 24px";
    toast.style.borderRadius = "9999px";
    toast.style.fontSize = "14px";
    toast.style.fontWeight = "600";
    toast.style.boxShadow = "0 6px 20px rgba(0,0,0,0.3)";
    toast.style.zIndex = "9999";
    toast.style.opacity = "0";
    toast.style.transition = "opacity 0.25s ease, transform 0.25s ease";
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.style.opacity = "1";
  toast.style.transform = "translateX(-50%) translateY(0)";

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(-50%) translateY(20px)";
  }, 2200);
}

function sharePin(pin) {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(pin.fullImageUrl).then(() => {
      showToast("Image link copied to clipboard!");
    }).catch(() => {
      showToast("Shared: " + pin.title);
    });
  } else {
    showToast("Shared: " + pin.title);
  }
}

// --- Bind Event Listeners ---
function bindEvents() {
  // Theme Toggle
  themeToggleBtn.addEventListener("click", toggleTheme);

  // Search Input
  searchInput.addEventListener("input", (e) => {
    AppState.searchQuery = e.target.value.trim();
    clearSearchBtn.style.display = AppState.searchQuery ? "block" : "none";
    renderPins();
  });

  clearSearchBtn.addEventListener("click", () => {
    searchInput.value = "";
    AppState.searchQuery = "";
    clearSearchBtn.style.display = "none";
    searchInput.focus();
    renderPins();
  });

  // Reset filter button in empty state
  resetFilterBtn.addEventListener("click", () => {
    AppState.activeCategory = "All";
    AppState.searchQuery = "";
    searchInput.value = "";
    clearSearchBtn.style.display = "none";
    updateCategoryUI();
    renderPins();
  });

  // Nav tabs
  homeTab.addEventListener("click", () => {
    homeTab.classList.add("active");
    exploreTab.classList.remove("active");
    AppState.activeCategory = "All";
    AppState.searchQuery = "";
    searchInput.value = "";
    clearSearchBtn.style.display = "none";
    updateCategoryUI();
    renderPins();
  });

  exploreTab.addEventListener("click", () => {
    exploreTab.classList.add("active");
    homeTab.classList.remove("active");
    // Explore randomizes or focuses on creative categories
    AppState.activeCategory = "Places";
    updateCategoryUI();
    renderPins();
    showToast("Exploring: Places & Architecture");
  });

  // Modal events
  closeModalBtn.addEventListener("click", closePinModal);

  modalLikeBtn.addEventListener("click", () => {
    if (AppState.currentModalPin) {
      toggleLike(AppState.currentModalPin.id);
    }
  });

  modalSaveBtn.addEventListener("click", () => {
    if (AppState.currentModalPin) {
      showToast(`Saved "${AppState.currentModalPin.title}"!`);
    }
  });

  modalDownloadBtn.addEventListener("click", () => {
    if (AppState.currentModalPin) {
      window.open(AppState.currentModalPin.fullImageUrl, "_blank");
    }
  });

  modalShareBtn.addEventListener("click", () => {
    if (AppState.currentModalPin) {
      sharePin(AppState.currentModalPin);
    }
  });
}
