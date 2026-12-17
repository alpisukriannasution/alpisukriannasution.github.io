var IC = {
  jasa: "assets/icons/jasa.png",
  ebook: "assets/icons/ebook.png",
  tutor: "assets/icons/tutor.png",
  gadget: "assets/icons/gadget.png",
  app: "assets/icons/app.png",
};
var P = [
  ["profil", "Profil"],
  ["produk", "Produk", "ebook", "Koleksi ebook mini"],
  ["layanan", "Layanan", "jasa", "Jasa layanan administratif"],
  ["edukasi", "Edukasi", "tutor", "Tutorial digital dan teknologi"],
  ["afiliasi", "Afiliasi", "gadget", "Rekomendasi gadget"],
  ["aplikasi", "Aplikasi", "app", "Aplikasi Android ringan offline"],
];
var INFO = [
  ["Tanggal lahir", "23 April 2000", "", "cal"],
  ["Email", "alfisukrian75@gmail.com", "mailto:alfisukrian75@gmail.com", "mail"],
  ["Telepon", "+62 851 6516 7850", "https://wa.me/6285165167850", "tel"],
  ["Alamat", "Medan, Sumatera Utara", "", "pin"],
];
var GL = {
  cal: '<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7.5l8 6 8-6"/>',
  tel: '<path d="M6.6 3.5h2.7l1.4 4-1.8 1.3a11 11 0 0 0 5.8 5.8l1.3-1.8 4 1.4v2.7a2 2 0 0 1-2.2 2A15.5 15.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2z"/>',
  pin: '<path d="M12 21s-6.5-5.7-6.5-10.8a6.5 6.5 0 0 1 13 0C18.5 15.3 12 21 12 21z"/><circle cx="12" cy="10" r="2.3"/>',
};
var SOCURL = {
  Facebook: "https://facebook.com/alpisukrian",
  Instagram: "https://instagram.com/alpisukriannasution",
  X: "https://x.com/alpisukrian00",
};
var SOC = [
  [
    "Facebook",
    "0 0 320 512",
    "M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z",
  ],
  [
    "Instagram",
    "0 0 24 24",
    "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 5.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9zm5.5-2.2a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4z",
  ],
  [
    "X",
    "0 0 24 24",
    "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z",
  ],
];
var $ = function (s, r) {
  return (r || document).querySelectorAll(s);
};
document.querySelectorAll("[data-info]").forEach(function (e) {
  e.innerHTML = INFO.map(function (i) {
    return (
      '<div class="r"><span class="ic"><svg viewBox="0 0 24 24" aria-hidden="true">' +
      GL[i[3]] +
      '</svg></span><div class="tx"><small>' +
      i[0] +
      "</small>" +
      (i[2]
        ? '<a class="v" href="' +
          i[2] +
          '"' +
          (i[2].indexOf("http") == 0 ? ' target="_blank" rel="noopener noreferrer"' : "") +
          ">" +
          i[1] +
          "</a>"
        : '<span class="v">' + i[1] + "</span>") +
      "</div></div>"
    );
  }).join("");
});
document.querySelectorAll("[data-soc]").forEach(function (e) {
  e.innerHTML = SOC.filter(function (s) {
    return SOCURL[s[0]];
  })
    .map(function (s) {
      return (
        '<a class="ib" href="' +
        SOCURL[s[0]] +
        '" target="_blank" rel="noopener noreferrer" aria-label="' +
        s[0] +
        '"><svg viewBox="' +
        s[1] +
        '" aria-hidden="true"><path fill-rule="evenodd" d="' +
        s[2] +
        '"/></svg></a>'
      );
    })
    .join("");
});
var nav = P.map(function (p) {
  return '<a href="#' + p[0] + '" data-n="' + p[0] + '">' + p[1] + "</a>";
}).join("");
$("#dn")[0].innerHTML = nav;
$("#mn")[0].innerHTML = nav;
$("#pages")[0].innerHTML = P.slice(1)
  .map(function (p) {
    return (
      '<section class="pg" id="p-' +
      p[0] +
      '"><div class="hd"><span class="tile"><i style="-webkit-mask:url(' +
      IC[p[2]] +
      ") center/contain no-repeat;mask:url(" +
      IC[p[2]] +
      ') center/contain no-repeat"></i></span><h1 style="font-size:28px">' +
      p[3] +
      "</h1></div></section>"
    );
  })
  .join("");
(function () {
  var L = document.getElementById("p-layanan");
  if (!L) return;
  var hd = L.querySelector(".hd").outerHTML;
  var wa = function (t) {
    return "https://wa.me/6285165167850?text=" + encodeURIComponent(t);
  };
  var C = [
    [
      "Perbaikan akun",
      [
        [
          "Buat Channel YouTube",
          "Rp25.000",
          "Membantu membuat channel YouTube mulai dari pembuatan akun, pengisian deskripsi, tag, hingga pengaturan dasar channel.",
        ],
        [
          "Buat Halaman Facebook",
          "Rp20.000",
          "Membantu membuat Halaman Facebook mulai dari pembuatan akun, hingga melengkapi informasi dasar halaman.",
        ],
        ["Perbaikan Akun FB Pro", "Rp10.000", "Membantu mengubah pengaturan dasar metode pembayaran akun FB Pro."],
      ],
    ],
    [
      "Instal ulang PC dan laptop",
      [
        [
          "Instal Ulang Windows",
          "Rp75.000",
          "Instal ulang PC/Laptop ke Windows 7, 8.1, 10 dan 11 termasuk instalasi driver dan aplikasi-aplikasi dasar.",
        ],
        [
          "Instal Aplikasi",
          "Rp10.000/aplikasi",
          "Harga per aplikasi, tidak termasuk lisensi (apabila aplikasi berbayar/langganan).",
        ],
        ["Install Driver", "Rp7.000", "Menginstal ulang driver yang error atau tidak terdeteksi."],
      ],
    ],
    [
      "Makalah dan dokumen",
      [
        [
          "Pengetikan Dokumen",
          "",
          "Pengetikan ulang dokumen (dari tulisan tangan, foto, scan, atau file lain) ke Microsoft Word atau Google Docs dengan format rapi, sesuai kaidah penulisan, dan siap cetak. Harga per halaman.",
          [
            [
              "Data disediakan pelanggan",
              "Rp1.500/hal",
              "Pelanggan menyediakan materi lengkap yang akan diketik, fokus pada pengetikan dan perapian format.",
            ],
            [
              "Data tidak disediakan pelanggan",
              "Rp2.000/hal",
              "Membantu mencari dan menyusun materi berdasarkan topik atau kebutuhan, lalu mengetiknya menjadi dokumen utuh.",
            ],
          ],
        ],
        [
          "Pembuatan Makalah",
          "",
          "Penyusunan makalah lengkap dengan struktur akademik (cover, kata pengantar, daftar isi, pendahuluan, pembahasan, penutup, dan daftar pustaka) serta format yang rapi dan siap dikumpulkan. Harga per halaman.",
          [
            [
              "Data disediakan pelanggan",
              "Rp2.500/hal",
              "Makalah disusun dari materi, referensi, atau bahan yang sudah disiapkan pelanggan.",
            ],
            [
              "Data tidak disediakan pelanggan",
              "Rp3.500/hal",
              "Makalah disusun dari awal, termasuk riset materi dan penyusunan referensi sesuai topik yang diminta.",
            ],
          ],
        ],
      ],
    ],
    [
      "Resume dan surat lamaran",
      [
        [
          "CV ATS-Friendly",
          "Rp7.000",
          "Berisi data diri, pendidikan, pengalaman, dan keterampilan yang disusun sesuai standar ATS.",
        ],
        [
          "Surat Lamaran Kerja",
          "Rp7.000",
          "Berisi pengajuan lamaran, posisi yang dituju, dan informasi singkat mengenai kualifikasi pelamar.",
        ],
        [
          "CV + Surat Lamaran",
          "Rp10.000",
          "Harga normal Rp14.000. Paket CV dan surat lamaran, solusi lebih hemat untuk mendapatkan CV profesional dan surat lamaran kerja dengan harga spesial.",
        ],
      ],
    ],
    [
      "Skripsi dan tugas akhir",
      [
        [
          "Skripsi Full BAB I s/d V",
          "Rp999.000",
          "Menyusun skripsi dari BAB I sampai BAB V hingga naik sidang. Termasuk revisi gratis selama pengerjaan.",
        ],
        [
          "Proposal BAB I–III",
          "Rp499.000",
          "Menyusun proposal penelitian dari BAB I sampai BAB III. Revisi dapat dikenakan biaya tambahan sesuai tingkat kesulitan.",
        ],
        [
          "Skripsi BAB IV dan V",
          "Rp599.000",
          "Menyusun dan mengolah data penelitian di BAB IV, serta kesimpulan dan saran di BAB V. Revisi dapat dikenakan biaya tambahan sesuai tingkat kesulitan.",
        ],
      ],
    ],
    [
      "Instal ulang Android",
      [
        [
          "Install Ulang/Flashing Android",
          "Rp50.000",
          "Instalasi ulang firmware Android untuk mengatasi masalah software seperti bootloop, gagal booting, dan kerusakan sistem.",
        ],
        [
          "Factory Reset",
          "Rp10.000",
          "Pengaturan ulang perangkat ke kondisi pabrik untuk mengatasi gangguan sistem dan mengembalikan pengaturan awal.",
        ],
      ],
    ],
    [
      "PowerPoint dan Google Slide",
      [
        [
          "PPT Basic",
          "Rp5.000/hal",
          "Presentasi PowerPoint sederhana dengan desain rapi, profesional, dan tanpa animasi.",
        ],
        [
          "PPT Creative",
          "Rp7.000/hal",
          "Presentasi dengan dekorasi visual menarik, desain kreatif, dan animasi sederhana.",
        ],
        [
          "PPT Premium",
          "Rp10.000/hal",
          "Presentasi eksklusif dengan dekorasi profesional, animasi premium, dan tampilan visual yang menarik.",
        ],
      ],
    ],
    [
      "Registrasi online",
      [
        [
          "Pendaftaran CPNS",
          "Rp70.000",
          "Membantu pembuatan akun SSCASN, menyusun berkas pendaftaran termasuk kompresi dan konversi berkas sesuai persyaratan.",
        ],
        [
          "Pendaftaran Guru PPG",
          "Rp50.000",
          "Membantu proses pendaftaran mulai dari verval ijazah, penyusunan berkas, hingga lapor diri (bagi yang lulus).",
        ],
        [
          "Pendaftaran MagangHub",
          "Rp35.000",
          "Membantu proses pembuatan akun dan mendaftar lowongan kerja/magang di situs MagangHub Kemnaker.",
        ],
      ],
    ],
    [
      "Formulir online",
      [
        [
          "Pembuatan Form Pendaftaran",
          "Rp75.000",
          "Formulir online untuk pendaftaran peserta, anggota, kegiatan, seminar, maupun rekrutmen secara praktis dan terstruktur.",
        ],
        [
          "Pembuatan Form Survei",
          "Rp75.000",
          "Formulir online untuk pengumpulan data, kuesioner penelitian, survei kepuasan, maupun kebutuhan riset lainnya.",
        ],
      ],
    ],
    [
      "Data entry",
      [
        [
          "Data Entry/Input Data",
          "Rp25.000",
          "Penginputan dan pengolahan data dari dokumen/gambar ke Microsoft Excel atau Google Sheets secara sistematis, akurat, dan terstruktur.",
        ],
        [
          "Rapikan Data",
          "Rp20.000",
          "Penyesuaian format, pengelompokan kategori, pengurutan informasi, dan penyelarasan struktur data agar lebih sistematis, konsisten, dan mudah digunakan.",
        ],
      ],
    ],
  ];
  var card = function (i) {
    var m = function (t) {
        return wa("Halo Alpi, aku ingin memesan layanan: " + t + ".");
      },
      a = 'target="_blank" rel="noopener noreferrer"';
    var ord = function (t, l) {
      return (
        '<a class="ord" href="' +
        m(t) +
        '" ' +
        a +
        ' aria-label="Pesan ' +
        l +
        ' lewat WhatsApp"><span class="ot">Pesan sekarang</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>'
      );
    };
    if (i[3])
      return (
        '<div class="card exp pd"><div class="eh"><b>' +
        i[0] +
        '</b></div><div class="sub">' +
        i[2] +
        "</div>" +
        i[3]
          .map(function (s) {
            return (
              '<div class="sr"><div class="sh"><b>' +
              s[0] +
              '</b><span class="pc">' +
              s[1] +
              '</span></div><div class="sd">' +
              s[2] +
              "</div>" +
              ord(i[0] + ", " + s[0] + " (" + s[1] + ")", i[0] + ", " + s[0]) +
              "</div>"
            );
          })
          .join("") +
        "</div>"
      );
    return (
      '<div class="card exp pd"><div class="eh"><b>' +
      i[0] +
      '</b><span class="pc">' +
      i[1] +
      '</span></div><div class="sub">' +
      i[2] +
      "</div>" +
      ord(i[0] + " (" + i[1] + ")", i[0]) +
      "</div>"
    );
  };
  var W = [
    [
      "Langkah 1",
      "Ceritakan kebutuhanmu",
      "Kirim pesan singkat lewat WhatsApp, lampirkan contoh berkas dan ketentuan apabila ada.",
    ],
    [
      "Langkah 2",
      "Sepakati lingkup dan tenggat",
      "Aku jelaskan apa yang akan dikerjakan, estimasi waktu, dan biayanya sebelum mulai.",
    ],
    ["Langkah 3", "Pengerjaan", "Dikerjakan rapi dan teliti, dengan kabar perkembangan bila pekerjaannya panjang."],
    ["Langkah 4", "Serah terima dan revisi", "Hasil dikirim, dan revisi ringan sesuai kesepakatan dibantu sampai pas."],
  ];
  L.innerHTML =
    hd +
    '<p class="lead">Bantuan untuk tugas akademik, dokumen, presentasi, dan lamaran kerja, sampai pendaftaran online, data entry, serta perbaikan akun dan perangkat. Dikerjakan rapi dan tepat waktu. Tekan tombol Pesan pada layanan yang kamu butuhkan untuk memesan lewat WhatsApp.</p><span class="st ok">Terima pesanan lewat WhatsApp</span>' +
    (function () {
      var O = [
        "Skripsi dan tugas akhir",
        "Makalah dan dokumen",
        "PowerPoint dan Google Slide",
        "Resume dan surat lamaran",
        "Registrasi online",
        "Formulir online",
        "Data entry",
        "Perbaikan akun",
        "Instal ulang Android",
        "Instal ulang PC dan laptop",
      ];
      return O.map(function (n, i) {
        var c = C.filter(function (x) {
          return x[0] === n;
        })[0];
        return (
          '<section class="cat" id="k-' +
          i +
          '"><h3>' +
          c[0] +
          '</h3><div class="cg c' +
          c[1].length +
          '">' +
          c[1].map(card).join("") +
          "</div></section>"
        );
      }).join("");
    })() +
    '<h3>Alur kerja</h3><div class="card exp"><ol class="tl">' +
    W.map(function (w) {
      return '<li><span class="tag">' + w[0] + "</span><b>" + w[1] + "</b><small>" + w[2] + "</small></li>";
    }).join("") +
    "</ol></div>" +
    '<p class="note">Tekan tombol Pesan untuk melanjutkan lewat WhatsApp. Tanya dulu, tanpa kewajiban memesan.</p>';
})();
(function () {
  var L = document.getElementById("p-produk");
  if (!L) return;
  var hd = L.querySelector(".hd").outerHTML;
  var B = [
    ["Ringkas", "Tiap ebook bisa dibaca dalam sekali duduk, tanpa bertele-tele."],
    ["Praktis", "Ada langkah yang bisa langsung dicoba setelah membaca."],
    ["Ramah ponsel", "Format ringan dan nyaman dibaca di layar kecil."],
  ];
  L.innerHTML =
    hd +
    '<p class="lead">Ebook mini dalam tiga kategori: Islam, Bahasa Inggris, serta dunia digital dan teknologi. Ditulis ringkas supaya bisa dibaca dalam sekali duduk dan langsung dipraktikkan.</p><span class="st">Sedang ditulis</span><h3>Kenapa ebook mini</h3><ul class="pts">' +
    B.map(function (b) {
      return "<li><b>" + b[0] + ".</b> " + b[1] + "</li>";
    }).join("") +
    "</ul>" +
    '<p class="note">Ebook diunduh sekali dan bisa dibaca kapan saja.</p>' +
    '<div class="acts"><a class="btn" href="https://wa.me/6285165167850?text=' +
    encodeURIComponent(
      "Halo Alpi, aku tertarik dengan ebook mini di situsmu. Tolong kabari aku saat sudah terbit ya.\n\nKategori yang kuminati: (Agama Islam / Bahasa Inggris / Digital dan teknologi)",
    ) +
    '" target="_blank" rel="noopener noreferrer">Kabari saya saat terbit</a></div>';
})();
(function () {
  var L = document.getElementById("p-edukasi");
  if (!L) return;
  var hd = L.querySelector(".hd").outerHTML;
  var T = [
    ["Tutorial Windows dan aplikasi", "Panduan memakai Windows dan berbagai aplikasi komputer."],
    ["Tips produktivitas", "Trik supaya pekerjaan digital sehari-hari lebih cepat dan efisien."],
    ["Solusi masalah", "Mengatasi kendala Windows, aplikasi, driver, dan berbagai pesan error."],
    ["Optimasi dan konfigurasi", "Meningkatkan performa dan mengatur komputer sesuai kebutuhan."],
    ["Fitur Windows", "Cara mengatur dan memaksimalkan fitur bawaan Windows."],
    ["Rekomendasi alat", "Pilihan aplikasi dan kiat untuk menunjang produktivitas digital."],
    ["Berita teknologi", "Kabar, wawasan, dan perkembangan terbaru di dunia teknologi."],
  ];
  L.innerHTML =
    hd +
    '<p class="lead">Tutorial, tips, dan solusi seputar Windows, aplikasi komputer, dan produktivitas digital, sampai kabar teknologi terbaru. Semuanya akan dimuat di kanal YouTube, dijelaskan langkah demi langkah dengan bahasa sehari-hari supaya mudah diikuti dan langsung bisa dipraktikkan.</p><span class="st">Sedang dikerjakan</span><h3>Yang akan ada di kanal</h3>' +
    T.map(function (t) {
      return '<div class="card exp"><div class="eh"><b>' + t[0] + '</b></div><div class="sub">' + t[1] + "</div></div>";
    }).join("") +
    '<p class="note">Semua materi dibuat ringkas dan jelas, tanpa istilah yang bikin bingung.</p>';
})();
(function () {
  var L = document.getElementById("p-aplikasi");
  if (!L) return;
  var hd = L.querySelector(".hd").outerHTML;
  var A = [
    [
      "assets/icons/app-kalkulator.png",
      "Kalkulator",
      "1.2.1",
      "Kalkulator satu layar yang menghitung langsung saat kamu mengetik.",
      [
        "Perhitungan presisi: 0,1 + 0,2 tepat 0,3",
        "Persen kontekstual dan kurung otomatis",
        "Kursor beranimasi dan umpan balik getar",
      ],
      "GPL-3.0, dari OpenCalc karya clementwzk",
    ],
    [
      "assets/icons/app-kamus-inggris.png",
      "Kamus Inggris",
      "1.4",
      "Kamus dua arah Inggris–Indonesia yang berjalan sepenuhnya di perangkat.",
      [
        "Hasil muncul seketika saat mengetik",
        "Mengenali bentuk turunan seperti “running”",
        "Pengucapan lewat text-to-speech perangkat",
      ],
      "Belum berlisensi terbuka, dari Kamus-Inggris-Indonesia karya abdularis",
    ],
    [
      "assets/icons/app-kbbi.png",
      "KBBI",
      "1.3.2",
      "Kamus bahasa Indonesia luring dengan 190.273 entri.",
      [
        "Suku kata, pelafalan, dan definisi bernomor",
        "Kata berimbuhan seperti “bukunya” tetap ketemu",
        "Contoh dan turunan dibuka dengan sekali ketuk",
      ],
      "Hak cipta dilindungi; tata letak kamus dari Kamus-Inggris-Indonesia karya abdularis",
    ],
    [
      "assets/icons/app-catatan.png",
      "Catatan",
      "1.2",
      "Catatan minimalis dan ringan, datanya hanya tersimpan di perangkat.",
      ["Format teks dan daftar centang", "Sematkan, cari, dan pilih banyak catatan", "Ekspor ke TXT, JSON, atau HTML"],
      "GPL-3.0, dari Notally karya Om Godse",
    ],
    [
      "assets/icons/app-alat-pdf.png",
      "Alat PDF",
      "1.4.1",
      "Pengelola PDF yang tidak pernah mengubah berkas asli.",
      [
        "Baca, putar, urutkan, ekstrak, dan hapus halaman",
        "Gabung PDF dan gambar, kompres ukuran berkas",
        "Lihat dan ubah metadata dokumen",
      ],
      "Apache 2.0, dari PDF Toolkit karya Narisetti Chaitanya Naidu",
    ],
    [
      "assets/icons/app-konverter-satuan.png",
      "Konverter Satuan",
      "1.2",
      "Konversi 85 satuan dalam 9 kategori.",
      [
        "Konversi dua arah dengan keypad sendiri",
        "Faktor satuan memakai definisi eksak",
        "Mengingat satuan terakhir per kategori",
      ],
      "Apache 2.0, dari Unit Converter Ultimate karya Phil Shadlyn",
    ],
  ];
  var card = function (a) {
    var m = "url(" + a[0] + ") center/contain no-repeat";
    return (
      '<div class="card exp"><div style="display:flex;align-items:center;gap:12px;margin-bottom:8px"><i aria-hidden="true" style="width:32px;height:32px;flex:none;background:var(--ink);-webkit-mask:' +
      m +
      ";mask:" +
      m +
      '"></i><div class="eh" style="flex:1"><b>' +
      a[1] +
      '</b><span class="tag">Versi ' +
      a[2] +
      '</span></div></div><div class="sub">' +
      a[3] +
      '</div><ul class="bl">' +
      a[4]
        .map(function (x) {
          return "<li>" + x + "</li>";
        })
        .join("") +
      '</ul><div class="tag" style="margin-top:10px">' +
      a[5] +
      '</div><div class="acts" style="margin-top:12px"><a class="btn" href="https://github.com/alpisukriannasution/' +
      {
        Kalkulator: "ASNCalc.",
        "Kamus Inggris": "ASNDict.",
        KBBI: "ASNKBBI",
        Catatan: "ASNNote",
        "Alat PDF": "ASNPDF",
        "Konverter Satuan": "ASNUnit",
      }[a[1]] +
      '" target="_blank" rel="noopener noreferrer" aria-label="Repo GitHub ' +
      a[1] +
      '">Lihat di GitHub</a></div></div>'
    );
  };
  L.innerHTML =
    hd +
    '<p class="lead">Enam aplikasi utilitas Android berbahasa Indonesia yang berjalan sepenuhnya offline. Dibuat dari proyek sumber terbuka, lalu dirapikan dan dikembangkan supaya punya tampilan dan pengalaman yang seragam.</p><h3>Daftar aplikasi</h3>' +
    A.map(card).join("") +
    '<p class="note">Atribusi pemilik asli dicantumkan di repositori masing-masing aplikasi. Pengembangan baru dan modifikasi © 2026 Alpi Sukrian Nasution.</p>';
})();
(function () {
  var L = document.getElementById("p-afiliasi");
  if (!L) return;
  var hd = L.querySelector(".hd").outerHTML;
  var I = {
      cpu: '<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="10" y="10" width="4" height="4"/><path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3"/>',
      gpu: '<rect x="3" y="6" width="18" height="11" rx="2"/><circle cx="12" cy="11.5" r="2.5"/><path d="M7 17v3M11 17v3"/>',
      ram: '<rect x="3" y="7" width="18" height="9" rx="1.5"/><path d="M7 10v3M11 10v3M15 10v3M6 16v2M10 16v2M14 16v2M18 16v2"/>',
      disk: '<ellipse cx="12" cy="5.5" rx="7" ry="2.5"/><path d="M5 5.5v13c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-13M5 12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5"/>',
      phone: '<rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M11 6h2"/>',
      tablet: '<rect x="3" y="5" width="18" height="14" rx="2.5"/>',
      cam: '<rect x="3" y="6" width="18" height="14" rx="3"/><path d="M8 6l1.5-2.5h5L16 6"/><circle cx="12" cy="13" r="3.5"/>',
      selfie:
        '<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="12" cy="10" r="2.5"/><path d="M7.5 20c.5-3 2.3-4.5 4.5-4.5s4 1.5 4.5 4.5"/>',
      batt: '<rect x="7" y="5" width="10" height="16" rx="2"/><path d="M10 3h4"/>',
      bolt: '<path d="M13 3L5 13.5h6L10 21l8-10.5h-6z"/>',
      laptop: '<rect x="5" y="5" width="14" height="10" rx="1.5"/><path d="M3 19h18"/>',
      weight: '<path d="M7 9h10l2 11H5z"/><circle cx="12" cy="6" r="2.5"/>',
      wifi: '<path d="M3 9a13 13 0 0 1 18 0M6 12.500a8.500 8.500 0 0 1 12 0M9 16a4 4 0 0 1 6 0"/><path d="M12 19.500h.01"/>',
      watch:
        '<circle cx="12" cy="12" r="6"/><path d="M9 6.500L10 3h4l1 3.500M9 17.500L10 21h4l1-3.500M12 9.500V12l2 1"/>',
      layers: '<path d="M12 3l9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5"/>',
      ruler: '<rect x="3" y="8" width="18" height="8" rx="1.5"/><path d="M7 8v3M11 8v3M15 8v3"/>',
      gps: '<path d="M12 21s-6.500-5.700-6.500-10.800a6.500 6.500 0 0 1 13 0C18.500 15.300 12 21 12 21z"/><circle cx="12" cy="10" r="2.300"/>',
      health: '<path d="M3 12h4l2.500-6 4 12 2.500-6h5"/>',
      water: '<path d="M12 3s6.500 7 6.500 11.500a6.500 6.500 0 0 1-13 0C5.500 10 12 3 12 3z"/>',
      bt: '<path d="M7 7.500l10 9-5 4.500v-18l5 4.500-10 9"/>',
      spk: '<path d="M4 9h4l5-4v14l-5-4H4zM16.500 9a4 4 0 0 1 0 6"/>',
      anc: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="4" y="14" width="4" height="6" rx="1.500"/><rect x="16" y="14" width="4" height="6" rx="1.500"/>',
      codec: '<path d="M4 10v4M8 7v10M12 4v16M16 8v8M20 11v2"/>',
      case: '<rect x="3" y="6" width="18" height="12" rx="6"/><path d="M3 12h18"/>',
      shield: '<path d="M12 3l8 3v6c0 5-3.500 7.800-8 9-4.500-1.200-8-4-8-9V6z"/>',
      spark: '<path d="M10 4l2 6 6 2-6 2-2 6-2-6-6-2 6-2zM18 15v6M15 18h6"/>',
    },
    R = [
      [
        ["cpu", "Prosesor"],
        ["ram", "RAM"],
        ["disk", "Penyimpanan"],
        ["phone", "Layar"],
        ["cam", "Kamera belakang"],
        ["selfie", "Kamera depan"],
        ["batt", "Baterai"],
        ["bolt", "Pengisian daya"],
      ],
      [
        ["cpu", "Prosesor"],
        ["ram", "RAM"],
        ["disk", "Penyimpanan"],
        ["tablet", "Layar"],
        ["cam", "Kamera belakang"],
        ["selfie", "Kamera depan"],
        ["batt", "Baterai"],
        ["bolt", "Pengisian daya"],
      ],
      [
        ["cpu", "Prosesor"],
        ["gpu", "Grafis"],
        ["ram", "RAM"],
        ["disk", "Penyimpanan"],
        ["laptop", "Layar"],
        ["batt", "Baterai"],
        ["weight", "Bobot"],
        ["wifi", "Konektivitas"],
      ],
      [
        ["watch", "Layar"],
        ["layers", "Material"],
        ["ruler", "Ukuran dan bobot"],
        ["batt", "Baterai"],
        ["gps", "GPS"],
        ["health", "Fitur kesehatan"],
        ["water", "Ketahanan air"],
        ["bt", "Konektivitas dan OS"],
      ],
      [
        ["spk", "Driver"],
        ["anc", "ANC"],
        ["bt", "Bluetooth"],
        ["codec", "Codec"],
        ["batt", "Baterai earbud"],
        ["case", "Baterai dengan case"],
        ["shield", "Ketahanan"],
        ["spark", "Fitur"],
      ],
    ],
    A = [
      [
        0,
        "Apple iPhone 18 Pro Max",
        "Ponsel 6,9 inci",
        [
          "Apple A20 Pro",
          "Tidak dirilis Apple",
          "256 GB - 2 TB",
          '6,9" Super Retina XDR OLED 120Hz',
          "48 MP + 48 MP + 48 MP",
          "18 MP",
          "Video hingga 45 jam",
          "60W + MagSafe 25W",
        ],
        "https://s.shopee.co.id/1CduMsH7X",
        "assets/produk/apple-iphone-18-pro-max.webp",
      ],
      [
        0,
        "Infinix HOT 70",
        "Ponsel 6,78 inci",
        [
          "MediaTek Helio G100",
          "4 - 8 GB",
          "128 - 256 GB",
          '6,78" HD+ 120Hz',
          "50 MP",
          "8 MP",
          "6.000 mAh",
          "45W + Reverse 10W",
        ],
        "https://s.shopee.co.id/1Li1VlDCLQ",
        "assets/produk/infinix-hot-70.webp",
      ],
      [
        0,
        "iQOO Z11",
        "Ponsel 6,83 inci",
        [
          "Qualcomm Snapdragon 7s",
          "8 - 12 GB",
          "256 GB",
          '6,83" 1,5K 144Hz',
          "50 MP (OIS)",
          "32 MP",
          "9.020 mAh",
          "90W FlashCharge",
        ],
        "https://s.shopee.co.id/80EvSA0xQw",
        "assets/produk/iqoo-z11.webp",
      ],
      [
        0,
        "itel POWER 80",
        "Ponsel 6,78 inci",
        [
          "Unisoc T7250 (Octa-core)",
          "4 GB + 4 GB",
          "128 GB",
          '6,78" IPS HD+ 120Hz',
          "50 MP AI Camera",
          "8 MP",
          "7.000 mAh",
          "18W + Reverse Charging",
        ],
        "https://s.shopee.co.id/1CdvUrdNS",
        "assets/produk/itel-power-80.webp",
      ],
      [
        0,
        "Motorola Signature",
        "Ponsel 6,8 inci",
        [
          "Qualcomm Snapdragon 8",
          "12 - 16 GB",
          "256 GB - 1 TB",
          '6,8" LTPO AMOLED 165Hz',
          "50 MP (OIS)",
          "50 MP",
          "5.200 mAh",
          "90W + Wireless 50W",
        ],
        "https://s.shopee.co.id/AAJROo7Lqt",
        "assets/produk/motorola-signature.webp",
      ],
      [
        0,
        "OPPO Find X9 Ultra",
        "Ponsel 6,82 inci",
        [
          "Qualcomm Snapdragon 8 Elite Gen 5",
          "12 - 16 GB",
          "512 GB - 1 TB",
          '6,82" AMOLED QHD+ 144Hz',
          "200 MP + 200 MP + 50 MP + 50 MP",
          "50 MP",
          "7.050 mAh",
          "100W + Wireless 50W",
        ],
        "https://s.shopee.co.id/6q2zQir7nk",
        "assets/produk/oppo-find-x9-ultra.webp",
      ],
      [
        0,
        "OPPO Reno 16 Pro 5G",
        "Ponsel 6,32 inci",
        [
          "MediaTek Dimensity 8550-Super",
          "12 GB",
          "256 GB",
          '6,32" AMOLED FHD+ 120Hz',
          "200 MP (OIS) + 50 MP (OIS) + 50 MP",
          "50 MP",
          "6.700 mAh",
          "80W",
        ],
        "https://s.shopee.co.id/1BOcgL8S5F",
        "assets/produk/oppo-reno-16-pro-5g.webp",
      ],
      [
        0,
        "POCO X8 Pro Max",
        "Ponsel 6,83 inci",
        [
          "MediaTek Dimensity 9500s",
          "12 GB",
          "256 - 512 GB",
          '6,83" AMOLED 1,5K 120Hz',
          "50 MP",
          "20 MP",
          "8.500 mAh",
          "100W + Reverse 27W",
        ],
        "https://s.shopee.co.id/4Vf4eUcShz",
        "assets/produk/poco-x8-pro-max.webp",
      ],
      [
        0,
        "realme 16 Pro+ 5G",
        "Ponsel 6,8 inci",
        [
          "Qualcomm Snapdragon 7",
          "8 - 12 GB",
          "256 - 512 GB",
          '6,8" AMOLED FHD+ 144Hz',
          "200 MP",
          "50 MP",
          "7.000 mAh",
          "80W Ultra Charge",
        ],
        "https://s.shopee.co.id/5VXbqTReQW",
        "assets/produk/realme-16-pro-plus-5g.webp",
      ],
      [
        0,
        "Redmi Note 17 Pro 5G",
        "Ponsel 6,83 inci",
        [
          "Qualcomm Snapdragon 6s Gen 4",
          "6 - 8 GB",
          "256 - 512 GB",
          '6,83" AMOLED 1,5K 120Hz',
          "50 MP (OIS) + 8 MP",
          "16 MP",
          "8.340 mAh",
          "67W",
        ],
        "https://s.shopee.co.id/2BH9sc7DFL",
        "assets/produk/redmi-note-17-pro-5g.webp",
      ],
      [
        0,
        "Samsung Galaxy S26 Ultra",
        "Ponsel 6,9 inci",
        [
          "Qualcomm Snapdragon 8 Elite Gen 5",
          "12 - 16 GB",
          "256 GB - 1 TB",
          '6,9" Dynamic LTPO AMOLED 2X 120Hz',
          "200 MP + 50 MP + 50 MP + 10 MP",
          "12 MP",
          "5.000 mAh",
          "60W + Wireless",
        ],
        "https://s.shopee.co.id/9AQuDbtpcf",
        "assets/produk/samsung-galaxy-s26-ultra.webp",
      ],
      [
        0,
        "vivo V70 FE 5G",
        "Ponsel 6,83 inci",
        [
          "MediaTek Dimensity 7360-Turbo",
          "8 - 12 GB",
          "256 - 512 GB",
          '6,83" AMOLED 1,5K 120Hz',
          "200 MP (OIS)",
          "32 MP",
          "7.000 mAh",
          "90W FlashCharge",
        ],
        "https://s.shopee.co.id/7KzG2Wy0Zx",
        "assets/produk/vivo-v70-fe-5g.webp",
      ],
      [
        0,
        "Xiaomi 17T",
        "Ponsel 6,59 inci",
        [
          "MediaTek Dimensity 8500 Ultra",
          "12 GB",
          "256 - 512 GB",
          '6,59" 1,5K 120Hz',
          "50 MP Periscope",
          "32 MP",
          "6.500 mAh",
          "67W HyperCharge",
        ],
        "https://s.shopee.co.id/W8vu6XquE",
        "assets/produk/xiaomi-17t.webp",
      ],
      [
        0,
        "Xiaomi 17T Pro",
        "Ponsel 6,83 inci",
        [
          "MediaTek Dimensity 9500",
          "12 GB",
          "256 - 512 GB",
          '6,83" AMOLED 1,5K 144Hz',
          "50 MP (OIS) + 50 MP (OIS) + 12 MP",
          "32 MP",
          "7.000 mAh",
          "100W + Wireless 50W",
        ],
        "https://s.shopee.co.id/AUwHoXchq3",
        "assets/produk/xiaomi-17t-pro.webp",
      ],
      [
        1,
        "Apple iPad Air M4",
        "Tablet 11 dan 13 inci",
        [
          "Apple M4",
          "12 GB",
          "128 GB - 1 TB",
          '11" - 13" Liquid Retina',
          "12 MP",
          "12 MP",
          "28,93 - 36,59 Wh",
          "USB-C",
        ],
        "https://s.shopee.co.id/BW46Vt4FP",
        "assets/produk/apple-ipad-air-m4.webp",
      ],
      [
        1,
        "Apple iPad Pro M5",
        "Tablet 11 dan 13 inci",
        [
          "Apple M5",
          "12 - 16 GB",
          "256 GB - 2 TB",
          '11" - 13" Tandem OLED 120Hz',
          "12 MP",
          "12 MP",
          "31,29 - 38,99 Wh",
          "60W",
        ],
        "https://s.shopee.co.id/5VXaSM12G0",
        "assets/produk/apple-ipad-pro-m5.webp",
      ],
      [
        1,
        "Huawei MatePad Mini",
        "Tablet 8,8 inci",
        ["Kirin 9010B", "12 GB", "256 GB", '8,8" OLED PaperMatte', "50 MP", "32 MP", "6.400 mAh", "66W Fast Charging"],
        "https://s.shopee.co.id/1BObJ3fnyT",
        "assets/produk/huawei-matepad-mini.webp",
      ],
      [
        1,
        "Samsung Galaxy Tab S12+",
        "Tablet 12,6 inci",
        [
          "MediaTek Dimensity 9500",
          "12 GB",
          "256 GB + microSD hingga 2 TB",
          '12,6" Dynamic AMOLED 2X 120Hz',
          "13 MP",
          "12 MP",
          "10.600 mAh",
          "45W",
        ],
        "https://s.shopee.co.id/8po3p2qS2u",
        "assets/produk/samsung-galaxy-tab-s12-plus.webp",
      ],
      [
        1,
        "Samsung Galaxy Tab S12 Ultra",
        "Tablet 14,6 inci",
        [
          "MediaTek Dimensity 9500",
          "12 GB",
          "256 GB + microSD hingga 2 TB",
          '14,6" Dynamic AMOLED 2X 120Hz',
          "13 MP + 8 MP",
          "12 MP",
          "11.600 mAh",
          "45W",
        ],
        "https://s.shopee.co.id/3VmXTH5cGI",
        "assets/produk/samsung-galaxy-tab-s12-ultra.webp",
      ],
      [
        1,
        "Xiaomi Pad 8 Pro",
        "Tablet 11,2 inci",
        [
          "Qualcomm Snapdragon 8 Elite",
          "8 - 12 GB",
          "256 - 512 GB",
          '11,2" LCD 3,2K 144Hz',
          "50 MP",
          "32 MP",
          "9.200 mAh",
          "67W",
        ],
        "https://s.shopee.co.id/9fNAp3keD6",
        "assets/produk/xiaomi-pad-8-pro.webp",
      ],
      [
        2,
        "ASUS ROG Zephyrus G14",
        "Laptop 14 inci",
        [
          "AMD Ryzen AI 9 465",
          "NVIDIA GeForce RTX 5060 8 GB",
          "32 GB LPDDR5X",
          "1 TB SSD PCIe 4.0",
          '14" 3K OLED 120Hz',
          "73 Wh",
          "1,5 kg",
          "Wi-Fi 7 + USB4 + HDMI 2.1",
        ],
        "https://s.shopee.co.id/5fr0esZ5g6",
        "assets/produk/asus-rog-zephyrus-g14.webp",
      ],
      [
        2,
        "ASUS Zenbook DUO",
        "Laptop 14 inci",
        [
          "Intel Core Ultra 9 386H",
          "Intel Graphics",
          "32 GB LPDDR5X",
          "1 TB SSD PCIe 4.0",
          '2x 14" 3K OLED 144Hz',
          "99 Wh",
          "1,65 kg",
          "Wi-Fi 7 + Bluetooth 5.4",
        ],
        "https://s.shopee.co.id/9AQspU4wsy",
        "assets/produk/asus-zenbook-duo.webp",
      ],
      [
        2,
        "ASUS Zenbook S14 OLED",
        "Laptop 14 inci",
        [
          "Intel Core Ultra 9 386H",
          "Intel Graphics",
          "32 GB LPDDR5X",
          "1 TB SSD PCIe 4.0",
          '14" 3K OLED 120Hz',
          "77 Wh",
          "1,2 kg",
          "2x Thunderbolt 4 + Wi-Fi 7",
        ],
        "https://s.shopee.co.id/60Tr3k59aU",
        "assets/produk/asus-zenbook-s14-oled.webp",
      ],
      [
        2,
        "HP OmniBook 5",
        "Laptop 14 inci",
        [
          "Intel Core 5 315 - Core 7 350",
          "Intel Graphics",
          "8 - 16 GB",
          "256 GB - 1 TB SSD",
          '14" OLED Touchscreen',
          "Hingga 42 jam",
          "1,16 kg",
          "2x USB-C",
        ],
        "https://s.shopee.co.id/BW477l8rx",
        "assets/produk/hp-omnibook-5.webp",
      ],
      [
        2,
        "Infinix XBook 14 Neo",
        "Laptop 14 inci",
        [
          "Intel Core i3-1315U - Core 5 320",
          "Intel Graphics",
          "8 GB DDR4",
          "256 - 512 GB SSD",
          '14" IPS WUXGA 60Hz',
          "55 Wh",
          "1,2 kg",
          "Wi-Fi 6 + 3x USB-A + HDMI 1.4",
        ],
        "https://s.shopee.co.id/2qWpIYBprf",
        "assets/produk/infinix-xbook-14-neo.webp",
      ],
      [
        3,
        "Garmin fenix 9 Pro",
        "Jam tangan pintar 43, 47, dan 51 mm",
        [
          '1,3" - 1,5" AMOLED + kaca safir',
          "Titanium",
          "43 mm - 51 mm",
          "Hingga 10 - 31 hari",
          "Multi-GNSS + SatIQ",
          "Elevate Gen 5 + HRV Status",
          "10 ATM",
          "64 GB + Panggilan + Senter LED",
        ],
        "https://s.shopee.co.id/LpUJNGvAY",
        "assets/produk/garmin-fenix-9-pro.webp",
      ],
      [
        3,
        "Huawei Watch 6 Pro",
        "Jam tangan pintar 46 mm",
        [
          "AMOLED + kaca safir cembung",
          "Titanium",
          "46 mm",
          "Hingga 4,5 hari",
          "Expedition Mode",
          "XTAP 2.0 (ECG + PPG)",
          "Tidak tercantum",
          "Android + iOS + dua ponsel",
        ],
        "https://s.shopee.co.id/7AfoSJHMdP",
        "assets/produk/huawei-watch-6-pro.webp",
      ],
      [
        3,
        "Huawei Watch GT 7 Pro",
        "Jam tangan pintar 46 mm",
        [
          '1,47" AMOLED 466 x 466',
          "Titanium + keramik",
          "46 mm + 55,5 g",
          "Hingga 12 hari",
          "Dual-band GNSS",
          "ECG + suhu + 100+ mode olahraga",
          "5 ATM + IP69",
          "Bluetooth 6.0 + NFC + HarmonyOS",
        ],
        "https://s.shopee.co.id/9zzzpcHd0u",
        "assets/produk/huawei-watch-gt-7-pro.webp",
      ],
      [
        3,
        "Samsung Galaxy Watch Ultra2",
        "Jam tangan pintar 47 mm",
        [
          '1,52" Super AMOLED 498 x 498',
          "Titanium",
          "47 mm + 61,5 g",
          "800 mAh (hingga 60 jam)",
          "Dual-frequency L1 + L5",
          "Antioxidant Index + Vascular Load",
          "10 ATM + IP69K + MIL-STD-810H",
          "Wear OS + LTE + Wi-Fi + NFC",
        ],
        "https://s.shopee.co.id/9fNAoe8LiV",
        "assets/produk/samsung-galaxy-watch-ultra2.webp",
      ],
      [
        3,
        "Samsung Galaxy Watch9",
        "Jam tangan pintar 40 dan 44 mm",
        [
          "Super AMOLED",
          "Aluminium",
          "40 mm - 44 mm",
          "390 mAh - 445 mAh",
          "Dual-frequency L1 + L5",
          "Antioxidant Index + Vascular Load",
          "5 ATM + IP68 + MIL-STD-810H",
          "Wear OS 7 + Wi-Fi + NFC",
        ],
        "https://s.shopee.co.id/5qASFeYvhh",
        "assets/produk/samsung-galaxy-watch9.webp",
      ],
      [
        4,
        "Apple AirPods 5",
        "Earphone TWS",
        [
          "Custom high-excursion + amplifier",
          "ANC + Adaptive Audio",
          "Bluetooth 5.3 + chip H2",
          "Tidak dirinci",
          "4 jam (ANC aktif)",
          "20 jam (ANC aktif)",
          "IP57",
          "2 mikrofon + force sensor",
        ],
        "https://s.shopee.co.id/6AnHFFCTo3",
        "assets/produk/apple-airpods-5.webp",
      ],
      [
        4,
        "Huawei FreeClip 2 S",
        "Earphone TWS",
        [
          "10,8 mm dual-diaphragm",
          "Tanpa ANC (open-ear)",
          "Bluetooth 6.0",
          "Tidak dirinci",
          "9 jam",
          "38 jam",
          "IP57",
          "Clip-on + Spatial Audio",
        ],
        "https://s.shopee.co.id/1gKrtv0PqX",
        "assets/produk/huawei-freeclip-2-s.webp",
      ],
      [
        4,
        "realme Buds Air7",
        "Earphone TWS",
        [
          "12,4 mm dynamic bass",
          "Hybrid ANC 52 dB",
          "Bluetooth 5.4",
          "LHDC 5.0 + AAC + SBC",
          "7,5 jam (ANC aktif)",
          "52 jam",
          "IP55",
          "6 mikrofon + latensi 45 ms",
        ],
        "https://s.shopee.co.id/gSM5nQZM6",
        "assets/produk/realme-buds-air7.webp",
      ],
      [
        4,
        "Samsung Galaxy Buds4 Pro",
        "Earphone TWS",
        [
          "2-way woofer + tweeter",
          "Adaptive ANC 2.0",
          "Bluetooth 6.1",
          "SSC-UHQ + SSC + AAC + SBC + LC3",
          "6 jam (ANC aktif)",
          "26 jam (ANC aktif)",
          "IP57",
          "6 mikrofon + Galaxy AI",
        ],
        "https://s.shopee.co.id/6AnIe0LuGf",
        "assets/produk/samsung-galaxy-buds4-pro.webp",
      ],
      [
        4,
        "Sony WF-1000XM6",
        "Earphone TWS",
        [
          "Dynamic 8,4 mm",
          "ANC QN3e",
          "Bluetooth 5.3 + LE Audio",
          "LDAC + LC3 + AAC + SBC",
          "8 jam (ANC aktif)",
          "24 jam",
          "IPX4",
          "Prosesor V4 + 4 mikrofon",
        ],
        "https://s.shopee.co.id/60TsS10EQY",
        "assets/produk/sony-wf-1000xm6.webp",
      ],
    ],
    N = ["Ponsel", "Tablet", "Laptop", "Jam tangan", "Earphone TWS"];
  var card = function (a) {
    return (
      '<div class="card" data-c="' +
      a[0] +
      '"><img src="' +
      a[5] +
      '" alt="' +
      a[1] +
      '" loading="lazy"><b>' +
      a[1] +
      '</b><div class="sub">' +
      a[2] +
      '</div><button type="button" class="sp" aria-expanded="false">Spesifikasi<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10l5 5 5-5"/></svg></button><div class="cl"><div><ul>' +
      a[3]
        .map(function (v, i) {
          var f = R[a[0]][i];
          return (
            '<li><svg viewBox="0 0 24 24" role="img" aria-label="' +
            f[1] +
            '"><title>' +
            f[1] +
            "</title>" +
            I[f[0]] +
            "</svg><span>" +
            v +
            "</span></li>"
          );
        })
        .join("") +
      '</ul></div></div><div class="acts" style="margin-top:12px"><a class="btn" href="' +
      a[4] +
      '" target="_blank" rel="sponsored noopener noreferrer" aria-label="Cek harga ' +
      a[1] +
      '">Cek harga</a></div></div>'
    );
  };
  L.innerHTML =
    hd +
    '<p class="lead">Kumpulan rekomendasi gadget dan aksesori dalam satu tempat, untuk bekerja, belajar, berkarya, maupun hiburan. Aku mempertimbangkan fungsi, kualitas, serta kesepadanan harga dan fitur, karena gadget terbaik bukan selalu yang paling mahal, melainkan yang paling sesuai kebutuhanmu.</p>' +
    '<div class="fl" role="group" aria-label="Kategori">' +
    ["Semua"]
      .concat(N)
      .map(function (n, i) {
        return '<button type="button" data-f="' + (i - 1) + '" aria-pressed="' + (i == 0) + '">' + n + "</button>";
      })
      .join("") +
    '</div><div class="ag">' +
    A.map(card).join("") +
    "</div>" +
    '<p class="note">Halaman ini memuat tautan afiliasi. Harga untukmu tidak berubah. Cek spesifikasi, harga terbaru, dan ulasan di halaman penjual sebelum membeli.</p>';
  L.querySelectorAll(".ag .sp").forEach(function (b) {
    b.onclick = function () {
      b.setAttribute("aria-expanded", b.getAttribute("aria-expanded") !== "true");
    };
  });
  var B = L.querySelectorAll(".fl button");
  B.forEach(function (b) {
    b.onclick = function () {
      var f = b.getAttribute("data-f");
      B.forEach(function (x) {
        x.setAttribute("aria-pressed", x === b);
      });
      var G = L.querySelector(".ag"),
        still = matchMedia("(prefers-reduced-motion:reduce)").matches;
      var apply = function () {
        var n = 0;
        G.querySelectorAll(".card").forEach(function (c) {
          c.hidden = f != "-1" && c.getAttribute("data-c") !== f;
          if (!c.hidden && !still && c.animate)
            c.animate(
              [
                { opacity: 0, transform: "translateY(10px) scale(.97)" },
                { opacity: 1, transform: "none" },
              ],
              { duration: 320, delay: Math.min(n++, 8) * 35, easing: "cubic-bezier(.2,.7,.2,1)", fill: "backwards" },
            );
        });
        G.classList.remove("out");
      };
      clearTimeout(G._t);
      if (still) apply();
      else {
        G.classList.add("out");
        G._t = setTimeout(apply, 160);
      }
    };
  });
})();
var mn = $("#mn")[0],
  sc = $("#sc")[0],
  mb = $("#mb")[0],
  pc = $("#pc")[0],
  who = $("#who")[0],
  cur = null;
function sw(el, on) {
  clearTimeout(el._t);
  if (on) {
    el.classList.remove("out");
    el.classList.add("show");
  } else if (el.classList.contains("show") && !el.classList.contains("out")) {
    el.classList.add("out");
    el._t = setTimeout(
      function () {
        el.classList.remove("show", "out");
      },
      matchMedia("(prefers-reduced-motion:reduce)").matches ? 0 : 210,
    );
  }
}
function open_(k) {
  cur = k;
  sw(mn, k === "nav");
  sw(pc, k === "info");
  sw(sc, !!k);
  mb.setAttribute("aria-expanded", k === "nav");
  who.setAttribute("aria-expanded", k === "info");
}
function menu(o) {
  open_(o ? "nav" : null);
}
mb.onclick = function () {
  open_(cur === "nav" ? null : "nav");
};
who.onclick = function () {
  open_(cur === "info" ? null : "info");
};
sc.onclick = function () {
  open_(null);
};
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") menu(false);
});
function route() {
  var h = (location.hash || "#profil").slice(1);
  if (
    !P.some(function (p) {
      return p[0] === h;
    })
  )
    h = "profil";
  $(".pg").forEach(function (s) {
    s.classList.toggle("on", s.id === "p-" + h);
  });
  $("[data-n]").forEach(function (a) {
    a.toggleAttribute("aria-current", a.dataset.n === h);
    if (a.dataset.n === h) a.setAttribute("aria-current", "page");
  });
  var t = P.filter(function (p) {
    return p[0] === h;
  })[0][1];
  document.title =
    h === "profil" ? "Alpi Sukrian Nasution — Creative Communicator di Medan" : t + " · Alpi Sukrian Nasution";
  menu(false);
  window.scrollTo(0, 0);
}
addEventListener("hashchange", route);
route();
var R = document.documentElement;
try {
  var s = localStorage.getItem("theme");
  if (s) R.setAttribute("data-theme", s);
} catch {}
$("[data-theme-toggle]").forEach(function (b) {
  b.onclick = function () {
    var d = R.getAttribute("data-theme")
      ? R.getAttribute("data-theme") === "dark"
      : matchMedia("(prefers-color-scheme:dark)").matches;
    var n = d ? "light" : "dark";
    var go = function () {
      R.setAttribute("data-theme", n);
    };
    if (document.startViewTransition && !matchMedia("(prefers-reduced-motion:reduce)").matches)
      document.startViewTransition(go);
    else go();
    try {
      localStorage.setItem("theme", n);
    } catch {}
  };
});

var yr = document.getElementById("yr");
if (yr) yr.textContent = new Date().getFullYear();
var up = document.getElementById("up");
if (up)
  up.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" });
  });
