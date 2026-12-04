import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { CountUp, Reveal } from './Reveal';

const ISSUE_CONTENTS = [
  { num: '01', label: '2026 in Numbers', id: 'numbers' },
  { num: '02', label: 'Wrapped Story Deck', id: 'wrapped-deck' },
  { num: '03', label: 'Jan – Dec Yearly Flow', id: 'journey' },
  { num: '04', label: 'IBM & Eren Spotlights', id: 'campus-impact' },
  { num: '05', label: '150 Ambassadors', id: 'ambassadors' },
  { num: '06', label: 'Core Team', id: 'team' },
  { num: '07', label: 'All Moments Archive', id: 'moments' },
  { num: '08', label: '2027 & Beyond', id: 'next' },
];

export function HeroAndNumbers({ metrics }) {
  return (
    <>
      <section id="overview" aria-labelledby="hero-title" className="hero-band">
        <div className="section-container">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4 mb-10">
            <p className="font-editorial-mono text-[11px] uppercase tracking-[0.22em] text-[#A1A1AA]">
              THORE NETWORK PRESENTS
            </p>
            <p className="font-editorial-mono text-[11px] uppercase tracking-[0.22em] text-[#E11D74]">
              THE ANNUAL IMPACT REPORT · JAN — DEC 2026
            </p>
          </div>

          <div className="grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7">
              <h1 id="hero-title" className="display-chisel text-[clamp(3.35rem,9vw,7.4rem)] text-white">
                <span className="block">iNSIGHTS</span>
                <span className="block text-[#E11D74]">2026</span>
                <span className="block">WRAPPED</span>
              </h1>

              <p className="font-editorial-serif italic text-2xl sm:text-3xl text-white mt-6 max-w-2xl leading-snug">
                “365 Days. Countless Campuses. One Growing Ecosystem.”
              </p>

              <p className="mt-4 text-base text-[#A1A1AA] max-w-xl leading-relaxed">
                2026 wasn’t just another year. It was a year of building connections, empowering
                student communities, bringing innovation to campuses, and creating opportunities
                that went beyond classrooms.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a href="#journey" className="btn-primary">
                  <span>Explore Our Journey</span>
                  <ArrowDownRight size={16} aria-hidden="true" />
                </a>
                <a href="#moments" className="btn-secondary">
                  <span>All Moments ({metrics.totalPhotosInGallery})</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="border border-white/12 bg-[#0B0A14] p-4">
                <div className="relative border border-white/10 bg-[#06060C] overflow-hidden">
                  <img
                    src="/media/drive/1W1f-w6ZHyVCoX_tA9CNNy6_1HV3zcQ_2_1.jpg"
                    alt="iNSIGHTS 2026 showcase at IBM Office Bengaluru"
                    width="1200"
                    height="675"
                    fetchPriority="high"
                    className="block w-full aspect-[16/10] object-cover"
                  />
                  <div className="border-t border-white/10 bg-[#0E0F1C] px-4 py-3.5 flex items-end justify-between gap-4">
                    <div>
                      <p className="font-editorial-mono text-[10px] uppercase tracking-[0.22em] text-[#E11D74]">
                        IBM BENGALURU · THE YEAR WE BUILT TOGETHER
                      </p>
                      <p className="text-sm font-bold text-white mt-0.5">
                        {metrics.uniqueEventsTotal} Events · {metrics.awardsCount} Honours · {metrics.citiesReached} Cities
                      </p>
                    </div>
                    <span className="display-chisel text-4xl text-white tabular-nums leading-none">
                      ’26
                    </span>
                  </div>
                </div>

                {/* Compact 3-photo preview strip inside Hero: Bharat Vibhushan + Eren @ Paytm Mumbai + Code Nakshatra */}
                <div className="mt-2.5 grid grid-cols-3 gap-2">
                  <div className="overflow-hidden border border-white/10 bg-[#06060C]">
                    <img
                      src="/media/awards/01-bharat-vibhushan.jpg"
                      alt="Bharat Vibhushan Samman 2026 ceremony"
                      width="1400"
                      height="934"
                      className="block w-full aspect-[16/10] object-cover object-[50%_20%]"
                    />
                  </div>
                  <div className="overflow-hidden border border-white/10 bg-[#06060C]">
                    <img
                      src="/media/drive/1DDe8Roz78b0NAh4jJj2eYtcu3sd7q-bH_2.jpg"
                      alt="Eren presenting at Paytm Office Mumbai"
                      width="720"
                      height="1280"
                      className="block w-full aspect-[16/10] object-contain"
                    />
                  </div>
                  <div className="overflow-hidden border border-white/10 bg-[#06060C]">
                    <img
                      src="/media/campus/tiips-code-nakshatra.jpg"
                      alt="Code Nakshatra hackathon"
                      width="1400"
                      height="933"
                      className="block w-full aspect-[16/10] object-cover object-center"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <ol className="mt-12 pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-2.5">
            {ISSUE_CONTENTS.map((entry) => (
              <li key={entry.id}>
                <a
                  href={`#${entry.id}`}
                  className="group flex items-baseline gap-2.5 py-1.5 text-sm font-bold text-[#A1A1AA] hover:text-white transition-colors"
                >
                  <span className="font-editorial-mono text-[11px] text-[#8B5CF6]">{entry.num}</span>
                  <span className="truncate">{entry.label}</span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="numbers" aria-labelledby="numbers-title" className="section-band section-band--alt">
        <div className="section-container">
          <div className="chapter-rail">
            <span className="chapter-tag chapter-tag--magenta">Chapter 01</span>
            <span className="chapter-rule" aria-hidden="true" />
            <span className="chapter-label">2026 in Numbers</span>
          </div>

          <div className="mb-10">
            <h2 id="numbers-title" className="display-chisel text-4xl md:text-6xl text-white">
              2026 in Numbers
            </h2>
          </div>

          <Reveal>
            <div className="border-y border-white/15 py-8 md:py-12 grid gap-6 lg:grid-cols-12 items-center bg-[#06060C] px-6 md:px-10">
              <div className="lg:col-span-7 flex flex-wrap items-baseline gap-x-6 gap-y-2">
                <span className="display-chisel text-[clamp(5rem,13vw,9.5rem)] text-white">
                  <CountUp target={metrics.campusAmbassadors} />
                </span>
                <span className="text-2xl md:text-4xl font-extrabold uppercase tracking-tight text-white">
                  Campus
                  <br />
                  Ambassadors
                </span>
              </div>
              <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-8">
                <p className="font-editorial-serif italic text-2xl text-white leading-snug">
                  “150 student leaders driving AI adoption across campuses.”
                </p>
                <p className="font-editorial-mono text-xs text-[#71717A] mt-3">
                  Unified Jan–Dec community led by CAs, campus leads &amp; city organisers
                </p>
              </div>
            </div>
          </Reveal>

          <dl className="mt-8 grid grid-cols-2 lg:grid-cols-4 border-t border-l border-white/10">
            <div className="border-r border-b border-white/10 p-5 md:p-7 bg-[#0E0F1C]">
              <dt className="font-editorial-mono text-[10px] uppercase tracking-[0.18em] text-[#A1A1AA]">
                Unique Events
              </dt>
              <dd className="display-chisel text-4xl md:text-6xl text-white mt-2">
                <CountUp target={metrics.uniqueEventsTotal} />
              </dd>
              <p className="text-[11px] text-[#71717A] mt-2">
                {metrics.caEventsStandalone} Campus + {metrics.sponsoredEventsUnique} Sponsored
              </p>
            </div>

            <div className="border-r border-b border-white/10 p-5 md:p-7 bg-[#06060C]">
              <dt className="font-editorial-mono text-[10px] uppercase tracking-[0.18em] text-[#A1A1AA]">
                CA Sessions
              </dt>
              <dd className="display-chisel text-4xl md:text-6xl text-[#E11D74] mt-2">
                <CountUp target={metrics.caEventsRaw} />
              </dd>
              <p className="text-[11px] text-[#71717A] mt-2">
                {metrics.caOfflineCount} Offline · {metrics.caOnlineCount} Online
              </p>
            </div>

            <div className="border-r border-b border-white/10 p-5 md:p-7 bg-[#06060C]">
              <dt className="font-editorial-mono text-[10px] uppercase tracking-[0.18em] text-[#A1A1AA]">
                Sponsored Events
              </dt>
              <dd className="display-chisel text-4xl md:text-6xl text-[#8B5CF6] mt-2">
                <CountUp target={metrics.sponsoredEventsUnique} />
              </dd>
              <p className="text-[11px] text-[#71717A] mt-2">
                Phase 1: {metrics.sponsoredPhase1Count} · Phase 2: {metrics.sponsoredPhase2Count}
              </p>
            </div>

            <div className="border-r border-b border-white/10 p-5 md:p-7 bg-[#0E0F1C]">
              <dt className="font-editorial-mono text-[10px] uppercase tracking-[0.18em] text-[#A1A1AA]">
                National Awards
              </dt>
              <dd className="display-chisel text-4xl md:text-6xl text-[#D946EF] mt-2">
                0<CountUp target={metrics.awardsCount} />
              </dd>
              <p className="text-[11px] text-[#71717A] mt-2">Woven across Jan–Dec flow</p>
            </div>

            <div className="border-r border-b border-white/10 p-5 md:p-7 bg-[#06060C]">
              <dt className="font-editorial-mono text-[10px] uppercase tracking-[0.18em] text-[#A1A1AA]">
                Institutions
              </dt>
              <dd className="display-chisel text-4xl md:text-6xl text-white mt-2">
                <CountUp target={metrics.institutionsReached} />
              </dd>
              <p className="text-[11px] text-[#71717A] mt-2">Campuses &amp; partner hubs</p>
            </div>

            <div className="border-r border-b border-white/10 p-5 md:p-7 bg-[#06060C]">
              <dt className="font-editorial-mono text-[10px] uppercase tracking-[0.18em] text-[#A1A1AA]">
                Cities Reached
              </dt>
              <dd className="display-chisel text-4xl md:text-6xl text-white mt-2">
                <CountUp target={metrics.citiesReached} />
              </dd>
              <p className="text-[11px] text-[#71717A] mt-2">Pan-India footprint</p>
            </div>

            <div className="border-r border-b border-white/10 p-5 md:p-7 bg-[#06060C]">
              <dt className="font-editorial-mono text-[10px] uppercase tracking-[0.18em] text-[#A1A1AA]">
                States Reached
              </dt>
              <dd className="display-chisel text-4xl md:text-6xl text-white mt-2">
                <CountUp target={metrics.statesReached} />
              </dd>
              <p className="text-[11px] text-[#71717A] mt-2">Verified regions</p>
            </div>

            <div className="border-r border-b border-white/10 p-5 md:p-7 bg-[#0E0F1C]">
              <dt className="font-editorial-mono text-[10px] uppercase tracking-[0.18em] text-[#A1A1AA]">
                Students Impacted
              </dt>
              <dd className="display-chisel text-4xl md:text-5xl text-white mt-2">
                <CountUp target={metrics.caParticipantsMin} suffix="+" />
              </dd>
              <p className="text-[11px] text-[#71717A] mt-2">
                Logged CA attendees · 50K+ ecosystem
              </p>
            </div>
          </dl>
        </div>
      </section>
    </>
  );
}
