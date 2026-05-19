import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { WORKOUT_PHASES, MEDITATION_PHASES, MILESTONES, CATEGORIES, getCurrentPhase, getDayNumber } from '../data/constants'

function PhaseCard({ phase, phaseKey, color }) {
  const [open, setOpen] = useState(false)
  return (
    <motion.div className="glass glass-gold mb-3 overflow-hidden" layout>
      <button onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-3.5 text-left">
        <div>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full mr-2"
            style={{ background: color + '20', color, fontFamily: "'Orbitron'" }}>
            Week {phase.weeks}
          </span>
          <span className="text-xs font-semibold" style={{ color: '#d0d0e0' }}>{phase.label}</span>
        </div>
        <motion.span animate={{ rotate: open ? 180 : 0 }} className="text-xs" style={{ color: '#6a6a8a' }}>
          ▼
        </motion.span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden">
            <div className="px-3.5 pb-3.5 flex flex-col gap-1.5">
              {(phase.habits || phase.steps || []).map((item, i) => (
                <div key={i} className="flex items-center gap-2 px-3 py-2 rounded-xl"
                  style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.03)' }}>
                  <span className="text-sm">{item.emoji || '•'}</span>
                  <span className="text-xs" style={{ color: '#a0a0c0' }}>{item.name || item}</span>
                </div>
              ))}
              {phase.duration && (
                <p className="text-[10px] mt-1" style={{ color: '#6a6a8a' }}>⏱️ Duration: {phase.duration}</p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function Plan({ startDate }) {
  const dayNum = getDayNumber(startDate)
  const currentPhase = getCurrentPhase(startDate)
  const [section, setSection] = useState('workout')

  const sections = [
    { id: 'workout', label: '💪 Workout', color: '#ff4757' },
    { id: 'meditation', label: '🧘 Meditation', color: '#38bdf8' },
    { id: 'milestones', label: '🏆 Milestones', color: '#f5c518' },
  ]

  return (
    <motion.div key="plan" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }} transition={{ duration: 0.2 }} className="px-4 pt-5">

      {/* Ronaldo Hero */}
      <div className="hero-overlay rounded-2xl mb-4 relative" style={{ height: 180 }}>
        <img src="/ronaldo.png" alt="Ronaldo Mode" className="w-full h-full object-cover rounded-2xl"
          style={{ filter: 'brightness(0.7) contrast(1.1)' }} />
        <div className="absolute inset-0 z-10 flex flex-col justify-end p-4"
          style={{ background: 'linear-gradient(180deg, transparent 10%, rgba(8,8,15,0.95) 100%)', borderRadius: 16 }}>
          <h1 className="text-lg font-bold text-gradient-gold" style={{ fontFamily: "'Orbitron'" }}>
            60-Day Ronaldo Mode 🔥
          </h1>
          <p className="text-[10px] mt-1" style={{ color: '#a0a0c0' }}>
            No gym. No money. No excuses. Only results.
          </p>
          <div className="flex items-center gap-2 mt-2">
            <span className="text-[10px] px-2 py-0.5 rounded-full font-bold"
              style={{ background: 'rgba(255,71,87,0.2)', color: '#ff4757', fontFamily: "'Orbitron'" }}>
              {currentPhase.label.toUpperCase()}
            </span>
            <span className="text-[10px]" style={{ color: '#f5c518' }}>
              Day {dayNum}/60
            </span>
          </div>
        </div>
      </div>

      {/* Section Tabs */}
      <div className="flex gap-2 mb-4">
        {sections.map(s => (
          <button key={s.id} onClick={() => setSection(s.id)}
            className="flex-1 py-2 rounded-xl text-[10px] font-bold transition-all"
            style={{
              fontFamily: "'Orbitron'",
              background: section === s.id ? s.color + '18' : 'rgba(255,255,255,0.02)',
              border: `1px solid ${section === s.id ? s.color + '40' : 'rgba(255,255,255,0.04)'}`,
              color: section === s.id ? s.color : '#6a6a8a',
            }}>
            {s.label}
          </button>
        ))}
      </div>

      {/* Workout Phases */}
      {section === 'workout' && (
        <div>
          {Object.entries(WORKOUT_PHASES).map(([key, phase]) => (
            <PhaseCard key={key} phase={phase} phaseKey={key} color="#ff4757" />
          ))}
        </div>
      )}

      {/* Meditation Phases */}
      {section === 'meditation' && (
        <div>
          {/* Buddha Image */}
          <div className="hero-overlay rounded-2xl mb-4 relative" style={{ height: 140 }}>
            <img src="/buddha.png" alt="Meditation" className="w-full h-full object-cover rounded-2xl"
              style={{ filter: 'brightness(0.6)' }} />
            <div className="absolute inset-0 z-10 flex items-center justify-center"
              style={{ background: 'radial-gradient(circle, transparent 30%, rgba(8,8,15,0.9) 100%)', borderRadius: 16 }}>
              <p className="text-sm font-bold text-gradient-cyan" style={{ fontFamily: "'Orbitron'" }}>
                🧘 Inner Peace Protocol
              </p>
            </div>
          </div>

          {Object.entries(MEDITATION_PHASES).map(([key, phase]) => (
            <PhaseCard key={key} phase={phase} phaseKey={key} color="#38bdf8" />
          ))}

          {/* Night Wind-Down */}
          <div className="glass glass-gold p-4 mb-3">
            <h3 className="text-xs font-bold mb-2" style={{ fontFamily: "'Orbitron'", color: '#a855f7' }}>
              🌙 Night Wind-Down Ritual
            </h3>
            {['Legs up wall 5 min — kills stress', 'Progressive muscle relaxation', 'Slow breathing: In 5 → Out 5',
              'Reflect: What went well? What to improve?', 'Sleep with only present moment'].map((s, i) => (
              <p key={i} className="text-[11px] py-1" style={{ color: '#a0a0c0' }}>→ {s}</p>
            ))}
          </div>

          {/* Anger Control */}
          <div className="glass p-4 mb-3" style={{ border: '1px solid rgba(255,71,87,0.15)' }}>
            <h3 className="text-xs font-bold mb-2" style={{ fontFamily: "'Orbitron'", color: '#ff4757' }}>
              😤 Anger & Stress Control
            </h3>
            {['Stop → Deep breath in (5 sec)', 'Hold 3 sec', 'Exhale slowly (7 sec)',
              'Repeat 3 times', 'Walk away 2 min if needed', 'Never react in first 10 sec'].map((s, i) => (
              <p key={i} className="text-[11px] py-1" style={{ color: '#a0a0c0' }}>→ {s}</p>
            ))}
          </div>
        </div>
      )}

      {/* Milestones */}
      {section === 'milestones' && (
        <div className="flex flex-col gap-3 pb-4">
          {MILESTONES.map((m, i) => {
            const reached = dayNum >= m.day
            return (
              <motion.div key={m.day}
                initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                className={`glass p-4 ${reached ? 'milestone-glow' : ''}`}
                style={{ border: `1px solid ${reached ? m.color + '40' : 'rgba(255,255,255,0.04)'}`,
                  boxShadow: reached ? `0 0 20px ${m.color}15` : 'none' }}>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{m.icon}</span>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="text-xs font-bold" style={{
                        fontFamily: "'Orbitron'", color: reached ? m.color : '#6a6a8a',
                      }}>{m.title}</h3>
                      <span className="text-[9px] px-1.5 py-0.5 rounded-full"
                        style={{ background: reached ? '#06d6a020' : 'rgba(255,255,255,0.03)',
                          color: reached ? '#06d6a0' : '#4a4a6a' }}>
                        {reached ? '✓ UNLOCKED' : `Day ${m.day}`}
                      </span>
                    </div>
                    <p className="text-[10px] mt-0.5" style={{ color: '#6a6a8a' }}>{m.desc}</p>
                  </div>
                </div>
                {/* Progress to this milestone */}
                <div className="mt-2 h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.04)' }}>
                  <div className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${Math.min(100, (dayNum / m.day) * 100)}%`,
                      background: reached ? m.color : m.color + '60' }} />
                </div>
              </motion.div>
            )
          })}
        </div>
      )}
    </motion.div>
  )
}
