import { useState, useEffect, useCallback } from 'react'
import { AnimatePresence } from 'framer-motion'
import Home from './pages/Home'
import Plan from './pages/Plan'
import Analytics from './pages/Analytics'
import Mind from './pages/Mind'
import Journal from './pages/Journal'
import BottomNav from './components/BottomNav'
import { loadData, saveData, todayKey, scheduleNotifications } from './data/store'

export default function App() {
  const [data, setData] = useState(loadData)
  const [tab, setTab] = useState('home')

  useEffect(() => { saveData(data) }, [data])

  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission()
    }
    scheduleNotifications(data.habits)
  }, [])

  const toggleHabit = useCallback((habitId) => {
    setData(prev => {
      const key = todayKey()
      const dc = { ...(prev.completions[key] || {}) }
      dc[habitId] = !dc[habitId]
      return { ...prev, completions: { ...prev.completions, [key]: dc } }
    })
  }, [])

  const updateJournal = useCallback((text) => {
    setData(prev => ({ ...prev, journal: { ...prev.journal, [todayKey()]: text } }))
  }, [])

  const updateMindCheckin = useCallback((weekKey, metrics) => {
    setData(prev => ({ ...prev, mindCheckins: { ...prev.mindCheckins, [weekKey]: metrics } }))
  }, [])

  const renderTab = () => {
    const props = { habits: data.habits, completions: data.completions, startDate: data.startDate }
    switch (tab) {
      case 'home': return <Home {...props} toggleHabit={toggleHabit} />
      case 'plan': return <Plan {...props} />
      case 'stats': return <Analytics {...props} />
      case 'mind': return <Mind {...props} mindCheckins={data.mindCheckins} updateMindCheckin={updateMindCheckin} />
      case 'journal': return <Journal journal={data.journal} updateJournal={updateJournal} />
      default: return <Home {...props} toggleHabit={toggleHabit} />
    }
  }

  return (
    <div className="relative min-h-screen max-w-[430px] mx-auto overflow-hidden" style={{ background: '#08080f' }}>
      <div className="grid-overlay" />
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />
      <img src="/batman.png" alt="" className="bat-signal-bg" style={{ objectFit: 'contain' }} />
      <main className="relative z-10 pb-24 min-h-screen">
        <AnimatePresence mode="wait">{renderTab()}</AnimatePresence>
      </main>
      <BottomNav tab={tab} setTab={setTab} />
    </div>
  )
}
