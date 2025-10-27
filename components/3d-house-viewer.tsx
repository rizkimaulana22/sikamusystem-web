"use client"

import { useEffect, useRef } from "react"
import type { Kawasan } from "@/lib/types"

interface House3DViewerProps {
  kawasan: Kawasan
}

export function House3DViewer({ kawasan }: House3DViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const sceneRef = useRef<any>(null)

  useEffect(() => {
    if (!containerRef.current) return

    // Load Three.js
    const script = document.createElement("script")
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"
    script.onload = () => {
      const THREE = (window as any).THREE

      // Scene setup
      const scene = new THREE.Scene()
      scene.background = new THREE.Color(0xcccccc)

      const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
      camera.position.set(0, 5, 10)

      const renderer = new THREE.WebGLRenderer({ antialias: true })
      renderer.setSize(containerRef.current!.clientWidth, containerRef.current!.clientHeight)
      containerRef.current!.appendChild(renderer.domElement)

      // Lighting
      const ambientLight = new THREE.AmbientLight(0xffffff, 0.6)
      scene.add(ambientLight)

      const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8)
      directionalLight.position.set(10, 10, 10)
      scene.add(directionalLight)

      // Create house based on kondisi
      const createHouse = () => {
        const group = new THREE.Group()

        // House color based on kondisi
        let houseColor = 0x4ade80 // Ringan - green
        if (kawasan.kondisi === "Berat")
          houseColor = 0xdc2626 // red
        else if (kawasan.kondisi === "Sedang") houseColor = 0xf59e0b // orange

        // Main house body
        const geometry = new THREE.BoxGeometry(4, 3, 4)
        const material = new THREE.MeshStandardMaterial({ color: houseColor })
        const house = new THREE.Mesh(geometry, material)
        house.position.y = 1.5
        group.add(house)

        // Roof
        const roofGeometry = new THREE.ConeGeometry(3, 2, 4)
        const roofMaterial = new THREE.MeshStandardMaterial({ color: 0x8b4513 })
        const roof = new THREE.Mesh(roofGeometry, roofMaterial)
        roof.position.y = 4
        roof.rotation.y = Math.PI / 4
        group.add(roof)

        // Door
        const doorGeometry = new THREE.BoxGeometry(1, 2, 0.1)
        const doorMaterial = new THREE.MeshStandardMaterial({ color: 0x654321 })
        const door = new THREE.Mesh(doorGeometry, doorMaterial)
        door.position.set(0, 1, 2.05)
        group.add(door)

        // Windows
        const windowGeometry = new THREE.BoxGeometry(0.8, 0.8, 0.1)
        const windowMaterial = new THREE.MeshStandardMaterial({ color: 0x87ceeb })

        const positions = [
          [-1.2, 2, 2.05],
          [1.2, 2, 2.05],
          [-1.2, 2, -2.05],
          [1.2, 2, -2.05],
        ]

        positions.forEach((pos) => {
          const window = new THREE.Mesh(windowGeometry, windowMaterial)
          window.position.set(...(pos as [number, number, number]))
          group.add(window)
        })

        // Ground
        const groundGeometry = new THREE.PlaneGeometry(20, 20)
        const groundMaterial = new THREE.MeshStandardMaterial({ color: 0x90ee90 })
        const ground = new THREE.Mesh(groundGeometry, groundMaterial)
        ground.rotation.x = -Math.PI / 2
        ground.position.y = 0
        scene.add(ground)

        return group
      }

      const house = createHouse()
      scene.add(house)

      // Animation loop
      const animate = () => {
        requestAnimationFrame(animate)
        house.rotation.y += 0.005
        renderer.render(scene, camera)
      }

      animate()

      // Handle resize
      const handleResize = () => {
        if (!containerRef.current) return
        const width = containerRef.current.clientWidth
        const height = containerRef.current.clientHeight
        camera.aspect = width / height
        camera.updateProjectionMatrix()
        renderer.setSize(width, height)
      }

      window.addEventListener("resize", handleResize)

      sceneRef.current = { scene, camera, renderer }

      return () => {
        window.removeEventListener("resize", handleResize)
        renderer.dispose()
      }
    }

    document.head.appendChild(script)
  }, [kawasan])

  return <div ref={containerRef} className="w-full h-full rounded-lg" />
}
