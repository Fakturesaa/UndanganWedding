// Ubah data contoh ini sesuai acara. Tanggal menggunakan format tahun-bulan-hari.
const acara = {
  pasangan: "Sekar & Arga",
  wanita: "Sekar Ayu Larasati",
  putri: "Putri Bapak Hadi dan Ibu Ratih",
  pria: "Arga Dwi Pratama",
  putra: "Putra Bapak Budi dan Ibu Sri",
  tanggal: "2027-03-17",
  // Jam lokal WITA, gunakan HH:MM.
  akad: { mulai: "08:00", akhir: "09:00" },
  resepsi: { mulai: "11:00", akhir: "13:00" },
  tempat: "Soori Bali",
  alamat: "Banjar Dukuh, Desa Kelating, Kerambitan, Tabanan, Bali 82161, Indonesia",
  tautanPeta: "" // Kosongkan agar Google Maps mencari nama tempat dan alamat.
};

const el = id => document.getElementById(id);
document.title += " " + acara.pasangan;
for (const key of ["wanita","pria","tempat","alamat"]) {
  el(key).textContent = acara[key];
}
const hari = new Date(acara.tanggal + "T12:00:00").toLocaleDateString("id-ID", {
  weekday:"long", day:"numeric", month:"long", year:"numeric"
});
document.querySelectorAll("[data-date]").forEach(item => item.textContent = hari);
document.querySelectorAll("[data-pair]").forEach(item => item.textContent = acara.pasangan);
el("maps").href = acara.tautanPeta || "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(acara.tempat + " " + acara.alamat);
const nama = new URLSearchParams(location.search).get("to")?.trim();
if (nama) {
  el("tamu").hidden = false;
  el("tamu").textContent = "Yth. " + nama;
}

const reduce = matchMedia("(prefers-reduced-motion: reduce)");
if (!reduce.matches) {
  for(let n=0;n<16;n++){
    const petal = document.createElement("b");
    petal.style.left = (n%2 ? 75 : 0) + Math.random()*25 + "%";
    petal.style.animationDuration = 9 + Math.random()*9 + "s";
    petal.style.animationDelay = -Math.random()*15 + "s";
    el("kelopak").append(petal);
  }
  const scene = document.querySelector(".scene");
  function zoom(){
    const progress = Math.min(scrollY / innerHeight,1);
    scene.style.transform = "translateY("+progress*28+"%) scale("+(1+progress*.44)+")";
  }
  window.addEventListener("scroll",zoom,{passive:true});
  zoom();
  const observer = new IntersectionObserver(entries => {
    for(const entry of entries) if(entry.isIntersecting){
      entry.target.classList.remove("wait");
      observer.unobserve(entry.target);
    }
  });
  document.querySelectorAll(".show").forEach(item=>{
    item.classList.add("wait");
    observer.observe(item);
  });
}

const jam = waktu => waktu.replace(":", ".");
for (const id of ["akad", "resepsi"]) {
  const { mulai, akhir } = acara[id];
  el(id).textContent = jam(mulai) + " – " + jam(akhir) + " WITA";
}
const waktuAkad = acara.akad.mulai;
const target = Date.parse(acara.tanggal + "T" + waktuAkad + ":00+08:00");
function hitungMundur(){
  const s = Math.ceil((target - Date.now()) / 1000);
  if (!(s > 0)) {
    el("hitung").textContent = s <= 0 ? "Waktu akad telah tiba." : "";
    return;
  }
  const nilai = [Math.floor(s/86400), Math.floor(s/3600)%24, Math.floor(s/60)%60, s%60];
  el("hitung").innerHTML = "Menuju akad nikah<br>" +
    nilai.map((v,i)=>"<span>"+String(v).padStart(2,"0")+" "+["hari","jam","menit","detik"][i]+"</span>").join("");
  setTimeout(hitungMundur, 1000 - Date.now()%1000);
}
hitungMundur();

const musik = el("musik");
const tombol = el("suara");
musik.volume = 0.45;
function ikonMusik(){
  const label = musik.paused ? "Putar musik" : "Jeda musik";
  tombol.title = label;
  tombol.setAttribute("aria-label",label);
  el("ikon").setAttribute("d", musik.paused ? "M7 4v16l13-8Z" : "M6 4h4v16H6zM14 4h4v16h-4z");
}
musik.addEventListener("play",ikonMusik);
musik.addEventListener("pause",ikonMusik);
let sudahDipilih = false;
function putar(){
  el("pesan").textContent = "";
  musik.play().catch(err=>{
    mulaiPentas();
    if (err.name === "NotAllowedError" && !sudahDipilih) {
      const petunjuk = "Ketuk untuk menyalakan musik";
      el("pesan").textContent = petunjuk;
      function sembunyikan(){
        if (el("pesan").textContent === petunjuk) el("pesan").textContent = "";
      }
      window.addEventListener("scroll", sembunyikan, {once:true});
      setTimeout(sembunyikan, 4000);
    } else if (err.name !== "AbortError") {
      el("pesan").textContent = "Musik belum dapat diputar. Coba lagi.";
    }
    ikonMusik();
  });
}
tombol.addEventListener("click",()=>{
  sudahDipilih = true;
  if(musik.paused) putar();
  else musik.pause();
});

// Jika peramban memerlukan interaksi, gunakan sentuhan, klik, atau tombol pertama.
function interaksi(event){
  if (sudahDipilih || !musik.paused || tombol.contains(event.target)) return;
  if (event.type === "keydown" && (event.repeat || event.ctrlKey || event.metaKey || event.altKey)) return;
  putar();
}
for (const jenis of ["pointerdown","touchend","click","keydown"]) {
  document.addEventListener(jenis, interaksi, {passive:true});
}
musik.addEventListener("playing",()=>{
  el("pesan").textContent = "";
  for (const jenis of ["pointerdown","touchend","click","keydown"]) {
    document.removeEventListener(jenis, interaksi);
  }
});

const panggung = el("awal");
document.querySelector(".cover a").addEventListener("click", event => {
  if (reduce.matches || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  if (panggung.classList.contains("membuka")) return;
  panggung.classList.add("membuka", "pernah-dibuka");
  const scene = panggung.querySelector(".scene");
  const tujuan = el("mempelai");
  function lanjut(event) {
    if (event && event.animationName !== "mendekat") return;
    scene.removeEventListener("animationend", lanjut);
    clearTimeout(cadangan);
    // Gulir langsung, termasuk saat URL sudah berakhiran #mempelai.
    tujuan.focus({preventScroll:true});
    tujuan.scrollIntoView({behavior:reduce.matches ? "instant" : "smooth", block:"start"});
    setTimeout(() => panggung.classList.remove("membuka"), 1000);
    if (location.hash !== "#mempelai") history.pushState(null, "", "#mempelai");
  }
  scene.addEventListener("animationend", lanjut);
  const cadangan = setTimeout(lanjut, 1650);
});
function mulaiPentas(){
  panggung.classList.add("siap");
}
// Mulai tirai bersama suara, tanpa menunggu seluruh foto selesai dimuat.
musik.addEventListener("playing", mulaiPentas, {once:true});
musik.addEventListener("pause", mulaiPentas, {once:true});
putar();
setTimeout(mulaiPentas, 900);

 
