"use client"

import { useState, useEffect } from "react"
import { Sidebar } from "@/components/sidebar"
import { HierarchicalMap } from "@/components/hierarchical-map"
import { House3DViewer } from "@/components/3d-house-viewer"
import { getKawasanData } from "@/lib/storage"
import type { Kawasan } from "@/lib/types"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ChevronLeft, ChevronRight } from "lucide-react"

export default function PetaKawasanPage() {
  const [kawasanList, setKawasanList] = useState<Kawasan[]>([])
  const [selectedKawasan, setSelectedKawasan] = useState<Kawasan | null>(null)
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const data = getKawasanData()
    setKawasanList(data)
    if (data.length > 0) {
      setSelectedKawasan(data[0])
    }
  }, [])

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1)
      setSelectedKawasan(kawasanList[currentIndex - 1])
    }
  }

  const handleNext = () => {
    if (currentIndex < kawasanList.length - 1) {
      setCurrentIndex(currentIndex + 1)
      setSelectedKawasan(kawasanList[currentIndex + 1])
    }
  }

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />

      <main className="flex-1 md:ml-64 p-4 md:p-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground">Peta Kawasan Kumuh</h1>
          <p className="text-muted-foreground mt-2">Visualisasi peta hierarki dan 3D kawasan kumuh di Cirebon</p>
        </div>

        <Tabs defaultValue="map" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="map">Peta Interaktif</TabsTrigger>
            <TabsTrigger value="3d">Visualisasi 3D</TabsTrigger>
          </TabsList>

          <TabsContent value="map" className="space-y-4">
            <Card className="p-4 h-96">
              <HierarchicalMap kawasanList={kawasanList} onMarkerClick={setSelectedKawasan} />
            </Card>

            {selectedKawasan && (
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">{selectedKawasan.kelurahan}</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Pemilik</p>
                    <p className="font-medium">{selectedKawasan.namaPemilik}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Kondisi</p>
                    <p className="font-medium">{selectedKawasan.kondisi}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Tahun</p>
                    <p className="font-medium">{selectedKawasan.tahun}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Alamat</p>
                    <p className="font-medium col-span-2">{selectedKawasan.alamat}</p>
                  </div>
                </div>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="3d" className="space-y-4">
            {selectedKawasan ? (
              <>
                <Card className="p-4 h-96">
                  <House3DViewer kawasan={selectedKawasan} />
                </Card>

                <Card className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-semibold">{selectedKawasan.kelurahan}</h3>
                      <p className="text-sm text-muted-foreground">{selectedKawasan.alamat}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button onClick={handlePrevious} disabled={currentIndex === 0} variant="outline" size="icon">
                        <ChevronLeft size={20} />
                      </Button>
                      <span className="px-4 py-2 text-sm font-medium">
                        {currentIndex + 1} / {kawasanList.length}
                      </span>
                      <Button
                        onClick={handleNext}
                        disabled={currentIndex === kawasanList.length - 1}
                        variant="outline"
                        size="icon"
                      >
                        <ChevronRight size={20} />
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Kondisi</p>
                      <p className="font-medium">{selectedKawasan.kondisi}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Tahun</p>
                      <p className="font-medium">{selectedKawasan.tahun}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Diperbaiki</p>
                      <p className="font-medium">{selectedKawasan.jumlahDiperbaiki}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Belum</p>
                      <p className="font-medium">{selectedKawasan.jumlahBelum}</p>
                    </div>
                  </div>
                </Card>
              </>
            ) : (
              <Card className="p-8 text-center text-muted-foreground">Belum ada data kawasan untuk ditampilkan</Card>
            )}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
