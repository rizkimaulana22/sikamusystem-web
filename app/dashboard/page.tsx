"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Sidebar } from "@/components/sidebar"
import { MapComponent } from "@/components/map-component"
import { StatisticsCard } from "@/components/statistics-card"
import { KawasanList } from "@/components/kawasan-list"
import { DetailModal } from "@/components/detail-modal"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { getKawasanData } from "@/lib/storage"
import type { Kawasan, StatistikKawasan } from "@/lib/types"
import { BarChart3, AlertCircle, CheckCircle, Clock, Home } from "lucide-react"
import Image from "next/image"

export default function Dashboard() {
  const [kawasanList, setKawasanList] = useState<Kawasan[]>([])
  const [statistik, setStatistik] = useState<StatistikKawasan>({
    total: 0,
    berat: 0,
    sedang: 0,
    ringan: 0,
    dalamProgres: 0,
  })
  const [selectedKawasan, setSelectedKawasan] = useState<Kawasan | null>(null)
  const [mapCenter, setMapCenter] = useState({ lat: -6.2088, lng: 106.8456 })
  const [mapZoom, setMapZoom] = useState(13)

  useEffect(() => {
    const data = getKawasanData()
    setKawasanList(data)

    const stats: StatistikKawasan = {
      total: data.length,
      berat: data.filter((k) => k.kondisi === "Berat").length,
      sedang: data.filter((k) => k.kondisi === "Sedang").length,
      ringan: data.filter((k) => k.kondisi === "Ringan").length,
      dalamProgres: data.filter((k) => k.status === "Sedang").length,
    }
    setStatistik(stats)
  }, [])

  const handleZoom = (kawasan: Kawasan) => {
    setMapCenter({ lat: kawasan.latitude, lng: kawasan.longitude })
    setMapZoom(16)
  }

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />

      <main className="flex-1 md:ml-64 p-4 md:p-8">
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Image src="/sikamu-logo.png" alt="SIKAMU Logo" width={40} height={40} className="h-10 w-auto" />
            <div>
              <h1 className="text-4xl font-bold text-foreground">Beranda</h1>
              <p className="text-muted-foreground mt-2">Selamat datang di SIKAMU - Sistem Informasi Kawasan Kumuh</p>
            </div>
          </div>
          <Link href="/">
            <Button variant="outline" className="flex items-center gap-2 bg-transparent">
              <Home size={20} />
              Kembali ke Home
            </Button>
          </Link>
        </div>

        {/* Statistics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatisticsCard
            title="Total Kawasan"
            value={statistik.total}
            color="primary"
            icon={<BarChart3 size={24} />}
          />
          <StatisticsCard
            title="Kawasan Berat"
            value={statistik.berat}
            color="destructive"
            icon={<AlertCircle size={24} />}
          />
          <StatisticsCard
            title="Dalam Progres"
            value={statistik.dalamProgres}
            color="accent"
            icon={<Clock size={24} />}
          />
          <StatisticsCard title="Selesai" value={statistik.ringan} color="success" icon={<CheckCircle size={24} />} />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Map Section */}
          <div className="lg:col-span-2">
            <Card className="p-4 h-96">
              <h2 className="text-lg font-semibold mb-4">Peta Kawasan Kumuh</h2>
              <MapComponent
                kawasanList={kawasanList}
                onMarkerClick={setSelectedKawasan}
                zoom={mapZoom}
                center={mapCenter}
              />
            </Card>
          </div>

          {/* Sidebar Info */}
          <div className="space-y-4">
            <Card className="p-4">
              <h3 className="font-semibold mb-3">Informasi Cepat</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total Kawasan:</span>
                  <span className="font-medium">{statistik.total}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Kondisi Berat:</span>
                  <span className="font-medium text-red-600">{statistik.berat}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Kondisi Sedang:</span>
                  <span className="font-medium text-yellow-600">{statistik.sedang}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Kondisi Ringan:</span>
                  <span className="font-medium text-green-600">{statistik.ringan}</span>
                </div>
              </div>
            </Card>

            <Link href="/data-kawasan" className="block">
              <Button className="w-full">Tambah Data Kawasan</Button>
            </Link>
          </div>
        </div>

        {/* Kawasan List */}
        <div className="mt-8">
          <Card className="p-6">
            <h2 className="text-lg font-semibold mb-4">Daftar Kawasan</h2>
            <KawasanList kawasanList={kawasanList} onZoom={handleZoom} onDetail={setSelectedKawasan} />
          </Card>
        </div>
      </main>

      {/* Detail Modal */}
      <DetailModal kawasan={selectedKawasan} onClose={() => setSelectedKawasan(null)} />
    </div>
  )
}
