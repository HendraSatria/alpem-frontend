"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 glass-effect shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 font-bold text-2xl gradient-primary bg-clip-text text-transparent"
          >
            <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center text-white font-bold">
              A
            </div>
            ALPEM
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
            >
              Beranda
            </Link>
            <Link
              href="/lapor"
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
            >
              Lapor Aduan
            </Link>
            <Link
              href="/aduan"
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
            >
              Daftar Aduan
            </Link>
            <Link
              href="/public/status"
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
            >
              Cek Status
            </Link>
            <Link
              href="/public/tentang"
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
            >
              Tentang
            </Link>
            <Link
              href="/auth/login"
              className="px-6 py-2 bg-gradient-to-r from-blue-600 to-blue-800 text-white font-semibold rounded-lg hover:shadow-lg transition-all"
            >
              🔐 Login Admin
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2"
          >
            <div
              className={`w-6 h-0.5 bg-gray-700 transition-transform ${
                isOpen ? "rotate-45 translate-y-2" : ""
              }`}
            />
            <div
              className={`w-6 h-0.5 bg-gray-700 transition-opacity ${
                isOpen ? "opacity-0" : ""
              }`}
            />
            <div
              className={`w-6 h-0.5 bg-gray-700 transition-transform ${
                isOpen ? "-rotate-45 -translate-y-2" : ""
              }`}
            />
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-gray-200 space-y-3">
            <Link
              href="/"
              className="block px-4 py-2 text-gray-700 hover:bg-blue-50 rounded-lg transition-colors"
            >
              Beranda
            </Link>
            <Link
              href="/lapor"
              className="block px-4 py-2 text-gray-700 hover:bg-blue-50 rounded-lg transition-colors"
            >
              Lapor Aduan
            </Link>
            <Link
              href="/aduan"
              className="block px-4 py-2 text-gray-700 hover:bg-blue-50 rounded-lg transition-colors"
            >
              Daftar Aduan
            </Link>
            <Link
              href="/public/status"
              className="block px-4 py-2 text-gray-700 hover:bg-blue-50 rounded-lg transition-colors"
            >
              Cek Status
            </Link>
            <Link
              href="/public/tentang"
              className="block px-4 py-2 text-gray-700 hover:bg-blue-50 rounded-lg transition-colors"
            >
              Tentang
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
