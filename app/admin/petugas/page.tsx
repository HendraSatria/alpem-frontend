"use client";

import { useState } from "react";
import Link from "next/link";

interface Petugas {
  Id_Petugas: number;
  Nama_Petugas: string;
  Email: string;
  No_Telp: string;
  Alamat: string;
  Status: string;
}

export default function KelolaPetugasPage() {
  const [petugas, setPetugas] = useState<Petugas[]>([
    {
      Id_Petugas: 1,
      Nama_Petugas: "Budi Santoso",
      Email: "budi@alpem.id",
      No_Telp: "08123456789",
      Alamat: "Jl. Merdeka No. 123",
      Status: "active",
    },
    {
      Id_Petugas: 2,
      Nama_Petugas: "Ani Wijaya",
      Email: "ani@alpem.id",
      No_Telp: "08234567890",
      Alamat: "Jl. Ahmad Yani No. 456",
      Status: "active",
    },
    {
      Id_Petugas: 3,
      Nama_Petugas: "Roni Hartanto",
      Email: "roni@alpem.id",
      No_Telp: "08345678901",
      Alamat: "Jl. Diponegoro No. 789",
      Status: "inactive",
    },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState<"add" | "edit">("add");
  const [formData, setFormData] = useState<Petugas | null>(null);

  const handleAddClick = () => {
    setModalMode("add");
    setFormData({
      Id_Petugas: 0,
      Nama_Petugas: "",
      Email: "",
      No_Telp: "",
      Alamat: "",
      Status: "active",
    });
    setShowModal(true);
  };

  const handleEditClick = (p: Petugas) => {
    setModalMode("edit");
    setFormData(p);
    setShowModal(true);
  };

  const handleDelete = (id: number) => {
    if (confirm("Yakin ingin menghapus petugas ini?")) {
      setPetugas(petugas.filter((p) => p.Id_Petugas !== id));
    }
  };

  const handleSave = () => {
    if (!formData) return;

    if (modalMode === "add") {
      setPetugas([...petugas, { ...formData, Id_Petugas: Math.max(...petugas.map((p) => p.Id_Petugas)) + 1 }]);
    } else {
      setPetugas(petugas.map((p) => (p.Id_Petugas === formData.Id_Petugas ? formData : p)));
    }
    setShowModal(false);
  };

  return (
    <div className="space-y-6 animate-slideInDown">
      {/* Page Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold text-gray-900">👥 Kelola Petugas</h1>
          <p className="text-gray-600 mt-1">Kelola data petugas yang menangani aduan</p>
        </div>
        <button
          onClick={handleAddClick}
          className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-800 text-white font-semibold rounded-lg hover:shadow-lg transition-all"
        >
          ➕ Tambah Petugas
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="glass-effect p-4 rounded-lg">
          <p className="text-gray-600 text-sm">Total Petugas</p>
          <p className="text-3xl font-bold text-gray-900 mt-1">{petugas.length}</p>
        </div>
        <div className="glass-effect p-4 rounded-lg">
          <p className="text-gray-600 text-sm">Aktif</p>
          <p className="text-3xl font-bold text-green-600 mt-1">
            {petugas.filter((p) => p.Status === "active").length}
          </p>
        </div>
        <div className="glass-effect p-4 rounded-lg">
          <p className="text-gray-600 text-sm">Tidak Aktif</p>
          <p className="text-3xl font-bold text-red-600 mt-1">
            {petugas.filter((p) => p.Status === "inactive").length}
          </p>
        </div>
      </div>

      {/* Table */}
      <div className="glass-effect rounded-xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gradient-to-r from-blue-600 to-blue-800 text-white">
                <th className="px-6 py-4 text-left text-sm font-semibold">ID</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Nama</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Email</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">No. Telp</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Status</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {petugas.map((p, idx) => (
                <tr
                  key={p.Id_Petugas}
                  className={`border-b border-gray-200 hover:bg-gray-50 transition-colors ${
                    idx % 2 === 0 ? "bg-white" : "bg-gray-50"
                  }`}
                >
                  <td className="px-6 py-4 text-sm text-gray-900 font-medium">#{p.Id_Petugas}</td>
                  <td className="px-6 py-4 text-sm text-gray-900 font-medium">{p.Nama_Petugas}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{p.Email}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{p.No_Telp}</td>
                  <td className="px-6 py-4 text-sm">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        p.Status === "active"
                          ? "bg-green-100 text-green-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {p.Status === "active" ? "✅ Aktif" : "❌ Tidak Aktif"}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm space-x-2 flex">
                    <button
                      onClick={() => handleEditClick(p)}
                      className="px-3 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200 transition-colors"
                    >
                      ✏️ Edit
                    </button>
                    <button
                      onClick={() => handleDelete(p.Id_Petugas)}
                      className="px-3 py-1 bg-red-100 text-red-700 rounded hover:bg-red-200 transition-colors"
                    >
                      🗑️ Hapus
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {showModal && formData && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="glass-effect rounded-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 flex justify-between items-center p-6 border-b border-gray-200 bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-t-xl">
              <h3 className="text-lg font-bold">
                {modalMode === "add" ? "➕ Tambah Petugas" : "✏️ Edit Petugas"}
              </h3>
              <button
                onClick={() => setShowModal(false)}
                className="text-2xl hover:text-gray-200"
              >
                ✕
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Nama Petugas
                </label>
                <input
                  type="text"
                  value={formData.Nama_Petugas}
                  onChange={(e) => setFormData({ ...formData, Nama_Petugas: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Nama lengkap"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={formData.Email}
                  onChange={(e) => setFormData({ ...formData, Email: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="email@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  No. Telp
                </label>
                <input
                  type="tel"
                  value={formData.No_Telp}
                  onChange={(e) => setFormData({ ...formData, No_Telp: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="08123456789"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Alamat
                </label>
                <textarea
                  value={formData.Alamat}
                  onChange={(e) => setFormData({ ...formData, Alamat: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  rows={3}
                  placeholder="Alamat lengkap"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Status
                </label>
                <select
                  value={formData.Status}
                  onChange={(e) => setFormData({ ...formData, Status: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                >
                  <option value="active">✅ Aktif</option>
                  <option value="inactive">❌ Tidak Aktif</option>
                </select>
              </div>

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
                  💾 Simpan
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
