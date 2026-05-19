import { getDefaultHabits } from './constants'

const STORAGE_KEY = 'habitos_ronaldo_v2'

const defaultData = () => ({
  habits: getDefaultHabits(),
  completions: {},
  journal: {},
  mindCheckins: {},
  notificationTime: "06:00",
  startDate: new Date().toISOString().slice(0, 10),
  createdAt: new Date().toISOString(),
})

export function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaultData()
    const d = JSON.parse(raw)
    if (!d.habits || d.habits.length === 0) return defaultData()
    return d
  } catch { return defaultData() }
}

export function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

export function todayKey() {
  return new Date().toISOString().slice(0, 10)
}

export function formatDate(date) {
  return date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })
}

export function getStreak(habitId, completions) {
  let streak = 0
  const d = new Date()
  while (true) {
    const key = d.toISOString().slice(0, 10)
    if (completions[key]?.[habitId]) { streak++; d.setDate(d.getDate() - 1) }
    else break
  }
  return streak
}

export function getWeeklyStats(habits, completions) {
  const stats = []
  const today = new Date()
  for (let i = 6; i >= 0; i--) {
    const d = new Date(today); d.setDate(d.getDate() - i)
    const key = d.toISOString().slice(0, 10)
    const dc = completions[key] || {}
    const total = habits.length
    const done = habits.filter(h => dc[h.id]).length
    stats.push({
      day: d.toLocaleDateString('en-US', { weekday: 'short' }),
      date: key, done, total,
      pct: total > 0 ? Math.round((done / total) * 100) : 0,
    })
  }
  return stats
}

export function getBestStreak(habitId, completions) {
  const dates = Object.keys(completions).filter(k => completions[k]?.[habitId]).sort()
  if (dates.length === 0) return 0
  let best = 1, cur = 1
  for (let i = 1; i < dates.length; i++) {
    const diff = Math.round((new Date(dates[i]) - new Date(dates[i-1])) / 864e5)
    if (diff === 1) { cur++; best = Math.max(best, cur) } else cur = 1
  }
  return Math.max(best, cur)
}

export function getOverallBestStreak(habits, completions) {
  return habits.reduce((b, h) => Math.max(b, getBestStreak(h.id, completions)), 0)
}

export function getYearHeatmapData(habits, completions) {
  const data = []; const today = new Date()
  for (let i = 363; i >= 0; i--) {
    const d = new Date(today); d.setDate(d.getDate() - i)
    const key = d.toISOString().slice(0, 10)
    const dc = completions[key] || {}
    const total = habits.length
    const done = habits.filter(h => dc[h.id]).length
    data.push({ date: key, count: done, total, level: total > 0 ? Math.min(4, Math.ceil((done / total) * 4)) : 0, dayOfWeek: d.getDay() })
  }
  return data
}

export function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7)
}

export function getWeeklyScore(habits, completions) {
  const today = new Date()
  let totalPossible = 0, totalDone = 0
  for (let i = 6; i >= 0; i--) {
    const d = new Date(today); d.setDate(d.getDate() - i)
    const key = d.toISOString().slice(0, 10)
    const dc = completions[key] || {}
    totalPossible += habits.length
    totalDone += habits.filter(h => dc[h.id]).length
  }
  return totalPossible > 0 ? Math.round((totalDone / totalPossible) * 100) : 0
}

export function scheduleNotifications(habits) {
  if (!('Notification' in window) || Notification.permission !== 'granted') return
  const times = [
    { h: 6, m: 0, msg: "🦇 Wake up, Dark Knight! Time to rise." },
    { h: 7, m: 0, msg: "💪 Workout time! Ronaldo Mode activated." },
    { h: 22, m: 0, msg: "😴 Sleep alarm! Recovery is power." },
  ]
  const now = new Date()
  times.forEach(t => {
    const target = new Date(now); target.setHours(t.h, t.m, 0, 0)
    if (target <= now) target.setDate(target.getDate() + 1)
    setTimeout(() => {
      new Notification('HabitOS 🦇', { body: t.msg, icon: '/batman.png' })
    }, target - now)
  })
}
