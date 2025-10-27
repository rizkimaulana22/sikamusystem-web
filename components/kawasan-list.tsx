"use client"

import { useState } from "react"
import type { Kawasan } from "@/lib/types"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronDown, ChevronUp, ZoomIn as Zoom, Info } from "lucide-react"

interface KawasanListProps {
  kawasanList: Kawasan[]
  onZoom?: (kawasan: Kawasan) => void
  onDetail?: (kawasan: Kawasan) => void
}

export function KawasanList({ kawasanList, onZoom, onDetail }: KawasanListProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const getKondisiColor = (kondisi: string) => {
    switch (kondisi) {
      case "Berat":
        return "bg-red-100 text-red-800"
      case "Sedang":
        return "bg-yellow-100 text-yellow-800"
      case "Ringan":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-2 max-h-96 overflow-y-auto">
      {kawasanList.length === 0 ? (
        <Card className="p-6 text-center text-muted-foreground">Belum ada data kawasan</Card>
      ) : (
        kawasanList.map((kawasan) => (
          <Card key={kawasan.id} className="p-4 cursor-pointer hover:shadow-md transition-shadow">
            <div
              onClick={() => setExpandedId(expandedId === kawasan.id ? null : kawasan.id)}
              className="flex items-center justify-between"
            >
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold">{kawasan.kelurahan}</h3>
                  <span className={`text-xs px-2 py-1 rounded-full ${getKondisiColor(kawasan.kondisi)}`}>
                    {kawasan.kondisi}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mt-1">{kawasan.alamat}</p>
              </div>
              {expandedId === kawasan.id ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
            </div>

            {expandedId === kawasan.id && (
              <div className="mt-4 pt-4 border-t space-y-3">
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <p className="text-muted-foreground">Pemilik</p>
                    <p className="font-medium">{kawasan.namaPemilik}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Tahun</p>
                    <p className="font-medium">{kawasan.tahun}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Diperbaiki</p>
                    <p className="font-medium">{kawasan.jumlahDiperbaiki}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Belum</p>
                    <p className="font-medium">{kawasan.jumlahBelum}</p>
                  </div>
                </div>
                <div className="flex gap-2 pt-2">
                  <Button size="sm" variant="outline" onClick={() => onZoom?.(kawasan)} className="flex-1">
                    <Zoom size={16} className="mr-1" />
                    Zoom
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => onDetail?.(kawasan)} className="flex-1">
                    <Info size={16} className="mr-1" />
                    Detail
                  </Button>
                </div>
              </div>
            )}
          </Card>
        ))
      )}
    </div>
  )
}
