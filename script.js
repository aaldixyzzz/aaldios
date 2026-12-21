
const tools = [
  // YOUTUBE
  {name:"YouTube to MP3",cat:"YouTube",desc:"Ekstrak audio dari video",icon:"▶",brand:"youtube"},
  {name:"YouTube Video Converter",cat:"YouTube",desc:"Konversi file video",icon:"▶",brand:"youtube"},
  {name:"YouTube Audio Extractor",cat:"YouTube",desc:"Ambil audio dari file milikmu",icon:"♫",brand:"youtube"},

  // TIKTOK
  {name:"TikTok to MP3",cat:"TikTok",desc:"Ekstrak audio video",icon:"♪",brand:"tiktok"},
  {name:"TikTok Video Converter",cat:"TikTok",desc:"Konversi video milikmu",icon:"♪",brand:"tiktok"},
  {name:"TikTok Video to Audio",cat:"TikTok",desc:"Ubah video menjadi audio",icon:"♫",brand:"tiktok"},

  // INSTAGRAM
  {name:"Instagram Video Download",cat:"Instagram",desc:"Untuk video yang diizinkan",icon:"◎",brand:"instagram"},
  {name:"Instagram to MP3",cat:"Instagram",desc:"Ekstrak audio video",icon:"♫",brand:"instagram"},
  {name:"IG Reels Converter",cat:"Instagram",desc:"Konversi file Reels milikmu",icon:"◎",brand:"instagram"},
  {name:"Instagram Photo Tools",cat:"Instagram",desc:"Kelola foto milikmu",icon:"▧",brand:"instagram"},

  // FACEBOOK
  {name:"Facebook Video Download",cat:"Facebook",desc:"Untuk video yang diizinkan",icon:"f",brand:"facebook"},
  {name:"Facebook to MP3",cat:"Facebook",desc:"Ekstrak audio video",icon:"♫",brand:"facebook"},
  {name:"Facebook Video Converter",cat:"Facebook",desc:"Konversi video milikmu",icon:"f",brand:"facebook"},
  {name:"Facebook Photo Tools",cat:"Facebook",desc:"Kelola foto milikmu",icon:"▧",brand:"facebook"},

  // VIDEO
  {name:"Video to MP4",cat:"Video",desc:"Konversi video ke MP4",icon:"▶"},
  {name:"Video Compressor",cat:"Video",desc:"Kompres ukuran video",icon:"⇩"},
  {name:"Video Resizer",cat:"Video",desc:"Ubah ukuran video",icon:"↗"},
  {name:"Video to GIF",cat:"Video",desc:"Konversi video ke GIF",icon:"GIF"},
  {name:"Video Merger",cat:"Video",desc:"Gabungkan beberapa video",icon:"⊕"},
  {name:"Video Trimmer",cat:"Video",desc:"Potong video",icon:"✂"},
  {name:"Thumbnail Extractor",cat:"Video",desc:"Ambil gambar thumbnail",icon:"▧"},

  // AUDIO
  {name:"Audio Converter",cat:"Audio",desc:"Konversi format audio",icon:"♫"},
  {name:"MP3 to WAV",cat:"Audio",desc:"Ubah MP3 ke WAV",icon:"♫"},
  {name:"WAV to MP3",cat:"Audio",desc:"Ubah WAV ke MP3",icon:"♫"},
  {name:"Audio Compressor",cat:"Audio",desc:"Kompres file audio",icon:"≋"},
  {name:"Audio Normalizer",cat:"Audio",desc:"Samakan tingkat suara",icon:"≋"},

  // EDITOR
  {name:"Audio Trimmer",cat:"Editor",desc:"Potong audio",icon:"✂"},
  {name:"Audio Splitter",cat:"Editor",desc:"Pisahkan audio",icon:"◫"},
  {name:"Audio Merger",cat:"Editor",desc:"Gabungkan audio",icon:"⊕"},
  {name:"Volume Changer",cat:"Editor",desc:"Atur volume audio",icon:"◖"},
  {name:"Audio Speed Changer",cat:"Editor",desc:"Ubah kecepatan audio",icon:"↗"},
  {name:"Fade In / Fade Out",cat:"Editor",desc:"Atur transisi suara",icon:"〰"},
  {name:"Remove Silence",cat:"Editor",desc:"Deteksi bagian hening",icon:"◌"},

  // TEKS
  {name:"Audio to Text",cat:"Teks",desc:"Ubah audio menjadi teks",icon:"▤"},
  {name:"Text to Speech",cat:"Teks",desc:"Ubah teks menjadi suara",icon:"♬"},
  {name:"Subtitle Generator",cat:"Teks",desc:"Buat subtitle",icon:"CC"},
  {name:"SRT Converter",cat:"Teks",desc:"Konversi file subtitle",icon:"SRT"},
  {name:"TXT Converter",cat:"Teks",desc:"Kelola file teks",icon:"T"},

  // LAINNYA
  {name:"Batch Converter",cat:"Video",desc:"Konversi banyak file",icon:"▦"},
  {name:"File Information",cat:"Audio",desc:"Lihat informasi file",icon:"ⓘ"},
  {name:"Metadata Editor",cat:"Editor",desc:"Edit informasi media",icon:"✎"}
];

const brandIcons = {
  youtube: "https://cdn.simpleicons.org/youtube/FF0033",
  tiktok: "https://cdn.simpleicons.org/tiktok/FFFFFF",
  instagram: "https://cdn.simpleicons.org/instagram/E4405F",
  facebook: "https://cdn.simpleicons.org/facebook/0866FF"
};

const grid = document.getElementById("toolGrid");
const search = document.getElementById("searchInput");
const count = document.getElementById("toolCount");
const empty = document.getElementById("emptyState");

let currentCategory = "Semua";
let favorites = JSON.parse(localStorage.getItem("aal_favorites") || "[]");
let history = JSON.parse(localStorage.getItem("aal_history") || "[]");

function renderTools() {
  const term = search.value.toLowerCase();

  let filtered = tools.filter(tool => {
    const categoryMatch =
      currentCategory === "Semua" ||
      (currentCategory === "Favorit"
        ? favorites.includes(tool.name)
        : tool.cat === currentCategory);

    const searchMatch =
      tool.name.toLowerCase().includes(term) ||
      tool.desc.toLowerCase().includes(term) ||
      tool.cat.toLowerCase().includes(term);

    return categoryMatch && searchMatch;
  });

  grid.innerHTML = filtered.map(tool => {
    const isFavorite = favorites.includes(tool.name);

    const icon = tool.brand
      ? `<img src="${brandIcons[tool.brand]}" alt="${tool.brand}"
          onerror="this.style.display='none';this.parentElement.textContent='${tool.icon}'">`
      : tool.icon;

    return `
      <article class="tool-card" data-name="${tool.name}">
        <div class="tool-icon">${icon}</div>
        <div class="tool-info">
          <strong>${tool.name}</strong>
          <small>${tool.desc}</small>
        </div>
        <button class="favorite-button ${isFavorite ? "active" : ""}"
          data-favorite="${tool.name}" title="Favorit">
          ${isFavorite ? "★" : "☆"}
        </button>
      </article>
    `;
  }).join("");

  count.textContent = filtered.length + " fitur";
  empty.hidden = filtered.length > 0;

  document.querySelectorAll(".tool-card").forEach(card => {
    card.addEventListener("click", event => {
      if (event.target.closest(".favorite-button")) return;
      openTool(card.dataset.name);
    });
  });

  document.querySelectorAll("[data-favorite]").forEach(button => {
    button.addEventListener("click", event => {
      event.stopPropagation();
      toggleFavorite(button.dataset.favorite);
    });
  });
}

function toggleFavorite(name) {
  if (favorites.includes(name)) {
    favorites = favorites.filter(item => item !== name);
  } else {
    favorites.push(name);
  }

  localStorage.setItem("aal_favorites", JSON.stringify(favorites));
  renderTools();
}

function openTool(name) {
  const tool = tools.find(item => item.name === name);
  if (!tool) return;

  showModal(
    tool.name,
    tool.desc,
    `
      <p>Fitur ini sudah masuk dalam daftar AALDIOS.</p>
      <p>Mesin pemrosesan untuk fitur ini akan dibuat pada tahap berikutnya.</p>
      <button class="orange-button" id="toolReady">Mengerti</button>
    `
  );

  const button = document.getElementById("toolReady");
  button.onclick = closeModal;
}

function showModal(title, description, content = "") {
  document.getElementById("modalTitle").textContent = title;
  document.getElementById("modalDescription").textContent = description;
  document.getElementById("modalContent").innerHTML = content;
  document.getElementById("modalBackdrop").classList.add("show");
}

function closeModal() {
  document.getElementById("modalBackdrop").classList.remove("show");
}

function authModal(type) {
  const isRegister = type === "register";

  showModal(
    isRegister ? "Buat Akun AALDIOS" : "Login AALDIOS",
    isRegister ? "Daftar untuk membuat akun." : "Masuk ke akun AALDIOS.",
    `
      <form id="authForm">
        ${isRegister ? `
          <input type="text" placeholder="Nama pengguna" required>
        ` : ""}
        <input type="email" placeholder="Alamat email" required>
        <input type="password" placeholder="Password" required minlength="6">
        <button class="orange-button" type="submit">
          ${isRegister ? "Daftar Sekarang" : "Login"}
        </button>
      </form>
      <p class="muted">Demo tampilan saja. Sistem akun belum terhubung ke server.</p>
    `
  );

  document.getElementById("authForm").addEventListener("submit", event => {
    event.preventDefault();
    alert("Form demo berhasil diperiksa. Login dan pendaftaran asli belum aktif.");
  });
}

function renderHistory() {
  const list = document.getElementById("activityList");

  if (!history.length) {
    list.innerHTML = '<p class="muted">Belum ada aktivitas.</p>';
    return;
  }

  list.innerHTML = history.map(item => `
    <div class="activity-item">
      <span>${item.name}</span>
      <span>${item.time}</span>
    </div>
  `).join("");
}

// FILTER KATEGORI

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(item =>
      item.classList.remove("active")
    );

    button.classList.add("active");
    currentCategory = button.dataset.category;
    renderTools();
  });
});

// SEARCH

search.addEventListener("input", renderTools);

// TOMBOL LOGIN DAN DAFTAR

document.getElementById("registerButton").onclick =
  () => authModal("register");

document.getElementById("loginButton").onclick =
  () => authModal("login");

// MODAL

document.getElementById("modalClose").onclick = closeModal;

document.getElementById("modalBackdrop").addEventListener("click", event => {
  if (event.target.id === "modalBackdrop") closeModal();
});

// TEMA

document.getElementById("themeButton").onclick = () => {
  document.body.classList.toggle("light");
  const light = document.body.classList.contains("light");
  localStorage.setItem("aal_theme", light ? "light" : "dark");
};

if (localStorage.getItem("aal_theme") === "light") {
  document.body.classList.add("light");
}

// TOMBOL DASHBOARD

document.getElementById("startButton").onclick = () => {
  document.getElementById("tools").scrollIntoView({behavior:"smooth"});
};

document.getElementById("allToolsButton").onclick = () => {
  currentCategory = "Semua";

  document.querySelectorAll(".filter").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.category === "Semua"
    );
  });

  search.value = "";
  renderTools();
  document.getElementById("tools").scrollIntoView({behavior:"smooth"});
};

// FAVORIT DI SIDEBAR

document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", event => {
    const label = link.textContent.trim();

    if (label.includes("Favorit")) {
      event.preventDefault();
      currentCategory = "Favorit";
      document.querySelectorAll(".filter").forEach(b =>
        b.classList.remove("active")
      );
      search.value = "";
      renderTools();
      document.getElementById("tools").scrollIntoView({behavior:"smooth"});
    }

    if (label.includes("Riwayat")) {
      event.preventDefault();
      document.getElementById("activity").scrollIntoView({behavior:"smooth"});
    }
  });
});

// RIWAYAT

document.getElementById("clearHistory").onclick = () => {
  if (confirm("Hapus seluruh riwayat lokal?")) {
    history = [];
    localStorage.removeItem("aal_history");
    renderHistory();
  }
};

// UPGRADE DAN TENTANG

document.getElementById("proButton").onclick = () => {
  showModal("AALDIOS Pro", "Paket berlangganan belum tersedia.",
    "<p>Fitur Pro akan diumumkan ketika sistem akun sudah siap.</p>");
};

// TAMPILKAN DATA

renderTools();
renderHistory();
