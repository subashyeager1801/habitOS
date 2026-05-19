import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, CartesianGrid } from 'recharts'
import { getWeeklyStats, getOverallBestStreak, getStreak, getYearHeatmapData, getWeeklyScore } from '../data/store'
import { getDayNumber } from '../data/constants'
import { useState } from 'react'

const HEATMAP_COLORS = [
  'rgba(245,197,24,0.04)', 'rgba(245,197,24,0.2)',
  'rgba(245,197,24,0.4)', 'rgba(245,197,24,0.65)', 'rgba(245,197,24,0.9)',
]

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div className="glass px-3 py-2 text-[10px]" style={{ border: '1px solid rgba(245,197,24,0.2)', borderRadius: 10 }}>
      <p className="font-medium" style={{ color: '#d0d0e0' }}>{label}</p>
      <p style={{ color: '#f5c518' }}>{payload[0].value}%</p>
    </div>
  )
}

export default function Analytics({ habits, completions, startDate }) {
  const weeklyStats = useMemo(() => getWeeklyStats(habits, completions), [habits, completions])
  const bestStreak = useMemo(() => getOverallBestStreak(habits, completions), [habits, completions])
  const weeklyScore = getWeeklyScore(habits, completions)
  const dayNum = getDayNumber(startDate)
  const [tip, setTip] = useState(null)

  const heatmapData = useMemo(() => getYearHeatmapData(habits, completions), [habits, completions])
  const weeks = useMemo(() => {
    const r = []; let w = []
    heatmapData.forEach(d => { w.push(d); if (w.length === 7) { r.push(w); w = [] } })
    if (w.length) r.push(w)
    return r
  }, [heatmapData])
  const totalCompletions = useMemo(() => heatmapData.reduce((s, d) => s + d.count, 0), [heatmapData])
  const activeDays = useMemo(() => heatmapData.filter(d => d.count > 0).length, [heatmapData])

  const topHabits = useMemo(() =>
    habits.map(h => ({ ...h, streak: getStreak(h.id, completions) }))
      .sort((a, b) => b.streak - a.streak).slice(0, 3),
    [habits, completions])

  return (
    <motion.div key="stats" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }} transition={{ duration: 0.2 }} className="px-4 pt-5">

      <h1 className="text-lg font-bold text-gradient-gold mb-4" style={{ fontFamily: "'Orbitron'" }}>
        Analytics 📊
      </h1>

      {/* Stats Row */}
      <div className="grid grid-cols-4 gap-2 mb-4">
        {[
          { label: 'Day', value: dayNum, color: '#f5c518', icon: '📅' },
          { label: 'Score', value: `${weeklyScore}`, color: '#06d6a0', icon: '💯' },
          { label: 'Best', value: `${bestStreak}d`, color: '#ff4757', icon: '🔥' },
          { label: 'Active', value: activeDays, color: '#00d4ff', icon: '⚡' },
        ].map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }} className="glass glass-gold p-2.5 text-center">
            <span className="text-base block">{s.icon}</span>
            <p className="text-sm font-bold" style={{ fontFamily: "'Orbitron'", color: s.color }}>{s.value}</p>
            <p className="text-[8px]" style={{ color: '#4a4a6a' }}>{s.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Weekly Bar Chart */}
      <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
        className="glass glass-gold p-3.5 mb-4">
        <h3 className="text-[10px] font-bold mb-2" style={{ fontFamily: "'Orbitron'", color: '#d0d0e0' }}>
          Weekly Completion
        </h3>
        <ResponsiveContainer width="100%" height={130}>
          <BarChart data={weeklyStats} barCategoryGap="20%">
            <XAxis dataKey="day" tick={{ fill: '#4a4a6a', fontSize: 9 }} axisLine={false} tickLine={false} />
            <YAxis hide domain={[0, 100]} />
            <Tooltip content={<CustomTooltip />} cursor={false} />
            <Bar dataKey="pct" fill="#f5c518" radius={[5, 5, 0, 0]} maxBarSize={24} />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Trend Line */}
      <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
        className="glass glass-gold p-3.5 mb-4">
        <h3 className="text-[10px] font-bold mb-2" style={{ fontFamily: "'Orbitron'", color: '#d0d0e0' }}>
          Progress Trend
        </h3>
        <ResponsiveContainer width="100%" height={110}>
          <LineChart data={weeklyStats}>
            <CartesianGrid stroke="rgba(245,197,24,0.04)" strokeDasharray="3 3" />
            <XAxis dataKey="day" tick={{ fill: '#4a4a6a', fontSize: 9 }} axisLine={false} tickLine={false} />
            <YAxis hide domain={[0, 100]} />
            <Tooltip content={<CustomTooltip />} cursor={false} />
            <Line type="monotone" dataKey="pct" stroke="#06d6a0" strokeWidth={2}
              dot={{ fill: '#06d6a0', r: 3 }} activeDot={{ r: 5, fill: '#06d6a0' }} />
          </LineChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Heatmap */}
      <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
        className="glass glass-gold p-3.5 mb-4 overflow-x-auto">
        <h3 className="text-[10px] font-bold mb-2" style={{ fontFamily: "'Orbitron'", color: '#d0d0e0' }}>
          Year Heatmap — {totalCompletions} completions
        </h3>
        <div className="flex gap-[2px]">
          {weeks.map((week, wi) => (
            <div key={wi} className="flex flex-col gap-[2px]">
              {week.map((day, di) => (
                <div key={`${wi}-${di}`} className="heatmap-cell cursor-pointer"
                  style={{ width: 9, height: 9, background: HEATMAP_COLORS[day.level],
                    border: '1px solid rgba(245,197,24,0.04)' }}
                  onClick={() => setTip(tip?.date === day.date ? null : day)} />
              ))}
            </div>
          ))}
        </div>
        {tip && (
          <p className="text-[10px] mt-2" style={{ color: '#f5c518' }}>
            {tip.date}: <span style={{ color: tip.count > 0 ? '#06d6a0' : '#4a4a6a' }}>{tip.count}/{tip.total}</span>
          </p>
        )}
        <div className="flex items-center gap-1 mt-2 justify-end">
          <span className="text-[8px]" style={{ color: '#4a4a6a' }}>Less</span>
          {HEATMAP_COLORS.map((c, i) => (
            <div key={i} style={{ width: 9, height: 9, background: c, borderRadius: 2 }} />
          ))}
          <span className="text-[8px]" style={{ color: '#4a4a6a' }}>More</span>
        </div>
      </motion.div>

      {/* Top Performers */}
      {topHabits.length > 0 && (
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="glass glass-gold p-3.5 mb-4">
          <h3 className="text-[10px] font-bold mb-2" style={{ fontFamily: "'Orbitron'", color: '#d0d0e0' }}>
            Top Performers 🏆
          </h3>
          {topHabits.map((h, i) => (
            <div key={h.id} className="flex items-center gap-2 py-1.5">
              <span className="text-sm">{['🥇','🥈','🥉'][i]}</span>
              <span className="text-sm">{h.emoji}</span>
              <span className="flex-1 text-[11px] truncate" style={{ color: '#a0a0c0' }}>{h.name}</span>
              <span className="text-[10px] font-bold" style={{ fontFamily: "'Orbitron'", color: '#f5c518' }}>{h.streak}🔥</span>
            </div>
          ))}
        </motion.div>
      )}

      {/* Best Streak Badge */}
      {bestStreak >= 7 && (
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.35 }}
          className="glass p-4 mb-4 text-center"
          style={{ border: '1px solid rgba(245,197,24,0.2)', boxShadow: '0 0 30px rgba(245,197,24,0.08)' }}>
          <span className="text-3xl block mb-1">🏅</span>
          <p className="text-sm font-bold text-gradient-gold" style={{ fontFamily: "'Orbitron'" }}>
            {bestStreak}-Day Streak Master
          </p>
          <p className="text-[9px] mt-1" style={{ color: '#6a6a8a' }}>Your longest streak</p>
        </motion.div>
      )}
    </motion.div>
  )
}
