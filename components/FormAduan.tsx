"use client";

import { useState } from "react";
import { createAduan } from "@/services/aduanService";

export default function FormAduan() {
  const [form, setForm] = useState({
    nama_pelapor: "",
    kontak: "",
    alamat: "",
    nik: "",
    aduan: "",
    lokasi: "",
    deskripsi: "",
    kategori: "umum",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: string; text: string } | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      await createAduan(form);
      setMessage({
        type: "success",
        text: "✅ Aduan Anda berhasil dikirim! Nomor referensi akan dikirim ke kontak yang Anda berikan.",
      });
      setForm({
        nama_pelapor: "",
        kontak: "",
        alamat: "",
        nik: "",
        aduan: "",
        lokasi: "",
        deskripsi: "",
        kategori: "umum",
      });
    } catch (error) {
      setMessage({
        type: "error",
        text: "❌ Terjadi kesalahan saat mengirim aduan. Silakan coba lagi.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <form onSubmit={handleSubmit} className="glass-effect rounded-xl p-8 shadow-lg">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">📝 Form Lapor Aduan</h2>

        {/* Alert Messages */}
        {message && (
          <div
            className={`mb-6 p-4 rounded-lg ${
              message.type === "success"
                ? "bg-green-100 text-green-800 border border-green-300"
                : "bg-red-100 text-red-800 border border-red-300"
            }`}
          >
            {message.text}
          </div>
        )}

        {/* Row 1: Nama & Kontak */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Nama Lengkap <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="nama_pelapor"
              value={form.nama_pelapor}
              onChange={handleChange}
              required
              placeholder="Masukkan nama lengkap Anda"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Nomor Kontak <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              name="kontak"
              value={form.kontak}
              onChange={handleChange}
              required
              placeholder="Contoh: 08123456789"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            />
          </div>
        </div>

        {/* Row 2: Alamat & NIK */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Alamat
            </label>
            <input
              type="text"
              name="alamat"
              value={form.alamat}
              onChange={handleChange}
              placeholder="Masukkan alamat lengkap"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              NIK
            </label>
            <input
              type="number"
              name="nik"
              value={form.nik}
              onChange={handleChange}
              placeholder="Nomor Induk Kependudukan"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            />
          </div>
        </div>

        {/* Row 3: Judul & Kategori */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Judul Aduan <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="aduan"
              value={form.aduan}
              onChange={handleChange}
              required
              placeholder="Ringkas masalah Anda"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Kategori
            </label>
            <select
              name="kategori"
              value={form.kategori}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all bg-white"
            >
              <option value="umum">Umum</option>
              <option value="korupsi">Dugaan Korupsi</option>
              <option value="pelayanan">Keluhan Pelayanan</option>
              <option value="infrastruktur">Infrastruktur</option>
              <option value="keamanan">Keamanan</option>
            </select>
          </div>
        </div>

        {/* Lokasi */}
        <div className="mb-4">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Lokasi Kejadian
          </label>
          <input
            type="text"
            name="lokasi"
            value={form.lokasi}
            onChange={handleChange}
            placeholder="Masukkan lokasi tempat kejadian"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
          />
        </div>

        {/* Deskripsi */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Uraian Detail <span className="text-red-500">*</span>
          </label>
          <textarea
            name="deskripsi"
            value={form.deskripsi}
            onChange={handleChange}
            required
            placeholder="Jelaskan detail aduan Anda dengan lengkap..."
            rows={6}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 px-6 bg-gradient-to-r from-blue-600 to-blue-800 text-white font-semibold rounded-lg hover:shadow-lg transform hover:-translate-y-1 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Mengirim..." : "🚀 Kirim Aduan"}
        </button>

        <p className="text-sm text-gray-600 text-center mt-4">
          Terimakasih telah mempercayai platform ALPEM kami
        </p>
      </form>
    </div>
  );
}
