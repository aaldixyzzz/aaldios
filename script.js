const tools = [
  // YOUTUBE
  {name:"YouTube to MP3",cat:"YouTube",desc:"Ekstrak audio dari video",icon:"▶",brand:"youtube"},
  {name:"YouTube Video Converter",cat:"YouTube",desc:"Konversi video YouTube",icon:"▶",brand:"youtube"},
  {name:"YouTube Audio Extractor",cat:"YouTube",desc:"Ambil audio dari file milikmu",icon:"♫",brand:"youtube"},

  // TIKTOK
  {name:"TikTok to MP3",cat:"TikTok",desc:"Ekstrak audio video",icon:"♪",brand:"tiktok"},
  {name:"TikTok Video Converter",cat:"TikTok",desc:"Konversi video TikTok",icon:"♪",brand:"tiktok"},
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

/* BRAND ICON */

const brandIcons = {
  youtube:"https://cdn.simpleicons.org/youtube/FF0033",
  tiktok:"https://cdn.simpleicons.org/tiktok/FFFFFF",
  instagram:"https://cdn.simpleicons.org/instagram/E4405F",
  facebook:"https://cdn.simpleicons.org/facebook/0866FF"
};

/* ELEMENTS */

const grid = document.getElementById("toolGrid");
const search = document.getElementById("searchInput");
const count = document.getElementById("toolCount");
const empty = document.getElementById("emptyState");

let currentCategory = "Semua";

function loadStorage(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value ?? fallback;
  } catch {
    return fallback;
  }
}

let favorites = loadStorage("aal_favorites", []);
let history = loadStorage("aal_history", []);

/* SAFE HTML */

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&":"&amp;",
    "<":"&lt;",
    ">":"&gt;",
    '"':"&quot;",
    "'":"&#039;"
  })[char]);
}

/* RENDER TOOLS */

function renderTools() {
  const term = search.value.toLowerCase();

  const filtered = tools.filter(tool => {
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
      ? `<img src="${brandIcons[tool.brand]}"
          alt="${tool.brand}"
          onerror="this.style.display='none';
          this.parentElement.textContent='${tool.icon}'">`
      : escapeHTML(tool.icon);

    return `
      <article class="tool-card"
        data-name="${escapeHTML(tool.name)}">

        <div class="tool-icon">${icon}</div>

        <div class="tool-info">
          <strong>${escapeHTML(tool.name)}</strong>
          <small>${escapeHTML(tool.desc)}</small>
        </div>

        <button class="favorite-button
          ${isFavorite ? "active" : ""}"
          data-favorite="${escapeHTML(tool.name)}"
          title="Favorit">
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

/* MODAL ELEMENTS */

const backdrop = document.getElementById("modalBackdrop");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalIcon = document.getElementById("modalIcon");
const modalContent = document.getElementById("modalContent");

let selectedTool = null;
let selectedFile = null;

/* SAVE HISTORY */

function saveHistory(name, detail = "") {
  history.unshift({
    name,
    detail,
    date: new Date().toLocaleString("id-ID")
  });

  history = history.slice(0, 30);

  localStorage.setItem("aal_history", JSON.stringify(history));

  renderHistory();
}

/* RENDER HISTORY */

function renderHistory() {
  const activity = document.getElementById("activityList");

  if (!activity) return;

  if (!history.length) {
    activity.innerHTML =
      '<p class="muted">Belum ada aktivitas.</p>';
    return;
  }

  activity.innerHTML = history.map(item => `
    <div class="activity-item">
      <div>
        <strong>${escapeHTML(item.name)}</strong>
        <small>${escapeHTML(item.detail || "")}</small>
        <small>${escapeHTML(item.date)}</small>
      </div>
      <span>✓</span>
    </div>
  `).join("");
}

/* FAVORITES */

function toggleFavorite(name) {
  if (favorites.includes(name)) {
    favorites = favorites.filter(item => item !== name);
  } else {
    favorites.push(name);
  }

  localStorage.setItem(
    "aal_favorites",
    JSON.stringify(favorites)
  );

  renderTools();
}

/* OPEN TOOL */

function openTool(name) {
  const tool = tools.find(item => item.name === name);

  if (!tool) return;

  selectedTool = tool;
  selectedFile = null;

  modalTitle.textContent = tool.name;
  modalDescription.textContent = tool.desc;
  modalIcon.textContent = tool.icon;

  backdrop.classList.add("show");

  renderToolForm(tool);
}

/* TOOL FORM */

function renderToolForm(tool) {
  const isURLTool = [
    "YouTube",
    "TikTok",
    "Instagram",
    "Facebook"
  ].includes(tool.cat);

  const isAudioText = tool.name === "Audio to Text";
  const isTextSpeech = tool.name === "Text to Speech";

  let html = "";

  if (isURLTool) {
    html = `
      <div class="tool-form">

        <label>Tempel URL video atau postingan</label>

        <div class="url-input-wrap">
          <input
            type="url"
            id="mediaURL"
            placeholder="https://www.youtube.com/watch?v=..."
            autocomplete="off"
          >

          <button type="button" id="pasteURL">
            Tempel
          </button>
        </div>

        <label>Format output</label>

        <select id="outputFormat">
          <option value="mp3">MP3 - Audio</option>
          <option value="mp4">MP4 - Video</option>
          <option value="wav">WAV - Audio</option>
          <option value="webm">WEBM - Video</option>
        </select>

        <button class="orange-button full-button"
          id="processMedia">
          Proses Sekarang →
        </button>

        <p class="form-note">
          Gunakan URL konten milikmu atau konten yang
          kamu punya izin untuk mengunduhnya.
        </p>

        <div id="processResult"></div>
      </div>
    `;
  } else if (isTextSpeech) {
    html = `
      <div class="tool-form">
        <label>Masukkan teks</label>

        <textarea id="speechText"
          placeholder="Tulis teks yang ingin diubah menjadi suara..."></textarea>

        <label>Pilih suara</label>

        <select id="speechVoice">
          <option value="id-ID">Bahasa Indonesia</option>
          <option value="en-US">English</option>
        </select>

        <button class="orange-button full-button"
          id="processSpeech">
          Buat Suara →
        </button>

        <audio id="speechPreview" controls></audio>
      </div>
    `;
  } else {
    html = `
      <div class="tool-form">

        <label>Pilih file dari perangkat</label>

        <div class="upload-area" id="uploadArea">
          <div class="upload-icon">⇧</div>
          <strong>Klik untuk memilih file</strong>
          <small>atau pilih file dari penyimpanan perangkat</small>

          <input type="file" id="mediaFile"
            accept="video/*,audio/*,image/*,.srt,.txt">
        </div>

        <div id="fileInfo"></div>

        <label>Format output</label>

        <select id="outputFormat">
          <option value="mp3">MP3</option>
          <option value="mp4">MP4</option>
          <option value="wav">WAV</option>
          <option value="webm">WEBM</option>
          <option value="gif">GIF</option>
        </select>

        <button class="orange-button full-button"
          id="processMedia">
          Proses File →
        </button>

        <div id="processResult"></div>

      </div>
    `;
  }

  modalContent.innerHTML = html;

  setupToolEvents(tool, isURLTool, isTextSpeech);
}

/* TOOL EVENTS */

function setupToolEvents(tool, isURLTool, isTextSpeech) {

  const pasteButton = document.getElementById("pasteURL");

  if (pasteButton) {
    pasteButton.addEventListener("click", async () => {
      try {
        const value = await navigator.clipboard.readText();

        document.getElementById("mediaURL").value = value;

      } catch {
        showResult(
          "Clipboard tidak bisa diakses. Tempel URL secara manual.",
          "error"
        );
      }
    });
  }

  const fileInput = document.getElementById("mediaFile");

  if (fileInput) {
    fileInput.addEventListener("change", () => {
      selectedFile = fileInput.files[0] || null;

      const info = document.getElementById("fileInfo");

      if (!selectedFile) {
        info.innerHTML = "";
        return;
      }

      info.innerHTML = `
        <div class="selected-file">
          <strong>${escapeHTML(selectedFile.name)}</strong>
          <small>${(selectedFile.size / 1024 / 1024).toFixed(2)} MB</small>
        </div>
      `;
    });
  }

  const processButton = document.getElementById("processMedia");

  if (processButton) {
    processButton.addEventListener("click", async () => {

      const urlInput = document.getElementById("mediaURL");
      const formatInput = document.getElementById("outputFormat");

      const url = urlInput ? urlInput.value.trim() : "";
      const format = formatInput ? formatInput.value : "";

      if (isURLTool) {

        if (!url) {
          showResult("Tempel URL terlebih dahulu.", "error");
          return;
        }

        try {
          const parsed = new URL(url);

          if (!["http:", "https:"].includes(parsed.protocol)) {
            throw new Error("URL tidak valid");
          }

        } catch {
          showResult("URL yang kamu masukkan tidak valid.", "error");
          return;
        }

      } else if (!selectedFile) {

        showResult("Pilih file terlebih dahulu.", "error");
        return;
      }

      await sendForProcessing({
        url: isURLTool ? url : null,
        file: selectedFile,
        format,
        tool: tool.name
      });
    });
  }

  const speechButton = document.getElementById("processSpeech");

  if (speechButton) {
    speechButton.addEventListener("click", () => {

      const text = document.getElementById("speechText").value.trim();
      const language = document.getElementById("speechVoice").value;

      if (!text) {
        showResult("Masukkan teks terlebih dahulu.", "error");
        return;
      }

      if (!("speechSynthesis" in window)) {
        showResult("Browser tidak mendukung Text to Speech.", "error");
        return;
      }

      speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language;

      speechSynthesis.speak(utterance);

      saveHistory(tool.name, "Text berhasil dibacakan");

      showResult("Suara sedang diputar.", "success");
    });
  }
}

/* PROCESSING API */

async function sendForProcessing(data) {

  const button = document.getElementById("processMedia");

  if (button) {
    button.disabled = true;
    button.textContent = "Memproses...";
  }

  showResult("Menghubungkan ke mesin pemrosesan...", "loading");

  try {

    const formData = new FormData();

    formData.append("tool", data.tool);
    formData.append("format", data.format);

    if (data.url) {
      formData.append("url", data.url);
    }

    if (data.file) {
      formData.append("file", data.file);
    }

    /*
      Backend endpoint yang perlu dibuat:
      /api/process

      Endpoint ini belum tersedia hanya dengan
      mengunggah script.js ke GitHub.
    */

    const response = await fetch("/api/process", {
      method: "POST",
      body: formData
    });

    if (!response.ok) {
      throw new Error(
        "Mesin pemrosesan belum tersedia atau terjadi kesalahan."
      );
    }

    const result = await response.json();

    if (!result.downloadUrl) {
      throw new Error("Link hasil tidak ditemukan.");
    }

    saveHistory(data.tool, "Pemrosesan berhasil");

    showResult(`
      <strong>Berhasil diproses!</strong>
      <a href="${escapeHTML(result.downloadUrl)}"
        target="_blank" rel="noopener">
        Download hasil →
      </a>
    `, "success", true);

  } catch (error) {

    showResult(
      error.message || "Pemrosesan gagal.",
      "error"
    );

  } finally {

    if (button) {
      button.disabled = false;
      button.textContent = "Proses Sekarang →";
    }
  }
}

/* RESULT MESSAGE */

function showResult(message, type = "info", isHTML = false) {

  const result = document.getElementById("processResult");

  if (!result) return;

  result.className = "process-result " + type;

  if (isHTML) {
    result.innerHTML = message;
  } else {
    result.textContent = message;
  }
}

/* CLOSE MODAL */

function closeModal() {
  backdrop.classList.remove("show");
  speechSynthesis.cancel();
}

document.getElementById("modalClose")
  .addEventListener("click", closeModal);

backdrop.addEventListener("click", event => {
  if (event.target === backdrop) closeModal();
});

/* CLEAR HISTORY */

document.getElementById("clearHistory")
  .addEventListener("click", () => {

    if (!confirm("Hapus semua riwayat aktivitas?")) return;

    history = [];

    localStorage.removeItem("aal_history");

    renderHistory();
  });

/* SEARCH */

search.addEventListener("input", renderTools);

/* CATEGORY FILTER */

document.querySelectorAll(".filter").forEach(button => {

  button.addEventListener("click", () => {

    document.querySelectorAll(".filter")
      .forEach(item => item.classList.remove("active"));

    button.classList.add("active");

    currentCategory = button.dataset.category;

    renderTools();
  });
});

/* SIDEBAR FAVORITES */

document.querySelectorAll(".nav-link").forEach(link => {

  link.addEventListener("click", () => {

    document.querySelectorAll(".nav-link")
      .forEach(item => item.classList.remove("active"));

    link.classList.add("active");

    const text = link.textContent.toLowerCase();

    if (text.includes("favorit")) {
      currentCategory = "Favorit";
      renderTools();
    }

    if (text.includes("riwayat")) {
      document.getElementById("activity")
        .scrollIntoView({behavior:"smooth"});
    }

    if (text.includes("beranda")) {
      currentCategory = "Semua";
      renderTools();
    }
  });
});

/* NAVIGATION BUTTONS */

document.getElementById("startButton")
  .addEventListener("click", () => {
    document.getElementById("tools")
      .scrollIntoView({behavior:"smooth"});
  });

document.getElementById("allToolsButton")
  .addEventListener("click", () => {
    currentCategory = "Semua";

    document.querySelectorAll(".filter")
      .forEach(item => item.classList.remove("active"));

    document.querySelector('[data-category="Semua"]')
      .classList.add("active");

    renderTools();

    document.getElementById("tools")
      .scrollIntoView({behavior:"smooth"});
  });

/* THEME */

document.getElementById("themeButton")
  .addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    localStorage.setItem(
      "aal_theme",
      document.body.classList.contains("light-mode")
        ? "light"
        : "dark"
    );
  });

if (localStorage.getItem("aal_theme") === "light") {
  document.body.classList.add("light-mode");
}

/* ACCOUNT BUTTONS */

document.getElementById("loginButton")
  .addEventListener("click", () => {

    modalTitle.textContent = "Login AALDIOS";
    modalDescription.textContent = "Masuk ke akun AALDIOS.";

    modalContent.innerHTML = `
      <div class="tool-form">
        <label>Email</label>
        <input type="email" placeholder="nama@email.com">

        <label>Password</label>
        <input type="password" placeholder="Masukkan password">

        <button class="orange-button full-button"
          onclick="alert('Login membutuhkan sistem autentikasi backend.')">
          Login
        </button>
      </div>
    `;

    backdrop.classList.add("show");
  });

document.getElementById("registerButton")
  .addEventListener("click", () => {

    modalTitle.textContent = "Daftar AALDIOS";
    modalDescription.textContent = "Buat akun baru.";

    modalContent.innerHTML = `
      <div class="tool-form">
        <label>Nama</label>
        <input type="text" placeholder="Nama kamu">

        <label>Email</label>
        <input type="email" placeholder="nama@email.com">

        <label>Password</label>
        <input type="password" placeholder="Buat password">

        <button class="orange-button full-button"
          onclick="alert('Pendaftaran membutuhkan sistem autentikasi backend.')">
          Daftar Sekarang
        </button>
      </div>
    `;

    backdrop.classList.add("show");
  });

document.getElementById("proButton")
  .addEventListener("click", () => {

    modalTitle.textContent = "AALDIOS PRO";
    modalDescription.textContent =
      "Nikmati pengalaman media toolkit lebih lengkap.";

    modalContent.innerHTML = `
      <p>Fitur Pro akan tersedia setelah sistem pembayaran dibuat.</p>
    `;

    backdrop.classList.add("show");
  });

/* INITIALIZE */

renderTools();
renderHistory();

console.log("AALDIOS Media Toolkit loaded successfully.");

