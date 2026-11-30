import { useEffect, useMemo, useRef, useState } from 'react';
import Icon from '../components/Icon';
import SplitHeading from '../components/SplitHeading';
import { HERO_SLIDES, PRODUCTS, shortProductName } from '../data/products';
import { GALLERY_ITEMS } from '../data/gallery';
import { FAQS } from '../data/faqs';
import { CROP_DATA, CROP_OPTIONS, SOIL_PROFILES } from '../data/cropData';

const TRUST_ITEMS = [
  { icon: 'award', title: '5.0 ★ Farmer Rating', sub: 'Verified customer trust' },
  { icon: 'droplets', title: '65% Water Conservation', sub: 'Precision root delivery' },
  { icon: 'wrench', title: 'Turnkey Installation', sub: 'Survey, setup & service' },
  { icon: 'clock', title: '7-Day Farm Support', sub: '9:00 AM – 6:00 PM hours' },
];

const TESTIMONIALS = [
  {
    avatar: 'A',
    quote:
      '“Switching our 6-acre orchard to Mauli 16mm Round Drip Pipe cut borewell pumping hours in half. Emitter flow remained uniform at 4 LPH even at the far tail end.”',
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

  // Interactive Water-Saving & Yield Calculator state
  const [cropKey, setCropKey] = useState('orchard');
  const [acres, setAcres] = useState(5);
  const [soilMul, setSoilMul] = useState(1);

  const crop = CROP_DATA[cropKey];
  const waterPct = Math.min(74, Math.round(crop.water * (soilMul > 1 ? 1.06 : 1)));
  const litersM = ((crop.baseL * acres * soilMul) / 1000000).toFixed(2);
  const acreLabel = `${acres} ${acres === 1 ? 'Acre' : 'Acres'}`;

  const handleCalcQuote = () => {
    const txt = `Hi Mauli Drip Irrigation! I used your Farm Estimator for ${acreLabel} (${crop.sys}). Estimated saving: ${waterPct}% water (${litersM}M L/season). Please share a quote.`;
    window.open(`https://wa.me/919356161738?text=${encodeURIComponent(txt)}`, '_blank');
  };

  // FAQ accordion state
  const [openFaq, setOpenFaq] = useState(0);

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
              return (
                <div key={slide.tabNum} className={`sl${isOn ? ' on' : ''}`}>
                  <div className="sl-bg">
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
      <div className="sc">
        <div className="w g2">
          <div className="ab">
            <div className="im rv fly-l">
              <img src="/MAULI%20Irrigation%20in%20the%20Fields.png" alt="Field installation of flexible irrigation pipe and drip lines" />
            </div>
            <div className="im px rv fly-r" style={{ '--d': '.15s' }}>
              <img src="F5.jfif" alt="Drip irrigation droplet watering crop root zone" />
            </div>
            <div className="glass rv fly-t" style={{ '--d': '.28s' }}>
              <Icon name="shield-check" />
              <div>
                <b>15+ Years</b>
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
                Dependable Round Drip, Flat Drip, and Rain Pipe systems built to last
              </li>
              <li>
                <Icon name="check" />
                Long-term relationships with farmers, dealers &amp; distributors
              </li>
            </ul>
            <div className="st">
              <div className="bd sp rv fly-drop" style={{ '--d': '0s' }}>
                <b data-n="15" data-s="+">0</b>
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
                className={`pc tl bd sp rv fly-drop${activeProductIdx === k ? ' is-active' : ''}`}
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

      {/* Interactive Water & Yield Savings Estimator */}
      <div className="sc">
        <div className="w">
          <div className="hd rv fly-l">
            <div>
              <div className="ey">
                <Icon name="calculator" />
                Interactive farm estimator
              </div>
              <SplitHeading as="h2" className="split-h2 rv">
                Calculate your <em>water &amp; yield gain</em>
              </SplitHeading>
            </div>
            <p className="m" style={{ maxWidth: 420 }}>
              Select your crop type and acreage to see which Mauli Drip Irrigation setup fits best and how much water
              you conserve each season.
            </p>
          </div>
          <div className="calc-wrap rv fly-b bd sp" id="calc">
            <div style={{ display: 'grid', gap: 20, alignContent: 'start' }}>
              <div>
                <b style={{ display: 'block', marginBottom: 10, fontSize: 14 }}>
                  1. Choose your primary crop category
                </b>
                <div className="calc-crops" id="calcCrops">
                  {CROP_OPTIONS.map((opt) => (
                    <button
                      key={opt.key}
                      type="button"
                      className={`crop-btn${cropKey === opt.key ? ' on' : ''}`}
                      onClick={() => setCropKey(opt.key)}
                    >
                      <Icon name={opt.icon} />
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="range-box">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <b style={{ fontSize: 14 }}>2. Farm area (Acres)</b>
                  <span
                    style={{ font: "700 22px 'Fraunces',serif", color: 'var(--a)' }}
                    id="acreVal"
                  >
                    {acreLabel}
                  </span>
                </div>
                <input
                  type="range"
                  id="acreRange"
                  min="1"
                  max="50"
                  value={acres}
                  onChange={(e) => setAcres(+e.target.value)}
                  aria-label="Farm size in acres"
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--m)' }}>
                  <span>1 Acre</span>
                  <span>25 Acres</span>
                  <span>50 Acres</span>
                </div>
              </div>
              <div className="range-box">
                <b style={{ fontSize: 14 }}>3. Soil &amp; terrain profile</b>
                <select
                  id="soilSel"
                  aria-label="Soil profile"
                  value={String(soilMul)}
                  onChange={(e) => setSoilMul(+e.target.value)}
                >
                  {SOIL_PROFILES.map((sp) => (
                    <option key={sp.value} value={sp.value}>
                      {sp.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="calc-out">
              <div>
                <span className="tag gold" style={{ marginBottom: 10 }}>
                  Recommended Setup
                </span>
                <h3 id="recSys" style={{ fontSize: 26 }}>
                  {crop.sys}
                </h3>
                <p className="m" id="recDesc" style={{ marginTop: 6, fontSize: 14.5 }}>
                  {crop.desc}
                </p>
              </div>
              <div className="calc-kpis">
                <div className="kpi bd sp">
                  <b id="kWater">{waterPct}%</b>
                  <span>Water conserved vs flood</span>
                </div>
                <div className="kpi bd sp">
                  <b id="kYield">+{crop.yield}%</b>
                  <span>Estimated yield uplift</span>
                </div>
                <div className="kpi bd sp">
                  <b id="kLiters">{litersM}M L</b>
                  <span>Water saved / season</span>
                </div>
                <div className="kpi bd sp">
                  <b id="kPump">{crop.pump}%</b>
                  <span>Pump electricity saved</span>
                </div>
              </div>
              <button type="button" className="b" id="calcQuote" onClick={handleCalcQuote}>
                <Icon name="message-circle" />
                Send this estimate on WhatsApp
                <Icon name="arrow-right" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Emerald-Teal Engineering & Efficiency Comparison Band */}
      <div className="dark-band sc rv fly-b" id="cmpBand">
        <div className="w g2">
          <div>
            <div className="ey">
              <Icon name="bar-chart-3" />
              Precision engineering
            </div>
            <SplitHeading as="h2" className="split-h2 rv" style={{ marginTop: 14 }}>
              Why micro-irrigation beats <em>flood watering</em>
            </SplitHeading>
            <p className="m" style={{ marginTop: 16 }}>
              Traditional flood irrigation wastes over half of your pumped water to runoff, deep percolation, and
              evaporation. Mauli systems deliver balanced moisture and nutrients directly to the active root zone.
            </p>
            <div className="cmp-list">
              <div className="cmp-row">
                <div className="cmp-head">
                  <span>Water Use Efficiency</span>
                  <span style={{ color: 'var(--gold-light)' }}>Mauli 92% vs Flood 42%</span>
                </div>
                <div className="cmp-bars">
                  <div className="bar-track">
                    <div className="bar-fill flex" style={{ '--target': '92%' }} />
                  </div>
                  <div className="bar-track">
                    <div className="bar-fill trad" style={{ '--target': '42%' }} />
                  </div>
                </div>
              </div>
              <div className="cmp-row">
                <div className="cmp-head">
                  <span>Fertilizer Uptake (Fertigation)</span>
                  <span style={{ color: 'var(--gold-light)' }}>Mauli 88% vs Flood 38%</span>
                </div>
                <div className="cmp-bars">
                  <div className="bar-track">
                    <div className="bar-fill flex" style={{ '--target': '88%' }} />
                  </div>
                  <div className="bar-track">
                    <div className="bar-fill trad" style={{ '--target': '38%' }} />
                  </div>
                </div>
              </div>
              <div className="cmp-row">
                <div className="cmp-head">
                  <span>Root-Zone Moisture Uniformity</span>
                  <span style={{ color: 'var(--gold-light)' }}>Mauli 95% vs Flood 45%</span>
                </div>
                <div className="cmp-bars">
                  <div className="bar-track">
                    <div className="bar-fill flex" style={{ '--target': '95%' }} />
                  </div>
                  <div className="bar-track">
                    <div className="bar-fill trad" style={{ '--target': '45%' }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div style={{ display: 'grid', gap: 16 }}>
            <div className="dark-card bd sp rv fly-drop" style={{ '--d': '0s' }}>
              <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                <Icon name="shield-check" style={{ color: 'var(--gold-light)', width: 28, height: 28 }} />
                <div>
                  <h3>Anti-Clog Turbulent Flow</h3>
                  <p className="m" style={{ marginTop: 6 }}>
                    Precision-molded cylindrical and flat emitters feature wide labyrinth passages that flush silt
                    particles naturally.
                  </p>
                </div>
              </div>
            </div>
            <div className="dark-card bd sp rv fly-drop" style={{ '--d': '0.08s' }}>
              <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                <Icon name="sun" style={{ color: 'var(--gold-light)', width: 28, height: 28 }} />
                <div>
                  <h3>UV-Stabilized Virgin Polymers</h3>
                  <p className="m" style={{ marginTop: 6 }}>
                    Formulated to withstand harsh summer heat and solar radiation without cracking, warping, or premature
                    brittleness.
                  </p>
                </div>
              </div>
            </div>
            <div className="dark-card bd sp rv fly-drop" style={{ '--d': '0.16s' }}>
              <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                <Icon name="compass" style={{ color: 'var(--gold-light)', width: 28, height: 28 }} />
                <div>
                  <h3>Custom Field Hydraulics</h3>
                  <p className="m" style={{ marginTop: 6 }}>
                    Every layout is matched to your borewell discharge, slope gradient, crop spacing, and soil
                    absorption rate.
                  </p>
                </div>
              </div>
            </div>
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
                <img src="F4.jfif" alt="Wide-area field sprinkler rain pipe irrigation" />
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
              <span className="num">15+ years</span>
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
              <p className="m">Select optimal Round Drip, Flat Drip, or Rain Pipe specs.</p>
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
              {[...GALLERY_ITEMS, ...GALLERY_ITEMS].map((item, idx) => (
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

      {/* FAQ Accordion */}
      <div className="sc">
        <div className="w">
          <div className="hd rv fly-t" style={{ justifyContent: 'center', textAlign: 'center' }}>
            <div>
              <div className="ey">
                <Icon name="help-circle" />
                Common questions
              </div>
              <SplitHeading as="h2" className="split-h2 rv">
                Farmer <em>FAQ</em>
              </SplitHeading>
            </div>
          </div>
          <div className="faq-list rv fly-b" id="faqList">
            {FAQS.map((f, i) => {
              const isOpen = openFaq === i;
              return (
                <div
                  key={f[0]}
                  className={`faq-item bd sp rv fly-drop${isOpen ? ' open' : ''}`}
                  style={{ '--d': `${(i % 4) * 0.08}s` }}
                >
                  <button
                    type="button"
                    className="faq-q"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : i)}
                  >
                    {f[0]}
                    <Icon name="chevron-down" />
                  </button>
                  <div className="faq-a">
                    <div>
                      <p>{f[1]}</p>
                    </div>
                  </div>
                </div>
              );
            })}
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
              Get honest recommendations on Round Drip, Flat Drip, Rain Pipe sizing, and layout costing—direct from our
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
          <div className="im">
            <img src="F7.jfif" alt="Flexible irrigation line watering corn crop rows" />
          </div>
        </div>
      </div>
    </section>
  );
}
