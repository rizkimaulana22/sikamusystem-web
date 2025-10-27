"use client"

import type React from "react"
import { useState, useRef } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Upload, Download, AlertCircle } from "lucide-react"
import type { Kawasan } from "@/lib/types"

interface ExcelUploaderProps {
  onDataLoaded: (data: Kawasan[]) => void
}

export function ExcelUploader({ onDataLoaded }: ExcelUploaderProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setIsLoading(true)
    setError(null)

    try {
      // Load XLSX library
      const script = document.createElement("script")
      script.src = "https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.min.js"
      script.onload = () => {
        const XLSX = (window as any).XLSX
        const reader = new FileReader()

        reader.onload = (event) => {
          try {
            const data = new Uint8Array(event.target?.result as ArrayBuffer)
            const workbook = XLSX.read(data, { type: "array" })
            const worksheet = workbook.Sheets[workbook.SheetNames[0]]
            const jsonData = XLSX.utils.sheet_to_json(worksheet)

            const kawasanData: Kawasan[] = jsonData.map((row: any) => ({
              id: Date.now().toString() + Math.random(),
              kawasanId: row["Kawasan ID"] || "",
              kelurahan: row["Kelurahan"] || "",
              namaPemilik: row["Nama Pemilik"] || "",
              alamat: row["Alamat"] || "",
              kondisi: row["Kondisi"] || "Sedang",
              tahun: Number.parseInt(row["Tahun"]) || new Date().getFullYear(),
              jumlahDiperbaiki: Number.parseInt(row["Diperbaiki"]) || 0,
              jumlahBelum: Number.parseInt(row["Belum"]) || 0,
              latitude: Number.parseFloat(row["Latitude"]) || -6.2088,
              longitude: Number.parseFloat(row["Longitude"]) || 106.8456,
              status: row["Kondisi"] || "Sedang",
              createdAt: new Date().toISOString(),
            }))

            onDataLoaded(kawasanData)
            setIsLoading(false)
          } catch (err) {
            setError("Gagal membaca file Excel. Pastikan format sesuai.")
            setIsLoading(false)
          }
        }

        reader.readAsArrayBuffer(file)
      }

      document.head.appendChild(script)
    } catch (err) {
      setError("Terjadi kesalahan saat memproses file")
      setIsLoading(false)
    }
  }

  const downloadTemplate = () => {
    const template = [
      [
        "Kawasan ID",
        "Kelurahan",
        "Nama Pemilik",
        "Alamat",
        "Kondisi",
        "Tahun",
        "Diperbaiki",
        "Belum",
        "Latitude",
        "Longitude",
      ],
      ["KW001", "Kelurahan A", "Nama Pemilik", "Jl. Contoh No. 1", "Berat", "2024", "10", "5", "-6.2088", "106.8456"],
    ]

    const script = document.createElement("script")
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.min.js"
    script.onload = () => {
      const XLSX = (window as any).XLSX
      const ws = XLSX.utils.aoa_to_sheet(template)
      const wb = XLSX.utils.book_new()
      XLSX.utils.book_append_sheet(wb, ws, "Template")
      XLSX.writeFile(wb, "template_kawasan.xlsx")
    }
    document.head.appendChild(script)
  }

  return (
    <Card className="p-6">
      <h2 className="text-lg font-semibold mb-4">Upload Data dari Excel</h2>

      <div className="space-y-4">
        <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
          <Upload size={32} className="mx-auto mb-2 text-muted-foreground" />
          <p className="text-sm text-muted-foreground mb-4">Drag and drop file Excel atau klik untuk memilih</p>
          <input
            ref={fileInputRef}
            type="file"
            accept=".xlsx,.xls,.csv"
            onChange={handleFileSelect}
            className="hidden"
          />
          <Button onClick={() => fileInputRef.current?.click()} disabled={isLoading}>
            {isLoading ? "Memproses..." : "Pilih File"}
          </Button>
        </div>

        {error && (
          <div className="flex gap-2 p-4 bg-red-50 border border-red-200 rounded-lg text-red-800">
            <AlertCircle size={20} className="flex-shrink-0" />
            <p className="text-sm">{error}</p>
          </div>
        )}

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm text-blue-800 mb-3">Format Excel yang diharapkan:</p>
          <ul className="text-sm text-blue-700 space-y-1 list-disc list-inside">
            <li>
              Kolom: Kawasan ID, Kelurahan, Nama Pemilik, Alamat, Kondisi, Tahun, Diperbaiki, Belum, Latitude, Longitude
            </li>
            <li>Kondisi: Berat, Sedang, atau Ringan</li>
            <li>Latitude dan Longitude dalam format desimal</li>
          </ul>
        </div>

        <Button onClick={downloadTemplate} variant="outline" className="w-full bg-transparent">
          <Download size={18} className="mr-2" />
          Download Template Excel
        </Button>
      </div>
    </Card>
  )
}
