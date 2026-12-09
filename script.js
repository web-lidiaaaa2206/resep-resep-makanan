const FALLBACK_FOOD_IMG = "https://images.unsplash.com/photo-1620700773742-953096387687?auto=format&fit=crop&w=800&q=80";

const PRESET_GALLERY = [
  { label: "Rendang Sapi", url: "https://images.unsplash.com/photo-1620700773742-953096387687?auto=format&fit=crop&w=800&q=80" },
  { label: "Nasi Goreng", url: "https://images.unsplash.com/photo-1680674814945-7945d913319c?auto=format&fit=crop&w=800&q=80" },
  { label: "Sate Ayam", url: "https://images.unsplash.com/photo-1529563021893-cc83c992d75d?auto=format&fit=crop&w=800&q=80" },
  { label: "Ramen Jepang", url: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80" },
  { label: "Spaghetti Carbonara", url: "https://images.unsplash.com/photo-1612874742237-6526221588e3?auto=format&fit=crop&w=800&q=80" }
];

const DEFAULT_RECIPES = [
  {
    id: 1,
    title: "Rendang Daging Sapi",
    origin: "Sumatera Barat, Indonesia",
    region: "Indonesia",
    time: "4 Jam",
    difficulty: "Menantang",
    calories: "468 kkal",
    image: "https://images.unsplash.com/photo-1620700773742-953096387687?auto=format&fit=crop&w=800&q=80",
    description: "Olahan daging sapi khas Minangkabau yang dimasak perlahan bersama santan dan kaya rempah hingga menghasilkan dedak bumbu cokelat gelap yang gurih dan aromatik.",
    ingredients: ["1 kg daging sapi has dalam", "1.5 liter santan kental", "15 butir bawang merah & 8 siung bawang putih", "100 gr cabai merah keriting", "Lengkuas, jahe, serai, daun kunyit & daun jeruk"],
    steps: [
      "Haluskan bawang merah, bawang putih, cabai, jahe, dan lengkuas.",
      "Masak santan bersama bumbu halus dan daun aromatik sambil terus diaduk agar tidak pecah.",
      "Masukkan potongan daging sapi, kecilkan api setelah mendidih.",
      "Masak perlahan selama 3–4 jam hingga santan menyusut, berminyak, dan bumbu mengering kecokelatan."
    ]
  },
  {
    id: 2,
    title: "Nasi Goreng Kampung",
    origin: "Jawa & Nusantara, Indonesia",
    region: "Indonesia",
    time: "20 Menit",
    difficulty: "Mudah",
    calories: "520 kkal",
    image: "https://images.unsplash.com/photo-1680674814945-7945d913319c?auto=format&fit=crop&w=800&q=80",
    description: "Nasi goreng tradisional Indonesia dengan aroma terasi bakar, kecap manis, bawang merah, dan cabai rawit yang disajikan bersama telur mata sapi serta kerupuk.",
    ingredients: ["2 piring nasi putih pera (dingin)", "2 butir telur ayam", "5 siung bawang merah & 3 bawang putih", "1 sdt terasi bakar & 3 cabai rawit", "2 sdm kecap manis & garam secukupnya"],
    steps: [
      "Ulek kasar bawang merah, bawang putih, cabai rawit, dan terasi bakar.",
      "Tumis bumbu hingga harum, sisihkan di tepi wajan lalu buat telur orak-arik.",
      "Masukkan nasi putih dingin, besarkan api, dan aduk cepat bersama kecap manis.",
      "Sajikan hangat dengan acar timun, kerupuk, dan bawang goreng."
    ]
  },
  {
    id: 3,
    title: "Sate Ayam Madura",
    origin: "Madura, Jawa Timur",
    region: "Indonesia",
    time: "45 Menit",
    difficulty: "Sedang",
    calories: "410 kkal",
    image: "https://images.unsplash.com/photo-1529563021893-cc83c992d75d?auto=format&fit=crop&w=800&q=80",
    description: "Potongan daging ayam tusuk yang dibakar di atas bara arang dan disiram saus kacang tanah gurih-manis dengan sentuhan kecap manis dan jeruk limau.",
    ingredients: ["500 gr dada/paha ayam filet", "200 gr kacang tanah goreng", "4 siung bawang putih & 3 kemiri sangrai", "4 sdm kecap manis", "Jeruk limau, bawang merah iris & lontong"],
    steps: [
      "Potong dadu daging ayam, lumuri sedikit kecap dan jeruk nipis, lalu tusuk dengan tusuk sate.",
      "Haluskan kacang tanah goreng bersama bawang putih, kemiri, gula merah, dan air hangat hingga mengental.",
      "Bakar sate di atas bara api sambil diolesi campuran bumbu kacang dan kecap manis.",
      "Sajikan dengan siraman saus kacang, irisan bawang merah, dan perasan jeruk limau."
    ]
  },
  {
    id: 4,
    title: "Tonkotsu Ramen",
    origin: "Fukuoka, Jepang",
    region: "Asia",
    time: "2 Jam",
    difficulty: "Menantang",
    calories: "610 kkal",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80",
    description: "Mi gandum kenyal khas Jepang dalam kaldu tulang gurih berwarna putih krem pekat, dilengkapi irisan daging panggang, telur ajitsuke setengah matang, dan nori.",
    ingredients: ["2 porsi mi ramen segar", "700 ml kaldu tulang gurih (rich broth)", "2 butir telur rebus marinasi kecap asin", "Irisan daging chashu ayam/sapi", "Daun bawang iris, nori, dan minyak wijen"],
    steps: [
      "Panaskan kaldu tulang gurih bersama bumbu tare (kecap asin Jepang dan bawang putih).",
      "Rebus mi ramen segar selama 90 detik agar teksturnya tetap kenyal (al dente).",
      "Tuang kaldu panas ke dalam mangkuk saji, masukkan mi yang telah ditiriskan.",
      "Tata topping irisan daging, telur marinasi belah dua, nori, dan daun bawang."
    ]
  },
  {
    id: 5,
    title: "Tom Yum Goong",
    origin: "Bangkok, Thailand",
    region: "Asia",
    time: "30 Menit",
    difficulty: "Mudah",
    calories: "290 kkal",
    image: "https://images.unsplash.com/photo-1548943487-a2e4e43b4853?auto=format&fit=crop&w=800&q=80",
    description: "Sup udang asam pedas ikonik Thailand yang menyegarkan dengan perpaduan serai, lengkuas, daun jeruk purut, pasta cabai, dan perasan air jeruk nipis.",
    ingredients: ["350 gr udang pancet segar", "150 gr jamur merang", "2 batang serai memar & 4 iris lengkuas", "5 lembar daun jeruk purut", "2 sdm pasta cabai Thailand (nam prik pao) & 3 sdm air jeruk nipis"],
    steps: [
      "Didihkan kaldu udang bersama serai, lengkuas, dan daun jeruk purut hingga harum.",
      "Masukkan jamur merang dan pasta cabai Thailand, aduk hingga larut.",
      "Masukkan udang segar, masak selama 3 menit hingga berubah warna kemerahan.",
      "Matikan api, tambahkan kecap ikan dan air jeruk nipis segar agar rasa asam tetap cerah."
    ]
  },
  {
    id: 6,
    title: "Bibimbap",
    origin: "Jeonju, Korea Selatan",
    region: "Asia",
    time: "40 Menit",
    difficulty: "Sedang",
    calories: "540 kkal",
    image: "https://images.unsplash.com/photo-1553163147-622ab57be1c7?auto=format&fit=crop&w=800&q=80",
    description: "Nasi campur hangat khas Korea yang ditata artistik dengan aneka sayuran tumis berbumbu minyak wijen, daging sapi bulgogi, telur mata sapi, dan saus gochujang.",
    ingredients: ["2 mangkuk nasi hangat", "150 gr daging sapi iris tipis (marinasi kecap & wijen)", "Bayam, wortel, tauge, dan jamur shiitake", "2 butir telur mata sapi", "2 sdm pasta cabai Korea (gochujang)"],
    steps: [
      "Tumis masing-masing sayuran secara terpisah dengan sedikit bawang putih dan minyak wijen.",
      "Tumis daging sapi marinasi hingga matang dan bumbu meresap.",
      "Tata nasi di dasar mangkuk, susun sayuran dan daging secara melingkar di atasnya.",
      "Letakkan telur mata sapi dan saus gochujang di tengah, aduk rata sebelum disantap."
    ]
  },
  {
    id: 7,
    title: "Spaghetti Carbonara",
    origin: "Roma, Italia",
    region: "Eropa",
    time: "25 Menit",
    difficulty: "Sedang",
    calories: "580 kkal",
    image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?auto=format&fit=crop&w=800&q=80",
    description: "Pasta klasik Roma yang creamy tanpa krim—mengandalkan emulsi kuning telur segar, keju Pecorino Romano parut, lada hitam tumbuk, dan daging asap renyah.",
    ingredients: ["250 gr pasta spaghetti", "3 butir kuning telur + 1 telur utuh", "80 gr keju Pecorino Romano / Parmesan parut", "120 gr daging asap potong dadu", "1 sdt lada hitam bubuk kasar"],
    steps: [
      "Rebus spaghetti dalam air garam hingga al dente, sisihkan 1 cangkir air rebusan pasta.",
      "Tumis daging asap tanpa minyak hingga garing dan lemaknya keluar.",
      "Kocok telur, keju parut, dan lada hitam dalam mangkuk terpisah hingga menjadi pasta kental.",
      "Angkat wajan dari api, masukkan pasta panas, air pasta, dan campuran telur sambil diaduk cepat hingga creamy."
    ]
  },
  {
    id: 8,
    title: "Paella Valenciana",
    origin: "Valencia, Spanyol",
    region: "Eropa",
    time: "55 Menit",
    difficulty: "Sedang",
    calories: "560 kkal",
    image: "https://images.unsplash.com/photo-1515443961218-a51367888e4b?auto=format&fit=crop&w=800&q=80",
    description: "Hidangan nasi kuning keemasan khas pesisir Spanyol yang dimasak dalam wajan lebar bersama rempah saffron, boga bahari segar, paprika, dan irisan lemon.",
    ingredients: ["300 gr beras bulir pendek (Bomba/Arborio)", "1 jumput benang saffron", "250 gr udang, cumi, dan kerang hijau", "750 ml kaldu ayam/seafood hangat", "Paprika merah, bawang bombay, dan irisan lemon"],
    steps: [
      "Tumis bawang bombay dan paprika dalam wajan lebar (paellera) dengan minyak zaitun.",
      "Masukkan beras, aduk sebentar hingga berlapis minyak, lalu tuang kaldu hangat yang sudah direndam saffron.",
      "Masak dengan api sedang tanpa diaduk selama 15 menit.",
      "Susun udang, cumi, dan kerang di permukaan nasi, tutup sebentar hingga matang dan terbentuk kerak renyah (socarrat)."
    ]
  },
  {
    id: 9,
    title: "Beef Bourguignon",
    origin: "Burgundy, Prancis",
    region: "Eropa",
    time: "2.5 Jam",
    difficulty: "Menantang",
    calories: "630 kkal",
    image: "https://images.unsplash.com/photo-1534939561126-855b8675edd7?auto=format&fit=crop&w=800&q=80",
    description: "Semur daging sapi khas Prancis yang direbus perlahan bersama kaldu pekat, wortel, bawang mutiara, jamur kancing, dan rempah bouquet garni.",
    ingredients: ["800 gr daging sapi sandung lamur potong dadu", "500 ml kaldu sapi pekat & jus anggur merah non-alkohol", "200 gr jamur kancing belah dua", "2 batang wortel potong tebal & bawang bombay", "Daun thyme, bay leaf, dan mentega"],
    steps: [
      "Tumis potongan daging sapi hingga permukaan luarnya kecokelatan (searing), sisihkan.",
      "Tumis wortel dan bawang bombay hingga harum, lalu kembalikan daging ke panci.",
      "Tuang kaldu sapi dan masukkan rempah daun, masak dengan api sangat kecil selama 2 jam.",
      "Tambahkan jamur kancing tumis di 20 menit terakhir hingga kuah mengental mengilap."
    ]
  },
  {
    id: 10,
    title: "Chicken Shawarma",
    origin: "Levant, Timur Tengah",
    region: "Timur Tengah",
    time: "50 Menit",
    difficulty: "Mudah",
    calories: "490 kkal",
    image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=800&q=80",
    description: "Daging ayam marinasi rempah jintan, kapulaga, paprika, dan kunyit yang dipanggang harum lalu digulung dalam roti pita hangat bersama saus bawang putih toum.",
    ingredients: ["500 gr paha ayam filet", "1 sdt jintan, ketumbar, paprika bubuk & kunyit", "3 sdm yogurt tawar & perasan lemon", "4 lembar roti pita / flatbread", "Saus bawang putih (toum), selada, dan acar timun"],
    steps: [
      "Marinasi ayam dengan yogurt, air lemon, bawang putih halus, dan seluruh rempah kering minimal 30 menit.",
      "Panggang ayam di atas wajan pemanggang hingga matang kecokelatan lalu iris tipis.",
      "Hangatkan roti pita sebentar di atas teflon.",
      "Isi roti pita dengan irisan ayam shawarma, sayuran segar, dan siraman saus bawang putih."
    ]
  },
  {
    id: 11,
    title: "Tacos al Pastor",
    origin: "Mexico City, Meksiko",
    region: "Amerika",
    time: "45 Menit",
    difficulty: "Sedang",
    calories: "430 kkal",
    image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=800&q=80",
    description: "Tortilla jagung lembut berisi daging panggang berbumbu cabai guajillo dan pasta achiote yang dipadukan dengan potongan nanas segar, daun ketumbar, dan jeruk nipis.",
    ingredients: ["500 gr daging has iris tipis", "2 sdm pasta achiote & bubuk cabai", "100 gr nanas segar potong dadu kecil", "8 lembar tortilla jagung", "Bawang bombay cincang, daun ketumbar & jeruk nipis"],
    steps: [
      "Lumuri daging dengan campuran pasta achiote, cabai, cuka apel, dan bawang putih.",
      "Panggang daging bersama potongan nanas di atas wajan panas hingga terkaramelisasi.",
      "Panaskan tortilla jagung di atas teflon kering hingga lentur.",
      "Sajikan daging dan nanas panggang di atas tortilla dengan taburan ketumbar dan perasan jeruk nipis."
    ]
  },
  {
    id: 12,
    title: "Classic Smash Burger",
    origin: "Amerika Serikat",
    region: "Amerika",
    time: "20 Menit",
    difficulty: "Mudah",
    calories: "650 kkal",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80",
    description: "Patty daging sapi cincang yang ditekan tipis di atas wajan besi panas hingga pinggirannya renyah berkerak, dilelehkan keju cheddar, dan diapit roti brioche lembut.",
    ingredients: ["300 gr daging sapi cincang (80% daging, 20% lemak)", "2 lembar keju cheddar", "2 buah roti burger brioche", "Acar timun (pickles), selada & bawang bombay", "2 sdm mayones, 1 sdm saus tomat & 1 sdt mustard"],
    steps: [
      "Bagi daging cincang menjadi bulatan tanpa ditekan terlalu padat, bumbui garam dan lada.",
      "Letakkan di atas wajan besi sangat panas lalu tekan pipih menggunakan spatula selama 10 detik.",
      "Balik patty setelah bagian bawah kecokelatan renyah, letakkan keju cheddar agar meleleh.",
      "Susun di atas roti brioche panggang bersama saus spesial, acar, dan selada."
    ]
  }
];

const STORAGE_KEY_RECIPES = "rasadunia_recipes_v2";
const STORAGE_KEY_SAVED = "rasadunia_saved_v2";

let recipes = JSON.parse(localStorage.getItem(STORAGE_KEY_RECIPES)) || structuredClone(DEFAULT_RECIPES);
let savedIds = JSON.parse(localStorage.getItem(STORAGE_KEY_SAVED)) || [1, 4];

let currentRegion = "Semua";
let currentDifficulty = "Semua";
let currentSearch = "";
let showOnlySaved = false;
let activeModalId = null;
let quickPhotoTargetId = null;
let pendingConfirmAction = null;

// DOM Elements
const recipeGrid = document.getElementById("recipeGrid");
const emptyState = document.getElementById("emptyState");
const resultSummary = document.getElementById("resultSummary");
const resetAllFilters = document.getElementById("resetAllFilters");
const searchInput = document.getElementById("searchInput");
const clearSearch = document.getElementById("clearSearch");
const difficultyFilter = document.getElementById("difficultyFilter");
const savedCount = document.getElementById("savedCount");
const btnSavedToggle = document.getElementById("btnSavedToggle");
const statTotal = document.getElementById("statTotal");
const statRegionCount = document.getElementById("statRegionCount");
const spotlightImg = document.getElementById("spotlightImg");

// Detail Modal Elements
const recipeModal = document.getElementById("recipeModal");
const closeModal = document.getElementById("closeModal");
const modalFavBtn = document.getElementById("modalFavBtn");
const modalQuickPhotoBtn = document.getElementById("modalQuickPhotoBtn");
const modalEditBtn = document.getElementById("modalEditBtn");
const modalDeleteBtn = document.getElementById("modalDeleteBtn");

// Form Modal Elements
const formModal = document.getElementById("formModal");
const recipeForm = document.getElementById("recipeForm");
const formModalTitle = document.getElementById("formModalTitle");
const recipeIdInput = document.getElementById("recipeIdInput");
const formImagePreview = document.getElementById("formImagePreview");
const imageFileInput = document.getElementById("imageFileInput");
const imageUrlInput = document.getElementById("imageUrlInput");
const btnRandomPhoto = document.getElementById("btnRandomPhoto");
const titleInput = document.getElementById("titleInput");
const originInput = document.getElementById("originInput");
const regionInput = document.getElementById("regionInput");
const difficultyInput = document.getElementById("difficultyInput");
const timeInput = document.getElementById("timeInput");
const caloriesInput = document.getElementById("caloriesInput");
const descInput = document.getElementById("descInput");
const ingredientsInput = document.getElementById("ingredientsInput");
const stepsInput = document.getElementById("stepsInput");

// Quick Photo Modal Elements
const photoModal = document.getElementById("photoModal");
const photoModalSubtitle = document.getElementById("photoModalSubtitle");
const quickPhotoPreview = document.getElementById("quickPhotoPreview");
const quickPhotoFile = document.getElementById("quickPhotoFile");
const quickPhotoUrl = document.getElementById("quickPhotoUrl");
const presetThumbs = document.getElementById("presetThumbs");

// Confirm Modal Elements
const confirmModal = document.getElementById("confirmModal");
const confirmTitle = document.getElementById("confirmTitle");
const confirmMessage = document.getElementById("confirmMessage");
const confirmCancelBtn = document.getElementById("confirmCancelBtn");
const confirmProceedBtn = document.getElementById("confirmProceedBtn");

// Toast
const toast = document.getElementById("toast");
const toastMessage = document.getElementById("toastMessage");
let toastTimeout = null;

function showToast(message) {
  toastMessage.textContent = message;
  toast.classList.remove("hidden");
  toast.classList.add("flex");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.add("hidden");
    toast.classList.remove("flex");
  }, 2600);
}

function persistRecipes() {
  try {
    localStorage.setItem(STORAGE_KEY_RECIPES, JSON.stringify(recipes));
  } catch (e) {
    showToast("Ukuran foto terlalu besar untuk penyimpanan lokal browser.");
  }
  updateStats();
}

function persistSaved() {
  localStorage.setItem(STORAGE_KEY_SAVED, JSON.stringify(savedIds));
  updateSavedCount();
}

function updateStats() {
  statTotal.textContent = recipes.length;
  const uniqueRegions = new Set(recipes.map(r => r.region));
  statRegionCount.textContent = uniqueRegions.size || 5;
  const rendang = recipes.find(r => r.id === 1);
  if (rendang && spotlightImg) {
    spotlightImg.src = rendang.image;
  }
}

function updateSavedCount() {
  savedIds = savedIds.filter(id => recipes.some(r => r.id === id));
  savedCount.textContent = savedIds.length;
}

// Helper kompres gambar dari file lokal agar hemat ruang localStorage
function readAndCompressImage(file, callback) {
  const reader = new FileReader();
  reader.onload = (e) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      const maxWidth = 800;
      let width = img.width;
      let height = img.height;
      if (width > maxWidth) {
        height = Math.round((height * maxWidth) / width);
        width = maxWidth;
      }
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, width, height);
      const dataUrl = canvas.toDataURL("image/jpeg", 0.82);
      callback(dataUrl);
    };
    img.onerror = () => callback(e.target.result);
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

function toggleSave(id, event) {
  if (event) event.stopPropagation();
  if (savedIds.includes(id)) {
    savedIds = savedIds.filter(item => item !== id);
    showToast("Dihapus dari daftar favorit");
  } else {
    savedIds.push(id);
    showToast("Ditambahkan ke favorit");
  }
  persistSaved();
  renderRecipes();
  if (activeModalId === id) {
    updateModalFavState(id);
  }
}

function renderRecipes() {
  const filtered = recipes.filter(recipe => {
    const matchRegion = currentRegion === "Semua" || recipe.region === currentRegion;
    const matchDiff = currentDifficulty === "Semua" || recipe.difficulty === currentDifficulty;
    const matchSaved = !showOnlySaved || savedIds.includes(recipe.id);
    const q = currentSearch.trim().toLowerCase();
    const matchSearch =
      !q ||
      recipe.title.toLowerCase().includes(q) ||
      recipe.origin.toLowerCase().includes(q) ||
      recipe.region.toLowerCase().includes(q) ||
      recipe.ingredients.some(ing => ing.toLowerCase().includes(q));

    return matchRegion && matchDiff && matchSaved && matchSearch;
  });

  const isFiltered = currentRegion !== "Semua" || currentDifficulty !== "Semua" || currentSearch.trim() !== "" || showOnlySaved;
  resetAllFilters.classList.toggle("hidden", !isFiltered);

  if (showOnlySaved) {
    resultSummary.textContent = `Menampilkan ${filtered.length} resep favorit tersimpan`;
  } else {
    resultSummary.textContent = `Menampilkan ${filtered.length} dari ${recipes.length} hidangan`;
  }

  if (filtered.length === 0) {
    recipeGrid.innerHTML = "";
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");
  recipeGrid.innerHTML = filtered
    .map(recipe => {
      const isSaved = savedIds.includes(recipe.id);
      const diffColor =
        recipe.difficulty === "Mudah"
          ? "bg-emerald-50 text-emerald-700 border-emerald-200"
          : recipe.difficulty === "Sedang"
          ? "bg-amber-50 text-amber-700 border-amber-200"
          : "bg-rose-50 text-rose-700 border-rose-200";

      return `
        <article onclick="openRecipeModal(${recipe.id})" class="group bg-white rounded-3xl border border-stone-200/90 overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col">
          <div class="relative h-52 overflow-hidden bg-stone-100">
            <img src="${recipe.image}" alt="${recipe.title}" loading="lazy" onerror="this.src='${FALLBACK_FOOD_IMG}'" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            <div class="absolute inset-0 bg-gradient-to-t from-stone-950/65 via-transparent to-transparent"></div>

            <!-- Action Buttons on Card Top -->
            <div class="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
              <span class="px-3 py-1 rounded-full bg-white/95 backdrop-blur-xs text-xs font-semibold text-stone-800 shadow-xs">
                ${recipe.region}
              </span>
              <div class="flex items-center gap-1.5">
                <button onclick="openQuickPhotoModal(${recipe.id}, event)" title="Ganti Foto" aria-label="Ganti Foto" class="w-8 h-8 rounded-full bg-white/90 hover:bg-white text-stone-700 hover:text-spice-600 flex items-center justify-center shadow-sm transition-transform hover:scale-105">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                </button>
                <button onclick="openEditFormModal(${recipe.id}, event)" title="Edit Resep" aria-label="Edit Resep" class="w-8 h-8 rounded-full bg-white/90 hover:bg-white text-stone-700 hover:text-amber-600 flex items-center justify-center shadow-sm transition-transform hover:scale-105">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
                </button>
                <button onclick="confirmDeleteRecipe(${recipe.id}, event)" title="Hapus Resep" aria-label="Hapus Resep" class="w-8 h-8 rounded-full bg-white/90 hover:bg-rose-50 text-stone-700 hover:text-rose-600 flex items-center justify-center shadow-sm transition-transform hover:scale-105">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                </button>
                <button onclick="toggleSave(${recipe.id}, event)" title="Favorit" aria-label="Simpan Resep" class="w-8 h-8 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-sm transition-transform hover:scale-105">
                  <span class="text-sm">${isSaved ? "❤️" : "🤍"}</span>
                </button>
              </div>
            </div>

            <div class="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-white text-xs font-medium">
              <span class="truncate">${recipe.origin}</span>
              <span class="shrink-0 bg-black/45 px-2 py-0.5 rounded-md backdrop-blur-xs">⏱ ${recipe.time}</span>
            </div>
          </div>

          <div class="p-5 flex-1 flex flex-col justify-between">
            <div>
              <div class="flex items-start justify-between gap-2">
                <h3 class="font-serif text-xl font-bold text-stone-900 group-hover:text-spice-600 transition-colors">
                  ${recipe.title}
                </h3>
              </div>
              <p class="mt-2 text-sm text-stone-600 line-clamp-2 leading-relaxed">
                ${recipe.description}
              </p>
            </div>

            <div class="mt-5 pt-4 border-t border-stone-100 flex items-center justify-between">
              <span class="text-xs font-semibold px-2.5 py-1 rounded-lg border ${diffColor}">
                ${recipe.difficulty}
              </span>
              <span class="text-xs font-semibold text-spice-600 group-hover:translate-x-0.5 transition-transform">
                Lihat Resep &rarr;
              </span>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function updateModalFavState(id) {
  const isSaved = savedIds.includes(id);
  document.getElementById("modalFavIcon").textContent = isSaved ? "❤️" : "🤍";
  document.getElementById("modalFavText").textContent = isSaved ? "Tersimpan" : "Simpan";
}

function openRecipeModal(id) {
  const recipe = recipes.find(r => r.id === id);
  if (!recipe) return;
  activeModalId = id;

  const modalImg = document.getElementById("modalImg");
  modalImg.src = recipe.image;
  modalImg.alt = recipe.title;
  modalImg.onerror = () => { modalImg.src = FALLBACK_FOOD_IMG; };

  document.getElementById("modalOrigin").textContent = recipe.origin;
  document.getElementById("modalRegion").textContent = recipe.region;
  document.getElementById("modalTitle").textContent = recipe.title;
  document.getElementById("modalDesc").textContent = recipe.description;
  document.getElementById("modalTime").textContent = recipe.time;
  document.getElementById("modalDiff").textContent = recipe.difficulty;
  document.getElementById("modalCal").textContent = recipe.calories;

  document.getElementById("modalIngredients").innerHTML = recipe.ingredients
    .map(item => `<li class="flex items-start gap-2"><span class="text-spice-600 font-bold">&bull;</span><span>${item}</span></li>`)
    .join("");

  document.getElementById("modalSteps").innerHTML = recipe.steps
    .map(step => `<li class="leading-relaxed pl-1">${step}</li>`)
    .join("");

  updateModalFavState(id);
  recipeModal.classList.remove("hidden");
  recipeModal.classList.add("flex");
  document.body.style.overflow = "hidden";
}

function closeRecipeModal() {
  recipeModal.classList.add("hidden");
  recipeModal.classList.remove("flex");
  document.body.style.overflow = "";
  activeModalId = null;
}

// --- Modal Tambah & Edit Resep ---
function openAddFormModal() {
  formModalTitle.textContent = "Tambah Resep Baru";
  recipeForm.reset();
  recipeIdInput.value = "";
  const defaultImg = PRESET_GALLERY[0].url;
  formImagePreview.src = defaultImg;
  imageUrlInput.value = defaultImg;
  timeInput.value = "45 Menit";
  caloriesInput.value = "450 kkal";

  formModal.classList.remove("hidden");
  formModal.classList.add("flex");
  document.body.style.overflow = "hidden";
}

function openEditFormModal(id, event) {
  if (event) event.stopPropagation();
  const recipe = recipes.find(r => r.id === id);
  if (!recipe) return;

  formModalTitle.textContent = "Edit Resep Masakan";
  recipeIdInput.value = recipe.id;
  formImagePreview.src = recipe.image;
  imageUrlInput.value = recipe.image.startsWith("data:") ? "" : recipe.image;
  imageFileInput.value = "";
  titleInput.value = recipe.title;
  originInput.value = recipe.origin;
  regionInput.value = recipe.region;
  difficultyInput.value = recipe.difficulty;
  timeInput.value = recipe.time;
  caloriesInput.value = recipe.calories;
  descInput.value = recipe.description;
  ingredientsInput.value = recipe.ingredients.join("\n");
  stepsInput.value = recipe.steps.join("\n");

  closeRecipeModal();
  formModal.classList.remove("hidden");
  formModal.classList.add("flex");
  document.body.style.overflow = "hidden";
}

function closeFormModal() {
  formModal.classList.add("hidden");
  formModal.classList.remove("flex");
  document.body.style.overflow = "";
}

imageFileInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  readAndCompressImage(file, (dataUrl) => {
    formImagePreview.src = dataUrl;
    imageUrlInput.value = "";
  });
});

imageUrlInput.addEventListener("input", (e) => {
  const val = e.target.value.trim();
  if (val) {
    formImagePreview.src = val;
  }
});

btnRandomPhoto.addEventListener("click", () => {
  const randomItem = PRESET_GALLERY[Math.floor(Math.random() * PRESET_GALLERY.length)];
  formImagePreview.src = randomItem.url;
  imageUrlInput.value = randomItem.url;
  imageFileInput.value = "";
});

recipeForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const editId = recipeIdInput.value ? Number(recipeIdInput.value) : null;
  const ingredientsList = ingredientsInput.value
    .split("\n")
    .map(s => s.trim())
    .filter(Boolean);
  const stepsList = stepsInput.value
    .split("\n")
    .map(s => s.trim())
    .filter(Boolean);

  const chosenImage = formImagePreview.src || FALLBACK_FOOD_IMG;

  const payload = {
    title: titleInput.value.trim(),
    origin: originInput.value.trim(),
    region: regionInput.value,
    difficulty: difficultyInput.value,
    time: timeInput.value.trim() || "30 Menit",
    calories: caloriesInput.value.trim() || "400 kkal",
    image: chosenImage,
    description: descInput.value.trim(),
    ingredients: ingredientsList.length ? ingredientsList : ["Bahan sesuai selera"],
    steps: stepsList.length ? stepsList : ["Masak hingga matang dan sajikan."]
  };

  if (editId) {
    const idx = recipes.findIndex(r => r.id === editId);
    if (idx !== -1) {
      recipes[idx] = { ...recipes[idx], ...payload };
      showToast(`Resep "${payload.title}" diperbarui`);
    }
  } else {
    const newId = recipes.length ? Math.max(...recipes.map(r => r.id)) + 1 : 1;
    recipes.unshift({ id: newId, ...payload });
    showToast(`Resep "${payload.title}" ditambahkan`);
  }

  persistRecipes();
  renderRecipes();
  closeFormModal();
});

// --- Modal Ganti Foto Cepat ---
function renderPresetThumbs() {
  presetThumbs.innerHTML = PRESET_GALLERY.map(
    (item) => `
      <button type="button" onclick="selectPresetPhoto('${item.url}')" title="${item.label}" class="aspect-square rounded-lg overflow-hidden border-2 border-transparent hover:border-spice-500 focus:border-spice-600 transition-all">
        <img src="${item.url}" alt="${item.label}" class="w-full h-full object-cover" />
      </button>
    `
  ).join("");
}

function selectPresetPhoto(url) {
  quickPhotoPreview.src = url;
  quickPhotoUrl.value = url;
  quickPhotoFile.value = "";
}

function openQuickPhotoModal(id, event) {
  if (event) event.stopPropagation();
  const recipe = recipes.find(r => r.id === id);
  if (!recipe) return;

  quickPhotoTargetId = id;
  photoModalSubtitle.textContent = recipe.title;
  quickPhotoPreview.src = recipe.image;
  quickPhotoUrl.value = recipe.image.startsWith("data:") ? "" : recipe.image;
  quickPhotoFile.value = "";
  renderPresetThumbs();

  photoModal.classList.remove("hidden");
  photoModal.classList.add("flex");
  document.body.style.overflow = "hidden";
}

function closeQuickPhotoModal() {
  photoModal.classList.add("hidden");
  photoModal.classList.remove("flex");
  if (!activeModalId) {
    document.body.style.overflow = "";
  }
  quickPhotoTargetId = null;
}

quickPhotoFile.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  readAndCompressImage(file, (dataUrl) => {
    quickPhotoPreview.src = dataUrl;
    quickPhotoUrl.value = "";
  });
});

quickPhotoUrl.addEventListener("input", (e) => {
  const val = e.target.value.trim();
  if (val) {
    quickPhotoPreview.src = val;
  }
});

document.getElementById("saveQuickPhotoBtn").addEventListener("click", () => {
  if (!quickPhotoTargetId) return;
  const idx = recipes.findIndex(r => r.id === quickPhotoTargetId);
  if (idx !== -1) {
    const newUrl = quickPhotoPreview.src || FALLBACK_FOOD_IMG;
    recipes[idx].image = newUrl;
    persistRecipes();
    renderRecipes();
    if (activeModalId === quickPhotoTargetId) {
      document.getElementById("modalImg").src = newUrl;
    }
    showToast(`Foto "${recipes[idx].title}" berhasil diganti`);
  }
  closeQuickPhotoModal();
});

// --- Konfirmasi Hapus & Reset ---
function openConfirmModal(title, message, onConfirm) {
  confirmTitle.textContent = title;
  confirmMessage.textContent = message;
  pendingConfirmAction = onConfirm;
  confirmModal.classList.remove("hidden");
  confirmModal.classList.add("flex");
}

function closeConfirmModal() {
  confirmModal.classList.add("hidden");
  confirmModal.classList.remove("flex");
  pendingConfirmAction = null;
}

function confirmDeleteRecipe(id, event) {
  if (event) event.stopPropagation();
  const recipe = recipes.find(r => r.id === id);
  if (!recipe) return;

  openConfirmModal(
    `Hapus "${recipe.title}"?`,
    "Resep ini akan dihapus permanen dari daftar katalog browser kamu.",
    () => {
      recipes = recipes.filter(r => r.id !== id);
      savedIds = savedIds.filter(sId => sId !== id);
      persistRecipes();
      persistSaved();
      if (activeModalId === id) closeRecipeModal();
      renderRecipes();
      showToast(`Resep "${recipe.title}" telah dihapus`);
    }
  );
}

document.getElementById("btnResetDefaultData").addEventListener("click", () => {
  openConfirmModal(
    "Kembalikan Data Awal?",
    "Semua resep tambahan atau perubahan foto akan dikembalikan ke 12 resep bawaan awal.",
    () => {
      recipes = structuredClone(DEFAULT_RECIPES);
      savedIds = [1, 4];
      persistRecipes();
      persistSaved();
      renderRecipes();
      showToast("Data katalog dikembalikan ke pengaturan awal");
    }
  );
});

confirmCancelBtn.addEventListener("click", closeConfirmModal);
confirmProceedBtn.addEventListener("click", () => {
  if (typeof pendingConfirmAction === "function") {
    pendingConfirmAction();
  }
  closeConfirmModal();
});

// Region Filtering
function filterByRegion(region) {
  currentRegion = region;
  showOnlySaved = false;
  btnSavedToggle.classList.remove("ring-2", "ring-rose-500", "bg-rose-50");

  document.querySelectorAll(".filter-btn").forEach(btn => {
    if (btn.dataset.region === region) {
      btn.className = "filter-btn active px-4 py-2 rounded-full text-sm font-semibold bg-stone-900 text-white shadow-xs shrink-0 transition-all";
    } else {
      btn.className = "filter-btn px-4 py-2 rounded-full text-sm font-medium bg-white text-stone-700 border border-stone-200 hover:border-spice-400 shrink-0 transition-all";
    }
  });

  renderRecipes();
  document.getElementById("katalog").scrollIntoView({ behavior: "smooth" });
}

document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    currentRegion = btn.dataset.region;
    showOnlySaved = false;
    btnSavedToggle.classList.remove("ring-2", "ring-rose-500", "bg-rose-50");

    document.querySelectorAll(".filter-btn").forEach(b => {
      b.className = "filter-btn px-4 py-2 rounded-full text-sm font-medium bg-white text-stone-700 border border-stone-200 hover:border-spice-400 shrink-0 transition-all";
    });
    btn.className = "filter-btn active px-4 py-2 rounded-full text-sm font-semibold bg-stone-900 text-white shadow-xs shrink-0 transition-all";
    renderRecipes();
  });
});

searchInput.addEventListener("input", e => {
  currentSearch = e.target.value;
  clearSearch.classList.toggle("hidden", currentSearch.length === 0);
  renderRecipes();
});

clearSearch.addEventListener("click", () => {
  currentSearch = "";
  searchInput.value = "";
  clearSearch.classList.add("hidden");
  renderRecipes();
});

difficultyFilter.addEventListener("change", e => {
  currentDifficulty = e.target.value;
  renderRecipes();
});

btnSavedToggle.addEventListener("click", () => {
  showOnlySaved = !showOnlySaved;
  btnSavedToggle.classList.toggle("ring-2", showOnlySaved);
  btnSavedToggle.classList.toggle("ring-rose-500", showOnlySaved);
  btnSavedToggle.classList.toggle("bg-rose-50", showOnlySaved);
  renderRecipes();
});

function resetFilters() {
  currentRegion = "Semua";
  currentDifficulty = "Semua";
  currentSearch = "";
  showOnlySaved = false;
  searchInput.value = "";
  difficultyFilter.value = "Semua";
  clearSearch.classList.add("hidden");
  btnSavedToggle.classList.remove("ring-2", "ring-rose-500", "bg-rose-50");

  document.querySelectorAll(".filter-btn").forEach(btn => {
    if (btn.dataset.region === "Semua") {
      btn.className = "filter-btn active px-4 py-2 rounded-full text-sm font-semibold bg-stone-900 text-white shadow-xs shrink-0 transition-all";
    } else {
      btn.className = "filter-btn px-4 py-2 rounded-full text-sm font-medium bg-white text-stone-700 border border-stone-200 hover:border-spice-400 shrink-0 transition-all";
    }
  });
  renderRecipes();
}

// Button Bindings
resetAllFilters.addEventListener("click", resetFilters);
document.getElementById("emptyResetBtn").addEventListener("click", resetFilters);
document.getElementById("emptyAddBtn").addEventListener("click", openAddFormModal);
document.getElementById("btnAddRecipe").addEventListener("click", openAddFormModal);
document.getElementById("closeFormModal").addEventListener("click", closeFormModal);
document.getElementById("cancelFormBtn").addEventListener("click", closeFormModal);
document.getElementById("closePhotoModal").addEventListener("click", closeQuickPhotoModal);
document.getElementById("cancelPhotoBtn").addEventListener("click", closeQuickPhotoModal);

closeModal.addEventListener("click", closeRecipeModal);
recipeModal.addEventListener("click", e => {
  if (e.target === recipeModal) closeRecipeModal();
});
formModal.addEventListener("click", e => {
  if (e.target === formModal) closeFormModal();
});
photoModal.addEventListener("click", e => {
  if (e.target === photoModal) closeQuickPhotoModal();
});
confirmModal.addEventListener("click", e => {
  if (e.target === confirmModal) closeConfirmModal();
});

modalFavBtn.addEventListener("click", () => {
  if (activeModalId !== null) toggleSave(activeModalId);
});
modalQuickPhotoBtn.addEventListener("click", () => {
  if (activeModalId !== null) openQuickPhotoModal(activeModalId);
});
modalEditBtn.addEventListener("click", () => {
  if (activeModalId !== null) openEditFormModal(activeModalId);
});
modalDeleteBtn.addEventListener("click", () => {
  if (activeModalId !== null) confirmDeleteRecipe(activeModalId);
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    if (!confirmModal.classList.contains("hidden")) closeConfirmModal();
    else if (!photoModal.classList.contains("hidden")) closeQuickPhotoModal();
    else if (!formModal.classList.contains("hidden")) closeFormModal();
    else if (!recipeModal.classList.contains("hidden")) closeRecipeModal();
  }
});

// Init
updateStats();
updateSavedCount();
renderRecipes();
