import { motion, useReducedMotion } from 'motion/react'

export function CoffeeFlowBackground() {
  const reduceMotion = useReducedMotion()
  return <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
    <svg viewBox="0 0 90 1000" preserveAspectRatio="none" className="absolute right-0 top-0 h-screen w-8 opacity-[.14] sm:w-12 lg:right-[max(0px,calc((100vw-90rem)/2))] lg:w-16">
      <defs>
        <linearGradient id="coffee-flow" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#b87545" /><stop offset=".42" stopColor="#3b2118" /><stop offset="1" stopColor="#24140f" /></linearGradient>
      </defs>
      <g fill="#3b2118">
        <path d="M24 22h32v30a13 13 0 0 1-13 13H37a13 13 0 0 1-13-13z" />
        <path d="M56 29h8a12 12 0 0 1 0 24h-8" fill="none" stroke="#3b2118" strokeWidth="6" />
        <path d="M31 16h18v6H31z" />
      </g>
      <motion.path d="M40 65 C35 115 57 147 46 205 C36 265 54 317 45 378 C35 438 57 485 45 548 C37 605 54 663 44 722 C36 786 53 842 43 900 C38 935 44 965 45 1000"
        fill="none" stroke="url(#coffee-flow)" strokeWidth="8" strokeLinecap="round" strokeDasharray="24 28"
        animate={reduceMotion ? undefined : { strokeDashoffset: [0, -104] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'linear' }} />
      {!reduceMotion && [0, 1, 2].map((drop) => <motion.circle key={drop} cx={42 + drop * 3} r={3 + (drop % 2)} fill="#b87545"
        animate={{ cy: [-20, 1020] }} transition={{ duration: 5.5 + drop * 1.2, delay: drop * 1.8, repeat: Infinity, ease: 'linear' }} />)}
    </svg>
  </div>
}

export function CoffeeWaveDivider() {
  const reduceMotion = useReducedMotion()
  const firstWave = 'M0 20 C160 58 260 6 420 29 C600 56 720 7 900 25 C1080 43 1250 6 1440 30 L1440 70 L0 70 Z'
  const secondWave = 'M0 28 C160 6 270 53 440 30 C600 8 730 55 900 31 C1080 7 1270 52 1440 22 L1440 70 L0 70 Z'
  return <div aria-hidden="true" className="relative z-10 h-8 overflow-hidden sm:h-10">
    <svg viewBox="0 0 1440 70" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
      <defs><linearGradient id="coffee-wave-fill" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#b87545" /><stop offset=".5" stopColor="#3b2118" /><stop offset="1" stopColor="#24140f" /></linearGradient></defs>
      <motion.path d={firstWave} fill="url(#coffee-wave-fill)" opacity=".88" animate={reduceMotion ? undefined : { d: [firstWave, secondWave, firstWave] }} transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }} />
      <motion.path d={secondWave} fill="#b87545" opacity=".24" animate={reduceMotion ? undefined : { x: [0, 24, 0] }} transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }} />
    </svg>
  </div>
}
