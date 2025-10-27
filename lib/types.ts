export interface Kawasan {
  id: string
  kawasanId?: string
  kelurahan: string
  namaPemilik: string
  alamat: string
  kondisi: "Berat" | "Sedang" | "Ringan"
  tahun: number
  jumlahDiperbaiki: number
  jumlahBelum: number
  latitude: number
  longitude: number
  status: "Berat" | "Sedang" | "Ringan"
  createdAt: string
}

export interface StatistikKawasan {
  total: number
  berat: number
  sedang: number
  ringan: number
  dalamProgres: number
}
