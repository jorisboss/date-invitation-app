import { motion } from 'framer-motion'
import { useState } from 'react'
import toast from 'react-hot-toast'
import { insertDateResponse } from '../../lib/supabase'

interface SummaryScreenProps {
  activity: string
  date: Date
  time: string
  onSuccess: () => void
}

export const SummaryScreen = ({
  activity,
  date,
  time,
  onSuccess,
}: SummaryScreenProps) => {
  const [isLoading, setIsLoading] = useState(false)

  const formatDate = (d: Date) => {
    return d.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  const handleSubmit = async () => {
    setIsLoading(true)
    try {
      await insertDateResponse(activity, date, time)
      toast.success('Your date is confirmed!')
      onSuccess()
    } catch (error) {
      console.error('Error submitting date:', error)
      toast.error('Something went wrong. Please try again.')
      setIsLoading(false)
    }
  }

  return (
    <motion.div
      className="min-h-screen bg-gradient-romantic flex flex-col items-center justify-center p-4"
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
        <h1 className="text-5xl font-bold text-rose-600 mb-8">🎉 Perfect!</h1>

        <div className="space-y-6 mb-8">
          <motion.div
            className="bg-white/50 rounded-2xl p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <p className="text-sm text-gray-600 mb-2">Activity</p>
            <p className="text-2xl font-bold text-gray-800">{activity}</p>
          </motion.div>

          <motion.div
            className="bg-white/50 rounded-2xl p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <p className="text-sm text-gray-600 mb-2">Date</p>
            <p className="text-2xl font-bold text-gray-800">{formatDate(date)}</p>
          </motion.div>

          <motion.div
            className="bg-white/50 rounded-2xl p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <p className="text-sm text-gray-600 mb-2">Time</p>
            <p className="text-2xl font-bold text-gray-800">{time}</p>
          </motion.div>
        </div>

        <motion.button
          onClick={handleSubmit}
          disabled={isLoading}
          className="px-8 py-3 bg-gradient-to-r from-rose-400 to-rose-500 text-white font-bold rounded-full hover:shadow-lg transition-all text-lg disabled:opacity-50 disabled:cursor-not-allowed"
          whileHover={{ scale: isLoading ? 1 : 1.05 }}
          whileTap={{ scale: isLoading ? 1 : 0.95 }}
        >
          {isLoading ? 'Sending...' : 'Send my answer ❤️'}
        </motion.button>
      </motion.div>
    </motion.div>
  )
}
