import { useId, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { Sparkles } from 'lucide-react'

function RealisticCoffeeCup({ reduceMotion }) {
  const uid = useId().replace(/:/g, '')

  return (
    <div className="relative mx-auto h-full w-full select-none">
      <svg
        viewBox="0 0 820 660"
        aria-label="Giant steaming ceramic coffee mug filled with freshly brewed dark coffee"
        role="img"
        className="h-full w-full overflow-visible"
      >
        <defs>
          <radialGradient id={`${uid}-studio-glow`} cx="50%" cy="46%" r="52%">
            <stop offset="0%" stopColor="#d4894d" stopOpacity="0.38" />
            <stop offset="48%" stopColor="#7a401f" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#1b0d07" stopOpacity="0" />
          </radialGradient>

          <radialGradient id={`${uid}-cast-shadow`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#090402" stopOpacity="0.84" />
            <stop offset="55%" stopColor="#120804" stopOpacity="0.54" />
            <stop offset="100%" stopColor="#120804" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`${uid}-contact-shadow`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#050201" stopOpacity="0.94" />
            <stop offset="72%" stopColor="#0c0502" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#0c0502" stopOpacity="0" />
          </radialGradient>

          <linearGradient id={`${uid}-saucer-body`} x1="0.08" y1="0.1" x2="0.95" y2="0.9">
            <stop offset="0%" stopColor="#fcf7ef" />
            <stop offset="28%" stopColor="#eadcc9" />
            <stop offset="68%" stopColor="#b89f85" />
            <stop offset="90%" stopColor="#8f755d" />
            <stop offset="100%" stopColor="#cbb59d" />
          </linearGradient>
          <radialGradient id={`${uid}-saucer-well`} cx="45%" cy="42%" r="56%">
            <stop offset="0%" stopColor="#7a614c" stopOpacity="0.72" />
            <stop offset="65%" stopColor="#b89f87" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#f8efe2" stopOpacity="0.1" />
          </radialGradient>

          <linearGradient id={`${uid}-mug-body`} x1="0" y1="0.15" x2="1" y2="0.22">
            <stop offset="0%" stopColor="#d9c8b4" />
            <stop offset="10%" stopColor="#fffaf2" />
            <stop offset="24%" stopColor="#f6ede0" />
            <stop offset="52%" stopColor="#dfd0bd" />
            <stop offset="78%" stopColor="#a99077" />
            <stop offset="92%" stopColor="#826953" />
            <stop offset="100%" stopColor="#bca68e" />
          </linearGradient>
          <linearGradient id={`${uid}-mug-vertical`} x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.18" />
            <stop offset="65%" stopColor="#3a2115" stopOpacity="0" />
            <stop offset="100%" stopColor="#1d0d06" stopOpacity="0.44" />
          </linearGradient>
          <linearGradient id={`${uid}-mug-specular`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="45%" stopColor="#ffffff" stopOpacity="0.52" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>

          <linearGradient id={`${uid}-handle-outer`} x1="0" y1="0" x2="1" y2="0.9">
            <stop offset="0%" stopColor="#f4eadc" />
            <stop offset="35%" stopColor="#fffcf7" />
            <stop offset="72%" stopColor="#b9a087" />
            <stop offset="100%" stopColor="#7c634d" />
          </linearGradient>
          <linearGradient id={`${uid}-handle-inner`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6b523e" />
            <stop offset="50%" stopColor="#a68d74" />
            <stop offset="100%" stopColor="#58402e" />
          </linearGradient>

          <linearGradient id={`${uid}-rim-top`} x1="0" y1="0" x2="1" y2="0.3">
            <stop offset="0%" stopColor="#e5d7c6" />
            <stop offset="28%" stopColor="#fffdf9" />
            <stop offset="68%" stopColor="#d7c5b0" />
            <stop offset="100%" stopColor="#f5ebde" />
          </linearGradient>
          <linearGradient id={`${uid}-inner-wall`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#7e6652" />
            <stop offset="32%" stopColor="#b89f86" />
            <stop offset="70%" stopColor="#f1e4d3" />
            <stop offset="100%" stopColor="#c5ae96" />
          </linearGradient>

          <radialGradient id={`${uid}-coffee-liquid`} cx="48%" cy="46%" r="54%">
            <stop offset="0%" stopColor="#0e0502" />
            <stop offset="48%" stopColor="#1b0a04" />
            <stop offset="78%" stopColor="#38180a" />
            <stop offset="93%" stopColor="#73391a" />
            <stop offset="100%" stopColor="#a85e2c" />
          </radialGradient>
          <radialGradient id={`${uid}-crema-ring`} cx="50%" cy="50%" r="50%">
            <stop offset="72%" stopColor="#8d4d23" stopOpacity="0" />
            <stop offset="88%" stopColor="#b9723a" stopOpacity="0.68" />
            <stop offset="96%" stopColor="#d69559" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#6f3616" stopOpacity="0.92" />
          </radialGradient>
          <linearGradient id={`${uid}-coffee-glint`} x1="0.1" y1="0" x2="0.85" y2="1">
            <stop offset="0%" stopColor="#fff1df" stopOpacity="0.34" />
            <stop offset="55%" stopColor="#fff1df" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#fff1df" stopOpacity="0" />
          </linearGradient>

          <linearGradient id={`${uid}-steam-grad`} x1="0.5" y1="1" x2="0.5" y2="0">
            <stop offset="0%" stopColor="#f8e6cf" stopOpacity="0.68" />
            <stop offset="45%" stopColor="#fff5e8" stopOpacity="0.36" />
            <stop offset="100%" stopColor="#fff8f0" stopOpacity="0" />
          </linearGradient>

          <filter id={`${uid}-subtle-blur`} x="-15%" y="-15%" width="130%" height="130%">
            <feGaussianBlur stdDeviation="3" />
          </filter>
        </defs>

        <ellipse cx="420" cy="330" rx="355" ry="285" fill={`url(#${uid}-studio-glow)`} />

        <g aria-hidden="true">
          <circle className="bean-aroma-mote" cx="240" cy="175" r="2.3" fill="#f3c18e" />
          <circle className="bean-aroma-mote" style={{ animationDelay: '-1.8s' }} cx="585" cy="165" r="1.9" fill="#f5dfc5" />
          <circle className="bean-aroma-mote" style={{ animationDelay: '-3.4s' }} cx="305" cy="105" r="2.5" fill="#d99052" />
          <circle className="bean-aroma-mote" style={{ animationDelay: '-4.5s' }} cx="530" cy="115" r="1.7" fill="#f3c18e" />
        </g>

        <ellipse cx="432" cy="554" rx="298" ry="56" fill={`url(#${uid}-cast-shadow)`} />
        <ellipse cx="420" cy="544" rx="224" ry="36" fill={`url(#${uid}-contact-shadow)`} />

        {/* Saucer */}
        <g>
          <path
            d="M174 504c11 40 119 64 246 64s235-24 246-64c-19 17-115 34-246 34s-227-17-246-34Z"
            fill="#8c725a"
          />
          <ellipse cx="420" cy="502" rx="248" ry="47" fill={`url(#${uid}-saucer-body)`} />
          <ellipse cx="420" cy="500" rx="237" ry="41" fill="none" stroke="#fffaf2" strokeOpacity="0.55" strokeWidth="1.5" />
          <ellipse cx="420" cy="498" rx="174" ry="28" fill={`url(#${uid}-saucer-well)`} />
          <ellipse cx="417" cy="496" rx="120" ry="19" fill="#170904" opacity="0.62" filter={`url(#${uid}-subtle-blur)`} />
        </g>

        {/* Handle */}
        <g>
          <path
            d="M566 232c50 0 84 39 84 95 0 58-37 101-88 101"
            fill="none"
            stroke="#2a150b"
            strokeOpacity="0.35"
            strokeWidth="46"
            strokeLinecap="round"
            filter={`url(#${uid}-subtle-blur)`}
          />
          <path
            d="M558 218h30c60 0 94 45 94 102 0 59-38 105-96 105h-36"
            fill="none"
            stroke={`url(#${uid}-handle-outer)`}
            strokeWidth="38"
            strokeLinecap="round"
          />
          <path
            d="M560 231h26c45 0 72 36 72 88 0 51-29 90-75 90h-28"
            fill="none"
            stroke={`url(#${uid}-handle-inner)`}
            strokeWidth="13"
            strokeLinecap="round"
            opacity="0.78"
          />
          <path
            d="M592 214c47 4 77 42 77 102 0 45-19 82-51 98"
            fill="none"
            stroke="#fffdf9"
            strokeOpacity="0.68"
            strokeWidth="6.5"
            strokeLinecap="round"
          />
        </g>

        {/* Giant Mug Body */}
        <g>
          <path
            d="M236 176h364l-30 258c-6 52-49 78-152 78s-146-26-152-78L236 176Z"
            fill={`url(#${uid}-mug-body)`}
          />
          <path
            d="M236 176h364l-30 258c-6 52-49 78-152 78s-146-26-152-78L236 176Z"
            fill={`url(#${uid}-mug-vertical)`}
          />
          <path
            d="M270 208c6 84 17 182 27 242 4 24 19 38 37 43-13-11-22-28-25-49-9-60-19-156-25-236h-14Z"
            fill={`url(#${uid}-mug-specular)`}
          />
          <path
            d="M585 200c-5 80-15 164-24 224-4 30-15 48-32 60 20-9 34-28 38-58 9-62 18-146 24-226h-6Z"
            fill="#f7d7b5"
            opacity="0.22"
          />
          <path
            d="M298 488c30 17 80 24 122 24s92-7 122-24c-24 11-71 16-122 16s-98-5-122-16Z"
            fill="#3b2216"
            opacity="0.55"
          />
        </g>

        {/* Mug Rim */}
        <g>
          <ellipse cx="418" cy="176" rx="182" ry="46" fill={`url(#${uid}-rim-top)`} />
          <ellipse cx="418" cy="180" rx="164" ry="38" fill={`url(#${uid}-inner-wall)`} />
          <ellipse
            cx="418"
            cy="176"
            rx="181"
            ry="45"
            fill="none"
            stroke="#ffffff"
            strokeOpacity="0.65"
            strokeWidth="2"
          />
        </g>

        {/* Freshly Brewed Dark Coffee with Realistic Crema & Specular Reflections */}
        <g>
          <ellipse cx="418" cy="190" rx="158" ry="34" fill={`url(#${uid}-coffee-liquid)`} />
          <ellipse cx="418" cy="190" rx="158" ry="34" fill={`url(#${uid}-crema-ring)`} />
          {/* Multi-layered roasted crema marbling */}
          <path
            d="M286 190c22-15 76-23 132-22 58 1 114 9 134 23-30-9-78-14-133-14-54 0-104 5-133 13Z"
            fill="#d28d52"
            opacity="0.34"
          />
          <path
            d="M312 206c30 10 74 14 118 13 46-1 84-7 110-16-28 5-68 9-109 9-43 0-84-2-119-6Z"
            fill="#b7713a"
            opacity="0.4"
          />
          <ellipse cx="418" cy="191" rx="116" ry="20" fill="none" stroke="#85441f" strokeOpacity="0.28" strokeWidth="5" />
          {/* Realistic crema micro-bubbles */}
          <circle cx="298" cy="187" r="1.8" fill="#ecc094" opacity="0.7" />
          <circle cx="308" cy="194" r="1.2" fill="#ecc094" opacity="0.6" />
          <circle cx="326" cy="182" r="1" fill="#e5b07e" opacity="0.55" />
          <circle cx="530" cy="186" r="1.7" fill="#ecc094" opacity="0.65" />
          <circle cx="518" cy="197" r="1.2" fill="#ecc094" opacity="0.55" />
          <circle cx="496" cy="204" r="1.4" fill="#d99a62" opacity="0.5" />
          <circle cx="466" cy="212" r="1.3" fill="#d99a62" opacity="0.5" />
          {/* Glossy studio window reflection on dark coffee */}
          <path
            d="M300 182c32-13 88-18 128-14-30 4-74 13-104 26-16 7-30 4-24-12Z"
            fill={`url(#${uid}-coffee-glint)`}
          />
          <path
            d="M472 174c24 3 44 8 58 15-16-4-34-7-54-9-8-1-12-5-4-6Z"
            fill="#fff1df"
            opacity="0.2"
          />
          <ellipse
            cx="418"
            cy="190"
            rx="158"
            ry="34"
            fill="none"
            stroke="#461f0d"
            strokeOpacity="0.72"
            strokeWidth="2"
          />
        </g>

        {/* Rising Steam */}
        <g aria-hidden="true" opacity={reduceMotion ? 0.25 : 1}>
          <path
            className="coffee-hero-steam"
            d="M332 176c-30-40 28-72-4-118-24-34-8-62 15-86 13 30-11 58 11 92 26 40-20 72-22 112Z"
            fill={`url(#${uid}-steam-grad)`}
          />
          <path
            className="coffee-hero-steam coffee-hero-steam-two"
            d="M412 174c-36-44 34-80 2-130-24-38-4-68 22-94 9 34-17 62 9 102 30 46-17 82-33 122Z"
            fill={`url(#${uid}-steam-grad)`}
          />
          <path
            className="coffee-hero-steam coffee-hero-steam-three"
            d="M492 176c-26-36 26-66-2-110-19-32-4-58 17-79 9 28-13 52 9 84 24 36-15 68-24 105Z"
            fill={`url(#${uid}-steam-grad)`}
          />
          <path
            className="coffee-hero-steam coffee-hero-steam-four"
            d="M376 172c-22-38 38-78 6-128-19-32 11-62 30-81-2 32-24 55 2 94 28 42-13 76-38 115Z"
            fill={`url(#${uid}-steam-grad)`}
          />
        </g>
      </svg>
    </div>
  )
}

function CoolCheeringBean({ reduceMotion }) {
  const uid = useId().replace(/:/g, '')
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      role="button"
      tabIndex={0}
      aria-label="Cool coffee bean standing on the right side of the coffee cup and continuously cheering visitors with a steaming cup of tea."
      initial={false}
      animate={
        reduceMotion
          ? { opacity: 1, scale: 1, y: 0 }
          : { opacity: 1, scale: 1, y: [0, -5, 0] }
      }
      transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
      whileHover={reduceMotion ? undefined : { scale: 1.05, y: -6 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      className="group relative cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-caramel"
    >
      {/* Floating Cheers! badge */}
      <motion.div
        animate={
          reduceMotion
            ? undefined
            : { y: [0, -6, 0], rotate: [-2, 3, -2], scale: [1, 1.05, 1] }
        }
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute right-[2%] top-[-2%] z-20 flex items-center gap-1.5 rounded-full border border-white/40 bg-[#fff8ed]/95 px-3.5 py-1.5 text-xs font-extrabold text-espresso shadow-xl shadow-black/25 sm:px-4 sm:py-2"
      >
        <Sparkles size={14} className="text-caramel" aria-hidden="true" />
        Cheers!
      </motion.div>

      <svg
        viewBox="0 0 260 280"
        className="h-full w-full overflow-visible drop-shadow-[0_18px_24px_rgba(10,4,1,0.62)]"
      >
        <defs>
          <radialGradient id={`${uid}-bean-body`} cx="38%" cy="28%" r="68%">
            <stop offset="0%" stopColor="#8a4f2b" />
            <stop offset="28%" stopColor="#5c2f16" />
            <stop offset="68%" stopColor="#35180a" />
            <stop offset="100%" stopColor="#1b0a04" />
          </radialGradient>
          <linearGradient id={`${uid}-bean-rim`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#c47b49" stopOpacity="0.65" />
            <stop offset="50%" stopColor="#5c2f16" stopOpacity="0" />
            <stop offset="100%" stopColor="#9e5a30" stopOpacity="0.35" />
          </linearGradient>
          <linearGradient id={`${uid}-glove`} x1="0.2" y1="0" x2="0.8" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="62%" stopColor="#efe5d8" />
            <stop offset="100%" stopColor="#c9b7a2" />
          </linearGradient>
          <linearGradient id={`${uid}-shoe`} x1="0.2" y1="0" x2="0.8" y2="1">
            <stop offset="0%" stopColor="#fffdf9" />
            <stop offset="60%" stopColor="#eadfce" />
            <stop offset="100%" stopColor="#bfa992" />
          </linearGradient>
          <linearGradient id={`${uid}-tea-glass`} x1="0" y1="0" x2="1" y2="0.9">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.68" />
            <stop offset="45%" stopColor="#fff7ec" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#e5d4be" stopOpacity="0.54" />
          </linearGradient>
          <linearGradient id={`${uid}-tea-liquid`} x1="0.2" y1="0" x2="0.8" y2="1">
            <stop offset="0%" stopColor="#e69a40" />
            <stop offset="55%" stopColor="#b85d19" />
            <stop offset="100%" stopColor="#752f09" />
          </linearGradient>
          <linearGradient id={`${uid}-tea-steam`} x1="0.5" y1="1" x2="0.5" y2="0">
            <stop offset="0%" stopColor="#fff3e0" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#fff8f0" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Ground contact shadow */}
        <ellipse cx="118" cy="258" rx="64" ry="12" fill="#090301" opacity="0.58" />

        {/* Cool Standing Legs & White Sneakers */}
        <g>
          <path d="M96 196c-4 18-6 31-8 41" fill="none" stroke="#251007" strokeWidth="12" strokeLinecap="round" />
          <g transform="translate(64 232) rotate(5)">
            <path d="M2 17c0-11 11-18 24-18 10 0 18 6 19 16 1 5-3 9-10 9H10c-6 0-8-2-8-7Z" fill={`url(#${uid}-shoe)`} />
            <path d="M2 20c0 3 2 5 8 5h25c7 0 11-2 10-5" fill="#bfa890" />
            <path d="M18 5h11m-10 5h10" stroke="#9b836c" strokeWidth="2" strokeLinecap="round" />
          </g>

          <path d="M138 196c3 18 4 32 5 42" fill="none" stroke="#251007" strokeWidth="12" strokeLinecap="round" />
          <g transform="translate(132 232)">
            <path d="M0 15c1-10 9-16 19-16 13 0 24 7 24 18 0 5-2 7-8 7H9c-7 0-10-4-9-9Z" fill={`url(#${uid}-shoe)`} />
            <path d="M0 20c-1 3 2 5 9 5h26c6 0 8-2 8-5" fill="#bfa890" />
            <path d="M16 5h11m-11 5h10" stroke="#9b836c" strokeWidth="2" strokeLinecap="round" />
          </g>
        </g>

        {/* Left Arm resting coolly beside the giant coffee cup */}
        <g>
          <path
            d="M66 136c-18 2-28 15-26 32 2 10 9 15 17 16"
            fill="none"
            stroke="#251007"
            strokeWidth="11"
            strokeLinecap="round"
          />
          <g transform="translate(36 170) rotate(-12)">
            <path
              d="M8 18c5 0 9-4 9-8s-3-7-7-7c2-4-1-9-5-9-3 0-6 2-7 4-2-3-5-3-8-1-3 2-4 6-2 10-4 2-4 6-2 10 2 3 6 5 12 4 4 1 7 0 10-3Z"
              fill={`url(#${uid}-glove)`}
            />
            <ellipse cx="4" cy="18" rx="7" ry="3.5" fill="#d9cab7" />
          </g>
        </g>

        {/* Realistic Dark Roasted Coffee Bean Body */}
        <path
          d="M118 48c40 0 66 35 66 80s-26 80-66 80-66-35-66-80 26-80 66-80Z"
          fill={`url(#${uid}-bean-body)`}
        />
        <path
          d="M118 48c40 0 66 35 66 80s-26 80-66 80-66-35-66-80 26-80 66-80Z"
          fill="none"
          stroke={`url(#${uid}-bean-rim)`}
          strokeWidth="3"
        />

        {/* Signature Coffee Bean Seam */}
        <path
          d="M121 52c-7 21-8 41-2 61 6 21 5 44-4 66-2 8-2 16-1 25"
          fill="none"
          stroke="#140602"
          strokeWidth="6.5"
          strokeLinecap="round"
          opacity="0.88"
        />
        <path
          d="M124 54c-6 20-7 40-1 60 6 20 5 43-4 65"
          fill="none"
          stroke="#8e5430"
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.55"
        />

        {/* Roasted sheen */}
        <ellipse cx="86" cy="84" rx="13" ry="22" transform="rotate(-18 86 84)" fill="#b36d3e" opacity="0.22" />
        <circle cx="78" cy="72" r="4" fill="#d99a69" opacity="0.28" />

        {/* Cool Expressive Face */}
        <path d="M77 91c7-7 18-8 26-3" fill="none" stroke="#1e0b04" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M133 88c8-5 19-4 26 3" fill="none" stroke="#1e0b04" strokeWidth="4.5" strokeLinecap="round" />

        {/* Happy / Blinking Eyes */}
        <g className={reduceMotion ? undefined : 'bean-blink'}>
          {hovered ? (
            <>
              <path d="M78 112c6-9 17-9 24 0" fill="none" stroke="#170703" strokeWidth="5.2" strokeLinecap="round" />
              <path d="M134 112c7-9 18-9 24 0" fill="none" stroke="#170703" strokeWidth="5.2" strokeLinecap="round" />
            </>
          ) : (
            <>
              <ellipse cx="91" cy="111" rx="11" ry="12" fill="#fffaf3" />
              <ellipse cx="145" cy="111" rx="11" ry="12" fill="#fffaf3" />
              <circle cx="92" cy="111" r="6" fill="#230e06" />
              <circle cx="144" cy="111" r="6" fill="#230e06" />
              <circle cx="94.5" cy="108" r="2.4" fill="#ffffff" />
              <circle cx="146.5" cy="108" r="2.4" fill="#ffffff" />
            </>
          )}
        </g>

        <ellipse cx="73" cy="127" rx="8" ry="4.5" fill="#c96b4b" opacity="0.38" />
        <ellipse cx="163" cy="127" rx="8" ry="4.5" fill="#c96b4b" opacity="0.38" />

        {/* Big Cheerful Smile + Tongue */}
        <path
          d="M85 134c18 6 48 6 66 0-3 24-16 37-33 37s-30-13-33-37Z"
          fill="#160602"
        />
        <path
          d="M100 155c9-7 27-7 36 0-4 9-11 13-18 13s-14-4-18-13Z"
          fill="#df6f5c"
        />

        {/* Right Arm Continuously Raising Steaming Cup of Tea ("Cheers!" infinite action) */}
        <motion.g
          animate={
            reduceMotion
              ? undefined
              : {
                  rotate: [0, -10, 4, -10, 0],
                  y: [0, -10, -2, -10, 0],
                }
          }
          transition={{
            duration: 2.2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{ transformOrigin: '174px 136px' }}
        >
          {/* Arm extending to the right */}
          <path d="M174 136c20-4 32-16 36-34" fill="none" stroke="#251007" strokeWidth="11" strokeLinecap="round" />

          {/* Steaming Glass Cup of Hot Golden Tea */}
          <g transform="translate(182 40)">
            <g aria-hidden="true" opacity={reduceMotion ? 0.25 : 1}>
              <path
                className="coffee-hero-steam"
                d="M28 16c-10-14 10-24-2-40-6-8-2-16 5-22 4 10-4 18 4 30 8 14-6 24-7 32Z"
                fill={`url(#${uid}-tea-steam)`}
              />
              <path
                className="coffee-hero-steam coffee-hero-steam-two"
                d="M44 14c-8-14 12-24 0-40-6-8 0-16 6-22 3 10-5 18 3 30 8 14-5 24-9 32Z"
                fill={`url(#${uid}-tea-steam)`}
              />
            </g>

            <path
              d="M8 18h54l-6 46c-1 6-6 9-21 9s-20-3-21-9L8 18Z"
              fill={`url(#${uid}-tea-glass)`}
              stroke="#fff8ee"
              strokeOpacity="0.65"
              strokeWidth="1.5"
            />
            <path
              d="M12 29h46l-5 33c-1 4-5 7-18 7s-17-3-18-7l-5-33Z"
              fill={`url(#${uid}-tea-liquid)`}
            />
            <ellipse cx="35" cy="29" rx="23" ry="5" fill="#f0a852" opacity="0.9" />
            <ellipse cx="35" cy="18" rx="27" ry="5.5" fill="none" stroke="#fffaf2" strokeOpacity="0.82" strokeWidth="1.8" />
            <path d="M16 25l4 36" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="3" strokeLinecap="round" />
          </g>

          {/* White Cartoon Glove Gripping the Tea Cup */}
          <g transform="translate(212 68)">
            <path
              d="M12 26c7 0 12-4 12-10s-4-9-9-9c2-5-1-11-7-11-4 0-7 2-8 5-2-3-7-4-10-2-4 2-5 8-3 12-4 2-5 8-3 12 2 4 8 6 15 5 5 1 9 0 13-2Z"
              fill={`url(#${uid}-glove)`}
            />
            <ellipse cx="6" cy="26" rx="9" ry="4" fill="#d9cab7" />
          </g>
        </motion.g>
      </svg>
    </motion.div>
  )
}

export function CoffeeHeroScene() {
  const reduceMotion = useReducedMotion()

  return (
    <div className="relative mx-auto aspect-[1.15] w-full max-w-[840px] overflow-visible">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[6%_10%_6%_4%] rounded-full bg-[#b87545]/24 blur-3xl"
      />

      {/* Giant Real Coffee Cup — Larger realistic centerpiece */}
      <motion.div
        animate={reduceMotion ? undefined : { y: [0, -5, 0] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
        className="relative z-10 mr-auto h-full w-[90%] -translate-x-[3%] sm:w-[94%] sm:-translate-x-[5%]"
      >
        <RealisticCoffeeCup reduceMotion={reduceMotion} />
      </motion.div>

      {/* Single Cool Coffee Bean Character — Always visible on the RIGHT of the coffee cup with infinite Cheers! action */}
      <div className="absolute bottom-[4%] right-[3%] z-20 w-[29%] min-w-[112px] max-w-[250px] sm:right-[1%] sm:w-[32%]">
        <CoolCheeringBean reduceMotion={reduceMotion} />
      </div>
    </div>
  )
}
