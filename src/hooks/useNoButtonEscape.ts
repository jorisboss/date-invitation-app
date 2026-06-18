import { useState, useCallback, useRef } from 'react'

const playfulMessages = [
  'Nice try 😏',
  'Not that easy ❤️',
  'Almost got me 😜',
  'Try again 😏',
  'You can\'t catch me! 🏃',
  'Nope! 🙈',
  'Keep trying! 💕',
]

export const useNoButtonEscape = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [message, setMessage] = useState('')
  const buttonRef = useRef<HTMLButtonElement>(null)
  const timeoutRef = useRef<NodeJS.Timeout>()

  const getRandomPosition = useCallback(() => {
    const button = buttonRef.current
    if (!button) return { x: 0, y: 0 }

    const buttonWidth = button.offsetWidth
    const buttonHeight = button.offsetHeight
    const padding = 20

    const maxX = window.innerWidth - buttonWidth - padding
    const maxY = window.innerHeight - buttonHeight - padding

    const randomX = Math.random() * maxX
    const randomY = Math.random() * maxY

    return { x: randomX, y: randomY }
  }, [])

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      const button = buttonRef.current
      if (!button) return

      const rect = button.getBoundingClientRect()
      const distance = Math.hypot(
        e.clientX - (rect.left + rect.width / 2),
        e.clientY - (rect.top + rect.height / 2)
      )

      if (distance < 120) {
        const newPosition = getRandomPosition()
        setPosition(newPosition)
        setMessage(playfulMessages[Math.floor(Math.random() * playfulMessages.length)])

        if (timeoutRef.current) clearTimeout(timeoutRef.current)
        timeoutRef.current = setTimeout(() => setMessage(''), 2000)
      }
    },
    [getRandomPosition]
  )

  const handleTouchStart = useCallback(() => {
    const newPosition = getRandomPosition()
    setPosition(newPosition)
    setMessage(playfulMessages[Math.floor(Math.random() * playfulMessages.length)])

    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    timeoutRef.current = setTimeout(() => setMessage(''), 2000)
  }, [getRandomPosition])

  return {
    position,
    message,
    buttonRef,
    handleMouseMove,
    handleTouchStart,
  }
}
