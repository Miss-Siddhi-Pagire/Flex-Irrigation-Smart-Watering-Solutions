import { useEffect, useState } from 'react';
import Icon from './Icon';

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
        <div className="ld-ring">
          <svg viewBox="0 0 112 112">
            <defs>
              <linearGradient id="ldGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#8BA85A" />
                <stop offset="50%" stopColor="#4697B4" />
                <stop offset="100%" stopColor="#E2B659" />
              </linearGradient>
            </defs>
            <circle className="bg" cx="56" cy="56" r="50" />
            <circle
              className="fg"
              id="ldCircle"
              cx="56"
              cy="56"
              r="50"
              style={{ strokeDashoffset: 314 - (314 * pct) / 100 }}
            />
          </svg>
          <div className="ld-drop">
            <Icon name="droplet" style={{ width: 24, height: 24, color: '#fff' }} />
          </div>
        </div>
        <div className="ld-title">
          <span>Mauli Drip Irrigation</span>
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
