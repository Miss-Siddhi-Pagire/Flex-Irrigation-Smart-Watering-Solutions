import { useEffect, useState } from 'react';
import Icon from './Icon';

export default function ScrollWidgets() {
  const [ratio, setRatio] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const update = () => {
      const maxScroll = Math.max(1, document.body.scrollHeight - window.innerHeight);
      const nextRatio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      setRatio(nextRatio);
      setShowTop(window.scrollY > 360);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    <>
      <div id="sp" style={{ transform: `scaleX(${ratio})` }} />

      <button
        className={`top-btn${showTop ? ' on' : ''}`}
        id="topBtn"
        aria-label="Scroll to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <svg className="ring" viewBox="0 0 48 48">
          <circle cx="24" cy="24" r="22" style={{ strokeDashoffset: 138 - 138 * ratio }} />
        </svg>
        <Icon name="arrow-up" />
      </button>

    </>
  );
}
