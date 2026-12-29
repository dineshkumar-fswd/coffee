import { useEffect, useId, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'

const SNACK_KINDS = ['croissant', 'donut', 'cookie', 'cupcake', 'waffle', 'pretzel']

const CRUMB_OFFSETS = [
  { x: -38, y: -32, r: -140, size: 7, color: '#d1843b' },
  { x: 34, y: -36, r: 120, size: 6, color: '#f5c67e' },
  { x: -44, y: 12, r: -95, size: 5.5, color: '#7a3e15' },
  { x: 42, y: 18, r: 155, size: 6.5, color: '#e8ac6c' },
  { x: -18, y: 38, r: -110, size: 5, color: '#f4d5b3' },
  { x: 20, y: 40, r: 130, size: 6, color: '#b87339' },
  { x: 0, y: -44, r: 80, size: 5, color: '#fff3db' },
]

function pickRandomThree(prevIds = []) {
  const pool = [...SNACK_KINDS].sort(() => Math.random() - 0.5)
  const chosen = pool.filter((id) => !prevIds.includes(id)).slice(0, 3)
  while (chosen.length < 3) {
    const next = pool.find((id) => !chosen.includes(id))
    if (!next) break
    chosen.push(next)
  }

  return chosen.map((id, index) => {
    const baseLeft = 8 + index * 28 + Math.random() * 14
    const baseTop = 20 + Math.random() * 48
    const dx1 = (Math.random() - 0.5) * 32
    const dx2 = (Math.random() - 0.5) * 36
    const dy1 = (Math.random() - 0.5) * 20
    const dy2 = (Math.random() - 0.5) * 22
    const rot1 = (Math.random() - 0.5) * 20
    const rot2 = (Math.random() - 0.5) * 20

    return {
      key: `${id}-${Date.now()}-${index}`,
      id,
      left: `${Math.min(84, Math.max(6, baseLeft)).toFixed(1)}vw`,
      top: `${Math.min(72, Math.max(20, baseTop)).toFixed(1)}vh`,
      eyeDelay: `${(-Math.random() * 3.5).toFixed(2)}s`,
      path: {
        x: ['0vw', `${dx1.toFixed(1)}vw`, `${dx2.toFixed(1)}vw`, `${(dx1 * 0.4).toFixed(1)}vw`],
        y: ['0vh', `${dy1.toFixed(1)}vh`, `${dy2.toFixed(1)}vh`, `${(dy1 * 0.3).toFixed(1)}vh`],
        rotate: [0, rot1, rot2, rot1 * 0.5],
      },
    }
  })
}

function RealisticSnackBody({ kind, uid }) {
  switch (kind) {
    case 'croissant':
      return (
        <g>
          <path
            d="M27 66c-10-16 2-36 16-34 5-12 20-12 25-1 14-3 23 11 19 25 11 5 6 19-6 19H40c-8 0-12-3-13-9Z"
            fill={`url(#${uid}-pastry)`}
          />
          <path
            d="M44 35c-3 12-1 24 6 35m20-36c-5 13-4 25 2 36"
            fill="none"
            stroke="#8a4719"
            strokeOpacity="0.45"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <ellipse cx="52" cy="40" rx="12" ry="5" transform="rotate(-12 52 40)" fill="#fff2d6" opacity="0.38" />
        </g>
      )
    case 'donut':
      return (
        <g>
          <circle cx="60" cy="54" r="28" fill={`url(#${uid}-dough)`} />
          <path
            d="M34 48c5-14 16-22 26-22 14 0 25 10 27 23-6 4-11 0-17 4-5 3-11-2-17 2-6 3-13-2-19-7Z"
            fill={`url(#${uid}-choc)`}
          />
          <ellipse cx="51" cy="34" rx="10" ry="3.5" transform="rotate(-16 51 34)" fill="#ffffff" opacity="0.32" />
          <circle cx="60" cy="54" r="9.5" fill="#f5e9da" />
          <path d="M45 37l4 3m16-7l3 4m10 8l4 2" stroke="#f7d59c" strokeWidth="2.6" strokeLinecap="round" />
        </g>
      )
    case 'cookie':
      return (
        <g>
          <path
            d="M33 44c5-15 23-24 38-16 15 7 21 24 14 39-8 15-28 21-43 11-15-10-15-22-9-34Z"
            fill={`url(#${uid}-cookie)`}
          />
          <ellipse cx="50" cy="36" rx="10" ry="4" transform="rotate(-20 50 36)" fill="#fce3bd" opacity="0.28" />
          <circle cx="44" cy="40" r="3.6" fill="#2a1207" />
          <circle cx="74" cy="39" r="3.8" fill="#2a1207" />
          <circle cx="78" cy="63" r="3.4" fill="#2a1207" />
          <circle cx="45" cy="68" r="3.7" fill="#2a1207" />
        </g>
      )
    case 'cupcake':
      return (
        <g>
          <path d="M41 56h38l-5 24H46l-5-24Z" fill={`url(#${uid}-wrapper)`} />
          <path d="M51 56l2 24m14-24l-2 24" stroke="#6f391b" strokeOpacity="0.35" strokeWidth="1.8" />
          <path
            d="M36 56c-2-11 8-19 16-20 2-9 12-14 19-9 8 2 14 11 12 20 5 3 4 9-2 9H36Z"
            fill={`url(#${uid}-frosting)`}
          />
          <circle cx="60" cy="23" r="5.2" fill={`url(#${uid}-cherry)`} />
          <circle cx="58.5" cy="21.5" r="1.4" fill="#ffffff" opacity="0.7" />
        </g>
      )
    case 'waffle':
      return (
        <g>
          <rect x="33" y="29" width="54" height="50" rx="13" fill={`url(#${uid}-pastry)`} />
          <path d="M45 33v42M60 33v42M75 33v42M37 44h46M37 59h46" stroke="#8f4b1a" strokeWidth="2.5" opacity="0.55" />
          <ellipse cx="47" cy="36" rx="8" ry="3" fill="#fff3db" opacity="0.32" />
        </g>
      )
    default:
      return (
        <g>
          <path
            d="M38 66c-9-9-7-28 7-33 10-4 17 5 15 16 0-11 6-20 16-16 14 5 16 24 7 33-8 8-17 11-23 11s-15-3-22-11Z"
            fill="none"
            stroke={`url(#${uid}-pastry)`}
            strokeWidth="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M38 66c-9-9-7-28 7-33 10-4 17 5 15 16 0-11 6-20 16-16 14 5 16 24 7 33-8 8-17 11-23 11s-15-3-22-11Z"
            fill="none"
            stroke="#fff3db"
            strokeWidth="2.2"
            strokeDasharray="2 9"
            strokeLinecap="round"
            opacity="0.7"
          />
        </g>
      )
  }
}

function RealisticFlyingSnack({ snack, reduceMotion }) {
  const uid = useId().replace(/:/g, '')
  const [broken, setBroken] = useState(false)
  const [gone, setGone] = useState(false)

  const handleSplash = () => {
    if (broken || gone) return
    setBroken(true)
    window.setTimeout(() => setGone(true), 520)
  }

  if (gone) return null

  return (
    <motion.div
      style={{ left: snack.left, top: snack.top }}
      initial={reduceMotion ? { opacity: 0.4 } : { opacity: 0, scale: 0.7 }}
      animate={
        reduceMotion
          ? { opacity: 0.4, scale: 1 }
          : broken
            ? { opacity: 1, scale: 1.05 }
            : {
                opacity: [0, 0.78, 0.78, 0],
                scale: [0.75, 1, 1.03, 0.8],
                ...snack.path,
              }
      }
      exit={{ opacity: 0, scale: 0.65 }}
      transition={broken ? { duration: 0.2 } : { duration: 8.5, ease: 'easeInOut' }}
      onClick={handleSplash}
      className="pointer-events-auto absolute w-12 cursor-pointer select-none sm:w-14"
    >
      {broken ? (
        <div className="relative flex h-12 w-12 items-center justify-center sm:h-14 sm:w-14">
          {CRUMB_OFFSETS.map((crumb, idx) => (
            <motion.span
              key={idx}
              initial={{ x: 0, y: 0, scale: 1, opacity: 1, rotate: 0 }}
              animate={{ x: crumb.x, y: crumb.y, scale: 0.2, opacity: 0, rotate: crumb.r }}
              transition={{ duration: 0.48, ease: 'easeOut' }}
              style={{ width: crumb.size, height: crumb.size, backgroundColor: crumb.color }}
              className="absolute rounded-full shadow-sm"
            />
          ))}
        </div>
      ) : (
        <svg viewBox="0 0 120 120" className="h-full w-full overflow-visible drop-shadow-[0_10px_14px_rgba(24,11,5,0.28)]">
          <defs>
            <radialGradient id={`${uid}-pastry`} cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#f5c67e" />
              <stop offset="48%" stopColor="#d1843b" />
              <stop offset="100%" stopColor="#7a3e15" />
            </radialGradient>
            <radialGradient id={`${uid}-dough`} cx="38%" cy="32%" r="68%">
              <stop offset="0%" stopColor="#f0bc75" />
              <stop offset="55%" stopColor="#c97d3b" />
              <stop offset="100%" stopColor="#7a4119" />
            </radialGradient>
            <radialGradient id={`${uid}-choc`} cx="35%" cy="25%" r="70%">
              <stop offset="0%" stopColor="#6f3a1f" />
              <stop offset="55%" stopColor="#3e1c0c" />
              <stop offset="100%" stopColor="#1e0b04" />
            </radialGradient>
            <radialGradient id={`${uid}-cookie`} cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#e8ac6c" />
              <stop offset="55%" stopColor="#b87339" />
              <stop offset="100%" stopColor="#6e3a16" />
            </radialGradient>
            <linearGradient id={`${uid}-wrapper`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#995b33" />
              <stop offset="38%" stopColor="#c98653" />
              <stop offset="100%" stopColor="#6b371b" />
            </linearGradient>
            <radialGradient id={`${uid}-frosting`} cx="38%" cy="28%" r="70%">
              <stop offset="0%" stopColor="#fff7ec" />
              <stop offset="60%" stopColor="#edd1b2" />
              <stop offset="100%" stopColor="#c49b74" />
            </radialGradient>
            <radialGradient id={`${uid}-cherry`} cx="35%" cy="30%" r="65%">
              <stop offset="0%" stopColor="#f28372" />
              <stop offset="60%" stopColor="#c93e2e" />
              <stop offset="100%" stopColor="#75170f" />
            </radialGradient>
            <linearGradient id={`${uid}-wing`} x1="0.2" y1="0" x2="0.8" y2="1">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
              <stop offset="65%" stopColor="#f6e9da" stopOpacity="0.82" />
              <stop offset="100%" stopColor="#d8bfa4" stopOpacity="0.72" />
            </linearGradient>
          </defs>

          {/* Soft Feathered Wings */}
          <g className={reduceMotion ? undefined : 'snack-wing-l'}>
            <path d="M34 45C16 22 3 26 7 44c3 11 17 14 27 9Z" fill={`url(#${uid}-wing)`} />
            <path d="M29 44c-9-7-15-7-16-2" fill="none" stroke="#c9aa89" strokeWidth="1.4" strokeLinecap="round" />
          </g>
          <g className={reduceMotion ? undefined : 'snack-wing-r'}>
            <path d="M86 45c18-23 31-19 27-1-3 11-17 14-27 9Z" fill={`url(#${uid}-wing)`} />
            <path d="M91 44c9-7 15-7 16-2" fill="none" stroke="#c9aa89" strokeWidth="1.4" strokeLinecap="round" />
          </g>

          {/* Little Legs & Sneakers */}
          <g className={reduceMotion ? undefined : 'snack-leg-a'}>
            <path d="M49 77l-4 17" stroke="#2c160c" strokeWidth="4.2" strokeLinecap="round" />
            <ellipse cx="43" cy="95" rx="6.2" ry="3.6" fill="#fffaf3" />
          </g>
          <g className={reduceMotion ? undefined : 'snack-leg-b'}>
            <path d="M71 77l4 17" stroke="#2c160c" strokeWidth="4.2" strokeLinecap="round" />
            <ellipse cx="77" cy="95" rx="6.2" ry="3.6" fill="#fffaf3" />
          </g>

          {/* Little Arms & White Gloves */}
          <g>
            <path d="M35 58c-8 2-13-2-16-7" fill="none" stroke="#2c160c" strokeWidth="3.8" strokeLinecap="round" />
            <circle cx="17" cy="49" r="4.6" fill="#fffaf3" />
            <path d="M85 58c8 2 13-2 16-7" fill="none" stroke="#2c160c" strokeWidth="3.8" strokeLinecap="round" />
            <circle cx="103" cy="49" r="4.6" fill="#fffaf3" />
          </g>

          {/* Realistic Snack Body */}
          <RealisticSnackBody kind={snack.id} uid={uid} />

          {/* Expressive Blinking Face */}
          <g className={reduceMotion ? undefined : 'bean-blink'} style={{ animationDelay: snack.eyeDelay }}>
            <ellipse cx="52" cy="51" rx="3.4" ry="3.6" fill="#1e0c05" />
            <ellipse cx="68" cy="51" rx="3.4" ry="3.6" fill="#1e0c05" />
            <circle cx="53" cy="49.8" r="1.2" fill="#ffffff" />
            <circle cx="69" cy="49.8" r="1.2" fill="#ffffff" />
          </g>
          <ellipse cx="46" cy="56" rx="3.4" ry="1.8" fill="#d96c5b" opacity="0.45" />
          <ellipse cx="74" cy="56" rx="3.4" ry="1.8" fill="#d96c5b" opacity="0.45" />
          <path d="M54 58c3.5 4.5 8.5 4.5 12 0" fill="none" stroke="#1e0c05" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      )}
    </motion.div>
  )
}

export function FlyingSnacksBackground() {
  const reduceMotion = useReducedMotion()
  const [activeSnacks, setActiveSnacks] = useState(() => pickRandomThree())

  useEffect(() => {
    if (reduceMotion) return undefined
    const timer = window.setInterval(() => {
      setActiveSnacks((prev) => pickRandomThree(prev.map((s) => s.id)))
    }, 8500)
    return () => window.clearInterval(timer)
  }, [reduceMotion])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20 overflow-hidden"
    >
      <AnimatePresence>
        {activeSnacks.map((snack) => (
          <RealisticFlyingSnack key={snack.key} snack={snack} reduceMotion={reduceMotion} />
        ))}
      </AnimatePresence>
    </div>
  )
}
