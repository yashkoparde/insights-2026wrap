import { Award, MapPin, Sparkles, User, Users } from 'lucide-react';
import { useMemo, useState } from 'react';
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
  { num: '12', name: 'December', theme: 'Season 2 & Finale', highlight: 'Icon Awards 2026 & Campus Ambassador Season 2 kickoff.' },
];

const KIND_FILTERS = [
  { id: 'ALL', label: 'All 2026' },
  { id: 'CA', label: 'Campus Events' },
  { id: 'SPONSORED', label: 'Sponsored & Brands' },
  { id: 'AWARD', label: 'Awards & Honours' },
];

export function JourneyTimeline({ timelineEvents, monthHeaders, onOpenPhoto }) {
  const [selectedMonth, setSelectedMonth] = useState('All');
  const [kindFilter, setKindFilter] = useState('ALL');
  const [modeFilter, setModeFilter] = useState('All');
  const [query, setQuery] = useState('');

  const filteredEvents = useMemo(() => {
    const q = query.trim().toLowerCase();
    return timelineEvents.filter((ev) => {
      if (kindFilter === 'CA' && ev.kind !== 'ca' && ev.kind !== 'flagship') return false;
      if (kindFilter === 'SPONSORED' && ev.kind !== 'sponsored' && ev.kind !== 'flagship') return false;
      if (kindFilter === 'AWARD' && ev.kind !== 'award') return false;
      if (modeFilter !== 'All' && ev.mode !== modeFilter) return false;
      if (q) {
        const hay = `${ev.title} ${ev.organiser || ''} ${ev.institution || ''} ${ev.city || ''} ${ev.state || ''} ${ev.sponsor || ''} ${ev.category || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [timelineEvents, kindFilter, modeFilter, query]);

  const eventsByMonth = useMemo(() => {
    const map = {};
    for (const m of MONTHS) map[m.name] = [];
    for (const ev of filteredEvents) {
      if (map[ev.month]) map[ev.month].push(ev);
    }
    return map;
  }, [filteredEvents]);

  const rawCountsByMonth = useMemo(() => {
    const map = {};
    for (const m of MONTHS) map[m.name] = 0;
    for (const ev of timelineEvents) {
      if (map[ev.month] !== undefined) map[ev.month] += 1;
    }
    return map;
  }, [timelineEvents]);

  const visibleMonths = useMemo(() => {
    const list = selectedMonth === 'All' ? MONTHS : MONTHS.filter((m) => m.name === selectedMonth);
    if (selectedMonth !== 'All') return list;
    return list.filter((m) => (eventsByMonth[m.name] || []).length > 0);
  }, [selectedMonth, eventsByMonth]);

  return (
    <section id="journey" aria-labelledby="journey-title" className="section-band">
      <div className="section-container">
        <div className="chapter-rail">
          <span className="chapter-tag chapter-tag--magenta">Chapter 02</span>
          <span className="chapter-rule" aria-hidden="true" />
          <span className="chapter-label">Unified Yearly Flow · Jan – Dec 2026</span>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <h2 id="journey-title" className="display-chisel text-4xl md:text-6xl text-white">
              The 2026 Yearly Flow
            </h2>
            <p className="font-editorial-serif italic text-xl md:text-2xl text-[#A1A1AA] mt-2">
              Every campus session, brand sponsorship, and national honour from January to December in one continuous story.
            </p>
          </div>
          <span className="font-editorial-mono text-xs text-[#E11D74] uppercase tracking-[0.16em] border border-[#E11D74]/40 bg-[#0B0A14] px-3 py-1.5 tabular-nums">
            {filteredEvents.length} MILESTONES &amp; EVENTS
          </span>
        </div>

        {/* Sticky Filter Controls (Zero hidden accordions — everything flows!) */}
        <div className="sticky top-[61px] z-30 bg-[#06060C] border-y border-white/10 py-3.5 mb-12 -mx-4 px-4 sm:mx-0 sm:px-0 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by event type">
              {KIND_FILTERS.map((kf) => (
                <button
                  key={kf.id}
                  type="button"
                  className="filter-tab"
                  aria-pressed={kindFilter === kf.id}
                  onClick={() => setKindFilter(kf.id)}
                >
                  {kf.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-1" role="group" aria-label="Filter by mode">
                {['All', 'Offline', 'Online'].map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    className="filter-tab filter-tab--violet"
                    aria-pressed={modeFilter === mode}
                    onClick={() => setModeFilter(mode)}
                  >
                    {mode}
                  </button>
                ))}
              </div>

              <search>
                <label htmlFor="journey-search" className="sr-only">
                  Search events, colleges, organisers, cities, or awards
                </label>
                <input
                  id="journey-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search college, organiser, city..."
                  className="min-h-[36px] px-3 py-1.5 bg-[#0E0F1C] border border-white/15 rounded-[2px] text-xs text-white placeholder:text-[#71717A] font-editorial-mono w-48 sm:w-56"
                />
              </search>
            </div>
          </div>

          <nav aria-label="Jump to or filter by month" className="flex flex-wrap gap-1.5 pt-2 border-t border-white/8">
            <button
              type="button"
              className="filter-tab"
              aria-pressed={selectedMonth === 'All'}
              onClick={() => setSelectedMonth('All')}
            >
              All 12 Months
            </button>
            {MONTHS.map((m) => (
              <button
                key={m.name}
                type="button"
                className="filter-tab"
                aria-pressed={selectedMonth === m.name}
                onClick={() => setSelectedMonth(m.name)}
                title={`${m.name}: ${rawCountsByMonth[m.name]} entries`}
              >
                {m.name.slice(0, 3)}
                <span className="ml-1 text-[10px] opacity-75 tabular-nums">
                  ({rawCountsByMonth[m.name]})
                </span>
              </button>
            ))}
          </nav>
        </div>

        {/* Continuous Jan-Dec Chapter Stream */}
        <div className="space-y-16">
          {visibleMonths.map((month) => {
            const list = eventsByMonth[month.name] || [];
            const headerPhotos = monthHeaders[month.name] || [];

            return (
              <article
                key={month.name}
                id={`month-${month.name.toLowerCase()}`}
                className="border-t border-white/15 pt-8 scroll-mt-36"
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

                  {/* Month Photo Header (Every Month Jan-Dec has proper photographs!) */}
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

                  {/* Flowing Open Event Cards (NO accordions, NO collapse, <= 3 photos each, CA/Organiser on every card!) */}
                  {list.length === 0 ? (
                    <div className="border border-white/10 bg-[#0B0A14] p-5 text-sm text-[#A1A1AA]">
                      No entries match the current filter in {month.name}.
                    </div>
                  ) : (
                    <div className="grid gap-4 md:grid-cols-2">
                      {list.map((ev, evIdx) => {
                        const isAward = ev.kind === 'award';
                        const isFlagship = ev.kind === 'flagship' || ev.featured;
                        const isSponsored = ev.kind === 'sponsored';
                        const photos = (ev.photos || []).slice(0, 3);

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
                              {/* Top Meta Rail */}
                              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-white/8">
                                <span
                                  className={`inline-flex items-center gap-1.5 font-editorial-mono text-[10px] uppercase tracking-[0.16em] px-2 py-0.5 border ${
                                    isAward
                                      ? 'border-[#E11D74]/60 bg-[#E11D74]/15 text-[#E11D74]'
                                      : isFlagship
                                      ? 'border-[#D946EF]/50 bg-[#D946EF]/15 text-[#D946EF]'
                                      : isSponsored
                                      ? 'border-[#8B5CF6]/50 bg-[#8B5CF6]/15 text-[#C4B5FD]'
                                      : 'border-white/15 text-[#A1A1AA]'
                                  }`}
                                >
                                  {isAward ? (
                                    <Award size={11} aria-hidden="true" />
                                  ) : isFlagship ? (
                                    <Sparkles size={11} aria-hidden="true" />
                                  ) : null}
                                  <span>{ev.kindLabel}</span>
                                </span>

                                <div className="flex items-center gap-2 font-editorial-mono text-[11px]">
                                  {ev.participantsLabel && (
                                    <span className="inline-flex items-center gap-1 text-white tabular-nums">
                                      <Users size={11} className="text-[#E11D74]" aria-hidden="true" />
                                      {ev.participantsLabel}
                                    </span>
                                  )}
                                  <span className="text-[#71717A]">{ev.dateLabel}</span>
                                </div>
                              </div>

                              {/* Title + Venue + Organiser */}
                              <h4 className="text-lg font-extrabold text-white tracking-tight leading-snug">
                                {ev.title}
                              </h4>

                              <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
                                <span className="inline-flex items-center gap-1.5 text-white font-semibold">
                                  <User size={12} className="text-[#E11D74]" aria-hidden="true" />
                                  <span>Organiser: {ev.organiser}</span>
                                </span>
                                {(ev.institution || ev.city) && (
                                  <span className="inline-flex items-center gap-1 text-[#A1A1AA]">
                                    <MapPin size={11} className="text-[#8B5CF6]" aria-hidden="true" />
                                    <span>
                                      {[ev.institution, ev.city, ev.state]
                                        .filter(Boolean)
                                        .join(' · ')}
                                    </span>
                                  </span>
                                )}
                              </div>

                              {ev.category && (
                                <p className="text-xs text-[#71717A] mt-2 line-clamp-2">
                                  {ev.category}
                                </p>
                              )}
                            </div>

                            {/* 1-3 Flowing Event Photos (Clickable for Full Lightbox) */}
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
                                        caption: `${ev.title} · Organised by ${ev.organiser}`,
                                        location:
                                          [ev.institution, ev.city, ev.dateLabel]
                                            .filter(Boolean)
                                            .join(' · '),
                                        category: ev.kindLabel,
                                      })
                                    }
                                    className="group relative border border-white/10 bg-[#06060C] overflow-hidden cursor-pointer"
                                    aria-label={`View photo from ${ev.title}`}
                                  >
                                    <img
                                      src={ph.src}
                                      alt={`${ev.title} — organised by ${ev.organiser}`}
                                      width={ph.w}
                                      height={ph.h}
                                      loading="lazy"
                                      className={`w-full bg-[#06060C] transition-transform duration-300 group-hover:scale-105 ${
                                        photos.length === 1
                                          ? 'aspect-[16/9]'
                                          : 'aspect-[4/3]'
                                      } ${
                                        ph.h > ph.w ? 'object-contain' : 'object-cover object-[50%_20%]'
                                      }`}
                                    />
                                    {ph.representative && (
                                      <span className="absolute bottom-1 left-1 px-1.5 py-0.5 bg-[#06060C]/90 font-editorial-mono text-[9px] uppercase text-[#A1A1AA]">
                                        Highlight
                                      </span>
                                    )}
                                  </button>
                                ))}
                              </div>
                            )}
                            </article>
                          </Reveal>
                        );
                      })}
                    </div>
                  )}
                </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
