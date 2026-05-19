import { useMemo } from 'react'
import { motion } from 'framer-motion'
import HabitCard from '../components/HabitCard'
import ProgressRing from '../components/ProgressRing'
import { todayKey, formatDate, getWeeklyScore } from '../data/store'
import { RONALDO_QUOTES, CATEGORIES, MILESTONES, getDayNumber } from '../data/constants'

export default function Home({ habits, completions, toggleHabit, startDate }) {
  const today = todayKey()
  const dc = completions[today] || {}
  const dayNum = getDayNumber(startDate)
  const quote = useMemo(() => {
    const doy = Math.floor((new Date() - new Date(new Date().getFullYear(), 0, 0)) / 864e5)
    return RONALDO_QUOTES[doy % RONALDO_QUOTES.length]
  }, [])

  const completedCount = habits.filter(h => dc[h.id]).length
  const pct = habits.length > 0 ? Math.round((completedCount / habits.length) * 100) : 0
  const weeklyScore = getWeeklyScore(habits, completions)
  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good Morning' : hour < 17 ? 'Good Afternoon' : 'Good Evening'

  // Next milestone
  const nextMilestone = MILESTONES.find(m => m.day > dayNum) || MILESTONES[MILESTONES.length - 1]
  const currentMilestone = [...MILESTONES].reverse().find(m => m.day <= dayNum)

  // Filter today's category
  const [activeFilter, setActiveFilter] = useMemo(() => [null, () => {}], [])
  const filteredHabits = habits

  return (
    <motion.div key="home" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }} transition={{ duration: 0.2 }} className="px-4 pt-5">

      {/* Batman Hero Banner */}
      <div className="hero-overlay rounded-2xl mb-4 relative" style={{ height: 160 }}>
        <img src="/batman.png" alt="Dark Knight" className="w-full h-full object-cover rounded-2xl"
          style={{ filter: 'brightness(0.6)' }} />
        <div className="absolute inset-0 z-10 flex flex-col justify-end p-4" style={{ background: 'linear-gradient(180deg, transparent 20%, rgba(8,8,15,0.95) 100%)', borderRadius: 16 }}>
          <p className="text-[10px] mb-0.5" style={{ color: '#f5c51880', fontFamily: "'Space Grotesk'" }}>
            {formatDate(new Date())}
          </p>
          <h1 className="text-lg font-bold text-gradient-gold" style={{ fontFamily: "'Orbitron'" }}>
            {greeting}, Dark Knight
          </h1>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-[10px] px-2 py-0.5 rounded-full font-bold"
              style={{ background: 'rgba(245,197,24,0.15)', color: '#f5c518', fontFamily: "'Orbitron'" }}>
              DAY {dayNum}/60
            </span>
            {currentMilestone && (
              <span className="text-[10px]" style={{ color: currentMilestone.color }}>
                {currentMilestone.icon} {currentMilestone.title}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Quote Card */}
      <motion.div className="glass glass-gold p-3.5 mb-4" whileHover={{ scale: 1.01 }}>
        <p className="text-[11px] italic leading-relaxed" style={{ color: '#a0a0c0' }}>
          "{quote.text}"
        </p>
        <p className="text-[10px] mt-1 font-semibold" style={{ color: '#f5c518' }}>
          — {quote.author}
        </p>
      </motion.div>

      {/* Progress Row */}
      <div className="grid grid-cols-3 gap-2.5 mb-4">
        <div className="glass glass-gold p-3 text-center">
          <div className="relative mx-auto" style={{ width: 44, height: 44 }}>
            <ProgressRing radius={22} stroke={3} progress={pct} color="#f5c518" />
            <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold"
              style={{ fontFamily: "'Orbitron'", color: '#f5c518' }}>{pct}%</span>
          </div>
          <p className="text-[9px] mt-1" style={{ color: '#6a6a8a' }}>Today</p>
        </div>
        <div className="glass glass-gold p-3 text-center">
          <p className="text-xl font-bold" style={{ fontFamily: "'Orbitron'", color: '#06d6a0' }}>
            {completedCount}<span className="text-[10px]" style={{ color: '#6a6a8a' }}>/{habits.length}</span>
          </p>
          <p className="text-[9px] mt-1" style={{ color: '#6a6a8a' }}>Habits Done</p>
        </div>
        <div className="glass glass-gold p-3 text-center">
          <p className="text-xl font-bold" style={{ fontFamily: "'Orbitron'", color: '#00d4ff' }}>
            {weeklyScore}
          </p>
          <p className="text-[9px] mt-1" style={{ color: '#6a6a8a' }}>Week Score</p>
        </div>
      </div>

      {/* Milestone Progress Bar */}
      <div className="glass glass-gold p-3 mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] font-bold" style={{ fontFamily: "'Orbitron'", color: '#f5c518' }}>
            Next: {nextMilestone.icon} {nextMilestone.title}
          </span>
          <span className="text-[10px]" style={{ color: '#6a6a8a' }}>Day {nextMilestone.day}</span>
        </div>
        <div className="w-full h-2 rounded-full overflow-hidden" style={{ background: 'rgba(245,197,24,0.08)' }}>
          <motion.div className="h-full rounded-full" style={{ background: 'linear-gradient(90deg, #f5c518, #e8a317)' }}
            initial={{ width: 0 }} animate={{ width: `${Math.min(100, (dayNum / nextMilestone.day) * 100)}%` }}
            transition={{ duration: 1, ease: 'easeOut' }} />
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex gap-1.5 mb-3 overflow-x-auto pb-1 -mx-1 px-1">
        {CATEGORIES.map(c => (
          <button key={c.id} className="flex-shrink-0 px-2.5 py-1 rounded-xl text-[10px] font-medium transition-all"
            style={{ background: c.color + '12', border: `1px solid ${c.color}20`, color: c.color }}>
            {c.icon}
          </button>
        ))}
      </div>

      {/* Habit Cards */}
      <h2 className="text-xs font-bold mb-2.5" style={{ fontFamily: "'Orbitron'", color: '#d0d0e0' }}>
        Today's Missions
      </h2>
      <div className="flex flex-col gap-2 pb-4">
        {filteredHabits.map(h => (
          <HabitCard key={h.id} habit={h} isCompleted={!!dc[h.id]}
            onToggle={toggleHabit} completions={completions} />
        ))}
      </div>
    </motion.div>
  )
}
