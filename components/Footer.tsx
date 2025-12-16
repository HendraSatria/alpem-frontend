export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="glass-effect border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Tentang ALPEM */}
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-4">ALPEM</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Platform digital untuk menerima dan memproses laporan aduan masyarakat dengan cepat dan
              transparan.
            </p>
          </div>

          {/* Menu */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Menu</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                <a href="/" className="hover:text-blue-600 transition-colors">
                  Beranda
                </a>
              </li>
              <li>
                <a href="/lapor" className="hover:text-blue-600 transition-colors">
                  Lapor Aduan
                </a>
              </li>
              <li>
                <a href="/aduan" className="hover:text-blue-600 transition-colors">
                  Daftar Aduan
                </a>
              </li>
              <li>
                <a href="/public/status" className="hover:text-blue-600 transition-colors">
                  Cek Status
                </a>
              </li>
            </ul>
          </div>

          {/* Kontak */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Kontak</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>📧 Email: info@alpem.id</li>
              <li>📱 Telepon: (021) 1234-5678</li>
              <li>📍 Alamat: Jl. Contoh No. 123</li>
            </ul>
          </div>

          {/* Media Sosial */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Ikuti Kami</h4>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center hover:bg-blue-700 transition-colors"
              >
                f
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-blue-400 text-white flex items-center justify-center hover:bg-blue-500 transition-colors"
              >
                𝕏
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-pink-600 text-white flex items-center justify-center hover:bg-pink-700 transition-colors"
              >
                📷
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-600">
            <p>&copy; {currentYear} ALPEM. Semua hak cipta dilindungi.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-blue-600 transition-colors">
                Kebijakan Privasi
              </a>
              <a href="#" className="hover:text-blue-600 transition-colors">
                Syarat & Ketentuan
              </a>
              <a href="#" className="hover:text-blue-600 transition-colors">
                FAQ
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
