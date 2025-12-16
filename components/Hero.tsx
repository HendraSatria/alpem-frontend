import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden py-20 md:py-32">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center animate-slideInDown">
        {/* Badge */}
        <div className="inline-block mb-6">
          <span className="px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold">
            ⭐ Platform Aspirasi & Pengaduan Terpercaya
          </span>
        </div>

        {/* Main Title */}
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
          Suarakan Aspirasi Anda dengan{" "}
          <span className="gradient-primary bg-clip-text text-transparent">
            ALPEM
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
          Platform digital terpadu untuk menerima, memproses, dan merespons aspirasi dan pengaduan
          masyarakat dengan cepat, transparan, dan akuntabel.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Link
            href="/lapor"
            className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-800 text-white font-semibold rounded-lg hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 inline-block text-center"
          >
            🎯 Lapor Sekarang
          </Link>
          <Link
            href="/aduan"
            className="px-8 py-4 border-2 border-blue-600 text-blue-600 font-semibold rounded-lg hover:bg-blue-50 transition-all duration-300 inline-block text-center"
          >
            📋 Lihat Daftar Aduan
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          <div className="glass-effect p-6 rounded-xl">
            <h3 className="text-3xl font-bold text-blue-600 mb-2">1000+</h3>
            <p className="text-gray-600 font-medium">Aduan Tertangani</p>
          </div>
          <div className="glass-effect p-6 rounded-xl">
            <h3 className="text-3xl font-bold text-green-600 mb-2">95%</h3>
            <p className="text-gray-600 font-medium">Kepuasan Pengguna</p>
          </div>
          <div className="glass-effect p-6 rounded-xl">
            <h3 className="text-3xl font-bold text-orange-600 mb-2">24/7</h3>
            <p className="text-gray-600 font-medium">Layanan Tersedia</p>
          </div>
        </div>
      </div>
    </section>
  );
}
