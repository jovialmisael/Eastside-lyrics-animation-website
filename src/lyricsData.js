/* Eastside — Synced Lyrics + Scene Images + Per-Line Animations */

// Scene image paths (in public/scenes/)
const IMG = {
  city: '/scenes/eastside_city.png',
  love: '/scenes/young_love.png',
  hands: '/scenes/holding_hands.png',
  bus: '/scenes/bus_night.png',
  window: '/scenes/window_sneak.png',
  corvette: '/scenes/blue_corvette.png',
  coast: '/scenes/ocean_coast.png',
  road: '/scenes/open_road.png',
  grown: '/scenes/grown_up.png',
};

// Smooth cinematic easing curves
const EASE = {
  smooth: [0.25, 0.46, 0.45, 0.94],
  cinematic: [0.76, 0, 0.24, 1],
  gentle: [0.16, 1, 0.3, 1],
  elastic: [0.34, 1.2, 0.64, 1],
};

// Per-line animation — each matches the MEANING of the lyric
const A = {
  // Title: majestic scale reveal
  titleReveal: {
    initial: { scale: 0.4, opacity: 0, filter: 'blur(24px)' },
    animate: { scale: 1, opacity: 1, filter: 'blur(0px)' },
    exit: { scale: 1.3, opacity: 0, filter: 'blur(16px)' },
    transition: { duration: 1.6, ease: EASE.gentle },
  },
  // Soft whisper fade
  whisperFade: {
    initial: { opacity: 0, filter: 'blur(6px)' },
    animate: { opacity: 0.7, filter: 'blur(0px)' },
    exit: { opacity: 0, filter: 'blur(4px)' },
    transition: { duration: 0.8, ease: EASE.smooth },
  },
  // "fell in love" — gentle falling motion
  fallDown: {
    initial: { y: -60, opacity: 0, filter: 'blur(6px)' },
    animate: { y: 0, opacity: 1, filter: 'blur(0px)' },
    exit: { y: 30, opacity: 0, filter: 'blur(4px)' },
    transition: { duration: 0.9, ease: EASE.smooth },
  },
  // "hold hands" — two halves come together softly
  gentleRise: {
    initial: { y: 40, opacity: 0, filter: 'blur(4px)' },
    animate: { y: 0, opacity: 1, filter: 'blur(0px)' },
    exit: { y: -20, opacity: 0, filter: 'blur(3px)' },
    transition: { duration: 0.85, ease: EASE.smooth },
  },
  // "grew up" — scale from small to full
  growUp: {
    initial: { scale: 0.7, opacity: 0, filter: 'blur(4px)' },
    animate: { scale: 1, opacity: 1, filter: 'blur(0px)' },
    exit: { scale: 1.1, opacity: 0, filter: 'blur(3px)' },
    transition: { duration: 0.9, ease: EASE.gentle },
  },
  // "kiss underneath the light" — glow reveal
  glowReveal: {
    initial: { opacity: 0, filter: 'blur(8px) brightness(1.5)' },
    animate: { opacity: 1, filter: 'blur(0px) brightness(1)' },
    exit: { opacity: 0, filter: 'blur(6px) brightness(0.8)' },
    transition: { duration: 1.0, ease: EASE.smooth },
  },
  // "daddy didn't like me" — subtle tension, slight shake
  tensionSlide: {
    initial: { x: -30, opacity: 0, filter: 'blur(3px)' },
    animate: { x: 0, opacity: 1, filter: 'blur(0px)' },
    exit: { x: 15, opacity: 0, filter: 'blur(3px)' },
    transition: { duration: 0.75, ease: EASE.cinematic },
  },
  // "sneak out late" — stealthy slide from side
  sneakIn: {
    initial: { x: 80, opacity: 0, filter: 'blur(4px)' },
    animate: { x: 0, opacity: 1, filter: 'blur(0px)' },
    exit: { x: -40, opacity: 0, filter: 'blur(3px)' },
    transition: { duration: 0.8, ease: EASE.cinematic },
  },
  // "Eastside" — wide panoramic wipe
  panoramicWipe: {
    initial: { x: -120, opacity: 0, scaleX: 0.9 },
    animate: { x: 0, opacity: 1, scaleX: 1 },
    exit: { x: 80, opacity: 0, scaleX: 0.95 },
    transition: { duration: 0.9, ease: EASE.cinematic },
  },
  // "sun don't set" — rising from below like a sunrise
  sunRise: {
    initial: { y: 50, opacity: 0, filter: 'blur(4px)' },
    animate: { y: 0, opacity: 1, filter: 'blur(0px)' },
    exit: { y: -30, opacity: 0, filter: 'blur(3px)' },
    transition: { duration: 0.85, ease: EASE.gentle },
  },
  // "ride / Corvette" — horizontal motion, sense of speed
  driveBy: {
    initial: { x: -100, opacity: 0 },
    animate: { x: 0, opacity: 1 },
    exit: { x: 100, opacity: 0 },
    transition: { duration: 0.7, ease: EASE.cinematic },
  },
  // "leave tonight / anywhere" — expanding freedom
  expandFree: {
    initial: { scale: 0.85, opacity: 0, filter: 'blur(6px)' },
    animate: { scale: 1, opacity: 1, filter: 'blur(0px)' },
    exit: { scale: 1.15, opacity: 0, filter: 'blur(4px)' },
    transition: { duration: 0.9, ease: EASE.gentle },
  },
  // "coast / sea" — wave-like motion
  waveSway: {
    initial: { y: 35, x: -20, opacity: 0, rotate: -1 },
    animate: { y: 0, x: 0, opacity: 1, rotate: 0 },
    exit: { y: -25, x: 20, opacity: 0, rotate: 1 },
    transition: { duration: 0.9, ease: EASE.smooth },
  },
  // "take my hand / come with me" — reaching forward
  reachOut: {
    initial: { scale: 0.9, y: 20, opacity: 0 },
    animate: { scale: 1, y: 0, opacity: 1 },
    exit: { scale: 1.05, y: -15, opacity: 0 },
    transition: { duration: 0.8, ease: EASE.smooth },
  },
  // Chorus — confident, bold reveal
  chorusBold: {
    initial: { scale: 1.3, opacity: 0, filter: 'blur(12px)' },
    animate: { scale: 1, opacity: 1, filter: 'blur(0px)' },
    exit: { scale: 0.85, opacity: 0, filter: 'blur(6px)' },
    transition: { duration: 0.65, ease: EASE.gentle },
  },
  // "line through it" — horizontal strike
  strikeThrough: {
    initial: { x: -80, opacity: 0, scaleX: 0.85 },
    animate: { x: 0, opacity: 1, scaleX: 1 },
    exit: { x: 60, opacity: 0, scaleX: 0.9 },
    transition: { duration: 0.7, ease: EASE.cinematic },
  },
  // "heart" — pulse in gently
  heartPulse: {
    initial: { scale: 0.8, opacity: 0, filter: 'blur(4px)' },
    animate: { scale: 1, opacity: 1, filter: 'blur(0px)' },
    exit: { scale: 1.1, opacity: 0, filter: 'blur(3px)' },
    transition: { duration: 0.75, ease: EASE.elastic },
  },
  // "come away" — drifting away gently
  driftAway: {
    initial: { x: 40, y: 20, opacity: 0 },
    animate: { x: 0, y: 0, opacity: 1 },
    exit: { x: -50, y: -15, opacity: 0 },
    transition: { duration: 0.85, ease: EASE.smooth },
  },
  // "run away" — fast, urgent motion
  runFast: {
    initial: { x: -150, opacity: 0 },
    animate: { x: 0, opacity: 1 },
    exit: { x: 150, opacity: 0 },
    transition: { duration: 0.5, ease: EASE.cinematic },
  },
  // "seventeen" — nostalgic letterspace expand
  nostalgicType: {
    initial: { opacity: 0, letterSpacing: '0.3em', filter: 'blur(6px)' },
    animate: { opacity: 1, letterSpacing: '-0.01em', filter: 'blur(0px)' },
    exit: { opacity: 0, letterSpacing: '0.15em', filter: 'blur(4px)' },
    transition: { duration: 1.0, ease: EASE.smooth },
  },
  // "pressure / serious" — weight pressing down
  pressDown: {
    initial: { y: -40, opacity: 0, scaleY: 1.1 },
    animate: { y: 0, opacity: 1, scaleY: 1 },
    exit: { y: 20, opacity: 0, scaleY: 0.95 },
    transition: { duration: 0.8, ease: EASE.smooth },
  },
  // "thinking back" — slow, reflective fade
  reflectFade: {
    initial: { opacity: 0, filter: 'blur(8px)', scale: 1.05 },
    animate: { opacity: 1, filter: 'blur(0px)', scale: 1 },
    exit: { opacity: 0, filter: 'blur(6px)', scale: 0.97 },
    transition: { duration: 1.1, ease: EASE.smooth },
  },
  // Outro fade — slow, peaceful dissolution
  outroFade: {
    initial: { opacity: 0, y: 15, filter: 'blur(4px)' },
    animate: { opacity: 0.9, y: 0, filter: 'blur(0px)' },
    exit: { opacity: 0, y: -10, filter: 'blur(6px)' },
    transition: { duration: 1.0, ease: EASE.smooth },
  },
};

export const LYRICS = [
  // ── Intro ──
  { id: 1,  time: 1.00,   text: "Eastside", sub: "benny blanco · Halsey · Khalid", section: "intro", img: IMG.city, anim: A.titleReveal },
  { id: 2,  time: 7.60,   text: "Uh", section: "intro", img: IMG.city, anim: A.whisperFade },
  { id: 3,  time: 9.59,   text: "Yeah, yeah", section: "intro", img: IMG.city, anim: A.whisperFade },

  // ── Verse 1 (Khalid) ──
  { id: 4,  time: 11.12,  text: "When I was young, I fell in love", section: "verse1", img: IMG.love, anim: A.fallDown },
  { id: 5,  time: 13.13,  text: "We used to hold hands, man, that was enough", section: "verse1", img: IMG.hands, anim: A.gentleRise },
  { id: 6,  time: 15.61,  text: "Then we grew up, started to touch", section: "verse1", img: IMG.love, anim: A.growUp },
  { id: 7,  time: 18.38,  text: "Used to kiss underneath the light on the back of the bus", section: "verse1", img: IMG.bus, anim: A.glowReveal },
  { id: 8,  time: 21.12,  text: "I know your daddy didn't like me much", section: "verse1", img: IMG.love, anim: A.tensionSlide },
  { id: 9,  time: 23.63,  text: "And he didn't believe me when I said you were the one", section: "verse1", img: IMG.love, anim: A.gentleRise },
  { id: 10, time: 26.38,  text: "Oh, every day she found a way out of the window to sneak out late", section: "verse1", img: IMG.window, anim: A.sneakIn },

  // ── Pre-Chorus (Khalid) ──
  { id: 11, time: 30.63,  text: "She used to meet me on the Eastside", section: "prechorus", img: IMG.city, anim: A.panoramicWipe },
  { id: 12, time: 33.11,  text: "In the city where the sun don't set", section: "prechorus", img: IMG.city, anim: A.sunRise },
  { id: 13, time: 35.88,  text: "And every day you know that we ride", section: "prechorus", img: IMG.corvette, anim: A.driveBy },
  { id: 14, time: 37.88,  text: "Through the backstreets of a blue Corvette", section: "prechorus", img: IMG.corvette, anim: A.driveBy },
  { id: 15, time: 41.36,  text: "Baby, you know I just wanna leave tonight", section: "prechorus", img: IMG.road, anim: A.expandFree },
  { id: 16, time: 44.37,  text: "We can go anywhere we want", section: "prechorus", img: IMG.road, anim: A.expandFree },
  { id: 17, time: 46.87,  text: "Drive down to the coast, jump in the seat", section: "prechorus", img: IMG.coast, anim: A.waveSway },
  { id: 18, time: 49.61,  text: "Just take my hand and come with me", section: "prechorus", img: IMG.hands, anim: A.reachOut },

  // ── Chorus (Khalid) ──
  { id: 19, time: 52.88,  text: "We can do anything if we put our minds to it", section: "chorus", img: IMG.road, anim: A.chorusBold },
  { id: 20, time: 55.86,  text: "Take your whole life then you put a line through it", section: "chorus", img: IMG.road, anim: A.strikeThrough },
  { id: 21, time: 58.63,  text: "My love is yours if you're willing to take it", section: "chorus", img: IMG.love, anim: A.reachOut },
  { id: 22, time: 61.14,  text: "Give me your heart 'cause I ain't gonna break it", section: "chorus", img: IMG.love, anim: A.heartPulse },
  { id: 23, time: 63.62,  text: "So come away, starting today", section: "chorus", img: IMG.coast, anim: A.driftAway },
  { id: 24, time: 66.38,  text: "Start a new life, together in a different place", section: "chorus", img: IMG.coast, anim: A.expandFree },
  { id: 25, time: 68.87,  text: "We know that love is how all these ideas came to be", section: "chorus", img: IMG.love, anim: A.gentleRise },
  { id: 26, time: 71.38,  text: "So baby, run away with me", section: "chorus", img: IMG.road, anim: A.runFast },

  // ── Verse 2 (Halsey) ──
  { id: 27, time: 74.12,  text: "Seventeen and we got a dream to have a family", section: "verse2", img: IMG.love, anim: A.nostalgicType },
  { id: 28, time: 77.86,  text: "A house and everything in between", section: "verse2", img: IMG.grown, anim: A.gentleRise },
  { id: 29, time: 79.62,  text: "And then, oh, suddenly we turned twenty-three", section: "verse2", img: IMG.grown, anim: A.growUp },
  { id: 30, time: 82.12,  text: "Now we got pressure for taking our life more seriously", section: "verse2", img: IMG.grown, anim: A.pressDown },
  { id: 31, time: 84.62,  text: "We got our dead-end jobs and got bills to pay", section: "verse2", img: IMG.grown, anim: A.tensionSlide },
  { id: 32, time: 87.62,  text: "Have old friends and know our enemies", section: "verse2", img: IMG.grown, anim: A.reflectFade },
  { id: 33, time: 90.13,  text: "Now I, I'm thinking back to when I was young", section: "verse2", img: IMG.love, anim: A.reflectFade },
  { id: 34, time: 92.87,  text: "Back to the day when I was falling in love", section: "verse2", img: IMG.love, anim: A.fallDown },

  // ── Pre-Chorus 2 (Halsey) ──
  { id: 35, time: 94.88,  text: "He used to meet me on the Eastside", section: "prechorus2", img: IMG.city, anim: A.panoramicWipe },
  { id: 36, time: 96.62,  text: "In the city where the sun don't set", section: "prechorus2", img: IMG.city, anim: A.sunRise },
  { id: 37, time: 99.88,  text: "And every day you know where we ride", section: "prechorus2", img: IMG.corvette, anim: A.driveBy },
  { id: 38, time: 101.88, text: "Through the backstreets in a blue Corvette", section: "prechorus2", img: IMG.corvette, anim: A.driveBy },
  { id: 39, time: 105.37, text: "And baby, you know I just wanna leave tonight", section: "prechorus2", img: IMG.road, anim: A.expandFree },
  { id: 40, time: 108.64, text: "We can go anywhere we want", section: "prechorus2", img: IMG.road, anim: A.expandFree },
  { id: 41, time: 110.62, text: "Drive down to the coast, jump in the sea", section: "prechorus2", img: IMG.coast, anim: A.waveSway },
  { id: 42, time: 112.62, text: "Just take my hand and come with me", section: "prechorus2", img: IMG.hands, anim: A.reachOut },

  // ── Chorus 2 (Halsey & Khalid) ──
  { id: 43, time: 116.62, text: "Singing", section: "chorus2", img: IMG.love, anim: A.whisperFade },
  { id: 44, time: 117.37, text: "We can do anything if we put our minds to it", section: "chorus2", img: IMG.road, anim: A.chorusBold },
  { id: 45, time: 120.13, text: "Take your whole life then you put a line through it", section: "chorus2", img: IMG.road, anim: A.strikeThrough },
  { id: 46, time: 122.62, text: "My love is yours if you're willing to take it", section: "chorus2", img: IMG.love, anim: A.reachOut },
  { id: 47, time: 124.87, text: "Give me your heart 'cause I ain't gonna break it", section: "chorus2", img: IMG.love, anim: A.heartPulse },
  { id: 48, time: 127.63, text: "So come away, starting today", section: "chorus2", img: IMG.coast, anim: A.driftAway },
  { id: 49, time: 129.87, text: "Start a new life, together in a different place", section: "chorus2", img: IMG.coast, anim: A.expandFree },
  { id: 50, time: 132.12, text: "We know that love is how all these ideas came to be", section: "chorus2", img: IMG.love, anim: A.gentleRise },
  { id: 51, time: 135.62, text: "So baby, run away with me", section: "chorus2", img: IMG.road, anim: A.runFast },

  // ── Outro ──
  { id: 52, time: 139.11, text: "Run away, now", section: "outro", img: IMG.road, anim: A.runFast },
  { id: 53, time: 140.12, text: "Run away, now", section: "outro", img: IMG.road, anim: A.runFast },
  { id: 54, time: 141.62, text: "Run away, now", section: "outro", img: IMG.road, anim: A.runFast },
  { id: 55, time: 144.37, text: "Run away, now", section: "outro", img: IMG.coast, anim: A.runFast },
  { id: 56, time: 145.62, text: "Run away, now", section: "outro", img: IMG.coast, anim: A.runFast },
  { id: 57, time: 146.63, text: "Run away, now", section: "outro", img: IMG.coast, anim: A.runFast },
  { id: 58, time: 148.63, text: "He used to meet me on the Eastside", section: "outro", img: IMG.city, anim: A.outroFade },
  { id: 59, time: 152.37, text: "She used to meet me on the Eastside", section: "outro", img: IMG.city, anim: A.outroFade },
  { id: 60, time: 157.37, text: "He used to meet me on the Eastside", section: "outro", img: IMG.city, anim: A.outroFade },
  { id: 61, time: 162.87, text: "She used to meet me on the Eastside", section: "outro", img: IMG.city, anim: A.outroFade },
  { id: 62, time: 165.87, text: "In the city where the sun don't set", section: "outro", img: IMG.city, anim: A.outroFade },
];
