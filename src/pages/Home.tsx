import { useState } from 'react'
import {
  InvitationScreen,
  ActivityScreen,
  DatePickerScreen,
  TimePickerScreen,
  SummaryScreen,
  SuccessScreen,
} from '../components'
import { FloatingHearts } from '../components/FloatingHearts'
import { Toaster } from 'react-hot-toast'
import { ScreenType, FormData } from '../types'

export const Home = () => {
  const [screen, setScreen] = useState<ScreenType>('invitation')
  const [formData, setFormData] = useState<FormData>({
    activity: null,
    date: null,
    time: null,
  })

  const handleYes = () => {
    setScreen('activity')
  }

  const handleSelectActivity = (activity: string) => {
    setFormData((prev) => ({ ...prev, activity }))
    setScreen('date-picker')
  }

  const handleSelectDate = (date: Date) => {
    setFormData((prev) => ({ ...prev, date }))
    setScreen('time-picker')
  }

  const handleSelectTime = (time: string) => {
    setFormData((prev) => ({ ...prev, time }))
    setScreen('summary')
  }

  const handleSuccess = () => {
    setScreen('success')
  }

  const handleReset = () => {
    setFormData({ activity: null, date: null, time: null })
    setScreen('invitation')
  }

  return (
    <>
      <FloatingHearts />
      <Toaster position="top-center" />
      {screen === 'invitation' && <InvitationScreen onYes={handleYes} />}
      {screen === 'activity' && <ActivityScreen onSelectActivity={handleSelectActivity} />}
      {screen === 'date-picker' && <DatePickerScreen onSelectDate={handleSelectDate} />}
      {screen === 'time-picker' && <TimePickerScreen onSelectTime={handleSelectTime} />}
      {screen === 'summary' && (
        <SummaryScreen
          activity={formData.activity!}
          date={formData.date!}
          time={formData.time!}
          onSuccess={handleSuccess}
        />
      )}
      {screen === 'success' && <SuccessScreen onReset={handleReset} />}
    </>
  )
}
