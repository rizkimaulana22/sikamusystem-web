import type { Kawasan } from "./types"

const STORAGE_KEY = "sikamu_kawasan_data"

export const getKawasanData = (): Kawasan[] => {
  if (typeof window === "undefined") return []
  const data = localStorage.getItem(STORAGE_KEY)
  return data ? JSON.parse(data) : []
}

export const saveKawasanData = (data: Kawasan[]) => {
  if (typeof window === "undefined") return
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

export const addKawasan = (kawasan: Kawasan) => {
  const data = getKawasanData()
  data.push(kawasan)
  saveKawasanData(data)
}

export const updateKawasan = (id: string, kawasan: Partial<Kawasan>) => {
  const data = getKawasanData()
  const index = data.findIndex((k) => k.id === id)
  if (index !== -1) {
    data[index] = { ...data[index], ...kawasan }
    saveKawasanData(data)
  }
}

export const deleteKawasan = (id: string) => {
  const data = getKawasanData()
  const filtered = data.filter((k) => k.id !== id)
  saveKawasanData(filtered)
}
