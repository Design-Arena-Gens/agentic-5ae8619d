'use client'

import { useEffect, useRef } from 'react'
import styles from './page.module.css'

export default function Home() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    // Sky gradient
    const skyGradient = ctx.createLinearGradient(0, 0, 0, canvas.height)
    skyGradient.addColorStop(0, '#1a0a2e')
    skyGradient.addColorStop(0.5, '#3d1f5c')
    skyGradient.addColorStop(1, '#654d7a')
    ctx.fillStyle = skyGradient
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    // Add stars
    for (let i = 0; i < 200; i++) {
      const x = Math.random() * canvas.width
      const y = Math.random() * canvas.height * 0.6
      const radius = Math.random() * 1.5
      ctx.fillStyle = `rgba(255, 255, 255, ${Math.random() * 0.8 + 0.2})`
      ctx.beginPath()
      ctx.arc(x, y, radius, 0, Math.PI * 2)
      ctx.fill()
    }

    const centerX = canvas.width / 2
    const baseY = canvas.height * 0.75
    const buildingWidth = 400
    const buildingHeight = 600

    // Draw ground
    const groundGradient = ctx.createLinearGradient(0, baseY, 0, canvas.height)
    groundGradient.addColorStop(0, '#2a2a3d')
    groundGradient.addColorStop(1, '#1a1a2e')
    ctx.fillStyle = groundGradient
    ctx.fillRect(0, baseY, canvas.width, canvas.height - baseY)

    // Main building structure - futuristic tower
    const buildingGradient = ctx.createLinearGradient(
      centerX - buildingWidth / 2,
      baseY - buildingHeight,
      centerX + buildingWidth / 2,
      baseY
    )
    buildingGradient.addColorStop(0, '#1a1a2e')
    buildingGradient.addColorStop(0.5, '#2d2d44')
    buildingGradient.addColorStop(1, '#1a1a2e')

    ctx.fillStyle = buildingGradient
    ctx.fillRect(
      centerX - buildingWidth / 2,
      baseY - buildingHeight,
      buildingWidth,
      buildingHeight
    )

    // Draw windows with glow
    const windowRows = 30
    const windowCols = 8
    const windowWidth = 35
    const windowHeight = 15
    const windowSpacingX = 45
    const windowSpacingY = 20

    for (let row = 0; row < windowRows; row++) {
      for (let col = 0; col < windowCols; col++) {
        const wx = centerX - (windowCols * windowSpacingX) / 2 + col * windowSpacingX + 15
        const wy = baseY - buildingHeight + 30 + row * windowSpacingY

        const isLit = Math.random() > 0.3

        if (isLit) {
          // Glow effect
          const glowGradient = ctx.createRadialGradient(
            wx + windowWidth / 2,
            wy + windowHeight / 2,
            0,
            wx + windowWidth / 2,
            wy + windowHeight / 2,
            30
          )
          glowGradient.addColorStop(0, 'rgba(255, 200, 100, 0.6)')
          glowGradient.addColorStop(1, 'rgba(255, 200, 100, 0)')
          ctx.fillStyle = glowGradient
          ctx.fillRect(wx - 10, wy - 10, windowWidth + 20, windowHeight + 20)

          // Window
          ctx.fillStyle = '#ffd700'
          ctx.fillRect(wx, wy, windowWidth, windowHeight)

          // Inner glow
          ctx.fillStyle = '#fff8dc'
          ctx.fillRect(wx + 3, wy + 2, windowWidth - 6, windowHeight - 4)
        } else {
          ctx.fillStyle = '#1a1a2e'
          ctx.fillRect(wx, wy, windowWidth, windowHeight)
        }
      }
    }

    // Spire on top
    ctx.fillStyle = '#3d3d5c'
    ctx.beginPath()
    ctx.moveTo(centerX, baseY - buildingHeight - 100)
    ctx.lineTo(centerX - 30, baseY - buildingHeight)
    ctx.lineTo(centerX + 30, baseY - buildingHeight)
    ctx.closePath()
    ctx.fill()

    // Beacon light at top
    const beaconGradient = ctx.createRadialGradient(
      centerX,
      baseY - buildingHeight - 100,
      0,
      centerX,
      baseY - buildingHeight - 100,
      100
    )
    beaconGradient.addColorStop(0, 'rgba(255, 100, 100, 0.9)')
    beaconGradient.addColorStop(0.5, 'rgba(255, 100, 100, 0.4)')
    beaconGradient.addColorStop(1, 'rgba(255, 100, 100, 0)')
    ctx.fillStyle = beaconGradient
    ctx.fillRect(centerX - 100, baseY - buildingHeight - 200, 200, 200)

    // Side buildings
    const drawSideBuilding = (x: number, width: number, height: number) => {
      const sideBuildingGradient = ctx.createLinearGradient(x, baseY - height, x + width, baseY)
      sideBuildingGradient.addColorStop(0, '#0f0f1e')
      sideBuildingGradient.addColorStop(1, '#1a1a2e')
      ctx.fillStyle = sideBuildingGradient
      ctx.fillRect(x, baseY - height, width, height)

      // Windows for side buildings
      const sideWindowRows = Math.floor(height / 25)
      const sideWindowCols = Math.floor(width / 40)
      for (let r = 0; r < sideWindowRows; r++) {
        for (let c = 0; c < sideWindowCols; c++) {
          if (Math.random() > 0.5) {
            ctx.fillStyle = '#ffcc66'
            ctx.fillRect(
              x + 10 + c * 40,
              baseY - height + 20 + r * 25,
              25,
              12
            )
          }
        }
      }
    }

    drawSideBuilding(centerX - buildingWidth / 2 - 250, 200, 400)
    drawSideBuilding(centerX + buildingWidth / 2 + 50, 180, 450)
    drawSideBuilding(centerX - buildingWidth / 2 - 500, 150, 300)
    drawSideBuilding(centerX + buildingWidth / 2 + 280, 160, 350)

    // Atmospheric effects - light beams
    ctx.globalAlpha = 0.1
    ctx.fillStyle = '#ffffff'
    ctx.beginPath()
    ctx.moveTo(100, 0)
    ctx.lineTo(200, canvas.height)
    ctx.lineTo(250, canvas.height)
    ctx.lineTo(150, 0)
    ctx.closePath()
    ctx.fill()

    ctx.beginPath()
    ctx.moveTo(canvas.width - 200, 0)
    ctx.lineTo(canvas.width - 100, canvas.height)
    ctx.lineTo(canvas.width - 50, canvas.height)
    ctx.lineTo(canvas.width - 150, 0)
    ctx.closePath()
    ctx.fill()
    ctx.globalAlpha = 1.0

    // Title overlay
    ctx.font = 'bold 48px Arial'
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)'
    ctx.textAlign = 'center'
    ctx.fillText('NEXUS TOWER', centerX, 80)

    ctx.font = '20px Arial'
    ctx.fillStyle = 'rgba(255, 255, 255, 0.7)'
    ctx.fillText('A Vision of Tomorrow', centerX, 120)

  }, [])

  return (
    <main className={styles.main}>
      <canvas ref={canvasRef} className={styles.canvas} />
    </main>
  )
}
