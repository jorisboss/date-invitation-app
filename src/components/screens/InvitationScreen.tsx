import { motion } from 'framer-motion'
import { useNoButtonEscape } from '../../hooks/useNoButtonEscape'
import { useEffect } from 'react'

interface InvitationScreenProps {
  onYes: () => void
}

export const InvitationScreen = ({ onYes }: InvitationScreenProps) => {
  const { position, message, buttonRef, handleMouseMove, handleTouchStart } = useNoButtonEscape()

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [handleMouseMove])

  return (
    <motion.div
      className="min-h-screen bg-gradient-hero flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <motion.div
        className="glass rounded-3xl p-8 md:p-12 max-w-md w-full text-center shadow-2xl"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <motion.h1
          className="text-4xl md:text-5xl font-bold text-rose-600 mb-4"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          Would you like to go on a date with me? ❤️
        </motion.h1>

        <p className="text-lg text-gray-600 mb-8">I have something special in mind...</p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <motion.button
            onClick={onYes}
            className="px-8 py-3 bg-gradient-to-r from-rose-400 to-rose-500 text-white font-bold rounded-full hover:shadow-lg transition-all text-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            YES ❤️
          </motion.button>

          <div className="relative">
            <motion.button
              ref={buttonRef}
              className="px-8 py-3 bg-gray-200 text-gray-800 font-bold rounded-full hover:bg-gray-300 transition-all text-lg cursor-default"
              onTouchStart={handleTouchStart}
              style={{
                position: 'absolute',
                left: `${position.x}px`,
                top: `${position.y}px`,
              }}
              animate={{
                left: `${position.x}px`,
                top: `${position.y}px`,
              }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              NO 🙈
            </motion.button>
          </div>
        </div>

        {message && (
          <motion.p
            className="mt-8 text-lg text-rose-600 font-semibold"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
          >
            {message}
          </motion.p>
        )}
      </motion.div>
    </motion.div>
  )
}
