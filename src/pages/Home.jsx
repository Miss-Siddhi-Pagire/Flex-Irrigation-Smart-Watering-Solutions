import { useEffect, useMemo, useRef, useState } from 'react';
import Icon from '../components/Icon';
import SplitHeading from '../components/SplitHeading';
import { HERO_SLIDES, PRODUCTS, shortProductName } from '../data/products';
import { GALLERY_ITEMS } from '../data/gallery';

const TRUST_ITEMS = [
  { icon: 'award', title: '5.0 ★ Farmer Rating', sub: 'Verified customer trust' },
  { icon: 'droplets', title: '65% Water Conservation', sub: 'Precision root delivery' },
  { icon: 'wrench', title: 'Turnkey Installation', sub: 'Survey, setup & service' },
  { icon: 'message-circle', title: '7-Day Farm Support', sub: 'Guidance for your irrigation needs' },
];

const PROJECT_ITEMS = GALLERY_ITEMS.slice(0, 3);

const TESTIMONIALS = [
  {
    avatar: 'A',
    quote:
      '“Switching our 6-acre orchard to Mauli 16mm Hydrogol Drip Pipe cut borewell pumping hours in half. Emitter flow remained uniform at 4 LPH even at the far tail end.”',
    name: 'Sample Grower 1',
    region: 'Orchard Plot • Sample Region',
  },
  {
    avatar: 'B',
    quote:
      '“We installed Mauli Flat Drip Pipe across our seasonal vegetable beds. Operating at low pressure kept pumping costs down and crop quality improved noticeably in summer heat.”',
    name: 'Sample Grower 2',
    region: 'Vegetable Farm • Sample Region',
  },
  {
    avatar: 'C',
    quote:
      '“Mauli Rain Pipe worked wonders on our dense row plots. Setup took less than an hour and created an even rain-like irrigation pattern across the field.”',
    name: 'Sample Grower 3',
    region: 'Seasonal Crops • Sample Region',
  },
];

export default function Home({ heroReady, onSelectService }) {
  // Hero slider state
  const [slideIdx, setSlideIdx] = useState(0);
  const [sliderEpoch, setSliderEpoch] = useState(0);
  const touchStartX = useRef(0);

  // Rain drops generated once
  const rainDrops = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        duration: `${2 + Math.random() * 3}s`,
        delay: `${-Math.random() * 5}s`,
        opacity: 0.22 + Math.random() * 0.4,
      })),
    []
  );

  // Auto-advance hero every 3s once heroReady is true
  useEffect(() => {
    if (!heroReady) return undefined;
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [heroReady, sliderEpoch]);

  const goToSlide = (next) => {
    setSlideIdx(((next % HERO_SLIDES.length) + HERO_SLIDES.length) % HERO_SLIDES.length);
    setSliderEpoch((e) => e + 1);
  };

  // Product card highlight cycle
  const carRef = useRef(null);
  const [activeProductIdx, setActiveProductIdx] = useState(0);
  const [carPaused, setCarPaused] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = setInterval(() => {
      if (carPaused) return;
      setActiveProductIdx((prev) => {
        const next = (prev + 1) % 4;
        const wrap = carRef.current;
        if (wrap && wrap.children[next]) {
          const maxScroll = wrap.scrollWidth - wrap.clientWidth;
          if (maxScroll > 10) {
            wrap.scrollTo({
              left: Math.min(maxScroll, Math.max(0, wrap.children[next].offsetLeft - 8)),
              behavior: 'smooth',
            });
          }
        }
        return next;
      });
    }, 2600);
    return () => clearInterval(timer);
  }, [carPaused]);

  return (
    <section className="pg on" id="p-home">
      {/* Hero Slider */}
      <div
        className="hero"
        id="hero"
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          const delta = e.changedTouches[0].clientX - touchStartX.current;
          if (Math.abs(delta) > 50) {
            goToSlide(slideIdx + (delta < 0 ? 1 : -1));
          }
        }}
      >
        <div id="rain">
          {rainDrops.map((d) => (
            <i
              key={d.id}
              className="dp"
              style={{
                left: d.left,
                animationDuration: d.duration,
                animationDelay: d.delay,
                opacity: d.opacity,
              }}
            />
          ))}
        </div>
        <div style={{ overflow: 'hidden', width: '100%', height: '100%' }}>
          <div className="tr" id="tr" style={{ transform: `translateX(-${slideIdx * 100}%)` }}>
            {HERO_SLIDES.map((slide, idx) => {
              const isOn = heroReady && idx === slideIdx;
              const isPortraitProduct = idx === 0 || idx === 2;
              return (
                <div key={slide.tabNum} className={`sl${isOn ? ' on' : ''}`}>
                  <div
                    className={`sl-bg${isPortraitProduct ? ' poster-bg' : ''}`}
                  >
                    <img src={slide.img} alt={slide.alt} />
                  </div>
                  <div className="blinds" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                  </div>
                  <div className="sl-cnt">
                    <div className="ey">{slide.eyebrow}</div>
                    <SplitHeading as="h1">
                      {slide.titleBefore}
                      <em>
                        {slide.titleEm}
                        <svg className="hl-svg" viewBox="0 0 260 12" preserveAspectRatio="none">
                          <path d="M2 8 Q130 1 258 7" />
                        </svg>
                      </em>
                    </SplitHeading>
                    <p className="sl-sub">{slide.sub}</p>
                    <div className="sl-btns">
                      <a className="b" href="#services">
                        {slide.primaryBtn}
                        <Icon name="arrow-right" />
                      </a>
                      <a className="b chase" href="#contact">
                        {slide.secondaryBtn}
                        <Icon name="message-circle" />
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="ct-overlay">
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.tabNum}
              className={`dt${heroReady && idx === slideIdx ? ' on' : ''}`}
              aria-label={`Slide ${idx + 1}`}
              onClick={() => goToSlide(idx)}
            >
              {slide.tabNum} <b>{slide.tabLabel}</b>
            </button>
          ))}
        </div>
      </div>

      {/* Trust Ribbon */}
      <div className="trust-bar">
        <div className="trust-inner">
          {TRUST_ITEMS.map((item, idx) => (
            <div
              key={item.title}
              className="trust-item bd sp rv fly-drop"
              style={{ '--d': `${(idx % 4) * 0.08}s` }}
            >
              <div className="ico">
                <Icon name={item.icon} />
              </div>
              <div>
                <b>{item.title}</b>
                <span>{item.sub}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Dual Kinetic Marquee */}
      <div className="mq">
        <div id="mq1">
          {[0, 1].map((dup) => (
            <span key={dup}>
              {PRODUCTS.slice(0, 4).map((p) => (
                <span key={`${dup}-${p.n}`}>
                  {shortProductName(p.n)}
                  <Icon name="droplet" />
                </span>
              ))}
              <span>
                Installation &amp; Agronomy
                <Icon name="sprout" />
              </span>
            </span>
          ))}
        </div>
        <div id="mq2">
          {[0, 1].map((dup) => (
            <span key={dup}>
              Save water<Icon name="sprout" />
              Grow more<Icon name="sun" />
              Smart farming<Icon name="droplet" />
              Healthy crops<Icon name="leaf" />
              Precision irrigation<Icon name="map-pin" />
            </span>
          ))}
        </div>
      </div>

      {/* About Summary */}
      <div className="sc home-about">
        <div className="w g2">
          <div className="ab">
            <div className="im rv fly-l">
              <img src="/MAULI%20Irrigation%20in%20the%20Fields.png" alt="Field installation of flexible irrigation pipe and drip lines" />
            </div>
            <div className="im px rv fly-r" style={{ '--d': '.15s' }}>
              <img
                src="/Mauli%20Drip%20Irrigation%20Farm%20Advertisement.png"
                alt="Mauli Hydrogol drip pipe advertisement in an irrigated field"
              />
            </div>
            <div className="glass rv fly-t" style={{ '--d': '.28s' }}>
              <Icon name="shield-check" />
              <div>
                <b>10+ Years</b>
                <span>Agricultural experience</span>
              </div>
            </div>
          </div>
          <div className="rv fly-r">
            <div className="ey">
              <Icon name="leaf" />
              About Mauli Drip Irrigation
            </div>
            <SplitHeading as="h2" className="split-h2 rv" style={{ marginTop: 14 }}>
              Every drop, <em>used efficiently</em>
            </SplitHeading>
            <p className="m" style={{ marginTop: 18 }}>
              Mauli Drip Irrigation is an irrigation solutions company dedicated to providing quality, reliable and
              cost-effective drip irrigation products to farmers. We focus on delivering efficient water management
              solutions that support better crop growth, reduce water wastage and promote sustainable agriculture.
            </p>
            <ul className="ck">
              <li>
                <Icon name="check" />
                Making modern irrigation technology accessible to every farmer
              </li>
              <li>
                <Icon name="check" />
                Dependable Hydrogol Drip, Flat Drip, and Rain Pipe systems built to last
              </li>
              <li>
                <Icon name="check" />
                Long-term relationships with farmers, dealers &amp; distributors
              </li>
            </ul>
            <div className="st">
              <div className="bd sp rv fly-drop" style={{ '--d': '0s' }}>
                <b data-n="10" data-s="+">0</b>
                <span className="m">Years field expertise</span>
              </div>
              <div className="bd sp rv fly-drop" style={{ '--d': '0.08s' }}>
                <b data-n="65" data-s="%">0</b>
                <span className="m">Avg. water saved</span>
              </div>
              <div className="bd sp rv fly-drop" style={{ '--d': '0.16s' }}>
                <b data-n="40" data-s="%">0</b>
                <span className="m">Higher crop yield</span>
              </div>
            </div>
            <a className="b" href="#about">
              Our story &amp; leadership
              <Icon name="arrow-right" />
            </a>
          </div>
        </div>
      </div>

      {/* Product Showcase Grid */}
      <div className="sc tint">
        <div className="w">
          <div className="hd rv fly-t">
            <div>
              <div className="ey">
                <Icon name="droplets" />
                Core product systems
              </div>
              <SplitHeading as="h2" className="split-h2 rv">
                Solutions for <em>every field</em>
              </SplitHeading>
            </div>
          </div>
          <div
            className="car"
            id="car"
            ref={carRef}
            onPointerEnter={() => setCarPaused(true)}
            onPointerLeave={() => setCarPaused(false)}
            onTouchStart={() => setCarPaused(true)}
            onTouchEnd={() => setTimeout(() => setCarPaused(false), 2000)}
          >
            {PRODUCTS.slice(0, 4).map((p, k) => (
              <div
                key={p.n}
                className={`pc tl bd sp in${activeProductIdx === k ? ' is-active' : ''}`}
                style={{ '--d': `${k * 0.11}s`, '--wd': `${k * 0.55}s` }}
              >
                <div className="im">
                  <img src={p.img} alt={p.alt} loading="lazy" />
                </div>
                <div className="ic">
                  <Icon name={p.i} />
                </div>
                <h3>{p.n}</h3>
                <div className="spec-row">
                  {p.badges.map((b, i) => (
                    <span key={b} className={`tag${i ? ' gold' : ''}`}>
                      {b}
                    </span>
                  ))}
                </div>
                <p className="m" style={{ fontSize: 14.5 }}>
                  {p.d}
                </p>
                <a
                  className="lk"
                  href="#services"
                  onClick={() => {
                    if (onSelectService) onSelectService(k);
                  }}
                >
                  View specifications <Icon name="arrow-right" />
                </a>
                <span className="pc-bar" aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Why Choose Mauli Bento */}
      <div className="sc">
        <div className="w">
          <div className="hd rv fly-t">
            <div>
              <div className="ey">
                <Icon name="shield-check" />
                Why choose Mauli
              </div>
              <SplitHeading as="h2" className="split-h2 rv">
                Built for <em>farmer success</em>
              </SplitHeading>
            </div>
          </div>
          <div className="bn">
            <div className="big bd sp rv fly-drop" style={{ '--d': '0s' }}>
              <div className="im">
                <img
                  src="/MAULI%20Drip%20Irrigation_%20Efficient%20Field%20Sprays.png"
                  alt="Mauli Rain Pipe spraying water across crop rows"
                />
              </div>
              <div className="glass">
                <b style={{ fontFamily: "'Fraunces',serif", fontSize: 22 }}>Proven terrain performance</b>
                <span>
                  Reliable micro-irrigation tailored for small vegetable plots, sloped orchards, and expansive
                  commercial acreage.
                </span>
              </div>
            </div>
            <div className="bd sp rv fly-drop" style={{ '--d': '0.08s' }}>
              <Icon name="droplets" className="L" />
              <h3>Save up to 65% water</h3>
              <span className="m">Targeted root-zone delivery cuts evaporation &amp; runoff.</span>
            </div>
            <div className="bd sp rv fly-drop" style={{ '--d': '0.16s' }}>
              <Icon name="shield-check" className="L" />
              <h3>Quality &amp; affordability</h3>
              <span className="m">Cost-effective drip &amp; rain pipes accessible to every farmer.</span>
            </div>
            <div className="wide bd sp rv fly-drop" style={{ '--d': '0.24s' }}>
              <span className="num">10+ years</span>
              <h3>Guided by real field experience</h3>
              <span className="m">
                Sustainable, affordable systems plus installation, maintenance &amp; agricultural consulting.
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 4-Step Process */}
      <div className="sc tint">
        <div className="w">
          <div className="hd rv fly-t" style={{ justifyContent: 'center', textAlign: 'center' }}>
            <div>
              <div className="ey">
                <Icon name="check" />
                How we work
              </div>
              <SplitHeading as="h2" className="split-h2 rv">
                From soil check to <em>bumper harvest</em>
              </SplitHeading>
            </div>
          </div>
          <div className="stp">
            <div className="rv fly-l">
              <span className="n">1</span>
              <h3>Crop &amp; water audit</h3>
              <p className="m">We evaluate your crop spacing, soil type, and water pressure.</p>
            </div>
            <div className="rv fly-b" style={{ '--d': '.1s' }}>
              <span className="n">2</span>
              <h3>Custom system plan</h3>
              <p className="m">Select optimal Hydrogol Drip, Flat Drip, or Rain Pipe specs.</p>
            </div>
            <div className="rv fly-t" style={{ '--d': '.2s' }}>
              <span className="n">3</span>
              <h3>Field installation</h3>
              <p className="m">Clean mainline, submain, and lateral layout tested for uniform flow.</p>
            </div>
            <div className="rv fly-r" style={{ '--d': '.3s' }}>
              <span className="n">4</span>
              <h3>Ongoing support</h3>
              <p className="m">7-day maintenance guidance and seasonal agronomy advice.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Continuous Seamless Scrolling Projects Showcase */}
      <div className="sc">
        <div className="w">
          <div className="hd rv fly-l">
            <div>
              <div className="ey">
                <Icon name="layers" />
                Field deployments
              </div>
              <SplitHeading as="h2" className="split-h2 rv">
                Explore our <em>projects</em>
              </SplitHeading>
            </div>
          </div>
          <div className="car rv fly-drop" id="pjs">
            <div className="pjs-track">
              {[...PROJECT_ITEMS, ...PROJECT_ITEMS].map((item, idx) => (
                <div key={`${item.title}-${idx}`} className="im pj">
                  <img src={item.img} className={item.imgClass} alt={item.title} loading="lazy" />
                  <div className="glass">
                    <Icon name="map-pin" />
                    <div>
                      <b>{item.title}</b>
                      <span>Mauli Drip Irrigation</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Farmer Testimonials */}
      <div className="sc tint">
        <div className="w">
          <div className="hd rv fly-t">
            <div>
              <div className="ey">
                <Icon name="star" />
                5.0 ★ Sample Reviews
              </div>
              <SplitHeading as="h2" className="split-h2 rv">
                Trusted by <em>modern growers</em>
              </SplitHeading>
            </div>
            <a className="b o" href="#gallery">
              View field gallery
              <Icon name="arrow-right" />
            </a>
          </div>
          <div className="g3">
            {TESTIMONIALS.map((rev, idx) => (
              <div
                key={rev.name}
                className="rev-card bd sp rv fly-drop"
                style={{ '--d': `${(idx % 4) * 0.08}s` }}
              >
                <div className="stars">
                  {[0, 1, 2, 3, 4].map((s) => (
                    <Icon key={s} name="star" />
                  ))}
                </div>
                <p className="m">{rev.quote}</p>
                <div className="rev-meta">
                  <div className="avatar">{rev.avatar}</div>
                  <div>
                    <b>{rev.name}</b>
                    <br />
                    <span className="m" style={{ fontSize: 13 }}>
                      {rev.region}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Banner */}
      <div className="cta rv fly-diag">
        <div className="w">
          <div style={{ display: 'grid', gap: 20, justifyItems: 'start' }}>
            <div className="ey">
              <Icon name="phone" />
              Let’s talk
            </div>
            <SplitHeading as="h2" className="split-h2 rv">
              Upgrade your farm with <em>Mauli Drip Irrigation</em>
            </SplitHeading>
            <p className="m">
              Get honest recommendations on Hydrogol Drip, Flat Drip, Rain Pipe sizing, and layout costing—direct from our
              agricultural support team.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <a className="b" href="#contact">
                Request farm quote
                <Icon name="arrow-right" />
              </a>
              <a className="b o" href="tel:+919356161738">
                <Icon name="phone" />
                Call +91 93561 61738
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
