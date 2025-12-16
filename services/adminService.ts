import api from './api';

export interface Petugas {
  Id_Petugas?: string;
  Nama_Petugas: string;
  Username?: string;
  Email: string;
  No_Telp: string;
  Alamat: string;
  Role?: 'admin' | 'petugas';
  Status?: 'Aktif' | 'Nonaktif';
}

export interface Tanggapan {
  Id_Tanggapan?: string;
  Id_Aduan: string;
  Id_Petugas: string;
  Status: 'Pending' | 'Sedang Diproses' | 'Selesai';
  Tanggapan: string;
  Waktu_Tanggapan?: string;
}

// ============ PETUGAS ============

export const getPetugas = async () => {
  try {
    const response = await api.get('/aduan/index.php?type=petugas');
    return response.data;
  } catch (error: any) {
    console.error('Error fetching petugas:', error);
    throw error;
  }
};

export const getPetugasById = async (id: string) => {
  try {
    const response = await api.get(`/aduan/show.php?id=${id}&type=petugas`);
    return response.data;
  } catch (error: any) {
    console.error('Error fetching petugas:', error);
    throw error;
  }
};

export const createPetugas = async (data: Petugas) => {
  try {
    const response = await api.post('/petugas/create.php', data);
    return response.data;
  } catch (error: any) {
    console.error('Error creating petugas:', error);
    throw error;
  }
};

export const updatePetugas = async (id: string, data: Petugas) => {
  try {
    const response = await api.put(`/petugas/update.php?id=${id}`, data);
    return response.data;
  } catch (error: any) {
    console.error('Error updating petugas:', error);
    throw error;
  }
};

export const deletePetugas = async (id: string) => {
  try {
    const response = await api.delete(`/petugas/delete.php?id=${id}`);
    return response.data;
  } catch (error: any) {
    console.error('Error deleting petugas:', error);
    throw error;
  }
};

// ============ TANGGAPAN ============

export const getTanggapan = async () => {
  try {
    const response = await api.get('/aduan/index.php?type=tanggapan');
    return response.data;
  } catch (error: any) {
    console.error('Error fetching tanggapan:', error);
    throw error;
  }
};

export const getTanggapanById = async (id: string) => {
  try {
    const response = await api.get(`/aduan/show.php?id=${id}&type=tanggapan`);
    return response.data;
  } catch (error: any) {
    console.error('Error fetching tanggapan:', error);
    throw error;
  }
};

export const updateTanggapan = async (id: string, data: Tanggapan) => {
  try {
    const response = await api.put(`/tanggapan/update.php?id=${id}`, data);
    return response.data;
  } catch (error: any) {
    console.error('Error updating tanggapan:', error);
    throw error;
  }
};

export const createTanggapan = async (data: Tanggapan) => {
  try {
    const response = await api.post('/tanggapan/create.php', data);
    return response.data;
  } catch (error: any) {
    console.error('Error creating tanggapan:', error);
    throw error;
  }
};
