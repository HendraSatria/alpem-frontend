"use client";

import { useState } from "react";

interface SettingsData {
  appName: string;
  appVersion: string;
  email: string;
  phone: string;
  address: string;
  maintenanceMode: boolean;
  emailNotifications: boolean;
  smsNotifications: boolean;
  autoBackup: boolean;
  maxUploadSize: number;
}

export default function SettingsPage() {
  const [settings, setSettings] = useState<SettingsData>({
    appName: "ALPEM - Aplikasi Layanan Pengaduan Masyarakat",
    appVersion: "1.0.0",
    email: "admin@alpem.local",
    phone: "+62 812-3456-7890",
    address: "Jl. Merdeka No. 123, Jakarta Pusat",
    maintenanceMode: false,
    emailNotifications: true,
    smsNotifications: true,
    autoBackup: true,
    maxUploadSize: 10,
  });

  const [editProfile, setEditProfile] = useState(false);
  const [editSystem, setEditSystem] = useState(false);
  const [editBackup, setEditBackup] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [tempSettings, setTempSettings] = useState(settings);

  const handleSave = (section: string) => {
    setSettings(tempSettings);
    setSuccessMessage(`${section} berhasil disimpan! ✅`);
    setTimeout(() => setSuccessMessage(""), 3000);

    if (section === "Profil") setEditProfile(false);
    if (section === "Sistem") setEditSystem(false);
    if (section === "Backup") setEditBackup(false);
  };

  const handleChange = (field: keyof SettingsData, value: any) => {
    setTempSettings({ ...tempSettings, [field]: value });
  };

  const handleCancel = () => {
    setTempSettings(settings);
    setEditProfile(false);
    setEditSystem(false);
    setEditBackup(false);
  };

  return (
    <div className="space-y-6 animate-slideInDown">
      {/* Page Header */}
      <div>
        <h1 className="text-4xl font-bold text-gray-900">⚙️ Pengaturan Sistem</h1>
        <p className="text-gray-600 mt-1">Kelola konfigurasi aplikasi dan preferensi sistem</p>
      </div>

      {/* Success Message */}
      {successMessage && (
        <div className="bg-green-50 border border-green-200 text-green-800 px-6 py-4 rounded-lg animate-slideInUp">
          {successMessage}
        </div>
      )}

      {/* Main Settings Grid */}
      <div className="space-y-6">
        {/* Profile Settings */}
        <div className="glass-effect rounded-xl shadow-lg overflow-hidden">
          <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-blue-600 to-blue-800 text-white flex justify-between items-center">
            <h2 className="text-xl font-bold">👤 Profil Aplikasi</h2>
            <button
              onClick={() => {
                setEditProfile(!editProfile);
                setTempSettings(settings);
              }}
              className="px-4 py-2 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 transition"
            >
              {editProfile ? "Tutup" : "✏️ Edit"}
            </button>
          </div>

          <div className="p-6 space-y-4">
            {editProfile ? (
              <>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Nama Aplikasi</label>
                  <input
                    type="text"
                    value={tempSettings.appName}
                    onChange={(e) => handleChange("appName", e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    value={tempSettings.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Telepon</label>
                  <input
                    type="tel"
                    value={tempSettings.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Alamat</label>
                  <textarea
                    value={tempSettings.address}
                    onChange={(e) => handleChange("address", e.target.value)}
                    rows={3}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={() => handleSave("Profil")}
                    className="px-6 py-2 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition"
                  >
                    ✅ Simpan
                  </button>
                  <button
                    onClick={handleCancel}
                    className="px-6 py-2 bg-gray-300 text-gray-900 font-semibold rounded-lg hover:bg-gray-400 transition"
                  >
                    ❌ Batal
                  </button>
                </div>
              </>
            ) : (
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Nama Aplikasi</span>
                  <span className="font-semibold text-gray-900">{settings.appName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Versi</span>
                  <span className="font-semibold text-gray-900">{settings.appVersion}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Email</span>
                  <span className="font-semibold text-gray-900">{settings.email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Telepon</span>
                  <span className="font-semibold text-gray-900">{settings.phone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Alamat</span>
                  <span className="font-semibold text-gray-900">{settings.address}</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* System Settings */}
        <div className="glass-effect rounded-xl shadow-lg overflow-hidden">
          <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-purple-600 to-purple-800 text-white flex justify-between items-center">
            <h2 className="text-xl font-bold">🔧 Pengaturan Sistem</h2>
            <button
              onClick={() => {
                setEditSystem(!editSystem);
                setTempSettings(settings);
              }}
              className="px-4 py-2 bg-white text-purple-600 font-semibold rounded-lg hover:bg-gray-100 transition"
            >
              {editSystem ? "Tutup" : "✏️ Edit"}
            </button>
          </div>

          <div className="p-6 space-y-4">
            {editSystem ? (
              <>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Ukuran Upload Max (MB)</label>
                  <input
                    type="number"
                    value={tempSettings.maxUploadSize}
                    onChange={(e) => handleChange("maxUploadSize", parseInt(e.target.value))}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>

                <div className="space-y-3">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={tempSettings.maintenanceMode}
                      onChange={(e) => handleChange("maintenanceMode", e.target.checked)}
                      className="w-5 h-5 rounded"
                    />
                    <span className="text-gray-700 font-medium">Mode Pemeliharaan</span>
                  </label>

                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={tempSettings.emailNotifications}
                      onChange={(e) => handleChange("emailNotifications", e.target.checked)}
                      className="w-5 h-5 rounded"
                    />
                    <span className="text-gray-700 font-medium">Notifikasi Email</span>
                  </label>

                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={tempSettings.smsNotifications}
                      onChange={(e) => handleChange("smsNotifications", e.target.checked)}
                      className="w-5 h-5 rounded"
                    />
                    <span className="text-gray-700 font-medium">Notifikasi SMS</span>
                  </label>

                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={tempSettings.autoBackup}
                      onChange={(e) => handleChange("autoBackup", e.target.checked)}
                      className="w-5 h-5 rounded"
                    />
                    <span className="text-gray-700 font-medium">Auto Backup Harian</span>
                  </label>
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    onClick={() => handleSave("Sistem")}
                    className="px-6 py-2 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition"
                  >
                    ✅ Simpan
                  </button>
                  <button
                    onClick={handleCancel}
                    className="px-6 py-2 bg-gray-300 text-gray-900 font-semibold rounded-lg hover:bg-gray-400 transition"
                  >
                    ❌ Batal
                  </button>
                </div>
              </>
            ) : (
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Mode Pemeliharaan</span>
                  <span className={`font-semibold ${settings.maintenanceMode ? "text-orange-600" : "text-green-600"}`}>
                    {settings.maintenanceMode ? "🟠 Aktif" : "🟢 Nonaktif"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Notifikasi Email</span>
                  <span className={`font-semibold ${settings.emailNotifications ? "text-green-600" : "text-red-600"}`}>
                    {settings.emailNotifications ? "✅ Aktif" : "❌ Nonaktif"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Notifikasi SMS</span>
                  <span className={`font-semibold ${settings.smsNotifications ? "text-green-600" : "text-red-600"}`}>
                    {settings.smsNotifications ? "✅ Aktif" : "❌ Nonaktif"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Auto Backup</span>
                  <span className={`font-semibold ${settings.autoBackup ? "text-green-600" : "text-red-600"}`}>
                    {settings.autoBackup ? "✅ Aktif" : "❌ Nonaktif"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Ukuran Upload Max</span>
                  <span className="font-semibold text-gray-900">{settings.maxUploadSize} MB</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Database & Backup */}
        <div className="glass-effect rounded-xl shadow-lg overflow-hidden">
          <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-green-600 to-green-800 text-white">
            <h2 className="text-xl font-bold">💾 Database & Backup</h2>
          </div>

          <div className="p-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <p className="text-sm text-gray-600 mb-2">Ukuran Database</p>
                <p className="text-2xl font-bold text-gray-900">245 MB</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <p className="text-sm text-gray-600 mb-2">Terakhir Backup</p>
                <p className="text-2xl font-bold text-gray-900">2 jam yang lalu</p>
              </div>
            </div>

            <div className="flex gap-3">
              <button className="flex-1 px-4 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition">
                💾 Backup Sekarang
              </button>
              <button className="flex-1 px-4 py-3 bg-orange-600 text-white font-semibold rounded-lg hover:bg-orange-700 transition">
                ⬇️ Download Backup
              </button>
            </div>

            <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
              <p className="text-sm text-blue-800">
                <strong>ℹ️ Info:</strong> Backup otomatis dilakukan setiap hari pada pukul 00:00 WIB. Pastikan storage memiliki ruang kosong yang cukup.
              </p>
            </div>
          </div>
        </div>

        {/* Security Settings */}
        <div className="glass-effect rounded-xl shadow-lg overflow-hidden">
          <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-red-600 to-red-800 text-white">
            <h2 className="text-xl font-bold">🔒 Keamanan</h2>
          </div>

          <div className="p-6 space-y-4">
            <button className="w-full px-4 py-3 bg-gray-100 text-gray-900 font-semibold rounded-lg hover:bg-gray-200 transition border-2 border-gray-300">
              🔑 Ubah Password Admin
            </button>

            <button className="w-full px-4 py-3 bg-gray-100 text-gray-900 font-semibold rounded-lg hover:bg-gray-200 transition border-2 border-gray-300">
              🚪 Logout Semua Sesi
            </button>

            <button className="w-full px-4 py-3 bg-gray-100 text-gray-900 font-semibold rounded-lg hover:bg-gray-200 transition border-2 border-gray-300">
              📋 Lihat Log Aktivitas
            </button>

            <div className="bg-red-50 border border-red-200 p-4 rounded-lg">
              <p className="text-sm text-red-800">
                <strong>⚠️ Peringatan:</strong> Jangan bagikan password admin dengan siapapun. Selalu gunakan password yang kuat dan unik.
              </p>
            </div>
          </div>
        </div>

        {/* Help & Support */}
        <div className="glass-effect rounded-xl shadow-lg overflow-hidden">
          <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-cyan-600 to-cyan-800 text-white">
            <h2 className="text-xl font-bold">❓ Bantuan & Dukungan</h2>
          </div>

          <div className="p-6 space-y-3">
            <p className="text-gray-700">
              Butuh bantuan? Hubungi tim support kami melalui:
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <span className="text-2xl">📧</span>
                <div>
                  <p className="font-semibold text-gray-900">Email</p>
                  <p className="text-gray-600">support@alpem.local</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-2xl">📱</span>
                <div>
                  <p className="font-semibold text-gray-900">Telepon</p>
                  <p className="text-gray-600">+62 812-3456-7890</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-2xl">🌐</span>
                <div>
                  <p className="font-semibold text-gray-900">Website</p>
                  <p className="text-gray-600">https://alpem.local</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
