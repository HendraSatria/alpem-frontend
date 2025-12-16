"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

interface AdminNavbarProps {
  userName?: string;
  userRole?: string;
}

export default function AdminNavbar({
  userName = "Admin",
  userRole = "Administrator",
}: AdminNavbarProps) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const router = useRouter();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    router.push("/auth/login");
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md border-b-2 border-blue-600">
      <div className="px-4 md:px-6 py-3 flex justify-between items-center md:ml-64">
        {/* Left Side - Logo & Title */}
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-600 to-blue-800 text-white flex items-center justify-center font-bold text-lg">
            A
          </div>
          <div className="hidden sm:block">
            <h1 className="text-xl font-bold gradient-primary bg-clip-text text-transparent">
              ALPEM
            </h1>
            <p className="text-xs text-gray-600">Admin Dashboard</p>
          </div>
        </div>

        {/* Right Side - Notifications & User Menu */}
        <div className="flex items-center gap-4">
          {/* Notifications Bell */}
          <button className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <span className="text-2xl">🔔</span>
            <span className="absolute top-1 right-1 w-3 h-3 bg-red-500 rounded-full" />
          </button>

          {/* User Menu Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-green-400 to-blue-500 flex items-center justify-center text-white font-bold text-sm">
                {(user?.nama_petugas || userName).charAt(0).toUpperCase()}
              </div>
              <div className="hidden sm:block text-left">
                <p className="text-sm font-semibold text-gray-900">{user?.nama_petugas || userName}</p>
                <p className="text-xs text-gray-600">{user?.role === 'admin' ? 'Administrator' : 'Petugas'}</p>
              </div>
              <span className="text-gray-600">▼</span>
            </button>

            {/* Dropdown Menu */}
            {isDropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-50">
                <div className="px-4 py-2 border-b border-gray-200">
                  <p className="text-sm font-semibold text-gray-900">{user?.nama_petugas || userName}</p>
                  <p className="text-xs text-gray-600">{user?.email || 'admin@alpem.local'}</p>
                </div>
                <Link
                  href="/admin/profile"
                  className="block px-4 py-2 hover:bg-gray-50 text-gray-700"
                >
                  👤 Profile
                </Link>
                <Link
                  href="/admin/settings"
                  className="block px-4 py-2 hover:bg-gray-50 text-gray-700"
                >
                  ⚙️ Pengaturan
                </Link>
                <Link
                  href="/admin/logs"
                  className="block px-4 py-2 hover:bg-gray-50 text-gray-700"
                >
                  📋 Activity Log
                </Link>
                <hr className="my-2" />
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 hover:bg-red-50 text-red-600 font-medium"
                >
                  🚪 Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
