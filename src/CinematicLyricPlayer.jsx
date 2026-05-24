import { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LYRICS } from './lyricsData';

/* ── Word-by-word stagger reveal ────────────────────────── */
function AnimatedWords({ text, section }) {
  const isChorus = section?.includes('chorus');
  return (
    <span style={{ display: 'inline-flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0 0.35em' }}>
      {text.split(' ').map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: isChorus ? 0.35 : 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
          style={{ display: 'inline-block' }}
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}

function fmt(s) {
  if (!s || isNaN(s)) return '0:00';
  return `${Math.floor(s / 60)}:${Math.floor(s % 60).toString().padStart(2, '0')}`;
}

/* ═══════════════════════════════════════════════════════════ */
export default function CinematicLyricPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [started, setStarted] = useState(false);
  const [audioError, setAudioError] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    let idx = -1;
    for (let i = LYRICS.length - 1; i >= 0; i--) {
      if (currentTime >= LYRICS[i].time) { idx = i; break; }
    }
    if (idx !== activeIndex) setActiveIndex(idx);
  }, [currentTime, activeIndex]);

  const handleTimeUpdate = useCallback(() => {
    if (audioRef.current) setCurrentTime(audioRef.current.currentTime);
  }, []);

  const handlePlay = useCallback(() => {
    if (!audioRef.current) return;
    setStarted(true); setIsPlaying(true);
    audioRef.current.play().catch(() => {});
  }, []);

  const handleEnded = useCallback(() => {
    setIsPlaying(false); setActiveIndex(-1); setStarted(false);
    if (audioRef.current) audioRef.current.currentTime = 0;
  }, []);

  const togglePause = useCallback(() => {
    if (!audioRef.current) return;
    if (isPlaying) { audioRef.current.pause(); setIsPlaying(false); }
    else { audioRef.current.play().catch(() => {}); setIsPlaying(true); }
  }, [isPlaying]);

  const progress = duration ? (currentTime / duration) * 100 : 0;
  const activeLyric = activeIndex >= 0 ? LYRICS[activeIndex] : null;
  const section = activeLyric?.section || 'intro';
  const animStyle = activeLyric?.anim || { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 0.6 } };
  const sceneImg = activeLyric?.img || null;

  const sectionLabel = useMemo(() => {
    if (!activeLyric) return '';
    const s = activeLyric.section;
    if (s === 'verse1' || s === 'prechorus' || s === 'chorus') return 'Khalid';
    if (s === 'verse2' || s === 'prechorus2') return 'Halsey';
    if (s === 'chorus2' || s === 'outro') return 'Halsey & Khalid';
    return '';
  }, [activeLyric]);

  return (
    <div style={{
      position: 'fixed', inset: 0, background: '#050505', overflow: 'hidden',
      cursor: started ? 'default' : 'pointer',
      fontFamily: "'Outfit','Inter',-apple-system,sans-serif",
    }}>
      <audio
        ref={audioRef}
        src="/benny blanco, Halsey & Khalid – Eastside (official video).mp3"
        preload="auto"
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={() => { if (audioRef.current) setDuration(audioRef.current.duration); }}
        onEnded={handleEnded}
        onError={() => setAudioError(true)}
      />

      {/* ── Scene background image ── */}
      <AnimatePresence mode="wait">
        {sceneImg && started && (
          <motion.div
            key={sceneImg}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 0.35, scale: 1 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 2.0, ease: [0.25, 0.46, 0.45, 0.94] }}
            style={{
              position: 'absolute', inset: '-8%', zIndex: 0,
              backgroundImage: `url(${sceneImg})`,
              backgroundSize: 'cover', backgroundPosition: 'center',
              filter: 'brightness(0.6) saturate(0.8)',
            }}
          />
        )}
      </AnimatePresence>

      {/* Dark overlay for readability */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none',
        background: started
          ? 'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.65) 100%)'
          : 'radial-gradient(ellipse at 50% 60%, #0d1b2a 0%, #050508 70%)',
      }} />

      {/* Film grain */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 2, pointerEvents: 'none',
        opacity: 0.04, mixBlendMode: 'overlay',
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        backgroundSize: '128px',
      }} />

      {/* Letterbox bars */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '7vh', background: 'linear-gradient(to bottom, #000 0%, transparent 100%)', zIndex: 5, pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '7vh', background: 'linear-gradient(to top, #000 0%, transparent 100%)', zIndex: 5, pointerEvents: 'none' }} />

      {/* ── START SCREEN ── */}
      <AnimatePresence>
        {!started && (
          <motion.div
            key="start" initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.08, filter: 'blur(20px)' }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
            onClick={handlePlay}
            style={{ position: 'absolute', inset: 0, zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20 }}
          >
            <motion.p initial={{ y: 15, opacity: 0 }} animate={{ y: 0, opacity: 0.3 }} transition={{ duration: 0.8, delay: 0.2 }}
              style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.25em', textTransform: 'uppercase', color: '#fff' }}>Lyric Video</motion.p>
            <motion.h1 initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1.2, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              style={{ fontSize: 'clamp(52px, 12vw, 140px)', fontWeight: 900, letterSpacing: '-0.05em', lineHeight: 1, color: '#fff', textShadow: '0 0 120px rgba(255,160,60,0.15)' }}>Eastside</motion.h1>
            <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 0.35 }} transition={{ duration: 0.8, delay: 0.7 }}
              style={{ fontSize: 'clamp(12px, 2vw, 17px)', fontWeight: 400, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#fff' }}>benny blanco · Halsey · Khalid</motion.p>
            <motion.div initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.5, delay: 1.1, type: 'spring', damping: 15 }}
              whileHover={{ scale: 1.12, borderColor: 'rgba(255,180,80,0.5)' }} whileTap={{ scale: 0.9 }}
              style={{ width: 76, height: 76, borderRadius: '50%', border: '2px solid rgba(255,255,255,0.15)', background: 'rgba(255,255,255,0.04)', backdropFilter: 'blur(20px)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: 24, cursor: 'pointer' }}>
              <svg width="26" height="26" viewBox="0 0 24 24" fill="#fff"><path d="M8 5.14v14l11-7-11-7z" /></svg>
            </motion.div>
            {audioError && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 0.25 }} style={{ fontSize: 11, color: '#fff', marginTop: 8 }}>Drop <strong>eastside.mp3</strong> into /public</motion.p>}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── LYRIC DISPLAY ── */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 3, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 clamp(24px, 8vw, 120px)', perspective: '1200px' }}>
        <AnimatePresence mode="wait">
          {activeLyric && started && sectionLabel && (
            <motion.p key={`label-${section}`} initial={{ opacity: 0, y: -8 }} animate={{ opacity: 0.25, y: 0 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: 0.5 }}
              style={{ position: 'absolute', top: 'clamp(40px, 8vh, 80px)', fontSize: 11, fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#fff' }}>{sectionLabel}</motion.p>
          )}
        </AnimatePresence>

        <AnimatePresence mode="wait">
          {activeLyric && started && (
            <motion.div key={activeLyric.id} initial={animStyle.initial} animate={animStyle.animate} exit={animStyle.exit} transition={animStyle.transition}
              style={{ textAlign: 'center', willChange: 'transform, opacity, filter' }}>
              {activeIndex === 0 ? (
                <div>
                  <motion.h1 style={{ fontSize: 'clamp(52px, 12vw, 140px)', fontWeight: 900, letterSpacing: '-0.05em', lineHeight: 1, color: '#fff', textShadow: '0 0 100px rgba(255,160,60,0.12)' }}>
                    <AnimatedWords text={activeLyric.text} section={section} />
                  </motion.h1>
                  {activeLyric.sub && (
                    <motion.p initial={{ opacity: 0, y: 15 }} animate={{ opacity: 0.3, y: 0 }} transition={{ duration: 0.8, delay: 0.5 }}
                      style={{ fontSize: 'clamp(11px, 1.5vw, 16px)', fontWeight: 400, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#fff', marginTop: 'clamp(12px, 2vh, 24px)' }}>{activeLyric.sub}</motion.p>
                  )}
                </div>
              ) : (
                <h2 style={{
                  fontSize: section.includes('chorus') ? 'clamp(30px, 6.5vw, 78px)' : 'clamp(26px, 5.5vw, 68px)',
                  fontWeight: section.includes('chorus') ? 800 : 700,
                  letterSpacing: '-0.02em', lineHeight: 1.2, color: '#fff',
                  textShadow: section.includes('chorus') ? '0 0 80px rgba(255,180,80,0.08)' : '0 0 60px rgba(255,255,255,0.04)',
                }}>
                  <AnimatedWords text={activeLyric.text} section={section} />
                </h2>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── Bottom controls ── */}
      <AnimatePresence>
        {started && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            style={{ position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 8, padding: '0 clamp(20px, 4vw, 50px) clamp(14px, 2.5vh, 28px)', display: 'flex', alignItems: 'center', gap: 14 }}>
            <motion.button onClick={togglePause} whileHover={{ scale: 1.15 }} whileTap={{ scale: 0.9 }}
              style={{ width: 34, height: 34, borderRadius: '50%', border: 'none', background: 'rgba(255,255,255,0.06)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0 }}>
              {isPlaying
                ? <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1" /><rect x="14" y="4" width="4" height="16" rx="1" /></svg>
                : <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.14v14l11-7-11-7z" /></svg>}
            </motion.button>
            <div style={{ flex: 1, height: 3, background: 'rgba(255,255,255,0.06)', borderRadius: 2, overflow: 'hidden', cursor: 'pointer' }}
              onClick={(e) => { if (!audioRef.current || !duration) return; const r = e.currentTarget.getBoundingClientRect(); audioRef.current.currentTime = ((e.clientX - r.left) / r.width) * duration; }}>
              <motion.div style={{ height: '100%', borderRadius: 2, background: 'rgba(255,255,255,0.4)', width: `${progress}%` }} layout transition={{ duration: 0.15 }} />
            </div>
            <span style={{ fontSize: 11, fontWeight: 500, color: 'rgba(255,255,255,0.2)', fontVariantNumeric: 'tabular-nums', letterSpacing: '0.04em', flexShrink: 0 }}>
              {fmt(currentTime)} / {fmt(duration)}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Pause overlay */}
      <AnimatePresence>
        {started && !isPlaying && (
          <motion.div key="paused" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}
            onClick={togglePause}
            style={{ position: 'absolute', inset: 0, zIndex: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.45)', cursor: 'pointer' }}>
            <motion.div initial={{ scale: 0.5 }} animate={{ scale: 1 }} exit={{ scale: 0.5 }} transition={{ type: 'spring', damping: 15 }}
              style={{ width: 76, height: 76, borderRadius: '50%', border: '2px solid rgba(255,255,255,0.15)', background: 'rgba(255,255,255,0.04)', backdropFilter: 'blur(20px)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="26" height="26" viewBox="0 0 24 24" fill="#fff"><path d="M8 5.14v14l11-7-11-7z" /></svg>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
