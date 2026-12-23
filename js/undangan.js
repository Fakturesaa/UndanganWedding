// ============================================================
//  DATA ACARA — ubah sesuai kebutuhan
// ============================================================
const acara = {
  pasangan : "Sekar & Arga",
  wanita   : "Sekar Ayu Larasati",
  putri    : "Putri Bapak Hadi Santoso dan Ibu Ratih Handayani",
  pria     : "Arga Dwi Pratama",
  putra    : "Putra Bapak Budi Prasetyo dan Ibu Sri Wahyuni",
  tanggal  : "2027-03-17",
  // Jam lokal WITA (UTC+8), format HH:MM
  akad     : { mulai: "08:00", akhir: "09:00" },
  resepsi  : { mulai: "11:00", akhir: "13:00" },
  tempat   : "Soori Bali",
  alamat   : "Banjar Dukuh, Desa Kelating, Kerambitan, Tabanan, Bali 82161, Indonesia",
  tautanPeta: "",
  // Opsional: URL publik undangan untuk tombol bagikan.
  // Kosongkan agar memakai URL halaman ini secara otomatis.
  tautanUndangan: "",
  // Tanda kasih. Ganti nomor dan pemilik. Hapus contoh: true setelah nomor bank diverifikasi.
  rekening: [
    { bank: "Bank BCA", nomor: "7455172197", contoh: true, pemilik: "Sekar Ayu Larasati" },
    { bank: "DANA", nomor: "085739087602", pemilik: "Arga Dwi Pratama" }
  ]
};

const namaDepan = nama => String(nama || "").trim().split(/\s+/)[0] || "";
const pasanganJawa = namaDepan(acara.wanita) + " lan " + namaDepan(acara.pria);

// ============================================================
//  LOVE STORY
// ============================================================
const kisah = [
  {
    tahun : "2018",
    judul : "Pertemuan Pertama",
    cerita: "Kami pertama kali bertemu di sebuah seminar budaya di Yogyakarta. Satu tatapan, satu senyum — dan waktu seolah berhenti sejenak."
  },
  {
    tahun : "2019",
    judul : "Perjalanan Bersama",
    cerita: "Dari obrolan biasa menjadi teman seperjalanan. Kami menjelajahi pantai selatan Jawa dan menemukan betapa banyak kesamaan yang kami miliki."
  },
  {
    tahun : "2021",
    judul : "Melewati Badai",
    cerita: "Jarak dan waktu menguji hubungan kami. Namun justru di situlah kami belajar bahwa cinta yang tulus tidak lekang oleh ruang dan waktu."
  },
  {
    tahun : "2024",
    judul : "Lamaran",
    cerita: "Di bawah sinar senja di tepi sawah, Arga berlutut dan bertanya. Sekar menjawab dengan air mata bahagia dan anggukan yang tulus."
  },
  {
    tahun : "2027",
    judul : "Menuju Pelaminan",
    cerita: "Kini kami siap melangkah bersama menuju babak baru kehidupan — sebagai suami dan istri, sebagai keluarga, selamanya."
  }
];

// ============================================================
//  FILOSOFI, KUTIPAN & DOA JAWA
// ============================================================
const filosofiJawa = [
  {
    jawa   : "Mbangun gapura kang kukuh iku kudu saka watu kang padhet.",
    arti   : "Membangun gerbang yang kokoh haruslah dari batu yang padat.",
    makna  : "Pernikahan yang kuat dibangun di atas pondasi kesetiaan dan kepercayaan."
  },
  {
    jawa   : "Rukun agawe santosa, crah agawe bubrah.",
    arti   : "Rukun membawa keteguhan, cekcok membawa kehancuran.",
    makna  : "Kerukunan adalah kunci langgengnya rumah tangga yang bahagia."
  },
  {
    jawa   : "Sak beja-bejane kang lali, luwih beja kang eling lan waspada.",
    arti   : "Seberuntung-beruntungnya orang yang lupa, lebih beruntung yang ingat dan waspada.",
    makna  : "Selalu ingat kepada Tuhan dan menjaga hati adalah bekal utama berumah tangga."
  }
];

const kutipanJawa = {
  jawa : "Sabar iku ingaran mustikaning laku.",
  arti : "Sabar itu disebut sebagai mutiara dari setiap langkah kehidupan.",
  makna: "Kesabaran menjadi permata berharga yang menguatkan ikatan suami dan istri."
};

const doaJawa = [
  {
    jawa: "Mugi Gusti Allah tansah maringi berkah, rahayu, lan slamet ing daleme rumah tangga iki.",
    arti: "Semoga Allah senantiasa memberikan berkah, keselamatan, dan ketentraman dalam rumah tangga ini."
  },
  {
    jawa: pasanganJawa + ", mugi tansah dadi pasangan kang setya, asih, lan sabar ing sajroning urip.",
    arti: namaDepan(acara.wanita) + " dan " + namaDepan(acara.pria) + ", semoga senantiasa menjadi pasangan yang setia, penuh kasih, dan sabar sepanjang kehidupan."
  }
];

// ============================================================
//  SUSUNAN ACARA
// ============================================================
const susunanAcara = [
  { waktu: "07.30", keterangan: "Pembukaan & Penyambutan Tamu" },
  { waktu: "08.00", keterangan: "Prosesi Akad Nikah" },
  { waktu: "09.00", keterangan: "Doa & Penutup Akad" },
  { waktu: "10.00", keterangan: "Persiapan Resepsi" },
  { waktu: "11.00", keterangan: "Resepsi Pernikahan" },
  { waktu: "12.00", keterangan: "Hiburan & Ramah Tamah" },
  { waktu: "13.00", keterangan: "Penutupan Resepsi" }
];

// ============================================================
//  HELPERS
// ============================================================
const el = id => document.getElementById(id);
const esc = teks => String(teks ?? "").replace(/[&<>"']/g, c => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[c]));
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
const panggung = el("awal");

// ============================================================
//  LOADING SCREEN
// ============================================================
let loadingDitutup = false;

function mulaiPentas() {
  if (panggung) panggung.classList.add("siap");
  tampilkanPetunjukMusik();
}

function sembunyikanLoading() {
  if (loadingDitutup) return;
  loadingDitutup = true;
  const layar = el("loading-screen");
  if (layar) {
    layar.classList.add("loaded");
    setTimeout(() => layar.remove(), 700);
  }
  // Animasi pembukaan dimulai bersamaan dengan memudarnya layar loading
  setTimeout(mulaiPentas, 150);
}

if (document.readyState === "complete") {
  setTimeout(sembunyikanLoading, 600);
} else {
  window.addEventListener("load", () => setTimeout(sembunyikanLoading, 600), { once: true });
}
// Cadangan paksa jika load lambat
setTimeout(sembunyikanLoading, 3500);

// ============================================================
//  ISI DATA DASAR
// ============================================================
document.title += " " + acara.pasangan;
for (const key of ["wanita", "pria", "tempat", "alamat", "putri", "putra"]) {
  if (el(key)) el(key).textContent = acara[key];
}
const hari = new Date(acara.tanggal + "T12:00:00").toLocaleDateString("id-ID", {
  weekday: "long", day: "numeric", month: "long", year: "numeric"
});
document.querySelectorAll("[data-date]").forEach(item => item.textContent = hari);
document.querySelectorAll("[data-pair]").forEach(item => item.textContent = acara.pasangan);

// Peta
const peta = el("maps");
if (peta) {
  peta.href = acara.tautanPeta || "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(acara.tempat + " " + acara.alamat);
}

// Nama tamu dari URL (?to=Nama%20Tamu) — aman dari HTML karena memakai textContent
const namaMentah = new URLSearchParams(location.search).get("to") || "";
const nama = namaMentah.replace(/\s+/g, " ").trim().slice(0, 80).trim();
if (nama) {
  const tamuEl = el("tamu");
  if (tamuEl) {
    tamuEl.hidden = false;
    tamuEl.textContent = "Yth. " + nama;
  }
}

// ============================================================
//  LOVE STORY TIMELINE
// ============================================================
const timelineEl = el("timeline-kisah");
if (timelineEl) {
  kisah.forEach((item, i) => {
    const div = document.createElement("div");
    div.className = "timeline-item show" + (i % 2 === 0 ? " left" : " right");
    div.innerHTML = `
      <div class="timeline-dot" aria-hidden="true"></div>
      <div class="timeline-content">
        <span class="timeline-year">${esc(item.tahun)}</span>
        <h3>${esc(item.judul)}</h3>
        <p>${esc(item.cerita)}</p>
      </div>`;
    timelineEl.appendChild(div);
  });
}

// ============================================================
//  FILOSOFI JAWA
// ============================================================
const filosofiEl = el("filosofi-list");
if (filosofiEl) {
  filosofiJawa.forEach(item => {
    const div = document.createElement("div");
    div.className = "filosofi-card show";
    div.innerHTML = `
      <div class="filosofi-ornamen" aria-hidden="true">
        <svg viewBox="0 0 100 50" width="60" height="30"><g fill="none" stroke="currentColor" stroke-width="1.4"><path d="M50 42Q34 37 34 16Q48 22 50 42M48 41Q29 42 21 29Q34 27 48 41M40 40C22 46 19 34 11 36Q6 38 11 40M33 27Q24 26 26 20Q31 19 33 27M23 33Q9 27 2 33"/><path d="M50 42Q34 37 34 16Q48 22 50 42M48 41Q29 42 21 29Q34 27 48 41M40 40C22 46 19 34 11 36Q6 38 11 40M33 27Q24 26 26 20Q31 19 33 27M23 33Q9 27 2 33" transform="translate(100) scale(-1 1)"/><path d="M50 42Q36 23 50 6Q64 23 50 42Z"/></g></svg>
      </div>
      <p class="filosofi-jawa" lang="jv"><em>"${esc(item.jawa)}"</em></p>
      <p class="filosofi-arti">${esc(item.arti)}</p>
      <p class="filosofi-makna">${esc(item.makna)}</p>`;
    filosofiEl.appendChild(div);
  });
}

// ============================================================
//  KUTIPAN JAWA
// ============================================================
const kutipanEl = el("kutipan-jawa");
if (kutipanEl) {
  kutipanEl.innerHTML = `
    <svg class="kutipan-ornamen" aria-hidden="true"><use href="#bunga" /></svg>
    <p class="kutipan-jawa-teks" lang="jv"><em>"${esc(kutipanJawa.jawa)}"</em></p>
    <p class="kutipan-jawa-arti">${esc(kutipanJawa.arti)}</p>
    <p class="kutipan-jawa-makna">${esc(kutipanJawa.makna)}</p>`;
}

// ============================================================
//  DOA JAWA
// ============================================================
const doaEl = el("doa-jawa-list");
if (doaEl) {
  doaJawa.forEach(item => {
    const div = document.createElement("div");
    div.className = "doa-jawa-item show";
    div.innerHTML = `
      <p class="doa-jawa-text" lang="jv"><em>"${esc(item.jawa)}"</em></p>
      <p class="doa-jawa-arti">${esc(item.arti)}</p>`;
    doaEl.appendChild(div);
  });
}

// ============================================================
//  SUSUNAN ACARA
// ============================================================
const susunanEl = el("susunan-list");
if (susunanEl) {
  susunanAcara.forEach(item => {
    const li = document.createElement("li");
    li.className = "acara-item show";
    li.innerHTML = `<span class="acara-waktu">${esc(item.waktu)}</span><span class="acara-ket">${esc(item.keterangan)}</span>`;
    susunanEl.appendChild(li);
  });
}

// ============================================================
//  JAM ACARA
// ============================================================
const jam = waktu => waktu.replace(":", ".");
for (const id of ["akad", "resepsi"]) {
  if (!el(id)) continue;
  const { mulai, akhir } = acara[id];
  el(id).textContent = jam(mulai) + " – " + jam(akhir) + " WITA";
}

// ============================================================
//  COUNTDOWN REAL-TIME
// ============================================================
const hitungEl = el("hitung");
const target = Date.parse(acara.tanggal + "T" + acara.akad.mulai + ":00+08:00");
const labelWaktu = ["Hari", "Jam", "Menit", "Detik"];

function mulaiCountdown() {
  if (!hitungEl) return;
  if (!Number.isFinite(target)) {
    hitungEl.textContent = "";
    return;
  }
  hitungEl.innerHTML = `<div class="countdown-label">Menuju Hari Bahagia</div><div class="countdown-boxes">` +
    labelWaktu.map((label, i) =>
      `<div class="countdown-box"><span class="countdown-num" data-cd="${i}">00</span><span class="countdown-unit">${label}</span></div>`
    ).join("") + `</div>`;
  const angka = hitungEl.querySelectorAll("[data-cd]");

  function tick() {
    const s = Math.ceil((target - Date.now()) / 1000);
    if (!(s > 0)) {
      hitungEl.innerHTML = `<div class="countdown-label">Menuju Hari Bahagia</div>` +
        `<p class="countdown-selesai">Waktu akad telah tiba.</p>`;
      return;
    }
    const nilai = [
      Math.floor(s / 86400),
      Math.floor(s / 3600) % 24,
      Math.floor(s / 60) % 60,
      s % 60
    ];
    nilai.forEach((v, i) => {
      if (angka[i]) angka[i].textContent = String(v).padStart(2, "0");
    });
    setTimeout(tick, 1000 - Date.now() % 1000);
  }
  tick();
}
mulaiCountdown();

// ============================================================
//  GOOGLE CALENDAR (waktu acara WITA / UTC+8)
// ============================================================
function keWaktuUTC(tanggal, waktu) {
  const [tahun, bulan, hariKe] = tanggal.split("-").map(Number);
  const [jamKe, menit] = waktu.split(":").map(Number);
  const utc = new Date(Date.UTC(tahun, bulan - 1, hariKe, jamKe - 8, menit, 0));
  return utc.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
}

function buatLinkKalender() {
  const mulai = keWaktuUTC(acara.tanggal, acara.akad.mulai);
  const akhir = keWaktuUTC(acara.tanggal, acara.resepsi.akhir);
  const judul = encodeURIComponent("Pernikahan " + acara.pasangan);
  const lokasi = encodeURIComponent(acara.tempat + ", " + acara.alamat);
  const detail = encodeURIComponent(
    "Undangan pernikahan " + acara.pasangan + "\n\n" +
    "Akad Nikah: " + jam(acara.akad.mulai) + " – " + jam(acara.akad.akhir) + " WITA\n" +
    "Resepsi: " + jam(acara.resepsi.mulai) + " – " + jam(acara.resepsi.akhir) + " WITA\n" +
    "Lokasi: " + acara.tempat + ", " + acara.alamat
  );
  return "https://calendar.google.com/calendar/render?action=TEMPLATE" +
    "&text=" + judul +
    "&dates=" + mulai + "/" + akhir +
    "&details=" + detail +
    "&location=" + lokasi +
    "&ctz=Asia/Makassar";
}
const gcalBtn = el("gcal-btn");
if (gcalBtn) gcalBtn.href = buatLinkKalender();

// ============================================================
//  BAGIKAN VIA WHATSAPP
// ============================================================
function tautanUndanganBersih() {
  const tetap = String(acara.tautanUndangan || "").trim();
  if (tetap) return tetap;
  const url = new URL(location.href);
  url.search = "";
  url.hash = "";
  return url.href;
}

function buatLinkWA() {
  const pesan = [
    "Yth. Bapak/Ibu/Saudara,",
    "",
    "Dengan hormat, kami mengundang kehadiran Anda pada pernikahan kami:",
    "",
    "✨ " + acara.pasangan,
    "📅 " + hari,
    "📍 " + acara.tempat,
    "",
    "Silakan buka undangan digital kami:",
    tautanUndanganBersih(),
    "",
    "Atas kehadiran dan doa restu Anda, kami ucapkan terima kasih. 🙏"
  ].join("\n");
  return "https://wa.me/?text=" + encodeURIComponent(pesan);
}
const waShare = el("wa-share");
if (waShare) waShare.href = buatLinkWA();

// ============================================================
//  ANIMASI SCROLL (IntersectionObserver)
// ============================================================
let pengamat = null;

function daftarkanShow() {
  if (reduce.matches || !("IntersectionObserver" in window)) return;
  if (!pengamat) {
    pengamat = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.remove("wait");
          pengamat.unobserve(entry.target);
        }
      }
    }, { threshold: 0.08, rootMargin: "0px 0px -5% 0px" });
  }
  document.querySelectorAll(".show").forEach(item => {
    if (item.dataset.reveal) return;
    item.dataset.reveal = "1";
    item.classList.add("wait");
    pengamat.observe(item);
  });
}

if (!reduce.matches) {
  // Kelopak
  for (let n = 0; n < 16; n++) {
    const petal = document.createElement("b");
    petal.style.left = (n % 2 ? 75 : 0) + Math.random() * 25 + "%";
    petal.style.animationDuration = 9 + Math.random() * 9 + "s";
    petal.style.animationDelay = -Math.random() * 15 + "s";
    el("kelopak")?.append(petal);
  }

  // Zoom parallax
  const scene = document.querySelector(".scene");
  if (scene) {
    function zoom() {
      const progress = Math.min(scrollY / innerHeight, 1);
      scene.style.transform = "translateY(" + progress * 28 + "%) scale(" + (1 + progress * 0.44) + ")";
    }
    window.addEventListener("scroll", zoom, { passive: true });
    zoom();
  }

  // Jeda animasi bertahap
  document.querySelectorAll(".timeline-item").forEach((item, i) => {
    item.style.transitionDelay = (i * 0.1) + "s";
  });
  document.querySelectorAll(".acara-item, .doa-jawa-item").forEach((item, i) => {
    item.style.transitionDelay = Math.min(i, 6) * 0.06 + "s";
  });

  daftarkanShow();
}

// ============================================================
//  PROGRESS SCROLL & BACK-TO-TOP
// ============================================================
const progressBar = el("scroll-progress");
const backTop = el("back-to-top");

function updateScroll() {
  const doc = document.documentElement;
  const scrolled = window.scrollY || doc.scrollTop || document.body.scrollTop || 0;
  const total = doc.scrollHeight - doc.clientHeight;
  const pct = total > 0 ? Math.min(100, Math.max(0, (scrolled / total) * 100)) : 0;
  if (progressBar) progressBar.style.width = pct + "%";
  if (backTop) backTop.hidden = scrolled < 400;
}
let scrollTick = false;
window.addEventListener("scroll", () => {
  if (scrollTick) return;
  scrollTick = true;
  requestAnimationFrame(() => {
    scrollTick = false;
    updateScroll();
  });
}, { passive: true });
window.addEventListener("resize", updateScroll, { passive: true });
updateScroll();

if (backTop) {
  backTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reduce.matches ? "auto" : "smooth" });
  });
}

// ============================================================
//  MUSIK (instrumental Jawa) — play / pause
// ============================================================
const musik = el("musik");
const tombol = el("suara");
const pesan = el("pesan");
const ikon = el("ikon");

function ikonMusik() {
  if (!tombol || !musik) return;
  const main = !musik.paused;
  tombol.classList.toggle("aktif", main);
  const label = main ? "Jeda musik" : "Putar musik";
  tombol.title = label;
  tombol.setAttribute("aria-label", label);
  tombol.setAttribute("aria-pressed", String(main));
  if (ikon) ikon.setAttribute("d", main ? "M6 4h4v16H6zM14 4h4v16h-4z" : "M7 4v16l13-8Z");
}

let pesanTimer = null;
function tampilkanPesan(teks, durasi = 4000) {
  if (!pesan) return;
  pesan.textContent = teks;
  clearTimeout(pesanTimer);
  if (durasi) {
    pesanTimer = setTimeout(() => {
      if (pesan.textContent === teks) pesan.textContent = "";
    }, durasi);
  }
}

let sudahDipilih = false;
let perluPetunjuk = false;

function tampilkanPetunjukMusik() {
  if (!perluPetunjuk || !musik || !musik.paused || sudahDipilih) return;
  tampilkanPesan("Ketuk untuk menyalakan musik");
  const sembunyikan = () => {
    if (pesan && pesan.textContent === "Ketuk untuk menyalakan musik") pesan.textContent = "";
  };
  window.addEventListener("scroll", sembunyikan, { once: true });
}

function putar() {
  if (!musik) return;
  if (pesan) pesan.textContent = "";
  const janji = musik.play();
  if (janji && typeof janji.catch === "function") {
    janji.catch(err => {
      if (err.name === "NotAllowedError" && !sudahDipilih) {
        perluPetunjuk = true;
        // Tampilkan petunjuk setelah layar loading selesai agar tidak terlewat
        if (loadingDitutup) tampilkanPetunjukMusik();
      } else if (err.name !== "AbortError") {
        tampilkanPesan("Musik belum dapat diputar. Coba lagi.");
      }
      ikonMusik();
    });
  }
}

if (musik && tombol) {
  musik.volume = 0.45;
  ikonMusik();

  function interaksi(event) {
    if (sudahDipilih || !musik.paused || tombol.contains(event.target)) return;
    if (event.type === "keydown" && (event.repeat || event.ctrlKey || event.metaKey || event.altKey)) return;
    perluPetunjuk = false;
    putar();
  }
  for (const jenis of ["pointerdown", "touchend", "click", "keydown"]) {
    document.addEventListener(jenis, interaksi, { passive: true });
  }

  musik.addEventListener("play", ikonMusik);
  musik.addEventListener("playing", () => {
    perluPetunjuk = false;
    ikonMusik();
    if (pesan) pesan.textContent = "";
    for (const jenis of ["pointerdown", "touchend", "click", "keydown"]) {
      document.removeEventListener(jenis, interaksi);
    }
  });
  musik.addEventListener("pause", ikonMusik);

  tombol.addEventListener("click", () => {
    sudahDipilih = true;
    perluPetunjuk = false;
    if (musik.paused) putar();
    else musik.pause();
  });

  putar();
}

// ============================================================
//  PEMBUKAAN (animasi tirai)
// ============================================================
const tombolBuka = document.querySelector(".cover a");
if (panggung && tombolBuka) {
  tombolBuka.addEventListener("click", event => {
    if (reduce.matches || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (panggung.classList.contains("membuka")) return;
    panggung.classList.add("membuka", "pernah-dibuka");

    const scene = panggung.querySelector(".scene");
    const tujuan = el("mempelai");
    let selesai = false;
    let cadangan;

    function lanjut(ev) {
      if (selesai) return;
      if (ev && ev.animationName && ev.animationName !== "mendekat") return;
      selesai = true;
      clearTimeout(cadangan);
      if (scene) scene.removeEventListener("animationend", lanjut);
      if (tujuan) {
        tujuan.focus({ preventScroll: true });
        tujuan.scrollIntoView({ behavior: reduce.matches ? "auto" : "smooth", block: "start" });
      }
      setTimeout(() => panggung.classList.remove("membuka"), 1000);
      if (location.hash !== "#mempelai") history.pushState(null, "", "#mempelai");
      daftarkanShow();
    }

    if (scene) scene.addEventListener("animationend", lanjut);
    cadangan = setTimeout(lanjut, 1650);
  });
}


// Tanda kasih
const metodeKasih = document.querySelectorAll(".pilih-kasih button");
const angkaKasih = document.getElementById("nomor-kasih");
const salinKasih = document.getElementById("salin-kasih");
const statusKasih = document.getElementById("status-kasih");
function tampilKasih(index) {
  const {bank, nomor, pemilik} = acara.rekening[index];
  metodeKasih.forEach((btn,i) => btn.setAttribute("aria-pressed", String(i === index)));
  document.getElementById("lembaga").textContent = bank;
  angkaKasih.textContent = nomor;
  document.getElementById("pemilik-kasih").textContent = "Atas nama " + pemilik;
  document.getElementById("contoh-kasih").hidden = !acara.rekening[index].contoh && /^\d+$/.test(nomor);
  salinKasih.textContent = index === 0 ? "Salin nomor rekening" : "Salin nomor DANA";
  statusKasih.textContent = "";
}
metodeKasih.forEach((btn,i) => btn.addEventListener("click", () => tampilKasih(i)));
tampilKasih(0);
salinKasih.addEventListener("click", async () => {
  const nomor = angkaKasih.textContent;
  try {
    await navigator.clipboard.writeText(nomor);
    if (angkaKasih.textContent === nomor) statusKasih.textContent = "Nomor tersalin.";
  } catch {
    if (angkaKasih.textContent !== nomor) return;
    const rentang = document.createRange();
    rentang.selectNodeContents(angkaKasih);
    const pilihan = window.getSelection();
    pilihan.removeAllRanges();
    pilihan.addRange(rentang);
    statusKasih.textContent = "Silakan salin nomor yang dipilih.";
  }
});
