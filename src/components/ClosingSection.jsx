import { ArrowUpRight } from 'lucide-react';
import { Reveal } from './Reveal';

export function ClosingSection() {
  return (
    <>
      <section
        id="next"
        aria-labelledby="closing-title"
        className="section-band section-band--alt"
      >
        <div className="section-container">
          <div className="chapter-rail">
            <span className="chapter-tag">Epilogue</span>
            <span className="chapter-rule" aria-hidden="true" />
            <span className="chapter-label">What’s Next · 2027 &amp; Beyond</span>
          </div>

          <Reveal>
            <div className="max-w-4xl">
              <h2 id="closing-title" className="display-chisel text-4xl sm:text-6xl md:text-7xl text-white">
                2026 WAS JUST THE BEGINNING.
              </h2>

              <div className="mt-8 space-y-4 text-lg md:text-xl leading-relaxed text-[#A1A1AA] max-w-2xl">
                <p>
                  To every Campus Ambassador, organiser, institution, partner, student, and member
                  of the iNSIGHTS team who made this journey possible — thank you.
                </p>
                <p>We built connections, created opportunities, and brought ideas to life.</p>
                <p className="font-editorial-serif italic text-2xl md:text-3xl text-white">
                  And we’re only getting started.
                </p>
              </div>

              <div className="mt-10 pt-8 border-t border-white/10 flex flex-wrap items-center gap-4">
                <a
                  href="https://insights-ai.info/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <span>Explore iNSIGHTS</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
                <a
                  href="https://insights-ai.info/CampusAmbassador"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <span>Become a Campus Ambassador</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
                <a
                  href="https://insights-ai.info/Forum"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <span>Join the Community</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>

          <div className="mt-16 pt-12 border-t border-white/15 grid gap-8 md:grid-cols-12 items-end">
            <div className="md:col-span-8">
              <div className="flex items-center gap-4 mb-4">
                <img
                  src="/media/brand/insights-logo.jpg"
                  alt="iNSIGHTS logo"
                  width="44"
                  height="44"
                  loading="lazy"
                  className="w-11 h-11 object-cover border border-white/15 rounded-[2px]"
                />
                <div>
                  <p className="text-2xl font-extrabold tracking-tight text-white">iNSIGHTS</p>
                  <p className="font-editorial-mono text-xs uppercase tracking-[0.22em] text-[#E11D74]">
                    SEARCH LESS. SOLVE MORE.
                  </p>
                </div>
              </div>
              <p className="font-editorial-serif italic text-2xl md:text-3xl text-white">
                Made for students. Built for Bharat.
              </p>
            </div>

            <div className="md:col-span-4 md:text-right font-editorial-mono text-xs text-[#71717A]">
              <p className="text-[#A1A1AA]">THORE NETWORK · LAYER 2 ECOSYSTEM</p>
              <p className="mt-1">insights-ai.info</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="relative z-10 bg-[#06060C] border-t border-white/10 py-6">
        <div className="section-container flex flex-wrap items-center justify-between gap-4 font-editorial-mono text-xs text-[#71717A]">
          <p className="text-[#A1A1AA]">Thore Network | iNSIGHTS | 2026 Annual Recap</p>
          <p>iNSIGHTS 2026 Wrapped · insights-ai.info</p>
        </div>
      </footer>
    </>
  );
}
