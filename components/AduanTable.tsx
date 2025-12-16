"use client";

import { Aduan } from "@/types/aduan";
import StatusBadge from "./StatusBadge";
import Link from "next/link";

interface AduanTableProps {
  aduan: Aduan[];
  isLoading?: boolean;
}

export default function AduanTable({ aduan, isLoading = false }: AduanTableProps) {
  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
      </div>
    );
  }

  if (aduan.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">Tidak ada data aduan</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="bg-gray-100 border-b-2 border-gray-300">
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">ID</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Nama Pelapor</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Kontak</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Lokasi</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {aduan.map((item) => (
            <tr
              key={item.Id_aduan}
              className="border-b border-gray-200 hover:bg-blue-50 transition-colors"
            >
              <td className="px-6 py-4 text-sm text-gray-900">#{item.Id_aduan}</td>
              <td className="px-6 py-4 text-sm text-gray-900 font-medium">{item.Nama_pelapor}</td>
              <td className="px-6 py-4 text-sm text-gray-600">{item.Kontak}</td>
              <td className="px-6 py-4 text-sm text-gray-600">{item.Lokasi}</td>
              <td className="px-6 py-4 text-sm">
                <StatusBadge status={item.Status || "pending"} />
              </td>
              <td className="px-6 py-4 text-sm">
                <Link
                  href={`/aduan/${item.Id_aduan}`}
                  className="text-blue-600 hover:text-blue-800 font-medium"
                >
                  Lihat Detail
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
