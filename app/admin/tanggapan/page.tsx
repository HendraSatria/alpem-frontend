"use client";

import { useState } from "react";
import StatusBadge from "@/components/StatusBadge";

interface Tanggapan {
  Id_tanggapan: number;
  Id_aduan: number;
  Nama_pelapor: string;
  Judul_aduan: string;
  Status: string;
  Tanggapan: string;
  Nama_Petugas: string;
  Tanggal_tanggapan: string;
}

export default function KelolaTanggapanPage() {
  const [tanggapan, setTanggapan] = useState<Tanggapan[]>([
    {
      Id_tanggapan: 1,
      Id_aduan: 101,
      Nama_pelapor: "Budi Santoso",
      Judul_aduan: "Jalan berlubang di Jl. Merdeka",
      Status: "processing",
      Tanggapan: "Sedang dilakukan survey lokasi untuk perbaikan",
      Nama_Petugas: "Ani Wijaya",
      Tanggal_tanggapan: "2024-12-16",
    },
    {
      Id_tanggapan: 2,
      Id_aduan: 102,
      Nama_pelapor: "Ani Wijaya",
      Judul_aduan: "Lampu jalan rusak di Perumahan Sentosa",
      Status: "resolved",
      Tanggapan: "Lampu telah diperbaiki dan sudah menyala normal",
      Nama_Petugas: "Roni Hartanto",
      Tanggal_tanggapan: "2024-12-15",
    },
    {
      Id_tanggapan: 3,
      Id_aduan: 103,
      Nama_pelapor: "Roni Hartanto",
      Judul_aduan: "Dugaan korupsi di kantor kelurahan",
      Status: "pending",
      Tanggapan: "",
      Nama_Petugas: "-",
      Tanggal_tanggapan: "2024-12-16",
    },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [selectedTanggapan, setSelectedTanggapan] = useState<Tanggapan | null>(null);
  const [formData, setFormData] = useState({ Status: "pending", Tanggapan: "" });

  const handleUpdateClick = (t: Tanggapan) => {
    setSelectedTanggapan(t);
    setFormData({ Status: t.Status, Tanggapan: t.Tanggapan });
    setShowModal(true);
  };

  const handleSave = () => {
    if (!selectedTanggapan) return;

    setTanggapan(
      tanggapan.map((t) =>
        t.Id_tanggapan === selectedTanggapan.Id_tanggapan
          ? { ...t, Status: formData.Status, Tanggapan: formData.Tanggapan }
          : t
      )
    );
    setShowModal(false);
  };

  return (
    <div className="space-y-6 animate-slideInDown">
      {/* Page Header */}
      <div>
        <h1 className="text-4xl font-bold text-gray-900">💬 Kelola Tanggapan Aduan</h1>
        <p className="text-gray-600 mt-1">Kelola dan berikan tanggapan terhadap setiap aduan masyarakat</p>
      </div>

      {/* Filter Section */}
      <div className="glass-effect rounded-xl p-6 shadow-lg">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Filter Status
            </label>
            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
              <option value="">Semua Status</option>
              <option value="pending">⏳ Menunggu</option>
              <option value="processing">⚙️ Diproses</option>
              <option value="resolved">✅ Selesai</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Cari
            </label>
            <input
              type="text"
              placeholder="Nama atau judul aduan..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex items-end">
            <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              🔍 Cari
            </button>
          </div>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="glass-effect p-4 rounded-lg">
          <p className="text-gray-600 text-sm">Total Tanggapan</p>
          <p className="text-3xl font-bold text-gray-900 mt-1">{tanggapan.length}</p>
        </div>
        <div className="glass-effect p-4 rounded-lg">
          <p className="text-gray-600 text-sm">Menunggu</p>
          <p className="text-3xl font-bold text-yellow-600 mt-1">
            {tanggapan.filter((t) => t.Status === "pending").length}
          </p>
        </div>
        <div className="glass-effect p-4 rounded-lg">
          <p className="text-gray-600 text-sm">Diproses</p>
          <p className="text-3xl font-bold text-blue-600 mt-1">
            {tanggapan.filter((t) => t.Status === "processing").length}
          </p>
        </div>
        <div className="glass-effect p-4 rounded-lg">
          <p className="text-gray-600 text-sm">Selesai</p>
          <p className="text-3xl font-bold text-green-600 mt-1">
            {tanggapan.filter((t) => t.Status === "resolved").length}
          </p>
        </div>
      </div>

      {/* Tanggapan List */}
      <div className="space-y-4">
        {tanggapan.map((t) => (
          <div key={t.Id_tanggapan} className="glass-effect rounded-xl p-6 shadow-lg">
            {/* Header */}
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-bold text-gray-900">
                  #{t.Id_aduan} - {t.Judul_aduan}
                </h3>
                <p className="text-gray-600 text-sm mt-1">📝 {t.Nama_pelapor}</p>
              </div>
              <div className="flex items-center gap-2">
                <StatusBadge status={t.Status} />
                <span className="text-xs text-gray-500">{t.Tanggal_tanggapan}</span>
              </div>
            </div>

            {/* Divider */}
            <div className="border-b border-gray-200 my-4" />

            {/* Content */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">👤 Petugas Penanganan</h4>
                <p className="text-gray-700">{t.Nama_Petugas}</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">💬 Tanggapan</h4>
                <p className="text-gray-700">
                  {t.Tanggapan || <span className="text-gray-400 italic">Belum ada tanggapan</span>}
                </p>
              </div>
            </div>

            {/* Action Button */}
            <div className="flex gap-2">
              <button
                onClick={() => handleUpdateClick(t)}
                className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors font-medium"
              >
                ✏️ Update Tanggapan
              </button>
              <button className="px-4 py-2 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 transition-colors font-medium">
                👁️ Lihat Detail
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Update Tanggapan */}
      {showModal && selectedTanggapan && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="glass-effect rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 flex justify-between items-center p-6 border-b border-gray-200 bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-t-xl">
              <h3 className="text-lg font-bold">✏️ Update Tanggapan Aduan #{selectedTanggapan.Id_aduan}</h3>
              <button onClick={() => setShowModal(false)} className="text-2xl hover:text-gray-200">
                ✕
              </button>
            </div>

            <div className="p-6 space-y-4">
              {/* Aduan Info */}
              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">📋 Judul Aduan</p>
                <p className="font-semibold text-gray-900">{selectedTanggapan.Judul_aduan}</p>
              </div>

              {/* Status */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Status
                </label>
                <select
                  value={formData.Status}
                  onChange={(e) => setFormData({ ...formData, Status: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                >
                  <option value="pending">⏳ Menunggu</option>
                  <option value="processing">⚙️ Diproses</option>
                  <option value="resolved">✅ Selesai</option>
                </select>
              </div>

              {/* Tanggapan */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Tanggapan/Catatan
                </label>
                <textarea
                  value={formData.Tanggapan}
                  onChange={(e) => setFormData({ ...formData, Tanggapan: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  rows={6}
                  placeholder="Berikan tanggapan atau update terkini tentang penanganan aduan..."
                />
              </div>

              {/* Buttons */}
              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Batal
                </button>
                <button
                  onClick={handleSave}
                  className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-lg hover:shadow-lg transition-all"
                >
                  💾 Simpan Tanggapan
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
