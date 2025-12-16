"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function AdminSidebar() {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const isActive = (path: string) => {
    return pathname.startsWith(path);
  };

  const menuItems = [
    { label: "Dashboard", icon: "📊", href: "/admin/dashboard" },
    { label: "Kelola Petugas", icon: "👥", href: "/admin/petugas" },
    { label: "Kelola Tanggapan", icon: "💬", href: "/admin/tanggapan" },
    { label: "Laporan", icon: "📄", href: "/admin/laporan" },
    { label: "Pengaturan", icon: "⚙️", href: "/admin/settings" },
  ];

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-64 bg-gradient-to-b from-blue-900 to-blue-800 min-h-screen flex-col fixed left-0 top-0 pt-20 z-40">
        <nav className="flex-1 px-4 py-6 space-y-2">
          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                isActive(item.href)
                  ? "bg-white text-blue-900 font-semibold shadow-lg"
                  : "text-blue-100 hover:bg-blue-700"
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>

        {/* Sidebar Footer */}
        <div className="border-t border-blue-700 p-4">
          <p className="text-blue-100 text-xs text-center">© 2024 ALPEM Admin</p>
        </div>
      </aside>

      {/* Mobile Sidebar */}
      <div
        className={`fixed inset-0 bg-black/50 z-30 md:hidden transition-opacity ${
          isCollapsed ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
        onClick={() => setIsCollapsed(true)}
      />

      <aside
        className={`fixed left-0 top-0 w-64 h-screen bg-gradient-to-b from-blue-900 to-blue-800 z-40 md:hidden transition-transform pt-20 ${
          isCollapsed ? "-translate-x-full" : "translate-x-0"
        }`}
      >
        <nav className="px-4 py-6 space-y-2">
          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsCollapsed(true)}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                isActive(item.href)
                  ? "bg-white text-blue-900 font-semibold shadow-lg"
                  : "text-blue-100 hover:bg-blue-700"
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>
      </aside>

      {/* Mobile Menu Toggle Button */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="fixed bottom-6 right-6 md:hidden w-14 h-14 bg-blue-600 text-white rounded-full shadow-lg flex items-center justify-center text-2xl hover:bg-blue-700 z-35"
      >
        ☰
      </button>
    </>
  );
}
