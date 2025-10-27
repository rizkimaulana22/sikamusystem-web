"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { MapPin, BarChart3, Zap, Shield, ArrowRight } from "lucide-react"
import Image from "next/image"
import type { Kawasan, StatistikKawasan } from "@/lib/types"

export default function LandingPage() {
  const [stars, setStars] = useState<Array<{ id: number; x: number; y: number; delay: number }>>([])
  const [statistik, setStatistik] = useState<StatistikKawasan>({
    total: 0,
    berat: 0,
    sedang: 0,
    ringan: 0,
    dalamProgres: 0,
  })

  useEffect(() => {
    // Generate random stars
    const generatedStars = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 2,
    }))
    setStars(generatedStars)

    const loadStatistik = () => {
      if (typeof window === "undefined") return
      const data = localStorage.getItem("sikamu_kawasan_data")
      const kawasanList: Kawasan[] = data ? JSON.parse(data) : []

      const stats: StatistikKawasan = {
        total: kawasanList.length,
        berat: kawasanList.filter((k) => k.kondisi === "Berat").length,
        sedang: kawasanList.filter((k) => k.kondisi === "Sedang").length,
        ringan: kawasanList.filter((k) => k.kondisi === "Ringan").length,
        dalamProgres: kawasanList.filter((k) => k.status === "Sedang").length,
      }
      setStatistik(stats)
    }

    loadStatistik()

    const handleStorageChange = () => {
      loadStatistik()
    }

    window.addEventListener("storage", handleStorageChange)
    return () => window.removeEventListener("storage", handleStorageChange)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 text-slate-900 overflow-hidden">
      {/* Animated Stars Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-40">
        {stars.map((star) => (
          <div
            key={star.id}
            className="absolute w-1 h-1 bg-slate-400 rounded-full animate-pulse"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              animationDelay: `${star.delay}s`,
              opacity: Math.random() * 0.5 + 0.3,
            }}
          />
        ))}
      </div>

      {/* Animated Gradient Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-cyan-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000" />
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Navigation */}
        <nav className="flex items-center justify-between px-6 md:px-12 py-6 backdrop-blur-sm bg-white/40 border-b border-white/60">
          <div className="flex items-center gap-3">
            <Image src="/sikamu-logo.png" alt="SIKAMU Logo" width={48} height={48} className="h-12 w-auto" />
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 via-cyan-500 to-orange-500 bg-clip-text text-transparent">
              SIKAMU
            </span>
          </div>
          <Link href="/dashboard">
            <Button className="bg-gradient-to-r from-blue-600 to-orange-500 hover:from-blue-700 hover:to-orange-600 text-white border-0 shadow-lg hover:shadow-xl transition-all">
              Masuk Sistem
            </Button>
          </Link>
        </nav>

        {/* Hero Section */}
        <div className="min-h-[calc(100vh-80px)] flex flex-col items-center justify-center px-6 md:px-12 text-center">
          {/* Badge */}
          <div className="mb-8 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-100 to-orange-100 border border-blue-200 backdrop-blur-md">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-sm font-medium text-slate-700">Sistem Informasi Kawasan Kumuh</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight text-balance text-slate-900">
            Manajemen Kawasan Kumuh
            <span className="block bg-gradient-to-r from-blue-600 via-cyan-500 to-orange-500 bg-clip-text text-transparent">
              Lebih Mudah & Efisien
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-slate-600 mb-12 max-w-2xl text-balance">
            Platform terintegrasi untuk monitoring, analisis, dan pelaporan kawasan kumuh dengan visualisasi data yang
            komprehensif dan real-time
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-20">
            <Link href="/dashboard">
              <Button className="bg-gradient-to-r from-blue-600 to-orange-500 hover:from-blue-700 hover:to-orange-600 text-white border-0 px-8 py-6 text-lg rounded-lg shadow-lg hover:shadow-xl transition-all flex items-center gap-2">
                Mulai Sekarang
                <ArrowRight size={20} />
              </Button>
            </Link>
            <Button
              variant="outline"
              className="border-slate-300 text-slate-900 hover:bg-slate-100 px-8 py-6 text-lg rounded-lg bg-white/50 backdrop-blur-sm"
            >
              Pelajari Lebih Lanjut
            </Button>
          </div>

          {/* Stats - Now displays real-time data from localStorage */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-4xl">
            <div className="p-6 rounded-xl bg-white/60 border border-white/80 backdrop-blur-md hover:bg-white/80 transition-all shadow-sm hover:shadow-md">
              <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent mb-2">
                {statistik.total}
              </div>
              <div className="text-slate-600 font-medium">Kawasan Terpantau</div>
            </div>
            <div className="p-6 rounded-xl bg-white/60 border border-white/80 backdrop-blur-md hover:bg-white/80 transition-all shadow-sm hover:shadow-md">
              <div className="text-4xl font-bold bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent mb-2">
                {statistik.berat}
              </div>
              <div className="text-slate-600 font-medium">Kecamatan Cirebon</div>
            </div>
            <div className="p-6 rounded-xl bg-white/60 border border-white/80 backdrop-blur-md hover:bg-white/80 transition-all shadow-sm hover:shadow-md">
              <div className="text-4xl font-bold bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent mb-2">
                {statistik.sedang}
              </div>
              <div className="text-slate-600 font-medium">Kondisi Sedang</div>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="px-6 md:px-12 py-20 border-t border-white/60 bg-white/30 backdrop-blur-sm">
          <h2 className="text-4xl font-bold text-center mb-16 text-balance text-slate-900">Fitur Unggulan</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {/* Feature 1 */}
            <div className="p-6 rounded-xl bg-white/60 border border-white/80 backdrop-blur-md hover:bg-white/80 transition-all group shadow-sm hover:shadow-md">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-md">
                <MapPin size={24} className="text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-slate-900">Peta Interaktif</h3>
              <p className="text-slate-600 text-sm">Visualisasi kawasan dengan peta hierarki dan zoom level detail</p>
            </div>

            {/* Feature 2 */}
            <div className="p-6 rounded-xl bg-white/60 border border-white/80 backdrop-blur-md hover:bg-white/80 transition-all group shadow-sm hover:shadow-md">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-md">
                <BarChart3 size={24} className="text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-slate-900">Analitik Mendalam</h3>
              <p className="text-slate-600 text-sm">Grafik dan laporan komprehensif untuk pengambilan keputusan</p>
            </div>

            {/* Feature 3 */}
            <div className="p-6 rounded-xl bg-white/60 border border-white/80 backdrop-blur-md hover:bg-white/80 transition-all group shadow-sm hover:shadow-md">
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-md">
                <Zap size={24} className="text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-slate-900">Real-time Updates</h3>
              <p className="text-slate-600 text-sm">Data terbaru dan sinkronisasi otomatis untuk monitoring</p>
            </div>

            {/* Feature 4 */}
            <div className="p-6 rounded-xl bg-white/60 border border-white/80 backdrop-blur-md hover:bg-white/80 transition-all group shadow-sm hover:shadow-md">
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-md">
                <Shield size={24} className="text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-slate-900">Aman & Terpercaya</h3>
              <p className="text-slate-600 text-sm">Data terenkripsi dan sistem yang reliable untuk pemerintah</p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="px-6 md:px-12 py-20 border-t border-white/60">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6 text-balance text-slate-900">Siap Memulai?</h2>
            <p className="text-slate-600 mb-8 text-balance">
              Bergabunglah dengan sistem manajemen kawasan kumuh yang paling komprehensif di Indonesia
            </p>
            <Link href="/dashboard">
              <Button className="bg-gradient-to-r from-blue-600 to-orange-500 hover:from-blue-700 hover:to-orange-600 text-white border-0 px-8 py-6 text-lg rounded-lg shadow-lg hover:shadow-xl transition-all">
                Akses Sistem Sekarang
              </Button>
            </Link>
          </div>
        </div>

        {/* Footer */}
        <footer className="border-t border-white/60 px-6 md:px-12 py-8 text-center text-slate-600 bg-white/30 backdrop-blur-sm">
          <p>© 2025 SIKAMU - Sistem Informasi Kawasan Kumuh. All rights reserved.</p>
        </footer>
      </div>

      <style jsx>{`
        @keyframes blob {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }

        .animate-blob {
          animation: blob 7s infinite;
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }

        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  )
}
