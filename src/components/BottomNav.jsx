import { motion } from 'framer-motion'

const tabs = [
  { id: 'home',    icon: '🦇', label: 'Home' },
  { id: 'plan',    icon: '🔥', label: 'Plan' },
  { id: 'stats',   icon: '📊', label: 'Stats' },
  { id: 'mind',    icon: '🧘', label: 'Mind' },
  { id: 'journal', icon: '📝', label: 'Log' },
]

export default function BottomNav({ tab, setTab }) {
  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-50"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
      <div className="mx-3 mb-2 flex items-center justify-around py-2 px-1"
        style={{
          borderRadius: 22,
          background: 'rgba(8,8,15,0.92)',
          border: '1px solid rgba(245,197,24,0.08)',
          boxShadow: '0 -4px 30px rgba(245,197,24,0.05)',
          backdropFilter: 'blur(20px)',
        }}>
        {tabs.map(t => {
          const active = tab === t.id
          return (
            <button key={t.id} onClick={() => setTab(t.id)}
              className="relative flex flex-col items-center gap-0.5 py-1 px-3 transition-all duration-200"
              style={{ minWidth: 48 }}>
              <span className="text-lg transition-transform duration-200"
                style={{ transform: active ? 'scale(1.3) translateY(-2px)' : 'scale(1)' }}>
                {t.icon}
              </span>
              <span className="text-[9px] font-medium" style={{
                fontFamily: "'Space Grotesk'",
                color: active ? '#f5c518' : '#4a4a6a',
                letterSpacing: '0.5px',
              }}>
                {t.label}
              </span>
              {active && (
                <motion.div layoutId="nav-glow"
                  className="absolute -bottom-1 left-1/2 -translate-x-1/2"
                  style={{
                    width: 28, height: 3, borderRadius: 3,
                    background: '#f5c518',
                    boxShadow: '0 0 10px #f5c518, 0 0 20px rgba(245,197,24,0.3)',
                  }}
                  transition={{ type: 'spring', stiffness: 500, damping: 35 }} />
              )}
            </button>
          )
        })}
      </div>
    </nav>
  )
}
