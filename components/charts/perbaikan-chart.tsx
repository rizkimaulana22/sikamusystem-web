"use client"

import type { Kawasan } from "@/lib/types"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"
import { Card } from "@/components/ui/card"

interface PerbaikanChartProps {
  kawasanList: Kawasan[]
}

export function PerbaikanChart({ kawasanList }: PerbaikanChartProps) {
  const data = kawasanList.map((k) => ({
    name: k.kelurahan.substring(0, 10),
    diperbaiki: k.jumlahDiperbaiki,
    belum: k.jumlahBelum,
  }))

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold mb-4">Status Perbaikan per Kelurahan</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="diperbaiki" fill="#10b981" name="Diperbaiki" />
          <Bar dataKey="belum" fill="#ef4444" name="Belum Diperbaiki" />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  )
}
