import { useState } from 'react'
import { motion } from 'framer-motion'
import { todayKey, formatDate } from '../data/store'

export default function Journal({ journal, updateJournal }) {
  const today = todayKey()
  const [text, setText] = useState(journal[today] || '')
  const [saved, setSaved] = useState(false)
  const [selectedDay, setSelectedDay] = useState(today)

  const pastDays = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(); d.setDate(d.getDate() - i)
    return { key: d.toISOString().slice(0, 10), label: i === 0 ? 'Today' : d.toLocaleDateString('en-US', { weekday: 'short' }) }
  })

  const displayText = selectedDay === today ? text : (journal[selectedDay] || '')

  const handleSave = () => {
    updateJournal(text)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  // Count journal entries
  const totalEntries = Object.keys(journal).filter(k => journal[k]?.trim()).length

  return (
    <motion.div key="journal" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }} transition={{ duration: 0.2 }} className="px-4 pt-5">

      <div className="flex items-center justify-between mb-4">
        <h1 className="text-lg font-bold text-gradient-gold" style={{ fontFamily: "'Orbitron'" }}>
          Journal 📝
        </h1>
        <span className="text-[10px] px-2 py-1 rounded-full"
          style={{ background: 'rgba(245,197,24,0.1)', color: '#f5c518', fontFamily: "'Orbitron'" }}>
          {totalEntries} entries
        </span>
      </div>

      {/* Day Selector */}
      <div className="flex gap-1.5 mb-4 overflow-x-auto pb-1 -mx-1 px-1">
        {pastDays.map(d => (
          <button key={d.key} onClick={() => setSelectedDay(d.key)}
            className="flex-shrink-0 px-3 py-1.5 rounded-xl text-[10px] font-medium transition-all"
            style={{
              background: selectedDay === d.key ? 'rgba(245,197,24,0.1)' : 'rgba(255,255,255,0.02)',
              border: `1px solid ${selectedDay === d.key ? 'rgba(245,197,24,0.25)' : 'rgba(255,255,255,0.04)'}`,
              color: selectedDay === d.key ? '#f5c518' : '#4a4a6a',
            }}>
            {d.label}
          </button>
        ))}
      </div>

      {/* Journal Entry */}
      <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }} className="glass glass-gold p-4 mb-4">
        <p className="text-[10px] mb-2" style={{ color: '#6a6a8a', fontFamily: "'Space Grotesk'" }}>
          {formatDate(new Date(selectedDay + 'T12:00:00'))}
        </p>
        {selectedDay === today ? (
          <>
            <textarea value={text} onChange={e => setText(e.target.value)}
              placeholder="3 things I improved today... What I'm grateful for... Goals for tomorrow..."
              className="w-full h-36 resize-none text-[12px]" style={{ lineHeight: 1.7 }} />
            <div className="flex items-center gap-2 mt-3">
              <motion.button whileTap={{ scale: 0.95 }} onClick={handleSave}
                className="px-5 py-2 rounded-xl text-[10px] font-bold"
                style={{ fontFamily: "'Orbitron'", background: 'linear-gradient(135deg, #f5c518, #e8a317)',
                  color: '#08080f', boxShadow: '0 0 16px rgba(245,197,24,0.15)' }}>
                SAVE
              </motion.button>
              {saved && (
                <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className="text-[10px]" style={{ color: '#06d6a0' }}>✓ Saved!</motion.span>
              )}
            </div>
          </>
        ) : (
          <p className="text-[12px] leading-relaxed whitespace-pre-wrap"
            style={{ color: displayText ? '#a0a0c0' : '#4a4a6a', minHeight: 80 }}>
            {displayText || 'No entry for this day.'}
          </p>
        )}
      </motion.div>

      {/* Prompts */}
      <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }} className="glass glass-gold p-4 mb-4">
        <h3 className="text-[10px] font-bold mb-2" style={{ fontFamily: "'Orbitron'", color: '#f5c518' }}>
          💡 Ronaldo Mode Prompts
        </h3>
        {[
          'What 3 things did I improve today?',
          'Did I complete all habits? If not, why?',
          'What am I grateful for?',
          'How can I be 1% better tomorrow?',
          'Rate my discipline today (1-10)',
        ].map((p, i) => (
          <p key={i} className="text-[11px] py-0.5 cursor-pointer transition-opacity hover:opacity-70"
            style={{ color: '#6a6a8a' }}
            onClick={() => { if (selectedDay === today) setText(prev => prev + (prev ? '\n' : '') + p + ' ') }}>
            → {p}
          </p>
        ))}
      </motion.div>

      {/* Notification Settings */}
      <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }} className="glass glass-gold p-4 mb-4">
        <h3 className="text-[10px] font-bold mb-2" style={{ fontFamily: "'Orbitron'", color: '#d0d0e0' }}>
          ⏰ Reminders
        </h3>
        <div className="flex flex-col gap-1.5">
          {[
            { time: '6:00 AM', label: '🦇 Wake-up call', color: '#f5c518' },
            { time: '7:00 AM', label: '💪 Workout time', color: '#ff4757' },
            { time: '10:00 PM', label: '😴 Sleep alarm', color: '#a855f7' },
          ].map((r, i) => (
            <div key={i} className="flex items-center justify-between py-1.5 px-3 rounded-xl"
              style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.03)' }}>
              <span className="text-[11px]" style={{ color: '#a0a0c0' }}>{r.label}</span>
              <span className="text-[10px] font-bold" style={{ fontFamily: "'Orbitron'", color: r.color }}>{r.time}</span>
            </div>
          ))}
        </div>
        <button onClick={() => { if ('Notification' in window) Notification.requestPermission() }}
          className="mt-3 w-full py-2 rounded-xl text-[10px] font-bold transition-all"
          style={{ fontFamily: "'Orbitron'", background: 'rgba(245,197,24,0.08)',
            border: '1px solid rgba(245,197,24,0.15)', color: '#f5c518' }}>
          ENABLE NOTIFICATIONS
        </button>
      </motion.div>
    </motion.div>
  )
}
