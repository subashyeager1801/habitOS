import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { MEDITATION_PHASES, MIND_METRICS, getCurrentPhase, getDayNumber } from '../data/constants'

function getWeekKey() {
  const d = new Date()
  const start = new Date(d.getFullYear(), 0, 1)
  const weekNum = Math.ceil(((d - start) / 864e5 + start.getDay() + 1) / 7)
  return `${d.getFullYear()}-W${weekNum}`
}

export default function Mind({ startDate, mindCheckins, updateMindCheckin }) {
  const dayNum = getDayNumber(startDate)
  const weekKey = getWeekKey()
  const checkin = mindCheckins[weekKey] || {}
  const [ratings, setRatings] = useState(checkin)

  const phaseKey = dayNum <= 14 ? 'beginner' : dayNum <= 28 ? 'deeper' : dayNum <= 42 ? 'control' : 'ronaldo'
  const phase = MEDITATION_PHASES[phaseKey]

  const handleRate = (metric, val) => {
    const updated = { ...ratings, [metric]: val }
    setRatings(updated)
    updateMindCheckin(weekKey, updated)
  }

  // History
  const pastCheckins = useMemo(() => {
    return Object.entries(mindCheckins).sort((a, b) => b[0].localeCompare(a[0])).slice(0, 4)
  }, [mindCheckins])

  return (
    <motion.div key="mind" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }} transition={{ duration: 0.2 }} className="px-4 pt-5">

      {/* Buddha Hero */}
      <div className="hero-overlay rounded-2xl mb-4 relative" style={{ height: 160 }}>
        <img src="/buddha.png" alt="Meditation" className="w-full h-full object-cover rounded-2xl"
          style={{ filter: 'brightness(0.5) saturate(0.8)' }} />
        <div className="absolute inset-0 z-10 flex flex-col justify-end p-4"
          style={{ background: 'radial-gradient(ellipse at center, transparent 20%, rgba(8,8,15,0.95) 100%)', borderRadius: 16 }}>
          <h1 className="text-lg font-bold text-gradient-cyan" style={{ fontFamily: "'Orbitron'" }}>
            Mind Protocol 🧘
          </h1>
          <p className="text-[10px] mt-1" style={{ color: '#6a6a8a' }}>
            Monk Mode + Ronaldo Focus = Unstoppable
          </p>
        </div>
      </div>

      {/* Current Meditation Phase */}
      <div className="glass glass-gold p-4 mb-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-[10px] font-bold" style={{ fontFamily: "'Orbitron'", color: '#38bdf8' }}>
            🌬️ Today's Session — {phase.label}
          </h3>
          <span className="text-[10px] px-2 py-0.5 rounded-full"
            style={{ background: 'rgba(56,189,248,0.1)', color: '#38bdf8', fontFamily: "'Orbitron'" }}>
            {phase.duration}
          </span>
        </div>
        {phase.steps.map((step, i) => (
          <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.08 }}
            className="flex items-start gap-2 py-1.5">
            <span className="text-[10px] w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
              style={{ background: 'rgba(56,189,248,0.1)', color: '#38bdf8', fontFamily: "'Orbitron'" }}>
              {i + 1}
            </span>
            <p className="text-[11px] leading-relaxed" style={{ color: '#a0a0c0' }}>{step}</p>
          </motion.div>
        ))}
      </div>

      {/* Night Wind-Down */}
      <div className="glass p-4 mb-4" style={{ border: '1px solid rgba(168,85,247,0.1)' }}>
        <h3 className="text-[10px] font-bold mb-2" style={{ fontFamily: "'Orbitron'", color: '#a855f7' }}>
          🌙 Night Wind-Down
        </h3>
        {['Legs up wall — 5 min (best stress killer)', 'Progressive muscle relaxation (toe → head)',
          'Slow breathing: In 5 → Out 5', 'What went well today?', 'Sleep: only present moment'].map((s, i) => (
          <p key={i} className="text-[11px] py-0.5" style={{ color: '#8a8aaa' }}>→ {s}</p>
        ))}
      </div>

      {/* Anger Control Quick Card */}
      <div className="glass p-4 mb-4" style={{ border: '1px solid rgba(255,71,87,0.1)' }}>
        <h3 className="text-[10px] font-bold mb-2" style={{ fontFamily: "'Orbitron'", color: '#ff4757' }}>
          😤 Instant Anger Reset
        </h3>
        <div className="flex items-center gap-3 justify-center py-2">
          {[{ label: 'Breathe In', dur: '5s', icon: '🌬️' }, { label: 'Hold', dur: '3s', icon: '⏸️' },
            { label: 'Exhale', dur: '7s', icon: '💨' }].map((step, i) => (
            <div key={i} className="text-center">
              <span className="text-lg block">{step.icon}</span>
              <p className="text-[10px] font-bold" style={{ color: '#ff4757', fontFamily: "'Orbitron'" }}>{step.dur}</p>
              <p className="text-[8px]" style={{ color: '#6a6a8a' }}>{step.label}</p>
            </div>
          ))}
        </div>
        <p className="text-[10px] text-center mt-1" style={{ color: '#6a6a8a' }}>
          Repeat ×3 — Never react in first 10 seconds
        </p>
      </div>

      {/* Weekly Mind Check-In */}
      <div className="glass glass-gold p-4 mb-4">
        <h3 className="text-[10px] font-bold mb-3" style={{ fontFamily: "'Orbitron'", color: '#f5c518' }}>
          🧠 Weekly Mind Check-In
        </h3>
        <p className="text-[9px] mb-3" style={{ color: '#6a6a8a' }}>{weekKey}</p>
        {MIND_METRICS.map(m => (
          <div key={m.id} className="mb-3">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[11px]" style={{ color: '#a0a0c0' }}>{m.icon} {m.label}</span>
              <span className="text-[10px] font-bold" style={{
                fontFamily: "'Orbitron'",
                color: ratings[m.id] ? (m.invertColor
                  ? (ratings[m.id] <= 3 ? '#06d6a0' : ratings[m.id] >= 7 ? '#ff4757' : '#f5c518')
                  : (ratings[m.id] >= 7 ? '#06d6a0' : ratings[m.id] <= 3 ? '#ff4757' : '#f5c518')) : '#4a4a6a',
              }}>{ratings[m.id] || '—'}/10</span>
            </div>
            <div className="flex gap-1">
              {[1,2,3,4,5,6,7,8,9,10].map(v => (
                <button key={v} onClick={() => handleRate(m.id, v)}
                  className="flex-1 h-5 rounded transition-all"
                  style={{
                    background: v <= (ratings[m.id] || 0)
                      ? (m.invertColor
                        ? (v <= 3 ? '#06d6a0' : v <= 6 ? '#f5c518' : '#ff4757')
                        : (v <= 3 ? '#ff4757' : v <= 6 ? '#f5c518' : '#06d6a0'))
                      : 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.04)',
                    opacity: v <= (ratings[m.id] || 0) ? 1 : 0.5,
                  }} />
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Mind Milestones */}
      <div className="glass glass-gold p-4 mb-4">
        <h3 className="text-[10px] font-bold mb-2" style={{ fontFamily: "'Orbitron'", color: '#38bdf8' }}>
          🧘 Mind Milestones
        </h3>
        {[
          { day: 7, text: 'Less morning grogginess, clearer thoughts' },
          { day: 14, text: 'Anxiety reducing, better focus' },
          { day: 21, text: 'Meditation becomes natural (21-day rule ✅)' },
          { day: 30, text: 'Noticeable emotional control' },
          { day: 45, text: 'Deep sleep every night, sharp focus' },
          { day: 60, text: 'MONK MODE + RONALDO MODE = UNSTOPPABLE 🧘🔥👑' },
        ].map((m, i) => (
          <div key={i} className="flex items-center gap-2 py-1">
            <span className="w-4 h-4 rounded-full flex items-center justify-center text-[8px] flex-shrink-0"
              style={{
                background: dayNum >= m.day ? '#06d6a020' : 'rgba(255,255,255,0.03)',
                color: dayNum >= m.day ? '#06d6a0' : '#4a4a6a',
                border: `1px solid ${dayNum >= m.day ? '#06d6a030' : 'rgba(255,255,255,0.04)'}`,
              }}>
              {dayNum >= m.day ? '✓' : m.day}
            </span>
            <p className="text-[10px]" style={{ color: dayNum >= m.day ? '#06d6a0' : '#6a6a8a' }}>{m.text}</p>
          </div>
        ))}
      </div>

      {/* Calm Sounds */}
      <div className="glass p-4 mb-4" style={{ border: '1px solid rgba(56,189,248,0.08)' }}>
        <h3 className="text-[10px] font-bold mb-2" style={{ fontFamily: "'Orbitron'", color: '#38bdf8' }}>
          🎵 Mind Calm Sounds (YouTube)
        </h3>
        {['432 Hz Deep Focus Music', 'Binaural Beats Concentration', 'Rain sounds for sleep',
          '10 min guided morning meditation'].map((s, i) => (
          <p key={i} className="text-[10px] py-0.5" style={{ color: '#8a8aaa' }}>🎧 {s}</p>
        ))}
      </div>
    </motion.div>
  )
}
