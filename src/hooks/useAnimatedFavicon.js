import { useEffect } from 'react'

const SIZE = 64
const BARS = [
  { x: 8, w: 10, h: 26 },
  { x: 21, w: 12, h: 42 },
  { x: 36, w: 10, h: 32 },
  { x: 49, w: 8, h: 20 },
]

// Draws a looping skyline-rising animation (like the loading screen) into the tab icon.
export function useAnimatedFavicon() {
  useEffect(() => {
    const canvas = document.createElement('canvas')
    canvas.width = SIZE
    canvas.height = SIZE
    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    let link = document.querySelector("link[rel='icon']")
    if (!link) {
      link = document.createElement('link')
      link.rel = 'icon'
      document.head.appendChild(link)
    }
    link.type = 'image/png'

    let frame = 0
    const draw = () => {
      const t = (frame % 40) / 40 // 0..1 loop
      ctx.clearRect(0, 0, SIZE, SIZE)

      ctx.fillStyle = '#08080a'
      ctx.beginPath()
      ctx.roundRect(0, 0, SIZE, SIZE, 16)
      ctx.fill()

      BARS.forEach((bar, i) => {
        const local = Math.min(1, Math.max(0, (t * 1.6 - i * 0.18) / 0.5))
        const h = bar.h * local
        ctx.fillStyle = i % 2 ? '#8a8a93' : '#ffffff'
        ctx.beginPath()
        ctx.roundRect(bar.x, 56 - h, bar.w, h, 2)
        ctx.fill()
      })

      // crane hook swinging above the skyline
      const sway = Math.sin(t * Math.PI * 2) * 4
      ctx.strokeStyle = '#ffffff'
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.moveTo(8, 8)
      ctx.lineTo(56, 8)
      ctx.moveTo(34 + sway, 8)
      ctx.lineTo(34 + sway, 14)
      ctx.stroke()

      link.href = canvas.toDataURL('image/png')
      frame += 1
    }

    draw()
    const timer = setInterval(draw, 100)
    return () => clearInterval(timer)
  }, [])
}
