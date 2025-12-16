"use client";

import AdminNavbar from "@/components/AdminNavbar";
import AdminSidebar from "@/components/AdminSidebar";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <AdminNavbar userName="Admin User" userRole="Administrator" />
      <AdminSidebar />

      {/* Main Content */}
      <main className="md:ml-64 pt-20 pb-8">
        <div className="px-4 md:px-8">{children}</div>
      </main>
    </div>
  );
}
