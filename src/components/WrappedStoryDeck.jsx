import { Check, ChevronLeft, ChevronRight, Pause, Play, Share2 } from 'lucide-react';
import { useEffect, useState } from 'react';

export function WrappedStoryDeck({ stories, onOpenPhoto }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);
  const [copied, setCopied] = useState(false);

  const active = stories[activeIdx] || stories[0];

  useEffect(() => {
    if (!autoPlay) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => {
      setActiveIdx((i) => (i + 1) % stories.length);
    }, 4500);
    return () => clearInterval(id);
  }, [autoPlay, stories.length]);

  const handleCopy = async () => {
    const summary = `iNSIGHTS 2026 WRAPPED — ${active.stat}: ${active.title}. ${active.caption} (insights-ai.info/2026-at-a-glance)`;
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="wrapped-deck"
      aria-labelledby="wrapped-deck-title"
      className="relative z-10 border-b border-white/10 bg-[#06060C] py-12 md:py-16 scroll-mt-20"
    >
      <div className="section-container">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <p className="font-editorial-mono text-[11px] uppercase tracking-[0.22em] text-[#E11D74]">
              INTERACTIVE STORY RECAP
            </p>
            <h2 id="wrapped-deck-title" className="text-2xl md:text-4xl font-extrabold text-white tracking-tight mt-1">
              Your 2026 Wrapped Deck
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setAutoPlay((p) => !p)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-white/15 bg-[#0E0F1C] text-white font-editorial-mono text-[11px] uppercase tracking-wider hover:border-[#E11D74] cursor-pointer"
            >
              {autoPlay ? <Pause size={12} aria-hidden="true" /> : <Play size={12} aria-hidden="true" />}
              <span>{autoPlay ? 'Pause Story' : 'Autoplay Story'}</span>
            </button>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-white/15 bg-[#0E0F1C] text-white font-editorial-mono text-[11px] uppercase tracking-wider hover:border-[#8B5CF6] cursor-pointer"
            >
              {copied ? <Check size={12} className="text-[#D946EF]" aria-hidden="true" /> : <Share2 size={12} aria-hidden="true" />}
              <span>{copied ? 'Copied!' : 'Copy Card'}</span>
            </button>
          </div>
        </div>

        {/* Spotify-Wrapped-style Segmented Progress Bars */}
        <div
          className="grid grid-cols-6 gap-2 mb-4"
          role="tablist"
          aria-label="2026 Wrapped story slides"
        >
          {stories.map((story, idx) => {
            const isCurrent = idx === activeIdx;
            const isPast = idx < activeIdx;
            return (
              <button
                key={story.num}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                aria-label={`Slide ${idx + 1}: ${story.title}`}
                onClick={() => setActiveIdx(idx)}
                className="py-2 text-left cursor-pointer group"
              >
                <div className="h-1.5 w-full bg-white/15 overflow-hidden">
                  <div
                    className={`h-full transition-all duration-300 ${
                      isCurrent
                        ? 'w-full bg-[#E11D74]'
                        : isPast
                        ? 'w-full bg-white/60'
                        : 'w-0 group-hover:w-1/2 bg-white/40'
                    }`}
                  />
                </div>
                <span className="hidden sm:block font-editorial-mono text-[10px] text-[#71717A] mt-1.5 truncate group-hover:text-white">
                  {story.kicker}
                </span>
              </button>
            );
          })}
        </div>

        {/* Bold Solid Colour-Blocked Wrapped Story Card */}
        <div
          key={active.num}
          className="story-card-enter border border-white/15 grid lg:grid-cols-12 overflow-hidden"
          style={{ backgroundColor: active.bg, color: active.fg }}
        >
          <div className="lg:col-span-7 p-7 md:p-12 flex flex-col justify-between min-h-[340px]">
            <div className="flex items-center justify-between gap-4">
              <span
                className="font-editorial-mono text-xs uppercase tracking-[0.22em] px-2.5 py-1 border"
                style={{ borderColor: active.fg === '#FFFFFF' ? 'rgba(255,255,255,0.35)' : 'rgba(6,6,12,0.35)' }}
              >
                {active.kicker}
              </span>
              <span className="font-editorial-mono text-xs tabular-nums opacity-80">
                {active.num}
              </span>
            </div>

            <div className="my-8">
              <p className="display-chisel text-[clamp(4rem,10vw,7.5rem)] tabular-nums leading-none">
                {active.stat}
              </p>
              <h3 className="text-2xl md:text-4xl font-extrabold tracking-tight mt-4">
                {active.title}
              </h3>
              <p className="text-sm md:text-base mt-3 max-w-xl opacity-90 font-medium">
                {active.caption}
              </p>
            </div>

            <div className="flex items-center justify-between gap-4 pt-4 border-t" style={{ borderColor: active.fg === '#FFFFFF' ? 'rgba(255,255,255,0.22)' : 'rgba(6,6,12,0.2)' }}>
              <span className="font-editorial-mono text-[11px] uppercase tracking-[0.18em]">
                iNSIGHTS · 2026 WRAPPED
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveIdx((i) => (i - 1 + stories.length) % stories.length)}
                  className="inline-flex items-center justify-center w-9 h-9 border cursor-pointer"
                  style={{ borderColor: active.fg === '#FFFFFF' ? 'rgba(255,255,255,0.4)' : 'rgba(6,6,12,0.4)' }}
                  aria-label="Previous story card"
                >
                  <ChevronLeft size={16} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIdx((i) => (i + 1) % stories.length)}
                  className="inline-flex items-center justify-center w-9 h-9 border cursor-pointer"
                  style={{ borderColor: active.fg === '#FFFFFF' ? 'rgba(255,255,255,0.4)' : 'rgba(6,6,12,0.4)' }}
                  aria-label="Next story card"
                >
                  <ChevronRight size={16} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              onOpenPhoto({
                src: active.photo,
                w: active.w,
                h: active.h,
                caption: active.title,
                location: active.kicker,
                category: '2026 Wrapped Highlight',
              })
            }
            className="lg:col-span-5 group block w-full h-[260px] sm:h-[320px] lg:h-[380px] overflow-hidden border-t lg:border-t-0 lg:border-l border-white/15 bg-[#06060C] cursor-pointer"
            aria-label={`Enlarge photograph for ${active.title}`}
          >
            <img
              src={active.photo}
              alt={active.title}
              width={active.w}
              height={active.h}
              className={`block w-full h-full transition-transform duration-500 group-hover:scale-[1.03] ${
                active.h > active.w ? 'object-contain' : 'object-cover object-[50%_25%]'
              }`}
            />
          </button>
        </div>
      </div>
    </section>
  );
}
