import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import Icon from '../components/Icon';
import SplitHeading from '../components/SplitHeading';
import { GALLERY_FILTERS, GALLERY_ITEMS } from '../data/gallery';

export default function Gallery() {
  const [filter, setFilter] = useState('all');
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const visibleItems = useMemo(
    () =>
      filter === 'all'
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter((item) => item.category === filter),
    [filter]
  );

  const stepLightbox = (next) => {
    if (!visibleItems.length) return;
    setLightboxIdx(((next % visibleItems.length) + visibleItems.length) % visibleItems.length);
  };

  useEffect(() => {
    if (lightboxIdx === null) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') stepLightbox(lightboxIdx + 1);
      if (e.key === 'ArrowLeft') stepLightbox(lightboxIdx - 1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIdx, visibleItems.length]);

  const activeItem = lightboxIdx !== null ? visibleItems[lightboxIdx] : null;

  return (
    <section className="pg on" id="p-gallery">
      <div className="ph ph-gallery">
        <div className="w">
          <div className="rv fly-l">
            <div className="ey">
              <Icon name="layers" />
              Field gallery
            </div>
            <SplitHeading as="h1" className="split-h2 rv">
              Explore our <em>projects</em>
            </SplitHeading>
            <p className="m" style={{ maxWidth: 540, fontSize: 18 }}>
              Real agricultural irrigation photos showcasing drip lines, micro-sprinklers, pipe coils, and wide-area
              field coverage.
            </p>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 20 }}>
              <span className="tag gold">7 Field Visuals</span>
              <span className="tag">Click any photo to zoom</span>
            </div>
          </div>
          <div className="gal-collage">
            <div className="im rv fly-t">
              <img src="F4.jfif" alt="Field sprinkler irrigation rows" />
            </div>
            <div className="im rv fly-r" style={{ '--d': '.08s' }}>
              <img src="F5.jfif" alt="Close-up drip emitter" />
            </div>
            <div className="im rv fly-l" style={{ '--d': '.16s' }}>
              <img src="F2.jfif" alt="Raised bed micro-sprinklers" />
            </div>
            <div className="im rv fly-b" style={{ '--d': '.24s' }}>
              <img src="F7.jfif" alt="Lay-flat gated irrigation pipe" />
            </div>
          </div>
        </div>
      </div>

      <div className="sc">
        <div className="w">
          <div className="fl" id="fl">
            {GALLERY_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                className={filter === f.id ? 'on' : ''}
                onClick={() => {
                  setFilter(f.id);
                  setLightboxIdx(null);
                }}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="gr" id="gr">
            {visibleItems.map((item, n) => (
              <button
                key={`${filter}-${item.title}`}
                type="button"
                className="gt"
                style={{ animationDelay: `${n * 0.07}s` }}
                onClick={() => setLightboxIdx(n)}
              >
                <div className="im" style={{ '--h': item.height }}>
                  <img src={item.img} className={item.imgClass} alt={item.title} loading="lazy" />
                </div>
                <div className="glass">
                  <Icon name="map-pin" />
                  <div>
                    <b>{item.title}</b>
                    <span>Tap to enlarge</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {createPortal(
        <div
          className={`lb${activeItem ? ' on' : ''}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxIdx(null);
          }}
        >
          {activeItem && (
            <>
              <button
                type="button"
                className="ar lx"
                aria-label="Close"
                onClick={() => setLightboxIdx(null)}
              >
                <Icon name="x" />
              </button>
              <div>
                <div className="im" id="lbi">
                  <img src={activeItem.img} className={activeItem.imgClass} alt={activeItem.title} />
                </div>
                <p
                  id="lbc"
                  style={{ textAlign: 'center', marginTop: 14, font: "600 22px 'Fraunces',serif" }}
                >
                  {activeItem.title}
                </p>
              </div>
              <div className="lc">
                <button
                  type="button"
                  className="ar"
                  aria-label="Previous"
                  onClick={() => stepLightbox(lightboxIdx - 1)}
                >
                  <Icon name="arrow-left" />
                </button>
                <button
                  type="button"
                  className="ar"
                  aria-label="Next"
                  onClick={() => stepLightbox(lightboxIdx + 1)}
                >
                  <Icon name="arrow-right" />
                </button>
              </div>
            </>
          )}
        </div>,
        document.body
      )}
    </section>
  );
}
