import { motion } from 'framer-motion'
import { useState } from 'react'

interface TimePickerScreenProps {
  onSelectTime: (time: string) => void
}

const timeSlots = [
  '10:00 AM',
  '11:00 AM',
  '12:00 PM',
  '1:00 PM',
  '2:00 PM',
  '3:00 PM',
  '4:00 PM',
  '5:00 PM',
  '6:00 PM',
  '7:00 PM',
  '8:00 PM',
  '9:00 PM',
]

export const TimePickerScreen = ({ onSelectTime }: TimePickerScreenProps) => {
  const [selectedTime, setSelectedTime] = useState<string>('')

  const handleSelectTime = (time: string) => {
    setSelectedTime(time)
    setTimeout(() => onSelectTime(time), 300)
  }

  return (
    <motion.div
      className="min-h-screen bg-gradient-romantic flex flex-col items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <motion.div
        className="max-w-2xl w-full"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <h1 className="text-4xl md:text-5xl font-bold text-rose-600 mb-8 text-center">What time works best? ⏰</h1>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {timeSlots.map((time, index) => (
            <motion.button
              key={time}
              onClick={() => handleSelectTime(time)}
              className={`glass rounded-2xl p-4 font-bold text-lg transition-all ${
                selectedTime === time
                  ? 'ring-4 ring-rose-500 bg-white/90 text-rose-600'
                  : 'text-gray-700 hover:bg-white/90'
              }`}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: index * 0.05, duration: 0.6 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {time}
            </motion.button>
          ))}
        </div>
      </motion.div>
    </motion.div>
  )
}
