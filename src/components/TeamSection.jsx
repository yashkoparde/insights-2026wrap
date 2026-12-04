import { ArrowUpRight } from 'lucide-react';
import { Reveal } from './Reveal';

export function TeamSection({ team, onOpenPhoto }) {
  return (
    <section id="team" aria-labelledby="team-title" className="section-band section-band--alt">
      <div className="section-container">
        <div className="chapter-rail">
          <span className="chapter-tag">Chapter 05</span>
          <span className="chapter-rule" aria-hidden="true" />
          <span className="chapter-label">Core Collective</span>
        </div>

        <div className="grid gap-6 lg:grid-cols-12 items-end mb-10">
          <div className="lg:col-span-7">
            <h2 id="team-title" className="display-chisel text-4xl md:text-6xl text-white">
              BUILT BY PEOPLE.
              <br />
              POWERED BY PURPOSE.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="font-editorial-serif italic text-xl text-[#A1A1AA] leading-snug">
              “Behind every campus activation, partnership, and milestone was one team.”
            </p>
          </div>
        </div>

        <Reveal>
          <div className="scroll-photo-plate border border-white/12 bg-[#06060C] grid lg:grid-cols-12 mb-10 overflow-hidden">
            <button
              type="button"
              onClick={() =>
                onOpenPhoto({
                  src: '/media/campus/tiips-code-nakshatra.jpg',
                  w: 1400,
                  h: 933,
                  caption: 'iNSIGHTS 2026 Core Team & Builders',
                  location: '2026 Campus Circuit',
                  category: 'Collective Team Feature',
                })
              }
              className="lg:col-span-7 group block overflow-hidden border-b lg:border-b-0 lg:border-r border-white/10 text-left cursor-pointer"
              aria-label="Enlarge team activation photograph"
            >
              <img
                src="/media/campus/tiips-code-nakshatra.jpg"
                alt="iNSIGHTS team and student builders during 2026 campus operations"
                width="1400"
                height="933"
                loading="lazy"
                className="block w-full aspect-[16/9] object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </button>

            <div className="lg:col-span-5 p-6 md:p-8 flex flex-col justify-center bg-[#0E0F1C]">
              <p className="font-editorial-mono text-[11px] uppercase tracking-[0.2em] text-[#E11D74]">
                CORE COLLECTIVE · 10 MEMBERS
              </p>
              <h3 className="text-2xl font-extrabold text-white tracking-tight mt-2">
                Ten People. One Shared Mission.
              </h3>
              <p className="text-xs md:text-sm text-[#A1A1AA] mt-3">
                Prashant Sir, Alok Sir, Rai Ma’am, Pariddhi Ma’am, Avani Ma’am, Yash, Riya, Fiza,
                Bhumi, and Likitha — powering iNSIGHTS across 2026.
              </p>
            </div>
          </div>
        </Reveal>

        <ol className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 border-t border-l border-white/10">
          {team.map((member, idx) => {
            const initialsSource = member.fullName || member.name;
            const initials = initialsSource
              .split(' ')
              .map((w) => w[0])
              .join('')
              .slice(0, 2)
              .toUpperCase();

            return (
              <li
                key={member.num}
                className="group border-r border-b border-white/10 bg-[#06060C] hover:bg-[#0E0F1C] transition-colors flex flex-col overflow-hidden"
              >
                <Reveal delay={(idx % 5) * 45} className="flex flex-col flex-1">
                  {member.photo ? (
                    <button
                      type="button"
                      onClick={() =>
                        onOpenPhoto({
                          src: member.photo,
                          w: member.w,
                          h: member.h,
                          caption: `${member.name}${member.fullName ? ` (${member.fullName})` : ''} — ${member.role}`,
                          location: member.photoSource,
                          category: 'Core Collective',
                        })
                      }
                      className="relative block w-full aspect-square overflow-hidden border-b border-white/10 bg-[#06060C] cursor-pointer"
                      aria-label={`View photo of ${member.name}`}
                    >
                      <img
                        src={member.photo}
                        alt={member.fullName || member.name}
                        width={member.w}
                        height={member.h}
                        loading="lazy"
                        className="block w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                      <span className="absolute top-2 left-2 px-1.5 py-0.5 bg-[#06060C] border border-white/15 font-editorial-mono text-[10px] text-white tabular-nums">
                        {member.num}
                      </span>
                    </button>
                  ) : (
                    <div className="relative w-full aspect-square border-b border-white/10 bg-[#0B0A14] flex flex-col items-center justify-center p-4 text-center overflow-hidden">
                      <span className="absolute top-2 left-2 px-1.5 py-0.5 bg-[#06060C] border border-white/15 font-editorial-mono text-[10px] text-[#71717A] tabular-nums">
                        {member.num}
                      </span>
                      <div className="w-16 h-16 border border-white/15 bg-[#06060C] flex items-center justify-center group-hover:border-[#E11D74] transition-colors">
                        <span className="font-editorial-serif italic text-3xl text-white">
                          {initials}
                        </span>
                      </div>
                      <span className="font-editorial-mono text-[9px] uppercase tracking-wider text-[#71717A] mt-3">
                        LinkedIn Auth Required
                      </span>
                    </div>
                  )}

                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-base md:text-lg font-extrabold text-white tracking-tight">
                        {member.name}
                      </h3>
                      {member.fullName && (
                        <p className="font-editorial-mono text-[10px] text-[#E11D74] mt-0.5">
                          {member.fullName}
                        </p>
                      )}
                      <p className="text-[11px] text-[#A1A1AA] mt-1">{member.role}</p>
                    </div>

                    {member.linkedinUrl && (
                      <a
                        href={member.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 pt-2 border-t border-white/8 inline-flex items-center justify-between text-[10px] font-editorial-mono uppercase tracking-wider text-[#C4B5FD] hover:text-white"
                      >
                        <span>LinkedIn Profile</span>
                        <ArrowUpRight size={11} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
