const tools = [
  {name:"YouTube to MP3",cat:"YouTube",desc:"Ekstrak audio dari video",icon:"▶"},
  {name:"YouTube Video Converter",cat:"YouTube",desc:"Konversi video",icon:"▶"},
  {name:"YouTube Audio Extractor",cat:"YouTube",desc:"Ekstrak audio",icon:"♫"},
  {name:"TikTok to MP3",cat:"TikTok",desc:"Ekstrak audio video",icon:"♪"},
  {name:"TikTok Video Converter",cat:"TikTok",desc:"Konversi video",icon:"♪"},
  {name:"TikTok Video to Audio",cat:"TikTok",desc:"Ubah video menjadi audio",icon:"♫"},
  {name:"Instagram Video Download",cat:"Instagram",desc:"Video yang diizinkan",icon:"◎"},
  {name:"Instagram to MP3",cat:"Instagram",desc:"Ekstrak audio",icon:"♫"},
  {name:"IG Reels Converter",cat:"Instagram",desc:"Konversi file Reels",icon:"◎"},
  {name:"Instagram Photo Tools",cat:"Instagram",desc:"Kelola foto",icon:"▧"},
  {name:"Facebook Video Download",cat:"Facebook",desc:"Video yang diizinkan",icon:"f"},
  {name:"Facebook to MP3",cat:"Facebook",desc:"Ekstrak audio",icon:"♫"},
  {name:"Facebook Video Converter",cat:"Facebook",desc:"Konversi video",icon:"f"},
  {name:"Facebook Photo Tools",cat:"Facebook",desc:"Kelola foto",icon:"▧"},
  {name:"Video to MP4",cat:"Video",desc:"Konversi video ke MP4",icon:"▶"},
  {name:"Video Compressor",cat:"Video",desc:"Kompres ukuran video",icon:"⇩"},
  {name:"Video Resizer",cat:"Video",desc:"Ubah ukuran video",icon:"↗"},
  {name:"Video to GIF",cat:"Video",desc:"Konversi video ke GIF",icon:"GIF"},
  {name:"Video Merger",cat:"Video",desc:"Gabungkan video",icon:"⊕"},
  {name:"Video Trimmer",cat:"Video",desc:"Potong video",icon:"✂"},
  {name:"Thumbnail Extractor",cat:"Video",desc:"Ambil thumbnail",icon:"▧"},
  {name:"Audio Converter",cat:"Audio",desc:"Konversi format audio",icon:"♫"},
  {name:"MP3 to WAV",cat:"Audio",desc:"MP3 ke WAV",icon:"♫"},
  {name:"WAV to MP3",cat:"Audio",desc:"WAV ke MP3",icon:"♫"},
  {name:"Audio Compressor",cat:"Audio",desc:"Kompres audio",icon:"≋"},
  {name:"Audio Normalizer",cat:"Audio",desc:"Normalisasi suara",icon:"≋"},
  {name:"Audio Trimmer",cat:"Editor",desc:"Potong audio",icon:"✂"},
  {name:"Audio Splitter",cat:"Editor",desc:"Pisahkan audio",icon:"◫"},
  {name:"Audio Merger",cat:"Editor",desc:"Gabungkan audio",icon:"⊕"},
  {name:"Volume Changer",cat:"Editor",desc:"Atur volume audio",icon:"◖"},
  {name:"Audio Speed Changer",cat:"Editor",desc:"Atur kecepatan audio",icon:"↗"},
  {name:"Fade In / Fade Out",cat:"Editor",desc:"Transisi suara",icon:"〰"},
  {name:"Remove Silence",cat:"Editor",desc:"Deteksi bagian hening",icon:"◌"},
  {name:"Audio to Text",cat:"Teks",desc:"Ubah audio menjadi teks",icon:"▤"},
  {name:"Text to Speech",cat:"Teks",desc:"Ubah teks menjadi suara",icon:"♬"},
  {name:"Subtitle Generator",cat:"Teks",desc:"Buat subtitle",icon:"CC"},
  {name:"SRT Converter",cat:"Teks",desc:"Konversi subtitle",icon:"SRT"},
  {name:"TXT Converter",cat:"Teks",desc:"Kelola file teks",icon:"T"},
  {name:"Batch Converter",cat:"Video",desc:"Konversi banyak file",icon:"▦"},
  {name:"File Information",cat:"Audio",desc:"Informasi file",icon:"ⓘ"},
  {name:"Metadata Editor",cat:"Editor",desc:"Edit metadata",icon:"✎"}
];

/* ELEMENTS */
const $ = id => document.getElementById(id);
const grid = $("toolGrid");
const search = $("searchInput");
const count = $("toolCount");
const empty = $("emptyState");
const backdrop = $("modalBackdrop");
const modalTitle = $("modalTitle");
const modalDescription = $("modalDescription");
const modalIcon = $("modalIcon");
const modalContent = $("modalContent");

let currentCategory = "Semua";
let selectedTool = null;
let selectedFile = null;
let ffmpegInstance = null;
let ffmpegLoading = null;

function storage(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

let favorites = storage("aal_favorites", []);
let history = storage("aal_history", []);

/* SECURITY */
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&":"&amp;",
    "<":"&lt;",
    ">":"&gt;",
    '"':"&quot;",
    "'":"&#039;"
  })[char]);
}

/* HISTORY */
function saveHistory(name, detail) {
  history.unshift({
    name,
    detail,
    date: new Date().toLocaleString("id-ID")
  });

  history = history.slice(0, 30);
  localStorage.setItem("aal_history", JSON.stringify(history));
  renderHistory();
}

function renderHistory() {
  const activity = $("activityList");
  if (!activity) return;

  if (!history.length) {
    activity.innerHTML = '<p class="muted">Belum ada aktivitas.</p>';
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
  favorites = favorites.includes(name)
    ? favorites.filter(item => item !== name)
    : [...favorites, name];

  localStorage.setItem("aal_favorites", JSON.stringify(favorites));
  renderTools();
}

/* TOOL ICONS */
function toolIconHTML(tool) {
  const category = tool.cat;

  if (category === "YouTube") {
    return `<svg class="brand-svg youtube-svg" viewBox="0 0 48 34" role="img" aria-label="YouTube">
      <path fill="#FF0033" d="M47 5.3a6 6 0 0 0-4.2-4.2C39.1 0 24 0 24 0S8.9 0 5.2 1.1A6 6 0 0 0 1 5.3C0 9 0 17 0 17s0 8 1 11.7a6 6 0 0 0 4.2 4.2C8.9 34 24 34 24 34s15.1 0 18.8-1.1a6 6 0 0 0 4.2-4.2C48 25 48 17 48 17s0-8-1-11.7Z"/>
      <path fill="#fff" d="m19 24.5 13-7.5-13-7.5v15Z"/>
    </svg>`;
  }

  if (category === "TikTok") {
    return `<svg class="brand-svg tiktok-svg" viewBox="0 0 40 40" role="img" aria-label="TikTok">
      <path fill="#25F4EE" d="M22 3h6c.4 4 2.4 6.7 6 8.1v6.1c-3.5-.1-6.5-1.3-9-3.4v13.1c0 6.1-4.8 10.1-10.4 10.1C8.8 37 4 32.7 4 27c0-6.4 5.7-10.9 12.4-9.6v6.3c-3.1-1-6.1.7-6.1 3.5 0 2 1.6 3.7 3.9 3.7 2.6 0 4.1-1.8 4.1-4.8V3Z"/>
      <path fill="#FE2C55" d="M25 3h5c.4 4 2.4 6.7 6 8.1v5.2c-2.1-.1-4.1-.7-5.9-1.7-1.9-1.1-3.5-2.5-4.8-4.3V3Z"/>
      <path fill="#111" d="M24 1h5c.4 4 2.4 6.7 6 8.1v5.2c-3.5-.1-6.5-1.3-9-3.4v13.1c0 6.1-4.8 10.1-10.4 10.1-2.3 0-4.4-.8-6-2.1 1.2.6 2.5 1 3.9 1 5.6 0 10.4-4 10.4-10.1V1Z"/>
    </svg>`;
  }

  if (category === "Instagram") {
    return `<svg class="brand-svg instagram-svg" viewBox="0 0 40 40" role="img" aria-label="Instagram">
      <defs><linearGradient id="aal-instagram-gradient" x1="0" y1="1" x2="1" y2="0">
        <stop stop-color="#FFDC80"/><stop offset=".35" stop-color="#F77737"/>
        <stop offset=".68" stop-color="#E1306C"/><stop offset="1" stop-color="#833AB4"/>
      </linearGradient></defs>
      <rect x="4" y="4" width="32" height="32" rx="9" fill="none" stroke="url(#aal-instagram-gradient)" stroke-width="3.5"/>
      <circle cx="20" cy="20" r="7.5" fill="none" stroke="url(#aal-instagram-gradient)" stroke-width="3.2"/>
      <circle cx="29.5" cy="10.8" r="2.2" fill="#F77737"/>
    </svg>`;
  }

  if (category === "Facebook") {
    return `<svg class="brand-svg facebook-svg" viewBox="0 0 40 40" role="img" aria-label="Facebook">
      <circle cx="20" cy="20" r="18" fill="#1877F2"/>
      <path fill="#fff" d="M22.7 34V21.8h4.1l.6-4.8h-4.7v-3.1c0-1.4.4-2.3 2.4-2.3h2.5V7.3c-.4-.1-2-.2-3.8-.2-3.8 0-6.4 2.3-6.4 6.6V17h-4.3v4.8h4.3V34h5.3Z"/>
    </svg>`;
  }

  const icons = {
    Video: `<path d="M8 5h12l4 4h8v22H8z"/><path d="m18 14 9 5-9 5z"/>`,
    Audio: `<path d="M18 28V8l16-3v20"/><ellipse cx="12" cy="29" rx="6" ry="4"/><ellipse cx="28" cy="25" rx="6" ry="4"/>`,
    Editor: `<path d="m5 30 20-20 5 5-20 20H5z"/><path d="m22 13 5 5M5 5l8 8M5 5v8h8"/>`,
    Teks: `<path d="M8 5h18l6 6v24H8z"/><path d="M26 5v7h6M13 19h14M13 25h14M13 31h9"/>`
  };

  const path = icons[category] || icons.Editor;

  return `<svg class="tool-line-svg" viewBox="0 0 40 40" aria-hidden="true">
    <g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${path}</g>
  </svg>`;
}

/* RENDER TOOLS */
function renderTools() {
  if (!grid || !search) return;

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

  grid.innerHTML = filtered.map(tool => `
    <article class="tool-card" data-name="${escapeHTML(tool.name)}">
      <div class="tool-icon ${["YouTube","TikTok","Instagram","Facebook"].includes(tool.cat) ? `platform-${tool.cat.toLowerCase()}` : "tool-icon-generic"}">
        ${toolIconHTML(tool)}
      </div>
      <div class="tool-info">
        <strong>${escapeHTML(tool.name)}</strong>
        <small>${escapeHTML(tool.desc)}</small>
      </div>
      <button class="favorite-button ${favorites.includes(tool.name) ? "active" : ""}" data-favorite="${escapeHTML(tool.name)}">
        ${favorites.includes(tool.name) ? "★" : "☆"}
      </button>
    </article>
  `).join("");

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

/* OPEN TOOL */
function openTool(name) {
  const tool = tools.find(item => item.name === name);
  if (!tool) return;

  selectedTool = tool;
  selectedFile = null;

  modalTitle.textContent = tool.name;
  modalDescription.textContent = tool.desc;

  // Tampilkan ikon platform di modal juga.
  modalIcon.innerHTML = toolIconHTML(tool);

  backdrop.classList.add("show");
  renderToolForm(tool);
}

/* TOOL FORM */
function renderToolForm(tool) {
  const urlCategory = ["YouTube","TikTok","Instagram","Facebook"].includes(tool.cat);
  const speech = tool.name === "Text to Speech";
  const info = tool.name === "File Information";
  const textTool = tool.name === "TXT Converter" || tool.name === "SRT Converter";

  let html = "";

  if (speech) {
    html = `
      <div class="tool-form">
        <label>Masukkan teks</label>
        <textarea id="speechText" placeholder="Tulis teks di sini..."></textarea>
        <label>Bahasa</label>
        <select id="speechVoice">
          <option value="id-ID">Indonesia</option>
          <option value="en-US">English</option>
        </select>
        <button class="orange-button full-button" id="processSpeech">Buat Suara →</button>
      </div>`;
  } else {
    html = `
      <div class="tool-form">
        ${urlCategory ? `
          <label>Tempel URL konten</label>
          <div class="url-input-wrap">
            <input type="url" id="mediaURL" placeholder="https://...">
            <button type="button" id="pasteURL">Tempel</button>
          </div>
          <p class="form-note">
            URL halaman media akan dikirim ke COBALT.
            Gunakan hanya konten yang kamu miliki atau memiliki izin untuk mengunduhnya.
          </p>
          <div class="form-divider">ATAU UPLOAD FILE</div>
        ` : ""}
        <label>Pilih file dari perangkat</label>
        <div class="upload-area" id="uploadArea">
          <div class="upload-icon">⇧</div>
          <strong>Klik untuk memilih file</strong>
          <small>Audio, video, atau file teks</small>
          <input type="file" id="mediaFile" accept="video/*,audio/*,.srt,.txt">
        </div>
        <div id="fileInfo"></div>
        <label>Format output</label>
        <select id="outputFormat">
          <option value="mp3">MP3 - Audio</option>
          <option value="wav">WAV - Audio</option>
          <option value="mp4">MP4 - Video</option>
          <option value="webm">WEBM - Video</option>
          <option value="gif">GIF - Animasi</option>
        </select>
        <button class="orange-button full-button" id="processMedia">Proses Sekarang →</button>
        <div id="processResult"></div>
      </div>`;
  }

  modalContent.innerHTML = html;
  setupToolEvents(tool, urlCategory, info, textTool);
}
async function loadFFmpeg() {
  if (ffmpegInstance) return ffmpegInstance;
  if (ffmpegLoading) return ffmpegLoading;

  ffmpegLoading = (async () => {
    const { FFmpeg } =
      await import("https://esm.sh/@ffmpeg/ffmpeg@0.12.10");

    const { toBlobURL } =
      await import("https://esm.sh/@ffmpeg/util@0.12.1");

    const ffmpeg = new FFmpeg();

    ffmpeg.on("progress", ({ progress }) => {
      const percent = Math.round(progress * 100);
      showResult(
        `Sedang memproses file... ${percent}%`,
        "loading"
      );
    });

    const base =
      "https://unpkg.com/@ffmpeg/core@0.12.6/dist/umd";

    await ffmpeg.load({
      coreURL: await toBlobURL(
        `${base}/ffmpeg-core.js`,
        "text/javascript"
      ),
      wasmURL: await toBlobURL(
        `${base}/ffmpeg-core.wasm`,
        "application/wasm"
      )
    });

    ffmpegInstance = ffmpeg;
    return ffmpeg;
  })();

  try {
    return await ffmpegLoading;
  } catch (error) {
    ffmpegLoading = null;
    throw error;
  }
}

/* RESULT */

function showResult(message, type = "info") {
  const result = $("processResult");
  if (!result) return;

  result.className = "process-result " + type;
  result.textContent = message;
}

/* DOWNLOAD */

function downloadResult(blob, filename) {
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = filename;

  document.body.appendChild(link);
  link.click();
  link.remove();

  setTimeout(() => URL.revokeObjectURL(url), 60000);
}

/* CONVERT FILE */

async function convertFile(file, format) {
  const ffmpeg = await loadFFmpeg();

  const extension =
    file.name.split(".").pop().toLowerCase()
      .replace(/[^a-z0-9]/g, "") || "bin";

  const input = `input.${extension}`;
  const output = `output.${format}`;

  await ffmpeg.writeFile(
    input,
    new Uint8Array(await file.arrayBuffer())
  );

  let args;

  switch (format) {
    case "mp3":
      args = [
        "-i", input,
        "-vn",
        "-b:a", "192k",
        "-y", output
      ];
      break;

    case "wav":
      args = [
        "-i", input,
        "-vn",
        "-c:a", "pcm_s16le",
        "-y", output
      ];
      break;

    case "mp4":
      args = [
        "-i", input,
        "-c:v", "libx264",
        "-preset", "ultrafast",
        "-crf", "28",
        "-c:a", "aac",
        "-y", output
      ];
      break;

    case "webm":
      args = [
        "-i", input,
        "-c:v", "libvpx",
        "-deadline", "realtime",
        "-cpu-used", "5",
        "-c:a", "libopus",
        "-y", output
      ];
      break;

    case "gif":
      args = [
        "-i", input,
        "-vf", "fps=12,scale=640:-1",
        "-y", output
      ];
      break;

    default:
      throw new Error("Format output tidak didukung.");
  }

  try {
    await ffmpeg.exec(args);

    const result = await ffmpeg.readFile(output);

    const mime = {
      mp3: "audio/mpeg",
      wav: "audio/wav",
      mp4: "video/mp4",
      webm: "video/webm",
      gif: "image/gif"
    };

    return new Blob(
      [result],
      { type: mime[format] }
    );

  } finally {
    try { await ffmpeg.deleteFile(input); } catch {}
    try { await ffmpeg.deleteFile(output); } catch {}
  }
}

/* COBALT BACKEND */

const COBALT_API =
  "https://cobalt-tools-production-f8f07d44.up.railway.app/";

function cobaltErrorMessage(payload, status) {
  const code = payload?.error?.code || payload?.text || "";

  const known = {
    "api.rate限": "Server sedang membatasi permintaan. Coba lagi nanti.",
    "fetch.fail": "Server gagal mengambil media dari sumber.",
    "youtube.video.unavailable": "Video tidak tersedia atau tidak dapat diproses.",
    "youtube.video.age": "Video memiliki batasan akses.",
    "youtube.login": "Video membutuhkan akses akun.",
    "service.not.available": "Layanan sumber sedang tidak tersedia."
  };

  if (known[code]) return known[code];
  if (status === 429) return "Terlalu banyak permintaan. Tunggu sebentar lalu coba lagi.";
  if (status === 401 || status === 403) return "Backend menolak permintaan. Periksa izin atau autentikasi server.";
  if (status >= 500) return "Backend sedang mengalami gangguan. Coba lagi nanti.";

  return code ? `COBALT: ${code}` : "Permintaan ke COBALT gagal.";
}

function showCobaltLinks(items) {
  const result = $("processResult");
  if (!result) return;

  result.className = "process-result success";
  result.replaceChildren();

  const heading = document.createElement("p");
  heading.textContent = "Hasil tersedia. Pilih file yang ingin dibuka:";
  result.appendChild(heading);

  items.forEach((item, index) => {
    if (!item || typeof item.url !== "string") return;

    let parsed;

    try {
      parsed = new URL(item.url);

      if (!["https:", "http:"].includes(parsed.protocol)) return;
    } catch {
      return;
    }

    const link = document.createElement("a");
    link.href = parsed.href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = item.label || `Buka hasil ${index + 1} →`;
    link.style.display = "block";
    link.style.marginTop = "12px";
    link.style.color = "#ff8b24";
    link.style.fontWeight = "bold";

    result.appendChild(link);
  });

  if (result.querySelectorAll("a").length === 0) {
    showResult("Server tidak mengembalikan tautan hasil yang valid.", "error");
  }
}

async function requestCobalt(url, format) {
  const audioOnly = ["mp3", "wav"].includes(format);

  const payload = {
    url,
    videoQuality: "720",
    audioFormat: format === "wav" ? "wav" : "mp3",
    audioBitrate: "128",
    downloadMode: audioOnly ? "audio" : "auto",
    filenameStyle: "pretty"
  };

  const response = await fetch(COBALT_API, {
    method: "POST",
    headers: {
      "Accept": "application/json",
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });

  let data;

  try {
    data = await response.json();
  } catch {
    throw new Error(`Respons backend bukan JSON (HTTP ${response.status}).`);
  }

  if (!response.ok || data.status === "error") {
    throw new Error(cobaltErrorMessage(data, response.status));
  }

  if (data.status === "tunnel" || data.status === "redirect") {
    if (!data.url) {
      throw new Error("Backend tidak mengirim URL hasil.");
    }

    showCobaltLinks([{
      url: data.url,
      label: `Buka / unduh ${data.filename || "hasil media"} →`
    }]);

    return data;
  }

  if (data.status === "picker" && Array.isArray(data.picker)) {
    const choices = data.picker.map((item, index) => ({
      url: item.url,
      label: `Pilihan ${index + 1} (${item.type || "media"}) →`
    }));

    showCobaltLinks(choices);
    return data;
  }

  if (data.status === "local-processing") {
    throw new Error(
      "Server mengembalikan local-processing. Backend perlu mengaktifkan mode tunnel atau frontend perlu dukungan pemrosesan lokal COBALT."
    );
  }

  throw new Error(`Status respons COBALT tidak dikenal: ${data.status || "kosong"}`);
}

/* PROCESS FILE */

async function sendForProcessing(data) {
  const button = $("processMedia");
  if (!button) return;

  const originalText = button.textContent;

  try {
    button.disabled = true;

    if (!data.file && data.url) {
      showResult("Menghubungkan ke COBALT Railway...", "loading");
      button.textContent = "Menghubungkan ke COBALT...";

      await requestCobalt(data.url, data.format);

      saveHistory(data.tool, "Permintaan URL dikirim ke COBALT");
      return;
    }

    const file = data.file;

    if (!file) {
      throw new Error("Pilih file atau masukkan URL.");
    }

    if (file.size > 100 * 1024 * 1024) {
      throw new Error("File maksimal 100 MB untuk tahap awal.");
    }

    if (data.tool === "File Information") {
      showResult(
        `Nama: ${file.name}\nUkuran: ${(file.size / 1048576).toFixed(2)} MB\nTipe: ${file.type || "Tidak diketahui"}`,
        "success"
      );

      saveHistory(data.tool, "Informasi file dibuka");
      return;
    }

    button.textContent = "Memuat mesin konversi...";
    showResult("Memuat FFmpeg. Tunggu beberapa saat...", "loading");

    const blob = await convertFile(file, data.format);

    const filename =
      "AALDIOS-" +
      file.name.replace(/\.[^.]+$/, "") +
      "." + data.format;

    const result = $("processResult");
    result.className = "process-result success";
    result.replaceChildren();

    const message = document.createElement("p");
    message.textContent = "✓ Konversi file berhasil!";

    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    link.textContent = "Download hasil →";
    link.style.display = "block";
    link.style.marginTop = "12px";
    link.style.color = "#ff8b24";
    link.style.fontWeight = "bold";

    result.append(message, link);

    saveHistory(data.tool, "Berhasil: " + filename);

  } catch (error) {
    console.error("AALDIOS Error:", error);
    showResult(error.message || "Proses gagal.", "error");

  } finally {
    button.disabled = false;
    button.textContent = originalText || "Proses Sekarang →";
  }
}
/* TOOL EVENTS */

function setupToolEvents(tool, isURLTool, isInfo, isTextTool) {
  const paste = $("pasteURL");

  if (paste) {
    paste.addEventListener("click", async () => {
      try {
        $("mediaURL").value =
          await navigator.clipboard.readText();
      } catch {
        showResult(
          "Clipboard tidak tersedia. Tempel URL secara manual.",
          "error"
        );
      }
    });
  }

  const fileInput = $("mediaFile");

  if (fileInput) {
    fileInput.addEventListener("change", () => {
      selectedFile = fileInput.files[0] || null;

      const info = $("fileInfo");
      info.textContent = "";

      if (!selectedFile) return;

      const label = document.createElement("div");
      label.className = "selected-file";
      label.textContent =
        `${selectedFile.name} (${(selectedFile.size / 1048576).toFixed(2)} MB)`;

      info.appendChild(label);
    });
  }

  const process = $("processMedia");

  if (process) {
    process.addEventListener("click", async () => {
      const url = $("mediaURL")
        ? $("mediaURL").value.trim()
        : "";

      const format = $("outputFormat").value;

      if (isURLTool && url) {
        try {
          const parsed = new URL(url);

          if (!["http:", "https:"].includes(parsed.protocol)) {
            throw new Error();
          }
        } catch {
          showResult("URL tidak valid.", "error");
          return;
        }
      }

      if (!selectedFile && !url) {
        showResult("Pilih file atau masukkan URL.", "error");
        return;
      }

      await sendForProcessing({
        file: selectedFile,
        url,
        format,
        tool: tool.name
      });
    });
  }

  const speech = $("processSpeech");

  if (speech) {
    speech.addEventListener("click", () => {
      const text = $("speechText").value.trim();
      const language = $("speechVoice").value;

      if (!text) {
        showResult("Masukkan teks terlebih dahulu.", "error");
        return;
      }

      if (!window.speechSynthesis) {
        showResult("Browser tidak mendukung fitur suara.", "error");
        return;
      }

      speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language;
      speechSynthesis.speak(utterance);

      saveHistory(tool.name, "Teks dibacakan");
    });
  }
}

/* MODAL */

function closeModal() {
  backdrop.classList.remove("show");

  if (window.speechSynthesis) {
    speechSynthesis.cancel();
  }
}

$("modalClose").addEventListener("click", closeModal);

backdrop.addEventListener("click", event => {
  if (event.target === backdrop) closeModal();
});

/* SEARCH */

search.addEventListener("input", renderTools);

/* FILTER */

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter")
      .forEach(item => item.classList.remove("active"));

    button.classList.add("active");
    currentCategory = button.dataset.category;

    renderTools();
  });
});

/* SIDEBAR */

document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    document.querySelectorAll(".nav-link")
      .forEach(item => item.classList.remove("active"));

    link.classList.add("active");

    const text = link.textContent.toLowerCase();

    if (text.includes("favorit")) {
      currentCategory = "Favorit";
      renderTools();
      $("tools").scrollIntoView({behavior:"smooth"});
    }

    if (text.includes("riwayat")) {
      $("activity").scrollIntoView({behavior:"smooth"});
    }

    if (text.includes("beranda")) {
      currentCategory = "Semua";
      renderTools();
      $("home").scrollIntoView({behavior:"smooth"});
    }
  });
});

/* NAVIGATION */

$("startButton").addEventListener("click", () => {
  $("tools").scrollIntoView({behavior:"smooth"});
});

$("allToolsButton").addEventListener("click", () => {
  currentCategory = "Semua";

  document.querySelectorAll(".filter")
    .forEach(item => item.classList.remove("active"));

  document.querySelector('[data-category="Semua"]')
    .classList.add("active");

  renderTools();
  $("tools").scrollIntoView({behavior:"smooth"});
});

/* CLEAR HISTORY */

$("clearHistory").addEventListener("click", () => {
  if (!confirm("Hapus semua riwayat?")) return;

  history = [];
  localStorage.removeItem("aal_history");
  renderHistory();
});

/* THEME */

$("themeButton").addEventListener("click", () => {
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

/* LOGIN */

$("loginButton").addEventListener("click", () => {
  modalTitle.textContent = "Login AALDIOS";
  modalDescription.textContent = "Masuk ke akun AALDIOS.";

  modalContent.innerHTML = `
    <div class="tool-form">
      <label>Email</label>
      <input type="email" placeholder="nama@email.com">

      <label>Password</label>
      <input type="password" placeholder="Password">

      <p class="form-note">
        Sistem login membutuhkan backend autentikasi.
      </p>
    </div>
  `;

  backdrop.classList.add("show");
});

/* REGISTER */

$("registerButton").addEventListener("click", () => {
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

      <p class="form-note">
        Pendaftaran membutuhkan backend autentikasi.
      </p>
    </div>
  `;

  backdrop.classList.add("show");
});

/* PRO */

$("proButton").addEventListener("click", () => {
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

console.log("AALDIOS HYBRID ENGINE loaded successfully.");
