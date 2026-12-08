import Icon from '../components/Icon';
import SplitHeading from '../components/SplitHeading';

const MILESTONES = [
  { yr: 'Year 1', title: 'Foundation', desc: 'Started supporting regional growers with practical drip irrigation guidance.' },
  { yr: 'Phase 2', title: 'Supply Hub', desc: 'Expanded supply & quality-testing facility for drip and lateral piping.' },
  { yr: 'Phase 3', title: 'Product Range', desc: 'Introduced Hydrogol Drip, Flat Drip, and Rain Pipe product lines.' },
  { yr: 'Today', title: '5.0 ★ Partner', desc: 'Serving smallholders to large agri-projects 7 days a week.' },
];

const VALUES = [
  {
    icon: 'droplets',
    title: 'Precision Water Conservation',
    desc: 'Every drop delivered directly to the active root zone, cutting waste and electricity costs.',
  },
  {
    icon: 'shield-check',
    title: 'Quality & Reliability',
    desc: 'Dependable products with strict quality control and consistent emitter flow performance.',
  },
  {
    icon: 'wrench',
    title: 'Installation & Maintenance',
    desc: 'Complete field setup, pressure balancing, and ongoing maintenance support whenever you need it.',
  },
  {
    icon: 'sprout',
    title: 'Agricultural Consulting',
    desc: 'Crop-wise guidance on spacing, fertigation scheduling, and seasonal irrigation best practices.',
  },
];

export default function About() {
  return (
    <section className="pg on" id="p-about">
      <div className="ph ph-about">
        <div className="w">
          <div className="ph-about-top rv fly-t">
            <div className="ey">
              <Icon name="leaf" />
              About us
            </div>
            <SplitHeading as="h1" className="split-h2 rv">
              Welcome to <em>Mauli Drip Irrigation</em>
            </SplitHeading>
            <p className="m" style={{ fontSize: 18 }}>
              An irrigation solutions company dedicated to providing quality, reliable and cost-effective drip irrigation products to farmers.
            </p>
          </div>
          <div className="ph-strip">
            <div className="im rv fly-l">
              <img src="/MAULI%20Irrigation%20in%20the%20Fields.png" alt="Farmers laying flexible irrigation lines" />
            </div>
            <div className="im rv fly-b" style={{ '--d': '.1s' }}>
              <img
                src="/Drip%20Irrigation%20in%20a%20Sunlit%20Field.png"
                alt="Drip irrigation sprinklers watering a sunlit field"
              />
            </div>
            <div className="im rv fly-r" style={{ '--d': '.2s' }}>
              <img src="F3.jfif" alt="Irrigation pipe coils and field coverage" />
            </div>
          </div>
        </div>
      </div>

      <div className="sc">
        <div className="w g2">
          <div className="ab">
            <div className="im rv fly-l">
              <img src="/MAULI%20Irrigation%20in%20the%20Fields.png" alt="Agricultural field setup with flexible drip irrigation" />
            </div>
            <div className="im px rv fly-r" style={{ '--d': '.15s' }}>
              <img
                src="/Drip%20Irrigation%20in%20a%20Sunlit%20Field.png"
                alt="Drip irrigation sprinklers watering a sunlit field"
              />
            </div>
            <div className="glass rv fly-t" style={{ '--d': '.25s' }}>
              <Icon name="award" />
              <div>
                <b>5.0 ★ Quality</b>
                <span>Trusted agri partner</span>
              </div>
            </div>
          </div>
          <div className="rv fly-r">
            <div className="ey">
              <Icon name="user" />
              Our Vision
            </div>
            <SplitHeading as="h2" className="split-h2 rv" style={{ marginTop: 14 }}>
              About <em>Mauli Drip</em>
            </SplitHeading>
            <p className="m" style={{ marginTop: 18 }}>
              Mauli Drip Irrigation is an irrigation solutions company dedicated to providing quality, reliable and cost-effective drip irrigation products to farmers. We focus on delivering efficient water management solutions that support better crop growth, reduce water wastage and promote sustainable agriculture.
            </p>
            <p className="m" style={{ marginTop: 14 }}>
              With a commitment to quality and customer satisfaction, we aim to make modern irrigation technology accessible to every farmer. Our vision is to build long-term relationships with farmers, dealers and distributors by providing dependable products and trusted service.
            </p>
            <div
              style={{
                marginTop: 22,
                padding: '18px 22px',
                borderLeft: '4px solid var(--gold)',
                background: '#fff',
                borderRadius: '0 18px 18px 0',
                boxShadow: 'var(--shadow-sm)',
              }}
            >
              <p style={{ fontFamily: "'Fraunces',serif", fontStyle: 'italic', fontSize: 18 }}>
                "When every drop reaches the root zone on time, farmers gain both water security and stronger harvests."
              </p>
              <span className="m" style={{ fontSize: 13 }}>
                — Mauli Drip Irrigation
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="sc tint">
        <div className="w">
          <div className="hd rv fly-l">
            <div>
              <div className="ey">
                <Icon name="compass" />
                Our journey
              </div>
              <SplitHeading as="h2" className="split-h2 rv">
                Milestones of <em>trust</em>
              </SplitHeading>
            </div>
          </div>
          <div className="tl-grid">
            {MILESTONES.map((item, idx) => (
              <div
                key={item.yr}
                className="tl-card bd sp rv fly-drop"
                style={{ '--d': `${(idx % 4) * 0.08}s` }}
              >
                <span className="tl-yr">{item.yr}</span>
                <h3>{item.title}</h3>
                <p className="m">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="sc">
        <div className="w">
          <div className="hd rv fly-t">
            <div>
              <div className="ey">
                <Icon name="check" />
                What we stand for
              </div>
              <SplitHeading as="h2" className="split-h2 rv">
                Core <em>values &amp; services</em>
              </SplitHeading>
            </div>
          </div>
          <div className="bn" style={{ gridAutoRows: 230 }}>
            {VALUES.map((val, idx) => (
              <div
                key={val.title}
                className="wide bd sp rv fly-drop"
                style={{ '--d': `${(idx % 4) * 0.08}s` }}
              >
                <Icon name={val.icon} className="L" />
                <h3>{val.title}</h3>
                <span className="m">{val.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
