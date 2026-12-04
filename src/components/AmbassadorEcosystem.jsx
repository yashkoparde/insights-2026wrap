import { MapPin, Users } from 'lucide-react';
import { useMemo, useState } from 'react';
import { CountUp, Reveal } from './Reveal';

export function AmbassadorEcosystem({
  metrics,
  stateBreakdown,
  cityBreakdown,
  caLeaderboard,
  caEvents,
}) {
  const [regionTab, setRegionTab] = useState('states');
  const [selectedRegion, setSelectedRegion] = useState(null);

  const items = regionTab === 'states' ? stateBreakdown : cityBreakdown;
  const maxVal = items.length ? Math.max(...items.map((x) => x.events)) : 1;

  const matchingEvents = useMemo(() => {
    if (!selectedRegion) return [];
    return caEvents.filter((ev) =>
      regionTab === 'states' ? ev.state === selectedRegion : ev.city === selectedRegion
    );
  }, [caEvents, regionTab, selectedRegion]);

  return (
    <section
      id="ambassadors"
      aria-labelledby="ambassadors-title"
      className="section-band section-band--alt"
    >
      <div className="section-container">
        <div className="chapter-rail">
          <span className="chapter-tag">Chapter 04</span>
          <span className="chapter-rule" aria-hidden="true" />
          <span className="chapter-label">Campus Ambassador Network</span>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 items-end mb-12 pb-10 border-b border-white/10">
          <div className="lg:col-span-7">
            <h2 id="ambassadors-title" className="display-chisel text-4xl md:text-6xl text-white">
              150 VOICES.
              <br />
              ONE ECOSYSTEM.
            </h2>
            <p className="font-editorial-serif italic text-xl md:text-2xl text-[#A1A1AA] mt-4 max-w-xl">
              “Across campuses, cities, and communities, our Campus Ambassadors turned ideas into
              action.”
            </p>
          </div>

          <div className="lg:col-span-5 border border-white/12 bg-[#06060C] p-6">
            <div className="flex items-baseline justify-between gap-4">
              <span className="display-chisel text-6xl text-white">
                <CountUp target={150} />
              </span>
              <span className="font-editorial-mono text-xs uppercase tracking-[0.18em] text-[#E11D74]">
                CAMPUS AMBASSADORS
              </span>
            </div>
            <dl className="mt-5 pt-4 border-t border-white/10 grid grid-cols-3 gap-4">
              <div>
                <dt className="font-editorial-mono text-[10px] uppercase text-[#71717A]">Unique Events</dt>
                <dd className="text-xl font-extrabold text-white tabular-nums">{metrics.uniqueEventsTotal}</dd>
              </div>
              <div>
                <dt className="font-editorial-mono text-[10px] uppercase text-[#71717A]">States</dt>
                <dd className="text-xl font-extrabold text-white tabular-nums">{metrics.statesReached}</dd>
              </div>
              <div>
                <dt className="font-editorial-mono text-[10px] uppercase text-[#71717A]">Cities</dt>
                <dd className="text-xl font-extrabold text-white tabular-nums">{metrics.citiesReached}</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 items-start">
          <Reveal className="lg:col-span-6">
            <div className="border border-white/12 bg-[#06060C] p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-3 border-b border-white/10">
                <h3 className="text-base font-extrabold text-white">Pan-India Geographic Reach</h3>
                <div className="flex gap-1.5" role="group" aria-label="Geographic breakdown toggle">
                  <button
                    type="button"
                    className="filter-tab"
                    aria-pressed={regionTab === 'states'}
                    onClick={() => {
                      setRegionTab('states');
                      setSelectedRegion(null);
                    }}
                  >
                    States ({stateBreakdown.length})
                  </button>
                  <button
                    type="button"
                    className="filter-tab filter-tab--violet"
                    aria-pressed={regionTab === 'cities'}
                    onClick={() => {
                      setRegionTab('cities');
                      setSelectedRegion(null);
                    }}
                  >
                    Cities ({cityBreakdown.length})
                  </button>
                </div>
              </div>

              <div className="space-y-2 max-h-[400px] overflow-y-auto pr-1">
                {items.map((item) => {
                  const key = regionTab === 'states' ? item.state : item.city;
                  const active = selectedRegion === key;
                  const pct = Math.round((item.events / maxVal) * 100);
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setSelectedRegion(active ? null : key)}
                      aria-pressed={active}
                      className={`w-full text-left p-2.5 border transition-colors cursor-pointer ${
                        active
                          ? 'border-[#E11D74] bg-[#0E0F1C]'
                          : 'border-white/8 hover:border-white/20 bg-transparent'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="font-semibold text-white inline-flex items-center gap-1.5">
                          <MapPin
                            size={12}
                            className={active ? 'text-[#E11D74]' : 'text-[#8B5CF6]'}
                            aria-hidden="true"
                          />
                          {key}
                        </span>
                        <span className="font-editorial-mono text-[11px] text-[#A1A1AA] tabular-nums">
                          {item.events}
                        </span>
                      </div>
                      <div className="h-1.5 w-full bg-white/5 overflow-hidden">
                        <div
                          className={`h-full ${active ? 'bg-[#E11D74]' : 'bg-[#8B5CF6]'}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>

              {selectedRegion && (
                <div className="mt-4 pt-4 border-t border-white/10">
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-editorial-mono text-xs uppercase tracking-wider text-[#E11D74]">
                      {selectedRegion} ({matchingEvents.length})
                    </p>
                    <button
                      type="button"
                      onClick={() => setSelectedRegion(null)}
                      className="font-editorial-mono text-[11px] text-[#71717A] hover:text-white cursor-pointer"
                    >
                      Clear
                    </button>
                  </div>
                  <ul className="space-y-1.5 text-xs">
                    {matchingEvents.map((ev) => (
                      <li
                        key={ev.id}
                        className="flex flex-wrap items-baseline justify-between gap-2 py-1 border-b border-white/8"
                      >
                        <span className="text-white font-semibold">
                          {ev.name}{' '}
                          <span className="font-normal text-[#A1A1AA]">· {ev.venue || ev.mode}</span>
                        </span>
                        <span className="font-editorial-mono text-[10px] text-[#71717A]">
                          {ev.dateLabel} · {ev.ca}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </Reveal>

          <Reveal className="lg:col-span-6" delay={60}>
            <div className="border border-white/12 bg-[#06060C] p-6">
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
                <h3 className="text-base font-extrabold text-white">
                  Event-Leading Ambassadors ({caLeaderboard.length})
                </h3>
                <Users size={16} className="text-[#E11D74]" aria-hidden="true" />
              </div>

              <div className="divide-y divide-white/8 max-h-[420px] overflow-y-auto pr-1">
                {caLeaderboard.map((ca, idx) => (
                  <div
                    key={ca.name}
                    className={`py-3 flex items-center justify-between gap-3 ${
                      idx < 2 ? 'bg-[#0E0F1C]/80 px-3 -mx-3 border-l-2 border-l-[#E11D74]' : ''
                    }`}
                  >
                    <div className="flex items-baseline gap-3 min-w-0">
                      <span
                        className={`font-editorial-mono text-[11px] tabular-nums w-5 ${
                          idx < 2 ? 'text-[#E11D74] font-bold' : 'text-[#71717A]'
                        }`}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div className="min-w-0">
                        <p className="font-bold text-white text-sm">{ca.name}</p>
                        <p className="text-[11px] text-[#A1A1AA] truncate">
                          {ca.cities.length > 0 ? ca.cities.join(', ') : 'Online Outreach'}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 font-editorial-mono text-[11px] shrink-0">
                      {ca.participantsLabel && (
                        <span className="text-[#A1A1AA] tabular-nums">
                          {ca.participantsLabel}
                        </span>
                      )}
                      <span className="px-2 py-0.5 border border-white/15 bg-[#0E0F1C] text-white tabular-nums">
                        {ca.eventsLabel || ca.eventsCount}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
