import type React from "react"
import { Card } from "@/components/ui/card"

interface StatisticsCardProps {
  title: string
  value: number
  color: "primary" | "accent" | "destructive" | "success"
  icon?: React.ReactNode
}

export function StatisticsCard({ title, value, color, icon }: StatisticsCardProps) {
  const colorClasses = {
    primary: "bg-primary/10 text-primary",
    accent: "bg-accent/10 text-accent",
    destructive: "bg-destructive/10 text-destructive",
    success: "bg-green-100 text-green-700",
  }

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground">{title}</p>
          <p className="text-3xl font-bold mt-2">{value}</p>
        </div>
        {icon && <div className={`p-3 rounded-lg ${colorClasses[color]}`}>{icon}</div>}
      </div>
    </Card>
  )
}
