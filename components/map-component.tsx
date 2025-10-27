"use client"

import { useEffect, useRef, useState } from "react"
import type { Kawasan } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Satellite, MapIcon } from "lucide-react"

interface MapComponentProps {
  kawasanList: Kawasan[]
  onMarkerClick?: (kawasan: Kawasan) => void
}

const KECAMATAN_CIREBON = [
  {
    name: "Pekalipan",
    center: { lat: -6.7033, lng: 108.4693 },
    bounds: [
      [-6.68, 108.45],
      [-6.72, 108.49],
    ],
    color: "#FF6B6B",
  },
  {
    name: "Kesambi",
    center: { lat: -6.7133, lng: 108.4893 },
    bounds: [
      [-6.69, 108.47],
      [-6.73, 108.51],
    ],
    color: "#4ECDC4",
  },
  {
    name: "Harjamukti",
    center: { lat: -6.7233, lng: 108.5093 },
    bounds: [
      [-6.7, 108.49],
      [-6.74, 108.53],
    ],
    color: "#45B7D1",
  },
  {
    name: "Lemahwungkuk",
    center: { lat: -6.7333, lng: 108.4493 },
    bounds: [
      [-6.71, 108.43],
      [-6.75, 108.47],
    ],
    color: "#FFA07A",
  },
  {
    name: "Sumber",
    center: { lat: -6.7433, lng: 108.5293 },
    bounds: [
      [-6.72, 108.51],
      [-6.76, 108.55],
    ],
    color: "#98D8C8",
  },
  {
    name: "Wetan",
    center: { lat: -6.7033, lng: 108.5093 },
    bounds: [
      [-6.68, 108.49],
      [-6.72, 108.53],
    ],
    color: "#F7DC6F",
  },
  {
    name: "Kidul",
    center: { lat: -6.7433, lng: 108.4693 },
    bounds: [
      [-6.72, 108.45],
      [-6.76, 108.49],
    ],
    color: "#BB8FCE",
  },
  {
    name: "Tengah",
    center: { lat: -6.7233, lng: 108.4893 },
    bounds: [
      [-6.7, 108.47],
      [-6.74, 108.51],
    ],
    color: "#85C1E2",
  },
]

export function MapComponent({ kawasanList, onMarkerClick }: MapComponentProps) {
  const mapContainer = useRef<HTMLDivElement>(null)
  const map = useRef<any>(null)
  const markersRef = useRef<any[]>([])
  const polygonsRef = useRef<any[]>([])
  const [mapMode, setMapMode] = useState<"normal" | "satellite">("normal")
  const [currentZoom, setCurrentZoom] = useState(12)

  useEffect(() => {
    if (!mapContainer.current) return

    // Load Leaflet CSS
    const link = document.createElement("link")
    link.rel = "stylesheet"
    link.href = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css"
    document.head.appendChild(link)

    // Load Leaflet JS
    const script = document.createElement("script")
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js"
    script.onload = () => {
      const L = (window as any).L

      if (!map.current) {
        map.current = L.map(mapContainer.current).setView([-6.7033, 108.4693], 12)

        const osmLayer = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution: "© OpenStreetMap contributors",
          maxZoom: 19,
        })

        const satelliteLayer = L.tileLayer(
          "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
          {
            attribution: "Tiles © Esri",
            maxZoom: 19,
          },
        )

        osmLayer.addTo(map.current)
        map.current.osmLayer = osmLayer
        map.current.satelliteLayer = satelliteLayer

        map.current.on("zoomend", () => {
          const zoom = map.current.getZoom()
          setCurrentZoom(zoom)
          updateMapDisplay(zoom)
        })
      }

      updateMapDisplay(currentZoom)
    }
    document.head.appendChild(script)

    return () => {
      if (map.current) {
        map.current.remove()
        map.current = null
      }
    }
  }, [])

  const updateMapDisplay = (zoom: number) => {
    if (!map.current) return
    const L = (window as any).L

    // Clear existing polygons and markers
    polygonsRef.current.forEach((poly) => poly.remove())
    markersRef.current.forEach((marker) => marker.remove())
    polygonsRef.current = []
    markersRef.current = []

    if (zoom <= 12) {
      // Show kecamatan boundaries
      KECAMATAN_CIREBON.forEach((kecamatan) => {
        const polygon = L.rectangle(kecamatan.bounds, {
          color: kecamatan.color,
          weight: 2,
          opacity: 0.7,
          fillOpacity: 0.2,
        }).addTo(map.current)

        polygon.bindPopup(`<div class="p-2"><p class="font-semibold">${kecamatan.name}</p></div>`)

        polygonsRef.current.push(polygon)

        // Add kecamatan label
        const label = L.marker(kecamatan.center, {
          icon: L.divIcon({
            html: `<div class="text-xs font-bold text-center" style="color: ${kecamatan.color}">${kecamatan.name}</div>`,
            iconSize: [60, 20],
            className: "kecamatan-label",
          }),
        }).addTo(map.current)

        markersRef.current.push(label)
      })
    } else {
      // Show individual kawasan markers
      kawasanList.forEach((kawasan) => {
        const color = kawasan.kondisi === "Berat" ? "#dc2626" : kawasan.kondisi === "Sedang" ? "#f59e0b" : "#10b981"

        const marker = L.circleMarker([kawasan.latitude, kawasan.longitude], {
          radius: 8,
          fillColor: color,
          color: "#fff",
          weight: 2,
          opacity: 1,
          fillOpacity: 0.8,
        }).addTo(map.current)

        marker.bindPopup(`
          <div class="p-2">
            <p class="font-semibold">${kawasan.kelurahan}</p>
            <p class="text-sm">${kawasan.alamat}</p>
            <p class="text-sm font-medium">Kondisi: ${kawasan.kondisi}</p>
          </div>
        `)

        marker.on("click", () => {
          onMarkerClick?.(kawasan)
        })

        markersRef.current.push(marker)
      })
    }
  }

  const toggleMapMode = () => {
    if (!map.current) return
    const L = (window as any).L

    if (mapMode === "normal") {
      map.current.removeLayer(map.current.osmLayer)
      map.current.addLayer(map.current.satelliteLayer)
      setMapMode("satellite")
    } else {
      map.current.removeLayer(map.current.satelliteLayer)
      map.current.addLayer(map.current.osmLayer)
      setMapMode("normal")
    }
  }

  return (
    <div className="relative w-full h-full">
      <div ref={mapContainer} className="w-full h-full rounded-lg" />
      <Button onClick={toggleMapMode} variant="outline" size="sm" className="absolute top-4 right-4 z-10 bg-white">
        {mapMode === "normal" ? (
          <>
            <Satellite size={16} className="mr-2" />
            Satelit
          </>
        ) : (
          <>
            <MapIcon size={16} className="mr-2" />
            Peta
          </>
        )}
      </Button>
    </div>
  )
}
