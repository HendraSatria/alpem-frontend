"use client";

import { useState } from "react";
import { getAduanById } from "@/services/aduanService";
import { Aduan } from "@/types/aduan";
import StatusBadge from "@/components/StatusBadge";

export default function StatusPage() {
  const [aduanId, setAduanId] = useState("");
  const [aduan, setAduan] = useState<Aduan | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setAduan(null);

    try {
      const result = await getAduanById(parseInt(aduanId));
      setAduan(result);
    } catch (err) {
      setError("Nomor aduan tidak ditemukan. Silakan cek kembali.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 animate-slideInDown">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            📍 Cek Status Aduan
          </h1>
          <p className="text-gray-600 text-lg">
            Masukkan nomor aduan Anda untuk memantau status penanganan
          </p>
        </div>

        {/* Search Form */}
        <div className="glass-effect rounded-xl p-8 shadow-lg mb-12">
          <form onSubmit={handleSearch}>
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="number"
                value={aduanId}
                onChange={(e) => setAduanId(e.target.value)}
                placeholder="Masukkan nomor aduan (misal: 123)"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                required
              />
              <button
                type="submit"
                disabled={loading}
                className="px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-800 text-white font-semibold rounded-lg hover:shadow-lg transition-all disabled:opacity-50"
              >
                {loading ? "Mencari..." : "🔍 Cari"}
              </button>
            </div>
          </form>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-8 p-4 bg-red-100 text-red-800 border border-red-300 rounded-lg">
            ❌ {error}
          </div>
        )}

        {/* Result */}
        {aduan && (
          <div className="glass-effect rounded-xl p-8 shadow-lg animate-slideInUp">
            {/* Status */}
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg mb-8">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-gray-900">Nomor Aduan #{aduan.Id_aduan}</h2>
                <StatusBadge status={aduan.Status || "pending"} />
              </div>
              <div className="text-gray-600">
                {aduan.Status === "pending" && (
                  <p>⏳ Aduan Anda sedang dalam antrian untuk diproses</p>
                )}
                {aduan.Status === "processing" && (
                  <p>⚙️ Aduan Anda sedang diproses oleh tim kami</p>
                )}
                {aduan.Status === "resolved" && (
                  <p>✅ Aduan Anda telah selesai ditangani</p>
                )}
                {aduan.Status === "rejected" && (
                  <p>❌ Aduan Anda tidak dapat diproses</p>
                )}
              </div>
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              {/* Left Column */}
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">📋 Informasi Pelapor</h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-gray-600 font-medium">Nama Lengkap</p>
                    <p className="text-gray-900 font-semibold">{aduan.Nama_pelapor}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 font-medium">Nomor Kontak</p>
                    <p className="text-gray-900 font-semibold">{aduan.Kontak}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 font-medium">Lokasi Kejadian</p>
                    <p className="text-gray-900 font-semibold">{aduan.Lokasi}</p>
                  </div>
                </div>
              </div>

              {/* Right Column */}
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">👤 Informasi Penanganan</h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-gray-600 font-medium">Petugas Penanganan</p>
                    <p className="text-gray-900 font-semibold">
                      {aduan.Nama_Petugas || "Belum ditugaskan"}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 font-medium">Status Saat Ini</p>
                    <p className="text-gray-900 font-semibold">
                      <StatusBadge status={aduan.Status || "pending"} />
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Description */}
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-4">📝 Deskripsi Aduan</h3>
              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                  {aduan.Deskripsi}
                </p>
              </div>
            </div>

            {/* Timeline */}
            <div className="mt-8 pt-8 border-t border-gray-200">
              <h3 className="text-lg font-bold text-gray-900 mb-6">⏰ Timeline</h3>
              <div className="relative">
                <div className="flex">
                  <div className="flex flex-col items-center">
                    <div className="w-4 h-4 rounded-full bg-green-600" />
                    <div className="w-0.5 h-12 bg-gray-300" />
                  </div>
                  <div className="ml-6 pb-8">
                    <p className="font-semibold text-gray-900">Aduan Diterima</p>
                    <p className="text-sm text-gray-600">Aduan Anda telah tercatat dalam sistem</p>
                  </div>
                </div>

                <div className="flex">
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-4 h-4 rounded-full ${
                        aduan.Status === "processing" || aduan.Status === "resolved"
                          ? "bg-blue-600"
                          : "bg-gray-300"
                      }`}
                    />
                    <div className="w-0.5 h-12 bg-gray-300" />
                  </div>
                  <div className="ml-6 pb-8">
                    <p className="font-semibold text-gray-900">Sedang Diproses</p>
                    <p className="text-sm text-gray-600">Tim kami sedang menyelidiki aduan Anda</p>
                  </div>
                </div>

                <div className="flex">
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-4 h-4 rounded-full ${
                        aduan.Status === "resolved" ? "bg-green-600" : "bg-gray-300"
                      }`}
                    />
                  </div>
                  <div className="ml-6">
                    <p className="font-semibold text-gray-900">Selesai</p>
                    <p className="text-sm text-gray-600">Aduan telah ditangani dan diselesaikan</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Info Box */}
        {!aduan && !error && (
          <div className="glass-effect rounded-xl p-8 text-center">
            <p className="text-gray-600 text-lg">
              Gunakan form di atas untuk mencari status aduan Anda
            </p>
          </div>
        )}

        {/* Help Section */}
        <div className="mt-12 glass-effect rounded-xl p-8">
          <h3 className="text-xl font-bold text-gray-900 mb-4">❓ Bantuan</h3>
          <div className="space-y-4 text-gray-600">
            <p>
              <strong>Bagaimana cara menemukan nomor aduan saya?</strong>
              <br />
              Nomor aduan akan dikirimkan via SMS atau email ke kontak yang Anda berikan setelah
              mengajukan laporan.
            </p>
            <p>
              <strong>Berapa lama waktu penanganan aduan?</strong>
              <br />
              Rata-rata aduan ditangani dalam 5-10 hari kerja, tergantung kompleksitas kasus.
            </p>
            <p>
              <strong>Bagaimana jika aduan saya ditolak?</strong>
              <br />
              Jika aduan ditolak, kami akan memberikan penjelasan alasan penolakan via kontak yang
              Anda berikan.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
