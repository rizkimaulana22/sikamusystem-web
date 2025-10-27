"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

export default function HouseAnimation() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    // Scene setup
    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0x1e293b)

    const camera = new THREE.PerspectiveCamera(
      75,
      containerRef.current.clientWidth / containerRef.current.clientHeight,
      0.1,
      1000,
    )
    camera.position.set(0, 2, 5)

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight)
    renderer.shadowMap.enabled = true
    containerRef.current.appendChild(renderer.domElement)

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6)
    scene.add(ambientLight)

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8)
    directionalLight.position.set(5, 10, 7)
    directionalLight.castShadow = true
    directionalLight.shadow.mapSize.width = 2048
    directionalLight.shadow.mapSize.height = 2048
    scene.add(directionalLight)

    // Create house
    const houseGroup = new THREE.Group()

    // Foundation
    const foundationGeometry = new THREE.BoxGeometry(3, 0.2, 3)
    const foundationMaterial = new THREE.MeshStandardMaterial({ color: 0x8b7355 })
    const foundation = new THREE.Mesh(foundationGeometry, foundationMaterial)
    foundation.position.y = -0.1
    foundation.castShadow = true
    foundation.receiveShadow = true
    houseGroup.add(foundation)

    // Main walls
    const wallGeometry = new THREE.BoxGeometry(3, 2.5, 3)
    const wallMaterial = new THREE.MeshStandardMaterial({ color: 0xd4a574 })
    const walls = new THREE.Mesh(wallGeometry, wallMaterial)
    walls.position.y = 1.25
    walls.castShadow = true
    walls.receiveShadow = true
    houseGroup.add(walls)

    // Roof
    const roofGeometry = new THREE.ConeGeometry(2.2, 1.5, 4)
    const roofMaterial = new THREE.MeshStandardMaterial({ color: 0xc41e3a })
    const roof = new THREE.Mesh(roofGeometry, roofMaterial)
    roof.position.y = 3.2
    roof.rotation.y = Math.PI / 4
    roof.castShadow = true
    roof.receiveShadow = true
    houseGroup.add(roof)

    // Door
    const doorGeometry = new THREE.BoxGeometry(0.8, 1.5, 0.1)
    const doorMaterial = new THREE.MeshStandardMaterial({ color: 0x654321 })
    const door = new THREE.Mesh(doorGeometry, doorMaterial)
    door.position.set(0, 0.5, 1.51)
    door.castShadow = true
    houseGroup.add(door)

    // Door handle
    const handleGeometry = new THREE.SphereGeometry(0.1, 16, 16)
    const handleMaterial = new THREE.MeshStandardMaterial({ color: 0xffd700, metalness: 0.8 })
    const handle = new THREE.Mesh(handleGeometry, handleMaterial)
    handle.position.set(0.3, 0.5, 1.56)
    houseGroup.add(handle)

    // Windows
    const windowGeometry = new THREE.BoxGeometry(0.6, 0.6, 0.1)
    const windowMaterial = new THREE.MeshStandardMaterial({ color: 0x87ceeb })

    const windowPositions = [
      [-1, 1.5, 1.51],
      [1, 1.5, 1.51],
      [-1, 1.5, -1.51],
      [1, 1.5, -1.51],
    ]

    windowPositions.forEach((pos) => {
      const window = new THREE.Mesh(windowGeometry, windowMaterial)
      window.position.set(...(pos as [number, number, number]))
      window.castShadow = true
      houseGroup.add(window)
    })

    scene.add(houseGroup)

    // Ground
    const groundGeometry = new THREE.PlaneGeometry(20, 20)
    const groundMaterial = new THREE.MeshStandardMaterial({ color: 0x2d5016 })
    const ground = new THREE.Mesh(groundGeometry, groundMaterial)
    ground.rotation.x = -Math.PI / 2
    ground.position.y = -0.2
    ground.receiveShadow = true
    scene.add(ground)

    // Animation loop
    let animationId: number
    const animate = () => {
      animationId = requestAnimationFrame(animate)

      // Rotate house
      houseGroup.rotation.y += 0.005

      // Gentle floating animation
      houseGroup.position.y = Math.sin(Date.now() * 0.001) * 0.3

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

    return () => {
      window.removeEventListener("resize", handleResize)
      cancelAnimationFrame(animationId)
      containerRef.current?.removeChild(renderer.domElement)
    }
  }, [])

  return <div ref={containerRef} className="w-full h-full" />
}
