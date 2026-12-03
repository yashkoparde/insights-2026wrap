import { Pause, Play } from 'lucide-react';
import { useState } from 'react';

export function PhotoRibbon({ photos, onOpenPhoto }) {
  const [playing, setPlaying] = useState(true);
  const doubled = [...photos, ...photos];

  return (
    <section
      aria-label="2026 Campus Photography Reel"
      className="relative z-10 border-b border-white/10 bg-[#06060C] py-6"
    >
      <div className="section-container flex items-center justify-between gap-4 mb-4">
        <div className="flex items-center gap-3">
          <span className="inline-block w-2 h-2 bg-[#E11D74]" aria-hidden="true" />
          <p className="font-editorial-mono text-[11px] uppercase tracking-[0.2em] text-[#A1A1AA]">
            Across Campuses · Live Archive Strip
          </p>
        </div>

        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          className="inline-flex items-center gap-1.5 px-3 py-1 border border-white/15 bg-[#0E0F1C] text-white font-editorial-mono text-[10px] uppercase tracking-wider hover:border-[#E11D74] cursor-pointer"
        >
          {playing ? <Pause size={11} aria-hidden="true" /> : <Play size={11} aria-hidden="true" />}
          <span>{playing ? 'Pause Reel' : 'Play Reel'}</span>
        </button>
      </div>

      <div className="photo-ribbon-viewport">
        <div className="photo-ribbon-track" data-playing={playing ? 'true' : 'false'}>
          {doubled.map((ph, idx) => {
            const isClone = idx >= photos.length;
            return (
              <button
                key={`${ph.src}-${idx}`}
                type="button"
                tabIndex={isClone ? -1 : undefined}
                aria-hidden={isClone ? 'true' : undefined}
                onClick={() => onOpenPhoto(ph)}
                className="group relative shrink-0 w-64 sm:w-72 border border-white/12 bg-[#0B0A14] overflow-hidden text-left cursor-pointer"
                aria-label={isClone ? undefined : `View photo: ${ph.caption}`}
              >
                <img
                  src={ph.src}
                  alt={isClone ? '' : `${ph.caption} — ${ph.location}`}
                  width={ph.w}
                  height={ph.h}
                  loading="lazy"
                  className="block w-full aspect-[16/10] object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <div className="px-3 py-2 border-t border-white/10 bg-[#0E0F1C] flex items-baseline justify-between gap-2">
                  <span className="text-xs font-bold text-white truncate">{ph.caption}</span>
                  <span className="font-editorial-mono text-[10px] text-[#71717A] shrink-0">
                    {ph.location}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
