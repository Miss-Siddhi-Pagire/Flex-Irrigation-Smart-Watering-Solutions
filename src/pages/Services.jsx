import Icon from '../components/Icon';
import SplitHeading from '../components/SplitHeading';
import { PRODUCTS, shortProductName } from '../data/products';
import { useEffect, useRef } from 'react';

const QUICK_PICKS = [
  { idx: 0, img: '/Mauli%20Drip%20Irrigation%20Farm%20Advertisement.png', alt: 'Mauli Hydrogol drip pipe advertisement in an irrigated field', title: 'Mauli Hydrogol Drip', sub: '16 / 20 mm • 4 LPH', fly: 'fly-t', delay: '0s' },
  { idx: 1, img: '/MAULI%20Irrigation%20in%20the%20Fields.png', alt: 'Flat Drip', title: 'Mauli Flat Drip', sub: '16 / 20 mm • 4 LPH', fly: 'fly-r', delay: '.08s' },
  { idx: 2, img: '/MAULI%20Drip%20Irrigation_%20Efficient%20Field%20Sprays.png', alt: 'Mauli Rain Pipe spraying water across crop rows', title: 'Mauli Rain Pipe', sub: '2–4m Spray Coverage', fly: 'fly-b', delay: '.16s' },
];

export default function Services({ activeTab, onSelectTab, onSelectQuote }) {
  const tbRef = useRef(null);
  const panelRef = useRef(null);

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return undefined;
    const els = panel.querySelectorAll('.rv');
    els.forEach((el) => el.classList.remove('in'));
    let id2 = 0;
    const id1 = requestAnimationFrame(() => {
      id2 = requestAnimationFrame(() => {
        els.forEach((el) => el.classList.add('in'));
      });
    });
    return () => {
      cancelAnimationFrame(id1);
      cancelAnimationFrame(id2);
    };
  }, [activeTab]);

  const currentProduct = PRODUCTS[activeTab] || PRODUCTS[0];

  const handleQuickPick = (idx) => {
    onSelectTab(idx);
    if (tbRef.current) {
      tbRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="pg on" id="p-services">
      <div className="ph ph-services">
        <div className="w">
          <div className="rv fly-l">
            <div className="ey">
              <Icon name="droplets" />
              Products &amp; Services
            </div>
            <SplitHeading as="h1" className="split-h2 rv">
              Mauli irrigation <em>solutions</em>
            </SplitHeading>
            <p className="m" style={{ maxWidth: 540, fontSize: 18 }}>
              Select a system on the right to jump straight to its engineering specs, crop suitability, and sizing
              details.
            </p>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 20 }}>
              <span className="tag">16–63 mm Pipes</span>
              <span className="tag gold">4 LPH Discharge</span>
              <span className="tag">7-Day Support</span>
            </div>
          </div>
          <div className="srv-pick">
            {QUICK_PICKS.map((pick, idx) => (
              <button
                key={pick.title}
                type="button"
                className="pick-card bd sp rv fly-drop"
                style={{ '--d': `${(idx % 4) * 0.08}s` }}
                onClick={() => handleQuickPick(pick.idx)}
              >
                <img src={pick.img} alt={pick.alt} />
                <div>
                  <b>{pick.title}</b>
                  <span>{pick.sub}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="sc">
        <div className="w">
          <div className="tb" id="tb" ref={tbRef}>
            {PRODUCTS.map((p, k) => (
              <button
                key={p.n}
                type="button"
                className={activeTab === k ? 'on' : ''}
                onClick={() => onSelectTab(k)}
              >
                {shortProductName(p.n)}
              </button>
            ))}
          </div>
          <div id="pns" ref={panelRef}>
            <div key={currentProduct.n} className="pn on">
              <div>
                <div className="ey" style={{ marginBottom: 12 }}>
                  <Icon name={currentProduct.i} />
                  {currentProduct.badges.join(' • ')}
                </div>
                <SplitHeading as="h2" className="split-h2 rv">
                  {currentProduct.n}
                </SplitHeading>
                <p className="m" style={{ marginTop: 14, fontSize: 17.5 }}>
                  {currentProduct.d}
                </p>
                <ul className="ck">
                  {currentProduct.f.map((feat) => (
                    <li key={feat}>
                      <Icon name="check" />
                      {feat}
                    </li>
                  ))}
                </ul>
                <div className="spec-grid">
                  {currentProduct.specs.map(([label, val]) => (
                    <div key={label} className="spec-cell bd sp">
                      <span>{label}</span>
                      <b>{val}</b>
                    </div>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                  <a
                    className="b"
                    href="#contact"
                    onClick={() => {
                      if (onSelectQuote) onSelectQuote(currentProduct.n);
                    }}
                  >
                    Request quote for {shortProductName(currentProduct.n)}
                    <Icon name="arrow-right" />
                  </a>
                  <a className="b o" href="tel:+919356161738">
                    <Icon name="phone" />
                    Call for pricing
                  </a>
                </div>
              </div>
              <div className="im rv fly-r in">
                <img src={currentProduct.img} alt={currentProduct.alt} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="sc tint">
        <div className="w">
          <div className="hd rv fly-l">
            <div>
              <div className="ey">
                <Icon name="sliders" />
                Quick comparison
              </div>
              <SplitHeading as="h2" className="split-h2 rv">
                Compare Mauli <em>systems side-by-side</em>
              </SplitHeading>
            </div>
          </div>
          <div className="tbl-wrap bd sp rv fly-b">
            <table>
              <thead>
                <tr>
                  <th>Feature</th>
                  <th>Mauli Hydrogol Drip</th>
                  <th>Mauli Flat Drip</th>
                  <th>Mauli Rain Pipe</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><b>Primary Role</b></td>
                  <td>Long-life root watering</td>
                  <td>Economical seasonal drip</td>
                  <td>Rain-like overhead spray</td>
                </tr>
                <tr>
                  <td><b>Pipe Size</b></td>
                  <td>16 mm, 20 mm</td>
                  <td>16 mm, 20 mm</td>
                  <td>20 mm</td>
                </tr>
                <tr>
                  <td><b>Discharge / Spread</b></td>
                  <td>4 LPH emitters</td>
                  <td>4 LPH emitters</td>
                  <td>2–4 meter spray width</td>
                </tr>
                <tr>
                  <td><b>Operating Pressure</b></td>
                  <td>1 – 1.5 kg/cm²</td>
                  <td>1 – 1.5 kg/cm²</td>
                  <td>1 – 1.5 kg/cm²</td>
                </tr>
                <tr>
                  <td><b>Best Suited Crops</b></td>
                  <td>Orchards, Grapes, Sugarcane</td>
                  <td>Tomato, Chilli, Cotton</td>
                  <td>Onion, Greens, Nurseries</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
