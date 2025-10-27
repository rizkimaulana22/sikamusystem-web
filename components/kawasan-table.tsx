"use client"

import type { Kawasan } from "@/lib/types"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Trash2, Edit2 } from "lucide-react"

interface KawasanTableProps {
  kawasanList: Kawasan[]
  onDelete?: (id: string) => void
  onEdit?: (kawasan: Kawasan) => void
}

export function KawasanTable({ kawasanList, onDelete, onEdit }: KawasanTableProps) {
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
    <Card className="p-6">
      <h2 className="text-lg font-semibold mb-4">Data Kawasan</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b">
              <th className="text-left py-3 px-4 font-semibold">Kelurahan</th>
              <th className="text-left py-3 px-4 font-semibold">Pemilik</th>
              <th className="text-left py-3 px-4 font-semibold">Kondisi</th>
              <th className="text-left py-3 px-4 font-semibold">Tahun</th>
              <th className="text-left py-3 px-4 font-semibold">Diperbaiki</th>
              <th className="text-left py-3 px-4 font-semibold">Belum</th>
              <th className="text-left py-3 px-4 font-semibold">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {kawasanList.length === 0 ? (
              <tr>
                <td colSpan={7} className="text-center py-8 text-muted-foreground">
                  Belum ada data kawasan
                </td>
              </tr>
            ) : (
              kawasanList.map((kawasan) => (
                <tr key={kawasan.id} className="border-b hover:bg-muted/50">
                  <td className="py-3 px-4">{kawasan.kelurahan}</td>
                  <td className="py-3 px-4">{kawasan.namaPemilik}</td>
                  <td className="py-3 px-4">
                    <span className={`text-xs px-2 py-1 rounded-full ${getKondisiColor(kawasan.kondisi)}`}>
                      {kawasan.kondisi}
                    </span>
                  </td>
                  <td className="py-3 px-4">{kawasan.tahun}</td>
                  <td className="py-3 px-4">{kawasan.jumlahDiperbaiki}</td>
                  <td className="py-3 px-4">{kawasan.jumlahBelum}</td>
                  <td className="py-3 px-4">
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => onEdit?.(kawasan)}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        <Edit2 size={16} />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => onDelete?.(kawasan.id)}
                        className="text-red-600 hover:text-red-800"
                      >
                        <Trash2 size={16} />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </Card>
  )
}
