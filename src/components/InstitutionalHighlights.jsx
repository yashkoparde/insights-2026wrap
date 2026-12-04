import { MapPin } from 'lucide-react';
import { Reveal } from './Reveal';

export function InstitutionalHighlights({ highlights, onOpenPhoto }) {
  const featured = highlights.filter((h) => h.featured);
  const grid = highlights.filter((h) => !h.featured);

  return (
    <section
      id="campus-impact"
      aria-labelledby="campus-impact-title"
      className="section-band section-band--alt"
    >
      <div className="section-container">
        <div className="chapter-rail">
          <span className="chapter-tag">Chapter 03</span>
          <span className="chapter-rule" aria-hidden="true" />
          <span className="chapter-label">Flagship Campus &amp; Enterprise Spotlights</span>
        </div>

        <div className="max-w-3xl mb-10">
          <h2 id="campus-impact-title" className="display-chisel text-4xl md:text-6xl text-white">
            Where We Made an Impact
          </h2>
          <p className="font-editorial-serif italic text-xl md:text-2xl text-[#A1A1AA] mt-2">
            Enterprise summits at IBM Bengaluru &amp; Paytm Mumbai alongside 400+ auditorium takeovers.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2 mb-8">
          {featured.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 60}>
              <article className="scroll-photo-plate border border-white/12 bg-[#06060C] flex flex-col h-full">
                <button
                  type="button"
                  onClick={() =>
                    onOpenPhoto({
                      src: item.photo.src,
                      w: item.photo.w,
                      h: item.photo.h,
                      caption: `${item.institution} — ${item.title}`,
                      location: item.dateLocation,
                      category: 'Flagship Feature',
                    })
                  }
                  className="group relative block overflow-hidden border-b border-white/10 text-left cursor-pointer"
                  aria-label={`View photo from ${item.institution}`}
                >
                  <img
                    src={item.photo.src}
                    alt={`${item.institution} — ${item.title}`}
                    width={item.photo.w}
                    height={item.photo.h}
                    loading="lazy"
                    className={`block w-full aspect-[16/10] bg-[#06060C] transition-transform duration-500 group-hover:scale-[1.03] ${
                      item.photo.h > item.photo.w ? 'object-contain' : 'object-cover object-[50%_22%]'
                    }`}
                  />
                  <span className="inline-block px-3 py-1 bg-[#E11D74] text-white font-editorial-mono text-[10px] uppercase tracking-[0.18em] absolute top-3 left-3">
                    Spotlight 0{idx + 1}
                  </span>
                </button>

                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <p className="font-editorial-mono text-[11px] uppercase tracking-[0.16em] text-[#8B5CF6]">
                      {item.institution}
                    </p>
                    <h3 className="text-2xl font-extrabold text-white tracking-tight mt-1.5">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 inline-flex items-center gap-1.5 font-editorial-mono text-xs text-[#71717A]">
                      <MapPin size={12} aria-hidden="true" />
                      <span>{item.dateLocation}</span>
                    </p>
                    <p className="mt-3 text-sm text-[#A1A1AA]">{item.description}</p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between gap-3">
                    <span className="font-editorial-mono text-xs font-semibold text-white">
                      {item.impactStat}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onOpenPhoto({
                          src: item.photo.src,
                          w: item.photo.w,
                          h: item.photo.h,
                          caption: `${item.institution} — ${item.title}`,
                          location: item.dateLocation,
                          category: 'Flagship Feature',
                        })
                      }
                      className="font-editorial-mono text-[11px] uppercase tracking-wider text-[#E11D74] hover:text-white cursor-pointer"
                    >
                      View Frame ↗
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {grid.map((item, idx) => (
            <Reveal key={item.id} delay={(idx % 4) * 40}>
              <article className="scroll-photo-plate border border-white/10 bg-[#0E0F1C] flex flex-col h-full">
                <button
                  type="button"
                  onClick={() =>
                    onOpenPhoto({
                      src: item.photo.src,
                      w: item.photo.w,
                      h: item.photo.h,
                      caption: `${item.institution} — ${item.title}`,
                      location: item.dateLocation,
                      category: 'Institutional Highlight',
                    })
                  }
                  className="group block overflow-hidden border-b border-white/10 text-left cursor-pointer"
                  aria-label={`View photo from ${item.institution}`}
                >
                  <img
                    src={item.photo.src}
                    alt={`${item.institution} — ${item.title}`}
                    width={item.photo.w}
                    height={item.photo.h}
                    loading="lazy"
                    className={`block w-full aspect-[4/3] bg-[#06060C] transition-transform duration-500 group-hover:scale-[1.04] ${
                      item.photo.h > item.photo.w ? 'object-contain' : 'object-cover object-[50%_20%]'
                    }`}
                  />
                </button>

                <div className="p-4 flex flex-col flex-1 justify-between">
                  <div>
                    <p className="font-editorial-mono text-[10px] uppercase tracking-[0.15em] text-[#E11D74]">
                      {item.institution}
                    </p>
                    <h3 className="text-base font-extrabold text-white leading-snug mt-1">
                      {item.title}
                    </h3>
                    <p className="font-editorial-mono text-[10px] text-[#71717A] mt-1">
                      {item.dateLocation}
                    </p>
                    <p className="text-xs text-[#A1A1AA] mt-2">{item.description}</p>
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between gap-2">
                    <span className="font-editorial-mono text-[11px] text-white">
                      {item.impactStat}
                    </span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
