"use client"

import { useState, useEffect } from "react"
import { Sidebar } from "@/components/sidebar"
import { KondisiChart } from "@/components/charts/kondisi-chart"
import { PerbaikanChart } from "@/components/charts/perbaikan-chart"
import { TahunChart } from "@/components/charts/tahun-chart"
import { KawasanTable } from "@/components/kawasan-table"
import { getKawasanData } from "@/lib/storage"
import type { Kawasan } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Download, RefreshCw } from "lucide-react"

export default function LaporanPage() {
  const [kawasanList, setKawasanList] = useState<Kawasan[]>([])

  useEffect(() => {
    loadData()
  }, [])

  const loadData = () => {
    const data = getKawasanData()
    setKawasanList(data)
  }

  const handleExportPDF = () => {
    alert("Fitur export PDF akan segera tersedia")
  }

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />

      <main className="flex-1 md:ml-64 p-4 md:p-8">
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-foreground">Laporan Kawasan Kumuh</h1>
              <p className="text-muted-foreground mt-2">Visualisasi data dan analisis kawasan kumuh</p>
            </div>
            <div className="flex gap-2">
              <Button onClick={loadData} variant="outline" size="icon">
                <RefreshCw size={20} />
              </Button>
              <Button onClick={handlePrint} variant="outline">
                <Download size={18} className="mr-2" />
                Cetak
              </Button>
            </div>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="p-4">
            <p className="text-sm text-muted-foreground">Total Kawasan</p>
            <p className="text-3xl font-bold mt-2">{kawasanList.length}</p>
          </Card>
          <Card className="p-4">
            <p className="text-sm text-muted-foreground">Kondisi Berat</p>
            <p className="text-3xl font-bold mt-2 text-red-600">
              {kawasanList.filter((k) => k.kondisi === "Berat").length}
            </p>
          </Card>
          <Card className="p-4">
            <p className="text-sm text-muted-foreground">Kondisi Sedang</p>
            <p className="text-3xl font-bold mt-2 text-yellow-600">
              {kawasanList.filter((k) => k.kondisi === "Sedang").length}
            </p>
          </Card>
          <Card className="p-4">
            <p className="text-sm text-muted-foreground">Kondisi Ringan</p>
            <p className="text-3xl font-bold mt-2 text-green-600">
              {kawasanList.filter((k) => k.kondisi === "Ringan").length}
            </p>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <KondisiChart kawasanList={kawasanList} />
          <PerbaikanChart kawasanList={kawasanList} />
        </div>

        <div className="mb-8">
          <TahunChart kawasanList={kawasanList} />
        </div>

        {/* Data Table */}
        <KawasanTable kawasanList={kawasanList} />
      </main>
    </div>
  )
}
