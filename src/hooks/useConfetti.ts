import { useEffect } from 'react'

interface ConfettiPiece {
  id: number
  x: number
  y: number
  rotation: number
  size: number
  delay: number
}

let confettiId = 0

export const useConfetti = (trigger: boolean) => {
  useEffect(() => {
    if (!trigger) return

    const canvas = document.createElement('canvas')
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight
    canvas.style.position = 'fixed'
    canvas.style.top = '0'
    canvas.style.left = '0'
    canvas.style.pointerEvents = 'none'
    canvas.style.zIndex = '9999'
    document.body.appendChild(canvas)

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const confetti: ConfettiPiece[] = []

    for (let i = 0; i < 50; i++) {
      confetti.push({
        id: confettiId++,
        x: Math.random() * canvas.width,
        y: -10,
        rotation: Math.random() * 360,
        size: Math.random() * 8 + 4,
        delay: Math.random() * 0.5,
      })
    }

    let animationId: number
    let startTime = Date.now()

    const animate = () => {
      const elapsed = (Date.now() - startTime) / 1000

      ctx.clearRect(0, 0, canvas.width, canvas.height)

      confetti.forEach((piece) => {
        if (elapsed < piece.delay) return

        const time = elapsed - piece.delay
        const y = piece.y + time * 200 + time * time * 100
        const x = piece.x + Math.sin(time * 2) * 50
        const rotation = piece.rotation + time * 360

        ctx.save()
        ctx.translate(x, y)
        ctx.rotate((rotation * Math.PI) / 180)

        ctx.fillStyle = ['❤️', '💕', '💖', '💗', '💝'][Math.floor(Math.random() * 5)]
        ctx.font = `${piece.size * 2}px Arial`
        ctx.fillText(piece.id % 2 === 0 ? '❤️' : '💕', 0, 0)

        ctx.restore()
      })

      if (elapsed < 3) {
        animationId = requestAnimationFrame(animate)
      } else {
        document.body.removeChild(canvas)
      }
    }

    animationId = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(animationId)
      if (canvas.parentNode) {
        document.body.removeChild(canvas)
      }
    }
  }, [trigger])
}
