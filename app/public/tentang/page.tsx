export const metadata = {
  title: "Tentang ALPEM - Platform Aspirasi dan Pengaduan Online",
  description: "Pelajari lebih lanjut tentang ALPEM, misi, dan komitmen kami dalam melayani masyarakat",
};

export default function TentangPage() {
  return (
    <main className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 animate-slideInDown">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">Tentang ALPEM</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Platform digital untuk menerima dan memproses aspirasi serta pengaduan masyarakat dengan
            cepat, transparan, dan akuntabel
          </p>
        </div>

        {/* What is ALPEM */}
        <section className="mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="animate-slideInUp">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">🎯 Apa itu ALPEM?</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-4">
                ALPEM (Aspirasi dan Laporan Pengaduan Elektronik Masyarakat) adalah platform digital
                terpadu yang dirancang untuk memberikan akses mudah kepada masyarakat dalam
                menyampaikan aspirasi, saran, dan pengaduan kepada instansi pemerintah atau
                organisasi.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                Platform ini mengintegrasikan teknologi terkini untuk memastikan setiap laporan
                ditangani dengan profesional dan transparan, menciptakan kepercayaan publik dalam
                sistem pengaduan.
              </p>
            </div>
            <div className="glass-effect rounded-xl p-8 text-center">
              <div className="text-6xl mb-4">📱</div>
              <p className="text-gray-600">
                Platform digital yang mudah diakses dari mana saja dan kapan saja
              </p>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="mb-16 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="glass-effect rounded-xl p-8 card-hover">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">🎪 Visi</h3>
            <p className="text-gray-600 text-lg leading-relaxed">
              Menjadi platform aspirasi dan pengaduan digital terdepan yang memberdayakan masyarakat,
              meningkatkan transparansi pemerintahan, dan menciptakan lingkungan yang lebih
              responsif terhadap kebutuhan publik.
            </p>
          </div>
          <div className="glass-effect rounded-xl p-8 card-hover">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">🎯 Misi</h3>
            <ul className="text-gray-600 text-lg space-y-3">
              <li>✓ Menyediakan saluran komunikasi yang aman dan mudah diakses</li>
              <li>✓ Memproses aspirasi dan pengaduan secara cepat dan profesional</li>
              <li>✓ Meningkatkan akuntabilitas institusi terhadap masyarakat</li>
              <li>✓ Membangun kepercayaan publik melalui transparansi</li>
            </ul>
          </div>
        </section>

        {/* Values */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">💡 Nilai-Nilai Kami</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="glass-effect p-6 rounded-xl card-hover text-center">
              <div className="text-4xl mb-4">🔒</div>
              <h3 className="font-bold text-gray-900 mb-2">Keamanan</h3>
              <p className="text-gray-600 text-sm">
                Data dan privasi pengguna adalah prioritas utama kami
              </p>
            </div>
            <div className="glass-effect p-6 rounded-xl card-hover text-center">
              <div className="text-4xl mb-4">👁️</div>
              <h3 className="font-bold text-gray-900 mb-2">Transparansi</h3>
              <p className="text-gray-600 text-sm">
                Setiap proses penanganan dilaporkan dengan jelas
              </p>
            </div>
            <div className="glass-effect p-6 rounded-xl card-hover text-center">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="font-bold text-gray-900 mb-2">Efisiensi</h3>
              <p className="text-gray-600 text-sm">
                Proses cepat tanpa mengurangi kualitas penanganan
              </p>
            </div>
            <div className="glass-effect p-6 rounded-xl card-hover text-center">
              <div className="text-4xl mb-4">🤝</div>
              <h3 className="font-bold text-gray-900 mb-2">Akuntabilitas</h3>
              <p className="text-gray-600 text-sm">
                Bertanggung jawab atas setiap tindakan dan keputusan
              </p>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="mb-16 bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">✨ Fitur Unggulan</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex gap-4">
              <div className="text-3xl flex-shrink-0">📝</div>
              <div>
                <h3 className="font-bold text-gray-900 mb-2">Formulir Dinamis</h3>
                <p className="text-gray-600">
                  Form laporan yang dirancang untuk mengumpulkan informasi lengkap dan relevan
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="text-3xl flex-shrink-0">📱</div>
              <div>
                <h3 className="font-bold text-gray-900 mb-2">Multi-Platform</h3>
                <p className="text-gray-600">
                  Akses mudah dari desktop, tablet, dan smartphone
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="text-3xl flex-shrink-0">🔔</div>
              <div>
                <h3 className="font-bold text-gray-900 mb-2">Notifikasi Real-Time</h3>
                <p className="text-gray-600">
                  Dapatkan update terbaru tentang status pengaduan Anda
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="text-3xl flex-shrink-0">📊</div>
              <div>
                <h3 className="font-bold text-gray-900 mb-2">Dashboard Analytics</h3>
                <p className="text-gray-600">
                  Laporan komprehensif tentang tren dan pola pengaduan
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="text-3xl flex-shrink-0">🔐</div>
              <div>
                <h3 className="font-bold text-gray-900 mb-2">Enkripsi End-to-End</h3>
                <p className="text-gray-600">
                  Komunikasi Anda dilindungi dengan standar keamanan internasional
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="text-3xl flex-shrink-0">👥</div>
              <div>
                <h3 className="font-bold text-gray-900 mb-2">Support Team 24/7</h3>
                <p className="text-gray-600">
                  Tim support kami siap membantu Anda kapan saja
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">👥 Tim Kami</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Budi Santoso", role: "Founder & CEO", icon: "👨‍💼" },
              { name: "Ani Wijaya", role: "CTO & Tech Lead", icon: "👩‍💻" },
              { name: "Roni Hartanto", role: "Head of Operations", icon: "👨‍✈️" },
            ].map((member, idx) => (
              <div key={idx} className="glass-effect p-8 rounded-xl text-center card-hover">
                <div className="text-5xl mb-4">{member.icon}</div>
                <h3 className="font-bold text-gray-900 text-lg mb-2">{member.name}</h3>
                <p className="text-gray-600">{member.role}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section className="glass-effect rounded-2xl p-12 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">📞 Hubungi Kami</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <p className="text-gray-600 mb-2">Email</p>
              <p className="font-bold text-gray-900">info@alpem.id</p>
            </div>
            <div>
              <p className="text-gray-600 mb-2">Telepon</p>
              <p className="font-bold text-gray-900">(021) 1234-5678</p>
            </div>
            <div>
              <p className="text-gray-600 mb-2">Alamat</p>
              <p className="font-bold text-gray-900">Jl. Contoh No. 123, Jakarta</p>
            </div>
          </div>
          <p className="text-gray-600">
            Pertanyaan, saran, atau feedback? Jangan ragu untuk menghubungi kami!
          </p>
        </section>
      </div>
    </main>
  );
}
