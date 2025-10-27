"use client"

import { useState, useEffect } from "react"
import { Sidebar } from "@/components/sidebar"
import { ExcelUploader } from "@/components/excel-uploader"
import { getKawasanData, saveKawasanData } from "@/lib/storage"
import type { Kawasan } from "@/lib/types"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AlertCircle, Trash2, Download } from "lucide-react"

export default function PengaturanPage() {
  const [kawasanList, setKawasanList] = useState<Kawasan[]>([])
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

  useEffect(() => {
    const data = getKawasanData()
    setKawasanList(data)
  }, [])

  const handleDataLoaded = (newData: Kawasan[]) => {
    const existingData = getKawasanData()
    const mergedData = [...existingData, ...newData]
    saveKawasanData(mergedData)
    setKawasanList(mergedData)
    alert(`${newData.length} data kawasan berhasil diimport!`)
  }

  const handleExportData = () => {
    const dataStr = JSON.stringify(kawasanList, null, 2)
    const dataBlob = new Blob([dataStr], { type: "application/json" })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement("a")
    link.href = url
    link.download = `sikamu_backup_${new Date().toISOString().split("T")[0]}.json`
    link.click()
  }

  const handleClearAllData = () => {
    if (confirm("Apakah Anda yakin ingin menghapus SEMUA data? Tindakan ini tidak dapat dibatalkan!")) {
      saveKawasanData([])
      setKawasanList([])
      setShowDeleteConfirm(false)
      alert("Semua data telah dihapus")
    }
  }

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />

      <main className="flex-1 md:ml-64 p-4 md:p-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground">Pengaturan</h1>
          <p className="text-muted-foreground mt-2">Kelola data dan konfigurasi sistem</p>
        </div>

        <div className="space-y-8">
          {/* Excel Upload */}
          <ExcelUploader onDataLoaded={handleDataLoaded} />

          {/* Data Management */}
          <Card className="p-6">
            <h2 className="text-lg font-semibold mb-4">Manajemen Data</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                <div>
                  <p className="font-medium">Total Data Kawasan</p>
                  <p className="text-sm text-muted-foreground">{kawasanList.length} kawasan</p>
                </div>
              </div>

              <div className="flex gap-2">
                <Button onClick={handleExportData} variant="outline" className="flex-1 bg-transparent">
                  <Download size={18} className="mr-2" />
                  Export Data (JSON)
                </Button>
              </div>
            </div>
          </Card>

          {/* Danger Zone */}
          <Card className="p-6 border-red-200 bg-red-50">
            <h2 className="text-lg font-semibold mb-4 text-red-900">Zona Berbahaya</h2>
            <div className="space-y-4">
              <div className="flex gap-2 p-3 bg-red-100 border border-red-300 rounded-lg text-red-800 text-sm">
                <AlertCircle size={20} className="flex-shrink-0" />
                <p>Tindakan di bawah ini tidak dapat dibatalkan. Lakukan dengan hati-hati.</p>
              </div>

              <Button onClick={() => setShowDeleteConfirm(true)} variant="destructive" className="w-full">
                <Trash2 size={18} className="mr-2" />
                Hapus Semua Data
              </Button>

              {showDeleteConfirm && (
                <div className="p-4 bg-red-100 border border-red-300 rounded-lg space-y-3">
                  <p className="text-sm text-red-900 font-medium">Konfirmasi Penghapusan</p>
                  <p className="text-sm text-red-800">
                    Anda akan menghapus {kawasanList.length} data kawasan secara permanen. Apakah Anda yakin?
                  </p>
                  <div className="flex gap-2">
                    <Button onClick={handleClearAllData} variant="destructive" className="flex-1">
                      Ya, Hapus Semua
                    </Button>
                    <Button onClick={() => setShowDeleteConfirm(false)} variant="outline" className="flex-1">
                      Batal
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </Card>

          {/* About */}
          <Card className="p-6">
            <h2 className="text-lg font-semibold mb-4">Tentang SIKAMU</h2>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>
                <strong>SIKAMU</strong> - Sistem Informasi Kawasan Kumuh adalah platform untuk manajemen dan monitoring
                kawasan kumuh.
              </p>
              <p>Versi: 1.0.0</p>
              <p>Dibuat dengan Next.js, React, dan Tailwind CSS</p>
              <p className="pt-2">Untuk bantuan atau laporan bug, silakan hubungi administrator sistem.</p>
            </div>
          </Card>
        </div>
      </main>
    </div>
  )
}
