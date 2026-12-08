import { useRef, useState } from 'react';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  Loader2,
} from 'lucide-react';
import { HERO_VIDEO_PATH, STORY_PHOTOS } from '../data/media';
import { formatMediaTime, type Language } from '../utils/pilgrimage';

interface VideoSectionProps {
  language: Language;
}

export function VideoSection({ language }: VideoSectionProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {
        // Ignore playback rejection
      });
    } else {
      video.pause();
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const video = videoRef.current;
    if (!video) return;
    const nextTime = Number(e.target.value);
    video.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  const handleFullscreen = () => {
    const target = containerRef.current ?? videoRef.current;
    if (!target) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (target.requestFullscreen) {
      target.requestFullscreen().catch(() => {});
    }
  };

  return (
    <section
      id="videos"
      className="relative bg-[#070B09] py-20 sm:py-28 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <p className="text-xs sm:text-sm font-medium tracking-wide text-[#D4A853]">
            {language === 'si'
              ? 'පස්වන පරිච්ඡේදය · සිනමාමය වීඩියෝ අත්දැකීම'
              : 'Chapter V · Documentary Film'}
          </p>
          <h2 className="mt-3 text-[clamp(1.85rem,3.2vw,2.75rem)] font-semibold leading-tight text-[#F6F4EF] [text-wrap:balance]">
            {language === 'si'
              ? 'ශ්‍රී පාද වන්දනාව — සිනමාමය දසුන්'
              : 'Sri Pada — Aerial & Pilgrimage Documentary'}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#9CA8A2]">
            {language === 'si'
              ? 'ඔබ කැමති මොහොතක වීඩියෝව ධාවනය කර මුල් ශබ්දය සමඟින් ශ්‍රී පාදස්ථානයේ අසිරිය විඳගන්න.'
              : 'Press play when ready to watch the full film with original ambient music and mountain cinematography.'}
          </p>
        </div>

        {/* Responsive 16:9 Cinema Player */}
        <div
          ref={containerRef}
          className="mt-10 overflow-hidden rounded-2xl border border-white/15 bg-black shadow-2xl"
        >
          <div className="relative aspect-video w-full bg-black">
            <video
              ref={videoRef}
              src={HERO_VIDEO_PATH}
              poster={STORY_PHOTOS.aerialPeak}
              playsInline
              preload="metadata"
              onClick={togglePlay}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onEnded={() => setIsPlaying(false)}
              onWaiting={() => setIsBuffering(true)}
              onCanPlay={() => setIsBuffering(false)}
              onLoadedMetadata={(e) =>
                setDuration(e.currentTarget.duration || 0)
              }
              onTimeUpdate={(e) =>
                setCurrentTime(e.currentTarget.currentTime || 0)
              }
              className="h-full w-full object-contain cursor-pointer"
            />

            {/* Center Play Button Overlay when paused */}
            {!isPlaying && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/45">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={
                    language === 'si' ? 'වීඩියෝව ධාවනය කරන්න' : 'Play documentary video'
                  }
                  className="inline-flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full bg-[#D4A853] text-[#070B09] shadow-lg hover:bg-[#e1b866] transition-transform hover:scale-105 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6F4EF]"
                >
                  <Play className="h-7 w-7 sm:h-8 sm:w-8 fill-current ml-1" />
                </button>
              </div>
            )}

            {/* Buffering Spinner */}
            {isBuffering && (
              <div
                aria-label="Loading video"
                className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/35"
              >
                <Loader2 className="h-10 w-10 animate-spin text-[#D4A853]" />
              </div>
            )}
          </div>

          {/* Custom Accessible Player Controls */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 bg-[#0B1410] px-4 py-3 sm:px-6">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={
                  isPlaying
                    ? language === 'si'
                      ? 'විරාමය'
                      : 'Pause video'
                    : language === 'si'
                      ? 'ධාවනය කරන්න'
                      : 'Play video'
                }
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#070B09] text-[#F6F4EF] hover:border-[#D4A853] cursor-pointer"
              >
                {isPlaying ? (
                  <Pause className="h-4 w-4 text-[#D4A853]" />
                ) : (
                  <Play className="h-4 w-4 text-[#D4A853] fill-current ml-0.5" />
                )}
              </button>

              <button
                type="button"
                onClick={toggleMute}
                aria-label={
                  isMuted
                    ? language === 'si'
                      ? 'හඬ සක්‍රිය කරන්න'
                      : 'Unmute video'
                    : language === 'si'
                      ? 'හඬ නිහඬ කරන්න'
                      : 'Mute video'
                }
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#070B09] text-[#F6F4EF] hover:border-[#D4A853] cursor-pointer"
              >
                {isMuted ? (
                  <VolumeX className="h-4 w-4 text-[#9CA8A2]" />
                ) : (
                  <Volume2 className="h-4 w-4 text-[#D4A853]" />
                )}
              </button>

              <span className="text-xs sm:text-sm text-[#9CA8A2] tabular-nums">
                {formatMediaTime(currentTime)} / {formatMediaTime(duration)}
              </span>
            </div>

            <div className="flex-1 min-w-[160px] max-w-xl">
              <label className="sr-only" htmlFor="video-seek-bar">
                {language === 'si' ? 'වීඩියෝ කාලය' : 'Seek video timeline'}
              </label>
              <input
                id="video-seek-bar"
                type="range"
                min={0}
                max={duration || 100}
                step={0.5}
                value={currentTime}
                onChange={handleSeek}
                className="w-full accent-[#D4A853] cursor-pointer"
              />
            </div>

            <button
              type="button"
              onClick={handleFullscreen}
              aria-label={
                language === 'si' ? 'පූර්ණ තිරය' : 'Toggle fullscreen'
              }
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/15 bg-[#070B09] px-3 text-xs font-medium text-[#F6F4EF] hover:border-[#D4A853] cursor-pointer"
            >
              <Maximize className="h-4 w-4 text-[#D4A853]" />
              <span className="hidden sm:inline">
                {language === 'si' ? 'පූර්ණ තිරය' : 'Fullscreen'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
