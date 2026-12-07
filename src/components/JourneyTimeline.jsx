import { Reveal } from './Reveal';

const MONTHS = [
  { num: '01', name: 'January', theme: '2026 Kickoff', highlight: 'Platform vision, early national honours & campus blueprint.' },
  { num: '02', name: 'February', theme: 'Building Connections', highlight: 'IIT Mandi, SATI Vidisha (Vedansh), Sharda University & Elite Coders.' },
  { num: '03', name: 'March', theme: 'Expanding Footprint', highlight: 'VIT Vellore, SRM Chennai & Swarrnim University.' },
  { num: '04', name: 'April', theme: 'Honor & Velocity', highlight: 'Bharat Vibhushan Samman 2026 + 6 national campus events.' },
  { num: '05', name: 'May', theme: 'Student Builders', highlight: 'Code Nakshatra 2.0, Coderangers 1.0 & NIMS Jaipur.' },
  { num: '06', name: 'June', theme: 'Mid-Year Surge', highlight: 'Masters’ Union Hack Days & 3 national recognitions.' },
  { num: '07', name: 'July', theme: 'Campus Takeover', highlight: 'AI Startup of the Year (Hyderabad) + RBPU (Eren) & Rizvi (Fiza).' },
  { num: '08', name: 'August', theme: 'Unstoppable Scale', highlight: 'Eren @ Paytm Mumbai (400 students), Microsoft Gurugram & 20 pan-India events.' },
  { num: '09', name: 'September', theme: 'Nationwide Wave', highlight: 'WCTM (400+ · Raksha), BIT Sindri Freshers (Riya Ojha) & ACET Aligarh.' },
  { num: '10', name: 'October', theme: 'IBM Bengaluru & Audis', highlight: 'IBM Bengaluru (150+ professionals · Yash), 480 students in git init & KIT Kanpur (350 · Bhumi).' },
  { num: '11', name: 'November', theme: 'aRTH & Campus Finisher', highlight: 'aRTH by iNSIGHTS across KITS Akshar (Kapa Mahadeva) & campus finals.' },
  { num: '12', name: 'December', theme: 'School Activation Began & Season 2', highlight: 'School activations began 5 Dec across Agasthya Vidyanikethan & National Public School (Ullal, Bengaluru) and Rambhau Mhalgi Foundation (Pune).' },
];

export function JourneyTimeline({ timelineEvents, monthHeaders, onOpenPhoto }) {
  const eventsByMonth = {};
  for (const m of MONTHS) eventsByMonth[m.name] = [];
  for (const ev of timelineEvents) {
    if (eventsByMonth[ev.month]) eventsByMonth[ev.month].push(ev);
  }

  return (
    <section id="journey" aria-labelledby="journey-title" className="section-band">
      <div className="section-container">
        <div className="chapter-rail">
          <span className="chapter-tag chapter-tag--magenta">Chapter 02</span>
          <span className="chapter-rule" aria-hidden="true" />
          <span className="chapter-label">Unified Yearly Flow · Jan – Dec 2026</span>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
          <div>
            <h2 id="journey-title" className="display-chisel text-4xl md:text-6xl text-white">
              The 2026 Yearly Flow
            </h2>
            <p className="font-editorial-serif italic text-xl md:text-2xl text-[#A1A1AA] mt-2">
              Every campus session, brand sponsorship, and national honour from January to December in one continuous story.
            </p>
          </div>
          <span className="font-editorial-mono text-xs text-[#E11D74] uppercase tracking-[0.16em] border border-[#E11D74]/40 bg-[#0B0A14] px-3 py-1.5 tabular-nums">
            {timelineEvents.length} MILESTONES &amp; EVENTS
          </span>
        </div>

        {/* Continuous Jan-Dec Chapter Stream */}
        <div className="space-y-16">
          {MONTHS.map((month) => {
            const list = eventsByMonth[month.name] || [];
            const headerPhotos = monthHeaders[month.name] || [];

            return (
              <article
                key={month.name}
                id={`month-${month.name.toLowerCase()}`}
                className="border-t border-white/15 pt-8 scroll-mt-24"
              >
                {/* Month Masthead */}
                <Reveal>
                  <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
                    <div className="flex items-baseline gap-4">
                      <span className="display-chisel text-6xl md:text-7xl text-[#E11D74] tabular-nums">
                        {month.num}
                      </span>
                      <div>
                        <h3 className="text-2xl md:text-4xl font-extrabold text-white tracking-tight">
                          {month.name} 2026
                        </h3>
                        <p className="text-xs md:text-sm text-[#A1A1AA] mt-1">
                          <span className="font-editorial-mono text-[11px] uppercase tracking-[0.14em] text-[#8B5CF6] mr-2">
                            {month.theme}
                          </span>
                          · {month.highlight}
                        </p>
                      </div>
                    </div>

                    <div className="font-editorial-mono text-xs text-[#A1A1AA] border border-white/12 px-3 py-1.5 bg-[#0B0A14]">
                      <strong className="text-white tabular-nums">{list.length}</strong>{' '}
                      {list.length === 1 ? 'ENTRY' : 'ENTRIES'}
                    </div>
                  </div>
                </Reveal>

                {/* Month Photo Header */}
                {headerPhotos.length > 0 && (
                  <div className="mb-7">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-editorial-mono text-[10px] uppercase tracking-[0.2em] text-[#E11D74]">
                        {month.name === 'October'
                          ? 'October Header · IBM Event Photographs'
                          : month.name === 'November'
                          ? 'November Header · aRTH & Campus Highlights'
                          : `${month.name} Highlights`}
                      </span>
                    </div>
                    <div className="grid gap-3 grid-cols-1 sm:grid-cols-3">
                      {headerPhotos.slice(0, 3).map((ph, idx) => (
                        <button
                          key={`${ph.src}-${idx}`}
                          type="button"
                          onClick={() =>
                            onOpenPhoto({
                              src: ph.src,
                              w: ph.w,
                              h: ph.h,
                              caption: ph.caption,
                              location: ph.location,
                              category: `${month.name} 2026 Highlight`,
                            })
                          }
                          className="scroll-photo-plate group relative border border-white/12 bg-[#0B0A14] overflow-hidden text-left cursor-pointer"
                          aria-label={`View ${ph.caption}`}
                        >
                          <img
                            src={ph.src}
                            alt={`${ph.caption} (${ph.location})`}
                            width={ph.w}
                            height={ph.h}
                            loading="lazy"
                            className={`block w-full aspect-[16/10] bg-[#06060C] transition-transform duration-500 group-hover:scale-[1.03] ${
                              ph.h > ph.w ? 'object-contain' : 'object-cover object-[50%_20%]'
                            }`}
                          />
                          <div className="px-3 py-2 border-t border-white/10 bg-[#0E0F1C] flex items-baseline justify-between gap-2">
                            <span className="text-xs font-bold text-white truncate">
                              {ph.caption}
                            </span>
                            <span className="font-editorial-mono text-[10px] text-[#71717A] shrink-0">
                              {ph.location}
                            </span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Flowing Open Event Cards — Clean Editorial Typography, Zero SVGs, Zero Boxed Badges */}
                <div className="grid gap-4 md:grid-cols-2">
                  {list.map((ev, evIdx) => {
                    const isAward = ev.kind === 'award';
                    const isFlagship = ev.kind === 'flagship' || ev.featured;
                    const isSponsored = ev.kind === 'sponsored';
                    const photos = (ev.photos || []).slice(0, 3);
                    const locationLine = [ev.institution, ev.city, ev.state]
                      .filter(Boolean)
                      .join(' · ');

                    return (
                      <Reveal key={ev.id} delay={(evIdx % 2) * 55}>
                        <article
                          className={`scroll-photo-plate border bg-[#0B0A14] p-5 flex flex-col justify-between h-full transition-colors overflow-hidden ${
                            isAward
                              ? 'border-[#E11D74]/55 border-l-4 border-l-[#E11D74] bg-[#0E0F1C]'
                              : isFlagship
                              ? 'border-white/20 border-l-4 border-l-[#D946EF]'
                              : isSponsored
                              ? 'border-white/15 border-l-2 border-l-[#8B5CF6]'
                              : 'border-white/10'
                          }`}
                        >
                          <div>
                            {/* Clean Editorial Meta Rail (Plain Typography Only) */}
                            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2.5 mb-2.5 border-b border-white/8 font-editorial-mono text-[11px]">
                              <span
                                className={
                                  isAward
                                    ? 'text-[#E11D74] uppercase tracking-[0.14em]'
                                    : ev.kind === 'school'
                                    ? 'text-[#D946EF] uppercase tracking-[0.12em]'
                                    : 'text-[#8B5CF6]'
                                }
                              >
                                {ev.kind === 'school'
                                  ? `${ev.dateLabel} · School Activation Began`
                                  : ev.dateLabel}
                              </span>
                              {ev.participantsLabel && (
                                <span className="text-white tabular-nums">
                                  {ev.participantsLabel}
                                </span>
                              )}
                            </div>

                            <h4 className="text-lg font-extrabold text-white tracking-tight leading-snug">
                              {ev.title}
                            </h4>

                            <p className="mt-2 text-xs text-[#A1A1AA] leading-relaxed">
                              <span className="text-white font-semibold">{ev.organiser}</span>
                              {locationLine ? ` · ${locationLine}` : ''}
                            </p>

                            {ev.category && (
                              <p className="text-xs text-[#71717A] mt-1.5 line-clamp-2">
                                {ev.category}
                              </p>
                            )}
                          </div>

                          {/* 1-3 Flowing Event Photos */}
                          {photos.length > 0 && (
                            <div
                              className={`mt-4 pt-3 border-t border-white/8 grid gap-2 ${
                                photos.length === 1
                                  ? 'grid-cols-1'
                                  : photos.length === 2
                                  ? 'grid-cols-2'
                                  : 'grid-cols-3'
                              }`}
                            >
                              {photos.map((ph, pIdx) => (
                                <button
                                  key={`${ph.src}-${pIdx}`}
                                  type="button"
                                  onClick={() =>
                                    onOpenPhoto({
                                      src: ph.src,
                                      w: ph.w,
                                      h: ph.h,
                                      caption: `${ev.title} · ${ev.organiser}`,
                                      location: [ev.institution, ev.city, ev.dateLabel]
                                        .filter(Boolean)
                                        .join(' · '),
                                      category: `${month.name} 2026`,
                                    })
                                  }
                                  className="group relative border border-white/10 bg-[#06060C] overflow-hidden cursor-pointer"
                                  aria-label={`View photo from ${ev.title}`}
                                >
                                  <img
                                    src={ph.src}
                                    alt={`${ev.title} — ${ev.organiser}`}
                                    width={ph.w}
                                    height={ph.h}
                                    loading="lazy"
                                    className={`w-full bg-[#06060C] transition-transform duration-300 group-hover:scale-105 ${
                                      photos.length === 1 ? 'aspect-[16/9]' : 'aspect-[4/3]'
                                    } ${
                                      ph.h > ph.w ? 'object-contain' : 'object-cover object-[50%_20%]'
                                    }`}
                                  />
                                </button>
                              ))}
                            </div>
                          )}
                        </article>
                      </Reveal>
                    );
                  })}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
