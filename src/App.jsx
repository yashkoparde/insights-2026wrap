import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import wrappedData from './data/wrapped2026.json';
import { Navbar } from './components/Navbar';
import { HeroAndNumbers } from './components/HeroAndNumbers';
import { WrappedStoryDeck } from './components/WrappedStoryDeck';
import { PhotoRibbon } from './components/PhotoRibbon';
import { JourneyTimeline } from './components/JourneyTimeline';
import { InstitutionalHighlights } from './components/InstitutionalHighlights';
import { AmbassadorEcosystem } from './components/AmbassadorEcosystem';
import { TeamSection } from './components/TeamSection';
import { MomentsGallery } from './components/MomentsGallery';
import { ClosingSection } from './components/ClosingSection';

const SECTION_IDS = [
  'overview',
  'journey',
  'campus-impact',
  'ambassadors',
  'team',
  'moments',
];

export default function App() {
  const [activeSection, setActiveSection] = useState('overview');
  const [lightboxState, setLightboxState] = useState(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      document.documentElement.style.setProperty('--scroll-progress', String(ratio));
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
      observer.disconnect();
    };
  }, []);

  const openPhoto = useCallback((photo, listArg = null) => {
    const list = listArg && listArg.length ? listArg : wrappedData.gallery;
    const idx = list.findIndex((p) => p.src === photo.src);
    setLightboxState({
      photo,
      list,
      index: idx >= 0 ? idx : 0,
    });
    requestAnimationFrame(() => {
      if (dialogRef.current && !dialogRef.current.open) {
        dialogRef.current.showModal();
      }
    });
  }, []);

  const closePhoto = useCallback(() => {
    if (dialogRef.current?.open) {
      dialogRef.current.close();
    }
    setLightboxState(null);
  }, []);

  const stepPhoto = useCallback((delta) => {
    setLightboxState((prev) => {
      if (!prev || !prev.list.length) return prev;
      const nextIdx = (prev.index + delta + prev.list.length) % prev.list.length;
      return { ...prev, index: nextIdx, photo: prev.list[nextIdx] };
    });
  }, []);

  useEffect(() => {
    if (!lightboxState) return;
    const onKey = (e) => {
      if (e.key === 'ArrowRight') stepPhoto(1);
      if (e.key === 'ArrowLeft') stepPhoto(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxState, stepPhoto]);

  const activePhoto = lightboxState?.photo;

  return (
    <div className="min-h-screen relative bg-[#06060C] text-white">
      <div className="grid-backdrop" aria-hidden="true" />
      <div className="scroll-progress-track" aria-hidden="true">
        <div className="scroll-progress-bar" />
      </div>

      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar activeSection={activeSection} />

      <main id="main-content" className="editorial-main">
        <HeroAndNumbers metrics={wrappedData.metrics} />
        <WrappedStoryDeck stories={wrappedData.wrappedStories} onOpenPhoto={openPhoto} />
        <PhotoRibbon photos={wrappedData.ribbonPhotos} onOpenPhoto={openPhoto} />
        <JourneyTimeline
          timelineEvents={wrappedData.timelineEvents}
          monthHeaders={wrappedData.monthHeaders}
          onOpenPhoto={openPhoto}
        />
        <InstitutionalHighlights
          highlights={wrappedData.institutionalHighlights}
          onOpenPhoto={openPhoto}
        />
        <AmbassadorEcosystem
          metrics={wrappedData.metrics}
          stateBreakdown={wrappedData.stateBreakdown}
          cityBreakdown={wrappedData.cityBreakdown}
          caLeaderboard={wrappedData.caLeaderboard}
          caEvents={wrappedData.caEvents}
        />
        <TeamSection team={wrappedData.team} onOpenPhoto={openPhoto} />
        <MomentsGallery gallery={wrappedData.gallery} onOpenPhoto={openPhoto} />
        <ClosingSection />
      </main>

      <dialog
        ref={dialogRef}
        closedby="any"
        aria-labelledby="lightbox-caption"
        className="photo-dialog"
        onClose={() => setLightboxState(null)}
      >
        {activePhoto && (
          <div>
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-white/10 bg-[#0E0F1C]">
              <div className="min-w-0">
                <p className="font-editorial-mono text-[10px] uppercase tracking-[0.2em] text-[#E11D74]">
                  {activePhoto.category || 'iNSIGHTS 2026 Archive'} · {(lightboxState?.index ?? 0) + 1} /{' '}
                  {lightboxState?.list?.length ?? 1}
                </p>
                <p id="lightbox-caption" className="text-sm font-bold text-white truncate">
                  {activePhoto.caption}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => stepPhoto(-1)}
                  className="w-9 h-9 inline-flex items-center justify-center border border-white/15 bg-[#06060C] text-white hover:border-[#E11D74] cursor-pointer"
                  aria-label="Previous photo"
                >
                  <ChevronLeft size={16} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => stepPhoto(1)}
                  className="w-9 h-9 inline-flex items-center justify-center border border-white/15 bg-[#06060C] text-white hover:border-[#E11D74] cursor-pointer"
                  aria-label="Next photo"
                >
                  <ChevronRight size={16} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={closePhoto}
                  className="w-9 h-9 inline-flex items-center justify-center border border-white/15 bg-[#06060C] text-white hover:border-[#E11D74] cursor-pointer"
                  aria-label="Close photograph viewer"
                >
                  <X size={16} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="bg-[#06060C] p-3 flex items-center justify-center">
              <img
                src={activePhoto.src}
                alt={activePhoto.caption || 'iNSIGHTS 2026 photograph'}
                width={activePhoto.w}
                height={activePhoto.h}
                className="max-h-[78vh] w-auto max-w-full object-contain"
              />
            </div>

            {(activePhoto.location || activePhoto.organiser) && (
              <div className="px-5 py-2.5 border-t border-white/10 bg-[#0B0A14] flex items-center justify-between font-editorial-mono text-xs text-[#A1A1AA]">
                <span>{activePhoto.organiser || 'iNSIGHTS Ecosystem'}</span>
                <span>{activePhoto.location}</span>
              </div>
            )}
          </div>
        )}
      </dialog>
    </div>
  );
}
