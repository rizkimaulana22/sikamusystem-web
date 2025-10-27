"use client"

import type React from "react"

import { useState, useEffect } from "react"
import type { Kawasan } from "@/lib/types"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, X } from "lucide-react"

interface KawasanFormProps {
  onSubmit: (kawasan: Kawasan) => void
  onCancel?: () => void
  initialData?: Kawasan
}

export function KawasanForm({ onSubmit, onCancel, initialData }: KawasanFormProps) {
  const [formData, setFormData] = useState({
    kawasanId: "",
    kelurahan: "",
    namaPemilik: "",
    alamat: "",
    kondisi: "Sedang" as const,
    tahun: new Date().getFullYear(),
    jumlahDiperbaiki: 0,
    jumlahBelum: 0,
    latitude: -6.7033,
    longitude: 108.4693,
  })

  useEffect(() => {
    if (initialData) {
      setFormData({
        kawasanId: initialData.kawasanId || "",
        kelurahan: initialData.kelurahan,
        namaPemilik: initialData.namaPemilik,
        alamat: initialData.alamat,
        kondisi: initialData.kondisi,
        tahun: initialData.tahun,
        jumlahDiperbaiki: initialData.jumlahDiperbaiki,
        jumlahBelum: initialData.jumlahBelum,
        latitude: initialData.latitude,
        longitude: initialData.longitude,
      })
    }
  }, [initialData])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const kawasan: Kawasan = {
      id: initialData?.id || Date.now().toString(),
      ...formData,
      status: formData.kondisi,
      createdAt: initialData?.createdAt || new Date().toISOString(),
    }

    onSubmit(kawasan)
    setFormData({
      kawasanId: "",
      kelurahan: "",
      namaPemilik: "",
      alamat: "",
      kondisi: "Sedang",
      tahun: new Date().getFullYear(),
      jumlahDiperbaiki: 0,
      jumlahBelum: 0,
      latitude: -6.7033,
      longitude: 108.4693,
    })
  }

  const safeParseInt = (value: string, defaultValue = 0): number => {
    const parsed = Number.parseInt(value)
    return Number.isNaN(parsed) ? defaultValue : parsed
  }

  const safeParseFloat = (value: string, defaultValue = 0): number => {
    const parsed = Number.parseFloat(value)
    return Number.isNaN(parsed) ? defaultValue : parsed
  }

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold">{initialData ? "Edit Data Kawasan" : "Tambah Data Kawasan"}</h2>
        {onCancel && (
          <Button variant="ghost" size="icon" onClick={onCancel}>
            <X size={24} />
          </Button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="kawasanId">Kawasan ID (Opsional)</Label>
            <Input
              id="kawasanId"
              value={formData.kawasanId}
              onChange={(e) => setFormData({ ...formData, kawasanId: e.target.value })}
              placeholder="Kosongkan jika tidak ada"
            />
          </div>

          <div>
            <Label htmlFor="kelurahan">Kelurahan *</Label>
            <Input
              id="kelurahan"
              value={formData.kelurahan}
              onChange={(e) => setFormData({ ...formData, kelurahan: e.target.value })}
              placeholder="Nama kelurahan"
              required
            />
          </div>

          <div>
            <Label htmlFor="namaPemilik">Nama Pemilik *</Label>
            <Input
              id="namaPemilik"
              value={formData.namaPemilik}
              onChange={(e) => setFormData({ ...formData, namaPemilik: e.target.value })}
              placeholder="Nama pemilik kawasan"
              required
            />
          </div>

          <div>
            <Label htmlFor="tahun">Tahun *</Label>
            <Input
              id="tahun"
              type="number"
              value={formData.tahun}
              onChange={(e) =>
                setFormData({ ...formData, tahun: safeParseInt(e.target.value, new Date().getFullYear()) })
              }
              required
            />
          </div>

          <div className="md:col-span-2">
            <Label htmlFor="alamat">Alamat *</Label>
            <Input
              id="alamat"
              value={formData.alamat}
              onChange={(e) => setFormData({ ...formData, alamat: e.target.value })}
              placeholder="Alamat lengkap kawasan"
              required
            />
          </div>

          <div>
            <Label htmlFor="kondisi">Kondisi *</Label>
            <Select
              value={formData.kondisi}
              onValueChange={(value: any) => setFormData({ ...formData, kondisi: value })}
            >
              <SelectTrigger id="kondisi">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Berat">Berat</SelectItem>
                <SelectItem value="Sedang">Sedang</SelectItem>
                <SelectItem value="Ringan">Ringan</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="jumlahDiperbaiki">Jumlah Diperbaiki *</Label>
            <Input
              id="jumlahDiperbaiki"
              type="number"
              value={formData.jumlahDiperbaiki}
              onChange={(e) => setFormData({ ...formData, jumlahDiperbaiki: safeParseInt(e.target.value, 0) })}
              required
            />
          </div>

          <div>
            <Label htmlFor="jumlahBelum">Jumlah Belum Diperbaiki *</Label>
            <Input
              id="jumlahBelum"
              type="number"
              value={formData.jumlahBelum}
              onChange={(e) => setFormData({ ...formData, jumlahBelum: safeParseInt(e.target.value, 0) })}
              required
            />
          </div>

          <div>
            <Label htmlFor="latitude">Latitude *</Label>
            <Input
              id="latitude"
              type="number"
              step="0.000001"
              value={formData.latitude}
              onChange={(e) => setFormData({ ...formData, latitude: safeParseFloat(e.target.value, -6.7033) })}
              required
            />
          </div>

          <div>
            <Label htmlFor="longitude">Longitude *</Label>
            <Input
              id="longitude"
              type="number"
              step="0.000001"
              value={formData.longitude}
              onChange={(e) => setFormData({ ...formData, longitude: safeParseFloat(e.target.value, 108.4693) })}
              required
            />
          </div>
        </div>

        <div className="flex gap-2 pt-4">
          <Button type="submit" className="flex-1">
            <Plus size={18} className="mr-2" />
            {initialData ? "Simpan Perubahan" : "Tambah Data"}
          </Button>
          {onCancel && (
            <Button type="button" variant="outline" onClick={onCancel}>
              Batal
            </Button>
          )}
        </div>
      </form>
    </Card>
  )
}
