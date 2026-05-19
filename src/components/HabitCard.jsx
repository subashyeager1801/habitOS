import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import confetti from 'canvas-confetti'
import ProgressRing from './ProgressRing'
import { getStreak } from '../data/store'
import { CATEGORIES } from '../data/constants'

export default function HabitCard({ habit, isCompleted, onToggle, completions }) {
  const [showParticles, setShowParticles] = useState(false)
  const cardRef = useRef(null)
  const streak = getStreak(habit.id, completions)
  const cat = CATEGORIES.find(c => c.id === habit.category) || CATEGORIES[0]
  const isMilestone = streak > 0 && streak % 7 === 0

  const handleToggle = () => {
    if (!isCompleted && cardRef.current) {
      setShowParticles(true)
      setTimeout(() => setShowParticles(false), 700)
      const rect = cardRef.current.getBoundingClientRect()
      confetti({
        particleCount: 25, spread: 45,
        origin: { x: (rect.left + rect.width/2) / window.innerWidth, y: (rect.top + rect.height/2) / window.innerHeight },
        colors: ['#f5c518', '#ff4757', '#06d6a0', '#00d4ff'],
        ticks: 40, gravity: 1.2, scalar: 0.7,
        shapes: ['circle'], disableForReducedMotion: true,
      })
    }
    onToggle(habit.id)
  }

  const particles = Array.from({ length: 10 }, (_, i) => {
    const angle = (i / 10) * Math.PI * 2
    return { id: i, x: Math.cos(angle) * 25 + Math.random() * 10, y: Math.sin(angle) * 25 + Math.random() * 10,
      color: ['#f5c518', '#06d6a0', '#ff4757', '#00d4ff'][i % 4] }
  })

  return (
    <motion.div ref={cardRef} layout
      initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
      className={`glass glass-gold relative overflow-hidden p-3.5 cursor-pointer select-none ${isMilestone ? 'milestone-glow' : ''}`}
      onClick={handleToggle}>

      {/* Category color bar */}
      <div className="absolute top-0 left-0 w-[3px] h-full" style={{ background: cat.color, borderRadius: '16px 0 0 16px' }} />

      <div className="flex items-center gap-3">
        {/* Ring + Emoji */}
        <div className="relative flex-shrink-0">
          <ProgressRing radius={22} stroke={3} progress={isCompleted ? 100 : 0}
            color={isCompleted ? '#06d6a0' : cat.color} />
          <span className="absolute inset-0 flex items-center justify-center text-sm">{habit.emoji}</span>
          {showParticles && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              {particles.map(p => (
                <div key={p.id} className="particle" style={{ '--px': `${p.x}px`, '--py': `${p.y}px`, background: p.color }} />
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <h3 className="text-[13px] font-semibold truncate" style={{
            fontFamily: "'Space Grotesk'",
            color: isCompleted ? '#06d6a0' : '#d0d0e0',
            textDecoration: isCompleted ? 'line-through' : 'none',
            opacity: isCompleted ? 0.6 : 1,
          }}>{habit.name}</h3>
          <span className="cat-badge" style={{ background: cat.color + '15', color: cat.color }}>
            {cat.icon} {cat.label}
          </span>
        </div>

        {/* Streak */}
        {streak > 0 && (
          <div className="flex flex-col items-center flex-shrink-0 mr-1">
            <span className={`text-base ${streak >= 7 ? 'flame-anim' : ''}`}>🔥</span>
            <span className="text-[10px] font-bold" style={{
              fontFamily: "'Orbitron'", color: streak >= 7 ? '#f5c518' : '#f5c51880',
            }}>{streak}</span>
          </div>
        )}

        {/* Check */}
        <motion.div className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center"
          style={{
            background: isCompleted ? '#06d6a0' : 'rgba(255,255,255,0.03)',
            border: isCompleted ? 'none' : '2px solid rgba(255,255,255,0.08)',
            boxShadow: isCompleted ? '0 0 12px rgba(6,214,160,0.3)' : 'none',
          }}
          animate={{ scale: isCompleted ? [1, 1.2, 1] : 1 }}>
          {isCompleted && (
            <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 600, damping: 15 }}
              className="text-xs font-bold" style={{ color: '#08080f' }}>✓</motion.span>
          )}
        </motion.div>
      </div>
    </motion.div>
  )
}
