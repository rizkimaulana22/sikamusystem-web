"use client"

import { useState, useEffect } from "react"
import { Sidebar } from "@/components/sidebar"
import { KawasanForm } from "@/components/kawasan-form"
import { KawasanTable } from "@/components/kawasan-table"
import { getKawasanData, addKawasan, deleteKawasan, updateKawasan } from "@/lib/storage"
import type { Kawasan } from "@/lib/types"
import { RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function DataKawasanPage() {
  const [kawasanList, setKawasanList] = useState<Kawasan[]>([])
  const [showForm, setShowForm] = useState(false)
  const [editingKawasan, setEditingKawasan] = useState<Kawasan | null>(null)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = () => {
    const data = getKawasanData()
    setKawasanList(data)
  }

  const handleAddKawasan = (kawasan: Kawasan) => {
    if (editingKawasan) {
      updateKawasan(editingKawasan.id, kawasan)
      setEditingKawasan(null)
    } else {
      addKawasan(kawasan)
    }
    loadData()
    setShowForm(false)
  }

  const handleDeleteKawasan = (id: string) => {
    if (confirm("Apakah Anda yakin ingin menghapus data ini?")) {
      deleteKawasan(id)
      loadData()
    }
  }

  const handleEditKawasan = (kawasan: Kawasan) => {
    setEditingKawasan(kawasan)
    setShowForm(true)
  }

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />

      <main className="flex-1 md:ml-64 p-4 md:p-8">
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-foreground">Data Kawasan</h1>
              <p className="text-muted-foreground mt-2">Kelola data kawasan kumuh</p>
            </div>
            <Button onClick={loadData} variant="outline" size="icon">
              <RefreshCw size={20} />
            </Button>
          </div>
        </div>

        {!showForm ? (
          <div className="mb-6">
            <Button onClick={() => setShowForm(true)} size="lg">
              Tambah Data Kawasan Baru
            </Button>
          </div>
        ) : (
          <div className="mb-8">
            <KawasanForm
              onSubmit={handleAddKawasan}
              onCancel={() => {
                setShowForm(false)
                setEditingKawasan(null)
              }}
              initialData={editingKawasan || undefined}
            />
          </div>
        )}

        <KawasanTable kawasanList={kawasanList} onDelete={handleDeleteKawasan} onEdit={handleEditKawasan} />
      </main>
    </div>
  )
}
