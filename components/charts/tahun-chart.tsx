"use client"

import type { Kawasan } from "@/lib/types"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"
import { Card } from "@/components/ui/card"

interface TahunChartProps {
  kawasanList: Kawasan[]
}

export function TahunChart({ kawasanList }: TahunChartProps) {
  const groupedByYear = kawasanList.reduce(
    (acc, k) => {
      const year = k.tahun
      const existing = acc.find((item) => item.tahun === year)
      if (existing) {
        existing.jumlah += 1
      } else {
        acc.push({ tahun: year, jumlah: 1 })
      }
      return acc
    },
    [] as Array<{ tahun: number; jumlah: number }>,
  )

  const data = groupedByYear.sort((a, b) => a.tahun - b.tahun)

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold mb-4">Tren Kawasan per Tahun</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="tahun" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="jumlah" stroke="#6366f1" name="Jumlah Kawasan" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  )
}
