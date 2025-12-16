"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { getAduan } from "@/services/aduanService";
import { Aduan } from "@/types/aduan";
import StatusBadge from "@/components/StatusBadge";

export default function AdminDashboard() {
  const [aduan, setAduan] = useState<Aduan[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getAduan();
        setAduan(data.slice(0, 5)); // Get last 5
      } catch (error) {
        console.error("Error fetching aduan:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  const stats = [
    {
      title: "Total Aduan",
      value: aduan.length,
      icon: "📋",
      color: "bg-blue-500",
      link: "/admin/tanggapan",
    },
    {
      title: "Menunggu Diproses",
      value: aduan.filter((a) => a.Status === "pending").length,
      icon: "⏳",
      color: "bg-yellow-500",
      link: "/admin/tanggapan",
    },
    {
      title: "Sedang Diproses",
      value: aduan.filter((a) => a.Status === "processing").length,
      icon: "⚙️",
      color: "bg-blue-600",
      link: "/admin/tanggapan",
    },
    {
      title: "Selesai",
      value: aduan.filter((a) => a.Status === "resolved").length,
      icon: "✅",
      color: "bg-green-500",
      link: "/admin/tanggapan",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="animate-slideInDown">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Dashboard Admin</h1>
        <p className="text-gray-600">Selamat datang kembali! Berikut ringkasan aktivitas terbaru.</p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-slideInUp">
        {stats.map((stat) => (
          <Link key={stat.title} href={stat.link}>
            <div className="card-hover glass-effect p-6 rounded-xl cursor-pointer">
              <div className="flex justify-between items-start mb-4">
                <div className={`${stat.color} text-white rounded-lg p-3 text-2xl`}>
                  {stat.icon}
                </div>
                <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                  Updated
                </span>
              </div>
              <p className="text-gray-600 text-sm font-medium">{stat.title}</p>
              <h3 className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</h3>
            </div>
          </Link>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Complaints */}
        <div className="lg:col-span-2 glass-effect rounded-xl p-6 shadow-lg">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">📋 Aduan Terbaru</h2>
            <Link
              href="/admin/tanggapan"
              className="text-blue-600 hover:text-blue-800 text-sm font-medium"
            >
              Lihat Semua →
            </Link>
          </div>

          {isLoading ? (
            <div className="flex justify-center py-8">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
            </div>
          ) : aduan.length > 0 ? (
            <div className="space-y-4">
              {aduan.map((item) => (
                <div
                  key={item.Id_aduan}
                  className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                >
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h4 className="font-semibold text-gray-900 text-sm">
                        #{item.Id_aduan} - {item.Nama_pelapor}
                      </h4>
                      <p className="text-gray-600 text-sm mt-1">{item.Deskripsi?.substring(0, 100)}...</p>
                    </div>
                    <StatusBadge status={item.Status || "pending"} />
                  </div>
                  <div className="flex justify-between items-center text-xs text-gray-500">
                    <span>📍 {item.Lokasi}</span>
                    <span>📱 {item.Kontak}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">Tidak ada data aduan</div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="space-y-4">
          <div className="glass-effect rounded-xl p-6 shadow-lg">
            <h3 className="text-xl font-bold text-gray-900 mb-4">⚡ Quick Actions</h3>
            <div className="space-y-3">
              <Link
                href="/admin/petugas"
                className="flex items-center gap-3 p-3 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
              >
                <span className="text-2xl">👥</span>
                <div className="text-sm">
                  <p className="font-semibold text-gray-900">Kelola Petugas</p>
                  <p className="text-gray-600">Tambah/edit petugas</p>
                </div>
              </Link>

              <Link
                href="/admin/tanggapan"
                className="flex items-center gap-3 p-3 bg-green-50 hover:bg-green-100 rounded-lg transition-colors"
              >
                <span className="text-2xl">💬</span>
                <div className="text-sm">
                  <p className="font-semibold text-gray-900">Tanggapan</p>
                  <p className="text-gray-600">Kelola tanggapan</p>
                </div>
              </Link>

              <Link
                href="/admin/laporan"
                className="flex items-center gap-3 p-3 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors"
              >
                <span className="text-2xl">📊</span>
                <div className="text-sm">
                  <p className="font-semibold text-gray-900">Laporan</p>
                  <p className="text-gray-600">Lihat laporan</p>
                </div>
              </Link>
            </div>
          </div>

          {/* Activity Summary */}
          <div className="glass-effect rounded-xl p-6 shadow-lg">
            <h3 className="text-lg font-bold text-gray-900 mb-4">📈 Ringkasan</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Aduan Hari Ini</span>
                <span className="font-semibold text-gray-900">5</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Tanggapan Hari Ini</span>
                <span className="font-semibold text-gray-900">3</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-gray-200">
                <span className="text-gray-600">Tingkat Penyelesaian</span>
                <span className="font-semibold text-green-600">85%</span>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mt-4">
              <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-green-500 to-emerald-600 h-full rounded-full"
                  style={{ width: "85%" }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
