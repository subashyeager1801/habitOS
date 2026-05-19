// ===== RONALDO QUOTES =====
export const RONALDO_QUOTES = [
  { text: "I'm not a perfectionist, but I like to feel that things are done well.", author: "Cristiano Ronaldo" },
  { text: "Your love makes me strong. Your hate makes me unstoppable.", author: "Cristiano Ronaldo" },
  { text: "I don't have to show anything to anyone. There is nothing to prove.", author: "Cristiano Ronaldo" },
  { text: "I am living a dream I never want to wake up from.", author: "Cristiano Ronaldo" },
  { text: "Talent without working hard is nothing.", author: "Cristiano Ronaldo" },
  { text: "I see myself as the best footballer in the world. If you don't believe you're the best, then you'll never achieve all that you're capable of.", author: "Cristiano Ronaldo" },
  { text: "There are people who are going to say 'he's finished', but I know who I am, I know what I do.", author: "Cristiano Ronaldo" },
  { text: "Dreams are not what you see in your sleep. Dreams are things which do not let you sleep.", author: "Cristiano Ronaldo" },
  { text: "I feel an endless need to learn, to improve, to evolve.", author: "Cristiano Ronaldo" },
  { text: "Hard work is the secret. Believe in yourself.", author: "Cristiano Ronaldo" },
  { text: "If we can't help everyone, at least let's not hurt anyone.", author: "Cristiano Ronaldo" },
  { text: "We don't want to tell our dreams. We want to show them.", author: "Cristiano Ronaldo" },
  { text: "I'm always trying to be the best version of myself.", author: "Cristiano Ronaldo" },
  { text: "Dedication, hard work, and a strong mindset. That's the formula.", author: "Cristiano Ronaldo" },
  { text: "Believe in yourself. Even when no one else does.", author: "Cristiano Ronaldo" },
  { text: "The key is to train and keep improving.", author: "Cristiano Ronaldo" },
  { text: "Without struggle, there is no progress.", author: "Cristiano Ronaldo" },
  { text: "Pressure is what makes diamonds.", author: "Cristiano Ronaldo" },
  { text: "I'm not going to change who I am. I'm going to keep being myself.", author: "Cristiano Ronaldo" },
  { text: "Success is no accident. It's hard work, perseverance, learning, studying, sacrifice.", author: "Pelé" },
  { text: "You have power over your mind, not outside events. Realize this, and you will find strength.", author: "Marcus Aurelius" },
  { text: "The body achieves what the mind believes.", author: "Napoleon Hill" },
  { text: "Discipline is choosing between what you want now and what you want most.", author: "Abraham Lincoln" },
  { text: "It's not about being the best. It's about being better than you were yesterday.", author: "Batman" },
  { text: "Why do we fall? So we can learn to pick ourselves up.", author: "Batman" },
  { text: "The night is darkest just before the dawn.", author: "Harvey Dent" },
  { text: "It's not who I am underneath, but what I do that defines me.", author: "Batman" },
  { text: "A hero can be anyone, even a man doing something as simple as putting a coat around a young boy's shoulders.", author: "Batman" },
  { text: "You either die a hero, or live long enough to see yourself become the villain.", author: "Harvey Dent" },
  { text: "I won't give up. Not now. Not ever.", author: "Batman" },
]

// ===== MILESTONES =====
export const MILESTONES = [
  { day: 7,  title: "Foundation Set", desc: "Body getting used to routine", icon: "💪", color: "#00d4ff" },
  { day: 15, title: "Posture Shift", desc: "Visible posture improvement", icon: "🧍", color: "#06d6a0" },
  { day: 21, title: "Habit Locked", desc: "Meditation becomes natural (21-day rule)", icon: "🧘", color: "#a855f7" },
  { day: 30, title: "Transformation", desc: "Face clearer, muscles forming, confidence up", icon: "⚡", color: "#f5c518" },
  { day: 45, title: "Others Notice", desc: "People start noticing your changes", icon: "👀", color: "#ff6b9d" },
  { day: 60, title: "RONALDO MODE", desc: "RONALDO MODE UNLOCKED", icon: "👑", color: "#f5c518" },
]

// ===== CATEGORIES =====
export const CATEGORIES = [
  { id: "workout",    label: "Home Workout",  icon: "💪", color: "#ff4757" },
  { id: "diet",       label: "Free Diet",     icon: "🍽️", color: "#06d6a0" },
  { id: "face",       label: "Face Care",     icon: "🧴", color: "#00d4ff" },
  { id: "hair",       label: "Hair Care",     icon: "💇", color: "#a855f7" },
  { id: "sleep",      label: "Recovery",      icon: "😴", color: "#f5c518" },
  { id: "mindset",    label: "Discipline",    icon: "🧠", color: "#ff6b9d" },
  { id: "meditation", label: "Meditation",    icon: "🧘", color: "#38bdf8" },
]

// ===== WORKOUT HABITS BY WEEK PHASE =====
export const WORKOUT_PHASES = {
  foundation: { weeks: "1-2", label: "Foundation", habits: [
    { name: "50 Push-ups (4×12)", emoji: "💪" },
    { name: "60 Squats (3×20)", emoji: "🦵" },
    { name: "30 Lunges each leg", emoji: "🏃" },
    { name: "40 Crunches", emoji: "🔥" },
    { name: "1 min Plank ×3 sets", emoji: "🧱" },
    { name: "100 Jumping Jacks warm-up", emoji: "⭐" },
  ]},
  intensity: { weeks: "3-4", label: "Intensity Up", habits: [
    { name: "80 Push-ups (4 sets)", emoji: "💪" },
    { name: "100 Squats", emoji: "🦵" },
    { name: "Diamond push-ups 30 reps", emoji: "💎" },
    { name: "Leg raises 40 reps", emoji: "🦿" },
    { name: "2 min Plank", emoji: "🧱" },
    { name: "Wall sit 60 seconds", emoji: "🧊" },
  ]},
  power: { weeks: "5-6", label: "Power Phase", habits: [
    { name: "100 Push-ups", emoji: "💪" },
    { name: "120 Squats", emoji: "🦵" },
    { name: "Pike push-ups 30 reps", emoji: "🔺" },
    { name: "Burpees 25 reps", emoji: "💥" },
    { name: "3 min Plank", emoji: "🧱" },
    { name: "Jump squats 40 reps", emoji: "🚀" },
  ]},
  ronaldo: { weeks: "7-8", label: "Ronaldo Mode", habits: [
    { name: "150 Push-ups (wide+diamond+close)", emoji: "👑" },
    { name: "150 Squats + 50 jump squats", emoji: "🦵" },
    { name: "Mountain climbers 60 sec", emoji: "⛰️" },
    { name: "Full body circuit ×4 rounds", emoji: "🔄" },
    { name: "Explosive burpees 30 reps", emoji: "💥" },
    { name: "Core circuit: plank+crunches+leg raises", emoji: "🔥" },
  ]},
}

// ===== ALL DEFAULT HABITS (PRE-LOADED) =====
export function getDefaultHabits() {
  const id = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6)
  return [
    // DIET
    { id: id(), name: "Drink 3L water", emoji: "💧", category: "diet", frequency: "daily" },
    { id: id(), name: "Home-cooked food only", emoji: "🏠", category: "diet", frequency: "daily" },
    { id: id(), name: "No sugar in tea/coffee", emoji: "🚫", category: "diet", frequency: "daily" },
    { id: id(), name: "Chew 20 times per bite", emoji: "🍽️", category: "diet", frequency: "daily" },
    { id: id(), name: "Last meal before 8 PM", emoji: "🕗", category: "diet", frequency: "daily" },
    { id: id(), name: "Warm water on empty stomach", emoji: "☀️", category: "diet", frequency: "daily" },
    { id: id(), name: "No oily snacks after 6 PM", emoji: "🥗", category: "diet", frequency: "daily" },
    // FACE CARE
    { id: id(), name: "Cold water face wash", emoji: "💦", category: "face", frequency: "daily" },
    { id: id(), name: "Ice cube face massage 2 min", emoji: "🧊", category: "face", frequency: "daily" },
    { id: id(), name: "Honey mask (if available)", emoji: "🍯", category: "face", frequency: "daily" },
    { id: id(), name: "Besan paste night wash", emoji: "🌙", category: "face", frequency: "daily" },
    { id: id(), name: "Coconut oil night moisturizer", emoji: "🥥", category: "face", frequency: "daily" },
    { id: id(), name: "Turmeric+besan face pack", emoji: "✨", category: "face", frequency: "weekly" },
    // HAIR CARE
    { id: id(), name: "Scalp massage 5 min", emoji: "💆", category: "hair", frequency: "daily" },
    { id: id(), name: "Comb after shower only", emoji: "💇", category: "hair", frequency: "daily" },
    { id: id(), name: "No heat styling", emoji: "🚫", category: "hair", frequency: "daily" },
    { id: id(), name: "Sunday coconut oil massage", emoji: "🥥", category: "hair", frequency: "weekly" },
    // SLEEP & RECOVERY
    { id: id(), name: "Sleep by 10:30 PM", emoji: "🌙", category: "sleep", frequency: "daily" },
    { id: id(), name: "Wake up by 6:00 AM", emoji: "⏰", category: "sleep", frequency: "daily" },
    { id: id(), name: "8 hours sleep", emoji: "😴", category: "sleep", frequency: "daily" },
    { id: id(), name: "10 min walk after dinner", emoji: "🚶", category: "sleep", frequency: "daily" },
    { id: id(), name: "5 min stretch before bed", emoji: "🧘", category: "sleep", frequency: "daily" },
    { id: id(), name: "No phone 30 min before bed", emoji: "📵", category: "sleep", frequency: "daily" },
    // DISCIPLINE
    { id: id(), name: "Cold shower morning", emoji: "🥶", category: "mindset", frequency: "daily" },
    { id: id(), name: "Mirror affirmations 5 min", emoji: "🪞", category: "mindset", frequency: "daily" },
    { id: id(), name: "Journal 3 improvements", emoji: "📝", category: "mindset", frequency: "daily" },
    { id: id(), name: "No social media before workout", emoji: "📵", category: "mindset", frequency: "daily" },
    { id: id(), name: "1 motivational content", emoji: "🎯", category: "mindset", frequency: "daily" },
    // MEDITATION
    { id: id(), name: "Morning meditation", emoji: "🧘", category: "meditation", frequency: "daily" },
    { id: id(), name: "Box breathing 5 min", emoji: "🌬️", category: "meditation", frequency: "daily" },
    { id: id(), name: "Visualize best self 2 min", emoji: "👁️", category: "meditation", frequency: "daily" },
    { id: id(), name: "Legs up wall 5 min (night)", emoji: "🦵", category: "meditation", frequency: "daily" },
    { id: id(), name: "Gratitude journal 3 things", emoji: "🙏", category: "meditation", frequency: "daily" },
    { id: id(), name: "Digital detox 30+30 min", emoji: "📴", category: "meditation", frequency: "daily" },
  ]
}

// ===== GET CURRENT WORKOUT PHASE =====
export function getCurrentPhase(startDate) {
  if (!startDate) return WORKOUT_PHASES.foundation
  const start = new Date(startDate)
  const now = new Date()
  const daysDiff = Math.floor((now - start) / (1000 * 60 * 60 * 24))
  if (daysDiff < 14) return WORKOUT_PHASES.foundation
  if (daysDiff < 28) return WORKOUT_PHASES.intensity
  if (daysDiff < 42) return WORKOUT_PHASES.power
  return WORKOUT_PHASES.ronaldo
}

export function getDayNumber(startDate) {
  if (!startDate) return 1
  const start = new Date(startDate)
  const now = new Date()
  return Math.min(60, Math.max(1, Math.floor((now - start) / (1000 * 60 * 60 * 24)) + 1))
}

// ===== MEDITATION PHASES =====
export const MEDITATION_PHASES = {
  beginner: { weeks: "1-2", label: "Beginner", duration: "10 min", steps: [
    "Sit cross-legged, close eyes",
    "Box Breathing: Inhale 4 → Hold 4 → Exhale 4 (5 min)",
    "Observe thoughts without reacting (5 min)",
  ]},
  deeper: { weeks: "3-4", label: "Deeper Focus", duration: "10 min", steps: [
    "4-7-8 Breathing: Inhale 4 → Hold 7 → Exhale 8",
    "Visualize your best version (2 min)",
    "Repeat: 'I am calm. I am focused. I am improving.'",
    "30 seconds of complete silence",
  ]},
  control: { weeks: "5-6", label: "Mind Control", duration: "15 min", steps: [
    "Box breathing (5 min)",
    "Body scan: feel each part toe to head (5 min)",
    "Visualize Day 60 version of yourself (5 min)",
  ]},
  ronaldo: { weeks: "7-8", label: "Ronaldo Focus Mode", duration: "20 min", steps: [
    "Deep breathing (5 min)",
    "One goal, one vision — hold it (10 min)",
    "Gratitude: 3 things you're grateful for (5 min)",
    "Write one intention for the day",
  ]},
}

// ===== MIND CHECK-IN =====
export const MIND_METRICS = [
  { id: "stress", label: "Stress Level", icon: "😤", invertColor: true },
  { id: "focus", label: "Focus Quality", icon: "🎯", invertColor: false },
  { id: "sleep_quality", label: "Sleep Quality", icon: "😴", invertColor: false },
  { id: "mood", label: "Overall Mood", icon: "😊", invertColor: false },
]
