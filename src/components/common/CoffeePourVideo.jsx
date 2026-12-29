import { useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { Play, RotateCcw, VolumeX } from 'lucide-react'
import { photoUrl } from '../../data/seed'

export function CoffeePourVideo() {
  const videoRef = useRef(null)
  const [stage, setStage] = useState('poster')
  const [error, setError] = useState('')
  const reduceMotion = useReducedMotion()

  const playVideo = async (restart = false) => {
    const video = videoRef.current
    if (!video) return

    setError('')
    if (restart) video.currentTime = 0
    setStage('loading')

    try {
      if (restart) await new Promise((resolve) => requestAnimationFrame(resolve))
      await video.play()
    } catch (playError) {
      setStage('poster')
      if (playError.name !== 'AbortError') {
        setError('The coffee film could not be played. Please try again.')
      }
    }
  }

  const handleVideoError = () => {
    setStage('poster')
    setError('The coffee film could not be loaded. Please try again.')
  }

  return <div className="coffee-film relative aspect-[1.18] w-full overflow-hidden rounded-[2rem] border border-white/80 bg-[#2b1a14] shadow-[0_30px_80px_-35px_rgba(36,20,15,.5)] sm:aspect-[1.35] md:aspect-[1.15] lg:aspect-[1.22]">
    <video
      ref={videoRef}
      src="/media/coffee-process.mp4"
      poster={photoUrl('photo-1461023058943-07fcbe16d735', 1400)}
      aria-label="Coffee beans and a freshly prepared cup of coffee"
      className="absolute inset-0 h-full w-full object-cover"
      controls={stage === 'playing' || stage === 'paused'}
      muted
      playsInline
      preload="none"
      onPlay={() => setStage('playing')}
      onPause={() => setStage((current) => current === 'playing' ? 'paused' : current)}
      onEnded={() => setStage('splash')}
      onError={handleVideoError}
    />

    {stage !== 'splash' && <>
      <div className="pointer-events-none absolute inset-x-5 top-5 flex items-start justify-between gap-3 sm:inset-x-7 sm:top-7">
        <div className="rounded-full border border-white/25 bg-espresso/35 px-3 py-2 text-[9px] font-extrabold tracking-[0.18em] text-white uppercase backdrop-blur-md sm:text-[10px]">
          A little coffee ritual
        </div>
        <div className="flex items-center gap-1.5 rounded-full border border-white/25 bg-espresso/35 px-3 py-2 text-[9px] font-bold tracking-[0.12em] text-white uppercase backdrop-blur-md">
          <VolumeX size={12} aria-hidden="true" /> Sound off
        </div>
      </div>

      {(stage === 'poster' || stage === 'paused') && <button
        type="button"
        onClick={() => { void playVideo() }}
        aria-label={stage === 'paused' ? 'Resume the coffee film' : 'Play the coffee-making film'}
        className="group absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 text-white focus-visible:outline-2 focus-visible:outline-offset-[-8px] focus-visible:outline-white">
        <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/70 bg-[#3b2118]/60 shadow-xl backdrop-blur-md transition duration-300 group-hover:scale-110 group-hover:bg-caramel sm:h-[4.5rem] sm:w-[4.5rem]">
          <Play size={22} fill="currentColor" className="ml-1" aria-hidden="true" />
        </span>
        <span className="rounded-full bg-espresso/45 px-4 py-2 text-xs font-bold backdrop-blur-md">
          {stage === 'paused' ? 'Resume the brew' : 'Play the brew'}
        </span>
      </button>}

      {stage === 'loading' && <p role="status" className="absolute bottom-5 left-5 rounded-full bg-espresso/75 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md">
        Preparing your coffee film…
      </p>}
      {error && <p role="alert" className="absolute bottom-4 left-4 right-4 rounded-xl bg-espresso/90 px-4 py-3 text-xs font-semibold leading-5 text-white">
        {error}
      </p>}
    </>}

    {stage === 'splash' && <motion.div
      key="coffee-splash-finale"
      initial={reduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: reduceMotion ? 0 : 0.5 }}
      className={`coffee-splash-finale absolute inset-0 z-20 overflow-hidden ${reduceMotion ? 'coffee-splash-static' : ''}`}
      aria-label="A coffee cup tips and spills coffee onto a cafe table in slow motion"
      role="group">
      <svg aria-hidden="true" viewBox="0 0 760 620" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="spill-wall" x1="0" y1="0" x2="0.9" y2="1">
            <stop stopColor="#f5e8d8" />
            <stop offset="1" stopColor="#d9b999" />
          </linearGradient>
          <linearGradient id="spill-table" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#8d5b3e" />
            <stop offset="1" stopColor="#43271e" />
          </linearGradient>
          <linearGradient id="spill-cup" x1="0" y1="0" x2="0.9" y2="1">
            <stop stopColor="#fffdf7" />
            <stop offset="0.58" stopColor="#eee5d8" />
            <stop offset="1" stopColor="#cdb9a3" />
          </linearGradient>
          <radialGradient id="spill-coffee" cx="42%" cy="35%">
            <stop stopColor="#98613e" />
            <stop offset="1" stopColor="#3b2118" />
          </radialGradient>
        </defs>
        <rect width="760" height="620" fill="url(#spill-wall)" />
        <circle cx="605" cy="112" r="108" fill="#fff7ea" opacity=".5" />
        <path d="M0 354c145-19 239 12 374 1 145-13 257-14 386 5v260H0z" fill="url(#spill-table)" />
        <path d="M0 364c156-20 248 14 380 2 145-13 258-16 380 3" fill="none" stroke="#c99363" strokeWidth="7" opacity=".55" />
        <path d="M22 430c150-15 239 12 379 0m-317 68c140-11 199 8 320 0m-269 72c155-12 276 9 403-1" fill="none" stroke="#c28c60" strokeWidth="3" opacity=".2" />
        <ellipse cx="392" cy="482" rx="148" ry="23" fill="#24140f" opacity=".22" />

        <g className="coffee-spill-puddle">
          <path d="M244 470c17-28 54-37 91-24 26-26 65-29 91-8 31-12 72-1 81 25 27 7 41 23 31 38-16 23-71 22-115 25-52 4-104 7-146-3-34-9-50-31-33-53Z" fill="url(#spill-coffee)" />
          <path d="M278 472c28-19 54-16 76-9m39-18c18-9 44-4 57 5" fill="none" stroke="#d7a16c" strokeWidth="6" strokeLinecap="round" opacity=".65" />
        </g>
        <path className="coffee-spill-stream" d="M430 197c-8 45 5 94 26 143 12 27 19 56 30 90" fill="none" stroke="url(#spill-coffee)" strokeWidth="31" strokeLinecap="round" />
        <path className="coffee-spill-highlight" d="M425 207c-4 42 10 83 25 115" fill="none" stroke="#cb9160" strokeWidth="5" strokeLinecap="round" opacity=".65" />

        <g className="coffee-spill-cup">
          <path d="M486 120h33c45 0 46 91 0 91h-39" fill="none" stroke="#cbb9a5" strokeWidth="24" />
          <path d="M486 120h33c45 0 46 91 0 91h-39" fill="none" stroke="#fffaf1" strokeWidth="14" />
          <path d="M251 122h257l-24 193c-3 23-22 40-45 40H320c-23 0-42-17-45-40z" fill="url(#spill-cup)" stroke="#d8c9b7" strokeWidth="5" />
          <ellipse cx="379" cy="122" rx="129" ry="32" fill="#fffaf1" stroke="#d8c9b7" strokeWidth="5" />
          <ellipse cx="379" cy="125" rx="104" ry="21" fill="url(#spill-coffee)" />
          <path d="M305 119c26-13 48-15 73-13" fill="none" stroke="#d9b18b" strokeWidth="5" strokeLinecap="round" opacity=".7" />
          <path d="M292 175c10 82 22 133 37 153" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" opacity=".46" />
        </g>

        <g className="coffee-spill-drops" fill="#69402c">
          <circle cx="468" cy="413" r="8" />
          <circle cx="508" cy="425" r="5" />
          <circle cx="442" cy="433" r="4" />
        </g>
      </svg>
      <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-3 sm:inset-x-7 sm:bottom-7">
        <div className="coffee-spill-caption max-w-[17rem] text-white">
          <p className="text-[9px] font-extrabold tracking-[0.2em] text-white/75 uppercase">A slow-motion moment</p>
          <p className="mt-1 font-display text-xl font-extrabold leading-tight drop-shadow sm:text-2xl">Oops. Still worth the pour.</p>
        </div>
        <button type="button" onClick={() => { void playVideo(true) }}
          className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/65 bg-espresso/65 px-4 py-3 text-xs font-bold text-white shadow-lg backdrop-blur-md transition hover:bg-caramel focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
          <RotateCcw size={14} aria-hidden="true" /> Watch again
        </button>
      </div>
    </motion.div>}
  </div>
}
