import FormAduan from "@/components/FormAduan";

export const metadata = {
  title: "Lapor Aduan - ALPEM",
  description: "Laporkan aspirasi dan pengaduan Anda kepada pihak berwenang melalui ALPEM",
};

export default function LaporPage() {
  return (
    <main className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 animate-slideInDown">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Lapor Aspirasi & Pengaduan
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Sampaikan aspirasi atau pengaduan Anda dengan aman dan terpercaya. Tim kami akan
            menindaklanjuti dengan serius dan transparan.
          </p>
        </div>

        {/* Info Box */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="glass-effect p-6 rounded-xl">
            <div className="text-3xl mb-3">📋</div>
            <h3 className="font-bold text-gray-900 mb-2">Lengkapi Data</h3>
            <p className="text-gray-600 text-sm">
              Isi semua data yang diminta dengan jelas dan lengkap
            </p>
          </div>
          <div className="glass-effect p-6 rounded-xl">
            <div className="text-3xl mb-3">🔒</div>
            <h3 className="font-bold text-gray-900 mb-2">Keamanan Terjamin</h3>
            <p className="text-gray-600 text-sm">
              Data Anda dilindungi dengan enkripsi dan privasi terjaga
            </p>
          </div>
          <div className="glass-effect p-6 rounded-xl">
            <div className="text-3xl mb-3">⏱️</div>
            <h3 className="font-bold text-gray-900 mb-2">Respons Cepat</h3>
            <p className="text-gray-600 text-sm">
              Kami akan merespons aduan Anda dalam waktu 3 hari kerja
            </p>
          </div>
        </div>

        {/* Form */}
        <FormAduan />

        {/* Tips Section */}
        <div className="mt-16 glass-effect p-8 rounded-xl">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">💡 Tips Membuat Laporan yang Efektif</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex gap-4">
              <span className="text-2xl">✓</span>
              <div>
                <h4 className="font-bold text-gray-900 mb-1">Jelaskan Masalah dengan Detail</h4>
                <p className="text-gray-600 text-sm">
                  Semakin detail dan jelas penjelasan Anda, semakin mudah kami untuk menindaklanjuti
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="text-2xl">✓</span>
              <div>
                <h4 className="font-bold text-gray-900 mb-1">Sertakan Bukti atau Dokumentasi</h4>
                <p className="text-gray-600 text-sm">
                  Jika memungkinkan, lampirkan foto, video, atau dokumen pendukung
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="text-2xl">✓</span>
              <div>
                <h4 className="font-bold text-gray-900 mb-1">Cantumkan Lokasi Kejadian</h4>
                <p className="text-gray-600 text-sm">
                  Lokasi yang spesifik membantu kami dalam investigasi dan follow-up
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="text-2xl">✓</span>
              <div>
                <h4 className="font-bold text-gray-900 mb-1">Gunakan Kontak yang Aktif</h4>
                <p className="text-gray-600 text-sm">
                  Pastikan nomor kontak yang Anda berikan selalu aktif untuk follow-up
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
