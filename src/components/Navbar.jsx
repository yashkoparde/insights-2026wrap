import { Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview' },
  { id: 'journey', label: 'Jan–Dec Flow' },
  { id: 'campus-impact', label: 'Spotlights' },
  { id: 'ambassadors', label: 'Ambassadors' },
  { id: 'team', label: 'Our Team' },
  { id: 'moments', label: 'All Moments' },
];

export function Navbar({ activeSection }) {
  const popoverRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const el = popoverRef.current;
    if (!el) return;
    const onToggle = (e) => {
      setMenuOpen(e.newState === 'open');
    };
    const mq = window.matchMedia('(min-width: 1024px)');
    const onResize = () => {
      if (mq.matches && el.matches(':popover-open')) {
        el.hidePopover();
      }
    };
    el.addEventListener('toggle', onToggle);
    mq.addEventListener('change', onResize);
    return () => {
      el.removeEventListener('toggle', onToggle);
      mq.removeEventListener('change', onResize);
    };
  }, []);

  const closePopover = () => {
    const el = popoverRef.current;
    if (el && el.matches(':popover-open')) {
      el.hidePopover();
    }
  };

  return (
    <header className="site-header">
      <div className="header-inner">
        <a href="#overview" className="brand-lockup">
          <img
            src="/media/brand/insights-logo.jpg"
            alt="iNSIGHTS logo"
            width="32"
            height="32"
            className="brand-logo"
          />
          <span>
            <span className="brand-name">iNSIGHTS</span>
            <span className="brand-sub">THORE NETWORK</span>
          </span>
        </a>

        <nav aria-label="Primary">
          <button
            type="button"
            className="mobile-menu-trigger"
            popoverTarget="mobile-nav-drawer"
            popoverTargetAction="toggle"
            aria-controls="mobile-nav-drawer"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={15} aria-hidden="true" /> : <Menu size={15} aria-hidden="true" />}
            <span>Index</span>
          </button>

          <ul className="nav-links">
            {NAV_ITEMS.map((item) => {
              const isCurrent = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="nav-link"
                    aria-current={isCurrent ? 'location' : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div id="mobile-nav-drawer" ref={popoverRef} popover="auto" className="mobile-nav-popover">
            <div className="flex items-center justify-between pb-3 mb-2 border-b border-white/10">
              <span className="font-editorial-mono text-[11px] uppercase tracking-[0.2em] text-[#A1A1AA]">
                2026 Annual Index
              </span>
              <button
                type="button"
                onClick={closePopover}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-white/15 bg-[#0E0F1C] text-white font-editorial-mono text-[11px] uppercase tracking-wider"
              >
                <X size={13} aria-hidden="true" />
                Close
              </button>
            </div>
            <ul className="mobile-nav-list">
              {NAV_ITEMS.map((item, idx) => {
                const isCurrent = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      aria-current={isCurrent ? 'location' : undefined}
                      onClick={closePopover}
                    >
                      <span>
                        <span className="text-[#71717A] mr-3">{String(idx + 1).padStart(2, '0')}</span>
                        {item.label}
                      </span>
                      <span className="text-[10px] text-[#71717A]">↗</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </nav>
      </div>
    </header>
  );
}
