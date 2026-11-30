import Icon from './Icon';
import { PRODUCTS, shortProductName } from '../data/products';

export default function Footer({ onSelectService }) {
  const year = new Date().getFullYear();

  return (
    <footer>
      <div className="w">
        <div className="fg">
          <div>
            <div className="lg" style={{ marginBottom: 14 }}>
              <span>
                <Icon name="droplet" />
              </span>
              Mauli Drip Irrigation
            </div>
            <p className="m">
              Quality, reliable and cost-effective drip irrigation products for farmers—helping every drop grow more.
            </p>
          </div>
          <div>
            <h3>Systems</h3>
            <ul id="fs2">
              {PRODUCTS.map((p, idx) => (
                <li key={p.n}>
                  <a
                    href="#services"
                    onClick={() => {
                      if (onSelectService) onSelectService(idx);
                    }}
                  >
                    {shortProductName(p.n)}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Explore</h3>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About us</a></li>
              <li><a href="#services">Products &amp; Specs</a></li>
              <li><a href="#gallery">Field Gallery</a></li>
              <li><a href="#contact">Contact us</a></li>
            </ul>
          </div>
          <div>
            <h3>Reach Us</h3>
            <ul className="m">
              <li>Plot No. 12, Sample Agri Park, Sample City 000000</li>
              <li><a href="tel:+919356161738">+91 93561 61738</a></li>
              <li><a href="mailto:contact@example.com">contact@example.com</a></li>
              <li>Mon–Sun, 9:00 AM – 6:00 PM</li>
            </ul>
          </div>
        </div>
        <div className="cp m">
          <span>
            © <span id="yr">{year}</span> Mauli Drip Irrigation Systems. All rights reserved.
          </span>
          <span>Quality Drip Irrigation Solutions</span>
        </div>
      </div>
    </footer>
  );
}
