"use client"

import type { Kawasan } from "@/lib/types"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"

interface DetailModalProps {
  kawasan: Kawasan | null
  onClose: () => void
}

export function DetailModal({ kawasan, onClose }: DetailModalProps) {
  if (!kawasan) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-2xl max-h-96 overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold">{kawasan.kelurahan}</h2>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X size={24} />
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Kawasan ID</p>
              <p className="font-medium">{kawasan.kawasanId || "-"}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Kelurahan</p>
              <p className="font-medium">{kawasan.kelurahan}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Nama Pemilik</p>
              <p className="font-medium">{kawasan.namaPemilik}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Tahun</p>
              <p className="font-medium">{kawasan.tahun}</p>
            </div>
            <div className="col-span-2">
              <p className="text-sm text-muted-foreground">Alamat</p>
              <p className="font-medium">{kawasan.alamat}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Kondisi</p>
              <p className="font-medium">{kawasan.kondisi}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Status</p>
              <p className="font-medium">{kawasan.status}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Jumlah Diperbaiki</p>
              <p className="font-medium">{kawasan.jumlahDiperbaiki}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Jumlah Belum</p>
              <p className="font-medium">{kawasan.jumlahBelum}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Latitude</p>
              <p className="font-medium">{kawasan.latitude.toFixed(6)}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Longitude</p>
              <p className="font-medium">{kawasan.longitude.toFixed(6)}</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}
