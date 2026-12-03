import { useEffect, useRef, useState } from 'react';

export function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null);
  const [revealed, setRevealed] = useState(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    const el = ref.current;
    if (!el || revealed) return;

    const checkPosition = () => {
      const rect = el.getBoundingClientRect();
      // Reveal right as element enters the bottom viewport edge (or if already scrolled above)
      if (rect.top <= window.innerHeight - 24) {
        setRevealed(true);
        return true;
      }
      return false;
    };

    if (checkPosition()) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight - 24) {
            setRevealed(true);
            observer.disconnect();
          }
        }
      },
      { threshold: 0.05, rootMargin: '0px 0px -30px 0px' }
    );
    observer.observe(el);

    const onScroll = () => {
      if (checkPosition()) {
        observer.disconnect();
        window.removeEventListener('scroll', onScroll);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [revealed]);

  return (
    <div
      ref={ref}
      className={`reveal-item ${className}`}
      data-revealed={revealed ? 'true' : 'false'}
      style={delay ? { transitionDelay: `${Math.min(delay, 120)}ms` } : undefined}
    >
      {children}
    </div>
  );
}

export function CountUp({ target, suffix = '', prefix = '', skipAnimation = false }) {
  const ref = useRef(null);
  const [value, setValue] = useState(() => {
    if (typeof window === 'undefined' || skipAnimation) return target;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? target : 0;
  });
  const started = useRef(skipAnimation);

  useEffect(() => {
    if (skipAnimation) {
      setValue(target);
      return;
    }
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(target);
      return;
    }

    const startCount = () => {
      if (started.current) return;
      started.current = true;
      const duration = 800;
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        setValue(Math.round(target * eased));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight) {
      startCount();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting || entries[0]?.boundingClientRect.top <= window.innerHeight) {
          startCount();
          observer.disconnect();
        }
      },
      { threshold: 0.05, rootMargin: '80px 0px 80px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target, skipAnimation]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {value.toLocaleString('en-IN')}
      {suffix}
    </span>
  );
}
