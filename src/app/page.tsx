import Image from 'next/image';
import Navbar from '@/components/Navbar';

const biodataItems = [
  { icon: '🎂', label: 'Tanggal Lahir', value: '25 Oktober 2010' },
  { icon: '📧', label: 'Email', value: 'gilanggg567@gmail.com' },
  { icon: '📱', label: 'No Telp', value: '081339674215' },
  { icon: '🎓', label: 'Universitas', value: 'Universitas Primakara' },
];

const experiences = [
  {
    num: '01',
    title: 'Panitia Seminar Teknologi',
    desc: 'Menjadi koordinator perlengkapan pada Seminar Teknologi 2026 — memastikan seluruh kebutuhan teknis dan logistik terpenuhi dengan baik.',
    tag: 'Organisasi',
  },
  {
    num: '02',
    title: 'Owner Es Kelapa Muda',
    desc: 'Mengelola usaha minuman es kelapa muda, mulai dari manajemen stok, operasional harian, hingga strategi promosi produk.',
    tag: 'Wirausaha',
  },
  {
    num: '03',
    title: 'Trader',
    desc: 'Belajar dan mempraktikkan trading di pasar keuangan — menganalisis tren pasar dan membuat keputusan investasi berdasarkan data.',
    tag: 'Finansial',
  },
];

export default function Home() {
  return (
    <>
      <Navbar />

      {/* ── Hero / About ── */}
      <section id="about" className="hero">
        <div className="hero-content">
          {/* Profile Image */}
          <div className="profile-wrapper fade-up fade-up-1">
            <div className="profile-ring" />
            <Image
              src="/gilang-foto.jpeg"
              alt="Foto Profil Moch Gilang Romadhon"
              width={200}
              height={200}
              className="profile-img"
              priority
            />
          </div>

          {/* Intro */}
          <div className="intro">
            <h1 className="fade-up fade-up-2">MOCH GILANG ROMADHON</h1>

            <p className="fade-up fade-up-3">
              Mahasiswa <span>Universitas Primakara</span> yang memiliki minat
              dalam <span>Web Development</span> dan <span>Database</span>.
              Bersemangat membangun solusi digital yang berdampak.
            </p>

            <div className="badges fade-up fade-up-3">
              <span className="badge">🖥️ Web Developer</span>
              <span className="badge">🗃️ Database</span>
              <span className="badge">📈 Trader</span>
            </div>

            <a
              href="https://wa.me/6281339674215"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-wa fade-up fade-up-4"
              id="contact-btn"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.117.552 4.1 1.513 5.824L.057 23.854a.375.375 0 0 0 .459.459l6.03-1.456A11.945 11.945 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.75a9.72 9.72 0 0 1-4.953-1.354l-.355-.211-3.676.888.904-3.58-.231-.368A9.718 9.718 0 0 1 2.25 12C2.25 6.615 6.615 2.25 12 2.25S21.75 6.615 21.75 12 17.385 21.75 12 21.75z"/>
              </svg>
              Contact Me
            </a>
          </div>
        </div>
      </section>

      {/* ── Biodata ── */}
      <section id="biodata" className="section">
        <div className="section-inner">
          <h2 className="section-title">Biodata</h2>
          <p className="section-sub">Informasi pribadi dan kontak.</p>

          <div className="biodata-grid">
            {biodataItems.map((item) => (
              <div key={item.label} className="biodata-item">
                <div className="biodata-icon">{item.icon}</div>
                <div>
                  <div className="biodata-label">{item.label}</div>
                  <div className="biodata-value">{item.value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Experience ── */}
      <section id="experience" className="section section-dark">
        <div className="section-inner">
          <h2 className="section-title">Experience</h2>
          <p className="section-sub">Pengalaman organisasi, wirausaha, dan profesional.</p>

          <div className="card-container">
            {experiences.map((exp) => (
              <div key={exp.num} className="card">
                <div className="card-number">{exp.num}</div>
                <h3>{exp.title}</h3>
                <p>{exp.desc}</p>
                <span className="card-tag">{exp.tag}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="footer">
        <p>© {new Date().getFullYear()} <span>Moch Gilang Romadhon</span>. All rights reserved.</p>
      </footer>
    </>
  );
}
