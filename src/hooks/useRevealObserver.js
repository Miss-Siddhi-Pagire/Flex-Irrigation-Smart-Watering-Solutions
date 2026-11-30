import { useEffect } from 'react';

export function useRevealObserver(triggerKey) {
  useEffect(() => {
    const rafIds = [];
    const main = document.querySelector('main');
    if (!main) return undefined;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          el.classList.add('in');
          io.unobserve(el);

          if (el.dataset.n) {
            const targetNum = +el.dataset.n;
            const suffix = el.dataset.s || '';
            const start = performance.now();
            const tick = (now) => {
              const progress = Math.min((now - start) / 1400, 1);
              el.textContent = Math.round(targetNum * (1 - Math.pow(1 - progress, 3))) + suffix;
              if (progress < 1) {
                const id = requestAnimationFrame(tick);
                rafIds.push(id);
              }
            };
            const firstId = requestAnimationFrame(tick);
            rafIds.push(firstId);
          }
        });
      },
      { threshold: 0.02, rootMargin: '40px 0px 40px 0px' }
    );

    const targets = main.querySelectorAll('.rv, [data-n]');
    targets.forEach((el) => {
      el.classList.remove('in');
      if (el.dataset.n) el.textContent = '0';
      io.observe(el);
    });

    return () => {
      io.disconnect();
      rafIds.forEach((id) => cancelAnimationFrame(id));
    };
  }, [triggerKey]);
}
