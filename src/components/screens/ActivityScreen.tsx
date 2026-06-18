import { motion } from 'framer-motion'
import { useState } from 'react'

const activities = [
  { id: 1, emoji: '☕', name: 'Coffee Date', label: 'Coffee Date' },
  { id: 2, emoji: '🍷', name: 'Wine Bar', label: 'Wine Bar' },
  { id: 3, emoji: '🍕', name: 'Pizza Night', label: 'Pizza Night' },
  { id: 4, emoji: '🎬', name: 'Cinema', label: 'Cinema' },
  { id: 5, emoji: '🌳', name: 'Park Walk', label: 'Park Walk' },
  { id: 6, emoji: '🍣', name: 'Sushi Restaurant', label: 'Sushi Restaurant' },
]

interface ActivityScreenProps {
  onSelectActivity: (activity: string) => void
}

export const ActivityScreen = ({ onSelectActivity }: ActivityScreenProps) => {
  const [selected, setSelected] = useState<string | null>(null)

  const handleSelect = (activity: string) => {
    setSelected(activity)
    setTimeout(() => onSelectActivity(activity), 300)
  }

  return (
    <motion.div
      className="min-h-screen bg-gradient-romantic flex flex-col items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <motion.h1
        className="text-4xl md:text-5xl font-bold text-rose-600 mb-12 text-center"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        Choose our first date ✨
      </motion.h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl w-full">
        {activities.map((activity, index) => (
          <motion.button
            key={activity.id}
            onClick={() => handleSelect(activity.name)}
            className={`glass rounded-2xl p-6 text-center transition-all ${
              selected === activity.name
                ? 'ring-4 ring-rose-500 bg-white/90'
                : 'hover:bg-white/90'
            }`}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="text-5xl mb-3">{activity.emoji}</div>
            <div className="text-xl font-bold text-gray-800">{activity.label}</div>
          </motion.button>
        ))}
      </div>
    </motion.div>
  )
}
