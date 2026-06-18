import { motion } from 'framer-motion'

interface FloatingHeart {
  id: number
  delay: number
  x: number
}

const generateHearts = (count: number): FloatingHeart[] => {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    delay: Math.random() * 2,
    x: Math.random() * 100 - 50,
  }))
}

export const FloatingHearts = () => {
  const hearts = generateHearts(6)

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          className="absolute text-4xl"
          initial={{
            y: window.innerHeight,
            x: heart.x,
            opacity: 0,
          }}
          animate={{
            y: -100,
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration: 3,
            delay: heart.delay,
            repeat: Infinity,
            ease: 'easeOut',
          }}
        >
          ❤️
        </motion.div>
      ))}
    </div>
  )
}
