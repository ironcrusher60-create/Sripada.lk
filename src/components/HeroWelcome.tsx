import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  Volume2,
  VolumeX,
  Play,
  Square,
  ChevronDown,
  SkipForward,
  Compass,
} from 'lucide-react';
import { HERO_COPY, SITE_BRAND } from '../data/content';
import { HERO_VIDEO_PATH, STORY_PHOTOS } from '../data/media';
import type { Language } from '../utils/pilgrimage';

interface HeroWelcomeProps {
  language: Language;
  autoSkipped?: boolean;
}

type NarrationState = 'idle' | 'loading' | 'playing' | 'error';

export function HeroWelcome({ language, autoSkipped = false }: HeroWelcomeProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const lineTimerRef = useRef<number | null>(null);
  const fallbackTimerRef = useRef<number | null>(null);

  const [videoMuted, setVideoMuted] = useState(true);
  const [narrationState, setNarrationState] = useState<NarrationState>('idle');
  const [activeLineIndex, setActiveLineIndex] = useState<number>(-1);
  const [journeyEntered, setJourneyEntered] = useState<boolean>(autoSkipped);
  const [statusMessage, setStatusMessage] = useState<string>('');

  const narrationLines = HERO_COPY.narrationLines[language];

  // Clean up audio & timers on unmount
  useEffect(() => {
    return () => {
      if (lineTimerRef.current) {
        window.clearInterval(lineTimerRef.current);
      }
      if (fallbackTimerRef.current) {
        window.clearTimeout(fallbackTimerRef.current);
      }
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const stopNarration = () => {
    if (lineTimerRef.current) {
      window.clearInterval(lineTimerRef.current);
      lineTimerRef.current = null;
    }
    if (fallbackTimerRef.current) {
      window.clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setNarrationState('idle');
    setActiveLineIndex(-1);
  };

  const startSynchronizedLineReveal = (totalDurationMs: number) => {
    if (lineTimerRef.current) {
      window.clearInterval(lineTimerRef.current);
    }
    setActiveLineIndex(0);
    const stepMs = Math.max(2400, Math.floor(totalDurationMs / narrationLines.length));
    let idx = 0;
    lineTimerRef.current = window.setInterval(() => {
      idx += 1;
      if (idx < narrationLines.length) {
        setActiveLineIndex(idx);
      } else if (lineTimerRef.current) {
        window.clearInterval(lineTimerRef.current);
        lineTimerRef.current = null;
      }
    }, stepMs);
  };

  const playSpeechSynthesisFallback = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setNarrationState('error');
      setStatusMessage(
        language === 'si'
          ? 'හඬ පද්ධතිය මෙම බ්‍රව්සරයේ සහාය නොදක්වයි.'
          : 'Audio narration is unavailable in this browser.'
      );
      return;
    }

    window.speechSynthesis.cancel();
    const script = narrationLines.join(' ');
    const utterance = new SpeechSynthesisUtterance(script);
    utterance.lang = language === 'si' ? 'si-LK' : 'en-GB';
    utterance.rate = 0.88;
    utterance.pitch = 0.96;

    setNarrationState('playing');
    startSynchronizedLineReveal(14000);

    if (fallbackTimerRef.current) {
      window.clearTimeout(fallbackTimerRef.current);
    }
    fallbackTimerRef.current = window.setTimeout(() => {
      stopNarration();
    }, 15500);

    utterance.onend = () => {
      if (fallbackTimerRef.current) {
        window.clearTimeout(fallbackTimerRef.current);
        fallbackTimerRef.current = null;
      }
      stopNarration();
    };
    utterance.onerror = () => {
      // Keep poetic caption reveal active if browser lacks a local Sinhala voice
    };

    window.speechSynthesis.speak(utterance);
  };

  const startWelcomeNarration = async () => {
    setJourneyEntered(true);
    setStatusMessage('');

    if (narrationState === 'playing') {
      stopNarration();
      return;
    }

    // Gently lower background video sound if enabled so narration stays clear
    if (videoRef.current && !videoRef.current.muted) {
      videoRef.current.volume = 0.25;
    }

    setNarrationState('loading');
    try {
      const res = await fetch('/api/welcome-narration', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang: language }),
      });

      if (!res.ok) {
        playSpeechSynthesisFallback();
        return;
      }

      const data = (await res.json()) as {
        audioBase64?: string;
        mimeType?: string;
      };

      if (!data.audioBase64) {
        playSpeechSynthesisFallback();
        return;
      }

      const audio = new Audio(
        `data:${data.mimeType ?? 'audio/wav'};base64,${data.audioBase64}`
      );
      audioRef.current = audio;

      audio.onloadedmetadata = () => {
        const durationMs =
          Number.isFinite(audio.duration) && audio.duration > 0
            ? audio.duration * 1000
            : 15000;
        startSynchronizedLineReveal(durationMs);
      };

      audio.onended = () => {
        stopNarration();
      };

      audio.onerror = () => {
        playSpeechSynthesisFallback();
      };

      await audio.play();
      setNarrationState('playing');
    } catch {
      playSpeechSynthesisFallback();
    }
  };

  const handleToggleVideoSound = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !videoMuted;
    video.muted = nextMuted;
    if (!nextMuted) {
      video.volume = narrationState === 'playing' ? 0.25 : 0.75;
      video.play().catch(() => {
        // Ignore autoplay promise rejections
      });
    }
    setVideoMuted(nextMuted);
  };

  const handleSkipToContent = () => {
    stopNarration();
    setJourneyEntered(true);
    const about = document.getElementById('about');
    if (about) {
      about.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen w-full overflow-hidden bg-[#070B09] flex items-center"
    >
      {/* Full-Screen 16:9 Background Sri Pada Video */}
      <div className="absolute inset-0">
        <video
          ref={videoRef}
          src={HERO_VIDEO_PATH}
          poster={STORY_PHOTOS.aerialPeak}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onLoadedMetadata={(e) => {
            const vid = e.currentTarget;
            if (vid.currentTime < 5.5) {
              vid.currentTime = 5.5;
            }
          }}
          onTimeUpdate={(e) => {
            const vid = e.currentTarget;
            if (vid.currentTime >= 140 || vid.currentTime < 5.2) {
              vid.currentTime = 5.5;
            }
          }}
          aria-label="Sri Pada aerial and pilgrimage documentary video"
          className="h-full w-full object-cover scale-[1.02]"
        />
        {/* Measured multi-stop scrim for crisp WCAG AA legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/45 to-[#070B09]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#070B09]/85 via-[#070B09]/40 to-transparent"
        />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 pt-28 pb-24 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          {/* Quiet Editorial Kicker (Zero Pills) */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm tracking-wide text-[#D4A853]"
          >
            <span>{SITE_BRAND.sinhalaName}</span>
            <span aria-hidden="true" className="text-white/30">
              ·
            </span>
            <span>{SITE_BRAND.sinhalaSlogan}</span>
          </motion.div>

          {/* Main Bilingual Welcome Display */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 text-[clamp(2.25rem,4.8vw,4.15rem)] font-semibold leading-[1.18] tracking-tight text-[#F6F4EF] [text-wrap:balance]"
          >
            <span className="block font-sinhala">
              {HERO_COPY.sinhalaTitleLine1}
              <br />
              {HERO_COPY.sinhalaTitleLine2}
            </span>
            <span className="mt-3 block font-display text-[clamp(1.5rem,2.7vw,2.45rem)] font-normal italic text-[#D4A853]">
              {HERO_COPY.englishTitle}
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[#F6F4EF]/85"
          >
            {HERO_COPY.subtitle[language]}
          </motion.p>

          {/* Synchronized Voice Narration Script Reveal */}
          {journeyEntered && (narrationState === 'playing' || narrationState === 'loading' || activeLineIndex >= 0) && (
            <div
              aria-live="polite"
              className="mt-7 rounded-xl border border-[#D4A853]/30 bg-[#070B09]/75 backdrop-blur-md p-5 max-w-2xl"
            >
              <div className="flex items-center justify-between gap-4 pb-3 border-b border-white/10">
                <span className="text-xs font-medium tracking-wide text-[#D4A853]">
                  {language === 'si'
                    ? 'ශ්‍රී පාද වන්දනා හඬ හැඳින්වීම'
                    : 'Sacred Welcome Narration'}
                </span>
                <button
                  type="button"
                  onClick={stopNarration}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F6F4EF]/80 hover:text-[#F6F4EF] cursor-pointer"
                >
                  <Square className="h-3 w-3 fill-current" />
                  <span>{HERO_COPY.narrationStop[language]}</span>
                </button>
              </div>
              <div className="mt-3 space-y-2">
                {narrationLines.map((line, index) => {
                  const isCurrent = index === activeLineIndex;
                  const isShown = index <= activeLineIndex || narrationState === 'loading';
                  return (
                    <p
                      key={line}
                      className={`text-sm sm:text-base transition-opacity duration-500 ${
                        isCurrent
                          ? 'text-[#F6F4EF] font-medium opacity-100'
                          : isShown
                            ? 'text-[#9CA8A2] opacity-80'
                            : 'text-[#9CA8A2]/40 opacity-45'
                      }`}
                    >
                      {line}
                    </p>
                  );
                })}
              </div>
            </div>
          )}

          {statusMessage && (
            <p className="mt-3 text-xs text-[#D4A853]" role="status">
              {statusMessage}
            </p>
          )}

          {/* Primary Action & Audio Controls */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <button
              type="button"
              onClick={startWelcomeNarration}
              disabled={narrationState === 'loading'}
              className="inline-flex min-h-[46px] items-center gap-2.5 rounded-lg bg-[#D4A853] px-5 py-2.5 text-sm font-semibold text-[#070B09] hover:bg-[#e1b866] transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6F4EF]"
            >
              {narrationState === 'playing' ? (
                <Square className="h-4 w-4 fill-current" />
              ) : (
                <Play className="h-4 w-4 fill-current" />
              )}
              <span>
                {narrationState === 'loading'
                  ? HERO_COPY.narrationLoading[language]
                  : narrationState === 'playing'
                    ? HERO_COPY.narrationStop[language]
                    : HERO_COPY.enterButton[language]}
              </span>
            </button>

            <button
              type="button"
              onClick={handleToggleVideoSound}
              aria-pressed={!videoMuted}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-white/25 bg-[#0E2920]/70 px-4 py-2.5 text-sm font-medium text-[#F6F4EF] hover:border-[#D4A853]/60 hover:bg-[#0E2920] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853]"
            >
              {videoMuted ? (
                <VolumeX className="h-4 w-4 text-[#D4A853]" />
              ) : (
                <Volume2 className="h-4 w-4 text-[#D4A853]" />
              )}
              <span>
                {videoMuted
                  ? HERO_COPY.soundEnable[language]
                  : HERO_COPY.soundMute[language]}
              </span>
            </button>

            <button
              type="button"
              onClick={handleSkipToContent}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-lg px-3.5 py-2.5 text-sm font-medium text-[#F6F4EF]/80 hover:text-[#D4A853] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853]"
            >
              <SkipForward className="h-4 w-4" />
              <span>{HERO_COPY.skipButton[language]}</span>
            </button>
          </motion.div>

          {/* Verified Geographic Context Line */}
          <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/15 pt-5 text-xs text-[#9CA8A2] tabular-nums">
            <span className="inline-flex items-center gap-1.5 text-[#F6F4EF]/85">
              <Compass className="h-3.5 w-3.5 text-[#D4A853]" />
              <span>
                {language === 'si'
                  ? 'සමනල අඩවිය, ශ්‍රී ලංකාව'
                  : 'Peak Wilderness, Sri Lanka'}
              </span>
            </span>
            <span aria-hidden="true">·</span>
            <span>6.8096° N, 80.4994° E</span>
            <span aria-hidden="true">·</span>
            <span>
              {language === 'si' ? 'උස: මීටර් 2,243' : 'Elevation: 2,243 m'}
            </span>
            <span aria-hidden="true">·</span>
            <span>{SITE_BRAND.englishSlogan}</span>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <a
        href="#about"
        aria-label={language === 'si' ? 'පහළට යන්න' : 'Scroll to About Sri Pada'}
        onClick={(e) => {
          e.preventDefault();
          handleSkipToContent();
        }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/40 text-[#D4A853] hover:border-[#D4A853] transition-colors"
      >
        <ChevronDown className="h-5 w-5" />
      </a>
    </section>
  );
}
