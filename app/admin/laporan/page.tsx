"use client";

import { useState } from "react";

interface LaporanData {
  bulan: string;
  total_aduan: number;
  total_ditangani: number;
  total_selesai: number;
  persentase: number;
}

export default function LaporanPage() {
  const [laporanData] = useState<LaporanData[]>([
    { bulan: "Januari", total_aduan: 45, total_ditangani: 40, total_selesai: 35, persentase: 78 },
    { bulan: "Februari", total_aduan: 52, total_ditangani: 48, total_selesai: 42, persentase: 81 },
    { bulan: "Maret", total_aduan: 38, total_ditangani: 35, total_selesai: 32, persentase: 84 },
    { bulan: "April", total_aduan: 61, total_ditangani: 55, total_selesai: 48, persentase: 79 },
    { bulan: "Mei", total_aduan: 47, total_ditangani: 45, total_selesai: 41, persentase: 87 },
    { bulan: "Juni", total_aduan: 53, total_ditangani: 51, total_selesai: 47, persentase: 89 },
  ]);

  const [selectedMonth, setSelectedMonth] = useState("all");
  const [exportFormat, setExportFormat] = useState("pdf");

  const totalAduan = laporanData.reduce((sum, item) => sum + item.total_aduan, 0);
  const totalDitangani = laporanData.reduce((sum, item) => sum + item.total_ditangani, 0);
  const totalSelesai = laporanData.reduce((sum, item) => sum + item.total_selesai, 0);
  const avgPersentase = (laporanData.reduce((sum, item) => sum + item.persentase, 0) / laporanData.length).toFixed(1);

  const handleExport = () => {
    alert(`Export laporan dalam format ${exportFormat.toUpperCase()} dimulai...`);
  };

  return (
    <div className="space-y-6 animate-slideInDown">
      {/* Page Header */}
      <div className="flex justify-between items-center flex-wrap gap-4">
        <div>
          <h1 className="text-4xl font-bold text-gray-900">📊 Laporan Aduan</h1>
          <p className="text-gray-600 mt-1">Laporan statistik penanganan aduan dan kinerja</p>
        </div>
        <div className="flex gap-2">
          <select
            value={exportFormat}
            onChange={(e) => setExportFormat(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          >
            <option value="pdf">📄 PDF</option>
            <option value="excel">📊 Excel</option>
            <option value="csv">📋 CSV</option>
          </select>
          <button
            onClick={handleExport}
            className="px-6 py-2 bg-gradient-to-r from-green-600 to-green-800 text-white font-semibold rounded-lg hover:shadow-lg transition-all"
          >
            ⬇️ Export
          </button>
        </div>
      </div>

      {/* Key Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-effect rounded-xl p-6 shadow-lg">
          <p className="text-gray-600 text-sm font-medium">Total Aduan (6 Bulan)</p>
          <h3 className="text-3xl font-bold text-blue-600 mt-2">{totalAduan}</h3>
          <p className="text-xs text-gray-500 mt-2">Rata-rata: {(totalAduan / 6).toFixed(0)}/bulan</p>
        </div>
        <div className="glass-effect rounded-xl p-6 shadow-lg">
          <p className="text-gray-600 text-sm font-medium">Total Ditangani</p>
          <h3 className="text-3xl font-bold text-orange-600 mt-2">{totalDitangani}</h3>
          <p className="text-xs text-gray-500 mt-2">
            {((totalDitangani / totalAduan) * 100).toFixed(1)}% dari total
          </p>
        </div>
        <div className="glass-effect rounded-xl p-6 shadow-lg">
          <p className="text-gray-600 text-sm font-medium">Total Selesai</p>
          <h3 className="text-3xl font-bold text-green-600 mt-2">{totalSelesai}</h3>
          <p className="text-xs text-gray-500 mt-2">
            {((totalSelesai / totalAduan) * 100).toFixed(1)}% dari total
          </p>
        </div>
        <div className="glass-effect rounded-xl p-6 shadow-lg">
          <p className="text-gray-600 text-sm font-medium">Efisiensi Penyelesaian</p>
          <h3 className="text-3xl font-bold text-purple-600 mt-2">{avgPersentase}%</h3>
          <p className="text-xs text-gray-500 mt-2">Rata-rata 6 bulan terakhir</p>
        </div>
      </div>

      {/* Chart Visualization */}
      <div className="glass-effect rounded-xl p-6 shadow-lg">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">📈 Grafik Penanganan Aduan</h2>

        <div className="space-y-6">
          {laporanData.map((data) => (
            <div key={data.bulan}>
              <div className="flex justify-between items-center mb-2">
                <h4 className="font-semibold text-gray-900">{data.bulan}</h4>
                <div className="flex gap-4 text-sm">
                  <span className="text-blue-600">
                    📋 {data.total_aduan} aduan
                  </span>
                  <span className="text-green-600">
                    ✅ {data.persentase}%
                  </span>
                </div>
              </div>

              {/* Progress Bars */}
              <div className="space-y-2">
                {/* Total Aduan */}
                <div>
                  <div className="flex justify-between text-xs text-gray-600 mb-1">
                    <span>Jumlah Aduan</span>
                    <span>{data.total_aduan}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-500 h-2 rounded-full"
                      style={{ width: `${(data.total_aduan / 65) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Ditangani */}
                <div>
                  <div className="flex justify-between text-xs text-gray-600 mb-1">
                    <span>Ditangani</span>
                    <span>{data.total_ditangani}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-orange-500 h-2 rounded-full"
                      style={{ width: `${(data.total_ditangani / 65) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Selesai */}
                <div>
                  <div className="flex justify-between text-xs text-gray-600 mb-1">
                    <span>Selesai</span>
                    <span>{data.total_selesai}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-green-500 h-2 rounded-full"
                      style={{ width: `${(data.total_selesai / 65) * 100}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Divider */}
              {laporanData.indexOf(data) < laporanData.length - 1 && (
                <div className="border-b border-gray-200 mt-4" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Detailed Table */}
      <div className="glass-effect rounded-xl shadow-lg overflow-hidden">
        <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
          <h3 className="text-xl font-bold">📋 Tabel Detail Laporan</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-100 border-b border-gray-300">
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Bulan</th>
                <th className="px-6 py-3 text-center text-sm font-semibold text-gray-900">Total Aduan</th>
                <th className="px-6 py-3 text-center text-sm font-semibold text-gray-900">Ditangani</th>
                <th className="px-6 py-3 text-center text-sm font-semibold text-gray-900">Selesai</th>
                <th className="px-6 py-3 text-center text-sm font-semibold text-gray-900">Efisiensi</th>
              </tr>
            </thead>
            <tbody>
              {laporanData.map((data, idx) => (
                <tr key={data.bulan} className={`border-b border-gray-200 ${idx % 2 === 0 ? "bg-white" : "bg-gray-50"}`}>
                  <td className="px-6 py-4 text-sm font-semibold text-gray-900">{data.bulan}</td>
                  <td className="px-6 py-4 text-center text-sm text-gray-900">{data.total_aduan}</td>
                  <td className="px-6 py-4 text-center text-sm text-orange-600 font-medium">{data.total_ditangani}</td>
                  <td className="px-6 py-4 text-center text-sm text-green-600 font-medium">{data.total_selesai}</td>
                  <td className="px-6 py-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-20 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className="bg-gradient-to-r from-green-500 to-emerald-600 h-full"
                          style={{ width: `${data.persentase}%` }}
                        />
                      </div>
                      <span className="text-sm font-semibold text-gray-900">{data.persentase}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Additional Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Summary */}
        <div className="glass-effect rounded-xl p-6 shadow-lg">
          <h3 className="text-lg font-bold text-gray-900 mb-4">📊 Ringkasan Kinerja</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Rata-rata aduan per bulan</span>
              <span className="font-semibold text-gray-900">{(totalAduan / 6).toFixed(0)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Tingkat penanganan</span>
              <span className="font-semibold text-orange-600">{((totalDitangani / totalAduan) * 100).toFixed(1)}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Tingkat penyelesaian</span>
              <span className="font-semibold text-green-600">{((totalSelesai / totalAduan) * 100).toFixed(1)}%</span>
            </div>
            <div className="flex justify-between pt-3 border-t border-gray-200">
              <span className="text-gray-600 font-medium">Efisiensi rata-rata</span>
              <span className="font-bold text-purple-600">{avgPersentase}%</span>
            </div>
          </div>
        </div>

        {/* Recommendations */}
        <div className="glass-effect rounded-xl p-6 shadow-lg">
          <h3 className="text-lg font-bold text-gray-900 mb-4">💡 Rekomendasi</h3>
          <div className="space-y-3">
            <div className="flex gap-3">
              <span className="text-xl">✓</span>
              <div>
                <p className="font-medium text-gray-900">Tingkatkan kapasitas</p>
                <p className="text-sm text-gray-600">Tambah petugas untuk bulan-bulan dengan aduan tinggi</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-xl">✓</span>
              <div>
                <p className="font-medium text-gray-900">Optimasi proses</p>
                <p className="text-sm text-gray-600">Percepat waktu penanganan untuk meningkatkan efisiensi</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-xl">✓</span>
              <div>
                <p className="font-medium text-gray-900">Komunikasi lebih baik</p>
                <p className="text-sm text-gray-600">Berikan update lebih sering kepada pelapor</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
