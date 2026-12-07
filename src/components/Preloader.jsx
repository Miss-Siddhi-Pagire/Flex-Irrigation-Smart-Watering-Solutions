import { useEffect, useState } from 'react';
export default function Preloader({ onRevealHero }) {
  const [pct, setPct] = useState(0);
  const [done, setDone] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    document.body.classList.add('loading');

    const start = performance.now();
    const dur = 1150;
    let rafId = 0;
    let doneTimer = 0;
    let removeTimer = 0;

    const tick = (now) => {
      const t = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      const val = Math.round(eased * 100);
      setPct(val);

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        doneTimer = setTimeout(() => {
          setDone(true);
          document.body.classList.remove('loading');
          if (onRevealHero) onRevealHero();
          removeTimer = setTimeout(() => setRemoved(true), 950);
        }, 140);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(doneTimer);
      clearTimeout(removeTimer);
      document.body.classList.remove('loading');
    };
  }, [onRevealHero]);

  if (removed) return null;

  return (
    <div id="loader" className={done ? 'done' : ''} aria-hidden="true">
      <div className="ld-box">
        <div className="ld-title">
          <img src="/mauli-logo.png" alt="" />
        </div>
        <div className="ld-bar">
          <i id="ldBar" style={{ width: `${pct}%` }} />
        </div>
        <div className="ld-pct" id="ldPct">
          {pct}%
        </div>
      </div>
    </div>
  );
}
