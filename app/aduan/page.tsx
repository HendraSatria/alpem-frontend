"use client";

import { useEffect, useState } from "react";
import { getAduan } from "@/services/aduanService";
import { Aduan } from "@/types/aduan";
import AduanTable from "@/components/AduanTable";
import Link from "next/link";

export default function AduanPage() {
  const [data, setData] = useState<Aduan[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const result = await getAduan();
        setData(result);
      } catch (error) {
        console.error("Error fetching aduan:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  // Filter data
  const filteredData = data.filter((item) => {
    const matchSearch =
      item.Nama_pelapor.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.Kontak.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.Lokasi?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchFilter =
      filterStatus === "all" || (item.Status?.toLowerCase() === filterStatus.toLowerCase());

    return matchSearch && matchFilter;
  });

  return (
    <main className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12 animate-slideInDown">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            📋 Daftar Semua Aduan
          </h1>
          <p className="text-gray-600 text-lg">
            Lihat semua aduan yang telah diterima dan status penanganannya
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="glass-effect p-6 rounded-lg">
            <div className="text-3xl font-bold text-blue-600">{data.length}</div>
            <div className="text-gray-600 text-sm">Total Aduan</div>
          </div>
          <div className="glass-effect p-6 rounded-lg">
            <div className="text-3xl font-bold text-yellow-600">
              {data.filter((d) => d.Status === "pending").length}
            </div>
            <div className="text-gray-600 text-sm">Menunggu</div>
          </div>
          <div className="glass-effect p-6 rounded-lg">
            <div className="text-3xl font-bold text-blue-600">
              {data.filter((d) => d.Status === "processing").length}
            </div>
            <div className="text-gray-600 text-sm">Diproses</div>
          </div>
          <div className="glass-effect p-6 rounded-lg">
            <div className="text-3xl font-bold text-green-600">
              {data.filter((d) => d.Status === "resolved").length}
            </div>
            <div className="text-gray-600 text-sm">Selesai</div>
          </div>
        </div>

        {/* Filters */}
        <div className="glass-effect p-6 rounded-xl mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Search */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                🔍 Cari
              </label>
              <input
                type="text"
                placeholder="Cari nama, kontak, atau lokasi..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Filter Status */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                📊 Filter Status
              </label>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              >
                <option value="all">Semua Status</option>
                <option value="pending">Menunggu</option>
                <option value="processing">Diproses</option>
                <option value="resolved">Selesai</option>
              </select>
            </div>

            {/* Refresh */}
            <div className="flex items-end">
              <button
                onClick={() => window.location.reload()}
                className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                🔄 Refresh Data
              </button>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="glass-effect rounded-xl overflow-hidden shadow-lg">
          <div className="overflow-x-auto">
            {isLoading ? (
              <div className="flex justify-center items-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
              </div>
            ) : filteredData.length > 0 ? (
              <AduanTable aduan={filteredData} isLoading={false} />
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">
                  {searchTerm || filterStatus !== "all"
                    ? "Tidak ada aduan yang sesuai dengan filter Anda"
                    : "Tidak ada data aduan"}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">Ingin membuat aduan baru?</p>
          <Link
            href="/lapor"
            className="inline-block px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-800 text-white font-semibold rounded-lg hover:shadow-lg transition-all"
          >
            Buat Aduan Sekarang →
          </Link>
        </div>
      </div>
    </main>
  );
}
