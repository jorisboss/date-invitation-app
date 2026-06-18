import { motion } from 'framer-motion'
import { useConfetti } from '../../hooks/useConfetti'

interface SuccessScreenProps {
  onReset: () => void
}

export const SuccessScreen = ({ onReset }: SuccessScreenProps) => {
  useConfetti(true)

  return (
    <motion.div
      className="min-h-screen bg-gradient-romantic flex flex-col items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <motion.div
        className="glass rounded-3xl p-8 md:p-12 max-w-md w-full text-center shadow-2xl"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <motion.h1
          className="text-6xl font-bold text-rose-600 mb-4"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 1, repeat: Infinity, delay: 0.5 }}
        >
          ❤️ Thank you ❤️
        </motion.h1>

        <motion.p
          className="text-2xl text-gray-700 mb-8 font-semibold"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          I can't wait for our date.
        </motion.p>

        <motion.button
          onClick={onReset}
          className="px-8 py-3 bg-gradient-to-r from-rose-400 to-rose-500 text-white font-bold rounded-full hover:shadow-lg transition-all text-lg"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Go Back Home
        </motion.button>
      </motion.div>
    </motion.div>
  )
}
