const SITE = "Alpi Sukrian Nasution";
const HOME_TITLE = `${SITE} — Digital Literacy Educator`;
const WA = "https://wa.me/6285165167850";
const NEW_TAB = 'target="_blank" rel="noopener noreferrer"';

const qsa = (selector) => document.querySelectorAll(selector);
const byId = (id) => document.getElementById(id);
const reduceMotion = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
const timers = new WeakMap();
const later = (el, fn, ms) => {
  clearTimeout(timers.get(el));
  timers.set(el, setTimeout(fn, ms));
};
const maskIcon = (src) =>
  `<i class="mk" aria-hidden="true" style="-webkit-mask-image:url(${src});mask-image:url(${src})"></i>`;

/* ---------- Data ---------- */

// [id, label menu, ikon, judul halaman]; halaman pertama (profil) ditulis langsung di index.html.
const PAGES = [
  ["profil", "Profil"],
  ["produk", "Produk", "ebook", "Seri Literasi Dasar"],
  ["layanan", "Layanan", "jasa", "Layanan Administratif"],
  ["edukasi", "Edukasi", "tutor", "Belajar literasi digital"],
];

// [label, nilai, tautan, ikon]
const INFO = [
  ["Tanggal lahir", "23 April 2000", "", "cal"],
  ["Email", "alfisukrian75@gmail.com", "mailto:alfisukrian75@gmail.com", "mail"],
  ["Telepon", "+62 851 6516 7850", WA, "tel"],
  ["Alamat", "Medan, Sumatera Utara", "", "pin"],
];
const INFO_ICONS = {
  cal: '<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7.5l8 6 8-6"/>',
  tel: '<path d="M6.6 3.5h2.7l1.4 4-1.8 1.3a11 11 0 0 0 5.8 5.8l1.3-1.8 4 1.4v2.7a2 2 0 0 1-2.2 2A15.5 15.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2z"/>',
  pin: '<path d="M12 21s-6.5-5.7-6.5-10.8a6.5 6.5 0 0 1 13 0C18.5 15.3 12 21 12 21z"/><circle cx="12" cy="10" r="2.3"/>',
};

// [nama, tautan, viewBox, path]
const SOCIAL = [
  [
    "Facebook",
    "https://facebook.com/alpisukrian",
    "0 0 320 512",
    "M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z",
  ],
  [
    "Instagram",
    "https://instagram.com/alpisukriannasution",
    "0 0 24 24",
    "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 5.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9zm5.5-2.2a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4z",
  ],
  [
    "X",
    "https://x.com/alpisukrian00",
    "0 0 24 24",
    "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z",
  ],
];

const DATA = {
  services: [
    {
      name: "Formulir Online",
      items: [
        {
          name: "Pembuatan Form Pendaftaran",
          price: "Rp75.000",
          desc: "Formulir online untuk kebutuhan pendaftaran peserta, anggota, kegiatan, seminar, maupun rekrutmen secara praktis dan terstruktur.",
        },
        {
          name: "Pembuatan Form Survei",
          price: "Rp75.000",
          desc: "Formulir online untuk pengumpulan data, kuesioner penelitian, survei kepuasan, maupun kebutuhan riset lainnya.",
        },
      ],
    },
    {
      name: "Data Entry",
      items: [
        {
          name: "Data Entry/Input Data",
          price: "Rp25.000",
          desc: "Penginputan dan pengolahan data dari dokumen/gambar ke Microsoft Excel atau Google Sheets secara sistematis, akurat, dan terstruktur.",
        },
        {
          name: "Rapikan Data",
          price: "Rp20.000",
          desc: "Penyesuaian format, pengelompokan kategori, pengurutan informasi, serta penyelarasan struktur data agar lebih sistematis, konsisten, dan mudah digunakan.",
        },
      ],
    },
    {
      name: "PowerPoint &amp; Google Slide",
      items: [
        {
          name: "PPT Basic",
          price: "Rp5.000",
          desc: "Pembuatan presentasi PowerPoint sederhana dengan desain rapi, profesional, dan <b>tanpa animasi</b>.",
          unit: "/hal",
        },
        {
          name: "PPT Creative",
          price: "Rp7.000",
          desc: "Pembuatan presentasi dengan dekorasi visual menarik, desain kreatif, dan <b>animasi sederhana</b>.",
          unit: "/hal",
        },
        {
          name: "PPT Premium",
          price: "Rp10.000",
          desc: "Pembuatan presentasi eksklusif dengan dekorasi profesional, <b>animasi premium</b>, dan tampilan visual yang menarik.",
          unit: "/hal",
        },
      ],
    },
    {
      name: "Pengetikan Dokumen",
      items: [
        {
          name: "Pengetikan Dokumen",
          options: [
            ["Data <b>disediakan</b> oleh pelanggan", "Rp1.500"],
            ["Data <b>tidak disediakan</b> oleh pelanggan", "Rp2.000"],
          ],
        },
      ],
    },
    {
      name: "Resume &amp; Surat Lamaran",
      items: [
        {
          name: "CV ATS-Friendly",
          price: "Rp7.000",
          desc: "Berisi data diri, pendidikan, pengalaman, dan keterampilan yang disusun sesuai standar ATS.",
        },
        {
          name: "Surat Lamaran Kerja",
          price: "Rp7.000",
          desc: "Berisi pengajuan lamaran, posisi yang dituju, dan informasi singkat mengenai kualifikasi pelamar.",
        },
        {
          name: "CV + Surat Lamaran",
          price: "Rp10.000",
          desc: "Paket CV &amp; Surat Lamaran, solusi lebih hemat untuk mendapatkan CV profesional dan surat lamaran kerja dengan harga spesial.",
          was: "Rp14.000",
        },
      ],
    },
    {
      name: "Registrasi Online",
      items: [
        {
          name: "Pendaftaran CPNS",
          price: "Rp70.000",
          desc: "Membantu pembuatan akun SSCASN, menyusun berkas pendaftaran termasuk kompresi dan konversi berkas sesuai persyaratan.",
        },
        {
          name: "Pendaftaran Guru PPG",
          price: "Rp50.000",
          desc: "Membantu proses pendaftaran mulai dari verval ijazah, penyusunan berkas, hingga lapor diri (bagi yang lulus).",
        },
        {
          name: "Pendaftaran MagangHub",
          price: "Rp35.000",
          desc: "Membantu proses pembuatan akun dan mendaftar lowongan kerja/magang di situs MagangHub Kemnaker.",
        },
      ],
    },
    {
      name: "Perbaikan Akun",
      items: [
        {
          name: "Buat Channel YouTube",
          price: "Rp25.000",
          desc: "Membantu membuat channel YouTube mulai dari pembuatan akun, pengisian deskripsi, tag, hingga pengaturan dasar channel.",
        },
        {
          name: "Buat Halaman Facebook",
          price: "Rp20.000",
          desc: "Membantu membuat Halaman Facebook mulai dari pembuatan akun, hingga melengkapi informasi dasar halaman.",
        },
        {
          name: "Perbaikan Akun FB Pro",
          price: "Rp10.000",
          desc: "Membantu mengubah pengaturan dasar metode pembayaran akun FB Pro.",
        },
      ],
    },
    {
      name: "Instal Ulang PC/Laptop",
      items: [
        {
          name: "Instal Ulang Windows",
          price: "Rp75.000",
          desc: "Instal ulang PC/Laptop ke Windows 7, 8.1, 10 &amp; 11 termasuk instalasi driver dan aplikasi-aplikasi dasar.",
        },
        {
          name: "Instal Aplikasi",
          price: "Rp10.000",
          desc: "Harga per aplikasi tidak termasuk lisensi (apabila aplikasi berbayar/langganan).",
        },
        {
          name: "Instal Driver",
          price: "Rp7.000",
          desc: "Menginstal ulang driver yang error atau tidak terdeteksi.",
        },
      ],
    },
    {
      name: "Instal Ulang Android",
      items: [
        {
          name: "Instal Ulang/Flashing Android",
          price: "Rp50.000",
          desc: "Instalasi ulang firmware Android untuk mengatasi masalah software seperti bootloop, gagal booting, dan kerusakan sistem.",
        },
        {
          name: "Factory Reset",
          price: "Rp10.000",
          desc: "Pengaturan ulang perangkat ke kondisi pabrik untuk mengatasi gangguan sistem dan mengembalikan pengaturan awal.",
        },
      ],
    },
  ],
  books: [
    ["Agama Islam", "Dasar akidah, ibadah, dan akhlak."],
    ["Bahasa Inggris", "Dasar kosakata, tata bahasa, dan percakapan."],
    ["Digital dan Teknologi", "Dasar perangkat, internet, dan literasi digital."],
    ["Ilmu Komunikasi", "Dasar proses, teori, dan praktik komunikasi."],
    ["Psikologi", "Dasar perilaku, pikiran, dan emosi manusia."],
  ],
  topics: [
    ["Dasar komputer dan Windows", "Mengenal perangkat, mengelola file, dan memakai fitur penting Windows."],
    ["Aplikasi perkantoran", "Latihan Word, Excel, PowerPoint, dan Google Workspace untuk tugas sehari-hari."],
    ["Teknologi untuk pembelajaran", "Membuat slide ajar, kuis online, dan rekap nilai dengan alat digital."],
    ["Kecerdasan buatan (AI)", "Memakai AI untuk belajar dan bekerja secara bijak, termasuk memeriksa hasilnya."],
    ["Literasi dan keamanan digital", "Mengecek informasi, menjaga data pribadi, dan mengenali penipuan online."],
    ["Solusi masalah", "Mengatasi kendala aplikasi, driver, dan pesan error yang sering muncul."],
  ],
};

/* ---------- Bagian halaman ---------- */

const orderLink = (message, label) => {
  const text = encodeURIComponent(`Halo Alpi, saya ingin memesan layanan: ${message}.`);
  return `<a class="ord" href="${WA}?text=${text}" ${NEW_TAB} aria-label="Pesan ${label} lewat WhatsApp"><span class="ot">Pesan sekarang</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>`;
};

const plain = (html) => html.replace(/<[^>]+>/g, "");

// Layanan dengan beberapa pilihan harga (options) mendapat tombol pesan per pilihan.
const serviceCard = (item) => {
  const title = `<h4>${item.name}</h4>`;
  if (item.options) {
    const rows = item.options
      .map(
        ([label, price]) =>
          `<li><span>${label}</span><b class="pc">${price}</b>${orderLink(`${item.name}, ${plain(label)} (${price})`, `${item.name}, ${plain(label)}`)}</li>`,
      )
      .join("");
    return `<article class="card prd">${title}<ul class="opt">${rows}</ul></article>`;
  }
  const unit = item.unit ? `<small>${item.unit}</small>` : "";
  const was = item.was ? `<s><span class="sr">Harga normal </span>${item.was}</s>` : "";
  return `<article class="card prd">${title}<p>${item.desc}</p><div class="pr"><b class="pc">${item.price}</b>${unit}${was}</div>${orderLink(`${item.name} (${item.price}${item.unit || ""})`, item.name)}</article>`;
};

const serviceSection = (c) =>
  `<section class="kat"><h3>${c.name}</h3><div class="grid">${c.items.map(serviceCard).join("")}</div></section>`;

const infoCards = (list) =>
  `<div class="grid">${list.map(([title, desc]) => `<div class="card exp"><b>${title}</b><div class="sub">${desc}</div></div>`).join("")}</div>`;

const renderLayanan = () =>
  `<p class="lead">Bantuan untuk urusan administrasi dan digital sehari-hari: formulir online, data entry, slide presentasi, pengetikan dokumen, CV dan surat lamaran, registrasi online, pengelolaan akun, hingga instal ulang perangkat. Pilih layanan yang dibutuhkan, lalu pesan lewat WhatsApp.</p><div data-list>${DATA.services.map(serviceSection).join("")}</div>`;

const renderProduk = () =>
  `<p class="lead">Seri ebook pengantar tentang lima cabang keilmuan: Agama Islam, Bahasa Inggris, Digital dan Teknologi, Ilmu Komunikasi, serta Psikologi. Setiap bidang dibahas dari dasarnya secara sederhana dan runtut.</p><span class="st">Sedang ditulis</span><h3>Lima cabang keilmuan</h3>${infoCards(DATA.books)}`;

const renderEdukasi = () =>
  `<p class="lead">Materi belajar teknologi untuk siswa, guru, dan masyarakat umum. Setiap topik akan dibahas di kanal YouTube secara sederhana, runtut, dan dekat dengan praktik sehari-hari.</p><span class="st">Sedang dikerjakan</span><h3>Topik yang disiapkan</h3>${infoCards(DATA.topics)}`;

const RENDER = {
  produk: renderProduk,
  layanan: renderLayanan,
  edukasi: renderEdukasi,
};

/* ---------- Susun halaman ---------- */

qsa("[data-info]").forEach((el) => {
  el.innerHTML = INFO.map(([label, value, href, icon]) => {
    const external = href.startsWith("http") ? ` ${NEW_TAB}` : "";
    const content = href ? `<a class="v" href="${href}"${external}>${value}</a>` : `<span class="v">${value}</span>`;
    return `<div class="r"><span class="ic"><svg viewBox="0 0 24 24" aria-hidden="true">${INFO_ICONS[icon]}</svg></span><div class="tx"><small>${label}</small>${content}</div></div>`;
  }).join("");
});

qsa("[data-soc]").forEach((el) => {
  el.innerHTML = SOCIAL.map(
    ([name, href, viewBox, path]) =>
      `<a class="ib" href="${href}" ${NEW_TAB} aria-label="${name}"><svg viewBox="${viewBox}" aria-hidden="true"><path fill-rule="evenodd" d="${path}"/></svg></a>`,
  ).join("");
});

const navLinks = PAGES.map(([id, label]) => `<a href="#${id}" data-n="${id}">${label}</a>`).join("");
byId("dn").innerHTML = navLinks;
byId("mn").innerHTML = navLinks;

byId("pages").innerHTML = PAGES.slice(1)
  .map(
    ([id, , icon, heading]) =>
      `<section class="pg" id="p-${id}"><div class="hd">${maskIcon(`assets/icons/${icon}.png`)}<h1>${heading}</h1></div>${RENDER[id]()}</section>`,
  )
  .join("");

/* ---------- Menu seluler ---------- */

const menu = byId("mn");
const scrim = byId("sc");
const menuButton = byId("mb");
const infoCard = byId("pc");
const whoButton = byId("who");
let openPanel = null;

const showPanel = (el, on) => {
  clearTimeout(timers.get(el));
  if (on) {
    el.classList.remove("out");
    el.classList.add("show");
  } else if (el.classList.contains("show") && !el.classList.contains("out")) {
    el.classList.add("out");
    later(el, () => el.classList.remove("show", "out"), reduceMotion() ? 0 : 210);
  }
};

const setPanel = (name) => {
  openPanel = name;
  showPanel(menu, name === "nav");
  showPanel(infoCard, name === "info");
  showPanel(scrim, name !== null);
  menuButton.setAttribute("aria-expanded", name === "nav");
  whoButton.setAttribute("aria-expanded", name === "info");
};

menuButton.onclick = () => setPanel(openPanel === "nav" ? null : "nav");
whoButton.onclick = () => setPanel(openPanel === "info" ? null : "info");
scrim.onclick = () => setPanel(null);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") setPanel(null);
});

/* ---------- Rute ---------- */

const route = () => {
  const page = PAGES.find(([id]) => id === location.hash.slice(1)) || PAGES[0];
  const [id, label, , heading] = page;
  qsa(".pg").forEach((s) => s.classList.toggle("on", s.id === `p-${id}`));
  qsa("[data-n]").forEach((a) => {
    if (a.dataset.n === id) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  // Halaman Edukasi memakai label menu karena judul halamannya berupa kalimat ajakan.
  const tabTitle = id === "edukasi" ? label : heading;
  document.title = id === "profil" ? HOME_TITLE : `${tabTitle} · ${SITE}`;
  setPanel(null);
  window.scrollTo(0, 0);
};
addEventListener("hashchange", route);
route();

// "Lewati ke konten" tidak boleh mengubah hash, karena hash dipakai untuk memilih halaman.
byId("skip").addEventListener("click", (e) => {
  e.preventDefault();
  byId("main").focus({ preventScroll: true });
  byId("main").scrollIntoView();
});

/* ---------- Tema, footer, kembali ke atas ---------- */

const root = document.documentElement;
qsa("[data-theme-toggle]").forEach((button) => {
  button.onclick = () => {
    const current = root.getAttribute("data-theme");
    const dark = current ? current === "dark" : matchMedia("(prefers-color-scheme:dark)").matches;
    const next = dark ? "light" : "dark";
    const apply = () => root.setAttribute("data-theme", next);
    if (document.startViewTransition && !reduceMotion()) document.startViewTransition(apply);
    else apply();
    try {
      localStorage.setItem("theme", next);
    } catch {}
  };
});

byId("yr").textContent = new Date().getFullYear();
byId("up").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: reduceMotion() ? "auto" : "smooth" });
});
