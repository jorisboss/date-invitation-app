import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { fetchAllResponses } from '../lib/supabase'
import { DateResponse } from '../types'
import toast from 'react-hot-toast'
import Papa from 'papaparse'
import { Link } from 'react-router-dom'

export const Admin = () => {
  const [responses, setResponses] = useState<DateResponse[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const loadResponses = async () => {
      try {
        setIsLoading(true)
        setError(null)
        const data = await fetchAllResponses()
        setResponses(data)
      } catch (err) {
        console.error('Error loading responses:', err)
        setError('Failed to load responses. Please try again.')
        toast.error('Failed to load responses')
      } finally {
        setIsLoading(false)
      }
    }

    loadResponses()
  }, [])

  const handleExportCSV = () => {
    if (responses.length === 0) {
      toast.error('No data to export')
      return
    }

    const csv = Papa.unparse([
      ['Activity', 'Date', 'Time', 'Submitted At'],
      ...responses.map((r) => [
        r.activity,
        r.selected_date,
        r.selected_time,
        new Date(r.created_at).toLocaleString(),
      ]),
    ])

    const blob = new Blob([csv], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `date-responses-${new Date().toISOString().split('T')[0]}.csv`
    document.body.appendChild(a)
    a.click()
    window.URL.revokeObjectURL(url)
    document.body.removeChild(a)
    toast.success('CSV exported successfully')
  }

  return (
    <motion.div
      className="min-h-screen bg-gradient-romantic p-4 md:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <motion.h1
            className="text-4xl md:text-5xl font-bold text-rose-600"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            Date Responses 💕
          </motion.h1>
          <Link
            to="/"
            className="px-4 py-2 bg-rose-500 text-white rounded-full hover:bg-rose-600 transition-colors"
          >
            Back Home
          </Link>
        </div>

        {isLoading && (
          <motion.div
            className="glass rounded-3xl p-8 text-center"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
          >
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-rose-500"></div>
            <p className="mt-4 text-gray-600">Loading responses...</p>
          </motion.div>
        )}

        {error && (
          <motion.div
            className="glass rounded-3xl p-8 bg-red-50 border-2 border-red-200"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
          >
            <p className="text-red-600 font-semibold">{error}</p>
          </motion.div>
        )}

        {!isLoading && !error && (
          <>
            <div className="flex gap-4 mb-8">
              <motion.button
                onClick={handleExportCSV}
                disabled={responses.length === 0}
                className="px-6 py-3 bg-gradient-to-r from-rose-400 to-rose-500 text-white font-bold rounded-full hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                📥 Export CSV
              </motion.button>
              <p className="text-gray-600 font-semibold self-center">
                Total responses: {responses.length}
              </p>
            </div>

            {responses.length === 0 ? (
              <motion.div
                className="glass rounded-3xl p-8 text-center"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
              >
                <p className="text-gray-600 text-lg">No responses yet. 😔</p>
              </motion.div>
            ) : (
              <motion.div
                className="glass rounded-3xl overflow-hidden"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-rose-100 border-b-2 border-rose-200">
                        <th className="px-6 py-4 text-left font-bold text-gray-800">Activity</th>
                        <th className="px-6 py-4 text-left font-bold text-gray-800">Date</th>
                        <th className="px-6 py-4 text-left font-bold text-gray-800">Time</th>
                        <th className="px-6 py-4 text-left font-bold text-gray-800">Submitted At</th>
                      </tr>
                    </thead>
                    <tbody>
                      {responses.map((response, index) => (
                        <motion.tr
                          key={response.id}
                          className="border-b border-rose-100 hover:bg-rose-50 transition-colors"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: index * 0.05 }}
                        >
                          <td className="px-6 py-4 font-semibold text-gray-800">
                            {response.activity}
                          </td>
                          <td className="px-6 py-4 text-gray-700">{response.selected_date}</td>
                          <td className="px-6 py-4 text-gray-700">{response.selected_time}</td>
                          <td className="px-6 py-4 text-gray-600 text-sm">
                            {new Date(response.created_at).toLocaleString()}
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}
          </>
        )}
      </div>
    </motion.div>
  )
}
