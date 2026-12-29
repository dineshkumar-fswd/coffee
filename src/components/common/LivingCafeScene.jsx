import { useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'

const characterMotion = (duration, delay) => ({
  duration,
  delay,
  repeat: Infinity,
  ease: 'easeInOut',
  times: [0, .34, .68, 1],
})

function TreatCharacter({ kind, label, startX, startY, duration, delay, distance, scale = 1, className = '' }) {
  const reduceMotion = useReducedMotion()
  const [playful, setPlayful] = useState(false)
  return <motion.g
    role="button"
    tabIndex={0}
    aria-label={`${label}. Hover to make it smile and tap to make it jump.`}
    initial={false}
    animate={reduceMotion ? undefined : { x: [-72, distance * .46, distance + 145, -72], y: [0, -34, 4, 0], scale: [.3, 1.08, .32, .3], rotate: kind === 'donut' ? [-45, 160, 420, 675] : [-4, 6, -5, -4] }}
    transition={characterMotion(duration, delay)}
    whileHover={reduceMotion ? undefined : { scale: 1.22, rotate: kind === 'donut' ? 75 : -9, y: -19 }}
    whileFocus={reduceMotion ? undefined : { scale: 1.18, y: -12 }}
    whileTap={reduceMotion ? undefined : { scale: 1.28, y: -42, rotate: kind === 'donut' ? 95 : 0 }}
    onHoverStart={() => setPlayful(true)}
    onHoverEnd={() => setPlayful(false)}
    onFocus={() => setPlayful(true)}
    onBlur={() => setPlayful(false)}
    onKeyDown={(event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault()
        setPlayful((current) => !current)
      }
    }}
    className={className}
    style={{ transformOrigin: 'center', cursor: 'pointer', outline: 'none' }}>
    <g transform={`translate(${startX} ${startY}) scale(${scale})`}>
      {kind === 'mug' && <>
        <path d="M-28-24h49v38a12 12 0 0 1-12 12h-25a12 12 0 0 1-12-12z" fill="#f7f0e8" stroke="#3b2118" strokeWidth="4" />
        <path d="M21-15h9a12 12 0 0 1 0 24h-9" fill="none" stroke="#3b2118" strokeWidth="5" />
        <path d="M-20-7h35v18h-35z" fill="#b87545" opacity=".85" />
        <circle className="blink-eye" cx="-10" cy="-15" r="2.8" fill="#24140f" /><circle className="blink-eye" cx="3" cy="-15" r="2.8" fill="#24140f" />
        <path d={playful ? 'M-8-7c5 8 10 8 15 0' : 'M-7-7c4 5 8 5 12 0'} fill="none" stroke="#24140f" strokeWidth="2" strokeLinecap="round" />
      </>}
      {kind === 'tea' && <>
        <path d="M-25-17h43l-5 34h-33z" fill="#f5e6d3" stroke="#3b2118" strokeWidth="4" />
        <path d="M18-10h7a9 9 0 0 1 0 18h-8" fill="none" stroke="#3b2118" strokeWidth="4" />
        <ellipse cx="-4" cy="17" rx="31" ry="5" fill="#b87545" stroke="#3b2118" strokeWidth="3" />
        <path d="M-21-1h33" stroke="#b87545" strokeWidth="7" />
        <circle className="blink-eye" cx="-10" cy="-8" r="2.5" fill="#24140f" /><circle className="blink-eye" cx="2" cy="-8" r="2.5" fill="#24140f" />
        <path d={playful ? 'M-9 0c4 6 9 6 13 0' : 'M-8 0c3-4 6-4 9 0'} fill="none" stroke="#24140f" strokeWidth="2" strokeLinecap="round" />
      </>}
      {kind === 'takeaway' && <>
        <path d="M-22-22h44l-5 48h-34z" fill="#fbf7f0" stroke="#3b2118" strokeWidth="4" />
        <path d="M-24-22h48v9h-48z" fill="#3b2118" />
        <path d="M-15-5h30v17h-30z" fill="#b87545" />
        <circle className="blink-eye" cx="-7" cy="-2" r="2.5" fill="#24140f" /><circle className="blink-eye" cx="7" cy="-2" r="2.5" fill="#24140f" />
        <path d={playful ? 'M-6 7c4 5 9 5 13 0' : 'M-5 7c3 3 7 3 10 0'} fill="none" stroke="#24140f" strokeWidth="2" strokeLinecap="round" />
      </>}
      {kind === 'donut' && <>
        <path d="M0-27c18 0 30 12 30 27S18 27 0 27-30 15-30 0-18-27 0-27Zm0 14a13 13 0 1 0 0 26 13 13 0 0 0 0-26Z" fill="#d9945b" fillRule="evenodd" stroke="#8f5132" strokeWidth="3" />
        <circle className="blink-eye" cx="-17" cy="-4" r="2.5" fill="#24140f" /><circle className="blink-eye" cx="-6" cy="-4" r="2.5" fill="#24140f" />
        <path d={`M-15 5c3 ${playful ? 6 : 3} 6 ${playful ? 6 : 3} 9 0m7-17 4 4m5 14 4 3m-21 12 3-5`} stroke="#fff3dd" strokeWidth="3" strokeLinecap="round" />
      </>}
      {kind === 'croissant' && <>
        <path d="M-34 15c-8-15 1-35 14-34 5-13 20-13 25-2 13-4 22 10 19 24 12 5 7 19-4 19H-22c-8 0-12-2-12-7Z" fill="#dfaa65" stroke="#9a6037" strokeWidth="4" />
        <path d="M-15-13c-2 10 0 21 6 31m17-33c-5 12-4 23 2 34" fill="none" stroke="#f4d39e" strokeWidth="4" strokeLinecap="round" />
        <circle className="blink-eye" cx="-9" cy="-1" r="2.5" fill="#24140f" /><circle className="blink-eye" cx="3" cy="-1" r="2.5" fill="#24140f" />
        <path d={playful ? 'M-8 8c4 5 8 5 12 0' : 'M-7 8c3 3 6 3 9 0'} fill="none" stroke="#24140f" strokeWidth="2" strokeLinecap="round" />
      </>}
      {kind === 'sandwich' && <>
        <path d="M-31 18 0-24l32 42z" fill="#f4dcae" stroke="#3b2118" strokeWidth="4" strokeLinejoin="round" />
        <path d="m-20 9 20-26 21 27c-12-3-25 5-41-1Z" fill="#78a36b" />
        <path d="m-15 15 15-19 17 20z" fill="#c77b53" />
        <circle className="blink-eye" cx="-7" cy="-2" r="2.5" fill="#24140f" /><circle className="blink-eye" cx="5" cy="-2" r="2.5" fill="#24140f" />
      </>}
      {kind === 'cookie' && <>
        <path d="M-27-12c4-15 23-24 39-15 15 8 21 25 13 39-8 15-29 22-44 11C-34 12-35-2-27-12Z" fill="#c98a52" stroke="#754128" strokeWidth="4" />
        <circle cx="-13" cy="-15" r="4" fill="#60371f" /><circle cx="13" cy="-16" r="4" fill="#60371f" /><circle cx="19" cy="7" r="4" fill="#60371f" /><circle cx="-13" cy="14" r="4" fill="#60371f" />
        <circle className="blink-eye" cx="-7" cy="-3" r="2.7" fill="#24140f" /><circle className="blink-eye" cx="5" cy="-3" r="2.7" fill="#24140f" />
        <path d={playful ? 'M-6 6c4 5 8 5 12 0' : 'M-5 6c3 3 6 3 9 0'} fill="none" stroke="#24140f" strokeWidth="2" strokeLinecap="round" />
      </>}
      <path className="character-limb" d="M-19 27l-9 11" stroke="#3b2118" strokeWidth="4" strokeLinecap="round" />
      <path className="character-limb character-limb-alt" d="M10 27l9 11" stroke="#3b2118" strokeWidth="4" strokeLinecap="round" />
      <path className="character-limb character-limb-alt" d="M-30-2l-12-9" stroke="#3b2118" strokeWidth="3" strokeLinecap="round" />
      <path className="character-limb" d="M28-2l12-9" stroke="#3b2118" strokeWidth="3" strokeLinecap="round" />
      <circle cx="-42" cy="-11" r="3" fill="#b87545" /><circle cx="42" cy="-11" r="3" fill="#b87545" />
    </g>
  </motion.g>
}

function CoffeeMaster({ reduceMotion }) {
  return <motion.g aria-hidden="true"
    animate={reduceMotion ? undefined : { x: [-24, 85, 210, 350, -24], y: [0, -5, 1, -7, 0] }}
    transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', times: [0, .25, .55, .8, 1] }}>
    <path d="M104 464h115l-8 87h-97z" fill="#3b2118" />
    <path d="M118 480h88v48h-88z" fill="#b87545" />
    <path d="M141 480v48m36-48v48" stroke="#f5e6d3" strokeWidth="3" opacity=".75" />
    <path className="character-limb character-limb-alt" d="M117 547l-13 32" stroke="#3b2118" strokeWidth="17" strokeLinecap="round" />
    <path className="character-limb" d="M210 547l13 32" stroke="#3b2118" strokeWidth="17" strokeLinecap="round" />
    <path d="M99 581h-20m136 0h-20" stroke="#24140f" strokeWidth="12" strokeLinecap="round" />
    <path className="character-limb character-limb-alt" d="M112 470 83 433" fill="none" stroke="#3b2118" strokeWidth="16" strokeLinecap="round" />
    <path className="character-limb" d="M228 461l29-40" fill="none" stroke="#3b2118" strokeWidth="16" strokeLinecap="round" />
    <motion.g animate={reduceMotion ? undefined : { rotate: [0, -5, 4, 0] }} transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }} style={{ transformOrigin: '160px 443px' }}>
      <circle cx="160" cy="401" r="43" fill="#d99d70" />
      <path d="M119 391c2-30 20-49 44-49 24 0 41 19 41 49-17-11-28-11-42-2-15-9-28-9-43 2Z" fill="#f7f0e8" stroke="#3b2118" strokeWidth="4" />
      <path d="M129 365c13-15 48-18 65-2" fill="none" stroke="#b87545" strokeWidth="5" strokeLinecap="round" />
      <path d="M141 394h10m18 0h10" stroke="#3b2118" strokeWidth="3" strokeLinecap="round" />
      <circle className="blink-eye" cx="146" cy="402" r="3.5" fill="#24140f" /><circle className="blink-eye" cx="174" cy="402" r="3.5" fill="#24140f" />
      <path d="M151 418c6 6 13 6 19 0" fill="none" stroke="#8a4e42" strokeWidth="3" strokeLinecap="round" />
    </motion.g>
    <path d="M128 448c13 10 48 10 63 0l13 30h-89z" fill="#b87545" />
    <path d="M149 455h22l-11 12z" fill="#f5e6d3" />
  </motion.g>
}

export function LivingCafeScene() {
  const reduceMotion = useReducedMotion()
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const sceneX = useSpring(pointerX, { stiffness: 65, damping: 18, mass: .7 })
  const sceneY = useSpring(pointerY, { stiffness: 65, damping: 18, mass: .7 })
  const characters = [
    { kind: 'mug', label: 'A smiling coffee mug running', startX: 82, startY: 295, duration: 5.4, delay: 0, distance: 410, scale: 1.5 },
    { kind: 'tea', label: 'A bouncing tea cup', startX: 245, startY: 205, duration: 4.3, delay: .6, distance: 300, scale: 1.4 },
    { kind: 'takeaway', label: 'A takeaway coffee cup on the run', startX: 400, startY: 345, duration: 6.4, delay: 1.2, distance: 245, scale: 1.4 },
    { kind: 'donut', label: 'A rolling donut', startX: 340, startY: 455, duration: 4.8, delay: .2, distance: 300, scale: 1.4 },
    { kind: 'cookie', label: 'A chocolate chip cookie with a cheeky grin', startX: 455, startY: 425, duration: 5.2, delay: 1.7, distance: 210, scale: 1.25 },
    { kind: 'croissant', label: 'A walking croissant', startX: 162, startY: 430, duration: 7, delay: 1.4, distance: 390, scale: 1.35 },
    { kind: 'sandwich', label: 'A jumping sandwich', startX: 500, startY: 210, duration: 5.8, delay: .9, distance: 170, scale: 1.35 },
  ]
  const handlePointerMove = (event) => {
    if (reduceMotion) return
    const bounds = event.currentTarget.getBoundingClientRect()
    pointerX.set(((event.clientX - bounds.left) / bounds.width - .5) * -10)
    pointerY.set(((event.clientY - bounds.top) / bounds.height - .5) * -8)
  }
  const resetParallax = () => {
    pointerX.set(0)
    pointerY.set(0)
  }
  return <motion.svg viewBox="0 0 760 620" role="group" aria-label="Animated coffee cups and snacks escaping a chasing barista" className="h-full w-full overflow-visible"
    style={{ x: sceneX, y: sceneY }}
    onPointerMove={handlePointerMove}
    onPointerLeave={resetParallax}>
    <defs>
      <linearGradient id="living-wall" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fffaf2" /><stop offset="1" stopColor="#f0dcc2" /></linearGradient>
      <linearGradient id="coffee-pour" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#b87545" /><stop offset="1" stopColor="#3b2118" /></linearGradient>
      <radialGradient id="scene-glow"><stop stopColor="#fff" stopOpacity=".8" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
    </defs>
    <rect x="13" y="12" width="734" height="590" rx="48" fill="url(#living-wall)" />
    <circle cx="113" cy="112" r="99" fill="url(#scene-glow)" />
    <circle cx="648" cy="120" r="71" fill="#e6c49c" opacity=".3" />
    <path d="M20 486h720v108H20z" fill="#d8b891" />
    <path d="M20 486h720v15H20z" fill="#b87545" />
    <path d="M20 541c145-19 199 19 341 3 160-18 231-1 379 4" fill="none" stroke="#f5e6d3" strokeWidth="3" opacity=".6" />

    <g aria-hidden="true">
      <rect x="556" y="93" width="151" height="243" rx="16" fill="#9d6745" />
      <rect x="570" y="108" width="123" height="212" rx="9" fill="#f8e9d5" />
      <path d="M570 176h123M570 246h123" stroke="#b87545" strokeWidth="8" />
      <rect x="581" y="123" width="39" height="42" rx="6" fill="#e5c79f" />
      <path d="M587 153c5-16 19-17 28 0" fill="#3b2118" />
      <rect x="632" y="122" width="47" height="42" rx="6" fill="#ead4b8" />
      <path d="M640 151c8-14 23-14 31 0" fill="#b87545" />
      <rect x="582" y="192" width="47" height="43" rx="6" fill="#ead4b8" />
      <path d="M590 221c7-18 23-18 31 0" fill="#b87545" />
      <rect x="640" y="193" width="41" height="42" rx="6" fill="#e5c79f" />
      <path d="M647 221h27" stroke="#3b2118" strokeWidth="7" strokeLinecap="round" />
      <text x="632" y="297" fill="#3b2118" fontSize="10" fontFamily="sans-serif" fontWeight="700" letterSpacing="2" textAnchor="middle">THE PANTRY</text>
    </g>

    <g aria-hidden="true">
      <path d="M552 466c3 37 34 54 69 54s65-17 69-54z" fill="#fff3e0" stroke="#3b2118" strokeWidth="4" />
      <ellipse cx="621" cy="467" rx="69" ry="15" fill="#fffaf2" stroke="#3b2118" strokeWidth="4" />
      <ellipse cx="621" cy="466" rx="54" ry="9" fill="#d8b891" />
      <circle cx="592" cy="456" r="10" fill="#dfaa65" /><path d="M606 460l15-23 15 23c-7 6-23 6-30 0Z" fill="#d9945b" />
      <circle cx="649" cy="456" r="10" fill="#c98754" />
      <path d="M86 461h56l-4 27H90z" fill="#f7f0e8" stroke="#3b2118" strokeWidth="3" />
      <path d="M142 467c17-1 17 17 1 18" fill="none" stroke="#3b2118" strokeWidth="4" />
    </g>

    <motion.g aria-hidden="true" animate={reduceMotion ? undefined : { rotate: [0, -2, 1, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }} style={{ transformOrigin: '466px 146px' }}>
      <path d="M431 107h54c14 0 24 11 24 25v26h-99v-26c0-14 9-25 21-25Z" fill="#b87545" stroke="#3b2118" strokeWidth="4" />
      <path d="M508 121h20l-2 18h-16" fill="none" stroke="#3b2118" strokeWidth="7" strokeLinejoin="round" />
      <path d="M432 158h77" stroke="#3b2118" strokeWidth="5" />
      <path d="M485 141c14 21-1 26 7 45 8 18 3 33 12 51" fill="none" stroke="url(#coffee-pour)" strokeWidth="7" strokeLinecap="round" strokeDasharray="14 9" className="coffee-pour-stream" />
      <path d="M459 103c-8-13 9-17 2-29m21 29c-8-13 9-17 2-29" fill="none" stroke="#b87545" strokeWidth="4" strokeLinecap="round" className="coffee-steam" />
    </motion.g>

    <path d="M87 166c87-56 157-8 230-22 94-18 159 41 206 25" fill="none" stroke="#b87545" strokeWidth="2" strokeDasharray="3 10" opacity=".35" />
    <g aria-hidden="true" fill="#3b2118">
      <ellipse cx="105" cy="117" rx="9" ry="5" transform="rotate(-35 105 117)" />
      <path d="M101 112c6 4 9 7 9 11m-13-7 12 4" stroke="#f5e6d3" strokeWidth="1.5" fill="none" />
      <ellipse cx="327" cy="105" rx="9" ry="5" transform="rotate(27 327 105)" />
      <path d="M324 100c5 5 7 8 6 12m-11-8 11 6" stroke="#f5e6d3" strokeWidth="1.5" fill="none" />
      <ellipse cx="528" cy="396" rx="9" ry="5" transform="rotate(-28 528 396)" />
    </g>
    <motion.g animate={reduceMotion ? undefined : { y: [0, -14, 0], rotate: [0, 12, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}>
      <ellipse cx="300" cy="137" rx="14" ry="9" fill="#3b2118" />
      <path d="M294 129c8 6 12 11 12 17" stroke="#d8b891" strokeWidth="2" fill="none" />
    </motion.g>

    {characters.slice(0, reduceMotion ? 3 : characters.length).map((character, index) => <TreatCharacter key={character.kind} {...character} className={index > 3 ? 'mobile-optional-character' : ''} />)}
    <CoffeeMaster reduceMotion={reduceMotion} />
    <text x="633" y="566" fill="#3b2118" fontSize="11" fontFamily="sans-serif" fontWeight="700" letterSpacing="2" textAnchor="middle">FRESH FROM OUR KITCHEN</text>
  </motion.svg>
}
