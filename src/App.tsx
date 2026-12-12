import { useMemo, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  ChevronDown,
  Instagram,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Send,
  X,
  Bookmark,
  Sparkles,
  Clock3,
} from "lucide-react";
import SplitWordReveal from "./components/SplitWordReveal";
import {
  Crest,
  GlobalMotion,
  HeroFog,
  HeroAnnotations,
  GoldCircle,
  GoldUnderline,
} from "./components/Effects";
import PackageModal from "./components/PackageModal";
import {
  catalog,
  formatIDR,
  type CatalogPackage,
  type PackageCategory,
} from "./data/woCatalogData";

const WA_NUMBER = "6281234567890"; // Ganti dengan nomor WhatsApp resmi Mahligai.
const waLink = (message: string) =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
const categories = [
  { id: "all", label: "Semua Paket" },
  { id: "intimate", label: "Paket Intimate (50–150 Pax)" },
  { id: "allin", label: "Paket All-In Gedung (300–800 Pax)" },
  { id: "wo", label: "Jasa WO Hari-H Only" },
  { id: "addon", label: "Katalog Add-On" },
] as const;
const budgets = [
  { id: "all", label: "Semua Harga" },
  { id: "low", label: "< Rp 25 Juta" },
  { id: "mid", label: "Rp 25 – 75 Juta" },
  { id: "high", label: "> Rp 75 Juta" },
] as const;
const events = [
  {
    title: "Akad di Taman Senja",
    venue: "Plataran Dharmawangsa · Jakarta Selatan",
    pax: "120 tamu",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=85",
    note: "Intimate garden celebration",
  },
  {
    title: "The Emerald Reception",
    venue: "The Tribrata · Jakarta",
    pax: "650 tamu",
    image:
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1000&q=85",
    note: "Grand ballroom reception",
  },
  {
    title: "Janji di Lembah",
    venue: "The Lodge Maribaya · Bandung",
    pax: "280 tamu",
    image:
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1000&q=85",
    note: "Outdoor wedding celebration",
  },
];
function SectionHeading({
  index,
  kicker,
  title,
  copy,
}: {
  index: string;
  kicker: string;
  title: string;
  copy?: string;
}) {
  return (
    <div className="section-heading">
      <div className="section-index">
        <span>{index}</span>
        <span className="eyebrow">{kicker}</span>
      </div>
      <div>
        <h2>
          <SplitWordReveal text={title} />
        </h2>
        {copy && <p>{copy}</p>}
      </div>
    </div>
  );
}
function App() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [budget, setBudget] = useState<string>("all");
  const [saved, setSaved] = useState<string[]>([]);
  const [selected, setSelected] = useState<CatalogPackage | null>(null);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [form, setForm] = useState({
    name: "",
    date: "",
    guests: "100–200 tamu",
    package: "Belum menentukan",
  });
  const [formSent, setFormSent] = useState(false);
  const visibleCatalog = useMemo(
    () =>
      catalog.filter((item) => {
        const categoryMatch =
          activeCategory === "all" || item.category === activeCategory;
        const budgetMatch =
          budget === "all" ||
          (budget === "low" && item.price < 25000000) ||
          (budget === "mid" &&
            item.price >= 25000000 &&
            item.price <= 75000000) ||
          (budget === "high" && item.price > 75000000);
        return categoryMatch && budgetMatch;
      }),
    [activeCategory, budget],
  );
  const askPackage = (item: CatalogPackage) =>
    window.open(
      waLink(
        `Halo Mahligai, saya ingin bertanya mengenai ${item.title} (${item.sku}) dengan harga mulai ${formatIDR(item.price)} untuk ${item.pax}. Mohon kirimkan informasi lebih lanjut.`,
      ),
      "_blank",
      "noopener,noreferrer",
    );
  const toggleSaved = (sku: string) =>
    setSaved((current) =>
      current.includes(sku)
        ? current.filter((x) => x !== sku)
        : [...current, sku],
    );
  const submitConsultation = (e: FormEvent) => {
    e.preventDefault();
    setFormSent(true);
    window.open(
      waLink(
        `Halo Mahligai, saya ingin konsultasi pernikahan.\nNama pasangan: ${form.name}\nTanggal acara: ${form.date || "Belum ditentukan"}\nEstimasi tamu: ${form.guests}\nPilihan paket: ${form.package}`,
      ),
      "_blank",
      "noopener,noreferrer",
    );
  };
  return (
    <>
      <GlobalMotion />
      <header className="site-header">
        <a className="brand" href="#beranda">
          <span>MAHLIGAI</span>
          <small>WEDDING ORGANIZER</small>
        </a>
        <nav className={mobileMenu ? "nav-links open" : "nav-links"}>
          <a href="#profil" onClick={() => setMobileMenu(false)}>
            Profil Perusahaan
          </a>
          <a href="#katalog" onClick={() => setMobileMenu(false)}>
            Katalog Paket
          </a>
          <a href="#vendor" onClick={() => setMobileMenu(false)}>
            Add-On Vendor
          </a>
          <a href="#galeri" onClick={() => setMobileMenu(false)}>
            Portofolio Acara
          </a>
          <a href="#kontak" onClick={() => setMobileMenu(false)}>
            Kontak
          </a>
        </nav>
        <div className="header-actions">
          <a className="button button-dark header-cta" href="#kontak">
            Konsultasi Gratis <ArrowUpRight size={15} />
          </a>
          <a className="saved-link" href="#katalog">
            <Bookmark size={14} /> Pilihan Paket ({saved.length})
          </a>
        </div>
        <button
          className="mobile-toggle"
          onClick={() => setMobileMenu(!mobileMenu)}
          aria-label="Buka navigasi"
        >
          {mobileMenu ? <X /> : <Menu />}
        </button>
      </header>
      <main id="beranda">
        <section className="hero">
          <HeroFog />
          <div className="hero-inner">
            <div className="hero-copy">
              <div className="hero-kicker">
                <Crest size={42} />
                <span>
                  COMPANY PROFILE & KATALOG PAKET 2026 <i /> JABODETABEK &
                  BANDUNG
                </span>
              </div>
              <p className="hero-overline">MERAYAKAN CINTA, MERANGKAI CERITA</p>
              <h1>
                <SplitWordReveal
                  trigger={false}
                  text="Merancang Pernikahan Impian dengan Detail yang Terukur."
                />
              </h1>
              <p className="hero-sub">
                Partner wedding organizer terpercaya untuk acara Intimate Akad
                hingga Grand Resepsi—transparan dalam rincian paket, rapi dalam
                eksekusi hari-H. Setiap <HeroAnnotations /> layak dirancang
                dengan sepenuh hati.
              </p>
              <div className="hero-buttons">
                <a className="button button-dark" href="#katalog">
                  Lihat Katalog Paket <ArrowDown size={16} />
                </a>
                <a className="text-link" href="#profil">
                  Lihat Profil Perusahaan <ArrowUpRight size={16} />
                </a>
              </div>
              <div className="hero-footnote">
                <span className="tiny-rule" /> PERENCANAAN YANG TENANG.
                HARI-BAHAGIA YANG BERKESAN.
              </div>
            </div>
            <div className="hero-visual">
              <div className="hero-image-frame">
                <img
                  src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1100&q=90"
                  alt="Dekorasi pernikahan bernuansa romantis"
                />
                <div className="image-caption">
                  <span>THE ART OF CELEBRATION</span>
                  <span>EST. 2018</span>
                </div>
              </div>
              <div className="credential-card">
                <Crest size={38} />
                <div>
                  <strong>8+ Tahun Pengalaman</strong>
                  <span>220+ Pernikahan Sukses · 45+ Rekanan Vendor</span>
                </div>
              </div>
              <div className="hero-vertical">
                DESIGNED WITH INTENTION · EXECUTED WITH CARE
              </div>
            </div>
          </div>
          <div className="hero-bottom">
            <span>01 — 04</span>
            <span>WEDDING PLANNING, REFINED.</span>
            <span>SCROLL TO DISCOVER ↓</span>
          </div>
        </section>
        <section className="profile section-wrap" id="profil">
          <SectionHeading
            index="01"
            kicker="PROFIL PERUSAHAAN"
            title="Merangkai Cerita, Menjaga Setiap Detail."
            copy="Kami percaya pernikahan yang berkesan lahir dari perencanaan yang matang dan kerja sama yang tulus."
          />
          <div className="profile-grid">
            <div className="profile-story">
              <span className="eyebrow gold-text">TENTANG MAHLIGAI</span>
              <h3>
                Lebih dari sekadar hari-H, kami merancang pengalaman yang utuh.
              </h3>
              <p>
                MAHLIGAI hadir sebagai partner perencanaan pernikahan bagi
                pasangan yang menginginkan perayaan personal, tertata, dan
                transparan. Sejak konsultasi pertama hingga momen terakhir
                acara, setiap keputusan disusun bersama—mulai dari kurasi
                vendor, pengelolaan anggaran, sampai koordinasi lintas tim di
                lapangan.
              </p>
              <p>
                Dengan administrasi kerja yang terdokumentasi, kesepakatan
                tertulis, serta standar operasional kru yang jelas, kami menjaga
                agar pasangan dan keluarga dapat menikmati hari istimewa tanpa
                harus mengurus detail teknis.
              </p>
              <div className="credential-line">
                <span>
                  <Check size={15} /> Administrasi & kesepakatan tertulis
                </span>
                <span>
                  <Check size={15} /> SOP operasional lapangan
                </span>
              </div>
            </div>
            <div className="values-panel">
              <span className="eyebrow">VISI & NILAI KERJA</span>
              <div className="value-row">
                <span>01</span>
                <div>
                  <h4>Transparansi Anggaran</h4>
                  <p>
                    Rincian kebutuhan, termin pembayaran, dan opsi penyesuaian
                    disampaikan sejak awal.
                  </p>
                </div>
              </div>
              <div className="value-row">
                <span>02</span>
                <div>
                  <h4>Kurasi Vendor Teruji</h4>
                  <p>
                    Rekanan dipilih melalui evaluasi kualitas, komunikasi, dan
                    konsistensi layanan.
                  </p>
                </div>
              </div>
              <div className="value-row">
                <span>03</span>
                <div>
                  <h4>Manajemen Rundown Presisi</h4>
                  <p>
                    Setiap momen memiliki PIC, alur koordinasi, dan rencana
                    mitigasi yang jelas.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="stats-strip">
            <div>
              <strong>
                220<span>+</span>
              </strong>
              <small>ACARA TERLAKSANA</small>
            </div>
            <div>
              <strong>
                15<span>+</span>
              </strong>
              <small>KRU PROFESIONAL</small>
            </div>
            <div>
              <strong>
                45<span>+</span>
              </strong>
              <small>VENUE & VENDOR REKANAN</small>
            </div>
            <div>
              <strong>
                4.9<span>/5</span>
              </strong>
              <small>RATING KLIEN</small>
            </div>
          </div>
          <p className="stats-note">
            *Statistik merupakan materi profil contoh dan perlu diverifikasi
            sebelum dipublikasikan.
          </p>
        </section>
        <section className="catalog-section" id="katalog">
          <div className="section-wrap">
            <SectionHeading
              index="02"
              kicker="KATALOG PAKET PERNIKAHAN"
              title="Pilihan Paket untuk Cerita yang Berbeda."
              copy="Temukan format perayaan yang sesuai dengan kebutuhan, jumlah tamu, dan prioritas Anda. Seluruh harga merupakan harga awal."
            />
            <div className="catalog-toolbar">
              <div className="category-tabs">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    className={activeCategory === cat.id ? "tab active" : "tab"}
                    onClick={() => setActiveCategory(cat.id)}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
              <div className="budget-filter">
                <span>FILTER INVESTASI</span>
                {budgets.map((b) => (
                  <button
                    key={b.id}
                    className={
                      budget === b.id ? "budget-pill active" : "budget-pill"
                    }
                    onClick={() => setBudget(b.id)}
                  >
                    {b.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="catalog-count">
              <span>
                MENAMPILKAN {visibleCatalog.length.toString().padStart(2, "0")}{" "}
                PILIHAN
              </span>
              <span>HARGA DALAM RUPIAH · IDR</span>
            </div>
            <motion.div layout className="catalog-grid">
              {visibleCatalog.map((item, index) => (
                <motion.article
                  layout
                  key={item.sku}
                  className="package-card"
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, delay: index * 0.07 }}
                  whileHover={{ y: -4 }}
                >
                  <div className="package-image">
                    <img src={item.image} alt={item.title} />
                    <span className="category-chip">
                      {item.category === "allin" ? (
                        <GoldCircle>All-In</GoldCircle>
                      ) : (
                        item.categoryLabel
                      )}
                    </span>
                    <button
                      className={
                        saved.includes(item.sku)
                          ? "save-button saved"
                          : "save-button"
                      }
                      onClick={() => toggleSaved(item.sku)}
                      aria-label={
                        saved.includes(item.sku)
                          ? "Hapus dari pilihan"
                          : "Simpan paket"
                      }
                    >
                      <Bookmark
                        size={16}
                        fill={
                          saved.includes(item.sku) ? "currentColor" : "none"
                        }
                      />
                    </button>
                  </div>
                  <div className="package-body">
                    <div className="sku-line">
                      <span>{item.sku}</span>
                      <span>{item.pax}</span>
                    </div>
                    <h3>{item.title}</h3>
                    <p className="package-desc">{item.description}</p>
                    <ul className="highlight-list">
                      {item.highlights.slice(0, 4).map((point) => (
                        <li key={point}>
                          <Check size={14} />
                          {point}
                        </li>
                      ))}
                    </ul>
                    <div className="package-price">
                      <span>INVESTASI MULAI DARI</span>
                      <strong>{formatIDR(item.price)}</strong>
                    </div>
                    <div className="package-actions">
                      <button
                        className="button button-outline"
                        onClick={() => setSelected(item)}
                      >
                        Detail Rincian
                      </button>
                      <button
                        className="button button-dark"
                        onClick={() => askPackage(item)}
                      >
                        Tanya via WA <ArrowUpRight size={14} />
                      </button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </motion.div>
            {visibleCatalog.length === 0 && (
              <div className="empty-state">
                Belum ada paket pada kombinasi filter ini. Silakan pilih
                kategori atau rentang harga lain.
              </div>
            )}
            <div className="catalog-disclaimer">
              <Sparkles size={16} />
              <p>
                Setiap perayaan memiliki kebutuhan yang unik. Harga akhir akan
                disesuaikan setelah konsultasi, pemilihan vendor, lokasi, dan
                jumlah tamu dikonfirmasi.
              </p>
            </div>
          </div>
        </section>
        <section className="partners section-wrap" id="vendor">
          <SectionHeading
            index="03"
            kicker="REKANAN & GALERI ACARA"
            title="Kolaborasi Terpilih, Perayaan Berkesan."
            copy="Kami bekerja bersama para profesional di bidangnya untuk menjaga kualitas setiap elemen perayaan."
          />
          <div className="partner-grid">
            <div className="partner-item">
              <span className="partner-number">01</span>
              <div>
                <h3>Catering</h3>
                <p>
                  Menu terkurasi, food tasting, dan service crew yang sigap.
                </p>
              </div>
              <ArrowUpRight size={18} />
            </div>
            <div className="partner-item">
              <span className="partner-number">02</span>
              <div>
                <h3>Bridal & MUA</h3>
                <p>Tata rias, busana, dan pendampingan tampilan pengantin.</p>
              </div>
              <ArrowUpRight size={18} />
            </div>
            <div className="partner-item">
              <span className="partner-number">03</span>
              <div>
                <h3>Venue Gedung & Garden</h3>
                <p>
                  Ruang perayaan yang disesuaikan dengan konsep dan kapasitas.
                </p>
              </div>
              <ArrowUpRight size={18} />
            </div>
            <div className="partner-item">
              <span className="partner-number">04</span>
              <div>
                <h3>Foto & Sinema</h3>
                <p>Dokumentasi dengan pendekatan storytelling yang personal.</p>
              </div>
              <ArrowUpRight size={18} />
            </div>
          </div>
          <div className="gallery-heading" id="galeri">
            <div>
              <span className="eyebrow gold-text">CATATAN PERAYAAN</span>
              <h3>Beberapa kisah yang pernah kami rangkai.</h3>
            </div>
            <span className="gallery-aside">
              PORTOFOLIO PILIHAN · 2024—2026
            </span>
          </div>
          <div className="event-grid">
            {events.map((event, i) => (
              <motion.article
                key={event.title}
                className="event-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="event-image">
                  <img src={event.image} alt={event.title} />
                  <span>0{i + 1}</span>
                </div>
                <div className="event-info">
                  <div>
                    <h4>{event.title}</h4>
                    <p>
                      <MapPin size={13} />
                      {event.venue}
                    </p>
                  </div>
                  <span className="event-pax">{event.pax}</span>
                </div>
                <small>{event.note}</small>
              </motion.article>
            ))}
          </div>
          <p className="stats-note">
            *Nama acara dan dokumentasi pada galeri ini adalah konten
            demonstrasi. Ganti dengan portofolio dan izin publikasi aktual.
          </p>
        </section>
        <section className="consult-section" id="kontak">
          <div className="consult-inner section-wrap">
            <div className="consult-copy">
              <div className="consult-crest">
                <Crest size={78} />
              </div>
              <span className="eyebrow gold-text">04 / HUBUNGI KAMI</span>
              <h2>Mari mulai merangkai hari istimewa Anda.</h2>
              <p>
                Ceritakan gambaran perayaan yang Anda impikan. Tim Mahligai akan
                membantu menyusun langkah pertama dengan lebih tenang.
              </p>
              <div className="contact-details">
                <a
                  href="https://maps.google.com/?q=Kebayoran+Baru+Jakarta+Selatan"
                  target="_blank"
                  rel="noreferrer"
                >
                  <MapPin size={17} />
                  <span>
                    Galeri Mahligai
                    <br />
                    <strong>Kebayoran Baru, Jakarta Selatan</strong>
                  </span>
                </a>
                <div>
                  <Clock3 size={17} />
                  <span>
                    Jam operasional
                    <br />
                    <strong>Selasa – Minggu, 10.00 – 19.00 WIB</strong>
                  </span>
                </div>
                <a href="tel:+6281234567890">
                  <Phone size={17} />
                  <span>
                    Hubungi kami
                    <br />
                    <strong>+62 812-3456-7890</strong>
                  </span>
                </a>
                <a href="mailto:halo@mahligaiwo.id">
                  <Mail size={17} />
                  <span>
                    Email
                    <br />
                    <strong>halo@mahligaiwo.id</strong>
                  </span>
                </a>
              </div>
              <div className="social-links">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Instagram size={16} /> Instagram <ArrowUpRight size={13} />
                </a>
                <a href="https://tiktok.com" target="_blank" rel="noreferrer">
                  TikTok <ArrowUpRight size={13} />
                </a>
              </div>
            </div>
            <form className="consult-form" onSubmit={submitConsultation}>
              <div className="form-head">
                <span className="eyebrow">MULAI DARI SINI</span>
                <h3>Jadwalkan konsultasi gratis</h3>
                <p>
                  Isi informasi singkat berikut, kami akan menyambut Anda
                  melalui WhatsApp.
                </p>
              </div>
              <label>
                Nama pasangan
                <input
                  required
                  placeholder="Contoh: Alya & Raka"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </label>
              <label>
                Tanggal rencana acara
                <input
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                />
              </label>
              <div className="form-row">
                <label>
                  Estimasi tamu
                  <select
                    value={form.guests}
                    onChange={(e) =>
                      setForm({ ...form, guests: e.target.value })
                    }
                  >
                    <option>Di bawah 100 tamu</option>
                    <option>100–200 tamu</option>
                    <option>200–500 tamu</option>
                    <option>500–800 tamu</option>
                    <option>Di atas 800 tamu</option>
                  </select>
                </label>
                <label>
                  Pilihan paket
                  <select
                    value={form.package}
                    onChange={(e) =>
                      setForm({ ...form, package: e.target.value })
                    }
                  >
                    <option>Belum menentukan</option>
                    {catalog.map((p) => (
                      <option key={p.sku}>{p.title}</option>
                    ))}
                  </select>
                </label>
              </div>
              <button className="button button-dark form-submit" type="submit">
                Kirim Permintaan Konsultasi <Send size={15} />
              </button>
              {formSent && (
                <p className="form-success">
                  <Check size={14} /> Permintaan disiapkan. Lanjutkan percakapan
                  melalui WhatsApp untuk konfirmasi.
                </p>
              )}
              <small>
                Dengan mengirim formulir, Anda setuju untuk dihubungi tim
                Mahligai terkait konsultasi.
              </small>
            </form>
          </div>
          <footer className="site-footer section-wrap">
            <a className="brand" href="#beranda">
              <span>MAHLIGAI</span>
              <small>WEDDING ORGANIZER</small>
            </a>
            <p>Merancang dengan rasa. Menjalankan dengan presisi.</p>
            <span>© 2026 MAHLIGAI. ALL RIGHTS RESERVED.</span>
          </footer>
        </section>
      </main>
      <PackageModal
        item={selected}
        onClose={() => setSelected(null)}
        onAsk={askPackage}
      />
    </>
  );
}
export default App;
