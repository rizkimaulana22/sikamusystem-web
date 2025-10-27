"use client"

import type { Kawasan } from "@/lib/types"
import { Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"
import { Card } from "@/components/ui/card"

interface KondisiChartProps {
  kawasanList: Kawasan[]
}

export function KondisiChart({ kawasanList }: KondisiChartProps) {
  const data = [
    {
      name: "Berat",
      value: kawasanList.filter((k) => k.kondisi === "Berat").length,
      color: "#dc2626",
    },
    {
      name: "Sedang",
      value: kawasanList.filter((k) => k.kondisi === "Sedang").length,
      color: "#f59e0b",
    },
    {
      name: "Ringan",
      value: kawasanList.filter((k) => k.kondisi === "Ringan").length,
      color: "#10b981",
    },
  ]

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold mb-4">Distribusi Kondisi Kawasan</h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, value }) => `${name}: ${value}`}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </Card>
  )
}
