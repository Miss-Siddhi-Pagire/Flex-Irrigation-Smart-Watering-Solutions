import { useEffect, useState } from 'react';
import Icon from '../components/Icon';
import SplitHeading from '../components/SplitHeading';
import { PRODUCTS } from '../data/products';

export default function Contact({ selectedProduct }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [system, setSystem] = useState(selectedProduct || PRODUCTS[0].n);
  const [acres, setAcres] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedProduct) setSystem(selectedProduct);
  }, [selectedProduct]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const acreSuffix = acres ? ` (${acres})` : '';
    const txt = `Hi Mauli Drip Irrigation, I’m ${name} (${phone}). Interested in ${system}${acreSuffix}. ${message}`;
    setSubmitted(true);
    window.open(`https://wa.me/919356161738?text=${encodeURIComponent(txt)}`, '_blank');
  };

  return (
    <section className="pg on" id="p-contact">
      <div className="ph ph-contact">
        <div className="w">
          <div className="rv fly-l">
            <div className="ey">
              <Icon name="phone" />
              Contact us
            </div>
            <SplitHeading as="h1" className="split-h2 rv">
              Let’s talk about <em>your farm</em>
            </SplitHeading>
            <p className="m" style={{ maxWidth: 540, fontSize: 18 }}>
              Send your crop and acreage details for a quick sample quote, or connect instantly via phone, WhatsApp, or
              email.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 22 }}>
              <a className="b" href="tel:+919356161738">
                <Icon name="phone" />
                Call Now
              </a>
              <a className="b o" href="mailto:contact@example.com">
                <Icon name="mail" />
                Email Us
              </a>
            </div>
          </div>
          <div className="avail-card rv fly-r bd sp">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <b style={{ fontFamily: "'Fraunces',serif", fontSize: 20 }}>Quick Consultation</b>
              <span className="tag gold">Open 7 Days</span>
            </div>
            <div className="avail-row bd sp rv fly-drop" style={{ '--d': '0s' }}>
              <Icon name="clock" />
              <div>
                <b>Working Hours</b>
                <br />
                <span className="m" style={{ fontSize: 13 }}>
                  Mon – Sun, 9:00 AM – 6:00 PM
                </span>
              </div>
            </div>
            <div className="avail-row bd sp rv fly-drop" style={{ '--d': '0.08s' }}>
              <Icon name="message-circle" />
              <div>
                <b>WhatsApp Replies</b>
                <br />
                <span className="m" style={{ fontSize: 13 }}>
                  Fast farm layout &amp; spacing estimates
                </span>
              </div>
            </div>
            <div className="avail-row bd sp rv fly-drop" style={{ '--d': '0.16s' }}>
              <Icon name="map-pin" />
              <div>
                <b>Sample Location</b>
                <br />
                <span className="m" style={{ fontSize: 13 }}>
                  Plot No. 12, Sample Agri Park, Sample City
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="sc">
        <div className="w g2" style={{ alignItems: 'start' }}>
          <div style={{ display: 'grid', gap: 14 }}>
            <div className="in-c bd sp rv fly-drop" style={{ '--d': '0s' }}>
              <Icon name="user" />
              <div>
                <b>Owner &amp; Director</b>
                Your Name — Mauli Drip Irrigation
              </div>
            </div>
            <a className="in-c bd sp rv fly-drop" style={{ '--d': '0.08s' }} href="tel:+919356161738">
              <Icon name="phone" />
              <div>
                <b>Phone &amp; WhatsApp</b>
                +91 93561 61738
              </div>
            </a>
            <a className="in-c bd sp rv fly-drop" style={{ '--d': '0.16s' }} href="mailto:contact@example.com">
              <Icon name="mail" />
              <div>
                <b>Email</b>
                contact@example.com
              </div>
            </a>
            <a
              className="in-c bd sp rv fly-drop"
              style={{ '--d': '0.24s' }}
              href="https://www.google.com/maps/search/?api=1&query=Sample+City"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="map-pin" />
              <div>
                <b>Facility Address</b>
                Plot No. 12, Sample Agri Industrial Park, Sample City – 000000
              </div>
            </a>
            <div className="in-c bd sp rv fly-drop" style={{ '--d': '0s' }}>
              <Icon name="clock" />
              <div>
                <b>Working Hours</b>
                Monday – Sunday, 9:00 AM – 6:00 PM
              </div>
            </div>
          </div>

          <form id="fm" className="rv fly-r bd sp" onSubmit={handleSubmit}>
            <h3>Request a Farm Quote</h3>
            <p className="m" style={{ fontSize: 14 }}>
              Instant WhatsApp consultation with our irrigation team.
            </p>
            <div className="fm-row">
              <label>
                Your name
                <input
                  id="fn"
                  placeholder="e.g. Sample Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </label>
              <label>
                Phone number
                <input
                  id="fp"
                  type="tel"
                  placeholder="10-digit mobile"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
              </label>
            </div>
            <div className="fm-row">
              <label>
                System of interest
                <select id="fs" value={system} onChange={(e) => setSystem(e.target.value)}>
                  {PRODUCTS.map((p) => (
                    <option key={p.n} value={p.n}>
                      {p.n}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Farm size (Acres)
                <input
                  id="fa"
                  type="text"
                  placeholder="e.g. 5 Acres"
                  value={acres}
                  onChange={(e) => setAcres(e.target.value)}
                />
              </label>
            </div>
            <label>
              Crop &amp; message
              <textarea
                id="fx"
                rows={4}
                placeholder="Tell us your crop (e.g. Orchard, Onion, Tomato), region, or any questions..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </label>
            <button className="b" type="submit">
              <Icon name="send" />
              Send inquiry on WhatsApp
            </button>
            <div className={`toast${submitted ? ' on' : ''}`} id="fmToast">
              <Icon name="check-circle-2" />
              <span>Opening WhatsApp with your farm inquiry details!</span>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
