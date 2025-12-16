import api from "./api";
import { Aduan } from "@/types/aduan";

// Ambil semua aduan
export const getAduan = async (): Promise<Aduan[]> => {
  try {
    const res = await api.get("/aduan/index.php");
    return Array.isArray(res.data.data) ? res.data.data : res.data;
  } catch (error) {
    console.error("Error fetching aduan:", error);
    throw error;
  }
};

// Ambil detail aduan berdasarkan ID
export const getAduanById = async (id: number): Promise<Aduan> => {
  try {
    const res = await api.get(`/aduan/show.php?id=${id}`);
    return res.data.data || res.data;
  } catch (error) {
    console.error("Error fetching aduan detail:", error);
    throw error;
  }
};

// Buat aduan baru
export const createAduan = async (data: {
  nama_pelapor: string;
  kontak: string;
  alamat: string;
  nik: string;
  aduan: string;
  lokasi: string;
  deskripsi: string;
  kategori?: string;
  bukti_foto?: File;
}): Promise<any> => {
  try {
    const formData = new FormData();
    formData.append("nama_pelapor", data.nama_pelapor);
    formData.append("kontak", data.kontak);
    formData.append("alamat", data.alamat);
    formData.append("nik", data.nik);
    formData.append("aduan", data.aduan);
    formData.append("lokasi", data.lokasi);
    formData.append("deskripsi", data.deskripsi);
    if (data.kategori) formData.append("kategori", data.kategori);
    if (data.bukti_foto) formData.append("bukti_foto", data.bukti_foto);

    const res = await api.post("/aduan/store.php", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return res.data;
  } catch (error) {
    console.error("Error creating aduan:", error);
    throw error;
  }
};
