import Hero from "@/components/Hero";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />

      {/* Features Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 animate-slideInUp">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Mengapa Memilih ALPEM?
            </h2>
            <p className="text-gray-600 text-lg">
              Platform aspirasi dan pengaduan dengan fitur lengkap untuk kemudahan Anda
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="card-hover glass-effect p-8 rounded-xl text-center">
              <div className="text-5xl mb-4">🛡️</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Aman & Terpercaya</h3>
              <p className="text-gray-600">
                Data Anda dilindungi dengan enkripsi tingkat enterprise dan standar keamanan internasional.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="card-hover glass-effect p-8 rounded-xl text-center">
              <div className="text-5xl mb-4">⚡</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Proses Cepat</h3>
              <p className="text-gray-600">
                Aduan Anda diproses dengan cepat oleh petugas berwenang tanpa birokrasi berlebihan.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="card-hover glass-effect p-8 rounded-xl text-center">
              <div className="text-5xl mb-4">👁️</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Transparan</h3>
              <p className="text-gray-600">
                Pantau status aduan Anda kapan saja dengan notifikasi real-time.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="card-hover glass-effect p-8 rounded-xl text-center">
              <div className="text-5xl mb-4">📱</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Akses Mudah</h3>
              <p className="text-gray-600">
                Akses dari mana saja melalui web atau mobile app dengan interface yang user-friendly.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="card-hover glass-effect p-8 rounded-xl text-center">
              <div className="text-5xl mb-4">🎯</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Akurat & Detail</h3>
              <p className="text-gray-600">
                Laporan Anda ditangani dengan detail dan investigasi menyeluruh oleh tim ahli.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="card-hover glass-effect p-8 rounded-xl text-center">
              <div className="text-5xl mb-4">💬</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Dukungan 24/7</h3>
              <p className="text-gray-600">
                Tim support kami siap membantu Anda kapan saja melalui berbagai channel.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 animate-slideInUp">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Bagaimana Cara Kerjanya?
            </h2>
            <p className="text-gray-600 text-lg">
              Proses mudah hanya dalam beberapa langkah
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {/* Step 1 */}
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-2xl mx-auto mb-4">
                1
              </div>
              <h3 className="font-bold text-lg text-gray-900 mb-2">Daftar/Login</h3>
              <p className="text-gray-600 text-sm">
                Masuk atau daftar akun untuk memulai
              </p>
            </div>

            {/* Arrow */}
            <div className="hidden md:flex items-center justify-center">
              <svg
                className="w-12 h-12 text-blue-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </div>

            {/* Step 2 */}
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-2xl mx-auto mb-4">
                2
              </div>
              <h3 className="font-bold text-lg text-gray-900 mb-2">Isi Form</h3>
              <p className="text-gray-600 text-sm">
                Jelaskan aduan/aspirasi Anda dengan detail
              </p>
            </div>

            {/* Arrow */}
            <div className="hidden md:flex items-center justify-center">
              <svg
                className="w-12 h-12 text-blue-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </div>

            {/* Step 3 */}
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-2xl mx-auto mb-4">
                3
              </div>
              <h3 className="font-bold text-lg text-gray-900 mb-2">Kirim</h3>
              <p className="text-gray-600 text-sm">
                Kirim laporan Anda kepada pihak berwenang
              </p>
            </div>

            {/* Arrow */}
            <div className="hidden md:flex items-center justify-center">
              <svg
                className="w-12 h-12 text-blue-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </div>

            {/* Step 4 */}
            <div className="text-center col-span-1 md:col-span-1">
              <div className="w-16 h-16 rounded-full bg-green-600 text-white flex items-center justify-center font-bold text-2xl mx-auto mb-4">
                ✓
              </div>
              <h3 className="font-bold text-lg text-gray-900 mb-2">Pantau</h3>
              <p className="text-gray-600 text-sm">
                Pantau progres penanganan aduan Anda
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center glass-effect rounded-2xl p-12 shadow-xl">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Siap Suarakan Aspirasi Anda?
          </h2>
          <p className="text-gray-600 text-lg mb-8">
            Jangan biarkan isu Anda tertanam. Sampaikan melalui ALPEM dan bersama kita ciptakan
            perubahan positif.
          </p>
          <Link
            href="/lapor"
            className="inline-block px-10 py-4 bg-gradient-to-r from-blue-600 to-blue-800 text-white font-bold rounded-lg hover:shadow-lg transform hover:-translate-y-1 transition-all"
          >
            Mulai Sekarang →
          </Link>
        </div>
      </section>
    </main>
  );
}
