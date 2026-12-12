export type PackageCategory = "intimate" | "allin" | "wo" | "addon";
export type CatalogPackage = {
  sku: string;
  category: PackageCategory;
  categoryLabel: string;
  title: string;
  pax: string;
  price: number;
  image: string;
  highlights: string[];
  description: string;
  includes: Record<string, string[]>;
  terms: string[];
  bonuses: string[];
};
export const catalog: CatalogPackage[] = [
  {
    sku: "PKG-INTIMATE-01",
    category: "intimate",
    categoryLabel: "Paket Intimate",
    title: "Paket Intimate Akad & Syukuran",
    pax: "100 Pax",
    price: 18500000,
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85",
    highlights: [
      "Koordinasi akad & syukuran",
      "Dekorasi akad minimalis",
      "Meja akad dan area keluarga",
      "Koordinator keluarga khusus",
    ],
    description:
      "Perayaan hangat dengan alur acara yang tertata, untuk keluarga dan sahabat terdekat.",
    includes: {
      "Tim WO": [
        "1 Event Coordinator",
        "2 Wedding Assistant",
        "Koordinasi vendor H-30",
        "Rundown dan technical meeting",
      ],
      Dekorasi: [
        "Backdrop akad minimalis 4 meter",
        "Standing flower artifisial",
        "Welcome sign dan signage meja",
      ],
      Catering: [
        "Menu buffet untuk 100 tamu",
        "2 pilihan lauk, sayur, nasi, dessert",
        "Air mineral dan kru buffet",
      ],
      "MUA / Busana": [
        "Makeup akad untuk pengantin wanita",
        "Busana akad 1 look",
        "Retouch selama acara",
      ],
      Dokumentasi: ["1 fotografer selama 4 jam", "50 foto pilihan hasil edit"],
    },
    terms: [
      "Harga berlaku untuk area Jabodetabek; luar area menyesuaikan transportasi.",
      "DP 30% untuk mengunci tanggal.",
      "Perubahan jumlah tamu maksimal H-14.",
    ],
    bonuses: ["Free konsultasi konsep acara", "Digital rundown untuk keluarga"],
  },
  {
    sku: "PKG-ALLIN-02",
    category: "allin",
    categoryLabel: "Paket All-In Gedung",
    title: "Paket All-In Emerald Ballroom 500 Pax",
    pax: "500 Pax",
    price: 78500000,
    image:
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=85",
    highlights: [
      "Venue ballroom pilihan",
      "Dekorasi pelaminan premium",
      "Catering buffet 500 pax",
      "Tim WO lengkap & terstruktur",
    ],
    description:
      "Solusi pernikahan satu pintu dengan kurasi vendor dan pengelolaan hari-H yang menyeluruh.",
    includes: {
      "Tim WO": [
        "1 Event Director",
        "1 Stage Manager",
        "4 Liaison Officer",
        "6 usher dan runner",
        "Koordinasi vendor dan technical meeting",
      ],
      Dekorasi: [
        "Pelaminan modern 8 meter",
        "Fresh flower mix premium",
        "Dekorasi entrance dan meja penerima tamu",
      ],
      Catering: [
        "Buffet 500 pax",
        "2 stall pilihan",
        "Peralatan makan dan kru service",
      ],
      "MUA / Busana": [
        "Makeup & hairdo pengantin",
        "2 look busana pengantin",
        "Makeup ibu 2 orang",
      ],
      Dokumentasi: [
        "2 fotografer dan 1 videografer",
        "Highlight film 3–5 menit",
        "Album kolase 20 halaman",
      ],
    },
    terms: [
      "Venue mengikuti ketersediaan tanggal.",
      "Harga dapat berubah sesuai pilihan menu dan dekorasi.",
      "Pelunasan maksimal H-7.",
    ],
    bonuses: [
      "Welcome board personalisasi",
      "Sesi konsultasi vendor tanpa biaya",
    ],
  },
  {
    sku: "PKG-WO-03",
    category: "wo",
    categoryLabel: "Jasa WO Hari-H",
    title: "Paket Crew WO On-The-Day (10 Personel)",
    pax: "Sesuai kapasitas",
    price: 12500000,
    image:
      "https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=1200&q=85",
    highlights: [
      "10 personel profesional",
      "Rundown dan cue sheet",
      "Koordinasi seluruh vendor",
      "Pendamping keluarga & VIP",
    ],
    description:
      "Untuk pasangan yang telah menyiapkan vendor sendiri dan membutuhkan eksekusi hari-H yang presisi.",
    includes: {
      "Tim WO": [
        "1 Event Director",
        "1 Stage Manager",
        "2 Liaison Officer keluarga",
        "4 usher",
        "2 runner operasional",
      ],
      Dekorasi: [
        "Supervisi loading dan penataan dekorasi",
        "Checklist serah terima area",
      ],
      Catering: [
        "Koordinasi alur buffet dan stall",
        "Monitoring service dan replenishment",
      ],
      "MUA / Busana": [
        "Pengingat touch-up dan pergantian look",
        "Koordinasi ruang rias",
      ],
      Dokumentasi: [
        "Koordinasi shot list dan momen utama",
        "Pengaturan akses fotografer",
      ],
    },
    terms: [
      "Minimal booking 30 hari sebelum acara.",
      "Vendor utama wajib mengikuti technical meeting.",
      "Durasi operasional maksimal 10 jam.",
    ],
    bonuses: ["Template rundown editable", "Checklist persiapan H-30"],
  },
  {
    sku: "ADD-DECOR-04",
    category: "addon",
    categoryLabel: "Add-On Dekorasi",
    title: "Katalog Dekorasi Pelaminan Modern Minimalis",
    pax: "Custom ukuran",
    price: 22000000,
    image:
      "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1200&q=85",
    highlights: [
      "Desain sesuai palet warna",
      "Backdrop dan focal point",
      "Fresh flower mix pilihan",
      "Instalasi & pembongkaran",
    ],
    description:
      "Dekorasi bersih dan timeless yang dirancang untuk menyatu dengan karakter venue.",
    includes: {
      "Tim WO": ["1 dekor coordinator saat instalasi"],
      Dekorasi: [
        "Backdrop pelaminan modular",
        "2 standing arrangement",
        "Welcome signage",
        "Meja akad dan aksesori",
      ],
      Catering: ["Tidak termasuk"],
      "MUA / Busana": ["Tidak termasuk"],
      Dokumentasi: ["Dokumentasi hasil instalasi untuk approval"],
    },
    terms: [
      "Harga awal untuk ukuran standar indoor.",
      "Bunga segar dan material khusus dihitung berdasarkan moodboard.",
      "Survey venue diperlukan sebelum produksi.",
    ],
    bonuses: ["1 kali revisi moodboard", "Konsultasi palet warna"],
  },
  {
    sku: "ADD-MUA-05",
    category: "addon",
    categoryLabel: "Add-On MUA",
    title: "Bridal Beauty & Attire Signature",
    pax: "2 Look",
    price: 15800000,
    image:
      "https://images.unsplash.com/photo-1591604466107-ec97de577aff?auto=format&fit=crop&w=1200&q=85",
    highlights: [
      "Makeup akad & resepsi",
      "Hairdo dua tampilan",
      "Busana pengantin pilihan",
      "Retouch artist selama acara",
    ],
    description:
      "Tata rias dan busana yang dikurasi untuk tampilan pengantin yang anggun dan personal.",
    includes: {
      "Tim WO": ["Koordinasi jadwal MUA"],
      Dekorasi: ["Tidak termasuk"],
      Catering: ["Tidak termasuk"],
      "MUA / Busana": [
        "Makeup dan hairdo 2 look",
        "Busana akad dan resepsi",
        "Aksesori dasar",
        "Retouch artist hingga 8 jam",
      ],
      Dokumentasi: ["Persiapan detail untuk sesi getting ready"],
    },
    terms: [
      "Trial makeup dijadwalkan terpisah.",
      "Pilihan busana mengikuti katalog dan ketersediaan.",
      "Biaya transport luar kota menyesuaikan.",
    ],
    bonuses: ["Konsultasi skin preparation", "Aksesori hairpiece basic"],
  },
  {
    sku: "ADD-DOC-06",
    category: "addon",
    categoryLabel: "Add-On Dokumentasi",
    title: "Wedding Photo & Cinema Story",
    pax: "8 Jam Liputan",
    price: 13500000,
    image:
      "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1200&q=85",
    highlights: [
      "2 fotografer profesional",
      "1 videografer sinematik",
      "Highlight film 3 menit",
      "Galeri digital resolusi tinggi",
    ],
    description:
      "Cerita visual yang menangkap suasana, detail, dan momen-momen yang paling berarti.",
    includes: {
      "Tim WO": ["Koordinasi shot list dengan PIC acara"],
      Dekorasi: ["Tidak termasuk"],
      Catering: ["Tidak termasuk"],
      "MUA / Busana": ["Arahan timeline getting ready"],
      Dokumentasi: [
        "2 fotografer selama 8 jam",
        "1 videografer selama 8 jam",
        "300 foto edit warna",
        "Highlight film 3 menit",
        "Cloud gallery selama 12 bulan",
      ],
    },
    terms: [
      "Jadwal pengiriman hasil maksimal 45 hari kerja.",
      "File mentah tidak termasuk.",
      "Transport luar kota dihitung terpisah.",
    ],
    bonuses: [
      "1 teaser vertikal 30 detik",
      "Sneak peek 10 foto dalam 5 hari kerja",
    ],
  },
];
export const formatIDR = (value: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  })
    .format(value)
    .replace("IDR", "Rp");
