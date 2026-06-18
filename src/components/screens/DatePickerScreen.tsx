import { motion } from 'framer-motion'
import { useState } from 'react'

interface DatePickerScreenProps {
  onSelectDate: (date: Date) => void
}

export const DatePickerScreen = ({ onSelectDate }: DatePickerScreenProps) => {
  const [selectedDate, setSelectedDate] = useState<string>('')

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const date = e.target.value
    setSelectedDate(date)
  }

  const handleContinue = () => {
    if (selectedDate) {
      const date = new Date(selectedDate)
      onSelectDate(date)
    }
  }

  const minDate = new Date().toISOString().split('T')[0]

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
        <h1 className="text-4xl md:text-5xl font-bold text-rose-600 mb-8">When are you available? 📅</h1>

        <div className="mb-8">
          <input
            type="date"
            min={minDate}
            value={selectedDate}
            onChange={handleDateChange}
            className="w-full px-4 py-3 rounded-lg border-2 border-rose-300 focus:border-rose-500 focus:outline-none text-lg"
          />
        </div>

        <motion.button
          onClick={handleContinue}
          disabled={!selectedDate}
          className={`px-8 py-3 rounded-full font-bold text-lg transition-all ${
            selectedDate
              ? 'bg-gradient-to-r from-rose-400 to-rose-500 text-white hover:shadow-lg'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
          whileHover={selectedDate ? { scale: 1.05 } : {}}
          whileTap={selectedDate ? { scale: 0.95 } : {}}
        >
          Continue ❤️
        </motion.button>
      </motion.div>
    </motion.div>
  )
}
