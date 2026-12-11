import type { CSSProperties } from 'react';

/** footer: width-filling softlife wordmark, address, hours, contacts, links, copyright and the Design: 8B credit */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <p className="footer__mark" aria-hidden="true" data-8b-motion="embolden">
        <span style={{ '--len': "8" } as CSSProperties}>soft<b data-8b-split="words">life</b></span>
      </p>
      <div className="footer__cols">
        <div>
          <h2 className="m-text-3">Visit</h2>
          <p>14 Linden Row<br />London W11 2QP</p>
        </div>
        <div>
          <h2 className="m-text-3">Hours</h2>
          <p>Mon–Fri 7:30–23:00<br />Sat–Sun 9:00–23:00</p>
        </div>
        <div>
          <h2 className="m-text-3">Write</h2>
          <ul>
            <li>
              <a data-8b-placeholder="email" className="m-link" href="mailto:hello@softlife.example">hello@softlife.example</a>
            </li>
            <li>
              <a data-8b-placeholder="phone" className="m-link" href="tel:+442000000000">+44 20 0000 0000</a>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="m-text-3">Follow</h2>
          <ul>
            <li>
              <a data-8b-placeholder="social" className="m-link" href="https://instagram.com/">Instagram</a>
            </li>
            <li>
              <a className="m-link" href="#journal">The journal</a>
            </li>
            <li>
              <a className="m-link" href="#contact">Newsletter</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer__base">
        <p>© 2026 softlife Society Ltd. A members' house in London. · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
        <p className="footer__legal">
          <a className="m-link" href="#footer">Privacy</a>
          <a className="m-link" href="#footer">Terms</a>
        </p>
      </div>
    </footer>
  );
}
