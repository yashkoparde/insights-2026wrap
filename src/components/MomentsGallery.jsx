export function MomentsGallery({ gallery, onOpenPhoto }) {
  return (
    <section id="moments" aria-labelledby="moments-title" className="section-band">
      <div className="section-container">
        <div className="chapter-rail">
          <span className="chapter-tag chapter-tag--magenta">Chapter 06</span>
          <span className="chapter-rule" aria-hidden="true" />
          <span className="chapter-label">Complete 2026 Visual Archive · {gallery.length} Photographs</span>
        </div>

        <div className="max-w-3xl mb-10">
          <h2 id="moments-title" className="display-chisel text-4xl md:text-6xl text-white">
            The Moments That Defined Us
          </h2>
          <p className="font-editorial-serif italic text-xl md:text-2xl text-[#A1A1AA] mt-2">
            All {gallery.length} photographs across every campus session, enterprise summit, sponsorship, and national honour of 2026.
          </p>
        </div>

        {/* ALL PHOTOS LOADED IN ONE FLOWING MASONRY GRID */}
        <div className="editorial-masonry">
          {gallery.map((item, idx) => (
            <figure
              key={item.src}
              className="scroll-photo-plate border border-white/12 bg-[#0B0A14] overflow-hidden group"
            >
              <button
                type="button"
                onClick={() => onOpenPhoto(item, gallery)}
                className="block w-full text-left cursor-pointer"
                aria-label={`Open photograph: ${item.caption} (${item.location})`}
              >
                <img
                  src={item.src}
                  alt={`${item.caption} — ${item.organiser} (${item.location})`}
                  width={item.w}
                  height={item.h}
                  loading="lazy"
                  className="block w-full h-auto transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </button>
              <figcaption className="px-3.5 py-2.5 border-t border-white/10 bg-[#0E0F1C]">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="font-editorial-mono text-[9px] uppercase tracking-[0.15em] text-[#E11D74] truncate">
                    #{String(idx + 1).padStart(3, '0')} · {item.organiser || 'Team iNSIGHTS'}
                  </p>
                  <span className="font-editorial-mono text-[10px] text-[#71717A] shrink-0">
                    {item.location}
                  </span>
                </div>
                <p className="text-xs font-bold text-white truncate mt-0.5">{item.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
